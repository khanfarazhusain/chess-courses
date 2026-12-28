# U128 · Lock the king: cages and locking moves

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U027](../part-04/U027-double-attack.md) The double attack: one move, two targets, [U043](../part-04/U043-interference.md) Interference: put a piece in the way, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U057](../part-04/U057-drawing-tactics.md) Saving lost games: stalemate tricks and perpetual check, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U112](../part-06/U112-opening-traps.md) Opening traps, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U124](U124-spices.md) The spices of a forcing move: what a forcing move must also gain, [U125](U125-last-move.md) The weakness of the last move, [U126](U126-common-squares.md) Common squares: the squares your pieces share, [U127](U127-liberation.md) Liberation: free the blocked piece

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *open file* → [U148](../part-08/U148-rook-files.md); *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *blockade* → [U168](../part-09/U168-passed-pawns.md).

**Merges 44 source lessons:** C8 L20 *Lock The King Before You Check*; C8 L45 *Open The Line, Then Cage The King*; C8 L48 *Keep The King In The Cage*; C8 L52 *Prefer The Check That Keeps The King Caged*; C8 L54 *A Check That Locks The King*; C8 L66 *A Pawn On The File Is The Block*; C8 L69 *Keep The Lock While You Check*; C8 L73 *Two Checks, One Keeps The Lock*; C8 L74 *A Sacrifice That Locks The King*; C8 L80 *The Lock Comes First*; C8 L95 *Keep The Cage You Already Have*; C8 L96 *Move The Pawn That Blocks The Corner*; C8 L100 *Do Not Unlock The King*; C8 L107 *A Quiet Locking Move*; C8 L112 *A Check Can Block A Line*; C8 L144 *The Queen Check That Cages The King*; C8 L152 *Block The Defender'S Access To The Square*; C8 L153 *The New Check After The Capture*; C8 L154 *A Check On A Caged King Is Mate*; C8 L157 *A Double Major Threat On A Caged King*; C8 L164 *Use The Cheaper Piece On The Weak Square*; C8 L165 *The Rook Sacrifice That Locks The King*; C8 L174 *The Queen Check That Locks The King Out*; C8 L180 *The Lock That Makes The Mate Work*; C8 L187 *Keep The Rook That Locks The King*; C8 L200 *Give The Queen To Lock The King*; C8 L214 *The King In A Cage*; C8 L219 *Two Queens Or A Cage*; C8 L220 *Do Not Lift The Lock On The King*; C8 L246 *The Check That Keeps The Cage*; C8 L274 *The Queen Check On H1*; C8 L325 *The Knight Check On F6*; C8 L329 *The Rook Capture On G7*; C8 L336 *The Pawn Check On F5*; C8 L338 *The Rook Capture On G6*; C8 L340 *The Bishop Capture On F4*; C8 L342 *The Bishop Check On G6*; C8 L347 *The Rook Move To B1*; C8 L355 *The Pawn Move To E6*; C8 L357 *The Rook Capture On F7*; C8 L359 *The Rook Move To B1*; C8 L365 *The Rook Check On C4*; C8 L371 *The Rook Capture On A2*; C8 L379 *The Rook Capture On H2*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The idea

1. A mate needs two things: a check and no escape square. Locking the king means taking the escape squares first; the escape squares are the target, so count them before you calculate the checks. A quiet move can lock the king (it takes or guards a square and the threat of mate follows); you can over-lock a square (guard it twice so one of your pieces is free to attack); do not unlock the king, since a forcing move that gives the king a square can throw away the mate; the same idea traps pieces (take their squares first, then take the piece). In a mating attack the escape squares matter as much as the checks: a check that lets the king out can be worse than a quiet move that keeps it in, so filter the candidate checks and keep the ones that cover a square; the last check must cover the square the king would use; a cage plus one check is a mate; a king with no escape square loses to a check that cannot be blocked, and if the last check can be blocked the cage is not finished. A lock is a spice: look for it before you look at material, and a sacrifice that locks the king is often the best move on the board. Limit: a cage is not a mate; the king can stay in the cage for many moves and a quiet move that locks it can cost a tempo the position does not have; the transcript calls the idea a prelude to mate, not the mate; a player who only cages can lose the moment, holding the king in can cost material, and a lock without a mate is only a better position (and the sacrifice may be unsound); the transcripts' examples end in mate; when no mate follows, the checks and the material still have to be calculated. `[C8 L20, C8 L48]`

## Worked lectures

2. Lecture 45: a sacrifice can open a line and cage the king at once: the first move takes a defender and the second takes the squares; in the transcript the rook sacrifice on g6 opened the line and the queen mated on g7. Count the king's squares before the last check. Limit: not every sacrifice that opens a line is sound; the transcript's line is forced, and that is why the sacrifice works. `[C8 L45]`
3. Lecture 52: two checks are not equal: one keeps the king in its cage and the other lets it out. The rook capture on g8 let the king escape and the rook was then lost; the other check, Rh7, kept the escape square under control; a check that frees the king can be worse than a quiet move; after the first check look again (the knight check on f6 and the rook mate on g8); order the checks by the king's squares. Limit: a cage is not a mate and holding the king in can cost material; the transcript's line ends in mate. `[C8 L52]`
4. Lecture 54: one of the two L's is lock: a check that takes the king's squares is a lock. The checks were Qxg7 and Qg6; the second locked the king: the bishop could take, and the pawn recapture left the king with no escape; with the king locked the next check mates. Limit: a lock without a mate is only a better position and the sacrifice may be unsound; the transcript's line ends in mate. `[C8 L54]`
5. Lecture 66: the pawns limit the pieces: a pawn on the h-file stops every heavy piece from using that file. The queen check on f7 gained nothing because black just took it; the capture on a7 took a pawn and opened the h-file (the liberation effect); with the file open the rook check on h6 came next and h8 became a shared square for the mate; the pawn had blocked h8 from the start and one capture opened the whole line. Look at the pawns in front of your heavy pieces before you look at the checks. Limit: taking a pawn can open the file for the defender as well and the file is not always reachable; the transcript's line ends in mate; when the file leads nowhere the pawn capture is a small gain at best. `[C8 L66]`
6. Lecture 69: the queen check on f7 lost at once (black took it and mated on a1). The capture on f8 was a check and a capture: the rook on guard duty left the back rank and the king had to take; that was the weakness of the last move (the king left e7 and e8 open). Two checks existed after that: one allowed the king to go back, so it was dropped; the other kept the lock on the back rank and was mate. Keep the lock: a check that opens the king's squares is a waste. Limit: a lock can be broken by a piece that blocks or a pawn that moves and the back rank may be defended; the transcript's line is a forced mate; when the defender has a resource the lock is only a small edge. `[C8 L69]`
7. Lecture 73: three checks existed: Rxh2, Nf2 and Rg1. The knight check on f2 created a weakness but g1 could not be used, so it was dropped; Rxh2 would have opened the h-file on another day but here there was no way in; the rook check on g1 kept the lock on the king (the knight on h3 had left f2 open, and the knight check on f2 was mate). The two knight checks looked almost the same: one kept the lock and the other did not; order equal-looking checks by the square they keep or give. Limit: keeping the lock can hide a mate that trades the whole attack, and both checks may win; the transcript's line mates at once; when both lines win, the shorter one is enough. `[C8 L73]`
8. Lecture 74: three checks were on the list; two were dropped because the king escaped and nothing followed. The capture on h7 left the king locked (a check that takes escape squares away is a lock, and the lock came first); the queen check on f7 was refused because the king walked to g7; a different square mattered more: the king could not use h6 when the bishop on g7 was pinned; in the hard line the king walked to g5 and a pawn move opened the h5 square for the queen on the diagonal. Watch the spices at every move of the line, not only at the start: a quiet pawn move can free the last check. Limit: a locking sacrifice is only sound when the replies are forced, and the king often has one more square than you think. `[C8 L74]`
9. Lecture 80: three checks existed; two were dropped (the king had a square to go to and nothing followed); the queen capture on d2 was kept: it won material and the rook had to take, so the reply was forced; it also kept the king locked (f2 and e2 were gone, so the lock was worth more than the material); two other checks won material and let the king go and were dropped; the rook check on a1 was mate, found after the lock, not before. When you see a strong move, look for a stronger one. Limit: a lock without a mate can cost material for nothing and the "shortest" line may be the hardest to see; the transcript's line mates at once; when the lock leads nowhere, take the material. `[C8 L80]`
10. Lecture 95: one check existed and it was dropped (it opened the king's cage and the king had squares after it); the captures came next and most lost the queen or gained nothing; one capture moved a pawn in front of the king and that opened the long diagonal; a new check appeared on that diagonal and was mate (it did not exist before the capture): a capture can be a liberation. A position with the king already caged is worth more than a check that opens the cage. Limit: a cage that costs a piece can be too expensive and the capture that opens the diagonal can open it for the defender. `[C8 L95]`
11. Lecture 96: most checks were dropped at once (the queen was lost, or there was no follow-up). One check gave a weakness of the last move and was worth a draw by perpetual check, the floor, not the ceiling; the position was material down so a draw looked acceptable and the transcript kept looking anyway; the knight check on g6 forced the pawn to move, the pawn being the block in front of h8; with the pawn gone a new check appeared and was mate (queen and knight were enough). A draw is a result, not the end of the search: look at the pawns around the king first. Limit: a perpetual check that is abandoned can lose the draw and the new check may not be forced. `[C8 L96]`
12. Lecture 100: three checks existed and two were knight checks that took a piece; both were anti-lock moves (they gave the king e8 and g8 back and the attack stopped); a check that unlocks the cage is a loss, even when it wins material. The queen check on h6 was the move: the knight still held e8 and g8 so the king had one reply; the bishop took on h6 and mated. Keep the lock and count the king's squares before you count the material. Limit: a cage that is kept can hide a lost position and the material won may decide the game; the transcript's line mates. `[C8 L100]`
13. Lecture 107: many checks were on the list and none mated (some won only a pawn); the captures did little (the knight was pinned and taking on f7 won a pawn and nothing more); so the list went to the major threats, a mate in one or two: the quiet rook move to c7 locked the king out of c8 and made the threat (no check, and still forcing); the reply forced the king to the corner and the rook check on a7 mated. A quiet locking move can be the strongest move on the board. Limit: a quiet move gives the opponent a free move and the threat may be ignored if they have a check; the transcript's position forced the reply; check the opponent's checks first. `[C8 L107]`
14. Lecture 112: one check existed, the rook on d2, with the reply king c1. There was no weakness of the last move to use and no shared square, which surprised the transcript, and it kept looking: the check had done something else, the rook on d2 had blocked the other rook's line to e1 (an interference), so the bishop could take on e1 and the material was won. A check is not only a check: it can block a defender's line; look at the lines the check cuts, not only the king's squares. Limit: a blocking check can give the defender a tempo to move the piece and the capture may be met by a recapture; count the defenders before you take. `[C8 L112]`
15. Lecture 144: three checks existed and two were dropped (no spice, the pieces ran out; the queen check on h4 was also refused); the queen check on f8 was kept, the rook having to take (one reply); then a new check appeared on e7 and forced the king to g8; the king was then caged by the bishop and the last check mated: a check can be the first step of a cage, and the cage gives the mate. Assume the defender's best move on every check, not the move that helps you. Limit: a check that starts a cage can also give the king a square and the defender's block may break the line; the transcript's line is forced; when a block exists the check gains only a tempo. `[C8 L144]`
16. Lecture 152: the rook checks were anti-lock moves (they opened the king's cage and we were a knight down) and were dropped; there were no captures, so the list went to the major threats: two moves threatened a mate in one, the first stopped by a defence; the second put our rook on the g-file as a roadblock, so the defender's rook could no longer reach g3 and the mate stood: interference against the defender, the opposite of a liberation for them. Make the mate threat and block the only defence to the square. Limit: a blocking rook can be taken at once and the defender may have another way to reach the square; the transcript's position had no defence; when a defence exists the threat gains only a tempo. `[C8 L152]`
17. Lecture 153: one check existed, the rook capture on h7, which opened the h-file and the rank; the king took, and two checks appeared, the rook on d7 and a new queen check on h5. The rook check was dropped (the defender had a rook block and the king could reach g8, so the cage was opened); the queen check on h5 was kept: the king had to go to g7 and the rook check on d7 followed; the king went to f8 and the queen check on f7 mated. A capture can create a new check that did not exist before: look for it after the reply. Limit: a new check can be refused by a block or a capture and the opened file can work for the defender; the transcript's line mates with every check; when the block holds the capture loses a rook. `[C8 L153]`
18. Lecture 154: two checks existed, Rf8+ and Rxg7+. Rf8+ was dropped (the reply lost a knight and the line ran out of material); Rxg7+ opened the queen's line to f7, which the rook had blocked (a liberation); the king had to take; then the checks were counted: one let the king out and lost the queen, so it was dropped; the rook capture on f8 was mate because the king was already in a cage and the knight held the escape squares. A check on a caged king is often mate. Limit: a caged king can still be defended by a piece that blocks and the cage can be opened by a counter-sacrifice; the transcript's line mates at once; when a block exists the check is only a check. `[C8 L154]`
19. Lecture 157: the opponent played a careless knight move and left the king with no air (a king with no air is a caged king); there were no checks and no captures, only the major threats: the knight to g4 made two major threats at once (the queen takes on h2, and the knight mates). So the rook check on d8 lost the queen (White simply took it); when the pawn went to g3 the diagonal opened and White gave checks first, so the rook check never came; the queen check on c6 forced the replies and then the knight check on f2 won more material. Limit: a double threat can be met by a move that answers both, or by a counter-check on your own king; the transcript's line works because White gave the checks first; check the order. `[C8 L157]`
20. Lecture 164: many checks were listed (the queen checks on d8, c8 and b8 and the rook check on d8 led to nothing and were dropped); the rook capture on e7 was the check: it removed the defender of c8 and made c8 weak; the queen check on c8 was logical but the bishop block on d8 won the queen, so the queen was not the right piece for the square; the queen check on d7 came first and forced the king to f8, then the rook check on c8 was safe; the bishop block on d8 was forced and the queen took it with mate. The weak square was used by the cheaper piece and the pawn locked the king in. Limit: the enemy may not block at all and the preparation may give the king a better square; the transcript's line wins because every block loses; count the enemy replies on the weak square. `[C8 L164]`
21. Lecture 165: the checks were listed; the queen capture on h2 and the queen check on g3 had no follow-up (dropped); the bishop check on e4 gave only a perpetual check (dropped; with the best defence White was still only drawing); the rook check on g3 was the move: if the pawn took, the file opened (liberation spice); the king went to the light square where the bishop reached it, and the bishop check on e4 was mate (after Kf1 the other mate followed); the killer square f2 was also ready, so the mate was a choice; the rook check also locked the king in place, part of the strength of the move. Limit: the pawn need not take the rook and the king may have a square you missed; the transcript's line mates on each reply; count the squares of the king before you give the rook. `[C8 L165]`
22. Lecture 174: the knight check on f7 looked dangerous, but the rook check on h5 and the bishop on g6 stopped it; the queen check on h5 was the move and the king had to take; then the knight check on f7 locked the king and took the square h8 from it, so the king could not go back; if the king went forward the knight check on h6 was mate; if the king went to g7, the queen check on h7 forced it to f8 and the queen capture on g6 was crushing; the queen check was the move that put the king in the cage. Limit: the queen check can be answered by a capture of the queen when it is not defended and the knight may be taken later; the transcript's line forces the take; check the defence of the queen. `[C8 L174]`
23. Lecture 180: the checks were listed (the rook capture on h7, the knight captures on d6 and f7 and a knight check); the captures too (the knight on d6 lost the queen, the knight on f7 lost to the rook); the major threats were next: the bishops looked through the queen, so many knight moves attacked the queen; the knight move to e7 was the move: it attacked the queen with two pieces and locked the king in more; the queen capture on g4 then freed the bishop and made a killer square, and the lock made that square work; the rook capture on h7 was mate and no black reply helped. Limit: the queen can move away and leave you with a weak knight and the lock may not hold; the transcript's line wins against every reply; count the enemy defences on the mate square first. `[C8 L180]`
24. Lecture 187: the first checks were the rook capture on g8 and the knight check on f6. Rxg8 was the problem: the rook was the piece that locked the king in place, so taking on g8 undid the lock; after the king went to f8 the checks only repeated and the knight could be taken, the king escaping; so the check on g8 was dropped and a wilder check tried: the queen check on h7, which kept the rook in place so the lock stayed; the king had to take, and then the knight check on f6 made g8 the square; Rxg8 was then mate. Keep the piece that does the work. Limit: a wild check can be met by a capture when the queen is not defended and the lock can be broken by a piece you have not seen; the transcript's line mates at once; check the defence of the queen first. `[C8 L187]`
25. Lecture 200: three checks were listed (the queen captures on h3 and g3 and the rook capture on f2); the queen checks were dropped (the capture on h3 gave the white queen counterplay on d4, the capture on g3 had no follow-up); the rook capture on f2 made a weakness but the pieces were not there to use it; so the captures were listed and the rook capture on f1 was the move: it took a rook and gave the queen away at the right moment; if the bishop takes the queen on g4, the rook checks on f2, the king goes to h3 and the other rook mates on h1; if the king steps to g2, the queen checks on e4 and the queen mates on h1: both replies lose. Limit: the mate needs the enemy to take the queen or step aside; if the enemy takes on f1 with the bishop instead there is no mate and black must win the slower game with the extra material; check that line before you give the queen. `[C8 L200]`
26. Lecture 214: five checks were there (the queen checks on f1, g2, h5 and g4 and the queen capture on h2) and had to be ranked: the capture on h2 did nothing and left white a rook down; the check on g2 was taken by the enemy and created no weakness; the check on h5 was good but slow (the rook could block on h4); the check on g4 was the move: the rook covered the escape squares so the king was already in a cage; the rook had to take the queen on g4, the pawn took it there, and that was mate because every square of the cage was covered. The fast win was found from the checks and the slower line taught the same thing: learn from the variations that did not play. Limit: the board image does not fit the spoken line: the first winning move of the lecture cannot be played from the squares shown, and two kings are drawn in the same light colour, so no example is taken from that position; the method above is what the lecture teaches. `[C8 L214]`
27. Lecture 219: Black threatened the rook capture on b2, which won the queen; White had to act at once, so the checks came first: the pawn capture on f8 with promotion, the bishop check on e6 and the bishop check on h7. The promotion was dropped (Black takes the new piece, no follow-up, and black's knight still gave trouble); Be6+ was dropped (the knight took it and the blockade of the pawn was lifted: too much to give); Bh7+ was different: the knight had to take it, then the queen took on h7 and the king had to take; if the king goes to f7 instead the pawn promotes on g8 with check and white has two queens: the check works in both lines. Limit: the transcript calls the last rook move a mate, but python-chess does not confirm a forced mate there (after the rook takes the g-file black still has moves), so this lesson keeps the two winning branches and not the mate claim. `[C8 L219]`
28. Lecture 220: two checks were on the board, the rook check on g2 and the rook check on f1; the square f1 was a killer common square. The tempting check won the enemy queen but that line still had work to do (in a fast game that work can cost you the game); the rook check on f1 was swift: it took away the escape squares of the king (a lock); the enemy had two answers, the king to h2 or to g2, and in both cases the queen check on f2 came next, keeping the lock; the rook then took on f2 and it was mate, the pawn near the king making the last square. When you have a lock on the king, do not lift it for a bigger capture: play the check that keeps the lock. Limit: the board image could not be matched to the spoken line (the checks of the lecture do not fit the squares shown, and two kings are drawn in the same light colour), so no example is taken from that position. `[C8 L220]`
29. Lecture 246: six checks were on the board and the transcript orders them by the spice they give. The queen check on g7 was dropped (the king took the queen, no follow-up, the cage gone); the queen check on h8 and the queen capture on f7 were dropped for the same reason (the king left the cage); the queen check on h4 was dropped too (the king had g8 or g7 and the attack was not clear); the rook check on h5 was kept: it looked at h8, so a second piece joined the killer square; when the pawn took the rook the g-file opened, the rook checked on g7, the king went to h8, and the queen mate followed. Limit: the bank's record for puzzle id 708 holds a different board; the FEN of that id sits one record back, in the record of puzzle 707, and the line mates there; Example 1 uses that position; the report says the same. `[C8 L246]`
30. Lecture 274: a queen check can cage the king: Qh1+ drives the king to f2 and takes away escape squares. Do not waste the cage: a second check that keeps the queen in place is stronger than one that moves it. A capture can liberate a diagonal: Nxe4+ takes the roadblock on e4 and opens the diagonal to h4; the next check uses it: Bh4+ forces g3 and Bxg3 mates. Evaluate the cage before you calculate (a king with few squares is a tactical liability), and when your queen is attacked calculate your own checks: the attack on the king may be stronger. Limit: a cage fails when the opponent can make air for the king; if a quiet move opens an escape square the cage is not real and the check only loses time, and the direct capture or the quiet move is better. `[C8 L274]`
31. Lecture 325: Nf6+ gxf6 Bxf7+ mates; Nf6+ is a weakness of the last move (g7 pawn) and Bxf7+ the final blow; the king is in a cage and the checks are forced; the opponent resigned. Limit: a check that creates a weakness only works if the weakness is exploitable; if the opponent can cover the square or give a check first, the check only spends time. `[C8 L325]`
32. Lecture 329: Rxg7+ Rxg7 Nf6# mates; Rxg7+ creates a weakness of the last move (g8) and Nf6# is the final blow. `[C8 L329]`
33. Lecture 336: f5+ Kf6 (Kh6 Bf8#) Bd4+ mates; f5+ preserves the cage (the king stays on the dark squares) and Bd4+ is the final blow; a check that preserves the cage is very strong. Limit: it only works if the cage really stays closed; if the opponent can find air the check loses its point. `[C8 L336]`
34. Lecture 338: Rxg6+ fxg6 Bxe6+ mates; Rxg6+ creates a weakness of the last move (g6) and Bxe6+ is the final blow. `[C8 L338]`
35. Lecture 340: Bxf4 Nxf4 Rd7 mates (after the knight takes); Bxf4 removes the defender of d7 and Rd7 is the follow-up; a capture that removes a defender is very strong. Limit: it only works if the freed square really mates; if the king can escape or block, the capture only loses material. `[C8 L340]`
36. Lecture 342: Bg6 Ne5 Rxe5 wins material; Bg6 threatens mate in one, Ne5 is the only reply and Rxe5 wins material; a major threat can be stronger than a check. Limit: a major threat only works if the opponent cannot defend; if the opponent can block or move the king, the threat only spends time. `[C8 L342]`
37. Lecture 347: Rb1 Nxc4 Rb7 Qxb7 Qe6+ mates; Rb1 is a major threat (not a check) and Qe6+ is the final blow; the king is in a cage and the threat is forced. `[C8 L347]`
38. Lecture 355: e6 fxe6 Bxe6+ Kh8 Bxd7 wins material; e6 is a pawn move that creates a weakness and Bxe6+ is the follow-up; a pawn move can be stronger than a check. Limit: a pawn move only works if the threat is real; if the opponent can block or move the king the move only spends time. `[C8 L355]`
39. Lecture 357: Rxf7+ Kxf7 Rf1+ Ke7 Qg7+ Ke8 Qxh8+ wins material; Rxf7+ creates a weakness of the last move (f7) and Rf1+ is the follow-up; a capture that creates a weakness is very strong. Limit: it only works if the weakness is exploitable; if the opponent can cover the square or give a check first, the capture only spends time. `[C8 L357]`
40. Lecture 359: Rb1 Ba8 Rd6 Qxe7 Rb8 mate; Rb8 mate is the final blow. `[C8 L359]`
41. Lecture 365: Rc4+ Kd2 Rxc5 bxc5 f2 wins (black to play); Rc4+ is a check that creates a weakness and f2 is the final blow (promotion). `[C8 L365]`
42. Lecture 371: Rxa2 draws at least (black to play); Rxa2 is a capture that avoids loss: a capture can save the game, and a rook can save the game. Limit: a capture that saves the game only works if the threat is real; if the opponent can block or move the king, the capture loses its point. `[C8 L371]`
43. Lecture 379: Rxh2 Kxh2 Qh7+ Bh3 Ng4+ Kg1 Qxh3 wins (black to play); Rxh2 is a capture that liberates a file and Qxh3 is the final blow; a capture that liberates a file is very strong. Limit: it only works if the file really reaches the king; if the opponent can block or move the king, the capture only spends time. `[C8 L379]`

## Examples

### Example 1 · The queen walks around the king `[C8 L20]`

```text
  Position:  White: Ka2, Qa6, Rh1, Rb3, Nh4, pawns b2, b6, c2, d4, f2, g2, g3.
             Black: Kb8, Qd2, Re1, Rd8, Bd6, Bd7, pawns b5, d5, f7, g4, h6.
             White to move.
  Line:      1.Qa7+ Kc8 2.Qa8+ Bb8 3.Qa6#. The queen checks from a7, then
             from a8, and mates on a6, the square it started on.
  Idea:      The bishop must block on b8, and that block fills the square next
             to the king. The queen uses the block and mates. A defender that
             has to fill a square is a defender that loses it.
  Source:    Resource file, puzzle 935, Lasker-Marshall 1914. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 2 · The smothered mate `[C8 L20]`

```text
  Position:  White: Kg1, Qf3, Ra1, Rf1, Bg2, Nc3, Ne7, pawns a2, b3, c4, d5,
             g3, h2. Black: Kg7, Qb6, Ra8, Rf8, Nd3, Nf2, pawns a7, b7, d6,
             f7, g6, h7. Black to move.
  Line:      1...Nh3+ 2.Kh1 Qg1+ 3.Rxg1 Ndf2+ 4.Qxf2 Nxf2#. Two knights and
             the queen drive the king to h1, and the last knight mates on f2.
  Idea:      The king is smothered by its own rook on g1 and bishop on g2. The
             two knights share the work: one gives the check on f2, the other
             mates there. Count the king's own pieces as blockers.
  Source:    Resource file, puzzle 1537, Jovanovic-Popovic 2007. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 3 · The queen on f8 `[C8 L45]`

```text
  Position:  White: Kc1, Qf2, Rd6, Be6, pawns a2, b2, c2, e4, g5. Black: Kg7,
             Qb5, Rc6, Ne5, pawns a5, b7, e7, h5, h7. White to move.
  Line:      1.Qf8+ Kxf8 2.Rd8+ Kg7 3.Rg8#. The queen is given on f8, the king
             takes, and the rook checks on d8 and mates on g8.
  Idea:      The sacrifice pulls the king to f8 and the rook takes the rank. The
             king is left with no square, and the mate is a check that cannot be
             blocked.
  Source:    Resource file, puzzle 9110, Gruenfeld-Meeres 1985. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 4 · Two bishops on the edge `[C8 L45]`

```text
  Position:  White: Kh1, Rd6, Rg7, Bd3, Bd4, pawns a2, b2, h2. Black: Kc8,
             Qd2, Ra8, Rf8, pawns a7, d5, h5, h7. White to move.
  Line:      1.Ba6+ Kb8 2.Rb6+ axb6 3.Be5#. The bishop checks on a6, the king
             goes to b8, and the rook is given on b6.
  Idea:      The rook sacrifice removes the pawn on b6, and the other bishop
             mates on e5. Two bishops cover the king's squares, and the cage is
             complete.
  Source:    Resource file, puzzle 14022, Hodgson-McNab 1989. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 5 · The queen on g6 `[C8 L48]`

```text
  Position:  White: Kg1, Qf7, Bf4, pawns a2, b3, c4, e6, g2, h3. Black: Kh6,
             Qh5, Rd8, pawns a7, b6, c5, e3, g5, h7. White to move.
  Line:      1.Qf6+ Qg6 2.Bxg5+ Kh5 3.g4#. The queen checks on f6, the black
             queen blocks, and the bishop takes on g5 with check.
  Idea:      The pawn mate on g4 covers the last square, and every check keeps
             the king inside the cage. The check that lets the king out is not
             on the list.
  Source:    Resource file, puzzle 9071, Danielian-Calzetta 1993. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 6 · The rook on f6 `[C8 L48]`

```text
  Position:  White: Kh1, Qh5, Ra1, Rf5, Bd3, Nb6, pawns a5, b2, d5, e6, g2, h2.
             Black: Kg7, Qc7, Re8, Rh8, Bc8, Nh7, pawns a6, d4, d6, e7, f6,
             g5. White to move.
  Line:      1.Qf7+ Kh6 2.Rxf6+ Nxf6 3.Qg6#. The queen checks on f7, the king
             goes to h6, and the rook is given on f6.
  Idea:      The knight must take the rook, and the queen mates on g6 while the
             king is caged by its own pieces. The cage is finished before the
             last check.
  Source:    Resource file, puzzle 1397, Cheparinov-Macanga 2001. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 7 · The queen on f7 `[C8 L52]`

```text
  Position:  White: Kg1, Qd5, Ra1, Re4, Bc4, pawns a2, b2, f2, g2, h2. Black:
             Kg8, Qg5, Ra8, Rf8, Bc8, Nf5, pawns a7, b7, d6, f7, g7, h7.
             White to move.
  Line:      1.Qxf7+ Rxf7 2.Re8#. The queen is given on f7, the rook takes
             her, and the rook mates on e8.
  Idea:      The f8 rook leaves the back rank to take the queen, and the king
             loses the square it was using. The check that pulls the defender
             away is the one that wins.
  Source:    Resource file, puzzle 10555, Euwe-Van Mindeno 1927. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 8 · The rook takes on g7 `[C8 L52]`

```text
  Position:  White: Kf2, Rc7, Nh5, pawns a2, b2, d4, g3, h4. Black: Kg6, Re4,
             Nh6, pawns a7, d5, e6, g7. White to move.
  Line:      1.Rxg7+ Kxh5 2.Rg5#. The rook takes on g7 with check, the king
             takes the knight on h5, and the rook mates on g5.
  Idea:      The king is dragged to the edge and has no square, and the same
             rook mates. Every check keeps the king where it cannot escape.
  Source:    Resource file, puzzle 10538, Amura-Bulcourf 1996. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 9 · The rook check on g1 `[C8 L54]`

```text
  Position:  White: Kd2, Ra1, Rh1, Bh5, Nf5, pawns c2, d4, e5. Black: Kg5, Ra7,
             Rf8, Bc6, Na4, pawns b4, c4, d5. White to move.
  Line:      1.Rhg1+ Kxh5 2.Rg2 c3+ 3.Ke3 Rxf5 4.Rh1#. The rook checks on g1,
             the king takes on h5, and the rooks finish on h1.
  Idea:      Every check keeps the king on the edge, and the last one mates on
             the file it cannot leave. The lock is built with checks, not with
             a long plan.
  Source:    Resource file, puzzle 385, Tseshkovsky-Gukasian 2002. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 10 · The queen on e7 `[C8 L54]`

```text
  Position:  White: Kg1, Qe3, Bf4, Nf5, pawns c5, d4, f2, g2, h2. Black: Kf7,
             Qc6, Rh8, Be1, Ba6, pawns b5, d5, f6, g7, h7. White to move.
  Line:      1.Qe7+ Kg6 2.g4 Bxf2+ 3.Kxf2 Rg8 4.Nh4#. The queen checks on e7,
             the king goes to g6, and the pawn takes a square with g4.
  Idea:      The pawn move g4 takes the last square from the king, and the
             knight mates on h4. Black even gives a check, and the cage still
             holds.
  Source:    Resource file, puzzle 1349, Gormally-Gourlay 2005. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 11 · The rook on e6 `[C8 L66]`

```text
  Position:  White: Kc1, Qg6, Rd1, Re5, Ne4, pawns b3, c4, e3, f2, h2. Black:
             Ke7, Qa2, Ra8, Rf8, Be6, Nf6, pawns a7, b7, c6. White to move.
  Line:      1.Rxe6+ Kxe6 2.Nc5+ Ke7 3.Rd7+ Nxd7 4.Qe6+ Kd8 5.Qxd7#. The rook
             takes the bishop on e6 and gives itself, and the queen mates on d7.
  Idea:      The bishop on e6 was the block, and the rook takes it with check.
             Every answer is forced, and the queen mates on the file it opened.
  Source:    Resource file, puzzle 1212, a mate in five. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 12 · The knight on f6 `[C8 L66]`

```text
  Position:  White: Kh1, Qf7, Re1, Rf3, Bb1, Bc1, Nh4, Nd5, pawns a2, b3, c4,
             e4, g2, h2. Black: Kh8, Qb8, Rd8, Re8, Bc5, Bb7, Ne6, Nf8, pawns
             a6, b5, e5, f6, g7, h7. White to move.
  Line:      1.Nxf6 gxf6 2.Rg3 Ng5 3.Qxf6+ Kg8 4.Nf5 Rd7 5.Nh6#. The knight
             takes on f6, the pawn takes it, and the files open for the rooks.
  Idea:      The pawn move gxf6 opens the seventh rank and the g-file, and the
             last knight mates on h6 with no squares left. The pawn was the
             block.
  Source:    Resource file, puzzle 631, Voskanian-Roussel 2002. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 13 · The knight on f3 `[C8 L69]`

```text
  Position:  White: Kg1, Qc7, Rb1, Bf1, Nd1, pawns a5, b2, e2, f2, g3, h2.
             Black: Kg8, Qe1, Re8, Bg4, Ne5, pawns b7, c6, f6, g7, h7. Black
             to move.
  Line:      1...Nf3+ 2.exf3 Qxf1+ 3.Kxf1 Bh3+ 4.Kg1 Re1#. The knight checks
             on f3 and is taken, and the rook mates on e1.
  Idea:      The knight offer pulls the pawn off e2, and the rook uses the first
             rank. The lock is kept at every move.
  Source:    Resource file, puzzle 825, Torre-Timman 1982. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 14 · The rook on a2 `[C8 L69]`

```text
  Position:  White: Kb1, Rf1, Rf2, Nd2, pawns a2, b3, c2, e4, g5, h2. Black:
             Kg8, Rb5, Ra6, Bc3, pawns a7, b4, d6, e6, f7, g6. Black to move.
  Line:      1...Rxa2 2.Kc1 Ra1+ 3.Nb1 Rxb1+ 4.Kxb1 Ra5 5.Rxf7 Ra1#. The rook
             takes on a2, and the last rook mates on a1.
  Idea:      The rooks walk down the file, and the king is pulled to b1. The
             mate comes on the first rank, the square the king cannot leave.
  Source:    Resource file, puzzle 1264, Berglitz-Madl 1984. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 15 · The bishop on d6 `[C8 L73]`

```text
  Position:  White: Kg1, Qh7, Rb1, Re1, Bf4, Ng5, pawns a3, c3, d4, f2, g2.
             Black: Kf8, Qc4, Ra8, Rd8, Bf6, Bc8, pawns a7, b7, f5, f7, g6.
             White to move.
  Line:      1.Bd6+ Rxd6 2.Qh6+ Bg7 3.Nh7+ Kg8 4.Re8+ Bf8 5.Rxf8#. The bishop
             checks on d6 and is taken, and the mate comes on f8.
  Idea:      The bishop offer keeps the king on the back rank, and every check
             holds the lock. The mate on f8 is the last square.
  Source:    Resource file, puzzle 14379, Filip-Sliwa 1954. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 16 · The queen on a8 `[C8 L73]`

```text
  Position:  White: Kb1, Qc6, Rd1, Rf1, pawns a2, b2, c3, d6, g3, h2. Black:
             Ke8, Qe5, Rd7, Rf8, Bg7, pawns b5, e6, h7. White to move.
  Line:      1.Qa8+ Rd8 2.d7+ Ke7 3.Qa3+ b4 4.Qxb4+ Qd6 5.Qxd6#. The queen
             checks on a8, the rook blocks on d8, and the pawn checks on d7.
  Idea:      The checks keep the king in the middle, and the pawn move opens the
             diagonal for the queen. The lock is kept at every move.
  Source:    Resource file, puzzle 14011, Baklan-Belozerov 2006. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 17 · The rook on g3 `[C8 L74]`

```text
  Position:  White: Ke2, Qe7, Rf2, Rf3, pawns a4, c5, d4, e5, g2. Black: Kg7,
             Qc1, Rf7, Rh7, pawns a7, b7, d5, e6, f4. White to move.
  Line:      1.Rg3+ fxg3 2.Qxf7+ Kh6 3.Rf6+ Kg5 4.Rg6+ Kh5 5.Qxh7+ Qh6
             6.Qxh6#. The rook offers itself on g3, and the queen mates on h6.
  Idea:      The rook sacrifice pulls the pawn off f4 and locks the king on the
             edge, and the second rook keeps the checks coming. The mate takes
             the last square.
  Source:    Resource file, puzzle 632, Marotzke-Ruston 2001. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 18 · The rook on h2 `[C8 L74]`

```text
  Position:  White: Kh1, Qd1, Re1, Rf1, Bb1, Bd4, pawns a4, e5, f3, f4, h2.
             Black: Ke8, Qd8, Rf2, Rh8, Bh4, Nd7, pawns a6, d6, e6, f7, g7.
             Black to move.
  Line:      1...Rxh2+ 2.Kxh2 Bf2+ 3.Kg2 Rh2+ 4.Kxh2 Qh4+ 5.Kg2 Qg3+ 6.Kh1
             Qh3#. The rooks and the bishop give themselves, and the queen
             mates on h3.
  Idea:      Each sacrifice takes one square from the king, and the queen does
             the last check. The king is walked to h1 and has no move.
  Source:    Resource file, puzzle 684, Ghinda-Gogilea 1981. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 19 · The knight on g3 `[C8 L80]`

```text
  Position:  White: Kh1, Qc2, Ra1, Re2, Bb2, Bg2, Nf1, Nb3, pawns a3, c3, e5,
             g3, h2. Black: Kc8, Qc7, Rd8, Rh8, Bc5, Bb7, Nd3, Nh5, pawns a7,
             b6, e6, f7, g4. Black to move.
  Line:      1...Nxg3+ 2.Nxg3 Rxh2+ 3.Kxh2 Rh8+ 4.Nh5 Rxh5+ 5.Kg3 Bf2+
             6.Rxf2 Qxe5+ 7.Rf4 Qxf4#. The knight checks on g3, and the queen
             mates on f4.
  Idea:      Every sacrifice takes one square from the king, and the queen
             mates on the square the last rook leaves. The lock is built first.
  Source:    Resource file, puzzle 348, Skoberne-Hari 2002. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 20 · The knight on a6 `[C8 L80]`

```text
  Position:  White: Ka3, Rd7, Nb4, pawns b3, c2, c6, h3. Black: Kb8, Rf2, Rc8,
             pawns a7, c7, e3, f5, g6, h6. White to move.
  Line:      1.Na6+ Ka8 2.Nxc7+ Kb8 3.Na6+ Ka8 4.Rb7 Rxc2 5.Rb8+ Rxb8
             6.Nc7#. The knight checks twice on a6, and the mate comes on c7.
  Idea:      The knight keeps the king in the corner, and the rook sacrifice
             takes the last defender. The mate uses the knight the king cannot
             take.
  Source:    Resource file, puzzle 477, Janowski-NN 1900. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 21 · The rook on h2 `[C8 L95]`

```text
  Position:  White: Kh1, Qd1, Re1, Rf1, Bb1, Bd4, pawns a4, e5, f3, f4, h2.
             Black: Ke8, Qd8, Rf2, Rh8, Bh4, Nd7, pawns a6, d6, e6, f7, g7.
             Black to move.
  Line:      1...Rxh2+ 2.Kxh2 Bf2+ 3.Kg2 Rh2+ 4.Kxh2 Qh4+ 5.Kg2 Qg3+ 6.Kh1
             Qh3#. The rooks and the bishop give themselves, and the queen
             mates on h3.
  Idea:      The king is locked by its own pawns, and every sacrifice takes one
             square. The cage is never opened, so the mate is sure.
  Source:    Resource file, puzzle 684, Ghinda-Gogilea 1981; first used in L74.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 22 · The rook on a2 `[C8 L95]`

```text
  Position:  White: Kb1, Rf1, Rf2, Nd2, pawns a2, b3, c2, e4, g5, h2. Black:
             Kg8, Rb5, Ra6, Bc3, pawns a7, b4, d6, e6, f7, g6. Black to move.
  Line:      1...Rxa2 2.Kc1 Ra1+ 3.Nb1 Rxb1+ 4.Kxb1 Ra5 5.Rxf7 Ra1#. The rook
             takes on a2, and the last rook mates on a1.
  Idea:      The rooks walk down the file, and the king is pulled to b1. The
             mate comes on the first rank, the square the king cannot leave.
  Source:    Resource file, puzzle 1264, Berglitz-Madl 1984; first used in L69.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 23 · The knight on g6 `[C8 L96]`

```text
  Position:  White: Kg1, Qg5, Re1, Rc7, Nh4, Ne5, pawns f2, g2, h3. Black: Kh8,
             Qg8, Rf6, Ra8, Bg7, Bc8, pawns a5, h7. White to move.
  Line:      1.Nhg6+ hxg6 2.Qh4+ Qh7 3.Nxg6+ Kg8 4.Re8+ Rf8 5.Rxf8+ Bxf8
             6.Qxh7#. The knight checks on g6, and the queen mates on h7.
  Idea:      The knight check forces the pawn to move, and the queen uses the
             square the pawn left. The second knight comes back to the same
             square for the mate.
  Source:    Resource file, puzzle 1695, Ioseliani-Akhmilovskaya 1988; first
             used in L77. FEN and line checked with python-chess; mate
             confirmed.
```

### Example 24 · The queen on f7 `[C8 L96]`

```text
  Position:  White: Kg1, Qh5, Rc1, Re1, Bd3, Ne5, pawns a3, b2, d4, f2, g2, g3.
             Black: Kg8, Qd6, Rc8, Rd8, Bf6, Bb7, Nc7, pawns a7, b5, e6, g7,
             h6. White to move.
  Line:      1.Qf7+ Kh8 2.Ng6+ Kh7 3.Ne7+ Be4 4.Bxe4+ Kh8 5.Qg6 Bxe7
             6.Qh7#. The queen checks on f7, the knight moves the pawn, and the
             queen mates on h7.
  Idea:      The knight check on g6 takes the h7 square from the king, and the
             queen mates there. The pawn in front of h7 is the block.
  Source:    Resource file, puzzle 14040, Hodgson-Trevelman 1995; first used in
             L81. FEN and line checked with python-chess; mate confirmed.
```

### Example 25 · The pawn on g5 `[C8 L100]`

```text
  Position:  White: Ke3, Rc7, Bc2, Ne5, pawns a2, f4, g4, h2. Black: Kf6, Rc8,
             Bd5, Nd6, pawns a4, e6, g6, h6. White to move.
  Line:      1.g5+ hxg5 2.Ng4#. The pawn checks on g5, the h-pawn takes it, and
             the knight mates on g4.
  Idea:      The pawn check takes a square, and the knight mates on the square
             the pawn opened. The piece that gives the check need not be the
             piece that mates.
  Source:    Resource file, puzzle 10587, Karpov-Bidjukova 1997; first used in
             L55. FEN and line checked with python-chess; mate confirmed.
```

### Example 26 · The queen on e7 `[C8 L100]`

```text
  Position:  White: Kg1, Qe3, Bf4, Nf5, pawns c5, d4, f2, g2, h2. Black: Kf7,
             Qc6, Rh8, Be1, Ba6, pawns b5, d5, f6, g7, h7. White to move.
  Line:      1.Qe7+ Kg6 2.g4 Bxf2+ 3.Kxf2 Rg8 4.Nh4#. The queen checks on e7,
             the pawn takes a square, and the knight mates on h4.
  Idea:      The king is kept in the cage while the pawn move takes the last
             square. Black even gives a check, and the lock still holds.
  Source:    Resource file, puzzle 1349, Gormally-Gourlay 2005; first used in
             L54. FEN and line checked with python-chess; mate confirmed.
```

### Example 27 · The bishop on c5 `[C8 L107]`

```text
  Position:  White: Ke1, Qe6, Rd1, Rh1, Bd4, Nc3, Ng5, pawns a2, b2, c2, e4,
             g2, h2. Black: Kd8, Qc7, Ra8, Rf8, Bg7, Bc8, Nd7, Ne8, pawns a7,
             b7, c6, g6, h7. White to move.
  Line:      1.Bc5 Qa5 2.Qe7+ Kc7 3.Qd6+ Nxd6 4.Ne6+ Kb8 5.Bxd6+ Qc7
             6.Bxc7#. The bishop goes to c5, and the last capture mates on c7.
  Idea:      The quiet bishop move takes the queen's squares and makes the
             threat, and the mate comes on c7 after two checks.
  Source:    Resource file, puzzle 6695, Barczay-Spiridonov 1980; first used in
             L76. FEN and line checked with python-chess; mate confirmed.
```

### Example 28 · The rook on f1 `[C8 L107]`

```text
  Position:  White: Kh1, Qh4, Rc1, Bh5, Ng6, pawns a2, c5, d6, g2, h2. Black:
             Kd8, Qb2, Ra8, Bf6, Bc8, Na6, pawns a7, b7, d7, e4, e6. White to
             move.
  Line:      1.Rf1 Nc7 2.Rxf6 Qc1+ 3.Rf1+ Qg5 4.Qxg5+ Ke8 5.Qe7#. The rook
             goes to f1, the knight moves, and the queen mates on e7.
  Idea:      The quiet rook move takes the f-file and threatens the bishop, and
             the queen mates on e7. A quiet move that keeps the initiative.
  Source:    Resource file, puzzle 14155, Gormally-Zeidler 1999; first used in
             L82. FEN and line checked with python-chess; mate confirmed.
```

- Example 1 - The Rook On F7 `[C8 L112]` is the same position and line as U049 Example 9 ([U049](../part-04/U049-undermining.md)).
### Example 29 · The queen on b3 `[C8 L112]`

```text
  Position:  White: Kh2, Qg3, Re7, Nh6, pawns f2, g2, h3. Black: Kh8, Qa4, Re8,
             Nh5, pawns a5, b4, g7, h7. White to move.
  Line:      1.Qb3 Qxb3 2.Rxe8+ Qg8 3.Rxg8#. The queen offers herself on b3,
             the queen takes, and the rook mates on g8.
  Idea:      The queen offer cuts the defender off the eighth rank, and the rook
             takes the line. The blocked defender cannot help.
  Source:    Resource file, puzzle 1432, Nunn-Miroslaw 1987; first used in L62.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 30 · The queen on b3 `[C8 L144]`

```text
  Position:  White: Kh2, Qg3, Re7, Nh6, pawns f2, g2, h3. Black: Kh8, Qa4, Re8,
             Nh5, pawns a5, b4, g7, h7. White to move.
  Line:      1.Qb3 Qxb3 2.Rxe8+ Qg8 3.Rxg8#. The queen offers herself on b3,
             the queen takes, and the rook mates on g8.
  Idea:      The queen offer forces one reply and takes the defender away, and
             the rook mates on the back rank.
  Source:    Resource file, puzzle 1432, Nunn-Miroslaw 1987; first used in L62.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 31 · The queen on c6 `[C8 L144]`

```text
  Position:  White: Ke2, Qh6, pawns a6, c4, d3, e4. Black: Ka7, Qe7, pawns b6,
             c7, e5, h4. White to move.
  Line:      1.Qc6 Kxa6 2.Qa8#. The queen goes to c6, the king takes the pawn
             on a6, and the queen mates on a8.
  Idea:      The quiet move cages the king in the corner, and the mate comes on
             a8. The cage is the whole plan.
  Source:    Resource file, puzzle 10559, Svidler-Ivanchuk 2008; first used in
             L56. FEN and line checked with python-chess; mate confirmed.
```

### Example 32 · The bishop on c5 `[C8 L152]`

```text
  Position:  White: Ke1, Qe6, Rd1, Rh1, Bd4, Nc3, Ng5, pawns a2, b2, c2, e4,
             g2, h2. Black: Kd8, Qc7, Ra8, Rf8, Bg7, Bc8, Nd7, Ne8, pawns a7,
             b7, c6, g6, h7. White to move.
  Line:      1.Bc5 Qa5 2.Qe7+ Kc7 3.Qd6+ Nxd6 4.Ne6+ Kb8 5.Bxd6+ Qc7
             6.Bxc7#. The bishop goes to c5, and the last capture mates on c7.
  Idea:      The bishop blocks the queen's squares before the checks arrive, and
             the mate comes on c7. The block is the point.
  Source:    Resource file, puzzle 6695, Barczay-Spiridonov 1980; first used in
             L76. FEN and line checked with python-chess; mate confirmed.
```

### Example 33 · The bishop on d6 `[C8 L152]`

```text
  Position:  White: Kg1, Qh7, Rb1, Re1, Bf4, Ng5, pawns a3, c3, d4, f2, g2.
             Black: Kf8, Qc4, Ra8, Rd8, Bf6, Bc8, pawns a7, b7, f5, f7, g6.
             White to move.
  Line:      1.Bd6+ Rxd6 2.Qh6+ Bg7 3.Nh7+ Kg8 4.Re8+ Bf8 5.Rxf8#. The bishop
             checks on d6 and is taken, and the rook mates on f8.
  Idea:      The bishop blocks the eighth rank and gives itself, and the rook
             mates on the square it opened.
  Source:    Resource file, puzzle 14379, Filip-Sliwa 1954; first used in L73.
             FEN and line checked with python-chess; mate confirmed.
```

- Example 1 - The Rook On H7 `[C8 L153]` is the same position and line as U052 Example 17 ([U052](../part-04/U052-promotion-tactics.md)).
### Example 34 · The rook on f7 `[C8 L153]`

```text
  Position:  White: Kh1, Qe5, Rf1, Rg4, pawns d4, g2. Black: Kh7, Qe7, Ra5,
             Bd5, pawns a7, b6, e6, g6. White to move.
  Line:      1.Rf7+ Qxf7 2.Rh4+ Kg8 3.Qh8#. The rook checks on f7, the queen
             takes it, and the second rook checks on h4.
  Idea:      The check creates a new one on h4, and the queen mates on h8. The
             new check is the point.
  Source:    Resource file, puzzle 9006, Akobian-Lugo 2005; first used in L51.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 35 · The rook on g7 `[C8 L154]`

```text
  Position:  White: Kf2, Rc7, Nh5, pawns a2, b2, d4, g3, h4. Black: Kg6, Re4,
             Nh6, pawns a7, d5, e6, g7. White to move.
  Line:      1.Rxg7+ Kxh5 2.Rg5#. The rook takes on g7 with check, the king
             takes the knight on h5, and the rook mates on g5.
  Idea:      The king is caged by its own pawns and the edge, and one check
             mates. The square the king takes is the last one it has.
  Source:    Resource file, puzzle 10538, Amura-Bulcourf 1996; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 36 · The queen on e7 `[C8 L154]`

```text
  Position:  White: Kg1, Qe3, Bf4, Nf5, pawns c5, d4, f2, g2, h2. Black: Kf7,
             Qc6, Rh8, Be1, Ba6, pawns b5, d5, f6, g7, h7. White to move.
  Line:      1.Qe7+ Kg6 2.g4 Bxf2+ 3.Kxf2 Rg8 4.Nh4#. The queen checks on e7,
             the pawn takes a square, and the knight mates on h4.
  Idea:      The pawn move takes the last square and the knight mates, because
             the king has no escape. The cage decides the game.
  Source:    Resource file, puzzle 1349, Gormally-Gourlay 2005; first used in
             L54. FEN and line checked with python-chess; mate confirmed.
```

### Example 37 · The queen on b4 `[C8 L157]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check comes first and the mate comes last. The black king has
             no safe square on the way.
  Source:    Resource file, puzzle 9006, Kasparov-Topalov 1999; first used in
             L51. FEN and line checked with python-chess; mate confirmed.
```

### Example 38 · The rook on h7 `[C8 L157]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The black king is dragged out of the cage, and every check comes
             before the enemy can act. The pawn mates.
  Source:    Resource file, puzzle 6695, Neiman-Miles 1975; first used in L76.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 39 · The rook on h7 `[C8 L164]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      White uses the cheap pieces on the weak squares and gives the
             expensive ones away. The last check is the pawn.
  Source:    Resource file, puzzle 1432, Caruana-Wojtaszek 2014; first used in
             L62. FEN and line checked with python-chess; mate confirmed.
```

### Example 40 · The queen on b4 `[C8 L164]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check on b4 forces the pawn block, and the pawn capture on c6
             makes the last weak square. The mate is on h4.
  Source:    Resource file, puzzle 9006, Kasparov-Topalov 1999; first used in
             L51. FEN and line checked with python-chess; mate confirmed.
```

### Example 41 · The rook on g3 `[C8 L165]`

```text
  Position:  White: Ke2, Qe7, Rf2, Rf3, pawns a4, c5, d4, e5, g2. Black: Kg7,
             Qc1, Rf7, Rh7, pawns a7, b7, d5, e6, f4. White to move.
  Line:      1.Rg3+ fxg3 2.Qxf7+ Kh6 3.Rf6+ Kg5 4.Rg6+ Kh5 5.Qxh7+ Qh6
             6.Qxh6#. The rook offers itself on g3, and the queen mates on h6.
  Idea:      The rook sacrifice pulls the pawn off f4 and locks the king on the
             edge, and the mate takes the last square.
  Source:    Resource file, puzzle 632, Marotzke-Ruston 2001; first used in
             L74. FEN and line checked with python-chess; mate confirmed.
```

### Example 42 · The rook on g2 `[C8 L165]`

```text
  Position:  White: Kg1, Qd6, Rd1, Bg3, Nf1, pawns b5, c4, f3, g2, h2. Black:
             Kg8, Qh5, Ra2, Bb7, Ne6, pawns b6, f7, g7, h7. Black to move.
  Line:      1...Rxg2+ 2.Kxg2 Qxf3+ 3.Kh3 Qh5+ 4.Bh4 Ng5+ 5.Kg3 Qf3#. The rook
             takes on g2 and is taken, and the queen mates on f3.
  Idea:      The rook offer pulls the king out of the corner and locks it on the
             h-file, and the queen mates on f3.
  Source:    Resource file, puzzle 617, Dearing-Kunte 1999; first used in L72.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 43 · The bishop on d6 `[C8 L174]`

```text
  Position:  White: Kg1, Qh7, Rb1, Re1, Bf4, Ng5, pawns a3, c3, d4, f2, g2.
             Black: Kf8, Qc4, Ra8, Rd8, Bf6, Bc8, pawns a7, b7, f5, f7, g6.
             White to move.
  Line:      1.Bd6+ Rxd6 2.Qh6+ Bg7 3.Nh7+ Kg8 4.Re8+ Bf8 5.Rxf8#. The bishop
             checks on d6 and is taken, and the mate comes on f8.
  Idea:      The knight takes the back square and the checks never stop. The
             mate is on f8, the last square of the cage.
  Source:    Resource file, puzzle 14379, Filip-Sliwa 1954; first used in L73.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 44 · The rook on f1 `[C8 L174]`

```text
  Position:  White: Kh1, Qh4, Rc1, Bh5, Ng6, pawns a2, c5, d6, g2, h2. Black:
             Kd8, Qb2, Ra8, Bf6, Bc8, Na6, pawns a7, b7, d7, e4, e6. White to
             move.
  Line:      1.Rf1 Nc7 2.Rxf6 Qc1+ 3.Rf1+ Qg5 4.Qxg5+ Ke8 5.Qe7#. The rook
             goes to f1, the knight moves, and the queen mates on e7.
  Idea:      The queen waits near the king and mates on e7 after the checks are
             answered. The cage is built with the rook first.
  Source:    Resource file, puzzle 14155, Gormally-Zeidler 1999; first used in
             L82. FEN and line checked with python-chess; mate confirmed.
```

### Example 45 · The queen on b4 `[C8 L180]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The checks lock the black king on the squares it has, and the mate
             comes on h4. The lock is made by the checks.
  Source:    Resource file, puzzle 10555, Short-Spassky 1993; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 46 · The queen on f7 `[C8 L180]`

```text
  Position:  White: Kg1, Qh5, Rc1, Re1, Bd3, Ne5, pawns a3, b2, d4, f2, g2, g3.
             Black: Kg8, Qd6, Rc8, Rd8, Bf6, Bb7, Nc7, pawns a7, b5, e6, g7,
             h6. White to move.
  Line:      1.Qf7+ Kh8 2.Ng6+ Kh7 3.Ne7+ Be4 4.Bxe4+ Kh8 5.Qg6 Bxe7
             6.Qh7#. The queen checks on f7, the knight comes in, and the queen
             mates on h7.
  Idea:      The knight on e5 joins the attack and locks the king, and the mate
             comes on h7. Each check tightens the cage.
  Source:    Resource file, puzzle 14040, Hodgson-Trevelman 1995; first used in
             L81. FEN and line checked with python-chess; mate confirmed.
```

- Example 1 - The Queen On H2 `[C8 L187]` is the same position and line as U024 Example 29 ([U024](../part-03/U024-safety-check.md)).
- Example 2 - The Rook Takes On G7 `[C8 L187]` is the same position and line as U031 Example 46 ([U031](../part-04/U031-pin-exploit.md)).
### Example 47 · The rook takes on f1 `[C8 L200]`

```text
  Position:  White: Kh2, Rf1, Qd8, Bh3, pawns d3, f2, g3. Black: Kg7, Rb1,
             Rb2, Qg4, pawns d4, f7, g6, h5. Black to move.
  Line:      1...Rxf1 2.Bxg4 Rbxf2+ 3.Kh3 Rh1#. If 2.Kg2, then 2...Qe4+
             3.Kh2 Qh1#. The rook takes the rook and offers the queen.
  Idea:      The capture on f1 takes the white rook and keeps the white king
             in the corner. Both answers lose to checks on the second rank,
             and the mate comes on h1.
  Source:    Transcript position, board image sent 10.12.2026. FEN and both
             lines checked with python-chess; mate confirmed.
```

- Example 2 - The Queen Check On A8 `[C8 L200]` is the same position and line as U031 Example 48 ([U031](../part-04/U031-pin-exploit.md)).
- Example 1 - The Rook Goes To F1 `[C8 L214]` is the same position and line as U023 Example 31 ([U023](../part-03/U023-loose-pieces.md)).
- Example 2 - The Bishop On D6 `[C8 L214]` is the same position and line as U023 Example 30 ([U023](../part-03/U023-loose-pieces.md)).
### Example 48 · The bishop check on h7 `[C8 L219]`

```text
  Position:  White: Kb1, Qc2, Rh1, Rg2, Bf5, pawns a2, b2, d4, e3, f2, g7.
             Black: Kg8, Qe7, Ra8, Rb8, Nf8, Nc4, pawns a4, c3, c6, d5, h5.
             White to move.
  Line:      1.Bh7+ Nxh7 2.Qxh7+ Kxh7 3.Rg6. Also 1...Kf7 2.g8=Q+. The bishop
             checks on h7, the knight takes it, and the queen takes on h7.
  Idea:      The bishop check forces the knight to take, and that knight then
             blocks its own king. The queen sacrifice pulls the king to h7, and
             the rook on the g-file takes the open file and the escape squares.
             If the king runs to f7, the pawn promotes with check and white has
             two queens.
  Source:    Transcript position, board image sent 10.12.2026. FEN and both
             lines checked with python-chess.
```

- Example 2 - The Queen On B3 `[C8 L219]` is the same position and line as U031 Example 49 ([U031](../part-04/U031-pin-exploit.md)).
- Example 1 - The Queen On H2 `[C8 L220]` is the same position and line as U024 Example 29 ([U024](../part-03/U024-safety-check.md)).
- Example 2 - The Rook Takes On G7 `[C8 L220]` is the same position and line as U024 Example 30 ([U024](../part-03/U024-safety-check.md)).
### Example 49 · The rook on h5 `[C8 L246]`

```text
  Position:  White: Kh1, Qf6, Rd5, Rg1, pawns a3, f3, h2. Black: Kh7, Qc3, Rc8, Rf8, pawns a6, b7,
             f7, g6. White to move.
  Line:      1.Rh5+ gxh5 2.Rg7+ Kh8 3.Qh6#. The rook checks on h5 and the pawn takes it. That pawn
             move opens the g-file, the rook checks on g7, and the queen mates on h6.
  Idea:      Six checks were on the board and most of them gave the king a square. Only the rook
             check on h5 kept the king in the cage, and the pawn that took the rook opened the file
             that the second rook used. Count the enemy replies, not the checks.
  Source:    Resource file, puzzle id 708 given by the user. The bank keeps the FEN and the hint for
             that line one record back, at puzzle 707, game Minasian-Kosashvili, Elista Olympiad
             1998. FEN and line checked with python-chess; mate confirmed.
```

- Example 2 - The Rook On G1 `[C8 L246]` is the same position and line as U127 Example 29 ([U127](U127-liberation.md)).
### Example 50 · The queen check on h1 `[C8 L274]`

```text
  Position:  White: Kg1, Qd6, Rs a1, c1, Bs c5, d3, Nb5, pawns a2, b3, d5,
             e4, g2. Black: Kg8, Qh4, Rs a8, f8, Bs f6, g4, Ng3, pawns a5,
             b7, e5, f4, h7. Black to move.
  Line:      1...Qh1+ 2.Kf2 Nxe4+ 3.Bxe4 Bh4+ 4.g3 Bxg3#. Black checks on
             h1, white goes to f2, black's knight takes on e4 with check,
             white recaptures, black checks on h4, white plays g3, and bishop
             takes g3 mates.
  Idea:      Qh1+ caged the king on f2. Nxe4+ kept the cage and liberated
             the diagonal. Bh4+ forced g3, and Bxg3 mated. Do not waste the
             cage.
  Source:    Resource file, puzzle 1355, ch w Predeal 2006. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L274]` is the same position and line as U031 Example 55 ([U031](../part-04/U031-pin-exploit.md)).
### Example 51 · the knight checks on f6 `[C8 L325]`

```text
  Position:  White: Ke1, Rs a1, h1, Bs c4, g5, Ns d5, e5, pawns a2, b2, c2,
             d3, e4, f2, g2, h2. Black: Ke8, Qd8, Rs a8, h8, Bs d1, f8, Ns d4,
             e7, pawns a7, b7, c5, d6, f7, g7, h7. White to move.
  Line:      1.Nf6+ gxf6 2.Bxf7#.
  Idea:      Nf6+ created a weakness of the last move. gxf6 Bxf7# mated. The
             king was in a cage.
  Source:    Resource file, puzzle 10544, Buckle vs Amateur. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L325]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 52 · the rook takes on g7 `[C8 L329]`

```text
  Position:  White: Kb2, Qa8, Rg2, Ns f4, h5, pawns d4, e3. Black: Kh7, Qf1,
             Rs c7, f7, pawns b3, c6, e4, g7, h6. White to move.
  Line:      1.Rxg7+ Rxg7 2.Nf6#.
  Idea:      Rxg7+ created a weakness of the last move (g8). Rxg7 Nf6# mated.
             The king was in a cage.
  Source:    Resource file, puzzle 10553, Petrosian vs Tomic. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L329]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 53 · the pawn checks on f5 `[C8 L336]`

```text
  Position:  White: Kg4, Rb7, Bc5, pawns b4, f4. Black: Kg6, Ra3, Nd8, pawns
             a6. White to move.
  Line:      1.f5+ Kf6 2.Bd4#.
  Idea:      f5+ preserved the cage. Kf6 Bd4# mated. Kh6 lost to Bf8#. The
             king had no escape.
  Source:    Resource file, puzzle 10564, Ivanchuk vs Ivanovic. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L336]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 54 · the rook takes on g6 `[C8 L338]`

```text
  Position:  White: Kg1, Qh6, Rs d1, g3, Bf5, pawns a2, b2, e5, f2, g2, h5.
             Black: Kg8, Qh4, Rs d4, d8, Ba6, Ng6, pawns a7, b6, c4, c7, e6,
             f7. White to move.
  Line:      1.Rxg6+ fxg6 2.Bxe6#.
  Idea:      Rxg6+ created a weakness of the last move (g6). fxg6 Bxe6# mated.
             The king was in a cage.
  Source:    Resource file, puzzle 10572, Bisguier vs Kudrin. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L338]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 55 · the bishop takes on f4 `[C8 L340]`

```text
  Position:  White: Kc1, Rd1, Bs c4, e3, Ng5, pawns b2, c3, f3, h2. Black:
             Kh8, Ra8, Bf4, Ns a6, h5, pawns a7, b7, g6, h7. White to move.
  Line:      1.Bxf4 Nxf4 2.Rd7.
  Idea:      Bxf4 removed the defender of d7. Nxf4 Rd7 mated. The king was in
             a cage.
  Source:    Resource file, puzzle 14026, Hodgson vs Plaskett. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L340]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 56 · the bishop checks on g6 `[C8 L342]`

```text
  Position:  White: Kc1, Qh7, Rs d1, e1, Bd3, Nh5, pawns a2, c2, c3, f2, g2.
             Black: Kf8, Qc5, Rs a8, e8, Bc6, Nd7, pawns a6, b7, e6, f7, g5.
             White to move.
  Line:      1.Bg6 Ne5 2.Rxe5.
  Idea:      Bg6 threatened mate in one. Ne5 Rxe5 won material. The king was
             in a cage.
  Source:    Resource file, puzzle 14053, Adams vs Fernandez. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L342]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 57 · the rook moves to b1 `[C8 L347]`

```text
  Position:  White: Kg1, Qe2, Rs a1, f1, Ba3, Ns d1, f4, pawns a4, c4, d4, g2,
             h4. Black: Kf7, Qd7, Rs a8, h8, Bg7, Ns b6, e8, pawns a5, c6, d5,
             f5, f6, h5. White to move.
  Line:      1.Rb1 Nxc4 2.Rb7 Qxb7 3.Qe6+.
  Idea:      Rb1 was a major threat. Nxc4 Rb7 Qxb7 Qe6+ mated. The king was in
             a cage.
  Source:    Resource file, puzzle 14033, Hodgson vs Koshy. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L347]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 58 · the pawn moves to e6 `[C8 L355]`

```text
  Position:  White: Kg1, Rs a1, f1, Bs b3, e3, Nd3, pawns a4, b2, c2, e5, g2,
             h2. Black: Kg8, Rs d8, f8, Bb7, Ns d7, e4, pawns a5, b4, c7, f7,
             g7, h7. White to move.
  Line:      1.e6 fxe6 2.Bxe6+ Kh8 3.Bxd7.
  Idea:      e6 created a weakness. fxe6 Bxe6+ Kh8 Bxd7 won material. The king
             was in a cage.
  Source:    Resource file, puzzle 14191, Hebden vs Boudre. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L355]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 59 · the rook takes on f7 `[C8 L357]`

```text
  Position:  White: Kh1, Qe5, Rs d1, f1, Bb3, pawns a2, b2, c3, g2, h2. Black:
             Ke7, Qd6, Rs a8, h8, Bc5, pawns a6, b5, d5, e6, f7. White to
             move.
  Line:      1.Rxf7+ Kxf7 2.Rf1+ Ke7 3.Qg7+ Ke8 4.Qxh8+.
  Idea:      Rxf7+ created a weakness of the last move (f7). Kxf7 Rf1+ Ke7
             Qg7+ Ke8 Qxh8+ won material. The king was in a cage.
  Source:    Resource file, puzzle 14283, Nunn vs Seirawan. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L357]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 60 · the rook moves to b1 `[C8 L359]`

```text
  Position:  White: Kg1, Qa7, Rs e1, e6, Be7, pawns a3, c3, d3, f5, g2, h2.
             Black: Kc8, Qf7, Rs e8, h7, Bb7, Nc7, pawns d5, f6, g5, h5. White
             to move.
  Line:      1.Rb1 Ba8 2.Rd6 Qxe7 3.Rb8#.
  Idea:      Rb1 was a major threat. Ba8 Rd6 Qxe7 Rb8# mated. The king was in
             a cage.
  Source:    Resource file, puzzle 14294, Nunn vs Nikolic. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L359]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 61 · the rook checks on c4 `[C8 L365]`

```text
  Position:  White: Kc3, Rg7, Bc5, pawns a5, b4, h2. Black: Kf5, Re4, Bb5,
             pawns a6, b7, f3, f6, h5. Black to move.
  Line:      1...Rc4+ 2.Kd2 Rxc5 3.bxc5 f2.
  Idea:      Rc4+ created a weakness. Kd2 Rxc5 bxc5 f2 promoted. The king was
             in a cage.
  Source:    Resource file, puzzle 52, Simple combination (10). FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L365]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 62 · the rook takes on a2 `[C8 L371]`

```text
  Position:  White: Kg1, Qa8, Rs b1, b8, pawns a2, e4, g2, g6, h2. Black: Kh8,
             Qf8, Rs c2, e8, pawns c7, d6, f6, g7, h6. Black to move.
  Line:      1...Rxa2.
  Idea:      Rxa2 avoided loss. The king was in a cage.
  Source:    Resource file, puzzle 98, Never resign a drawn position (1). FEN
             and line checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L371]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 63 · the rook takes on h2 `[C8 L379]`

```text
  Position:  White: Kg1, Qe1, Rs a1, b6, Bf1, Nc5, pawns a4, d4, e3, g3, h2.
             Black: Kg7, Qf5, Rs a7, h6, Bf3, Nf6, pawns d5, e4, f7, g5. Black
             to move.
  Line:      1...Rxh2 2.Kxh2 Qh7+ 3.Bh3 Ng4+ 4.Kg1 Qxh3.
  Idea:      Rxh2 liberated a file. Kxh2 Qh7+ Bh3 Ng4+ Kg1 Qxh3 won. The king
             was in a cage.
  Source:    Resource file, puzzle 137, Martinsen v Pluemer. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L379]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).

## Where each part comes from

- `[C8 L20]` Transcript: the lecture on locking or caging the king, sent 10.12.2026. Its example (h4 over-locks g5, then rook f4 and rook g5 mate) is described with spoken moves and no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 935 and 1537). Each FEN and each line was run through python-chess.
- `[C8 L45]` Transcript: the lecture on the rook sacrifice on g6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 9110 and 14022). Each FEN and each line was run through python-chess.
- `[C8 L48]` Transcript: the lecture on choosing between many checks, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 9071 and 1397). Each FEN and each line was run through python-chess.
- `[C8 L52]` Transcript: the lecture on the checks on g8 and h7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10555 and 10538). Each FEN and each line was run through python-chess.
- `[C8 L54]` Transcript: the lecture on the checks on g7 and g6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 385 and 1349). Each FEN and each line was run through python-chess.
- `[C8 L66]` Transcript: the lecture on the check on f7 and the capture on a7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1212 and 631). Each FEN and each line was run through python-chess.
- `[C8 L69]` Transcript: the lecture on the checks on f7 and f8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 825 and 1264). Each FEN and each line was run through python-chess.
- `[C8 L73]` Transcript: the lecture on the checks on h2, f2 and g1, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 14379 and 14011). Each FEN and each line was run through python-chess.
- `[C8 L74]` Transcript: the lecture on the checks on f7, g8 and the capture on h7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 632 and 684). Each FEN and each line was run through python-chess.
- `[C8 L80]` Transcript: the lecture on black's checks on d1, d3 and d2, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 348 and 477). Each FEN and each line was run through python-chess.
- `[C8 L95]` Transcript: the lecture on the capture that opens the diagonal, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 684, first used in L74. Example 2 repeats puzzle 1264, first used in L69.
- `[C8 L96]` Transcript: the lecture on the perpetual check and the knight check on g6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1695, first used in L77. Example 2 repeats puzzle 14040, first used in L81.
- `[C8 L100]` Transcript: the lecture on the checks on d7, h7 and h6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 10587, first used in L55. Example 2 repeats puzzle 1349, first used in L54.
- `[C8 L107]` Transcript: the lecture with many checks and the quiet rook move to c7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 6695, first used in L76. Example 2 repeats puzzle 14155, first used in L82.
- `[C8 L112]` Transcript: the lecture on the rook check on d2, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9006, first used in L51. Example 2 repeats puzzle 1432, first used in L62.
- `[C8 L144]` Transcript: the lecture on the queen checks on f6, h4 and f8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1432, first used in L62. Example 2 repeats puzzle 10559, first used in L56.
- `[C8 L152]` Transcript: the lecture on the threat of a mate in one and the rook move that blocks g3, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 6695, first used in L76. Example 2 repeats puzzle 14379, first used in L73.
- `[C8 L153]` Transcript: the lecture on the rook capture on h7 and the queen check on h5, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1741, first used in L76. Example 2 repeats puzzle 9006, first used in L51.
- `[C8 L154]` Transcript: the lecture on the checks on f8 and the capture on g7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 10538, first used in L52. Example 2 repeats puzzle 1349, first used in L54.
- `[C8 L157]` Transcript: the lecture on the careless knight move and the knight on g4, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9006, first used in L51. Example 2 repeats puzzle 6695, first used in L76.
- `[C8 L164]` Transcript: the lecture on the rook capture on e7 and the rook check on c8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1432, first used in L62. Example 2 repeats puzzle 9006, first used in L51.
- `[C8 L165]` Transcript: the lecture on the checks on h2, f1 and g3, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 632, first used in L74. Example 2 repeats puzzle 617, first used in L72.
- `[C8 L174]` Transcript: the lecture on the queen check on h5, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14379, first used in L73. Example 2 repeats puzzle 14155, first used in L82.
- `[C8 L180]` Transcript: the lecture on the knight move to e7 and the queen capture on g4, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 10555, first used in L52. Example 2 repeats puzzle 14040, first used in L81.
- `[C8 L187]` Transcript: the lecture on the queen check on h7 and the rook capture on g8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1389, first used in L56. Example 2 repeats puzzle 10538, first used in L52.
- `[C8 L200]` Transcript: the lecture on the rook capture on f1 and the rook check on f2, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 14011, first used in L73.
- `[C8 L214]` Transcript: the lecture on the checks on f1, g2, h2, h5 and g4, sent 10.12.2026. The board image sent with it does not fit the spoken line, so no example is taken from it: see CONTRARY. Example 1 repeats puzzle 14155, first used in L82. Example 2 repeats puzzle 14379, first used in L73.
- `[C8 L219]` Transcript: the lecture on the bishop check on h7, the queen capture on h7 and the pawn promotion on g8, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 1432, first used in L62.
- `[C8 L220]` Transcript: the lecture on the rook check on f1, the queen check on f2 and the pawn on h3, sent 10.12.2026. The board image sent with it could not be matched to the spoken line, so no example is taken from it: see CONTRARY. Example 1 repeats puzzle 1389, first used in L56. Example 2 repeats puzzle 10538, first used in L52.
- `[C8 L246]` Transcript: the lecture on the many checks, the caged king and the rook check on h5, sent 10.12.2026. The user gave puzzle id 708, and Example 1 is that puzzle.
- `[C8 L274]` Transcript: the lecture on queen h2, queen h1 and knight e2 checks, and on the cage, sent 10.12.2026. The user gave puzzle id 1355, and Example 1 is that puzzle.
- `[C8 L325]` Transcript: the lecture on knight f6, bishop f7 and the cage, sent 10.12.2026. The user gave puzzle id 10544, and Example 1 is that puzzle.
- `[C8 L329]` Transcript: the lecture on rook takes g7, knight f6 and the cage, sent 10.12.2026. The user gave puzzle id 10553, and Example 1 is that puzzle.
- `[C8 L336]` Transcript: the lecture on pawn f5, bishop d4 and the cage, sent 10.12.2026. The user gave puzzle id 10564, and Example 1 is that puzzle.
- `[C8 L338]` Transcript: the lecture on rook takes g6, bishop e6 and the cage, sent 10.12.2026. The user gave puzzle id 10572, and Example 1 is that puzzle.
- `[C8 L340]` Transcript: the lecture on bishop takes f4, rook d7 and the cage, sent 10.12.2026. The user gave puzzle id 14026, and Example 1 is that puzzle.
- `[C8 L342]` Transcript: the lecture on bishop g6, knight e5 and the cage, sent 10.12.2026. The user gave puzzle id 14053, and Example 1 is that puzzle.
- `[C8 L347]` Transcript: the lecture on rook b1, major threat and the cage, sent 10.12.2026. The user gave puzzle id 14033, and Example 1 is that puzzle.
- `[C8 L355]` Transcript: the lecture on pawn e6, bishop e6 and the cage, sent 10.12.2026. The user gave puzzle id 14191, and Example 1 is that puzzle.
- `[C8 L357]` Transcript: the lecture on rook takes f7, rook f1 and the cage, sent 10.12.2026. The user gave puzzle id 14283, and Example 1 is that puzzle.
- `[C8 L359]` Transcript: the lecture on rook b1, rook d6 and the cage, sent 10.12.2026. The user gave puzzle id 14294, and Example 1 is that puzzle.
- `[C8 L365]` Transcript: the lecture on rook c4, queen promotes and the cage, sent 10.12.2026. The user gave puzzle id 52, and Example 1 is that puzzle.
- `[C8 L371]` Transcript: the lecture on rook takes a2, draws and the cage, sent 10.12.2026. The user gave puzzle id 98, and Example 1 is that puzzle.
- `[C8 L379]` Transcript: the lecture on rook takes h2, queen h7 and the cage, sent 10.12.2026. The user gave puzzle id 137, and Example 1 is that puzzle.

