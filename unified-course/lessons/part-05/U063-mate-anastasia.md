# U063 · Anastasia's mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](U059-mating-net.md) Building the mating net: take the escape squares

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *lock* → [U128](../part-07/U128-lock-king.md).

**Merges 3 source lessons:** C5 L198 *Anastasia'S Mate*; C5 L199 *Anastasia'S Mate In A Real Game*; C8 L102 *Anastasia'S Mate By Calculation*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Anastasia's mate

1. The name comes from a novel, Anastasia and the game of chess (1803); young players find it too (the lecture's game is from a junior event, and White resigned because the mate was clear). The knight takes the two squares: from e7 (or f5) it covers g8 and g6 (g7 and g8), so a king on the h-file has no step; his own g-pawn on g7 blocks him. A knight in front of the king covers escape squares; keep it there. The queen is sacrificed on h7 (or a check on h5 forces the g-pawn to take), pulling the king onto the file and opening it; a quiet rook move such as Re1 may come first to prepare. The rook comes to the file with check, on h3 or h1, and mates a king with no steps (a rook on the h-file mates a king on h2). Be excited when his squares go: a king with no steps is a mating signal, not a small gain. Pattern first, then checks: calculation and pattern work together, the pattern showing the aim and the checks giving the proof. If the king refuses the sacrifice and stays, win slowly with normal moves. `[C5 L198, C5 L199, C8 L102]`
2. Procedure: note the king on the h-file (the file where it must stand); put the knight on e7 or f7, check it covers g6 and g8, and keep it near the king's squares; drag the king to the h-file with a sacrifice or find the check that opens the file (take the h-file with a check, not a quiet move); bring the rook to the file with check; mate, counting his blocks on the file and confirming no block is legal. `[C5 L198, C5 L199]`
3. Use it when his king is on h7 or h8 after castling short, your knight can reach e7 or is near his corner, a rook can come to the h-file, his g-pawn blocks his king or must take on h5, and the h-file can be opened with tempo. `[C5 L198, C5 L199]`
4. Worked example (course 8, lecture 102): two checks, Ng3+ and Qxh2+. Ng3+ was dropped: it gave the king an escape square, an anti-lock move (a lost move). Qxh2+ kept the cage, the knight still covering the escapes, so the king had to take, and it opened the h-file for the rooks; Rh4 was mate. The pattern has a name, Anastasia's mate, but the calculation finds it anyway: use the pattern as a hint and the calculation as the proof; patterns save time, not calculation. Procedure: list the checks, drop those that give the king a square, keep the capture that holds the cage, look at the file it opens, mate with the rook there, name the pattern only after the mate is confirmed. If the king must take on h2, bring the rook; if the pattern looks familiar, still calculate. `[C8 L102]`
5. Limits: the queen sacrifice loses when the rook cannot reach the file in one move (count its route before giving the queen); the mate fails if his king can step to the g-file, so check your knight or bishop covers g6 and g8; a named pattern can mislead when one detail differs (the transcript's line is a forced mate), so check the knight really covers both escape squares. `[C5 L198, C5 L199, C8 L102]`

## Examples

### Example 1 · The bishop takes the king's squares `[C5 L198]`

```text
  Position:  White Kh1, Qh6, Rg1, Rg3, Bd3, Nf3, pawns a2 f2 h2 f5 g7.
             Black Kg8, Qd6, Rf7, Rd8, Bb6, Na5, pawns b4 c5 e5 a7 h7.
             White to move.
             FEN 3r2k1/p4rPp/1b1q3Q/n1p1pP2/1p6/3B1NR1/P4P1P/6RK
  Line:      1.Qxh7+ Kxh7 2.f6+ Kg8 3.Bh7+ Kxh7 4.Rh3+ Kg8 5.Rh8 mate.
  Idea:      A bishop does the knight's work here. The queen sacrifice
             pulls the king out, and the rook mates on the h-file.
  Source:    "Must be a quick finish here??", level 9 file, puzzle 41.
```

### Example 2 · The queen blocks her own king `[C5 L198]`

```text
  Position:  White Ka2, Qh1, Re3, Rb7, Be6, pawns b2 c2 a3. Black Kh8, Qf6,
             Rf8, Bg7, Nd4, pawns g6 a7 h7. White to move.
             FEN 5r1k/pR4bp/4Bqp1/8/3n4/P3R3/KPP5/7Q
  Line:      1.Qxh7+ Kxh7 2.Rh3+ Qh4 3.Rxh4 mate.
  Idea:      The queen sacrifice drags the king to h7. His queen must block
             on h4, and the rook takes her with mate.
  Source:    "Garcia v Letelier", level 5 file, puzzle 592.
```

### Example 3 · The queen takes on h6 `[C5 L199]`

```text
  Position:  White Kg1, Qh4, Rd1, Rh3, Bg2, Be5, pawns a2 c2 h2 b3 e3 g5.
             Black Kh7, Qf7, Rf2, Rf8, Bc5, Be6, pawns e4 b6 h6 a7 g7.
             White to move.
             FEN 5r2/p4qpk/1p2b2p/2b1B1P1/4p2Q/1P2P2R/P1P2rBP/3R2K1
  Line:      1.Qxh6+ gxh6 2.Rxh6+ Kg8 3.Rh8 mate.
  Idea:      The queen sacrifice pulls the pawn away and clears the file.
             The rook mates on h8 while his own pieces hold the king in.
  Source:    "Weiss v Kulhanek", level 5 file, puzzle 614.
```

### Example 4 · The rook goes to h8 `[C5 L199]`

```text
  Position:  White Kh1, Qg5, Rd1, Rh4, Bg2, pawns h2 g3 b4 e5 f6. Black
             Kh7, Qf5, Rb3, Rd8, Be8, pawns a4 d5 h5 g6 a7 f7. White to
             move.
             FEN 3rb3/p4p1k/5Pp1/3pPqQp/pP5R/1r4P1/6BP/3R3K
  Line:      1.Rxh5+ Kg8 2.Rh8+ Kxh8 3.Qh6+ Kg8 4.Qg7 mate.
  Idea:      The rook sacrifice clears the h-file. The queen then mates on
             g7, and her own pawn on f6 guards that square.
  Source:    "Rahmann v Saeed", level 5 file, puzzle 461.
```

- Example 1 - The Rook On H7 `[C8 L102]` is the same position and line as U031 Example 50 ([U031](../part-04/U031-pin-exploit.md)).
### Example 5 · The rook on g7 `[C8 L102]`

```text
  Position:  White: Kf2, Rc7, Nh5, pawns a2, b2, d4, g3, h4. Black: Kg6, Re4,
             Nh6, pawns a7, d5, e6, g7. White to move.
  Line:      1.Rxg7+ Kxh5 2.Rg5#. The rook takes on g7 with check, the king
             takes the knight on h5, and the rook mates on g5.
  Idea:      The knight covers the escape squares, and the rook mates next to
             the king. The king is dragged to the edge with no square left.
  Source:    Resource file, puzzle 10538, Amura-Bulcourf 1996; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C5 L198]` Lecture on Anastasia's mate, with the Spassky game, 12/9/2026. The examples are level 9 and level 5 puzzles; the Spassky game is not in the files.
- `[C5 L199]` Lecture on a junior game, Hamara? against Carlsen, 2003, 12/9/2026. The examples are level 5 and level 5 puzzles; the game is not in the files.
- `[C8 L102]` Transcript: the lecture on the knight check on g3 and the queen capture on h2, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1741, first used in L76. Example 2 repeats puzzle 10538, first used in L52.

