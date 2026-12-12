# U134 · Learn from the line that failed; debug the variation

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U129](U129-downsides.md) Downsides and the differential: match his faults to your strengths

**Merges 1 source lesson:** C8 L29 *Learn From The Line That Failed*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The failed line is information (course 8, lecture 29)

1. A failed line is information: ask what it lacked, not only that it failed. The missing ingredient is often one piece on one square, or one piece left unprotected; "if only" is a clue, since it names the missing ingredient. Change the move order and the placement (what if the queen checked from another square?); work backwards from the mating picture, not forwards from the first move; a line that fails today can work after one small change in the position (a failed line can become a plan after the opponent moves). Procedure: play the line and find where it fails, name the one thing the line lacks, ask which move would supply it, try another move order or another square for the same piece (the same piece on another square is a new candidate), calculate again from the start with the change, and if the change works keep it, if not keep the information. A line can fail because one piece is unprotected. Use it when the sacrifice nearly works (name the missing piece), you need one more attacker (work back from the mate), the check fails because the queen is loose (protect it first), the position has changed (try the old line again). Limit: not every failed line has a hidden win; some positions are simply bad and a player who keeps looking for the missing ingredient spends the clock on a hope; the transcript says the failed line teaches you the downsides of the position, and that is its value, even when no win exists. `[C8 L29]`

## Examples

### Example 1 · The bishop leaves the file `[C8 L29]`

```text
  Position:  White: Kg1, Qa4, Rb1, Bf1, Ba7, pawns a2, e4, f2, g3. Black: Ka8,
             Qd7, Rd8, Rh8, Ng6, pawns c5, d5, f7, h4. White to move.
  Line:      1.Qa6 Qc8 2.Rb8+ Qxb8 3.Bxc5+ Qa7 4.Qxa7#. The queen goes to a6,
             the rook is given on b8, and the bishop leaves a7 with check.
  Idea:      The queen on a6 mates on a7 at the end, and the bishop on a7
             blocks the file until it moves. The quiet first move prepares the
             mating square. Work back from the mate and the order of the moves
             becomes clear.
  Source:    Resource file, puzzle 1601, Abdel Razik-Van den Heever 2007. FEN
             and line checked with python-chess; mate confirmed.
```

### Example 2 · The rook offered on g5 `[C8 L29]`

```text
  Position:  White: Kg1, Qh6, Rc1, Rf5, Bg2, pawns a2, b2, d5, e2, e6, g3,
             h2. Black: Kf8, Qd8, Rg7, Ra8, Nc7, pawns a7, b7, d6, e7, f6, g4.
             White to move.
  Line:      1.Rg5 fxg5 2.Qh8+ Rg8 3.Rf1+ Ke8 4.Qxg8#. The rook is offered
             on g5 and taken, and the queen mates on h8 and g8.
  Idea:      The first move looks like a gift, and the mate needs the f-file
             that the rook opens. The failed idea "the queen needs the eighth
             rank" becomes a win once the g-pawn is pulled away.
  Source:    Resource file, puzzle 1630, Euwe-Nestler. FEN and line checked with
             python-chess; mate confirmed.
```


## Where each part comes from

- `[C8 L29]` Transcript: the lecture on missing ingredients, sent 10.12.2026. Its own example (checks on d7, the queen going to c5 or a3) is described with spoken moves and no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1601 and 1630). Each FEN and each line was run through python-chess.

