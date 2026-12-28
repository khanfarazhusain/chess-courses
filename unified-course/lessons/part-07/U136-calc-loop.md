# U136 · The calculation loop: few candidates, then try to break them

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U006](../part-01/U006-en-passant.md) En passant, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U011](../part-01/U011-castling.md) Castling, [U013](../part-02/U013-kq-mate.md) King and queen against king: the patterns and the shrinking box, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](../part-04/U026-what-tactic.md) What a tactic is, and why tactics decide games, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U042](../part-04/U042-overload.md) The overloaded defender, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U057](../part-04/U057-drawing-tactics.md) Saving lost games: stalemate tricks and perpetual check, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U097](../part-06/U097-principles-first.md) Why principles come before memorisation, and how the rules are shortcuts, [U100](../part-06/U100-centre.md) The centre: occupy it or control it from a distance, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U118](U118-calc-stakes.md) Lower the stakes of your errors; know when the position is critical, [U121](U121-calc-when-eval.md) Evaluate at the right moment: quiet positions and the horizon, [U122](U122-candidate-order.md) The candidate order: checks, then captures, then threats, [U128](U128-lock-king.md) Lock the king: cages and locking moves, [U130](U130-targets-first.md) Targets before moves; dream the final position first

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *passed pawn* → [U168](../part-09/U168-passed-pawns.md); *luft* → [U197](../part-10/U197-luft.md).

**Merges 9 source lessons:** C1 L45 *The Calculation Loop: Few Candidates, Then Try To Break Them*; C5 L18 *New Opportunities On Every Half Move*; C7 RE *Rules E. The Calculation Protocol*; C9 L4 *Count Only The Logical Moves*; C9 P2 *Find The Best Move, Then Check The Answers*; C9 P4 *Find The Forcing Move In Five Game Positions*; C9 P5 *Calculate Five Positions With The Pieces*; C9 P6 *Calculate Five More Positions, And Name The Idea*; C14 L16 *The Full System: One Checklist*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The calculation loop (course 1, lecture 45)

1. Do not calculate for sixteen pieces: the active set is small (the two kings, everything that can give check, every loose or overloaded piece, every pawn in contact, every slider aimed at his king); locked pawns and rooks behind closed files are ignored (L35). Freeze the background: hold still in your head every piece that cannot move (locked pawns, rooks behind closed files, the wing you are not playing on) and track only the three to five pieces that do move; a board carried as sixteen pieces is a board misread, the same board carried as five is one you can actually see (L35). The order is kings first, then loose pieces, then the pawns in contact, then the aligned sliders, then your own worst piece, and in the endgame the kings and the passers come back to the front (L17, L31); once queens are off the king joins the front rank of the calculation, the king and the passed pawns being then the forcing pieces (L59, L61). Priority 1 is the king ring: the eight squares round either king, every piece aimed at one of them, and the back-rank guards and luft squares behind the king; calculate that ring first, before material and before structure (L35, L29). `[C1 L45]`
2. Two to four candidates, not sixteen: write them down before you calculate (six or more means you have not yet decided what the position is about; L34, L43). Order them most forcing first (checks, captures, threats); a forcing line answers back with something concrete and gives a baseline to judge the quiet moves against (L19). The first candidate is your baseline: calculate it to a quiet position, remember the score and hold it; the others must beat it, not merely look prettier (L34). Spend 60 per cent of the time trying to break your own move: hunt his quiet defence (a retreat, a block, a counter-sacrifice) rather than a flashy refutation, because the quiet defence is what humans miss (L63). Stop only at a quiet position: while a capture, a check or a pawn one square from promotion is pending the evaluation is worthless (L38, L85); this is the quiescent position, the one worth scoring, a transposition checkpoint, reused and never recalculated; lock an evaluation once (if two lines arrive at the same position judge it once and reuse the verdict, L34). At every ply ask two questions: what did the piece stop defending on the square it left, and what does it attack or block on the square it reaches (L35, L80). Name the two or three candidate moves out loud before you touch a piece (the position you cannot describe is the position you calculate badly, L43); calculate the most forcing candidate first, then prune the next one the moment a single clear refutation appears (the first refutation is the whole answer, L34); before you play, ask what your move stops defending (half of all blunders are a piece leaving a square it was quietly guarding, L35); in an endgame the loop is shorter but stricter: pawn races and king routes are calculated to the last tempo (L6). `[C1 L45]`
3. Match the depth to the level, because depth is a budget: 400-1000 priorities 1-2, to 1-2 ply; 1000-1400 priorities 1-3, to 2-3 ply; 1400-2000 priorities 1-5, to 3-5 ply; 2000-3000 priorities 1-6, to 5-8 ply at critical nodes only; below the band you blunder, far above it you burn the clock on a position you had already judged (L43). Problem density: between two equal moves play the one that forces the most consecutive only-moves from him; a move that leaves him one good answer is worth more than a move that leaves him five, because his error rate is per decision, not per position (L22, L43); this is L121 point 7 with a number attached. Two modes, one clock: fast intuition below a threshold (one look, a safe move, no calculation) and deep search only at the crossroads, the three or four moves a game where the position changes shape; in his time trouble (clock under 45 seconds) keep queens and knights on and the position complicated, in yours simplify and take the safe move (L86, L121). The router is one page, run every turn: safety first, then tactics, then the clock, then the evaluation state, then the phase default; each step stops the scan when it fires and you only fall through when nothing above it is true (L35, L43, L121). Limit: the loop costs time; in time trouble, or on a routine manoeuvre with two equal moves, cut it short (safe move, no forks, no back-rank surprises) and save the deep search for the critical crossroads (L43); a calculation that never ends is not a calculation, it is clock burn. `[C1 L45]`

## Every half move creates an opportunity (course 5, lecture 18)

4. Every half move creates a new opportunity: track them while you calculate, since the board after your move is a different board. A square you vacate can be the point (a piece that leaves a square hands it to the next piece); a pawn advance can support one you did not have (one push can make a second push possible and open a new file); a trade can give your king a safe home (castling with check is the clearest case: the exchange puts his king on a worse square). An opportunity that appears is not always the one you want, so keep the old plan in view while you check the new one; a new opportunity is a candidate, not a move: calculate it before it goes on the board. Ask Aagaard's three questions before the line: where are the weaknesses, which piece is worst placed, and what is his idea? Use it when your move empties a square (ask which piece wants it), one pawn advance opens another (count the second push), a trade leaves his king on a bad square (look for the check), a new idea appears in the line (finish the old line first). Limit: chasing every new square loses the thread; the board changes at every move and most new squares are harmless; keep track of the few that touch his king or his loose pieces. `[C5 L18]`

## Key moments and the routine (course 7)

5. A key moment is a moment that deserves time. The triggers: you do not know what to play; several captures exist; a piece is aligned with another; a threat exists against you; the opponent played something unexpected; the position just changed; you are about to give material. Routine: intuition first (say the move your eye likes and test it; if it holds, play it fast); quick inventory (loose pieces, alignments, the exposed king, your most active piece, your weakest pawn); candidate moves in a fixed order (checks, then captures, then threats, then one safe move); calculate the most forcing candidate first and compare it with the safe move (two or three moves deep is enough); visualise one more move (see his best reply and describe the position after it before you play); verify before you let go (his checks, then his captures, then his threats, before you touch the piece); if the line fails or the clock is low, play the safe move: a safe move is a decision, not a defeat. `[C7 RE]`

## The method of course 9 (lecture 4)

6. Think about the position in general first, then calculate: you are not a computer, so you cannot calculate every legal move. Calculate only the logical moves: the attacking moves first, then the moves that follow the base principles of the game. If a candidate does not force the opponent back, stop the line (an attacking move makes the opponent defend; a move he answers with a move forward is not an attacking move). When a candidate move has several answers, list all of them before you calculate any of them, or you forget one. Calculate the forcing lines first, because their replies are nearly fixed: checks, then captures, then attacks. Judge the final position of every forcing line and keep the judgement; compare the judgements at the end, not the moves. Procedure: list the attacking moves first and drop the ones that give the opponent a move forward, list every answer to the move you keep before you calculate, start with the forcing answers (checks, then captures, then attacks), play each forcing line to the point where no forcing move remains, judge that last position and write the judgement in one line, compare the written judgements and take the best final position. Tips: a move that goes back breaks the principle of maximum activity, so do not calculate it; the most forward move is usually the strongest candidate; a capture that only releases the tension usually gains nothing; forcing lines are short while a quiet move needs a long calculation, so leave it for last. Use it when the position is sharp and the clock is short (take the forcing candidates first), a candidate has many answers (list them all, then calculate the forcing ones), a line ends with no check and no capture (judge it there and stop), your opponent's last move looks passive (look for a counter-blow of your own). Limit: the method fails when the position holds no forcing move; in a quiet position the list of checks, captures and attacks is empty and the right move is a slow improving one; the second example shows the same limit from the other side: 25...Qd8 was the forcing reply, and the quiet 25...Qf7 lost to 26.Bc5, but only because the quiet move allowed a forcing answer. `[C9 L4]`

## Practice task 2: five games with a marked position (course 9)

7. WORK PLAN: THE INSTRUCTION: The task gives five games. In each one a position is marked. Find the best move for the side to play and calculate the follow-up. Write your move and your line on paper. Then read THE SOLUTIONS below and compare. Open the game and play to the marked position. Do not read the solution block. Write three things on paper: the threat of the opponent, your candidate moves in the order check, capture, attack, and your best move with the line. Set a limit of 20 minutes for each position. At 20 minutes, write your move even if the line is not finished. Now read the solution. Mark the candidate you did not see and the answer of the opponent you did not count. One game a day. Keep the sheet of misses and read it again before the next game. `[C9 P2]`
8. Sulejmanova - Smirnov, Geller Memorial 2007, round 5: 0-1. Sulejmanova Ava (RUS) - Smirnov Igor, 2007: 0-1. 1.e4 d5 2.exd5 Nf6 3.c4 c6 4.d4 cxd5 5.Nc3 g6 6.Nf3 Bg7 7.cxd5 O-O 8.Bc4 Nbd7 9.O-O Nb6 10.Qb3 Bf5 11.Bg5 Ne4 12.Rfe1 Nxg5 13.Nxg5 Rc8 14.Bf1 e5 15.Nxf7 Rxf7 16.dxe5 Rxc3 17.bxc3 Qxd5 18.Qb4 Bf8 19.Qh4 Be7 20.Qg3 Be6 21.Kh1 Qd2 22.f3 Qxc3 23.Rac1 Qd2 24.Bb5 Qb4 25.Rb1 Qf4 26.a4 Qxg3 27.hxg3 Bc5 28.Kh2 a6 29.Rec1 Be3 30.Rc3 Bd4 31.Rd3 Bf5 32.Rxd4 Bxb1 33.e6 Re7 34.Bd7 Bf5 35.Rb4 Nxd7 Sulejmanova - Smirnov: 35...Nxd7. The bishop on d7 falls, and with it the game. `[C9 P2]`
9. Nimzowitsch - Capablanca, 1914: 0-1. Nimzowitsch Aaron - Capablanca Jose Raul (CUB), 1914: 0-1. 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.Bb5 d6 5.d4 Bd7 6.Bxc6 Bxc6 7.Qd3 exd4 8.Nxd4 g6 9.Nxc6 bxc6 10.Qa6 Qd7 11.Qb7 Rc8 12.Qxa7 Bg7 13.O-O O-O 14.Qa6 Rfe8 15.Qd3 Qe6 16.f3 Nd7 17.Bd2 Ne5 18.Qe2 Nc4 19.Rab1 Ra8 20.a4 Nxd2 21.Qxd2 Qc4 22.Rfd1 Reb8 23.Qe3 Rb4 24.Qg5 Bd4+ 25.Kh1 Rab8 26.Rxd4 Qxd4 27.Rd1 Qc4 28.h4 Rxb2 29.Qd2 Qc5 30.Re1 Qh5 31.Ra1 Qxh4+ 32.Kg1 Qh5 33.a5 Ra8 34.a6 Qc5+ 35.Kh1 Qc4 36.a7 Qc5 37.e5 Qxe5 38.Ra4 Qh5+ 39.Kg1 Qc5+ 40.Kh2 d5 41.Rh4 Rxa7 Nimzowitsch - Capablanca: 41...Rxa7. The a-pawn falls, and the white rook on h4 comes too late. `[C9 P2]`
10. Smirnov - Stolarczyk, Gdansk 2008, round 8: 1-0. Smirnov Igor - Stolarczyk Adam (POL), 2008: 1-0. 1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.f4 Bg7 5.Nf3 c5 6.Bb5+ Bd7 7.Bxd7+ Nfxd7 8.d5 Qa5 9.O-O b5 10.e5 O-O 11.e6 fxe6 12.Qe2 e5 13.Nxb5 Na6 14.Bd2 Qb6 15.c4 Nb4 16.fxe5 Rxf3 17.Qxf3 Nxe5 18.Qe4 Nbd3 19.b3 a6 20.Nc3 Qb7 21.Rad1 a5 22.Nb5 a4 23.Bc3 Nb4 24.a3 Na6 25.bxa4 Nc7 26.Rb1 Qc8 27.Nxc7 Qxc7 28.a5 Qc8 29.h3 Qa6 30.Rb5 Re8 31.Bxe5 Bxe5 32.Qg4 Qa8 33.Qd7 Bd4+ 34.Kh1 Rf8 35.Qe6+ Kh8 36.Rxf8+ Qxf8 37.Rb1 Be5 38.a6 Qf4 39.Rb8+ Kg7 40.Qxe7+ Smirnov - Stolarczyk: 40.Qxe7+. The check wins the bishop on e5, and Black resigned. `[C9 P2]`
11. Capablanca - Hodges, 1916: 1-0. Capablanca Jose Raul (CUB) - Hodges Albert, 1916: 1-0. 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Nxe4 6.d4 b5 7.Bb3 d5 8.dxe5 Be6 9.c3 Be7 10.Nbd2 Nc5 11.Bc2 d4 12.Ne4 dxc3 13.Nxc5 Bxc5 14.Be4 Qd7 15.bxc3 Rd8 16.Qxd7+ Bxd7 17.Rd1 Nb8 18.Nd4 Be7 19.Be3 O-O 20.Rd2 c5 21.Nb3 Rc8 22.Rad1 Bg4 23.f3 Be6 24.f4 g6 25.h3 c4 26.Nd4 Bc5 27.Kf2 Bd7 28.Nc2 Bxe3+ 29.Kxe3 Bc6 30.Rd6 Rc7 31.Nb4 Bxe4 32.Kxe4 a5 33.Nd5 Ra7 34.a3 Na6 35.Rc6 Rb8 36.Nf6+ Kg7 37.Rdd6 b4 38.axb4 axb4 39.Rxa6 Rc7 40.Rab6 Capablanca - Hodges: 40.Rab6. The second rook joins the attack and Black resigned. `[C9 P2]`
12. Golovlev - Smirnov, Geller Memorial 2007: 0-1. The printed answer for game 5 stops at 26...Rc3. The task game goes on to 28...Rxd5. Use the task game for the line. Golovlev Nikolaj (UKR) - Smirnov Igor, 2007: 0-1. 1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.e3 O-O 5.Bd3 d5 6.a3 Bxc3+ 7.bxc3 dxc4 8.Bxc4 c5 9.Nf3 Qc7 10.Qc2 b6 11.Bd3 cxd4 12.cxd4 Qxc2 13.Bxc2 Ba6 14.Bb2 Nc6 15.Rc1 Rac8 16.h3 Na5 17.Ne5 Nd5 18.Kd1 f6 19.Nd3 Nc4 20.e4 Nxb2+ 21.Nxb2 Nc3+ 22.Kd2 Ne2 23.Bd3 Nxc1 24.Bxa6 Nb3+ 25.Ke3 Rc3+ 26.Nd3 Rd8 27.d5 exd5 28.exd5 Rxd5 Golovlev - Smirnov: 28...Rxe2. The exchange opens the d4 pawn, and 29.Rxe2 Nxd4 wins it. `[C9 P2]`
13. WHAT YOU LEARN: THE TASK AND THE RESOURCE: Task 2 of the course. The moves, the answer and the line of every game are printed in this file. The games: THE GAMES, IN FULL (no other file is needed) Before you look for your move, ask what the opponent wants to do (L6). In game 5 the answer is the rook on c3: it cuts the white king off. List the candidate moves in the order of L5: checks first, then captures, then attacks. Scan every piece, from the king to the pawns. Calculate each candidate to the end of the forcing line. Write the evaluation of the end position in one word: winning, better, equal. Compare the words and play the best one. If two moves are equal, take the one that keeps the most pieces active (L2). Check your answer against the file. When they differ, ask one question: which candidate move did I not see? The last move of each game, checked by replay. Read this block only after your own work. The solution is a mirror of your thinking. A missed move is a missed step, not bad luck. `[C9 P2]`

## Practice task 4: five more games, the winner moves first (course 9)

14. Five more games carry a marked position. The winner moves first in each one. Find the move, calculate the line, and write it down. Then check the answer. Play the game to the marked position. The winner moves first, as the task says. Do not read the solution. Write the candidate moves and the number of good answers after each one. Choose the move with the fewest good answers and write the line. Read the solution. Mark every answer of the opponent that you did not count. Do one game a day. In game 5, note the start position: the opening is already over, so the plan comes first. `[C9 P4]`
15. Stopkin - Smirnov, 2007: 0-1. Stopkin Vladimir (UKR) - Smirnov Igor, 2007: 0-1. 1.Nf3 Nf6 2.g3 d5 3.Bg2 e6 4.O-O Be7 5.d3 c5 6.Nbd2 Nc6 7.e4 b6 8.Re1 Bb7 9.e5 Nd7 10.Nf1 g5 11.h3 h5 12.N1h2 Rg8 13.g4 hxg4 14.Nxg4 Qc7 15.c3 O-O-O 16.a3 f5 17.exf6 Nxf6 18.Rxe6 Nxg4 19.hxg4 Qd7 20.Qe2 Rde8 21.Nh2 Bd6 22.Rxe8+ Rxe8 23.Qd1 Rh8 24.Nf1 Ne5 25.Bxg5 Nxg4 26.f4 Nh6 27.Qf3 Nf7 28.Re1 Kb8 29.Re2 Qf5 30.Ng3 Qg6 31.Qg4 Nxg5 32.fxg5 Bc8 33.Qf3 Qxg5 Stopkin - Smirnov: 33...Qxg5. The knight on g3 is attacked and lost, so White resigned. `[C9 P4]`
16. Smirnov - Kislinsky, 2007: 1-0. Smirnov Igor - Kislinsky Alexey, 2007: 1-0. 1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 g6 5.Nc3 Bg7 6.Be3 Nf6 7.Bc4 O-O 8.Bb3 d6 9.f3 Bd7 10.h4 h5 11.Qd2 Rc8 12.O-O-O Ne5 13.Bg5 Rc5 14.f4 Neg4 15.e5 dxe5 16.fxe5 Rxe5 17.Nf3 Rc5 18.Rhe1 Rc8 19.Bxf6 Nxf6 20.Ne5 Kh7 21.Nxd7 Bh6 22.Nxf6+ exf6 23.Qxh6+ Kxh6 24.Rxd8 Rcxd8 25.Re7 Rd4 26.g3 Rfd8 27.Bxf7 b5 28.Re1 b4 29.Nd1 Rg4 30.Re3 Rgd4 31.Nf2 a5 32.Re2 a4 33.c3 R4d7 34.Be8 Rc7 35.Bxa4 bxc3 36.Kc2 cxb2+ 37.Kxb2 f5 38.Bc2 Rb7+ 39.Kc1 Ra7 40.a4 Rc8 41.Kd2 Rac7 42.Bd3 Rc1 43.Re1 R1c5 44.Re6 Rd8 45.Nh3 Rc4 46.Nf4 Rxa4 47.Rxg6+ Kh7 48.Rg5 Re8 49.Rxh5+ Kg7 50.Rg5+ Kh6 51.Rh5+ Kg7 52.Rxf5 Ra2+ 53.Kc3 Ra3+ 54.Kb4 Rea8 55.Rd5 Kf6 56.Kc5 Ke7 57.Re5+ Kf6 58.Rf5+ Kg7 59.Kd4 Smirnov - Kislinsky: 59.Kd4. The king goes to the c-pawn and Black resigned. `[C9 P4]`
17. Smirnov - Alqasem, 2006: 1-0. Smirnov Igor - Mohannad Alqasem (JOR), 2006: 1-0. 1.e4 e5 2.Nf3 Nf6 3.d4 Nxe4 4.Bd3 d5 5.Nxe5 Nd7 6.Nxd7 Bxd7 7.O-O Bd6 8.Nc3 Nxc3 9.bxc3 O-O 10.Qh5 f5 11.Re1 Qf6 12.Qf3 f4 13.Qxd5+ Kh8 14.Qxb7 Qh4 15.Bd2 Rab8 16.Qd5 Rf6 17.g3 Qh3 18.Qg2 Qh5 19.gxf4 Bg4 20.Rab1 Rbf8 21.Rb5 c5 22.dxc5 Bxf4 23.Bxf4 Rxf4 24.Rb4 Bf3 25.Qg3 g5 26.Re7 h6 27.Bf1 Bc6 28.Rxf4 Rxf4 29.h3 Be4 30.Qe3 Qh4 31.Qd4+ Smirnov - Alqasem: 31.Qd4. The queen takes the center and Black resigned. `[C9 P4]`
18. Frhat - Smirnov, 2006: 0-1. Frhat (EGY) - Smirnov Igor, 2006: 0-1. 1.e4 c5 2.Nf3 e6 3.d4 cxd4 4.Nxd4 a6 5.Nc3 Qc7 6.Bd3 Nc6 7.Be3 Nf6 8.O-O Bd6 9.h3 b5 10.a3 Bb7 11.Qd2 O-O 12.Nde2 Be7 13.f4 d5 14.e5 Ne4 15.Bxe4 dxe4 16.Ng3 Na5 17.Ncxe4 Rfd8 18.Qf2 Nc4 19.Bd4 Bh4 20.Nd6 Nxd6 21.exd6 Qxd6 22.c3 Qc6 23.Kh2 Rd6 24.Qf3 Bxg3+ 25.Kxg3 Qd7 26.Qg4 f5 27.Qe2 e5 28.Bxe5 Rg6+ 29.Kh2 Rxg2+ 30.Qxg2 Bxg2 31.Kxg2 Rd8 32.Bd4 Qd5+ 33.Kg3 Qb3 34.Rad1 Qxb2 35.Be5 Rxd1 36.Rxd1 Qxa3 37.Rd7 b4 38.Rxg7+ Kf8 39.Kh4 b3 40.Rb7 Qa2 41.Rb8+ Ke7 42.c4 a5 43.Rb7+ Kd8 44.Rb8+ Kd7 45.Rb7+ Kc8 46.Rb8+ Kd7 47.Rb7+ Kc6 48.Rc7+ Kb6 49.c5+ Kb5 50.c6 Qf2+ 51.Kg5 Qg3+ 52.Kf6 Qg8 53.Ke7 a4 54.Kd7 Qf7+ 55.Kd8 Qd5+ 56.Ke7 a3 57.Rc8 Qxc6 Frhat - Smirnov: 57...Qxc6. The rook falls, and the a-pawn promotes. `[C9 P4]`
19. Smirnov - Computer, 2008: 1-0. The fifth game starts from a position, not from move one. Smirnov Igor - Computer, 2008: 1-0. 1.e4 e6 2.d4 d5 3.Nc3 Bb4 4.e5 c5 5.a3 Ba5 6.b4 cxd4 7.Qg4 Kf8 8.bxa5 dxc3 9.Nf3 Ne7 10.Bd3 Nd7 11.O-O Nc6 12.Re1 h5 13.Qf4 Kg8 14.a4 Nc5 15.Bb5 Qc7 16.Ba3 Ne4 17.Bd3 f5 18.Bxe4 dxe4 19.Bd6 Qd7 20.Ng5 Ne7 21.Rad1 Rh6 22.Bxe7 Qxe7 23.Rd6 Bd7 24.h4 Bxa4 25.Qe3 Bxc2 26.Rc1 Bb3 27.Rxc3 Bd5 28.Qc1 Bc6 29.a6 Qe8 30.axb7 Bxb7 31.Rc7 Rc8 32.Rxc8 Bxc8 33.Qc7 Smirnov - Computer: 33.Qc7. The queen on the seventh rank ends the game. `[C9 P4]`
20. Task 4 of the course. The moves, the answer and the line of every game are printed in this file. The games: THE GAMES, IN FULL (no other file is needed) Use the counting rule of L4: an opponent can answer only with the moves that are legal and useful. Count them, then choose the move that leaves the fewest good answers. Calculate the forcing moves in this order: check, capture, attack. Say the number of answers after each one. In a quiet position, look for the move that improves your worst piece (L2). A forcing move that wins nothing only helps the opponent. Write the line to the last forcing move. Then evaluate the end position before you look at the answer. For every miss, write one sentence: the piece I forgot, or the answer I did not count. The last move of each game, checked by replay. Calculation is counting, not guessing. The narrower the choice, the easier the move. `[C9 P4]`

## Practice task 5: five positions (course 9)

21. THE ANSWERS, IN SHORT are printed with each position below (cover them until your own calculation is written down). Five positions, no game names. Find the best move and calculate the lines. You may move the pieces on the board while you calculate. Write the candidate moves before you touch a piece. Task 5 of the course. Each position below gives one move for the winner, and the answer line is printed with it. Say if the position is tactical. If the pieces attack each other, you calculate; if not, you think in plans first (L4). Write every candidate move. Do not judge them yet. A move that looks bad still goes on the list. Calculate the most forcing move first, and calculate it to the end of the checks and captures. Then the next one. If a line wins, stop. Do not spend time on the other candidates. This is the time rule of L4. Each position has a maximum of 20 minutes. If the move is not there, read the solution and find the step you missed. `[C9 P5]`
22. White to move, FEN r3rn1k/3q2b1/4p2p/1Q1pn1p1/1N1N2P1/1R4BP/PP6/5RK1 Candidates: Rxf8+, Be5, Qd7. The forcing check Rxf8+ is not the best. Be5 wins: 1.Be5 Qxb5 2.Bxg7+ Kxg7 3.Nxb5, and White is a piece up. `[C9 P5]`
23. White to move, FEN 5rk1/R6p/3pp3/2p1n2r/2q5/2B5/1PQ2PPP/5RK1 Candidates: Rg7+, Qxh7+, Bxe5. 1.Rg7+ Kxg7 2.Bxe5+ Rxe5 3.Qxc4 wins the queen. `[C9 P5]`
24. White to move, FEN 4r2k/R6p/1p4pq/1N1Q1b2/PP1p4/5P2/5PRb/7K Candidates: Rxh7+, Qxd4+. 1.Rxh7+ Qxh7 2.Rxh2 Bh3 3.Qxd4+. `[C9 P5]`
25. Black to move, FEN 4q1k1/R1Nr2p1/1pb1r2p/2b5/4PpP1/5P2/1B5P/4RQ1K Candidates: Rxe4, Bxe4, Rc7. 1...Rxe4 2.Nxe8 Rxe1 3.Qxe1 Bxf3 is mate. `[C9 P5]`
26. White to move, FEN 3r3k/5pp1/p3n2p/1p1Bq3/1P5P/P4QP1/5PK1/3R4 Candidates: Qxf7, Bxe6. 1.Bxe6 Rxd1 2.Qa8+ Kh7 3.Bxf7 wins. Cover this block until your own calculation is written down. `[C9 P5]`
27. The first move you find is often the third best. The list of candidates is the tool that finds the best one. `[C9 P5]`

## Practice task 6: five positions, name the idea (course 9)

28. Five positions. Find the best move and the line. This time, also name the tactical idea in one word: mate, fork, pin, discovered check, or promotion. You may move the pieces. Task 6 of the course. The positions and the answer lines are printed below. Find the threat of the opponent first. In position 5 White threatens Bf7 and Qf8 mate, so Black must give a check or take something. List the forcing moves of both sides. A position with many pieces needs the scan of every piece (L5). Take the forcing move that leaves the opponent the fewest answers. Count the answers, as in L4. Name the idea at the end of the line. A named idea is easy to find again in your own games. In position 5, note that 4...Rxd8 is legal only because the bishop has already left c8. Check the square of the piece you move. `[C9 P6]`
29. THE FULL LINES: White to move, FEN 4q3/2R1p1k1/3p1bpr/1p1P4/4Q3/5RP1/1P3P2/rB4K1 Key: 1.Rxf6. After 1...Kxf6 2.Qe6+ the attack goes on with a check. 1.Rxf6 Kxf6 2.Qe6+ Kg7 3.Rxe7+ Qxe7 4.Qxe7+. `[C9 P6]`
30. White to move, FEN 8/1p1r1pk1/6p1/P1R1P1qp/3N3n/7P/P4QPK/8 Key: 1.e6. The attack on the queen and the rook makes the pawn a forcing move. 1.e6 Qxc5 2.Nf5+ Qxf5 3.Qxf5 Nxf5 4.exd7. `[C9 P6]`
31. Black to move, FEN 2r4k/pp1P4/7b/4p2B/8/2Q1p1P1/PP3q2/3K3R Key: 1...e2+. The pawn on the seventh rank is stronger than the queen. 1...e2+ 2.Bxe2 Qd4+ 3.Ke1 Rxc3 4.Rxh6+ Kg7 5.bxc3. `[C9 P6]`
32. White to move, FEN 1n1q1r1k/r3p1bp/1pp1b1p1/p3Np2/2pP4/1P4P1/PB1QPPBP/2RR2K1 Key: 1.d5. A quiet attacking move, and Black has no good answer. 1.d5 Bxd5 2.Nxg6+ hxg6 3.Qh6+ Kg8 4.Qxg7#. Another answer for Black is 1...Bxe5 2.Bxe5+ Kg8 3.dxe6. `[C9 P6]`
33. Black to move, FEN r1bQ1nk1/bp3ppp/p7/P2B4/1P6/4P1P1/2P4P/q1B2RK1 Key: 1...Bxe3+. White must take, and 2...Qxf1+ follows. 1...Bxe3+ 2.Bxe3 Qxf1+ 3.Kxf1 Bh3+ 4.Kf2 Rxd8. The other checks of Black are 1...Be6 and 1...Bh3. `[C9 P6]`
34. A tactical idea has a name, and a name is a memory. The course asks for the idea, not only the move. `[C9 P6]`

## The full system: one checklist (course 14, lecture 16)

35. How to use this lesson: run the twelve stages in order on every position, in a puzzle or in a game; stop at the first stage that gives one good move, then run the audit stage before you play it; a full pass over a normal position takes about one minute. `[C14 L16]`
36. Stage 0 - set up: write the enemy threat in one sentence (which piece lands where, and what it wins); count your own loose pieces, attacked and undefended; look at your own king (open lines toward it, bare squares next to it, pinned pieces). Stop rule: when a forced mate is against you, only the moves that answer that mate are worth a look. `[C14 L16]`
37. Stage 1 - three piles, both sides: safe, in trouble now, in trouble later; a piece that gains one defender stays in the later pile. `[C14 L16]`
38. Stage 2 - the enemy king box: write the king's square, every square it can move to next move and every square that keeps it in place, and who guards each one; ask two questions: can I make a guard leave, and can I take a square away? The box comes first, because mate ends the game before any count of material matters. `[C14 L16]`
39. Stage 3 - the material board: for every enemy piece write attackers and defenders. The king alone is not a defender: a piece held only by its king is a zero against zero target, because the king cannot hold it and stay safe. Add three more kinds of target: empty squares where a check also hits a loose piece, entry squares on the enemy back rank, and the sets of squares a perpetual check needs. A defender that can be taken next move does not count, and a defender with two jobs counts once. `[C14 L16]`
40. Stage 4 - score: a mate threat beats a material threat, always. Two threats against zero: play it. One against one: answer theirs and make a new one in the same move. Zero against zero: improve a piece, or go back to stage 2 and look for a net. A check is only as good as the threat it stops: ask what the enemy does after the forced answer, and if the enemy's own mate is still there, the check bought nothing. Value order, from best to worst: mate, then a forced win of material, then a draw, then a quiet improvement; a check that only reaches a draw is worse than a quiet move that wins, however forcing it looks. `[C14 L16]`
41. Stage 5 - make the candidate from four sources: a move that touches two targets; a move that shrinks the king box or takes a square in it; a quiet move that removes a square, guards a weak point, or frees a piece; a sacrifice of one of three kinds: S1 pull a defender off a target (the defender may be the king), S2 open a line for the piece that stands behind the sacrificed piece, S3 take a piece next to the king, or a piece the king holds alone, with check. Do not start with a list of checks; a move that goes backwards is normal when it reaches a target. `[C14 L16]`
42. Stage 6 - test every enemy reply: order the candidates, then prove the first three in order and stop at the first proof (the coded part of this system found the answer first in 13 of 25 test cases and in the top three in 19, so the first three are the right place to look); never play the top move because it is the top move: a score orders moves, it does not decide. Quiet key rule: a move that is not a check and not a capture will not come from a score, so when the position may have a quiet key, write your own quiet candidates and prove them before the checking ones. Tie rule: when two candidates both mate, count the enemy replies in each line and take the one with fewer; if the counts are equal, take the shorter line. Mate count: rank two mating lines by their length; a mate in three beats a mate in six, and a plain score treats the two as equal. For a check or a mate, play every legal enemy reply and answer each one: the key is proven only when every reply is answered. For a quiet move, test take, block, guard, and the enemy's own forcing move. For a sacrifice, count the enemy replies, the guards on the target and the lines into the king box: the sacrifice is real when one of those three changed in your favour, and if none changed the move is a loss. `[C14 L16]`
43. Stage 7 - continue or stop the line: recount the king box and the targets after every move; one legal enemy reply means the net is closing, so continue; a new target means continue; no new target and no smaller box means stop the line. `[C14 L16]`
44. Stage 8 - when the line almost works: name the exact failure (one square, one piece, one guard), then look for the move that hits that point and makes a second threat; two guards and one hit means the idea waits, one guard and one hit means the net closes. `[C14 L16]`
45. Stage 9 - order the moves: the check that clears the blocker comes first; the capture that gives no check to the enemy comes first; the quiet move that frees a piece comes before the forcing moves. `[C14 L16]`
46. Stage 10 - audit before you play: is the strong move quiet? Then check it twice. Is one of your pieces pinned and attacked? Look for a check on the pin line. Did your move leave one of your own pieces loose? Count them again. `[C14 L16]`
47. Stage 11 - record and judge: write the trigger in one line, not the move; in review ask whether this process could have found the move before you knew the answer, and if not, the explanation is hindsight; practise the process, not the puzzle count; keep a short log, writing for each position you miss the stage you skipped, and after twenty positions the log shows your own weak stage, the one to train (a miss is nearly always a skipped stage); check every new example with an engine before it enters a lesson (this rule found a wrong move order and a weak key in the course's own examples). `[C14 L16]`
48. The one-page checklist: 1. their threat, in one sentence; 2. my loose pieces and my king; 3. three piles, both sides; 4. the enemy king box, squares and guards; 5. two numbers on every enemy piece and on every square that matters; 6. score, mine against theirs, mate above material; 7. candidates: two targets, a smaller box, a quiet move, a sacrifice; 8. every enemy reply, answered; 9. targets and box counted again, after every move; 10. order and audit, then play. `[C14 L16]`
49. When to stop thinking: your score is two against zero, so play the move; the enemy has one legal reply, so the net is closing and you continue; no new target and no smaller box, so stop the line; the enemy has a check that comes first, so stop the line; only quiet improving moves remain, so play one and do not force a tactic. `[C14 L16]`
50. What this system does not do: a checklist finds candidates, it does not prove a win; stage 6 is the proof step, and it only works when you play the replies yourself. The coded part of stages 2 to 5 was tested three times, with keys proven by Stockfish 19: on an old set of thirteen it put the answer first in 7 cases and in the top three in 10; on a fresh set of twelve, built after the rules were fixed, first in 6 and in the top three in 9, so the two sets agree within one case and there is no sign that the old number came from tuning. The fresh set showed the blind spot: keys that check came first in 6 of 7, keys that do not check came first in 0 of 5 and in the top two in 1 of 5 (a quiet mate net, a defensive move, a promotion), which is why stage 6 starts with the quiet candidates you write yourself. Still untested, so treat both with care: a plan of ten moves, and a position where the answer comes from play, not from a problem; only two of the twenty-five test positions come from a real game, and that is the next test to build. `[C14 L16]`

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

### Example 7 · the full system on one position, 1.Rxg7+ `[C14 L16]`

```text
  Position:  White: king d8, queen g4, rook g5, knight f1, bishop a8. Black:
             king g8, knight c4, pawns f7, g7, h7. White to move.
  Stage 0:   black has no threat. White has no loose piece.
  Stage 1:   every white piece is safe; black holds f7, g7 and h7 with pawns.
  Stage 2:   the black king box is f8, g8 and h8, and g8 is the only square it
             still stands on. The guards of the box are the pawns f7, g7, h7
             and the knight c4 covers nothing near the king.
  Stage 3:   g7 has two defenders, the king and the pawn h7, so a plain count
             hides it. But the king alone holds nothing here, and f7 and h7 are
             held by the king alone.
  Stage 4:   white has a mate in reach, black has nothing: mate outranks
             material.
  Stage 5:   source d, sacrifice kind S3: take the pawn next to the king with
             check. 1.Rxg7+ gives the rook for a pawn.
  Stage 6:   black has two replies, 1...Kf8 and 1...Kh8. Both are answered by
             2.Rg8 mate, because the rook on g8 is guarded by the queen g4 down
             the g-file, and after 1...Kf8 the white king on d8 covers e7.
  Stage 7:   one target and one square left in the box: continue, and the box
             is empty after the second move.
  Stage 8:   not needed.
  Stage 9:   the check comes first, and the capture clears the g-file.
  Stage 10:  1.Rxg7+ is forcing, so no quiet audit is needed; no white piece is
             pinned; no white piece is left loose.
  Stage 11:  the trigger, in one line: a king with three squares and two pawns
             that hold only each other.
```


## Where each part comes from

- `[C1 L45]` "Chess Mastery Manual: 400 to 3000 Elo" (other courses), the calculation chapters (candidates, CCT, quiet positions, refutation). Sent 2026-12-07.
- `[C5 L18]` Lecture on new opportunities created inside a line, 12/9/2026. Point 7 is Aagaard's three questions (Grandmaster Preparation: Positional Play, 2012); the positions come from the level 5 file.
- `[C9 L4]` Transcript: Lesson 1.2 of this course, part 1, sent 11.12.2026, on calculation. The lecture is printed in resource 1.pdf. The game is between two computers and its starting position is given there piece by piece. Both examples use that position and the lines printed in the text; every move was run through python-chess.
- `[C14 L16]` Built from L1 to L15 of this file, then tested three times: on nine positions, on thirteen, and on twelve fresh ones, with Stockfish 19 as the judge. The records are in "L16 system test.txt" and "L16 system v2 test.txt". This is version 4, built from the findings of those tests. Both files keep the record of every change.

