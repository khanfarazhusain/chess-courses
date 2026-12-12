# U065 · Bannister's mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces

**Merges 1 source lesson:** C5 L205 *The Bannister'S Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Queen and bishop

1. The queen controls every escape except one, and the bishop takes the last one, mating on it with check; his own pieces do not help him, the mate often needs no help from them and sometimes they block. The king is driven to the edge first by a check or a sacrifice. The pattern is simple (queen and bishop are enough) and concise (two or three moves); add it to the toolkit, one of the dreams the lecture says you can reverse-engineer. `[C5 L205]`
2. Procedure: find the bishop's mating square (ask which square it can mate from), see which squares the queen must cover and put her there, drive the king to the edge with check, mate with the bishop. Use it when his king is on the edge, your bishop can reach g7 or f7, your queen is near his king, and you need a short forced mate. `[C5 L205]`
3. Limit: if his king can take the bishop or step to a square the queen does not cover, the pattern fails; count both before the sacrifice. `[C5 L205]`

## Examples

### Example 1 · The bishop mates on f7 `[C5 L205]`

```text
  Position:  White Kg1, Qh3, Ra1, Rf1, Bd2, Bg6, Nf7, pawns a2 b2 g2 h2
             c3 e3 d4. Black Kg8, Qc6, Ra8, Rf8, Bb7, Be7, Nd7, pawns c5
             d5 b6 e6 h6 a7 g7. White to move.
             FEN r4rk1/pb1nbNp1/1pq1p1Bp/2pp4/3P4/2P1P2Q/PP1B2PP/R4RK1
  Line:      1.Nxh6+ gxh6 2.Qxh6 Rxf1+ 3.Rxf1 Nf8 4.Bf7 mate.
  Idea:      The knight sacrifice opens the king. The queen takes the
             squares, and the bishop mates on f7.
  Source:    "Paper thin defences", level 1 file, puzzle 165.
```

### Example 2 · The bishop mates on e5 `[C5 L205]`

```text
  Position:  White Kh2, Qf7, Rc8, Bg3, pawns f2 g2 h3 c4. Black Kh8, Qc2,
             Rg6, Ng8, pawns a5 c6 f6 h7. White to move.
             FEN 2R3nk/5Q1p/2p2pr1/p7/2P5/6BP/2q2PPK/8
  Line:      1.Rxg8+ Rxg8 2.Qxf6+ Rg7 3.Qf8+ Rg8 4.Be5 mate.
  Idea:      The rook sacrifice pulls the king's guard away. The queen
             checks until the bishop can mate on e5.
  Source:    "Mating finish", level 3 file, puzzle 206.
```


## Where each part comes from

- `[C5 L205]` Lecture on the Bannister's mate, with the Yanofsky game of 1957, 12/9/2026. The examples are level 1 and level 3 puzzles; the Yanofsky game is not in the files.

