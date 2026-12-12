# U009 · How the knight moves and captures

*Part 1: The game and its rules*

**Builds on:** [U001](U001-glossary.md) First words: a glossary of every term in the course, [U003](U003-board.md) The board, the pieces and the starting position

**Terms met here before their full lesson** (their basic meaning is in [U001](U001-glossary.md), the glossary): *smothered mate* → [U061](../part-05/U061-mate-smothered.md); *bishop pair* → [U144](../part-08/U144-bishop-pair.md).

**Merges 1 source lesson:** C1 L8 *How The Knight Moves And Captures*

## Key rules

- Why a minor piece. `[C1 L8]`
- It changes colour every move. `[C1 L8]`
- Its mobility is the whole story. `[C1 L8]`
- Capture = landing square only. `[C1 L8]`
- A knight check cannot be blocked. `[C1 L8]`

## The concept, point by point

1. WHY A MINOR PIECE. Knight and king cannot force mate; and even TWO knights cannot force mate against a lone king - the lecture calls it mathematically impossible in normal play. Two bishops can. That is what separates the minor pieces from the majors (L7 [→U008]). `[C1 L8]`
2. THE MOVE, in the lecture's words: two squares straight forward, then turn the corner one square. Turn left or right, it is the same L. Turning the corner first and then counting two squares lands on the identical square - a beginner's confusion, not a different move. `[C1 L8]`
3. IT CHANGES COLOUR EVERY MOVE. From a dark square every knight move lands on a light one and from light to dark. It can never go dark-to-dark, so the colour of the destination is decided before you look at the board. `[C1 L8]`
4. ITS MOBILITY IS THE WHOLE STORY: eight squares from the middle, six near the edge, four on the edge, two in the corner, three on g1. Already: (N13 [→U141]) - the rim-and-corner rule is exactly this count. `[C1 L8]`
5. IT JUMPS. The knight is the only man that leaps over pieces, its own or the opponent's; nothing in the way blocks it and nothing is captured in passing. `[C1 L8]`
6. CAPTURE = LANDING SQUARE ONLY. It takes what stands on the last square of the L and nothing it flew over. `[C1 L8]`
7. A KNIGHT CHECK CANNOT BE BLOCKED. There is no square between a knight and the king, so only two of the three defences exist against it: capture the knight or move the king (L9 [→U010]). `[C1 L8]`
8. SMOTHERED MATE. When the enemy king is boxed in by his own men, the knight is the perfect piece to finish him - it jumps in, checks, cannot be blocked, and the king has no square. `[C1 L8]`

## When to use it

1. Count before you move it. From the middle it threatens eight things; from the rim four; from the corner two. That count is a material difference, not a detail (N13 [→U141]). `[C1 L8]`
2. Use the colour rule as a calculator: a knight needs an odd number of moves to reach a square of the other colour and an even number to come back to the same colour. If your plan "must" have it on h7 in one move and h7 is the same colour it stands on, the plan is impossible. `[C1 L8]`
3. Against a knight check, stop looking for a block - there is none. Count only the captures and the king's squares. `[C1 L8]`
4. A knight is strongest standing on a square no pawn can attack (N16 [→U142]) and weakest on the edge (N13 [→U141]). It also makes the best blockader (N14 [→U142]). `[C1 L8]`
5. Learn the smothered-mate picture: king in the corner, own rook and two pawns around him, enemy knight about to land on the seventh. `[C1 L8]`

## Limits, exceptions and contrary cases

1. None. N13 [→U141], N14 [→U142] and N16 [→U142] are the principles behind the counts in this lesson. `[C1 L8]`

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

