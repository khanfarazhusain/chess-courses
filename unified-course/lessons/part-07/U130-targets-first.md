# U130 · Targets before moves; dream the final position first

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](../part-04/U026-what-tactic.md) What a tactic is, and why tactics decide games, [U039](../part-04/U039-remove-guard.md) Removing the defender (removing the guard), [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U129](U129-downsides.md) Downsides and the differential: match his faults to your strengths

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *bad bishop* → [U145](../part-08/U145-bad-bishop.md); *good bishop* → [U145](../part-08/U145-bad-bishop.md); *pawn majority* → [U170](../part-09/U170-majorities.md).

**Merges 3 source lessons:** C5 L37 *Dream The Final Position First*; C8 L24 *Build The Position, Then Calculate*; C13 L1 *Targets Before Moves*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Work backwards from the dream (course 5, lecture 37)

1. A combination is easier to find from the end: picture the mate, then find the moves that reach it. The dream need not be legal (you may imagine pieces off the board to see what the mate would need), and it gives your calculation a target; without a target the lines wander. Name the square the dream needs (if the mate needs f7, the plan is to clear f7); a clearing move is often a sacrifice, since removing the guard is the price of the dream. The dream must survive his best answer, so test it against his best defence, not his careless one, before you play the first move; it is a tool, not a prediction, and if the picture cannot be reached go back to the survey. Describe the final picture in one sentence before you calculate and say which square must be cleared and by what. Procedure: picture the mating position and name the mating square, list what stands in the way of that square, find the move that removes the obstacle even at a cost, check his best reply still loses. Use it when the checks lead nowhere (work backwards from the mate), a defender sits on the mating square (look for the sacrifice on it), you imagine a piece away (note the square it frees), the dream fails (return to the survey of downsides). Limit: a dream can blind you to a simpler win; if the picture needs three sacrifices that do not force, the material win is the better choice. `[C5 L37]`

## A combination needs a good position under it (course 8, lecture 24)

2. A combination needs a good position under it; Fischer said it in one line: tactics flow from superior positions. Build the advantage first (better pieces, a weak square, a good bishop against a bad one, a pawn majority); the signal to calculate is a downside in the opponent's position (a loose piece, a king that must defend, a weak square); when your pieces are already placed well, calculation pays and before that it costs time. A quiet positional move can be better than a forcing line because it keeps the advantage; the Petrosian game shows the order: a solid opening, small gains, and only then a forced mate. Ask what your worst piece needs and improve it with a quiet move, watch the opponent's downsides, and when every piece is placed well list the forcing moves; calculate the forcing line only from a real advantage and if the line is unclear take the quiet move that keeps the advantage. Tips: build first, calculate second; a king that defends a piece is a target; a good bishop against a bad bishop is an advantage to keep; nothing announces a combination in a real game. Use it when your pieces are placed (look for the forcing move), your pieces are passive (improve one, do not force), the opponent's king must defend (look for the tactic), a combination is unclear (keep the advantage with a quiet move). Limit: the advice can become an excuse to avoid calculation; a player who always improves first can miss the moment when the advantage is already there, and a good position is lost by one slow move; the transcript calls the combination the celebration of the advantage, not a substitute for it; the hard part is judging when the position is good enough. `[C8 L24]`

## Start from the target (course 13, lecture 1)

3. Start from the target, not from the move: a combination needs a target that already exists on the board, so name the target before you name a move. Three kinds of target exist: a piece with no attackers and no defenders, a piece with the same number of attackers and defenders, and an open line to the king; look for these three and not for a list of forcing moves. Equal counts are enough: one attacker and one defender, or two and two, leave the piece one move away from hanging, because one added attacker or one removed defender wins it; the size of the two numbers does not matter, so a one-to-one piece is as loose as a zero-to-zero piece. Ask what must be true for material to be won in this position: the conditions you name are targets. Tip the balance one of two ways: add an attacker or remove a defender; add only when the new attacker arrives with a threat, otherwise the owner moves the defended piece away and the added attacker gains nothing. A target list finds quiet moves: a search that starts with checks, captures and threats never reaches a quiet retreat, while a search that starts with two loose pieces reaches it at once. Procedure: list every piece with no defender, count the attackers and defenders of every attacked piece, mark the pieces where the two counts are equal, ask whether one move attacks two marked pieces at once, if none exists look for a move that removes a defender (that move needs no slow buildup), check the opponent's best answer to the move you chose, then play it. Tips: counting attackers is faster than calculating a line and often enough; keep quiet moves in the list while the targets are still on the board; a long list of forcing moves with no result means the list has no order. Use it when a position looks tactical (count defenders before you calculate), one move can hit two pieces that have no defender (look for it first, even when it is a retreat), a defended piece is attacked once (try to remove the defender rather than add a second attacker), you review your own game (ask whether the idea could have been found before you knew the answer). Limit: target hunting is the wrong tool inside a forcing sequence, where the king is already the target and each move is a check; in a mating attack the order of the checks is the calculation and stopping to count defenders costs time; use the counts to find the start of a combination, not to replace the calculation that follows it. `[C13 L1]`

## Examples

### Example 1 · The h-file dream `[C5 L37]`

```text
  Position:  White Kg1, Qh4, Rd4, Ra1, Bf6, Bg2, pawns e4 b3 g3 a2 f2 h2.
             Black Kh7, Qc2, Ra8, Rf8, Bb7, Na6, pawns a7 f7 b6 e6 g6 h6.
             White to move.
             FEN r4r2/pb3p1k/np2pBpp/8/3RP2Q/1P4P1/P1q2PBP/R5K1
  Line:      1.e5 Bxg2 2.Qxh6+ Kxh6 3.Rh4 mate.
  Idea:      The dream is the queen on h6 with the rook arriving on h4, and
             the pawn move invites the bishop to leave.
  Source:    "Black overlooks something", level 7 file, puzzle 235.
```

### Example 2 · The knight on f7 `[C5 L37]`

```text
  Position:  White Kg1, Qe2, Ra1, Rf1, Bf4, Bd3, Ne5, Nf3, pawns c4 d4 a2 b2
             f2 g2 h2. Black Kg8, Qd8, Ra8, Re8, Bb7, Be7, Nd7, Nf6, pawns
             a7 g7 h7 b6 e6 c5 f5. White to move.
             FEN r2qr1k1/pb1nb1pp/1p2pn2/2p1Np2/2PP1B2/3B1N2/PP2QPPP/R4RK1
  Line:      1.Nf7 Kxf7 2.Qxe6+ Kg6 3.g4 Be4 4.Nh4 mate. If 2...Kxe6 then
             3.Ng5 mate.
  Idea:      The dream is the king pulled to g6 with the knight arriving on
             h4; the first sacrifice starts the walk.
  Source:    "Alekhine Blindfold (!) Display", level 9 file, puzzle 78.
```

### Example 3 · The quiet queen on f6 `[C8 L24]`

```text
  Position:  White: Kh2, Qa1, Rf2, Bc6, Bh6, pawns d5, e4, g2, h3. Black: Kg8,
             Qc7, Rb8, Bd3, Ba5, pawns d6, g6, h7. White to move.
  Line:      1.Qf6 Qe7 2.Qxe7 Bc3 3.Rf8+ Rxf8 4.Qxf8#. The queen offers a
             trade, takes the black queen, and the rook is given on f8.
  Idea:      White's pieces are already active, so a queen move is enough to
             start the forcing sequence. The combination is short because the
             position was already good. Build first, and the finish is easy.
  Source:    Resource file, puzzle 510, Karjakin-Shirov 2002. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 4 · The knight check on f7 `[C8 L24]`

```text
  Position:  White: Kh1, Qh4, Rb1, Bb3, Ng5, Nh5, pawns a2, c3, g2, h2.
             Black: Kh8, Qd3, Rd8, Rf8, Bg4, Ne5, pawns a6, b7, d6, e2, f7,
             h7. White to move.
  Line:      1.Nxf7+ Rxf7 2.Qxd8+ Rf8 3.Qxf8#. The knight takes on f7 with
             check, the rook takes it, and the queen takes the rook on d8 and
             mates on f8.
  Idea:      The first check takes a pawn and pulls the rook off f8, and the
             queen then reaches d8. Each move is forced, and the attack was in
             place before the calculation started.
  Source:    Resource file, puzzle 10387, Kasparov-Magerramov 1982. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 5 · Two loose bishops `[C13 L1]`

```text
  Position:  White: Kg1, Ra1, Bf4, Bd3, pawns a2, b2, f2, g2, h2. Black: Kg8,
             Ng7, Ba6, pawns a7, b7, d5, f7. The black bishop on a6 attacks d3,
             and White has no pawn on c2 or on g3, so neither bishop has a
             defender. Black to move.
  Line:      1...Ne6. The knight attacks the bishop on f4, and the bishop on a6
             already attacks the bishop on d3. Both bishops are attacked and
             neither is defended, so White saves one and Black wins the other.
             White cannot take the knight, because the d5 pawn defends it.
  Idea:      Find the loose pieces first, then look for one move that attacks
             two of them at once.
  Source:    Schematic, built to match the second puzzle of the lecture; the
             lecture names the loose bishops, the knight and its landing square.
```

### Example 6 · The queen retreat `[C13 L1]`

```text
  Position:  Christiansen - Karpov, Wijk aan Zee 1993. The moves 1.d4 Nf6 2.c4
             e6 3.Nf3 b6 4.a3 Ba6 5.Qc2 Bb7 6.Nc3 c5 7.e4 cxd4 8.Nxd4 Nc6
             9.Nxc6 Bxc6 10.Bf4 Nh5 11.Be3 Bd6 leave White with two targets:
             the knight on h5 and the bishop on d6, neither of them defended.
             White to move.
  Line:      12.Qd1, and Black resigned. The queen attacks both targets from
             d1, so Black cannot save both pieces. A search for checks and
             captures does not produce a queen retreat to its own first square.
  Idea:      A quiet move becomes natural once the two targets are named, and it
             stays invisible when the search starts with forcing moves.
  Source:    Chessgames.com game 1069116 and the chess.com article "The Tactic
             That Catches World Champions"; the move order agrees in both.
```


## Where each part comes from

- `[C5 L37]` Lecture on imagination and reverse engineering (Alekhine blindfold, 1916), 12/9/2026. The examples are level 7 and level 9 puzzles.
- `[C8 L24]` Transcript: the lecture on rewarding calculations in real games, sent 10.12.2026. Its game, Petrosian-Pachman 1961, is given in spoken moves only and no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 510 and 10387). Each FEN and each line was run through python-chess.
- `[C13 L1]` One YouTube lecture on calculation by a candidate master (video bSpssu1Ro98). Example 2 follows the published game exactly; Example 1 is a schematic.

