# U132 · Choose the depth by the clock; know when to stop

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U112](../part-06/U112-opening-traps.md) Opening traps, [U126](U126-common-squares.md) Common squares: the squares your pieces share, [U129](U129-downsides.md) Downsides and the differential: match his faults to your strengths

**Merges 3 source lessons:** C5 L254 *Precision In A Won Position*; C8 L47 *Take The Shortest Mate*; C8 L64 *Take The Most Accurate Win*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Precision in a won position

1. Some positions are like a penalty: you must score cleanly. Several downsides exist at once (a pin, a king away from his pieces, an open line), and there are checks and checks: only one is best, so find it; the pieces watch from afar (the lecture notes the spectators); the combination is evident (he calls it an open goal), but calculate, do not guess: precision is the whole lesson, and the reward is the game, one exact move ending the resistance. List every check before you choose, look for the pin on his defender, check that the king has no return square. Procedure: list his downsides, list your checks, pick the one with the clearest mate, verify every reply. Use it when the attack is already winning, several checks look good, his pieces are far from the king, you have the clock to calculate. Limit: in a winning position a wrong check can let him escape; precision is not optional. `[C5 L254]`
2. When the mate is two moves away, play it and stop looking: a short mate is easier to check and harder to get wrong, and the shortest line also saves clock time, which is part of the game. In the transcript the first move was a queen sacrifice and the mate followed at once; a composed position shows it best: one quiet move, one reply, mate. Do not look for a more beautiful win when a win is on the board (a win is a win, take the short one; do not look for beauty in a won position). Procedure: find the shortest forced mate, check that every reply is covered, play the move that makes the threat, meet the forced reply, mate, stop. A quiet move can make a mate threat; check the replies before you play it. Use it when you see a mate in two (play it), the clock is short (take the shortest line), your attack is winning (do not add risk), a quiet move makes the threat (play it). Limit: the shortest mate is not always the best move: a longer line can win more material or avoid a trap, and "shortest" can mean "least checked"; the transcript's examples are forced mates; in a position with a choice the safer win can be the longer one. `[C8 L47]`
3. Two checks exist: the first wins material and the game, and the second wins faster. In the transcript the queen capture on f7 was good enough to win and it was dropped for the rook capture on f8: the rook capture forced the king to take and that opened a diagonal; the opened diagonal carried the next check and the mate came from the shared square near the king. A winning move is not the same as the best move: look for the line that ends the game. A capture with check limits the replies, so it is the cheapest move to calculate; look at the diagonal a capture opens; pieces near the king make shared squares. Procedure: list the checks, including the captures with check, find the move that wins by force, play the reply and look at the lines it opens, use the shared square near the king, keep the material win only as a fallback (a win in material is a fallback, not the goal). Use it with several checks (find the one that ends the game), when you are already winning (look for the fastest finish), a capture with check (calculate it first), the king must take (look at the new diagonal). Limit: chasing the fastest win costs time and can lose the game; the transcript keeps the safe win as a real option; when the sharp line is not forced, take the material and the simpler position. `[C8 L64]`

## Examples

- Example 1 - The Rook Mates On D7 `[C5 L254]` is the same position and line as U053 Example 23 ([U053](../part-04/U053-underpromotion.md)).
- Example 2 - The Bishop Mates On D8 `[C5 L254]` is the same position and line as U086 Example 1 ([U086](../part-05/U086-mate-reti.md)).
### Example 1 · The knight on e7 `[C8 L47]`

```text
  Position:  White: Kh1, Qf7, Ra1, Rf5, Nh3, Ng6, pawns a2, e5, g2, h2. Black:
             Kh6, Qd8, Ra8, Re8, Bf8, Nd4, Nd7, pawns a7, b6, c7, g7. White to
             move.
  Line:      1.Ne7 Nxf5 2.Qg6#. The knight goes to e7, a quiet move, the black
             knight takes on f5, and the queen mates on g6.
  Idea:      The first move is not a check and it wins at once. The shortest win
             can be a quiet move, and there is no reason to look for a longer
             one.
  Source:    Resource file, puzzle 10575, Steinitz-Trenchard 1885. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 2 · The pawn on g4 `[C8 L47]`

```text
  Position:  White: Kh2, Qd7, Bc5, pawns g3, h5. Black: Kg5. White to move.
  Line:      1.g4 Kf4 2.Qf5#. The pawn goes to g4, the king must move to f4,
             and the queen mates on f5.
  Idea:      A composed mate in two: one quiet move, one forced reply, mate. The
             bishop on c5 covers the square the king would need, so the queen
             can mate alone.
  Source:    Resource file, puzzle 185, a composed mate by Miskolczy. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 3 · The pawn on g4 `[C8 L64]`

```text
  Position:  White: Ke2, Rd1, Re4, Bc3, Nd3, pawns a2, b3, c2, f4, g3. Black:
             Kf5, Re7, Re8, Bg5, Nd7, pawns a7, b7, c6, e5, h6. White to move.
  Line:      1.g4+ Kxe4 2.Nf2+ Kxf4 3.Rg1 e4 4.Nh3#. The pawn checks on g4,
             the king takes the rook, and the knight mates on h3.
  Idea:      The first check pulls the king onto the squares where the knight
             can fork it, and the mate comes from the small piece. Material
             does not matter.
  Source:    Resource file, puzzle 763, Smyslov-Oll 1993. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 4 · The rook on g2 `[C8 L64]`

```text
  Position:  White: Kf4, Rb1, Rh1, Be3, Nb3, pawns g4, h2. Black: Kg8, Ra2,
             Re8, Bg7, Ne5, pawns b4, f5, g6, h7. Black to move.
  Line:      1...Rg2 2.Rhg1 Bh6+ 3.g5 Bxg5#. The rook goes to g2, the rook
             must block on g1, and the bishop mates on g5.
  Idea:      The quiet rook move takes the second rank, and the bishop check is
             the finish after the pawn must block. Order the moves by the
             forced reply.
  Source:    Resource file, puzzle 351, Akselrod-Popov 2002. FEN and line
             checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C5 L254]` Lecture on winning combinations that must be played exactly, with Botvinnik against Levenfish, USSR Championship 1940, and Reti against Tartakower, Vienna 1910, 12/9/2026.
- `[C8 L47]` Transcript: the lecture on the queen check on f1, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10575 and 185). Each FEN and each line was run through python-chess.
- `[C8 L64]` Transcript: the lecture on the checks on f7 and the capture on f8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 763 and 351). Each FEN and each line was run through python-chess.

