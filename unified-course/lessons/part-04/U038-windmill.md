# U038 · The windmill

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U030](U030-pin.md) The pin: absolute and relative, [U032](U032-pin-defence.md) Defending against pins: the pinned piece defends nothing, illusory and self-pins, [U037](U037-discovered-check.md) Discovered check and double check

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *escape square* → [U059](../part-05/U059-mating-net.md); *battery* → [U148](../part-08/U148-rook-files.md); *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *luft* → [U197](../part-10/U197-luft.md).

**Merges 3 source lessons:** C1 L91 *The Windmill: Discovered Check On Repeat*; C12 L31 *The Windmill: Check, Grab, Check Again*; C5 L130 *The Windmill*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The windmill

1. A windmill is a discovered check that keeps coming back, a series of checks in which each check wins material and the same position returns. It needs a battery aimed at his king, the piece behind being the mill (usually rook and bishop; also rook with knight or bishop with knight; a queen is rare in a windmill, because with a queen you would usually mate instead), and a front piece that can move with check every turn (L81). The classic shape: the rook checks on g7 guarded by a bishop on the long diagonal running through the corner (to h8), the king steps into the corner, and the rook swings along the seventh rank off the bishop's diagonal, every step opening the bishop's line for the next check (L76), so the front piece sweeps up everything it can reach, one piece per check, then returns to g7, until the seventh rank is empty. The king must have only two squares, bouncing between them, with a third square blocked by his own piece (e.g. his king on g8 with f8 blocked), or it walks out on the third check: that single available square is what turns the series into a seesaw. Every move is a check, so he never gets the free move that would save his material: the tempo is the whole mechanism (L22); take with check, not for free, since one capture with check is worth more than two without (version one is the capture, version two the capture with check, after which you still move again), and do not stop the checks to take a loose piece or the pinned piece, which can be left alone while the checks keep coming. Double check is the harder version where the front piece also gives check and nothing can block (L82). Method: pin the piece that guards the checking square (a pinned guard can be used), put the rook on g7 with check guarded by the bishop, count the king's squares, count the pieces on the seventh rank before starting, and when a discovered check is available count what the front piece can take on its way round before looking for mate (L81); start the sweep with the capture that removes his best defender, not the biggest one (L73); if the king has one flight square, cover it first and the sweep becomes mate in two (L83). Stop while it still pays: when the material is enough, the last move must be mate, taking the queen, or a retreat to a safe square, or the windmill turns into a lost piece (L83). The same geometry wins in the endgame, collecting rooks instead of kings (L76). The defence is prevention: never allow rook (or queen) and bishop aimed at your king with a loose piece near the line (L35); against a windmill the only resource is to give the king a square by a pawn move or a piece sacrifice that opens luft (L62). Limits: the windmill is rare and fragile, needing a perfect battery, a king with nowhere to go and loose material on the lines; in most positions the same discovered check is worth one piece, and hunting the sweep instead of taking it turns a win into a draw (L83). An unforced windmill is only a check: with a third king square, two squares instead of one, or a rook on g7 not really guarded, the mill stops on the second move and you have given a rook for a pawn; also check that no enemy piece can take the piece giving the discovered check. `[C1 L91, C12 L31, C5 L130]`

## Examples

### Example 1 · the sweep (schematic) `[C1 L91]`

```text
  Position:  White rook on e1, White bishop on b2 aiming at g7, Black's king
             on h8 and his queen and knight on the e-file and the second rank.
  Line:      Rxg7+ Kh8, then the rook steps off the diagonal with check again:
             it takes the queen, returns, takes the knight, and only then
             comes back to g7 with mate.
  Idea:      One battery, many captures, no free move for him (L81, L76).
  Source:    Chess Mastery Manual, windmill, schematic
```

### Example 2 · the sweep that stopped too late (schematic) `[C1 L91]`

```text
  Position:  the same battery, but after three captures the rook has no more
             targets and the king has a flight square on f8.
  Line:      The fourth check is not a check at all: the rook has to retreat,
             and Black's extra pieces now defend the mate square.
  Idea:      The last turn of the windmill must be mate or safety, never hope
             (L83).
  Source:    Chess Mastery Manual, failed windmill, schematic
```

### Example 3 · The bishop on b2 `[C12 L31]`

```text
  Position:  Schematic. White: king h1, rooks a1 and g1, bishop b2, pawns
             f2 and h2. Black: king g8, rook f8, rook b7, knight c7, rook
             d7, bishop e7, pawns f7, g7 and h7. White to move, nine points
             down.
  Line:      1. Rxg7+ and the king must go h8, because f8 is taken by its
             own rook. 2. Rxf7+ opens the bishop b2, and the king returns
             to g8. The rook swings back to g7 and takes e7, then d7, then
             c7, then b7, one piece for each check.
  Idea:      The whole seventh rank is the payment for one check.
  Source:    Schematic, built here. The engine gives 1. Rxg7+ as the best
             move, mate in four, and the material goes from nine down to
             nine up.
```

### Example 4 · The bishop on c3 `[C12 L31]`

```text
  Position:  Schematic. White: king h1, rooks a1 and g1, bishop c3, pawns
             f2 and h2. Black: king g8, rook f8, rook b7, knight c7, rook
             d7, bishop e7, pawns f7, g7 and h7. White to move.
  Line:      1. Rxg7+ Kh8 2. Rxf7+ Kg8 3. Rg7+ Kh8 4. Rxe7+ and the mill
             has taken a pawn and a bishop; it goes on with d7 and c7.
  Idea:      The same mill with the bishop one square further along the
             diagonal.
  Source:    Schematic, built here. The engine gives 1. Rxg7+ as the best
             move, mate in four.
```

### Example 5 · The bishop on d4 `[C12 L31]`

```text
  Position:  Schematic. White: king h1, rooks a1 and g1, bishop d4, pawns
             f2 and h2. Black: king g8, rook f8, rook b7, knight c7, rook
             d7, bishop e7, pawns f7, g7 and h7. White to move.
  Line:      1. Rxg7+ Kh8 2. Rxf7+ Kg8 3. Rg7+ Kh8 4. Rxe7+ Kg8 and the
             rook can go on to d7, winning the rook.
  Idea:      Any square of the long diagonal works as long as the rook
             covers it on g7.
  Source:    Schematic, built here. The engine gives 1. Rxg7+ as the best
             move, mate in four.
```

### Example 6 · The bishop on e5 `[C12 L31]`

```text
  Position:  Schematic. White: king h1, rooks a1 and g1, bishop e5, pawns
             f2 and h2. Black: king g8, rook f8, rook b7, knight c7, rook
             d7, bishop e7, pawns f7, g7 and h7. White to move.
  Line:      1. Rxg7+ Kh8 2. Rxf7+ Kg8 3. Rg7+ Kh8 4. Rxe7+ Kg8 5. Rg7+
             Kh8 6. Rxd7 and the mill wins a rook.
  Idea:      The bishop e5 is the shortest diagonal to h8, and the mill is
             just as strong.
  Source:    Schematic, built here. The engine gives 1. Rxg7+ as the best
             move, mate in four.
```

### Example 7 · A knight on f8 blocks the king `[C12 L31]`

```text
  Position:  Schematic. White: king h1, rooks a1 and g1, bishop b2, pawns
             f2 and h2. Black: king g8, knight f8, rook b7, knight c7, rook
             d7, bishop e7, pawns f7, g7 and h7. White to move.
  Line:      1. Rxg7+ Kh8 2. Rxf7+ Kg8 3. Rg7+ Kh8 4. Rxe7+ Kg8 5. Rg7+
             Kh8 6. Rxd7 Kg8 7. Rg7+ Kh8 8. Rxc7 and the mill wins two
             pieces.
  Idea:      The blocking piece on f8 does not have to be a rook; any of
             the king's own pieces will do.
  Source:    Schematic, built here. The engine gives 1. Rxg7+ as the best
             move, mate in four.
```

### Example 8 · The seventh rank is thin `[C12 L31]`

```text
  Position:  Schematic. White: king h1, rooks a1 and g1, bishop c3, pawns
             f2 and h2. Black: king g8, rook f8, rook b7, rook d7, bishop
             e7, pawns f7, g7 and h7. White to move.
  Line:      1. Rxg7+ Kh8 2. Rxf7+ Kg8 3. Rg7+ Kh8 4. Rxe7+ Kg8 5. Rg7+
             Kh8 6. Rxd7 and the mill has taken a pawn, a bishop and a
             rook, ending nine points up from six down.
  Idea:      Count the pieces first: three captures are enough to win the
             game.
  Source:    Schematic, built here. The engine gives 1. Rxg7+ as the best
             move, mate in four.
```

### Example 9 · The mill takes the queen `[C12 L31]`

```text
  Position:  Schematic. White: king h1, rooks a1 and g1, bishop e5, pawns
             f2 and h2. Black: king g8, rook f8, rook b7, rook c7, queen
             d7, pawns f7, g7 and h7. White to move, seven points down.
  Line:      1. Rxg7+ Kh8 2. Rxf7+ Kg8 3. Rg7+ Kh8 4. Rxd7+ and the queen
             is gone. The mill goes on with c7, then mates.
  Idea:      Put the dearest piece on the seventh rank and the mill will
             come for it.
  Source:    Schematic, built here. The engine gives 1. Rxg7+ as the best
             move; the material goes from seven down to nine up.
```

### Example 10 · The mill with a queen on the seventh rank `[C12 L31]`

```text
  Position:  Schematic. White: king h1, rooks a1 and g1, bishop b2, pawns
             f2 and h2. Black: king g8, rook f8, rook b7, knight c7, queen
             d7, bishop e7, pawns f7, g7 and h7. White to move, thirteen
             points down.
  Line:      1. Rxg7+ Kh8 2. Rxf7+ Kg8 3. Rg7+ Kh8 4. Rxe7+ Kg8 5. Rg7+
             Kh8 6. Rxd7 and the queen falls. The mill finishes on c7 and
             b7.
  Idea:      Even thirteen points down, the mill on the seventh rank turns
             the game around.
  Source:    Schematic, built here. The engine gives 1. Rxg7+ as the best
             move, mate in five, and the material goes from thirteen down
             to nine up.
```

### Example 11 · Torre against Lasker `[C5 L130]`

```text
  Position:  White Kg1, Re1, Rg3, Ne3, Bf6, pawns b4 d4 a2 f2 g2 h2. Black
             Kg8, Qh5, Ra8, Re8, Nf8, Bb7, pawns a7 f7 g7 d6 e6 h6. White to
             move.
             FEN r3rnk1/pb3pp1/3ppB1p/7q/1P1P4/4N1R1/P4PPP/4R1K1
  Line:      26.Rxg7+ Kh8 27.Rxf7+ Kg8 28.Rg7+ Kh8 29.Rxb7+ Kg8 30.Rg7+ Kh8
             31.Rg5+ Kh7 32.Rxh5 and the queen is won.
  Idea:      The rook checks on g7 and takes on f7, and the king must go back
             each time, so the rook takes piece after piece.
  Source:    Torre - Lasker, Moscow 1925. The moves were checked by replay.
```

### Example 12 · The bishop goes to f5 `[C5 L130]`

```text
  Position:  White Kb6, Be4, Rf4. Black Kd7, pawns e3 e2. White to move.
             FEN 8/3k4/1K6/8/4BR2/4p3/4p3/8
  Line:      1.Bf5+ Kd6 2.Rd4+ Ke7 3.Re4+ Kd8 4.Bd7 e1=Q 5.Bb5, and the checks
             continue, so White draws.
  Idea:      The bishop and the rook check from a distance and the king has one
             road each time, and the pawns cannot queen in peace.
  Source:    "Endgame study - R. Reti", level 9 file, puzzle 39.
```


## Where each part comes from

- `[C1 L91]` "Chess Mastery Manual: 400 to 3000 Elo" (other courses), the chapters on the windmill / discovered-check sweep. Sent 2026-12-07.
- `[C12 L31]` From the opening lessons of the section on the windmill. No boards came with them: the transcript walks through its training position and two old games. All eight examples here are schematic, built on that training position, and every line was checked with Stockfish 19.
- `[C5 L130]` Lecture on the windmill, or seesaw, 12/9/2026. The examples are level 3 and level 9 puzzles; the lecture's game is not in the files.

