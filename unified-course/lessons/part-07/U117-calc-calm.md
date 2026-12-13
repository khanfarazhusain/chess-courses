# U117 · Do not panic: calculate

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *spice* → [U124](U124-spices.md); *common square* → [U126](U126-common-squares.md); *passed pawn* → [U168](../part-09/U168-passed-pawns.md).

**Merges 6 source lessons:** C8 L2 *Do Not Panic, Calculate*; C8 L34 *Do Not Panic When The Position Looks Bad*; C8 L113 *Do Not Panic, Calculate*; C8 L136 *Check The King'S Squares Before You Panic*; C8 L156 *Do Not Panic When Your Queen Is Attacked*; C8 L203 *Do Not Panic When You Are Ahead*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Calculate before you panic or resign

1. A threat is a reason to calculate, not a reason to retreat: list the forcing moves before you choose the passive one; write the threat in one sentence (which piece, which square, which move follows), since the answer often sits in the sentence. Intuition can frighten you: a pin or an attack on your queen feels worse than the position is, and a pin is not a loss (count the pieces that can still move; ask which can still move when pinned). A defender who is losing calculates before resigning: the position is lost only when every line loses. Do not resign: a resignation cannot be taken back and a calculation costs a minute (do not resign while a capture exists); stop, do not resign and do not move fast, count for one minute when you feel panic. Do not recapture on reflex: the recapture is one line among several and the one he has prepared. One check can change everything, even in a bad position; in the lectures it forced a choice in which every choice lost material. `[C8 L2, C8 L34, C8 L113]`
2. Order of search under pressure: with few resources left the checks come first (list the checks before you judge the position, and when a threat lands on your king list every check you can give before you defend); count the captures first when checks are few (a capture that only loses a piece is not a resource), and if the captures lose, list the checks. When the checks run out, list the captures, then the major threats (including an attack on the enemy queen: an attacked queen is not a check, so you need not move it at once). A check that gains nothing still belongs on your list; count the opponent's checking replies before you commit. After the reply look at what it stopped guarding (the queen that took a piece stopped guarding d4), the opponent's safe move can be your chance, and look for the unprotected square after it. `[C8 L34, C8 L136, C8 L2, C8 L203, C8 L113]`
3. Judge the final position, not the gain: a line winning material is not good if it leaves him counterplay enough to hold; compare the loss of your queen with your own threat and play the bigger one. Deep calculation costs clock time: save long lines for long time limits, and in a fast game check the forcing moves and play the safe move (check the clock before a long line). Calculation in the opening is a shield: check his checks and captures before taking a pawn. Use it when you are material down (look for the sacrifice that turns defence into attack), when a piece is offered (calculate the capture and the refusal before you take), and when time is short. `[C8 L2, C8 L156]`
4. Limits: "calculate before you resign" fails when the forcing line loses by force and the clock is nearly empty; the same calculation that finds a win also shows when a check gains nothing, and then the quiet defence is right. "Do not panic" is not "do not defend": in most bad positions there is no saving check, and the calm answer is to defend and wait for a mistake; the transcript's position has a resource. `[C8 L2, C8 L34]`

## Worked examples (course 8)

5. Lecture 34: only one check was on the board and every choice lost material; the captures lose, so list the checks; play the only check, look at every reply, for each look at the squares it stopped covering, and take the material or mate the reply gives (the queen that took a piece stopped guarding d4). Use it when your queen is attacked and the position looks lost (list the checks), when you are pinned (ask which pieces can still move), when you have one check (play it before the defensive move). `[C8 L34]`
6. Lecture 113: the position looked lost, the rook had to be taken and the attack looked finished; the opponent's knight check on h6 also hit the rook on f8 (two things under attack). The only legal move was the queen capture on h6, calculated carefully because it lost the queen; he did not take the queen with the bishop because the recapture won material, giving one free moment; the reply check created a weakness, f1 unprotected, and Rxf1 was mate. Do not resign: take the forced capture, then check all the checks. Procedure: play the only legal move, list the replies and the material after each, find the moment when you have a free move, check all the checks from it, use the unprotected square, mate. Tips: a forced move is cheap to calculate. Use it when you are a queen down (calculate the forced capture), only one move is legal (play it and look again), he plays safely (find the weakness), the mate is one check away. Limit: a desperate capture can lose faster and he may find the safe reply that keeps the material; the line needed his choice; when the defender takes the queen the attack ends. `[C8 L113]`
7. Lecture 136: the position looked bad and the checks were calculated before any panic; only one check existed, Rf1+, taking h2 from the king so it had few options: if the king took the rook the queen check won the queen (two passed pawns decided after); if Kg2 the rook stayed and the queen check still won the queen. One check won in both lines; the king's squares were counted first, which made it strong. Procedure: count the king's squares after each check, play the check with the fewest replies, read both replies, win the queen in both, evaluate. Tips: a check that takes a square is strong; both replies can win for you; passed pawns decide the endgame; use it when the position looks bad (count the checks), the king has one square, one check wins both replies, and you win the queen (then evaluate). Limit: a check that wins the queen can still lose to a counter-check and the pawns may be stopped; the position is winning in both lines; count his checks too. `[C8 L136]`
8. Lecture 156: the checks were listed and dropped because the opened file led to no reachable weakness; the capture Rxd3 stayed because the queen reply weakens the rank and the checks reach the king; a queen check on e1 was blocked and the check on f1 was mate. The major threats include an attack on the enemy queen; the move was the pawn to e2, making a killer square on e1: if the queen was taken, the pawn took back and mated. The threat was bigger than the loss of the queen. Procedure: list the checks and keep those reaching a weakness, the captures with spice, the major threats; play the bigger threat; take back and mate if your queen goes. Tips: a killer square wins the game; a pawn can open the square in front of the king; a capture that removes a defender is spice. Use it when your queen is attacked (look for a mate first), a pawn move makes a killer square, the check is blocked (look at the mate), you are a piece up (keep the attack). Limit: a queen attack can also win a piece and he may take your queen with check; count the reply before leaving the queen on the board. `[C8 L156]`
9. Lecture 203: Black was up material and under attack at once; the answer was still to start with the checks (do not panic, check the checks first). Two checks: Qc1+ did nothing and was dropped; Qxb1 had spice, making the whole back rank weak, so it was kept and tested. After it no checks were left and the only capture lost the bishop, so the major threats were listed (Rc8, Bd5, Ba6); Ba6 was best, attacking the queen and keeping control, leaving a simplified position with the exchange and a pawn: the aim when ahead is to trade and keep the win simple. Procedure: when ahead and under attack do not panic; list the checks and drop pointless ones; take the forcing move that makes the back rank weak; when checks run out list captures, then major threats; choose the threat leading to the simplest winning position. Tips: an attack on you does not cancel your own; a weak back rank is spice to use later; when ahead trade pieces, not pawns; a simple win beats a beautiful one. Use it when ahead and in danger (look for forcing moves), when one check does nothing (drop it), the checks are gone (list threats), a trade leaves you up (take it). Limit: the board image sent with this lecture does not fit the spoken line: the enemy knight on a3 can take the queen on b1, so the capture the lecture calls crushing loses the queen for a rook; the lecture's evaluation needs a position where that knight cannot reach b1; since the line could not be checked, no example is taken from it. `[C8 L203]`

## Examples

### Example 1 · Do not resign with a king to attack `[C8 L2]`

```text
  Position:  White: Kh3, Qb5, Ne5, pawns a3, b2, f4, g3, h2. Black: Kh5, Qa6,
             Rc2, pawns a7, b7, f5, g6, h6. White to move, a rook down, and the
             white king is on the edge of the board.
  Line:      1.g4+ fxg4+ 2.Nxg4+ g5 3.Qe8+ Qg6 4.Nf6#.
  Idea:      The black king has no cover. Each check takes one square away from
             it, and the last one mates, whatever the material says.
  Source:    Resource file, puzzle 67, Dekhanov, Uzbekistan 1981. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 2 · Two sacrifices for one king `[C8 L2]`

```text
  Position:  White: Ke1, Qe5, Ra1, Rh1, Bb3, Bh6, pawns a2, b2, c3, g2, h2.
             Black: Kg8, Qb6, Ra8, Re8, Nb5, Bb7, pawns a7, c6, f7, g6, h7.
             White to move.
  Line:      1.Bxf7+ Kxf7 2.Rf1+ Kg8 3.Rf8+ Rxf8 4.Qg7#. The bishop and the
             rook both go, and the mate still arrives.
  Idea:      The first check looks like the worst move on the board, and it is
             the only one that wins. Count the king's squares, not the pieces.
  Source:    Resource file, puzzle 85, Berlin 1937. FEN and line checked with
             python-chess; mate confirmed.
```

### Example 3 · The rook that looked lost `[C8 L34]`

```text
  Position:  White: Kg1, Qd4, Rd1, Re7, Nf2, pawns f4, g3, h2. Black: Kf8,
             Qa5, Rf7, Bc4, Nb4, pawns a7, b6, f5, g6, h6. White to move.
  Line:      1.Re8+ Kxe8 2.Qd8#. The rook goes to e8 and is taken, and the
             queen mates on d8.
  Idea:      The first move looks like a rook given for nothing, and it is the
             check that wins. The king must take, and the square it leaves is
             the mating square. Look at the checks before the fear.
  Source:    Resource file, puzzle 10573, Bisguier-Geisler 1991. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 4 · The rook takes on h7 `[C8 L34]`

```text
  Position:  White: Kg1, Qe4, Rf1, Rh3, Bb2, Be6, pawns a4, b4, f2, f5, g2,
             h2. Black: Kh8, Qc7, Ra8, Rd8, Ba7, Nd7, pawns b6, c5, d4, f6,
             g7, h7. White to move.
  Line:      1.Rxh7+ Kxh7 2.Qh4#. The rook takes the pawn on h7 and is taken,
             and the queen mates on h4.
  Idea:      The sacrifice opens the h-file and the king has to take. A position
             that looks bad can hold a forced mate, and the check is the way to
             find it.
  Source:    Resource file, puzzle 10554, De Firmian-Formanek 1987. FEN and
             line checked with python-chess; mate confirmed.
```

- Example 1 - The Queen On H2 `[C8 L113]` is the same position and line as U031 Example 51 ([U031](../part-04/U031-pin-exploit.md)).
### Example 5 · The bishop on d4 `[C8 L113]`

```text
  Position:  White: Kf2, Qf5, Rc1, Rd1, Bd5, pawns a2, b2, e4, f3, g2. Black:
             Kh6, Qf4, Rh4, Rg6, Be5, pawns a6, b7, d6, h7. Black to move.
  Line:      1...Bd4+ 2.Rxd4 Rxg2+ 3.Kxg2 Rh2+ 4.Kg1 Qg3+ 5.Kf1 Qf2#. The
             bishop checks on d4 and is taken, and the queen mates on f2.
  Idea:      The bishop offer is the only check, and the rooks take the second
             rank. The queen mates on f2 with no defence.
  Source:    Resource file, puzzle 1303, Hajtun-Fabian 1953; first used in L67.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 6 · The queen on a8 `[C8 L136]`

```text
  Position:  White: Kb1, Qc6, Rd1, Rf1, pawns a2, b2, c3, d6, g3, h2. Black:
             Ke8, Qe5, Rd7, Rf8, Bg7, pawns b5, e6, h7. White to move.
  Line:      1.Qa8+ Rd8 2.d7+ Ke7 3.Qa3+ b4 4.Qxb4+ Qd6 5.Qxd6#. The queen
             checks on a8, the rook blocks on d8, and the pawn checks on d7.
  Idea:      The check takes a square and the pawn move opens the diagonal, and
             the queen mates on d6. Few replies, short line.
  Source:    Resource file, puzzle 14011, Baklan-Belozerov 2006; first used in
             L73. FEN and line checked with python-chess; mate confirmed.
```

### Example 7 · The queen on c6 `[C8 L136]`

```text
  Position:  White: Ke2, Qh6, pawns a6, c4, d3, e4. Black: Ka7, Qe7, pawns b6,
             c7, e5, h4. White to move.
  Line:      1.Qc6 Kxa6 2.Qa8#. The queen goes to c6, the king takes the pawn
             on a6, and the queen mates on a8.
  Idea:      The quiet move takes the a8 square, and the king must walk into it.
             The king's squares were counted first.
  Source:    Resource file, puzzle 10559, Svidler-Ivanchuk 2008; first used in
             L56. FEN and line checked with python-chess; mate confirmed.
```

### Example 8 · The queen on b4 `[C8 L156]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The queen is under no attack here, but the check on b4 shows the
             rule: the check comes before the safe square. The mate is on h4.
  Source:    Resource file, puzzle 10555, Short-Spassky 1993; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 9 · The rook on h7 `[C8 L156]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      White gives material away and keeps the checks. The mate comes
             last, so the queen and rook can both go.
  Source:    Resource file, puzzle 1432, Caruana-Wojtaszek 2014; first used in
             L62. FEN and line checked with python-chess; mate confirmed.
```

- Example 1 - The Queen On B3 `[C8 L203]` is the same position and line as U031 Example 49 ([U031](../part-04/U031-pin-exploit.md)).
- Example 2 - The Queen On H2 `[C8 L203]` is the same position and line as U024 Example 29 ([U024](../part-03/U024-safety-check.md)).

## Where each part comes from

- `[C8 L2]` Transcript: the second lecture sent 10.12.2026, on why calculation matters, including its "do not panic, calculate" example. That position appears in broken notation, so it cannot be rebuilt and is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 67 and 85). Each FEN and each line was run through python-chess.
- `[C8 L34]` Transcript: the lecture on holding your emotions and calculating, sent 10.12.2026. Its position (a knight check on c2, then d4) has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10573 and 10554). Each FEN and each line was run through python-chess.
- `[C8 L113]` Transcript: the lecture on the position that looked lost and the check that won, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1389, first used in L56. Example 2 repeats puzzle 1303, first used in L67.
- `[C8 L136]` Transcript: the lecture on the rook check on f1, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14011, first used in L73. Example 2 repeats puzzle 10559, first used in L56.
- `[C8 L156]` Transcript: the lecture on the rook capture on d3 and the queen attack, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 10555, first used in L52. Example 2 repeats puzzle 1432, first used in L62.
- `[C8 L203]` Transcript: the lecture on the checks on c1 and b1 and the bishop move to a6, sent 10.12.2026. The board image sent with it was checked, but its position does not fit the spoken line, so it is not used: see CONTRARY. Example 1 repeats puzzle 1432, first used in L62. Example 2 repeats puzzle 1389, first used in L56.

