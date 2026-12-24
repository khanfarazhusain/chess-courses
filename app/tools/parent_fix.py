# Engine (Stockfish 19 lite) corrections for parent lessons: main, key/trap line and expert line.
# FIX['O07'] = {'line': '...', 'idea': '...', 'wp': '...', 'bp': '...', 'trap': (name, line, why), 'expert': '...'}
FIX = {
    'O01': {
        'trap': ('Fried Liver Attack',
                 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+',
                 'Trap: if Black plays ...Nxd5, White sacrifices with Nxf7 and attacks; ...Na5 is safer.'),
    },
    'O02': {
        'trap': ('Fried Liver Attack',
                 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+',
                 'Trap: if Black plays ...Nxd5, White sacrifices with Nxf7 for a strong attack; ...Na5 is safer.'),
        'expert': 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Qf3 Be7 Bxc6+ Nxc6 Qxc6+ Bd7 Qf3 Rc8 O-O',
    },
    'O07': {
        'line': 'e4 e5 Nc3 Nf6 Bc4 Nc6 d3 Bb4 Bg5 d6 Nf3 Na5 Bb3 h6 Bd2 O-O O-O',
        'idea': 'White develops with Bc4 and Bg5 and keeps a flexible centre.',
        'wp': 'Develop with d3, Bg5 and Nf3; castle short and play Nd5.',
        'bp': 'Play ...Nc6 and ...Bb4 to pin; castle short and free the game with ...d6.',
        'trap': ('Vienna Gambit trap',
                 'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 d3 Qh4+ g3 Nxg3 Nf3 Qh5 Nxd5',
                 'Trap: if Black plays ...g5 and ...h6, White can sacrifice with Nxf7; ...d5 is the sound defence.'),
        'expert': 'e4 e5 Nc3 Nf6 Bc4 Nc6 d3 Bb4 Bg5 d6 Nf3 Na5 Bb3 h6 Bd2 O-O O-O Nxb3 axb3',
    },
    'O10': {
        'trap': ("Legal's mate trap",
                 'e4 e5 Bc4 Nc6 Nf3 d6 Nc3 Bg4 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#',
                 'Trap: if Black takes the queen with ...Bxd1, White mates with Bxf7+ and Nd5#; after 5...Nxe5 Black is fine.'),
        'expert': 'e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 Bd6 O-O O-O Nc3 Bg4 h3 Bh5 g4 Bg6',
    },
    'O12': {
        'line': 'e4 e5 Nf3 f6 Nxe5 fxe5 Qh5+ Ke7 Qxe5+ Kf7 Bc4+ d5 Bxd5+ Kg6 Qg3+ Qg5 Qxc7',
        'idea': 'Black defends e5 with ...f6, but it weakens the king and loses time.',
        'wp': 'Take e5 and attack with Qh5+ and Bc4+; the black king is exposed.',
        'bp': 'Do not play ...f6 early; ...Nc6 or ...Nf6 is better.',
        'trap': ('Damiano trap',
                 'e4 e5 Nf3 f6 Nxe5 fxe5 Qh5+ Ke7 Qxe5+ Kf7 Bc4+ d5 Bxd5+ Kg6 Qg3+ Qg5 Qxc7',
                 'Black ...f6 is already a mistake; White drags the king out and wins material with checks.'),
        'expert': 'e4 e5 Nf3 f6 Nxe5 fxe5 Qh5+ Ke7 Qxe5+ Kf7 Bc4+ d5 Bxd5+ Kg6 Qg3+ Qg5 Qxc7 Ne7 Qd6+',
    },
    'O21': {
        'expert': 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 Bxf6 Bxf6 cxd5 exd5 Bb5 c6 Be2',
    },
    'O32': {
        'expert': 'd4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O c4 d6 Nc3 Qe8 Re1 Qg6 e4 fxe4 Ng5 Nc6 Ngxe4 e5 dxe5 dxe5 Be3 Nxe4',
    },
    'O35': {
        'expert': 'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6 O-O Be7 d4 exd4 Nb5 Bf6 e3 d3 Nbd4 Nxd4 exd4 c6',
    },
    'O40': {
        'line': 'g4 d5 Bg2 Bxg4 c4 c6 Qb3 e6 d4 Nf6',
        'trap': ('Grob main line',
                 'g4 d5 Bg2 Bxg4 c4 c6 Qb3 e6 d4 Nf6',
                 'White must prove compensation for the g4 pawn; the engine prefers Black.'),
        'expert': 'g4 d5 Bg2 Bxg4 c4 c6 Qb3 e6 d4 Nf6 Qxb7 Nbd7 Nf3 Rc8 Bf4 Be7',
    },
    'S03': {
        'expert': 'Nf3 d5 g3 Nf6 Bg2 c5 O-O Nc6 d3 e6 Nbd2 Be7 e4 O-O Re1 b6 e5 Nd7 c4 dxc4 dxc4',
    },
    'S04': {
        'wp': 'Play Nbd2 and Qe1, then e4 and attack on the king side.',
        'expert': 'd4 d5 e3 Nf6 Bd3 c5 c3 Nc6 f4 e6 Nf3 Bd6 O-O O-O Nbd2 Qc7 Qe1 b6 e4 dxe4 Nxe4 Nxe4 Bxe4 h6 dxc5 Bxc5+',
    },
    'S06': {
        'line': 'c4 c5 Nf3 Nf6 g3 b6 Bg2 Bb7 O-O e6 Nc3 Be7 d4 cxd4 Nxd4 Bxg2 Kxg2 d6',
        'bp': 'Trade on g2 with ...Bxg2, then keep the structure and hit back with ...b5 or ...d5.',
        'trap': ('Hedgehog main line',
                 'c4 c5 Nf3 Nf6 g3 b6 Bg2 Bb7 O-O e6 Nc3 Be7 d4 cxd4 Nxd4 Bxg2 Kxg2 d6',
                 'Black waits for the right moment to play ...b5; first trade with ...Bxg2.'),
        'expert': 'c4 c5 Nf3 Nf6 g3 b6 Bg2 Bb7 O-O e6 Nc3 Be7 d4 cxd4 Nxd4 Bxg2 Kxg2 d6 Qd3 Nbd7 Nc6 Qc7 Nxe7 Kxe7',
    },
    'S09': {
        'expert': 'd4 Nf6 Nc3 d5 Bf4 e6 e3 c5 Nb5 Na6 c3 Be7 Nf3 O-O h4 Bd7 a4 c4 b3 cxb3 Be2 Ne4',
    },
    'S12': {
        'line': 'c4 Nf6 Nc3 e6 Nf3 Bb4 Qc2 O-O e4 d6 d4 e5 a3 Bxc3+ bxc3 exd4 cxd4',
        'wp': 'Build the centre with e4 and d4; use the space and castle fast.',
        'bp': 'Hit the centre with ...d6 and ...e5, and trade the pieces.',
        'trap': ('Nimzo-English main line',
                 'c4 Nf6 Nc3 e6 Nf3 Bb4 Qc2 O-O e4 d6 d4 e5 a3 Bxc3+ bxc3 exd4 cxd4',
                 'White gains space with e4 and d4; Black must free the game.'),
        'expert': 'c4 Nf6 Nc3 e6 Nf3 Bb4 Qc2 O-O e4 d6 d4 e5 a3 Bxc3+ bxc3 exd4 cxd4 Nxe4 Bd3 Nf6 O-O Bg4 Ng5',
    },
    'G01': {
        'trap': ('Kieseritzky main line: Nxf7',
                 'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 d4 d6 Nxf7 Kxf7 Bxf4 Be6 Bd3 Nh5 d5 Bd7',
                 'White sacrifices the knight on f7 to open the king side; both sides fight for the initiative.'),
        'expert': 'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 d4 d6 Nxf7 Kxf7 Bxf4 Be6 Bd3 Nh5 d5 Bd7',
    },
    'G02': {
        'expert': 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d6 Qb3 Qd7 cxd4 a6 d5 Nce7 Bb2',
    },
    'G03': {
        'wp': 'Develop with Nc3, Nf3 and O-O; attack f7 and the king.',
        'trap': ('Danish model line: Nc3 and Nf3',
                 'e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 d5 exd5 Nf6 Nc3 Bd6 Nf3 O-O O-O',
                 'White develops fast with Nc3, Nf3 and O-O; Black must defend carefully.'),
        'expert': 'e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 d5 exd5 Nf6 Nc3 Bd6 Nf3 O-O O-O a6 Re1 Nbd7 Ne4',
    },
    'G05': {
        'trap': ('Göring model line: O-O and e5',
                 'e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 Bb4 Bc4 Nf6 O-O O-O e5 Bxc3 bxc3 d5 Bb3 Ne4',
                 'White gains space with e5 and develops fast; Black must defend carefully.'),
        'expert': 'e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 Bb4 Bc4 Nf6 O-O O-O e5 Bxc3 bxc3 d5 Bb3 Ne4 Ba3 Re8',
    },
    'G06': {
        'expert': 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7 Rd1 O-O Bf4',
    },
    'G07': {
        'expert': 'e4 c5 b4 cxb4 a3 bxa3 Bxa3 Nc6 d4 d5 exd5 Qxd5 Nf3 Nf6 Be2 e6 Bxf8 Kxf8 c4 Qd6 O-O',
    },
    'G08': {
        'trap': ('Vienna trap: early ...Qh4+',
                 'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 d3 Qh4+ g3 Nxg3 Nf3 Qh5 Nxd5',
                 'Trap: Black checks too early and takes on g3. White jumps to d5 and hits c7; the safer move is 5...Nxc3.'),
    },
    'G09': {
        'trap': ('Urusov model line: Bg5',
                 'e4 e5 Bc4 Nf6 d4 exd4 Nf3 Nxe4 Qxd4 Nf6 Bg5 Be7 Nc3 c6 O-O-O d5 Qh4',
                 'White develops with Bg5 and Nc3; Black must defend carefully.'),
        'expert': 'e4 e5 Bc4 Nf6 d4 exd4 Nf3 Nxe4 Qxd4 Nf6 Bg5 Be7 Nc3 c6 O-O-O d5 Qh4 Be6 Nd4 Nbd7',
    },
    'G11': {
        'line': 'e4 e5 Nf3 Nc6 Nxe5 Nxe5 d4 Nc6 d5 Nb8 Nc3 d6 f4 Nd7 Bd3 Be7 O-O',
        'wp': 'Push the pawns to gain time and space, then develop with Bd3, Nc3 and O-O.',
        'bp': 'Give the knight back at the right time and finish development; objectively Black is better.',
        'trap': ('Halloween model line',
                 'e4 e5 Nf3 Nc6 Nxe5 Nxe5 d4 Nc6 d5 Nb8 Nc3 d6 f4 Nd7 Bd3 Be7 O-O',
                 'White sacrifices a knight for space and time; objectively Black is better but must give material back.'),
        'expert': 'e4 e5 Nf3 Nc6 Nxe5 Nxe5 d4 Nc6 d5 Nb8 Nc3 d6 f4 Nd7 Bd3 Be7 O-O Ngf6',
    },
    'G12': {
        'trap': ('Tennison model line: Qe2',
                 'e4 d5 Nf3 dxe4 Ng5 Nf6 Nc3 Bf5 Bc4 e6 Qe2 Be7 Ngxe4 Nxe4 Nxe4 Nc6 Bb5',
                 'White returns the pawn with Ngxe4 and develops fast; Black must defend carefully.'),
        'expert': 'e4 d5 Nf3 dxe4 Ng5 Nf6 Nc3 Bf5 Bc4 e6 Qe2 Be7 Ngxe4 Nxe4 Nxe4 Nc6 Bb5 Qd5 f3 O-O-O',
    },
    'G13': {
        'wp': 'Develop fast and castle; play Qe1 and Bg5, and attack on the king side.',
        'expert': 'd4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 e6 Bd3 Be7 O-O O-O Qe1 c5 dxc5 Nc6 a3 b6 Bg5',
    },
    'G14': {
        'expert': 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 Bxf6 Bxf6 cxd5 exd5 Bb5 c6 Be2',
    },
    'G15': {
        'trap': ('Staunton model line: Bc4',
                 'd4 f5 e4 fxe4 Nc3 Nf6 Bg5 g6 f3 exf3 Nxf3 Bg7 Bc4',
                 'White develops fast and attacks f7.'),
        'expert': 'd4 f5 e4 fxe4 Nc3 Nf6 Bg5 g6 f3 exf3 Nxf3 Bg7 Bc4 c6 d5 b5 Bb3 a5 a4 b4 Bxf6',
    },
    'G19': {
        'trap': ('Albin model line: 7.b4',
                 'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 a3 Be6 Nbd2 Qe7 b4 Bg4 h3 Bxf3 Nxf3 Nxe5 Qxd4',
                 'Black must play ...Bg4 to hit the centre; the ...Nxb4 sacrifice is bad for Black.'),
        'expert': 'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 a3 Be6 Nbd2 Qe7 b4 Bg4 h3 Bxf3 Nxf3 Nxe5 Qxd4 Nxf3+ gxf3',
    },
    'G21': {
        'expert': 'e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nc4 fxe4 Nc3 Qg6 Ne3 Nf6',
    },
    'G22': {
        'trap': ('Elephant model line: Bc4',
                 'e4 e5 Nf3 d5 exd5 Bd6 Nc3 Ne7 d4 exd4 Qxd4 O-O Bc4',
                 'White develops with a lead.'),
        'expert': 'e4 e5 Nf3 d5 exd5 Bd6 Nc3 Ne7 d4 exd4 Qxd4 O-O Bc4 Nf5 Qd3 Re8+ Kd1 Be7 Bf4 Nd6 Bxd6',
    },
    'G23': {
        'line': 'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Bb4 Rb1 Qa3 Nd5 Bxd2+ Qxd2',
        'idea': 'Black plays the Englund trap with ...Qb4+ and ...Qxb2, but White develops with Nc3 and keeps a big edge.',
        'wp': 'Play Nc3 and Nd5; use the lead in development and keep the king safe.',
        'bp': 'Win the b-pawn but develop fast; castle soon.',
        'trap': ('Englund trap: 6.Bc3',
                 'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2 Bxc3 Qxc3 Qc1#',
                 'White attacks the queen with the wrong piece and is mated. The right move is 6.Nc3.'),
        'expert': 'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Bb4 Rb1 Qa3 Nd5 Bxd2+ Qxd2 Kd8 Qg5+ Nge7',
    },
    'G25': {
        'trap': ('Blumenfeld main line: Nc3 and ...Nc6',
                 'd4 Nf6 c4 e6 Nf3 c5 d5 b5 dxe6 fxe6 cxb5 a6 bxa6 Bxa6 Nc3 Be7 g3 O-O Bg2 Nc6',
                 'White develops with Nc3 and Bg2; Black gets pressure on the long diagonal.'),
        'expert': 'd4 Nf6 c4 e6 Nf3 c5 d5 b5 dxe6 fxe6 cxb5 a6 bxa6 Bxa6 Nc3 Be7 g3 O-O Bg2 Nc6 O-O d5 Ng5',
    },
    'G27': {
        'expert': 'e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 d5 Nxe5 dxe4 Nxc6 Qg5 Qe2 Nf6 f4 Qxf4 Nxa7+ Kd8 Nxc8',
    },
    'G28': {
        'line': 'e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 c5 Nc3 cxd4 Bc4+ Ke8 Qxd4 Nc6 Qe3 Qb6 Qxb6 axb6 Nb5',
        'trap': ('Cochrane trap: Bc4+',
                 'e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 c5 Nc3 cxd4 Bc4+ Ke8 Qxd4 Nc6 Qe3',
                 'White gives check on c4 and recovers the pawn; Black must defend carefully.'),
        'expert': 'e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 c5 Nc3 cxd4 Bc4+ Ke8 Qxd4 Nc6 Qe3 Qb6 Qxb6 axb6 Nb5 Ra4',
    },
}

# Second pass: lines/notes that still had engine flags or stale plans.
FIX.update({
    'O14': {'expert': 'e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 Be7 Qd2 a6 Bd3 O-O O-O cxd4 Nxd4 Nc5'},
    'O42': {
        'line': 'd3 d5 Nd2 Nf6 Ngf3 c5 e4 Nc6 g3 e5 exd5 Nxd5 Bg2 Be7 O-O f6 c3',
        'idea': 'White plays a slow setup with d3, Nd2 and g3; the game is equal.',
        'wp': 'Develop in a compact way with g3, Bg2 and O-O; play e4 or c4.',
        'bp': 'Take the centre with ...d5 and ...e5; develop fast and keep the balance.',
        'trap': ('Mieses main line', 'd3 d5 Nd2 Nf6 Ngf3 c5 e4 Nc6 g3 e5 exd5 Nxd5 Bg2 Be7 O-O f6 c3', 'White develops without weaknesses and the game is equal.'),
        'expert': 'd3 d5 Nd2 Nf6 Ngf3 c5 e4 Nc6 g3 e5 exd5 Nxd5 Bg2 Be7 O-O f6 c3 Bf5 Qb3',
    },
    'S11': {'expert': 'd4 Nf6 Bg5 e6 e4 h6 Bxf6 Qxf6 Nf3 d6 Nc3 g5 Qd2 Bg7 O-O-O'},
    'G19': {'expert': 'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 a3 Be6 Nbd2 a5 Nb3 Bxc4'},
    'G26': {
        'line': 'e4 e5 Nf3 Nc6 Bc4 f5 d3 fxe4 dxe4 Nf6 Ng5 d5',
        'wp': 'Develop fast with Ng5 and attack f7; then castle and use the centre.',
        'bp': 'Hit the centre with ...fxe4 and ...d5; develop fast and defend f7.',
        'trap': ('Rousseau model line: Ng5', 'e4 e5 Nf3 Nc6 Bc4 f5 d3 fxe4 dxe4 Nf6 Ng5 d5', 'White attacks f7 with Ng5; Black must defend carefully.'),
        'expert': 'e4 e5 Nf3 Nc6 Bc4 f5 d3 fxe4 dxe4 Nf6 Ng5 d5 exd5 h6 dxc6 Qxd1+ Kxd1 hxg5',
    },
    'G12': {
        'idea': 'White gives the e-pawn, then attacks the e4 pawn with Ng5 for fast development; objectively Black is better if accurate.',
        'trap': ('Tennison model line: Qe2', 'e4 d5 Nf3 dxe4 Ng5 Nf6 Nc3 Bf5 Bc4 e6 Qe2 Be7 Ngxe4 Nxe4 Nxe4 Nc6 Bb5', 'White returns the pawn with Ngxe4 and develops fast, but the Tennison is unsound and objectively Black is better.'),
    },
    'G21': {
        'idea': 'Black plays ...f5 early to attack e4, but the Latvian is unsound: engine prefers White after ...f5, which weakens the king.',
        'trap': ('Latvian model line', 'e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nc4 fxe4 Nc3 Qg6', 'White develops fast against the weakened king; objectively White is better.'),
    },
    'G28': {
        'idea': 'White sacrifices a knight on f7 in the Petrov to drag the black king out; objectively Black is slightly better, but the king is exposed.',
        'trap': ('Cochrane trap: Bc4+', 'e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 c5 Nc3 cxd4 Bc4+ Ke8 Qxd4 Nc6 Qe3', 'White gives check on c4 and recovers the pawn; objectively Black is slightly better but must defend carefully.'),
    },
    'G11': {'idea': 'White gives the knight on e5 to drag the black knight around and gain time and space; objectively Black is better but must give material back.'},
    'O40': {'idea': 'White pushes g4 to grab space, but weakens the king; the engine prefers Black.'},
})

# Restore full entries that the second pass replaced with partial dicts.
FIX['O40'].update({
    'line': 'g4 d5 Bg2 Bxg4 c4 c6 Qb3 e6 d4 Nf6',
    'trap': ('Grob main line', 'g4 d5 Bg2 Bxg4 c4 c6 Qb3 e6 d4 Nf6', 'White must prove compensation for the g4 pawn; the engine prefers Black.'),
    'expert': 'g4 d5 Bg2 Bxg4 c4 c6 Qb3 e6 d4 Nf6 Qxb7 Nbd7 Nf3 Rc8 Bf4 Be7',
})
FIX['G11'].update({
    'line': 'e4 e5 Nf3 Nc6 Nxe5 Nxe5 d4 Nc6 d5 Nb8 Nc3 d6 f4 Nd7 Bd3 Be7 O-O',
    'wp': 'Push the pawns to gain time and space, then develop with Bd3, Nc3 and O-O.',
    'bp': 'Give the knight back at the right time and finish development; objectively Black is better.',
    'trap': ('Halloween model line', 'e4 e5 Nf3 Nc6 Nxe5 Nxe5 d4 Nc6 d5 Nb8 Nc3 d6 f4 Nd7 Bd3 Be7 O-O', 'White sacrifices a knight for space and time; objectively Black is better but must give material back.'),
    'expert': 'e4 e5 Nf3 Nc6 Nxe5 Nxe5 d4 Nc6 d5 Nb8 Nc3 d6 f4 Nd7 Bd3 Be7 O-O Ngf6',
})
FIX['G12'].update({
    'line': 'e4 d5 Nf3 dxe4 Ng5 Nf6 Bc4 e6 Nc3 Be7 Qe2',
    'trap': ('Tennison model line: Qe2', 'e4 d5 Nf3 dxe4 Ng5 Nf6 Bc4 e6 Nc3 Be7 Qe2 O-O Ngxe4 Nxe4 Nxe4 Nc6 c3', 'White returns the pawn with Ngxe4 and develops fast, but the Tennison is unsound and objectively Black is better.'),
    'expert': 'e4 d5 Nf3 dxe4 Ng5 Nf6 Bc4 e6 Nc3 Be7 Qe2 Nc6 Ncxe4 Nxe4 Nxe4 f5 Ng3 Nd4 Qd3 O-O',
})
FIX['G19'].update({
    'trap': ('Albin model line: 7.b4', 'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 a3 Be6 Nbd2 Qe7 b4 Bg4 h3 Bxf3 Nxf3 Nxe5 Qxd4', 'Black must play ...Bg4 to hit the centre; the ...Nxb4 sacrifice is bad for Black.'),
})
FIX['G21'].update({
    'expert': 'e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nc4 fxe4 Nc3 Qg6 Ne3 Nf6',
})
FIX['G28'].update({
    'line': 'e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 c5 Nc3 cxd4 Bc4+ Ke8 Qxd4 Nc6 Qe3 Qb6 Qxb6 axb6 Nb5',
    'expert': 'e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 c5 Nc3 cxd4 Bc4+ Ke8 Qxd4 Nc6 Qe3 Qb6 Qxb6 axb6 Nb5 Ra4',
})
FIX['G02'].update({
    'expert': 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d6 Qb3 Qe7 cxd4 Bb6 Nc3 Na5 Qa4 Bd7 Bb5 Bxb5 Qxb5 c6',
})

FIX['G11'].update({
    'line': 'e4 e5 Nf3 Nc6 Nxe5 Nxe5 d4 Nc6 d5 Nb8 Nc3 Bc5 Qg4',
    'wp': 'Push the pawns to gain time and space, then develop with Nc3, Qg4 and Bg5.',
    'trap': ('Halloween model line', 'e4 e5 Nf3 Nc6 Nxe5 Nxe5 d4 Nc6 d5 Nb8 Nc3 Bc5 Qg4', 'White sacrifices a knight for space and time; objectively Black is better but must give material back.'),
    'expert': 'e4 e5 Nf3 Nc6 Nxe5 Nxe5 d4 Nc6 d5 Nb8 Nc3 Bc5 Qg4 Kf8 Bg5',
})
