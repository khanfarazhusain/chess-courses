# U134 · Learn from the line that failed; debug the variation

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U129](U129-downsides.md) Downsides and the differential: match his faults to your strengths

**Merges 1 source lesson:** C8 L29 *Learn From The Line That Failed*

## The concept, point by point

1. A failed line is information. Ask what it lacked, not only that it failed. `[C8 L29]`
2. The missing ingredient is often one piece on one square, or one piece left unprotected. `[C8 L29]`
3. Change the move order and the placement: what if the queen checked from another square? `[C8 L29]`
4. Work backwards from the mating picture, not forwards from the first move. `[C8 L29]`
5. "If only" is a clue. It names the missing ingredient. `[C8 L29]`
6. A line that fails today can work after one small change in the position. `[C8 L29]`

## Process: how to apply it

1. Play the line and find where it fails. `[C8 L29]`
2. Name the one thing that the line lacks. `[C8 L29]`
3. Ask which move would supply that thing. `[C8 L29]`
4. Try another move order or another square for the same piece. `[C8 L29]`
5. Calculate again from the start with the change. `[C8 L29]`
6. If the change works, keep it; if not, keep the information. `[C8 L29]`

## Tips

1. "If only" is the name of the missing ingredient. `[C8 L29]`
2. A line can fail because one piece is unprotected. `[C8 L29]`
3. The same piece on another square is a new candidate. `[C8 L29]`
4. A failed line can become a plan after the opponent moves. `[C8 L29]`

## When to use it

1. The sacrifice nearly works: name the missing piece. `[C8 L29]`
2. You need one more attacker: work back from the mate. `[C8 L29]`
3. The check fails because the queen is loose: protect it first. `[C8 L29]`
4. The position has changed: try the old line again. `[C8 L29]`

## Limits, exceptions and contrary cases

1. Not every failed line has a hidden win. Some positions are simply bad, and a player who keeps looking for the missing ingredient spends the clock on a hope. The transcript says the failed line teaches you the downsides of the position, and that is its value, even when no win exists. `[C8 L29]`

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

