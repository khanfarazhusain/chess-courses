# Corrections to the course examples

Every example of the unified course was played on a board and checked with python-chess, Stockfish 17.1 and the
Lichess tablebase (`tools/check_examples.py`, run on GitHub Actions by `.github/workflows/example-check.yml`).
These are the examples that were wrong and how they were corrected. The original wording is kept wherever it was
right; only the words shown here changed. "Source course" means the mistake is in the original course file
in the repository root (the file itself is left as it was), "unified edition" means it came in when the
course was merged.

Corrections: **160** in **77** lessons.

## U013

### U013.e2 · Position · source course

- Before: queen on a6
- After: queen on c7
- Why: The queen on a6 cannot reach b7 in one move (and Qb7 would not be mate from there); from c7 the queen plays 1.Qb7#, as the Line says.

## U014

### U014.e7 · Position · source course

- Before: White: Kd4, Rg1.
- After: White: Kd4, Ra1.
- Why: With the rook on g1, 1.Rg5 puts the rook next to the black king f6, which simply takes it (tablebase: draw). From a1 the same cut 1.Ra5 is safe and wins.

### U014.e7 · Line · source course

- Before: 1.Rg5 Kf7 2.Ke5. The rook on g5 takes
- After: 1.Ra5 Kf7 2.Ke5. The rook on a5 takes
- Why: As above: the cut on the fifth rank is made from a safe distance.

### U014.e10 · Position · source course

- Before: White: Kd4, Rg1.
- After: White: Kd4, Ra1.
- Why: Same as Lesson 14 Example 7: 1.Rg5 would hang the rook to Kxg5; the rook starts on a1.

### U014.e10 · Line · source course

- Before: 1.Rg5 Kf7 2.Ke5.
- After: 1.Ra5 Kf7 2.Ke5.
- Why: The rook cuts the fifth rank from a5, where the black king cannot take it.

## U018

### U018.e12 · Position · source course

- Before: White: Kd4, pawn b5
- After: White: Ke5, pawn b5
- Why: After 2.Ke5 Kh6 the white king stands on e5, not d4 (the Line starts with 3.Kd4).

### U018.e12 · Line · source course

- Before: 3.Kd4 Kh7 4.Kd5
- After: 3.Kd4 Kg7 4.Kd5
- Why: 4...Kf6 is impossible from h7; 3...Kg7 keeps the same plan and every move is legal.

## U021

### U021.e4 · Line · source course

- Before: 24.Qf4 Ne6
- After: 24.Qc4+ Ne6
- Why: The queen on c2 cannot reach f4 in one move (the rook d2 blocks the second rank and f4 is on no line from c2). 24.Qc4+ is the check along c4-d5-e6-f7 that 24...Ne6 blocks, and 26.Qe4 then follows from c4; the whole game is legal with it.

## U022

### U022.e8 · Position · source course

- Before: The same game, after 30.Rc7.
- After: The same game, before 25.Rxd5+ (FEN r5r1/pp1k1p1p/4bBp1/2RpPp1P/1q1P4/5Q2/P4PP1/4R1K1 w - - 0 25). After 30.Rc7 the position is:
- Why: The Position gave the final board (after 30.Rc7), but the Line starts at move 25, so the moves could not be played on it. The board before 25.Rxd5+ is added from the game score; the final position is kept as the end point. Checked against the game score (PGN).

## U025

### U025.e8 · Position · source course

- Before: pawns a2 b2 c2 d2 e2 f2 g2 h2
- After: pawns a2 b2 c2 d2 f2 g2 h2
- Why: The FEN and the idea (1.Qe2 pins along the e-file) need the e-pawns gone; the list had them on e2 and e7.

### U025.e8 · Position · source course

- Before: pawns a7 b7 c7 d7 e7 f7 g7 h7
- After: pawns a7 b7 c7 d7 f7 g7 h7
- Why: As above: no black e-pawn (it would block the pin).

## U026

### U026.e1 · Line · source course

- Before: 1. Qd5xg7+, loses the queen to 1... Kxg7
- After: 1. Qd5xf7+, loses the queen to 1... Kxf7
- Why: A queen on d5 cannot reach g7. The first check that comes to mind from d5 is 1. Qxf7+ on the diagonal d5-e6-f7, and the king takes the queen.

## U027

### U027.e25 · Line · source course

- Before: 3...Qxg3 mate
- After: 3...Qg3 mate
- Why: There is nothing on g3 to take: the threat is the quiet 3...Qg3 mate (the rook e1 covers g1 and h1).

### U027.e32 · Line · source course

- Before: If 2.Kh1 then 2...Qxf3 3.gxf3 Nf2 mate.
- After: If 2.Kh1 then 2...Qxf3 3.gxf3 Nf2+ 4.Kg2 Nxd3, and the knight fork leaves Black a rook up.
- Why: After 2.Kh1 Qxf3 3.gxf3 the g2 square is empty, so 3...Nf2+ is not mate (4.Kg2). The knight check forks the king and the queen d3 instead (Stockfish: Black about four points up).

### U027.e16 · Position · source course

- Before: bishop c2
- After: bishop b1
- Why: With the bishop on c2 the queen cannot go from d1 to a4 (c2 blocks d1-a4); with the bishop on b1 1.Qa4 is legal.

## U028

### U028.e14 · Line · source course

- Before: Black can defend one rook with 2... Rc6 or 2... Rd5,
- After: Black can defend one rook with 2... R5c6 or 2... R6d5,
- Why: Both black rooks can go to c6 and both can go to d5, so the moves need the rook named: the c5 rook to c6 guards d6, the d6 rook to d5 guards c5.

### U028.e16 · Line · source course

- Before: 2. Nxd7+ wins the rook.
- After: 2. Nxd7 wins the rook.
- Why: From d7 the knight does not attack the king on f5, so the capture is not a check.

## U030

### U030.e5 · Position · source course

- Before: pawns f7, g7 and h7.
- After: pawns f7, g6 and h7.
- Why: With a black pawn on g7 the diagonal c3-h8 is blocked, the rook is not pinned and 1. Bxd4 is not a check. With the pawn on g6 the text is true: the rook is the only piece between the bishop and the king, and 1. Bxd4+ checks.

### U030.e20 · Position · source course

- Before: queen a4
- After: queen d1
- Why: 1.Qa4 is the first move of the Line, so the queen must start elsewhere (d1).

## U031

### U031.e8 · Line · source course

- Before: 1. Re2xe7+ wins the knight with check.
- After: 1. Re2xe7 wins the knight.
- Why: A rook on e7 does not check a king on f8 (that is a diagonal). The capture wins the pinned knight, but without check.

### U031.e8 · Idea · source course

- Before: Check and second attacker in one move:
- After: The second attacker arrives in one move:
- Why: The rook capture on e7 is not a check (see the Line).

## U032

### U032.e15 · Position · source course

- Before: Black: Ke8, Ra8, Rh8, Qd8, Bb7, Nd7,
- After: Black: Ke8, Ra8, Rh8, Qd8, Bb7, Bf8, Nd7,
- Why: The list left out the black bishop on f8, which plays 14...Bb4 and 16...Bxc3 in the Line. With it the material is the one the text gives (a knight for a knight and a pawn on c3) and the whole line is legal.

### U032.e2 · Position · source course

- Before: king g1, rook d1
- After: king g1, rook a1
- Why: 1.Rd1 is the first move of the Line, so the rook must start elsewhere (a1).

## U033

### U033.e15 · Line · source course

- Before: 2. Rc1 and 3. Rc2,
- After: 2. Rc1 and 3. Rhc2,
- Why: After 2. Rc1 both rooks can go to c2; the second rook is the one from h2.

## U034

### U034.e18 · Line · source course

- Before: if black defends with 1... Rf6,
- After: if black defends with 1... Ref6,
- Why: Both black rooks can go to f6. The text means the rook from e6, which leaves the diagonal and guards f7.

### U034.e30 · Line · source course

- Before: 2... Re7
- After: 2... R6e7
- Why: Both rooks can go to e7, so the move must name the rook from e6.

## U036

### U036.e4 · Position · source course

- Before: pawns f7, g7 and h7.
- After: pawns f7, g6 and h7.
- Why: With a black pawn on g7, 1. Bh6 is not a check (g7 blocks h6-g7-f8). With the pawn on g6 the bishop checks from h6 as the text says.

### U036.e6 · Position · source course

- Before: pawns f7, g7 and h7.
- After: pawns f7, g6 and h7.
- Why: Same diagram as Example 4: with the pawn on g7, 1. Bh6 is not a check. With it on g6 the line 1. Bh6+ Kg8 2. Rxd5 is legal and true.

## U037

### U037.e14 · Line · source course

- Before: 1. f8=Q+ Kxf8 2. Rf7#.
- After: 1. f8=Q+ Kxf8 2. Nh7+ Ke8 3. Nf6+ Kf8 4. Nh7+, and White draws by perpetual check. 2. Rf7 is not mate: the king or the bishop c4 takes the rook.
- Why: After 1. f8=Q+ Kxf8 the rook on f7 would be taken (by the king or by the bishop c4), so 2. Rf7 is not mate. Stockfish: the best White has is the knight perpetual, a draw; every other second move loses.

### U037.e14 · Idea · source course

- Before: The king must take, and the rook mates on f7.
- After: The king must take, and the knight then checks for ever from h7 and f6.
- Why: See the Line: there is no mate on f7.

## U039

### U039.e10 · Line · source course

- Before: 25.Qg2 Rh3, and White resigned. If White plays on, the stored score continues 26.Bd4 Bxd4 27.Rf2 Bxf2 28.a4 Rxh2 mate, which is what the resignation avoided.
- After: 25.Qg2 Rh3 mate. The queen on g2 cannot block on h2, because the bishop e4 pins it to the king, and the bishop b6 covers g1.
- Why: 25...Rh3 is already checkmate, so the game ended there; the moves given after it (26.Bd4 ... 28...Rxh2) cannot be played, and there is no pawn on h2 to take.

## U040

### U040.e9 · Line · source course

- Before: and 2. Ra8 is mate.
- After: and 2. Ra8+ Re8 3. Rxe8 is mate.
- Why: 2. Ra8+ is not mate: the rook on e4 goes back to e8 to block. The mate comes one move later, 3. Rxe8.

### U040.e14 · Line · source course

- Before: If 1...Bxf6 then 2.Rf7 mate.
- After: If 1...Bxf6 then 2.Rf7+ Ke8 3.Nxf6+ Kd8 4.Rf8 mate.
- Why: After 1...Bxf6 2.Rf7+ the king goes to e8 or g8, so it is not mate yet. Stockfish: mate in three, 2.Rf7+ Ke8 3.Nxf6+ Kd8 4.Rf8 mate.

## U041

### U041.e23 · Line · source course

- Before: 5. Qd1 Rxd1#.
- After: 5. Qd1 Rxd1+ 6. Ke2 Rd2+ 7. Kf1 Rxf2+ 8. Kg1 Qc1#.
- Why: 5... Rxd1+ is not mate: the king goes to e2. Stockfish finds the mate three moves later, 6. Ke2 Rd2+ 7. Kf1 Rxf2+ 8. Kg1 Qc1 mate.

## U042

### U042.e17 · Position · source course

- Before: White Kf1, Qb3, Bb2, Nf4,
- After: White Kh1, Qb3, Bb2, Ne6,
- Why: The game position before 40.Nf4: the white king is on h1 (41.Kg1 and 42.Kf1 follow) and the knight comes from e6. Checked against the game score (PGN).

### U042.e17 · Position · source course

- Before: Rg5, Bc5, Nf3,
- After: Rg6, Bc5, Nh4,
- Why: 40...Rg5 and 41...Nf3+ are moves of the line, so before them the rook is on g6 and the knight on h4. Checked against the game score (PGN).

### U042.e17 · Position · source course

- Before: Black to move, 19 points
- After: White to move, 19 points
- Why: The Line starts with 40.Nf4, a White move.

### U042.e18 · Position · source course

- Before: The queen on b6 guards c6 and a7 at the same time.
- After: The queen on b6 guards c6 and a7 at the same time. FEN r5k1/p1r2ppp/1qp1b3/2Rp4/3Q4/4PPP1/PPR4P/5BK1 w - - 3 24
- Why: The piece list described a later moment (the pawns already on b4 and a6, the rook on a5), so 24.b4 a6 25.Ra5 could not be played. The exact position before 24.b4 is added from the game. Checked against the game score (PGN).

## U044

### U044.e6 · Line · source course

- Before: 4. Qg6 and mate comes on the next move.
- After: 4. Qg6 and mate follows: 5. Rd8 mate, or 4... Kf8 5. Rd8+ Ke7 6. Qe8 mate.
- Why: After 4. Qg6 the king can step to f8, and then the mate takes two more moves (Stockfish).

## U047

### U047.e4 · Line · source course

- Before: 1. Qxd8 is mate, and the black queen on h4 is too late.
- After: 1. Qxd8+ Qxd8 2. Rxd8 is mate, and the black queen on h4 is too late.
- Why: The queen on h4 can take on d8, so 1. Qxd8+ is not mate by itself. The rook d1 takes back with mate: 1. Qxd8+ Qxd8 2. Rxd8 mate.

### U047.e5 · Position · source course

- Before: pawns a7, b7, f7, g7 and g6.
- After: pawns a7, b7, f7, h7 and g6.
- Why: With pawns on g7 and g6 the king has no square and 1. Qe8 is already mate, so 1... Kg7 cannot be played. The intended pawn is on h7: then 1. Qe8+ Kg7 is the line.

### U047.e5 · Line · source course

- Before: The engine rates White about eight points better after 1. Qe8+.
- After: The engine rates White about six points better after 1. Qe8+ (2. Qxf7+ follows).
- Why: Stockfish 17.1 gives +5.9 after 1. Qe8+ Kg7 2. Qxf7+.

### U047.e11 · Position · source course

- Before: White: Kg2,
- After: White: Kh2,
- Why: The king and the bishop were both listed on g2; in the game the king is on h2 (the Line says it never left h2). Checked against the game score (PGN).

### U047.e11 · Position · source course

- Before: pawns a4, e4, g3, h3.
- After: pawns a4, e4, f2, g3, h3.
- Why: 26...Nxf2 takes a pawn on f2; it was missing from the list. Checked against the game score (PGN).

## U048

### U048.e17 · Line · source course

- Before: (22.Bb5! Nxb5 23.Bxb5 was the only way to keep a future)
- After: (22.Bb5!, aiming at the knight on c6, was the only way to keep a future)
- Why: No black piece can take on b5 (the knights stand on c6 and d7) and the bishop g3 cannot reach b5, so '22...Nxb5 23.Bxb5' cannot be played. Stockfish agrees that 22.Bb5 is the best move.

## U051

### U051.e11 · Position · source course

- Before: White Kh2, Qb2, Rc2, Nd5, pawns a4 c4 e4 f3 h3. Black Kg8, Qd8, Re1, Bg5, pawns f7 d6 g6 a5 h4.
- After: White Kh2, Qb2, Rc2, Nd5, pawns a4 c4 e4 f3 g2 h3. Black Kg8, Qd8, Re1, Bg5, pawns f7 d6 g6 a5 e5 h4.
- Why: The piece list left out the white pawn g2 and the black pawn e5 that the FEN in the same Position has (the same position as U027 Example 25). Without the g2 pawn 3...Qg3 is not mate.

## U052

### U052.e19 · Line · source course

- Before: 1.Kd5 2.Ne7+ Ke4 3.Nxc8 f3+ 4.Kf2 Bh4+ 5.Kg1 f2+ 6.Kh2 f1=Q.
- After: 1...Kd5 2.Ne7+ Ke4 3.Nxc8 f3+ 4.Kf2 Bh4+ 5.Kg1 f2+ 6.Kh2 f1=Q.
- Why: Black is to move, so the king move is 1...Kd5; the old numbering wrote it as a White move.

## U054

### U054.e7 · Line · source course

- Before: 1... Rf8 Qxf8+ 2. Kxf8 Rd4 and Black wins the queen.
- After: 1... Rf8 2. Qxf8+ Kxf8 3. Rd4 and Black has won the queen for the rook.
- Why: The move numbers were shifted: White's 2. Qxf8+ is answered by 2... Kxf8, and 3. Rd4 is White's rook. Stockfish: Black about four points up.

### U054.e8 · Line · source course

- Before: 1... Bf6 Qg5+ 2. Bxg5 fxg5 3. Nxg5 and Black is two points up with a winning attack.
- After: 1... Bf6 2. Qxf6 Nxf6 and Black has won the queen for the bishop.
- Why: The written line cannot be played (Qg5 is not a check and 2. Bxg5 is not a legal move). Stockfish: the queen h4 has no good square and 2. Qxf6 Nxf6 is White's best, Black about five points up.

### U054.e27 · Line · source course

- Before: 1.Qxh2+ Kxh2 2.Rh4+ Kg1 3.Ng3 Rd1 4.Rh1#.
- After: 1...Qxh2+ 2.Kxh2 Rh4+ 3.Kg1 Ng3 4.Rd1 Rh1#.
- Why: Black is to move: the numbering wrote Black's moves as White's (1.Qxh2+ Kxh2 ...). The moves themselves are right and end in mate.

### U054.e18 · Position · source course

- Before: Bf8, Re2
- After: Bf8, Re8
- Why: 23...Re2+ is the first move of the Line, so the rook starts on e8.

## U056

### U056.e18 · Line · source course

- Before: 1...Qg2+ 2.Rxg2 Bxg2+ 3.Kg1 f2#. The queen checks on g2, the rook takes, the bishop takes with check, the king goes to g1, and the pawn mates on f2.
- After: 1...Qxf2+ 2.Kh1 Qxh2#. The queen takes the rook with check, the king must go to h1, and the queen mates on h2: the knight g4 guards h2 and the bishop h3 covers g2 and g1 is the queen's.
- Why: 1...Qg2+ is impossible (the queen h4 does not reach g2) and 3.Kg1 would be a move into a square the king already stands on. Stockfish: 1...Qxf2+ 2.Kh1 Qxh2# is mate in two.

### U056.e18 · Idea · source course

- Before: The queen check on g2 looked like it forced everything open. The bishop check on g2 was the real move: it freed the f-pawn, and that pawn became the mating piece. Liberation beats the emphatic move.
- After: The rook on f2 was the only guard of the white king. Take it with check, and the knight and the bishop on h3 make h2 a mating square.
- Why: Matches the corrected Line.

## U059

### U059.e5 · Line · source course

- Before: 5.Qe8 mate.
- After: 5.Qe8+ Kg7 6.Qh8+ Kg6 7.Qh6 mate.
- Why: 5.Qe8+ is not mate: the king goes to g7. Stockfish: mate in three, 5.Qe8+ Kg7 6.Qh8+ Kg6 7.Qh6 mate.

### U059.e7 · Line · source course

- Before: 3.Rb1 Re1 mate.
- After: 3.Rb1 Re1+ 4.Rxe1 Qxe1+ 5.Qf1 Qxf1 mate.
- Why: 3...Re1+ is not mate: the rook b1 takes it. Stockfish: 3...Re1+ 4.Rxe1 Qxe1+ 5.Qf1 Qxf1 mate.

## U061

### U061.e5 · Position · source course

- Before: White Ke1, Qh5, Ra1,
- After: The Line gives the whole game from the starting position (FEN rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1). The final position, after 14.Nf7 mate: White Ke1, Qh5, Ra1,
- Why: The Position described the final board, but the Line starts at move 1, so the board now starts from the initial position and the final position is kept as the end point.

## U072

### U072.e8 · Line · source course

- Before: 1.Ra8 Nf6 2.Rxf8+ Bxe6 3.Rxe8 Qxe8 4.Qxe8+ Nxe8 5.Rxe8#. The rook goes to a8, and the mate comes on e8.
- After: 1.Qxe7, and White wins the queen: the black queen on e7 has no defender (Stockfish: about seven points for White).
- Why: 1.Ra8 is impossible (a black rook stands on a8 and the rook a1 is blocked by a2), and the moves after it cannot be played. From this board the queen on e7 is simply loose.

### U072.e8 · Idea · source course

- Before: The rook on the eighth rank takes the defenders one by one, and each capture comes with check. The last piece on the square is the mate.
- After: Before any combination, look at what is loose: here the queen on e7 stands unprotected opposite the white queen.
- Why: Matches the corrected Line.

## U097

### U097.e16 · Line · source course

- Before: 1.c5 dxc5 2.bxc5. The break turns a blocked wing into a passed pawn on c5, and the pawn on a5 cannot stop it.
- After: 1.bxa5. Taking first makes a passed pawn on a5 that the black king on g7 cannot catch. The break 1.c5? is answered by 1...axb4, and then the black pawn is the one that runs.
- Why: Stockfish: after 1.c5 Black plays 1...axb4 and is better; 1.bxa5 wins (about +7).

## U101

### U101.e9 · Position · source course

- Before: Rh8, Bc8, Be6
- After: Rh8, Bf8, Be6
- Why: Two pieces were listed on c8 (rook and bishop). The dark-squared bishop is on f8; with it there the whole 51-move game is legal.

### U101.e12 · Position · source course

- Before: pawns a3, c3, e3
- After: pawns a3, b2, e3
- Why: 28...Qxc3 29.bxc3 needs a white pawn on b2 and the queen on c3 (two pieces were listed on c3).

### U101.e12 · Position · source course

- Before: Rb6, Rb8
- After: Rb6, Rf8
- Why: 29...Rb8 needs the second rook elsewhere; it stands on f8 (the game then is legal to the end).

### U101.e10 · Position · source course

- Before: Bf1, Bg5, Na3,
- After: Bf1, Na3,
- Why: After 9.Bxf6 gxf6 the white bishop has left g5 (it took on f6). Checked against the game score (PGN).

### U101.e10 · Position · source course

- Before: Bf8, Nc6, Nf6, pawns a6, b5, d6, e5, f7, g7, h7;
- After: Bf8, Nc6, pawns a6, b5, d6, e5, f6, f7, h7;
- Why: After 9.Bxf6 gxf6 the black knight on f6 is gone and the g-pawn stands on f6 (the doubled f-pawns the text describes). Checked against the game score (PGN).

## U102

### U102.e26 · Line · source course

- Before: 48.Qxf8#,
- After: 48.Qxf8+ Kxh7 49.Qg7#,
- Why: After 48.Qxf8+ the king can take the knight on h7, so it is not mate yet; 49.Qg7 mates (the bishop f6 guards g7).

## U109

### U109.e20 · Position · source course

- Before: White to move after e4 e5 f4 exf4
- After: Black to move after e4 e5 f4 exf4
- Why: The move list has fifteen moves and ends with White's Qd3, so Black is to move (the line starts with Black's ...c6).

## U114

### U114.e9 · Position · source course

- Before: White to move after e4 c5 Nc3
- After: Black to move after e4 c5 Nc3
- Why: The move list ends with White's d4, so Black is to move (the line starts with Black's ...cxd4).

## U116

### U116.e3 · Position · source course

- Before: pawns a3 b2 d4 f3 h3. Black
- After: pawns a3 b2 d4 f2 f3 h3. Black
- Why: The piece list left out the white pawn f2 that the FEN of the same Position has; the line 2.fxe3 needs it.

## U117

### U117.e1 · Position · source course

- Before: pawns a3, b2, f4, h2
- After: pawns a3, b2, f4, g3, h2
- Why: 1.g4+ needs a white g-pawn; it was missing from the list.

## U123

### U123.e72 · Position · source course

- Before: pawns a7, f5, g7, h6. White to move.
- After: pawns a7, f5, g7, h6. Black to move.
- Why: The line starts with Black's 1...Qa5+, so Black is to move.

## U127

### U127.e50 · Line · source course

- Before: 1.Kf2+ 2.Qxb3 Ng5+ 3.hxg5 Qh8#.
- After: 1...Kf2+ 2.Qxb3 Ng5+ 3.hxg5 Qh8#.
- Why: Black is to move, so the first move is 1...Kf2+ (a discovered check from the rook b3).

### U127.e51 · Position · source course

- Before: pawns a6, b4, e6, f5, g6, h7. White to move.
- After: pawns a6, b4, e6, f5, g6, h7. Black to move.
- Why: The line starts with Black's 1...f4, so Black is to move.

## U131

### U131.e13 · Position · source course

- Before: Kc1, Rd1, Qb5, Be3
- After: Kc1, Rd1, Qb5, Bd7
- Why: The bishop on e3 cannot reach c6. The lecture says the bishop check on c6 opens the d-file for the rook, so the bishop stands on d7; then every line is legal.

### U131.e13 · Line · source course

- Before: then 2.Qxc6+ Kb8 3.Qxc7+ Ka8 4.Qc8#
- After: then 2.Qxc6+ Kb8 3.Rxd8+ Qxd8 4.Qb7#
- Why: 3.Qxc7+ would lose the queen to 3...Kxc7. Stockfish: after 2.Qxc6+ Kb8 the mate is 3.Rxd8+ Qxd8 4.Qb7# (still mate in four, as the lecture's limit says).

## U142

### U142.e3 · Position · source course

- Before: and the pawns on d4 and f4 both defend it.
- After: and the pawns on d4 and f4 both defend it. FEN r2q1rk1/pb1nbppp/1p3n2/2ppN1B1/3P1P2/2N1P3/PP4PP/2RQKB1R w K - 0 11
- Why: The square names in the last sentence were being read as extra pieces on the board; the exact position from the game is added as a FEN. Checked against the game score (PGN).

## U145

### U145.e16 · Position · source course

- Before: pawns a6, b5, e4, f7, g7, h7;
- After: pawns a6, b5, e4, f6, f7, h7;
- Why: The text says Black's f-pawns are doubled on f7 and f6, and the line needs it (32...Kg7, 34.Qxf6+). The list had a pawn on g7 instead of f6.

### U145.e12 · Position · source course

- Before: The same game, after 35...R8d7. White: Ke3, Rh2, Rf1, Be4, pawns b4, c5, e5, g3. Black: Kf8, Rd8, Rd7, Ba8,
- After: The same game, after 35...Rb7. White: Ke3, Rh2, Rf1, Be4, pawns b4, c5, e5, g3. Black: Kf8, Rd8, Rb7, Ba8,
- Why: With rooks on d8 and d7 the line's 36...R8d7 and 38...Rxb4 cannot be played. With the second rook on b7 the whole line is legal: R8d7 then names the d8 rook, and the b7 rook takes on b4.

### U145.e12 · Line · source course

- Before: 36.Rh7 R8d7
- After: 36.Rxh7 R8d7
- Why: The rook takes the pawn on h7.

### U145.e16 · Line · source course

- Before: The alternative for Black at move 26 was 26...Bd7, which keeps one piece on g6.
- After: The game move 26...Nd5 was already Black's best try (Stockfish); 26...Qxd6 27.Qxd6 only loses more.
- Why: 26...Bd7 cannot be played: the bishop on b7 does not reach d7. Stockfish rates 26...Nd5 (the game move) best and 26...Qxd6 worse.

### U145.e7 · Position · source course

- Before: pawns a4, b4, e4
- After: pawns a4, b3, e4
- Why: 22.b4 is the first move of the Line, so the pawn stands on b3 before it.

### U145.e13 · Position · source course

- Before: Black: Kg8, Ra8
- After: Black: Kh8, Ra8
- Why: The Position says 'after 12...Kh8', and 16...Rg8 needs g8 empty, so the king is on h8.

## U146

### U146.e9 · Position · source course

- Before: pawns a3, b2, d4, e3, f4, g2, h2.
- After: pawns a3, b2, c4, d4, e3, f4, g2, h2.
- Why: 15.c5 needs a white pawn on c4; it was missing from the list. Checked against the game score (PGN).

### U146.e9 · Position · source course

- Before: pawns a7, c5, e4, e6,
- After: pawns a7, b6, c6, e4, e6,
- Why: 15...bxc5 needs a black pawn on b6, and Black's c-pawn stands on c6 (it goes to c5 on move 20). Checked against the game score (PGN).

## U148

### U148.e5 · Position · source course

- Before: Ne5, pawns a6, b7, f7, g6, h7;
- After: Ne5, pawns a6, b7, d5, f7, g6, h7;
- Why: The list left out the black pawn d5, which plays 39...dxe4 in the line and is on the board in Example 8 of U206 (the same game). With it each side has 19 points, as the text says.

### U148.e3 · Position · source course

- Before: Nb1, Nf3, pawns a2, b2, d4
- After: Nb1, Nf3, Be6, pawns a2, b2, d4
- Why: After 10.Bxe6 the white bishop stands on e6 (the line starts 10...fxe6); it was missing from the list.

### U148.e3 · Position · source course

- Before: pawns a7, b7, c7, e6, g7, h7
- After: pawns a7, b7, c7, f7, g7, h7
- Why: The black pawn that recaptures on e6 is still on f7 (10...fxe6).

### U148.e4 · Position · source course

- Before: Ne4, pawns a2, f2, g2, h3
- After: Ne4, pawns a2, c4, f2, g2, h3
- Why: 26.c5 needs a white pawn on c4; it was missing from the list.

### U148.e4 · Position · source course

- Before: Qc6, Bc5, Nd4
- After: Qc6, Bd6, Nd4
- Why: 26...Bxc5 needs the black bishop off c5 before the pawn arrives; it stands on d6, and then the whole line is legal.

### U148.e6 · Position · source course

- Before: White Kf1, Qc2, Re1, Re5, Bc1, Nc3, pawns a2, b2, d4, f2, g2, h2; Black Kg8, Qa5, Bb5, Rc8, Rd8, Nf6, pawns a7, b7, e6, f7, g7, h6;
- After: White Kg1, Qc2, Rd1, Re5, Ne2, pawns a2, b2, d4, f2, g2, h2; Black Kg8, Qb6, Rc8, Rd8, Ne7, pawns a7, c6, e6, f7, g7, h6;
- Why: Several pieces were on the wrong squares (the king on f1, a bishop on c1, a knight on c3, the black queen on a5 and the bishop on b5), so 23...Rd5 24.Rxd5 cxd5 could not be played. The pieces are now as in the game after 23.Ne2. Checked against the game score (PGN).

## U150

### U150.e3 · Position · source course

- Before: White to move. White's d4 pawn is isolated and passed,
- After: White to move after 1.Nf3 Nf6 2.c4 c5 3.Nc3 Nc6 4.e3 e6 5.d4 d5 6.cxd5 Nxd5 7.Bd3 cxd4 8.exd4 Be7 9.O-O O-O 10.Re1 Nf6 11.Bg5 Nb4 12.Bb1 b6 13.Ne5 Bb7. White's d4 pawn is isolated and passed,
- Why: The board is the position after 13...Bb7, but the line started again from move 1, so the first move of the line did not fit the board (the app asked for 1.Nf3). The first thirteen moves now lead to the board, and the line starts at move 14.

### U150.e3 · Line · source course

- Before: 1.Nf3 Nf6 2.c4 c5 3.Nc3 Nc6 4.e3 e6 5.d4 d5 6.cxd5 Nxd5 7.Bd3 cxd4 8.exd4 Be7 9.O-O O-O 10.Re1 Nf6 11.Bg5 Nb4 12.Bb1 b6 13.Ne5 Bb7 14.Re3
- After: 14.Re3
- Why: The moves 1 to 13 moved to the Position, where they lead to the board.

### U150.e4 · Position · source course

- Before: White Kg1, Qg4, Rc1,
- After: The Line gives the whole game from the starting position (FEN rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1). After 19...Qd6: White Kg1, Qg4, Rc1,
- Why: The Position described the board after 19...Qd6, but the Line starts at move 1, so the board now starts from the initial position.

## U151

### U151.e3 · Position · source course

- Before: White Ke1, Qf3, Ra1, Rh1, Bd3,
- After: White Ke1, Qf3, Ra1, Rh1, Bc1, Bd3,
- Why: White's dark-squared bishop (11.Bd2, 16.Bc3) was missing from the list.

### U151.e3 · Position · source course

- Before: Black Ke8, Qd8, Ra8, Rf8,
- After: Black Kg8, Qd8, Ra8, Rf8,
- Why: Black has castled: with the king on e8, 13...Qe8 cannot be played and 25.Qh8 would not be mate. With the king on g8 the whole game is legal and ends in mate.

### U151.e4 · Position · source course

- Before: White Ke1, Qf3, Ra1, Rh1, Bd3,
- After: White Ke1, Qf3, Ra1, Rh1, Bc1, Bd3,
- Why: White's dark-squared bishop (12.Bd2) was missing from the list.

### U151.e4 · Position · source course

- Before: Black Ke8, Qd8, Ra8, Rf8,
- After: Black Kg8, Qd8, Ra8, Rf8,
- Why: Black has castled (the same game as Example 3).

### U151.e4 · Position · source course

- Before: pawns a7, b6, c7, d5, e6, f7, g6, h7;
- After: pawns a7, b6, c7, d5, e6, f7, g7, h7;
- Why: The line plays 9...g6, so the pawn is still on g7 in the diagram.

## U152

### U152.e5 · Position · source course

- Before: pawns a7, b7, c6, d5, e6, f7, g7;
- After: pawns a7, b7, c6, d5, e6, f7, g7, h7;
- Why: The black h pawn was missing from the list; the line needs it (19...hxg6, 27...Kh7).

## U156

### U156.e3 · Position · source course

- Before: pawns b3, c2, e4, g3, h3
- After: pawns b3, c2, e4, f2, g3, h3
- Why: 27.f4 needs a white f-pawn; it was missing from the list.

### U156.e3 · Position · source course

- Before: Rc6, Qc8
- After: Rc6, Qb8
- Why: With the queen on c8, 29...Rc8 is impossible; the queen stands on b8 (40...Qb4 and the rest are then legal).

## U158

### U158.e8 · Line · source course

- Before: 49...Rxf5 50.Rxg7+ Kxg7 51.Rxf5 and Black resigned.
- After: 50.Rxg7+ Kxg7 51.Rxf5 and Black resigned (49...Rxf5 had just taken the queen).
- Why: The board is already the position after 49...Rxf5, so the line starts with White's 50.Rxg7+ (the app read 49...Rxf5 as a white move).

### U158.e6 · Position · source course

- Before: White: Kg5, Rd1, Bd5, pawn g5.
- After: White: Kh5, Rd1, Bb5, pawn g5.
- Why: King and pawn were both listed on g5 (96.Kh6 shows the king on h5), and with the bishop on d5 91.Rd8 is blocked; from b5 the bishop goes to a4 on move 93 as in the game.

## U159

### U159.e8 · Position · source course

- Before: White Ke1, Qd1, Ra1,
- After: The Line gives the whole game from the starting position (FEN rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1). After 6.Be2: White Ke1, Qd1, Ra1,
- Why: The Position described the board after 6.Be2, but the Line starts at move 1, so the board now starts from the initial position.

### U159.e7 · Position · source course

- Before: White Kg1, Qd2, Re1,
- After: The Line gives the whole game from the starting position (FEN rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1). After 23.Ng3 the position is: White Kg1, Qd2, Re1,
- Why: The Position described a later board, but the Line starts at move 1, so the board now starts from the initial position.

## U162

### U162.e3 · Position · source course

- Before: pawns a7, b7, d5, e7
- After: pawns a7, b7, c5, d5, e7
- Why: 5.dxc5 needs a black pawn on c5; it was missing from the list.

### U162.e6 · Position · source course

- Before: pawns a7, b7, d5, g7, h7
- After: pawns a7, b7, g7, h7
- Why: With a black pawn on d5 the queen b3 cannot reach e6 (16.Qxe6+).

## U165

### U165.e1 · Position · source course

- Before: White: Kh4, Rc3, pawns b5, d4, e3, f4, g4.
- After: White: Kh4, Rc3, pawns b5, d4, e3, f3, g4.
- Why: With the white pawn on f4, 54.fxg4 is impossible (an f4 pawn takes on e5 or g5). The pawn stands on f3, and then the whole line is legal.

## U168

### U168.e10 · Line · source course

- Before: 3.Bd1 Rxd1 mate.
- After: 3.Qc1 Rxc1+ 4.Rd1 Rxd1 mate.
- Why: White has no bishop. The check is blocked by the queen, 3.Qc1, and then 3...Rxc1+ 4.Rd1 Rxd1 is mate.

### U168.e19 · Position · source course

- Before: pawns a7, b7, d5, e6, f7, g7, h7;
- After: pawns a7, b7, d5, f7, g7, h7;
- Why: Black's e-pawn is already gone (it took on d5), so no pawn stands on e6 and the bishop c8 can go to g4 and e6 as in the game; with this the whole game score is legal. Checked against the game score (PGN).

### U168.e20 · Position · source course

- Before: Nd7, pawns a7, c6, c7, d6, f7, g6, h7; White to move after 8.e5 Nd7,
- After: Nf6, pawns a7, c6, d6, e7, f7, g6, h7; White to move before 8.e5 Nd7,
- Why: The line starts with 8.e5 Nd7 and 9.exd6 exd6, so the knight is still on f6, Black still has the e7 pawn and there is no pawn on c7 (the c-pawn is on c6). With this the whole game score is legal. Checked against the game score (PGN).

### U168.e22 · Position · source course

- Before: White Ke1, Qd1, Ra1, Rh1, Bf1, Nc3, Nb6, pawns a2, b2, c2, e4, f2, g2, h2; Black Ke8, Qd8, Ra8, Rh8, Bc8, Be7, Nc6, pawns a6, b7, d6, e5, f7, g7, h7;
- After: White Ke1, Qd1, Ra1, Rh1, Bc4, Nb6, Nd5, pawns a2, b2, c3, e4, f2, g2, h2; Black Kg8, Qd8, Rb8, Rf8, Be6, Be7, Nc6, pawns a6, b7, d6, e5, f7, g7, h7;
- Why: The list did not match the position after 15...O-O (it had Black uncastled, the white bishop on f1 and no knight on d5), so 16.O-O and 22...Bxd5 could not be played. The pieces are now as in the game. Checked against the game score (PGN).

## U170

### U170.e4 · Position · source course

- Before: pawns c6, d5, f6, h5. White to move after
- After: pawns c6, d5, f6, h5. Black to move after
- Why: The move list ends with White's Rxf7, so Black is to move (the line starts with Black's ...Qf5).

## U172

### U172.e2 · Line · source course

- Before: exf5 27.Rxf5 Nh7 28.Rcf1 Qd8 29.Qg3 Re7 30.h4 Rbb7 31.e6 Rbc7 32.Qe5 Qe8 33.a4 Qd8 34.R1f2 Qe8 35.R2f3 Qd8 36.Bd3 Qe8 37.Qe4 Nf6 38.Rxf6 gxf6 39.Rxf6 and Black resigned.
- After: and the pawn e6 cannot take, because the bishop c4 pins it to the king g8. The f-file opens one move later with Bxe6 or fxe6 (Stockfish: White about three points up).
- Why: The game score is impossible from its first reply: 26...exf5 is illegal because the bishop c4 pins the pawn e6 to the king g8, and 27...Nh7 puts a knight on h7 where one already stands. The idea of the example (f5 opens the f-file) is kept with the engine-checked reason.

## U173

### U173.e8 · Position · source course

- Before: White Kc1, Qd1, Ra1, Rh1,
- After: White Kg1, Qd1, Ra1, Rf1,
- Why: White has castled short: the line plays 14.Rfd1, which needs a rook on f1.

### U173.e8 · Line · source course

- Before: 26.Ra1 Bf7
- After: 26.Rac1 Bf7
- Why: The rook is already on a1; the move that fits is 26.Rac1.

## U185

### U185.e21 · Position · source course

- Before: Black Ke8, Qc7, Ra8, Rf8,
- After: Black Kg8, Qc7, Ra8, Rf8,
- Why: Black has castled: Bxh7+ is a check only with the king on g8, and 13...Rfe8 needs e8 to be empty.

### U185.e21 · Position · source course

- Before: White Ke1, Qd1,
- After: White Kg1, Qd1,
- Why: White had castled too: 22.Re1 in the game needs the king off e1. With the king on g1 the whole game score, with the mate, is legal. Checked against the game score (PGN).

## U189

### U189.e1 · Position · source course

- Before: pawns a7 b6 d5 e6 f5 g7 h6. Black to move.
- After: pawns a7 b6 d5 e6 f5 g7 h6. White to move.
- Why: The line starts with White's 26.Qc1, so White is to move.

## U190

### U190.e9 · Position · source course

- Before: White Ke1, Qc2, Rd1, Rf1,
- After: White Kg1, Qc2, Rd1, Rf1,
- Why: White has castled: the line plays 16.Kg2, which needs the king on g1.

### U190.e9 · Position · source course

- Before: pawns b3, c4, d4, e2,
- After: pawns a2, b3, c4, d4, e2,
- Why: The white a-pawn was missing from the list. Checked against the game score (PGN).

### U190.e9 · Position · source course

- Before: Qh5, Rf8, Bc8,
- After: Qh5, Ra8, Rf8, Bc8, Be7,
- Why: Black still has the rook a8 and the dark-squared bishop on e7 (16...Bb4 is played with it); both were missing, so the game could not go on. With them the whole game score is legal. Checked against the game score (PGN).

## U192

### U192.e7 · Line · source course

- Before: 1.h3+ Kxg3 2.Rd3+ Qf3 3.Rxf3#. The pawn checks on h3, the king takes the pawn on g3, and the rook checks on d3.
- After: 1.h3+ Kf3 2.Rd3+ Ke4 3.Re3#. The pawn checks on h3, the king cannot take the pawn on g3 (the f2 pawn guards it) and goes to f3, and the rook checks on d3 and mates on e3.
- Why: 1...Kxg3 is illegal because the pawn f2 guards g3. Stockfish gives mate in three with 1.h3+ Kf3 2.Rd3+ Ke4 3.Re3 mate.

## U193

### U193.e10 · Position · source course

- Before: 22.Rf3 Qxf3 23.gxf3 Bxc3 24.Rxd8 Rxd8 25.f4.
- After: 22.Rf3 Qxf3 23.gxf3 Bxc3 24.Rxd8 Rxd8 25.f4. FEN 3r4/pp3k2/2p1n1pp/P7/1PQ2P2/2b5/5P1P/6K1 b - - 0 25
- Why: The Position gave only the last moves, so no board could be built for the Line; the exact position after 25.f4 is added from the game. Checked against the game score (PGN).

## U205

### U205.e1 · Line · source course

- Before: 1.Kh6 Rc8 2.g7. Black must keep the king on g8, because 2...Kf7 allows 3.g8=Q, and the pawn on g7 cannot be taken while the white king on h6 defends it.
- After: 1.Kh6 Rd8 2.g7. Black must keep the king on g8, because if the king ever leaves, the pawn queens on g8. Here it cannot even move: f7 is covered by the rook c7, f8 and h8 by the pawn, and the pawn on g7 cannot be taken while the white king on h6 defends it.
- Why: 1...Rc8 would let White take the rook (2.Rxc8+). And 2...Kf7 is not a legal move, because the rook c7 covers f7. A waiting move such as 1...Rd8 keeps the idea of the example; Stockfish rates the position a draw with best play.

## U206

### U206.e8 · Position · source course

- Before: White to move, 14 points each.
- After: Black to move, 14 points each.
- Why: The knight is still on e5, so the line must start with Black's 29...Nc6 before 30.Nxc6 (there is nothing on c6 to take otherwise).

### U206.e8 · Line · source course

- Before: 30.Nxc6 Rc8 31.Rc5
- After: 29...Nc6 30.Nxc6 Rc8 31.Rc5
- Why: The move 29...Nc6 was missing: 30.Nxc6 takes that knight (see U148 Example 5, the same game).

### U206.e7 · Position · source course

- Before: White Kc3, Rd2, Na4, Bd3,
- After: White Kc3, Rd1, Na4, Bd3,
- Why: The line plays 28.Rd2, so the rook is still on d1 (the text also speaks of 'the rook on d1').

### U206.e7 · Position · source course

- Before: Black Kg8, Re7, Bf5, Ng3,
- After: Black Kg8, Re7, Bg4, Ng3,
- Why: The line plays 27...Bf5, so the bishop is not on f5 yet. The source does not say where it came from; g4 (attacking the rook d1, which then steps to d2) fits the moves.

### U206.e10 · Position · source course

- Before: White: Kd6, pawn c6.
- After: White: Kd6, pawn c5.
- Why: 3.c6 is the first move of the Line, so the pawn stands on c5.

## U207

### U207.e8 · Position · source course

- Before: Black: Kf6, Bb6.
- After: Black: Kf6, Bd4.
- Why: The bishop on b6 could simply be taken by the a5 pawn. On d4 the line 1.Kf3 Bc5 2.Ke2 is legal and the tablebase confirms the win.

## U211

### U211.e10 · Position · source course

- Before: White to move, after 1...Ke6 2.f7.
- After: Black to move, after 1...Ke6 2.f7.
- Why: After 2.f7 it is Black's move, and the line starts with 2...Rc6.

### U211.e16 · Position · source course

- Before: Black: Kd5, pawn c4.
- After: Black: Kd4, pawn c4.
- Why: With the black king on d5, 3.Kc6 would put the kings side by side; from d4 the line 3...Kd3 ... 6...Kd2 is legal.

## U213

### U213.e3 · Line · source course

- Before: 7.Qh2#
- After: 7.Qg2#
- Why: After 6...Kg1 the queen on h2 would not give mate (the king takes nothing, but f1 is free); the mate is 7.Qg2, with the king g3 guarding the queen.

## U216

### U216.e8 · Position · source course

- Before: White: Ka4, Rc2, pawn b4. Black: Kd5, Rb8. Black to move. The same position as EXAMPLE 1.
- After: White: Ka4, Rc2, pawn b4. Black: Kd5, Ra8. White to move. The position of EXAMPLE 1 after 7...Ra8+.
- Why: The line starts with White's 8.Kb3 and then 8...Rb8, so the black rook cannot already be on b8. It is the position after 7...Ra8+ of the first example of this game (the same game, the later moves).

### U216.e1 · Position · source course

- Before: rook a8;
- After: rook a7;
- Why: With the white rook on a8 the black king e8 would already be in check with White to move; the Philidor defence position has the rook on a7.

## U217

### U217.e6 · Position · source course

- Before: White: Ra8, Kf5
- After: White: Ra7, Kf5
- Why: 5.Re7 cannot be played from a8; the rook stands on a7, behind which the a6 pawn waits.

## U221

### U221.e1 · Idea · source course

- Before: The lecture gives rook a8 as the winning move in this kind of position: the king loses the back rank and the knight is lost.
- After: The lecture gives rook a8 as the winning move in this kind of position: the king loses the back rank and the knight is lost. Correction from the tablebase: in this exact position 1.Ra8+ only draws; the win starts with 1.Rd1 (or 1.Ke6), keeping the knight away from the king first.
- Why: Tablebase: 1.Ra8+ is a draw here, 1.Rd1 wins.

### U221.e2 · Idea · source course

- Before: Every square the knight takes is covered. The king and the rook take turns, and the knight runs out of squares.
- After: Every square the knight takes is covered. The king and the rook take turns, and the knight runs out of squares. (Tablebase: in this exact position 1.Ra8+ draws with best defence; 1.Rd1 is the winning move.)
- Why: Tablebase: 1.Ra8+ is a draw here, 1.Rd1 wins.

### U221.e5 · Line · source course

- Before: 1.Rf2 Kg7 2.Rc2, and the rook cuts the c file and attacks the knight.
- After: 1.Rf2 Kg7 2.Rc2, and the rook cuts the c file and attacks the knight. (Tablebase: 1.Rf2 only draws with best defence; the winning move is 1.Rf7+, driving the king away from the knight first.)
- Why: Tablebase: 1.Rf2 draws, 1.Rf7+ wins.

### U221.e6 · Line · source course

- Before: 1.Rf2 Kg7 2.Rc2 Kf6 3.Rxc7, and the rook takes the knight.
- After: 1.Rf2 Kg7 2.Rc2 Kf6 3.Rxc7, and the rook takes the knight. (Tablebase: Black can hold after 1.Rf2 by keeping the knight next to its king; 1.Rf7+ is the winning move.)
- Why: Tablebase: 1.Rf2 draws, 1.Rf7+ wins; the knight is lost only after Black's weak 2...Kf6.

### U221.e8 · Line · source course

- Before: 1.Rd7 Bc3 2.Rd8, and it is mate again.
- After: 1.Rd8#, at once: the bishop on b2 cannot come back to the eighth rank to block.
- Why: Tablebase/engine: 1.Rd8 is mate in one here; 1.Rd7 wastes the mate.

## U223

### U223.e13 · Position · source course

- Before: Black: Kg8, Ra8, Qg6, Ne6,
- After: Black: Kg8, Ra8, Qg6, Nf6,
- Why: A knight on e6 cannot take on e4. With the knight on f6 the line is legal: 2...Nxe4 3.b4 Nc3 hits the rook d1 and the pawn a4, as the text says.

### U223.e14 · Position · source course

- Before: Black: Kg8, Ra8, Qg6, Ne6,
- After: Black: Kg8, Ra8, Qg6, Nf6,
- Why: Same position as Example 13: the knight stands on f6, not e6 (from e6 it cannot take on e4).

### U223.e14 · Line · source course

- Before: 4.Rd3 5.Nxa4 6.Ra3 7.Nb6 8.Ne5 9.Kf8 10.Nd3,
- After: 4.Rd3 Nxa4 5.Ra3 Nb6 6.Ne5 Kf8 7.Nd3,
- Why: The move numbers counted every half-move as a new move. Written in pairs the same moves are 4.Rd3 Nxa4 5.Ra3 Nb6 6.Ne5 Kf8 7.Nd3, all legal.

### U223.e7 · Line · source course

- Before: Bd7 Qe7 Qxe7 Nxe7 g5 hxg5 hxg5 Nd5,
- After: Bd7 Qe7 Qxe7 Nxe7 Kg7 Nd5,
- Why: Black has no g pawn, so after Nxe7 the moves g5 hxg5 hxg5 cannot come in this order (a black move is missing and Nd5 would fall to the wrong side). With 4...Kg7 the knight reaches d5 at once, which is what the text describes; Stockfish rates it about +4.4 for White.

### U223.e8 · Line · source course

- Before: Bd7 Qe7 Qxe7 Nxe7 g5 hxg5 hxg5 Nd5 Bc6 Nxc7 Bf3 Ne8 Kh6 Nf6 Kg7 Kf2 Bd1 Nd7, and the bishop goes to f3 and the knight to d7.
- After: Bd7 Qe7 Qxe7 Nxe7 Kg7 Nd5 Bc6 Nxc7 Kf6 Kf2 Ke5 Ne6, and the queens are off, the knight has taken c7 and the white king comes to the centre.
- Why: The printed moves cannot be played from this board (Black has no g pawn, and Nd5, Bf3, Bd1 then fall to the wrong side). The corrected line keeps the moves Bd7, Qe7, the trade, Nd5, Bc6 and Nxc7 in their order and is Stockfish-checked.

## U224

### U224.e1 · Line · source course

- Before: 1...Nf5 2.Bxf5 gxf5 3.Kg3 Rxc3+ 4.Kh4 Rf3 5.g6,
- After: 1...Nxf5+ 2.Bxf5 gxf5 3.Kh4 c5 4.dxc5 Rc6 5.Kh5 Rxc5 6.g6,
- Why: The knight takes a pawn on f5 with check, the white king already stands on g3 (so 3.Kg3 cannot be played), and there is no white piece on c3 to take. The corrected line is Stockfish's: the king walks in by h4 and h5 and the g pawn runs (White about three points up).

### U224.e5 · Line · source course

- Before: 1.hxg4 c5 2.dxc5+ Bxc5 3.Bxc5+ Kxc5 4.f5,
- After: 1.hxg4 Rh8 2.f5 gxf5 3.Rxf5,
- Why: Black has no c pawn (the c-file piece is the bishop c6), so 1...c5 cannot be played. Stockfish's line keeps the idea: the f-pawn break comes at once, 1...Rh8 2.f5 gxf5 3.Rxf5.

### U224.e12 · Position · source course

- Before: Black: Kd6, Rh8, pawns a7, b6, f7, h5. White to move, after 4...Rc8.
- After: Black: Kd6, Rc8, pawns a7, b6, f7, h5. White to move, after 4...Rc8.
- Why: The text says Black's last move was 4...Rc8, and the line plays 5...Rc7, so the rook stands on c8, not h8.

### U224.e31 · Position · source course

- Before: White: Kg1, Rb4, Rc3, Bf3, pawns b2, c5, g2.
- After: White: Kg1, Rb4, Rc3, Bf3, pawns a4, b2, c5, g2.
- Why: The line has a white a pawn (…a5, a6, 'the a pawn is passed'), which the list left out. With a pawn on a4 the moves axb4 … a5 … a6 are all legal.

### U224.e32 · Position · source course

- Before: White: Kg1, Rb4, Rc3, Bf3, pawns b2, c5, g2.
- After: White: Kg1, Rb4, Rc3, Bf3, pawns a4, b2, c5, g2.
- Why: Same position as Example 31: the white pawn on a4 was missing from the list.

### U224.e27 · Position · source course

- Before: White: Kg1, Rd7,
- After: White: Kg1, Rd1,
- Why: With the rook on d7 the black king g7 would be in check with White to move. On d1 the position is legal and the whole line of this example and of the next one (which uses the same position) can be played; on d8 it would block 3...Rf8.

## U225

### U225.e1 · Position · source course

- Before: Black: Kf7, Ne5,
- After: Black: Kf7, Nf5,
- Why: 2...Nxd4 needs a knight that reaches d4; from e5 it cannot, from f5 it can.

### U225.e2 · Position · source course

- Before: Black: Kf7, Ne5,
- After: Black: Kf7, Nf5,
- Why: As in Example 1: the knight stands on f5 so that 2...Nxd4 is legal.

## U229

### U229.e23 · Position · source course

- Before: Bf1, Nd4, pawns a2
- After: Bf1, Nb1, Nd4, pawns a2
- Why: 5.Nc3 needs the knight on b1; it was missing from the list.

## U231

### U231.e4 · Line · source course

- Before: 4.Qd6#. The knight is given on f5, the rook checks on g1, and the queen mates on d6.
- After: 4.Qd6+ Kf7 5.Qf6#. The knight is given on f5, the rook checks on g1, and the queen checks on d6 and mates on f6.
- Why: 4.Qd6+ is not mate: the king goes to f7. Stockfish: 4.Qd6+ Kf7 5.Qf6 mate.

## U232

### U232.e5 · Position · source course

- Before: Capablanca led and a draw was enough for him.
- After: Capablanca led and a draw was enough for him. The Line starts from the starting position (FEN rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1).
- Why: The Position named no board, but the Line plays the opening from move 1.

## U233

### U233.e3 · Position · source course

- Before: Black to move after 1.e4 d5 2.exd5 Qxd5 3.Nc3 Qa5.
- After: White to move after 1.e4 d5 2.exd5 Qxd5 3.Nc3 Qa5.
- Why: After 3...Qa5 it is White's move; the line starts with 4.d4.

### U233.e4 · Position · source course

- Before: Black to move after 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O.
- After: White to move after 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O.
- Why: After 5...O-O it is White's move; the line starts with 6.Nf3.

## U234

### U234.e2 · Position · source course

- Before: Bc1, Bf1, Nc3, Ng1, pawns a2, b2, c2, d2, e4, f2, g2, h2. Black: Ke8, Qd8, Ra8, Rh8, Bc8, Bf8, Nb8, Ng8, pawns a7, b7, c7, d7, e5, f7, g7, h7. White to move after 1.e4 e5 2.Nc3.
- After: Bc1, Bf1, Nb1, Ng1, pawns a2, b2, c2, d2, e4, f2, g2, h2. Black: Ke8, Qd8, Ra8, Rh8, Bc8, Bf8, Nb8, Ng8, pawns a7, b7, c7, d7, e5, f7, g7, h7. White to move after 1.e4 e5.
- Why: The line compares White's second moves 2.Nf3 and 2.Nc3, so the board is the one after 1.e4 e5 with the knight still on b1 (with the knight already on c3, 2.Nc3 could not be played and it would be Black's move).
