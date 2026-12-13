# U061 · Smothered mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U040](../part-04/U040-deflection.md) Deflection: force the defender off its duty, [U041](../part-04/U041-decoy.md) Decoy and attraction: bring him to the square you chose, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](U059-mating-net.md) Building the mating net: take the escape squares, [U060](U060-mate-patterns.md) Mating patterns: why named mates save time

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *battery* → [U148](../part-08/U148-rook-files.md); *hole* → [U155](../part-08/U155-weakness-create.md).

**Merges 5 source lessons:** C1 L110 *The Smothered Mate: The Knight Alone*; C5 L188 *The Smothered Mate*; C5 L191 *Spot The Smothered Mate*; C5 L192 *The Smothered Mate In Practice*; C5 L239 *The Suffocation Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Smothered mate

1. The name is the definition: his king is completely surrounded by his own pieces, which should defend him, and has no square, and your knight mates, which no blocked piece can touch [L8, L16]. Only the knight can do it, attacking through his own wall and the crowd; the mate square is always a knight's jump from the corner where the king suffocates [L8, L31], so the pattern needs a corner. It is a default weakness: a king without air is always in danger of it, and it happens in strong games too: it is rare, but grandmasters miss it on the board. `[C1 L110, C5 L188, C5 L191, C5 L192]`
2. The pieces next to him must be unable to take: his rook, knight and pawns are fine; his bishop or queen only if pinned by one of your pieces. That is the single most important check in the pattern [L75, L30]; ask which piece cannot move, since the king is mated when his own pieces hold every square, and count the squares once more: if his king can take the knight, it is not mate. `[C1 L110, C5 L191]`
3. In most positions he is almost smothered, one or two squares short, and the queen sacrifice closes the gap by putting one of his pieces on the missing square [L41, L87]: the queen is the decoy, her check dragging one piece onto the king's square; one piece must move, one move must be a sacrifice, and the piece you give is the one that closes the last square. The double check starts it: a knight check with the queen also checking pushes the king into the corner without a choice. The sacrifice is on the square next to the corner: Qg8+ forces Rxg8 (or Nxg8), his own piece plugs the hole, and Nf7 is mate; mirror it for the other corner, Qb8+ then Nc7 [L22, L38]. `[C1 L110, C5 L188, C5 L191]`
4. Sometimes the first job is to remove a defender of the knight's square (a bishop on g6, a queen on b6), and the queen does that with a capture that is also a sacrifice [L73, L19]. In the double-capture version the queen sacrifice leaves him a choice of which piece takes, and both choices smother him [L83, L37]. `[C1 L110]`
5. The battery version: bishop and queen on one line threaten mate on a square next to his king; his answer is often the wrong one, taking a piece and leaving the mate ready; a piece takes the bishop and opens the way, giving you the square you need; the queen goes last, giving herself up so his own piece blocks the king. The mate is forced, every move of his having one answer only; but one square is enough, the king needs air on only one square to survive. Look for it after his last move: a loose move next to his king is the signal. `[C5 L192, C5 L191]`

## Procedure

6. When his king is in the corner with two of his own pieces around it (no free square), count the knight's mating square first: f7 for the h8 corner, c7 for the a8 corner [L35, L43]; find the battery that hits a square near his king. `[C1 L110, C5 L188, C5 L191, C5 L192]`
7. Give the (double) knight check that pushes him into the corner. `[C5 L188, C5 L191]`
8. Find the one square missing from the wall and put his piece on it with a queen sacrifice where he must take, forcing him to block with his own piece [L87, L41]; check the pins first: a defender that cannot move is not a defender, often the whole difference [L75, L30]. `[C1 L110, C5 L188, C5 L191, C5 L192]`
9. Mate with the knight: give it the last word. `[C5 L188]`

## Tips and when to use it

10. Look for a king with no air and at his king's own pieces; look at the line of the battery; use the queen as the decoy and find the queen check that forces a block; check the knight cannot be taken; count his replies before the sacrifice. Practise the mirror images: every pattern here has a queenside twin, and club players miss the queenside one far more often [L29, L43]. `[C5 L188, C5 L192, C5 L191, C1 L110]`
11. When his king is in a corner with no air and his pieces crowd it (his rook must guard his own king, his pawns have not moved); when you have a queen and a knight near his king, your knight near f7 or f2; when a queen sacrifice forces one block; when a battery points at his king; when he must answer a mate threat. `[C5 L188, C5 L191, C5 L192]`

## Limits

12. One unpinned bishop or queen next to the king and the knight is simply taken: the whole pattern is a pin check [L17, L34]. If his king has one free square, or can take the knight, the queen sacrifice gives a queen for nothing and loses the game: count both before the sacrifice [L19]. `[C1 L110, C5 L188, C5 L191, C5 L192]`

## The knight-and-bishop mate (course 5, lecture 239)

13. Not the smothered mate, where the knight does all the work: here the bishop takes the squares and cuts the king's flight, and the knight gives the mating check. A deflection comes first: the queen sacrifice pulls his knight away from f6; the queen is lost, the mate is found, the last check is the point. Few escapes is the signal, a king with few squares a red flag; learn the term, common in chess writing. Procedure: note the king's few squares, find the knight's checking (mating) square, deflect its guard with a sacrifice, counting the squares your bishop covers. Use it when his king is on the edge, your bishop controls the diagonals, his knight guards the mating square, and you can deflect with check. Limit: it fails when the knight's square is guarded; check the defenders before the sacrifice. `[C5 L239]`

## Examples

### Example 1 · the classic queen sacrifice (schematic) `[C1 L110]`

```text
  Position:  black king h8, his rook f8 and pawns g7 and h7 around him; White
             queen able to reach g8, White knight able to reach f7.
  Line:      Qg8+ forces Rxg8; the rook now blocks g8, and Nf7 is mate - his
             own pieces fill every escape square.
  Idea:      The queen buys one square of wall, the knight does the rest
             (L8, L41).
  Source:    mating patterns, smothered-mate exercises, schematic
```

### Example 2 · remove the last defender (schematic) `[C1 L110]`

```text
  Position:  black king h8 almost suffocated; his bishop on g6 is the only
             piece that could take a knight on f7; White queen able to take
             h7.
  Line:      Qxh7+ forces Bxh7, the bishop leaves g6, and Nf7 is mate.
  Idea:      The sacrifice is a removal of the only legal capturer
             (L73, L75).
  Source:    mating patterns, smothered-mate exercises, schematic
```

### Example 3 · The queen goes to d5 `[C5 L188]`

```text
  Position:  White Qf3, Ra1, Rf1, Bc1, Ng5, Nc3, Kg1, pawns a2 b2 f2 g2 h2.
             Black Qh4, Rc8, Rd8, Bd6, Nc6, Ng6, Kg8, pawns a7 b7 c7 g7 h7.
             White to move.
             FEN 2rr2k1/ppp3pp/2nb2n1/6N1/7q/2N2Q2/PP3PPP/R1B2RK1
  Line:      1.Qd5+ Kh8 2.Nf7+ Kg8 3.Nh6+ Kh8 4.Qg8+ Rxg8 5.Nf7 mate.
  Idea:      The queen gives herself up on g8 so that his own rook blocks the
             king, and the knight then mates on f7.
  Source:    "King in a corner", level 7 file, puzzle 48.
```

### Example 4 · The queen takes on h7 `[C5 L188]`

```text
  Position:  White Qh6, Rg3, Bd3, Nf3, Rg1, Kh1, pawns g7 f5 f2 h2 a2. Black
             Kg8, Qd6, Rd8, Rf7, Bb6, Na5, pawns a7 h7 c5 e5 b4. White to move.
             FEN 3r2k1/p4rPp/1b1q3Q/n1p1pP2/1p6/3B1NR1/P4P1P/6RK
  Line:      1.Qxh7+ Kxh7 2.f6+ Kg8 3.Bh7+ Kxh7 4.Rh3+ Kg8 5.Rh8 mate.
  Idea:      The queen sacrifice pulls the king into a corner and the checks
             keep him there, and the rook mates on h8 because his own pieces
             block the road.
  Source:    "Must be a quick finish here??", level 7 file, puzzle 41.
```

### Example 5 · The knight goes to d6 `[C5 L191]`

```text
  Position:  The Line gives the whole game from the starting position (FEN
             rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1). The
             final position, after 14.Nf7 mate: White Ke1, Qh5, Ra1, Bc1, Bf1,
             Nc3, Nf7, pawns a2 b2 c2 d4 e4 h2. Black Ke8, Qh1, Ra8, Rh8, Bc8,
             Be7, Nc6, Nf6, pawns a7 b7 c7 d7 h7. White to move. FEN
             r1b1k2r/ppppbN1p/2n2n2/7Q/3PP3/2N5/PPP4P/R1B1KB1q
  Line:      1.e4 e5 2.f4 exf4 3.Nf3 g5 4.d4 g4 5.Ne5 Qh4+ 6.g3 fxg3 7.Qxg4 g2+
             8.Qxh4 gxh1=Q 9.Nc3 Be7 10.Qh5 Nc6 11.Nxf7 Nf6 12.Nd6+ Kd8 13.Qe8+
             Rxe8 14.Nf7 mate.
  Idea:      The knight check pushes the king onto d8, and his own rook must
             take the queen on e8, so the knight then mates on f7.
  Source:    Bird v NN, England 1869, King's Gambit Accepted; the score is in
             Bill Wall's King's Gambit miniature collection.
```

- Example 2 - The Rook Goes To E8 `[C5 L191]` is the same position and line as U059 Example 16 ([U059](U059-mating-net.md)).
### Example 6 · The bishop takes on e6 `[C5 L192]`

```text
  Position:  White Kh1, Qf7, Ra1, Bb3, Bd8, Ng5, pawns a4 b2 g2 h2.
             Black Kh8, Qb4, Ra8, Bd7, Bg7, Nb6, pawns a5 b7 e6 g6 h7.
             White to move.
             FEN r2B3k/1p1b1Qbp/1n2p1p1/p5N1/Pq6/1B6/1P4PP/R6K
  Line:      25.Bxe6 Rxd8 26.Qg8+ Rxg8 27.Nf7 mate, and Black resigned.
  Idea:      The bishop gives itself up on e6, the queen goes to g8 for the
             rook, and his own rook and bishop then smother the king.
  Source:    Grischuk v Ponomariov, Torshavn International round 5, 10 October
             2000, Alekhine Defence; the score is in the classicchess archive.
```

- Example 2 - The Rook Takes On G7 `[C5 L192]` is the same position and line as U059 Example 15 ([U059](U059-mating-net.md)).
- Example 1 - The Knight Mates On C7 `[C5 L239]` is the same position and line as U023 Example 15 ([U023](../part-03/U023-loose-pieces.md)).
- Example 2 - The Rook Mates On H4 `[C5 L239]` is the same position and line as U053 Example 24 ([U053](../part-04/U053-underpromotion.md)).

## Where each part comes from

- `[C1 L110]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the mating-patterns section, the smothered mate and its exercises. Sent 2026-12-07.
- `[C5 L188]` Lecture on the smothered mate, 12/9/2026. The examples are level 7 puzzles; the lecture's games are not in the files.
- `[C5 L191]` Lecture on spotting the smothered mate, 12/9/2026. EXAMPLE 1 is the Bird game from 1869; EXAMPLE 2 is a level 3 puzzle.
- `[C5 L192]` Lecture on a smothered mate in a grandmaster game, 12/9/2026. EXAMPLE 1 is the Grischuk game from 2000; EXAMPLE 2 is a level 7 puzzle.
- `[C5 L239]` Lecture on the suffocation mate, 12/9/2026. The examples are level 5 and level 9 puzzles; the lecture's game is not in the files.

