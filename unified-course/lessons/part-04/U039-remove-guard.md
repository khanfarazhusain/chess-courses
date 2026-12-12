# U039 · Removing the defender (removing the guard)

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *deflection* → [U040](U040-deflection.md); *overloaded* → [U042](U042-overload.md); *undermining* → [U049](U049-undermining.md); *escape square* → [U059](../part-05/U059-mating-net.md); *spice* → [U124](../part-07/U124-spices.md); *lock* → [U128](../part-07/U128-lock-king.md); *fianchetto* → [U145](../part-08/U145-bad-bishop.md); *key square* → [U209](../part-12/U209-key-squares.md).

**Merges 10 source lessons:** C1 L73 *Remove The Key Defender*; C5 L24 *Remove The Guard*; C5 L116 *Remove The Guard*; C5 L118 *Removing The Defender*; C3 L17 *Remove The Piece That Does The Work*; C8 L78 *Take The Defender Of The Square*; C8 L104 *The Capture That Takes A Defender Off The File*; C8 L135 *The Capture That Removes A Guard*; C8 L163 *Remove The Defender With The Check*; C8 L184 *The Capture On G3 That Removes The Defence*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Find the key defender and remove it

1. Every king has a bodyguard, one piece doing most of the defensive work: the classic is a knight on f6 (f3 for Black), guarding h7 and h5, covering g4 and blocking the h-file (L37), but the same logic covers the fianchetto bishop (L50), the rook on f8, a knight on e7 covering g6, or a queen on f7 or another key square: the defender is whatever makes your best square unavailable, found by asking what the guard does, not what it is worth (a three-point knight can be the whole defence of a square the king needs). Ask: if this one piece vanished, what would my attack look like? If the answer is mate, it is the key defender and its price is negotiable (L19, L34): find it and kill it, even at a high price, trading a rook for that knight with Rxf6 being standard (the rook is worth 5, the squares the knight guarded are worth the game, L28 point 7). The removal is by capture or sacrifice on its square (the queen sacrifice on g7 is the standard form), and the defender is the whole problem: take it away and the piece or square it guarded falls, so removing the guard and undermining are the same idea. The sacrifice is only the first move: after Rxf6 gxf6 the h-file is half open, h5 is free for the queen and the recapturing pawn is a target too (L72, L41); prefer the removal that also improves your other pieces (Rxf6 opens the f-file for the second rook, Bxh6 the h-file for the queen, L72). Count the defenders of the target square before and after the removal: the attack works when the count flips (two guards become one, one becomes none; L19, L37); one guard means one sacrifice, two mean no mate yet, so make a second threat first or overload one of them, since a second threat makes the first work (he cannot meet two mates) and a guard on two squares can answer only one (when the guard has two jobs, overload it). Take it with a check if you can, or with a move that also threatens mate: a defender removed with check cannot be replaced, the target falls at once (L22), the attack stays forcing and gains a tempo, and a check on the king is itself a removal tool (the king can take the road away from his own guard; when his king must move, use the square he leaves); double the threat by taking his queen and removing the guard in one move (when his queen guards f7, take her; when a rook is guarded by a queen, attack the queen; when a knight guards a square, take it; when the guard is loose, take it with check). His last move may have left a square weak, the defender arriving there and no longer guarding the old square. The mate comes first: look at it before counting material, and calculate it at once when the sacrifice removes the guard; the mating piece is often the knight, which reaches squares no other piece covers (use it when it can mate, bishop and rook covering different squares). In a material fight the same move works small: his knight guards a rook, you take the knight with check and the rook falls (L19); count the target, the exchange or the piece, to see which you win. Do not replace it for him: every defender you allow to be traded for one of your attackers is his defender refreshed (L74). It has two neighbours: in a distraction the guard is shooed away with another job (L79), in an overload it is asked to do two jobs (L37), in a removal you take it and it is gone. Check his recapture before you sacrifice: if the recapturing pawn lands on a square that defends everything, the sacrifice only helped him (L35). As defender, do not let one piece carry the whole job: give the key squares a second, cheap defender, a pawn if possible (L30). Limits: sacrificing for the key defender is a calculation, not a habit: with no mate and no material to follow you have simply traded a rook for a knight and lost (L34, L19); a guard defended twice stays where it is (the queen sacrifice then only trades queens), so count the pieces protecting the guard first, and then the removal is the wrong plan and the weakness is elsewhere (L41); if the guard can be replaced by another piece the removal gains nothing, so count the second guard; and a defender traded for an equal piece is not removed for free, so count the material that comes back. `[C1 L73, C5 L24, C5 L116, C5 L118]`

## Deflection: a gift the defender must take (course 3, lecture 17)

2. Deflection means giving something up so a defender must leave its square, the gift's price being the value of the square it clears. Place the gift on a square the defender must occupy, not merely one it attacks, because a defender that may decline has not moved: the gift must be big enough that taking it is the lesser loss, or the deflection fails. The count comes before the sacrifice: the king's escape squares first, the defenders second, the size of the gift last; before an attack count the defenders of the two squares around the king and look for a way to make each move, and when a piece defends two things, attack the piece rather than either thing. The last moves are the smallest: after the deflection the finish is usually a quiet rook move to a now-undefended square. Defending, keep the count of your own defenders and do not spend one on a capture; when a sacrifice is offered, count what leaves the board before you take it. Limit: a deflection is only as good as the refusals: in the game every offer worked because declining also lost and the defender offered the rook had no square that kept both squares guarded; where the defender can step aside and keep its duty, the sacrifice is only a gift. `[C3 L17]`

## Checks and captures that remove a defender (course 8, lectures 78, 104, 135, 163, 184)

3. The value of a check or capture can be the defender it removes rather than the check itself; a capture often works because it removes a guard, so look for the guard first and take the defender, not only the piece. Example 1: of three checks, the knight check on b6 was dropped (its square well guarded) and the knight check on e7 was interesting though the knight was pinned (a pinned knight still attacks); when you see a strong move look for a stronger one: the rook capture on c6 was check and capture and took a piece guarding e7, weakening two things at once, and the knight then reached e7 with check and won the queen, a material win with two reasons for one move (prefer the check that is also a capture; when a piece guards two squares, take it; with two checks take the one removing a defender; with no mate, win material). Example 2: of four checks, the knight checks on f7 and g6 were dropped, with no firepower on the mating square and the queen pinned (a pinned queen cannot help: use the rooks); the rook check on h8 could take a defender off f7, but the rook check on g8 was the move, pulling the defender off the file so the mate came on the freed square, and the king's cage, one escape square covered, kept the mate short (keep the cage every move; with one square, mate there; count the defenders of the mating square before giving the piece). Example 3: most checks were dropped because the king could tuck away and the pressure released, and the checks on d7 and f3 even freed the opponent's queen, so the checks came second (a check that frees the opponent is a step back) and the captures were listed: the knight capture on e5 was refused, well guarded, but the rook capture on d7 removed the guard, e5 became weak, and the knight check on e5, sharing a square with the queen, won her; take the guard even at a loss, since a rook for a queen is a good trade. Example 4: the rook check on f8 was dropped with no clear follow-up; the rook capture on g7 was the check, removing the defender and making h6 and f6 weak, the king had to take and had few escape squares (locked in, part of the spice), and the bishop move to h6 made two mate threats, queen or bishop on g7; ...Rg8 did not save Black because the queen check on f6 came first and mate followed (two mate threats beat one defence; mate with the cheaper piece). Example 5: of three checks, the rook check on h2 lost the lock on the king, anti-spice that removes your own spice and is a reason to drop a move; the pawn check looked dangerous but the enemy answered with the pawn on g4 attacking the queen, leaving Black a rook up (drop a check met by a counter-attack); the queen capture on g3 took a pawn with check (pawn captures with check are usually the most interesting checks), locked the king in more and took away the defence the enemy needed, and after the rook check on f4 the bishop capture on f4 was mate. Method: list the checks and name the spice of each, drop those without clear follow-up or with no piece on the mating square, find the square one move weakens in two ways and the piece guarding it, take it (with check if the king must take), name the squares the removal makes weak, follow with the check using them, look for a bishop or queen move making two mate threats, answer the defence with a check on the other square, and count the material. Limits: a capture removing a defender can open the defender's line, cost more than it wins, or win only temporary material, so count after the recapture; the removed defender may be replaced, the check may give the king a square, gaining only a tempo when the square is guarded again; the king need not take when the capturing piece is undefended, so check escape squares first; and the pawn capture can be met by a piece taking the queen or the mate blocked, so count the guards of the mate square. `[C8 L78, C8 L104, C8 L135, C8 L163, C8 L184]`

## Examples

### Example 1 · the rook for the knight (schematic) `[C1 L73]`

```text
  Position:  Black king g8, pawns f7, g7, h7 and knight f6; White rook f1 and
             queen on f3, with the f3-h5 diagonal clear.
  Line:      Rxf6 gxf6 brings the queen to h5 with the h-file half open and the
             f6 pawn as a target; the knight that covered h5 and h7 is gone and
             nothing replaces it.
  Idea:      The rook was worth 5; the squares the knight guarded are worth the
             king (L28 point 7, L37).
  Source:    King attack Tips, key-defender card, schematic
```

### Example 2 · the pawn that guards the hole (schematic) `[C1 L73]`

```text
  Position:  Black castled with pawns g6 and h7 and a bishop on g7; White has
             a knight that wants f5 and a queen that wants h6.
  Line:      The g6 pawn is the real defender: it covers f5 and h5 and supports
             the bishop. Attacking it with h4-h5 (or Nf3-h4) removes the guard,
             and then f5 and h6 become available.
  Idea:      The key defender is not always a piece - a pawn can be the whole
             defensive structure (L41, L50).
  Source:    King attack Tips, key-defender card, schematic
```

### Example 3 · The guard on f8 `[C5 L24]`

```text
  Position:  White Kg1, Qf6, Rf3, Re1, Bh6, pawns d5 e4 h3 a2 f2 g2. Black
             Kg8, Qa5, Rc8, Rf7, Be8, pawns h7 d6 g6 e5 b4 c4. White to
             move.
             FEN 2r1b1k1/5r1p/3p1QpB/q2Pp3/1pp1P3/5R1P/P4PP1/4R1K1
  Line:      1.Qe7 Qc7 2.Qf8+ Rxf8 3.Rxf8 mate.
  Idea:      The queen takes the f8 rook and the other rook mates on the
             square it leaves.
  Source:    "Pressure on the defence", level 7 file, puzzle 151.
```

### Example 4 · The guard on g7 `[C5 L24]`

```text
  Position:  White Kh1, Qh6, Re2, Rf1, Ng5, Nd4, Bb2, Bb1, pawns c4 e4 f4
             b3 a2 g2 h2. Black Kg8, Qc7, Rc8, Re8, Bb7, Bg7, Nf8, Nd7,
             pawns f7 h7 a6 b6 d6 e6 g6. White to move.
             FEN 2r1rnk1/1bqn1pbp/pp1pp1pQ/6N1/2PNPP2/1P6/PB2R1PP/1B3R1K
  Line:      1.Qxg7+ Kxg7 2.Nf5+ Kg8 3.Nh6 mate.
  Idea:      The bishop was the guard on g7, and the two knights mate once it
             is gone.
  Source:    "Hedgehog squashed", level 7 file, puzzle 155.
```

### Example 5 · The queen takes on h2 `[C5 L116]`

```text
  Position:  White Rc2, Rg2, Bh2, Qf1, Kh1, pawns d5 b3 f3 a2. Black Rg8,
             Kf7, Bb6, Rg6, Qh3, pawns d6 b5 e5 f4. Black to move.
             FEN 6r1/5k2/1b1p2r1/1p1Pp3/5p2/1P3P1q/P1R3RB/5Q1K
  Line:      1...Qxh2+ 2.Rxh2 Rg1+ 3.Qxg1 Rxg1 mate. If 2.Kxh2 then 2...Rh6
             mate.
  Idea:      The queen takes the h2 bishop and gives herself up, and the two
             rooks then mate on the first rank.
  Source:    "Videki v Likavsky", level 1 file, puzzle 674.
```

### Example 6 · The queen takes on f7 `[C5 L116]`

```text
  Position:  White Qe7, Ne5, Ra1, Rc1, Kg1, pawns a3 e3 f2 g2 h2. Black Rc8,
             Be8, Kg8, Rh8, Qb2, pawns a7 f7 g7 h7 b6 d4. White to move.
             FEN 2r1b1kr/p3Qppp/1p6/4N3/3p4/P3P3/1q3PPP/R1R3K1
  Line:      1.Qxf7+ Bxf7 2.Rxc8+ Be8 3.Rxe8 mate.
  Idea:      The queen takes the f7 pawn and gives herself up, and the two rooks
             then mate on the back rank.
  Source:    "Geir v Olafsson", level 1 file, puzzle 680.
```

### Example 7 · The queen goes to a8 `[C5 L118]`

```text
  Position:  White Be5, Qg2, Rg1, Kh1, pawns d4 b3 c3 a2 h2. Black Kg8, Ng6,
             Qe3, Re2, pawns f7 a6 h6. White to move.
             FEN 6k1/5p2/p5np/4B3/3P4/1PP1q3/P3r1QP/6RK
  Line:      1.Qa8+ Kh7 2.Qh8+ Nxh8 3.Rg7 mate.
  Idea:      The queen gives herself up for the h8 square, and the rook then
             mates on g7, which the knight on g6 has left.
  Source:    "Berger v Koss", level 1 file, puzzle 711.
```

### Example 8 · The queen takes on d2 `[C5 L118]`

```text
  Position:  White Qf4, Nd2, Ke2, Rd1, Rh1, pawns d6 c4 e3 f3 g2 h2. Black Ra8,
             Kg7, Bc3, Ra2, Qc2, pawns f7 g6 f5 b4. Black to move.
             FEN r7/5pk1/3P2p1/5p2/1pP2Q2/2b1PP2/r1qNK1PP/3R3R
  Line:      1...Qxd2+ 2.Rxd2 Rxd2+ 3.Ke1 Ra1 mate.
  Idea:      The queen takes the defender and gives herself up, and the rooks
             then mate on the second rank and the first rank.
  Source:    "Arkell v Summerscale", level 1 file, puzzle 719.
```

### Example 9 · the defender taken off by force `[C3 L17]`

```text
  Position:  Rotlewi v Rubinstein, Lodz 1907, after 21...Qh4. White: Kh1, Qe2,
             Ra1, Rf1, Bb2, Be4, Nc3, pawns a3, b4, e5, f4, g2, h2. Black:
             Kg8, Qh4, Rc8, Rd8, Bb6, Bb7, Ng4, pawns a6, b5, e6, f7, g7,
             h7. White to move, with the queen on h4 attacking h2 and the
             knight on c3 one of the two defenders of e4.
  Line:      22.g3 Rxc3 23.gxh4 Rd2 24.Qxd2 Bxe4+ 25.Qg2 Rh3, and White
             resigned. The rook took the knight, was left on c3 to be taken,
             and the real work was done by the second rook on d2.
  Idea:      The knight on c3 guarded e4, and e4 had to fall before the rook
             could reach h2.
  Source:    Rotlewi v Rubinstein, Lodz 1907, 0-1
```

### Example 10 · the queen offered a rook `[C3 L17]`

```text
  Position:  The same game, after 23...Rd2. White: Kh1, Qe2, Ra1, Rf1, Bb2,
             Be4, pawns a3, b4, e5, f4, h4. Black: Kg8, Rc3, Rd2, Bb6, Bb7,
             Ng4, pawns a6, b5, e6, f7, g7, h7. The rook on d2 is offered to
             the queen on e2, which is the only piece guarding e4.
  Line:      24.Qxd2 Bxe4+ 25.Qg2 Rh3, and White resigned. If White plays
             on, the stored score continues 26.Bd4 Bxd4 27.Rf2 Bxf2 28.a4
             Rxh2 mate, which is what the resignation avoided.
  Idea:      The queen had to take, and the diagonal it left was worth more
             than the rook it won.
  Source:    Rotlewi v Rubinstein, Lodz 1907, 0-1
```

### Example 11 · The queen on e4 `[C8 L78]`

```text
  Position:  White: Kg1, Qc6, Rf7, Bc4, pawns a2, c2, f2, g2, h3. Black: Kg6,
             Qh6, Rb8, Rh8, pawns e6, f6, h7. White to move.
  Line:      1.Qe4+ Kxf7 2.Qxe6+ Kg6 3.Bd3+ Kg7 4.Qe7+ Kg8 5.Bc4#. The queen
             checks on e4, the king takes the rook, and the queen mates on e7.
  Idea:      The queen check takes the squares one by one, and the bishop comes
             back to c4 for the mate. The rook that was taken was the price.
  Source:    Resource file, puzzle 14007, Short-Adianto 2000. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 12 · The knight on d5 `[C8 L78]`

```text
  Position:  White: Kg2, Qd2, Rb1, Rb3, Bg3, Bc4, Nc3, pawns a2, c5, d4, f2,
             h2. Black: Kc8, Qa5, Re6, Re7, Bg7, Nd5, Nd7, pawns a7, c6, f7,
             g5, h6. White to move.
  Line:      1.Nxd5 Qxd2 2.Ba6+ Kd8 3.Bc7+ Ke8 4.Rb8+ Nxb8 5.Rxb8+ Kd7
             6.Rd8#. The knight takes on d5, and the rook mates on d8.
  Idea:      The knight capture takes the defender of b4 and c7, and both
             bishops check on the long diagonal. The mate is on d8.
  Source:    Resource file, puzzle 1664, Meskovs-Angskog 2008. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 13 · The queen on f7 `[C8 L104]`

```text
  Position:  White: Kg1, Qd5, Ra1, Re4, Bc4, pawns a2, b2, f2, g2, h2. Black:
             Kg8, Qg5, Ra8, Rf8, Bc8, Nf5, pawns a7, b7, d6, f7, g7, h7.
             White to move.
  Line:      1.Qxf7+ Rxf7 2.Re8#. The queen is given on f7, the rook takes
             her, and the rook mates on e8.
  Idea:      The queen takes the defender off f7 and the f8 rook leaves the back
             rank, so e8 is free. The capture does both jobs.
  Source:    Resource file, puzzle 10555, Euwe-Van Mindeno 1927; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 14 · The rook on f7 `[C8 L104]`

```text
  Position:  White: Kh1, Qe5, Rf1, Rg4, pawns d4, g2. Black: Kh7, Qe7, Ra5,
             Bd5, pawns a7, b6, e6, g6. White to move.
  Line:      1.Rf7+ Qxf7 2.Rh4+ Kg8 3.Qh8#. The rook checks on f7, the queen
             takes it, and the second rook checks on h4.
  Idea:      The rook check pulls the queen off h8, and the mate comes on the
             square the queen left. The defender is removed from the file.
  Source:    Resource file, puzzle 9006, Akobian-Lugo 2005; first used in L51.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 15 · The queen on b3 `[C8 L135]`

```text
  Position:  White: Kh2, Qg3, Re7, Nh6, pawns f2, g2, h3. Black: Kh8, Qa4, Re8,
             Nh5, pawns a5, b4, g7, h7. White to move.
  Line:      1.Qb3 Qxb3 2.Rxe8+ Qg8 3.Rxg8#. The queen offers herself on b3,
             the queen takes, and the rook mates on g8.
  Idea:      The queen offer removes the guard of the eighth rank, and the rook
             mates. The guard is the target, not the queen.
  Source:    Resource file, puzzle 1432, Nunn-Miroslaw 1987; first used in L62.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 16 · The queen on b4 `[C8 L135]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check attacks the guard of the king, and the pawn capture
             removes it. The mate follows on h4.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996; first used in
             L57. FEN and line checked with python-chess; mate confirmed.
```

### Example 17 · The rook on h7 `[C8 L163]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The capture takes the defender of the king's squares and the king
             must take. The pawn makes the mate.
  Source:    Resource file, puzzle 6695, Neiman-Miles 1975; first used in L76.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 18 · The queen on b4 `[C8 L163]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The checks remove the guards of the king's squares one by one, and
             the mate comes on h4.
  Source:    Resource file, puzzle 10555, Short-Spassky 1993; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 19 · The rook on h7 `[C8 L184]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The capture takes the defender of the king's squares and every
             check removes one more. The pawn mates on g5.
  Source:    Resource file, puzzle 1432, Caruana-Wojtaszek 2014; first used in
             L62. FEN and line checked with python-chess; mate confirmed.
```

### Example 20 · The queen on g6 `[C8 L184]`

```text
  Position:  White: Kh2, Qc2, Rf1, Rf7, Bh3, pawns a4, e5, g3. Black: Kh6, Qd5,
             Rd4, Rh8, Ng6, pawns a7, b6, c4. White to move.
  Line:      1.Qxg6+ Kxg6 2.R1f6+ Kg5 3.Rf5+ Kg6 4.R7f6+ Kh7 5.Rh5+ Kg7
             6.Rg5+ Kh7 7.Bf5#. The queen is given on g6, and the bishop mates
             on f5.
  Idea:      The capture on g6 takes the piece that guards the king's squares,
             and the king is locked on the edge. The bishop mates on f5.
  Source:    Resource file, puzzle 124, Nezhmetdinov-Kasparian 1955; first used
             in L79. FEN and line checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C1 L73]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - King attack Tips, the eliminate-the-key-defender card. Sent 2026-12-07.
- `[C5 L24]` Lecture on Alekhine (simultaneous display, 1931), 12/9/2026. The position is not in the puzzle files; both examples are level 7 puzzles on the same idea.
- `[C5 L116]` Lecture on removing the guard, 12/9/2026. The examples are level 1 puzzles; the lecture's games are not in the files.
- `[C5 L118]` Lecture on removing the defender, 12/9/2026. The examples are level 1 puzzles; the lecture's games are not in the files.
- `[C3 L17]` The game known as Rubinstein's Immortal, where a rook is given away twice in two moves so that the defenders of two squares leave them.
- `[C8 L78]` Transcript: the lecture on the checks on b6, e7 and the capture on c6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 14007 and 1664). Each FEN and each line was run through python-chess.
- `[C8 L104]` Transcript: the lecture on the checks on f7, g6, g8 and h8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 10555, first used in L52. Example 2 repeats puzzle 9006, first used in L51.
- `[C8 L135]` Transcript: the lecture on the rook capture on d7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1432, first used in L62. Example 2 repeats puzzle 9097, first used in L57.
- `[C8 L163]` Transcript: the lecture on the rook capture on g7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 6695, first used in L76. Example 2 repeats puzzle 10555, first used in L52.
- `[C8 L184]` Transcript: the lecture on the queen capture on g3, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1432, first used in L62. Example 2 repeats puzzle 124, first used in L79.

