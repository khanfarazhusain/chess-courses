# U221 · Rook against knight, rook against bishop

*Part 12: Endgames*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U012](../part-01/U012-stalemate-rule.md) Stalemate and how not to throw away a win, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U051](../part-04/U051-back-rank.md) The back rank, [U055](../part-04/U055-zugzwang.md) Zugzwang, [U130](../part-07/U130-targets-first.md) Targets before moves; dream the final position first, [U142](../part-08/U142-outposts.md) Outposts: the knight's permanent home, [U149](../part-08/U149-seventh-rank.md) The seventh rank, [U153](../part-08/U153-restriction.md) Restriction: take away the squares, not the pieces, [U181](../part-10/U181-attack-prepare.md) Preparing the attack: weaknesses, pieces and the centre, [U198](../part-11/U198-plan-what.md) What a plan is: the count of what each side can exploit

**Merges 5 source lessons:** C11 L106 *Rook Against Knight: The Win*; C11 L107 *Rook Against Knight: The Draw*; C11 L108 *Rook Against Knight: King And Knight Apart*; C11 L109 *Rook Against Bishop: The Corner Mate*; C11 L110 *Rook Against Bishop: The Drawn Corner*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Lectures, one statement each

1. Lecture 106: Rook against a lone knight is won when the rook side moves first. The lecture says the winning move takes one look. Rook a8 puts the defender in zugzwang. He must loosen the knight, and the rook takes it. The rook on the eighth rank takes the whole back rank away from his king. This is the position to aim for from an earlier ending. Know the result, so you know whether to steer for it or to avoid it. The knight has no safe square on the back rank once the rook holds it, so every check runs out of moves. Procedure: Check whose move it is. The win needs the rook side to move. Cut the back rank with the rook. Let him move first if he must. Take the knight when it leaves its square. Tips: A rook on the eighth rank is worth more than a knight on any square. Zugzwang means he must spoil his own position. The knight alone cannot guard a king on the back rank. Use it: You have the rook and the move: cut the eighth rank. You can reach this ending from a pawn race: do it. You defend this ending: keep the knight close to the king. Limit: The win needs the move on your side. If the defender moves first and the knight has a safe square, the lecture's next lesson shows the draw. The same pieces give two results, so count the moves first. `[C11 L106]`
2. Lecture 107: From this position the defender draws, so there is no need to resign. The check is the tool. The knight checks, the king steps back, and the knight checks again. His king makes no progress. The lecture walks it to d5 and c5 and back. The knight must stay far from the rook. A knight next to the rook is lost. Procedure: Check his king as soon as he comes near. Keep the knight on squares that the rook does not attack. Repeat the check when the king returns. Aim for this position from a worse one. Tips: A check from a covered square is safe and annoying. A knight on the edge is safe if the rook cannot reach it. A drawn position you know is a resource. The defender needs no pawns here, only safe checks. Use it: Your king is pushed back: hold the knight near the middle. You know the position draws: steer for it early. Limit: The draw is not automatic. The lecture warns against a bad slip later, and the previous lesson shows the same pieces losing when the rook side has the move and the eighth rank. Position matters more than material. `[C11 L107]`
3. Lecture 108: When the king and knight are apart, the ending is won, and no mistake from the defender is needed. Rook f2 starts the hunt. The knight has very few squares. Rook c2 is the Karpov move. It takes the squares the knight needs. The knight is driven to the edge, and there the king arrives and it is trapped. Do not agree a draw too early in this ending. Look for the win first. Procedure: Put the rook where the knight has few squares. Cut the file the knight wants. Drive the knight towards the edge. Bring the king up and take the knight. Tips: A knight away from its king is a target, not a piece. Restriction first, capture later. A rook on the second rank covers a whole line of squares. A restricted knight cannot fork, so your king can come close. Use it: A draw is offered in this ending: check the position first. The knight has an outpost: take it with the rook. Limit: The lecture notes that a knight next to its king is safe and the ending is a draw. This win depends on the split. Bring the king back and the hunt fails. `[C11 L108]`
4. Lecture 109: The corner decides this ending. If the bishop is the colour of the corner next to his king, it cannot help him. The threat is rook d8. That is mate. His bishop has nothing to do. It cannot block the eighth rank and it cannot take the rook. The king on g6 takes the seventh rank, and the rook takes the eighth. Know the result before you head for this ending. Procedure: Put your king on the sixth rank. Tips: A bishop on the same colour as the corner helps the attacker. Rook d8 mates because the king covers f7, g7 and h7. Use it: He defends: keep the bishop on the other colour. `[C11 L109]`
5. Lecture 110: The corner does not always win. This position is a draw. His king has reached the ideal square, and it is the opposite colour to his bishop. The bishop is on a light square and the king on a dark one. Bishop g8 is the move. If White plays rook d8, the position is stalemate, and stalemate is a draw. Rook a7 does not help. The bishop stays on its diagonal. Trying to kick the king out of the corner does not work. He goes back in at once. Procedure: Keep the bishop on the long diagonal. Go back into the corner when he pushes you out. Tips: Coming out of the corner loses the draw. Use it: He pushes your king out: return to the corner. Limit: The lecture is clear that the colour decides it. With the bishop on the other colour, the previous lesson shows the same pieces mating. Two corners, two results. `[C11 L110]`

## Examples

### Example 1 · Rook a8 `[C11 L106]`

```text
  Position:  White: Kf6, Ra1. Black: Kg8, Nb6. White to move. Schematic.
  Line:      1.Ra8+ Kh7 2.Rb8, and the rook takes the eighth rank and then
        attacks the knight.
  Idea:      The lecture gives rook a8 as the winning move in this kind of
        position: the king loses the back rank and the knight is lost.
  Source:    Schematic, built from the lecture's words. Moves checked with
        python-chess.
```

### Example 2 · The knight has no good square `[C11 L106]`

```text
  Position:  White: Kf6, Ra1. Black: Kg8, Nb6. White to move. The same
        position as EXAMPLE 1.
  Line:      1.Ra8+ Kh7 2.Rb8 Nd5+ 3.Ke6 Nc3 4.Rb3, and the rook attacks the
        knight again on the third rank.
  Idea:      Every square the knight takes is covered. The king and the rook
        take turns, and the knight runs out of squares.
  Source:    The same schematic. Moves checked with python-chess.
```

### Example 3 · The check `[C11 L107]`

```text
  Position:  White: Kd6, Rb1. Black: Kd8, Nf6. Black to move. Schematic.
  Line:      1...Ne8+ 2.Ke6 Ng7+ 3.Kd6 Ne8+, and the checks repeat.
  Idea:      The knight checks from e8 and then g7, and the white king cannot
        get away from the checks. The lecture describes exactly this plan.
  Source:    Schematic, built from the lecture's words. Moves checked with
        python-chess.
```

### Example 4 · The king tries the other side `[C11 L107]`

```text
  Position:  White: Kd6, Rb1. Black: Kd8, Nf6. Black to move. The same position
        as EXAMPLE 1.
  Line:      1...Ne8+ 2.Ke6 Ng7+ 3.Kd6 Ne8+ 4.Kc5 Nc7, and the knight stands
        in the way again.
  Idea:      The white king went to c5 to leave the checks, and the knight went
        to c7. The black king is out of the corner and safe.
  Source:    The same schematic. Moves checked with python-chess.
```

### Example 5 · Rook f2 and rook c2 `[C11 L108]`

```text
  Position:  White: Kd4, Rf1. Black: Kh7, Nc7. White to move. Schematic.
  Line:      1.Rf2 Kg7 2.Rc2, and the rook cuts the c file and attacks the
        knight.
  Idea:      The lecture calls rook f2 the start of the hunt and rook c2 the
        Karpov move: the knight loses a group of squares at once.
  Source:    Schematic, built from the lecture's words. Moves checked with
        python-chess.
```

### Example 6 · The knight is taken `[C11 L108]`

```text
  Position:  White: Kd4, Rf1. Black: Kh7, Nc7. White to move. The same position
        as EXAMPLE 1.
  Line:      1.Rf2 Kg7 2.Rc2 Kf6 3.Rxc7, and the rook takes the knight.
  Idea:      The black king was too far away to help. This is the reason the
        lecture says the split position is won without help from the defender.
  Source:    The same schematic. Moves checked with python-chess.
```

### Example 7 · Rook d8 `[C11 L109]`

```text
  Position:  White: Kg6, Rd1. Black: Kg8, Bb2. White to move. Schematic.
  Line:      1.Rd8, and it is mate.
  Idea:      The white king covers f7, g7 and h7, and the rook covers f8 and
        h8. The bishop cannot block or take. The lecture gives the bishop on
        b4; this schematic puts it on b2 so that the mate is forced.
  Source:    Schematic, built from the lecture's words. Moves checked and mate
        confirmed with python-chess.
```

### Example 8 · The bishop has one move `[C11 L109]`

```text
  Position:  White: Kg6, Rd1. Black: Kg8, Bb2. White to move. The same position
        as EXAMPLE 1.
  Line:      1.Rd7 Bc3 2.Rd8, and it is mate again.
  Idea:      The bishop moved, and it still could not reach the eighth rank or
        the white king. The mate arrives one move later.
  Source:    The same schematic. Moves checked and mate confirmed with
        python-chess.
```

### Example 9 · Bishop g8 `[C11 L110]`

```text
  Position:  White: Kf6, Rd1. Black: Kh8, Ba2. Black to move. Schematic.
  Line:      1...Bg8 2.Rd8 Kh7 3.Rd7+ Kh8, and the position repeats.
  Idea:      The bishop sat on the light diagonal and the king used the dark
        corner. The lecture says White makes no progress here.
  Source:    Schematic, built from the lecture's words. Moves checked with
        python-chess.
```

### Example 10 · Rook a7 does not help `[C11 L110]`

```text
  Position:  White: Kf6, Rd1. Black: Kh8, Ba2. Black to move. The same position
        as EXAMPLE 1.
  Line:      1...Bg8 2.Rd8 Kh7 3.Rd7+ Kh8 4.Ra7 Bd5, and the bishop keeps its
        diagonal.
  Idea:      Rook a7 was one of White's tries in the lecture. The bishop just
        walks along its diagonal and the king stays in the corner.
  Source:    The same schematic. Moves checked with python-chess.
```


## Where each part comes from

- `[C11 L106]` Transcript 106 of this course, sent 11.12.2026. It shows one diagram and no game, so both examples are schematics. Moves checked for legality with python-chess; no engine was available.
- `[C11 L107]` Transcript 107 of this course, sent 11.12.2026. It shows one diagram and no game, so both examples are schematics. Moves checked for legality with python-chess; no engine was available.
- `[C11 L108]` Transcript 108 of this course, sent 11.12.2026. It gives a position from a Karpov game and no move list, so both examples are schematics. Moves checked for legality with python-chess; no engine was available.
- `[C11 L109]` Transcript 109 of this course, sent 11.12.2026. It gives a constructed position and no game, so both examples are schematics. Moves checked with python-chess, and the mate was confirmed.
- `[C11 L110]` Transcript 110 of this course, sent 11.12.2026. It gives a constructed position and no game, so both examples are schematics. Moves checked for legality with python-chess; no engine was available.

