# U082 · Morphy's mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U043](../part-04/U043-interference.md) Interference: put a piece in the way, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](U059-mating-net.md) Building the mating net: take the escape squares, [U060](U060-mate-patterns.md) Mating patterns: why named mates save time

**Merges 2 source lessons:** C1 L106 *Morphy'S Mate: Bishop On The Edge, The Corner Held Shut*; C5 L233 *Morphy'S Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Morphy's mate

1. The picture: his king in the corner, one square beside it occupied by his own pawn (h7 for a king on h8), a guard piece of yours on the file, and your bishop delivering the mate on the diagonal [L12, L16]. The bishop gives the check (the mark of this pattern; the checking piece is the key), the rook takes the squares, controlling the escapes beside the king, and his own pawn contains him, blocking a square. The guard is usually a rook, and the queen can be the hunter instead of the bishop: the guard's job never changes, taking the square the bishop does not cover [L31, L51]. It is old and famous, from Morphy's games. `[C1 L106, C5 L233]`
2. The opera mate is different: there the rook checks and the bishop guards; the two names are often confused and the lecture tells them apart; know the difference and you see both. `[C5 L233]`
3. The method is two moves: the guard checks on the file or the g-file, forcing the king into the corner, and the hunter takes the square on the diagonal [L41, L22]. It survives without his pawn: a knight or rook of yours on that square plays the same role, and his own rook blocking it works too [L37, L62]. The variant out of the corner: he can be trapped between two of his own pieces; the lecture mates a king on h7 between his pawn and his rook [L13, L19]. The real work is again the line: a pawn or piece on your bishop's diagonal must go first, by sacrifice or by interference [L38, L72]; and the queen's defence of the mate square is the other problem: cut it with a piece, not by trading queens [L37, L75]. `[C1 L106]`
4. Procedure: when his king is castled short look at g7/h7 and the diagonal into the corner: the Morphy shape is one guard and one bishop away [L29, L35]; ask which piece can check on the file to force him into the corner, usually the rook, often as a sacrifice [L41, L51]; count the square his own pawn occupies (if gone you need a piece there, a knight the cheapest [L8, L31]); put the rook on the escape line, find the bishop's checking square, clear the diagonal early (the blocking pawn is the first target, takeable with check [L73, L72]), mate with the bishop. Count the squares his pawns block. Use it when your bishop can reach his corner, your rook controls his escapes, his pawns block his own king, and bishop and rook are near him. `[C1 L106, C5 L233]`
5. Limits: a Morphy mate with the corner square free is not a mate; one flight square is enough for him to walk out and your sacrifices are lost [L34, L62]; a hunter that can be captured on the mating square ends the attack [L17]; the mate fails when the rook's square is not covered, so check the rook's guard before the sacrifice. `[C1 L106, C5 L233]`

## Examples

### Example 1 · bishop mate in the corner (schematic) `[C1 L106]`

```text
  Position:  black king h8, his pawn h7; White rook able to reach g7 and then
             take g6, White bishop on the diagonal to f6.
  Line:      Rg7+ forces Kh8 into the corner; Rxg6 opens the diagonal and the
             bishop mates on f6, with the rook as the guard and his pawn
             blocking h7.
  Idea:      Guard on the file, hunter on the diagonal, his pawn in the corner
             (L100, L51).
  Source:    mating patterns, Morphy exercises, schematic
```

### Example 2 · interference instead of capture (schematic) `[C1 L106]`

```text
  Position:  black king h8 with pawn g7 and h7; your bishop ready on the
             diagonal but his queen covers it; a rook able to reach g5.
  Line:      Take the pawn with check to drive the king to the corner, then
             Rg5 interferes with the queen's defence and discovers the bishop's
             mate at the same time.
  Idea:      Interference is the cheap way to remove a queen's defence
             (L38, L72).
  Source:    mating patterns, Morphy exercises, schematic
```

- Example 1 - The Bishop Mates On F7 `[C5 L233]` is the same position and line as U068 Example 1 ([U068](U068-mate-boden.md)).
- Example 2 - The Bishop Mates On F7 `[C5 L233]` is the same position and line as U065 Example 1 ([U065](U065-mate-bannister.md)).

## Where each part comes from

- `[C1 L106]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the mating-patterns section, Morphy's mate and its exercises. Sent 2026-12-07.
- `[C5 L233]` Lecture on Morphy's mate, 12/9/2026. The examples are level 1 puzzles; the lecture's game is not in the files.

