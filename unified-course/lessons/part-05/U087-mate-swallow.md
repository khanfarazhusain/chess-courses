# U087 · Swallow's tail mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces

**Merges 1 source lesson:** C5 L240 *The Swallow'S Tail Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The gridiron mate

1. Two diagonals form a triangle with the king between them: the king has two walls, his own pieces making one and your piece the other, and the queen mates inside, checking on the square the walls leave. It looks like a table (the French gridiron has a round top and two columns), is close to the epaulette (if the king stood one square back, the same pieces would be epaulettes), and the name comes from real life, the lecture liking such pictures. Count the walls, not the name: two walls and one check are enough. `[C5 L240]`
2. Procedure: find the two diagonals (lines) that trap him, put your queen on the square between them (find the queen's mating square), clear it with a sacrifice, count his king's squares, mate with the queen. Use it when his king is on the edge, his own pieces block him, your queen is near his corner, and two lines cross near him. Limit: one open square is enough for him to escape; count all of them before the sacrifice. `[C5 L240]`

## Examples

### Example 1 · The queen mates on g5 `[C5 L240]`

```text
  Position:  White Kg1, Qc7, Rc8, Be4, pawns d5 b3 f3 a2. Black Kg8, Qf4,
             Rf8, Bb5, pawns a6 d6 h6 e5 d4 g3. Black to move.
             FEN 2R2rk1/2Q5/p2p3p/1b1Pp3/3pBq2/1P3Pp1/P7/6K1
  Line:      1...Qe3+ 2.Kg2 Bf1+ 3.Kxg3 Qg1+ 4.Kh4 Qg5 mate.
  Idea:      The queen checks until the king walks into the open. His own
             pawn on g3 and bishop on b5 close the squares, and the queen
             mates alone.
  Source:    "Zivkovic", level 9 file, puzzle 305.
```

### Example 2 · The queen mates on h8 `[C5 L240]`

```text
  Position:  White Qb3, Kh3, Bg2, pawn h4. Black Nf7, Qe5, Kf2, pawn f5. Black
             to move.
             FEN 8/5n2/8/4qp2/7P/1Q5K/5kB1/8
  Line:      1...Ng5+ 2.hxg5 Qh8 mate.
  Idea:      The knight sacrifice pulls the pawn away. The queen mates on
             h8, and his own pawn and the bishop close every square.
  Source:    "Dorfman v Tseshkovsky", level 5 file, puzzle 715.
```


## Where each part comes from

- `[C5 L240]` Lecture on the swallow's tail mate, also called the gridiron mate, 12/9/2026. The examples are level 9 and level 5 puzzles; the lecture's game is not in the files.

