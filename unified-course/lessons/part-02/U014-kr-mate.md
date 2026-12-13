# U014 · King and rook against king: box method and king method

*Part 2: First checkmates*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U012](../part-01/U012-stalemate-rule.md) Stalemate and how not to throw away a win, [U013](U013-kq-mate.md) King and queen against king: the patterns and the shrinking box

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *opposition* → [U018](U018-opposition-basic.md); *back rank* → [U051](../part-04/U051-back-rank.md); *quiet move* → [U054](../part-04/U054-quiet-move.md); *escape square* → [U059](../part-05/U059-mating-net.md); *mating pattern* → [U060](../part-05/U060-mate-patterns.md); *seventh rank* → [U149](../part-08/U149-seventh-rank.md).

**Merges 6 source lessons:** C1 L14 *King And Rook Mate: The Patterns*; C1 L15 *Driving With The Rook: Box Method Or King Method*; C11 L13 *Why The Slow Rook Method Is Slow*; C11 L14 *Rook And King: Shrink The Box*; C11 L15 *Rook And King: Centralise First*; C11 L16 *Rook And King: From Box To Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The mating position and the waiting move

1. The rook is a major piece for the queen's reason: with its king helping it forces mate on a lone king, while alone it only checks and never drives (L13's rule with a second piece), because without the king the box never closes and the rook must be protected. As with K+Q the enemy king must be on the edge; in the middle the mate does not exist. The mate needs three things at once: the enemy king on the edge, your king two ranks away in opposition (one square between the kings, i.e. your king on the sixth rank opposite his), and the rook on the edge line, the mating square being on the edge rank one rank from his king. Not in the corner, opposition is mandatory, the whole difference between mate and one move short: our king guards three squares and the rook, hunter and guard at once, checks along the edge and covers the two left. The corner exception: with the enemy king in a corner our king need not be in opposition, only the two escape squares must be covered (L12's pattern with the rook doing the work), and in the corner the bare-king defence draws only if your king is far, which here it never is. The waiting move: when the kings face off with the opponent to move, he must step aside and that is the win; if it is your move, do not move the king (he steps away again) but play a rook move that changes nothing, on the file or rank that keeps the box shut, never a king move that hands back the opposition; a rook on the seventh cuts the king off and is a wait and a cut at once, and a rook on the eighth mates, the same rook doing both in two moves. When the kings face each other every check on the edge is mate, the one moment to look for a check: then play the rook to the edge rank, check that his king has no square and take the mate. Otherwise do not move the rook off the mating line for a check elsewhere: a check that does not mate costs a move and often the opposition, so wait instead; and if your rook is on the eighth with no mate, it is one rank too high. The order never changes, cut the box, bring the king, give the check, and the queen mates faster with the same three steps, so learn the steps rather than the piece. The edge is full of draws: king to f1 with his king on h1 is stalemate, and so is rook to g2; give his king one square of air until the mating move exists (L11), and before the mating move count his squares one by one (any square left is not mate yet; zero squares and no check is a draw). Limits: if your king is on the sixth but not opposite his, the rook check only pushes him along the edge and the win takes longer; the rule is the opposition, not the check (L12 supplies the shape, L13 the box, L11 the stalemate trap). `[C1 L14, C11 L16]`

## Box method, king method and the pushing method

2. The box method, L13's technique with a rook: the rook draws a line, a wall behind the enemy king that he cannot cross, your king takes squares, and the box is what remains, every move doing one of those two jobs. Draw the rectangle his king can still reach and find the rook move that shrinks it; if none does (the rook cannot move without being captured or enlarging the box), improve your king and keep the rook where it is, since it already works and moving it loosens the box, and take the opposition; cut the next side when his king has moved; repeat until he is on the edge and your king near, then mate with the king in opposition and the rook on the edge line. Per move ask: can the rook close the box; if not, can my king take the opposition; if neither, play a waiting rook move on the same wall. A rook on the fifth rank cuts half the board in one move. Shrink from the side, never by chasing: a chase moves the king without taking squares, the king runs but the box does not, and a check is progress only when it also takes a square (ask which square a check takes before you give it); reserve the check for the mate and the mate for the edge. The king method (the slow, pushing method) is purely mechanical: kings face to face, rook check, his king goes back, follow and repeat until the edge, where the same check is mate (opposition, check, retreat, follow; in the face-off with you to move, play the rook, not the king). It pushes the king to one chosen rank with your king climbing after it, so the defender chooses the direction and every detour adds moves, and a push that needs your king to climb is the slow method in disguise; the box cuts first and drives second and does not care which edge he reaches, so a method with a bias costs moves and one without costs nothing. Counts: in the lecture's position 21 moves by box against 32 by king method; generally pushing takes about 20 to 25 moves, the box about 15, about 12 with his king already central. Neither is best in the abstract: the box is faster and needs thought each move, the king method slower and needs none, so play the one you can execute under pressure, and with little time on the clock shrink the box, do not push or chase. Both fit inside the fifty-move count, but the defender's only hope is to make you waste it, and the 32 leave less room than you think. Keep the rook defended or out of reach at all times (the lecture's driving sequence never offers it): keep it far from his king, on the second rank while the kings fight on the third, on the far file while they fight in the middle, usually one rank from his king; if it is attacked it must move and may reopen the box, so you cut too close: pull it back one rank. At the edge stop driving and start counting escape squares (L14); count his squares, not the moves you have made. Limits: a rook cannot cut two lines at once as a queen does (L13), which is why the king works harder; the box is not always faster: with his king already on a corner square and your king near, the direct push takes two moves and the box five, so choose by the geometry, the counts being averages, not promises; and shrinking is not always possible: with his king next to your rook's line and your king far away a cut only invites him to run toward your king and slip past, so the right move is the king's, and count his squares after a cut before you trust it. `[C1 L15, C11 L13, C11 L14]`

## Bring the king first

3. Centralise your king before the box: a king on the back rank (still on b2 or e1) is a piece you are not using, the mate needs it near, a central king shortens every mate, and the longest part of the work, in a mate that takes a fixed number of moves from any start, is the king's road. Count the moves your king needs to reach his, start the king before the rook, and cut the board with the rook when the king is close enough to help, since the rook alone can hold a box (a rook on a file or rank stops his king crossing it, the whole idea of the box) while the king's job is the last three squares, taking them one at a time, and walks while the rook holds. When his king is boxed already, use the time for the king; two quiet moves are often worth more than one check because they also shorten the king's road; if you see a mate chance but your king is far, improve the king first. When his king cannot be restricted, move the piece furthest from its job and try again. His king chooses the side, so keep both sides small. When the enemy king is in the centre, cut it with the rook, not the king; when he is near the edge, bring your king to the sixth rank; when the kings face each other look for the mate, not a check. Limit: centralising first is not always possible: if his king is close to yours the rook must cut at once or he escapes into a long chase, so read the distance between the kings before you walk, the rook's cut protecting the king's road. `[C11 L15]`

## Examples

### Example 1 · mate on the edge, kings in opposition `[C1 L14]`

```text
  Position:  White Ke6 and rook a1; black Ke8. White to move.
  Line:      1.Ra8#. Ke6 covers d7, e7 and f7; the rook covers d8 and f8 from
             a8, and the check runs along the eighth rank.
  Idea:      Three squares by the king, two by the rook, and the edge does the
             rest. This is the same division of labour as L12's pattern A, with
             the rook instead of the queen.
  Source:    king-and-rook lesson, schematic
```

### Example 2 · the corner, and the two ways to throw it away `[C1 L14]`

```text
  Position:  White Kg3 and rook f2; black Kh1. White to move.
  Line:      1.Rg2?? covers g1, g2 and h2 with no check - stalemate.
             1.Rf1# is mate in the same position.
  Idea:      On the edge the difference between the winning move and the
             drawing move is one rank. The mating move checks; the drawing
             move takes the last square away quietly.
  Source:    king-and-rook lesson, schematic
```

### Example 3 · the waiting move that keeps the opposition (schematic) `[C1 L15]`

```text
  Position:  White Kd4 and rook a1; black Kd6. White to move.
  Line:      1.Ra2! - a waiting move. Black is now the one who must move in
             the face-off (d5 is covered by our king), so his king leaves the
             file and ours follows.
  Idea:      If White moves the king instead, the face-off is gone and Black
             steps back into it for free. The rook move costs nothing and
             hands the obligation to move to the defender - that is the whole
             engine of the king method.
  Source:    king-and-rook lesson, schematic
```

### Example 4 · the rook method to the mate `[C1 L15]`

```text
  Position:  White Kf6 and rook a5; black Kh7. White to move.
  Line:      1.Ra7+ Kh8 2.Kg6 Kg8 3.Ra8#. The rook takes the seventh rank,
             the king takes g6, and the rook returns to the eighth behind a
             king that has no square left.
  Idea:      The rook cuts, the king walks, and the last move is a check along
             the rank the defender was pushed to.
  Source:    king-and-rook lesson, schematic
```

### Example 5 · One quiet rook move cuts the board `[C11 L13]`

```text
  Position:  White: Kd4, Rb1. Black: Ke6. White to move.
  Line:      1.Rb5 Ke7 2.Ke5. The rook on b5 takes the whole fifth rank, so
        the black king can never come below it, and the white king walks up.
  Idea:      The box was made in one quiet move, and no check was needed.
  Source:    Schematic, built for this lesson. Moves checked with python-chess.
```

### Example 6 · The climb that the defender controls `[C11 L13]`

```text
  Position:  White: Kd4, Rb5. Black: Kf6. White to move.
  Line:      1.Ke4 Kg6 2.Kf4 Kh6. The white king climbs one rank a move, and
        the black king runs along the sixth rank, away from the corner White
        wanted.
  Idea:      The pushing method gives the defender a choice of direction, and
        the defender will choose the longer road.
  Source:    Schematic, built for this lesson. Moves checked with python-chess.
```

### Example 7 · The rook cuts the fifth rank `[C11 L14]`

```text
  Position:  White: Kd4, Ra1. Black: Kf6. White to move.
  Line:      1.Ra5 Kf7 2.Ke5. The rook on a5 takes the fifth rank, so the black
             king is pushed to the sixth, and the white king follows.
  Idea:      One rook move made the box smaller and the king did the rest.
  Source:    Schematic, built for this lesson. Moves checked with python-chess.
```

### Example 8 · The king waits while the rook holds `[C11 L14]`

```text
  Position:  White: Ke4, Rb5. Black: Kf6. White to move.
  Line:      1.Kd5 Kg6 2.Ke5. The rook keeps the fifth rank, and the white king
        takes the squares the black king would like to use.
  Idea:      When the rook cannot do more, the king can, and that is not a lost
        tempo.
  Source:    Schematic, built for this lesson. Moves checked with python-chess.
```

### Example 9 · The king walks to the box `[C11 L15]`

```text
  Position:  White: Kb2, Re1. Black: Kf4. White to move.
  Line:      1.Kc3 Kf5 2.Kd4. The rook on e1 already stops the black king from
        crossing the e-file, so the white king can walk without losing the box.
  Idea:      The rook holds, the king travels, and the two jobs are done at the
        same time.
  Source:    Schematic, built for this lesson. Moves checked with python-chess.
```

### Example 10 · The same cut, one file over `[C11 L15]`

```text
  Position:  White: Kd4, Ra1. Black: Kf6. White to move. This is the position
             of EXAMPLE 1 in L14, reused here.
  Line:      1.Ra5 Kf7 2.Ke5.
  Idea:      Once the king is central, the cut is the same move on any file.
             The lesson is to have the king there before the box closes.
  Source:    Reused from L14, the same position and the same line.
```

### Example 11 · The rook on the eighth rank `[C11 L16]`

```text
  Position:  White: Kf6, Rb1. Black: Kf8. White to move.
  Line:      1.Rb8#. The white king takes e7, f7 and g7, and the rook takes
        the whole eighth rank, so the black king has no square.
  Idea:      The box was closed before the move; the check only finished it.
  Source:    Schematic, built for this lesson. Move checked with python-chess.
```

### Example 12 · The king waits for the right moment `[C11 L16]`

```text
  Position:  White: Ke4, Rb5. Black: Kf6. White to move. This is the position
        of EXAMPLE 2 in L14, reused here.
  Line:      1.Kd5 Kg6 2.Ke5.
  Idea:      The rook holds the box while the king takes the last squares. The
        mate comes from that pair of jobs, not from a check.
  Source:    Reused from L14, the same position and the same line.
```


## Where each part comes from

- `[C1 L14]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the king-and-rook checkmate lesson. Sent 2026-12-07.
- `[C1 L15]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the driving methods in the same lesson. Sent 2026-12-07.
- `[C11 L13]` Transcript 13 of this course, on the slow method and the box method for mating with rook and king, sent 11.12.2026. The lecture gives move counts but no full board, so both examples are schematics, and python-chess checked both lines.
- `[C11 L14]` Transcript 14 of this course, the first example of the shrinking box with rook and king, sent 11.12.2026. No full board is given, so both examples are schematics, and python-chess checked both lines.
- `[C11 L15]` Transcript 15 of this course, the second example of the shrinking box, sent 11.12.2026. No full board is given, so the first example is a schematic, and the second reuses the first example of L14.
- `[C11 L16]` Transcript 16 of this course, the third example of the shrinking box, sent 11.12.2026. No full board is given, so the first example is a schematic, and the second reuses the second example of L14.

