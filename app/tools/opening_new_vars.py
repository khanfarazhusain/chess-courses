"""Extra variation lessons for openings, systems and gambits.

Each entry adds one variation lesson (O13V3, O13V4, ...) after the two that the opening already has.
    N(parent, name, main line, idea, White's plan, Black's plan, expert continuation, [(reply, note), ...])
The expert text continues the main line. A reply starts with its move number ("6.Bg5 e6 ...") and replaces
the main line from that move on. An optional third value is a name shown in brackets.
"""
NEW = []


def N(parent, name, line, idea, wp, bp, more, replies):
    NEW.append((parent, name, line, idea, wp, bp, more, replies))


# ---------------------------------------------------------------- Italian Game
N('O01', 'Hungarian Defence', 'e4 e5 Nf3 Nc6 Bc4 Be7 d4 d6 Nc3 Nf6 O-O O-O h3',
  'Black plays ...Be7 to stop Ng5 and keeps a solid but passive game.',
  'Take the centre with d4, castle, and keep the extra space.', 'Hold e5 with ...d6, castle, and trade on d4 at a good moment.',
  'exd4 Nxd4 Nxd4 Qxd4',
  [('5.dxe5 dxe5 Qxd8+ Bxd8 Nc3 Nf6', 'White trades queens and keeps a small lead in development.'),
   ('4.d3 Nf6 O-O O-O Re1 d6', 'White plays a slow Italian.')])
N('O01', 'Blackburne Shilling Gambit', 'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O',
  'Black sets a trap with ...Nd4; White simply trades knights and is better.',
  'Do not take on e5; trade on d4, castle and play c3 or d3.', 'Hope for Nxe5; after the trade develop quickly.',
  'd6 d3 Nf6 Bg5',
  [('4.Nxe5 Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#', 'Trap: White takes on e5 and f7, and Black mates with the knight. Never play 4.Nxe5 here.'),
   ('4.c3 Nxf3+ Qxf3 Qf6 Qg3', 'White keeps the queens on and builds the centre.')])
# ---------------------------------------------------------------- Two Knights
N('O02', 'Fried Liver Attack', 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3',
  'Black takes back on d5 too early; White gives a knight on f7 and pulls the king to e6.',
  'Attack the pinned knight on d5 with Nc3, d4 and O-O; keep the king in the centre.', 'Avoid 5...Nxd5; if it happened, hold d5 with ...Ne7 or ...Nb4 and ...c6.',
  'Nb4 O-O c6 d4',
  [('5...Na5 Bb5+ c6 dxc6 bxc6 Be2 h6', 'The safe move: Black gives a pawn for quick development.'),
   ('6.d4 Be6 Nxe6 fxe6 dxe5', 'White opens the centre before taking on f7.', 'Lolli Attack')])
N('O02', 'Traxler Counterattack', 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bb3 Rf8 O-O d6',
  'Black ignores the threat to f7 and attacks f2 with ...Bc5.',
  'Take with the bishop, 5.Bxf7+, step back to b3 or d5 and castle; you are a pawn up.', 'Use the f-file and the bishop c5 against f2; play fast and attack.',
  'Nc3 Qe8 Nd5+ Kd8',
  [('5.Nxf7 Bxf2+ Kf1 Qe7 Nxh8 d5 exd5 Nd4', 'White wins the rook, but the king on f1 is in danger. The line is very sharp.'),
   ('5.d4 d5 Bxd5 Nxd4', 'Black hits back in the centre.')])
N('O02', 'Fritz Variation', 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 c3 b5 Bf1 Nxd5 Ne4',
  'Black jumps to d4 and plays ...b5 instead of moving the knight to a5.',
  'Play c3 and Bf1, keep the extra pawn, then hit the knights in the centre.', 'Gain time with ...b5 and use the active knights and open lines.',
  'Qh4 Ng3 Bg4 f3',
  [('8.cxd4 Qxg5 Bxb5+ Kd8 O-O', 'White opens the black king, and Black attacks g2.'),
   ('5...b5 Bf1 Nd4 c3 Nxd5', 'Black plays ...b5 first and reaches the Fritz position.', 'Ulvestad')])
N('O02', 'Max Lange Attack', 'e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Bc5 e5 d5 exf6 dxc4 Re1+ Be6 Ng5 Qd5 Nc3 Qf5',
  'White opens the e-file with e5 and exf6 and attacks the king in the centre.',
  'Give the check on e1, play Ng5 and Nc3, and attack before Black castles long.', 'Answer e5 with ...d5, block on e6, and castle long.',
  'Nce4 O-O-O g4 Qe5',
  [('5...Nxe4 Re1 d5 Bxd5 Qxd5 Nc3', 'The safer choice: White wins the pawn back with a pin.'),
   ('6...Ng4 Bf4 O-O h3 Nh6', 'Black keeps the knight and castles.')])
# ---------------------------------------------------------------- Ruy Lopez
N('O04', 'Berlin Defence', 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8',
  'Black takes on e4 and goes into an early queenless game, the Berlin Wall.',
  'Use the king-side pawn majority: h3, g4 and f4 in time.', 'Keep the bishop pair, walk the king to safety and block the e-pawn.',
  'Nc3 Ke8 h3 h5',
  [('4.d3 Bc5 c3 O-O O-O d6', 'White avoids the endgame and keeps the queens on.', 'Anti-Berlin'),
   ('5.Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O', 'White takes the pawn back in a calm, equal position.')])
N('O04', 'Open Variation', 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 c3 Bc5 Nbd2 O-O Bc2',
  'Black takes on e4 and gets active pieces instead of a closed game.',
  'Attack the knight e4 with Nbd2 and Bc2, and use the d4 square.', 'Support the knight e4, use the bishop c5, and play for ...f6.',
  'Bf5 Nb3 Bg6',
  [('9.Nbd2 Nc5 c3 Be7 Bc2', 'White hits the knight on e4 at once.'),
   ('9.Qe2 Be7 Rd1 O-O c4', 'White puts pressure on d5.')])
N('O04', 'Chigorin Variation', 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5 d4 Qc7 Nbd2',
  'Black moves the knight to a5 and gains space with ...c5.',
  'Build the centre with d4, bring the knight to f1 and g3 or e3.', 'Hold e5 with ...Qc7 and use the c-file.',
  'cxd4 cxd4 Nc6 Nb3 a5',
  [('11...Nd7 Nbd2 cxd4 cxd4 Nc6', 'Black supports e5 with the knight.'),
   ('12.d5 Bd7 b3 Rfc8', 'White closes the centre.')])
N('O04', 'Zaitsev Variation', 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Bb7 d4 Re8 Nbd2 Bf8',
  'Black attacks e4 with ...Bb7 and ...Re8.',
  'Support e4, play a4 to open the a-file, and keep the big centre.', 'Press on e4, then hit the centre with ...exd4 and ...c5.',
  'a4 h6 Bc2 exd4 cxd4 Nb4 Bb1 c5',
  [('11.Ng5 Rf8 Nf3 Re8', 'White can repeat moves and offer a draw.'),
   ('12.d5 Nb8 Nf1 Nbd7', 'White closes the centre and Black brings the knight round.')])
N('O04', 'Arkhangelsk Variation', 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O b5 Bb3 Bb7 Re1 Bc5 c3 d6 d4 Bb6',
  'Black puts both bishops on long diagonals and leaves the king side for later.',
  'Build the centre with c3 and d4 and pin with Bg5.', 'Press on d4 and e4 with the two bishops.',
  'Bg5 h6 Bh4 Qd7',
  [('7.d3 Be7 Nc3 O-O', 'White plays a quiet game and protects e4.'),
   ('5...Bc5 c3 b5 Bb3 d6 d4 Bb6', 'Black develops the bishop to c5 at once.', 'Moller')])
N('O04', 'Bird Defence', 'e4 e5 Nf3 Nc6 Bb5 Nd4 Nxd4 exd4 O-O Bc5 d3 c6 Ba4 Ne7',
  'Black jumps to d4 at once and trades a pair of knights.',
  'Castle, play d3 and f4, and use the lead in development.', 'Use the pawn on d4 to cramp White and play ...d5.',
  'Nd2 d5 exd5 Nxd5',
  [('4.Bc4 Nxf3+ Qxf3 Nf6 d3', 'White keeps the bishop on the f7 diagonal.'),
   ('4.Ba4 Nxf3+ Qxf3 Nf6 Nc3', 'White lets Black trade on f3.')])
N('O04', 'Steinitz Defence', 'e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3 Nf6 O-O Be7 Re1 exd4 Nxd4 O-O',
  'Black protects e5 with ...d6 and accepts a solid but tight position.',
  'Take the centre with d4 and keep more space.', 'Trade pieces to free the tight position; give up e5 at the right time.',
  'Bxc6 bxc6 Bg5 h6',
  [('7...O-O Bxc6 Bxc6 dxe5 dxe5 Qxd8 Raxd8 Nxe5', 'Trap: Black castles too early and loses the e5 pawn.', 'Tarrasch trap'),
   ('4...exd4 Nxd4 Bd7 Nc3 Nf6', 'Black gives up the centre early.')])
# ---------------------------------------------------------------- Petrov
N('O05', 'Stafford Gambit', 'e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2',
  'Black gives a pawn for quick development and many traps; White is clearly better with calm moves.',
  'Keep the pawn: d3, Be2, c3 and then d4. Do not hurry with Bg5 or e5.', 'Develop fast with ...Bc5, ...Ng4 or ...h5 and set traps against f2.',
  'h5 c3 Ng4 d4',
  [('6.Bg5 Nxe4 Bxd8 Bxf2+ Ke2 Bg4#', 'Trap: White pins and wins the queen, but Black mates in the centre.'),
   ('5.e5 Ne4 d3 Bc5 dxe4 Bxf2+ Ke2 Bg4+', 'Trap: White takes the knight and loses the queen.')])
N('O05', 'Steinitz Attack 3.d4', 'e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Nd7 Nxd7 Bxd7 O-O Bd6',
  'White opens the centre at once with d4 instead of taking on e5.',
  'Attack the knight e4 with Bd3, then play c4 against d5.', 'Support the knight with ...d5 and trade the knight on e5.',
  'c4 c6 cxd5 cxd5',
  [('3...exd4 e5 Ne4 Qxd4 d5 exd6 Nxd6', 'Black takes on d4 and White gains time.'),
   ('4.dxe5 d5 Nbd2 Nxd2 Bxd2', 'White keeps the pawn on e5.')])
# ---------------------------------------------------------------- Vienna, Four Knights
N('O07', 'Frankenstein-Dracula Variation', 'e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6 Nb5 g6 Qf3 f5 Qd5 Qe7 Nxc7+ Kd8 Nxa8 b6',
  'White wins the rook on a8; Black gets a strong centre and an attack for it.',
  'Take the rook, then bring the king to safety and develop.', 'Trap the knight on a8 with ...b6 and ...Bb7 and roll the centre pawns.',
  'd3 Bb7 h4',
  [('5.Qxe5+ Qe7 Qxe7+ Bxe7 Bb3 Nf5', 'White wins the pawn back in a quiet equal position.'),
   ('4.Nxe4 d5 Bd3 dxe4 Bxe4 Bd6', 'White takes the knight and Black wins the piece back with a fork.'),
   ('5...Be7 Nf3 Nc6 Nxe5 g6', 'Black returns the pawn and avoids the wild lines.')])
N('O08', 'Belgrade Gambit', 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nd5 Be7 Bf4 d6 Nxd4 O-O',
  'White jumps to d5 and offers the e4 pawn for quick play.',
  'Use the strong knight on d5 and open lines; develop fast.', 'Decline with ...Be7 and ...d6, castle, and equalise.',
  'Nb5 Nxd5 exd5 Ne5',
  [('5...Nxe4 Qe2 f5 Ng5 d3 cxd3 Nd4', 'Black takes the pawn and the game becomes very sharp.'),
   ('5...Nxd5 exd5 Bb4+ Bd2 Qe7+', 'Black trades the knight and gives checks.')])
# ---------------------------------------------------------------- Sicilian
N('O13', 'Alapin', 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6',
  'White prepares d4 with c3, so a pawn can take back on d4.',
  'Play d4, keep a pawn centre, and develop with Nf3 and Bc4.', 'Hit the centre at once with ...Nf6 or ...d5.',
  'Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7',
  [('2...d5 exd5 Qxd5 d4 Nf6 Nf3 e6', 'Black takes with the queen, because Nc3 is not possible.'),
   ('2...e6 d4 d5 exd5 exd5 Nf3 Nc6', 'Black plays a French-style centre.')])
N('O13', 'Closed Sicilian', 'e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 f4 e6 Nf3 Nge7 O-O O-O',
  'White keeps the centre closed and prepares a king-side attack.',
  'Play g3, Bg2, d3 and f4, then push g4 and f5.', 'Use the d4 square and push ...b5-b4 on the queenside.',
  'Be3 Nd4 Rb1 Rb8',
  [('6.Be3 Rb8 Qd2 b5 Nf3 b4', 'White plans Bh6 and Black starts the queenside play.'),
   ('2...e6 g3 d5 exd5 exd5 Bg2 Nf6', 'Black takes the centre with ...d5.')])
N('O13', 'Grand Prix Attack', 'e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bb5 Nd4 O-O Nxb5 Nxb5 d5 exd5 a6 Nc3 Nf6',
  'White plays an early f4 and attacks on the king side.',
  'Develop with Nf3 and Bb5 or Bc4, castle, and push f5.', 'Fianchetto, use d4, and hit back with ...d5.',
  'd4 Nxd5',
  [('5.Bc4 e6 f5 Nge7 fxe6 fxe6 d3 d5', 'White aims at f7 and Black closes the diagonal with ...e6.'),
   ('2...e6 f4 d5 Nf3 Nf6', 'Black hits the centre before White attacks.')])
N('O13', 'Rossolimo', 'e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 e5 Bxc6 dxc6 d3',
  'White avoids the open Sicilian and presses the knight on c6.',
  'Castle fast, trade on c6 to double the pawns, and play against them.', 'Fianchetto with ...g6 and use the bishop pair.',
  'Qe7 Nbd2 Nf6 Nc4 Nd7',
  [('3...e6 O-O Nge7 Re1 a6 Bf1 d5', 'Black supports the knight and takes the centre.'),
   ('3...d6 O-O Bd7 Re1 Nf6 c3 a6', 'Black breaks the pin with ...Bd7.')])
N('O13', 'Moscow Variation', 'e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nf6 Re1 Nc6 c3 e6 d4 cxd4 cxd4 d5',
  'White checks on b5 and avoids the Najdorf and Dragon.',
  'Trade bishops, castle, and build the centre with c3 and d4.', 'Develop easily and hit the centre with ...d5.',
  'e5 Ne4 Nbd2 Nxd2 Bxd2 Be7',
  [('3...Nd7 O-O a6 Bd3 Ngf6 Re1', 'Black keeps more pieces on the board.'),
   ('3...Nc6 O-O Bd7 Re1 Nf6 c3', 'Black blocks with the knight.')])
N('O13', 'Sveshnikov', 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Nd5 Be7',
  'Black plays ...e5 and accepts a weak d5 square for activity.',
  'Control d5 with a knight and bring the a3 knight back by c2.', 'Use the bishop pair and the ...f5 break.',
  'Bxf6 Bxf6 c3 O-O Nc2 Bg5',
  [('9.Bxf6 gxf6 Nd5 f5 Bd3 Be6', 'White doubles the pawns; Black gets the centre.'),
   ('7.Nd5 Nxd5 exd5 Nb8 c4 Be7', 'White closes the d5 square with a pawn.')])
N('O13', 'Kalashnikov', 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6 c4 Be7 N1c3 a6 Na3 Be6',
  'Black plays ...e5 at once, before ...Nf6.',
  'Clamp d5 with c4 and put a knight there.', 'Trade the dark bishops with ...Bg5 and play for ...f5.',
  'Be2 Bg5 Nc2 Bxc1 Rxc1 Nf6',
  [('6.N1c3 a6 Na3 b5 Nd5 Nge7', 'White keeps the c-pawn at home and Black expands.'),
   ('5.Nf5 d5 exd5 Bxf5 dxc6 bxc6', 'Black opens the centre with a good game.')])
N('O13', 'Taimanov', 'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be3 a6 Qd2 Nf6 O-O-O Bb4 f3',
  'Black keeps a flexible centre with ...e6, ...Nc6 and ...Qc7.',
  'Castle long and attack with g4, or play quietly with Be2 and O-O.', 'Press e4 with ...Bb4 and play ...b5.',
  'Ne5 Nb3 b5',
  [('5.Nb5 d6 c4 Nf6 N1c3 a6 Na3 Be7', 'White takes a grip on d5 and Black builds a hedgehog.'),
   ('6.Be2 a6 O-O Nf6 Be3 Bb4', 'White castles short and develops quietly.')])
N('O13', 'Kan', 'e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bd3 Nf6 O-O Qc7 Qe2 d6 c4 g6',
  'Black plays ...a6 first and keeps every option open.',
  'Take space with c4 and develop with Bd3 and O-O.', 'Build a hedgehog wall and break with ...b5 or ...d5.',
  'Nc3 Bg7 Rd1 O-O',
  [('5.Nc3 Qc7 Bd3 Nf6 O-O Bc5 Nb3 Ba7', 'White develops naturally and Black gains time on the knight.'),
   ('5.c4 Nf6 Nc3 Bb4 Bd3 Nc6', 'White takes space and Black pins the knight.')])
N('O13', 'Scheveningen', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 Be2 Be7 O-O O-O f4 Nc6 Be3 a6',
  'Black builds a small solid centre with pawns on d6 and e6.',
  'Play f4, Be3 and Qe1-g3 and attack on the king side.', 'Hold the centre, use the c-file, and break with ...d5 or ...e5.',
  'a4 Qc7 Kh1 Re8 Bf3',
  [('6.g4 h6 h4 Nc6 Rg1 h5', 'White attacks at once with the g-pawn.', 'Keres Attack'),
   ('6.Be3 a6 f3 b5 g4 h6', 'White plays the English Attack setup.')])
N('O13', 'Classical and Richter-Rauzer', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5 e6 Qd2 a6 O-O-O Bd7 f4',
  'Black develops both knights; White pins with Bg5 and castles long.',
  'Play Bg5, Qd2 and O-O-O and press the d6 pawn.', 'Get counterplay with ...b5 and the half-open c-file.',
  'b5 Bxf6 gxf6 Kb1 Qb6',
  [('6.Bc4 Qb6 Nb3 e6 O-O Be7', 'White aims at f7 and e6.', 'Sozin Attack'),
   ('6.Be2 e5 Nb3 Be7 O-O O-O', 'White develops quietly and Black takes space.', 'Boleslavsky')])
N('O13', 'Accelerated Dragon', 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O Bb3 d6',
  'Black fianchettoes early and hopes to play ...d5 in one move.',
  'Play Be3, Bc4 and Bb3 to stop ...d5, or take space with c4.', 'Use the bishop g7 and play ...d5 when it works.',
  'f3 Bd7 Qd2 Nxd4 Bxd4 b5',
  [('5.c4 Nf6 Nc3 d6 Be2 Nxd4 Qxd4 Bg7', 'White takes a firm grip on d5.', 'Maroczy Bind'),
   ('6.Nb3 Nf6 Be2 O-O O-O d6', 'White avoids trades and develops.')])
# ---------------------------------------------------------------- French
N('O14', 'Winawer', 'e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7',
  'Black pins the knight and gives the bishop to damage the white pawns.',
  'Use the bishop pair and the weak dark squares; attack g7 with Qg4.', 'Press the doubled c-pawns and the centre with ...c5 and ...Qc7.',
  'Qxg7 Rg8 Qxh7 cxd4 Ne2 Nbc6 f4',
  [('7.Nf3 Nbc6 Be2 Qa5 Bd2 Bd7', 'White develops quietly and keeps the centre.'),
   ('4.exd5 exd5 Bd3 Nc6 a3 Bxc3+ bxc3', 'White opens the e-file.')])
N('O14', 'Exchange Variation', 'e4 e6 d4 d5 exd5 exd5 Nf3 Nf6 Bd3 Bd6 O-O O-O Bg5 Bg4',
  'White trades on d5; the position is symmetrical and the c8 bishop is free.',
  'Develop fast, use the e-file, or play c4 to unbalance the game.', 'Develop the bishops freely and castle; the game is equal.',
  'Nbd2 Nbd7 c3 c6 Qc2 Qc7',
  [('4.c4 Nf6 Nc3 Bb4 Nf3 O-O', 'White plays for activity and accepts an isolated pawn.'),
   ('4.Bd3 Nc6 c3 Bd6 Nf3 Nge7', 'Black can castle long for a sharper game.')])
N('O14', 'Advance Variation', 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4 Nbd2 Na5',
  'White takes space with e5; Black attacks the d4 pawn.',
  'Hold d4 with c3 and Nf3, then use the king-side space.', 'Attack d4 with ...c5, ...Nc6 and ...Qb6.',
  'Be2 Bd7 O-O Ne7',
  [('6.Be2 cxd4 cxd4 Nh6 Nc3 Nf5', 'Black brings the knight to f5 against d4.'),
   ('5...Bd7 Be2 Nge7 O-O Ng6', 'Black develops before showing the plan.')])
N('O14', 'Milner-Barry Gambit', 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Bd7 O-O Nxd4 Nxd4 Qxd4 Nc3',
  'White gives the d4 pawn for quick development and an attack.',
  'Develop with Nc3, Qe2 and Rd1 and chase the black queen.', 'Play ...Bd7 first, take the pawn, and return it if needed.',
  'a6 Qe2 Ne7 Rd1 Nc6',
  [('7...Nxd4 Nxd4 Qxd4 Bb5+ Bd7 Bxd7+ Kxd7 Qxd4', 'Trap: Black takes too early and loses the queen. First play ...Bd7.'),
   ('10...Qxe5 Re1 Qb8 Nxd5 Bd6 Qg4', 'Black takes a second pawn and White attacks.')])
N('O14', 'McCutcheon Variation', 'e4 e6 d4 d5 Nc3 Nf6 Bg5 Bb4 e5 h6 Bd2 Bxc3 bxc3 Ne4 Qg4 g6',
  'Black answers the pin with a counter-pin on b4.',
  'Attack with Qg4 and use the dark squares around the king.', 'Use the strong knight on e4 and hit the centre with ...c5.',
  'Bd3 Nxd2 Kxd2 c5',
  [('6.Be3 Ne4 Qg4 Kf8 a3 Bxc3+ bxc3', 'White keeps the dark-squared bishop.'),
   ('5.exd5 Qxd5 Bxf6 Bxc3+ bxc3 gxf6', 'White opens the centre at once.')])
N('O14', 'Burn Variation', 'e4 e6 d4 d5 Nc3 Nf6 Bg5 dxe4 Nxe4 Be7 Bxf6 Bxf6 Nf3 O-O',
  'Black gives up the centre and gets a solid position with few weaknesses.',
  'Use the space, castle long, and attack on the king side.', 'Keep the bishop pair and free the game with ...c5.',
  'Qd2 Nd7 O-O-O Be7',
  [('6...gxf6 Nf3 f5 Nc3 a6', 'Black opens the g-file and keeps the centre flexible.'),
   ('5...Nbd7 Nf3 h6 Nxf6+ Nxf6 Bh4', 'Black develops the knight first.')])
# ---------------------------------------------------------------- Caro-Kann
N('O15', 'Exchange Variation', 'e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3 Qd7',
  'White trades on d5 and plays for the king side and the e5 square.',
  'Develop with Bd3, c3 and Bf4 and use e5.', 'Develop the bishop to g4 and play the minority attack with ...b5.',
  'Nd2 e6 Ngf3 Bxf3 Nxf3 Bd6',
  [('5...Qc7 Ne2 Bg4 f3 Bd7', 'Black stops Bf4 with the queen.'),
   ('5...g6 Bf4 Bg7 Nf3 Nh6', 'Black fianchettoes the bishop.')])
N('O15', 'Fantasy Variation', 'e4 c6 d4 d5 f3 e6 Nc3 Bb4 Bf4 Ne7 Qd3 b6 Ne2 Ba6',
  'White supports e4 with f3 and keeps a big centre.',
  'Hold the centre with f3, develop fast, and castle long.', 'Attack the centre with ...e6 and ...Bb4 or with ...dxe4 and ...e5.',
  'Qe3 O-O',
  [('3...dxe4 fxe4 e5 Nf3 Bg4 Bc4 Nd7', 'Black hits the centre. White must not take on e5, because of ...Qh4+.'),
   ('3...g6 Nc3 Bg7 Be3 Qb6', 'Black fianchettoes and attacks b2 and d4.')])
N('O15', 'Two Knights Variation', 'e4 c6 Nc3 d5 Nf3 Bg4 h3 Bxf3 Qxf3 e6 d4 Nf6 Bd3 dxe4 Nxe4 Nxe4 Qxe4',
  'White develops both knights before moving the d-pawn.',
  'Take the bishop pair with h3 and develop fast.', 'Trade on f3 and keep a solid pawn chain on c6 and e6.',
  'Nd7 O-O Nf6',
  [('3...Nf6 e5 Ne4 Ne2 Qb6 d4 e6', 'White gains space and Black keeps the knight in the centre.'),
   ('3...dxe4 Nxe4 Nf6 Nxf6+ exf6 d4 Bd6', 'Black trades knights with a solid position.')])
N('O15', 'Karpov Variation 4...Nd7', 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Ng5 Ngf6 Bd3 e6 N1f3 Bd6 Qe2 h6 Ne4 Nxe4 Qxe4',
  'Black prepares ...Ngf6 so that the pawns stay healthy after a trade.',
  'Play Ng5 and Bd3 and press e6 and f7.', 'Develop solidly and break with ...c5.',
  'Qc7 O-O b6',
  [('5.Qe2 Ngf6 Nd6#', 'Trap: Black plays the natural move and is mated by the knight. Play 5...Ndf6 or 5...e6 instead.'),
   ('5.Nf3 Ngf6 Nxf6+ Nxf6 Bd3 Bg4', 'White trades knights and develops.')])
# ---------------------------------------------------------------- Scandinavian, Alekhine
N('O16', 'Modern 2...Nf6', 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 c4 Nb6 Nc3 Bg7',
  'Black takes back with the knight and keeps the queen at home.',
  'Take the centre with c4 and d4 and develop fast.', 'Fianchetto and attack the d4 pawn.',
  'c5 Nd5 Bc4',
  [('4.c4 Nb6 Nc3 e5 dxe5 Qxd1+', 'Black hits the centre before White develops.'),
   ('3.Nf3 Nxd5 d4 Bg4 Be2 e6', 'White develops the knight first.')])
N('O16', 'Icelandic Gambit', 'e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 d4 Bb4+ Bd2 Qe7',
  'Black gives a pawn for open lines and quick development.',
  'Return the pawn if needed, develop fast, and castle.', 'Use the e-file and the checks before White castles.',
  'Bxb4 Qxb4+ Qd2',
  [('4.d4 exd5 Nf3 Bb4+ Nc3 O-O', 'White declines and the game is about equal.'),
   ('3.d4 Nxd5 c4 Nb6 Nf3', 'White declines the gambit with a simple space edge.')])
N('O16', 'Portuguese Variation', 'e4 d5 exd5 Nf6 d4 Bg4 f3 Bf5 c4 e6 dxe6 Nc6 Be3 Bb4+ Nc3 Qe7',
  'Black gives a pawn and develops with speed. White can also refuse the pawn with 6.Nc3.',
  'Take the material and return some of it to finish development.', 'Attack d4 and use the open lines.',
  'a3 Bxc3+ bxc3',
  [('4.Nf3 Qxd5 Be2 Nc6 h3', 'White develops and lets Black win the pawn back.'),
   ('4.Bb5+ Nbd7 Be2 Bxe2 Qxe2', 'White trades the light-squared bishops.')])
N('O19', 'Exchange Variation', 'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6 cxd6 Nc3 g6 Be3 Bg7 Rc1 O-O b3',
  'White trades on d6 and keeps a safe space advantage.',
  'Hold c4 and d4, develop, and stop ...d5.', 'Attack d4 with ...Bg7 and ...Nc6 and break with ...e5 or ...d5.',
  'e5 dxe5 dxe5 Qxd8 Rxd8',
  [('5...exd6 Nc3 Be7 Bd3 O-O Nge2', 'Black plays the solid recapture.'),
   ('6.Nf3 g6 Be2 Bg7 O-O O-O', 'White develops simply.')])
N('O19', 'Two Pawns (Chase) Attack', 'e4 Nf6 e5 Nd5 c4 Nb6 c5 Nd5 Bc4 e6 Nc3 Nxc3 dxc3 Nc6',
  'White chases the knight twice and takes a lot of space.',
  'Develop fast behind the advanced pawns and attack the king.', 'Attack the pawns on c5 and e5; they can become weak.',
  'Bf4 Bxc5',
  [('5...c6 Nc3 d6 Qb3', 'Black supports the knight with a pawn.'),
   ('5.Nc3 Nxc3 dxc3 d5 cxd6 cxd6', 'White offers a trade at once.')])
# ---------------------------------------------------------------- Queen's Gambit
N('O21', "QGD Orthodox Defence", 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 Nd5 Bxe7 Qxe7',
  'Black builds a solid wall and frees the game by trading pieces.',
  'Use the c-file and the extra space; keep the bishop active.', 'Trade with ...dxc4 and ...Nd5, then break with ...e5.',
  'O-O Nxc3 Rxc3 e5',
  [('7.Qc2 h6 Bh4 c5 cxd5 Nxd5', 'White plans to castle long and Black hits back with ...c5.'),
   ('7...a6 cxd5 exd5 Bd3 c6', 'Black prepares ...dxc4 and ...b5.')])
N('O21', 'QGD Lasker Defence', 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 Ne4 Bxe7 Qxe7 Rc1 c6 Bd3 Nxc3 Rxc3 dxc4 Bxc4 Nd7',
  'Black trades two pairs of minor pieces with ...Ne4.',
  'Use the lead in development and the space.', 'Trade pieces to ease the tight position and break with ...e5.',
  'O-O e5',
  [('9.cxd5 Nxc3 bxc3 exd5 Qb3 Rd8', 'White trades on d5 and presses the queenside.'),
   ('9.Qc2 Nxc3 Qxc3 dxc4 Bxc4 b6', 'White takes back with the queen.')])
N('O21', 'QGD Cambridge Springs', 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Nd2 Bb4 Qc2 O-O Be2 e5',
  'Black breaks the pin with the queen and attacks c3 and g5.',
  'Protect c3 with Nd2, finish development, and take the centre.', 'Attack c3 with ...Qa5, ...Bb4 and ...Ne4.',
  'O-O exd4 Nb3 Qb6',
  [('7.cxd5 Nxd5 Qd2 Bb4 Rc1 h6', 'White trades and protects the knight.'),
   ('5.cxd5 exd5 Nxd5 Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8', 'Trap: White takes on d5 and loses a piece.', 'Elephant trap')])
N('O21', 'QGD Ragozin Defence', 'd4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4 Bg5 h6 Bxf6 Qxf6 e3 O-O Rc1 dxc4 Bxc4 c5',
  'Black mixes the Queen\'s Gambit Declined with the Nimzo-Indian pin.',
  'Take the centre and use the lead in development.', 'Pin with ...Bb4 and break with ...c5.',
  'O-O cxd4 Nxd4 Bd7',
  [('5.cxd5 exd5 Bg5 h6 Bh4 c5', 'White fixes the centre and Black plays actively.'),
   ('5.Qa4+ Nc6 e3 O-O Qc2', 'White forces the knight in front of the c-pawn.')])
N('O21', 'QGD Vienna Variation', 'd4 d5 c4 e6 Nc3 Nf6 Nf3 dxc4 e4 Bb4 Bg5 c5 Bxc4 cxd4 Nxd4 Bxc3+ bxc3 Qa5',
  'Black takes on c4 and gets sharp play against e4 and c3.',
  'Take the centre with e4 and develop fast.', 'Attack c3 and e4 with ...Bb4, ...c5 and ...Qa5.',
  'Bb5+ Nbd7 Bxf6 Qxc3+ Kf1 gxf6',
  [('5.e3 a6 a4 c5 Bxc4 Nc6', 'White takes the pawn back quietly, as in the Queen\'s Gambit Accepted.'),
   ('5.Qa4+ c6 Qxc4 b5 Qd3 Bb7', 'White wins the pawn back with the queen.')])
N('O21', 'Semi-Tarrasch Defence', 'd4 d5 c4 e6 Nc3 Nf6 Nf3 c5 cxd5 Nxd5 e4 Nxc3 bxc3 cxd4 cxd4 Bb4+ Bd2 Bxd2+ Qxd2 O-O',
  'Black plays ...c5 and takes back with the knight, so there is no isolated pawn.',
  'Use the big centre and push d5 at the right time.', 'Trade pieces and press the centre pawns.',
  'Bc4 Nc6 O-O b6',
  [('6.e3 Nc6 Bd3 Be7 O-O O-O', 'White plays quietly and may get an isolated pawn.'),
   ('5.e3 Nc6 cxd5 Nxd5 Bd3 cxd4 exd4', 'White keeps the tension for one more move.')])
N('O21', "QGA Central Variation 3.e4", 'd4 d5 c4 dxc4 e4 e5 Nf3 exd4 Bxc4 Nc6 O-O Be6 Bxe6 fxe6',
  'White takes the whole centre at once with e4.',
  'Develop fast and use the open lines and the half-open f-file.', 'Hit the centre at once with ...e5 and trade the strong bishop.',
  'Qb3 Qd7 Qxb7 Rb8',
  [('3...Nf6 e5 Nd5 Bxc4 Nb6 Bd3 Nc6', 'Black attacks e4 with the knight.'),
   ('3...b5 a4 c6 axb5 cxb5 Nc3', 'Black tries to keep the pawn and White breaks the chain.')])
# ---------------------------------------------------------------- Slav, Semi-Slav, Tarrasch
N('O22', 'Exchange Slav', 'd4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Nf3 Nc6 Bf4 Bf5 e3 e6 Bd3 Bxd3 Qxd3 Bd6',
  'White trades on d5 and keeps a small safe edge from moving first.',
  'Use the c-file and the lead of one move.', 'Copy the setup, trade the active pieces, and stay solid.',
  'Bxd6 Qxd6 O-O O-O',
  [('6...a6 e3 Bg4 Be2 e6', 'Black stops Bb5 first.'),
   ('6...e6 e3 Bd6 Bxd6 Qxd6 Bd3', 'Black trades the dark-squared bishops.')])
N('O22', 'Chebanenko (4...a6)', 'd4 d5 c4 c6 Nf3 Nf6 Nc3 a6 e3 b5 b3 Bg4 Be2 e6 h3 Bh5',
  'Black plays a useful waiting move and prepares ...b5.',
  'Hold the centre, develop, and play a4 against ...b5.', 'Play ...b5, bring the c8 bishop out, then ...e6.',
  'O-O Nbd7',
  [('5.c5 Nbd7 Bf4 Nh5 Bd2 Nhf6', 'White takes space on the queenside.'),
   ('5.a4 e6 g3 dxc4 Bg2 c5', 'White stops ...b5.')])
N('O22', 'Geller Gambit', 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 b5 e5 Nd5 a4 e6 axb5 Nxc3 bxc3 cxb5',
  'White gives the c4 pawn for a big centre and an attack.',
  'Use the space and attack on the king side with Ng5 and Qg4.', 'Hold the extra pawn and use the d5 square.',
  'Ng5 Bb7 Qh5 g6',
  [('5.e3 b5 a4 b4 Na2 e6 Bxc4', 'White plays quietly and wins the pawn back.'),
   ('5...e6 Bxc4 Bb4 O-O', 'Black lets White take the pawn back, and White has the better centre.')])
N('O23', 'Botvinnik Variation', 'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 dxc4 e4 b5 e5 h6 Bh4 g5 Nxg5 hxg5 Bxg5 Nbd7',
  'Both sides attack: White wins a piece back, Black gets queenside pawns.',
  'Win the knight on f6 and use the passed h-pawn or the king-side play.', 'Castle long and roll the queenside pawns.',
  'exf6 Bb7 g3 c5 d5 Qb6',
  [('6.a4 Bb4 e4 b5 e5 h6', 'White stops ...b5 for a moment.'),
   ('6.e3 b5 a4 Bb4 Nd2 a6', 'White plays calmly and attacks the pawn chain, but Black can hold the extra pawn. The sharp 6.e4 is stronger.')])
N('O23', 'Moscow Variation', 'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 h6 Bxf6 Qxf6 e3 Nd7 Bd3 dxc4 Bxc4 g6 O-O Bg7',
  'Black asks the bishop at once and takes the bishop pair.',
  'Use the lead in development and the e4 break.', 'Keep a solid wall, then free the bishops with ...c5 or ...e5.',
  'Rc1 O-O',
  [('6.Bh4 dxc4 e4 g5 Bg3 b5', 'White gives a pawn for a strong centre.', 'Anti-Moscow'),
   ('7.Qb3 dxc4 Qxc4 Nd7 g3', 'White fianchettoes against the solid setup.')])
N('O23', 'Marshall Gambit', 'd4 d5 c4 e6 Nc3 c6 e4 dxe4 Nxe4 Bb4+ Bd2 Qxd4 Bxb4 Qxe4+ Be2 Na6',
  'White gives a pawn to stop Black from castling and to rule the dark squares.',
  'Use the dark squares and the lead in development.', 'Take the pawn, chase the bishop b4, and bring the king to safety.',
  'Ba5 f6',
  [('6.Nc3 c5 a3 Ba5 Nf3 Nf6', 'White declines to give the pawn.'),
   ('4...Bb4 e5 c5 a3 Bxc3+ bxc3', 'Black keeps the tension in the centre.')])
N('O23', 'Noteboom Variation', 'd4 d5 c4 e6 Nc3 c6 Nf3 dxc4 a4 Bb4 e3 b5 Bd2 a5 axb5 Bxc3 Bxc3 cxb5 b3 Bb7',
  'Black gets two connected passed pawns; White gets the centre.',
  'Use the centre with e4 and attack before the pawns run.', 'Push the a- and b-pawns with piece support.',
  'bxc4 b4 Bb2 Nf6 Bd3',
  [('5.e4 b5 Be2 Nf6 e5 Nd5', 'White takes the centre and lets the pawn go.'),
   ('5.e3 b5 a4 Bb4 Bd2 a5', 'White reaches the same position by another order.')])
N('O24', 'Hennig-Schara Gambit', 'd4 d5 c4 e6 Nc3 c5 cxd5 cxd4 Qxd4 Nc6 Qd1 exd5 Qxd5 Bd7 Nf3 Nf6 Qd1 Bc5',
  'Black gives a pawn for quick development.',
  'Keep the pawn, develop with e3 and Be2, and castle.', 'Develop with gain of time, castle long, and attack.',
  'e3 Qe7 Be2 O-O-O',
  [('5.Qa4+ Bd7 Qxd4 exd5 Qxd5 Nc6', 'White checks first and still wins the pawn.'),
   ('7.Nxd5 Be6 Nc3 Qxd1+ Kxd1 O-O-O+', 'White takes with the knight and Black gets quick play for the pawn.')])
# ---------------------------------------------------------------- Indian defences
N('O27', 'Leningrad Variation', 'd4 Nf6 c4 e6 Nc3 Bb4 Bg5 h6 Bh4 c5 d5 d6 e3 Bxc3+ bxc3 e5',
  'White answers the pin with a pin of his own on f6.',
  'Keep the pin, take space with d5, and use the bishop pair.', 'Close the centre and attack the doubled c-pawns.',
  'f3 Bf5' ,
  [('6...b5 dxe6 fxe6 cxb5 d5', 'Black gives a pawn for the centre.'),
   ('7...exd5 cxd5 Nbd7 Bb5 O-O', 'Black opens the e-file.')])
N('O28', 'Averbakh Variation', 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5 c5 d5 e6 Qd2 exd5 exd5 Re8 Nf3',
  'White develops the bishop to g5 so that ...e5 does not work at once.',
  'Stop ...e5 and ...h6, take space, and attack on the king side.', 'Hit the centre with ...c5 or prepare ...e5 with ...Na6.',
  'Bg4 O-O Nbd7',
  [('6...e5 dxe5 dxe5 Qxd8 Rxd8 Nd5', 'Trap: Black plays ...e5 too early and loses material to the pin.'),
   ('6...Na6 Qd2 e5 d5 c6', 'Black prepares ...e5 with the knight.')])
N('O28', 'Fianchetto Variation', 'd4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 Nc3 e5 e4 c6 h3',
  'White fianchettoes too and makes a king-side attack hard for Black.',
  'Keep the centre strong and use the extra space.', 'Press d4 and e4 with ...exd4, ...Re8 and ...Nc5.',
  'Re8 Re1 exd4 Nxd4 Nc5',
  [('6...Nc6 Nc3 a6 d5 Na5 Nd2 c5', 'Black attacks c4 on the queenside.', 'Panno Variation'),
   ('6...c5 Nc3 Nc6 d5 Na5 Nd2 a6', 'Black hits the centre with ...c5.', 'Yugoslav Variation')])
N('O30', 'Fianchetto Variation', 'd4 Nf6 c4 g6 g3 d5 cxd5 Nxd5 Bg2 Bg7 Nf3 O-O O-O Nb6 Nc3 Nc6 e3',
  'White plays g3 and avoids the big exchange centre.',
  'Press the queenside with the bishop g2 and play d5.', 'Attack d4 with ...Nb6, ...Nc6 and ...e5.',
  'e5 d5 Na5',
  [('3...c6 Bg2 d5 Nf3 Bg7 O-O O-O', 'Black builds a very solid position.'),
   ('6.e4 Nb6 Ne2 e5 d5 c6', 'White takes the centre and Black breaks it.')])
N('O31', 'Taimanov Attack', 'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Bb5+ Nfd7 a4 O-O Nf3 Na6 O-O Nb4',
  'White plays f4 and checks on b5 to disturb the black pieces.',
  'Push e5 at the right time and use the big centre.', 'Move the knight to d7, castle, and play on the queenside.',
  'Re1 a6 Bf1',
  [('8...Nbd7 e5 dxe5 fxe5 Nh5 e6 Qh4+', 'Black blocks with the other knight; the game is very sharp and White is better.'),
   ('8.Nf3 O-O Be2 Re8 e5 dxe5 fxe5', 'White plays the Four Pawns style attack.')])
N('O31', 'Czech Benoni', 'd4 Nf6 c4 c5 d5 e5 Nc3 d6 e4 Be7 Nf3 O-O h3 Ne8 Bd3 Nd7',
  'Black closes the centre with ...e5 and plays a slow game.',
  'Use the extra space; play g4 to stop ...f5.', 'Trade the dark bishops with ...Bg5 and break with ...f5 or ...b5.',
  'O-O g6',
  [('6.Be2 O-O Nf3 Ne8 O-O Nd7', 'White develops simply.'),
   ('6.g3 O-O Bg2 Ne8 Nge2 Nd7', 'White fianchettoes the bishop.')])
N('O32', 'Hopton Attack 2.Bg5', 'd4 f5 Bg5 g6 Nc3 d5 e3 Bg7 h4 c6',
  'White pins early and tries to disturb the king side.',
  'Play Nc3, e3 and h4-h5 to open the king side.', 'Fianchetto, hold the centre with ...d5, and develop.',
  'Nf3 Nd7 Bd3 Ngf6',
  [('2...h6 Bh4 g5 e3 Nf6 Bg3 d6', 'Black chases the bishop; 4.e3 threatens Qh5 mate.'),
   ('2...Nf6 Bxf6 exf6 e3 d5 c4', 'White doubles the f-pawns.')])
# ---------------------------------------------------------------- English
N('O35', 'Botvinnik System', 'c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6 Nge2 Nge7 O-O O-O d3 Be6 Nd5',
  'White puts pawns on c4, d3 and e4 and controls d5.',
  'Use d5, then play f4 or b4.', 'Use d4 and play ...f5 or ...Qd7 and ...Bh3.',
  'Qd7 Be3 f5',
  [('5...Nf6 Nge2 O-O O-O d6 d3', 'Black develops the knight to f6.'),
   ('5...h5 h4 d6 d3', 'Black attacks at once on the king side.')])
N('O35', 'Mikenas Attack', 'c4 Nf6 Nc3 e6 e4 d5 e5 d4 exf6 dxc3 bxc3 Qxf6 d4 e5',
  'White takes the centre with e4 before Black can play ...Bb4.',
  'Push e5, open the game, and use the pawn centre.', 'Hit back with ...d5 and ...d4 and develop with speed.',
  'Qe2 Be7 Qxe5',
  [('3...c5 e5 Ng8 Nf3 Nc6 d4 cxd4 Nxd4 Nxe5', 'Black goes home and White gives a pawn for development.'),
   ('4...Ne4 Nf3 Be7 Qc2 Nxc3', 'Black puts the knight in the centre.')])
N('O35', 'English Four Knights', 'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6 O-O Be7 d3 O-O a3 Be6 b4 f6',
  'All four knights come out and White plays a Dragon with one extra move.',
  'Fianchetto, castle, and take queenside space with a3 and b4.', 'Hold e5 with ...f6, castle, and use the knight b6 and the d4 square.',
  'Be3 Nd5 Nxd5 Bxd5',
  [('4.e3 Bb4 Qc2 O-O Nd5 Re8', 'White prepares d4 and puts a knight on d5.'),
   ('4...Bb4 Bg2 O-O O-O e4 Ng5 Bxc3 bxc3 Re8', 'Black pins the knight and pushes ...e4.')])
# ---------------------------------------------------------------- Gambits: declined and other replies
N('G01', "King's Gambit Declined 2...Bc5", 'e4 e5 f4 Bc5 Nf3 d6 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2',
  'Black does not take the pawn and develops the bishop to c5, where it stops short castling.',
  'Build the centre with c3 and d4.', 'Keep the bishop c5 active and attack e4.',
  'Qe7 Bd3 Nd5',
  [('3.fxe5 Qh4+ g3 Qxe4+ Qe2 Qxh1', 'Trap: White takes on e5 and loses the rook.'),
   ('4.Nc3 Nf6 Bc4 Nc6 d3 O-O', 'White develops quietly.')])
N('G01', 'Modern Defence 3...d5', 'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7 d4 O-O',
  'Black gives the pawn back at once and develops freely.',
  'Take the centre with d4 and win the f4 pawn back.', 'Open the centre, castle, and keep the pieces active.',
  'Bxd5 Qxd5 Bxf4 c5',
  [('5.Bb5+ c6 dxc6 Nxc6 d4 Bd6', 'White keeps a pawn and Black gets quick development.'),
   ('5.Nc3 Nxd5 Nxd5 Qxd5 d4 Be7', 'White trades knights and takes the centre.')])
N('G01', 'Cunningham Defence', 'e4 e5 f4 exf4 Nf3 Be7 Bc4 Nf6 e5 Ng4 O-O d5 exd6 Qxd6 d4 O-O',
  'Black prepares a check on h4 and develops fast.',
  'Develop with Bc4 and O-O and win the f4 pawn back.', 'Develop with ...Nf6 and hold the f4 pawn for a while.',
  'Nc3 Be6',
  [('4...Bh4+ Kf1 d5 Bxd5 Nf6', 'Black gives the check and White loses castling.'),
   ('4.Nc3 Bh4+ Ke2 d5 Nxd5 Nf6', 'White walks with the king but takes the centre.')])
N('G01', 'Allgaier Gambit', 'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ng5 h6 Nxf7 Kxf7 Bc4+ d5 Bxd5+ Kg7 d4 Nf6',
  'White gives a knight on f7 for an attack; with good defence Black is better.',
  'Open lines, develop with speed, and attack the king.', 'Return a pawn with ...d5, step to g7, and develop.',
  'Nc3 Bb4',
  [('5.Ne5 Nf6 d4 d6 Nd3 Nxe4', 'White plays the sounder Kieseritzky move.', 'Kieseritzky'),
   ('5...Nf6 e5 d5 exf6 Bd6 Bd3', 'Black gives the knight back, protects f4, and keeps the strong pawns.')])
N('G06', 'Smith-Morra Declined', 'e4 c5 d4 cxd4 c3 d5 exd5 Qxd5 cxd4 Nc6 Nf3 Bg4 Nc3 Bxf3 gxf3 Qxd4',
  'Black does not take on c3 and opens the centre with ...d5.',
  'Develop with gain of time on the queen and use the open lines.', 'Return to a safe Alapin-type position and press d4.',
  'Qxd4 Nxd4 Nb5',
  [('3...d3 Bxd3 Nc6 c4 g6 Nf3 Bg7', 'Black gives the pawn back and White gets a Maroczy-type bind.'),
   ('3...Nf6 e5 Nd5 Nf3 Nc6 cxd4 d6', 'Black reaches the Alapin Sicilian.')])
N('G08', 'Vienna Gambit Declined 3...d6', 'e4 e5 Nc3 Nf6 f4 d6 Nf3 Nc6 Bb5 Bd7 d3 exf4 Bxf4 Be7 O-O O-O',
  'Black protects e5 instead of taking on f4 or playing ...d5.',
  'Develop with Nf3 and Bb5 and use the f-file.', 'Stay solid, castle, and trade on f4 at the right time.',
  'Qd2 a6',
  [('4...Nbd7 d4 exd4 Qxd4 c6', 'Black covers e5 with the other knight.'),
   ('3...Nc6 fxe5 Nxe5 d4 Ng6 e5 Ng8', 'Black develops too naturally and White pushes the knights back.')])
N('G12', 'Tennison Gambit Declined', 'e4 d5 Nf3 e6 d4 Nf6 e5 Nfd7 c3 c5 Bd3 Nc6 O-O Be7',
  'Black does not take on e4 and reaches a French Defence. Taking with 2...dxe4 is the best answer to the gambit.',
  'Play the French with d4 and e5 and use the space.', 'Attack the centre with ...c5 as in the French.',
  'Re1 cxd4 cxd4 Nb6',
  [('2...Nf6 e5 Ne4 d3 Nc5 d4 Ne6', 'Black attacks e4 and White takes space.'),
   ('2...c6 Nc3 Bg4 h3 Bxf3 Qxf3 e6', 'Black plays a Caro-Kann setup.')])
N('G13', 'Blackmar-Diemer Declined', 'd4 d5 e4 dxe4 Nc3 Nf6 f3 c6 Bc4 exf3 Nxf3 Bf5 O-O e6 Ne5',
  'Black delays taking on f3 and builds the solid ...c6 and ...e6 wall.',
  'Develop fast, use the f-file, and put a knight on e5.', 'Develop the bishop to f5, play ...e6, and keep the extra pawn.',
  'Bg6 g4 Nbd7',
  [('4...e3 Bxe3 e6 Bd3 Be7 Qd2 c5', 'Black gives the pawn back and avoids open lines.'),
   ('4...e6 fxe4 Bb4 a3 Bxc3+ bxc3 Nxe4', 'Black hits the centre at once.')])
N('G15', 'Staunton Gambit Declined', 'd4 f5 e4 e6 exf5 exf5 Bd3 d5 Nf3 Nf6 O-O Be7 Ne5 O-O',
  'Black refuses the pawn and builds a French-type centre. Taking with 2...fxe4 is the best answer.',
  'Trade on f5, put a knight on e5, and use the open e-file.', 'Support the centre with ...d5 and castle fast.',
  'Nc3 c6 Re1',
  [('2...d6 exf5 Bxf5 Qf3 Qc8 Bd3', 'Black protects with ...d6 and White gains time.'),
   ('3.Nc3 Nf6 exf5 exf5 Bf4', 'White develops before the centre is fixed.')])
N('G17', 'Benko Gambit Declined', 'd4 Nf6 c4 c5 d5 b5 Nf3 g6 cxb5 a6 b6 d6 Nc3 Nbd7',
  'White does not win a pawn and keeps the queenside closed.',
  'Return the pawn with b6 and play a4-a5 to hold the queenside.', 'Win the b6 pawn, fianchetto, and use the open b-file.',
  'e4 Bg7 a4',
  [('4.a4 bxc4 Nc3 d6 e4 g6', 'White attacks b5 with the a-pawn.'),
   ('4.Nd2 bxc4 e4 e6 dxe6 dxe6', 'White prepares e4 and keeps the pawns.')])
N('G18', 'Budapest Gambit Declined', 'd4 Nf6 c4 e5 e3 exd4 exd4 d5 Nc3 Be7 Nf3 O-O',
  'White does not take on e5; the game is about equal.',
  'Develop calmly; a position with an isolated pawn is possible.', 'Open the centre with ...exd4 and ...d5.',
  'Bd3 dxc4 Bxc4',
  [('3.d5 Bc5 Nc3 d6 h3 O-O', 'White pushes past and Black gets an active bishop.'),
   ('3.e4 Nxe4 dxe5 Bb4+ Nd2 d6 Bd3 Bf5', 'White gives up e4 and Black attacks. This is worse than taking on e5.')])
N('G19', 'Albin Counter-Gambit Declined', 'd4 d5 c4 e5 e3 exd4 exd4 Nf6 Nc3 Be7 Nf3 O-O Be2 dxc4 Bxc4',
  'White declines the pawn; the best answer is still 3.dxe5.',
  'Develop fast and accept a normal isolated-pawn position.', 'Trade on d4, castle, and play against the d4 pawn.',
  'Nbd7 O-O Nb6 Bb3',
  [('3.cxd5 Qxd5 dxe5 Qxd1+ Kxd1 Nc6', 'White trades and Black wins the pawn back.'),
   ('3.dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4 exf2+ Ke2 fxg1=N+', 'Trap: White plays e3 too early and Black promotes to a knight with check.', 'Lasker trap')])
N('G25', 'Blumenfeld Gambit Declined', 'd4 Nf6 c4 e6 Nf3 c5 d5 b5 Bg5 exd5 cxd5 d6 e4 a6 a4 Be7',
  'White pins with Bg5 and does not take the pawns.',
  'Keep the strong pawn on d5 and break the queenside with a4.', 'Hold b5, trade pieces with ...Nxe4 ideas, and castle.',
  'Bxf6 Bxf6 axb5 Bxb2',
  [('5...h6 Bxf6 Qxf6 Nc3 b4 Nb5 Kd8', 'Black asks the bishop and gets the bishop pair.'),
   ('5...b4 Nbd2 d6 e4 e5', 'Black closes the queenside.')])


# ---------------------------------------------------------------- New openings (each with two variations)
# (id, title, kind, main line, idea, White's plan, Black's plan, key squares, [(name, line, note), ...],
#  (trap name, line, why), expert line, [(reply heading, line, why), ...])
NEW_OPENINGS = [
 ('O43', "Owen's Defence", 'defence', 'e4 b6 d4 Bb7 Bd3 e6 Nf3 c5 c3 Nf6 Qe2 Be7 O-O Nc6 a3 O-O',
  'Black fianchettoes with ...Bb7, attacks e4 at once, and hits the centre later with ...c5.',
  'Take the full centre, protect e4 with Bd3 and Qe2, support d4 with c3, and castle.', 'Press e4 with ...Bb7 and ...Nf6, then hit d4 with ...c5 and ...Nc6.',
  'White: pawns on e4 and d4. Black: bishop b7, knight f6, pawn c5.',
  [('Bb4 Pin', 'e4 b6 d4 Bb7 Nc3 e6 Nf3 Bb4 Bd3 Nf6 Qe2 d5', 'White develops with Nc3 and Black pins the knight to attack e4.'),
   ('French-type Centre', 'e4 b6 d4 Bb7 Bd3 e6 Nf3 d5 e5 c5 c3 Ne7', 'Black closes the centre with ...d5 and plays like the French Defence.')],
  ('Greedy ...f5', 'e4 b6 d4 Bb7 Bd3 f5 exf5 Bxg2 Qh5+ g6 fxg6 Bg7 gxh7+ Kf8 Nh3 Bxh1', 'Black opens the king side to win a rook; White gets a winning attack.'),
  'e4 b6 d4 Bb7 Bd3 e6 Nf3 c5 c3 Nf6 Qe2 Be7 O-O Nc6 a3 O-O Rd1',
  [('Reply 2.Nc3 Bb7 3.d4', 'e4 b6 Nc3 Bb7 d4 e6 Nf3 Bb4', 'White develops first and reaches the pin line.'),
   ('Reply 3.f3', 'e4 b6 d4 Bb7 f3 e6 Be3 d5', 'White protects e4 with a pawn and Black hits the centre.')]),
 ('O44', 'English Defence', 'defence', 'd4 e6 c4 b6 e4 Bb7 Bd3 Bb4+ Bd2 Bxd2+ Qxd2 f5 Nc3 Nf6',
  'Black lets White build a big centre and attacks it with ...Bb7, ...Bb4+ and ...f5.',
  'Take the centre with c4 and e4, protect e4, and develop calmly.', 'Fianchetto with ...Bb7, give the check on b4, and attack e4.',
  'White: pawns on c4, d4, e4. Black: bishop b7, check on b4, pawn f5.',
  [('Bb4 with Nc3', 'd4 e6 c4 b6 Nc3 Bb7 e4 Bb4 f3 f5 exf5 Nh6', 'Black pins the knight and gives a pawn for quick play.'),
   ('Quiet a3', 'd4 e6 c4 b6 a3 Bb7 Nc3 f5 d5 Nf6 g3 Na6', 'White stops ...Bb4 and takes space with d5.')],
  ('Taking on g2 too early', 'd4 e6 c4 b6 e4 Bb7 Bd3 f5 exf5 Bxg2 Qh5+ g6 fxg6 Bg7 gxh7+ Kf8 Bg5', 'Black wins a rook, but the king is open and White gets a very strong attack.'),
  'd4 e6 c4 b6 e4 Bb7 Bd3 Bb4+ Bd2 Bxd2+ Qxd2 f5 Nc3 Nf6 f3 fxe4 fxe4',
  [('Reply 3.Nf3', 'd4 e6 c4 b6 Nf3 Bb7 g3 Nf6 Bg2 Be7', "White develops and reaches a Queen's Indian."),
   ('Reply 4.Qc2', 'd4 e6 c4 b6 e4 Bb7 Qc2 Bb4+ Bd2 Bxd2+ Nxd2 Nf6', 'White protects e4 with the queen and Black trades bishops and develops.')]),
 ('O45', "Black Knights' Tango", 'defence', 'd4 Nf6 c4 Nc6 Nf3 e6 Nc3 Bb4 Qc2 d6 a3 Bxc3+ Qxc3 O-O',
  'Black develops both knights first and asks White to choose a plan.',
  'Develop with Nf3 and Nc3, keep the centre flexible, and avoid pushing too far.', 'Attack d4 with the knights, pin with ...Bb4, and break with ...e5.',
  'White: pawns c4 and d4. Black: knights c6 and f6, bishop b4.',
  [('White Pushes d5', 'd4 Nf6 c4 Nc6 d5 Ne5 e4 e6 f4 Ng6 Bd3 exd5 cxd5 Bc5', 'White chases the knight and Black attacks the big centre.'),
   ('Fianchetto Line', 'd4 Nf6 c4 Nc6 Nf3 e6 g3 d5 Bg2 dxc4 O-O Rb8', 'White fianchettoes and Black takes on c4 as in the Catalan.')],
  ('Pushing too far', 'd4 Nf6 c4 Nc6 d5 Ne5 f4 Ng6 e4 e5 f5 Nf4 Bxf4 exf4 Nf3 Nxe4', 'White pushes too many pawns and Black opens the centre with a strong game.'),
  'd4 Nf6 c4 Nc6 Nf3 e6 Nc3 Bb4 Qc2 d6 a3 Bxc3+ Qxc3 O-O b4 e5',
  [('Reply 3.Nc3', 'd4 Nf6 c4 Nc6 Nc3 e5 d5 Ne7 e4 Ng6', 'White lets Black play ...e5 at once.'),
   ('Reply 4.a3', 'd4 Nf6 c4 Nc6 Nf3 e6 a3 d5 Nc3 Be7', "White stops the pin and Black plays a Queen's Gambit setup.")]),
 ('O46', 'Baltic Defence', 'defence', 'd4 d5 c4 Bf5 Nc3 e6 Nf3 c6 Qb3 Qb6 c5 Qc7 Bf4 Qc8',
  'Black brings the light-squared bishop out before closing it in with ...e6.',
  'Attack b7 and d5 with Qb3 and cxd5, because the bishop has left c8.', 'Develop the bishop, support d5 with ...e6 and ...c6, and hold b7.',
  'White: queen b3 against b7. Black: bishop f5, pawns c6, d5, e6.',
  [('cxd5 Bxb1', 'd4 d5 c4 Bf5 cxd5 Bxb1 Qa4+ c6 Rxb1 Qxd5 Nf3 Nf6', 'White opens the centre and takes the bishop pair.'),
   ('Qb3 Attack', 'd4 d5 c4 Bf5 Qb3 e5 Qxb7 Nd7 Nc3 exd4 Nxd5 Bd6', 'White takes on b7 and Black gives pawns for quick development.')],
  ('Losing the b7 pawn', 'd4 d5 c4 Bf5 Nc3 e6 Qb3 Nf6 Qxb7 Nbd7 c5', 'Black forgets the b7 pawn. White takes it and gains space with c5. Play 4...Nc6 instead.'),
  'd4 d5 c4 Bf5 Nc3 e6 Nf3 c6 Qb3 Qb6 c5 Qc7 Bf4 Qc8 e3 Nf6',
  [('Reply 3.Nf3', 'd4 d5 c4 Bf5 Nf3 e6 Nc3 c6 e3 Nd7', 'White develops and Black gets the solid setup.'),
   ('Reply 3.e3', 'd4 d5 c4 Bf5 e3 e6 Nc3 Nf6 Nf3 c6', 'White plays quietly and Black is close to a Slav.')]),
 ('O47', 'St George Defence', 'defence', 'e4 a6 d4 b5 Nf3 Bb7 Bd3 e6 O-O c5 c3 Nf6 Re1 Be7',
  'Black takes space with ...a6 and ...b5 and attacks e4 with ...Bb7. White has more centre.',
  'Take the centre, protect e4 with Bd3, castle, and play a4 against b5.', 'Fianchetto, hit d4 with ...c5, and develop with ...Nf6.',
  'White: pawns e4 and d4. Black: pawns a6 and b5, bishop b7, pawn c5.',
  [('Early a4', 'e4 a6 d4 b5 a4 Bb7 axb5 axb5 Rxa8 Bxa8 Nd2 e6 Bxb5 Nf6', 'White attacks b5 at once and wins a pawn; Black gets play against e4.'),
   ('Space Advance e5', 'e4 a6 d4 b5 Nf3 Bb7 Bd3 e6 O-O Nf6 e5 Nd5 a4 b4', 'White gains space and Black uses the d5 square.')],
  ('Forgetting e4', 'e4 a6 d4 b5 c4 Bb7 cxb5 Bxe4 bxa6 Bxb1 Rxb1 e6', 'White wins space but loses the e4 pawn. Protect e4 first.'),
  'e4 a6 d4 b5 Nf3 Bb7 Bd3 e6 O-O c5 c3 Nf6 Re1 Be7 Nbd2',
  [('Reply 3.Bd3', 'e4 a6 d4 b5 Bd3 Bb7 Nf3 e6', 'White protects e4 first and reaches the main line.'),
   ('Reply 3.f4', 'e4 a6 d4 b5 f4 Bb7 Bd3 e6', 'White takes more space and Black attacks the centre.')]),
]

# plans for the variations of the new openings: (opening id, variation index) -> (White, Black)
NEW_PLANS = {
    ('O43', 0): ('Protect e4 with Bd3 and Qe2, castle, and ask the bishop b4 with a3.', 'Pin with ...Bb4, attack e4 with ...Nf6 and ...d5.'),
    ('O43', 1): ('Use the space after e5 and attack on the king side.', 'Trade the light-squared bishops with ...Ba6 and hit d4 with ...c5.'),
    ('O44', 0): ('Hold the centre with f3 and take the f5 pawn.', 'Pin with ...Bb4, give a pawn on f5, and check on h4.'),
    ('O44', 1): ('Stop the pin with a3 and take space with d5.', 'Control e4 with ...f5 and ...Nf6 and attack the d5 pawn.'),
    ('O45', 0): ('Hold the big centre and develop fast behind it.', 'Open the e-file and attack the centre with ...Bc5.'),
    ('O45', 1): ('Win the c4 pawn back with Qa4 or a4 and use the bishop g2.', 'Keep the c4 pawn for a while with ...Rb8 and ...b5.'),
    ('O46', 0): ('Use the bishop pair and the centre with e3 and Bd3.', 'Develop quickly and hold d5 with the queen and the knight.'),
    ('O46', 1): ('Take the pawns, then finish development and castle.', 'Give pawns for quick development and attack the queen.'),
    ('O47', 0): ('Open the a-file, win b5, and protect e4.', 'Attack e4 with ...Bb7 and ...Nf6 and develop fast.'),
    ('O47', 1): ('Use the e5 pawn and attack on the king side.', 'Use the d5 square and hit the centre with ...c5.'),
}
