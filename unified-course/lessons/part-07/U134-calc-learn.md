# U134 · Learn from the line that failed; debug the variation

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U129](U129-downsides.md) Downsides and the differential: match his faults to your strengths, [U130](U130-targets-first.md) Targets before moves; dream the final position first

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *open file* → [U148](../part-08/U148-rook-files.md).

**Merges 3 source lessons:** C8 L29 *Learn From The Line That Failed*; C14 L4 *Fixing The Near Miss*; C14 L6 *Use The First Try As Information*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The failed line is information (course 8, lecture 29)

1. A failed line is information: ask what it lacked, not only that it failed; use the first candidate as information, not as a promise. The missing ingredient is often one piece on one square, or one piece left unprotected; "if only" is a clue, since it names the missing ingredient. Change the move order and the placement (what if the queen checked from another square?); work backwards from the mating picture, not forwards from the first move; a line that fails today can work after one small change in the position (a failed line can become a plan after the opponent moves). Procedure: play the line and find where it fails, name the one thing the line lacks, ask which move would supply it, try another move order or another square for the same piece (the same piece on another square is a new candidate), calculate again from the start with the change, and if the change works keep it, if not keep the information. A line can fail because one piece is unprotected. Use it when the sacrifice nearly works (name the missing piece), you need one more attacker (work back from the mate), the check fails because the queen is loose (protect it first), the position has changed (try the old line again). Limit: not every failed line has a hidden win; some positions are simply bad and a player who keeps looking for the missing ingredient spends the clock on a hope; the transcript says the failed line teaches you the downsides of the position, and that is its value, even when no win exists. `[C8 L29, C14 L6]`

## Fixing the near miss (course 14, lecture 4)

2. A candidate that almost works is not a dead candidate: write down the one square or the one piece where it breaks, and make that point the next target. Name the failure point before you name a new move: a net of squares fails on one point at a time, and the name of the point is the whole answer ("the rook on f8", not "it just fails"). Fix the failure point with a move that also makes a second threat: a quiet fix gives the enemy one free move, and the net slips away. Count the guards before you count the flight squares: two guards and one move to hit them means the idea waits (park it and improve a piece first); one guard and one hit means the net closes. Count two kinds of covered square, held by a piece and refused because a piece there would be forked: both stop the enemy piece and both belong on the same list. Run the same count at the next rung: after the enemy answers the position is new, so repeat the square count before you repeat the idea. Procedure: play the candidate out in your head to the point where it stops working; write the failure point as one square or one piece; ask what move hits that point and makes a second threat at the same time; count the guards on the failure point, and if there are two and you can hit only one, park the idea and look at another move; when the guard falls, count the flight squares again from the new position; write down why the idea failed, so the next try starts from a fact. Tips: a fix without a threat is one move behind, because the enemy answers it for free; keep the near miss on the list, since a parked idea comes back in most games; count guards, not attackers, because the second guard is the one you forget. Use it when a candidate works except for one square (look for a move that hits that square and gives check at the same time), two enemy pieces guard the entry square (park the idea and improve a piece first), the enemy piece has one flight square (aim the second threat at the piece, not at the square), the net closes on the first try (count the squares once more before you play, to be sure no flight square was missed). Limit: the method fails when the failure point cannot be repaired in one move, and the second try then only loses time (two guards hold the entry square and each hit on one guard leaves the other), and when the enemy has a check of its own, because a threat that comes second never gets played. `[C14 L4]`

## Use the first try as information (course 14, lecture 6)

3. When the first candidate nearly works, the exact reason it fails names the job the position needs. Ask "could this have been done earlier?" before you force the line: the answer is often a move on the first turn, before the enemy commits. When one piece is the only obstacle, force it to give up one job: a piece cannot hold two duties at one time, so make it choose and then use the other line. Count the king squares first: a king with every square held needs only one check, so every move in the line must be a check, and a quiet move in a mating net wastes a turn. Order the checks from the outside in: the check that removes the blocker comes first and the check that mates comes last. Keep the facts a failed try gave you: an open file, a committed defender and a frozen king stay true even when the move itself was wrong. Procedure: play the first candidate to the point where it stops working and write that point down; ask what the position needed there, in one sentence (an open file, a committed defender, a free bishop); ask whether an earlier move could give you that thing for free; count the enemy king squares and, if all are held, keep every move a check; order the checks so that the one that clears the blocker comes first; check the enemy's two answers, the king move and the capture, and run the same pattern in both. Tips: say why the first try failed before you look at another move; count the checks in the line; when a defender takes a piece, ask what it can no longer defend; keep the failed line on paper, because the facts come back in the next position. Use it when a candidate fails on one piece (look for the move that makes that piece move first), the enemy king is frozen (look only at checks, ordered from the outside in), a defender must choose between two jobs (force the choice with a check), a try fails (write the fact it gave you, then start the search again from the first move). Limit: the method fails when the first candidate is wrong in its idea and not in its order, because a better order then saves nothing, and when time is short: a line that needs three exact checks is not a line to play without the count of the king squares behind it. `[C14 L6]`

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

### Example 3 · the guard that can be hit `[C14 L4]`

```text
  Position:  White: king g1, queen b3, rook e1, pawns f2 g2 h2. Black: king h8,
             rook f8, pawns f7 g7 h7. White to move. The black king is boxed in
             by its own pawns, and the rook on f8 holds the eighth rank.
  Line:      1.Re8? Rxe8, and the idea stops at the guard. 1.Qxf7! hits the
             guard itself and takes the pawn. If 1...Rxf7, then 2.Re8+ Rf8
             3.Rxf8 mate. If the rook leaves the eighth rank, white is a pawn
             up and the rook is shut out.
  Idea:      The near miss named its own failure point, and the second try
             attacked that point with a second threat.
  Source:    schematic, built for this lesson; every move in the line checked
             against a chess library.
```

### Example 4 · two guards, no repair `[C14 L4]`

```text
  Position:  White: king g1, queen b3, rook e1, pawns f2 g2 h2. Black: king h8,
             queen d8, rook f8, pawns f7 g7 h7. White to move. Two black pieces
             guard the eighth rank.
  Line:      1.Qxf7+ Rxf7 and now 2.Re8+ Qxe8. The pawn falls, the entry square
             does not, and black keeps the game.
  Idea:      Count the guards first. One hit against two guards buys a pawn and
             nothing more, so the net must wait for another move.
  Source:    schematic, built for this lesson; every move in the line checked
             against a chess library.
```

### Example 5 · the king steps away `[C14 L6]`

```text
  Position:  White: king d1, rooks f3 and h1, knight e5, bishop g2, pawns b5,
             g4, h5. Black: king h8, rooks a2 and c2, bishop c5, knight d4,
             pawns b6, g7, h7. White to move. The black king is held by its own
             pawns on g7 and h7, and the white rook on f3 blocks the bishop
             from d5.
  Line:      1.Rf8+ Bxf8 2.Ng6+ Kg8 3.Bd5+ Ne6 4.Bxe6 mate. The rook gives
             itself on f8, and the bishop on f8 can no longer go to d5.
             The order matters: 1.Ng6+ first loses to 1...hxg6, and the king then
             reaches h7.
  Idea:      One check opens the file, the next one clears the blocker, and the
             bishop gives mate on e6.
  Source:    position from the diagram supplied by the user; every move checked
             against a chess library.
```

### Example 6 · the pawn takes the knight `[C14 L6]`

```text
  Position:  The same position as Example 1, white to move, after 1.Rf8+ Bxf8
             2.Ng6+. Black has a second answer to the knight check.
  Line:      2...hxg6 3.hxg6+ Kg8 4.Bd5+ Ne6 5.Bxe6 mate. The h file opens on
             the way, and the king still has no square.
  Idea:      Both enemy answers run into the same pattern, but only after the
             rook goes first. The order of the two checks is the lesson.
  Source:    reused from Example 1, same position; every move checked against a
             chess library.
```


## Where each part comes from

- `[C8 L29]` Transcript: the lecture on missing ingredients, sent 10.12.2026. Its own example (checks on d7, the queen going to c5 or a3) is described with spoken moves and no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1601 and 1630). Each FEN and each line was run through python-chess.
- `[C14 L4]` One video lesson on the most common calculation mistake, transcript and one board diagram supplied by the user. The diagram holds only the pieces that matter, and a test of that position shows escapes the narration does not allow, so both examples below are schematics. Every move in both lines was checked against a chess library.
- `[C14 L6]` One video lesson on calculation and move order, transcript and one board diagram supplied by the user. The diagram is set up with all of its pieces and the lines were checked against a chess library. One point of the video is not reproduced by the diagram: there, 1.Rf8+ first and 1.Ng6+ first reach the same mate, so the diagram does not prove that one order is needed. The mating pattern itself holds and is used below.

