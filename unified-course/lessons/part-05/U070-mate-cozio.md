# U070 · Cozio's mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces

**Merges 2 source lessons:** C5 L212 *The Cozio Mate*; C5 L213 *The Cozio Mate In Practice*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The queen mates alone

1. The queen mates alone: one queen is enough for the final check, since his pieces take the squares (the enemy pieces block their own king) and his pawns are walls (a pawn that cannot move back); use his pieces as yours, what blocks him helps you, so do not chase them away. The queen covers the rest, taking every square his pieces leave, and the check is often on the edge, beside the corner. The pattern has a shape: the lecture calls it the dovetail, like two boards joined, and the Cozio mate. One check limits him: the rook check on f1 leaves only one square, after which the queen, covering four squares with the rest walls, mates alone; two squares are blocked by his own pieces. Calculation finds it too (checking every check is enough, even without the name), but the pattern saves time, and forcing moves make it easy: the more you limit him, the shorter the calculation. `[C5 L212, C5 L213]`
2. Procedure: play the limiting check (start with the check that leaves one reply), see where his king must go, list the squares his pieces block, find the queen's mating square (then look for it), check she covers every other square, mate with the queen. Use it when his king is in the corner or has one legal reply, his pieces are crowded, his pawns cannot move, your queen is near his king or corner, and you need a fast finish. `[C5 L212, C5 L213]`
3. Limits: the Cozio mate fails when one of his pieces can move away on the checking move, so check his legal replies first; a forcing move is not always best, the lecture warns a check can help him, so check the mate before you play it. `[C5 L212, C5 L213]`

## Examples

### Example 1 · The queen mates on e5 `[C5 L212]`

```text
  Position:  White Kg4, Qe8, Rh5, Bf5, pawns a2 f4 f7. Black Kh8, Qc5,
             Rf8, pawns d5 a6 h6 b7 g7. White to move.
             FEN 4Qr1k/1p3Pp1/p6p/2qp1B1R/5PK1/8/P7/8
  Line:      1.Rxh6+ gxh6 2.Qe5 mate.
  Idea:      The rook sacrifice pulls the pawn to h6. The queen mates on
             e5, and his own rook, pawns and queen block every square.
  Source:    "Prasca v Aderito", level 5 file, puzzle 496.
```

### Example 2 · The queen mates on g5 `[C5 L212]`

```text
  Position:  White Kg1, Qc7, Rc8, Be4, pawns a2 b3 f3 d5. Black Kg8, Qf4,
             Rf8, Bb5, pawns g3 d4 e5 a6 d6 h6. Black to move.
             FEN 2R2rk1/2Q5/p2p3p/1b1Pp3/3pBq2/1P3Pp1/P7/6K1 b
  Line:      1...Qe3+ 2.Kg2 Bf1+ 3.Kxg3 Qg1+ 4.Kh4 Qg5 mate.
  Idea:      The queen checks until the king walks into the open. His own
             pawn on g3 and bishop on b5 close the squares, and the queen
             mates alone.
  Source:    "Zivkovic", level 9 file, puzzle 305.
```

### Example 3 · The queen mates on h8 `[C5 L213]`

```text
  Position:  White Kh3, Qb3, Bg2, pawns h4. Black Kf2, Qe5, Nf7, pawns f5.
             Black to move.
             FEN 8/5n2/8/4qp2/7P/1Q5K/5kB1/8 b
  Line:      1...Ng5+ 2.hxg5 Qh8 mate.
  Idea:      The knight sacrifice pulls the pawn to g5. The queen mates on
             h8, and his own pawn on f5 and the bishop on g2 leave no
             square.
  Source:    "Dorfman v Tseshkovsky", level 5 file, puzzle 715.
```

### Example 4 · The rook mates on d1 `[C5 L213]`

```text
  Position:  White Kg1, Qe6, Rf1, Nf5, pawns f2 h2 c3 a4 b4 e4. Black Kh8,
             Qd3, Rd8, Bf8, pawns f3 c6 f6 a7 b7 g7. Black to move.
             FEN 3r1b1k/pp4p1/2p1Qp2/5N2/PP2P3/2Pq1p2/5P1P/5RK1 b
  Line:      1...Qxf1+ 2.Kxf1 Rd1 mate.
  Idea:      The queen sacrifice pulls the rook to f1. The rook mates on
             d1, and his own pawn on f3 and bishop on f8 close the
             squares.
  Source:    "Blumenfeld v Alekhine", level 5 file, puzzle 402.
```


## Where each part comes from

- `[C5 L212]` Lecture on the Cozio mate, also called the dovetail mate, 12/9/2026. The examples are level 5 and level 9 puzzles; the lecture's game is not in the files.
- `[C5 L213]` Lecture on a real Cozio mate, Gelfand's game, 12/9/2026. The examples are level 5 puzzles; the Gelfand game is not in the files.

