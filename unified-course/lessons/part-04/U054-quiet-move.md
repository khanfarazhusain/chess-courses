# U054 · The quiet move: no check, no capture, no mercy

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U004](../part-01/U004-pawn-moves.md) How the pawn moves and captures, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](U026-what-tactic.md) What a tactic is, and why tactics decide games, [U030](U030-pin.md) The pin: absolute and relative, [U037](U037-discovered-check.md) Discovered check and double check, [U043](U043-interference.md) Interference: put a piece in the way, [U047](U047-counter-threat.md) The counter-threat: answer with a bigger threat

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *zugzwang* → [U055](U055-zugzwang.md); *escape square* → [U059](../part-05/U059-mating-net.md); *spice* → [U124](../part-07/U124-spices.md); *common square* → [U126](../part-07/U126-common-squares.md); *liberation* → [U127](../part-07/U127-liberation.md); *lock* → [U128](../part-07/U128-lock-king.md); *open file* → [U148](../part-08/U148-rook-files.md); *blockade* → [U168](../part-09/U168-passed-pawns.md); *pawn break* → [U172](../part-09/U172-pawn-breaks.md).

**Merges 12 source lessons:** C12 L49 *The Quiet Move: No Check, No Capture, No Mercy*; C5 L43 *When A Quiet Move Wins*; C5 L69 *The Quiet Killer Move*; C5 L162 *The Quiet Move*; C5 L178 *The Quiet Mate*; C3 L30 *The Quiet Move*; C8 L169 *Check First, Then The Quiet Move*; C8 L172 *The Quiet Threat That Opens The File*; C8 L182 *Debug The Variation With A Quiet Move*; C8 L224 *No Calculation Needed*; C8 L242 *The Quiet Move That Takes A Square*; C8 L249 *The Quiet Knight After The Queen Goes*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The idea

1. The quiet move is the one you skip: the eye looks for checks and captures, so the strong quiet move stays hidden. The forcing list is a way to start, not a law: a quiet move can win when every check fails, and is sometimes the only win; if the forcing moves do not win, stop and think quietly, the board is telling you the line is closed. The killer move is often not a check: the last move of a combination is often quiet, and it wins. It is part of the calculation, so put the quiet move on your candidate list with the checks and captures. `[C12 L49, C5 L43, C5 L69, C5 L162, C5 L178]`
2. What it does: it makes two threats, or one that cannot be met; a threat of mate is enough and forces him as much as a check (a move that threatens mate is a forcing move). A quiet move adds a threat without making one, and wins when every reply leaves him worse than before; it is judged by his replies, not by what your move attacks: if every reply costs a square, it is the winning move. It usually defends or blocks and still threatens, and that double job is why it wins; a blockade is a quiet pin: the blocked pawn cannot advance and the piece in front of it cannot be pushed away. The pattern is common in endgames and in attacks on the pawn fence, a blockade working on both wings. `[C12 L49, C5 L69, C5 L178, C3 L30, C5 L43]`
3. The king is often the target: the move takes a square, not a piece; a quiet queen or rook move takes squares from the king before any check. A move that takes an escape square can beat a check, because the mate needs the squares, not the check; a check that lets his king step out of the net, or runs into a defensive resource, is a lost tempo and can be the mistake, so look for the quiet move before the check and find the resource first. The hunt often starts with a check that drives the king so it has no way back; then one calm move ends the game. It is usually small (one square, file or rank), often a retreat to a square where the piece is safe and sees more, and your own king can do it, closing a square or giving a discovered check. The check comes next: the quiet move prepares the mate, the mate itself is easy. `[C12 L49, C5 L69, C5 L162, C5 L43, C5 L178]`
4. It needs a calm position for him: no check of his own and no good move. The count comes first: his checks, his captures, then the number of his moves that do not lose something; a quiet move is worth nothing if he has a forcing reply, so count those before playing it. The right setting is where his pieces are pinned or tied, since a piece that cannot move cannot answer a threat; the final position is usually his zugzwang, not your combination: the game ends because he must move. The moment feels slow, but in a sharp game a slow move is often best; quiet moves are easy to doubt, so prove them by engine or by hand. `[C5 L162, C5 L178, C3 L30, C5 L69]`

## Procedure

5. Drive the king with checks until it has no way back; calculate the forcing moves until one resource stops each of them, and ask what he can answer if you give a check. `[C5 L69, C5 L43, C12 L49]`
6. Count the squares his king still has and find his last free (safe) square; name the resource and the square it uses. `[C5 L69, C5 L162, C5 L178, C5 L43]`
7. Find the quiet move that takes his answers away: the one that takes that square, or blocks the resource and keeps your threat. `[C12 L49, C5 L69, C5 L162, C5 L178, C5 L43]`
8. Check it is safe (nothing can take the piece), confirm he has no check or counter-check, name the threat and see if he has a defence, check his best reply. `[C12 L49, C5 L162, C5 L178, C5 L69]`
9. Play it, check what he can do against the new threat, then give the check or mate on the next move. `[C5 L43, C12 L49, C5 L162]`

## Tips and when to use it

10. When every check fails (each meets one defence, or lets him out), stop checking: name his defensive resource and look for the quiet move. `[C12 L49, C5 L43, C5 L69, C5 L162]`
11. Ask what his king can still do and which square it still has; ask which square your quiet move takes, and take the escape square before you check: a quiet move covering a flight square is worth more than a check. Use it when his king has one flight square left, your queen can cut off a rank or file without check, a knight needs one more square covered before the mate, or he is already in a net. `[C5 L162, C5 L178, C5 L69, C5 L43, C12 L49]`
12. Look for the move that blocks a pawn or covers a square; when his pawn is the resource, blockade it; when the position is closed, accept the quiet move. A quiet move that also makes a threat is the best kind, a mate threat is as strong as a check, and the best quiet move is one the enemy cannot copy. `[C5 L43, C5 L69, C12 L49]`
13. Look for the retreat (back is often stronger than forward) and at your own king moves too: use them when your king can close a square or join the attack. `[C12 L49, C5 L162, C5 L178]`
14. Count his legal replies before any forcing move (and count his checks against you): if they are two or three and all bad, or all lose, the quiet move is right. When his pieces are tied down a calm move wins; when the mate threat cannot be met the move is enough (and when you see a mate threat, play for it); when the king can walk back, check first. `[C12 L49, C3 L30, C5 L178, C5 L69, C5 L162]`
15. When your opponent is tied down, do not open the position: bring one more piece to the square he cannot defend, keeping the queen behind the rooks on a file and improving the worst piece, in that order. When you are the one tied down, look for the pawn break or sacrifice that changes the position, because waiting loses. `[C3 L30]`

## Limits

16. A quiet move that does nothing is a lost tempo the enemy uses: in a sharp position it can lose the attack and gives him a free move. If he can meet your threat with one move, or start a counter-threat, it was not worth it; it is correct only when every reply loses, or the mate follows whatever he plays. Play it only when you can name the resource it stops or the square it takes, and he has no threat of his own. It is strong only when he is short of good moves: in the same game the same kind of waiting was played while Black still had a rook sacrifice forcing a draw, and the quiet move did nothing about it; the rule is the count of his replies, not the beauty of the move. `[C12 L49, C5 L43, C5 L69, C5 L162, C3 L30]`

## Worked examples (course 8)

17. Lecture 169: Rf3+ was dropped at once (nothing followed); Rxg7 was kept, exposing the king and opening squares like h7 (liberation spice). Qf7+ came next, and after Kh6, Rf6+ won the queen. If instead Kh8, the quiet Qh5 made a mate threat on h7, with the rook on the file that carried it; if a pawn blocked with h6, the quiet Qf7 was a killer move, the mate threat on h7 could not be met; if Kg5, Rf5+ made a killer square on h5 and Qh5 mated at once. Procedure: drop checks with no follow-up, take the piece that exposes the king, give the check that wins material first, when he defends look for a quiet mate threat, name the square the mate needs and give the check that opens it. Tips: a quiet threat can beat a check; a mate in one is a major threat; a capture exposes the king and opens squares; look at the file your rook can reach; with no air for the king look at the quiet mate threat; with a piece hanging look at the mate first; if the king steps to g5 check on f5; the mate square is h5. Limit: a quiet move can give him a tempo for a check, and the mate threat can meet a defence you missed; the transcript's line wins in each branch; count his checks first. `[C8 L169]`
18. Lecture 172 (Black to play): the checks were few (the only queen check, on g2, gave nothing) and the captures too (one lost the queen, the other a lost position), so major threats (a mate threat or an attack on the queen) were the only source. Re2 was the major threat, and it meant h2 would be free when the queen moved away (liberation spice); the queen had to move, Qf3+ came, and Rh2 was mate: the quiet threat did the work. Procedure: list checks and drop those giving nothing, list captures and drop those losing the queen, look for a mate threat or attack on the queen, note the square the enemy queen must leave, play the check that uses it, mate on that square. Tips: a major threat can be an attack on the queen; the enemy queen can block a square you need, so attack it and use the square it leaves; look at the file behind the enemy queen; a quiet threat can win when checks do not; the mate is on the file, play it. Limit: he may not move the queen at all, and the quiet threat may give a tempo for a counter-attack; the line mates at once; check the other replies first. `[C8 L172]`
19. Lecture 182: the checks (Qg7+, Qxf8, Qxh7) were all dropped because the spice was not usable: Qxh7 opened the h-file but the rook was taken and Black had time to defend; White lacked the pieces. Among major threats, Rh3 threatened mate, but the bishop could take on h3, the flaw. Fixing it from the start, Ng4 interfered but was short-lived (Bxg4); Nf5 was the answer, locking the bishop in and taking h3 away from it (anti-liberation: closing a line for the enemy). Then Rh3 worked, and Qxh7 and Qg7+ were both mate threats. Procedure: list checks and drop those without usable spice, try the mate threat and find the flaw, fix it with an earlier move closing the line the defender needs, play the threat again, mate with the two threats. Tips: a flaw points to a new candidate; short-lived interference can be enough if forced; fix the variation, then run it again; if your threat has one defence, block it first; a bishop needs a diagonal, take it; two mates ready cannot both be met; a quiet move that helps the tactic, play it. Limit: the blocking move can be taken and he may find another defence; the line wins in each branch; count the replies to the blocking move first. `[C8 L182]`
20. Lecture 224: three checks (Ra7+, Ng5+, Ne5+). Ra7+ was dropped at once: too few pieces to follow up, and an attack without follow-up is not a candidate. Ng5+ was played although the knight was attacked: do not defend before you look at your forcing moves. It made a killer square at once: if Kxf6, the rook took the killer square and the king had no escape; if Kf8, another killer square appeared and the rook took it with mate. No long calculation was needed: the right move came first and the killer squares did the work; Ne5+ was not clear, so the order of moves mattered. Procedure: list checks, drop those with no pieces to follow, do not defend a piece first, play the check that makes a killer square, prepare the mate for both king moves, keep calculation short when squares do the work. Tips: an attacked knight can still be right (check with it anyway); killer squares save calculation; the order of the checks decides; if your rook checks but nothing follows, drop it; if the killer square is free, mate on it. Limit: no board image came with this lecture, so no example is taken from it; the method is what it teaches. `[C8 L224]`
21. Lecture 242: the king was in a cage before any move, a spice already on the board. Four checks were there and each gave the king an escape square (checking all checks was counterproductive); the captures failed: Rxd6 lost the rook and opened the cage, Rxc4 lost the rook and gave the king g5. The win was a quiet move taking the last escape square and threatening mate in one: a major threat made by a quiet move; taking an escape square often makes a mate-in-one threat. Procedure: look at the cage first, test the checks for which opens the cage, drop captures that lose material for a square, find the quiet move taking the last escape square, name the mate in one. Tips: a cage is worth more than a check; a check that frees the king is bad; the last escape square is the whole position; a quiet move can be the strongest on the board; if the king is caged do not check it, if all escapes are covered look for the mate in one, if a capture opens the cage drop it. Limit: the bank position for puzzle id 691 was checked with python-chess: h4 is legal there, but the line needs a black rook able to check on a3 and a white pawn on b2, neither on the board, so no example comes from that id. `[C8 L242]`
22. Lecture 249: two checks, one a sacrifice with a point: Qxh2+ was kept, the king had to take, pulled to h2; Rh4+ next, the king had to go to g1. Two more checks were dropped, each freeing the king with no follow-up. The win was the quiet Ng3, holding g1 and threatening Rh1 mate; White had no defence, every move lost to Rh1 mate. Procedure: give the queen with a check that pulls the king, follow with the check that corners it, drop checks that free it, find the quiet move that holds the escape square, mate with the rook on the open file. Tips: a sacrifice with a point is forced, not a gamble; the quiet move often holds a square; a pin can make it work; when he has no answer the line is over; if the king has one square, hunt it; with mate in one near, find the quiet move first. Limit: the bank's record for puzzle id 721 holds a different board; its FEN is one record back, in puzzle 720, where the line mates with a white waiting move; example 1 uses that position. `[C8 L249]`

## Examples

### Example 1 · The queen steps to c6 and mates `[C12 L49]`

```text
  Position:  White: king e2, queen h6, pawns a6, c4, d3 and e4. Black:
             king a7, queen e7, pawns b6, c7, e5 and h4. White to move.
  Line:      1. Qc6 Qd7 2. Qb7#.
  Idea:      The queen does not check; it takes b7 and a8 from the king.
             Every black reply loses, and the mate comes on b7.
  Source:    Board from the puzzle file, checked with the engine:
             1. Qc6 is its first choice, mate in 2.
```

### Example 2 · The rook steps to c7 `[C12 L49]`

```text
  Position:  White: king g1, rook d7, bishop b6, knight c5, pawns b2, c2,
             e5, g2 and h2. Black: king b8, rook h8, bishop g7, knight
             f5, pawns d5, e6, f4, f7 and h7. White to move.
  Line:      1. Rc7 Bf6 2. Nd7+ Ka8 3. Ra7#.
  Idea:      The rook moves to c7 without a check and cuts the king off
             from the seventh rank. The knight check then drives the king
             to a8, where the rook mates.
  Source:    Board from the puzzle file, checked with the engine:
             1. Rc7 is its first choice, mate in 3.
```

### Example 3 · The queen takes g5 and the net closes `[C12 L49]`

```text
  Position:  White: king g1, queen c1, rook c6, bishop h6, pawns a2, b2,
             d5, e2, f2, g3 and h2. Black: king g8, queen b7, rook d8,
             knight f6, pawns a6, b6, d6, e5, f7, g6 and h7. White to
             move.
  Line:      1. Qg5 Qe7 2. Rc7 Qf8 3. Qxf6 and the queen is won.
  Idea:      The queen comes to g5 with no check, and the knight f6 is
             attacked twice. The rook also hits the seventh rank, and
             Black cannot meet both.
  Source:    Board from the puzzle file, checked with the engine:
             1. Qg5 is its first choice, about +9.8.
```

### Example 4 · The bishop steps to e5 and mates `[C12 L49]`

```text
  Position:  White: king g2, queen f7, rook d1, bishop c7, knight d5,
             pawns b2, f2, g3 and h2. Black: king h8, queen c6, rook b5,
             bishop g7, knight b4, pawns g6 and h7. White to move.
  Line:      1. Be5 Qxd5+ 2. Rxd5 Bxe5 3. Rd8#.
  Idea:      The bishop moves to e5 with no check. The queen c6 must
             answer the threat, and the rook then mates on d8 with the
             queen's own support gone.
  Source:    Board from the puzzle file, checked with the engine:
             1. Be5 is its first choice, mate in 3.
```

### Example 5 · The rook goes back to a1 `[C12 L49]`

```text
  Position:  White: king c3, rooks h1 and g8, knight d6, pawns b2, b4,
             c5, d4, e5, f2 and g3. Black: king a6, rooks d7 and a8,
             bishop a4, knight f8, pawns c6, d5, e6, f5 and g6. White to
             move.
  Line:      1. Ra1 Rxd6 2. Rxa4+ Kb7 3. Rxa8 and the rook is won.
  Idea:      The rook retreats to a1, where it hits the bishop a4 and
             pins the a-file. The biggest move on the board is a step
             back.
  Source:    Board from the puzzle file, checked with the engine:
             1. Ra1 is its first choice, about +12.5.
```

### Example 6 · The knight steps to e5 `[C12 L49]`

```text
  Position:  White: king g2, rooks g3 and h6, knights f6 and g4, pawn f2.
             Black: king h8, queen c2, rook e7, knight h7, pawns a7 and
             d4. White to move.
  Line:      1. Ne5 Qa2 2. Ng6+ Kg7 3. Nxe7+ and the rook falls.
  Idea:      The knight comes to e5 with no check and makes two threats:
             the rook e7 and the mate on g6. Black cannot meet both.
  Source:    Board from the puzzle file, checked with the engine:
             1. Ne5 is its first choice, about +8.7.
```

### Example 7 · The rook steps to f8 for Black `[C12 L49]`

```text
  Position:  White: king f2, queen f6, rook d6, pawns a3, b2, c4, e2 and
             e3. Black: king g8, queen g4, rook e8, pawns g6 and h6.
             Black to move.
  Line:      1... Rf8 Qxf8+ 2. Kxf8 Rd4 and Black wins the queen.
  Idea:      The rook comes to f8 with no check and offers the exchange
             to the queen. She must take or lose her attack, and the rook
             then enters d4.
  Source:    Board from the puzzle file, checked with the engine:
             1... Rf8 is its first choice, about +5.7.
```

### Example 8 · The bishop steps to f6 for Black `[C12 L49]`

```text
  Position:  White: king g2, queen h4, bishops e1 and h5, knight d3,
             pawns a5, b3, c4, d5, f4 and h3. Black: king g8, queen c7,
             bishop g7, knights e4 and f8, pawns a6, b7, c5, d6 and f5.
             Black to move.
  Line:      1... Bf6 Qg5+ 2. Bxg5 fxg5 3. Nxg5 and Black is two points
             up with a winning attack.
  Idea:      The bishop comes to f6 with no check and offers itself. The
             queen has no good square, and every capture loses material.
  Source:    Board from the puzzle file, checked with the engine:
             1... Bf6 is its first choice, about +7.7.
```

### Example 9 · The bishop gives itself up `[C5 L43]`

```text
  Position:  White Kg1, Bc3, pawns h4 g2. Black Ke6, Bf5, pawns f6 g6 d5 a4.
             Black to move.
             FEN 8/8/4kpp1/3p1b2/p6P/2B5/6P1/6K1
  Line:      1...Bh3 2.gxh3 Kf5 3.Kf2 Ke4 4.Bxf6 d4 5.Be7 Kd3 6.Bc5 Kc4
             7.Be7 Kb3 and the pawns win.
  Idea:      The quiet bishop move gives the bishop away to reach a winning
             king position; no check was needed.
  Source:    "Opposite bishops usually draw....", level 9 file, puzzle 60.
```

### Example 10 · The rook takes the sixth rank `[C5 L43]`

```text
  Position:  White Kg1, Qe2, Re6, Rf1, Bd2, Nc3, pawns a5 d5 b2 c2 g2 h2.
             Black Kf7, Qc7, Ra8, Rf8, Bg7, Nc8, pawns b7 a6 f6 g6 h6 c5.
             White to move.
             FEN r1n2r2/1pq2kb1/p3Rppp/P1pP4/8/2N5/1PPBQ1PP/5RK1
  Line:      1.Rc6 Qd7 2.Rc7 and Black resigned. If 1...bxc6 then 2.Qe6
             mate.
  Idea:      The rook move is a threat on a square, not a check, and it
             cannot be met.
  Source:    "Radford v Kobylka", level 9 file, puzzle 175.
```

### Example 11 · The bishop goes to g1 `[C5 L69]`

```text
  Position:  White Nf5, Qd3, Bb1, Rd1, Kh1, pawns e4 a2 g2 h2. Black Kh8, Bb7,
             Rd7, Qe5, Bd4, pawns g7 a6 h6 b5. Black to move.
             FEN 7k/1b1r2p1/p6p/1p2qN2/3bP3/3Q4/P5PP/1B1R3K
  Line:      1...Bg1 and White resigned, because the mate on h2 or f2 cannot
             be stopped.
  Idea:      The bishop goes to the corner with no threat and no check; it takes
             the g1 square and opens the road to h2.
  Source:    "Never resign a won position!", level 5 file, puzzle 223.
```

### Example 12 · The bishop goes to h6 `[C5 L69]`

```text
  Position:  White Bg5, Qd4, Re1, Rf1, Kg1, pawns c2 g2 h2. Black Ra8, Bc8,
             Qd8, Kg7, Nf6, pawns b7 h7 d6 a5 f5 c4. White to move.
             FEN r1bq4/1p4kp/3p1n2/p4pB1/2pQ4/8/2P3PP/4RRK1
  Line:      1.Re8 Qxe8 2.Qxf6+ Kg8 3.Bh6 and Black resigned, because mate on
             g7 follows.
  Idea:      The bishop goes to h6 with a mate threat, and the rook sacrifice
             has already pulled the queen away from the defence.
  Source:    "Nimzovitch combination", level 5 file, puzzle 224.
```

### Example 13 · The queen goes to d7 `[C5 L162]`

```text
  Position:  White Kg3, Qc8, Rg6, Rg2, pawns d4 f4 c3 c2. Black Kf7, Qb1, Rh8,
             Rh5, pawns a7 b7 g7 d5 f5. White to move.
             FEN 2Q4r/pp3kp1/6R1/3p1p1r/3P1P2/2P3K1/2P3R1/1q6
  Line:      1.Qd7+ Kxg6 2.Kf2+ Kf6 3.Qxg7+ Ke6 4.Rg6 mate.
  Idea:      The king move to f2 is quiet and gives a discovered check, and the
             mate then follows because the black king has no square.
  Source:    "Heavyweight KO", level 7 file, puzzle 242.
```

### Example 14 · The rook goes to e8 `[C5 L162]`

```text
  Position:  White Qf7, Bc4, Re1, Kg1, pawns b3 h3 a2 c2 d2 f2 g2. Black Kh8,
             Qd8, Ra8, Bd7, Bf6, pawns a7 b7 h7 d6 g6 f5. White to move.
             FEN r2q3k/pp1b1Q1p/3p1bp1/5p2/2B5/1P5P/P1PP1PP1/4R1K1
  Line:      1.Re8+ Bxe8 2.Qf8 mate. If 1...Qxe8 then 2.Qxf6 mate.
  Idea:      The rook goes with check and the queen then mates on f8, and the
             quiet mate uses the square that the bishop and the queen guard.
  Source:    "Final twist", level 3 file, puzzle 129.
```

### Example 15 · The queen goes to d7 `[C5 L178]`

```text
  Position:  White Kg3, Qc8, Rg6, Rg2, pawns d4 f4 c3 c2. Black Kf7, Qb1, Rh8,
             Rh5, pawns a7 b7 g7 d5 f5. White to move.
             FEN 2Q4r/pp3kp1/6R1/3p1p1r/3P1P2/2P3K1/2P3R1/1q6
  Line:      1.Qd7+ Kxg6 2.Kf2+ Kf6 3.Qxg7+ Ke6 4.Rg6 mate.
  Idea:      The king move to f2 is quiet and gives a discovered check, and the
             mate then follows because his king has no square.
  Source:    "Heavyweight KO", level 7 file, puzzle 242.
```

### Example 16 · The queen takes on h4 `[C5 L178]`

```text
  Position:  White Qf6, Bg3, Kh2, pawn g2. Black Qe4, Ne6, Kg4, pawn h4. White
             to move.
             FEN 8/8/4nQ2/8/4q1kp/6B1/6PK/8
  Line:      1.Qxh4+ Kf5 2.Qh7+ and the black queen on e4 is won.
  Idea:      The first check takes the h4 pawn and the second check wins the
             queen, so the quiet move is the mate threat behind it.
  Source:    "Even GMs blunder (...gxh4??)", level 3 file, puzzle 192.
```

### Example 17 · the waiting before the storm `[C3 L30]`

```text
  Position:  Rubinstein v Nimzowitsch, San Sebastian 1912, round 22, after
             20...Ng5. White: Kg2, Qd2, Rd1, Rf1, Bb2, Nb1, pawns a2, b3,
             c4, e4, f2, g3, h2. Black: Kg8, Qf6, Ra8, Re5, Bf8, Nd7, Ng5,
             pawns a7, b7, c6, f7, g7, h7. White to move, a knight down, with
             the black rook on e5 and the black knight loose on g5.
  Line:      21.f4 Qg6 22.fxg5 Rxe4 23.Qxd7 Re2+ 24.Rf2, and Black's attack
             has run out at the moment White's queen reached the seventh.
  Idea:      White's quiet improvements came first, the queen to d2 and the
             rook to f1, and the pawn move only worked because they had.
  Source:    Rubinstein v Nimzowitsch, San Sebastian 1912, 1-0
```

### Example 18 · the checks that follow `[C3 L30]`

```text
  Position:  The same game, after 23.Qxd7. White: Kg2, Qd7, Rd1, Rf1, Bb2,
             Nb1, pawns a2, b3, c4, g3, g5, h2. Black: Kg8, Qg6, Ra8, Bf8,
             Re2, pawns a7, b7, c6, f7, g7, h7. Black to move, a rook and a
             knight for the queen, with checks to spend.
  Line:      23...Re2+ 24.Rf2 Qe4+ 25.Kg1 Bc5 26.Bd4 Bxd4 27.Qxd4 Re1+
             28.Rf1 Rxf1+ 29.Kxf1 Qh1+ 30.Kf2 Qxh2+ 31.Kf3, and Black's
             checks ran out before White's material did.
  Idea:      The side with checks must keep giving them, and the side with
             the pieces must keep the king on a square where the checks stop.
  Source:    Rubinstein v Nimzowitsch, San Sebastian 1912, 1-0
```

### Example 19 · The queen on h2 `[C8 L169]`

```text
  Position:  White: Kc1, Qh7, Rf1, Nc3, Nd4, pawns a2, b2, c2, g4. Black: Ke5,
             Qd8, Rc4, Re8, Bd7, pawns a7, b7, d6, e6, f7, g6. White to move.
  Line:      1.Qh2+ Kxd4 2.Qxd6+ Ke3 3.Qd3#. The queen checks on h2, the king
             takes the knight, and the queen mates on d3.
  Idea:      The checks pull the king across the board, and the last mate is a
             quiet one on d3. Every reply is forced.
  Source:    Resource file, puzzle 1389, Adorjan-Ostojic 1974; first used in
             L56. FEN and line checked with python-chess; mate confirmed.
```

### Example 20 · The queen on f7 `[C8 L169]`

```text
  Position:  White: Kg1, Qh5, Rc1, Re1, Bd3, Ne5, pawns a3, b2, d4, f2, g2, g3.
             Black: Kg8, Qd6, Rc8, Rd8, Bf6, Bb7, Nc7, pawns a7, b5, e6, g7,
             h6. White to move.
  Line:      1.Qf7+ Kh8 2.Ng6+ Kh7 3.Ne7+ Be4 4.Bxe4+ Kh8 5.Qg6 Bxe7
             6.Qh7#. The queen checks on f7, the knight comes in, and the queen
             mates on h7.
  Idea:      The checks come in the right order, and the mate on h7 is the
             quiet threat the king cannot meet. The knight is the spare piece.
  Source:    Resource file, puzzle 14040, Hodgson-Trevelman 1995; first used in
             L81. FEN and line checked with python-chess; mate confirmed.
```

### Example 21 · The rook on g2 `[C8 L172]`

```text
  Position:  White: Kg1, Qd6, Rd1, Bg3, Nf1, pawns b5, c4, f3, g2, h2. Black:
             Kg8, Qh5, Ra2, Bb7, Ne6, pawns b6, f7, g7, h7. Black to move.
  Line:      1...Rxg2+ 2.Kxg2 Qxf3+ 3.Kh3 Qh5+ 4.Bh4 Ng5+ 5.Kg3 Qf3#. The rook
             takes on g2 and is taken, and the queen mates on f3.
  Idea:      The rook takes the pawn in front of the king and the file opens.
             The queen and the knight finish the work on f3.
  Source:    Resource file, puzzle 617, Dearing-Kunte 1999; first used in L72.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 22 · The rook on g3 `[C8 L172]`

```text
  Position:  White: Ke2, Qe7, Rf2, Rf3, pawns a4, c5, d4, e5, g2. Black: Kg7,
             Qc1, Rf7, Rh7, pawns a7, b7, d5, e6, f4. White to move.
  Line:      1.Rg3+ fxg3 2.Qxf7+ Kh6 3.Rf6+ Kg5 4.Rg6+ Kh5 5.Qxh7+ Qh6
             6.Qxh6#. The rook offers itself on g3, and the queen mates on h6.
  Idea:      The rook offer takes the pawn off f4 and opens the file the rooks
             use. The queen mates on h6.
  Source:    Resource file, puzzle 632, Marotzke-Ruston 2001; first used in L74.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 23 · The rook on h7 `[C8 L182]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The first capture takes the defender of the king's squares, and the
             checks fix the flaw as they go. The pawn mates.
  Source:    Resource file, puzzle 6695, Neiman-Miles 1975; first used in L76.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 24 · The rook takes on g7 `[C8 L182]`

```text
  Position:  White: Kf2, Rc7, Nh5, pawns a2, b2, d4, g3, h4. Black: Kg6, Re4,
             Nh6, pawns a7, d5, e6, g7. White to move.
  Line:      1.Rxg7+ Kxh5 2.Rg5#. The rook takes on g7 with check, the king
             takes the knight on h5, and the rook mates on g5.
  Idea:      The first capture takes the defender of the king's squares, and the
             second check closes the last one. The mate is on g5.
  Source:    Resource file, puzzle 10538, Amura-Bulcourf 1996; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

- Example 1 - The Rook Goes To F1 `[C8 L224]` is the same position and line as U023 Example 31 ([U023](../part-03/U023-loose-pieces.md)).
- Example 2 - The Queen On B3 `[C8 L224]` is the same position and line as U031 Example 49 ([U031](U031-pin-exploit.md)).
### Example 25 · The pawn move that made the threat `[C8 L242]`

```text
  Position:  White: Kg1, Qg5, Rd8, Bb2, Be4, pawns a3, e2, e5, f2, g3, h2.
             Black: Kg8, Qb3, Rb8, Re8, Nb6, pawns a7, c5, c6, f7, g7. White
             to move.
  Line:      1.e6 Qxb2 2.exf7+ Kxf7 3.Qg6+ Kf8 4.Qxe8#. The pawn goes to e6
             and makes exf7+ a threat, and the forced line ends with the queen
             on e8.
  Idea:      The quiet pawn move is the strongest move in the position because
             of the position it leads to, not because it wins material at
             once. Judge the end of the line, and the pawn move makes sense.
  Source:    Resource file, puzzle 490, Olafsson-Alexander 1956; first used in L14. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 26 · The bishop on c5 `[C8 L242]`

```text
  Position:  White: Ke1, Qe6, Rd1, Rh1, Bd4, Nc3, Ng5, pawns a2, b2, c2, e4,
             g2, h2. Black: Kd8, Qc7, Ra8, Rf8, Bg7, Bc8, Nd7, Ne8, pawns a7,
             b7, c6, g6, h7. White to move.
  Line:      1.Bc5 Qa5 2.Qe7+ Kc7 3.Qd6+ Nxd6 4.Ne6+ Kb8 5.Bxd6+ Qc7
             6.Bxc7#. The bishop makes the threat, and the last capture mates
             on c7.
  Idea:      The bishop move is not a check. It takes the queen's squares and
             threatens the mate, and the opponent must react. The mate comes on
             c7.
  Source:    Resource file, puzzle 6695, Barczay-Spiridonov 1980; first used in L76. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 27 · The queen on h2 `[C8 L249]`

```text
  Position:  White: Kh1, Qe1, Rc1, Re2, Bd2, Bf3, pawns a5, b4, c3, e5, f2, g2, h2. Black: Kg7, Qh4,
             Rc4, Re8, Ba7, Nf5, pawns a6, b5, d5, e6, f7, g5, h5. Black to move.
  Line:      1.Qxh2+ Kxh2 2.Rh4+ Kg1 3.Ng3 Rd1 4.Rh1#. The queen takes on h2 and the king takes it.
             The rook checks on h4, the knight goes to g3, and the rook mates on h1.
  Idea:      The queen goes first, and the point is the quiet knight move on g3. The knight holds
             the square g1, so the rook mate on h1 cannot be stopped. The transcript calls the pin
             on the h-file the reason the knight works.
  Source:    Resource file, puzzle id 721 given by the user. The bank keeps the FEN and the hint for
             that line one record back, at puzzle 720, game Reshevsky-Ivanovic, Skopje 1976. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 28 · The rook on g3 `[C8 L249]`

```text
  Position:  White: Ke2, Qe7, Rf2, Rf3, pawns a4, c5, d4, e5, g2. Black: Kg7,
             Qc1, Rf7, Rh7, pawns a7, b7, d5, e6, f4. White to move.
  Line:      1.Rg3+ fxg3 2.Qxf7+ Kh6 3.Rf6+ Kg5 4.Rg6+ Kh5 5.Qxh7+ Qh6
             6.Qxh6#. The rook offers itself on g3, and the queen mates on h6.
  Idea:      The rook move is a threat the pawn must answer, and the mate comes
             on h6. The threat is the whole point.
  Source:    Resource file, puzzle 632, Marotzke-Ruston 2001; first used in L74. FEN and line
             checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C12 L49]` From the section on quiet moves. A quiet move gives no check and takes nothing. It creates a threat that cannot be met, and that is why it is the hardest move to see. The transcripts give the idea; the eight boards here are real game positions from the puzzle file, and every line was checked with Stockfish 19.
- `[C5 L43]` Lecture on quiet moves that beat forcing moves, 12/9/2026. The examples are level 9 puzzles; the lecture's own game is not in the files.
- `[C5 L69]` Lecture on the quiet move in a king hunt, 12/9/2026. The examples are level 5 puzzles; the lecture's games are not in the files.
- `[C5 L162]` Lecture on the quiet move, 12/9/2026. The examples are level 7 and level 3 puzzles; the lecture's game is not in the files.
- `[C5 L178]` Lecture on the mate that needs a quiet move, 12/9/2026. The examples are level 7 and level 3 puzzles; the lecture's games are not in the files.
- `[C3 L30]` A game between the two men who wrote about the idea, in which the strongest moves are rook and queen moves that attack nothing at all.
- `[C8 L169]` Transcript: the lecture on the rook capture on g7 and the quiet queen moves, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1389, first used in L56. Example 2 repeats puzzle 14040, first used in L81.
- `[C8 L172]` Transcript: the lecture on the rook move to e2, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 617, first used in L72. Example 2 repeats puzzle 632, first used in L74.
- `[C8 L182]` Transcript: the lecture on the knight move to f5 that blocks the bishop, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 6695, first used in L76. Example 2 repeats puzzle 10538, first used in L52.
- `[C8 L224]` Transcript: the lecture on the rook check on a7 and the knight check on g5, sent 10.12.2026. No board image came with this lecture, so Example 1 repeats puzzle 14155, first used in L82, and Example 2 repeats puzzle 1432, first used in L62.
- `[C8 L242]` Transcript: the lecture on the checks that free a caged king, the rook captures and the quiet pawn move on h4, sent 10.12.2026. The user gave puzzle id 691. That position was checked and does not fit the lecture, so the two examples below are checked examples of the same method.
- `[C8 L249]` Transcript: the lecture on the queen capture on h2, the rook check on h4 and the quiet knight move on g3, sent 10.12.2026. The user gave puzzle id 721, and Example 1 is that puzzle.

