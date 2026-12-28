# U081 · Mayet's mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](U059-mating-net.md) Building the mating net: take the escape squares

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *support mate* → [U095](U095-mate-support.md); *common square* → [U126](../part-07/U126-common-squares.md).

**Merges 2 source lessons:** C5 L231 *Mayet'S Mate*; C5 L232 *Mayet'S Mate In Practice*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The supported rook mate

1. The rook checks and the bishop guards: a support mate too, one piece checking, one guarding. His king is short of squares, the engine of the mate (look for it when he is boxed); the killer square is beside him, so name it and aim at it. A queen sacrifice comes first, deflecting his queen or rook; no positional play is needed, and when the mate is there, take it. `[C5 L231]`
2. The second pattern: the bishop hits his queen, a threat that asks him a question; the bishop goes to f6, breaking the pawns round his king; the rook comes to the h-file and checks the king from the side; the pawn in front is a wall (his own pawn blocks his escape); the pin is not real (a relative pin does not hold the piece); the rooks double up, two beating one defender; the mate needs no extra piece, rook and bishop being enough. `[C5 L232]`
3. Procedure: note his king's few squares, find the mating square (the square beside his king), deflect the piece that guards it with a sacrifice, check the guard on your rook, mate with the supported rook; break the pawns with the bishop, bring the rook to the file, double the rooks if he defends, mate beside his king. Watch for a bishop hitting his queen and for the pawns in front of his king, and count the guards on the rook's square. Use it when his king is on the edge, or has moved the pawns in front; his queen guards the mating square; rook and bishop work together; your bishop attacks his queen; a rook can reach the h-file; his defender is pinned; and he has no time to defend. `[C5 L231, C5 L232]`
4. Limits: the sacrifice is wasted if the guard is not really pulled away, so count the guards on the mating square first; the attack fails if he can give the king a flight square with a pawn move, so count his pawn moves first. `[C5 L231, C5 L232]`

## Examples

- Example 1 - The Queen Mates On H7 `[C5 L231]` is the same position and line as U077 Example 2 ([U077](U077-mate-killbox.md)).
### Example 1 · The rook mates on g7 `[C5 L231]`

```text
  Position:  White Kc1, Qe7, Rf6, Bc3, Bg4, pawns b2 f2 g2 h2. Black Kh6,
             Qa2, Rb8, Rh8, Na6, pawns f4 f5 b6 c6 g6 a7 h7. White to
             move.
             FEN 1r5r/p3Q2p/npp2Rpk/5p2/5pB1/2B5/qP3PPP/2K5
  Line:      1.Rxg6+ Kxg6 2.Qg7 mate.
  Idea:      The rook is given to drag the king out. The queen mates on g7
             with the bishop's guard.
  Source:    "Better coordinated attack wins out", level 5 file, puzzle 368.
```

### Example 2 · The rook mates on f8 `[C5 L232]`

```text
  Position:  White Kg1, Qh6, Rf1, Rg7, Bd4, pawns d2 g2 h2 a3 b3 e3 f6.
             Black Kh8, Qc2, Rf7, Rf8, Bg6, pawns a5 d5 b7 h7. White to
             move.
             FEN 5r1k/1p3rRp/5PbQ/p2p4/3B4/PP2P3/2qP2PP/5RK1
  Line:      1.Rxh7+ Bxh7 2.Qg7+ Rxg7 3.fxg7+ Kg8 4.Rxf8 mate.
  Idea:      Two sacrifices clear the eighth rank. The pawn on f6 guards
             the queen's square, and the rook mates on f8.
  Source:    "Two ways to mate", level 3 file, puzzle 271.
```

### Example 3 · The knight mates on f2 `[C5 L232]`

```text
  Position:  White Nc3, Rd1, Rf1, Kh1, pawns e4 a2 b2 c2 h2. Black Ke8, Rg8,
             Nh3, Rg2, pawns a7 b7 c7 h7 e5. Black to move.
             FEN 4k1r1/ppp4p/8/4p3/4P3/2N4n/PPP3rP/3R1R1K
  Line:      1...Rg1+ 2.Rxg1 Nf2 mate.
  Idea:      The rook sacrifice pulls a rook to g1. The knight mates on f2,
             and his own pieces block the king's squares.
  Source:    "Cochrane v Staunton", level 5 file, puzzle 688.
```


## Where each part comes from

- `[C5 L231]` Lecture on Mayet's mate, 12/9/2026. The examples are level 5 and level 5 puzzles; the lecture's game is not in the files.
- `[C5 L232]` Lecture on Mayet's mate in two games, 12/9/2026. The examples are level 3 and level 5 puzzles; the lecture's games are not in the files.

