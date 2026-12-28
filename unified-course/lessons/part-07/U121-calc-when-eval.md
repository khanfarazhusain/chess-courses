# U121 · Evaluate at the right moment: quiet positions and the horizon

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U097](../part-06/U097-principles-first.md) Why principles come before memorisation, and how the rules are shortcuts, [U098](../part-06/U098-opening-order.md) The order in your head: king safety, then the centre, then development, [U099](../part-06/U099-development.md) Development: what it really means and the development race, [U100](../part-06/U100-centre.md) The centre: occupy it or control it from a distance, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *spice* → [U124](U124-spices.md); *common square* → [U126](U126-common-squares.md); *lock* → [U128](U128-lock-king.md); *prophylaxis* → [U154](../part-08/U154-prophylaxis.md).

**Merges 6 source lessons:** C8 L8 *Evaluate At The Right Moment*; C8 L14 *Judge The Related Positions*; C8 L21 *Do Not Stop At The Horizon*; C8 L30 *Know When To Stop Calculating*; C8 L119 *Win Material, Then Evaluate*; C8 L241 *The Check That Ends In A Dead End*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Evaluate at the end of the line

1. Evaluate at the end of the line and only when the forcing moves are finished: play the line until no check, capture or mate threat is left, check the position again (is it really quiet?), and judge material, king safety, piece activity and pawn structure (keep the judgement simple so you can judge more positions). Do not stop at the gain: count what the line did to your pawns, your king and the opponent's activity, and ask what it did to your own position. This is the horizon effect: a capture looks good now and loses a few moves later. Over-forcing releases the opponent's pieces: a forcing line can be anti-positional even when it wins material; if your forcing moves improve his pieces, stop forcing. Compare lines by their final judgement, not the material inside them: write the judgement in one sentence and compare it with the other line, preferring the line that keeps your position healthy if close. A free pawn is not a judgement; the last check in the line decides; ask who is better after ten more moves, not after the capture. A judgement is only as good as the moment it is made: one check can change everything. `[C8 L8]`
2. Use it when you have won a pawn and he has play (judge the whole position), a forcing line looks strong (check what it leaves behind), you choose between two captures (compare the positions after both), and you are about to pin a piece (check the checks first). Limit: timeless evaluation is not possible in a sharp position: a line judged winning can be refuted by a move you did not count, so the judgement is only as good as the calculation under it; in a fast game the evaluation is short and rough, the right moment mattering more than the depth. `[C8 L8]`

## The horizon

3. The horizon is the end of your calculation: you cannot see past it, and an engine sees further; it lies to you when a line looks won at its edge and is lost a few moves later. Some things cannot be taken back: a pawn move weakens a square for the rest of the game (a promise you cannot break), and counterplay is hard to stop once it starts. Calculate until the position is quiet: a position with a check or mate threat left is not a place to judge, and a spice (a caged king, a live mate threat) is a signal to go deeper; do not stop the line while a check is on the board, a king in a cage is a reason to look further, and being a queen down is not a reason to stop if mate is near. Time control sets the depth: in blitz you stop at "good enough", in a long game you go on to the quiet position, and in a fast game you stop earlier and accept a rougher judgement. `[C8 L21]`
4. Procedure: play the line to where you want to stop, ask what forcing move is left for either side, continue if a check, capture or mate threat remains, name what cannot be taken back (a pawn move, an open line, new counterplay), judge only a quiet position. Use it when your line ends quietly (judge it there), when you are a piece down in a line (look for the mate before you reject it), when you want to play a pawn move (look past it), and when the opponent gets counterplay (go back and prevent it). Limit: the horizon is a fact, so the advice is not "calculate further": a player who tries to see everything runs out of time and plays badly; the depth depends on the clock and your energy and "good enough" is a fair target in a fast game; the method lowers the risk, it does not remove it. `[C8 L21]`

## Judging your own move: forced replies and prophylaxis

5. The judgement of your move must include the positions he can force: a strongly related position is one you reach by force, and if it is bad the move is bad, however good it looks on general principles; a natural move with a bad forced reply is a bad move, and is not judged until you have seen his checks. In Capablanca-Alekhine, game 1, Rf1 looked natural, but the forcing replies ...Nb4 and ...Qf5 changed the judgement of the whole position. Prophylaxis is the answer: stop his forcing move before it exists; the move is strengthening when the weakness it leaves cannot be exploited (a pawn move that stops one piece can open a square for another; it strengthens the position when its own weakness is safe). Time control decides the depth: in blitz you accept the risk, with more time you calculate his forcing replies (the longer the control, the more this work pays). `[C8 L14]`
6. Procedure: choose your candidate, list his forcing replies to it, play each one or two moves and judge the new position; if one reply is dangerous look for the move that prevents it, check that the preventing move creates no worse weakness, compare the two judgements and choose. Use it when you like a natural developing move (check the forcing reply first), one of his pieces has an active jump (take the square away), you are short of time (accept the risk on purpose, not by accident), and you have a long game (calculate his forcing replies before you commit). Limit: prophylaxis can go too far: a move that stops one threat can weaken a square, slow your development, or answer a threat he never intended; the cure must not be worse than the problem; in a fast game checking every forcing reply costs more time than it saves; it is a risk control, not a duty on every move. `[C8 L14]`

## Common sense

7. Calculation has a cost: a line that wins a pawn but opens your king is not good, and a pawn is not worth an open king. Common sense checks the calculation: the centre, king safety, the pawn structure. If your line looks like a greedy computer from the 1980s, stop (if it feels like greed, it is greed). A quiet positional move can be stronger than the deepest line. Find the moment to cash out: take the small safe advantage and stop calculating when the position is better and safe; time is part of the decision, and a long line that leaves no clock is a loss, so keep time for the rest of the game. `[C8 L30]`
8. Procedure: play the line and look at your own position at the end; ask what it did to your king, centre and pawns; if the answer is damage for a pawn, drop the line; look for the quiet move that improves the position; take the safe advantage. Use it when your line grabs a pawn far from the kings (check your own king first), you have a small edge (take it and stop), the clock is low (play the positional move), and the line is unclear (improve a piece instead). Limit: stopping too early is also a mistake: a player who refuses to calculate can miss a forced win one move away and "common sense" can become an excuse for laziness; the transcript's point is about the direction of the search, not its length, and in a sharp position the calculation has to be done. `[C8 L30]`

## Worked examples (course 8)

9. Lecture 119: one check existed, Rxf7+, calculated to the end. The capture left d6 weak: the knight check on d6 won the queen whatever the king did; Ke6 was worse (the knight check on g5 was mate because the bishop covered d5); the best defence was Kd8, and the knight still took on d6 for a lot of material. There was no mate and the position was simply winning: the transcript evaluated it and stopped looking. Calculate the material, then evaluate: a win does not have to be a mate. Procedure: play the one check and the reply, name the square the check makes weak, win the material on it, compare the replies by the material they lose, count the material at the end, evaluate and stop. A winning position is a result: stop when it is clearly winning. Use it when one check follows to the material, the king has three replies (count each), no mate exists (take the material), and you are a piece up (evaluate and play). Limit: a material win can be only a small edge in a blocked position and the evaluation can be wrong; this position is clearly winning; without a clear edge look for more. `[C8 L119]`
10. Lecture 241: three checks were on the board: Bh6+, Qf8+ and Qxf6+. Qxf6 was dropped (the piece was well protected, no follow-up); Bh6+ was tested and dropped (no exploitable weakness, every line a dead end); Qf8+ was kept: it drove the king to g8 and took e8 away from it. Bh6+ then came with the king on g8, and e8 was a killer square because the king had left it: super cute, the same bishop check winning only after the queen check. Procedure: list the checks and test the quiet ones first, drop a check when every line reaches a dead end, play the check that moves the king, look at the square the king left, mate there. Tips: a check that only develops is not a plan; a dead end in every line is a real answer, move to the next check; the square the king left is often the mating square; the order of two checks can decide the game. Use it when one check looks natural (test the less natural one), every line stops (the check is not the win), the king moves (look at the square behind it). Limit: the bank position for puzzle id 686 was checked with python-chess: White has no queen in it so Qf8+ is not legal; the lecture's position is not that puzzle, so no example comes from it. `[C8 L241]`

## Examples

### Example 1 · A pawn is not the point `[C8 L8]`

```text
  Position:  White: Kf1, Qf3, Rd1, Re1, Na3, Bb3, Bc7, pawns a2, b2, c3,
             d5, g2, h3. Black: Kg8, Qh4, Re8, Rf8, Bb7, Bc5, Ne4, pawns
             a6, b5, f5, g5, h7. Black to move. White has just taken a pawn
             with the bishop on c7.
  Line:      1...Nd2+ 2.Rxd2 Qxe1#. The knight gives itself for one tempo and
             the queen mates on e1.
  Idea:      White counted the pawn and stopped there. The judgement came
             before the forcing moves were finished: one check changes the
             whole picture.
  Source:    Resource file, puzzle 1383, Stoliarov-Gufeld, Kiev 1958. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 2 · The move that looked solid `[C8 L8]`

```text
  Position:  White: Kf3, Be8, Re6, Re2, pawns a2, b3, c2, d3, f2, h5.
             Black: Kh7, Qa1, Rg5, pawns a7, b7, c6, d6, d4, g6, h6. Black
             to move. White has just played 32.R7e6, an active rook move.
  Line:      1...Qh1+ 2.Kf4 Qh4+ 3.Kf3 Qg4#. The white king has pawns around
             it, and not one of them helps.
  Idea:      The rook move looked solid and lost by force. A judgement made
             after the first move only would have missed it: the checks were
             never counted.
  Source:    Resource file, puzzle 1457, CycloneGU-Nexus60000, ChessWorld
             2007. FEN and line checked with python-chess; mate confirmed.
```

### Example 3 · The pawn move that made the threat `[C8 L14]`

```text
  Position:  White: Kg1, Qg5, Rd8, Bb2, Be4, pawns a3, e2, e5, f2, g3, h2.
             Black: Kg8, Qb3, Rb8, Re8, Nb6, pawns a7, c5, c6, f7, g7. White
             to move.
  Line:      1.e6 Qxb2 2.exf7+ Kxf7 3.Qg6+ Kf8 4.Qxe8#. The pawn goes to e6
             and makes exf7+ a threat, and the forced line ends with the queen
             on e8.
  Idea:      The quiet pawn move is the strongest move in the position because
             of the position it leads to, not because it wins material at
             once. Judge the end of the line, and the pawn move makes sense.
  Source:    Resource file, puzzle 490, Olafsson-Alexander 1956. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 4 · The king has to walk `[C8 L14]`

```text
  Position:  White: Kb1, Qd2, Rd8, Nf6, pawns b3, c4, g4, h2. Black: Kg7,
             Qa5, Rg6, Nb4, pawns a7, c5, e6, g5, h7. White to move.
  Line:      1.Rd7+ Kxf6 2.Qc3+ e5 3.Qf3+ Ke6 4.Qf7#. The rook check drives
             the king out, and three queen checks finish the game.
  Idea:      Each position on the way has to be judged, because the king's
             square decides the next check. The line is long and every move is
             forced; the judgement is made at the end, not at the first check.
  Source:    Resource file, puzzle 1531, Vasyukov-Grushevsky 1959. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 5 · The queen is given first `[C8 L21]`

```text
  Position:  White: Kh1, Qf3, Rf1, Bg2, Nh4, Nh6, pawns a2, e4, g5, h3.
             Black: Kg7, Qd2, Rb8, Rf8, Bd4, Nh7, pawns a7, c5, d6, e7, f7,
             h5. White to move.
  Line:      1.Qxf7+ Rxf7 2.Rxf7+ Kh8 3.Ng6#. The queen is given on f7, the
             rook on f8 must take, and the rook on f1 takes back.
  Idea:      A human stops when the queen goes, because the material looks
             lost. The king is in a cage, so the material is not the point.
             The knight mates on g6, two moves past the place where the
             calculation stopped.
  Source:    Resource file, puzzle 1801, Dannevig-Fossan 1988. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 6 · A check in the middle of the line `[C8 L21]`

```text
  Position:  White: Kh1, Qg5, Rg1, Rh8, Bc2, Ba3, pawns a4, b3, c4, e4, f5.
             Black: Kf8, Qc6, Rd7, Rd8, Bg8, Nf6, pawns a5, b7, d6, e5, g7.
             White to move.
  Line:      1.Qxf6+ Rf7 2.Rxg7 Qxe4+ 3.Bxe4 Rxf6 4.Rhxg8#. The queen takes
             the knight, black blocks with the rook, and White takes on g7.
             Black then gives a check with the queen, and White mates on g8.
  Idea:      The line has seven moves and a black check in the middle. A
             calculation that stops at the sacrifice, or at that check, never
             sees the mate on g8. Keep going while a check or a forcing move
             is left.
  Source:    Resource file, puzzle 866, Polgar-Gocheva 1990. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 7 · The bishop next to the king `[C8 L30]`

```text
  Position:  White: Kg1, Qh5, Ra1, Bc4, Bg5, pawns a5, b2, c3, f2, g2, g6.
             Black: Kg8, Qe6, Rb8, Rd8, Bb7, Nd5, pawns a6, b4, c7, e5, g7.
             White to move.
  Line:      1.Be7 Qxe7 2.Qh7+ Kf8 3.Qh8#. The bishop steps to e7 and is
             taken, and the queen mates on h8.
  Idea:      The greedy captures on d5 and e5 are available, and they are not
             the point. The bishop move takes a square from the king, and the
             mate follows. Count the king's squares, not the material.
  Source:    Resource file, puzzle 14061, Adams-Tumurhuyag 1994. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 8 · The queen goes to d6 `[C8 L30]`

```text
  Position:  White: Kg1, Qf4, Rd4, Bb3, Nc6, pawns a2, b2, e3, g2, h4. Black:
             Ke8, Qb6, Re7, Bg7, Nh5, pawns a5, b4, g6, h7. White to move.
  Line:      1.Qd6 Qc7 2.Qd8+ Qxd8 3.Rxd8#. The queen attacks the rook on e7,
             then gives herself on d8, and the rook mates.
  Idea:      Two simple moves and one sacrifice, and no material gained until
             the mate. The queen move is quiet and it forces an answer. This is
             the moment to stop looking for more and play the clear line.
  Source:    Resource file, puzzle 10372, Iuldachev-Badalov 2005. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 9 · The rook on h7 `[C8 L119]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The capture is followed to the end, and the pawn gives the mate.
             Every check is forced, so the material does not decide.
  Source:    Resource file, puzzle 1741, Rombaldoni-Barillaro 2008; first used
             in L76. FEN and line checked with python-chess; mate confirmed.
```

### Example 10 · The rook on g7 `[C8 L119]`

```text
  Position:  White: Kf2, Rc7, Nh5, pawns a2, b2, d4, g3, h4. Black: Kg6, Re4,
             Nh6, pawns a7, d5, e6, g7. White to move.
  Line:      1.Rxg7+ Kxh5 2.Rg5#. The rook takes on g7 with check, the king
             takes the knight on h5, and the rook mates on g5.
  Idea:      The capture wins a pawn and the king must take, and the mate follows
             at once. The material is a step, not the goal.
  Source:    Resource file, puzzle 10538, Amura-Bulcourf 1996; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 11 · The square the rook left `[C8 L241]`

```text
  Position:  White: Kg2, Qd5, Rd8, Bc4, pawns a4, e3, f2, g3, h2. Black: Kh7,
             Qc1, Rg7, Nb3, pawns a5, b6, e4, f5, g6, h4. White to move.
  Line:      1.Rh8+ Kxh8 2.Qd8+ Kh7 3.Qxh4#. The rook gives itself on h8, and
             the queen takes the square the rook has just left.
  Idea:      A cleared square is a freed square. The move that looks like a
             loss opens the eighth rank, and the queen uses it with check. Look
             at the square behind the piece you are ready to give.
  Source:    Resource file, puzzle 9093, Finegold-Knoppert 1991; first used in L18. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 12 · The queen on f7 `[C8 L241]`

```text
  Position:  White: Kg1, Qd5, Ra1, Re4, Bc4, pawns a2, b2, f2, g2, h2. Black:
             Kg8, Qg5, Ra8, Rf8, Bc8, Nf5, pawns a7, b7, d6, f7, g7, h7.
             White to move.
  Line:      1.Qxf7+ Rxf7 2.Re8#. The queen is given on f7, the rook takes
             her, and the rook mates on e8.
  Idea:      The queen check drives the defender onto the square that blocks the
             back rank, and the rook mates on e8. The last check is the only
             one that matters.
  Source:    Resource file, puzzle 10555, Euwe-Van Mindeno 1927; first used in L52. FEN and line
             checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C8 L8]` Transcript: the lecture on evaluation at the end of calculation, sent 10.12.2026. Its example (a pin refuted by ...Bxf7+ and ...Qxd4) is described with spoken moves and no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1383 and 1457). Each FEN and each line was run through python-chess.
- `[C8 L14]` Transcript: the lecture on strongly related positions, sent 10.12.2026. Its game, Capablanca-Alekhine, World Championship 1927, game 1, is named but the transcript gives no position and no full score, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 490 and 1531). Each FEN and each line was run through python-chess.
- `[C8 L21]` Transcript: the lecture on the horizon effect, sent 10.12.2026. Its example (bishop takes g7, then bishop takes f6 and rook h8, answered by queen takes d1 check) is described with spoken moves and no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1801 and 866). Each FEN and each line was run through python-chess.
- `[C8 L30]` Transcript: the lecture on horizon effects and when to stop calculating, sent 10.12.2026. Its game, Carlsen-McShane, is described in spoken moves with no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 14061 and 10372). Each FEN and each line was run through python-chess.
- `[C8 L119]` Transcript: the lecture on the rook capture on f7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1741, first used in L76. Example 2 repeats puzzle 10538, first used in L52.
- `[C8 L241]` Transcript: the lecture on the bishop check on h6, the queen check on f8 and the mate on the square the king left, sent 10.12.2026. The user gave puzzle id 686. That position was checked and does not fit the lecture, so the two examples below are checked examples of the same method.

