"""Board slides for Section 1 (Start lesson): every point and sub point is shown on the board.

Each lesson id maps to a list of slides S(headline, pos, marks, arrows, show, flip, labels).
pos: piece tokens like "Ke1 pa2 ke8" (KQRBNP = White, kqrbnp = Black).
marks: list of (kind, "squares") with kind lt/dk (tint), hl (yellow), good (green ring), bad (red ring).
arrows: list of (from, to, kind[, label]) with kind pick/his/check/capture/threat/out.
show: 'nums' (squares numbered 1-64) or 'names' (square name on each square).
"""
from pathlib import Path
import json

FILES = 'abcdefgh'
ALL = [f + str(r) for r in range(8, 0, -1) for f in FILES]
LIGHT = [q for q in ALL if (FILES.index(q[0]) + (8 - int(q[1]))) % 2 == 0]
DARK = [q for q in ALL if q not in LIGHT]
START = ('Ra1 Nb1 Bc1 Qd1 Ke1 Bf1 Ng1 Rh1 Pa2 Pb2 Pc2 Pd2 Pe2 Pf2 Pg2 Ph2 '
         'ra8 nb8 bc8 qd8 ke8 bf8 ng8 rh8 pa7 pb7 pc7 pd7 pe7 pf7 pg7 ph7')


def fen(pos=''):
    rows = [[''] * 8 for _ in range(8)]
    for tok in pos.replace(',', ' ').split():
        if tok == 'ST':
            for t in START.split():
                p, q = t[0], t[1:]
                rows[int(q[1]) - 1][FILES.index(q[0])] = p
            continue
        assert len(tok) in (2, 3) and tok[0] in 'KQRBNPkqrbnp' and tok[1:] in ALL, tok
        rows[int(tok[2]) - 1][FILES.index(tok[1])] = tok[0]
    out = []
    for r in range(7, -1, -1):
        s, e = '', 0
        for f in range(8):
            if rows[r][f]:
                if e:
                    s += str(e)
                    e = 0
                s += rows[r][f]
            else:
                e += 1
        if e:
            s += str(e)
        out.append(s)
    return '/'.join(out)


def S(h, pos='', m=None, a=None, show=None, flip=False, lab=None, anim=None):
    d = {'h': h, 'fen': fen(pos)}
    if m:
        d['m'] = [[k, ' '.join(v) if not isinstance(v, str) else v] for k, v in m]
    if a:
        d['a'] = [list(x) for x in a]
    if show:
        d['show'] = show
    if flip:
        d['flip'] = True
    if lab:
        d['lab'] = [[k, v] for k, v in lab]
    if anim:
        d['anim'] = anim
    return d


def L(*xs):
    return ' '.join(xs)


LIGHT_STR, DARK_STR = L(*LIGHT), L(*DARK)
NEIGH = {
    'e4': 'd3 e3 f3 d4 f4 d5 e5 f5',
    'e1': 'd1 f1 d2 e2 f2',
    'a1': 'a2 b1 b2',
}
RING = 'c3 d3 e3 f3 c4 f4 c5 f5 c6 d6 e6 f6'
QFREE = 'a4 b4 c4 e4 f4 g4 h4 d1 d2 d3 d5 d6 d7 d8 a1 b2 c3 e5 f6 g7 h8 a7 b6 c5 e3 f2 g1'
Q_B3 = 'a3 c3 d3 e3 f3 g3 h3 b1 b2 b4 b5 b6 b7 b8 a4 c4 d5 e6 f7 g8 a2 c2 d1'
Q_A3 = 'b3 c3 d3 e3 f3 g3 h3 a1 a2 a4 a5 a6 a7 a8 b4 c5 d6 e7 f8 b2 c1'
Q_A1 = 'b1 c1 d1 e1 f1 g1 h1 a2 a3 a4 a5 a6 a7 a8 b2 c3 d4 e5 f6 g7 h8'
Q_A1_BLOCK = 'b1 c1 d1 a2 a3 a4 a5 a6 a7 a8 b2 c3 d4 e5 f6 g7 h8'
Q_CROWD = 'e1 f1 g1 h1'

def _wa(q):
    return ('d4' if q[0] <= 'd' else 'e4', q, 'pick')


def _ba(q):
    return ('d5' if q[0] <= 'd' else 'e5', q, 'his')


def callout_anim(steps, ms=1500):
    a, out = [], []
    for lab, sq, arr in steps:
        ids = []
        for frm, to, kind in arr:
            ids.append(len(a)); a.append([frm, to, kind])
        out.append([lab, sq, ids, 'mid'])
    return a, {'steps': out, 'ms': ms}


WP = ['a2', 'b2', 'c2', 'd2', 'e2', 'f2', 'g2', 'h2']
BP = ['a7', 'b7', 'c7', 'd7', 'e7', 'f7', 'g7', 'h7']
PAWN_SQ = ' '.join(WP + BP)


def count_slide():
    groups = [
        ('1 king', ['e1'], ['e8']),
        ('1 queen', ['d1'], ['d8']),
        ('2 rooks', ['a1', 'h1'], ['a8', 'h8']),
        ('2 bishops', ['c1', 'f1'], ['c8', 'f8']),
        ('2 knights', ['b1', 'g1'], ['b8', 'g8']),
        ('8 pawns', WP, BP),
    ]
    return callout_anim([(lab, ' '.join(ws + bs), [_wa(q) for q in ws] + [_ba(q) for q in bs]) for lab, ws, bs in groups])


COUNT_A, COUNT_ANIM = count_slide()

MAJOR_W, MAJOR_B = ['d1', 'a1', 'h1'], ['d8', 'a8', 'h8']
MINOR_W, MINOR_B = ['c1', 'f1', 'b1', 'g1'], ['c8', 'f8', 'b8', 'g8']
MAJOR_A, MAJOR_ANIM = callout_anim([
    ('Queen', 'd1 d8', [_wa('d1'), _ba('d8')]),
    ('Rooks', 'a1 h1 a8 h8', [_wa('a1'), _wa('h1'), _ba('a8'), _ba('h8')]),
    ('Major pieces', ' '.join(MAJOR_W + MAJOR_B), [_wa(q) for q in MAJOR_W] + [_ba(q) for q in MAJOR_B]),
], 1600)
MINOR_A, MINOR_ANIM = callout_anim([
    ('Bishops', 'c1 f1 c8 f8', [_wa('c1'), _wa('f1'), _ba('c8'), _ba('f8')]),
    ('Knights', 'b1 g1 b8 g8', [_wa('b1'), _wa('g1'), _ba('b8'), _ba('g8')]),
    ('Minor pieces', ' '.join(MINOR_W + MINOR_B), [_wa(q) for q in MINOR_W] + [_ba(q) for q in MINOR_B]),
], 1600)
PAWN_A, PAWN_ANIM = callout_anim([
    ('White pawns', ' '.join(WP), [_wa(q) for q in WP]),
    ('Black pawns', ' '.join(BP), [_ba(q) for q in BP]),
    ('Pawns are not pieces', PAWN_SQ, []),
], 1600)
VAL_SQ = ['e2', 'c1', 'b1', 'a1', 'd1']
VAL_LAB = [('e2', '1'), ('c1', '3'), ('b1', '3'), ('a1', '5'), ('d1', '9')]
FRONT_A, FRONT_ANIM = callout_anim([
    ('White pawns in front', ' '.join(WP), [_wa(q) for q in WP]),
    ('Black pawns in front', ' '.join(BP), [_ba(q) for q in BP]),
], 1700)
RK_A, RK_ANIM = callout_anim([
    ('Rooks in the corners', 'a1 h1 a8 h8', [_wa('a1'), _wa('h1'), _ba('a8'), _ba('h8')]),
    ('Knights on the squares left over', 'b1 g1 b8 g8', [_wa('b1'), _wa('g1'), _ba('b8'), _ba('g8')]),
], 1700)
VAL_A, VAL_ANIM = callout_anim([
    ('Pawn = 1', 'e2', [_wa('e2')]),
    ('Bishop = 3', 'c1', [_wa('c1')]),
    ('Knight = 3', 'b1', [_wa('b1')]),
    ('Rook = 5', 'a1', [_wa('a1')]),
    ('Queen = 9', 'd1', [_wa('d1')]),
    ('All values', ' '.join(VAL_SQ), [_wa(q) for q in VAL_SQ]),
], 1600)

WALK = {
    # ---------------- The board ----------------
    'U003a': [
        S('There are 64 squares on the chess board.', show='nums'),
        S('32 squares are light and 32 are dark.', lab=[(q, 'light') for q in LIGHT] + [(q, 'dark') for q in DARK]),
        S('On a real board, the light square is at your bottom right.', m=[('good', 'h1')], lab=[('h1', 'h1')], anim={'steps': [['Light on bottom right', 'h1', None, 'mid']], 'ms': 1600}),
        S('Files are the eight columns, a to h.', anim='files'),
        S('Ranks are the eight rows, 1 to 8.', anim='ranks'),
        S('A square\'s name = file letter + rank number.', show='names', m=[('good', 'e1 f2 g6')], anim={'steps': [['Names of squares', 'e1 f2 g6', None, 'none']], 'ms': 1600}),
        S('Diagonals run at 45 degrees and never change colour.', m=[('good', 'a1 b2 c3 d4 e5 f6 g7 h8'), ('hl', 'a8 b7 c6 d5 e4 f3 g2 h1')], anim={'steps': [['Good squares', 'a1 b2 c3 d4 e5 f6 g7 h8', None, 'none'], ['Look here', 'a8 b7 c6 d5 e4 f3 g2 h1', None, 'none']], 'ms': 1600}),
        S('The two long diagonals have eight squares; the shortest have two.', m=[('lt', 'a1 b2 c3 d4 e5 f6 g7 h8 a8 b7 c6 d5 e4 f3 g2 h1'), ('hl', 'a2 b1 g1 h2 a7 b8 g8 h7')], a=[('a1', 'h8', 'his', 'long'), ('a8', 'h1', 'his', 'long'), ('a2', 'b1', 'capture', 'short'), ('g1', 'h2', 'capture', 'short'), ('a7', 'b8', 'capture', 'short'), ('g8', 'h7', 'capture', 'short')], anim='diags'),
    ],
    'U003b': [
        S('Kingside = files e-h (where you castle).', pos='ST', m=[('lt', 'e8 f8 g8 h8 e7 f7 g7 h7 e6 f6 g6 h6 e5 f5 g5 h5 e4 f4 g4 h4 e3 f3 g3 h3 e2 f2 g2 h2 e1 f1 g1 h1')], anim={'steps': [['file e', 'e1 e2 e3 e4 e5 e6 e7 e8', None, 'file'], ['file f', 'f1 f2 f3 f4 f5 f6 f7 f8', None, 'file'], ['file g', 'g1 g2 g3 g4 g5 g6 g7 g8', None, 'file'], ['file h', 'h1 h2 h3 h4 h5 h6 h7 h8', None, 'file'], ['Kingside', 'e1 e2 e3 e4 e5 e6 e7 e8 f1 f2 f3 f4 f5 f6 f7 f8 g1 g2 g3 g4 g5 g6 g7 g8 h1 h2 h3 h4 h5 h6 h7 h8', None, 'area']], 'ms': 1600}),
        S('Queenside = files a-d. The same for both colours.', pos='ST', m=[('dk', 'a8 b8 c8 d8 a7 b7 c7 d7 a6 b6 c6 d6 a5 b5 c5 d5 a4 b4 c4 d4 a3 b3 c3 d3 a2 b2 c2 d2 a1 b1 c1 d1')], anim={'steps': [['file a', 'a1 a2 a3 a4 a5 a6 a7 a8', None, 'file'], ['file b', 'b1 b2 b3 b4 b5 b6 b7 b8', None, 'file'], ['file c', 'c1 c2 c3 c4 c5 c6 c7 c8', None, 'file'], ['file d', 'd1 d2 d3 d4 d5 d6 d7 d8', None, 'file'], ['Queenside', 'a1 a2 a3 a4 a5 a6 a7 a8 b1 b2 b3 b4 b5 b6 b7 b8 c1 c2 c3 c4 c5 c6 c7 c8 d1 d2 d3 d4 d5 d6 d7 d8', None, 'area']], 'ms': 1600}),
        S('Up to the middle line is your defence area; past it is the attack area.', pos='Ra1 Nb1 Bc1 Qd1 Ke1 Bf1 Ng1 Rh1 Pa2 Pb2 Pc2 Pd2 Pe2 Pf2 Pg2 Ph2', m=[('dk', 'a1 b1 c1 d1 e1 f1 g1 h1 a2 b2 c2 d2 e2 f2 g2 h2 a3 b3 c3 d3 e3 f3 g3 h3 a4 b4 c4 d4 e4 f4 g4 h4'), ('lt', 'a5 b5 c5 d5 e5 f5 g5 h5 a6 b6 c6 d6 e6 f6 g6 h6 a7 b7 c7 d7 e7 f7 g7 h7 a8 b8 c8 d8 e8 f8 g8 h8')], anim={'steps': [['Defence area', 'a1 b1 c1 d1 e1 f1 g1 h1 a2 b2 c2 d2 e2 f2 g2 h2 a3 b3 c3 d3 e3 f3 g3 h3 a4 b4 c4 d4 e4 f4 g4 h4', None, 'area'], ['Attack area', 'a5 b5 c5 d5 e5 f5 g5 h5 a6 b6 c6 d6 e6 f6 g6 h6 a7 b7 c7 d7 e7 f7 g7 h7 a8 b8 c8 d8 e8 f8 g8 h8', None, 'area']], 'ms': 1900}),
        S('Small centre: d4, e4, d5, e5. This is where the pawns belong.', m=[('hl', 'd4 e4 d5 e5')], anim={'steps': [['d4', 'd4'], ['d4, e4', 'd4 e4'], ['d4, e4, d5', 'd4 e4 d5'], ['Small centre: d4, e4, d5, e5', 'd4 e4 d5 e5']], 'ms': 1400}),
        S('Large centre: the twelve squares around it, from c3 to f6.', m=[('lt', RING), ('hl', 'd4 e4 d5 e5')], anim={'steps': [['Small centre', 'd4 e4 d5 e5', None, 'area'], ['The 12 squares around it', RING, None, 'area'], ['Large centre', RING + ' d4 e4 d5 e5', None, 'area']], 'ms': 2400}),
    ],
    'U003c': [
        S('Each side has 1 king, 1 queen, 2 rooks, 2 bishops, 2 knights and 8 pawns.', pos='ST', flip=False, a=COUNT_A, anim=COUNT_ANIM),
        S('Major pieces: queen and rooks.', pos='ST', m=[('good', 'd1 a1 h1 d8 a8 h8')], a=MAJOR_A, anim=MAJOR_ANIM),
        S('Minor pieces: bishops and knights.', pos='ST', m=[('good', 'c1 f1 b1 g1 c8 f8 b8 g8')], a=MINOR_A, anim=MINOR_ANIM),
        S('Pawns are pawns, not pieces.', pos='ST', m=[('lt', PAWN_SQ)], a=PAWN_A, anim=PAWN_ANIM),
        S('Values: pawn 1, bishop or knight 3, rook 5, queen 9. This count starts your judgement. It is not the final answer.', pos='ST', m=[('good', ' '.join(VAL_SQ))], lab=VAL_LAB, a=VAL_A, anim=VAL_ANIM),
    ],
    'U003d': [
        S('Light square at the bottom right.', m=[('good', 'h1')], lab=[('h1', 'light')]),
        S('White queen on file d: d1 (light square). Black queen on file d: d8 (dark square).', pos='Qd1 qd8', m=[('good', 'd1'), ('hl', 'd8')], lab=[('d1', 'd1'), ('d8', 'd8')], anim={'steps': [['White queen: d1 (light)', 'd1'], ['Black queen: d8 (dark)', 'd8']], 'ms': 1000}),
        S('King next to the queen: e1 for White, e8 for Black. The king stands on file e.', pos='Qd1 Ke1 qd8 ke8', m=[('good', 'e1 e8')], lab=[('e1', 'e1'), ('e8', 'e8'), ('d1', 'd1'), ('d8', 'd8')], anim={'steps': [['White queen d1, king e1', 'd1 e1'], ['Black queen d8, king e8', 'd8 e8']], 'ms': 1000}),
        S('A bishop next to each of them, as an advisor: c1 and f1 for White, c8 and f8 for Black.', pos='Qd1 Ke1 Bc1 Bf1 qd8 ke8 bc8 bf8', m=[('good', 'c1 f1 c8 f8')], lab=[('c1', 'c1'), ('f1', 'f1'), ('c8', 'c8'), ('f8', 'f8')], anim={'steps': [['White bishops: c1 and f1', 'c1 f1'], ['Black bishops: c8 and f8', 'c8 f8']], 'ms': 1000}),
        S('Rooks in the corners; knights on the squares left over.', pos='Ra1 Nb1 Bc1 Qd1 Ke1 Bf1 Ng1 Rh1 ra8 nb8 bc8 qd8 ke8 bf8 ng8 rh8', m=[('good', 'a1 h1 b1 g1 a8 h8 b8 g8')], a=RK_A, anim=RK_ANIM),
        S('The eight pawns in front.', pos='ST', m=[('good', PAWN_SQ)], a=FRONT_A, anim=FRONT_ANIM),
    ],
    'U003e': [
        S('Two pieces never stand on one square.', pos='Ke1 Pe4 ke8', anim={'steps': [['Two pieces never stand on one square.', 'e1 e4 e8', None, 'none']], 'ms': 1600}),
        S('White moves first; then players take turns, one move each, and can never pass.', pos='ST', a=[('e2', 'e4', 'pick', '1'), ('e7', 'e5', 'his', '2')], anim='arrows'),
        S('One turn = one move. White moved the same knight on both turns: from b1 to c3, then from c3 to e4. His other men did not move at all.', pos='Ke1 Ra1 Bc1 Nb1 ke8 nb8', a=[('b1', 'c3', 'jump', 'White: b1 to c3'), ('b8', 'c6', 'jump', 'Black: b8 to c6'), ('c3', 'e4', 'jump', 'White: c3 to e4')], anim={'steps': [['Turn 1 (White): knight b1 to c3', 'b1 c3', [0], 'none'], ['Turn 1 (Black): knight b8 to c6', 'b8 c6', [1], 'none'], ['Turn 2 (White): same knight c3 to e4', 'c3 e4', [2], 'none'], ['White moved 1 man twice; these 3 men got 0 moves', 'a1 c1 e1', [], 'none']], 'ms': 1800}),
        S('The setup order matters only on a real board. Online the position is always right.', pos='ST'),
    ],
    # ---------------- Pawns ----------------
    'U004a': [
        S('Ranks are counted from your own side; square names never change.', pos='ST', m=[('lt', 'a1 b1 c1 d1 e1 f1 g1 h1 a2 b2 c2 d2 e2 f2 g2 h2')], anim={'steps': [['Ranks are counted from your own side; square names never change.', 'a1 b1 c1 d1 e1 f1 g1 h1 a2 b2 c2 d2 e2 f2 g2 h2', None, 'none']], 'ms': 1600}),
        S('Your king starts on your 1st rank and your pawns on your 2nd, whether you are White or Black.', pos='ST', m=[('lt', 'a1 b1 c1 d1 e1 f1 g1 h1 a2 b2 c2 d2 e2 f2 g2 h2')], anim={'steps': [['1st rank', 'a1 b1 c1 d1 e1 f1 g1 h1'], ['2nd rank', 'a2 b2 c2 d2 e2 f2 g2 h2']], 'ms': 1900}),
        S('For Black, the 1st rank is rank 8 and the 2nd rank is rank 7.', pos='ST', flip=True, m=[('lt', 'a8 b8 c8 d8 e8 f8 g8 h8 a7 b7 c7 d7 e7 f7 g7 h7')], anim={'steps': [['1st rank', 'a8 b8 c8 d8 e8 f8 g8 h8'], ['2nd rank', 'a7 b7 c7 d7 e7 f7 g7 h7']], 'ms': 1900}),
        S('Square names never flip: your king is on e1 as White and on e8 as Black; h8 is h8 for both.', pos='ST', m=[('good', 'e1 e8 h8')], a=[_wa('e1'), _ba('e8')], anim={'steps': [['e1', 'e1', [0], 'mid'], ['e8', 'e8', [1], 'mid']], 'ms': 1600}),
    ],
    'U004b': [
        S('From its starting rank it may go one or two squares.', pos='Ke1 Pe2 Pd2 ke8', m=[('good', 'e3 d4')], lab=[('e3', '1'), ('d4', '2')], a=[('e2', 'e3', 'pick'), ('d2', 'd4', 'pick')], anim={'steps': [['From its starting rank pawn may go one or two squares.', 'e3', [0], 'below'], ['From its starting rank pawn may go one or two squares.', 'd4', [1], 'below']], 'ms': 2000}),
        S('After that, it moves one square at a time, forever.', pos='Ke1 Pe4 ke8', a=[('e4', 'e5', 'pick', '1')], anim={'steps': [['After that, it moves one square at a time, forever.', 'e5', [0], 'below']], 'ms': 2000}),
        S('It moves straight forward and captures one square diagonally forward.', pos='Ke1 Pe4 ke8 pd5 pf5', m=[('good', 'd5 f5')], a=[('e4', 'e5', 'pick', 'move'), ('e4', 'd5', 'capture', 'capture')], anim={'steps': [['pawn moves straight but captures diagonally', 'e5', [0], 'below'], ['pawn moves straight but captures diagonally', 'd5', [1], 'below', None, 'reset']], 'ms': 2000}),
        S('Always straight, never backward.', pos='Ke1 Pe4 ke8 pd5', m=[('good', 'e5 d5'), ('bad', 'e3')], a=[('e4', 'e5', 'pick'), ('e4', 'd5', 'capture'), ('e4', 'e3', 'out')], anim={'steps': [['Straight up: right', 'e5', [0], 'none'], ['Diagonal capture: right', 'd5', [1], 'none', None, 'reset'], ['Backward: wrong', 'e3', [2], 'none', None, 'reset']], 'ms': 2000}),
        S('A man right in front stops it completely: no move, no capture.', pos='Ke1 Pe4 ke8 ne5', m=[('bad', 'e5')], anim={'steps': [['A man right in front stops it completely: no move, no capture.', 'e5', None, 'none']], 'ms': 1600}),
        S('All pawns are free at the start; after 1.e4 e5 those two block each other.', pos='Ke1 Pe4 ke8 pe5', m=[('hl', 'e4 e5')], anim={'steps': [['All pawns are free at the start; after 1.e4 e5 those two block each other.', 'e4 e5', None, 'none']], 'ms': 1600}),
        S('Capturing is a choice: a man on a diagonal in front may be taken or left.', pos='Ke1 Pe4 ke8 pd5', m=[('good', 'd5 e5')], a=[('e4', 'd5', 'capture'), ('e4', 'e5', 'pick')], anim={'steps': [['Capturing is a choice: a man on a diagonal in front may be taken or left.', 'd5', [0], 'none'], ['Capturing is a choice: a man on a diagonal in front may be taken or left.', 'e5', [1], 'none', None, 'reset']], 'ms': 2000}),
    ],
    'U004c': [
        S('First take the captured man off the board.', pos='Ke1 Pe4 ke8 pd5', m=[('bad', 'd5')]),
        S('Then put your pawn on the empty square.', pos='Ke1 Pe4 ke8', m=[('good', 'd5')], a=[('e4', 'd5', 'capture')]),
        S('Never drag your piece through the enemy man.', pos='Ke1 Pe4 ke8 pd5', m=[('good', 'd5')], a=[('e4', 'd5', 'capture')]),
        S('Drill this habit once on a real board: no computer game teaches it.', pos='Ke1 Pd5 ke8', m=[('good', 'd5')]),
    ],
    'U004d': [
        S('From its 2nd rank a pawn is five moves from promotion.', pos='Ke1 Pa2 ke8', m=[('lt', 'a3 a4 a5 a6 a7 a8')], lab=[('a8', 'queen')], anim={'steps': [['a3 or a4 (first move)', 'a3 a4'], ['a5', 'a5'], ['a6', 'a6'], ['a7', 'a7'], ['a8 = queen', 'a8']], 'ms': 750}),
        S('From its 6th rank it is only two moves away.', pos='Ke1 Pa6 ke8', m=[('lt', 'a7 a8')], a=[('a6', 'a8', 'pick', '1-2')]),
        S('Ask: can it move at all (what is in front)? Does it want to capture (what is diagonally in front)?', pos='Ke1 Pe4 ke8 pe5 nd5', m=[('bad', 'e5'), ('good', 'd5')], a=[('e4', 'd5', 'capture')]),
        S('A blocked pawn is not a blunder by itself. Pawn chains are made of blocked pawns; the square in front of a blocked pawn is a good home for a knight or bishop.', pos='Ke1 Pd4 Pe5 ke8 pd5', m=[('good', 'd4 e5'), ('bad', 'd5')]),
    ],
    'U004e': [
        S('A pawn can never go back, so every push is permanent.', pos='Ke1 Pd4 ke8', a=[('d4', 'd5', 'pick', 'push'), ('d5', 'd4', 'out', 'never back')], anim='arrows'),
        S('Before you push, check what it weakens.', pos='Ke1 Pe4 ke8 pd6', m=[('bad', 'd5 f5')], a=[('e4', 'e5', 'pick')]),
        S('Do not push a pawn two squares past its neighbours if that makes a permanently weak square or a backward pawn behind it.', pos='Ke1 Pe4 Pf2 ke8', m=[('bad', 'e3')], a=[('f2', 'f4', 'pick')]),
        S('Ask three questions before a push: (1) which squares can a pawn never defend again? (2) did I make a backward pawn behind it? (3) can he put a piece on the weakened square?', pos='Ke1 Pe4 Pf2 ke8', m=[('bad', 'e3 g3')], a=[('f2', 'f4', 'pick')]),
    ],
    'U004f': [
        S('Example: ...f5.', pos='ST', a=[('f7', 'f5', 'his', '...f5')]),
        S('Wrong when White can later put a knight on e5: e5 becomes White\'s for good, and nothing can kick the knight off because the f-pawn is gone.', pos='Ke1 Nf3 ke8 pf5', m=[('good', 'e5')], a=[('f3', 'e5', 'jump')]),
        S('Kept on f7, the pawn can kick that knight with ...f6 whenever you want.', pos='Ke1 Ne5 ke8 pf7', m=[('bad', 'e5')], a=[('f7', 'f6', 'his', '...f6')]),
        S('Right where the pawn belongs: the Dutch ...f5 with ...Nf6 and ...d6, when f6 is no outpost for White.', pos='Ke1 ke8 pf5 pd6 nf6 ph6', m=[('good', 'e5'), ('hl', 'f6')]),
    ],
    'U004g': [
        S('Push pawns as a wave.', pos='Ke1 Pd4 Pe4 Pf4 ke8'),
        S('Pawns side by side that advance together keep protecting each other.', pos='Ke1 Pd4 Pe4 ke8', m=[('good', 'd4 e4')], a=[('d4', 'd5', 'pick'), ('e4', 'e5', 'pick')], anim='arrows'),
        S('Pawns that are not side by side (d5 and f5) break the harmony and leave the square between them weak for good.', pos='Ke1 Pd5 Pf5 ke8', m=[('bad', 'e5')]),
        S('Advancing all your pawns together is fine, as long as none is left behind and no square between them is given away.', pos='Ke1 Pc4 Pd4 Pe4 Pf4 ke8', m=[('good', 'c4 d4 e4 f4')]),
    ],
    'U004h': [
        S('Pushing far is not wrong by itself. The case to avoid: c5 after a queenside chase that gives him a hole on d5.', pos='Ke1 Pc4 ke8', m=[('bad', 'd5')], a=[('c4', 'c5', 'pick')]),
        S('The rule says: check what you give away for good. It does not say "do not move pawns".', pos='Ke1 Pe4 ke8', m=[('good', 'e4')]),
        S('If no enemy piece can reach the weak square in the foreseeable future, the weakness is only theory and the space you gained is real.', pos='Ke1 Pe5 ke8 ra8 nb8', m=[('good', 'e5'), ('bad', 'd5')]),
    ],
    # ---------------- Promotion ----------------
    'U005a': [
        S('A pawn that reaches the 8th rank must at once become a queen, rook, bishop or knight of its colour.', pos='Ke1 Pa7 ke8', m=[('good', 'a8')], a=[('a7', 'a8', 'pick', '=Q')], anim='arrows'),
        S('It is not optional and cannot be delayed.', pos='Ke1 Pa7 ke8', m=[('good', 'a8')], a=[('a7', 'a8', 'pick', 'now')]),
        S('Never a pawn (pawns do not go back) and never a second king.', pos='Ke1 Pa7 ke8', m=[('bad', 'a8')], lab=[('a8', 'Q R B N')]),
        S('Eight pawns can make eight queens, plus the first queen: nine in all.', pos='Ke1 Qd1 Pa2 Pb2 Pc2 Pd2 Pe2 Pf2 Pg2 Ph2 ke8', m=[('good', 'd1')], anim={'steps': [['eight pawns', 'a2 b2 c2 d2 e2 f2 g2 h2'], ['plus the first queen = nine', 'd1']], 'ms': 1100}),
    ],
    'U005b': [
        S('Almost always a queen, 99.9% of the time. The values: 9 beats 5, 3 and 3.', pos='Ke1 Pa7 ke8', m=[('good', 'a8')], a=[('a7', 'a8', 'pick', 'Q')]),
        S('The other 0.1%: a knight when it gives a check and fork that a queen cannot.', pos='Ke1 Pb7 kc6 ra6', m=[('good', 'b8')], a=[('b7', 'b8', 'pick', 'N+')]),
        S('A rook or bishop when a queen would stalemate the bare king. Look at the new piece\'s job: a queen that stalemates is worth less than a rook that wins.', pos='Kf6 Kh7 Pf7', m=[('good', 'f8')], a=[('f7', 'f8', 'pick', '=R')]),
    ],
    'U005c': [
        S('No spare queen in the set? A captured rook turned upside down is the new queen for the rest of the game.', pos='Kc1 Re8 ka6', m=[('good', 'e8')], lab=[('e8', 'queen')]),
        S('Older sets are like this; newer ones often include an extra queen.', pos='Kc1 Re8 ka6', m=[('good', 'e8')]),
        S('On a real board, agree before the game what an upside-down rook means, so it never turns into an argument.', pos='Kc1 Re8 ka6', m=[('good', 'e8')]),
    ],
    'U005d': [
        S('Promotion is an endgame event.', pos='Ke1 Pa5 ke8', m=[('lt', 'a6 a7 a8')]),
        S('On the way up a pawn is usually blocked, exchanged or won. Judge pawns by their distance from the far rank, not by how many there are.', pos='Ke1 Pc6 Pa4 ke8 ra8', m=[('good', 'c6'), ('lt', 'c7 c8')]),
        S('A pawn one square from promoting ties enemy pieces down even when it cannot move: the threat is the asset.', pos='Ke1 Pc7 ke8 ra8', m=[('good', 'c7'), ('bad', 'c8')], a=[('c7', 'c8', 'pick', '=Q'), ('a8', 'c8', 'his')], anim='arrows'),
    ],
    # ---------------- En passant ----------------
    'U006a': [
        S('En passant ("in passing") is a pawn-only capture.', pos='Ke1 Pe5 ke8 pd7', m=[('good', 'e5')], a=[('d7', 'd5', 'his', '...d5')]),
        S('When: your pawn is on your fifth rank, and an enemy pawn on its starting square moves two squares to land right beside it.', pos='Ke1 Pe5 ke8 pd7', m=[('good', 'e5'), ('hl', 'd5')], a=[('d7', 'd5', 'his', '...d5')]),
        S('How: capture it as if it had moved one square. Your pawn goes to the square it passed over, and his pawn is taken off.', pos='Ke1 Pe5 ke8 pd5', m=[('good', 'd6'), ('bad', 'd5')], a=[('e5', 'd6', 'capture', 'exd6')]),
        S('With two of your pawns on the fifth beside the double-stepping pawn, either may take.', pos='Ke1 Pc5 Pe5 ke8 pd7', m=[('good', 'c5 e5')], a=[('d7', 'd5', 'his'), ('c5', 'd6', 'pick'), ('e5', 'd6', 'pick')], anim='arrows'),
    ],
    'U006b': [
        S('It is optional, and it expires.', pos='Ke1 Pe5 ke8 pd5', m=[('good', 'd6')], a=[('e5', 'd6', 'pick', 'now')]),
        S('You may take only on the very next move after the double step. Any other move, even a king move, loses the right for the rest of the game.', pos='Ke1 Pe5 ke8 pd5', m=[('bad', 'd6')], a=[('e1', 'f1', 'pick'), ('e5', 'd6', 'out')], anim='arrows'),
        S('So watch for it the moment the pawn double-steps: most players miss it while thinking of something else.', pos='Ke1 Pe5 ke8 pd7', m=[('good', 'e5')], a=[('d7', 'd5', 'his'), ('e5', 'd6', 'capture')]),
    ],
    'U006c': [
        S('Not allowed when his pawn moved only one square.', pos='Ke1 Pe5 ke8 pd5', m=[('bad', 'd6')], lab=[('d5', 'moved 1')]),
        S('Not allowed when his pawn did not come from its starting square.', pos='Ke1 Pe5 ke8 pd5', m=[('bad', 'd5')], lab=[('d5', 'not start')]),
        S('Not allowed when your pawn is not on the fifth (a pawn on the sixth can never take en passant).', pos='Ke1 Pe6 ke8 pd5', m=[('bad', 'e6')], a=[('e6', 'd6', 'out')]),
    ],
    'U006d': [
        S('It is the one exception to "a pawn moves one way and captures another".', pos='Ke1 Pe5 ke8 pe6', m=[('good', 'e5')]),
        S('In openings it is routine: 1.e4 e6 2.e5 d5 3.exd6 in the French Advance is a normal developing move.', pos='Ke1 Pe5 ke8 pe6 pd7', m=[('good', 'd6')], a=[('d7', 'd5', 'his', '...d5'), ('e5', 'd6', 'capture', 'exd6')], anim='arrows'),
    ],
    'U006e': [
        S('The choice at move 23 (after 22...a5): 23.bxa6 en passant, or 23.Bf1? It depends on the a-file and the rook on a8.', pos='Ke1 Ra4 Bc4 Pb5 ke8 ra8 pa5', a=[('b5', 'a6', 'pick', 'bxa6'), ('c4', 'f1', 'his', 'Bf1')], anim='arrows'),
        S('Take when the a6 pawn can reach a7 before a bishop blocks on c6, a rook on a4 supports it, and White can meet ...Bc6 with Ng5 and Bxc6.', pos='Ke1 Ra4 Pa6 Nf3 Bc1 ke8 ra8', m=[('good', 'a6')], a=[('a6', 'a7', 'pick'), ('a4', 'a6', 'pick')]),
        S('Decline when the bishop reaches c6 and wins the b5 pawn.', pos='Ke1 Ra4 Pb5 ke8 ra8 bc6', m=[('bad', 'b5')]),
    ],
    'U006f': [
        S('En passant removes the a5 pawn; White\'s pawn lands on a6. The rook on a4 covers a6 and escorts it.', pos='Ke1 Ra4 Pa6 ke8 ra8', m=[('good', 'a6 a4')]),
        S('27.a7 forces the a8 rook to stay home and gives White a pawn on the seventh; 28.Ra6 ties the rook to defence.', pos='Ke1 Ra4 Pa7 ke8 ra8', m=[('good', 'a7')], a=[('a4', 'a6', 'pick', 'Ra6')]),
        S('Count the defenders of a8: the c6 bishop and the e4 knight cover the entry squares. So ...Bc6 Nxg5 etc trade them off.', pos='Ke1 Ra4 Pa7 Bc1 Nf3 ke8 ra8 bc6 ne4', m=[('bad', 'c6 e4')], a=[('f3', 'g5', 'jump', 'Ng5')]),
        S('Declining with 23.Bf1 Bc6 attacks b5, which has no defender: White loses time and the a5 pawn stays.', pos='Ke1 Ra4 Bf1 Pb5 ke8 ra8 pa5 bc6', m=[('bad', 'b5')], a=[('c6', 'b5', 'capture', '...Bc6')]),
    ],
    'U006g': [
        S('Limit: the capture is wrong when a bishop or knight can blockade a6 and no rook supports the pawn.', pos='Ke1 Pb5 ke8 pa5 nc6 ra8', m=[('bad', 'a6')]),
        S('Then keep the b5 pawn as a cramping pawn.', pos='Ke1 Pb5 ke8 pa5 nc6 ra8', m=[('good', 'b5')]),
    ],
    # ---------------- King ----------------
    'U007a': [
        S('The king stands for you.', pos='Ke1 ke8', m=[('good', 'e1 e8')]),
        S('He is the only man that can never be captured, so he stays on the board from the first move to the last, even when checkmated.', pos='Kf6 Qg7 kh8', m=[('good', 'h8'), ('hl', 'g7')]),
        S('He is the most important man, not the most powerful. The queen is still the strongest.', pos='Kf6 Qg7 kh8', m=[('good', 'h8'), ('hl', 'g7')]),
    ],
    'U007b': [
        S('One square in any direction. He is the slowest piece.', pos='Ke4 ke8', m=[('good', NEIGH['e4'])]),
        S('In the starting position he cannot move at all: his own pawns and the two pieces beside him box him in.', pos='ST', m=[('bad', 'd1 f1 d2 e2 f2'), ('hl', 'e1')]),
        S('He may never move into check: a square attacked by an enemy man is not available.', pos='Kd4 ka8 re8', m=[('bad', 'e3 e4 e5')]),
        S('He captures the way he moves. He may take an undefended man, never a defended man, and never the enemy king.', pos='Ke3 nd4 pf3 pg4 ke8', m=[('good', 'd4'), ('bad', 'f3')], a=[('e3', 'd4', 'capture')]),
        S('Two kings alone is a draw: one king cannot force mate on another.', pos='Ke4 ke8'),
    ],
    'U007c': [
        S('Cross out the squares his own men stand on.', pos='Ke4 Pd4 Pe3 kc8 nd5 pc6 rf8', m=[('bad', 'd4 e3')]),
        S('Cross out the squares an enemy man attacks.', pos='Ke4 Pd4 Pe3 kc8 nd5 pc6 rf8', m=[('bad', 'd4 e3 f3 f4 f5')]),
        S('Cross out defended enemy men.', pos='Ke4 Pd4 Pe3 kc8 nd5 pc6 rf8', m=[('bad', 'd4 e3 f3 f4 f5 d5')]),
        S('What is left is his move list: d3 and e5.', pos='Ke4 Pd4 Pe3 kc8 nd5 pc6 rf8', m=[('good', 'd3 e5')], a=[('e4', 'd3', 'pick'), ('e4', 'e5', 'pick')]),
    ],
    'U007d': [
        S('The king gets weaker near the edge: eight squares in the middle.', pos='Ke4 ke8', m=[('good', NEIGH['e4'])]),
        S('Five on an edge.', pos='Ke1 ke8', m=[('good', NEIGH['e1'])]),
        S('Three in a corner.', pos='Ka1 ke8', m=[('good', NEIGH['a1'])]),
        S('A king on the edge has half the moves of a central king. In an ending that is a real material difference.', pos='Ke1 ke8', m=[('good', NEIGH['e1'])]),
        S('That is why you walk him to the centre once the pieces are gone.', pos='Ke1 ke8', a=[('e1', 'e2', 'pick', 'e2'), ('e2', 'e3', 'pick', 'e3'), ('e3', 'e4', 'pick', 'e4')], anim='arrows'),
    ],
    'U007e': [
        S('Opening and middlegame: on his first rank, behind pawns and pieces. Every step forward is a square his pawns no longer cover.', pos='ST', m=[('good', 'e1')]),
        S('Endgame (once the queens are off): where the action is. He works as a piece that attacks, defends, blockades and escorts.', pos='Ke4 ke6 Pe5', m=[('good', 'e4')]),
        S('When you are winning, cut the enemy king off instead of checking him: checks push him where he wants to go.', pos='Ke4 Rf2 kh4', m=[('good', 'f2')]),
    ],
    # ---------------- Queen ----------------
    'U008a': [
        S('The queen is the most mobile man and the strongest piece.', pos='Qd4 ke8', m=[('good', 'd4')]),
        S('She moves any number of squares along ranks, files and diagonals: the king\'s eight directions without the one-square limit.', pos='Qd4 ka8', a=[('d4', 'd8', 'pick', 'file'), ('d4', 'd1', 'pick', 'file'), ('d4', 'a4', 'pick', 'rank'), ('d4', 'h4', 'pick', 'rank'), ('d4', 'a1', 'pick', 'diagonal'), ('d4', 'h8', 'pick', 'diagonal'), ('d4', 'a7', 'pick', 'diagonal'), ('d4', 'g1', 'pick', 'diagonal')], anim='arrows'),
        S('She cannot jump over men, hers or his. Her line stops at the first man; nothing beyond it is attacked.', pos='Qd4 Pd6 pf4 ke8', m=[('bad', 'd6 h4'), ('good', 'd5 e4 e5 f4')], a=[('d4', 'd5', 'pick'), ('d4', 'f4', 'capture')], anim='arrows'),
    ],
    'U008b': [
        S('27 from a small-centre square.', pos='Qd4 ke8', m=[('lt', QFREE)]),
        S('23 on b3.', pos='Qb3 ke8', m=[('lt', Q_B3)]),
        S('21 on a3.', pos='Qa3 ke8', m=[('lt', Q_A3)]),
        S('21 in a corner with free lines.', pos='Qa1 ke8', m=[('lt', Q_A1)]),
        S('17 in the a1 corner with a man on e1 cutting two lines.', pos='Qa1 Re1 ke8', m=[('lt', Q_A1_BLOCK), ('bad', 'e1')]),
        S('4 in a crowded pawn position.', pos='Qd1 Nb1 Bc1 Pc2 Pd2 Pe2 Ka4 kh8', m=[('lt', Q_CROWD)]),
        S('0 from her starting square, like the king.', pos='ST', m=[('bad', 'd1')]),
    ],
    'U008c': [
        S('Centralise her. The middle is worth more to her than to any other man: counts her squares before you place her.', pos='Qd4 ke8', m=[('good', 'd4')]),
        S('The corner is her worst square.', pos='Qa1 ke8', m=[('bad', 'a1')]),
        S('In the opening she waits at home anyway, because pieces can still chase her. She centralises once they are gone.', pos='ST', m=[('good', 'd1')]),
        S('A blocked queen is passive. When her own pawns cut her lines, move the pawn or admit she is not working.', pos='Qd1 Pc2 Pd2 Pe2 ke8', m=[('bad', 'c2 d2 e2')]),
        S('She needs open lines and a way out: place her where she can both attack and retreat.', pos='Qd4 ke8', m=[('good', 'd4')]),
    ],
    'U008d': [
        S('How she captures: the way she moves, but never a defended man.', pos='Qd4 pd5 ke8', m=[('good', 'd5')], a=[('d4', 'd5', 'capture')]),
        S('A queen given for a pawn loses on the spot: "any exchange involving the queen is bad for her owner".', pos='Qd4 pd5 pc6 ke8', m=[('bad', 'd5')], a=[('d4', 'd5', 'capture')]),
        S('Hunt what is loose, never what is defended: a defended pawn is bait.', pos='Qd4 ph4 pd5 pc6 ke8', m=[('good', 'h4'), ('bad', 'd5')], a=[('d4', 'h4', 'capture')]),
        S('Before every queen capture ask "is it defended?". If it is, add an attacker first or leave it.', pos='Qd4 ph4 pd5 pc6 ke8', m=[('good', 'h4'), ('bad', 'd5')]),
    ],
    # ---------------- Knight ----------------
    'U009a': [
        S('The knight is a minor piece because it cannot force mate.', pos='Ke1 Nc3 ke8', m=[('good', 'c3')]),
        S('Knight and king cannot force mate. Even two knights cannot force mate against a lone king, while two bishops can.', pos='Ke5 Nf3 ke8', m=[('good', 'e5 f3')]),
        S('Two bishops can force mate.', pos='Ke5 Bc4 Bf4 ke8', m=[('good', 'c4 f4')]),
        S('That is what separates the minor pieces from the major pieces.', pos='Ke1 Nc3 Bc1 ke8', m=[('good', 'c1 c3')]),
    ],
    'U009b': [
        S('Two squares straight, then turn the corner one square, left or right: an L.', pos='Nd4 ke8', m=[('good', 'f5')], a=[('d4', 'f5', 'jump', '2+1', 'f4')]),
        S('Turning first and then counting two lands on the same square. It is the same move.', pos='Nd4 ke8', m=[('good', 'f5')], a=[('d4', 'f5', 'jump', '2+1', 'f4'), ('d4', 'f5', 'jump', '1+2', 'd5')]),
        S('It is the only man that jumps over pieces. It captures only on the square it lands on, never what it jumped over.', pos='Ke1 Nd4 ke8 pd5 pf5', m=[('good', 'f5')], a=[('d4', 'f5', 'jump', 'capture', 'd5')], lab=[('d5', 'jumped over')]),
    ],
    'U009c': [
        S('It changes colour on every move (never dark to dark).', pos='Nb1 ke8', m=[('good', 'b1'), ('hl', 'a3 c3')], a=[('b1', 'a3', 'jump'), ('b1', 'c3', 'jump')]),
        S('An odd number of moves reaches the other colour; an even number reaches the same colour.', pos='Nb1 ke8', m=[('good', 'b1 b5'), ('hl', 'a3')], a=[('b1', 'a3', 'jump'), ('a3', 'b5', 'jump')]),
        S('So a plan that "must" put it on a square of the same colour in one move is impossible.', pos='Nb1 ke8', m=[('good', 'b1'), ('bad', 'c2')], a=[('b1', 'c2', 'out', 'no')]),
    ],
    'U009d': [
        S('Eight from the middle.', pos='Nd4 ke8', m=[('good', 'b3 b5 c2 c6 e2 e6 f3 f5')]),
        S('Six near the edge.', pos='Nc2 ke8', m=[('good', 'a1 a3 b4 d4 e1 e3')]),
        S('Four on the edge.', pos='Na3 ke8', m=[('good', 'b1 c2 c4 b5')]),
        S('Three on g1.', pos='Ng1 ke8', m=[('good', 'e2 f3 h3')]),
        S('Two in the corner.', pos='Na1 ke8', m=[('good', 'b3 c2')]),
        S('Count before you move it: that difference is material (the rim-and-corner rule).', pos='Na1 ke8', m=[('good', 'b3 c2')]),
        S('Strongest on a square no pawn can attack; weakest on the edge; the best blockader.', pos='Nd5 ke8', m=[('good', 'd5')]),
    ],
    'U009e': [
        S('A knight check cannot be blocked: there is no square between knight and king.', pos='Ke1 Nf6 ke8', m=[('good', 'f6')], a=[('f6', 'e8', 'check')]),
        S('Against it, count only captures and king moves.', pos='Ke1 Nf6 ke8', m=[('good', 'f6')], a=[('f6', 'e8', 'check')]),
    ],
    'U009f': [
        S('Smothered mate: the enemy king is boxed in by his own men, the knight jumps in and checks, the check cannot be blocked, and the king has no square.', pos='Ke1 Ne5 kh8 rg8 pg7 ph7', m=[('good', 'e5'), ('hl', 'h8')], a=[('e5', 'f7', 'jump', 'Nf7#')]),
        S('Learn the picture: king in the corner, his own rook and two pawns around him, your knight on the seventh rank.', pos='Ke1 Nf7 kh8 rg8 pg7 ph7', m=[('good', 'f7'), ('bad', 'g8 g7 h7')], a=[('f7', 'h8', 'jump', 'check')]),
    ],
    # ---------------- Check and mate ----------------
    'U010a': [
        S('The whole game points at the king: attack him, leave him no defence, and the game is over.', pos='Kf6 Qg7 kh8', m=[('good', 'g7'), ('bad', 'h8')]),
        S('A game ends in checkmate, a draw or resignation. Resignation ends it at once, and the player who resigns loses.', pos='Kf6 Qg7 kh8', m=[('good', 'g7')]),
        S('Two bare kings is the one draw you know so far.', pos='Ke4 ke8'),
    ],
    'U010b': [
        S('Check = an enemy man attacks the king\'s square. The king can never be captured, so a check must be answered.', pos='Ke1 kd8 re8', m=[('bad', 'e1')], a=[('e8', 'e1', 'check')]),
        S('Capture the attacker, with the king or any other man. It removes the threat and a piece, so look at it first.', pos='Ke1 Nc2 kc8 bb4', m=[('good', 'b4')], a=[('c2', 'b4', 'jump', 'Nxb4'), ('b4', 'e1', 'check')], anim='arrows'),
        S('Move the king to a square that is not in check. His own men, attacked squares and the enemy king\'s opposition take squares away.', pos='Ke1 Nc2 kc8 bb4', m=[('good', 'f1')], a=[('e1', 'f1', 'pick', 'Kf1')]),
        S('Block: put a man on the line of the check.', pos='Ke1 Nc2 Bc1 kc8 bb4', m=[('good', 'd2')], a=[('c1', 'd2', 'pick', 'Bd2')]),
        S('A knight check can never be blocked: there is no square between.', pos='Ke1 nf3 ke8', m=[('bad', 'e1')], a=[('f3', 'e1', 'jump', 'check')]),
    ],
    'U010c': [
        S('Sometimes all three exist, sometimes two or one. No method is best in the abstract: a queen block that gets captured is worse than a king step.', pos='Ke1 Nc2 Bc1 kc8 bb4', m=[('bad', 'e1'), ('good', 'b4 d2 f1')]),
        S('Blocking most often loses material, because you put a piece on the line of the strongest attacker.', pos='Ke1 Nc2 Bc1 kc8 bb4', m=[('bad', 'd2')], a=[('c1', 'd2', 'pick')]),
        S('So prefer capture, then escape. Block when the blocker is cheap or when the capture loses more.', pos='Ke1 Nc2 Bc1 kc8 bb4', m=[('good', 'b4 f1')]),
    ],
    'U010d': [
        S('Can I capture the attacker?', pos='Kf6 Qg7 kh8', m=[('bad', 'g7')], a=[('g7', 'h8', 'check')]),
        S('Can I block?', pos='Kf6 Qg7 kh8', m=[('bad', 'g7')], a=[('g7', 'h8', 'check')]),
        S('Can the king step somewhere safe?', pos='Kf6 Qg7 kh8', m=[('bad', 'g7 g8 h7'), ('hl', 'h8')], a=[('g7', 'h8', 'check')]),
        S('Three noes = mate. Otherwise it is only a check: never resign a position that is only a check.', pos='Kf6 Qg7 kh8', m=[('bad', 'g7 g8 h7'), ('hl', 'h8')], a=[('g7', 'h8', 'check', 'mate')]),
    ],
    'U010e': [
        S('A check he answers with a developing move, or with a capture of your piece, was a gift.', pos='Ke1 Qb5 ke8 nb8', m=[('good', 'b5')], a=[('b8', 'c6', 'jump', '...Nc6')]),
        S('Count his king\'s escapes before the material: a queen check on an open board is usually just a check.', pos='Ke1 Qa4 ke8', a=[('a4', 'e8', 'check')]),
        S('With the king\'s own pawns in the way, it is usually mate.', pos='Ke1 Nf7 kh8 rg8 pg7 ph7', m=[('good', 'f7'), ('bad', 'g8 g7 h7')], a=[('f7', 'h8', 'jump', 'check')]),
    ],
    # ---------------- Castling ----------------
    'U011a': [
        S('Castling is a special move (not a must). It is the only move where two of your men move in one turn: king and rook.', pos='Ke1 Rh1 ke8', m=[('good', 'e1 h1')]),
        S('Kingside (short): the king goes two squares toward the h-rook and the rook jumps to its other side: Kg1 and Rf1.', pos='Ke1 Rh1 ke8', m=[('good', 'g1 f1')], a=[('e1', 'g1', 'pick', 'Kg1'), ('h1', 'f1', 'pick', 'Rf1')], anim={'steps': [['king: e1 to g1', 'e1 g1', [0]], ['rook: h1 to f1', 'h1 f1', [1]]], 'ms': 1100}),
        S('Queenside (long): the same with the a-rook: Kc1 and Rd1.', pos='Ke1 Ra1 ke8', m=[('good', 'c1 d1')], a=[('e1', 'c1', 'pick', 'Kc1'), ('a1', 'd1', 'pick', 'Rd1')], anim={'steps': [['king: e1 to c1', 'e1 c1', [0]], ['rook: a1 to d1', 'a1 d1', [1]]], 'ms': 1100}),
    ],
    'U011b': [
        S('In a real game, first say that you are castling, before you touch anything, so your opponent and the arbiter see what you mean.', pos='Ke1 Rh1 ke8', m=[('good', 'e1 h1')]),
        S('Touch the king first, move it two squares and let go.', pos='Ke1 Rh1 ke8', a=[('e1', 'g1', 'pick', 'Kg1')]),
        S('Then put the rook beside it. (Touching the rook first and putting it on f1 is a rook move, and it counts: touch rule.)', pos='Kg1 Rh1 ke8', m=[('good', 'f1')], a=[('h1', 'f1', 'pick', 'Rf1')]),
    ],
    'U011c': [
        S('Why castle: it does two jobs in one move.', pos='Kg1 Rf1 Pf2 Pg2 Ph2 ke8'),
        S('The king goes behind an unbroken pawn wall.', pos='Kg1 Rf1 Pf2 Pg2 Ph2 ke8', m=[('good', 'f2 g2 h2')]),
        S('The rook leaves the corner for the central files: it develops and defends at once.', pos='Kg1 Rf1 Pf2 Pg2 Ph2 ke8', m=[('good', 'f1')]),
        S('Try to castle before move ten.', pos='Kg1 Rf1 Pf2 Pg2 Ph2 ke8'),
    ],
    'U011d': [
        S('The king has not moved.', pos='Ke1 Rh1 ke8', m=[('good', 'e1')]),
        S('That rook has not moved.', pos='Ke1 Rh1 ke8', m=[('good', 'h1')]),
        S('Every square between them is empty (the usual reason a beginner cannot castle).', pos='Ke1 Rh1 Nf1 ke8', m=[('bad', 'f1 g1')]),
        S('The king is not in check.', pos='Ke1 Rh1 ka8 re8', m=[('bad', 'e1')], a=[('e8', 'e1', 'check')]),
        S('The king does not pass through or land on an attacked square. Only the king\'s squares count: the rook may cross an attacked square.', pos='Ke1 Rh1 kc8 rf8', m=[('bad', 'f1')], a=[('f8', 'f1', 'check')]),
    ],
    'U011e': [
        S('The right is gone for good once the king or that rook moves, even if it comes back.', pos='Ke1 Rh1 ke8', m=[('good', 'e1 h1')], a=[('e1', 'f1', 'pick', '1'), ('f1', 'e1', 'out', '2')], anim='arrows'),
        S('Castling cannot answer a check. Deal with the check first; if only a king move does it, the right is gone.', pos='Ke1 Rh1 ka8 re8', m=[('bad', 'e1')], a=[('e8', 'e1', 'check')]),
    ],
    'U011f': [
        S('Castle for the position, not by habit.', pos='Kg1 Rf1 Pf2 Pg2 Ph2 ke8'),
        S('Kingside if the h-rook\'s file will matter.', pos='Kg1 Rf1 Pf2 Pg2 Ph2 ke8', m=[('good', 'f1')]),
        S('Queenside when you want the rook on d1 and the king out of the centre on the other wing.', pos='Kc1 Rd1 Pc2 Pb2 Pa2 ke8', m=[('good', 'c1 d1')]),
    ],
    # ---------------- Stalemate ----------------
    'U012a': [
        S('Stalemate = the player to move has no legal move at all and is not in check. It is a draw.', pos='Kc7 Qb6 ka8', m=[('good', 'a8'), ('bad', 'a7 b7 b8')]),
        S('A single pawn that can still step means no stalemate.', pos='Kc7 Qb6 ka8 pa2', m=[('good', 'a2')], a=[('a2', 'a1', 'pick')]),
        S('A pawn that cannot move does not help: this black pawn on a3 is blocked by the pawn on a2 and gives zero moves.', pos='Kc7 Qb6 ka8 pa3 Pa2', m=[('good', 'a8'), ('bad', 'a7 b7 b8'), ('hl', 'a3')], lab=[('a2', 'blocks')]),
    ],
    'U012b': [
        S('In check with no defence = checkmate, a win.', pos='Kf6 Qg7 kh8', m=[('bad', 'g7 g8 h7'), ('hl', 'h8')], a=[('g7', 'h8', 'check')]),
        S('Not in check with no legal move = stalemate, a draw.', pos='Kc7 Qb6 ka8', m=[('bad', 'a7 b7 b8'), ('hl', 'a8')]),
        S('Anything else is just a check or a normal position.', pos='Ke1 Qa4 ke8', a=[('a4', 'e8', 'check')]),
    ],
    'U012c': [
        S('The winning side\'s job: always leave the enemy king one square.', pos='Kc6 Qb1 ka8', m=[('good', 'a7')]),
        S('King and queen against a bare king is a sure win. The only way to throw it away is to take the last square without giving check.', pos='Kc6 Qb6 ka8', m=[('bad', 'b8 a7 b7')]),
        S('Before the final squeeze, count both the king\'s squares and his other legal moves.', pos='Kc6 Qb1 ka8', m=[('good', 'a7')]),
        S('Keep a spare tempo (a pawn not yet pushed, or a queen move that takes no square) to turn "almost mate" into mate.', pos='Kc6 Qb1 ka8 Pa2', m=[('good', 'a2')]),
        S('Watch the mirror trap: a promotion that looks like mate but is not. Qb7?? is captured, and the "won" position becomes a long queen-against-king lesson.', pos='Ke1 Qb7 ka8', m=[('bad', 'b7')], a=[('a8', 'b7', 'capture', 'Kxb7')]),
    ],
    'U012d': [
        S('The losing side\'s job: play on.', pos='Kc6 Qb1 ka8', m=[('good', 'a8')]),
        S('A lone king can still draw by stalemate. Resigning with only a king throws away a result; even good players do this when short of time.', pos='Kc7 Qb6 ka8', m=[('hl', 'a8')]),
        S('With the lone king: stay in the corner, take every square you are given, and never resign before mate is on the board.', pos='Kc6 Qb1 ka8', m=[('good', 'a8 a7')]),
    ],
}

# ---- Upgrade pass: every slide gets a slow step animation ----
KIND_LAB = {'good': 'Good squares', 'bad': 'Bad squares', 'hl': 'Look here', 'lt': 'These squares', 'dk': 'These squares'}


def _short(h):
    t = h.strip().rstrip('.')
    if len(t) <= 44:
        return t
    cut = t[:41].rsplit(' ', 1)[0]
    return cut + '...'


def _fen_sq(f):
    out = []
    for ri, row in enumerate(f.split('/')):
        c = 0
        rank = 8 - ri
        for ch in row:
            if ch.isdigit():
                c += int(ch)
            else:
                out.append(FILES[c] + str(rank))
                c += 1
    return out


def upgrade_slides():
    for slides in WALK.values():
        for s in slides:
            if s.get('anim'):
                continue
            if s.get('a'):
                s['anim'] = 'arrows'
                continue
            m = s.get('m') or []
            if m:
                if len(m) == 1:
                    h = s['h'].strip().rstrip('.')
                    lab = h if len(h) <= 44 else KIND_LAB.get(m[0][0], 'Look here')
                    steps = [[lab, m[0][1], None, 'mid']]
                else:
                    steps = [[KIND_LAB.get(k, 'Look here'), v, None, 'mid'] for k, v in m]
                s['anim'] = {'steps': steps, 'ms': 1600}
                continue
            lab = s.get('lab') or []
            if lab:
                grp = {}
                for q, t in lab:
                    grp.setdefault(t, []).append(q)
                steps = []
                tagly = set(grp) <= {'light', 'dark'}
                for t, qs in grp.items():
                    lt = {'light': 'Light squares', 'dark': 'Dark squares'}.get(t, t)
                    sty = {'light': 'lt', 'dark': 'dk'}.get(t)
                    st = [lt, ' '.join(qs), None, 'none' if tagly else 'mid']
                    if sty:
                        st.append(sty)
                    steps.append(st)
                s['anim'] = {'steps': steps, 'ms': 1600}
                if tagly:
                    s.pop('lab', None)
                continue
            if s.get('show'):
                continue
            sq = _fen_sq(s.get('fen', ''))
            if not sq:
                sq = ALL
            hh = s['h'].strip().rstrip('.')
            s['anim'] = {'steps': [[hh, ' '.join(sq), None, 'mid']], 'ms': 1600}


upgrade_slides()

# ---- Slow pass: no step runs faster than 1.6s (same as the first lessons) ----
MIN_MS = 1600
for _sl in WALK.values():
    for _s in _sl:
        _an = _s.get('anim')
        if isinstance(_an, dict):
            _an['ms'] = max(_an.get('ms') or 0, MIN_MS)
