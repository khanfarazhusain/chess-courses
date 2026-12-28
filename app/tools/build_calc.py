#!/usr/bin/env python3
"""Build the board walkthroughs: every course example calculated step by step, the way the course teaches it.

    python3 app/tools/build_calc.py --engine PATH/TO/stockfish [--nodes 120000] [--lesson U123] [--jobs 4]

Writes app/course/calc/U###.json : { "<example id>": { "v": 1, "steps": [ step, ... ] }, ... }
A step:  { g: group, h: heading, t: text, fen: placement + " w|b", mv: "e2e4" (move just played),
           ar: [[from, to, kind, label]], sq: [[square, kind]] }
and app/course/calc/index.json : { "U123": ["e1", "e2", ...] } (the examples that have a walkthrough).
The Learn tab (learn/calc-walk.js) draws each step on the app's board with its arrows and marked squares.

The steps follow the course's move loop and calculation protocol (how-to-play/HOW_TO_PLAY_A_GAME.md, sections 1 and 2;
U122 candidate order, U123 checks with fewest replies, U131 assume his best reply, U121/U136 stop at a quiet position
and judge it in one word, U127 the effect of a move):
  1. Look: material count, loose pieces of both sides, the targets, his king and its free squares.
  2. Candidates in the fixed order: checks, then captures, then threats; each check with the number of his replies;
     each candidate judged in one word after his best reply (Stockfish, so the words are true).
  3. The candidates the course itself tested and dropped (the variations of the Line that change the first move).
  4. The line, move by move: each of our moves with what it does (check, capture, threat, the lines it opens);
     before each of his moves, all his answers: his checks and captures, his toughest defence, and the course's
     answer to his other tries (the variations of the Line).
  5. The end of the line: is it a quiet position? If not, one more move. Judge it in one word, count the material.
  6. The idea in the course's words.
The moves of the Line are read with the same reader that checks every example (unified-course/tools/check_examples.py),
so the board shows exactly the course's line and variations; the engine only judges and names his toughest defence.
"""
import argparse
import json
import sys
from multiprocessing import Pool
from pathlib import Path

import chess
import chess.engine

ROOT = Path(__file__).resolve().parents[2]
COURSE = ROOT / 'app' / 'course'
OUT = COURSE / 'calc'
sys.path.insert(0, str(ROOT / 'unified-course' / 'tools'))
import check_examples as CE  # noqa: E402

VAL = {chess.PAWN: 1, chess.KNIGHT: 3, chess.BISHOP: 3, chess.ROOK: 5, chess.QUEEN: 9, chess.KING: 0}
NAME = {chess.PAWN: 'pawn', chess.KNIGHT: 'knight', chess.BISHOP: 'bishop', chess.ROOK: 'rook', chess.QUEEN: 'queen', chess.KING: 'king'}
SIDE = {chess.WHITE: 'White', chess.BLACK: 'Black'}
MATE = 100000
MAX_PLIES = 24          # longer lines (whole games) are walked for the first 24 half-moves
SKIP_BK = {'part', 'hand'}   # schematic boards: not a real position, nothing to calculate

ENG = None
NODES = 120000


def sq(s):
    return chess.square_name(s)


def pname(b, s):
    p = b.piece_at(s)
    return f'{NAME[p.piece_type]} on {sq(s)}' if p else sq(s)


def fen2(b):
    return b.board_fen() + (' w' if b.turn == chess.WHITE else ' b')


def material(b, c):
    return sum(VAL[p.piece_type] for p in b.piece_map().values() if p.color == c)


def score(info, pov):
    s = info['score'].pov(pov)
    if s.is_mate():
        m = s.mate()
        return MATE - abs(m) * 100 if m > 0 else -MATE + abs(m) * 100
    return s.score()


def word(v):
    """The course's one-word judgement (U121, U136): winning, better, equal, worse, losing; mates first."""
    if v >= MATE - 5000:
        return f'mates in {(MATE - v) // 100}' if (MATE - v) // 100 > 0 else 'mates'
    if v <= -MATE + 5000:
        return f'gets mated in {(MATE + v) // 100}' if (MATE + v) // 100 > 0 else 'gets mated'
    return 'winning' if v >= 250 else 'better' if v >= 60 else 'equal' if v > -60 else 'worse' if v > -250 else 'losing'


def is_(v):
    """'is winning', but 'mates in 3' (no 'is')."""
    w = word(v)
    return w if 'mate' in w else 'is ' + w


def bal(n):
    return 'level' if n == 0 else f'{n:+d}'


def num(v):
    if abs(v) >= MATE - 5000:
        return '#'
    return f'{"+" if v > 0 else "−" if v < 0 else ""}{abs(v) / 100:.1f}'


def movetext(b, m, ply0, ply):
    """'1.Qxg7+' or '1...Kxg7' for the move at half-move ply (ply0 = 0 when White moves first, 1 when Black)."""
    n = (ply + ply0) // 2 + 1
    return f'{n}.' + ('..' if (ply + ply0) % 2 else '') + b.san(m)


def defenders(b, s, c):
    return [a for a in b.attackers(c, s) if not b.is_pinned(c, a)]


def loose(b, c):
    """Pieces of side c that drop off (U023): no defender, or more attackers than defenders."""
    out = []
    for s, p in b.piece_map().items():
        if p.color != c or p.piece_type == chess.KING:
            continue
        att = b.attackers(not c, s)
        if not att:
            if not b.attackers(c, s) and p.piece_type != chess.PAWN:
                out.append((s, 'undefended'))
            continue
        d = defenders(b, s, c)
        cheapest = min(VAL[b.piece_at(a).piece_type] or 100 for a in att)
        if not d:
            out.append((s, 'attacked and not defended'))
        elif len(att) > len(d):
            out.append((s, 'more attackers than defenders'))
        elif cheapest < VAL[p.piece_type]:
            out.append((s, f'attacked by a {NAME[b.piece_at(min(att, key=lambda a: VAL[b.piece_at(a).piece_type] or 100)).piece_type]}'))
    return out


def king_free(b, c):
    """Free squares round the king of side c: empty or holding an enemy piece, and not attacked."""
    k = b.king(c)
    if k is None:
        return None, []
    free = []
    for s in chess.SquareSet(chess.BB_KING_ATTACKS[k]):
        p = b.piece_at(s)
        if p and p.color == c:
            continue
        bb = b.copy(stack=False)
        bb.remove_piece_at(k)
        if not bb.is_attacked_by(not c, s):
            free.append(s)
    return k, free


def gives_check(b, m):
    return b.gives_check(m)


def threat_of(b, m):
    """What a quiet move threatens (U025): mate in one, or a capture that wins material. None if nothing."""
    c = b.turn
    bb = b.copy(stack=False)
    bb.push(m)
    if bb.is_check() or bb.is_game_over():
        return None
    bb.push(chess.Move.null())
    best = None
    for t in bb.legal_moves:
        if bb.gives_check(t):
            b3 = bb.copy(stack=False)
            b3.push(t)
            if b3.is_checkmate():
                return ('mate', t, f'mate on {sq(t.to_square)}')
        if bb.is_capture(t) and not bb.is_en_passant(t):
            v = bb.piece_at(t.to_square)
            a = bb.piece_at(t.from_square)
            if not v:
                continue
            gain = VAL[v.piece_type] if not bb.attackers(not c, t.to_square) else VAL[v.piece_type] - VAL[a.piece_type]
            if gain > 0 and t.from_square == m.to_square or gain >= 2:
                if not best or gain > best[0]:
                    best = (gain, t, f'{NAME[a.piece_type]} takes the {NAME[v.piece_type]} on {sq(t.to_square)}')
    return ('win', best[1], best[2]) if best else None


def freed(b, m):
    """The effect of a move (U127): our other pieces that gain squares on their lines, and lines opened."""
    c = b.turn
    before = {s: len(b.attacks(s)) for s, p in b.piece_map().items() if p.color == c and p.piece_type in (chess.BISHOP, chess.ROOK, chess.QUEEN) and s != m.from_square}
    bb = b.copy(stack=False)
    bb.push(m)
    out = []
    for s, n in before.items():
        p = bb.piece_at(s)
        if not p or p.color != c:
            continue
        g = len(bb.attacks(s)) - n
        if g >= 2:
            out.append((s, g, p.piece_type))
    return out


def noisy(b):
    """Why the position is not quiet yet (U121): a check, a capture that wins material, or a piece left hanging."""
    if b.is_check():
        return f'{SIDE[b.turn]} is in check'
    for r in b.legal_moves:
        if b.is_capture(r) and not b.is_en_passant(r):
            v, a = b.piece_at(r.to_square), b.piece_at(r.from_square)
            if v and (not b.attackers(not b.turn, r.to_square) or VAL[v.piece_type] > VAL[a.piece_type]):
                return f'{SIDE[b.turn]} can still take the {NAME[v.piece_type]} on {sq(r.to_square)}'
    for s_, why in loose(b, b.turn):
        if b.attackers(not b.turn, s_):
            return f'the {pname(b, s_)} is hanging ({why})'
    return None


def analyse(b, pov, multipv=1, moves=None, nodes=None):
    if b.is_game_over():
        return []
    kw = {'multipv': multipv}
    if moves:
        kw['root_moves'] = moves
    try:
        r = ENG.analyse(b, chess.engine.Limit(nodes=nodes or NODES), **kw)
    except chess.engine.EngineError:
        return []
    return [(x['pv'][0], score(x, pov), x['pv']) for x in r if x.get('pv')]


def end_score(b, pov):
    if b.is_checkmate():
        return -MATE if b.turn == pov else MATE
    if b.is_stalemate() or b.is_insufficient_material():
        return 0
    r = analyse(b, pov, nodes=NODES * 2)
    return r[0][1] if r else None


def line_san(b, moves, ply0, ply):
    bb = b.copy(stack=False)
    out = []
    for i, m in enumerate(moves):
        if m not in bb.legal_moves:
            break
        out.append(movetext(bb, m, ply0, ply + i) if i == 0 or (ply + i + ply0) % 2 == 0 else bb.san(m))
        bb.push(m)
    return ' '.join(out)


def arrows_of(b, moves, kind, hero, numbered=True):
    out, bb = [], b.copy(stack=False)
    for i, m in enumerate(moves):
        if m not in bb.legal_moves:
            break
        out.append([sq(m.from_square), sq(m.to_square), kind if bb.turn == hero else 'his', str(i + 1) if numbered else ''])
        bb.push(m)
    return out, bb


def walk(e, info):
    """The steps for one example, or None when there is nothing to calculate on the board."""
    if not e.get('fen') or e.get('bk') in SKIP_BK:
        return None
    f = e['fen'].split()
    full = ' '.join([f[0], f[1] if len(f) > 1 else 'w', '-', '-', '0', '1'])
    try:
        start = CE.with_castling(chess.Board(full))
    except ValueError:
        return None
    if not start.is_valid():
        return None
    line = next((t for k, t in e['f'] if k == 'Line'), '')
    idea = next((t for k, t in e['f'] if k == 'Idea'), '')
    nodes = []
    try:
        _, _, main = CE.read_line(start.fen(), line, nodes)
    except Exception:
        return None
    root, main = main[0], main[1:]
    if not main:
        return None
    hero, his = start.turn, not start.turn
    ply0 = 0 if hero == chess.WHITE else 1

    def move_of(n):
        return n.parent.board.parse_san(n.san)

    main_moves = [move_of(n) for n in main]
    on_main = set(id(n) for n in main) | {id(root)}
    # course variations: chains of moves that leave the main line; key = index of the main-line move they replace
    children = {}
    for n in nodes:
        children.setdefault(id(n.parent), []).append(n)
    var = {}
    for n in nodes:
        if id(n) in on_main or id(n.parent) not in on_main:
            continue
        chain, x = [n], n
        while children.get(id(x)):
            x = children[id(x)][0]
            chain.append(x)
        var.setdefault(n.ply - 1, []).append(chain)

    steps = []
    hn, hisn = SIDE[hero], SIDE[his]
    mat0 = material(start, hero) - material(start, his)

    # ---- 0. start
    steps.append({'g': 'start', 'h': 'Calculate it the course way', 'fen': fen2(start), 'ar': [], 'sq': [],
                  't': f'{hn} to move. We follow the course\'s move loop on this board: **look** (material, loose pieces, his king), '
                       f'list the **candidates** (checks, then captures, then threats), **calculate** the most forcing one move by move '
                       f'assuming his best reply, stop at a **quiet position** and **judge it in one word**. Press Next for each step.'})

    # ---- 1. look
    marks, txt = [], []
    ms = f'{hn} {material(start, hero)}, {hisn} {material(start, his)}'
    txt.append(f'**Material** (pawn 1, knight 3, bishop 3, rook 5, queen 9): {ms}' + (f', so {hn} is {"up" if mat0 > 0 else "down"} {abs(mat0)}.' if mat0 else ', level.'))
    lh, lm = loose(start, his), loose(start, hero)
    for s, why in lh:
        marks.append([sq(s), 'target'])
    for s, why in lm:
        marks.append([sq(s), 'danger'])
    txt.append('**His loose pieces** (targets, green): ' + ('; '.join(f'{pname(start, s)} ({why})' for s, why in lh) if lh else 'none.'))
    txt.append('**Our loose pieces** (red): ' + ('; '.join(f'{pname(start, s)} ({why})' for s, why in lm) if lm else 'none.'))
    k, free = king_free(start, his)
    if k is not None:
        for s in chess.SquareSet(chess.BB_KING_ATTACKS[k]):
            if s not in free and not (start.piece_at(s) and start.piece_at(s).color == his):
                marks.append([sq(s), 'zone'])
        marks.append([sq(k), 'weak'])
        txt.append(f'**His king** on {sq(k)}: {len(free)} free square{"s" if len(free) != 1 else ""}' + (f' ({", ".join(sq(s) for s in free)})' if free else '') +
                   ('. A king with few squares is where checks work best (U123).' if len(free) <= 2 else '.'))
    steps.append({'g': 'look', 'h': 'Look first: material, loose pieces, his king', 'fen': fen2(start), 'ar': [], 'sq': marks, 't': '\n\n'.join(txt)})

    # ---- 2. candidates in the course order
    first = main_moves[0]
    checks = [m for m in start.legal_moves if start.gives_check(m)]
    caps = [m for m in start.legal_moves if start.is_capture(m) and m not in checks]
    caps.sort(key=lambda m: -(VAL[start.piece_at(m.to_square).piece_type] if start.piece_at(m.to_square) else 1))
    thr = []
    for m in start.legal_moves:
        if m in checks or m in caps:
            continue
        t = threat_of(start, m)
        if t:
            thr.append((0 if t[0] == 'mate' else 1, m, t))
    thr.sort(key=lambda x: x[0])
    checks, caps = checks[:8], caps[:6]
    thr = thr[:3]
    cand = checks + caps + [m for _, m, _ in thr]
    if first not in cand:
        cand.append(first)
    ev = {m: v for m, v, _ in analyse(start, hero, multipv=len(cand), moves=cand, nodes=NODES * max(2, min(len(cand), 8)) // 2)}
    best_v = max(ev.values()) if ev else None
    ar, rows = [], []
    order = 0

    def tag(m):
        v = ev.get(m)
        return f' → {word(v)}' if v is not None else ''

    def reps(m):
        bb = start.copy(stack=False)
        bb.push(m)
        return bb.legal_moves.count()

    for m in checks:
        order += 1
        ar.append([sq(m.from_square), sq(m.to_square), 'pick' if m == first else 'check', str(order)])
        n = reps(m)
        rows.append(f'{order}. {movetext(start, m, ply0, 0)} (check, {"mate" if n == 0 else str(n) + " repl" + ("y" if n == 1 else "ies")}){tag(m)}')
    for m in caps:
        order += 1
        ar.append([sq(m.from_square), sq(m.to_square), 'pick' if m == first else 'capture', str(order)])
        rows.append(f'{order}. {movetext(start, m, ply0, 0)} (takes the {NAME[start.piece_at(m.to_square).piece_type] if start.piece_at(m.to_square) else "pawn"}){tag(m)}')
    for _, m, t in thr:
        order += 1
        ar.append([sq(m.from_square), sq(m.to_square), 'pick' if m == first else 'threat', str(order)])
        rows.append(f'{order}. {movetext(start, m, ply0, 0)} (threat: {t[2]}){tag(m)}')
    kind_first = 'a check' if first in checks else 'a capture' if first in caps else 'a threat' if any(m == first for _, m, _ in thr) else 'a quiet move'
    if not any(x[3] for x in ar if x[0] == sq(first.from_square) and x[1] == sq(first.to_square)):
        ar.append([sq(first.from_square), sq(first.to_square), 'pick', '★'])
    cs = 'The candidates in the course order: **checks, then captures, then threats** (U122). Every check goes on the list, even the outrageous one (U123); the number of his replies says how forcing it is.'
    body = '\n'.join(rows) if rows else 'No checks, captures or threats here.'
    pick = f'The course plays **{movetext(start, first, ply0, 0)}**, {kind_first}' + (f' ({word(ev[first])} after his best reply).' if first in ev else '.')
    if first in ev and best_v is not None and ev[first] < best_v - 150 and word(ev[first]) != word(best_v):
        alt = max(ev, key=ev.get)
        pick += f' (Engine note: {movetext(start, alt, ply0, 0)} is judged {word(best_v)}; the course line shows the idea of the lesson.)'
    elif kind_first == 'a quiet move':
        pick += ' None of the forcing moves is best here, so the quiet move wins (U054: the quiet move).'
    steps.append({'g': 'cands', 'h': 'Candidates: checks, captures, threats', 'fen': fen2(start), 'ar': ar, 'sq': [],
                  't': cs + '\n\n' + body + '\n\n' + pick})

    # ---- 4. the line, move by move
    b = start.copy(stack=False)
    plies = main_moves[:MAX_PLIES]
    for i, m in enumerate(plies):
        mt = movetext(b, m, ply0, i)
        if b.turn == hero:
            # ---- 3. candidates the course tested and dropped (variations that change our move)
            for chain in var.get(i, [])[:3]:
                mv = [move_of(n) for n in chain]
                a, endb = arrows_of(b, mv, 'out', hero)
                v = end_score(endb, hero)
                steps.append({'g': 'cands' if i == 0 else 'calc', 'h': f'The course also tests {movetext(b, mv[0], ply0, i)}', 'fen': fen2(endb), 'ar': a, 'sq': [],
                              't': f'Course line: **{line_san(b, mv, ply0, i)}**' + (f' → {hn} {is_(v)}' if v is not None else '') +
                                   f'. Compare the words, not the moves (U136): the course keeps {mt} instead.'})
            bb = b.copy(stack=False)
            bb.push(m)
            what = []
            if bb.is_checkmate():
                what.append('**Checkmate.**')
            elif bb.is_check():
                n = bb.legal_moves.count()
                what.append(f'Check: he has {n} repl{"y" if n == 1 else "ies"}' + (f' ({", ".join(bb.san(r) for r in bb.legal_moves)})' if n <= 4 else '') +
                            ('; one reply is the cheapest line to calculate (U131).' if n == 1 else '.'))
            if b.is_capture(m):
                v = b.piece_at(m.to_square)
                what.append(f'It takes the {NAME[v.piece_type] if v else "pawn"} on {sq(m.to_square)}.')
            if not bb.is_check() and not b.is_capture(m):
                t = threat_of(b, m)
                what.append(f'A quiet move with a threat: {t[2]}.' if t else 'A quiet move.')
            fr = freed(b, m)
            if fr:
                what.append('Effect (U127): it frees ' + ', '.join(f'the {NAME[t]} on {sq(s)} (+{g} squares)' for s, g, t in fr) + '.')
            if bb.is_stalemate():
                what.append('**Stalemate.**')
            a = [[sq(m.from_square), sq(m.to_square), 'pick', '']]
            if bb.is_check() and not bb.is_checkmate():
                a += [[sq(r.from_square), sq(r.to_square), 'his', ''] for r in list(bb.legal_moves)[:4]]
            steps.append({'g': 'calc', 'h': f'{mt} our move', 'fen': fen2(bb), 'mv': m.uci(), 'ar': a, 'sq': [], 't': ' '.join(what)})
            b = bb
            continue
        # his move: list all his answers first (U131), unless he has only one
        legal = list(b.legal_moves)
        side = var.get(i, [])
        if len(legal) > 1:
            top = analyse(b, hero, multipv=3)
            his_checks = [r for r in legal if b.gives_check(r)]
            his_caps = [r for r in legal if b.is_capture(r) and r not in his_checks]
            rows = [f'He has **{len(legal)}** legal moves. Assume his best reply and list his answers before you calculate one (U131).']
            if his_checks or his_caps:
                rows.append('His forcing answers: ' + ', '.join(b.san(r) for r in (his_checks + his_caps)[:8]) + ('…' if len(his_checks + his_caps) > 8 else '') + '.')
            a = []
            if top:
                rows.append('His toughest defences: ' + '; '.join(f'{b.san(r)} → {hn} {is_(v)}' for r, v, _ in top) + '.')
                for j, (r, v, _) in enumerate(top):
                    a.append([sq(r.from_square), sq(r.to_square), 'his' if r == m else 'out', str(j + 1)])
            if m not in [r for r, _, _ in top]:
                a.append([sq(m.from_square), sq(m.to_square), 'his', '✓'])
            if top and top[0][0] == m:
                rows.append(f'The course line plays **{mt}**, his best defence.')
            elif top:
                rows.append(f'The course line plays **{mt}**' + (f' ({hn} {is_(next(v for r, v, _ in top if r == m))})' if m in [r for r, _, _ in top] else '') +
                            f'; his toughest is {b.san(top[0][0])}, and against it {hn} {is_(top[0][1])} too.')
            for chain in side[:3]:
                mv = [move_of(n) for n in chain]
                rows.append(f'If **{line_san(b, mv, ply0, i)}** (course line).')
            steps.append({'g': 'reply', 'h': f'His answers before {mt}', 'fen': fen2(b), 'ar': a, 'sq': [], 't': '\n\n'.join(rows)})
            for chain in side[:3]:
                mv = [move_of(n) for n in chain]
                a2, endb = arrows_of(b, mv, 'pick', hero)
                v = end_score(endb, hero)
                steps.append({'g': 'reply', 'h': f'If {movetext(b, mv[0], ply0, i)}', 'fen': fen2(endb), 'ar': a2, 'sq': [],
                              't': f'The course\'s answer to this defence: **{line_san(b, mv, ply0, i)}**' + (f' → {hn} {is_(v)}.' if v is not None else '.') +
                                   ' Every answer must lose for him before the line is sound (U131).'})
        bb = b.copy(stack=False)
        bb.push(m)
        t = f'The only legal move.' if len(legal) == 1 else ''
        if bb.is_check():
            t += ' He gives check: answer it first.'
        if b.is_capture(m):
            v = b.piece_at(m.to_square)
            t += f' He takes the {NAME[v.piece_type] if v else "pawn"} on {sq(m.to_square)}.'
        steps.append({'g': 'calc', 'h': f'{mt} his move', 'fen': fen2(bb), 'mv': m.uci(), 'ar': [[sq(m.from_square), sq(m.to_square), 'his', '']], 'sq': [], 't': t.strip() or 'His move in the course line.'})
        b = bb

    # ---- 5. the end of the line: quiet position? judge it in one word
    rows, a = [], []
    if len(main_moves) > MAX_PLIES:
        rows.append(f'The course line goes on for {len(main_moves) - MAX_PLIES} more half-moves; the board stops here.')
    if b.is_checkmate():
        rows.append(f'**Checkmate.** The line ends: {hn} {"wins" if b.turn == his else "is mated"}.')
        v = MATE if b.turn == his else -MATE
    elif b.is_stalemate():
        rows.append('**Stalemate.** The line ends in a draw.')
        v = 0
    else:
        top = analyse(b, hero, multipv=1, nodes=NODES * 2)
        v = top[0][1] if top else None
        why = noisy(b)
        if why:
            rows.append(f'**Not quiet yet:** {why}. Never stop at the horizon: look one more move (U121, U119).')
            pv, x = (top[0][2] if top else []), b.copy(stack=False)
            more = []
            for mv in pv[:6]:
                if not noisy(x) and more:
                    break
                more.append(mv)
                x.push(mv)
            if more:
                rows.append(f'One more move: **{line_san(b, more, ply0, len(plies))}**' + (' and the position is quiet.' if not noisy(x) else '.'))
                a, _ = arrows_of(b, more, 'pick', hero)
                b = x
        else:
            rows.append('**A quiet position:** no check, no capture that wins material and no loose piece left hanging, so this is the place to judge (U121).')
    mat1 = material(b, hero) - material(b, his)
    rows.append(f'Material for {hn}: {bal(mat0)} at the start → {bal(mat1)} now.')
    if v is not None:
        rows.append(f'**One word: {hn} {is_(v)}**' + (f' (engine {num(v)}).' if abs(v) < MATE - 5000 else '.'))
    steps.append({'g': 'judge', 'h': 'Stop at a quiet position and judge it', 'fen': fen2(b), 'ar': a, 'sq': [], 't': '\n\n'.join(rows)})

    # ---- 6. the idea in the course's words
    if idea:
        steps.append({'g': 'idea', 'h': 'The idea', 'fen': fen2(b), 'ar': [], 'sq': [], 't': idea})
    return {'v': 1, 'steps': steps}


def init(engine, nodes):
    global ENG, NODES
    NODES = nodes
    ENG = chess.engine.SimpleEngine.popen_uci(engine)
    ENG.configure({'Threads': 1, 'Hash': 32})


def build_lesson(U):
    d = json.loads((COURSE / f'{U}.json').read_text())
    out = {}
    exs = list(d['ex'])           # repeated examples (refs) are walked in their own lesson's file
    for e in exs:
        if e['id'] in out:
            continue
        try:
            w = walk(e, None)
        except Exception as x:  # one bad example must not stop the build
            print(f'{e["id"]}: {x!r}', file=sys.stderr)
            w = None
        if w:
            out[e['id']] = w
    OUT.mkdir(exist_ok=True)
    (OUT / f'{U}.json').write_text(json.dumps(out, separators=(',', ':'), ensure_ascii=False))
    return U, len(exs), len(out)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--engine', required=True)
    ap.add_argument('--nodes', type=int, default=120000)
    ap.add_argument('--lesson', nargs='*')
    ap.add_argument('--jobs', type=int, default=4)
    a = ap.parse_args()
    lessons = a.lesson or [x['id'] for p in json.loads((COURSE / 'index.json').read_text())['parts'] for x in p['lessons']]
    tot = [0, 0]
    with Pool(a.jobs, initializer=init, initargs=(a.engine, a.nodes)) as p:
        for U, n, k in p.imap_unordered(build_lesson, lessons):
            tot[0] += n
            tot[1] += k
            print(f'{U}: {k} of {n} examples', flush=True)
    idx = {f.stem: [k.split('.')[1] for k in json.loads(f.read_text())] for f in sorted(OUT.glob('U*.json'))}
    idx = {U: v for U, v in idx.items() if v}
    (OUT / 'index.json').write_text(json.dumps(idx, separators=(',', ':')))
    print(f'walkthroughs: {sum(len(v) for v in idx.values())} in {len(idx)} lessons')


if __name__ == '__main__':
    main()
