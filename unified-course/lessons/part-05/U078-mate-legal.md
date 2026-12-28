# U078 · Legal's trap and Legal's mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U032](../part-04/U032-pin-defence.md) Defending against pins: the pinned piece defends nothing, illusory and self-pins, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](U059-mating-net.md) Building the mating net: take the escape squares

**Merges 2 source lessons:** C5 L109 *Legal'S Trap*; C5 L228 *Legal'S Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Legal's mate

1. The trap is old: Legal played it in 1750 and it still works. His pin is relative: the pinned knight may still move (the knight is pinned, so it is not dead), so examine the pinned piece and ask what it can still do; be rebellious against a pin. The knight goes to e5 (taking a pawn and offering the queen), and the answer to his capture is a queen sacrifice (the queen is given for two checks, buying the mating attack): his capture opens your lines, the queen leaving the diagonal so the bishop sees f7; the bishop check on f7 drives the king to e7, and the knight mates on d5 (the second knight and the bishop take the escape squares). The mate is pure: each attacking piece covers one square, none covers two. One in a hundred: the move rarely works and you must check it every time; the lesson is awareness: keep the option open and calculate it. `[C5 L109, C5 L228]`
2. Procedure: note the pin on your knight (when his bishop pins it on f6, look at e5 and at his f7 square), find the knight sacrifice on e5 and the check the pin does not stop; give the queen, not the knight, and give the bishop check on f7; if he takes the queen calculate the mate and check each square round his king once (when the mate is pure, count the squares); if he does not take, keep the piece you won (and when the trap fails keep the extra pawn); mate with the knight. Count the checks after the sacrifice and keep a knight ready for d5 or f7. Use it when his king must move to e7 (look for the knight check), your knight is pinned by a bishop, his king has not castled, two knights can reach his king, and in fast games against a careless pin. `[C5 L109, C5 L228]`
3. Limits: the sacrifice loses when his king has a flight square (count his king's squares before giving the queen) or when his queen can take the knight with check; count his replies. `[C5 L109, C5 L228]`

## Examples

### Example 1 · The queen takes on f1 `[C5 L109]`

```text
  Position:  White Qe6, Nf5, Rf1, Kg1, pawns a4 b4 e4 c3 f2 h2. Black Rd8, Bf8,
             Kh8, Qd3, pawns a7 b7 g7 c6 f6 f3. Black to move.
             FEN 3r1b1k/pp4p1/2p1Qp2/5N2/PP2P3/2Pq1p2/5P1P/5RK1
  Line:      1...Qxf1+ 2.Kxf1 Rd1 and the f3 pawn keeps the net closed, so the
             mate follows.
  Idea:      The queen takes the rook and gives herself up, and the rook and the
             f3 pawn then mate the white king.
  Source:    "Blumenfeld v Alekhine", level 1 file, puzzle 402.
```

### Example 2 · The queen takes on h2 `[C5 L109]`

```text
  Position:  White Be5, Bc2, Qe2, Rd1, Rg1, Kh1, pawns c5 b4 e3 f3 a2 f2 h2.
             Black Re8, Kg8, Bd7, Rf6, Qh5, pawns a7 b7 g7 h7 c6 d5 f4. Black
             to move.
             FEN 4r1k1/pp1b2pp/2p2r2/2PpB2q/1P3p2/4PP2/P1B1QP1P/3R2RK
  Line:      1...Qxh2+ 2.Kxh2 Rh6+ 3.Kg2 Bh3+ 4.Kh1 Bf1 mate.
  Idea:      The queen sacrifice pulls the king to h2, and the rook and the two
             bishops then cover every square round him.
  Source:    "Burn v Teichmann", level 1 file, puzzle 410.
```

### Example 3 · The knight mates on d5 `[C5 L228]`

```text
  Position:  White Ke1, Ra1, Rh1, Bc1, Bf7, Nc3, Ne5, pawns a2 b2 c2 d2 f2
             g2 h2 e4. Black Ke7, Qd8, Ra8, Rh8, Bd1, Bf8, Nb8, Ng8, pawns
             d6 g6 a7 b7 c7 h7. White to move.
             FEN rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R
  Line:      1.Nd5 mate.
  Idea:      The queen was given on d1 to open the position. The bishop on
             f7 and the knight on e5 take the squares, and the second
             knight mates on d5.
  Source:    Legal v Saint Brie, Paris 1750, 1-0. Moves replayed.
```

- Example 2 - The Knight Mates On F7 `[C5 L228]` is the same position and line as U069 Example 1 ([U069](U069-mate-corner.md)).

## Where each part comes from

- `[C5 L109]` Lecture on the oldest pin trap, 12/9/2026. The examples are level 1 puzzles; the lecture's game is not in the files.
- `[C5 L228]` Lecture on Legal's mate, 12/9/2026. The first example is the game Legal against Saint Brie, Paris 1750; the second is a level 9 puzzle.

