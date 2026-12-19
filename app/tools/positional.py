"""Part 10, Positional Chess (M90 on).

Each point names a positional feature. One function per feature both picks the board and explains it: a board is
used only if the feature is really there, and its squares are the ones highlighted. Boards are stepped by hand:
Find, Count, Move, Judge.
"""
import json
import os

import chess

from tactics_common import P, R, X, Q
from calc import (RAW, CACHE, get, sq, side, join, label, material, pieces_of, loose, safe_squares,
                  captures_of, checks_of, mate_threats, VAL, NAME)

HERE = os.path.dirname(os.path.abspath(__file__))
S = chess.SquareSet


def rel(s, c):
    return chess.square_rank(s) if c else 7 - chess.square_rank(s)


def fl(s):
    return chess.square_file(s)


def fname(s):
    return 'abcdefgh'[fl(s)]


def colour(s):
    return (fl(s) + chess.square_rank(s)) % 2          # 0 dark, 1 light


def cname(c):
    return 'light' if c else 'dark'


def pawns(b, c, f=None):
    return [s for s in b.pieces(1, c) if f is None or fl(s) == f]


def can_ever_hit(b, c, s):
    """Can a pawn of colour c ever attack square s?"""
    for p in b.pieces(1, c):
        if abs(fl(p) - fl(s)) == 1 and (chess.square_rank(p) < chess.square_rank(s) if c
                                        else chess.square_rank(p) > chess.square_rank(s)):
            return True
    return False


def passed(b, s):
    c = b.color_at(s)
    return not any(abs(fl(t) - fl(s)) <= 1 and rel(t, c) > rel(s, c) for t in b.pieces(1, not c))


def isolated(b, s):
    c = b.color_at(s)
    return not any(abs(fl(t) - fl(s)) == 1 for t in b.pieces(1, c))


def doubled(b, s):
    return len(pawns(b, b.color_at(s), fl(s))) > 1


def bishops(b, c):
    return list(b.pieces(3, c))


def mine(f, kinds):
    """(ply, move, board before, board after) of our moves with these piece types."""
    for i in range(0, f.n, 2):
        m, bd = f.mv[i], f.boards[i]
        if bd.piece_type_at(m.from_square) in kinds:
            yield i, m, bd, f.boards[i + 1]


def hit(ply, squares, text):
    return ply, [s for s in squares], text


# ---------------------------------------------------------------- the features
def good_piece(f):
    for i, m, bd, a in mine(f, (2, 3, 4)):
        x, y = len(bd.attacks(m.from_square)), len(a.attacks(m.to_square))
        if y >= x + 4:
            return hit(i + 1, [m.to_square], 'The %s controlled %d squares on %s and controls %d from %s. That is what well placed means.' % (
                NAME[a.piece_type_at(m.to_square)], x, sq(m.from_square), y, sq(m.to_square)))


def spectator(f):
    b, them = f.b, not f.me
    k = b.king(them)
    far = [s for s in pieces_of(b, them) if chess.square_distance(s, k) >= 4
           and not any(chess.square_distance(t, k) <= 1 for t in b.attacks(s))]
    if len(far) >= 2 and (f.mate or any(f.boards[i].gives_check(f.mv[i]) for i in range(0, f.n, 2))):
        return hit(0, far, 'Their %s cannot reach any square next to their king: spectators. That is why the king can be attacked.' % join([label(b, s) for s in far]))


def blocked(f):
    b, m = f.b, f.key
    for s, p in b.piece_map().items():
        if p.color == f.me and p.piece_type in (3, 4, 5) and s != m.from_square and m.from_square in b.attacks(s):
            new = f.boards[1].attacks(s) - b.attacks(s)
            if len(new) >= 2:
                return hit(0, [m.from_square, s], 'Your own %s stands in front of your %s. Moving it opens %d new squares.' % (
                    label(b, m.from_square), label(b, s), len(new)))


def rim(f):
    b = f.b
    for c in (not f.me, f.me):
        for s in b.pieces(2, c):
            if fl(s) in (0, 7):
                return hit(0, [s], '%s knight on %s is on the rim: it controls only %d squares, instead of 8 in the centre.' % (
                    side(c), sq(s), len(b.attacks(s))))


def centre_knight(f):
    for i, m, bd, a in mine(f, (2,)):
        if 2 <= fl(m.to_square) <= 5 and 2 <= chess.square_rank(m.to_square) <= 5 and len(a.attacks(m.to_square)) == 8:
            return hit(i + 1, [m.to_square], 'From %s the knight controls all eight squares: %s.' % (
                sq(m.to_square), join([sq(t) for t in a.attacks(m.to_square)], 8)))


def outpost_square(a, s, me):
    return 3 <= rel(s, me) <= 5 and a.attackers(me, s) & a.pieces(1, me) and not can_ever_hit(a, not me, s)


def outpost(f):
    for i, m, bd, a in mine(f, (2,)):
        if outpost_square(a, m.to_square, f.me):
            p = list(a.attackers(f.me, m.to_square) & a.pieces(1, f.me))[0]
            return hit(i + 1, [m.to_square, p], 'OUTPOST %s: your pawn on %s supports it and no enemy pawn can ever attack it. From here the knight hits %s.' % (
                sq(m.to_square), sq(p), join([sq(t) for t in a.attacks(m.to_square)], 6)))


def blockade(f):
    for i, m, bd, a in mine(f, (2, 3)):
        s = m.to_square
        t = s + 8 if f.me else s - 8
        # the pawn being stopped stands one step behind our piece, seen from its own direction of travel
        if 0 <= t < 64 and a.piece_type_at(t) == 1 and a.color_at(t) == (not f.me) and (passed(a, t) or isolated(a, t)):
            return hit(i + 1, [s, t], 'BLOCKADE: your %s on %s stands right in front of the %s pawn on %s, so the pawn cannot move.' % (
                NAME[a.piece_type_at(s)], sq(s), 'passed' if passed(a, t) else 'isolated', sq(t)))


def pair(f):
    b = f.b
    if len(bishops(b, f.me)) == 2 and len(bishops(b, not f.me)) < 2:
        for i, m, bd, a in mine(f, (3,)):
            return hit(0, bishops(b, f.me), 'You have the BISHOP PAIR: one bishop on light squares, one on dark. They have %d bishop%s.' % (
                len(bishops(b, not f.me)), '' if len(bishops(b, not f.me)) == 1 else 's'))


def vs_pair(f):
    b = f.b
    if len(bishops(b, not f.me)) == 2 and len(bishops(b, f.me)) < 2:
        for i in range(0, f.n, 2):
            m, bd = f.mv[i], f.boards[i]
            if bd.piece_type_at(m.to_square) == 3:
                return hit(0, bishops(b, not f.me), 'They own the bishop pair. Watch for the chance to take one of them: here %s does it.' % f.san[i])


def bishop_knight(f, want):
    b = f.b
    for c in (f.me, not f.me):
        if len(bishops(b, c)) == 1 and not b.pieces(2, c) and len(b.pieces(2, not c)) == 1 and not bishops(b, not c):
            n = len(b.pieces(1, True)) + len(b.pieces(1, False))
            if (want == 'bishop' and c == f.me) or (want == 'knight' and c != f.me):
                return hit(0, bishops(b, c) + list(b.pieces(2, not c)),
                           'BISHOP against KNIGHT with %d pawns: %s has the bishop on %s, %s has the knight on %s.' % (
                               n, side(c), sq(bishops(b, c)[0]), side(not c), sq(list(b.pieces(2, not c))[0])))


def bad_bishop(f):
    b = f.b
    for c in (not f.me, f.me):
        for s in bishops(b, c):
            own = [p for p in pawns(b, c) if colour(p) == colour(s) and rel(p, c) >= 2]
            if len(own) >= 3 and len(b.attacks(s) - S(b.occupied_co[c])) <= 4:
                return hit(0, [s] + own, 'BAD BISHOP: the %s bishop on %s has %d of its own pawns on %s squares (%s) and reaches only %d squares.' % (
                    side(c), sq(s), len(own), cname(colour(s)), join([sq(p) for p in own]), len(b.attacks(s) - S(b.occupied_co[c]))))


def trade_bishop(f):
    for i in range(0, f.n, 2):
        m, bd = f.mv[i], f.boards[i]
        if bd.piece_type_at(m.to_square) == 3:
            s = m.to_square
            return hit(i, [s], 'Their bishop on %s guards the %s squares. %s takes it, and those squares lose their guard.' % (
                sq(s), cname(colour(s)), f.san[i]))


def fianchetto(f):
    b, them = f.b, not f.me
    k = b.king(them)
    if rel(k, them) != 0:
        return None
    home = 6 if fl(k) >= 5 else 1 if fl(k) <= 2 else None
    if home is None:
        return None
    g = chess.square(home, 5 if not them else 2)
    want = colour(chess.square(home, 6 if not them else 1))
    if b.piece_type_at(g) == 1 and b.color_at(g) == them and not [s for s in bishops(b, them) if colour(s) == want]:
        holes = [t for t in S(chess.BB_KING_ATTACKS[k]) | S(chess.BB_SQUARES[g]) if colour(t) == want and not b.piece_at(t)]
        if holes:
            return hit(0, holes, 'Their %s pawn has moved and the bishop that guarded behind it is gone. The %s squares %s are holes.' % (
                sq(g), cname(want), join([sq(t) for t in holes])))


def holes(f):
    b, them = f.b, not f.me
    k = b.king(them)
    zone = [t for t in S(chess.BB_KING_ATTACKS[k]) if rel(t, them) >= 1 and not can_ever_hit(b, them, t) and not b.piece_type_at(t) == 1]
    for c in (0, 1):
        z = [t for t in zone if colour(t) == c]
        if len(z) >= 2 and bishops(b, them) and not [s for s in bishops(b, them) if colour(s) == c]:
            return hit(0, z, 'Next to their king, no pawn can ever guard %s, and they have no %s-squared bishop: a weak colour.' % (
                join([sq(t) for t in z]), cname(c)))


def unopposed(f):
    b = f.b
    theirs = {colour(s) for s in bishops(b, not f.me)}
    for s in bishops(b, f.me):
        if colour(s) not in theirs and any(m.from_square == s for i, m, bd, a in mine(f, (3,))):
            return hit(0, [s], 'Your bishop on %s has no opposite number: nothing of theirs can challenge it on the %s squares.' % (sq(s), cname(colour(s))))


def opposite(f, heavy):
    b = f.b
    x, y = bishops(b, f.me), bishops(b, not f.me)
    if len(x) == 1 and len(y) == 1 and colour(x[0]) != colour(y[0]) and not b.pieces(2, True) and not b.pieces(2, False):
        big = bool(b.pieces(4, True) | b.pieces(4, False) | b.pieces(5, True) | b.pieces(5, False))
        if big == heavy:
            return hit(0, x + y, 'OPPOSITE BISHOPS: yours on %s (%s), theirs on %s (%s). Neither can touch the other\'s squares. %s' % (
                sq(x[0]), cname(colour(x[0])), sq(y[0]), cname(colour(y[0])),
                'With heavy pieces on, this helps the attacker.' if heavy else 'With nothing else on, this leans to a draw, so the pawns decide.'))


def file_move(f, kind):
    for i, m, bd, a in mine(f, (4, 5)):
        k, s = fl(m.to_square), m.to_square
        if fl(m.from_square) == k and kind != 'battery':
            continue
        if kind == 'open' and not pawns(a, True, k) and not pawns(a, False, k):
            return hit(i + 1, [s], 'The %s-file has no pawns: an OPEN file. The %s goes there.' % (fname(s), NAME[a.piece_type_at(s)]))
        if kind == 'semi' and not pawns(a, f.me, k) and pawns(a, not f.me, k):
            p = pawns(a, not f.me, k)
            return hit(i + 1, [s] + p, 'The %s-file has no pawn of yours, only theirs on %s: a SEMI-OPEN file, and that pawn is the target.' % (fname(s), join([sq(t) for t in p])))
        if kind == 'battery':
            for t in (a.pieces(4, f.me) | a.pieces(5, f.me)):
                if t != s and (fl(t) == k) and s in a.attacks(t) and not pawns(a, f.me, k):
                    return hit(i + 1, [s, t], 'BATTERY: two heavy pieces on the %s-file, on %s and %s. One supports the other.' % (fname(s), sq(s), sq(t)))


def seventh(f):
    for i, m, bd, a in mine(f, (4,)):
        s = m.to_square
        if rel(s, f.me) == 6 and rel(m.from_square, f.me) != 6:
            p = [t for t in pawns(a, not f.me) if chess.square_rank(t) == chess.square_rank(s)]
            k = a.king(not f.me)
            return hit(i + 1, [s] + p, 'ROOK ON THE SEVENTH (%s): %d of their pawns stand on this rank and their king is on rank %d.' % (
                sq(s), len(p), chess.square_rank(k) + 1))


def two_seventh(f):
    for i, m, bd, a in mine(f, (4, 5)):
        r = [s for s in (a.pieces(4, f.me) | a.pieces(5, f.me)) if rel(s, f.me) == 6]
        if len(r) >= 2 and rel(m.to_square, f.me) == 6:
            return hit(i + 1, r, 'Two heavy pieces on the seventh, %s. Together they sweep the rank and the king cannot breathe.' % join([sq(s) for s in r]))


def lift(f):
    for i, m, bd, a in mine(f, (4,)):
        if rel(m.from_square, f.me) == 0 and rel(m.to_square, f.me) in (2, 3):
            return hit(i + 1, [m.to_square], 'ROOK LIFT: the rook leaves the back rank for %s. From this rank it can swing across to the king.' % sq(m.to_square))


def pivot(f):
    for i, m, bd, a in mine(f, (4,)):
        if rel(m.to_square, f.me) in (2, 3) and chess.square_rank(m.from_square) == chess.square_rank(m.to_square) \
                and abs(fl(m.to_square) - fl(a.king(not f.me))) <= 2:
            return hit(i + 1, [m.to_square], 'ROOK PIVOT: along the rank to the %s-file, pointing at the king.' % fname(m.to_square))


def queen_place(f, kind):
    for i, m, bd, a in mine(f, (5,)):
        s = m.to_square
        targets = [t for t in a.attacks(s) if a.color_at(t) == (not f.me)]
        if kind == 'many' and len(targets) >= 3:
            return hit(i + 1, [s] + targets, 'From %s the queen hits %d things at once: %s. That is the square that does the most.' % (
                sq(s), len(targets), join([label(a, t) for t in targets])))
        if kind == 'forward' and rel(s, f.me) >= 4:
            return hit(i + 1, [s], 'The queen steps to %s, deep in their half. Count who can chase it: %d of their pieces attack the square.' % (
                sq(s), len(a.attackers(not f.me, s))))
        if kind == 'defend' and rel(s, f.me) <= 2 and chess.square_distance(s, a.king(f.me)) <= 2:
            return hit(i + 1, [s, a.king(f.me)], 'The queen comes back next to its own king on %s: defence first, then attack.' % sq(s))


def space_count(b, c):
    out = S()
    for s, p in b.piece_map().items():
        if p.color == c and p.piece_type != 6:
            out |= b.attacks(s)
    return [s for s in out if rel(s, c) >= 4]


def space(f, kind):
    x, y = len(space_count(f.b, f.me)), len(space_count(f.b, not f.me))
    if kind == 'more' and x >= y + 6:
        return hit(0, space_count(f.b, f.me), 'SPACE COUNT: you control %d squares in their half, they control %d in yours.' % (x, y))
    if kind == 'less' and y >= x + 5:
        for i in range(0, f.n, 2):
            if f.boards[i].is_capture(f.mv[i]):
                return hit(0, space_count(f.b, not f.me), 'You are CRAMPED: %d squares against %d. A trade such as %s gives your pieces air.' % (x, y, f.san[i]))


def advanced_pawn(f):
    for i, m, bd, a in mine(f, (1,)):
        if rel(m.to_square, f.me) >= 4 and not bd.is_capture(m):
            return hit(i + 1, [m.to_square] + list(a.attacks(m.to_square)), 'A pawn on %s takes %s away from their pieces. That is how space is bought.' % (
                sq(m.to_square), join([sq(t) for t in a.attacks(m.to_square)])))


def restrict(f):
    for i in range(0, f.n, 2):
        a = f.boards[i + 1]
        if a.is_check():
            continue
        for s in pieces_of(a, not f.me):
            moves = [m for m in a.legal_moves if m.from_square == s]
            if moves and all(a.attackers(f.me, m.to_square) for m in moves):
                return hit(i + 1, [s] + [m.to_square for m in moves], 'RESTRICTED: their %s has %d move%s and you cover every one of those squares.' % (
                    label(a, s), len(moves), '' if len(moves) == 1 else 's'))


def prophylaxis(f):
    b = f.b
    if b.is_check() or not f.kquiet:
        return None
    n = b.copy(stack=False)
    n.push(chess.Move.null())
    threat = None
    for m in n.legal_moves:
        if n.gives_check(m):
            n.push(m)
            mate = n.is_checkmate()
            n.pop()
            if mate:
                threat = n.san(m)
                break
    if not threat:
        return None
    a = f.boards[1]
    for m in a.legal_moves:
        if a.gives_check(m):
            a.push(m)
            mate = a.is_checkmate()
            a.pop()
            if mate:
                return None
    return hit(0, [f.key.to_square], 'ASK: if it were their turn, what would they play? %s, and it is mate. %s stops that first.' % (threat, f.san[0]))


def king_step(f):
    for i, m, bd, a in mine(f, (6,)):
        if i == 0 and not bd.is_check() and not bd.is_castling(m) and not bd.is_capture(m):
            return hit(1, [m.to_square], 'A quiet king move, %s: it steps off the lines before they become dangerous.' % f.san[0])


def weak_pawn(f, kind):
    test = {'isolated': isolated, 'doubled': doubled}[kind]
    for i in range(0, f.n, 2):
        m, bd = f.mv[i], f.boards[i]
        s = m.to_square
        if bd.piece_type_at(s) == 1 and bd.color_at(s) == (not f.me) and test(bd, s):
            return hit(i, [s], 'Their %s pawn on %s cannot be defended by a neighbouring pawn as a healthy one would. You can reach it: %s.' % (kind, sq(s), f.san[i]))


def provoke(f):
    for i in range(1, f.n - 1, 2):
        m, bd = f.mv[i], f.boards[i]
        if bd.piece_type_at(m.from_square) == 1 and chess.square_distance(m.from_square, bd.king(not f.me)) <= 2 and not bd.is_capture(m):
            left = [t for t in bd.attacks(m.from_square) if not f.boards[i + 1].attackers(not f.me, t)]
            if left:
                return hit(i + 1, left, 'PROVOKED: they had to push %s, and %s lost its guard.' % (f.san[i], join([sq(t) for t in left])))


def missing_pawn(f):
    b, them = f.b, not f.me
    k = b.king(them)
    if rel(k, them) != 0 or 3 <= fl(k) <= 4:
        return None
    for k2 in (fl(k) - 1, fl(k), fl(k) + 1):
        if 0 <= k2 < 8 and not pawns(b, them, k2) and any(m.from_square is not None and fl(m.to_square) == k2 for i, m, bd, a in mine(f, (4, 5))):
            s = chess.square(k2, 1 if them else 6)
            return hit(0, [s, k], 'The %s-pawn in front of their king is missing. That hole is a road for your heavy pieces.' % 'abcdefgh'[k2])


def two_wings(f):
    for i in range(0, f.n, 2):
        a = f.boards[i + 1]
        m = f.mv[i]
        t = [s for s in a.attacks(m.to_square) if a.color_at(s) == (not f.me)]
        q = [s for s in t if fl(s) <= 2]
        k = [s for s in t if fl(s) >= 5]
        if q and k:
            return hit(i + 1, [m.to_square, q[0], k[0]], 'TWO FRONTS: from %s you hit the %s on one wing and the %s on the other. They cannot guard both at once.' % (
                sq(m.to_square), label(a, q[0]), label(a, k[0])))


def two_targets(f):
    b = f.b
    w = [s for s in pawns(b, not f.me) if isolated(b, s) or doubled(b, s)]
    q, k = [s for s in w if fl(s) <= 2], [s for s in w if fl(s) >= 5]
    if q and k and any(captures_piece_at(f, s) for s in q + k):
        return hit(0, q + k, 'Two weaknesses, on both wings: %s and %s. Their pieces cannot be in two places.' % (join([sq(s) for s in q]), join([sq(s) for s in k])))


def captures_piece_at(f, s):
    return any(f.mv[i].to_square == s and f.boards[i].is_capture(f.mv[i]) for i in range(0, f.n, 2))


def even_trade(f, kind):
    d = material(f.b, f.me) - material(f.b, not f.me)
    for i in range(0, f.n - 1, 2):
        m, bd = f.mv[i], f.boards[i]
        v = bd.piece_type_at(m.to_square)
        if not v or v == 1 or f.mv[i + 1].to_square != m.to_square or VAL[v] != VAL[bd.piece_type_at(m.from_square) or 6]:
            continue
        if kind == 'ahead':
            d = material(bd, f.me) - material(bd, not f.me)
        if kind == 'ahead' and d >= 1:
            return hit(i, [m.to_square], 'You are ahead by %d, so every even trade helps you: %s and they take back.' % (d, f.san[i]))
        if kind == 'queens' and v == 5:
            return hit(i, [m.to_square], 'A queen trade, %s. Judge it by what is left: material %+d for you, and the attacks leave the board.' % (f.san[i], d))
        if kind == 'even' and -1 <= d <= 1:
            return hit(i, [m.to_square], '%s is an even trade. Name what it buys: compare the board after it with the board now.' % f.san[i])


def remove_guard(f):
    for i in range(0, f.n - 2, 2):
        m, bd = f.mv[i], f.boards[i]
        if bd.piece_at(m.to_square):
            t = f.mv[i + 2].to_square
            if t != m.to_square and t in bd.attacks(m.to_square):
                return hit(i, [m.to_square, t], 'Their %s on %s guards %s. Trade it off with %s and the square is yours.' % (
                    NAME[bd.piece_type_at(m.to_square)], sq(m.to_square), sq(t), f.san[i]))


def exchange_sac(f):
    for i in range(0, f.n - 1, 2):
        m, bd = f.mv[i], f.boards[i]
        if bd.piece_type_at(m.from_square) == 4 and bd.piece_type_at(m.to_square) in (2, 3) and f.mv[i + 1].to_square == m.to_square:
            return hit(i, [m.from_square, m.to_square], 'EXCHANGE SACRIFICE: %s gives a rook (5) for a %s (3). Two points must come back as squares, pawns or the king.' % (
                f.san[i], NAME[bd.piece_type_at(m.to_square)]))


def pawn_sac(f):
    for i in range(0, f.n - 1, 2):
        m, bd = f.mv[i], f.boards[i]
        if bd.piece_type_at(m.from_square) == 1 and not bd.is_capture(m) and f.mv[i + 1].to_square == m.to_square:
            return hit(i + 1, [m.to_square], 'A PAWN IS SPENT: %s is offered on purpose. Look at what it buys: the squares and lines it opens.' % f.san[i])


def piece_for_position(f):
    if f.mate:
        return None
    for i in range(0, f.n - 1, 2):
        m, bd = f.mv[i], f.boards[i]
        v, w = VAL[bd.piece_type_at(m.from_square) or 6], VAL[bd.piece_type_at(m.to_square) or 6]
        if v >= 3 and v > w + 1 and f.mv[i + 1].to_square == m.to_square:
            return hit(i, [m.to_square], '%s gives material on purpose. Count what comes back over the next moves, not on this one.' % f.san[i])


def initiative(f, kind):
    forcing = [f.boards[i].gives_check(f.mv[i]) or f.boards[i].is_capture(f.mv[i])
               or bool(mate_threats(f.boards[i].copy(), f.mv[i])) for i in range(0, f.n, 2)]
    if kind == 'keep' and f.n >= 5 and all(forcing):
        return hit(0, [f.key.to_square], 'INITIATIVE: every one of your %d moves is a check, a capture or a mate threat, so they only answer.' % len(forcing))
    if kind == 'sac' and f.n >= 5 and all(forcing) and material(f.b, f.me) < material(f.b, not f.me):
        return hit(0, [f.key.to_square], 'You are behind in material but it is your threats that count: while every move forces a reply, their extra pieces wait.')
    if kind == 'quiet' and f.n >= 5 and not forcing[0]:
        return hit(0, [f.key.to_square], '%s gives no check and takes nothing. It only works because their threats are too slow: check that first.' % f.san[0])


def wrap(fn, *a):
    return lambda f: fn(f, *a)


D = {'good': good_piece, 'spectator': spectator, 'blocked': blocked, 'rim': rim, 'centre': centre_knight,
     'outpost': outpost, 'blockade': blockade, 'pair': pair, 'vspair': vs_pair, 'bvn': wrap(bishop_knight, 'bishop'),
     'nvb': wrap(bishop_knight, 'knight'), 'bad': bad_bishop, 'tradeb': trade_bishop, 'fianchetto': fianchetto,
     'holes': holes, 'unopposed': unopposed, 'oppmid': wrap(opposite, True), 'oppend': wrap(opposite, False),
     'open': wrap(file_move, 'open'), 'semi': wrap(file_move, 'semi'), 'battery': wrap(file_move, 'battery'),
     'seventh': seventh, 'two7': two_seventh, 'lift': lift, 'pivot': pivot, 'qmany': wrap(queen_place, 'many'),
     'qforward': wrap(queen_place, 'forward'), 'qdefend': wrap(queen_place, 'defend'), 'more': wrap(space, 'more'),
     'less': wrap(space, 'less'), 'apawn': advanced_pawn, 'restrict': restrict, 'prophy': prophylaxis,
     'kingstep': king_step, 'iso': wrap(weak_pawn, 'isolated'), 'dbl': wrap(weak_pawn, 'doubled'), 'provoke': provoke,
     'hole': missing_pawn, 'twowings': two_wings, 'twoweak': two_targets, 'ahead': wrap(even_trade, 'ahead'),
     'queens': wrap(even_trade, 'queens'), 'even': wrap(even_trade, 'even'), 'guard': remove_guard,
     'exsac': exchange_sac, 'psac': pawn_sac, 'piecesac': piece_for_position, 'keep': wrap(initiative, 'keep'),
     'inisac': wrap(initiative, 'sac'), 'iniquiet': wrap(initiative, 'quiet')}


# ---------------------------------------------------------------- finding boards
USED = set()
HITS = {}
report = []


def scan():
    """Middlegame boards first (16 or more men); thinner boards only for features still short of boards."""
    for least, cap in ((18, 40), (6, 8)):
        for t in RAW:
            if not 500 <= t[3] <= 2100 or len(t[2].split()) > 9:
                continue
            want = [k for k in D if len(HITS.setdefault(k, [])) < cap]
            if not want:
                break
            f = get(t)
            if f.n < 3 or not least <= f.men <= 30 or any(x[0] is f for k in want for x in HITS[k]):
                continue
            for k in want:
                h = D[k](f)
                if h:
                    HITS[k].append((f, h))


def find(way, k):
    pool = [x for x in HITS.get(way, []) if x[0].id not in USED]
    pool.sort(key=lambda x: (x[0].men < 18, abs(x[0].men - 22) * 40 + x[0].rating, x[0].id))
    out = pool[:k]
    USED.update(f.id for f, _ in out)
    if len(out) < k:                                    # a rare feature: a board may come again
        out += [x for x in HITS.get(way, []) if x not in out][:k - len(out)]
    for f, _ in out:
        CACHE[f.id] = f
    return out


# ---------------------------------------------------------------- the walk
def walk_slide(way, f, st):
    ply, squares, text = D[way](f)
    a, steps = [], []
    me = f.me

    def step(tag, head, body, marks, idx=(), reset=None):
        steps.append([tag, marks, list(idx), 'mid', None, reset, '%s\n%s' % (head, body)])

    d = material(f.b, me) - material(f.b, not me)
    step('1 Look', 'STEP 1 · LOOK', 'You are %s to move. %s' % (side(me), 'Material is level.' if not d else 'You are %+d in material.' % d), '', reset='reset')
    found = ' '.join(sq(s) for s in squares)
    if ply == 0:
        step('2 Find', 'STEP 2 · FIND THE FEATURE', text, found)
    from tactics_anim import tell, arrow
    shown = ply == 0
    for i, m in enumerate(f.mv):
        bd = f.boards[i]
        idx = [len(a)]
        a.append(arrow(bd, m, 'pick' if i % 2 == 0 else 'his'))
        if bd.is_castling(m):
            r = chess.square_rank(m.from_square)
            f0, f1 = (7, 5) if chess.square_file(m.to_square) == 6 else (0, 3)
            idx.append(len(a))
            a.append([sq(chess.square(f0, r)), sq(chess.square(f1, r)), 'pick', '', None, None, None])
        step('3 Move %s' % f.san[i], 'STEP 3 · THE MOVE' if i % 2 == 0 else 'STEP 3 · THEIR REPLY',
             '%s%s %s. %s' % (i // 2 + 1, '.' if i % 2 == 0 else '...', f.san[i], tell(f.boards, f.mv, i)), sq(m.to_square), idx)
        if not shown and i + 1 == ply:
            step('2 Find', 'STEP 2 · SEE THE FEATURE NOW', text, found)
            shown = True
    end = f.final
    if f.mate:
        from mates import anatomy
        step('4 Judge', 'STEP 4 · JUDGE', 'The feature led all the way to mate. ' + anatomy(end), sq(end.king(not me)))
    else:
        d2 = material(end, me) - material(end, not me)
        step('4 Judge', 'STEP 4 · JUDGE', 'Material went from %+d to %+d for you (look for a take-back). Space: %d squares against %d. King squares: yours %d, theirs %d.' % (
            d, d2, len(space_count(end, me)), len(space_count(end, not me)), len(safe_squares(end, me)), len(safe_squares(end, not me))), '')
    st['a'] = a
    st['anim'] = {'manual': True, 'ms': 1200, 'steps': steps}
    st['m'] = []


def walk_lesson(L):
    for _, points in L['sections']:
        for p in points:
            for st in p['bd']:
                way, pid = st.pop('pz')
                walk_slide(way, CACHE[pid], st)
    for e in L['ex']:
        way, pid = e['play'].pop('pz') if 'pz' in e['play'] else e.pop('pz')
        e.pop('pz', None)
        walk_slide(way, CACHE[pid], e['play'])
        e['how'] = 'Look, find the feature named in this point, then choose the move and judge the board after it.'


# ---------------------------------------------------------------- lessons
def slide(way, f, h):
    ply, squares, text = h
    d = R(f.fen, 'Press Next step. %s to move.' % side(f.me),
          [(sq(f.key.from_square), sq(f.key.to_square), 'pick', f.san[0])], [('good', sq(f.key.to_square))])
    d['line'] = f.uci
    d['pz'] = (way, f.id)
    return d


def task(title, way, f, h, pt):
    e = X(title, 'move', pt, f.fen,
          '%s to move. First look for: %s. Then find the move.' % (side(f.me), title.lower()),
          f.uci.split()[0], 'Line: %s. %s' % (' '.join(f.san), h[2]),
          'Find the feature first, then look for the move that uses it.')
    e['line'] = f.uci
    e['pz'] = (way, f.id)
    return e


def build(block):
    lines = block.strip().split('\n')
    mid, title = lines[0].split('|')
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
    ways = [w for t in 'CTF' for _, _, w in secs[t]]
    pack = 'cc_pos' + mid[1:]                                # unlimited practice on this lesson's own features
    pool = {f.id: f for w in ways for f, _ in HITS.get(w, [])}
    lst = sorted(pool.values(), key=lambda f: (f.rating, f.id))
    packs[pack] = [[f.id, f.fen, f.uci, f.rating] for f in lst]
    for tag, lab in (('C', 'the idea'), ('T', 'how to play it'), ('F', 'the limit')):
        points = []
        for head, bullets, way in secs[tag]:
            boards = find(way, 2)
            if not boards:
                report.append('%s: no "%s" board for "%s"' % (mid, way, head))
                continue
            pt += 1
            points.append(P(head + '\n' + '\n'.join('- ' + x.strip() for x in bullets.split(';')),
                            [slide(way, f, h) for f, h in boards], pack))
            ex += [task(head, way, f, h, pt) for f, h in find(way, 1)]
        if points:
            sections.append(('%s: %s' % (title, lab), points))
    return {'id': mid, 'part': 10, 'title': title, 'themes': [pack], 'gym': pack, 'look': look,
            'sections': sections, 'ex': ex, 'quiz': quiz}


def write_packs():
    packdir = os.path.join(HERE, '..', 'practice', 'lichess')
    idxf = os.path.join(packdir, 'index.json')
    idx = json.load(open(idxf, encoding='utf-8'))
    for name, lst in packs.items():
        json.dump(lst, open(os.path.join(packdir, name + '.json'), 'w', encoding='utf-8'), separators=(',', ':'))
        idx['themes'][name] = len(lst)
    json.dump(idx, open(idxf, 'w', encoding='utf-8'), separators=(',', ':'))


packs = {}
scan()
L = {}
for _b in open(os.path.join(HERE, 'positional_text.txt'), encoding='utf-8').read().split('=== ')[1:]:
    _l = build(_b)
    L[_l['id']] = _l
