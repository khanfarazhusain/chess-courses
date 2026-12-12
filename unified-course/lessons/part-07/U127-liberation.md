# U127 · Liberation: free the blocked piece

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U004](../part-01/U004-pawn-moves.md) How the pawn moves and captures, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U032](../part-04/U032-pin-defence.md) Defending against pins: the pinned piece defends nothing, illusory and self-pins, [U034](../part-04/U034-skewer.md) The skewer, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U044](../part-04/U044-clearance.md) Clearance and square vacation, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U112](../part-06/U112-opening-traps.md) Opening traps, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U121](U121-calc-when-eval.md) Evaluate at the right moment: quiet positions and the horizon, [U122](U122-candidate-order.md) The candidate order: checks, then captures, then threats, [U124](U124-spices.md) The spices of a forcing move: what a forcing move must also gain, [U125](U125-last-move.md) The weakness of the last move, [U126](U126-common-squares.md) Common squares: the squares your pieces share

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *lock* → [U128](U128-lock-king.md); *open file* → [U148](../part-08/U148-rook-files.md); *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *prophylaxis* → [U154](../part-08/U154-prophylaxis.md); *simplification* → [U157](../part-08/U157-exchanges-purpose.md); *backward pawn* → [U167](../part-09/U167-backward-pawn.md); *passed pawn* → [U168](../part-09/U168-passed-pawns.md); *pawn break* → [U172](../part-09/U172-pawn-breaks.md); *bind* → [U174](../part-09/U174-struct-maroczy.md).

**Merges 41 source lessons:** C2 L31 *The Backward Pawn: Mini-Plans And Liberation*; C8 L18 *Free The Piece That Is Blocked*; C8 L49 *Add The Two L'S To The List*; C8 L60 *A Check That Is Also A Liberation*; C8 L65 *The Piece That Leaves A Square*; C8 L71 *Free The Heavy Piece*; C8 L76 *No Checks: The Capture That Frees A Line*; C8 L81 *Do Not Block Your Own Piece*; C8 L83 *Two Squares Freed By One Check*; C8 L123 *The Check That Frees The Bishop*; C8 L125 *The Capture Clears The Rank*; C8 L130 *The Bishop Steps Aside*; C8 L134 *A Knight On F3 Frees The Rook'S Rank*; C8 L147 *Force The Liberation You Need*; C8 L150 *A Double Liberation*; C8 L162 *The Sacrifice That Frees A Square For The Other Rook*; C8 L189 *The Check That Frees Your Rook*; C8 L204 *Two Pawn Moves Make The Mate*; C8 L229 *Shut Down The Liberating Pawn*; C8 L252 *The Capture That Frees The File*; C8 L265 *The Knight That Frees The Pawn*; C8 L268 *The Rook That Takes On B2*; C8 L270 *The Rook That Takes On H4*; C8 L278 *The Knight Check On D2*; C8 L280 *The Knight Capture On G6*; C8 L299 *The Knight Check On G3*; C8 L307 *The Queen Check On F7*; C8 L313 *The Queen Check On H2*; C8 L317 *The Queen Check On G7*; C8 L321 *The Queen Check On D6*; C8 L327 *The Rook Check On G8*; C8 L328 *The Queen Capture On H7*; C8 L335 *The Knight Check On G3*; C8 L343 *The Pawn Move To G3*; C8 L345 *The King Check On F2*; C8 L353 *The Pawn Move To F4*; C8 L354 *The Rook Move To F1*; C8 L391 *The Knight Move To F5*; C8 L407 *The Rook Move To F2*; C8 L410 *The Queen Check On G7*; C8 L423 *The Rook Move To D7*

## Key rules

- A backward pawn is a target only while it cannot advance. `[C2 L31]`
- Clamp it with pawns. `[C2 L31]`
- Prophylaxis against the liberation. `[C2 L31]`
- Respect the liberation. `[C2 L31]`

## The concept, point by point

1. A BACKWARD PAWN IS A TARGET ONLY WHILE IT CANNOT ADVANCE. `[C2 L31]`
2. CLAMP IT WITH PAWNS. `[C2 L31]`
3. PUT THE ROOK ON THE FILE OF THE PAWN and the other rook behind it. `[C2 L31]`
4. REROUTE THE WORST PIECE to the blockading square. `[C2 L31]`
5. PROPHYLAXIS AGAINST THE LIBERATION: Kh1 first, then take. `[C2 L31]`
6. RESPECT THE LIBERATION: ...d5 frees him and must be met at once. `[C2 L31]`
7. Pawns constrain the pieces, and other pieces constrain them too. Almost every position has one piece that is boxed in. `[C8 L18]`
8. A liberation move frees a piece or a line: a pawn leaves, a piece steps aside, a blockader goes. `[C8 L18]`
9. A forcing move that liberates is worth more than its material. The freed piece then reaches the king. `[C8 L18]`
10. Removing the opponent's pawn in front of the king opens a whole file. That is often the whole attack. `[C8 L18]`
11. Clearance counts. A piece that leaves a square frees the square for another piece. `[C8 L18]`
12. Blockaded pawns and boxed-in bishops are the usual targets. Ask what would free them. `[C8 L18]`
13. The list has three steps: checks, captures, major threats. Two more letters are worth adding: liberations and locks. `[C8 L49]`
14. A liberation is a move that frees a piece or a line. A pawn break or a pawn move usually does it. `[C8 L49]`
15. A lock is a move that takes an escape square away from the king. `[C8 L49]`
16. In the transcript the passed pawn could not advance at once, because the opponent had checks. The queen move to d8 freed the seventh rank instead. `[C8 L49]`
17. A quiet freeing move can be the most accurate move on the board, even when it is not a check. `[C8 L49]`
18. Use the two letters as extra candidates, not as replacements for the first three. `[C8 L49]`
19. The list of checks was long: queen f7, queen g8, queen f6, queen g6, rook f7 and knight f5. `[C8 L60]`
20. Most of them changed nothing, and they were dropped fast. `[C8 L60]`
21. The knight check on f5 was also a liberation. The pawn move opened the g file for the rooks. `[C8 L60]`
22. A move that ticks two boxes is a better candidate than a move that ticks one. Put it first. `[C8 L60]`
23. In the transcript the rook check on g3 came next, and the mate followed on g6 or g8. `[C8 L60]`
24. A pawn is a shield in front of the king. A check that removes the shield opens the file. `[C8 L60]`
25. One check was on the list: the bishop check on g2. `[C8 L65]`
26. The bishop gave itself on g2, and the rook had to take it. `[C8 L65]`
27. That rook was guarding e1 and d1. When it took on g2, those squares were open. `[C8 L65]`
28. The new check on e1 was not available before. The weakness of the last move made it. `[C8 L65]`
29. The rook had to block on g1, and the rook capture on g1 was mate. `[C8 L65]`
30. So the value of a check can be the square it empties, not the square it attacks. `[C8 L65]`
31. The queen check on g2 led to mass trades and an endgame. That was not wanted. `[C8 L71]`
32. The queen capture on h2 was different. It removed a piece that stood in the way of the rooks. `[C8 L71]`
33. The rooks then had the second rank, and three pieces shared g1. The rook check on g1 forced a queen to take, and the rook took back with mate. `[C8 L71]`
34. When the king took on h2 instead, the king was locked, and the mate was still there. `[C8 L71]`
35. A piece in the way is a block, just like a pawn. Taking it frees the heavy pieces. `[C8 L71]`
36. Keep the lock while you open the line. `[C8 L71]`
37. There were no checks at all, so the captures came next. `[C8 L76]`
38. One capture was clearly best: the queen took on f6. It won a rook and it opened the diagonal to h8 for the bishop. `[C8 L76]`
39. The other captures were dropped. The bishop capture developed the opponent's piece, and the knight capture gave the queen a way out. `[C8 L76]`
40. After the queen capture the bishop took on f6 and mated. `[C8 L76]`
41. The defender could have played on and given more material. That was still lost for him. `[C8 L76]`
42. So a capture can win material and open a line at the same time. That is two reasons for one move. `[C8 L76]`
43. Two checks existed: bishop g8 and rook h8. `[C8 L81]`
44. The bishop check was dropped. It drove the king to h6 and blocked the rook. It was the opposite of a liberation. `[C8 L81]`
45. The rook check on h8 gave the queen access to g8. It was a liberation, and the reply was forced. `[C8 L81]`
46. The queen check on g8 then took the squares, and the queen capture on h8 was mate. `[C8 L81]`
47. So a check can be bad because it blocks your own piece. Name what each check frees or blocks. `[C8 L81]`
48. The forced reply made the line short. `[C8 L81]`
49. Only one check was available. It was still worth the time. `[C8 L83]`
50. The queen went to g6 and the pawn took it. The recapture freed two small squares: h4 for the rook and g5 for the knight. `[C8 L83]`
51. The rook check on h8 then forced the king to f7. `[C8 L83]`
52. The knight reached g5, and the mate came from the square the pawn had opened. `[C8 L83]`
53. A capture that frees a square near the king is a liberation. Small squares near the king decide mates. `[C8 L83]`
54. Count the squares a capture frees before you give the piece. `[C8 L83]`
55. Only one check existed, and it was the first move to calculate. `[C8 L123]`
56. If the king moved, the queen was taken at once. `[C8 L123]`
57. So a knight had to take. That knight had been standing in front of the bishop, and the capture freed the bishop's diagonal. `[C8 L123]`
58. The bishop check on d5 was then available, and it won the queen. The king could not go to e7. `[C8 L123]`
59. So the check did two jobs: it took a square from the king and it liberated the bishop. `[C8 L123]`
60. Look at the piece behind the piece that must take. `[C8 L123]`
61. The rook capture on g1 was the first check. The king had to take it. `[C8 L125]`
62. That did not make a square weak, because the squares around the king were already off the board. It did clear the rank instead. `[C8 L125]`
63. Two new checks appeared: the queen check on e3 and the rook check on c1. `[C8 L125]`
64. The queen check was dropped. The rook check on c1 was kept, because it also weakened e3. `[C8 L125]`
65. The queen check on f3 then won a piece, and the checks continued. `[C8 L125]`
66. So a capture can clear a line. That is a liberation, and it makes new checks possible. `[C8 L125]`
67. The check on f7 was the first move to test. `[C8 L130]`
68. If the bishop took on f7, the bishop left its square, and the rank was no longer blocked. That is a liberation. `[C8 L130]`
69. A new check appeared on a8, which did not exist before. `[C8 L130]`
70. If the king took on f7 instead, the rook check on f1 came with a shared square near the king, and the rook check on f8 mated. `[C8 L130]`
71. So the first move was the bishop stepping aside, and every reply had its own mate. `[C8 L130]`
72. A piece that leaves a line makes new checks. `[C8 L130]`
73. Four checks were on the list. The queen checks and the capture on f1 were dropped, because nothing followed and the pieces ran out. `[C8 L134]`
74. The knight check on f3 was the move. It left the opponent very few replies, so the line was cheap. `[C8 L134]`
75. The knight was taken, and that took the piece off the king's rank. The rook now looked along the first rank to h1. `[C8 L134]`
76. The queen check on h1 was then mate. `[C8 L134]`
77. If the king went to h1 instead, the knight took something else and the mate was the same. `[C8 L134]`
78. So a knight check can free a rook's rank and set up a queen mate. `[C8 L134]`
79. Three checks existed, and the rook check on g8 was dropped: it weakened f7, and nothing could reach it. `[C8 L147]`
80. The rook capture on h7 was kept. It opened the queen's diagonal and made a shared square on g7, which we already looked at with several pieces. `[C8 L147]`
81. If the king ignored it, the rook check on h8 mated. The king had to take. `[C8 L147]`
82. The queen check on g7 then forced the rook to take, and that freed our rook on the eighth rank. The rook check on f8 mated. `[C8 L147]`
83. So a check can force the liberation you need, not only win material. `[C8 L147]`
84. Name the line you need, then find the check that opens it. `[C8 L147]`
85. Five checks existed, and four were dropped: no spice, or the pieces ran out, or the defender had two good replies. `[C8 L150]`
86. The rook check on g2 was the move. It opened two lines at once: the rook looked at g1 without the bishop in the way, and it also reached d1. `[C8 L150]`
87. That is a double liberation. Two of our pieces gained a line from one move. `[C8 L150]`
88. If the king went to h1, the weakness of the last move was used, and the capture on f1 mated. `[C8 L150]`
89. If the bishop took on g2, the rook check on d1 forced a block, and the capture mated with either the queen or the rook. `[C8 L150]`
90. So count the lines a move opens for several pieces, not only one. `[C8 L150]`
91. The rook capture on b2 was a check, and it freed the square b6 for the other rook. That is liberation spice. `[C8 L162]`
92. The rook was attacked, so the only follow-up was the rook move to b6. That is a major threat: the rook takes on b2 with check. `[C8 L162]`
93. If the knight moved, the rook took on b2 with check and won the queen, so the position was winning. `[C8 L162]`
94. If the enemy took on b6, the queen check on b6 made a killer square, and the bishop check on a4 brought more pieces in. `[C8 L162]`
95. So there was more than one win, and the checks were the right priority. `[C8 L162]`
96. The bishop capture on b2 was also strong, so the capture move was a good second choice. `[C8 L162]`
97. The bishop check on g5 was tried first. It had no follow-up and the enemy queen could take the bishop, so it was dropped. `[C8 L189]`
98. That check did show a weak square: e7. White wanted a piece that could reach it. `[C8 L189]`
99. Then the rook took the bishop on d6 with check. This freed the rook on a7, so the seventh rank and e7 were open to it. `[C8 L189]`
100. That is liberation: one piece moves, and a second piece gets a new line. `[C8 L189]`
101. So the same check wins a piece when the king moves, and it mates when the king runs to the corner. `[C8 L189]`
102. A slower plan also won: the bishop move to c5, with a threat on g6. `[C8 L189]`
103. Two checks were on the board: the rook check on h8 and the queen capture on g6. The second one looked crazy at first. `[C8 L204]`
104. The rook check on h8 was dropped. The king took the rook, and the follow-up gave nothing: the enemy bishop covered h3. White was only a piece down. `[C8 L204]`
105. The queen capture on g6 was the move. The king could not take the queen, and both answers lost. `[C8 L204]`
106. The enemy pawn took the queen on g6. That pawn has moved, so the white pawn on f6 could go to f7 with check. `[C8 L204]`
107. That move was also liberation: the pawn left the diagonal, so the bishop on e5 looked at h8. The square h8 became a killer square for the rook. `[C8 L204]`
108. Black had one reply, the queen took the pawn on f7, and the rook came to h8 for mate. `[C8 L204]`
109. There were no checks and no good captures apart from the rook capture on g7, which gave no spice. So the major threats were listed. `[C8 L229]`
110. The queen check on h6 was a threat of mate in one. But it had a flaw: the enemy had a liberating move, the pawn move to f5. `[C8 L229]`
111. The pawn move to f5 opened the enemy's lines and helped the defence. That is a liberating move, and it must be counted as a resource. `[C8 L229]`
112. So a better first move was the bishop move to f6. It made the same threat of mate in one, and it also fixed the f-pawn, so the liberating move was gone. `[C8 L229]`
113. Then the enemy rook had to defend g7 with the rook move to g8. The queen check on h6 followed, and the mate was there. `[C8 L229]`
114. So the order of the moves mattered: shut down the liberating move first, then threaten the mate. `[C8 L229]`
115. One check was on the board: the bishop check on g7 by the bishop on h6. `[C8 L252]`
116. The bishop check on g7 nearly worked. The king took the bishop, the rook took on f5, and no clear follow up was there. `[C8 L252]`
117. The bishop capture on e8 was dropped, because no follow up was there either. `[C8 L252]`
118. The rook capture on f5 was kept. It gave a rook and the pawn on g6 had to take, so the g-file opened. `[C8 L252]`
119. With the file open, the bishop check on g7 worked. If the bishop took, h4 became weak: queen check on h4, block on h6, and mate on h6. `[C8 L252]`
120. If the king went to h7 instead, the square g6 was free and the queen mate on g6 came at once. `[C8 L252]`
121. Knight takes f7 check liberated the queen, giving access to h6, and created a killer common square on h6. `[C8 L265]`
122. Queen takes f7 was another candidate with liberation potential, but it was less clear. `[C8 L265]`
123. After knight takes f7, the queen checked on h6, the pawn advanced to f7, and the bishop joined in. `[C8 L265]`
124. Black could delay with rook g7, but the position was crushing. `[C8 L265]`
125. The pawn covered g8, so even a rook mate worked. `[C8 L265]`
126. The liberation of the pawn and the bishop along the diagonal was the key. `[C8 L265]`
127. A threat on your queen is a reason to calculate, not a reason to retreat. List your own forcing moves before you defend. `[C8 L268]`
128. A capture can liberate a piece. Rxb2 opens the b-file and the rook on b1 becomes active. `[C8 L268]`
129. A check can liberate a piece too. Qa2+ forces the rook to take on a2, and Rb1 mates. `[C8 L268]`
130. The opponent's best defence may avoid the mate but still leave a winning position. Qf8+ or Qc8+ avoids mate, yet Qc4 gives Qf1 check and keeps the advantage. `[C8 L268]`
131. Take the opponent's checks seriously. A check that gains nothing still belongs on your list, because it may change the picture. `[C8 L268]`
132. Even when you are material up, calculate. The queen is attacked, but the attack on the king is stronger. `[C8 L268]`
133. Not every check is worth a line. Rule out the checks that create no exploitable weakness. `[C8 L270]`
134. A check that drags the king away can liberate a diagonal. Rh1+ forces Kxh1, and the h-file opens. `[C8 L270]`
135. The forced reply can be the move that liberates your piece. Rook takes h4 forces gxh4, and the diagonal opens for the bishop. `[C8 L270]`
136. The last check is the mate. Bf4 mates on the diagonal that the pawn move opened. `[C8 L270]`
137. A drag fails when the defender can stay and still cover the square. Test both replies. `[C8 L270]`
138. Count the opponent's best defence. The king may have one square that keeps the mate off. `[C8 L270]`
139. When the king is caged, a check that liberates a piece is stronger than a check that only attacks. `[C8 L278]`
140. Nd2+ checks the king and liberates the rook on e1. `[C8 L278]`
141. The rook on e1 was blocked; after Nd2+ it takes on e1 with mate. `[C8 L278]`
142. Qxe1+ is also mate, so the defender cannot choose. `[C8 L278]`
143. The weakness of the last move crept in: e1 was left undefended. `[C8 L278]`
144. Covering the escape square (e2) is part of the mate. `[C8 L278]`
145. Priming: imagine the knight gone; the bishop would pin the piece on h6. `[C8 L280]`
146. A knight move can liberate a bishop across a whole diagonal. `[C8 L280]`
147. Nf7+ fails because the rook takes; the pin is not enough. `[C8 L280]`
148. Nxg6+ is the move that actually liberates the h-file. `[C8 L280]`
149. After hxg6, Qh6+ forces Bh7. `[C8 L280]`
150. Qxg7# mates because the bishop on g7 is pinned. `[C8 L280]`
151. Ng3+ liberates access down the h-file to h1. `[C8 L299]`
152. The knight is pinned, so taking it loses the queen. `[C8 L299]`
153. Qh3+ is prioritized because it is near the king and cuts escape squares. `[C8 L299]`
154. After Qxg3+, Kh1, Rh4+ Nxh4 Qxe3 wins material. `[C8 L299]`
155. A check that liberates a file is stronger than a check that only attacks. `[C8 L299]`
156. The opponent's queen is unprotected; hitting it is a major threat. `[C8 L299]`
157. Qxf7+ liberates the e-file. `[C8 L307]`
158. Rxf7+ Kh8 Ng6+ is crushing. `[C8 L307]`
159. After Kh8, Ng6+ wins. `[C8 L307]`
160. A check that liberates a file is very strong. `[C8 L307, C8 L317, C8 L327, C8 L328, C8 L335, C8 L345]`
161. The king is in a cage; the checks are forced. `[C8 L307, C8 L317, C8 L321, C8 L327, C8 L328, C8 L335, C8 L345, C8 L410, C8 L423]`
162. The opponent resigned. `[C8 L307, C8 L317, C8 L321, C8 L327, C8 L328, C8 L343, C8 L354, C8 L391, C8 L407, C8 L410, C8 L423]`
163. Qxh2+ liberates access along the h-file. `[C8 L313]`
164. A candidate killer common square (h4) is visible (bishop + queen). `[C8 L313]`
165. After Kxh2 Rh6+ Kg3 Bh4+ Kh3 Bxf2++ mates. `[C8 L313]`
166. Bishop f2 mate is the final blow (double check). `[C8 L313]`
167. The pawns control the escape square g2. `[C8 L313]`
168. Liberation and killer common squares work together. `[C8 L313]`
169. Qxg7+ Rxg7 Rf8+ Rg8 Rfxg8+ mates. `[C8 L317]`
170. Qxg7+ liberates the f-file (access to f8). `[C8 L317]`
171. Rf8+ is the follow-up. `[C8 L317]`
172. Qb8+ Rc8 Qd6+ Bxd6 Rd7# mates. `[C8 L321]`
173. Qb8+ liberates the diagonal (rook access to d7). `[C8 L321]`
174. A check that liberates a piece is very strong. `[C8 L321]`
175. Rd7# is the final blow. `[C8 L321]`
176. Rg8+ Nxg8 (or Kxg8 2.Qxe8#) Qg7# mates. `[C8 L327]`
177. Rg8+ liberates the g-file. `[C8 L327]`
178. Kxg8 loses to Qxe8#. `[C8 L327]`
179. Qxh7+ Kxh7 Rh2# mates. `[C8 L328]`
180. Qxh7+ liberates the h-file. `[C8 L328]`
181. Rh2# is the final blow. `[C8 L328]`
182. Ng3+ hxg3 Rh5+ mates (black to play). `[C8 L335]`
183. Ng3+ liberates the h file. `[C8 L335]`
184. Rh5+ is the final blow. `[C8 L335]`
185. White has no good move (1.---). `[C8 L335]`
186. g3 is a quiet move (liberates the bishop). `[C8 L343]`
187. g3 threatens a mate in one. `[C8 L343]`
188. A quiet move can be stronger than a check. `[C8 L343]`
189. The king is in a cage; the threat is forced. `[C8 L343, C8 L353, C8 L354, C8 L391, C8 L407]`
190. A liberation can be silent. `[C8 L343]`
191. Kf2+ Qxb3 Ng5+ hxg5 Qh8# mates (black to play). `[C8 L345]`
192. Kf2+ liberates the h file. `[C8 L345]`
193. Ng5+ is the follow up. `[C8 L345]`
194. White has no good move (1...). `[C8 L345, C8 L353]`
195. f4 Bxf4 Nxf4 Qxf4 Qxf4 exf4 Bf8 (white to move, no good move). `[C8 L353]`
196. f4 liberates the f8 square. `[C8 L353]`
197. Bxf4 is the follow up. `[C8 L353]`
198. A pawn move can be stronger than a check. `[C8 L353]`
199. Rf1 Nc7 (e3 Rxf6 Qa1+ Rf1+ Qf6 Qxf6+ Ke8 Qf8+) Rxf6 Qc1+ Rf1+ Qg5 Qxg5+ Ke8 Qe7+ wins. `[C8 L354]`
200. Rf1 is a major threat. `[C8 L354]`
201. Qe7+ is the final blow. `[C8 L354]`
202. A major threat can be stronger than a check. `[C8 L354, C8 L391, C8 L407]`
203. Nf5 (1...exf5 or Nxd7 Qh2+) wins. `[C8 L391]`
204. Nf5 is a major threat (mate in two). `[C8 L391]`
205. Qh2+ is the follow up. `[C8 L391]`
206. Rf2 Rg2 Rf1+ Rg1 Qe4++ mates (black to play). `[C8 L407]`
207. Rf2 is a major threat (not a check). `[C8 L407]`
208. Qe4++ is the final blow. `[C8 L407]`
209. Qg7+ Kxg7 Rfxf7+ Kh8 Rh7+ Kg8 Rbg7++ mates. `[C8 L410]`
210. Qg7+ is a check that creates a weakness. `[C8 L410]`
211. Rbg7++ is the final blow. `[C8 L410]`
212. A check that creates a weakness is very strong. `[C8 L410, C8 L423]`
213. Rd7+ Bxd7 Qe7+ Kg8 Qf7+ Kh8 Qxh7 mates. `[C8 L423]`
214. Rd7+ is a check that creates a weakness. `[C8 L423]`
215. Qxh7 is the final blow. `[C8 L423]`

## Process: how to apply it

1. Name the piece or the line that is blocked. `[C8 L18]`
2. Name the pawn or the piece that blocks it. `[C8 L18]`
3. Look for a forcing move that removes or moves the blocker. `[C8 L18]`
4. Check what the freed piece can do in one move. `[C8 L18]`
5. Calculate to a quiet position. `[C8 L18]`
6. If nothing can be freed, improve another piece. `[C8 L18]`
7. List the checks, the captures and the major threats. `[C8 L49]`
8. Then list the liberating moves. `[C8 L49]`
9. Then list the moves that lock the king. `[C8 L49]`
10. For each one, name the piece or the line it frees. `[C8 L49]`
11. Calculate the forcing move that the freed piece makes possible. `[C8 L49]`
12. Compare the result with the best move from the first three lists. `[C8 L49]`
13. List the checks. `[C8 L60, C8 L81]`
14. For each one, ask if it also frees a line or a piece. `[C8 L60]`
15. Put the checks that tick two boxes at the top. `[C8 L60]`
16. Play the check and the reply. `[C8 L60]`
17. Use the opened file with the next check. `[C8 L60]`
18. Mate. `[C8 L60, C8 L130, C8 L150]`
19. Play the check and name the pieces that must answer it. `[C8 L65]`
20. Name the squares those pieces were guarding. `[C8 L65]`
21. List the checks on the squares that are now free. `[C8 L65]`
22. Play the one with a forced reply. `[C8 L65]`
23. Mate on the shared square. `[C8 L65]`
24. Do all of this in your head, then check it on the board. `[C8 L65]`
25. Find the piece that blocks your rooks. `[C8 L71]`
26. Take it with check if you can. `[C8 L71]`
27. Name the rank or file that is now open. `[C8 L71]`
28. Count the pieces on the shared square. `[C8 L71]`
29. Mate on the second rank or the file. `[C8 L71]`
30. Check the other reply too. `[C8 L71, C8 L130]`
31. Confirm there are no checks. `[C8 L76]`
32. List the captures. `[C8 L76]`
33. Ask what each capture frees. `[C8 L76]`
34. Put the capture that wins and frees at the top. `[C8 L76]`
35. Calculate the reply. `[C8 L76]`
36. Take the mate or the material. `[C8 L76]`
37. For each one, name the square it blocks. `[C8 L81]`
38. Drop the checks that block your own pieces. `[C8 L81]`
39. Keep the check that frees them. `[C8 L81]`
40. Play the forced reply. `[C8 L81, C8 L147]`
41. Mate on the freed square. `[C8 L81]`
42. List the checks. One is enough to start. `[C8 L83]`
43. Play the offer and the forced recapture. `[C8 L83]`
44. Name the squares the recapture opened. `[C8 L83]`
45. Find the checks that use those squares. `[C8 L83]`
46. Keep the king locked at every move. `[C8 L83]`
47. Mate on the last freed square. `[C8 L83]`
48. Play the check and the forced replies. `[C8 L123]`
49. Find the piece that must take. `[C8 L123]`
50. Look at the piece it was blocking. `[C8 L123]`
51. Play the check that the freed piece now gives. `[C8 L123]`
52. Take the queen. `[C8 L123]`
53. Count the material. `[C8 L123]`
54. Play the capture and the forced recapture. `[C8 L125]`
55. Name the rank or file that is now clear. `[C8 L125]`
56. List the checks that appear. `[C8 L125]`
57. Keep the one that also weakens a square. `[C8 L125]`
58. Win the material. `[C8 L125]`
59. Check that your own king is safe. `[C8 L125]`
60. Play the check and list the replies. `[C8 L130]`
61. For each reply, name the line that opens. `[C8 L130]`
62. Find the checks on that line. `[C8 L130]`
63. Keep the cage. `[C8 L130]`
64. List the checks and drop the ones with no follow-up. `[C8 L134]`
65. Keep the check that leaves the fewest replies. `[C8 L134]`
66. Name the rank the knight is standing on. `[C8 L134]`
67. Play the forced reply and look at the rank. `[C8 L134]`
68. Mate with the queen on the end of the rank. `[C8 L134]`
69. Check the second reply too. `[C8 L134]`
70. List the checks and drop the ones with nothing to reach. `[C8 L147]`
71. Find the line or square you need. `[C8 L147]`
72. Play the check that forces the defender to open it. `[C8 L147]`
73. Mate on the opened line. `[C8 L147]`
74. Check the other captures too. `[C8 L147]`
75. List the checks and drop the ones with two good replies. `[C8 L150]`
76. Find the check that opens a line for more than one piece. `[C8 L150]`
77. Play it and list the replies. `[C8 L150]`
78. For each reply, use the freed line. `[C8 L150]`
79. Check both replies. `[C8 L150]`
80. Take the check that frees a square for another piece. `[C8 L162]`
81. Find the follow-up that the attack on your rook forces. `[C8 L162]`
82. Count the material if the enemy takes your piece. `[C8 L162]`
83. Add the pieces that can join near the king. `[C8 L162]`
84. Use the killer square the checks make. `[C8 L162]`
85. Keep the checks running while you win. `[C8 L162]`
86. Check the first checks and drop the ones the enemy can take. `[C8 L189]`
87. Note the weak square your check asked for. `[C8 L189]`
88. Find the move that frees the piece that can reach it. `[C8 L189]`
89. Play the forced check that opens the line. `[C8 L189]`
90. Follow the freed piece to the weak square. `[C8 L189]`
91. Finish with mate or with the material. `[C8 L189]`
92. List the checks, even the ones that look absurd. `[C8 L204]`
93. Drop the checks the enemy answers with a winning capture. `[C8 L204]`
94. Find the check that forces one of the enemy pawns to move. `[C8 L204]`
95. See which line the enemy pawn opens by leaving its square. `[C8 L204]`
96. Push your own pawn with check on the empty square. `[C8 L204]`
97. Mate on the square your bishop now scans. `[C8 L204]`
98. List the threats, not only the checks. `[C8 L229]`
99. For each threat, list the enemy's best answer, including liberating moves. `[C8 L229]`
100. If the answer frees the enemy's pieces, look for a move that stops it. `[C8 L229]`
101. Play the move that makes the same threat and stops the resource. `[C8 L229]`
102. Follow the forced defence. `[C8 L229]`
103. Mate on the square the defence leaves. `[C8 L229]`
104. Check the checks, and note the line each one opens. `[C8 L252]`
105. Test the capture that pulls a pawn away. `[C8 L252]`
106. Use the new open file with a check. `[C8 L252]`
107. Follow the forced block. `[C8 L252]`
108. Mate on the square the block fills. `[C8 L252]`
109. Find the pawn with liberation potential. `[C8 L265]`
110. Test the check that frees it. `[C8 L265]`
111. Follow the forced reply. `[C8 L265]`
112. Add the second piece to the mating net. `[C8 L265]`
113. Mate on the square the pawn covers. `[C8 L265]`
114. Name the threat: the opponent attacks your queen. `[C8 L268]`
115. List your checks, then your captures, then your mate threats. `[C8 L268]`
116. Find the capture that liberates a line or a piece. `[C8 L268]`
117. Find the check that forces the defender to move and liberates the next piece. `[C8 L268]`
118. Play the line to its end and judge the final position. `[C8 L268]`
119. If the opponent avoids the mate, keep calculating; the winning position may remain. `[C8 L268]`
120. List every check: queen takes f1, bishop e3, rook h1. `[C8 L270]`
121. Rule out the checks that create no exploitable weakness. `[C8 L270]`
122. Play the check that drags the defender away. `[C8 L270]`
123. Name the weakness the drag creates: the opened diagonal. `[C8 L270]`
124. Find the capture that forces the pawn to move and opens the diagonal. `[C8 L270]`
125. Mate on the square the defender cannot guard. `[C8 L270]`
126. Note the king is caged; list all checks. `[C8 L278]`
127. Reject checks that allow simplification (Qf2+). `[C8 L278]`
128. Find the check that liberates a piece (Nd2+). `[C8 L278]`
129. Follow the forced recapture (Rxd2). `[C8 L278]`
130. Deliver the mate on the liberated square (Qxe1+ or Rxe1+). `[C8 L278]`
131. Check the escape square is covered (e2). `[C8 L278]`
132. Imagine the knight (on e5) removed; note the pin on h6. `[C8 L280]`
133. List checks; test Nf7+ first. `[C8 L280]`
134. Reject Nf7+ (Rxf7) and find Nxg6+. `[C8 L280]`
135. Play Nxg6+ hxg6, then Qh6+. `[C8 L280]`
136. Follow Bh7. `[C8 L280]`
137. Play Qxg7#. `[C8 L280]`
138. List checks; rule out those without follow-up. `[C8 L299]`
139. Find the liberation (Ng3+). `[C8 L299]`
140. Play Ng3+ hxg3 Qh3+ Kg1 Qxg3+ Kh1 Rh4+ Nxh4 Qxe3. `[C8 L299]`
141. Judge the final position: queen vs rook and knight. `[C8 L299]`
142. Prefer the check that liberates the file. `[C8 L299, C8 L307, C8 L317, C8 L327, C8 L328, C8 L335, C8 L345]`
143. Verify the opponent's queen is hit. `[C8 L299]`
144. List checks; note Qxf7+ liberates the e-file. `[C8 L307]`
145. Play Qxf7+ Rxf7 Rxf7+ Kh8 Ng6+. `[C8 L307]`
146. Judge the final position. `[C8 L307]`
147. Check every reply is forced. `[C8 L307, C8 L317, C8 L321, C8 L327, C8 L328, C8 L335, C8 L345, C8 L410, C8 L423]`
148. Verify the win. `[C8 L307]`
149. List checks; note Qxh2+ liberates the h-file. `[C8 L313]`
150. Note the candidate killer square h4 (bishop + queen). `[C8 L313]`
151. Play Qxh2+ Kxh2 Rh6+ Kg3 Bh4+ Kh3 Bxf2++. `[C8 L313]`
152. Judge the final position: mate. `[C8 L313, C8 L317, C8 L321, C8 L327, C8 L328, C8 L335, C8 L345, C8 L410, C8 L423]`
153. Prefer the check that liberates and creates the killer square. `[C8 L313]`
154. Verify the mate. `[C8 L313, C8 L317, C8 L321, C8 L327, C8 L328, C8 L335, C8 L345, C8 L407, C8 L410, C8 L423]`
155. List checks; note Qxg7+ liberates the f-file. `[C8 L317]`
156. Play Qxg7+ Rxg7 Rf8+ Rg8 Rfxg8+. `[C8 L317]`
157. List checks; note Qb8+ liberates the diagonal. `[C8 L321]`
158. Play Qb8+ Rc8 Qd6+ Bxd6 Rd7#. `[C8 L321]`
159. Prefer the check that liberates the rook. `[C8 L321]`
160. List checks; note Rg8+ liberates the g-file. `[C8 L327]`
161. Play Rg8+ Nxg8 Qg7# (or Kxg8 Qxe8#). `[C8 L327]`
162. List checks; note Qxh7+ liberates the h-file. `[C8 L328]`
163. Play Qxh7+ Kxh7 Rh2#. `[C8 L328]`
164. List checks; note Ng3+ liberates the h file. `[C8 L335]`
165. Play Ng3+ hxg3 Rh5+. `[C8 L335]`
166. List checks; none are convincing. `[C8 L343, C8 L353, C8 L354, C8 L391, C8 L407]`
167. List captures; none are convincing. `[C8 L343, C8 L353, C8 L354, C8 L391, C8 L407]`
168. List major threats; note g3 liberates the bishop. `[C8 L343]`
169. Play g3. `[C8 L343]`
170. Follow the threat. `[C8 L343]`
171. Verify the gain. `[C8 L343, C8 L353, C8 L354, C8 L391]`
172. List checks; note Kf2+ liberates the h file. `[C8 L345]`
173. Play Kf2+ Qxb3 Ng5+ hxg5 Qh8#. `[C8 L345]`
174. List major threats; note f4 liberates f8. `[C8 L353]`
175. Play f4. `[C8 L353]`
176. Follow Bxf4 Nxf4 Qxf4 Qxf4 exf4 Bf8. `[C8 L353]`
177. List major threats; note Rf1 attacks the knight. `[C8 L354]`
178. Play Rf1. `[C8 L354]`
179. Follow Nc7 Rxf6 Qc1+ Rf1+ Qg5 Qxg5+ Ke8 Qe7+. `[C8 L354]`
180. List major threats; note Nf5 threatens mate in two. `[C8 L391]`
181. Play Nf5. `[C8 L391]`
182. Follow 1...exf5 or Nxd7 Qh2+. `[C8 L391]`
183. List major threats; note Rf2 creates liberation spice. `[C8 L407]`
184. Play Rf2. `[C8 L407]`
185. Follow Rg2 Rf1+ Rg1 Qe4++. `[C8 L407]`
186. List checks; note Qg7+ creates a weakness. `[C8 L410]`
187. Play Qg7+ Kxg7 Rfxf7+ Kh8 Rh7+ Kg8 Rbg7++. `[C8 L410]`
188. Prefer the check that creates the weakness. `[C8 L410, C8 L423]`
189. List checks; note Rd7+ creates a weakness. `[C8 L423]`
190. Play Rd7+ Bxd7 Qe7+ Kg8 Qf7+ Kh8 Qxh7. `[C8 L423]`

## Tips

1. A pawn taken in front of the king opens the file behind it. `[C8 L18]`
2. A piece that steps aside frees its square. `[C8 L18]`
3. A blockaded pawn is a promise, not a threat. `[C8 L18]`
4. Ask what the move frees, not what it takes. `[C8 L18]`
5. A pawn move that opens a rank is a candidate move. `[C8 L49]`
6. A quiet freeing move can beat a check. `[C8 L49]`
7. Two letters are easy to remember: liberation and lock. `[C8 L49]`
8. Ask what the move frees before you play it. `[C8 L49]`
9. A check plus a liberation is two reasons for one move. `[C8 L60]`
10. A pawn in front of the king is a shield. `[C8 L60]`
11. Pawn moves open files, and files carry rooks. `[C8 L60]`
12. Order the list by the number of reasons. `[C8 L60]`
13. A defender that must answer a check leaves its post. `[C8 L65]`
14. Name the squares the defender was guarding. `[C8 L65]`
15. The new check is the point of the sacrifice. `[C8 L65]`
16. Look at the king's own moves too: they open squares. `[C8 L65]`
17. A piece can block a file as well as a pawn. `[C8 L71]`
18. Three pieces on one square is a mating signal. `[C8 L71]`
19. A queen that must take can be a queen that loses. `[C8 L71]`
20. Keep the king locked while you open the line. `[C8 L71]`
21. A capture can win material and open a line. `[C8 L76]`
22. Do not develop the opponent's piece. `[C8 L76]`
23. Count the reasons for each capture. `[C8 L76]`
24. A quiet defender can still be lost. `[C8 L76]`
25. A check that blocks your rook is a bad check. `[C8 L81]`
26. Name what each check frees. `[C8 L81]`
27. A forced reply is cheap to calculate. `[C8 L81, C8 L147]`
28. The king's square is not the only test. `[C8 L81]`
29. One check is easy to calculate. `[C8 L83]`
30. A recapture opens squares near the king. `[C8 L83]`
31. Small squares decide mates: h4, g5, g6. `[C8 L83]`
32. The lock is kept while the file is opened. `[C8 L83]`
33. The piece that takes leaves its square. `[C8 L123]`
34. A knight in front of a bishop hides the diagonal. `[C8 L123]`
35. A freed bishop checks on its own diagonal. `[C8 L123]`
36. Count the king's squares before the check. `[C8 L123]`
37. A capture can clear a rank. `[C8 L125]`
38. New checks appear when a piece leaves a line. `[C8 L125]`
39. Keep the check that weakens a square too. `[C8 L125]`
40. A defensive piece on f8 can stop a back-rank mate. `[C8 L125]`
41. A bishop that leaves a rank opens it. `[C8 L130]`
42. New checks appear after a piece steps aside. `[C8 L130]`
43. A shared square near the king is a signal. `[C8 L130]`
44. Check both replies. `[C8 L130]`
45. A knight on the king's rank blocks a rook. `[C8 L134]`
46. Fewer replies means a cheaper line. `[C8 L134]`
47. The corner square is the mate. `[C8 L134]`
48. A rook behind the queen supports her. `[C8 L134]`
49. A weakness you cannot reach is not a weakness. `[C8 L147]`
50. A check can force the defender to open a line. `[C8 L147]`
51. The shared square is g7 here. `[C8 L147]`
52. One move can open two lines. `[C8 L150]`
53. The rook gains a rank and a file here. `[C8 L150]`
54. Two mates from one move: take either. `[C8 L150]`
55. Drop the checks with two good replies. `[C8 L150]`
56. A piece can free a square for another piece. `[C8 L162]`
57. An attacked rook still makes a threat. `[C8 L162]`
58. One win is good, two are better. `[C8 L162]`
59. Add a piece to the attack if it comes with check. `[C8 L162]`
60. A check that loses a piece still shows you the weak square. `[C8 L189]`
61. Liberation opens a line for a piece behind the moving piece. `[C8 L189]`
62. Take the piece that blocks your own line. `[C8 L189]`
63. The seventh rank is strong when the king is there. `[C8 L189]`
64. A queen capture next to the king is a forcing move. `[C8 L204]`
65. A pawn that moves can open a diagonal for a bishop. `[C8 L204]`
66. The square your bishop scans is your rook's target. `[C8 L204]`
67. One enemy reply means a short line. `[C8 L204]`
68. A liberating pawn move is a defensive resource. `[C8 L229]`
69. The same threat can be made in a better order. `[C8 L229]`
70. Shut the resource down before you threaten. `[C8 L229]`
71. Fischer often locked the f-pawn for exactly this reason. `[C8 L229]`
72. A capture can open a file for the piece behind it. `[C8 L252]`
73. A check that nearly works is a sign: find what it needs. `[C8 L252]`
74. A block next to the king is a target. `[C8 L252]`
75. The enemy king on the edge has two answers, and both lose. `[C8 L252]`
76. A blocked pawn with a bishop behind it is a criminal. `[C8 L265]`
77. A check that frees a pawn and a piece has two spices. `[C8 L265]`
78. A pawn that advances can cover the escape square. `[C8 L265]`
79. Delay does not save a lost position. `[C8 L265]`
80. A threat on your queen is the start of calculation, not the end. `[C8 L268]`
81. A capture that opens a file is a liberation. `[C8 L268]`
82. A check that forces a recapture can liberate the piece that recaptures. `[C8 L268]`
83. Take the opponent's checks seriously, even when you are ahead. `[C8 L268]`
84. A check that gains nothing still belongs on your list. `[C8 L270]`
85. A drag that forces a pawn move can liberate a diagonal. `[C8 L270]`
86. The forced reply is often the move that opens the line. `[C8 L270]`
87. Rule out checks quickly, but test the one that drags. `[C8 L270]`
88. A caged king makes every check stronger. `[C8 L278]`
89. Nd2+ is a liberation, not just a check. `[C8 L278]`
90. The defender has no choice: both mates work. `[C8 L278]`
91. e1 was the square the last move left weak. `[C8 L278]`
92. Priming with a fictional removal is not calculation; it is leverage. `[C8 L280]`
93. A pinned piece is only weak if you can attack it. `[C8 L280]`
94. Nf7+ looked right but Rxf7 stopped it. `[C8 L280]`
95. The h-file was the real target, not h6. `[C8 L280]`
96. Ng3+ works because it liberates the h-file. `[C8 L299, C8 L335]`
97. The knight is pinned; taking it loses the queen. `[C8 L299]`
98. Qh3+ is prioritized (near the king, cuts escapes). `[C8 L299]`
99. Rh4+ exploits the liberated file. `[C8 L299]`
100. Qxf7+ works because it liberates the e-file. `[C8 L307]`
101. Rxf7+ is the follow-up. `[C8 L307]`
102. Ng6+ is the winning blow. `[C8 L307]`
103. The king has no escape. `[C8 L307, C8 L321, C8 L327, C8 L328, C8 L335, C8 L343, C8 L345, C8 L353, C8 L354, C8 L391, C8 L407, C8 L410, C8 L423]`
104. Qxh2+ works because it liberates the h-file. `[C8 L313]`
105. h4 is the candidate killer common square. `[C8 L313]`
106. Bxf2++ is a double check (mate). `[C8 L313]`
107. The pawns control g2. `[C8 L313]`
108. Qxg7+ works because it liberates the f-file. `[C8 L317]`
109. Rxg7 is forced. `[C8 L317]`
110. Rf8+ drives the king. `[C8 L317]`
111. Rfxg8+ mates. `[C8 L317]`
112. Qb8+ works because it liberates the rook. `[C8 L321]`
113. Rc8 is forced. `[C8 L321]`
114. Qd6+ Bxd6 Rd7# mates. `[C8 L321]`
115. Rg8+ works because it liberates the g-file. `[C8 L327]`
116. Nxg8 is forced; Qg7# mates. `[C8 L327]`
117. Kxg8 loses to Qxe8#. `[C8 L327]`
118. Qxh7+ works because it liberates the h-file. `[C8 L328]`
119. Kxh7 is forced. `[C8 L328]`
120. Rh2# mates. `[C8 L328]`
121. hxg3 is forced. `[C8 L335]`
122. Rh5+ mates. `[C8 L335]`
123. g3 works because it liberates the bishop. `[C8 L343]`
124. g3 threatens mate in one. `[C8 L343]`
125. A quiet move can be stronger than a check. `[C8 L343]`
126. Kf2+ works because it liberates the h file. `[C8 L345]`
127. Qxb3 is forced; Ng5+ hxg5 Qh8# mates. `[C8 L345]`
128. A king can deliver a check. `[C8 L345]`
129. f4 works because it liberates f8. `[C8 L353]`
130. Bxf4 is forced; Nxf4 Qxf4 Qxf4 exf4 Bf8. `[C8 L353]`
131. A pawn can liberate a square. `[C8 L353]`
132. Rf1 works because it is a major threat. `[C8 L354]`
133. Nc7 is forced; Rxf6 Qc1+ Rf1+ Qg5 Qxg5+ Ke8 Qe7+ wins. `[C8 L354]`
134. A rook can set up a skewer. `[C8 L354]`
135. Nf5 works because it threatens mate in two. `[C8 L391]`
136. exf5 or Nxd7 are forced; Qh2+ wins. `[C8 L391]`
137. A knight can be a major threat. `[C8 L391]`
138. Rf2 works because it creates liberation spice. `[C8 L407]`
139. Rg2 is forced; Rf1+ Rg1 Qe4++ mates. `[C8 L407]`
140. A rook can create liberation spice. `[C8 L407]`
141. Qg7+ works because it creates a weakness. `[C8 L410]`
142. Kxg7 is forced; Rfxf7+ Kh8 Rh7+ Kg8 Rbg7++ mates. `[C8 L410]`
143. A queen can create a weakness. `[C8 L410]`
144. Rd7+ works because it creates a weakness. `[C8 L423]`
145. Bxd7 is forced; Qe7+ Kg8 Qf7+ Kh8 Qxh7 mates. `[C8 L423]`
146. A rook can create a weakness. `[C8 L423]`

## When to use it

1. Put the rook on the file in front of the pawn, not behind it, when the pawn cannot move at all. `[C2 L31]`
2. Reroute the piece that does nothing before you double anything; the reroute usually wins a tempo on the defence. `[C2 L31]`
3. Make the prophylactic king move before the opponent plays the freeing pawn break. `[C2 L31]`
4. Remember that a backward pawn can be given up on purpose to open a diagonal. `[C2 L31]`
5. Your rook has no open file: look for the pawn that blocks it. `[C8 L18]`
6. Your bishop is behind its own pawns: look for the pawn break. `[C8 L18]`
7. A piece stands on the square you need: look for the move that clears it. `[C8 L18]`
8. The enemy king has a pawn in front: look for the capture that removes it. `[C8 L18]`
9. Your rook or queen needs a file: look for the pawn. `[C8 L49]`
10. The opponent has checks: look for the quiet move that stops them. `[C8 L49]`
11. The king has squares: look for the lock. `[C8 L49]`
12. Your checks fail: try the liberating move. `[C8 L49]`
13. A long list of checks: keep the ones that open a line. `[C8 L60]`
14. A pawn blocks your rook: take it with check. `[C8 L60]`
15. Your checks fail: look at the file behind the pawn. `[C8 L60]`
16. Two reasons for one move: play it. `[C8 L60]`
17. A sacrifice pulls a defender: look at the squares it leaves. `[C8 L65]`
18. A check is not available: make it available. `[C8 L65]`
19. The defender must take: count its jobs. `[C8 L65]`
20. The king must move: look at the squares it leaves. `[C8 L65]`
21. Your rook has no rank: take the piece in the way. `[C8 L71]`
22. Three pieces share a square: mate. `[C8 L71]`
23. The queen must recapture: look at the square. `[C8 L71]`
24. The king takes: look at the lock. `[C8 L71]`
25. No checks: list the captures. `[C8 L76]`
26. A capture wins a piece and opens a diagonal: play it. `[C8 L76]`
27. A capture helps the opponent: drop it. `[C8 L76]`
28. No mate: take the material. `[C8 L76]`
29. Your rook is blocked: move the piece in front of it. `[C8 L81]`
30. A check blocks your own piece: drop it. `[C8 L81]`
31. The queen needs a square: free it. `[C8 L81]`
32. The reply is forced: calculate it. `[C8 L81]`
33. Only one check: calculate it first. `[C8 L83]`
34. A piece is taken on g6 or h5: look at the squares behind it. `[C8 L83]`
35. The king is short of squares: take one with a check. `[C8 L83]`
36. The mate needs a knight: look at g5. `[C8 L83]`
37. The king has an escape: force it back. `[C8 L123]`
38. A knight must take: look at the bishop. `[C8 L123]`
39. The queen is loose: check her. `[C8 L123]`
40. The diagonal opens: use it. `[C8 L123]`
41. The king must take: look at the rank it leaves. `[C8 L125]`
42. Two new checks appear: compare them. `[C8 L125]`
43. A piece is loose: take it with check. `[C8 L125]`
44. Your own back rank is open: keep a piece there. `[C8 L125]`
45. A check has two replies: calculate both. `[C8 L130]`
46. A piece steps aside: look at the rank. `[C8 L130]`
47. The king must take: look for the rook. `[C8 L130]`
48. The mate is one square away: take it. `[C8 L130]`
49. A knight can reach the king's rank: check there. `[C8 L134]`
50. The rook looks along the rank: use the queen. `[C8 L134]`
51. The king is in the corner: mate on h1. `[C8 L134]`
52. The checks run out: drop them. `[C8 L134]`
53. Your rook needs the eighth rank: force it open. `[C8 L147]`
54. The king must take: use the square. `[C8 L147]`
55. A square is shared by your pieces: mate there. `[C8 L147]`
56. A check defeats the weakened square. `[C8 L147]`
57. A check opens two lines: play it. `[C8 L150]`
58. The bishop blocks your rook: move it. `[C8 L150]`
59. The king has two replies: prepare two mates. `[C8 L150]`
60. Both mates work: take the shorter. `[C8 L150]`
61. The sacrifice frees a square: play it. `[C8 L162]`
62. Your rook is attacked: make a bigger threat. `[C8 L162]`
63. The enemy takes: count the material. `[C8 L162]`
64. A check brings a new piece in: look at it. `[C8 L162]`
65. Your queen can take the checking piece: try another check. `[C8 L189]`
66. A piece sits behind a piece on a file: free it. `[C8 L189]`
67. The king must move: follow with the freed rook. `[C8 L189]`
68. The mate is short: take it. `[C8 L189]`
69. A check looks crazy: test it, it costs one move. `[C8 L204]`
70. The enemy pawn must take: your own pawn can advance. `[C8 L204]`
71. Your bishop looks at h8: your rook belongs on h8. `[C8 L204]`
72. The enemy has one reply: mate is next. `[C8 L204]`
73. Your mate in one has a flaw: find the enemy's freeing move. `[C8 L229]`
74. One move threatens the mate and stops that move: play it. `[C8 L229]`
75. The defence is forced: mate next. `[C8 L229]`
76. Learn from the order of the moves. `[C8 L229]`
77. Your bishop check fails: look for the capture that opens a file. `[C8 L252]`
78. A pawn must take: the file behind it is free. `[C8 L252]`
79. The king has two answers: prepare a mate for each. `[C8 L252]`
80. A pawn is blocked by its own piece: look for the check that removes it. `[C8 L265]`
81. The queen and bishop scan the same square: free one of them. `[C8 L265]`
82. The opponent can delay: count whether the mate still arrives. `[C8 L265]`
83. Two mating pieces are better than one. `[C8 L265]`
84. Your queen is attacked and you have a rook on the same file: look for the capture that liberates it. `[C8 L268]`
85. The opponent's king is short of squares: list every check that drives it. `[C8 L268]`
86. You are material up and the opponent has play: keep the extra material and calculate. `[C8 L268]`
87. A mate looks one move away: check the defender's best move first. `[C8 L268]`
88. The king is on a square that blocks a diagonal: look for the check that moves it. `[C8 L270]`
89. A pawn guards the diagonal: find the capture that forces it to move. `[C8 L270]`
90. You have three checks and one of them drags: prioritize the drag. `[C8 L270]`
91. The opponent's king has one escape square: check the square it leaves. `[C8 L270]`
92. The opponent's king has few escape squares. `[C8 L278]`
93. One of your pieces is blocked and a check can free it. `[C8 L278]`
94. The opponent's last move left a square undefended. `[C8 L278]`
95. You have two mating moves, so the defence cannot choose. `[C8 L278]`
96. A knight sits in front of your bishop on a long diagonal. `[C8 L280]`
97. The opponent has a pinned piece you cannot yet hit. `[C8 L280]`
98. A check looks obvious but a recapture stops it. `[C8 L280]`
99. You need to liberate a file, not just a square. `[C8 L280]`
100. A knight is pinned and a file is blocked. `[C8 L299]`
101. A check can liberate the file. `[C8 L299]`
102. The opponent's queen is unprotected. `[C8 L299]`
103. You want to win material simply. `[C8 L299]`
104. A check can liberate a file (e-file). `[C8 L307]`
105. The opponent's king is in a cage. `[C8 L307, C8 L313, C8 L317, C8 L321, C8 L327, C8 L328, C8 L335, C8 L343, C8 L345, C8 L353, C8 L354, C8 L391, C8 L407, C8 L410, C8 L423]`
106. A rook is ready on the file. `[C8 L307, C8 L317, C8 L328, C8 L335]`
107. The checks are forced. `[C8 L307, C8 L317, C8 L321, C8 L327, C8 L328, C8 L345, C8 L410, C8 L423]`
108. A check can liberate a file (h-file). `[C8 L313, C8 L328]`
109. A candidate killer common square is visible (h4). `[C8 L313]`
110. A bishop is ready for the final square. `[C8 L313, C8 L343, C8 L353]`
111. A check can liberate a file (f-file). `[C8 L317]`
112. A check can liberate a piece (rook to d7). `[C8 L321]`
113. A killer square is visible (d7). `[C8 L321]`
114. A check can liberate a file (g-file). `[C8 L327]`
115. A queen is ready for the final square. `[C8 L327, C8 L345, C8 L354, C8 L391, C8 L407, C8 L423]`
116. A check can liberate a file (h file). `[C8 L335, C8 L345]`
117. The opponent has no good move. `[C8 L335]`
118. A quiet move can be stronger than a check. `[C8 L343]`
119. The threat is forced. `[C8 L343, C8 L353, C8 L354, C8 L391, C8 L407]`
120. A pawn move can be stronger than a check. `[C8 L353]`
121. A major threat can be stronger than a check. `[C8 L354, C8 L391, C8 L407]`
122. A check can create a weakness of the last move (g7). `[C8 L410]`
123. A rook is ready for the final square. `[C8 L410]`
124. A check can create a weakness of the last move (d7). `[C8 L423]`

## Limits, exceptions and contrary cases

1. The bind is worth nothing if the defender can sit still. In the Nunn game 23...f5 24.h3 Ba5 25.Kh2 Qf7 would have kept the game level, and it was the rook leaving a5 rather than the pawn on d6 that lost (L31 [→U127] p.12). In the Granda Zuniga game 20...h6 21.Nb5 Qc6 22.Nc3 would also have held for a while, so the d6 pawn needed help before it could be attacked (L31 [→U127] p.11). `[C2 L31]`
2. Liberation is not a goal by itself. A pawn break can open a file for the opponent too, and a piece that steps aside can leave a square undefended. The transcript warns that pawn moves are committal. Look for the move that frees only your pieces, and judge the position after the file opens. `[C8 L18]`
3. The two letters add candidates, and candidates cost time. A player who looks for a liberating move on every turn loses the thread of the plan, and many pawn moves weaken squares that can never be repaired. Use the letters when a piece is visibly blocked. `[C8 L49]`
4. A check that opens a file opens it for the defender too, and the piece that gives the check can be taken. The transcript's line is forced. A liberation without a follow-up is only a weaker pawn structure. `[C8 L60]`
5. A sacrifice that pulls a defender is only good when the new check is forced. The transcript's line is a forced mate. When the defender has a choice, the emptied squares may not be reachable in time. `[C8 L65]`
6. A sacrifice to open a rank can be met by a piece that blocks, and the mate may need one more move than you have. The transcript's line mates on both replies. One reply only is not enough. `[C8 L71]`
7. A capture that opens a line for you opens it for the defender too, and the material gain may be temporary. The transcript keeps the position as won, not mated. When the defender has a resource, count the material again. `[C8 L76]`
8. A check that blocks one piece can free another, and the king's square matters more than the block. The transcript's line is a forced mate. When nothing is gained, a check that blocks is only a lost tempo. `[C8 L81]`
9. A capture that frees two squares can also free the defender's pieces, and the offer may be refused. The transcript's line is forced. When the opponent can decline, the freed squares may stay closed. `[C8 L83]`
10. A freeing check can be met by a block, and the bishop may be pinned. The transcript's line wins the queen. When a block exists, the freed piece gains only a tempo. `[C8 L123]`
11. Clearing a rank can also open it for the defender, and your own back rank can become the weak one. The transcript's position had a defender on f8. Without it, the same plan can lose. `[C8 L125]`
12. A stepped-aside piece can step back, and the opened rank can be blocked. The transcript's line mates on both replies. When one reply holds, the first check is only a check. `[C8 L130]`
13. A knight that lands on f3 can be taken by a pawn, and the rank may still be blocked by another piece. The transcript's line mates on both replies. When the rank stays closed, the check is a lost knight. `[C8 L134]`
14. A forcing check can be refused by a sacrifice, and the opened line can be blocked again. The transcript's line mates at once. When the defender has a block, the forcing move gains only a tempo. `[C8 L147]`
15. A double liberation can also open lines for the defender, and the king may have a safe square. The transcript's line mates on both replies. When one reply holds, the check is a lost tempo. `[C8 L150]`
16. A sacrifice that frees a square can lose a whole rook when the follow-up fails, and the freed square may be covered. The transcript's line wins material on every reply. Count the replies. `[C8 L162]`
17. The enemy does not have to take. In the checked line the pawn on c7 can take the rook on d6, and then there is no mate. The win is real but slower, so count both replies. `[C8 L189]`
18. The mate needs the enemy pawn to take on g6. Here the king had no square, so the capture was forced. If the enemy had another answer, the queen would be lost for a pawn. `[C8 L204]`
19. No board image came with this lecture, so the position could not be checked and no example is taken from it. The method above is what the lecture teaches. `[C8 L229]`
20. The bank's record for puzzle id 735 holds a different board. The FEN of that id sits one record back, in the record of puzzle 730, and the line mates there. Example 1 uses that position; the report says the same. `[C8 L252]`
21. Liberation fails when the freed piece has no square. If the pawn cannot advance or the bishop has no diagonal, the check only spends a piece. In that case the quieter check is better. `[C8 L265]`
22. A liberation fails when the opponent can take the piece without losing the game. If the capture does not force a recapture, the piece stays blocked and the idea costs time. In that case the quiet defence or the direct capture is better. The second example below shows the same trap from the other side: a forcing idea was missed because the plain capture was on the board. `[C8 L268]`
23. A drag fails when the defender can stay and still cover the square. If the check does not force the defender to move, the weakness is not real. In that case the check only loses time. The second example below shows the same trap from the other side. `[C8 L270]`
24. A liberation only works if the freed piece really mates. If the defender can cover the square or give a check first, the piece stays blocked and the check only spends time. The second example shows a check that looked like a liberation but the freed piece was taken. `[C8 L278]`
25. A liberation only works if the freed line really reaches the king. If the opponent can block or move the pinned piece, the knight sacrifice only loses material. The second example shows a knight move that liberated a line but the opponent escaped. `[C8 L280]`
26. A liberation only works if the freed file really reaches the king. If the opponent can block or move the king, the check only spends time. The second example shows a liberation that looked winning but the opponent escaped. `[C8 L299]`
27. A check that liberates a file only works if the file really reaches the king. If the opponent can block or move the king, the check only spends time. The second example shows a liberation that looked winning but the opponent escaped. `[C8 L307, C8 L317, C8 L327, C8 L328, C8 L335, C8 L345]`
28. A liberation only works if the freed file really mates. If the opponent can block or move the king, the check only spends time. The second example shows a liberation that looked winning but the opponent escaped. `[C8 L313]`
29. A check that liberates a piece only works if the freed piece really mates. If the king can escape or block, the check only spends time. The second example shows a liberation that looked winning but the opponent escaped. `[C8 L321]`
30. A quiet move only works if the threat is real. If the opponent can block or move the king, the move only spends time. The second example shows a quiet move that looked winning but the opponent escaped. `[C8 L343]`
31. A pawn move only works if the threat is real. If the opponent can block or move the king, the move only spends time. The second example shows a pawn move that looked winning but the opponent escaped. `[C8 L353]`
32. A major threat only works if the opponent cannot defend. If the opponent can block or move the king, the threat only spends time. The second example shows a threat that looked winning but the opponent escaped. `[C8 L354, C8 L391, C8 L407]`
33. A check that creates a weakness only works if the weakness is exploitable. If the opponent can cover the square or give a check first, the check only spends time. The second example shows a check that looked like it created a weakness but the opponent escaped. `[C8 L410, C8 L423]`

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
  Position:  White: Kh3, Qc4, Bg2, pawn h4. Black: Ke3, Qe5, Rb3, Nf7, pawn
             f5. Black to move.
  Line:      1.Kf2+ 2.Qxb3 Ng5+ 3.hxg5 Qh8#.
  Idea:      Kf2+ liberated the h file. Qxb3 Ng5+ hxg5 Qh8# mated. The king
             was in a cage.
  Source:    Resource file, puzzle 1584, Variation of Dorfman-Zeschkowski. FEN
             and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L345]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 51 · the pawn moves to f4 `[C8 L353]`

```text
  Position:  White: Kh1, Qc4, Rs c5, d6, Bg3, Nc6, pawns e3, f2, g2, h4.
             Black: Kh8, Qf8, Rs a8, c8, Bg7, Nd5, pawns a6, b4, e6, f5, g6,
             h7. White to move.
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

