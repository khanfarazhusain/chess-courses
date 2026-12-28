# U021 · Material imbalances: minor pieces against rook, queen and more

*Part 3: Material, safety and forcing moves*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *overloaded* → [U042](../part-04/U042-overload.md); *back rank* → [U051](../part-04/U051-back-rank.md); *quiet move* → [U054](../part-04/U054-quiet-move.md); *bishop pair* → [U144](../part-08/U144-bishop-pair.md); *open file* → [U148](../part-08/U148-rook-files.md); *passed pawn* → [U168](../part-09/U168-passed-pawns.md); *pawn break* → [U172](../part-09/U172-pawn-breaks.md).

**Merges 6 source lessons:** P37 G33 *Two Minor Pieces Beat A Rook And A Pawn*; P37 G34 *Three Minor Pieces Beat A Queen (And A Pawn)*; C10 L62 *The Queen For Two Pieces*; C4 L24 *Two Pieces For A Rook When The Pawns Are Fixed*; C6 L81 *Queen And Two Knights Beat Two Bishops*; C2 L51 *Material Imbalance: The Easier Side To Play*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Coordination beats the arithmetic: two pieces against rook and pawn, three against the queen

1. Do not do the arithmetic: 3+3 = 5+1 = 6, but two minor pieces are much better than a rook and a pawn in the vast majority of positions, and 9 = 3+3+3 does not make three minor pieces equal to a queen: they are much better, usually better than queen and pawn. The reason is coordination: two minor pieces attack the same pawn or square from two directions and a single rook or queen can defend only one, so the other takes (two minor pieces attacking one point is already unanswerable by a single piece), while a pawn cannot help the rook or queen at all and the queen cannot attack and defend her pawn at once; reverse the roles and a rook's or queen's attack on a defended pawn is met by one minor piece while the other stays free. The only real pawn-rook coordination is an advanced passed pawn the rook supports from behind (P9, R25), which is why it is the exception. Modern values reflect this: a bishop about 3.3, a rook less than 5, and the bishop pair in an open position close to 6.5-7 (B18), so queen for three pieces is really 9 for 10 when your pieces coordinate; at the board "3-5-9" is fine with "two pieces beat rook and pawn" added. Never trade two minors for rook and pawn on equal numbers, and when you can win material with pieces against a rook, do it. The lecture's models: White wins a piece for the exchange in an Italian-type position with sensible-sounding arguments (Black's pawns broken, his king dragged out, the f-file White's), yet Black is much better by simply taking, moving the king and finishing development, exactly how players talk themselves into it; and a Grunfeld line with White holding two bishops and a knight against queen and pawn, which engines up to Stockfish 11 called better for the queen, is nearly winning for White, more extreme with every engine version: castle, Re1, Bb2, aim the bishops at the king, and every Black pawn move creates a new square to attack. Material "equality" by the school numbers is not real: judge by coordination and king safety. Limits: the rook-supported passed pawn (even then the margin is smaller than the raw arithmetic); a very exposed enemy king or raging attack, where concrete factors override the balance; very open positions where a rook on an open file dominates a badly placed minor pair, rare and to be shown, not assumed; many loose pawns and pieces, where the queen's range, speed and forks beat three slow pieces (Q28); and scattered pieces or pieces tied to pawns, which the queen dominates, since the rule is about coordinated pieces, not the count. `[P37 G33, P37 G34]`

## Capablanca's queen sacrifice against the king on e7 (course 10, lecture 62)

2. 3.Qf3 is unusual (3.Nf3 and 3.Bc4 are normal); 5.d4 and 6.e5 give White the centre and 6...Ne4 and 7...g5 hit back on the kingside. 9.Nd2 looks like a blunder because 9...Bg4 wins the queen (with his queen on f3, play ...Bg4), and the lecture asks whether Capablanca has just lost it: 10.Nxe4 Bxf3 11.Nf6+, the move that keeps the attack (with his king on e7, check on f6), is the point, giving the queen for two pieces and an attack on the king on e7. 13.Nxg5 and 15.0-0 are the confident moves: castle even when material down, safe with one piece for the queen, the f1 rook hitting f7; two pieces and the f-file beat a queen without a king. 25.Bc6+, opening the back rank, and 28.Rxf8# end it with Black's king on d8 and the f8 rook overloaded. Method: do not fear a queen sacrifice for two pieces, give the queen when his king stays in the centre and take the two pieces, put the rooks on the open f-file, use the bishop on the long diagonal and mate on the back rank with the king on d8. Limit: the sacrifice is good only while Black's king is on e7; Black should have castled earlier, and with the king safe the two pieces are not enough. `[C10 L62]`

## Two pieces for a rook: count the pawns as the receipt (course 4, lecture 24)

3. At move 24 White chose between 24.Nxd5, a knight and rook for two rooks and a pawn, and 24.a4 or 24.Na4, keeping material level and squeezing; the criterion is a count including the pawns, since two pieces for a rook is bad arithmetic unless the exchange leaves a majority that cannot be stopped, so count the pawns on both wings, and the minority that becomes a majority after the trades, before the pieces. Count the exchange as a whole sequence and the points at each step: 24.Nxd5 Rxd5 25.Rxd5 Rxd5 26.Bxd5 took pawn, rook and rook for knight and rook, 34 against 33 becoming 26 against 22; the pawn count is the receipt (queen, rook and bishop against queen and two bishops, six pawns against seven, the extra point from d5); look for the sequence ending with your bishop taking a rook on a square his bishop cannot reach. The fixed pawns are why: Black's c4 pawn could not go to c3 without being taken, so the c4 bishop had a free hand on a2-g8 and the b5 knight could not be driven off (when his pawn can no longer advance, count the pieces it frees). The pawn he takes back is not the one that matters: 26...Qxb5 left 23 against 22, the exchange being two points for two pieces, and White's advantage was the b- and a-pawns. The majority is the plan: 27.a4 Qb6 28.Qe4 Nd8 29.Bxb7 Nxb7 30.b4 and 33.Qc4 34.Rd5 35.b5 took the b-pawn from b2 to b5 because the bishop that could stop it was exchanged, and 45.b6 Qd6 46.Qb5+ Ke7 47.b7 Bc7 48.b8=Q queened it while Black's pieces watched; with a b-file passed pawn, count the pieces he has left that can cover the queening square before pushing it to the seventh. Limit: the sequence is wrong when his pawn can still move (if ...c3 attacks your bishop, or his other-wing majority is sound, the two pieces are lost for a rook that was doing no work), so count his pawn moves before the points. `[C4 L24]`

## Queen and two knights against two bishops: the king walk (course 6, lecture 81)

4. 27.Bc2 and 28.Qg4 keep the bishops, the doubled pawns being their price; count what his bishops can do before you go forward. 28...b4 and 29...Kg7 stop the checks and put the king safe; 30...Qd5 centralises the queen and holds c6 (centralise the queen before the king walks). 31.Qa8 was the mistake, since the e4 break had to be met at once; take the pawn break he ignores: 33...e4 works because the b1 bishop cannot take it, and 34...Nxe4 wins the pawn and opens the e-file. 36...Ng5 and 38...Qd1+ bring the queen and the second knight to the attack, and 41...Kh5 is the key, walking the king to a square where neither bishop can check, after which 42...Ng3+ 43...Qh1# mates with the knight pair and queen. Use it with queen and two knights against two bishops, when his king has open squares and yours has none to fear, and when his bishops are stuck behind his own pawns. Limit: a king walk is safe only while his bishops cannot check; a bishop with a diagonal to your king costs the march a tempo and the attack, and 38.Kf1 was a disaster for White, the same rule cutting both ways. `[C6 L81]`

## Imbalances: the shorter plan (course 2, lecture 51)

5. An imbalance is not a score sheet: after every major trade ask which side has the shorter plan. Keep the bishop without a counterpart and the easier position follows; count pawns, not only pieces, when the queens come off; prefer the quiet move that keeps the imbalance over the forcing one that needs accuracy; the king in the corner against queen and dark bishop is usually lost; and choose the imbalance your pieces like, not the biggest one. Limit: the imbalance was not automatically winning: 14.Bf4 was an inaccuracy and 18.Re7 a slip, and only 23.Nh6+ kept the advantage, without which Black's queen and two rooks would have been the easier side (L51 p.5, p.8). `[C2 L51]`

## Examples

### Example 1 · The knight on f6 `[C10 L62]`

```text
  Position:  White: Ke1, Qf3, Ra1, Rh1, Be3, Bf1, Nb1, Ng1, pawns a2, b2, c3,
        d4, e5, g2, h2. Black: Ke8, Qd8, Ra8, Rh8, Bc8, Bf8, Nc6, Ne4, pawns
        a7, b7, c7, d5, f7, g5, h5. White to move after 1.e4 e5 2.f4 exf4 3.Qf3
        Nc6 4.c3 Nf6 5.d4 d5 6.e5 Ne4 7.Bxf4 g5 8.Be3 h5.
  Line:      9.Nd2 Bg4 10.Nxe4 Bxf3 11.Nf6+ Ke7 12.Nxf3.
  Idea:      The knight comes to d2 and the bishop takes the queen on f3. The
        knight takes on e4 and then on f6 with check, and the king goes to e7.
        The bishop comes to h6.
  Source:    Transcript 62; Capablanca against Chase, 1922, game 97 of the
        course resource.
```

### Example 2 · The back rank `[C10 L62]`

```text
  Position:  White: Kg1, Rf1, Rf6, Bc6, Bg5, pawns a2, b5, c3, d4, e5, g2, h4.
        Black: Kd8, Qd3, Rf8, Rh8, pawns a7, b6, c7, f7, h5. White to move
        after 1.e4 e5 2.f4 exf4 3.Qf3 Nc6 4.c3 Nf6 5.d4 d5 6.e5 Ne4 7.Bxf4 g5
        8.Be3 h5 9.Nd2 Bg4 10.Nxe4 Bxf3 11.Nf6+ Ke7 12.Nxf3 Bh6 13.Nxg5 Bg7
        14.Bd3 Bxf6 15.0-0 Qg8 16.Rxf6 Rf8 17.Raf1 Nd8 18.b4 Qg7 19.h4 Ke8
        20.b5 b6 21.Be2 Ne6 22.Bf3 Nxg5 23.Bxg5 Qh7 24.Bxd5 Qd3 25.Bc6+ Kd8.
  Line:      26.Rxf7+ Kc8 27.Rxf8+ Rxf8 28.Rxf8#.
  Idea:      The bishop checks on c6 and the king goes to d8. The rook takes on
        f7 with check, the king goes to c8, and the rook takes on f8. The rook
        takes back and the last rook mates.
  Source:    Transcript 62; the same game, game 97 of the course resource.
```

### Example 3 · the knight takes on d5 `[C4 L24]`

```text
  Position:  White Kg1, Qc2, Rd1, Rd2, Bc4, Nb5, Nc3, pawns a2, b2, e3,
             f2, g2, h2; Black Kg8, Qa5, Rd7, Rd8, Bb7, Bf6, Nc6, pawns
             a6, d5, f7, g7, h6; White to move, 34 points against 33. The
             pawn on c4 is gone and d5 stands alone in front of two rooks.
  Line:      24.Nxd5 Rxd5 25.Rxd5 Rxd5 26.Bxd5 Qxb5 27.a4 Qb6 28.Qe4 Nd8
             29.Bxb7 Nxb7 30.b4 Kf8 31.Rd7 Nd8 32.g3 Qb8 33.Qc4 Ke8
             34.Rd5 Qb7 35.b5 a5 36.h4 Be7 37.Rd1 Ne6 38.Qc3 Bb4 39.Qe5
             Be7 40.Rc1 Bf6 41.Qd6 Bd8 42.Qa6 Qb6 43.Rc6 Qb8 44.Rc8 Qe5
             45.b6 Qd6 46.Qb5+ Ke7 47.b7 Bc7 48.b8=Q and Black resigned.
  Idea:      A knight and a rook went for two rooks and a pawn, and the
             point of the arithmetic was the b-pawn: it reached b8 on move
             48 while Black's two bishops watched.
  Source:    Lev Polugaevsky v Mikhail Tal, Candidates quarter-final,
             1980, 1-0
```

### Example 4 · the knight takes on f7 to reach d5 `[C4 L24]`

```text
  Position:  White Kg1, Qc2, Rd1, Rd2, Bf3, Bg3, Nc3, Ng5, pawns a3, b2, e3,
             f2, g2, h4; Black Kg8, Qb7, Ra8, Rd8, Bc6, Be7, Nf6, Ng6, pawns
             a7, c5, d5, f7, g7, h7; White to move, 37 points each.
  Line:      21.Nxf7 Kxf7 22.Nxd5 Nf8 23.Nxf6 g6 24.Qc4+ Ne6 25.Bxc6 Qxc6
             26.Qe4 Bxf6 27.Qxc6 and Black resigned.
  Idea:      A knight went for the f7 pawn, the king had to take it, and the
             second knight then took d5: 37 against 36, then 34 against 35, and
             the queen on c6 fell eight points later.
  Source:    Lajos Portisch v Boris Gulko, World Cup, 1991, 1-0
```

### Example 5 · the pawn break on e4 `[C6 L81]`

```text
  Position:  Levenfish-Botvinnik, 1937 match, round 7, after 33...e4. White
             has the king on g2, the queen on a8, the bishops on b1 and e1,
             and pawns on a3, b2, e3, f2, f3 and h3. Black has the king on g7,
             the queen on d5, the knights on c5 and c6, and pawns on a5, b4,
             e4, f7, g6 and h7. White to move.
  Line:      34.fxe4 Nxe4 35.Ba2 Qd7 36.axb4 Ng5 37.Bc3+ Kh6.
  Idea:      33...e4 forces 34.fxe4, and 34...Nxe4 puts the knight on a strong
             square. 36...Ng5 then aims at h3 and f3.
  Source:    "middlegame planning games.pgn", game 84, moves as in the file.
```

### Example 6 · the king walks to h5 `[C6 L81]`

```text
  Position:  Levenfish-Botvinnik, 1937 match, round 7, after 36...Ng5. White
             has the king on g2, the queen on a8, the bishops on a2 and e1,
             and pawns on b2, b4, e3, f2 and h3. Black has the king on g7, the
             queen on d7, the knights on c6 and g5, and pawns on a5, f7, g6
             and h7. White to move.
  Line:      37.Bc3+ Kh6 38.Kf1 Qd1+ 39.Kg2 Qf3+ 40.Kf1 Ne4 41.Qf8+ Kh5.
  Idea:      36...Ng5 brings the knight to the attack. 38...Qd1+ and 39...Qf3+
             drive the king to f1, and 41...Kh5 ends the defence.
  Source:    "middlegame planning games.pgn", game 84, moves as in the file.
```

### Example 7 · the bishop goes to h3, not g2 `[C2 L51]`

```text
  Position:  1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.Nf3 b6 5.Qc2 Bb7 6.a3 Bxc3+
             7.Qxc3 Ne4 8.Qc2 f5 9.g3 Nf6 10.Bh3 0-0 11.0-0 a5 12.Rd1 Qe8
             13.d5 Na6 14.Bf4 exd5 15.Bxf5 dxc4 16.Ng5 Qh5 17.Rxd7 Kh8
             18.Re7 Nd5.
  Line:      19.Bg4 Qg6 20.Nf7+ Kg8 21.Bf5 Qxf5 22.Qxf5 Nxe7 23.Nh6+!
             gxh6 24.Qg4+ Ng6 and White has queen and two pawns for two
             rooks with the attack still running (1-0 on move 42).
  Idea:      Bh3 aimed at f5 and e6 from move ten; the exchange on f5 then
             opened the file towards the king (L51 p.3, p.6).
  Source:    Carlsen v Vassily Ivanchuk, Grand Slam Chess Final 2011,
             round 9 (1-0)
```

### Example 8 · the corner king and the extra pawns `[C2 L51]`

```text
  Position:  25.Bxh6 Rf7 26.Rd1 Re8 27.h4 Nc5 28.h5 Bc8 29.Qxc4 Ne5 30.Qh4
             Nc6 31.Rd5 Ne6 32.Qc4 Ncd8 33.Qg4+ Ng7.
  Line:      34.Qxc8 Nde6 35.Qa6 Ref8 36.f3 Rf6 37.Bxg7 Kxg7 38.Qc4 R8f7
             39.Re5 Re7 40.f4 Kf8 41.Qd5 Ke8 42.Qe4 and 1-0.
  Idea:      The bishop came back with the exchange and two extra pawns;
             six against four with an exposed king is a won ending
             (L51 p.10, p.11).
  Source:    Carlsen v Vassily Ivanchuk, Grand Slam Chess Final 2011,
             round 9 (1-0)
```


## Where each part comes from

- `[C10 L62]` Transcript 62 of this course, the lecture on Capablanca against A. Chase, 1922, a simultaneous display, sent 11.12.2026. The game is game 97 of the course resource. Both positions were rebuilt from it with python-chess.
- `[C4 L24]` Lev Polugaevsky against Mikhail Tal, Candidates quarter-final 1980, 1-0. The structure is a Tartakower Queen's Gambit in which Black's c4 and d5 pawns are fixed after 16...c4 and 23.Bxc4, with White's knight on b5 and bishop on c4 aimed at d5.
- `[C6 L81]` Lecture 41 of the middle game planning course. The game is game 84 of "middlegame planning games.pgn", Levenfish-Botvinnik, 1937 match, round 7; the lecture gives no names and no event. The file plays on to mate after 41.Qf8+, where the lecture says White resigned there. Both examples use it.
- `[C2 L51]` Carlsen v Ivanchuk, Grand Slam Chess Final 2011, round 9. Moves checked against the published score.

