# U055 · Zugzwang

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U012](../part-01/U012-stalemate-rule.md) Stalemate and how not to throw away a win, [U013](../part-02/U013-kq-mate.md) King and queen against king: the patterns and the shrinking box, [U015](../part-02/U015-ladder-mate.md) Two major pieces: the ladder (lawnmower) mate, [U018](../part-02/U018-opposition-basic.md) The opposition: direct, distant, diagonal, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](U026-what-tactic.md) What a tactic is, and why tactics decide games, [U054](U054-quiet-move.md) The quiet move: no check, no capture, no mercy

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *escape square* → [U059](../part-05/U059-mating-net.md); *bad bishop* → [U145](../part-08/U145-bad-bishop.md); *passed pawn* → [U168](../part-09/U168-passed-pawns.md); *pawn break* → [U172](../part-09/U172-pawn-breaks.md); *triangulation* → [U210](../part-12/U210-triangulation.md).

**Merges 5 source lessons:** C1 L56 *Zugzwang: When Every Move Loses*; C12 L50 *Zugzwang: The Move That Has To Be Made*; C5 L132 *Zugzwang*; C6 L120 *Wait With A Useful Move*; C11 L11 *The Waiting Move*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The idea

1. Zugzwang means the side to move would rather not move at all: every legal move makes his position worse, and the rules do not let him pass; the move (the turn) is the weakness, and a side that must move must give something up. Sometimes you want the opponent to move, so a move that passes the turn can win. It requires two things: he has no useful waiting move and you have one (or he must move and you do not); it is always a comparison of spare tempi [L6]. Count the enemy's moves: if every one loses, the zugzwang is already there; he has to move somewhere, and a rook or king move then loses at once, and every move he makes leaves something behind (the last-move weakness follows). `[C1 L56, C12 L50, C5 L132, C11 L11]`
2. It lives in the endgame, where with few pieces one square decides, and it decides endgames: a king move that wins the race is zugzwang in practice. The king is the usual victim, stepping aside and leaving a square or a pawn; the opposition is zugzwang in its simplest form: two kings face to face, and the one who must move steps aside and loses the square war [L6]. The squeeze also works with pieces: a knight that takes squares from the king leaves him only losing moves. `[C12 L50, C5 L132, C1 L56]`
3. In bishop versus knight it is decisive for a structural reason: the bishop loses a tempo by sliding along its diagonal while controlling almost the same squares, while the knight loses the squares it covered every time it moves [N14, B19]; so the bishop side can shuffle for ever and the knight side must keep giving ground, which is why B-vs-N endings are often won by zugzwang rather than material [L53]. The reverse picture, knight against bad bishop: put the knight on a square the bishop cannot reach and leave the bishop on the colour of its own pawns; every bishop move then loses a square, and every waiting move you have wins one [L49, L52]. `[C1 L56]`
4. The waiting move is the tool: play a move that changes nothing for you and let the enemy move first. It must not change the job of the piece (the rook stays on the same rank and still cuts the king off), and it does not waste a move: it is often the fastest route, because the opponent then has to leave the square he wanted; when the enemy king has no good move, every waiting move wins something. A rook shuffle along a safe rank is the cheapest waiting move in the game [L51]. A quiet move can make the zugzwang: the winning move is often small, taking his last good square and doing nothing else. Triangulation is the other tool: the king walks in a triangle, taking three moves to reach a square it could reach in one, and the extra move gives the move back to him. Keep the check for the last move: an early check sends the king to a square you did not choose. `[C12 L50, C11 L11, C1 L56, C5 L132]`

## How to use it

5. Take away his waiting moves (fix his pawns, control the squares his pieces could shuffle on) and keep one pawn move of your own in reserve for the last tempo [L40, P10]; exhaust his pawn tempos first, fixing or trading harmless moves like a6 and h6 before you squeeze [L33]; restrict him to one square, then play the waiting move [L31]. Do not hurry, the enemy is the one who must move. `[C1 L56, C12 L50]`
6. It wins material: put a piece where the only answer to your threat abandons a defence (a rook on c8, and the bishop it guarded falls, because he has no free move to keep it) [L37]. And it mates: remove his last escape square with a pawn move, and every move walks into mate; a bishop shuffle that changes nothing can be the strongest move on the board [L12, L13]. Check for stalemate before the last piece is taken: it is the standard way to throw a won zugzwang [L86]. `[C1 L56]`

## Procedure

7. Ask whether the position would be better with the opponent to move; list his legal moves (king or army) and judge each one, counting the enemy king's squares before you wait. `[C11 L11, C12 L50, C5 L132]`
8. Find a move of yours that gives nothing away and keeps every piece on its job, the one that spoils his good moves; keep him short of moves by taking a square, not a piece. `[C12 L50, C11 L11, C5 L132]`
9. Check the move allows no check or stalemate; play it and see if every answer loses, letting him choose the square; keep waiting until the box shrinks by itself. `[C11 L11, C12 L50, C5 L132]`
10. Take the pawn or material, or give the mate, when he must move. `[C12 L50, C5 L132]`

## Tips and when to use it

11. Count waiting moves before pawns: in a quiet endgame the side with one extra pawn move often wins without a plan [L34]; in a king and pawn ending count the squares, the moves and the pace, not the material. A spare pawn move can lose or win a game, so keep one in reserve; do not fix all your own pawns: two pawns on one file that can still move are tempi in the bank, the same pawns traded are tempi lost [P2, L32]. `[C1 L56, C12 L50, C5 L132]`
12. In king-and-pawn endings use it deliberately: put his king in opposition by giving him the move, or take the opposition yourself by keeping the tempo [L6]; with a pawn ending close, count the moves; when your king can lose a tempo, use the triangle. In the mating techniques of L12-L16 it is the engine: the box and the ladder work because his king runs out of squares and must step back [L13, L16]. A knight giving check while taking squares is the endgame version of the squeeze. `[C1 L56, C5 L132, C12 L50]`
13. As a tactic, look for the position where he has exactly one legal move: you control his move, and the question is only which square it gives up [L40, L37]. Ask if he has a good move left and take his last good square away; use it when his king has one or two legal squares, when both sides have few pieces and the pawns are blocked, when your pieces can take squares without giving anything, and when his pieces have no good square (wait). `[C1 L56, C5 L132, C12 L50]`
14. With the rook: the rook has many waiting squares on one rank, keep the rank; a waiting move that loosens your grip is not a waiting move; the king can also wait, but only on a square it would choose anyway. When the enemy king has one square and no useful move, wait; when you want a check but the king will run, wait first and check later; when your rook already does its job, move it along the same line; when the enemy king sits in the corner, a rook wait gives the opposition. `[C11 L11]`

## Limits

15. Zugzwang is a narrow weapon: it needs a position where nothing is happening and every candidate genuinely loses something; in an open position with pawn breaks and piece play, "he has to move" is worth nothing [L34]. A position is not zugzwang if he has one good move or one waiting move (or can pass, or has a pawn he can push): find that move for him before relying on it. A zugzwang that is not there costs you a tempo, and in the endgame a tempo is the whole game: count his moves first, then choose your quiet move. A waiting move is not free: if the rook leaves the line that cuts the king off, the king escapes; if it leaves the enemy king with no legal move and no check, the game is a draw; count both before passing the turn. And you can be the victim: if you have only one legal move, check whether it loses before congratulating yourself on finding it. `[C1 L56, C5 L132, C12 L50, C11 L11]`

## Model game: a Catalan waiting move (course 6, lecture 120)

16. 3.g3, 4.Bg2, 5.O-O is the Catalan, and the bishop on g2 is the piece the plans serve. After 6.d4 Nbd7, 7...dxc4 and 8...c6 signal ...b5, so White plays 9.a4 (9...a5) to stop it; 10.Qe2 and 11.Rd1 put queen and rook on the files that matter; 12.Ne5 Qe7 13.Be3 Bd7 hold the knight and wait (13.Be3 was the key waiting move, says the lecture; 14.Nxc4 at once lets 14...e5 free his bishop). 14.Nxc4 Nxc4 15.Qxc4 b5 was the mistake (15...e5 held); 17.axb5 cxb5 18.e5 Ne8 19.d5 give White the passed pawn and open lines; 19...exd5 20.Nxd5 (winning because the c8 bishop is still on c8) Qxe5 21.Nxb4 axb4 22.Rxd7 wins a piece, and Black resigned. Procedure: stop his b5 before it comes, put the bishop on g2 and keep it, wait with a useful move instead of taking at once, open the centre while his c8 bishop is shut in, take the piece that has no square. Use it when his c8 bishop is shut in by his own pawns, you can open the centre with e5 and d5, and his queenside can be fixed with a5. Limit: the Catalan bishop is strong only while the centre stays closed; if he can play e5 or c5 and trade it, the g2 bishop has nothing to look at. `[C6 L120]`

## Examples

### Example 1 · the opposition is zugzwang (schematic) `[C1 L56]`

```text
  Position:  White king e5, black king e7, nothing else on the board except
             one white pawn.
  Line:      Black to move must give way (Kd7 or Kf7), and White then steps the
             king forward. The position is lost because the MOVE is the
             problem, not the material.
  Idea:      The oldest zugzwang in chess is the opposition - the rule of L6
             restated (L6).
  Source:    Endgame Tips, zugzwang card, schematic
```

### Example 2 · bishop shuffles, knight must move (schematic) `[C1 L56]`

```text
  Position:  bishop versus knight endgame, all pawns on one wing; White has the
             bishop.
  Line:      White slides the bishop c2-d3-e4-f3 and back: same squares
             controlled, no loss. Black must move the knight every time, and
             each move abandons squares the bishop then takes. Black runs out
             of squares and the king must step aside.
  Idea:      The bishop can lose a tempo without losing control; the knight
             cannot lose anything else (N14, L53).
  Source:    Endgame Tips, zugzwang card, schematic
```

### Example 3 · The king steps to e6 `[C12 L50]`

```text
  Position:  White: king e5, pawn d5. Black: king d8. White to move.
  Line:      1. Ke6 Kc8 2. d6 Kb7 3. d7 Kc7 4. Ke7 Kc6 5. d8=Q.
  Idea:      Every black reply to 1.Ke6 loses to mate. The black king
             must step aside and White's king walks in.
  Source:    Board from the puzzle file, checked with the engine:
             1. Ke6 is its first choice, mate in 11; all three black
             replies lose to mate.
```

### Example 4 · King and two pawns against a corner `[C12 L50]`

```text
  Position:  White: king e6, pawns f5 and g6. Black: king f8, pawn g7.
             White to move.
  Line:      1. Kd7 Kg8 2. Ke7 Kh8 3. f6 gxf6 4. Kf7 f5 5. g7+.
  Idea:      Black has one legal move at the start. White takes the
             squares first, and the pawn g7 must fall.
  Source:    Board from the puzzle file, checked with the engine:
             1. Kd7 is its first choice, mate in 7.
```

### Example 5 · The pawn race with a reserve `[C12 L50]`

```text
  Position:  White: king b3, pawns a2 and b5. Black: king g7, pawns a7
             and h7. White to move.
  Line:      1. a4 h5 2. a5 h4 3. b6 a6 4. b7 Kf6 5. b8=Q.
  Idea:      White pushes the pawn that costs nothing and keeps the
             other one as a reserve. Black runs out of useful moves.
  Source:    Board from the puzzle file, checked with the engine:
             1. a4 is its first choice, about +14; all eleven black
             replies lose.
```

### Example 6 · The rook steps back to a1 `[C12 L50]`

```text
  Position:  White: king e4, rook a2, pawns c6, d5, f3 and g2. Black:
             king d6, pawns b3, c3, c7, g6 and h7. White to move.
  Line:      1. Ra1 Kc5 2. Kd3 c2 3. Kc3 Kxd5 4. Kxb3 Kxc6 5. Kxc2.
  Idea:      The rook makes a waiting move on the a-file. Black must move
             a pawn, and every pawn move loses one of them.
  Source:    Board from the puzzle file, checked with the engine:
             1. Ra1 is its first choice, about +6.8; all seven black
             replies lose at least 6.8 points.
```

### Example 7 · The knights squeeze the corner `[C12 L50]`

```text
  Position:  White: king b6, knights h4 and d6. Black: king a8, pawn h5.
             White to move.
  Line:      1. Nhf5 h4 2. Ne7 Kb8 3. Nc6+ Ka8 4. Ne8 h3 5. Nc7#.
  Idea:      The knight comes to f5 with no check and takes b8 from the
             king. Black has two moves, and both lose.
  Source:    Board from the puzzle file, checked with the engine:
             1. Nhf5 is its first choice, mate in 5.
```

### Example 8 · Check, then the quiet pawn move `[C12 L50]`

```text
  Position:  White: king c2, knight d4, pawn h2. Black: king a1, pawns
             a3 and h4. White to move.
  Line:      1. Nb3+ Ka2 2. Nc1+ Ka1 3. h3 a2 4. Nb3#.
  Idea:      Two checks drive the king to the corner, and then the quiet
             pawn move h3 puts Black in zugzwang. The pawn a3 must move,
             and the knight mates.
  Source:    Board from the puzzle file, checked with the engine:
             1. Nb3+ is its first choice, mate in 4.
```

### Example 9 · The queen steps to c6 for Black `[C12 L50]`

```text
  Position:  White: king h1, queen a6, rook f6, bishop f7, pawns g2 and
             h2. Black: king h8, queen e4, rook d8, pawns e5, g7 and h7.
             Black to move.
  Line:      1... Qc6 2. h3 Qxf6 3. Qc4 Rd1+ 4. Kh2 g6 and Black is
             winning.
  Idea:      The queen comes to c6 with no check and offers the trade on
             the sixth rank. White has no good waiting move, and the rook
             f6 falls.
  Source:    Board from the puzzle file, checked with the engine:
             1... Qc6 is its first choice, about +6.6 for Black.
```

### Example 10 · The rook takes the fourth rank `[C12 L50]`

```text
  Position:  White: king e1, rook e4, pawns c6 and f6. Black: king d8,
             rook d5, pawns c7 and f7. White to move.
  Line:      1. Ra4 Ke8 2. Rh4 Re5+ 3. Kd2 Kd8 4. Rh8+ and the mate
             follows.
  Idea:      The rook moves to the fourth rank without a check and cuts
             the king off. Black has only waiting moves, and every one
             of them is worse.
  Source:    Board from the puzzle file, checked with the engine:
             1. Ra4 is its first choice, mate in 9.
```

### Example 11 · Saemisch against Nimzowitsch `[C5 L132]`

```text
  Position:  White Kh1, Qe3, Re1, Rg1, Bd2, Bg2, Nb1, pawns a2 b2 d4 g3 h3.
             Black Kg8, Qd7, Rf5, Rf2, Bd6, Bd3, pawns a6 d5 e4 b4 g7 h7.
             Black to move.
             FEN 6k1/3q2pp/p2bp3/3p1r2/1p1Pp3/3bQ1PP/PP1B1rB1/1N2R1RK
  Line:      25...h6 and White resigned, because he had no move that kept his
             pieces. For example 26.Nc3 Rxd2.
  Idea:      Black takes every square from White and waits, so every white move
             then loses material. That is a true zugzwang.
  Source:    Saemisch - Nimzowitsch, Copenhagen 1923. Moves checked by replay.
```

### Example 12 · The king goes to e6 `[C5 L132]`

```text
  Position:  White Ke5, pawn d5. Black Kd8. White to move.
             FEN 3k4/8/8/3PK3/8/8/8/8
  Line:      1.Ke6 wins. 1.Kd6 also wins, but 1.d6 only draws after 1...Kd7.
  Idea:      The king takes the square that the pawn needs, and the black king
             must give way, so the ending is won.
  Source:    "Basic pawn ending", level 1 file, puzzle 34.
```

### Example 13 · the bishop waits on e3 `[C6 L120]`

```text
  Position:  Botvinnik-Lasker, Moscow 1936, round 10, after 13.Be3. White has
             the king on g1, the queen on e2, the rooks on a1 and d1, the
             bishops on e3 and g2, the knights on c3 and e5, and pawns on a4,
             b2, d4, e4, f2, g3 and h2. Black has the king on g8, the queen on
             e7, the rooks on a8 and f8, the bishops on b4 and c8, the knights
             on b6 and f6, and pawns on a5, b7, c4, c6, e6, f7, g7 and h7.
             Black to move.
  Line:      13...Bd7 14.Nxc4 Nxc4 15.Qxc4 b5 16.Qe2 Rab8 17.axb5 cxb5.
  Idea:      9.a4 stopped b5 on the third rank, and 13.Be3 waits. 14.Nxc4 then
             comes at the right time, and 15...b5 is the mistake that opens
             the position.
  Source:    "middlegame planning games.pgn", game 76, moves as in the file.
```

### Example 14 · the pawn goes to d5 `[C6 L120]`

```text
  Position:  Botvinnik-Lasker, Moscow 1936, round 10, after 19.d5. White has
             the king on g1, the queen on e2, the rooks on a1 and d1, the
             bishops on e3 and g2, the knight on c3, and pawns on b2, d5, e5,
             f2, g3 and h2. Black has the king on g8, the queen on e7, the
             rooks on b8 and f8, the bishops on b4 and d7, the knight on e8,
             and pawns on a5, b5, e6, f7, g7 and h7. Black to move.
  Line:      19...exd5 20.Nxd5 Qxe5 21.Nxb4 axb4 22.Rxd7.
  Idea:      17.axb5 and 18.e5 make the passed pawn. 19.d5 then opens the
             centre, and 20.Nxd5 21.Nxb4 win a piece because the bishop on d7
             has no square.
  Source:    "middlegame planning games.pgn", game 76, moves as in the file.
```

### Example 15 · The rook waits, the king must move `[C11 L11]`

```text
  Position:  White: Kf6, Ra7. Black: Ke8. White to move.
  Line:      1.Rb7 Kf8 2.Rb8#. The rook stayed on the seventh rank, so the
        black king had only f8, and the eighth rank then mated it.
  Idea:      One quiet move on the same rank changed nothing about the box and
        everything about the turn.
  Source:    Schematic, built for this lesson. Moves checked with python-chess.
```

### Example 16 · The king has no waiting move `[C11 L11]`

```text
  Position:  White: Kf6, pawn f5. Black: Kf8. Black to move. This is the
        position of EXAMPLE 1 in L4, reused here.
  Line:      1...Ke8 2.Kg7 Kd8 3.f6 Ke8 4.f7+ Ke7 5.f8=Q+.
  Idea:      The defender must move and every move loses ground, which is the
        same method as the rook wait, played with kings and one pawn.
  Source:    Reused from L4, the same position and the same line.
```


## Where each part comes from

- `[C1 L56]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - Endgame Tips, the zugzwang card. Sent 2026-12-07. Also: "Chess Mastery Manual: 400 to 3000 Elo", sent 2026-12-07.
- `[C12 L50]` From the section on zugzwang, the position where every move makes the side to move worse. The transcripts give the idea; the eight boards here are real endgame positions from the puzzle file. For every board I asked the engine to try every legal reply of the defender, and every reply loses. All lines were checked with Stockfish 19.
- `[C5 L132]` Lecture on zugzwang, 12/9/2026. The examples are level 9 and level 1 puzzles; the lecture's game is not in the files.
- `[C6 L120]` Lecture 80 of the middle game planning course. The game is game 76 of "middlegame planning games.pgn", Botvinnik-Lasker, Moscow 1936, round 10; the lecture says the 1936 Moscow tournament round ten and calls it a double round robin. Both examples use it.
- `[C11 L11]` Transcript 11 of this course, on the waiting move, sent 11.12.2026. The lecture shows a rook mate in outline only, so both examples are schematics, and python-chess checked both lines.

