"""M10 Pin. Real positions: Lichess puzzle database (CC0) and opening lines."""
from tactics_common import P, R, X, Q, after, op

RUY = op('e4 e5 Nf3 Nc6 Bb5 d6')                                   # absolute pin of Nc6
QGD = op('d4 d5 c4 e6 Nc3 Nf6 Bg5')                               # relative pin of Nf6 to Qd8
NIMZO = op('d4 Nf6 c4 e6 Nc3 Bb4')                                 # absolute pin of Nc3
NIMZO_B = op('d4 Nf6 c4 e6 Nc3 Bb4 e3')                         # Black to move, c3 pinned
NIMZO_B = op('d4 Nf6 c4 e6 Nc3 Bb4 e3')                         # Black to move, c3 pinned
QGD_H6 = op('d4 d5 c4 e6 Nc3 Nf6 Bg5 h6')
LEGAL = op('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6')                         # Nxe5! breaks a relative pin
BLOCK = op('e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7')
X_BC4 = '5rk1/7p/1p4p1/p1pr4/P4P2/1P2R1P1/7P/5BK1 w - - 0 35'      # Bc4 pins Rd5 to Kg8
X_RG1 = 'r4rk1/p4p1p/2p2p1b/3pp3/6b1/2P5/PP1NNP1P/2KRR3 w - - 6 17'  # Rg1 pins Bg4 to Kg8
X_RD1 = '3k1q2/2p1b3/6Qp/p2b1p2/8/P5P1/1P3P1P/1K2R3 w - - 0 28'   # Rd1 pins Bd5 to Kd8
X_A6 = 'k1r5/1rp3pp/2Qnq1n1/P2pNp2/3PbP2/2P1B1P1/1P3KP1/R7 w - - 3 34'  # a6 hits the pinned rook b7

LESSON = {
    'id': 'M10', 'part': 7, 'title': 'Pin', 'themes': ['pin', 'skewer'], 'gym': 'pin',
    'look': [
        'Lines from his king and queen: follow each diagonal, file and rank outward. If the first piece is his and my bishop, rook or queen can reach that line, there is a pin.',
        'A pinned piece is weak: it cannot or should not move. Attack it again, best with a pawn.',
        'A pinned piece does not really defend: the square or piece it seems to guard may be free.',
        'Count: more attackers than defenders on the pinned piece wins it.',
    ],
    'sections': [
        ('Pin: the concept', [
            P("What a pin is\n- A line piece attacks an enemy piece that has a more valuable piece behind it.\n- The front piece cannot move, or should not move.\n- Only bishops, rooks and queens pin.\n- A pin has three parts: attacker, pinned piece, piece behind.", [
                R(RUY, 'White has pinned: the bishop b5 attacks the knight c6, and the king e8 stands behind it.', [('b5', 'e8', 'threat', 'pin')], [('hl', 'b5 c6 e8')]),
                R(QGD, 'The bishop g5 attacks the knight f6, and the queen d8 stands behind it.', [('g5', 'd8', 'threat', 'pin')], [('hl', 'g5 f6 d8')]),
            ], 'pin'),
            P("Absolute and relative pins\n- Absolute pin: the king is behind. Moving the pinned piece is illegal.\n- Relative pin: a queen or rook is behind. Moving is legal but costs material.\n- Absolute pins are much stronger.\n- A relative pin can be broken if moving wins something bigger.", [
                R(NIMZO, 'Absolute pin: the knight c3 cannot move, because the king e1 is behind it.', [('b4', 'e1', 'threat', 'absolute')], [('bad', 'c3'), ('hl', 'b4 e1')]),
                R(QGD, 'Relative pin: the knight f6 may move, but then Black loses the queen d8.', [('g5', 'd8', 'threat', 'relative')], [('hl', 'f6 d8')]),
                R(LEGAL, 'White to move. The knight f3 is pinned only to the queen. Nxe5! breaks the pin: if Bxd1 then Bxf7+ Ke7 Nd5 is mate.', [('f3', 'e5', 'jump', 'Nxe5')], [('hl', 'g4 d1'), ('good', 'e5')]),
            ], 'pin'),
            P("Exploit the pin: attack it again\n- A pinned piece cannot run, so add attackers.\n- Pawns are best: they are cheap and the pinned piece cannot escape.\n- Count attackers and defenders on the pinned square.\n- When attackers are more than defenders, the piece is won.", [
                R(X_BC4, 'White to move. Bc4 pins the rook d5 to the king g8.', [('f1', 'c4', 'pick', 'Bc4')], [('hl', 'd5 g8'), ('good', 'c4')]),
                R(after(X_BC4, 'f1c4 g8g7'), 'The rook could not leave in time: Bxd5 wins the exchange.', [('c4', 'd5', 'capture', 'Bxd5')], [('good', 'd5')]),
                R(X_A6, 'White to move. a6 attacks the rook b7, which is pinned by the queen c6 to the king a8.', [('a5', 'a6', 'pick', 'a6')], [('hl', 'c6 b7 a8'), ('good', 'a6')]),
            ], 'pin'),
            P("Make a new pin\n- A quiet rook or bishop move can create a pin and win at once.\n- Look for his pieces on the same line as his king.\n- A rook on an open file or a bishop on a long diagonal often makes it.\n- After the pin, capture on the next move.", [
                R(X_RG1, 'White to move. Rg1 pins the bishop g4 to the king g8.', [('e1', 'g1', 'pick', 'Rg1')], [('hl', 'g4 g8'), ('good', 'g1')]),
                R(X_RD1, 'White to move. Rd1 pins the bishop d5 to the king d8.', [('e1', 'd1', 'pick', 'Rd1')], [('hl', 'd5 d8'), ('good', 'd1')]),
                R(after(X_RD1, 'e1d1 e7d6'), 'Black put the other bishop on d6, but the pinned bishop d5 is still lost: Rxd5.', [('d1', 'd5', 'capture', 'Rxd5')], [('good', 'd5')]),
            ], 'pin'),
        ]),
        ('Pin: tricks to find it', [
            P("Trick 1: draw lines from his king and queen\n- Follow every diagonal, file and rank from his king outward.\n- Stop at the first piece. If it is his, ask: can my line piece get onto this line beyond it?\n- Do the same from his queen and rooks.\n- This finds pins before they exist.", [
                R(RUY, 'Lines from the king e8: the diagonal d7-c6-b5. The first piece is the knight c6, and the bishop is on b5.', [('e8', 'b5', 'threat', 'scan')], [('hl', 'd7 c6 b5')]),
                R(X_RD1, 'Lines from the king d8: the d-file. The first piece is the bishop d5. A rook on d1 pins it.', [('d8', 'd1', 'threat', 'scan')], [('hl', 'd5 d8'), ('good', 'd1')]),
            ], 'pin'),
            P("Trick 2: the colour and line rule\n- A bishop pins only on its own colour: the pinned piece and the piece behind are on that colour.\n- So look for two of his pieces on one diagonal of your bishop's colour.\n- A rook pins only on files and ranks: look for two of his pieces on one file or rank.\n- Two valuable pieces on one line is the signal.", [
                R(QGD, 'The diagonal g5-f6-e7-d8 is all dark squares, so only a dark-squared bishop (or the queen) can pin here.', [], [('lt', 'g5 f6 e7 d8')]),
                R(X_RG1, 'The bishop g4 and the king g8 share the g-file: a rook on g1 pins.', [], [('hl', 'g4 g8'), ('lt', 'g5 g6 g7'), ('good', 'g1')]),
            ], 'pin'),
            P("Trick 3: count attackers on the pinned piece\n- Count your pieces that hit it, then his pieces that defend it.\n- One more attacker than defenders wins material.\n- Add the cheapest attacker first: a pawn.\n- Do not take too early: keep the pin and add pressure.", [
                R(X_A6, 'The rook b7 is pinned. a6 adds a pawn attacker.', [('a5', 'a6', 'pick', 'a6')], [('hl', 'b7')]),
                R(after(X_A6, 'a5a6 c8b8'), 'The pinned rook cannot move away. axb7+ wins it.', [('a6', 'b7', 'capture', 'axb7+')], [('good', 'b7')]),
            ], 'pin'),
            P("Trick 4: the pinned piece does not defend\n- A pinned piece may look like a guard, but it cannot recapture.\n- Look at every square it seems to protect.\n- Capture or invade there.\n- This wins pawns and even mates.", [
                R(NIMZO_B, 'The knight c3 cannot move, so it does not really guard e4: Black can play Ne4.', [('c3', 'e4', 'threat', 'false guard'), ('f6', 'e4', 'jump', 'Ne4')], [('bad', 'c3'), ('good', 'e4')]),
            ], 'pin'),
            P("Trick 5: get out of pins on your own side\n- Block the line with a piece, best by developing.\n- Ask the attacker with a pawn: h6 or a6.\n- Move the piece behind, for example by castling.\n- Counter with a bigger threat, as in Legal's trap, but only after calculating.", [
                R(BLOCK, 'Black played Bd7: the bishop now stands between b5 and the king, so the knight is free.', [('c8', 'd7', 'pick', 'Bd7')], [('good', 'd7')]),
                R(QGD_H6, 'Black asks the bishop with h6. White must decide: trade on f6 or retreat.', [('h7', 'h6', 'pick', 'h6')], [('good', 'h6'), ('hl', 'g5')]),
            ], 'pin'),
        ]),
    ],
    'ex': [
        X('The three pieces of a pin', 'tapset', 1, RUY, 'Tap the attacker, the pinned piece and the piece behind.', 'b5 c6 e8', 'Bishop b5, knight c6, king e8.', 'Follow the diagonal from b5.'),
        X('Relative pin', 'tapset', 1, QGD, 'Tap the pinned knight and the queen behind it.', 'f6 d8', 'The knight f6 is pinned to the queen d8.', 'Follow the bishop g5.'),
        X('Absolute pin', 'tap', 2, NIMZO, 'Tap the piece that cannot legally move.', 'c3', 'The knight c3 is pinned to the king.', 'Behind it is the king.'),
        X('Break the pin', 'move', 2, LEGAL, 'White to move. Break the relative pin with a knight capture.', 'f3e5', "Nxe5! If Bxd1 then Bxf7+ Ke7 Nd5 is Legal's mate.", 'The knight takes a pawn.'),
        X('Pin the rook', 'move', 3, X_BC4, 'White to move. Pin the rook d5 to the king.', 'f1c4', 'Bc4 pins d5 to g8.', 'A bishop on the diagonal to g8.'),
        X('Pawn attacks the pinned rook', 'move', 3, X_A6, 'White to move. Attack the pinned rook with a pawn.', 'a5a6', 'a6 wins the rook.', 'The a-pawn.'),
        X('New pin on the g-file', 'move', 4, X_RG1, 'White to move. Pin the bishop to the king with a rook.', 'e1g1', 'Rg1 pins g4.', 'The rook goes to the g-file.'),
        X('New pin on the d-file', 'move', 4, X_RD1, 'White to move. Pin the bishop d5.', 'e1d1', 'Rd1 pins d5 to d8.', 'A rook on the d-file.'),
        X('Scan from the king', 'tap', 5, X_RD1, 'White to move. Tap the black piece that stands on a file with its king.', 'd5', 'The bishop d5 and the king d8 share the d-file.', 'Look down from d8.'),
        X('Scan from the king', 'move', 5, X_BC4, 'White to move. A bishop move lines up with the king through the rook.', 'f1c4', 'Bc4 lines up c4, d5, e6, f7, g8.', 'The diagonal to g8.'),
        X('One colour', 'tapset', 6, QGD, 'Tap the four squares of the pin diagonal, from the bishop to the queen.', 'g5 f6 e7 d8', 'All are dark squares.', 'Follow the diagonal.'),
        X('Add an attacker', 'move', 7, X_A6, 'White to move. Add a pawn attacker to the pinned piece.', 'a5a6', 'The pawn attacks b7 and the pinned rook falls.', 'Push the pawn.'),
        X('False guard', 'move', 8, NIMZO_B, 'Black to move. Use the pin: move the knight to the square the white knight only seems to guard.', 'f6e4', 'Ne4: the pinned knight c3 cannot take it.', 'A central square.'),
        X('Ask the bishop', 'move', 9, QGD, 'Black to move. Ask the pinning bishop with a pawn.', 'h7h6', 'h6 makes White decide.', 'A wing pawn.'),
    ],
    'quiz': [
        Q('Which pieces can pin?', 'Bishop, rook and queen', 'Knight and king', 'Pawn only', 'Every piece', 'Only line pieces pin.', 0),
        Q('What is an absolute pin?', 'The piece behind is the king', 'The piece behind is a pawn', 'Two pieces pin each other', 'A pin by a knight', 'Moving the pinned piece would be illegal.', 1),
        Q('Best way to use a pin?', 'Attack the pinned piece again, ideally with a pawn', 'Trade the pinning piece at once', 'Ignore it', 'Move your king', 'It cannot run.', 2),
        Q('Does a pinned piece defend?', 'Often not, because it cannot recapture', 'Always', 'Only pawns', 'Only on light squares', 'A pinned guard is a false guard.', 3),
        Q('How can you answer a pin?', 'Block, ask with a pawn, move the piece behind, or counter', 'Only resign', 'Only trade queens', 'Nothing works', 'Several defences exist.', 0),
        Q('Where do you scan for pins?', 'Along lines from his king and queen', 'Only his pawns', 'Only your side', 'The centre only', 'Pins need a valuable piece behind.', 1),
    ],
}


# --- reference cross-check additions ---
from tactics_common import P as _P, R as _R, X as _X, after as _after

_CAP = '4k3/4qppp/8/8/8/8/5PPP/4R1K1 b - - 0 1'
LESSON['sections'].append(('Pin: before you trust it', [
    _P("A pin can be broken\n- A pinned piece may still move along the line, and may capture the pinner.\n- The pinned side can also give a check, block, or make a bigger threat.\n- A pin on a piece worth the same as the one behind is often no pin.\n- Do not rush: hold a good pin, add attackers, and only then take.", [
        _R(_CAP, 'Black to move. The queen e7 is pinned to the king, but she moves along the line and takes the rook.', [('e7', 'e1', 'capture', 'Qxe1#')], [('hl', 'e1 e7 e8'), ('good', 'e1')]),
    ], 'pin'),
]))
LESSON['ex'] += [
    _X('Take the pinner', 'move', 10, _CAP, 'Black to move. Your queen is pinned. Is there still a move along the line?', 'e7e1', 'Qxe1 is mate: a pinned piece may capture the pinner.', 'Stay on the e-file.'),
]
