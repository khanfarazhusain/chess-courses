# U013 · King and queen against king: the patterns and the shrinking box

*Part 2: First checkmates*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U012](../part-01/U012-stalemate-rule.md) Stalemate and how not to throw away a win

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *opposition* → [U018](U018-opposition-basic.md); *escape square* → [U059](../part-05/U059-mating-net.md).

**Merges 3 source lessons:** C1 L12 *King And Queen Mate: The Two Patterns*; C1 L13 *Driving The King To The Edge: The Box*; C11 L12 *King And Queen: The Shrinking Box*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The two mating shapes

1. With her king's help the queen can force mate on her own, the only piece that can, but the enemy king must first be driven to the edge, since mate in the middle exists only as a defender's blunder. Three jobs: the hunter gives the mating check, a guard takes escape squares, a helper protects the hunter. Pattern A, the king as guard: our king stands in opposition (L6), taking three escape squares, and the queen guards the remaining edge squares and mates from the side, hunter and guard at once; with the queen already guarding, the king need only stand in opposition, cheaper than walking further. Pattern B, the king as helper: our king protects the queen, needing no opposition, and the queen guards every escape square and mates beside the enemy king, legal only because she is defended. A missing guard square is not mate (the king walks out), and an unprotected queen is simply taken, drawing by insufficient material. Every exercise is to find the mating queen move by one shape or the other, often both present; learn them as pictures, not move sequences. Before the mating move check: is his king on the edge or in the corner, is every other square covered, is my queen defended (the last turns a win into a draw). If no mating move exists yet you are not in the mating phase: go back to shrinking the box (L13). Limit: it uses L6 for the opposition and L11 for the stalemate risk, and K30's king-in-the-action is exactly this. `[C1 L12]`

## Shrinking the box

2. The squares your king and queen control form a shrinking box (the lecture's prison) around the lone king, a rectangle he may still use, and the technique is to make it smaller again and again until he stands on the edge. Centralise your king first and bring it toward his one square a move: the queen cannot mate alone and the king is the slow piece. Alternate two moves: if the queen can cut the box by a wall without being captured, play her; if not, bring the king a square closer while the box holds. Count the box in lines, not squares (which rank or file can the queen take this move?). Keep the queen a knight's move from the enemy king where you can: there she takes the most squares, cannot be attacked by his king and never blocks your king's approach; move her one wall inward only when she is safe. The defender's best defence is to stay central, so every forced sideways step is progress; the box shrinks by a wall, never by a chase. Save the checks for the end: a check in the middle sends the king where you did not choose and costs a move, so if you are checking and the king keeps running, stop; in correct play the queen gives exactly one check, the mate, every earlier move being quiet. The mate comes when his king is on the edge and your king takes the squares beside it: with the king on the edge bring your king to the sixth rank in opposition and switch to the two mating shapes (L12), and when he has one square left, check, do not wait. Count his squares after every move: at the edge, once the box is one square thick, no legal move and no check is stalemate (L11), e.g. black Kh1 against Qg3 is a draw while Qg4 leaves h2 free and wins; do not push the box to zero. Losing the queen is a draw by insufficient material, the same as two bare kings (L5). The fifty-move rule: fifty moves by each side with no pawn move or capture lets either player claim a draw, a pawn move or capture restarting the count; in bare K+Q v K nothing resets it, so pace yourself: from any start king and queen mate in about ten moves, haste turning those ten into a draw, and with seconds on the clock use the box, not the chase. Limit: the method fails when the box is closed too far: with the enemy king on h8 and yours on f6, a quiet Kf7 leaves him no move and no check, a draw from a won position; the box serves the middle of the ending, and the end of it needs a check. `[C1 L13, C11 L12]`

## Examples

### Example 1 · pattern A, the king as guard (schematic) `[C1 L12]`

```text
  Position:  White Kh6 and queen on g6; black Kh8. White to move.
  Line:      1.Qg7#. The queen is protected by Kh6, covers g8 and h7, and
             checks the king on h8.
  Idea:      Our king never touched the enemy king - he only stood in front of
             him and took the three squares away. The queen did the guarding
             of the edge and the check at the same time.
  Source:    king-and-queen lesson, schematic
```

### Example 2 · pattern B, the king as helper (schematic) `[C1 L12]`

```text
  Position:  White Kb6 and queen on a6; black Ka8. White to move.
  Line:      1.Qb7#. The queen checks, a7 and b8 are covered by her, and she
             is defended by Kb6, so Kxb7 is impossible.
  Idea:      Same mate, different division of labour: here the king is only a
             bodyguard. Remove him and the queen is captured, and the game is
             a draw with a queen still on the board.
  Source:    king-and-queen lesson, schematic
```

### Example 3 · the stalemate at the edge, and the move that avoids it `[C1 L13]`

```text
  Position:  White Kf3 and queen on g8; black Kh1. White to move.
  Line:      Qg3?? is stalemate - the king is not in check and g1, g2, h2 are
             all covered. Qg4 wins: it covers g1 and g2, leaves h2 free, and
             the king must go there while our king walks up.
  Idea:      The box is closed on three sides and open on exactly one - that
             is the target shape. Closing the fourth side while the enemy
             king is not in check is not a win, it is a draw.
  Source:    king-and-queen lesson, schematic
```

### Example 4 · the same box, finished with mate `[C1 L13]`

```text
  Position:  White Kf6 and queen g6; black Kh8. White to move.
  Line:      1.Qg7#. The queen takes g7, our king covers f7, g7 and h7, and
             the king on h8 is in check with no square to go to.
  Idea:      The box closed on all four sides - but with check, which is the
             whole difference between this and the stalemate above.
  Source:    king-and-queen lesson, schematic
```

### Example 5 · The last wall `[C11 L12]`

```text
  Position:  White: Ke6, Qh5. Black: Kf8. White to move.
  Line:      1.Qf7#. The white king on e6 takes e7, f7 and g7, so the queen on
        f7 takes the eighth rank and the king has no square.
  Idea:      The mate is one move because the box was already closed. The work
        was done by the king, not by the queen.
  Source:    Schematic, built for this lesson. Move checked with python-chess.
```

### Example 6 · The stalemate in the corner `[C11 L12]`

```text
  Position:  White: Kf6, Qg6. Black: Kh8. White to move.
  Line:      1.Kf7?? leaves the black king with no legal move and no check,
        and the game is drawn. 1.Qg7# is the mate, because the queen takes
        h7 and g8 and the king on f6 defends it.
  Idea:      One quiet king move can throw away a won game. Count the enemy
        king's squares before every move.
  Source:    Schematic, built for this lesson. Both moves checked with
        python-chess.
```


## Where each part comes from

- `[C1 L12]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the king-and-queen checkmate lesson. Sent 2026-12-07.
- `[C1 L13]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the driving technique in the same lesson. Sent 2026-12-07.
- `[C11 L12]` Transcript 12 of this course, on mating with king and queen, sent 11.12.2026. The lecture gives the method and no full board, so both examples are schematics, and python-chess checked both lines.

