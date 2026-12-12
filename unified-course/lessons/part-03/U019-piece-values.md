# U019 · Piece values and the point system

*Part 3: Material, safety and forcing moves*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U012](../part-01/U012-stalemate-rule.md) Stalemate and how not to throw away a win

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *double attack* → [U027](../part-04/U027-double-attack.md); *fork* → [U028](../part-04/U028-fork.md); *skewer* → [U034](../part-04/U034-skewer.md); *discovered attack* → [U036](../part-04/U036-discovered.md); *under-promotion* → [U053](../part-04/U053-underpromotion.md); *bishop pair* → [U144](../part-08/U144-bishop-pair.md); *open file* → [U148](../part-08/U148-rook-files.md); *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *passed pawn* → [U168](../part-09/U168-passed-pawns.md); *key square* → [U209](../part-12/U209-key-squares.md).

**Merges 3 source lessons:** C1 L18 *Piece Values - And Why They Are Only A Reference*; C5 L2 *The Point System*; C3 L1 *The Board As Lines Of Force*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The table and where it comes from

1. The standard table is pawn 1, knight 3, bishop 3, rook 5, queen 9 (sources disagree about the queen, 9 or 10: use one table for the whole game so your count stays comparable). It measures mobility from the centre: a piece is worth roughly what it controls there, queen 27 squares to 9, rook 14 to 5, bishop 13 to 3, knight 8 to 3, pawn 1; a central knight attacks eight squares, a bishop reaches far but on one colour, a rook works on both colours, the queen does both jobs. The king has no number, since losing him loses the game and a player who mates with few pieces left has won (theorists say "about 4" as a curiosity). The rook is the only piece indifferent to where it stands, 14 squares from centre, edge or corner, so it is worth 5 anywhere and rook activity is about files and ranks, not the middle (R22-R26). The bishop halves at the edge (13 to 7) and the knight falls 8 to 6 to 2, yet both are worth 3 because the knight jumps and covers both colours, so its eight squares equal the bishop's thirteen (L8, N13). A pawn gains value as it advances: on the seventh it is worth more than one (count it as a piece), and on the eighth it becomes a queen, rook, bishop or knight, never a king or pawn; when you promote check under-promotion, since a knight can win where a queen stalemates. G33 says the same numbers ("3-5-9 is fine") and adds that two minor pieces beat a rook and a pawn; G34 adds that three minor pieces beat a queen. `[C1 L18, C5 L2]`

## How to count, and when the count lies

2. To count a position, ignore the kings, cancel equal pieces and add what is left (two bishops each and 5 pawns against 4: White +1; a knight against nothing with 4 pawns against 3: Black +3 and White +1, so White -2), and count an exchange as a difference (rook for bishop is +2 for the side with the rook, queen for rook +4). Before every capture count both sides with the same table; when you trade, trade up, a smaller piece for a bigger one (bishop for rook, rook for queen), and expect the opponent to offer a pawn for a knight or a piece for a mate rather than a fair trade. Count only when the position is quiet: with checks, pins and loose men the count is the last thing to look at (L19), and when mate is on the board stop counting. The numbers are a reference, not a verdict: a pawn one square from promotion is not worth 1; three pawns for a bishop is equal on paper and usually not on the board; king and knight against a bare king is a draw despite +3 (L12); a piece given for mate is worth nothing. Learn the arithmetic, then at once the exceptions that matter: passed pawns (P9), the bishop pair (B18), rook-and-pawn endings (R25) and mating material (L12-L16), and remember both directions: your extra knight may be worthless (wrong-colour squares, no entry squares, N13, N16) and your extra pawn may be the whole game (P9). The leaf score puts small exact numbers on 1-3-5-9, which is what a real evaluation is made of: bishop 3.25, the bishop pair +0.5, a damaged structure in front of a castled king -0.25 to -0.5 (L54, L32, L94); the king-safety term is not linear, one or two attackers aimed at the ring usually worth nothing and the third the cliff where the position falls; passed pawns scale, about half a pawn extra on the fifth and close to a rook on the sixth or seventh (L44, L93); use these numbers at the leaf of a calculation, never instead of looking at the position. Limit: the table says nothing about where pieces stand: a rook with no open file is worth less than five and a bishop behind its own pawns less than three, so count first, then look at the squares, using board value as a positional tool (a rook on an open file or a bishop on a long diagonal is "worth more than 5 and 3"). `[C1 L18, C5 L2]`

## Lines: what a piece is worth on its square (course 3, lecture 1)

3. Every square lies on four lines, one file, one rank and two diagonals: count them before judging what a piece is worth there. A line runs only to its first blocker, so measure a bishop by the squares it reaches before a pawn, not the diagonal's length, and a piece is worth the sum of its usable lines (a rook on an open file reaches eight squares, behind its own pawn none). When placing a bishop or rook, choose the square that adds squares, not the one that looks central: centralise by intersection, not habit, a central square being good when the lines cross enemy targets and a posting with no work when it faces two closed files. A pawn move opens one line and closes another for both sides: list the squares each side gains and loses, and if the opponent gains more, do not play it. When a bishop's diagonal ends near your king, count the pawn moves that can open it, then block it with a piece or trade the bishop. Two lines through one square make a double attack: a fork, skewer and discovered attack all need the piece where two of its lines meet two targets, so when two enemy pieces stand on one line through a square you can reach, look for those first. Limit: lines are geometry, not evaluation: a bishop with a nine-square diagonal aimed at nothing is worth less than a knight covering one key square, three good lines do not stop a tactic against the piece holding them, and in a locked French centre the light bishop keeps a long diagonal that never opens, so counting its squares tells nothing until a pawn moves. `[C3 L1]`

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

