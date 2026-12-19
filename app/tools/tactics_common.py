"""Helpers for the Middlegame Phase lesson modules (Part 6 Roadmap, Part 7 Tactics).

A point is made with P(text, board_slides, theme):
  text        - the lesson text (lead line, then bullets "- ")
  board_slides- list of S(fen, caption, arrows, marks): the point shown on the board
  theme       - Lichess puzzle theme used for unlimited puzzles of this point
A board slide is S(fen, caption, arrows, marks):
  caption     - one short sentence shown on and under the board
  arrows      - (from, to, kind, label) with kind: pick, his, check, capture, threat, out, jump
  marks       - (kind, squares) with kind: good, bad, hl, lt, dk
Use after(fen, 'e2e4 e7e5') to get the position after some legal moves.
"""
from chess import Board, Move


def S(fen, h, a=(), m=(), real=False, lab=()):
    d = {'h': h, 'fen': fen, 'a': [list(x) for x in a], 'm': [list(x) for x in m]}
    if lab:
        d['lab'] = [list(x) for x in lab]     # square labels, e.g. ('e7', '2')
    if real:
        d['real'] = True      # a real game position: never dressed with extra pieces
    return d


def P(x, bd, th='mix'):
    return {'x': x, 'bd': list(bd), 'th': th}


def after(fen, moves):
    b = Board(fen)
    for u in moves.split():
        b.push(Move.from_uci(u))
    return b.fen()


# ---------- helpers that compute board facts, so captions and marks can never disagree with the position ----------
import chess

PV = {chess.PAWN: 1, chess.KNIGHT: 3, chess.BISHOP: 3, chess.ROOK: 5, chess.QUEEN: 9, chess.KING: 100}


def sqn(sq):
    return chess.square_name(sq)


def colour_of(name):
    """'light' or 'dark' for a square name."""
    return 'dark' if (chess.parse_square(name) % 8 + chess.parse_square(name) // 8) % 2 == 0 else 'light'


def pieces_on_colour(fen, side, colour, kinds='kqrbn'):
    """Squares (space separated) of side's pieces of the given kinds standing on light/dark squares. side: 'w'/'b'."""
    b = chess.Board(fen)
    col = chess.WHITE if side == 'w' else chess.BLACK
    out = [sqn(s) for s, p in b.piece_map().items() if p.color == col and p.symbol().lower() in kinds and colour_of(sqn(s)) == colour]
    return ' '.join(out)


def loose_pieces(fen, side, kinds='qrbn'):
    """Squares of side's pieces that no friendly piece defends."""
    b = chess.Board(fen)
    col = chess.WHITE if side == 'w' else chess.BLACK
    out = [sqn(s) for s, p in b.piece_map().items() if p.color == col and p.symbol().lower() in kinds and not b.is_attacked_by(col, s)]
    return ' '.join(out)


def targets_from(fen, move_uci):
    """After move_uci: enemy pieces (not pawns) the moved piece attacks. Returns list of square names."""
    b = chess.Board(fen)
    m = chess.Move.from_uci(move_uci)
    b.push(m)
    p = b.piece_at(m.to_square)
    return [sqn(s) for s in b.attacks(m.to_square) if b.piece_at(s) and b.piece_at(s).color != p.color and b.piece_at(s).piece_type != chess.PAWN]


def knight_landing_labels(fen, from_sq):
    """Label each square the knight on from_sq can jump to with the number of enemy non-pawn pieces it would attack there.
    Only squares with at least one target get a label. Returns [(square, 'n')]."""
    b = chess.Board(fen)
    out = []
    for to in b.attacks(chess.parse_square(from_sq)):
        piece = b.piece_at(to)
        if piece and piece.color == b.turn:
            continue
        n = len(targets_from(fen, from_sq + sqn(to))) if chess.Move.from_uci(from_sq + sqn(to)) in b.legal_moves else 0
        if n:
            out.append((sqn(to), str(n)))
    return out


def knight_reach(sq):
    """Squares a knight on sq attacks (space separated)."""
    return ' '.join(sqn(s) for s in chess.Board(None).attacks(chess.parse_square(sq))) if False else ' '.join(sqn(s) for s in _knight_attacks(sq))


def _knight_attacks(sq):
    return chess.SquareSet(chess.BB_KNIGHT_ATTACKS[chess.parse_square(sq)])


def check_squares(fen, from_sq):
    """Squares the piece on from_sq can move to (legally) that give check. Returns list of names."""
    b = chess.Board(fen)
    out = []
    for m in b.legal_moves:
        if sqn(m.from_square) == from_sq and b.gives_check(m):
            out.append(sqn(m.to_square))
    return out


def op(moves):
    """FEN after a SAN opening line from the start position: a real middlegame-style position."""
    b = chess.Board()
    for m in moves.split():
        b.push_san(m)
    return b.fen()


def X(title, kind, pt, fen, task, ans, why, hint):
    """A practice task on a real or opening position (never dressed with extra pieces)."""
    return {'t': title, 'kind': kind, 'pt': pt, 'real': True, 'fen': fen, 'task': task,
            'ans': ans.split(), 'why': why, 'hint': hint}


def Q(q, right, w1, w2, w3, why, pos=0):
    """A quiz question: the right option is placed at position pos."""
    opts = [w1, w2, w3]
    opts.insert(pos % 4, right)
    return {'q': q, 'opts': opts, 'a': pos % 4, 'why': why}


def R(fen, h, a=(), m=(), lab=()):
    """A board slide of a real position."""
    return S(fen, h, a, m, real=True, lab=lab)
