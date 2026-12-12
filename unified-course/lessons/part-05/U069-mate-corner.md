# U069 · The corner mate and the knight that mates

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces

**Merges 2 source lessons:** C5 L204 *The Knight Delivers The Mate*; C5 L210 *The Corner Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Knight mate

1. The knight is the killer: the final check comes from the knight, not the heavy piece, which takes the squares (the rook or queen removes the escapes). The mate can come from far away: the lecture says he sees the pattern long before the combination starts, so train the pattern, then dream; recognition turns a distant idea into a plan you can play. A sacrifice (queen or rook) clears the path; the pin is illusory, a pawn that looks pinned still guards its squares; force the checks first, each limiting his replies and showing the next move. `[C5 L204]`
2. Procedure: ask which square the knight can mate from, remove the piece that guards it (take its guards away first), drive the king with checks counting his replies, mate with the knight. Use it when his king has no step to the g-file, a knight can reach his corner, a queen sacrifice clears the guard, and his pieces are crowded. Limit: it fails when his king can take the knight; count the guards on the knight's square before the sacrifice. `[C5 L204]`

## The corner mate with rook, pawn and minor piece

3. The king is in the corner, the first condition: the rook takes one square (guarding the file or rank beside him), a pawn takes another (even a small pawn can close an escape), and a minor piece, the knight or bishop, gives the final check. His queen can be ignored: the lecture asks whether the threat on your queen matters when mate is available; be aggressive by default and treat his threats as ordinary moves, not orders. The mate is often one move: he expects the queen to move, and the mate comes instead. `[C5 L210]`
4. Procedure: count the corner king's squares, identify the corner, cover the file and the rank, use a pawn to close the last square, mate with a minor piece. Use it when his king is on a8, h8, a1 or h1, a pawn can close a square, your knight is near his corner, and his queen is attacking yours. Limit: it fails when his king can step along the rank to freedom; count the squares the rook and pawn really cover. `[C5 L210]`

## Examples

- Example 1 - The Knight Mates On C7 `[C5 L204]` is the same position and line as U023 Example 15 ([U023](../part-03/U023-loose-pieces.md)).
### Example 1 · The knight mates on f7 `[C5 L204]`

```text
  Position:  White Kg1, Qf3, Ra1, Rf1, Bc1, Nc3, Ng5, pawns a2 b2 f2 g2
             h2. Black Kg8, Qh4, Rc8, Rd8, Bd6, Nc6, Ng6, pawns a7 b7 c7
             g7 h7. White to move.
             FEN 2rr2k1/ppp3pp/2nb2n1/6N1/7q/2N2Q2/PP3PPP/R1B2RK1
  Line:      1.Qd5+ Kh8 2.Nf7+ Kg8 3.Nh6+ Kh8 4.Qg8+ Rxg8 5.Nf7 mate.
  Idea:      Two knights take turns checking. The queen is given on g8 to
             fill the square, and the knight mates on f7.
  Source:    "King in a corner", level 9 file, puzzle 48.
```

### Example 2 · The knight mates on f2 `[C5 L210]`

```text
  Position:  White Kh1, Rd1, Rf1, Nc3, pawns a2 b2 c2 h2 e4. Black Ke8,
             Rg2, Rg8, Nh3, pawns e5 a7 b7 c7 h7. Black to move.
             FEN 4k1r1/ppp4p/8/4p3/4P3/2N4n/PPP3rP/3R1R1K b
  Line:      1...Rg1+ 2.Rxg1 Nf2 mate.
  Idea:      The rook sacrifice pulls a rook to g1. The knight mates on f2,
             and his own pieces block the king's squares.
  Source:    "Cochrane v Staunton", level 5 file, puzzle 688.
```

### Example 3 · The rook mates on h8 `[C5 L210]`

```text
  Position:  White Kh1, Rd1, Rg2, Bf1, Nf7, pawns a2 c2 h2 b4 f5. Black
             Kc7, Rb8, Rg8, Bc5, Bb7, Ne4, pawns b5 a6. Black to move.
             FEN 1r4r1/1bk2N2/p7/1pb2P2/1P2n3/8/P1P3RP/3R1B1K b
  Line:      1...Ng3+ 2.hxg3 Rh8+ 3.Nxh8 Rxh8 mate.
  Idea:      The knight sacrifice opens the h-file. One rook is given on
             h8, and the other mates on the same square.
  Source:    "Bishops dominate", level 3 file, puzzle 280.
```


## Where each part comes from

- `[C5 L204]` Lecture on the Arabian pattern in a real game, with the Steinitz game of 1860, 12/9/2026. The examples are level 5 and level 9 puzzles; the Steinitz game is not in the files.
- `[C5 L210]` Lecture on the corner mate, 12/9/2026. The examples are level 5 puzzles; the lecture's game, Micropolis against Farago, 1988, is not in the files.

