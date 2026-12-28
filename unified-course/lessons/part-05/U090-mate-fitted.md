# U090 · The fitted mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U013](../part-02/U013-kq-mate.md) King and queen against king: the patterns and the shrinking box, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](U059-mating-net.md) Building the mating net: take the escape squares, [U060](U060-mate-patterns.md) Mating patterns: why named mates save time

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *luft* → [U197](../part-10/U197-luft.md).

**Merges 2 source lessons:** C1 L100 *The Fitted Mate: Queen, One Helper, A Blocked King*; C1 L101 *The Fitted Mate With The Bishop*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The tricycle: queen on the front wheel

1. The shape in three parts: the enemy king sits on the seat; two squares next to it are blocked by his own pieces, the two rear wheels; your queen takes the front wheel, on a diagonal facing the king. The queen must sit on the diagonal with the king, and the helper is what makes her safe there: a pawn, rook, knight, any piece covering the square the king would step to [L31]. One exception: the rear wheels cannot be a knight, because a knight there could capture your queen; any other piece of his is a perfect block [L8, L19]. The method is two moves: force his king onto the seat (a check or capture he cannot refuse), then bring the queen to the front wheel [L22, L41]; the work is often a sacrifice: a rook given on b6 to clear a7, a queen on g7 to pull the king onto the seat, a pawn pushed to force the capture; material is irrelevant once the shape is there [L41, L38]. The shape is common because he builds it himself: pawns around his king and pieces defending each other are exactly the two rear wheels [L62, L35]. `[C1 L100]`
2. The second version, one substitution: your bishop controls both squares beside the king instead of his own pieces blocking them; seat, front wheel and shape unchanged [L100, L49]. Often the bishop controls only one and a knight is the helper on the other, which the professor marks as the normal case [L53, L31]. The middle of the board works too: with two such shapes available the king must choose a seat and both choices are mate (a queen on g5 decides) [L13, L16]. The forcing moves are the same: checks and sacrifices bringing the king onto the square the bishop covers, a bishop given on c7, a pawn pushed to g4 [L41, L22]. The bishop must be free: a rook or pawn on his diagonal blocks the mate, so clearing that line is often the first move, even at the price of a rook [L38, L72]. The queen still needs her helper, covering the squares the queen does not [L19, L12]. `[C1 L101]`
3. Procedure: before calculating, look at his king's two side squares: if both are blocked by his own pieces, the fitted mate is nearly always there; find which square the queen needs on the diagonal [L35, L43]; or spot it by the bishop, if it controls both squares, the queen's square being the one on the diagonal facing the king that no piece defends [L35, L49]. Work backwards: put the queen on the front wheel first in your head, then ask which check forces the king onto the seat [L87, L43]. Count the helper: the queen covers her diagonals and the file, one piece must cover the rest, no helper, no mate [L19]. Check the bishop's diagonal for blockers first (the lecture's combinations start with a rook sacrifice whose real purpose is to clear it) [L72, L73]; lure the king with the cheapest forcing move, a pawn push often enough because the square is already covered [L87, L22]; use the shape as a threat too: the same geometry wins material when he must give a piece to stop it [L83, L19]. Against it the cure is from L62: make luft and free one of the two blocked squares so the seat no longer fits [L62, L63]. `[C1 L100, C1 L101]`
4. Limits: the planted queen is lost if the king can take her or a knight on a rear wheel can, so count captures on the front wheel before you play it [L17, L34]; a fitted shape without a helper is a check the king walks out of; if the bishop's line is blocked or the king has one free square the pattern collapses, so check both before sacrificing [L34, L17]; a queen planted on the front wheel with nothing covering her is a queen given away. `[C1 L100, C1 L101]`

## Examples

### Example 1 · the plain formula (schematic) `[C1 L100]`

```text
  Position:  black king on h7 with his own rook g7 and pawn h6 as the rear
             wheels; White queen and pawn; the black king has no other square.
  Line:      Qh8+ forces the king onto the seat; Qd8 (front wheel, diagonal to
             the king) is mate - the pawn covers the remaining square.
  Idea:      Two moves, one helper, and his own pieces do the blocking
             (L12, L41).
  Source:    mating patterns, fitted-mate lesson, schematic
```

### Example 2 · the sacrifice that makes the seat (schematic) `[C1 L100]`

```text
  Position:  black king on g8 with the eighth rank blocked by his own pieces;
             a White pawn on g6 ready to promote; the queen able to reach g7.
  Line:      Qxg7+ forces Kxg7, the king is now on the seat, and g8=Q mates
             with the pawn as the helper.
  Idea:      The sacrifice is only the forcing move; the promotion is the
             front wheel (L85, L41).
  Source:    mating patterns, fitted-mate lesson, schematic
```

### Example 3 · bishop holds the wheels, queen delivers (schematic) `[C1 L101]`

```text
  Position:  black king on h6; a White bishop on f6 holds g5 and g7; his own
             pawn on g6 takes the third square; a White queen can reach h4.
  Line:      Qh4 is check down the h-file. The king cannot go to g5 or g7,
             his own pawn blocks g6, and h5 is covered by the queen: mate,
             with the bishop as the piece that makes the box.
  Idea:      Bishop holds the wheels, the queen takes the front wheel
             (L100, L49).
  Source:    mating patterns, bishop-fitted lesson, schematic
```

### Example 4 · clear the diagonal with a sacrifice (schematic) `[C1 L101]`

```text
  Position:  black king on b7; a White bishop aims along the a4-e8 diagonal
             but a black pawn on b5 blocks it; White rook able to take on a4
             and a queen able to reach a7.
  Line:      The rook goes to a4 and is taken: the bishop's diagonal is now
             open and the bishop covers both squares beside the king on b7.
             Qa7+ puts the king on the seat, and the queen takes on a6 - mate,
             front wheel to the bishop's two wheels.
  Idea:      The first sacrifice is for a LINE, not for material (L72, L38).
  Source:    mating patterns, bishop-fitted lesson, schematic
```


## Where each part comes from

- `[C1 L100]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the mating-patterns section, the "fitted checkmate" lesson. The professor draws the position as a tricycle: two rear wheels, a seat and one front wheel. Sent 2026-12-07.
- `[C1 L101]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the mating-patterns section, the same formula where the bishop controls the two rear squares. Sent 2026-12-07.

