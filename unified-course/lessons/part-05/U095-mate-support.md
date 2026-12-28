# U095 · The support mate and the common-square mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U026](../part-04/U026-what-tactic.md) What a tactic is, and why tactics decide games, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *common square* → [U126](../part-07/U126-common-squares.md).

**Merges 2 source lessons:** C5 L187 *The Support Mate*; C5 L215 *The Support Mate With The Queen*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The support mate

1. Two pieces make the mate: one gives the check and the other guards the piece that gives it, two pieces on the same square being enough. The queen is usually the one (the best scorer): she mates, and the bishop, knight or a pawn next to her guards; a queen next to his king with one guard is the most common mate in the middlegame, and most fast games end with this pattern, not a rare one. Look at the squares around his king, every one a possible mating square: name the common square and put two pieces on it, his own pieces possibly being the guard (take his squares and add yours). The first move is a check, driving the king and bringing the guard closer. Keep the queens on: a queen trade takes your best attacking piece away. It is simple, so do not ignore it: look for it in every attack, and do not chase names, the squares matter more than the label. `[C5 L187, C5 L215]`
2. Procedure: name and find the mating square next to his king, find the second piece that can guard it (check which of your pieces can), use a check to gain the tempo, bring the queen there with check, guard her with the other piece, mate (or win the material) and count his replies. Do not trade queens while you attack. Use it when his king has few squares, your queen is already near it, a pawn can guard the mating square, your bishop or knight is near his king, you can check first, queens are still on the board, and the mate is one move away. `[C5 L187, C5 L215]`
3. Limits: a support mate fails when his king can take the checking piece (count the guards before you go in); the queen is lost if the guarding piece is pinned or taken, so check the guard before the sacrifice. `[C5 L187, C5 L215]`

## Examples

### Example 1 · The rook takes on f7 `[C5 L187]`

```text
  Position:  White Ne4, Bg2, Ra1, Qd1, Rf1, Kg1, pawns d3 h3 a2 b2 c2. Black
             Ke7, Qc8, Ra8, Rh8, Nh4, pawns a7 b7 f7 g7 d6 c5 e5 h5. White to
             move.
             FEN r1q4r/pp2kpp1/3p4/2p1p2p/4N2n/3P3P/PPP3B1/R2Q1RK1
  Line:      1.Rxf7+ Ke6 2.Ng5 mate. If 1...Kxf7 then 2.Nxd6+ wins material.
  Idea:      The knight mates on g5 and the bishop on g2 guards him, so the
             support mate is complete.
  Source:    "Sanchez v Alcaraz", level 3 file, puzzle 142.
```

### Example 2 · The pawn goes to f3 `[C5 L187]`

```text
  Position:  White Qb3, Kh2, pawns a4 h4 g3 b2 f2. Black Qe4, Kg4, pawns h6 a5
             f4. White to move.
             FEN 8/8/7p/p7/P3qpkP/1Q4P1/1P3P1K/8
  Line:      1.f3+ Qxf3 2.Qe6+ Kh5 3.Qf5 mate.
  Idea:      The queen mates on f5 and the pawn on g3 guards the square, so the
             mate is safe next to the king.
  Source:    "Tactics avoid a tricky ending", level 5 file, puzzle 239.
```

### Example 3 · The knight mates on f2 `[C5 L215]`

```text
  Position:  White Kg2, Qb3, Ra1, Rf1, Bh3, Bg5, Nc3, Ng3, pawns a2 b2 f2
             d3 e4. Black Kh8, Qh4, Ra8, Rf8, Bc7, Ng4, Nb8, pawns c6 a7
             b7 h7. Black to move.
             FEN rn3r1k/ppb4p/2p5/6B1/4P1nq/1QNP2NB/PP3PK1/R4R2 b
  Line:      1...Rxf2+ 2.Rxf2 Qxg3+ 3.Kh1 Nxf2 mate.
  Idea:      The rook sacrifice pulls the rook away. The queen checks, and
             the knight mates on f2 because her check takes the guard.
  Source:    "Mate in 3", level 3 file, puzzle 270.
```

- Example 2 - The Rook Mates On F8 `[C5 L215]` is the same position and line as U081 Example 2 ([U081](U081-mate-mayet.md)).

## Where each part comes from

- `[C5 L187]` Lecture on the support mate, 12/9/2026. The examples are level 3 and level 5 puzzles; the lecture's game is not in the files.
- `[C5 L215]` Lecture on a support mate with queen and bishop, 12/9/2026. The examples are level 3 and level 3 puzzles; the lecture's game is not in the files.

