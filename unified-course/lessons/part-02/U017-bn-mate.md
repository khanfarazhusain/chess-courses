# U017 · Bishop and knight against king: the W manoeuvre

*Part 2: First checkmates*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *wrong bishop* → [U220](../part-12/U220-wrong-bishop.md).

**Merges 1 source lesson:** C11 L19 *Knight And Bishop: The W Maneuver*

## The concept, point by point

1. The mate is possible only in a corner of the bishop's colour. With a dark-squared bishop, mate in a1 or h8. `[C11 L19]`
2. The defender runs for the other colour. Your first task is to drive him back into the right corner. `[C11 L19]`
3. The knight travels in a W: forward, back, forward, back, along the board. Each point of the W takes a square from the king. `[C11 L19]`
4. The king must help all the way. The bishop and the knight take squares of both colours, and the king takes the rest. `[C11 L19]`
5. The mate is one bishop move along the corner diagonal, with the knight or the king beside the enemy king. `[C11 L19]`
6. This ending is rare. If you can keep one pawn, you never need the method. `[C11 L19]`

## Process: how to apply it

1. Find the corner of the bishop's colour and drive the king there. `[C11 L19]`
2. Bring your king to the sixth rank near that corner. `[C11 L19]`
3. Move the knight in the W to take squares, one at a time. `[C11 L19]`
4. Keep the bishop on the long diagonal that meets the corner. `[C11 L19]`
5. When the king is on the corner square, take the last two squares and mate. `[C11 L19]`

## Tips

1. Count the bishop's colour before you plan the corner. `[C11 L19]`
2. The knight is strongest on the squares the king cannot take. `[C11 L19]`
3. A waiting bishop move often wins the tempo the W needs. `[C11 L19]`
4. A knight check beside the corner king is the usual last move. `[C11 L19]`

## When to use it

1. You have a knight and a bishop and the board is bare: go to the bishop's corner, not the nearest one. `[C11 L19]`
2. The defender runs to the wrong corner: drive him along the edge. `[C11 L19]`
3. The position is a study: count the moves, because this ending is long. `[C11 L19]`
4. You can trade into this ending or into a pawn ending: take the pawn. `[C11 L19]`

## Limits, exceptions and contrary cases

1. The method is long and easy to spoil. A single wrong bishop move can let the king out of the corner and add twenty moves, and with little time on the clock the draw is likely. The lecture's own advice is to avoid the ending: keep a pawn, or take a different trade, when you can. Learn the W for the rare day, not as a plan. `[C11 L19]`

## Examples

### Example 1 · The king driven to a1 `[C11 L19]`

```text
  Position:  White: Ka1, Nb1, Bc1. Black: Ke8. White to move. Game 111 of the
        resource.
  Line:      Kb2 Kd7 Kc3 Kc6 Be3 Kb7 Kc4 Kc7 Nc3, and the game goes on with
        the knight's W until the finish: Nc4 Ka1 Kb3 Kb1 Na3+ Ka1 Bc3#. The
        dark-squared bishop mates on the a1 corner.
  Idea:      The king is pushed to a1 because a1 is the bishop's corner, and
        the W takes the squares on the way.
  Source:    Resource game 111, moves as the file gives them. Played out with
        python-chess.
```

### Example 2 · The same start, the other corner `[C11 L19]`

```text
  Position:  White: Ka1, Nb1, Bc1. Black: Ke8. White to move. Game 112 of the
        resource.
  Line:      Kb2 Kd7 Kc3 Kc6 Be3 Kb7 Kc4 Kc7 Nc3, the same start, and the
        finish is: Bd6+ Kg8 Nf5 Kh8 Bf8 Kg8 Bh6 Kh8 Bg7+ Kg8 Nh6#. The mate
        comes on the h8 corner.
  Idea:      The same start allows two routes. The defender chooses a side, and
        the W follows him to the corner of the bishop's colour.
  Source:    Resource game 112, moves as the file gives them. Played out with
        python-chess.
```


## Where each part comes from

- `[C11 L19]` Transcript 19 of this course, on mating with knight and bishop, sent 11.12.2026. Both examples are games 111 and 112 of the course resource, endgames course games.pgn, from the same start position. The moves are the resource's moves, played out with python-chess.

