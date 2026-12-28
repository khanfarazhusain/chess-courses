# U091 · The staircase mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U013](../part-02/U013-kq-mate.md) King and queen against king: the patterns and the shrinking box, [U015](../part-02/U015-ladder-mate.md) Two major pieces: the ladder (lawnmower) mate, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U060](U060-mate-patterns.md) Mating patterns: why named mates save time

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *lock* → [U128](../part-07/U128-lock-king.md); *colour complex* → [U146](../part-08/U146-colour-complex.md); *hole* → [U155](../part-08/U155-weakness-create.md).

**Merges 1 source lesson:** C1 L102 *The Staircase Mate: Queen And Bishop Along A Diagonal*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The staircase

1. A diagonal is a staircase: the king can climb one step or go down one, and several staircases cross the board, so at every moment he is choosing which ladder to be on (L16 is the rook version on ranks). The queen always walks beside the ladder, never on it: she takes the square that pushes him one step up or down and follows him rung by rung [L12, L22]. The escort is a bishop on the other colour from the ladder: a light-square staircase means queen and bishop work the dark squares [L49, L53]. The hole in the net is the knight's jump: the queen does not control the squares a knight's move from her, so the last-rung mate needs those squares occupied by his own pieces (the lecture insists twice) [L8, L19]. The technique is a chase, not a combination: check, he steps, check again, until the last rung where the bishop and his own pieces complete the box [L13, L16]. The bishop can deliver the mate itself: with the diagonal clear and the king on the right square the bishop is the hunter and the queen's last check only the door [L49, L19]. When a piece blocks the queen's connection with the bishop, the first move is a sacrifice to clear the diagonal, a knight or rook given so the two meet [L38, L73]. `[C1 L102]`
2. Procedure: look for the pair first, queen and bishop on the same colour complex with his king on the other, the whole precondition [L95, L100]; before the chase list the squares a knight's jump from your queen: if empty he has an escape, if his own pieces fill them the ladder is a cage [L35, L8]; start with the check that costs him the most, driving him onto the ladder rather than across it [L41, L22]; rehearse the geometry, a counting exercise in diagonals worth learning cold because most club players do not know it [L43, L16]. `[C1 L102]`
3. Limit: a ladder with a free knight-jump square is no mate, he steps off the staircase and you gave checks for nothing [L34, L27]; the queen must never be takeable on the rung she occupies. `[C1 L102]`

## Examples

### Example 1 · the last rung (schematic) `[C1 L102]`

```text
  Position:  black king on e8 with only f7 free; White bishop on the long
             diagonal, White queen able to reach h8 and g7; the squares a
             knight's jump from the mating square are filled by his pieces.
  Line:      Qh8+ forces the king to f7, the only square; Qg7 is then mate -
             the queen beside the ladder on the last rung, the bishop covering
             the diagonal behind her.
  Idea:      Check, one step, check: the chase ends where his own pieces
             complete the box (L16, L100).
  Source:    mating patterns, ladder lesson, schematic
```

### Example 2 · clear the connection first (schematic) `[C1 L102]`

```text
  Position:  his bishop on a6 stands between your queen and your bishop on
             a8; the ladder runs on the dark squares and his rook blocks the
             last rung.
  Line:      Sacrifice the rook to remove the blocker; with the diagonal clear
             the queen connects, checks along the a-file, and the bishop
             finishes the mate on the last rung.
  Idea:      The sacrifice is for the line, not the material - the pattern is
             already there, only one piece is in the way (L38, L49).
  Source:    mating patterns, ladder exercises, schematic
```


## Where each part comes from

- `[C1 L102]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the mating-patterns section, the ladder lesson and its practice set (Kavacewski-Danner, Vienna 1999, is the model game). Sent 2026-12-07.

