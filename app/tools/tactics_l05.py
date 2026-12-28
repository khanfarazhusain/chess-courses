from tactics_common import P, S, after

F_BACK = '3r2k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1'
F_KNIGHT = '6k1/5ppp/2n5/4P3/3R4/8/5PPP/6K1 w - - 0 1'
F_MATE = '6k1/5ppp/8/8/4Q3/8/5PPP/6K1 w - - 0 1'
F_QUEEN = '6k1/8/8/8/6q1/8/8/3Q2K1 w - - 0 1'

LESSON = {
    'id': 'M05',
    'part': 7,
    'title': 'Safety Check',
    'themes': ['backRankMate', 'hangingPiece', 'defensiveMove'],
    'sections': [
        ('Checks, captures, threats', [
            P("Run the safety check first\n- After the opponent's move, stop and look at their threats before you start your own plan.\n- List their checks, their captures and their threats in that order.\n- A quiet move that allows a tactic can lose the game at once.",
              [
                  S(F_KNIGHT, 'After his last move, list what it attacks: the knight c6 hits the rook d4 and the pawn e5.', a=[('c6', 'd4', 'his', ''), ('c6', 'e5', 'his', '')], m=[('bad', 'd4 e5')]),
                  S(F_BACK, 'Safety check first: Black threatens Rd1 mate on the back rank.', a=[('d8', 'd1', 'threat', 'Rd1#')], m=[('bad', 'd1')]),
              ], 'hangingPiece'),
            P("Checks, captures, threats\n- Checks: every enemy check is a forcing move. Look at the king's escape squares.\n- Captures: what can capture your pieces or pawns, and what is undefended?\n- Threats: mate in one, forks, pins, back-rank mate, promotion.\n- Threats usually begin with a check or a capture. Find them before they happen.",
              [
                  S(F_BACK, 'Threats begin with checks and captures: the rook d8 threatens Rd1 mate.', a=[('d8', 'd1', 'threat', 'Rd1#')], m=[('bad', 'd1')]),
                  S(F_QUEEN, 'An enemy check comes first: the queen g4 checks the king g1.', a=[('g4', 'g1', 'check', '')], m=[('bad', 'g1')]),
              ], 'backRankMate'),
            P("Critical moment test\n- You are at a critical moment when a forcing move exists and the position can change.\n- If the opponent has a forcing threat, calculate it. Do not play a normal move.\n- If the opponent has no forcing move, play your own plan with a safe move.\n- Stop and calculate only at critical moments; use your clock where it matters.",
              [
                  S(F_MATE, 'A critical moment: a forcing move exists. Stop and calculate Qe8# before any plan.', a=[('e4', 'e8', 'pick', 'Qe8#')], m=[('good', 'e8')]),
                  S(F_BACK, 'If he has a forcing threat, calculate it. Do not play a quiet plan move.', a=[('d8', 'd1', 'threat', 'Rd1#')], m=[('bad', 'd1')]),
              ], 'mateIn1'),
        ]),
        ('King safety checks', [
            P("Back-rank and king safety checks\n- Check your back rank: can an enemy rook or queen reach it with check?\n- Check the pawn in front of your castled king (g2 or b2). Is it attacked by a queen?\n- Check your king's escape squares: does the king have luft (a free square)?\n- Make luft with h3 or a3 before trouble arrives, not after.",
              [
                  S(F_BACK, 'Check your back rank: his rook d8 wants d1. The king g1 has no free square.', a=[('d8', 'd1', 'threat', 'Rd1#')], m=[('bad', 'd1')]),
                  S(after(F_BACK, 'h2h3'), 'Make luft with h3 before trouble arrives: after ...Rd1+, the king escapes to h2.', a=[('h2', 'h3', 'pick', 'h3')], m=[('good', 'h3')]),
              ], 'backRankMate'),
            P("The safety routine before every move\n- What did their last move attack, weaken or leave undefended?\n- Do I have a loose piece now under attack?\n- Does the enemy have a check, capture or mate threat?\n- Save the piece or stop the threat first, then continue with your plan.",
              [
                  S(F_KNIGHT, 'Before every move: what did their last move attack? Save the rook d4 first.', a=[('c6', 'd4', 'his', ''), ('c6', 'e5', 'his', '')], m=[('bad', 'd4 e5')]),
                  S(after(F_KNIGHT, 'd4d1'), 'Answer the attack: Rd1 saves the rook, and then you can continue your plan.', a=[('d4', 'd1', 'pick', 'Rd1')], m=[('good', 'd1')]),
              ], 'defensiveMove'),
        ]),
    ],
    'ex': [
        {
            't': 'What did the last move attack?', 'kind': 'tapset', 'pt': 1,
            'fen': '6k1/5ppp/2n5/4P3/3R4/8/5PPP/6K1 w - - 0 1',
            'task': 'Black just played ...Nc6. Tap every White piece that the knight now attacks.',
            'ans': ['d4', 'e5'],
            'why': 'The knight c6 attacks the rook d4 and the pawn e5. The safety check finds both attacks at once. The rook is more valuable: save it, for example with Rd1 or Rd5.',
            'hint': 'A knight attacks in an L shape. Check the squares around c6.',
        },
        {
            't': 'Find the mating threat', 'kind': 'tap', 'pt': 2,
            'fen': '3r2k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1',
            'task': 'White is to move, but first run the safety check. Black threatens mate on the back rank. Tap the square where the Black rook wants to land.',
            'ans': ['d1'],
            'why': 'The rook d8 threatens ...Rd1#. The White king g1 is trapped by its own pawns f2, g2 and h2, and the rook on d1 would cover the whole first rank. Find the threat before you make a plan.',
            'hint': 'Look at the first rank around the White king.',
        },
        {
            't': 'Find the forcing move', 'kind': 'move', 'pt': 3,
            'fen': '6k1/5ppp/8/8/4Q3/8/5PPP/6K1 w - - 0 1',
            'task': 'A critical moment: a forcing move wins at once. Find the mate in one.',
            'ans': ['e4e8'],
            'why': 'Qe8# is checkmate. The queen checks along the back rank, covers f8 and h8, and the king g8 is trapped by his own pawns f7, g7 and h7. Stop and calculate forcing moves at critical moments.',
            'hint': 'Look at the back rank. Which check leaves the king no escape?',
        },
        {
            't': 'Make luft', 'kind': 'move', 'pt': 4,
            'fen': '3r2k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1',
            'task': 'Black threatens Rd1#. Find the move that gives the White king a free square (luft).',
            'ans': ['h2h3', 'g2g3'],
            'why': 'h2-h3 or g2-g3 makes luft. After ...Rd1+ the king escapes to h2 or g2. One free square stops back-rank mate. Make luft before the threat arrives, not after.',
            'hint': 'Which pawn can move to open a square next to the king?',
        },
        {
            't': 'Save the attacked rook', 'kind': 'tap', 'pt': 5,
            'fen': '6k1/5ppp/2n5/4P3/3R4/8/5PPP/6K1 w - - 0 1',
            'task': 'Run the safety routine before your plan move. Tap the White rook that the knight c6 attacks.',
            'ans': ['d4'],
            'why': 'The knight c6 attacks the rook d4. The safety routine says: first find what his last move attacked, then save the attacked piece. Here the pawn e5 is also attacked, but the rook is the more valuable piece. Rd1 or Rd5 saves it.',
            'hint': 'Look for the knight fork around c6.',
        },
    ],
    'quiz': [
        {'q': 'What is the first thing to do after the opponent moves?', 'opts': ['Start your own attack', 'List their checks, captures and threats', 'Count the pawns', 'Trade queens'], 'a': 1, 'why': 'Safety first. List the opponent\'s checks, captures and threats before you start your plan.'},
        {'q': 'What is a critical moment?', 'opts': ['Any move in the middlegame', 'A time when a forcing move exists and the position can change', 'A move near the end of the clock', 'A trade of pawns'], 'a': 1, 'why': 'At a critical moment a forcing move can change the game. Stop and calculate there.'},
        {'q': 'How do you make luft for a castled king on the kingside?', 'opts': ['Push the h-pawn to h3', 'Push the d-pawn to d4', 'Move the queen to d1', 'Trade the g-pawn'], 'a': 0, 'why': 'h3 gives the king h2 as an escape square. On the queenside, a3 is the luft move.'},
        {'q': 'What is a back-rank mate?', 'opts': ['A mate on the edge in the endgame', 'A mate on the first or eighth rank when the king is trapped by its own pawns', 'A mate by a knight in the corner', 'A mate with a pawn'], 'a': 1, 'why': 'The king is trapped behind its own pawns and is checked along the back rank.'},
        {'q': 'Opponent threats usually begin with:', 'opts': ['A quiet pawn move', 'A check or a capture', 'A king move', 'A trade offer'], 'a': 1, 'why': 'Forcing moves start threats: checks and captures come first.'},
        {'q': 'You see a good plan move, but the opponent threatens mate in one. What do you do?', 'opts': ['Play the plan move', 'Stop the mate at once', 'Offer a trade', 'Push a pawn on the other wing'], 'a': 1, 'why': 'A mate threat must be answered at once. Only look for your own forcing move if it stops the mate or mates first.'},
    ],
}
