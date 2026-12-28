# U125 · The weakness of the last move

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U040](../part-04/U040-deflection.md) Deflection: force the defender off its duty, [U051](../part-04/U051-back-rank.md) The back rank, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U124](U124-spices.md) The spices of a forcing move: what a forcing move must also gain

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *common square* → [U126](U126-common-squares.md); *lock* → [U128](U128-lock-king.md); *downside* → [U129](U129-downsides.md); *outpost* → [U142](../part-08/U142-outposts.md); *rook lift* → [U150](../part-08/U150-rook-lift.md); *two weaknesses* → [U156](../part-08/U156-two-weaknesses.md).

**Merges 20 source lessons:** C5 L45 *Weakness Of The Last Move*; C6 L16 *The Weakness Of The Last Move*; C2 L13 *The Weakness Of The Last Move: Keen Observer*; C8 L16 *The Weakness Of The Last Move*; C8 L61 *One Check, Then The Squares It Leaves*; C8 L94 *The Delayed Weakness*; C8 L178 *The Downside Of The Last Move*; C8 L211 *A New Weakness Creates A New Check*; C8 L277 *The Queen Check On F6*; C8 L288 *The Queen Check On E1*; C8 L298 *The Rook Check On E8*; C8 L300 *The Knight Check On A2*; C8 L301 *The Rook Check On E1*; C8 L310 *The Knight Capture On F7*; C8 L324 *The Rook Capture On E6*; C8 L334 *The Knight Capture On B7*; C8 L341 *The Rook Check On B8*; C8 L344 *The Knight Move To E5*; C8 L363 *The Bishop Capture On E3*; C8 L375 *The Rook Move To C8*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The idea

1. Every move leaves a weakness: the piece that moved is no longer on the square it guarded, and every move takes new squares and gives up the squares it covered before. That gap is the weakness of the last move: a fact about square control, not a feeling, so say which square the move stopped covering. The weakness is a form of deflection: he deflected his own guard away and you hit the square he left. It is a tool for variations, used while you calculate, one half move at a time. It matters only when it can be exploited: a weakness with no follow-up is worth nothing and the next check is the better candidate. It expires: he repairs it with his next move, so the follow-up must be ready; a forcing move that uses it is best because the opponent has no time to repair it. Two kinds exist: a neglected square and a loosened pawn; the killer square usually appears one move later and the second weakness arrives for free. The same idea explains everyday losses (a rook lifts to attack and leaves the back rank, and mate follows), so ask the same question about your own last move before you play it. Procedure: say what the last move stopped covering, look for a forcing move onto the weak square or line, check the follow-up two moves deep, if it cannot be exploited try the other checks, look at your own last move with the same question, choose the line with the shortest proof; list his loose squares and the pieces that guard them, list your checks and note which guard each pulls away, take the check that removes the guard you need, and if his defence holds keep the strong piece and collect material. Tips: a knight that leaves f3 no longer covers h4; a rook that lifts leaves the back rank; ask "what is left behind" after every move, yours first; a weakness is a candidate, not a win; after his move name the squares it stopped guarding; compare two checks by the guard each removes; the first check is not always best, look for the check that drags his piece off the square that matters; keep the strong piece on the board (a queen that stays wins more games than a queen that goes for one mate that fails); if the mate fails, keep the queen and take material. The hat is observation, not planning: ask what his last move stopped covering, and check your own last move for the square it emptied. Limit: a deflection that costs you a tempo can lose the attack, so take it only when the new square is one you can use at once; square control is not the whole game (a move can give up a square and still be best because the opponent cannot reach it in time; the calculation decides, not the rule); observation without calculation loses games too (in the Drabke game the natural 25.Nxe4? would have let Black back in with ...Bxe4 and ...fxe4, and the move that worked was 25.Nxd6!, which made the f2 knight the loose piece, L13 p.12); a weakness that changes nothing is not a weakness (after 10.Nc3 in the Fossum game the same position held comfortably, so the hat has to be able to say no, L1 p.11); the spice points the search in a direction and does not prove the move. `[C5 L45, C2 L13, C8 L16]`

## In the middlegame plan (course 6, lecture 16)

2. A pawn on b5 that leaves c5 weak gives the plan at once: take on d5, trade the dark bishop, put the knight on c5; trade the bishop that defends the square you want. A rook that leaves the back rank for an attack leaves two weaknesses: the back rank and the rook itself; the weakness of the last move is the fastest plan, so when his rook goes to h4, hit it. One move can answer both of his weaknesses: a queen that hits d8 and h4 at the same time. Check the checks: Qe7+ beats Qd8+ because it takes e8 from the king. Procedure: look at his last pawn move and the square it leaves, trade the bishop that covers that square, put the knight on the square behind a pawn of yours, when his rook leaves the first rank count the back-rank mate, choose the check that takes a square, not the one that only gives check. Tips: 11.Bxd5 exd5 12.Bg5 trades the bishop that guards the dark squares near the king; the knight goes d2-b3-c5: three moves, one plan; a rook on h4 has no retreat and no defender; a queen on g5 looks at d8 and h4 at the same time. Limit: the c5 outpost is worth nothing when his knight covers c5 or when your knight has no support from a pawn; then the square is a place to stand, not a plan, and the attack must wait for his next pawn move. `[C6 L16]`

## Worked check lectures (course 8)

3. Lecture 61: one check exists, so it goes first on the list; do not skip it because it looks weak on the surface. The first check forced a block, and the block gave the king less space; the check that followed gave up a bishop, and that was the point: the queen had to leave e8; a piece that leaves a square is a weakness of the last move, and the last check mated on that square. Step through the line move by move when you cannot see it in your head. Procedure: play the one check and the reply, name the square each piece left, look for the next check on that square, give material only if the square is worth more, confirm the mate, play the line in your head first if you can. Tips: a check that looks weak can still be the entry; a piece offer is cheap to calculate (one reply); go move by move when the line is long. Limit: a long forcing line can be wrong at the last move and the squares the defender leaves are not always worth a piece; the transcript's line is forced and mates; without a forced finish keep the material. `[C8 L61]`
4. Lecture 94: two checks existed, the bishop capture on f6 and the rook capture on f8. Bxf6 was dropped (it gave the opponent time and then the knight could block on g8); Rxf8 was the move: the bishop had to take and the capture made f6 weak. The weakness arrived one move late, which made it easy to miss: the bishop could still reach f6 and the mate followed; a weakness can appear after the recapture, not before it, so calculate the recapture before you judge a capture. Procedure: list the checks, play each and its forced recapture, name the square that is weak after the recapture, find the check on it, mate, drop the checks that give the opponent a free move. Tips: a weakness can come one move late; a quiet check gives the opponent time; a block can be the defender's only resource. Limit: a delayed weakness can be repaired before you reach it and the recapture may improve the defender's position; the transcript's line is forced; when the defender has time the late weakness is no weakness. `[C8 L94]`
5. Lecture 178: the enemy check on g7 looked dangerous and the knight on e6 covered it; White had the move, an advantage. Many checks were listed; the king was in a cage so the checks were attractive but most led nowhere. The bishop check on h3 was the useful one: it forced the queen move, creating a downside of the last move: the queen was an unprotected piece; a loose piece tends to be lost, so the checks were filtered by that one downside; the rook check on a1 went for the loose queen and the material came. Name the downside and let it order your checks. Procedure: note that you have the move and stay calm, list the checks and name the spice of each, look for a downside of the enemy position such as a loose piece, keep only the checks that hit it, play the check then take the loose piece, count the material. Tips: a forced reply can make a piece loose; order the checks by the downside they hit; a king in a cage is not always the target. Limit: the loose piece can be defended in time and the forcing check can cost a tempo; the transcript's line wins material; confirm the piece is still loose after the forced reply. `[C8 L178]`
6. Lecture 211: the checks were listed first, the queen checks on g8, h8, g7 and f5, and none did anything: one only gave away the line, one lost the queen, one restricted the king with no piece to use it; the captures were just as bad. So the major threats were listed: no mate in one, but an attack on the queen: the rook move to d8 attacked the black queen on e8. Black does not want to lose the queen, so the queen takes the rook on d8, the answer the move forces; the capture created a new weakness: the black queen is now an unprotected piece (before the move, the rook on e7 protected it). So the checks were read again and the queen check on h8 became great: it hits the unprotected queen on d8, the king must go to f7 and the queen takes. Procedure: list the checks and drop the pointless, list the captures and drop the hopeless, look for a major threat (mate in one, or an attack on the queen), play the threat that forces the answer you want, after the forced change read the checks again, take the piece that lost its defender. Tips: a new move can create a new weakness, not only use an old one; a check you dropped can be best one move later; an unprotected queen is the target of a check; force the change first, then look at the checks again. Limit: Black may also move the king instead of taking the rook; then the rook stays on d8 and the win looks different; count the enemy answers before you call the position winning. `[C8 L211]`
7. Lecture 277: a move that safeguards a piece can still create a weakness of the last move: Bf5 locks the rook out of the f-file, but the bishop on f5 cannot defend f6, so Qf6+ is a check; the king must step back to g8 and Rh8# is mate because the queen covers h8. A weakness of the last move can turn a slow win into a swift one. Procedure: notice the opponent's last move and what it locks or leaves, check all checks with that weakness in mind, find the check the last move cannot meet (Qf6+), follow the king to g8, look for the mating square the queen now covers (h8), play the rook there. Tips: a move that saves a piece can still weaken a square; the bishop on f5 is in the way of the rook on f3; Rh8# is mate, not just a check. Limit: a weakness of the last move is only real if you can exploit it now; if the defender can move in time the check only spends a tempo and the opponent untangles; the second example shows a weakness that looked real but the defender could still cover. `[C8 L277]`
8. Lecture 288: Qxe1+ creates a weakness of the last move and forces the king to take or move; after Nxe1 Rxe1+ the king on f2 loses to Rf1+ and Ng3+ (Rf1+ Kxf1 Ng3+ wins a piece); the weakness of the last move (g3) becomes the mating square; if the king hides on h2, Bxf4+ wins. Qxe1+ is crushing because it creates the weakness and wins the rook; the final position is a piece up. Tips: the king has no safe square; Rf1+ and Ng3+ exploit the weakness on g3. Limit: a check that creates a weakness only works if it is exploitable; if the opponent can cover the square or give a check first, the check only spends time; the second example shows a check that looked like it created a weakness but the opponent escaped. `[C8 L288]`
9. Lecture 298: the queen is the only defender of g7, so g7 is vulnerable. Re8+ creates a weakness of the last move (Qxe8 loses to Qg7#); after Kf7, Qg7+ Kxe8 Qf8# mates. A check that forces the opponent to take a defender is very strong; Bh6 cuts across and provides the killer square f8; the king is in a cage and the checks are forced. Procedure: play Re8+ Kf7, play Qg7+ Kxe8 Qf8#, verify the mate. Limit: a check that forces a defender to take only works if the mating square is really covered; if the opponent can block or move the king the check only spends time; the second example shows a check that looked winning but the opponent escaped. `[C8 L298]`
10. Lecture 300: Na2+ creates a weakness of the last move (e4): after Kd1 Nxc3+ bxc3 Qxd2+ Kxd2 Rxe4 wins the exchange. The king is a bad protector; e4 and d2 are subtle downsides; the opponent's pieces are only protected by one piece; check all checks when subtle downsides exist; verify the opponent cannot save the rook. Tips: Nxc3+ is the follow-up; Qxd2+ wins the exchange. Limit: a check that weakens a square only works if the square is really exploitable; if the opponent can cover it or give a check first, the check only spends time; the second example shows a weakness that looked real but the opponent covered it. `[C8 L300]`
11. Lecture 301: Re1+ creates a weakness of the last move: Re1+ Rxe1 Qxe1+ Rxe1 Rxe1+ drives the king; Bf1 Bxf2+ Kh1 Rxf1# mates. The weakness of the last move (f2) becomes the mating square (f2 is the killer common square); the king has no escape; the queen is unprotected and hitting it is a major threat; check every reply is forced. `[C8 L301]`
12. Lecture 310: Nxf7 wins at least the exchange; after Kxf7, Bg6+ loses the queen. The weakness of the last move (d8) is an unprotected piece; a forcing capture that wins material in all variations is very strong; the opponent's queen is unprotected, so check all checks when the queen is vulnerable; follow other replies (win at least the exchange) and verify the opponent cannot save the queen. Limit: a capture that wins material only works if the opponent cannot save the piece; if the king can escape or cover the square, the capture loses material; the second example shows a capture that looked winning but the opponent saved the piece. `[C8 L310]`
13. Lecture 324: Rxe6+ Kxe6 Qf7+ mates (or Qf7+ Bxf7 Ne8); Rxe6+ creates a weakness of the last move (f7 undefended) and Qf7+ is the follow-up; the king is in a cage and two winning lines exist. `[C8 L324]`
14. Lecture 334: Nxb7+ Bxb7 Qxd7+ mates; Nxb7+ creates a weakness of the last move and Qxd7+ is the final blow; the opponent resigned. `[C8 L334]`
15. Lecture 341: Rb8+ exploits a downside of the last move (the queen on a8 is unprotected); Qh8+ then wins the queen. A check that exploits a downside is very strong. Limit: it only works if the downside is real; if the opponent can defend or move the king, the check only spends time; the second example shows a case that failed. `[C8 L341]`
16. Lecture 344: Ne5 exploits a weakness of the last move (g6) and threatens mate in one; Rg6 is the follow-up. A knight move can be stronger than a check; the king is in a cage and the threat is forced. Limit: a knight move only works if the threat is real; if the opponent can block or move the king, the move only spends time; the second example shows a failing knight move. `[C8 L344]`
17. Lecture 363: Bxe3 fxe3 Nc2 Rf1 Nxe3+ wins material (black to play); Bxe3 creates a weakness of the last move and Nxe3+ is the final blow. A capture that creates a weakness is very strong. Limit: it only works if the weakness is exploitable; if the opponent can cover the square or give a check first, the capture only spends time. `[C8 L363]`
18. Lecture 375: Rc8 wins (1...Rxc8 Rxc8 or 1...Bxc8 Qxd8++) (white to play); Rc8 is a major threat (not a check) and Qxd8++ is the final blow. A major threat can be stronger than a check. Limit: a major threat only works if the opponent cannot defend; if the opponent can block or move the king, the threat only spends time; the second example shows a failing threat. `[C8 L375]`

## Examples

### Example 1 · The f-pawn is pulled away `[C5 L45]`

```text
  Position:  White Qb5, Nd4, Ra1, Nb1, Bc1, Rf1, Kg1, pawns c3 a2 b2 g2 h2.
             Black Ra8, Ke8, Ng8, Rh8, Bg7, Qc6, Ne5, pawns a7 d6 e6 h6 g5 f4.
             Black to move.
             FEN r3k1nr/p5b1/2qpp2p/1Q2n1p1/3N1p2/2P5/PP4PP/RNB2RK1
  Line:      1...Nf3+ 2.gxf3 Bxd4+ 3.cxd4 Qxb5 and Black is a piece up. If
             2.Kh1 then 2...Nxd4 wins the piece.
  Idea:      The check pulls the g2 pawn away from f3, and the bishop then
             removes the guard of the white queen.
  Source:    "Thomas v Horne", level 9 file, puzzle 466.
```

### Example 2 · The bishop has no way out `[C5 L45]`

```text
  Position:  White Ba6, Qf4, Rd3, Kb1, Rh1, pawns b3 f3 a2 c2 g2 h2. Black
             Rb8, Kg8, Rb6, Qc6, Be6, pawns a7 e7 f7 h7 g6. Black to move.
             FEN 1r4k1/p3pp1p/Brq1b1p1/8/5Q2/1P1R1P2/P1P3PP/1K5R
  Line:      1...Ra8 2.Bc4 Qxc4 and Black wins a piece. If 2...Bxc4 then
             3.Rc3 saves the bishop.
  Idea:      The rook moves to a8 and shuts the last square of the bishop;
             the capture comes on the next move.
  Source:    "Xie Jun vs. Lalic", level 9 file, puzzle 416.
```

### Example 3 · the knight arrives on c5 `[C6 L16]`

```text
  Position:  Botvinnik-Khavin, USSR Championship 1944, round 5, after
             20...Rh4. White has the king on g1, the queen on f4, the rooks on
             c1 and e1, the knights on c5 and e2, and pawns on a2, b2, d4, f2,
             g2 and h2. Black has the king on g8, the queen on d8, the rooks
             on f8 and h4, the bishop on c8, the knight on d6, and pawns on
             a6, b5, d5, f7, g7 and h7. White to move.
  Line:      21.Qf3 Nf5 22.Rcd1 Re8 23.Ng3 Rxe1+ 24.Rxe1 Ne7.
  Idea:      The rook on h4 and the back rank are two weaknesses of one move.
             White hits the rook with the queen, and the plan on c5 is already
             in place.
  Source:    "middlegame planning games.pgn", game 124, moves as in the file.
             The lecture shows the same game.
```

### Example 4 · one queen, two weaknesses `[C6 L16]`

```text
  Position:  Botvinnik-Khavin, after 28...Qd6. White has the king on g1, the
             queen on c1, the rook on e1, the knights on b3 and g3, and pawns
             on a2, b2, d4, f2, g2 and h3. Black has the king on f8, the queen
             on d6, the rook on h4, the bishop on c8, the knight on c6, and
             pawns on a6, b5, d5, f7, g7 and h7. White to move.
  Line:      29.Na5 Bd7 30.Nxc6 Qxc6 31.Qg5 Rh6 32.Qe7+ Kg8 33.Qd8+ Be8
             34.Qxe8+ Qxe8 35.Rxe8#.
  Idea:      The queen on g5 hits d8 and h4 together, so Black must choose
             which weakness to keep. The check on e7 takes e8 from the king,
             and the mate falls on the back rank.
  Source:    "middlegame planning games.pgn", game 124, moves as in the file.
```

### Example 5 · the bishop with two jobs `[C2 L13]`

```text
  Position:  1.b3 Nf6 2.Bb2 g6 3.c4 Bg7 4.g3 O-O 5.Bg2 d6 6.d4 c5
             7.dxc5 Qa5+ 8.Qd2 Qxc5 9.e4 Nc6 10.Ne2 (the disaster; 10.Nc3
             was the move) Bh3!. The knight has stopped covering h3, and the
             g2 bishop is the only guard of e4.
  Line:      11.b4 (11.Bxh3 Nxe4 12.Qc2 Qxf2+! 13.Kd1 Qe3 wins) Qxc4
             12.Na3 Nxe4 13.Nxc4 Nxd2 14.Bxc6 Nxc4 15.Bxg7 Kxg7 16.Bxb7
             Rab8 17.Bd5 Rxb4 18.Nf4 Bf5 19.a3 Ra4 20.O-O Rc8 21.Rfe1 e6
             22.Bb7 Rb8 23.Bg2 Rxa3 (0-1).
  Idea:      One observation, one move: the square the knight left is the
             square the bishop used (L13 p.2, p.3).
  Source:    Oystein Boyum Fossum v Carlsen, Norwegian junior championship
             2003, round 2 (0-1, Carlsen was Black)
```

### Example 6 · the loosened pawn and the king hunt `[C2 L13]`

```text
  Position:  1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 dxc4 5.a4 Bf5 (the Czech
             variation of the Semi-Slav) 6.Nh4 (the Bled attack) Bd7
             7.e3 b5 8.Nf3 Qb6? 9.Ne5 Bc8 - the last move was forced and it
             admits that b5 is loose.
  Line:      10.axb5 cxb5 11.Nxb5! Qxb5 12.Bxc4 Qb7 13.Bxf7+ Kd8 14.Bd2
             e6 15.Ba5+ Ke7 16.Qa4 (Qa3+ threatened) Nd5? 17.Qe8+! (17.Qa3+
             Kf6 would have been no more than equal) Kf6 18.Ng4+ Kg5
             19.h4+ Kxg4 20.Bxe6+ Bxe6 21.Qxe6+ Kh5 22.g4 mate (1-0).
  Idea:      The sacrificed knight bought two pieces and the king; then a
             second weakness of the last move (16...Nd5) finished it
             (L13 p.7, p.8).
  Source:    Carlsen v Lorenz Maximilian Drabke, First Saturday GM
             tournament 2003, round 3 (1-0)
```

### Example 7 · The queen left the bishop `[C8 L16]`

```text
  Position:  White: Kc1, Qe2, Rd1, Rh1, Bd2, Bd3, Nb3, Nc3, pawns a2, b2, c2,
             e4, g5, h2. Black: Ke8, Qc7, Ra8, Rh8, Bb7, Be7, Ne5, Ng4,
             pawns a6, b5, d7, e6, f7, g7, h7. Black to move.
  Line:      1...b4 2.Nb1 Nf2 3.Qxf2 Nxd3#. The pawn attacks the knight, the
             second knight jumps to f2, and the queen must take it.
  Idea:      The queen on e2 was the only defender of the bishop on d3. When
             it took on f2, the bishop was lost with mate. The weakness came
             from White's own last move, and that is the move to check first.
  Source:    Resource file, puzzle 1046, Jelic-Predojevic 2006. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 8 · The rook left b7 `[C8 L16]`

```text
  Position:  White: Kh2, Qc6, Rb1, pawns a4, f2, g2, h4. Black: Ka6, Re5,
             Rb7, Be2, pawns a5, b6, f5, g6, h7. White to move.
  Line:      1.Rxb6+ Rxb6 2.Qa8#. The rook takes on b6, the rook on b7 takes
             it back, and the queen mates on a8.
  Idea:      The recapture on b6 takes the rook off b7, and the queen on a8
             covers that square. The move that repaired the check was the move
             that lost. Every recapture is a candidate for this weakness.
  Source:    Resource file, puzzle 10583, Tartakower-Reti 1920. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 9 · The bishop on f7 `[C8 L61]`

```text
  Position:  White: Kg1, Qd1, Ra1, Re5, Bc1, Be6, Nf3, pawns a2, f2, g2, h3.
             Black: Ke8, Qh5, Ra8, Rh8, Bb5, Bf8, Nc3, Na6, pawns a7, b7, g7,
             h7. White to move.
  Line:      1.Bf7+ Kxf7 2.Qb3+ Kg6 3.Qe6#. The bishop checks on f7 and is
             taken, and the queen checks twice and mates on e6.
  Idea:      The first check pulls the king away from the bishop on f8, and the
             queen uses the squares the king leaves. The piece offer buys the
             squares.
  Source:    Resource file, puzzle 1846, de Kleuver-Swiecik 1994. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 10 · The knight on e6 `[C8 L61]`

```text
  Position:  White: Kb1, Qd3, Rg2, Nf4, Nd7, pawns a3, b2, e3, h4. Black: Kh7,
             Qe7, Rc7, Bh8, Ne4, pawns a6, b5, f7, h6. White to move.
  Line:      1.Ne6 Qxe6 2.Nf8#. The knight goes to e6 and gives itself, the
             queen takes it, and the second knight mates on f8.
  Idea:      The first knight takes the escape square and leaves f8 free for
             the second one. One check, one quiet mate.
  Source:    Resource file, puzzle 59, Timman-Hubner 1982. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 11 · The rook on g2 `[C8 L94]`

```text
  Position:  White: Kg1, Qd6, Rd1, Bg3, Nf1, pawns b5, c4, f3, g2, h2. Black:
             Kg8, Qh5, Ra2, Bb7, Ne6, pawns b6, f7, g7, h7. Black to move.
  Line:      1...Rxg2+ 2.Kxg2 Qxf3+ 3.Kh3 Qh5+ 4.Bh4 Ng5+ 5.Kg3 Qf3#. The
             rook takes on g2 and is taken, and the queen mates on f3.
  Idea:      The rook offer pulls the king out, and the follow-up comes after
             the recapture. The weakness arrives late and still wins.
  Source:    Resource file, puzzle 617, Dearing-Kunte 1999; first used in L72.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 12 · The queen on f7 `[C8 L94]`

```text
  Position:  White: Kg1, Qh5, Rc1, Re1, Bd3, Ne5, pawns a3, b2, d4, f2, g2, g3.
             Black: Kg8, Qd6, Rc8, Rd8, Bf6, Bb7, Nc7, pawns a7, b5, e6, g7,
             h6. White to move.
  Line:      1.Qf7+ Kh8 2.Ng6+ Kh7 3.Ne7+ Be4 4.Bxe4+ Kh8 5.Qg6 Bxe7
             6.Qh7#. The queen checks on f7, the knight comes in, and the queen
             mates on h7.
  Idea:      The queen takes the squares around the king, and the knight joins
             late. The mate is on the square the king has left.
  Source:    Resource file, puzzle 14040, Hodgson-Trevelman 1995; first used in
             L81. FEN and line checked with python-chess; mate confirmed.
```

### Example 13 · The rook takes on g7 `[C8 L178]`

```text
  Position:  White: Kf2, Rc7, Nh5, pawns a2, b2, d4, g3, h4. Black: Kg6, Re4,
             Nh6, pawns a7, d5, e6, g7. White to move.
  Line:      1.Rxg7+ Kxh5 2.Rg5#. The rook takes on g7 with check, the king
             takes the knight on h5, and the rook mates on g5.
  Idea:      The first check makes the knight on h5 loose, and the second check
             mates on the file. The downside is created by the check.
  Source:    Resource file, puzzle 10538, Amura-Bulcourf 1996; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 14 · The queen on a8 `[C8 L178]`

```text
  Position:  White: Kb1, Qc6, Rd1, Rf1, pawns a2, b2, c3, d6, g3, h2. Black:
             Ke8, Qe5, Rd7, Rf8, Bg7, pawns b5, e6, h7. White to move.
  Line:      1.Qa8+ Rd8 2.d7+ Ke7 3.Qa3+ b4 4.Qxb4+ Qd6 5.Qxd6#. The queen
             checks on a8, the rook blocks on d8, and the pawn checks on d7.
  Idea:      Each check forces a piece onto a worse square, and the loose pieces
             are taken. The mate comes on d6.
  Source:    Resource file, puzzle 14011, Baklan-Belozerov 2006; first used in
             L73. FEN and line checked with python-chess; mate confirmed.
```

### Example 15 · The rook goes to d8 `[C8 L211]`

```text
  Position:  White: Kg1, Rd3, Qh7, pawns a2, b2, c2, f4, g4, h3. Black: Kf8,
             Qe8, Re7, pawns a6, b7, c6, e6, g7, h6. White to move.
  Line:      1.Rd8 Qxd8 2.Qh8+ Kf7 3.Qxd8. The rook attacks the queen, the
             queen takes, and the queen check on h8 wins the queen back.
  Idea:      The rook move on d8 forces the queen to take, and that takes the
             queen away from the rook on e7 that protected it. The check on h8
             uses the new weakness, and the queen goes to d8 along the empty
             back rank.
  Source:    Transcript position, board image sent 10.12.2026. FEN and line
             checked with python-chess.
```

- Example 2 - The Queen On B3 `[C8 L211]` is the same position and line as U031 Example 49 ([U031](../part-04/U031-pin-exploit.md)).
### Example 16 · the queen checks on f6 `[C8 L277]`

```text
  Position:  White: Ke1, Qh4, Rs d4, h6, pawns a2, c3, c4, e3, g3. Black: Kg7,
             Qe8, Rs a8, f3, Bf5, pawns a7, b7, c7, d6. White to move.
  Line:      1.Qf6+ Kg8 2.Rh8#.
  Idea:      Black's Bf5 safeguarded the bishop but locked the rook out of the
             f-file and could not defend f6. Qf6+ forced Kg8, and Rh8# mated
             because the queen on f6 covered h8. The weakness of the last move
             turned a slow win into a swift one.
  Source:    Resource file, puzzle 1382, Winter-Gemzoe, Folkestone 1933. FEN
             and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L277]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 17 · the queen checks on e1 `[C8 L288]`

```text
  Position:  White: Kg1, Qh5, Re1, Bf6, Nf3, pawns a2, d3, f4, g2, h3. Black:
             Kg8, Qe6, Re8, Bd6, Nf5, pawns a7, c7, d4, f7, g7. Black to move.
  Line:      1...Qxe1+ 2.Nxe1 Rxe1+ 3.Kf2 Rf1+ 4.Kxf1 Ng3+.
  Idea:      Qxe1+ created a weakness of the last move and won the rook. After
             Nxe1 Rxe1+, Kf2 lost to Rf1+ Kxf1 Ng3+. If Kh2, Bxf4+ won
             instead. The weakness on g3 was the key.
  Source:    Resource file, puzzle 1485, Ozsvath vs Flesch. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L288]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 18 · the rook checks on e8 `[C8 L298]`

```text
  Position:  White: Kg1, Qd4, Re1, Bh6, pawns a2, b2, f2, g2, h3. Black: Kg8,
             Qd7, Ra8, Bc8, Ns b8, d5, pawns a7, b7, g5, g6, h7. White to
             move.
  Line:      1.Re8+ Kf7 2.Qg7+ Kxe8 3.Qf8#.
  Idea:      Re8+ created a weakness of the last move: Qxe8 lost to Qg7#.
             After Kf7, Qg7+ Kxe8 Qf8# mated. The bishop on h6 provided the
             killer square f8.
  Source:    Resource file, puzzle 1582, Pogorelov-Janoha, Prague 1988. FEN
             and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L298]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 19 · the knight checks on a2 `[C8 L300]`

```text
  Position:  White: Kc1, Qd2, Re4, Nc3, pawns b2, b3, c2, g4, h2. Black: Kg8,
             Qd6, Re7, Nb4, pawns a5, b5, f6, h7. Black to move.
  Line:      1...Na2+ 2.Kd1 Nxc3+ 3.bxc3 Qxd2+ 4.Kxd2 Rxe4.
  Idea:      Na2+ created a weakness of the last move (e4). Nxc3+ bxc3 Qxd2+
             Kxd2 Rxe4 won the exchange. The king was a bad protector of e4
             and d2.
  Source:    Resource file, puzzle 1608, Timman vs Radev. FEN and line checked
             with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L300]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 20 · the rook checks on e1 `[C8 L301]`

```text
  Position:  White: Kg1, Qb7, Rs a1, d1, Bs d3, f4, pawns a2, b2, c3, f2, g2,
             h3. Black: Kg8, Qe7, Rs e2, e8, Ba7, Ng4, pawns a6, c7, d6, f7,
             g7, h6. Black to move.
  Line:      1...Re1+ 2.Rxe1 Qxe1+ 3.Rxe1 Rxe1+ 4.Bf1 Bxf2+ 5.Kh1 Rxf1#.
  Idea:      Re1+ created a weakness of the last move (f2). The forced checks
             drove the king into the cage, and Bxf2+ Kh1 Rxf1# mated. The
             queen was unprotected.
  Source:    Resource file, puzzle 1618, Shkuran vs Ivanchuk. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L301]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 21 · the knight takes on f7 `[C8 L310]`

```text
  Position:  White: Ke1, Qd1, Rs a1, h1, Bs c1, d3, Ng5, pawns a2, b2, c3, c4,
             f2, g2, h2. Black: Ke8, Qd8, Rs a8, h8, Bs b7, f8, Nb8, pawns a7,
             b6, c7, e5, e6, f7, g7, h7. White to move.
  Line:      1.Nxf7 Kxf7 2.Bg6+.
  Idea:      Nxf7 won at least the exchange: Kxf7 lost the queen to Bg6+. The
             weakness of the last move (d8) was an unprotected piece.
  Source:    Resource file, puzzle 1970, De Veauce vs Cafferty. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L310]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 22 · the rook takes on e6 `[C8 L324]`

```text
  Position:  White: Kg1, Qh7, Rs c6, e1, Ns d6, g6, pawns a2, b2, f2, g2, h2.
             Black: Kf6, Qd3, Rs a8, g8, Be6, pawns a4, f5, g5. White to move.
  Line:      1.Rxe6+ Kxe6 2.Qf7+.
  Idea:      Rxe6+ created a weakness of the last move (f7). Kxe6 Qf7+ mated.
             Qf7+ Bxf7 Ne8 also won.
  Source:    Resource file, puzzle 10543, De La Bourdonnais vs MacDonnell. FEN
             and line checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L324]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 23 · the knight takes on b7 `[C8 L334]`

```text
  Position:  White: Kg1, Qe6, Rs d1, f1, Bs c2, g3, Nd6, pawns b5, f3, g2, h2.
             Black: Kd8, Qa2, Rs a8, f8, Bc8, Ns c3, d7, pawns a7, b7, g7, h7.
             White to move.
  Line:      1.Nxb7+ Bxb7 2.Qxd7#.
  Idea:      Nxb7+ created a weakness of the last move. Bxb7 Qxd7# mated. The
             king was in a cage.
  Source:    Resource file, puzzle 10562, Golubenko vs Oja. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L334]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 24 · the rook checks on b8 `[C8 L341]`

```text
  Position:  White: Kg1, Qh7, Rb1, pawns c3, d5, f2, g2, h3. Black: Kf8, Qa8,
             Ra5, pawns c5, d6, e5, f7, g7. White to move.
  Line:      1.Rb8+.
  Idea:      Rb8+ exploited the downside of the last move (unprotected queen
             on a8). Qh8+ then won the queen. The king was in a cage.
  Source:    Resource file, puzzle 14034, Hodgson vs Cerrajeria. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L341]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 25 · the knight moves to e5 `[C8 L344]`

```text
  Position:  White: Kg2, Rs g3, h6, Ns f6, g4, pawns f2. Black: Kh8, Qc2, Re7,
             Nh7, pawns a7, d4. White to move.
  Line:      1.Ne5.
  Idea:      Ne5 exploited a weakness of the last move (g6). It threatened
             mate in one; rook g6 followed. The king was in a cage.
  Source:    Resource file, puzzle 14096, Bird vs Mason. FEN and line checked
             with python-chess; the move is legal.
```

- Example 2 - The Queen On B3 `[C8 L344]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 26 · the bishop takes on e3 `[C8 L363]`

```text
  Position:  White: Kg2, Rs d1, e1, Bc3, Ne3, pawns a3, b2, d3, e2, f2, g3,
             h2. Black: Kh7, Rs c8, f8, Bh6, Nd4, pawns a7, b6, c5, e5, f5,
             g4, g6. Black to move.
  Line:      1...Bxe3 2.fxe3 Nc2 3.Rf1 Nxe3+.
  Idea:      Bxe3 created a weakness of the last move. fxe3 Nc2 Rf1 Nxe3+ won
             material. The king was in a cage.
  Source:    Resource file, puzzle 49, Simple combination (3). FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L363]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 27 · the rook moves to c8 `[C8 L375]`

```text
  Position:  White: Kg1, Qf6, Rs c1, c2, Bg5, Ng3, pawns a2, d3, e5, f2, g2,
             h4. Black: Ke8, Qd8, Rs a8, g8, Ba6, Nb5, pawns a7, b6, d5, e6,
             f7, g6, h5. White to move.
  Line:      1.Rc8.
  Idea:      Rc8 was a major threat. 1...Rxc8 Rxc8 or 1...Bxc8 Qxd8++ won. The
             king was in a cage.
  Source:    Resource file, puzzle 119, One-move finish (8). FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L375]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).

## Where each part comes from

- `[C5 L45]` Lecture on weakness of the last move, 12/9/2026. The examples are level 9 puzzles; the lecture's positions are not in the files.
- `[C6 L16]` Plan lesson 16 of the middle game planning course. This is a general plan lesson, not a lesson on one lecture. The game is game 124 of "middlegame planning games.pgn", Botvinnik-Khavin, USSR Championship 1944, round 5; the lecture calls the opponent Klavan. The text follows the file. Both examples use it.
- `[C2 L13]` The games named in the examples below; move orders follow the published score.
- `[C8 L16]` Transcript: the lecture on the weakness of the last move, sent 10.12.2026. Its example (bishop b5, then rook c7) has no position in the transcript, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1046 and 10583). Each FEN and each line was run through python-chess.
- `[C8 L61]` Transcript: the lecture on the single queen check on d8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1846 and 59). Each FEN and each line was run through python-chess.
- `[C8 L94]` Transcript: the lecture on the checks on f6 and the capture on f8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 617, first used in L72. Example 2 repeats puzzle 14040, first used in L81.
- `[C8 L178]` Transcript: the lecture on the rook check on a1, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 10538, first used in L52. Example 2 repeats puzzle 14011, first used in L73.
- `[C8 L211]` Transcript: the lecture on the checks on g8, h8, g7 and f5 and the rook move to d8, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 1432, first used in L62.
- `[C8 L277]` Transcript: the lecture on bishop f5, weakness of the last move and queen f6, sent 10.12.2026. The user gave puzzle id 1382, and Example 1 is that puzzle.
- `[C8 L288]` Transcript: the lecture on queen takes e1, the weakness of the last move and knight g3, sent 10.12.2026. The user gave puzzle id 1485, and Example 1 is that puzzle.
- `[C8 L298]` Transcript: the lecture on rook e8 check, weakness of the last move and queen f8 mate, sent 10.12.2026. The user gave puzzle id 1582, and Example 1 is that puzzle.
- `[C8 L300]` Transcript: the lecture on knight a2, weakness of the last move e4 and exchange win, sent 10.12.2026. The user gave puzzle id 1608, and Example 1 is that puzzle.
- `[C8 L301]` Transcript: the lecture on rook e1 check, weakness of the last move f2 and rook f1 mate, sent 10.12.2026. The user gave puzzle id 1618, and Example 1 is that puzzle.
- `[C8 L310]` Transcript: the lecture on knight takes f7, weakness of the last move d8 and queen win, sent 10.12.2026. The user gave puzzle id 1970, and Example 1 is that puzzle.
- `[C8 L324]` Transcript: the lecture on rook takes e6, weakness of the last move and queen f7, sent 10.12.2026. The user gave puzzle id 10543, and Example 1 is that puzzle.
- `[C8 L334]` Transcript: the lecture on knight takes b7, weakness of the last move and queen d7, sent 10.12.2026. The user gave puzzle id 10562, and Example 1 is that puzzle.
- `[C8 L341]` Transcript: the lecture on rook b8, downside of the last move and queen h8, sent 10.12.2026. The user gave puzzle id 14034, and Example 1 is that puzzle.
- `[C8 L344]` Transcript: the lecture on knight e5, weakness of the last move and rook g6, sent 10.12.2026. The user gave puzzle id 14096, and Example 1 is that puzzle.
- `[C8 L363]` Transcript: the lecture on bishop takes e3, weakness of the last move and knight c2, sent 10.12.2026. The user gave puzzle id 49, and Example 1 is that puzzle.
- `[C8 L375]` Transcript: the lecture on rook c8, weakness of the last move and queen d8, sent 10.12.2026. The user gave puzzle id 119, and Example 1 is that puzzle.

