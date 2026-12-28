# U059 · Building the mating net: take the escape squares

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](../part-04/U026-what-tactic.md) What a tactic is, and why tactics decide games, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U040](../part-04/U040-deflection.md) Deflection: force the defender off its duty, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *support mate* → [U095](U095-mate-support.md); *common square* → [U126](../part-07/U126-common-squares.md); *open file* → [U148](../part-08/U148-rook-files.md); *rook lift* → [U150](../part-08/U150-rook-lift.md); *hole* → [U155](../part-08/U155-weakness-create.md).

**Merges 17 source lessons:** C5 L20 *Sacrifice, Then Support The Mate*; C5 L31 *The Sacrifice That Opens The Mate*; C5 L67 *Building The Mating Net*; C5 L68 *Remove The Escape Squares*; C5 L175 *Contain The King*; C5 L176 *Mate By Force*; C5 L177 *Weave The Mating Net*; C5 L195 *The Support Mate By Force*; C5 L196 *No Escape Squares, So Hunt The Mate*; C5 L201 *The Anson'S Mate By Force*; C5 L250 *The King Lacking Air*; C6 L52 *Take The Escape Squares Before The Mate*; C2 L15 *The Checkmate Engineer: Remove The Escape Squares*; C8 L40 *Keep Looking After The Queen Goes*; C8 L86 *Two Paths To The Same Mate*; C8 L230 *Pick The Clearest Of Many Checks*; C8 L235 *The Two Pawns That Guarded One Square*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The mating net

1. Checkmating is the art of taking squares: the job is counting squares, not attacking; the king's squares are the real target, a mate needs a contained king, and when you take his squares the mate follows without effort, the mate being the last step (the last check) of that work. Count the squares, not the material or the pattern names: the contained king is the point, whatever the mate is called; every square his king can use is a hole in the net, one free square is enough for him, so close the last one before you attack; a king with few squares, a king without air, invites a mating combination, and the escape count is the test. `[C5 L67, C2 L15, C5 L68, C5 L175, C5 L20, C5 L195, C5 L196, C5 L250]`
2. The net is built first and the mate is the last move, not the first: every move takes a square, one per move, and the net closes; keep the order, squares first, the mate last. The net is built with checks, each driving the king to a square it cannot leave and to the square you chose: every move of a forced mate is a check (no quiet move in it), a check leaving him one or two answers, never more, and a check that also covers a square does two jobs and is the best kind; a quiet move inside the net lets him out, so the checks do not stop. The mate is short: if the checks stop working the attack is not forced, so work it out to the end rather than guess. When the king has no square left, any check mates; control is not enough, you also need the killer check. `[C5 L177, C5 L67, C5 L176, C5 L175, C5 L250]`
3. But a check can give him a square: before you check, ask if the king gains a flight square; a square that looks strong (the common square) can give the king an escape, so compare it with the better move, and play the move that leaves no square rather than the first idea that gives the king air. The sacrifice must keep the king in place: if he walks out, it was wasted. `[C5 L68]`
4. His own pieces help you: they are walls, not defenders (a rook on f8 or g8, a pawn on h7 or h6 blocks his road), and the pawns around the king are part of the net. The edge of the board is a defender that cannot be taken away: a king on the edge has fewer squares by rule, so drive the king down the board, and make sure no square is given back and he cannot return to his own half; the bishop holds the diagonals and cuts the retreat before the king tries it. The king in a corner is the best target. The same net works on other pieces: a trapped rook is a king in a net. `[C5 L175, C5 L177, C5 L196, C5 L68, C5 L67, C5 L250]`

## Mating combinations

5. A support mate needs two pieces on one square: one checks, the other covers the escape squares (a knight and queen work together, the knight taking the squares and the queen mating next to the king; a knight on the rim covers fewer squares, so check what each piece guards before the sacrifice). The queen sacrifice is the commonest way to clear the square or open the net: give the queen to pull the defender away, and the rest of the pieces arrive; the last move of the combination is a quiet mate needing no sacrifice of its own, and the mate at the end is usually simple, a rook or queen on one square. The pattern has a name, so you can reuse it: learn the picture (Anastasia, smothered, back rank) and look for it in your own games. `[C5 L20, C5 L195, C5 L67, C2 L15]`
6. One move ignites the mate: a forcing move makes the mating square possible, and the first move is often quiet (a rook lift or a pawn move is better than a check). The defender must be deflected: if his queen guards the square, pull her away first. A sacrifice that forces one reply is a calculation, not a guess, two or three moves proving it; it usually takes a pawn that guarded a square (the square is the prize, not the pawn). A double check cannot be blocked or taken, only the king moves, so the line is short; the mating piece is often the bishop or knight, covering squares the queen cannot; the win is clear when only one move is legal, needing no evaluation. A check can drag him out: a sacrifice on the edge pulls the king onto a square your pieces reach, and then the rook on the open file is the killer for a king that walked forward, or the queen mates on the edge beside a king that left his corner. The pawn can give the big check, a small piece checking next to the king often winning; a humble pawn move can mate; here a quiet bishop move mates; a sacrifice may open the last line. The mate pattern comes after the forcing moves: recognise the picture, then find the order. The line is short (three moves) and if his best answer still loses, the mate is forced; resignation is the proof (in the lecture the opponent resigned because every reply lost). `[C5 L195, C5 L31, C5 L196, C5 L176, C5 L250]`
7. Start with every check: they are few, so list them all and write them down before you choose. The first check opens the king, pulling him from the pawn that guards the mating square; a pin is often not real (a pinned pawn still guards nothing; count what it can take). In the lecture the checks point to the queen on h7 with check; the rook comes to the file and drives the king into the corner, mating only because the bishop guards its square; if each answer ends in mate, the combination is sound. Feeling is not enough: when the alarm rings, stop and check every check to the end. `[C5 L201, C5 L196]`
8. Read the attacking signals: a missing h-pawn, an open file, a pinned defender; judge the defence, not the attack. Hammer first, recapture later; a queen move that uses the knight beats a capture. `[C2 L15]`

## Procedure

9. Name the king's squares before each move: list (mark) the squares it can use now, and note which of your pieces can cover each; before any mating move list them, and the move that covers the last square is the move to play. `[C5 L68, C5 L175, C5 L177, C5 L67, C5 L196, C5 L250, C2 L15]`
10. List every check; for each candidate ask which squares it takes and which it gives, and choose the move (the check) that takes a square without giving one, or takes a guard away; name the square next to his king and the piece that guards it. `[C5 L176, C5 L201, C5 L68, C5 L175, C5 L196, C5 L195]`
11. Give the sacrifice that pulls a defender away (deflect it with a check or threat), or sacrifice to clear the rank or file and open the last line; play it only when the mate is forced. `[C5 L67, C5 L195, C5 L201, C5 L250, C5 L196]`
12. Drive the king with checks toward the edge; follow his forced reply and every reply to the end; cover his squares one by one, keeping every move a check or threat; check that he cannot open a new square; continue until no square is left. `[C5 L67, C5 L176, C5 L196, C5 L177, C5 L250, C5 L175, C5 L68]`
13. Repeat to the mate: give it on the last square with the piece that covers it or the supported heavy piece. `[C5 L176, C5 L175, C5 L177, C5 L195, C5 L250, C5 L67, C5 L201]`

## Tips and when to use it

14. Count every square round his king before you look for a sacrifice, and his replies after each check; use his pieces as walls; close the squares with checks; ask which square his king cannot use and take it; build the net, then mate, and do not give the killer check until the squares are covered; do not take material while the net is open. `[C5 L175, C5 L196, C5 L250, C5 L176, C5 L177, C5 L68, C5 L67]`
15. Look at every check first and keep them next to his king; prefer the check that pulls him toward your pieces; a check that opens a square is often wrong; drive the king to the edge, not into the middle; keep a bishop on the retreat diagonal; look for a pawn move that takes a square. Find the guard on the mating square (the pawn guarding it, the guards of the rook's square), pull it away with a check, and bring the queen next to his king. `[C5 L176, C5 L196, C5 L68, C5 L67, C5 L250, C5 L195, C5 L201]`
16. The positions: his king has no flight square, one or two squares, few squares, or stands on the edge, side or near the corner (when it has one square, cover or take it before you check); his king is on the back rank and his pawns have not moved; his own pieces block him or stand in front of him (attack from the side the pawns block); his pieces are away from his king and you have more pieces there; a pawn check is available or a pawn can take the last square; you have a bishop near his corner; your rook can reach the open file; a sacrifice costs a rook only or takes the last square; the checks are few and clear; a pin looks strong but is not; time is short and the mate is near. `[C5 L20, C5 L250, C5 L176, C5 L196, C5 L177, C5 L201, C5 L67, C5 L68, C5 L175]`
17. Combination triggers: two of your pieces meet beside his king (count the sacrifices there); when you plan a queen sacrifice, name the mating square first; when the mate needs the knight, check it covers the last square; a sacrifice forcing one reply, calculate to the mate; a pawn guarding the mating square (take it with check, or see the first check pull the king from it); a double check is available (play it before a quiet check); only one legal move remains (stop calculating); his queen guards the mating square, your knight is near his king, you can deflect with check, and the mate is three moves away. `[C5 L20, C5 L31, C5 L201, C5 L195]`
18. When a defender guards the escape, give material to remove it; when the king can walk back, cut it off first; when the net is tight use the simplest mate; when a check drives the king out use a quiet move instead; when the sacrifice fails, look for the move one rank lower. `[C5 L67, C5 L68]`
19. Sacrifice material to keep the king boxed, never to win it back: the material comes later, from the mate threats. Watch the pawns in front of your own king the same way: a missing h-pawn is an invitation, and a rook on h4 is the end. When defending, do not chase the pawn back: freeze the position and make him prove the win with the clock running. `[C2 L15]`

## Limits

20. One free square means no mate: a net with one hole is not a net (he steps through it and you are a piece down), and one piece that can move to that square ends it; take it before the last check, and count the squares before the first sacrifice or the queen goes (the support mate then leaves you a queen down). A sacrifice that drags the king out is bad when he can step back to safety: count his legal squares after each check; if one remains, the combination is not there. A line needing one quiet move is not forced: he gets a move to defend. A sacrifice is no combination when two good replies exist (if he can decline, the forced line is only a hope); a deflection costing a rook for nothing is bad, so check the mate is there after his best reply; a forcing line that ends in a lost rook is no combination, so check the final square before the first sacrifice. A move that takes a square but loses the attack wins nothing: count the forcing moves left before you commit. `[C5 L250, C5 L177, C5 L175, C5 L67, C5 L20, C5 L196, C5 L176, C5 L31, C5 L195, C5 L201, C5 L68]`
21. The method fails when the escape-square count is wrong by one: in the Hammer game 17.g3 would have given the king g2 and only a clear edge to Black, so the mate existed because White chose Re1 instead (L10 p.5); in the Ibrahim game the same idea needed two accurate moves, 16.f4! before 16.Qf5, because the bishop on c1 had to join. Counting squares without counting your own pieces is how a winning attack becomes an equal endgame (L1 p.11). `[C2 L15]`

## Model game: dark squares round the king (course 6, lecture 52)

22. White's small inaccuracies accumulate: 15.Nf5, 20.Rc1 and 21.g4 each weaken a square, and 21.g4 puts more pawns on light squares, so the dark squares round the king are weak. 23...Bd6 is the plan: trade the dark bishop, because White has none to answer it; 24...Bg5 takes the g2 escape square (one piece on that square is enough for a tactic); 27...Nxd4 wins a pawn and opens the d-file; 28...Nf3+ starts the mate, and 29...Ned2 is mate because the king has no escape square. Procedure: count his small inaccuracies and the squares they weaken, trade the bishop covering the weakened colour, put a piece on the square that takes his king's escape, win a pawn with a knight that also opens a file, check every check before the mate. Use it when his pawns stand on light squares, his king has one escape square, and you can trade the bishop covering the dark squares. Limit: the trade is good only when his dark bishop is gone; if he keeps one, the trade gives him the pair and the escape square stays covered. `[C6 L52]`

## Worked examples (course 8)

23. Lecture 40: a long forced line is a tour, not a commitment: you can look at it and not play it. Check the checks first (written down, including sacrifices), even when the first move gives up the queen (if your queen can be taken with check, look anyway; a queen sacrifice is a candidate, not a commitment). If he refuses, the attack is usually stronger, so assume he takes and play the forced replies; after the sacrifice look at the three spices: the square the reply weakened, the shared square, and the freed line (bishop or rook). In a mating attack count the king's escape squares at every move; every square taken is part of the mate. Do not give up when material is gone: play to mate or a quiet position, then judge; if the line becomes quiet, count the material. A forced line with few replies is easy to check; when the line is forced calculate it to the end; when you are material down with his king exposed, look for the mate; play it only if the mate is there. Limit: persistence costs time and can turn into hope; a player who looks for mate in every lost position runs out of clock and misses the defence that saves half a point; the queen sacrifice must be calculated to mate before it is played. `[C8 L40]`
24. Lecture 86: two checks looked strong and both were calculated: Qc2+ Ka1 then Nd2 mated; or Qc2+ with a reply giving a rook check on c1, and Nd2 mated again; both paths ended in the same mate on c2. When two checks lead to the same mate, take the shorter and stop; do not stop at the first winning line, find the shortest. Procedure: calculate the first check to mate, the second to mate, compare the lengths, take the shorter, stop. Tips: the same mate from two paths means the order matters, not the idea; a forced reply is cheap; stop when the mate is found; when two checks look equal calculate both; when the mate is fixed choose the shortest route; when the first line is long look for a shorter one; when time is short play the sure mate. Limit: calculating two lines costs time and the shortest line is often hardest to see; both lines mate here, and in a fast game the first mate you find is good enough. `[C8 L86]`
25. Lecture 230: many checks (Nh4+, Rc3+, several queen checks); the most lucrative had to be found. One check left the enemy a resource and equality, so it was dropped; Nh4+ was dangerous but complex, and Black had an amazing defence, Rxe2; Rc3+ was clearer: it took an escape square, and if the king went back, Nxf4 won the queen; if the king came forward, it walked into our pieces (usually bad for the defender), and the killer square h4 and the queen checks finished. The clearest check won, not the prettiest; the general rule: bring the enemy king towards your pieces. Procedure: for each check ask what his best move does, drop checks that let him equalise, choose the one that takes an escape square, prepare answers for both king moves, bring the king toward your pieces and mate. Tips: clear beats pretty; his best move decides which check is best; taking an escape square is cheap and strong; a king that walks forward is in trouble (attack it); a check that wins the queen if the king retreats, play it; the clearest line is the one with one answer. Limit: no board image came with this lecture, so no example is taken from it; the method is what it teaches. `[C8 L230]`
26. Lecture 235: the king had no escape square, the spicy part before any calculation; three checks: Qxh7+, Nxf7+ and Nxg6+. Nxg6 was dropped: it closed the way to h7 by itself and Black had answers like h6, so nothing was clear. Qxh7 was kept: it took the pawn guarding g6, so g6 became weak; Nxf7 did the same work; two captures took the guard of g6 and the knight mate on g6 followed, and since both won, their order was free. Procedure: count the checks, name the square each weakens, look for the same square in two lines, drop the check that closes your own line, mate on the square both captures weaken. Tips: a check that takes a guard beats one that gives nothing; two moves damaging the same square can go in any order; test whether your own move closes the line you need; the mate square is often empty at the start; with several checks find the square they all attack. Limit: the bank position for puzzle id 651 was checked with python-chess: the queen on g4 cannot reach h7 and the line needs a black knight not on the board, so the first move is illegal there and no example comes from it. `[C8 L235]`

## Examples

### Example 1 · The queen goes to g8 `[C5 L20]`

```text
  Position:  White Kg1, Qf3, Ra1, Rf1, Bc1, Nc3, Ng5, pawns a2 b2 f2 g2 h2.
             Black Kg8, Qh4, Rc8, Rd8, Bd6, Nc6, Ng6, pawns a7 b7 c7 g7 h7.
             White to move.
             FEN 2rr2k1/ppp3pp/2nb2n1/6N1/7q/2N2Q2/PP3PPP/R1B2RK1
  Line:      1.Qd5+ Kh8 2.Nf7+ Kg8 3.Nh6+ Kh8 4.Qg8+ Rxg8 5.Nf7 mate.
  Idea:      The queen is given on g8 so the knight arrives on f7 with mate.
  Source:    "King in a corner", level 7 file, puzzle 48.
```

### Example 2 · The queen is given on h7 `[C5 L20]`

```text
  Position:  White Kb1, Qh3, Rd1, Re1, Ng7, Nf3, pawns f6 a2 b2 c2 h2.
             Black Kh8, Qc4, Ra8, Rg8, Bf8, Be4, pawns f7 h7 d6 a5 e5 b4.
             White to move.
             FEN r4brk/5pNp/3p1P2/p3p3/1pq1b3/5N1Q/PPP4P/1K1RR3
  Line:      1.Rxe4 Qxe4 2.Ng5 Qg6 3.Qxh7+ Qxh7 4.Nxf7 mate.
  Idea:      The queen pulls the defender to h7, and the knight takes f7.
  Source:    "Saunina v Chekhova", level 7 file, puzzle 74.
```

### Example 3 · The rook goes to f6 `[C5 L31]`

```text
  Position:  White Kg1, Qd3, Rf4, Ne6, pawns d5 g4 h3 f2. Black Kf7, Qd7,
             Re8, Bb6, Nb8, pawns c7 a6 d6 f6 g6. White to move.
             FEN 1n2r3/2pq1k2/pb1pNpp1/3P4/5RP1/3Q3P/5P2/6K1
  Line:      1.Rxf6+ Kxf6 2.Qc3+ Ke7 3.Qg7 mate. If 1...Kg8 then 2.Rxg6+.
  Idea:      The rook takes the pawn that guarded the dark squares, and the
             queen mates on g7.
  Source:    "Alekhine v Partners", level 7 file, puzzle 309.
```

### Example 4 · The queen goes to g8 `[C5 L31]`

```text
  Position:  White Kh1, Qf7, Ra1, Bd8, Bb3, Ng5, pawns a4 b2 g2 h2. Black
             Kh8, Qb4, Ra8, Bd7, Bg7, Nb6, pawns b7 h7 e6 g6 a5. White to
             move.
             FEN r2B3k/1p1b1Qbp/1n2p1p1/p5N1/Pq6/1B6/1P4PP/R6K
  Line:      1.Bxe6 Rxd8 2.Qg8+ Rxg8 3.Nf7 mate. If 1...Bxe6 then 2.Nxe6
             wins.
  Idea:      The queen is given on g8 to bring the knight to f7 with mate.
  Source:    "Rare defeat for Pono", level 7 file, puzzle 202.
```

### Example 5 · The rook goes to h6 `[C5 L67]`

```text
  Position:  White Qd6, Rc3, Rh3, Kg1, pawns c4 g4 a2 f2 h2. Black Rg7, Nb6,
             Rf6, Kg6, Qa5, pawns a7 b7 c6 e5 f4. White to move. FEN
             8/pp4r1/1npQ1rk1/q3p3/2P2pP1/2R4R/P4P1P/6K1
  Line:      1.Rh6+ Kxh6 2.Qxf6+ Kh7 3.Rh3+ Kg8 4.Qe6+ Rf7 5.Qe8+ Kg7 6.Qh8+
             Kg6 7.Qh6 mate.
  Idea:      The rook sacrifice pulls the king to h6, and the checks drive it
             back while the queen takes every square on the way.
  Source:    "Compensation for the piece", level 5 file, puzzle 241.
```

### Example 6 · The rook goes to c7 `[C5 L67]`

```text
  Position:  White Bb3, Be3, Qh3, Rc1, Re1, Kg1, pawns e4 a2 b2 f2 g2 h2.
             Black Rd8, Rh8, Qd7, Be7, Kf7, Nf6, pawns g7 h7 a6 d6 e6 b4.
             White to move.
             FEN 3r3r/3qbkpp/p2ppn2/8/1p2P3/1B2B2Q/PP3PPP/2R1R1K1
  Line:      1.Rc7 Qxc7 2.Qxe6+ Ke8 3.Qf7+ Kd7 4.Be6+ Kc6 5.Rc1+ Kb7
             6.Rxc7+ Kxc7 7.Qxe7+ and White wins.
  Idea:      The rook sacrifice pulls the queen away from e6, and each check
             drives the king along the board until it runs out of squares.
  Source:    "Homing in on e6", level 5 file, puzzle 236.
```

### Example 7 · The rook takes on a3 `[C5 L68]`

```text
  Position:  White Rb4, Qd3, Bf3, Ra1, Kh1, pawns d5 a3 b2 g2 h2. Black Ra8,
             Re8, Kg8, Bd7, Qe5, pawns b7 f7 g7 b6 h6. Black to move. FEN
             r3r1k1/1p1b1pp1/1p5p/3Pq3/1R6/P2Q1B2/1P4PP/R6K
  Line:      1...Rxa3 2.bxa3 Qxa1+ 3.Rb1 Re1+ 4.Rxe1 Qxe1+ 5.Qf1 Qxf1 mate.
  Idea:      The rook sacrifice pulls the b2 pawn away, and the two checks take
             the first rank before the mate.
  Source:    "Bronstein brilliancy", level 5 file, puzzle 233.
```

### Example 8 · The queen goes to h3 `[C5 L68]`

```text
  Position:  White Qe7, Re6, Kg1, pawns a2 f2 g2. Black Kg8, Rd5, Rf4, Qc3,
             pawns a7 b6 c6 g5 h4. Black to move.
             FEN 6k1/p3Q3/1pp1R3/3r2p1/5r1p/2q5/P4PP1/6K1
  Line:      1...Rd1+ 2.Kh2 Qh3+ 3.Kxh3 Rh1 mate. If 3.gxh3 then 3...Rxf2
             mate.
  Idea:      The queen sacrifice takes the last square of the king, and the two
             rooks cover h1 and f2.
  Source:    "Clever mating finish", level 5 file, puzzle 197.
```

### Example 9 · The queen goes to d5 `[C5 L175]`

```text
  Position:  White Qf3, Ra1, Rf1, Bc1, Ng5, Nc3, Kg1, pawns a2 b2 f2 g2 h2.
             Black Qh4, Rc8, Rd8, Bd6, Nc6, Ng6, Kg8, pawns a7 b7 c7 g7 h7.
             White to move.
             FEN 2rr2k1/ppp3pp/2nb2n1/6N1/7q/2N2Q2/PP3PPP/R1B2RK1
  Line:      1.Qd5+ Kh8 2.Nf7+ Kg8 3.Nh6+ Kh8 4.Qg8+ Rxg8 5.Nf7 mate.
  Idea:      The checks take one square after another, and his own rook on g8
             blocks the king, so the knight mates on f7.
  Source:    "King in a corner", level 7 file, puzzle 48.
```

### Example 10 · The queen goes to g3 `[C5 L175]`

```text
  Position:  White Kg1, Qg5, Rc5, Rf1, pawns a2 c2 f2 g2 h2. Black Kg8, Qc3,
             Rf8, Rh3, Nd4, pawns a7 b7 g7 h7 e6. Black to move.
             FEN 5rk1/pp4pp/4p3/2R3Q1/3n4/2q4r/P1P2PPP/5RK1
  Line:      1...Qg3 and White resigned, because 2...Qxh2 is the threat. If
             2.Qxg3 then 2...Ne2+ wins a knight.
  Idea:      The queen takes the h2 square from the king, and the knight check
             then wins material, so the king is contained and the pieces fall.
  Source:    "A brilliant finish", level 9 file, puzzle 18.
```

### Example 11 · The pawn goes to f3 `[C5 L176]`

```text
  Position:  White Qb3, Kh2, pawns a4 h4 g3 b2 f2. Black Qe4, Kg4, pawns h6 a5
             f4. White to move.
             FEN 8/8/7p/p7/P3qpkP/1Q4P1/1P3P1K/8
  Line:      1.f3+ Qxf3 2.Qe6+ Kh5 3.Qf5 mate.
  Idea:      The pawn check takes the g4 square, and the queen then mates
             because the king has no square and no guard.
  Source:    "Tactics avoid a tricky ending", level 5 file, puzzle 239.
```

### Example 12 · The bishop takes on f7 `[C5 L176]`

```text
  Position:  White Rb7, Qh6, Bc4, Kg1, pawns d3 g3 a2 h2. Black Rd8, Kg8, Bf5,
             Qc3, pawns a7 c7 f7 g6. White to move.
             FEN 3r2k1/pRp2p2/6pQ/5b2/2B5/2qP2P1/P6P/6K1
  Line:      1.Bxf7+ Kxf7 2.Rxc7+ Qxc7 3.Qh7+ and the black queen is won.
  Idea:      The bishop check starts a forcing series, and the checks then win
             the queen, which is the material that the attack is worth.
  Source:    "Pleasing geometry", level 3 file, puzzle 122.
```

### Example 13 · The rook takes on g7 `[C5 L177]`

```text
  Position:  White Kh1, Qh4, Rf6, Rg3, Nd6, pawns c5 e5 b4 g2. Black Kh8, Qf8,
             Rg8, Rc7, Be6, pawns a6 b7 f7 g7 h6. White to move.
             FEN 5qrk/1pr2pp1/p2NbR1p/2P1P3/1P5Q/6RP/6P1/7K
  Line:      1.Rxg7 Rxg7 2.Rxh6+ Rh7 3.Rxh7+ Kg8 4.Rh8+ Kg7 5.Qh7 mate.
  Idea:      The two rooks take the pawns in front of his king, and the queen
             mates when his own rook blocks the last square.
  Source:    "Climax of attack", level 7 file, puzzle 266.
```

### Example 14 · The queen takes on f3 `[C5 L177]`

```text
  Position:  White Bf7, Qc4, Nf3, Ra1, Bc1, Kf1, Rh1, pawns a2 b2 c2 d2 g2 h2.
             Black Ra8, Nb8, Bc8, Kd8, Re8, Bf6, Qh5, pawns a7 b7 c7 g7 h7 f4.
             Black to move.
             FEN rnbkr3/ppp2Bpp/5b2/7q/2Q2p2/5N2/PPPP2PP/R1B2K1R
  Line:      1...Qxf3+ 2.gxf3 Bh3+ 3.Kf2 Bh4+ 4.Kg1 Re1+ 5.Qf1 Rxf1 mate.
  Idea:      Black gives the queen and the two bishops and the rook close every
             square in turn, and the mate is the last move of the net.
  Source:    "Bishop pair", level 3 file, puzzle 107.
```

### Example 15 · The rook takes on g7 `[C5 L195]`

```text
  Position:  White Kh1, Qh4, Rf6, Rg3, Nd6, pawns c5 e5 b4 g2. Black Kh8, Qf8,
             Rg8, Rc7, Be6, pawns a6 b7 f7 g7 h6. White to move.
             FEN 5qrk/1pr2pp1/p2NbR1p/2P1P3/1P5Q/6RP/6P1/7K
  Line:      1.Rxg7 Rxg7 2.Rxh6+ Rh7 3.Rxh7+ Kg8 4.Rh8+ Kg7 5.Qh7 mate.
  Idea:      His own rook and pawns hold the king on the edge, and the rooks
             take the last squares before the queen mates.
  Source:    "Climax of attack", level 7 file, puzzle 266.
```

### Example 16 · The rook goes to e8 `[C5 L195]`

```text
  Position:  White Qf7, Bc4, Re1, Kg1, pawns b3 h3 a2 c2 d2 f2 g2. Black Kh8,
             Qd8, Ra8, Bd7, Bf6, pawns a7 b7 h7 d6 g6 f5. White to move.
             FEN r2q3k/pp1b1Q1p/3p1bp1/5p2/2B5/1P5P/P1PP1PP1/4R1K1
  Line:      1.Re8+ Bxe8 2.Qf8 mate. If 1...Qxe8 then 2.Qxf6 mate.
  Idea:      His bishop must take the rook and then blocks his own king, so the
             queen mates on the square behind the bishop.
  Source:    "Final twist", level 3 file, puzzle 129.
```

### Example 17 · The rook goes to h8 `[C5 L196]`

```text
  Position:  White Kb1, Qe1, Rg1, Rh1, Bd3, Nc1, pawns a2 c2 f2 b3 e4 g6.
             Black Kg8, Qa3, Rc7, Rd8, Bf8, Ne6, pawns c3 b5 a6 f7 g7.
             White to move.
             FEN 3r1bk1/2r2pp1/p3n1P1/1p6/4P3/qPpB4/P1P2P2/1KN1Q1RR
  Line:      1.Rh8+ Kxh8 2.Rh1+ Kg8 3.Rh8+ Kxh8 4.Qh1+ Kg8 5.Qh7 mate.
  Idea:      Both rooks go, and the queen mates on h7. His own bishop and
             pawns close the last squares, so the king cannot run.
  Source:    "Both kings in danger", level 1 file, puzzle 84.
```

### Example 18 · The queen takes on h7 `[C5 L196]`

```text
  Position:  White Kg1, Qh5, Rd3, Rg3, Nf5, pawns a2 c2 f2 g2 b3 e4. Black
             Kh8, Qe6, Rg6, Rg8, Bc7, pawns c5 e5 d6 f6 a7 h7. White to
             move.
             FEN 6rk/p1b4p/3pqpr1/2p1pN1Q/4P3/1P1R2R1/P1P2PP1/6K1
  Line:      1.Qxh7+ Kxh7 2.Rh3+ Rh6 3.Rxh6 mate.
  Idea:      The queen sacrifice pulls the king to h7. His rook must block
             the file, and the second rook mates on the square it leaves.
  Source:    "Too many pieces round the king?", level 5 file, puzzle 365.
```

### Example 19 · The rook goes to d7 `[C5 L201]`

```text
  Position:  White Kg1, Qe2, Rd1, Rd7, pawns f2 g2 h2 a4. Black Kh8, Qc3,
             Ra8, Rg8, pawns a6 e6 f6 b7 h7. White to move.
             FEN r5rk/1p1R3p/p3pp2/8/P7/2q5/4QPPP/3R2K1
  Line:      1.Rxh7+ Kxh7 2.Qh5+ Kg7 3.Rd7+ Kf8 4.Qf7 mate.
  Idea:      The checks drag the king across the board. The last rook
             guards the queen on f7, so the mate holds.
  Source:    "Ariel", level 3 file, puzzle 304.
```

### Example 20 · The rook mates on d8 `[C5 L201]`

```text
  Position:  White Kg1, Qd4, Rd1, Rf1, Nf7, pawns h2 a3 b4 g5. Black Ke8,
             Qc6, Rc8, Rg8, Ne7, pawns c4 a6 g6 b7 h7. White to move.
             FEN 2r1k1r1/1p2nN1p/p1q3p1/6P1/1PpQ4/P7/7P/3R1RK1
  Line:      1.Qd8+ Rxd8 2.Rxd8 mate.
  Idea:      The queen sacrifice removes the guard. The rook mates on d8,
             and the knight on f7 guards the square from behind.
  Source:    "Sokolov v Gluckman", level 5 file, puzzle 423.
```

### Example 21 · The bishop mates on d6 `[C5 L250]`

```text
  Position:  White Kg1, Qe6, Ra1, Bf4, pawns a2 b2 h2 f3 g4. Black Kf8,
             Qh3, Ra8, Rh8, Bf1, pawns d5 c6 f6 a7 g7 h7. White to move.
             FEN r4k1r/p5pp/2p1Qp2/3p4/5BP1/5P1q/PP5P/R4bK1 w
  Line:      1.Bd6 mate.
  Idea:      The bishop mates on d6. His own rook on a8, rook on h8 and
             pawns on c6, d5 and f6 take every square, and the queen on e6
             guards the bishop.
  Source:    Short v Ledger, 4NCL 2002, 1-0. Moves replayed.
```

### Example 22 · The queen mates on e5 `[C5 L250]`

```text
  Position:  White Kg4, Qe8, Rh5, Bf5, pawns a2 f4 f7. Black Kh8, Qc5,
             Rf8, pawns d5 a6 h6 b7 g7. White to move.
             FEN 4Qr1k/1p3Pp1/p6p/2qp1B1R/5PK1/8/P7/8
  Line:      1.Rxh6+ gxh6 2.Qe5 mate.
  Idea:      The rook sacrifice pulls the pawn to h6. The queen mates on
             e5, and his own rook, pawns and queen block every square.
  Source:    level 9 file. The king has one rank, and the pawns close it.
```

### Example 23 · the dark bishop goes `[C6 L52]`

```text
  Position:  Dubinin-Botvinnik, USSR Championship 1939, round 8, after 22.Bb1.
             White has the king on g1, the queen on d1, the rooks on c1 and
             e1, the bishops on b1 and e3, the knight on f3, and pawns on a2,
             b2, d4, f2, f5, g4 and h3. Black has the king on g8, the queen on
             c7, the rooks on d8 and e8, the bishop on e7, the knights on c6
             and e4, and pawns on a6, b5, c4, d5, f7, g7 and h6. Black to
             move.
  Line:      22...Bd6 23.Nh4 Bf4 24.Qf3 Bg5 25.Ng2 Bxe3 26.Qxe3.
  Idea:      The bishop goes to d6 and then g5, where it takes the g2 escape
             square. The trade leaves White with a bad bishop.
  Source:    "middlegame planning games.pgn", game 99, moves as in the file.
```

### Example 24 · the mate on d2 `[C6 L52]`

```text
  Position:  Dubinin-Botvinnik, after 27...Nxd4. White has the king on g1, the
             queen on f4, the rooks on c1 and e1, the bishop on b1, the knight
             on g2, and pawns on a2, b2, f2, f5, g4 and h3. Black has the king
             on g8, the queen on c7, the rooks on d8 and e7, the knights on d4
             and e4, and pawns on a6, b5, c4, d5, f7, g7 and h6. White to
             move.
  Line:      28.Qxc7 Nf3+ 29.Kf1 Ned2#.
  Idea:      The knight takes d4 and opens the d file. The check on f3 drives
             the king to f1, and the second knight mates on d2.
  Source:    "middlegame planning games.pgn", game 99, moves as in the file.
```

### Example 25 · Anastasia's mate `[C2 L15]`

```text
  Position:  1.Nf3 d6 2.d4 Nf6 3.Nbd2 g6 4.e4 Bg7 5.Bd3 O-O 6.O-O Nc6
             7.c3 e5 8.h3 Nh5 9.dxe5 Nf4! 10.Bb5 Nxe5 11.Nxe5 Qg5! (not
             11...dxe5, which is only equal) 12.Ng4 Qxb5 13.Nb3 Ne2+
             14.Kh1 Bxg4 15.hxg4 Rae8. White has no h-pawn and no g1
             square, and Black's rook is coming to e4.
  Line:      16.Be3? (16.a4 Qc4 was the best defence) Rxe4 17.Re1 (17.g3
             would have given the king g2) Qh5+! 18.gxh5 Rh4 mate (0-1).
  Idea:      The queen went to g5 to create the mate threat, and the mate
             itself came from the square the g-pawn had to vacate
             (L15 p.3, p.6).
  Source:    Jon Ludvig Hammer v Carlsen, World Championship Under 14
             2003, round 1.3 (0-1, Carlsen was Black)
```

### Example 26 · the last two squares `[C2 L15]`

```text
  Position:  1.g3 d5 2.Nf3 c6 3.Bg2 Nf6 4.O-O Bf5 5.c4 e6 6.d3 Bd6
             7.cxd5 exd5 8.Nc3 O-O 9.Nh4 Be6 10.e4 Na6 11.Qe2 Re8 12.h3
             Be5 13.f4 Bxc3 14.bxc3 dxe4 15.dxe4 Bd5 16.e5 Bxg2 17.Kxg2
             Qd5+ 18.Nf3 Rad8 19.c4 Qe4 20.Re1 Qxe2+ 21.Rxe2 Nd7 22.Be3
             f6. White has the bishop pair and a passed e-pawn; Black has
             to hold still.
  Line:      23.Bxa7 fxe5 24.Nxe5 Nxe5 25.fxe5 Kf7 26.Rb1 Rd7 27.Bf2
             Ke6 28.g4 Rf8 29.Be3 Rff7 30.a4 Rd3 31.a5 Rc3 (inaccuracy;
             31...g6 held) 32.Rd1 Rxc4 (going into a lost position)
             33.Bg5! (Rd6 mate threatened) Rd7 34.Rxd7 Kxd7 35.e6+ Ke8
             36.Rd2 Rc2 37.Rxc2 (1-0).
  Idea:      The bishop took f6 and e7, the pawn took over, and the rook
             delivered the threat on d8 - three pieces, one job
             (L15 p.11, p.12).
  Source:    Carlsen v Jan Smeets, Amber Tournament (Blindfold) 2010,
             round 4 (1-0)
```

### Example 27 · The queen on g7 `[C8 L40]`

```text
  Position:  White: Kh1, Qg3, Rd1, Rd3, Bb2, Bf3, Nd4, Nd5, pawns a3, b3, c2,
             g2, h2. Black: Kg8, Qb8, Rc5, Rd8, Bf4, Bc8, Nb6, pawns a6, b5,
             e6, f7, g7, h7. White to move.
  Line:      1.Qxg7+ Kxg7 2.Nxe6+ Kg6 3.Ne7+ Kh6 4.Bg7#. The queen is given on
             g7, and three checks follow.
  Idea:      The first move loses the queen and the attack does not stop. The
             king is pulled out, and the bishop mates on the square the queen
             opened. Every move is forced, so the line can be checked.
  Source:    Resource file, puzzle 1333, Bohatirchuk. FEN and line checked with
             python-chess; mate confirmed.
```

### Example 28 · The pawn on h7 `[C8 L40]`

```text
  Position:  White: Kg1, Qh6, Ra1, Rh4, Bg2, Bf6, pawns a3, e5, f2, g3, h5.
             Black: Kg8, Qf8, Ra7, Rc8, Ba6, Na5, pawns a4, c2, d4, e6, f7,
             g6, h7. White to move.
  Line:      1.Qxh7+ Kxh7 2.hxg6+ Kxg6 3.Be4#. The queen takes on h7 and is
             taken, the h-pawn checks, and the bishop mates on e4.
  Idea:      Three moves, and every one is a check. The queen is the price of
             the open h-file, and the king has no square left. Do not stop at
             the sacrifice.
  Source:    Resource file, puzzle 1065, Fischer-Lhamsuren. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 29 · The queen on h5 `[C8 L86]`

```text
  Position:  White: Kg1, Qe2, Re1, Rf1, Bb3, Bd6, pawns a2, c3, d4, e5, f5,
             g2, h2. Black: Kf7, Qc8, Rd8, Re8, Bd7, Nf6, Ng8, pawns a4, b5,
             c6, e6, g7, h6. White to move.
  Line:      1.Qh5+ Nxh5 2.fxe6+ Kg6 3.Bc2+ Kg5 4.Rf5+ Kg6 5.Rf6+ Kg5
             6.Rg6+ Kh4 7.Re4+ Nf4 8.Rxf4+ Kh5 9.g3 Nf6 10.Rh4#. The queen is
             given on h5, and the rook mates on h4.
  Idea:      Every check takes one square, and the last one comes from a pawn.
             The line is long, and each move is forced.
  Source:    Resource file, puzzle 396, Alekhine-Prat 1913. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 30 · The bishop on c5 `[C8 L86]`

```text
  Position:  White: Ke1, Qe6, Rd1, Rh1, Bd4, Nc3, Ng5, pawns a2, b2, c2, e4,
             g2, h2. Black: Kd8, Qc7, Ra8, Rf8, Bg7, Bc8, Nd7, Ne8, pawns a7,
             b7, c6, g6, h7. White to move.
  Line:      1.Bc5 Qa5 2.Qe7+ Kc7 3.Qd6+ Nxd6 4.Ne6+ Kb8 5.Bxd6+ Qc7
             6.Bxc7#. The bishop goes to c5, and the last capture mates on c7.
  Idea:      The first move takes the queen's squares, and the mate comes on
             c7 after two checks. A quiet first move with a forced finish.
  Source:    Resource file, puzzle 6695, Barczay-Spiridonov 1980; first used in
             L76. FEN and line checked with python-chess; mate confirmed.
```

- Example 1 - The Rook Goes To F1 `[C8 L230]` is the same position and line as U023 Example 31 ([U023](../part-03/U023-loose-pieces.md)).
- Example 2 - The Rook Takes On G7 `[C8 L230]` is the same position and line as U024 Example 30 ([U024](../part-03/U024-safety-check.md)).
### Example 31 · Two sacrifices for one square `[C8 L235]`

```text
  Position:  White: Kg1, Qf2, Rf1, Rg6, Bc1, Bc2, pawns b4, c3, d5, g2, h3.
             Black: Kg8, Qc7, Rb8, Rf8, Bd7, Nb7, Ng7, pawns b5, c4, e5, g4.
             White to move.
  Line:      1.Rxg7+ Kxg7 2.Bh6+ Kxh6 3.Qh4+ Kg7 4.Qh7#. The rook and the
             bishop are both given, and the queen mates on h7 with the bishop
             on c2 as its guard.
  Idea:      The king is pulled out and then pushed back, and every move is
             forced. The bishop on c2 protects the mating square, so the
             queen can stand next to the king. Look for the guard before you
             give the pieces.
  Source:    Resource file, puzzle 1422, Nunn-Short 1986; first used in L13. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 32 · The caged king `[C8 L235]`

```text
  Position:  White: Kg2, Qh4, Rh1, Rh8, pawns e3, f2, f4. Black: Kg6, Qc5,
             Re6, Rf7, pawns c6, e4, g7. White to move.
  Line:      1.Rh6+ gxh6 2.Qxh6+ Kf5 3.Qg5#. The rook is given for the
             g-pawn, and the queen mates next to the king.
  Idea:      The spice is the caged king. It has no square, so the last check
             needs no extra piece, and one rook is enough to buy the pawn that
             blocks it. Look at the king's squares before you count material.
  Source:    Resource file, puzzle 9005, Ahues-Weissgerber 1935; first used in L15. FEN and line
             checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C5 L20]` Lecture on Morphy's opera game (Paris, 1858), 12/9/2026. The game is not in the puzzle files; both examples are level 7 puzzles with the same support mate.
- `[C5 L31]` Lecture on Fischer, 1967, 12/9/2026. The position is not in the puzzle files; both examples are level 7 puzzles with a sacrifice and a mate.
- `[C5 L67]` Lecture on the mating net, 12/9/2026. The examples are level 5 puzzles; the lecture's games are not in the files.
- `[C5 L68]` Lecture on taking the king's squares, 12/9/2026. The examples are level 5 puzzles; the lecture's games are not in the files.
- `[C5 L175]` Lecture on the mating principles, 12/9/2026. The examples are level 7 and level 9 puzzles; the lecture's games are not in the files.
- `[C5 L176]` Lecture on the forced mate, 12/9/2026. The examples are level 5 and level 3 puzzles; the lecture's games are not in the files.
- `[C5 L177]` Lecture on weaving the mating net, 12/9/2026. The examples are level 7 and level 3 puzzles; the lecture's games are not in the files.
- `[C5 L195]` Lecture on a support mate reached by forcing moves, 12/9/2026. The examples are level 7 and level 3 puzzles; the lecture's game is not in the files.
- `[C5 L196]` Lecture on a king with few escape squares, 12/9/2026. Both examples are level 1 and level 5 puzzles; the lecture's game is not in the files.
- `[C5 L201]` Lecture on a forced mating combination in the Anson's pattern, 12/9/2026. The examples are level 3 and level 5 puzzles; the lecture's game is not in the files.
- `[C5 L250]` Lecture on a king with no escape squares, with Short against Ledger, 4NCL 2002, 12/9/2026. The second example is a level 9 puzzle.
- `[C6 L52]` Lecture 12 of the middle game planning course. The game is game 99 of "middlegame planning games.pgn", Dubinin-Botvinnik, USSR Championship 1939, round 8; the lecture says 1939 USSR Championship round eight. Both examples use it.
- `[C2 L15]` The games named in the examples below; move orders follow the published score.
- `[C8 L40]` Transcript: the lecture on persistence in the queen sacrifice line, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1333 and 1065). Each FEN and each line was run through python-chess.
- `[C8 L86]` Transcript: the lecture on the two checks on c2 and d2, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 comes from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzle 396). Example 2 repeats puzzle 6695, first used in L76.
- `[C8 L230]` Transcript: the lecture on the rook check on c3 and the knight check on h4, sent 10.12.2026. No board image came with this lecture, so Example 1 repeats puzzle 14155, first used in L82, and Example 2 repeats puzzle 10538, first used in L52.
- `[C8 L235]` Transcript: the lecture on the queen capture on h7, the knight capture on f7 and the knight mate on g6, sent 10.12.2026. The user gave puzzle id 651. That position was checked and does not fit the lecture, so the two examples below are checked examples of the same method.

