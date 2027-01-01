"""why(board, move): the sentence of build_trainer.why, and where that only names the square ("Develops the bishop to c4.") or the capture
("Takes back on d4."), what the piece does there, what the capture wins or what it opens.
Every addition is checked on the board."""
import re
import sys
from pathlib import Path

import chess

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from build_trainer import why as plain  # noqa: E402

BARE = re.compile(r'^(Develops|Brings|Moves) the (\w+)( away from the attack,)? to \w\d\.$')
CENTRE = [chess.D4, chess.E4, chess.D5, chess.E5]
NAME = {2: 'knight', 3: 'bishop', 4: 'rook', 5: 'queen'}
sq = chess.square_name


def names(s):
    s = [sq(x) for x in s]
    return s[0] if len(s) == 1 else ', '.join(s[:-1]) + ' and ' + s[-1]


TAKES = re.compile(r'^Takes (back on|the \w+ on) \w\d\.$')
VALUE = {1: 1, 2: 3, 3: 3, 4: 5, 5: 9, 6: 100}


def why(b, mv):
    t = plain(b, mv)
    x = (more(b, mv) or other(b, mv)) if BARE.match(t) else take(b, mv, t.startswith('Takes back')) if TAKES.match(t) else ''
    return t[:-1] + x + '.' if x else t


def take(b, mv, back):
    """What a plain capture wins or opens."""
    me, to, pt = b.turn, mv.to_square, b.piece_type_at(mv.from_square)
    got = b.piece_type_at(to) or 1
    a = b.copy(stack=False)
    a.push(mv)
    f0, f1 = chess.square_file(mv.from_square), chess.square_file(to)
    if not back:
        if not a.attackers(not me, to):
            return ': nobody guards it' if pt != chess.KING else ': it is free'
        if VALUE[got] > VALUE[pt] and pt != 6:
            return f', which is worth more than the {NAME.get(pt, "pawn")}'
    if pt == chess.PAWN:
        out = []
        if abs(f1 - 3.5) < abs(f0 - 3.5):
            out.append('the pawn comes closer to the centre')
        if not any(a.piece_at(chess.square(f0, k)) == chess.Piece(1, me) for k in range(8)) and any(
                chess.square_file(r) == f0 for r in a.pieces(chess.ROOK, me)):
            out.append(f'the {chess.FILE_NAMES[f0]}-file opens for the rook')
        line = [s for s in a.pieces(chess.BISHOP, me) | a.pieces(chess.QUEEN, me) if len(a.attacks(s)) >= len(b.attacks(s)) + 2]
        if line and len(out) < 2:
            s = line[0]
            out.append(f'a line opens for the {NAME[a.piece_type_at(s)]} on {sq(s)}')
        if out:
            return ': ' + ' and '.join(out[:2])
    if pt in (2, 3) and chess.square_rank(mv.from_square) == (0 if me else 7):
        return f', and the {NAME[pt]} is developed'
    see = [s for s in a.attacks(to) if s in CENTRE]
    if pt in (2, 3) and to in CENTRE:
        return f', and the {NAME[pt]} stands in the centre'
    if pt == chess.QUEEN and to in CENTRE and not any(a.attackers(not me, to)):
        return ', and the queen is strong in the centre'
    if pt == chess.ROOK:
        return ', and the rook is active' if not any(a.piece_at(chess.square(f1, k)) == chess.Piece(1, me) for k in range(8)) else ''
    if pt in (2, 3, 5) and len(see) >= 1:
        return f'. The {NAME[pt]} now looks at {names(see)}'
    if back and VALUE[got] == VALUE[pt] or not back and VALUE[got] == VALUE[pt]:
        return ': an even trade'
    return ''


def other(b, mv):
    """Small true reasons for a quiet move that more() has no word for."""
    me, pt, to, frm = b.turn, b.piece_type_at(mv.from_square), mv.to_square, mv.from_square
    a = b.copy(stack=False)
    a.push(mv)
    if pt == chess.KING:
        if b.is_check():
            return ', out of the check'
        f = chess.square_file(frm)
        if not any(b.piece_at(chess.square(f, k)) == chess.Piece(1, me) for k in range(8)):
            return f', away from the open {chess.FILE_NAMES[f]}-file'
        if chess.square_distance(to, chess.D4) < chess.square_distance(frm, chess.D4) and not a.pieces(5, not me):
            return ', closer to the centre: without queens the king can work'
        if chess.square_file(to) in (0, 1, 6, 7):
            return ', where it is safer'
        return ''
    for s in a.pieces(chess.ROOK, me):                         # a rook or bishop behind it gets room
        if frm in b.attacks(s) and len(a.attacks(s)) > len(b.attacks(s)):
            return f', and the rook on {sq(s)} gets more room'
    for s in a.pieces(chess.BISHOP, me) | a.pieces(chess.QUEEN, me):
        if s != to and frm in b.attacks(s) and len(a.attacks(s)) > len(b.attacks(s)) + 1:
            return f', and a line opens for the {NAME[a.piece_type_at(s)]} on {sq(s)}'
    weak = [s for s in a.attacks(to) if a.color_at(s) == (not me) and not b.attacks(frm) & chess.SquareSet([s])]
    if weak:
        s = max(weak, key=lambda s: VALUE[a.piece_type_at(s)] % 100)
        return f'. It looks at the {NAME.get(a.piece_type_at(s), "pawn" if a.piece_type_at(s) == 1 else "king")} on {sq(s)}'
    own = [s for s in a.attacks(to) if a.color_at(s) == me and a.piece_type_at(s) in (1, 2, 3, 4) and s not in b.attacks(frm) and len(a.attackers(me, s)) == 1]
    if own:
        return f' and guards {sq(own[0])}'
    if pt in (2, 3, 5) and len(a.attacks(to)) > len(b.attacks(frm)) + 2:
        return f', where it has more squares ({len(a.attacks(to))} instead of {len(b.attacks(frm))})'
    if pt in (3, 5) and chess.square_rank(to) <= 2 if me else pt in (3, 5) and chess.square_rank(to) >= 5:
        return ', a safe square behind the pawns' if not any(a.attackers(not me, to)) else ''
    return ''


def more(b, mv):
    me, pt, to, frm = b.turn, b.piece_type_at(mv.from_square), mv.to_square, mv.from_square
    a = b.copy(stack=False)
    a.push(mv)
    f, r = chess.square_file(to), chess.square_rank(to) if me else 7 - chess.square_rank(to)
    king = a.king(not me)
    home = a.king(me)
    if pt == chess.PAWN:
        for s in a.attacks(to):                                # a square taken from his small pieces
            p = next((p for p in a.attackers(not me, s) if a.piece_type_at(p) in (2, 3) and a.color_at(s) != (not me)), None)
            if r == 2 and p is not None:
                return f', so that his {NAME[a.piece_type_at(p)]} cannot go to {sq(s)}'
        if r == 2 and f in (0, 7) and abs(chess.square_file(home) - f) <= 1 and chess.square_rank(home) == (0 if me else 7):
            return ': the king gets a free square'
        for s in a.attacks(to):                                # supports the next step of a neighbour
            if r >= 2 and a.piece_at(s - 8 if me else s + 8) == chess.Piece(1, me):
                return f' and prepares the pawn move to {sq(s)}'
        return f" and takes space on the {'queen' if f < 4 else 'king'}'s side" if r >= 3 else ''
    reach = a.attacks(to)
    weak = chess.F7 if me else chess.F2
    if pt in (3, 5) and weak in reach and a.piece_type_at(weak) == 1 and a.attackers(not me, weak) == chess.SquareSet([king]):
        return f'. It looks at {sq(weak)}, which only the king guards'
    wing = chess.H7 if me else chess.H2
    if pt == 3 and wing in reach and king == (chess.G8 if me else chess.G1):
        return f'. It looks at {sq(wing)}, next to the king'
    if pt == 4:
        mine, his = [any(a.piece_at(chess.square(f, k)) == chess.Piece(1, c) for k in range(8)) for c in (me, not me)]
        if not mine and not his:
            return ', on the open file'
        for p in (6, 5):
            s = king if p == 6 else next(iter(a.pieces(5, not me)), None)
            if s is not None and chess.square_file(s) == f:
                return f', on the file of his {"king" if p == 6 else "queen"}'
        if not mine:
            return f', against the pawn on the {sq(to)[0]}-file'
        up = [chess.square(f, k) for k in (range(chess.square_rank(to) + 1, 8) if me else range(chess.square_rank(to) - 1, -1, -1))]
        s = next((s for s in up if a.piece_at(s)), None)
        if s is not None and a.piece_at(s) == chess.Piece(1, me) and (2 <= (chess.square_rank(s) if me else 7 - chess.square_rank(s))):
            return f' and supports the pawn on {sq(s)}'
        return ''
    guards = [s for s in reach if s in CENTRE and s not in b.attacks(frm)]
    if pt in (2, 3) and guards:
        return f'. It looks at {names(guards)}'
    if pt == 3 and to in ((chess.B2, chess.G2) if me else (chess.B7, chess.G7)):
        return ', on the long diagonal'
    own = [s for s in reach if a.color_at(s) == me and a.piece_type_at(s) in (1, 2, 3, 4) and s not in b.attacks(frm) and a.attackers(not me, s)]
    if own:
        return f' and guards {sq(own[0])}'
    near = chess.SquareSet(chess.BB_KING_ATTACKS[king])
    if pt in (2, 5) and len(reach & near) and chess.square_distance(to, king) <= 4:
        return ', closer to the king'
    r1 = 0 if me else 56
    if pt in (2, 3) and frm in (r1 + 5, r1 + 6) and a.has_kingside_castling_rights(me) and not a.piece_at(r1 + 5) and not a.piece_at(r1 + 6):
        return '. Now nothing stands between king and rook'
    return ''
