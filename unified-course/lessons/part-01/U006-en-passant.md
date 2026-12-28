# U006 · En passant

*Part 1: The game and its rules*

**Builds on:** [U001](U001-glossary.md) First words: a glossary of every term in the course, [U003](U003-board.md) The board, the pieces and the starting position

**Terms met here before their full lesson** (their basic meaning is in [U001](U001-glossary.md), the glossary): *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *blockade* → [U168](../part-09/U168-passed-pawns.md).

**Merges 2 source lessons:** C1 L4 *En Passant*; C4 L77 *Take On A6 En Passant*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The en passant rule

1. En passant means "in passing" and exists only between pawns. The situation: your pawn is on your fifth rank (counted from your side, as in L2, so White's fifth is Black's fourth, and each player has his own fifth), and an enemy pawn still on its starting square advances two squares to land beside it, trying to slip past. You may capture as if it had moved one square: your pawn goes to the square it passed over (which must be empty: it almost always is, but check) and the enemy pawn is lifted off, though it never stood there. It is optional and expires: only on the move immediately after the double step, and any other move, even a king move, loses the right for the rest of the game, so watch for it at the moment of the double step, since most players miss it while thinking about something else. Not available when his pawn moved one square, did not come from its starting square, or your pawn is not on the fifth (a pawn on the sixth can never capture en passant). With two of your pawns on the fifth beside the double-stepping pawn, either may capture. It is the exception inside L2's "a pawn moves one way and captures another", and in openings it is routine: 1.e4 e6 2.e5 d5 3.exd6 in the French Advance is a normal developing move (P5, N14 territory once the dust settles). Limit: nothing here contradicts a notes id. `[C1 L4]`

## Karpov–Kolosowski: when to take en passant (course 4, lecture 77)

2. At move 23, after 22...a5, White chose 23.bxa6 en passant over 23.Bf1. The criterion is the a-file and the a8 rook: take when the a6 pawn can advance to a7 before a bishop blocks on c6, a rook on a4 supports it and White can meet ...Bc6 with Ng5 and Bxc6; decline when the bishop reaches c6 and wins the b5 pawn. En passant removes the a5 pawn, White's pawn landing on a6; the rook on a4 covers a6 and escorts it, 27.a7 forces the a8 rook to stay home and gives White a pawn on the seventh, and 28.Ra6 ties the rook to the defence. Count the defenders of a8: the c6 bishop and the e4 knight cover the entry squares, so 23...Bc6 24.Ng5 (deflecting the knight that guards c5 and b6) Nxg5 25.hxg5 and 26.Bxc6 trade them off. Declining with 23.Bf1 Bc6 attacks b5, which has no defender: White loses time and the a5 pawn stays. Limit: the capture is wrong when a bishop or knight can blockade a6 and no rook supports the pawn; then the b5 pawn is better kept as a cramping pawn. `[C4 L77]`

## Examples

### Example 1 · the classic en passant capture (schematic) `[C1 L4]`

```text
  Position:  White pawn e5; black pawn d7, black to move.
  Line:      1...d5 2.exd6 e.p. The black pawn lands on d5 beside the white
             pawn; White's pawn goes to d6, the square the black pawn skipped,
             and the black pawn is removed from d5.
  Idea:      The pawn never stood on d6, yet it is captured as if it had. Only
             this move in chess captures a man that is not on the square you
             move to.
  Source:    en passant lesson, schematic
```

### Example 2 · the same shape without the right (schematic) `[C1 L4]`

```text
  Position:  White pawn e5; black pawn d6, black to move.
  Line:      1...d5 and there is no en passant: the pawn had already left d7,
             so it moved one square from d6, not two from its starting square.
             The position is a normal pawn confrontation (L2).
  Idea:      The rule is about the DOUBLE STEP, not about the square the pawn
             ends up on. Same two pawns, same file, no right to capture.
```

### Example 3 · bxa6 and the a7 pawn `[C4 L77]`

```text
  Position:  White Kg1, Qa3, Ra4, Rc1, Bg2, Nf3, Nf4, pawns a2, b5, d4, e3,
             f2, g3, h4; Black Kg8, Qf6, Rc7, Rd8, Ba8, Nd7, Ne4, pawns a5,
             b6, c5, e6, f5, g7, h7; White to move, 35 points each.
  Line:      bxa6 Bc6 Ng5 Nxg5 hxg5 Qf7 Bxc6 Rxc6 a7 Ra8 Ra6
  Idea:      White took en passant; the a6 pawn reached a7, drove the a8
             rook, and the rook on a4 escorted it.
  Source:    Anatoly Karpov v Pawel Kolosowski, Koszalin simultaneous 1997,
             1-0
```

### Example 4 · Bf1 declines the pawn `[C4 L77]`

```text
  Position:  same as Example 1, White to move.
  Line:      Bf1 Bc6
  Idea:      White declined; Black's bishop reached c6 and attacked the loose
             b5 pawn, and the a5 pawn stayed on a5.
  Source:    Anatoly Karpov v Pawel Kolosowski, Koszalin simultaneous 1997,
             1-0 (variation 23.Bf1)
```


## Where each part comes from

- `[C1 L4]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the en passant lesson. Sent 2026-12-07.
- `[C4 L77]` Anatoly Karpov against Pawel Kolosowski, Koszalin simultaneous 1997, 1-0. Black's Stonewall left the a-pawn backward; 22...a5 offered it to White's b5 pawn.

