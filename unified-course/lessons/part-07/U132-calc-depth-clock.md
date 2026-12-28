# U132 · Choose the depth by the clock; know when to stop

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U112](../part-06/U112-opening-traps.md) Opening traps, [U122](U122-candidate-order.md) The candidate order: checks, then captures, then threats, [U126](U126-common-squares.md) Common squares: the squares your pieces share, [U129](U129-downsides.md) Downsides and the differential: match his faults to your strengths, [U130](U130-targets-first.md) Targets before moves; dream the final position first

**Merges 4 source lessons:** C5 L254 *Precision In A Won Position*; C8 L47 *Take The Shortest Mate*; C8 L64 *Take The Most Accurate Win*; C14 L10 *How Deep To Calculate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Precision in a won position

1. Some positions are like a penalty: you must score cleanly. Several downsides exist at once (a pin, a king away from his pieces, an open line), and there are checks and checks: only one is best, so find it; the pieces watch from afar (the lecture notes the spectators); the combination is evident (he calls it an open goal), but calculate, do not guess: precision is the whole lesson, and the reward is the game, one exact move ending the resistance. List every check before you choose, look for the pin on his defender, check that the king has no return square. Procedure: list his downsides, list your checks, pick the one with the clearest mate, verify every reply. Use it when the attack is already winning, several checks look good, his pieces are far from the king, you have the clock to calculate. Limit: in a winning position a wrong check can let him escape; precision is not optional. `[C5 L254]`
2. When the mate is two moves away, play it and stop looking: a short mate is easier to check and harder to get wrong, and the shortest line also saves clock time, which is part of the game. In the transcript the first move was a queen sacrifice and the mate followed at once; a composed position shows it best: one quiet move, one reply, mate. Do not look for a more beautiful win when a win is on the board (a win is a win, take the short one; do not look for beauty in a won position). Procedure: find the shortest forced mate, check that every reply is covered, play the move that makes the threat, meet the forced reply, mate, stop. A quiet move can make a mate threat; check the replies before you play it. Use it when you see a mate in two (play it), the clock is short (take the shortest line), your attack is winning (do not add risk), a quiet move makes the threat (play it). Limit: the shortest mate is not always the best move: a longer line can win more material or avoid a trap, and "shortest" can mean "least checked"; the transcript's examples are forced mates; in a position with a choice the safer win can be the longer one. `[C8 L47]`
3. Two checks exist: the first wins material and the game, and the second wins faster. In the transcript the queen capture on f7 was good enough to win and it was dropped for the rook capture on f8: the rook capture forced the king to take and that opened a diagonal; the opened diagonal carried the next check and the mate came from the shared square near the king. A winning move is not the same as the best move: look for the line that ends the game. A capture with check limits the replies, so it is the cheapest move to calculate; look at the diagonal a capture opens; pieces near the king make shared squares. Procedure: list the checks, including the captures with check, find the move that wins by force, play the reply and look at the lines it opens, use the shared square near the king, keep the material win only as a fallback (a win in material is a fallback, not the goal). Use it with several checks (find the one that ends the game), when you are already winning (look for the fastest finish), a capture with check (calculate it first), the king must take (look at the new diagonal). Limit: chasing the fastest win costs time and can lose the game; the transcript keeps the safe win as a real option; when the sharp line is not forced, take the material and the simpler position. `[C8 L64]`

## How deep to calculate (course 14, lecture 10)

4. Use the target list as the stop-and-go signal, not as a first hint: count the targets again after every move you calculate, and say the count after each move, not only at the start. Continue the line while new targets appear: a loose piece or a balanced piece that shows up after the enemy reply is the evidence you need. Stop when the targets run out: when no piece and no square is loose or balanced, reject the line, because one more move of search finds nothing; a line that ends with no target has ended for good, not for now. Do not ask "did it work?", ask "what is loose now?": a check that is blocked often wins on the next move, because the block puts a new loose piece on the board. Turn a balanced piece into a loose one in two ways only, add an attacker or take one defender away; no other change makes a piece hang, so write the change you need: one more attacker, or one less defender. Calculate the line that creates the most targets first: order the candidates by how many new targets each makes, and choose the first line by the target count, not by the look of the move (one check can create targets for you while another creates one for the enemy). Depth is not the skill; the count is the skill. Procedure: write the loose pieces and the balanced pieces before the first move; play the candidate move and the enemy's most testing answer; count the targets again in the new position; when the list is longer or equal continue the line, when it is empty stop; when a piece is balanced ask which of the two changes you can make, a new attacker or one defender removed; between two candidates calculate first the one that makes more targets. Use it when the enemy blocks your check (count the blocker and continue), a piece is balanced (look for the move that removes its defender), two candidate moves look equal (take the one that makes more targets), the target list is empty at the end of a line (reject it and start the next candidate). Limit: the rule fails when the targets keep appearing for both sides, because then a deep line may be winning for the enemy, and when the real point is a kingside attack with no loose piece at all, where a mate net needs a different test than the target count. `[C14 L10]`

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

### Example 5 · the block becomes the target `[C14 L10]`

```text
  Position:  White: king g1, rook e5, bishop h3, pawns f2, g2, h2. Black: king
             g8, queen a7, pawns f7, g7, h7. Black to move. The rook on e5 has
             no attacker and no defender, and the point f2 is held by the king
             only.
  Line:      1...Qa1+ check. The only white reply is 2.Re1, because f1 and h1
             are covered and the pawns block the rest. Then 2...Qxe1 is mate: the
             bishop on h3 does not guard e1, and nothing recaptures.
  Idea:      The blocked check did not fail. The block put a new loose piece on
             the board, and that piece is the win.
  Source:    schematic, built for this lesson; the counts and the line checked
             with a chess library.
```

### Example 6 · two checks, one target `[C14 L10]`

```text
  Position:  The same position as Example 1, black to move. Black has a second
             check.
  Line:      1...Qxf2+ looks natural, but the square f2 is defended by the king
             on g1, and 2.Kxf2 wins the black queen for a pawn. The check on
             a1 makes no new target for white and is the line to calculate.
  Idea:      Choose the first line by the target count, not by the look of the
             move. One check creates targets for you; the other creates one for
             the enemy.
  Source:    reused from Example 1, same position; the line checked with a
             chess library.
```


## Where each part comes from

- `[C5 L254]` Lecture on winning combinations that must be played exactly, with Botvinnik against Levenfish, USSR Championship 1940, and Reti against Tartakower, Vienna 1910, 12/9/2026.
- `[C8 L47]` Transcript: the lecture on the queen check on f1, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10575 and 185). Each FEN and each line was run through python-chess.
- `[C8 L64]` Transcript: the lecture on the checks on f7 and the capture on f8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 763 and 351). Each FEN and each line was run through python-chess.
- `[C14 L10]` One video lesson on the depth of calculation, transcript and two board diagrams supplied by the user. Both diagrams are turned, with the files and ranks running the wrong way, and the moves of the video cannot be played on them, so both examples are schematics. The counts and the lines were checked with a chess library.

