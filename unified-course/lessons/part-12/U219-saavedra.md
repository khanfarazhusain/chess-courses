# U219 · The Saavedra position

*Part 12: Endgames*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U012](../part-01/U012-stalemate-rule.md) Stalemate and how not to throw away a win, [U053](../part-04/U053-underpromotion.md) Under-promotion: which piece to make, [U149](../part-08/U149-seventh-rank.md) The seventh rank

**Merges 1 source lesson:** C11 L59 *The Saavedra Position*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The king walks toward the checks (course 11, lecture 59)

1. A pawn on the seventh rank is not enough while his rook can check: the king must walk to a square where the checks stop. King c7 does nothing, his rook takes the pawn and the game is a draw. The king walks down the board, next to the checking rook: b5, b4, b3, c2, each check leaving him one square further away; king c5 or king c4 is the wrong road, because his rook drops behind the pawn and takes it. The final move is not a queen: queen c8 allows rook c4+ and the stalemate draw, so the pawn must go to a rook (a rook under the pawn is the safety net against stalemate). Then king b3 wins: rook c1 is mate, and it is mate wherever his rook goes (the b3 square is the final punchline). Procedure: note the checking distance of his rook before you push the pawn; walk the king toward the checking rook, not away from it; keep the king where the checks cost him a square each time; at the eighth rank, choose the piece that avoids stalemate; take the b3 square with the king, and mate on c1. The king, not the pawn, wins this ending; count the checks before the promotion, not after. `[C11 L59]`
2. Use: his rook checks your pawn from behind, walk down to it; you can queen on the eighth, check the stalemate first; your pawn is on the seventh and his king is on a1, remember the rook underpromotion; you defend, keep your rook on the fifth rank and check. `[C11 L59]`
3. Limit: the rook underpromotion wins here because his king stands in the corner. With his king on a square with a move, queening is correct and the rook promotion only wastes a move. The corner is what makes the stalemate possible. `[C11 L59]`

## Examples

### Example 1 · The walk down the board `[C11 L59]`

```text
  Position:  White: Kb6, pawn c6. Black: Ka1, Rd5. White to move. Game 14 of
        the resource.
  Line:      1.c7 Rd6+ 2.Kb5 Rd5+ 3.Kb4 Rd4+ 4.Kb3 Rd3+ 5.Kc2 Rd4 6.c8=R
        Ra4 7.Kb3 Ra7 8.Rc1#, and White mates.
  Idea:      Each check pushed the white king nearer the rook. At the end the
        pawn went to a rook, and the mate came from c1.
  Source:    Resource game 14, moves as the file gives them. Played out with
        python-chess.
```

### Example 2 · The rook under the pawn `[C11 L59]`

```text
  Position:  White: Kc2, pawn c7. Black: Ka1, Rd4. White to move, after
        5...Rd4.
  Line:      6.c8=R Ra4 7.Kb3 Ra7 8.Rc1#. The new rook covers the first rank
        and the king takes b3.
  Idea:      Queen c8 would have allowed rook c4+ and stalemate. The rook on c8
        keeps the game alive and mates in three.
  Source:    The same game, the last moves. Played out with python-chess.
```


## Where each part comes from

- `[C11 L59]` Transcript 59 of this course, on the Saavedra position, sent 11.12.2026. It is game 14 of the resource, and the lecture's moves agree with the file. Both examples come from that game.

