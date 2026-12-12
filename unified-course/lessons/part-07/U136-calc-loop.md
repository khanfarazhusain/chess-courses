# U136 · The calculation loop: few candidates, then try to break them

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U006](../part-01/U006-en-passant.md) En passant, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U011](../part-01/U011-castling.md) Castling, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](../part-04/U026-what-tactic.md) What a tactic is, and why tactics decide games, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U042](../part-04/U042-overload.md) The overloaded defender, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U097](../part-06/U097-principles-first.md) Why principles come before memorisation, and how the rules are shortcuts, [U100](../part-06/U100-centre.md) The centre: occupy it or control it from a distance, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U118](U118-calc-stakes.md) Lower the stakes of your errors; know when the position is critical, [U121](U121-calc-when-eval.md) Evaluate at the right moment: quiet positions and the horizon, [U122](U122-candidate-order.md) The candidate order: checks, then captures, then threats, [U128](U128-lock-king.md) Lock the king: cages and locking moves

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *passed pawn* → [U168](../part-09/U168-passed-pawns.md); *luft* → [U197](../part-10/U197-luft.md).

**Merges 8 source lessons:** C1 L45 *The Calculation Loop: Few Candidates, Then Try To Break Them*; C5 L18 *New Opportunities On Every Half Move*; C7 RE *Rules E. The Calculation Protocol*; C9 L4 *Count Only The Logical Moves*; C9 P2 *Find The Best Move, Then Check The Answers*; C9 P4 *Find The Forcing Move In Five Game Positions*; C9 P5 *Calculate Five Positions With The Pieces*; C9 P6 *Calculate Five More Positions, And Name The Idea*

## Key rules

- Do not calculate for sixteen pieces. `[C1 L45]`
- Two to four candidates, not sixteen. `[C1 L45]`
- Order them most forcing first. `[C1 L45]`
- The first candidate is your baseline. `[C1 L45]`
- Spend 60 per cent of the time trying to break your own move. `[C1 L45]`
- Stop only at a quiet position. `[C1 L45]`
- At every ply ask two questions. `[C1 L45]`
- Lock an evaluation once. `[C1 L45]`
- Freeze the background. `[C1 L45]`
- Two modes, one clock. `[C1 L45]`
- Priority 1 is the king ring. `[C1 L45]`
- The router is one page, run every turn. `[C1 L45]`
- Every half move creates a new opportunity. `[C5 L18]`
- A square you vacate can be the point. `[C5 L18]`
- A pawn advance can support one you did not have. `[C5 L18]`
- A trade can give your king a safe home. `[C5 L18]`
- An opportunity that appears is not always the one you want. `[C5 L18]`
- A new opportunity is a candidate, not a move. `[C5 L18]`
- Ask three questions before the line (aagaard). `[C5 L18]`
- A key moment is a moment that deserves time. `[C7 RE]`
- Candidate moves in a fixed order. `[C7 RE]`
- Visualize one more move. `[C7 RE]`
- Verify before you let go. `[C7 RE]`
- If the line fails or the clock is low, play the safe move. `[C7 RE]`

## The concept, point by point

1. DO NOT CALCULATE FOR SIXTEEN PIECES. The active set is small: the two kings, everything that can give check, every loose or overloaded piece, every pawn in contact, and every slider aimed at his king. Locked pawns and rooks behind closed files are ignored (L35 [→U024]). `[C1 L45]`
2. THE ORDER IS KINGS FIRST, THEN LOOSE PIECES, THEN THE PAWNS IN CONTACT, THEN THE ALIGNED SLIDERS, then your own worst piece - and in the endgame the kings and the passers come back to the front (L17 [→U023], L31 [→U140]). `[C1 L45]`
3. TWO TO FOUR CANDIDATES, NOT SIXTEEN. Write them down before you calculate: six or more means you have not yet decided what the position is about (L34 [→U229], L43 [→U199]). `[C1 L45]`
4. ORDER THEM MOST FORCING FIRST - checks, captures, threats. A forcing line answers back with something concrete and gives a baseline to judge the quiet moves against (L19 [→U022]). `[C1 L45]`
5. THE FIRST CANDIDATE IS YOUR BASELINE: calculate it to a quiet position, remember the score, and hold it. The others must beat it, not merely look prettier (L34 [→U229]). `[C1 L45]`
6. SPEND 60 PER CENT OF THE TIME TRYING TO BREAK YOUR OWN MOVE. Hunt his quiet defence - a retreat, a block, a counter-sacrifice - rather than a flashy refutation, because the quiet defence is what humans miss (L63 [→U196]). `[C1 L45]`
7. STOP ONLY AT A QUIET POSITION: while a capture, a check or a pawn one square from promotion is pending, the evaluation is worthless (L38 [→U045], L85 [→U052]). This is the quiescent position, the one worth scoring: a transposition checkpoint, reused and never recalculated. `[C1 L45]`
8. AT EVERY PLY ASK TWO QUESTIONS: what did the piece stop defending on the square it left, and what does it attack or block on the square it reaches (L35 [→U024], L80 [→U036]). `[C1 L45]`
9. LOCK AN EVALUATION ONCE. If two lines arrive at the same position, judge it once and reuse the verdict instead of recalculating it (L34 [→U229]). `[C1 L45]`
10. ONCE QUEENS ARE OFF THE KING JOINS THE FRONT RANK of the calculation: the king and the passed pawns are then the forcing pieces (L59 [→U053], L61 [→U206]). `[C1 L45]`
11. FREEZE THE BACKGROUND. Hold still, in your head, every piece that cannot move - locked pawns, rooks behind closed files, the wing you are not playing on - and track only the three to five pieces that do move. A board carried as sixteen pieces is a board misread; the same board carried as five is one you can actually see (L35 [→U024]). `[C1 L45]`
12. MATCH THE DEPTH TO THE LEVEL, because depth is a budget: 400-1000 priorities 1-2, to 1-2 ply 1000-1400 priorities 1-3, to 2-3 ply 1400-2000 priorities 1-5, to 3-5 ply 2000-3000 priorities 1-6, to 5-8 ply at critical nodes only Below the band you blunder; far above it you burn the clock on a position you had already judged (L43 [→U199]). `[C1 L45]`
13. PROBLEM DENSITY: between two equal moves, play the one that forces the most consecutive only-moves from him. A move that leaves him one good answer is worth more than a move that leaves him five, because his error rate is per decision, not per position (L22 [→U101], L43 [→U199]). This is L121 [→U230] point 7 with a number attached. `[C1 L45]`
14. TWO MODES, ONE CLOCK. Fast intuition below a threshold - one look, a safe move, no calculation - and deep search only at the crossroads: the three or four moves a game where the position changes shape. In his time trouble (clock under 45 seconds) keep queens and knights on and the position complicated; in yours, simplify and take the safe move (L86 [→U057], L121 [→U230]). `[C1 L45]`
15. PRIORITY 1 IS THE KING RING: the eight squares round either king, every piece aimed at one of them, and the back-rank guards and luft squares behind the king. That ring is what you calculate first, before material and before structure (L35 [→U024], L29 [→U107]). `[C1 L45]`
16. THE ROUTER IS ONE PAGE, RUN EVERY TURN: safety first, then tactics, then the clock, then the evaluation state, then the phase default. Each step stops the scan when it fires; you only fall through when nothing above it is true (L35 [→U024], L43 [→U199], L121 [→U230]). `[C1 L45]`
17. EVERY HALF MOVE CREATES A NEW OPPORTUNITY. Track them while you calculate: the board after your move is a different board. `[C5 L18]`
18. A SQUARE YOU VACATE CAN BE THE POINT. A piece that leaves a square hands that square to the next piece. `[C5 L18]`
19. A PAWN ADVANCE CAN SUPPORT ONE YOU DID NOT HAVE. One push can make a second push possible and open a new file. `[C5 L18]`
20. A TRADE CAN GIVE YOUR KING A SAFE HOME. Castling with check is the clearest case: the exchange puts his king on a worse square. `[C5 L18]`
21. AN OPPORTUNITY THAT APPEARS IS NOT ALWAYS THE ONE YOU WANT. Keep the old plan in view while you check the new one. `[C5 L18]`
22. A NEW OPPORTUNITY IS A CANDIDATE, NOT A MOVE. Calculate it before it goes on the board. `[C5 L18]`
23. ASK THREE QUESTIONS BEFORE THE LINE (AAGAARD). Jacob Aagaard's three questions are: where are the weaknesses, which piece is worst placed, and what is his idea? `[C5 L18]`
24. A KEY MOMENT IS A MOMENT THAT DESERVES TIME. The triggers: you do not know what to play; several captures exist; a piece is aligned with another; a threat exists against you; the opponent played something unexpected; the position just changed; you are about to give material. `[C7 RE]`
25. INTUITION FIRST. Say the move your eye likes and test it. If it holds, play it fast. `[C7 RE]`
26. QUICK INVENTORY. Loose pieces, alignments, the exposed king, your most active piece, your weakest pawn. `[C7 RE]`
27. CANDIDATE MOVES IN A FIXED ORDER. Checks, then captures, then threats, then one safe move. `[C7 RE]`
28. CALCULATE THE MOST FORCING CANDIDATE FIRST and compare it with the safe move. Two or three moves deep is enough. `[C7 RE]`
29. VISUALIZE ONE MORE MOVE. See his best reply and describe the position after it before you play. `[C7 RE]`
30. VERIFY BEFORE YOU LET GO. His checks, then his captures, then his threats, before you touch the piece. `[C7 RE]`
31. IF THE LINE FAILS OR THE CLOCK IS LOW, PLAY THE SAFE MOVE. A safe move is a decision, not a defeat. `[C7 RE]`
32. Think about the position in general first, then calculate. You are not a computer, so you cannot calculate every legal move. `[C9 L4]`
33. Calculate only the logical moves: the attacking moves first, then the moves that follow the base principles of the game. `[C9 L4]`
34. If a candidate does not force the opponent back, stop the line. An attacking move makes the opponent defend; a move he answers with a move forward is not an attacking move. `[C9 L4]`
35. When a candidate move has several answers, list all of them before you calculate any of them. Otherwise you forget one. `[C9 L4]`
36. Calculate the forcing lines first, because their replies are nearly fixed: checks, then captures, then attacks. `[C9 L4]`
37. Judge the final position of every forcing line and keep the judgement. Compare the judgements at the end, not the moves. `[C9 L4]`

## Process: how to apply it

1. List the attacking moves first and drop the ones that give the opponent a move forward. `[C9 L4]`
2. List every answer to the move you keep, before you calculate. `[C9 L4]`
3. Start with the forcing answers: checks, then captures, then attacks. `[C9 L4]`
4. Play each forcing line to the point where no forcing move remains. `[C9 L4]`
5. Judge that last position and write the judgement in one line. `[C9 L4]`
6. Compare the written judgements and take the best final position. `[C9 L4]`
7. The task gives five games. In each one a position is marked. Find the best move for the side to play and calculate the follow-up. Write your move and your line on paper. Then read THE SOLUTIONS below and compare. `[C9 P2]`
8. Open the game and play to the marked position. Do not read the solution block. `[C9 P2]`
9. Write three things on paper: the threat of the opponent, your candidate moves in the order check, capture, attack, and your best move with the line. `[C9 P2]`
10. Set a limit of 20 minutes for each position. At 20 minutes, write your move even if the line is not finished. `[C9 P2]`
11. Now read the solution. Mark the candidate you did not see and the answer of the opponent you did not count. `[C9 P2]`
12. One game a day. Keep the sheet of misses and read it again before the next game. `[C9 P2]`
13. Five more games carry a marked position. The winner moves first in each one. Find the move, calculate the line, and write it down. Then check the answer. `[C9 P4]`
14. Play the game to the marked position. The winner moves first, as the task says. Do not read the solution. `[C9 P4]`
15. Write the candidate moves and the number of good answers after each one. `[C9 P4]`
16. Choose the move with the fewest good answers and write the line. `[C9 P4]`
17. Read the solution. Mark every answer of the opponent that you did not count. `[C9 P4]`
18. Do one game a day. In game 5, note the start position: the opening is already over, so the plan comes first. `[C9 P4]`
19. Five positions, no game names. Find the best move and calculate the lines. You may move the pieces on the board while you calculate. Write the candidate moves before you touch a piece. `[C9 P5]`
20. Five positions. Find the best move and the line. This time, also name the tactical idea in one word: mate, fork, pin, discovered check, or promotion. You may move the pieces. `[C9 P6]`

## Tips

1. A move that goes back breaks the principle of maximum activity; do not calculate it. `[C9 L4]`
2. The most forward move is usually the strongest candidate. `[C9 L4]`
3. A capture that only releases the tension usually gains nothing. `[C9 L4]`
4. Forcing lines are short; a quiet move needs a long calculation, so leave it for last. `[C9 L4]`

## When to use it

1. Name the two or three candidate moves out loud before you touch a piece: the position you cannot describe is the position you calculate badly (L43 [→U199]). `[C1 L45]`
2. Calculate the most forcing candidate first, then prune the next one the moment a single clear refutation appears - the first refutation is the whole answer (L34 [→U229]). `[C1 L45]`
3. Before you play, ask what your move stops defending. Half of all blunders are a piece leaving a square it was quietly guarding (L35 [→U024]). `[C1 L45]`
4. In an endgame the loop is shorter but stricter: pawn races and king routes are calculated to the last tempo (L6 [→U018]). `[C1 L45]`
5. When your move empties a square, ask which piece wants it. `[C5 L18]`
6. When one pawn advance opens another, count the second push. `[C5 L18]`
7. When a trade leaves his king on a bad square, look for the check. `[C5 L18]`
8. When a new idea appears in the line, finish the old line first. `[C5 L18]`
9. The position is sharp and the clock is short: take the forcing candidates first. `[C9 L4]`
10. A candidate has many answers: list them all, then calculate the forcing ones. `[C9 L4]`
11. A line ends with no check and no capture: judge it there and stop. `[C9 L4]`
12. Your opponent's last move looks passive: look for a counter-blow of your own. `[C9 L4]`
13. Before you look for your move, ask what the opponent wants to do (L6 [→U233]). In game 5 the answer is the rook on c3: it cuts the white king off. `[C9 P2]`
14. List the candidate moves in the order of L5 [→U181]: checks first, then captures, then attacks. Scan every piece, from the king to the pawns. `[C9 P2]`
15. Calculate each candidate to the end of the forcing line. Write the evaluation of the end position in one word: winning, better, equal. `[C9 P2]`
16. Compare the words and play the best one. If two moves are equal, take the one that keeps the most pieces active (L2 [→U098]). `[C9 P2]`
17. Check your answer against the file. When they differ, ask one question: which candidate move did I not see? `[C9 P2]`
18. Use the counting rule of L4 [→U136]: an opponent can answer only with the moves that are legal and useful. Count them, then choose the move that leaves the fewest good answers. `[C9 P4]`
19. Calculate the forcing moves in this order: check, capture, attack. Say the number of answers after each one. `[C9 P4]`
20. In a quiet position, look for the move that improves your worst piece (L2 [→U098]). A forcing move that wins nothing only helps the opponent. `[C9 P4]`
21. Write the line to the last forcing move. Then evaluate the end position before you look at the answer. `[C9 P4]`
22. For every miss, write one sentence: the piece I forgot, or the answer I did not count. `[C9 P4]`
23. Say if the position is tactical. If the pieces attack each other, you calculate; if not, you think in plans first (L4 [→U136]). `[C9 P5]`
24. Write every candidate move. Do not judge them yet. A move that looks bad still goes on the list. `[C9 P5]`
25. Calculate the most forcing move first, and calculate it to the end of the checks and captures. Then the next one. `[C9 P5]`
26. If a line wins, stop. Do not spend time on the other candidates. This is the time rule of L4 [→U136]. `[C9 P5]`
27. Each position has a maximum of 20 minutes. If the move is not there, read the solution and find the step you missed. `[C9 P5]`
28. Find the threat of the opponent first. In position 5 White threatens Bf7 and Qf8 mate, so Black must give a check or take something. `[C9 P6]`
29. List the forcing moves of both sides. A position with many pieces needs the scan of every piece (L5 [→U181]). `[C9 P6]`
30. Take the forcing move that leaves the opponent the fewest answers. Count the answers, as in L4 [→U136]. `[C9 P6]`
31. Name the idea at the end of the line. A named idea is easy to find again in your own games. `[C9 P6]`
32. In position 5, note that 4...Rxd8 is legal only because the bishop has already left c8. Check the square of the piece you move. `[C9 P6]`

## Limits, exceptions and contrary cases

1. The loop costs time. In time trouble, or on a routine manoeuvre with two equal moves, cut it short: safe move, no forks, no back-rank surprises, and save the deep search for the critical crossroads (L43 [→U199]). A calculation that never ends is not a calculation, it is clock burn. `[C1 L45]`
2. Chasing every new square loses the thread. The board changes at every move, and most new squares are harmless; keep track of the few that touch his king or his loose pieces. `[C5 L18]`
3. The method fails when the position holds no forcing move. In a quiet position the list of checks, captures and attacks is empty and the right move is a slow improving one. The second example shows the same limit from the other side: 25...Qd8 was the forcing reply, and the quiet 25...Qf7 lost to 26.Bc5, but only because the quiet move allowed a forcing answer. `[C9 L4]`

## Extended material

### The Task And The Resource (C9 P2)

- Task 2 of the course. The moves, the answer and the line of every game are printed in this file. The games:
1. Sulejmanova - Smirnov, Geller Memorial 2007, round 5: 0-1.
2. Nimzowitsch - Capablanca, 1914: 0-1.
3. Smirnov - Stolarczyk, Gdansk 2008, round 8: 1-0.
4. Capablanca - Hodges, 1916: 1-0.
5. Golovlev - Smirnov, Geller Memorial 2007: 0-1. The printed answer for game 5 stops at 26...Rc3. The task game goes on to 28...Rxd5. Use the task game for the line.
- THE GAMES, IN FULL (no other file is needed)
1. Sulejmanova Ava (RUS) - Smirnov Igor, 2007: 0-1. 1.e4 d5 2.exd5 Nf6 3.c4 c6 4.d4 cxd5 5.Nc3 g6 6.Nf3 Bg7 7.cxd5 O-O 8.Bc4 Nbd7 9.O-O Nb6 10.Qb3 Bf5 11.Bg5 Ne4 12.Rfe1 Nxg5 13.Nxg5 Rc8 14.Bf1 e5 15.Nxf7 Rxf7 16.dxe5 Rxc3 17.bxc3 Qxd5 18.Qb4 Bf8 19.Qh4 Be7 20.Qg3 Be6 21.Kh1 Qd2 22.f3 Qxc3 23.Rac1 Qd2 24.Bb5 Qb4 25.Rb1 Qf4 26.a4 Qxg3 27.hxg3 Bc5 28.Kh2 a6 29.Rec1 Be3 30.Rc3 Bd4 31.Rd3 Bf5 32.Rxd4 Bxb1 33.e6 Re7 34.Bd7 Bf5 35.Rb4 Nxd7
2. Nimzowitsch Aaron - Capablanca Jose Raul (CUB), 1914: 0-1. 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.Bb5 d6 5.d4 Bd7 6.Bxc6 Bxc6 7.Qd3 exd4 8.Nxd4 g6 9.Nxc6 bxc6 10.Qa6 Qd7 11.Qb7 Rc8 12.Qxa7 Bg7 13.O-O O-O 14.Qa6 Rfe8 15.Qd3 Qe6 16.f3 Nd7 17.Bd2 Ne5 18.Qe2 Nc4 19.Rab1 Ra8 20.a4 Nxd2 21.Qxd2 Qc4 22.Rfd1 Reb8 23.Qe3 Rb4 24.Qg5 Bd4+ 25.Kh1 Rab8 26.Rxd4 Qxd4 27.Rd1 Qc4 28.h4 Rxb2 29.Qd2 Qc5 30.Re1 Qh5 31.Ra1 Qxh4+ 32.Kg1 Qh5 33.a5 Ra8 34.a6 Qc5+ 35.Kh1 Qc4 36.a7 Qc5 37.e5 Qxe5 38.Ra4 Qh5+ 39.Kg1 Qc5+ 40.Kh2 d5 41.Rh4 Rxa7
3. Smirnov Igor - Stolarczyk Adam (POL), 2008: 1-0. 1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.f4 Bg7 5.Nf3 c5 6.Bb5+ Bd7 7.Bxd7+ Nfxd7 8.d5 Qa5 9.O-O b5 10.e5 O-O 11.e6 fxe6 12.Qe2 e5 13.Nxb5 Na6 14.Bd2 Qb6 15.c4 Nb4 16.fxe5 Rxf3 17.Qxf3 Nxe5 18.Qe4 Nbd3 19.b3 a6 20.Nc3 Qb7 21.Rad1 a5 22.Nb5 a4 23.Bc3 Nb4 24.a3 Na6 25.bxa4 Nc7 26.Rb1 Qc8 27.Nxc7 Qxc7 28.a5 Qc8 29.h3 Qa6 30.Rb5 Re8 31.Bxe5 Bxe5 32.Qg4 Qa8 33.Qd7 Bd4+ 34.Kh1 Rf8 35.Qe6+ Kh8 36.Rxf8+ Qxf8 37.Rb1 Be5 38.a6 Qf4 39.Rb8+ Kg7 40.Qxe7+
4. Capablanca Jose Raul (CUB) - Hodges Albert, 1916: 1-0. 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Nxe4 6.d4 b5 7.Bb3 d5 8.dxe5 Be6 9.c3 Be7 10.Nbd2 Nc5 11.Bc2 d4 12.Ne4 dxc3 13.Nxc5 Bxc5 14.Be4 Qd7 15.bxc3 Rd8 16.Qxd7+ Bxd7 17.Rd1 Nb8 18.Nd4 Be7 19.Be3 O-O 20.Rd2 c5 21.Nb3 Rc8 22.Rad1 Bg4 23.f3 Be6 24.f4 g6 25.h3 c4 26.Nd4 Bc5 27.Kf2 Bd7 28.Nc2 Bxe3+ 29.Kxe3 Bc6 30.Rd6 Rc7 31.Nb4 Bxe4 32.Kxe4 a5 33.Nd5 Ra7 34.a3 Na6 35.Rc6 Rb8 36.Nf6+ Kg7 37.Rdd6 b4 38.axb4 axb4 39.Rxa6 Rc7 40.Rab6
5. Golovlev Nikolaj (UKR) - Smirnov Igor, 2007: 0-1. 1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.e3 O-O 5.Bd3 d5 6.a3 Bxc3+ 7.bxc3 dxc4 8.Bxc4 c5 9.Nf3 Qc7 10.Qc2 b6 11.Bd3 cxd4 12.cxd4 Qxc2 13.Bxc2 Ba6 14.Bb2 Nc6 15.Rc1 Rac8 16.h3 Na5 17.Ne5 Nd5 18.Kd1 f6 19.Nd3 Nc4 20.e4 Nxb2+ 21.Nxb2 Nc3+ 22.Kd2 Ne2 23.Bd3 Nxc1 24.Bxa6 Nb3+ 25.Ke3 Rc3+ 26.Nd3 Rd8 27.d5 exd5 28.exd5 Rxd5

### The Solutions (C9 P2)

- The last move of each game, checked by replay. Read this block only after your own work.
1. Sulejmanova - Smirnov: 35...Nxd7. The bishop on d7 falls, and with it the game.
2. Nimzowitsch - Capablanca: 41...Rxa7. The a-pawn falls, and the white rook on h4 comes too late.
3. Smirnov - Stolarczyk: 40.Qxe7+. The check wins the bishop on e5, and Black resigned.
4. Capablanca - Hodges: 40.Rab6. The second rook joins the attack and Black resigned.
5. Golovlev - Smirnov: 28...Rxe2. The exchange opens the d4 pawn, and 29.Rxe2 Nxd4 wins it.

### What You Learn (C9 P2)

- The solution is a mirror of your thinking. A missed move is a missed step, not bad luck.

### The Task And The Resource (C9 P4)

- Task 4 of the course. The moves, the answer and the line of every game are printed in this file. The games:
1. Stopkin - Smirnov, 2007: 0-1.
2. Smirnov - Kislinsky, 2007: 1-0.
3. Smirnov - Alqasem, 2006: 1-0.
4. Frhat - Smirnov, 2006: 0-1.
5. Smirnov - Computer, 2008: 1-0. The fifth game starts from a position, not from move one.
- THE GAMES, IN FULL (no other file is needed)
1. Stopkin Vladimir (UKR) - Smirnov Igor, 2007: 0-1. 1.Nf3 Nf6 2.g3 d5 3.Bg2 e6 4.O-O Be7 5.d3 c5 6.Nbd2 Nc6 7.e4 b6 8.Re1 Bb7 9.e5 Nd7 10.Nf1 g5 11.h3 h5 12.N1h2 Rg8 13.g4 hxg4 14.Nxg4 Qc7 15.c3 O-O-O 16.a3 f5 17.exf6 Nxf6 18.Rxe6 Nxg4 19.hxg4 Qd7 20.Qe2 Rde8 21.Nh2 Bd6 22.Rxe8+ Rxe8 23.Qd1 Rh8 24.Nf1 Ne5 25.Bxg5 Nxg4 26.f4 Nh6 27.Qf3 Nf7 28.Re1 Kb8 29.Re2 Qf5 30.Ng3 Qg6 31.Qg4 Nxg5 32.fxg5 Bc8 33.Qf3 Qxg5
2. Smirnov Igor - Kislinsky Alexey, 2007: 1-0. 1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 g6 5.Nc3 Bg7 6.Be3 Nf6 7.Bc4 O-O 8.Bb3 d6 9.f3 Bd7 10.h4 h5 11.Qd2 Rc8 12.O-O-O Ne5 13.Bg5 Rc5 14.f4 Neg4 15.e5 dxe5 16.fxe5 Rxe5 17.Nf3 Rc5 18.Rhe1 Rc8 19.Bxf6 Nxf6 20.Ne5 Kh7 21.Nxd7 Bh6 22.Nxf6+ exf6 23.Qxh6+ Kxh6 24.Rxd8 Rcxd8 25.Re7 Rd4 26.g3 Rfd8 27.Bxf7 b5 28.Re1 b4 29.Nd1 Rg4 30.Re3 Rgd4 31.Nf2 a5 32.Re2 a4 33.c3 R4d7 34.Be8 Rc7 35.Bxa4 bxc3 36.Kc2 cxb2+ 37.Kxb2 f5 38.Bc2 Rb7+ 39.Kc1 Ra7 40.a4 Rc8 41.Kd2 Rac7 42.Bd3 Rc1 43.Re1 R1c5 44.Re6 Rd8 45.Nh3 Rc4 46.Nf4 Rxa4 47.Rxg6+ Kh7 48.Rg5 Re8 49.Rxh5+ Kg7 50.Rg5+ Kh6 51.Rh5+ Kg7 52.Rxf5 Ra2+ 53.Kc3 Ra3+ 54.Kb4 Rea8 55.Rd5 Kf6 56.Kc5 Ke7 57.Re5+ Kf6 58.Rf5+ Kg7 59.Kd4
3. Smirnov Igor - Mohannad Alqasem (JOR), 2006: 1-0. 1.e4 e5 2.Nf3 Nf6 3.d4 Nxe4 4.Bd3 d5 5.Nxe5 Nd7 6.Nxd7 Bxd7 7.O-O Bd6 8.Nc3 Nxc3 9.bxc3 O-O 10.Qh5 f5 11.Re1 Qf6 12.Qf3 f4 13.Qxd5+ Kh8 14.Qxb7 Qh4 15.Bd2 Rab8 16.Qd5 Rf6 17.g3 Qh3 18.Qg2 Qh5 19.gxf4 Bg4 20.Rab1 Rbf8 21.Rb5 c5 22.dxc5 Bxf4 23.Bxf4 Rxf4 24.Rb4 Bf3 25.Qg3 g5 26.Re7 h6 27.Bf1 Bc6 28.Rxf4 Rxf4 29.h3 Be4 30.Qe3 Qh4 31.Qd4+
4. Frhat (EGY) - Smirnov Igor, 2006: 0-1. 1.e4 c5 2.Nf3 e6 3.d4 cxd4 4.Nxd4 a6 5.Nc3 Qc7 6.Bd3 Nc6 7.Be3 Nf6 8.O-O Bd6 9.h3 b5 10.a3 Bb7 11.Qd2 O-O 12.Nde2 Be7 13.f4 d5 14.e5 Ne4 15.Bxe4 dxe4 16.Ng3 Na5 17.Ncxe4 Rfd8 18.Qf2 Nc4 19.Bd4 Bh4 20.Nd6 Nxd6 21.exd6 Qxd6 22.c3 Qc6 23.Kh2 Rd6 24.Qf3 Bxg3+ 25.Kxg3 Qd7 26.Qg4 f5 27.Qe2 e5 28.Bxe5 Rg6+ 29.Kh2 Rxg2+ 30.Qxg2 Bxg2 31.Kxg2 Rd8 32.Bd4 Qd5+ 33.Kg3 Qb3 34.Rad1 Qxb2 35.Be5 Rxd1 36.Rxd1 Qxa3 37.Rd7 b4 38.Rxg7+ Kf8 39.Kh4 b3 40.Rb7 Qa2 41.Rb8+ Ke7 42.c4 a5 43.Rb7+ Kd8 44.Rb8+ Kd7 45.Rb7+ Kc8 46.Rb8+ Kd7 47.Rb7+ Kc6 48.Rc7+ Kb6 49.c5+ Kb5 50.c6 Qf2+ 51.Kg5 Qg3+ 52.Kf6 Qg8 53.Ke7 a4 54.Kd7 Qf7+ 55.Kd8 Qd5+ 56.Ke7 a3 57.Rc8 Qxc6
5. Smirnov Igor - Computer, 2008: 1-0. 1.e4 e6 2.d4 d5 3.Nc3 Bb4 4.e5 c5 5.a3 Ba5 6.b4 cxd4 7.Qg4 Kf8 8.bxa5 dxc3 9.Nf3 Ne7 10.Bd3 Nd7 11.O-O Nc6 12.Re1 h5 13.Qf4 Kg8 14.a4 Nc5 15.Bb5 Qc7 16.Ba3 Ne4 17.Bd3 f5 18.Bxe4 dxe4 19.Bd6 Qd7 20.Ng5 Ne7 21.Rad1 Rh6 22.Bxe7 Qxe7 23.Rd6 Bd7 24.h4 Bxa4 25.Qe3 Bxc2 26.Rc1 Bb3 27.Rxc3 Bd5 28.Qc1 Bc6 29.a6 Qe8 30.axb7 Bxb7 31.Rc7 Rc8 32.Rxc8 Bxc8 33.Qc7

### The Solutions (C9 P4)

- The last move of each game, checked by replay.
1. Stopkin - Smirnov: 33...Qxg5. The knight on g3 is attacked and lost, so White resigned.
2. Smirnov - Kislinsky: 59.Kd4. The king goes to the c-pawn and Black resigned.
3. Smirnov - Alqasem: 31.Qd4. The queen takes the center and Black resigned.
4. Frhat - Smirnov: 57...Qxc6. The rook falls, and the a-pawn promotes.
5. Smirnov - Computer: 33.Qc7. The queen on the seventh rank ends the game.

### What You Learn (C9 P4)

- Calculation is counting, not guessing. The narrower the choice, the easier the move.

### The Task And The Resource (C9 P5)

- Task 5 of the course. Each position below gives one move for the winner, and the answer line is printed with it.

### The Positions (C9 P5)

1. White to move, FEN r3rn1k/3q2b1/4p2p/1Q1pn1p1/1N1N2P1/1R4BP/PP6/5RK1 Candidates: Rxf8+, Be5, Qd7.
2. White to move, FEN 5rk1/R6p/3pp3/2p1n2r/2q5/2B5/1PQ2PPP/5RK1 Candidates: Rg7+, Qxh7+, Bxe5.
3. White to move, FEN 4r2k/R6p/1p4pq/1N1Q1b2/PP1p4/5P2/5PRb/7K Candidates: Rxh7+, Qxd4+.
4. Black to move, FEN 4q1k1/R1Nr2p1/1pb1r2p/2b5/4PpP1/5P2/1B5P/4RQ1K Candidates: Rxe4, Bxe4, Rc7.
5. White to move, FEN 3r3k/5pp1/p3n2p/1p1Bq3/1P5P/P4QP1/5PK1/3R4 Candidates: Qxf7, Bxe6.

### The Answers, In Short (C9 P5)

1. The forcing check Rxf8+ is not the best. Be5 wins: 1.Be5 Qxb5 2.Bxg7+ Kxg7 3.Nxb5, and White is a piece up.
2. 1.Rg7+ Kxg7 2.Bxe5+ Rxe5 3.Qxc4 wins the queen.
3. 1.Rxh7+ Qxh7 2.Rxh2 Bh3 3.Qxd4+.
4. 1...Rxe4 2.Nxe8 Rxe1 3.Qxe1 Bxf3 is mate.
5. 1.Bxe6 Rxd1 2.Qa8+ Kh7 3.Bxf7 wins. Cover this block until your own calculation is written down.

### What You Learn (C9 P5)

- The first move you find is often the third best. The list of candidates is the tool that finds the best one.

### The Task And The Resource (C9 P6)

- Task 6 of the course. The positions and the answer lines are printed below.

### The Positions (C9 P6)

1. White to move, FEN 4q3/2R1p1k1/3p1bpr/1p1P4/4Q3/5RP1/1P3P2/rB4K1 Key: 1.Rxf6. After 1...Kxf6 2.Qe6+ the attack goes on with a check.
2. White to move, FEN 8/1p1r1pk1/6p1/P1R1P1qp/3N3n/7P/P4QPK/8 Key: 1.e6. The attack on the queen and the rook makes the pawn a forcing move.
3. Black to move, FEN 2r4k/pp1P4/7b/4p2B/8/2Q1p1P1/PP3q2/3K3R Key: 1...e2+. The pawn on the seventh rank is stronger than the queen.
4. White to move, FEN 1n1q1r1k/r3p1bp/1pp1b1p1/p3Np2/2pP4/1P4P1/PB1QPPBP/2RR2K1 Key: 1.d5. A quiet attacking move, and Black has no good answer.
5. Black to move, FEN r1bQ1nk1/bp3ppp/p7/P2B4/1P6/4P1P1/2P4P/q1B2RK1 Key: 1...Bxe3+. White must take, and 2...Qxf1+ follows.

### The Full Lines (C9 P6)

1. 1.Rxf6 Kxf6 2.Qe6+ Kg7 3.Rxe7+ Qxe7 4.Qxe7+.
2. 1.e6 Qxc5 2.Nf5+ Qxf5 3.Qxf5 Nxf5 4.exd7.
3. 1...e2+ 2.Bxe2 Qd4+ 3.Ke1 Rxc3 4.Rxh6+ Kg7 5.bxc3.
4. 1.d5 Bxd5 2.Nxg6+ hxg6 3.Qh6+ Kg8 4.Qxg7#. Another answer for Black is 1...Bxe5 2.Bxe5+ Kg8 3.dxe6.
5. 1...Bxe3+ 2.Bxe3 Qxf1+ 3.Kxf1 Bh3+ 4.Kf2 Rxd8. The other checks of Black are 1...Be6 and 1...Bh3.

### What You Learn (C9 P6)

- A tactical idea has a name, and a name is a memory. The course asks for the idea, not only the move.

## Examples

### Example 1 · his quiet defence (schematic) `[C1 L45]`

```text
  Position:  White has a promising sacrifice on h7 with queen and knight near
             his king; Black's obvious replies all lose.
  Line:      The move that refutes it is ...Kh8 and ...Qd8, two retreats. The
             sacrifice only works if you have checked that his queen cannot
             come back to d8 in one move.
  Idea:      Guilty until proven innocent: the louder the sacrifice, the
             harder you look for the boring defence (L83, L35).
  Source:    Chess Mastery Manual, falsification, schematic
```

### Example 2 · the pending capture (schematic) `[C1 L45]`

```text
  Position:  a rook ending where both sides have a passed pawn on the seventh.
  Line:      Any evaluation made before the pawns are resolved is fiction: the
             line must run until both pawns are stopped or one queens.
  Idea:      Stop at a quiet position, not at a comfortable one (L44, L85).
  Source:    Chess Mastery Manual, quiescence, schematic
```

### Example 3 · The trade and the castle `[C5 L18]`

```text
  Position:  White Ke1, Qd1, Ra1, Rh1, Bg5, Nc3, pawns b7 a2 b2 f2 g2 h2.
             Black Ke8, Qb5, Rd8, Ng8, Rh8, Bb4, pawns a7 c7 g7 h7 f6 e4.
             White to move.
             FEN 3rk1nr/pPp3pp/5p2/1q4B1/1b2p3/2N5/PP3PPP/R2QK2R
  Line:      1.Qxd8+ Kxd8 2.O-O-O+ and the king on d8 is in check with no
             good answer.
  Idea:      The queen trade looks like a simplification; the square the king
             lands on is the new opportunity.
  Source:    "Pulling pieces to bad squares", level 5 file, puzzle 108.
```

### Example 4 · Each move makes the next one `[C5 L18]`

```text
  Position:  White Kf1, Qd3, Rd1, Bf2, Ne2, pawns e4 g4 h3 a2 g2. Black Kg8,
             Qd7, Rd8, Bd4, Nc4, pawns a7 e7 h7 g6 b5. Black to move.
             FEN 3r2k1/p2qp2p/6p1/1p6/2nbP1P1/3Q3P/P3NBP1/3R1K2
  Line:      1...Bxf2 2.Qxd7 Ne3+ 3.Kxf2 Nxd1+ 4.Qxd1 Rxd1. Black wins.
  Idea:      The bishop goes, the knight checks, the fork appears: one square
             at a time.
  Source:    "Was Rd1 a mistake?", level 5 file, puzzle 181.
```

### Example 5 · Two attacking moves and one pass `[C9 L4]`

```text
  Position:  White: Kb1, Qa5, Rd1, Be2, Bg3, Ne4, pawns b3, d4, e5, f2, g2.
        Black: Ka8, Qe7, Rg8, Bb7, Bg7, Nd7, pawns a7, b5, c6, e6, f7,
        g5. Black to move.
  Line:      23...c5 fails: 24.Nd6 puts the knight on a good square and Black
        has to think about defence. 23...f5 is the real attacking move,
        because it forces White to deal with the e5 pawn.
  Idea:      Of the two moves that touch White's side of the board, only one
        forces White back. The other one hands the initiative over.
  Source:    resource 1.pdf, Lesson 1.2, computer game, starting position as
        printed there. Moves 23...c5 and 24.Nd6 checked with python-chess.
```

### Example 6 · The forcing reply and the quiet one `[C9 L4]`

```text
  Position:  White: Kb1, Qa5, Rd1, Be2, Bd6, Ne4, pawns b3, d4, f2, g2.
        Black: Ka8, Qe7, Bb7, Bg7, Nf6, pawns a7, b5, c6, e6, g5. Black
        to move, after 23...f5 24.exf6 (en passant) Nxf6 25.Bd6.
  Line:      25...Qd8 is the forcing move: the queen meets the bishop and
        White must save his queen and the knight on e4. 25...Qd7 and
        25...Qf7 are quiet, and 25...Qf7 loses to 26.Bc5 a6 27.Qb6.
  Idea:      The forcing move limits White's answers to two, so the line is
        easy to calculate. The quiet moves give White many good answers.
  Source:    resource 1.pdf, Lesson 1.2, same game, moves 23...f5 to
        25.Bd6. All moves checked with python-chess.
```


## Where each part comes from

- `[C1 L45]` "Chess Mastery Manual: 400 to 3000 Elo" (other courses), the calculation chapters (candidates, CCT, quiet positions, refutation). Sent 2026-12-07.
- `[C5 L18]` Lecture on new opportunities created inside a line, 12/9/2026. Point 7 is Aagaard's three questions (Grandmaster Preparation: Positional Play, 2012); the positions come from the level 5 file.
- `[C9 L4]` Transcript: Lesson 1.2 of this course, part 1, sent 11.12.2026, on calculation. The lecture is printed in resource 1.pdf. The game is between two computers and its starting position is given there piece by piece. Both examples use that position and the lines printed in the text; every move was run through python-chess.

