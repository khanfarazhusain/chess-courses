# U133 · Calculate in service of the plan; positional calculation

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U098](../part-06/U098-opening-order.md) The order in your head: king safety, then the centre, then development, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *prophylaxis* → [U154](../part-08/U154-prophylaxis.md); *passed pawn* → [U168](../part-09/U168-passed-pawns.md); *pawn break* → [U172](../part-09/U172-pawn-breaks.md).

**Merges 2 source lessons:** C2 L26 *Positional Calculation: The Agenda Rejects The Move*; C8 L28 *Calculate In Service Of The Plan*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The agenda rejects moves (course 2, lecture 26)

1. Positional calculation means the agenda rejects moves, not the engine. Count the agenda first: which squares and files do I need? Keep the majority (b5 keeps three pawns against two); a four-to-three majority makes a passer, so push it with pieces behind; a self-pin can be correct when the bishop has no better square; one move, two jobs (Qd6 defends and prepares Rd8). Write the agenda down before calculating (majority, structure, king safety, piece activity) and then reject every line that breaks it, however tempting; accept a self-pin when the alternative is a dead piece (calculate the pin, do not admire it); prefer the move that clears an obstacle and attacks something (Ng6 hit e6 and unpinned the h-file); count pawns last when the opponent has no king, count squares first. Limit: the agenda can be wrong. In the Pavlovic game 21...Bxd5 was only good because the follow-up ...Qd6 and ...Rad8 was seen to the end, and in the Popov game 13...Nd5 was already an inaccuracy that 15.e5 punished (L14 p.12). An agenda without calculation is a slogan, and calculation without an agenda is a computer's guess (L7 p.11). `[C2 L26]`

## Calculation serves the plan (course 8, lecture 28)

2. Calculation serves the plan: its job is to keep the plan safe, not to replace it. While you improve the position, check the opponent's threats and parry them; a defensive move can improve a piece (the knight that stops a threat can attack later); prevention may delay the plan, and a delayed plan is better than a lost position; a quiet prophylactic move can be the strongest move on the board; do not create a new weakness to stop an old threat. Procedure: name the plan (the pawn break, the file, the piece), name the opponent's threats to it one by one, find the move that stops the threat and helps the plan, if none exists delay the plan and defend, check that the defensive move creates no new weakness, and when the threats are gone play the plan. Tips: a threat you have not counted can end the plan; a defensive move that improves a piece costs nothing; do not stop a threat with a pawn move unless you must; a plan that waits is still a plan. Use it when you are ready to push the pawn break (check the checks first), the opponent repeats one threat (stop it for good), your piece is passive (defend with it), the position is quiet (improve a piece, do not force). Limit: defence can become the whole game; a player who answers every threat drifts into passivity and never plays the plan; the transcript shows the other side too: the plan went forward as soon as the threats were handled; prevention is a step, not a destination. `[C8 L28]`

## Examples

### Example 1 · the self-pin and the majority `[C2 L26]`

```text
  Position:  1.e4 c5 2.Nf3 Nc6 3.Bb5 g6 4.0-0 Bg7 5.Re1 Nf6 6.Nc3 0-0
             7.e5 Ng4 8.Bxc6 dxc6 9.h3 Nh6 10.Ne4 b6 11.d3 f6 12.Bxh6
             Bxh6 13.Qe2 f5 14.Neg5 Bxg5 15.Nxg5 h6 16.Nf3 Be6 17.Rad1
             Kh7 18.c4 b5 19.cxb5 cxb5 20.d4 c4 21.d5 Bxd5 22.e6 Qd6
             23.Qd2 Rad8 24.Qa5 Qb6 25.Qb4 Rfe8 26.Ne5 a5 27.Qa3 b4
             28.Qg3 Qxe6 29.Nxc4 Bxc4 30.Rxe6 Rxd1+ 31.Kh2 Bxe6 32.Qc7
             Rd5 33.Qc6 Bf7.
  Line:      34.Qc4 e5 35.Qc7 Kg8 36.a4 e4 37.Kg1 g5 38.h4 f4
             39.hxg5 hxg5 40.Qc2 e3 41.fxe3 fxe3 42.Qe2 Re6 43.Kh2 Rd2
             44.Qg4 e2 45.Qxg5+ Bg6 46.Qxd2 e1=Q (0-1).
  Idea:      Every black move served the majority; the self-pin on d5 was
             the price of keeping the bishop alive (L26 p.4, p.7).
  Source:    Milos Pavlovic v Carlsen, Corus Group C 2004, round 3
             (0-1, Carlsen was Black)
```

### Example 2 · two pawns for a wrecked centre `[C2 L26]`

```text
  Position:  1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Bg5 e6
             7.f4 Qb6 8.Qd2 Qxb2 9.Rb1 Qa3 10.f5 Nc6 11.fxe6 fxe6
             12.Nxc6 bxc6 13.e5 Nd5 14.Nxd5 cxd5 15.Bd3 dxe5 16.0-0 Be7
             17.Kh1 e4 18.Be2 Rf8 19.c4 dxc4 20.Rxf8+ Kxf8 21.Qf4+ Ke8
             22.Rf1 Ra7 23.Qf7+ Kd7 24.Rd1+ Kc6 25.Qe8+ Kb6 26.Qxc8.
  Line:      26...Rb7 27.Rb1+ Bb4 28.Qxc4 Ka7 29.Qxe4 a5 30.Be3+ Kb8
             31.Bf3 Re7 32.Bf4+ Ka7 33.Qa8+ Kb6 34.Qd8+ Kb5 35.Be2+
             Kc6 36.Qc8+ Kb6 37.Qa6+ Kc5 38.Qd6 mate (1-0).
  Idea:      c4 was played two pawns down because the c-pawn and the e4
             pawn were the only pieces Black had; the king then walked into
             mate (L26 p.9, p.11).
  Source:    Carlsen v Valery Popov, Corus Group C 2004, round 4 (1-0)
```

### Example 3 · Two quiet rook moves `[C8 L28]`

```text
  Position:  White: Kg1, Qe2, Ra1, Rf1, Ba3, Nd1, Nf4, pawns a4, c4, d4, g2,
             h4. Black: Kf7, Qd7, Ra8, Rh8, Bg7, Nb6, Ne8, pawns a5, c6, d5,
             f5, f6, h5. White to move.
  Line:      1.Rb1 Nxc4 2.Rb7 Qxb7 3.Qe6#. The rook goes to b1, then to b7,
             and the queen mates on e6.
  Idea:      Both rook moves are quiet, and the first one prepares the second.
             The plan is the file, not a check, and the mate comes when the
             rook has done its work.
  Source:    Resource file, puzzle 14033, Hodgson-Koshy 1993. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 4 · The rook on the seventh `[C8 L28]`

```text
  Position:  White: Kg1, Qf3, Ra1, Re6, Bc1, Ng5, pawns a2, b2, c2, f2, g4,
             h2. Black: Kg8, Qd7, Ra8, Rh8, Bf8, Nc6, pawns a7, b7, c4, c7,
             d4, g7, h7. White to move.
  Line:      1.Re7 Qxe7 2.Qd5+ Qf7 3.Qxf7#. The rook goes to the seventh rank
             and is taken, and the queen mates on f7.
  Idea:      The first move is quiet and it puts the rook where the plan needs
             it. The queen then uses the squares the rook has opened. A quiet
             move that serves the plan is stronger than a check that does not.
  Source:    Resource file, puzzle 111, Saemisch-Reindermann 1927. FEN and line
             checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C2 L26]` The games named in the examples below; move orders follow the published score.
- `[C8 L28]` Transcript: the lecture on safer positional play, sent 10.12.2026. Its game, van Wely-Short, is given in spoken moves only and no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 14033 and 111). Each FEN and each line was run through python-chess.

