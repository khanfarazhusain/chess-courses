from tactics_common import P, S, after

F_SMOKE = '5r1k/6pp/7N/6N1/8/1Q6/8/6K1 w - - 0 1'
F_SMOKE2 = after(F_SMOKE, 'b3g8 f8g8')
F_RD = '3q2k1/5npp/8/8/2B5/8/6PP/3R1RK1 w - - 0 1'

LESSON = {
    'id': 'M38',
    'part': 7,
    'title': 'Combination',
    'themes': ['sacrifice', 'advantage', 'middlegame'],
    'sections': [
        ('Put the tactics together', [
            P("What is a combination\n- A combination is a forced series of moves, usually with a sacrifice, that reaches a clear goal.\n- The goal can be mate, a win of material or a draw.\n- A combination starts with a forcing move: a check, a capture, or a mate threat.\n- The opponent replies are forced or nearly forced, so the whole line can be calculated to the end.",
              [
                  S(F_SMOKE, "Combination: Qg8+! is the first move. It is a sacrifice check, so Black must answer it.", a=[('b3', 'g8', 'capture', 'Qg8+!')], m=[('good', 'g8'), ('bad', 'h8')]),
                  S(F_SMOKE2, "Rxg8 is forced. Now the knight g5 jumps to f7 with mate: the combination ends in mate.", a=[('g5', 'f7', 'jump', 'Nf7#')], m=[('good', 'f7'), ('bad', 'h8')]),
              ], 'sacrifice'),
            P("Build a combination step by step\n- Step 1: find forcing moves: checks, captures, mate threats.\n- Step 2: for each move, look at the opponent best reply.\n- Step 3: continue the forcing moves until the goal: mate or material.\n- Step 4: check the final position: is your king safe, and did you really win?",
              [
                  S(F_SMOKE, "Step 1: Qg8+! check and sacrifice. The knight h6 protects g8, so Kxg8 is illegal. Step 2: the only reply is Rxg8.", a=[('b3', 'g8', 'capture', 'Qg8+!'), ('h6', 'g8', 'his', 'protects')], m=[('good', 'g8'), ('bad', 'h8')]),
                  S(after(F_SMOKE2, 'g5f7'), "Step 3: Nf7# is mate. Step 4: the king h8 has no escape. The combination works.", a=[('g5', 'f7', 'jump', 'Nf7#')], m=[('good', 'f7'), ('bad', 'h8')]),
              ], 'sacrifice'),
        ]),
        ('Patterns and calculation', [
            P("Use the patterns you know\n- A combination often combines two or more patterns: removing the defender, deflection, attraction, interference, clearance, back rank.\n- Here Bxf7+ removes the defender of the queen d8 with check.\n- After Kh8, Rxd8+ wins the queen.\n- Ask: which pattern fits this position? Then calculate the line.",
              [
                  S(F_RD, "Combination with removing the defender: Bxf7+ takes the knight f7 with check. The rook d1 attacks the queen d8.", a=[('c4', 'f7', 'capture', 'Bxf7+'), ('d1', 'd8', 'threat', 'Rxd8')], m=[('good', 'f7'), ('bad', 'd8')]),
                  S(after(F_RD, 'c4f7'), "Bxf7+ removes the defender. Black must answer the check, and then Rxd8+ wins the queen.", a=[('c4', 'f7', 'capture', 'Bxf7+'), ('d1', 'd8', 'threat', 'Rxd8')], m=[('good', 'f7'), ('bad', 'd8')]),
                  S(after(F_RD, 'c4f7 g8h8'), "Rxd8+ wins the queen. The combination used one pattern: remove the defender, with check.", a=[('d1', 'd8', 'capture', 'Rxd8+')], m=[('good', 'd8'), ('bad', 'h8')]),
              ], 'advantage'),
            P("Calculate before you play\n- List the forcing moves first: checks, captures, threats.\n- For the best candidate, look at the opponent best defence, not the easy replies.\n- Count the material at the end, and check both kings for safety.\n- If the line does not win, do not play the sacrifice: play a normal good move instead.",
              [
                  S(F_RD, "Calculate: Bxf7+? Check the reply. The bishop f7 is protected by the rook f1, so Kxf7 is illegal. Kh8 is the only move.", a=[('c4', 'f7', 'capture', 'Bxf7+')], m=[('good', 'f7'), ('bad', 'g8')]),
                  S(after(F_RD, 'c4f7 g8h8'), "Rxd8+ wins the queen. The combination is sound because the defender f7 was taken with check.", a=[('d1', 'd8', 'capture', 'Rxd8+')], m=[('good', 'd8')]),
              ], 'advantage'),
        ]),
    ],
    'ex': [
        {
            't': 'Find the sacrifice square', 'kind': 'tap', 'pt': 1,
            'fen': F_SMOKE,
            'task': 'Combination: tap the square where White sacrifices the queen to start the combination.',
            'ans': ['g8'],
            'why': 'Qg8+! is the first move of the combination. The queen is protected by the knight h6, so Kxg8 is illegal. Rxg8 is forced, and then Nf7# is mate.',
            'hint': 'Look next to the Black king h8.',
        },
        {
            't': 'Play the first move of the combination', 'kind': 'move', 'pt': 2,
            'fen': F_SMOKE,
            'task': 'Find the queen sacrifice check that starts the combination.',
            'ans': ['b3g8'],
            'why': 'Qg8+! is a forcing sacrifice check. The knight h6 protects g8, so Kxg8 is illegal. The only reply is Rxg8. Then Nf7# is smothered mate.',
            'hint': 'The queen b3 goes to g8 along the long diagonal.',
        },
        {
            't': 'Finish the combination', 'kind': 'move', 'pt': 2,
            'fen': F_SMOKE2,
            'task': 'After Qg8+ Rxg8, find the mate that ends the combination.',
            'ans': ['g5f7'],
            'why': 'Nf7# checks the king h8 with the knight. The rook g8 and the pawns g7, h7 block every escape square. The combination was Qg8+! Rxg8 Nf7#: a forced mate in two moves.',
            'hint': 'The knight g5 jumps to f7.',
        },
        {
            't': 'Start the removing-the-defender combination', 'kind': 'move', 'pt': 3,
            'fen': F_RD,
            'task': 'Find the check that removes the defender f7 and starts the combination to win the queen d8.',
            'ans': ['c4f7'],
            'why': 'Bxf7+ takes the knight f7 with check. The rook f1 protects the bishop, so Kxf7 is illegal. The knight f7 was the defender of the queen d8. After Kh8, Rxd8+ wins the queen.',
            'hint': 'The bishop c4 takes on f7 with check.',
        },
        {
            't': 'Tap the queen to win', 'kind': 'tap', 'pt': 4,
            'fen': after(F_RD, 'c4f7 g8h8'),
            'task': 'After Bxf7+ Kh8, tap the Black queen that Rxd8+ wins.',
            'ans': ['d8'],
            'why': 'Rxd8+ takes the queen d8. The defender f7 was removed by Bxf7+. The combination used one pattern: remove the defender, with check. Count the material and check the losing reply before you play it.',
            'hint': 'Look on the d-file on the back rank.',
        },
    ],
    'quiz': [
        {'q': 'What is a combination?', 'opts': ['A forced series of moves, often with a sacrifice, that reaches a clear goal', 'A random trade of pieces', 'A pawn push to promotion', 'A plan for the endgame'], 'a': 0, 'why': 'A combination is a calculated line of forcing moves with a clear goal: mate, material or a draw.'},
        {'q': 'How does a combination usually start?', 'opts': ['With a forcing move: a check, a capture or a threat', 'With a quiet king move', 'With a pawn push on the wing', 'With castling'], 'a': 0, 'why': 'Forcing moves leave the opponent few replies, so the line can be calculated.'},
        {'q': 'In the lesson, what is the combination Qg8+! Rxg8 Nf7#?', 'opts': ['A sacrifice check, a forced recapture and smothered mate', 'A trade of queens', 'A pawn fork', 'A draw by stalemate'], 'a': 0, 'why': 'Qg8+! sacrifices the queen; Rxg8 is forced; Nf7# is smothered mate.'},
        {'q': 'Which pattern does Bxf7+ Kh8 Rxd8+ use?', 'opts': ['Removing the defender', 'Stalemate', 'Zugzwang', 'Under-promotion'], 'a': 0, 'why': 'Bxf7+ removes the defender of the queen d8 with check. Then Rxd8+ wins the queen.'},
        {'q': 'What should you check before you play a sacrifice in a combination?', 'opts': ['The opponent best defence and the final material count', 'Only the clock', 'Only your own pieces', 'Nothing'], 'a': 0, 'why': 'Look at the best reply, not the easy ones. Count the material at the end and check both kings.'},
        {'q': 'What should you do if the combination does not work?', 'opts': ['Do not play the sacrifice; play a normal good move', 'Play it anyway', 'Resign', 'Offer a draw'], 'a': 0, 'why': 'A combination is calculated, not hoped. If the line does not win, choose another move.'},
    ],
}
