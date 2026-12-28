"""M08 Fork. Concept points, board slides on real and built middlegame positions, a trick, practice tasks, quiz.
Real positions come from the Lichess puzzle database (CC0); they are never dressed with extra pieces."""
from tactics_common import P, S, after, pieces_on_colour, loose_pieces, knight_landing_labels, knight_reach, check_squares, targets_from

# ---- real positions (Lichess puzzle database, CC0) ----
R_ROYAL = 'r4rk1/1p3pp1/p1pp2qp/2bNp3/3nP3/P2P2P1/1PP2P1N/R2Q1BK1 w - - 0 15'          # Nd5-e7+ king + queen
R_FAMILY = 'r2qk1nr/pppb1ppp/4p3/3P4/1QpnP3/2N2N2/PP3PPP/R1B1KB1R b KQkq - 0 8'          # ...Nd4-c2+ king + rook + queen
R_THREE = 'r3kb1r/pp1bpppp/2npNn2/1q6/4P3/4B3/PPP2PPP/RN1Q1RK1 w kq - 0 9'                # Ne6-c7+ king + rook + queen
R_BKNIGHT = 'r2q1rk1/ppp1bpp1/3p3p/4p3/1P3n2/P2P2QP/BBPN1PP1/R4RK1 b - - 2 18'            # ...Nf4-e2+ king + queen
R_QUEEN = 'r1b1k2r/ppp2pp1/4pq1p/3P4/1b2P3/2NQ1N2/PP3PPP/R3K2R w KQkq - 2 12'             # Qd3-b5+ king + bishop
R_BISHOP = '5rk1/ppp3pp/2n5/3n4/3P1p2/2P2N1B/Pr3P2/R4RK1 w - - 0 20'                       # Bh3-e6+ king + knight
R_ROOK = '8/pp3pk1/4p1p1/4Pn1p/4NP2/2Pr1NP1/PP2B3/2K5 b - - 4 28'                         # ...Rd3-e3 bishop + knight
R_QUIET1 = '3q3r/1b4k1/4p1p1/pp1pNpP1/2pPnP2/P1P1P2B/1P2Q3/2K4R b - - 10 31'              # ...Ne4-g3 queen + rook
R_QUIET2 = 'r3r1k1/pp1b1ppp/5q2/4n3/1Q1N4/2P1N3/PP3PPP/R3R1K1 b - - 8 20'                 # ...Ne5-d3 queen + rook
R_QUIET3 = '6k1/pp3pbp/5np1/4N1N1/8/7P/Pr1r1PP1/R4RK1 w - - 0 23'                         # Ne5-c4 rook + rook
R_DRAG1 = '6r1/1ppn1p2/p3k2p/5p1N/2P1pP2/PP4P1/7P/2KR4 w - - 1 26'                        # Rxd7! Kxd7 Nf6+ king + rook
R_DRAG2 = 'r1b2rk1/p2q2p1/1p1pp2p/8/8/PPN5/1P4PP/R2Q1RK1 w - - 0 17'                      # Rxf8+! Kxf8 Qf3+ king + rook
# tasks
T_KN1 = '5k2/ppq3pp/8/3p4/1PpNb1pP/2PnP1P1/P7/R4NKR w - - 3 27'                           # Nd4-e6+ king + queen
T_KN2 = '3r4/p5k1/1p3pp1/6Np/3PPP1n/3K4/P7/1R6 w - - 0 30'                                # Ng5-e6+ king + rook
T_KN3 = 'r4rk1/3R1pp1/7p/p7/2pP3B/2n2N2/5PPP/2R3K1 b - - 1 22'                            # ...Nc3-e2+ king + rook
T_KN4 = '2r3k1/3n2p1/2NPp2p/p2p4/1p4P1/1P3B1P/1P5K/8 w - - 1 36'                         # Nc6-e7+ king + rook
T_KN5 = '2r3k1/5ppp/2b5/4pN2/4p3/R3P3/5PPP/6K1 w - - 0 30'                               # Nf5-e7+ king + rook
T_KN6 = '1r3rk1/Q1p2p2/6qp/5N1b/4n3/6P1/PP4PK/R4R2 w - - 3 27'                           # Nf5-e7+ king + queen
T_KN7 = '8/1rp2k2/4Npp1/3P3p/7P/6P1/5K2/8 w - - 3 48'                                    # Ne6-d8+ king + rook
T_Q1 = '7k/p5p1/2p2p1p/2b5/8/PQP3rP/1P1q1PP1/5RK1 w - - 0 28'                             # Qb3-b8+ king + rook
T_Q2 = '2k5/p1p5/1p4r1/3q1p2/3P1Rn1/2P2NP1/1P2Q3/6K1 w - - 6 30'                         # Qe2-e8+ king + rook
T_Q3 = '1n1r1rk1/ppp1q1pp/5n2/Pb6/3pP3/3P2N1/4B1PP/RN1Q1RK1 w - - 0 18'                   # Qd1-b3+ king + bishop
T_Q4 = '2rq1rk1/4bppp/B2p1n2/2pPp3/4P3/P3BP2/1P4PP/2RQK2R b K - 0 16'                     # ...Qd8-a5+ king + bishop
T_B1 = '8/1b3KB1/1k2p1p1/1p6/2p2P2/8/5r2/1R6 w - - 1 53'                                  # Bg7-d4+ king + rook
T_B2 = '4r3/R4pkp/6p1/3BP3/2P2P2/6P1/1b6/6K1 b - - 2 34'                                  # ...Bb2-d4+ king + rook
T_B3 = '4r1k1/1R3pp1/7p/pp6/2bN4/2P3P1/1P3PKP/8 b - - 1 36'                               # ...Bc4-d5+ king + rook
# ---- built positions (clean pattern boards) ----
B_GUARD = 'r1q1k1r1/7p/6p1/3NP3/8/8/5PPP/4K3 w - - 0 1'    # Nc7+ fails to Qxc7; Nf6+ works
B_RADAR = 'r4rk1/1p3pp1/p1pp2qp/2bNp3/3nP3/P2P2P1/1PP2P1N/R2Q1BK1 b - - 0 15'   # R_ROYAL with Black to move: White threatens Ne7+


def L(fen, side, colour, kinds='kqrbn'):
    return pieces_on_colour(fen, side, colour, kinds)


LESSON = {
    'id': 'M08',
    'part': 7,
    'title': 'Fork',
    'themes': ['fork', 'hangingPiece', 'middlegame'],
    'look': [
        'Colour rule: my knight stands on a light or dark square. After it jumps, it attacks squares of that same colour, so only his pieces on that colour can be forked. List them.',
        'Landing squares: from the knight, list where it can land. For each square count the pieces it would attack there. Two or more: that is the fork.',
        'King first: list the squares from which my piece gives check. From each one, ask what else it attacks.',
        'Loose pieces: find two of his pieces that nothing guards and that one piece can hit together.',
    ],
    'sections': [
        ('Fork: the concept', [
            P("What a fork is\n- A fork is one move after which one piece attacks two or more targets at once.\n- Your opponent has one move, so he can save only one target. You win the other.\n- A target can be a piece, a pawn that matters, or the king.\n- A fork needs no pin and no long line: you need one square that hits two things.",
              [
                  S(R_ROYAL, 'White to move. The black king g8 and queen g6 are both a knight jump from e7.', a=[('d5', 'e7', 'jump', 'Ne7+')], m=[('hl', 'g8 g6'), ('good', 'e7')], real=True),
                  S(after(R_ROYAL, 'd5e7'), 'Ne7+ forks the king and the queen. Nothing guards e7, so the knight is safe.', a=[('e7', 'g8', 'check', 'check'), ('e7', 'g6', 'threat', 'queen')], m=[('bad', 'g6 g8')], real=True),
                  S(after(R_ROYAL, 'd5e7 g8h7'), 'The king answers the check. Nxg6 takes the queen.', a=[('e7', 'g6', 'capture', 'Nxg6')], m=[('good', 'g6')], real=True),
              ], 'fork'),
            P("Why a fork wins material\n- Count it: the forking piece attacks two targets and the opponent answers only one.\n- A fork on two loose pieces wins a piece for nothing.\n- A cheap forking piece beats a defended target: a knight forks a rook and wins the exchange even if the rook is guarded.\n- A fork with check is the strongest: the king must answer first, so no target can be saved.",
              [
                  S(R_FAMILY, 'Black to move. A knight on c2 hits the king e1, the rook a1 and the queen b4: a family fork.', a=[('d4', 'c2', 'jump', 'Nc2+')], m=[('hl', 'e1 a1 b4'), ('good', 'c2')], real=True),
                  S(after(R_FAMILY, 'd4c2 e1d1'), 'The king moves. The knight takes the queen: even a guarded queen is worth more than a knight.', a=[('c2', 'b4', 'capture', 'Nxb4'), ('c2', 'a1', 'threat', 'Nxa1')], m=[('good', 'b4')], real=True),
              ], 'fork'),
            P("The knight fork\n- A knight attacks 8 squares and cannot be blocked: that is why it forks most often.\n- A knight forks only two targets that stand on squares of the same colour.\n- The strongest knight fork gives check: the knight attacks the king and a second piece.\n- When the knight hits the king, a queen and a rook together, it is called a family fork.",
              [
                  S(R_THREE, 'White to move. Nc7+ checks the king e8 and also attacks the queen b5 and the rook a8.', a=[('e6', 'c7', 'jump', 'Nc7+')], m=[('hl', 'e8 b5 a8'), ('good', 'c7')], real=True),
                  S(after(R_THREE, 'e6c7 e8d8'), 'The king steps away. Nxb5 wins the queen.', a=[('c7', 'b5', 'capture', 'Nxb5')], m=[('good', 'b5')], real=True),
                  S(R_BKNIGHT, 'Black to move. Ne2+ attacks the king g1 and the queen g3. The pawn f2 does not cover e2.', a=[('f4', 'e2', 'jump', 'Ne2+')], m=[('hl', 'g1 g3'), ('good', 'e2')], real=True),
                  S(after(R_BKNIGHT, 'f4e2 g1h2'), 'After the king moves, Nxg3 wins the queen.', a=[('e2', 'g3', 'capture', 'Nxg3')], m=[('good', 'g3')], real=True),
              ], 'fork'),
            P("The queen fork\n- The queen forks along files, ranks and diagonals, so she reaches forks from far away.\n- The best queen fork is a check that also hits a loose piece.\n- A queen check that hits a piece nothing guards wins it at once.\n- Check that the queen square is safe: a pawn or a lesser piece may be able to take her.",
              [
                  S(R_QUEEN, 'White to move. Qb5+ checks the king e8 and attacks the bishop b4 at the same time.', a=[('d3', 'b5', 'pick', 'Qb5+'), ('b5', 'b4', 'threat', 'bishop')], m=[('hl', 'e8 b4'), ('good', 'b5')], real=True),
                  S(after(R_QUEEN, 'd3b5 c7c6'), 'Black blocks with c6 and attacks the queen, but Qxb4 takes the bishop first.', a=[('b5', 'b4', 'capture', 'Qxb4')], m=[('good', 'b4')], real=True),
              ], 'fork'),
            P("Bishop and rook forks\n- A bishop forks two targets on two diagonals from one square.\n- A rook forks two targets on one rank or one file.\n- Bishop and rook forks are easy to miss because the pieces are often far apart.\n- Check forks win outright; quiet forks need a count of his best reply.",
              [
                  S(R_BISHOP, 'White to move. Be6+ checks the king g8 and attacks the knight d5, which no black piece guards.', a=[('h3', 'e6', 'pick', 'Be6+'), ('e6', 'd5', 'threat', 'knight')], m=[('hl', 'g8 d5'), ('good', 'e6')], real=True),
                  S(R_ROOK, 'Black to move. Re3 attacks the bishop e2 and the knight e4, both on the e-file.', a=[('d3', 'e3', 'pick', 'Re3')], m=[('hl', 'e2 e4'), ('good', 'e3')], real=True),
                  S(after(R_ROOK, 'd3e3 c1d2'), 'White can save only one piece. Rxe4 or Rxe2 wins the other.', a=[('e3', 'e4', 'capture', 'Rxe4')], m=[('good', 'e4')], real=True),
              ], 'fork'),
            P("Check fork and quiet fork\n- A check fork is absolute: the king must answer, so the second target cannot be saved.\n- A quiet fork gives your opponent one free move. He can save one target, or answer with a check or a bigger threat.\n- So before a quiet fork ask: can he make a threat that is worth more than my fork?\n- A quiet fork still wins when both targets are loose, or when it hits a queen and a rook.",
              [
                  S(R_QUIET1, 'Black to move. Ng3 is not a check, but it attacks the queen e2 and the rook h1.', a=[('e4', 'g3', 'jump', 'Ng3')], m=[('hl', 'e2 h1'), ('good', 'g3')], real=True),
                  S(after(R_QUIET1, 'e4g3 e2e1'), 'The queen moves away. Nxh1 takes the rook.', a=[('g3', 'h1', 'capture', 'Nxh1')], m=[('good', 'h1')], real=True),
                  S(R_QUIET3, 'White to move. Nc4 forks the two rooks b2 and d2. Quiet, but both rooks are attacked.', a=[('e5', 'c4', 'jump', 'Nc4')], m=[('hl', 'b2 d2'), ('good', 'c4')], real=True),
              ], 'fork'),
            P("Check the fork square first\n- Before you jump, ask: can he take the forking piece? Look at the pawns and pieces that guard the square.\n- Count his best reply: a check or a bigger threat can spoil a quiet fork.\n- Two forks may look possible, and only one works: the fork square must be safe.\n- Sometimes you fix it first: remove the guard of the fork square, then fork.",
              [
                  S(B_GUARD, 'White to move. Nc7+ looks like a fork of the king e8 and the rook a8, but the queen c8 guards c7.', a=[('d5', 'c7', 'jump', 'Nc7+')], m=[('bad', 'c7'), ('hl', 'e8 a8')]),
                  S(after(B_GUARD, 'd5c7 c8c7'), 'Qxc7: the knight is lost. The fork square was guarded.', a=[('c8', 'c7', 'capture', 'Qxc7')], m=[('bad', 'c7')]),
                  S(B_GUARD, 'The other fork works: Nf6+ attacks the king e8 and the rook g8, and the pawn e5 guards f6.', a=[('d5', 'f6', 'jump', 'Nf6+')], m=[('good', 'f6'), ('hl', 'e8 g8')]),
              ], 'fork'),
            P("Prepare the fork\n- Often the fork square is guarded by a king or a piece. Use a forcing move first: a check, a capture or a sacrifice.\n- A sacrifice can drag the king or a guard onto a square where your next move forks it.\n- Ask: which of his pieces would I like to stand on a different square? Then find the forcing move that puts it there.\n- Calculate the whole line: sacrifice, forced reply, fork, capture.",
              [
                  S(R_DRAG1, 'White to move. Rxd7+! The king must take: Kxd7.', a=[('d1', 'd7', 'capture', 'Rxd7+')], m=[('hl', 'd7 e6'), ('good', 'd7')], real=True),
                  S(after(R_DRAG1, 'd1d7 e6d7'), 'Now Nf6+ forks the king d7 and the rook g8.', a=[('h5', 'f6', 'jump', 'Nf6+'), ('f6', 'g8', 'threat', 'rook')], m=[('hl', 'd7 g8'), ('good', 'f6')], real=True),
                  S(R_DRAG2, 'White to move. Rxf8+! Kxf8 drags the king to f8.', a=[('f1', 'f8', 'capture', 'Rxf8+')], m=[('hl', 'f8'), ('good', 'f8')], real=True),
                  S(after(R_DRAG2, 'f1f8 g8f8'), 'Qf3+ checks the king f8 and attacks the rook a8: Qxa8.', a=[('d1', 'f3', 'pick', 'Qf3+'), ('f3', 'a8', 'threat', 'rook')], m=[('hl', 'f8 a8'), ('good', 'f3')], real=True),
              ], 'fork'),
        ]),
        ('Fork: tricks to find it', [
            P("Trick 1: the colour rule for the knight\n- My knight stands on a light square: after it jumps it attacks light squares. On a dark square: dark squares.\n- So only his pieces on my knight's colour can be forked next move. List them: they are the possible targets.\n- Pieces on the other colour are safe from this knight. Ignore them.\n- Now ask: is there a landing square that hits two of the listed pieces?",
              [
                  S(R_THREE, 'My knight e6 is on a light square. Green: black pieces on light squares, the only possible targets. Blue: dark-square pieces, safe from this knight.', a=[], m=[('lt', L(R_THREE, 'b', 'light')), ('dk', L(R_THREE, 'b', 'dark'))], real=True),
                  S(R_THREE, 'Which landing square hits two or more green pieces? Nc7 attacks the king e8, the queen b5 and the rook a8. All three are green.', a=[('e6', 'c7', 'jump', 'Nc7+')], m=[('lt', L(R_THREE, 'b', 'light')), ('good', 'c7')], real=True),
                  S(R_BKNIGHT, 'Same rule for Black. The knight f4 is on a dark square. Green: white pieces on dark squares, the only possible targets.', a=[], m=[('lt', L(R_BKNIGHT, 'w', 'dark')), ('dk', L(R_BKNIGHT, 'w', 'light'))], real=True),
                  S(R_BKNIGHT, 'Ne2+ hits two green pieces: the king g1 and the queen g3.', a=[('f4', 'e2', 'jump', 'Ne2+')], m=[('lt', L(R_BKNIGHT, 'w', 'dark')), ('good', 'e2')], real=True),
              ], 'fork'),
            P("Trick 2: count from every landing square\n- List the squares my knight can jump to (up to 8).\n- For each one, count the pieces it would attack from there. The number is the score of that square.\n- Score 2 or more is a fork. Prefer the square that gives check, or is safe.\n- Do this quickly: the scan takes seconds once you do it every move.",
              [
                  S(R_THREE, 'The knight e6 can land on 8 squares. The numbers show how many black pieces it would attack from each. c7 scores 3.', a=[], m=[('hl', 'c7 d4')], lab=knight_landing_labels(R_THREE, 'e6'), real=True),
                  S(R_QUIET1, 'Black to move. The knight e4: g3 scores 2 (the queen e2 and the rook h1), f2 scores 2 too. Check which of those squares is safe.', a=[], m=[('hl', 'g3 f2')], lab=knight_landing_labels(R_QUIET1, 'e4'), real=True),
              ], 'fork'),
            P("Trick 3: work backwards from the targets\n- Put an imaginary knight on each of his valuable pieces and mark the squares it would attack.\n- A square marked by two imaginary knights is a fork square. Ask: can my knight reach it?\n- If the targets stand on different colours, no knight fork exists. Stop looking.\n- Start with his king: the king and a queen or a rook is the most common pair.",
              [
                  S(T_KN2, 'White to move. Imaginary knight on the king g7: green squares. Imaginary knight on the rook d8: blue squares.', a=[], m=[('lt', knight_reach('g7')), ('dk', knight_reach('d8'))], real=True),
                  S(T_KN2, 'e6 is marked by both: a knight on e6 attacks the king g7 and the rook d8. My knight g5 can jump to e6.', a=[('g5', 'e6', 'jump', 'Ne6+')], m=[('lt', knight_reach('g7')), ('dk', knight_reach('d8')), ('good', 'e6')], real=True),
                  S(after(T_KN2, 'g5e6 g7f7'), 'After the king moves, Nxd8+ wins the rook.', a=[('e6', 'd8', 'capture', 'Nxd8+')], m=[('good', 'd8')], real=True),
              ], 'fork'),
            P("Trick 4: start from the king\n- List the squares from which my piece can give check to his king.\n- From each check square ask: what else does my piece attack from here?\n- A check cannot be ignored, so the second target is won. This is the fastest scan for forks.\n- It works for every piece: knight, queen, rook and bishop.",
              [
                  S(T_KN4, 'White to move. The knight c6 gives check only from e7 (green). Ask what else it attacks from e7.', a=[], m=[('lt', ' '.join(check_squares(T_KN4, 'c6')))], real=True),
                  S(T_KN4, 'From e7 the knight also attacks the rook c8. Check plus a loose rook: Ne7+ and Nxc8.', a=[('c6', 'e7', 'jump', 'Ne7+'), ('e7', 'c8', 'threat', 'rook')], m=[('hl', 'g8 c8'), ('good', 'e7')], real=True),
                  S(T_Q1, 'White to move. The queen b3 checks the king h8 from b8 (green). What else does she see from b8?', a=[], m=[('lt', ' '.join(check_squares(T_Q1, 'b3')))], real=True),
                  S(T_Q1, 'From b8 the queen also attacks the rook g3 along the diagonal. Qb8+ wins it.', a=[('b3', 'b8', 'pick', 'Qb8+'), ('b8', 'g3', 'threat', 'rook')], m=[('hl', 'h8 g3'), ('good', 'b8')], real=True),
              ], 'fork'),
            P("Trick 5: the colour rule for the bishop\n- A bishop never changes colour. It can only attack squares of its own colour.\n- So only his pieces on my bishop's colour can ever be forked by this bishop.\n- List them. Then look for a square on two diagonals that touches two of them.\n- If his king stands on my bishop's colour, every check on a long diagonal is worth a look.",
              [
                  S(R_BISHOP, 'My bishop h3 is on a light square. Green: black pieces on light squares, the only possible targets.', a=[], m=[('lt', L(R_BISHOP, 'b', 'light')), ('dk', L(R_BISHOP, 'b', 'dark'))], real=True),
                  S(R_BISHOP, 'Be6+ attacks the king g8 and the knight d5, both green. The knight d5 has no guard.', a=[('h3', 'e6', 'pick', 'Be6+'), ('e6', 'd5', 'threat', 'knight')], m=[('lt', L(R_BISHOP, 'b', 'light')), ('good', 'e6')], real=True),
              ], 'fork'),
            P("Trick 6: rook and queen lines\n- Two of his pieces on one rank or one file: a rook (or queen) that stands on that line attacks both, if the line between is clear.\n- Two pieces on different lines: find the empty square where a line from each one crosses, and put a rook or queen there.\n- With a queen, use Trick 4 as well: list her check squares.\n- Always check that the square is safe.",
              [
                  S(R_ROOK, 'Black to move. The bishop e2 and the knight e4 stand on one file. A rook that gets onto that file attacks both.', a=[], m=[('hl', 'e2 e4'), ('lt', 'e3 e5 e1')], real=True),
                  S(R_ROOK, 'Re3 lands between them and hits both. The rook is safe: no white piece attacks e3.', a=[('d3', 'e3', 'pick', 'Re3'), ('e3', 'e2', 'threat', 'bishop'), ('e3', 'e4', 'threat', 'knight')], m=[('good', 'e3')], real=True),
                  S(T_Q2, 'White to move. The king c8 and the rook g6 are on one diagonal, with e8 on the line. A queen on e8 attacks both.', a=[('e2', 'e8', 'pick', 'Qe8+')], m=[('hl', 'c8 g6'), ('good', 'e8')], real=True),
              ], 'fork'),
            P("Trick 7: loose pieces first\n- A piece that nothing guards is loose. Loose pieces are the targets that make a fork cost nothing.\n- List his loose pieces every move. Two loose pieces that one piece can reach together are a free win.\n- A loose piece next to his king is the best target: check and take.\n- A loose piece also tells you he may have a fork against you: check your own loose pieces too.",
              [
                  S(R_ROOK, 'Black to move. Scan for loose white pieces: nothing guards the bishop e2 or the knight e4. These are the targets.', a=[], m=[('bad', loose_pieces(R_ROOK, 'w'))], real=True),
                  S(R_QUIET1, 'Black to move. Loose white pieces: the queen e2 is not guarded by a pawn, the rook h1 is loose. Ng3 hits both.', a=[('e4', 'g3', 'jump', 'Ng3')], m=[('bad', loose_pieces(R_QUIET1, 'w')), ('good', 'g3')], real=True),
              ], 'fork'),
            P("Trick 8: spot his fork before he plays it\n- Use the same colour rule for his knight: it can only hit my pieces on its own colour.\n- List my pieces on that colour. If two of them (often my king and queen) stand a jump from one square, a fork is coming.\n- Stop it: move one target, guard the fork square, take the knight, or play a check first.\n- Do this scan for his bishop and queen too.",
              [
                  S(B_RADAR, 'Black to move. The white knight d5 is on a light square. Green: my pieces on light squares, its only targets.', a=[], m=[('lt', L(B_RADAR, 'b', 'light', 'kqr')), ('dk', L(B_RADAR, 'b', 'dark', 'kqr'))], real=True),
                  S(B_RADAR, 'My king g8 and my queen g6 are both green and both a jump from e7. White threatens Ne7+.', a=[('d5', 'e7', 'threat', 'Ne7+')], m=[('bad', 'e7'), ('hl', 'g8 g6')], real=True),
                  S(after(B_RADAR, 'g6g5'), 'Moving the queen off g6 removes the second target. Other ways: guard e7 with a rook (Rfe8), or take the knight.', a=[('g6', 'g5', 'out', 'Qg5')], m=[('good', 'g5')], real=True),
              ], 'fork'),
        ]),
    ],
    'ex': [
        {'t': 'Knight fork with check', 'kind': 'move', 'pt': 1, 'real': True, 'fen': T_KN1,
         'task': 'Find the fork: one knight move checks the king f8 and attacks the queen c7.',
         'ans': ['d4e6'], 'why': 'Ne6+ checks the king f8 and attacks the queen c7. The king moves and Nxc7 wins the queen.',
         'hint': 'A square one knight jump from both the king and the queen.'},
        {'t': 'Tap the fork square', 'kind': 'tap', 'pt': 1, 'real': True, 'fen': T_KN4,
         'task': 'White to move. Tap the square where the knight forks the king g8 and the rook c8.',
         'ans': ['e7'], 'why': 'Ne7+ attacks the king g8 and the rook c8. After the king moves, Nxc8 wins the rook.',
         'hint': 'Imagine a knight on g8 and one on c8: which square do they both hit?'},
        {'t': 'Count the targets', 'kind': 'tapset', 'pt': 2, 'real': True, 'fen': R_FAMILY,
         'task': 'Black to move. A knight on c2 would fork three white pieces. Tap the three pieces it attacks.',
         'ans': ['e1', 'a1', 'b4'], 'why': 'A knight on c2 attacks the king e1, the rook a1 and the queen b4: a family fork.',
         'hint': 'The knight on c2 hits a1, a3, b4, d4, e1 and e3.'},
        {'t': 'Fork wins the exchange', 'kind': 'move', 'pt': 2, 'real': True, 'fen': T_KN3,
         'task': 'Black to move. Find the knight check that forks the king g1 and the rook c1.',
         'ans': ['c3e2'], 'why': 'Ne2+ checks the king and attacks the rook c1. The king must move, so Nxc1 wins the rook.',
         'hint': 'The fork square is one jump from the king g1 and the rook c1.'},
        {'t': 'Knight fork: king and rook', 'kind': 'move', 'pt': 3, 'real': True, 'fen': T_KN5,
         'task': 'White to move. Find the knight fork of the king g8 and the rook c8.',
         'ans': ['f5e7'], 'why': 'Ne7+ attacks the king g8 and the rook c8. Nxc8 wins the rook next.',
         'hint': 'The same square hits g8 and c8.'},
        {'t': 'Knight fork: king and queen', 'kind': 'move', 'pt': 3, 'real': True, 'fen': T_KN6,
         'task': 'White to move. Find the knight fork of the king g8 and the queen g6.',
         'ans': ['f5e7'], 'why': 'Ne7+ attacks the king g8 and the queen g6. The king moves and the knight takes the queen.',
         'hint': 'e7 is a knight jump from both.'},
        {'t': 'Knight fork: king and rook', 'kind': 'move', 'pt': 3, 'real': True, 'fen': T_KN7,
         'task': 'White to move. Fork the king f7 and the rook b7 with the knight.',
         'ans': ['e6d8'], 'why': 'Nd8+ checks the king f7 and attacks the rook b7. After the king moves, Nxb7 wins a rook.',
         'hint': 'Find the square one jump from f7 and from b7.'},
        {'t': 'Queen check and a loose rook', 'kind': 'move', 'pt': 4, 'real': True, 'fen': T_Q1,
         'task': 'White to move. Find the queen check that also attacks the rook g3.',
         'ans': ['b3b8'], 'why': 'Qb8+ checks the king h8 and attacks the rook g3 on the diagonal b8-g3. The king moves and Qxg3 wins the rook.',
         'hint': 'The queen gives check along the 8th rank and the diagonal gets her to g3.'},
        {'t': 'Queen fork on the 8th rank', 'kind': 'move', 'pt': 4, 'real': True, 'fen': T_Q2,
         'task': 'White to move. Fork the king c8 and the rook g6 with the queen.',
         'ans': ['e2e8'], 'why': 'Qe8+ checks the king c8 and attacks the rook g6 on the diagonal e8-g6. Qxg6 wins the rook.',
         'hint': 'A queen check on the 8th rank that also sees g6.'},
        {'t': 'Queen fork: king and bishop', 'kind': 'move', 'pt': 4, 'real': True, 'fen': T_Q3,
         'task': 'White to move. Find the queen check that also attacks the bishop b5.',
         'ans': ['d1b3'], 'why': 'Qb3+ checks the king g8 on the diagonal b3-g8 and attacks the bishop b5. The king moves and Qxb5 wins the bishop.',
         'hint': 'The queen goes to the diagonal that points at the king.'},
        {'t': 'Black queen fork', 'kind': 'move', 'pt': 4, 'real': True, 'fen': T_Q4,
         'task': 'Black to move. Find the queen check that also attacks the bishop a6.',
         'ans': ['d8a5'], 'why': 'Qa5+ checks the king e1 and attacks the bishop a6 on the a-file. Qxa6 follows.',
         'hint': 'The check square is on the a5-e1 diagonal.'},
        {'t': 'Bishop fork', 'kind': 'move', 'pt': 5, 'real': True, 'fen': T_B1,
         'task': 'White to move. Fork the king b6 and the rook f2 with the bishop.',
         'ans': ['g7d4'], 'why': 'Bd4+ checks the king b6 and attacks the rook f2 on the diagonal d4-f2. Bxf2 wins the rook.',
         'hint': 'One square on the bishop diagonal sees both b6 and f2.'},
        {'t': 'Bishop fork for Black', 'kind': 'move', 'pt': 5, 'real': True, 'fen': T_B2,
         'task': 'Black to move. Fork the king g1 and the rook a7 with the bishop.',
         'ans': ['b2d4'], 'why': 'Bd4+ checks the king g1 and attacks the rook a7 on the diagonal d4-a7. Bxa7 wins the rook.',
         'hint': 'Check the king on the diagonal a7-g1.'},
        {'t': 'Bishop check fork', 'kind': 'move', 'pt': 5, 'real': True, 'fen': T_B3,
         'task': 'Black to move. Fork the king g2 and the rook b7 with the bishop.',
         'ans': ['c4d5'], 'why': 'Bd5+ checks the king g2 and attacks the rook b7. After the king move or block, Bxb7 wins the rook.',
         'hint': 'Move the bishop to the square that sees g2 and b7.'},
        {'t': 'Rook fork', 'kind': 'move', 'pt': 5, 'real': True, 'fen': R_ROOK,
         'task': 'Black to move. Find the rook move that attacks the bishop e2 and the knight e4.',
         'ans': ['d3e3'], 'why': 'Re3 attacks both pieces on the e-file. White can save only one, so Black wins a piece.',
         'hint': 'The rook goes to the e-file between the two pieces.'},
        {'t': 'Quiet fork: queen and rook', 'kind': 'move', 'pt': 6, 'real': True, 'fen': R_QUIET1,
         'task': 'Black to move. Find the quiet knight fork of the queen e2 and the rook h1.',
         'ans': ['e4g3'], 'why': 'Ng3 attacks the queen e2 and the rook h1. The queen must move, so Nxh1 wins the rook.',
         'hint': 'The knight leaves e4 for a square that hits e2 and h1.'},
        {'t': 'Quiet fork: queen and rook', 'kind': 'move', 'pt': 6, 'real': True, 'fen': R_QUIET2,
         'task': 'Black to move. Fork the queen b4 and the rook e1 with the knight.',
         'ans': ['e5d3'], 'why': 'Nd3 attacks the queen b4 and the rook e1. The queen is worth more, so White cannot save both.',
         'hint': 'd3 is one jump from b4 and from e1.'},
        {'t': 'Two rooks forked', 'kind': 'move', 'pt': 6, 'real': True, 'fen': R_QUIET3,
         'task': 'White to move. Fork the rooks b2 and d2 with a knight move.',
         'ans': ['e5c4'], 'why': 'Nc4 attacks both rooks. Black can save only one rook.',
         'hint': 'The knight e5 can reach the square between the two rooks.'},
        {'t': 'Which fork works?', 'kind': 'move', 'pt': 7, 'fen': B_GUARD,
         'task': 'White to move. Two knight forks look possible. Find the one that works: the fork square must be safe.',
         'ans': ['d5f6'], 'why': 'Nf6+ attacks the king e8 and the rook g8, and the pawn e5 guards f6. Nc7+ fails to Qxc7 because the queen c8 guards c7.',
         'hint': 'Which fork square can a black piece take?'},
        {'t': 'Tap the safe fork square', 'kind': 'tap', 'pt': 7, 'fen': B_GUARD,
         'task': 'Tap the square where the knight forks the king and the rook and cannot be taken.',
         'ans': ['f6'], 'why': 'f6 is guarded by the pawn e5 and no black piece can capture the knight there. c7 is guarded by the queen.',
         'hint': 'Count the guards of each fork square.'},
        {'t': 'Sacrifice, then fork', 'kind': 'move', 'pt': 8, 'real': True, 'fen': R_DRAG1,
         'task': 'White to move. Find the first move of the combination: it drags the king to d7 so that the knight can fork.',
         'ans': ['d1d7'], 'why': 'Rxd7+! Kxd7 and Nf6+ forks the king d7 and the rook g8: Nxg8 wins the rook back and more.',
         'hint': 'The king must stand on d7 for the knight fork.'},
        {'t': 'Drag the king, then fork', 'kind': 'move', 'pt': 8, 'real': True, 'fen': R_DRAG2,
         'task': 'White to move. Find the forcing move that pulls the king to f8 so that the queen can fork.',
         'ans': ['f1f8'], 'why': 'Rxf8+! Kxf8 Qf3+ forks the king f8 and the rook a8. Qxa8 wins a rook.',
         'hint': 'A check on f8 that forces Kxf8.'},
        {'t': 'Scan: the fork square', 'kind': 'tap', 'pt': 10, 'real': True, 'fen': R_THREE,
         'task': 'White to move. Scan his king, queen and rook. Tap the square where one knight move hits all three.',
         'ans': ['c7'], 'why': 'c7 is a jump from the king e8, the queen b5 and the rook a8: a family fork.',
         'hint': 'Which square attacks e8, b5 and a8 together?'},
        {'t': 'Scan: the loose pieces', 'kind': 'tapset', 'pt': 15, 'real': True, 'fen': R_ROOK,
         'task': 'Black to move. Scan for loose pieces on one line. Tap the two white pieces a rook can fork.',
         'ans': ['e2', 'e4'], 'why': 'The bishop e2 and the knight e4 are both on the e-file, and a rook on e3 attacks both.',
         'hint': 'Two white pieces stand on the same file.'},
        {'t': 'Knight map', 'kind': 'tap', 'pt': 11, 'real': True, 'fen': T_KN2,
         'task': 'Use the knight map for the king g7 and the rook d8. Tap the square both imaginary knights attack.',
         'ans': ['e6'], 'why': 'A knight on g7 attacks e6, e8, f5 and h5. A knight on d8 attacks b7, c6, e6 and f7. The meeting square is e6.',
         'hint': 'Only one square appears in both lists.'},
        {'t': 'Knight map: find the move', 'kind': 'move', 'pt': 11, 'real': True, 'fen': T_KN1,
         'task': 'White to move. Use the knight map for the king f8 and the queen c7. Play the fork.',
         'ans': ['d4e6'], 'why': 'A knight on f8 attacks e6, d7, g6 and h7. A knight on c7 attacks e6, e8, d5, b5, a6 and a8. The meeting square is e6.',
         'hint': 'The square both maps share.'},
        {'t': 'Check square, then look', 'kind': 'move', 'pt': 12, 'real': True, 'fen': T_Q1,
         'task': 'White to move. List the queen checks. One of them also attacks a loose rook. Play it.',
         'ans': ['b3b8'], 'why': 'The queen checks on b8. From b8 she also hits the rook g3 along the diagonal.',
         'hint': 'Which check square sees the rook g3?'},
        {'t': 'Check square, then look', 'kind': 'move', 'pt': 12, 'real': True, 'fen': T_Q3,
         'task': 'White to move. Find the queen check that also hits a loose piece.',
         'ans': ['d1b3'], 'why': 'Qb3+ checks the king g8 and attacks the bishop b5, which no black piece guards.',
         'hint': 'The bishop b5 is loose.'},
        {'t': 'Who can the knight fork?', 'kind': 'tapset', 'pt': 9, 'real': True, 'fen': R_THREE,
         'task': 'White to move. The knight e6 stands on a light square. Tap the black king, queen and rook that stand on light squares: its possible targets.',
         'ans': L(R_THREE, 'b', 'light', 'kqr').split(), 'why': 'After a jump the knight attacks squares of its own colour, light. The king e8, the queen b5 and the rook a8 are on light squares. Nc7+ hits all three.',
         'hint': 'Count the colour of the square the knight stands on.'},
        {'t': 'Who can the knight fork?', 'kind': 'tapset', 'pt': 9, 'real': True, 'fen': R_BKNIGHT,
         'task': 'Black to move. The knight f4 stands on a dark square. Tap the white king, queen and rook that stand on dark squares.',
         'ans': L(R_BKNIGHT, 'w', 'dark', 'kqr').split(), 'why': 'The knight on a dark square attacks dark squares after a jump. The king g1, the queen g3 and the rook a1 are on dark squares. Ne2+ hits the king and the queen.',
         'hint': 'Dark squares: a1 is dark, and so is every square of the same colour.'},
        {'t': 'Best landing square', 'kind': 'tap', 'pt': 10, 'real': True, 'fen': R_BKNIGHT,
         'task': 'Black to move. Check each landing square of the knight f4. Tap the one where it checks the king and attacks the queen.',
         'ans': ['e2'], 'why': 'From e2 the knight attacks the king g1 and the queen g3. The numbers on the landing squares would be: e2 scores 2.',
         'hint': 'Try the squares that give check first.'},
        {'t': 'Where does the knight check?', 'kind': 'tap', 'pt': 12, 'real': True, 'fen': T_KN4,
         'task': 'White to move. Tap the only square from which the knight c6 gives check.',
         'ans': ['e7'], 'why': 'The knight c6 checks the king g8 only from e7. From e7 it also attacks the rook c8: that is the fork.',
         'hint': 'The knight must be a jump away from g8.'},
        {'t': 'Bishop targets', 'kind': 'tapset', 'pt': 13, 'real': True, 'fen': R_BISHOP,
         'task': 'White to move. The bishop h3 stands on a light square. Tap the black pieces on light squares: the only pieces it can fork.',
         'ans': L(R_BISHOP, 'b', 'light').split(), 'why': 'A bishop never changes colour. Only the king g8 and the knights c6 and d5 stand on light squares. Be6+ hits the king and the knight d5.',
         'hint': 'Light squares only.'},
        {'t': 'Rook between two pieces', 'kind': 'tap', 'pt': 14, 'real': True, 'fen': R_ROOK,
         'task': 'Black to move. The bishop e2 and the knight e4 stand on one file. Tap the square where the rook forks them.',
         'ans': ['e3'], 'why': 'The rook on e3 attacks both pieces on the e-file, and no white piece attacks e3.',
         'hint': 'The square between the two pieces.'},
        {'t': 'Queen on the line', 'kind': 'tap', 'pt': 14, 'real': True, 'fen': T_Q2,
         'task': 'White to move. The king c8 and the rook g6 stand on one diagonal. Tap the square where the queen attacks both.',
         'ans': ['e8'], 'why': 'On e8 the queen gives check to the king c8 along the 8th rank and attacks the rook g6 along the diagonal.',
         'hint': 'The square on the 8th rank that sees g6.'},
        {'t': 'Loose pieces', 'kind': 'tapset', 'pt': 15, 'real': True, 'fen': R_QUIET1,
         'task': 'Black to move. Tap the two white pieces that nothing guards: the targets of a fork.',
         'ans': L(R_QUIET1, 'w', 'light', 'x').split() + loose_pieces(R_QUIET1, 'w').split(), 'why': 'The queen e2 and the rook h1 are loose. Ng3 attacks both.',
         'hint': 'A queen and a rook.'},
        {'t': 'Stop his fork', 'kind': 'tap', 'pt': 16, 'real': True, 'fen': B_RADAR,
         'task': 'Black to move. White threatens a knight fork. Tap the square where the knight would fork.',
         'ans': ['e7'], 'why': 'Ne7+ would fork the king g8 and the queen g6. Black must move the queen, guard e7 or take the knight first.',
         'hint': 'The knight d5 can reach a square that hits the king and the queen.'},
        {'t': 'Stop his fork: tap the targets', 'kind': 'tapset', 'pt': 16, 'real': True, 'fen': B_RADAR,
         'task': 'Black to move. Tap the two black pieces the knight on e7 would fork.',
         'ans': ['g8', 'g6'], 'why': 'A knight on e7 attacks the king g8 and the queen g6. Black must fix this before moving anything else.',
         'hint': 'The knight on e7 attacks c6, c8, d5, f5, g6 and g8.'},
    ],
    'quiz': [
        {'q': 'What is a fork?', 'opts': ['One piece attacking two or more targets at once', 'Two pieces attacking one target', 'A pawn push in the centre', 'A trade of equal pieces'], 'a': 0, 'why': 'A fork is one move after which one piece attacks two or more targets.'},
        {'q': 'Why does a fork win material?', 'opts': ['The forking piece cannot be taken', 'The opponent can save only one target', 'The king cannot move', 'It always gives mate'], 'a': 1, 'why': 'The opponent has one move, so he saves one target and you win the other.'},
        {'q': 'Why is a check fork the strongest?', 'opts': ['The king must answer, so the other target cannot be saved', 'It wins a pawn', 'The forking piece becomes a queen', 'It forces a draw'], 'a': 0, 'why': 'A check must be answered at once, so he has no time to save the second target.'},
        {'q': 'A knight can fork two pieces only when they stand on...', 'opts': ['The same rank', 'Squares of the same colour', 'Squares of opposite colours', 'The same file'], 'a': 1, 'why': 'A knight changes colour every jump, so both targets must be on the same colour.'},
        {'q': 'What is a family fork?', 'opts': ['A knight fork of king, queen and rook', 'A pawn fork', 'A bishop fork of two knights', 'A fork by the king'], 'a': 0, 'why': 'A knight that hits the king, the queen and a rook at once is called a family fork.'},
        {'q': 'Before a quiet fork, what must you check?', 'opts': ['Whether he can reply with a check or a bigger threat', 'That it is move 20', 'That the queen is on d1', 'That no pawns are left'], 'a': 0, 'why': 'A quiet fork gives him a free move, so count his best reply first.'},
        {'q': 'Nc7+ forks king and rook, but a black queen guards c7. What happens?', 'opts': ['The fork wins a rook', 'The knight is taken: the fork fails', 'It is checkmate', 'Nothing changes'], 'a': 1, 'why': 'A fork square must be safe. A guarded fork square loses the knight.'},
        {'q': 'How do you find a queen, rook or bishop fork?', 'opts': ['List the check squares, then see what else the piece attacks from each', 'Move the piece at random', 'Trade queens first', 'Push a pawn'], 'a': 0, 'why': 'Each check square is a candidate fork square: look for a loose piece on the same lines.'},
        {'q': 'What is the knight map?', 'opts': ['A list of squares attacked by an imaginary knight on each target; a square listed twice is the fork square', 'A drawing of the board', 'A list of knight openings', 'A trade table'], 'a': 0, 'why': 'Imagine knights on the targets: the meeting square is where your knight forks them.'},
        {'q': 'How do you stop his fork?', 'opts': ['Move one target, guard the fork square, take the forking piece, or check first', 'Ignore it', 'Trade your queen', 'Castle'], 'a': 0, 'why': 'Fix the fork before it happens: move a target, cover the square, take the piece, or play a check.'},
    ],
}


# --- reference cross-check additions ---
from tactics_common import P as _P, R as _R, X as _X, after as _after

_TRIPLE = '6k1/2q1rpp1/5rnp/8/8/4N2P/5PP1/1Q1R1RK1 w - - 0 1'
_THREAT = '3r1r1k/2q1n1pp/5p2/8/8/5Q1P/4NPP1/R3R1K1 w - - 0 1'
_OWN = '8/2q1r1kp/5p2/6p1/8/4N3/1Q3PPP/6K1 w - - 0 1'
LESSON['sections'].append(('Fork: before you play it', [
    _P("The triple fork\n- One jump can attack three pieces.\n- He saves only one, so even without check you usually win material.\n- Count all eight squares the knight hits from the landing square.\n- The landing square must still be safe.", [
        _R(_TRIPLE, 'White to move. Nd5 attacks the queen c7, the rook e7 and the rook f6 at once.', [('e3', 'd5', 'jump', 'Nd5')], [('hl', 'c7 e7 f6'), ('good', 'd5')]),
    ], 'fork'),
    _P("Threaten the fork first\n- If the fork square is two jumps away, make the first jump with a threat.\n- It works when no enemy piece can guard the fork square in time.\n- The first square must be safe too.\n- Plot the route before you touch the knight.", [
        _R(_THREAT, 'White to move. The dream square is e6: from there a knight hits the queen and both rooks. First Nf4.', [('e2', 'f4', 'jump', 'Nf4'), ('f4', 'e6', 'jump', 'Ne6')], [('hl', 'c7 d8 f8'), ('good', 'e6')]),
    ], 'quietMove'),
    _P("Your own king and your forked pieces\n- Before a fork, ask what the forking piece was guarding: a file or a mate square.\n- A fork that lets in a mate loses the game.\n- When you are forked, do not just move one piece: look for a check, a mate threat or a capture of the forking piece.\n- Or move one target with a threat of your own.", [
        _R(_OWN, 'White to move. Nf5+ is safe and wins the rook e7.', [('e3', 'f5', 'jump', 'Nf5+')], [('hl', 'g7 e7'), ('good', 'f5')]),
        _R(_OWN, 'Nd5 also forks queen and rook, but it leaves the e-file: Re1 would be mate.', [('e3', 'd5', 'jump', 'Nd5??'), ('e7', 'e1', 'threat', 'Re1#')], [('bad', 'd5 e1')]),
    ], 'fork'),
]))
LESSON['ex'] += [
    _X('Three at once', 'move', 17, _TRIPLE, 'White to move. Fork the queen and both rooks.', 'e3d5', 'Nd5 hits c7, e7 and f6.', 'Look for one square that touches all three.'),
    _X('The dream square', 'tap', 18, _THREAT, 'White to move. Tap the square from which a knight would hit the queen and both rooks.', 'e6', 'e6 touches c7, d8 and f8.', 'It is in front of the black king side.'),
    _X('The safe fork', 'move', 19, _OWN, 'White to move. Two knight forks exist; only one is safe. Play it.', 'e3f5', 'Nf5+ wins the rook. Nd5 allows Re1 mate.', 'Keep your king safe and give check.'),
]
