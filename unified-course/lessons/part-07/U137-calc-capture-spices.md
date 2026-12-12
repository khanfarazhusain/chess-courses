# U137 · Captures that make weaknesses and open lines, and drill bank B: positions opened by a capture

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U027](../part-04/U027-double-attack.md) The double attack: one move, two targets, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U112](../part-06/U112-opening-traps.md) Opening traps, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U124](U124-spices.md) The spices of a forcing move: what a forcing move must also gain, [U125](U125-last-move.md) The weakness of the last move, [U126](U126-common-squares.md) Common squares: the squares your pieces share, [U127](U127-liberation.md) Liberation: free the blocked piece, [U128](U128-lock-king.md) Lock the king: cages and locking moves, [U129](U129-downsides.md) Downsides and the differential: match his faults to your strengths, [U130](U130-targets-first.md) Targets before moves; dream the final position first

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *open file* → [U148](../part-08/U148-rook-files.md).

**Merges 65 source lessons:** C8 L46 *Take The Pawn, Open The File*; C8 L53 *Open The Diagonal With A Check*; C8 L131 *The Capture That Opens The Diagonal*; C8 L155 *The Capture That Takes The Escape Square*; C8 L160 *The Capture That Opens The File*; C8 L166 *The Queen Capture That Opens The H-File*; C8 L173 *The Capture On B8 And The Opened F-File*; C8 L193 *A Capture Can Make The Weakness*; C8 L198 *One Move That Attacks And Opens The File*; C8 L226 *Open The File With A Pawn*; C8 L232 *The Knight Takes On G6*; C8 L238 *The Capture That Forces*; C8 L256 *The Knight That Takes On H4*; C8 L259 *The Queen Capture That Opens The F-File*; C8 L260 *The Knight Capture On E5*; C8 L261 *The Bishop Capture On B6*; C8 L282 *The Rook Capture On G7*; C8 L306 *The Bishop Capture On F7*; C8 L330 *The Rook Capture On H7*; C8 L350 *The Queen Capture On D8*; C8 L351 *The Queen Capture On E5*; C8 L352 *The Rook Capture On A4*; C8 L366 *The Rook Capture On G7*; C8 L369 *The Rook Capture On E3*; C8 L377 *The Queen Capture On D7*; C8 L383 *The Knight Capture On F7*; C8 L384 *The Queen Capture On D5*; C8 L386 *The Knight Capture On D5*; C8 L387 *The Knight Capture On H6*; C8 L389 *The Queen Capture On F7*; C8 L390 *The Bishop Capture On F2*; C8 L392 *The Rook Capture On E7*; C8 L395 *The Rook Capture On G3*; C8 L396 *The Bishop Capture On H3*; C8 L397 *The Bishop Capture On F5*; C8 L398 *The Rook Capture On G6*; C8 L402 *The Rook Capture On A3*; C8 L404 *The Queen Capture On F7*; C8 L408 *The Rook Capture On C1*; C8 L409 *The Queen Capture On F4*; C8 L411 *The Bishop Capture On C3*; C8 L413 *The Queen Capture On F3*; C8 L416 *The Queen Capture On G2*; C8 L417 *The Rook Capture On G7*; C8 L420 *The Rook Capture On D6*; C8 L421 *The Rook Capture On E4*; C8 L425 *The Queen Capture On F1*; C8 L426 *The Queen Capture On G7*; C8 L430 *The Rook Capture On E7*; C8 L431 *The Knight Capture On F6*; C8 L434 *The Bishop Capture On H6*; C8 L435 *The Bishop Capture On D7*; C8 L436 *The Queen Capture On D4*; C8 L439 *The Rook Capture On A4*; C8 L441 *The Queen Capture On D7*; C8 L452 *The Rook Capture On G5*; C8 L454 *The Queen Capture On B7*; C8 L458 *The Queen Capture On F4*; C8 L460 *The Queen Capture On E4*; C8 L463 *The Queen Capture On D5*; C8 L464 *The Queen Capture On H7*; C8 L466 *The Bishop Capture On H2*; C8 L468 *The Rook Capture On G7*; C8 L469 *The Rook Capture On G5*; C8 L471 *The Queen Capture On F7*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Lectures, one statement each

1. Lecture 46: A pawn in front of the king is a wall. Take it, and the wall is gone. The capture can be a sacrifice, and the file it opens is the payment. In the transcript the rook took the pawn with check, and the file opened. A pawn move by the defender can also open the line you need. Look at the squares the capture opens, not only at the material it wins. The mate often needs one more move after the pawn goes. Procedure: Find the pawn that blocks your line. Find the forcing move that removes it. Play the reply and look at the new line. Find the check that uses the line. Count the king's squares. Mate. Tips: A pawn capture can be worth more than the piece given. The file behind the pawn is the real target. A defending pawn move can open your line. Look at the pawns in front of the king first. Use it: Your rook cannot reach the king: find the pawn in the way. A pawn stands in front of the king: take it with check. Your bishop needs a diagonal: find the pawn that blocks it. The opponent must recapture: look at the file. Limit: Taking the pawn is not always right. The recapture can open a line for the opponent, and the pawn can be poisoned. The transcript's captures are checks with forced replies. When the reply is free, the capture has to be calculated like any other move. `[C8 L46]`
2. Lecture 53: A check can open a line for another piece. The check is the tool, and the mate is the point. In the transcript the rook took on h6, and the pawn that recaptured opened a diagonal. After the recapture, the queen check on e5 was mate. So the first check is not the win. It is the move that makes the win. Check the checks again after the recapture, and look at the new lines. A pawn that takes always changes the diagonals. Procedure: Play the check and the recapture. Name the lines that the recapture opens. List the checks on those lines. Play the one that covers the king's squares. Confirm the mate. Play it. Tips: A recapture opens lines. That is where the mate hides. The first check can be a preparation. Look at the long diagonal after a pawn moves. Confirm the mate before you play it. Use it: Your check is taken by a pawn: look at the diagonals. Your queen has no line: open one with a sacrifice. The mate is one move away: find the check that opens it. A pawn stands in the way: give a piece for it. Limit: Opening a line can open it for both sides, and the sacrifice can be refuted by a recapture that helps the defender. The transcript's line is forced at every move. When the opponent has a choice, the opened line may not be yours. `[C8 L53]`
3. Lecture 131: The queen checks did nothing. The queen capture on g8 did not make a weakness that could be used. The rook capture on g8 was the move. It forced the recapture and left f6 weak. The queen check on f6 then used that weakness, and the pawn move with it opened the long diagonal. The bishop check on g7 was mate. So one capture gave a weakness and a liberation at the same time. Follow the spices: the weakness names the check, and the check names the mate. Procedure: List the checks and drop the ones with no weakness behind them. Play the capture with check. Name the square that is weak after the recapture. Use the diagonal the pawn move opens. Tips: A capture with check leaves a weak square. A pawn that takes opens a diagonal. The bishop mates on the long diagonal. Two steps: the weakness, then the mate. Use it: Checks do nothing: try the capture with check. The mop-up is slow: find the mate. Limit: Opening the long diagonal can open it for the defender's bishop too, and the weak square may be guarded. The transcript's line mates at once. When the recapture guards f6, the capture is a trade. `[C8 L131]`
4. Lecture 155: Several checks were on the list. Most were dropped, because the weakness they made could not be reached, and the position looked lost. The queen capture on c3 was the move. It took the defender of e4, so e4 became weak. The king had to take, and the knight check on e4 was mate. The capture had also taken the escape square d2. So one capture removed a defender and an escape square at the same time. When the king went to c1 instead, the queen check on a3 won more material, and the position was winning anyway. So a winning move is not the end. Look for the stronger follow-up. Procedure: List the checks and drop the ones with an unreachable weakness. Find the capture that takes a defender near the king. Name the squares it defended, including the escape squares. Play the forced reply. Mate or win material with the next check. Tips: A defender can also be an escape square. A capture can take both jobs away. One reply can mate and the other can lose material. Look for the stronger move after the strong one. Use it: A piece guards a square and an escape: take it. The king must take: mate with the knight. The king goes to the corner: check it. Limit: A capture near the king can be met by a piece that takes it, and the escape square may be covered again. The transcript's line mates on one reply and wins material on the other. Count both. `[C8 L155]`
5. Lecture 160: The queen was attacked. The rule is: do not panic, calculate. The bishop was already looking at the squares near the enemy king, so the checks came first, even the wild ones. The queen capture on h7 was a check, and it took the pawn in front of the king. That is liberation spice: the h-file and the square h8 opened. The king had to take. Then the rook check on h3 came, and the rook check on h8 was mate. So the capture made a killer square on h8, and the bishop and the rook used it. This kind of move is worth remembering for your own games. Procedure: Note that your queen is attacked and stay calm. Look at the squares your pieces already watch near the enemy king. List the checks, including the wild captures. Play the capture that opens a file or a diagonal. Follow with a check on the opened line. Tips: The king must take when the piece is defended. A piece already on the line helps the capture. Use it: A pawn in front of the king can go: take it with check. The file opens: put a rook on it. The square h8 is free: mate there. Limit: The king does not always have to take, and the opened line can be blocked. The transcript's line forces the take because the queen is protected. Check that the piece is defended. `[C8 L160]`
6. Lecture 166: The checks were few. The bishop capture on g2 and the queen capture on g2 were dropped, because nothing followed. The queen capture on h2 stayed. It took the pawn in front of the king and opened the h-file, so the square h1 became free. That is liberation spice. The king had to take, and the rook check on h4 was mate at once. So the only work was to see the liberation and to play the capture with confidence. The lesson is short but it is worth a lot: a capture in front of the king is a check and a door opener in one. The clearer the crack, the faster the move. Procedure: List the captures in front of the king. Drop the ones with no follow-up. Take the pawn that opens a file to the king. Look at the squares the opening makes free. Follow with a check on the new file. Mate there. Tips: The king must take when the piece is safe. The opened file gives a check. A simple mate is enough. Use it: The king must take: use the file it leaves. Two captures look alike: keep the one with spice. The mate is one move away: play it. Limit: The king need not take when the piece is not defended, and the file may be closed by a piece. The transcript's line forces the take. Check the defence of the capturing queen. `[C8 L166]`
7. Lecture 173: There were few checks, so the one check was easy to pick: the rook capture on b8. The bishop was won, and the enemy king was left in a cage. A king in a cage is locking spice that you can use. When the king took back, a new check was ready: the queen capture on e5. That capture broke the f-file open, so the rook check on f8 came. The enemy could only delay with the queen on e8, and the rook took it. So the first capture made the cage, and the second capture opened the file for the rook. Procedure: Take the only good check and keep the enemy king in the cage. Look for the capture that opens a file. Count what the enemy can throw in the way. Take the blocking piece. Mate on the file the capture opened. Tips: A king in a cage is spice you can use later. A capture that opens a file gives a new check. Take the piece that blocks the file. Use it: The king is in a cage: look at the files. The enemy blocks: take the blocker. Limit: The enemy need not take back, and the opened file may be closed by a piece you did not count. The transcript's line wins in each branch. Count the blockers on the file first. `[C8 L173]`
8. Lecture 193: Black had no check in the position. So the captures were listed: the knight capture on d1, the queen capture on c5 and the queen capture on d7. The queen capture on c5 did nothing. The queen was lost for no gain, so it was dropped. The queen capture on d7 was different. It took a rook and made a weakness of the last move: the first rank was weak. The enemy king was already in a cage. That spice was in the position before the move, and the capture made it deadly. So the rook check on b1 followed, the enemy blocked on d1, and the rook took on d1 for mate. The enemy could refuse the trade, but then it lost the rook and the game on material. So the capture won in both cases. Procedure: With no checks, list the captures. Drop the captures that lose the piece for nothing. Take the capture that removes a defender and makes a weak line. Use the cage that is already there. Follow with the check on the weak line. Take the blocking piece for mate. Tips: A capture can make a weakness, not only win material. Look at the line the capture opens. Count both answers: the trade and the refusal. Use it: You have no checks: look at the captures. The king has one escape: cover it. The enemy must block: take the blocker. Limit: The mate needs the enemy to take the queen. If the enemy refuses, there is no mate, and black must win with the extra material. Count that line too before you say the position is won. `[C8 L193]`
9. Lecture 198: White already had a lock on the enemy king: the bishops and the queen took escape squares away. The checks on offer, the bishop check on e7 and the queen checks on d7 and e8, added nothing. The captures also failed. The queen capture lost the lock, because the enemy bishop or queen took back, so the attack was gone. So a major threat was tried: an attack on the enemy queen. The pawn move to g4 and the queen move to g4 weakened the white king, so they were dropped. The bishop move to g6 was different. The bishop attacked the enemy queen on h5, and it left the square d3, so the d-file was open for the rook. That is liberation: the road block on the d-file was taken away. So the rook came to d1 with check, and the enemy could only block. The bishop blocked on d7, and the white queen took it for mate. The queen on a4 used the file the bishop had opened. Procedure: Name the spice you already have, and keep it. Drop the checks and the captures that lose it. Look for a major threat: attack on the enemy queen. Choose the move that does a second job: it opens a file. Follow with the check on that file. Mate on the square where the enemy must block. Tips: A move with two jobs is worth a lot. Your bishop can block your own rook's file. An attack on the queen wins a tempo. The piece that blocks the file becomes the target. Use it: Your checks add nothing: attack the queen. The rook can check on the file: play it. Limit: The mate needs the enemy to block on d7 or to take the bishop on g6. Black has other moves, such as a bishop to d7 at once or a bishop to d4, and then the win is slower. Count those lines before you call it forced. `[C8 L198]`
10. Lecture 226: Two checks were on the board: the knight check on f2 and the knight check on g3. Not every check is equally good, so the spice of each was tested. The knight check on f2 had little spice. The enemy bishop took the knight, and the enemy had a defensive square of its own. That move also made a weakness on the back rank, but the weakness could not be used: the squares d1 and f1 were covered. The knight check on g3 was different. The knight left g3, so a pawn moved, and that freed the h-file. The road to the king was open. With the h-file open, the rook check on h5 was a simple mate. So the second check was the crushing one, and the spice was liberation: the pawn's move opened the file. Procedure: List the checks. Test each one for the weakness it makes. Drop the checks whose weakness is covered. Find the check that moves a pawn and opens a file. Use the open file at once. Tips: A check that only weakens a covered square is not spice. A pawn move can open a whole file. The open file near the king is worth more than a piece. Compare two checks before you choose. Use it: Two knight checks: look at the pawns they leave behind. The file near the king opens: bring the rook. The rook reaches h5: mate. Limit: No board image came with this lecture, so the position could not be checked and no example is taken from it. The method above is what the lecture teaches. `[C8 L226]`
11. Lecture 232: Only one check was on the board: the knight capture on g6. It had to be tested, and the capture of a pawn was the start. The enemy could move the king to g7 and stay a pawn down, but that loses slowly. So the capture on g6 was assumed, to punish the knight. That capture had liberation spice: it opened access to h8. That gave a new check, the queen check on h6. If the king went to g8, the queen took on g6 with check and white picked up the knight and more material. If the knight went to h7 instead, the bishop took on h7. The enemy had to take back, and that made f8 weak: the queen went to f8 and the game was over. So the sacrifice worked. The knight on h7 could not defend enough, even though it gave a double attack. It was just short. Procedure: List the checks, even when there is only one. Look at the square your capture opens. Use the new check the capture creates. Count the material in each branch. Find the defender the enemy must use. Take that defender and mate. Tips: A capture with check can open a square you need. A defender who must give material is not a defender. Count the material in both branches, not only in one. Use it: One check only: test it, do not skip it. The enemy must take your piece: the square behind it gets weak. The double attack fails: win the material. `[C8 L232]`
12. Lecture 238: The queen check on h6 was dropped at once. It made no exploitable weakness. The rook capture on d6 was dropped too. It won a pawn, but it left Black many answers and the line became hard to calculate. The queen capture on g5 was kept, because it forced an answer. The transcript calls the forcing move a duty to yourself. After the capture, the king was still in a cage, and a new check appeared. The transcript noticed that a check would open the cage and so it was not played. The win came from a quiet move: the rooks were doubled, and the mate on h8 could not be stopped. The lesson: check every capture, because one of them can be winning, while another is only a pawn. Procedure: Check all the captures. Ask how many replies each capture leaves. Keep the capture that forces, drop the one that does not. Look for a mate in one as the threat. Set up the threat with a quiet move. Tips: A capture of a pawn can cost you the whole line. A forcing move limits the enemy's answers: that is its value. Do not open the cage around the king for free. A mate in one threat needs no sacrifice. Use it: Several captures: keep the one that forces. The king is in a cage: do not give it squares. A mate in one is there: double the pieces first. Limit: The bank position for puzzle id 681 was checked with python-chess. The black piece on g5 is a bishop and the black pawn on h7 cannot take it, so the capture and the recapture of the transcript do not exist there. No example comes from that id. `[C8 L238]`
13. Lecture 256: Three checks were on the board: the rook check on g1, the knight capture on h4 and one more. The rook check on g1 was dropped. The weakness on f3 was not exploitable, and Black could calm the position with a rook move. The knight capture on h4 was kept. It gave the knight and pulled the g-pawn away from g3. The pawn had to take, and that move opened the g-file for the black queen. The queen check on g4 came next, and the queen walked the king to g3 with checks. The rook mate on g1 ended the game. If the king went to h2 instead, the queen check on h3 or the rook check on h1 also mated. Procedure: List the checks and the captures. Drop the check with no exploitable weakness. Keep the capture that pulls a pawn off the king's square. Walk the king with queen checks. Mate with the rook on the open file. Tips: A quiet king square can be opened by a capture. A pawn that must take leaves the file behind it. One weak square is not a weakness if you cannot use it. The rook does the mate after the queen does the work. Use it: The king has a shield: take the piece that holds it. The pawn takes: use the open file. Limit: The bank's record for puzzle id 765 holds a different board. The FEN of that id sits one record back, in the record of puzzle 760, and the line mates there. Example 1 uses that position; the report says the same. `[C8 L256]`
14. Lecture 259: White was a piece down, so the transcript counts the material before the moves. The knight check on f5 was dropped. Black had calm answers like a knight to d3, and White had no time to build a threat. The queen capture on g5 was kept. It gave the queen and opened the f-file for the rook. The pawn had to take, and the rook check on f7 was the point of the capture. The king had to take the knight on h6, and that put it on the h-file next to the rook. The rook mate on h7 finished the game. The transcript calls the capture an opening move for the rook. Procedure: Count the material before you choose a check. Drop the check that lets the enemy regroup. Keep the check that opens a file for your next piece. Follow the king onto the file. Mate with the piece on the open file. Tips: A piece down means only forcing moves are worth the time. A queen capture with check can open a file. The king that takes a piece can walk into a line. Calm answers are enough to refute a slow check. Use it: A capture opens a file: check the rook behind it. Limit: The bank's record for puzzle id 912 holds a different board. The FEN of that id sits one record back, in the record of puzzle 864, and the line mates there. Example 1 uses that position; the report says the same. `[C8 L259]`
15. Lecture 260: Two checks were on the board, and the transcript dropped both. Each one gave Black a good answer. The captures were next, and the knight capture on e5 won a piece for nothing. The transcript counts the material: even if the knight is lost later, White stays the exchange up. Black's best try was the queen check on a5. The bishop block on d2 answered the check and attacked the queen at the same time. The black bishop took the queen on d1, and the bishop took the queen on a5. White was a piece up. The bishop check on b5 was mate, because the king had no square on the eighth rank. Procedure: Check the checks, and drop the ones with a good answer. Look at the captures, and find the one that wins material. Expect the enemy's best check, and answer it with a threat. Count the material in every branch. Tips: A capture that wins a piece must be tested before a slow check. A block can attack at the same time. Count the material even when your knight looks lost. Use it: A piece is loose: take it. The enemy checks: answer with a block that attacks. The king has no square: mate on the diagonal. Limit: The bank's record for puzzle id 1048 holds a different board. The FEN of that id sits one record back, in the record of puzzle 912, and the line mates there. Example 1 uses that position; the report says the same. `[C8 L260]`
16. Lecture 261: No checks were on the board, so the transcript went straight to the captures. The queen capture was dropped. It lost the queen for nothing and no follow up was there. The knight capture on d6 was tested. It weakened b6, but that square was protected, so nothing was won. The bishop capture on b6 was kept. It made a weakness on the king's squares and it opened the queen's diagonal. The knight then took on d6 and attacked the queen, so the replies were limited. The queen had to go to c7. The knight check on e8 forked the king and the queen, and the transcript calls this the crusher of the position. Procedure: Drop the capture that loses the queen. Find the capture that makes a weakness near the king. Use the capture that attacks two pieces. Finish with the fork. Tips: A capture can attack the queen and open a line at once. A knight on the sixth rank is a fork machine. Evaluate the material before you give a piece. Use it: No checks: look at the captures. Two pieces attacked: the enemy has few replies. The queen must move: the knight check comes next. Limit: The bank's record for puzzle id 1104 holds a different board. The FEN of that id sits one record back, in the record of puzzle 1048, and the line runs there. The line ends with the fork, not with mate, so this example says fork, not mate. `[C8 L261]`
17. Lecture 282: A forced sequence starts with a capture that the opponent cannot refuse. Rxg7+ forces Kxg7 (the king has no better). Bh6+ drags the king out of the cage. After Kxh6, Qh4+ and Qh7# mate. After Kg8 or Kh8, Qxf8# mates on the killer common square f8. A check that drags the king out can open a mating net. Procedure: List checks; find the capture the opponent must take (Rxg7+). Play Rxg7+ Kxg7. Play Bh6+ to drag the king. Judge each branch to mate. Tips: Qh7# is the mate after the king is dragged to h6. Use it: The opponent's king is caged and one capture forces it out. A bishop can drag the king to a square your queen mates. A killer common square (f8) is already scanned. Every branch must be checked to mate. Limit: A capture that forces the king out only works if every escape is covered. If one branch lets the king slip, the capture loses material. The second example shows a forced capture that looked winning but one branch escaped. `[C8 L282]`
18. Lecture 306: Bxf7+ is really forcing; Kxf7 loses to Ng5+ Kf6 Nd5#. If Kf8, Ne6 wins the queen (weakness of the last move). If Ke8 or Kf8, the e6 square is used to win the queen. At minimum, white has a big advantage (pawn plus shattered king). f7 is always a vulnerable square. A check that wins material in all variations is very strong. Procedure: List checks; note Bxf7+ is really forcing. Play Bxf7+ Kxf7 Ng5+ Kf6 Nd5#. Follow Kf8: Ne6 wins the queen. Follow Ke8: use e6 to win the queen. Judge the final position: big advantage. Prefer the check that wins in all variations. Tips: Bxf7+ works because f7 is vulnerable. Use it: The opponent's king position is shattered. You want a big advantage. Limit: A check on f7 only works if every king reply loses. If the king can find a safe square, the check only spends time. The second example shows a Bxf7+ that looked winning but the king escaped. `[C8 L306]`
19. Lecture 330: Rxh7+ Kxh7 Qh4+ mates. Rxh7+ liberates the h file. A check that liberates a file is very strong. The king is in a cage; the checks are forced. Qh4+ is the final blow. The opponent resigned. Procedure: List checks; note Rxh7+ liberates the h file. Play Rxh7+ Kxh7 Qh4+. Judge the final position: mate. Prefer the check that liberates the file. Check every reply is forced. Verify the mate. Tips: Rxh7+ works because it liberates the h file. The king has no escape. Use it: A check can liberate a file (h file). The opponent's king is in a cage. A queen is ready for the final square. Limit: A check that liberates a file only works if the file really reaches the king. If the opponent can block or move the king, the check only spends time. The second example shows a liberation that looked winning but the opponent escaped. `[C8 L330]`
20. Lecture 350: Qxd8 Qxd8 Rf8+ Kg7 R1f7+ mates next move. Qxd8 creates a weakness of the last move (d8). Rf8+ is the follow up. A capture that creates a weakness is very strong. Procedure: List captures; note Qxd8 creates a weakness of the last move. Play Qxd8 Qxd8 Rf8+ Kg7 R1f7+. Judge the final position. Prefer the capture that creates the weakness. Tips: Qxd8 works because it creates a weakness of the last move. d8 is the killer square. Use it: A capture can create a weakness of the last move (d8). A rook is ready for the final square. Limit: A capture that creates a weakness only works if the weakness is exploitable. If the opponent can cover the square or give a check first, the capture only spends time. The second example shows a capture that looked like it created a weakness but the opponent escaped. `[C8 L350]`
21. Lecture 351: Qxe5 Qc8 Qxf6 wins material. Qxe5 is a capture that creates a weakness. Qxf6 is the follow up. Procedure: List captures; note Qxe5 creates a weakness. Play Qxe5 Qc8 Qxf6. Verify the gain. Tips: Qxe5 works because it creates a weakness. Qc8 is forced; Qxf6 wins material. A queen can win material. Use it: A capture can create a weakness. `[C8 L351]`
22. Lecture 352: Rxa4 Bxa4 Qf5 wins material. Rxa4 removes the defender of a4. Qf5 is the follow up. A capture that removes a defender is very strong. Procedure: List captures; note Rxa4 removes the defender of a4. Play Rxa4 Bxa4 Qf5. Prefer the capture that removes the defender. Tips: Rxa4 works because it removes the defender of a4. Bxa4 is forced; Qf5 wins material. A rook can remove a defender. Limit: A capture that removes a defender only works if the freed square really mates. If the king can escape or block, the capture only spends time. The second example shows a capture that looked winning but the opponent escaped. `[C8 L352]`
23. Lecture 366: Rxg7+ Nxg7 Qf7+ Kh8 Qf8+ Rxf8 Rxf8++ mates. Rxg7+ creates a weakness of the last move (g7). Rxf8++ is the final blow. Procedure: List captures; note Rxg7+ creates a weakness of the last move. Tips: Rxg7+ works because it creates a weakness of the last move. A rook can create a weakness. `[C8 L366]`
24. Lecture 369: Rxe3 wins (2.fxe3 Qxg5 or 2.Qxe3 Bf4) (black to play). Rxe3 exploits a downside of the last move (loose rook). Bf4 is the follow up. A capture that exploits a downside is very strong. The king is in a cage; the threat is forced. Procedure: List captures; note Rxe3 exploits a downside (loose rook). Prefer the capture that exploits the downside. Tips: Rxe3 works because it exploits a downside (loose rook). The rook is only defended by the bishop. Use it: A capture can exploit a downside (loose piece). A bishop is ready for the final square. Limit: A capture that exploits a downside only works if the downside is real. If the opponent can defend or move the king, the capture only spends time. The second example shows a capture that looked like it exploited a downside but the opponent escaped. `[C8 L369]`
25. Lecture 377: Qxd7+ Rxd7 Nc7+ Rxc7 Rd8++ mates. Qxd7+ creates a weakness of the last move (d7). Rd8++ is the final blow. Procedure: List captures; note Qxd7+ creates a weakness of the last move. Play Qxd7+ Rxd7 Nc7+ Rxc7 Rd8++. Tips: Qxd7+ works because it creates a weakness of the last move. Rxd7 is forced; Nc7+ Rxc7 Rd8++ mates. A queen can create a weakness. `[C8 L377]`
26. Lecture 383: Nxf7 Kxf7 Bxg6+ Kg8 Bf7+ Kxf7 Qh5+ Kg8 Qg6+ Bg7 Qxg7++ mates. Nxf7 is a capture that creates a weakness. Qxg7++ is the final blow. Procedure: List captures; note Nxf7 creates a weakness. Tips: Nxf7 works because it creates a weakness. A knight can create a weakness. Use it: A capture can create a weakness of the last move (f7). `[C8 L383]`
27. Lecture 384: Qxd5 exd5 exd6+ (any) dxc7 wins material. Qxd5 is a capture that creates a weakness. dxc7 is the final blow. Procedure: List captures; note Qxd5 creates a weakness. Play Qxd5 exd5 exd6+ (any) dxc7. Tips: Qxd5 works because it creates a weakness. Use it: A capture can create a weakness of the last move (d5). A pawn is ready for the final square. `[C8 L384]`
28. Lecture 386: Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ (black to play). Nxd5 is a capture that creates a weakness. Bxd2+ is the final blow. Procedure: List captures; note Nxd5 creates a weakness. Tips: Nxd5 works because it creates a weakness. Bxd8 is forced; Bb4+ Qd2 Bxd2+ wins material. `[C8 L386]`
29. Lecture 387: Nxh6+ gxh6 Qxh6 Rxf1+ Rxf1 Nf8 Bf7++ mates. Nxh6+ is a check that liberates a file. Bf7++ is the final blow. Procedure: List checks; note Nxh6+ liberates a file. Tips: Nxh6+ works because it liberates a file (h6). A knight can liberate a file. `[C8 L387]`
30. Lecture 389: Qxf7+ Rxf7 Rxc8+ Bd8 Rxd8++ mates. Qxf7+ is a check that creates a weakness. Rxd8++ is the final blow. A check that creates a weakness is very strong. Procedure: List checks; note Qxf7+ creates a weakness. Play Qxf7+ Rxf7 Rxc8+ Bd8 Rxd8++. Prefer the check that creates the weakness. Tips: Qxf7+ works because it creates a weakness. Rxf7 is forced; Rxc8+ Bd8 Rxd8++ mates. Use it: A check can create a weakness of the last move (f7). `[C8 L389]`
31. Lecture 390: Bxf2 Qxd7 Ne3+ Kxf2 Nxd1+ Qxd1 Rxd1 (black to play). Bxf2 is a capture that creates a weakness. Rxd1 is the final blow. Procedure: List captures; note Bxf2 creates a weakness. Tips: Bxf2 works because it creates a weakness (f2). Qxd7 is forced; Ne3+ Kxf2 Nxd1+ Qxd1 Rxd1 wins. A bishop can create a weakness. Use it: A capture can create a weakness of the last move (f2). `[C8 L390]`
32. Lecture 392: Rxe7 Nd5 Rxe6+ Nxb4 Bd6+ Kf7 (3...Kg8 Re8+ Kf7 Re7+ Kg8 Bxb4) 4.Re7+ Kg8 5.Bxb4 wins. Rxe7 is a capture that creates a weakness. Bxb4 is the final blow. Procedure: List captures; note Rxe7 creates a weakness. Tips: Rxe7 works because it creates a weakness. Use it: A capture can create a weakness of the last move (e7). `[C8 L392]`
33. Lecture 395: Rxg3+ Kxg3 Rg6+ Kf2 Qc2+ (black to play). Rxg3+ is a check that creates a weakness. Qc2+ is the final blow. Procedure: List checks; note Rxg3+ creates a weakness. Tips: Rxg3+ works because it creates a weakness. Kxg3 is forced; Rg6+ Kf2 Qc2+ wins. Use it: A check can create a weakness of the last move (g3). `[C8 L395]`
34. Lecture 396: Bxh3 Qxh3 Ng4+ Kg2 Ne3+ Kh2 Nxf1+ Qxf1 Rf8 Qe1 Rf2+ Qxf2 Bxf2 wins (black to play). Bxh3 is a capture that creates a weakness. Bxf2 is the final blow. Procedure: List captures; note Bxh3 creates a weakness. Tips: Bxh3 works because it creates a weakness. Use it: A capture can create a weakness of the last move (h3). `[C8 L396]`
35. Lecture 397: Bxf5 exf5 Rxe8 (or 1...Qxf5 Qxh6+ Kf7 Rf3) wins. Bxf5 is a capture that creates a weakness. Rxe8 is the final blow. Procedure: List captures; note Bxf5 creates a weakness. Play Bxf5 exf5 Rxe8. Tips: Bxf5 works because it creates a weakness (f5). exf5 is forced; Rxe8 wins. Use it: A capture can create a weakness of the last move (f5). `[C8 L397]`
36. Lecture 398: Rxg6 Qxg6 Rg3 Qb1+ Kh2 Rg8 Qh5+ Rg6 Qxh7+ Kf8 Qe7+ Kg8 Qe8+ Kh7 Qh8++ mates. Rxg6 is a capture that creates a weakness. Qh8++ is the final blow. Procedure: List captures; note Rxg6 creates a weakness. Tips: Rxg6 works because it creates a weakness. Use it: A capture can create a weakness of the last move (g6). `[C8 L398]`
37. Lecture 402: Rxa3 Qxa1+ Rb1 Re1+ mates (black to play). Rxa3 is a capture that creates a weakness. Re1+ is the final blow. Procedure: List captures; note Rxa3 creates a weakness. Tips: Rxa3 works because it creates a weakness (back rank). Qxa1+ is forced; Rb1 Re1+ mates. Use it: A capture can create a weakness of the last move (back rank). `[C8 L402]`
38. Lecture 404: Qxf7+ Kxf7 Bd5+ Kg6 Bf7++ mates. Procedure: Play Qxf7+ Kxf7 Bd5+ Kg6 Bf7++. Tips: Kxf7 is forced; Bd5+ Kg6 Bf7++ mates. `[C8 L404]`
39. Lecture 408: Rxc1 Qxc1 Bxe6+ Kh8 Bxg7+ Kxg7 Qf7+ Kh8 Qf6++ mates. Rxc1 is a capture that creates a weakness. Qf6++ is the final blow. Procedure: List captures; note Rxc1 creates a weakness. Tips: Rxc1 works because it creates a weakness. Use it: A capture can create a weakness of the last move (c1). `[C8 L408]`
40. Lecture 409: Qxf4 Bxf4 Rxh5 gxh5 Rxh5 (white soon mates on h8). Qxf4 is a capture that creates a weakness. Rxh5 is the final blow. Procedure: List captures; note Qxf4 creates a weakness. Play Qxf4 Bxf4 Rxh5 gxh5 Rxh5. Tips: Qxf4 works because it creates a weakness. Bxf4 is forced; Rxh5 gxh5 Rxh5 wins. Use it: A capture can create a weakness of the last move (f4). `[C8 L409]`
41. Lecture 411: Bxc3 bxc3 g5 Nh3 Rxe2 wins a piece (black to play). Bxc3 is a capture that creates a weakness. Rxe2 is the final blow. Procedure: List captures; note Bxc3 creates a weakness. Tips: Bxc3 works because it creates a weakness. Use it: A capture can create a weakness of the last move (c3). `[C8 L411]`
42. Lecture 413: Qxf3+ gxf3 Rh1+ Kg2 R8h2+ Kg3 Rh3+ Kg2 R1h2+ (black to play). Qxf3+ is a check that creates a weakness. R1h2+ is the final blow. Procedure: List checks; note Qxf3+ creates a weakness. Tips: Qxf3+ works because it creates a weakness. gxf3 is forced; Rh1+ Kg2 R8h2+ Kg3 Rh3+ Kg2 R1h2+ wins. Use it: A check can create a weakness of the last move (f3). `[C8 L413]`
43. Lecture 416: Qxg2+ Qxg2 Ng3+ hxg3 Rh8++ mates (black to play). Qxg2+ is a check that creates a weakness. Rh8++ is the final blow. Procedure: List checks; note Qxg2+ creates a weakness. Tips: Qxg2+ works because it creates a weakness. Qxg2 is forced; Ng3+ hxg3 Rh8++ mates. Use it: A check can create a weakness of the last move (g2). `[C8 L416]`
44. Lecture 417: Rxg7 Bxg7 Rxh6+ Bxh6 Qxh6++ mates. Rxg7 is a capture that creates a weakness. Qxh6++ is the final blow. Procedure: List captures; note Rxg7 creates a weakness. Play Rxg7 Bxg7 Rxh6+ Bxh6 Qxh6++. Tips: Rxg7 works because it creates a weakness. Bxg7 is forced; Rxh6+ Bxh6 Qxh6++ mates. `[C8 L417]`
45. Lecture 420: Rxd6 Bxd6 Qg7++ mates. Rxd6 is a capture that creates a weakness. Qg7++ is the final blow. Procedure: List captures; note Rxd6 creates a weakness. Play Rxd6 Bxd6 Qg7++. Tips: Rxd6 works because it creates a weakness. Bxd6 is forced; Qg7++ mates. Use it: A capture can create a weakness of the last move (d6). `[C8 L420]`
46. Lecture 421: Rxe4+ fxe4 Bg4++ mates (black to play). Rxe4+ is a check that creates a weakness. Bg4++ is the final blow. Procedure: List checks; note Rxe4+ creates a weakness. Tips: Rxe4+ works because it creates a weakness. fxe4 is forced; Bg4++ mates. Use it: A check can create a weakness of the last move (e4). `[C8 L421]`
47. Lecture 425: Qxf1+ Kxf1 Ra1+ Qc1 b2 wins material (black to play). Qxf1+ is a check that creates a weakness. Ra1+ is the follow up. Procedure: List checks; note Qxf1+ creates a weakness. Judge the final position: winning. Tips: Qxf1+ works because it creates a weakness. Kxf1 is forced; Ra1+ Qc1 b2 wins. Use it: A check can create a weakness of the last move (f1). `[C8 L425]`
48. Lecture 426: Qxg7 Kxg7 Nxd7 Kg8 Nf6+ Kf7 Nd5+ Kg8 Nxc7 wins (white to play). Qxg7 is a capture that creates a weakness. Nxd7 is the follow up. Procedure: List captures; note Qxg7 creates a weakness. Tips: Qxg7 works because it creates a weakness. Use it: A knight is ready for the final square. `[C8 L426]`
49. Lecture 430: Rxe7 Kxe7 Re1 wins (white to play). Re1 is the follow up. Tips: Kxe7 is forced; Re1 wins. `[C8 L430]`
50. Lecture 431: Nxf6+ Nxf6 Rxf6 Qxf6 Re8+ Rxe8 Qxe8+ Bf8 Qxd7 wins (white to play). Nxf6+ is a check that creates a weakness. Rxf6 is the follow up. Procedure: List checks; note Nxf6+ creates a weakness. Tips: Nxf6+ works because it creates a weakness. Use it: A check can create a weakness of the last move (f6). `[C8 L431]`
51. Lecture 434: Bxh6 gxh6 Qxh6+ Bxh6 Rg7+ Kh8 Rxh6++ mates (white to play). Bxh6 is a capture that creates a weakness. Rxh6++ is the final blow. Procedure: List captures; note Bxh6 creates a weakness. Tips: Bxh6 works because it creates a weakness. Use it: A capture can create a weakness of the last move (h6). `[C8 L434]`
52. Lecture 435: Bxd7 Bxd7 Rxd7 Qxd7 Nf6+ gxf6 Rg1+ wins (white to play). Bxd7 is a capture that creates a weakness. Rg1+ is the follow up. Procedure: List captures; note Bxd7 creates a weakness. Tips: Bxd7 works because it creates a weakness. `[C8 L435]`
53. Lecture 436: Qxd4 Qxd4 Nf5 wins (white to play). Qxd4 is a capture that creates a weakness. Nf5 is the follow up. Procedure: List captures; note Qxd4 creates a weakness. Tips: Qxd4 works because it creates a weakness. Qxd4 is forced; Nf5 wins. Use it: A capture can create a weakness of the last move (d4). `[C8 L436]`
54. Lecture 439: Rxa4 bxa4 Nxf3+ wins material (black to play). Rxa4 is a capture that creates a weakness. Nxf3+ is the follow up. Procedure: List captures; note Rxa4 creates a weakness. Tips: Rxa4 works because it creates a weakness. bxa4 is forced; Nxf3+ wins. Use it: A capture can create a weakness of the last move (a4). `[C8 L439]`
55. Lecture 441: Qxd7 Rxd7 Re8+ Kh7 Rcc8 Rd8 Rexd8 wins (white to play). Qxd7 is a capture that creates a weakness. Rexd8 is the follow up. Procedure: List captures; note Qxd7 creates a weakness. Tips: Qxd7 works because it creates a weakness. `[C8 L441]`
56. Lecture 452: Rxg5+ hxg5 h6+ Kxh6 Qh8+ Rh7 Qxh7++ mates (white to play). Rxg5+ is a check that creates a weakness. Qxh7++ is the final blow. Procedure: List checks; note Rxg5+ creates a weakness. Tips: Rxg5+ works because it creates a weakness. Use it: A check can create a weakness of the last move (g5). `[C8 L452]`
57. Lecture 454: Qxb7+ Kxb7 Bxd7+ Ka8 Rxb8+ Kxb8 Rb1+ Ka8 Bc6 mates (white to play). Qxb7+ is a check that creates a weakness. Bc6 is the final blow. Procedure: List checks; note Qxb7+ creates a weakness. Tips: Qxb7+ works because it creates a weakness. Use it: A check can create a weakness of the last move (b7). `[C8 L454]`
58. Lecture 458: Qxf4 wins a piece (2.exf4 Rh1 mate) (black to play). Rh1 is the follow up. `[C8 L458]`
59. Lecture 460: Qxe4 Rxe4 Bxe4 Qe2 Rd1+ Qxd1 Nf2+ wins (black to play). Qxe4 is a capture that creates a weakness. Nf2+ is the final blow. Procedure: List captures; note Qxe4 creates a weakness. Tips: Qxe4 works because it creates a weakness. Use it: A capture can create a weakness of the last move (e4). `[C8 L460]`
60. Lecture 463: Qxd5 Bxd5 (2.Qf3 Qxf3 3.Bxf3 Bxf3) Bxd5 and mates on h1 (black to play). Bxd5 is the follow up. Tips: Qxd5 wins (mates on h1). `[C8 L463]`
61. Lecture 464: Qxh7+ Kxh7 2.hxg7+ Bh5 3.g8=Q+ Rxg8 4.Rxh5++ mates (white to play). Qxh7+ is a check that creates a weakness. Rxh5++ is the final blow. Procedure: List checks; note Qxh7+ creates a weakness. Tips: Qxh7+ works because it creates a weakness. Use it: A check can create a weakness of the last move (h7). `[C8 L464]`
62. Lecture 466: Bxh2 wins (2.Kxh2 Rh6+ 3.gxh6 Rh5++) (black to play). Bxh2 is a capture that creates a weakness. Rh5++ is the final blow. The king is in a cage; the replies are forced. Procedure: List captures; note Bxh2 creates a weakness. Tips: Bxh2 works because it creates a weakness. Kxh2 is forced; Rh6+ gxh6 Rh5++ mates (or white loses a piece). Use it: A capture can create a weakness of the last move (h2). `[C8 L466]`
63. Lecture 468: Rxg7 Kxg7 2.Qg4+ (2...Kh8 3.Bxf6+ Bxf6 4.Qh5) wins (white to play). Qg4+ is the follow up. `[C8 L468]`
64. Lecture 469: Rxg5+ Nxg5 2.Ng3+ Ke5 3.f4++ mates (white to play). f4++ is the final blow. Tips: Nxg5 is forced; Ng3+ Ke5 f4++ mates. `[C8 L469]`
65. Lecture 471: Qxf7+ Bxf7 2.Rfxf7+ Kxg6 3.Rg7+ Kh5 4.Rxh7+ Kg6 5.Rcg7++ mates (white to play). Rcg7++ is the final blow. `[C8 L471]`

## Examples

### Example 1 · The pawn on f6 `[C8 L46]`

```text
  Position:  White: Kg1, Ra1, Rf2, Bc2, Bh4, Ng3, pawns a3, c4, d4, g4, h2.
             Black: Kh6, Re6, Re8, Bb7, Nd7, Ng7, pawns a7, b6, c7, d6, f6.
             White to move.
  Line:      1.Rxf6+ Nxf6 2.g5#. The rook takes the pawn on f6 with check, the
             knight takes it, and the pawn on g5 mates.
  Idea:      The capture removes the pawn that covers g5, and the mate is one
             move away. The rook is the price of the file, and the king has no
             escape.
  Source:    Resource file, puzzle 10537, Alekhine-Fahardo 1939. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 2 · The pawn on f5 `[C8 L46]`

```text
  Position:  White: Kg4, Rb7, Bc5, pawns b4, f4. Black: Kg6, Ra3, Nd8, pawn a6.
             White to move.
  Line:      1.f5+ Kf6 2.Bd4#. The pawn goes to f5 with check, the king steps
             to f6, and the bishop mates on d4.
  Idea:      The pawn move takes a square from the king and opens the bishop at
             the same time. An endgame position can hold a mate in two.
  Source:    Resource file, puzzle 10564, Ivanchuk-Ivanovic 1988. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 3 · The rook on e5 `[C8 L53]`

```text
  Position:  White: Kh1, Rf1, Rf5, Bd3, Nh5, pawns a5, b3, d5, g2, h3. Black:
             Kg6, Re7, Re8, Bd4, Bb7, Nd2, pawns a6, c5, d6, h7. White to move.
  Line:      1.Re5+ Ne4 2.Rf6#. The rook checks on e5, the knight must block on
             e4, and the other rook mates on f6.
  Idea:      The check pulls a piece onto a square the king needs, and the mate
             comes from the file it opens. The first check is the preparation.
  Source:    Resource file, puzzle 10584, Chiburdanidze-Slobodjan 2000. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 4 · The knight on e5 `[C8 L53]`

```text
  Position:  White: Kg1, Qd3, Rd1, Re1, Nc4, pawns a2, c2, f2, g2, h2. Black:
             Kf6, Qd8, Rb8, Re8, Be7, Bc8, pawns a4, a6, c5, d7, g7, h6.
             White to move.
  Line:      1.Ne5 Kg5 2.Qg6+ Kh4 3.Qg4#. The knight goes to e5, the king must
             go to g5, and the queen mates on g4.
  Idea:      The quiet knight move drives the king to a worse square, and the
             queen uses the diagonal that the king has left. The mate needs the
             king to be pushed first.
  Source:    Resource file, puzzle 9050, Albers-Schwengers 1968. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 1 - The Queen On B3 `[C8 L131]` is the same position and line as U031 Example 55 ([U031](../part-04/U031-pin-exploit.md)).
### Example 5 · The rook on g3 `[C8 L131]`

```text
  Position:  White: Ke2, Qe7, Rf2, Rf3, pawns a4, c5, d4, e5, g2. Black: Kg7,
             Qc1, Rf7, Rh7, pawns a7, b7, d5, e6, f4. White to move.
  Line:      1.Rg3+ fxg3 2.Qxf7+ Kh6 3.Rf6+ Kg5 4.Rg6+ Kh5 5.Qxh7+ Qh6
             6.Qxh6#. The rook offers itself on g3, and the queen mates on h6.
  Idea:      The capture takes the pawn and opens the rank, and the checks keep
             the king on the edge until the mate.
  Source:    Resource file, puzzle 632, Marotzke-Ruston 2001; first used in L74.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 6 · The queen on b4 `[C8 L155]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check takes the defender and the pawn capture removes the
             escape square. The mate comes on h4.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996; first used in
             L57. FEN and line checked with python-chess; mate confirmed.
```

### Example 7 · The rook on h7 `[C8 L155]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The capture takes the pawn in front of the king and removes the
             escape square, and the checks keep the king on the edge. The pawn
             mates.
  Source:    Resource file, puzzle 1741, Rombaldoni-Barillaro 2008; first used
             in L76. FEN and line checked with python-chess; mate confirmed.
```

### Example 8 · The queen on f7 `[C8 L160]`

```text
  Position:  White: Kg1, Qh5, Rc1, Re1, Bd3, Ne5, pawns a3, b2, d4, f2, g2, g3.
             Black: Kg8, Qd6, Rc8, Rd8, Bf6, Bb7, Nc7, pawns a7, b5, e6, g7,
             h6. White to move.
  Line:      1.Qf7+ Kh8 2.Ng6+ Kh7 3.Ne7+ Be4 4.Bxe4+ Kh8 5.Qg6 Bxe7
             6.Qh7#. The queen checks on f7, the knight comes in, and the queen
             mates on h7.
  Idea:      The queen goes deep into the black position and the mate comes on
             the h-file. The bishop on d3 watches the same squares.
  Source:    Resource file, puzzle 14040, Hodgson-Trevelman 1995; first used in
             L81. FEN and line checked with python-chess; mate confirmed.
```

### Example 9 · The queen on b4 `[C8 L160]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check comes before the safe square, and the h-file carries the
             mate. The pawn capture on c6 keeps the check.
  Source:    Resource file, puzzle 10555, Short-Spassky 1993; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 10 · The rook takes on g7 `[C8 L166]`

```text
  Position:  White: Kf2, Rc7, Nh5, pawns a2, b2, d4, g3, h4. Black: Kg6, Re4,
             Nh6, pawns a7, d5, e6, g7. White to move.
  Line:      1.Rxg7+ Kxh5 2.Rg5#. The rook takes on g7 with check, the king
             takes the knight on h5, and the rook mates on g5.
  Idea:      The capture takes the pawn in front of the king and the file opens.
             The same rook mates on the file the king cannot leave.
  Source:    Resource file, puzzle 10538, Amura-Bulcourf 1996; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On A8 `[C8 L166]` is the same position and line as U056 Example 17 ([U056](../part-04/U056-blockade-tactic.md)).
### Example 11 · The rook takes on g7 `[C8 L173]`

```text
  Position:  White: Kf2, Rc7, Nh5, pawns a2, b2, d4, g3, h4. Black: Kg6, Re4,
             Nh6, pawns a7, d5, e6, g7. White to move.
  Line:      1.Rxg7+ Kxh5 2.Rg5#. The rook takes on g7 with check, the king
             takes the knight on h5, and the rook mates on g5.
  Idea:      The capture takes the pawn in front of the king, and the king is
             left with one square. The same rook mates.
  Source:    Resource file, puzzle 10538, Amura-Bulcourf 1996; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 12 · The queen on a8 `[C8 L173]`

```text
  Position:  White: Kb1, Qc6, Rd1, Rf1, pawns a2, b2, c3, d6, g3, h2. Black:
             Ke8, Qe5, Rd7, Rf8, Bg7, pawns b5, e6, h7. White to move.
  Line:      1.Qa8+ Rd8 2.d7+ Ke7 3.Qa3+ b4 4.Qxb4+ Qd6 5.Qxd6#. The queen
             checks on a8, the rook blocks on d8, and the pawn checks on d7.
  Idea:      The first check opens the way for the pawn on d7, and every block
             is taken. The mate comes on d6.
  Source:    Resource file, puzzle 14011, Baklan-Belozerov 2006; first used in
             L73. FEN and line checked with python-chess; mate confirmed.
```

### Example 13 · The queen takes on d7 `[C8 L193]`

```text
  Position:  White: Kf1, Rd1, Rd7, Nc4, Bg2, pawns a2, c5, e3, f2, h3. Black:
             Kh6, Qe7, Rb8, Rf8, Bc7, Nc3, pawns c6, e4, f5, g6. Black to
             move.
  Line:      1...Qxd7 2.Rxd7 Rb1+ 3.Rd1 Rxd1#. The queen takes the rook on
             d7, the other rook takes back, and the rook checks on b1.
  Idea:      The capture on d7 opens the first rank, so the rook check on b1
             reaches the king. The block on d1 falls, and the mate is on d1.
  Source:    Transcript position, board image sent 10.12.2026. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Rook Goes To F1 `[C8 L193]` is the same position and line as U023 Example 31 ([U023](../part-03/U023-loose-pieces.md)).
### Example 14 · The bishop goes to g6 `[C8 L198]`

```text
  Position:  White: Kg1, Rf1, Qa4, Ba3, Bd3, Nf3, pawns a2, c3, f2, g2, h4.
             Black: Kd8, Ra8, Qh5, Bc8, Bb6, Na5, pawns a7, b7, c7, e6, f6,
             h6. White to move.
  Line:      1.Bg6 Qxg6 2.Rd1+ Bd7 3.Qxd7#. The bishop attacks the queen on
             g6, the queen takes it, and the rook checks on d1.
  Idea:      The bishop on d3 blocked the d-file. When it goes to g6 it
             attacks the enemy queen and the file opens for the rook. The
             block on d7 is taken by the queen for mate.
  Source:    Transcript position, board image sent 10.12.2026. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Bishop On D6 `[C8 L198]` is the same position and line as U023 Example 30 ([U023](../part-03/U023-loose-pieces.md)).
- Example 1 - The Bishop On D6 `[C8 L226]` is the same position and line as U023 Example 30 ([U023](../part-03/U023-loose-pieces.md)).
- Example 2 - The Rook Takes On G7 `[C8 L226]` is the same position and line as U024 Example 30 ([U024](../part-03/U024-safety-check.md)).
- Example 1 - The Rook Goes To F1 `[C8 L232]` is the same position and line as U023 Example 31 ([U023](../part-03/U023-loose-pieces.md)).
- Example 2 - The Queen On H2 `[C8 L232]` is the same position and line as U024 Example 29 ([U024](../part-03/U024-safety-check.md)).
### Example 15 · The bishop next to the king `[C8 L238]`

```text
  Position:  White: Kg1, Qh5, Ra1, Bc4, Bg5, pawns a5, b2, c3, f2, g2, g6.
             Black: Kg8, Qe6, Rb8, Rd8, Bb7, Nd5, pawns a6, b4, c7, e5, g7.
             White to move.
  Line:      1.Be7 Qxe7 2.Qh7+ Kf8 3.Qh8#. The bishop steps to e7 and is
             taken, and the queen mates on h8.
  Idea:      The greedy captures on d5 and e5 are available, and they are not
             the point. The bishop move takes a square from the king, and the
             mate follows. Count the king's squares, not the material.
  Source:    Resource file, puzzle 14061, Adams-Tumurhuyag 1994; first used in L30. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 16 · Two quiet rook moves `[C8 L238]`

```text
  Position:  White: Kg1, Qe2, Ra1, Rf1, Ba3, Nd1, Nf4, pawns a4, c4, d4, g2,
             h4. Black: Kf7, Qd7, Ra8, Rh8, Bg7, Nb6, Ne8, pawns a5, c6, d5,
             f5, f6, h5. White to move.
  Line:      1.Rb1 Nxc4 2.Rb7 Qxb7 3.Qe6#. The rook goes to b1, then to b7,
             and the queen mates on e6.
  Idea:      Both rook moves are quiet, and the first one prepares the second.
             The plan is the file, not a check, and the mate comes when the
             rook has done its work.
  Source:    Resource file, puzzle 14033, Hodgson-Koshy 1993; first used in L28. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 17 · The knight on h4 `[C8 L256]`

```text
  Position:  White: Kg2, Qa8, Rc3, Re8, Nd3, pawns a3, d4, f2, f4, g3, h4. Black: Kg7, Qd7, Rb1,
             Rb6, Nf5, pawns c6, c7, d5, f7, g6, h5. Black to move.
  Line:      1...Nxh4+ 2.gxh4 Qg4+ 3.Kh2 Qxh4+ 4.Kg2 Qh1+ 5.Kg3 Rg1#. The knight takes on h4 with
             check and the pawn takes it. The queen checks on g4, and the queen walks the king to
             g3, where the rook mates on g1.
  Idea:      Three black checks were on the board, and only one was good. The knight capture on h4
             pulled the pawn away and opened the g-file for the queen. The rook on b1 came to g1 at
             the end.
  Source:    Resource file, puzzle id 765 given by the user. The bank keeps the FEN and the hint for
             that line one record back, at puzzle 760, game Vukic-Gavric, Serbia 1993. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Rook On G2 `[C8 L256]` is the same position and line as U122 Example 41 ([U122](U122-candidate-order.md)).
### Example 18 · The queen on g5 `[C8 L259]`

```text
  Position:  White: Kg1, Qh4, Rf1, Bc1, Bc2, Nh6, pawns b2, c3, d5, g2. Black: Kg7, Qa6, Ra8, Bd7,
             Be7, Nc5, Ng5, pawns b5, c4, e5, f6, h5, h7. White to move.
  Line:      1.Qxg5+ fxg5 2.Rf7+ Kxh6 3.Rxh7#. The queen takes on g5 with check and the pawn takes
             it. The rook checks on f7, the king takes the knight on h6, and the rook mates on h7.
  Idea:      White was a piece down, so only a forcing line was worth the time. The queen check on
             g5 opened the f-file for the rook, and the king had to take the knight, which put it on
             the file of the rook.
  Source:    Resource file, puzzle id 912 given by the user. The bank keeps the FEN and the hint for
             that line one record back, at puzzle 864, game 'Happy Birthday, Magnus!', Copenhagen
             2003. FEN and line checked with python-chess; mate confirmed.
```

- Example 2 - The Rook On H7 `[C8 L259]` is the same position and line as U124 Example 18 ([U124](U124-spices.md)).
### Example 19 · The knight on e5 `[C8 L260]`

```text
  Position:  White: Ke1, Qd1, Ra1, Rh1, Bc1, Bf1, Nb1, Nf3, pawns a2, b2, d5, e4, f2, g2, h2. Black:
             Ke8, Qd8, Ra8, Rh8, Bf8, Bg4, Ne5, Ng8, pawns a7, b7, d6, e7, f7, g7, h7. White to
             move.
  Line:      1.Nxe5 Qa5+ 2.Bd2 Bxd1 3.Bxa5 dxe5 4.Bb5#. The knight takes on e5 and Black gives a
             check on a5. The bishop blocks on d2, the bishop takes the queen on d1, and the bishop
             mates on b5.
  Idea:      The knight capture on e5 won a pawn and hit two pieces. Black's best try was the queen
             check on a5, and the block on d2 answered it and attacked the queen at the same time.
             The last bishop check was mate on the long diagonal.
  Source:    Resource file, puzzle id 1048 given by the user. The bank keeps the FEN and the hint
             for that line one record back, at puzzle 912, game Struk-Ten Hagen, Vlissingen 2005.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 20 · The knight on d5 `[C8 L260]`

```text
  Position:  White: Kg2, Qd2, Rb1, Rb3, Bg3, Bc4, Nc3, pawns a2, c5, d4, f2,
             h2. Black: Kc8, Qa5, Re6, Re7, Bg7, Nd5, Nd7, pawns a7, c6, f7,
             g5, h6. White to move.
  Line:      1.Nxd5 Qxd2 2.Ba6+ Kd8 3.Bc7+ Ke8 4.Rb8+ Nxb8 5.Rxb8+ Kd7
             6.Rd8#. The knight takes on d5, and the rook mates on d8.
  Idea:      The knight capture takes the defender of b4 and c7, and both
             bishops check on the long diagonal. The mate is on d8.
  Source:    Resource file, puzzle 1664, Meskovs-Angskog 2008; first used in L78. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 21 · The bishop on b6 `[C8 L261]`

```text
  Position:  White: Kg2, Qa7, Bf2, Nb5, pawns b4, c4, d5, e4, f3, g3, g4. Black: Kg7, Qc8, Bd8, Ng8,
             pawns b6, c7, d6, e5, f7, g5, h6. White to move.
  Line:      1.Bxb6 cxb6 2.Nxd6 Qc7 3.Ne8+. The bishop takes on b6 and the pawn takes it. The knight
             takes on d6 and hits the queen, the queen goes to c7, and the knight checks on e8 with
             a fork on the king and the queen.
  Idea:      No checks were on the board, so the work was in the captures. The bishop capture on b6
             opened a line and the knight capture on d6 attacked the queen, and the fork on e8 won
             her. The evaluation of material said the sacrifice was safe.
  Source:    Resource file, puzzle id 1104 given by the user. The bank keeps the FEN and the hint
             for that line one record back, at puzzle 1048, game Whitehead-Matthews, Pasadena 1983.
             FEN and line checked with python-chess; the knight forks the king and the queen.
```

- Example 2 - The Queen On F7 `[C8 L261]` is the same position and line as U031 Example 43 ([U031](../part-04/U031-pin-exploit.md)).
### Example 22 · the rook takes on g7 `[C8 L282]`

```text
  Position:  White: Kg1, Qf2, Rs f1, g6, Bs c1, c2, pawns b4, c3, d5, g2, h3.
             Black: Kg8, Qc7, Rs b8, f8, Bd7, Ns b7, g7, pawns b5, c4, e5, g4.
             White to move.
  Line:      1.Rxg7+ Kxg7 2.Bh6+ Kxh6 3.Qh4+ Kg7 4.Qh7#.
  Idea:      Rxg7+ forced Kxg7. Bh6+ then dragged the king: Kxh6 lost to Qh4+
             Kg7 Qh7#, while Kg8 or Kh8 lost to Qxf8# on the killer square f8.
             Every branch mated.
  Source:    Resource file, puzzle 1422, Nunn vs Short. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L282]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 23 · the bishop takes on f7 `[C8 L306]`

```text
  Position:  White: Ke1, Qd1, Rs a1, h1, Bs c1, c4, Ns c3, f3, pawns a2, b2,
             c2, d4, e4, f4, g2, h2. Black: Ke8, Qd8, Rs a8, h8, Bs c8, g7, Ns
             d7, g8, pawns a6, b5, c7, d6, e7, f7, g6, h7. White to move.
  Line:      1.Bxf7+ Kxf7 2.Ng5+ Kf6 3.Nd5#.
  Idea:      Bxf7+ was really forcing: Kxf7 lost to Ng5+ Kf6 Nd5#, and Kf8 or
             Ke8 lost the queen to Ne6. At minimum, white had a big advantage.
  Source:    Resource file, puzzle 1681, Leanse vs Wood. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L306]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 24 · the rook takes on h7 `[C8 L330]`

```text
  Position:  White: Kg1, Qe4, Rs f1, h3, Bs b2, e6, pawns a4, b4, f2, f5, g2,
             h2. Black: Kh8, Qc7, Rs a8, d8, Ba7, Nd7, pawns b6, c5, d4, f6,
             g7, h7. White to move.
  Line:      1.Rxh7+ Kxh7 2.Qh4#.
  Idea:      Rxh7+ liberated the h file. Kxh7 Qh4# mated. The king was in a
             cage.
  Source:    Resource file, puzzle 10554, De Firmian vs Formanek. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L330]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 25 · the queen takes on d8 `[C8 L350]`

```text
  Position:  White: Kh2, Qb6, Rs f1, f3, Bb7, pawns a5, d6, g3, g5, h4. Black:
             Kh8, Qg8, Rs a7, d8, Bb8, pawns a6, b5, e5, e6, h5. White to
             move.
  Line:      1.Qxd8 Qxd8 2.Rf8+ Kg7 3.R1f7+.
  Idea:      Qxd8 created a weakness of the last move (d8). Qxd8 Rf8+ Kg7
             R1f7+ mated next move. The king was in a cage.
  Source:    Resource file, puzzle 14083, Alexander vs Wood. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L350]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 26 · the queen takes on e5 `[C8 L351]`

```text
  Position:  White: Kh1, Qe2, Rd3, Bf5, Nc3, pawns b4, g2, h2. Black: Kh8,
             Qc7, Rf6, Ba6, Na3, pawns a5, b5, e5, g7, h7. White to move.
  Line:      1.Qxe5 Qc8 2.Qxf6.
  Idea:      Qxe5 created a weakness. Qc8 Qxf6 won material. The king was in a
             cage.
  Source:    Resource file, puzzle 14084, Basman vs Corden. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L351]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 27 · the rook takes on a4 `[C8 L352]`

```text
  Position:  White: Kg1, Qf3, Rs b1, b4, Bd3, Nd5, pawns d4, e3, f2, g2.
             Black: Kg8, Qd6, Rs a4, c8, Bs d7, d8, pawns b6, f7, g7, h6.
             White to move.
  Line:      1.Rxa4 Bxa4 2.Qf5.
  Idea:      Rxa4 removed the defender of a4. Bxa4 Qf5 won material. The king
             was in a cage.
  Source:    Resource file, puzzle 14126, Gilbert vs Grower. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L352]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 28 · the rook takes on g7 `[C8 L366]`

```text
  Position:  White: Kh1, Qa7, Rs f1, f7, pawns a5, b2, c3, e5, g2, h2. Black:
             Kg8, Qc6, Rc8, Ne6, pawns a6, b3, d5, g7, h7. White to move.
  Line:      1.Rxg7+ Nxg7 2.Qf7+ Kh8 3.Qf8+ Rxf8 4.Rxf8++.
  Idea:      Rxg7+ created a weakness of the last move (g7). Nxg7 Qf7+ Kh8
             Qf8+ Rxf8 Rxf8++ mated. The king was in a cage.
  Source:    Resource file, puzzle 53, Simple combination (10.1). FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L366]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 29 · the rook takes on e3 `[C8 L369]`

```text
  Position:  White: Kc1, Qd3, Rs g5, h1, Bs c4, e3, Nc3, pawns a3, b2, d4, f2,
             f3, h3. Black: Kg8, Qf6, Rs a8, e8, Bd6, Ns c6, h5, pawns a7, b7,
             c7, f7, g7, h7. Black to move.
  Line:      1...Rxe3.
  Idea:      Rxe3 exploited a downside (loose rook). 2.fxe3 Qxg5 or 2.Qxe3
             Bf4. The king was in a cage.
  Source:    Resource file, puzzle 75, Even GMs blunder (Rg5??). FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L369]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 30 · the queen takes on d7 `[C8 L377]`

```text
  Position:  White: Ke1, Qd2, Rs d1, h1, Bg5, Nb5, pawns a3, b2, e5, f2, g2,
             h2. Black: Ke8, Qa4, Rs b7, h8, Bf8, Ne4, pawns a7, c6, d7, f7,
             g7, h7. White to move.
  Line:      1.Qxd7+ Rxd7 2.Nc7+ Rxc7 3.Rd8++.
  Idea:      Qxd7+ created a weakness of the last move (d7). Rxd7 Nc7+ Rxc7
             Rd8++ mated. The king was in a cage.
  Source:    Resource file, puzzle 127, Danger of undevelopment. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L377]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 31 · the knight takes on f7 `[C8 L383]`

```text
  Position:  White: Kg1, Qh4, Rs a1, f1, Bs d3, f6, Ng5, pawns a2, e5, f2, g2,
             h2. Black: Kg8, Qc3, Rs a8, e8, Bs d7, f8, Na5, pawns a7, b7, e6,
             f7, g6, h6. White to move.
  Line:      1.Nxf7 Kxf7 2.Bxg6+ Kg8 3.Bf7+ Kxf7 4.Qh5+ Kg8 5.Qg6+ Bg7
             6.Qxg7+.
  Idea:      Nxf7 created a weakness (f7). Kxf7 Bxg6+ Kg8 Bf7+ Kxf7 Qh5+ Kg8
             Qg6+ Bg7 Qxg7++ mated. The king was in a cage.
  Source:    Resource file, puzzle 144, Basto v Alcaraz. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L383]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 32 · the queen takes on d5 `[C8 L384]`

```text
  Position:  White: Kg1, Qe4, Rs a1, e1, Bs c1, d3, Ns d2, f3, pawns a3, b2,
             d4, e5, f2, g2, h2. Black: Ke8, Qc7, Rs c8, h8, Bs d7, f8, Ns c6,
             d5, pawns a6, b7, d6, e6, f7, g7, h6. White to move.
  Line:      1.Qxd5 exd5 2.exd6+ any 3.dxc7.
  Idea:      Qxd5 created a weakness (d5). exd5 exd6+ (any) dxc7 won material.
             The king was in a cage.
  Source:    Resource file, puzzle 145, Winning material in the opening. FEN
             and line checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L384]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 33 · the knight takes on d5 `[C8 L386]`

```text
  Position:  White: Ke1, Qd1, Rs a1, h1, Bs f1, g5, Ns d5, g1, pawns a2, b2,
             d4, e2, f2, g2, h2. Black: Ke8, Qd8, Rs a8, h8, Bs c8, f8, Ns d7,
             f6, pawns a7, b7, c7, f7, g7, h7. Black to move.
  Line:      1...Nxd5 2.Bxd8 Bb4+ 3.Qd2 Bxd2+.
  Idea:      Nxd5 created a weakness (d5). Bxd8 Bb4+ Qd2 Bxd2+ won material.
             The king was in a cage.
  Source:    Resource file, puzzle 149, QGD trap after Nxd5. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L386]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 34 · the knight takes on h6 `[C8 L387]`

```text
  Position:  White: Kg1, Qh3, Rs a1, f1, Bs d2, g6, Nf7, pawns a2, b2, c3, d4,
             e3, g2, h2. Black: Kg8, Qc6, Rs a8, f8, Bs b7, e7, Nd7, pawns a7,
             b6, c5, d5, e6, g7, h6. White to move.
  Line:      1.Nxh6+ gxh6 2.Qxh6 Rxf1+ 3.Rxf1 Nf8 4.Bf7+.
  Idea:      Nxh6+ liberated a file (h6). gxh6 Qxh6 Rxf1+ Rxf1 Nf8 Bf7++
             mated. The king was in a cage.
  Source:    Resource file, puzzle 165, Paper thin defences. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L387]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 35 · the queen takes on f7 `[C8 L389]`

```text
  Position:  White: Kg1, Qh5, Rs c1, e1, Bd5, Nb8, pawns a2, b4, e4, f5, g2,
             h3. Black: Kg8, Qd2, Rf8, Bs c8, f6, Nd3, pawns b5, d6, f7, g7,
             h7. White to move.
  Line:      1.Qxf7+ Rxf7 2.Rxc8+ Bd8 3.Rxd8+.
  Idea:      Qxf7+ created a weakness (f7). Rxf7 Rxc8+ Bd8 Rxd8++ mated. The
             king was in a cage.
  Source:    Resource file, puzzle 176, Power of the pin. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L389]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 36 · the bishop takes on f2 `[C8 L390]`

```text
  Position:  White: Kf1, Qd3, Rd1, Bf2, Ne2, pawns a2, e4, g2, g4, h3. Black:
             Kg8, Qd7, Rd8, Bd4, Nc4, pawns a7, b5, e7, g6, h7. Black to move.
  Line:      1...Bxf2 2.Qxd7 Ne3+ 3.Kxf2 Nxd1+ 4.Qxd1 Rxd1.
  Idea:      Bxf2 created a weakness (f2). Qxd7 Ne3+ Kxf2 Nxd1+ Qxd1 Rxd1 won.
             The king was in a cage.
  Source:    Resource file, puzzle 181, Was Rd1 a mistake?. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L390]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 37 · the rook takes on e7 `[C8 L392]`

```text
  Position:  White: Kg1, Qb4, Rs c1, c7, Bf4, pawns a2, b2, e3, f2, g2, h3.
             Black: Kf8, Qe6, Ra8, Bs c8, g7, Nb6, pawns a6, b5, e7, g6, h7.
             White to move.
  Line:      1.Rxe7.
  Idea:      Rxe7 created a weakness (e7). Nd5 Rxe6+ Nxb4 Bd6+ Kf7 Re7+ Kg8
             Bxb4 won. The king was in a cage.
  Source:    Resource file, puzzle 196, Tal magic. FEN and line checked with
             python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L392]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 38 · the rook takes on g3 `[C8 L395]`

```text
  Position:  White: Kf3, Qd4, Rs b1, h1, pawns a5, b4, e3, f4, g3. Black: Kg8,
             Qf5, Rs e6, g4, pawns a6, b5, c6, d5, g7. Black to move.
  Line:      1...Rxg3+ 2.Kxg3 Rg6+ 3.Kf2 Qc2+.
  Idea:      Rxg3+ created a weakness (g3). Kxg3 Rg6+ Kf2 Qc2+ won. The king
             was in a cage.
  Source:    Resource file, puzzle 211, Major piece breakthrough. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L395]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 39 · the bishop takes on h3 `[C8 L396]`

```text
  Position:  White: Kh2, Qg2, Rs a2, f1, Bb2, Nc3, pawns a3, b3, c4, d3, e4,
             g3, h3. Black: Kg8, Qd7, Ra8, Bs a7, e6, Nf6, pawns a5, b7, c6,
             d6, e5, g7, h7. Black to move.
  Line:      1...Bxh3 2.Qxh3 Ng4+ 3.Kg2 Ne3+ 4.Kh2 Nxf1+ 5.Qxf1 Rf8 6.Qe1 Rf2+
             7.Qxf2 Bxf2.
  Idea:      Bxh3 created a weakness (h3). Qxh3 Ng4+ Kg2 Ne3+ Kh2 Nxf1+ Qxf1
             Rf8 Qe1 Rf2+ Qxf2 Bxf2 won. The king was in a cage.
  Source:    Resource file, puzzle 214, Unpleasant surprise for white. FEN and
             line checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L396]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 40 · the bishop takes on f5 `[C8 L397]`

```text
  Position:  White: Kg1, Qh5, Rs e1, h3, Bs d2, d3, pawns a2, b2, c3, d4, f2,
             g2, h2. Black: Kg7, Qf6, Rs a8, e8, Bd6, Nd7, pawns a7, b7, c6,
             e6, f5, g5, h6. White to move.
  Line:      1.Bxf5 exf5 2.Rxe8.
  Idea:      Bxf5 created a weakness (f5). exf5 Rxe8 won. The king was in a
             cage.
  Source:    Resource file, puzzle 216, Weak link. FEN and line checked with
             python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L397]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 41 · the rook takes on g6 `[C8 L398]`

```text
  Position:  White: Kg1, Qh4, Rs g3, h3, Bf6, pawns a2, b2, e5, f4, g2. Black:
             Kf7, Qf5, Rs a8, b6, Bg6, pawns a7, c5, d5, e6, h7. White to
             move.
  Line:      1.Rxg6 Qxg6 2.Rg3 Qb1+ 3.Kh2 Rg8 4.Qh5+ Rg6 5.Qxh7+ Kf8 6.Qe7+
             Kg8 7.Qe8+ Kh7 8.Qh8+.
  Idea:      Rxg6 created a weakness (g6). Qxg6 Rg3 Qb1+ Kh2 Rg8 Qh5+ Rg6
             Qxh7+ Kf8 Qe7+ Kg8 Qe8+ Kh7 Qh8++ mated. The king was in a cage.
  Source:    Resource file, puzzle 218, Opposite colored bishop attacks. FEN
             and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L398]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 42 · the rook takes on a3 `[C8 L402]`

```text
  Position:  White: Kh1, Qd3, Rs a1, b4, Bf3, pawns a3, b2, d5, g2, h2. Black:
             Kg8, Qe5, Rs a8, e8, Bd7, pawns b6, b7, f7, g7, h6. Black to
             move.
  Line:      1...Rxa3 2.bxa3 Qxa1+ 3.Rb1 Re1+.
  Idea:      Rxa3 created a weakness (back rank). Qxa1+ Rb1 Re1+ mated. The
             king was in a cage.
  Source:    Resource file, puzzle 233, Bronstein brilliancy. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L402]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 43 · the queen takes on f7 `[C8 L404]`

```text
  Position:  White: Kg1, Qd5, Rs c1, f1, Bs e3, f3, pawns a2, b4, c7, e5, g2,
             h2. Black: Kg8, Qc8, Rs a7, e8, Be7, Ns d7, f8, pawns a6, b6, f7,
             g7, h7. White to move.
  Line:      1.Qxf7+ Kxf7 2.Bd5+ Kg6 3.Bf7+.
  Idea:      Qxf7+ created a weakness (f7). Kxf7 Bd5+ Kg6 Bf7++ mated. The
             king was in a cage.
  Source:    Resource file, puzzle 237, Distracted by a passed pawn. FEN and
             line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L404]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 44 · the rook takes on c1 `[C8 L408]`

```text
  Position:  White: Kg2, Qf3, Rf1, Bs d4, f5, pawns a3, b4, f2, g4, h2. Black:
             Kg8, Qc6, Rd8, Bs a4, c1, pawns a6, b7, d5, e6, g7, h7. White to
             move.
  Line:      1.Rxc1 Qxc1 2.Bxe6+ Kh8 3.Bxg7+ Kxg7 4.Qf7+ Kh8 5.Qf6++.
  Idea:      Rxc1 created a weakness (c1). Qxc1 Bxe6+ Kh8 Bxg7+ Kxg7 Qf7+ Kh8
             Qf6++ mated. The king was in a cage.
  Source:    Resource file, puzzle 251, Using the bishop pair. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L408]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 45 · the queen takes on f4 `[C8 L409]`

```text
  Position:  White: Kg2, Qc1, Rs h1, h4, Bs b3, f6, pawns a2, b2, d4, f2, f3.
             Black: Kg8, Qc7, Rs d7, e8, Bd6, Nf4, pawns a7, b5, c6, f7, g6,
             h5. White to move.
  Line:      1.Qxf4 Bxf4 2.Rxh5 gxh5 3.Rxh5.
  Idea:      Qxf4 created a weakness (f4). Bxf4 Rxh5 gxh5 Rxh5 won. The king
             was in a cage.
  Source:    Resource file, puzzle 252, Getting out of check constructively.
             FEN and line checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L409]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 46 · the bishop takes on c3 `[C8 L411]`

```text
  Position:  White: Kb1, Rd1, Be2, Ns c3, f4, pawns a2, b2, c2, f3, g2, h2.
             Black: Kg8, Re8, Bs f7, g7, Nc6, pawns a6, b7, c7, f5, g6, h7.
             Black to move.
  Line:      1...Bxc3 2.bxc3 g5 3.Nh3 Rxe2.
  Idea:      Bxc3 created a weakness (c3). bxc3 g5 Nh3 Rxe2 won a piece. The
             king was in a cage.
  Source:    Resource file, puzzle 256, Simple combination (7). FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L411]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 47 · the queen takes on f3 `[C8 L413]`

```text
  Position:  White: Kf1, Qb2, Rs a1, e1, Nf3, pawns c5, e3, g2. Black: Kc8,
             Qb7, Rs h5, h8, Bg5, pawns b5, c4, f5, g6. Black to move.
  Line:      1...Qxf3+ 2.gxf3 Rh1+ 3.Kg2 R8h2+ 4.Kg3 Rh3+ 5.Kg2 R1h2+.
  Idea:      Qxf3+ created a weakness (f3). gxf3 Rh1+ Kg2 R8h2+ Kg3 Rh3+ Kg2
             R1h2+ won. The king was in a cage.
  Source:    Resource file, puzzle 262, Stop that king escaping. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L413]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 48 · the queen takes on g2 `[C8 L416]`

```text
  Position:  White: Kh1, Qh3, Rs a1, f1, Bb3, Na3, pawns a2, b2, c2, e5, g2,
             h2. Black: Ke7, Qg5, Rg8, Bs b7, f2, Ne4, pawns a6, b5, c7, d4,
             f7. Black to move.
  Line:      1...Qxg2+ 2.Qxg2 Ng3+ 3.hxg3 Rh8++.
  Idea:      Qxg2+ created a weakness (g2). Qxg2 Ng3+ hxg3 Rh8++ mated. The
             king was in a cage.
  Source:    Resource file, puzzle 275, Beautiful mating combination. FEN and
             line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L416]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 49 · the rook takes on g7 `[C8 L417]`

```text
  Position:  White: Kg1, Qf4, Rs g3, h3, Ns c4, e2, pawns a5, d4, e5, f2, g2,
             h2. Black: Kh8, Qb8, Rs d8, g8, Bf8, Nc7, pawns a6, b7, c6, e6,
             f7, g7, h6. White to move.
  Line:      1.Rxg7 Bxg7 2.Rxh6+ Bxh6 3.Qxh6+.
  Idea:      Rxg7 created a weakness (g7). Bxg7 Rxh6+ Bxh6 Qxh6++ mated. The
             king was in a cage.
  Source:    Resource file, puzzle 279, Two ways to win. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L417]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 50 · the rook takes on d6 `[C8 L420]`

```text
  Position:  White: Kg1, Qg5, Rs b1, c6, Ne8, pawns e4, f2, f7, g2. Black:
             Kh8, Qe6, Rs f8, h6, Be5, pawns a7, d6, h3. White to move.
  Line:      1.Rxd6 Bxd6 2.Qg7++.
  Idea:      Rxd6 created a weakness (d6). Bxd6 Qg7++ mated. The king was in a
             cage.
  Source:    Resource file, puzzle 297, One-move finish (9). FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L420]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 51 · the rook takes on e4 `[C8 L421]`

```text
  Position:  White: Ke2, Rs b3, h1, Bs f1, f2, pawns a2, c3, c4, e4, f3, f4,
             h2. Black: Kg8, Rs d8, e8, Bs d2, f5, pawns a7, b6, c5, g5, h6.
             Black to move.
  Line:      1...Rxe4+ 2.fxe4 Bg4++.
  Idea:      Rxe4+ created a weakness (e4). fxe4 Bg4++ mated. The king was in
             a cage.
  Source:    Resource file, puzzle 298, Solleveld v Sutovsky. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L421]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 52 · the queen takes on f1 `[C8 L425]`

```text
  Position:  White: Kg1, Qc5, Rf1, Bf4, Nf3, pawns b7, f2, g2, h2. Black: Kg8,
             Qe2, Rs a8, e8, Bf6, pawns b3, f7, g7, h7. Black to move.
  Line:      1...Qxf1+ 2.Kxf1 Ra1+ 3.Qc1 b2.
  Idea:      Qxf1+ created a weakness (f1). Kxf1 Ra1+ Qc1 b2 won. The king was
             in a cage.
  Source:    Resource file, puzzle 310, Von Bardeleben v Alekhine. FEN and
             line checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L425]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 53 · the queen takes on g7 `[C8 L426]`

```text
  Position:  White: Kg1, Qg3, Rf1, Bs b1, b2, Ne5, pawns a2, c4, e3, g2, h2.
             Black: Kg8, Qc7, Re8, Be6, Ns d7, f8, pawns a6, b5, c5, g7, h6.
             White to move.
  Line:      1.Qxg7 Kxg7 2.Nxd7 Kg8 3.Nf6+ Kf7 4.Nd5+ Kg8 5.Nxc7.
  Idea:      Qxg7 created a weakness (g7). Kxg7 Nxd7 Kg8 Nf6+ Kf7 Nd5+ Kg8
             Nxc7 won. The king was in a cage.
  Source:    Resource file, puzzle 315, Keres v Spassky. FEN and line checked
             with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L426]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 54 · the rook takes on e7 `[C8 L430]`

```text
  Position:  White: Kc3, Rs a7, d1, pawns a3, b2, f5, g3, h2. Black: Kf8, Rd8,
             Bs e4, e7, pawns c6, f6, h7. White to move.
  Line:      1.Rxe7 Kxe7 2.Re1.
  Idea:      Rxe7 created a weakness (e7). Kxe7 Re1 won. The king was in a
             cage.
  Source:    Resource file, puzzle 325, Speelman v Sax. FEN and line checked
             with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L430]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 55 · the knight takes on f6 `[C8 L431]`

```text
  Position:  White: Kg1, Qg6, Rs e1, e6, Bg3, Ns c4, e4, pawns a4, b2, d5, f2,
             g2, h3. Black: Kg8, Qf8, Rs d7, d8, Bg7, Ns e8, f6, pawns a6, b7,
             c5, d6, g5, h6. White to move.
  Line:      1.Nxf6+ Nxf6 2.Rxf6 Qxf6 3.Re8+ Rxe8 4.Qxe8+ Bf8 5.Qxd7.
  Idea:      Nxf6+ created a weakness (f6). Nxf6 Rxf6 Qxf6 Re8+ Rxe8 Qxe8+ Bf8
             Qxd7 won. The king was in a cage.
  Source:    Resource file, puzzle 331, Two moves win material. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L431]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 56 · the bishop takes on h6 `[C8 L434]`

```text
  Position:  White: Kg1, Qh4, Rs g3, h3, Bd2, pawns b2, c2, e4, f6, g2, h2.
             Black: Kh7, Qd7, Rs b7, e6, Bs b3, f8, Nb4, pawns a5, d6, e5, f7,
             g7, h6. White to move.
  Line:      1.Bxh6 gxh6 2.Qxh6+ Bxh6 3.Rg7+ Kh8 4.Rxh6++.
  Idea:      Bxh6 created a weakness (h6). gxh6 Qxh6+ Bxh6 Rg7+ Kh8 Rxh6++
             mated. The king was in a cage.
  Source:    Resource file, puzzle 342, More sacrifices required! FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L434]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 57 · the bishop takes on d7 `[C8 L435]`

```text
  Position:  White: Kc1, Qh5, Rs d3, h1, Ba4, Ne4, pawns a2, b2, c2, f2, f3,
             h2. Black: Kg8, Qe7, Rs a8, f8, Bc8, Nd7, pawns a7, b7, e6, f7,
             g7, h7. White to move.
  Line:      1.Bxd7 Bxd7 2.Rxd7 Qxd7 3.Nf6+ gxf6 4.Rg1+.
  Idea:      Bxd7 created a weakness (d7). Bxd7 Rxd7 Qxd7 Nf6+ gxf6 Rg1+ won.
             The king was in a cage.
  Source:    Resource file, puzzle 345, Shaarbaf v Vahidi. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L435]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 58 · the queen takes on d4 `[C8 L436]`

```text
  Position:  White: Kh1, Qc3, Rf1, Ng3, pawns e5, f6, g2, g7, h2. Black: Kg8,
             Qa7, Ra8, Nd4, pawns a4, c4, d5, f7, h7. White to move.
  Line:      1.Qxd4 Qxd4 2.Nf5.
  Idea:      Qxd4 created a weakness (d4). Qxd4 Nf5 won. The king was in a
             cage.
  Source:    Resource file, puzzle 358, Botvinnik combination. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L436]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 59 · the rook takes on a4 `[C8 L439]`

```text
  Position:  White: Kg1, Qc4, Rs a1, a4, Be3, Nc6, pawns b2, b3, c2, f3, g2,
             h2. Black: Kh8, Qh4, Rs a8, d8, Bg7, Nd4, pawns b4, c7, e5, f5,
             h6. Black to move.
  Line:      1...Rxa4 2.bxa4 Nxf3+.
  Idea:      Rxa4 created a weakness (a4). bxa4 Nxf3+ won. The king was in a
             cage.
  Source:    Resource file, puzzle 376, What did whites move Nc6 overlook? FEN
             and line checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L439]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 60 · the queen takes on d7 `[C8 L441]`

```text
  Position:  White: Kg1, Qc6, Rs c1, e1, pawns a4, d5, f2, g3, h2. Black: Kg8,
             Qg5, Rs d7, d8, pawns a7, b6, f7, g6, g7. White to move.
  Line:      1.Qxd7 Rxd7 2.Re8+ Kh7 3.Rcc8 Rd8 4.Rexd8.
  Idea:      Qxd7 created a weakness (d7). Rxd7 Re8+ Kh7 Rcc8 Rd8 Rexd8 won.
             The king was in a cage.
  Source:    Resource file, puzzle 380, Alekhine v Colle. FEN and line checked
             with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L441]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 61 · the rook takes on g5 `[C8 L452]`

```text
  Position:  White: Kb2, Qd8, Re5, Bc2, pawns a2, b4, c4, h5. Black: Kg7, Qf2,
             Rf7, Bb7, pawns a7, b6, c7, g5, h6. White to move.
  Line:      1.Rxg5+ hxg5 2.h6+ Kxh6 3.Qh8+ Rh7 4.Qxh7++.
  Idea:      Rxg5+ created a weakness (g5). hxg5 h6+ Kxh6 Qh8+ Rh7 Qxh7++
             mated. The king was in a cage.
  Source:    Resource file, puzzle 439, Weissgerber v Rellstab. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L452]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 62 · the queen takes on b7 `[C8 L454]`

```text
  Position:  White: Kg1, Qa8, Rs a1, b1, Bs b5, e3, Nd2, pawns a2, c3, d3, e4,
             f2, g2, g5. Black: Kc8, Qe7, Rs g8, h8, Bs d7, f8, Nb8, pawns b7,
             c7, d6, e5, f7, g3. White to move.
  Line:      1.Qxb7+ Kxb7 2.Bxd7+ Ka8 3.Rxb8+ Kxb8 4.Rb1+ Ka8 5.Bc6.
  Idea:      Qxb7+ created a weakness (b7). Kxb7 Bxd7+ Ka8 Rxb8+ Kxb8 Rb1+ Ka8
             Bc6 mated. The king was in a cage.
  Source:    Resource file, puzzle 446, Balogh v Grommer. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L454]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 63 · the queen takes on f4 `[C8 L458]`

```text
  Position:  White: Kf1, Qb3, Rs c1, c2, Nf4, pawns a3, b4, d5, e3, f2, g2.
             Black: Kg8, Qh2, Rs e4, h6, Bb7, pawns a6, b6, c6, f7, g4, h7.
             Black to move.
  Line:      1...Qxf4.
  Idea:      Qxf4 created a weakness (f4). Qxf4 won a piece. The king was in a
             cage.
  Source:    Resource file, puzzle 482, Chuchelov v Meijers. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L458]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 64 · the queen takes on e4 `[C8 L460]`

```text
  Position:  White: Kh1, Qc2, Rs a1, e1, Bs a2, c1, pawns a3, e4, e5, g2, h2.
             Black: Kg8, Qc6, Rs d8, f8, Bb7, Nh3, pawns a7, b6, c3, e6, f7,
             g6, h7. Black to move.
  Line:      1...Qxe4 2.Rxe4 Bxe4 3.Qe2 Rd1+ 4.Qxd1 Nf2+.
  Idea:      Qxe4 created a weakness (e4). Rxe4 Bxe4 Qe2 Rd1+ Qxd1 Nf2+ won.
             The king was in a cage.
  Source:    Resource file, puzzle 489, Piot v Schekachev. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L460]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 65 · the queen takes on d5 `[C8 L463]`

```text
  Position:  White: Kg1, Qe2, Rs a1, f1, Bs f4, g2, pawns a4, b2, c2, d5, f2,
             g3. Black: Ke8, Qd6, Rs a8, h8, Bs b7, c5, pawns a6, b4, d7, e6,
             f7, g7. Black to move.
  Line:      1...Qxd5.
  Idea:      Qxd5 created a weakness (d5). Qxd5 won (mates on h1). The king
             was in a cage.
  Source:    Resource file, puzzle 499, Gutop v Roschal. FEN and line checked
             with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L463]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 66 · the queen takes on h7 `[C8 L464]`

```text
  Position:  White: Kc1, Qg6, Rs g1, h1, Ns c3, f3, pawns a2, b2, d4, e3, f2,
             h6. Black: Kg8, Qa5, Rs a8, c8, Bs f6, f7, Nh7, pawns a7, b7, c5,
             d5, g7. White to move.
  Line:      1.Qxh7+ Kxh7 2.hxg7+ Bh5 3.g8=Q+ Rxg8 4.Rxh5++.
  Idea:      Qxh7+ created a weakness (h7). Kxh7 hxg7+ Bh5 g8=Q+ Rxg8 Rxh5++
             mated. The king was in a cage.
  Source:    Resource file, puzzle 505, Hochstrasser v Knoflicek. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L464]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 67 · the bishop takes on h2 `[C8 L466]`

```text
  Position:  White: Kh1, Rs a1, d1, Bc1, Ns a2, h2, pawns a4, b3, d4, f3, g2,
             g5. Black: Kg8, Rs e6, f5, Bc7, Ns d5, e2, pawns a7, b4, c6, g7,
             h7. Black to move.
  Line:      1...Bxh2 2.Kxh2 Rh6+ 3.gxh6 Rh5++.
  Idea:      Bxh2 created a weakness (h2). Kxh2 Rh6+ gxh6 Rh5++ mated (or
             white lost a piece). The king was in a cage.
  Source:    Resource file, puzzle 507, Vera v Gulko. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L466]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 68 · the rook takes on g7 `[C8 L468]`

```text
  Position:  White: Kb1, Qf3, Rs d1, g3, Bs d3, e5, Ne2, pawns a2, b3, d4, f2,
             g2, h4. Black: Kh8, Qb6, Rs a8, f8, Bs d7, e7, Nf6, pawns b7, c6,
             e6, f7, g7, h7. White to move.
  Line:      1.Rxg7 Kxg7 2.Qg4+ Kh8 3.Bxf6+ Bxf6 4.Qh5.
  Idea:      Rxg7 created a weakness (g7). Kxg7 Qg4+ Kh8 Bxf6+ Bxf6 Qh5 won.
             The king was in a cage.
  Source:    Resource file, puzzle 519, Radulov v Soderborg. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L468]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 69 · the rook takes on g5 `[C8 L469]`

```text
  Position:  White: Ke3, Rs g1, h6, Ne4, pawns a2, c4, f3. Black: Kf5, Rs a4,
             e8, Ne6, pawns a7, c5, d6, e7, g5. White to move.
  Line:      1.Rxg5+ Nxg5 2.Ng3+ Ke5 3.f4++.
  Idea:      Rxg5+ created a weakness (g5). Nxg5 Ng3+ Ke5 f4++ mated. The king
             was in a cage.
  Source:    Resource file, puzzle 520, Kras v van Easton. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L469]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 70 · the queen takes on f7 `[C8 L471]`

```text
  Position:  White: Kg1, Qf3, Rs c7, f1, Ns d5, g6, pawns e4, g2, h3. Black:
             Kg7, Qc4, Rs b8, d8, Be6, Nh7, pawns a7, c5, e5, f7, g5. White to
             move.
  Line:      1.Qxf7+ Bxf7 2.Rfxf7+ Kxg6 3.Rg7+ Kh5 4.Rxh7+ Kg6 5.Rcg7++.
  Idea:      Qxf7+ created a weakness (f7). Bxf7 Rfxf7+ Kxg6 Rg7+ Kh5 Rxh7+
             Kg6 Rcg7++ mated. The king was in a cage.
  Source:    Resource file, puzzle 525, Gabriel v Zeller. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L471]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).

## Where each part comes from

- `[C8 L46]` Transcript: the lecture on the rook checks, including the capture on g7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10537 and 10564). Each FEN and each line was run through python-chess.
- `[C8 L53]` Transcript: the lecture on the rook capture on h6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10584 and 9050). Each FEN and each line was run through python-chess.
- `[C8 L131]` Transcript: the lecture on the rook capture on g8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1432, first used in L62. Example 2 repeats puzzle 632, first used in L74.
- `[C8 L155]` Transcript: the lecture on the checks on b4 and the capture on c3, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9097, first used in L57. Example 2 repeats puzzle 1741, first used in L76.
- `[C8 L160]` Transcript: the lecture on the queen capture on h7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14040, first used in L81. Example 2 repeats puzzle 10555, first used in L52.
- `[C8 L166]` Transcript: the lecture on the queen capture on h2, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 10538, first used in L52. Example 2 repeats puzzle 14011, first used in L73.
- `[C8 L173]` Transcript: the lecture on the game of Alekhine and the rook capture on b8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 10538, first used in L52. Example 2 repeats puzzle 14011, first used in L73.
- `[C8 L193]` Transcript: the lecture on the queen capture on d7 and the rook check on b1, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 14155, first used in L82.
- `[C8 L198]` Transcript: the lecture on the bishop move to g6 and the rook check on d1, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 14379, first used in L73.
- `[C8 L226]` Transcript: the lecture on the knight checks on f2 and g3, sent 10.12.2026. No board image came with this lecture, so Example 1 repeats puzzle 14379, first used in L73, and Example 2 repeats puzzle 10538, first used in L52.
- `[C8 L232]` Transcript: the lecture on the knight capture on g6 and the bishop check on h7, sent 10.12.2026. No board image came with this lecture, so Example 1 repeats puzzle 14155, first used in L82, and Example 2 repeats puzzle 1389, first used in L56.
- `[C8 L238]` Transcript: the lecture on the queen capture on g5, the rook capture on d6 and the doubled rooks on the h-file, sent 10.12.2026. The user gave puzzle id 681. That position was checked and does not fit the lecture, so the two examples below are checked examples of the same method.
- `[C8 L256]` Transcript: the lecture on the rook check on g1, the knight capture on h4 and the queen checks after the pawn takes, sent 10.12.2026. The user gave puzzle id 765, and Example 1 is that puzzle.
- `[C8 L259]` Transcript: the lecture on the knight check on f5, the queen capture on g5 and the rook checks, from a game of Magnus Carlsen, sent 10.12.2026. The user gave puzzle id 912, and Example 1 is that puzzle.
- `[C8 L260]` Transcript: the lecture on the knight capture on e5, the queen check on a5 and the bishop check on b5, sent 10.12.2026. The user gave puzzle id 1048, and Example 1 is that puzzle.
- `[C8 L261]` Transcript: the lecture on the bishop capture on b6, the knight capture on d6 and the knight check on e8, sent 10.12.2026. The user gave puzzle id 1104, and Example 1 is that puzzle.
- `[C8 L282]` Transcript: the lecture on Nunn vs Short, the forced sequence and the killer square on f8, sent 10.12.2026. The user gave puzzle id 1422, and Example 1 is that puzzle.
- `[C8 L306]` Transcript: the lecture on bishop takes f7, knight g5 and nd5 mate, sent 10.12.2026. The user gave puzzle id 1681, and Example 1 is that puzzle.
- `[C8 L330]` Transcript: the lecture on rook takes h7, queen h4 and the h file, sent 10.12.2026. The user gave puzzle id 10554, and Example 1 is that puzzle.
- `[C8 L350]` Transcript: the lecture on queen takes d8, rook f8 and the mate, sent 10.12.2026. The user gave puzzle id 14083, and Example 1 is that puzzle.
- `[C8 L351]` Transcript: the lecture on queen takes e5, queen c8 and rook f6, sent 10.12.2026. The user gave puzzle id 14084, and Example 1 is that puzzle.
- `[C8 L352]` Transcript: the lecture on rook takes a4, bishop a4 and queen f5, sent 10.12.2026. The user gave puzzle id 14126, and Example 1 is that puzzle.
- `[C8 L366]` Transcript: the lecture on rook takes g7, queen f7 and the back row, sent 10.12.2026. The user gave puzzle id 53, and Example 1 is that puzzle.
- `[C8 L369]` Transcript: the lecture on rook takes e3, tactical agenda and bishop f4, sent 10.12.2026. The user gave puzzle id 75, and Example 1 is that puzzle.
- `[C8 L377]` Transcript: the lecture on queen takes d7, knight c7 and rook d8 mate, sent 10.12.2026. The user gave puzzle id 127, and Example 1 is that puzzle.
- `[C8 L383]` Transcript: the lecture on knight takes f7, bishop g6 and queen g7 mate, sent 10.12.2026. The user gave puzzle id 144, and Example 1 is that puzzle.
- `[C8 L384]` Transcript: the lecture on queen takes d5, exd6 and dxc7, sent 10.12.2026. The user gave puzzle id 145, and Example 1 is that puzzle.
- `[C8 L386]` Transcript: the lecture on knight takes d5, queen trade and bishop b4, sent 10.12.2026. The user gave puzzle id 149, and Example 1 is that puzzle.
- `[C8 L387]` Transcript: the lecture on knight takes h6, queen h6 and bishop f7 mate, sent 10.12.2026. The user gave puzzle id 165, and Example 1 is that puzzle.
- `[C8 L389]` Transcript: the lecture on queen takes f7, rook c8 and rook d8 mate, sent 10.12.2026. The user gave puzzle id 176, and Example 1 is that puzzle.
- `[C8 L390]` Transcript: the lecture on bishop takes f2, knight e3 and knight d1, sent 10.12.2026. The user gave puzzle id 181, and Example 1 is that puzzle.
- `[C8 L392]` Transcript: the lecture on rook takes e7, knight d5 and bishop d6, sent 10.12.2026. The user gave puzzle id 196, and Example 1 is that puzzle.
- `[C8 L395]` Transcript: the lecture on rook takes g3, rook g6 and queen c2, sent 10.12.2026. The user gave puzzle id 211, and Example 1 is that puzzle.
- `[C8 L396]` Transcript: the lecture on bishop takes h3, knight g4 and knight f1, sent 10.12.2026. The user gave puzzle id 214, and Example 1 is that puzzle.
- `[C8 L397]` Transcript: the lecture on bishop takes f5, rook e8 and the dark squares, sent 10.12.2026. The user gave puzzle id 216, and Example 1 is that puzzle.
- `[C8 L398]` Transcript: the lecture on rook takes g6, queen h5 and the opposite bishop, sent 10.12.2026. The user gave puzzle id 218, and Example 1 is that puzzle.
- `[C8 L402]` Transcript: the lecture on rook takes a3, queen e1 and the back rank, sent 10.12.2026. The user gave puzzle id 233, and Example 1 is that puzzle.
- `[C8 L404]` Transcript: the lecture on queen takes f7, bishop d5 and bishop f7 mate, sent 10.12.2026. The user gave puzzle id 237, and Example 1 is that puzzle.
- `[C8 L408]` Transcript: the lecture on rook takes c1, bishop e6 and queen f6 mate, sent 10.12.2026. The user gave puzzle id 251, and Example 1 is that puzzle.
- `[C8 L409]` Transcript: the lecture on queen takes f4, rook h5 and the mate on h8, sent 10.12.2026. The user gave puzzle id 252, and Example 1 is that puzzle.
- `[C8 L411]` Transcript: the lecture on bishop takes c3, g5 and the piece win, sent 10.12.2026. The user gave puzzle id 256, and Example 1 is that puzzle.
- `[C8 L413]` Transcript: the lecture on queen takes f3, rook h1 and the rook shuffle, sent 10.12.2026. The user gave puzzle id 262, and Example 1 is that puzzle.
- `[C8 L416]` Transcript: the lecture on queen takes g2, knight g3 and rook h8 mate, sent 10.12.2026. The user gave puzzle id 275, and Example 1 is that puzzle.
- `[C8 L417]` Transcript: the lecture on rook takes g7, queen h6 and the mate, sent 10.12.2026. The user gave puzzle id 279, and Example 1 is that puzzle.
- `[C8 L420]` Transcript: the lecture on rook takes d6, queen g7 mate and the capture, sent 10.12.2026. The user gave puzzle id 297, and Example 1 is that puzzle.
- `[C8 L421]` Transcript: the lecture on rook takes e4, bishop g4 and the mate, sent 10.12.2026. The user gave puzzle id 298, and Example 1 is that puzzle.
- `[C8 L425]` Transcript: the lecture on queen takes f1, rook a1 and the win, sent 10.12.2026. The user gave puzzle id 310, and Example 1 is that puzzle.
- `[C8 L426]` Transcript: the lecture on queen takes g7, knight d7 and the win, sent 10.12.2026. The user gave puzzle id 315, and Example 1 is that puzzle.
- `[C8 L430]` Transcript: the lecture on rook takes e7, rook e1 and the win, sent 10.12.2026. The user gave puzzle id 325, and Example 1 is that puzzle.
- `[C8 L431]` Transcript: the lecture on knight takes f6, rook f6 and the win, sent 10.12.2026. The user gave puzzle id 331, and Example 1 is that puzzle.
- `[C8 L434]` Transcript: the lecture on bishop takes h6, queen h6 and the mate, sent 10.12.2026. The user gave puzzle id 342, and Example 1 is that puzzle.
- `[C8 L435]` Transcript: the lecture on bishop takes d7, rook d7 and the win, sent 10.12.2026. The user gave puzzle id 345, and Example 1 is that puzzle.
- `[C8 L436]` Transcript: the lecture on queen takes d4, knight f5 and the win, sent 10.12.2026. The user gave puzzle id 358, and Example 1 is that puzzle.
- `[C8 L439]` Transcript: the lecture on rook takes a4, knight f3 and the win, sent 10.12.2026. The user gave puzzle id 376, and Example 1 is that puzzle.
- `[C8 L441]` Transcript: the lecture on queen takes d7, rook e8 and the win, sent 10.12.2026. The user gave puzzle id 380, and Example 1 is that puzzle.
- `[C8 L452]` Transcript: the lecture on rook takes g5, h6 and the mate, sent 10.12.2026. The user gave puzzle id 439, and Example 1 is that puzzle.
- `[C8 L454]` Transcript: the lecture on queen takes b7, bishop d7 and the mate, sent 10.12.2026. The user gave puzzle id 446, and Example 1 is that puzzle.
- `[C8 L458]` Transcript: the lecture on queen takes f4, rook h1 and the win, sent 10.12.2026. The user gave puzzle id 482, and Example 1 is that puzzle.
- `[C8 L460]` Transcript: the lecture on queen takes e4, rook d1 and the win, sent 10.12.2026. The user gave puzzle id 489, and Example 1 is that puzzle.
- `[C8 L463]` Transcript: the lecture on queen takes d5, bishop d5 and the mate on h1, sent 10.12.2026. The user gave puzzle id 499, and Example 1 is that puzzle.
- `[C8 L464]` Transcript: the lecture on queen takes h7, rook g8 and the mate, sent 10.12.2026. The user gave puzzle id 505, and Example 1 is that puzzle.
- `[C8 L466]` Transcript: the lecture on bishop takes h2 and the mate, sent 10.12.2026. The user gave puzzle id 507, and Example 1 is that puzzle.
- `[C8 L468]` Transcript: the lecture on rook takes g7, queen g4 and the win, sent 10.12.2026. The user gave puzzle id 519, and Example 1 is that puzzle.
- `[C8 L469]` Transcript: the lecture on rook takes g5, knight g3 and the mate, sent 10.12.2026. The user gave puzzle id 520, and Example 1 is that puzzle.
- `[C8 L471]` Transcript: the lecture on queen takes f7, rook f7 and the mate, sent 10.12.2026. The user gave puzzle id 525, and Example 1 is that puzzle.

