# U074 · Fool's mate and Scholar's mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](U059-mating-net.md) Building the mating net: take the escape squares

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *king in the centre* → [U107](../part-06/U107-king-centre-punish.md).

**Merges 2 source lessons:** C5 L220 *The Fool'S Mate Pattern*; C5 L238 *The Scholar'S Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The queen and a boxed king on a diagonal

1. It is a shape, not a move order: a queen and a boxed king, not the two-move mate. The queen needs no help, since his own pieces take the escape squares; the diagonal is the real target and any pawn move can open it. The king in the centre is the victim (he cannot castle out of it), pawn moves create weaknesses (the lecture calls it a triangle of death), and the Dutch Defence can allow it, a weakened diagonal being enough. Take the pattern apart: independence lets you use it in many games. `[C5 L220]`
2. Procedure: look along the diagonal to his king, find which pawn move opens it, count the squares his own pieces block, watch pawn moves near his king, bring the queen to the diagonal, mate and count his replies. Use it when his king has not castled, his pawns block his own flight, a pawn move weakens a diagonal, and in fast games. Limit: the queen alone is not enough if his king has one free square; count his squares before the sacrifice. `[C5 L220]`

## The schoolboy mate on f7

3. The mate is on f7: the queen takes the pawn with check; f7 is the soft spot, guarded by the king alone, and the bishop on c4 supports her, two pieces attacking the square. The name means a novice (the old word meant a schoolchild); other languages have other names, with shepherd's mate and shoemaker's mate common. Combine and win: teaming the pieces wins games. It does not scale up: strong players punish it, so do not play it as an opening; use it as a lesson, not a plan. `[C5 L238]`
4. Procedure: bring the bishop to c4, count the guards (defenders) of f7, take and mate; aim at f7 when he has not castled. Use it against a careless Nf6, in bullet games as a surprise, to teach the weak square f7, and to show how pieces combine. Limit: it fails when his knight or queen guards f7, then the queen is only a target. `[C5 L238]`

## Examples

### Example 1 · The queen mates on e5 `[C5 L220]`

```text
  Position:  White Kg4, Qe8, Rh5, Bf5, pawns a2 f4 f7. Black Kh8, Qc5,
             Rf8, pawns d5 a6 h6 b7 g7. White to move.
             FEN 4Qr1k/1p3Pp1/p6p/2qp1B1R/5PK1/8/P7/8
  Line:      1.Rxh6+ gxh6 2.Qe5 mate.
  Idea:      The rook sacrifice pulls the pawn away. The queen mates on
             e5, and his own pieces close every square.
  Source:    "Prasca v Aderito", level 5 file, puzzle 496.
```

### Example 2 · The queen mates on g7 `[C5 L220]`

```text
  Position:  White Ka2, Qe3, Rg1, Bb3, Ne5, pawns b2 a4 d4 f4. Black Kh8,
             Qf5, Rh3, Rc8, pawns b4 a5 h5 c6 e6 f7 h7. White to move.
             FEN 2r4k/5p1p/2p1p3/p3Nq1p/Pp1P1P2/1B2Q2r/KP6/6R1
  Line:      1.Nxf7+ Qxf7 2.Qe5+ Qg7 3.Qxg7 mate.
  Idea:      The knight sacrifice pulls the queen to f7. The queen then
             mates on g7, where his own pieces cannot reach her.
  Source:    level 5 file, puzzle 240.
```

- Example 1 - The Queen Mates On F7 `[C5 L238]` is the same position and line as U064 Example 2 ([U064](U064-mate-anson.md)).
- Example 2 - The Queen Mates On G7 `[C5 L238]` is the same position and line as U074 Example 2 in this lesson.

## Where each part comes from

- `[C5 L220]` Lecture on the fool's mate as a pattern, with the Dutch defence, 12/9/2026. The examples are level 5 puzzles; the lecture's game is not in the files.
- `[C5 L238]` Lecture on the scholar's mate, 12/9/2026. The examples are level 1 and level 5 puzzles; the lecture's game is not in the files.

