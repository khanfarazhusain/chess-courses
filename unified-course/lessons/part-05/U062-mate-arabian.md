# U062 · Arabian mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](U059-mating-net.md) Building the mating net: take the escape squares

**Merges 1 source lesson:** C5 L197 *The Arabian Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The Arabian mate

1. The pattern is very old, from the Arabic manuscripts and the older Persian form of the game, and it appears in real games (the lecture shows Karpov using it), so it is not only a study. The rook checks from the edge and mates on the h-file or the eighth rank; the knight does two jobs, guarding the rook and taking an escape square, sitting two (diagonal) steps from the king, from where it covers the corner. Force the mate in one: a threat of mate in one limits his replies and points to the first move. Train it so it is in your memory before the game, not found in it. `[C5 L197]`
2. Procedure: find the corner king and the h-file; place the knight two diagonal steps from him, where it guards the mating square; sacrifice to open the file or the rank, keeping the rook's mating square free of his pieces; mate with the rook the knight guards. Look for it when his king is in the corner (h8 or h1), your rook can reach the eighth rank, a knight is near his corner, and in blitz, where the pattern is fast. `[C5 L197]`
3. Limit: it fails when the knight is not safe or he can block the file with check; check the knight's square before you sacrifice. `[C5 L197]`

## Examples

### Example 1 · The rook takes on g8 `[C5 L197]`

```text
  Position:  White Kb1, Rg1, Rf7, Ne4, pawns b2 a3 f4 h4. Black Kh8, Rf3,
             Rg8, Nd3, pawns h6 a7 b7. White to move.
             FEN 6rk/pp3R2/7p/8/4NP1P/P2n1r2/1P6/1K4R1
  Line:      1.Rh7+ Kxh7 2.Nf6+ Kh8 3.Rxg8 mate.
  Idea:      The rook sacrifice pulls the king to h7. The knight then
             guards g8, and the other rook mates on that square.
  Source:    "Sakalauskas v Chuah", level 5 file, puzzle 424.
```

### Example 2 · The rook mates on h4 `[C5 L197]`

```text
  Position:  White Kg1, Qa7, Ra1, Rf1, Bc1, Ng3, pawns a2 b2 c2 f2. Black
             Kc8, Rd8, Rh8, Be5, Bc6, Ne7, pawns f6 g6 b7 c7 g7. Black to
             move.
             FEN 2kr3r/Qpp1n1p1/2b2pp1/4b3/8/6N1/PPP2P2/R1B2RK1 b
  Line:      1...Rh1+ 2.Nxh1 Bh2+ 3.Kxh2 Rh8+ 4.Kg3 Nf5+ 5.Kf4 Rh4 mate.
  Idea:      Two sacrifices drag the king into the open, and the last rook
             mates on h4 because the knight on f5 guards that square.
  Source:    "What Tchigorin missed", level 9 file, puzzle 91.
```


## Where each part comes from

- `[C5 L197]` Lecture on the Arabian mate, with the game Karpov against Stojanovic, 12/9/2026. The examples are level 5 and level 9 puzzles; the Karpov game is not in the files.

