# U042 · The overloaded defender

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](U026-what-tactic.md) What a tactic is, and why tactics decide games, [U027](U027-double-attack.md) The double attack: one move, two targets, [U028](U028-fork.md) The fork: knight forks, check forks and triple forks, [U030](U030-pin.md) The pin: absolute and relative, [U036](U036-discovered.md) The discovered attack

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *back rank* → [U051](U051-back-rank.md); *escape square* → [U059](../part-05/U059-mating-net.md); *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *rook lift* → [U150](../part-08/U150-rook-lift.md); *Greek gift* → [U186](../part-10/U186-greek-gift.md); *key square* → [U209](../part-12/U209-key-squares.md).

**Merges 8 source lessons:** C1 L37 *The Overloaded Piece*; C12 L44 *Overloading: Take What The Guard Cannot Cover*; C5 L95 *Overloading A Defender*; C5 L115 *The Pawn As The Hero*; C5 L185 *The Overloaded Defence*; C4 L3 *The Piece That Has To Answer*; C6 L127 *Use The Queen'S Duties Against Her*; C6 L128 *Tease The Queen With One Job Too Many*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## One piece, two jobs

1. An overloaded piece has two jobs, or too many: it defends two things, or defends one and attacks with the other, or guards two entry squares, and it can do only one, so a defender guarding two things guards neither well: attack one job and it must give up the other, leaving something loose or a square unguarded. That is a tactical target, not an inconvenience: overload is the engine inside most double attacks and most "how did I lose a piece" positions (L19, L17), and a defence that looks solid can still have one piece that does too much. Hunt overloads before loose pieces: list his pieces that guard more than one square and find the piece with most work, usually the queen or a rook, which defend from far away and have the most jobs (a queen guarding a knight and a pawn, or a piece and a square; a rook holding the back rank and a piece in front of it, or two pawns; two pieces on one file covered by one guard; a queen that must defend and attack). Pick the enemy piece you want, count its defenders (count defenders, not attackers: a square with none costs one move, with two costs a forcing line; when two pieces guard one square, take twice there) and list each defender's other duty. Then give it one more job, attacking the job it cannot drop, the more important job with the cheaper piece, or attacking both squares so the first attack makes the choice for him; a check is the cleanest tool, making the defender answer first while the second job waits (a check that also attacks the queen: play it), and the second job is often the queen, so attack her and the piece she guarded is free, or the mate square, open once the defender is taken away. Take the piece while the guard is busy, then follow the line and count the material at its end: the prize is often behind the first piece, the pawns or rook behind falling on the same line. The double attack is the practical form: one move hitting two things a single defender guards (a fork, a discovered attack, a pawn push attacking a piece while threatening mate). Pawns help you: a pawn cannot leave the square it guards and cannot be decoyed away. Take the profit: when he gives the piece, take it and mate later. Keep your own pieces under-loaded: one defender per job, ideally a pawn (L30); test any piece by asking what it defends, and if two things that both matter, fix it before he finds it (guard your overloaded piece again). Do not create overloads: no queen as the only guard of two pieces, no rook both defender and back-rank guard (L24), and do not give one piece two jobs in a sharp position, since the tactic works on the attack too; overprotect the square you cannot lose instead, surplus defenders being how you remove overloads (L31 harmony). Limits: a piece with two jobs is not automatically losing: if one job cannot be attacked (a pawn defence), both can be met by one reply, the guard has a spare tempo, or the attack can wait, the overload is harmless or "in your head" (L34: a weakness counts only if he can use it); sometimes you want the queen defending two squares, fine while nothing can attack either; the tactic works only when the guard must choose and the choice costs a piece; two defenders mean it does not work; and an overloaded piece often has a third square, so count all its moves before relying on it. `[C1 L37, C12 L44, C5 L95, C5 L185]`

## The overloaded defence of the queening square (course 5, lecture 115)

2. A pawn can be the hero: the sacrifice aims at the queening square, not material. With a pawn on the seventh, one move from queening, count the guards of the queening square and look for the rook lift: a rook on the eighth supports that square. His pieces are overloaded, having to answer the pawn and the attack on his king at once: find the move hitting queen and king together (when his queen guards the square, hit her), and use his weak back rank as the second threat, asking what it cannot defend. The first move must be forcing, the one he must answer, and every move must add a threat: the queen arrives as the strongest move, a quiet queen move with a new threat often winning faster than the capture. Then queen and win the material. Limit: a queening move that ignores his checks loses the pawn, so take the checks away first. `[C5 L115]`

## Clearing the landing square for a fork (course 4, lecture 3)

3. At move 42 Black chose between 42...Bxe3, giving a bishop for two pawns to empty d2, and 42...Rdxg2, taking the pawn at once and keeping the bishop. The criterion is a count of the answers: name the single piece that can deal with the move you want next (here ...Nd2+, with d2 occupied by Black's own rook) and take that answer away first. A fork needs a landing square, not only two targets: from d2 the knight hits b3 and f1 at once, worth a queen, so count the targets, then check the landing square is empty and no pawn covers it; before a knight fork name the square and the piece on it and move that piece first, with a capture if you can. A clearing move must carry its own threat: 42...Bxe3 took the e3 pawn so White had to answer, and only 43.fxe3 was playable, because 43.Qxe3 allows 43...Rd1+ 44.Qe1 Rxe1 mate, the material going from 19-21 to 10-18; when a sacrifice works only if his reply is forced, list and count his replies, and if the recapture is the only legal one, the sacrifice is a trade, not a gamble. The square is paid for in points and the price is lower than it looks: 42...Bxe3 43.fxe3 Rdxg2 left 18 points a side, one bishop buying the e3 and g2 pawns, level. Count the pawns still in front of the king and the squares they no longer cover: after 43...Rdxg2 White held a4, e3 and h3 against Black's five and the second rank in front of the king was bare. An unplayed threat still costs him a move: 44...Nd2+ could not be played while the queen stood on b3, so the threat alone drove her to c3, off the b-file and the diagonal. The last two pieces must cover the escape squares: 52...Rc1 is mate because the b2 rook holds the second rank and the f3 knight holds e1 and g1, all three squares of the king on f1 covered; before the mating move count his empty squares and confirm each is held by a different piece. Limit: the count assumes the piece moved off the square was doing nothing else; it fails when it is your last guard (a bishop holding g7, a rook holding the seventh cannot be spent on a fork, and the move that wins a queen here loses the game there), so check what the clearing piece defended. `[C4 L3]`

## Overload in games: the trapped rook and the queen guarding g2 (course 6, lectures 127, 128)

4. First game: 17.Bf4 answers the attack on the queen with an attack on the queen and still hits the c5 bishop (answer an attack on your queen with a bigger attack). 17...Qe7 18.Qc3 Bd6 19.Bxd6 Rxd6 20.c5 bxc5 21.bxc5 puts the d6 rook under fire; 21...Rd7 22.Be4, stronger than it looks because the d7 rook must guard b7 and d8, Rb8 leaves the rook with no escape square (put his rook on a square with no exit). 23.Ne5 wins material if the rook moves, the e4 bishop covering b7 and d5; 23...Qf6 relies on the pin on the e5 knight and 24.Qg3 unpins it at once (test the pin he relies on and unpin your piece); 24...Rc7 25.Ng4 Qe7 26.Nf6+ Kh8 (forced) 27.Ne8 wins the exchange, taken when the rook has no square, and 28.Qxc7, 29.Rad1, 30.Rd8 and 31.Qxd8 take the back rank, trading into it when his queen must guard it, and Black resigned: a tactical plan, not a long plan (when his queen must guard a rook with no escape, every check wins material, or his back rank has one guard). Second game: 21.Nxh7 was the mistake (21.Rc5 first, pressing f7, was much better), but 21...Qxd4+ is only equal, so the tactic needs another move: 21...Qd5, the praised move, threatens ...Qxg2 mate and forces 22.Qh3, leaving the queen on the edge; 22...Qxd4+ 23.Kh1 (take on d4 with check while his king is on h1) Qf2 overloads the queen, which must guard g2 and watch the c1 rook; 24.Rc1 Bxg2+ works because 25.Qxg2 is forced, Qxg2+ 26.Kxg2 Nxh7 wins a piece (take the bishop, then the knight he left on h7), 27.Bxh7+ Kxh7 leaves an endgame miserable for White, and 28...Rad8, 31...Rxe1, 32...Rc1, 34...c4 and 37...cxb2 win pawns until White resigned (ask whether his queen has one job too many; use it when his knight takes on h7 and his queen must guard g2, his king has no escape from the checks, and the queenless endgame favours you). Limits: forcing moves work only while really forcing: if his queen can leave d8 with check or his rook reach a safe square, the checks run out and you traded a bishop for nothing; and an overload works only when the queen really has two jobs: if another piece can guard g2 the queen is free and your bishop loose; it worked because the c1 rook had no other guard. `[C6 L127, C6 L128]`

## Examples

### Example 1 · one knight, two squares (schematic) `[C1 L37]`

```text
  Position:  Black knight on f6 is the only defender of h7 and of d5 at the
             same time; White has a bishop and queen aimed at h7 and a rook
             eyeing d5.
  Line:      White attacks h7 with the bishop: the knight must hold. Then
             White attacks d5: the knight cannot be in two places, and one of
             the two attacks now wins material.
  Idea:      Do not attack the piece - attack job one, then job two. The
             overworked defender loses by arithmetic (L19).
  Source:    Middle Game Tips, overburdened-piece card, schematic
```

### Example 2 · the overloaded rook (schematic) `[C1 L37]`

```text
  Position:  Black rook on e8 is the only guard of the e4 pawn AND of the
             back rank, while White can threaten mate on the eighth rank.
  Line:      White takes the pawn: the rook must recapture; the back rank is
             then empty and mate follows. The rook could not do both jobs.
  Idea:      Back-rank weaknesses and loose pawns are the same bug when one
             piece defends them both (L24, L30).
  Source:    Middle Game Tips, overburdened-piece card, schematic
```

### Example 3 · The queen has no guard at all `[C12 L44]`

```text
  Position:  White: king g1, queen e2, rook e1, bishop d3, pawns a2, b2,
             f2, g2 and h3. Black: king g8, queen e7, rook f8, knight
             f7, pawns a7, b7, g7 and h6. White to move.
  Line:      1. Qxe7 Ng5 2. Bg6 Nh7 3. Bxh7+ Kxh7 4. Qxf8 and the rook
             falls too.
  Idea:      The black queen on e7 has no defender. The rook f8 and the
             knight f7 both have other jobs, so nobody can come to her
             help.
  Source:    Board from the puzzle file, checked with the engine:
             1. Qxe7 is its first choice, mate in 8.
```

### Example 4 · The rook that nothing guards `[C12 L44]`

```text
  Position:  White: king g1, rook d1, bishop c3, pawns a2, b2, f2, g2
             and h3. Black: king g8, rook d8, bishop e6, knight e7,
             pawns a7, b7, f7, g7 and h6. White to move.
  Line:      1. Rxd8+ Kh7 2. b3 a6 3. g4 h5 4. gxh5 Nd5 and White is a
             rook up.
  Idea:      The rook on d8 has no defender: the knight e7 cannot reach
             it and the bishop e6 looks at the other wing. The check
             keeps the king away from the square.
  Source:    Board supplied with the request, checked with the engine:
             1. Rxd8+ is its first choice, about +5.0; the count goes
             from -3 to +2.
```

### Example 5 · The knight d7 is not covered by the rook `[C12 L44]`

```text
  Position:  White: king g1, rook d1, bishop c3, pawns a2, b2, f2, g2
             and h3. Black: king g8, rook c8, bishop e7, knight d7,
             pawns a7, b7, f7, g7 and h6. White to move.
  Line:      1. Rxd7 Bf8 2. Rxb7 a5 3. Bxa5 Rc1+ 4. Kh2 Bd6+ and White
             keeps the material.
  Idea:      The rook c8 guards the c-file, not d7. The knight has no
             defender, and the b7 pawn falls behind it.
  Source:    Board supplied with the request, checked with the engine:
             1. Rxd7 is its first choice, about +2.9; the count goes
             from -3 to +2.
```

### Example 6 · Two defenders, one square `[C12 L44]`

```text
  Position:  White: king g1, queen d2, rooks d1 and e1, knight f3, pawns
             a2, b2, f2, g2 and h3. Black: king g8, queen e7, rook d8,
             knight e6, pawns a7, b7, f7, g7 and h6. White to move.
  Line:      1. Qxd8+ Qxd8 2. Rxd8+ Nxd8 3. Re8+ Kh7 4. Rxd8 and the
             last rook stays.
  Idea:      This is the classic picture. The rook d8 has two guards,
             the queen e7 and the knight e6. Each guard is pulled onto
             d8 in turn, and the third move collects everything.
  Source:    Board supplied with the request, checked with the engine:
             1. Qxd8+ is its first choice, about +9.2; the count goes
             from +5 to +8.
```

### Example 7 · The same knight, a second rook `[C12 L44]`

```text
  Position:  White: king g1, rooks c1 and d1, bishop c3, pawns a2, b2,
             f2, g2 and h3. Black: king g8, rook c8, bishop e7, knight
             d7, pawns a7, b7, f7, g7 and h6. White to move.
  Line:      1. Rxd7 Bb4 2. Rxb7 a5 3. Rd1 Bxc3 4. bxc3 and White is
             three points up.
  Idea:      The extra rook on c1 does not save the knight. Nothing
             guards d7, and the bishop must move away, so b7 goes next.
  Source:    Board supplied with the request, checked with the engine:
             1. Rxd7 is its first choice, about +7.8; the count goes
             from +2 to +5.
```

### Example 8 · The queen has no helper `[C12 L44]`

```text
  Position:  White: king g1, queen d2, rook e1, knight f3, pawns a2, b2,
             f2, g2 and h3. Black: king g8, queen d7, rook e8, knight
             e6, pawns a7, b7, f7, g7 and h6. White to move.
  Line:      1. Qxd7 Rf8 2. Qxb7 a5 3. Qa7 a4 4. Qxa4 and the a-pawn
             goes as well.
  Idea:      The black queen on d7 stands alone. The rook e8 has the
             e-file and the knight e6 has the centre; neither one can
             cover d7.
  Source:    Board supplied with the request, checked with the engine:
             1. Qxd7 is its first choice, about +9.6; the count goes
             from level to +9.
```

### Example 9 · The bishop that no one defends `[C12 L44]`

```text
  Position:  White: king g1, rook d1, bishop c3, pawns a2, b2, f2, g2
             and h3. Black: king g8, bishop d7, knight c6, pawns a7, b7,
             f7, g7 and h6. White to move.
  Line:      1. Rxd7 f6 2. Rxb7 a5 3. Rc7 Nb4 4. Rc8+ Kf7 and White is
             two pieces of material ahead.
  Idea:      The bishop d7 has no guard. The knight c6 has its own
             squares to watch, and it cannot reach d7 in one move.
  Source:    Board supplied with the request, checked with the engine:
             1. Rxd7 is its first choice, about +8.2; the count goes
             from +2 to +5.
```

### Example 10 · The bishop between two rooks `[C12 L44]`

```text
  Position:  White: king g1, rooks c1 and d1, bishop c3, pawns a2, b2,
             f2, g2 and h3. Black: king g8, rooks c8 and e8, bishop d7,
             pawns a7, b7, f7, g7 and h6. White to move.
  Line:      1. Rxd7 b5 2. Rcd1 a6 3. a3 Ra8 4. Re1 and White is a
             clean piece up.
  Idea:      Two black rooks stand on the eighth rank beside the bishop,
             and neither one can reach d7. A rook moves along lines; the
             square between two rooks is a blind spot.
  Source:    Board supplied with the request, checked with the engine:
             1. Rxd7 is its first choice, about +6.8; the count goes
             from level to +3.
```

### Example 11 · The knight takes on c5 `[C5 L95]`

```text
  Position:  White Qa7, Na4, Re2, Kf2, pawns c4 f4 a3 d3 h2. Black Qc6, Ne6,
             Kf6, Rb1, pawns g6 h6 c5 f5 d4. White to move.
             FEN 8/Q7/2q1nkpp/2p2p2/N1Pp1P2/P2P4/4RK1P/1r6
  Line:      1.Nxc5 Qxc5 2.Rxe6+ Kxe6 3.Qxc5 and White wins. If 1...Nxc5 then
             2.Qe7 mate.
  Idea:      The knight takes the c5 pawn to overload the queen, and the rook
             check then wins her on c5.
  Source:    "Missed opportunity (white played Qh7)", level 3 file, puzzle 265.
```

### Example 12 · The rook takes on g1 `[C5 L95]`

```text
  Position:  White Qb7, Re3, Ra1, Bc1, Ng1, Kh1, pawns a4 b2 g2 h2. Black Rc8,
             Kg8, Qe6, Ng6, Rd1, pawns f7 g7 h7 a5 b4. Black to move.
             FEN 2r3k1/1Q3ppp/4q1n1/p7/Pp6/4R3/1P4PP/R1Br2NK
  Line:      1...Rxg1+ 2.Kxg1 Rxc1+ 3.Kf2 Rc2+ and Black wins the queen.
  Idea:      The rook takes the knight and the second rook takes the bishop, and
             the queen on b7 cannot guard both squares in time.
  Source:    "Recovering material", level 3 file, puzzle 166.
```

### Example 13 · The queen goes to d8 `[C5 L115]`

```text
  Position:  White Qa5, Nd5, Bg5, Ke1, Bf1, pawns e4 h4 a2 b2 g2. Black Rc8,
             Ke8, Bf8, Rh8, Bd7, Nh1, pawns a7 f7 g7 h7 d6 e5. White to move.
             FEN 2r1kb1r/p2b1ppp/3p4/Q2Np1B1/4P2P/8/PP4P1/4KB1n
  Line:      1.Qd8+ Rxd8 2.Nc7 mate.
  Idea:      The queen gives herself up on d8, and the knight then mates on c7,
             because the bishop on g5 still covers d8.
  Source:    "Ganguly v Venkatesh", level 1 file, puzzle 609.
```

### Example 14 · The rook takes on a3 `[C5 L115]`

```text
  Position:  White Qe6, Bh6, Rb3, Ka2, Ne1, pawns d5 g5 a3 b2 f2. Black Ra8,
             Kh8, Be5, Qc1, pawns h7 d6 g6 c5. Black to move.
             FEN r6k/7p/3pQ1pB/2pPb1P1/8/PR6/KP3P2/2q1N3
  Line:      1...Rxa3+ 2.Kxa3 Qa1 mate. If 2.bxa3 or 2.Rxa3 then 2...Qxb2
             mate.
  Idea:      The rook takes the a3 pawn with check, and the queen then mates on
             the first rank.
  Source:    "Grigoriev v Nadisewa", level 1 file, puzzle 650.
```

### Example 15 · The bishop goes to f5 `[C5 L185]`

```text
  Position:  White Kb6, Rf4, Be4. Black Kd7, pawns e3 e2. White to move.
             FEN 8/3k4/1K6/8/4BR2/4p3/4p3/8
  Line:      1.Bf5+ Kd6 2.Rd4+ Ke7 3.Re4+ Kd8 4.Bd7 e1=Q 5.Bb5, and the checks
             continue, so White draws.
  Idea:      The bishop and the rook must stop two pawns at once, and the checks
             keep both of them from queening in peace.
  Source:    "Endgame study - R. Reti", level 9 file, puzzle 39.
```

### Example 16 · The rook goes to f8 `[C5 L185]`

```text
  Position:  White Kf2, Qf6, Rd6, pawns c4 a3 e3 b2 e2. Black Kg8, Qg4, Re8,
             pawns g6 h6. Black to move.
             FEN 4r1k1/8/3R1Qpp/8/2P3q1/P3P3/1P2PK2/8
  Line:      1...Rf8 2.Rd8 Qh4+ and the white queen is won.
  Idea:      The white queen must guard f6 and the rook on d6, and the rook move
             and the check then make one of the two jobs fail.
  Source:    "Play by Chekhover", level 3 file, puzzle 179.
```

### Example 17 · the bishop that emptied d2 `[C4 L3]`

```text
  Position:  White Kh1, Qb3, Bb2, Ne6, pawns a4, e3, f2, g2, h3; Black Kg8,
             Rd2, Rg6, Bc5, Nh4, pawns b6, e4, f7, g7, h6; White to move, 19
             points against 21. The d2 square holds a Black rook.
  Line:      40.Nf4 Rg5 41.Kg1 Nf3+ 42.Kf1 Bxe3 43.fxe3 Rdxg2 44.Qc3 Rh2 45.Ne2
             Kh7 46.Qc8 Rh1+ 47.Kf2 Nd2 48.Ng3 Rh2+ 49.Kg1 Nf3+ 50.Kf1 Rxb2
             51.Qc7 Rc5 52.Qf4 Rc1#. The alternative 43.Qxe3 loses to 43...Rd1+
             44.Qe1 Rxe1 mate, and 42...Rdxg2 first leaves the bishop on c5 and
             d2 still occupied.
  Idea:      Black wanted the knight on d2, so he spent a bishop to empty it;
             the recapture was forced, and the last two pieces covered every
             square around the king.
  Source:    Jaime Sunye Neto v Garry Kasparov, World Under 26 Team
             Championship, 1981, 0-1
```

### Example 18 · one queen, two defended pawns `[C4 L3]`

```text
  Position:  White Kg1, Qd4, Ra5, Rc2, Bf1, pawns a3, b4, e3, f3, g3, h2; Black
             Kg8, Rb8, Ra7, Qb6, Be6, pawns a6, c6, d5, f7, g7, h7; White to
             move, 28 points each. The queen on b6 guards c6 and a7 at the same
             time. FEN r5k1/p1r2ppp/1qp1b3/2Rp4/3Q4/4PPP1/PPR4P/5BK1 w - - 3 24
  Line:      24.b4 a6 25.Ra5 Rb8 26.a3 Ra7 27.Rxc6 Qxc6 28.Qxa7 Ra8 29.Qc5 Qb7
             30.Kf2 h5 31.Be2 g6 32.Qd6 Qc8 33.Rc5 Qb7 34.h4 a5 35.Rc7 Qb8
             36.b5 a4 37.b6 Ra5 38.b7 and Black resigned.
  Idea:      Two pawns stood on one queen's lines, so taking the cheap one
             pulled her off the file and the expensive one fell; the count is
             of targets against the single piece that answers for both.
  Source:    Akiba Rubinstein v Georg Salwe, Lodz, 1908, 1-0
```

### Example 19 · the bishop on f4 `[C6 L127]`

```text
  Position:  Botvinnik-Sharov, Championship of Rabpros 1929, after 17.Bf4.
             White has the king on g1, the queen on d3, the rooks on a1 and
             e1, the bishops on c2 and f4, the knight on f3, and pawns on a3,
             b4, c4, f2, g2 and h2. Black has the king on g8, the queen on c7,
             the rooks on a8 and d8, the bishops on c5 and c8, the knight on
             f8, and pawns on a7, b6, e6, f7, g7 and h7. Black to move.
  Line:      17...Qe7 18.Qc3 Bd6 19.Bxd6 Rxd6 20.c5 bxc5 21.bxc5.
  Idea:      The zwischenzug on d8 started the trouble. 17.Bf4 answers the
             queen and still attacks c5, and 20.c5 21.bxc5 then drive the rook
             from d6.
  Source:    "middlegame planning games.pgn", game 21, moves as in the file.
```

### Example 20 · the knight comes to e8 `[C6 L127]`

```text
  Position:  Botvinnik-Sharov, Championship of Rabpros 1929, after 27.Ne8.
             White has the king on g1, the queen on g3, the rooks on a1 and
             e1, the bishop on e4, the knight on e8, and pawns on a3, c5, f2,
             g2 and h2. Black has the king on h8, the queen on e7, the rooks
             on b8 and c7, the bishop on c8, the knight on f8, and pawns on
             a7, e6, f7, g7 and h7. Black to move.
  Line:      27...Qxe8 28.Qxc7 Rb2 29.Rad1 Kg8 30.Rd8 Qxd8 31.Qxd8.
  Idea:      26.Nf6+ 26...Kh8 and 27.Ne8 win the exchange, because the queen
             cannot guard c7 and e8 at once. 30.Rd8 then takes the back rank,
             and the queen on c7 covers d8.
  Source:    "middlegame planning games.pgn", game 21, moves as in the file.
```

### Example 21 · the queen goes to f2 `[C6 L128]`

```text
  Position:  Poliak-Botvinnik, match-tournament of the VUZ 1929, after
             21.Nxh7. White has the king on g1, the queen on d3, the rooks on
             e1 and f1, the bishop on b1, the knight on h7, and pawns on a3,
             b2, d4, f4, g2 and h2. Black has the king on g8, the queen on d6,
             the rooks on a8 and e8, the bishop on b7, the knight on f8, and
             pawns on a7, b6, c5, f7 and g7. Black to move.
  Line:      21...Qd5 22.Qh3 Qxd4+ 23.Kh1 Qf2 24.Rc1 Bxg2+ 25.Qxg2 Qxg2+
             26.Kxg2.
  Idea:      21.Nxh7 was the mistake the lecture explains. 21...Qd5 threatens
             mate on g2 and forces the queen to h3, and 22...Qxd4+ 23...Qf2
             then overload it.
  Source:    "middlegame planning games.pgn", game 23, moves as in the file.
```

### Example 22 · the knight on h7 falls `[C6 L128]`

```text
  Position:  Poliak-Botvinnik, match-tournament of the VUZ 1929, after
             26.Kxg2. White has the king on g2, the rooks on c1 and f1, the
             bishop on b1, the knight on h7, and pawns on a3, b2, f4 and h2.
             Black has the king on g8, the rooks on a8 and e8, the knight on
             f8, and pawns on a7, b6, c5, f7 and g7. Black to move.
  Line:      26...Nxh7 27.Bxh7+ Kxh7 28.Kf3 Rad8 29.Rcd1 Kg6 30.Rfe1.
  Idea:      26...Nxh7 takes the knight back and wins a piece. 27.Bxh7+
             27...Kxh7 then leaves the endgame that the lecture calls
             miserable for White, with the rooks on the only open files.
  Source:    "middlegame planning games.pgn", game 23, moves as in the file.
```


## Where each part comes from

- `[C1 L37]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - Middle Game Tips, the overburdened-piece card. Sent 2026-12-07. Also: "Chess Mastery Manual: 400 to 3000 Elo", sent 2026-12-07.
- `[C12 L44]` From the section on the overloaded piece: one defender with two jobs. The transcripts give the idea, not the boards. One board here shows the classic picture, with two defenders on one square. The others show the same weakness in a plainer form: the piece that should guard the square has another job, so the square has no guard at all. Every line was checked with Stockfish 19.
- `[C5 L95]` Lecture on overloading, 12/9/2026. The examples are level 3 puzzles; the lecture's games are not in the files.
- `[C5 L115]` Lecture on queening a pawn, 12/9/2026. The examples are level 1 puzzles; the lecture's games are not in the files.
- `[C5 L185]` Lecture on the mating net and the overloaded defence, 12/9/2026. The examples are level 9 and level 3 puzzles; the lecture's games are not in the files.
- `[C4 L3]` Kasparov against Sunye Neto, World Under 26 Team Championship 1981, 0-1. The structural feature is Black's isolated d5 pawn, accepted in a Tarrasch in return for the f2 soft spot, and an ending in which two rooks, a bishop and a knight face a queen, a bishop and a knight.
- `[C6 L127]` Lecture 87 of the middle game planning course. The game is game 21 of "middlegame planning games.pgn", Botvinnik-Sharov, Championship of Rabpros 1929; the lecture says 1929 and the Championship of Rabpros, and calls the opponent Shirov. Both examples use it.
- `[C6 L128]` Lecture 88 of the middle game planning course. The game is game 23 of "middlegame planning games.pgn", Poliak-Botvinnik, match-tournament of the VUZ 1929; the lecture says 1929 and a match tournament, and calls the opponent Abram Borisovich Polyak. Both examples use it.

