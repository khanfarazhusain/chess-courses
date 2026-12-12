# U066 · Blackburne's mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *gambit* → [U110](../part-06/U110-gambits.md); *bishop pair* → [U144](../part-08/U144-bishop-pair.md).

**Merges 2 source lessons:** C5 L206 *The Blackburne Mate*; C5 L207 *The Blackburne Pattern In My Own Games*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Bishop mates against the castled king

1. The knight and bishop share the work, one taking the escape squares, the other mating, and the other bishop helps by covering the square the first one needs; the bishops control the dark squares, one guarding the escapes, and the knight comes to g5 to attack the squares they need. The queen comes to h3 or h5, looking at the king's corner; a queen sacrifice there opens the diagonal for the bishop to strike through, and a sacrifice on h5 or h2 opens the file because his own pawn must take. A rook offer that attacks his queen gains the tempo you need. His own pawns block him, since he cannot move them back. The mate is short and brutal, two or three checks. `[C5 L206, C5 L207]`
2. He builds the position on purpose, choosing the opening for this mate, and it scores points in practice: the lecture says he wins many fast games with it. Know the pattern, not the opening: the Jerome Gambit is unsound, one of the worst openings, and the lecture shows the punishment, but you need no gambit to use the mate. `[C5 L207, C5 L206]`
3. Procedure: fix the bishop on the dark diagonal and control the dark squares round his king; find the bishop's mating square; bring queen and knight near his king, the queen on the file in front of his pawns; sacrifice (a queen sacrifice) to open the diagonal or file; drive the king with check; check his king has no flight, using his own pawns as walls; mate with the bishop beside his king. `[C5 L207, C5 L206]`
4. Use it when his king is castled short, his h-pawn has not moved or he has moved the pawns in front of the king, your bishops (the pair) have open diagonals pointing at his king, a knight covers two escapes, you can offer a rook with tempo, and in fast games where he has no time to defend. `[C5 L206, C5 L207]`
5. Limits: the mate is unsound when his king can step away from the diagonal, so count his squares before giving the queen; the plan fails when he can push the pawn in front of his king or trade one of your bishops, so watch for both before the sacrifice. `[C5 L206, C5 L207]`

## Examples

### Example 1 · The bishop mates on a3 `[C5 L206]`

```text
  Position:  White Kc1, Rd1, Rh1, Bc3, Nd2, pawns a2 b2 f2 g2 h2 e3 c4.
             Black Kg8, Rd3, Rd8, Bf5, Be7, pawns c6 a7 b7 c7 f7 g7 h7.
             Black to move.
             FEN 3r2k1/ppp1bppp/2p5/5b2/2P5/2BrP3/PP1N1PPP/2KR3R b
  Line:      1...Rxc3+ 2.bxc3 Ba3 mate.
  Idea:      The rook sacrifice pulls the pawn to c3. The bishop mates on
             a3, and his own pawns on b2 and c2 hold the king in.
  Source:    "Snappy finish", level 5 file, puzzle 341.
```

### Example 2 · The bishop mates on f1 `[C5 L206]`

```text
  Position:  White Kf1, Qc4, Ra1, Rh1, Bc1, Bf7, Nf3, pawns a2 b2 c2 d2
             g2 h2. Black Kd8, Qh5, Ra8, Re8, Bf6, Bc8, Nb8, pawns f4 a7
             b7 c7 g7 h7. Black to move.
             FEN rnbkr3/ppp2Bpp/5b2/7q/2Q2p2/5N2/PPPP2PP/R1B2K1R b
  Line:      1...Qxf3+ 2.gxf3 Bh3+ 3.Kf2 Bh4+ 4.Kg1 Re1+ 5.Qf1 Rxf1 mate.
  Idea:      The queen sacrifice drags the pawn away. Both bishops check,
             the rook cuts the first rank, and the last rook mates on f1.
  Source:    "Bishop pair", level 3 file, puzzle 107.
```

### Example 3 · The queen mates on h1 `[C5 L207]`

```text
  Position:  White Kg1, Qd4, Ra1, Re1, Nf1, Nh4, pawns e2 f2 a3 b4 c4 f4.
             Black Kg8, Qh3, Rh5, Nh2, Ne5, pawns a4 c7 g7 h7. Black to
             move.
             FEN 6k1/2p3pp/8/4n2r/pPPQ1P1N/P6q/4PP1n/R3RNK1 b
  Line:      1...Nhf3+ 2.exf3 Nxf3+ 3.Nxf3 Qh1 mate.
  Idea:      Two knight sacrifices clear the way. The queen mates on h1,
             and his own pieces block every square round the king.
  Source:    "Unblocking the h file", level 3 file, puzzle 208.
```

### Example 4 · The rook mates on h1 `[C5 L207]`

```text
  Position:  White Kg1, Qc3, Rd1, Rf2, Bb2, Bd3, Nd2, pawns g2 h2 f3 a4
             c4 e4 b5. Black Kg8, Qh6, Rf6, Rd8, Bb7, Ng3, Nd4, pawns f4
             c5 e5 a6 d6 g7 h7. Black to move.
             FEN 3r2k1/1b4pp/p2p1r1q/1Pp1p3/P1PnPp2/2QB1Pn1/1B1N1RPP/3R2K1 b
  Line:      1...Qxh2+ 2.Kxh2 Rh6+ 3.Kg1 Rh1 mate.
  Idea:      The queen sacrifice pulls the king to h2. The rook checks on
             h6, and the same rook mates on h1.
  Source:    "Smart finish", level 5 file, puzzle 330.
```


## Where each part comes from

- `[C5 L206]` Lecture on the Blackburne mate against the Jerome gambit, 12/9/2026. The examples are level 5 and level 3 puzzles; the Blackburne game is not in the files.
- `[C5 L207]` Lecture on the author's own games with the Blackburne pattern, 12/9/2026. The examples are level 3 and level 5 puzzles; the author's games are not in the files.

