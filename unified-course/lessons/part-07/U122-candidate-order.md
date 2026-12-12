# U122 · The candidate order: checks, then captures, then threats

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U032](../part-04/U032-pin-defence.md) Defending against pins: the pinned piece defends nothing, illusory and self-pins, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U040](../part-04/U040-deflection.md) Deflection: force the defender off its duty, [U043](../part-04/U043-interference.md) Interference: put a piece in the way, [U047](../part-04/U047-counter-threat.md) The counter-threat: answer with a bigger threat, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U057](../part-04/U057-drawing-tactics.md) Saving lost games: stalemate tricks and perpetual check, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U061](../part-05/U061-mate-smothered.md) Smothered mate, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U121](U121-calc-when-eval.md) Evaluate at the right moment: quiet positions and the horizon

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *spice* → [U124](U124-spices.md); *weakness of the last move* → [U125](U125-last-move.md); *common square* → [U126](U126-common-squares.md); *liberation* → [U127](U127-liberation.md); *lock* → [U128](U128-lock-king.md); *downside* → [U129](U129-downsides.md); *bishop pair* → [U144](../part-08/U144-bishop-pair.md); *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *hole* → [U155](../part-08/U155-weakness-create.md); *simplification* → [U157](../part-08/U157-exchanges-purpose.md); *initiative* → [U160](../part-08/U160-initiative.md); *passed pawn* → [U168](../part-09/U168-passed-pawns.md); *pawn majority* → [U170](../part-09/U170-majorities.md).

**Merges 32 source lessons:** C5 L17 *The Three Golden Checks*; C5 L19 *Force Every Check*; C5 L29 *Only Two Checks, And One Wins*; C5 L50 *Threats Of Mate Come First*; C5 L65 *Checks Are The Heart Of Combinations*; C5 L66 *Every Check In A Row*; C5 L71 *Captures And The Recapture Weakness*; C6 L42 *In Chaos, The Mate Threat Comes First*; C8 L11 *Check Every Check First*; C8 L12 *Captures Come Second*; C8 L13 *Look For The Major Threats*; C8 L27 *Look Past The Opponent'S Line*; C8 L33 *Check The Free Capture First*; C8 L44 *Put Every Check On The List*; C8 L50 *When There Are No Checks, Look At The Captures*; C8 L58 *Test Every Check, Even The Outrageous One*; C8 L89 *Three Checks, One Real*; C8 L103 *Make A Threat Of Mate In One*; C8 L105 *Do Not Reject The Only Check*; C8 L133 *A Major Threat Looks Through To The Mate*; C8 L171 *Even The Outrageous Check*; C8 L177 *The Major Threat Of A Mate In One*; C8 L183 *The Major Threat Beats The Counterplay*; C8 L188 *A Threat Can Be The First Move*; C8 L205 *The Checks Show You The Truth*; C8 L221 *Check The Checks Before The Captures*; C8 L262 *The Knight That Threatens Mate On G7*; C8 L285 *The Rook Move To C5*; C8 L287 *The Rook Move To C8*; C8 L297 *The Queen Move To H6*; C8 L337 *The Bishop Check On H6*; C8 L348 *The Knight Check On G5*

## Key rules

- Ask what the last move left unguarded. `[C5 L17]`
- Ask where two of your pieces meet. `[C5 L17]`
- Ask what the position now frees. `[C5 L17]`
- Look past the square the move touched. `[C5 L17]`
- A deflection imposes the weakness on him. `[C5 L17]`
- The three checks work together on one move. `[C5 L17]`
- List the candidates before you analyse one (kotov). `[C5 L17]`
- Check every check before anything else. `[C5 L19]`
- A sacrifice is a check when it forces the reply. `[C5 L19]`
- Every check makes a new position. `[C5 L19]`
- A chain of checks ends in mate when each one takes a square. `[C5 L19]`
- An outrageous check costs one line of work. `[C5 L19]`
- The best move is found by checking all of them. `[C5 L19]`
- Count the checks before you calculate. `[C5 L29]`
- The sacrifice that leaves one reply is the cheapest win. `[C5 L29]`
- A fork after the sacrifice collects the pieces. `[C5 L29]`
- A king hunt needs a second attacker. `[C5 L29]`
- The attack ends when the material is enough. `[C5 L29]`
- The final mate often comes from a piece you did not move. `[C5 L29]`
- Checks and captures are the base, and the threat of mate is the top of the list. `[C5 L50]`
- The order is checks, captures and threats. `[C5 L50]`
- A lazy shortcut finds the mate. `[C5 L50]`
- Then return to the real game. `[C5 L50]`
- The survey comes before the list. `[C5 L50]`
- A smothered mate is common when the king is shut in. `[C5 L50]`
- Mate ends the war, and material only wins a battle. `[C5 L50]`
- A check gives him no choice. `[C5 L65]`
- Many combinations are checks from the first move to the last. `[C5 L65]`
- Take the highest quality check. `[C5 L65]`
- Irreversible damage comes from checks. `[C5 L65]`
- Checks can also help him. `[C5 L65]`
- The advice needs the position. `[C5 L65]`
- A check with a sacrifice is stronger still. `[C5 L65]`
- The whole combination can be checks. `[C5 L66]`
- The first check tells you where his king goes. `[C5 L66]`
- A check that also gains a tempo is the best kind. `[C5 L66]`
- The escape squares come first. `[C5 L66]`
- The queen is often given last. `[C5 L66]`
- The pawn in front of the king is a defender. `[C5 L66]`
- Count to the end before the first check. `[C5 L66]`
- A capture is a forcing move of the second rank. `[C5 L71]`
- The recapture leaves a weakness. `[C5 L71]`
- A semi-protected piece is a target. `[C5 L71]`
- The capture can drag a piece out. `[C5 L71]`
- Look at the effect of the capture. `[C5 L71]`
- The recapture square is a new opportunity. `[C5 L71]`
- The capture also weakens him. `[C5 L71]`

## The concept, point by point

1. ASK WHAT THE LAST MOVE LEFT UNGUARDED. Every move takes energy from one square and gives it to another, so one square is weaker. `[C5 L17]`
2. ASK WHERE TWO OF YOUR PIECES MEET. A shared square next to his king is the killer common square, the place a combination ends. `[C5 L17]`
3. ASK WHAT THE POSITION NOW FREES. A pawn move or a capture can open a file for a rook or a diagonal for a bishop; the lecture calls this the in-effect clause. `[C5 L17]`
4. LOOK PAST THE SQUARE THE MOVE TOUCHED. The effect on the whole board matters more than the square in front of you. `[C5 L17]`
5. A DEFLECTION IMPOSES THE WEAKNESS ON HIM. When you pull a defender away, his next position has a square that nobody guards. `[C5 L17]`
6. THE THREE CHECKS WORK TOGETHER ON ONE MOVE. A capture can weaken a square, free a piece and create a common square at the same time. `[C5 L17]`
7. LIST THE CANDIDATES BEFORE YOU ANALYSE ONE (KOTOV). In Think Like a Grandmaster Kotov says to fix the candidate moves first, then examine each branch once and only once. `[C5 L17]`
8. CHECK EVERY CHECK BEFORE ANYTHING ELSE. A check is the only move he must answer, so it cuts his replies the most. `[C5 L19]`
9. A SACRIFICE IS A CHECK WHEN IT FORCES THE REPLY. If he must take, you have chosen his next move for him. `[C5 L19]`
10. EVERY CHECK MAKES A NEW POSITION. Calculate the board after the check, not the board you hoped for. `[C5 L19]`
11. A CHAIN OF CHECKS ENDS IN MATE WHEN EACH ONE TAKES A SQUARE. Count the squares the king loses as the chain runs. `[C5 L19]`
12. AN OUTRAGEOUS CHECK COSTS ONE LINE OF WORK. Look at it, and drop it if the answer holds. `[C5 L19]`
13. THE BEST MOVE IS FOUND BY CHECKING ALL OF THEM. Do not stop at the first check that looks strong. `[C5 L19]`
14. COUNT THE CHECKS BEFORE YOU CALCULATE. Two checks take two lines; ten checks take ten. `[C5 L29]`
15. THE SACRIFICE THAT LEAVES ONE REPLY IS THE CHEAPEST WIN. His forced answer is part of your plan. `[C5 L29]`
16. A FORK AFTER THE SACRIFICE COLLECTS THE PIECES. The check brings the knight to the square that hits both. `[C5 L29]`
17. A KING HUNT NEEDS A SECOND ATTACKER. One piece cannot chase a king alone. `[C5 L29]`
18. THE ATTACK ENDS WHEN THE MATERIAL IS ENOUGH. A whole piece up wins without a mate. `[C5 L29]`
19. THE FINAL MATE OFTEN COMES FROM A PIECE YOU DID NOT MOVE. Leave the covering pieces in place. `[C5 L29]`
20. CHECKS AND CAPTURES ARE THE BASE, AND THE THREAT OF MATE IS THE TOP OF THE LIST. A mate in one or two limits his replies more than a capture does. `[C5 L50]`
21. THE ORDER IS CHECKS, CAPTURES AND THREATS. Use it when there are no checks. `[C5 L50]`
22. A LAZY SHORTCUT FINDS THE MATE. Imagine that he cannot answer, then ask how you would mate him in two moves. `[C5 L50]`
23. THEN RETURN TO THE REAL GAME. Take the same path and check that he has no defence against it. `[C5 L50]`
24. THE SURVEY COMES BEFORE THE LIST. Look at his king and his loose pieces first, then build the list. `[C5 L50]`
25. A SMOTHERED MATE IS COMMON WHEN THE KING IS SHUT IN. The knight is the piece that delivers it. `[C5 L50]`
26. MATE ENDS THE WAR, AND MATERIAL ONLY WINS A BATTLE. Choose the line that ends the game. `[C5 L50]`
27. A CHECK GIVES HIM NO CHOICE. The rules force a reply, so his list of moves becomes short. `[C5 L65]`
28. MANY COMBINATIONS ARE CHECKS FROM THE FIRST MOVE TO THE LAST. The path is forced, and you can see it to the end. `[C5 L65]`
29. TAKE THE HIGHEST QUALITY CHECK. One check drives the king to a bad square and the other does not. `[C5 L65]`
30. IRREVERSIBLE DAMAGE COMES FROM CHECKS. Each one removes a square he can never regain. `[C5 L65]`
31. CHECKS CAN ALSO HELP HIM. A check sometimes gives his king the escape square it needed. `[C5 L65]`
32. THE ADVICE NEEDS THE POSITION. Check every position with your own eyes before you take the rule. `[C5 L65]`
33. A CHECK WITH A SACRIFICE IS STRONGER STILL. It takes the material and it keeps the move. `[C5 L65]`
34. THE WHOLE COMBINATION CAN BE CHECKS. Then he has one reply at each step, and the win is easy to see. `[C5 L66]`
35. THE FIRST CHECK TELLS YOU WHERE HIS KING GOES. Every following move uses that square. `[C5 L66]`
36. A CHECK THAT ALSO GAINS A TEMPO IS THE BEST KIND. It drives the king and it frees your piece. `[C5 L66]`
37. THE ESCAPE SQUARES COME FIRST. Take them while the checks last. `[C5 L66]`
38. THE QUEEN IS OFTEN GIVEN LAST. When the net is tight, one more sacrifice ends it. `[C5 L66]`
39. THE PAWN IN FRONT OF THE KING IS A DEFENDER. Take it with a check when you can. `[C5 L66]`
40. COUNT TO THE END BEFORE THE FIRST CHECK. If one check frees the king, the chain is broken. `[C5 L66]`
41. A CAPTURE IS A FORCING MOVE OF THE SECOND RANK. He usually must recapture, so his reply is nearly forced. `[C5 L71]`
42. THE RECAPTURE LEAVES A WEAKNESS. The piece that takes has left the square it guarded. `[C5 L71]`
43. A SEMI-PROTECTED PIECE IS A TARGET. If his queen is guarded once and attacked once, a capture can undo the guard. `[C5 L71]`
44. THE CAPTURE CAN DRAG A PIECE OUT. The piece comes to a square where it is less useful. `[C5 L71]`
45. LOOK AT THE EFFECT OF THE CAPTURE. The square you open matters more than the material you take. `[C5 L71]`
46. THE RECAPTURE SQUARE IS A NEW OPPORTUNITY. Check what your pieces can do once his pawn or piece has moved there. `[C5 L71]`
47. THE CAPTURE ALSO WEAKENS HIM. A pawn that takes leaves holes behind it. `[C5 L71]`
48. Black gives the bishop pair for the c3 knight again, and this time the plan is to let the bishop come to a3 and then take it. `[C6 L42]`
49. 12.Nd2 is an inaccuracy. The lecture says 12.Bd3 was better, because ...Bxa4 then leaves the bishop loose. `[C6 L42]`
50. 12...Bxa4 wins a pawn and takes the bishop White wanted to use. `[C6 L42]`
51. White's c4 breaks open the position for the bishops, and the game becomes chaotic. In chaos the forcing move wins. `[C6 L42]`
52. 29...Ra1 ties the white pieces to the back rank, and 30.Nf6+ does not help White. `[C6 L42]`
53. The best move is the one that threatens mate. 35...Qg1 threatens Qh2 mate, and every check after it drives the king into the net. `[C6 L42]`
54. A check is the strongest forcing move, because the rules oblige the opponent to answer it. Checks come before captures and before threats. `[C8 L11]`
55. Write every check on the board, including the ones that look silly. A check that fails is one line you no longer have to calculate. `[C8 L11]`
56. Rank the checks. The most forcing one leaves the fewest replies, and the best one also does something useful to the position. `[C8 L11]`
57. A double check is the strongest kind: the king must move, and no piece can block or take the checker. `[C8 L11]`
58. A quiet move can be stronger than a check. Judge the move by its result, not by how loud it sounds. `[C8 L11]`
59. Looking for checks trains your eye. You learn where the king's squares are, and you see the attack before it exists. `[C8 L11]`
60. Captures are the second priority. They do not force a reply, so the opponent keeps several answers and can be resourceful. `[C8 L12]`
61. Look first at the captures that gain most, and calculate only those deeper. `[C8 L12]`
62. A capture can open a line. It can make a new check possible or take away the defender of a square, and that is worth more than the piece taken. `[C8 L12]`
63. Do not recapture on reflex. The recapture is the move the opponent has prepared, and sometimes a check is stronger. `[C8 L12]`
64. Do not capture only to relieve tension. Tension makes the opponent calculate, and that is pressure. `[C8 L12]`
65. Judge the position after the capture, not the material gained. In an endgame a pawn capture gains value, because the pawn can become a queen. `[C8 L12]`
66. "Major threats" is wider than "attacks". It covers mate in one or two, a new passed pawn, and an attack on the queen. `[C8 L13]`
67. A major threat is urgent. If the opponent ignores it, the loss is a piece or the game, and that urgency is what makes the move forcing. `[C8 L13]`
68. A threat is weaker than a check. The opponent has several answers, so one threat often becomes a chase: you attack, they defend, you attack again. `[C8 L13]`
69. Two threats at once are much stronger. The opponent cannot answer both with one move, and the position is usually decided. `[C8 L13]`
70. A quiet move can make the threat, and a pin or an interference can supply the missing piece. `[C8 L13]`
71. Prefer the threat that the opponent's pieces cannot reach, and the one whose defence costs the most. `[C8 L13]`
72. A sting in the tail is a move near the end of the opponent's line that they did not see. It refutes the line from behind. `[C8 L27]`
73. The opponent's combination is not sound just because it exists. Examine it instead of accepting it. `[C8 L27]`
74. The sting is often quiet: a freeing move or a caging move, not a check. `[C8 L27]`
75. A material bias stops the search. A bishop with no counterpart can be worth more than a rook. `[C8 L27]`
76. If their line wins a pawn but gives you counterplay, the tail may be yours. `[C8 L27]`
77. Be skeptical. Check the end of their line, not only the start. `[C8 L27]`
78. Before any plan, list the captures. A free rook is the first move to check, not the last. `[C8 L33]`
79. In this game a grandmaster played Rd5 and missed Rxc7, which wins a whole rook. `[C8 L33]`
80. The calculation must not end too early. It has to reach the last simple capture, not only the first clever idea. `[C8 L33]`
81. Know what is legal. A move that looks possible may be forbidden, and a wrong belief about legality ruins the whole line. `[C8 L33]`
82. A pin saves work. The bishop on e7 cannot move at all, so no line with a bishop move exists. `[C8 L33]`
83. Strong players are human too. The check is the same at every level, and the cost of missing it is the same. `[C8 L33]`
84. Write every check, even the ones that look absurd. `[C8 L44]`
85. Test each one and drop it with a reason, not with a feeling. `[C8 L44]`
86. A check that fails can still show you where the real one is. `[C8 L44]`
87. In the transcript three checks were listed, and the third won at once. `[C8 L44]`
88. A check that leaves your own piece pinned is not a resource. `[C8 L44]`
89. The list is cheap. Missing the winning check is expensive. `[C8 L44]`
90. If there are no checks, the captures are the next list. That is the order. `[C8 L50]`
91. Look at the capture that gains most and calculate it first. `[C8 L50]`
92. Some captures look absurd. The queen capture on a6 looked absurd and it won. `[C8 L50]`
93. A capture that wins material is a result too. Not every game ends in mate. `[C8 L50]`
94. The follow-up matters. After the recapture, look for the check that wins the piece back. `[C8 L50]`
95. Drop the captures that lose material for nothing, and give a reason. `[C8 L50]`
96. List every check, then test each one. Four checks were on the list. `[C8 L58]`
97. The queen checks on b1 and a1 were easy to drop, because nothing new appeared after them. `[C8 L58]`
98. The rook capture on b2 freed the b1 square, but there was no follow-up from it. `[C8 L58]`
99. The rook check on a3 was a sacrifice, and it won. The pawn move freed the rook to b1, and queen b1 was mate. `[C8 L58]`
100. The king that takes on a3 has left b2 and a1. That is the weakness of the last move, and it gives the next check its point. `[C8 L58]`
101. A check that looks outrageous can be the best move. Test it before you drop it. `[C8 L58]`
102. Three checks existed: queen f2, queen f1 and the bishop capture on f3. `[C8 L89]`
103. The queen check on f2 was dropped. The piece that took it was safe, and nothing followed. `[C8 L89]`
104. The queen check on f1 was dropped for the same reason: the piece was guarded. `[C8 L89]`
105. The bishop capture on f3 was the one. It took a defender and forced the rook to take, which left f1 weak. `[C8 L89]`
106. Then the queen check on f1 mated. The weak square came from the capture. `[C8 L89]`
107. So a weak check can become the winning check after the right capture. `[C8 L89]`
108. The checks did nothing, and the captures did nothing. That is unusual, and it is possible. `[C8 L103]`
109. So the list moved to the major threats. The threat of a mate in one is the biggest threat, because it forces a reply. `[C8 L103]`
110. A pawn on a6 was already in the position, and it made b7 a shared square. The threat of mate on b7 came from that pawn. `[C8 L103]`
111. The opponent had no check, so they had to answer the threat. `[C8 L103]`
112. If they took the pawn, a8 became weak, and the check on a8 was mate. `[C8 L103]`
113. So a threat can be stronger than a check. It keeps your pieces and forces the reply. `[C8 L103]`
114. Only one check existed. It looked like it lost the queen. `[C8 L105]`
115. The check was calculated anyway. Black had to take or block, and the block lost the queen at once. `[C8 L105]`
116. The capture created two spices: a weakness of the last move and an open diagonal. `[C8 L105]`
117. The position already had a lock on the king, so the mate was near. `[C8 L105]`
118. The bishop check on g6 then mated. `[C8 L105]`
119. So do not reject a check because it looks bad. Follow it one move. `[C8 L105]`
120. No checks existed, and the captures did nothing. Each one left a weakness that could not be used. `[C8 L133]`
121. The list went to the major threats, and an attack on the queen counts, because the queen is the most expensive piece. `[C8 L133]`
122. The queen move to g5 attacked the knight and looked through to d8. That was two jobs: the queen and the mate. `[C8 L133]`
123. If the knight took, the queen took on d8 and mated. So the move limited the replies after all. `[C8 L133]`
124. Then the rook check on c7 attacked the queen, and the shared square on g7 was promoted from a candidate to a mating square. `[C8 L133]`
125. From the start the bishop looked at g7 and f8. That was a candidate. The forcing moves turned it into a mate. `[C8 L133]`
126. The queen check on g8 was dropped, because the king took and nothing followed. `[C8 L171]`
127. The bishop check on g7 was dangerous. Even if it only gave a perpetual check, it was a check to keep in hand, and the black king was very exposed. `[C8 L171]`
128. The queen check on g7 did not work, because the king went to g8. `[C8 L171]`
129. The pawn capture on g7 was the winner. The pawn took the piece and the file opened, so a new check was ready on f8. `[C8 L171]`
130. The pawn capture on f8 was mate, and the pawn acted like a new queen. `[C8 L171]`
131. So the outrageous check was worth the look, and the capture on the file was the answer. `[C8 L171]`
132. The one check and the captures were listed: the rook capture on f8, the knight capture on f5 and one more. None had spice that could be used. `[C8 L177]`
133. The major threats were next, and there was a mate in one ready: the rook move to a1 threatened the rook capture on a4. `[C8 L177]`
134. So the quiet rook move was the best move, and it did not give a check. `[C8 L177]`
135. Black had no good answer. If the rook moved, White played the check and then took more material. `[C8 L177]`
136. Even a careless move kept a winning position, because the pin was still there and a rook could double on the file. `[C8 L177]`
137. So a mate in one is a major threat, and it wins even without a check. `[C8 L177]`
138. The queen check on e8 was dropped, because it made no weakness that could be used. White did not have the pieces to use the back rank. `[C8 L183]`
139. The captures were dropped too. One let the opponent take the knight and answer with a check, so White would have given counterplay. `[C8 L183]`
140. Counterplay is the reason to keep to forcing moves. You do not want the enemy to get a check of their own. `[C8 L183]`
141. The major threat was a mate in one, which also attacked the rook. `[C8 L183]`
142. The enemy had to answer the mate, so their counterplay never came. Every defence they tried made a weakness, and the checks used it. `[C8 L183]`
143. So a strong threat takes the initiative, and the enemy has no time. `[C8 L183]`
144. The checks were short: the queen check on h7 and the queen capture on g8. Neither helped. The capture lost the queen, and the queen check hit h5 with no gain. `[C8 L188]`
145. The captures were short too. Queen takes f6, queen takes e5 and queen takes g5 all lost the queen for small gain, so they were dropped. `[C8 L188]`
146. The position still had a piece that scanned the squares around the enemy king. That is a candidate killer square, and it is part of evaluation. `[C8 L188]`
147. So a major threat was tried: an attack on the enemy queen, or a mate in one. The bishop move to g8 made the mate threat on h7. `[C8 L188]`
148. The move also opened the d8 file. If the rook takes on d2, the mate on h7 ends the game. If the king takes, the rook takes on d8. `[C8 L188]`
149. So this time the same capture won material by force. The threat was the first move of the line. `[C8 L188]`
150. Several checks were on the board: the rook check on d8, the queen checks on g7 and f8, the queen check on f6, and the queen capture on h7. `[C8 L205]`
151. None of them won. But one of them told a truth of the position: the queen check on f8 would be mate, if the black queen on e7 did not guard f8. `[C8 L205]`
152. That is the value of checking all the checks. A check that looks silly can show the real weakness of the position. Write the condition down. `[C8 L205]`
153. So the checks were put aside, and a major threat was played: the rook move to d7, which attacks the black queen. `[C8 L205]`
154. If the queen takes on d7, the square f8 is free and the queen mates there. If the queen goes to e8, the queen check on f6 comes, the king goes to g8, and the rook takes on d8. The queen is lost. `[C8 L205]`
155. So the threat against the queen won the game, and the failed checks gave the idea. `[C8 L205]`
156. Only one check was on the board: the queen capture on e1. It was the only one, so it was tested first, before the captures. `[C8 L221]`
157. That order was right. The check made a position where the enemy had no good answer. `[C8 L221]`
158. After the check there were no more checks, so the captures were listed. The knight capture on f5 was the one. `[C8 L221]`
159. That capture was overwhelming. If the enemy queen moved away, the rook capture on e1 was mate. If the queen took the knight, the same idea came again with another piece. `[C8 L221]`
160. The enemy had to give a knight to guard the square e1. White took the queen and was a piece up, with the exchange in hand. `[C8 L221]`
161. The capture on f5 first was not as clear. The enemy had a check that solved the problem of the e1 square. So the check first was the clearer win. `[C8 L221]`
162. The checks on the board (queen takes g6, queen g7, queen h8) were dropped. They threw away the queen and the spice it gave, and they freed the opponent's king. `[C8 L262]`
163. The captures on d8 and a6 were dropped too. They did not create an exploitable weakness. `[C8 L262]`
164. The knight on d4 was the real move. Knight f5 threatened mate in one with queen g7, and knight e6 was the other candidate. `[C8 L262]`
165. Knight f5 was chosen because it promised liberation: if the pawn took, the g-file opened and queen g5 became a new check. `[C8 L262]`
166. After the pawn took, the queen checked on g5, the king went to f8, and the rook on h6 threatened mate on h8. `[C8 L262]`
167. The opponent's queen check on c6 delayed the mate, but the reply took the queen and the position stayed winning. `[C8 L262]`
168. A downside (weak back row) can be the basis of a major threat. `[C8 L285]`
169. Rc5 is not a check but a major threat to the rook on c7. `[C8 L285]`
170. If dxc5, Qd1# mates (weak back row). `[C8 L285]`
171. If Rxd7, Rc1# mates. `[C8 L285]`
172. The opponent's downsides, not your own ideas, drive the calculation. `[C8 L285]`
173. A major threat can be stronger than a check. `[C8 L285, C8 L297, C8 L337, C8 L348]`
174. A major threat is a mate in one or two, or an attack on the queen. `[C8 L287]`
175. Rc8 is not a check but a major threat that taps a subtle downside. `[C8 L287]`
176. The queen is pinned to the rook on c8; Rc8 exploits it. `[C8 L287]`
177. If Qxc8, Ne7+ Rxe7 Qxc8 wins material. `[C8 L287]`
178. The opponent's downside, not your own idea, drives the calculation. `[C8 L287]`
179. An outside passed pawn plus material makes the evaluation favorable. `[C8 L287]`
180. Qh6 is not a check but a major threat (mate in one on h7). `[C8 L297]`
181. If Qxb1+, Kh2 Rg8 Qxh7+ Kxh7 Rh4# mates. `[C8 L297]`
182. The king is in a cage; the opponent has no good defence. `[C8 L297]`
183. Losing a rook can be worth it to keep the threat. `[C8 L297]`
184. The downside (cage) makes the threat work. `[C8 L297]`
185. Bh6 Kxh6 Qh8+ mates. `[C8 L337]`
186. Bh6 is a major threat (mate in one). `[C8 L337]`
187. Qh8+ is the final blow. `[C8 L337]`
188. The king is in a cage; the checks are forced. `[C8 L337]`
189. The opponent resigned. `[C8 L337, C8 L348]`
190. Ng5 Kg8 (Rd8 Rxd6) Ne4 wins material. `[C8 L348]`
191. Ng5 is a major threat (sets up Ne4 and Rxd6). `[C8 L348]`
192. The king is in a cage; the threat is forced. `[C8 L348]`
193. A knight can set up two threats at once. `[C8 L348]`

## Process: how to apply it

1. Look at his king and his loose pieces before you list moves. `[C5 L50]`
2. List the checks, then the captures, then the mate threats. `[C5 L50]`
3. Solve the mate in two as if he had no reply. `[C5 L50]`
4. Check his best defence, and take the line that survives it. `[C5 L50]`
5. List all your checks and the square each one drives the king to. `[C5 L65]`
6. Choose the check that takes the most squares. `[C5 L65]`
7. Continue with checks while each one keeps the king trapped. `[C5 L65]`
8. Stop when a check would free his king. `[C5 L65]`
9. List the checks and choose the one that takes the most squares. `[C5 L66]`
10. Follow the forced replies to the end of the line. `[C5 L66]`
11. Use the tempo each check gives to bring another piece. `[C5 L66]`
12. Check the final position once more, then play it. `[C5 L66]`
13. List your captures and the piece that will recapture. `[C5 L71]`
14. Note the squares that recapture frees or blocks. `[C5 L71]`
15. Find the move that uses the new weakness. `[C5 L71]`
16. Check his best defence, then take. `[C5 L71]`
17. Count the forcing moves before the quiet ones. `[C6 L42]`
18. Look for a mate in one that you can threaten. `[C6 L42]`
19. Use the rook on the back rank to take escape squares. `[C6 L42]`
20. Keep your king safe and the checks coming. `[C6 L42]`
21. When his checks run out, take the material. `[C6 L42]`
22. Write every check on the board, including the sacrifices. `[C8 L11]`
23. For each check, count the legal replies. `[C8 L11]`
24. Keep the check with the fewest replies. `[C8 L11]`
25. Look once more for a better check before you commit. `[C8 L11]`
26. If no check wins, go on to the captures. `[C8 L11]`
27. If two checks both win, take the one that is easier to calculate. `[C8 L11]`
28. List the captures. `[C8 L12, C8 L50]`
29. Take the capture that gains most or opens the most lines. `[C8 L12]`
30. Look for the check that the capture makes possible. `[C8 L12]`
31. Play the line to a quiet position and judge it there. `[C8 L12]`
32. Compare the capture with keeping the tension. `[C8 L12]`
33. Do not recapture until you have looked for something better. `[C8 L12]`
34. Ask what mate in one you could threaten. `[C8 L13]`
35. Ask which piece can attack the queen. `[C8 L13]`
36. Ask what passed pawn your next move could create. `[C8 L13]`
37. Find the move that makes two threats, not one. `[C8 L13]`
38. Calculate the best defence to each threat. `[C8 L13]`
39. If both threats cannot be met, the position is won. `[C8 L13]`
40. Take the opponent's idea seriously and play it out. `[C8 L27]`
41. Find the first move in their line that is not forced. `[C8 L27]`
42. Look at the position after their last planned move. `[C8 L27]`
43. Ask what your pieces can do there, especially the quiet moves. `[C8 L27]`
44. Judge the final position, not the material in the middle. `[C8 L27]`
45. If the tail is good for you, play into the line. `[C8 L27]`
46. List the captures before the plans. `[C8 L33]`
47. Take the free capture first and check the recapture. `[C8 L33]`
48. Ask which of the opponent's pieces can move at all. `[C8 L33]`
49. Drop every line that needs a pinned enemy piece to move. `[C8 L33]`
50. Check that your own move is legal before you play it. `[C8 L33]`
51. If the capture wins material, play it. `[C8 L33]`
52. Write the checks. `[C8 L44]`
53. Test the first one and name why it fails. `[C8 L44]`
54. Test the second one the same way. `[C8 L44]`
55. Keep the one whose point is real. `[C8 L44]`
56. Calculate the winner to mate. `[C8 L44]`
57. Play it. `[C8 L44, C8 L105]`
58. Confirm that there are no checks. `[C8 L50]`
59. Test the biggest one first. `[C8 L50]`
60. Play the recapture and look for the next check. `[C8 L50]`
61. Count the material at the end. `[C8 L50]`
62. Keep the capture that wins. `[C8 L50]`
63. Write down every check. `[C8 L58]`
64. For each one, say what the reply is and what it changes. `[C8 L58]`
65. Drop the checks that change nothing. `[C8 L58]`
66. Look at the square a sacrifice opens or frees. `[C8 L58]`
67. Find the mate on that square. `[C8 L58]`
68. Play the check that wins. `[C8 L58]`
69. List the checks. `[C8 L89]`
70. Drop the ones that land on a guarded piece. `[C8 L89]`
71. Look at the captures: which one takes a defender? `[C8 L89]`
72. Play the recapture forced by that capture. `[C8 L89]`
73. Look for the check on the square that is now weak. `[C8 L89]`
74. Mate. `[C8 L89]`
75. List the checks. If they do nothing, list the captures. `[C8 L103]`
76. If both do nothing, list the threats. `[C8 L103]`
77. Find the threat of a mate in one. `[C8 L103]`
78. Check that the opponent has no check of their own. `[C8 L103]`
79. Play the threat and read the reply. `[C8 L103]`
80. Mate on the square the reply weakens. `[C8 L103]`
81. Play the check and list the replies. `[C8 L105]`
82. Play each reply, including the worst-looking one. `[C8 L105]`
83. Name the square the reply weakens. `[C8 L105]`
84. Look for the mate on that square. `[C8 L105]`
85. Confirm it. `[C8 L105]`
86. List the checks. If there are none, list the captures. `[C8 L133]`
87. Drop the captures whose weakness cannot be used. `[C8 L133]`
88. Find the move that attacks the queen and looks through to a mating square. `[C8 L133]`
89. Play it and read the reply. `[C8 L133]`
90. Promote the candidate square with the next check. `[C8 L133]`
91. Mate on the candidate. `[C8 L133]`
92. List every check, including the ones that look bad. `[C8 L171]`
93. Drop the check that gives the king a safe square. `[C8 L171]`
94. Keep the dangerous check in hand for a perpetual check. `[C8 L171]`
95. Look for the capture that opens the file in front of the king. `[C8 L171]`
96. Use the new check the opening makes. `[C8 L171]`
97. Mate with the piece that has just arrived. `[C8 L171]`
98. List the checks and drop the ones with no follow-up. `[C8 L177]`
99. List the captures and drop the ones with no spice. `[C8 L177]`
100. Look for a mate in one. `[C8 L177]`
101. Play the quiet move that makes it. `[C8 L177]`
102. Take the material the enemy gives. `[C8 L177]`
103. Keep the pin and the doubling as a fallback. `[C8 L177]`
104. List the checks and drop the ones with no usable weakness. `[C8 L183]`
105. Drop the captures that give the enemy a check. `[C8 L183]`
106. Look for a mate in one that also attacks a piece. `[C8 L183]`
107. Let the enemy answer the mate. `[C8 L183]`
108. Use the weakness each answer makes. `[C8 L183]`
109. Mate or win material. `[C8 L183]`
110. List the checks and drop the ones that lose. `[C8 L188]`
111. List the captures and drop the ones that lose. `[C8 L188]`
112. Find the piece that scans the squares around the enemy king. `[C8 L188]`
113. Make the threat that piece allows: mate in one, or an attack on the queen. `[C8 L188]`
114. Count the enemy replies and find the line they open. `[C8 L188]`
115. Take the material when the king must move. `[C8 L188]`
116. List every check, even the silly ones. `[C8 L205]`
117. For each check, ask what is missing for it to be mate. `[C8 L205]`
118. Write that condition down. `[C8 L205]`
119. Look for a major threat that makes the condition true. `[C8 L205]`
120. Play the move that attacks the enemy queen. `[C8 L205]`
121. Use the square the enemy had to leave. `[C8 L205]`
122. List the checks before the captures. `[C8 L221]`
123. Test the only check first, even when it looks small. `[C8 L221]`
124. Then list the captures. `[C8 L221]`
125. Take the capture the enemy cannot answer without giving material. `[C8 L221]`
126. Look at the square your pieces attack: the enemy must guard it. `[C8 L221]`
127. Compare with the other order: take the clearer win. `[C8 L221]`
128. List the checks and drop the ones that free the king. `[C8 L262]`
129. List the captures and drop the ones with no exploitable spice. `[C8 L262]`
130. Look for a major threat of mate in one. `[C8 L262]`
131. Prefer the threat that also liberates a line. `[C8 L262]`
132. Follow the forced reply and find the new check. `[C8 L262]`
133. Treat the opponent's counter-check as a delay, not a refutation. `[C8 L262]`
134. List the opponent's downsides (weak back row). `[C8 L285]`
135. Find a move that taps into the downside (Rc5). `[C8 L285]`
136. Check the opponent's replies (dxc5, Rxd7, other). `[C8 L285]`
137. If dxc5, play Qd1#. `[C8 L285]`
138. If Rxd7, play Rc1#. `[C8 L285]`
139. Judge the final position. `[C8 L285, C8 L297]`
140. List checks and captures; note none has spice. `[C8 L287]`
141. Look for downsides (queen pinned to the rook on c8). `[C8 L287]`
142. Play Rc8 as a major threat. `[C8 L287]`
143. Follow Qxc8 Ne7+ Rxe7 Qxc8. `[C8 L287]`
144. Evaluate: material plus outside passed pawn. `[C8 L287]`
145. Prefer the threat that taps the downside. `[C8 L287]`
146. List checks; note none is convincing. `[C8 L297]`
147. Look for a mate-in-one threat (Qh6). `[C8 L297]`
148. Play Qh6; follow Qxb1+ Kh2 Rg8 Qxh7+ Kxh7 Rh4#. `[C8 L297]`
149. Prefer the major threat that exploits the cage. `[C8 L297]`
150. Verify every reply loses. `[C8 L297]`
151. List checks; note Bh6 is a major threat (mate in one). `[C8 L337]`
152. Play Bh6 Kxh6 Qh8+. `[C8 L337]`
153. Judge the final position: mate. `[C8 L337]`
154. Prefer the major threat over the check. `[C8 L337]`
155. Check every reply is forced. `[C8 L337]`
156. Verify the mate. `[C8 L337]`
157. List checks; none are convincing. `[C8 L348]`
158. List captures; none are convincing. `[C8 L348]`
159. List major threats; note Ng5 sets up Ne4 and Rxd6. `[C8 L348]`
160. Play Ng5. `[C8 L348]`
161. Follow Kg8 Ne4 (Rd8 Rxd6). `[C8 L348]`
162. Verify the gain. `[C8 L348]`

## Tips

1. With no checks, look for a mate threat first. `[C5 L50]`
2. Dream the mate in two, then look for his defence. `[C5 L50]`
3. When the king is shut in, think of the knight. `[C5 L50]`
4. Ask where the check puts his king, not only what it attacks. `[C5 L65]`
5. A check that gives him a square is a bad check. `[C5 L65]`
6. Look for the whole chain of checks, not the first one. `[C5 L65]`
7. Start with the check that drives the king to the edge. `[C5 L66]`
8. Note the tempo each check gives you. `[C5 L66]`
9. The last move is usually the quiet mate. `[C5 L66]`
10. Before the capture, write his likely recapture. `[C5 L71]`
11. Ask which square the recapture opens. `[C5 L71]`
12. A queen guarded once is a target. `[C5 L71]`
13. 12...Bxa4 wins a pawn and removes the bishop White wanted. `[C6 L42]`
14. 29...Ra1 puts the rook on the back rank. `[C6 L42]`
15. 33...Nd2 was the best move. The lecture says it threatens Nf1+. `[C6 L42]`
16. 35...Qg1 threatens Qh2 mate. `[C6 L42]`
17. 41...Nxg6 holds f8, so hxg6 and fxg6 do not mate. `[C6 L42]`
18. A check you reject quickly saves clock time. `[C8 L11]`
19. A double check cannot be blocked or captured; the king must move. `[C8 L11]`
20. A queen far from the king often reaches it by a bounce over two squares. `[C8 L11]`
21. Do not play a check because it sounds strong. Count the replies. `[C8 L11]`
22. A capture that opens a diagonal can be worth more than the piece. `[C8 L12]`
23. Keeping the tension makes the opponent work. `[C8 L12]`
24. The recapture is the move the opponent expects. `[C8 L12]`
25. Count pawns only when no forcing move is left. `[C8 L12]`
26. A pinned defender cannot answer a threat on the square it defends. `[C8 L13]`
27. Two threats beat one, always. `[C8 L13]`
28. A threat the opponent meets with one move is only a chase. `[C8 L13]`
29. Prefer the threat whose defence costs a piece. `[C8 L13]`
30. A combination ends where the opponent stopped looking. `[C8 L27]`
31. A bishop without a counterpart is worth more than its value. `[C8 L27]`
32. Do not accept a sacrifice because it looks forced. `[C8 L27]`
33. The last move of the line decides the judgement. `[C8 L27]`
34. A free piece on the board beats a good plan. `[C8 L33]`
35. Ask "can this piece move at all?" before you fear it. `[C8 L33]`
36. A pinned piece cannot defend the square it attacks. `[C8 L33]`
37. A line that needs an illegal move is not a line. `[C8 L33]`
38. Test the silly checks quickly and drop them. `[C8 L44]`
39. A check that pins your own piece is not a check. `[C8 L44]`
40. Give each rejected check a reason. `[C8 L44]`
41. The winning check is often the last one on the list. `[C8 L44]`
42. No checks does not mean no forcing move. `[C8 L50]`
43. A capture can be the first move of a mating net. `[C8 L50]`
44. Count the material at the end of the line. `[C8 L50]`
45. Drop the losing captures quickly. `[C8 L50]`
46. A sacrifice check is cheap to calculate: the replies are few. `[C8 L58]`
47. A pawn move that takes a defender is a liberation. `[C8 L58]`
48. Name the square the king leaves. `[C8 L58]`
49. Do not drop a check only because it loses material. `[C8 L58]`
50. A check on a guarded piece gains nothing. `[C8 L89]`
51. A capture can prepare the check you dropped. `[C8 L89]`
52. The order of the list is not the order of the moves. `[C8 L89]`
53. Name the weak square after the recapture. `[C8 L89]`
54. The threat of a mate in one is the biggest threat. `[C8 L103]`
55. A pawn can make a shared square. `[C8 L103]`
56. A threat works only if the opponent has no check. `[C8 L103]`
57. Do not take a pawn when a mate is available. `[C8 L103]`
58. A check that loses the queen can still mate. `[C8 L105]`
59. A block usually loses at once. `[C8 L105]`
60. A capture opens a diagonal. `[C8 L105]`
61. Follow the check one move before you judge it. `[C8 L105]`
62. A weakness you cannot use is not a weakness. `[C8 L133]`
63. An attack on the queen is a major threat. `[C8 L133]`
64. Look through your pieces to the mating square. `[C8 L133]`
65. A candidate square becomes a mate when the checks arrive. `[C8 L133]`
66. A check that looks bad can still be useful. `[C8 L171]`
67. The pawn on the seventh rank is a new queen. `[C8 L171]`
68. A perpetual check is a result to keep in hand. `[C8 L171]`
69. The capture that opens the file wins. `[C8 L171]`
70. A mate in one is a major threat. `[C8 L177, C8 L188]`
71. A quiet move can be the strongest move. `[C8 L177]`
72. The enemy must answer a mate threat. `[C8 L177]`
73. A pin keeps the position safe. `[C8 L177]`
74. Counterplay is a check of the enemy. `[C8 L183]`
75. A mate threat keeps the initiative. `[C8 L183]`
76. Every defence can make a new weakness. `[C8 L183]`
77. A threat that attacks a piece is stronger. `[C8 L183]`
78. Not every position has a good check. `[C8 L188]`
79. A threat can be stronger than a check. `[C8 L188]`
80. Your own quiet move can open a line for another piece. `[C8 L188]`
81. A check that fails can still show the truth. `[C8 L205]`
82. "If only this piece were not there" is a clue, not a waste. `[C8 L205]`
83. A threat on the queen always needs an answer. `[C8 L205]`
84. Keep the notes from the lines that failed. `[C8 L205]`
85. The order of the list changes the result. `[C8 L221]`
86. A check may be small and still be the clearest win. `[C8 L221]`
87. One guarded square can make a whole position lost. `[C8 L221]`
88. Compare both orders before you choose. `[C8 L221]`
89. A threat of mate in one is a major threat, not only a check. `[C8 L262]`
90. A move that threatens mate and frees a line has two spices. `[C8 L262]`
91. A check that gives the king escape squares costs you the attack. `[C8 L262]`
92. A counter-check that delays the mate does not refute the line. `[C8 L262]`
93. Rc5 is a major threat, not a check; it still forces. `[C8 L285]`
94. The weak back row is the downside that makes it work. `[C8 L285]`
95. dxc5 and Rxd7 both mate. `[C8 L285]`
96. Calculations driven by downsides find moves checks miss. `[C8 L285]`
97. Rc8 works because the queen is pinned to c8. `[C8 L287]`
98. Qxc8 loses to Ne7+ and Qxc8. `[C8 L287]`
99. A major threat can be stronger than a check. `[C8 L287, C8 L297, C8 L337]`
100. The downside drives the calculation. `[C8 L287]`
101. Qh6 works because it threatens Qxh7#. `[C8 L297]`
102. Qxb1+ loses to Kh2 Rg8 Qxh7+ Kxh7 Rh4#. `[C8 L297]`
103. The king is in a cage. `[C8 L297]`
104. Bh6 works because it threatens mate in one. `[C8 L337]`
105. Kxh6 is forced; Qh8+ mates. `[C8 L337]`
106. The king has no escape. `[C8 L337, C8 L348]`
107. Ng5 works because it sets up two threats (Ne4 and Rxd6). `[C8 L348]`
108. Kg8 is forced; Ne4 wins material. `[C8 L348]`
109. Rd8 loses to Rxd6. `[C8 L348]`

## When to use it

1. When his last move pulls a piece away from a square, look at that square first. `[C5 L17]`
2. When two pieces aim at one square near his king, count the sacrifices there. `[C5 L17]`
3. When a pawn moves, look at the file or diagonal it opens. `[C5 L17]`
4. When you start a calculation, write the candidate moves down first. `[C5 L17]`
5. When you start a combination, list every check on the board first. `[C5 L19]`
6. When a sacrifice forces the reply, treat that reply as fixed and go on. `[C5 L19]`
7. When each check takes a square from the king, count them and continue. `[C5 L19]`
8. When a check looks absurd, give it one line and move on. `[C5 L19]`
9. When you have two checks, calculate both before anything else. `[C5 L29]`
10. When a sacrifice forces one reply, follow it with the fork. `[C5 L29]`
11. When the king runs, bring a second piece before you continue. `[C5 L29]`
12. When the material is enough, stop the hunt and keep the piece. `[C5 L29]`
13. When the king is boxed in, look for the smothered mate. `[C5 L50]`
14. When no check works, take the capture that threatens mate. `[C5 L50]`
15. When the mate needs a sacrifice, look at it twice. `[C5 L50]`
16. When material and mate compete, take the mate. `[C5 L50]`
17. When his king has no square, start the chain of checks. `[C5 L65]`
18. When two checks exist, take the one that covers more squares. `[C5 L65]`
19. When a check frees his king, keep it in reserve. `[C5 L65]`
20. When the chain ends in mate, play it. `[C5 L65]`
21. When his king is near the edge, use checks to hold it there. `[C5 L66]`
22. When a piece is loose, look for the check that saves it. `[C5 L66]`
23. When the pawn wall stands in front, break it with a check. `[C5 L66]`
24. When the queen can be given, calculate it. `[C5 L66]`
25. When his queen has one guard, cut that guard. `[C5 L71]`
26. When his pawn recaptures, look at the hole it leaves. `[C5 L71]`
27. When a capture drags a knight, attack the square it left. `[C5 L71]`
28. When the recapture is not forced, count his other replies. `[C5 L71]`
29. When the position has opened and both kings are exposed. `[C6 L42]`
30. When his pieces are tied to the defence of one square. `[C6 L42]`
31. When you can threaten mate in one. `[C6 L42]`
32. Your queen and rook are near the king: write the checks. `[C8 L11]`
33. A check looks silly: look at it for one move, then drop it. `[C8 L11]`
34. Two checks both win: take the one with fewer replies. `[C8 L11]`
35. The king has one escape square: find the check that takes it away. `[C8 L11]`
36. A piece is offered: calculate the capture and the refusal. `[C8 L12]`
37. You are about to recapture: look for the check first. `[C8 L12]`
38. The opponent has a loose piece: take it if nothing better exists. `[C8 L12]`
39. The position is sharp: keep the tension and do not simplify. `[C8 L12]`
40. The opponent's king has one defender: look for two mating threats. `[C8 L13]`
41. Their queen is active: look for the move that attacks it and improves a piece. `[C8 L13]`
42. You have a pawn majority: look for the move that makes a passed pawn. `[C8 L13]`
43. Your attack is slow: check whether a quiet threat is stronger than a check. `[C8 L13]`
44. The opponent offers a sacrifice: calculate the end, not the start. `[C8 L27]`
45. Their line wins a pawn: look for your counterplay. `[C8 L27]`
46. A capture looks forced: check the position after it. `[C8 L27]`
47. You see a quiet resource: look one move further. `[C8 L27]`
48. A piece is offered: count the recapture, then take it. `[C8 L33]`
49. The opponent's defender is pinned: attack what it guards. `[C8 L33]`
50. Your line looks strong: check that every move is legal. `[C8 L33]`
51. You are short of time: take the free material. `[C8 L33]`
52. You see three checks: test all three. `[C8 L44]`
53. A check looks absurd: give it one move. `[C8 L44]`
54. Your first check fails: do not stop. `[C8 L44]`
55. The last check wins: play it. `[C8 L44]`
56. No checks: list the captures. `[C8 L50]`
57. A capture looks absurd: test it. `[C8 L50]`
58. The opponent must recapture: look for the follow-up. `[C8 L50]`
59. You are material up: simplify. `[C8 L50]`
60. Many checks: test them all, then order them. `[C8 L58]`
61. The obvious checks gain nothing: try the sacrifice. `[C8 L58]`
62. A defender stands in the way: take it with a check. `[C8 L58]`
63. The king must take: look at the squares it left. `[C8 L58]`
64. A check is refused: try the capture first. `[C8 L89]`
65. A defender holds a square: take it. `[C8 L89]`
66. The queen check failed early: look again later. `[C8 L89]`
67. The rook must recapture: look at the file. `[C8 L89]`
68. Checks and captures do nothing: find the mate in one. `[C8 L103]`
69. A pawn is near the king: look at the squares it takes. `[C8 L103]`
70. The opponent has no check: make the threat. `[C8 L103]`
71. The reply weakens a square: mate there. `[C8 L103]`
72. Only one check: calculate it. `[C8 L105]`
73. The check offers the queen: count the replies. `[C8 L105]`
74. The king is caged: the mate is near. `[C8 L105]`
75. The block loses: the capture is safe. `[C8 L105]`
76. No checks and useless captures: attack the queen. `[C8 L133]`
77. Two of your pieces look at one square: keep it in mind. `[C8 L133]`
78. The queen must move: take the square she leaves. `[C8 L133]`
79. The candidate square is g7: mate there. `[C8 L133]`
80. The king takes: drop that check. `[C8 L171]`
81. A dangerous check is there: keep it in mind. `[C8 L171]`
82. A pawn can take on g7: look at the file. `[C8 L171]`
83. The pawn reaches f8: mate. `[C8 L171]`
84. No check works: look for a mate in one. `[C8 L177]`
85. The mate is quiet: play it. `[C8 L177]`
86. The enemy has no good answer: take the material. `[C8 L177]`
87. The position is winning: keep it simple. `[C8 L177]`
88. Your move gives the enemy a check: look again. `[C8 L183]`
89. A mate in one is ready: play it. `[C8 L183]`
90. The enemy defends: look at the squares left. `[C8 L183]`
91. The enemy has no time: you are winning. `[C8 L183]`
92. The checks all lose: look for a threat. `[C8 L188]`
93. Your bishop scans the king's squares: use it. `[C8 L188]`
94. The enemy has one good reply: count it first. `[C8 L188]`
95. The line wins material: play it. `[C8 L188]`
96. Your checks all fail: read them for the truth. `[C8 L205]`
97. One piece guards the mate square: attack that piece. `[C8 L205]`
98. The queen must leave its post: mate next. `[C8 L205]`
99. The queen has many squares: win material instead. `[C8 L205]`
100. Only one check: play it first in your head. `[C8 L221]`
101. The enemy must guard one square: attack it twice. `[C8 L221]`
102. The capture first leaves a defence: keep the check first. `[C8 L221]`
103. The clearer line is the one with fewer enemy answers. `[C8 L221]`
104. The queen scans a mating square: look for the quiet move that threatens it. `[C8 L262]`
105. A pawn blocks your mating file: look for the move that makes it take. `[C8 L262]`
106. The opponent has a check in reply: count whether it changes the result. `[C8 L262]`
107. Two knight moves threaten the same mate: choose the one with liberation. `[C8 L262]`
108. The opponent has a weak back row. `[C8 L285]`
109. Your rook can reach a square that threatens a rook. `[C8 L285]`
110. The opponent's king has no air. `[C8 L285]`
111. No check or capture wins; look at downsides. `[C8 L285]`
112. Checks and captures have no spice. `[C8 L287]`
113. The opponent has a subtle downside (a pin). `[C8 L287]`
114. A rook can reach the pinned square. `[C8 L287]`
115. You have a passed pawn to add to the material. `[C8 L287]`
116. No check wins. `[C8 L297]`
117. The opponent's king is in a cage. `[C8 L297, C8 L337, C8 L348]`
118. A queen can threaten mate in one. `[C8 L297]`
119. Losing a rook can be worth it. `[C8 L297]`
120. A major threat can be stronger than a check. `[C8 L337]`
121. A queen is ready for the final square. `[C8 L337]`
122. The checks are forced. `[C8 L337]`
123. A major threat can set up two threats at once. `[C8 L348]`
124. A knight is ready for the final square. `[C8 L348]`
125. The threat is forced. `[C8 L348]`

## Limits, exceptions and contrary cases

1. The three checks say where to look, they do not prove a move. A quiet move can win with no weakness and no common square, so use them to shorten the search and not to end it. `[C5 L17]`
2. Not every check wins. A check that pushes the king toward safety helps him, and the chain then ends with a lost piece. The Immortal's checks all take squares, which is why the chain ends in mate. `[C5 L19]`
3. A king hunt with one attacker loses the attacking piece. The lecture's finish works because the sacrifice and the fork use different pieces. `[C5 L29]`
4. A mate threat that fails leaves your pieces on bad squares. Count his defensive moves before you commit. `[C5 L50]`
5. A check can be the worst move in the position. If it helps his king escape, do not give it. `[C5 L65]`
6. A check that leaves his king better placed ruins the chain. If a quiet move takes a square and a check gives one, play the quiet move. `[C5 L66]`
7. A capture that opens a line for him is a gift. Check what the recapture frees before you take. `[C5 L71]`
8. A mate threat is strong only while the checks last. If his king has an escape square and your queen has no second target, the forcing move is a check that loses a tempo, and the quiet move was better. `[C6 L42]`
9. Checks are not free. A check that gains nothing gives the opponent a free move, and it can push your queen to a worse square. The transcript accepts that you look at silly checks only to discard them at once. In a quiet position with no useful check, the time belongs to the plan, not to the list. `[C8 L11]`
10. Capturing is not always right. Every capture changes the position and can help the defender untangle, and simplification helps the side that is worse. The transcript warns about this directly: do not capture for its own sake. The priority order says when to look at captures, not that a capture must be played. `[C8 L12]`
11. A threat that can be parried with one move is only a chase, and a long chase costs clock time. The transcript says it plainly: one threat is cat and mouse, and two threats win. A threat can also be met by a counter-threat, so the move still has to be calculated. The idea sorts the candidate moves; it does not prove the win. `[C8 L13]`
12. Suspicion can become paranoia. Some sacrifices are simply sound, and a player who looks for a sting in every line stops trusting good moves. The search for a refutation costs clock time, and in a fast game the safe answer is to decline the line. Check the tail; do not hunt for ghosts. `[C8 L27]`
13. "Take the free material" fails when the capture is poisoned: the recapture can be a fork, a pin or a mate. The transcript's point is accuracy, not greed. The free rook was really free, and the miss was a calculation error. Check the recapture and what the capture opens for the opponent before you take anything. `[C8 L33]`
14. Testing every check costs time, and in a fast game the list has to be short. The discipline is to test quickly and drop quickly, not to calculate each one to the end. The transcript's own examples are short for this reason. `[C8 L44]`
15. Captures release the tension and can help the defender. The course repeats the warning that a forcing move can be anti-positional. A capture that wins a pawn can still lose the game if it opens a file for the opponent. `[C8 L50]`
16. A sacrifice check that fails loses the game, and the replies are not always forced. The transcript's line is a forced mate. When the king has a choice of squares, calculate each one before you give the piece. `[C8 L58]`
17. A capture that prepares a check can also give the rook a better square, and the weak square can be guarded again. The transcript's line is forced. When the defender has a resource, the prepared check fails too. `[C8 L89]`
18. A threat gives the opponent a free move when they have a check of their own, and the mate in one may not exist. The transcript's position had no check for the defender. Check that first. `[C8 L103]`
19. A check that offers the queen can lose the game, and the reply may be a defensive capture you did not see. The transcript's line is a forced mate. When the defender has a second reply, the offer is a loss. `[C8 L105]`
20. A threat that is not forced gives the opponent a free move, and the queen may be defended. The transcript's position forced the replies. When the queen can move safely, the threat gains only a tempo. `[C8 L133]`
21. The capture on g7 can lose the pawn for nothing if the file stays closed, and the perpetual check is only half a point. The transcript's line mates at once. Count the guards on the mate square. `[C8 L171]`
22. A mate threat can be met by a check on your own king, and the quiet move can lose a tempo. The transcript's line wins in each reply. Count the enemy checks first. `[C8 L177]`
23. The mate threat can be met by a check on your king, and the attacked piece can be defended with a tempo. The transcript's line wins in each branch. Count the enemy checks before the threat. `[C8 L183]`
24. A mate threat loses a tempo when the enemy can guard the mate square. The transcript's line wins material by force. Check that the enemy cannot both stop the mate and keep the material. `[C8 L188]`
25. The mate needs the queen to leave e8 or to take on d7. In this position the queen has many squares, so the win is material, not mate. Count the queen's escapes before you call the position won. `[C8 L205]`
26. The board image could not be matched to the spoken line: the squares of the lecture's moves are empty on the image, and two kings are drawn in the same light colour. So no example is taken from that position. The method above is what the lecture teaches. `[C8 L221]`
27. A threat of mate in one fails when the opponent can answer it with a move that does not change the position. If the threat can be met by a simple defence and no liberation follows, the threat is only noise. In that case the capture or the quiet improving move is better. `[C8 L262]`
28. A major threat only works if the downside is real and exploitable. If the opponent can cover the back row or move the king, the threat loses force and a check or capture is better. The second example shows a threat that looked strong but the opponent had air. `[C8 L285]`
29. A major threat only works if the downside is real and exploitable. If the opponent can move the queen or the king, the threat loses force and a check or capture is better. The second example shows a threat that looked strong but the opponent had air. `[C8 L287]`
30. A major threat only works if the cage is real. If the king has air, the threat loses force and a check or capture is better. The second example shows a mate-in-one threat that looked strong but the opponent had air. `[C8 L297]`
31. A major threat only works if the opponent cannot defend. If the opponent can block or move the king, the threat only spends time. The second example shows a threat that looked winning but the opponent escaped. `[C8 L337]`
32. A major threat only works if the opponent cannot defend both threats. If the opponent can block or move the king, the threat only spends time. The second example shows a threat that looked winning but the opponent escaped. `[C8 L348]`

## Examples

### Example 1 · The rook clears the file `[C5 L17]`

```text
  Position:  White Kh1, Qg5, Rf4, Bf6, pawns e5 d4 c3 g3 c2 h2. Black Kh7,
             Qf8, Ra8, Ng6, pawns c7 f7 b6 e6 d5 a3. White to move.
             FEN r4q2/2p2p1k/1p2pBn1/3pP1Q1/3P1R2/p1P3P1/2P4P/7K
  Line:      1.Rh4+ Nxh4 2.Qh5+ and Black resigned; if 2...Qh6 then 3.Qxf7+
             mates.
  Idea:      The rook takes the knight with it, so h5 becomes a shared square
             for the queen and the bishop.
  Source:    "Soviet champion beaten", level 5 file, puzzle 131.
```

### Example 2 · The pawn screen goes `[C5 L17]`

```text
  Position:  White Kg1, Qh3, Ra1, Rf1, Bg6, Bd2, Nf7, pawns d4 c3 e3 a2 b2
             g2 h2. Black Kg8, Qc6, Ra8, Rf8, Bb7, Be7, Nd7, pawns a7 g7 b6
             e6 h6 c5 d5. White to move.
             FEN r4rk1/pb1nbNp1/1pq1p1Bp/2pp4/3P4/2P1P2Q/PP1B2PP/R4RK1
  Line:      1.Nxh6+ gxh6 2.Qxh6 Rxf1+ 3.Rxf1 Nf8 4.Bf7 mate (or 3...Nf6
             4.Rxf6).
  Idea:      The knight removes the pawn in front of the king, and the queen
             arrives on the square that pawn held.
  Source:    "Paper thin defences", level 5 file, puzzle 165.
```

### Example 3 · Five checks to the end `[C5 L19]`

```text
  Position:  White Kh1, Qh6, Rg1, Rg3, Bd3, Nf3, pawns g7 f5 a2 f2 h2.
             Black Kg8, Qd6, Rd8, Rf7, Bb6, Na5, pawns h7 a7 c5 e5 b4. White
             to move.
             FEN 3r2k1/p4rPp/1b1q3Q/n1p1pP2/1p6/3B1NR1/P4P1P/6RK
  Line:      1.Qxh7+ Kxh7 2.f6+ Kg8 3.Bh7+ Kxh7 4.Rh3+ Kg8 5.Rh8 mate.
  Idea:      Every move is a check and every move takes a square; the king
             has nowhere left at the end.
  Source:    "Must be a quick finish here??", level 7 file, puzzle 41.
```

### Example 4 · Seven checks in a row `[C5 L19]`

```text
  Position:  White Kh2, Qc2, Rf1, Rf7, Bh3, pawns e5 a4 g3. Black Kh6, Qd5,
             Rh8, Rd4, Ng6, pawns a7 b6 c4. White to move.
             FEN 7r/p4R2/1p4nk/3qP3/P1pr4/6PB/2Q4K/5R2
  Line:      1.Qxg6+ Kxg6 2.R1f6+ Kg5 3.Rf5+ Kg6 4.R7f6+ Kh7 5.Rh5+ Kg7
             6.Rg5+ Kh7 7.Bf5 mate.
  Idea:      The king never gets a free move, so the checks do all the work.
  Source:    "Mating net", level 7 file, puzzle 124.
```

### Example 5 · The rook goes to e8 `[C5 L29]`

```text
  Position:  White Kh1, Qe2, Rd1, Re1, Bf2, Ne4, pawns f3 a2 b2 g2 h2.
             Black Kf7, Qd8, Rb8, Bd7, Bg7, Nc8, Ne8, pawns h7 a6 g6 b5.
             White to move.
             FEN 1rnqn3/3b1kbp/p5p1/1p6/4N3/5P2/PP2QBPP/3RR2K
  Line:      1.Ng5+ Kg8 2.Rxd7 Qxd7 3.Qxe8+ Qxe8 4.Rxe8+ Bf8 5.Bc5, and
             Black is lost.
  Idea:      One check brings the king back, and the rest is a series of
             captures on the e-file.
  Source:    "Attacking the exposed king", level 7 file, puzzle 161.
```

### Example 6 · The king is pulled down the board `[C5 L29]`

```text
  Position:  White Kg2, Qd2, Ra1, Re1, Be3, Be2, Nf3, pawns b4 d4 a3 g3 f2
             h2. Black Kh7, Qd5, Ra8, Rf6, Bb7, Bc7, Nc6, pawns f7 a6 g6 h6
             b5 c4. Black to move.
             FEN r7/1bb2p1k/p1n2rpp/1p1q4/1PpP4/P3BNP1/3QBPKP/R3R3
  Line:      1...Rxf3 2.Bxf3 Qxf3+ 3.Kxf3 Nxd4+ 4.Kg4 Bc8+ 5.Kh4 Nf3 mate.
  Idea:      Each check pulls the king one square further, and a second piece
             joins before the mate.
  Source:    "Mini king-hunt", level 7 file, puzzle 126.
```

### Example 7 · The bishop goes to f6 `[C5 L50]`

```text
  Position:  White Be5, Qh5, Ra1, Rf1, Kh1, pawns c4 b3 a2 f2 g2 h2. Black
             Rb8, Rf8, Kg8, Qc7, Bc5, pawns f7 g7 a6 c6 d6 e6. White to
             move.
             FEN 1r3rk1/2q2pp1/p1ppp3/2b1B2Q/2P5/1P6/P4PPP/R4R1K
  Line:      1.Bf6 gxf6 2.f4 Rfe8 3.Qh6 e5 4.Rf3 exf4 5.Rh3 and mates.
  Idea:      The bishop sacrifice opens the h-file, and the rook arrives on h3
             with the threat of mate.
  Source:    "Surprise resource in a simple position", level 9 file, puzzle
             229.
```

### Example 8 · The queen takes on f8 `[C5 L50]`

```text
  Position:  White Rb7, Qg7, Nd4, Ke1, pawns c6 e5 h5 g4 a2 c2. Black Kc8,
             Rf8, Nb6, Qa3, pawns a7 f7 e6 g5 c3. White to move.
             FEN 2k2r2/pR3pQ1/1nP1p3/4P1pP/3N2P1/q1p5/P1P5/4K3
  Line:      1.Qxf8+ Qxf8 2.Nb5 Qc5 3.Nd6+ Kd8 4.c7+ Qxc7 5.Rxc7 Kxc7 6.h6
             and the h-pawn queens.
  Idea:      The queen sacrifice draws the queen to f8, and the h-pawn wins the
             race in the endgame.
  Source:    "Leko v Radjabov", level 9 file, puzzle 433.
```

### Example 9 · The rook takes on g3 `[C5 L65]`

```text
  Position:  White Qd4, Kf3, Rb1, Rh1, pawns a5 b4 f4 e3 g3. Black Kg8, Re6,
             Qf5, Rg4, pawns g7 a6 c6 b5 d5. Black to move.
             FEN 6k1/6p1/p1p1r3/Pp1p1q2/1P1Q1Pr1/4PKP1/8/1R5R
  Line:      1...Rxg3+ 2.Kxg3 Rg6+ 3.Kf2 Qc2+ 4.Kf3 Qg2 mate.
  Idea:      Each check drives the king to a worse square, and the queen
             arrives on g2 while the rook holds the file.
  Source:    "Major piece breakthrough", level 5 file, puzzle 211.
```

### Example 10 · The pawn goes to g4 `[C5 L65]`

```text
  Position:  White Qb5, Ne5, Kh3, pawns f4 a3 g3 b2 h2. Black Qa6, Kh5, Rc2,
             pawns a7 b7 g6 h6 f5. White to move.
             FEN 8/pp6/q5pp/1Q2Np1k/5P2/P5PK/1Pr4P/8
  Line:      1.g4+ fxg4+ 2.Nxg4+ g5 3.Qe8+ Qg6 4.Nf6 mate.
  Idea:      Every move is a check, and the pawn move opens the file that the
             queen needs for the last check.
  Source:    "Never resign a won position (12)", level 5 file, puzzle 67.
```

### Example 11 · The knight takes on f7 `[C5 L66]`

```text
  Position:  White Bf6, Ng5, Qh4, Bd3, Ra1, Rf1, Kg1, pawns e5 a2 f2 g2 h2.
             Black Ra8, Re8, Bf8, Kg8, Bd7, Na5, Qc3, pawns a7 b7 f7 e6 g6
             h6. White to move.
             FEN r3rbk1/pp1b1p2/4pBpp/n3P1N1/7Q/2qB4/P4PPP/R4RK1
  Line:      1.Nxf7 Kxf7 2.Bxg6+ Kg8 3.Bf7+ Kxf7 4.Qh5+ Kg8 5.Qg6+ Bg7
             6.Qxg7 mate.
  Idea:      The knight sacrifice pulls the king to f7, and every bishop and
             queen check uses the squares the knight has opened.
  Source:    "Basto v Alcaraz", level 5 file, puzzle 144.
```

### Example 12 · The queen goes to e6 `[C5 L66]`

```text
  Position:  White Ng4, Qb3, Be3, Rb1, Rd1, Kg1, pawns c5 d4 a3 c3 h3 g2.
             Black Rd8, Ke8, Nd7, Bh7, Qa6, Rf5, pawns a7 b7 g7 c6 f6 e4 h4.
             White to move.
             FEN 3rk3/pp1n2pb/q1p2p2/2P2r2/3Pp1Np/PQP1B2P/6P1/1R1R2K1
  Line:      1.Qe6+ Kf8 2.Nh6 gxh6 3.Bxh6 mate.
  Idea:      The queen check drives the king to f8, and the knight sacrifice
             opens the h-file so the bishop mates on h6.
  Source:    "Mueller v Van Weersel", level 5 file, puzzle 139.
```

### Example 13 · The bishop takes on h3 `[C5 L71]`

```text
  Position:  White Nc3, Ra2, Bb2, Qg2, Kh2, Rf1, pawns c4 e4 a3 b3 d3 g3 h3.
             Black Ra8, Kg8, Ba7, Qd7, Be6, Nf6, pawns b7 g7 h7 c6 d6 a5 e5.
             Black to move.
             FEN r5k1/bp1q2pp/2ppbn2/p3p3/2P1P3/PPNP2PP/RB4QK/5R2
  Line:      1...Bxh3 2.Qxh3 Ng4+ 3.Kg2 Ne3+ 4.Kh2 Nxf1+ 5.Qxf1 Rf8 6.Qe1
             Rf2+ 7.Qxf2 Bxf2 and Black wins.
  Idea:      The capture on h3 drags the queen there, and each knight check wins
             another piece.
  Source:    "Unpleasant surprise for white", level 5 file, puzzle 214.
```

### Example 14 · The rook takes on h2 `[C5 L71]`

```text
  Position:  White Rb6, Nc5, Ra1, Qe1, Bf1, Kg1, pawns a4 d4 e3 g3 h2. Black
             Ra7, Kg7, Nf6, Rh6, Qf5, Bf3, pawns f7 d5 g5 e4. Black to move.
             FEN 8/r4pk1/1R3n1r/2Np1qp1/P2Pp3/4PbP1/7P/R3QBK1
  Line:      1...Rxh2 2.Kxh2 Qh7+ 3.Bh3 Ng4+ 4.Kg1 Qxh3 and the mate on h1
             follows.
  Idea:      The capture on h2 pulls the king out, and the queen and knight
             then take the h-file squares one by one.
  Source:    "Martinsen v Pluemer", level 5 file, puzzle 137.
```

### Example 15 · the back rank ties him down `[C6 L42]`

```text
  Position:  Tolush-Botvinnik, 23rd Moscow Championship 1943, after 29...Ra1.
             White has the king on g1, the queen on g3, the rooks on d4 and
             e1, the bishops on c1 and f3, the knight on e4, and pawns on d5,
             f2, g2 and h4. Black has the king on g8, the queen on c2, the
             rooks on a1 and e8, the bishop on f5, the knights on c4 and g6,
             and pawns on b6, f7, g7 and h7. White to move.
  Line:      30.Nf6+ gxf6 31.Rxe8+ Kg7 32.h5 Rxc1+ 33.Kh2 Qb1.
  Idea:      White wins the exchange, but the rook on a1 and the queen on b1
             make the threats. The lecture says the exchange does not help
             White.
  Source:    "middlegame planning games.pgn", game 118, moves as in the file.
```

### Example 16 · every check drives the king `[C6 L42]`

```text
  Position:  Tolush-Botvinnik, after 35...Qg1. White has the king on g3, the
             queen on b8, the rooks on d4 and e8, the bishop on f3, and pawns
             on d5, f2, g2 and h5. Black has the king on g7, the queen on g1,
             the rook on h1, the bishop on f5, the knights on c4 and g6, and
             pawns on b6, f6, f7 and h7. White to move.
  Line:      36.Rg8+ Kh6 37.Bg4 Qh2+ 38.Kf3 Nce5+ 39.Ke2 Bxg4+.
  Idea:      Every check drives the white king into the open. The queen on g1
             threatens Qh2 mate, and the knights and the bishop join the
             attack.
  Source:    "middlegame planning games.pgn", game 118, moves as in the file.
```

### Example 17 · Every move a check `[C8 L11]`

```text
  Position:  White: Kh2, Qh4, Rg3, Bh5, pawns a2, b2, c3, e4, g2, h3, d6.
             Black: Kh7, Qb6, Rg7, Rg8, pawns a6, b5, c4, e5, g5. White to
             move.
  Line:      1.Bg6+ Kxg6 2.Qxg5+ Kf7 3.Qe7#. The bishop is given on the first
             move, and the queen gives the last two checks alone.
  Idea:      All three white moves are checks, and the first one is the move
             that most players would reject. A king with few squares can be
             chased by checks even after a piece is gone.
  Source:    Resource file, puzzle 9008, Alekhine-Meck 1925. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 18 · Two knights, three checks `[C8 L11]`

```text
  Position:  White: Kg1, Qb1, Re1, Ng3, Ne4, pawns c5, g2, h2. Black: Kg6,
             Qd7, Rf8, Ba8, Nd5, pawns c6, g5, h6. White to move.
  Line:      1.Nf6+ Kxf6 2.Nh5+ Kf7 3.Qh7#. The first knight is taken, the
             second one checks, and the queen mates along the long diagonal.
  Idea:      The checks come from the pieces that look least dangerous. Both
             knights are given or offered, and the queen is the piece that
             mates. List the checks from every piece, not only the queen.
  Source:    Resource file, puzzle 670, Petrosian-Stein 1960. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 19 · The capture that opened the h-file `[C8 L12]`

```text
  Position:  White: Ke1, Qd1, Ra1, Rh1, Bb2, Bd3, Nb1, Ng5, pawns a2, b3, c2,
             d2, e3, f4, g2, h4. Black: Kg8, Qd8, Ra8, Rf8, Be7, Bc8, Nb8,
             Nh5, pawns a7, b7, c5, d5, e6, f7, g6, h7. White to move.
  Line:      1.Qxh5 Bxg5 2.Qxh7+ Kxh7 3.hxg5+ Kg8 4.Rh8#. The queen takes a
             knight, is given, and the rook mates on the file that the queen
             opened.
  Idea:      The first move is a capture, and it gains a knight. The point is
             the open h-file, not the knight: the h-pawn and the rook use it
             two moves later. Look at what the capture opens.
  Source:    Resource file, puzzle 1105, Cook-Mueller 1906. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 20 · Two captures, one mate `[C8 L12]`

```text
  Position:  White: Kg1, Qh5, Rf1, Ng5, Nf6, pawns c4, d5, f2, g2, h3.
             Black: Kh8, Qb8, Ra2, Rf8, Na4, pawns d6, f7, g7, h6. White to
             move.
  Line:      1.Qxf7 Rxf2 2.Qg8+ Rxg8 3.Nf7#. White takes on f7, black takes on
             f2, and the queen is given for the mate on f7.
  Idea:      Both sides capture, and the captures are not the point. The mate
             is on f7, the square White took on the first move. A capture can
             also be the first step of a mating net.
  Source:    Resource file, puzzle 1266, Hebden-Pichon 1990. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 21 · The pawn that pulled the defender `[C8 L13]`

```text
  Position:  White: Kh2, Qd2, Ra8, Rh8, pawns b2, e5, f4, g4, h3. Black: Kg6,
             Qe4, Rb4, Rb7, pawns d5, e6, f7, g7, h6. White to move.
  Line:      1.f5+ exf5 2.Qxh6+ gxh6 3.Rag8#. The pawn check pulls the e6
             pawn to f5, the queen is given for the g-pawn, and the second
             rook mates.
  Idea:      The first move is a pawn check, and its job is to make the mate
             threat work. Giving the queen takes the last defender of g8
             away. A threat that pulls a defender off its square is worth more
             than a check that does not.
  Source:    Resource file, puzzle 909, Bernstein-Kotov 1946. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 22 · Two sacrifices for one square `[C8 L13]`

```text
  Position:  White: Kg1, Qf2, Rf1, Rg6, Bc1, Bc2, pawns b4, c3, d5, g2, h3.
             Black: Kg8, Qc7, Rb8, Rf8, Bd7, Nb7, Ng7, pawns b5, c4, e5, g4.
             White to move.
  Line:      1.Rxg7+ Kxg7 2.Bh6+ Kxh6 3.Qh4+ Kg7 4.Qh7#. The rook and the
             bishop are both given, and the queen mates on h7 with the bishop
             on c2 as its guard.
  Idea:      The king is pulled out and then pushed back, and every move is
             forced. The bishop on c2 protects the mating square, so the
             queen can stand next to the king. Look for the guard before you
             give the pieces.
  Source:    Resource file, puzzle 1422, Nunn-Short 1986. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 23 · The rook given on f7 `[C8 L27]`

```text
  Position:  White: Kh1, Qh5, Rg1, Rf4, Ng5, pawns a4, b3, h4. Black: Kh8,
             Qe5, Rd3, Rd7, Ng6, pawns a6, b6, h7. White to move.
  Line:      1.Rf8+ Kg7 2.Rf7+ Rxf7 3.Qxh7+ Kf8 4.Qxf7#. The rook is given on
             f7, and the queen takes on h7 and then on f7.
  Idea:      The material count stops at the rook and says Black is fine. The
             sting is two moves later: the queen reaches f7 and mates. Play the
             line to its end before you judge the sacrifice.
  Source:    Resource file, puzzle 154, Gonzalez-Pazos 2001. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 24 · Nine moves after the sacrifice `[C8 L27]`

```text
  Position:  White: Kg1, Qe4, Rc6, Rh6, Nf4, pawns a2, b2, e2, f2, g3, h2.
             Black: Ke7, Qd8, Re5, Rb8, Bc7, Bc8, pawns a5, b5, d4, f7. White
             to move.
  Line:      1.Ng6+ fxg6 2.Rh7+ Kf8 3.Qxg6 Rf5 4.Qg7+ Ke8 5.Rh8+ Rf8 6.Rxf8#.
             The knight is given on g6, and the attack runs on for five more
             moves.
  Idea:      Black takes the knight and wins material, and the tail is mate.
             The line is long and every move is a check. A calculation that
             stops at the sacrifice never sees the last move.
  Source:    Resource file, puzzle 816, Kasparov-Gavrikov 1981. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 25 · The rook that was free `[C8 L33]`

```text
  Position:  White: Kh2, Rd7, Nd4, pawns a2, b3. Black: Kf7, Rc7, Be7, pawns
             a7, g6, h7. White to move.
  Line:      1.Rxc7 wins a rook. The bishop on e7 cannot recapture, and it
             cannot move at all: the rook on d7 pins it to the king on f7. In
             the game White played 1.Rd5?? and gave the win away.
  Idea:      The capture is simple and the recapture does not exist. The pinned
             bishop has no legal move, so no line with ...Bd6 exists. Count the
             free piece before the plan, and check which pieces can move.
  Source:    The lecture's own position, sent 10.12.2026, from Ebralidze-
             Ragozin, Tbilisi 1937. FEN checked with python-chess; the bishop
             on e7 has no legal move.
```

### Example 26 · The queen that could be attacked `[C8 L33]`

```text
  Position:  White: Ke1, Qg3, Ra1, Rh1, Bb2, Be2, Nb1, Nh7, pawns a2, b3, c2,
             d2, e5, f4, g2, h2. Black: Ke8, Qd8, Ra8, Rh8, Bh4, Bd7, Nb6,
             Nc6, pawns a7, b7, c5, d5, e6, f5, g7. White to move.
  Line:      1.Bh5+ Ke7 2.Qxh4+ g5 3.Qxg5#. The bishop goes to h5 with check,
             the queen takes the bishop on h4, and the mate comes on g5.
  Idea:      The black bishop on h4 attacks the white queen, and White ignores
             it. A piece that is attacked is not always a piece in danger. Check
             the checks first, and the attacked piece often takes care of
             itself.
  Source:    Resource file, puzzle 1524, Repkova-Vlkovic 2007. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 27 · Three checks on the eighth rank `[C8 L44]`

```text
  Position:  White: Kg1, Qb5, Rf7, pawns a2, b2, e6, g2, h2. Black: Kd8, Rc7,
             Re8, Be7, pawns a7, c5, d4, h4, h6. White to move.
  Line:      1.Qb8+ Rc8 2.Qd6+ Bxd6 3.Rd7#. The queen checks on b8, the rook
             blocks, and the queen gives herself on d6.
  Idea:      Three checks, and the first two exist to pull the defenders onto
             the squares the rook needs. Each one is tested and kept for a
             reason.
  Source:    Resource file, puzzle 10457, Krush-Stefanova 2004. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 28 · The queen on h4 `[C8 L44]`

```text
  Position:  White: Kg1, Qg3, Re1, Bc3, Ng6, pawns a3, b4, c4, g2, h2. Black:
             Kh6, Qd6, Ra8, Re8, Bc6, pawns a7, b7, c7, h7. White to move.
  Line:      1.Qh4+ Kxg6 2.Qg4+ Kf7 3.Qg7#. The queen checks on h4, the king
             takes the knight, and the queen mates on g7.
  Idea:      Each check drives the king to a worse square, and the last one
             mates. The first check is not the mate, and it is still the move
             that wins.
  Source:    Resource file, puzzle 8999, Krasenkow-Nikolenko 1994. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 29 · The knight takes on e6 `[C8 L50]`

```text
  Position:  White: Kb1, Qb4, Rd1, Rh1, Bd3, Nd4, pawns a2, b2, c2, e5, f4,
             g2, h4. Black: Ke8, Qc7, Rc8, Rd8, Bc6, Nd7, pawns a6, b5, d5,
             e6, f7, g7, h6. White to move.
  Line:      1.Nxe6 fxe6 2.Bg6#. The knight takes on e6, the pawn takes it, and
             the bishop mates on g6.
  Idea:      The capture opens the diagonal for the bishop, and the recapture is
             forced. The capture is not only material. It is the first move of
             the mate.
  Source:    Resource file, puzzle 4414, Spraggett-Khedkar 2004. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 30 · The queen takes on h7 `[C8 L50]`

```text
  Position:  White: Kh3, Qh4, Rf1, Rg4, Nf5, pawns e4, f7, g5. Black: Kg6, Qd7,
             Rd2, Rc8, Bf8, pawns a7, c2, d6, e5, h7. White to move.
  Line:      1.Qxh7+ Kxh7 2.g6+ Kh8 3.Rh4+ Bh6 4.Rxh6#. The queen takes on h7
             and is taken, and the pawn and both rooks finish the mate.
  Idea:      The capture starts a forced mate, so the material does not matter.
             The pawn on g6 takes the squares, and the rooks use the h-file.
  Source:    Resource file, puzzle 10418, Anderssen-NN 1866. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 31 · The queen on f2 `[C8 L58]`

```text
  Position:  White: Kg1, Qf3, Rd1, Be6, pawns e3, f4, g5, h3. Black: Kh4, Ra8,
             Rh8, Bc3, pawns a2, b4, d2, f5, g6, h7. White to move.
  Line:      1.Qf2+ Kxh3 2.Qf3+ Kh4 3.Kg2 a1=Q 4.Qh3#. The queen checks on f2,
             the king takes on h3, and the queen mates on h3.
  Idea:      The king is pulled to h3 by the captures, and the mate comes when
             it returns. Black even makes a new queen, and the mate arrives
             first. Every check on the list must be tested.
  Source:    Resource file, puzzle 667, Mohr-Bratovic 2002. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 32 · The bishop on b5 `[C8 L58]`

```text
  Position:  White: Kh2, Qg5, Rh4, Bf1, pawns e5, g2, h3. Black: Ke8, Qc7, Ra3,
             Bd5, pawns a4, e6, f7. White to move.
  Line:      1.Bb5+ Bc6 2.Bxc6+ Qxc6 3.Rh8+ Kd7 4.Qd8#. The bishop checks on
             b5, gives itself for the block, and the rook checks on h8.
  Idea:      Four moves and three checks, and the first one is a piece offer.
             The mate on d8 comes from the queen, after the checks have taken
             the squares.
  Source:    Resource file, puzzle 10426, Ashley-Arnett 1993. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 1 - The Queen On B3 `[C8 L89]` is the same position and line as U031 Example 49 ([U031](../part-04/U031-pin-exploit.md)).
### Example 33 · The knight on f3 `[C8 L89]`

```text
  Position:  White: Kh1, Qe6, Rd1, Rf7, Bh4, Ne5, pawns a4, b2, g2, h2. Black:
             Kh6, Qc8, Rd6, Re8, Nb4, Nd5, pawns a5, c5, e7, g6, h5. White to
             move.
  Line:      1.Nf3 Rxe6 2.Bg5#. The knight goes to f3, the rook takes the queen
             on e6, and the bishop mates on g5.
  Idea:      The quiet knight move is the only check-like move on the list, and
             it takes a square from the king. The bishop mates on g5.
  Source:    Resource file, puzzle 10576, Kaidanov-Petit 1991; first used in
             L55. FEN and line checked with python-chess; mate confirmed.
```

- Example 1 - The Bishop On C5 `[C8 L103]` is the same position and line as U054 Example 26 ([U054](../part-04/U054-quiet-move.md)).
### Example 34 · The rook on f1 `[C8 L103]`

```text
  Position:  White: Kh1, Qh4, Rc1, Bh5, Ng6, pawns a2, c5, d6, g2, h2. Black:
             Kd8, Qb2, Ra8, Bf6, Bc8, Na6, pawns a7, b7, d7, e4, e6. White to
             move.
  Line:      1.Rf1 Nc7 2.Rxf6 Qc1+ 3.Rf1+ Qg5 4.Qxg5+ Ke8 5.Qe7#. The rook
             goes to f1 and takes the bishop, and the queen mates on e7.
  Idea:      The quiet rook move threatens the bishop and the king at once,
             and the queen mates on e7 after the checks. A threat that keeps
             the pieces is the point.
  Source:    Resource file, puzzle 14155, Gormally-Zeidler 1999; first used in
             L82. FEN and line checked with python-chess; mate confirmed.
```

### Example 35 · The pawn on g5 `[C8 L105]`

```text
  Position:  White: Ke3, Rc7, Bc2, Ne5, pawns a2, f4, g4, h2. Black: Kf6, Rc8,
             Bd5, Nd6, pawns a4, e6, g6, h6. White to move.
  Line:      1.g5+ hxg5 2.Ng4#. The pawn checks on g5, the pawn takes it, and
             the knight mates on g4.
  Idea:      The only check is a pawn check, and it mates after the recapture.
             The square the pawn left is the mating square.
  Source:    Resource file, puzzle 10587, Karpov-Bidjukova 1997; first used in
             L55. FEN and line checked with python-chess; mate confirmed.
```

### Example 36 · The queen on f7 `[C8 L105]`

```text
  Position:  White: Kg1, Qh5, Rc1, Re1, Bd3, Ne5, pawns a3, b2, d4, f2, g2, g3.
             Black: Kg8, Qd6, Rc8, Rd8, Bf6, Bb7, Nc7, pawns a7, b5, e6, g7,
             h6. White to move.
  Line:      1.Qf7+ Kh8 2.Ng6+ Kh7 3.Ne7+ Be4 4.Bxe4+ Kh8 5.Qg6 Bxe7
             6.Qh7#. The queen checks on f7, and the mate comes on h7.
  Idea:      The queen check offers her to the king, and the knight takes the
             squares instead. The mate is on the square the king cannot use.
  Source:    Resource file, puzzle 14040, Hodgson-Trevelman 1995; first used in
             L81. FEN and line checked with python-chess; mate confirmed.
```

### Example 37 · The queen on b4 `[C8 L133]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check attacks the defender and opens the diagonal for the mate.
             One move does the work of a threat and a check.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996; first used in
             L57. FEN and line checked with python-chess; mate confirmed.
```

### Example 38 · The queen on b3 `[C8 L133]`

```text
  Position:  White: Kh2, Qg3, Re7, Nh6, pawns f2, g2, h3. Black: Kh8, Qa4, Re8,
             Nh5, pawns a5, b4, g7, h7. White to move.
  Line:      1.Qb3 Qxb3 2.Rxe8+ Qg8 3.Rxg8#. The queen offers herself on b3,
             the queen takes, and the rook mates on g8.
  Idea:      The queen offer attacks the defender and takes her off the line,
             and the rook mates. The candidate square becomes a mate.
  Source:    Resource file, puzzle 1432, Nunn-Miroslaw 1987; first used in L62.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 39 · The rook on h7 `[C8 L171]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The capture in front of the king opens the file, and the last mate
             comes from a pawn. Even the pawn is a mating piece.
  Source:    Resource file, puzzle 6695, Neiman-Miles 1975; first used in L76.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 40 · The queen on b4 `[C8 L171]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The pawn capture on c6 keeps the check and takes a square from the
             king. The mate is on h4.
  Source:    Resource file, puzzle 9006, Kasparov-Topalov 1999; first used in
             L51. FEN and line checked with python-chess; mate confirmed.
```

### Example 41 · The rook on g2 `[C8 L177]`

```text
  Position:  White: Kg1, Qd6, Rd1, Bg3, Nf1, pawns b5, c4, f3, g2, h2. Black:
             Kg8, Qh5, Ra2, Bb7, Ne6, pawns b6, f7, g7, h7. Black to move.
  Line:      1...Rxg2+ 2.Kxg2 Qxf3+ 3.Kh3 Qh5+ 4.Bh4 Ng5+ 5.Kg3 Qf3#. The rook
             takes on g2 and is taken, and the queen mates on f3.
  Idea:      The rook move is a threat on the king, and every reply is taken
             away one by one. The mate is on f3.
  Source:    Resource file, puzzle 617, Dearing-Kunte 1999; first used in L72.
             FEN and line checked with python-chess; mate confirmed.
```

- Example 2 - The Rook On G3 `[C8 L177]` is the same position and line as U054 Example 28 ([U054](../part-04/U054-quiet-move.md)).
### Example 42 · The queen on f7 `[C8 L183]`

```text
  Position:  White: Kg1, Qh5, Rc1, Re1, Bd3, Ne5, pawns a3, b2, d4, f2, g2, g3.
             Black: Kg8, Qd6, Rc8, Rd8, Bf6, Bb7, Nc7, pawns a7, b5, e6, g7,
             h6. White to move.
  Line:      1.Qf7+ Kh8 2.Ng6+ Kh7 3.Ne7+ Be4 4.Bxe4+ Kh8 5.Qg6 Bxe7
             6.Qh7#. The queen checks on f7, the knight comes in, and the queen
             mates on h7.
  Idea:      The checks keep the initiative, so Black never gets a check of his
             own. The mate is on h7.
  Source:    Resource file, puzzle 14040, Hodgson-Trevelman 1995; first used in
             L81. FEN and line checked with python-chess; mate confirmed.
```

### Example 43 · The queen on b4 `[C8 L183]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      Every move is a check, so the enemy never has a move of their own.
             The mate is on h4.
  Source:    Resource file, puzzle 10555, Short-Spassky 1993; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

- Example 1 - The Queen Check On A8 `[C8 L188]` is the same position and line as U031 Example 48 ([U031](../part-04/U031-pin-exploit.md)).
### Example 44 · The rook goes to f1 `[C8 L188]`

```text
  Position:  White: Kh1, Qh4, Rc1, Bh5, Ng6, pawns a2, c5, d6, g2, h2. Black:
             Kd8, Qb2, Ra8, Bf6, Bc8, Na6, pawns a7, b7, d7, e4, e6. White to
             move.
  Line:      1.Rf1 Nc7 2.Rxf6 Qc1+ 3.Rf1+ Qg5 4.Qxg5+ Ke8 5.Qe7#. The rook
             goes to f1, the knight moves, and the queen mates on e7.
  Idea:      The first move is quiet and makes a threat on a loose piece. The
             enemy must answer it, and the queen mates on e7.
  Source:    Resource file, puzzle 14155, Gormally-Zeidler 1999; first used in
             L82. FEN and line checked with python-chess; mate confirmed.
```

### Example 45 · The rook goes to d7 `[C8 L205]`

```text
  Position:  White: Kh1, Rd1, Qh6, pawns a4, b2, c2, e4, h2. Black: Kh8, Qe7,
             Ra7, pawns a6, b7, e5, f7, g4, h7. White to move.
  Line:      1.Rd7 Qe8 2.Qf6+ Kg8 3.Rd8 Qxd8 4.Qxd8+ Kg7. The rook attacks
             the queen, and the queen checks on f6.
  Idea:      The queen on e7 guards f8, so the queen check on f8 was only a
             dream. The rook attack on d7 forces the queen away, the check on
             f6 takes the killer square, and the rook takes on d8. The queen is
             won.
  Source:    Transcript position, board image sent 10.12.2026. FEN and line
             checked with python-chess.
```

- Example 2 - The Bishop On D6 `[C8 L205]` is the same position and line as U023 Example 30 ([U023](../part-03/U023-loose-pieces.md)).
- Example 1 - The Bishop On D6 `[C8 L221]` is the same position and line as U023 Example 30 ([U023](../part-03/U023-loose-pieces.md)).
- Example 2 - The Queen On B3 `[C8 L221]` is the same position and line as U031 Example 49 ([U031](../part-04/U031-pin-exploit.md)).
### Example 46 · The knight on f5 `[C8 L262]`

```text
  Position:  White: Kg2, Qf6, Rd6, Nd4, pawns a2, b4, c5, e3, f2, g3. Black:
             Kg8, Qe8, Re7, Nd8, pawns a6, b7, f7, g6, h5. White to move.
  Line:      1.Nf5 gxf5 2.Qg5+ Kf8 3.Rh6. The knight threatens mate on g7.
             The pawn takes and opens the g-file, the queen checks on g5, the
             king goes to f8, and the rook threatens mate on h8. If black
             checks on c6, the rook takes it and the queen takes on f5.
  Idea:      The knight move did two jobs: it threatened mate and it made the
             pawn take. The queen could not do that alone. Threaten mate with
             the move that also frees a line.
  Source:    Resource file, puzzle id 1141, Lautier v Sokolov, Linares. FEN
             and line checked with python-chess; the moves are legal and the
             position is winning.
```

- Example 2 - The Queen On B3 `[C8 L262]` is the same position and line as U031 Example 55 ([U031](../part-04/U031-pin-exploit.md)).
### Example 47 · the rook moves to c5 `[C8 L285]`

```text
  Position:  White: Kg1, Qb7, Rc7, pawns a2, b2, d4, e3, f2, g2, h2. Black:
             Kh7, Qd7, Rd5, pawns a7, e6, f5, g7, h6. Black to move.
  Line:      1...Rc5.
  Idea:      Rc5 was a major threat based on the weak back row. dxc5 lost to
             Qd1# and Rxd7 lost to Rc1#. The downside drove the calculation
             and found a move no check could.
  Source:    Resource file, puzzle 1477, Surprise rook move. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L285]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 48 · the rook moves to c8 `[C8 L287]`

```text
  Position:  White: Kg1, Qa6, Rc1, Bd2, Nd5, pawns a4, b2, e4, f2, g2, h3.
             Black: Kg8, Qb8, Rb7, Bg7, Ne8, pawns d4, e5, f7, g6, h7. White
             to move.
  Line:      1.Rc8 Qxc8 2.Ne7+ Rxe7 3.Qxc8.
  Idea:      Checks and captures had no spice, but the queen was pinned to the
             rook on c8. Rc8 tapped that downside: Qxc8 lost to Ne7+ Rxe7
             Qxc8. The material plus the outside passed pawn made the
             evaluation favorable.
  Source:    Resource file, puzzle 1484, Unzicker vs Sanchez. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L287]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 49 · the queen moves to h6 `[C8 L297]`

```text
  Position:  White: Kh1, Qg5, Rs b1, f4, pawns b2, c4, e4, f6, g2, h3. Black:
             Kh8, Qc2, Rs a8, f8, pawns a6, c5, d6, f7, g6, h7. White to move.
  Line:      1.Qh6 Qxb1+ 2.Kh2 Rg8 3.Qxh7+ Kxh7 4.Rh4#.
  Idea:      Qh6 threatened mate in one on h7. Qxb1+ lost to Kh2 Rg8 Qxh7+
             Kxh7 Rh4#. The king was in a cage, so the major threat was
             stronger than any check.
  Source:    Resource file, puzzle 1567, Bronstein vs Keres. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L297]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 50 · the bishop checks on h6 `[C8 L337]`

```text
  Position:  White: Kg1, Qf6, Bg5, pawns f2, g2, h4. Black: Kh7, Qd7, Bd5,
             pawns a7, b5, e6, f7, g6, h5. White to move.
  Line:      1.Bh6 Kxh6 2.Qh8#.
  Idea:      Bh6 threatened mate in one. Kxh6 Qh8# mated. The king was in a
             cage.
  Source:    Resource file, puzzle 10566, Danielian vs Brodsky. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L337]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 51 · the knight checks on g5 `[C8 L348]`

```text
  Position:  White: Kg1, Rd3, Ne6, pawns a3, b4, e3, f2, g2, h2. Black: Kh8,
             Rd7, Nd6, pawns a6, b7, c6, e5, g7, h7. White to move.
  Line:      1.Ng5 Kg8 2.Ne4.
  Idea:      Ng5 set up two threats (Ne4 and Rxd6). Kg8 Ne4 won material. Rd8
             lost to Rxd6. The king was in a cage.
  Source:    Resource file, puzzle 14041, Hodgson vs Shaw. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L348]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).

## Where each part comes from

- `[C5 L17]` Lecture on the three checks used during calculation, 12/9/2026. Point 7 is Kotov's rule (Think Like a Grandmaster, 1971); the positions come from the level 5 file.
- `[C5 L19]` Lecture on Anderssen's Immortal Game (London, 1851; quoted in Blade Runner), 12/9/2026. The game is not in the puzzle files; both examples are level 7 puzzles that use the same method.
- `[C5 L29]` Lecture on Petrosian against Spassky, 12/9/2026. The position is not in the puzzle files; both examples are level 7 puzzles with a short list of checks.
- `[C5 L50]` Lecture on the order of forcing moves, 12/9/2026. The examples are level 9 puzzles; the lecture's position is not in the files.
- `[C5 L65]` Lecture on checks as the engine of a combination, 12/9/2026. The examples are level 5 puzzles; the lecture's games are not in the files.
- `[C5 L66]` Lecture on a combination made only of checks, 12/9/2026. The examples are level 5 puzzles; the lecture's game is not in the files.
- `[C5 L71]` Lecture on captures, 12/9/2026. The examples are level 5 puzzles; the lecture's positions are not in the files.
- `[C6 L42]` Lecture 2 of the middle game planning course. The game is game 118 of "middlegame planning games.pgn", Tolush-Botvinnik, 23rd Moscow Championship 1943; the lecture says 1943 23rd Moscow Championship. Both examples use it.
- `[C8 L11]` Transcript: the lecture on checking all checks, sent 10.12.2026. Its example (bishop h7, rook f8, bishop takes d5, then queen d8) is described with spoken moves and no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 9008 and 670). Each FEN and each line was run through python-chess.
- `[C8 L12]` Transcript: the lecture on checking all captures, sent 10.12.2026. Its example (queen takes f2, then knight g3, rook h6 and rook h1 mate) has no position in the transcript, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1105 and 1266). Each FEN and each line was run through python-chess.
- `[C8 L13]` Transcript: the lecture on checking all major threats, sent 10.12.2026. Its three examples (rook a8 and queen takes f7; the interference on f8; a queen on g8) are described with spoken moves and no positions, so they are not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 909 and 1422). Each FEN and each line was run through python-chess.
- `[C8 L27]` Transcript: the lecture on stings in the tail, sent 10.12.2026. Its game, Fischer-Byrne, US Championship 1963, is described in spoken moves with no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 154 and 816). Each FEN and each line was run through python-chess.
- `[C8 L33]` Transcript: the lecture on a grandmaster's miscalculation, sent 10.12.2026. Its position is the one in the transcript, and it is also puzzle 183 in the resource file chesscalculaitoncourse-exercises.pgn.txt (Ebralidze-Ragozin, Tbilisi 1937). The FEN was checked with python-chess: the bishop on e7 is pinned and has no legal move. The second example is puzzle 1524 from the same file, and its line was run through python-chess.
- `[C8 L44]` Transcript: the lecture on three checks, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10457 and 8999). Each FEN and each line was run through python-chess.
- `[C8 L50]` Transcript: the lecture with no checks and the queen capture on a6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 4414 and 10418). Each FEN and each line was run through python-chess.
- `[C8 L58]` Transcript: the lecture on the four checks on b1, a1, b2 and a3, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 667 and 10426). Each FEN and each line was run through python-chess.
- `[C8 L89]` Transcript: the lecture on the checks on f2, f1 and the capture on f3, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1432, first used in L62. Example 2 repeats puzzle 10576, first used in L55.
- `[C8 L103]` Transcript: the lecture on the threat of a mate in one, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 6695, first used in L76. Example 2 repeats puzzle 14155, first used in L82.
- `[C8 L105]` Transcript: the lecture on the only check, the queen capture on e6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 10587, first used in L55. Example 2 repeats puzzle 14040, first used in L81.
- `[C8 L133]` Transcript: the lecture on the queen move to g5, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9097, first used in L57. Example 2 repeats puzzle 1432, first used in L62.
- `[C8 L171]` Transcript: the lecture on the checks on g8, g7 and the pawn capture on g7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 6695, first used in L76. Example 2 repeats puzzle 9006, first used in L51.
- `[C8 L177]` Transcript: the lecture on the rook move to a1, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 617, first used in L72. Example 2 repeats puzzle 632, first used in L74.
- `[C8 L183]` Transcript: the lecture on the queen check on e8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14040, first used in L81. Example 2 repeats puzzle 10555, first used in L52.
- `[C8 L188]` Transcript: the lecture on the bishop move to g8 and the mate threat on h7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14011, first used in L73. Example 2 repeats puzzle 14155, first used in L82.
- `[C8 L205]` Transcript: the lecture on the checks on d8, g7, f8 and f6 and the rook move to d7, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 14379, first used in L73.
- `[C8 L221]` Transcript: the lecture on the queen capture on e1 and the knight capture on f5, sent 10.12.2026. The board image sent with it could not be matched to the spoken line, so no example is taken from it: see CONTRARY. Example 1 repeats puzzle 14379, first used in L73. Example 2 repeats puzzle 1432, first used in L62.
- `[C8 L262]` Transcript: the lecture on the threat of mate in one, sent 10.12.2026. The user gave puzzle id 1141, and Example 1 is that puzzle.
- `[C8 L285]` Transcript: the lecture on the weak back row, the major threat on c5 and the opponent's downsides, sent 10.12.2026. The user gave puzzle id 1477, and Example 1 is that puzzle.
- `[C8 L287]` Transcript: the lecture on major threats, rook c8 and the downside on c8, sent 10.12.2026. The user gave puzzle id 1484, and Example 1 is that puzzle.
- `[C8 L297]` Transcript: the lecture on queen h6, major threat mate in one and queen takes h7, sent 10.12.2026. The user gave puzzle id 1567, and Example 1 is that puzzle.
- `[C8 L337]` Transcript: the lecture on bishop h6, queen h8 and the major threat, sent 10.12.2026. The user gave puzzle id 10566, and Example 1 is that puzzle.
- `[C8 L348]` Transcript: the lecture on knight g5, major threat and knight e4, sent 10.12.2026. The user gave puzzle id 14041, and Example 1 is that puzzle.

