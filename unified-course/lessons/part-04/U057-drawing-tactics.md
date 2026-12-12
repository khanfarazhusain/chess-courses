# U057 · Saving lost games: stalemate tricks and perpetual check

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U012](../part-01/U012-stalemate-rule.md) Stalemate and how not to throw away a win, [U018](../part-02/U018-opposition-basic.md) The opposition: direct, distant, diagonal, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](U026-what-tactic.md) What a tactic is, and why tactics decide games, [U028](U028-fork.md) The fork: knight forks, check forks and triple forks, [U030](U030-pin.md) The pin: absolute and relative, [U037](U037-discovered-check.md) Discovered check and double check, [U038](U038-windmill.md) The windmill

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *passed pawn* → [U168](../part-09/U168-passed-pawns.md); *luft* → [U197](../part-10/U197-luft.md); *fortress* → [U222](../part-12/U222-fortress.md).

**Merges 7 source lessons:** C1 L86 *Saving A Lost Game: Stalemate Traps And Perpetual Check*; C5 L27 *The Seesaw Of Checks*; C5 L101 *Perpetual Check*; C5 L102 *The Drawing Combination*; C5 L165 *Stalemate*; C5 L166 *Stalemate As A Tool*; C8 L114 *Watch The Stalemate Square*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Saving a lost game

1. A lost position is not a lost game: stalemate, perpetual check and the fortress are real resources, and finding one is a skill like any other [L63, L11]; a combination can save a lost game, the aim being the draw, not the win. The draw is a result: half a point is better than none, so take it when it is there and do not look for a win that is not on the board. When you are losing, list the resources in this order: perpetual check, stalemate trick, fortress, then counterplay with a passer [L58, P9]; list the checks first, and look for them before resigning, especially a piece down. `[C1 L86, C5 L102, C5 L101]`

## Perpetual check

2. Endless checks are a draw: if he cannot stop them, the game is drawn whatever the material (threefold repetition ends it [L19, L56]); his extra pieces cannot block a check on the king, and some players call it unfair, but it is part of the rules and you use it. It is a repeating check he cannot escape, usually by a queen or knight near his king; the squares are few, and a queen and a bishop can cover the whole escape area. The setup: his king exposed with no shelter (an open king, even your own weak king, gives the drawing chances), your checking piece safe, and two squares to alternate between; you need no material at all [Q28, L29]. The first move is often a sacrifice, then the checks begin; each must be safe (if he can take the checker with check, the line ends) and they must repeat, the same squares coming back; the defender must not take, because a capture that ends the checks loses. `[C1 L86, C5 L101, C5 L102]`
3. Procedure: set the perpetual up before you need it, keeping the checking piece where it cannot be taken and two checking squares available [Q28]; find the checks that hit the king from a safe square, chosen where his pieces cannot reach, and check that he cannot interpose or take (count his captures before each check); note the squares the king must use; repeat the checks until he accepts the draw (when they repeat, offer it); if a capture breaks the chain, find another check; if a check wins (material), take the win. Count the squares you can cover round his king; when his king has no defender or is open, the queen is enough; when the checks stop, look at the material. `[C1 L86, C5 L101, C5 L102]`
4. The seesaw (windmill) is the winning cousin: a run of checks coming back to the same file wins material; the discovered check is its engine (one piece moves, another checks), and the defender cannot answer two lines at once, which is why the same two moves repeat. Every check must come with a capture or threat (a check that gains nothing only repeats), so count the material as it turns (take, check, take the next piece), and end it with mate or a safe position, never running out of checks with your own king open. Use it when a discovered check is available (find the capture that keeps it), count what each repeated check wins, check the discovered line stays open when the king steps back, and finish with the mate once the material is enough. `[C5 L27]`

## Stalemate

5. Stalemate is a draw: he (or you) has no legal move and is not in check; it needs no check, and a check is not stalemate, only a check. The stalemate trap ("draw by drowning"): give a piece so his king takes it and is left with no legal move; Rd3+ Kxd3 is the textbook version, a rook for half a point [L11]; giving the big piece, rook or queen, is a good trade. It requires the last movable piece: no legal move at all, so the trap works when his other pieces and pawns are frozen or gone [L56]. For yourself, the art is running out of moves: lose every piece that can move, your pawns being the problem (one pawn move and the draw is gone), the queen usually going last because she has the moves; the sacrifice must be on a square where he must take it, and your king must have no square and not be in check after your move. It happens in endings, where few pieces are left and your king can be trapped; it is your best chance when a piece down and lost, and it is common in compositions, so the pattern is worth knowing. `[C5 L165, C1 L86, C5 L166]`
6. Procedure: count your legal moves first and see how many you still have; give a piece to remove one move (giving it where he must take), then the last piece that can move, counting your moves after each sacrifice; leave your king with no square; confirm you are not in check. Look for the sacrifice that removes his last free piece: his king must be forced to take, and the piece you give must be the only thing he can capture [L11]. Use it when lost (three pawns down) and only one piece (perhaps the queen) can move, when your king has no square or is boxed in, when his king must take your piece, when his extra piece cannot guard everything, and when the game is nearly over. `[C5 L165, C5 L166, C1 L86]`
7. The same idea saves the winner from blunders: before promoting check stalemate, before taking the last piece check he still has a move [L59, L11]; if you are winning, make luft and keep one piece able to move, the two things that make these draws impossible [L62, L56]. `[C1 L86]`
8. Worked example (course 8, lecture 114): f6 looked winning but had to be calculated against the strongest reply, the stalemate trick: Kg8 drew, since f7+, Kf8 and the king on g7 with no legal move was stalemate. So the pawn had to go one square, not two: Kd7 was the move, limiting the replies and keeping the win; after f6, f7+ won, the king had to take, then the king took the pawn and the g7 pawn queened, an exact win. In an ending count the opponent's legal moves, not only your own. Procedure: calculate the natural pawn move and his best reply, count his legal moves in the final position, if zero look for the stalemate, find the king move that takes a square and keeps the win, push the pawn one square at a time, queen with the king out of the way. Tips: zero legal moves is a draw, not a win; a king move can force the win; push one square and check; in endings the exact move matters, not the plan; with a pawn close to queening count the defender's moves; when the defender has one piece look for stalemate; when the pawn check wins play it; when the natural move draws find another. Limit: a king move that limits replies can also take the opposition from you, and the pawn may be lost; the win here is exact, but outside a short ending the count is harder and a plan beats counting. `[C8 L114]`

## Limits

9. Perpetual check needs a king that cannot hide: with pawns around him and a defender free to interpose, the checks run out [L63]; and it is only a draw, so if a real win exists keep looking for it. A drawing combination that needs a blunder is not a draw: check his best capture before you start. A stalemate trap needs his pieces frozen: against a king with a free pawn it is a piece given away [L34]; stalemate needs every one of your moves gone, and one pawn that can move saves him from the draw and loses the game, so clear your pawns first or choose another plan. Without a capture on each turn the seesaw is a repetition draw; it needs material on the board to be worth playing. `[C1 L86, C5 L101, C5 L102, C5 L165, C5 L166, C5 L27]`

## Examples

### Example 1 · the drowning rook (schematic) `[C1 L86]`

```text
  Position:  his king on d2 with no other piece able to move; your rook can
             check on d3, where the king must capture it.
  Line:      Rd3+ Kxd3 - and the king has no legal move and is not in check:
             stalemate, half a point from a lost position.
  Idea:      The sacrifice removes his last free square, not his material
             (L11, L56).
  Source:    tactics module, drawing exercises, schematic
```

### Example 2 · perpetual check with the queen (schematic) `[C1 L86]`

```text
  Position:  his king on b1/a1 with your queen able to check from b3 and a3;
             nothing can block or capture her.
  Line:      Qb3+ Ka1, Qa3+ Kb1, Qb3+ - the same two squares for ever, and the
             game is drawn by repetition.
  Idea:      Two checking squares and a safe queen are a draw, whatever the
             material says (Q28, L63).
  Source:    tactics module, perpetual-check exercises, schematic
```

### Example 3 · The rook takes the knight `[C5 L27]`

```text
  Position:  White Kb1, Rh5, Rd1, Bf1, Nf4, pawns g3 a2 b2 c2 f2 g2. Black
             Kg8, Ra8, Rf8, Bc8, Ne5, pawns b7 c7 g7 h7 a6 d6. White to
             move.
             FEN r1b2rk1/1pp3pp/p2p4/4n2R/5N2/6P1/PPP2PP1/1K1R1B2
  Line:      1.Rxe5 dxe5 2.Bc4+ Kh8 3.Ng6+ hxg6 4.Rh1+ Bh3 5.Rxh3 mate.
  Idea:      Each check opens the next line, and the king has no square left
             at the end.
  Source:    "Lead in development pays off", level 7 file, puzzle 253.
```

### Example 4 · The eighth rank opens `[C5 L27]`

```text
  Position:  White Kg1, Qd3, Rg3, Re1, Nd4, Bc2, pawns c3 a2 b2 f2 g2 h2.
             Black Kf8, Qb6, Rc8, Rd8, Bb7, Bd6, pawns f7 a6 e6 f6 h6 b4.
             White to move.
             FEN 2rr1k2/1b3p2/pq1bpp1p/8/1p1N4/2PQ2R1/PPB2PPP/4R1K1
  Line:      1.Nxe6+ fxe6 2.Rg8+ Kxg8 3.Qg6+ Kf8 4.Qxf6+ Kg8 5.Qxe6+ Kg7
             6.Qg6+ Kf8 7.Qxh6+, and Bb3+ follows with a quick mate.
  Idea:      The checks keep coming and the material keeps growing.
  Source:    "Ripping up the defences", level 7 file, puzzle 278.
```

### Example 5 · The bishop goes to f5 `[C5 L101]`

```text
  Position:  White Kb6, Be4, Rf4. Black Kd7, pawns e3 e2. White to move.
             FEN 8/3k4/1K6/8/4BR2/4p3/4p3/8
  Line:      1.Bf5+ Kd6 2.Rd4+ Ke7 3.Re4+ Kd8 4.Bd7 e1=Q 5.Bb5 and the checks
             continue, so White draws.
  Idea:      The bishop and the rook check from a distance, and the black king
             cannot escape the two lines.
  Source:    "Endgame study - R. Reti", level 9 file, puzzle 39.
```

### Example 6 · The rook goes to f8 `[C5 L101]`

```text
  Position:  White Rd6, Qf6, Kf2, pawns c4 a3 e3 b2 e2. Black Re8, Kg8, Qg4,
             pawns g6 h6. Black to move.
             FEN 4r1k1/8/3R1Qpp/8/2P3q1/P3P3/1P2PK2/8
  Line:      1...Rf8 2.Rd8 Qh4+ and the queen is won.
  Idea:      The rook goes to f8 to pin the queen, and the check on h4 then
             takes her on the long diagonal.
  Source:    "Play by Chekhover", level 3 file, puzzle 179.
```

### Example 7 · The rook takes on f7 `[C5 L102]`

```text
  Position:  White Bh7, Nc3, Bg3, Qc2, Rc1, Rf1, Kg1, pawns e5 d4 a3 e3 b2 g2
             h2. Black Ra8, Bc8, Re8, Kf8, Bg7, Qa5, Ng4, pawns a7 b7 f7 c6
             h6 d5. White to move.
             FEN r1b1rk2/pp3pbB/2p4p/q2pP3/3P2n1/P1N1P1B1/1PQ3PP/2R2RK1
  Line:      1.Rxf7+ Kxf7 2.Qg6+ Kf8 3.Rf1+ and the mate or the win follows.
             If 2...Ke7 then 3.Qxg7+ wins.
  Idea:      The rook sacrifice pulls the king out, and the queen and the
             bishops then take every square round it.
  Source:    "Destroying the kings cover", level 3 file, puzzle 162.
```

### Example 8 · The rook takes on e7 `[C5 L102]`

```text
  Position:  White Rc7, Nd4, Bg3, Re1, Kh1, pawns a4 b4 g2 h2. Black Rd8, Kf8,
             Bd7, Ne7, Rh6, pawns b7 f7 a6 d5 f5. White to move.
             FEN 3r1k2/1pRbnp2/p6r/3p1p2/PP1N4/6B1/6PP/4R2K
  Line:      1.Rxe7 Kxe7 2.Nxf5+ and the fork wins the rook on h6 or the bishop
             on d7.
  Idea:      The rook sacrifice pulls the king to e7, and the knight check then
             forks the king and the loose pieces.
  Source:    "Exploiting a pin", level 3 file, puzzle 172.
```

### Example 9 · White must stop the e pawn `[C5 L165]`

```text
  Position:  White Kc1, Bb8, pawn h6. Black Kh4, Bd4, pawn e5. White to move.
             FEN 1B6/8/7P/4p3/3b3k/8/8/2K5
  Line:      1.Ba7 Ba1 2.Kb1 Bc3 3.Kc2 Ba1 4.Bd4 Bxd4 5.Kd3 Bb2 6.Ke4, and the
             h pawn queens.
  Idea:      White keeps his king near the pawns, and the black bishop runs out
             of safe squares because it must watch the e pawn.
  Source:    "Economical end-game study by Heuacker", level 9 file, puzzle 80.
```

### Example 10 · The bishop goes to f5 `[C5 L165]`

```text
  Position:  White Kb6, Rf4, Be4. Black Kd7, pawns e3 e2. White to move.
             FEN 8/3k4/1K6/8/4BR2/4p3/4p3/8
  Line:      1.Bf5+ Kd6 2.Rd4+ Ke7 3.Re4+ Kd8 4.Bd7 e1=Q 5.Bb5, and the checks
             continue, so White draws.
  Idea:      White has no win, so he checks from a distance and takes the draw,
             because the pawns cannot queen in peace.
  Source:    "Endgame study - R. Reti", level 9 file, puzzle 39.
```

### Example 11 · The rook swings from a4 to h4 `[C5 L166]`

```text
  Position:  White Ke1, Re4, pawns c6 f6. Black Kd8, Rd5, pawns c7 f7. White to
             move.
             FEN 3k4/2p2p2/2P2P2/3r4/4R3/8/8/4K3
  Line:      1.Ra4 Ke8 2.Rh4 Re5+ 3.Kd2 Kd8 4.Ra4 Rd5+ 5.Ke3 Ke8 6.Rh4 Re5+
             7.Kd4 and the mate follows.
  Idea:      The pawns on c6 and f6 hold the black king, and the rook swings
             until the mate is ready.
  Source:    "Endgame study - T. R. Dawson", level 9 file, puzzle 38.
```

### Example 12 · The queen takes on h4 `[C5 L166]`

```text
  Position:  White Qf6, Bg3, Kh2, pawn g2. Black Qe4, Ne6, Kg4, pawn h4. White
             to move.
             FEN 8/8/4nQ2/8/4q1kp/6B1/6PK/8
  Line:      1.Qxh4+ Kf5 2.Qh7+ and the black queen on e4 is won.
  Idea:      The checks take the squares from the black queen, and her own king
             cannot guard her, so she is lost.
  Source:    "Even GMs blunder (...gxh4??)", level 3 file, puzzle 192.
```

### Example 13 · The queen and the bare king `[C8 L114]`

```text
  Position:  White: Ke4, Qb5, Ba5. Black: Kc8. White to move.
  Line:      1.Qb2 Kd7 2.Qe5 Kc6 3.Qd5#. The queen takes the squares one by
             one, and the bishop holds a5.
  Idea:      An ending with one black king, and every move is exact. The queen
             shortens the cage until the mate. Endings are won by the count.
  Source:    Resource file, puzzle 679, a study by W. A. Shinkman; first used in
             L59. FEN and line checked with python-chess; mate confirmed.
```

### Example 14 · The queen walks the king `[C8 L114]`

```text
  Position:  White: Kc1, Qh5, Bc4, Nc3, pawns a2, b2, c2, e4, f3, g4. Black:
             Kf6, Qd8, Rf8, Nc6, pawns a7, b7, c7, d6, f4. White to move.
  Line:      1.Qh6+ Ke5 2.Qe6+ Kd4 3.Qd5+ Ke3 4.Qd3+ Kf2 5.Qf1+ Kg3 6.Ne2+
             Kh4 7.Qh1+ Kg5 8.Qh5+ Kf6 9.Qh6+ Ke5 10.Qe6#. The queen checks
             until the king has no square.
  Idea:      Every check takes a square, and the last one returns to e6. Counting
             the king's squares is the whole method.
  Source:    Resource file, puzzle 1839, a study called King tour; first used in
             L87. FEN and line checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C1 L86]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the tactics module, the "draw by drowning" lesson and the perpetual-check lesson. Sent 2026-12-07. Also: "Chess Mastery Manual: 400 to 3000 Elo", sent 2026-12-07.
- `[C5 L27]` Lecture on Smyslov against Gerasimov (Moscow, 1935), 12/9/2026. The game is not in the puzzle files; both examples are level 7 puzzles with a run of checks.
- `[C5 L101]` Lecture on perpetual check, 12/9/2026. The examples are level 9 and level 3 puzzles; the lecture's position is not in the files.
- `[C5 L102]` Lecture on a drawing combination, 12/9/2026. The examples are level 3 puzzles; the lecture's game is not in the files.
- `[C5 L165]` Lecture on stalemate, 12/9/2026. The examples are level 9 puzzles; the lecture's game is not in the files.
- `[C5 L166]` Second lecture on stalemate, 12/9/2026. The examples are level 9 and level 3 puzzles; the lecture's games are not in the files.
- `[C8 L114]` Transcript: the lecture on the king and pawn ending and the stalemate square on g7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 679, first used in L59. Example 2 repeats puzzle 1839, first used in L87. Both are studies, because the resource file has no pawn ending.

