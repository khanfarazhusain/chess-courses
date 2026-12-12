# U019 · Piece values and the point system

*Part 3: Material, safety and forcing moves*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U012](../part-01/U012-stalemate-rule.md) Stalemate and how not to throw away a win

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *double attack* → [U027](../part-04/U027-double-attack.md); *fork* → [U028](../part-04/U028-fork.md); *skewer* → [U034](../part-04/U034-skewer.md); *discovered attack* → [U036](../part-04/U036-discovered.md); *under-promotion* → [U053](../part-04/U053-underpromotion.md); *bishop pair* → [U144](../part-08/U144-bishop-pair.md); *open file* → [U148](../part-08/U148-rook-files.md); *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *passed pawn* → [U168](../part-09/U168-passed-pawns.md); *key square* → [U209](../part-12/U209-key-squares.md).

**Merges 3 source lessons:** C1 L18 *Piece Values - And Why They Are Only A Reference*; C5 L2 *The Point System*; C3 L1 *The Board As Lines Of Force*

## Key rules

- Where the numbers come from. `[C1 L18]`
- The rook is the only piece that does not care where it stands. `[C1 L18]`
- How to count a position. `[C1 L18]`
- The numbers are a reference, not a verdict. `[C1 L18]`
- When you trade, trade up. `[C1 L18]`
- The standard table is 1, 3, 3, 5, 9. `[C5 L2]`
- The table measures mobility from the centre. `[C5 L2]`
- The king has no number. `[C5 L2]`
- A pawn gains value as it advances. `[C5 L2]`
- An exchange is counted as a difference. `[C5 L2]`
- Sources disagree about the queen (9 or 10). `[C5 L2]`
- Every square lies on four lines. `[C3 L1]`
- A line runs only as far as its first blocker. `[C3 L1]`
- A piece is worth the sum of its usable lines. `[C3 L1]`
- Centralise by intersection, not by habit. `[C3 L1]`
- Two lines through one square make a double attack. `[C3 L1]`

## The concept, point by point

1. WHERE THE NUMBERS COME FROM: roughly, a piece is worth what it controls from the centre of the board. Queen 27 squares -> 9; rook 14 -> 5; bishop 13 -> 3; knight 8 -> 3; pawn 1; king has no price, because losing him loses the game (theorists like to say "about 4" as a curiosity). `[C1 L18]`
2. THE ROOK IS THE ONLY PIECE THAT DOES NOT CARE WHERE IT STANDS: 14 squares from the centre, 14 on the edge, 14 in the corner. It is worth 5 wherever you put it, which is why rook activity is about files and ranks, not about distance from the middle (R22 [→U148]-R26 [→U148]). `[C1 L18]`
3. THE BISHOP HALVES at the edge: 13 in the centre, 7 on the rim. The knight falls 8 -> 6 -> 2. Both are worth 3 anyway, and the lecture explains why: the knight jumps and it covers both colours, so its eight squares are worth as much as the bishop's thirteen (L8 [→U009], N13 [→U141]). `[C1 L18]`
4. HOW TO COUNT A POSITION: ignore the kings, cancel equal pieces, add what is left. Two bishops each and 5 pawns against 4: White is +1. A knight against nothing with 4 pawns against 3: Black +3 and White +1, so White is -2. `[C1 L18]`
5. THE NUMBERS ARE A REFERENCE, NOT A VERDICT. A pawn one square from promotion is not worth 1; three pawns for a bishop is equal on paper and usually not equal on the board; king and knight against a bare king is a DRAW despite +3 (L12 [→U013]); a piece given away for mate is worth nothing at all. `[C1 L18]`
6. WHEN YOU TRADE, TRADE UP: give a smaller piece for a bigger one - bishop for rook, rook for queen. And expect the opponent to be offering a pawn for a knight, or a piece for a mate, rather than a fair trade. `[C1 L18]`
7. THE LEAF SCORE PUTS SMALL EXACT NUMBERS ON THE 1-3-5-9 ARITHMETIC, and that is what a real evaluation is made of: a bishop is 3.25, the bishop pair adds +0.5, and a structure damaged in front of a castled king costs -0.25 to -0.5 (L54 [→U144], L32 [→U161], L94 [→U167]). The king-safety term is not linear: one or two attackers aimed at the ring are usually worth nothing, and the third is the cliff where the position falls. Passed pawns scale too: about half a pawn on the fifth rank, and on the sixth or seventh they are worth close to a rook, not a pawn (L44 [→U168], L93 [→U168]). Use these numbers at the leaf of a calculation, never instead of looking at the position. `[C1 L18]`
8. THE STANDARD TABLE IS 1, 3, 3, 5, 9. A pawn is 1, a knight 3, a bishop 3, a rook 5 and a queen 9. `[C5 L2]`
9. THE TABLE MEASURES MOBILITY FROM THE CENTRE. A central knight attacks eight squares; a bishop reaches far but on one colour only; a rook works on both colours; the queen does both jobs. `[C5 L2]`
10. THE KING HAS NO NUMBER. Mate ends the game, so a player who mates with few pieces left has won. `[C5 L2]`
11. A PAWN GAINS VALUE AS IT ADVANCES. On the seventh rank it is worth more than one point, and at the eighth it becomes a queen, rook, bishop or knight; it cannot become a king or a pawn. `[C5 L2]`
12. AN EXCHANGE IS COUNTED AS A DIFFERENCE. A rook for a bishop is plus two for the side with the rook; a queen for a rook is plus four. `[C5 L2]`
13. SOURCES DISAGREE ABOUT THE QUEEN (9 OR 10). Use one table for the whole game so your count stays comparable. `[C5 L2]`
14. EVERY SQUARE LIES ON FOUR LINES: one file, one rank and two diagonals. Count those four before you judge what a piece is worth on that square. `[C3 L1]`
15. A LINE RUNS ONLY AS FAR AS ITS FIRST BLOCKER. Measure a bishop by the squares it reaches before a pawn, not by the length of the diagonal it stands on. `[C3 L1]`
16. A PIECE IS WORTH THE SUM OF ITS USABLE LINES. A rook on an open file reaches eight squares; the same rook behind its own pawn reaches none. `[C3 L1]`
17. CENTRALISE BY INTERSECTION, NOT BY HABIT. A central square is good when the piece's lines cross enemy targets; a central square facing two closed files is a posting with no work. `[C3 L1]`
18. A PAWN MOVE OPENS ONE LINE AND CLOSES ANOTHER, for both sides. Before the move, count the squares each side gains and each side loses. `[C3 L1]`
19. TWO LINES THROUGH ONE SQUARE MAKE A DOUBLE ATTACK. A fork, a skewer and a discovered attack all need the piece to stand where two of its lines meet two targets. `[C3 L1]`

## When to use it

1. Learn 1-3-5-9 as the arithmetic, then immediately learn the exceptions that matter: passed pawns (P9 [→U168]), the bishop pair (B18 [→U144]), rook and pawn endings (R25 [→U218]), and mating material (L12 [→U013]-L16 [→U015]). `[C1 L18]`
2. Count only when the position is quiet. In a position with checks, pins and loose men the count is the last thing to look at, not the first (L19 [→U022]). `[C1 L18]`
3. Use the board-value idea as a positional tool, not just an exchange tool: a rook on an open file and a bishop on a long diagonal are "worth more than 5 and 3" in exactly the way the lecture describes. `[C1 L18]`
4. Remember both directions of the relativity: your extra knight may be worthless (wrong colour squares, no entry squares - N13 [→U141], N16 [→U142]) and your extra pawn may be the whole game (P9 [→U168]). `[C1 L18]`
5. Before every capture, count both sides with the same table. `[C5 L2]`
6. When a pawn reaches the seventh rank, count it as a piece. `[C5 L2]`
7. When the mate is on the board, stop counting material. `[C5 L2]`
8. When you promote, check under-promotion: a knight can win where a queen gives stalemate. `[C5 L2]`
9. When you place a bishop or a rook, count the squares its lines reach before the first blocker; choose the square that adds squares, not the square that looks central. `[C3 L1]`
10. When you consider a pawn move, list the squares it opens and the squares it closes for both sides; if the opponent gains more, do not play it. `[C3 L1]`
11. When a bishop's diagonal ends near your king, count the pawn moves that can open it, then block it with a piece or trade that bishop off. `[C3 L1]`
12. When two enemy pieces stand on one line through a square you can reach, look for the fork, skewer or discovered attack before anything else. `[C3 L1]`

## Limits, exceptions and contrary cases

1. None. G33 [→U021] says the same numbers ("3-5-9 is fine") and adds the exception that two minor pieces beat a rook and a pawn; G34 [→U021] adds that three minor pieces beat a queen. Both are this lesson taken one step further. `[C1 L18]`
2. The table says nothing about where the pieces stand. A rook with no open file is worth less than five, and a bishop behind its own pawns is worth less than three. Count first, then look at the squares. `[C5 L2]`
3. Lines are geometry, not evaluation. A bishop with a nine-square diagonal aimed at nothing is worth less than a knight that covers one key square, and three good lines do not stop a tactic against the piece holding them. In a locked French centre the light-squared bishop keeps a long diagonal that never opens, and counting its squares tells you nothing until a pawn moves. `[C3 L1]`

## Examples

### Example 1 · counting a real position (schematic) `[C1 L18]`

```text
  Position:  kings and both bishops cancelled; White has 5 pawns, Black 4.
  Line:      White +1. In the lecture's second position, Black has a knight
             White does not (+3 to Black) and White has one pawn more (+1), so
             White stands -2.
  Idea:      Cancelling is what makes the count fast: identical men on both
             sides never enter the arithmetic.
  Source:    module part 2, schematic
```

### Example 2 · the reference failing on purpose (schematic) `[C1 L18]`

```text
  Position:  White Kh1 and pawn h7; black Ka8. White to move.
  Line:      The count says +1 for White. In fact the pawn is one move from
             being a queen and the position is winning - which is why "worth
             1" is a statement about a pawn in the middle of the board, not
             about this pawn on the seventh rank.
  Idea:      The number describes a piece's average job; the position decides
             its actual job. Values guide exchanges, they do not judge
             positions.
  Source:    module part 2, schematic
```

### Example 3 · Three points up at the end `[C5 L2]`

```text
  Position:  White Ke2, Rb1, Rb6, Bh3, pawns d3 e4 f3 h2. Black Kc7, Rh8,
             Ra4, Nc6, pawns d6 f7 g5 h7. White to move. FEN
             7r/2k2p1p/1Rnp4/6p1/r3P3/3P1P1B/4K2P/1R6
  Line:      1.Rb7+ Kd8 2.Rb8+ Nxb8 3.Rxb8+ Ke7 4.Rxh8.
  Idea:      Read the count along the line: White gives a rook and takes a
             knight and a rook, so he ends three points up.
  Source:    "Simple combination (9)", level 3 file, puzzle 51.
```

### Example 4 · The count during a sequence `[C5 L2]`

```text
  Position:  White Kg1, Qf3, Ra1, Rc1, Nd5, pawns b2 f2 g3 h2. Black Kc8,
             Qd6, Ra8, Re6, Nc6, pawns a5 a7 d4 f6 h7. White to move. FEN
             r1k5/p6p/2nqrp2/p2N4/3p4/5QP1/1P3P1P/R1R3K1
  Line:      1.Rxc6+ Qxc6 2.Ne7+ Rxe7 3.Qxc6+.
  Idea:      White gives eight points and takes seventeen, so the sequence
             is plus four by the table.
  Source:    "Capablanca v Graham", level 1 file, puzzle 714.
```

### Example 5 · Morphy opens the d-file `[C3 L1]`

```text
  Position:  Morphy against the Duke of Brunswick and Count Isouard, Paris
             1858, a Philidor Defence. Black's king is on e8, his queen on e7
             and his rook on d7; White has just put a rook on d1, facing
             that rook down the open file, with bishops on b5 and g5.
  Line:      1.e4 e5 2.Nf3 d6 3.d4 Bg4 4.dxe5 Bxf3 5.Qxf3 dxe5 6.Bc4 Nf6
             7.Qb3 Qe7 8.Nc3 c6 9.Bg5 b5 10.Nxb5 cxb5 11.Bxb5+ Nbd7
             12.0-0-0 Rd8 13.Rxd7 Rxd7 14.Rd1 Qe6 15.Bxd7+ Nxd7 16.Qb8+
             Nxb8 17.Rd8 mate. The alternative 15...Qxd7 is legal, but
             16.Qb8+ wins the queen after 16...Qc8 17.Qxc8+ and mates after
             16...Qd8 17.Qxd8; only 16...Ke7 keeps the queen.
  Idea:      An open file is worth what stands at its end: White spent a
             knight and a bishop to strip the d-file of defenders, and the
             last square, d8, was covered by the bishop on g5 before the
             rook went there.
  Source:    Morphy v Duke of Brunswick and Count Isouard, Paris 1858, 1-0
```

### Example 6 · one pawn move, two diagonals `[C3 L1]`

```text
  Position:  Constructed. White: Kg1, Ra1, Bg2, pawns a2, b2, e4, f2, g3,
             h2. Black: Kg8, Rb8, Bb7, pawns a7, c7, e6, f7, g7, h7. White
             to move; the single White e4 pawn blocks both long diagonals.
  Line:      The g2 bishop reaches f3 and stops at its own e4 pawn: one
             empty square. The b7 bishop reaches c6 and d5 and stops at the
             same pawn: two. After 1.e5 both diagonals open. White's bishop
             gains e4, d5 and c6 on top of f3, four empty squares in all,
             and then the b7 bishop. Black's bishop gains e4 and f3 on top
             of c6 and d5, four as well, then White's bishop on g2, with h1
             behind it. The alternative 1.Bh3 keeps the pawn on e4 and takes
             the bishop off that line; the break is correct once b7 is
             traded or driven from the long diagonal.
  Idea:      A break that opens your line opens the opponent's line as well.
             Count both gains, then look at where each new line ends: here
             the counts are equal and Black's ends one square from h1.
  Source:    constructed
```


## Where each part comes from

- `[C1 L18]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the module's part 2: comparative value. Sent 2026-12-07. Also: "Chess Mastery Manual: 400 to 3000 Elo", sent 2026-12-07.
- `[C5 L2]` Lecture on the relative value of the pieces, 12/9/2026. The values are the speaker's table; the two positions come from the puzzle files.
- `[C3 L1]` The geometry of files, ranks and diagonals. The first game below follows the published score; the second position is constructed to show a count.

