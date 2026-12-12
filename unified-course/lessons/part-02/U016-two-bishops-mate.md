# U016 · Two bishops against king

*Part 2: First checkmates*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U012](../part-01/U012-stalemate-rule.md) Stalemate and how not to throw away a win

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *escape square* → [U059](../part-05/U059-mating-net.md); *bishop pair* → [U144](../part-08/U144-bishop-pair.md); *key square* → [U209](../part-12/U209-key-squares.md).

**Merges 2 source lessons:** C11 L17 *Two Bishops: The Wall*; C11 L18 *Two Bishops: The Corner*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Two bishops: the wall, the king and the corner

1. Two bishops cover both colours, so the enemy king cannot slip between their diagonals: that is the wall, and it works only when they cover both colours (on the same colour, or on diagonals crossing the same squares, he walks through the gap; check each bishop's colour before calling the wall built, and if they are on one colour, move one before you push). Two bishops mate while one bishop and a king cannot, the second bishop taking the squares of the other colour; a bishop never changes colour, so count the squares it can reach, and an escape square of the other colour must be taken by the king or the other bishop. Build the wall first, placed so his king cannot cross the middle of the board (when he is central, make the wall before you walk), then bring the king: the bishops hold squares, the king takes them and is the only piece that pushes. Your king must reach the sixth rank before mate is possible (on the fourth it is still two ranks from work); until then the bishops only keep him in place. Keep the bishops on their diagonals: only the two kings travel, and every bishop move must take a square away (check each one: force, do not guess). A bishop next to his king needs your king to defend it. If he runs to the far side, keep the wall and follow. Take the squares beside his king with king and bishops one at a time and drive him into the chosen corner, keeping him off the squares beside it you need for the mate; when he has two squares, keep them rather than taking both at once. The mate is a bishop check along the diagonal that meets the corner square, with your king taking the squares beside it (find that diagonal when he is in the corner). Stalemate is the main danger: with his king on a8, a7 and b7 are the key squares to check first, and a quiet bishop move near a cornered king is the usual stalemate. Count his legal squares before and after each move; when you can check or wait, count, then choose; before the last move he must be in check and without a square, or it is not mate. Two bishops against a lone king is rare in practice: learn it for the coordination of three pieces with three jobs. Limits: the wall does not win by itself; and the corner drive is where the win is lost, since a bishop move that takes the last square without check draws and is easy to make with seconds left, so the count saves you. `[C11 L17, C11 L18]`

## Examples

### Example 1 · The kings face each other `[C11 L17]`

```text
  Position:  White: Kd4, Be3, Bf1. Black: Kd6. White to move.
  Line:      1.Kc4 Kc6 2.Kd4 Kd6. Neither king can pass, and the bishops do
        not help the white king to a better square.
  Idea:      The bishops hold the board but do not win squares, so the king
        must find the road. This is the work before the wall pays.
  Source:    Schematic, built for this lesson. Moves checked with python-chess.
```

### Example 2 · The bishop takes the corner diagonal `[C11 L17]`

```text
  Position:  White: Kb6, Be5, Bb1. Black: Ka8. White to move.
  Line:      1.Be4#. The bishop on b1 reaches e4 and covers the a8-h1
        diagonal, and the white king takes a7 and b7.
  Idea:      The mate is one bishop move, because the king has already taken
        the squares beside the corner.
  Source:    Schematic, built for this lesson. Move checked with python-chess.
```

### Example 3 · The mate in the corner `[C11 L18]`

```text
  Position:  White: Kb6, Be5, Bb1. Black: Ka8. White to move. This is the
        position of EXAMPLE 2 in L17, reused here.
  Line:      1.Be4#. The bishop takes the a8-h1 diagonal, the second bishop
        holds the other side of the corner, and the king covers a7 and b7.
  Idea:      All three pieces have a job in one move: two bishops take the two
        colours, the king takes the two squares.
  Source:    Reused from L17, the same position and the same move.
```

### Example 4 · The bishop that draws `[C11 L18]`

```text
  Position:  White: Kb6, Be5. Black: Ka8. White to move.
  Line:      1.Bd6?? leaves the black king on a8 with no legal move and no
        check, and the game is drawn. With a second bishop on the board the
        same move would win, because the mate would still be there.
  Idea:      The same quiet bishop move wins with two bishops and draws with
        one. The count decides, not the shape.
  Source:    Schematic, built for this lesson. Move checked with python-chess.
```


## Where each part comes from

- `[C11 L17]` Transcript 17 of this course, the first example of two bishops against a king, sent 11.12.2026. No full board is given, so both examples are schematics, and python-chess checked both lines.
- `[C11 L18]` Transcript 18 of this course, the second example of two bishops against a king, sent 11.12.2026. No full board is given. EXAMPLE 1 reuses the second position of L17; EXAMPLE 2 is a schematic. python-chess checked both.

