#!/usr/bin/env python3
"""Check every example of the unified course on a real board.

    python3 unified-course/tools/check_examples.py [--engine PATH] [--nodes N] [--part P] [--out FILE]

Reads the examples from the app data (app/course/U###.json, built from the lessons by app/tools/build_course.py),
so the board checked here is the board the Learn and Practice tabs show.

For every example with a board:
  1. the position is legal (python-chess Board.is_valid: kings, pawns on the back rank, side not to move in check);
  2. the Line is read move by move (numbered moves, the moves that follow them, variations that go back to an
     earlier move number) and every move must be legal where it is played;
  3. every move written with + gives check and every move written with # or followed by "mate" gives mate;
  4. with --engine (Stockfish): the first move of the line is compared with the engine's best move, the line's end
     position is evaluated, and "mate in N" claims are tested.
Examples with no exact board (schematic, hand-drawn, piece lists) get the same checks, marked as lower confidence.

Writes a JSON list, one entry per example: id, board kind, moves played, and issues [code, detail].
"""
import argparse
import glob
import json
import re
import sys
from pathlib import Path

import chess
import chess.engine

ROOT = Path(__file__).resolve().parents[2]
COURSE = ROOT / 'app' / 'course'

SAN = (r"(?:O-O-O|O-O|0-0-0|0-0"
       r"|[KQRBN][a-h]?[1-8]?[-x:]?[a-h][1-8]"
       r"|[a-h][1-8][-x:][a-h][1-8](?:=?[QRBN])?"
       r"|[a-h]x[a-h][1-8](?:=?[QRBN])?(?:\s?e\.p\.)?"
       r"|[a-h][1-8](?:=?[QRBN])?)")
TOK = re.compile(r"(?<![\w/=-])(?:(\d+)\s*\.(\s*\.\.\.?|\s*…)?\s*|(\.\.\.|…)\s*)?(" + SAN + r")([+#]{0,2})([!?]{0,2})(?![\w/-])")
MATE_AFTER = re.compile(r"^\s*(?:,\s*)?(?:is\s+|gives\s+|-\s*)?(?:check)?mate\b(?!\s+(?:threat|next|in\b|on\b|soon|follows|comes))", re.I)
MATE_IN = re.compile(r"(?<!threatened )(?<!threatens )(?<!threaten )(?<!threatening )\bmate in (\d+|one|two|three|four|five|six|seven)\b", re.I)
VAR_START = re.compile(r'\s*(?:\d+\s*\.|[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|[a-h]x?[a-h]?[1-8]|O-O)')
REMARK = re.compile(r'\b(?:first|better|best|held|holds|threat\w*|instead|was|were|inaccuracy|mistake|blunder|idea|plan)\b', re.I)
WORDN = {'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5, 'six': 6, 'seven': 7}
BAD_WORDS = re.compile(r"\b(mistake|blunder|error|loses|losing|wrong|fails|failed|refut|trap|dubious|bad move|"
                       r"instead|not\b|tempting|natural move|why not|was it|greedy|hope|swindle)\w*", re.I)
WIN_WORDS = re.compile(r"\b(wins?|winning|won|mates?|mating|decisive|crush\w*|resign\w*|forced)\b", re.I)
WIN_MAT = re.compile(r"\bwins? (?:a |the |an |his |her |back the |a whole )?(queen|rook|piece|bishop|knight|exchange)\b", re.I)
DRAW_CLAIM = re.compile(r"\b(?:is|it's|ends in|ends as|a dead|forced|liquidates? (?:in)?to|holds? the|position is) (?:a |an )?(?:draw|drawn|stalemate|fortress)\b|\bdraws?\b(?! (?:the|a|his|her|its|black|white|out)\b)", re.I)
DRAW_WORDS = re.compile(r"\b(draws?|drawn|drawing|stalemate|perpetual|fortress|holds?)\b", re.I)


def norm_san(s):
    s = s.replace('0-0-0', 'O-O-O').replace('0-0', 'O-O').replace(':', 'x')
    s = re.sub(r'\s?e\.p\.$', '', s)
    s = re.sub(r'([a-h][18])([QRBN])$', r'\1=\2', s)
    return s


def parse_move(board, s):
    """A move in SAN or long notation (Nf3-e5, e2-e4, Ng1xf3). None when it is not legal here."""
    s = norm_san(s)
    lm = re.match(r'^([KQRBN]?)([a-h][1-8])[-x]([a-h][1-8])(=?[QRBN])?$', s)
    try:
        if lm:
            m = chess.Move.from_uci(lm.group(2) + lm.group(3) + (lm.group(4) or '').lstrip('=').lower())
            p = board.piece_at(m.from_square)
            if m in board.legal_moves and p and p.symbol().upper() == (lm.group(1) or 'P'):
                return m
            if p and p.piece_type == chess.PAWN and lm.group(1) == '' and m.to_square // 8 in (0, 7) and not lm.group(4):
                m2 = chess.Move(m.from_square, m.to_square, chess.QUEEN)
                return m2 if m2 in board.legal_moves else None
            return None
        return board.parse_san(s)
    except chess.AmbiguousMoveError:
        AMBIG.append(s)
        return next(m for m in board.legal_moves if board.san(m).startswith(s[0]) and m.uci()[2:4] == re.search(r'[a-h][1-8]', s[1:]).group(0))
    except (ValueError, AssertionError):
        return None


AMBIG = []


class Node:
    __slots__ = ('board', 'ply', 'parent', 'san', 'main')

    def __init__(self, board, ply, parent=None, san=None, main=True):
        self.board, self.ply, self.parent, self.san, self.main = board, ply, parent, san, main


def with_castling(b):
    """The app keeps only placement and turn: allow castling where king and rook stand on their home squares."""
    fl = ''
    for c, ks, rs in (('K', 'e1', 'h1'), ('Q', 'e1', 'a1'), ('k', 'e8', 'h8'), ('q', 'e8', 'a8')):
        kp, rp = b.piece_at(chess.parse_square(ks)), b.piece_at(chess.parse_square(rs))
        up = c.isupper()
        if kp and kp.piece_type == chess.KING and kp.color == up and rp and rp.piece_type == chess.ROOK and rp.color == up:
            fl += c
    b.set_castling_fen(fl or '-')
    return b


def read_line(fen, text, nodes=None):
    """Play the moves of a Line. Returns (played, issues, mainline_nodes).
    played: list of (san, ply, where) ; issues: list of (code, detail).
    nodes: an optional list that receives every position reached (main line and variations), for app/tools/build_calc.py."""
    start = with_castling(chess.Board(fen))
    root = Node(start, 0)
    at_ply = {0: [root]}          # every position reached at a ply, newest last
    tip = root
    base = None                    # ply number (2*n + black) of the root
    played, issues = [], []
    main_tip = root
    last_end = None
    skip_before = False
    t = ' '.join(text.split())
    # a bracket that is a remark ("(inaccuracy; 31...g6 held)", "(...Bb8 and ...Bd7 first)") is not a variation
    t = re.sub(r'\(([^()]*)\)', lambda m: m.group(0) if VAR_START.match(m.group(1)) and not REMARK.search(m.group(1)) else ' ', t)
    for m in TOK.finditer(t):
        num, dots, lead_dots, san, marks, _ = m.groups()
        piece_move = san[0] in 'KQRBNO0' or 'x' in san or '-' in san
        in_run = last_end is not None and re.fullmatch(r'[\s,;]*', t[last_end:m.start()]) is not None
        at_start = re.fullmatch(r'[\s(]*', t[:m.start()]) is not None
        if not num and not piece_move and not in_run and not lead_dots and not at_start:
            continue                # a bare square in prose ("the king g6")
        cands = []
        if skip_before and not num:
            continue
        skip_before = False
        if num:
            want = 2 * int(num) + (1 if dots else 0)
            if base is None:
                base = want - tip.ply if (tip.board.turn == chess.BLACK) == bool(dots) else None
                dest = re.findall(r'[a-h][1-8]', san)
                own = start.piece_at(chess.parse_square(dest[-1])) if dest else None
                if base is None and not played and parse_move(start, san) is None and own and own.color != start.turn:
                    # the line starts with the move that led to the board ("49...Rxf5" with the rook already on f5)
                    issues.append(('pre', f'{m.group(0).strip()} is the move that reached the board'))
                    base = want + 1 - tip.ply
                    last_end = m.end()
                    continue
                if base is None:
                    # numbering says the other side moves first: trust the board, note it
                    issues.append(('turn', f'{m.group(0).strip()} but the board has {"White" if start.turn else "Black"} to move'))
                    base = want - tip.ply - 1
            ply = want - base
            if ply < 0:
                issues.append(('before', f'{m.group(0).strip()}: a move from before the board, not checked'))
                skip_before = True
                continue
            cands = [n for n in reversed(at_ply.get(ply, []))]
            if not cands and ply > tip.ply + 1:
                issues.append(('jump', f'{m.group(0).strip()}: the text jumps ahead in the game, not checked'))
                break
            if not cands:
                cands = [tip]
                gap = True
            else:
                gap = False
                cands.sort(key=lambda n: (n is not tip, not n.main))
        else:
            gap = False
            cands = [tip] + [n for n in reversed(at_ply.get(tip.ply - 1, []))] + [n for n in reversed(at_ply.get(tip.ply - 2, []))]
            if lead_dots:
                cands = [c for c in cands if c.board.turn == chess.BLACK] or cands
        mv, node = None, None
        for c in cands:
            mv = parse_move(c.board, san)
            if mv:
                node = c
                break
        if not mv and num:
            # the text skips the reply ("The king moves, and 2. Nxd7"): any legal reply before the move
            for c in [n for n in reversed(at_ply.get(ply - 1, []))] if not gap else [tip]:
                fits = []
                for reply in c.board.legal_moves:
                    bb = c.board.copy(stack=False)
                    bb.push(reply)
                    mv2 = parse_move(bb, san)
                    if mv2:
                        b3 = bb.copy(stack=False)
                        b3.push(mv2)
                        score = bool(('#' in marks or MATE_AFTER.match(t[m.end():m.end() + 40])) and b3.is_checkmate()) * 2 + bool('+' in marks and b3.is_check())
                        fits.append((-score, len(fits), reply, bb, mv2))
                if fits:
                    _, _, reply, bb, mv = min(fits, key=lambda x: (x[0], x[1]))
                    r = Node(bb, c.ply + 1, c, c.board.san(reply), main=False)
                    at_ply.setdefault(r.ply, []).append(r)
                    if nodes is not None:
                        nodes.append(r)
                    node = r
                    gap = False
                    break
        if not mv:
            if num or in_run:
                issues.append(('illegal', f'{m.group(0).strip()} is not legal' + (' (move numbers skip a move)' if gap else '')))
            else:
                issues.append(('unplaced', f'{san} (in the text, not playable on the line)'))
            last_end = m.end() if mv else last_end
            continue
        if AMBIG:
            issues.append(('ambiguous', f'{m.group(0).strip()} fits two pieces'))
            AMBIG.clear()
        if gap and num:
            issues.append(('numbering', f'{m.group(0).strip()}: the move numbers skip, played on from the last move'))
        b = node.board.copy(stack=False)
        sanr = b.san(mv)
        b.push(mv)
        new = Node(b, node.ply + 1, node, sanr, main=node is main_tip)
        at_ply.setdefault(new.ply, []).append(new)
        if nodes is not None:
            nodes.append(new)
        tip = new
        if new.main:
            main_tip = new
        played.append((sanr, new.ply, 'main' if new.main else 'var'))
        if '+' in marks and not b.is_check():
            issues.append(('nocheck', f'{m.group(0).strip()} does not give check'))
        after = t[m.end():m.end() + 40]
        says_mate = '#' in marks or MATE_AFTER.match(after)
        if says_mate and not b.is_checkmate():
            issues.append(('nomate', f'{m.group(0).strip()} is written as mate but is not mate'))
        if b.is_checkmate() and not says_mate and '+' not in marks and (num or piece_move):
            issues.append(('mate-unmarked', f'{m.group(0).strip()} is mate (not marked)'))
        last_end = m.end()
    mainline = []
    n = main_tip
    while n:
        mainline.append(n)
        n = n.parent
    return played, issues, list(reversed(mainline))


def score_cp(info, pov):
    s = info['score'].pov(pov)
    if s.is_mate():
        return 100000 - abs(s.mate()) * 100 if s.mate() > 0 else -100000 + abs(s.mate()) * 100
    return s.score()


def fmt(info, pov):
    s = info['score'].pov(pov)
    return f'#{s.mate()}' if s.is_mate() else f'{s.score() / 100:+.2f}'


def engine_checks(eng, ex, fen, mainline, text, nodes):
    out, issues = {}, []
    b0 = chess.Board(fen)
    if b0.is_game_over() or not b0.is_valid():
        return out, issues
    lim = chess.engine.Limit(nodes=nodes)
    infos = eng.analyse(b0, lim, multipv=2)
    mover = b0.turn
    best = infos[0]
    out['best'] = b0.san(best['pv'][0]) if best.get('pv') else None
    out['eval'] = fmt(best, mover)
    out['pv'] = b0.variation_san(best.get('pv', [])[:8]) if best.get('pv') else ''
    if len(mainline) > 1:
        b1 = mainline[1].board
        first = mainline[1].san
        out['first'] = first
        if b1.is_checkmate():
            out['first_eval'] = '#0'
            loss = 0
        elif b1.is_game_over():
            out['first_eval'] = '0.00'
            loss = max(0, score_cp(best, mover))
        else:
            i1 = eng.analyse(b1, lim)
            out['first_eval'] = fmt(i1, mover)
            loss = score_cp(best, mover) - score_cp(i1, mover)
        out['loss'] = loss
        fe = out['first_eval']
        mover_score = 0 if fe in ('0.00',) else (100000 if fe.startswith('#') and not fe.startswith('#-') else
                                                   -100000 if fe.startswith('#-') else int(float(fe) * 100))
        out['first_cp'] = mover_score
        bad_ctx = BAD_WORDS.search(text) is not None
        if loss >= 150 and first != out['best']:
            sev = 'loss-big' if (mover_score < 150 and loss >= 250) else 'loss'
            if bad_ctx:
                sev += '-ok?'
            issues.append((sev, f'first move {first} = {fe} for the mover; engine prefers {out["best"]} ({out["eval"]}), loss {loss/100:.1f}'))
    end = mainline[-1].board
    out['end_fen'] = end.fen()
    if len(mainline) > 2 and not end.is_game_over():
        ie = eng.analyse(end, lim)
        out['end_eval'] = fmt(ie, mover)
    wm = WIN_MAT.search(text)
    if wm and len(mainline) > 1 and 'first_cp' in out and not BAD_WORDS.search(text):
        need = {'queen': 300, 'rook': 200, 'piece': 150, 'bishop': 150, 'knight': 150, 'exchange': 80, 'pawn': 40}[wm.group(1).lower()]
        if out['first_cp'] < need and score_cp(best, mover) < need:
            issues.append(('claim-weak', f'text: "{wm.group(0)}"; engine after {out["first"]}: {out["first_eval"]} (best {out["best"]} {out["eval"]})'))
    if DRAW_CLAIM.search(text) and not BAD_WORDS.search(text) and abs(score_cp(best, mover)) >= 300:
        issues.append(('claim-draw?', f'text speaks of a draw; engine {out["eval"]} for the side to move'))
    mi = MATE_IN.search(text)
    if mi:
        n = int(mi.group(1)) if mi.group(1).isdigit() else WORDN[mi.group(1).lower()]
        s = best['score'].pov(mover)
        out['mate_claim'] = n
        if not s.is_mate() or s.mate() <= 0:
            deep = eng.analyse(b0, chess.engine.Limit(nodes=nodes * 4))
            s = deep['score'].pov(mover)
        if not s.is_mate() or s.mate() <= 0:
            issues.append(('mate-in', f'text says mate in {n}; engine finds {fmt(best, mover)}'))
        elif s.mate() < n:
            issues.append(('mate-in-shorter', f'text says mate in {n}; engine finds mate in {s.mate()}'))
        elif s.mate() > n:
            issues.append(('mate-in', f'text says mate in {n}; engine finds mate in {s.mate()} at best'))
    return out, issues


def tablebase(fen, first_uci, cache={}):
    """Lichess tablebase (Syzygy, up to 7 pieces): the result for the side to move and of the line's first move."""
    import time
    import urllib.request
    key = fen.split(' ')[0] + ' ' + fen.split(' ')[1]
    if key not in cache:
        url = 'https://tablebase.lichess.ovh/standard?fen=' + fen.replace(' ', '_')
        for i in range(5):
            try:
                with urllib.request.urlopen(url, timeout=20) as f:
                    cache[key] = json.loads(f.read())
                break
            except Exception as e:  # noqa: rate limit or network
                time.sleep(2 + 3 * i)
        else:
            return None
        time.sleep(0.3)
    d = cache[key]
    out = {'tb': d.get('category')}
    flip = {'win': 'loss', 'loss': 'win', 'draw': 'draw', 'cursed-win': 'blessed-loss', 'blessed-loss': 'cursed-win',
            'maybe-win': 'maybe-loss', 'maybe-loss': 'maybe-win', 'unknown': 'unknown'}
    for m in d.get('moves', []):
        if m['uci'] == first_uci:
            out['tb_first'] = flip.get(m['category'], m['category'])
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--engine')
    ap.add_argument('--nodes', type=int, default=1_500_000)
    ap.add_argument('--part', type=int)
    ap.add_argument('--shard', default='')   # "k/n": every n-th lesson starting at k
    ap.add_argument('--only')                # comma list of example ids
    ap.add_argument('--out', default='-')
    ap.add_argument('--tb', action='store_true')   # ask the Lichess tablebase for positions of up to 7 pieces
    a = ap.parse_args()
    eng = None
    if a.engine:
        eng = chess.engine.SimpleEngine.popen_uci(a.engine)
        eng.configure({'Hash': 256, 'Threads': 2})
    only = set(a.only.split(',')) if a.only else None
    files = sorted(COURSE.glob('U*.json'))
    if a.shard:
        k, n = map(int, a.shard.split('/'))
        files = files[k::n]
    res = []
    for f in files:
        les = json.loads(f.read_text())
        if a.part and les['part'] != a.part:
            continue
        for ex in les['ex']:
            if only and ex['id'] not in only:
                continue
            fd = dict(ex['f'])
            r = {'id': ex['id'], 'part': les['part'], 'bk': ex.get('bk', 'exact' if 'fen' in ex else 'none'), 'issues': []}
            if 'fen' not in ex:
                res.append(r)
                continue
            fen = ex['fen'] + ' - - 0 1'
            b = chess.Board(fen)
            st = b.status()
            tm = re.findall(r'\b(white|black)\b(?: \w+)? to (?:move|play)\b', fd.get('Position', ''), re.I)
            if tm and len({x.lower() for x in tm}) == 1 and (tm[0].lower() == 'white') != b.turn:
                r['issues'].append(('turn-text', f'the Position says {tm[0]} to move, the board has {"White" if b.turn else "Black"} to move'))
            if not b.is_valid():
                r['issues'].append(('invalid', str(st).replace('Status.', '')))
            if ex.get('bk') in ('lgame', 'near'):
                # the board is the end of the line (lgame) or an earlier board of the game (near): nothing to replay
                res.append(r)
                continue
            try:
                played, iss, main_nodes = read_line(fen, fd.get('Line', ''))
            except Exception as e:  # noqa
                played, iss, main_nodes = [], [('crash', repr(e))], [type('N', (), {'board': b, 'san': None})]
            r['issues'] += iss
            r['moves'] = len(played)
            r['main'] = [n.san for n in main_nodes[1:]]
            if 'mv' in ex and main_nodes[1:] and main_nodes[1].san != ex['mv'][1]:
                r['issues'].append(('mv-differs', f'app answer {ex["mv"][1]} but the line starts {main_nodes[1].san}'))
            if eng and b.is_valid() and ex.get('bk') != 'part':
                text = ' '.join([ex['t'], fd.get('Line', ''), fd.get('Idea', '')])
                try:
                    eo, ei = engine_checks(eng, ex, fen, main_nodes, text, a.nodes)
                except chess.engine.EngineError as e:
                    eo, ei = {}, [('engine', repr(e))]
                r['eng'] = eo
                r['issues'] += ei
            if a.tb and b.is_valid() and len(b.piece_map()) <= 7 and ex.get('bk') != 'part':
                first = main_nodes[1].board.peek().uci() if len(main_nodes) > 1 and main_nodes[1].board.move_stack else None
                if first is None and len(main_nodes) > 1:
                    first = next((mm.uci() for mm in b.legal_moves if (lambda bb: (bb.push(mm), bb.board_fen() == main_nodes[1].board.board_fen())[1])(b.copy())), None)
                tbr = tablebase(b.fen(), first)
                if tbr:
                    r['tb'] = tbr
                    text = ' '.join([ex['t'], fd.get('Line', ''), fd.get('Idea', '')])
                    if tbr['tb'] == 'win' and tbr.get('tb_first') in ('draw', 'loss', 'blessed-loss', 'cursed-win'):
                        r['issues'].append(('tb-first', f'won for the side to move, but the line\'s first move gives {tbr["tb_first"]} (tablebase)'))
                    if tbr['tb'] in ('win', 'loss') and DRAW_CLAIM.search(text) and not BAD_WORDS.search(text):
                        r['issues'].append(('tb-claim?', f'text speaks of a draw; tablebase: {tbr["tb"]} for the side to move'))
                    if tbr['tb'] == 'draw' and re.search(r'\b(white|black) (wins|is winning|is won)\b', text, re.I) and not DRAW_CLAIM.search(text):
                        r['issues'].append(('tb-claim?', 'text says a side wins; tablebase: draw'))
            res.append(r)
            if eng:
                print(ex['id'], len(r['issues']), file=sys.stderr, flush=True)
    if eng:
        eng.quit()
    js = json.dumps(res, indent=0)
    if a.out == '-':
        print(js)
    else:
        Path(a.out).write_text(js)


if __name__ == '__main__':
    main()
