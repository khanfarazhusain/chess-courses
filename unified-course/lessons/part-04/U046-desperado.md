# U046 · The desperado

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](U026-what-tactic.md) What a tactic is, and why tactics decide games, [U045](U045-intermediate.md) The intermediate move (zwischenzug)

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *open file* → [U148](../part-08/U148-rook-files.md); *prophylaxis* → [U154](../part-08/U154-prophylaxis.md).

**Merges 2 source lessons:** C12 L40 *Desperado: Take Before Your Piece Goes*; C5 L76 *The Desperado*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The desperado: a lost piece takes something with it

1. A desperado is a piece that is lost anyway (already attacked and unsavable), so before it goes it takes as much as it can: you do not choose the loss, you choose the price. It is the same idea as the in-between move, except that the piece is doomed and the capture comes first. Ask whether the piece can be saved; if not, list the captures, checks and threats it can still make and choose the one costing him most, ideally a capture with check, which buys the tempo for the recapture (a check on the first rank is the commonest form, so give your king air first so the check cannot mate you; when his king sits behind its pawns on the first rank, look for it). The attacked piece is often the one that takes: if his rook attacks your rook, yours takes first (two rooks facing each other on an open file); with minor pieces, the bishop or knight takes a defender before it is caught, especially the piece holding his position together. The price must be right, costing him a pawn, a tempo or the safety of his king (a rook for a rook is fine, a rook for a pawn is not); a doomed piece near his king is given with a check, and a takeable pawn is taken with the doomed piece. The desperado can also win a tempo, forcing him to answer a new threat before taking, and often opens a file as the piece moves away, the best version. Do not run with a piece that will be lost anyway. Take, let the recapture happen, compare the material before and after, and only then look at the rest of the position; check his reply before you give the piece. The other side is prophylaxis: do not leave pieces where a desperado helps him, and do not attack a piece if its capture helps him; a fragmented pawn structure gives him more desperado chances, loose pawns being targets for a piece that is going anyway (when his pawns are split, look for one). Limits: it pays only when the capture is worth more than the piece; if the piece can be saved, saving it is usually better; if the recapture wins your queen back the idea fails, so count captures on both sides; and a desperado that takes nothing real is only a blunder. `[C12 L40, C5 L76]`

## Examples

### Example 1 · The knight takes the defender `[C12 L40]`

```text
  Position:  White: king g1, rook f1, bishop b5, knight e5, pawns a2, b3,
             c2, f2, g2 and h3. Black: king g8, rook f8, bishop c8,
             knight c6, pawns a7, b7, e6, f6, g7 and h6. White to move.
  Line:      1. Nxc6! bxc6 2. Bxc6 and White is a clean pawn up, because
             the knight had no retreat anyway.
  Idea:      Take the piece that holds the pawn structure together.
  Source:    Board supplied with the request, checked with the engine:
             1. Nxc6 is its first choice, about +2.0, and the material
             climbs from level to +3.
```

### Example 2 · The bishop trades into the defender `[C12 L40]`

```text
  Position:  White: king g1, rook f1, bishop c4, knights c3 and f3, pawns
             a3, b2, c2, e4, f2, g2 and h3. Black: king g8, rook f8,
             bishop b4 and c8, knight f6, pawns a7, b7, c7, d6, f7, g7
             and h6. Black to move.
  Line:      1... Bxc3! 2. bxc3 Nxe4 and Black wins the pawn on e4, the
             defender of White's centre.
  Idea:      The attacked bishop ends its life by removing a defender.
  Source:    Board supplied with the request, checked with the engine:
             1... Bxc3 is its first choice, about +3.2, and about +3.5
             after 2... Nxe4.
```

### Example 3 · Rook takes rook with check `[C12 L40]`

```text
  Position:  White: king g1, rook e1, bishop c2, knight... none, pawns a2,
             b3, f3, g2 and h3. Black: king g8, rook e4, knight c3, pawns
             a7, b7, g7 and h6. Black to move.
  Line:      1... Rxe1+! The rook e4 is attacked by nothing that can take
             it first, so it takes the white rook with check and Black
             wins a whole rook.
  Idea:      The check pays for the trade.
  Source:    Board supplied with the request, checked with the engine:
             1... Rxe1+ is its first choice, about +8.0.
```

### Example 4 · The same on the d-file `[C12 L40]`

```text
  Position:  White: king g1, rook d1, bishop c2, pawns a2, b3, f3, g2 and
             h3. Black: king g8, rook d4, knight c3, pawns a7, b7, g7 and
             h6. Black to move.
  Line:      1... Rxd1+ 2. Kf2 Rd2+ and Black wins the rook.
  Idea:      Any file gives the same result, as long as the check comes
             first.
  Source:    Built here from the board above, checked with the engine:
             1... Rxd1+ is about +6.7.
```

### Example 5 · The rook on the third rank `[C12 L40]`

```text
  Position:  White: king g1, rook e1, bishop c2, pawns a2, b3, f3, g2 and
             h3. Black: king g8, rook e3, pawns a7, b7, g7 and h6. Black
             to move.
  Line:      1... Rxe1+ and Black is about six points up.
  Idea:      A rook close to the enemy king does the same job.
  Source:    Built here from the board above, checked with the engine:
             1... Rxe1+ is its first choice, about +6.2.
```

### Example 6 · The c-file `[C12 L40]`

```text
  Position:  White: king g1, rook c1, pawns a2, b3, f3, g2 and h3. Black:
             king g8, rook c4, pawns a7, b7, g7 and h6. Black to move.
  Line:      1... Rxc1+ 2. Kf2 Rc2+ and the rook is won.
  Idea:      The check leaves White no time to defend.
  Source:    Built here from the board above, checked with the engine:
             1... Rxc1+ is its first choice, about +8.0.
```

### Example 7 · The d-file without the bishop `[C12 L40]`

```text
  Position:  White: king g1, rook d1, pawns a2, b3, f3, g2 and h3. Black:
             king g8, rook d4, pawns a7, b7, g7 and h6. Black to move.
  Line:      1... Rxd1+ 2. Kf2 Rd2+ and Black stays about eight points up.
  Idea:      Fewer pieces on the board do not change the pattern.
  Source:    Built here from the board above, checked with the engine:
             1... Rxd1+ is its first choice, about +8.4.
```

### Example 8 · The b-file `[C12 L40]`

```text
  Position:  White: king g1, rook b1, pawns a2, f3, g2 and h3. Black:
             king g8, rook b4, pawns a7, b7, g7 and h6. Black to move.
  Line:      1... Rxb1+ 2. Kf2 Rb2+ and the rook is won.
  Idea:      The last of the four files; the recipe does not change.
  Source:    Built here from the board above, checked with the engine:
             1... Rxb1+ is its first choice, about +8.3.
```

### Example 9 · The pawn goes to f5 `[C5 L76]`

```text
  Position:  White Rf8, Rh8, Nd4, Nd3, Kd1, pawns g5 f4 h4 b3 e3. Black Ra7,
             Ne7, Kg7, Bd6, Ra2, pawns f7 b6 g6 d5 h5. White to move.
             FEN 5R1R/r3npk1/1p1b2p1/3p2Pp/3N1P1P/1P1NP3/r7/3K4
  Line:      1.f5 gxf5 2.Nxf5+ Nxf5 3.Rfg8 mate. If 1...Be5 then 2.Ne6+ fxe6
             3.f6+ Bxf6 4.gxf6 mate.
  Idea:      The pawn move opens the fourth rank for the knight, and the knight
             and rooks take every square round the king.
  Source:    "Dominating rooks", level 7 file, puzzle 284.
```

### Example 10 · The rook goes to f2 `[C5 L76]`

```text
  Position:  White Qd7, Bh2, Rg1, Kh1, pawns c5 d4 a2 b2. Black Be7, Kg7, Rf4,
             Qh4, pawns b7 a6 c6 g6 h6. Black to move.
             FEN 8/1p1Qb1k1/p1p3pp/2P5/3P1r1q/8/PP5B/6RK
  Line:      1...Rf2 2.Rg2 Rf1+ 3.Rg1 Qe4 mate.
  Idea:      The rook goes to f2 to take the g2 square from the king, and the
             queen finishes on e4.
  Source:    "Nailing the king", level 5 file, puzzle 247.
```


## Where each part comes from

- `[C12 L40]` From the intermediate move section, where the transcript introduces the desperado. Eight boards came with the request; three passed the engine as sent and five were rebuilt by me in the same shapes until they did. Every line was checked with Stockfish 19.
- `[C5 L76]` Lecture on the desperado tactic, 12/9/2026. The examples are level 7 and level 5 puzzles; the lecture's game is not in the files.

