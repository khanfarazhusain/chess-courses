# U049 · Undermining

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U030](U030-pin.md) The pin: absolute and relative

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *weakness of the last move* → [U125](../part-07/U125-last-move.md); *common square* → [U126](../part-07/U126-common-squares.md); *bishop pair* → [U144](../part-08/U144-bishop-pair.md); *pawn chain* → [U171](../part-09/U171-pawn-chains.md); *key square* → [U209](../part-12/U209-key-squares.md).

**Merges 5 source lessons:** C5 L119 *Undermining*; C6 L69 *Undermine The Pawn Chain Before You Attack It*; C8 L120 *Undermine The Defender*; C8 L146 *Undermine The Square With A Sacrifice*; C8 L243 *The Queen That Undercut The Pawn*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Undermining: take the support from below

1. Undermining takes the support away from below, so the piece on top has nothing: the same idea as removing the guard, pictured as pulling the weed out by the root. A pawn chain falls from its base (when a chain holds the centre, hit its base) and a chain of pieces falls the same way (take the piece holding the others; when two pieces support each other, take the one in front; when a knight guards the target, take the knight): find the piece or pawn holding the others, find the move that takes it away, check that no second guard remains, and the target is then one move away and the capture works. The move is often quiet, neither checking nor capturing, so count his replies. Limit: undermining needs a real support to remove; if he guards the target twice, the move gains nothing. `[C5 L119]`

## Undermining a pawn chain in a game: e4 and the f-pawn (course 6, lecture 69)

2. 4.d4 provokes 4...e4, inviting the pawn you want to attack, since a pawn on e4 is easier to undermine than one on e5 (provoke the pawn forward so it leaves its chain, when his chain points at your centre). 6.e3 fixes the e4 pawn and prepares f3: fix the head of the chain with a pawn that also prepares a break, then undermine with the f-pawn (f3 undermines it, f4 gives a half-open f-file; 6.e3 and 10.f3 are the plan). 8...Bxc3 gave White the bishop pair, the dark bishop with no counterpart; 10...exf3 was the inaccuracy, 10...Bf5 overprotecting e4 being safer; 11.Bxf3 Rxe3 is the pawn sacrifice, the price of entry for the bishop to reach g5 (accept the pawn loss if it opens the diagonal for your bishop); 13.Bg5 and 16.Bxf6 damaged the structure, 20.Rxf6 put the rook on the open f-file (attack the squares the pawns left behind), and 33.Rxd7+ Kxd7 34.Nc5+ won the queen and the game. Limit: the sacrifice is sound only if the open diagonal gives real targets; if his king is safe and his pieces cover your bishop's squares, the lost pawn is just a lost pawn. `[C6 L69]`

## Captures that undermine a square (course 8, lectures 120, 146, 243)

3. A capture that removes a defender can make another check work, the weak square being the goal. Example 1: of two checks, the queen capture on f6 had no follow-up and was dropped; the rook capture on e7 took the defender of f6 (a defender in front of the king is a target; take it with check), making f6 weak, so the queen capture on f6 became a crushing check; the shared square e7 appeared, and the knight check mated after Kg8 while the queen check mated after Ke8 (two replies can need two mates; when both lose, play it). Example 2: the queen checks and bishop check were dropped as unusable; the rook capture on f2 took a defender and weakened g3, a square already under pressure (the weakness works when you already attack the square): the king had to go back, and the queen capture on h3 was then a check that won at once, while the queen check on g3 also mated after the king went back (two mates: take the faster); look for the square you already attack, take its defender, with check or by sacrifice if a check is refused, and check the king's other move too. Example 3: the knight check on f6 was dropped because the bishop took the knight and freed the rook; the queen capture on f7 took a pawn and weakened e6, the e6 pawn losing a defender: if the king stayed on h8, the queen check on g7 mated; if the king took on f7, the e6 pawn was loose and the bishop capture on e6 mated, e6 undefended. The transcript calls it very straightforward: a capture weakening one square, then mate there, the weakness-of-the-last-move idea applied to a pawn structure rather than a piece (a capture weakening the structure is a real gain; one pawn can be the only guard of the mating square, so take it or pull it away; if the king takes your piece, the square behind may be weak; a short forcing line is a sign the idea is right; when the king has two answers, prepare both and check the guard first). Method: list the checks and captures, drop those that gain nothing or free a defender, find the piece or pawn defending the key square, take it with check, play the forced reply, and mate on the square it defended. Limits: taking the defender can open a file for his rooks, the weak square can be covered again (then the capture is only a trade), the undermining sacrifice can be refused or the defender replaced (then it loses a piece); the first two lines shown mate at once; and in the third lecture the bank position for puzzle id 701, checked with python-chess, has no white queen, so the transcript's queen capture on f7 is not legal there; the lecture's position is not that puzzle, and no example comes from it. `[C8 L120, C8 L146, C8 L243]`

## Examples

### Example 1 · The queen takes on h7 `[C5 L119]`

```text
  Position:  White Nf5, Qh5, Rd3, Rg3, Kg1, pawns e4 b3 a2 c2 f2 g2. Black Rg8,
             Kh8, Bc7, Qe6, Rg6, pawns a7 h7 d6 f6 c5 e5. White to move.
             FEN 6rk/p1b4p/3pqpr1/2p1pN1Q/4P3/1P1R2R1/P1P2PP1/6K1
  Line:      1.Qxh7+ Kxh7 2.Rh3+ Rh6 3.Rxh6 mate.
  Idea:      The queen sacrifice takes the h7 pawn, and the rook check on h3
             then mates with the support of the h-pawn's square.
  Source:    "Too many pieces round the king?", level 1 file, puzzle 365.
```

### Example 2 · The rook takes on c7 `[C5 L119]`

```text
  Position:  White Rd7, Nd4, Kh2, pawns b3 a2. Black Rc7, Be7, Kf7, pawns a7 h7
             g6. White to move.
             FEN 8/p1rRbk1p/6p1/8/3N4/1P6/P6K/8
  Line:      1.Rxc7 wins at once, because the bishop on e7 is pinned to the king
             and cannot take back.
  Idea:      The rook takes the c7 rook, and the bishop that guards it cannot
             move; the pin is the undermining here.
  Source:    "Even GMs blunder (Rd5??)", level 1 file, puzzle 183.
```

### Example 3 · the chain is undermined `[C6 L69]`

```text
  Position:  Botvinnik-Ragozin, match 1940, round 5, after 10.f3. White has
             the king on g1, the queen on d1, the rooks on a1 and f1, the
             bishops on c1 and e2, the knight on d2, and pawns on a2, c3, c4,
             d4, e3, f3, g2 and h2. Black has the king on g8, the queen on d8,
             the rooks on a8 and e8, the bishop on c8, the knights on c6 and
             f6, and pawns on a7, b7, c7, d6, e4, f7, g7 and h7. Black to
             move.
  Line:      10...exf3 11.Bxf3 Rxe3 12.Nb3 Re8 13.Bg5 Ne7 14.Qd2.
  Idea:      e3 fixed the e4 pawn, and f3 attacks it. The lecture says
             10...exf3 was the inaccuracy, and that 10...Bf5 held the centre.
  Source:    "middlegame planning games.pgn", game 106, moves as in the file.
```

### Example 4 · the price of entry `[C6 L69]`

```text
  Position:  Botvinnik-Ragozin, after 11...Rxe3. White has the king on g1, the
             queen on d1, the rooks on a1 and f1, the bishops on c1 and f3,
             the knight on d2, and pawns on a2, c3, c4, d4, g2 and h2. Black
             has the king on g8, the queen on d8, the rooks on a8 and e3, the
             bishop on c8, the knights on c6 and f6, and pawns on a7, b7, c7,
             d6, f7, g7 and h7. White to move.
  Line:      12.Nb3 Re8 13.Bg5 Ne7 14.Qd2 c6 15.Rae1 Bf5 16.Bxf6.
  Idea:      Black takes the e3 pawn, and White gets the bishop to g5. The
             lecture says the pawn is the price of entry for the bishop.
  Source:    "middlegame planning games.pgn", game 106, moves as in the file.
```

### Example 5 · The rook on g3 `[C8 L120]`

```text
  Position:  White: Ke2, Qe7, Rf2, Rf3, pawns a4, c5, d4, e5, g2. Black: Kg7,
             Qc1, Rf7, Rh7, pawns a7, b7, d5, e6, f4. White to move.
  Line:      1.Rg3+ fxg3 2.Qxf7+ Kh6 3.Rf6+ Kg5 4.Rg6+ Kh5 5.Qxh7+ Qh6
             6.Qxh6#. The rook offers itself on g3, and the queen mates on h6.
  Idea:      The rook takes the pawn that defended the king, and the checks keep
             the king on the edge. The mate comes on h6.
  Source:    Resource file, puzzle 632, Marotzke-Ruston 2001; first used in L74.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 6 · The rook on g2 `[C8 L120]`

```text
  Position:  White: Kg1, Qd6, Rd1, Bg3, Nf1, pawns b5, c4, f3, g2, h2. Black:
             Kg8, Qh5, Ra2, Bb7, Ne6, pawns b6, f7, g7, h7. Black to move.
  Line:      1...Rxg2+ 2.Kxg2 Qxf3+ 3.Kh3 Qh5+ 4.Bh4 Ng5+ 5.Kg3 Qf3#. The
             rook takes on g2 and is taken, and the queen mates on f3.
  Idea:      The rook takes the pawn in front of the king and undermines the
             square, and the queen mates on f3. The defender is removed.
  Source:    Resource file, puzzle 617, Dearing-Kunte 1999; first used in L72.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 7 · The rook on g3 `[C8 L146]`

```text
  Position:  White: Ke2, Qe7, Rf2, Rf3, pawns a4, c5, d4, e5, g2. Black: Kg7,
             Qc1, Rf7, Rh7, pawns a7, b7, d5, e6, f4. White to move.
  Line:      1.Rg3+ fxg3 2.Qxf7+ Kh6 3.Rf6+ Kg5 4.Rg6+ Kh5 5.Qxh7+ Qh6
             6.Qxh6#. The rook offers itself on g3, and the queen mates on h6.
  Idea:      The sacrifice takes the pawn that defends the king, and the checks
             keep the king on the edge. The weakness is used at once.
  Source:    Resource file, puzzle 632, Marotzke-Ruston 2001; first used in L74.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 8 · The queen on e7 `[C8 L146]`

```text
  Position:  White: Kg1, Qe3, Bf4, Nf5, pawns c5, d4, f2, g2, h2. Black: Kf7,
             Qc6, Rh8, Be1, Ba6, pawns b5, d5, f6, g7, h7. White to move.
  Line:      1.Qe7+ Kg6 2.g4 Bxf2+ 3.Kxf2 Rg8 4.Nh4#. The queen checks on e7,
             the pawn takes a square, and the knight mates on h4.
  Idea:      The pawn move takes the last square from the king, and the knight
             mates. The square was already under attack.
  Source:    Resource file, puzzle 1349, Gormally-Gourlay 2005; first used in
             L54. FEN and line checked with python-chess; mate confirmed.
```

### Example 9 · The rook on f7 `[C8 L243]`

```text
  Position:  White: Kh1, Qe5, Rf1, Rg4, pawns d4, g2. Black: Kh7, Qe7, Ra5,
             Bd5, pawns a7, b6, e6, g6. White to move.
  Line:      1.Rf7+ Qxf7 2.Rh4+ Kg8 3.Qh8#. The rook checks on f7, the queen
             takes it, and the second rook checks on h4.
  Idea:      The check cuts the queen's line to h8, and the mate comes on the
             square she leaves. The block is the point.
  Source:    Resource file, puzzle 9006, Akobian-Lugo 2005; first used in L51. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On F7 `[C8 L243]` is the same position and line as U023 Example 29 ([U023](../part-03/U023-loose-pieces.md)).

## Where each part comes from

- `[C5 L119]` Lecture on undermining, 12/9/2026. The examples are level 1 puzzles; the lecture's game is not in the files.
- `[C6 L69]` Lecture 29 of the middle game planning course. The game is game 106 of "middlegame planning games.pgn", Botvinnik-Ragozin, Botvinnik-Ragozin match 1940, round 5; the lecture says 1940 match round five and calls the opponent Vladislav Ragozin, where the file has Viacheslav Ragozin. Both examples use it.
- `[C8 L120]` Transcript: the lecture on the checks on f6 and the capture on e7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 632, first used in L74. Example 2 repeats puzzle 617, first used in L72.
- `[C8 L146]` Transcript: the lecture on the checks on h3, g3 and f2, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 632, first used in L74. Example 2 repeats puzzle 1349, first used in L54.
- `[C8 L243]` Transcript: the lecture on the knight check on f6, the queen capture on f7 that weakens e6 and the bishop mate on e6, sent 10.12.2026. The user gave puzzle id 701. That position was checked and does not fit the lecture, so the two examples below are checked examples of the same method.

