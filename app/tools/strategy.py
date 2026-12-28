"""Parts 11 to 13: Pawn Structure, Attacking the King, Planning.

Same engine as positional.py: one function per feature picks the board and explains it.
"""
import os

import chess

import positional as P0
from positional import (rel, fl, colour, pawns, passed, isolated, doubled, bishops, mine, hit, can_ever_hit, D, HITS)
from calc import sq, side, join, label, material, pieces_of, loose, safe_squares, mate_threats, VAL, NAME

HERE = os.path.dirname(os.path.abspath(__file__))


def at(name, c):
    """A square named from White's side, mirrored for Black."""
    s = chess.parse_square(name)
    return s if c else chess.square_mirror(s)


def has(b, c, *names, t=1):
    return all(b.piece_type_at(at(n, c)) == t and b.color_at(at(n, c)) == c for n in names)


def lst(squares):
    return join([sq(s) for s in squares], 8)


def both(f):
    return (f.me, not f.me)


def ours(f, kinds):
    return list(mine(f, kinds))


# ---------------------------------------------------------------- pawn structure
def islands(b, c):
    files = sorted({fl(s) for s in pawns(b, c)})
    return sum(1 for i, x in enumerate(files) if i == 0 or x - files[i - 1] > 1)


def isl(f):
    x, y = islands(f.b, f.me), islands(f.b, not f.me)
    if y - x >= 2 and x:
        return hit(0, pawns(f.b, not f.me), 'PAWN ISLANDS: you have %d, they have %d. Every extra island is another base their pieces must guard.' % (x, y))


def recapture(f):
    for i in range(0, f.n, 2):
        m, bd = f.mv[i], f.boards[i]
        if bd.piece_type_at(m.from_square) == 1 and bd.is_capture(m) and abs(fl(m.to_square) - 3.5) < abs(fl(m.from_square) - 3.5) \
                and i and f.mv[i - 1].to_square == m.to_square:
            return hit(i + 1, [m.to_square], 'RECAPTURE TOWARD THE CENTRE: %s takes back from the %s-file to the %s-file.' % (
                f.san[i], 'abcdefgh'[fl(m.from_square)], 'abcdefgh'[fl(m.to_square)]))


def structure_weak(f, kind):
    test = {'isolated': isolated, 'doubled': doubled}[kind]
    for c in (not f.me, f.me):
        w = [s for s in pawns(f.b, c) if test(f.b, s)]
        if (kind == 'doubled' and len(w) >= 2) or (kind == 'isolated' and w):
            return hit(0, w, '%s has %s pawns on %s. No healthy neighbour can do a pawn\'s job for them.' % (side(c), kind.upper(), lst(w)))


def iqp(f):
    for c in (not f.me, f.me):
        for n in ('d4', 'd5'):
            s = chess.parse_square(n)
            if f.b.piece_type_at(s) == 1 and f.b.color_at(s) == c and isolated(f.b, s) and f.men >= 18:
                front = s + (8 if c else -8)
                return hit(0, [s, front], 'ISOLATED QUEEN PAWN: %s\'s pawn on %s. It gives space and open lines; the square %s in front is where to blockade it.' % (side(c), n, sq(front)))


def backward_list(b, c):
    out = []
    step = 8 if c else -8
    for s in pawns(b, c):
        front = s + step
        if not 0 <= front < 64 or isolated(b, s):
            continue
        if any(abs(fl(t) - fl(s)) == 1 and rel(t, c) <= rel(s, c) for t in pawns(b, c)):
            continue
        if pawns(b, not c, fl(s)) or not (b.attackers(not c, front) & b.pieces(1, not c)):
            continue
        out.append((s, front))
    return out


def backward(f):
    for c in (not f.me, f.me):
        for s, front in backward_list(f.b, c):
            return hit(0, [s, front], 'BACKWARD PAWN: %s\'s pawn on %s cannot advance, because their enemy covers %s, and no pawn can help it. It sits on a half-open file.' % (side(c), sq(s), sq(front)))


def pawn_hole(f):
    them = not f.me
    z = [s for s in range(64) if 2 <= rel(s, them) <= 3 and 2 <= fl(s) <= 5 and not can_ever_hit(f.b, them, s)
         and f.b.color_at(s) == f.me and f.b.piece_type_at(s) != 1]
    if z and f.men >= 16:
        return hit(0, z, 'HOLE: no pawn of theirs can ever attack %s, and your piece already stands there.' % lst(z))


def passer(f, kind):
    for i, m, bd, a in mine(f, (1,)):
        s = m.to_square
        if m.promotion or not passed(a, s) or rel(s, f.me) < 3:
            continue
        if kind == 'push' and rel(s, f.me) >= 4:
            return hit(i + 1, [s], 'PASSED PAWN on %s: no enemy pawn can stop it any more. It has %d squares left to promote.' % (sq(s), 7 - rel(s, f.me)))
        mates_ = [t for t in pawns(a, f.me) if t != s and abs(fl(t) - fl(s)) == 1 and passed(a, t)]
        if kind == 'connected' and mates_:
            return hit(i + 1, [s, mates_[0]], 'CONNECTED PASSERS on %s and %s: each one guards the road of the other.' % (sq(s), sq(mates_[0])))
        if kind == 'protected' and a.attackers(f.me, s) & a.pieces(1, f.me):
            return hit(i + 1, [s], 'PROTECTED PASSER on %s: a pawn defends it, so their pieces cannot simply take it.' % sq(s))


def distant(f):
    b = f.b
    for s in pawns(b, f.me):
        others = [t for t in pawns(b, True) + pawns(b, False) if t != s]
        if passed(b, s) and others and fl(s) in (0, 1, 6, 7) and min(abs(fl(s) - fl(t)) for t in others) >= 3:
            if any(m.from_square == s for i, m, bd, a in mine(f, (1,))):
                return hit(0, [s], 'OUTSIDE PASSER on %s: far from all the other pawns. It drags their king or pieces away.' % sq(s))


def promote(f):
    for i, m, bd, a in mine(f, (1,)):
        if m.promotion:
            return hit(0, [m.from_square, m.to_square], 'The pawn on %s is a criminal that was never locked up: %s queens it.' % (sq(m.from_square), f.san[i]))


def stop_passer(f):
    them = not f.me
    ps = [s for s in pawns(f.b, them) if passed(f.b, s) and rel(s, them) >= 4]
    for s in ps:
        front = s + (8 if them else -8)
        for i in range(0, f.n, 2):
            if f.mv[i].to_square in (s, front):
                return hit(0, [s, front], 'THEIR PASSER on %s. Stop it first: %s deals with it on %s.' % (sq(s), f.san[i], sq(f.mv[i].to_square)))


def wing_count(b, c, files):
    return len([s for s in pawns(b, c) if fl(s) in files])


def majority(f):
    for name, files in (('queenside', (0, 1, 2)), ('kingside', (5, 6, 7))):
        x, y = wing_count(f.b, f.me, files), wing_count(f.b, not f.me, files)
        if x == y + 1 and y >= 1 and any(fl(m.to_square) in files for i, m, bd, a in mine(f, (1,))):
            return hit(0, [s for s in pawns(f.b, f.me) if fl(s) in files], 'PAWN MAJORITY on the %s: %d against %d. This is where a passed pawn can be made.' % (name, x, y))


def minority(f):
    for i, m, bd, a in mine(f, (1,)):
        files = (0, 1, 2) if fl(m.to_square) <= 2 else (5, 6, 7) if fl(m.to_square) >= 5 else None
        if not files:
            continue
        x, y = wing_count(bd, f.me, files), wing_count(bd, not f.me, files)
        if x == y - 1 and x >= 1 and any(a.color_at(t) == (not f.me) and a.piece_type_at(t) == 1 for t in a.attacks(m.to_square)):
            return hit(i + 1, [m.to_square], 'MINORITY ATTACK: you have %d pawns against %d here, and %s hits theirs to leave them weak.' % (x, y, f.san[i]))


def chain(b, c):
    ps = set(pawns(b, c))
    best = []
    for s in ps:
        for df in (-1, 1):
            run = [s]
            while True:
                t = run[-1] + (8 if c else -8) + df
                if 0 <= t < 64 and abs(fl(t) - fl(run[-1])) == 1 and t in ps:
                    run.append(t)
                else:
                    break
            if len(run) > len(best):
                best = run
    return best


def chains(f, kind):
    for c in (not f.me, f.me):
        run = chain(f.b, c)
        if len(run) < 3:
            continue
        if kind == 'see':
            return hit(0, run, 'PAWN CHAIN of %s: %s. It points to where that side has room.' % (side(c), '-'.join(sq(s) for s in run)))
        base = run[0]
        if c != f.me and any(f.boards[i].is_capture(f.mv[i]) and f.mv[i].to_square == base for i in range(0, f.n, 2)):
            return hit(0, run, 'Their chain %s rests on %s, the BASE. No pawn defends the base, so strike there.' % ('-'.join(sq(s) for s in run), sq(base)))


def pawn_break(f, kind):
    for i, m, bd, a in mine(f, (1,)):
        s = m.to_square
        foes = [t for t in a.attacks(s) if a.color_at(t) == (not f.me) and a.piece_type_at(t) == 1]
        if not foes or bd.is_capture(m):
            continue
        if kind == 'centre' and 2 <= fl(s) <= 5:
            return hit(i + 1, [s] + foes, 'CENTRAL BREAK: %s hits the pawn on %s and opens lines in the middle.' % (f.san[i], lst(foes)))
        if kind == 'wing' and fl(s) in (0, 1, 6, 7):
            return hit(i + 1, [s] + foes, 'WING BREAK: %s hits the pawn on %s to open a file or diagonal.' % (f.san[i], lst(foes)))


def centre(f, kind):
    b = f.b
    if f.men < 18:
        return None
    if kind == 'open' and not any(pawns(b, c, k) for c in (True, False) for k in (3, 4)):
        return hit(0, [chess.parse_square(n) for n in ('d4', 'd5', 'e4', 'e5')], 'OPEN CENTRE: no pawns on the d- or e-files. Pieces decide: speed, files and diagonals.')
    if kind == 'closed':
        locked = [s for s in pawns(b, True) if fl(s) in (2, 3, 4, 5) and b.piece_type_at(s + 8) == 1 and b.color_at(s + 8) is False]
        if len(locked) >= 2:
            return hit(0, locked + [s + 8 for s in locked], 'CLOSED CENTRE: the pawns on %s are locked. Play moves to the wings, and knights gain.' % lst(locked))


def push_cost(f):
    for i, m, bd, a in mine(f, (1,)):
        left = [t for t in bd.attacks(m.from_square) if not (a.attackers(f.me, t) & a.pieces(1, f.me))]
        if len(left) == 2 and not bd.is_capture(m) and 2 <= rel(m.to_square, f.me) <= 4:
            return hit(i + 1, left, 'A PAWN NEVER COMES BACK: after %s no pawn of yours guards %s. Count that price before you push.' % (f.san[i], lst(left)))


def pawn_tempo(f):
    for i, m, bd, a in mine(f, (1,)):
        foes = [t for t in a.attacks(m.to_square) if a.color_at(t) == (not f.me) and a.piece_type_at(t) not in (1, 6)]
        if foes:
            return hit(i + 1, [m.to_square] + foes, 'A PAWN HITS A PIECE: %s makes the %s move and gains time.' % (f.san[i], join([label(a, t) for t in foes])))


def shell(f, n_pawns, n_text, side_of=None):
    """A named structure on either side."""
    for c in (f.me, not f.me):
        if f.men >= 18 and has(f.b, c, *n_pawns):
            return c


def maroczy(f):
    for c in (f.me, not f.me):
        if f.men >= 18 and has(f.b, c, 'c4', 'e4') and not pawns(f.b, c, 3):
            return hit(0, [at(n, c) for n in ('c4', 'e4', 'd5', 'b5')], 'MAROCZY BIND: %s\'s pawns on %s and %s grip %s. The other side needs a b-pawn or d-pawn break to breathe.' % (
                side(c), sq(at('c4', c)), sq(at('e4', c)), sq(at('d5', c))))


def stonewall(f):
    c = shell(f, ('d4', 'f4'), '')
    if c is not None and (has(f.b, c, 'e3')):
        return hit(0, [at(n, c) for n in ('d4', 'e3', 'f4', 'e5')], 'STONEWALL of %s: pawns on d, e and f hold %s for a knight, and leave the square %s weak behind them.' % (side(c), sq(at('e5', c)), sq(at('e4', c))))


def benoni(f):
    for c in (f.me, not f.me):
        if f.men >= 18 and has(f.b, c, 'd5') and f.b.piece_type_at(at('d6', c)) == 1 \
                and f.b.color_at(at('d6', c)) == (not c) and (f.b.piece_type_at(at('c5', c)) == 1 and f.b.color_at(at('c5', c)) == (not c)):
            return hit(0, [at(n, c) for n in ('d5', 'd6', 'c5')], 'BENONI SHAPE: %s\'s pawn on %s wedges against %s and %s. One side plays the e-break in the centre, the other the b-break on the queenside.' % (
                side(c), sq(at('d5', c)), sq(at('c5', c)), sq(at('d6', c))))


def caro(f):
    for c in (f.me, not f.me):
        if f.men >= 18 and has(f.b, c, 'd4') and not pawns(f.b, c, 4) and f.b.piece_type_at(at('c6', c)) == 1 and f.b.color_at(at('c6', c)) == (not c) and pawns(f.b, not c, 4):
            return hit(0, [at(n, c) for n in ('d4', 'c6', 'c5', 'e5')], 'CARO / SLAV SHAPE: a pawn on %s against %s. The breaks to watch are on %s and %s.' % (
                sq(at('d4', c)), sq(at('c6', c)), sq(at('c5', c)), sq(at('e5', c))))


def french(f):
    for c in (f.me, not f.me):
        if f.men >= 18 and has(f.b, c, 'd4', 'e5'):
            d5, e6 = at('d5', c), at('e6', c)
            if all(f.b.piece_type_at(s) == 1 and f.b.color_at(s) == (not c) for s in (d5, e6)):
                return hit(0, [at('d4', c), at('e5', c), d5, e6], 'FRENCH WALL: %s\'s chain d-e against %s-%s. Attack the base of the wall, or break with the f-pawn.' % (side(c), sq(d5), sq(e6)))


def sicilian(f):
    for c in (f.me, not f.me):
        b = f.b
        if f.men >= 18 and not pawns(b, not c, 2) and not pawns(b, c, 3) and has(b, c, 'e4') and f.b.piece_type_at(at('d6', c)) == 1 and f.b.color_at(at('d6', c)) == (not c):
            g7 = at('g7', c)
            dragon = b.piece_type_at(g7) == 3 and b.color_at(g7) == (not c)
            return hit(0, [at('e4', c), at('d6', c), at('d5', c)] + ([g7] if dragon else []),
                       'SICILIAN SHAPE: the c-pawn has been traded for the d-pawn. %s' % (
                           'With the bishop on %s this is the DRAGON: the long diagonal against the pawn storm.' % sq(g7) if dragon
                           else 'The square %s and the pawn on %s are the points to fight over.' % (sq(at('d5', c)), sq(at('d6', c)))))


def provoked(f):
    them = not f.me
    far = [s for s in pawns(f.b, them) if rel(s, them) >= 4 and not (f.b.attackers(them, s) & f.b.pieces(1, them))]
    for s in far:
        if any(f.mv[i].to_square == s and f.boards[i].is_capture(f.mv[i]) for i in range(0, f.n, 2)):
            return hit(0, [s], 'OVERREACHED: their pawn went to %s and no pawn supports it. Invite the advance, then take what it left.' % sq(s))


# ---------------------------------------------------------------- attack
def king_of(f):
    return f.b.king(not f.me)


def castled(b, c):
    k = b.king(c)
    return rel(k, c) == 0 and (fl(k) >= 6 or fl(k) <= 2)


def focal(f, n=2):
    a, k = f.boards[1], f.boards[1].king(not f.me)
    for s in chess.SquareSet(chess.BB_KING_ATTACKS[k]):
        x, y = len(a.attackers(f.me, s)), len(a.attackers(not f.me, s))
        if x >= n and x > y and any(f.mv[i].to_square == s for i in range(2, f.n, 2)):
            return hit(1, [s], 'FOCAL SQUARE %s: %d of your pieces hit it, %d of theirs defend. When attackers outnumber defenders, a piece can land there.' % (sq(s), x, y))


def add_attacker(f):
    k = king_of(f)

    def count(b):
        out = set()
        for s in chess.SquareSet(chess.BB_KING_ATTACKS[b.king(not f.me)]):
            out |= set(b.attackers(f.me, s))
        return out
    x, y = count(f.b), count(f.boards[1])
    if len(y) > len(x) >= 1 and f.n >= 3 and castled(f.b, not f.me):
        return hit(1, list(y), 'ADD AN ATTACKER: before %s you had %d piece%s touching the king\'s squares, now %d.' % (f.san[0], len(x), '' if len(x) == 1 else 's', len(y)))


def keep_pieces(f):
    if f.mate and f.n >= 5 and not any(f.boards[i].is_capture(f.mv[i]) and f.mv[i + 1].to_square == f.mv[i].to_square
                                       and f.boards[i].piece_type_at(f.mv[i].from_square) == f.boards[i].piece_type_at(f.mv[i].to_square)
                                       for i in range(0, f.n - 1, 2)):
        return hit(0, [s for s in pieces_of(f.b, f.me)], 'NO TRADES: you keep all %d attacking pieces on the board, and it ends in mate.' % len(pieces_of(f.b, f.me)))


def queen_first(f):
    if f.n >= 3 and f.b.piece_type_at(f.key.from_square) == 5 and chess.square_distance(f.key.to_square, f.boards[1].king(not f.me)) <= 2:
        return hit(1, [f.key.to_square], 'THE QUEEN LEADS: %s puts it right in front of their king, and the others follow.' % f.san[0])


def target_pawn(f, name, word):
    them = not f.me
    if not castled(f.b, them):
        return None
    k = f.b.king(them)
    file = name[0]
    if fl(k) <= 2:
        file = {'g': 'b', 'h': 'a', 'f': 'c'}[file]
    s = chess.parse_square(file + (name[1] if them is False else str(9 - int(name[1]))))
    for i in range(0, f.n, 2):
        if f.mv[i].to_square == s:
            return hit(0, [s, k], 'THE %s SQUARE (%s): %s. Your move %s lands exactly there.' % (word, sq(s), {
                'g7': 'it holds the g-file shut and the king behind it', 'h7': 'usually only the king defends it',
                'f7': 'the softest square near an uncastled or short-castled king', 'h6': 'a pawn or hole here is a hook to break open'}[name], f.san[i]))


def greek(f):
    them = not f.me
    s = chess.H7 if them is False else chess.H2
    if f.key.to_square == s and f.b.piece_type_at(f.key.from_square) == 3 and f.kcap and f.n >= 3 and castled(f.b, them):
        return hit(0, [s, f.b.king(them)], 'GREEK GIFT: %s gives the bishop for the pawn to drag the king out. Count your knight and queen before you do it.' % f.san[0])


def shield_cap(f):
    them = not f.me
    if not castled(f.b, them):
        return None
    k = f.b.king(them)
    for i in range(0, f.n, 2):
        m, bd = f.mv[i], f.boards[i]
        s = m.to_square
        if bd.piece_type_at(s) == 1 and abs(fl(s) - fl(k)) <= 1 and rel(s, them) <= 2 and bd.piece_type_at(m.from_square) != 1:
            return hit(i, [s, k], 'TEAR THE SHIELD: %s takes the pawn on %s in front of the king.' % (f.san[i], sq(s)))


def to_king_line(f, kind):
    if not (f.mate or f.kcheck):
        return None
    k = king_of(f)
    for i, m, bd, a in mine(f, (3, 4, 5)):
        s = m.to_square
        if k not in a.attacks(s) and chess.square_distance(s, a.king(not f.me)) > 2:
            continue
        kk = a.king(not f.me)
        if kind == 'diagonal' and a.piece_type_at(s) in (3, 5) and abs(fl(s) - fl(kk)) == abs(chess.square_rank(s) - chess.square_rank(kk)) >= 2:
            return hit(i + 1, [s, kk], 'DIAGONAL OF DEATH: from %s your %s looks straight down the diagonal at the king.' % (sq(s), NAME[a.piece_type_at(s)]))
        if kind == 'gun':
            stack = [t for t in (a.pieces(4, f.me) | a.pieces(5, f.me)) if fl(t) == fl(s)]
            if len(stack) >= 2 and abs(fl(s) - fl(kk)) <= 1:
                return hit(i + 1, stack, 'THE GUN: %d heavy pieces on the %s-file, pointed at the king.' % (len(stack), 'abcdefgh'[fl(s)]))


def storm(f):
    them = not f.me
    k = king_of(f)
    for i, m, bd, a in mine(f, (1,)):
        s = m.to_square
        if not bd.is_capture(m) and rel(s, f.me) >= 3 and abs(fl(s) - fl(k)) <= 1 and castled(f.b, them):
            return hit(i + 1, [s, k], 'PAWN STORM: %s brings a pawn toward their king to open a file or take a square.' % f.san[i])


def opposite_castle(f):
    x, y = f.b.king(f.me), king_of(f)
    if castled(f.b, f.me) and castled(f.b, not f.me) and (fl(x) >= 6) != (fl(y) >= 6) and f.men >= 18:
        return hit(0, [x, y], 'OPPOSITE CASTLING: your king on %s, theirs on %s. It is a race: count whose attack lands first.' % (sq(x), sq(y)))


def hunt(f):
    them = not f.me
    best = max((rel(bd.king(them), them) for bd in f.boards), default=0)
    if best - rel(king_of(f), them) >= 2 and f.mate:
        return hit(0, [king_of(f)], 'KING HUNT: check after check drives their king forward, out to rank %d from its own side.' % (best + 1))


def king_attacker(f):
    if f.men <= 12:
        for i, m, bd, a in mine(f, (6,)):
            if rel(m.to_square, f.me) >= 3:
                return hit(i + 1, [m.to_square], 'THE KING IS A PIECE: with few pieces left, %s walks into the fight.' % f.san[i])


def queen_sac(f):
    for i in range(0, f.n - 1, 2):
        m, bd = f.mv[i], f.boards[i]
        if bd.piece_type_at(m.from_square) == 5 and bd.piece_type_at(m.to_square) != 5 and f.mv[i + 1].to_square == m.to_square and f.mate:
            return hit(i, [m.to_square], 'QUEEN SACRIFICE: %s gives nine points, and every reply after it is forced to mate.' % f.san[i])


def obstacle(f):
    for i in range(0, f.n - 2, 2):
        m, bd = f.mv[i], f.boards[i]
        v = bd.piece_type_at(m.to_square)
        if v and bd.piece_type_at(m.from_square) != 1 and f.mv[i + 1].to_square == m.to_square and VAL[bd.piece_type_at(m.from_square)] > VAL[v] and f.mate:
            return hit(i, [m.to_square], 'REMOVE THE OBSTACLE: the %s on %s was in the way. %s pays material to clear it.' % (NAME[v], sq(m.to_square), f.san[i]))


def counter_centre(f):
    them = not f.me
    wing = [s for s in pawns(f.b, them) if fl(s) in (0, 1, 6, 7) and rel(s, them) >= 3]
    if not wing:
        return None
    for i in range(0, f.n, 2):
        m, bd = f.mv[i], f.boards[i]
        if fl(m.to_square) in (3, 4) and 2 <= chess.square_rank(m.to_square) <= 5:
            return hit(0, wing + [m.to_square], 'They are pushing on the wing (%s). The answer is in the centre: %s.' % (lst(wing), f.san[i]))


def under_fire(f, kind):
    b = f.b
    if b.is_check() and f.n >= 3:
        counter = any(f.boards[i].gives_check(f.mv[i]) for i in range(0, f.n, 2))
        if kind == 'active' and counter:
            return hit(0, [b.king(f.me)], 'You are under attack, and still your line finds checks of its own. Active defence first.')
        if kind == 'hold' and not counter:
            return hit(0, [b.king(f.me)], 'You are in check. Choose the reply that keeps your king safest, then count again: %s.' % f.san[0])
    if kind == 'guard' and f.kquiet:
        h = P0.prophylaxis(f)
        if h:
            return h


def luft(f):
    for c in (f.me, not f.me):
        k = f.b.king(c)
        if rel(k, c) == 0 and f.men >= 10:
            front = [s for s in chess.SquareSet(chess.BB_KING_ATTACKS[k]) if rel(s, c) == 1]
            if c != f.me and f.mate and rel(f.final.king(c), c) == 0 and all(f.b.color_at(s) == c for s in front):
                return hit(0, front, 'NO LUFT: every square in front of their king is filled by its own men. The back rank is a promise of mate.')


def make_luft(f):
    for i, m, bd, a in mine(f, (1,)):
        k = bd.king(f.me)
        if rel(k, f.me) == 0 and abs(fl(m.from_square) - fl(k)) <= 1 and rel(m.from_square, f.me) == 1 and not bd.is_capture(m):
            return hit(i + 1, [m.from_square], 'LUFT: %s gives your own king a square on %s before the back rank becomes a problem.' % (f.san[i], sq(m.from_square)))


# ---------------------------------------------------------------- planning
def count_wing(f):
    for name, files in (('queenside', (0, 1, 2)), ('kingside', (5, 6, 7))):
        mineN = [s for s in pieces_of(f.b, f.me) if fl(s) in files]
        theirs = [s for s in pieces_of(f.b, not f.me) if fl(s) in files]
        if len(mineN) >= len(theirs) + 2 and f.men >= 16 and fl(f.key.to_square) in files:
            return hit(0, mineN, 'COUNT THE WING: on the %s you have %d pieces against %d. Play where you have more.' % (name, len(mineN), len(theirs)))


def worst(f):
    b = f.b
    mobility = {s: len(b.attacks(s)) for s in pieces_of(b, f.me) if b.piece_type_at(s) != 5}
    if len(mobility) >= 3 and f.men >= 16:
        s = min(mobility, key=mobility.get)
        if f.kquiet and f.key.from_square == s and len(f.boards[1].attacks(f.key.to_square)) > mobility[s]:
            return hit(0, [s], 'THE WORST PIECE: your %s controls only %d squares. %s gives it %d.' % (label(b, s), mobility[s], f.san[0], len(f.boards[1].attacks(f.key.to_square))))


def small_edge(f):
    if not f.mate and 0 <= f.gain <= 1 and f.n >= 5 and f.men >= 16:
        return hit(0, [f.key.to_square], 'A SMALL EDGE: the whole line wins %d point%s. Take small gains and keep them.' % (f.gain, '' if f.gain == 1 else 's'))


def to_endgame(f):
    if material(f.b, f.me) >= material(f.b, not f.me):
        for i in range(0, f.n - 1, 2):
            m, bd = f.mv[i], f.boards[i]
            if bd.piece_type_at(m.from_square) == 5 and bd.piece_type_at(m.to_square) == 5 and f.mv[i + 1].to_square == m.to_square:
                return hit(i, [m.to_square], 'TRANSLATE THE ADVANTAGE: %s trades queens, turning play in the middlegame into an ending you can count.' % f.san[i])


def cash(f):
    if not f.mate and f.gain >= 2 and f.men >= 16 and f.n >= 3 and f.kquiet:
        return hit(0, [f.key.to_square], 'ONE ADVANTAGE BECOMES ANOTHER: the quiet %s uses your better pieces, and it turns into material.' % f.san[0])


def loose_piece(f):
    for i in range(0, f.n, 2):
        m, bd = f.mv[i], f.boards[i]
        t = bd.piece_type_at(m.to_square)
        if t and t not in (1, 6) and not bd.attackers(not f.me, m.to_square):
            return hit(i, [m.to_square], 'LOOSE PIECE: nothing defends their %s on %s, so %s simply takes it. Look for this first.' % (NAME[t], sq(m.to_square), f.san[i]))


D.update({
    'loose': loose_piece,
    'isl': isl, 'recap': recapture, 'isolated': lambda f: structure_weak(f, 'isolated'), 'doubled': lambda f: structure_weak(f, 'doubled'),
    'iqp': iqp, 'backward': backward, 'phole': pawn_hole, 'passpush': lambda f: passer(f, 'push'), 'connected': lambda f: passer(f, 'connected'),
    'protected': lambda f: passer(f, 'protected'), 'distant': distant, 'promote': promote, 'stoppass': stop_passer, 'majority': majority,
    'minority': minority, 'chain': lambda f: chains(f, 'see'), 'chainbase': lambda f: chains(f, 'base'), 'cbreak': lambda f: pawn_break(f, 'centre'),
    'wbreak': lambda f: pawn_break(f, 'wing'), 'opencentre': lambda f: centre(f, 'open'), 'closedcentre': lambda f: centre(f, 'closed'),
    'pushcost': push_cost, 'ptempo': pawn_tempo, 'maroczy': maroczy, 'stonewall': stonewall, 'benoni': benoni, 'caro': caro, 'french': french,
    'sicilian': sicilian, 'overreach': provoked,
    'focal': focal, 'focal3': lambda f: focal(f, 3), 'addatk': add_attacker, 'keepall': keep_pieces, 'qfirst': queen_first,
    'g7': lambda f: target_pawn(f, 'g7', 'G7'), 'h7': lambda f: target_pawn(f, 'h7', 'H7'), 'f7': lambda f: target_pawn(f, 'f7', 'F7'),
    'h6': lambda f: target_pawn(f, 'h6', 'H6'), 'greek': greek, 'shield': shield_cap, 'diag': lambda f: to_king_line(f, 'diagonal'),
    'gun': lambda f: to_king_line(f, 'gun'), 'storm': storm, 'oppcastle': opposite_castle, 'hunt': hunt, 'kingatk': king_attacker,
    'qsac': queen_sac, 'obstacle': obstacle, 'countercentre': counter_centre, 'active': lambda f: under_fire(f, 'active'),
    'hold': lambda f: under_fire(f, 'hold'), 'guardmate': lambda f: under_fire(f, 'guard'), 'noluft': luft, 'makeluft': make_luft,
    'onlyc': lambda f: hit(0, [f.key.to_square], 'Of your checks, %s leaves them the least choice.' % f.san[0]) if f.kcheck and f.n >= 3 and f.boards[1].legal_moves.count() == 1 else None,
    'countwing': count_wing, 'worst': worst, 'smalledge': small_edge, 'queenoff': to_endgame, 'cash': cash,
})

report = P0.report
packs = P0.packs
P0.scan()

TITLES = {11: 'Pawn Structure', 12: 'Attacking the King', 13: 'Planning'}
L = {}
_part = 11
for _b in open(os.path.join(HERE, 'strategy_text.txt'), encoding='utf-8').read().split('=== ')[1:]:
    head = _b.split('\n')[0]
    pn, rest = head.split('|', 1)
    _l = P0.build(rest + '\n' + _b.split('\n', 1)[1])
    _l['part'] = int(pn)
    L[_l['id']] = _l
walk_lesson = P0.walk_lesson
