# U089 · Vukovic's mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U043](../part-04/U043-interference.md) Interference: put a piece in the way, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U060](U060-mate-patterns.md) Mating patterns: why named mates save time

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *key square* → [U209](../part-12/U209-key-squares.md).

**Merges 4 source lessons:** C1 L114 *Vukovic'S Mate: The Rtc Line*; C5 L242 *The Vukovic Mate*; C5 L243 *The Vukovic Mate In Practice*; C5 L244 *The Vukovic Mate And Fischer*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Vukovic's mate (rook and knight)

1. The line is three pieces in a row: his king (R), your rook (T), your knight (C), always read in that order and always on one line, a file or rank [L16, L13]. The rook is the hunter, guarding the squares along the line, and mates on the edge beside the king; the knight takes the squares beside the king that the rook cannot (two key squares, which is why the king has no step) [L31, L8]. The rook needs a helper or it is taken: the king is the usual one, but a pawn, bishop or any piece works; a bishop or pawn guards the rook; no helper, no mate [L19, L100]. The mate needs no enemy piece: the knight and rook do it alone, no block from his own pieces needed. The pattern is flexible: with his king on the edge, in the corner, and even in the middle of the board (there you also need the two squares a knight's jump from your rook occupied or guarded) [L43, L35]. The order of arrival is fixed: first the king onto R, then the knight onto C (often with check), and the rook last, the piece that finishes the line [L22, L40]. Sacrifices are the door: a queen given on h6 to drag the king onto the line, a knight given to open the diagonal, the discovered double check the commonest way to the C square [L41, L82]; one square of the line can be a pin or interference, the knight on C sometimes cutting the defender's line [L75, L38]. The pin is not real (a relative pin does not stop the guard). His king is swept across the board, the attack beginning much earlier, and the mate ends the game with no counterplay left. It is named after Vukovic, whose book The Art of Attack in Chess explains such mates (some patterns honour players, this one a teacher), and Fischer's Game of the Century against Byrne (1956) ends with this shape: the lecture says every player should know it. Think in squares: the function and the squares matter most, the name only helps you remember the shape. `[C1 L114, C5 L242, C5 L243, C5 L244]`
2. Procedure: look for the line before the pieces: find a file or rank where his king can stand with one empty square between it and the C square, then fill it [L43, L35]; drive his king with checks; place the knight to cover the escapes (count its two squares), put the rook last, always (playing it early gives him the tempo to step off the line) [L40, L22], on the mating square, where it is guarded by a pawn, bishop or the king (identify the helper early, since the rook's square is decided by where its guard stands) [L61, L31]; check that no escape remains and the guard holds; mate on the edge and count his replies; look at his king's journey, not your material. Use it as the endgame finish with rook and knight, two pieces plus the king being enough and far quicker than the textbook mate [L61, L16]. Use it when his king is on the edge or has walked out, your knight is near his corner or central, a pawn or bishop can guard the rook, his pieces are far away or cannot return in time, and when you study classic games (learn the Fischer game move by move). `[C1 L114, C5 L242, C5 L243, C5 L244]`
3. Limits: no helper means the king takes the rook and the knight cannot defend it from there [L17, L19]; if he has one square off the line, the "line" is two pieces standing next to nothing [L34]; a rook that mates without a guard is a lost rook, so check the guard every time; the pattern is not a licence to attack, it works only when the squares are covered. `[C1 L114, C5 L242, C5 L243, C5 L244]`

## Examples

### Example 1 · the plain line (schematic) `[C1 L114]`

```text
  Position:  his king on e8; your rook able to reach e7 with your king on f6 as
             the helper; your knight able to reach e6.
  Line:      Ne6 forces the king to e8 (or onto R), then Re7 completes the RTC
             line - king, rook, knight - and it is mate.
  Idea:      Knight first, rook last, helper already there (L100, L16).
  Source:    mating patterns, Vukovic exercises, schematic
```

### Example 2 · the sacrifice onto the line (schematic) `[C1 L114]`

```text
  Position:  his king on g7 area, a queen able to take on h6, a knight able to
             reach f5 with a discovered double check.
  Line:      Qxh6+ forces Kxh6, then Nf5+ (double check) drives him to a square
             that is already the R square, and the rook completes the line.
  Idea:      The sacrifice only moves the king onto the line (L41, L82).
  Source:    mating patterns, Vukovic exercises, schematic
```

- Example 1 - The Rook Mates On D7 `[C5 L242]` is the same position and line as U053 Example 23 ([U053](../part-04/U053-underpromotion.md)).
- Example 2 - The Rook Mates On G8 `[C5 L242]` is the same position and line as U076 Example 4 ([U076](U076-mate-hook.md)).
### Example 3 · The rook mates on h8 `[C5 L243]`

```text
  Position:  White Nf7, Rg2, Rd1, Bf1, Kh1, pawns f5 b4 a2 c2 h2. Black Rb8,
             Rg8, Bb7, Kc7, Bc5, Ne4, pawns a6 b5. Black to move.
             FEN 1r4r1/1bk2N2/p7/1pb2P2/1P2n3/8/P1P3RP/3R1B1K
  Line:      1...Ng3+ 2.hxg3 Rh8+ 3.Nxh8 Rxh8 mate.
  Idea:      The knight sacrifice opens the h-file. One rook is given on
             h8, and the other mates on the same square.
  Source:    "Bishops dominate", level 3 file, puzzle 280.
```

- Example 2 - The Bishop Takes The King'S Squares `[C5 L243]` is the same position and line as U015 Example 7 ([U015](../part-02/U015-ladder-mate.md)).
- Example 1 - The Rook Mates On H8 `[C5 L244]` is the same position and line as U015 Example 8 ([U015](../part-02/U015-ladder-mate.md)).
- Example 2 - The Pawn Mates On E4 `[C5 L244]` is the same position and line as U072 Example 3 ([U072](U072-mate-david.md)).

## Where each part comes from

- `[C1 L114]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the mating-patterns section, Vukovic's mate and its exercises. Sent 2026-12-07.
- `[C5 L242]` Lecture on the Vukovic mate, 12/9/2026. The examples are Botvinnik against Levenfish, USSR Championship 1940, and a level 5 puzzle.
- `[C5 L243]` Lecture on the Vukovic mate in real games, 12/9/2026. The examples are level 3 and level 9 puzzles; the lecture's game is not in the files.
- `[C5 L244]` Lecture on the Vukovic mate in Fischer's Game of the Century, 12/9/2026. The examples are level 5 and level 9 puzzles; the Fischer game is not in the files.

