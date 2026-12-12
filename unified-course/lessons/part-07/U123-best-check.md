# U123 · Choosing the best check, and drill bank A: positions opened by a check

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U044](../part-04/U044-clearance.md) Clearance and square vacation, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U061](../part-05/U061-mate-smothered.md) Smothered mate, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U112](../part-06/U112-opening-traps.md) Opening traps, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U119](U119-calc-visualise.md) See the whole line in your head

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *spice* → [U124](U124-spices.md); *weakness of the last move* → [U125](U125-last-move.md); *common square* → [U126](U126-common-squares.md); *liberation* → [U127](U127-liberation.md); *lock* → [U128](U128-lock-king.md); *open file* → [U148](../part-08/U148-rook-files.md); *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *initiative* → [U160](../part-08/U160-initiative.md); *blockade* → [U168](../part-09/U168-passed-pawns.md).

**Merges 67 source lessons:** C5 L49 *Pick The Clearest Check*; C5 L180 *The Best Check*; C8 L35 *The Most Forcing Check Wins Fastest*; C8 L36 *A Check Can Make The Next Check*; C8 L39 *Reject The Checks That Help The Opponent*; C8 L43 *One Check Is Enough*; C8 L55 *The First Check Is Not Always The Best*; C8 L57 *The Second Check Can Be The One That Wins*; C8 L59 *One Check Can Be Enough*; C8 L77 *The Check That Joins A Piece To The Square*; C8 L82 *Check First, Take Later*; C8 L88 *Run The Attack With Check Only*; C8 L90 *The Check That Takes The King'S Support*; C8 L101 *The Check That Leaves A Weakness*; C8 L106 *The Check That Frees A8*; C8 L108 *The Check That Frees The Rook*; C8 L116 *The Check That Wins A Queen*; C8 L117 *The Check That Drives The King*; C8 L129 *A Check That Is Also A Threat To The Queen*; C8 L139 *Choose The Knight Check With The Shared Square*; C8 L167 *The Check That Makes The Weakness On F7*; C8 L170 *The Knight Check That Opens The H-File*; C8 L175 *Take The Key Pawn With Check First*; C8 L190 *The Queen Check Closer To The King*; C8 L195 *The Check That Clears Your Own Line*; C8 L199 *Take The Pawn, Then Check On H7*; C8 L228 *The Rook Check On G8*; C8 L233 *The Queen Check On G6*; C8 L237 *The Check That Keeps The Square*; C8 L244 *The Check That Opens A File*; C8 L247 *The Check That Makes The Weakness*; C8 L264 *The Rook Check That Keeps It Forcing*; C8 L267 *The Bishop Check That Drags The Defender*; C8 L279 *The Queen Check On H8*; C8 L284 *The Bishop Check On F7*; C8 L286 *The Knight Check On E6*; C8 L291 *The Queen Check On H1*; C8 L292 *The Knight Check On F1*; C8 L296 *The Queen Check On H6*; C8 L302 *The Rook Check On H8*; C8 L303 *The Queen Check On H7*; C8 L304 *The Queen Check On B8*; C8 L308 *The Rook Check On H6*; C8 L312 *The Rook Check On H1*; C8 L318 *The Knight Check On D6*; C8 L322 *The Queen Check On D7*; C8 L326 *The Queen Check On H5*; C8 L333 *The Queen Check On E7*; C8 L339 *The Pawn Check On G5*; C8 L346 *The Queen Check On A8*; C8 L349 *The Queen Check On A5*; C8 L362 *The Bishop Check On C4*; C8 L368 *The Pawn Check On G4*; C8 L370 *The Rook Check On H8*; C8 L373 *The Rook Check On E7*; C8 L376 *The Bishop Check On G5*; C8 L378 *The Rook Check On H4*; C8 L380 *The Queen Check On E6*; C8 L385 *The Rook Check On G8*; C8 L414 *The Knight Check On F6*; C8 L422 *The Bishop Check On B5*; C8 L428 *The Queen Check On G2*; C8 L437 *The Bishop Check On C3*; C8 L444 *The Rook Check On G3*; C8 L456 *The Bishop Check On G3*; C8 L457 *The Bishop Check On D5*; C8 L465 *The Rook Check On G8*

## Key rules

- There are checks and there are checks. `[C5 L49]`
- Some checks give him a choice. `[C5 L49]`
- The clearest check is the one with no defence. `[C5 L49]`
- Resistance costs you time. `[C5 L49]`
- Do not take for granted that he recaptures. `[C5 L49]`
- The second-best check can be the best move. `[C5 L49]`
- Go through every check. `[C5 L49]`
- Not all checks are equal. `[C5 L180]`
- The best check takes a square. `[C5 L180]`
- The king must have no answer. `[C5 L180]`
- Look at every check. `[C5 L180]`
- A check on the edge is often best. `[C5 L180]`
- The mate is the measure. `[C5 L180]`
- The obvious check is often wrong. `[C5 L180]`

## The concept, point by point

1. THERE ARE CHECKS AND THERE ARE CHECKS. All of them force, but only some of them win. `[C5 L49]`
2. SOME CHECKS GIVE HIM A CHOICE. If his king is not forced to move, the check is weaker than it looks. `[C5 L49]`
3. THE CLEAREST CHECK IS THE ONE WITH NO DEFENCE. Prefer the line where he has no resource at all. `[C5 L49]`
4. RESISTANCE COSTS YOU TIME. A line that leaves him a rook to run with is bad in a fast game. `[C5 L49]`
5. DO NOT TAKE FOR GRANTED THAT HE RECAPTURES. He has his own list of moves, and a retreat may be the best of them. `[C5 L49]`
6. THE SECOND-BEST CHECK CAN BE THE BEST MOVE. When his defence is thin, take the simple line that wins. `[C5 L49]`
7. GO THROUGH EVERY CHECK. The list is short, and each one costs you seconds. `[C5 L49]`
8. NOT ALL CHECKS ARE EQUAL. One check mates, another only chases the king. `[C5 L180]`
9. THE BEST CHECK TAKES A SQUARE. It closes a road while it gives check. `[C5 L180]`
10. THE KING MUST HAVE NO ANSWER. A check he can meet with a block is weak. `[C5 L180]`
11. LOOK AT EVERY CHECK. Write them down before you choose. `[C5 L180]`
12. A CHECK ON THE EDGE IS OFTEN BEST. The king has fewer squares there. `[C5 L180]`
13. THE MATE IS THE MEASURE. Choose the check that leads to the mate. `[C5 L180]`
14. THE OBVIOUS CHECK IS OFTEN WRONG. The quiet or odd check wins. `[C5 L180]`
15. A check is the highest priority forcing move, because the rules oblige the opponent to answer it. `[C8 L35]`
16. When there are two checks, compare the replies. The one with fewer replies is the better candidate. `[C8 L35]`
17. Reject a check that gives the opponent choices and helps their pieces. A knight move to g6 lets either pawn take and blocks your own rook on the g-file. `[C8 L35]`
18. The good check removes the choice. The knight on f7 is taken, and that is almost all. `[C8 L35]`
19. The reply leaves a square weak. After the knight is taken, e5 is free for the queen. `[C8 L35]`
20. The most forcing move is also the fastest. A slow win costs clock time, and the forcing win does not. `[C8 L35]`
21. Check every check, and check again after the reply. A new check can appear. `[C8 L36]`
22. In the transcript the only check was a rook capture, and it looked simple. `[C8 L36]`
23. The reply took with a pawn, and that pawn left g6 unguarded. The square was covered before the reply. `[C8 L36]`
24. With the square open, the bishop move to g6 is not only a check. It is mate. `[C8 L36]`
25. The first check buys information. It forces the reply, and the reply creates the weakness. `[C8 L36]`
26. If the opponent refuses the capture, the first move still wins material, so the line is safe either way. `[C8 L36]`
27. Not every check is a candidate. Some checks give the opponent a better position. `[C8 L39]`
28. In the transcript a knight check on f3 let the opponent take it and freed their rook to defend h2. `[C8 L39]`
29. A knight check on e2 gave the king a flight square on f2. A check that opens a square for the king is a gift. `[C8 L39]`
30. Rule out the checks that give the opponent an upside, and keep looking. `[C8 L39]`
31. The check that remains gave up the queen, and the reply was forced. `[C8 L39]`
32. The follow-up used the common square, and the rook mated. `[C8 L39]`
33. When there is one check, take it seriously. It can be the whole game. `[C8 L43]`
34. A single check is easy to dismiss, because it looks forced and simple. `[C8 L43]`
35. Play it and look at the reply. The reply decides whether the check is strong. `[C8 L43]`
36. In the transcript the one check was a capture with check, and the mate followed. `[C8 L43]`
37. Having one check does not mean having one idea. The follow-up is the idea. `[C8 L43]`
38. If the check wins, play it at once. There is nothing else to compare. `[C8 L43]`
39. The first check you see is a candidate, not the answer. `[C8 L55]`
40. In the transcript queen f7 was the obvious check, and it gained nothing. `[C8 L55]`
41. The second check, queen f8, forced a capture and left the king caged. `[C8 L55]`
42. Then the rook check on h1 was mate. `[C8 L55]`
43. A check that costs a piece can be cheap to calculate, because the replies are few. `[C8 L55]`
44. Cheap to calculate does not mean cheap in material. It means few lines. `[C8 L55]`
45. Two checks are available. One looks natural and leads nowhere. `[C8 L57]`
46. In the transcript the rook check on f5 let the king move to the light square away from the bishop, and there was no follow-up. `[C8 L57]`
47. The other check drove the king towards the bishop's diagonal, and the follow-up won material. `[C8 L57]`
48. The difference was liberation. The second check freed the bishop against the rook. `[C8 L57]`
49. Name what each check does before you calculate it. `[C8 L57]`
50. A check that wins material is a good result. The game goes on. `[C8 L57]`
51. Sometimes only one check exists. Play it and see. `[C8 L59]`
52. In the transcript the rook check on h1 forced the king to take. `[C8 L59]`
53. One piece looked at g2, so g2 was a shared square. The queen mate on g2 came next. `[C8 L59]`
54. The check was not the win. It was the fast way to reach the shared square. `[C8 L59]`
55. Any piece or pawn that looks at a square near the king is a danger. Look for that square before you look for checks. `[C8 L59]`
56. The quiet move queen h3 looked strong and was not. White answered queen takes f3, and the attack was gone. `[C8 L59]`
57. Two checks existed. The capture on g6 was dropped, because nothing followed it. `[C8 L77]`
58. The check on a8 was kept. It pinned the king on h7 and joined the bishop to a shared square. `[C8 L77]`
59. The king had one reply, from the pin. That made the line cheap. `[C8 L77]`
60. Then an outrageous check worked, and it freed a rook. The freed rook made the last check possible. `[C8 L77]`
61. A check can join a piece to a square without moving that piece. That is a shared square by another name. `[C8 L77]`
62. Watch for the piece that steps out of the way. It frees the piece behind it. `[C8 L77]`
63. The checks come first, before material. A quiet move that takes a piece gives the opponent a free move. `[C8 L82]`
64. In the transcript the quiet option allowed a check on e3 and a rook on c1. White could have been mated. `[C8 L82]`
65. The rook check on f8 was the right move. It forced the rook to take, and it opened a diagonal for the queen. `[C8 L82]`
66. The queen check on e5 came next, and black resigned. The mate was on g7 or f8 after any reply. `[C8 L82]`
67. So a check that opens a diagonal is worth more than a piece taken quietly. `[C8 L82]`
68. Do not be tempted by material when a forcing move exists. `[C8 L82]`
69. Several checks existed and most had no spice. They were dropped. `[C8 L88]`
70. The knight check on g4 was different: it freed the bishop. `[C8 L88]`
71. The follow-ups all came with check. Quiet moves would have given the opponent a check on our king, and the attack would have stopped. `[C8 L88]`
72. The lock on the king was kept at every move. A check that opens a square for the king is a step back. `[C8 L88]`
73. The mate came from one square the king could not use. `[C8 L88]`
74. When your own king is open, every move must be a check. `[C8 L88]`
75. The queen checks on g3, g2 and g1 were dropped at once. The queen was taken or the king was safe. `[C8 L90]`
76. The rook capture on h3 took a pawn, and the pawn had been guarding the king's squares. `[C8 L90]`
77. The first check on h6 failed: the defender had one reply on h4. `[C8 L90]`
78. The second check drove the king away from h4, so the defender could no longer use h4. `[C8 L90]`
79. Then the check on h5 mated, because the defence on h4 was gone. `[C8 L90]`
80. So a check can take a piece, open a file, and take the defence of a square at the same time. `[C8 L90]`
81. Two checks existed: the knight capture on f7 and the rook check on g8. `[C8 L101]`
82. The knight capture left a weakness, but g8 could not be used in that position, so the check was dropped. `[C8 L101]`
83. The rook check on g8 forced the rook to take. That rook had been guarding f7. `[C8 L101]`
84. The knight capture on f7 was then mate. `[C8 L101]`
85. So the same square can be useless after one check and decisive after another. The weakness must be reachable. `[C8 L101]`
86. Name the square the defender must leave, then check it. `[C8 L101]`
87. Four checks existed. Three were dropped at once: the queen was lost, or only a rook was left. `[C8 L106]`
88. The rook capture on b6 was the move. If the king moved, the queen capture on b7 was mate. `[C8 L106]`
89. If the rook took the rook, the capture opened the a-file and freed the queen's square on a8. `[C8 L106]`
90. That made a new check possible, and it was mate. `[C8 L106]`
91. So one capture can give two mating squares. Both depend on the defender's reply. `[C8 L106]`
92. Check the reply before you choose the mating square. `[C8 L106]`
93. One check existed: the queen on d8. `[C8 L108]`
94. The bishop had to take it. That capture was forced, so the line was cheap. `[C8 L108]`
95. The capture freed the rook, and the rook's file became a shared square on e8. Two spices pointed at the same square. `[C8 L108]`
96. The rook check on e8 then mated. `[C8 L108]`
97. So a queen offer can free a rook and open a file at the same time. `[C8 L108]`
98. Two spices on one square is the strongest signal in the position. `[C8 L108]`
99. The queen checks on g7 were dropped at once. Black had two ways to take, and nothing followed. `[C8 L116]`
100. The bishop capture on f7 was a check with spice: it weakened h7. The follow-up was not clear, so it was not played at once. `[C8 L116]`
101. Then a new check appeared from the rook: the rook check on c7. The rook was on the same rank as the king, and only a pawn blocked it. `[C8 L116]`
102. The queen had to take, and that made the queen an unprotected piece. `[C8 L116]`
103. The queen check on h7 then won the queen: the king moved, and the rook took on c7. `[C8 L116]`
104. So the material result decides the move, not the beauty of the check. `[C8 L116]`
105. One check existed: the queen on f1. The king had to take it. `[C8 L117]`
106. Then three checks were available. Two were dropped, because the pieces were gone and nothing followed. `[C8 L117]`
107. The bishop check on b5 was the move. It forced the king to g1, and that made a weakness of the last move. `[C8 L117]`
108. The rook check on e1 was then mate. The bishop also cut the king's squares. `[C8 L117]`
109. A block on d3 only delayed the mate. The result was the same. `[C8 L117]`
110. So the first check is a way to get the king to a bad square, and the last check mates there. `[C8 L117]`
111. Many checks existed, and one was much stronger than the rest. `[C8 L129]`
112. The check took a pawn and attacked the queen at the same time. The queen was the only piece near the king. `[C8 L129]`
113. The king had no dark square to go to, so it had to leave the queen. The queen was then taken. `[C8 L129]`
114. So the move was a check and a major threat in one. That is two reasons for one move. `[C8 L129]`
115. The king was almost caged already, so the queen could not be defended. `[C8 L129]`
116. Look for the check that also attacks the queen. That is the top of the list. `[C8 L129]`
117. The queen checks were dropped. One lost the queen, and the other ran out of pieces. The position was close to a mate against us. `[C8 L139]`
118. The bishop capture on c7 was the move. If the king did not take, the rook capture on c7 weakened the squares, and the queen check on d8 mated. `[C8 L139]`
119. If the king took on c7, two knight checks appeared, and they did not look the same. `[C8 L139]`
120. The knight check on b5 was the move, because the knight then looked at a7. The other knight did not. `[C8 L139]`
121. The king was forced to b8, and the queen check on a7 mated. `[C8 L139]`
122. So two checks can differ by one square. Choose the one that shares the mating square. `[C8 L139]`
123. The knight check on g6 was anti-spice. The pawn took the knight and the g-file was blocked by White's own pawn. `[C8 L167]`
124. The knight check on f7 made a weakness on the last move, but White had no spare queen to use it. So that weakness was not exploitable. `[C8 L167]`
125. The rook check on g8 made the weakness on f7, and this one was exploitable: the knight mate on f7 was ready. `[C8 L167]`
126. The enemy had to take the rook, and then the knight mate came. `[C8 L167]`
127. So the checks must be ordered by how well their spice can be used, not by how pretty they look. `[C8 L167]`
128. The faster you find the winning check, the more games you win. `[C8 L167]`
129. The queen check on f1 made a weakness, but it was too small to use. `[C8 L170]`
130. The queen capture on h2 made liberation spice on the h-file, but White had no rook to bring to h8. So it was not exploitable here. `[C8 L170]`
131. The knight check on g3 made liberation on the h-file too, and the pawn had only one move to make. `[C8 L170]`
132. After the pawn moved, a new check was ready: the queen check on h5. The king could not go to g1, and the queen took on h5 with mate. `[C8 L170]`
133. So the same spice gives different results, and only one check can use it. `[C8 L170]`
134. The knight check was the one, because the queen was already near the file. `[C8 L170]`
135. Several checks were listed: the bishop check on b7 and the queen checks on c6 and b7. `[C8 L175]`
136. The queen capture on a7 was also a check, and it took a pawn. A capture of a pawn near the king is liberation spice. `[C8 L175]`
137. The pawn capture was put first, because a winning first move makes the other checks unnecessary. That is called lazy evaluation: find the win and stop. `[C8 L175]`
138. None of the other checks kept the king out of b7. One check did: the move that locked the king out of b7. `[C8 L175]`
139. The enemy had to take the rook, and the queen and rook finished with a mate. `[C8 L175]`
140. So the check with the most spice came first, and the rest were not needed. `[C8 L175]`
141. Four checks were listed: the bishop check on e6, the bishop check on h7, the queen capture on g7 and the rook check on h8. `[C8 L190]`
142. The bishop check on e6 and the queen capture on g7 had no follow-up. The queen capture lost the queen for a pawn. `[C8 L190]`
143. The queen move to g6 made a mate threat, but it opened counterplay: the enemy got checks of its own. Counterplay must not be given away. `[C8 L190]`
144. So the rook check on h8 was played. If the king takes, the queen check on h5 follows. `[C8 L190]`
145. The queen was put on h5, not h4. From h5 it controls f7, the escape square, and that lock is worth more than anything the h4 check gives. `[C8 L190]`
146. So the bishop check on e6 came next, and the queen mate on f7 ended the game. The lock did the work. `[C8 L190]`
147. White was under pressure: the enemy had checks and the white queen was attacked. So the answer had to be a check. `[C8 L195]`
148. The checks were listed: the queen check on d4, the queen check on e5, the bishop check on f6, the queen capture on h7 and the rook check on f8. `[C8 L195]`
149. The queen checks on d4 and e5 were dropped. The enemy bishop takes the queen and keeps e5 covered, so the follow-up was only a dream. `[C8 L195]`
150. The rook check on f8 made a weakness with nothing to take. The queen capture on h7 looked good, but the white bishop on g5 blocked the h-file. That was the clue: if only the bishop were not there. `[C8 L195]`
151. So the bishop checked on f6. That move did two jobs: it locked the king in place, and it cleared the h-file for the rook. Lock and line in one move. `[C8 L195]`
152. Then the queen took on h7 with check, the king took, and the rook came to h1. The enemy blocked on h4, and the rook took it for mate. `[C8 L195]`
153. Only one check was there: the queen capture on h7. It made no spice. The h-file was of no use, the white army was small, and the check went nowhere. `[C8 L199]`
154. So the captures were listed. The bishop capture on g6 was the interesting one: it opened the h-file, and the queen check on h8 became a real threat. `[C8 L199]`
155. The pawn capture on g6 was also tested, and the queen check on e6 came from it. But the bishop capture did more, because it attacked as well. `[C8 L199]`
156. So one move did two jobs: it took a pawn, and it opened the way to h8 for the queen. `[C8 L199]`
157. Black could give the king air with the bishop to g7. Even then the checks worked: the queen took on h7, the king went to f8, the bishop took on g7 with check, the knight took, and the queen mated on h8. `[C8 L199]`
158. So the queen check on h7 only worked after the pawn on g6 was gone. The bishop capture was the move that made it work. `[C8 L199]`
159. Two checks were on the board: the knight check on f7 and the rook check on g8. The knight check was tested first. `[C8 L228]`
160. The knight check made a weakness on the back rank, but there was no piece to use it. So the check had no follow-up and was dropped. `[C8 L228]`
161. The rook check on g8 made the square f7 weak. That is the weakness of the last move, and it could be used at once. `[C8 L228]`
162. The king was already in a cage: the square g7 was covered. So the rook on g8 took everything the king needed. `[C8 L228]`
163. The enemy rook had to take on g8, and then the knight check on f7 was mate. `[C8 L228]`
164. So the second check was the killer, because the first one had no follow-up. `[C8 L228]`
165. Several checks were on the board: the queen checks on g4, g5 and g6, and the rook check on f8. `[C8 L233]`
166. The queen check on g4 lost the queen for almost nothing, so it was dropped at once. `[C8 L233]`
167. The rook check on f8 looked promising until the answer was counted. The enemy rook could go to g7 and defend, and then the position was not clear. `[C8 L233]`
168. The queen check on g6 looked crazy, but it made f8 weak. If the queen was taken, the rook went to f8 and it was mate. `[C8 L233]`
169. If the king went to h8, the queen on g6 was an unprotected piece, and white simply took it. `[C8 L233]`
170. The queen check on g5 was also winning. The enemy king went to f7, and the killer square f8 was there for the taking. `[C8 L233]`
171. The transcript started with all the checks: the queen check on h7, and the knight checks on f6 from two squares. `[C8 L237]`
172. The queen check on h7 was dropped. No follow up was there, and the transcript looked for a mate instead. `[C8 L237]`
173. The knight check on f6 was kept. It took a piece, and the transcript counted the material before the mate. `[C8 L237]`
174. When the king stayed on h8, the queen check on g8 was mate, because g8 was a killer common square. `[C8 L237]`
175. When the king went to g7, two queen checks were on the board. The check on g4 gave Black the square f6 as an answer, and the check on g5 did not. `[C8 L237]`
176. The check on g5 was chosen, because it kept f6 protected and it left Black very few moves. Mate followed. `[C8 L237]`
177. Two checks were on the board: the rook check on c1 and the knight check on f3. `[C8 L244]`
178. The rook check on c1 was dropped. It made a weakness of the last move, but the weakness was not exploitable. `[C8 L244]`
179. The knight check on f3 was kept. The pawn had to take, and that move opened the g-file for the rook. `[C8 L244]`
180. The rook check on g6 then came. The king was pushed into a cage on the back rank. `[C8 L244]`
181. The knight mate on f2 followed, because the knight took the square g1 away from the king. `[C8 L244]`
182. The transcript calls this a liberation from a pawn move, and it shows that a pawn move can also take a square away. `[C8 L244]`
183. Many checks were on the board, and most of them were queen checks. `[C8 L247]`
184. The queen capture on f6 was dropped. It opened the e-file for Black and let a black piece in as a shield. `[C8 L247]`
185. The queen check on e6 was dropped. It locked White's own bishop and cut the line of White's own rook. `[C8 L247]`
186. The queen check on d6 was dropped. The rook took the queen, and the king walked away to d6. `[C8 L247]`
187. The rook check on e8 was kept. It forced the king to take, and that move made the weakness the transcript wanted. `[C8 L247]`
188. The knight check on f6 came next, then the rook took the queen on e5, and the queen mate on d7 finished the line. `[C8 L247]`
189. Rook g8 check forced the queen to take, and the queen check on g8 followed at once. `[C8 L264]`
190. Rook d8 was then mate, because the pawn on f6 supported the rook. `[C8 L264]`
191. A clever rook d8 earlier was only a James Bond escape: if the opponent flung in bishop g4, the win was not clear. `[C8 L264]`
192. The checks were the real high-priority forcing moves; the clever move gave the opponent resources. `[C8 L264]`
193. Following the checks to the end was clearer than any clever try. `[C8 L264]`
194. The mate arrived because no escape was offered. `[C8 L264]`
195. The king was a crucial defender of the queen, and the king is usually a bad defender. `[C8 L267]`
196. Bishop f7 check dragged the king away from the queen, creating a weakness of the last move. `[C8 L267]`
197. Queen takes h6 followed, and the bishop took on e8. `[C8 L267]`
198. The pawn on d7 then queened, and black could not stop it. `[C8 L267]`
199. The capture on h6 was the move that the drag made available. `[C8 L267]`
200. Self-priming the evaluation (key defender) saved time. `[C8 L267]`
201. A pawn on the sixth rank (h6) can be a mating resource. `[C8 L279]`
202. R e8+ is the plain check; it wins but slowly. `[C8 L279]`
203. Qh8+ is the outrageous check that mates faster. `[C8 L279]`
204. After Kf7, Qg7# mates. `[C8 L279]`
205. Some checks are much better than others; test the outrageous one. `[C8 L279]`
206. The king's escape squares are removed by the pawn and the queen. `[C8 L279]`
207. A bishop check on f7 can win the queen. `[C8 L284]`
208. If the king takes on f7, e6+ wins the queen. `[C8 L284]`
209. If the king moves to f8 or d8, Bxg6 wins a piece. `[C8 L284]`
210. The bishop on f7 is protected, so the check costs nothing. `[C8 L284]`
211. Count the king's replies before you commit. `[C8 L284]`
212. Judge the final position, not just the material gained. `[C8 L284, C8 L304, C8 L312]`
213. Check all checks; R e8+ has spice because it wins the queen if taken. `[C8 L286]`
214. If the king runs to g7, the knight can fork king and queen. `[C8 L286]`
215. Ne6+ interrupts the pawn and lifts the blockade on the seventh rank. `[C8 L286]`
216. After the pawn moves, R e7+ wins the queen. `[C8 L286]`
217. A check that interrupts a pawn can be stronger than a check that only attacks. `[C8 L286]`
218. When ahead, take the pawn simply rather than complicate. `[C8 L286]`
219. Qh1+ forces the knight to g1. `[C8 L291]`
220. Qxg1+ takes the knight and drags the king to g1. `[C8 L291]`
221. The killer common square h1 is the mating square. `[C8 L291]`
222. Rh1# mates because the king is on g1. `[C8 L291]`
223. A check that drags the king to a square is very strong. `[C8 L291]`
224. Queen h1 check is crushing: no escape for the king. `[C8 L291]`
225. Nf1+ is a double check that forces the king to move. `[C8 L292]`
226. Double checks make calculation easier (king must move). `[C8 L292]`
227. After Kh1 Qh2+, the knight on h2 must take. `[C8 L292]`
228. Ng3# is a smothered mate. `[C8 L292]`
229. A killer common square (h2) guides the calculation. `[C8 L292]`
230. The knight sacrifice on h2 is the key. `[C8 L292]`
231. Qxh6+ sacrifices the queen but opens the h-file. `[C8 L296]`
232. Bxh6+ is forced; Rxh6+ drives the king to g7. `[C8 L296]`
233. Rh7+ Kxf6 Rxf8# mates. `[C8 L296]`
234. A queen sacrifice can open a file for a rook. `[C8 L296]`
235. The king is in a cage; the checks are forced. `[C8 L296, C8 L302, C8 L303, C8 L304, C8 L308, C8 L312, C8 L318, C8 L333, C8 L339, C8 L346, C8 L349, C8 L362, C8 L368, C8 L370, C8 L373, C8 L376, C8 L378, C8 L380, C8 L385, C8 L414, C8 L422, C8 L428, C8 L437, C8 L444, C8 L456, C8 L457, C8 L465]`
236. Judge the final position: mate, not material. `[C8 L296]`
237. Rh8+ is more effective than Rd8+ (faster mate). `[C8 L302]`
238. After Bxh8 Rd8+ Qxd8 Qh7+ Kf8 Qf7# mates. `[C8 L302]`
239. If Kg7, Qxh8# is even faster. `[C8 L302]`
240. A check that distracts a defender can create a weakness of the last move. `[C8 L302]`
241. Switching move order can make a win faster. `[C8 L302]`
242. Qh7+ forces Kf8 (or Kxh7 loses to Rxg7+ Rxg7 Rxg7). `[C8 L303]`
243. Qxh8+ Bxh8 Rg8# mates. `[C8 L303]`
244. A check that takes away an escape square is very strong. `[C8 L303]`
245. A killer common square (g8) is visible (doubled rooks). `[C8 L303]`
246. Rxg7+ fails: the king escapes to f8. `[C8 L303]`
247. Qxb8+ Nxb8 Nb6# mates in two. `[C8 L304]`
248. Other checks (Nb6+, Nd6+) win material but take longer. `[C8 L304]`
249. Some checks are much more efficient than others. `[C8 L304]`
250. A check that mates immediately is best. `[C8 L304]`
251. Rh6+ Kxh6 Qh8+ Kg6 Qh5# mates. `[C8 L308]`
252. If gxh6, Qg8 wins. `[C8 L308]`
253. A check that forces the king to take is very strong. `[C8 L308]`
254. The killer common square h5 is provided by the pawn. `[C8 L308]`
255. The opponent resigned. `[C8 L308, C8 L312, C8 L318, C8 L333, C8 L339, C8 L346, C8 L362, C8 L368, C8 L370, C8 L373, C8 L376, C8 L378, C8 L380, C8 L385, C8 L414, C8 L422, C8 L428, C8 L437, C8 L444, C8 L456, C8 L457, C8 L465]`
256. Rh1+ forces Kxh1; Qxh3+ forces Nh2. `[C8 L312]`
257. Ng3+ wins the queen. `[C8 L312]`
258. A check that creates a weakness of the last move is very strong. `[C8 L312, C8 L326]`
259. Nd6+ Kd8 Qe8+ Nxe8 Nf7+ mates. `[C8 L318]`
260. Nd6+ is a double check (king must move). `[C8 L318]`
261. A double check takes priority. `[C8 L318]`
262. Nf7+ is the final blow. `[C8 L318]`
263. Qd7+ Bxd7 Nxf7# mates. `[C8 L322]`
264. Qd7+ is a weakness of the last move (b7 pawn). `[C8 L322]`
265. Nxf7# is the final blow. `[C8 L322]`
266. Alternate: Nc6+ Ke8 Na5+ Kd8 Nb7# also mates. `[C8 L322]`
267. A check that wins material in all variations is very strong. `[C8 L322]`
268. The king is in a cage. `[C8 L322, C8 L326]`
269. Qh5+ gxh5 Rh4# mates (black to play). `[C8 L326]`
270. Qh5+ is a weakness of the last move (g4 pawn). `[C8 L326]`
271. Rh4# is the final blow. `[C8 L326]`
272. White has no good move (1.---). `[C8 L326]`
273. Qe7+ Bxe7 Nf7+ mates. `[C8 L333]`
274. Qe7+ closes the king (no escape squares). `[C8 L333]`
275. Nf7+ is the smothered mate. `[C8 L333]`
276. A check that closes the king is very strong. `[C8 L333]`
277. g5+ hxg5 Ng4+ mates. `[C8 L339]`
278. g5+ is a square clearance (liberates g4 for the knight). `[C8 L339]`
279. Ng4+ is the final blow. `[C8 L339]`
280. A check that clears a square is very strong. `[C8 L339]`
281. Qa8+ Rd8 d7+ Ke7 Qa3+ b4 Qxb4+ Qd6 Qxd6+ wins the queen. `[C8 L346]`
282. Qa8+ is a bouncy road of attack (A3-F8 diagonal). `[C8 L346]`
283. A check can use a bouncy road of attack. `[C8 L346]`
284. Queen A8 is counterintuitive. `[C8 L346]`
285. Qa5+ Qc3 Qxe5 Nf3+ wins the queen (white to move, no good move). `[C8 L349]`
286. Qa5+ is a weakness of the last move. `[C8 L349]`
287. Nf3+ is the final blow. `[C8 L349]`
288. A check that exploits a weakness is very strong. `[C8 L349]`
289. White has no good move (1...). `[C8 L349]`
290. Bc4+ Kf8 Rxe8+ Kxe8 Bb5+ wins material. `[C8 L362]`
291. Bc4+ is a check that creates a weakness. `[C8 L362]`
292. Bb5+ is the follow up. `[C8 L362]`
293. A check that creates a weakness is very strong. `[C8 L362, C8 L373, C8 L376, C8 L380, C8 L385, C8 L414, C8 L422, C8 L428, C8 L437, C8 L444, C8 L456, C8 L457, C8 L465]`
294. g4+ fxg4+ Nxg4+ g5 Qe8+ Qg6 Nf6# mates. `[C8 L368]`
295. g4+ is a pawn check that creates a weakness. `[C8 L368]`
296. Nf6# is the final blow. `[C8 L368]`
297. A pawn check can be stronger than a queen check. `[C8 L368]`
298. Rh8+ Kxh8 Rh1+ Kg8 Rh8+ Kxh8 Qh1+ Kg8 Qh7++ mates. `[C8 L370]`
299. Rh8+ liberates the h file. `[C8 L370]`
300. Qh7++ is the final blow. `[C8 L370]`
301. A check that liberates a file is very strong. `[C8 L370]`
302. Re7 Qxe7 Qd5+ Qf7 Qxf7# mates. `[C8 L373]`
303. Re7 is a check that creates a weakness. `[C8 L373]`
304. Qxf7# is the final blow. `[C8 L373]`
305. Bg5+ Kxg5 Nxf7+ wins the queen. `[C8 L376]`
306. Bg5+ is a check that creates a weakness. `[C8 L376]`
307. Nxf7+ is the follow up. `[C8 L376]`
308. Rh4+ Nxh4 Qh5+ wins (2...Qh6 Qxf7+ mates). `[C8 L378]`
309. Rh4+ is a check that liberates a diagonal. `[C8 L378]`
310. Qh5+ is the follow up. `[C8 L378]`
311. A check that liberates a diagonal is very strong. `[C8 L378]`
312. Qe6+ Kf8 Nh6 gxh6 Bxh6++ mates. `[C8 L380]`
313. Qe6+ is a check that creates a weakness (f6). `[C8 L380]`
314. Bxh6++ is the final blow (liberation). `[C8 L380]`
315. Rg8+ Rxg8 Bxf6+ Rg7 Bxg7++ mates. `[C8 L385]`
316. Rg8+ is a check that creates a weakness (f6). `[C8 L385, C8 L465]`
317. Bxg7++ is the final blow. `[C8 L385]`
318. Nf6+ gxf6 Rxe5 f5 Qg5+ Kh8 Qf6+ Kg8 Rxf5 wins. `[C8 L414]`
319. Nf6+ is a check that creates a weakness. `[C8 L414]`
320. Rxf5 is the final blow. `[C8 L414]`
321. Bb5+ Qxb5 Rc7 wins (or mates). `[C8 L422]`
322. Bb5+ is a check that creates a weakness. `[C8 L422]`
323. Rc7 is the final blow. `[C8 L422]`
324. Qg2+ Rxg2 fxg2++ mates (black to play). `[C8 L428]`
325. Qg2+ is a check that creates a weakness. `[C8 L428]`
326. fxg2++ is the final blow. `[C8 L428]`
327. Bc3+ Qxc3 a5+ wins the queen (black to play). `[C8 L437]`
328. Bc3+ is a check that creates a weakness. `[C8 L437]`
329. a5+ is the follow up. `[C8 L437]`
330. Rg3+ Kxg3 Qe3+ Kh2 Qxf2+ Bg2 Qxg2++ mates (black to play). `[C8 L444]`
331. Rg3+ is a check that creates a weakness. `[C8 L444]`
332. Qxg2++ is the final blow. `[C8 L444]`
333. Bxg3+ Kxg3 Qg5+ Kh2 Qf4+ Kg1 Qxc1+ mates shortly (black to play). `[C8 L456]`
334. Bxg3+ is a check that creates a weakness. `[C8 L456]`
335. Qxc1+ is the final blow. `[C8 L456]`
336. Bd5+ cxd5 Qxd5+ Ke8 Qe6+ Qe7 Qxe7 mates (white to play). `[C8 L457]`
337. Bd5+ is a check that creates a weakness. `[C8 L457]`
338. Qxe7 is the final blow. `[C8 L457]`
339. Rg8+ Kh7 2.Qg6+ fxg6 3.fxg6+ Kxg8 4.f7++ mates (white to play). `[C8 L465]`
340. f7++ is the final blow. `[C8 L465]`

## Process: how to apply it

1. List every check in the position, including the poor ones. `[C5 L49]`
2. For each, write his best reply and his best counterplay. `[C5 L49]`
3. Take the check that gives him the fewest options. `[C5 L49]`
4. Recheck the order of your moves before you play. `[C5 L49]`
5. List the checks. `[C5 L180, C8 L57, C8 L59, C8 L77, C8 L88, C8 L101, C8 L129, C8 L228, C8 L233]`
6. Reject the ones he can block. `[C5 L180]`
7. Take the check that closes a square. `[C5 L180]`
8. Follow it to the mate. `[C5 L180]`
9. Write every check on the board. `[C8 L35]`
10. Count the legal replies to each one. `[C8 L35]`
11. Drop the checks that give the opponent several good answers. `[C8 L35]`
12. Keep the check with one or two forced replies. `[C8 L35]`
13. Play the reply and look for the square it leaves weak. `[C8 L35]`
14. Finish with the check that mates. `[C8 L35]`
15. Play the check and look at every reply. `[C8 L36]`
16. For each reply, name the square the moving piece stopped covering. `[C8 L36]`
17. Check the checks again from the new position. `[C8 L36]`
18. If a new check exists, calculate it at once. `[C8 L36]`
19. Compare the mate with the material win. `[C8 L36]`
20. Play the line that wins in both cases. `[C8 L36]`
21. List every check. `[C8 L39, C8 L167]`
22. For each one, name what the opponent gets from the reply. `[C8 L39]`
23. Drop the checks that free a defender or open a flight square. `[C8 L39]`
24. Keep the check with no upside for the opponent. `[C8 L39]`
25. Play the forced reply and find the mating square. `[C8 L39]`
26. Play the mate. `[C8 L39]`
27. Count the checks. If there is one, keep it. `[C8 L43]`
28. Play it and list the replies. `[C8 L43]`
29. If the reply is forced, calculate the next move. `[C8 L43]`
30. Look for the mate on the square the reply leaves. `[C8 L43]`
31. If the check fails, go on to the captures. `[C8 L43]`
32. Play the win when you find it. `[C8 L43]`
33. List the checks in the order they come to you. `[C8 L55]`
34. Test the first one and say what it gains. `[C8 L55]`
35. If it gains nothing, drop it. `[C8 L55]`
36. Test the next one and look at the king's squares. `[C8 L55]`
37. Find the mate after the forced reply. `[C8 L55]`
38. Play the check that wins. `[C8 L55]`
39. For each one, name the square the king must go to. `[C8 L57]`
40. Check whether your pieces gain a line from that square. `[C8 L57]`
41. Keep the check that frees a piece. `[C8 L57]`
42. Count the material after the reply. `[C8 L57]`
43. Play it. `[C8 L57, C8 L106]`
44. Find the square near the king that your pieces share. `[C8 L59]`
45. Play the check that brings a piece to that square. `[C8 L59]`
46. Look at the reply. `[C8 L59]`
47. Mate on the shared square. `[C8 L59, C8 L82]`
48. Compare with the quiet move before you choose. `[C8 L59]`
49. Drop the ones with no follow-up. `[C8 L77, C8 L117]`
50. Keep the check that pins the king. `[C8 L77]`
51. Find the piece that steps aside. `[C8 L77]`
52. Use the freed rook or queen. `[C8 L77]`
53. Mate on the joined square. `[C8 L77]`
54. List the checks before you look at the captures. `[C8 L82]`
55. Find the check that opens a line. `[C8 L82]`
56. Play the forced reply. `[C8 L82]`
57. Look at the king's squares. `[C8 L82]`
58. Take material only if the checks fail. `[C8 L82]`
59. Find the one that frees a piece. `[C8 L88]`
60. Play only forcing moves: check, or a reply that must be answered. `[C8 L88]`
61. Keep the king locked. `[C8 L88, C8 L108]`
62. Mate. `[C8 L88, C8 L101, C8 L139]`
63. Do not give the opponent a free move. `[C8 L88]`
64. Drop the checks that lose the queen. `[C8 L90, C8 L195]`
65. Find the capture that takes a defending pawn. `[C8 L90]`
66. Name the square that pawn guarded. `[C8 L90]`
67. Play the check that drives the defender away from it. `[C8 L90]`
68. Mate on that square. `[C8 L90]`
69. Compare with the other checks. `[C8 L90]`
70. Find the square each check makes weak. `[C8 L101]`
71. Ask whether you can reach that square. `[C8 L101]`
72. Play the check with the forced reply. `[C8 L101]`
73. Reach the weak square with the next check. `[C8 L101]`
74. List the checks and drop the ones that lose the queen. `[C8 L106, C8 L139]`
75. Keep the capture with check. `[C8 L106]`
76. Play each reply. `[C8 L106]`
77. Find the mating square for each reply. `[C8 L106]`
78. Choose the line that mates in one. `[C8 L106]`
79. Play the check and the forced capture. `[C8 L108]`
80. Name the piece that is now free. `[C8 L108]`
81. Name the file or rank it uses. `[C8 L108]`
82. Look at the shared square. `[C8 L108]`
83. Mate with the freed piece. `[C8 L108]`
84. List the checks and drop the ones with two replies. `[C8 L116]`
85. Find the check that appears after a quiet look. `[C8 L116]`
86. Play it and read the reply. `[C8 L116]`
87. Check whether the reply leaves a piece unprotected. `[C8 L116]`
88. Win the piece. `[C8 L116]`
89. Evaluate the final position. `[C8 L116]`
90. Play the check that the king must answer with a capture. `[C8 L117]`
91. List the checks that appear. `[C8 L117]`
92. Keep the check that moves the king. `[C8 L117]`
93. Mate on the square the king leaves. `[C8 L117]`
94. Do not worry about a delay that changes nothing. `[C8 L117]`
95. Find the one that also attacks the queen. `[C8 L129]`
96. Count the king's squares. `[C8 L129]`
97. Play it and watch the king leave the queen. `[C8 L129]`
98. Take the queen. `[C8 L129]`
99. Evaluate. `[C8 L129]`
100. Play the sacrifice and list the replies. `[C8 L139]`
101. For each reply, list the checks that appear. `[C8 L139]`
102. Find the one that looks at the mating square. `[C8 L139]`
103. Check the other reply too. `[C8 L139]`
104. For each one, name the spice it makes. `[C8 L167]`
105. For each spice, name the piece that can use it. `[C8 L167]`
106. Drop the checks with no piece to use the spice. `[C8 L167]`
107. Play the check with the most useful spice. `[C8 L167]`
108. Mate with the piece that uses it. `[C8 L167]`
109. List the checks and name the spice of each. `[C8 L170, C8 L175]`
110. Ask which piece can use that spice. `[C8 L170]`
111. Drop the spice that no piece can use. `[C8 L170]`
112. Play the check whose spice your queen can use. `[C8 L170]`
113. Look for the new check the pawn move allows. `[C8 L170]`
114. Mate on the opened file. `[C8 L170]`
115. Put the capture of a pawn near the king first. `[C8 L175]`
116. Look for the square the king needs. `[C8 L175]`
117. Find the check that takes that square away. `[C8 L175]`
118. Take the piece the enemy offers. `[C8 L175]`
119. Mate with the pieces that are left. `[C8 L175]`
120. List every check, even the ones that look weak. `[C8 L190]`
121. Drop the checks with no follow-up. `[C8 L190, C8 L228]`
122. Drop the moves that give the enemy counterplay. `[C8 L190]`
123. Play the forcing check that starts the net. `[C8 L190]`
124. Put the queen on the square that controls the escape square. `[C8 L190]`
125. Mate on the square the lock covers. `[C8 L190]`
126. When you are under pressure, list only the checks. `[C8 L195]`
127. Play the line you want on the board and find the piece that stops it. `[C8 L195]`
128. That piece is your clue. `[C8 L195]`
129. Move that piece with check, so the enemy cannot use the tempo. `[C8 L195]`
130. Finish on the line that is now open. `[C8 L195]`
131. Test the only check and see if it has a follow-up. `[C8 L199]`
132. If the check fails, name the defender of the square you need. `[C8 L199]`
133. Look for a capture that removes it. `[C8 L199]`
134. Prefer the capture that also attacks. `[C8 L199]`
135. Follow the checks that the capture opens. `[C8 L199]`
136. Mate on the square that was blocked before. `[C8 L199]`
137. Look for the follow-up of each one. `[C8 L228]`
138. Play the check that makes a square weak near the king. `[C8 L228]`
139. Follow the forced reply. `[C8 L228]`
140. Mate with the piece that was waiting. `[C8 L228]`
141. Drop the ones that lose the queen for nothing. `[C8 L233]`
142. Test the enemy's best defence, not the polite one. `[C8 L233]`
143. Find the check that makes a square weak. `[C8 L233]`
144. Use the unprotected piece. `[C8 L233]`
145. Take the killer square. `[C8 L233]`
146. List all the checks, and count the material of each. `[C8 L237]`
147. Reject a check with no follow up. `[C8 L237]`
148. Compare two checks, and look at the answers each one allows. `[C8 L237]`
149. Choose the check that keeps your own piece protected. `[C8 L237]`
150. Mate on the square the king must go to. `[C8 L237]`
151. Check all the checks, and look for the pawn move each one makes. `[C8 L244]`
152. Drop the check with no exploitable weakness. `[C8 L244]`
153. Play the check that opens a line for your own piece. `[C8 L244]`
154. Use the opened line with a check. `[C8 L244]`
155. Mate with the piece that covers the last square. `[C8 L244]`
156. List the checks, and look at the piece that gives each one. `[C8 L247]`
157. Drop the checks that help the enemy's pieces. `[C8 L247]`
158. Keep the check that pulls the king to a bad square. `[C8 L247]`
159. Follow the weakness with a second check. `[C8 L247]`
160. Mate on the square the king cannot guard. `[C8 L247]`
161. List the checks first. `[C8 L264]`
162. Follow the most forcing check to its end. `[C8 L264]`
163. Drop the clever move that gives the opponent an escape. `[C8 L264]`
164. Check that the last move is really mate. `[C8 L264]`
165. Confirm no counterplay remains. `[C8 L264]`
166. Find the key defender of the opponent's piece. `[C8 L267]`
167. Look for the check that drags that defender away. `[C8 L267]`
168. Play the check and name the weakness it creates. `[C8 L267]`
169. Take the piece the defender left behind. `[C8 L267]`
170. Promote the pawn the defender can no longer stop. `[C8 L267]`
171. Note the pawn on h6 (a resource, not a weakness). `[C8 L279]`
172. List all checks, including the outrageous Qh8+. `[C8 L279]`
173. Play Qh8+ and follow Kf7. `[C8 L279]`
174. Find the mating square (g7) covered by the pawn and queen. `[C8 L279]`
175. Play Qg7#. `[C8 L279]`
176. Prefer the check that mates in two over the check that wins slowly. `[C8 L279]`
177. Play Bf7+ and list the king's replies (Kxf7, Kf8, Kd8). `[C8 L284]`
178. If Kxf7, play e6+ and win the queen. `[C8 L284]`
179. If Kf8 or Kd8, play Bxg6 and win a piece. `[C8 L284]`
180. Check the bishop on f7 is protected. `[C8 L284]`
181. Verify every reply loses. `[C8 L284]`
182. Play the check. `[C8 L284]`
183. List all checks; note R e8+ (wins queen if taken). `[C8 L286]`
184. Follow Kg7 and look for the fork (Ne6+). `[C8 L286]`
185. Play Ne6+; the pawn must move, lifting the blockade. `[C8 L286]`
186. Play R e7+ and win the queen. `[C8 L286]`
187. Evaluate: queen against rook and knight, take the pawn simply. `[C8 L286]`
188. Prefer the simple win over a forced but delayed one. `[C8 L286]`
189. List checks; note Qh1+ forces Ng1. `[C8 L291]`
190. Play Qh1+ Ng1 Qxg1+ Kxg1. `[C8 L291]`
191. Play Rh1#. `[C8 L291]`
192. Judge the final position. `[C8 L291, C8 L296, C8 L302, C8 L303, C8 L304, C8 L308, C8 L346, C8 L349, C8 L362, C8 L376, C8 L378, C8 L414, C8 L422]`
193. Prefer the check that drags the king to the mating square. `[C8 L291]`
194. Check the killer square is covered. `[C8 L291, C8 L292]`
195. List checks; note Nf1+ (double check). `[C8 L292]`
196. Play Nf1+ Kh1 Qh2+ Nxh2. `[C8 L292]`
197. Play Ng3#. `[C8 L292]`
198. Judge the final position: smothered mate. `[C8 L292]`
199. Prefer the double check over single checks. `[C8 L292, C8 L318]`
200. List checks; note Qxh6+ (sacrifice). `[C8 L296]`
201. Play Qxh6+ Bxh6+ Rxh6+ Kg7 Rh7+ Kxf6 Rxf8#. `[C8 L296]`
202. Prefer the check that opens the file. `[C8 L296]`
203. Check every reply is forced. `[C8 L296, C8 L302, C8 L312, C8 L318, C8 L326, C8 L333, C8 L339, C8 L346, C8 L349, C8 L362, C8 L368, C8 L370, C8 L373, C8 L376, C8 L378, C8 L380, C8 L385, C8 L414, C8 L422, C8 L428, C8 L437, C8 L444, C8 L456, C8 L457, C8 L465]`
204. Verify the mate. `[C8 L296, C8 L303, C8 L304, C8 L308, C8 L318, C8 L322, C8 L326, C8 L333, C8 L339, C8 L368, C8 L370, C8 L373, C8 L380, C8 L385, C8 L428, C8 L444, C8 L456, C8 L457, C8 L465]`
205. List checks; note Rh8+ and Rd8+ both win. `[C8 L302]`
206. Prefer Rh8+ (faster mate). `[C8 L302]`
207. Play Rh8+ Bxh8 Rd8+ Qxd8 Qh7+ Kf8 Qf7#. `[C8 L302]`
208. Verify Kg7 loses faster (Qxh8#). `[C8 L302]`
209. List checks; note Qh7+ and Rxg7+. `[C8 L303]`
210. Reject Rxg7+ (king escapes to f8). `[C8 L303]`
211. Play Qh7+ Kf8 Qxh8+ Bxh8 Rg8#. `[C8 L303]`
212. Prefer the check that takes away the escape square. `[C8 L303]`
213. List checks; note Qxb8+ mates in two. `[C8 L304]`
214. Play Qxb8+ Nxb8 Nb6#. `[C8 L304]`
215. Reject slower checks (Nb6+, Nd6+). `[C8 L304]`
216. Prefer the check that mates fastest. `[C8 L304]`
217. List checks; note Rh6+ forces Kxh6. `[C8 L308]`
218. Play Rh6+ Kxh6 Qh8+ Kg6 Qh5#. `[C8 L308]`
219. Follow gxh6: Qg8 wins. `[C8 L308]`
220. Prefer the check that forces the king to take. `[C8 L308]`
221. List checks; note Rh1+ creates a weakness of the last move. `[C8 L312]`
222. Play Rh1+ Kxh1 Qxh3+ Nh2 Ng3+. `[C8 L312]`
223. Judge the final position: queen won. `[C8 L312]`
224. Prefer the check that wins the queen. `[C8 L312]`
225. Verify the win. `[C8 L312]`
226. List checks; note Nd6+ is a double check. `[C8 L318]`
227. Play Nd6+ Kd8 Qe8+ Nxe8 Nf7+. `[C8 L318]`
228. Judge the final position: mate. `[C8 L318, C8 L322, C8 L326, C8 L333, C8 L339, C8 L368, C8 L370, C8 L373, C8 L380, C8 L385, C8 L428, C8 L444, C8 L456, C8 L457, C8 L465]`
229. List checks; note Qd7+ creates a weakness of the last move. `[C8 L322]`
230. Play Qd7+ Bxd7 Nxf7#. `[C8 L322]`
231. Follow the alternate: Nc6+ Ke8 Na5+ Kd8 Nb7#. `[C8 L322]`
232. Prefer the shorter mate. `[C8 L322]`
233. List checks; note Qh5+ creates a weakness of the last move. `[C8 L326]`
234. Play Qh5+ gxh5 Rh4#. `[C8 L326]`
235. Prefer the check that creates the weakness. `[C8 L326, C8 L362, C8 L373, C8 L376, C8 L380, C8 L385, C8 L414, C8 L422, C8 L428, C8 L437, C8 L444, C8 L456, C8 L457, C8 L465]`
236. List checks; note Qe7+ closes the king. `[C8 L333]`
237. Play Qe7+ Bxe7 Nf7+. `[C8 L333]`
238. Prefer the check that closes the king. `[C8 L333]`
239. List checks; note g5+ clears g4 for the knight. `[C8 L339]`
240. Play g5+ hxg5 Ng4+. `[C8 L339]`
241. Prefer the check that clears the square. `[C8 L339]`
242. List checks; note Qa8+ uses a bouncy road of attack. `[C8 L346]`
243. Play Qa8+ Rd8 d7+ Ke7 Qa3+ b4 Qxb4+ Qd6 Qxd6+. `[C8 L346]`
244. Prefer the check that uses the diagonal. `[C8 L346]`
245. Verify the gain. `[C8 L346, C8 L349, C8 L362, C8 L376, C8 L378, C8 L414, C8 L422, C8 L437]`
246. List checks; note Qa5+ exploits a weakness of the last move. `[C8 L349]`
247. Play Qa5+ Qc3 Qxe5 Nf3+. `[C8 L349]`
248. Prefer the check that exploits the weakness. `[C8 L349]`
249. List checks; note Bc4+ creates a weakness. `[C8 L362]`
250. Play Bc4+ Kf8 Rxe8+ Kxe8 Bb5+. `[C8 L362]`
251. List checks; note g4+ creates a weakness. `[C8 L368]`
252. Play g4+ fxg4+ Nxg4+ g5 Qe8+ Qg6 Nf6#. `[C8 L368]`
253. Prefer the pawn check that creates the weakness. `[C8 L368]`
254. List checks; note Rh8+ liberates the h file. `[C8 L370]`
255. Play Rh8+ Kxh8 Rh1+ Kg8 Rh8+ Kxh8 Qh1+ Kg8 Qh7++. `[C8 L370]`
256. Prefer the check that liberates the file. `[C8 L370]`
257. List checks; note Re7 creates a weakness. `[C8 L373]`
258. Play Re7 Qxe7 Qd5+ Qf7 Qxf7#. `[C8 L373]`
259. List checks; note Bg5+ creates a weakness. `[C8 L376]`
260. Play Bg5+ Kxg5 Nxf7+. `[C8 L376]`
261. List checks; note Rh4+ liberates a diagonal. `[C8 L378]`
262. Play Rh4+ Nxh4 Qh5+. `[C8 L378]`
263. Prefer the check that liberates the diagonal. `[C8 L378]`
264. List checks; note Qe6+ creates a weakness. `[C8 L380]`
265. Play Qe6+ Kf8 Nh6 gxh6 Bxh6++. `[C8 L380]`
266. List checks; note Rg8+ creates a weakness. `[C8 L385, C8 L465]`
267. Play Rg8+ Rxg8 Bxf6+ Rg7 Bxg7++. `[C8 L385]`
268. List checks; note Nf6+ creates a weakness. `[C8 L414]`
269. Play Nf6+ gxf6 Rxe5 f5 Qg5+ Kh8 Qf6+ Kg8 Rxf5. `[C8 L414]`
270. List checks; note Bb5+ creates a weakness. `[C8 L422]`
271. Play Bb5+ Qxb5 Rc7. `[C8 L422]`
272. List checks; note Qg2+ creates a weakness. `[C8 L428]`
273. Play Qg2+ Rxg2 fxg2++. `[C8 L428]`
274. List checks; note Bc3+ creates a weakness. `[C8 L437]`
275. Play Bc3+ Qxc3 a5+. `[C8 L437]`
276. Judge the final position: winning. `[C8 L437]`
277. List checks; note Rg3+ creates a weakness. `[C8 L444]`
278. Play Rg3+ Kxg3 Qe3+ Kh2 Qxf2+ Bg2 Qxg2++. `[C8 L444]`
279. List checks; note Bxg3+ creates a weakness. `[C8 L456]`
280. Play Bxg3+ Kxg3 Qg5+ Kh2 Qf4+ Kg1 Qxc1+. `[C8 L456]`
281. List checks; note Bd5+ creates a weakness. `[C8 L457]`
282. Play Bd5+ cxd5 Qxd5+ Ke8 Qe6+ Qe7 Qxe7. `[C8 L457]`
283. Play Rg8+ Kh7 2.Qg6+ fxg6 3.fxg6+ Kxg8 4.f7++. `[C8 L465]`

## Tips

1. For each check, ask if his king must move. `[C5 L49]`
2. Prefer the line where he has no counterplay. `[C5 L49]`
3. A queen for two rooks is not always a win. `[C5 L49]`
4. List all the checks first. `[C5 L180]`
5. Prefer the check that takes a square. `[C5 L180]`
6. Count his blocks. `[C5 L180]`
7. A check that blocks your own rook is not a resource. `[C8 L35]`
8. Count the replies, not the beauty of the move. `[C8 L35]`
9. A forced reply leaves a square unguarded. `[C8 L35]`
10. The fastest win is the best win. `[C8 L35]`
11. The board changes after every reply. Check again. `[C8 L36]`
12. A pawn that recaptures leaves the squares it covered. `[C8 L36]`
13. A new check after the reply is often the real point. `[C8 L36]`
14. If both replies lose, the first move is safe. `[C8 L36]`
15. A check that frees the opponent's rook is not a check, it is a gift. `[C8 L39]`
16. Every square you open for their king costs you a tempo. `[C8 L39]`
17. A sacrifice with a forced reply is safer than a quiet check. `[C8 L39]`
18. Sort the checks by what the reply gives them. `[C8 L39]`
19. One check is a candidate like any other. `[C8 L43]`
20. A check that is also a capture does two jobs. `[C8 L43]`
21. The reply decides the value of the check. `[C8 L43]`
22. A simple win is still a win. `[C8 L43]`
23. The obvious check is often the weakest. `[C8 L55]`
24. A sacrifice check can be the easiest to calculate. `[C8 L55]`
25. Look at the king's squares after each check. `[C8 L55]`
26. Do not stop at the first check that looks fine. `[C8 L55]`
27. The king's square decides the value of the check. `[C8 L57]`
28. A check that frees your bishop is a double move. `[C8 L57]`
29. "No follow-up" is a reason to drop a check. `[C8 L57]`
30. A material win is enough. `[C8 L57]`
31. One check is easy to calculate. `[C8 L59]`
32. A piece near the king is a signal, not a detail. `[C8 L59]`
33. The check can be the taxi, not the blow. `[C8 L59]`
34. A quiet move that does not limit the replies gives the defender time. `[C8 L59]`
35. A pin gives the king one reply. `[C8 L77]`
36. A check can join a piece to a square. `[C8 L77]`
37. A piece that steps aside frees the one behind it. `[C8 L77]`
38. One reply is cheap to calculate. `[C8 L77]`
39. A quiet capture gives the opponent a free move. `[C8 L82]`
40. A check that opens a diagonal is strong. `[C8 L82]`
41. The forced reply makes the line cheap. `[C8 L82]`
42. Mate beats material. `[C8 L82]`
43. A check that frees a bishop is two moves in one. `[C8 L88]`
44. With an open king of your own, only checks are safe. `[C8 L88]`
45. Keep the cage at every move. `[C8 L88]`
46. A quiet move in a sharp position is a lost tempo. `[C8 L88]`
47. A pawn in front of the king defends squares. `[C8 L90]`
48. A failed check can work after the king is pushed. `[C8 L90]`
49. The defender's best square is the target. `[C8 L90]`
50. Two checks in a row can take one defence away. `[C8 L90]`
51. A weakness you cannot reach is not a weakness. `[C8 L101]`
52. A forced recapture leaves the square it guarded. `[C8 L101]`
53. The second check is the one that mates. `[C8 L101]`
54. Two checks can make the same square weak or strong. `[C8 L101]`
55. A capture with check frees a file. `[C8 L106]`
56. Two replies can need two mating squares. `[C8 L106]`
57. A queen with no line is not a dead queen. `[C8 L106]`
58. Drop the checks that lose the queen. `[C8 L106]`
59. A forced capture frees the piece behind it. `[C8 L108]`
60. Two spices on one square is a strong signal. `[C8 L108]`
61. A rook that reaches an open file mates. `[C8 L108]`
62. The queen offer is cheap to calculate. `[C8 L108]`
63. Two replies means two lines to calculate. `[C8 L116]`
64. A pawn on the king's rank hides a check. `[C8 L116]`
65. An unprotected piece is the goal. `[C8 L116]`
66. Evaluate the position at the end. `[C8 L116]`
67. A capture by the king puts it on one square. `[C8 L117]`
68. The last check comes from the file the king left. `[C8 L117]`
69. A block that delays is not a defence. `[C8 L117]`
70. Drop the checks with no pieces behind them. `[C8 L117]`
71. A check plus a threat to the queen is two reasons. `[C8 L129]`
72. The king must leave a piece it cannot defend. `[C8 L129]`
73. A cage around the king wins the queen. `[C8 L129]`
74. One strong check beats many weak ones. `[C8 L129]`
75. Two knight checks can differ by one square. `[C8 L139]`
76. The knight that looks at the corner is the one. `[C8 L139]`
77. A sacrifice with two replies needs two mates. `[C8 L139]`
78. Running out of pieces is a sign to drop a line. `[C8 L139]`
79. A check can block your own line. `[C8 L167]`
80. A weakness is worth nothing without a piece to use it. `[C8 L167]`
81. Order the checks by the spice you can use. `[C8 L167]`
82. A rook offer can bring the mate. `[C8 L167]`
83. The same spice can be useful or useless. `[C8 L170]`
84. A queen near the file uses the opening at once. `[C8 L170]`
85. A knight check can force a pawn move. `[C8 L170]`
86. Look for the new check after the pawn moves. `[C8 L170]`
87. A pawn near the king is a key piece. `[C8 L175]`
88. A capture with check is high priority. `[C8 L175]`
89. Lazy evaluation: stop when you have the win. `[C8 L175]`
90. The piece that blocks the king is worth more than a pawn. `[C8 L175]`
91. Two similar checks are not equal: one controls an escape square. `[C8 L190]`
92. The square closer to the king locks more. `[C8 L190]`
93. Counterplay can spoil a good attack. `[C8 L190]`
94. A rook given on h8 is worth it when the mate follows. `[C8 L190]`
95. A move that locks the king and opens a line is worth a lot. `[C8 L195]`
96. Your own piece can block your best line. `[C8 L195]`
97. A check must be answered, so it wins a tempo. `[C8 L195]`
98. The capture of your queen makes a check the best move. `[C8 L195]`
99. A blocked file needs one capture, not a better check. `[C8 L199]`
100. The capture that attacks is stronger than the capture that does not. `[C8 L199]`
101. Keep the checks coming after the enemy adds a defender. `[C8 L199]`
102. A mate threat can also be a quiet threat. `[C8 L199]`
103. A weakness with no piece to use it is not spice. `[C8 L228]`
104. The weakness of the last move is often the mate square. `[C8 L228]`
105. A covered escape square is a cage. `[C8 L228]`
106. Small checks can be the winning ones. `[C8 L228]`
107. A crazy check can be the best one. `[C8 L233]`
108. The enemy is not obliged to play the king move you want. `[C8 L233]`
109. An unprotected queen is the simplest weakness. `[C8 L233]`
110. The weakness of the last move lasts one move. `[C8 L233]`
111. A check that gives the enemy a free square is weaker than one that does not. `[C8 L237]`
112. Count the enemy replies, not only your own moves. `[C8 L237]`
113. Protect the piece that does the mating work. `[C8 L237]`
114. The same mate often comes from two different squares. `[C8 L237]`
115. A pawn that moves opens a file and closes a square at the same time. `[C8 L244]`
116. The weakness of the last move must be exploitable, or it is nothing. `[C8 L244]`
117. A knight on f2 covers the square next to the king. `[C8 L244]`
118. Two checks can share one idea, and only one of them works. `[C8 L244]`
119. A queen check can block your own pieces. `[C8 L247]`
120. The king that must take a piece leaves its square. `[C8 L247]`
121. Run the line with checks, or the enemy gets a free move. `[C8 L247]`
122. The strongest check is often not the queen check. `[C8 L247]`
123. A check that forces a capture is the highest priority. `[C8 L264]`
124. A clever move that offers an escape is a trap for you. `[C8 L264]`
125. Follow the checks before you try to be clever. `[C8 L264]`
126. A pawn that supports the mating rook is part of the mate. `[C8 L264]`
127. The king is a bad defender; drag it away. `[C8 L267]`
128. A check that removes a defender is a major threat. `[C8 L267]`
129. A pawn that queens is worth more than a piece. `[C8 L267]`
130. Evaluate the key defender before you calculate. `[C8 L267]`
131. The pawn on h6 covers g7, so Qg7 is supported. `[C8 L279]`
132. R e8+ wins but is slower; Qh8+ mates. `[C8 L279]`
133. Test even the outrageous-looking checks. `[C8 L279]`
134. The king has no escape after Qg7. `[C8 L279]`
135. Bf7+ works because the bishop is protected. `[C8 L284]`
136. e6+ is the key follow-up after Kxf7. `[C8 L284]`
137. Kf8 and Kd8 both lose to Bxg6. `[C8 L284]`
138. Count replies before committing. `[C8 L284]`
139. R e8+ is the spice; Re8? ...Rxe8 loses the queen. `[C8 L286]`
140. Ne6+ forks king and queen and lifts the blockade. `[C8 L286]`
141. The pawn move opens the seventh rank. `[C8 L286]`
142. Take the pawn simply when ahead. `[C8 L286]`
143. Qh1+ works because it forces Ng1. `[C8 L291]`
144. Qxg1+ drags the king to g1. `[C8 L291]`
145. h1 is the killer common square. `[C8 L291]`
146. Rh1# is mate, not just a check. `[C8 L291]`
147. Nf1+ works because it is a double check. `[C8 L292]`
148. The king must move, simplifying calculation. `[C8 L292]`
149. Nxh2 is forced; Ng3# mates. `[C8 L292]`
150. Smothered mate is the final blow. `[C8 L292]`
151. Qxh6+ works because it opens the h-file. `[C8 L296]`
152. Bxh6+ is forced. `[C8 L296]`
153. Rxh6+ drives the king to g7. `[C8 L296]`
154. Rh7+ Kxf6 Rxf8# is the mate. `[C8 L296]`
155. Rh8+ works because it distracts the bishop. `[C8 L302]`
156. Bxh8 Rd8+ Qxd8 Qh7+ Kf8 Qf7# is the mate. `[C8 L302]`
157. Kg7 loses faster (Qxh8#). `[C8 L302]`
158. Switching move order can help. `[C8 L302]`
159. Qh7+ works because it takes away the escape square. `[C8 L303]`
160. Kxh7 loses to Rxg7+ Rxg7 Rxg7. `[C8 L303]`
161. g8 is the killer common square. `[C8 L303]`
162. Rxg7+ fails: king escapes. `[C8 L303]`
163. Qxb8+ works because it mates in two. `[C8 L304]`
164. Nxb8 is forced; Nb6# mates. `[C8 L304]`
165. Nb6+ is winning but slower. `[C8 L304]`
166. Efficiency matters. `[C8 L304]`
167. Rh6+ works because it forces Kxh6. `[C8 L308]`
168. Qh8+ drives the king to g6. `[C8 L308]`
169. Qh5# mates (pawn covers f5). `[C8 L308]`
170. gxh6 loses to Qg8. `[C8 L308]`
171. Rh1+ works because it creates the weakness of the last move. `[C8 L312]`
172. Qxh3+ forces Nh2. `[C8 L312]`
173. Ng3+ wins the queen. `[C8 L312]`
174. The king has no escape. `[C8 L312, C8 L318, C8 L322, C8 L326, C8 L333, C8 L339, C8 L346, C8 L349, C8 L362, C8 L368, C8 L370, C8 L373, C8 L376, C8 L378, C8 L380, C8 L385, C8 L414, C8 L422, C8 L428, C8 L437, C8 L444, C8 L456, C8 L457, C8 L465]`
175. Nd6+ works because it is a double check. `[C8 L318]`
176. Kd8 is forced. `[C8 L318]`
177. Qe8+ Nxe8 Nf7+ mates. `[C8 L318]`
178. Qd7+ works because it creates a weakness of the last move. `[C8 L322]`
179. Bxd7 is forced; Nxf7# mates. `[C8 L322]`
180. Nc6+ is a winning alternate. `[C8 L322]`
181. Qh5+ works because it creates a weakness of the last move. `[C8 L326]`
182. gxh5 is forced. `[C8 L326]`
183. Rh4# mates. `[C8 L326]`
184. Qe7+ works because it closes the king. `[C8 L333]`
185. Bxe7 is forced; Nf7+ mates. `[C8 L333]`
186. The knight delivers the smothered mate. `[C8 L333]`
187. g5+ works because it clears g4 for the knight. `[C8 L339]`
188. hxg5 is forced; Ng4+ mates. `[C8 L339]`
189. A pawn can clear a square. `[C8 L339]`
190. Qa8+ works because it uses a bouncy road of attack. `[C8 L346]`
191. Rd8 is forced; d7+ Ke7 Qa3+ b4 Qxb4+ Qd6 Qxd6+ wins the queen. `[C8 L346]`
192. A queen can bounce via A8-A3. `[C8 L346]`
193. Qa5+ works because it exploits a weakness of the last move. `[C8 L349]`
194. Qc3 is forced; Qxe5 Nf3+ wins the queen. `[C8 L349]`
195. A queen can bounce via A5. `[C8 L349]`
196. Bc4+ works because it creates a weakness. `[C8 L362]`
197. Kf8 is forced; Rxe8+ Kxe8 Bb5+ wins material. `[C8 L362]`
198. A bishop can create a weakness. `[C8 L362, C8 L376, C8 L422, C8 L437, C8 L456, C8 L457]`
199. g4+ works because it creates a weakness. `[C8 L368]`
200. fxg4+ is forced; Nxg4+ g5 Qe8+ Qg6 Nf6# mates. `[C8 L368]`
201. A pawn can deliver a check. `[C8 L368]`
202. Rh8+ works because it liberates the h file. `[C8 L370]`
203. Kxh8 is forced; Rh1+ Kg8 Rh8+ Kxh8 Qh1+ Kg8 Qh7++ mates. `[C8 L370]`
204. A rook can liberate a file. `[C8 L370]`
205. Re7 works because it creates a weakness. `[C8 L373]`
206. Qxe7 is forced; Qd5+ Qf7 Qxf7# mates. `[C8 L373]`
207. A rook can create a weakness. `[C8 L373, C8 L385, C8 L444, C8 L465]`
208. Bg5+ works because it creates a weakness. `[C8 L376]`
209. Kxg5 is forced; Nxf7+ wins the queen. `[C8 L376]`
210. Rh4+ works because it liberates a diagonal. `[C8 L378]`
211. Nxh4 is forced; Qh5+ wins. `[C8 L378]`
212. 2...Qh6 loses to Qxf7+ mate. `[C8 L378]`
213. Qe6+ works because it creates a weakness (f6). `[C8 L380]`
214. Kf8 is forced; Nh6 gxh6 Bxh6++ mates. `[C8 L380]`
215. A queen can create a weakness. `[C8 L380, C8 L428]`
216. Rg8+ works because it creates a weakness (f6). `[C8 L385, C8 L465]`
217. Rxg8 is forced; Bxf6+ Rg7 Bxg7++ mates. `[C8 L385]`
218. Nf6+ works because it creates a weakness. `[C8 L414]`
219. gxf6 is forced; Rxe5 f5 Qg5+ Kh8 Qf6+ Kg8 Rxf5 wins. `[C8 L414]`
220. A knight can create a weakness. `[C8 L414]`
221. Bb5+ works because it creates a weakness. `[C8 L422]`
222. Qxb5 is forced; Rc7 wins. `[C8 L422]`
223. Qg2+ works because it creates a weakness. `[C8 L428]`
224. Rxg2 is forced; fxg2++ mates. `[C8 L428]`
225. Bc3+ works because it creates a weakness. `[C8 L437]`
226. Qxc3 is forced; a5+ wins the queen. `[C8 L437]`
227. Rg3+ works because it creates a weakness. `[C8 L444]`
228. Kxg3 is forced; Qe3+ Kh2 Qxf2+ Bg2 Qxg2++ mates. `[C8 L444]`
229. Bxg3+ works because it creates a weakness. `[C8 L456]`
230. Kxg3 is forced; Qg5+ Kh2 Qf4+ Kg1 Qxc1+ mates. `[C8 L456]`
231. Bd5+ works because it creates a weakness. `[C8 L457]`
232. cxd5 is forced; Qxd5+ Ke8 Qe6+ Qe7 Qxe7 mates. `[C8 L457]`
233. Kh7 is forced; Qg6+ fxg6 fxg6+ Kxg8 f7++ mates. `[C8 L465]`

## When to use it

1. When two checks both look good, take the one with fewer replies. `[C5 L49]`
2. When a capture ends the defence, take it even if a check is available. `[C5 L49]`
3. When his king has a flight square, cut it first. `[C5 L49]`
4. When the line is long, look for the short clear one. `[C5 L49]`
5. When his king is on the edge. `[C5 L180]`
6. When his pieces can block a file. `[C5 L180]`
7. When two checks look similar. `[C5 L180]`
8. When time is short. `[C5 L180]`
9. Two checks are available: compare the replies. `[C8 L35]`
10. One check gives the opponent a choice: look at the other one. `[C8 L35]`
11. You see a forcing win: play it, do not look for a prettier one. `[C8 L35]`
12. Time is short: choose the line with the fewest replies. `[C8 L35]`
13. Your check is taken by a pawn: look at the squares that pawn left. `[C8 L36]`
14. Your first check gains little: look for the second one. `[C8 L36]`
15. The opponent has two replies: check that both lose. `[C8 L36]`
16. You see a capture with check: test it first. `[C8 L36]`
17. You have several checks: list what each reply gives. `[C8 L39]`
18. A check opens a flight square: drop it. `[C8 L39]`
19. The opponent's rook is passive: do not wake it up. `[C8 L39]`
20. The only good check is a sacrifice: play it. `[C8 L39]`
21. You have one check: play it on the board in your head. `[C8 L43]`
22. The check is a capture: test it first. `[C8 L43]`
23. The reply is forced: look for the mate. `[C8 L43]`
24. Nothing else works: the check is the move. `[C8 L43]`
25. Two checks: test both before you choose. `[C8 L55]`
26. The obvious check gains nothing: drop it. `[C8 L55]`
27. A sacrifice check cages the king: play it. `[C8 L55]`
28. The mate is one move away: find the check. `[C8 L55]`
29. Two checks: compare the king's destination. `[C8 L57]`
30. A check drives the king away from your bishop: look again. `[C8 L57]`
31. A check gains nothing: drop it. `[C8 L57]`
32. Material is enough: take it. `[C8 L57]`
33. Only one check: calculate it first. `[C8 L59]`
34. A piece looks at a square near the king: find the mate there. `[C8 L59]`
35. The check is a sacrifice: count the replies. `[C8 L59]`
36. A quiet move looks strong: test the defender's answer. `[C8 L59]`
37. Two checks: keep the one that pins. `[C8 L77]`
38. The king has one square: mate there. `[C8 L77]`
39. A piece blocks your rook: move it. `[C8 L77]`
40. Nothing follows a check: drop it. `[C8 L77]`
41. A capture looks good: check first. `[C8 L82]`
42. The opponent threatens mate: the checks come first. `[C8 L82]`
43. A check that opens a line: calculate it. `[C8 L82]`
44. No mate: take the material. `[C8 L82]`
45. Your king is open: check only. `[C8 L88]`
46. A piece is blocked: free it with a check. `[C8 L88]`
47. The king is caged: do not open it. `[C8 L88]`
48. The checks run out: count the position. `[C8 L88]`
49. The queen checks all lose: try the capture. `[C8 L90]`
50. The defender blocks on one square: push the king away. `[C8 L90]`
51. A pawn guards the king: take it. `[C8 L90]`
52. A check fails: try the next check. `[C8 L90]`
53. A weakness appears: test whether you can reach it. `[C8 L101]`
54. A rook must take: look at the square it guarded. `[C8 L101]`
55. One check fails: try the other one first. `[C8 L101]`
56. The mate is one square away: take it. `[C8 L101]`
57. A capture with check is available: calculate it. `[C8 L106]`
58. The rook must take: look at the file it leaves. `[C8 L106]`
59. The queen has one square: free it. `[C8 L106]`
60. The king can move: have a mate ready. `[C8 L106]`
61. The bishop must take: look at the file it leaves. `[C8 L108]`
62. A rook is blocked: free it. `[C8 L108]`
63. A shared square appears: mate there. `[C8 L108]`
64. The king is caged: the mate is short. `[C8 L108]`
65. A check has two replies: keep it last. `[C8 L116]`
66. The king's rank is almost open: look for the rook. `[C8 L116]`
67. The queen must take: check her defenders. `[C8 L116]`
68. You win a queen: count the rest. `[C8 L116]`
69. The king must take: note its square. `[C8 L117]`
70. Two checks fail: try the bishop check. `[C8 L117]`
71. The rook can reach the first rank: mate. `[C8 L117]`
72. The opponent blocks: mate anyway. `[C8 L117]`
73. Many checks: find the one that also hits the queen. `[C8 L129]`
74. The king has no square: take the loose piece. `[C8 L129]`
75. The queen is near the king: check her. `[C8 L129]`
76. No mate: win the queen. `[C8 L129]`
77. Two checks look equal: find the shared square. `[C8 L139]`
78. The king must take: count the checks that appear. `[C8 L139]`
79. The corner is the target: use the knight. `[C8 L139]`
80. One line mates: keep looking. `[C8 L139]`
81. Many checks look alike: test the spice of each. `[C8 L167]`
82. Your own pawn blocks the file: drop that check. `[C8 L167]`
83. The mate is ready: give the check that makes it. `[C8 L167]`
84. The enemy must take: the mate is next. `[C8 L167]`
85. A capture opens a file: check your pieces can use it. `[C8 L170]`
86. No rook for h8: use the queen near the file. `[C8 L170]`
87. The knight check forces a pawn: play it. `[C8 L170]`
88. The king cannot go to g1: mate on the file. `[C8 L170]`
89. A pawn can be taken with check: look at it first. `[C8 L175]`
90. Many checks: take the one with the most spice. `[C8 L175]`
91. The king needs a square: take it away. `[C8 L175]`
92. The win is clear: stop calculating. `[C8 L175]`
93. Your queen can go to h5 or h4: take h5. `[C8 L190]`
94. Your attack gives checks away: stop and find a forcing move. `[C8 L190]`
95. The king has one escape square: cover it. `[C8 L190]`
96. The mate is two checks away: play it. `[C8 L190]`
97. Your queen is attacked: look for a check first. `[C8 L195]`
98. Your line is blocked: move the blocker with check. `[C8 L195]`
99. The king must take: follow up on the file. `[C8 L195]`
100. The enemy must block: take the blocker. `[C8 L195]`
101. Your check goes nowhere: find the pawn in the way. `[C8 L199]`
102. Two captures work: take the one that attacks. `[C8 L199]`
103. The enemy gives the king air: keep checking anyway. `[C8 L199]`
104. The last mate is on h8: play it. `[C8 L199]`
105. Two checks: find the follow-up of each. `[C8 L228]`
106. Your rook can go to g8: check what it makes weak. `[C8 L228]`
107. The king has no escape: mate on the empty square. `[C8 L228]`
108. The enemy must take: mate next. `[C8 L228]`
109. Your queen check looks absurd: test it anyway. `[C8 L233]`
110. The queen is taken: mate on the weakened square. `[C8 L233]`
111. The king moves instead: take the queen. `[C8 L233]`
112. The defence has an extra move: count it first. `[C8 L233]`
113. Two similar checks: compare the enemy answers. `[C8 L237]`
114. The enemy gains a capture: drop that check. `[C8 L237]`
115. The king is on the back rank: mate on the square next to it. `[C8 L237]`
116. A check forces a pawn move: look at the file it opens. `[C8 L244]`
117. The king is pushed back: mate on the back rank. `[C8 L244]`
118. The weakness is not exploitable: choose the other check. `[C8 L244]`
119. Many checks: test the cheapest piece first. `[C8 L247]`
120. A queen check closes your own line: drop it. `[C8 L247]`
121. The king takes: the square behind it is weak. `[C8 L247]`
122. The opponent has a resource: prefer the forcing check. `[C8 L264]`
123. A mate looks available on two squares: choose the forced one. `[C8 L264]`
124. You are tempted by a clever capture: test the escape first. `[C8 L264]`
125. The king is on the back rank: count the checks on the eighth rank. `[C8 L264]`
126. The king defends the queen: look for the check that moves it. `[C8 L267]`
127. A pawn is one step from queening: count the defender's squares. `[C8 L267]`
128. Many checks on the board: prioritize the one that drags the defender. `[C8 L267]`
129. Time is short: prime yourself on the key defender first. `[C8 L267]`
130. A pawn on the sixth rank near the enemy king. `[C8 L279]`
131. The opponent's king has one flight square. `[C8 L279, C8 L291]`
132. You have a queen and a pawn cooperating. `[C8 L279]`
133. A slower winning check exists; look for the faster one. `[C8 L279]`
134. The opponent's king is on e8 and f7 is reachable. `[C8 L284]`
135. Your bishop on b3/f7 line is protected. `[C8 L284]`
136. A pawn on e5 supports e6+. `[C8 L284]`
137. The opponent's queen is loose after the check. `[C8 L284]`
138. A check wins material if taken. `[C8 L286]`
139. A knight can fork king and queen after the king runs. `[C8 L286]`
140. A pawn blocks a rank; a check can make it move. `[C8 L286]`
141. You are ahead and want a simple win. `[C8 L286]`
142. A check can force a piece to a square. `[C8 L291]`
143. A rook is ready for the mating square. `[C8 L291]`
144. The killer square is visible. `[C8 L291, C8 L292]`
145. A double check is available. `[C8 L292, C8 L318]`
146. The opponent's king is smothered. `[C8 L292]`
147. A knight can deliver the mate. `[C8 L292, C8 L304, C8 L318, C8 L322]`
148. The opponent's king is in a cage. `[C8 L296, C8 L302, C8 L303, C8 L304, C8 L308, C8 L312, C8 L318, C8 L322, C8 L326, C8 L333, C8 L339, C8 L346, C8 L349, C8 L362, C8 L368, C8 L370, C8 L373, C8 L376, C8 L378, C8 L380, C8 L385, C8 L414, C8 L422, C8 L428, C8 L437, C8 L444, C8 L456, C8 L457, C8 L465]`
149. A queen sacrifice can open a file. `[C8 L296]`
150. A rook is ready on the file. `[C8 L296]`
151. Every reply is forced. `[C8 L296]`
152. Several checks win; some are faster. `[C8 L302]`
153. A defender can be distracted. `[C8 L302]`
154. A killer square is visible. `[C8 L302]`
155. A check can take away an escape square. `[C8 L303]`
156. Doubled rooks provide a killer square. `[C8 L303]`
157. You need to keep the king locked. `[C8 L303]`
158. Several checks win; some mate faster. `[C8 L304]`
159. A queen can force a piece to take. `[C8 L304]`
160. A check can force the king to take. `[C8 L308]`
161. A killer common square is visible (h5). `[C8 L308]`
162. A pawn can cover the escape square. `[C8 L308]`
163. A check can create a weakness of the last move. `[C8 L312, C8 L322, C8 L326]`
164. A knight is ready for the final square. `[C8 L312, C8 L339, C8 L349, C8 L368, C8 L376]`
165. The opponent's queen is vulnerable. `[C8 L312]`
166. The checks are forced. `[C8 L318, C8 L333, C8 L339, C8 L346, C8 L349, C8 L362, C8 L368, C8 L370, C8 L373, C8 L376, C8 L378, C8 L380, C8 L385, C8 L414, C8 L422, C8 L428, C8 L437, C8 L444, C8 L456, C8 L457, C8 L465]`
167. Two winning lines exist. `[C8 L322]`
168. A rook is ready for the final square. `[C8 L326, C8 L414, C8 L422]`
169. The opponent has no good move. `[C8 L326]`
170. A check can close all escape squares. `[C8 L333]`
171. A knight is ready for the smothered mate. `[C8 L333]`
172. A check can clear a square (g4). `[C8 L339]`
173. A check can use a bouncy road of attack (A3-F8 diagonal). `[C8 L346]`
174. A queen is ready for the final square. `[C8 L346, C8 L370, C8 L373, C8 L378, C8 L444, C8 L456, C8 L457]`
175. A check can exploit a weakness of the last move. `[C8 L349]`
176. A check can create a weakness. `[C8 L362, C8 L373, C8 L376]`
177. A bishop is ready for the final square. `[C8 L362, C8 L380, C8 L385]`
178. A pawn check can be stronger than a queen check. `[C8 L368]`
179. A check can liberate a file (h file). `[C8 L370]`
180. A check can liberate a diagonal (h5-f7). `[C8 L378]`
181. A check can create a weakness of the last move (f6). `[C8 L380, C8 L385, C8 L414]`
182. A check can create a weakness of the last move (b5). `[C8 L422]`
183. A check can create a weakness of the last move (g2). `[C8 L428]`
184. A pawn is ready for the final square. `[C8 L428, C8 L437, C8 L465]`
185. A check can create a weakness of the last move (c3). `[C8 L437]`
186. A check can create a weakness of the last move (g3). `[C8 L444, C8 L456]`
187. A check can create a weakness of the last move (d5). `[C8 L457]`
188. A check can create a weakness of the last move (g8). `[C8 L465]`

## Limits, exceptions and contrary cases

1. The clearest check is not always the strongest. If the forcing line wins more material, a little resistance does not matter. `[C5 L49]`
2. The flashiest check is not always the best. If he can block it, a simpler check wins. `[C5 L180]`
3. Fewer replies do not always mean a better move. A forced check can lead to a lost endgame, and a check with several replies can still be winning. The transcript uses the reply count to sort the candidates, not to judge them. The calculation still has to show the win. `[C8 L35]`
4. Not every check makes a second one, and a player who gives a check hoping for a follow-up can lose the initiative. The transcript's line works because the reply is forced. When the opponent has a free choice, the follow-up may not exist at all. `[C8 L36]`
5. The rule can be taken too far. A check that gives the opponent a small concession can still be the best move, and a player who rejects every untidy check can miss the win. The transcript keeps the checks that force the reply. The test is the position after the reply, not the look of the move. `[C8 L39]`
6. A single check can be a wasted tempo when the reply improves the opponent's position. The transcript's check worked because the reply was forced. When the reply has a choice that helps them, the check is not a resource. `[C8 L43]`
7. Looking for a better check on every move costs time, and the first check is often correct. The transcript's method is to test quickly and compare. In a fast game the first good check is usually the move. `[C8 L55]`
8. A material win is not always enough, and the opponent's counterplay can be worth more than the piece. The transcript's example is a crushing capture. Count the whole position, not only the material. `[C8 L57]`
9. A sacrifice check can be a waste when a quiet move also wins, and it can be unsound when the king has more than one reply. The transcript's line is forced. A quiet move that keeps the material is also a good move. `[C8 L59]`
10. A pin can be broken by a check or by a capture, and the joined piece may be taken. The transcript's line is forced. When the pin can be broken, the joined square is not a mating square. `[C8 L77]`
11. A check can be the wrong move when it opens a line for the defender, and a quiet move can win the game when the checks all fail. The transcript's line is a forced mate. When the checks do not mate, material is the result. `[C8 L82]`
12. Running a long chain of checks is only safe while every reply is forced. The transcript's lines are forced. One free move for the defender can end the attack and lose the game. `[C8 L88]`
13. A capture that takes a pawn can open the file for the defender's rooks too, and the failed check may be the only idea. The transcript's line is forced. When the defender has a second square, the attack stalls. `[C8 L90]`
14. A weakness that is reachable can still be guarded again, and the forced reply may improve the defender's position. The transcript's line is a forced mate. When the square can be defended in time, the checks gain nothing. `[C8 L101]`
15. A capture that frees a file can free the defender's pieces too, and the mating square may be guarded. The transcript's line mates on both replies. When one reply holds, the capture is only a trade. `[C8 L106]`
16. A queen offer that is refused wins nothing, and the freed rook may face a block. The transcript's line is a forced mate. When the defender can decline, the offer is a lost queen. `[C8 L108]`
17. A check that wins a queen can leave your own king weak, and the queen may be defended by a piece you missed. The transcript's line wins material. Count the remaining material, not only the queen. `[C8 L116]`
18. A check that pulls the king forward can give it a better square, and the mate may need a piece you have traded. The transcript's line mates on every reply. When one reply holds, the first check is only a check. `[C8 L117]`
19. A check that attacks the queen can be answered by a capture of your checking piece, and the queen may be defended. The transcript's line wins the queen. When the queen can be defended, the check gains only a pawn. `[C8 L129]`
20. The checking that shares the square can also be taken, and the corner may have a defender. The transcript's line mates on both replies. When the square is guarded, the other knight check may be better. `[C8 L139]`
21. The enemy may not take the offered piece, and the mate square may be guarded. The transcript's line wins in every reply. Count the guards on the mate square first. `[C8 L167]`
22. The pawn need not move when the knight can be taken, and the queen may not reach the file in time. The transcript's line has one move for the pawn. Check that move. `[C8 L170]`
23. A pawn capture can be a waste of a tempo when the king escapes, and the ordering is a guess until you check it. The transcript's line mates. Confirm the lock before you take the pawn. `[C8 L175]`
24. The queen check on h5 is only good when the king must stay near it. The transcript's line mates in four moves in this position. In another position the same check can be a lost tempo, so find the mate before you offer the rook. `[C8 L190]`
25. The bishop check works here because the enemy has only one reply and every later move is forced. The mate needs the enemy king to take on h7, and in this position it has no other move. In another position the same bishop move can lose a piece, so count the replies. `[C8 L195]`
26. The mate in the example needs black to add the bishop on g7. If black instead plays a quiet move, white takes on h7 at once for mate, so the threat is the real point. The win is in the attack, not in one exact line. `[C8 L199]`
27. No board image came with this lecture, so the position could not be checked and no example is taken from it. The method above is what the lecture teaches. `[C8 L228, C8 L233]`
28. The bank position for puzzle id 672 was checked with python-chess. White has no knight in it, so the knight check on f6 of the transcript is not legal. The position of the lecture is not that puzzle, so no example comes from it. `[C8 L237]`
29. The bank position for puzzle id 704 was checked with python-chess. Black has no knight in it, so the knight check on f3 of the transcript is not legal. The position of the lecture is not that puzzle, so no example comes from it. `[C8 L244]`
30. The bank's record for puzzle id 712 holds a different board. The FEN of that id sits one record back, in the record of puzzle 708, and the line mates there. Example 1 uses that position; the report says the same. `[C8 L247]`
31. A forcing check fails when it gives the opponent a counter-check or a saving capture. If the check can be met without changing the result, the clever move may be better. Always test the opponent's best reply. `[C8 L264]`
32. A drag of the defender fails when the defender can stay and still cover the pawn. If the check does not force the defender to move, the weakness is not real. In that case the quiet move or the direct capture is better. `[C8 L267]`
33. An outrageous check is only good if it actually mates. If the opponent can block or capture, the check wastes time and the slower win was better. The second example shows a check that looked outrageous but only drew. `[C8 L279]`
34. A bishop check on f7 only wins if every king reply loses. If the king can move to a square where the bishop does not win a piece, the check only spends time. The second example shows a Bf7+ that looked winning but the king escaped. `[C8 L284]`
35. A check that interrupts a pawn only works if the pawn really must move. If the king can stay or the pawn can block, the check only spends time. The second example shows a check that looked like a fork but the opponent escaped. `[C8 L286]`
36. A check that drags the king only works if the mating square is really reachable. If the king can escape or block, the check only spends time. The second example shows a drag that looked winning but the opponent escaped. `[C8 L291]`
37. A smothered mate only works if the king has no air. If one square is free, the mate fails and the sacrifice loses. The second example shows a smothered attempt that failed because the king had air. `[C8 L292]`
38. A queen sacrifice only works if the freed file really mates. If the king can escape or block, the queen is lost for nothing. The second example shows a queen sacrifice that looked winning but the opponent escaped. `[C8 L296]`
39. A check that distracts a defender only works if the defender really must move. If the opponent can ignore it, the check only spends time. The second example shows a distraction that looked winning but the opponent ignored it. `[C8 L302]`
40. A check that takes away an escape square only works if the mating square is really covered. If the king can find another square, the check only spends time. The second example shows a check that looked like it locked the king but he escaped. `[C8 L303]`
41. A check that mates fast only works if the opponent cannot block or escape. If the king has air, the mate fails and a slower win may be better. The second example shows a fast mate that looked winning but the opponent had air. `[C8 L304]`
42. A check that forces the king to take only works if the mating square is really covered. If the opponent can block or move the king, the check only spends time. The second example shows a forced take that looked winning but the opponent escaped. `[C8 L308]`
43. A check that wins the queen only works if the queen is really lost. If the opponent can save the queen or give a check first, the check only spends time. The second example shows a check that looked like it won the queen but the opponent saved it. `[C8 L312]`
44. A double check only works if the killer square really mates. If the king can escape or cover the square, the check only spends time. The second example shows a double check that looked winning but the opponent escaped. `[C8 L318]`
45. A check that mates only works if the king has no escape. If the opponent can find air, the mate fails. The second example shows a mate that looked winning but the opponent had air. `[C8 L322]`
46. A check that creates a weakness only works if the weakness is exploitable. If the opponent can cover the square or give a check first, the check only spends time. The second example shows a check that looked like it created a weakness but the opponent escaped. `[C8 L326, C8 L362, C8 L373, C8 L376, C8 L380, C8 L385, C8 L414, C8 L422, C8 L428, C8 L437, C8 L444, C8 L456, C8 L457, C8 L465]`
47. A check that closes the king only works if the king has no escape. If the opponent can find air, the mate fails. The second example shows a mate that looked winning but the opponent had air. `[C8 L333]`
48. A check that clears a square only works if the freed square really delivers mate. If the king can escape or block, the check only spends time. The second example shows a clearance that looked winning but the opponent escaped. `[C8 L339]`
49. A check that uses a bouncy road only works if the road really reaches the king. If the opponent can block or move the king, the check only spends time. The second example shows a bouncy road that looked winning but the opponent escaped. `[C8 L346]`
50. A check that exploits a weakness only works if the weakness is real. If the opponent can defend or move the king, the check only spends time. The second example shows a check that looked like it exploited a weakness but the opponent escaped. `[C8 L349]`
51. A pawn check only works if the weakness is exploitable. If the opponent can cover the square or give a check first, the check only spends time. The second example shows a pawn check that looked winning but the opponent escaped. `[C8 L368]`
52. A check that liberates a file only works if the file really reaches the king. If the opponent can block or move the king, the check only spends time. The second example shows a liberation that looked winning but the opponent escaped. `[C8 L370]`
53. A check that liberates a diagonal only works if the diagonal really reaches the king. If the opponent can block or move the king, the check only spends time. The second example shows a liberation that looked winning but the opponent escaped. `[C8 L378]`

## Extended material

### Py (C8 L267)


## Examples

### Example 1 · The queen goes first `[C5 L49]`

```text
  Position:  White Be7, Qe5, Ra4, Rd1, Kg1, pawns b3 h3 a2 f2 g2. Black Re8,
             Kg8, Ra7, Bc6, Qb5, pawns b7 f7 g7 h7 a6. White to move.
             FEN 4r1k1/rp2Bppp/p1b5/1q2Q3/R7/1P5P/P4PP1/3R2K1
  Line:      1.Qxg7+ Kxg7 2.Rg4+ Kh6 3.Rd6+ f6 4.Rxf6+ Kh5 5.Rh4+ Kg5
             6.f4+ Kxh4 7.Kh2 and mates.
  Idea:      Every move is a check, and the two rooks take turns to drive the
             king to the middle of the board.
  Source:    "Test your OTB visualisation!", level 9 file, puzzle 228.
```

### Example 2 · The queen check on h5 `[C5 L49]`

```text
  Position:  White Bd6, Bb3, Qe2, Re1, Rf1, Kg1, pawns e5 f5 d4 c3 a2 g2 h2.
             Black Qc8, Rd8, Re8, Ng8, Bd7, Kf7, Nf6, pawns g7 c6 e6 h6 b5
             a4. White to move.
             FEN 2qrr1n1/3b1kp1/2pBpn1p/1p2PP2/p2P4/1BP5/P3Q1PP/4RRK1
  Line:      1.Qh5+ Nxh5 2.fxe6+ Kg6 3.Bc2+ Kg5 4.Rf5+ Kg6 5.Rf6+ Kg5
             6.Rg6+ Kh4 7.Re4+ Nf4 8.Rxf4+ Kh5 9.g3 Nf6 10.Rh4 mate.
  Idea:      The check on h5 pulls the knight away from f6, and the pawn then
             takes on e6 with a second check.
  Source:    "Alekhine v Prat", level 9 file, puzzle 396.
```

### Example 3 · The rook goes to c7 `[C5 L180]`

```text
  Position:  White Kg8, Qh7, Re7, Rc1, Ba2, Bb2, Nb7, Na4, pawn b3. Black Kd5,
             Qh1, Ra5, Rh5, Bd1, Bg1, Nd4, pawns a7 a6 e3 h2. White to move.
             FEN 6K1/pN2R1PQ/p7/r2k3r/N2n4/1P2p3/BB5p/2Rb2bq
  Line:      1.Rcc7 with the threat of 2.Nc3 mate, so 1...Nc2 is forced and
             White then plays 2.b4 and the attack continues.
  Idea:      The check is not the point here: the rook takes the c7 square and
             makes a mate threat that his knight must answer.
  Source:    "Black Knight Wheel (G. Heathcote, 1905)", level 9 file, puzzle
             472.
```

### Example 4 · The rook takes on f6 `[C5 L180]`

```text
  Position:  White Kg1, Qd3, Rf4, Ne6, pawns d5 g4 h3 f2. Black Kf7, Qd7, Re8,
             Bb6, Nb8, pawns a6 d6 f6 g6. White to move.
             FEN 1n2r3/2pq1k2/pb1pNpp1/3P4/5RP1/3Q3P/5P2/6K1
  Line:      1.Rxf6+ Kxf6 2.Qc3+ Ke7 3.Qg7 mate. If 1...Kg8 then 2.Rxg6+.
  Idea:      The rook check is the one that works, because it takes the f6 pawn
             and pulls the king onto the square where the queen mates.
  Source:    "Alekhine v Partners", level 7 file, puzzle 309.
```

### Example 5 · One reply, one mate `[C8 L35]`

```text
  Position:  White: Kg1, Qh7, Re1, Rc6, Nd6, Ng6, pawns a2, b2, f2, g2, h2.
             Black: Kf6, Qd3, Ra8, Rg8, Be6, pawns a4, f5, g5. White to move.
  Line:      1.Rxe6+ Kxe6 2.Qf7#. The rook takes the bishop on e6 with check,
             the king must take, and the queen mates.
  Idea:      The check has one reply, and the mate follows at once. A check
             with a forced reply is better than a check with three, because
             the opponent cannot choose the line that suits them.
  Source:    Resource file, puzzle 10543, De La Bourdonnais-MacDonnell 1834.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 6 · The queen is the check `[C8 L35]`

```text
  Position:  White: Ke2, Qf7, Ra1, Bc1, Nd5, Ne5, pawns a2, b2, c2, d4, f2,
             h2. Black: Kd8, Qh1, Ra8, Rh8, Bf6, Bc8, Nb8, Ne8, pawns a7,
             b7, c7, d7, e4, g7, h7. White to move.
  Line:      1.Qe7+ Bxe7 2.Nf7#. The queen is given on e7 and taken by the
             bishop, and the knight mates on f7.
  Idea:      The queen sacrifice is a check, so the reply is forced, and the
             mate lands on the square that the bishop has left. The most
             forcing check is often the one that costs the most material.
  Source:    Resource file, puzzle 10557, Probst-Lowig 1922. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 7 · The f-pawn opens g6 `[C8 L36]`

```text
  Position:  White: Kg1, Qe4, Ra1, Rf1, Bd3, Bg5, Nf3, pawns a2, c4, d4, f2,
             g2, h2. Black: Ke8, Qb6, Ra8, Rh8, Bc8, Bf8, Nd7, pawns a7, b7,
             c6, e6, f7, g7, h6. White to move.
  Line:      1.Qxe6+ fxe6 2.Bg6#. The queen takes on e6 and the f-pawn takes
             it, and the bishop mates on g6.
  Idea:      The first check forces the pawn to move, and that pawn was the
             only guard of g6. The second check is the point, and it is mate.
             Look at the checks again after the reply.
  Source:    Resource file, puzzle 10579, Springe-Gebhard 1927. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 8 · The h-pawn opens g6 `[C8 L36]`

```text
  Position:  White: Kg1, Qf5, Ra1, Re1, Bc2, Bc5, Nb1, pawns c3, e6, f2, g2,
             h2. Black: Ke8, Qd8, Ra8, Rh8, Bf6, Bb7, Nb6, pawns a4, c4, a7,
             g7, h7. White to move.
  Line:      1.Qg6+ hxg6 2.Bxg6#. The queen goes to g6 and the h-pawn takes
             it, and the bishop mates on g6.
  Idea:      Two checks, and the pawn move in between opens the diagonal for
             the bishop. The queen is given so that the second check exists.
  Source:    Resource file, puzzle 10545, Tarrasch-Kurschner 1893. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 9 · The rook on g7 `[C8 L39]`

```text
  Position:  White: Kb2, Qa8, Rg2, Nf4, Nh5, pawns d4, e3. Black: Kh7, Qf1,
             Rc7, Rf7, pawns b3, c6, e4, g7, h6. White to move.
  Line:      1.Rxg7+ Rxg7 2.Nf6#. The rook takes on g7 and is taken, and the
             knight mates on f6.
  Idea:      The sacrifice is a check with one reply, and the mate uses the
             square the rook has cleared. A check the opponent must take is
             safe; a check that offers them a choice is not.
  Source:    Resource file, puzzle 10553, Petrosian-Tomic 1970. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 10 · The knight on b7 `[C8 L39]`

```text
  Position:  White: Kg1, Qe6, Rd1, Rf1, Bc2, Bg3, Nd6, pawns b5, f3, g2, h2.
             Black: Kd8, Qa2, Ra8, Rf8, Bc8, Nc3, Nd7, pawns a7, b7, g7, h7.
             White to move.
  Line:      1.Nxb7+ Bxb7 2.Qxd7#. The knight takes on b7 and the bishop takes
             it, and the queen mates on d7.
  Idea:      The bishop on c8 was the guard of d7, and taking the knight pulled
             it away. The sacrifice forces the reply and the guard leaves its
             post.
  Source:    Resource file, puzzle 10562, Golubenko-Oja 2001. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 11 · The queen on h8 `[C8 L43]`

```text
  Position:  White: Kg2, Qd4, Re3, pawns a2, f2, g3, h6. Black: Kg8, Qc6, Rd7,
             pawns a6, b5, d5, g6, h7. White to move.
  Line:      1.Qh8+ Kf7 2.Qg7#. The queen checks on h8, the king must go to f7,
             and the queen mates on g7.
  Idea:      The only check is a queen sacrifice, and the pawn on h6 protects
             the mating square. One check, one forced reply, one mate. A single
             check deserves the same care as three.
  Source:    Resource file, puzzle 1384, Smagin-Kupreichik 1985. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 12 · The rook on g5 `[C8 L43]`

```text
  Position:  White: Kg1, Qh4, Rf1, Rf5, pawns a3, b4, d3, d5, f6, g4, h3.
             Black: Kg8, Qc2, Re8, Be5, pawns a7, b7, d4, d6, f7, h6. White to
             move.
  Line:      1.Rg5+ hxg5 2.Qxg5+ Kf8 3.Qg7#. The rook goes to g5 and is taken,
             and the queen mates on g7.
  Idea:      The check is a sacrifice, and the pawn that takes it is pulled away
             from the king. One check starts the whole line, and the rest is
             forced.
  Source:    Resource file, puzzle 9072, De Firmian-Caresana 1993. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 13 · The quiet knight move `[C8 L55]`

```text
  Position:  White: Kh1, Qe6, Rd1, Rf7, Bh4, Ne5, pawns a4, b2, g2, h2. Black:
             Kh6, Qc8, Rd6, Re8, Nb4, Nd5, pawns a5, c5, e7, g6, h5. White to
             move.
  Line:      1.Nf3 Rxe6 2.Bg5#. The knight goes to f3, the rook takes the queen
             on e6, and the bishop mates on g5.
  Idea:      The first move is not a check, and it is the one that wins. Look
             past the obvious check at the quiet move that takes a square.
  Source:    Resource file, puzzle 10576, Kaidanov-Petit 1991. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 14 · The pawn on g5 `[C8 L55]`

```text
  Position:  White: Ke3, Rc7, Bc2, Ne5, pawns a2, f4, g4, h2. Black: Kf6, Rc8,
             Bd5, Nd6, pawns a4, e6, g6, h6. White to move.
  Line:      1.g5+ hxg5 2.Ng4#. The pawn checks on g5, the h-pawn takes it, and
             the knight mates on g4.
  Idea:      The pawn check is not the natural first choice, and it is the move
             that mates. A check with few replies is cheap to calculate, even
             when it looks odd.
  Source:    Resource file, puzzle 10587, Karpov-Bidjukova 1997. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 15 · The queen on b4 `[C8 L57]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The first check forces a pawn to block, and the pawn capture opens
             the line for the queen. The second check is the one that wins.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 16 · The queen on a8 `[C8 L57]`

```text
  Position:  White: Kf2, Qa5, Rg2, Bd1, Bg5, pawns e2, f5. Black: Kh5, Rd7,
             Ba1, Ba2. White to move.
  Line:      1.Qa8 Rd5 2.Qe8#. The queen goes to a8, the rook must block on d5,
             and the queen mates on e8.
  Idea:      A composed mate in two: the first move is quiet, the reply is
             forced, and the second check mates. The first idea is not always
             the one that wins.
  Source:    Resource file, puzzle 184, a composed mate by Niemeijer and
             Hartong. FEN and line checked with python-chess; mate confirmed.
```

### Example 17 · The knight on g3 `[C8 L59]`

```text
  Position:  White: Ke2, Qa2, Rd2, Nc3, Nc4, pawns a4, h4. Black: Kg8, Qh1,
             Rd6, Nh5, Nf6, pawns a5, f5, g7, h6. Black to move.
  Line:      1...Ng3+ 2.Kf2 Qf1+ 3.Kxg3 f4+ 4.Kh2 Ng4#. The knight checks on
             g3, the queen checks on f1, and the mate comes on g4.
  Idea:      Black has one idea: keep checking and keep the king in the open.
             Each check takes a square, and the last one mates.
  Source:    Resource file, puzzle 14088, Enklaar-Basman 1965. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 18 · The queen and the bare king `[C8 L59]`

```text
  Position:  White: Ke4, Qb5, Ba5. Black: Kc8. White to move.
  Line:      1.Qb2 Kd7 2.Qe5 Kc6 3.Qd5#. The queen takes the squares one by
             one, and the bishop holds a5.
  Idea:      A study with one black king. No check is needed at the start. The
             queen shortens the cage until the king has no square, then mates.
  Source:    Resource file, puzzle 679, a study by W. A. Shinkman. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 19 · The knight on g6 `[C8 L77]`

```text
  Position:  White: Kg1, Qg5, Re1, Rc7, Nh4, Ne5, pawns f2, g2, h3. Black: Kh8,
             Qg8, Rf6, Ra8, Bg7, Bc8, pawns a5, h7. White to move.
  Line:      1.Nhg6+ hxg6 2.Qh4+ Qh7 3.Nxg6+ Kg8 4.Re8+ Rf8 5.Rxf8+ Bxf8
             6.Qxh7#. The knight checks on g6, and the queen mates on h7.
  Idea:      The first knight gives itself to open the h-file, and the second
             knight comes back to the same square. The queen mates on h7.
  Source:    Resource file, puzzle 1695, Ioseliani-Akhmilovskaya 1988. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 20 · The rook on g4 `[C8 L77]`

```text
  Position:  White: Kh1, Qh6, Rc1, Rf4, Bc2, pawns a3, b2, e5, g2, h2. Black:
             Kg8, Qc5, Ra8, Rd8, Be6, Na6, pawns a5, b7, c7, f5, f6, f7, h7.
             White to move.
  Line:      1.Rg4+ fxg4 2.exf6 Qg5 3.Bxh7+ Kh8 4.Qxg5 Rg8 5.Bxg8 Rxg8
             6.Qh6#. The rook checks on g4 and is taken, and the queen mates on
             h6.
  Idea:      The rook sacrifice opens the fourth rank, and the pawn on f6
             closes the king's squares. The queen mates on h6 with no defence.
  Source:    Resource file, puzzle 14323, Plaskett-Johansen 1983. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 21 · The queen on h6 `[C8 L82]`

```text
  Position:  White: Kg1, Qe3, Re1, Rd4, Bf3, Nf6, pawns a3, b2, c2, e5, f2, g2,
             h3. Black: Kg7, Qc7, Rd8, Rf8, Ba6, Nd7, pawns a4, b7, e6, f7, g6,
             h7. White to move.
  Line:      1.Qh6+ Kxh6 2.Rh4+ Kg5 3.Nxh7+ Kf5 4.Bg4+ Kf4 5.Bxe6#. The queen
             is given on h6, and the bishop mates on e6.
  Idea:      The queen offer drags the king out, and every check takes one more
             square. The bishop mates on the diagonal it has used all along.
  Source:    Resource file, puzzle 2045, Andreikin-Kretov 2004. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 22 · The rook on f1 `[C8 L82]`

```text
  Position:  White: Kh1, Qh4, Rc1, Bh5, Ng6, pawns a2, c5, d6, g2, h2. Black:
             Kd8, Qb2, Ra8, Bf6, Bc8, Na6, pawns a7, b7, d7, e4, e6. White to
             move.
  Line:      1.Rf1 Nc7 2.Rxf6 Qc1+ 3.Rf1+ Qg5 4.Qxg5+ Ke8 5.Qe7#. The rook
             goes to f1, the knight moves, and the queen mates on e7.
  Idea:      The rook move takes the f-file and prepares to take the bishop,
             and the queen mates on e7 after the checks are answered. A quiet
             first move that keeps the initiative.
  Source:    Resource file, puzzle 14155, Gormally-Zeidler 1999. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 23 · The queen on h2 `[C8 L88]`

```text
  Position:  White: Kc1, Qh7, Rf1, Nc3, Nd4, pawns a2, b2, c2, g4. Black: Ke5,
             Qd8, Rc4, Re8, Bd7, pawns a7, b7, d6, e6, f7, g6. White to move.
  Line:      1.Qh2+ Kxd4 2.Qxd6+ Ke3 3.Qd3#. The queen checks on h2, the king
             takes the knight, and the queen mates on d3.
  Idea:      The king walks across the board and every reply is forced, so the
             line is cheap. The queen's checks cover every square.
  Source:    Resource file, puzzle 1389, Adorjan-Ostojic 1974; first used in
             L56. FEN and line checked with python-chess; mate confirmed.
```

### Example 24 · The queen on e7 `[C8 L88]`

```text
  Position:  White: Kg1, Qe3, Bf4, Nf5, pawns c5, d4, f2, g2, h2. Black: Kf7,
             Qc6, Rh8, Be1, Ba6, pawns b5, d5, f6, g7, h7. White to move.
  Line:      1.Qe7+ Kg6 2.g4 Bxf2+ 3.Kxf2 Rg8 4.Nh4#. The queen checks on e7,
             the pawn takes a square, and the knight mates on h4.
  Idea:      Black gives a check, and White takes it and mates at once, because
             the king is locked. The cage holds while the checks run.
  Source:    Resource file, puzzle 1349, Gormally-Gourlay 2005; first used in
             L54. FEN and line checked with python-chess; mate confirmed.
```

### Example 25 · The queen on b4 `[C8 L90]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check forces a pawn to block, and the capture on c6 opens the
             diagonal for the queen. The second check mates on h4.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996; first used in
             L57. FEN and line checked with python-chess; mate confirmed.
```

### Example 26 · The rook on g3 `[C8 L90]`

```text
  Position:  White: Ke2, Qe7, Rf2, Rf3, pawns a4, c5, d4, e5, g2. Black: Kg7,
             Qc1, Rf7, Rh7, pawns a7, b7, d5, e6, f4. White to move.
  Line:      1.Rg3+ fxg3 2.Qxf7+ Kh6 3.Rf6+ Kg5 4.Rg6+ Kh5 5.Qxh7+ Qh6
             6.Qxh6#. The rook offers itself on g3, and the queen mates on h6.
  Idea:      The rook sacrifice takes the pawn that guards the king, and the
             checks keep the king on the edge. The mate comes on h6.
  Source:    Resource file, puzzle 632, Marotzke-Ruston 2001; first used in
             L74. FEN and line checked with python-chess; mate confirmed.
```

### Example 27 · The queen on b4 `[C8 L101]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check leaves c6 weak, and the pawn capture reaches it with a
             check. The queen mates on the square the king has left.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996; first used in
             L57. FEN and line checked with python-chess; mate confirmed.
```

### Example 28 · The rook on g2 `[C8 L101]`

```text
  Position:  White: Kg1, Qd6, Rd1, Bg3, Nf1, pawns b5, c4, f3, g2, h2. Black:
             Kg8, Qh5, Ra2, Bb7, Ne6, pawns b6, f7, g7, h7. Black to move.
  Line:      1...Rxg2+ 2.Kxg2 Qxf3+ 3.Kh3 Qh5+ 4.Bh4 Ng5+ 5.Kg3 Qf3#. The
             rook takes on g2 and is taken, and the queen mates on f3.
  Idea:      The capture on g2 leaves f3 weak, and the queen reaches it at once.
             The weakness created by the forced reply is the whole point.
  Source:    Resource file, puzzle 617, Dearing-Kunte 1999; first used in L72.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 29 · The queen on b3 `[C8 L106]`

```text
  Position:  White: Kh2, Qg3, Re7, Nh6, pawns f2, g2, h3. Black: Kh8, Qa4, Re8,
             Nh5, pawns a5, b4, g7, h7. White to move.
  Line:      1.Qb3 Qxb3 2.Rxe8+ Qg8 3.Rxg8#. The queen offers herself on b3,
             the queen takes, and the rook mates on g8.
  Idea:      The queen offer empties the eighth rank, and the rook uses it. The
             capture by the defender creates the mating square.
  Source:    Resource file, puzzle 1432, Nunn-Miroslaw 1987; first used in L62.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 30 · The queen on c6 `[C8 L106]`

```text
  Position:  White: Ke2, Qh6, pawns a6, c4, d3, e4. Black: Ka7, Qe7, pawns b6,
             c7, e5, h4. White to move.
  Line:      1.Qc6 Kxa6 2.Qa8#. The queen goes to c6, the king takes the pawn
             on a6, and the queen mates on a8.
  Idea:      The quiet move takes the a8 square, and the king has to walk into
             it. The pawn on a6 is the bait.
  Source:    Resource file, puzzle 10559, Svidler-Ivanchuk 2008; first used in
             L56. FEN and line checked with python-chess; mate confirmed.
```

### Example 31 · The bishop on d6 `[C8 L108]`

```text
  Position:  White: Kg1, Qh7, Rb1, Re1, Bf4, Ng5, pawns a3, c3, d4, f2, g2.
             Black: Kf8, Qc4, Ra8, Rd8, Bf6, Bc8, pawns a7, b7, f5, f7, g6.
             White to move.
  Line:      1.Bd6+ Rxd6 2.Qh6+ Bg7 3.Nh7+ Kg8 4.Re8+ Bf8 5.Rxf8#. The bishop
             checks on d6 and is taken, and the rook mates on f8.
  Idea:      The bishop offer keeps the king on the back rank, and the rook uses
             the eighth rank. The last capture is the mate.
  Source:    Resource file, puzzle 14379, Filip-Sliwa 1954; first used in L73.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 32 · The rook on g2 `[C8 L108]`

```text
  Position:  White: Kg1, Qd6, Rd1, Bg3, Nf1, pawns b5, c4, f3, g2, h2. Black:
             Kg8, Qh5, Ra2, Bb7, Ne6, pawns b6, f7, g7, h7. Black to move.
  Line:      1...Rxg2+ 2.Kxg2 Qxf3+ 3.Kh3 Qh5+ 4.Bh4 Ng5+ 5.Kg3 Qf3#. The
             rook takes on g2 and is taken, and the queen mates on f3.
  Idea:      The rook offer frees the queen's diagonal to f3, and the mate comes
             after the king is pulled out. The freed piece does the work.
  Source:    Resource file, puzzle 617, Dearing-Kunte 1999; first used in L72.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 33 · The queen on b4 `[C8 L116]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check forces a block, and the capture on c6 opens the diagonal.
             The mate comes on h4, and every reply is forced.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996; first used in
             L57. FEN and line checked with python-chess; mate confirmed.
```

### Example 34 · The queen on c6 `[C8 L116]`

```text
  Position:  White: Ke2, Qh6, pawns a6, c4, d3, e4. Black: Ka7, Qe7, pawns b6,
             c7, e5, h4. White to move.
  Line:      1.Qc6 Kxa6 2.Qa8#. The queen goes to c6, the king takes the pawn
             on a6, and the queen mates on a8.
  Idea:      The quiet queen move takes the a8 square, and the king must walk
             into it. The position is decided by the square, not the material.
  Source:    Resource file, puzzle 10559, Svidler-Ivanchuk 2008; first used in
             L56. FEN and line checked with python-chess; mate confirmed.
```

### Example 35 · The rook on f7 `[C8 L117]`

```text
  Position:  White: Kh1, Qe5, Rf1, Rg4, pawns d4, g2. Black: Kh7, Qe7, Ra5,
             Bd5, pawns a7, b6, e6, g6. White to move.
  Line:      1.Rf7+ Qxf7 2.Rh4+ Kg8 3.Qh8#. The rook checks on f7, the queen
             takes it, and the second rook checks on h4.
  Idea:      The first check pulls a piece away and the second check drives the
             king, and the queen mates on the eighth rank.
  Source:    Resource file, puzzle 9006, Akobian-Lugo 2005; first used in L51.
             FEN and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On F7 `[C8 L117]` is the same position and line as U121 Example 12 ([U121](U121-calc-when-eval.md)).
### Example 36 · The queen on b4 `[C8 L129]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check also attacks the pawn that guards the king, and the
             capture opens the diagonal. Two jobs, one move.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996; first used in
             L57. FEN and line checked with python-chess; mate confirmed.
```

### Example 37 · The queen on a8 `[C8 L129]`

```text
  Position:  White: Kb1, Qc6, Rd1, Rf1, pawns a2, b2, c3, d6, g3, h2. Black:
             Ke8, Qe5, Rd7, Rf8, Bg7, pawns b5, e6, h7. White to move.
  Line:      1.Qa8+ Rd8 2.d7+ Ke7 3.Qa3+ b4 4.Qxb4+ Qd6 5.Qxd6#. The queen
             checks on a8, the rook blocks on d8, and the pawn checks on d7.
  Idea:      The check takes a square and the pawn move opens the diagonal, and
             the last capture mates on d6. Every reply is forced.
  Source:    Resource file, puzzle 14011, Baklan-Belozerov 2006; first used in
             L73. FEN and line checked with python-chess; mate confirmed.
```

### Example 38 · The queen on b4 `[C8 L139]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check forces a block and the capture opens the diagonal, and the
             mate comes on h4. One check, one shared square.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996; first used in
             L57. FEN and line checked with python-chess; mate confirmed.
```

### Example 39 · The rook on g3 `[C8 L139]`

```text
  Position:  White: Ke2, Qe7, Rf2, Rf3, pawns a4, c5, d4, e5, g2. Black: Kg7,
             Qc1, Rf7, Rh7, pawns a7, b7, d5, e6, f4. White to move.
  Line:      1.Rg3+ fxg3 2.Qxf7+ Kh6 3.Rf6+ Kg5 4.Rg6+ Kh5 5.Qxh7+ Qh6
             6.Qxh6#. The rook offers itself on g3, and the queen mates on h6.
  Idea:      The sacrifice takes the pawn and opens the rank, and the checks
             keep the king on the edge. The mate is on h6.
  Source:    Resource file, puzzle 632, Marotzke-Ruston 2001; first used in L74.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 40 · The rook on h7 `[C8 L167]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The capture makes the weakness on the king's squares, and the
             pieces that can use it are already near. The pawn mates.
  Source:    Resource file, puzzle 1432, Caruana-Wojtaszek 2014; first used in
             L62. FEN and line checked with python-chess; mate confirmed.
```

### Example 41 · The queen on b4 `[C8 L167]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      Each check makes one more weakness in the black camp, and each
             weakness is used at once. The mate is on h4.
  Source:    Resource file, puzzle 10555, Short-Spassky 1993; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 42 · The rook on f1 `[C8 L170]`

```text
  Position:  White: Kh1, Qh4, Rc1, Bh5, Ng6, pawns a2, c5, d6, g2, h2. Black:
             Kd8, Qb2, Ra8, Bf6, Bc8, Na6, pawns a7, b7, d7, e4, e6. White to
             move.
  Line:      1.Rf1 Nc7 2.Rxf6 Qc1+ 3.Rf1+ Qg5 4.Qxg5+ Ke8 5.Qe7#. The rook
             goes to f1, the knight moves, and the queen mates on e7.
  Idea:      The quiet rook move forces the knight to move, and the queen uses
             the opened file at the end. The mate is on e7.
  Source:    Resource file, puzzle 14155, Gormally-Zeidler 1999; first used in
             L82. FEN and line checked with python-chess; mate confirmed.
```

### Example 43 · The bishop on d6 `[C8 L170]`

```text
  Position:  White: Kg1, Qh7, Rb1, Re1, Bf4, Ng5, pawns a3, c3, d4, f2, g2.
             Black: Kf8, Qc4, Ra8, Rd8, Bf6, Bc8, pawns a7, b7, f5, f7, g6.
             White to move.
  Line:      1.Bd6+ Rxd6 2.Qh6+ Bg7 3.Nh7+ Kg8 4.Re8+ Bf8 5.Rxf8#. The bishop
             checks on d6 and is taken, and the mate comes on f8.
  Idea:      The bishop check opens the way for the queen on the h-file, and the
             rook finishes on f8. The mate uses the file the first check made.
  Source:    Resource file, puzzle 14379, Filip-Sliwa 1954; first used in L73.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 44 · The queen on b4 `[C8 L175]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The queen check comes first and the pawn capture keeps the check.
             The mate is on h4.
  Source:    Resource file, puzzle 10555, Short-Spassky 1993; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 45 · The queen on f7 `[C8 L175]`

```text
  Position:  White: Kg1, Qh5, Rc1, Re1, Bd3, Ne5, pawns a3, b2, d4, f2, g2, g3.
             Black: Kg8, Qd6, Rc8, Rd8, Bf6, Bb7, Nc7, pawns a7, b5, e6, g7,
             h6. White to move.
  Line:      1.Qf7+ Kh8 2.Ng6+ Kh7 3.Ne7+ Be4 4.Bxe4+ Kh8 5.Qg6 Bxe7
             6.Qh7#. The queen checks on f7, the knight comes in, and the queen
             mates on h7.
  Idea:      The queen check comes first and takes the squares around the king.
             The mate is on h7.
  Source:    Resource file, puzzle 14040, Hodgson-Trevelman 1995; first used in
             L81. FEN and line checked with python-chess; mate confirmed.
```

### Example 46 · The rook goes to h8 `[C8 L190]`

```text
  Position:  White: Kh1, Qg4, Rh5, Bf5, pawns a2, b2, c2, e4, g3, h2. Black:
             Kg8, Qb4, Rd8, Bg7, pawns a7, b7, c6, e5, f6. White to move.
  Line:      1.Rh8+ Kxh8 2.Qh5+ Kg8 3.Be6+ Kf8 4.Qf7#. The rook offers itself
             on h8, the king takes, and the queen checks on h5.
  Idea:      The queen on h5 takes f7 from the king, so the bishop check on e6
             leaves the king only one square, and the queen mates on f7. The
             lock on f7 is the whole point.
  Source:    Transcript position, board image sent 10.12.2026. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Bishop On D6 `[C8 L190]` is the same position and line as U023 Example 30 ([U023](../part-03/U023-loose-pieces.md)).
### Example 47 · The bishop checks on f6 `[C8 L195]`

```text
  Position:  White: Kc1, Rf1, Rg3, Qe4, Bg5, pawns a2, c4. Black: Kh8, Ra8,
             Re8, Qa5, Bc3, pawns a7, b7, c5, d6, h7. White to move.
  Line:      1.Bf6+ Bxf6 2.Qxh7+ Kxh7 3.Rh1+ Bh4 4.Rxh4#. The bishop checks
             on f6, the enemy bishop takes, and the queen takes on h7.
  Idea:      The bishop on g5 blocked the h-file. The same bishop moves to f6
             with check, so the enemy must answer it and the file opens for the
             rook. The lock on the king is a second gain.
  Source:    Transcript position, board image sent 10.12.2026. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Rook Takes On G7 `[C8 L195]` is the same position and line as U031 Example 46 ([U031](../part-04/U031-pin-exploit.md)).
### Example 48 · The bishop takes on g6 `[C8 L199]`

```text
  Position:  White: Kg1, Re1, Qh3, Bd4, Bd3, Nc3, pawns a2, b2, f2, g2, h2.
             Black: Kg8, Ra8, Qd8, Ne8, Bf8, Bb7, pawns a6, d5, f7, g6, h7.
             White to move.
  Line:      1.Bxg6 Bg7 2.Qxh7+ Kf8 3.Bxg7+ Nxg7 4.Qh8#. The bishop takes on
             g6, the enemy bishop gives air on g7, and the checks follow.
  Idea:      The bishop on g6 takes the pawn and opens the h-file at the same
             time. The checks on h7, g7 and h8 then come in order, and the
             queen mates on h8. The bishop on d4 stays put and keeps the lock.
  Source:    Transcript position, board image sent 10.12.2026. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L199]` is the same position and line as U031 Example 49 ([U031](../part-04/U031-pin-exploit.md)).
- Example 1 - The Rook Goes To F1 `[C8 L228]` is the same position and line as U023 Example 31 ([U023](../part-03/U023-loose-pieces.md)).
- Example 2 - The Queen On H2 `[C8 L228]` is the same position and line as U024 Example 29 ([U024](../part-03/U024-safety-check.md)).
- Example 1 - The Queen On B3 `[C8 L233]` is the same position and line as U031 Example 49 ([U031](../part-04/U031-pin-exploit.md)).
- Example 2 - The Rook Takes On G7 `[C8 L233]` is the same position and line as U024 Example 30 ([U024](../part-03/U024-safety-check.md)).
### Example 49 · Two knights, three checks `[C8 L237]`

```text
  Position:  White: Kg1, Qb1, Re1, Ng3, Ne4, pawns c5, g2, h2. Black: Kg6,
             Qd7, Rf8, Ba8, Nd5, pawns c6, g5, h6. White to move.
  Line:      1.Nf6+ Kxf6 2.Nh5+ Kf7 3.Qh7#. The first knight is taken, the
             second one checks, and the queen mates along the long diagonal.
  Idea:      The checks come from the pieces that look least dangerous. Both
             knights are given or offered, and the queen is the piece that
             mates. List the checks from every piece, not only the queen.
  Source:    Resource file, puzzle 670, Petrosian-Stein 1960; first used in L11. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On F7 `[C8 L237]` is the same position and line as U039 Example 13 ([U039](../part-04/U039-remove-guard.md)).
### Example 50 · The f-pawn opens g6 `[C8 L244]`

```text
  Position:  White: Kg1, Qe4, Ra1, Rf1, Bd3, Bg5, Nf3, pawns a2, c4, d4, f2,
             g2, h2. Black: Ke8, Qb6, Ra8, Rh8, Bc8, Bf8, Nd7, pawns a7, b7,
             c6, e6, f7, g7, h6. White to move.
  Line:      1.Qxe6+ fxe6 2.Bg6#. The queen takes on e6 and the f-pawn takes
             it, and the bishop mates on g6.
  Idea:      The first check forces the pawn to move, and that pawn was the
             only guard of g6. The second check is the point, and it is mate.
             Look at the checks again after the reply.
  Source:    Resource file, puzzle 10579, Springe-Gebhard 1927; first used in L36. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Pawn On G5 `[C8 L244]` is the same position and line as U122 Example 35 ([U122](U122-candidate-order.md)).
### Example 51 · The rook on e8 `[C8 L247]`

```text
  Position:  White: Kh1, Qc6, Rb8, Re1, Bd3, Ne4, pawns a2, f3, g2, h2. Black: Ke7, Qe5, Rd7, Rh8,
             Bf8, Bg6, pawns a7, f6, f7, h7. White to move.
  Line:      1.Re8+ Kxe8 2.Nxf6+ Ke7 3.Rxe5+ Kd8 4.Qxd7#. The rook checks on e8 and the king takes
             it. The knight checks on f6, the rook takes the queen on e5, and the queen mates on d7.
  Idea:      Five queen checks were on the board and each one helped Black. The rook check on e8
             pulled the king off its square, and the pieces that stayed behind did the work. A check
             that is not a queen check can be the strongest one.
  Source:    Resource file, puzzle id 712 given by the user. The bank keeps the FEN and the hint for
             that line one record back, at puzzle 708, game Geller-Lubashov, Russia 2003. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 52 · The rook on f7 `[C8 L247]`

```text
  Position:  White: Kh1, Qe5, Rf1, Rg4, pawns d4, g2. Black: Kh7, Qe7, Ra5,
             Bd5, pawns a7, b6, e6, g6. White to move.
  Line:      1.Rf7+ Qxf7 2.Rh4+ Kg8 3.Qh8#. The rook checks on f7, the queen
             takes it, and the second rook checks on h4.
  Idea:      The check makes the defender open the eighth rank, and the mate
             comes on the square the queen left.
  Source:    Resource file, puzzle 9006, Akobian-Lugo 2005; first used in L51. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 53 · The rook on g8 `[C8 L264]`

```text
  Position:  White: Kg1, Qg3, Rd3, Rg7, pawns b5, c5, f6, h2. Black: Kh8,
             Qe8, Rc5, Ba8, pawns a5, b7, c7, f7, h7. White to move.
  Line:      1.Rg8+ Qxg8 2.Qxg8+ Kxg8 3.Rd8#. The rook checks on g8, the
             queen takes, the queen checks on g8, the king takes, and the rook
             mates on d8.
  Idea:      Rook d8 earlier looked clever but offered an escape. The checks
             forced everything: no escape, no counterplay, mate on d8.
  Source:    Resource file, puzzle id 1284. FEN and line checked with
             python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L264]` is the same position and line as U031 Example 55 ([U031](../part-04/U031-pin-exploit.md)).
### Example 54 · The bishop on f7 `[C8 L267]`

```text
  Position:  White: Kg1, Qd2, Bb3, pawns a4, d6, g3, h2. Black: Kg6, Qh6,
             Re8, Nf6, pawns a7, b6, h7. White to move.
  Line:      1.Bf7+ Kg7 2.Qxh6+ Kxh6 3.Bxe8 Nxe8 4.d7. The bishop checks on
             f7, the king goes to g7, the queen takes on h6, the bishop takes
             on e8, and the pawn queens.
  Idea:      Bishop f7 dragged the king, the key defender of the queen, away
             from h6. Queen takes h6 followed, and the pawn on d7 queened.
             The drag made the capture and the promotion possible.
  Source:    Resource file, puzzle id 1293. FEN and line checked with
             python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L267]` is the same position and line as U031 Example 55 ([U031](../part-04/U031-pin-exploit.md)).
### Example 55 · the queen checks on h8 `[C8 L279]`

```text
  Position:  White: Kg2, Qd4, Re3, pawns a2, f2, g3, h6. Black: Kg8, Qc6, Rd7,
             pawns a6, b5, d5, g6, h7. White to move.
  Line:      1.Qh8+ Kf7 2.Qg7#.
  Idea:      The pawn on h6 was the key resource: it covered g7, so Qh8+
             forced Kf7 and Qg7# mated. R e8+ also won but much more slowly.
             Testing the outrageous check found the quick mate.
  Source:    Resource file, puzzle 1384, Smagin-Kupreichik, Minsk 1985. FEN
             and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L279]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 56 · the bishop checks on f7 `[C8 L284]`

```text
  Position:  White: Ke1, Qh5, Rs a1, h1, Bs b2, b3, Ns b1, g1, pawns a3, c2,
             d2, e5, g2, h2. Black: Ke8, Qa5, Rs a8, h8, Bs c8, e7, Ns b8, g6,
             pawns a7, b7, c6, f4, f6, g7, h7. White to move.
  Line:      1.Bf7+ Kxf7 2.e6+.
  Idea:      Bf7+ was crushing: Kxf7 lost to e6+ (queen lost), while Kf8 or
             Kd8 lost to Bxg6 (a piece). The bishop was protected, so the
             check cost nothing.
  Source:    Resource file, puzzle 1437, Katalimov vs Ilivickij. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L284]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 57 · the knight checks on e6 `[C8 L286]`

```text
  Position:  White: Kg1, Qb7, Re1, Ng5, pawns b5, f2, g3, h4. Black: Kg8, Qc7,
             Rc8, Nb6, pawns f7, g6, h7. White to move.
  Line:      1.Re8+ Kg7 2.Ne6+ fxe6 3.Re7+ Qxe7 4.Qxe7+.
  Idea:      R e8+ had spice: taking it lost the queen. After Kg7, Ne6+ forked
             king and queen and lifted the blockade on the seventh rank. R e7+
             then won the queen. Up a queen against rook and knight, taking
             the pawn simply was best.
  Source:    Resource file, puzzle 1481, Ivanchuk vs Van Wely. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L286]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 58 · the queen checks on h1 `[C8 L291]`

```text
  Position:  White: Kf1, Qe2, Ra1, Bb7, Nf3, pawns a5, b4, c3, f2, g4. Black:
             Kb8, Qh4, Rh8, Bs a7, e4, pawns a6, f7, g7. Black to move.
  Line:      1...Qh1+ 2.Ng1 Qxg1+ 3.Kxg1 Rh1#.
  Idea:      Qh1+ forced Ng1. Qxg1+ dragged the king to g1, and Rh1# mated on
             the killer square h1. The king had no escape.
  Source:    Resource file, puzzle 1522, Samu vs Petkov. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L291]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 59 · the knight checks on f1 `[C8 L292]`

```text
  Position:  White: Kh2, Qd3, Rs a1, e1, Ng4, pawns a2, b2, d5, f3, g2, h3.
             Black: Kg8, Qf4, Rc8, Bd4, Ng3, pawns a7, b6, d6, e2, f5, g6, h6.
             Black to move.
  Line:      1...Nf1+ 2.Kh1 Qh2+ 3.Nxh2 Ng3#.
  Idea:      Nf1+ was a double check that forced Kh1. Qh2+ forced Nxh2, and
             Ng3# was a smothered mate. The double check simplified the
             calculation.
  Source:    Resource file, puzzle 1527, Nestorovic vs Zivkovic. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L292]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 60 · the queen checks on h6 `[C8 L296]`

```text
  Position:  White: Kc1, Qh4, Rs d8, h1, Be2, Ns f3, f6, pawns a2, b2, c3, g4.
             Black: Kh8, Qb6, Rs a8, f8, Bs c8, g7, Na5, pawns a7, b7, e6, g6,
             h6. White to move.
  Line:      1.Qxh6+ Bxh6+ 2.Rxh6+ Kg7 3.Rh7+ Kxf6 4.Rxf8#.
  Idea:      Qxh6+ sacrificed the queen but opened the h-file. Bxh6+ Rxh6+
             drove the king to g7, Rh7+ forced Kxf6, and Rxf8# mated. The king
             was in a cage.
  Source:    Resource file, puzzle 1565, Stein vs Liberzon. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L296]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 61 · the rook checks on h8 `[C8 L302]`

```text
  Position:  White: Kb1, Qh3, Rs d1, h4, Ng5, pawns a2, b2, c2, e4, f2, g4.
             Black: Kg8, Qe7, Ra8, Bs c8, g7, pawns a7, b7, c5, c6, e5, f3,
             g6. White to move.
  Line:      1.Rh8+ Bxh8 2.Rd8+ Qxd8 3.Qh7+ Kf8 4.Qf7#.
  Idea:      Rh8+ distracted the bishop. Bxh8 Rd8+ Qxd8 Qh7+ Kf8 Qf7# mated.
             Kg7 lost faster (Qxh8#). Rh8+ was more effective than Rd8+.
  Source:    Resource file, puzzle 1619, David vs Nedev. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L302]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 62 · the queen checks on h7 `[C8 L303]`

```text
  Position:  White: Kc1, Qf5, Rs g1, g3, Bf6, Na3, pawns a2, b2, c3, d4, e5,
             f2, h5. Black: Kg8, Qe6, Rs a8, f7, Bg7, Ns c6, h8, pawns a6, b6,
             c7, d7, h6. White to move.
  Line:      1.Qh7+ Kf8 2.Qxh8+ Bxh8 3.Rg8#.
  Idea:      Qh7+ took away the escape square. Kxh7 lost to Rxg7+ Rxg7 Rxg7.
             Qxh8+ Bxh8 Rg8# mated on the killer square g8. Rxg7+ failed
             because the king escaped to f8.
  Source:    Resource file, puzzle 1627, Lasker vs Ettlinger. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L303]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 63 · the queen checks on b8 `[C8 L304]`

```text
  Position:  White: Kc1, Qa8, Rs d1, e1, Be5, Nc4, pawns b2, b3, c2, d3, g2,
             h3. Black: Kc8, Qd5, Rs d8, h8, Bb8, Nd7, pawns b7, c5, f7, g7,
             h5. White to move.
  Line:      1.Qxb8+ Nxb8 2.Nb6#.
  Idea:      Qxb8+ forced Nxb8, and Nb6# mated in two. Other checks (Nb6+,
             Nd6+) won material but took much longer. Efficiency mattered.
  Source:    Resource file, puzzle 1645, Sharma vs Madhukiran. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L304]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 64 · the rook checks on h6 `[C8 L308]`

```text
  Position:  White: Kg1, Qe8, Rh3, pawns b3, d4, e5, f2, g4, h2. Black: Kg6,
             Qa2, Rc2, Na3, pawns a5, b4, d5, e6, f7, g5, g7. White to move.
  Line:      1.Rh6+ Kxh6 2.Qh8+ Kg6 3.Qh5#.
  Idea:      Rh6+ forced Kxh6. Qh8+ drove the king to g6, and Qh5# mated (the
             pawn covered f5). gxh6 lost to Qg8.
  Source:    Resource file, puzzle 1837, Golsov-Moiseev, Kaluga 1970. FEN and
             line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L308]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 65 · the rook checks on h1 `[C8 L312]`

```text
  Position:  White: Kh2, Qh6, Rs a1, f2, Bb5, Ns d5, f1, pawns a2, b2, c2, d3,
             e4, f3, h3. Black: Kc8, Qd7, Rs g1, g8, Ns c6, h5, pawns b6, b7,
             c7, d6, e5, f7. Black to move.
  Line:      1...Rh1+ 2.Kxh1 Qxh3+ 3.Nh2 Ng3+.
  Idea:      Rh1+ created a weakness of the last move. Kxh1 Qxh3+ Nh2 Ng3+ won
             the queen. The king was in a cage.
  Source:    Resource file, puzzle 2036, Hausler vs Tarrasch. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L312]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 66 · the knight checks on d6 `[C8 L318]`

```text
  Position:  White: Ke1, Qh5, Rs a1, h1, Bc1, Nf7, pawns a2, b2, c5, d4, e6,
             f2, h4. Black: Ke8, Qc7, Rs a8, g8, Bf8, Ns c8, f6, pawns a7, b7,
             c6, d5, e7, h6. White to move.
  Line:      1.Nd6+ Kd8 2.Qe8+ Nxe8 3.Nf7#.
  Idea:      Nd6+ was a double check that forced Kd8. Qe8+ Nxe8 Nf7# mated.
             The king was in a cage.
  Source:    Resource file, puzzle 9014, Nigmadzianov vs Kaplun. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L318]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 67 · the queen checks on d7 `[C8 L322]`

```text
  Position:  White: Kg1, Qa4, Re1, Bs a3, d3, Ns d5, e5, pawns a2, d4, f2, g2,
             h2. Black: Kd8, Qh4, Rs a8, h8, Bs c7, e6, Nc8, pawns a6, f7, g7,
             h7. White to move.
  Line:      1.Qd7+ Bxd7 2.Nxf7#.
  Idea:      Qd7+ created a weakness of the last move. Bxd7 Nxf7# mated. The
             alternate Nc6+ Ke8 Na5+ Kd8 Nb7# also won.
  Source:    Resource file, puzzle 10540, Blackburne vs Smith. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L322]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 68 · the queen checks on h5 `[C8 L326]`

```text
  Position:  White: Kh1, Qd1, Rs a1, e1, Be3, Nb3, pawns a2, b2, c3, f2, g2,
             g4. Black: Kg8, Qb5, Rs e4, f8, Bg7, Ne2, pawns a7, b7, c7, d6,
             f7, g6, h7. Black to move.
  Line:      1...Qh5+ 2.gxh5 Rh4#.
  Idea:      Qh5+ created a weakness of the last move (g4 pawn). gxh5 Rh4#
             mated. The king was in a cage.
  Source:    Resource file, puzzle 10550, Hammer vs Carlsen. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L326]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 69 · the queen checks on e7 `[C8 L333]`

```text
  Position:  White: Ke2, Qf7, Ra1, Bc1, Ns d5, e5, pawns a2, b2, c2, d4, f2,
             h2. Black: Kd8, Qh1, Rs a8, h8, Bs c8, f6, Ns b8, e8, pawns a7,
             b7, c7, d7, e4, g7, h7. White to move.
  Line:      1.Qe7+ Bxe7 2.Nf7#.
  Idea:      Qe7+ closed the king. Bxe7 Nf7# mated. The king was in a cage.
  Source:    Resource file, puzzle 10557, Probst vs Lowig. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L333]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 70 · the pawn checks on g5 `[C8 L339]`

```text
  Position:  White: Ke3, Rc7, Bc2, Ne5, pawns a2, f4, g4, h2. Black: Kf6, Rc8,
             Bd5, Nd6, pawns a4, e6, g6, h6. White to move.
  Line:      1.g5+ hxg5 2.Ng4#.
  Idea:      g5+ cleared g4 for the knight. hxg5 Ng4# mated. The king was in a
             cage.
  Source:    Resource file, puzzle 10587, Karpov vs Bidjukova. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L339]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 71 · the queen checks on a8 `[C8 L346]`

```text
  Position:  White: Kb1, Qc6, Rs d1, f1, pawns a2, b2, c3, d6, g3, h2. Black:
             Ke8, Qe5, Rs d7, f8, Bg7, pawns b5, e6, h7. White to move.
  Line:      1.Qa8+ Rd8 2.d7+ Ke7 3.Qa3+ b4 4.Qxb4+ Qd6 5.Qxd6+.
  Idea:      Qa8+ used a bouncy road of attack (A3-F8 diagonal). Rd8 d7+ Ke7
             Qa3+ b4 Qxb4+ Qd6 Qxd6+ won the queen. The king was in a cage.
  Source:    Resource file, puzzle 14011, Baklan vs Belozerov. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L346]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 72 · the queen checks on a5 `[C8 L349]`

```text
  Position:  White: Kd2, Qc2, Ne5, pawns b3, c4, f2, g3. Black: Kg8, Qa2, Nh2,
             pawns a7, f5, g7, h6. White to move.
  Line:      1...Qa5+ 2.Qc3 Qxe5 3.Qxe5 Nf3+.
  Idea:      Qa5+ exploited a weakness of the last move. Qc3 Qxe5 Nf3+ won the
             queen. The king was in a cage.
  Source:    Resource file, puzzle 14052, Morrison vs Adams. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L349]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 73 · the bishop checks on c4 `[C8 L362]`

```text
  Position:  White: Kb6, Re3, Ba6, pawns g3, h4. Black: Kf7, Ra4, Be8, pawns
             b4, f6, h7. White to move.
  Line:      1.Bc4+ Kf8 2.Rxe8+ Kxe8 3.Bb5+.
  Idea:      Bc4+ created a weakness. Kf8 Rxe8+ Kxe8 Bb5+ won material. The
             king was in a cage.
  Source:    Resource file, puzzle 47, Dont rush it! FEN and line checked with
             python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L362]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 74 · the pawn checks on g4 `[C8 L368]`

```text
  Position:  White: Kh3, Qb5, Ne5, pawns a3, b2, f4, g3, h2. Black: Kh5, Qa6,
             Rc2, pawns a7, b7, f5, g6, h6. White to move.
  Line:      1.g4+ fxg4+ 2.Nxg4+ g5 3.Qe8+ Qg6 4.Nf6#.
  Idea:      g4+ created a weakness. fxg4+ Nxg4+ g5 Qe8+ Qg6 Nf6# mated. The
             king was in a cage.
  Source:    Resource file, puzzle 67, Never resign a won position (12). FEN
             and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L368]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 75 · the rook checks on h8 `[C8 L370]`

```text
  Position:  White: Kb1, Qe1, Rs g1, h1, Bd3, Nc1, pawns a2, b3, c2, e4, f2,
             g6. Black: Kg8, Qa3, Rs c7, d8, Bf8, Ne6, pawns a6, b5, c3, f7,
             g7. White to move.
  Line:      1.Rh8+ Kxh8 2.Rh1+ Kg8 3.Rh8+ Kxh8 4.Qh1+ Kg8 5.Qh7++.
  Idea:      Rh8+ liberated the h file. Kxh8 Rh1+ Kg8 Rh8+ Kxh8 Qh1+ Kg8 Qh7++
             mated. The king was in a cage.
  Source:    Resource file, puzzle 84, Both kings in danger. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L370]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 76 · the rook checks on e7 `[C8 L373]`

```text
  Position:  White: Kg1, Qf3, Rs a1, e6, Bc1, Ng5, pawns a2, b2, c2, f2, g4,
             h2. Black: Kg8, Qd7, Rs a8, h8, Bf8, Nc6, pawns a7, b7, c4, c7,
             d4, g7, h7. White to move.
  Line:      1.Re7 Qxe7 2.Qd5+ Qf7 3.Qxf7#.
  Idea:      Re7 created a weakness. Qxe7 Qd5+ Qf7 Qxf7# mated. The king was
             in a cage.
  Source:    Resource file, puzzle 111, One-move finish 9. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L373]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 77 · the bishop checks on g5 `[C8 L376]`

```text
  Position:  White: Ke1, Qb7, Rs a1, h1, Bf4, Ns a7, e5, pawns a2, b2, c3, d4,
             f2, g3, h2. Black: Kf6, Qd8, Rs a8, h8, Bf8, Ns b6, d7, pawns c5,
             e6, f7, g6, h7. White to move.
  Line:      1.Bg5+ Kxg5 2.Nxf7+.
  Idea:      Bg5+ created a weakness. Kxg5 Nxf7+ won the queen. The king was
             in a cage.
  Source:    Resource file, puzzle 125, King on walkabout. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L376]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 78 · the rook checks on h4 `[C8 L378]`

```text
  Position:  White: Kh1, Qg5, Rf4, Bf6, pawns c2, c3, d4, e5, g3, h2. Black:
             Kh7, Qf8, Ra8, Ng6, pawns a3, b6, c7, d5, e6, f7. White to move.
  Line:      1.Rh4+ Nxh4 2.Qh5+.
  Idea:      Rh4+ liberated a diagonal (h5-f7). Nxh4 Qh5+ won. 2...Qh6 lost to
             Qxf7+ mate. The king was in a cage.
  Source:    Resource file, puzzle 131, Soviet champion beaten. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L378]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 79 · the queen checks on e6 `[C8 L380]`

```text
  Position:  White: Kg1, Qb3, Rs b1, d1, Be3, Ng4, pawns a3, c3, c5, d4, g2,
             h3. Black: Ke8, Qa6, Rs d8, f5, Bh7, Nd7, pawns a7, b7, c6, e4,
             f6, g7, h4. White to move.
  Line:      1.Qe6+ Kf8 2.Nh6 gxh6 3.Bxh6+.
  Idea:      Qe6+ created a weakness (f6). Kf8 Nh6 gxh6 Bxh6++ mated. The king
             was in a cage.
  Source:    Resource file, puzzle 139, Mueller v Van Weersel. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L380]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 80 · the rook checks on g8 `[C8 L385]`

```text
  Position:  White: Kc1, Rs e7, g7, Bs b3, c3, pawns a2, b2, c2, f2. Black:
             Kh8, Rs d8, f8, Bg6, Nf6, pawns a7, b7, c6, h7. White to move.
  Line:      1.Rg8+ Rxg8 2.Bxf6+ Rg7 3.Bxg7+.
  Idea:      Rg8+ created a weakness (f6). Rxg8 Bxf6+ Rg7 Bxg7++ mated. The
             king was in a cage.
  Source:    Resource file, puzzle 147, Rooks and Bishops. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L385]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 81 · the knight checks on f6 `[C8 L414]`

```text
  Position:  White: Kg1, Qd2, Rs a1, e1, Bd3, Ne4, pawns a3, b2, c4, f2, g2,
             h3. Black: Kg8, Qb6, Rs a8, f8, Bc8, Ne5, pawns a6, b7, e6, f7,
             g7, h7. White to move.
  Line:      1.Nf6+ gxf6 2.Rxe5 f5 3.Qg5+ Kh8 4.Qf6+ Kg8 5.Rxf5.
  Idea:      Nf6+ created a weakness (f6). gxf6 Rxe5 f5 Qg5+ Kh8 Qf6+ Kg8 Rxf5
             won. The king was in a cage.
  Source:    Resource file, puzzle 263, Blowing up a safe position. FEN and
             line checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L414]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 82 · the bishop checks on b5 `[C8 L422]`

```text
  Position:  White: Kg1, Qa3, Rs c1, f1, Be2, pawns a2, b2, e5, f2, g2, h2.
             Black: Ke8, Qb6, Rs a8, h8, Bf5, pawns a7, b7, e6, f7, g7, h7.
             White to move.
  Line:      1.Bb5+ Qxb5 2.Rc7.
  Idea:      Bb5+ created a weakness (b5). Qxb5 Rc7 won. The king was in a
             cage.
  Source:    Resource file, puzzle 299, Handke v Andre. FEN and line checked
             with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L422]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 83 · the queen checks on g2 `[C8 L428]`

```text
  Position:  White: Kf1, Qc3, Rs a1, h2, Bg1, pawns a3, b5, c5, d4, f4, h3.
             Black: Kh8, Qh1, Re8, Bs d5, h4, pawns a7, b7, c7, f3, f5, g7,
             h7. Black to move.
  Line:      1...Qg2+ 2.Rxg2 fxg2++.
  Idea:      Qg2+ created a weakness (g2). Rxg2 fxg2++ mated. The king was in
             a cage.
  Source:    Resource file, puzzle 317, Viakhirev v Alekhine. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L428]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 84 · the bishop checks on c3 `[C8 L437]`

```text
  Position:  White: Kb4, Qe1, Ra1, Bs c5, d3, Nb3, pawns a2, c2, e6. Black:
             Ke8, Qb2, Rc8, Bg7, Ng3, pawns a6, b5, f7, g6, h7. Black to move.
  Line:      1...Bc3+ 2.Qxc3 a5+.
  Idea:      Bc3+ created a weakness (c3). Qxc3 a5+ won the queen. The king
             was in a cage.
  Source:    Resource file, puzzle 359, End of Kramnik king hunt. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L437]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 85 · the rook checks on g3 `[C8 L444]`

```text
  Position:  White: Kf3, Qd6, Rs c1, h1, Bf1, Nf2, pawns a2, b4, c4, e5, h4.
             Black: Ke8, Qb6, Rs a8, g8, Bc8, Nf4, pawns a7, c6, d7, e6, f5,
             h7. Black to move.
  Line:      1...Rg3+ 2.Kxg3 Qe3+ 3.Kh2 Qxf2+ 4.Bg2 Qxg2++.
  Idea:      Rg3+ created a weakness (g3). Kxg3 Qe3+ Kh2 Qxf2+ Bg2 Qxg2++
             mated. The king was in a cage.
  Source:    Resource file, puzzle 390, Kuznetsov v Bachich. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L444]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 86 · the bishop checks on g3 `[C8 L456]`

```text
  Position:  White: Kh2, Qf7, Rc1, Bg2, pawns a4, b3, d7, g3, h3. Black: Kh8,
             Qd8, Re8, Be5, pawns a5, d4, e2, f5, g6, h7. Black to move.
  Line:      1...Bxg3+ 2.Kxg3 Qg5+ 3.Kh2 Qf4+ 4.Kg1 Qxc1+.
  Idea:      Bxg3+ created a weakness (g3). Kxg3 Qg5+ Kh2 Qf4+ Kg1 Qxc1+
             mated. The king was in a cage.
  Source:    Resource file, puzzle 451, Atlas v Almasi. FEN and line checked
             with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L456]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 87 · the bishop checks on d5 `[C8 L457]`

```text
  Position:  White: Kg1, Qe5, Bs b2, g2, pawns a2, b3, c5, d6, f2, g4. Black:
             Kf7, Qf8, Rd8, Bd3, pawns a7, b7, c6, g6. White to move.
  Line:      1.Bd5+ cxd5 2.Qxd5+ Ke8 3.Qe6+ Qe7 4.Qxe7.
  Idea:      Bd5+ created a weakness (d5). cxd5 Qxd5+ Ke8 Qe6+ Qe7 Qxe7 mated.
             The king was in a cage.
  Source:    Resource file, puzzle 457, Karpov v Malaniuk. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L457]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 88 · the rook checks on g8 `[C8 L465]`

```text
  Position:  White: Kc1, Qg4, Rs d1, g7, Bd4, pawns b2, b3, c2, f2, f5, f6,
             h2. Black: Kh8, Qa5, Rs a8, e8, Bs d7, f8, pawns a6, b4, d6, f7,
             h6. White to move.
  Line:      1.Rg8+ Kh7 2.Qg6+ fxg6 3.fxg6+ Kxg8 4.f7++.
  Idea:      Rg8+ created a weakness (g8). Kh7 Qg6+ fxg6 fxg6+ Kxg8 f7++
             mated. The king was in a cage.
  Source:    Resource file, puzzle 506, Stean v Schneider (variation). FEN and
             line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L465]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).

## Where each part comes from

- `[C5 L49]` Lecture on checks and checks, 12/9/2026. The examples are level 9 puzzles; the lecture's position is not in the files.
- `[C5 L180]` Lecture on choosing the best check, 12/9/2026. The examples are level 9 and level 7 puzzles; the lecture's games are not in the files.
- `[C8 L35]` Transcript: the lecture on choosing between the knight checks on f7 and g6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10543 and 10557). Each FEN and each line was run through python-chess.
- `[C8 L36]` Transcript: the lecture on the rook check on e6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10579 and 10545). Each FEN and each line was run through python-chess.
- `[C8 L39]` Transcript: the lecture on the knight checks on f3 and e2, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10553 and 10562). Each FEN and each line was run through python-chess.
- `[C8 L43]` Transcript: the lecture on the single rook check on h3, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1384 and 9072). Each FEN and each line was run through python-chess.
- `[C8 L55]` Transcript: the lecture on the checks on f7 and f8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10576 and 10587). Each FEN and each line was run through python-chess.
- `[C8 L57]` Transcript: the lecture on the checks on f5 and the other check, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 9097 and 184). Each FEN and each line was run through python-chess.
- `[C8 L59]` Transcript: the lecture on the single rook check on h1, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 14088 and 679). Each FEN and each line was run through python-chess.
- `[C8 L77]` Transcript: the lecture on the checks on g6 and a8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1695 and 14323). Each FEN and each line was run through python-chess.
- `[C8 L82]` Transcript: the lecture on the check on f8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 2045 and 14155). Each FEN and each line was run through python-chess.
- `[C8 L88]` Transcript: the lecture on the knight check on g4, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1389, first used in L56. Example 2 repeats puzzle 1349, first used in L54.
- `[C8 L90]` Transcript: the lecture on the checks on g3, g2, g1 and the capture on h3, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9097, first used in L57. Example 2 repeats puzzle 632, first used in L74.
- `[C8 L101]` Transcript: the lecture on the knight capture on f7 and the rook check on g8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9097, first used in L57. Example 2 repeats puzzle 617, first used in L72.
- `[C8 L106]` Transcript: the lecture on the checks on b5, b7, b6 and the capture on b6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1432, first used in L62. Example 2 repeats puzzle 10559, first used in L56.
- `[C8 L108]` Transcript: the lecture on the queen check on d8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14379, first used in L73. Example 2 repeats puzzle 617, first used in L72.
- `[C8 L116]` Transcript: the lecture on the checks on g7 and the capture on f7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9097, first used in L57. Example 2 repeats puzzle 10559, first used in L56.
- `[C8 L117]` Transcript: the lecture on the queen check on f1 and the bishop check on b5, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9006, first used in L51. Example 2 repeats puzzle 10555, first used in L52.
- `[C8 L129]` Transcript: the lecture on the check that wins the queen, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9097, first used in L57. Example 2 repeats puzzle 14011, first used in L73.
- `[C8 L139]` Transcript: the lecture on the bishop capture on c7 and the knight checks, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9097, first used in L57. Example 2 repeats puzzle 632, first used in L74.
- `[C8 L167]` Transcript: the lecture on the checks on f7, g6 and g8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1432, first used in L62. Example 2 repeats puzzle 10555, first used in L52.
- `[C8 L170]` Transcript: the lecture on the checks on f1, h2 and g3, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14155, first used in L82. Example 2 repeats puzzle 14379, first used in L73.
- `[C8 L175]` Transcript: the lecture on the queen capture on a7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 10555, first used in L52. Example 2 repeats puzzle 14040, first used in L81.
- `[C8 L190]` Transcript: the lecture on the rook check on h8 and the queen checks on h5 and h4, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 14379, first used in L73.
- `[C8 L195]` Transcript: the lecture on the checks on d4, e5, f6, h7 and f8, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 10538, first used in L52.
- `[C8 L199]` Transcript: the lecture on the bishop capture on g6 and the queen check on h7, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 1432, first used in L62.
- `[C8 L228]` Transcript: the lecture on the knight check on f7 and the rook check on g8, sent 10.12.2026. No board image came with this lecture, so Example 1 repeats puzzle 14155, first used in L82, and Example 2 repeats puzzle 1389, first used in L56.
- `[C8 L233]` Transcript: the lecture on the queen checks on g4, g5 and g6 and the rook check on f8, sent 10.12.2026. No board image came with this lecture, so Example 1 repeats puzzle 1432, first used in L62, and Example 2 repeats puzzle 10538, first used in L52.
- `[C8 L237]` Transcript: the lecture on the several knight checks on f6 and the queen check on g4 and g8, sent 10.12.2026. The user gave puzzle id 672. That position was checked and does not fit the lecture, so the two examples below are checked examples of the same method.
- `[C8 L244]` Transcript: the lecture on the rook check on c1, the knight check on f3 that frees the g-file and the knight mate on f2, sent 10.12.2026. The user gave puzzle id 704. That position was checked and does not fit the lecture, so the two examples below are checked examples of the same method.
- `[C8 L247]` Transcript: the lecture on the many queen checks, the rook check on e8 and the mate on d7, sent 10.12.2026. The user gave puzzle id 712, and Example 1 is that puzzle.
- `[C8 L264]` Transcript: the lecture on rook g8 check, the queen check on g8 and the mate on d8, sent 10.12.2026. The user gave puzzle id 1284, and Example 1 is that puzzle.
- `[C8 L267]` Transcript: the lecture on bishop f7, the queen on h6 and the pawn on d7, sent 10.12.2026. The user gave puzzle id 1293, and Example 1 is that puzzle.
- `[C8 L279]` Transcript: the lecture on the pawn on h6, rook e8 and queen h8, sent 10.12.2026. The user gave puzzle id 1384, and Example 1 is that puzzle.
- `[C8 L284]` Transcript: the lecture on bishop f7, the killer square and the win of the queen, sent 10.12.2026. The user gave puzzle id 1437, and Example 1 is that puzzle.
- `[C8 L286]` Transcript: the lecture on rook e8 check, knight e6 fork and the seventh rank, sent 10.12.2026. The user gave puzzle id 1481, and Example 1 is that puzzle.
- `[C8 L291]` Transcript: the lecture on queen h1, knight g1 and rook h1 mate, sent 10.12.2026. The user gave puzzle id 1522, and Example 1 is that puzzle.
- `[C8 L292]` Transcript: the lecture on knight f1, smothered mate and knight g3, sent 10.12.2026. The user gave puzzle id 1527, and Example 1 is that puzzle.
- `[C8 L296]` Transcript: the lecture on queen takes h6, bishop takes h6 and rook h7 mate, sent 10.12.2026. The user gave puzzle id 1565, and Example 1 is that puzzle.
- `[C8 L302]` Transcript: the lecture on rook h8 check, queen h7 mate and the more effective move order, sent 10.12.2026. The user gave puzzle id 1619, and Example 1 is that puzzle.
- `[C8 L303]` Transcript: the lecture on queen h7 check, king f8 and rook g8 mate, sent 10.12.2026. The user gave puzzle id 1627, and Example 1 is that puzzle.
- `[C8 L304]` Transcript: the lecture on queen takes b8, knight b6 mate and the efficient check, sent 10.12.2026. The user gave puzzle id 1645, and Example 1 is that puzzle.
- `[C8 L308]` Transcript: the lecture on rook h6 check, queen h8 and queen h5 mate, sent 10.12.2026. The user gave puzzle id 1837, and Example 1 is that puzzle.
- `[C8 L312]` Transcript: the lecture on rook h1 check, queen h3 and knight g3, sent 10.12.2026. The user gave puzzle id 2036, and Example 1 is that puzzle.
- `[C8 L318]` Transcript: the lecture on knight d6, queen e8 and knight f7, sent 10.12.2026. The user gave puzzle id 9014, and Example 1 is that puzzle.
- `[C8 L322]` Transcript: the lecture on queen d7, knight f7 mate and knight c6 alternate, sent 10.12.2026. The user gave puzzle id 10540, and Example 1 is that puzzle.
- `[C8 L326]` Transcript: the lecture on queen h5, gxh5 and rook h4 mate, sent 10.12.2026. The user gave puzzle id 10550, and Example 1 is that puzzle.
- `[C8 L333]` Transcript: the lecture on queen e7, knight f7 and the smothered mate, sent 10.12.2026. The user gave puzzle id 10557, and Example 1 is that puzzle.
- `[C8 L339]` Transcript: the lecture on pawn g5, square clearance and knight g4 mate, sent 10.12.2026. The user gave puzzle id 10587, and Example 1 is that puzzle.
- `[C8 L346]` Transcript: the lecture on queen a8, bouncy roads of attack and the diagonal, sent 10.12.2026. The user gave puzzle id 14011, and Example 1 is that puzzle.
- `[C8 L349]` Transcript: the lecture on queen a5, if only and queen e5, sent 10.12.2026. The user gave puzzle id 14052, and Example 1 is that puzzle.
- `[C8 L362]` Transcript: the lecture on bishop c4, discernment and rook e8, sent 10.12.2026. The user gave puzzle id 47, and Example 1 is that puzzle.
- `[C8 L368]` Transcript: the lecture on pawn g4, g5 and knight f6 mate, sent 10.12.2026. The user gave puzzle id 67, and Example 1 is that puzzle.
- `[C8 L370]` Transcript: the lecture on rook h8, queen h7 and the h file, sent 10.12.2026. The user gave puzzle id 84, and Example 1 is that puzzle.
- `[C8 L373]` Transcript: the lecture on rook e7, queen takes e7 and queen f7 mate, sent 10.12.2026. The user gave puzzle id 111, and Example 1 is that puzzle.
- `[C8 L376]` Transcript: the lecture on bishop g5, knight f7 and the queen, sent 10.12.2026. The user gave puzzle id 125, and Example 1 is that puzzle.
- `[C8 L378]` Transcript: the lecture on rook h4, queen h5 and the diagonal, sent 10.12.2026. The user gave puzzle id 131, and Example 1 is that puzzle.
- `[C8 L380]` Transcript: the lecture on queen e6, knight h6 and bishop h6 mate, sent 10.12.2026. The user gave puzzle id 139, and Example 1 is that puzzle.
- `[C8 L385]` Transcript: the lecture on rook g8, bishop f6 and bishop g7 mate, sent 10.12.2026. The user gave puzzle id 147, and Example 1 is that puzzle.
- `[C8 L414]` Transcript: the lecture on knight f6, rook e5 and the sacrifice, sent 10.12.2026. The user gave puzzle id 263, and Example 1 is that puzzle.
- `[C8 L422]` Transcript: the lecture on bishop b5, rook c7 and the queen, sent 10.12.2026. The user gave puzzle id 299, and Example 1 is that puzzle.
- `[C8 L428]` Transcript: the lecture on queen g2, rook g2 and the mate, sent 10.12.2026. The user gave puzzle id 317, and Example 1 is that puzzle.
- `[C8 L437]` Transcript: the lecture on bishop c3, queen c3 and the win, sent 10.12.2026. The user gave puzzle id 359, and Example 1 is that puzzle.
- `[C8 L444]` Transcript: the lecture on rook g3, queen e3 and the mate, sent 10.12.2026. The user gave puzzle id 390, and Example 1 is that puzzle.
- `[C8 L456]` Transcript: the lecture on bishop g3, queen g5 and the mate, sent 10.12.2026. The user gave puzzle id 451, and Example 1 is that puzzle.
- `[C8 L457]` Transcript: the lecture on bishop d5, queen e6 and the mate, sent 10.12.2026. The user gave puzzle id 457, and Example 1 is that puzzle.
- `[C8 L465]` Transcript: the lecture on rook g8, f pawn and the mate, sent 10.12.2026. The user gave puzzle id 506, and Example 1 is that puzzle.

