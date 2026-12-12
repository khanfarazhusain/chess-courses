# U208 · The rule of the square

*Part 12: Endgames*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U116](../part-07/U116-calc-eval-one.md) Calculation and evaluation are one skill, [U122](../part-07/U122-candidate-order.md) The candidate order: checks, then captures, then threats, [U168](../part-09/U168-passed-pawns.md) Passed pawns: push them, stop them, blockade them, [U198](../part-11/U198-plan-what.md) What a plan is: the count of what each side can exploit

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *rook ending* → [U218](U218-rook-endings.md).

**Merges 3 source lessons:** C1 L65 *The Rule Of The Square: Can He Catch The Runner*; C11 L21 *The Rule Of The Square*; C11 L22 *The Square As A Calculation Aid*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Lectures, one statement each

1. Lecture 65: DRAW THE SQUARE from the pawn to its promotion square, then across to his king. If his king is inside it on his turn, he catches the pawn; if he is outside, the pawn queens and nothing else matters (L44). A PAWN ON ITS STARTING RANK is counted from the third (sixth) rank, not the second, because it can jump two squares (L59). IF THE PAWN MOVES FIRST, SHRINK THE SQUARE BY ONE RANK before counting: the move itself costs the pawn a step (L61). COUNT IN DIAGONALS: a king travels a diagonal at the same speed as a straight line, so the shortest diagonal path is the true distance (L6). YOUR OWN KING CAN SHOULDER-BLOCK his out of the square even when he is inside it, and that is often the only win (L61). OBSTACLES COUNT: if your own pieces block your king's path into the square, the detour has to be calculated by hand (L34). THE RULE IS A FILTER, NOT A VERDICT: with another pawn or a piece on the board it settles only the race, not the game (L93). IN ROOK ENDINGS THE SAME COUNT DECIDES whether to check from behind or run with the pawn (L60). Use it: Use the square on every pawn race before you calculate anything else: it removes half the candidate moves in five seconds (L44). If his king is inside the square, look for the shoulder-block or a tempo move before giving the race up (L61). The rule also tells you when to give the pawn up: if the square is lost, the drawing plan is the king, not the pawn (L63). Count the pawn's first move into the square: forgetting the two-square jump is the standard error (L59). Limit: The rule assumes a bare board. A rook, a bishop or a second pawn changes every count, and a passed pawn that queens into a lost queen ending is not a win. Draw the square, but do not confuse a race with a position (L85). `[C1 L65]`
2. Lecture 21: Draw a square from the pawn to its queening square, as wide as the pawn is far: four squares forward, four across. The rule replaces calculation. You need one look, not a line. One wasted move can put the king inside the square. Then the win is gone. The rule works for both sides, so it also tells a defender if the race is worth running. Count the king's move as a diagonal step: it enters the square from a diagonal as easily as from a straight line. Procedure: Find the pawn that can queen. Draw the square of that size from the pawn. Look if the defending king is inside it. Tips: A king on the diagonal enters the square just as fast. A pawn on the second rank gives the king a bigger square to reach. Move the pawn first when the king is near the edge of the square. Use it: Your pawn is running and his king is far: count once and push. You are defending: check the square before you chase. You have a spare move: check if it costs you the square. Two pawns run at once: use the rule on each. Limit: The square rule fails with a second pawn or a blocked path. A pawn that is stopped by a piece, or a king that can use a pawn of its own as a shield, changes the count. The rule is exact only for one pawn against one king on an open board; everywhere else it is a first estimate. `[C11 L21]`
3. Lecture 22: The square answers one question: after this trade, can my king reach the pawn? If yes, the trade is safe. Use it before a queen trade, when the checks would otherwise decide the game. The rule also tells you when an ugly king route is good: if it enters the square, the route is fine. One look at the square can replace a long line of checks and replies. If the king is outside the square, keep the queens on and do not trade. Procedure: Find the pawn that will run after the trade. If it enters, make the trade. If not, keep the pieces. Tips: The king needs one move fewer than the square's side to enter it. A trade is safe when the square is covered. Use it: His king looks far but stands on the diagonal: count it inside. You want to trade into a won pawn ending: the square tells you it is won. Limit: The square only counts a race between one pawn and one king. With a rook or a bishop on the board, the pawn can be stopped from a distance, and the rule says nothing. Read the pieces that can still move before you trust the count. `[C11 L22]`

## Examples

### Example 1 · inside the square (schematic) `[C1 L65]`

```text
  Position:  White pawn on a5, Black king on f6, no other pieces.
  Line:      The square from a5 to a8 runs to d8; the Black king on f6 is
             outside it in a straight line but his diagonal brings him to c8
             in time - the count decides, and it is a draw.
  Idea:      Diagonals, not straight lines, are the king's true speed (L6).
  Source:    Chess Mastery Manual, rule of the square, schematic
```

### Example 2 · the shoulder-block (schematic) `[C1 L65]`

```text
  Position:  White king on f5, White pawn on b5, Black king on b7 and inside
             the square.
  Line:      Kf5-e6-d6: the White king stands in front of the Black king's
             diagonal, and the pawn runs to b8 while his king has to go round.
  Idea:      The square says he catches it; the shoulder says he does not
             (L61).
  Source:    Chess Mastery Manual, shoulder block, schematic
```

### Example 3 · One wasted move costs the win `[C11 L21]`

```text
  Position:  White: Ke1, pawn g5. Black: Kc6. White to move. Game 27 of the
        resource.
  Line:      1.g6 wins: the black king is outside the square, and 1...Kd6
        2.g7 Ke7 3.g8=Q follows. The file's line is 1.Ke2? Kd6 2.g6 Ke7
        3.g7 Kf7 4.g8=Q+ Kxg8, and the king catches the pawn.
  Idea:      The only difference is one king move. The square shows it without
        any calculation.
  Source:    Resource game 27 for the losing line; the winning line is checked
        with python-chess.
```

### Example 4 · The king runs and loses the race `[C11 L21]`

```text
  Position:  White: Ke2, pawn h3. Black: Ke4, pawns f3, h4. White to move.
        Game 30 of the resource, Alburt against Kasparov.
  Line:      1.Kf1 Kf5 2.Kg1 Ke5 3.Kf2 Kf4 4.Kf1 Kg3 5.Ke1 Kxh3 6.Kf2 Kg4
        7.Kf1 Kg3 8.Ke1 h3 9.Kd1 h2, and the pawn queens.
  Idea:      White's king is inside the square of nothing and outside the
        square of everything: it cannot stop either pawn.
  Source:    Resource game 30, moves as the file gives them. Played out with
        python-chess.
```

### Example 5 · The trade that is safe `[C11 L22]`

```text
  Position:  White: Kg3, Qf4, pawn a4. Black: Kd6, Qc5, pawns f7, g6, h5.
        Black to move. Game 28 of the resource.
  Line:      1...Qe5 2.Qxe5+ Kxe5 3.a5 Kd6 4.a6 Kc7 5.a7 Kb7, and the king
        takes the pawn on a7.
  Idea:      The black king enters the a-pawn's square before the trade, so the
        trade is safe even though White's pawn is fast.
  Source:    Resource game 28, moves as the file gives them. Played out with
        python-chess.
```

### Example 6 · The king race in a real game `[C11 L22]`

```text
  Position:  White: Kd3, pawn e4. Black: Kd7, pawns f6, e5. Black to move.
        Game 63 of the resource.
  Line:      1...Kd6 2.Kc3 Kc5 3.Kd3 Kb4 4.Kd2 Kc4 5.Ke3 Kc3 6.Ke2 Kd4, and
        the black king reaches the white pawns.
  Idea:      Both kings run for the same pawns, and the count of moves decides
        it, exactly as the square rule says.
  Source:    Resource game 63, moves as the file gives them. Played out with
        python-chess.
```


## Where each part comes from

- `[C1 L65]` "Chess Mastery Manual: 400 to 3000 Elo" (other courses), the chapters on the rule of the square. Sent 2026-12-07.
- `[C11 L21]` Transcript 21 of this course, on the rule of the square, sent 11.12.2026. EXAMPLE 1 is game 27 of the resource; the file's line is the losing one, and the winning first move is checked with python-chess. EXAMPLE 2 is game 30.
- `[C11 L22]` Transcript 22 of this course, the second rule of the square lecture, sent 11.12.2026. EXAMPLE 1 is game 28 of the resource and EXAMPLE 2 is game 63, Firouzja against Carlsen, 2020. Both lines are the file's moves, played out with python-chess.

