from tactics_common import P, S, after

F_EX = '3r2k1/5ppp/2n5/8/8/8/8/3RR1K1 w - - 0 1'
F_OVER = '5rk1/7p/6b1/5N2/4P1P1/8/7P/5RK1 w - - 0 1'
F_MID = 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1'
F_D5 = '6k1/8/2b1pn2/8/3P4/8/5PPP/6K1 w - - 0 1'

LESSON = {
    'id': 'M03',
    'part': 7,
    'title': 'Judging an Exchange',
    'themes': ['capturingDefender', 'hangingPiece', 'pin'],
    'sections': [
        ('Count attackers and real defenders', [
            P("Count the square, not the numbers\n- Every capture happens on one square. Count how many pieces attack that square.\n- Count how many pieces really defend it. A defender must be able to recapture legally.\n- If attackers are more than real defenders, the capture wins material.",
              [
                  S(F_EX, 'Count the square d8: the rook d1 attacks it and the knight c6 defends it once.', a=[('d1', 'd8', 'capture', 'Rxd8+')], m=[('hl', 'd8')]),
                  S(after(F_EX, 'd1d8 c6d8'), 'Count the last recapture: after Nxd8, Re8 is mate because the rook e1 was waiting.', a=[('e1', 'e8', 'pick', 'Re8#')], m=[('good', 'e8')]),
              ], 'capturingDefender'),
            P("Real defenders only\n- A pinned piece defends nothing: it cannot move off the line of its king.\n- An overloaded defender cannot recapture if it must guard something bigger.\n- A defender that is itself attacked may not have time to recapture.\n- Count real defenders, not names on the board.",
              [
                  S('6k1/5ppp/8/8/2B5/8/5PPP/6K1 w - - 0 1', 'The bishop c4 pins the pawn f7 to the king g8: the pinned pawn cannot move and defends nothing.', a=[('c4', 'g8', 'pick', 'pin')], m=[('bad', 'f7')]),
                  S(F_OVER, 'Count real defenders: f5 is attacked twice and defended three times.', a=[('f8', 'f5', 'threat', ''), ('g6', 'f5', 'threat', '')], m=[('good', 'f5')]),
              ], 'pin'),
            P("Last recapture and overprotection\n- The last recapture wins the sequence. Look at the whole exchange before you start it.\n- Overprotection means a piece or square is defended more times than it is attacked. It is safe and gives freedom.\n- A piece defended three times and attacked twice will not be lost by a simple capture.",
              [
                  S(F_EX, 'Look at the whole exchange before you start it: Rxd8+ starts the sequence.', a=[('d1', 'd8', 'capture', 'Rxd8+')], m=[('hl', 'd8')]),
                  S(after(F_EX, 'd1d8 c6d8'), 'After Nxd8 the last recapture is not the end: Re8# wins the game.', a=[('e1', 'e8', 'pick', 'Re8#')], m=[('good', 'e8')]),
              ], 'capturingDefender'),
        ]),
        ('Exchanges are decisions', [
            P("An exchange is a choice\n- An equal trade can be good or bad. Ask what the trade improves: open file, better piece, safer king.\n- Winning the exchange is rook for a minor piece (5 for 3). Losing the exchange is the opposite.\n- Do not exchange a piece that guards a key square unless you have another plan for it.",
              [
                  S(F_MID, 'Winning the exchange means rook for minor piece: Nc7+ forks the king e8 and the rook a8.', a=[('d5', 'c7', 'jump', 'Nc7+')], m=[('good', 'c7'), ('bad', 'a8 e8')]),
                  S(after(F_MID, 'd5c7 e8f8'), 'After the king moves, the knight takes the rook a8: rook for knight, about two points.', a=[('c7', 'a8', 'jump', 'Nxa8')], m=[('good', 'a8')]),
              ], 'fork'),
            P("Scan routine for a contested square\n- Identify the target square and name every attacker.\n- Name every defender and remove the pinned or overloaded ones.\n- Compare attackers with real defenders.\n- Check the last recapture and the final material count.",
              [
                  S(F_D5, 'Contested square d5: the bishop c6, the pawn e6 and the knight f6 all defend it.', a=[('c6', 'd5', 'his', ''), ('e6', 'd5', 'his', ''), ('f6', 'd5', 'his', '')], m=[('hl', 'd5')]),
                  S(after(F_D5, 'd4d5 e6d5'), 'If White pushes d5, three defenders beat the pawn: count attackers and real defenders first.', a=[('e6', 'd5', 'capture', 'exd5')], m=[('good', 'd5')]),
              ], 'capturingDefender'),
        ]),
    ],
    'ex': [
        {
            't': 'Attackers on d8', 'kind': 'tap', 'pt': 1,
            'fen': '3r2k1/5ppp/2n5/8/8/8/8/3RR1K1 w - - 0 1',
            'task': 'Count the square, not the numbers. Tap the White rook that attacks the Black rook d8.',
            'ans': ['d1'],
            'why': 'Only the rook d1 attacks d8, along the open d-file. The rook e1 waits on the e-file for the follow-up Re8. Count attackers on the square d8: one attacker, one defender (the knight c6).',
            'hint': 'Look along the d-file.',
        },
        {
            't': 'Overprotection', 'kind': 'tap', 'pt': 2,
            'fen': '5rk1/7p/6b1/5N2/4P1P1/8/7P/5RK1 w - - 0 1',
            'task': 'Black attacks the White knight with two pieces. White defends it with three. Tap the overprotected knight.',
            'ans': ['f5'],
            'why': 'The knight f5 is attacked by the bishop g6 and the rook f8. It is defended by the pawn e4, the pawn g4 and the rook f1. Three defenders against two attackers means the knight is safe. Count players on the square before you worry.',
            'hint': 'Find the White piece that stands between the black bishop and rook.',
        },
        {
            't': 'The last recapture', 'kind': 'move', 'pt': 3,
            'fen': '3r2k1/5ppp/2n5/8/8/8/8/3RR1K1 w - - 0 1',
            'task': 'Count the attackers and the real recaptures on d8. Play the capture that wins.',
            'ans': ['d1d8'],
            'why': 'Rxd8+ captures the rook. Black has only one recapture: Nxd8. Then Re8# is checkmate. The rook e8 covers f8 and h8, and the pawns f7, g7 and h7 trap the king. Count the whole sequence and the last recapture.',
            'hint': 'Look at the back rank. After the knight recaptures, which piece is still waiting?',
        },
        {
            't': 'Winning the exchange', 'kind': 'move', 'pt': 4,
            'fen': 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1',
            'task': 'Winning the exchange is rook for a minor piece. Find the knight fork that wins the rook.',
            'ans': ['d5c7'],
            'why': 'Nc7+ checks the king e8 and attacks the rook a8 at the same time. The knight check cannot be blocked, so the king must move. Then Nxa8 wins the rook for a knight: 5 points for 3 points.',
            'hint': 'Find the square one knight move from the king e8 and the rook a8.',
        },
        {
            't': 'Count the defenders', 'kind': 'tapset', 'pt': 5,
            'fen': '6k1/8/2b1pn2/8/3P4/8/5PPP/6K1 w - - 0 1',
            'task': 'White wants to push d4-d5. Tap every Black piece that really defends the square d5.',
            'ans': ['c6', 'e6', 'f6'],
            'why': 'The bishop c6, the pawn e6 and the knight f6 all defend d5. A simple push d5 would be captured. Counting defenders on a square before you push a pawn is a key exchange check.',
            'hint': 'Check the bishop, the pawn and the knight around d5.',
        },
    ],
    'quiz': [
        {'q': 'What is a real defender?', 'opts': ['Any piece near the square', 'A piece that can legally recapture', 'Only the king', 'A piece that is pinned'], 'a': 1, 'why': 'A defender counts only if it can recapture legally. Pinned or overloaded pieces do not count.'},
        {'q': 'How much does a pinned piece defend?', 'opts': ['Everything behind it', 'Nothing', 'Only the king', 'Two squares'], 'a': 1, 'why': 'A pinned piece cannot move off the line of its king, so it cannot recapture. It defends nothing.'},
        {'q': 'A square is attacked by 3 pieces and defended by 2 real defenders. What happens if you capture?', 'opts': ['You lose material', 'You win material', 'It is always a draw', 'The game ends'], 'a': 1, 'why': 'More attackers than real defenders means the exchange wins material.'},
        {'q': 'What does overprotection mean?', 'opts': ['A piece is attacked more than defended', 'A piece is defended more times than it is attacked', 'A king is trapped', 'A pawn is isolated'], 'a': 1, 'why': 'Overprotected pieces and squares are safe from simple captures and give your pieces freedom.'},
        {'q': 'What does "the last recapture" mean?', 'opts': ['The first capture wins', 'The side that recaptures last wins the sequence', 'The game ends after a recapture', 'Pawns always recapture last'], 'a': 1, 'why': 'Look at the whole exchange. The side that makes the last recapture wins the material sequence.'},
        {'q': 'What is winning the exchange?', 'opts': ['Winning a queen for a rook', 'Winning a rook for a minor piece', 'Trading equal pieces', 'Winning a pawn with a pawn'], 'a': 1, 'why': 'Rook (5) for a minor piece (3) is winning the exchange, a gain of about 2 points.'},
    ],
}
