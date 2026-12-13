# U210 · Triangulation and corresponding squares

*Part 12: Endgames*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U018](../part-02/U018-opposition-basic.md) The opposition: direct, distant, diagonal, [U055](../part-04/U055-zugzwang.md) Zugzwang, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U130](../part-07/U130-targets-first.md) Targets before moves; dream the final position first, [U205](U205-endgame-what.md) What makes a position an endgame, and why endgame knowledge lasts

**Merges 3 source lessons:** C1 L70 *Triangulation And Corresponding Squares*; C11 L27 *Triangulation*; C11 L34 *Triangulation In A Practical Game*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Triangulation: losing a move on purpose (course 1, lecture 70; course 11, lectures 27 and 34)

1. ZUGZWANG IS THE GOAL, TRIANGULATION IS THE TOOL: walk your king round a triangle of three squares to reach the same position with him to move (L56). Triangulation is a way to lose a move on purpose: the king walks three squares and returns, so the opponent must move. A triangle is three king moves that end where they began, with no pawn moves. The side that does not have to move wins such positions, so the winning skill is losing a move. `[C1 L70, C11 L27, C11 L34]`
2. It is only useful when you want the opponent to move. In zugzwang positions, that one tempo is the whole game. When the kings face each other with the defender to move, the pawns fall. The kings face each other and it is your move: triangulate. A pawn move only draws and the kings are fixed: triangulate. If your king can triangle, his king cannot wait. `[C11 L27, C11 L34]`
3. IT NEEDS THREE SQUARES FOR YOUR KING AND ONLY TWO FOR HIS: without that surplus the triangle closes on itself (L61). A triangle needs three squares your king can use without losing the pawn or the opposition. Count the squares the enemy king can use before you triangulate: a free king cannot be put in zugzwang; watch the enemy king's squares, the triangle needs him boxed in. The enemy king has two squares and no waiting move: walk the triangle. When the enemy king is restricted, the triangle hands over the move and the pawn then advances for free. `[C1 L70, C11 L27]`
4. Procedure: check if the position would be won with the opponent to move; write the position you want with the opponent to move (write the wanted position down before you choose the route). Find three squares for your king that return it to the same place (a route of three king moves that returns your king to the same square), check that no square on the route lets the defender improve, and walk them one move at a time, watching the enemy king's replies. If he refuses the square you want, take the other side of the triangle. When he must move in the restricted position, advance the pawn and take the pawns. `[C11 L27, C11 L34]`
5. The triangle must avoid the square the defender wants. Kasparov went to e5, not to f4, to avoid the position with Black to move. Avoid the square your opponent is aiming for. You want a specific position with him to move: check the route round. He copies your king: change the side of the triangle. Your opponent waits: he may be triangulating, so count the squares. `[C11 L34, C11 L27]`
6. The pawn move is the last resource, not the first. Pushing the pawn usually gives the opposition back; do not push the pawn to gain the tempo. Your king has a spare square: use it before you touch the pawn. A spare pawn move is the other way to lose a move, but it commits the structure and cannot be repeated (a spare pawn move is weaker: it cannot be repeated); you have an extra pawn on the wing: keep it as the spare move. Triangulation is the last step, not the first: fix the pawns, take the far squares, then lose the tempo (L43). `[C11 L27, C11 L34, C1 L70]`
7. IT FAILS IF HE HAS A SPARE PAWN MOVE (h6, a6): fix or trade his pawns before you start counting tempos (L33). When two kings face each other and nothing can move, count both sides' spare moves: the side with fewer is the side that loses (L56). ONE SPARE PAWN TEMPO SHIFTS THE WHOLE GRID by a move: count the pawn moves on both sides before the king moves (L32). `[C1 L70]`
8. TRIANGULATE CLOSE TO THE ENTRY SQUARES so he has nowhere else to go: a triangle played far away lets his king choose another defence (L43). `[C1 L70]`
9. CORRESPONDING SQUARES: in a locked pawn ending every square you step on has one paired square his king must occupy; step onto a square whose pair is out of reach (L6). MAP BACKWARDS from the breakthrough squares, never forwards from where you stand (L34). Draw the corresponding-squares grid on paper once for a standard structure; the pattern is repeated in dozens of endings (L34). In a blocked position, the breakthrough square is the target and the grid is the map to it (L6). `[C1 L70]`
10. THE SAME TOOLS WORK WITH A BISHOP on a diagonal or a queen in an open endgame, not only with kings (L49, L61). The method is practical: this triangle decided a real game between grandmasters. `[C1 L70, C11 L34]`
11. Limits: corresponding squares are exact only in a locked structure with fixed pawns. One pawn that can still move redraws the whole grid, and a triangulation played in the wrong place hands the opposition to the opponent. These are counting tools, not plans (L56). Triangulation can lose the game: if the three squares are not all safe, the enemy king enters while you walk, and the pawn falls. The method needs a restricted enemy king and a safe triangle; with a free king on the board it is only a waste of three moves. Triangulation is wasted when the defender has pawn moves of his own: here the white king had none, so the triangle worked; with one white pawn move in reserve, the defender can answer the triangle with a tempo and the win disappears. Count both sides' spare moves first. `[C1 L70, C11 L27, C11 L34]`

## Examples

### Example 1 · the triangle (schematic) `[C1 L70]`

```text
  Position:  White king on d4, Black king on d6, pawns locked on the kingside,
             and both sides have one spare pawn move.
  Line:      Kd4-c4, then Kc5 or Kd5, back to d4: the same position, three
             moves later, with Black to move and no spare tempo left.
  Idea:      Three squares against two is the whole mechanism (L56).
  Source:    Chess Mastery Manual, triangulation, schematic
```

### Example 2 · corresponding squares (schematic) `[C1 L70]`

```text
  Position:  pawns locked on c4/d5/e4 against c5/d6/e5, kings on f3 and f6,
             breakthrough squares c6 and e6.
  Line:      Working back from c6 and e6 pairs the squares: White must arrive
             on the square whose pair his king cannot reach in the same number
             of moves. The hub square that threatens both breakthroughs is the
             win.
  Idea:      Map from the end, count from the pawns (L6).
  Source:    Chess Mastery Manual, corresponding squares, schematic
```

### Example 3 · The pawn move only draws `[C11 L27]`

```text
  Position:  White: Ke5, pawns f5, g6. Black: Ke7, pawn g7. White to move.
        Game 29 of the resource.
  Line:      1.f6+ Kf8 2.f7 Ke7 3.Kf5 Kf8 4.Kg5 Ke7 5.Kf4 Kf8 6.Ke4 Ke7
        7.Ke5 Kf8. No side makes progress, and the file's line ends here.
  Idea:      The pawn move came too early. The kings reach the same position
        with the same side to move, so nothing has changed.
  Source:    Resource game 29, moves as the file gives them. Played out with
        python-chess.
```

### Example 4 · The triangle that hands over the move `[C11 L27]`

```text
  Position:  White: Ke5, pawns f5, g6. Black: Ke7, pawn g7. White to move. The
        same position as EXAMPLE 1.
  Line:      1.Kd5 Kf8 2.Ke4 Ke7 3.Ke5. The king walked d5, e4, e5 and is
        back on the same square, now with Black to move.
  Idea:      Three king moves replaced one pawn move, and the turn passed to
        the defender. The lecture gives this as the win.
  Source:    The same position; moves as the lecture gives them, checked for
        legality with python-chess. The win is the lecture's claim, not checked
        by an engine here.
```

### Example 5 · The triangle, then the march `[C11 L34]`

```text
  Position:  White: Ke2, pawn h3. Black: Ke4, pawns f3, h4. White to move.
        Game 30 of the resource, Alburt against Kasparov.
  Line:      1.Kf1 Kf5 2.Kg1 Ke5 3.Kf2 Kf4 4.Kf1 Kg3 5.Ke1 Kxh3, and the black
        king takes the pawns.
  Idea:      Kasparov walked f5, e5, f4: three king moves, the same position,
        and White to move. The pawns then fell.
  Source:    Resource game 30, moves as the file gives them. Played out with
        python-chess.
```

### Example 6 · The position he wanted `[C11 L34]`

```text
  Position:  White: Kg1, pawn h3. Black: Ke5, pawns f3, h4. White to move,
        after 1.Kf1 Kf5 2.Kg1 Ke5.
  Line:      3.Kf2 Kf4 4.Kf1 Kg3 5.Ke1 Kxh3. The kings stand two apart with
        White to move, which is the position the whole triangle was played for.
  Idea:      The triangle was not about the pawn; it was about who moves in
        this position. That is the practical use of the method.
  Source:    The same game, the later moves. Played out with python-chess.
```


## Where each part comes from

- `[C1 L70]` "Chess Mastery Manual: 400 to 3000 Elo" (other courses), the chapters on triangulation and corresponding squares. Sent 2026-12-07.
- `[C11 L27]` Transcript 27 of this course, on triangulation, sent 11.12.2026. EXAMPLE 1 is game 29 of the resource, which gives the drawing line. EXAMPLE 2 is the same start with the triangulation the lecture gives; its moves are checked for legality with python-chess, and the win is the lecture's claim.
- `[C11 L34]` Transcript 34 of this course, on Alburt against Kasparov, 1978, sent 11.12.2026. It is game 30 of the resource, and the lecture's moves agree with the file. Both examples come from that game, played out with python-chess.

