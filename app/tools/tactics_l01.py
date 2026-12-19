from tactics_common import P, S, after

F_FORK = 'r3r1k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1'
F_ITAL = 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 1'
F_MATE = 'rr1q2k1/5ppp/4N2Q/8/8/8/5PPP/6K1 w - - 0 1'
F_SAC = '4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w - - 0 1'

LESSON = {
    'id': 'M01',
    'part': 7,
    'title': 'Limits of the Point Count',
    'themes': ['hangingPiece', 'fork', 'sacrifice'],
    'sections': [
        ('Points are a guide, not a law', [
            P("Material counts only what is on the board\n- Values: pawn 1, knight 3, bishop 3, rook 5, queen 9. The king has no value because mate ends the game.\n- A piece is worth the squares it can use. A rook on an open file can be worth more than a queen with no targets.\n- An active piece attacks targets, restricts the enemy and defends key squares. A passive piece only uses one square.",
              [
                  S(F_FORK, 'The table says knight 3 and rook 5, but this knight attacks both rooks at once.', a=[('d5', 'c7', 'jump', 'Nc7')], m=[('good', 'c7'), ('bad', 'a8 e8')]),
                  S(after(F_FORK, 'd5c7'), 'After Nc7 the knight forks both rooks: the squares it reaches beat the table of values.', a=[('d5', 'c7', 'jump', 'Nc7')], m=[('good', 'c7'), ('bad', 'a8 e8')]),
              ], 'hangingPiece'),
            P("Count activity before material\n- How many safe squares does the piece control?\n- Does it attack a loose piece or the enemy king?\n- Does it defend a key square or block an enemy plan?\n- A piece with no targets is a spectator, even when its value is high.",
              [
                  S(F_ITAL, 'Count activity: the bishop c4 points at f7, and both sides fight for the centre.', a=[('c4', 'f7', 'threat', 'f7')], m=[('hl', 'd4 e4 d5 e5'), ('good', 'c4')]),
              ], 'middlegame'),
            P("The point count is the last test\n- Check forcing moves first: mate, checks, captures and threats.\n- If no forcing move exists, then count material and compare the positions.\n- The count tells you who is ahead in a quiet position. It never decides a forcing line for you.",
              [
                  S('7k/1r4pp/8/8/4Q3/8/5PPP/6K1 w - - 0 1', 'Try mate, checks, captures and threats first; only then compare material.', a=[('e4', 'e8', 'pick', 'Qe8#')], m=[('good', 'e8')]),
              ], 'mateIn1'),
        ]),
        ('Mate ends the count', [
            P("Checkmate stops all counting\n- When the king is mated, the game ends at once.\n- A queen and two rooks that stand far away cannot help a mated king.\n- Always scan for mate before you count material. A mate in one beats winning a queen.",
              [
                  S(F_MATE, 'White is far behind in material, but Qxg7 is mate at once.', a=[('h6', 'g7', 'pick', 'Qxg7#')], m=[('good', 'g7')]),
                  S(after(F_MATE, 'h6g7'), 'The knight e6 protects the queen g7, so the king cannot take. Mate ends the count.', a=[('h6', 'g7', 'pick', 'Qxg7#')], m=[('good', 'g7'), ('bad', 'g8')]),
              ], 'mateIn1'),
            P("Sacrifices need calculation\n- A sacrifice gives material for a bigger gain: mate, a winning attack or a winning ending.\n- Do not sacrifice by hope. Count the forced replies and check the final position.\n- If the line is not clear, keep your material and improve your worst piece instead.",
              [
                  S(F_SAC, 'Qb8+! is a queen sacrifice that pulls the knight away from d7.', a=[('b3', 'b8', 'pick', 'Qb8+!')], m=[('good', 'b8')]),
                  S(after(F_SAC, 'b3b8 d7b8'), 'After Nxb8, Rd8 is mate. A sacrifice is good only when the forced line wins.', a=[('d1', 'd8', 'pick', 'Rd8#')], m=[('good', 'd8')]),
              ], 'sacrifice'),
            P("The scan routine\n- Step 1: list the opponent's checks, captures and threats.\n- Step 2: list your checks, captures and threats.\n- Step 3: look for mate in one or two moves.\n- Step 4: only now compare material and activity.",
              [
                  S('r5k1/5ppp/1q6/3n4/8/5N2/5PPP/6K1 w - - 0 1', 'Step 1: scan his loose pieces and threats.', m=[('bad', 'a8 d5')]),
                  S('7k/1r4pp/8/8/4Q3/8/5PPP/6K1 w - - 0 1', 'Step 2: list your forcing moves. Mate comes first: Qe8#.', a=[('e4', 'e8', 'pick', 'Qe8#')], m=[('good', 'e8')]),
              ], 'hangingPiece'),
        ]),
    ],
    'ex': [
        {
            't': 'A knight beats two rooks', 'kind': 'move', 'pt': 1,
            'fen': 'r3r1k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1',
            'task': 'The count says the knight is worth less than the rooks. Find the move that uses the knight\'s squares.',
            'ans': ['d5c7'],
            'why': 'Nc7 attacks both rooks a8 and e8 at once. Black can save only one rook. The low-value knight wins a rook because of the fork square. Squares used matter more than the table of values.',
            'hint': 'Find the square where the knight hits both rooks.',
        },
        {
            't': 'Count activity', 'kind': 'tap', 'pt': 2,
            'fen': 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 1',
            'task': 'Count activity before points. Tap the Black pawn that the bishop c4 attacks.',
            'ans': ['f7'],
            'why': 'The bishop c4 attacks f7 along the diagonal c4-d5-e6-f7. The pawn f7 is defended by the king g8, so it is a target, not a free pawn. A piece is worth the squares it can use: the active bishop c4 already makes Black watch f7.',
            'hint': 'Follow the diagonal from c4 up to the right.',
        },
        {
            't': 'Point count last', 'kind': 'move', 'pt': 3,
            'fen': '7k/1r4pp/8/8/4Q3/8/5PPP/6K1 w - - 0 1',
            'task': 'Try mate, checks, captures and threats before you count. Find the move that ends the game.',
            'ans': ['e4e8'],
            'why': 'Qe8# is checkmate. The pawns g7 and h7 block the king h8, the queen covers g8 and the rook b7 cannot help. Mate comes before any material count.',
            'hint': 'Look for a check on the back rank.',
        },
        {
            't': 'Mate beats the count', 'kind': 'move', 'pt': 4,
            'fen': 'rr1q2k1/5ppp/4N2Q/8/8/8/5PPP/6K1 w - - 0 1',
            'task': 'White is far behind in material. Find the move that ends the game at once.',
            'ans': ['h6g7'],
            'why': 'Qxg7# is checkmate. The queen on g7 is protected by the knight e6, so Kxg7 is illegal. The king g8 has no escape: f8 is covered by the queen g7 and the knight e6, h8 is covered by the queen g7, and f7, g7 and h7 are blocked or captured. The black rooks and queen cannot help. Mate ends the count.',
            'hint': 'Look at the pawn in front of the Black king. Which piece protects the landing square?',
        },
        {
            't': 'The queen sacrifice', 'kind': 'move', 'pt': 5,
            'fen': '4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w - - 0 1',
            'task': 'White is behind in material. Find the queen sacrifice that starts a forced mate.',
            'ans': ['b3b8'],
            'why': 'Qb8+! sacrifices the queen. Nxb8 is forced: the bishop g5 covers e7, the queen controls d8 and no piece can block. Then Rd8 is mate: the bishop g5 protects d8, the king e8 has no square and the knight on b8 cannot help. The sacrifice wins because every reply is forced.',
            'hint': 'Which square on the back rank gives check and pulls the knight away from d7?',
        },
        {
            't': 'Scan the loose pieces', 'kind': 'tapset', 'pt': 6,
            'fen': 'r5k1/5ppp/2n5/8/3Q4/8/5PPP/6K1 w - - 0 1',
            'task': 'Points do not protect a piece. Tap every Black piece that has no defender.',
            'ans': ['a8', 'c6'],
            'why': 'The rook a8 and the knight c6 have no defender. They are loose and can be attacked for free. The pawns f7, g7 and h7 are defended by the king g8. Scan for loose pieces on every move.',
            'hint': 'Check the rook, the knight and the pawns one by one.',
        },
    ],
    'quiz': [
        {'q': 'What is a piece really worth?', 'opts': ['Its point value only', 'The squares it can use safely', 'The number of times it moved', 'Its distance from the king'], 'a': 1, 'why': 'Points are a guide. The real value comes from activity: the safe squares a piece controls and the targets it attacks.'},
        {'q': 'Which move should you check first?', 'opts': ['A capture of a defended pawn', 'A checkmate move', 'A pawn push on the wing', 'A trade of queens'], 'a': 1, 'why': 'Mate ends the game at once. Search for mate before checks, captures and threats.'},
        {'q': 'White is down a queen but can checkmate in one. What should White do?', 'opts': ['Save the queen', 'Push a pawn', 'Play the mate', 'Offer a trade'], 'a': 2, 'why': 'A mate ends the game at once. Material count does not matter after checkmate.'},
        {'q': 'What does the point count tell you?', 'opts': ['Who is ahead in a quiet position', 'The exact move to play', 'The result of a forcing line', 'Which pieces are pinned'], 'a': 0, 'why': 'The count compares material when no forcing move decides the position.'},
        {'q': 'What is a spectator piece?', 'opts': ['A piece that gives check', 'A piece with no targets or activity', 'A piece that defends the king', 'A rook on an open file'], 'a': 1, 'why': 'A passive piece with no targets does not help, even if its point value is high.'},
        {'q': 'Two rooks and a queen stand far from their king while the enemy gives mate. What happens?', 'opts': ['The rooks win the ending', 'The count still decides', 'The mate ends the game at once', 'The queen can always defend'], 'a': 2, 'why': 'Checkmate ends the game. Offside material cannot help a mated king.'},
    ],
}
