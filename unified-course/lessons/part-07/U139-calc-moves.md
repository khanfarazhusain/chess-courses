# U139 · Drill bank C: positions opened by a quiet piece move

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U011](../part-01/U011-castling.md) Castling, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U040](../part-04/U040-deflection.md) Deflection: force the defender off its duty, [U043](../part-04/U043-interference.md) Interference: put a piece in the way, [U044](../part-04/U044-clearance.md) Clearance and square vacation, [U048](../part-04/U048-trapped-piece.md) Trapping a piece, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U112](../part-06/U112-opening-traps.md) Opening traps, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U124](U124-spices.md) The spices of a forcing move: what a forcing move must also gain, [U125](U125-last-move.md) The weakness of the last move, [U126](U126-common-squares.md) Common squares: the squares your pieces share, [U128](U128-lock-king.md) Lock the king: cages and locking moves

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *open file* → [U148](../part-08/U148-rook-files.md); *semi-open file* → [U148](../part-08/U148-rook-files.md); *key square* → [U209](../part-12/U209-key-squares.md).

**Merges 37 source lessons:** C8 L309 *The Queen Move To B8*; C8 L311 *The Knight Move To D5*; C8 L315 *The Rook Move To H6*; C8 L320 *The Rook Move To H8*; C8 L358 *The Queen Move To F2*; C8 L360 *The Queen Move To E2*; C8 L361 *The Pawn Move To B6*; C8 L364 *The Pawn Move To G5*; C8 L372 *The Castle On The Queenside*; C8 L374 *The Knight Move To C3*; C8 L393 *The Rook Move To D1*; C8 L399 *The Pawn Move To F5*; C8 L401 *The Rook Move To E8*; C8 L403 *The Rook Move To C7*; C8 L419 *The Bishop Move To H6*; C8 L424 *The Pawn Move To D6*; C8 L427 *The Queen Move To F6*; C8 L429 *The Bishop Move To E7*; C8 L433 *The Bishop Move To E4*; C8 L438 *The Queen Move To A8*; C8 L440 *The Knight Move To F4*; C8 L442 *The Rook Move To D8*; C8 L443 *The Queen Move To D2*; C8 L445 *The Queen Move To G7*; C8 L446 *The Knight Move To G5*; C8 L447 *The Rook Move To D8*; C8 L448 *The Queen Move To F6*; C8 L449 *The Bishop Move To E1*; C8 L450 *The Queen Move To E8*; C8 L451 *The Bishop Move To D5*; C8 L453 *The Knight Move To F5*; C8 L455 *The Bishop Move To G8*; C8 L459 *The Rook Move To E8*; C8 L461 *The Pawn Move To E6*; C8 L462 *The Rook Move To D7*; C8 L467 *The Queen Move To F6*; C8 L470 *The Rook Move To A8*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Lectures, one statement each

1. Lecture 309: Qb8+ forces Kxb8 or Kd8. Kxb8 loses to c7#. Kd8 loses to Qxd6+ (more material). A major threat can be stronger than a check. The king is in a cage; the opponent resigned. Judge the final position, not just the material. Procedure: List checks; note Qb8+ is a major threat. Play Qb8+; follow Kxb8 c7# or Kd8 Qxd6+. Prefer the threat that mates fastest. Verify every reply loses. Check the killer square (c7). Tips: Qb8+ works because it threatens c7#. Use it: The opponent's king is in a cage. A queen can threaten mate in one. A pawn on c6 supports c7#. The opponent has no good reply. Limit: A major threat only works if the king has no escape. If the king can find air, the threat loses force and a check or capture is better. The second example shows a mate-in-one threat that looked strong but the opponent had air. `[C8 L309]`
2. Lecture 311: Nd5 is a major threat: exd5 Bxf6 threatens Bxe7 and Qh7 mate. The queen is a vulnerable piece; attacking it is a major threat. A check that wins material in all variations is very strong. The opponent's king is in a cage. A knight can attack the queen and threaten mate. Procedure: List checks; note none is convincing. Look for a major threat (Nd5). Play Nd5; follow exd5 Bxf6 (threatens Bxe7 and Qh7#). Prefer the threat that exploits the vulnerable queen. Tips: Nd5 works because it threatens Bxf6. exd5 loses to Bxf6 (Bxe7 or Qh7#). Limit: A major threat only works if the vulnerable piece is really exposed. If the opponent can cover it or move the king, the threat loses force. The second example shows a threat that looked strong but the opponent covered the piece. `[C8 L311]`
3. Lecture 315: Rh6+ gxh6 Qxh6+ Kf5 Qg5+ (or Rh5+ Kg4 Rg5+ Qxg5 Qxg5#) wins. Rh6+ clears the h-file (clearance spice). A check that clears a line is very strong. The king is in a cage; the checks are forced. Qg5+ is the final blow. Clearance can turn a slow win into a swift one. Procedure: List checks; note Rh6+ clears the h-file. Play Rh6+ gxh6 Qxh6+ Kf5 Qg5+. Follow the alternate: Rh5+ Kg4 Rg5+ Qxg5 Qxg5#. Prefer the check that clears the line. Verify the mate. Tips: Rh6+ works because it clears the h-file. Qxh6+ drives the king to f5. Qg5+ mates. Use it: A check can clear a line (h-file). A queen is ready on the line. Limit: A clearance only works if the cleared line really reaches the king. If the opponent can block or move the king, the check only spends time. The second example shows a clearance that looked winning but the opponent escaped. `[C8 L315]`
4. Lecture 320: Rh8+ Kxh8 Qd8+ Kh7 Qxh4+ mates. Rh8+ vacates the h8 square (square vacation spice). A check that vacates a square is very strong. Qd8+ uses the vacated square. Our own pieces can get in the way of key squares. Procedure: List checks; note Rh8+ vacates h8. Play Rh8+ Kxh8 Qd8+ Kh7 Qxh4+. Judge the final position: mate. Prefer the check that vacates the square. Check every reply is forced. Tips: Rh8+ works because it vacates h8. Use it: A check can vacate a key square. A queen is ready for the vacated square. Limit: A square vacation only works if the vacated square is really usable. If the opponent can block or move the king, the check only spends time. The second example shows a vacation that looked winning but the opponent escaped. `[C8 L320]`
5. Lecture 358: Qf2 f6 (f5 Qh4 Kf7 Rxf5+ exf5 Re7+ Kg6 Qg5++) Re3 wins. Qf2 uses a semi-open file. Re3 is the follow up. A queen move can be stronger than a check. The king is in a cage; the threat is forced. The opponent resigned. Procedure: List checks; none are convincing. List captures; none are convincing. List major threats; note Qf2 uses a semi-open file. Play Qf2. Verify the gain. Tips: Qf2 works because it uses a semi-open file. The king has no escape. Use it: A rook is ready for the final square. Limit: A queen move only works if the threat is real. If the opponent can block or move the king, the move only spends time. The second example shows a queen move that looked winning but the opponent escaped. `[C8 L358]`
6. Lecture 360: Qe2 Nf6 Nc6+ wins the queen. Qe2 is a quiet move (not a check). Nc6+ is the follow up. A quiet move can be stronger than a check. Procedure: List major threats; note Qe2 sets up Nc6+. Play Qe2. Tips: Qe2 works because it sets up Nc6+. Nf6 is forced; Nc6+ wins the queen. Use it: A knight is ready for the final square. Limit: A quiet move only works if the threat is real. If the opponent can block or move the king, the move only spends time. The second example shows a quiet move that looked winning but the opponent escaped. `[C8 L360]`
7. Lecture 361: b6 axb6 c6 bxc6 a6 creates a pass pawn. b6 is a pawn move that creates a pass pawn. a6 is the final blow. A pawn move can be stronger than a check. The king is too slow to catch the pawn. Procedure: List major threats; note b6 creates a pass pawn. Play b6. Follow axb6 c6 bxc6 a6. Tips: b6 works because it creates a pass pawn. A pawn can create a pass pawn. Use it: The opponent's king is too slow. A pass pawn is ready. Limit: A pawn move only works if the threat is real. If the opponent can block or move the king, the move only spends time. The second example shows a pawn move that looked winning but the opponent escaped. `[C8 L361]`
8. Lecture 364: g5 Be3 g4 wins a piece (black to play). g5 is a pawn move that attacks the bishop. g4 is the follow up. Procedure: List major threats; note g5 attacks the bishop. Tips: g5 works because it attacks the bishop. Be3 is forced; g4 wins a piece. A pawn can attack a piece. Use it: A bishop is ready for the final square. `[C8 L364]`
9. Lecture 372: Qxd8+ Kxd8 O-O-O+ wins material. Qxd8+ is a check that creates a weakness. O-O-O+ is the follow up (castling). A check that creates a weakness is very strong. Procedure: List checks; note Qxd8+ creates a weakness. Play Qxd8+ Kxd8 O-O-O+. Prefer the check that creates the weakness. Tips: Qxd8+ works because it creates a weakness. Castling can be aggressive. Use it: A check can create a weakness. Castling is ready for the final square. Limit: A check that creates a weakness only works if the weakness is exploitable. If the opponent can cover the square or give a check first, the check only spends time. The second example shows a check that looked like it created a weakness but the opponent escaped. `[C8 L372]`
10. Lecture 374: Nc3 saves the knight (black to play). Nc3 is a knight move that saves the knight. Rb1++ is the follow up. A knight move can be stronger than a check. Procedure: List major threats; note Nc3 saves the knight. Follow Rxe3 Rb1++. Tips: Nc3 works because it saves the knight. Rxe3 is forced; Rb1++ mates. A knight can save a piece. Limit: A knight move only works if the threat is real. If the opponent can block or move the king, the move only spends time. The second example shows a knight move that looked winning but the opponent escaped. `[C8 L374]`
11. Lecture 393: Rd1+ Kh2 Qh3+ Kxh3 Rh1+ mates (black to play). Rd1+ is a check that creates a weakness. Rh1+ is the final blow. Procedure: List checks; note Rd1+ creates a weakness. Tips: Rd1+ works because it creates a weakness. Kh2 is forced; Qh3+ Kxh3 Rh1+ mates. A rook can create a weakness. Use it: A check can create a weakness of the last move (d1). A queen is ready for the final square. `[C8 L393]`
12. Lecture 399: f5 traps the bishop (2.Rg3). f5 is a major threat (not a check). Rg3 is the follow up. Procedure: List major threats; note f5 traps the bishop. Play f5. Tips: f5 works because it traps the bishop. The bishop is trapped; Rg3 follows. A pawn can trap a piece. Use it: A major threat can be stronger than a check. Limit: A major threat only works if the opponent cannot defend. If the opponent can block or move the king, the threat only spends time. The second example shows a threat that looked winning but the opponent escaped. `[C8 L399]`
13. Lecture 401: Re8 Qxe8 Qxf6+ Kg8 Bh6 wins. Re8 is a major threat (not a check). Bh6 is the final blow. Procedure: List major threats; note Re8 attacks the queen. Play Re8. Follow Qxe8 Qxf6+ Kg8 Bh6. Tips: Re8 works because it attacks the queen. Qxe8 is forced; Qxf6+ Kg8 Bh6 wins. A rook can attack the queen. `[C8 L401]`
14. Lecture 403: Rc7 Qxc7 Qxe6+ Ke8 Qf7+ Kd7 Be6+ Kc6 Rc1+ Kb7 Rxc7+ Kxc7 Qxe7+ wins. Rc7 is a major threat (not a check). Qxe7+ is the final blow. Procedure: List major threats; note Rc7 attacks the queen. Play Rc7. Tips: Rc7 works because it attacks the queen. `[C8 L403]`
15. Lecture 419: Bh6 Nxe5 Bxg7+ Kg8 Bxe5+ Bg5 Rxg5++ mates. Bh6 is a major threat (mate in one). Rxg5++ is the final blow. Procedure: List major threats; note Bh6 threatens mate in one. Play Bh6. Tips: Bh6 works because it threatens mate in one. A bishop can be a major threat. `[C8 L419]`
16. Lecture 424: d6 Bxd6 Nf5 wins (white to play). d6 is a major threat, not a check. d6 creates a weakness of the last move (d6). Procedure: List major threats; note d6 creates a weakness. Follow Bxd6 Nf5. Tips: d6 works because it creates a weakness. Bxd6 is forced; Nf5 wins. The bishop has no escape. A pawn can create a weakness. Use it: The opponent's bishop is trapped. `[C8 L424]`
17. Lecture 427: Qf6 Qxf6 Re8++ mates (white to play). Qf6 is a major threat (mate in one). Re8++ is the final blow. Procedure: List major threats; note Qf6 threatens mate in one. Follow Qxf6 Re8++. Tips: Qf6 works because it threatens mate in one. Qxf6 is forced; Re8++ mates. A queen can be a major threat. `[C8 L427]`
18. Lecture 429: Be7 Qxh8 Bh4++ mates (black to play). Be7 is a major threat (mate in one). Bh4++ is the final blow. Procedure: List major threats; note Be7 threatens mate in one. Follow Qxh8 Bh4++. Tips: Be7 works because it threatens mate in one. Qxh8 is forced; Bh4++ mates. `[C8 L429]`
19. Lecture 433: Be4 Qxb3 cxb3 e3 b2 wins material (black to play). Be4 is a major threat (not a check). b2 is the final blow. Procedure: List major threats; note Be4 creates a weakness. Follow Qxb3 cxb3 e3 b2. Tips: Be4 works because it creates a weakness. Qxb3 is forced; cxb3 e3 b2 wins. The queen has no escape. A bishop can create a weakness. Use it: The opponent's queen is trapped. A pawn is ready for the final square. `[C8 L433]`
20. Lecture 438: Qa8+ Kh7 Rxg7+ Rxg7 Nf6 mates (white to play). Qa8+ is a check that creates a weakness. Nf6 is the final blow. Procedure: List checks; note Qa8+ creates a weakness. Tips: Qa8+ works because it creates a weakness. Kh7 is forced; Rxg7+ Rxg7 Nf6 mates. A queen can create a weakness. Use it: A check can create a weakness of the last move (a8). `[C8 L438]`
21. Lecture 440: Nf4 Rxg6 Bg2+ Rxg2 fxg2+ Kg1 Ne2+ Kxg2 Nxd4 wins material (black to play). Nf4 is a major threat (not a check). Nxd4 is the final blow. Procedure: List major threats; note Nf4 creates a weakness. Tips: Nf4 works because it creates a weakness. A knight can create a weakness. `[C8 L440]`
22. Lecture 442: Rd8+ wins (1...Rxd8 Qxa1 or 1...Nxd8 Qf8+ Rg8 Qxg8 mate) (white to play). Rd8+ is a check that creates a weakness. Qxg8 is the final blow. Procedure: List checks; note Rd8+ creates a weakness. Judge the final position: winning. Tips: Rd8+ works because it creates a weakness. Rxd8 is forced; Qxa1 wins. Use it: A check can create a weakness of the last move (d8). `[C8 L442]`
23. Lecture 443: Qd2 Qxd2 Rxf1+ wins (3.Kg2 Rg1 mate) (black to play). Qd2 is a major threat (mate in one). Rxf1+ is the follow up. Procedure: List major threats; note Qd2 threatens mate in one. Tips: Qd2 works because it threatens mate in one. Qxd2 is forced; Rxf1+ wins. `[C8 L443]`
24. Lecture 445: Qg7+ Nxg7 Nh6++ mates (white to play). Qg7+ is a check that creates a weakness. Nh6++ is the final blow. Procedure: List checks; note Qg7+ creates a weakness. Tips: Qg7+ works because it creates a weakness. Nxg7 is forced; Nh6++ mates. Use it: A check can create a weakness of the last move (g7). `[C8 L445]`
25. Lecture 446: Ng5 Bxh2 Rxh7+ Qxh7 Nxf7++ mates (white to play). Ng5 is a major threat (mate in two). Nxf7++ is the final blow. Procedure: List major threats; note Ng5 threatens mate in two. Follow Bxh2 Rxh7+ Qxh7 Nxf7++. Tips: Ng5 works because it threatens mate in two. Bxh2 is forced; Rxh7+ Qxh7 Nxf7++ mates. A knight can be a major threat. `[C8 L446]`
26. Lecture 447: Rd8 Rxd8 Rxc7 wins a piece (white to play). Rd8 is a major threat (not a check). Rxc7 is the follow up. Procedure: List major threats; note Rd8 creates a weakness. Tips: Rxd8 is forced; Rxc7 wins a piece. `[C8 L447]`
27. Lecture 448: Qf6 Bg3 e4 wins a piece (black to play). Qf6 is a major threat (not a check). e4 is the follow up. Procedure: List major threats; note Qf6 creates a weakness. Tips: Qf6 works because it creates a weakness. Bg3 is forced; e4 wins a piece. `[C8 L448]`
28. Lecture 449: Be1 wins more material (black to play). Be1 is a major threat (not a check). Be1 is the follow up. Procedure: List major threats; note Be1 creates a weakness. Tips: Be1 works because it creates a weakness. `[C8 L449]`
29. Lecture 450: Qe8+ Rxe8 Bd5+ wins (a pawn queens) (white to play). Qe8+ is a check that creates a weakness. Bd5+ is the follow up. Procedure: List checks; note Qe8+ creates a weakness. Tips: Qe8+ works because it creates a weakness. Rxe8 is forced; Bd5+ wins (a pawn queens). Use it: A check can create a weakness of the last move (e8). `[C8 L450]`
30. Lecture 451: Bd5 wins the queen or mates (1...Rxf2 2.Qg8++) (white to play). Bd5 is a major threat (not a check). Bd5 is the follow up. Procedure: List major threats; note Bd5 creates a weakness. Tips: Bd5 works because it creates a weakness. `[C8 L451]`
31. Lecture 453: Nf5+ gxf5 Qg8+ wins (2...Kf6 3.Rh6 mate) (white to play). Nf5+ is a check that creates a weakness. Qg8+ is the follow up. Procedure: List checks; note Nf5+ creates a weakness. Tips: Nf5+ works because it creates a weakness. gxf5 is forced; Qg8+ wins. Use it: A check can create a weakness of the last move (f5). `[C8 L453]`
32. Lecture 455: Bg8 wins (threatening Qh7 mate and Rxd8) (white to play). Bg8 is a major threat (not a check). Bg8 is the follow up. Procedure: List major threats; note Bg8 creates a weakness. Tips: Bg8 works because it creates a weakness. `[C8 L455]`
33. Lecture 459: Re8+ Nf8 Nh6+ Qxh6 Rxf8+ Kxf8 Qd8 mates (white to play). Re8+ is a check that creates a weakness. Qd8 is the final blow. Procedure: List checks; note Re8+ creates a weakness. Tips: Re8+ works because it creates a weakness. `[C8 L459]`
34. Lecture 461: e6 Qxb2 exf7+ Kxf7 Qg6+ Kf8 Qxe8# mates (white to play). e6 is a major threat (not a check). Qxe8# is the final blow. Procedure: List major threats; note e6 creates a weakness. Tips: e6 works because it creates a weakness. `[C8 L461]`
35. Lecture 462: Rd7+ Kxf6 Qh4+ g5 Qh6+ Ke5 Qg7++ mates (white to play). Rd7+ is a check that creates a weakness. Qg7++ is the final blow. Procedure: List checks; note Rd7+ creates a weakness. Tips: Rd7+ works because it creates a weakness. Use it: A check can create a weakness of the last move (d7). `[C8 L462]`
36. Lecture 467: Qf6 wins (threatening Qf8 mate) (white to play). Qf6 is the follow up. `[C8 L467]`
37. Lecture 470: Ra8 Rxa8 2.Qxf7+ Kh8 3.Ne8 (threatening Qxg7#) wins (white to play). Ra8 is a major threat (not a check). Ra8 is the follow up. Procedure: List major threats; note Ra8 creates a weakness. Tips: Ra8 works because it creates a weakness. `[C8 L470]`

## Examples

### Example 1 · the queen moves to b8 `[C8 L309]`

```text
  Position:  White: Kg1, Qb3, Rs c1, c2, Bf3, Ne1, pawns a3, c6, e3, f2, g2,
             h2. Black: Kc7, Qe8, Rs d6, g8, Bs c8, f6, Ne7, pawns a7, e6, f5,
             f7, h6. White to move.
  Line:      1.Qb8+ Kxb8.
  Idea:      Qb8+ forced Kxb8 (c7#) or Kd8 (Qxd6+). The king was in a cage and
             the opponent resigned.
  Source:    Resource file, puzzle 1845, Kuporosov vs Yudasin, Kostromo 1985.
             FEN and line checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L309]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 2 · the knight moves to d5 `[C8 L311]`

```text
  Position:  White: Kg1, Qc2, Rs d1, f1, Bs b2, g2, Ns c3, g5, pawns a2, b3,
             c4, d2, e2, f2, g3, h2. Black: Kg8, Qe7, Rs c8, f8, Bs b4, d7, Ns
             c6, f6, pawns a7, b7, c5, d6, e6, f7, g7, h6. White to move.
  Line:      1.Nd5 exd5 2.Bxf6.
  Idea:      Nd5 was a major threat: exd5 lost to Bxf6, threatening Bxe7 and
             Qh7#. The queen was vulnerable and the king was in a cage.
  Source:    Resource file, puzzle 1977, Uhlmann vs Schwartz. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L311]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 3 · the rook moves to h6 `[C8 L315]`

```text
  Position:  White: Kg2, Qh4, Rs h1, h8, pawns e3, f2, f4. Black: Kg6, Qc5, Rs
             e6, f7, pawns c6, e4, g7. White to move.
  Line:      1.Rh6+ gxh6 2.Qxh6+ Kf5 3.Qg5+.
  Idea:      Rh6+ cleared the h-file. gxh6 Qxh6+ Kf5 Qg5+ was winning. The
             alternate Rh5+ Kg4 Rg5+ Qxg5 Qxg5# also mated.
  Source:    Resource file, puzzle 9005, Ahues vs Weissgerber. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L315]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 4 · the rook moves to h8 `[C8 L320]`

```text
  Position:  White: Kg2, Qd5, Rd8, Bc4, pawns a4, e3, f2, g3, h2. Black: Kh7,
             Qc1, Rg7, Nb3, pawns a5, b6, e4, f5, g6, h4. White to move.
  Line:      1.Rh8+ Kxh8 2.Qd8+ Kh7 3.Qxh4#.
  Idea:      Rh8+ vacated the h8 square. Kxh8 Qd8+ Kh7 Qxh4# mated. The
             vacated square was usable because the king was in a cage.
  Source:    Resource file, puzzle 9093, Finegold vs Knoppert. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L320]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 5 · the queen moves to f2 `[C8 L358]`

```text
  Position:  White: Kg1, Qd2, Rs e1, f1, Bh6, pawns a2, b4, d6, g2, h2. Black:
             Ke8, Qc3, Rs a3, g8, Bd7, pawns b6, c6, d5, e6, f7, h7. White to
             move.
  Line:      1.Qf2 f6 2.Re3.
  Idea:      Qf2 used a semi-open file. f6 Re3 won. f5 lost to Qh4 Kf7 Rxf5+
             exf5 Re7+ Kg6 Qg5++. The king was in a cage.
  Source:    Resource file, puzzle 14285, Nunn vs Wockenfuss. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L358]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 6 · the queen moves to e2 `[C8 L360]`

```text
  Position:  White: Ke1, Qd1, Rs a1, h1, Bs c1, f1, Ns b1, e5, pawns a2, b2,
             c2, d2, f2, g2, h2. Black: Ke8, Qd8, Rs a8, h8, Bs c8, f8, Ns b8,
             e4, pawns a7, b7, c7, d7, f7, g7, h7. White to move.
  Line:      1.Qe2 Nf6 2.Nc6+.
  Idea:      Qe2 set up Nc6+. Nf6 Nc6+ won the queen. The king was in a cage.
  Source:    Resource file, puzzle 35, Early mistake in Petroff. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L360]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 7 · the pawn moves to b6 `[C8 L361]`

```text
  Position:  White: Kg4, pawns a5, b5, c5. Black: Kg6, pawns a7, b7, c7. White
             to move.
  Line:      1.b6 axb6 2.c6 bxc6 3.a6.
  Idea:      b6 created a pass pawn. axb6 c6 bxc6 a6 created a pass pawn. The
             king was too slow.
  Source:    Resource file, puzzle 43, Simple pawn ending. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L361]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 8 · the pawn moves to g5 `[C8 L364]`

```text
  Position:  White: Kg1, Qc2, Rs c1, d1, Bs f4, h3, Ns c3, f3, pawns a2, b2,
             c4, d4, e2, f2, g3, h2. Black: Kg8, Qd8, Rs a8, f8, Bs b7, e7, Ns
             d7, f7, pawns a7, b6, c6, d5, e6, f5, g6, h7. Black to move.
  Line:      1...g5 2.Be3 g4.
  Idea:      g5 attacked the bishop. Be3 g4 won a piece. The king was in a
             cage.
  Source:    Resource file, puzzle 50, Simple combination (4). FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L364]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 9 · the castle on the queenside `[C8 L372]`

```text
  Position:  White: Ke1, Qd1, Rs a1, h1, Bg5, Nc3, pawns a2, b2, b7, f2, g2,
             h2. Black: Ke8, Qb5, Rs d8, h8, Bb4, Ng8, pawns a7, c7, e4, f6,
             g7, h7. White to move.
  Line:      1.Qxd8+ Kxd8 2.O-O-O+.
  Idea:      Qxd8+ created a weakness. Kxd8 O-O-O+ won material. The king was
             in a cage.
  Source:    Resource file, puzzle 108, Pulling pieces to bad squares. FEN and
             line checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L372]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 10 · the knight moves to c3 `[C8 L374]`

```text
  Position:  White: Ka1, Rs d2, e1, Ne5, pawns a2, f4, g4, h3. Black: Kc7, Rs
             b6, e3, Ne2, pawns a7, b7, c4, d5, g7, h5. Black to move.
  Line:      1...Nc3.
  Idea:      Nc3 saved the knight. Rxe3 Rb1++ mated. The king was in a cage.
  Source:    Resource file, puzzle 115, Simple combination (2). FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L374]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 11 · the rook moves to d1 `[C8 L393]`

```text
  Position:  White: Kg1, Qe7, Re6, pawns a2, f2, g2. Black: Kg8, Qc3, Rs d5,
             f4, pawns a7, b6, c6, g5, h4. Black to move.
  Line:      1...Rd1+ 2.Kh2 Qh3+ 3.Kxh3 Rh1+.
  Idea:      Rd1+ created a weakness (d1). Kh2 Qh3+ Kxh3 Rh1+ mated. The king
             was in a cage.
  Source:    Resource file, puzzle 197, Clever mating finish. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L393]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 12 · the pawn moves to f5 `[C8 L399]`

```text
  Position:  White: Kf2, Rs a1, g1, Bd3, Nc3, pawns a3, b2, c4, e4, f4, h2.
             Black: Kg8, Rs a8, f8, Bh3, Nb8, pawns a5, b7, c7, d6, f7, g7,
             h7. White to move.
  Line:      1.f5.
  Idea:      f5 trapped the bishop. 2.Rg3 followed. The king was in a cage.
  Source:    Resource file, puzzle 222, Simple combination (8). FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L399]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 13 · the rook moves to e8 `[C8 L401]`

```text
  Position:  White: Kg1, Qd4, Rs e1, f1, Bg5, pawns c2, g2, h2. Black: Kg7,
             Qd8, Ra8, Bc8, Nf6, pawns a5, b7, c4, d6, f5, h7. White to move.
  Line:      1.Re8 Qxe8 2.Qxf6+ Kg8 3.Bh6.
  Idea:      Re8 attacked the queen. Qxe8 Qxf6+ Kg8 Bh6 won. The king was in a
             cage.
  Source:    Resource file, puzzle 224, Nimzovitch combination. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L401]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 14 · the rook moves to c7 `[C8 L403]`

```text
  Position:  White: Kg1, Qh3, Rs c1, e1, Bs b3, e3, pawns a2, b2, e4, f2, g2,
             h2. Black: Kf7, Qd7, Rs d8, h8, Be7, Nf6, pawns a6, b4, d6, e6,
             g7, h7. White to move.
  Line:      1.Rc7 Qxc7 2.Qxe6+ Ke8 3.Qf7+ Kd7 4.Be6+ Kc6 5.Rc1+ Kb7 6.Rxc7+
             Kxc7 7.Qxe7+.
  Idea:      Rc7 attacked the queen. Qxc7 Qxe6+ Ke8 Qf7+ Kd7 Be6+ Kc6 Rc1+ Kb7
             Rxc7+ Kxc7 Qxe7+ won. The king was in a cage.
  Source:    Resource file, puzzle 236, Homing in on e6. FEN and line checked
             with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L403]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 15 · the bishop moves to h6 `[C8 L419]`

```text
  Position:  White: Kg1, Qe5, Rs d1, g3, Bg5, Ns c3, d4, pawns a2, b2, c2, f2,
             g2, h2. Black: Kh8, Qb7, Rs a8, f8, Bs c8, e7, Nd7, pawns a6, b6,
             e6, f7, g7, h7. White to move.
  Line:      1.Bh6 Nxe5 2.Bxg7+ Kg8 3.Bxe5+ Bg5 4.Rxg5++.
  Idea:      Bh6 threatened mate in one. Nxe5 Bxg7+ Kg8 Bxe5+ Bg5 Rxg5++
             mated. The king was in a cage.
  Source:    Resource file, puzzle 294, One-move finish (7). FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L419]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 16 · the pawn moves to d6 `[C8 L424]`

```text
  Position:  White: Ke1, Qa4, Rs d1, h1, Bf1, Ns e3, f3, pawns b2, c3, d5, e4,
             f2, g2, h2. Black: Kg8, Qc7, Rs a8, f8, Bs c8, e7, Nb8, pawns a6,
             c5, d7, e5, f7, g7, h6. White to move.
  Line:      1.d6 Bxd6 2.Nf5.
  Idea:      d6 created a weakness (d6). Bxd6 Nf5 won. The bishop was trapped.
  Source:    Resource file, puzzle 308, Alekhine v Steiner. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L424]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 17 · the queen moves to f6 `[C8 L427]`

```text
  Position:  White: Kg1, Qf3, Rs e1, f1, Bh6, Nc3, pawns a2, b2, c2, f2, g2,
             h2. Black: Kg8, Qd8, Rs a8, h5, Bc8, Nc5, pawns a6, c6, c7, d6,
             f7, g6, h7. White to move.
  Line:      1.Qf6 Qxf6 2.Re8++.
  Idea:      Qf6 threatened mate in one. Qxf6 Re8++ mated. The king was in a
             cage.
  Source:    Resource file, puzzle 316, Honfi v Sebestyen. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L427]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 18 · the bishop moves to e7 `[C8 L429]`

```text
  Position:  White: Ke1, Qa8, Rs a1, h1, Bc1, Nb1, pawns a2, b2, d4, e4, f3,
             h2. Black: Kd7, Qd3, Rh8, Bf8, pawns a7, c7, d6, e5, g7, h7.
             Black to move.
  Line:      1...Be7 2.Qxh8 Bh4++.
  Idea:      Be7 threatened mate in one. Qxh8 Bh4++ mated. The king was in a
             cage.
  Source:    Resource file, puzzle 320, Rodzinsky v Alekhine. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L429]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 19 · the bishop moves to e4 `[C8 L433]`

```text
  Position:  White: Kd1, Qc2, Rh1, Bs f1, g3, pawns c3, d4, e2, f2, g2, h2.
             Black: Ke8, Qb3, Rh8, Bb7, Nb6, pawns c4, e6, f7, g5, h6. Black
             to move.
  Line:      1...Be4 2.Qxb3 cxb3 3.e3 b2.
  Idea:      Be4 created a weakness (e4). Qxb3 cxb3 e3 b2 won. The queen was
             trapped.
  Source:    Resource file, puzzle 337, Freiman. FEN and line checked with
             python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L433]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 20 · the queen moves to a8 `[C8 L438]`

```text
  Position:  White: Kb2, Qa5, Rg2, Ns f4, h5, pawns d4, e3. Black: Kh8, Qf1,
             Rs c7, f7, pawns b3, c6, e4, g7, h6. White to move.
  Line:      1.Qa8+ Kh7 2.Rxg7+ Rxg7 3.Nf6.
  Idea:      Qa8+ created a weakness (a8). Kh7 Rxg7+ Rxg7 Nf6 mated. The king
             was in a cage.
  Source:    Resource file, puzzle 369, Strategist wins tactically. FEN and
             line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L438]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 21 · the knight moves to f4 `[C8 L440]`

```text
  Position:  White: Kh1, Qd4, Rg1, Bd2, Nb6, pawns a2, b2, c5, f2, h2. Black:
             Kh8, Qg6, Rf8, Bh3, Ng2, pawns a6, b7, c6, d5, f3, g7, h7. Black
             to move.
  Line:      1...Nf4 2.Rxg6 Bg2+ 3.Rxg2 fxg2+ 4.Kg1 Ne2+ 5.Kxg2 Nxd4.
  Idea:      Nf4 created a weakness (f4). Rxg6 Bg2+ Rxg2 fxg2+ Kg1 Ne2+ Kxg2
             Nxd4 won. The king was in a cage.
  Source:    Resource file, puzzle 377, Vygodchicov v Alekhine. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L440]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 22 · the rook moves to d8 `[C8 L442]`

```text
  Position:  White: Kg2, Qf6, Rs d5, h4, Nh6, pawns e4, f2, g3. Black: Kh8,
             Qa1, Rs a8, g7, Nc6, pawns b7, h7. White to move.
  Line:      1.Rd8+.
  Idea:      Rd8+ created a weakness (d8). 1...Rxd8 Qxa1 or 1...Nxd8 Qf8+ Rg8
             Qxg8 mate. The king was in a cage.
  Source:    Resource file, puzzle 381, Deflection and Interference. FEN and
             line checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L442]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 23 · the queen moves to d2 `[C8 L443]`

```text
  Position:  White: Kh1, Qd1, Rf1, Be4, pawns a4, c4, g3, h2. Black: Kg7, Qg5,
             Rf2, Bd4, pawns a6, c5, f7, g4, h5. Black to move.
  Line:      1...Qd2 2.Qxd2 Rxf1+.
  Idea:      Qd2 threatened mate in one. Qxd2 Rxf1+ won. The king was in a
             cage.
  Source:    Resource file, puzzle 384, Active pieces infiltrate. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L443]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 24 · the queen moves to g7 `[C8 L445]`

```text
  Position:  White: Ke1, Qh6, Rs a1, h1, Ns a5, f5, pawns b4, c3, d5, e4, f2,
             g3, h5. Black: Kg8, Qd7, Rs a7, f8, Ns e8, h8, pawns b5, c5, d6,
             e5, f7, g6, h7. White to move.
  Line:      1.Qg7+ Nxg7 2.Nh6++.
  Idea:      Qg7+ created a weakness (g7). Nxg7 Nh6++ mated. The king was in a
             cage.
  Source:    Resource file, puzzle 406, Taher v Abdel Samee. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L445]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 25 · the knight moves to g5 `[C8 L446]`

```text
  Position:  White: Kh1, Qh2, Rs f1, h3, Bb2, Ne4, pawns b5, d3. Black: Kh8,
             Qg6, Rs f7, g8, Bg3, pawns b6, c5, f4, g7, h7. White to move.
  Line:      1.Ng5 Bxh2 2.Rxh7+ Qxh7 3.Nxf7++.
  Idea:      Ng5 threatened mate in two. Bxh2 Rxh7+ Qxh7 Nxf7++ mated. The
             king was in a cage.
  Source:    Resource file, puzzle 408, White played Nxg3 and only drew. FEN
             and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L446]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 26 · the rook moves to d8 `[C8 L447]`

```text
  Position:  White: Kg1, Qe2, Rs a7, d1, Bs c1, c4, Nf3, pawns e7, f2, g2, h3.
             Black: Kg8, Qc8, Rs b6, e8, Bs f6, h5, Nc7, pawns c5, f7, g7, h7.
             White to move.
  Line:      1.Rd8 Rxd8 2.Rxc7.
  Idea:      Rd8 created a weakness (d8). Rxd8 Rxc7 won a piece. The king was
             in a cage.
  Source:    Resource file, puzzle 413, Chandler v Olafsson. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L447]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 27 · the queen moves to f6 `[C8 L448]`

```text
  Position:  White: Ke1, Qd2, Rs a1, h1, Bs d3, f4, Ng1, pawns a2, c4, d5, e3,
             f3, g2, h2. Black: Ke8, Qf5, Rs a8, h8, Bs c8, f8, Nb8, pawns a7,
             b7, c5, d7, e5, f7, g7, h7. Black to move.
  Line:      1...Qf6 2.Bg3 e4.
  Idea:      Qf6 created a weakness (f6). Bg3 e4 won a piece. The king was in
             a cage.
  Source:    Resource file, puzzle 414, Hodgson v Chandler. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L448]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 28 · the bishop moves to e1 `[C8 L449]`

```text
  Position:  White: Kg2, Rs b1, h4, Bh6, Nh3, pawns a2, f3, g4, h5. Black:
             Ke7, Rg8, Bs a6, c3, Nd3, pawns a7, b6, c5, d4, e6, f6, h7. Black
             to move.
  Line:      1...Be1.
  Idea:      Be1 created a weakness (e1). Be1 won more material. The king was
             in a cage.
  Source:    Resource file, puzzle 415, Holzl v Speelman. FEN and line checked
             with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L449]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 29 · the queen moves to e8 `[C8 L450]`

```text
  Position:  White: Kh1, Qg6, Rg1, Be4, pawns a2, b2, c3, f3, f5, g7, h4.
             Black: Kg8, Qc8, Rd8, Nh7, pawns a6, b5, c4, f4, f6. White to
             move.
  Line:      1.Qe8+ Rxe8 2.Bd5+.
  Idea:      Qe8+ created a weakness (e8). Rxe8 Bd5+ won (a pawn queens). The
             king was in a cage.
  Source:    Resource file, puzzle 429, Fischer v Benko. FEN and line checked
             with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L450]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 30 · the bishop moves to d5 `[C8 L451]`

```text
  Position:  White: Kh1, Qg5, Rs f1, f2, Bf7, pawns a2, b2, g2, h2. Black:
             Kh8, Qe4, Rs d6, f8, Bb7, pawns a7, b4, e7, h7. White to move.
  Line:      1.Bd5.
  Idea:      Bd5 created a weakness (d5). Bd5 won the queen or mated. The king
             was in a cage.
  Source:    Resource file, puzzle 434, Euwe v Thomas. FEN and line checked
             with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L451]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 31 · the knight moves to f5 `[C8 L453]`

```text
  Position:  White: Kh2, Qc8, Rh8, Ng3, pawns f4, g2, h3. Black: Kg7, Qe7,
             Rb6, Nd7, pawns f7, g6, h5. White to move.
  Line:      1.Nf5+ gxf5 2.Qg8+.
  Idea:      Nf5+ created a weakness (f5). gxf5 Qg8+ won. The king was in a
             cage.
  Source:    Resource file, puzzle 444, Morozevich v Grischuk. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L453]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 32 · the bishop moves to g8 `[C8 L455]`

```text
  Position:  White: Kg2, Qf5, Rs d1, d2, Bd5, pawns a2, b2, c3, e4, f2, g3,
             h5. Black: Kh8, Qf8, Rs b6, d8, Bg7, pawns a7, b5, c5, e5, f6,
             g5, h6. White to move.
  Line:      1.Bg8.
  Idea:      Bg8 created a weakness (g8). Bg8 won (threatening Qh7 mate and
             Rxd8). The king was in a cage.
  Source:    Resource file, puzzle 449, Trifunovic v Aaron. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L455]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 33 · the rook moves to e8 `[C8 L459]`

```text
  Position:  White: Kg1, Qg5, Re1, Nf5, pawns a2, f2, g2, h2. Black: Kg8, Qf6,
             Rb7, Ng6, pawns a7, b6, c4, f7, g7, h7. White to move.
  Line:      1.Re8+ Nf8 2.Nh6+ Qxh6 3.Rxf8+ Kxf8 4.Qd8.
  Idea:      Re8+ created a weakness (e8). Nf8 Nh6+ Qxh6 Rxf8+ Kxf8 Qd8 mated.
             The king was in a cage.
  Source:    Resource file, puzzle 484, Alekhine (blindfolded) v Frieman. FEN
             and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L459]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 34 · the pawn moves to e6 `[C8 L461]`

```text
  Position:  White: Kg1, Qg5, Rd8, Bs b2, e4, pawns a3, e2, e5, f2, g3, h2.
             Black: Kg8, Qb3, Rs b8, e8, Nb6, pawns a7, c5, c6, f7, g7. White
             to move.
  Line:      1.e6 Qxb2 2.exf7+ Kxf7 3.Qg6+ Kf8 4.Qxe8#.
  Idea:      e6 created a weakness (e6). Qxb2 exf7+ Kxf7 Qg6+ Kf8 Qxe8# mated.
             The king was in a cage.
  Source:    Resource file, puzzle 490, Olafsson v Alexander. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L461]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 35 · the rook moves to d7 `[C8 L462]`

```text
  Position:  White: Ke3, Qh6, Rd1, Nf6, pawns a2, f2, g2, h2. Black: Kf7, Qb5,
             Rs a8, h8, pawns a7, b6, e6, f5, g6, h7. White to move.
  Line:      1.Rd7+ Kxf6 2.Qh4+ g5 3.Qh6+ Ke5 4.Qg7++.
  Idea:      Rd7+ created a weakness (d7). Kxf6 Qh4+ g5 Qh6+ Ke5 Qg7++ mated.
             The king was in a cage.
  Source:    Resource file, puzzle 492, Wege v Schneider Zinner. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L462]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 36 · the queen moves to f6 `[C8 L467]`

```text
  Position:  White: Kh2, Qa1, Rf2, Bs c6, h6, pawns d5, e4, g2, h3. Black:
             Kg8, Qc7, Rb8, Bs a5, d3, pawns d6, g6, h7. White to move.
  Line:      1.Qf6 Qe7 2.Qxe7 Bc3 3.Rf8+ Rxf8 4.Qxf8.
  Idea:      Qf6 created a weakness (f6). Qe7 Qxe7 Bc3 Rf8+ Rxf8 Qxf8 mated.
             The king was in a cage.
  Source:    Resource file, puzzle 510, Karjakin v Shirov. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L467]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 37 · the rook moves to a8 `[C8 L470]`

```text
  Position:  White: Kh2, Qf3, Ra6, Nd6, pawns d3, e4, f2, g2, h3. Black: Kg8,
             Qe1, Rf8, Nc3, pawns e5, f7, g7, h7. White to move.
  Line:      1.Ra8 Rxa8 2.Qxf7+ Kh8 3.Ne8.
  Idea:      Ra8 created a weakness (a8). Rxa8 Qxf7+ Kh8 Ne8 (threatening
             Qxg7#) won. The king was in a cage.
  Source:    Resource file, puzzle 522, Varga v Lengyel. FEN and line checked
             with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L470]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).

## Where each part comes from

- `[C8 L309]` Transcript: the lecture on queen b8, c7 mate and queen takes d6, sent 10.12.2026. The user gave puzzle id 1845, and Example 1 is that puzzle.
- `[C8 L311]` Transcript: the lecture on knight d5, threat to the queen and mate on h7, sent 10.12.2026. The user gave puzzle id 1977, and Example 1 is that puzzle.
- `[C8 L315]` Transcript: the lecture on rook h6 check, clearance and queen g5 mate, sent 10.12.2026. The user gave puzzle id 9005, and Example 1 is that puzzle.
- `[C8 L320]` Transcript: the lecture on rook h8 check, square vacation and queen d8 mate, sent 10.12.2026. The user gave puzzle id 9093, and Example 1 is that puzzle.
- `[C8 L358]` Transcript: the lecture on queen f2, semi-open file and perfectionism, sent 10.12.2026. The user gave puzzle id 14285, and Example 1 is that puzzle.
- `[C8 L360]` Transcript: the lecture on queen e2, knight c6 and the small edge, sent 10.12.2026. The user gave puzzle id 35, and Example 1 is that puzzle.
- `[C8 L361]` Transcript: the lecture on pawn b6, pass pawn and the king distance, sent 10.12.2026. The user gave puzzle id 43, and Example 1 is that puzzle.
- `[C8 L364]` Transcript: the lecture on pawn g5, bishop e3 and g4, sent 10.12.2026. The user gave puzzle id 50, and Example 1 is that puzzle.
- `[C8 L372]` Transcript: the lecture on castling, queen takes d8 and the queenside, sent 10.12.2026. The user gave puzzle id 108, and Example 1 is that puzzle.
- `[C8 L374]` Transcript: the lecture on knight c3, saves the knight and rook b1 mate, sent 10.12.2026. The user gave puzzle id 115, and Example 1 is that puzzle.
- `[C8 L393]` Transcript: the lecture on rook d1, queen h3 and the multi-spice, sent 10.12.2026. The user gave puzzle id 197, and Example 1 is that puzzle.
- `[C8 L399]` Transcript: the lecture on pawn f5, traps the bishop and rook g3, sent 10.12.2026. The user gave puzzle id 222, and Example 1 is that puzzle.
- `[C8 L401]` Transcript: the lecture on rook e8, queen f6 and bishop h6, sent 10.12.2026. The user gave puzzle id 224, and Example 1 is that puzzle.
- `[C8 L403]` Transcript: the lecture on rook c7, queen e6 and the queen trade, sent 10.12.2026. The user gave puzzle id 236, and Example 1 is that puzzle.
- `[C8 L419]` Transcript: the lecture on bishop h6, knight e5 and the mate on g5, sent 10.12.2026. The user gave puzzle id 294, and Example 1 is that puzzle.
- `[C8 L424]` Transcript: the lecture on pawn d6, knight f5 and the agenda, sent 10.12.2026. The user gave puzzle id 308, and Example 1 is that puzzle.
- `[C8 L427]` Transcript: the lecture on queen f6, threat qg7 and the mate, sent 10.12.2026. The user gave puzzle id 316, and Example 1 is that puzzle.
- `[C8 L429]` Transcript: the lecture on bishop e7, queen h8 and the mate, sent 10.12.2026. The user gave puzzle id 320, and Example 1 is that puzzle.
- `[C8 L433]` Transcript: the lecture on bishop e4, queen b3 and the win, sent 10.12.2026. The user gave puzzle id 337, and Example 1 is that puzzle.
- `[C8 L438]` Transcript: the lecture on queen a8, rook g7 and the mate, sent 10.12.2026. The user gave puzzle id 369, and Example 1 is that puzzle.
- `[C8 L440]` Transcript: the lecture on knight f4, bishop g2 and the win, sent 10.12.2026. The user gave puzzle id 377, and Example 1 is that puzzle.
- `[C8 L442]` Transcript: the lecture on rook d8, queen f8 and the mate, sent 10.12.2026. The user gave puzzle id 381, and Example 1 is that puzzle.
- `[C8 L443]` Transcript: the lecture on queen d2, rook f1 and the win, sent 10.12.2026. The user gave puzzle id 384, and Example 1 is that puzzle.
- `[C8 L445]` Transcript: the lecture on queen g7, knight h6 and the mate, sent 10.12.2026. The user gave puzzle id 406, and Example 1 is that puzzle.
- `[C8 L446]` Transcript: the lecture on knight g5, rook h7 and the mate, sent 10.12.2026. The user gave puzzle id 408, and Example 1 is that puzzle.
- `[C8 L447]` Transcript: the lecture on rook d8, rook c7 and the win, sent 10.12.2026. The user gave puzzle id 413, and Example 1 is that puzzle.
- `[C8 L448]` Transcript: the lecture on queen f6, bishop g3 and the win, sent 10.12.2026. The user gave puzzle id 414, and Example 1 is that puzzle.
- `[C8 L449]` Transcript: the lecture on bishop e1, the win and the material, sent 10.12.2026. The user gave puzzle id 415, and Example 1 is that puzzle.
- `[C8 L450]` Transcript: the lecture on queen e8, bishop d5 and the win, sent 10.12.2026. The user gave puzzle id 429, and Example 1 is that puzzle.
- `[C8 L451]` Transcript: the lecture on bishop d5, rook f2 and the mate, sent 10.12.2026. The user gave puzzle id 434, and Example 1 is that puzzle.
- `[C8 L453]` Transcript: the lecture on knight f5, queen g8 and the win, sent 10.12.2026. The user gave puzzle id 444, and Example 1 is that puzzle.
- `[C8 L455]` Transcript: the lecture on bishop g8, queen h7 and the win, sent 10.12.2026. The user gave puzzle id 449, and Example 1 is that puzzle.
- `[C8 L459]` Transcript: the lecture on rook e8, knight h6 and the mate, sent 10.12.2026. The user gave puzzle id 484, and Example 1 is that puzzle.
- `[C8 L461]` Transcript: the lecture on pawn e6, queen g6 and the mate, sent 10.12.2026. The user gave puzzle id 490, and Example 1 is that puzzle.
- `[C8 L462]` Transcript: the lecture on rook d7, queen h4 and the mate, sent 10.12.2026. The user gave puzzle id 492, and Example 1 is that puzzle.
- `[C8 L467]` Transcript: the lecture on queen f6 and the mate, sent 10.12.2026. The user gave puzzle id 510, and Example 1 is that puzzle.
- `[C8 L470]` Transcript: the lecture on rook a8, queen f7 and the mate, sent 10.12.2026. The user gave puzzle id 522, and Example 1 is that puzzle.

