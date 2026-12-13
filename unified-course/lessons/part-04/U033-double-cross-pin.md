# U033 · Double pins, cross pins and situational pins

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U028](U028-fork.md) The fork: knight forks, check forks and triple forks, [U030](U030-pin.md) The pin: absolute and relative, [U032](U032-pin-defence.md) Defending against pins: the pinned piece defends nothing, illusory and self-pins

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *open file* → [U148](../part-08/U148-rook-files.md).

**Merges 4 source lessons:** C12 L10 *The Double Pin: Two Lines At Once*; C12 L11 *The Cross Pin: Two Directions*; C12 L12 *The Situational Pin*; C12 L13 *Test: Seven Positions On The Pin*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Double pin

1. A double pin is two enemy pieces pinned at once, each on its own line; two pins in one position usually mean a fork is there. The move that uses both pins attacks two of the pinned pieces at once - in course 12 one knight hits the queen and the knight held by the other pin. A pinned pawn cannot take the piece that lands on its square while the piece behind it is worth more, so a pawn that guards your landing square is safe only while it is pinned: when a pawn guards the square you want, check the pin on that pawn first. `[C12 L10]`
2. The queen must move, and her defence of the other piece is trapped: if she recaptures on the pinned square she lands on a square a white piece holds. Check the square where the defender would land - it decides whether the fork wins a piece or only trades one. One pin in place of two wins nothing: without the second pin (course 12, Example 2) the same fork is an even trade, and the fork wins nothing when the defender can recapture safely or the second pin is only a look with nothing behind it. `[C12 L10]`
3. Process: name every pinned enemy piece and the piece behind each; find one move that attacks two of them; check that no pinned pawn can capture your piece on its new square; find the square where the defender must land if it recaptures; take the piece that has no safe defender. `[C12 L10]`

## Cross pin

4. A cross pin pins the same piece along two lines, one holding it to the king and the other to the queen. A piece pinned in both directions cannot move at all, because every square it could reach breaks one of the lines. It is made by adding a line, not by taking: the queen lands on a square that opens the second line while the first pin is already there, and the second pin often costs nothing because the queen lands with a threat. Look for the file after you have found the rank: when an enemy piece is pinned on a rank, look for a second line to it, and check the second line for a cross pin before you take. `[C12 L11, C12 L13]`
5. Two attackers against one defender win the piece, because the pinned piece cannot run and the count of attackers decides. Several squares can give the same pin - both d6 and d3 close the file and both win the rook - so pick the one the enemy cannot attack, and play it when your queen can reach that line safely. Check the enemy's capture on your pinner: taking it usually opens a line to the piece behind, so the exchange loses for him - when the enemy takes your pinner, take the piece behind instead. `[C12 L11]`
6. Process: find an enemy piece already pinned on a rank, file or diagonal; look for a square on a second line to the same piece with a more valuable piece behind it; put your queen, rook or bishop there; confirm the pinned piece has no legal move left; count attackers and defenders, then capture with the cheapest attacker. The cross pin costs a move and commits a heavy piece; it gains nothing when the pinned piece is defended twice and the second pinning square can be attacked, so count the defenders and check the safety of the square first. `[C12 L11]`

## Situational pin

7. A situational pin is not a pin by the rules: the piece may move legally, but the move loses more elsewhere, because a check or a mate opens when it leaves - the piece shields a line, not a queen. The pin can rest on mate rather than material, so a piece of equal value may sit in front of a mating line and be held all the same. Look for these pins on the open file of the enemy rook, and when a piece has one safe square, check what its departure opens first. `[C12 L12]`
8. The threat must be worth more than the piece you attack: count the follow-up before you call the piece held. The follow-up line must be open, a whole check line and not half of one - one pawn that blocks it makes the idea empty, so when the file is blocked do not attack the piece at all. The defence must answer both parts: a defender that only covers the piece still loses to the check. When you attack an undefended piece, look for the follow-up check. `[C12 L12]`
9. Process: attack a piece that is free to move; look at the line that opens when it leaves; find the check or mate that arrives on that line; check that no piece of either colour blocks it; take what the follow-up wins, or capture the held piece. The situational pin dissolves when the enemy can block the check or answer with a bigger threat - in Example 3 one black pawn on the b-file stops the check, and the knight then leaves at no cost. `[C12 L12]`

## Solving a pin position

10. Find the closed line first: name the piece that may not move, and the line it may not leave, before you look for a capture. The pin is worth what the pinned piece no longer does - ask whether it can no longer take or no longer guard a square. A pinned pawn no longer guards the two squares it used to guard, so the pieces there are loose: take the piece it stopped defending (usually the one beside it), and do not take the pinned pawn when a bigger piece behind it is free. When an enemy pawn is pinned, look for what it used to defend. `[C12 L13]`
11. When your attackers equal the defenders, add one more: when the pinned piece is defended, count attackers against defenders and bring the rooks to its file one at a time until the count is yours. When the held piece cannot move, plan the fork it cannot stop - its lost freedom is what your next move needs. A pin pays nothing when the pinned piece guards nothing of value: then capturing the pinned piece is the only gain, and if it is defended the pin is only a hold until a second attacker arrives. `[C12 L13]`

## Examples

### Example 1 · The knight that hits both pins `[C12 L10]`

```text
  Position:  White: king g1, queen f1, rook e1, bishop b4, knight g3, pawns a3,
             f2, g2 and h3. Black: king g8, queen e7, rook c8, knights d6 and
             d5, pawns e6, f7, g7 and h6. White to move. This is the diagram of
             the lesson.
  Line:      1. Ng3-f5 attacks the queen e7 and the knight d6. The pawn e6 may
             not take f5, because the rook e1 would then take the queen; the
             pawn is pinned. The queen must move. If she keeps d6 defended, the
             2. Nxd6 recapture 2... Qxd6 puts her on d6, which the bishop b4
             controls, so 3. Bxd6 follows. The knight d6 is lost.
  Idea:      Two pins make one fork win a whole piece, because the pawn cannot
             capture and the queen cannot recapture.
  Source:    The position is the diagram sent by the user, and 1. Nf5 is the
             move of the transcript. The transcript names the gain but not the
             capture sequence, which is shown here.
```

### Example 2 · One pin is not enough `[C12 L10]`

```text
  Position:  The position of Example 1 with the white bishop moved from b4 to
             c3. White to move.
  Line:      1. Nf5 attacks the queen and the knight again, and 1... Qd7 keeps
             d6 defended. Now 2. Nxd6 Qxd6 is an even trade, because no white
             piece controls d6, and the knight d6 was never pinned.
  Idea:      The fork pays only when both pins are in place.
  Source:    Example 1 with the bishop moved; the line follows from the
             transcript's reason for the win.
```

### Example 3 · The rook pinned twice `[C12 L11]`

```text
  Position:  White: king g1, queen g3, rook a7, pawns f2, g2 and h3. Black: king
             g7, queen d8, rook d7, pawns f6, g6 and h7. White to move. This is
             the diagram of the lesson.
  Line:      1. Qg3-d6. The rook d7 is now pinned along the 7th rank to the king
             g7 by the rook a7, and along the d-file to the queen d8 by the
             queen d6. It has no legal square. 1... Rxd6 is illegal, and 1...
             Rxa7 loses the queen to 2. Qxd8. So the rook d7 is lost.
  Idea:      The second pin removes the last square, and the piece falls without
             a fight.
  Source:    The position is the diagram sent by the user, and the moves follow
             the transcript.
```

### Example 4 · The knight pinned both ways `[C12 L11]`

```text
  Position:  White: king g1, rooks a7 and e1, pawn d6. Black: king g7, queen e8,
             knight e7, pawns f7 and h7. White to move.
  Line:      1. d6xe7 wins the knight for a pawn. The knight e7 is pinned on the
             7th rank to the king g7 by the rook a7, and on the e-file to the
             queen e8 by the rook e1, so it may not move anywhere. Its only
             defender is the queen, and 1... Qxe7 takes a pawn back.
  Idea:      A piece held on two lines is won by the cheapest attacker you have.
  Source:    schematic.
```

### Example 5 · The queen held on the second rank `[C12 L11]`

```text
  Position:  White: king f2, queen e2, rook g1, pawns c2, d4 and e5. Black: king
             c8, queen a2, rook c7, pawns d5, e6 and f7. Black to move. This is
             the diagram sent with the example.
  Line:      1... Rxc2 arrives on c2 and attacks the queen e2 along the second
             rank. The king f2 stands behind the queen, so the queen may not
             leave the rank, and 2. Qxc2 is illegal for the same reason. The
             black queen a2 defends the rook on c2, so the rook cannot be taken.
             The white queen is lost.
  Idea:      A rook that lands behind an enemy queen, with her king on the same
             rank, wins the queen, because she may neither move nor take it.
  Source:    The diagram sent by the user, captioned as a cross-pin example. No
             transcript came with it, so the move was worked out on that board.
```

### Example 6 · The bishop pinned twice `[C12 L11]`

```text
  Position:  White: king g1, queen f4, bishop b2, pawns f2, g2 and h3. Black: king
             g7, queen a5, bishop c3, pawns f7, g6 and h7. White to move. This is
             the diagram sent with the example.
  Line:      1. Qf4-d2 pins the bishop c3 to the queen a5 on the diagonal
             d2-c3-b4-a5. The bishop was already pinned to the king g7 by the
             bishop b2 on b2-c3-d4-e5-f6-g7. Both of its lines are closed, and it
             has two attackers against one defender. 1... Bxb2 allows 2. Qxa5,
             and the bishop falls to 2. Bxc3 on the next move.
  Idea:      Two lines on the same piece, one to the king and one to the queen,
             take away every square it has.
  Source:    The diagram sent by the user. The case is the queen-and-bishop
             cross pin named in the transcript; no transcript came with this
             board, so the moves were worked out on it.
```

### Example 7 · The bishop that tries to pin, and is pinned `[C12 L11]`

```text
  Position:  White: king g2, queen f3, bishop d1, pawns f2, g3 and h2. Black: king
             g8, queen c6, bishop e6, pawns f6, g7 and h7. Black to move. This is
             the diagram sent with the example.
  Line:      1... Be6-d5 attacks the queen f3, and the bishop is defended by the
             queen c6, so 2. Qxd5 Qxd5 loses the white queen. Instead 2. Bd1-b3
             holds the bishop d5 on two lines: the bishop b3 pins it to the king
             g8 on b3-c4-d5-e6-f7-g8, and the queen f3 holds it to the queen c6
             on f3-e4-d5-c6. The bishop is lost, because 3. Bxd5 cannot be
             answered by Qxd5 without losing the queen.
  Idea:      The first pin is not always the winner; the answer can pin the
             pinner on two lines.
  Source:    The diagram sent by the user, with the move Bb3 that the transcript
             names for this case. The board was not in the transcript, so the
             details were worked out on this diagram.
```

### Example 8 · The knight that may not go `[C12 L12]`

```text
  Position:  White: king e1, rook d1, knight e4, pawns e3, f2, g2 and h3. Black:
             king e8, rook h8, knight b3, pawns d6, e6, f7, g7 and h6. White to
             move. This is the diagram of the lesson.
  Line:      1. Rd1-b1 attacks the knight b3. The knight is in no pin by the
             rules, but any square it goes to leaves the b-file open: 2. Rb8+
             drives the king to d7 or e7, and 3. Rxh8 wins the rook. So the
             knight stays where it is and falls.
  Idea:      A piece is held when every move it has costs more than the piece
             itself.
  Source:    The position is the diagram sent by the user, and the move and the
             follow-up are the transcript's.
```

### Example 9 · The queen that cannot leave `[C12 L12]`

```text
  Position:  White: king b1, queen c4, knight d5, rooks e1 and h1, pawns a3, b2,
             c2, e4, f2, g2 and h2. Black: king g8, queen e8, rooks a8 and f8,
             knight h4, pawns a7, b7, c5, f7, g7 and h7. White to move.
  Line:      1. Nd5-c7 attacks the queen e8 and the rook a8 at the same time.
             The queen is in no pin by the rules and may go anywhere, but every
             square she takes leaves a8 undefended, so 2. Nxa8 wins the rook.
  Idea:      A piece that may move freely can still be held, when the move costs
             a piece worth more than the one it saves.
  Source:    The diagram sent by the user. No transcript came with it, so the
             move was worked out on that board.
```

### Example 10 · The blocked file `[C12 L12]`

```text
  Position:  The position of Example 1 with a black pawn added on b7. White to
             move.
  Line:      1. Rb1 attacks the knight b3 again. Now the pawn b7 blocks the
             b-file, so there is no Rb8+, and the knight leaves with 1... Na5 at
             no cost. White has gained nothing.
  Idea:      The pin lives on its follow-up; block the line and the pin is gone.
  Source:    Example 1 with the pawn added; the line follows from the
             transcript's own reason for 1. Rb1.
```

### Example 11 · The pawn that cannot guard the knight `[C12 L13]`

```text
  Position:  White: king g1, queen c3, rook g3, knight f3, pawns f2, g2 and h3.
             Black: king g8, queen d7, rook e8, knight f6, pawns f7, g7 and h6.
             White to move.
  Line:      1. Qxf6 wins the knight. The rook g3 pins the pawn g7 to the king
             g8, so the pawn may not take on f6, and the knight has no other
             defender.
  Idea:      The piece a pinned pawn used to guard is free.
  Source:    The first test diagram sent by the user, with the transcript's
             answer.
```

### Example 12 · The pawn that cannot take the knight `[C12 L13]`

```text
  Position:  White: king g1, queen d4, rook e1, knight f3, pawns f2, g2 and h3.
             Black: king g8, queen d7, rook b8, knight e4, pawns d5, f7, g7 and
             h6. White to move.
  Line:      1. Rxe4 wins the knight. The queen d4 pins the pawn d5 to the queen
             d7, so the pawn may not take on e4 without losing the queen.
  Idea:      A relative pin on a pawn is enough; the pawn's capture is legal and
             still loses.
  Source:    The second test diagram sent by the user, with the transcript's
             answer.
```

### Example 13 · The pawn that cannot take the rook `[C12 L13]`

```text
  Position:  White: king g1, queen c2, rook d4, pawns f2, g2 and h3. Black: king
             g8, queen g6, rook f8, pawns f6, f5 and h6. White to move.
  Line:      1. Rd4-g4 attacks the queen g6. The capture 1... fxg4 is met by
             2. Qxg6, because the pawn f5 is pinned to the queen g6 by the queen
             c2 on the diagonal c2-d3-e4-f5-g6. The pawn f5 may not move, and the
             queen must step aside.
  Idea:      A pinned pawn cannot capture the piece that arrives on the square it
             guards.
  Source:    The third test diagram sent by the user. The transcript also says
             the queen cannot be saved; the flight square h5 looks free, so that
             part is not written here.
```

### Example 14 · The knight held on the g-file `[C12 L13]`

```text
  Position:  White: king b1, rook c1, knight c3, pawns a3, b2, c2 and h2. Black:
             king g8, rook c8, knight g5, pawns a6, b7, c5, f7 and h7. White to
             move.
  Line:      1. Rc1-g1 pins the knight g5 to the king g8. After a defending move
             such as 1... f6 or 1... h6, 2. h2-h4 attacks the knight with a pawn.
             Two attackers meet one defender, so the knight falls.
  Idea:      The pin holds the knight while a second, cheap attacker arrives.
  Source:    The fourth test diagram sent by the user, with the transcript's
             answer.
```

### Example 15 · Three attackers on one knight `[C12 L13]`

```text
  Position:  White: king b1, bishop e2, rooks g1 and h2, pawns a3, b4 and h5.
             Black: king a8, rooks d8 and h8, knight c6, pawns a6, c7, g7 and h6.
             White to move.
  Line:      1. Be2-f3 pins the knight c6 to the king a8 on the diagonal
             f3-e4-d5-c6-b7-a8. The rooks then come to the c-file, 2. Rc1 and 3.
             Rhc2, and the transcript counts three attackers against two
             defenders, so the knight is lost.
  Idea:      A pinned piece loses when the attackers outnumber the defenders.
  Source:    The fifth test diagram sent by the user, with the transcript's
             answer.
```

### Example 16 · The cross pin on the rook `[C12 L13]`

```text
  Position:  White: king a2, queen h4, rook h7, pawns a3, b3 and c2. Black: king
             a7, queen d5, rook d7, pawns a5, b6 and c5. White to move.
  Line:      1. Qh4-d8 cross-pins the rook d7. The rook already stands on the
             7th rank, pinned to the king a7 by the rook h7, and the queen d8
             closes the file, with the queen d5 behind the rook.
  Idea:      The rank pin plus the file pin leave the rook no square.
  Source:    The sixth test diagram sent by the user, with the transcript's
             answer.
```

### Example 17 · The pawn that holds the knight `[C12 L13]`

```text
  Position:  White: king g1, rook b1, knight e1, pawns c4, f2, g2 and h3. Black:
             king a7, rooks g8 and a4, knight b7, pawns a6, b6 and g6. White to
             move.
  Line:      1. c4-c5 attacks the pawn b6, which may not take, because the rook
             b1 stands behind it on the b-file. The knight b7 is pinned on the
             7th rank to the king a7 by the rook h7, so 2. c6 then attacks the
             pinned knight with a pawn.
  Idea:      Two pins on two lines decide the same square.
  Source:    The eighth test diagram sent by the user, with the transcript's
             answer.
```


## Where each part comes from

- `[C12 L10]` From the double-pin transcript. Example 1 is the diagram sent with it and follows its move. Example 2 is that diagram with one white piece moved.
- `[C12 L11]` From the cross-pin transcript. Example 1 is the diagram sent with it and follows its moves. The other three cases have no board in the transcript, so Example 2 is schematic.
- `[C12 L12]` From the transcript on the situational pin. Example 1 is the diagram sent with it and follows its move. Example 2 is a later diagram from the user, and Example 3 is the first diagram with one black pawn added.
- `[C12 L13]` From the section test at the end of the pin block: eight positions, of which seven are used here. Each example is one diagram sent by the user and follows the answer the transcript gives. The user allowed more than two examples.

