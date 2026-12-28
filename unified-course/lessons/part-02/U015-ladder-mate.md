# U015 · Two major pieces: the ladder (lawnmower) mate

*Part 2: First checkmates*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U012](../part-01/U012-stalemate-rule.md) Stalemate and how not to throw away a win

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *escape square* → [U059](../part-05/U059-mating-net.md); *common square* → [U126](../part-07/U126-common-squares.md).

**Merges 4 source lessons:** C1 L16 *Two Major Pieces Mate: The Ladder*; C5 L225 *The Lawnmower Mate*; C5 L226 *The Lawnmower In Practice*; C5 L227 *The Lawnmower With A Bishop*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The ladder: two heavy pieces mate alone

1. Queen and rook, two queens or two rooks mate a lone king on their own, the easiest mate in chess and the one the lecture recommends to beginners first; your king does not help and stays home. The method is alternation (the mowing): one piece cuts a line, on the rank in front of him, from the side he cannot cross, the other checks on the line his king is on, he can only retreat one line, and the cutter moves up to cut again, each check taking a rank and the squares taken one by one; the second piece covers the line so he cannot run past. Ladder drill: cut with the piece that is not checking, check with the other, after every retreat move the cutter one line closer: two pieces on neighbouring lines walking down the board. The pieces protect each other: the checking piece is defended by the one holding the line, so the king can never take it, and when the king turns on the free piece, save it by a check with the other or by moving it far away. With two rooks the rule bends: a rook protecting its brother cannot also check, so the free rook must go wide rather than hug the king (the lecture's Rb1?? loses the rook; Rd7 keeps everything). Keep both pieces defended at all times: that single rule makes the mate unlosable, and an undefended major piece is the only way it becomes a draw. You choose the edge he dies on (the lecture ends the same position on the a-file and on the eighth rank): pick the one with fewer escape squares. If he is already on the edge, do not drive: build the wall on the next line in, line the two pieces up and mate, one piece guarding the escape squares and the other the hunter; with queen and rook prefer the queen as hunter near the edge, since she covers more escape squares and the rook covers the line behind her. Three cautions: do not stalemate (L11), count his squares before the final move because the ladder can overshoot into stalemate, keep inside the fifty moves, and do not lose a major piece; if one goes, you are back in L12/L13 (queen) or L14/L15 (rook) territory, not lost. Limit: L12-L15 are the one-piece versions of the same three jobs (hunter, guard, helper). `[C1 L16]`

## The ladder in the middlegame

2. The ladder is not only for simple endings: it works in the middlegame, so make it a habit to look for two heavy pieces (two rooks, or rook and queen) near his king, lined up on the same rank or file; use it when his king is in the open with no pieces to block, when you have the two heavy pieces near him, and when you need a safe technique: one piece on the rank in front of him, the second behind it, check and take the next rank, mate on the edge. His resources matter: a queen check or a block can break it, and a ladder that ignores his checks is not a ladder, so before the first move look at his checks, count which of his pieces can block or take one of yours, and calculate his best defence (the lecture repeats this). Take the defensive pawn first, with check when you can, because it guards the king's square (when his king is behind a pawn). Choose the right check: one leaves him a defensive square and another takes it away (when his queen guards a square, or his defence depends on one square), so drive his queen to the edge where she cannot defend, and once his pieces no longer share the common square the ladder runs and two heavy pieces finish the king. His king may believe he is safe behind pawns, an illusion: rook and queen cut the ranks, one queen check on the edge starts the mate, a bishop covering the square the king needs makes it faster (same pattern), and the rook mates on the edge with no escape left. Check every check first, as the lecture says, since the forcing move shows the way, and confirm his replies after the mate; checks may be few. Limits: the ladder fails when his piece can block or take one of the two; and a check that pushes the king toward safety is bad, so choose the check that takes a square away. `[C5 L225, C5 L226, C5 L227]`

## Examples

### Example 1 · queen and rook, mate on the eighth (schematic) `[C1 L16]`

```text
  Position:  White Qg6 and Ra1; black Kh8. White to move.
  Line:      1.Ra8#. The rook checks along the eighth rank and the queen on g6
             covers g7 and h7.
  Idea:      The queen is the guard, the rook the hunter - one line each and
             the corner is closed. Note that our king is not on the board in
             any useful sense: two major pieces mate without him.
  Source:    two-major-pieces lesson, schematic
```

### Example 2 · two rooks, the last step of the ladder (schematic) `[C1 L16]`

```text
  Position:  White Ra2 and Rb3; black Kc1. White to move.
  Line:      1.Rb1#. The rook on b1 checks along the first rank; Ra2 covers
             c2 and d2, and the edge covers the rest.
  Idea:      Two rooks one line apart are the whole ladder: the far rook cuts,
             the near rook checks. Every escape square is a line one of them
             already holds.
  Source:    two-major-pieces lesson, schematic
```

### Example 3 · The rook mates on h8 `[C5 L225]`

```text
  Position:  White Kg2, Rd7, Rh7, pawns f2 h2 b3 f3. Black Kf8, Ra2, Rc8,
             pawns h5 f6. White to move.
             FEN 2r2k2/3R3R/5p2/7p/8/1P3P2/r4PKP/8
  Line:      1.Rh8 mate.
  Idea:      Both rooks stand on the seventh rank. The mate comes on h8,
             and his own rook and pawn take the king's squares.
  Source:    Rubinstein v Berger, Karlsbad 1907, 1-0. Moves replayed.
```

### Example 4 · The rook mates on g6 `[C5 L225]`

```text
  Position:  White Kg3, Qc8, Rg2, Rg6, pawns c2 c3 d4 f4. Black Kf7, Qb1,
             Rh5, Rh8, pawns d5 f5 a7 b7 g7. White to move.
             FEN 2Q4r/pp3kp1/6R1/3p1p1r/3P1P2/2P3K1/2P3R1/1q6
  Line:      1.Qd7+ Kxg6 2.Kf2+ Kf6 3.Qxg7+ Ke6 4.Rg6 mate.
  Idea:      Both rooks work on the sixth and seventh ranks. The queen
             checks until the rook mates on g6.
  Source:    "Heavyweight KO", level 9 file, puzzle 242.
```

### Example 5 · The rook mates on h1 `[C5 L226]`

```text
  Position:  White Kg1, Qc3, Rd1, Rf2, Bb2, Bd3, Nd2, pawns a4 b5 c4 e4
             f3 g2 h2. Black Kg8, Qh6, Rd8, Rf6, Bb7, Nd4, Ng3, pawns a6
             c5 d6 e5 f4 g7 h7. Black to move.
             FEN 3r2k1/1b4pp/p2p1r1q/1Pp1p3/P1PnPp2/2QB1Pn1/1B1N1RPP/3R2K1
  Line:      1...Qxh2+ 2.Kxh2 Rh6+ 3.Kg1 Rh1 mate.
  Idea:      The queen sacrifice pulls the king to h2. The rook checks on
             h6, and the same rook mates on h1.
  Source:    "Smart finish", level 5 file, puzzle 330.
```

### Example 6 · The bishop mates on a3 `[C5 L226]`

```text
  Position:  White Bc3, Nd2, Kc1, Rd1, Rh1, pawns c4 e3 a2 b2 f2 g2 h2. Black
             Rd8, Kg8, Be7, Bf5, Rd3, pawns a7 b7 c7 f7 g7 h7 c6. Black to move.
             FEN 3r2k1/ppp1bppp/2p5/5b2/2P5/2BrP3/PP1N1PPP/2KR3R
  Line:      1...Rxc3+ 2.bxc3 Ba3 mate.
  Idea:      The rook sacrifice pulls the pawn to c3. The bishop mates on
             a3, and his own pawns on b2 and c2 hold the king in.
  Source:    "Snappy finish", level 5 file, puzzle 341.
```

### Example 7 · The bishop takes the king's squares `[C5 L227]`

```text
  Position:  White Kh1, Qh6, Rg1, Rg3, Bd3, Nf3, pawns a2 f2 h2 f5 g7.
             Black Kg8, Qd6, Rf7, Rd8, Bb6, Na5, pawns b4 c5 e5 a7 h7.
             White to move.
             FEN 3r2k1/p4rPp/1b1q3Q/n1p1pP2/1p6/3B1NR1/P4P1P/6RK
  Line:      1.Qxh7+ Kxh7 2.f6+ Kg8 3.Bh7+ Kxh7 4.Rh3+ Kg8 5.Rh8 mate.
  Idea:      The bishop does the knight's work. The queen sacrifice pulls
             the king out, and the rook mates on the h-file.
  Source:    "Must be a quick finish here??", level 9 file, puzzle 41.
```

### Example 8 · The rook mates on h8 `[C5 L227]`

```text
  Position:  White Kh1, Qg5, Rd1, Rh4, Bg2, pawns h2 g3 b4 e5 f6. Black
             Kh7, Qf5, Rb3, Rd8, Be8, pawns a4 d5 h5 g6 a7 f7. White to
             move.
             FEN 3rb3/p4p1k/5Pp1/3pPqQp/pP5R/1r4P1/6BP/3R3K
  Line:      1.Rxh5+ Kg8 2.Rh8+ Kxh8 3.Qh6+ Kg8 4.Qg7 mate.
  Idea:      The rook sacrifice clears the h-file. The queen mates on g7,
             and her own pawn on f6 guards that square.
  Source:    "Rahmann v Saeed", level 5 file, puzzle 461.
```


## Where each part comes from

- `[C1 L16]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the two-major-pieces checkmate lesson. Sent 2026-12-07.
- `[C5 L225]` Lecture on the lawnmower mate, also called the ladder mate, 12/9/2026. The first example is Rubinstein against Berger, Carlsbad 1907; the second is a level 9 puzzle.
- `[C5 L226]` Lecture on a lawnmower mate in practice, 12/9/2026. The examples are level 5 puzzles; the lecture's game is not in the files.
- `[C5 L227]` Lecture on a lawnmower mate with a bishop's help, 12/9/2026. The examples are level 9 and level 5 puzzles; the lecture's game is not in the files.

