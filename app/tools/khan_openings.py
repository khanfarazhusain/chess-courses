"""FARAZ KHAN's own two openings: the Khan Gambit (G29) and the Khan Poisonous Knight (O48).

GAMBITS and OPENINGS have the form of NEW_OPENINGS in opening_new_vars.py. NEW are their variation lessons (same form as there).
LINES are the lines found for them, all of them: {id: [(group, name, moves, note)]}. build_opening.py shows them in Level 8 of the lesson,
build_trainer.py gives each one to the trainer, the Opening Repertoire and the Opening Lab. check() says if a line is not legal, not unique,
or is called Mate without being mate.
"""
K = 'b3 d5 Bb2 Nf6 e3 e6 g4'
KM = K + ' Be7 g5 Nfd7 h4 O-O Bd3'
Z = 'b3 Nf6 Bb2 e6 e3 Be7 Nf3 O-O h4'
ZN = Z + ' b6 Bd3 c5 Ng5'
ZM = ZN + ' h6 Qf3'
TAKEN = ZM + ' hxg5 hxg5'

GAMBITS = [
 ('G29', 'Khan Gambit', 'gambit', KM,
  'White leaves the centre empty, puts the bishop on b2, and throws the g-pawn forward when ...e6 has shut in the bishop on c8.',
  'Chase the knight away from f6 with g5, aim both bishops at his king, and bring the rook into play with the h-pawn. Castle by hand later.',
  'Hit back in the centre with ...e5 or ...c5 before the attack starts, and do not castle into the two bishops too early.',
  'White: bishops b2 and d3, pawns g5 and h4, queen ready for h5. Black: the knight has left f6, so g7 and h7 are weak.',
  [('Khan Gambit: Double Bishop Sacrifice', KM + ' c5 Bxh7+ Kxh7 Qh5+ Kg8 Bxg7 Kxg7 Qh6+ Kg8 Nf3',
    'White gives both bishops and opens the king. Nf3 is the quiet move that wins; the hasty g6 only draws.'),
   ('Khan Gambit: 7...Nc6, a Draw in Hand', KM + ' Nc6 Bxh7+ Kxh7 Qh5+ Kg8 Bxg7 Kxg7 Qh6+ Kg8 g6 fxg6 Qxg6+ Kh8 Qh6+ Kg8',
    'Here the knight helps the king in time. White still has a draw by checking again and again.')],
  ('12.g6 draw', KM + ' c5 Bxh7+ Kxh7 Qh5+ Kg8 Bxg7 Kxg7 Qh6+ Kg8 g6 fxg6 Qxg6+ Kh8 Qh6+ Kg8',
   'In this line 12.g6 lets Black escape with a draw. Play 12.Nf3 first and keep the whole attack.'),
  KM + ' e5 Bf5 Nc6 Nc3 d4 Ne4 Nc5 Bxc8 Qxc8 Nxc5',
  [('If Black hits back with 7...e5', KM + ' e5 Bf5 Nc6 Nc3 d4 Ne4', "Black's best answer. White gives up the sacrifice and trades pieces; Black is a little better."),
   ('If Black plays 7...f5', KM + ' f5 Nc3 c5 f4 Nc6 Nf3', 'The h7 square is covered. White stops ...f4 and the game is level.'),
   ('If Black takes on g4', K + ' Nxg4 Qxg4 e5 Qg3', 'The queen was watching g4 all the time. White wins a knight for a pawn.')]),
]

OPENINGS = [
 ('O48', 'Khan Poisonous Knight', 'opening', ZM,
  'White does not castle. The knight goes to g5 and stays there when it is attacked: whoever takes it opens the h-file for the rook.',
  'Play h4, Bd3 and Ng5. Look at h7, at the h-file, and at the rook on a8 behind the pawn on b6.',
  'Do not take the knight. Close the long diagonal with ...Nc6 or ...d5 and let the white knight stand.',
  'White: knight g5, pawn h4, rook h1, bishops b2 and d3, queen f3. Black: weak h7 and g7, rook a8 on the long diagonal.',
  [('Khan Poisonous Knight: the Poison Is Taken', TAKEN,
    'The h-file is open. Every legal move of Black now loses to a forced mate.'),
   ('Khan Poisonous Knight: 8...Nc6, the Best Defence', ZM + ' Nc6 g4 d5 Be2 Bb7 Qg2 d4 Bf3',
    "Black guards the rook and leaves the knight alone. Black is better now, so keep attacking with g4 and g5.")],
  ('Rook on a8', ZM + ' Ba6 Qxa8 Bxd3 cxd3 d5 Qxa7',
   'The queen on f3 looks at h7 and at a8. Black blocks nothing, so White takes the rook at once.'),
  ZM + ' d5 g4 Nc6 Be2 Bb7 Na3 d4 Qh3',
  [('If Black closes the diagonal with 8...d5', ZM + ' d5 g4 Nc6 Be2', 'A good defence: Black is better. White keeps the attack going with g4.'),
   ('If Black plays ...Bb7 first', Z + ' b6 Bd3 Bb7 Ng5 h6 Nh3', 'Never play Qf3 when the bishop stands on b7: it takes the queen. Go back with the knight.'),
   ('If Black plays 6...d5', Z + ' b6 Bd3 d5 g4 Bb7 g5 Ne4', 'White pushes the g-pawn at once and the chances are level.')]),
]

NEW = []


def N(parent, name, line, idea, wp, bp, more, replies):
    NEW.append((parent, name, line, idea, wp, bp, more, replies))


# ---------------------------------------------------------------- Khan Gambit, the rest of the repertoire
N('G29', 'Khan Gambit: the Safe Way 7.Nc3', K + ' Be7 g5 Nfd7 h4 O-O Nc3 c5 f4 d4 Ne4 Nc6 Nf3',
  'When you do not want to give anything: develop the knight, hold g5 with f4, and attack slowly.',
  'Play f4 and Nf3, put the knight on e4, and push the h-pawn.', 'Gain space with ...c5 and ...d4 and develop the queenside.',
  'b6 Qe2', [('7...c6 d4 b5 f4', 'Black attacks on the other wing. White closes the centre and keeps the space.'),
             ('7...a6 Qg4 c5 Nf3 Nc6 O-O-O', 'White may also castle long. The rook comes to d1.')])
N('G29', 'Khan Gambit: 4...c5 in the Centre', K + ' c5 g5 Ne4 d3 Nd6 h4 Nc6 Bg2 h6 Nf3',
  'Black takes the centre and the knight jumps to e4. White chases it with d3 and puts the bishop on g2.',
  'Chase the knight with d3, hold g5 with h4, and press on d5 with Bg2.', 'Put the knight on d6 and open the h-file with ...h6.',
  'hxg5 hxg5', [('5...Nfd7 h4 Nc6 Nc3', 'The knight goes back. White holds g5 and develops.'),
                ('5...Ng8 h4 Nc6 Bg2', 'The knight goes home and Black has lost time.')])
N('G29', 'Khan Gambit: 4...Nc6', K + ' Nc6 g5 Ne4 d3 Nd6 h4 h6 g6 e5 Qh5',
  'Black develops first. White gains space and gives the g-pawn back at the right moment.',
  'Chase the knight, keep the h-file tension, and bring the queen to h5.', 'Play ...e5 and use the big centre.',
  'Be6 Bh3', [('5...Nd7 h4 Nc5 d4', 'The knight goes back and White takes the centre after all.'),
              ('5...Ng8 h4 e5 Nc3', 'The knight is back at home and White develops with an attack on d5.')])
N('G29', 'Khan Gambit: 4...h6 Stops the Pawn', K + ' h6 h3 c5 Bg2 Nc6 Ne2 b6 O-O Bb7 c4',
  'Black stops g5. White guards g4 and plays a calm game with the bishop on g2.',
  'Protect g4 with h3, develop with Bg2 and Ne2, and attack d5 with c4.', 'Take the centre with ...c5 and ...Nc6 and finish development.',
  'dxc4 bxc4', [('5...Bd6 Bg2 O-O Nc3', 'White develops and can still castle by hand.'),
                ('5...e5 Bxe5 Bd6 Bb2', 'Black gives a pawn for open lines. Take it and go back.')])
N('G29', 'Khan Gambit: 4...e5 Gives a Pawn', K + ' e5 Bxe5 Nc6 Bxf6 Qxf6 Nc3 d4 Nd5 Qd6 Bg2',
  'Black gives the e-pawn for quick development. White takes it and puts a knight on d5.',
  'Take the pawn, trade on f6, and jump to d5.', 'Attack quickly with ...d4 and ...h5 before White is ready.',
  'Bd7 c3', [('5...Bxg4 Bxf6 Qxf6 Qxg4 Qxa1 Qc8+ Ke7 Bd3', 'White gives the rook on a1 and hunts the king in the middle.'),
             ('5...Nxg4 Bg3 h5 h3', 'The bishop goes back and the knight must move again.')])
N('G29', 'Khan Gambit: 4...Ne4 Jumps Early', K + ' Ne4 d3 Nd6 h4 b6 Bg2 Bb7 h5',
  'The knight runs before it is attacked. White wins time with d3.',
  'Play d3, then h4 and Bg2: the whole king side moves forward.', 'Put the bishop on b7 and hit back with ...c5.',
  'c5 c4 Qd7 cxd5', [('5...Nc5 Nd2 e5 Bxe5 Nc6 Bg3', 'The e-pawn is free: take it and bring the bishop back.'),
                     ('5...Nf6 g5 Nfd7 h4', 'The knight is back and White has an extra move.')])
N('G29', 'Khan Gambit: 5...Ne4 and the Pawn on g7', K + ' Be7 g5 Ne4 d3 Nd6 Bxg7 Rg8 Bb2',
  'When the knight leaves the long diagonal, the pawn on g7 is free.',
  'Take on g7, go back to b2, and use the open long diagonal.', 'Win the g5 pawn back and use the open g-file.',
  'Bxg5 Qh5 c5 Qxh7', [('6...Nxg5 h4 f6 hxg5', 'The knight on g5 is caught by the h-pawn.'),
                       ('6...Nc5 Bxg7 Rg8 Bb2', 'The same pawn falls.')])
N('G29', 'Khan Gambit: 3...c5, Play Nf3', 'b3 d5 Bb2 Nf6 e3 c5 Nf3 e6 Be2 Nc6 d4 cxd4 Nxd4',
  'Black did not shut in the bishop on c8, so g4 would be wrong. White plays a normal game.',
  'Develop with Nf3 and Be2 and hit the centre with d4 or c4.', 'Take space with ...c5 and ...Nc6.',
  'Qa5+ c3 Nxd4 Qxd4', [('5.Bb5+ Nbd7 O-O Be7 c4', 'White may also check first and castle quickly.'),
                        ('4...Nc6 Bb5 e6 Ne5', 'White puts a knight on e5 and attacks c6.')])
N('G29', 'Khan Gambit: 3...Bg4, Play Nf3', 'b3 d5 Bb2 Nf6 e3 Bg4 Nf3 h6 c4 e6 Bd3 c6 h3 Bxf3 Qxf3',
  'The bishop came out before ...e6. White breaks the pin slowly and wins the two bishops.',
  'Play c4 and h3 and take back with the queen.', 'Build a solid wall with ...c6 and ...e6.',
  'Na6 Nc3', [('4...Bh5 h3 Nbd7 g4 Bg6 g5 Ne4', 'With the bishop on h5 the g-pawn runs with tempo after all.'),
              ('4...e5 Bxe5 Nc6 Bb2', 'The e-pawn is free.')])
N('G29', 'Khan Gambit: 3...g6, Play c4', 'b3 d5 Bb2 Nf6 e3 g6 Nf3 c5 c4 dxc4 Bxc4 Bg7 O-O O-O d4',
  'Black blocks the long diagonal. White opens the centre instead.',
  'Trade on c4 and play d4 with active pieces.', 'Finish the king side and press on d4.',
  'cxd4 Nxd4', [('4...Bg7 c4 O-O Nc3', 'White attacks d5 with the c-pawn.'),
                ('5...Bg7 cxd5 Nxd5 Bxg7 Rg8 Bb2', 'The knight left the long diagonal, and White wins the bishop on g7.')])
N('G29', 'Khan Gambit: 3...Nc6, Play Nf3', 'b3 d5 Bb2 Nf6 e3 Nc6 Nf3 a6 d4 Bg4 Be2 Ne4 c4',
  'The knight blocks the c-pawn. White takes the centre and is a little better.',
  'Play d4 and c4 and attack d5.', 'Develop the bishop to g4 or f5 and play ...e6.',
  'e6 O-O f5 Nc3', [('4...Bg4 h3 Bh5 Bb5', 'White pins the knight on c6.'),
                    ('4...Bf5 Bb5 Bd7 O-O', 'White pins the knight and castles.')])
N('G29', 'Khan Gambit: 1...e5, Another Game', 'b3 e5 Bb2 Nc6 e3 Nf6 Bb5 e4 Nc3 a6 Bxc6 dxc6 f3',
  'Against 1...e5 there is no Khan Gambit. White attacks the pawn on e5 as in the Larsen.',
  'Attack e5 with Bb2 and Bb5, and break the pawn on e4 with f3.', 'Hold or push the e-pawn and develop quickly.',
  'Bb4 a3', [('3...d5 Bb5 e4 Ne2 Bd7', 'White trades on c6 and attacks e4 with d3.'),
             ('2...d6 e3 Nf6 c4 g6 d4', 'White opens the centre against the quiet set-up.')])
N('G29', 'Khan Gambit: 1...c5 2.Bb2 Nc6', 'b3 c5 Bb2 Nc6 e3 e5 c4 Nf6 Nc3 d6 Be2',
  'Black builds a wall on c5 and e5. White takes hold of d5.',
  'Play c4 and Nc3 and use the square d5.', 'Break with ...d5 when it is ready.',
  'd5 cxd5 Nxd5 Nf3', [('3...d5 Nf3 Nf6 Bb5', 'White pins the knight and plays Ne5 next.'),
                       ('3...Nf6 Nf3 g6 d4', 'White opens the centre before Black has castled.')])

# ---------------------------------------------------------------- Khan Poisonous Knight, the rest of the repertoire
N('O48', 'Khan Poisonous Knight: the Safe Way 8.Nh3', ZN + ' h6 Nh3 e5 g4 e4 Be2 d5 g5 d4',
  'If he has seen the trap, take the knight back to h3 and push the g-pawn instead.',
  'Run with g4 and g5 before the black centre arrives.', 'Push the centre pawns and gain time.',
  'gxh6', [('8...d5 g4 e5 g5 e4 Be2', 'The same plan: White opens the g-file.'),
           ('8...Bb7 Rg1 d5 g4', 'The rook guards g2 and the g-pawn goes forward.')])
N('O48', 'Khan Poisonous Knight: 6...Bb7, no Qf3', Z + ' b6 Bd3 Bb7 Ng5 h6 Nh3 Bxg2 Rg1 Bxh3 Qf3',
  'With the bishop on b7 the queen may not go to f3. The knight goes back, and the pawn on g2 is a new bait.',
  'Go back to h3, open the g-file, and hit a8 and g7 with the queen.', 'Leave g2 alone and play ...c5 and ...d6.',
  'Bg4 Qxa8', [('7...Bxg2 Rg1 Bb7 Bxf6 Bxf6 Bxh7+ Kh8 Qh5', 'The g-file is open now. White takes the guard on f6, then h7, and the queen comes in.'),
               ('7...d6 Bxf6 h6 Bb2', 'Mate on h7 was the threat, so White wins the knight on f6.')])
N('O48', 'Khan Poisonous Knight: 6...d5, Push g4', Z + ' b6 Bd3 d5 g4 Bb7 g5 Ne4 Nc3 Nd7 Rg1',
  'The centre is closed for a moment, so White attacks with the g-pawn and not with the knight.',
  'Play g4, g5 and Rg1.', 'Put a knight on e4 and open the centre.',
  'e5 Bxe4', [('7...Nxg4 Bxh7+ Kxh7 Ng5+ Kg8 Qxg4', 'The bishop opens h7, the knight checks, and the queen takes the knight on g4.'),
              ('7...c5 g5 Nfd7 Nc3', 'The knight goes back and White develops the attack.')])
N('O48', 'Khan Poisonous Knight: 5...d5 6...Nbd7, Play c4', Z + ' d5 Bd3 Nbd7 c4 Nc5 Be2 dxc4 bxc4 Nd3+ Bxd3 Qxd3 Qe2',
  'The knight on d7 guards f6, so 7.Ng5 does not work here. White attacks the centre with c4.',
  'Play c4, trade queens if needed, and use the b-file.', 'Trade a knight for the bishop on d3.',
  'Qxe2+ Kxe2', [('7...c5 cxd5 exd5 Nc3', 'White attacks the pawn on d5.'),
                 ('7...dxc4 bxc4 Nc5 Be2', 'The bishop keeps away from the trade.')])
N('O48', 'Khan Poisonous Knight: 5...h6, Play Nh2', Z + ' h6 Nh2 Nh7 Qg4 Bf6 Nc3 a5 Qg3',
  'Black stops Ng5. The knight steps to h2 and helps the pawn from g4 to g5.',
  'Play Nh2, g4 and g5 against the pawn on h6.', 'Close the king side and play in the centre.',
  'a4 O-O-O', [('6...d5 g4 c5 g5', 'The g-pawn opens the king side.'),
               ('6...Ne4 d3 Nc5 g4', 'The black knight loses time and the g-pawn runs.')])
N('O48', 'Khan Poisonous Knight: 5...Nc6, Play a3', Z + ' Nc6 a3 d5 d4 Na5 Nbd2 b6 b4',
  'White stops ...Nb4 and keeps the bishop for d3.',
  'Play a3, d4 and b4 and gain space.', 'Look for ...c5 with the knight on a5.',
  'Nb7 c4', [('6...b6 d4 d5 Bd3', 'White holds the centre first and then looks at h7.'),
             ('6...d6 d4 e5 dxe5 dxe5 Qxd8 Rxd8 Nxe5', 'White trades queens first and then takes the pawn on e5.')])
N('O48', 'Khan Poisonous Knight: 5...Ne4', Z + ' Ne4 Ng5 Nf6 c4 d6 Qc2 e5 Be2',
  'The black knight jumps first. White asks it at once and gains time.',
  'Play Ng5, c4 and Qc2 and look at h7.', 'Go back to f6 and take the centre.',
  'h6 Nc3', [('6...Nxg5 hxg5 Bxg5 Qh5 h6 f4', 'The h-file is open. The attack is worth a pawn.'),
             ('6...Bxg5 hxg5 Qxg5 Nc3', 'White gives a pawn for the h-file.')])
N('O48', 'Khan Poisonous Knight: 4...d5, no Castling', 'b3 Nf6 Bb2 e6 e3 Be7 Nf3 d5 c4 O-O Nc3 c5 cxd5 Nxd5 Qc2',
  'Wait with h4 until Black has castled. Against a quick ...d5 attack the centre with c4.',
  'Play c4, trade on d5, and bring the queen to c2.', 'Take back with the knight and finish development.',
  'b6 Nxd5', [('5...c5 cxd5 exd5 Bb5+', 'White checks and castles quickly.'),
              ('5...b6 Nc3 Bb7 cxd5 exd5 d4', 'White fixes the pawn on d5 and attacks it.')])
N('O48', 'Khan Poisonous Knight: 2...g6, a Calm Game', 'b3 Nf6 Bb2 g6 Nf3 Bg7 c4 O-O d4 c5 dxc5 Na6 g3',
  'With a bishop on g7 the long diagonal is closed. White plays a good English set-up.',
  'Take the centre with c4 and d4 and put the bishop on g2.', 'Win the pawn back with ...Na6 and ...Nxc5.',
  'Nxc5 Bg2', [('4...d6 d4 O-O g3', 'White keeps the centre and castles.'),
               ('3...d5 e3 Bg7 c4', 'White attacks d5.')])
N('O48', 'Khan Poisonous Knight: 2...d6', 'b3 Nf6 Bb2 d6 Nf3 e5 c4 g6 g3 Bg7 Bg2 O-O d3',
  "Black plays a King's Indian shape. White fianchettoes both bishops.",
  'Put the bishop on g2, castle, and play on the queenside with a3 and b4.', 'Keep the pawn on e5 and play ...f5 later.',
  'a5 a3', [('4...e4 Nd4 d5 cxd5 Qxd5 e3', 'The pawn on e4 went too far and White attacks it.'),
            ('3...g6 d4 Bg7 c4', 'White takes the whole centre.')])
N('O48', 'Khan Poisonous Knight: 3...d5', 'b3 Nf6 Bb2 e6 e3 d5 Nf3 c5 Be2 Nc6 O-O Be7 d4',
  'This move order can also go to the Khan Gambit: 4.g4 is the same position. 4.Nf3 is the calm way.',
  'Castle, play d4 and c4, or choose 4.g4 and the Khan Gambit.', 'Take space with ...c5 and ...Nc6.',
  'cxd4 Nxd4', [('4.g4 Be7 g5 Nfd7 h4 O-O Bd3', 'This is the Khan Gambit, reached by another order of moves.'),
                ('4...Bd6 d4 O-O c4', 'White takes the centre.')])
N('O48', 'Khan Poisonous Knight: 3...c5', 'b3 Nf6 Bb2 e6 e3 c5 Nf3 d5 d4 Nbd7 Nbd2 a6 a4',
  'Black takes the centre first. White answers with d4 and has a small plus.',
  'Play d4, develop with Nbd2 and Bd3, and castle.', 'Develop with ...Be7 and ...b6.',
  'b6 Bd3', [('4...Nc6 c4 d5 cxd5 exd5 Be2', 'White plays against the pawn on d5.'),
             ('4...Be7 h4 O-O Bd3', 'Black castles, so the poisonous knight is possible again.')])
N('O48', 'Khan Poisonous Knight: 3...b6', 'b3 Nf6 Bb2 e6 e3 b6 Nf3 Bb7 c4 Be7 Nc3 O-O Rc1',
  'The bishop on b7 guards the long diagonal, so White builds slowly.',
  'Take the centre with c4 and d4 and use the c-file.', 'Hit back with ...c5 or ...d5.',
  'c5 d4', [('4...Be7 h4 O-O Bd3 c5 Ng5', 'Without a bishop on b7 the poisonous knight works.'),
            ('4...Ba6 Bxa6 Nxa6 c4', 'The bishops are traded and White takes the centre.')])
N('O48', 'Khan Poisonous Knight: 1...e5, Another Game', 'b3 e5 Bb2 Nc6 e3 d5 Bb5 e4 Ne2 Bd7 d3',
  'Against 1...e5 there is no poisonous knight. White attacks the black centre.',
  'Pin with Bb5 and break the centre with d3 or f3.', 'Hold the centre and develop quickly.',
  'Qg5 dxe4', [('3...Nf6 Bb5 e4 Nc3', 'White takes on c6 and attacks e4.'),
               ('2...d6 e3 Nf6 c4', 'White plays an English set-up with the bishop on b2.')])

M, Q, R, P, L, S = 'Mate', 'Queen', 'Rook', 'Piece or pawn', 'Plan', 'Right answer'
SAC = KM + ' c5 Bxh7+ Kxh7 Qh5+ Kg8 Bxg7'
K12 = SAC + ' Kxg7 Qh6+ Kg8 Nf3'
LINES = {
 'G29': [
  (M, 'He does not take the bishop', KM + ' c5 Bxh7+ Kh8 Qh5 Nf6 gxf6 gxf6 Bd3+ Kg8 Qh7#', 'The king stays on h8. The bishop moves with a check from the queen behind it, and Qh7 is mate.'),
  (M, 'The rook makes room', SAC + ' Re8 Qh8#', 'Black frees f8 for the king, but the bishop on g7 guards the queen on h8.'),
  (M, 'Hunt after 7...h6 8.Qh5 f5', KM + ' h6 Qh5 f5 Bxg7 Rf7 Bb2 Bf8 Qg6+ Rg7 Qxe6+ Kh7 Bxf5+ Rg6 Bxg6#', 'The queen takes pawn after pawn with check, and the bishop ends the game.'),
  (M, 'The pawn closes the door', SAC + ' f6 g6 c4 Qh7#', 'After 10...f6 the pawn goes to g6. Then Qh7 is mate.'),
  (M, 'Open f7, mate on g7', K12 + ' f6 g6 Rf7 gxf7+ Kxf7 Qh5+ Kf8 Rg1 e5 Qg6 Bd6 Qg8+ Ke7 Rg7#', 'White wins a rook first. Then the rook from h1 joins on the g-file.'),
  (M, 'The king runs to d8', K12 + ' Qc7 g6 fxg6 Qxg6+ Kh8 Qh6+ Kg8 Rg1+ Bg5 Rxg5+ Kf7 Rg7+ Ke8 Qxe6+ Kd8 Qe7#', 'Check after check: the king runs over the board and is caught on d8.'),
  (M, 'The pawn becomes a queen', K12 + ' Qe8 Rg1 Bd8 g6 Nf6 g7 b6 gxf8=Q#', 'The g-pawn walks from g6 to f8 and gives mate as a queen.'),
  (M, 'Mate on the h-file', K + ' Bd6 Nc3 O-O g5 Ne4 Nxe4 dxe4 Qh5 a5 Ne2 g6 Qh6 e5 Ng3 f5 Bc4+ Kh8 h4 Nc6 h5 Rg8 hxg6 Qe7 Qxh7+ Qxh7 Rxh7#', 'White wins a knight and opens the h-file. The queen gives herself for the mate.'),
  (M, 'His queen is far away', K + ' Bd6 Nc3 O-O g5 Nfd7 Qh5 Na6 f4 Qe7 Nf3 Ba3 Bxa3 Qxa3 Bd3 h6 gxh6 Nb4 Bh7+ Kxh7 hxg7+ Kg8 Qh8#', 'The black queen hunts on a3. On the other side White gives a bishop and mates on h8.'),
  (Q, 'The rook attacks the queen', K12 + ' Qe8 Rg1 Bd6 g6 fxg6 Rxg6+ Qxg6 Qxg6+', 'The rook comes to g1 without castling. Black must give the queen for it.'),
  (Q, 'Queen on g6', SAC + ' f5 Qh6 Qe8 g6 Qxg6 Qxg6', 'The pawn on g6 threatens mate on h7, so the black queen must take it and is lost. Even stronger: 11.Qg6.'),
  (Q, 'The knight looks at c7', K + ' Nxg4 Qxg4 c5 Qg3 Rg8 Nc3 Bd7 Nb5 Bxb5 Bxb5+ Qd7 Bxd7+', 'White is a knight ahead and threatens Nc7+. The check on b5 wins the queen.'),
  (Q, 'Caught at home on d8', K + ' Nxg4 Qxg4 e5 Qg3 Be6 Bxe5 a6 Bxc7 Nd7 Bxd8', 'The bishop goes from e5 to c7, and the queen has no square.'),
  (Q, 'The rook catches the queen', KM + ' h6 Qh5 a6 Bxg7 Bxg5 hxg5 Qxg5 Bxh6 Qg2 Ne2 f5 Rg1 Qxg1+ Nxg1', 'The black queen went to g2 and there is no way back.'),
  (Q, 'Queen on g5', K12 + ' Bd6 g6 fxg6 Qxg6+ Kh8 Qh6+ Kg8 Rg1+ Qg5 Nxg5', 'Only the queen can stop the check on the g-file, and the knight takes her.'),
  (Q, 'Queen on h5', KM + ' h6 Qh5 Qe8 Bxg7 f5 Qxh6 Qh5 Qxh5', 'Mate on h8 is coming. Black must give the queen.'),
  (Q, 'Queen on f6', K + ' Bd6 Nc3 O-O g5 Nc6 gxf6 d4 Ne4 e5 Qh5 a5 Qg5 Qxf6 Nxf6+', 'Black forgot the knight on f6. Then mate on g7 costs the queen too.'),
  (R, 'Black plays 2...g6', 'b3 Nf6 Bb2 g6 g4 Nxg4 Bxh8', 'The bait on g4: when the knight takes it, the long diagonal is open up to the rook.'),
  (R, 'The rook on h8', K + ' Be7 g5 Ne4 h4 Nc6 Bxg7 e5 Bxh8', 'The knight left f6 and nobody guards g7. The rook on h8 is next.'),
  (R, 'The pawn walks to f8', K + ' Bd6 Nc3 O-O g5 d4 gxf6 c5 fxg7 Qh4 gxf8=Q+', 'The g-pawn takes the knight, takes on g7 and becomes a queen.'),
  (R, 'The rook on f7', SAC + ' f5 Qg6 Rf7 Bh6+ Kh8 Qxf7', 'A discovered check from the queen wins the rook.'),
  (R, 'The h-pawn wins the rook', KM + ' h6 Qh5 e5 gxh6 c5 hxg7 f5 gxf8=Q+', 'The pawn goes g5, h6, g7, f8 and becomes a queen.'),
  (R, 'The bishop reaches a8', 'b3 Nf6 Bb2 g6 g4 b6 Bg2 h6 Bxa8', 'After ...b6 the other long diagonal is open too.'),
  (R, 'The rook on f8', KM + ' h6 Qh5 c5 Bxg7 Bxg5 hxg5 Qxg5 Bxh6 Qxh5 Rxh5 f5 Bxf8', 'Black trades queens to stop the mate, and the rook falls.'),
  (R, 'Pawn to g7 and f8', KM + ' h6 Qh5 f6 Qg6 Bc5 gxh6 Rf7 Qh7+ Kf8 Qh8+ Ke7 hxg7 Rf8 gxf8=Q+', 'The queen drives the king away and the pawn becomes a second queen.'),
  (P, 'He takes the pawn on g4', K + ' Nxg4 Qxg4 e5 Qg3', 'The queen saw g4 all the time: a knight for a pawn.'),
  (P, 'Nobody guards g7', K + ' Be7 g5 Nfd7 h4 c5 Bxg7 Rg8 Bb2', 'If Black does not castle, the pawn on g7 is free.'),
  (P, 'The knight is trapped on g5', K + ' Bd6 g5 Ne4 d3 Nxg5 h4', 'The knight took a pawn and has no square to go back to.'),
  (P, 'Bishop or knight', 'b3 d5 Bb2 Nf6 e3 Bf5 h3 g6 g4 Be6 g5 Nbd7 gxf6', 'The g-pawn chases the bishop and then takes the knight.'),
  (P, 'The forgotten knight', K + ' Bd6 g5 Nc6 gxf6', 'The pawn on g5 attacks the knight. Just take it.'),
  (P, 'The pawn on d4 does not help', K + ' Be7 g5 d4 gxf6 Bxf6 Bxd4 Bxd4 exd4', 'Black closes the diagonal, but a knight is lost.'),
  (L, 'Switch from king side to queenside', 'b3 d5 Bb2 Nf6 e3 Bf5 h3 e6 g4 Bg6 Bg2 Nc6 d3 Bd6 Qd2 Qe7 Nc3 O-O-O a3 h5 g5 Nd7 f4 f6 Nf3 h4 b4 a6 b5 axb5 Nxb5', 'Black castled long, so White attacks there with a3, b4 and b5.'),
  (L, 'Castle by hand', 'b3 d5 Bb2 Nf6 e3 Bf5 h3 e6 g4 Bg6 Bg2 Nc6 d3 Bd6 Qd2 h5 g5 Nh7 h4 Rg8 Kd1 Nf8 Kc1 f6 f4 Nd7 Nc3 a6 Kb1', 'The king walks d1, c1, b1 and is as safe as after castling.'),
  (S, "Black's right answer 7...e5", KM + ' e5 Bf5 Nc6 d3 Nc5 Bxc8', 'After 7...e5 there is no sacrifice. Trade the bishop and play on; Black is a little better.'),
 ],
 'O48': [
  (M, 'Mate on h8 after 9...g6', TAKEN + ' g6 gxf6 Bxf6 Bxf6 Qxf6 Qxf6 c4 Rh8#', 'White takes everything on f6, and the rook gives mate on the open file.'),
  (M, 'Queen mates on h7', TAKEN + ' Ne4 Qh5 f5 g6 c4 Qh7#', 'The pawn on g6 takes the last squares. Then Qh7 is mate.'),
  (M, 'Give the rook on h8', TAKEN + ' Nc6 gxf6 Ne5 Rh8+ Kxh8 Qh3+ Kg8 Qh7#', 'The rook pulls the king to h8 and the queen comes with check.'),
  (M, 'A pawn gives mate on g6', TAKEN + ' Ne8 Qh5 f5 Qh7+ Kf7 g6#', 'The queen drives the king to f7 and the g-pawn ends the game.'),
  (M, 'Caught on f7', TAKEN + ' Re8 Qh3 Nh5 Qxh5 f6 Qh8+ Kf7 g6#', 'The king wanted to run over f8. The pawn on g6 stops it.'),
  (M, 'Queen mates on h8', TAKEN + ' Nh7 Qh5 f5 g6 Rf6 Qxh7+ Kf8 Qh8#', 'The knight on h7 cannot hold the file.'),
  (M, 'A pawn gives mate on g7', TAKEN + ' d5 gxf6 c4 Bh7+ Kh8 fxg7#', 'The bishop checks on h7, guarded by the rook, and the f-pawn mates.'),
  (M, 'He leaves the knight alone', ZN + ' Nd5 Bxh7+ Kh8 Qh5 Nf6 Bxf6 c4 Be4+ Kg8 Qh7#', 'The knight left f6, so h7 is free. The bishop moves with check and the queen mates.'),
  (M, 'Rook first, then the queen', TAKEN + ' Ng4 Rh8+ Kxh8 Qh3+ Nh6 Qxh6+ Kg8 Qxg7#', 'The knight comes back to h6 and is taken. Mate on g7.'),
  (M, 'Qh3, then h7 and g7', TAKEN + ' Bb7 Qh3 Nh5 Bh7+ Kh8 Qxh5 Bxg5 Bg6+ Bh6 Qxh6+ Kg8 Qxg7#', 'The bishop on b7 attacks the queen. She goes to h3 with a bigger threat.'),
  (M, 'Queen and mate', TAKEN + ' Qc7 gxf6 g6 fxe7 Qh2 Rxh2 e5 Qf6 c4 Rh8#', 'White takes two pieces and the queen, and still mates.'),
  (M, 'Mate with two queens', TAKEN + ' d6 gxf6 g6 fxe7 f5 exd8=Q Rxd8 Qg3 Kf8 Rh8+ Ke7 Qh4+ Kd7 Bb5+ Kc7 Qxd8+ Kb7 Qxc8#', 'The pawn takes the queen on d8. The king runs to b7 and is mated.'),
  (M, 'The shortest rook sacrifice', Z + ' d5 Bd3 c5 Ng5 h6 Qf3 hxg5 hxg5 Nfd7 Rh8+ Kxh8 Qh3+ Kg8 Qh7#', 'The knight left f6. Rook to h8, queen to h3, mate on h7.'),
  (M, 'Rook sacrifice, mate on g7', Z + ' d5 Bd3 b6 Ng5 h6 Qf3 hxg5 hxg5 a5 Rh8+ Kxh8 Qh3+ Kg8 Bxf6 Re8 Qh7+ Kf8 Qxg7#', 'The bishop takes the guard on f6, and g7 falls.'),
  (M, 'The king runs', Z + ' d5 Bd3 c5 Ng5 h6 Qf3 hxg5 hxg5 b5 Qh3 Nh5 Qxh5 f5 Bxg7 Rf6 Qh7+ Kf7 Bxf6+ Ke8 Bxb5+ Nc6 Bxc6+ Bd7 Qg6+ Kf8 Rh8#', 'Both bishops and the queen chase the king from g8 to e8 and back to f8.'),
  (M, 'King hunt to g5', Z + ' c5 Bd3 Nc6 Ng5 c4 Bxh7+ Kh8 Bxf6 gxf6 Qh5 Kg7 Bg8 f5 Qh7+ Kf6 Qh8+ Kg6 h5+ Kxg5 Qg7#', 'The quiet move Bg8 opens the h-file. The king walks to g5 and is mated from behind.'),
  (Q, 'Queen on f6', TAKEN + ' Bd6 gxf6 Qxf6 Bxf6', 'The queen takes back on f6, where the bishop from b2 waits.'),
  (Q, 'Queen on c7', Z + ' c5 Bd3 Nc6 Ng5 h6 Qf3 hxg5 hxg5 Ne5 Bxe5 Qc7 Bxc7', 'The bishop from e5 takes the queen.'),
  (Q, 'The pawn takes her at home', Z + ' d5 Bd3 c5 Ng5 h6 Qf3 hxg5 hxg5 e5 gxf6 g6 fxe7 Bg4 exd8=Q', 'The g-pawn walks over f6 and e7 to d8.'),
  (Q, 'Queen on g5', ZN + ' Ba6 Bxf6 Bxf6 Bxh7+ Kh8 Qh5 Bxg5 hxg5 Qxg5 Qxg5', 'Black has no ...h6 here. To stop the discovered check he gives the queen. Even stronger: 8.Bxh7+ at once.'),
  (Q, 'The bishop walks to d8', Z + ' b6 Bd3 d6 Ng5 Ba6 Bxf6 h6 Bxe7 Bxd3 Bxd8', 'Both sides take bishops, but White reaches the queen first. Even stronger: 8.Bxh7+ at once.'),
  (Q, 'Queen on e7', ZN + ' Nc6 Bxh7+ Nxh7 Qh5 Bxg5 hxg5 f6 Qxh7+ Kf7 Bxf6 Qe7 Nc3 Ke8 Bxe7', 'The king is pulled to f7 and the bishop pins and wins the queen.'),
  (Q, 'King on d6, queen lost', ZN + ' b5 Bxh7+ Nxh7 Qh5 Bxg5 hxg5 Re8 Qxh7+ Kf8 Bxg7+ Ke7 Bf6+ Kd6 Bxd8', 'A discovered hunt: the bishop on f6 checks the king and attacks the queen.'),
  (Q, 'Queen on f7', Z + ' d6 Bd3 c5 Ng5 Qc7 Bxh7+ Kh8 Bxf6 Bxf6 Qh5 Rd8 Nxf7+ Qxf7 Bg6+ Kg8 Bxf7+', 'The queen must take the knight on f7, and the bishop check wins her.'),
  (R, 'The rook on a8 at once', ZM + ' Re8 Qxa8', 'Black saw the mate and forgot the rook: Qf3 has two threats.'),
  (R, 'Bishop and rook', ZM + ' Bb7 Qxb7 Nd5 Qxa8', 'The bishop on b7 is not guarded. The rook comes after it.'),
  (R, 'First the check, then the rook', Z + ' b6 Bd3 d6 Ng5 h6 Qf3 Nfd7 Bh7+ Kh8 Qxa8', 'The bishop leaves with check and the queen takes on a8. Even stronger: 9.Qe4.'),
  (R, 'The rook on f8', ZN + ' g6 h5 a6 Nxh7 Nxh5 Rxh5 e5 Nxf8', 'The knight jumps to h7 and attacks the rook.'),
  (R, 'The rook on f7', ZN + ' Bd6 Bxh7+ Kh8 Be4 Nc6 Bxf6 Qxf6 Qh5+ Qh6 Nxf7+ Rxf7 Qxf7', 'The knight on f7 forks king and queen.'),
  (R, 'The bishop reaches a8', ZN + ' Na6 Bxh7+ Kh8 Be4 g6 h5 Kg7 Bxa8', 'After the pawn on h7 the bishop turns to e4 and looks at a8.'),
  (R, 'Two threats from e4', ZM + ' Ne8 Qe4 f5 Qxa8', 'The queen on e4 threatens mate on h7 and the rook on a8.'),
  (R, 'The rook on f7 after 5...d5', Z + ' d5 Bd3 c5 Ng5 c4 Bxh7+ Kh8 Bxf6 gxf6 Qh5 Kg7 Nxf7 Rxf7 Qg6+ Kh8 Qxf7', 'A knight opens f7 and the queen collects the rook. Even stronger: 11.Bg8.'),
  (R, 'Over e7 to a8', Z + ' b6 Bd3 d6 Ng5 h6 Qf3 hxg5 hxg5 e5 gxf6 g6 fxe7 Qxe7 Qxa8', 'The pawn pulls the queen to e7, and a8 has no guard.'),
  (P, 'Knight and bishop', ZN + ' Qc7 Bxf6 h6 Bh7+ Kh8 Bxe7', 'White takes the knight, checks, and takes the bishop too.'),
  (S, 'The safe move 8.Nh3', ZN + ' h6 Nh3', 'If he has seen the trap, go back to h3. The game is nearly level.'),
  (S, 'He has seen the trap', ZM + ' Nc6 g4', "Black's best defence. Black is better, so attack at once with g4 and g5."),
 ],
}


def check():
    import chess
    for U, rows in LINES.items():
        assert len({r[1] for r in rows}) == len(rows), U
        assert len({r[2] for r in rows}) == len(rows), U
        for g, name, moves, note in rows:
            ms, b = moves.split(), chess.Board()
            for s in ms:
                m = b.parse_san(s)
                assert b.san(m) == s, (U, name, s, b.san(m))
                b.push(m)
            assert (g == M) == b.is_checkmate(), (U, name)


if __name__ == '__main__':
    check()
    print({u: len(r) for u, r in LINES.items()})
