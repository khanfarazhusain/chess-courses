"""M07 Double Attack. Real positions: Lichess puzzle database (CC0)."""
from tactics_common import P, R, X, Q, after

A_MATE = 'rnbq1rk1/p1p2pp1/1p2p2p/8/3P4/3B1N2/P1P1QPPP/R3K2R w KQ - 0 13'       # Qe4: mate h7 + rook a8
A_MATE2 = 'r2q1rk1/pbp1p2p/1p1p2p1/3P1pN1/1PP1nP2/4P3/PQ4PP/R4RK1 w - - 0 18'  # Ne6: mate g7 + queen
A_DISC = 'r4rk1/5p2/2pbp2p/p2p1P1q/8/4BR2/PPP1Q1P1/6K1 w - - 0 26'              # Rg3+ uncovers Qxh5
A_DISC2 = '2q2b2/3b2k1/1p2rp1p/1Pp2Q2/2B2N2/P7/5PPP/3R2K1 b - - 2 32'           # ...Re1+ uncovers Bxf5
A_TWO = 'r2r2k1/p4pbp/6p1/3Pp1q1/N1P4R/3Q2P1/6PP/R5K1 b - - 0 23'               # ...e4 hits queen, opens rook a1
A_CHK = 'r1b1k2r/ppp2pp1/4pq1p/3P4/1b2P3/2NQ1N2/PP3PPP/R3K2R w KQkq - 2 12'     # Qb5+ check + bishop
A_BD = '3r4/1R1Pk2p/1p2b1p1/1B2b3/1P1pN1P1/7P/5P2/6K1 b - - 6 32'               # ...Bd5 hits N e4 and R b7
A_KN = '2rB1bk1/pq3ppp/1p6/4p3/4n3/1Q4N1/PP3PKP/3R1R2 b - - 0 22'               # ...Nd2 hits queen + rook

LESSON = {
    'id': 'M07', 'part': 7, 'title': 'Double Attack', 'themes': ['fork', 'discoveredAttack', 'mateIn2'], 'gym': 'fork',
    'look': [
        'Two threats: for every candidate move count the threats it makes: check, mate threat, attack on a loose or bigger piece. Two threats win.',
        'Mate first: find a move that threatens mate, then see if it also hits a loose piece.',
        'Loose list: note his unguarded pieces before looking for moves.',
        'Behind my own piece: if my rook, bishop or queen points at a target through my own piece, moving that piece makes two threats.',
    ],
    'sections': [
        ('Double attack: the concept', [
            P("What a double attack is\n- One move creates two threats at the same time.\n- The opponent has one move, so one threat stays and wins.\n- The threats can be an attack on a piece, a check or a mate threat.\n- A fork is a double attack by one piece; a double attack can also use two pieces.", [
                R(A_CHK, 'White to move. Qb5+ makes two threats: a check on e8 and an attack on the bishop b4.', [('d3', 'b5', 'pick', 'Qb5+')], [('hl', 'e8 b4')]),
                R(after(A_CHK, 'd3b5 c7c6'), 'Black answers the check. The second threat remains: Qxb4.', [('b5', 'b4', 'capture', 'Qxb4')], [('good', 'b4')]),
            ], 'fork'),
            P("Mate threat plus a piece\n- A mate threat is as strong as a check: the opponent must stop it.\n- While he stops the mate, your second threat takes material.\n- Look for a queen or knight move that threatens mate and hits a loose piece.\n- Many games are won exactly this way.", [
                R(A_MATE, 'White to move. Qe4 threatens Qh7 mate and also attacks the rook a8.', [('e2', 'e4', 'pick', 'Qe4'), ('e4', 'h7', 'threat', 'Qh7#'), ('e4', 'a8', 'threat', 'rook')], [('hl', 'h7 a8'), ('good', 'e4')]),
                R(after(A_MATE, 'e2e4 f7f5'), 'Black must stop the mate. Now Qxa8 wins the rook.', [('e4', 'a8', 'capture', 'Qxa8')], [('good', 'a8')]),
                R(A_MATE2, 'White to move. Ne6 threatens Qxg7 mate and attacks the queen d8 and the rook f8.', [('g5', 'e6', 'jump', 'Ne6'), ('b2', 'g7', 'threat', 'mate')], [('hl', 'g7 d8 f8'), ('good', 'e6')]),
            ], 'mateIn2'),
            P("Discovered double attack\n- A piece moves away and opens the line of the piece behind it.\n- The moving piece gives one threat, the opened piece gives the other.\n- With a check from either piece, the other threat is free.\n- This is the hardest double attack to see, so look for your pieces that stand in front of your own pieces.", [
                R(A_DISC, 'White to move. The queen e2 looks towards h5 through the rook f3. Rg3+ checks and opens that line.', [('f3', 'g3', 'pick', 'Rg3+'), ('e2', 'h5', 'threat', 'queen')], [('hl', 'e2 f3 h5'), ('good', 'g3')]),
                R(after(A_DISC, 'f3g3 d6g3'), 'Black dealt with the check by taking the rook, but the line is open: Qxh5 wins the queen.', [('e2', 'h5', 'capture', 'Qxh5')], [('good', 'h5')]),
                R(A_DISC2, 'Black to move. Re1+ checks and opens the bishop d7 against the queen f5.', [('e6', 'e1', 'pick', 'Re1+'), ('d7', 'f5', 'threat', 'queen')], [('hl', 'd7 f5'), ('good', 'e1')]),
                R(after(A_DISC2, 'e6e1 d1e1'), 'After the check is answered, Bxf5 takes the queen.', [('d7', 'f5', 'capture', 'Bxf5')], [('good', 'f5')]),
            ], 'discoveredAttack'),
            P("Two pieces, two targets\n- A quiet move can attack one target itself and uncover a second.\n- The targets need not be connected: count both threats after the move.\n- A pawn move that opens a long line often does this.\n- After your move, look along every line that just opened.", [
                R(A_TWO, 'Black to move. e4 attacks the queen d3 and opens the bishop g7 against the rook a1.', [('e5', 'e4', 'pick', 'e4'), ('g7', 'a1', 'threat', 'rook')], [('hl', 'd3 a1'), ('good', 'e4')]),
                R(after(A_TWO, 'e5e4 h4e4'), 'White took the pawn with the rook, and the rook a1 is still attacked: Bxa1.', [('g7', 'a1', 'capture', 'Bxa1')], [('good', 'a1')]),
                R(A_BD, 'Black to move. Bd5 attacks the knight e4 and the rook b7 with one bishop.', [('e6', 'd5', 'pick', 'Bd5')], [('hl', 'e4 b7'), ('good', 'd5')]),
            ], 'fork'),
        ]),
        ('Double attack: tricks to find it', [
            P("Trick 1: count the threats of every candidate\n- Take your forcing moves: checks first, then moves near his king, then moves toward loose pieces.\n- For each one, say the threats it makes.\n- One threat: usually he can answer. Two threats: usually you win.\n- Never stop at the first good-looking move: compare.", [
                R(A_CHK, 'Candidate Qb5+: threat one is the check, threat two is the bishop b4. Two threats, so calculate it.', [('d3', 'b5', 'pick', 'two')], [('hl', 'e8 b4'), ('good', 'b5')]),
                R(A_KN, 'Black to move. Nd2+ makes three threats: the queen b7 now checks g2, and the knight hits the queen b3 and the rook f1.', [('e4', 'd2', 'jump', 'Nd2+'), ('b7', 'g2', 'threat', 'check')], [('hl', 'g2 b3 f1'), ('good', 'd2')]),
            ], 'fork'),
            P("Trick 2: find the mate threat first\n- Ask: if I could move twice, what mate would I give?\n- Then search a move that sets up that mate and also hits something.\n- Typical squares: h7 and g7, with queen and bishop or queen and knight.\n- The mate threat does the forcing; the loose piece is the profit.", [
                R(A_MATE, 'The dream mate: queen on h7, backed by the bishop d3. Which queen move aims there and also at something else?', [('d3', 'h7', 'threat', 'support'), ('e2', 'e4', 'pick', 'Qe4')], [('hl', 'h7 a8')]),
                R(A_MATE2, 'The dream mate is Qxg7 with the queen b2. A knight on e6 guards g7 and hits queen and rook.', [('b2', 'g7', 'threat', 'Qxg7#'), ('g5', 'e6', 'jump', 'Ne6')], [('hl', 'g7')]),
            ], 'mateIn2'),
            P("Trick 3: look behind your own pieces\n- Draw the lines of your queen, rooks and bishops through your own pieces.\n- If a target stands on a line behind one of your pieces, that piece is a loaded gun.\n- Move it with a check or a second threat.\n- Do this for every long-range piece you have.", [
                R(A_DISC, 'My queen e2 aims toward h5, but my rook f3 is in the way. The rook is the gun: move it with check.', [('e2', 'h5', 'threat', 'hidden line')], [('hl', 'f3 h5')]),
                R(A_DISC2, 'My bishop d7 aims at f5, but my rook e6 is in the way. The rook moves with check.', [('d7', 'f5', 'threat', 'hidden line')], [('hl', 'e6 f5')]),
            ], 'discoveredAttack'),
            P("Trick 4: list the loose pieces first\n- A piece with no guard is half a target already.\n- List every loose piece of his, then look for moves that touch two from the list, or one of them plus his king.\n- No loose pieces? Look for mate threats and checks.\n- Re-check your list after every move: loose pieces appear often.", [
                R(A_MATE, 'The black rook a8 sits in the corner with little protection. Keep it in mind while you look for mate threats.', [], [('bad', 'a8')]),
                R(A_BD, 'Black to move. Loose white pieces: the knight e4 and the rook b7. One bishop square sees both.', [('e6', 'd5', 'pick', 'Bd5')], [('bad', 'e4 b7'), ('good', 'd5')]),
            ], 'hangingPiece'),
            P("Trick 5: stop his double attack\n- After his move ask what it threatens, then ask again: is there a second threat?\n- Check the line behind the piece that moved: did it open a bishop or a rook?\n- Save the bigger thing, or answer both at once: block, capture, or give your own check.\n- Guard loose pieces before they become targets.", [
                R(after(A_TWO, 'e5e4'), 'White to move. The queen d3 is attacked, but also look at the opened line: the bishop g7 now sees a1.', [('g7', 'a1', 'threat', 'second'), ('e4', 'd3', 'threat', 'first')], [('bad', 'd3 a1')]),
            ], 'discoveredAttack'),
        ]),
    ],
    'ex': [
        X('Check and attack', 'move', 1, A_CHK, 'White to move. Find the queen check that also attacks a loose bishop.', 'd3b5', 'Qb5+ checks and attacks the bishop b4. Qxb4 follows.', 'A queen check on the fifth rank.'),
        X('Mate threat and a rook', 'move', 2, A_MATE, 'White to move. Threaten mate on h7 and attack the rook a8 with one move.', 'e2e4', 'Qe4 threatens Qh7 mate and attacks a8. Black stops the mate and loses the rook.', 'The queen goes to the long diagonal.'),
        X('Mate threat and the queen', 'move', 2, A_MATE2, 'White to move. A knight move threatens mate on g7 and attacks queen and rook.', 'g5e6', 'Ne6 threatens Qxg7 mate and hits d8 and f8.', 'The knight lands on a square that guards g7.'),
        X('Discovered double attack', 'move', 3, A_DISC, 'White to move. Move the rook with check and open the queen against h5.', 'f3g3', 'Rg3+ checks and opens the line for Qxh5.', 'The rook gives check on the g-file.'),
        X('Discovered double attack', 'move', 3, A_DISC2, 'Black to move. Check with the rook and open the bishop against the queen.', 'e6e1', 'Re1+ and after Rxe1 comes Bxf5.', 'A rook check on the back rank.'),
        X('One push, two threats', 'move', 4, A_TWO, 'Black to move. A pawn move attacks the queen and opens a line to the rook a1.', 'e5e4', 'e4 attacks d3 and opens the bishop g7 against a1.', 'Push the e-pawn.'),
        X('Bishop double attack', 'move', 4, A_BD, 'Black to move. One bishop move attacks the knight and the rook.', 'e6d5', 'Bd5 hits e4 and b7.', 'A square that sees e4 and b7.'),
        X('Two threats: knight', 'move', 5, A_KN, 'Black to move. Give a discovered check and attack the queen and rook with one knight move.', 'e4d2', 'Nd2+ uncovers the queen b7 against g2 and attacks b3 and f1.', 'The knight goes toward the white back rank.'),
        X('Where is the mate?', 'tap', 6, A_MATE, 'White to move. Tap the square where the queen wants to give mate.', 'h7', 'The queen on h7, protected by the bishop d3, would be mate.', 'Look at the pawns around the black king.'),
        X('Hidden line', 'tap', 7, A_DISC, 'Tap your piece that blocks your queen from h5.', 'f3', 'The rook f3 stands between the queen e2 and h5. Moving it with check wins.', 'It stands on the diagonal from e2 to h5.'),
        X('Loose pieces', 'tapset', 8, A_BD, 'Black to move. Tap the two white pieces that one bishop move can attack together.', 'e4 b7', 'The knight e4 and the rook b7 are attacked by Bd5.', 'A knight and a rook.'),
        X('See the second threat', 'tapset', 9, after(A_TWO, 'e5e4'), 'White to move. Tap both white pieces that Black now threatens.', 'd3 a1', 'The pawn e4 attacks d3 and the bishop g7 now attacks a1.', 'One is attacked by a pawn, one along a long diagonal.'),
    ],
    'quiz': [
        Q('What is a double attack?', 'One move that creates two threats', 'Two captures in a row', 'A trade of queens', 'A pawn move to the end', 'Two threats at once: he can answer only one.', 0),
        Q('Why does it win?', 'The opponent has one move and cannot meet two threats', 'The king cannot move', 'It is always check', 'The pieces are worth more', 'One move answers one threat.', 1),
        Q('What makes a discovered double attack?', 'A piece moves and opens the line of the piece behind it', 'Two knights attack', 'A pawn promotes', 'The king castles', 'The front piece and the opened piece each threaten.', 2),
        Q('A mate threat plus an attack on a rook: what usually happens?', 'He stops the mate and loses the rook', 'He saves both', 'It is a draw', 'He wins your queen', 'Mate must be answered first.', 3),
        Q('Which pieces should you list first?', 'His loose pieces', 'Your pawns', 'Your king', 'Nothing', 'Loose pieces are the easiest targets.', 0),
        Q('After his move, what must you check?', 'Whether it opened a second threat behind it', 'Only the moved piece', 'The clock', 'Nothing', 'A moved piece can uncover a line.', 1),
    ],
}


# --- reference cross-check additions ---
from tactics_common import P as _P, R as _R, X as _X, after as _after

_PINDA = 'r2qk2r/pb2nppp/8/8/8/2N2Q2/PP3PPP/R1B1R1K1 w kq - 0 1'
LESSON['sections'].append(('Double attack: before you play it', [
    _P("Count before you play\n- Both threats must be real: two defended pieces often give you nothing.\n- You win only one of the two targets, usually the smaller one.\n- The attacking piece must be safe on its new square.\n- He may answer both with one move, or with a bigger threat or a check: look for it first.", [
        _R(A_BD, 'Before Bd5, check the square d5: can White take the bishop for free? Then count both targets.', [('e6', 'd5', 'pick', 'safe?')], [('hl', 'd5 e4 b7')]),
        _R(after(A_BD, 'e6d5'), 'White has one move and two problems: the knight e4 and the rook b7.', [('d5', 'e4', 'threat', ''), ('d5', 'b7', 'threat', '')], [('bad', 'e4 b7')]),
    ], 'fork'),
    _P("A pin gives a free hand\n- A pinned piece cannot come to help.\n- So what it seems to defend can be taken, and often with a second threat.\n- Look for a pin first, then for the double attack.\n- An overworked piece works the same way: it cannot guard two things at once.", [
        _R(_PINDA, 'The knight e7 is pinned to the king by the rook e1. White to move: Qxb7 takes the bishop.', [('f3', 'b7', 'capture', 'Qxb7'), ('e1', 'e8', 'threat', 'pin')], [('hl', 'e7 e8'), ('good', 'b7')]),
        _R(_after(_PINDA, 'f3b7'), 'From b7 the queen also attacks the rook a8 and the knight e7.', [('b7', 'a8', 'threat', ''), ('b7', 'e7', 'threat', '')], [('bad', 'a8 e7')]),
    ], 'pin'),
]))
LESSON['ex'] += [
    _X('Safe square first', 'tap', 10, A_BD, 'Black to move. Tap the square where one bishop attacks two targets.', 'd5', 'd5 sees e4 and b7.', 'It is on the long diagonal to b7.'),
    _X('Use the pin', 'move', 11, _PINDA, 'White to move. The knight e7 is pinned. Win a bishop with a queen capture that also attacks.', 'f3b7', 'Qxb7 wins the bishop and attacks a8.', 'The bishop on b7 has less help than it seems.'),
]
