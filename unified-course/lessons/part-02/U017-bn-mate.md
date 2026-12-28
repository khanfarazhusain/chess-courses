# U017 · Bishop and knight against king: the W manoeuvre

*Part 2: First checkmates*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *wrong bishop* → [U220](../part-12/U220-wrong-bishop.md).

**Merges 1 source lesson:** C11 L19 *Knight And Bishop: The W Maneuver*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Bishop and knight: the right corner and the W

1. Mate is possible only in a corner of the bishop's colour (with a dark-squared bishop, a1 or h8), so count the bishop's colour before you plan and go to the bishop's corner, not the nearest one. The defender runs for the other colour, so your first task is to drive him back along the edge into the right corner. Bring your king to the sixth rank near that corner: it must help all the way, the bishop and knight taking squares of both colours and the king the rest. The knight travels in a W, forward, back, forward, back along the board, each point taking a square from the king, and it is strongest on squares the king cannot take; keep the bishop on the long diagonal that meets the corner, and a waiting bishop move often wins the tempo the W needs. With the king on the corner square, take the last two squares and mate with one bishop move along the corner diagonal, knight or king beside his king; a knight check beside the cornered king is the usual last move. The ending is long, so count the moves, as in a study. It is also rare: if you can keep one pawn you never need it, and if you can trade into this ending or into a pawn ending, take the pawn. Limit: the method is long and easy to spoil; one wrong bishop move lets the king out and adds twenty moves, and short of time the draw is likely, so the lecture's own advice is to avoid the ending by keeping a pawn or taking another trade, and to learn the W for the rare day, not as a plan. `[C11 L19]`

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

