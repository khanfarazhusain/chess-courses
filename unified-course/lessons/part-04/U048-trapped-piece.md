# U048 · Trapping a piece

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U027](U027-double-attack.md) The double attack: one move, two targets

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *quiet move* → [U054](U054-quiet-move.md); *escape square* → [U059](../part-05/U059-mating-net.md); *spice* → [U124](../part-07/U124-spices.md); *common square* → [U126](../part-07/U126-common-squares.md); *lock* → [U128](../part-07/U128-lock-king.md); *downside* → [U129](../part-07/U129-downsides.md); *bishop pair* → [U144](../part-08/U144-bishop-pair.md); *bad bishop* → [U145](../part-08/U145-bad-bishop.md); *rook lift* → [U150](../part-08/U150-rook-lift.md); *doubled pawn* → [U165](../part-09/U165-doubled-pawns.md); *bind* → [U174](../part-09/U174-struct-maroczy.md).

**Merges 10 source lessons:** C5 L26 *Trap A Piece With Space*; C5 L143 *The Trapped Piece*; C5 L144 *The Net Around A Piece*; C5 L249 *Trapping A Piece*; C3 L27 *A Piece With No Square To Go To*; C6 L98 *Trap The Queen That Wandered*; C6 L114 *Do Not Hunt The Queen Without A Net*; C2 L46 *Winning Material By Geometry: Traps And Switches*; C2 L54 *The Prisoner Bishop: No Squares, No Future*; C8 L138 *The Last Move Can Trap The Queen*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## A piece can be mated: take its squares

1. A piece with no retreat square is lost without a capture: it can be mated like a king, the same skill and process as mate with another target, squares rather than pieces being the target. A piece is trapped when its squares are covered, not when it is attacked (a knight with eight jumps and no safe one has no moves): count every square it can reach and the pawn or piece covering each, count them as you would the king's rather than feeling the mate, and the count is the whole plan; look at his piece, not his king. Build a net, not a trick: choose the piece, list its squares and close them one by one, each move closing one square it needs, the escape square being the key (find the one road out, the square that saves it, and close it with a check or threat; a check forces the piece to stay where you want, and checks or double attacks push his pieces to the squares you want). Make the trap a threat so he must answer it; it may work quietly over two or three moves of taking squares, but a trap needing three quiet moves usually loses time, so do not. A pawn move can take the last square and is the cheapest piece to spend: the pawns are the cage, and a pawn move removing one square is worth more than a piece attacking the trapped piece directly (when his bishop has one diagonal left, count the move that closes it; when a pawn can take the last square, take it). A pawn near his king is worth a piece, supporting the attack and untakeable without opening his king (check what it supports). The routine finish is a rook lift along the rank the piece needs, usually by the rook that has no file: the win often comes from the rank behind the trapped piece, a rook cutting it off from the rest of the board, rather than from the file (a rook on the sixth takes the escape square; a bishop can cut a diagonal; a rook can cut the file). The trap needs a guard: the piece closing the last square must be safe, the defender must have no counterplay (look at his checks first, since a trap allowing checks against you is not a trap), and with the bishop pair against one bishop, trade off the bishop that would guard the trapped piece. Greed is the cause: a piece hunting a pawn, deep in your half, far from its own pawns, often has no way back (a queen far from home with two or three squares: list her escape squares, which the lecture calls her common squares, remove the one she needs most, by a bishop sacrifice if necessary, cut the rest with a rook or bishop, and win her with one more check; a trapped queen ends the game and he often resigns). Before taking a pawn, ask which of your pieces will have no square after his reply, and beware a queen "retreat" that unpins, itself a trap. Do not take a trapped piece while one square is open; when it has no move, collect it at the right moment and gain the material at once. He may give the piece up or move it away for something, so count the material you win either way; a trapped piece is worth more than the pawns spent on it, and a whole queen for a rook and a running pawn is a fair trade. A trapped piece still costs its owner moves, the real profit even before anything is taken. When your own piece is trapped, spend a move on the pawns around it rather than on the piece; with a knight on the edge, count its escape squares before spending another move on it. Use the check first to hold a queening square; the a-pawn is not worth taking when it opens the b-file; when a target is defended twice, switch the rook to a different file rather than adding a third attacker; the geometry decides: which piece has no square, which pawn no defender. Limits: a piece with one road out is not trapped and leaves, your closing moves only losing time; a trapped piece often escapes by a sacrifice, a pawn move or a check, so it is a trap only when the escape loses more: calculate the escape first; a net that is not a threat or has no last move is only a threat, and he finds the square you left; a knight on the edge is not lost until the board is closed: in this game White's knight reached b5 and a7 in an open position with rooks on, and the exchange of bishops closed the squares behind it, while with an open centre and a bishop of the right colour it would have found b5-d6 and a good game; and a trap works only if the opponent can walk into it: in the 2011 game 25...axb5 and 28...fxg4 were small inaccuracies letting the advantage slip and 42.Rc7 won only because the king stood on e2 with d3 available (L46 p.10, p.11), so play the geometry, not the hope. `[C5 L26, C5 L143, C5 L144, C5 L249, C3 L27, C2 L46]`

## The bad bishop as a prisoner (course 2, lecture 54)

2. A bad bishop is one with no squares, not one with pawns on its colour; it needs a future square or must be traded, so ask where yours will live in the ending, and if nowhere, change the structure. Shut his bishop in with a pawn move that also gains space (b4, g5); a fixed pawn that shuts a bishop in is not a weakness. Do not win a pawn with a trapped piece when the capture frees his game, and attack on the side where his imprisoned piece cannot help. Limit: the prisoner can be released: 30.Bc1 and 29.Rc1 kept the game close and White's h4 break had a tactical idea behind it, and the win needed a second weakness as well, the rook on a2 (L54 p.9, p.11). `[C2 L54]`

## Queen traps in games (course 6 lectures 98, 114; course 8 lecture 138)

3. First game: 6...Qb6 was the mistake (6...e6 or 6...Be6 equalised); 7.cxd5 Qxb2 8.Rc1 made it worse, the queen having no safe square; 8...Nb4 9.Na4 is the trap, home preparation from Paczynski's column after the 1933 match, the queen having only a2 and a3; 9...Qxa2 10.Bc4 and 11.Nf3 cut off her retreat, 11...Bxf3 12.gxf3 kept her on a3 with no way home, and 13.Rc3 Nd3+ 14.Qxd3 Qd6 15.Nc5 won the queen, Black resigning. Method: look at his last move and what it leaves undefended, open the centre while his king is still there, take the pawn that pulls his queen far from home, cut off her squares one by one and bring the rook to the file behind her. Second game: 4.Qb3, 5.dxc5 and 6.Bg5 repeat a bind that worked before, and 6...g5 was the energetic pawn move breaking it; 7...g5 8.Bg3 Ne4 9.e3 Bxc3+ 10.bxc3 left White doubled c-pawns and the bishop pair (accept doubled pawns for the bishop pair; use it when his pawns are doubled and your bishop has squares); 12...e5, 13...d6, 14...Bf5 and 15...Bg6 held the centre with pawns and the bishop on g6; 16.f3 h5, 17...h4, 18...Ne6 and 19...g4 opened the kingside, and 20...gxf3 21.Nd5 Qg5 22.gxf3 Qg2 started the attack on the h-file, but 22...Qg2 went too deep and 23...Qxh2 was greedy: 26.Qd1 and 27.Be3 cut her off from the centre, 28.Nf2 trapped her, 28...Qe6 29.Bxg5+ f6 30.Bxh4 and 31.Bg3 shut her in, and Black resigned (do not take the h2 pawn when the queen has no way out). Third: the opponent's last move, the bishop to e1, took a square from their own queen, a downside and so a spice: name the square his last move took away; with no checks and almost no captures (the capture on a5 lost the queen and was dropped), go to the major threats, which include an attack on the queen: the bishop move to f6 attacked her, she had no square because e1 was taken, and the knight protected the attacking bishop (attack the queen with a protected piece; when she has one square, cover it), so she was trapped and the material won; then evaluate the position after the win. Limits: trapping a queen needs every square covered: with one retreat open and guarded, the pawn you took is just a pawn and your own king is the one in the centre; a queen hunt giving her a flight square through the centre with his rooks active loses time and opens your king; and a trappable queen can be freed by a pawn move or check, or the attacker taken, so check her escape squares before you attack. `[C6 L98, C6 L114, C8 L138]`

## Examples

### Example 1 · The bishop on b3 has no square `[C5 L26]`

```text
  Position:  White Ke1, Qd1, Ra1, Rh1, Nd4, Nb1, Bb3, Bc1, pawns e4 a2 b2
             c2 f2 g2 h2. Black Ke8, Qd8, Ra8, Rh8, Bc8, Bf8, Nc6, Ng8,
             pawns c7 f7 g7 h7 a6 d6 b5. Black to move.
             FEN r1bqkbnr/2p2ppp/p1np4/1p6/3NP3/1B6/PPP2PPP/RNBQK2R
  Line:      1...Nxd4 2.Qxd4 c5 3.Qd5 Be6 4.Qc6+ Bd7 5.Qd5 c4, and the
             bishop on b3 falls.
  Idea:      The pawns take every square the bishop had, so it is lost
             without a single capture on it.
  Source:    "Ruy Lopez trap after white plays Nxd4", level 7 file, 114.
```

### Example 2 · The knight on c4 is caught `[C5 L26]`

```text
  Position:  White Kd3, Bc1, Ne1, pawns d4 h3 a2 b2 f2 g2. Black Ke6, Ba5,
             Nc4, pawns a7 b7 g7 h7 c6 f6. White to move.
             FEN 8/pp4pp/2p1kp2/b7/2nP4/3K3P/PP3PP1/2B1N3
  Line:      1.b4 Bxb4 2.Nc2, and the knight on c4 is taken next move.
  Idea:      A pawn takes the bishop's square, and the knight loses its last
             retreat.
  Source:    "Even GMs blunder (...Bc7-a5??)", level 7 file, puzzle 96.
```

### Example 3 · The queen goes to d1 `[C5 L143]`

```text
  Position:  White Qh8, Bc6, Kd2, pawns d5 b4 h4 a2 c2 f2 g2. Black Ra8, Bc8,
             Ke7, Qh1, pawns a7 b6 d6 f6 g6. Black to move.
             FEN r1b4Q/p3k3/1pBp1pp1/3P4/1P5P/8/P1PK1PP1/7q
  Line:      1...Qd1+ and the bishop check then wins the white queen, because
             the king is pulled onto a light square.
  Idea:      Black gives the queen and the checks take the squares from the
             white queen, so she is trapped on h8 and lost.
  Source:    "Never resign a won position (11)", level 3 file, puzzle 258.
```

### Example 4 · The queen takes on h4 `[C5 L143]`

```text
  Position:  White Qf6, Bg3, Kh2, pawn g2. Black Qe4, Ne6, Kg4, pawn h4. White
             to move.
             FEN 8/8/4nQ2/8/4q1kp/6B1/6PK/8
  Line:      1.Qxh4+ Kf5 2.Qh7+ and the black queen on e4 is won.
  Idea:      The checks drive the king to a square where the line to the queen
             is open, and the queen cannot escape.
  Source:    "Even GMs blunder (...gxh4??)", level 3 file, puzzle 192.
```

### Example 5 · The knight goes to b5 `[C5 L144]`

```text
  Position:  White Kg1, Qe2, Rc1, Rf1, Bd3, Bd2, Nc3, Nf3, pawns a4 b2 f2 g2
             h2. Black Kg8, Qc7, Ra8, Rd8, Bc8, Be7, Nf6, Nd4, pawns a6 b7 e6
             f7 g7 h7. White to move.
             FEN r1br2k1/2q1bppp/p3pn2/8/P2n4/2NB1N2/1P1BQPPP/2R2RK1
  Line:      1.Nxd4 Rxd4 2.Nb5 and the rook on d4 cannot stay, so White wins the
             exchange.
  Idea:      The knight goes to b5 and takes the last square of the rook, and
             the rook has no safe place to go.
  Source:    "Simple combination (5)", level 7 file, puzzle 221.
```

### Example 6 · The rook takes on f6 `[C5 L144]`

```text
  Position:  White Kg1, Qd3, Rf4, Ne6, pawns d5 g4 h3 f2. Black Kf7, Qd7, Re8,
             Bb6, Nb8, pawns a6 d6 f6 g6. White to move.
             FEN 1n2r3/2pq1k2/pb1pNpp1/3P4/5RP1/3Q3P/5P2/6K1
  Line:      1.Rxf6+ Kxf6 2.Qc3+ Ke7 3.Qg7 mate. If 1...Kg8 then 2.Rxg6+.
  Idea:      The rook takes the pawn on f6 and gives check, and the checks then
             go on to the mate, so no black piece can help.
  Source:    "Alekhine v Partners", level 7 file, puzzle 309.
```

### Example 7 · The rook mates on e8 `[C5 L249]`

```text
  Position:  White Kf2, Rg8, Be2, Nf6, pawns a2 e3 d4 e5 h5. Black Ke7,
             Rc7, Ra8, Bf5, Nd8, pawns b5 d5 a6 e6 h6 f7. White to move.
             FEN r2n2R1/2r1kp2/p3pN1p/1p1pPb1P/3P4/4P3/P3BK2/8
  Line:      1.Re8 mate.
  Idea:      The rook mates on e8, the knight on f6 guards it, and his own
             rook on c7 blocks the king's square.
  Source:    level 5 file. The king has one square, and it is taken.
```

### Example 8 · The queen mates on a1 `[C5 L249]`

```text
  Position:  White Qe1, Rg6, Bf6, Bf3, Kh1, pawns d5 a4 c4 b3 g4. Black Kf7,
             Qc7, Rf8, Rb7, Bc8, Ng5, pawns d6 a5 c5 b4 f4. White to move.
             FEN 2b2r2/1rq2k2/3p1BR1/p1pP1Pn1/PpP2pP1/1P3B2/8/4Q2K
  Line:      1.Rg7+ Kxf6 2.Qa1 mate.
  Idea:      The rook gives check and clears the f6 square, and the bishop
             then opens the a1 diagonal for the queen.
  Source:    level 9 file. Two long diagonals meet on the king.
```

### Example 9 · the knight on a7 `[C3 L27]`

```text
  Position:  Paul F Johner v Rubinstein, Bad Pistyan 1912, round 15, after
             21...Ra8. White: Kg1, Ra1, Rf1, Bb2, Na7, pawns a2, b3, d4, e4,
             g2, h2. Black: Kg8, Ra8, Rf8, Bd6, Nb4, pawns b6, c7, e6, f7,
             g7, h7. Queens are already off, and the knight on a7 has one
             square, b5.
  Line:      22.Nb5 Nxa2 23.Ba3 Bxa3 24.Rxa2 Bb4 25.Rc2 c5 26.d5 Rfd8, and
             the knight is on b5 with no square ahead of it.
  Idea:      The knight took the a7 pawn and then had to come back to b5,
             where the bishop on b4 and the pawn on c5 take the squares it
             needs.
  Source:    Paul F Johner v Rubinstein, Bad Pistyan 1912, 0-1
```

### Example 10 · the rook on the third rank `[C3 L27]`

```text
  Position:  The same game, after 26...Rfd8. White: Kg1, Rc2, Rf1, Nb5,
             pawns b3, d5, e4, g2, h2. Black: Kg8, Ra8, Rd8, Bb4, pawns b6,
             c5, e6, f7, g7, h7. White to move, a bishop down, with the
             knight on b5 and both black rooks on the board.
  Line:      27.Rd1 Rd7 28.Rcc1 Ra5 29.dxe6 Rxd1+ 30.Rxd1 fxe6 31.Nc7 Ra3
             32.Nxe6 Rxb3 33.Ng5 Kf8 34.Rd7 Bc3 35.Ne6+ Ke8 36.Rc7 g6
             37.Kf1 Be5, and White resigned.
  Idea:      The rook went to a3, on the rank the knight needed, and the
             knight that had crossed the board ended the game taking pawns to
             stay alive.
  Source:    Paul F Johner v Rubinstein, Bad Pistyan 1912, 0-1
```

### Example 11 · the queen is pulled out `[C6 L98]`

```text
  Position:  Botvinnik-Spielmann, Moscow 1935, after 8.Rc1. White has the king
             on e1, the queen on d1, the rooks on c1 and h1, the bishops on f1
             and g5, the knights on c3 and g1, and pawns on a2, d4, d5, f2, g2
             and h2. Black has the king on e8, the queen on b2, the rooks on
             a8 and h8, the bishops on c8 and f8, the knights on c6 and f6,
             and pawns on a7, b7, e7, f7, g7 and h7. Black to move.
  Line:      8...Nb4 9.Na4 Qxa2 10.Bc4 Bg4 11.Nf3 Bxf3 12.gxf3 Qa3.
  Idea:      7.cxd5 7...Qxb2 pulls the queen out, and 8.Rc1 starts the trap.
             After 8...Nb4 9.Na4 she has only a2 and a3.
  Source:    "middlegame planning games.pgn", game 65, moves as in the file.
```

### Example 12 · the queen has no square `[C6 L98]`

```text
  Position:  Botvinnik-Spielmann, Moscow 1935, after 13.Rc3. White has the
             king on e1, the queen on d1, the rooks on c3 and h1, the bishops
             on c4 and g5, the knight on a4, and pawns on d4, d5, f2, f3 and
             h2. Black has the king on e8, the queen on a3, the rooks on a8
             and h8, the bishop on f8, the knights on b4 and f6, and pawns on
             a7, b7, e7, f7, g7 and h7. Black to move.
  Line:      13...Nd3+ 14.Qxd3 Qd6 15.Nc5.
  Idea:      12.gxf3 keeps the queen on a3. 13.Rc3 and 13...Nd3+ 14.Qxd3 do
             not help her, and 15.Nc5 wins the queen.
  Source:    "middlegame planning games.pgn", game 65, moves as in the file.
```

### Example 13 · the pawn goes to e4 `[C6 L114]`

```text
  Position:  Botvinnik-Ragozin, House of Scientists 1932/33, round 2, after
             15.e4. White has the king on e1, the queen on c2, the rooks on c1
             and h1, the bishops on f1 and g3, the knight on d2, and pawns on
             a2, c3, c4, e4, f2, g2 and h2. Black has the king on e8, the
             queen on f6, the rooks on a8 and h8, the bishop on f5, the
             knights on c5 and c6, and pawns on a7, b7, d6, e5, f7, g5 and h6.
             Black to move.
  Line:      15...Bg6 16.f3 h5 17.Be2 h4 18.Bf2 Ne6 19.Nf1 g4.
  Idea:      12...e5 and 13...d6 hold the centre, and 15...Bg6 puts the bishop
             on the diagonal. 16...h5 17...h4 and 19...g4 open the kingside.
  Source:    "middlegame planning games.pgn", game 49, moves as in the file.
```

### Example 14 · the queen is trapped `[C6 L114]`

```text
  Position:  Botvinnik-Ragozin, House of Scientists 1932/33, round 2, after
             24.Nf6+. White has the king on e1, the queen on c2, the rooks on
             c1 and g1, the bishops on e2 and f2, the knight on f6, and pawns
             on a2, c3, c4, e4 and f3. Black has the king on e8, the queen on
             h2, the rooks on a8 and h8, the bishop on g6, the knights on c6
             and e6, and pawns on a7, b7, d6, e5, f7 and h4. Black to move.
  Line:      24...Ke7 25.Ng4 Qh3 26.Qd1 Ng5 27.Be3 Rh5 28.Nf2 Qe6.
  Idea:      22...Qg2 and 23...Qxh2 left the queen deep in White's camp.
             24.Nf6+ 26.Qd1 and 28.Nf2 then cut off her squares.
  Source:    "middlegame planning games.pgn", game 49, moves as in the file.
```

### Example 15 · the queen with no squares `[C2 L46]`

```text
  Position:  1.d4 Nf6 2.Nf3 e6 3.c4 b6 4.g3 Bb4+ 5.Bd2 Bxd2+ 6.Qxd2 Ba6
             7.Na3 0-0 8.Bg2 Bb7 9.0-0 d6 10.Rad1 Nbd7 11.Rfe1 Qe7 12.Nh4
             Bxg2 13.Nxg2 c5 14.Ne3 Rfd8 15.Nb5 cxd4 16.Qxd4 Nc5 17.Qf4
             Nce4 18.Ng4 Nxg4 19.Qxe4 Nf6 20.Qf3 Ne8 21.a4 Rac8 22.b3
             Nf6 23.Nc3 h6 24.Rd3 Nd7 25.Qb7 Qf8 26.Qxa7 Nc5.
  Line:      27.Rdd1 Rc6! 28.a5 Ra8! 29.axb6 Rxa7 30.bxa7 Qa8 and the queen
             had cost a rook and a pawn (0-1 on move 47).
  Idea:      Qf8 unpinned the knight and prepared Rc6, which removed b6;
             the queen was mated on a7 without a single check
             (L46 p.3, p.4).
  Source:    Yannick Pelletier v Carlsen, Biel 2006, round 1 (0-1)
```

### Example 16 · the rook leaves the pawn and takes the bishop `[C2 L46]`

```text
  Position:  1.e4 e6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.g3 Be7 6.Bg2 Ngf6
             7.Nc3 0-0 8.Nf3 Nd5 9.Qd3 Nb4 10.Qd2 c5 11.0-0 cxd4 12.Nxd4
             Nb6 13.a3 e5 14.axb4 exd4 15.Nb5 Bf6 16.Rd1 Bg4 17.f3 Bf5
             18.g4 a6 19.Nxd4 Bxd4+ 20.Qxd4 Bxc2 21.Qxd8 Raxd8 22.Rxd8
             Rxd8 23.f4 Rd7 24.b5 Rd1+ 25.Kf2 axb5 26.Bxb7 f5 27.Bf3 Rd8
             28.Ra5 fxg4 29.Bxg4 Bd3 30.Be6+ Kh8 31.b3 h6 32.Bb2 Nd5
             33.Ra7 Nf6 34.Rf7 Rd6 35.f5 Bc2 36.Rf8+ Kh7 37.Bxf6 gxf6
             38.Rxf6 Rd2+ 39.Ke3 Rd3+ 40.Ke2 h5 41.Rf7+ Kh6.
  Line:      42.Rc7! Bb1 43.Rc1 Rh3 44.Rxb1 and 1-0.
  Idea:      The bishop on b2 had slept since move 32 and then took f6;
             the rook then switched from f7 to c7, and the bishop on the
             long diagonal had nowhere to go (L46 p.10, p.11).
  Source:    Carlsen v Yannick Pelletier, Biel 2011, round 6 (1-0)
```

### Example 17 · g5 puts the bishop in jail `[C2 L54]`

```text
  Position:  1.e4 c5 2.Nf3 Nc6 3.Bb5 d6 4.0-0 Bd7 5.Re1 Nf6 6.h3 e6 7.c3 d5
             8.d3 a6 9.Ba4 b5 10.Bc2 dxe4 11.dxe4 e5 12.a4 Be7 13.axb5 axb5
             14.Rxa8 Qxa8 15.Bg5 Be6 16.Na3 b4 17.Nb1 0-0 18.Ba4 h6 19.Bh4 Rd8
             20.Nbd2 g5 21.Bg3 Nd7.
  Line:      22.Bb3? (22.Bb5!, aiming at the knight on c6, was the only way to
             keep a future) 22...Nf8 23.Qc2 f6 and the bishop on g3 has no
             squares for the rest of the game (0-1 on move 43).
  Idea:      The pawn on g5 is a wall, and every later trade makes the prisoner
             more expensive (L54 p.4, p.7).
  Source:    Viktor Bologan v Carlsen, Biel Chess Festival 2012, round 3 (0-1)
```

### Example 18 · the collection on the first rank `[C2 L54]`

```text
  Position:  34.Bxe5 g4 35.Nxg4 Nc4 36.Re2 Nxb2 37.Nd2 c4 38.Bg3 Nd3
             39.f4 Nexf4 40.Bxf4.
  Line:      40...Ra1+! 41.Nb1 Rxb1+ 42.Bc1 Rxc1+ 43.Re1 Rxe1 mate (0-1).
  Idea:      The rook on a2 deflects and collects; the bishop that spent
             twenty moves in jail ends as the last piece to fall
             (L54 p.10).
  Source:    Viktor Bologan v Carlsen, Biel Chess Festival 2012, round 3
             (0-1)
```

### Example 19 · The queen on a8 `[C8 L138]`

```text
  Position:  White: Kb1, Qc6, Rd1, Rf1, pawns a2, b2, c3, d6, g3, h2. Black:
             Ke8, Qe5, Rd7, Rf8, Bg7, pawns b5, e6, h7. White to move.
  Line:      1.Qa8+ Rd8 2.d7+ Ke7 3.Qa3+ b4 4.Qxb4+ Qd6 5.Qxd6#. The queen
             checks on a8, the rook blocks on d8, and the pawn checks on d7.
  Idea:      The check takes the a8 square from the queen, and the pawn move
             opens the diagonal. The mate comes on d6.
  Source:    Resource file, puzzle 14011, Baklan-Belozerov 2006; first used in
             L73. FEN and line checked with python-chess; mate confirmed.
```

### Example 20 · The queen on b3 `[C8 L138]`

```text
  Position:  White: Kh2, Qg3, Re7, Nh6, pawns f2, g2, h3. Black: Kh8, Qa4, Re8,
             Nh5, pawns a5, b4, g7, h7. White to move.
  Line:      1.Qb3 Qxb3 2.Rxe8+ Qg8 3.Rxg8#. The queen offers herself on b3,
             the queen takes, and the rook mates on g8.
  Idea:      The queen offer attacks the defender's queen and takes her off the
             eighth rank, and the rook mates. The attack on the queen is the
             whole move.
  Source:    Resource file, puzzle 1432, Nunn-Miroslaw 1987; first used in L62.
             FEN and line checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C5 L26]` Lecture on Botvinnik against Keres, 12/9/2026. The position is not in the puzzle files; both examples are level 7 puzzles with a trapped piece.
- `[C5 L143]` Lecture on the trapped piece, 12/9/2026. The examples are level 3 puzzles; the lecture's game is not in the files.
- `[C5 L144]` Lecture on the trapped rook, 12/9/2026. The examples are level 7 puzzles; the lecture's games are not in the files.
- `[C5 L249]` Lecture on trappable pieces and common squares, 12/9/2026. The examples are level 5 and level 9 puzzles; the lecture's game is not in the files.
- `[C3 L27]` A Rubinstein French in which White's knight goes on an adventure to the seventh rank and never comes home, and the rooks finish it.
- `[C6 L98]` Lecture 58 of the middle game planning course. The game is game 65 of "middlegame planning games.pgn", Botvinnik-Spielmann, Moscow 1935, round 1; the lecture says the 1935 Moscow tournament round one. Both examples use it.
- `[C6 L114]` Lecture 74 of the middle game planning course. The game is game 49 of "middlegame planning games.pgn", Botvinnik-Ragozin, House of Scientists 1932/33, round 2; the lecture says the 1932 House of Scientists tournament round two. The file lists this game twice, as game 49 and game 50. Both examples use game 49.
- `[C2 L46]` The games named in the examples below; move orders follow the published score.
- `[C2 L54]` Bologan v Carlsen, Biel Chess Festival 2012, round 3. Moves checked against the published score.
- `[C8 L138]` Transcript: the lecture on the bishop move to e1 and the queen attack, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14011, first used in L73. Example 2 repeats puzzle 1432, first used in L62.

