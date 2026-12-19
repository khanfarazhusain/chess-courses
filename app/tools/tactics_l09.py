"""M09 Pawn Fork. Real positions: Lichess puzzle database (CC0) and opening lines."""
from tactics_common import P, R, X, Q, after, op

F_ITAL = op('e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 Nxe4')                       # ...d5 forks Bc4 and Ne4
F_PRE = op('e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3')                                   # ...Nxe4 first
F_WARN = op('e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4')                             # White to move
F_QB = '5rk1/p1p3p1/7p/1p2Pp1q/2br4/P3BPQ1/2B3PP/1R2K2R b K - 1 24'       # ...f4 forks Be3 and Qg3
F_E2 = 'r1q2rk1/1ppb1ppp/p2b4/8/PPN1Pp2/2P4P/1B2QPBK/R4R2 b - - 1 20'     # ...f3 forks Qe2 and Bg2
F_E7 = 'r1bq1rk1/ppp4p/3pP2p/5pb1/2B2Q2/7P/PPP2PP1/RN3RK1 w - - 2 14'     # e7 forks Qd8 and Rf8
F_E6 = '4k1r1/p2r1q2/1p6/2p1P3/8/2PPQ1PR/P1P5/6K1 w - - 1 36'             # e6 forks Rd7 and Qf7
F_E5 = '1r6/R4pr1/1p1b1k1p/1Pp2PqP/2PpP1B1/3P1QPK/8/8 w - - 0 41'         # e5+ forks Bd6 and Kf6
F_F4 = '2b2r2/2r5/2p1p1pk/1p2PpRp/3P3P/1BP1K1R1/P5P1/8 b - - 5 36'        # ...f4+ forks Ke3 and Rg3
F_C3 = '8/2r2k1p/p5p1/5p2/2pPp3/4P1P1/PR1K1P1P/8 b - - 5 34'              # ...c3+ forks Rb2 and Kd2
F_G7 = '3rrnqk/1b2n2p/p4pPp/1pp1pP1Q/4P2P/1PP3R1/P5BK/5RN1 w - - 0 32'    # g7+ forks Nf8 and Kh8

LESSON = {
    'id': 'M09', 'part': 7, 'title': 'Pawn Fork', 'themes': ['fork', 'advancedPawn'], 'gym': 'fork',
    'look': [
        'One-file gap: two of his pieces on the same rank with exactly one file between them can be forked by a pawn from the square in front of the gap.',
        'Every turn test each pawn push: what would this pawn attack from its new square?',
        'Is the fork square safe: can he take the pawn, and do I get more back?',
        'Make the gap: a trade or sacrifice can bring his pieces one file apart, then push.',
    ],
    'sections': [
        ('Pawn fork: the concept', [
            P("What a pawn fork is\n- A pawn attacks two pieces at once, one on each diagonal in front of it.\n- A pawn is worth 1, so forking two pieces nearly always wins material.\n- The two targets stand on the same rank with one file between them.\n- The pawn must be safe enough: if he takes it, you must get more back.", [
                R(F_ITAL, 'Black to move. White has a bishop on c4 and a knight on e4, one file apart. d5 attacks both.', [('d7', 'd5', 'pick', 'd5')], [('hl', 'c4 e4'), ('good', 'd5')]),
                R(after(F_ITAL, 'd7d5 c4d3'), 'White saves the bishop. dxe4 wins the knight back.', [('d5', 'e4', 'capture', 'dxe4')], [('good', 'e4')]),
                R(F_QB, 'Black to move. f4 attacks the bishop e3 and the queen g3.', [('f5', 'f4', 'pick', 'f4')], [('hl', 'e3 g3'), ('good', 'f4')]),
            ], 'fork'),
            P("Pawn fork with check\n- A pawn fork that checks the king is the strongest form.\n- The king must move and the other piece falls.\n- Pawn checks on the sixth, seventh and third ranks come often in attacks.\n- Look for checks by pawns even when they look small.", [
                R(F_E5, 'White to move. e5+ checks the king f6 and attacks the bishop d6.', [('e4', 'e5', 'pick', 'e5+')], [('hl', 'f6 d6'), ('good', 'e5')]),
                R(F_F4, 'Black to move. f4+ checks the king e3 and attacks the rook g3.', [('f5', 'f4', 'pick', 'f4+')], [('hl', 'e3 g3'), ('good', 'f4')]),
                R(F_C3, 'Black to move. c3+ checks the king d2 and attacks the rook b2.', [('c4', 'c3', 'pick', 'c3+')], [('hl', 'd2 b2'), ('good', 'c3')]),
            ], 'fork'),
            P("Advanced pawns fork the big pieces\n- A pawn on the sixth or seventh rank hits pieces on the back ranks.\n- There the targets are queens, rooks and kings.\n- Such a fork often wins a whole rook or more.\n- Keep the advanced pawn supported.", [
                R(F_E7, 'White to move. e7 attacks the queen d8 and the rook f8.', [('e6', 'e7', 'pick', 'e7')], [('hl', 'd8 f8'), ('good', 'e7')]),
                R(F_E6, 'White to move. e6 attacks the rook d7 and the queen f7.', [('e5', 'e6', 'pick', 'e6')], [('hl', 'd7 f7'), ('good', 'e6')]),
                R(F_G7, 'White to move. g7+ checks the king h8 and attacks the knight f8.', [('g6', 'g7', 'pick', 'g7+')], [('hl', 'h8 f8'), ('good', 'g7')]),
            ], 'advancedPawn'),
        ]),
        ('Pawn fork: tricks to find it', [
            P("Trick 1: the one-file gap\n- Scan each rank of his half for two pieces with exactly one file between them.\n- The fork square is the square in front of the gap, one rank toward you.\n- Then ask: can a pawn get there this move or next?\n- Both targets stand on squares of the same colour.", [
                R(F_ITAL, 'Gap on rank 4: bishop c4, empty d4, knight e4. The fork square is d5.', [], [('hl', 'c4 e4'), ('lt', 'd4'), ('good', 'd5')]),
                R(F_E7, 'Gap on rank 8: queen d8, rook f8, e8 between them. The fork square is e7.', [], [('hl', 'd8 f8'), ('lt', 'e8'), ('good', 'e7')]),
            ], 'fork'),
            P("Trick 2: test every pawn push\n- Pawn moves are few: check all of them in a few seconds.\n- For each push, look at its two diagonal squares.\n- Two enemy pieces there: fork. One piece and the king: fork with check.\n- Include double moves and captures that change the pawn's file.", [
                R(F_QB, 'Test f4: from f4 the pawn attacks e3 and g3. Bishop and queen: fork.', [('f5', 'f4', 'pick', 'f4')], [('hl', 'e3 g3')]),
                R(F_E2, 'Test f3+: from f3 the pawn attacks e2 and g2, and it opens the bishop d6 to check the king h2.', [('f4', 'f3', 'pick', 'f3+')], [('hl', 'e2 g2'), ('good', 'f3')]),
            ], 'fork'),
            P("Trick 3: check the square before you push\n- Count who attacks the fork square and who defends it.\n- A pawn that can be taken may still win: compare what he loses.\n- Look for an in-between check or a counter attack.\n- A supported pawn fork is almost always winning.", [
                R(F_ITAL, 'd5 is guarded by the queen d8. White cannot take the pawn for free, and one of the two pieces must fall.', [('d8', 'd5', 'threat', 'guard')], [('good', 'd5')]),
                R(F_E6, 'e6 is backed by the queen on e3 and attacks both heavy pieces. Black cannot save both.', [('e5', 'e6', 'pick', 'e6'), ('e3', 'e6', 'threat', 'support')], [('good', 'e6')]),
            ], 'fork'),
            P("Trick 4: make the gap yourself\n- If his pieces are not yet one file apart, a trade or a sacrifice can bring them there.\n- The classic: a knight takes e4 or e5, gets recaptured, and a pawn forks.\n- Think one move ahead: which recapture puts his pieces in a fork pattern?\n- Calculate the whole line before giving material.", [
                R(F_PRE, 'Black to move. Nxe4 gives the knight for a moment, to bring a white knight to e4.', [('f6', 'e4', 'jump', 'Nxe4')], [('hl', 'c4 e4')]),
                R(F_ITAL, 'Now the gap c4-e4 exists. d5 forks and wins the piece back.', [('d7', 'd5', 'pick', 'd5')], [('hl', 'c4 e4'), ('good', 'd5')]),
            ], 'fork'),
            P("Trick 5: watch his pawn forks\n- Do not leave two pieces on one rank with one file between them near his pawns.\n- Before a move, look at every pawn push he has.\n- Fix it: move one piece, stop the pawn, or take it.\n- Central pawn breaks to d4, d5, e4 and e5 are the usual forks.", [
                R(F_WARN, 'White to move. If you take on e4, your knight and bishop stand on rank 4 with one file between: the d5 fork comes.', [('c3', 'e4', 'jump', 'Nxe4'), ('d7', 'd5', 'threat', 'd5')], [('bad', 'c4 e4')]),
            ], 'fork'),
        ]),
    ],
    'ex': [
        X('Fork in the opening', 'move', 1, F_ITAL, 'Black to move. Fork the bishop and the knight with a pawn.', 'd7d5', 'd5 attacks c4 and e4.', 'Push the d-pawn.'),
        X('Fork a bishop and a queen', 'move', 1, F_QB, 'Black to move. Attack the bishop e3 and the queen g3 with one pawn move.', 'f5f4', 'f4 forks both.', 'The f-pawn.'),
        X('Pawn check fork', 'move', 2, F_E5, 'White to move. Check the king and attack the bishop.', 'e4e5', 'e5+ forks f6 and d6.', 'Push the e-pawn.'),
        X('Check the king, hit the rook', 'move', 2, F_F4, 'Black to move. Fork the king and the rook with a pawn.', 'f5f4', 'f4+ checks e3 and attacks g3.', 'The f-pawn.'),
        X('A passed pawn forks', 'move', 2, F_C3, 'Black to move. Fork the king and the rook.', 'c4c3', 'c3+ checks d2 and attacks b2.', 'The c-pawn.'),
        X('Fork on the seventh', 'move', 3, F_E7, 'White to move. Fork the queen and the rook.', 'e6e7', 'e7 attacks d8 and f8.', 'The pawn on e6.'),
        X('Queen and rook', 'move', 3, F_E6, 'White to move. Fork the two heavy pieces.', 'e5e6', 'e6 attacks d7 and f7.', 'The e-pawn.'),
        X('King and knight', 'move', 3, F_G7, 'White to move. Check with a pawn and attack the knight.', 'g6g7', 'g7+ forks h8 and f8.', 'The g-pawn.'),
        X('Find the gap', 'tapset', 4, F_ITAL, 'Black to move. Tap the two white pieces with one file between them.', 'c4 e4', 'They stand on rank 4 with d4 between them.', 'Rank 4.'),
        X('Fork square', 'tap', 4, F_E7, 'White to move. Tap the square where a pawn forks queen and rook.', 'e7', 'e7 is in front of the gap d8-f8.', 'Between them, one rank toward you.'),
        X('Test the push', 'move', 5, F_E2, 'Black to move. One pawn push forks the queen and the bishop. Find it.', 'f4f3', 'f3+ attacks e2 and g2, and the bishop d6 gives a discovered check.', 'Test every pawn push.'),
        X('Safe fork square', 'tap', 6, F_E6, 'White to move. Tap the fork square your pawn can safely reach.', 'e6', 'e6 is supported and forks d7 and f7.', 'In front of the e-pawn.'),
        X('Make the gap', 'move', 7, F_PRE, 'Black to move. Give a knight for a moment so that a pawn fork appears.', 'f6e4', 'Nxe4 Nxe4 d5 wins the piece back.', 'Take on e4.'),
        X('Spot his fork', 'tapset', 8, F_ITAL, 'White has just retaken on e4. Tap the two white pieces that d5 will fork.', 'c4 e4', 'The bishop c4 and the knight e4.', 'One file apart on rank 4.'),
    ],
    'quiz': [
        Q('Where must two pieces stand for one pawn to fork them?', 'Same rank, one file between them', 'Same file', 'Next to each other', 'Opposite corners', 'A pawn attacks the two diagonal squares in front of it.', 0),
        Q('Why is a pawn fork usually winning?', 'The pawn is worth less than the pieces', 'Pawns cannot be taken', 'It is always check', 'It gives mate', 'You give a pawn for a piece.', 1),
        Q('1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Nc3: what can Black do?', 'Nxe4 and then d5', 'Castle only', 'Resign', 'Qe7 mate', 'Nxe4 Nxe4 d5 is the known fork trick.', 2),
        Q('How do you find pawn forks quickly?', 'Test every pawn push and look at both diagonals', 'Only look at captures', 'Move the king', 'Look at rooks first', 'Pawn moves are few: test them all.', 3),
        Q('What is the best pawn fork?', 'One that also checks the king', 'One on the second rank', 'One that loses the pawn', 'One with no targets', 'The king must answer, so the other piece falls.', 0),
    ],
}


# --- reference cross-check additions ---
from tactics_common import P as _P, R as _R, X as _X, after as _after

_PINF = '6k1/5p1p/4r1n1/8/5P2/7P/P7/1KR3R1 w - - 0 1'
LESSON['sections'].append(('Pawn fork: before you play it', [
    _P("Pin plus pawn fork\n- A pinned piece cannot run from a fork.\n- So he saves the other target and you win the pinned one.\n- A quiet pawn fork gives him one move: check that he has no bigger threat or check.\n- A guard on the fork square makes it safe.", [
        _R(_PINF, 'White to move. The knight g6 is pinned by the rook g1. f5 attacks rook and knight.', [('f4', 'f5', 'pick', 'f5'), ('g1', 'g8', 'threat', 'pin')], [('hl', 'e6 g6 g8'), ('good', 'f5')]),
        _R(_after(_PINF, 'f4f5 e6e3'), 'Black saves the rook, but the knight cannot move: fxg6.', [('f5', 'g6', 'capture', 'fxg6')], [('good', 'g6')]),
    ], 'fork'),
]))
LESSON['ex'] += [
    _X('Fork the pinned knight', 'move', 9, _PINF, 'White to move. Fork the rook and the pinned knight.', 'f4f5', 'f5 attacks e6 and g6; the knight cannot run.', 'Push the f-pawn.'),
]
