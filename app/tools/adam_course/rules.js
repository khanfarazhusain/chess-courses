/* Learn like Adam: Adam 2.0's 100 rules in plain words. [id, short name, what it means, how to use it]
   The rules themselves are in engines/adam2/adam-rules.js; when a rule changes there, change its text here and run build_adam_course.js. */
const LESSONS = [
  ['Start the game', 'opening', [
    ['O3', 'Fight for the centre', 'd4, e4, d5 and e5 are the most important squares. A piece near them reaches both wings.', 'Put a pawn there, or aim pieces at those squares from a distance.'],
    ['O4', 'A new piece with every move', 'Pieces at home do nothing. Knights usually come out before bishops, towards the centre.', 'Ask: which piece has not moved yet? Move that one.'],
    ['O1', 'Castle early', 'A king in the middle gets attacked first. Castling hides it and wakes up a rook.', 'Clear the squares between king and rook, then castle at once.'],
    ['O20', 'Finish the opening quickly', 'The opening ends when the minor pieces are out, the king is safe and the rooks are connected.', 'Until then every move should develop, castle or connect the rooks.'],
    ['O10', 'Connect the rooks', 'Rooks are connected when nothing stands between them on the first rank. Then they guard each other.', 'Move the queen off the first rank, then put the rooks on open files.']]],
  ['Do not waste moves', 'opening', [
    ['O6', 'Do not move a piece twice', 'Moving the same piece again gives him a free move to develop.', 'Do it only with a gain: a capture, a check, a real threat, or because the piece is attacked.'],
    ['O5', 'Keep the queen home at first', 'He attacks an early queen with small pieces and develops for free.', 'Bring the queen out late, unless it wins something or answers a real threat.'],
    ['O7', 'Few pawn moves', 'Pawn moves do not develop pieces. Pawns on the edge can wait.', 'Move a pawn to hold the centre or to free a bishop. Nothing else until you have castled.'],
    ['O9', 'No empty checks', 'A check that wins nothing often helps him: he blocks it and develops a piece.', 'Before a check ask: what do I have after he answers it?'],
    ['O8', 'Threaten with development', 'A move that develops and attacks something wins time, because he must answer.', 'Prefer the developing move that also asks a question. Before a piece goes out: can a pawn of his chase it straight back? Then I choose another square.']]],
  ['Centre and king', 'opening', [
    ['O2', 'Keep the centre closed while your king is in it', 'Open lines in the middle lead straight to your king.', 'Castle first. Then open the centre.'],
    ['O13', 'Punish a king in the centre', 'When his king has not castled, every open line there is dangerous for him.', 'Open lines, attack quickly and stop him from castling.'],
    ['O14', 'Take back towards the centre', 'Two pawns can often take back. The one that moves towards the centre controls more.', 'With the b-pawn or the h-pawn, take towards c and g.'],
    ['O15', 'Leave the king’s pawns alone', 'Every pawn move in front of your castled king makes a hole that can never be closed.', 'Do not push them without a clear reason.'],
    ['O12', 'Do not be greedy', 'A pawn is worth about three moves of development. Taking one while your pieces sleep is a bad trade.', 'Take a pawn early only when your king is safe and he gets no attack.']]],
  ['Good opening habits', 'opening', [
    ['O11', 'Trades that lose no time', 'A trade can bring his pieces out for him.', 'Do not give a developed piece for one that has never moved.'],
    ['O22', 'First finish, then trade', 'Until all pieces are out, a trade or an early attack costs time.', 'When he offers a trade, often you can keep the piece and bring out the next one.'],
    ['O16', 'In d4 openings the c-pawn goes first', 'A knight on c3 blocks the pawn that should go to c4.', 'After d4 play c4 first, then the knight to c3.'],
    ['O21', 'Bishop out before e3', 'The pawn on e3 shuts in the bishop on c1. The same is true for ...e6 and the bishop on c8.', 'Bring that bishop out first, then play e3 or ...e6.']]],
  ['Special opening rules', 'opening', [
    ['O17', 'Light and dark squares', 'When a bishop leaves the board, the squares of its colour become weak.', 'Before a bishop trade ask: who will guard those squares?'],
    ['O18', 'A pin can come first', 'Knights before bishops is the normal order. A pin on a knight is a good reason to break it.', 'If a bishop can pin the knight that holds the centre, it may go first.'],
    ['O19', 'Play the lines you know', 'The course has opening lines that work. Following them saves time and mistakes.', 'Play your line as long as the calculation agrees with it.'],
    ['O23', 'Bring the hunter home', 'A piece that took something for free may be far away and in danger.', 'After taking a free piece early, bring it back to a safe square if you can.']]],
  ['Tactics and attack', 'middlegame', [
    ['M1', 'Look for a tactic first', 'If checks, captures or threats win something by force, no plan is better.', 'Calculate the forcing moves before you think about quiet ones.'],
    ['M2', 'Attack only when the count is right', 'Count your pieces that hit the squares around his king, and his guards. An attack with too few pieces fails.', 'More attackers than guards and a safe king of your own: attack. Otherwise bring one more piece.'],
    ['M3', 'The queen leads the attack', 'In a real attack the queen goes in first, with the others behind her.', 'Bring her next to his king when the count is on your side.'],
    ['M4', 'Do not trade while you attack', 'Every trade takes away an attacker, and the attack gets weaker.', 'Keep pieces on. Trade only a guard of his king.'],
    ['M26', 'His king is still in the centre', 'A king in the middle suffers when central pawns disappear.', 'Take towards the middle and open the d-file or the e-file.']]],
  ['Pawns against the king', 'middlegame', [
    ['M5', 'Castled on opposite sides: race', 'Both sides can push pawns at the other king without opening their own.', 'Be first. Every pawn move that does not attack loses time.'],
    ['M30', 'Break the pawn shield', 'His king hides behind three pawns. Take one away and the others get weak.', 'Capture a shield pawn, or attack it with your own pawn.'],
    ['M28', 'Lift the rook', 'A rook can go up the board and then swing sideways to his king.', 'Rook to the third rank, then to the file in front of his king.'],
    ['M29', 'Line up the big pieces', 'Two pieces on the same line are much stronger than one.', 'Double rooks or queen and rook on a file, or queen and bishop on a diagonal.'],
    ['M8', 'Give your king a small door', 'A king with no free square can be mated on the back rank.', 'Move one pawn in front of it by one square before your rooks leave.']]],
  ['Defend', 'middlegame', [
    ['M6', 'Is he attacking me?', 'Look at your own king the way he looks at it.', 'Trade or chase away an attacker, add a guard, or close the line.'],
    ['M7', 'Attack on the wing, answer in the centre', 'When his pieces go to the wing, the centre has fewer guards.', 'Push or take in the centre before his attack arrives.'],
    ['M9', 'Throw out intruders', 'A piece of his deep in your camp gets stronger with every move.', 'Attack it or trade it at once.'],
    ['M18', 'Stop his next move', 'Ask: what would he do with two moves in a row?', 'If that hurts, stop it now. If not, go on with your plan.'],
    ['M27', 'Block the lonely d-pawn', 'An isolated pawn is weak only when it cannot move forward.', 'Put a piece, best a knight, on the square right in front of it.']]],
  ['Better pieces', 'middlegame', [
    ['M10', 'Improve the worst piece', 'Your position is as good as its worst piece.', 'Find the piece with the fewest squares and give it a better place.'],
    ['M11', 'Knights love outposts', 'An outpost is a square in his half that no pawn of his can attack.', 'Bring a knight there and guard it with a pawn.'],
    ['M12', 'Bishop or knight?', 'Bishops like open positions. Knights like closed ones.', 'Before a trade look at the pawns and keep the piece that fits them.'],
    ['M13', 'Trade your bad bishop', 'A bishop is bad when your own pawns stand on its colour.', 'Trade it for a better piece of his, or put your pawns on the other colour.'],
    ['M15', 'A safe place for the queen', 'A queen that a pawn or small piece can attack loses time.', 'Choose a square where nothing cheap can hit her.']]],
  ['Rooks, space and lines', 'middlegame', [
    ['M14', 'Rooks on open files', 'A rook needs a file without pawns. From there it can reach the seventh rank.', 'Put a rook on the open file first. A half-open file is the next best.'],
    ['M36', 'Prepare to double the rooks', 'Two rooks on one file win the fight for it.', 'Make a move now that lets the second rook join.'],
    ['M16', 'Use your space', 'With more space your pieces have more squares, and his stand in each other’s way.', 'More space: keep pieces on. Less space: trade some.'],
    ['M17', 'Take his squares away', 'A piece without squares is almost out of the game.', 'Do not just chase a piece. Make a move that leaves it nowhere to go.'],
    ['M32', 'Open or closed centre', 'The centre decides which pieces are strong.', 'Open: use bishops and rooks. Closed: use knights and play on the wings.']]],
  ['Pawns and weak points', 'middlegame', [
    ['M19', 'Attack a weakness', 'A pawn that no other pawn can guard is a weakness. One is hard to win, two are too many to guard.', 'Attack the first one, then open a second front.'],
    ['M20', 'Keep your pawns healthy', 'Isolated, doubled and backward pawns need pieces to guard them.', 'Do not make one without getting something for it.'],
    ['M21', 'Passed pawns', 'A passed pawn has no enemy pawn in its way. It wants to become a queen.', 'Push yours when it is safe. Put a piece in front of his.'],
    ['M22', 'The pawn break', 'A break is a pawn move that attacks his pawns and opens lines.', 'Look at where your pawn chain points. Prepare the break, then play it.'],
    ['M31', 'Few pawns against many', 'Two pawns can attack three and leave him with one weak pawn.', 'Push your smaller group on the wing where he has more pawns.']]],
  ['Plans', 'middlegame', [
    ['M23', 'Trade for a reason', 'A trade changes who is better.', 'Ahead: trade pieces. Behind: trade pawns. Equal: trade your bad piece for his good one.'],
    ['M24', 'Keep asking questions', 'When you are faster, he has to answer your moves. That advantage goes away if you stop.', 'Play moves that threaten something, one after another.'],
    ['M25', 'No moves without a purpose', 'A random pawn move cannot be taken back.', 'If you have no idea, improve a piece. Do not push a pawn just to do something.'],
    ['M33', 'Weak colour squares', 'When he has lost one bishop, the squares of that colour have no guard.', 'Put your pieces on those squares and keep your bishop of that colour.'],
    ['M34', 'Follow the plan', 'Three moves that belong together are stronger than three good single moves.', 'Say your plan in one sentence. Then play the next move of it.'],
    ['M35', 'The Botvinnik setup', 'Pawns on c4 and e4, the d-pawn at home: this wall holds the square d5.', 'Put a knight on d5 and later push the f-pawn.']]],
  ['Seven pawn structures', 'structure', [
    ['S1', 'Maroczy bind', 'Pawns on c4 and e4 stop his ...d5.', 'With the bind keep pieces on. Against it trade pieces and break with ...b5 or ...d5.'],
    ['S2', 'Stonewall', 'Pawns on d4, e3 and f4 hold the square e5, but leave a hole on e4.', 'Owner: a knight to e5 and an attack on the king. Other side: use e4.'],
    ['S3', 'Benoni', 'White has a pawn on d5, Black has more pawns on the queenside.', 'White breaks with e5. Black breaks with ...b5.'],
    ['S4', 'Caro-Kann and Slav', 'Black has a solid pawn on c6 against White’s d4.', 'Black frees the game with ...c5 or ...e5. White plays e4 or d5.'],
    ['S5', 'French chain', 'White’s pawns on d4 and e5 face Black’s on d5 and e6.', 'Black hits the chain with ...c5 and ...f6. White plays on the kingside.'],
    ['S6', 'Sicilian', 'Black gave the c-pawn for White’s d-pawn and has the c-file.', 'Black wants ...d5. White wants a knight on d5 or a pawn storm.'],
    ['S7', 'Alekhine', 'White has a big centre that needs guards.', 'White supports it. Black attacks it with ...d6 and ...c5.']]],
  ['Into the endgame', 'transition', [
    ['T1', 'See the ending before you trade', 'After the last trades you cannot go back.', 'Take the pieces off in your head. Who wins that ending? Only then trade.'],
    ['T2', 'Bishops of opposite colours', 'With bishops on different colours, even two extra pawns may not win.', 'Ahead: avoid that ending. Behind: go for it.'],
    ['T3', 'The queen trade', 'Without queens the kings are safer and the pawns count more.', 'Trade queens when you are ahead or under attack. Keep them when you are attacking.']]],
  ['Wake up the king', 'endgame', [
    ['E1', 'The 10-point rule', 'When he has 10 points or less in pieces, he cannot easily mate you.', 'Now bring your king to the centre. It is worth about four points there.'],
    ['E2', 'Wake pieces up in order', 'In the endgame activity is worth more than a pawn.', 'First the rook, then the king, then the small pieces.'],
    ['E3', 'Make a passed pawn', 'In most endgames the passed pawn decides.', 'Make one where you have more pawns, then push it with help.'],
    ['E21', 'Two against one', 'Two pawns against one on a wing give a passed pawn.', 'Push first the pawn that has no enemy pawn in front of it.'],
    ['E7', 'Opposition and key squares', 'Kings face each other with one square between them. The one who must move gives way.', 'Take the opposition and step to the squares in front of your pawn.'],
    ['E19', 'Push with the shoulder', 'Your king can stand in the way of his king.', 'Step between his king and the pawns.']]],
  ['Rook endings', 'endgame', [
    ['E4', 'Rook behind the passed pawn', 'Behind the pawn, the rook gets more room with every step.', 'Put it behind your own passed pawn, and behind his too.'],
    ['E5', 'Cut off his king', 'A rook on the right file or rank is a wall his king cannot cross.', 'First cut the king off. Then push the pawn.'],
    ['E9', 'An active rook beats a pawn', 'A rook that only guards is worth much less than one that attacks.', 'Give a pawn if your rook becomes active. Never block your own pawn with it.'],
    ['E15', 'Philidor and Lucena', 'Two positions everyone must know: one draws, one wins.', 'Defending: keep your rook on the third rank from your side. Winning: pawn on the seventh, bring the rook to the fourth rank as a bridge.'],
    ['E17', 'Vancura', 'Against a rook pawn, the defending rook can attack it from the side.', 'Keep the rook on the pawn’s rank, far away, and your king near the corner.']]],
  ['Win the won game', 'endgame', [
    ['E8', 'The basic mates', 'King and queen, or king and rook, always win against a lone king.', 'Make his box smaller, bring your king closer, and leave him a move until it is mate.'],
    ['E11', 'Watch out for stalemate', 'If he has no legal move and is not in check, the game is a draw.', 'Before every capture or king move near his last pieces ask: does he still have a move?'],
    ['E12', 'Promote with care', 'A queen is almost always right. Sometimes it is stalemate, or a knight gives check.', 'Look for one second before you promote.'],
    ['E18', 'Bishop and knight mate', 'You can mate only in a corner of your bishop’s colour.', 'Take away squares step by step and drive the king to that corner.'],
    ['E22', 'Do not go in circles', 'Repeating the position three times is a draw.', 'When you are ahead, change something: improve a piece or push a pawn.']]],
  ['Draw or hold', 'endgame', [
    ['E6', 'The rule of the square', 'Draw a square from the pawn to its promotion rank. A king inside it catches the pawn.', 'Step into the square before the pawn moves on.'],
    ['E10', 'Pawns and your bishop', 'Pawns on your bishop’s colour stand in its way.', 'Put your pawns on the other colour.'],
    ['E13', 'Head for a known draw', 'Some endings cannot be won even with extra material.', 'When you are worse, aim for a fortress, opposite bishops, the wrong rook pawn or endless checks.'],
    ['E14', 'Waiting is a move', 'Sometimes every move of his makes his position worse.', 'Play a move that changes nothing for you and let him move.'],
    ['E16', 'Trade only into a win', 'Pawn endings are the easiest to win and the easiest to lose.', 'Ahead: trade pieces, not pawns. Count the pawn ending first.'],
    ['E20', 'Hold together', 'A little worse is not lost.', 'Keep the position closed, guard everything and do not trade pawns.']]],
  ['Rules for every phase', 'every', [
    ['X1', 'Make the tactic', 'Forks, pins and skewers do not only happen. You can prepare them.', 'Look for a move that attacks two things or lines two things up.'],
    ['K1', 'Ahead: trade pieces, keep pawns', 'With fewer pieces, your extra one counts more.', 'Offer trades of pieces. Keep your pawns for the ending.'],
    ['K2', 'Behind: stay active', 'With fewer pawns on the board it is easier to draw.', 'Trade pawns, keep active pieces, and make threats.'],
    ['K3', 'A pawn move is for ever', 'Pawns do not go back.', 'Do not push a pawn just because you see nothing else.']]],
  ['More rules for every phase', 'every', [
    ['K4', 'Keep your active piece', 'Your best piece for his worst piece is a bad trade.', 'Before a trade count the squares of both pieces.'],
    ['K5', 'Guard your king', 'Loose pawns in front of the king make holes for his pieces.', 'Do not touch those pawns when he has a queen and rooks.'],
    ['K6', 'Queen endings', 'A queen in the centre attacks and guards at the same time, and stops endless checks.', 'Bring her to the middle.'],
    ['K7', 'King to the centre', 'With little material the king is a fighter.', 'Walk it towards the middle, one step at a time.'],
    ['X2', 'Short of time', 'With little time long calculations go wrong.', 'Play the safe move, trade when you are ahead and do not sacrifice.']]],
];
/* boards for rules that Adam's own games showed too rarely: [fen, the right move, why, a wrong move, why] */
const HAND = {
  E11: ['7k/5K2/8/6Q1/8/8/8/8 w - - 0 60', 'g5g7', 'Qg7 is mate.', 'g5g6', 'Qg6 leaves him no move and gives no check: stalemate.'],
  E15: ['4k3/R7/8/3KP3/8/8/8/1r6 b - - 0 60', 'b1b6', 'The rook on the third rank from my side keeps his king out. When the pawn steps to e6, my rook goes back and gives checks from behind.', 'b1b7', 'There his rook on a7 simply takes my rook.'],
  E17: ['R7/6k1/P7/8/8/5r2/8/4K3 b - - 0 60', 'f3f6', 'From the side my rook ties his rook to the pawn. If the king comes to guard it, I give checks from the side.', 'f3a3', 'Behind the pawn my rook gives no checks from the side, and his king walks to b7.'],
  E22: ['8/8/8/4k3/8/8/R7/K7 w - - 10 60', 'a1b2', 'My king comes closer. That is progress.', 'a2a3', 'The rook goes up and down and nothing changes.'],
  X2: ['6k1/ppp2ppp/3q4/8/8/3Q1N2/PP3PPP/6K1 w - - 0 30', 'd3d6', 'I have an extra knight and 20 seconds. The queen trade takes away his chances.', 'f3g5', 'Now I must calculate many moves with no time.'],
};
if (typeof module !== 'undefined') module.exports = { LESSONS, HAND };
