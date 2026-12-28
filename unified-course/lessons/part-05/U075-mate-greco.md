# U075 · Greco's mate and the Greco pattern

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](U059-mating-net.md) Building the mating net: take the escape squares

**Merges 2 source lessons:** C5 L174 *The Greco Pattern*; C5 L221 *Greco'S Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The sacrifice on h7

1. The pattern is a check next to the king: a bishop gives check on h7 and the king must take it; then the knight checks, going to g5 and forcing the king out of the corner; the queen gives the mate, on h7 or h5, the pawns holding the squares. The queen can replace the bishop, working as a bishop and a rook at once, so the pattern is the same; the name does not matter, the pattern wins the game. Count his escape squares: the mate comes when the king has none left. Look for it in every attack: two pieces near his king are enough to start it. `[C5 L174]`
2. Procedure: look at h7 first and find the piece that guards it, give the sacrifice on h7, bring the knight with check, mate with the queen; count the squares his king can use and keep the checks coming. Use it when his h-pawn has not moved, your knight can reach g5, his king has few squares, and you have a rook or queen to follow. Limit: it fails when a second piece guards the square; count his guards before giving the bishop. `[C5 L174]`

## Bishop and queen

3. The bishop takes an escape: it cuts one square beside his king, and the queen takes the rest, mating on the square the bishop leaves free; two pieces are enough. The default diagonal helps (the lecture calls it the diagonal of death) and a sacrifice can open it: ripping the pawn away is often enough. It is common in ordinary games, so train the shape: recognise the bishop and queen working together. `[C5 L221]`
4. Procedure: put the bishop on the diagonal (find its diagonal to his king), find the queen's mating square (which square she can take), sacrifice to open the diagonal, counting his king's squares. Use it when your bishop points at his king, he has castled short, a pawn blocks the diagonal, and the queen is near his king. Limit: it fails when his king can take the queen or step off the diagonal; count his replies first. `[C5 L221]`

## Examples

### Example 1 · The rook takes on f7 `[C5 L174]`

```text
  Position:  White Ne4, Bg2, Ra1, Qd1, Rf1, Kg1, pawns d3 h3 a2 b2 c2. Black
             Ke7, Qc8, Ra8, Rh8, Nh4, pawns a7 b7 f7 g7 d6 c5 e5 h5. White to
             move.
             FEN r1q4r/pp2kpp1/3p4/2p1p2p/4N2n/3P3P/PPP3B1/R2Q1RK1
  Line:      1.Rxf7+ Ke6 2.Ng5 mate. If 1...Kxf7 then 2.Nxd6+ wins material.
  Idea:      The sacrifice pulls the king out, and the knight mates on g5
             because his own pieces block the last squares.
  Source:    "Sanchez v Alcaraz", level 3 file, puzzle 142.
```

### Example 2 · The bishop takes on f2 `[C5 L174]`

```text
  Position:  White Nf3, Nd2, Bg2, Bc1, Ra1, Rh1, Qd1, Ke1, pawns g3 a2 b2 e2 f2.
             Black Ra8, Nb8, Bc8, Bc5, Qd8, Ke8, Rh8, Nf6, pawns a7 b7 f7 g7 h7
             e6 c4. Black to move.
             FEN rnbqk2r/pp3ppp/4pn2/2b5/2p5/5NP1/PP1NPPBP/R1BQK2R
  Line:      1...Bxf2+ 2.Kxf2 Ng4+ 3.Ke1 Ne3 and White resigned, because the
             knight then forks the king and the queen.
  Idea:      The bishop goes for the square next to the king and the knight
             checks, which is the same order as the Greco pattern.
  Source:    "All you need is B +N", level 7 file, puzzle 31.
```

### Example 3 · The queen mates on g7 `[C5 L221]`

```text
  Position:  White Kc1, Qe7, Rf6, Bc3, Bg4, pawns b2 f2 g2 h2. Black Kh6,
             Qa2, Rb8, Rh8, Na6, pawns f4 f5 b6 c6 g6 a7 h7. White to
             move.
             FEN 1r5r/p3Q2p/npp2Rpk/5p2/5pB1/2B5/qP3PPP/2K5
  Line:      1.Rxg6+ Kxg6 2.Qg7 mate.
  Idea:      The rook sacrifice pulls the king to g6. The queen mates on
             g7, and the bishop on c3 guards her.
  Source:    "Better coordinated attack wins out", level 5 file, puzzle 368.
```

### Example 4 · The bishop mates on e5 `[C5 L221]`

```text
  Position:  White Kh2, Qf7, Rc8, Bg3, pawns f2 g2 h3 c4. Black Kh8, Qc2,
             Rg6, Ng8, pawns a5 c6 f6 h7. White to move.
             FEN 2R3nk/5Q1p/2p2pr1/p7/2P5/6BP/2q2PPK/8
  Line:      1.Rxg8+ Rxg8 2.Qxf6+ Rg7 3.Qf8+ Rg8 4.Be5 mate.
  Idea:      The rook sacrifice pulls the guard away. The queen checks
             until the bishop can mate on e5.
  Source:    "Mating finish", level 3 file, puzzle 206.
```


## Where each part comes from

- `[C5 L174]` Lecture on the Greco mating pattern, 12/9/2026. The examples are level 3 and level 7 puzzles; the lecture's game is not in the files.
- `[C5 L221]` Lecture on Greco's mate, 12/9/2026. The examples are level 5 and level 3 puzzles; the lecture's game is not in the files.

