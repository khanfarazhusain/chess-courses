"""Basics of Chess - the seven middlegame lessons after Lesson 14 (B14A ... B14G): where to attack, and when to defend.

Every board is a middlegame position. A slide is walked through with Back / Next step:
P(headline, fen, [step, ...], flip). step = (caption, squares, arrows, move, text).
arrows only point (they never move a piece); move is SAN and is played on the board.
A move ending in "!" is the move the slide teaches, one ending in "?" is shown as a mistake: check_basics_rooms.py compares both with Stockfish.
"""
import chess
from basics_common import T, lines


def P(h, fen, steps, flip=None):
    b = chess.Board(fen if len(fen.split()) > 2 else fen + ' - - 0 1')
    start = b.fen()
    arrows, out, keys = [], [], []
    for i, (cap, sqs, inds, san, text) in enumerate(steps):
        idx = []
        for x in inds:
            idx.append(len(arrows))
            arrows.append([x[0], x[1], x[2] if len(x) > 2 else 'threat', x[3] if len(x) > 3 else ''])
        if san:
            tag = san[-1] if san[-1] in '!?' else ''
            san = san.rstrip('!?')
            m = b.parse_san(san)
            assert b.san(m) == san, (h, san, b.san(m))
            keys.append([b.fen(), m.uci(), tag])
            a, z = chess.square_name(m.from_square), chess.square_name(m.to_square)
            kind = 'jump' if b.piece_type_at(m.from_square) == chess.KNIGHT else 'capture' if b.is_capture(m) else 'pick' if b.turn else 'his'
            idx.append(len(arrows))
            arrows.append([a, z, kind, san])
            if b.is_castling(m):
                r, short = chess.square_rank(m.from_square) + 1, chess.square_file(m.to_square) == 6
                idx.append(len(arrows))
                arrows.append([f"{'h' if short else 'a'}{r}", f"{'f' if short else 'd'}{r}", kind, ''])
            b.push(m)
            sqs = (sqs + ' ' + z).strip()
        out.append([cap, sqs, idx, 'none', None, 'reset' if i == 0 else None, text])
    d = {'h': h, 'fen': start, 'a': arrows, 'anim': {'manual': True, 'ms': 1200, 'steps': out}, '_keys': keys}
    if (not chess.Board(start).turn) if flip is None else flip:
        d['flip'] = True
    return d


def N(h, *xs):
    return {'h': h, 'notes': '\n'.join(xs)}


def M(t, task, fen, sans, why):
    """Practice task: play the move. sans: every accepted move, the best one first."""
    b = chess.Board(fen if len(fen.split()) > 2 else fen + ' - - 0 1')
    d = {'t': t, 'kind': 'move', 'fen': ' '.join(b.fen().split()[:2]), 'task': task,
         'ans': [b.parse_san(s).uci() for s in sans.split()], 'why': why}
    if not b.turn:
        d['flip'] = True
    return d


def TAP(t, task, fen, ans, why, flip=False):
    d = {'t': t, 'kind': 'tap', 'fen': ' '.join(fen.split()[:2]), 'task': task, 'ans': ans.split(), 'why': why}
    if flip:
        d['flip'] = True
    return d


KS = ' '.join(f + r for f in 'efgh' for r in '12345678')
QS = ' '.join(f + r for f in 'abcd' for r in '12345678')

# ---------------------------------------------------------------- positions used more than once
OPP_L = 'r1bq1rk1/1p2bppp/p1nppn2/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 5 10'
OPP_S = '2kr1bnr/ppqn1ppp/2p1p3/8/3P4/3Q1NN1/PPP2PPP/R1B1R1K1 w - - 4 11'
OPP_NB5 = '2kr3r/pbpnqpp1/1p5p/3p4/3Pn3/2NBPN2/PP3PPP/2RQ1RK1 w - - 2 13'
CENTRE = 'r2qk2r/1pp2pp1/p1nbpn2/3p3p/3P2b1/2P2NP1/PP1NPPBP/R1BQR1K1 w kq - 2 9'
G1A = 'r3k2r/pp1nbpp1/1qp1pnp1/3p4/3P4/4PNP1/PPP2PBP/R1BQ1RK1 w kq - 0 10'
G1B = '2kr3r/pp2bpp1/1qp1pnp1/3pN3/2PPn3/4P1P1/PP1B1PBP/R2Q1RK1 w - - 4 14'
G1C = '1k1r3r/ppqnbpp1/Q1p1pnp1/2Np4/P2P4/4P1P1/3B1PBP/RR4K1 w - - 0 21'
G2A = 'r1b2rk1/pp1nqppp/2n1p3/2bpP3/3N1P1P/2N1B3/PPPQB1P1/R3K2R b KQ - 0 11'
G2B = 'r3r1k1/1ppqp1bp/1nnpbPp1/p5B1/2PP4/P1N2N2/1P1QBPPP/R3K2R b KQ - 0 12'
G2C = 'r1b1r1k1/pp2q1bp/2p2np1/3p1p2/3P4/2NBB3/PPP2PPP/R2QK2R b KQ - 0 12'
FR = 'r2qkb1r/pp1b1ppp/2n1p3/3pPn2/3P4/N4N2/PP2BPPP/R1BQK2R w KQkq - 1 9'
CH_G4 = '2r2rk1/ppqbbppp/2n1p3/3pPn2/2pP4/2P2N1P/PPBQ1PP1/R1B1RNK1 w - - 0 14'
CH_NH4 = '2rb1rk1/p3npp1/bn2p2p/qp1pP3/P1pP4/2P2N2/1PBN1PPP/R1BQR1K1 w - - 0 15'
KID = 'r1bq1rk1/pppnnpbp/3p2p1/3Pp3/2P1P3/2N2P2/PP2B1PP/R1BQNRK1 b - - 0 10'
KID_W = 'r1bq1rk1/ppp1n1bp/3p1n2/3Pp1p1/2P1Pp2/2NN1P2/PP1BB1PP/2RQ1RK1 w - - 0 14'
CNT = 'r3r1k1/1nqbbppp/p2p4/1p1PpN2/n1p1P3/2P2N1P/PPB1QPP1/R1B1R2K w - - 4 19'
CNT2 = 'r1r1n1k1/3qbppp/p2p4/np1PpP2/2p5/2P2N1P/PPB2PP1/R1BQR1K1 w - - 1 18'
CMB = 'r1bq1rk1/p3ppbp/3p2p1/2p3B1/3nP3/2N5/PPPQBPPP/R4RK1 b - - 0 13'
CMB_T = '1rb1r1k1/p3ppbp/3p2p1/q1p3B1/3nP3/1PN5/P1PQBPPP/1R2R1K1 b - - 2 16'
E5 = '2r1r1k1/1bq1bpp1/pn2p2p/np1pP3/2pP4/2P1BN1P/PPB2PP1/R2QR1K1 w - - 0 17'
FISCHER = 'r1r3k1/3q1ppp/b3p3/n1p1P1BQ/p2p3P/P1nP2PB/2PN1P2/R3R1K1 w - - 5 23'
DEF = 'r1b2r1k/ppp1bppp/2n1p3/q6n/2B2P1P/P1NQ1N2/1PPB2P1/2KR2R1 b - - 0 13'
TAKE = '3r1rk1/2q2pp1/p1p2nnp/1p3b2/4N2P/P2B1Q2/1PP1NPP1/1K1R3R b - - 0 17'
BLOCK = '2r2rk1/pp1nqppp/2p1n3/5bNQ/8/3B1N2/PPP2PPP/2KR2R1 b - - 0 15'
SQUARE = '1r2R1k1/1b6/p4ppp/1pp4Q/1qB1n3/5P2/PPP3PP/2K5 b - - 0 26'
TRADE = 'r4rk1/pp2bpp1/2p2n1p/3q4/8/2PB1Q2/PP3PPP/1K1R3R b - - 0 20'

# ================================================================ B14A
A = {
    'id': 'B14A',
    'title': 'Where to Attack: The Three Rooms and the Enemy King',
    'sec': 'Rule 1: look where the enemy king is',
    'pts': [
        lines("The three rooms of a game",
              "- Room 1 is the opening: take the centre, bring the pieces out, make the king safe.",
              "- Room 2 is the middlegame: choose a side of the board and play there.",
              "- Room 3 is the endgame: activate the king, collect pawns, make a passed pawn and promote it.",
              "- Do not start the work of Room 2 before the work of Room 1 is done."),
        lines("The first question of Room 2",
              "- Where do I expand and attack: on the kingside, on the queenside or in the centre?",
              "- Answer this before you look for a move. The side comes first, the move comes second.",
              "- Three signs give the answer: the enemy king, the pawn chain in the centre, and the number of pieces on each side."),
        lines("Sign 1: the enemy king",
              "- Look where the enemy king stands: left, right or centre.",
              "- That is the first place to think about, because an open king loses games."),
        lines("Kings castled on opposite sides",
              "- Send your pawns at the enemy king at once. Your own king is on the other side, so these pawns are free to run.",
              "- The pawns open lines, and then the rooks and the queen come in.",
              "- It is a race. If you do not attack first, the enemy does it to you: your king is opened and you must defend."),
        lines("You castled short, the enemy castled long",
              "- Attack on the queenside: a4-a5, b4-b5 or c4-c5.",
              "- A knight on b5 can hit the pawns a7 and c7 next to the king.",
              "- Put a rook on the same file as the enemy king: every pawn trade there opens the file for you."),
        lines("The enemy king is still in the centre",
              "- You castled and developed fast, the enemy did not. Now open the centre.",
              "- Push or trade the centre pawns (for example e4) so that files and diagonals open towards the king.",
              "- Do it now: after the enemy castles, the chance is gone."),
        lines("A sign is a guide, not a promise",
              "- Playing on the right side does not win the game by itself.",
              "- It gives you the better and easier game. You still check every move for tactics."),
    ],
    'walk': [
        P('Which room am I in? Finish Room 1, then ask the big question of Room 2.', OPP_L, [
            ('Three rooms', '', [], None, "Think of a game as three rooms. Room 1 is the opening, Room 2 is the middlegame, Room 3 is the endgame. Each room has its own job. White is to move here. Which room is this?"),
            ('Room 1 is done', 'c1 g8', [], None, "Room 1 is done: the pieces are out and both kings have castled. So White stops playing opening moves."),
            ('The big question', 'b5 d5 g5', [('b2', 'b5', 'out', 'left?'), ('e4', 'e5', 'out', ''), ('g2', 'g5', 'out', 'right?')], None, "Now the main decision of Room 2: do I expand on the left (queenside), on the right (kingside) or in the centre? Choose the side first, then the move."),
            ('Three signs', 'g8', [], None, "Three signs help you: 1) where the enemy king is, 2) where the pawn chain in the centre points, 3) who has more pieces on each side. This lesson is about the first sign, the king."),
        ]),
        P('Opposite castling: White castled left, Black castled right. Send the pawns at the king.', OPP_L, [
            ('Look at the kings', 'c1 g8', [], None, "White's king is on c1, Black's king is on g8. They castled on opposite sides."),
            ('The pawns are free', 'g2 h2', [('g2', 'g4', 'out', ''), ('h2', 'h4', 'out', '')], None, "The pawns g2 and h2 do not guard White's king, so they can run. Their job is to break the pawns in front of the black king."),
            ('g4!', '', [], 'g4!', "g4! The attack starts at once. The next steps are g5, which chases the knight f6 (a guard of the king), and h4-h5."),
            ('Black attacks too', '', [], 'Nxd4', "Black trades a knight and wants to attack on the other side."),
            ('White takes back', '', [], 'Bxd4', "White takes back. The bishop d4 now looks at the kingside too."),
            ('Black pushes', 'b5', [('b5', 'b4', 'threat', '')], 'b5', "Black does the same thing on the left: ...b5 and ...b4 go at the king c1. Both sides know the rule."),
            ('Keep going', 'h4', [('g4', 'g5', 'out', '')], 'h4', "White does not stop to defend every pawn. h4 and g5 come next. In opposite castling the faster attack wins."),
        ]),
        P('What if White waits? Then Black attacks first and White has to defend.', OPP_L, [
            ('A slow move', 'a2', [], None, "The same position. This time White plays a quiet move instead of g4."),
            ('a3', '', [], 'a3', "a3 looks careful, but it does nothing against the black king. It also gives the black b-pawn something to hit."),
            ('A trade', '', [], 'Nxd4', "Black trades on d4."),
            ('Taking back', '', [], 'Bxd4', "White takes back."),
            ('Black is first', 'b5 a3', [('b5', 'b4', 'threat', ''), ('b4', 'a3', 'threat', '')], 'b5', "Now Black's pawn comes first: ...b4 will hit the knight c3 and the pawn a3, and lines will open next to the king c1. If you do not send your pawns, the enemy sends theirs, and you are the one who defends."),
        ]),
        P('White castled right, Black castled left: now the attack goes to the queenside.', OPP_S, [
            ('Look at the kings', 'g1 c8', [], None, "The other way round: White is on g1, Black is on c8. The same rule, the other side of the board."),
            ('Three pawns can run', 'a2 b2 c2', [('a2', 'a4', 'out', ''), ('b2', 'b4', 'out', ''), ('c2', 'c4', 'out', '')], None, "The pawns a2, b2 and c2 are free to go: a4-a5, b4-b5, c4-c5. White's own king does not need them."),
            ('c4!', '', [], 'c4!', "c4! takes space on the side of the black king and prepares c5 or d5."),
            ('Black develops', '', [], 'Ngf6', "Black brings out a piece."),
            ('Prepare b4', '', [], 'a3', "a3 prepares b4. This time a3 is not a waiting move: it helps the pawns that attack the king."),
            ('Black attacks', 'h6', [('g7', 'g5', 'threat', '')], 'h6', "Black gets ready for ...g5 on the other side."),
            ('b4', 'c1 c8', [('b4', 'b5', 'out', ''), ('c4', 'c5', 'out', '')], 'b4', "b4! Next come b5 or c5. When pawns are traded there, the b-file or the c-file opens and a white rook goes to b1 or c1, straight at the king."),
        ]),
        P('Other ways to hit a king on the left: a knight on b5 and a rook on the king\'s file.', OPP_NB5, [
            ('The rook is ready', 'c1 c8', [('c1', 'c7', 'threat', '')], None, "The black king is on c8 and the white rook is on c1: the same file. Only the knight c3 and the pawn c7 stand between them."),
            ('Nb5!', 'a7 c7', [('b5', 'c7', 'threat', ''), ('b5', 'a7', 'threat', '')], 'Nb5!', "Nb5! The knight attacks c7 and a7, the two pawns next to the king, and it opens the c-file for the rook. One move brings two pieces into the attack."),
            ('The king steps away', '', [], 'Kb8', "Black guards both pawns with the king."),
            ('The queen joins', 'a7', [('a4', 'a7', 'threat', '')], 'Qa4', "The queen joins and attacks a7 a second time."),
            ('Black blocks', '', [], 'a5', "Black closes the a-file with ...a5."),
            ('The king is open', '', [], 'Rxc7!', "Rxc7! The rook breaks in. The knight b5 guards it, and a rook, a knight and a queen now stand around the king."),
        ]),
        P('The enemy king is still in the centre: open the centre now.', CENTRE, [
            ('Look at the kings', 'g1 e8', [], None, "White has castled and the rook already stands on e1. The black king is still on e8, in the centre."),
            ('Who is ready?', 'e1 e8', [('e1', 'e8', 'threat', '')], None, "The rook e1 stands on the same file as the black king. Only the pawns on e2 and e6 stand between them."),
            ('e4!', '', [], 'e4!', "e4! Expand and open the position. Closed lines protect a king in the centre, open lines hurt it."),
            ('Black takes', '', [], 'dxe4', "Black takes."),
            ('Take back', '', [], 'Nxe4', "White takes back with a piece in the middle of the board."),
            ('Another trade', '', [], 'Nxe4', "Black trades the knights."),
            ('The rook arrives', 'e4 e8', [('e4', 'e6', 'threat', '')], 'Rxe4', "The rook stands on the half-open e-file and looks at e6 and the king behind it. White has not won yet, but White has the easier game. That is what the sign gives you."),
        ]),
        N('Takeaway',
          "Room 2 starts when Room 1 is finished. Before you search for a move, choose the side.",
          "    1. Find the enemy king: left, right or centre.",
          "    2. Castled on opposite sides: push the pawns at the king at once. If you wait, the enemy attacks first.",
          "    3. Enemy king on the kingside, yours on the queenside: g4, h4, g5, h5.",
          "    4. Enemy king on the queenside, yours on the kingside: a4, b4, c4, a knight to b5, a rook on the king's file.",
          "    5. Enemy king still in the centre and you have castled: open the centre with a pawn move such as e4.",
          "    6. The sign gives you the better and easier game. It does not win by itself, so check tactics on every move."),
    ],
    'ex': [
        M('Opposite castling', 'White castled long, Black castled short. Play the pawn move that starts the attack on the king.', OPP_L, 'g4 h4', 'The kings are on opposite sides, so a pawn runs at the enemy king. g4 also prepares g5 against the knight f6.'),
        TAP('Which side?', 'White has castled short and Black has castled long. Tap any square on the side where White should attack.', OPP_S, QS, 'The black king is on c8, so White plays on the queenside: files a, b, c and d.'),
        M('Attack the king on the left', 'Play the knight move that attacks a7 and c7 and opens the file for the rook.', OPP_NB5, 'Nb5', 'Nb5 attacks a7 and c7 and clears the c-file: the rook c1 looks at the king c8.'),
        M('King in the centre', 'Your king is safe, the black king is on e8. Open the centre with a pawn.', CENTRE, 'e4', 'e4 opens the e-file, where the rook e1 is waiting for the king e8.'),
        M('Your turn as Black', 'White castled long and pushed g4. You play Black. Push the pawn that starts your own attack.', 'r1bq1rk1/1p2bppp/p2ppn2/8/3BP1P1/2N2P2/PPPQ3P/2KR1B1R b - - 0 11', 'b5', 'The white king is on c1, so Black attacks on the queenside. ...b5 prepares ...b4 against the knight c3.'),
    ],
    'quiz': [
        T('What is the main decision when you enter Room 2, the middlegame?', 'On which side to expand: kingside, queenside or centre', ['Which piece to trade first', 'Whether to castle', 'How to promote a pawn'], 'Choose the side first, then look for the move.'),
        T('Kings are castled on opposite sides. What should you do?', 'Send pawns at the enemy king at once', ['Keep all pawns at home', 'Trade queens on every occasion', 'Move your own king back to the centre'], 'It is a race. If you wait, the enemy attacks your king first.'),
        T('You castled short and the enemy castled long. Where do you attack?', 'On the queenside, with a4, b4 or c4', ['On the kingside, with g4 and h4', 'Nowhere', 'Only on the h-file'], 'You attack where the enemy king is.'),
        T('You are castled and developed, and the enemy king is still in the centre. What is the plan?', 'Open the centre', ['Close the centre', 'Move the a-pawn', 'Wait until the king has castled'], 'Open files and diagonals in the centre lead to the king.'),
        T('Which three signs tell you where to play?', 'The enemy king, the pawn chain, and the number of pieces on each side', ['The clock, the rating and the colour', 'Checks, captures and threats', 'The rooks, the bishops and the knights'], 'These three signs are the subject of the next lessons.'),
        T('You attack on the correct side. Does that win the game?', 'No, it gives a better and easier game, and you still check tactics', ['Yes, always', 'Yes, if you have the white pieces', 'No, the side does not matter'], 'The signs are guides, not promises.'),
        T('What is the job of Room 3, the endgame?', 'Activate the king, collect pawns and promote a passed pawn', ['Castle and develop', 'Attack the king with pawns', 'Take the centre with pawns'], 'Each room has its own job.'),
    ],
}

# ================================================================ B14B
B = {
    'id': 'B14B',
    'title': 'Follow the Enemy King: Two Model Attacks',
    'sec': 'The king decides, the plan follows',
    'pts': [
        lines("When the king moves, the plan moves",
              "- While the enemy king is in the centre, open the centre.",
              "- If the king castles to the left, turn your eyes to the left on the very next move.",
              "- Stay consistent: every move should help the attack on the side where the king is."),
        lines("Undermine the centre",
              "- To open lines to a king in the centre, hit the centre pawns with a pawn: c4 against d5, or ...f6 against e5.",
              "- Then finish your development. Room 1 must be complete before the attack."),
        lines("Do not fear one attacker",
              "- One enemy rook on an open file near your king is not an attack yet.",
              "- Count the attackers. One piece alone cannot mate, so keep playing your plan and watch for the second and third piece."),
        lines("A pawn sacrifice can open the king",
              "- When a pawn such as b4 is taken, a file opens for your rook.",
              "- Before the pawn is taken, look at the whole line: often a tactic such as a fork is waiting."),
        lines("Keep making contact",
              "- Push a pawn against the pawns in front of the king. If the enemy blocks, make a new point of contact.",
              "- If an enemy piece comes to attack you, chase it away and go on.",
              "- When the king is open, a rook sacrifice can bring the queen in for mate."),
        lines("When you are attacked early, ask what was given up",
              "- A very quick attack always has a price. Often the attacker did not castle.",
              "- Strike in the centre at once: remove the pawns in front of the enemy king.",
              "- Take back in the way that opens a line to the king.",
              "- First put your attacked piece or your king on a safe square, then go on."),
        lines("Punish the king on the open e-file",
              "- A piece in front of the king on the e-file is pinned. A pinned piece cannot run away.",
              "- Attack the pinned piece with a pawn, or bring the queen and a rook against it.",
              "- Often there are many ways to win. Choose a simple one."),
    ],
    'walk': [
        P('Game 1. The black king is in the centre and one rook looks at your king. What now?', G1A, [
            ('Where is the king?', 'g1 e8', [], None, "White has castled. The black king is still on e8. The sign says: open lines in the centre."),
            ('One attacker', 'h8 h2', [('h8', 'h2', 'threat', '')], None, "The rook h8 presses on the h-file. Do not be afraid. Count the attackers: it is one rook alone, and one piece cannot mate."),
            ('c4!', 'd5', [('c4', 'd5', 'threat', '')], 'c4!', "c4! White undermines the pawn d5. When the centre pawns go, the king on e8 feels it."),
            ('Black jumps in', '', [], 'Ne4', "Black puts a knight on e4."),
            ('Finish Room 1', '', [], 'Bd2', "Bd2 completes development: the king is safe and every knight and bishop is out."),
            ('More attackers come', 'f6 e4', [], 'Ndf6', "Black brings one more piece towards the white king."),
            ('White goes on', 'e5', [('e5', 'f7', 'threat', '')], 'Ne5', "White keeps playing towards the black king. The knight e5 already looks at f7."),
            ('The king moves', 'c8', [], 'O-O-O', "Now Black castles long. This is a mistake, as the next board shows. The king has left the centre and stands on the left. Stop and ask again: where do I attack now?"),
        ]),
        P('The king went to the left, so your eyes go to the left: b4!', G1B, [
            ('Turn your eyes', 'a2 b2 c4', [('b2', 'b4', 'out', ''), ('c4', 'c5', 'out', '')], None, "The black king is on c8, so every plan on the queenside is right: b4, c5, a4 or Ba5. (The engine likes c5 and the fork Nxf7 a little more than b4, but b4 is consistent and strong.)"),
            ('b4', 'b4 c8', [], 'b4', "b4. The pawn goes at the king. It looks like a free pawn. Is it?"),
            ('Black takes', '', [], 'Bxb4', "Black takes the pawn. This is a mistake."),
            ('Trade', '', [], 'Bxb4', "White trades bishops first."),
            ('The queen takes', 'b4', [('a1', 'b1', 'out', '')], 'Qxb4', "The b-file is now open for White. A white rook can come to b1 with an attack on the queen and on b7."),
            ('Open one more line', '', [], 'cxd5', "White opens another line next to the king."),
            ('Black takes back', '', [], 'exd5', "Black takes back."),
            ('The fork', 'd8 h8', [('f7', 'd8', 'threat', ''), ('f7', 'h8', 'threat', '')], 'Nxf7!', "Nxf7! The knight forks both rooks. When you play on the correct side, tactics like this appear. But you must look for them: check for forks before every quiet move."),
        ]),
        P('How such an attack ends: keep making contact, open the king, then break in.', G1C, [
            ('After more contact', 'b8', [('a1', 'b1', 'out', '')], None, "A typical position later in such an attack. White chased away the pieces that came close, pushed pawns against the king, and made a new point of contact each time Black blocked. Now the b-file is open."),
            ('Count the attackers', 'a6 c5 b1', [('b1', 'b7', 'threat', ''), ('a6', 'b7', 'threat', ''), ('c5', 'b7', 'threat', '')], None, "Three white pieces hit b7: the rook, the queen and the knight."),
            ('The sacrifice', '', [], 'Rxb7+!', "Rxb7+! White gives the rook to remove the last pawn. If ...Qxb7, then Qxb7 is mate."),
            ('The king runs', '', [], 'Kc8', "The king runs to c8."),
            ('The queen is in', '', [], 'Rxa7+', "Rxa7 is a discovered check: the rook leaves the line of the queen a6."),
            ('Back again', '', [], 'Kb8', "The king steps back. (...Qb7 would only delay the mate.)"),
            ('Mate', '', [], 'Ra8#!', "Ra8 is mate. The queen a6 guards the rook. All of it began with one decision: play on the side where the king is."),
        ]),
        P('Game 2, you are Black. White attacks early, but look at the white king.', G2A, [
            ('An early attack', 'h4', [('h4', 'h5', 'threat', '')], None, "White has pushed the h-pawn at your king. Before you defend, ask: what did White give up to attack so fast?"),
            ('The price', 'e1', [], None, "The white king is still on e1. White skipped castling. That breaks a rule of Room 1, and it is your target."),
            ('What protects it?', 'e5 f4', [], None, "The pawns e5 and f4 keep the centre closed in front of the king. Remove them."),
            ('...f6!', 'e5', [('f6', 'e5', 'threat', '')], 'f6!', "...f6! Strike in the centre at once. The pawn attacks e5 and opens the f-file for the rook f8."),
            ('White takes', '', [], 'exf6', "White takes."),
            ('Take back actively', 'f4', [('f6', 'f4', 'threat', ''), ('f6', 'd4', 'threat', '')], 'Qxf6', "Take back so that your pieces look at the king. The queen and the rook f8 now attack f4, and the queen also hits the knight d4. The attack on your king has disappeared."),
        ]),
        P('Take back in the way that opens a line to the king.', G2B, [
            ('Which way?', 'f6 e1', [('g7', 'f6', 'out', ''), ('e7', 'f6', 'out', '')], None, "White has just taken on f6. You can take back with the bishop g7 or with the pawn e7. The white king is on e1. Which is better?"),
            ('With the pawn', 'e8 e1', [('e8', 'e2', 'threat', ''), ('f6', 'g5', 'threat', '')], 'exf6!', "...exf6! The pawn leaves e7 and the e-file opens for the rook e8, straight towards the king. The pawn also attacks the bishop g5."),
            ('White hits back', '', [], 'd5', "White attacks two pieces with a pawn."),
            ('Stay calm', '', [], 'fxg5', "Black takes a piece first."),
            ('White takes', '', [], 'dxe6', "White takes a piece back."),
            ('The e-file', 'e6 e2 e1', [('e6', 'e2', 'threat', '')], 'Qxe6', "The queen and the rook stand together on the e-file. The bishop e2 is pinned to the king. If your own king is ever in danger here, first step to a safe square such as h8, then continue."),
        ]),
        P('The bishop on e3 is pinned to the king. Win it.', G2C, [
            ('See the pin', 'e7 e3 e1', [('e7', 'e3', 'threat', ''), ('e8', 'e3', 'threat', '')], None, "The white king stayed on e1. The bishop e3 stands between the king and your queen and rook. It is pinned, so it cannot leave the e-file."),
            ('...f4!', 'e3', [('f4', 'e3', 'threat', '')], 'f4!', "...f4! Attack the pinned piece with a pawn. The bishop is trapped."),
            ('Too late', '', [], 'O-O', "White castles, but now it is too late."),
            ('Take it', '', [], 'fxe3', "Black wins the bishop."),
            ('White takes back', '', [], 'fxe3', "White gets a pawn for it."),
            ('And a pawn', '', [], 'Qxe3+', "Black is a piece ahead. In such positions there are many ways to win: a pawn against the pinned piece, or the queen and the rook on the open file. The idea is always the same: the king is in the centre, so open the centre."),
        ]),
        N('Takeaway',
          "Ask on every move where the enemy king is, and follow it.",
          "    1. King in the centre: undermine the centre pawns (c4, ...f6) and open files.",
          "    2. King castles left or right: turn your plan to that side on the next move.",
          "    3. One attacker near your king is not an attack. Count before you worry.",
          "    4. When you are attacked early, ask what the attacker gave up. Often it is castling.",
          "    5. Take back in the way that opens a line to the king.",
          "    6. A piece in front of the king on an open file is pinned: attack it with a pawn.",
          "    7. Make contact, and if the enemy blocks, make a new contact. Look for the fork and the sacrifice before every quiet move."),
    ],
    'ex': [
        M('Undermine the centre', 'The black king is on e8. Hit the pawn d5 with a pawn.', G1A, 'c4', 'c4 attacks d5 and starts to open the centre. The single rook on h8 is not dangerous yet.'),
        M('Find the fork', 'The queen went to b4 and lines are open. Find the knight fork.', '2kr3r/pp3pp1/2p2np1/3pN3/1q1Pn3/4P1P1/P4PBP/R2Q1RK1 w - - 0 18', 'Nxf7', 'Nxf7 attacks the rooks d8 and h8 at the same time.'),
        M('Break in', 'Rook, queen and knight all hit b7. Play the sacrifice.', G1C, 'Rxb7+', 'Rxb7+ Qxb7 Qxb7 is mate, and after ...Kc8 the rook goes on with Rxa7+ and Ra8 mate.'),
        M('Strike in the centre', 'You are Black. White attacks early and has not castled. Hit the pawn e5.', G2A, 'f6', '...f6 opens the centre and the f-file while the white king is still on e1.'),
        M('Open the file', 'You are Black. Take back on f6 in the way that opens the e-file.', G2B, 'exf6', '...exf6 opens the e-file for the rook e8 and attacks the bishop g5.'),
        M('Win the pinned piece', 'You are Black. The bishop e3 is pinned to the king. Attack it with a pawn.', G2C, 'f4', 'The bishop cannot leave the e-file, so ...f4 wins it.'),
    ],
    'quiz': [
        T('You attack in the centre and the enemy castles long. What do you do?', 'Turn the attack to the queenside', ['Continue in the centre as before', 'Attack on the kingside', 'Offer a draw'], 'When the king moves, the plan moves with it.'),
        T('One enemy rook looks at your king on the h-file. What do you do first?', 'Count the attackers: one piece is not an attack yet', ['Move the king at once', 'Give up the plan and only defend', 'Resign'], 'Watch for the second and third attacker, but go on with your plan.'),
        T('The enemy attacks you very early. Which question helps?', 'What did the enemy give up to attack so fast?', ['How many pawns do I have?', 'Which opening is this?', 'Can I copy the move?'], 'Often the king has not castled, and that is your target.'),
        T('Why take back with the e-pawn when the enemy king is on e1?', 'It opens the e-file towards the king', ['It doubles the pawns', 'It saves time on the clock', 'It closes the centre'], 'Choose the recapture that opens a line to the king.'),
        T('A bishop is pinned to its king on the e-file. How do you win it?', 'Attack it with a pawn', ['Trade queens', 'Leave the file', 'Castle long'], 'A pinned piece cannot run away.'),
        T('The enemy blocks your pawn attack. What is next?', 'Make a new point of contact', ['Stop attacking', 'Move the pawns back', 'Trade all pieces'], 'Keep making contact until a line opens.'),
    ],
}

# ================================================================ B14C
C = {
    'id': 'B14C',
    'title': 'Read the Pawn Chain: Where to Play When the Centre Is Locked',
    'sec': 'Rule 2: play where your pawn chain points',
    'pts': [
        lines("Pawns are the roads of the board",
              "- The pawn structure decides which roads are open and which are closed.",
              "- Files, ranks and diagonals open only when pawns move or are traded."),
        lines("A locked centre",
              "- The centre is locked when the centre pawns block each other and cannot move.",
              "- Then there is nothing to do in the centre. Both sides must choose a flank."),
        lines("Follow the arrow of the chain",
              "- A pawn chain is a line of pawns that guard each other on a diagonal. It points like an arrow.",
              "- Play on the side where your chain points: pieces and pawns both go there.",
              "- The reason is space: behind the chain you have more room on that side.",
              "- White pawns on d4 and e5 point to the kingside. Black pawns on e6 and d5 point to the queenside.",
              "- Opening theory and strong grandmasters follow the same arrows, move after move."),
        lines("Hit the pawn in front of your front pawn",
              "- Find your most forward pawn in the chain. Now look at the enemy pawn that stands in front of it.",
              "- Attack that enemy pawn with a pawn from the side.",
              "- White pawn on e5: the target is e6, the tool is f4-f5. Black pawn on d5: the target is d4, the tool is ...c5.",
              "- This is called undermining the chain."),
        lines("With a locked centre you may push the pawns of your own king",
              "- When the centre is locked, enemy pieces cannot come quickly to your king.",
              "- So g4, h4 and g5 are possible even if you castled short.",
              "- This is true only while the centre is locked. If the centre can open, keep those pawns at home."),
        lines("Two ways to attack with the chain d4-e5",
              "- Pawn storm: g4, then h4 and g5.",
              "- Move the knight from f3 to h4 first, then f4-f5. After f5-f6 the king is opened."),
        lines("The King's Indian picture",
              "- Black pawns on d6 and e5 point to the kingside, so Black plays ...f5.",
              "- White pawns on e4 and d5 point to the queenside, so White plays c5.",
              "- Other moves such as ...c6 are not forbidden, but there White has more space, so Black would fight in the enemy's neighbourhood."),
    ],
    'walk': [
        P('The centre is locked. Read the arrows of the two pawn chains.', FR, [
            ('Locked centre', 'd4 e5 d5 e6', [], None, "The pawns d4 and e5 stand against d5 and e6. None of them can move forward. The centre is locked. Pawns are the roads of the board, and here the centre road is closed."),
            ('So choose a flank', 'b5 g5', [], None, "There is nothing to do in the centre, so each side must pick a flank. The pawn chain tells you which one."),
            ("White's arrow", 'd4 e5', [('d4', 'g7', 'out', '')], None, "White's chain goes d4-e5. Follow the line: it points to the kingside. White has more space there, so White's pieces and pawns should work there."),
            ("Black's arrow", 'e6 d5', [('e6', 'b3', 'threat', '')], None, "Black's chain goes e6-d5. It points to the queenside. Black should play there with all pieces."),
            ('The reason is space', 'e5 d5', [], None, "Why? The front pawn takes squares away from the enemy. On that side you have more room and the enemy pieces have less. It is easier to attack where you have more space."),
        ]),
        P('Watch both sides follow their chains, move by move.', FR, [
            ('How d4 became the target', 'd5 d4', [('f5', 'd4', 'threat', ''), ('c6', 'd4', 'threat', '')], None, "Black's front pawn is d5, and the white pawn in front of it is d4. That is the target. Black hit it with ...c5 earlier and traded on d4. Now two knights attack it."),
            ('White guards d4', '', [], 'Nc2', "White guards the pawn d4 with the knight."),
            ('Queenside move', 'd4 b2', [('b6', 'd4', 'threat', ''), ('b6', 'b2', 'threat', '')], 'Qb6', "Black's queen goes to the queenside too. It presses on d4 and b2."),
            ('White castles', '', [], 'O-O', "White makes the king safe."),
            ('Queenside again', '', [], 'Rc8', "The black rook takes the open c-file. Count the black moves: every one of them was on the queenside."),
            ('Kingside', 'g4', [('g2', 'g4', 'out', '')], 'Kh1', "White's turn to follow the arrow. Kh1 prepares play on the kingside: g4 can chase the knight f5, and a rook can come to g1. White can also play g4 at once. Strong players follow the same map."),
        ]),
        P('Find the tool: attack the pawn in front of your most forward pawn.', CH_NH4, [
            ('The front pawn', 'e5', [], None, "White's most forward pawn in the chain is e5."),
            ('The pawn in front of it', 'e6', [('e5', 'e6', 'threat', '')], None, "In front of it stands the black pawn e6. That is the target of the plan."),
            ('The tool', 'f5', [('f2', 'f4', 'out', ''), ('f4', 'f5', 'out', ''), ('f5', 'e6', 'threat', '')], None, "The tool is the f-pawn: f4 and f5 will hit e6. But the knight f3 stands in the way."),
            ('Nh4!', '', [('f2', 'f4', 'out', ''), ('f4', 'f5', 'out', '')], 'Nh4!', "Nh4! The knight goes to the kingside and clears the road for the f-pawn. The plan is f4, f5 and sometimes f6, which breaks the pawns in front of the black king."),
            ('Black plays on the left', '', [], 'b4', "Black follows the other arrow and plays on the queenside."),
            ('More pieces', 'g7', [('g4', 'g7', 'threat', '')], 'Qg4', "The queen joins on the kingside. Pieces and pawns work on the same side: the side where the chain points."),
        ]),
        P('g4 in front of your own king? With a locked centre, yes.', CH_G4, [
            ('Which side?', 'd4 e5', [('d4', 'g7', 'out', '')], None, "The chain c3-d4-e5 points to the kingside. Even if you do not know the exact move yet, you already know the side."),
            ('g4!', 'f5', [('g4', 'f5', 'threat', '')], 'g4!', "g4! attacks the knight f5 and takes more space. The next moves are h4 and g5."),
            ('Is my king open?', 'g1 d4 e5 d5 e6', [], None, "The white king has lost a pawn next to it. Why is that not dangerous? The centre is locked, so the black pieces cannot come over quickly. No one is there to use the open king."),
            ('Only when it is locked', '', [], None, "Remember the condition. This works because the centre is locked. If the centre is open or can open, do not push the pawns of your own king."),
            ('The knight goes', '', [], 'Nh6', "The knight has to move."),
            ('Go on', 'h6', [('g5', 'h6', 'threat', ''), ('h3', 'h4', 'out', '')], 'g5', "g5 chases it again. White wins time with every pawn move on the correct side."),
        ]),
        P("The King's Indian from Black's side: the chain points to the kingside.", KID, [
            ('Locked again', 'd5 e4 d6 e5', [], None, "You are Black. The pawns d6 and e5 stand against d5 and e4. The centre is locked."),
            ('Your arrow', 'd6 e5', [('d6', 'g3', 'out', '')], None, "Your chain goes d6-e5 and points to the white king. So play on the kingside."),
            ('The target', 'e4', [('f7', 'f5', 'out', ''), ('f5', 'e4', 'threat', '')], None, "Your front pawn is e5 and the pawn in front of it is e4. The tool is the f-pawn."),
            ('...f5!', '', [], 'f5!', "...f5! makes contact with e4. The knight on d7 already moved out of the way of the f-pawn."),
            ('White develops', '', [], 'Be3', "White develops."),
            ('More space', '', [], 'f4', "...f4 takes space and pushes the bishop back."),
            ('The bishop goes', '', [], 'Bf2', "The bishop must go."),
            ('The storm', 'g4', [('g5', 'g4', 'out', ''), ('h7', 'h5', 'out', '')], 'g5', "...g5, then ...h5 and ...g4. All black pieces will come to the kingside. A move like ...c6 is not forbidden, but on the queenside White's chain gives White more space. Why fight there?"),
        ]),
        P("The same centre from White's side: the chain points to the queenside.", KID_W, [
            ("White's arrow", 'e4 d5', [('e4', 'b7', 'out', '')], None, "Now you are White. The chain e4-d5 points to the queenside."),
            ('The target', 'd6 c4', [('c4', 'c5', 'out', ''), ('c5', 'd6', 'threat', '')], None, "Your front pawn is d5, the pawn in front of it is d6, and the tool is the c-pawn."),
            ('c5!', '', [], 'c5!', "c5! hits the base of Black's chain and opens the c-file for the rook c1. Black attacks on the right, White breaks through on the left. Each side plays where it has more space."),
        ]),
        N('Takeaway',
          "When the centre is locked, the pawn chain is your map.",
          "    1. Is the centre locked? Then choose a flank.",
          "    2. Look along your own pawn chain. Play on the side where it points, because you have more space there.",
          "    3. Find your front pawn and the enemy pawn in front of it. Attack that pawn with a pawn from the side: f4-f5, ...c5, ...f5, c5.",
          "    4. Clear the road first if a piece stands in front of the pawn, for example Nh4 before f4.",
          "    5. With a locked centre you may push g4 and h4 even in front of your own king. With an open centre you may not."),
    ],
    'ex': [
        TAP('Read the arrow', "White's chain is d4-e5 and the centre is locked. Tap any square on the side where White should play.", FR, KS, 'The chain d4-e5 points to the kingside: files e, f, g and h.'),
        TAP('The pawn in front', "White's most forward pawn is e5. Tap the enemy pawn that White wants to undermine.", CH_NH4, 'e6', 'e6 stands in front of the pawn e5. White attacks it with f4-f5.'),
        M('Clear the road', 'White wants f4 and f5. Move the knight f3 to the kingside, out of the way of the f-pawn.', CH_NH4, 'Nh4', 'Nh4 opens the road for f4-f5 and keeps the knight near the black king.'),
        M('Space on the kingside', 'The centre is locked and the chain points to the kingside. Chase the knight f5 with a pawn.', CH_G4, 'g4', 'g4 wins time and space. With a locked centre the white king is safe enough.'),
        M('Break as Black', 'You are Black. Your chain d6-e5 points to the kingside. Hit the pawn e4.', KID, 'f5', '...f5 attacks the pawn in front of your most forward pawn.'),
        M('Break as White', "White's chain e4-d5 points to the queenside. Hit the pawn d6.", KID_W, 'c5', 'c5 undermines d6 and opens the c-file for the rook.'),
    ],
    'quiz': [
        T('The centre is locked. What must both sides do?', 'Choose a flank', ['Trade queens', 'Push a centre pawn', 'Repeat moves'], 'There is nothing to do in a closed centre.'),
        T('White has pawns on d4 and e5, Black on d5 and e6. Where does White play?', 'On the kingside', ['On the queenside', 'Only in the centre', 'On the a-file'], 'The chain d4-e5 points to the kingside.'),
        T('Why should you play where your chain points?', 'You have more space on that side', ['The pieces look nicer there', 'The enemy king is always there', 'Pawns move faster there'], 'More space makes the attack easier.'),
        T('Your most forward pawn is on e5. Which enemy pawn is the target?', 'The pawn on e6, in front of it', ['The pawn on a7', 'The pawn on h7', 'Any loose pawn'], 'Attack it with f4-f5.'),
        T('When may you push g4 in front of your own castled king?', 'When the centre is locked', ['When the centre is open', 'On every move', 'Never'], 'With a locked centre the enemy pieces cannot reach your king quickly.'),
        T("In the King's Indian Black has pawns on d6 and e5. Which break fits the chain?", '...f5', ['...a5', '...b5', '...h5'], '...f5 hits e4, the pawn in front of the front pawn e5.'),
        T('Why is the pawn structure so important?', 'It decides which files and diagonals are open or closed', ['It decides who moves first', 'It counts double in the endgame', 'It is not important'], 'Pawns are the roads of the board.'),
    ],
}

# ================================================================ B14D
D = {
    'id': 'B14D',
    'title': 'Count the Pieces: Play Where You Have More',
    'sec': 'Rule 3: count the pieces on each half of the board',
    'pts': [
        lines("Split the board in half",
              "- Draw a line between the d-file and the e-file.",
              "- Left half: files a, b, c, d. Right half: files e, f, g, h.",
              "- Count the pieces of both sides on each half. Do not count kings and pawns."),
        lines("Play where you have more pieces",
              "- Think of basketball: with three players against one you should score.",
              "- More attackers than defenders means the attack is easier.",
              "- On the side where the enemy has more pieces, you are the one in danger."),
        lines("Counting can beat the pawn chain",
              "- Sometimes the chain points to one side but your pieces stand on the other side.",
              "- Then trust the pieces: play where you have more of them."),
        lines("Choose the right neighbourhood",
              "- With a locked centre, the game is on the two sides. Pick the side where you do better.",
              "- In the wrong neighbourhood you waste your advantage and can get into trouble."),
        lines("Both sides may be right",
              "- You attack on your side while the enemy attacks on the other side.",
              "- That is normal. Do not run after the enemy's plan if your own attack is faster."),
        lines("Prepare with quiet moves",
              "- A quiet king move such as Kh2 or Kh1 can be part of the attack: it clears the g-file for a rook.",
              "- The quiet move and the pawn move g4 belong to the same plan."),
    ],
    'walk': [
        P('Split the board in half and count.', CNT, [
            ('The chain', 'e4 d5', [('e4', 'b7', 'out', '')], None, "The centre is locked. White's chain e4-d5 points to the queenside. So should White play on the left? Count first."),
            ('Right half', 'e1 e2 f3 f5 e7 e8', [], None, "Right half, files e to h. White has four pieces: the rook e1, the queen e2 and the knights f3 and f5. Black has two: the bishop e7 and the rook e8. Four against two. (Kings and pawns do not count.)"),
            ('Left half', 'a1 c1 c2 a8 b7 c7 d7 a4', [], None, "Left half, files a to d. White has three pieces: the rook a1 and the bishops c1 and c2. Black has five: the rook a8, the knights b7 and a4, the queen c7 and the bishop d7."),
            ('Basketball', 'f5 f3 e2 e1', [('f5', 'g7', 'threat', ''), ('f3', 'g5', 'out', '')], None, "Think of basketball. If you have more players than the other team near the basket, you should score. White has more players on the right, so White plays on the right, even though the chain points to the left."),
        ]),
        P('Four against two: start the attack with g4.', CNT, [
            ('g4!', '', [], 'g4!', "g4! White supports the knight f5 and takes space where White has more pieces."),
            ('Black goes left', '', [], 'Nbc5', "Black plays on the queenside. That is also correct: there Black has five pieces against three."),
            ('A rook joins', 'g1 g7', [('g1', 'g7', 'out', '')], 'Rg1', "The rook goes behind the g-pawn. When the pawn moves on, the rook looks at the black king."),
            ('Black goes on', '', [], 'a5', "Black continues on the left."),
            ('One more', '', [('a1', 'g1', 'out', '')], 'Rg3', "The rook lifts to g3, and the other rook can come to g1 later. Nothing happens in the centre. It is dead. Each side plays in its own neighbourhood."),
        ]),
        P('A quiet move or a pawn move? Both belong to the same plan.', CNT2, [
            ('Count again', 'f3 e1 c2 e7 e8', [('c1', 'h6', 'out', ''), ('c2', 'f5', 'out', '')], None, "The knights f5 have been traded and a white pawn stands on f5. The bishops c1 and c2 stand on the left half, but look where they aim: at the kingside. Count also the pieces that can reach a side in one move."),
            ('Black is far away', 'a5 a8 c8 d7', [], None, "The black knight a5, both rooks and the queen are on the queenside. The black king has few helpers."),
            ('Kh2', 'g1', [('e1', 'g1', 'out', '')], 'Kh2!', "Kh2! It looks quiet, but it clears g1 for the rook. g4 at once is just as good. Both moves play on the kingside."),
            ('Black comes back', '', [], 'Nb7', "The black knight starts to come back from the edge."),
            ('g4', '', [], 'g4', "Now g4."),
            ('Black continues', '', [], 'Nc5', "Black brings the knight to c5."),
            ('g5', 'f6', [('f5', 'f6', 'out', '')], 'g5', "g5 and then f6 or Nh4. The pawns arrive together with the pieces."),
        ]),
        P('The wrong neighbourhood: what happens if White plays on the left?', CNT2, [
            ('a4?', 'a4', [], 'a4?', "a4? is a move on the queenside, where Black has more pieces. White's advantage drops to about half."),
            ('Black is at home here', 'b3 a1', [('b3', 'a1', 'threat', ''), ('b3', 'c1', 'threat', '')], 'Nb3', "The black knight on a5 was badly placed. Now it finds a good square on b3 and attacks the rook a1 and the bishop c1."),
            ('White must trade', '', [], 'Bxb3', "White has to give the bishop that was aiming at the black king."),
            ('Black takes back', '', [], 'cxb3', "White has not lost, but the attack has lost its best piece. Choose the neighbourhood where you do better."),
        ]),
        N('Takeaway',
          "Split the board between the d-file and the e-file and count the pieces of both sides, without kings and pawns.",
          "    1. More of your pieces on the right half: play on the kingside.",
          "    2. More of your pieces on the left half: play on the queenside.",
          "    3. Count also a long-range piece that aims at that side from far away.",
          "    4. If the chain and the count disagree, trust the pieces.",
          "    5. The enemy may attack on the other side at the same time. Keep your own attack going and check for real threats.",
          "    6. Do not open the side where the enemy has more pieces."),
    ],
    'ex': [
        TAP('Count and choose', 'Count the pieces on both halves of the board. Tap any square on the side where White should attack.', CNT, KS, 'On the right half White has four pieces against two. On the left half Black has five against three.'),
        M('Start the attack', 'White has more pieces on the kingside. Push the pawn that supports the knight f5.', CNT, 'g4', 'g4 supports f5 and takes space on the side where White has more pieces.'),
        M('Quiet or active', 'Play a move that belongs to the kingside plan. There are two good answers.', CNT2, 'g4 Kh2', 'g4 takes space, and Kh2 clears g1 for the rook. Both follow the same plan.'),
    ],
    'quiz': [
        T('How do you split the board to count?', 'Between the d-file and the e-file', ['Between ranks 4 and 5', 'Between the a-file and the b-file', 'By light and dark squares'], 'Files a to d are the left half, files e to h are the right half.'),
        T('Which men do you leave out when you count?', 'Kings and pawns', ['Queens and rooks', 'Knights and bishops', 'No one'], 'Count the pieces that can attack and defend.'),
        T('You have four pieces on the kingside and the enemy has two. What does it tell you?', 'Attack on the kingside', ['Attack on the queenside', 'Trade all four pieces', 'Defend the kingside'], 'It is like having more players near the basket.'),
        T('The pawn chain points left, but most of your pieces stand on the right. What do you trust?', 'The pieces: play on the right', ['The chain: play on the left', 'Neither: play in the locked centre', 'The clock'], 'Counting can beat the pawn chain.'),
        T('Why was a4 wrong in the lesson?', 'It opened play where Black had more pieces', ['It lost the queen', 'It was an illegal move', 'It opened the kingside'], 'Do not fight in the wrong neighbourhood.'),
        T('What is the idea of the quiet move Kh2 before g4?', 'It clears g1 for a rook', ['It protects the pawn a2', 'It prepares castling', 'It gives check'], 'A quiet move can be part of the attack.'),
    ],
}

# ================================================================ B14E
E_ = {
    'id': 'B14E',
    'title': 'When the Signs Agree: Chain, Pieces and Open Lines Together',
    'sec': 'Use more than one sign',
    'pts': [
        lines("More signs, clearer plan",
              "- Often two or three signs point to the same side. Then the choice is easy.",
              "- Besides the three main signs, look at long bishops, open or half-open files, and how fast the queen can come."),
        lines("Bring the pieces one by one",
              "- Rook to the half-open file, then the queen, then the other pieces.",
              "- Before a piece leaves, ask what it was guarding. If a pawn or piece would hang, guard it first."),
        lines("Good placement creates tactics",
              "- When your pieces stand on the correct side, tactics appear by themselves.",
              "- Write a short list of candidate moves and compare them. The first good move is not always the best."),
        lines("The strong pawn on e5",
              "- A white pawn on e5 gives space on the kingside.",
              "- It takes the square f6 away from the black knight, the best defender of the king.",
              "- So a pawn on e5 is a sign to attack on the kingside, even without a full chain."),
        lines("Attackers against defenders",
              "- Compare your attackers with the enemy's defenders on that side.",
              "- Three attackers against one defender is a very good sign. Bring one more piece before you strike."),
        lines("How to bring more attackers",
              "- Knight f3 to h2 and g4: it opens the road d1-h5 for the queen and brings the knight closer to the king.",
              "- Rook lift: a rook goes up to the third or fourth rank and slides to the g-file or the h-file."),
        lines("Good chances, not a guarantee",
              "- You can do everything right and still lose a game.",
              "- Over many games, playing where the signs point gives you the better chances."),
    ],
    'walk': [
        P('You are Black. Four signs point to the same side.', CMB, [
            ('Sign: the chain', 'd6 c5', [('d6', 'b4', 'out', '')], None, "Your chain d6-c5 points to the queenside."),
            ('Sign: the bishop', 'g7', [('g7', 'c3', 'out', '')], None, "Your bishop g7 aims through the centre at the queenside, at c3 and b2. Only your own knight on d4 stands in the way, and it can jump away at any time."),
            ('Sign: the file', 'b8 b2', [('b8', 'b2', 'out', '')], None, "The b-file is half-open: you have no pawn on it. A rook on b8 will press on b2. Your queen can come over too, to b6 or a5."),
            ('Sign: the count', 'a8 c8 d8 d4 a1 c3 d2', [], None, "Count the left half of the board: you have four pieces (rook a8, bishop c8, queen d8, knight d4), White has three (rook a1, knight c3, queen d2). On the right half you have two and White has three."),
            ('Decision', 'b2 c3', [], None, "The chain, the bishop, the file and the count all say the same thing: play on the queenside."),
        ]),
        P('Bring the pieces, but guard first what the queen leaves behind.', CMB, [
            ('...Rb8!', 'b2', [('b8', 'b2', 'threat', '')], 'Rb8!', "...Rb8! is the logical first move. The rook takes the half-open file."),
            ('White develops', '', [], 'Rab1', "White guards the pawn b2 with a rook."),
            ('Not yet the queen', 'e7', [('g5', 'e7', 'threat', '')], None, "The queen wants to go to a5 or b6. But stop: the queen guards the pawn e7, and the bishop g5 attacks it. If the queen leaves, e7 hangs."),
            ('...Re8', '', [], 'Re8', "...Re8 guards e7 first. One quiet move, and the queen is free."),
            ('White moves the pawn', 'b3 c3', [], 'b3', "White moves the pawn out of the attack. But the pawn on b2 was a guard of the knight c3. That guard is gone now."),
            ('...Qa5', 'c3', [('a5', 'c3', 'threat', ''), ('g7', 'd4', 'out', '')], 'Qa5', "Now ...Qa5. The rook, the queen, the knight and the bishop all look at the queenside, most of all at the knight c3."),
        ]),
        P('White made a mistake with Rfe1. Compare your candidate moves.', CMB_T, [
            ('Something is there', 'c3 e2 d2', [('a5', 'c3', 'threat', '')], None, "The pieces are on the correct side, so look for a tactic. If you want, stop here and search for it yourself."),
            ('Candidate ...Ne6', 'g5 c3', [('d4', 'e6', 'out', ''), ('g7', 'c3', 'threat', '')], None, "...Ne6 attacks the bishop g5 and opens the bishop g7 against c3. It looks good, but White answers Nd5 and escapes."),
            ('Candidate ...Nxb3', 'b3', [('d4', 'b3', 'out', '')], None, "...Nxb3 takes a pawn, hits the queen and opens the bishop against c3. That is strong."),
            ('Candidate ...Nxe2+', 'e2', [('d4', 'e2', 'out', '')], None, "...Nxe2+ at once wins nothing special: the knight c3 takes back and guards itself against the queen."),
            ('The best', '', [], 'Qxc3!', "...Qxc3! The queen takes the knight. It looks like a queen sacrifice."),
            ('White takes', '', [], 'Qxc3', "White takes the queen."),
            ('Check first', 'g1 c3', [('e2', 'c3', 'threat', ''), ('e2', 'g1', 'threat', '')], 'Nxe2+', "...Nxe2+ takes the bishop with check and also attacks the queen c3."),
            ('White takes', '', [], 'Rxe2', "White takes the knight."),
            ('The queen comes back', '', [], 'Bxc3', "...Bxc3 takes the queen back. Count: Black has won a knight and a bishop for one knight. It all began with the chain and the count: play on the queenside."),
        ]),
        P('The strong pawn on e5: space for you, no f6 for the enemy knight.', E5, [
            ('The pawn e5', 'e5 f6', [('e5', 'f6', 'threat', '')], None, "The pawn e5 gives White space on the kingside. It also controls f6, the best square for a black knight that wants to defend the king."),
            ('Count', 'e1 e3 f3 e7 e8', [], None, "On the right half White has the rook e1, the bishop e3 and the knight f3, and the queen d1 can come in one move. Black has only the bishop e7 and the rook e8. Both black knights are far away on a5 and b6."),
            ('Nh2!', 'g4 h5', [('d1', 'h5', 'out', ''), ('h2', 'g4', 'out', '')], 'Nh2!', "Nh2! It looks like a step back, but it does two things: it opens the road d1-h5 for the queen, and the knight will go to g4, closer to the king."),
            ('Black defends', '', [], 'Bf8', "Black brings the bishop back to defend."),
            ('The queen arrives', 'h6', [('h5', 'h6', 'threat', ''), ('e3', 'h6', 'threat', '')], 'Qh5', "Qh5. The queen and the bishop e3 look at h6, and Ng4 comes next. More attackers than defenders: the attack plays itself."),
            ('And a rook lift', 'e1', [('e1', 'e3', 'out', '')], None, "Later a rook can join by a rook lift: up to the third rank and then across to g3 or h3. (First the bishop e3 has to move.)"),
        ]),
        P('A real game: Fischer - Myagmarsuren, 1967. Pawn e5, rook lift, mate.', FISCHER, [
            ('The signs', 'e5 h5 g5 h3', [], None, "White is Bobby Fischer. The pawn e5 gives space, and the queen h5, the bishops g5 and h3 are near the king. The black rooks, the knights and the bishop are all on the queenside."),
            ('Bf6!', 'g7', [('f6', 'g7', 'threat', '')], 'Bf6!', "Bf6! The bishop uses the square that the pawn e5 guards. Taking it with ...gxf6 opens the king."),
            ('Black defends', '', [], 'Qe8', "The queen comes back to defend."),
            ('One more attacker', '', [], 'Ne4', "The knight joins."),
            ('Black closes h7', '', [], 'g6', "Black stops the attack on h7."),
            ('Dark squares', '', [('g5', 'h6', 'out', '')], 'Qg5', "The queen aims at h6, next to the king."),
            ('A trade', '', [], 'Nxe4', "Black trades the knights."),
            ('The rook takes back', 'e4', [('e4', 'h4', 'out', '')], 'Rxe4', "The rook takes back. Look where it stands: on the fourth rank, ready to slide."),
            ('Black attacks', '', [], 'c4', "Black attacks on the queenside."),
            ('Open the h-file', '', [], 'h5', "White opens the h-file."),
            ('Black takes', '', [], 'cxd3', "Black takes a pawn far away from the king."),
            ('The rook lift', 'h4 h7', [('h4', 'h7', 'threat', '')], 'Rh4', "Rh4: this is the rook lift. The rook went up the e-file and slid to the h-file."),
            ('Black defends', 'a7 f7', [], 'Ra7', "Black tries to help along the seventh rank."),
            ('A quiet move', 'e4', [('g2', 'e4', 'out', '')], 'Bg2!', "Bg2! A quiet move in the middle of the attack. The bishop will be needed on e4."),
            ('Black goes on', '', [], 'dxc2', "Black is about to promote a pawn. It is too late."),
            ('The queen enters', '', [], 'Qh6', "Qh6 with the threat Qg7 mate."),
            ('The last defender', '', [], 'Qf8', "The queen guards g7."),
            ('The sacrifice', '', [], 'Qxh7+!', "Qxh7+! White gives the queen."),
            ('Forced', '', [], 'Kxh7', "Black must take."),
            ('Two lines open', '', [], 'hxg6+', "The rook h4 gives check, because the pawn left the h-file."),
            ('The king comes out', '', [], 'Kxg6', "If the king goes to g8 instead, Rh8 is mate."),
            ('Mate', '', [], 'Be4#!', "Be4 is mate. The quiet move Bg2 made it possible. In the game Black resigned after Qxh7+."),
        ]),
        N('Takeaway',
          "Collect the signs before you decide. The more signs agree, the clearer the plan.",
          "    1. Pawn chain: where does it point?",
          "    2. Count: where do I have more pieces?",
          "    3. Long bishop, half-open file, queen that can come over: which side do they serve?",
          "    4. A white pawn on e5 (or a black pawn on e4) takes the best defending square f6 (f3) from the knight: attack the king.",
          "    5. Before a piece leaves, guard what it was guarding.",
          "    6. Bring more attackers: Nh2-g4, the queen to h5, a rook lift to the third or fourth rank.",
          "    7. When all pieces stand well, stop and compare candidate moves. A tactic is often there.",
          "    8. You can still lose sometimes. The signs give you better chances, not a guarantee."),
    ],
    'ex': [
        M('The first piece', 'You are Black and you play on the queenside. Put the rook on the half-open file.', CMB, 'Rb8', '...Rb8 presses on b2 and brings the rook to the side where all the signs point.'),
        M('Guard first', 'You are Black. The queen wants to go to a5, but e7 would hang. Guard it with the rook.', '1rbq1rk1/p3ppbp/3p2p1/2p3B1/3nP3/2N5/PPPQBPPP/1R3RK1 b - - 2 14', 'Re8', '...Re8 guards e7, and then the queen is free to go to a5.'),
        M('The tactic', 'You are Black. All your pieces look at the queenside. Find the best capture.', CMB_T, 'Qxc3', '...Qxc3 Qxc3 Nxe2+ and ...Bxc3 wins a piece.'),
        M('Open the road', 'White wants the queen on h5 and the knight on g4. Play the knight move.', E5, 'Nh2', 'Nh2 opens the diagonal d1-h5 and prepares Ng4.'),
        M('Fischer\'s move', 'Use the square that the pawn e5 guards. Move the bishop next to the king.', FISCHER, 'Bf6 Ne4', 'Bf6 attacks g7. Taking the bishop with the g-pawn opens the king.'),
    ],
    'quiz': [
        T('Two or three signs point to the same side. What does it mean?', 'The plan is clear: play on that side', ['It is a trap', 'Play on the other side', 'Trade queens'], 'The more signs agree, the easier the decision.'),
        T('Your queen wants to join the attack but it guards a pawn. What do you do?', 'Guard the pawn with another piece first', ['Leave and lose the pawn', 'Never move the queen', 'Push the pawn'], 'One quiet move, and the queen is free.'),
        T('What does a white pawn on e5 do against a castled black king?', 'It gives space and takes f6 from the black knight', ['It blocks the white queen', 'It guards h7', 'It stops castling'], 'The knight on f6 is usually the best defender.'),
        T('What is the idea of Nh2 with a queen on d1?', 'Open the road for the queen and bring the knight to g4', ['Protect the king', 'Attack the pawn f3', 'Prepare long castling'], 'One move helps two pieces.'),
        T('What is a rook lift?', 'A rook goes up to the third or fourth rank and slides across to the king', ['A rook takes a pawn', 'Castling', 'Two rooks on one file'], 'It brings a rook into the attack without an open file.'),
        T('You played on the correct side and lost. What is the lesson?', 'The signs give better chances, not a guarantee, so go on using them', ['The signs are wrong', 'Always play on the other side', 'Stop attacking for ever'], 'Over many games you will do better.'),
    ],
}

# ================================================================ B14F
F_ = {
    'id': 'B14F',
    'title': 'Attack or Defend? Count Before You Attack',
    'sec': 'When the right plan is to defend',
    'pts': [
        lines("Opposite castling does not always mean attack",
              "- First count your attackers and the enemy's defenders on the side of the enemy king.",
              "- If you have two attackers against four defenders, the attack will not work, even if you use everything you have.",
              "- Count also how many pieces are coming at your own king."),
        lines("Switch from attack to defence",
              "- Bring the queen from the side of the attack to the side of your own king.",
              "- Keep bringing pieces back. There is nothing wrong with defending.",
              "- Offer a queen trade: without queens most attacks end."),
        lines("Say it honestly: I am worse here",
              "- Accept that the position is worse and find the best defensive move.",
              "- A stubborn defence gives the enemy the chance to make a mistake. One move can change the whole game."),
        lines("A new attacker arrives: remove it",
              "- When a new enemy piece comes near your king, take it if you can.",
              "- Fewer attackers means a weaker attack."),
        lines("Hit or block the enemy queen",
              "- Put a piece in the way of the queen, best of all with an attack on the queen or another piece.",
              "- A defending move that also attacks wins time."),
        lines("Do not go to the wrong square",
              "- When a lone rook gives check, it cannot mate alone. The danger is the queen that joins.",
              "- Check every king square: can the queen come in with check there?"),
        lines("Trade into Room 3 when you are ahead",
              "- After the defence worked and you have won material, trade the queens. Trade rooks too if you can take back.",
              "- Give your rook only if you collect a rook back and stay a piece ahead. A fork that wins more is even better, so look for it first.",
              "- Then you are in Room 3: activate the king, collect pawns, make a passed pawn and promote it."),
        lines("Practise until it feels natural",
              "- You learned forks, pins and skewers by seeing them many times. These signs are learned in the same way.",
              "- Go over the positions again and again."),
    ],
    'walk': [
        P('You are Black. White castled long. Should you attack the white king?', DEF, [
            ('The first thought', 'c1 a5', [('a5', 'a3', 'threat', '')], None, "The kings are on opposite sides. The first thought is: attack with everything! But count first."),
            ('Your attackers', 'a5 c6', [], None, "On the queenside only two of your pieces are really active: the queen a5 and the knight c6. The rook a8 and the bishop c8 have not moved yet."),
            ("White's defenders", 'd1 d2 d3 c3 c4', [], None, "White has five pieces there: the rook d1, the bishop d2, the queen d3, the knight c3 and the bishop c4. Two against five. The attack cannot work."),
            ('Your own king', 'h8 h7', [('d3', 'h7', 'threat', ''), ('g2', 'g4', 'threat', '')], None, "Now look at your own king. The queen d3 looks at h7, and g4 will come with a pawn storm. You are the one in danger."),
            ('...Qf5!', '', [], 'Qf5!', "...Qf5! Forget the attack. The queen moves from the queenside to the kingside. It blocks the line d3-h7 and offers a queen trade."),
            ('White attacks', '', [], 'g4', "White attacks the queen and the knight with a pawn."),
            ('Trade queens', '', [], 'Qxd3', "Black trades queens at once."),
            ('White takes back', '', [], 'Bxd3', "White takes back."),
            ('Still fighting', '', [], 'Nf6', "The knight steps back to a safe square near the king. White is still a little better, but the big attack is over. Sometimes the best plan is a good defence."),
        ]),
        P('What happens if Black attacks anyway or waits?', DEF, [
            ('...Bd7?', '', [], 'Bd7?', "Black plays a normal developing move and wants to bring a rook to the queenside."),
            ('g4!', 'h5', [('g4', 'h5', 'threat', '')], 'g4!', "g4! White is much faster. The pawn attacks the knight h5, and if the knight leaves, more white pieces come in. White is winning. Two attackers against five defenders was not enough, and nobody was at home."),
        ]),
        P('A new attacker comes near your king: take it.', TAKE, [
            ('The new attacker', 'e4 f3', [('e4', 'f6', 'threat', '')], None, "You are Black. The white knight has just come to e4. It wants to take on f6, next to your king, and White's queen f3 is ready behind it."),
            ('Do not wait', 'f5 e4', [('f5', 'e4', 'out', '')], None, "You do not need to calculate everything. One new attacker is coming to your king. Can you remove it? Yes."),
            ('...Bxe4!', '', [], 'Bxe4!', "...Bxe4! The attacker is gone."),
            ('White takes back', '', [], 'Bxe4', "White takes back."),
            ('Hit back', 'f3', [('h4', 'f3', 'threat', '')], 'Nxh4', "Now Black can even take the pawn h4 and attack the queen. In one move the defender has become the better side. That is why you defend with patience."),
        ]),
        P('Block and hit the queen with a knight.', BLOCK, [
            ('The danger', 'h7', [('h5', 'h7', 'threat', ''), ('g5', 'h7', 'threat', '')], None, "You are Black. The queen h5 and the knight g5 both look at h7, right next to your king."),
            ('...Nf4!', 'h5 d3', [('f4', 'h5', 'threat', ''), ('f4', 'd3', 'threat', '')], 'Nf4!', "...Nf4! The knight attacks the queen h5 and the bishop d3 at the same time. A defending move that attacks wins time."),
            ('The queen moves', '', [], 'Qh4', "The queen has to move."),
            ('Remove an attacker', '', [], 'Nxd3+', "...Nxd3+ removes the bishop that was helping the attack, and it is check. The attack is much weaker now. If you miss such a move the first time, look for it again on the next move."),
        ]),
        P('A lone rook gives check. Choose the correct square.', SQUARE, [
            ('Only one rook', 'e8 g8', [('e8', 'g8', 'check', '')], None, "You are Black and a knight ahead. The rook gives check. Do not panic: a rook alone cannot mate you. The question is: where can the queen h5 join?"),
            ('The wrong square', 'h7 h6', [('g8', 'h7', 'out', ''), ('e8', 'e7', 'threat', ''), ('h5', 'h6', 'threat', '')], None, "If the king goes to h7, Re7+ drives the king to h8 and Qxh6 is mate. One wrong square loses the game."),
            ('...Kg7!', '', [], 'Kg7!', "...Kg7! From here the king can go on to f8."),
            ('Another check', '', [], 'Re7+', "The rook checks again."),
            ('The king runs', '', [], 'Kf8', "The king attacks the rook."),
            ('The queen joins', '', [], 'Qxh6+', "White takes a pawn with check, but the king is ready."),
            ('Take the rook', '', [], 'Kxe7', "The king takes the rook. The attack is over and Black is winning."),
        ]),
        P('You are a piece ahead: trade queens and walk into Room 3.', TRADE, [
            ('Count material', 'f6', [], None, "You are Black. The attack is over and you have an extra knight. What is the simplest way to win?"),
            ('...Qxf3!', '', [], 'Qxf3!', "...Qxf3! Trade the queens. Without queens White cannot attack your king any more."),
            ('White takes back', '', [], 'gxf3', "White takes back with the pawn, and the white pawns are broken as well."),
            ('More trades', 'd8 d1', [('a8', 'd8', 'out', ''), ('d8', 'd1', 'out', '')], 'Rad8', "Now offer the rooks too. If you trade a rook, first make sure that you can collect the rook back and stay a knight ahead. And before you trade, look once for something better, such as a knight fork."),
            ('Welcome to Room 3', 'g8 f7', [('g8', 'f8', 'out', ''), ('f8', 'e7', 'out', '')], None, "This is the way from Room 2 to Room 3. Now the job changes: bring the king to the centre, collect the weak pawns, make a passed pawn and promote it. With an extra knight the rest is easy."),
        ]),
        N('Takeaway',
          "Before you attack, count. Before you panic, count too.",
          "    1. Count your attackers and the enemy's defenders next to the enemy king. Two against four is not an attack.",
          "    2. If the enemy is faster, bring the queen and other pieces back to your king.",
          "    3. Offer a queen trade when you are under attack.",
          "    4. Take every new attacker that comes near your king, if you can.",
          "    5. Block or hit the enemy queen, best with a move that also attacks something.",
          "    6. When a rook checks, choose the king square where the queen cannot join.",
          "    7. After you have won material, trade queens and go to Room 3: king to the centre, collect pawns, passed pawn, promotion."),
    ],
    'ex': [
        M('Bring the queen home', 'You are Black. Two attackers against five defenders: do not attack. Move the queen to the kingside, between the white queen and h7.', DEF, 'Qf5', '...Qf5 blocks the line to h7 and offers a queen trade.'),
        M('Remove the attacker', 'You are Black. The knight has just come to e4. Take it with the bishop.', TAKE, 'Bxe4', '...Bxe4 removes the new attacker, and then ...Nxh4 hits the queen.'),
        M('Hit the queen', 'You are Black. Queen and knight look at h7. Find the knight move that attacks the queen and the bishop d3.', BLOCK, 'Nf4', '...Nf4 attacks two pieces and slows the attack down.'),
        M('The correct square', 'You are Black and in check. Choose the safe square for the king.', SQUARE, 'Kg7', 'After ...Kh7 Re7+ Kh8 Qxh6 is mate. After ...Kg7 the king escapes to f8.'),
        M('Into Room 3', 'You are Black and a knight ahead. Make the trade that ends every attack.', TRADE, 'Qxf3', 'Without queens the extra knight wins easily.'),
    ],
    'quiz': [
        T('The kings are on opposite sides. You have two attackers, the enemy has four defenders. What do you do?', 'Bring pieces back and defend', ['Attack with everything', 'Sacrifice the queen', 'Push the pawns in front of your king'], 'Count before you attack.'),
        T('Why offer a queen trade when you are under attack?', 'Without queens most attacks end', ['Queens are worth nothing', 'It gives check', 'It opens your king'], 'The queen is the strongest attacker.'),
        T('A new enemy piece arrives next to your king. What is the first idea?', 'Take it, if you can', ['Ignore it', 'Attack on the other side', 'Move a pawn far away'], 'Fewer attackers means a weaker attack.'),
        T('A lone rook gives check. What do you check before you move the king?', 'Whether the queen can join on that square', ['Whether the king is in the centre', 'How many pawns you have', 'Nothing'], 'One rook cannot mate alone, but a rook and a queen can.'),
        T('You defended well and won a piece. What next?', 'Trade queens and play the endgame', ['Start a wild attack', 'Trade all pawns', 'Give the piece back'], 'You move from Room 2 to Room 3.'),
        T('What is the best kind of defending move?', 'One that also attacks something', ['One that blocks your own king', 'One that waits', 'One that loses a pawn'], 'It wins time.'),
    ],
}

# ================================================================ B14G
X2 = '2kr3r/pp1n1ppp/2pbpn2/q4b2/2BP4/P1N2N2/1PPBQPPP/R4RK1 w - - 1 11'
X3 = 'r2qk2r/1pp2pp1/2nbpn2/p2p3p/3P2b1/2P2NP1/PPQNPPBP/R1B2RK1 w kq - 0 9'
X1 = 'r1bq1rk1/1p2bppp/p2ppn2/8/3BP1P1/2N2P2/PPPQ3P/2KR1B1R b - - 0 11'
X4 = 'r1b2rk1/ppqn1ppp/4p3/2bpP3/3B1P1P/P1N5/1PPQ2P1/R3KB1R b KQ - 0 12'
X5 = 'r2qr1k1/p2bbp1p/1n2p1p1/1p1pPn2/2pP4/2P2N1P/PPBBQPPN/R4RK1 w - - 0 16'
X6 = 'r1bq1rk1/1ppn1pbp/3p2p1/p2Pp2n/2P1P3/2N1BP2/PP1QN1PP/3RKB1R b K - 1 10'
X7 = 'r1r1n1k1/1n1qbppp/p2p4/1p1PpP2/2p5/2P4P/PPB2PPN/R1BQR1K1 w - - 3 19'
X9 = 'r2q1rk1/1b1nbpp1/2n1p2p/p1ppP3/1p3B1P/PN1P1NP1/1PP2PB1/R2QR1K1 w - - 0 14'
X10 = '3rnr1k/pppbppbp/1n4pB/q6P/3N2P1/P1NB1P2/1PPQ4/1K1R2R1 b - - 0 16'
G_ = {
    'id': 'B14G',
    'title': 'Ten Positions: Where Would You Play?',
    'sec': 'Test yourself: left, right or centre?',
    'pts': [
        lines("How to use the ten positions",
              "- Look at the board and stop. Choose the side first: left, right, centre, or defend.",
              "- Then think of your next move or plan. Take as long as you need.",
              "- Only then press Next step and compare."),
        lines("The order of the questions",
              "- 1. Where is the enemy king?",
              "- 2. Is the centre locked, and where does my pawn chain point?",
              "- 3. Where do I have more pieces?",
              "- 4. Is my own king in more danger? Then defend first.",
              "- 5. Is there a tactic right now?"),
        lines("Come back to these positions",
              "- One reading is not enough. Repeat the positions until you see the side at once.",
              "- Later do the same in your own games: after the opening, stop once and ask the five questions."),
    ],
    'walk': [
        P('Position 1. You are Black. Left, right or centre?', X1, [
            ('Think first', '', [], None, "Stop and choose the side before you press Next step."),
            ('The sign', 'c1 g8', [], None, "The kings are on opposite sides: White on c1, you on g8. White has already pushed g4."),
            ('The side: left', 'b5 b4', [('b5', 'b4', 'threat', ''), ('b4', 'c3', 'threat', '')], 'b5!', "Queenside. ...b5! starts your own attack: ...b4 will hit the knight c3 in front of the king. It is a race, so do not only defend."),
        ]),
        P('Position 2. You are White. Left, right or centre?', X2, [
            ('Think first', '', [], None, "Stop and choose the side."),
            ('The sign', 'c8 a5', [('d2', 'a5', 'threat', '')], None, "The black king is on c8, so look at the queenside. The black queen is there too, and only the knight c3 stands between it and your bishop d2."),
            ('The side: left', 'a5 d6 a7', [('b5', 'd6', 'threat', ''), ('b5', 'a7', 'threat', ''), ('d2', 'a5', 'threat', '')], 'Nb5!', "Queenside. Nb5! opens the bishop d2 against the queen a5 and attacks d6 and a7 at the same time. Playing on the side of the king makes such tactics possible."),
        ]),
        P('Position 3. You are White. Left, right or centre?', X3, [
            ('Think first', '', [], None, "Stop and choose the side."),
            ('The sign', 'g1 e8', [], None, "You have castled. The black king is still on e8."),
            ('The centre', 'e4', [('e4', 'd5', 'threat', ''), ('e4', 'e5', 'out', '')], 'e4!', "Centre. e4! opens lines towards the king, and e5 would fork the bishop d6 and the knight f6."),
        ]),
        P('Position 4. You are Black. Left, right or centre?', X4, [
            ('Think first', '', [], None, "Stop and choose the side."),
            ('The sign', 'e1 h4', [], None, "White started an attack with h4, but the white king is still on e1. What did White give up? Castling."),
            ('The centre', 'e5', [('f6', 'e5', 'threat', '')], 'f6!', "Centre. ...f6! removes the pawns that protect the king."),
        ]),
        P('Position 5. You are White. Left, right or centre?', X5, [
            ('Think first', '', [], None, "Stop and choose the side."),
            ('The sign', 'c3 d4 e5', [('d4', 'g7', 'out', '')], None, "The centre is locked and your chain c3-d4-e5 points to the kingside."),
            ('The side: right', 'f5', [('g4', 'f5', 'threat', '')], 'g4!', "Kingside. g4! chases the knight f5. Your king is safe enough because the centre is locked."),
        ]),
        P('Position 6. You are Black. Left, right or centre?', X6, [
            ('Think first', '', [], None, "Stop and choose the side."),
            ('The sign', 'd6 e5', [('d6', 'g3', 'out', '')], None, "The centre is locked. Your chain d6-e5 points to the kingside."),
            ('The side: right', 'e4', [('f5', 'e4', 'threat', '')], 'f5!', "Kingside. ...f5! hits e4, the pawn in front of your most forward pawn."),
        ]),
        P('Position 7. You are White. Left, right or centre?', X7, [
            ('Think first', '', [], None, "Stop and choose the side."),
            ('The sign', 'b7 a8 c8 d7', [('c1', 'h6', 'out', ''), ('d1', 'h5', 'out', '')], None, "Count. The black rooks, the queen and a knight stand on the left half. Your knight is already on the kingside, and your queen and the bishop c1 can join it in one move."),
            ('The side: right', 'g4 f5', [('g4', 'g5', 'out', '')], 'g4!', "Kingside. g4! supports the pawn f5 and prepares g5. On the queenside Black has more pieces, so do not open lines there."),
        ]),
        P('Position 8. You are White. Left, right or centre?', KID_W, [
            ('Think first', '', [], None, "Stop and choose the side."),
            ('The signs', 'd5 c1', [('e4', 'b7', 'out', '')], None, "Black attacks on the kingside, and that is where the black chain points. Your chain e4-d5 points to the queenside, and your rook already stands on c1."),
            ('The side: left', 'd6', [('c5', 'd6', 'threat', '')], 'c5!', "Queenside. c5! hits d6, the pawn in front of your front pawn. Two signs agree."),
        ]),
        P('Position 9. You are White. Left, right or centre?', X9, [
            ('Think first', '', [], None, "Stop and choose the side."),
            ('The signs', 'e5 f6', [('e5', 'f6', 'threat', '')], None, "The pawn e5 gives you space on the kingside and takes f6 from the black knight."),
            ('The side: right', 'g4', [('d1', 'h5', 'out', ''), ('h2', 'g4', 'out', '')], 'Nh2!', "Kingside. Nh2! opens the road for the queen, and the knight goes to g4."),
        ]),
        P('Position 10. You are Black. Be careful: attack or defend?', X10, [
            ('Think first', '', [], None, "Stop, count, and then decide."),
            ('Count', 'a5 b6 c3 d1 d2 d3 d4', [], None, "White castled long, so an attack looks natural. But your queen a5 and knight b6 meet five white pieces: the knights c3 and d4, the bishop d3, the queen d2 and the rook d1."),
            ('Your own king', 'h8 h6', [('h6', 'g7', 'threat', ''), ('h5', 'g6', 'threat', '')], None, "And your king is in danger: the bishop h6 and the pawn h5 are already there."),
            ('Defend', 'e5 g7', [('e5', 'g7', 'out', '')], 'Qe5!', "Defend. ...Qe5! brings the queen from the attack to the defence of g7, and it also hits the knight d4. You are worse, but you found the best kind of move: nothing wrong with a good defence."),
        ]),
        N('Takeaway',
          "After the opening, stop once and ask five questions.",
          "    1. Where is the enemy king? Opposite sides: pawn storm. In the centre: open the centre.",
          "    2. Is the centre locked? Play where your pawn chain points, and hit the pawn in front of your front pawn.",
          "    3. Where do I have more pieces? Play there.",
          "    4. Is my own king in more danger? Bring pieces back and defend first.",
          "    5. Is there a check, a capture or a threat that wins at once? Always look before you play the plan.",
          "These are guides, not laws. Use them in every game and repeat the ten positions until the side is clear at first sight."),
    ],
    'ex': [
        M('Position 1', 'You are Black. Play the pawn move that starts your attack on the queenside.', X1, 'b5', 'The white king is on c1, so ...b5 and ...b4 come.'),
        M('Position 2', 'You are White. Play the knight move that hits on the side of the black king.', X2, 'Nb5', 'Nb5 opens the bishop d2 against the queen and attacks d6 and a7.'),
        M('Position 3', 'You are White. Open the centre against the king on e8.', X3, 'e4', 'e4 opens lines and threatens e5.'),
        M('Position 4', 'You are Black. Strike in the centre against the king on e1.', X4, 'f6', '...f6 removes the pawns in front of the king.'),
        M('Position 5', 'You are White. Follow your chain and chase the knight f5.', X5, 'g4', 'The centre is locked, so g4 is safe and strong.'),
        M('Position 6', 'You are Black. Follow your chain and hit e4.', X6, 'f5', '...f5 is the typical break.'),
        M('Position 7', 'You are White. Support f5 with a pawn.', X7, 'g4', 'g4 starts the attack where Black has few defenders.'),
        M('Position 8', 'You are White. Break on the queenside.', KID_W, 'c5', 'c5 hits d6 and opens the c-file.'),
        M('Position 9', 'You are White. Open the road for the queen with a knight move.', X9, 'Nh2', 'The queen goes to h5 or g4, the knight to g4.'),
        M('Position 10', 'You are Black. Bring the queen from the attack to the defence.', X10, 'Qe5', '...Qe5 guards g7 and hits the knight d4.'),
    ],
    'quiz': [
        T('Which question comes first when the opening is over?', 'Where is the enemy king?', ['How much time do I have?', 'Which pawn can promote?', 'Can I repeat moves?'], 'The king is the first sign.'),
        T('The centre is locked. What do you read next?', 'The direction of your pawn chain', ['The colour of the bishops', 'The number of moves', 'The name of the opening'], 'Play where the chain points.'),
        T('Your king is in more danger than the enemy king. What do you do?', 'Bring pieces back and defend first', ['Attack faster in every case', 'Give up a rook', 'Castle again'], 'Count before you decide.'),
        T('You have found the correct side. What do you check before you play the plan?', 'Whether a check, capture or threat wins at once', ['Whether the move looks nice', 'Whether the enemy is tired', 'Nothing more'], 'Tactics come before the plan.'),
        T('How do these ideas become easy?', 'By repeating the positions and using them in every game', ['By reading them once', 'By learning openings only', 'By playing without thinking'], 'Forks and pins became easy in the same way.'),
    ],
}

LESSONS = [A, B, C, D, E_, F_, G_]
