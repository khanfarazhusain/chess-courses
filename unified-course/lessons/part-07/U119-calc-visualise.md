# U119 · See the whole line in your head

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U015](../part-02/U015-ladder-mate.md) Two major pieces: the ladder (lawnmower) mate, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](../part-04/U026-what-tactic.md) What a tactic is, and why tactics decide games, [U045](../part-04/U045-intermediate.md) The intermediate move (zwischenzug), [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *open file* → [U148](../part-08/U148-rook-files.md); *passed pawn* → [U168](../part-09/U168-passed-pawns.md).

**Merges 7 source lessons:** C12 L37 *Powerful Checks: Boards From The User*; C5 L261 *See The Whole Line First*; C7 L14 *Visualize One More Move*; C8 L6 *See The Whole Line In Your Head*; C8 L56 *Follow The Forced Line To Its End*; C9 P7 *Calculate, Then See The Lines Without The Pieces*; C9 P8 *Calculate Blind: No Moving The Pieces*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Chains of checks

1. A check buys a move: the enemy must answer and cannot start his own plan; a chain of checks wins material, each check pushing the king to a worse square. The best check is often the one that also attacks something; a mate in three is a check that cannot be stopped. A check on the back rank is usually the strongest; give the check with the piece that then takes something; a knight can check and hit a queen on the same move; a sacrifice can pull the king to a square you control. Sometimes the right move is not a check: Example 8 wins by taking a pawn, because no check helps; if no check wins, look for a capture that threatens one. Count the material after every check: a check that wins nothing wastes time, and one that lets the enemy queen answer is not a check. Watch your own king before you start: two examples begin with White already under a mating threat. `[C12 L37]`
2. Procedure: list every check you have, write the enemy's forced answer after each, ask what your next check attacks, stop when the material climbs and he has no counterplay. Use it when the enemy king has few squares. Limit: a check is not a tactic by itself: many checks lose a tempo and leave your pieces worse placed, the engine shows one position where every check fails and a quiet capture wins instead; count his answers before you give the check. `[C12 L37]`

## One more move

3. After your last calculated move, play one more move of the opponent in your head: the line is not finished until you have seen the position after his reply (reach the end of your line, ask his most forcing reply, a check first, then a capture, then a quiet defending move, play it and look at the new position). Look at the final position and describe it in words (material, loose pieces, lines to both kings, which pieces are active; the words show the gaps in the picture); count the material and loose pieces; if the picture is good play the first move of the line, if not take the safe move. Search for the in-between move: a check, a capture with check or a threat in the middle of the sequence can change the order and ruin the line. The reply you did not consider is the one that costs the game: slow down at the move where he has several ways to recapture and watch the recapture order (one order can drop a piece); a move that is not a check or capture still belongs in the picture. When the final position is unclear play the safe move: a line you cannot see to the end is not a plan. This step is cheap and caught the blunders in the stream: one move of thought prevents the dropped piece; do it on his clock if you can. Use it before giving material (visualize the position after his best defence), when you have a choice of recapture (look one move past each option), and when you feel sure the line works (take that as the signal to check it once more). Limit: one more move is not a search for the truth: against a strong player it can open a longer line you cannot see, and time spent visualizing three moves costs the clock in rapid; it is a check against simple blunders, not a proof. `[C7 L14]`

## Visualization

4. Visualization is a separate skill: it holds the board in your head while calculation chooses the moves; train it apart and use it here (the course shows the calculation mechanics step by step on purpose). Do not accept a long line you cannot see: a line you cannot follow is a guess, not a calculation. Say the line in coordinates (piece, square, capture): each move gets a name and stays in the head; the move you forget is usually the quiet one in the middle, not the check. Blindfold play is the far end of the same ladder, starting with one move ahead. Procedure: name the first move and the square it lands on, then the reply; repeat the line from the start after each new move; mark the quiet moves, which are the ones that vanish; at the end name the final position in words (king, pieces, mate); if the line breaks, go back one move, not to the start. Tips: short lines said aloud are remembered, long ones not; hold the king's squares, not the whole board; a quiet move in the middle is the test of the whole line; if you lose the line the move is not yet yours. Use it when a forcing line runs three moves or more (say each move), when the winning move is quiet (hold the position after it), when you compare two lines (keep each ending in words), and when you train at home (cover the board and replay the line). Limit: visualization is not calculation: a player can see a long line clearly and still choose the wrong one because the judgement at the end is wrong; the transcript makes the same point from the other side: a video full of variations tests the viewer's memory of the board, not the skill of finding the move; train both and do not confuse them. `[C8 L6]`
5. Do not guess the first move: see the whole solution before you move; that builds visualization (you learn to hold the position in your head). Check the variations (the lecture asks for every branch) and each king reply; take your time, since speed is not the aim of training, and stop the clock while you train. Say the full line to yourself before you touch a piece; one example can teach many lessons (the point of the next lecture) and you abstract after you solve, asking what the position represents; a wrong first move wastes the example. Procedure: look at the checks first, choose the most forcing, follow each reply to the end, play only when the mate is clear. Use it when you train with puzzles, when the line has two or three moves, when his replies are few, and when you want to improve visualization. Limit: long calculation is not always needed: in blitz, pattern recognition must carry you. `[C5 L261]`

## Following the checks to the end

6. Lecture 56: a forced line has few replies, which makes it cheap to calculate even when long. The rook took on h5 and the pawn recaptured, opening the h-file; winning material was not the end, the checks continued; the rook reached h8, the king had to take it, and the queen check using the pawn on g7 mated. A material win is a battle, not the war: play the checks to the end; the open file is worth more than the pawn; the mate often uses a small piece. Procedure: play the forcing move and the reply, count the material then check the checks again, follow the king and the open file, look for the check that uses your pawn, play the line to mate, and if it ends quietly judge the material. Use it when you won a pawn with check (look at the next check), the file is open (follow it), the king has to take (look at the square it leaves), and the line ends quietly (count the material). Keep checking while the replies stay forced. Limit: following every check can turn a won position into a lost one; the transcript's line is forced; when the replies branch the extra checks can be calculated and rejected, and material in hand is also a result. `[C8 L56]`

## Training tasks (course 9, tasks 7 and 8)

7. WHAT YOU LEARN: THE FULL LINES: THE POSITIONS: THE TASK AND THE RESOURCE: THE INSTRUCTION: Task 7: five positions; move the pieces while you calculate, and when you know the answer go back to each starting position and see the whole line in your head without touching a piece (the second pass, seen blind). First pass with the pieces: find the move, write the line, check it. Second pass without the pieces: name the squares of the line from the starting position, move by move, saying the piece and square aloud; if the picture disappears go back one move, not to move one every time; keep the time of the second pass: a shorter one on the same position after a week means the picture is stronger. This is the training of L8: one topic, short and deep. Calculation and seeing are two skills: the pieces help the first and hide the second. Positions and lines: (1) White to move, FEN 2b4k/2p2rbp/1pP3p1/p1n1q3/3N3P/PP4P1/1Q4BK/B2R4, key 1.Nf5, the knight stops the threat Qg3 and Be5: 1.Nf5 Qxb2 2.Rd8+ Rf8 3.Rxf8+ Bxf8 4.Bxb2+ Kg8 5.Bd5+ Be6 6.Bxe6+ Nxe6, also 1...Qxf5 2.Rd8+ Rf8 3.Qxg7#. (2) White to move, FEN r3k2r/pp1b1pp1/1q2p3/n1ppP1Bp/3P3P/2PB2P1/PP4P1/R2Q1RK1, key 1.Rxf7, the sacrifice opens the king, then 3.Rf1 comes with the rook: 1.Rxf7 Kxf7 2.Qf3+ Kg8 3.Rf1, and Black has no answer to Qf7. (3) Black to move, FEN r3r1k1/1pp2p1b/7p/2Q5/2PP2p1/2P1NpPq/P2R1P1P/6RK, key 1...Rxe3, the far pawn on f3 decides: 1...Rxe3 2.fxe3 Be4 3.Rf2 Rxa2 4.Rgf1 Qxf1+ 5.Rxf1 f2#. (4) White to move, FEN 2b2r2/2N1Qpk1/1q4pp/3pR3/2p2R2/4PP2/2n3PP/r4BK1, key 1.Ne8+, White has no time because Black threatens Rf1 and Qb1 mate: 1.Ne8+ Kg8 2.Nf6+ Kg7 3.Qxf8+ Kxf8 4.Re8+ Kg7 5.Rg8#. (5) White to move, FEN 1r2r1k1/n1p2ppp/3p4/q1P2N2/p1BPn2R/R1P3P1/5P1P/2Q2K2, key 1.Rxe4, take the piece that attacks your king: 1.Rxe4 Rxe4 2.Qg5 g6 3.Qf6 gxf5 4.Qxf7+ Kh8 5.Qf6#. `[C9 P7]`
8. Task 8: five positions; do not move the pieces: see the lines in your head and write them down; the time limit is 20 minutes per position, and if the move does not come stop and read the solution, then find the step you missed. Do not touch the board (put your hands under the table if you must); say the position aloud first (the king squares, the open lines, the loose pieces), which builds the picture (L8); use the system: the opponent's idea, the candidates, the calculation, the check of his best answer, the steps not changing without the board; write the line, then read the solution and mark the move you lost from your picture, not only from your calculation; do five positions in one sitting, no more, since tired eyes see nothing. A player who cannot see the board has no plan: blind calculation is the test of the whole course. Positions and lines: (1) White to move, FEN r3r2k/7p/2Q2np1/p1N1Nn2/7q/P6P/6PK/4RR2, key 1.Rxf5, the rook on f5 removes the defender of the f6 knight: 1.Rxf5 gxf5 2.g3 Rac8 3.Qd6 Rcd8 4.Nf7+ Kg7 5.Nxd8 Ng4+ 6.Kg2 Qxd8 7.Qxd8 Rxd8 8.hxg4. (2) White to move, FEN 8/5pk1/3P2p1/p7/P7/Q2p1pP1/2r1qP1P/5RK1, key 1.d7, the passed pawn is faster than the black attack: 1.d7 Qxf1+ 2.Kxf1 d2 3.Qxf3 Rc1+ 4.Qd1 Rxd1+ 5.Ke2 Rb1 6.d8=Q d1=Q+ 7.Qxd1 Rxd1 8.Kxd1. (3) White to move, FEN 8/p4k2/P4p2/2b1p3/4b1N1/1P3qPQ/2r2B1P/5RK1, key 1.Nxe5+, the most forcing check, then Bxc5: 1.Nxe5+ fxe5 2.Bxc5 Rc1 3.Qh5+ Ke6 4.Qxf3 Bxf3 5.Rxc1. (4) White to move, FEN 2bq1rk1/rp1n1nbp/1Np2pp1/p1P1p3/4P3/5N2/PPQ1BPPP/R1BR2K1, key 1.Ng5, a knight on the edge of the attack, Black must take: 1.Ng5 Nxg5 2.Bxg5 fxg5 3.Bc4+ Kh8 4.Be6. (5) White to move, FEN r2q1rk1/3nbp1p/p1bp2pB/1p2p2N/6Q1/P7/BPP3PP/R4RK1, key 1.Qe6, look at the queen moves first, the win being the first move you see: 1.Qe6 fxe6 2.Bxe6+ Rf7 3.Bxf7+ Kh8 4.Bg7#. `[C9 P8]`

## Examples

### Example 1 · Three checks win a knight and a rook `[C12 L37]`

```text
  Position:  White: king g1, queen d4, rook f1, pawns g2 and h3. Black:
             king g8, queen c6, rook g3, knight h4, pawns f7, g7 and g6.
             White to move. Black threatens mate on g2.
  Line:      1. Qd8+ Kh7 is forced. 2. Qxh4+ wins the knight with check,
             and after 2... Kg8 comes 3. Qxg3, so the rook falls too.
  Idea:      Each check moves the king to a square where the next capture
             comes with check.
  Source:    Board from the user, checked with the engine. 1. Qd8+ is its
             first choice, about +3.4; the material goes from six points
             down to two up.
```

### Example 2 · The rook check that mates in three `[C12 L37]`

```text
  Position:  White: king a1, queen a3, rook d3, pawns a2, b2 and f2.
             Black: king h8, queen a8, rook b4, pawns a7, b6, f7 and g7.
             White to move.
  Line:      1. Rh3+ is the engine's first choice and it mates in three.
  Idea:      The rook leaves the third rank with a check, and the king has
             no good square.
  Source:    Board from the user, checked with the engine: 1. Rh3+ is mate
             in three.
```

### Example 3 · The check that unpins the bishop `[C12 L37]`

```text
  Position:  White: king g1, queen a1, bishop c3, knight e4, pawns a2,
             d5, g2 and h3. Black: king f8, queen e7, bishop e5, knight
             a5, pawns a6, d6, g7 and h6. White to move.
  Line:      1. Qf1+ unpins the bishop c3, which could not move because
             of the bishop e5. After 1... Kg8 comes 2. Bxa5 and the
             knight is won.
  Idea:      A check can free your own piece as well as attack.
  Source:    Board from the user, checked with the engine. 1. Qf1+ is its
             first choice, about +2.5, and 2. Bxa5 holds about +2.6.
```

### Example 4 · The pawn push that wins the bishop `[C12 L37]`

```text
  Position:  White: king g1, queen g3, knight e2, rooks a1 and f1,
             pawns a2, b2, e5, f2 and g2. Black: king g8, queen c7,
             rooks a8 and d8, bishop f7, pawns a7, b6, f5, g6 and h7.
             White to move.
  Line:      1. e6 attacks the bishop f7 and threatens to take it with
             check. The bishop has no safe square that keeps it working.
  Idea:      A hit on a defender is as strong as a check when the enemy
             has no time to answer.
  Source:    Board from the user, checked with the engine. 1. e6 is its
             first choice, about +4.5.
```

### Example 5 · The check that forks king and queen `[C12 L37]`

```text
  Position:  White: king g1, knight e3, rook e1, pawns f2, g2 and h2.
             Black: king e8, queen b6, pawn h7. White to move.
  Line:      1. Nd5+ checks the king and attacks the queen b6. The king
             must move and the queen falls.
  Idea:      The check and the attack land on the same move.
  Source:    Board from this course, checked with the engine: 1. Nd5+ is
             one of its first choices, about +8.2.
```

### Example 6 · The same fork from the other side `[C12 L37]`

```text
  Position:  White: king g1, knight e3, rook e1, pawns f2, g2 and h2.
             Black: king e8, queen h6, pawn h7. White to move.
  Line:      1. Nf5+ forks the king e8 and the queen h6, and the queen
             falls.
  Idea:      Check where your knight covers the queen's square.
  Source:    Board from this course, checked with the engine: 1. Nf5+ is
             its first choice, about +8.5.
```

### Example 7 · The bishop check that wins the queen `[C12 L37]`

```text
  Position:  White: king g1, bishop b2, rook b1, pawns f2, g2 and h2.
             Black: king b8, queen d8, pawn c7. White to move.
  Line:      1. Bf6+ opens the rook b1, which now checks the king b8
             along the b-file. The bishop on f6 also attacks d8, so after
             the king moves, 2. Bxd8 wins the queen.
  Idea:      One move gives a check and attacks the queen at the same
             time.
  Source:    Board from this course, checked with the engine: 1. Bf6+ is
             its first choice, about +9.0.
```

### Example 8 · When no check works `[C12 L37]`

```text
  Position:  White: king e1, queen f3, knight c3, bishop c1, rooks a1
             and h1, pawns a2, b2, c2, e4, f4, g2 and h2. Black: king
             e8, queen d7, bishop f8, knight f6, rooks a8 and h8, pawns
             a7, b7, d6, e5, f7, g6 and h7. White to move.
  Line:      1. fxe5 is the engine's first choice. It removes the pawn
             that guards the knight f6, and the checks come later.
  Idea:      Not every position is won by a check; take the pawn first and
             keep the attack.
  Source:    Board from the user, checked with the engine. 1. fxe5 is its
             first choice, about +3.0.
```

### Example 9 · The rook mates on e8 `[C5 L261]`

```text
  Position:  White Kg1, Rc8, Ba3, pawns a2 f2 g2 h2 e3. Black Kg8, Re8,
             Nh5, pawns d5 a7 f7 g7 h7. White to move.
             FEN 2R1r1k1/p4ppp/8/3p3n/8/B3P3/P4PPP/6K1
  Line:      1.Rxe8 mate.
  Idea:      The rook takes the other rook and mates along the eighth rank.
             His own pawns on f7, g7 and h7 hold the king in.
  Source:    Rubinstein v Cohn, 1912, 1-0. Moves replayed.
```

### Example 10 · The queen mates on d8 `[C5 L261]`

```text
  Position:  White Kg1, Qg5, Rd1, Rg7, Bg8, pawns a2 f2 g2 h2 b3 c4. Black
             Ke8, Qe4, Rd8, Rf8, Bb7, pawns f5 b6 e6 a7 f7. White to move.
             FEN 3rkrB1/pb3pR1/1p2p3/5pQ1/2P1q3/1P6/P4PPP/3R2K1
  Line:      1.Qxd8 mate.
  Idea:      The queen takes the rook and mates on d8 beside the king.
  Source:    Rubinstein v Kostic, 1920, 1-0. Moves replayed.
```

### Example 11 · The recapture order `[C7 L14]`

```text
  Position:  A position where white can take on d5 with a knight, a bishop or a
             pawn, and black can take back in two ways.
  Line:      Taking with the knight allows a check that wins the queen; taking
             with the pawn keeps the file closed; taking with the bishop leaves
             the pawn on d5 weak. One more move shows which order works.
  Idea:      The order of the captures is part of the line, not a detail after
             it.
  Source:    schematic.
```

### Example 12 · The defence that was not considered `[C7 L14]`

```text
  Position:  A sacrifice on h7 with a knight and a queen ready to follow. The
             king looks trapped.
  Line:      The line runs three moves. The fourth move of the opponent is a
             quiet bishop move that covers the mating square. The sacrifice
             loses a piece.
  Idea:      The line ends when he has no good move, not when you have no more
             moves.
  Source:    schematic.
```

### Example 13 · One more move before the sacrifice `[C7 L14]`

```text
  Position:  The Opera Game, after 15.Bxd7+ Nxd7. White can take the queen with
             a check on b8, and the king of black has no escape.
  Line:      16.Qb8+ Nxb8 17.Rd8#. The sacrifice works only because the reply
             of black is forced: the knight must take.
  Idea:      Visualize one more move, and only then play the sacrifice. The
             forced reply is the proof.
  Source:    found. Reused from L1; the sources are named there.
```

### Example 14 · The in-between move that breaks the line `[C7 L14]`

```text
  Position:  A position where white has calculated a three-move combination
             that wins a piece, and the black king stands on the same diagonal
             as a white bishop.
  Line:      White plays the first move of the line. Black answers with a check
             that was not on the list, and the whole order changes. The piece
             is not won and white is now the defender.
  Idea:      The line ends when the opponent has no good move. An in-between
             check is a good move.
  Source:    schematic.
```

### Example 15 · A quiet rook move in the middle `[C8 L6]`

```text
  Position:  White: Kf1, Ra1, Rc5, Nd3, Nf3, pawns a2, b3, f2, g2. Black:
             Ke4, Rb8, Rg7, Bf6, Nh5, pawns a7, d4, h6. White to move.
  Line:      1.Re1+ Kxd3 2.Re2 Ng3+ 3.fxg3 Rxg3 4.Ne1#. The rook steps back
             to e2 and waits; the mate comes from the knight on e1.
  Idea:      The second move is quiet and easy to lose. Hold the line piece
             by piece: check, quiet move, check, mate.
  Source:    Resource file, puzzle 1064, Chandler-Littlewood, EU Cup 1996.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 16 · The king move that holds the net `[C8 L6]`

```text
  Position:  White: Kf2, Qd8, Ne2, pawns a2, b2, e5, f4, g3. Black: Kg6,
             Qh3, Ba6, Na4, pawns a5, b4, e6, f7, h6. White to move.
  Line:      1.Qg8+ Kf5 2.Ke3 Bxe2 3.Qxf7+ Kg4 4.Qg6#. The white king steps
             to e3 in the middle of the attack, and the queen finishes it.
  Idea:      A king move in the middle of a mating attack is the hardest move
             to see without a board. Say it in words: the king goes to e3,
             and the queen does the rest.
  Source:    Resource file, puzzle 1475, Gasanov-Cyborowski, 2007. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 17 · The queen on h2 `[C8 L56]`

```text
  Position:  White: Kc1, Qh7, Rf1, Nc3, Nd4, pawns a2, b2, c2, g4. Black: Ke5,
             Qd8, Rc4, Re8, Bd7, pawns a7, b7, d6, e6, f7, g6. White to move.
  Line:      1.Qh2+ Kxd4 2.Qxd6+ Ke3 3.Qd3#. The queen checks on h2, the king
             takes the knight, and the queen mates on d3.
  Idea:      The king is walked across the board, and every reply is forced. The
             line is three checks long and none of them wins material.
  Source:    Resource file, puzzle 1389, Adorjan-Ostojic 1974. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 18 · The queen on c6 `[C8 L56]`

```text
  Position:  White: Ke2, Qh6, pawns a6, c4, d3, e4. Black: Ka7, Qe7, pawns b6,
             c7, e5, h4. White to move.
  Line:      1.Qc6 Kxa6 2.Qa8#. The queen goes to c6, the king must take the
             pawn on a6, and the queen mates on a8.
  Idea:      Three moves, and the first one is not a check. The king is forced
             to the corner, and the mate uses the file the pawn has opened.
  Source:    Resource file, puzzle 10559, Svidler-Ivanchuk 2008. FEN and line
             checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C12 L37]` Six board images sent with the request. Each position was read from the image, set up in a chess program and checked with Stockfish 19. Two more positions already held from this course are added as examples 6 and 7. Nothing here is schematic: every board is a real position.
- `[C5 L261]` Lecture on solving puzzles slowly and accurately, 12/9/2026. The examples are Rubinstein against Cohn, 1912, and Rubinstein against Kostic, 1920.
- `[C7 L14]` The block from 7:41:20 to 8:20:30, where the step is used at almost every critical moment. It is the sixth step of the protocol. The examples are constructed.
- `[C8 L6]` Transcript: the lecture on visualization, sent 10.12.2026. Its example (Rxf2+, then Qxg3+ and Nxf2 mate) is described but no position is given, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1064 and 1475). Each FEN and each line was run through python-chess.
- `[C8 L56]` Transcript: the lecture on the rook capture on h5, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1389 and 10559). Each FEN and each line was run through python-chess.

