# U077 · Kill box mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U013](../part-02/U013-kq-mate.md) King and queen against king: the patterns and the shrinking box, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces

**Merges 1 source lesson:** C5 L224 *The Kill Box Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The box and the rook

1. There is a box of four squares round his king: the queen guards the rook, the key of the box, and the rook gives the mate, checking on the edge of the box. No clever move is needed: one check can be enough. It is the railroad pattern (the lecture links the two names). The shape can be built: play towards the box before the end, recognise it and reverse-engineer, the pattern showing you the aim. `[C5 L224]`
2. Procedure: find and draw the box of four squares round his king, put the queen on a square of the box where she guards the rook's square, bring the rook to the checking square, mate and count his replies. Use it when his king is on the edge, your queen is near his king, a rook can reach the box, and you want a simple finish. Limit: the box is not a mate if his king can take the rook; check the queen's guard first. `[C5 L224]`

## Examples

### Example 1 · The queen mates on g7 `[C5 L224]`

```text
  Position:  White Kg1, Qd2, Re1, Rf2, Nf5, pawns a2 b2 c2 h2 g3. Black
             Kh8, Qd8, Rc8, Rf8, Ba6, Nc6, pawns d4 a5 b6 f7 h7. White to
             move.
             FEN 2rq1r1k/5p1p/bpn5/p4N2/3p4/6P1/PPPQ1R1P/4R1K1
  Line:      1.Qh6 Rg8 2.Re8 Qxe8 3.Qf6+ Rg7 4.Qxg7 mate.
  Idea:      The quiet queen move threatens mate. The rook sacrifice pulls
             the queen away, and the knight on f5 guards the mating
             square.
  Source:    "Variation on a theme", level 9 file, puzzle 212.
```

### Example 2 · The queen mates on h7 `[C5 L224]`

```text
  Position:  White Kg1, Qe8, Rd7, Be4, pawns b2 f2 h2 g3. Black Kh6, Qc5,
             Ne3, Nb4, pawns c4 b5 g6 h7. White to move.
             FEN 4Q3/3R3p/6pk/1pq5/1np1B3/4n1P1/1P3P1P/6K1
  Line:      1.Rxh7+ Kxh7 2.Qxg6+ Kh8 3.Qh7 mate.
  Idea:      The rook sacrifice removes the pawn. The queen mates on h7,
             and the bishop on e4 guards her.
  Source:    "Sacrificial mating finish", level 3 file, puzzle 243.
```


## Where each part comes from

- `[C5 L224]` Lecture on the kill box mate, 12/9/2026. The examples are level 9 and level 3 puzzles; the lecture's game is not in the files.

