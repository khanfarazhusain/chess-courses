# U064 · Anson's mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U032](../part-04/U032-pin-defence.md) Defending against pins: the pinned piece defends nothing, illusory and self-pins, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces

**Merges 2 source lessons:** C5 L200 *The Anson'S Mate*; C5 L202 *The Anson'S Mate From My Own Games*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Mates supported from the long diagonal

1. A rook or queen mates on the eighth rank, supported by a bishop or pawn (any diagonal piece will do): it is a family, not one mate; the exact piece does not matter, the support does. The king is in the corner, which makes it work, and a pin is part of it: a pinned piece (his pinned pawns on the seventh) cannot block or take. The bishop on the long diagonal takes the king's squares, guarding the mating square and cutting the flight; the queen comes to h3 or h5 and looks at the king from the side; one sacrifice opens the diagonal and the bishop strikes across the king's field; the mate is often quiet first, a queen move without check setting the trap. `[C5 L200, C5 L202]`
2. He plays for it on purpose: the opening is chosen to put a bishop on the long diagonal, and he sees the mate from far away and plays towards it; long-range dreams pay, and practice turns a distant hope into a plan. Choose openings for patterns: a pattern you know is worth more than a line you half remember. His resignation is common: the pattern ends games before move thirty. `[C5 L202, C5 L200]`
3. Procedure: put and keep the bishop on the long diagonal; see his king on the eighth rank and find the diagonal that guards the mating square; bring the queen near his king, to the square beside it; clear the rank or diagonal with forcing moves or a sacrifice (do not fear the queen sacrifice); mate with the supported queen or rook. Tips: aim at the eighth rank early and note his pinned pawns on the seventh. `[C5 L202, C5 L200]`
4. Use it when his king is on g8 or h8 or has moved his pawns, your bishop stands unopposed on the long diagonal, his pieces are pinned or far from the king, and in fast games, where a pattern saves time. `[C5 L200, C5 L202]`
5. Limits: without support the rook is lost on the eighth rank, so count the guards on the mating square before the sacrifice; the pattern needs the diagonal open, and if his pawn or knight covers the mating square the sacrifice is only a loss. `[C5 L200, C5 L202]`

## Examples

### Example 1 · The queen mates on h7 `[C5 L200]`

```text
  Position:  White Kg1, Qe8, Rd7, Be4, pawns b2 f2 h2 g3. Black Kh6, Qc5,
             Ne3, Nb4, pawns c4 b5 g6 h7. White to move.
             FEN 4Q3/3R3p/6pk/1pq5/1np1B3/4n1P1/1P3P1P/6K1
  Line:      1.Rxh7+ Kxh7 2.Qxg6+ Kh8 3.Qh7 mate.
  Idea:      The rook sacrifice removes the pawn. The queen mates on h7,
             and the bishop on e4 guards her from the diagonal.
  Source:    "Sacrificial mating finish", level 3 file, puzzle 243.
```

### Example 2 · The queen takes on f7 `[C5 L200]`

```text
  Position:  White Kg1, Qf3, Ra1, Re6, Bc1, Ng5, pawns a2 b2 c2 f2 h2 g4.
             Black Kg8, Qd7, Ra8, Rh8, Bf8, Nc6, pawns c4 d4 a7 b7 c7 g7
             h7. White to move.
             FEN r4bkr/pppq2pp/2n1R3/6N1/2pp2P1/5Q2/PPP2P1P/R1B3K1
  Line:      1.Re7 Qxe7 2.Qd5+ Qf7 3.Qxf7 mate.
  Idea:      The rook is given for the queen's guard. The queen then mates
             beside the king, and his own pieces block the last squares.
  Source:    level 1 file, puzzle 111.
```

### Example 3 · The queen mates on g7 `[C5 L202]`

```text
  Position:  White Ka2, Qe3, Rg1, Bb3, Ne5, pawns b2 a4 d4 f4. Black Kh8,
             Qf5, Rh3, Rc8, pawns b4 a5 h5 c6 e6 f7 h7. White to move.
             FEN 2r4k/5p1p/2p1p3/p3Nq1p/Pp1P1P2/1B2Q2r/KP6/6R1
  Line:      1.Nxf7+ Qxf7 2.Qe5+ Qg7 3.Qxg7 mate.
  Idea:      The knight sacrifice pulls the queen to f7. The queen then
             mates on g7, where his own pieces cannot reach her in time.
  Source:    level 5 file, puzzle 240.
```

### Example 4 · The queen mates on h8 `[C5 L202]`

```text
  Position:  White Kg1, Qe4, Rd1, Re1, Bc2, Ne5, pawns a2 b2 f2 g2 h2 d4.
             Black Kg8, Qf6, Ra8, Re8, Be6, Nd5, pawns c6 h6 a7 b7 f7 g7.
             White to move.
             FEN r3r1k1/pp3pp1/2p1bq1p/3nN3/3PQ3/8/PPB2PPP/3RR1K1
  Line:      1.Qh7+ Kf8 2.Nd7+ Bxd7 3.Qh8 mate.
  Idea:      The queen checks on h7 and the knight clears the bishop. The
             queen then mates on h8, guarded by the bishop on c2.
  Source:    "Removing flight squares", level 3 file, puzzle 156.
```


## Where each part comes from

- `[C5 L200]` Lecture on the Anson's mate, also called the Mayan's mate, 12/9/2026. The examples are level 3 and level 1 puzzles; the lecture's game is not in the files.
- `[C5 L202]` Lecture on two of the author's fast games with the Anson's mate, 12/9/2026. The examples are level 5 and level 3 puzzles; the author's games are not in the files.

