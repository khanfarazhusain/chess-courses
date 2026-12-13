# U022 · Judging an exchange: attackers, defenders and the last recapture

*Part 3: Material, safety and forcing moves*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *loose piece* → [U023](U023-loose-pieces.md); *pin* → [U030](../part-04/U030-pin.md); *overloaded* → [U042](../part-04/U042-overload.md); *exchange sacrifice* → [U158](../part-08/U158-exchange-sac.md); *pawn chain* → [U171](../part-09/U171-pawn-chains.md); *pawn break* → [U172](../part-09/U172-pawn-breaks.md).

**Merges 4 source lessons:** C1 L19 *Judging An Exchange: Count First, Then Look At The Position*; C3 L3 *Attacked Twice, Defended Once*; C3 L7 *The Exchange Is Not A Trade*; C3 L20 *More Guards Than Attackers*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Counting an exchange

1. The method in three steps: list your attackers of the target from lowest value to highest, list his defenders the same way, then play the whole sequence in your head, lowest piece first each time, adding what each side wins and loses (bishop takes pawn +1, his bishop recaptures -3, your knight takes his bishop +3: +1 overall; take with the bishop first precisely because it forces the sequence, since taking with the knight lets him decline). You need not take every exchange in the chain: when the count turns negative halfway, take the first and stop (the lecture's knight for two pawns, -1, is refused by not playing the second capture). Order decides the count: the side whose most valuable piece recaptures last wins the arithmetic (rook takes pawn, queen takes rook, rook takes queen = +3; with the queen in the middle the same position is -3), so find which of your pieces enters last, look at the last capture first and work backwards. The count is a filter, not a verdict: it removes the moves that lose material for nothing and the position decides between the rest. Ask "is he forced to recapture?" before "how much do I win?": in the lecture's big sequence he plays ...Qb7 instead of taking the rook and the "winning" count disappears, and a count depending on his goodwill is not a count (L17's scan). A mate threat, a pin or a piece trapped on the eighth is worth more than any points; the numbers serve the plan: a rook given for forced mate is the best move (L12-L16) and a pawn given to open a line is an investment (P8). Before banking the count check the last recapture, since the piece ending the sequence may be pinned or overloaded (L30, L37). If the count is close (0, +1, -1), stop counting and look at the resulting structure and activity (P2, P11, G33). G33 and G34 are this point-count with the exceptions attached. `[C1 L19]`

## Count the defenders that really defend (course 3, lecture 3)

2. Count the defenders before the attackers: a target is loose when more pieces attack it than can recapture, counting only pieces that can actually arrive, not those that merely see the square, and one extra attacker is enough (two against one, three against two, win a piece with no combination). Before any capture name the defenders and cross out three kinds: the king, whose recapture you want because a line piece taking there arrives with check and drags the king onto your square (a target guarded only by the king is loose, so when your king defends a pawn count it as none and add a real defender or move the pawn); the pinned defender, whose recapture would expose the king; and a defender that would recapture onto a line through a bigger piece (ask what stands behind the square, not on it). An overloaded defender counts once: if one piece guards two targets, one is loose and the other is the move that wins it. If the list is empty, take the piece; when the count is equal, ask which defender must recapture and what stands behind that square; after an exchange recount on the square where the recapturing piece now stands, often the next loose piece. Limit: the count is a shortcut, not an evaluation: in the first game the square has one attacker and one defender and taking still wins by force because the capture opens a file, so a reader who stops at "even" misses it; and an even count can lose material when the recapture comes with check or wins a bigger piece. `[C3 L3]`

## The exchange sacrifice: paid in squares (course 1 lecture 19, course 3 lecture 7)

3. The exchange is five for three, minus two on the table, and that debit is the price of whatever the position gives back; it is judged by his files and your colour, not the table: if his rooks have no file the two points are not really there (L95). The debit is paid in squares: the exchange is sound when the rook it removes had squares and the piece it leaves has none, so before giving it name the squares his rook loses and yours gains. A pawn changes the sum: five for four is a different trade from five for three, and the extra pawn usually makes the sacrifice respectable rather than reckless, so count it first. Ask the exchange-up side what its rook can do: material without squares is not an advantage, and the exchange is the commonest place that shows; when it is offered ask what the remaining rook will attack after the trade, not how many points are on the board. The piece that stays must have work, a bishop with a diagonal or a knight with a square it can hold. The endgame checks the count again: when the board gets simple, recheck the exchange on the board, not in the score, because rook against minor piece with pawns on both wings usually wins for the rook. Limit: both sacrifices in the lecture come out level on the table and only one is sound, the whole point; but the arithmetic returns at the end, so a sacrifice correct in the middlegame can be wrong the moment the pieces come off. `[C1 L19, C3 L7]`

## Overprotection (course 3, lecture 20)

4. Overprotection means more defenders than the square has attackers, the guards being pieces put on squares they would not otherwise reach. Count the attacks and defences on a central square and add a defender only when it has no better square (put the pieces that have no good square on the defence of the central pawn rather than the wing); before a pawn push count how often its landing square can be defended and attacked. A centre pawn that can be defended twice is not a target, and a defensible pawn chain cannot be undermined. The square is worth more than the pawn: if the pawn goes and the square stays guarded, the exchange was a profit. The defenders work by taking away the moves the opponent wanted, not by attacking, and against an opponent with no counterplay do not rush: improve the worst piece before opening a second front. When you attack such a square, look for the pawn break that removes a defender rather than hitting the pawn on it. The guards must have nowhere better to go, because a piece piling on a square it cannot use does nothing. Limit: the idea costs time: a piece guarding a square it need not guard does nothing else, and against an opponent who breaks in the centre with pawns the extra guards may watch a square that no longer matters; in the game Black's chance was ...h5 at once, hitting the chain before the guards arrived. `[C3 L20]`

## Examples

### Example 1 · a clean count that works (schematic) `[C1 L19]`

```text
  Position:  Black pawn e5, defended only by the knight on c6; White pawn d4
             and bishop b2. White to move.
  Line:      1.dxe5 Nxe5 2.Bxe5 wins pawn and knight for a pawn: +1 +3 -1 =
             +3.
  Idea:      Lowest attacker first, his only defender recaptures, your next
             attacker finishes. The sequence is forced, so the count is real.
  Source:    module parts 3-5, schematic
```

### Example 2 · the same arithmetic with the wrong order `[C1 L19]`

```text
  Position:  the lecture's rook-and-queen chain: your rook takes a defended
             pawn, his queen takes your rook, your other rook takes his queen.
  Line:      +1 (pawn) +9 (queen) against -5 (rook) = +5 for that branch; but
             if his queen sits in the middle of the chain instead of the end,
             the same position runs -3.
  Idea:      Points are not the position and order is not a detail: the same
             men, a different sequence, opposite results. Visualise the whole
             chain before the first capture, never after it.
  Source:    module parts 3-5, schematic
```

### Example 3 · the king as the only guard `[C3 L3]`

```text
  Position:  Fischer v Myagmarsuren, Sousse Interzonal 1967, after 30.Qh6
             Qf8. White: Kg1, Qh6, Ra1, Rh4, Bf6, Bg2, pawns a3, e5, f2,
             g3, h5. Black: Kg8, Qf8, Ra7, Rc8, Ba6, Na5, pawns a4, c2, d4,
             e6, f7, g6, h7. White to move; the h7 pawn is attacked once and
             defended once, by the king.
  Line:      31.Qxh7+ Kxh7 32.hxg6+ Kxg6 33.Be4 mate, the rook on h4
             giving the discovered check and the bishop arriving from g2 for
             the mate. Black resigned rather than take the queen.
  Idea:      A pawn guarded by the king is guarded by a piece that must
             move onto the square you are attacking, and the check that
             follows is worth more than the piece.
  Source:    Fischer v Myagmarsuren, Sousse Interzonal 1967, 1-0
```

### Example 4 · the guard on the bishop's line `[C3 L3]`

```text
  Position:  Constructed. White: Kg1, Qd3, Bg5, Nd5, pawns a2, b2, c2, f2,
             g2, h2. Black: Kg8, Qd8, Ra8, Nf6, pawns a7, b7, f7, h7. White
             to move; f6 has two attackers and one defender, the queen on
             d8, which stands on the g5 bishop's diagonal.
  Line:      1.Nxf6+ Qxf6 2.Bxf6 wins the queen for a knight. 1...Kh8,
             1...Kf8 and 1...Kg7 all leave the knight to be taken by the
             queen and defended by the bishop, so the knight is lost anyway.
  Idea:      A defender is only a defender if the recapture leaves it safe;
             here the queen recaptures onto the line that takes it.
  Source:    constructed
```

### Example 5 · the exchange paid for a pawn `[C3 L7]`

```text
  Position:  Polgar v Kramnik, Dortmund 1996, round 2, after 35...Bc5.
             White: Kd2, Rb4, Rb1, Bd3, Ne2, pawns c2, c3, f4, g3, h4.
             Black: Ke7, Ra5, Rh5, Bc5, Nd6, pawns a6, b7, e6, f7, g6, h7.
             White to move, with a rook on b4 and a rook on b1 aimed at b7.
  Line:      36.Rxb7+ Nxb7 37.Rxb7+ Kf8, a rook for a knight and the b7
             pawn, five for four. White then has a bishop on d3 and a knight
             on e2 with nothing to attack, while Black's rooks take the a
             and h files. Black won on move 72 with a pawn promoting on g1.
  Idea:      The sacrifice bought a pawn and a file and neither was enough,
             because the two pieces White kept had no squares at all.
  Source:    Polgar v Kramnik, Dortmund 1996, 0-1
```

### Example 6 · the exchange paid for a piece `[C3 L7]`

```text
  Position:  The same game, after 42.Rb7. White: Kd2, Rb7, Bd3, Ne5,
             pawns c2, c3, f4, g3, h4. Black: Kg7, Rh5, Rg1, Be7, pawns a6,
             e6, f7, g6, h7. Black to move, with the white knight on e5
             holding the position together.
  Line:      42...Rxe5 43.fxe5, a rook for a knight, five for three, and
             the count is level at thirteen points each. The difference is
             the pawns: Black's g6 and h7 are ready to advance, White's c2
             and c3 cannot move, and the rook on g1 has the g file. The game
             ended with 72...g1=Q+.
  Idea:      The same five-for-three trade that White made was sound when
             Black made it, and the count was identical both times.
  Source:    Polgar v Kramnik, Dortmund 1996, 0-1
```

### Example 7 · the pawn that holds the square `[C3 L20]`

```text
  Position:  Nimzowitsch v Menchik, Carlsbad 1929, round 6, after 14...Bd7.
             White: Kg1, Qg4, Ra1, Re1, Bc1, Bd3, Nd4, pawns a2, b2, c2,
             e5, f2, g2, h5. Black: Ke8, Qc7, Ra8, Rh8, Bf8, Bd7, Ne7, pawns
             a7, b7, d5, e6, f7, g7, h7. White to move, with the pawn on e5
             defended by the pawn on d4 and Black's bishop driven back to f8.
  Line:      15.Bg5 g6 16.Rac1 Nf5 17.Bf6 Rg8 18.Bxf5 exf5 19.Qe2 Qb6
             20.c3 Bc5 21.b4 Bxd4 22.cxd4, and White's pawn on d4 has become
             two pawns on d4 and c3.
  Idea:      The pawn on e5 was never attacked, and the pieces guarding the
             square around it stood on d3, d4 and f6, which is where they were
             wanted anyway.
  Source:    Nimzowitsch v Menchik, Carlsbad 1929, 1-0
```

### Example 8 · the square was the whole profit `[C3 L20]`

```text
  Position:  The same game, before 25.Rxd5+ (FEN
             r5r1/pp1k1p1p/4bBp1/2RpPp1P/1q1P4/5Q2/P4PP1/4R1K1 w - - 0 25).
             After 30.Rc7 the position is: White: Kg1, Qa3, Rc7, Bf6, pawns a2,
             d4, e5, f2, g2. Black: Ke8, Qe6, Ra8, Rg8, pawns a7, b7, f7, h5,
             h7. Black resigned here.
  Line:      25.Rxd5+ Ke8 26.Rc1 Bxd5 27.Qxd5 Qb6 28.Qf3 gxh5 29.Qa3 Qe6
             30.Rc7, and the rook on the seventh rank and the bishop on f6 are
             the two pieces the position was built around.
  Idea:      White gave a pawn on move 4 and finished with a rook on the
             seventh and a bishop on f6, which is what the guards on the
             central square had bought.
  Source:    Nimzowitsch v Menchik, Carlsbad 1929, 1-0
```


## Where each part comes from

- `[C1 L19]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the module's parts 3-5: the three-part exchange series. Sent 2026-12-07. Also: "Chess Mastery Manual: 400 to 3000 Elo", sent 2026-12-07.
- `[C3 L3]` A game that ends on a pawn guarded by the king, and a constructed position where the guard is a queen standing on a bishop's diagonal.
- `[C3 L7]` One game in which both players give a rook for a minor piece, the points come back level, and only one of the two sacrifices was sound.
- `[C3 L20]` A game in which White spends a pawn to put guards on one central square and then plays the whole game from the squares those guards occupy.

