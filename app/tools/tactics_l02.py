from tactics_common import P, S, after

F_TWO = '2r3k1/p4ppp/8/8/8/2N2N2/5PPP/6K1 w - - 0 1'
F_THREE = '3q2k1/5ppp/8/8/2B5/2N2N2/5PPP/6K1 w - - 0 1'
F_QR = '2r3k1/2q2ppp/8/8/8/2N5/5PPP/3RR1K1 w - - 0 1'
F_LOOSE = 'r5k1/5ppp/1qn5/8/2B5/5N2/5PPP/6K1 w - - 0 1'

LESSON = {
    'id': 'M02',
    'part': 7,
    'title': 'Material Imbalances',
    'themes': ['fork', 'hangingPiece', 'middlegame'],
    'sections': [
        ('Equal points, different armies', [
            P("Equal points do not mean equal positions\n- Two minor pieces (6) against a rook and pawn (6) are equal on the table, but not on the board.\n- Three minor pieces (9) against a queen (9) are also equal in points and very different in play.\n- An imbalance is a difference in piece types. Every imbalance has a plan for each side.",
              [
                  S(F_TWO, 'Two knights (6) and a rook with a pawn (6): equal points, different armies.', m=[('lt', 'c3 f3'), ('dk', 'c8 a7')]),
                  S(F_THREE, 'Three minor pieces (9) against a queen (9): equal points, very different play.', m=[('lt', 'c4 c3 f3'), ('dk', 'd8')]),
              ], 'middlegame'),
            P("Two minor pieces against rook and pawn\n- The side with two minor pieces wants open lines, active squares and the bishop pair.\n- The side with rook and pawn wants a closed board, safe squares and a passed pawn on one wing.\n- Do not trade your minors for the rook too early. Use the bishop pair to attack the pawn first.",
              [
                  S(F_TWO, 'The knights want open lines and targets: the pawn a7 and the rook c8 are loose.', a=[('c3', 'b5', 'jump', 'Nb5')], m=[('bad', 'a7 c8'), ('good', 'c3 f3')]),
              ], 'hangingPiece'),
            P("Three minor pieces against the queen\n- The queen is strong when it can check and fork loose pieces.\n- Three minors are strong when they stand together, protect each other and cover the squares around their king.\n- Against a queen: keep every piece defended and trade the queen when you can. With the queen: look for checks, forks and loose pieces.",
              [
                  S(F_THREE, 'Three minors stand together and protect each other: the queen has no loose target here.', m=[('good', 'c4 c3 f3')]),
              ], 'middlegame'),
        ]),
        ('Plans for each army', [
            P("Queen against rooks and pieces\n- The queen wins when the enemy pieces do not protect each other. Look for forks and checks on loose pieces.\n- Rooks and minors win when they use open files and force the queen to move again and again.\n- Count targets, not points: how many loose pieces can each side hit?",
              [
                  S(F_QR, 'Queen and rook against two rooks and a knight: look for loose pieces and open files.', a=[('d1', 'd7', 'threat', 'Rd7')], m=[('good', 'd1 e1'), ('bad', 'c7')]),
                  S(after(F_QR, 'd1d7'), 'The rook d7 attacks the queen c7: the side with rooks wants open files and targets.', a=[('d1', 'd7', 'pick', 'Rd7')], m=[('bad', 'c7')]),
              ], 'fork'),
            P("How to read an imbalance\n- Name the pieces on both sides: how many queens, rooks, bishops, knights and pawns?\n- Ask who has the better targets: open files, weak pawns, loose pieces, exposed king.\n- Choose the plan that fits your own army, not the plan that fits the table of values.",
              [
                  S(F_QR, 'Name the pieces: queen + rook against two rooks + knight. Then ask who has the better targets.', m=[('lt', 'd1 e1 c3'), ('dk', 'c8 c7')]),
              ], 'middlegame'),
            P("Scan routine for imbalances\n- After every trade, stop and name the new imbalance.\n- Ask: does my side prefer open lines or a closed board?\n- Ask: does the enemy have loose pieces or a safe king?\n- Do not trade away the piece type that makes your side strong.",
              [
                  S(F_LOOSE, 'After every trade, name the loose pieces before you choose a plan: a8 and b6 have no defender.', m=[('bad', 'a8 b6')]),
              ], 'capturingDefender'),
        ]),
    ],
    'ex': [
        {
            't': 'Two minor pieces', 'kind': 'tapset', 'pt': 1,
            'fen': '2r3k1/p4ppp/8/8/8/2N2N2/5PPP/6K1 w - - 0 1',
            'task': 'Equal points: two knights (6) against a rook and pawn (6). Tap both White minor pieces.',
            'ans': ['c3', 'f3'],
            'why': 'The two knights on c3 and f3 are White\'s 6 points. Black has a rook c8 (5) and a pawn a7 (1), also 6 points. Equal points, different armies: the knights want open lines, Black wants a closed board and a safe rook.',
            'hint': 'A knight is worth 3 points and moves in an L shape.',
        },
        {
            't': 'Targets for the minors', 'kind': 'move', 'pt': 2,
            'fen': '2r3k1/p4ppp/8/8/8/2N2N2/5PPP/6K1 w - - 0 1',
            'task': 'Two minor pieces want targets. Find the knight move from c3 that attacks the pawn a7.',
            'ans': ['c3b5'],
            'why': 'Nb5 attacks the loose pawn a7. The rook c8 is loose too, so the knights have targets. The side with two minor pieces wants open lines and loose targets on the other side.',
            'hint': 'From b5, the knight looks at a7.',
        },
        {
            't': 'Three minors against the queen', 'kind': 'move', 'pt': 3,
            'fen': '6k1/2r2ppp/3q4/8/8/2N5/5PPP/6K1 w - - 0 1',
            'task': 'The queen is strong only while the pieces are loose. Find the knight fork that attacks the queen d6 and the rook c7.',
            'ans': ['c3b5'],
            'why': 'Nb5 forks the queen d6 and the rook c7. Black can save only one piece. Coordinated minor pieces beat a lonely queen because the queen cannot defend everything at once.',
            'hint': 'Find the square where the knight hits both the queen and the rook.',
        },
        {
            't': 'Queen beats loose pieces', 'kind': 'move', 'pt': 4,
            'fen': '6k1/6pp/2n5/8/8/8/5PPP/3Q2K1 w - - 0 1',
            'task': 'The queen side can win a piece here. Find the check that attacks the loose knight c6 at the same time.',
            'ans': ['d1d5'],
            'why': 'Qd5+ checks the king g8 along the diagonal d5-e6-f7-g8 and attacks the loose knight c6. Black must answer the check first. Then Qxc6 wins the knight. A queen against pieces wins when the pieces do not protect each other.',
            'hint': 'Put the queen on a square that looks at g8 and at c6.',
        },
        {
            't': 'Who has the queen?', 'kind': 'tap', 'pt': 5,
            'fen': '2r3k1/2q2ppp/8/8/8/2N5/5PPP/3RR1K1 w - - 0 1',
            'task': 'Read the imbalance. Tap the Black queen.',
            'ans': ['c7'],
            'why': 'Black has a queen and a rook (14 points); White has two rooks and a knight (13 points). The difference is small but White wants open lines and trades, while Black wants loose pieces and forks for the queen.',
            'hint': 'The queen is the strongest piece on the board.',
        },
        {
            't': 'Scan the loose pieces', 'kind': 'tapset', 'pt': 6,
            'fen': 'r5k1/5ppp/2n5/8/2B5/8/1B3PPP/6K1 w - - 0 1',
            'task': 'White has two active bishops against a rook, a knight and three pawns. Tap every undefended Black piece.',
            'ans': ['a8', 'c6'],
            'why': 'The rook a8 and the knight c6 have no defender. The pawns f7, g7 and h7 are defended by the king g8. White is behind in points, but the two active bishops and the loose Black pieces give White the better targets.',
            'hint': 'Check the rook, the knight and the pawns one by one.',
        },
    ],
    'quiz': [
        {'q': 'Two minor pieces against a rook and pawn: which side wants open lines?', 'opts': ['The side with the rook and pawn', 'The side with the two minor pieces', 'Both sides want a closed board', 'Neither side cares about lines'], 'a': 1, 'why': 'Bishops and knights need open lines and active squares. The rook and pawn side prefers a closed board with a fixed target.'},
        {'q': 'Three minor pieces against the queen: what must the minor piece side avoid?', 'opts': ['Protecting each other', 'Loose pieces and forks', 'Trading the queen', 'Safe king squares'], 'a': 1, 'why': 'A queen lives on forks and loose pieces. Coordinate the minors and keep every piece defended.'},
        {'q': 'In a queen against pieces position, when is the queen strongest?', 'opts': ['When the enemy pieces are loose and the king is exposed', 'When the board is closed and every piece is defended', 'When the queen is traded', 'When the enemy has the bishop pair'], 'a': 0, 'why': 'The queen needs targets: loose pieces, checks and an open king.'},
        {'q': 'What should you do after every exchange?', 'opts': ['Count only the pawns', 'Name the new imbalance and check the plan', 'Trade queens immediately', 'Push the king forward'], 'a': 1, 'why': 'Every trade changes the army. Name the new imbalance and choose the plan that fits it.'},
        {'q': 'Equal points on both sides means:', 'opts': ['The position is equal', 'Each side has a different army and a different plan', 'The game is a draw', 'No tactics are possible'], 'a': 1, 'why': 'Equal points do not mean equal play. Piece types decide which plan works.'},
        {'q': 'What is the best defence when you face a queen with pieces?', 'opts': ['Keep pieces defended and trade the queen', 'Spread your pieces out alone', 'Move the king into the centre', 'Trade all your pawns'], 'a': 0, 'why': 'Loose pieces are queen targets. Protect each other and trade the queen when possible.'},
    ],
}
