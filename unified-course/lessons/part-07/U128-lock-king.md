# U128 · Lock the king: cages and locking moves

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U027](../part-04/U027-double-attack.md) The double attack: one move, two targets, [U043](../part-04/U043-interference.md) Interference: put a piece in the way, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U057](../part-04/U057-drawing-tactics.md) Saving lost games: stalemate tricks and perpetual check, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U112](../part-06/U112-opening-traps.md) Opening traps, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U124](U124-spices.md) The spices of a forcing move: what a forcing move must also gain, [U125](U125-last-move.md) The weakness of the last move, [U126](U126-common-squares.md) Common squares: the squares your pieces share, [U127](U127-liberation.md) Liberation: free the blocked piece

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *open file* → [U148](../part-08/U148-rook-files.md); *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *blockade* → [U168](../part-09/U168-passed-pawns.md).

**Merges 44 source lessons:** C8 L20 *Lock The King Before You Check*; C8 L45 *Open The Line, Then Cage The King*; C8 L48 *Keep The King In The Cage*; C8 L52 *Prefer The Check That Keeps The King Caged*; C8 L54 *A Check That Locks The King*; C8 L66 *A Pawn On The File Is The Block*; C8 L69 *Keep The Lock While You Check*; C8 L73 *Two Checks, One Keeps The Lock*; C8 L74 *A Sacrifice That Locks The King*; C8 L80 *The Lock Comes First*; C8 L95 *Keep The Cage You Already Have*; C8 L96 *Move The Pawn That Blocks The Corner*; C8 L100 *Do Not Unlock The King*; C8 L107 *A Quiet Locking Move*; C8 L112 *A Check Can Block A Line*; C8 L144 *The Queen Check That Cages The King*; C8 L152 *Block The Defender'S Access To The Square*; C8 L153 *The New Check After The Capture*; C8 L154 *A Check On A Caged King Is Mate*; C8 L157 *A Double Major Threat On A Caged King*; C8 L164 *Use The Cheaper Piece On The Weak Square*; C8 L165 *The Rook Sacrifice That Locks The King*; C8 L174 *The Queen Check That Locks The King Out*; C8 L180 *The Lock That Makes The Mate Work*; C8 L187 *Keep The Rook That Locks The King*; C8 L200 *Give The Queen To Lock The King*; C8 L214 *The King In A Cage*; C8 L219 *Two Queens Or A Cage*; C8 L220 *Do Not Lift The Lock On The King*; C8 L246 *The Check That Keeps The Cage*; C8 L274 *The Queen Check On H1*; C8 L325 *The Knight Check On F6*; C8 L329 *The Rook Capture On G7*; C8 L336 *The Pawn Check On F5*; C8 L338 *The Rook Capture On G6*; C8 L340 *The Bishop Capture On F4*; C8 L342 *The Bishop Check On G6*; C8 L347 *The Rook Move To B1*; C8 L355 *The Pawn Move To E6*; C8 L357 *The Rook Capture On F7*; C8 L359 *The Rook Move To B1*; C8 L365 *The Rook Check On C4*; C8 L371 *The Rook Capture On A2*; C8 L379 *The Rook Capture On H2*

## The concept, point by point

1. A mate needs two things: a check and no escape square. Locking the king means taking the escape squares first. `[C8 L20]`
2. The escape squares are the target. Count them before you calculate the checks. `[C8 L20]`
3. A quiet move can lock the king. It takes or guards a square, and the threat of mate follows. `[C8 L20]`
4. You can over-lock a square: guard it twice, so one of your pieces is free to attack. `[C8 L20]`
5. Do not unlock the king. A forcing move that gives the king a square can throw away the mate. `[C8 L20]`
6. The same idea traps pieces. Take their squares first, then take the piece. `[C8 L20]`
7. A sacrifice can open a line and cage the king at the same time. `[C8 L45]`
8. The first move takes a defender, and the second one takes the squares. `[C8 L45]`
9. A king with no escape square loses to a check that cannot be blocked. `[C8 L45]`
10. In the transcript the rook sacrifice on g6 opened the line, and the queen mated on g7. `[C8 L45]`
11. Count the king's squares before the last check. `[C8 L45]`
12. If the last check can be blocked, the cage is not finished. `[C8 L45]`
13. In a mating attack the escape squares matter as much as the checks. `[C8 L48]`
14. A check that lets the king out can be worse than a quiet move that keeps it in. `[C8 L48]`
15. Filter the candidate checks and keep the ones that cover a square. `[C8 L48]`
16. In the transcript many checks existed, and one kept the flight square covered and mated. `[C8 L48]`
17. The last check must cover the square the king would use. `[C8 L48]`
18. A cage plus one check is a mate. `[C8 L48]`
19. Two checks are not equal. One keeps the king in its cage, and the other lets it out. `[C8 L52]`
20. In the transcript the rook capture on g8 let the king escape, and the rook was then lost. `[C8 L52]`
21. The other check, rook h7, kept the escape square under control. `[C8 L52]`
22. A check that frees the king can be worse than a quiet move. `[C8 L52]`
23. After the first check, look again: the knight check on f6 and the rook mate on g8. `[C8 L52]`
24. Order the checks by the king's squares. `[C8 L52]`
25. One of the two L's is lock. A check that takes the king's squares is a lock. `[C8 L54]`
26. In the transcript the checks were queen takes g7 and queen g6. The second one locked the king. `[C8 L54]`
27. The bishop could take, and the pawn recapture left the king with no escape. `[C8 L54]`
28. With the king locked, the next check mates. `[C8 L54]`
29. The lock is a spice. Look for it before you look at material. `[C8 L54]`
30. A sacrifice that locks the king is often the best move on the board. `[C8 L54]`
31. The pawns limit the pieces. A pawn on the h-file stops every heavy piece from using that file. `[C8 L66]`
32. In the transcript the queen check on f7 gained nothing, because black just took it. `[C8 L66]`
33. The capture on a7 took a pawn, and it opened the h-file. That was the liberation effect. `[C8 L66]`
34. With the file open, the rook check on h6 came next, and h8 became a shared square for the mate. `[C8 L66]`
35. The pawn had blocked h8 from the start. One capture opened the whole line. `[C8 L66]`
36. Look at the pawns in front of your heavy pieces before you look at the checks. `[C8 L66]`
37. The queen check on f7 lost at once: black took it and mated on a1. `[C8 L69]`
38. The capture on f8 was a check and a capture. The rook on guard duty left the back rank, and the king had to take. `[C8 L69]`
39. That was the weakness of the last move. The king left e7 and e8 open. `[C8 L69]`
40. Two checks existed after that. One allowed the king to go back, so it was dropped. `[C8 L69]`
41. The other check kept the lock on the back rank, and it was mate. `[C8 L69]`
42. Keep the lock. A check that opens the king's squares is a waste. `[C8 L69]`
43. Three checks existed: rook takes h2, knight f2 and rook g1. `[C8 L73]`
44. The knight check on f2 created a weakness, but the square g1 could not be used, so it was dropped. `[C8 L73]`
45. Rook takes h2 would have opened the h-file on another day. Here there was no way in. `[C8 L73]`
46. The rook check on g1 kept the lock on the king. The knight on h3 had left f2 open, and the knight check on f2 was mate. `[C8 L73]`
47. The two knight checks looked almost the same. One kept the lock, and the other did not. `[C8 L73]`
48. Order equal-looking checks by the square they keep or give. `[C8 L73]`
49. Three checks were on the list. Two were dropped, because the king escaped and there was no follow-up. `[C8 L74]`
50. The capture on h7 left the king locked. A check that takes escape squares away is a lock, and the lock came first. `[C8 L74]`
51. The queen check on f7 was refused, because the king walked to g7. `[C8 L74]`
52. A different square mattered more: the king could not use h6 when the bishop on g7 was pinned. `[C8 L74]`
53. In the hard line the king walked to g5, and a pawn move opened the h5 square for the queen on the diagonal. `[C8 L74]`
54. Watch the spices at every move of the line, not only at the start. A quiet pawn move can free the last check. `[C8 L74]`
55. Three checks existed. Two were dropped, because the king had a square to go to and nothing followed. `[C8 L80]`
56. The queen capture on d2 was kept. It won material and the rook had to take, so the reply was forced. `[C8 L80]`
57. The capture also kept the king locked. The escape squares f2 and e2 were gone, so the lock was worth more than the material. `[C8 L80]`
58. Two other checks won material and let the king go. They were dropped for that reason. `[C8 L80]`
59. The rook check on a1 was mate. It was found after the lock, not before. `[C8 L80]`
60. When you see a strong move, look for a stronger one. `[C8 L80]`
61. One check existed, and it was dropped. It opened the king's cage, and the king had squares after it. `[C8 L95]`
62. The captures came next. Most lost the queen or gained nothing. `[C8 L95]`
63. One capture moved a pawn in front of the king, and that opened the long diagonal. `[C8 L95]`
64. A new check appeared on that diagonal, and it was mate. The check did not exist before the capture. `[C8 L95]`
65. So a capture can be a liberation: it moves a pawn and opens a line. `[C8 L95]`
66. A position with the king already caged is worth more than a check that opens the cage. `[C8 L95]`
67. Most checks were dropped at once: the queen was lost, or there was no follow-up. `[C8 L96]`
68. One check gave a weakness of the last move, and it was worth a draw by perpetual check. That was the floor, not the ceiling. `[C8 L96]`
69. The position was material down, so a draw looked acceptable. The transcript kept looking anyway. `[C8 L96]`
70. The knight check on g6 forced the pawn to move. That pawn was the block in front of h8. `[C8 L96]`
71. With the pawn gone, a new check appeared, and it was mate. The queen and the knight were enough. `[C8 L96]`
72. A draw is a result, not the end of the search. Look at the pawns around the king first. `[C8 L96]`
73. Three checks existed. Two of them were knight checks that took a piece. `[C8 L100]`
74. Both knight checks were anti-lock moves. They gave the king the squares e8 and g8 back, and the attack stopped. `[C8 L100]`
75. A check that unlocks the cage is a loss, even when it wins material. `[C8 L100]`
76. The queen check on h6 was the move. The knight still held e8 and g8, so the king had one reply. `[C8 L100]`
77. The bishop took on h6 and mated. `[C8 L100]`
78. So keep the lock. Count the king's squares before you count the material. `[C8 L100]`
79. Many checks were on the list, and the transcript walked around them all. None mated, and some won only a pawn. `[C8 L107]`
80. The captures did little as well. The knight was pinned, and taking on f7 won a pawn and nothing more. `[C8 L107]`
81. So the list went to the major threats: a mate in one or a mate in two. `[C8 L107]`
82. The quiet rook move to c7 locked the king out of c8 and made the threat. No check, and still forcing. `[C8 L107]`
83. The reply forced the king to the corner, and the rook check on a7 mated. `[C8 L107]`
84. So a quiet locking move can be the strongest move on the board. `[C8 L107]`
85. One check existed: the rook on d2. The reply was king c1. `[C8 L112]`
86. There was no weakness of the last move to use, and no shared square. That surprised the transcript, and it kept looking. `[C8 L112]`
87. The check had done something else: the rook on d2 had blocked the other rook's line to e1. That is an interference, the opposite of a liberation. `[C8 L112]`
88. So the bishop could take on e1, and the material was won. `[C8 L112]`
89. A check is not only a check. It can block a defender's line. `[C8 L112]`
90. Look at the lines the check cuts, not only the king's squares. `[C8 L112]`
91. Three checks existed, and two were dropped: no spice, and the pieces ran out. The queen check on h4 was also refused, because the defender had a block on g5. `[C8 L144]`
92. The queen check on f8 was kept. The rook had to take, so one reply. `[C8 L144]`
93. Then a new check appeared on e7, and it forced the king to g8. `[C8 L144]`
94. The king was then caged by the bishop, and the last check mated. `[C8 L144]`
95. So a check can be the first step of a cage, and the cage gives the mate. `[C8 L144]`
96. Assume the defender's best move on every check, not the move that helps you. `[C8 L144]`
97. The rook checks were anti-lock moves. They opened the king's cage, and we were a knight down. They were dropped. `[C8 L152]`
98. There were no captures, so the list went to the major threats. `[C8 L152]`
99. Two moves threatened a mate in one. The first was stopped by a defence. `[C8 L152]`
100. The second move put our rook on the g-file as a roadblock. The defender's rook could no longer reach g3, so the mate in one could not be stopped. `[C8 L152]`
101. That is interference against the defender: the opposite of a liberation for them. `[C8 L152]`
102. So make the mate threat, and block the only defence to the square. `[C8 L152]`
103. One check existed: the rook capture on h7. It opened the h-file, and it also opened the rank. `[C8 L153]`
104. The king took, and two checks appeared: the rook on d7 and a new queen check on h5. `[C8 L153]`
105. The rook check was dropped, because the defender had a rook block and the king could reach g8. The cage was opened, so the position was not clear. `[C8 L153]`
106. The queen check on h5 was kept. The king had to go to g7, and the rook check on d7 followed. `[C8 L153]`
107. The king went to f8, and the queen check on f7 mated. `[C8 L153]`
108. So a capture can create a new check that did not exist before. Look for it after the reply. `[C8 L153]`
109. Two checks existed: the rook on f8 and the rook capture on g7. `[C8 L154]`
110. The rook check on f8 was dropped. The reply lost a knight and the line ran out of material. `[C8 L154]`
111. The rook capture on g7 opened the queen's line to f7, which the rook had blocked. That is a liberation. `[C8 L154]`
112. The king had to take. Then the checks were counted: one of them let the king out and lost the queen, so it was dropped. `[C8 L154]`
113. The rook capture on f8 was mate, because the king was already in a cage and the knight held the escape squares. `[C8 L154]`
114. So a check on a caged king is often mate. `[C8 L154]`
115. The opponent played a careless knight move and left the king with no air. A king with no air is a caged king. `[C8 L157]`
116. There were no checks and no captures. Only the major threats were left. `[C8 L157]`
117. The move was the knight to g4. It made two major threats at the same time: the queen takes on h2, and the knight mates on f2. `[C8 L157]`
118. So the rook check on d8 lost the queen, because White simply took it. `[C8 L157]`
119. When the pawn went to g3, the diagonal opened. White gave checks first, so the rook check never came. `[C8 L157]`
120. The queen check on c6 forced the replies, and then the knight check on f2 won more material. `[C8 L157]`
121. Many checks were listed. The queen checks on d8, c8 and b8 and the rook check on d8 led to nothing, so they were dropped. `[C8 L164]`
122. The rook capture on e7 was the check. It removed the defender of c8, and that made c8 weak. `[C8 L164]`
123. The queen check on c8 was logical, but the bishop block on d8 won the queen, so the queen was not the right piece for c8. `[C8 L164]`
124. The queen check on d7 came first, and it forced the king to f8. Then the rook check on c8 was safe. `[C8 L164]`
125. The bishop block on d8 was forced, and the queen took it with mate. `[C8 L164]`
126. So the weak square was used by the cheaper piece, and the pawn locked the king in. `[C8 L164]`
127. The checks were listed. The queen capture on h2 and the queen check on g3 had no follow-up, so they were dropped. `[C8 L165]`
128. The bishop check on e4 gave only a perpetual check, so it was dropped too. With the best defence White was still only a rook up. `[C8 L165]`
129. The rook check on g3 was the move. If the pawn took, the file opened, and that is liberation spice. `[C8 L165]`
130. The king went to the light square, where the bishop reached it. The bishop check on e4 was mate, and after King f1 the bishop check on d3 was mate. `[C8 L165]`
131. The killer square f2 was also ready, so the mate was a choice. `[C8 L165]`
132. The rook check also locked the king in place, and that locking is part of the strength of the move. `[C8 L165]`
133. The knight check on f7 looked dangerous, but the rook check on h5 and the bishop on g6 stopped it: the rook could not reach h8. `[C8 L174]`
134. The queen check on h5 was the move. The king had to take. `[C8 L174]`
135. Then the knight check on f7 locked the king and took the square h8 from it. The king could not go back. `[C8 L174]`
136. If the king went forward, the knight check on h6 was mate. `[C8 L174]`
137. If the king went to g7, the queen check on h7 forced it to f8, and the queen capture on g6 was crushing. The checks kept coming. `[C8 L174]`
138. So the queen check was the move that put the king in the cage. `[C8 L174]`
139. The checks were listed: the rook capture on h7, the knight capture on d6, the knight capture on f7 and the knight check on f3. Each had a flaw, and one lost to a mate, so all were dropped. `[C8 L180]`
140. The captures were listed too. The knight on d6 lost the queen, and the knight on f7 lost to the rook. `[C8 L180]`
141. The major threats were next. The bishops looked through the queen, so many knight moves attacked the queen. Several of them allowed a mate, so they were dropped. `[C8 L180]`
142. The knight move to e7 was the move. It attacked the queen with two pieces and it also locked the king in more. That lock is spice too. `[C8 L180]`
143. The queen capture on g4 then freed the bishop and made a killer square, and the lock made that square work. `[C8 L180]`
144. The rook capture on h7 was mate, and no black reply helped. `[C8 L180]`
145. The first checks were listed: the rook capture on g8 and the knight check on f6. `[C8 L187]`
146. The rook capture on g8 was the problem. The rook was the piece that locked the king in place, so taking on g8 was anti-spice: it removed a spice. `[C8 L187]`
147. After the king went to f8, the checks only repeated, and the knight could be taken. The king was escaping. `[C8 L187]`
148. So the check on g8 was dropped, and a wilder check was tried: the queen check on h7. `[C8 L187]`
149. That check kept the rook in place, so the lock stayed. The king had to take, and then the knight check on f6 made g8 a killer square. `[C8 L187]`
150. The rook capture on g8 was then mate. So keep the piece that does the work. `[C8 L187]`
151. Three checks were listed: the queen capture on h3, the queen capture on g3 and the rook capture on f2. `[C8 L200]`
152. The queen checks were dropped. The capture on h3 gave the white queen counterplay on d4, and the capture on g3 had no follow-up because the bishop protected the rook. `[C8 L200]`
153. The rook capture on f2 made a weakness, but the pieces were not there to use it, so the line was not convincing. `[C8 L200]`
154. So the captures were listed, and the rook capture on f1 was the move. It took a rook and gave the queen away at the same time. `[C8 L200]`
155. If the bishop takes the queen on g4, the rook checks on f2, the king goes to h3, and the other rook mates on h1. `[C8 L200]`
156. If the king steps to g2, the queen checks on e4, and the queen mates on h1. So both replies lose. `[C8 L200]`
157. Five checks were there: the queen checks on f1, g2, h5 and g4, and the queen capture on h2. They had to be ranked. `[C8 L214]`
158. The capture on h2 did nothing and left white a rook down. The check on g2 was taken by the enemy and created no weakness. Both were dropped. `[C8 L214]`
159. The check on h5 was good but slow: the rook could block on h4. `[C8 L214]`
160. The check on g4 was the move. The rook covered the escape squares, so the king was already in a cage. `[C8 L214]`
161. The rook had to take the queen on g4, and the pawn took it there. That was mate, because every square of the cage was covered. `[C8 L214]`
162. So the fast win was found from the checks, and the slower line taught the same thing. Learn from the variations that do not work. `[C8 L214]`
163. Black threatened the rook capture on b2, which won the queen. White had to act at once, so the checks came first. `[C8 L219]`
164. The checks were listed: the pawn capture on f8 with promotion, the bishop check on e6, and the bishop check on h7. `[C8 L219]`
165. The promotion was dropped. Black takes the new piece, there is no follow-up, and black's knight still gave trouble there. `[C8 L219]`
166. The bishop check on e6 was dropped as well. The knight took it, and the blockade of the pawn was lifted: too much for too little. `[C8 L219]`
167. The bishop check on h7 was different. The knight had to take it, then the queen took on h7 and the king had to take. That opened the g-file, and the rook controlled the escape squares. The king was in a cage. `[C8 L219]`
168. If the king goes to f7 instead, the pawn promotes on g8 with check and white has two queens. So the check works in both branches. `[C8 L219]`
169. Two checks were on the board, the rook check on g2 and the rook check on f1. The square f1 was a killer common square, because several pieces could reach it. `[C8 L220]`
170. The tempting check won the enemy queen, but that line still had work to do. In a fast game that work can cost you the win. `[C8 L220]`
171. The rook check on f1 was swift. It took away the escape squares of the king: that is a lock. `[C8 L220]`
172. The enemy had two answers, the king to h2 or the king to g2. In both cases the queen check on f2 came next. `[C8 L220]`
173. The queen check on f2 kept the lock. The rook then took on f2 and it was mate. The pawn near the king made the last square. `[C8 L220]`
174. So when you have a lock on the king, do not lift it for a bigger capture. Play the check that keeps the lock. `[C8 L220]`
175. Six checks were on the board, and the transcript orders them by the spice they give. `[C8 L246]`
176. The queen check on g7 was dropped. The king took the queen, no follow up was there, and the cage was gone. `[C8 L246]`
177. The queen check on h8 and the queen capture on f7 were dropped for the same reason: the king left the cage. `[C8 L246]`
178. The queen check on h4 was dropped too. The king had g8 or g7, and the attack was not clear. `[C8 L246]`
179. The rook check on h5 was kept. It looked at the square h8, so a second piece joined the killer square. `[C8 L246]`
180. When the pawn took the rook, the g-file opened. The rook checked on g7, the king went to h8, and the queen mate on h6 ended the game. `[C8 L246]`
181. A queen check can cage the king. Qh1+ drives the king to f2 and takes away escape squares. `[C8 L274]`
182. Do not waste the cage. A second check that keeps the queen in place is stronger than one that moves it. `[C8 L274]`
183. A capture can liberate a diagonal. Nxe4+ takes the roadblock on e4 and opens the diagonal to h4. `[C8 L274]`
184. The next check uses the liberated diagonal. Bh4+ forces g3, and Bxg3 mates. `[C8 L274]`
185. Evaluate the cage before you calculate. A king with few squares is a tactical liability. `[C8 L274]`
186. When your queen is attacked, calculate your own checks. The attack on the king may be stronger. `[C8 L274]`
187. Nf6+ gxf6 Bxf7+ mates. `[C8 L325]`
188. Nf6+ is a weakness of the last move (g7 pawn). `[C8 L325]`
189. Bxf7+ is the final blow. `[C8 L325]`
190. A check that creates a weakness of the last move is very strong. `[C8 L325, C8 L329, C8 L338]`
191. The king is in a cage; the checks are forced. `[C8 L325, C8 L329, C8 L336, C8 L338, C8 L340, C8 L342, C8 L357, C8 L365, C8 L379]`
192. The opponent resigned. `[C8 L325, C8 L329, C8 L336, C8 L338, C8 L340, C8 L342, C8 L347, C8 L355, C8 L357, C8 L359, C8 L365, C8 L371, C8 L379]`
193. Rxg7+ Rxg7 Nf6# mates. `[C8 L329]`
194. Rxg7+ creates a weakness of the last move (g8). `[C8 L329]`
195. Nf6# is the final blow. `[C8 L329]`
196. f5+ Kf6 (Kh6 Bf8#) Bd4+ mates. `[C8 L336]`
197. f5+ preserves the cage (king stays on the dark squares). `[C8 L336]`
198. Bd4+ is the final blow. `[C8 L336]`
199. A check that preserves the cage is very strong. `[C8 L336]`
200. Rxg6+ fxg6 Bxe6+ mates. `[C8 L338]`
201. Rxg6+ creates a weakness of the last move (g6). `[C8 L338]`
202. Bxe6+ is the final blow. `[C8 L338]`
203. Bxf4 Nxf4 Rd7 mates (after the knight takes). `[C8 L340]`
204. Bxf4 removes the defender of d7. `[C8 L340]`
205. Rd7 is the follow up. `[C8 L340]`
206. A capture that removes a defender is very strong. `[C8 L340]`
207. Bg6 Ne5 Rxe5 wins material. `[C8 L342]`
208. Bg6 threatens mate in one. `[C8 L342]`
209. Ne5 is the only reply; Rxe5 wins material. `[C8 L342]`
210. A major threat can be stronger than a check. `[C8 L342, C8 L347, C8 L359]`
211. Rb1 Nxc4 Rb7 Qxb7 Qe6+ mates. `[C8 L347]`
212. Rb1 is a major threat (not a check). `[C8 L347, C8 L359]`
213. Qe6+ is the final blow. `[C8 L347]`
214. The king is in a cage; the threat is forced. `[C8 L347, C8 L355, C8 L359, C8 L371]`
215. e6 fxe6 Bxe6+ Kh8 Bxd7 wins material. `[C8 L355]`
216. e6 is a pawn move that creates a weakness. `[C8 L355]`
217. Bxe6+ is the follow up. `[C8 L355]`
218. A pawn move can be stronger than a check. `[C8 L355]`
219. Rxf7+ Kxf7 Rf1+ Ke7 Qg7+ Ke8 Qxh8+ wins material. `[C8 L357]`
220. Rxf7+ creates a weakness of the last move (f7). `[C8 L357]`
221. Rf1+ is the follow up. `[C8 L357]`
222. A capture that creates a weakness is very strong. `[C8 L357]`
223. Rb1 Ba8 Rd6 Qxe7 Rb8 mate. `[C8 L359]`
224. Rb8 mate is the final blow. `[C8 L359]`
225. Rc4+ Kd2 Rxc5 bxc5 f2 wins (black to play). `[C8 L365]`
226. Rc4+ is a check that creates a weakness. `[C8 L365]`
227. f2 is the final blow (promotion). `[C8 L365]`
228. A check that creates a weakness is very strong. `[C8 L365]`
229. Rxa2 draws at least (black to play). `[C8 L371]`
230. Rxa2 is a capture that avoids loss. `[C8 L371]`
231. A capture can save the game. `[C8 L371]`
232. A rook can save the game. `[C8 L371]`
233. Rxh2 Kxh2 Qh7+ Bh3 Ng4+ Kg1 Qxh3 wins (black to play). `[C8 L379]`
234. Rxh2 is a capture that liberates a file. `[C8 L379]`
235. Qxh3 is the final blow. `[C8 L379]`
236. A capture that liberates a file is very strong. `[C8 L379]`

## Process: how to apply it

1. Count the king's escape squares. `[C8 L20]`
2. Find the piece that covers them. `[C8 L20]`
3. Look for the quiet move that takes or guards the last square. `[C8 L20]`
4. Then find the check that mates. `[C8 L20]`
5. Check that your forcing moves do not give a square back. `[C8 L20]`
6. If the king can still move, find the check that covers the new square. `[C8 L20]`
7. Find the line that the sacrifice opens. `[C8 L45]`
8. Find the king's squares. `[C8 L45]`
9. Give the piece that removes the guard. `[C8 L45]`
10. Play the forced reply. `[C8 L45]`
11. Check that the last square is covered. `[C8 L45]`
12. Mate. `[C8 L45, C8 L48, C8 L52, C8 L66, C8 L69, C8 L95, C8 L96, C8 L152]`
13. List the king's squares. `[C8 L48]`
14. List the checks. `[C8 L48, C8 L54, C8 L80, C8 L100, C8 L154, C8 L220]`
15. For each check, see which square it covers. `[C8 L48, C8 L52]`
16. Drop the checks that give a square back. `[C8 L48]`
17. Keep the check that closes the cage. `[C8 L48]`
18. List the king's squares before the checks. `[C8 L52]`
19. Drop the checks that open a square. `[C8 L52]`
20. Keep the check that holds the cage. `[C8 L52, C8 L246]`
21. Find the next check and the shared square. `[C8 L52]`
22. Play each one and count the king's squares. `[C8 L54]`
23. Keep the check that leaves the fewest squares. `[C8 L54]`
24. Play the recapture and check the cage. `[C8 L54]`
25. Find the mate on the shared square. `[C8 L54]`
26. Play it. `[C8 L54, C8 L73]`
27. Find the pawns that stand in front of your rooks and queens. `[C8 L66]`
28. Find a way to take one of them. `[C8 L66]`
29. Name the file it opens. `[C8 L66]`
30. Find the checks on that file. `[C8 L66]`
31. Use the square near the king. `[C8 L66]`
32. Find the piece that guards the back rank. `[C8 L69]`
33. Take it with check if you can. `[C8 L69]`
34. List the checks after the forced reply. `[C8 L69]`
35. Drop the checks that open a square for the king. `[C8 L69]`
36. Play the check that keeps the lock. `[C8 L69]`
37. List the checks that look alike. `[C8 L73]`
38. For each one, count the king's squares after the reply. `[C8 L73, C8 L80, C8 L100]`
39. Keep the check that leaves the fewest. `[C8 L73]`
40. Find the mate from the square the king has left. `[C8 L73]`
41. Check the other reply. `[C8 L73]`
42. List the checks and drop the ones that let the king out. `[C8 L74]`
43. Keep the check that holds the king in its cage. `[C8 L74]`
44. Follow the king's forced moves. `[C8 L74]`
45. Look for the pawn move that opens a diagonal. `[C8 L74]`
46. Give the piece that locks the king. `[C8 L74]`
47. Mate on the square the diagonal reaches. `[C8 L74]`
48. Keep the check that holds the lock. `[C8 L80]`
49. Find the mate that the lock allows. `[C8 L80]`
50. Compare with the material wins. `[C8 L80]`
51. Play the shortest one. `[C8 L80]`
52. Note the cage before you look at the checks. `[C8 L95]`
53. Drop any check that opens it. `[C8 L95]`
54. List the captures that move a pawn. `[C8 L95]`
55. Name the diagonal or file that opens. `[C8 L95]`
56. Find the new check. `[C8 L95]`
57. List the checks and find the one that keeps the game going. `[C8 L96]`
58. Do not stop at the perpetual check. `[C8 L96]`
59. Find the pawn that blocks the corner square. `[C8 L96]`
60. Force that pawn to move with a check. `[C8 L96]`
61. Look for the new check it opens. `[C8 L96]`
62. Drop the checks that add a square. `[C8 L100]`
63. Keep the check that leaves one reply. `[C8 L100]`
64. Mate on the square the reply opens. `[C8 L100]`
65. Ignore the material. `[C8 L100]`
66. List the checks. If they do nothing, list the captures. `[C8 L107]`
67. If they do nothing, look for the mate in one or two. `[C8 L107]`
68. Find the quiet move that takes the king's squares. `[C8 L107]`
69. Play the threat. `[C8 L107]`
70. Read the forced reply. `[C8 L107]`
71. Mate with a check in the corner. `[C8 L107]`
72. Play the check and the reply. `[C8 L112]`
73. Name the lines the checking piece now covers or cuts. `[C8 L112]`
74. Look at the defender's pieces on those lines. `[C8 L112]`
75. Find the capture that the block allows. `[C8 L112]`
76. Take the material. `[C8 L112]`
77. Count the position. `[C8 L112]`
78. List the checks and drop the ones with no spice. `[C8 L144]`
79. Drop the ones where the defender has a block. `[C8 L144, C8 L153]`
80. Play the check with the forced reply. `[C8 L144]`
81. Look for the check that cages the king. `[C8 L144]`
82. Mate on the last square. `[C8 L144]`
83. Check the defender's other replies. `[C8 L144]`
84. List the checks. Drop the ones that open the king's cage. `[C8 L152]`
85. List the captures. If there are none, list the threats. `[C8 L152]`
86. Find two moves that threaten a mate in one. `[C8 L152]`
87. Find the defence to each threat. `[C8 L152]`
88. Keep the move that blocks the defence. `[C8 L152]`
89. Play the capture and the forced reply. `[C8 L153]`
90. List the checks that appear, including new ones. `[C8 L153]`
91. Play the check that keeps the king out. `[C8 L153]`
92. Mate on the shared square. `[C8 L153]`
93. Check the king's other square too. `[C8 L153]`
94. Find the check that opens a line for another piece. `[C8 L154]`
95. Play it and the forced reply. `[C8 L154]`
96. Count the king's squares. `[C8 L154]`
97. Mate with the freed piece. `[C8 L154]`
98. Drop the checks that free the king. `[C8 L154]`
99. Look at the air around the enemy king. `[C8 L157]`
100. List the checks and the captures; both may be empty. `[C8 L157]`
101. Look for one move with two major threats. `[C8 L157]`
102. Give the checks first, so the enemy has no time for a counter check. `[C8 L157]`
103. Take the free material after the forced replies. `[C8 L157]`
104. Look for the stronger move when you see a strong one. `[C8 L157]`
105. List the checks and drop the ones with no follow-up. `[C8 L164, C8 L165]`
106. Take the defender of the weak square with check. `[C8 L164]`
107. Note the weak square the capture makes. `[C8 L164]`
108. Check whether the enemy can block with a capture. `[C8 L164]`
109. Prepare with a check, then use the weak square with the cheap piece. `[C8 L164]`
110. Mate with the piece that is left. `[C8 L164]`
111. Drop the check that only gives a perpetual check. `[C8 L165]`
112. Play the sacrifice that opens a file. `[C8 L165]`
113. Notice the square the king must go to. `[C8 L165]`
114. Mate with the bishop that reaches that square. `[C8 L165]`
115. Use the killer square if the bishop is blocked. `[C8 L165]`
116. Test the knight checks and find out why they fail. `[C8 L174]`
117. Look at the check that puts the queen next to the king. `[C8 L174]`
118. After the king takes, use the knight to take the back square. `[C8 L174]`
119. Follow the king forward with the queen. `[C8 L174]`
120. Take the pieces that hold the cage. `[C8 L174]`
121. Mate with the knight or the queen. `[C8 L174]`
122. List the checks and drop the ones with a flaw. `[C8 L180]`
123. List the captures and drop the ones that lose the queen. `[C8 L180]`
124. Look for moves that attack the queen. `[C8 L180]`
125. Prefer the move that also locks the king. `[C8 L180]`
126. Use the freed bishop and the killer square. `[C8 L180]`
127. Mate on the locked square. `[C8 L180]`
128. Name the piece that locks the enemy king. `[C8 L187]`
129. Do not move it or trade it without a win. `[C8 L187]`
130. Drop the checks that remove that lock. `[C8 L187]`
131. Play the check that keeps the lock and adds pressure. `[C8 L187]`
132. Look for the killer square the lock makes. `[C8 L187]`
133. Mate with the piece that was kept. `[C8 L187]`
134. List the checks and drop the ones that give the enemy counterplay. `[C8 L200]`
135. If the checks do not win, list the captures. `[C8 L200]`
136. Look for the capture that locks the enemy king. `[C8 L200]`
137. Be ready to give a big piece for it. `[C8 L200]`
138. Use the second rook on the second rank. `[C8 L200]`
139. Mate on the first rank with the piece that is left. `[C8 L200]`
140. List every check. `[C8 L214, C8 L246]`
141. Drop the ones the enemy answers with a capture that gains. `[C8 L214]`
142. Find the check the enemy can only answer with a block. `[C8 L214]`
143. Look at the squares your pieces already cover: that is the cage. `[C8 L214]`
144. Offer the queen on a square of the cage. `[C8 L214]`
145. Take back with the pawn and mate. `[C8 L214]`
146. Under a big threat, look for checks at once. `[C8 L219]`
147. List the checks, and include the promotions. `[C8 L219]`
148. Drop the promotion that only trades pieces. `[C8 L219]`
149. Take the check that makes the enemy take with one piece. `[C8 L219]`
150. See which file your sacrifice opens. `[C8 L219]`
151. Use the open file, or the second queen. `[C8 L219]`
152. Mark the squares several of your pieces can reach: those are killer squares. `[C8 L220]`
153. Look for a check that removes the escape squares of the king. `[C8 L220]`
154. Keep that lock on every move. `[C8 L220]`
155. Answer both king moves with the same idea. `[C8 L220]`
156. Mate with the piece next to the king. `[C8 L220]`
157. Drop the checks that give the king a square. `[C8 L246]`
158. Look at the file or rank that the forced reply opens. `[C8 L246]`
159. Use the new line with a check, and mate. `[C8 L246]`
160. List the checks: queen h2, queen h1, knight e2. `[C8 L274]`
161. Rule out the checks that do not exploit the cage. `[C8 L274]`
162. Play the check that cages the king and keeps the queen in place. `[C8 L274]`
163. Find the capture that removes the roadblock and liberates the diagonal. `[C8 L274]`
164. Check on the liberated diagonal and force the pawn to move. `[C8 L274]`
165. Mate on the square the defender cannot guard. `[C8 L274]`
166. List checks; note Nf6+ creates a weakness of the last move. `[C8 L325]`
167. Play Nf6+ gxf6 Bxf7+. `[C8 L325]`
168. Judge the final position: mate. `[C8 L325, C8 L329, C8 L336, C8 L338, C8 L340]`
169. Prefer the check that creates the weakness. `[C8 L325, C8 L329, C8 L338, C8 L365]`
170. Check every reply is forced. `[C8 L325, C8 L329, C8 L336, C8 L338, C8 L340, C8 L357, C8 L365, C8 L371, C8 L379]`
171. Verify the mate. `[C8 L325, C8 L329, C8 L336, C8 L338, C8 L340, C8 L347, C8 L359]`
172. List checks; note Rxg7+ creates a weakness of the last move. `[C8 L329]`
173. Play Rxg7+ Rxg7 Nf6#. `[C8 L329]`
174. List checks; note f5+ preserves the cage. `[C8 L336]`
175. Play f5+ Kf6 Bd4+ (Kh6 Bf8#). `[C8 L336]`
176. Prefer the check that preserves the cage. `[C8 L336]`
177. List checks; note Rxg6+ creates a weakness of the last move. `[C8 L338]`
178. Play Rxg6+ fxg6 Bxe6+. `[C8 L338]`
179. List captures; note Bxf4 removes the defender of d7. `[C8 L340]`
180. Play Bxf4 Nxf4 Rd7. `[C8 L340]`
181. Prefer the capture that removes the defender. `[C8 L340]`
182. List checks; note Bg6 threatens mate in one. `[C8 L342]`
183. Play Bg6. `[C8 L342]`
184. Follow Ne5 Rxe5. `[C8 L342]`
185. Judge the final position. `[C8 L342, C8 L357, C8 L365, C8 L371, C8 L379]`
186. Prefer the major threat over the check. `[C8 L342]`
187. Verify the gain. `[C8 L342, C8 L355, C8 L357, C8 L365, C8 L379]`
188. List checks; none are convincing. `[C8 L347, C8 L355, C8 L359]`
189. List captures; none are convincing. `[C8 L347, C8 L355, C8 L359]`
190. List major threats; note Rb1 attacks the knight. `[C8 L347]`
191. Play Rb1. `[C8 L347, C8 L359]`
192. Follow Nxc4 Rb7 Qxb7 Qe6+. `[C8 L347]`
193. List major threats; note e6 creates a weakness. `[C8 L355]`
194. Play e6. `[C8 L355]`
195. Follow fxe6 Bxe6+ Kh8 Bxd7. `[C8 L355]`
196. List captures; note Rxf7+ creates a weakness of the last move. `[C8 L357]`
197. Play Rxf7+ Kxf7 Rf1+ Ke7 Qg7+ Ke8 Qxh8+. `[C8 L357]`
198. Prefer the capture that creates the weakness. `[C8 L357]`
199. List major threats; note Rb1 is a major threat. `[C8 L359]`
200. Follow Ba8 Rd6 Qxe7 Rb8 mate. `[C8 L359]`
201. List checks; note Rc4+ creates a weakness. `[C8 L365]`
202. Play Rc4+ Kd2 Rxc5 bxc5 f2. `[C8 L365]`
203. List captures; note Rxa2 avoids loss. `[C8 L371]`
204. Play Rxa2. `[C8 L371]`
205. Prefer the capture that avoids loss. `[C8 L371]`
206. Verify the draw. `[C8 L371]`
207. List captures; note Rxh2 liberates a file. `[C8 L379]`
208. Play Rxh2 Kxh2 Qh7+ Bh3 Ng4+ Kg1 Qxh3. `[C8 L379]`
209. Prefer the capture that liberates the file. `[C8 L379]`

## Tips

1. Count the escape squares before the checks. `[C8 L20]`
2. A quiet move that guards a square is a mate threat. `[C8 L20]`
3. Over-lock a square so a piece is free to attack. `[C8 L20]`
4. A forcing move that frees the king is often a mistake. `[C8 L20]`
5. A sacrifice that opens a rank is a positional move too. `[C8 L45]`
6. Count the king's squares before the mate. `[C8 L45]`
7. A blockable check is not a mate. `[C8 L45]`
8. The last square is often covered by a small piece. `[C8 L45]`
9. A check that frees the king is a gift. `[C8 L48]`
10. Count the squares before the checks. `[C8 L48]`
11. The quiet move that covers a square can be the mate threat. `[C8 L48]`
12. The last check must cover the last square. `[C8 L48]`
13. A check that lets the king out is a gift. `[C8 L52]`
14. The cage is worth more than a tempo. `[C8 L52]`
15. The mating square is often the one the king cannot use. `[C8 L52]`
16. Look at the king's squares first. `[C8 L52]`
17. A king with no square loses to one check. `[C8 L54]`
18. A pawn that recaptures can seal the cage. `[C8 L54]`
19. The lock is worth a piece. `[C8 L54]`
20. Count the king's squares, not the material. `[C8 L54]`
21. A pawn on your file is a block, not a defender. `[C8 L66]`
22. A capture that opens a file is worth more than a capture that wins a pawn. `[C8 L66]`
23. The last rank is reached through an open file. `[C8 L66]`
24. Look at pawns before you look at the checks. `[C8 L66]`
25. The back rank is a lock. Do not open it. `[C8 L69]`
26. A capture with check is the cheapest move. `[C8 L69]`
27. The king's escape squares are the first thing to count. `[C8 L69]`
28. A check that frees the king is a step back. `[C8 L69, C8 L80]`
29. Two checks can look the same and be very different. `[C8 L73]`
30. The lock decides between them. `[C8 L73]`
31. A knight near the king leaves squares behind it. `[C8 L73]`
32. Check the second reply before you play. `[C8 L73]`
33. A check that takes squares is a lock. `[C8 L74]`
34. A pinned bishop cannot guard the escape square. `[C8 L74]`
35. A pawn move can open a queen's diagonal. `[C8 L74]`
36. Look for new spices inside the line. `[C8 L74]`
37. The lock outranks material. `[C8 L80]`
38. A forced reply is cheap to calculate. `[C8 L80]`
39. Look for a stronger move after a strong one. `[C8 L80]`
40. A cage is a gain. Do not give it away. `[C8 L95]`
41. A pawn capture opens a diagonal. `[C8 L95]`
42. A new check can appear after a capture. `[C8 L95]`
43. A check that frees the king is a loss. `[C8 L95, C8 L154]`
44. A draw is a floor, not a ceiling. `[C8 L96]`
45. A pawn in front of the king is a block on the corner. `[C8 L96]`
46. A knight check can force a pawn to move. `[C8 L96]`
47. A queen and a knight can mate alone. `[C8 L96]`
48. An anti-lock move is a lost move. `[C8 L100]`
49. A knight in front of the king holds squares. `[C8 L100]`
50. One reply is cheap to calculate. `[C8 L100]`
51. Material does not count while the king is caged. `[C8 L100]`
52. A quiet move can be a threat. `[C8 L107]`
53. Lock a square before you give a check. `[C8 L107]`
54. A king in the corner has no file. `[C8 L107]`
55. Walking around the checks can be wasted time, but it is honest. `[C8 L107]`
56. A check can block a line for the defender. `[C8 L112]`
57. Interference is the opposite of liberation. `[C8 L112]`
58. A blocked rook cannot defend. `[C8 L112]`
59. Look at the defender's pieces, not only the king. `[C8 L112]`
60. A check that forces one reply is cheap. `[C8 L144]`
61. A block can kill a check. `[C8 L144]`
62. The cage comes before the mate. `[C8 L144]`
63. Assume the best reply, not the worst. `[C8 L144]`
64. A roadblock on the file stops the defence. `[C8 L152]`
65. Interference against the defender is a spice. `[C8 L152]`
66. A check that opens the cage is anti-positional. `[C8 L152]`
67. A threat of mate in one forces a reply. `[C8 L152]`
68. A capture can create a check that did not exist. `[C8 L153]`
69. A block is a defence: count it. `[C8 L153]`
70. The candidate shared squares were there from the start. `[C8 L153]`
71. Keep the checks running so the opponent has no time. `[C8 L153]`
72. A caged king loses to one check. `[C8 L154]`
73. A capture can free your queen's line. `[C8 L154]`
74. Count the king's squares before every check. `[C8 L154]`
75. A caged king is a target for a knight check. `[C8 L157]`
76. Two threats at once are hard to meet. `[C8 L157]`
77. A pawn move can open a long diagonal. `[C8 L157]`
78. Checks first stop the counter check. `[C8 L157]`
79. The defender of a weak square can be taken with check. `[C8 L164]`
80. The expensive piece can be lost on a weak square. `[C8 L164]`
81. A check can prepare the weak square. `[C8 L164]`
82. A pawn can lock the king in place. `[C8 L164]`
83. A sacrifice can open a file and lock the king. `[C8 L165]`
84. A perpetual check is the last resort, not the aim. `[C8 L165]`
85. The king on a light square meets the light bishop. `[C8 L165]`
86. Two mate squares are better than one. `[C8 L165]`
87. A queen near the king takes squares away. `[C8 L174]`
88. A knight on f7 can take the square h8. `[C8 L174]`
89. A king with no back square is in a cage. `[C8 L174]`
90. Take the pieces around the king as the checks come. `[C8 L174]`
91. A lock is spice too. `[C8 L180]`
92. Two attackers on the queen are hard to meet. `[C8 L180]`
93. A freed bishop can use the killer square. `[C8 L180]`
94. A flaw in one line does not mean the whole idea is bad. `[C8 L180]`
95. The piece that locks the king is your best piece. `[C8 L187]`
96. A check that takes it away is anti-spice. `[C8 L187]`
97. A wild check can keep the lock. `[C8 L187]`
98. A kept rook makes a killer square. `[C8 L187]`
99. Counterplay is the danger of a queen check. `[C8 L200]`
100. Two rooks on the second rank beat a queen. `[C8 L200]`
101. A capture that locks the king can be worth a queen. `[C8 L200]`
102. A mate threat hides inside a trade. `[C8 L200]`
103. Look at the cage first, then at the checks. `[C8 L214]`
104. A slow check still teaches you the shape of the win. `[C8 L214]`
105. A queen offer on a covered square is safe. `[C8 L214]`
106. Learn from the variations that fail. `[C8 L214]`
107. A check that loses the queen can still be the best move. `[C8 L219]`
108. The piece that takes your bishop can block its own king. `[C8 L219]`
109. A pawn on the seventh rank gives you a second queen. `[C8 L219]`
110. Look at both enemy answers, not only the one you expect. `[C8 L219]`
111. A lock on the king is worth more than a queen. `[C8 L220]`
112. The fastest win is the one that keeps the lock. `[C8 L220]`
113. A pawn near the king makes the last square. `[C8 L220]`
114. Count the enemy king moves before you choose. `[C8 L220]`
115. A check that frees the king is a bad check, even when it looks strong. `[C8 L246]`
116. The enemy reply can open a line for you. `[C8 L246]`
117. A pawn capture near the king leaves the file behind it. `[C8 L246]`
118. Order the checks by the spice they give, not by how they look. `[C8 L246]`
119. A cage is worth more than a check. `[C8 L274]`
120. A queen in place restricts more squares than a queen that moves. `[C8 L274]`
121. A capture that removes a roadblock liberates a diagonal. `[C8 L274]`
122. Keep the queen on the cage square; do not waste time. `[C8 L274]`
123. Nf6+ works because it creates a weakness of the last move. `[C8 L325]`
124. gxf6 is forced. `[C8 L325]`
125. Bxf7+ mates. `[C8 L325]`
126. The king has no escape. `[C8 L325, C8 L329, C8 L336, C8 L338, C8 L340, C8 L342, C8 L347, C8 L355, C8 L357, C8 L359, C8 L365, C8 L371, C8 L379]`
127. Rxg7+ works because it creates a weakness of the last move. `[C8 L329]`
128. Rxg7 is forced. `[C8 L329]`
129. Nf6# mates. `[C8 L329]`
130. f5+ works because it preserves the cage. `[C8 L336]`
131. Kf6 is forced; Bd4+ mates. `[C8 L336]`
132. Kh6 loses to Bf8#. `[C8 L336]`
133. Rxg6+ works because it creates a weakness of the last move. `[C8 L338]`
134. fxg6 is forced; Bxe6+ mates. `[C8 L338]`
135. e6 is the killer square. `[C8 L338]`
136. Bxf4 works because it removes the defender of d7. `[C8 L340]`
137. Nxf4 is forced; Rd7 mates. `[C8 L340]`
138. d7 is the killer square. `[C8 L340]`
139. Bg6 works because it threatens mate in one. `[C8 L342]`
140. Ne5 is forced; Rxe5 wins material. `[C8 L342]`
141. A major threat can be stronger than a check. `[C8 L342, C8 L347]`
142. Rb1 works because it is a major threat. `[C8 L347, C8 L359]`
143. Nxc4 is forced; Rb7 Qxb7 Qe6+ mates. `[C8 L347]`
144. e6 works because it creates a weakness. `[C8 L355]`
145. fxe6 is forced; Bxe6+ Kh8 Bxd7 wins material. `[C8 L355]`
146. A pawn can create a weakness. `[C8 L355]`
147. Rxf7+ works because it creates a weakness of the last move. `[C8 L357]`
148. Kxf7 is forced; Rf1+ Ke7 Qg7+ Ke8 Qxh8+ wins material. `[C8 L357]`
149. A rook can create a weakness. `[C8 L357, C8 L365]`
150. Ba8 is forced; Rd6 Qxe7 Rb8 mate. `[C8 L359]`
151. A rook can be a major threat. `[C8 L359]`
152. Rc4+ works because it creates a weakness. `[C8 L365]`
153. Kd2 is forced; Rxc5 bxc5 f2 promotes. `[C8 L365]`
154. Rxa2 works because it avoids loss. `[C8 L371]`
155. A rook can save the game. `[C8 L371]`
156. The threat is forced. `[C8 L371]`
157. Rxh2 works because it liberates a file. `[C8 L379]`
158. Kxh2 is forced; Qh7+ Bh3 Ng4+ Kg1 Qxh3 wins. `[C8 L379]`
159. A rook can liberate a file. `[C8 L379]`

## When to use it

1. The king has one square left: take it with a quiet move. `[C8 L20]`
2. You have many checks and no mate: count the escape squares. `[C8 L20]`
3. Your rook is needed for the cage: guard the square with another piece. `[C8 L20]`
4. The enemy king is boxed in: look for the quiet mate threat. `[C8 L20]`
5. The king is on the back rank: look for the sacrifice that opens it. `[C8 L45]`
6. Your rook needs the file: give the pawn that blocks it. `[C8 L45]`
7. The king has one square: cover it before the check. `[C8 L45]`
8. The mate is blockable: find the piece that blocks. `[C8 L45]`
9. You have many checks: keep the ones that cage. `[C8 L48]`
10. The king has one square: cover it. `[C8 L48, C8 L52]`
11. A check lets the king out: drop it. `[C8 L48, C8 L154]`
12. Your attack is slow: close the cage first. `[C8 L48]`
13. Two checks: keep the one that holds the king. `[C8 L52]`
14. Your rook is attacked: do not check with it if the king escapes. `[C8 L52]`
15. The attack stalls: close the cage. `[C8 L52]`
16. Two checks: keep the one that cages. `[C8 L54]`
17. A sacrifice locks the king: play it. `[C8 L54]`
18. The king has two squares: take one. `[C8 L54]`
19. The mate needs one more piece: find it. `[C8 L54]`
20. Your rook has no file: take the pawn. `[C8 L66]`
21. The king is on the back rank: open the file. `[C8 L66]`
22. The checks gain nothing: try the pawn capture. `[C8 L66]`
23. The pawn is defended: count the cost. `[C8 L66]`
24. The king is on the back rank: keep it there. `[C8 L69]`
25. A capture with check is available: calculate it. `[C8 L69]`
26. One check opens a square: drop it. `[C8 L69]`
27. The lock holds: mate. `[C8 L69]`
28. Checks look equal: count the king's squares. `[C8 L73]`
29. The mate needs one square: keep the lock. `[C8 L73]`
30. The obvious check opens a square: drop it. `[C8 L73]`
31. The knight is near the king: look for its checks. `[C8 L73]`
32. The king has few squares: take one with a check. `[C8 L74]`
33. The defender is pinned: use the square it cannot guard. `[C8 L74]`
34. The line stalls: look for a pawn move. `[C8 L74]`
35. The king walks out: drop that check. `[C8 L74]`
36. Two winning checks: keep the one that locks. `[C8 L80]`
37. The king has two squares: take both. `[C8 L80]`
38. Material is level: the lock decides. `[C8 L80]`
39. The mate is near: find it before the capture. `[C8 L80]`
40. The king is caged: keep it caged. `[C8 L95]`
41. Your checks open the cage: use the captures. `[C8 L95]`
42. A pawn is in front of the king: take it. `[C8 L95]`
43. A new diagonal opens: check on it. `[C8 L95]`
44. You are material down: look for the perpetual check, then keep looking. `[C8 L96]`
45. A pawn guards the corner: make it move. `[C8 L96]`
46. The mate uses a knight: look at g6 and h6. `[C8 L96]`
47. The position looks lost: the checks are still free. `[C8 L96]`
48. A knight holds the escape squares: do not move it. `[C8 L100]`
49. A check wins a piece but opens the cage: drop it. `[C8 L100]`
50. The king has one reply: calculate it. `[C8 L100]`
51. The bishop can take the king's guard: mate. `[C8 L100]`
52. Checks and captures do little: look for the quiet lock. `[C8 L107]`
53. The king is near the edge: take one square. `[C8 L107]`
54. A rook can cut the file: play it. `[C8 L107]`
55. The mate is two moves away: make the threat. `[C8 L107]`
56. A check gains nothing: look at the lines it cuts. `[C8 L112]`
57. Two defenders share a line: block it. `[C8 L112]`
58. A piece is loose on the line: take it. `[C8 L112]`
59. Material is level: count the line. `[C8 L112]`
60. Several checks: keep the one with one reply. `[C8 L144]`
61. The defender can block: drop that check. `[C8 L144]`
62. The king is caged: mate. `[C8 L144]`
63. Nothing follows: look at the next check. `[C8 L144]`
64. The defender must reach a square: block it. `[C8 L152]`
65. Two mate threats: keep the one with no defence. `[C8 L152]`
66. The king is caged: the mate is close. `[C8 L152]`
67. No checks and no captures: make a threat. `[C8 L152]`
68. A capture opens a file: look for the new check. `[C8 L153]`
69. The defender can block: drop that line. `[C8 L153]`
70. The king must go to a corner: mate there. `[C8 L153]`
71. Two shared squares: use both. `[C8 L153]`
72. The king is caged: check it. `[C8 L154]`
73. A piece blocks your queen: take it. `[C8 L154]`
74. The king must take: use the freed line. `[C8 L154]`
75. The king has no air: look for a knight check. `[C8 L157]`
76. No checks and no captures: look for a double threat. `[C8 L157]`
77. A pawn can block the mate: give a check first. `[C8 L157]`
78. You are winning: look for more. `[C8 L157]`
79. A capture makes a weak square: do not use it at once. `[C8 L164]`
80. The enemy can block with a capture: prepare first. `[C8 L164]`
81. A check forces the king: play it. `[C8 L164]`
82. The mate is one move away: take it. `[C8 L164]`
83. Your checks give no follow-up: look at the sacrifice. `[C8 L165]`
84. The sacrifice opens a file: play it. `[C8 L165]`
85. The king must leave: follow it with the bishop. `[C8 L165]`
86. The mate is ready: take it. `[C8 L165]`
87. A knight check fails: look at the queen check. `[C8 L174]`
88. The king must take: take the back square. `[C8 L174]`
89. The king goes forward: check with the queen. `[C8 L174]`
90. The cage holds: mate. `[C8 L174]`
91. Every check has a flaw: look at the threats. `[C8 L180]`
92. A knight move attacks the queen: count the replies. `[C8 L180]`
93. The king can be locked: do it. `[C8 L180]`
94. The mate square is free: take it. `[C8 L180]`
95. Your check would move the locking piece: try another check. `[C8 L187]`
96. The king has no escape: keep it that way. `[C8 L187]`
97. A wild queen check keeps the threat: play it. `[C8 L187]`
98. The killer square is yours: mate. `[C8 L187]`
99. A queen check gives away a check: drop it. `[C8 L200]`
100. You can win a rook and lock the king: play it. `[C8 L200]`
101. The enemy bishop takes your queen: mate anyway. `[C8 L200]`
102. The king has two squares: find a mate for each. `[C8 L200]`
103. The enemy king has few squares: look for a queen offer. `[C8 L214]`
104. The only answer is a block: the line is short. `[C8 L214]`
105. The rook must take your queen: take back with the pawn. `[C8 L214]`
106. The cage is complete: mate. `[C8 L214]`
107. A threat on your queen: find a check, not a defence. `[C8 L219]`
108. Your pawn is on the seventh rank: count the promotions. `[C8 L219]`
109. The knight must take your bishop: the file opens. `[C8 L219]`
110. The king runs to f7: promote with check. `[C8 L219]`
111. A capture of the queen needs more work: check the swift line too. `[C8 L220]`
112. Your pieces can all reach one square: use it. `[C8 L220]`
113. The king has two squares: prepare both answers. `[C8 L220]`
114. The lock is there: do not lift it. `[C8 L220]`
115. Many checks: drop the ones that free the king. `[C8 L246]`
116. The king is caged: keep the cage and add a piece. `[C8 L246]`
117. A pawn takes your rook: use the open file. `[C8 L246]`
118. The king is in a cage with few escape squares: list the checks that keep it there. `[C8 L274]`
119. A pawn blocks your diagonal: find the capture that removes it. `[C8 L274]`
120. Your queen is attacked: calculate your own checks first. `[C8 L274]`
121. The mate is one diagonal away: check the roadblock. `[C8 L274]`
122. A check can create a weakness of the last move. `[C8 L325, C8 L329]`
123. The opponent's king is in a cage. `[C8 L325, C8 L329, C8 L336, C8 L338, C8 L340, C8 L342, C8 L347, C8 L355, C8 L357, C8 L359, C8 L365, C8 L371, C8 L379]`
124. A bishop is ready for the final square. `[C8 L325, C8 L336, C8 L338, C8 L355]`
125. The checks are forced. `[C8 L325, C8 L329, C8 L336, C8 L338, C8 L340, C8 L342, C8 L357, C8 L365, C8 L379]`
126. A knight is ready for the final square. `[C8 L329]`
127. A check can preserve the cage. `[C8 L336]`
128. A check can create a weakness of the last move (g6). `[C8 L338]`
129. A capture can remove a defender (d7). `[C8 L340]`
130. A rook is ready for the final square. `[C8 L340, C8 L371]`
131. A major threat can be stronger than a check. `[C8 L342, C8 L347, C8 L359]`
132. A rook is ready to win material. `[C8 L342]`
133. A queen is ready for the final square. `[C8 L347, C8 L357, C8 L359, C8 L379]`
134. The threat is forced. `[C8 L347, C8 L355, C8 L359, C8 L371]`
135. A pawn move can be stronger than a check. `[C8 L355]`
136. A capture can create a weakness of the last move (f7). `[C8 L357]`
137. A check can create a weakness. `[C8 L365]`
138. A pawn is ready to promote. `[C8 L365]`
139. A capture can save the game. `[C8 L371]`
140. A capture can liberate a file. `[C8 L379]`

## Limits, exceptions and contrary cases

1. A cage is not a mate. The king can stay in the cage for many moves, and a quiet move that locks it can cost a tempo the position does not have. The transcript calls the idea a prelude to mate, not the mate. If no check mates at the end, the cage is only a picture. `[C8 L20]`
2. Not every sacrifice that opens a line is sound. The transcript's line is forced, and that is why the sacrifice works. A sacrifice that gives the opponent a choice can hand them the defence, and the open line can cut both ways. `[C8 L45]`
3. A cage is not a mate, and a player who only cages can lose the moment. The transcript's examples end in mate. When no mate follows, the cage is only a better position, and the checks still have to be calculated. `[C8 L48]`
4. A cage is not a mate, and holding the king in can cost material. The transcript's line ends in mate. When the checks do not mate, the material has to be counted like any other line. `[C8 L52]`
5. A lock without a mate is only a better position, and the sacrifice may be unsound. The transcript's line ends in mate. When the follow-up is not forced, the material counts again. `[C8 L54]`
6. Taking a pawn can open the file for the defender as well, and the file is not always reachable. The transcript's line ends in mate. When the file leads nowhere, the pawn capture is a small gain at best. `[C8 L66]`
7. A lock can be broken by a piece that blocks or a pawn that moves, and the back rank may be defended. The transcript's line is a forced mate. When the defender has a resource, the lock is only a small edge. `[C8 L69]`
8. Keeping the lock can hide a mate that trades the whole attack, and both checks may win. The transcript's line mates at once. When both lines win, the shorter one is enough. `[C8 L73]`
9. A locking sacrifice is only sound when the replies are forced, and the king often has one more square than you think. The transcript's lines end in mate. When the king escapes, the sacrifice is a lost piece. `[C8 L74]`
10. A lock without a mate can cost material for nothing, and the "shortest" line may be the hardest to see. The transcript's line mates at once. When the lock leads nowhere, take the material. `[C8 L80]`
11. A cage that costs a piece can be too expensive, and the capture that opens the diagonal can open it for the defender. The transcript's line is a forced mate. When the cage cannot be held, take the material instead. `[C8 L95]`
12. A perpetual check that is abandoned can lose the draw, and the new check may not be forced. The transcript's line is a forced mate. When the pawn has a choice of squares, the mate can disappear. `[C8 L96]`
13. A cage that is kept can hide a lost position, and the material won may decide the game. The transcript's line mates at once. When the mate is not there, the cage is only a better position. `[C8 L100]`
14. A quiet move gives the opponent a free move, and the threat may be ignored if they have a check. The transcript's position forced the reply. Check the opponent's checks first. `[C8 L107]`
15. A blocking check can also give the defender a tempo to move the piece, and the capture may be met by a recapture. The transcript's example wins material. Count the defenders before you take. `[C8 L112]`
16. A check that starts a cage can also give the king a square, and the defender's block may break the line. The transcript's line is forced. When a block exists, the check gains only a tempo. `[C8 L144]`
17. A blocking rook can be taken at once, and the defender may have another way to reach the square. The transcript's position had no defence. When a defence exists, the threat gains only a tempo. `[C8 L152]`
18. A new check can be refused by a block or a capture, and the opened file can work for the defender. The transcript's line mates with every check. When the block holds, the capture loses a rook. `[C8 L153]`
19. A caged king can still be defended by a piece that blocks, and the cage can be opened by a counter-sacrifice. The transcript's line mates at once. When a block exists, the check is only a check. `[C8 L154]`
20. A double threat can be met by a move that answers both, or by a counter check on your own king. The transcript's line works because White gave the checks first. Check the order. `[C8 L157]`
21. The enemy may not block at all, and the preparation may give the king a better square. The transcript's line wins because every block loses. Count the enemy replies on the weak square. `[C8 L164]`
22. The pawn need not take the rook, and the king may have a square you missed. The transcript's line mates on each reply. Count the squares of the king before you give the rook. `[C8 L165]`
23. The queen check can be answered by a capture of the queen when it is not defended, and the knight may be taken later. The transcript's line forces the take. Check the defence of the queen. `[C8 L174]`
24. The queen can move away and leave you with a weak knight, and the lock may not hold. The transcript's line wins against every reply. Count the enemy defences on the mate square first. `[C8 L180]`
25. A wild check can be met by a capture when the queen is not defended, and the lock can be broken by a piece you have not seen. The transcript's line mates at once. Check the defence of the queen first. `[C8 L187]`
26. The mate needs the enemy to take the queen or to step aside. If the enemy takes on f1 with the bishop instead, there is no mate, and black must win the slower game with the extra material. Check that line before you give the queen. `[C8 L200]`
27. The board image does not fit the spoken line: the first winning move of the lecture cannot be played from the squares shown, and two kings are drawn in the same light colour. So no example is taken from that position. The method above is what the lecture teaches. `[C8 L214]`
28. The transcript calls the last rook move a mate. python-chess does not confirm a forced mate there: after the rook takes the g-file, black still has moves. So this lesson keeps the two winning branches, and not the mate claim. `[C8 L219]`
29. The board image could not be matched to the spoken line: the checks of the lecture do not fit the squares shown, and two kings are drawn in the same light colour. So no example is taken from that position. The method above is what the lecture teaches. `[C8 L220]`
30. The bank's record for puzzle id 708 holds a different board. The FEN of that id sits one record back, in the record of puzzle 707, and the line mates there. Example 1 uses that position; the report says the same. `[C8 L246]`
31. A cage fails when the opponent can make air for the king. If a quiet move opens an escape square, the cage is not real and the check only loses time. In that case the direct capture or the quiet move is better. `[C8 L274]`
32. A check that creates a weakness only works if the weakness is exploitable. If the opponent can cover the square or give a check first, the check only spends time. The second example shows a check that looked like it created a weakness but the opponent escaped. `[C8 L325, C8 L329, C8 L338, C8 L365]`
33. A check that preserves the cage only works if the cage really stays closed. If the opponent can find air, the check only spends time. The second example shows a check that looked like it preserved the cage but the opponent escaped. `[C8 L336]`
34. A capture that removes a defender only works if the freed square really mates. If the king can escape or block, the capture only spends time. The second example shows a capture that looked winning but the opponent escaped. `[C8 L340]`
35. A major threat only works if the opponent cannot defend. If the opponent can block or move the king, the threat only spends time. The second example shows a threat that looked winning but the opponent escaped. `[C8 L342, C8 L347, C8 L359]`
36. A pawn move only works if the threat is real. If the opponent can block or move the king, the move only spends time. The second example shows a pawn move that looked winning but the opponent escaped. `[C8 L355]`
37. A capture that creates a weakness only works if the weakness is exploitable. If the opponent can cover the square or give a check first, the capture only spends time. The second example shows a capture that looked like it created a weakness but the opponent escaped. `[C8 L357]`
38. A capture that saves the game only works if the threat is real. If the opponent can block or move the king, the capture only spends time. The second example shows a capture that looked like it saved the game but the opponent escaped. `[C8 L371]`
39. A capture that liberates a file only works if the file really reaches the king. If the opponent can block or move the king, the capture only spends time. The second example shows a liberation that looked winning but the opponent escaped. `[C8 L379]`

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

