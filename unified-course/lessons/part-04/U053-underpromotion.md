# U053 · Under-promotion: which piece to make

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U012](../part-01/U012-stalemate-rule.md) Stalemate and how not to throw away a win, [U013](../part-02/U013-kq-mate.md) King and queen against king: the patterns and the shrinking box, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](U026-what-tactic.md) What a tactic is, and why tactics decide games, [U028](U028-fork.md) The fork: knight forks, check forks and triple forks, [U037](U037-discovered-check.md) Discovered check and double check, [U051](U051-back-rank.md) The back rank

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *quiet move* → [U054](U054-quiet-move.md); *zugzwang* → [U055](U055-zugzwang.md); *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *fortress* → [U222](../part-12/U222-fortress.md).

**Merges 6 source lessons:** C1 L59 *Under-Promotion: Which Piece To Make*; C12 L55 *Under-Promotion: A Knight, A Rook Or A Bishop*; C12 L56 *Test: Promotion And Under-Promotion*; C5 L167 *Under-Promotion*; C5 L168 *Under-Promotion For Speed*; C5 L223 *The Hook Mate By Under-Promotion*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Promotion is a choice

1. Promotion is a choice, not a reflex: a pawn can become any piece, and a queen is right almost always; the "almost" is where games are thrown away [L3]. The rule: promote to the piece that wins, not the biggest one; material value is a reference [L18], mate and stalemate are facts. The mate comes first: find it first, the promotion is only the road to it, and a knight that mates in two is better than a queen that needs five moves. Under-promotion still wins the material: you get a piece and the attack, so you lose nothing. On fast sites the interface defaults to a queen, so choose the other piece on purpose. `[C1 L59, C5 L167, C12 L55, C12 L56]`
2. The trap is stalemate: a new queen covers more squares, can take away every square around his king without giving check, and the game is a draw with a queen on the board [L11]; a queen that stalemates is worth less than a rook that wins. So check the king's squares first and ask what the new piece must cover: if the queen stalemates, promote to a rook (or a bishop): a rook controls the same lines, does not cover the diagonals, still wins K+R by the methods of L14, and leaves him a square, because when his king needs one square to move to the weaker piece wins. A bishop is almost never the answer (it cannot win on its own or mate a bare king) but it can avoid stalemate where a rook would leave a fortress [L12, L18]; the rook and bishop promotions are for stalemate. `[C1 L59, C12 L55, C12 L56, C5 L167]`
3. The knight is the common underpromotion: it gives checks a queen cannot give on that square, so some squares need a knight. Arriving with check it can fork the king and the last defender, winning where a queen would be captured or only draw [L9]. The check is the point: a quiet queen often loses a tempo, a knight check wins one; promotion with check is forcing, his reply is fixed, and you keep the move and the attack. The new knight can also cover the exit square his king would use, and it stops his checks: a queen of yours might let him check your king, the knight does not. Every check must take a square from his king, since the mate is the goal; losses do not count, you give a rook to keep the attack because the mate comes first. Count the checks: a promotion with check is worth more than one without and leaves him one answer, with your next move ready; check each promotion square and which piece helps the next check. `[C1 L59, C12 L55, C5 L167, C5 L168, C12 L56]`
4. Do not hurry: the pawn is still a pawn, so promote late, when the checks and threats are ready, and improve everything before the irreversible push [L63]. This is Shereshevsky's law, with a condition: it applies when he has no counterplay; with counterplay the waiting moves are not free and the push comes first [L56, L63]. Take your time: the wrong piece loses a won game. A sacrifice before the promotion is normal, because the pawn is the real attacker, and the second pawn saves the first: two threats beat one guard. Look at the back rank too: a new queen can leave your own king open. `[C1 L59, C12 L55, C12 L56]`
5. The same precision wins 0.00 endings: stalemate nets and zugzwang construction are weapons, not accidents; before accepting a draw, look for the underpromotion, the waiting move, and the net that leaves him no legal move that does not lose [L56, L69, L86]. `[C1 L59]`

## Procedure

6. Find and name the promotion square and the piece that stops the pawn (the guard), and find the move that removes or deflects it. `[C12 L56, C5 L167]`
7. Ask what the new piece must do (give check, mate, or stop a stalemate); look at the squares his king has left and count its legal moves after the promotion: if "none, and he is not in check", pick another piece [L11]. If a queen gives stalemate take a rook or bishop; if his king can run from a queen check take a knight; ask what a knight would do that a queen cannot; list the checks each new piece gives and choose queen, knight, rook or bishop, the one that keeps the attack alive. `[C12 L55, C1 L59, C5 L167, C12 L56]`
8. Look at the move order and the enemy's checks: the check comes first, the promotion second; play the forcing move first, choose the piece that gives check, count his one reply and follow it. `[C12 L55, C12 L56, C5 L168]`
9. Find the pawn that can promote with check, choose the piece that covers a square, then keep the checks going to the end and find the mate (or the material win) with the pieces you have left. `[C5 L168, C5 L167, C12 L55, C12 L56]`

## When to use it

10. Under-promote to a rook whenever the queen's extra power is not needed to win: a rook cannot stalemate by accident in the same way, and K+R is a technique you know [L14, L15]; a queen that gives stalemate is a draw, not a win. Look for the knight check: if his king and his last rook or queen stand on squares a knight can fork, promotion with check is usually the fastest win [L9]; a knight on the eighth rank checks a king a queen cannot reach. Count the defenders before promoting next to his king: a queen that is captured is not a queen [L19, L17]. The pawn on the seventh often wins by a sacrifice, not a push. `[C1 L59, C12 L56, C12 L55]`
11. The triggers: the queen promotion would give stalemate; a knight check starts a mate or wins a tempo, or his king has one square and a knight covers it; the mate needs a piece covering other squares, or must come before the queen; the promotion needs a check to work; the checks must continue; his king is short of squares and the mate is near; your own king must not be checked; you can give a piece for the attack; your pawn is one square from the end. Use the test positions as a check of your own eye (queen or under-promotion): in a test every position has one best move, find it before you move. `[C12 L55, C12 L56, C5 L167, C5 L168]`

## Knight promotion with the hook (course 5, lecture 223)

12. When the knight for a mate is missing, create one by promotion: with a pawn on the seventh, promote to a knight (not a queen, rook or bishop); the check drives him to the back rank, then the knight moves with a discovered check, opening a line, and the rook mates on the edge, on f8 or h8, guarded by the knight. A queen would only give checks and no more. Visualise the hook shape before the game. Procedure: see the pawn on the seventh, check the mate after a knight promotion, use the new knight for a discovered check, mate with the rook it guards. Tips: ask if a knight mates better than a queen; keep a pawn near the knight's square; use it when his king has no square on the edge, a rook can mate beside him, and a queen gives only checks. Limit: bad when the knight has no square to go to; count the checks before you promote. `[C5 L223]`

## Limits

13. Under-promotion is rare, so check it twice: reaching for it every time is its own mistake, and a rook or knight that cannot mate a king with no support converts a win into a draw [L12, L14]; promote to a queen in 99 positions out of 100 and check the hundredth before you move. One that is not forced is a gift: if a queen wins and your knight only draws, you lost half a point; do not force one to look clever, take the queen when the queen wins. It costs you the queen if the checks do not follow, and one that gives no check lets him defend (the attack must be by force; if he has a quiet defence the promotion is too slow), so calculate the forced line before choosing the weaker piece. A knight on the eighth can be trapped at once: check it has a way out or mates first. A test position solved by a quiet move is often wrong: if your move gives no check and stops no threat, look again, it is probably forcing. `[C1 L59, C12 L55, C12 L56, C5 L167, C5 L168]`

## Examples

### Example 1 · the queen that draws (schematic) `[C1 L59]`

```text
  Position:  your pawn reaches the eighth rank next to his cornered king, with
             his king boxed in by your king and pawns and no other black piece
             able to move.
  Line:      g8=Q takes away the last two squares and gives no check: the
             position is stalemate. g8=R keeps both squares covered, leaves no
             stalemate, and K+R wins by the box technique.
  Idea:      The choice of piece is a calculation about his legal moves, not
             about the scoresheet (L11, L14).
  Source:    Endgame Tips, promotion card, schematic
```

### Example 2 · the knight that forks (schematic) `[C1 L59]`

```text
  Position:  his king on g8 and his rook on e7 are both reachable from f6, and
             your pawn can promote on f8.
  Line:      f8=N+ forks the king and the rook: after the king moves, Nxe7 and
             the ending is won. A queen on f8 also gives check, but after the
             king steps aside the rook is still defended and nothing is won.
  Idea:      A knight with check is worth more than a queen with nothing to
             attack (L9, L18).
  Source:    Endgame Tips, promotion card, schematic
```

### Example 3 · The famous rook promotion `[C12 L55]`

```text
  Position:  White: king c2, pawn c7. Black: king a1, rook d4. White to
             move.
  Line:      1. c8=R Ra4 2. Kb3 Kb1 3. Kxa4 and White wins.
  Idea:      A queen on c8 loses to the rook checks and the draw. The
             rook on c8 does not cover b1, so the white king can come to
             b3 and take the rook. This is the Saavedra position.
  Source:    Board from a game in this project, checked with the engine:
             1. c8=R is its first choice, mate in 7; 1.c8=Q is a draw.
```

### Example 4 · The bishop avoids the draw `[C12 L55]`

```text
  Position:  White: king f6, bishop c4, pawn d7. Black: king f8, bishop
             e8. White to move.
  Line:      1. d8=B Bf7 2. Be7+ Kg8 3. Bxf7+ and White wins.
  Idea:      A queen on d8 leaves the black king no move and the game is
             a draw. The bishop d8 does not cover f7, so Black must move
             the bishop, and White takes it.
  Source:    Board from a game in this project, checked with the engine:
             1. d8=B is its first choice, mate in 8; 1.d8=Q is a draw.
```

### Example 5 · The bishop gives mate in two `[C12 L55]`

```text
  Position:  White: king g4, rook b7, bishop c4, knight f6, pawns a3, f2
             and f7. Black: king g7, rook d8, bishop a5, knight d4, pawns
             c6, e5 and g6. White to move.
  Line:      1. f8=B+ Kxf8 2. Rf7#.
  Idea:      The bishop on f8 gives check and the king must take it. The
             rook then mates on f7 with the knight f6. A queen on f8
             would also check, but the bishop frees f7 in one move.
  Source:    Board from the puzzle file, checked with the engine:
             1. f8=B+ is its first choice, mate in 2.
```

### Example 6 · The rook gives mate in two `[C12 L55]`

```text
  Position:  White: king g1, queen e4, rook c4, knight c5, pawns b3, e7,
             f4, g2 and h3. Black: king g8, queen d2, rook d8, knight e3,
             pawns a5, c7, f7, g7 and h7. White to move.
  Line:      1. e8=R+ Rxe8 2. Qxe8#.
  Idea:      The rook on e8 checks and gives itself. The rook d8 must
             take it and leave the eighth rank, and the queen mates on
             e8. A queen on e8 would have covered the same squares and
             won nothing.
  Source:    Board from the puzzle file, checked with the engine:
             1. e8=R+ is its first choice, mate in 2.
```

### Example 7 · The knight mates on f8 `[C12 L55]`

```text
  Position:  White: king b8, queen b6, rooks g7 and h8, bishop d7,
             knights c4 and d8, pawns c7 and e6. Black: king e7, rook e8,
             bishop g8, knight f5, pawns d6 and f7. White to move.
  Line:      1. exf7 Kxd7 2. f8=N#.
  Idea:      The pawn takes f7 and the king takes the bishop d7. The pawn
             then promotes to a knight, and that knight mates: the king
             e7 has no square, and a queen on f8 would not cover e6 and
             g6 the same way.
  Source:    Board from the puzzle file, checked with the engine:
             1. exf7 is its first choice, mate in 2.
```

### Example 8 · The knight check in the middlegame `[C12 L55]`

```text
  Position:  White: king g2, queen c6, bishop f3, pawns a2, b3, d5 and
             e2. Black: king f7, rook h8, bishops f5 and g1, pawns a7,
             c7, f2 and g6. Black to move.
  Line:      1... Bh3+ 2. Kg3 f1=N+ 3. Kf4 Rh4+ 4. Kg5 Be3+.
  Idea:      The pawn promotes to a knight, because the check on f1 is
             what the attack needs. A queen on f1 gives no check, and the
             white king walks away.
  Source:    Board from the puzzle file, checked with the engine:
             1... Bh3+ is its first choice, mate in 7.
```

### Example 9 · The bishop promotes with a check `[C12 L55]`

```text
  Position:  White: king h2, queen f4, rooks c2 and f3, bishop h3, knight
             g5, pawns a3, b2, d4, e5, g3 and h4. Black: king g7, queen
             b8, rooks e7 and f8, bishop b7, knight g8, pawns a4, b6, d5,
             f7, g6 and h5. White to move.
  Line:      1. Qf6+ Nxf6 2. exf6+ Kg8 3. fxe7 f5 4. exf8=B.
  Idea:      The pawn promotes to a bishop with a check on the king, and
             the rook e7 falls. A queen on f8 would give the same check,
             but the bishop keeps the rook f5 defence shut.
  Source:    Board from the puzzle file, checked with the engine:
             1. Qf6+ is its first choice, about +8.8.
```

### Example 10 · The enemy promotes to a knight and still loses `[C12 L55]`

```text
  Position:  White: king h5, bishop c1, knight e2, pawns b2, c7, d6, e3,
             e5 and f6. Black: king h7, rook h8, bishop g8, pawns a2, b3,
             c2, d7, e6 and f7. White to move.
  Line:      1. Nc3 a1=N 2. Na2 bxa2 3. c8=Q Nb3 4. Qxc2#.
  Idea:      The pawn a2 promotes to a knight to avoid the loss of the
             queen, but the mate on the other wing is faster. Before you
             promote, check the enemy's mate.
  Source:    Board from the puzzle file, checked with the engine:
             1. Nc3 is its first choice, mate in 4.
```

### Example 11 · Sacrifice on g7, then a queen `[C12 L56]`

```text
  Position:  White: king g1, queen g4, rooks a1 and e7, bishops d3 and
             h6, pawns a4, b5, c2, f6, g2 and h2. Black: king h8, queen
             c5, rooks c7 and f7, knights c4 and f8, pawns a5, b6, d4, d5
             and h7. White to move.
  Line:      1. Qg7+ Rxg7 2. fxg7+ Kg8 3. gxf8=Q#.
  Idea:      The queen gives herself on g7 and the pawn takes it. The
             pawn then promotes on f8 with mate, because the rook e7 and
             the bishop h6 close every square.
  Source:    Board from the puzzle file, checked with the engine:
             1. Qg7+ is its first choice, mate in 3.
```

### Example 12 · The queen takes f6 and the pawn runs `[C12 L56]`

```text
  Position:  White: king h1, queen f3, rook a1, bishop h5, knight d5,
             pawns a4, b2, c2, e4, e6, g2 and h2. Black: king d8, queen
             d4, rooks a8 and f8, bishops c8 and f6, pawns a6, b7, d6, e5,
             g5 and h6. White to move.
  Line:      1. Qxf6+ Rxf6 2. e7+ Kd7 3. e8=Q#.
  Idea:      The queen takes the bishop f6 and the rook must take it. The
             pawn e6 then promotes on e8 with mate, and the knight d5
             covers the squares the king needs.
  Source:    Board from the puzzle file, checked with the engine:
             1. Qxf6+ is its first choice, mate in 3.
```

### Example 13 · The pawn covers the king `[C12 L56]`

```text
  Position:  White: king f2, queen h4, rooks h3 and e4, knight c3, pawns
             b2, f6, h2 and h6. Black: king g8, queen c6, rook a1, bishop
             f8, knight e1, pawns b5, c4 and f7. White to move.
  Line:      1. Qg4+ Kh7 2. Qg7+ Bxg7 3. hxg7+ Kg6 4. g8=Q+.
  Idea:      The queen gives herself twice on the g-file. The pawn h6
             takes on g7 and promotes on g8 with check, and the rook h3
             comes to h6 for the mate.
  Source:    Board from the puzzle file, checked with the engine:
             1. Qg4+ is its first choice, mate in 6.
```

### Example 14 · The rook takes e7 with check `[C12 L56]`

```text
  Position:  White: king g1, queen h8, rook e6, knight g5, pawns a3, b2,
             d4, f2 and g3. Black: king d7, queen c7, bishop b5, knights
             e7 and h5, pawns a7, b7 and g6. White to move.
  Line:      1. Rxe7+ Kxe7 2. Qh7+ Kd6 3. Qxg6+ Nf6 4. Qxf6+.
  Idea:      The rook takes e7 and gives himself to pull the king out.
             The queen then checks on h7 and g6, and the white pieces
             follow the open king.
  Source:    Board from the puzzle file, checked with the engine:
             1. Rxe7+ is its first choice, about +10.2.
```

### Example 15 · The rook takes f8 and the pawn promotes with mate `[C12 L56]`

```text
  Position:  White: king h1, queen g2, rook f1, knight e5, pawns a2, e7
             and h4. Black: king g8, queen e3, rook e8, knight h3, pawns
             b5, c5, g7 and h6. White to move.
  Line:      1. Rf8+ Rxf8 2. Qd5+ Rf7 3. Qxf7+ Kh8 4. e8=Q+ Kh7 5. Qg6#.
  Idea:      The rook gives himself on f8 and the rook must take. The
             queen then drives the king, and the pawn e7 promotes with
             check and mates on g6.
  Source:    Board from the puzzle file, checked with the engine:
             1. Rf8+ is its first choice, mate in 5.
```

### Example 16 · The rook takes b3 for Black `[C12 L56]`

```text
  Position:  White: king b1, queen f2, rooks d1 and d3, bishop g2, pawns
             a2, b3, c4, f4 and h3. Black: king c7, queen a5, rooks b8 and
             d8, bishop e5, pawns a7, c6, e4, f7, g4 and h6. Black to
             move.
  Line:      1... Rxb3+ 2. Rxb3 Rxd1+ 3. Kc2 Ra1 4. fxe5 Qxa2+ 5. Kc3
             Rc1+.
  Idea:      Black gives the rook on b3 and opens the b-file and the
             d-file. The second rook comes to d1 with check, and the pawn
             e4 is the extra attacker.
  Source:    Board from the puzzle file, checked with the engine:
             1... Rxb3+ is its first choice, mate in 11.
```

### Example 17 · The knight promotes with mate `[C12 L56]`

```text
  Position:  White: king b8, queen b6, rooks g7 and h8, bishop d7, knights
             c4 and d8, pawns c7 and e6. Black: king e7, rook e8, bishop
             g8, knight f5, pawns d6 and f7. White to move.
  Line:      1. exf7 Kxd7 2. f8=N#.
  Idea:      The pawn promotes to a knight and mates at once. A queen on
             f8 would check, but the knight covers g6 and e6 and the king
             e7 has no square.
  Source:    Board from the puzzle file, checked with the engine:
             1. exf7 is its first choice, mate in 2.
```

### Example 18 · The bishop promotes with check `[C12 L56]`

```text
  Position:  White: king g4, rook b7, bishop c4, knight f6, pawns a3, f2
             and f7. Black: king g7, rook d8, bishop a5, knight d4, pawns
             c6, e5 and g6. White to move.
  Line:      1. f8=B+ Kxf8 2. Rf7#.
  Idea:      The bishop on f8 gives check, the king must take, and the
             rook f7 mates with the knight f6. The queen on f8 would check
             too, but the bishop frees f7 without covering it.
  Source:    Board from the puzzle file, checked with the engine:
             1. f8=B+ is its first choice, mate in 2.
```

### Example 19 · The knight goes to c3 `[C5 L167]`

```text
  Position:  White Kh5, Bc1, Ne2, pawns c7 d6 f6 e5 e3 b2. Black Kh7, Rh8, Bg8,
             pawns d7 f7 e6 b3 a2 c2. White to move.
             FEN 6br/2Pp1p1k/3PpP2/4P2K/8/1p2P3/pPp1N3/2B5
  Line:      1.Nc3 a1=N 2.Na2 bxa2 3.c8=Q Nb3 4.Qxc2 mate.
  Idea:      Black promotes to a knight to avoid stalemate, and the game goes on
             until the white pawn queens and mates on c2.
  Source:    "Mate in 4 (Krabbe)", level 9 file, puzzle 73.
```

### Example 20 · The pawn goes to f3 `[C5 L167]`

```text
  Position:  White Qb3, Kh2, pawns a4 h4 g3 b2 f2. Black Qe4, Kg4, pawns h6 a5
             f4. White to move.
             FEN 8/8/7p/p7/P3qpkP/1Q4P1/1P3P1K/8
  Line:      1.f3+ Qxf3 2.Qe6+ Kh5 3.Qf5 mate.
  Idea:      The pawn move takes the g4 square from the king, and the queen
             mates, because the king has no square left.
  Source:    "Tactics avoid a tricky ending", level 5 file, puzzle 239.
```

### Example 21 · The pawn goes to e5 `[C5 L168]`

```text
  Position:  White Nd4, Bb3, Nc3, Be3, Ra1, Qd1, Ke1, Rh1, pawns e4 a2 b2 c2 f2
             g2 h2. Black Ra8, Bc8, Qd8, Rf8, Kg8, Bg7, Nf6, Na5, pawns a7 b7
             d7 e7 f7 h7 g6. White to move.
             FEN r1bq1rk1/pp1pppbp/5np1/n7/3NP3/1BN1B3/PPP2PPP/R2QK2R
  Line:      1.e5 Ne8 2.Bxf7+ Kxf7 3.Ne6 and the black queen is lost.
  Idea:      Each move comes with a threat, and the last one wins the queen, so
             the attack is by force and fast.
  Source:    "Sicilian Dragon Blunder ...Na5??", level 9 file, puzzle 24.
```

### Example 22 · The bishop takes on f2 `[C5 L168]`

```text
  Position:  White Nf3, Nd2, Bg2, Bc1, Ra1, Rh1, Qd1, Ke1, pawns g3 a2 b2 e2 f2.
             Black Ra8, Nb8, Bc8, Bc5, Qd8, Ke8, Rh8, Nf6, pawns a7 b7 f7 g7 h7
             e6 c4. Black to move.
             FEN rnbqk2r/pp3ppp/4pn2/2b5/2p5/5NP1/PP1NPPBP/R1BQK2R
  Line:      1...Bxf2+ 2.Kxf2 Ng4+ 3.Ke1 Ne3 and White resigned, because the
             knight then forks the king and the queen.
  Idea:      The bishop goes for the pawn with check, and the knight checks and
             then lands on a square that wins the queen, so speed beats
             material.
  Source:    "All you need is B +N", level 7 file, puzzle 31.
```

### Example 23 · The rook mates on d7 `[C5 L223]`

```text
  Position:  White Kf2, Rd1, Rh7, Nf6, pawns a2 g2 c3 f5 g5. Black Ke7,
             Qe4, Ra8, Rf8, Nc4, pawns c5 a6 b7 c7 f7. White to move.
             FEN r4r2/1pp1kp1R/p4N2/2p2PP1/2n1q3/2P5/P4KP1/3R4
  Line:      1.Rd7 mate.
  Idea:      The knight on f6 guards d7. The rook mates there, and his own
             rook on f8 and pawn on f7 take the king's squares.
  Source:    Botvinnik v Levenfish, USSR Championship 1940, 1-0. Moves
             replayed.
```

### Example 24 · The rook mates on h4 `[C5 L223]`

```text
  Position:  White Kg1, Qa7, Ra1, Rf1, Ng3, Bc1, pawns a2 b2 c2 f2. Black Kc8,
             Rd8, Rh8, Ne7, Bc6, Be5, pawns b7 c7 g7 f6 g6. Black to move.
             FEN 2kr3r/Qpp1n1p1/2b2pp1/4b3/8/6N1/PPP2P2/R1B2RK1
  Line:      1...Rh1+ 2.Nxh1 Bh2+ 3.Kxh2 Rh8+ 4.Kg3 Nf5+ 5.Kf4 Rh4 mate.
  Idea:      Two sacrifices drag the king into the open. The last rook
             mates on h4, and the knight on f5 guards that square.
  Source:    "What Tchigorin missed", level 9 file, puzzle 91.
```


## Where each part comes from

- `[C1 L59]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - Endgame Tips, the promotion-choice card. Sent 2026-12-07. Also: "Chess Mastery Manual: 400 to 3000 Elo", sent 2026-12-07.
- `[C12 L55]` From the section on under-promotion: a pawn reaches the eighth rank and becomes a knight, a rook or a bishop instead of a queen. The transcripts give the three cases: a knight for a check or a mate, a rook or a bishop to avoid a stalemate, and the move order that decides the game. Six boards here come from the puzzle file and two from the endgame games in this project. Every line was checked with Stockfish 19.
- `[C12 L56]` From the test at the end of the promotion and under-promotion sections. The transcripts say: be careful, some positions need a queen and some need a knight. Two boards here repeat the patterns of L55, because a test repeats its material on purpose. The six other boards come from the puzzle file, and every line was checked with Stockfish 19.
- `[C5 L167]` Lecture on under-promotion, 12/9/2026. The examples are level 9 and level 5 puzzles; the lecture's game is not in the files.
- `[C5 L168]` Second lecture on under-promotion, 12/9/2026. The examples are level 9 and level 7 puzzles; the lecture's game is not in the files.
- `[C5 L223]` Lecture on Marshall against Napier, 1898, 12/9/2026. The first example is Botvinnik against Levenfish, USSR Championship 1940; the second is a level 9 puzzle.

