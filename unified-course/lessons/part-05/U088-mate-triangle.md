# U088 · The triangle mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U013](../part-02/U013-kq-mate.md) King and queen against king: the patterns and the shrinking box, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](U059-mating-net.md) Building the mating net: take the escape squares, [U060](U060-mate-patterns.md) Mating patterns: why named mates save time

**Merges 2 source lessons:** C1 L115 *The Triangle Mate: Four Elements, Filled In Order*; C5 L241 *The Triangle Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The triangle mate

1. The triangle has three vertices: your queen, your rook and his king; queen and rook always share a file or rank, so the shape is a right triangle [L100, L13]. The fourth element is the escape square F, always a knight's move from the queen or rook, which must be occupied by one of his pieces (pawn, bishop, rook or even his queen, never a knight, which could take your queen); if his piece is not there, your piece must guard it, so either way F is closed before the queen lands [L31, L37]. The roles: the rook sits at vertex T as the queen's helper, guarding two squares; his king is vertex R; the queen mates from the third vertex D and guards as she mates [L51, L12]. The order matters, the lecture insists: F first, then the rook to T forcing the king onto R, and the queen to D last [L22, L40]; the queen's square is read from the rook's, exactly one square covering the rest [L43, L35]. The sacrifices are all the same kind: a rook given on f8 to pull the king to g7, a knight given on c5 to open b6, a queen on e8, each only moving a piece onto a vertex [L41, L87]. In the other lecture's terms: three squares form a triangle with the king inside, the queen checks on one corner and mates on the square his pieces leave, his own pawn takes a square (the third side), the railroad builds it by driving him into the shape, and the kill box uses the same idea (two corners and a wall). Do not collect names: use the squares, not the label; train it off the clock. `[C1 L115, C5 L241]`
2. Procedure: count the four elements: if F is closed and your rook and queen are one move from their vertices, the mate is two moves away [L43, L35]; choose the order that costs him the most, the rook check first because it decides which vertex his king takes [L40, L22]; use his own pieces for F whenever you can, his bishop or queen sitting there a free net, only his knight disqualified [L37, L8]; keep it for the endgame, queen and rook against a bare king being this mate, the fastest finish [L61, L16]. Draw the three squares round his king, find which piece holds each, bring the queen to the free one (mate on the square that is left), confirm his replies. Use it when his king is in the corner, his pawn blocks a square, a check drives him in, and the queen is near him. `[C1 L115, C5 L241]`
3. Limits: a free F square and the king walks out through the one square nobody covers [L34, L13]; if queen and rook end on different lines the triangle is not a triangle and one square stays uncovered [L19, L31]; a triangle with one open side is not a triangle, so count the squares before the last check. `[C1 L115, C5 L241]`

## Examples

### Example 1 · the plain triangle (schematic) `[C1 L115]`

```text
  Position:  his king on g8 with his own pawn on f7 acting as F; your rook
             able to reach d8, your queen able to reach d6, which is a
             knight's move from f7.
  Line:      Rook to the T vertex checks and forces the king onto R; the queen
             goes to D and mates, with F already closed by his own pawn.
  Idea:      Rook sets the vertex, queen finishes, his pawn closes F (L100,
             L114).
  Source:    mating patterns, triangle exercises, schematic
```

### Example 2 · rook sacrifice for the vertex (schematic) `[C1 L115]`

```text
  Position:  F closed; your rook able to take on f8 where his bishop stands, a
             queen able to reach the D vertex.
  Line:      Rxf8+ (a sacrifice) forces the king to g7 - now three elements are
             in place - and the queen lands on D for mate.
  Idea:      The sacrifice does not win material, it puts the king on the
             vertex (L41, L87).
  Source:    mating patterns, triangle exercises, schematic
```

### Example 3 · The rook mates on e8 `[C5 L241]`

```text
  Position:  White Kg1, Qf2, Re1, Bg6, pawns g2 h2 a4 b4 e6 f7. Black Ke7,
             Qd5, Rb8, Bb7, Nd6, pawns a6 b6 h6 g7. White to move.
             FEN 1r6/1b2kPp1/pp1nP1Bp/3q4/PP6/8/5QPP/4R1K1
  Line:      1.f8=Q+ Rxf8 2.Qxf8+ Kxf8 3.e7+ Kg8 4.e8=Q+ Nxe8 5.Rxe8 mate.
  Idea:      The pawn on the seventh forces the mate. Two queen sacrifices
             clear the eighth rank, and the rook mates there.
  Source:    "Lima vs. Quinn", level 3 file, puzzle 267.
```

- Example 2 - The Rook Mates On F1 `[C5 L241]` is the same position and line as U023 Example 13 ([U023](../part-03/U023-loose-pieces.md)).

## Where each part comes from

- `[C1 L115]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the mating-patterns section, the triangle mate and its exercises. Sent 2026-12-07.
- `[C5 L241]` Lecture on the triangle mate, 12/9/2026. The examples are level 3 and level 5 puzzles; the lecture's game is not in the files.

