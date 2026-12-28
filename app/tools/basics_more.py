"""Six extra rules added to Basics lessons 13-15, each with its moves played on the board."""
import chess
from basics_common import lines


def slide(h, moves, start=None, first='', ms=2000):
    """One walk slide: start position, then every move played. moves = [(SAN, caption), ...]."""
    b = chess.Board(start) if start else chess.Board()
    fen = b.board_fen()
    arrows, steps = [], []
    if first:
        steps.append([first, '', [], 'mid', None, 'reset'])
    for san, cap in moves:
        m = b.parse_san(san)
        a, z = chess.square_name(m.from_square), chess.square_name(m.to_square)
        kind = 'capture' if b.is_capture(m) else ('pick' if b.turn else 'his')
        idx = [len(arrows)]
        arrows.append([a, z, kind, san])
        if b.is_castling(m):
            r = chess.square_rank(m.from_square) + 1
            short = chess.square_file(m.to_square) == 6
            idx.append(len(arrows))
            arrows.append([f"{'h' if short else 'a'}{r}", f"{'f' if short else 'd'}{r}", kind, ''])
        steps.append([cap, z, idx, 'mid', None] + ([] if steps else ['reset']))
        b.push(m)
    return {'h': h, 'fen': fen, 'a': arrows, 'anim': {'steps': steps, 'ms': ms}}


B13_PTS = [
    lines("Do not give a check that wins nothing",
          "- A check is good only if it wins something, mates, or helps your development.",
          "- If a small pawn move blocks it and hits your piece, you lose time.",
          "- Before you check, look at how he answers it."),
    lines("Do not trade to help him develop",
          "- Look at the recapture: which piece of his comes out with it?",
          "- Do not give your developed piece so that a new piece of his gets to a good square.",
          "- Trade when it wins something or when his recapture brings nothing new."),
    lines("When you want c4, play it before Nc3",
          "- In 1.d4 d5 openings the c-pawn attacks the centre from c4.",
          "- A knight on c3 stands in front of the c2 pawn and blocks it.",
          "- Play c4 first, then Nc3. (Systems like the Jobava London choose Nc3 on purpose and give up c4.)"),
    lines("A bishop may go first when it pins",
          "- Knights before bishops is the usual order.",
          "- But a bishop that pins a knight to the queen or king can go out first.",
          "- The pinned knight cannot help in the centre while the pin lasts."),
    # in course/B13.json this point also has a board and the id B13.p20
    lines("Do not waste a move: can he chase my piece straight back?",
          "- Before a piece goes out, ask: which pawn of his can hit this square with one step?",
          "- If it must go back home, I made two moves and he made one good move.",
          "- Choose a square where no pawn can hit it, or bring out another piece first.",
          "- A step back is fine only when I can say what I got for it."),
]
B13_WALK = [
    slide('A check that wins nothing: 3.Bb5+ is blocked by c6, and the bishop must move again.',
          [('e4', '1.e4'), ('e5', '1...e5'), ('Nf3', '2.Nf3'), ('d6', '2...d6'), ('Bb5+', '3.Bb5+ gives check but wins nothing'),
           ('c6', '3...c6 blocks and hits the bishop'), ('Be2', '4.Be2: White lost a move, Black got c6 for free')]),
    slide('A trade that helps him develop: 4.Bxd7+ brings the black queen out.',
          [('e4', '1.e4'), ('d5', '1...d5'), ('exd5', '2.exd5'), ('Nf6', '2...Nf6'), ('Bb5+', '3.Bb5+'), ('Bd7', '3...Bd7'),
           ('Bxd7+', '4.Bxd7+ gives up a developed bishop'), ('Qxd7', '4...Qxd7: the queen is out and takes aim at d5')]),
    slide('c4 first, then Nc3: the c-pawn must reach c4 before the knight stands on c3.',
          [('d4', '1.d4'), ('d5', '1...d5'), ('c4', '2.c4 first: the pawn attacks d5'), ('e6', '2...e6'), ('Nc3', '3.Nc3 now: the knight adds to the attack on d5')]),
    slide('A pin goes first: 4.Bg5 pins the knight f6 to the queen before Nf3.',
          [('d4', '1.d4'), ('d5', '1...d5'), ('c4', '2.c4'), ('e6', '2...e6'), ('Nc3', '3.Nc3'), ('Nf6', '3...Nf6'), ('Bg5', '4.Bg5: the knight f6 is pinned to the queen d8')]),
]

B14_PTS = [
    lines("The Botvinnik setup: c4 and e4",
          "- White puts pawns on c4 and e4, keeps the d-pawn on d3, and fianchettoes the king's bishop.",
          "- The two pawns grip d5: a white knight can go there.",
          "- The usual break after that is f4.",
          "- Do not play d4 too early: it gives up the grip."),
]
B14_WALK = [
    slide('The Botvinnik setup: c4, e4, d3, then a knight to d5 and the break f4.',
          [('c4', '1.c4'), ('e5', '1...e5'), ('Nc3', '2.Nc3'), ('Nc6', '2...Nc6'), ('g3', '3.g3'), ('g6', '3...g6'), ('Bg2', '4.Bg2'), ('Bg7', '4...Bg7'),
           ('e4', '5.e4: c4 and e4 grip d5'), ('d6', '5...d6'), ('Nge2', '6.Nge2 keeps the f-pawn free'), ('Nf6', '6...Nf6'), ('O-O', '7.O-O'), ('O-O', '7...O-O'),
           ('d3', '8.d3'), ('Be6', '8...Be6'), ('Nd5', '9.Nd5: the knight takes the strong square'), ('Qd7', '9...Qd7'), ('f4', '10.f4: the break')], ms=1600),
]

B15_PTS = [
    lines("Mate with bishop and knight",
          "- Mate is possible only in a corner of the bishop's colour.",
          "- First bring your king close and push his king to the edge.",
          "- He will run to the other corner: drive him along the edge with the knight's W path (f7, e5, d7, c5, b7) while your king and bishop close the squares.",
          "- Check for stalemate on every move."),
]
B15_WALK = [
    slide("The knight's W path: f7, e5, d7, c5, b7 carries the hunt from the h8 side to the a8 corner.",
          [('Ne5', 'f7 to e5'), ('Ke8', 'the black king runs'), ('Nd7', 'e5 to d7'), ('Kd8', 'it waits'), ('Nc5', 'd7 to c5'), ('Ke8', 'it moves again'), ('Nb7', 'c5 to b7: the W is complete')],
          start='5k2/5N2/4K3/3B4/8/8/8/8 w - - 0 1', first='Only the knight path matters here: watch its W shape.'),
    slide('Mate in the corner of the bishop colour: a8.',
          [('Nb4', '1.Nb4'), ('Kb8', '1...Kb8'), ('Na6+', '2.Na6+ drives the king back'), ('Ka8', '2...Ka8'), ('Bd5#', '3.Bd5 is mate')],
          start='k7/8/1K2B3/8/8/8/2N5/8 w - - 0 1', first='White to move and mate in three.'),
]


def add(lesson, pts, walk):
    """Put the new points and slides just before the takeaway, which stays last."""
    lesson['pts'][-1:-1] = pts
    lesson['walk'][-1:-1] = walk
