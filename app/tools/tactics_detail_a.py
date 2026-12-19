"""M11-M15 in full detail. Positions: Lichess puzzle database (CC0), opening lines and built positions."""
from tactics_quick import lesson
from tactics_common import op


L = {}


def B(fen, moves):
    return (fen, moves)


# ---------------------------------------------------------------- M11 Exploiting a pin
_ROOK = 'VRwAI'                                                        # Bc4 pins rd5 to kg8
_PAWN = B('k1r5/1rp3pp/2Qnq1n1/P2pNp2/3PbP2/2P1B1P1/1P3KP1/R7 w - - 3 34', 'a5a6 a8b8 a6b7')
_KING = B('8/3k4/8/3n4/8/1K6/8/3R4 w - - 0 1', 'b3c4')
_PPAWN = B('6k1/5p2/6pp/8/2B5/8/2Q5/6K1 w - - 0 1', 'c2g6')
_MAKE = B('r4rk1/p4p1p/2p2p1b/3pp3/6b1/2P5/PP1NNP1P/2KRR3 w - - 6 17', 'e1g1')

L['M11'] = lesson('M11', 'Exploiting a Pin', ['pin'], 'Use the pin.',
    ['Name the three pieces: pinner, pinned piece, piece behind.', 'Can the pinned piece be defended again? If not, take it. If yes, add an attacker.',
     'Cheapest attacker first: pawn, knight, bishop.', 'What did the pinned piece guard? Attack that.',
     'Do not break your own pin to grab a pawn.'],
    [('Three pieces on one line', 'Attacker, pinned piece, piece behind|The piece behind decides the strength of the pin|King behind: the middle piece is frozen|Queen behind: it can move, but pays for it',
      [(_ROOK, 'The bishop c4 pins the rook d5 to the king g8.', 'c4 d5 g8'), (_ROOK, 'The bishop comes to c4 and the rook is stuck.')]),
     ('A pin is a promise, not a prize', 'A pin alone wins nothing|The piece falls only when you attack it with something it cannot take back|One attacker against one defender is only an exchange|Two attackers against one defender win',
      [(_PAWN, 'The rook b7 is pinned. The pawn adds an attacker.'), ('y1FSt', 'Pin the queen first, then collect.')]),
     ('Use the cheapest attacker', 'Pawn first, then knight, then bishop|A pawn wins the piece for the price of a pawn|Never use a piece that is doing other work|If he stops one attacker, use the next',
      [(_PAWN, 'The a-pawn attacks the pinned rook.')]),
     ('March the king', 'When the defender is his king, your own king can join|Walk one square at a time toward the pinned piece|A piece defended only by its king falls to two attackers|Count his counter-play before you walk',
      [(_KING, 'The knight d5 is pinned on the d-file. The king joins the attack.')]),
     ('The pinned pawn guards nothing', 'A pinned pawn cannot capture|The squares it seems to control are yours|A queen can stand next to it safely|This is the strongest attacking tool near a king',
      [(_PPAWN, 'The f7 pawn is pinned by the bishop, so g6 is not really guarded.')]),
     ('Pin the defender', 'Pin the piece that does the guarding, not only the target|Then what it guarded is loose|Many combinations end right there|Check what each enemy piece defends',
      [('ljgwz', 'The knight f6 is pinned to the queen e7: take it, and the queen falls next.'), ('FHg3T', 'The rook f7 is pinned, so it cannot guard the back rank.'), ('XJR7h', 'The pinned rook f7 cannot help against the queen check.')]),
     ('Make the pin first', 'A check, a capture or a quiet move can create the pin|Look for a line to his king|A quiet pinning move can win by itself|Before it, count his checks and captures',
      [(_MAKE, 'The rook goes to g1 and pins the bishop g4 to the king.'), ('9bOxR', 'Pin the queen to the king with a bishop.'), ('ZBwVA', 'The rook pins the queen on the e-file.')])],
    [('name the three pieces', 'Look along every line that ends at his king or queen|Is there exactly one enemy piece between your line piece and the king?|Then it is pinned|Say the three squares aloud',
      [('KOWP9', 'Bishop h5 pins the queen g6 to the king e8.', 'h5 g6 e8'), ('epsV0', 'Bishop g5 pins the queen f4 to the king c1.', 'g5 f4 c1'), ('fZ8vC', 'Rook e8 pins the queen e6 to the king e1.', 'e8 e6 e1')]),
     ('count the guards', 'Can the king, a pawn or a piece reach the pinned square in one move?|A king only guards the squares next to it|A pawn only guards diagonally forward|No guard: take at once',
      [(_ROOK, 'Who can defend d5? Nothing in time, so the rook is lost.'), ('b0wBb', 'Taking on b4 pins the knight c3 to the king, and then the rook a1 falls.')]),
     ('attack the square it left', 'Ask which squares the pinned piece used to protect|Treat them as unguarded if the king is behind it|Look for checks and mate on those squares|The mate often follows the material',
      [('s96mM', 'The white rook e1 is pinned, so the queen mates there.'), (_PPAWN, 'g6 has lost its guard.')]),
     ('do not break your own pin', 'When your pinning piece leaves the line the victim runs|Leave a free pawn on the line alone|Compare: the pawn wins a pawn, the pin wins a piece|Cash in only when you gain',
      [(_PAWN, 'Keep the queen on c6 and add the pawn.')])],
    [('Count before you cash in', 'The ending after the trade can be bad|Count the pawns that remain|A fast enemy pawn can make a slow pin useless|Sometimes the plain exchange now is better',
      [('Q8IJY', 'The pin wins, but count what is left.')]),
     ('Relative pins and pressure', 'A relative pin can be unpinned, so keep adding demands|Stop the move that would break it first|A pin that needs many moves needs a passive opponent|Do not pin with a piece he can capture for free',
      [((op('d4 d5 c4 e6 Nc3 Nf6'), 'c1g5'), 'Bg5 is a relative pin: the knight f6 may move, but the queen d8 is behind it.'), (_MAKE, 'A quiet rook move keeps lasting pressure.')])],
    [('A pin alone wins?', 'Nothing until the piece is attacked', 'A piece at once', 'A pawn', 'The game', 'It is a promise.'),
     ('Which attacker first?', 'The cheapest', 'The queen', 'The strongest', 'Any', 'You gain more.'),
     ('A pinned pawn?', 'Cannot capture, so its squares are yours', 'Guards as usual', 'Can jump', 'Is a queen', 'It is frozen.'),
     ('Pin the defender means?', 'Freeze the piece that protects your target', 'Trade pawns', 'Castle', 'Defend your king', 'Then the target is loose.'),
     ('When the king defends the pinned piece?', 'Bring your own king or a second attacker', 'Give up', 'Offer draw', 'Retreat the pinner', 'Numbers win.'),
     ('Free pawn or pin?', 'Usually the pin', 'Always the pawn', 'Neither', 'Trade queens', 'A piece is worth more.')])

# ---------------------------------------------------------------- M12 Defence against pins
_BLOCK = B(op('e4 e5 Nf3 Nc6 Bb5 d6 d4'), 'c8d7')
_H6 = B(op('d4 d5 c4 e6 Nc3 Nf6 Bg5'), 'h7h6')
_A6 = B(op('e4 e5 Nf3 Nc6 Bb5'), 'a7a6')
_NGE7 = B(op('e4 e5 Nf3 Nc6 Bb5'), 'g8e7')
_CASTLE = B(op('d4 Nf6 c4 e6 Nc3 Bb4 e3 b6 Nf3 Bb7 Bd3 d6'), 'e1g1')
_LEGAL = B(op('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6'), 'f3e5')
_TAKE = B('4k3/4qppp/8/8/8/8/5PPP/4R1K1 b - - 0 1', 'e7e1')
_KSTEP = B('4r1k1/8/8/8/8/8/4N3/4K3 w - - 0 1', 'e1f2')
_CAPP = B('6k1/5ppp/8/8/8/8/2rRQPPP/6K1 w - - 0 1', 'd2c2')

L['M12'] = lesson('M12', 'Defence Against Pins', ['pin', 'defensiveMove'], 'Deal with the pin.',
    ['Is the pin real? Can the piece capture the pinner or move with a bigger threat?', 'Three escapes: move the piece behind, block, or take or drive away the pinner.',
     'Count attackers and defenders of your pinned piece.', 'Which squares has your pinned piece stopped guarding? Cover them.'],
    [('Is it really a pin?', 'Only bishops, rooks and queens pin|Check what stands behind: king, queen or something cheap|A pin on a piece worth the same is often harmless|A pinned piece may still move along the line',
      [(_TAKE, 'The queen e7 is pinned, but moves along the file and takes the rook.'), (_CAPP, 'White takes the pinning rook with the pinned rook.')]),
     ('Take the pinner', 'The best cure: the pinning piece disappears|Any of your pieces that attacks it will do|The pinned piece itself can, along the line|Count the recaptures',
      [('ZYMmX', 'The rook captures the pinner and ends the pin.'), (_CAPP, 'Rxc2 removes the whole problem.')]),
     ('Block the line', 'Put a piece between the pinner and the piece behind|Developing moves block for free|The pinned piece becomes free|Choose a blocker that is defended',
      [(_BLOCK, 'Bd7 stands between the bishop and the king.')]),
     ('Ask the pinner with a pawn', 'h6 or a6 makes the bishop choose|If it takes, the pin is gone|If it retreats on the line, keep asking with b5 or g5|Check that the pawn move does not weaken your king',
      [(_A6, 'The question to the Spanish bishop.'), (_H6, 'Black asks the bishop on g5.')]),
     ('Move the piece behind', 'Castle the king off the line|Step the queen aside|A king step also frees the piece|Do it with tempo when you can',
      [(_CASTLE, 'Castling takes the king off the diagonal.'), (_KSTEP, 'The king steps off the e-file and the knight is free.')]),
     ('Defend it once more', 'If you cannot break the pin, add a defender|A pawn is the best defender|Keep defenders at least equal to attackers|Prefer a defender that also develops',
      [(_NGE7, 'The second knight supports the pinned one.')]),
     ('Counter-attack', 'A bigger threat answers a pin|A check in between changes everything|The pinned piece may move if the move is worth more|Calculate it fully first',
      [(_LEGAL, "Legal's trap: the knight leaves the pin and mate follows if the queen is taken."), ('emtpZ', 'The bishop e5 is pinned to the queen d5, yet it takes on b8: a counter-capture answers the pin.')])],
    [('three escapes before any move', 'List: move the back piece, block, attack the pinner|Try each and count what he does next|Only then look at anything else|A pinned piece is half out of the game',
      [(_BLOCK, 'Blocking is the cheapest escape here.'), (_A6, 'Or drive the pinner away.')]),
     ('look along lines to your king', 'After every enemy move follow each line from your king and queen|Is one of your pieces the only thing on it?|A pinned pawn near your king cannot capture|Fix it before the attack starts',
      [('ZYMmX', 'The rook d2 is pinned to the queen e2.', '0:c2 d2 e2')]),
     ('count the defenders', 'Which of your pieces can reach the pinned square?|Which of his can join the attack, and can a pawn?|A defender that also unpins counts double|If the count is against you, act now',
      [(_ROOK, 'A pin with no defender in reach is lost.')])],
    [('Do not trust a relative pin, do not trust yourself', 'If your king is not on the line you may give up the piece behind|Only after calculating the whole line|A wrong gamble loses the pinned piece for nothing|King safety comes first',
      [(_LEGAL, 'The rebel move works because the follow-up is forced.')]),
     ('Traps on a trusted pin', 'He may grab material because he trusts his pin|A check can show that the pin does not hold|Before you trust your own pin, look for his check|The answer is often a forcing move',
      [(_TAKE, 'The "pinned" queen ends the game.')])],
    [('Best first question in a pin?', 'Is it real?', 'What time is it?', 'Which pawn is free?', 'None', 'Some pins are empty.'),
     ('Cheapest escape in the opening?', 'Block with a developing piece', 'Resign', 'Trade queens', 'Move the king forward', 'It costs nothing.'),
     ('h6 against a bishop pin does what?', 'Makes the bishop decide', 'Wins the queen', 'Castles', 'Nothing at all', 'Take or retreat.'),
     ('Can a pinned queen capture?', 'Yes, the pinner along the line', 'Never', 'Only pawns', 'Only with check', 'She stays on the line.'),
     ('A relative pin lets you?', 'Move the piece if the gain is bigger', 'Never move it', 'Always move it', 'Draw', 'It is a price.'),
     ('After his move, look?', 'Along lines to your king and queen', 'Only at pawns', 'At the clock', 'Nowhere', 'Pins appear there.')])

# ---------------------------------------------------------------- M13 Double, cross, situational
_X1 = B('3qk3/4r3/8/8/8/6B1/8/4R1K1 w - - 0 1', 'g3h4')
_X2 = B('3qk3/3n4/8/1B6/8/8/8/R5K1 w - - 0 1', 'a1d1')
_SIT = B(op('e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6 Ne2 Bg7'), 'g2g4')

L['M13'] = lesson('M13', 'Double Pin, Cross Pin, Situational Pin', ['pin'], 'Use the pins.',
    ['Two enemy pieces pinned at once: one defender cannot serve both.', 'One piece on two lines: it cannot move at all.',
     'A piece that holds back a mate is pinned in practice.', 'Find the piece that cannot move, then add an attacker.'],
    [('Double pin', 'Two enemy pieces are pinned at once, each on its own line|His defence is stretched|A move that attacks both usually wins|Check which square his defender must use',
      [('m7t2I', 'Re8 pins the bishop c8 to the rook a8, while the rook f7 is already pinned by the bishop c4.', 'e8 c8 a8'), ('m7t2I', 'The pins decide at once.'), ('T43mj', 'The same pattern again.')]),
     ('Make the second pin', 'One pin is already there|A rook or bishop move creates another|The second often comes with a threat or check|Then the defender cannot cover both',
      [('OcipM', 'The check uses both pins.'), ('zEThK', 'The rook check works because two pieces are frozen.'), ('ZZRNR', 'Capture, pin again, and win.')]),
     ('Cross pin', 'One piece is pinned along two lines|One line holds it to the king, the other to the queen|Every square it could go to breaks one line|So it cannot move at all',
      [(_X1, 'The bishop goes to h4: the rook e7 is now pinned twice.', 'h4 e7 d8'), (_X1, 'Bh4 adds the second line.'), (_X2, 'Rd1 pins the knight a second time.', 'd1 d7 d8')]),
     ('Winning a cross-pinned piece', 'The piece cannot run, so count attackers|Two attackers against one defender win it|Take with the cheapest attacker|If he takes your pinner, take the piece behind',
      [(_X2, 'A rook joins the bishop on d7.')]),
     ('Situational pin', 'Not a pin by the rules: the piece may legally move|But if it does, mate or a big loss follows|So it is as good as pinned|Attack it like any pinned piece',
      [(_SIT, 'The knight f6 holds back Qxf7 mate, so g4 prepares g5 against a piece that can hardly move.')])],
    [('two lines, two targets', 'Draw the lines from his king, then from his queen|A piece on each: double pin|The same piece on both: cross pin|Then search your line pieces that can reach',
      [('5DYlt', 'Rook e8 meets two pinned pieces.'), ('A9pJo', 'The same on d8.')]),
     ('second line after the first', 'You see a pin on a rank? Look at the file through the same piece|And at both diagonals|Which of your pieces can get on that second line?|Is the landing square safe?',
      [(_X1, 'The file pin exists: find the diagonal.'), (_X2, 'The diagonal pin exists: find the file.')]),
     ('what happens if it moves', 'Choose an enemy piece that looks free|Imagine it gone|Do you have a mate or win the queen?|Then it is not free: attack it',
      [(_SIT, 'Imagine the f6 knight gone: f7 is mate.')]),
     ('keep the pin, add force', 'Do not trade the pinning piece early|Bring one more attacker to the frozen piece|A pawn is best|Count after each addition',
      [('jDCSA', 'Heavy piece on the eighth rank.'), ('5DYlt', 'The pressure pays.')])],
    [('When it does not work', 'A follow-up line must be completely open|One pawn in the way makes a situational pin empty|He may block the check or make a bigger threat|Always look at his best reply',
      [(_SIT, 'Here nothing blocks the mate.')]),
     ('Check his capture on your pinner', 'Taking your pinner often opens a new line|Then take the piece behind instead|A pinner that hangs for free gains nothing|Count the landing square',
      [('kwuQJ', 'The bishop move invites the capture and wins.')])],
    [('Cross pin means?', 'One piece pinned on two lines', 'Two bishops', 'A knight pin', 'A check', 'It cannot move at all.'),
     ('Double pin means?', 'Two pieces pinned at once', 'One piece pinned twice', 'A pawn chain', 'A draw', 'Two separate lines.'),
     ('Situational pin rests on?', 'What happens if the piece leaves', 'The rules of chess', 'A pawn move', 'Castling', 'Mate or loss.'),
     ('Who to capture with?', 'The cheapest attacker', 'The queen', 'The king always', 'Nobody', 'Gain most.'),
     ('A blocked follow-up line?', 'Makes the idea empty', 'Still works', 'Is better', 'Does not matter', 'Check it.'),
     ('Where to look after one pin?', 'For a second line to the same or another piece', 'Only pawns', 'The clock', 'Nowhere', 'That is the trick.')])

# ---------------------------------------------------------------- M14 Skewer
_REL = 'jleNw'                                                         # Bc3 qf6 rh8

L['M14'] = lesson('M14', 'Skewer', ['skewer'], 'Skewer the two pieces.',
    ['Two of his pieces on one line, the bigger one in front.', 'King in front: look for a check from the other end.',
     'Is your attacker safe, and can anything block?', 'After every capture look which pieces now share a line.'],
    [('What a skewer is', 'Two enemy pieces on one line, your piece attacks from the far end|The valuable piece is in front and must move|The piece behind is your gain|It is a pin seen the other way round',
      [('OlquU', 'Queen h8 checks: king e8 in front, queen b8 behind.', 'h8 e8 b8'), ('OlquU', 'The king moves and the queen falls.')]),
     ('King in front: the check skewer', 'The strongest form: the check must be answered|The king leaves the line|The rook or queen behind it falls|If it is a check, look at it first',
      [('hLrkr', 'Rook b1 checks: king e1 in front, rook h1 behind.', 'b1 e1 h1'), ('hLrkr', 'Check along the first rank.'), ('yVw87', 'Check on the eighth rank.'), ('YkENc', 'The same idea for White.')]),
     ('Bishop skewers', 'A bishop skewers on diagonals|The longest diagonal keeps your bishop out of reach|King and queen on one diagonal is the signal|Also rook behind king or queen',
      [('EaFDG', 'Bishop a5 checks: king c7 in front, queen d8 behind.', 'a5 c7 d8'), ('EaFDG', 'The queen is won.'), ('ByNQg', 'Again from g5.')]),
     ('Rook and queen skewers', 'Rooks use files and ranks|The queen uses every line|A queen check often wins an undefended rook far away|Check the squares in between are empty',
      [('rFXu2', 'Queen h8 checks: king g8 in front, rook d8 behind.', 'h8 g8 d8'), ('rFXu2', 'Check, then take the rook.'), ('MOSI2', 'Queen check on b8.'), ('4rbAK', 'Rook check along the first rank.')]),
     ('Skewer without check', 'A queen in front of a rook can be skewered too|She need not move, but she usually must|He can answer with his own threat: look for it|The piece behind must be worth having',
      [(_REL, 'Bishop c3 attacks the queen f6; the rook h8 is behind.', 'c3 f6 h8'), (_REL, 'The queen leaves and the rook falls.'), ('OLOfB', 'The bishop on f6 works on the long diagonal.'), ('Uwotu', 'A rook on the c-file.')])],
    [('king and another piece on one line', 'Every time, check his king: what else stands on its rank, file, diagonals?|If something stands behind the king from your side, find the check|King and rook on one line in an ending is a skewer waiting|Keep your own king and rook apart',
      [('XFE3f', 'Rook c1 checks: king e1 and rook h1.', 'c1 e1 h1'), ('H1TGI', 'The same picture.'), ('tFwS4', 'Rook h1: king g1 in front, rook c1 behind.', 'h1 g1 c1')]),
     ('name the square, then its guards', 'Which square must your piece stand on?|List every enemy piece that guards it|A pinned guard does not count|If the square is safe, play it',
      [('Xid4N', 'The rook needs b1.'), ('ByNQg', 'The bishop needs g5.')]),
     ('force the pieces into line', 'A check can push the king onto a line|A sacrifice that must be taken drags a piece there|A fork can set up the skewer|Then give the check',
      [('OVqka', 'Queen check: king and queen on the diagonal.'), ('7VkF9', 'Drive the king, then collect.')]),
     ('look after every capture', 'The pieces he used to recapture now stand somewhere new|Do two of them share a line?|Also count through a piece, not up to it|The second skewer often appears',
      [('earBS', 'The exchange first, then the line appears.')])],
    [('When it fails', 'The front piece can capture your attacker|The king has a square that still guards the piece behind|A piece can block the line|The front piece moves with a check or threat',
      [('XIuTQ', 'Here the checking rook cannot be touched.')]),
     ('When you are skewered', 'Block the line if you can|Move the front piece with a threat or check|Do not rush to defend the back piece|Or give it up for something bigger',
      [('sPFtJ', 'No block existed, so the rook fell.')])],
    [('In a skewer the front piece is?', 'The more valuable one', 'The cheaper one', 'A pawn', 'Your own', 'It has to move.'),
     ('Strongest skewer?', 'With check', 'With a pawn', 'Quiet', 'On the rim', 'He must answer.'),
     ('Pin and skewer differ by?', 'Which piece is in front', 'The colour', 'The clock', 'Nothing', 'Order of value.'),
     ('Knight can skewer?', 'No, only line pieces', 'Yes', 'Only in endings', 'Only with check', 'It has no line.'),
     ('What to check on your attacker?', 'That it cannot be taken', 'Its colour', 'Its history', 'Nothing', 'Otherwise it fails.'),
     ('Best answer when skewered?', 'Block or move with a threat', 'Resign', 'Ignore', 'Push a pawn', 'Gain time.')])

# ---------------------------------------------------------------- M15 X-ray
_BAT = B('1r1r2k1/5ppp/8/8/8/8/3R1PPP/3R2K1 w - - 0 1', 'd2d8 b8d8 d1d8')
_H7 = B('5rk1/5ppp/8/8/8/3Q4/2B2PPP/6K1 w - - 0 1', 'd3h7')

L['M15'] = lesson('M15', 'X-ray', ['xRayAttack'], 'Look through the pieces.',
    ['On each file and diagonal: what is behind the first piece?', 'Your piece behind your piece is an extra attacker.',
     'Your piece behind his piece defends or attacks through it.', 'Back rank and h7 are the common places.'],
    [('What an x-ray is', 'Your line piece works on a square behind another piece|The front piece is like glass|When it moves or is taken, the attack is there at once|It works for attack and for defence',
      [('bdd2W', 'White rook c1 looks through the black rook c3 at the c8 square.', '0:c1 c3 c8'), ('bdd2W', 'The queen takes on c8; when the black rook recaptures, the c1 rook takes it.')]),
     ('The battery', 'Two of your line pieces on one line act together|A queen with a bishop on one diagonal too|The first capture opens the way for the second|Count the second piece as an attacker',
      [(_BAT, 'The rooks d2 and d1 are doubled: capture on d8, then the back rook recaptures with mate.'), (_H7, 'Queen in front, bishop c2 behind: the pair aims at h7.')]),
     ('Back rank x-ray', 'The commonest use is the first or eighth rank|He cannot take because the line opens behind|His king is often stuck behind its own pawns|Mate follows',
      [('PGcx4', 'The queen takes on e1; then the rook e8, looking through the white rook, mates.'), ('PYQcq', 'The rook takes on e1 with check; the queen behind finishes with mate.'), ('s6nNf', 'The queen takes on e3; the rook e8 recaptures through the white rook e5.')]),
     ('X-ray through an enemy piece', 'His piece stands between your piece and a square|If he captures there, the line opens and you recapture|So a square that looks unguarded is guarded|The queen on a line can be a defender from far away',
      [('rj2mf', 'Queen g5 looks through the bishop f6 to d8.', '0:g5 f6 d8'), ('OHvQq', 'White rook a3 looks through the black rook b3 to c3.', '0:a3 b3 c3'), ('OHvQq', 'Queen takes c3; the rook a3 recaptures behind.'), ('rFD8K', 'The rook d1 supports d6 through the black rook d3.'), ('CEUwm', 'The rook e8 supports e1 through the white rook e5.'), ('rj2mf', 'Rook takes, and after the recapture the queen mates.'), ('FtF4z', 'The black queen a2 supports c2 through the white queen b2.'), ('osGDf', 'Black\'s queen c6 looks through the pawn b7 to a8.')]),
     ('Exchanges and x-rays', 'In a capture chain count the pieces behind|Black too has pieces behind|Play the captures in order in your head|Stop as soon as you would lose material',
      [('zj5GQ', 'The rook b8 looks through the white rook b7 to b6.'), ('7Xm2K', 'The rook a8 looks through the white rook a7 to a6.'), ('kW1dA', 'The bishop f8 looks through the white queen d6 to c5.')]),
     ('The x-ray on h7', 'A bishop or queen on the diagonal aims at h7|A second piece behind it supports|Capturing on h7 often opens the h-file|The king is the far target',
      [(_H7, 'Bishop c2 stands behind the queen d3 on the diagonal to h7.', '0:c2 d3 h7'), (_H7, 'Queen takes h7 with the bishop behind.')])],
    [('look through, not at', 'On every file and diagonal name what stands first and what stands second|Do it for your pieces and his|A second piece you forgot changes the count|Ten seconds per move is enough',
      [('bdd2W', 'Which rook stands behind which?'), ('rFD8K', 'Count the d-file.', '0:d1 d3 d6')]),
     ('build the line', 'Put your line piece on the line where his two pieces stand|Clear the squares between|Use his own piece as a shield he cannot move|A check often gets you there with tempo',
      [('CEUwm', 'The rook e8 is already on the file, so the queen can lead the capture on e1.')]),
     ('capture order', 'Lead with the cheaper heavy piece|Keep the queen behind the rook|If the recapture opens your line, go|Verify the last move of the chain',
      [('7Xm2K', 'The order matters.'), ('PYQcq', 'The rook leads here, because the queen recaptures with mate.')]),
     ('test every guarded square', 'A square he guards once may be attacked twice through a piece|A square you guard through his piece is safe for you|Check both before you believe a defence|Back rank squares first',
      [('PGcx4', 'e1 is attacked twice.')])],
    [('Blocked checks count too', 'A check that a piece blocks is still worth a look|When the blocker moves, the check returns|Threats of mate in one are forcing moves|List them with the checks',
      [('s6nNf', 'The rook e8 is blocked by the white rook e5 now, yet it counts.')]),
     ('Do not be caught', 'Watch for his battery aimed at your back rank|Make an escape square early|Do not leave a piece as the only shield|After your move, check what you opened',
      [('PYQcq', 'White had no escape square.')])],
    [('X-ray means?', 'Action through a piece', 'A pawn fork', 'A draw', 'Castling', 'The line continues.'),
     ('A battery is?', 'Two line pieces on one line', 'Two knights', 'Two kings', 'A pawn pair', 'They add up.'),
     ('Where most common?', 'Back rank', 'Rim files only', 'Centre pawns', 'Nowhere', 'Heavy pieces.'),
     ('In a capture count include?', 'Pieces standing behind', 'Only the first piece', 'Pawns only', 'Kings only', 'They join.'),
     ('Can you defend through his piece?', 'Yes', 'No', 'Only with a knight', 'Only in endings', 'After he captures the line is open.'),
     ('h7 x-ray usually uses?', 'Bishop and queen', 'Two pawns', 'King', 'Knights only', 'A diagonal.')])
