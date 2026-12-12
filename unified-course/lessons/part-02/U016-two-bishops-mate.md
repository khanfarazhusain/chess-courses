# U016 · Two bishops against king

*Part 2: First checkmates*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U012](../part-01/U012-stalemate-rule.md) Stalemate and how not to throw away a win

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *escape square* → [U059](../part-05/U059-mating-net.md); *bishop pair* → [U144](../part-08/U144-bishop-pair.md); *key square* → [U209](../part-12/U209-key-squares.md).

**Merges 2 source lessons:** C11 L17 *Two Bishops: The Wall*; C11 L18 *Two Bishops: The Corner*

## The concept, point by point

1. Two bishops cover both colours, so the enemy king cannot slip between their diagonals. That is the wall. `[C11 L17]`
2. Build the wall first, then bring the king. The bishops hold squares; the king takes them. `[C11 L17]`
3. The king must reach the sixth rank before a mate is possible. Until then the bishops only keep the enemy king in place. `[C11 L17]`
4. Keep the bishops on their diagonals. In this ending only the two kings travel, and every bishop move must take a square. `[C11 L17]`
5. The mate is delivered by a bishop along the diagonal that meets the corner square, and the king takes the squares beside it. `[C11 L17]`
6. Two bishops against a lone king is rare in practice. Learn it for the coordination: three pieces with three different jobs. `[C11 L17]`
7. Drive the enemy king to a corner with the bishops, and keep it off the squares beside the corner that you need for the mate. `[C11 L18]`
8. Two bishops mate; one bishop and a king cannot. The second bishop is what takes the squares of the other colour. `[C11 L18]`
9. A bishop cannot cover a square of the other colour, so the escape square on the wrong colour must be taken by the king or the other bishop. `[C11 L18]`
10. Stalemate is the main danger here. With the enemy king on a8, a quiet bishop move can leave it with no move and no check. `[C11 L18]`
11. Before the last move, count the enemy king's legal squares. One or more squares, or it is not a mate. `[C11 L18]`
12. Force, do not guess: every bishop move should remove a square from the enemy king. `[C11 L18]`

## Process: how to apply it

1. Place the bishops so that the enemy king cannot cross the middle of the board. `[C11 L17]`
2. Walk your king to the sixth rank. `[C11 L17]`
3. Use the bishops to take the squares beside the enemy king, one at a time. `[C11 L17]`
4. Force the enemy king toward a corner. `[C11 L17]`
5. Mate with a bishop check on the corner diagonal. `[C11 L17]`
6. Put the wall in place and keep it there. `[C11 L18]`
7. Walk the king to the sixth rank. `[C11 L18]`
8. Take the squares beside the enemy king with the king and the bishops. `[C11 L18]`
9. Drive the king into the chosen corner. `[C11 L18]`
10. Count its squares, then give the bishop check that mates. `[C11 L18]`

## Tips

1. A bishop never changes colour; count the squares it can reach. `[C11 L17]`
2. The king is the only piece that pushes; the bishops only hold. `[C11 L17]`
3. Check every bishop move: does it take a square away? `[C11 L17]`
4. A bishop next to the enemy king needs the king to defend it. `[C11 L17]`
5. Count the enemy king's squares before and after each move. `[C11 L18]`
6. A quiet bishop move near a corner king is the usual stalemate. `[C11 L18]`
7. The mating bishop is the one whose diagonal meets the corner square. `[C11 L18]`
8. With the enemy king on a8, the key squares are a7 and b7. `[C11 L18]`

## When to use it

1. The enemy king is in the centre: make the wall before you walk. `[C11 L17]`
2. Your king is on the fourth rank: it is still two ranks from work. `[C11 L17]`
3. The enemy king runs to the far side: keep the wall and follow. `[C11 L17]`
4. The enemy king is in the corner: find the diagonal that meets it. `[C11 L17]`
5. The enemy king is on a8: check the squares a7 and b7 first. `[C11 L18]`
6. Your bishops are on one colour: move one of them before you push. `[C11 L18]`
7. The enemy king has two squares: keep them, do not take both. `[C11 L18]`
8. You can give check or wait: count the squares, then choose. `[C11 L18]`

## Limits, exceptions and contrary cases

1. The wall does not win by itself. If the bishops stand on the same colour, or on diagonals that cross the same squares, the enemy king walks through the gap. Two bishops are strong only when they cover both colours. Check the colour of each bishop before you call the wall built. `[C11 L17]`
2. The corner drive is where the win is lost. A bishop move that takes the last square without a check draws the game, and it is easy to make with seconds on the clock. The rule that saves you is the count: a mate needs the enemy king in check and without a square. `[C11 L18]`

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

