# U127 · Liberation: free the blocked piece

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U004](../part-01/U004-pawn-moves.md) How the pawn moves and captures, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U032](../part-04/U032-pin-defence.md) Defending against pins: the pinned piece defends nothing, illusory and self-pins, [U034](../part-04/U034-skewer.md) The skewer, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U044](../part-04/U044-clearance.md) Clearance and square vacation, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U112](../part-06/U112-opening-traps.md) Opening traps, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U121](U121-calc-when-eval.md) Evaluate at the right moment: quiet positions and the horizon, [U122](U122-candidate-order.md) The candidate order: checks, then captures, then threats, [U124](U124-spices.md) The spices of a forcing move: what a forcing move must also gain, [U125](U125-last-move.md) The weakness of the last move, [U126](U126-common-squares.md) Common squares: the squares your pieces share

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *lock* → [U128](U128-lock-king.md); *open file* → [U148](../part-08/U148-rook-files.md); *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *prophylaxis* → [U154](../part-08/U154-prophylaxis.md); *simplification* → [U157](../part-08/U157-exchanges-purpose.md); *backward pawn* → [U167](../part-09/U167-backward-pawn.md); *passed pawn* → [U168](../part-09/U168-passed-pawns.md); *pawn break* → [U172](../part-09/U172-pawn-breaks.md); *bind* → [U174](../part-09/U174-struct-maroczy.md).

**Merges 41 source lessons:** C2 L31 *The Backward Pawn: Mini-Plans And Liberation*; C8 L18 *Free The Piece That Is Blocked*; C8 L49 *Add The Two L'S To The List*; C8 L60 *A Check That Is Also A Liberation*; C8 L65 *The Piece That Leaves A Square*; C8 L71 *Free The Heavy Piece*; C8 L76 *No Checks: The Capture That Frees A Line*; C8 L81 *Do Not Block Your Own Piece*; C8 L83 *Two Squares Freed By One Check*; C8 L123 *The Check That Frees The Bishop*; C8 L125 *The Capture Clears The Rank*; C8 L130 *The Bishop Steps Aside*; C8 L134 *A Knight On F3 Frees The Rook'S Rank*; C8 L147 *Force The Liberation You Need*; C8 L150 *A Double Liberation*; C8 L162 *The Sacrifice That Frees A Square For The Other Rook*; C8 L189 *The Check That Frees Your Rook*; C8 L204 *Two Pawn Moves Make The Mate*; C8 L229 *Shut Down The Liberating Pawn*; C8 L252 *The Capture That Frees The File*; C8 L265 *The Knight That Frees The Pawn*; C8 L268 *The Rook That Takes On B2*; C8 L270 *The Rook That Takes On H4*; C8 L278 *The Knight Check On D2*; C8 L280 *The Knight Capture On G6*; C8 L299 *The Knight Check On G3*; C8 L307 *The Queen Check On F7*; C8 L313 *The Queen Check On H2*; C8 L317 *The Queen Check On G7*; C8 L321 *The Queen Check On D6*; C8 L327 *The Rook Check On G8*; C8 L328 *The Queen Capture On H7*; C8 L335 *The Knight Check On G3*; C8 L343 *The Pawn Move To G3*; C8 L345 *The King Check On F2*; C8 L353 *The Pawn Move To F4*; C8 L354 *The Rook Move To F1*; C8 L391 *The Knight Move To F5*; C8 L407 *The Rook Move To F2*; C8 L410 *The Queen Check On G7*; C8 L423 *The Rook Move To D7*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The backward pawn (course 2, lecture 31)

1. A backward pawn is a target only while it cannot advance. Clamp it with pawns; put the rook on the file in front of the pawn, not behind it, when the pawn cannot move at all, and the other rook behind it; reroute the worst piece to the blockading square (reroute the piece that does nothing before you double anything; the reroute usually wins a tempo on the defence). Prophylaxis against the liberation: Kh1 first, then take; respect the liberation, since ...d5 frees him and must be met at once (make the prophylactic king move before the opponent plays the freeing pawn break). A backward pawn can be given up on purpose to open a diagonal. Limit: the bind is worth nothing if the defender can sit still. In the Nunn game 23...f5 24.h3 Ba5 25.Kh2 Qf7 would have kept the game level, and it was the rook leaving a5 rather than the pawn on d6 that lost (L31 p.12); in the Granda Zuniga game 20...h6 21.Nb5 Qc6 22.Nc3 would also have held for a while, so the d6 pawn needed help before it could be attacked (L31 p.11). `[C2 L31]`

## Liberation (course 8)

2. Pawns constrain the pieces, and other pieces constrain them too; almost every position has one piece that is boxed in. A liberation move frees a piece or a line: a pawn leaves, a piece steps aside, a blockader goes. A forcing move that liberates is worth more than its material, the freed piece then reaching the king; removing the opponent's pawn in front of the king opens a whole file and is often the whole attack. Clearance counts: a piece that leaves a square frees the square for another piece. Blockaded pawns and boxed-in bishops are the usual targets: ask what would free them. Limit: liberation is not a goal by itself; a pawn break can open a file for the opponent too and a piece that steps aside can leave a square undefended; the transcript warns that pawn moves are committal; look for the move that frees only your pieces and judge the position after the file opens. `[C8 L18]`
3. The list has three steps: checks, captures, major threats; two more letters are worth adding: liberations and locks. A liberation frees a piece or a line (a pawn break or pawn move usually does it); a lock takes an escape square away from the king. In the transcript the passed pawn could not advance at once because the opponent had checks, and the queen move to d8 freed the seventh rank instead: a quiet freeing move can be the most accurate on the board, even when not a check. Use the two letters as extra candidates, not replacements for the first three. Limit: they add candidates and candidates cost time; a player who looks for a liberating move every turn loses the thread of the plan, and many pawn moves weaken squares that can never be repaired; use the letters when a piece is visibly blocked. `[C8 L49]`
4. Lecture 60: the list of checks was long (queen f7, queen g8, queen f6, queen g6, rook f7 and knight f5); most changed nothing and were dropped fast. The knight check on f5 was also a liberation: the pawn move opened the g-file for the rooks; a move that ticks two boxes is a better candidate than one that ticks one, so put it first. The rook check on g3 came next and the mate followed on g6 or g8. A pawn is a shield in front of the king; a check that removes the shield opens the file. Limit: a check that opens a file opens it for the defender too and the checker can be taken; the transcript's line is forced; a liberation without a follow-up is only a weaker pawn structure. `[C8 L60]`
5. Lecture 65: one check was on the list, the bishop check on g2: the bishop gave itself and the rook had to take it; that rook had guarded e1 and d1, so when it took on g2 those squares were open; the new check on e1 was not available before (the weakness of the last move made it), the rook had to block on g1 and the rook capture on g1 was mate. The value of a check can be the square it empties, not the square it attacks; the new check is the point of the sacrifice. Limit: a sacrifice that pulls a defender is only good when the new check is forced; the transcript's line is a forced mate; when the defender has a choice, the emptied squares may not be reachable in time. `[C8 L65]`
6. Lecture 71: the queen check on g2 led to mass trades and an endgame, which was not wanted; the queen capture on h2 removed a piece standing in the way of the rooks, which then had the second rank, and three pieces shared g1; the rook check on g1 forced a queen to take and the rook took back; when the king took on h2 instead, the king was locked and the mate was still there. A piece in the way is a block, just like a pawn: taking it frees the heavy pieces; keep the lock while you open the line. Limit: a sacrifice to open a rank can be met by a piece that blocks and the mate may need one more move than you have; the transcript's line mates on both replies; one reply only is not enough. `[C8 L71]`
7. Lecture 76: there were no checks at all, so the captures came next; the queen took on f6, winning a rook and opening the diagonal to h8 for the bishop; the other captures were dropped (the bishop capture developed the opponent's piece, the knight capture gave the queen a way out); after the queen capture the bishop took on f6 and mated; the defender could have played on and given more material, still lost for him. A capture can win material and open a line at once: two reasons for one move. Limit: a capture that opens a line for you opens it for the defender too and the material gain may be temporary; the transcript keeps the position as won, not mated; when the defender has a resource, count the material again. `[C8 L76]`
8. Lecture 81: two checks existed, Bg8 and Rh8. The bishop check was dropped: it drove the king to h6 and blocked the rook, the opposite of a liberation. The rook check on h8 gave the queen access to g8 (a liberation, with a forced reply); the queen check on g8 then took the squares and Qxh8 was mate. A check can be bad because it blocks your own piece: name what each check frees or blocks; the forced reply made the line short. Limit: a check that blocks one piece can free another and the king's square matters more than the block; the transcript's line is a forced mate; when nothing is gained, a check that blocks is only a lost tempo. `[C8 L81]`
9. Lecture 83: only one check was available and it was still worth the time. The queen went to g6 and the pawn took it; the recapture freed two small squares, h4 for the rook and g5 for the knight; the rook check on h8 forced the king to f7, the knight reached g5, and the mate came from the square the pawn had opened. A capture that frees a square near the king is a liberation (small squares near the king decide mates); count the squares a capture frees before you give the piece. Limit: a capture that frees two squares can also free the defender's pieces and the offer may be refused; the transcript's line is forced; when the opponent can decline, the freed squares may stay closed. `[C8 L83]`
10. Lecture 123: only one check existed and it was the first move to calculate. If the king moved the queen was taken at once, so a knight had to take; that knight had stood in front of the bishop and the capture freed the bishop's diagonal; the bishop check on d5 then won the queen (the king could not go to e7). The check did two jobs: it took a square from the king and liberated the bishop; look at the piece behind the piece that must take. Limit: a freeing check can be met by a block and the bishop may be pinned; the transcript's line wins the queen; when a block exists the freed piece gains only a tempo. `[C8 L123]`
11. Lecture 125: the rook capture on g1 was the first check and the king had to take it; it made no square weak (the squares around the king were already off the board) but it cleared the rank. Two new checks appeared, the queen check on e3 and the rook check on c1; the queen check was dropped and the rook check on c1 kept because it also weakened e3; the queen check on f3 then won a piece and the checks continued. A capture can clear a line: that is a liberation and makes new checks possible. Limit: clearing a rank can also open it for the defender and your own back rank can become the weak one; the transcript's position had a defender on f8; without it the same plan can lose. `[C8 L125]`
12. Lecture 130: the check on f7 was the first move to test. If the bishop took on f7, it left its square and the rank was no longer blocked (a liberation) and a new check appeared on a8, which did not exist before; if the king took on f7 instead, the rook check on f1 came with a shared square near the king and the rook check on f8 mated. The first move was the bishop stepping aside and every reply had its own mate; a piece that leaves a line makes new checks. Limit: a stepped-aside piece can step back and the opened rank can be blocked; the transcript's line mates on both replies; when one reply holds the first check is only a check. `[C8 L130]`
13. Lecture 134: four checks were on the list; the queen checks and the capture on f1 were dropped (nothing followed and the pieces ran out); the knight check on f3 was the move: it left the opponent very few replies so the line was cheap; the knight was taken, which took the piece off the king's rank, so the rook looked along the first rank to h1, and the queen check on h1 was mate; if the king went to h1 instead, the knight took something else and the mate was the same. A knight check can free a rook's rank and set up a queen mate. Limit: a knight that lands on f3 can be taken by a pawn and the rank may still be blocked by another piece; the transcript's line mates on both replies; when the rank stays closed the check is a lost knight. `[C8 L134]`
14. Lecture 147: three checks existed and Rg8+ was dropped (it weakened f7 and nothing could reach it). The rook capture on h7 was kept: it opened the queen's diagonal and made a shared square on g7, already looked at with several pieces; if the king ignored it Rh8 mated, so the king had to take; the queen check on g7 then forced the rook to take, which freed our rook on the eighth rank, and the rook check on f8 mated. A check can force the liberation you need, not only win material: name the line you need, then find the check that opens it. Limit: a forcing check can be refused by a sacrifice and the opened line can be blocked again; the transcript's line mates at once; when the defender has a block the forcing move gains only a tempo. `[C8 L147]`
15. Lecture 150: five checks existed and four were dropped (no spice, or the pieces ran out, or the defender had two good replies). The rook check on g2 was the move: it opened two lines at once (the rook looked at g1 without the bishop in the way, and it also reached d1): a double liberation, two of our pieces gaining a line from one move. If the king went to h1 the weakness of the last move was used and the capture on f1 mated; if the bishop took on g2 the rook check on d1 forced a block and the capture mated with either queen or rook. Count the lines a move opens for several pieces, not only one. Limit: a double liberation can also open lines for the defender and the king may have a safe square; the transcript's line mates on both replies; when one reply holds the check is a lost tempo. `[C8 L150]`
16. Lecture 162: the rook capture on b2 was a check and freed the square b6 for the other rook (liberation spice). The rook was attacked, so the only follow-up was the rook move to b6, a major threat: the rook takes on b2 with check. If the knight moved, Rxb2+ won the queen; if the enemy took on b6, the queen check on b6 made a killer square and the bishop check on a4 brought more pieces in. More than one win existed and the checks were the right priority; the bishop capture on b2 was also strong, a good second choice. Limit: a sacrifice that frees a square can lose a whole rook when the follow-up fails and the freed square may be covered; the transcript's line wins material on every reply; count the replies. `[C8 L162]`
17. Lecture 189: the bishop check on g5 was tried first: no follow-up and the enemy queen could take the bishop, so it was dropped, but it showed a weak square, e7, and White wanted a piece that could reach it. The rook took the bishop on d6 with check, freeing the rook on a7 so the seventh rank and e7 were open to it: liberation (one piece moves, a second gets a new line). The same check wins a piece when the king moves and mates when the king runs to the corner; a slower plan also won: the bishop move to c5, threatening g6. Limit: the enemy does not have to take; in the checked line the pawn on c7 can take the rook on d6 and then there is no mate; the win is real but slower, so count both replies. `[C8 L189]`
18. Lecture 204: two checks were on the board, the rook check on h8 and the queen capture on g6 (the second looked crazy at first). Rh8+ was dropped: the king took the rook and the follow-up gave nothing (the enemy bishop covered h3). The queen capture on g6 was the move: the king could not take the queen and both answers lost; the enemy pawn took the queen, and that pawn having moved, the white pawn on f6 could go to f7 with check; that move was also liberation: the pawn left the diagonal so the bishop on e5 looked at h8, and h8 became a killer square; Black had one reply, the queen taking the pawn on f7, and the rook came to h8 for mate. Limit: the mate needs the enemy pawn to take on g6; here the king had no square so the capture was forced; if the enemy had another answer the queen would be lost for a pawn. `[C8 L204]`
19. Lecture 229: there were no checks and no good captures apart from Rxg7, which gave no spice, so the major threats were listed. The queen check on h6 threatened mate in one but had a flaw: the enemy had a liberating move, the pawn move to f5, which opened the enemy's lines and helped the defence (a liberating move must be counted as a resource). A better first move was the bishop move to f6: it made the same threat of mate in one and also fixed the f-pawn, so the liberation was gone; the enemy rook had to defend g7 with Rg8, the queen check on h6 followed, and the mate was there. The order mattered: shut down the liberating move first, then threaten the mate. Limit: no board image came with this lecture, so the position could not be checked and no example is taken from it; the method above is what the lecture teaches. `[C8 L229]`
20. Lecture 252: one check was on the board, the bishop check on g7 by the bishop on h6; it nearly worked (the king took the bishop, the rook took on f5, no clear follow-up); the bishop capture on e8 was dropped (no follow-up either); the rook capture on f5 was kept: it gave a rook and the pawn on g6 had to take, so the g-file opened; with the file open the bishop check on g7 worked: if the bishop took, h4 became weak (queen check on h4, block on h6, and mate); if the king went to h7 instead, g6 was free and the queen mate on g6 came at once. Limit: the bank's record for puzzle id 735 holds a different board; the FEN of that id sits one record back, in the record of puzzle 730, and the line mates there; Example 1 uses that position; the report says the same. `[C8 L252]`
21. Lecture 265: the knight check on f7 liberated the queen, giving access to h6, and created a killer common square on h6; Qxf7 was another candidate with liberation potential but less clear. After Nxf7 the queen checked on h6, the pawn advanced to f7 and the bishop joined in; Black could delay with Rg7 but the position was crushing; the pawn covered g8, so even a rook mate worked; the liberation of the pawn and the bishop along the diagonal was the key. Limit: liberation fails when the freed piece has no square; if the pawn cannot advance or the bishop has no diagonal the check only spends a piece, and the quieter check is better. `[C8 L265]`
22. Lecture 268: a threat on your queen is a reason to calculate, not to retreat: list your own forcing moves before you defend. A capture can liberate a piece (Rxb2 opens the b-file and the rook on b1 becomes active); a check can too (Qa2+ forces the rook to take on a2 and Rb1 mates). The opponent's best defence may avoid the mate and still leave a winning position (Qf8+ or Qc8+ avoids mate, yet Qc4 gives a Qf1 check); take the opponent's checks seriously, since a check that gains nothing still belongs on your list and may change the picture; even when you are material up, calculate: the queen is attacked but the attack on the king is stronger. Limit: a liberation fails when the opponent can take the piece without losing the game; if the capture does not force a recapture the piece stays blocked and the idea costs time, and the quiet defence or the direct capture is better; the second example shows the same trap from the other side: a forcing idea was missed because the plain capture was on the board. `[C8 L268]`
23. Lecture 270: not every check is worth a line: rule out the checks that create no exploitable weakness. A check that drags the king away can liberate a diagonal (Rh1+ forces Kxh1 and the h-file opens); the forced reply can be the move that liberates your piece (Rxh4 forces gxh4 and the diagonal opens for the bishop); the last check is mate (Bf4 on the diagonal the pawn move opened). Test both replies and count the opponent's best defence: the king may have one square that keeps the mate off. Limit: a drag fails when the defender can stay and still cover the square; if the check does not force the defender to move the weakness is not real and the check only loses time; the second example shows the same trap from the other side. `[C8 L270]`
24. Lecture 278: when the king is caged, a check that liberates a piece is stronger than a check that only attacks. Nd2+ checks the king and liberates the rook on e1 (blocked before); after Nd2+ it takes on e1 with mate; Qxe1+ is also mate, so the defender cannot choose; the weakness of the last move crept in (e1 left undefended), and covering the escape square (e2) is part of the mate. Limit: a liberation only works if the freed piece really mates; if the defender can cover the square or give a check first the piece stays blocked. `[C8 L278]`
25. Lecture 280: priming: imagine the knight gone and the bishop would pin the piece on h6; a knight move can liberate a bishop across a whole diagonal. Nf7+ fails because the rook takes (the pin is not enough); Nxg6+ actually liberates the h-file; after hxg6, Qh6+ forces Bh7 and Qxg7# mates because the bishop on g7 is pinned. Limit: a liberation only works if the freed line really reaches the king; if the opponent can block or move the pinned piece, the knight sacrifice only loses material. `[C8 L280]`
26. Lecture 299: Ng3+ liberates access down the h-file to h1; the knight is pinned, so taking it loses the queen; Qh3+ is prioritised because it is near the king and cuts escape squares; after Qxg3+, Kh1, Rh4+ Nxh4 Qxe3 wins material. A check that liberates a file is stronger than a check that only attacks; the opponent's queen is unprotected, so hitting it is a major threat. Limit: a liberation only works if the freed file really reaches the king; if the opponent can block or move the king the check only spends time. `[C8 L299]`
27. Lecture 307: Qxf7+ liberates the e-file; Rxf7+ Kh8 Ng6+ is crushing (after Kh8, Ng6+ wins); a check that liberates a file is very strong; the king is in a cage and the checks are forced; the opponent resigned. Limit: it only works if the file really reaches the king; if the opponent can block or move the king the check only spends time. `[C8 L307]`
28. Lecture 313: Qxh2+ liberates access along the h-file; a candidate killer common square (h4) is visible (bishop + queen); after Kxh2 Rh6+ Kg3 Bh4+ Kh3 Bxf2++ mates; Bf2 mate is the final blow (a double check); the pawns control the escape square g2; liberation and killer common squares work together. Limit: a liberation only works if the freed file really mates; if the opponent can block or move the king the check only spends time. `[C8 L313]`
29. Lecture 317: Qxg7+ Rxg7 Rf8+ Rg8 Rfxg8+ mates; Qxg7+ liberates the f-file (access to f8) and Rf8+ is the follow-up. `[C8 L317]`
30. Lecture 321: Qb8+ Rc8 Qd6+ Bxd6 Rd7# mates; Qb8+ liberates the diagonal (rook access to d7); a check that liberates a piece is very strong; Rd7# is the final blow. Limit: it only works if the freed piece really mates; if the king can escape or block the check only spends time. `[C8 L321]`
31. Lecture 327: Rg8+ Nxg8 (or Kxg8 2.Qxe8#) Qg7# mates; Rg8+ liberates the g-file; Kxg8 loses to Qxe8#. `[C8 L327]`
32. Lecture 328: Qxh7+ Kxh7 Rh2# mates; Qxh7+ liberates the h-file and Rh2# is the final blow. `[C8 L328]`
33. Lecture 335: Ng3+ hxg3 Rh5+ mates (black to play); Ng3+ liberates the h-file and Rh5+ is the final blow; White has no good move. `[C8 L335]`
34. Lecture 343: g3 is a quiet move (it liberates the bishop) and threatens mate in one; a quiet move can be stronger than a check; the king is in a cage and the threat is forced; a liberation can be silent. Limit: a quiet move only works if the threat is real; if the opponent can block or move the king the move only spends time; the second example shows a failing quiet move. `[C8 L343]`
35. Lecture 345: Kf2+ Qxb3 Ng5+ hxg5 Qh8# mates (black to play); Kf2+ liberates the h-file and Ng5+ is the follow-up; White has no good move. `[C8 L345]`
36. Lecture 353: f4 Bxf4 Nxf4 Qxf4 Qxf4 exf4 Bf8 (white to move, no good move); f4 liberates the f8 square and Bxf4 is the follow-up; a pawn move can be stronger than a check. Limit: a pawn move only works if the threat is real; if the opponent can block or move the king the move only spends time; the second example shows a failing pawn move. `[C8 L353]`
37. Lecture 354: Rf1 Nc7 (e3 Rxf6 Qa1+ Rf1+ Qf6 Qxf6+ Ke8 Qf8+) Rxf6 Qc1+ Rf1+ Qg5 Qxg5+ Ke8 Qe7+ wins; Rf1 is a major threat and Qe7+ is the final blow; a major threat can be stronger than a check. Limit: a major threat only works if the opponent cannot defend; if the opponent can block or move the king the threat only spends time. `[C8 L354]`
38. Lecture 391: Nf5 (1...exf5 or Nxd7 Qh2+) wins; Nf5 is a major threat (mate in two) and Qh2+ is the follow-up. `[C8 L391]`
39. Lecture 407: Rf2 Rg2 Rf1+ Rg1 Qe4++ mates (black to play); Rf2 is a major threat (not a check) and Qe4++ is the final blow. `[C8 L407]`
40. Lecture 410: Qg7+ Kxg7 Rfxf7+ Kh8 Rh7+ Kg8 Rbg7++ mates; Qg7+ is a check that creates a weakness and Rbg7++ is the final blow; a check that creates a weakness is very strong. Limit: it only works if the weakness is exploitable; if the opponent can cover the square or give a check first the check only spends time. `[C8 L410]`
41. Lecture 423: Rd7+ Bxd7 Qe7+ Kg8 Qf7+ Kh8 Qxh7 mates; Rd7+ is a check that creates a weakness and Qxh7 is the final blow. `[C8 L423]`

## Examples

### Example 1 · three attackers, one defender `[C2 L31]`

```text
  Position:  1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Be3 e5
             7.Nb3 Be7 8.Be2 0-0 9.0-0 Nbd7 10.a4 b6 11.f3 Bb7 12.Rf2
             Qc7 13.Bf1 Rfb8 14.Nc1 Nc5 15.Rd2 Ne6 16.N1a2 Nd4 17.Nb4
             Rd8 18.Kh1 a5 19.Nd3 Ne6 20.Nf2 Nd7.
  Line:      21.Nb5 Qb8 22.Nxd6 and Black resigned; 22...Ndc5 23.Nxb7
             Qxb7 24.b3 left White a pawn up with the bind (1-0).
  Idea:      The battery Rf2-d2, the reroute Na2-b4-d5 and the prophylactic
             Kh1 all served the d6 pawn; when the defender on d7 left,
             the pawn fell in one move (L31 p.8).
  Source:    Carlsen v Julio Ernesto Granda Zuniga, Turin Olympiad 2006,
             round 11 (1-0)
```

### Example 2 · the knight on the hole `[C2 L31]`

```text
  Position:  1.e4 c5 2.Nf3 d6 3.d4 Nf6 4.Nc3 cxd4 5.Nxd4 a6 6.Be3 e5
             7.Nf3 Be7 8.Bc4 0-0 9.0-0 Be6 10.Bb3 Nc6 11.Qe2 Na5
             12.Rfd1 Nxb3 13.cxb3 Qe8 14.Ne1 h6 15.Nc2 Qd7 16.Nb4 Rfc8
             17.f3 Bd8 18.Rd3 a5 19.Nbd5 Nxd5 20.Nxd5 a4 21.bxa4 Rxa4
             22.b3 Ra6 23.Rad1 Ra5 24.Nb6 Bxb6 25.Bxb6 Ra6 26.Rxd6 Qe7
             27.Qb2 Qg5 28.a4 h5 29.a5 h4 30.b4 Raa8 31.Qd2 Qxd2
             32.R1xd2 Rc4 33.Bc5 Rc8 34.Rb6 Rc7 35.Kf2 Kh7 36.Bd6 Rd7
             37.Ke3 f6.
  Line:      38.Bxe5! fxe5 39.Rxe6 Rxd2 40.Kxd2 Rxb4 41.Rxe5 and after
             45.Kb4 Black resigned, two pawns down with an outside passed
             pawn against him (1-0).
  Idea:      cxb3 freed c2 for the knight, the knight took d5, and the
             by-product was a queenside majority that decided the rook
             ending (L31 p.10, p.14).
  Source:    Carlsen v John Nunn, Youth v Experience 2006, round 7 (1-0)
```

### Example 3 · The pawn in front of the king `[C8 L18]`

```text
  Position:  White: Kg1, Qh4, Rg3, Rh3, Bd2, pawns b2, c2, e4, f6, g2, h2.
             Black: Kh7, Qd7, Re6, Rb7, Bb3, Bf8, Nb4, pawns a5, d6, e5, f7,
             g7, h6. White to move.
  Line:      1.Bxh6 gxh6 2.Qxh6+ Bxh6 3.Rg7+ Kh8 4.Rxh6#. The bishop takes
             the pawn, and the h-file becomes the road for both rooks.
  Idea:      The pawn on h6 was the barrier, and every white piece then uses
             the file it opened. The queen and the bishop are given to pull
             the defenders away, and the second rook mates.
  Source:    Resource file, puzzle 342, Mitkov-Summermatter 1991. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 4 · The square the rook left `[C8 L18]`

```text
  Position:  White: Kg2, Qd5, Rd8, Bc4, pawns a4, e3, f2, g3, h2. Black: Kh7,
             Qc1, Rg7, Nb3, pawns a5, b6, e4, f5, g6, h4. White to move.
  Line:      1.Rh8+ Kxh8 2.Qd8+ Kh7 3.Qxh4#. The rook gives itself on h8, and
             the queen takes the square the rook has just left.
  Idea:      A cleared square is a freed square. The move that looks like a
             loss opens the eighth rank, and the queen uses it with check. Look
             at the square behind the piece you are ready to give.
  Source:    Resource file, puzzle 9093, Finegold-Knoppert 1991. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 5 · The quiet rook move `[C8 L49]`

```text
  Position:  White: Ke2, Rd1, Rd7, pawns a5, e3, f4, g3. Black: Ke4, Rc4, Rg7,
             pawns a7, b4, d6, e7, f5. White to move.
  Line:      1.Rc7 Rc2+ 2.Rxc2 e5 3.Rc4#. The rook goes to c7, black gives a
             check, and White mates on c4.
  Idea:      The first move is neither a check nor a capture. It puts the rook
             on the seventh rank, and the mate comes on c4 after the check is
             answered. A quiet move that frees a rank is a candidate.
  Source:    Resource file, puzzle 10392, Keene-Mortensen 1983. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 6 · The bishop on f5 `[C8 L49]`

```text
  Position:  White: Kg3, Bc2, Nc5, pawns e6, f6, h3. Black: Kf8, Nc3, pawns
             a2, b5, c6, f7, g5. White to move.
  Line:      1.e7+ Ke8 2.Bf5 Ne4+ 3.Nxe4 a1=Q 4.Nd6#. The pawn checks, the
             bishop goes to f5, and the knight mates on d6.
  Idea:      The bishop move frees the e4 square for the knight, and the mate
             arrives before the new black queen can help. A quiet move can free
             the square another piece needs.
  Source:    Resource file, puzzle 624, Zaichik-Markzon 2003. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 7 · The knight on g5 `[C8 L60]`

```text
  Position:  White: Ke2, Re8, Nd6, Ne6, pawns e3, h2. Black: Kh7, Rb6, Bf6,
             Ng4, pawns a2, b2, b7, g6, g7. White to move.
  Line:      1.Ng5+ Kh6 2.Rh8+ Kxg5 3.h4#. The knight checks on g5, the rook
             checks on h8, and the pawn mates on h4.
  Idea:      The knight moves off e6 and opens the e-file for the rook, and the
             king is dragged to the pawn. The check that frees the file is the
             one that wins.
  Source:    Resource file, puzzle 1194, a mate in three by Tarrasch. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 8 · The rook on e1 `[C8 L60]`

```text
  Position:  White: Kb1, Qb7, Rg1, Bg5, pawns a2, d4, f6, g4. Black: Ke6, Qc4,
             Rh8, Ng6, pawns a6, b6, d3, d6. White to move.
  Line:      1.Re1+ Ne5 2.d5+ Qxd5 3.Qe7#. The rook checks on e1, the knight
             blocks on e5, and the pawn check on d5 clears the way.
  Idea:      The check forces a block, the pawn move opens the diagonal, and the
             queen mates on e7. The pawn move is the liberation, and it comes
             with a check.
  Source:    Resource file, puzzle 9027, Bareev-Gavrikov 1987. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 9 · The king on h5 `[C8 L65]`

```text
  Position:  White: Kg3, Qc6, pawns a3, c3, f4. Black: Kg6, Rd2, Nf6, pawns a7,
             b6, f5, g4, h2. Black to move.
  Line:      1...Kh5 2.Qxf6 h1=N#. The king steps to h5, White takes the knight
             on f6, and the pawn promotes to a knight and mates on h1.
  Idea:      The king move empties g6 and lets the h-pawn run, and the new
             knight mates on h1. A piece that leaves a square can be the whole
             idea.
  Source:    Resource file, puzzle 22, Yates-Alekhine 1927. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 10 · The king on f8 `[C8 L65]`

```text
  Position:  White: Ke7, Qd5, pawns a6, b5, g4, h2. Black: Kg6, Ra1, Ra4,
             pawns e4, f7. White to move.
  Line:      1.Kf8 Rf1 2.Qe5 Rxa6 3.Qg7#. The king steps to f8, black plays
             rook f1, and the queen mates on g7.
  Idea:      The king gets out of the way of its own queen, and the mate comes
             on the square the queen can now reach. A quiet king move is often
             the last move of the list to be checked.
  Source:    Resource file, puzzle 9113, Hellers-Lobron 1988. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 11 · The bishop on g8 `[C8 L71]`

```text
  Position:  White: Kc1, Qf2, Rf1, Bb3, Bd4, Ng6, pawns a2, b2, c2, e4, h4.
             Black: Kh7, Qd3, Ra8, Rc8, Bg7, Ne8, pawns a7, b7, d6, h5. White
             to move.
  Line:      1.Bg8+ Kxg8 2.Ne7+ Kh8 3.Qf8+ Kh7 4.Qf5+ Kh6 5.Ng8#. The bishop
             checks on g8 and is taken, and the knight mates on g8 at the end.
  Idea:      The bishop clears the diagonal and the knight comes back to the
             same square to mate. The checks take the king's squares one by
             one.
  Source:    Resource file, puzzle 703, Adorjan-Velimirovic 1976. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 12 · The rook on f4 `[C8 L71]`

```text
  Position:  White: Kg1, Qg8, Rf3, Ne8, pawns c3, f5, g2, h3. Black: Kh4, Qh6,
             Ra8, Na6, pawns c6, d5, f7, g5, h7. White to move.
  Line:      1.Rf4+ Kh5 2.Nf6+ Qxf6 3.Qxh7+ Qh6 4.Qxf7+ Qg6 5.Qxg6#. The rook
             checks on f4, the king goes to h5, and the queen mates on g6.
  Idea:      The rook check pushes the king to the edge, and the queen uses the
             squares the king has left. The free rook is the whole attack.
  Source:    Resource file, puzzle 829, Yates-Wahltuch 1922. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 13 · The bishop on c5 `[C8 L76]`

```text
  Position:  White: Ke1, Qe6, Rd1, Rh1, Bd4, Nc3, Ng5, pawns a2, b2, c2, e4,
             g2, h2. Black: Kd8, Qc7, Ra8, Rf8, Bg7, Bc8, Nd7, Ne8, pawns a7,
             b7, c6, g6, h7. White to move.
  Line:      1.Bc5 Qa5 2.Qe7+ Kc7 3.Qd6+ Nxd6 4.Ne6+ Kb8 5.Bxd6+ Qc7
             6.Bxc7#. The bishop takes on c5, and the mate comes on c7.
  Idea:      The bishop capture closes the queen's squares and opens the road
             for the knight, and the last capture mates. The material comes
             with the attack.
  Source:    Resource file, puzzle 6695, Barczay-Spiridonov 1980. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 14 · The rook on h7 `[C8 L76]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The capture on h7 drags the king out, and the pieces are given to
             keep it there. The pawn mate on g5 is the last move.
  Source:    Resource file, puzzle 1741, Rombaldoni-Barillaro 2008. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 15 · The queen on f7 `[C8 L81]`

```text
  Position:  White: Kg1, Qh5, Rc1, Re1, Bd3, Ne5, pawns a3, b2, d4, f2, g2, g3.
             Black: Kg8, Qd6, Rc8, Rd8, Bf6, Bb7, Nc7, pawns a7, b5, e6, g7,
             h6. White to move.
  Line:      1.Qf7+ Kh8 2.Ng6+ Kh7 3.Ne7+ Be4 4.Bxe4+ Kh8 5.Qg6 Bxe7
             6.Qh7#. The queen checks on f7, the knight comes in, and the queen
             mates on h7.
  Idea:      The queen takes the squares around the king, and the knight joins.
             The mate is on h7, the square the king cannot use.
  Source:    Resource file, puzzle 14040, Hodgson-Trevelman 1995. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 16 · The queen on f6 `[C8 L81]`

```text
  Position:  White: Kf3, Qg6, Rg1, Rh8, Nd1, pawns d4, e3, f4. Black: Kf8,
             Qa2, Re7, Bg8, Nf6, pawns a7, b5, c6, d5, g7. White to move.
  Line:      1.Qxf6+ gxf6 2.Rhxg8+ Kf7 3.f5 Qe2+ 4.Kxe2 Rxe3+ 5.Nxe3 Ke7
             6.R1g7+ Kd6 7.Rd8#. The queen is given on f6, and the rook mates
             on d8.
  Idea:      The queen offer opens the g-file, and the rooks use it. The mate
             comes on the eighth rank after the king walks to d6.
  Source:    Resource file, puzzle 14256, Miles-Upton 1982. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 17 · The queen on h5 `[C8 L83]`

```text
  Position:  White: Kg1, Qg6, Ra1, Rd1, Bc1, Be6, pawns a2, c4, f2, g2, h3.
             Black: Kh8, Qc7, Rf6, Ra8, Bb4, Nb7, Nb8, pawns a6, b6, c6, g5,
             g7. White to move.
  Line:      1.Qh5+ Rh6 2.Qe8+ Bf8 3.Qxf8+ Kh7 4.Bg8+ Kg6 5.Qe8+ Kf5 6.g4+
             Kf6 7.Qe6#. The queen checks on h5, the rook blocks on h6, and the
             queen mates on e6.
  Idea:      The first check takes the h-file and the block closes the king.
             The pawn move g4 gives a check and takes a square, and the queen
             mates on e6.
  Source:    Resource file, puzzle 14279, Nunn-Tarik 1982. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 18 · The queen on f7 `[C8 L83]`

```text
  Position:  White: Kg1, Qd5, Ra1, Re4, Bc4, pawns a2, b2, f2, g2, h2. Black:
             Kg8, Qg5, Ra8, Rf8, Bc8, Nf5, pawns a7, b7, d6, f7, g7, h7.
             White to move.
  Line:      1.Qxf7+ Rxf7 2.Re8#. The queen is given on f7, the rook takes
             her, and the rook mates on e8.
  Idea:      One capture frees the eighth rank and pulls the f8 rook away, so
             the e8 square is open for the mate. Two gains from one move.
  Source:    Resource file, puzzle 10555, Euwe-Van Mindeno 1927; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 19 · The bishop on d6 `[C8 L123]`

```text
  Position:  White: Kg1, Qh7, Rb1, Re1, Bf4, Ng5, pawns a3, c3, d4, f2, g2.
             Black: Kf8, Qc4, Ra8, Rd8, Bf6, Bc8, pawns a7, b7, f5, f7, g6.
             White to move.
  Line:      1.Bd6+ Rxd6 2.Qh6+ Bg7 3.Nh7+ Kg8 4.Re8+ Bf8 5.Rxf8#. The bishop
             checks on d6 and is taken, and the rook mates on f8.
  Idea:      The bishop offer opens the rook's line to e8, and the mate comes on
             f8. The piece that takes leaves the line free.
  Source:    Resource file, puzzle 14379, Filip-Sliwa 1954; first used in L73.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 20 · The queen on c6 `[C8 L123]`

```text
  Position:  White: Ke2, Qh6, pawns a6, c4, d3, e4. Black: Ka7, Qe7, pawns b6,
             c7, e5, h4. White to move.
  Line:      1.Qc6 Kxa6 2.Qa8#. The queen goes to c6, the king takes the pawn
             on a6, and the queen mates on a8.
  Idea:      The quiet move takes the a8 square, and the king must take the
             pawn. The square that opens is the mating square.
  Source:    Resource file, puzzle 10559, Svidler-Ivanchuk 2008; first used in
             L56. FEN and line checked with python-chess; mate confirmed.
```

### Example 21 · The queen on f7 `[C8 L125]`

```text
  Position:  White: Kg1, Qd5, Ra1, Re4, Bc4, pawns a2, b2, f2, g2, h2. Black:
             Kg8, Qg5, Ra8, Rf8, Bc8, Nf5, pawns a7, b7, d6, f7, g7, h7.
             White to move.
  Line:      1.Qxf7+ Rxf7 2.Re8#. The queen is given on f7, the rook takes
             her, and the rook mates on e8.
  Idea:      The queen takes the pawn and the capture pulls the f8 rook away, so
             the back rank is clear. The mate is on e8.
  Source:    Resource file, puzzle 10555, Euwe-Van Mindeno 1927; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 22 · The rook on f7 `[C8 L125]`

```text
  Position:  White: Kh1, Qe5, Rf1, Rg4, pawns d4, g2. Black: Kh7, Qe7, Ra5,
             Bd5, pawns a7, b6, e6, g6. White to move.
  Line:      1.Rf7+ Qxf7 2.Rh4+ Kg8 3.Qh8#. The rook checks on f7, the queen
             takes it, and the second rook checks on h4.
  Idea:      The first capture clears the seventh rank and pulls the queen away,
             and the mate comes on h8. The cleared line is the point.
  Source:    Resource file, puzzle 9006, Akobian-Lugo 2005; first used in L51.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 23 · The queen on h2 `[C8 L130]`

```text
  Position:  White: Kc1, Qh7, Rf1, Nc3, Nd4, pawns a2, b2, c2, g4. Black: Ke5,
             Qd8, Rc4, Re8, Bd7, pawns a7, b7, d6, e6, f7, g6. White to move.
  Line:      1.Qh2+ Kxd4 2.Qxd6+ Ke3 3.Qd3#. The queen checks on h2, the king
             takes the knight, and the queen mates on d3.
  Idea:      The queen takes the squares one at a time, and the mate comes when
             the king has nowhere to go. Every reply is forced.
  Source:    Resource file, puzzle 1389, Adorjan-Ostojic 1974; first used in
             L56. FEN and line checked with python-chess; mate confirmed.
```

### Example 24 · The rook on f7 `[C8 L130]`

```text
  Position:  White: Kh1, Qe5, Rf1, Rg4, pawns d4, g2. Black: Kh7, Qe7, Ra5,
             Bd5, pawns a7, b6, e6, g6. White to move.
  Line:      1.Rf7+ Qxf7 2.Rh4+ Kg8 3.Qh8#. The rook checks on f7, the queen
             takes it, and the second rook checks on h4.
  Idea:      The first check opens the rank and the second takes the king's
             square, and the mate comes on h8.
  Source:    Resource file, puzzle 9006, Akobian-Lugo 2005; first used in L51.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 25 · The queen on e7 `[C8 L134]`

```text
  Position:  White: Kg1, Qe3, Bf4, Nf5, pawns c5, d4, f2, g2, h2. Black: Kf7,
             Qc6, Rh8, Be1, Ba6, pawns b5, d5, f6, g7, h7. White to move.
  Line:      1.Qe7+ Kg6 2.g4 Bxf2+ 3.Kxf2 Rg8 4.Nh4#. The queen checks on e7,
             the pawn takes a square, and the knight mates on h4.
  Idea:      The queen check forces the king to g6, and the pawn takes the last
             square before the knight mates. The lock is kept.
  Source:    Resource file, puzzle 1349, Gormally-Gourlay 2005; first used in
             L54. FEN and line checked with python-chess; mate confirmed.
```

### Example 26 · The rook on g7 `[C8 L134]`

```text
  Position:  White: Kf2, Rc7, Nh5, pawns a2, b2, d4, g3, h4. Black: Kg6, Re4,
             Nh6, pawns a7, d5, e6, g7. White to move.
  Line:      1.Rxg7+ Kxh5 2.Rg5#. The rook takes on g7 with check, the king
             takes the knight on h5, and the rook mates on g5.
  Idea:      The knight gives itself so the rook can mate next to the king. The
             piece that leaves the rank is the point.
  Source:    Resource file, puzzle 10538, Amura-Bulcourf 1996; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 27 · The rook on h7 `[C8 L147]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The capture forces the king to take and opens the h-file, and the
             checks keep it on the edge. The pawn gives the mate.
  Source:    Resource file, puzzle 1741, Rombaldoni-Barillaro 2008; first used
             in L76. FEN and line checked with python-chess; mate confirmed.
```

- Example 2 - The Rook On F7 `[C8 L147]` is the same position and line as U123 Example 52 ([U123](U123-best-check.md)).
### Example 28 · The queen on f7 `[C8 L150]`

```text
  Position:  White: Kg1, Qd5, Ra1, Re4, Bc4, pawns a2, b2, f2, g2, h2. Black:
             Kg8, Qg5, Ra8, Rf8, Bc8, Nf5, pawns a7, b7, d6, f7, g7, h7.
             White to move.
  Line:      1.Qxf7+ Rxf7 2.Re8#. The queen is given on f7, the rook takes
             her, and the rook mates on e8.
  Idea:      The capture opens the eighth rank for the rook and takes the pawn
             at once. Two lines from one move.
  Source:    Resource file, puzzle 10555, Euwe-Van Mindeno 1927; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 29 · The rook on g1 `[C8 L150]`

```text
  Position:  White: Kd2, Ra1, Rh1, Bh5, Nf5, pawns c2, d4, e5. Black: Kg5, Ra7,
             Rf8, Bc6, Na4, pawns b4, c4, d5. White to move.
  Line:      1.Rhg1+ Kxh5 2.Rg2 c3+ 3.Ke3 Rxf5 4.Rh1#. The rook checks on g1,
             the king takes on h5, and the rooks finish on h1.
  Idea:      The first check opens the g-file and pushes the king to the edge,
             and the second rook mates on h1. Two lines, two rooks.
  Source:    Resource file, puzzle 385, Tseshkovsky-Gukasian 2002; first used in
             L54. FEN and line checked with python-chess; mate confirmed.
```

### Example 30 · The queen on f7 `[C8 L162]`

```text
  Position:  White: Kg1, Qh5, Rc1, Re1, Bd3, Ne5, pawns a3, b2, d4, f2, g2, g3.
             Black: Kg8, Qd6, Rc8, Rd8, Bf6, Bb7, Nc7, pawns a7, b5, e6, g7,
             h6. White to move.
  Line:      1.Qf7+ Kh8 2.Ng6+ Kh7 3.Ne7+ Be4 4.Bxe4+ Kh8 5.Qg6 Bxe7
             6.Qh7#. The queen checks on f7, the knight comes in, and the queen
             mates on h7.
  Idea:      White gives material and frees squares with each check, and a new
             piece joins every time. The mate is on h7.
  Source:    Resource file, puzzle 14040, Hodgson-Trevelman 1995; first used in
             L81. FEN and line checked with python-chess; mate confirmed.
```

### Example 31 · The queen on e7 `[C8 L162]`

```text
  Position:  White: Kg1, Qe3, Bf4, Nf5, pawns c5, d4, f2, g2, h2. Black: Kf7,
             Qc6, Rh8, Be1, Ba6, pawns b5, d5, f6, g7, h7. White to move.
  Line:      1.Qe7+ Kg6 2.g4 Bxf2+ 3.Kxf2 Rg8 4.Nh4#. The queen checks on e7,
             the king goes to g6, and the pawn takes a square with g4.
  Idea:      The pawn move g4 takes a square and the knight mates on h4. Black
             gives a check and the attack still wins.
  Source:    Resource file, puzzle 1349, Gormally-Gourlay 2005; first used in
             L54. FEN and line checked with python-chess; mate confirmed.
```

### Example 32 · The rook takes the bishop on d6 `[C8 L189]`

```text
  Position:  White: Kh2, Ra7, Rd5, Be3, pawns e4, f2, g3, h4. Black: Kf6, Qg4,
             Bd6, pawns c7, e5, f5, g6, h7. White to move.
  Line:      1.Rxd6+ Kg7 2.Rxc7+ Kh8 3.Rd8#. The rook takes the bishop on d6
             with check, the other rook takes on c7, and the first rook mates
             on d8.
  Idea:      The check on d6 frees the rook on a7, and the seventh rank opens
             for it. The last move mates on d8 with the rook that started the
             attack.
  Source:    Transcript position, board image sent 10.12.2026. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L189]` is the same position and line as U031 Example 49 ([U031](../part-04/U031-pin-exploit.md)).
### Example 33 · The queen takes on g6 `[C8 L204]`

```text
  Position:  White: Kg1, Rf1, Rh3, Qg5, Be5, pawns a2, b3, d3, f6, g2, h2.
             Black: Kg8, Qf8, Ra8, Re8, Bc8, pawns a5, b5, c5, f7, g6. White
             to move.
  Line:      1.Qxg6+ fxg6 2.f7+ Qxf7 3.Rh8#. The queen takes on g6 with
             check, the pawn takes it, and the pawn goes to f7 with check.
  Idea:      The queen capture pulls the f-pawn to g6 and empties f7. The pawn
             check on f7 also clears the long diagonal, so the bishop on e5
             covers h8, and the rook mates there.
  Source:    Transcript position, board image sent 10.12.2026. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Rook Goes To F1 `[C8 L204]` is the same position and line as U023 Example 31 ([U023](../part-03/U023-loose-pieces.md)).
### Example 34 · The queen on b3 `[C8 L229]`

```text
  Position:  White: Kh2, Qg3, Re7, Nh6, pawns f2, g2, h3. Black: Kh8, Qa4, Re8,
             Nh5, pawns a5, b4, g7, h7. White to move.
  Line:      1.Qb3 Qxb3 2.Rxe8+ Qg8 3.Rxg8#. The queen offers herself on b3,
             the queen takes, and the rook mates on g8.
  Idea:      The queen offer pulls the defender off the eighth rank, and the
             rook takes the rank. The enemy has no other answer, so the order
             of the moves is safe.
  Source:    Resource file, puzzle 1432, Nunn-Miroslaw 1987; first used in L62.
             FEN and line checked with python-chess; mate confirmed.
```

- Example 2 - The Bishop On D6 `[C8 L229]` is the same position and line as U023 Example 30 ([U023](../part-03/U023-loose-pieces.md)).
### Example 35 · The rook on f5 `[C8 L252]`

```text
  Position:  White: Kg1, Qg3, Rf1, Bf7, Bh6, pawns a2, c2, g2, h3. Black: Kh8, Qd8, Re8, Bf5, Bf6,
             pawns b4, b7, e5, e7, g6. White to move.
  Line:      1.Rxf5 gxf5 2.Bg7+ Bxg7 3.Qh4+ Bh6 4.Qxh6#. The rook takes on f5 and the pawn takes it.
             The bishop checks on g7 and the bishop takes it, and the queen mates on h6 after the
             block on h6.
  Idea:      The rook capture on f5 gave up a rook and opened the g-file. The bishop check on g7
             pulled the bishop off h6, and the h-file opened for the queen. One capture made two
             lines.
  Source:    Resource file, puzzle id 735 given by the user. The bank keeps the FEN and the hint for
             that line one record back, at puzzle 730, game Szabo-Zawadzki, Los Llanos 2004. FEN and
             line checked with python-chess; mate confirmed.
```

- Example 2 - The Rook On G3 `[C8 L252]` is the same position and line as U049 Example 5 ([U049](../part-04/U049-undermining.md)).
### Example 36 · The knight on f7 `[C8 L265]`

```text
  Position:  White: Kg1, Qf4, Ra1, Rd1, Bb2, Ng5, pawns b3, c4, f6, g2, h3.
             Black: Kg8, Qe8, Ra8, Rg8, Ba4, pawns a6, b7, c7, e6, f7, h5.
             White to move.
  Line:      1.Nxf7+ Qxf7 2.Qh6+ Qh7 3.f7+ e5 4.Bxe5+ Rg7. The knight takes
             on f7 with check, the queen takes, the queen checks on h6, the
             pawn advances, and the bishop checks on e5.
  Idea:      Knight takes f7 liberated the queen and the pawn at once. The
             pawn covered g8 and the bishop joined the net. Liberation of two
             pieces is the spice.
  Source:    Resource file, puzzle id 1285. FEN and line checked with
             python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L265]` is the same position and line as U031 Example 55 ([U031](../part-04/U031-pin-exploit.md)).
### Example 37 · The rook that takes on b2 `[C8 L268]`

```text
  Position:  White: Ka1, Qc5, Rb1, Bd2, Nd4, pawns a3, b2, e3, f2, g5, h2.
             Black: Kg8, Qe6, Rs b3, b8, Nc3, pawns a7, f5, g7, h7. Black to
             move.
  Line:      1...Rxb2 2.Rxb2 Qa2+ 3.Rxa2 Rb1#. Black takes on b2, white
             recaptures, black checks on a2, white takes, and black mates on
             b1.
  Idea:      The queen was attacked, but the capture on b2 liberated the
             b-file. The check on a2 liberated the rook, and Rb1 mated. Do
             not panic when the queen is attacked; calculate the liberation.
  Source:    Resource file, puzzle 1297, EUCup Berlin 1996. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L268]` is the same position and line as U031 Example 55 ([U031](../part-04/U031-pin-exploit.md)).
### Example 38 · The rook that takes on h4 `[C8 L270]`

```text
  Position:  White: Kg1, Qc2, Rf1, Ns c3, g2, pawns a2, b2, d4, e5, g3.
             Black: Kf7, Qf6, Rs a8, h3, Bg5, pawns a7, b7, c6, d5, g6, g7.
             Black to move.
  Line:      1...Rh1+ 2.Kxh1 Qxf1+ 3.Kh2 Rh8+ 4.Nh4 Rxh4+ 5.gxh4 Bf4#. Black
             checks on h1, white takes, black checks on f1, white goes to h2,
             black checks on h8, white's knight takes on h4, black recaptures,
             and bishop f4 mates.
  Idea:      Rook h1 dragged the king from g1 and opened the h-file. Rook
             takes h4 forced gxh4 and opened the diagonal. Bishop f4 mated.
             Do not panic; calculate the drag.
  Source:    Resource file, puzzle 1309, 14th Chigorin Memorial 2006. FEN
             and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L270]` is the same position and line as U031 Example 55 ([U031](../part-04/U031-pin-exploit.md)).
### Example 39 · the knight checks on d2 `[C8 L278]`

```text
  Position:  White: Kf1, Qf3, Rs d1, e1, Bs b3, c7, Na3, pawns a2, b2, c3, d5,
             g2, h3. Black: Kg8, Qh4, Rs e8, f8, Bs b7, c5, Ne4, pawns a6, b5,
             f5, g5, h7. Black to move.
  Line:      1...Nd2+ 2.Rxd2 Qxe1#.
  Idea:      The king was already caged, so Nd2+ was decisive: it checked the
             king and liberated the rook to e1. After Rxd2, Qxe1+ (or Rxe1+)
             mated, and e2 was covered. The weakness of the last move had left
             e1 undefended.
  Source:    Resource file, puzzle 1383, Stoliarov-Gufeld, Kiev 1958. FEN and
             line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L278]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 40 · the knight captures on g6 `[C8 L280]`

```text
  Position:  White: Kg1, Qc1, Rs a1, e2, Bs b2, h3, Ne5, pawns b3, f2, g3, h2.
             Black: Kh8, Qb5, Rs d8, f8, Bs g7, g8, Nd5, pawns a5, b6, e7, g6,
             h7. White to move.
  Line:      1.Nxg6+ hxg6 2.Qh6+ Bh7 3.Qxg7#.
  Idea:      Nf7+ looked natural but Rxf7 stopped it. Nxg6+ was the vicious
             move: it forced hxg6, which removed the pawn blocking the h-file,
             and Qh6+ forced Bh7, then Qxg7# because the bishop on g7 was
             pinned and could not take.
  Source:    Resource file, puzzle 1388, Szabo-Donner, Goteborg 1955. FEN and
             line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L280]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 41 · the knight checks on g3 `[C8 L299]`

```text
  Position:  White: Kh1, Qe3, Rf1, Nf3, pawns a2, b2, c3, d4, h2. Black: Kg8,
             Qg4, Rf4, Nh5, pawns a6, b5, c6, g7. Black to move.
  Line:      1...Ng3+ 2.hxg3 Qh3+ 3.Kg1 Qxg3+ 4.Kh1 Rh4+ 5.Nxh4 Qxe3.
  Idea:      Ng3+ liberated the h-file. The knight was pinned, so taking it
             lost the queen. Qh3+ was prioritized (near the king, cuts
             escapes). Rh4+ exploited the file, and Qxe3 won material.
  Source:    Resource file, puzzle 1604, Leko vs Anand. FEN and line checked
             with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L299]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 42 · the queen checks on f7 `[C8 L307]`

```text
  Position:  White: Kh1, Qf3, Rf1, Bg2, Ns h4, h6, pawns a2, e4, g5, h3.
             Black: Kg7, Qd2, Rs b8, f8, Bd4, Nh7, pawns a7, c5, d6, e7, f7,
             h5. White to move.
  Line:      1.Qxf7+ Rxf7 2.Rxf7+ Kh8 3.Ng6+.
  Idea:      Qxf7+ liberated the e-file. Rxf7+ Kh8 Ng6+ was crushing. The king
             was in a cage and the checks were forced.
  Source:    Resource file, puzzle 1801, Dannevig-Fossan, Gausdal 1988. FEN
             and line checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L307]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 43 · the queen checks on h2 `[C8 L313]`

```text
  Position:  White: Kh1, Qd1, Rs c1, g1, Bd4, Nb3, pawns a4, b4, d3, e4, f2,
             g4, h2. Black: Kg8, Qh5, Rs e6, f8, Bd8, Nd5, pawns a7, b7, c6,
             f3, g7, h7. Black to move.
  Line:      1...Qxh2+ 2.Kxh2 Rh6+ 3.Kg3 Bh4+ 4.Kh3 Bxf2++.
  Idea:      Qxh2+ liberated the h-file. The candidate killer square h4 guided
             the checks: Rh6+ Kg3 Bh4+ Kh3 Bxf2++ mated. The pawns controlled
             g2.
  Source:    Resource file, puzzle 2067, Baumegger vs Ragger. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L313]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 44 · the queen checks on g7 `[C8 L317]`

```text
  Position:  White: Kh1, Qh6, Rs f6, g6, Ne2, pawns a2, b2, e4, g2, h4. Black:
             Kh8, Qd7, Rs c2, f7, Ng7, pawns a6, b7, e5, h7. White to move.
  Line:      1.Qxg7+ Rxg7 2.Rf8+ Rg8 3.Rfxg8#.
  Idea:      Qxg7+ liberated the f-file. Rxg7 Rf8+ Rg8 Rfxg8# mated. The king
             was in a cage and the checks were forced.
  Source:    Resource file, puzzle 9011, Andreikin vs Lanin. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L317]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 45 · the queen checks on d6 `[C8 L321]`

```text
  Position:  White: Kg1, Qb5, Rf7, pawns a2, b2, e6, g2, h2. Black: Kd8, Rs
             c7, e8, Be7, pawns a7, c5, d4, h4, h6. White to move.
  Line:      1.Qb8+ Rc8 2.Qd6+ Bxd6 3.Rd7#.
  Idea:      Qb8+ liberated the diagonal for the rook. Rc8 Qd6+ Bxd6 Rd7#
             mated. The king was in a cage.
  Source:    Resource file, puzzle 10457, Krush vs Stefanova. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L321]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 46 · the rook checks on g8 `[C8 L327]`

```text
  Position:  White: Kh2, Qd7, Rg3, Nf5, pawns c3, f2, g2, h5. Black: Kf8, Qe4,
             Re8, Ne7, pawns a6, b5, c7, e5, f6, h7. White to move.
  Line:      1.Rg8+ Nxg8 2.Qg7#.
  Idea:      Rg8+ liberated the g-file. Nxg8 Qg7# mated. Kxg8 lost to Qxe8#.
             The king was in a cage.
  Source:    Resource file, puzzle 10551, Steiner vs Becker. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L327]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 47 · the queen takes on h7 `[C8 L328]`

```text
  Position:  White: Kg3, Qh3, Re2, Ne7, pawns a2, c4, d3, f6, g5. Black: Kh8,
             Qe8, Rb8, Ne5, pawns a3, c5, d6, g6, h7. White to move.
  Line:      1.Qxh7+ Kxh7 2.Rh2#.
  Idea:      Qxh7+ liberated the h-file. Kxh7 Rh2# mated. The king was in a
             cage.
  Source:    Resource file, puzzle 10552, Hort vs Dunne. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L328]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 48 · the knight checks on g3 `[C8 L335]`

```text
  Position:  White: Kh1, Qc4, Rs e1, e2, Nd3, pawns a2, b3, c2, f4, g2, h2.
             Black: Kg8, Qb6, Rs b5, f8, Nf5, pawns a6, f7, g7, h7. Black to
             move.
  Line:      1...Ng3+ 2.hxg3 Rh5#.
  Idea:      Ng3+ liberated the h file. hxg3 Rh5# mated. The king was in a
             cage.
  Source:    Resource file, puzzle 10563, Vahtra vs Golubenko. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L335]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 49 · the pawn moves to g3 `[C8 L343]`

```text
  Position:  White: Kb1, Qa7, Rs c3, d1, Bf1, pawns a5, b2, c2, e5, f4, g2,
             h4. Black: Kc8, Qe7, Rs d8, h8, Ns b8, c7, pawns a6, b5, d5, f7,
             g6, h7. White to move.
  Line:      1.g3.
  Idea:      g3 liberated the bishop and threatened mate in one. The king was
             in a cage.
  Source:    Resource file, puzzle 14056, Adams vs Wolff. FEN and line checked
             with python-chess; the move is legal.
```

- Example 2 - The Queen On B3 `[C8 L343]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 50 · the king checks on f2 `[C8 L345]`

```text
  Position:  White: Kh3, Qc4, Bg2, pawn h4. Black: Ke3, Qe5, Rb3, Nf7, pawn f5.
             Black to move.
  Line:      1...Kf2+ 2.Qxb3 Ng5+ 3.hxg5 Qh8#.
  Idea:      Kf2+ liberated the h file. Qxb3 Ng5+ hxg5 Qh8# mated. The king was
             in a cage.
  Source:    Resource file, puzzle 1584, Variation of Dorfman-Zeschkowski. FEN
             and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L345]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 51 · the pawn moves to f4 `[C8 L353]`

```text
  Position:  White: Kh1, Qc4, Rs c5, d6, Bg3, Nc6, pawns e3, f2, g2, h4. Black:
             Kh8, Qf8, Rs a8, c8, Bg7, Nd5, pawns a6, b4, e6, f5, g6, h7. Black
             to move.
  Line:      1...f4 2.Bxf4 Nxf4 3.Qxf4 Qxf4 4.exf4 Bf8.
  Idea:      f4 liberated f8. Bxf4 Nxf4 Qxf4 Qxf4 exf4 Bf8. The king was in a
             cage.
  Source:    Resource file, puzzle 14152, Bisguier vs Golombek. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L353]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 52 · the rook moves to f1 `[C8 L354]`

```text
  Position:  White: Kh1, Qh4, Rc1, Bh5, Ng6, pawns a2, c5, d6, g2, h2. Black:
             Kd8, Qb2, Ra8, Bs c8, f6, Na6, pawns a7, b7, d7, e4, e6. White to
             move.
  Line:      1.Rf1 Nc7 2.Rxf6 Qc1+ 3.Rf1+ Qg5 4.Qxg5+ Ke8 5.Qe7+.
  Idea:      Rf1 was a major threat. Nc7 Rxf6 Qc1+ Rf1+ Qg5 Qxg5+ Ke8 Qe7+
             won. The king was in a cage.
  Source:    Resource file, puzzle 14155, Gormally vs Zeidler. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L354]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 53 · the knight moves to f5 `[C8 L391]`

```text
  Position:  White: Kg1, Qc7, Rd7, Ng3, pawns a4, b3, c4. Black: Kh8, Qa8,
             Re8, Ns f8, g2, pawns a6, b6, e6, f6. White to move.
  Line:      1.Nf5.
  Idea:      Nf5 threatened mate in two. 1...exf5 or Nxd7 Qh2+ won. The king
             was in a cage.
  Source:    Resource file, puzzle 189, One-move finish (3). FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L391]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 54 · the rook moves to f2 `[C8 L407]`

```text
  Position:  White: Kh1, Qd7, Rg1, Bh2, pawns a2, b2, c5, d4. Black: Kg7, Qh4,
             Rf4, Be7, pawns a6, b7, c6, g6, h6. Black to move.
  Line:      1...Rf2 2.Rg2 Rf1+ 3.Rg1 Qe4++.
  Idea:      Rf2 created liberation spice. Rg2 Rf1+ Rg1 Qe4++ mated. The king
             was in a cage.
  Source:    Resource file, puzzle 247, Nailing the king. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L407]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 55 · the queen checks on g7 `[C8 L410]`

```text
  Position:  White: Kh4, Qh6, Rs b7, f3, Bc5, pawns a4, d4, h3. Black: Kg8,
             Qg2, Rs d8, e2, Nc6, pawns a7, d5, f7, g6. White to move.
  Line:      1.Qg7+ Kxg7 2.Rfxf7+ Kh8 3.Rh7+ Kg8 4.Rbg7++.
  Idea:      Qg7+ created a weakness (g7). Kxg7 Rfxf7+ Kh8 Rh7+ Kg8 Rbg7++
             mated. The king was in a cage.
  Source:    Resource file, puzzle 254, Judith mates. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L410]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 56 · the rook moves to d7 `[C8 L423]`

```text
  Position:  White: Kh4, Qa3, Rd6, Ns g4, g5, pawns b2, e5, f4, g3, h2. Black:
             Kg7, Qg1, Rc1, Bc8, Nh5, pawns b5, d5, e6, g6, h7. White to move.
  Line:      1.Rd7+ Bxd7 2.Qe7+ Kg8 3.Qf7+ Kh8 4.Qxh7.
  Idea:      Rd7+ created a weakness (d7). Bxd7 Qe7+ Kg8 Qf7+ Kh8 Qxh7 mated.
             The king was in a cage.
  Source:    Resource file, puzzle 301, Eckhardt. FEN and line checked with
             python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L423]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).

## Where each part comes from

- `[C2 L31]` Granda Zuniga (Turin Olympiad 2006, round 11) and Nunn (Youth v Experience 2006, round 7). Moves checked against the published score.
- `[C8 L18]` Transcript: the lecture on the liberation spice, sent 10.12.2026. Its example (rook f8 check, then a mate with a knight on d6) is described with spoken moves and no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 342 and 9093). Each FEN and each line was run through python-chess.
- `[C8 L49]` Transcript: the lecture on the past pawn and the queen move to d8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10392 and 624). Each FEN and each line was run through python-chess.
- `[C8 L60]` Transcript: the lecture on the knight check on f5, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1194 and 9027). Each FEN and each line was run through python-chess.
- `[C8 L65]` Transcript: the lecture on the bishop check on g2, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 22 and 9113). Each FEN and each line was run through python-chess.
- `[C8 L71]` Transcript: the lecture on the checks on g2 and h2, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 703 and 829). Each FEN and each line was run through python-chess.
- `[C8 L76]` Transcript: the lecture with no checks and the queen capture on f6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 6695 and 1741). Each FEN and each line was run through python-chess.
- `[C8 L81]` Transcript: the lecture on the checks on g8 and h8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 14040 and 14256). Each FEN and each line was run through python-chess.
- `[C8 L83]` Transcript: the lecture on the queen check on g6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 comes from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzle 14279). Example 2 repeats puzzle 10555, first used in L52.
- `[C8 L123]` Transcript: the lecture on the only check and the bishop check on d5, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14379, first used in L73. Example 2 repeats puzzle 10559, first used in L56.
- `[C8 L125]` Transcript: the lecture on the rook capture on g1 and the check on c1, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 10555, first used in L52. Example 2 repeats puzzle 9006, first used in L51.
- `[C8 L130]` Transcript: the lecture on the check on f7 and the rook check on a8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1389, first used in L56. Example 2 repeats puzzle 9006, first used in L51.
- `[C8 L134]` Transcript: the lecture on the knight checks on f3, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1349, first used in L54. Example 2 repeats puzzle 10538, first used in L52.
- `[C8 L147]` Transcript: the lecture on the checks on g8, h7 and the queen checks, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1741, first used in L76. Example 2 repeats puzzle 9006, first used in L51.
- `[C8 L150]` Transcript: the lecture on the rook check on g2, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 10555, first used in L52. Example 2 repeats puzzle 385, first used in L54.
- `[C8 L162]` Transcript: the lecture on the rook capture on b2 and the rook move to b6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14040, first used in L81. Example 2 repeats puzzle 1349, first used in L54.
- `[C8 L189]` Transcript: the lecture on the bishop check on g5 and the rook capture on d6, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 1432, first used in L62.
- `[C8 L204]` Transcript: the lecture on the rook check on h8 and the queen capture on g6, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 14155, first used in L82.
- `[C8 L229]` Transcript: the lecture on the queen check on h6 and the bishop move to f6, sent 10.12.2026. No board image came with this lecture, so Example 1 repeats puzzle 1432, first used in L62, and Example 2 repeats puzzle 14379, first used in L73.
- `[C8 L252]` Transcript: the lecture on the bishop check on g7, the rook capture on f5 and the two mating lines, sent 10.12.2026. The user gave puzzle id 735, and Example 1 is that puzzle.
- `[C8 L265]` Transcript: the lecture on knight takes f7, the liberated pawn and the checkmate on g7, sent 10.12.2026. The user gave puzzle id 1285, and Example 1 is that puzzle.
- `[C8 L268]` Transcript: the lecture on queen attacked, liberation and the opponent's checks, sent 10.12.2026. The user gave puzzle id 1297, and Example 1 is that puzzle.
- `[C8 L270]` Transcript: the lecture on queen takes f1, bishop e3 and rook h1, and on the drag that liberates the diagonal, sent 10.12.2026. The user gave puzzle id 1309, and Example 1 is that puzzle.
- `[C8 L278]` Transcript: the lecture on the king in a cage, the knight that liberates the rook, sent 10.12.2026. The user gave puzzle id 1383, and Example 1 is that puzzle.
- `[C8 L280]` Transcript: the lecture on knight f7, knight takes g6 and the liberation of the h-file, sent 10.12.2026. The user gave puzzle id 1388, and Example 1 is that puzzle.
- `[C8 L299]` Transcript: the lecture on knight g3, liberation of the h-file and queen h3, sent 10.12.2026. The user gave puzzle id 1604, and Example 1 is that puzzle.
- `[C8 L307]` Transcript: the lecture on queen takes f7, liberation of the e-file and knight g6 mate, sent 10.12.2026. The user gave puzzle id 1801, and Example 1 is that puzzle.
- `[C8 L313]` Transcript: the lecture on queen takes h2, liberation of the h-file and bishop f2 mate, sent 10.12.2026. The user gave puzzle id 2067, and Example 1 is that puzzle.
- `[C8 L317]` Transcript: the lecture on queen takes g7, liberation of the f-file and rook f8 mate, sent 10.12.2026. The user gave puzzle id 9011, and Example 1 is that puzzle.
- `[C8 L321]` Transcript: the lecture on queen b8, liberation of the rook and queen d6 mate, sent 10.12.2026. The user gave puzzle id 10457, and Example 1 is that puzzle.
- `[C8 L327]` Transcript: the lecture on rook g8 check, liberation of the g-file and queen g7 mate, sent 10.12.2026. The user gave puzzle id 10551, and Example 1 is that puzzle.
- `[C8 L328]` Transcript: the lecture on queen takes h7, liberation of the h-file and rook h2 mate, sent 10.12.2026. The user gave puzzle id 10552, and Example 1 is that puzzle.
- `[C8 L335]` Transcript: the lecture on knight g3, liberation of the h file and rook h5 mate, sent 10.12.2026. The user gave puzzle id 10563, and Example 1 is that puzzle.
- `[C8 L343]` Transcript: the lecture on pawn g3, liberation of the bishop and the major threat, sent 10.12.2026. The user gave puzzle id 14056, and Example 1 is that puzzle.
- `[C8 L345]` Transcript: the lecture on king f2, liberation of the h file and queen h8 mate, sent 10.12.2026. The user gave puzzle id 1584, and Example 1 is that puzzle.
- `[C8 L353]` Transcript: the lecture on pawn f4, skewer and liberation, sent 10.12.2026. The user gave puzzle id 14152, and Example 1 is that puzzle.
- `[C8 L354]` Transcript: the lecture on rook f1, skewer and liberation, sent 10.12.2026. The user gave puzzle id 14155, and Example 1 is that puzzle.
- `[C8 L391]` Transcript: the lecture on knight f5, mate in two and the liberation, sent 10.12.2026. The user gave puzzle id 189, and Example 1 is that puzzle.
- `[C8 L407]` Transcript: the lecture on rook f2, queen e4 and the liberation, sent 10.12.2026. The user gave puzzle id 247, and Example 1 is that puzzle.
- `[C8 L410]` Transcript: the lecture on queen g7, rook f7 and the liberation, sent 10.12.2026. The user gave puzzle id 254, and Example 1 is that puzzle.
- `[C8 L423]` Transcript: the lecture on rook d7, queen e7 and the liberation, sent 10.12.2026. The user gave puzzle id 301, and Example 1 is that puzzle.

