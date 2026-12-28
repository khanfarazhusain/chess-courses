"""Parts 15 to 19: the Endgame Phase.

A board in endgame_text.txt is either a feature name (a real game position is picked by a detector)
or  FEN~moves~idea  (a theory position). With "..." after the moves the line is continued with the
best moves of the Lichess tablebase (seven pieces or fewer). Answers are cached in endgame_tb.json,
and the result printed on the board (win / draw) always comes from that tablebase, never from memory.
"""
import json
import os
import re
import time
import urllib.parse
import urllib.request

import chess

import howto
import positional as P0
from tactics_common import P, R, X, Q
from tactics_anim import tell, arrow
from calc import RAW, CACHE, get, sq, side, join, label, material, pieces_of, loose, safe_squares, VAL, NAME
from positional import rel, fl, pawns, passed

HERE = os.path.dirname(os.path.abspath(__file__))
TBF = os.path.join(HERE, 'endgame_tb.json')
TB = json.load(open(TBF, encoding='utf-8')) if os.path.exists(TBF) else {}
report, notes, packs = [], [], {}


def men(b):
    return len(b.piece_map())


def probe(b):
    """Tablebase answer for a position of seven pieces or fewer (None if it cannot be had)."""
    if men(b) > 7 or b.castling_rights:
        return None
    k = b.fen()
    if k not in TB:
        url = 'https://tablebase.lichess.ovh/standard?fen=' + urllib.parse.quote(k)
        for wait in (1, 5, 20):
            try:
                with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'course-builder'}), timeout=30) as r:
                    d = json.load(r)
                TB[k] = {'c': d['category'], 'm': [[m['uci'], m['category']] for m in d['moves']]}
                json.dump(TB, open(TBF, 'w', encoding='utf-8'), separators=(',', ':'))
                time.sleep(.4)
                break
            except Exception as e:  # noqa: BLE001
                err = e
                time.sleep(wait)
        else:
            report.append('tablebase failed for %s: %s' % (k, err))
            return None
    return TB[k]


def result_words(b):
    t = probe(b)
    if not t:
        return ''
    c = t['c']
    if 'draw' in c or c in ('cursed-win', 'blessed-loss'):
        return 'With best play this is a DRAW.'
    if c in ('win', 'maybe-win', 'syzygy-win'):
        return 'With best play %s WINS.' % side(b.turn)
    if c in ('loss', 'maybe-loss', 'syzygy-loss'):
        return 'With best play %s WINS.' % side(not b.turn)
    return ''


def line_of(fen, moves):
    """[(move, note)] from SAN text; {note} after a move; "..." continues with tablebase best moves."""
    b = chess.Board(fen)
    if not b.is_valid():
        raise ValueError('illegal position %s %s' % (fen, b.status()))
    out = []
    more = moves.rstrip().endswith('...')
    for san, note in re.findall(r'([^\s{}]+)(?:\{([^}]*)\})?', moves.replace('...', ' ')):
        try:
            m = b.parse_san(san)
        except ValueError as e:
            report.append('BADMOVE %s | %s | %s' % (fen, san, e))
            break
        before = probe(b)
        out.append((m, note))
        b.push(m)
        after = probe(b)
        if before and after and '??' not in note:
            want = {'win': 'loss', 'loss': 'win', 'draw': 'draw'}.get(before['c'])
            if want and after['c'] != want and before['c'] != 'loss':
                notes.append('%s: %s changes the result (%s -> %s)' % (fen, san, before['c'], after['c']))
    while more and len(out) < 11 and not b.is_game_over():
        t = probe(b)
        if not t or not t['m']:
            break
        m = chess.Move.from_uci(t['m'][0][0])
        out.append((m, ''))
        b.push(m)
        if m.promotion:
            more = len(out) < 9
    return out


class Line:
    def __init__(self, fen, mv, idea):
        self.fen, self.b, self.idea = fen, chess.Board(fen), idea
        self.mv = [m for m, _ in mv]
        self.note = [n for _, n in mv]
        self.me = self.b.turn
        self.boards, self.san = [self.b], []
        for m in self.mv:
            x = self.boards[-1].copy(stack=False)
            self.san.append(x.san(m))
            x.push(m)
            self.boards.append(x)
        self.final = self.boards[-1]
        self.key = self.mv[0]
        self.uci = ' '.join(m.uci() for m in self.mv)


# ---------------------------------------------------------------- facts drawn on the board
def square_of(b, s):
    """The rule of the square for a passed pawn: the squares of the square and its corners."""
    c = b.color_at(s)
    r = chess.square_rank(s)
    start = 1 if c else 6
    if r == start:
        r += 1 if c else -1
    top = 7 if c else 0
    d = abs(top - r)
    f = chess.square_file(s)
    ek = b.king(not c)
    f2 = f + d if chess.square_file(ek) >= f else f - d
    f2 = max(0, min(7, f2))
    lo, hi = sorted((r, top))
    a, z = sorted((f, f2))
    cells = [chess.square(x, y) for x in range(a, z + 1) for y in range(lo, hi + 1)]
    return cells, chess.square(f, top)


def facts(b):
    """(sentence, marks) about a king-and-pawn position."""
    if any(b.pieces(t, c) for t in (2, 3, 4, 5) for c in (True, False)):
        return '', []
    out, marks = [], []
    k, j = b.king(True), b.king(False)
    df, dr = abs(fl(k) - fl(j)), abs(chess.square_rank(k) - chess.square_rank(j))
    if (df == 0 and dr % 2 == 0) or (dr == 0 and df % 2 == 0):
        out.append('OPPOSITION: the kings face each other, so %s, who has to move, must give way.' % side(b.turn))
        marks += [k, j]
    return ' '.join(out), marks


def walk_slide(f, st, extra=''):
    a, steps = [], []

    def step(tag, head, body, marks=(), arrows=(), idx=None, reset=None):
        if idx is None:
            idx = list(range(len(a), len(a) + len(arrows)))
            a.extend(arrows)
        steps.append([tag, ' '.join(sq(s) for s in marks), idx, 'mid', None, reset, '%s\n%s' % (head, body)])

    b = f.b
    marks, arrows = [], []
    body = '%s to move. %s' % (side(f.me), f.idea)
    res = result_words(b)
    if res:
        body += '\n' + res
    ps = [s for c in (True, False) for s in pawns(b, c) if passed(b, s)]
    if len(ps) == 1 and not any(b.pieces(t, c) for t in (2, 3, 4, 5) for c in (True, False)):
        cells, top = square_of(b, ps[0])
        marks = cells
        inside = b.king(not b.color_at(ps[0])) in cells
        body += '\nSQUARE OF THE PAWN: marked. The defending king is %s it.' % ('inside' if inside else 'outside')
        arrows = [[sq(ps[0]), sq(top), 'out', 'run', None, None, None]]
    elif ps:
        marks = ps
        arrows = [[sq(s), sq(chess.square(fl(s), 7 if b.color_at(s) else 0)), 'out', '', None, None, None] for s in ps[:2]]
    t, mk = facts(b)
    if t:
        body += '\n' + t
    step('%s to move%s' % (side(f.me), ': draw' if 'DRAW' in res else ''), 'LOOK FIRST', body, marks or mk, arrows, reset='reset')
    for i, m in enumerate(f.mv):
        bd, after = f.boards[i], f.boards[i + 1]
        idx = [len(a)]
        a.append(arrow(bd, m, 'pick' if i % 2 == 0 else 'his'))
        if bd.is_castling(m):
            continue
        text = '%s%s %s. %s' % (i // 2 + 1, '.' if i % 2 == 0 else '...', f.san[i], tell(f.boards, f.mv, i))
        if f.note[i]:
            text += '\n' + f.note[i].replace('??', '')
        t, mk = facts(after)
        if t:
            text += '\n' + t
        if after.is_stalemate():
            text += '\nSTALEMATE: no legal move and no check. It is a draw.'
        bad = '??' in f.note[i]
        step('%s%s' % (f.san[i], ' mistake' if bad else ''), ('MOVE' if i % 2 == 0 else 'REPLY') + (' (a mistake)' if bad else ''), text, [m.to_square] + mk, idx=idx)
    end = f.final
    if end.is_checkmate():
        tag, body = 'Checkmate', 'Checkmate: the line is finished.'
    elif end.is_stalemate():
        tag, body = 'Draw: stalemate', 'The defender has no legal move and is not in check.'
    else:
        res = result_words(end)
        tag = 'Draw' if 'DRAW' in res else ('%s wins' % ('White' if 'White' in res else 'Black') if res else 'Judge')
        body = (res + ' ' if res else '') + 'Now say in one sentence which idea decided it, then repeat the line without the board text.'
    step(tag, 'JUDGE', body + extra, [end.king(True), end.king(False)])
    st['a'] = a
    st['anim'] = {'manual': True, 'ms': 1200, 'steps': steps}
    st['m'] = []


# ---------------------------------------------------------------- real game positions for the strategic points
def _ahead(f):
    b = f.b
    d = material(b, f.me) - material(b, not f.me)
    t = b.piece_type_at(f.key.to_square)
    if d >= 2 and t in (2, 3, 4, 5) and b.is_capture(f.key) and len(f.boards) > 2 and f.mv[1].to_square == f.key.to_square:
        return (0, [f.key.to_square], 'AHEAD IN MATERIAL: %s trades a piece and keeps the pawns. Fewer pieces, fewer chances for them.' % f.san[0])


def _rookend(f, kind):
    b = f.b
    rooks = list(b.pieces(4, f.me))
    if len(rooks) < 1 or any(b.pieces(t, c) for t in (2, 3, 5) for c in (True, False)):
        return None
    if kind == 'behind':
        for c in (True, False):
            for s in pawns(b, c):
                t = f.key.to_square
                if passed(b, s) and f.b.piece_type_at(f.key.from_square) == 4 and fl(t) == fl(s) \
                        and (rel(t, c) < rel(s, c)):
                    return (1, [s, t], 'ROOK BEHIND THE PASSED PAWN: from %s it stands behind the pawn on %s.' % (sq(t), sq(s)))
    if kind == 'active' and f.kcheck:
        return (0, [f.key.to_square], 'ACTIVE ROOK: %s checks instead of sitting at home.' % f.san[0])
    if kind == 'seventh' and f.b.piece_type_at(f.key.from_square) == 4 and rel(f.key.to_square, f.me) == 6:
        return (1, [f.key.to_square], 'ROOK ON THE SEVENTH: %s attacks pawns from the side and traps the king.' % f.san[0])


def _kind(f, piece):
    b = f.b
    have = {b.piece_type_at(s) for c in (True, False) for s in pieces_of(b, c)}
    if have == {piece}:
        return (0, pieces_of(b, f.me) or [b.king(f.me)], '%s ENDING: look how %s uses the piece and the king together.' % (NAME[piece].upper(), f.san[0]))


def _ocb(f):
    b = f.b
    w, k = list(b.pieces(3, True)), list(b.pieces(3, False))
    if len(w) == 1 and len(k) == 1 and (chess.square_file(w[0]) + chess.square_rank(w[0])) % 2 != (chess.square_file(k[0]) + chess.square_rank(k[0])) % 2 \
            and not any(b.pieces(t, c) for t in (2, 4, 5) for c in (True, False)):
        return (0, w + k, 'OPPOSITE BISHOPS: each bishop rules a colour the other can never touch.')


def _nvb(f):
    b = f.b
    have = {(c, b.piece_type_at(s)) for c in (True, False) for s in pieces_of(b, c)}
    if len(have) == 2 and {t for _, t in have} == {2, 3}:
        return (0, pieces_of(b, f.me), 'KNIGHT AGAINST BISHOP: pawns on both wings favour the bishop, a closed position favours the knight.')


def _king(f):
    for i in range(0, f.n, 2):
        m, bd = f.mv[i], f.boards[i]
        if bd.piece_type_at(m.from_square) == 6 and rel(m.to_square, f.me) > rel(m.from_square, f.me):
            return (i + 1, [m.to_square], 'THE ACTIVE KING: %s walks forward. With little material the king is a fighting piece.' % f.san[i])


FEAT = {
    'e_king': _king, 'e_ahead': _ahead, 'e_behind': lambda f: _rookend(f, 'behind'), 'e_active': lambda f: _rookend(f, 'active'),
    'e_seventh': lambda f: _rookend(f, 'seventh'), 'e_queen': lambda f: _kind(f, 5), 'e_bishop': lambda f: _kind(f, 3),
    'e_knight': lambda f: _kind(f, 2), 'e_rook': lambda f: _kind(f, 4), 'e_ocb': _ocb, 'e_nvb': _nvb,
}
for _k in ('passpush', 'connected', 'protected', 'distant', 'majority', 'isolated', 'backward', 'queenoff', 'promote', 'stoppass', 'blockade'):
    FEAT['e_' + _k] = P0.D[_k]

HITS = {k: [] for k in FEAT}
for _t in RAW:
    if not 500 <= _t[3] <= 2400 or len(_t[2].split()) > 9:
        continue
    want = [k for k in HITS if len(HITS[k]) < 30]
    if not want:
        break
    _f = get(_t)
    if not 3 <= _f.n or not 4 <= _f.men <= 14 or any(x[0] is _f for k in want for x in HITS[k]):
        continue
    for k in want:
        h = FEAT[k](_f)
        if h:
            HITS[k].append((_f, h))
USED = set()


def find(way, n):
    pool = sorted((x for x in HITS.get(way, []) if x[0].id not in USED), key=lambda x: (x[0].rating, x[0].id))
    out = pool[:n] or HITS.get(way, [])[:n]
    USED.update(f.id for f, _ in out)
    for f, _ in out:
        CACHE[f.id] = f
    return out


# ---------------------------------------------------------------- the endgame routine (Part 19)
def pic_count(f):
    b, me = f.b, f.me
    pts = sum(VAL[b.piece_type_at(s)] for s in pieces_of(b, not me))
    first = 'activate your king first' if pts < 10 else 'bring out your pieces first, the king follows'
    d = material(b, me) - material(b, not me)
    return ('Count: their pieces %d' % pts,
            'Their pieces are worth %d points, so %s. Material: %s.' % (pts, first, 'level' if not d else '%+d for you' % d),
            [], pieces_of(b, not me))


def pic_pawns(f):
    b = f.b
    ps = [s for c in (True, False) for s in pawns(b, c) if passed(b, s)]
    if not ps:
        return 'Pawns: no passer yet', 'No passed pawn yet. Look for a majority or a breakthrough.', [], []
    arrows = [[sq(s), sq(chess.square(fl(s), 7 if b.color_at(s) else 0)), 'out', 'queen', None, None, None] for s in ps[:2]]
    return ('Passed pawns: %d' % len(ps), 'Passed pawns: %s. Yours: can it run? Theirs: can your king or a piece stop it (draw the square)?'
            % join(['%s %s' % ('yours' if b.color_at(s) == f.me else 'theirs', sq(s)) for s in ps], 4), arrows, ps)


def pic_king(f):
    b, me = f.b, f.me
    k = b.king(me)
    goals = [s for s in pawns(b, not me)]
    if not goals:
        return 'King: to the centre', 'No enemy pawn to aim at: keep your king central and near your pawns.', [], [k]
    t = min(goals, key=lambda s: (chess.square_distance(k, s), s))
    return ('King: %d moves to %s' % (chess.square_distance(k, t), sq(t)),
            'Your king on %s is %d moves from the pawn on %s. A central, active king wins endings.' % (sq(k), chess.square_distance(k, t), sq(t)),
            [[sq(k), sq(t), 'out', 'king', None, None, None]], [k, t])


def pic_pieces(f):
    b, me = f.b, f.me
    mine = pieces_of(b, me)
    d = material(b, me) - material(b, not me)
    trade = 'You are ahead: trade pieces, keep pawns.' if d > 0 else ('You are behind: keep pieces active, trade pawns.' if d < 0
                                                                      else 'Level: trade only if the ending you reach is better for you.')
    if not mine:
        return 'Pawn ending', 'Only kings and pawns: count the tempi and use the opposition. ' + trade, [], [b.king(me)]
    s = min(mine, key=lambda x: len(b.attacks(x)))
    return ('Pieces: %s' % label(b, s), 'Least active: your %s. Rooks go behind passed pawns and to open lines. %s' % (label(b, s), trade), [], [s])


def walk_routine(way, f, st):
    ply, squares, text = FEAT[way](f)
    a, steps = [], []

    def step(tag, head, body, marks=(), arrows=(), idx=None, reset=None):
        if idx is None:
            idx = list(range(len(a), len(a) + len(arrows)))
            a.extend(arrows)
        steps.append([tag, ' '.join(sq(s) for s in marks), idx, 'mid', None, reset, '%s\n%s' % (head, body)])

    tag, arrows, marks = howto.pic_guard(f)
    step(tag.replace('Guard', 'Tactics'), 'STEP 1 · TACTICS (theirs first, then yours)', howto.guard(f)[0] + ' ' + howto.strike(f)[0], marks, arrows, reset='reset')
    for n, (fn, head) in enumerate(((pic_count, 'STEP 2 · COUNT (the 10-point rule)'), (pic_pawns, 'STEP 3 · PASSED PAWNS'),
                                    (pic_king, 'STEP 4 · KING'), (pic_pieces, 'STEP 5 · PIECES AND TRADES')), 2):
        tag, body, arrows, marks = fn(f)
        step(tag, head, body, marks, arrows)
    for i, m in enumerate(f.mv):
        bd = f.boards[i]
        idx = [len(a)]
        a.append(arrow(bd, m, 'pick' if i % 2 == 0 else 'his'))
        body = '%s%s %s. %s' % (i // 2 + 1, '.' if i % 2 == 0 else '...', f.san[i], tell(f.boards, f.mv, i))
        if i == 0:
            body += '\nSAFETY: ' + howto.safety(f) + (' Check that their king still has a move, or that you give check: no stalemate.')
        step('%s: %s' % ('6 Move' if i == 0 else ('You' if i % 2 == 0 else 'They'), f.san[i]), 'STEP 6 · MOVE AND CHECK' if i == 0 else ('YOUR MOVE' if i % 2 == 0 else 'THEIR REPLY'),
             body, [m.to_square], idx=idx)
        if ply and i + 1 == ply:
            step('The sign', 'THIS LESSON\'S SIGN', text, squares)
    d = material(f.final, f.me) - material(f.final, not f.me)
    step('Judge: %s' % ('level' if not d else '%+d' % d), 'JUDGE, THEN BACK TO STEP 1', 'Material went from %+d to %+d for you.' % (
        material(f.b, f.me) - material(f.b, not f.me), d), [])
    st['a'] = a
    st['anim'] = {'manual': True, 'ms': 1200, 'steps': steps}
    st['m'] = []


def walk_lesson(L):
    def do(st):
        kind, key = st.pop('eg')
        if kind == 'line':
            walk_slide(LINES[key], st)
        elif L['part'] == 19:
            walk_routine(key[0], CACHE[key[1]], st)
        else:
            f = CACHE[key[1]]
            ply, squares, text = FEAT[key[0]](f)
            g = Line(f.fen, [(m, text if i + 1 == ply else '') for i, m in enumerate(f.mv)], text)
            walk_slide(g, st)
    for _, points in L['sections']:
        for p in points:
            for st in p['bd']:
                do(st)
    for e in L['ex']:
        e['play']['eg'] = e.pop('eg')
        do(e['play'])
        e['how'] = 'Name the idea of this point first, then choose the move, then check their best reply.'


# ---------------------------------------------------------------- lessons
LINES = {}


def board_of(spec):
    """-> (slide, task data) for a theory line or a detector feature."""
    out = []
    if '~' in spec:
        fen, moves, idea = [x.strip() for x in spec.split('~')]
        fen = fen if ' ' in fen else fen + ' w'
        fen = ' '.join((fen.split() + ['-', '-', '0', '1'])[:6])
        mv = line_of(fen, moves)
        if not mv:
            report.append('EMPTY %s | %s' % (fen, moves))
            return out
        f = Line(fen, mv, idea)
        key = 'L%d' % len(LINES)
        LINES[key] = f
        out.append((f, ('line', key), idea))
    else:
        for f, h in find(spec.strip(), 2):
            out.append((f, ('game', (spec.strip(), f.id)), h[2]))
    return out


def build(block):
    lines = block.strip().split('\n')
    part, mid, title, theme = lines[0].split('|')
    look, secs, quiz = [], {'C': [], 'T': [], 'F': []}, []
    for ln in lines[1:]:
        tag, rest = ln[0], ln[2:]
        if tag == 'L':
            look.append(rest)
        elif tag == 'Q':
            q, right, a, b, c = rest.split('|')
            quiz.append(Q(q, right, a, b, c, right + '.', len(quiz)))
        elif tag in secs:
            secs[tag].append(rest.split('|'))
    sections, ex, pt = [], [], 0
    for tag, lab in (('C', 'the idea'), ('T', 'how to play it'), ('F', 'the limit')):
        points = []
        for head, bullets, *specs in secs[tag]:
            boards = [x for s in specs for x in board_of(s)]
            if not boards:
                report.append('%s: no board for "%s"' % (mid, head))
                continue
            pt += 1
            slides = []
            for f, ref, idea in boards:
                d = R(f.fen, 'Press Next step. %s to move.' % side(f.me), [(sq(f.key.from_square), sq(f.key.to_square), 'pick', f.san[0])], [('good', sq(f.key.to_square))])
                d['line'] = f.uci
                d['eg'] = ref
                slides.append(d)
            points.append(P(head + '\n' + '\n'.join('- ' + x.strip() for x in bullets.split(';')), slides, theme))
            good = [x for x in boards if not (x[1][0] == 'line' and '??' in LINES[x[1][1]].note[0])]
            f, ref, idea = (good or boards)[0]
            e = X(head, 'move', pt, f.fen, '%s to move. Use the idea: %s. Find the move.' % (side(f.me), head.lower()),
                  f.uci.split()[0], 'Line: %s. %s' % (' '.join(f.san), idea), 'Name the idea of the point before you move.')
            if ref[0] == 'line':                    # every move that keeps the tablebase result is right
                t = probe(f.b)
                if t:
                    keep = {'win': 'loss', 'draw': 'draw'}.get(t['c'])
                    e['ans'] += [u for u, c in t['m'] if c == keep and u not in e['ans']]
                    if len(e['ans']) > 1:
                        e['why'] += ' Any other move that keeps the same result is accepted too.'
            e['line'] = f.uci
            e['eg'] = ref
            ex.append(e)
        if points:
            sections.append(('%s: %s' % (title, lab), points))
    return {'id': mid, 'part': int(part), 'title': title, 'themes': [theme], 'gym': theme, 'look': look,
            'sections': sections, 'ex': ex, 'quiz': quiz}


L = {}
for _b in open(os.path.join(HERE, 'endgame_text.txt'), encoding='utf-8').read().split('=== ')[1:]:
    _l = build(_b)
    L[_l['id']] = _l
json.dump(TB, open(TBF, 'w', encoding='utf-8'), separators=(',', ':'))
