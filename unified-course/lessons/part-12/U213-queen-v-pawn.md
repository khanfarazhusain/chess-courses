# U213 · Queen against pawn

*Part 12: Endgames*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U012](../part-01/U012-stalemate-rule.md) Stalemate and how not to throw away a win, [U053](../part-04/U053-underpromotion.md) Under-promotion: which piece to make, [U149](../part-08/U149-seventh-rank.md) The seventh rank, [U181](../part-10/U181-attack-prepare.md) Preparing the attack: weaknesses, pieces and the centre, [U198](../part-11/U198-plan-what.md) What a plan is: the count of what each side can exploit

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *fortress* → [U222](U222-fortress.md).

**Merges 4 source lessons:** C11 L37 *The Corner Stalemate With Queen Against Pawn*; C11 L38 *When The Corner Stalemate Fails*; C11 L39 *Queen Against The H-Pawn: Let It Queen*; C11 L40 *Queen Against The F-Pawn: The Draw*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Lectures, one statement each

1. Lecture 37: With a pawn on the second rank and your king near the corner, look for stalemate, not for the pawn. Put the king on the corner square the queen cannot attack. Then the queen must take the pawn. After the capture every square of the corner is covered and it is stalemate. A lost position becomes a draw. King f1 loses. The white king comes nearer, the pawn falls, and mate follows. The trick needs the white king far away. One square nearer and the same move loses. Count the distance of the enemy king before you trust the trick. Procedure: Note the pawn's rank and your king's corner. Find the corner square the queen does not attack. Play the king there and let the queen take the pawn. Check that the enemy king is far enough to walk to the pawn. If he is near, look for another defence, because the trick fails. Tips: The corner is the safest square on the board for a lone king. The queen cannot cover the corner and the pawn at the same time. King f1 is the natural move and the losing one. The trick works only while the enemy king is far. Use it: You have a pawn on the second rank and a queen against you: go to the corner. The enemy king is cut off: the stalemate is your best chance. The enemy king is close: do not rely on it. You are the stronger side: keep your king near the pawn. Limit: The corner is not a fortress. If the stronger side keeps the king near, the stalemate never appears, and the weaker king must give ground and lose the pawn. The trick is a special case, not a general rule for queen against pawn. `[C11 L37]`
2. Lecture 38: Queen f3+ first drives the black king to g1 and clears the g3 square for the white king. One move does two jobs. King g3 decides the game: the pawn queens and is lost at once. The queen then mates with checks: Qe3+, Qh6+, Qh2#. Underpromotion does not save it; the white queen takes the knight. Procedure: Note where the enemy king stands before you go to the corner. Take the g3 square away from the defender with a check. Mate with checks on the h-file. Tips: One check can clear a square for your own king. Taking the pawn early gives the stalemate away. The king near the pawn beats the corner. Mate usually comes with the queen on h2 or f1. Use it: The defender underpromotes: take the piece with the queen. You defend such a position: check the enemy king's distance first. Limit: The check first is not always needed. If the white king is already on g3 or f3, the queen can mate directly, and the check only wastes a move. The check is for the case where the king has to walk to g3 through the square the defender wants. `[C11 L38]`
3. Lecture 39: King g4 first, then king g3 after the promotion. The king takes the squares the new queen needs. The black queen has no useful checks, so the white king reaches g3 and mates. The end is Qb1+, Qxd1# or Qe1#. The queen and king together cover every square. The same method fails against the f-pawn: see the next lesson. Procedure: Put your king on g4, beside the pawn's road. Let the pawn promote. Tips: A new queen on h1 does not stop the white king. King g3 covers f2, g2 and h2 in one move. The queen mates on b1 or e1 after the king takes the squares. A pawn on the h-file is the worst case for the defender. Use it: The defender promotes: play king g3, not a check. You compare pawns: the h-pawn loses, the f-pawn draws. Limit: The king must stay near the pawn. If the white king is on the far side of the board, letting the pawn queen gives a drawn queen ending, because the checks do not stop. The method needs the king one move from g3. `[C11 L39]`
4. Lecture 40: White can still play king g4 and king g3, but the black queen checks from the first rank and the a1-h8 diagonal. A draw is the result: the checks never stop, and the white king has no shelter. Checking back with the queen does not help White: Qc5+ Qf2 is still a draw. Compare the two positions before you trade into a queen ending. The file of the last pawn is the whole difference. Procedure: If it is a central pawn, expect a draw and look for another plan. With no shelter, accept the draw and keep the game going. Tips: An h-pawn gives the defender almost none. Queen checks from the first rank are the drawing tool. Take the pawn only when the enemy king has no check left. Use it: You are a pawn down with an f-pawn: head for the draw with checks. The defender walks to g3: check from the first rank. You judge a queen ending: count the checks first. Limit: The f-pawn does not always draw. If the defender's king is badly placed, or the pawn is on the seventh rank with the king cut off, White wins with the same king g4 and king g3 method. The draw needs the checks to be available, which needs the black king near the middle. `[C11 L40]`

## Examples

### Example 1 · King f1 loses `[C11 L37]`

```text
  Position:  White: Kd6, Qg3. Black: Kg1, pawn f2. Black to move. Game 51 of
        the resource.
  Line:      1...Kf1 2.Ke5 Ke2 3.Qg2 Ke1 4.Qe4+ Kd1 5.Qf3+ Ke1 6.Qe3+ Kf1
        7.Kf4 Kg2 8.Qe2 Kh1 9.Kg3 f1=Q 10.Qxf1#.
  Idea:      The black king stayed in front of its pawn, the white king came
        near, and the pawn was taken with mate.
  Source:    Resource game 51, moves as the file gives them. Played out with
        python-chess.
```

### Example 2 · King h1 draws `[C11 L37]`

```text
  Position:  White: Kd6, Qg3. Black: Kg1, pawn f2. Black to move. The same
        position as EXAMPLE 1.
  Line:      1...Kh1 2.Qxf2, and it is stalemate. The white king on d6 is too
        far away to help.
  Idea:      The black king went to the corner the queen does not attack, so
        the queen had to take the pawn, and the last move was stalemate.
  Source:    The same game, the lecture's drawing move. Both plies and the
        stalemate confirmed with python-chess.
```

### Example 3 · The check and the king `[C11 L38]`

```text
  Position:  White: Kg4, Qg3. Black: Kg1, pawn f2. Black to move. Game 52 of
        the resource.
  Line:      1...Kh1 2.Qf3+ Kg1 3.Kg3 f1=Q 4.Qe3+ Kh1 5.Qh6+ Qh3+ 6.Qxh3+
        Kg1 7.Qh2#, and White mates.
  Idea:      The check moved the black king off g2 and the white king took g3.
        The stalemate never appeared because the pawn was taken with mate.
  Source:    Resource game 52, moves as the file gives them. Played out with
        python-chess.
```

### Example 4 · The king takes g3 `[C11 L38]`

```text
  Position:  White: Kg4, Qg3. Black: Kg1, pawn f2. Black to move. The same
        position as EXAMPLE 1.
  Line:      1...Kh1 2.Qf3+ Kg1 3.Kg3. The white king now stands on g3, and
        the black king has no stalemate square left.
  Idea:      The move Qf3+ did two jobs: it kept the check and it cleared g3
        for the king. That is the practical shape of the win.
  Source:    The same game, the first moves of that line. Played out with
        python-chess.
```

### Example 5 · King g4 and the win `[C11 L39]`

```text
  Position:  White: Kh5, Qc2. Black: Kg1, pawn h2. White to move. Game 53 of
        the resource.
  Line:      1.Kg4 h1=Q 2.Kg3 Qd5 3.Qb1+ Qd1 4.Qxd1#, and White mates in four
        moves.
  Idea:      White let the pawn queen and then used the king. The black queen
        had one check, and it was not enough.
  Source:    Resource game 53, moves as the file gives them. Played out with
        python-chess.
```

### Example 6 · After the promotion `[C11 L39]`

```text
  Position:  White: Kg4, Qc2. Black: Kg1, Qh1. White to move, after 1.Kg4
        h1=Q.
  Line:      2.Kg3 Qd5 3.Qb1+ Qd1 4.Qxd1#. The king on g3 takes f2, g2 and
        h2, and the queen mates on the first rank.
  Idea:      This is the position the lecture calls devastating: the black
        queen has no square, and the checks come to nothing.
  Source:    The same game, the later moves. Played out with python-chess.
```

### Example 7 · The checks that never stop `[C11 L40]`

```text
  Position:  White: Kh5, Qc2. Black: Kg1, pawn f2. White to move. Game 54 of
        the resource.
  Line:      1.Kg4 f1=Q 2.Kg3 Qe1+ 3.Kf3 Qf1+ 4.Kg3 Qe1+, and the checks
        continue. The lecture gives this as a draw.
  Idea:      Every white king move allows another check from e1 or f1. The
        white king never reaches a square where it is safe.
  Source:    Resource game 54, moves as the file gives them. Played out with
        python-chess; the result is the file's, and the lecture agrees.
```

### Example 8 · The queen on the first rank `[C11 L40]`

```text
  Position:  White: Kg4, Qc2. Black: Kg1, Qf1. White to move, after 1.Kg4
        f1=Q.
  Line:      2.Kg3 Qe1+ 3.Kf3 Qf1+ 4.Kg3 Qe1+. The black queen has two
        checking squares and uses both.
  Idea:      The f-pawn's queen checks along the first rank and the diagonal,
        and there is no shelter for the white king. That is the difference from
        EXAMPLE 1 of the last lesson.
  Source:    The same game, the later moves. Played out with python-chess.
```


## Where each part comes from

- `[C11 L37]` Transcript 37 of this course, on queen against pawn, sent 11.12.2026. It is game 51 of the resource, and the lecture's losing line for Kf1 agrees with the file. Both examples are from that game. The stalemate in EXAMPLE 2 was confirmed with python-chess.
- `[C11 L38]` Transcript 38 of this course, on queen against pawn, sent 11.12.2026. It is game 52 of the resource, and the lecture's moves agree with the file. Both examples are from that game.
- `[C11 L39]` Transcript 39 of this course, on queen against the h-pawn, sent 11.12.2026. It is game 53 of the resource, and the lecture's moves agree with the file. Both examples are from that game.
- `[C11 L40]` Transcript 40 of this course, on queen against the f-pawn, sent 11.12.2026. It is game 54 of the resource, and this is the same position as game 53 with the pawn moved from h2 to f2. The lecture's moves agree with the file. Both examples are from that game.

