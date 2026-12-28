# U009 · How the knight moves and captures

*Part 1: The game and its rules*

**Builds on:** [U001](U001-glossary.md) First words: a glossary of every term in the course, [U003](U003-board.md) The board, the pieces and the starting position

**Terms met here before their full lesson** (their basic meaning is in [U001](U001-glossary.md), the glossary): *smothered mate* → [U061](../part-05/U061-mate-smothered.md); *bishop pair* → [U144](../part-08/U144-bishop-pair.md).

**Merges 1 source lesson:** C1 L8 *How The Knight Moves And Captures*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The knight

1. The knight is a minor piece because knight and king cannot force mate, and even two knights cannot force mate against a lone king (mathematically impossible in normal play), while two bishops can; that separates the minors from the majors (L7). Its move: two squares straight, then turn the corner one square, left or right the same L (turning first and counting two lands on the identical square: a beginner's confusion, not another move). It changes colour every move, never dark to dark, so use the colour rule as a calculator: an odd number of moves reaches the other colour and an even number the same colour, and a plan that "must" put it on a same-coloured square in one move is impossible. Its mobility is the whole story: eight squares from the middle, six near the edge, four on the edge, three on g1, two in the corner, so count before you move it, since that difference is material (N13, the rim-and-corner rule). It is the only man that jumps over pieces, its own or the enemy's, capturing only on its landing square and nothing it flew over. A knight check cannot be blocked, as there is no square between knight and king, so against it count only captures and king squares (L9). It is strongest on a square no pawn can attack (N16), weakest on the edge (N13) and the best blockader (N14). Smothered mate: when the enemy king is boxed in by his own men the knight jumps in, checks unblockably and the king has no square; learn the picture: king in the corner, own rook and two pawns around him, enemy knight about to land on the seventh. Limit: N13, N14 and N16 are the principles behind the counts. `[C1 L8]`

## Examples

### Example 1 · the smothered mate (schematic) `[C1 L8]`

```text
  Position:  White Ng5; black Kh8, Rg8, pawns g7 and h7. White to move.
  Line:      1.Nf7#. The knight checks h8, cannot be taken, cannot be blocked,
             and g8, g7 and h7 are all occupied by Black's own men.
  Idea:      The king's own army is the cage. The knight is the only piece
             that can jump in, check and be able to leave again - which is why
             this mate has its own name.
  Source:    knight lesson, schematic
```

### Example 2 · two squares, turn the corner, and the colour changes `[C1 L8]`

```text
  Position:  a lone white knight on b1.
  Line:      It has three moves - a3, c3 and d2 - and b1 is a light square, so
             all three are dark. From the centre the same knight would have
             eight.
  Idea:      One move, one colour change: the geometry is fixed and the count
             is the only thing that varies with the square. Both facts are
             used every time you ask "can the knight get there in time?".
```


## Where each part comes from

- `[C1 L8]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the knight lesson. Sent 2026-12-07.

