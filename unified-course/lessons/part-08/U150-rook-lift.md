# U150 · Rook lifts and rook pivots

*Part 8: Pieces and squares (positional play)*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U035](../part-04/U035-xray.md) The X-ray, [U051](../part-04/U051-back-rank.md) The back rank, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U116](../part-07/U116-calc-eval-one.md) Calculation and evaluation are one skill, [U130](../part-07/U130-targets-first.md) Targets before moves; dream the final position first, [U142](U142-outposts.md) Outposts: the knight's permanent home, [U144](U144-bishop-pair.md) The bishop pair, and how to play against it

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *isolated pawn* → [U166](../part-09/U166-isolated-pawn.md).

**Merges 5 source lessons:** C5 L163 *The Rook Lift*; C4 L2 *The Rook That Joins The Attack*; C4 L74 *Take The C5 Pawn With The Rook*; C6 L57 *Pivot The Rook Across The Fourth Rank*; C6 L100 *Pivot The Rook Between Defence And Attack*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The rook lift (course 5, lecture 163)

1. THE ROOK LEAVES THE BACK RANK: it goes to the third rank and then turns to the side of his king. THE THIRD RANK IS THE ROAD: when that rank is clear, the rook passes to the h file or the g file (check if the third rank is clear; look at the third rank, bring the rook to it, turn the rook to his king's file). THE LIFT IS ONE MOVE: the rook goes up first, and the check comes one move later (lift the rook before the final check). IT ADDS A THIRD ATTACKER: your queen and bishop need one more piece, and the rook is the one (count your attackers on his king). IT COSTS A TEMPO: the lift is quiet, so your attack must be strong enough to wait. THE MATE IS OFTEN ON H7 OR G7: the lifted rook arrives next to his king and mates there (mate with the piece that arrives last). SACRIFICES OFTEN COME FIRST: the lift often follows a check or a queen sacrifice. Use: when the third rank is empty; when your queen and bishop already attack his king; when his h pawn has moved; when you need one more attacker. Limit: a rook lift that meets a check on the back rank loses the game; check your own king first. `[C5 L163]`

## A game: counting moves and guards in a rook-lift attack (course 4, lecture 2)

2. At move 14 White chose between 14.Re3, taking the rook off the e-file to the third rank, and 14.Re2 or 14.Bxf6, which leave the rook where it is. The criterion is a count of the moves each candidate needs to reach the attack: from e3 the rook reaches g3 in one move, from e1 it needs two, and g3 is the square from which it joins the g-file; count the moves a piece saves before you decide the square is too far away. AN ISOLATED PAWN IS A PRICE PAID FOR SQUARES: with no c- or e-pawn beside your d4 pawn, the squares e5 and c5 belong to your pieces; count them and post a knight on e5 before you spend a move defending the pawn (White played 13.Ne5 and left d4 alone). A ROOK LIFT IS A COUNT OF MOVES: from e3 the rook reaches g3 in one move along the third rank, from e1 it needs two; count the moves the candidate saves, and count the rank it must cross: the third rank was empty, which is why 14.Re3 worked and 14.Re2 did not. WHEN HE ANSWERS YOUR THREAT WITH A PAWN MOVE, COUNT THAT PAWN: 14...g6 stopped the Bxh7 sacrifice and put a pawn on g6 with two defenders, h7 and f7; after 16.Bh6 left g5, three White pieces attacked it, the bishop on b1, the knight on e5 and the rook on g3; three against two is the count that pays for a double sacrifice. A SACRIFICE IS PAID FOR BY THE LINE IT OPENS: 18.Nxg6 hxg6 19.Bxg6 fxg6 took both defenders off g6 and left a Black pawn there that three White pieces attacked; two pieces went for two pawns, and the open g-file and b1-h7 diagonal were the goods; count the lines, not the material. THE QUEEN JOINS LAST, ON A LINE THAT IS ALREADY CLEAR: 20.Qb1 aims along b1-c2-d3-e4-f5 at g6, and it is legal because 12.Bb1 had emptied d3; count the empty squares between the queen and its target. COUNT THE GUARDS ON THE SQUARE YOU LAND ON: 26.Qxg7 is mate because the queen on g7 is defended by the rook on g3, and the rook's file is clear only once the queen has left g6; count the guard before the last capture, and check the file the guard needs. Use: when you have an isolated pawn, count the squares it frees and put a knight on e5 before you defend the pawn; when your rook is on the first rank and the attack is on the third, count the moves from each square and take the long way only if the short way is blocked; when his pawn move stops your sacrifice, count that pawn's attackers and defenders (the pawn that saves him is often the pawn you can take); before the last capture, count the guards on the square you land on, since a queen on g7 is mate only if something defends her. Limit: the count assumes your pieces can reach the attack; it fails when his pawn sits on e5, because the outpost is his, your knight has no square, and the rook lift has no target; Black's pawn on e5 in a French or a Nimzo chain is the type, and there the isolated pawn is only weak. `[C4 L2]`

## A game: taking on c5 when the knight is protected (course 4, lecture 74, Sosonko-Hansen)

3. At move 28, after 27...bxc5, White chose 28.Rxc5, taking the c5 pawn with the rook, instead of 28.Rc2, keeping the rook on the c-file. The criterion is the protection of the knight on e6: take when the bishop on h3 covers e6 and both Black rooks are tied to the e-file; if the knight is not protected or a rook can take e6 without loss, do not take. THE KNIGHT ON e6 IS PROTECTED: the bishop on h3 covers e6; 28...Rxe6 29.Bxe6 wins the rook. BOTH BLACK ROOKS ARE ON THE e-FILE: the rooks on e7 and e8 must recapture; each recapture loses material (count the rooks on the e-file before you take). THE c5 PAWN IS FREE: 28.Rxc5 wins the pawn and attacks the knight on d5. THE ROOKS COME OFF: 28...Rxe6 29.Bxe6 Rxe6 30.Rxe6 leaves White with the only rook and a winning position (after Rxc5, meet ...Rxe6 with Bxe6 and Rxe6). THE QUEEN CHECK DOES NOT SAVE BLACK: 30...Qd4+ 31.Qf2 Qd1+ 32.Re1 Qd3 33.Re8+ wins. IF THE KNIGHT IS NOT PROTECTED, WAIT: 28.Rc2 Rxe6 29.Bxe6 Rxe6 30.Rxe6 Qd4+ leaves Black the c5 pawn and counterplay (if the knight is loose, keep the rook on c2 and improve the bishop). Take the c5 pawn when the knight on e6 is protected by a bishop. Limit: the capture fails when the knight on e6 is not protected or a Black rook can take e6 without being recaptured; then Rxc5 loses a rook for a pawn. `[C4 L74]`

## A game: the rook pivot to the g-file (course 6, lecture 57)

4. The Caro-Kann trade on d5 gives White an isolated queen's pawn, and the lecture says this is a good version of it (take the pawn that gives him the isolated pawn). 7...dxc4 releases the bishop on c8 too early; the lecture says ...O-O first was better (7...dxc4 helps White). White wraps around d5 with Nb6, Bb3 and Ne5, and the bishop on d5 is preserved (put your pieces on the squares round the blockading square; Nb6, Bb3 and Ne5 aim at d5 and h7). Qh5 and Bg3 build the attack, and h4 is the plan the lecture prefers over f4 (choose the pawn move that does not block your bishop; h4 is better than f4 while the bishop is on g5). Rd4 is the pivot: the rook goes to the fourth rank and then to g4, where it joins the attack (bring the rook to the fourth rank; turn the rook to the file of his king; Rd4 and Rg4 put the rook on the g file). Rxg7 decides the game: the x-ray on the queen makes the sacrifice work (Rxg7 wins because the queens face each other on the g file). Use: when the fourth rank is open for your rook; when his king has castled short and your rook can turn; when the queens stand on the same file. Limit: the pivot needs a square on the fourth rank that his pawns cannot take; if a pawn can hit the rook on d4 and the file behind it is closed, the rook only loses time. `[C6 L57]`

## A game: one rook on two files (course 6, lecture 100)

5. 11...c6 12...Ne4 12...Nxc3 13.Bxc3 13...Bd6 keep the pressure on d4 (13...Bd6 is the move, the bishop hits d4 and h2; put pressure on the pawn in front of his king; trade the knight that defends that pawn). 16...Bf8 17...Rc8 and 18...Rc7 put the rook on the c-file. 20.Nb1 20...Bc8 21.Ba3 21...Bf5 and 22...Bg7 regroup the bishops before the attack. 23...h5 and 24...Ne4 start the kingside plan; the lecture says g5 and h4 follow. 31...Qxd4 32...Rxd4 wins the d4 pawn with the queen trade (32...Rxd4 wins a pawn and forces the queen trade). 34...Rd2 35...Rd4 and 36...Rb4 make one rook work on two files: pivot the rook between defence and attack with one move (36...Rb4 pivots the rook to the b-file). 37...R2xb3 wins a second pawn, and the two to one majority decides the ending; 44...e3 makes the 2-1 majority into 2-0, says the lecture (turn the two to one majority into a win). Use: when his queen has to defend the pawn in front of her king; when one rook can work on two files; when the ending has a 2-1 majority for you. Limit: the pawn hunt is wrong if it gives him counterplay; if his bishop pair gets active and your king is open, the extra pawn costs tempi that you do not have. `[C6 L100]`

## Examples

### Example 1 · The queen takes on h7 `[C5 L163]`

```text
  Position:  White Qh6, Rg3, Bd3, Nf3, Rg1, Kh1, pawns g7 f5 f2 h2 a2. Black
             Kg8, Qd6, Rd8, Rf7, Bb6, Na5, pawns a7 h7 c5 e5 b4. White to move.
             FEN 3r2k1/p4rPp/1b1q3Q/n1p1pP2/1p6/3B1NR1/P4P1P/6RK
  Line:      1.Qxh7+ Kxh7 2.f6+ Kg8 3.Bh7+ Kxh7 4.Rh3+ Kg8 5.Rh8 mate.
  Idea:      The rook is already on the third rank, and after the sacrifices it
             goes to h3 and mates on h8.
  Source:    "Must be a quick finish here??", level 7 file, puzzle 41.
```

### Example 2 · The rook takes on g7 `[C5 L163]`

```text
  Position:  White Kh1, Qh4, Rf6, Rg3, Nd6, pawns c5 e5 b4 g2. Black Kh8, Qf8,
             Rg8, Rc7, Be6, pawns a6 b7 f7 g7 h6. White to move.
             FEN 5qrk/1pr2pp1/p2NbR1p/2P1P3/1P5Q/6RP/6P1/7K
  Line:      1.Rxg7 Rxg7 2.Rxh6+ Rh7 3.Rxh7+ Kg8 4.Rh8+ Kg7 5.Qh7 mate.
  Idea:      The rook on g3 goes up the board and then across the h file, and
             the queen mates with the king on h8.
  Source:    "Climax of attack", level 7 file, puzzle 266.
```

### Example 3 · the rook leaves the first rank `[C4 L2]`

```text
  Position:  White Kg1, Qd1, Ra1, Re1, Bb1, Bg5, Nc3, Ne5, pawns a2, b2, d4,
             f2, g2, h2; Black Kg8, Qd8, Ra8, Rf8, Be7, Bb7, Nf6, Nb4, pawns
             a7, b6, e6, f7, g7, h7; White to move after 1.Nf3 Nf6 2.c4 c5
             3.Nc3 Nc6 4.e3 e6 5.d4 d5 6.cxd5 Nxd5 7.Bd3 cxd4 8.exd4 Be7 9.O-O
             O-O 10.Re1 Nf6 11.Bg5 Nb4 12.Bb1 b6 13.Ne5 Bb7. White's d4 pawn is
             isolated and passed, and e5 belongs to his knight.
  Line:      14.Re3 g6 15.Rg3 Rc8 16.Bh6 Re8 17.a3 Nc6 18.Nxg6 hxg6 19.Bxg6
             fxg6 20.Qb1 Ne5 21.dxe5 Ne4 22.Nxe4 Kh7 23.Nf6+ Bxf6 24.Qxg6+ Kh8
             25.Bg7+ Bxg7 26.Qxg7#. The alternative 14.Re2 keeps the rook on
             the second rank, from which g3 costs two moves.
  Idea:      The rook left the e-file to join the g-file, and the pawn move
             that stopped the Bxh7 sacrifice, 14...g6, became the pawn the
             attack was aimed at.
  Source:    Raymond Keene v Anthony Miles, Hastings 1975/76, 1-0
```

### Example 4 · the sacrifice that also hits the queen `[C4 L2]`

```text
  Position:  The Line gives the whole game from the starting position (FEN
             rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1). After
             19...Qd6: White Kg1, Qg4, Rc1, Re1, Bb3, Bd2, Ne5, pawns a2, b2,
             d4, f2, g2, h2; Black Kg8, Qd6, Ra8, Rf8, Bf6, Bb5, Ne7, pawns a6,
             b7, e6, f7, g7, h7; White to move. The queen on d6 stands on a
             square the knight reaches from f7.
  Line:      1.d4 d5 2.Nf3 e6 3.c4 dxc4 4.e3 c5 5.Bxc4 a6 6.O-O Nf6 7.Bb3 cxd4
             8.exd4 Nc6 9.Nc3 Be7 10.Bg5 O-O 11.Rc1 Nd5 12.Be3 Nxc3 13.Rxc3 Nb4
             14.Ne5 Nd5 15.Rc1 Bd7 16.Qg4 Bb5 17.Bh6 Bf6 18.Rfe1 Ne7 19.Bd2 Qd6
             20.Nxf7 Rxf7 21.Rxe6 Qd7 22.Rxf6 Qxg4 23.Rxf7 Kh8 24.Rxe7 Rc8
             25.Rxc8+ Qxc8 26.d5 and Black resigned.
  Idea:      The sacrifice came with a tempo on the queen: while she stepped
             aside White took e6 and the f6 bishop, so a knight bought two
             pawns and a bishop and the e-file.
  Source:    Shakhriyar Mamedyarov v Andrei Kharlov, Russian Club Cup, 2006,
             1-0
```

### Example 5 · Rxc5 and the e-file `[C4 L74]`

```text
  Position:  White Kg1, Qe2, Rc1, Re5, Bh3, Ne6, pawns a3, b2, f4, g3, h2;
             Black Kh8, Qf6, Re7, Re8, Bb7, Nd5, pawns a7, c5, g7, h6;
             White to move, 30 points to 29.
  Line:      Rxc5 Rxe6 29.Bxe6 Rxe6 30.Rxe6 Qd4+ 31.Qf2 Qd1+ 32.Re1 Qd3
             33.Re8+ Kh7 34.Qc2
  Idea:      White took the c5 pawn; the protected knight on e6 forced the
             rooks off, and White won both.
  Source:    Gennadi Sosonko v Lars Bo Hansen, Rubinstein Memorial 1993, 1-0
```

### Example 6 · Rc2 keeps the pawn `[C4 L74]`

```text
  Position:  same as Example 1, White to move.
  Line:      Rc2 Rxe6 29.Bxe6 Rxe6 30.Rxe6 Qd4+
  Idea:      White kept the rook on c2; Black traded on e6 and kept the c5
             pawn, with a queen check for counterplay.
  Source:    Gennadi Sosonko v Lars Bo Hansen, Rubinstein Memorial 1993, 1-0
             (variation 28.Rc2)
```

### Example 7 · the rook turns to g4 `[C6 L57]`

```text
  Position:  Botvinnik-Budo, Leningrad 1938, round 8, after 20.Rd4. White has
             the king on g1, the queen on h5, the rooks on d4 and f1, the
             bishops on c2 and g3, the knight on c3, and pawns on a2, b2, e5,
             f2, g2 and h4. Black has the king on g8, the queen on c7, the
             rooks on a8 and f8, the bishops on d5 and d8, the knight on b6,
             and pawns on a7, b7, e6, f7, g7 and h6. Black to move.
  Line:      20...Qc5 21.Rg4 f5 22.exf6 Rxf6 23.Be5 Bc6 24.Rxg7+.
  Idea:      The rook goes to d4 and then to g4. The pawn on f5 does not stop
             it, and the rook lands next to the king.
  Source:    "middlegame planning games.pgn", game 92, moves as in the file.
```

### Example 8 · the x-ray decides `[C6 L57]`

```text
  Position:  Botvinnik-Budo, after 23.Be5. White has the king on g1, the queen
             on h5, the rooks on f1 and g4, the bishops on c2 and e5, the
             knight on c3, and pawns on a2, b2, f2, g2 and h4. Black has the
             king on g8, the queen on c5, the rooks on a8 and f6, the bishops
             on d5 and d8, the knight on b6, and pawns on a7, b7, e6, g7 and
             h6. Black to move.
  Line:      23...Bc6 24.Rxg7+ Kxg7 25.Bxf6+ Kxf6 26.Qxc5.
  Idea:      Rxg7 works because the bishop on f6 and the queen on c5 are both
             loose. The lecture says the x-ray on the queen is the point.
  Source:    "middlegame planning games.pgn", game 92, moves as in the file.
```

### Example 9 · the bishop goes to d6 `[C6 L100]`

```text
  Position:  Levenfish-Botvinnik, 1937 match, round 1, after 14...Bd6. White
             has the king on g1, the queen on c2, the rooks on c1 and f1, the
             bishops on c3 and g2, the knight on f3, and pawns on a2, b3, d4,
             e2, f2, g3 and h2. Black has the king on g8, the queen on d8, the
             rooks on a8 and e8, the bishops on b7 and d6, the knight on d7,
             and pawns on a7, b6, c6, d5, f7, g7 and h7. White to move.
  Line:      15.Rfe1 Nf6 16.Nd2 Bf8 17.Bb2 Rc8 18.Qd3 Rc7.
  Idea:      12...Ne4 and 12...Nxc3 put the bishop on d6. 14...Bd6 hits d4 and
             h2, and 16...Bf8 17...Rc8 bring the rook to the c-file.
  Source:    "middlegame planning games.pgn", game 83, moves as in the file.
```

### Example 10 · the rook takes on b3 `[C6 L100]`

```text
  Position:  Levenfish-Botvinnik, 1937 match, round 1, after 37...R2xb3. White
             has the king on g1, the rooks on c1 and e3, the bishop on g2, and
             pawns on a4, e2, f2, g3 and h4. Black has the king on g8, the
             rooks on b3 and b4, the bishop on f5, and pawns on a7, b6, e4,
             f7, g6 and h5. White to move.
  Line:      38.Rxb3 Rxb3 39.Rc4 Rb1+ 40.Kh2 Rb2 41.Bf1 Ra2.
  Idea:      34...Rd2 35...Rd4 and 36...Rb4 pivot the rooks. 37...R2xb3 wins a
             second pawn, and the majority decides.
  Source:    "middlegame planning games.pgn", game 83, moves as in the file.
```


## Where each part comes from

- `[C5 L163]` Lecture on the rook lift, 12/9/2026. The examples are level 7 puzzles; the lecture's games are not in the files.
- `[C4 L2]` Keene against Miles, Hastings 1975/76, 1-0. The structural feature is White's isolated d4 pawn: it has no c- or e-pawn beside it, it gives White the e5 square for a knight, and the rook on e1 is free to look for work along the third rank.
- `[C4 L74]` Gennadi Sosonko against Lars Bo Hansen, Rubinstein Memorial 1993, 1-0. White played 28.Rxc5; after 28...Rxe6 29.Bxe6 Rxe6 30.Rxe6, White won the c5 pawn and both rooks.
- `[C6 L57]` Lecture 17 of the middle game planning course. The game is game 92 of "middlegame planning games.pgn", Botvinnik-Budo, Leningrad semi-final of the Soviet Championship 1938, round 8; the lecture says 1938 ERS Championship round eight. Both examples use it.
- `[C6 L100]` Lecture 60 of the middle game planning course. The game is game 83 of "middlegame planning games.pgn", Levenfish-Botvinnik, 1937 match, round 1; the lecture says the 1937 match round one. Both examples use it.

