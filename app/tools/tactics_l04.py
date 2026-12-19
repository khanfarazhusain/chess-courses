from tactics_common import P, S, after

F_LOOSE = 'r5k1/5ppp/1qn5/8/2B5/5N2/5PPP/6K1 w - - 0 1'
F_SCAN = 'r5k1/5ppp/1q6/3n4/8/5N2/5PPP/6K1 w - - 0 1'
F_OWN = '6k1/5ppp/8/8/5B2/5N2/5PPP/R2Q2K1 w - - 0 1'
F_FORK = 'r3r1k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1'

LESSON = {
    'id': 'M04',
    'part': 7,
    'title': 'Loose or Hanging Pieces (LPDO)',
    'themes': ['hangingPiece', 'fork', 'trappedPiece'],
    'sections': [
        ('The loose-piece scan', [
            P("LPDO: Loose Pieces Drop Off\n- A loose piece has no defender. A hanging piece is attacked and undefended.\n- Loose pieces lose games because they can be taken for free or forked.\n- On every move, scan both armies for loose pieces: queen, rooks, bishops, knights, pawns.",
              [
                  S(F_LOOSE, 'LPDO: loose pieces drop off. The rook a8 and the queen b6 have no defender.', m=[('bad', 'a8 b6')]),
              ], 'hangingPiece'),
            P("The LPDO scan\n- Start with the enemy queen, then rooks, bishops, knights and pawns.\n- For each piece ask: who defends it? If the list is empty, it is loose.\n- Also count attackers: a piece attacked more times than it is defended is in danger.\n- Do the same scan for your own pieces before you move.",
              [
                  S(F_LOOSE, 'Start with the queen, then rooks: the queen b6 and the rook a8 have no defender.', m=[('bad', 'a8 b6')]),
                  S(F_SCAN, 'Ask each piece: who defends it? The rook a8 and the knight d5 have no defender.', m=[('bad', 'a8 d5')]),
              ], 'hangingPiece'),
            P("Where loose pieces hide\n- A piece behind a pawn or a rook on an open file often has no defender.\n- Pieces that just moved into the attack can be loose at once.\n- A queen that attacks alone is a target: it can be chased or trapped.\n- Pawns can be loose too. A loose pawn is a cheap target for a fork or a free capture.",
              [
                  S(F_OWN, 'A piece behind its own pawns often has no defender: the bishop f4.', m=[('bad', 'f4')]),
                  S('6k1/5ppp/8/6q1/8/8/5PPP/6K1 w - - 0 1', 'A queen that attacks alone is a target: the queen g5 has no defender.', m=[('bad', 'g5')]),
              ], 'trappedPiece'),
        ]),
        ('Use loose pieces', [
            P("Attack the loose pieces\n- Attack two loose pieces with one move: a fork or double attack wins one of them.\n- Take a hanging piece for free, but check the recapture first.\n- If your own piece is loose, move it, defend it or create a bigger threat.\n- The opponent's last move usually leaves something undefended: find it.",
              [
                  S('6k1/5ppp/8/8/3q4/8/5PPP/3R2K1 w - - 0 1', 'Take a hanging piece for free: the queen d4 has no defender, so Rxd4 wins her.', a=[('d1', 'd4', 'capture', 'Rxd4')], m=[('good', 'd4')]),
                  S(F_FORK, 'One move that attacks two loose pieces wins one of them: Nc7 forks both rooks.', a=[('d5', 'c7', 'jump', 'Nc7')], m=[('good', 'c7'), ('bad', 'a8 e8')]),
              ], 'hangingPiece'),
            P("Scan routine for loose pieces\n- List the enemy pieces from highest value to lowest value.\n- Name the defender of each piece. Mark every piece with no defender.\n- Check if one move can attack two marked pieces.\n- Check your own list before you play.",
              [
                  S(F_SCAN, 'LPDO scan: queen, rooks, bishops, knights, pawns. Mark each piece with no defender.', m=[('bad', 'a8 d5')]),
                  S(F_OWN, 'Check your own army too: the bishop f4 has no defender.', m=[('bad', 'f4')]),
              ], 'hangingPiece'),
        ]),
    ],
    'ex': [
        {
            't': 'Loose pieces drop off', 'kind': 'tapset', 'pt': 1,
            'fen': 'r5k1/5ppp/1qn5/8/2B5/5N2/5PPP/6K1 w - - 0 1',
            'task': 'Spot the loose pieces. Tap every Black piece that has no defender.',
            'ans': ['a8', 'b6'],
            'why': 'The rook a8 and the queen b6 have no defender. The knight c6 is defended by the queen b6, and the pawns f7, g7 and h7 are defended by the king g8. A loose queen is the most dangerous loose piece of all.',
            'hint': 'Check the queen, the rook, the knight and the pawns one by one.',
        },
        {
            't': 'The LPDO scan', 'kind': 'tapset', 'pt': 2,
            'fen': 'r5k1/5ppp/1q6/3n4/8/5N2/5PPP/6K1 w - - 0 1',
            'task': 'Scan every Black piece. Tap each piece that has no defender.',
            'ans': ['a8', 'd5'],
            'why': 'The rook a8 and the knight d5 have no defender. The queen b6 is defended by the knight d5. The pawns f7, g7 and h7 are defended by the king g8. Loose pieces are the first target of every tactic.',
            'hint': 'Check the queen, the rook, the knight and the pawns one by one.',
        },
        {
            't': 'The lone queen', 'kind': 'tap', 'pt': 3,
            'fen': '6k1/5ppp/8/6q1/8/8/5PPP/6K1 w - - 0 1',
            'task': 'The Black queen g5 attacks alone. Tap the queen that has no defender.',
            'ans': ['g5'],
            'why': 'The queen g5 has no defender. The pawns f7 and g7 do not defend g5, and the king g8 is too far away. A queen that attacks alone is a target: it can be chased, attacked or trapped.',
            'hint': 'Look at the Black queen, then check who defends her.',
        },
        {
            't': 'Take the hanging queen', 'kind': 'move', 'pt': 4,
            'fen': '6k1/5ppp/8/8/3q4/8/5PPP/3R2K1 w - - 0 1',
            'task': 'Black\'s queen has no defender. Take it, but first check that the position is safe.',
            'ans': ['d1d4'],
            'why': 'Qd4 has no defender. White plays Rxd4 and wins the queen for a rook. Before you take a hanging piece, check that the enemy has no bigger counter-check or mate. Here Black has only the king and three pawns.',
            'hint': 'The rook d1 and the queen d4 stand on the same file.',
        },
        {
            't': 'Run the scan', 'kind': 'tapset', 'pt': 5,
            'fen': 'r5k1/5ppp/1q6/3n4/8/5N2/5PPP/6K1 w - - 0 1',
            'task': 'Run the LPDO scan again. Tap every Black piece that has no defender.',
            'ans': ['a8', 'd5'],
            'why': 'The rook a8 and the knight d5 are loose. The queen b6 is defended by the knight d5, and the pawns are defended by the king. Scan from the queen down to the pawns on every move.',
            'hint': 'Queen, rook, knight, pawns: check who defends each one.',
        },
        {
            't': 'Loose pieces in your own camp', 'kind': 'tapset', 'pt': 5,
            'fen': '6k1/8/1q6/8/5B2/5N2/5PPP/R2Q2K1 w - - 0 1',
            'task': 'Black just moved the queen to b6. Tap every White piece that has no defender.',
            'ans': ['f4'],
            'why': 'The bishop f4 has no defender. The knight f3 is defended by the pawn g2, the queen d1 and the rook a1 defend each other, and the king g1 defends f2, g2 and h2. Scan your own army together with the enemy army.',
            'hint': 'Look at the bishop, the knight, the queen, the rook and the pawns.',
        },
    ],
    'quiz': [
        {'q': 'What does LPDO stand for?', 'opts': ['Loose Pieces Drop Off', 'Long Pawns Defend Openings', 'Late Pawn Development Order', 'Loose Pieces Defend Others'], 'a': 0, 'why': 'LPDO means Loose Pieces Drop Off. A loose piece has no defender and is easily lost.'},
        {'q': 'What is the best scan order for loose pieces?', 'opts': ['Pawns, knights, bishops, rooks, queen', 'Queen, rooks, bishops, knights, pawns', 'King, queen, pawns, rooks', 'Only the enemy queen'], 'a': 1, 'why': 'Scan from the highest value piece to the lowest: queen, rooks, bishops, knights, pawns.'},
        {'q': 'A piece is attacked twice and defended once. What does that mean?', 'opts': ['It is safe', 'It is in danger', 'It is overprotected', 'It is pinned'], 'a': 1, 'why': 'More attackers than defenders means the piece can be won.'},
        {'q': 'A queen attacks alone without support. What can the opponent do?', 'opts': ['Nothing, the queen is too strong', 'Chase or trap the queen', 'Trade kings', 'Stalemate the game'], 'a': 1, 'why': 'A queen without support is a target. It can be chased or trapped.'},
        {'q': 'Two loose enemy pieces stand on the board. What is the best use of one move?', 'opts': ['Trade your queen', 'Attack both with one move', 'Push a pawn on the wing', 'Move your king to safety'], 'a': 1, 'why': 'A fork or double attack on two loose pieces wins one of them.'},
        {'q': 'Your own piece is loose and attacked. What should you do?', 'opts': ['Ignore it and attack', 'Move it, defend it, or create a bigger threat', 'Trade it for a pawn', 'Resign'], 'a': 1, 'why': 'Save the loose piece first. If you cannot, look for a bigger forcing counter-threat.'},
    ],
}
