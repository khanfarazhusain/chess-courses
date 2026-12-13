# U094 · The box mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U013](../part-02/U013-kq-mate.md) King and queen against king: the patterns and the shrinking box, [U018](../part-02/U018-opposition-basic.md) The opposition: direct, distant, diagonal

**Merges 1 source lesson:** C5 L186 *The Box Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## King and rook box

1. The king makes the box: your king takes the squares and the rook gives the check. It is a king and rook mate, the same pattern as the basic ending, only coming in the middlegame. The opposition helps: when the kings face each other his king must give way. The rook cuts the board (a rook on the fifth rank holds him in the box) and the box gets smaller one square at a time, the mate coming at the end. Your king is not only a target but a fighting piece here. Count the squares: when his king has two squares the box is ready. `[C5 L186]`
2. Procedure: cut the board with the rook, bring your king close and walk it to his king, use the opposition to push him back and take it, keep the rook a knight's move away, mate on the edge. Use it when few pieces are left, his king is on the edge or in the corner, you want a mate in time trouble, and the pawns cannot move. Limit: a box mate without a safe king is a draw or a loss; keep your own king out of checks. `[C5 L186]`

## Examples

### Example 1 · The knight goes to c3 `[C5 L186]`

```text
  Position:  White Kh5, Bc1, Ne2, pawns c7 d6 f6 e5 e3 b2. Black Kh7, Rh8, Bg8,
             pawns d7 f7 e6 b3 a2 c2. White to move.
             FEN 6br/2Pp1p1k/3PpP2/4P2K/8/1p2P3/pPp1N3/2B5
  Line:      1.Nc3 a1=N 2.Na2 bxa2 3.c8=Q Nb3 4.Qxc2 mate.
  Idea:      The black king is held in a box by the white pawns, and the mate
             then comes from the queen on c2.
  Source:    "Mate in 4 (Krabbe)", level 9 file, puzzle 73.
```

### Example 2 · The rook swings from a4 to h4 `[C5 L186]`

```text
  Position:  White Ke1, Re4, pawns c6 f6. Black Kd8, Rd5, pawns c7 f7. White to
             move.
             FEN 3k4/2p2p2/2P2P2/3r4/4R3/8/8/4K3
  Line:      1.Ra4 Ke8 2.Rh4 Re5+ 3.Kd2 Kd8 4.Ra4 Rd5+ 5.Ke3 Ke8 6.Rh4 Re5+
             7.Kd4 and the mate follows.
  Idea:      The rook cuts the board and swings, and the white king walks up to
             mate, which is the box mate in its pure form.
  Source:    "Endgame study - T. R. Dawson", level 9 file, puzzle 38.
```


## Where each part comes from

- `[C5 L186]` Lecture on the box mate, 12/9/2026. The examples are level 9 puzzles; the lecture's games are not in the files.

