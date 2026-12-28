"""Part 9, Calculation and Evaluation (M77 on).

One master method for every example: each board is walked through the same seven steps, and every sentence
is computed from the position itself. A board is used for a point only if it passes that point's test.
"""
import glob
import json
import os
import random

import chess

from tactics_common import P, R, X, Q

HERE = os.path.dirname(os.path.abspath(__file__))
PACKS = os.path.join(HERE, '..', 'practice', 'lichess')
NAME = {1: 'pawn', 2: 'knight', 3: 'bishop', 4: 'rook', 5: 'queen', 6: 'king'}
VAL = {1: 1, 2: 3, 3: 3, 4: 5, 5: 9, 6: 0}
sq = chess.square_name
STEPS = ['1 STOP: what is going on?', '2 SIGNS: what is weak?', '3 LIST: checks, captures, threats',
         '4 SPICE: which candidate does the most?', '5 LINE: play it out, move by move',
         '6 SAFETY: what can they still do?', '7 JUDGE: material, king, pieces, pawns']


def side(c):
    return 'White' if c else 'Black'


def join(x, limit=6):
    x = list(x)
    more = len(x) - limit
    x = x[:limit]
    if more > 0:
        x.append('%d more' % more)
    if len(x) < 2:
        return ''.join(x)
    return ', '.join(x[:-1]) + ' and ' + x[-1]


def material(b, c):
    return sum(VAL[p.piece_type] for p in b.piece_map().values() if p.color == c)


def pieces_of(b, c):
    return [s for s, p in sorted(b.piece_map().items()) if p.color == c and p.piece_type not in (1, 6)]


def label(b, s):
    return '%s on %s' % (NAME[b.piece_type_at(s)], sq(s))


def loose(b, c):
    return [s for s in pieces_of(b, c) if not b.attackers(c, s)]


def semi(b, c):
    return [s for s in pieces_of(b, c) if len(b.attackers(c, s)) == 1 and len(b.attackers(not c, s)) == 1]


def trapped(b, c):
    """Pieces of colour c that are attackable and have no square where they are not lost."""
    bb = b.copy(stack=False)
    bb.turn = c
    out = []
    for s in pieces_of(b, c):
        t = b.piece_type_at(s)
        moves = [m for m in bb.pseudo_legal_moves if m.from_square == s]
        if not b.attackers(not c, s):
            continue
        if all(any(VAL[b.piece_type_at(a)] < VAL[t] for a in b.attackers(not c, m.to_square))
               or (b.attackers(not c, m.to_square) and len(b.attackers(c, m.to_square)) < 2) for m in moves):
            out.append(s)
    return out


def safe_squares(b, c):
    k = b.king(c)
    nk = b.copy(stack=False)
    nk.remove_piece_at(k)
    return [s for s in chess.SquareSet(chess.BB_KING_ATTACKS[k])
            if b.color_at(s) != c and not nk.attackers(not c, s)]


def checks_of(b):
    return [m for m in b.legal_moves if b.gives_check(m)]


def captures_of(b):
    return sorted((m for m in b.legal_moves if b.is_capture(m)),
                  key=lambda m: -VAL[b.piece_type_at(m.to_square) or 1])


def mate_threats(b, only=None):
    """Quiet moves after which a mate in one is threatened."""
    out = []
    for m in ([only] if only else list(b.legal_moves)):
        if b.gives_check(m) or b.is_capture(m):
            continue
        b.push(m)
        b.push(chess.Move.null())
        hit = False
        if not b.is_check():
            for x in list(b.legal_moves):
                if b.gives_check(x):
                    b.push(x)
                    hit = b.is_checkmate()
                    b.pop()
                    if hit:
                        break
        b.pop()
        b.pop()
        if hit:
            out.append(m)
    return out


def pawn_facts(b, c):
    files = [chess.square_file(s) for s in b.pieces(1, c)]
    double = len(files) - len(set(files))
    iso = sum(1 for f in files if f - 1 not in files and f + 1 not in files)
    passed = 0
    for s in b.pieces(1, c):
        f, r = chess.square_file(s), chess.square_rank(s)
        passed += not any(abs(chess.square_file(t) - f) <= 1 and ((chess.square_rank(t) > r) if c else (chess.square_rank(t) < r))
                          for t in b.pieces(1, not c))
    return '%d passed, %d doubled, %d isolated' % (passed, double, iso)


class Pz:
    def __init__(self, pid, fen, moves, rating):
        self.id, self.fen, self.uci, self.rating = pid, fen, moves, rating
        self.b = chess.Board(fen)
        self.me = self.b.turn
        self.mv = [chess.Move.from_uci(u) for u in moves.split()]
        self.n = len(self.mv)
        self.men = len(self.b.piece_map())
        self.boards = [self.b]
        self.san = []
        for m in self.mv:
            x = self.boards[-1].copy(stack=False)
            self.san.append(x.san(m))
            x.push(m)
            self.boards.append(x)
        self.final = self.boards[-1]
        self.key = self.mv[0]
        self.kcheck = self.b.gives_check(self.key)
        self.kcap = self.b.is_capture(self.key)
        self.kquiet = not self.kcheck and not self.kcap
        self.mate = self.final.is_checkmate()
        self.gain = (material(self.final, self.me) - material(self.final, not self.me)) - (
            material(self.b, self.me) - material(self.b, not self.me))

    # ------------------------------------------------------------ the five spices of the key move
    def lost_guard(self):
        """A reply leaves a square that a later move of ours then uses."""
        for i in range(1, self.n - 1, 2):
            before, after = self.boards[i], self.boards[i + 1]
            m = self.mv[i]
            to = self.mv[i + 1].to_square
            if to != m.to_square and to in before.attacks(m.from_square) and to not in after.attacks(m.to_square):
                return i, to
        return None

    def common(self):
        """A later move lands next to their king on a square two of our pieces cover after the key move."""
        a, k = self.boards[1], self.b.king(not self.me)
        for i in range(2, self.n, 2):
            t = self.mv[i].to_square
            if chess.square_distance(t, k) <= 1 and len(a.attackers(self.me, t)) >= 2:
                return t
        return None

    def liberation(self):
        a = self.boards[1]
        for s, p in self.b.piece_map().items():
            if p.color == self.me and s != self.key.from_square and p.piece_type in (3, 4, 5) \
                    and self.key.from_square in self.b.attacks(s):
                new = a.attacks(s) - self.b.attacks(s)
                if any(self.mv[i].from_square == s and self.mv[i].to_square in new for i in range(2, self.n, 2)):
                    return s
        return None

    def interference(self):
        a, t = self.boards[1], self.key.to_square
        for s, p in self.b.piece_map().items():
            if p.color != self.me and p.piece_type in (3, 4, 5) and t not in (s,):
                gone = self.b.attacks(s) - a.attacks(s)
                if t in self.b.attacks(s) and any(self.mv[i].to_square in gone for i in range(2, self.n, 2)):
                    return s
        return None

    def lock(self):
        x, y = len(safe_squares(self.b, not self.me)), len(safe_squares(self.boards[1], not self.me))
        return (x, y) if y < x else None


def load():
    seen = {}
    for path in sorted(glob.glob(os.path.join(PACKS, '*.json'))):
        name = os.path.basename(path)[:-5]
        if name == 'index' or name.startswith('cc_'):
            continue
        for pid, fen, moves, rating in json.load(open(path, encoding='utf-8')):
            if pid not in seen:
                seen[pid] = (pid, fen, moves, rating)
    lst = list(seen.values())
    random.Random(7).shuffle(lst)
    return lst


RAW = load()
CACHE = {}


def get(t):
    if t[0] not in CACHE:
        CACHE[t[0]] = Pz(*t)
    return CACHE[t[0]]


def captures_piece(f, group):
    """Our line takes one of these enemy pieces (same square, before it has moved)."""
    moved = set()
    for i, m in enumerate(f.mv):
        if i % 2 == 0 and m.to_square in group and m.to_square not in moved and f.boards[i].is_capture(m):
            return True
        if i % 2:
            moved.add(m.from_square)
    return False


def hanging(f):
    return [s for s in loose(f.b, not f.me) if f.b.attackers(f.me, s)]


W = {
    'any': lambda f: f.n >= 3,
    'check': lambda f: f.kcheck and f.n >= 3,
    'capture': lambda f: f.kcap and not f.kcheck and f.n >= 3,
    'quiet': lambda f: f.kquiet and f.n >= 3,
    'threat': lambda f: f.kquiet and f.n >= 3 and bool(mate_threats(f.b.copy(), f.key)),
    'loose': lambda f: f.n >= 3 and captures_piece(f, loose(f.b, not f.me)),
    'semi': lambda f: f.n >= 3 and captures_piece(f, semi(f.b, not f.me)),
    'trapped': lambda f: f.n >= 3 and captures_piece(f, trapped(f.b, not f.me)),
    'backrank': lambda f: f.mate and f.n >= 3 and chess.square_rank(f.final.king(not f.me)) == (7 if f.me else 0)
    and chess.square_rank(f.mv[-1].to_square) == (7 if f.me else 0),
    'lastmove': lambda f: f.n >= 3 and f.lost_guard() is not None,
    'common': lambda f: f.n >= 3 and f.common() is not None,
    'liberation': lambda f: f.n >= 3 and f.liberation() is not None,
    'interference': lambda f: f.n >= 3 and f.interference() is not None,
    'lock': lambda f: f.n >= 3 and f.lock() is not None and f.lock()[1] == 0,
    'onecheck': lambda f: f.kcheck and f.n >= 3 and len(checks_of(f.b)) == 1,
    'manychecks': lambda f: f.kcheck and f.n >= 3 and len(checks_of(f.b)) >= 4,
    'fewest': lambda f: f.kcheck and f.n >= 3 and len(checks_of(f.b)) >= 3 and f.boards[1].legal_moves.count() == 1,
    'manycaptures': lambda f: f.n >= 3 and f.kcap and len(captures_of(f.b)) >= 4,
    'notgreedy': lambda f: f.n >= 3 and bool(hanging(f)) and f.key.to_square not in hanging(f),
    'long': lambda f: f.n >= 5,
    'quietmiddle': lambda f: f.n >= 5 and any(not f.boards[i].gives_check(f.mv[i]) and not f.boards[i].is_capture(f.mv[i])
                                              for i in range(2, f.n, 2)),
    'calm': lambda f: f.n >= 3 and (f.b.is_check() or any(f.b.piece_type_at(s) == 5 and f.b.attackers(not f.me, s)
                                                          for s in pieces_of(f.b, f.me))),
    'behind': lambda f: f.n >= 3 and material(f.b, f.me) + 3 <= material(f.b, not f.me),
    'material': lambda f: f.n >= 3 and not f.mate and f.gain >= 2 and not checks_of(f.final),
    'positional': lambda f: f.n >= 3 and not f.mate and 0 <= f.gain <= 1,
    'mate': lambda f: f.mate and f.n >= 3,
    'sacrifice': lambda f: f.n >= 3 and f.mv[1].to_square == f.key.to_square
    and VAL[f.b.piece_type_at(f.key.from_square)] > VAL[f.b.piece_type_at(f.key.to_square) or 6] ,
    'ownloose': lambda f: f.n >= 3 and bool(loose(f.b, f.me)) and f.kcheck,
}


# ---------------------------------------------------------------- the walk: one method, every board
def spices(f):
    out = []
    if f.lost_guard():
        i, t = f.lost_guard()
        out.append('weakness of the last move (after %s, %s is no longer guarded by that piece)' % (f.san[i], sq(t)))
    if f.common() is not None:
        out.append('common square %s (two of your pieces meet there)' % sq(f.common()))
    if f.liberation() is not None:
        out.append('liberation (the line of the %s opens)' % label(f.b, f.liberation()))
    if f.interference() is not None:
        out.append('interference (the %s is cut off)' % label(f.b, f.interference()))
    if f.lock():
        out.append('locking the king (free squares %d to %d)' % f.lock())
    return out


HEAD = {1: 'STEP 1 of 7 · STOP (look)', 2: 'STEP 2 of 7 · SIGNS (look)', 3: 'STEP 3 of 7 · LIST (think)',
        4: 'STEP 4 of 7 · PICK (think)', 5: 'STEP 5 of 7 · PLAY (prove)', 6: 'STEP 6 of 7 · SAFETY (prove)',
        7: 'STEP 7 of 7 · JUDGE (prove)'}
TAG = {1: 'Stop', 2: 'Signs', 3: 'List', 4: 'Pick', 5: 'Play', 6: 'Safety', 7: 'Judge'}


def back_rank(b, c):
    k, home = b.king(c), 0 if c else 7
    return chess.square_rank(k) == home and all(chess.square_rank(s) == home for s in safe_squares(b, c))


def blocked_lines(b, me):
    """My bishop, rook or queen stopped by my own piece, with an enemy piece or the king area behind it."""
    out = []
    for s, p in sorted(b.piece_map().items()):
        if p.color != me or p.piece_type not in (3, 4, 5):
            continue
        for t in b.attacks(s):
            if b.color_at(t) != me or b.piece_type_at(t) in (1, 6):
                continue
            x = b.copy(stack=False)
            x.remove_piece_at(t)
            k = b.king(not me)
            new = x.attacks(s) - b.attacks(s)
            if any((b.color_at(u) == (not me) and b.piece_type_at(u) != 1) or chess.square_distance(u, k) == 1 for u in new):
                out.append((t, s))
    return out


def names(b, lst):
    return join([label(b, s) for s in lst])


def walk_slide(f, st):
    b, me, them = f.b, f.me, not f.me
    a, steps = [], []

    def step(n, question, squares, answer, idx=(), reset=None):
        steps.append(['%d %s' % (n, TAG[n]), squares, list(idx), 'mid', None, reset,
                      '%s\nAsk: %s\n%s' % (HEAD[n], question, answer)])

    def marks(lst):
        return ' '.join(sq(s) for s in lst)

    d = material(b, me) - material(b, them)
    bal = 'Material is level.' if d == 0 else 'You are %d point%s %s.' % (abs(d), 's' if abs(d) != 1 else '', 'ahead' if d > 0 else 'behind')
    step(1, 'whose move is it, and what is the score?', sq(b.king(me)), 'You are %s to move. %s' % (side(me), bal), reset='reset')
    mine = [s for s in pieces_of(b, me) if b.attackers(them, s)]
    step(1, 'am I in check, or is a piece of mine attacked?', marks(mine) or sq(b.king(me)),
         'You are in check. Answer it first.' if b.is_check() else
         ('Attacked: %s.' % names(b, mine) if mine else 'No. Nothing of yours is attacked, so you have a free hand.'))

    lo, se, tr = loose(b, them), semi(b, them), trapped(b, them)
    step(2, 'which of their pieces has NO defender?', marks(lo), 'Loose: %s.' % names(b, lo) if lo else 'None. Every piece of theirs is defended.')
    step(2, 'which piece has only ONE defender and ONE attacker?', marks(se),
         'Half-guarded: %s.' % names(b, se) if se else 'None.')
    step(2, 'which of their pieces is short of squares?', marks(tr), 'Stuck: %s.' % names(b, tr) if tr else 'None.')
    free = safe_squares(b, them)
    step(2, 'how many free squares does their king have?', marks(free) or sq(b.king(them)),
         'King on %s: %s.' % (sq(b.king(them)), '%d (%s)' % (len(free), join([sq(s) for s in free])) if free else 'no free square at all'))
    step(2, 'is their back rank weak?', sq(b.king(them)),
         'Yes: their king cannot step off its back rank.' if back_rank(b, them) else 'No.')
    bl = blocked_lines(b, me)
    step(2, 'is one of my own pieces in the way?', marks([t for t, _ in bl]),
         'Yes: %s.' % join(['the %s blocks your %s' % (label(b, t), label(b, s)) for t, s in bl], 3) if bl else 'No.')
    ml = loose(b, me)
    step(2, 'which of MY pieces are loose?', marks(ml), '%s. Keep an eye on %s.' % (names(b, ml), 'it' if len(ml) == 1 else 'them') if ml else 'None. All your pieces are defended.')

    ch, ca, th = checks_of(b), captures_of(b), mate_threats(b.copy())
    for q, lst, none in (('what are ALL my checks?', ch, 'No check.'), ('what are my captures?', ca, 'No capture.'),
                         ('can I threaten mate?', th, 'No quiet move threatens mate in one.')):
        step(3, q, marks(dict.fromkeys(m.to_square for m in lst[:8])), join([b.san(m) for m in lst], 8) + '.' if lst else none)

    if f.kcheck:
        n = f.boards[1].legal_moves.count()
        why = 'it is a check, and they have only %d legal repl%s' % (n, 'y' if n == 1 else 'ies')
    elif f.kcap:
        why = 'it is a capture'
    elif mate_threats(b.copy(), f.key):
        why = 'it is a quiet move that threatens mate'
    else:
        why = 'it is a quiet move, because the forcing moves do not do enough here'
    sp = spices(f)
    step(4, 'which move on the list does the most?', sq(f.key.to_square), 'Pick %s: %s.' % (f.san[0], why))
    used = []
    for name, group in (('loose piece', lo), ('half-guarded piece', se), ('stuck piece', tr)):
        if captures_piece(f, group):
            used.append(name)
    if f.mate and back_rank(b, them):
        used.append('weak back rank')
    step(4, 'which signs and extra jobs (spice) does it use?', sq(f.key.to_square),
         'Signs used: %s.\nSpice: %s.' % (join(used) if used else 'none directly, the line creates its own chance',
                                           '; '.join(sp) if sp else 'none extra, it wins by force'))

    from tactics_anim import tell, arrow
    for i, m in enumerate(f.mv):
        bd = f.boards[i]
        idx = [len(a)]
        a.append(arrow(bd, m, 'pick' if i % 2 == 0 else 'his'))
        if bd.is_castling(m):
            r = chess.square_rank(m.from_square)
            f0, f1 = (7, 5) if chess.square_file(m.to_square) == 6 else (0, 3)
            idx.append(len(a))
            a.append([sq(chess.square(f0, r)), sq(chess.square(f1, r)), 'pick', '', None, None, None])
        text = '%s%s %s. %s' % (i // 2 + 1, '.' if i % 2 == 0 else '...', f.san[i], tell(f.boards, f.mv, i))
        if i % 2:
            left = [s for s in bd.attacks(m.from_square)
                    if s not in f.boards[i + 1].attacks(m.to_square) and not f.boards[i + 1].attackers(them, s)
                    and s != m.to_square]
            if left:
                text += ' Look: it left %s unguarded.' % join([sq(s) for s in left], 4)
        step(5, 'what is my move?' if i % 2 == 0 else 'what is their best reply?', sq(m.to_square), text, idx)

    end = f.final
    if f.mate:
        step(6, 'what can they do to me now?', sq(end.king(them)), 'Nothing. It is checkmate.')
        from mates import anatomy
        step(7, 'who stands better?', sq(end.king(them)), 'You have won. ' + anatomy(end))
    else:
        probe = end.copy(stack=False)
        if probe.turn == me and not probe.is_check():
            probe.turn = them
        for q, lst in (('do they have a check?', checks_of(probe)), ('what can they capture?', captures_of(probe))):
            step(6, q, marks(dict.fromkeys(m.to_square for m in lst[:6])),
                 '%s. Look at each before you play your first move.' % join([probe.san(m) for m in lst]) if lst else 'Nothing.')
        d2 = material(end, me) - material(end, them)
        back, t = '', f.mv[-1].to_square
        takers = [m for m in probe.legal_moves if m.to_square == t and probe.turn == them]
        if takers and end.color_at(t) == me:
            m = min(takers, key=lambda m: VAL[probe.piece_type_at(m.from_square)] or 10)
            d2 -= VAL[end.piece_type_at(t)]
            x = probe.copy(stack=False)
            x.push(m)
            if any(y.to_square == t for y in x.legal_moves):
                d2 += VAL[probe.piece_type_at(m.from_square)]
            back = ' (counting their take-back %s)' % probe.san(m)
        mob = []
        for c in (me, them):
            x = end.copy(stack=False)
            x.turn = c
            mob.append(sum(1 for _ in x.pseudo_legal_moves))
        step(7, 'material?', '', 'Now %+d for you, it was %+d%s.' % (d2, d, back))
        step(7, 'king safety?', marks([end.king(me), end.king(them)]),
             'Free squares next to the king: yours %d, theirs %d.' % (len(safe_squares(end, me)), len(safe_squares(end, them))))
        step(7, 'active pieces and pawns?', '', 'Piece moves: %d for you, %d for them. Your pawns: %s.' % (mob[0], mob[1], pawn_facts(end, me)))
        step(7, 'so do I play it?', sq(f.key.to_square),
             'Yes: play %s, you gain %d point%s.' % (f.san[0], d2 - d, '' if d2 - d == 1 else 's') if d2 > d
             else 'Yes: %s is the best line here, keep this position in mind and improve from it.' % f.san[0])
    st['a'] = a
    st['anim'] = {'manual': True, 'ms': 1200, 'steps': steps}
    st['m'] = []


def walk_lesson(L):
    """Replace the plain animation of every board and task by the seven-step walk."""
    for _, points in L['sections']:
        for p in points:
            for st in p['bd']:
                walk_slide(CACHE[st.pop('pz')], st)
    for e in L['ex']:
        walk_slide(CACHE[e.pop('pz')], e['play'])
        e['how'] = 'Use the seven steps: Stop, Signs, List (checks, captures, threats), Pick, Play, Safety, Judge.'


# ---------------------------------------------------------------- lessons
def slide(f):
    moves = (f.n + 1) // 2
    cap = 'Press Next step. %s to move; the line is %s move%s long.' % (side(f.me), moves, '' if moves == 1 else 's')
    d = R(f.fen, cap, [(sq(f.key.from_square), sq(f.key.to_square), 'pick', f.san[0])], [('good', sq(f.key.to_square))])
    d['line'] = f.uci
    d['pz'] = f.id
    return d


def task(title, f, pt):
    goal = 'Find the move that starts the mate.' if f.mate else (
        'Find the move that wins material.' if f.gain >= 2 else 'Find the best move and judge the position after it.')
    e = X(title, 'move', pt, f.fen, '%s to move. %s Calculate the whole line before you touch a piece.' % (side(f.me), goal),
          f.uci.split()[0], 'Line: %s.' % ' '.join(f.san),
          'List the checks first, then captures, then threats.')
    e['line'] = f.uci
    e['pz'] = f.id
    return e


USED = set()
report = []


def find(way, k):
    """k fresh puzzles that pass the test, from readable boards."""
    out, seen = [], 0
    for t in RAW:
        if t[0] in USED or not 500 <= t[3] <= 1900 or len(t[2].split()) > 9:
            continue
        f = get(t)
        if not 8 <= f.men <= 26 or not W[way](f):
            continue
        out.append(f)
        seen += 1
        if seen >= k * 6:
            break
    out.sort(key=lambda f: (f.men * 30 + f.rating, f.id))
    out = out[:k]
    USED.update(f.id for f in out)
    for f in out:
        CACHE[f.id] = f
    return out


def build(block):
    lines = block.strip().split('\n')
    mid, title, theme = lines[0].split('|')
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
    for tag, lab in (('C', 'the idea'), ('T', 'how to do it'), ('F', 'where it goes wrong')):
        points = []
        for head, bullets, way in secs[tag]:
            boards = find(way, 2)
            if not boards:
                report.append('%s: no "%s" board for "%s"' % (mid, way, head))
                continue
            pt += 1
            points.append(P(head + '\n' + '\n'.join('- ' + x.strip() for x in bullets.split(';')),
                            [slide(f) for f in boards], theme))
            ex += [task(title, f, pt) for f in (find(way, 2) or boards)]
        if points:
            sections.append(('%s: %s' % (title, lab), points))
    return {'id': mid, 'part': 9, 'title': title, 'themes': [theme], 'gym': theme, 'look': look,
            'sections': sections, 'ex': ex, 'quiz': quiz}


BLOCKS = open(os.path.join(HERE, 'calc_text.txt'), encoding='utf-8').read().split('=== ')[1:]
L = {}
for _b in BLOCKS:
    _l = build(_b)
    L[_l['id']] = _l
