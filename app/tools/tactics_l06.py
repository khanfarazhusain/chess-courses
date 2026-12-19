from tactics_common import P, S, after

F_CHECKFORK = '5r1k/6pp/8/4N3/8/8/5PPP/6K1 w - - 0 1'
F_MATE = '7k/1r4pp/8/8/4Q3/8/5PPP/6K1 w - - 0 1'
F_QCHECK = '2q3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1'
F_QD = '6k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - - 0 1'

LESSON = {
    'id': 'M06',
    'part': 7,
    'title': 'Forcing-Move Search and Candidate Order',
    'themes': ['fork', 'mateIn1', 'hangingPiece'],
    'sections': [
        ('Candidate order', [
            P("Forcing moves limit the reply\n- A forcing move gives the opponent few or no choices.\n- Checks, captures, threats and mate threats are forcing moves.\n- When you have a forcing move, the opponent cannot start their own plan.\n- Search for forcing moves first, quiet moves last.",
              [
                  S(F_CHECKFORK, 'Forcing moves limit the reply: Ng6+ checks the king and hits the rook f8.', a=[('e5', 'g6', 'jump', 'Ng6+')], m=[('good', 'g6'), ('bad', 'f8 h8')]),
                  S(after(F_CHECKFORK, 'e5g6 h8g8'), 'After the king moves, Nxf8 wins the rook: the check had a gain.', a=[('g6', 'f8', 'jump', 'Nxf8')], m=[('good', 'f8')]),
              ], 'fork'),
            P("Candidate order: mate, checks, captures, threats\n- Step 1: look for mate in one or two moves.\n- Step 2: list every check. Not all checks are equal; pick the best check.\n- Step 3: list every capture, starting with the most valuable.\n- Step 4: list threats: mate threats, forks, pins, promotions.\n- Try mate before material. A slower capture can wait.",
              [
                  S(F_MATE, 'Candidate order: mate first, then checks, captures, threats. Here Qe8 is mate.', a=[('e4', 'e8', 'pick', 'Qe8#')], m=[('good', 'e8')]),
              ], 'mateIn1'),
            P("Two or three candidates, then calculate\n- Choose a shortlist of two or three forcing candidates.\n- Calculate each one to a quiet position, not just one move.\n- Check the opponent's best reply in each line.\n- After you find a good move, look once more for a better one.",
              [
                  S(F_QD, 'List your checks: Qd8+ is one of them, and it is mate. Calculate the best candidate first.', a=[('d1', 'd8', 'pick', 'Qd8#')], m=[('good', 'd8')]),
                  S(after(F_QD, 'd1d8'), 'After Qd8 the king g8 has no escape: mate ends the game at once.', a=[('d1', 'd8', 'pick', 'Qd8#')], m=[('good', 'd8')]),
              ], 'mateIn1'),
        ]),
        ('Forcing moves need a purpose', [
            P("A forcing move needs a gain\n- A check that gains nothing wastes time and may lose the initiative.\n- The gain can be material, a safe square, an open line, a weakness or a mate threat.\n- If a forcing move gains nothing, compare it with a quiet move that improves your worst piece.\n- Forcing move first, but only with a purpose.",
              [
                  S(F_QCHECK, 'A check with a purpose: Ne7+ checks the king g8 and attacks the loose queen c8.', a=[('d5', 'e7', 'jump', 'Ne7+')], m=[('good', 'e7'), ('bad', 'c8')]),
                  S(after(F_QCHECK, 'd5e7 g8f8'), 'After the king moves, Nxc8 wins the queen: the forcing move had a gain.', a=[('e7', 'c8', 'jump', 'Nxc8')], m=[('good', 'c8')]),
              ], 'fork'),
            P("Scan routine for forcing moves\n- Find all your checks. Check each from the enemy king's side: escape squares, blocks, captures.\n- Find all your captures. Count attackers and real defenders.\n- Find all mate threats and promotion threats.\n- Play the forcing move that gains the most, or the mate.",
              [
                  S(F_CHECKFORK, 'Scan: all checks, all captures, all mate threats. Ng6+ checks and hits the rook f8.', a=[('e5', 'g6', 'jump', 'Ng6+')], m=[('good', 'g6'), ('bad', 'f8')]),
                  S(F_QCHECK, 'Check each candidate from his side: escapes, blocks, captures. Ne7+ wins the queen.', a=[('d5', 'e7', 'jump', 'Ne7+')], m=[('good', 'e7'), ('bad', 'c8')]),
              ], 'fork'),
        ]),
    ],
    'ex': [
        {
            't': 'Forcing move first', 'kind': 'move', 'pt': 1,
            'fen': '5r1k/6pp/8/4N3/8/8/5PPP/6K1 w - - 0 1',
            'task': 'Find the strongest check. It must also gain something.',
            'ans': ['e5g6'],
            'why': 'Ng6+ checks the king h8 and attacks the rook f8 at the same time. After the king moves, Nxf8 wins the exchange: a rook for a knight. The check gains material, so it is the best forcing move.',
            'hint': 'Which knight jump checks h8 and also looks at f8?',
        },
        {
            't': 'Mate before material', 'kind': 'move', 'pt': 2,
            'fen': '7k/1r4pp/8/8/4Q3/8/5PPP/6K1 w - - 0 1',
            'task': 'List your candidates: checks, captures, threats. Find the forcing move that ends the game.',
            'ans': ['e4e8'],
            'why': 'Qe8# is checkmate. The queen covers g8 and h8 on the back rank, and the king h8 is blocked by his own pawns g7 and h7. The rook b7 cannot capture or block. Mate comes first in the candidate order.',
            'hint': 'Look for a check on the back rank.',
        },
        {
            't': 'Find the mate in one', 'kind': 'move', 'pt': 3,
            'fen': '6k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - - 0 1',
            'task': 'List your checks. Find the mate in one.',
            'ans': ['d1d8'],
            'why': 'Qd8# is checkmate. The queen checks along the back rank and covers f8 and h8. The king g8 is trapped by his own pawns f7, g7 and h7. No piece can capture the queen or block the check.',
            'hint': 'The queen moves up the open d-file to the back rank.',
        },
        {
            't': 'Check and win the queen', 'kind': 'move', 'pt': 4,
            'fen': '2q3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1',
            'task': 'Find the check that wins the loose queen.',
            'ans': ['d5e7'],
            'why': 'Ne7+ checks the king g8 and attacks the queen c8. The knight on e7 cannot be captured at once. After the king moves, Nxc8 wins the queen. A check that attacks a loose piece is a top forcing move.',
            'hint': 'The knight must land on a square that checks g8 and looks at c8.',
        },
        {
            't': 'The scan routine', 'kind': 'tap', 'pt': 5,
            'fen': '5r1k/6pp/8/4N3/8/8/5PPP/6K1 w - - 0 1',
            'task': 'Scan the forcing moves. Tap the square where the knight lands to check the king and attack the rook.',
            'ans': ['g6'],
            'why': 'Ng6+ is a check and an attack on the rook f8. Scan all checks first, then captures, then threats. The forcing move that gains the most is the best candidate.',
            'hint': 'A knight move from e5 that gives check to h8.',
        },
    ],
    'quiz': [
        {'q': 'What is the right candidate order?', 'opts': ['Threats, checks, captures, mate', 'Mate, checks, captures, threats', 'Captures, threats, checks, mate', 'Quiet moves, then checks'], 'a': 1, 'why': 'Try mate first, then checks, then captures, then threats.'},
        {'q': 'Why are forcing moves strong?', 'opts': ['They give the opponent many choices', 'They limit the opponent\'s replies', 'They always win a pawn', 'They avoid calculation'], 'a': 1, 'why': 'A forcing move leaves the opponent few replies, so they cannot start their own plan.'},
        {'q': 'What must a forcing move also have?', 'opts': ['A gain: material, a line, a square, a weakness or a mate threat', 'A pawn move behind it', 'A trade of queens', 'A long think'], 'a': 0, 'why': 'A check that gains nothing wastes time. A forcing move needs a purpose.'},
        {'q': 'Are all checks equal?', 'opts': ['Yes, every check is best', 'No, pick the best check', 'Yes, checks always win', 'No, checks are always bad'], 'a': 1, 'why': 'Some checks lose time or drive the king to a safe square. Pick the check that gains the most.'},
        {'q': 'How many candidates should you calculate?', 'opts': ['Every legal move', 'Two or three forcing candidates', 'Only one move', 'Ten or more quiet moves'], 'a': 1, 'why': 'A shortlist of two or three forcing candidates is enough. Calculate each to a quiet position.'},
        {'q': 'You find mate in one and also a capture of the enemy queen. What do you play?', 'opts': ['The queen capture', 'The mate', 'A check that gains nothing', 'A pawn move'], 'a': 1, 'why': 'Mate ends the game at once. Try mate before material.'},
    ],
}
