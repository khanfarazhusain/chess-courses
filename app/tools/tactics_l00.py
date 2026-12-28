from tactics_common import P, S, after

F_MID = 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 1'

LESSON = {
    'id': 'M00',
    'part': 6,
    'title': 'Middlegame Roadmap: From Opening to Battle',
    'themes': ['fork', 'hangingPiece', 'middlegame'],
    'sections': [
        ('Where you are', [
            P("The opening is done\n- Most pieces are developed, your king is safe and your rooks are connected.\n- The opening goals are complete. Now play the position, not a memory line.\n- The middlegame has two jobs: make a plan and find tactics.\n- A plan gives your moves a target. Tactics win material and mate.",
              [
                  S(F_MID, 'The opening is done: pieces are out, the king is castled, the rooks are connected.', m=[('hl', 'd4 e4 d5 e5')]),
                  S(F_MID, 'Now look for targets: the pawn f7, loose pieces and weak squares.', a=[('c4', 'f7', 'threat', 'look')], m=[('hl', 'f7')]),
              ], 'middlegame'),
            P("What the middlegame teaches\n- Tactics (Part 7): patterns that win material, from double attack to combinations.\n- Mates (Part 8): mating nets and 37 named mate patterns.\n- Calculation (Part 9): verify every forcing line before you trust it.\n- Positional play (Parts 10-12): pawn structures, good pieces, weak squares, space and exchanges.\n- King attack and plans (Parts 13-14): attack the king and turn small edges into wins.\n- The Every-Move Checklist comes last. It joins all the parts into one routine.",
              [
                  S('7k/1r4pp/8/8/4Q3/8/5PPP/6K1 w - - 0 1', 'Tactics come first: here Qe8 is mate at once.', a=[('e4', 'e8', 'pick', 'Qe8#')], m=[('good', 'e8')]),
                  S('6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1', 'A plan gives your moves a target: the open e-file ends in Re8#.', a=[('e1', 'e8', 'pick', 'Re8#')], m=[('good', 'e8')]),
              ], 'mateIn1'),
        ]),
        ('Your study path', [
            P("Study order\n- Start with Part 7 Tactics: patterns that win material.\n- Then Part 8 Mates, then Part 9 Calculation.\n- Then Parts 10-12 Positional play, Part 13 Attacking the King and Part 14 Planning.\n- Do not skip the practice tasks. Recognition grows by doing, not by reading only.",
              [
                  S('r3r1k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1', 'Part 7 starts with patterns: a knight fork wins a whole rook.', a=[('d5', 'c7', 'jump', 'Nc7')], m=[('good', 'c7'), ('bad', 'a8 e8')]),
              ], 'fork'),
            P("How to use a lesson\n- Read each point in small steps. Do not rush.\n- On the board, tap or play the answer before you read why. Trying first builds the pattern.\n- Say the recognition trick out loud: what scan makes this idea visible?\n- Take the quiz without notes. 100% gives three stars.\n- Revise your cards daily. Spaced recall makes the scan fast in a real game.",
              [
                  S('6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', 'On the board, find the move first: Rd8 is mate, so tap d8.', a=[('d1', 'd8', 'pick', 'Rd8#')], m=[('good', 'd8')]),
                  S('r3r1k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1', 'Say the trick out loud: both rooks stand on the same colour, one knight move from c7.', a=[('d5', 'c7', 'jump', 'Nc7')], m=[('bad', 'a8 e8')]),
              ], 'fork'),
            P("The scan routine you will use\n- Step 1: safety check. List the opponent's checks, captures and threats.\n- Step 2: your forcing moves. Mate, checks, captures, threats.\n- Step 3: if nothing forces, check structure, weak squares, worst piece and plan.\n- Step 4: before you move, check your own king, back rank and loose pieces.\n- Every tactic in this course fits inside this one routine.",
              [
                  S('r5k1/5ppp/1q6/3n4/8/5N2/5PPP/6K1 w - - 0 1', 'Step 1: scan for loose pieces. The rook a8 and the knight d5 have no defender.', m=[('bad', 'a8 d5')]),
                  S('7k/1r4pp/8/8/4Q3/8/5PPP/6K1 w - - 0 1', 'Step 2: list your forcing moves. Mate comes first: Qe8#.', a=[('e4', 'e8', 'pick', 'Qe8#')], m=[('good', 'e8')]),
              ], 'hangingPiece'),
            P("Rules of the middlegame\n- A forcing move beats a quiet plan.\n- A loose piece loses games. Scan for loose pieces every move.\n- Every move needs a target and a purpose.\n- Memorize triggers, not long lines. The trigger tells you when to calculate.",
              [
                  S('6k1/5ppp/8/8/5B2/5N2/5PPP/R2Q2K1 w - - 0 1', 'A loose piece loses games: the bishop f4 has no defender.', m=[('bad', 'f4')]),
                  S('7k/1r4pp/8/8/4Q3/8/5PPP/6K1 w - - 0 1', 'A forcing move beats a quiet plan: Qe8 is mate.', a=[('e4', 'e8', 'pick', 'Qe8#')], m=[('good', 'e8')]),
              ], 'hangingPiece'),
        ]),
    ],
    'ex': [
        {
            't': 'The opening is done', 'kind': 'tapset', 'pt': 1,
            'fen': 'r4rk1/ppp2ppp/2n5/3q4/8/2N5/PPP2PPP/R1BQ1RK1 w - - 0 1',
            'task': 'The opening is done. Scan Black\'s army: tap every Black piece that has no defender.',
            'ans': ['a8', 'd5'],
            'why': 'The rook a8 and the queen d5 have no defender. The rook f8 is defended by the king g8, the knight c6 is defended by the queen d5, and the pawns a7, b7, c7, f7, g7 and h7 defend each other. Loose pieces are the first target of the middlegame.',
            'hint': 'Check the queen, both rooks, the knight and the pawns one by one.',
        },
        {
            't': 'Mate first', 'kind': 'move', 'pt': 2,
            'fen': '7k/1r4pp/8/8/4Q3/8/5PPP/6K1 w - - 0 1',
            'task': 'Find the forcing move that ends the game at once. Try mate before material.',
            'ans': ['e4e8'],
            'why': 'Qe8# is checkmate. The queen checks along the back rank. The king h8 cannot move: g8 is covered by the queen, and g7 and h7 are blocked by his own pawns. The rook b7 cannot block or capture. Mate ends the game before any material count.',
            'hint': 'Look at the back rank around the Black king.',
        },
        {
            't': 'Patterns first', 'kind': 'move', 'pt': 3,
            'fen': 'r3r1k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1',
            'task': 'Part 7 starts with patterns. Find the knight fork that wins a rook.',
            'ans': ['d5c7'],
            'why': 'Nc7 attacks the rooks a8 and e8 at the same time. Both rooks are on the same colour and the knight fork square c7 is one knight move from both. Black can save only one rook.',
            'hint': 'Which square is one knight move from both rooks?',
        },
        {
            't': 'Try the move first', 'kind': 'tap', 'pt': 4,
            'fen': '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
            'task': 'Try the board first. Tap the square where the rook lands to give mate.',
            'ans': ['d8'],
            'why': 'Rd8 is checkmate. The rook on d8 checks along the back rank and covers f8 and h8. The king g8 is trapped by his own pawns f7, g7 and h7.',
            'hint': 'The rook moves along the open d-file to the back rank.',
        },
        {
            't': 'The LPDO scan', 'kind': 'tapset', 'pt': 5,
            'fen': 'r5k1/5ppp/1q6/3n4/8/5N2/5PPP/6K1 w - - 0 1',
            'task': 'Start the routine: scan every Black piece. Tap each piece that has no defender.',
            'ans': ['a8', 'd5'],
            'why': 'The rook a8 and the knight d5 have no defender. The queen b6 is defended by the knight d5. The pawns f7, g7 and h7 are defended by the king g8. Loose pieces are the first target of every tactic.',
            'hint': 'Check the queen, the rook, the knight and the pawns one by one.',
        },
        {
            't': 'Your own loose piece', 'kind': 'tap', 'pt': 6,
            'fen': '6k1/5ppp/8/8/5B2/5N2/5PPP/R2Q2K1 w - - 0 1',
            'task': 'A loose piece loses games. Tap the White piece that has no defender.',
            'ans': ['f4'],
            'why': 'The bishop f4 has no defender. The knight f3 is defended by the pawn g2, the queen d1 and the rook a1 defend each other, and the king g1 defends f2, g2 and h2. Scan your own army together with the enemy army.',
            'hint': 'Look at the bishop, the knight, the queen, the rook and the pawns.',
        },
    ],
    'quiz': [
        {'q': 'What are the two jobs of the middlegame?', 'opts': ['Develop pieces and castle', 'Make a plan and find tactics', 'Trade queens and push pawns', 'Learn opening lines by memory'], 'a': 1, 'why': 'The opening develops and castles. The middlegame is the phase of plans and tactics.'},
        {'q': 'What do you check first after the opponent moves?', 'opts': ['Your own attacking plan', 'The opponent\'s checks, captures and threats', 'The material count', 'Your pawn structure'], 'a': 1, 'why': 'Safety first. List the opponent\'s forcing moves before you start your own plan.'},
        {'q': 'What does a forcing move do?', 'opts': ['It gives the opponent many choices', 'It limits the opponent\'s replies', 'It always wins material', 'It avoids all trades'], 'a': 1, 'why': 'A check, capture, threat or mate threat forces a reply, so the opponent has no time for their own plan.'},
        {'q': 'What should you do before you read the answer of an example?', 'opts': ['Memorize the answer', 'Skip it and read the quiz', 'Try the answer on the board first', 'Count the pieces only'], 'a': 2, 'why': 'Trying first makes your brain search for the pattern. The answer then sticks much better.'},
        {'q': 'How does lesson revision work in this course?', 'opts': ['One test at the end of the year', 'Cards come back after 1 day, 3 days, then later', 'You repeat the whole course every day', 'Revision is not needed if you pass the quiz'], 'a': 1, 'why': 'Every point and example becomes a revision card with a growing gap, so memory stays strong.'},
        {'q': 'What starts a tactic in the middlegame?', 'opts': ['A loose piece, a king weakness or a forcing move', 'A quiet pawn push', 'A trade of rooks', 'Waiting for the endgame'], 'a': 0, 'why': 'Tactics start from loose pieces, an exposed king and forcing moves such as checks, captures and threats.'},
    ],
}
