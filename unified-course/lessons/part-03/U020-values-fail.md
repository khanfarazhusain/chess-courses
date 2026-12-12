# U020 · Where the point system fails: the value of a piece is its squares

*Part 3: Material, safety and forcing moves*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *king in the centre* → [U107](../part-06/U107-king-centre-punish.md); *bishop pair* → [U144](../part-08/U144-bishop-pair.md); *passed pawn* → [U168](../part-09/U168-passed-pawns.md); *connected passed pawns* → [U169](../part-09/U169-connected-passers.md).

**Merges 3 source lessons:** C5 L3 *Where The Point System Fails*; C3 L4 *The King Has No Price*; C6 L7 *A Blocked Piece Is Not A Three-Point Piece*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The true value is the squares a piece can use

1. The table comes from general mobility, so it is an estimate: the true value of a piece is the squares it can use in this position, and a piece is worth three only while it can do something. Neural engines judge by patterns learned from games, older engines calculated millions of variations against a hand-written evaluation, and humans judge by a plan they can explain; the two often reach the same move, and playing on the squares you own rather than the material count is a plan they share. A pawn near promotion is worth more than one, the more the nearer the eighth, and connected passed pawns are worth more than two separate ones (add value for them when you count); a passed pawn on the sixth is worth more than a bishop that cannot move. A knight beats a bishop in a closed position full of pawns, because it jumps while the bishop is stopped by its own pawns, and a bishop beats a knight with the centre open, fewer pawns meaning more diagonals; before trading bishop for knight look at the pawns (many favour the knight). The bishop pair is worth more than six, covering both colours and helping each other: keep both when the position can open. A good structure raises every piece you own, while weak pawns give him targets and raise his pieces, so when the count says you are ahead but your pawns are weak, count again with the structure. A blocked piece is worth less than three: take it, name the line it needs and count the pawns and pieces that shut it (in this game the b7 bishop is shut behind its own pawns on b6 and d5 for the rest of the game); if the line cannot open, leave it out of your material count (count his bishop with no open diagonal as less than three; after eight blocked moves take your own off your list of strengths). A strength he cannot use is hidden, and "not exploitable" works both ways (his unusable strength, your unattackable weakness), so it is safe to spend material on the squares you own: spend what you saved on the squares your pawns hold, fix them with a pawn move before attacking on them, and when considering a sacrifice for one or two pawns count the pawns and squares, not the piece alone. A king in the centre is not a weakness when no enemy line reaches it: keep it there if it helps the pawns. Limits: a passed pawn is not always worth a piece (a rook on the square in front makes it one point again; the lecture's pawns win because nothing blocks them, a condition, not a rule); and a blocked bishop can open with one pawn move, so recount after every pawn move and check the blocking pawn before giving material for the squares, or the bishop returns to three. `[C5 L3, C6 L7]`

## Mate ends the count (course 3, lecture 4)

2. The table prices trades, not positions: 1-3-3-5-9 compares pieces while the game continues and none of them prices the king. Mate ends the count: every piece left after mate is worth nothing, so material spent on a forced mate buys the one thing that cannot be recaptured, and a forced mate in three outweighs any material, the only part of the decision being the moves that reach it. Count the king's squares, not the points: the cost of a mate is the number of squares the king can reach, and each sacrifice must remove one of them or one of their guards; a sacrifice buys a square, so name it before you give the piece, and if the flight-square count does not fall by one the piece is given for nothing. When material down, stop counting material and count attackers against defenders on the ring around the king; when ahead and under attack, spend a piece on the ring around your king rather than the centre. Without a mate the sacrifice is a debt: if the attack stops short the piece must be repaid, a position that cannot repay it is lost by the arithmetic it ignored, and when the checks run out with no mate in sight, count the debt and add nothing more. Limit: the table is right whenever the game continues; the first game is a win because the mate is forced and the error that allowed it was 18...Bxg1, while Steinitz's 18...Qxa1+ would have kept the game going with White two rooks and a bishop down for an attack much harder to finish; a sacrifice that cannot name its mate is material lost with a story attached. `[C3 L4]`

## Examples

### Example 1 · The pawn on the seventh `[C5 L3]`

```text
  Position:  White Ka2, Qe6, Nc5, pawns a3 b2 c2 d7. Black Ka7, Qf8, Nb6,
             pawns a4 c3. White to move.
             FEN 5q2/k2P4/1n2Q3/2N5/p7/P1p5/KPP5/8
  Line:      1.d8=Q and Black resigned. If 1...Qxd8 then 2.Qf7+ mates or
             wins a piece; 1.Qe8 also wins.
  Idea:      The d7 pawn outranks the table and decides the game; the
             material is level.
  Source:    "Adams v Szekely", level 1 file, puzzle 411.
```

### Example 2 · The pawn race `[C5 L3]`

```text
  Position:  White Kb3, pawns a2 b5. Black Kg7, pawns a7 h7. White to
             move. FEN 8/p5kp/8/1P6/8/1K6/P7/8
  Line:      1.a4 h5 2.a5 h4 3.b6 axb6 4.a6 h3 5.a7 h2 6.a8=Q. The file
             notes that 4.axb6 only draws.
  Idea:      A pawn two steps from the eighth rank is worth more than the
             count says; the first queen wins the race.
  Source:    "2P v 2P ending", level 3 file, puzzle 44.
```

### Example 3 · the mate outbids the material `[C3 L4]`

```text
  Position:  Anderssen v Kieseritzky, London 1851, after 20...Na6. White:
             Ke2, Qf3, Bd6, Nd5, Nf5, pawns a2, c2, d3, e5, g4, h5. Black:
             Ke8, Qa1, Ra8, Rh8, Bc8, Bg1, Na6, Ng8, pawns a7, b5, d7, f7,
             g7, h7. White to move, thirteen points down.
  Line:      21.Nxg7+ Kd8 22.Qf6+ Nxf6 23.Be7 mate, the bishop covered by
             the knight on d5. The queen goes to pull the g8 knight off the
             e7 square. 18...Bxg1 was the losing move; 18...Qxa1+ was
             better and the game would have gone on.
  Idea:      White gives a queen, both rooks and a bishop, and mates with a
             bishop and two knights: the pieces that were paid are not the
             pieces that matter.
  Source:    Anderssen v Kieseritzky, London 1851, 1-0
```

### Example 4 · a queen for one square `[C3 L4]`

```text
  Position:  Constructed. White: Kg1, Qd5, Nh6, pawns a2, b2, c2, f2, g2,
             h2. Black: Kh8, Rf8, pawns a7, b7, g7, h7. White to move; the
             king's only neighbours are its own pawns and the rook on f8.
  Line:      1.Qg8+ Rxg8 2.Nf7 mate. The knight on h6 covers g8, so the
             king cannot take, and the rook is the one reply. After the
             knight reaches f7 the king has g7 and h7, both occupied by its
             own pawns, and g8 by its own rook.
  Idea:      Nine points buy one square and one defender; the count of the
             king's squares, not the value of the queen, decides the move.
  Source:    constructed
```

### Example 5 · a piece for a pawn and the dark squares `[C6 L7]`

```text
  Position:  AlphaZero-Stockfish, 2017, after 29...Be7. White has the king on
             e3, the queen on g4, the rook on c2, the bishop on d3, the knight
             on g5, and pawns on a4, b5, d4, e5, f4 and h4. Black has the king
             on d7, the queen on e8, the rook on h8, the bishops on b7 and e7,
             and pawns on a5, b6, d5, e6, f7 and g6. White to move.
  Line:      30.Bxg6 Bxg5 31.Qxg5 fxg6 32.f5 Rg8 33.Qh6 Qf7 34.f6 Kd8 35.Kd2.
  Idea:      White is a knight down for one pawn, because the bishop on b7 is
             shut behind its own pawns on b6 and d5 and cannot join the game.
             White bought the dark squares and the pawn mass, and the blocked
             bishop never became three points.
  Source:    "middlegame planning games.pgn", game 126, moves as in the file.
             The lecture shows the same game and the same sacrifice.
```

### Example 6 · the king that no line reaches `[C6 L7]`

```text
  Position:  Schematic. White's king stands on e3 after taking a knight on d2.
             Both queens are still on the board, but no Black rook or bishop
             reaches the e-file or the third rank, and Black has no knight
             left. Black has the queen on d7, the rooks on a8 and h8, and
             pawns on d6, e6, f7, g7 and h7. White has pawns on d4, e5, f4
             and h4. Black to move.
  Line:      No move order. The position is built, not played.
  Idea:      The king on e3 guards d4 and e5 and no line reaches it. It is a
             weakness only if it can be attacked, so the plan can leave it
             there and use it as a piece.
  Source:    schematic.
```


## Where each part comes from

- `[C5 L3]` Lecture on the limits of the point system, 12/9/2026. The two positions come from the level 1 and level 3 puzzle files.
- `[C3 L4]` A game in which a queen, both rooks and a bishop are given away for a mate, and a constructed position where a queen buys one square.
- `[C6 L7]` Plan lesson 7 of the middle game planning course. This is a general plan lesson, not a lesson on one lecture. The AlphaZero-Stockfish game is game 126 of "middlegame planning games.pgn", dated 2017.12.04; the moves below follow that file exactly. Example 2 is a schematic.

