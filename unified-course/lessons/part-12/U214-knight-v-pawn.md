# U214 · Knight against pawn

*Part 12: Endgames*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U209](U209-key-squares.md) Key squares

**Merges 2 source lessons:** C11 L41 *The Knight Holds The Rook Pawn*; C11 L42 *The King Takes The Knight'S Squares*

## The concept, point by point

1. A knight draws against a rook pawn when it can reach the squares in front of the pawn and give checks. `[C11 L41]`
2. The key squares are c8, b6 and c6. From them the knight blocks the pawn or checks the king. `[C11 L41]`
3. The checks drag the enemy king away from the pawn, and the pawn cannot move while they continue. `[C11 L41]`
4. The king is not needed. The knight holds the position alone, even with the black king far away. `[C11 L41]`
5. The knight does not need to move at once; even an extra white move does not change the result. `[C11 L41]`
6. Judge the position by the knight's squares, not by the material. `[C11 L41]`
7. The same position is won when the white king starts on c6: the knight has no square left. `[C11 L42]`
8. Two king moves win: c7 and b5. Both take the knight's key squares away. `[C11 L42]`
9. King d5 only draws, because the knight reaches d7 and then checks. `[C11 L42]`
10. King c6 and king b5 together leave the knight no blockading square at all. `[C11 L42]`
11. The pawn runs straight to a8 and queens. `[C11 L42]`
12. In these endings the king's square decides, not the knight's skill. `[C11 L42]`

## Process: how to apply it

1. Find the squares in front of the pawn: c8, b6, c6. `[C11 L41]`
2. Bring the knight to one of them. `[C11 L41]`
3. Check the king whenever the pawn steps forward. `[C11 L41]`
4. Return to the same squares each time. `[C11 L41]`
5. Keep the knight near the pawn; the king may stay away. `[C11 L41]`
6. Note the squares the knight needs: c8, b6, c6. `[C11 L42]`
7. Take them with your king, not with the pawn. `[C11 L42]`
8. Push the pawn only after the knight has no square. `[C11 L42]`
9. Watch for the knight fork on b8 or d7 at the end. `[C11 L42]`
10. Queen only when the fork is gone. `[C11 L42]`

## Tips

1. One knight is enough against a rook pawn. `[C11 L41]`
2. A check while the pawn is on a6 or a7 is the drawing tool. `[C11 L41]`
3. The knight blocks on c8, then checks, then blocks again. `[C11 L41]`
4. The king can stay far away and the draw holds. `[C11 L41]`
5. King c7 and king b5 are the two winning squares. `[C11 L42]`
6. King d5 lets the knight reach d7 with check. `[C11 L42]`
7. A knight with one square is enough; take the last square. `[C11 L42]`
8. The pawn on a6 or a7 waits for the king. `[C11 L42]`

## When to use it

1. You have a knight against a rook pawn: go to c8 or c6. `[C11 L41]`
2. The pawn reaches a6: check the king, then block. `[C11 L41]`
3. You are a pawn up with a rook pawn: watch for the knight's squares. `[C11 L41]`
4. You count a knight ending: look at the blockading squares first. `[C11 L41]`
5. You have a rook pawn against a knight: take c7 or b5 with the king. `[C11 L42]`
6. The knight goes to g6: push the pawn and keep the king on the c-file. `[C11 L42]`
7. You defend: look for the fork on b8 or d7. `[C11 L42]`
8. You count the ending: the king's square on c6 is the difference. `[C11 L42]`

## Limits, exceptions and contrary cases

1. The draw depends on the king's position. If the stronger king is already on c7 or b5 and the pawn is on a5, the knight has no square and loses, as the next lesson shows. The knight's squares are what matter, not the number of pieces. `[C11 L41]`
2. The win needs the pawn on a4 or further. With the pawn on a2 or a3, the king cannot reach c7 in time, and the knight draws as in the last lesson. The distance of the pawn from the eighth rank is part of the count. `[C11 L42]`

## Examples

### Example 1 · The knight wins the pawn's race `[C11 L41]`

```text
  Position:  White: Kd3, pawn a4. Black: Kg7, Nh8. Black to move. Game 55 of
        the resource.
  Line:      1...Ng6 2.a5 Ne5+ 3.Kc3 Nc6 4.a6 Na7 5.Kc4 Nc8 6.Kc5 Na7
        7.Kb6 Nc8+ 8.Ka5 Na7, and the pawn is held.
  Idea:      The knight went to c6 and c8, blocked the pawn and checked the
        king. The white king could not make progress.
  Source:    Resource game 55, moves as the file gives them. Played out with
        python-chess.
```

### Example 2 · The knight on the key square `[C11 L41]`

```text
  Position:  White: Kc3, pawn a5. Black: Kg7, Ne5. Black to move, after 1...Ng6
        2.a5 Ne5+ 3.Kc3.
  Line:      3...Nc6 4.a6 Na7 5.Kc4 Nc8 6.Kc5 Na7 7.Kb6 Nc8+ 8.Ka5 Na7. The
        knight has the two squares it needs.
  Idea:      This is the picture to remember: knight on c6 or c8, pawn on a6 or
        a7, and the enemy king on the fifth rank with nothing to do.
  Source:    The same game, the later moves. Played out with python-chess.
```

### Example 3 · The pawn runs to a8 `[C11 L42]`

```text
  Position:  White: Kc6, pawn a4. Black: Kg7, Nh8. Black to move. Game 56 of
        the resource.
  Line:      1...Ng6 2.a5 Ne5+ 3.Kc7 Nc4 4.a6 Kf6 5.a7 Ke5 6.a8=Q, and White
        queens.
  Idea:      The knight never reached c6 or c8, because the white king stood on
        c6 first. The pawn then walked through.
  Source:    Resource game 56, moves as the file gives them. Played out with
        python-chess.
```

### Example 4 · King d5, and it is only a draw `[C11 L42]`

```text
  Position:  White: Kc6, pawn a4. Black: Kg7, Nh8. Black to move. The same
        position as EXAMPLE 1.
  Line:      1...Ng6 2.a5 Ne5+ 3.Kd5. The lecture gives this as the drawing
        move, because the knight then reaches d7 and checks.
  Idea:      The king stepped away from the c-file, and the knight got the
        square it needed. One square made the difference.
  Source:    The same position, the move the lecture gives. Checked for
        legality with python-chess; the draw is the lecture's claim, not
        checked here.
```


## Where each part comes from

- `[C11 L41]` Transcript 41 of this course, on knight against the a-pawn, sent 11.12.2026. It is game 55 of the resource, and the lecture's moves agree with the file. Both examples are from that game.
- `[C11 L42]` Transcript 42 of this course, on queen-side pawn against knight, sent 11.12.2026. It is game 56 of the resource, the same position as game 55 with the white king on c6. The lecture's moves agree with the file. Both examples are from that game.

