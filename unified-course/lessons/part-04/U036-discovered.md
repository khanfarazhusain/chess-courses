# U036 · The discovered attack

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](U026-what-tactic.md) What a tactic is, and why tactics decide games

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *discovered check* → [U037](U037-discovered-check.md); *quiet move* → [U054](U054-quiet-move.md); *perpetual check* → [U057](U057-drawing-tactics.md).

**Merges 4 source lessons:** C1 L80 *Discovered Attack: Move The Curtain*; C12 L32 *Discovered Attack: Unblock A Piece With A Tempo*; C5 L77 *The Discovered Attack*; C5 L79 *Discovered Attack With Tempo*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## What a discovered attack is

1. A discovered attack unblocks a piece: you move one piece out of the way and the line of the piece behind it opens onto a target. The mechanics are two pieces on one line - the back piece aims at the target and the front piece is the curtain - and the discovery is the "in effect" clause at work: pieces block pieces, and a move frees them. The discovery is often a retreat: the piece steps back and the line opens. `[C1 L80, C12 L32, C5 L77, C5 L79]`
2. Names: in a discovered attack the target is not the king, or the check comes from the piece that moved; when the check comes from the piece whose line was opened, it is a discovered check, which has its own lesson. Course 12 keeps the two names apart, as many books do not, and names two types: an absolute discovered attack comes with a check, a relative one without. `[C1 L80, C12 L32]`
3. One move makes two attacks: the moving piece hits one square and the piece behind it hits another, and two threats beat one defence, because he has one move and cannot answer both. The piece behind does the damage - your moving piece may be worth nothing; the piece it uncovers wins the game - and the target is usually a loose piece behind the line that nothing protects, so aim the discovery at a loose piece. When nothing is loose, the discovery is weak. `[C5 L77]`

## The moving piece must do a job

4. The moving piece is free to do something else on the same move, and it must: move it to a square where it attacks something, takes something or gives check, so the enemy has no free move. It chooses its square, which is why discovered attacks win material even when the target simply moves away - the front piece takes something on its way out - and the choice of square decides the gain: one square wins a pawn, another a rook, a third the queen. The cure for the whole family is one question: does my moving piece gain something on its way out? A discovered attack where the curtain moves to a useless square is a check given for no reason. `[C1 L80, C12 L32, C5 L77, C5 L79]`
5. The with-check version is the strongest: if the moving piece gives check, he must answer the check, the uncovered piece takes its target for nothing, and he cannot save the rook or queen you attack. Prefer it - it cannot be answered by saving the target, so in most positions the other half costs him material. That is why the absolute form is the one to look for first: choose the square for the front piece that also gives check, and when his king is open, use a check. `[C1 L80, C12 L32, C5 L77, C5 L79]`
6. Tempo: an absolute tempo is a check - he must answer and has no choice. A relative tempo is a threat - he has options, so look at them all and list his other replies; say which kind your tempo is. The opponent's options decide the value: fewer options make the move stronger. The tempo buys you the square: you need the free move to finish the plan, so when you need one move, look for the discovery with a threat. `[C5 L79]`
7. A relative discovered attack needs care: it can give the enemy a free move and with it a check of his own, or the piece you attack takes your rook instead; a relative tempo can fail if he has a good reply, and a discovery that gives him a stronger threat of his own loses. Count the enemy's replies and check his best reply before you unblock. A discovered attack on a target that can move away is often just a tempo; the version that wins is the one where the moving piece takes something or gives check. `[C12 L32, C5 L79, C5 L77, C1 L80]`
8. A perpetual check is a draw, not a win: count the result before you take it. When the position is equal, a perpetual check saves the game. `[C5 L79]`

## Finding and setting it up

9. You must look for it on every move - the move that wins is often not the move you wanted to play. Before any quiet move, look along your own lines: is a piece of yours standing in front of a bishop, rook or queen with a target behind it? Moving it with tempo is free material. Ask what your piece uncovers when it moves. The front piece is often a bishop or a knight and the back piece a rook. `[C5 L77, C1 L80, C12 L32]`
10. The discovered attack can be set up: a check or a sacrifice (a lure) can put the enemy king or queen on the square you need, setting up the discovery without other preparation. If the front piece has no good square, the discovery is a plan you cannot execute yet. `[C12 L32, C1 L80]`
11. Process: note the lines between your pieces and his; find a piece of yours that stands in front of a line piece and blocks it; look along the line behind it - what does it hit when the front piece leaves?; move it with a check or a threat (so that it also attacks something), listing his replies to the new attack; then take the piece the discovery leaves loose - the dearest first, not the nearest - or use the free move to finish the plan. `[C5 L77, C5 L79, C12 L32]`
12. Use it when a knight blocks your queen (move the knight with a check); when a bishop stands in front of a rook on a file; when his queen stands on an open line (look behind it) or is loose (attack it with the discovery); when the enemy king is on the same side as the loose piece; when the front piece has a checking square that also attacks; and when the discovery hits two pieces - take the more valuable one. `[C5 L77, C12 L32, C5 L79]`

## Defending against it

13. The defence is the same as against any line attack: block the line, move the target, or trade the back piece. And watch for it against you: whenever your piece is the curtain, it is not really defending anything - moving it may lose the piece behind. `[C1 L80]`

## Examples

### Example 1 · the curtain moves with check (schematic) `[C1 L80]`

```text
  Position:  White queen d1, White bishop d3, black queen d6, black king e8;
             the d-file is blocked only by the White bishop.
  Line:      Bb5+ checks the king on e8 and opens the d-file: the black queen
             on d6 is now attacked by the queen on d1. Whatever he does about
             the check, the queen falls.
  Idea:      One move, two jobs: the bishop leaves with a threat and the queen
             behind it starts working (L38, L9).
  Source:    tactics module, discovered-attack exercises, schematic
```

### Example 2 · the knight opens the diagonal (schematic) `[C1 L80]`

```text
  Position:  White bishop on g2 aims along g2-f3-e4-d5-c6-b7-a8 at the black
             queen on a8; a White knight on e4 stands in the way.
  Line:      Nf6+ moves the curtain and checks the king on g8: the g2-a8
             diagonal is now open, the queen on a8 is attacked, and after the
             check is answered, Bxa8 wins it.
  Idea:      The moving piece and the back piece are a team; the front one
             collects the tempo, the back one collects the material (L77).
  Source:    tactics module, discovered-attack exercises, schematic
```

### Example 3 · the curtain that blocks and opens at once (schematic) `[C1 L80]`

```text
  Position:  your king is in check from his queen; your rook can step between
             the check and, in doing so, open your own queen's line to his
             king.
  Line:      Rf1 answers the check and discovers your check in the same move.
             He must answer yours, and the piece that was attacking you is now
             attacked by your queen.
  Idea:      One move, two jobs - defence and discovery - which is why the
             with-check version is the strongest form (L22, L38).
  Source:    tactics module, discovered-attack exercises, schematic
```

### Example 4 · The bishop gives check on h6 `[C12 L32]`

```text
  Position:  Schematic. White: king g1, rook d1, bishop d2, pawns f2, g2
             and h2. Black: king f8, queen d5, pawns f7, g7 and h7. White
             to move.
  Line:      1. Bh6+ unblocks the rook d1, which now attacks the queen d5,
             and the bishop gives check on the same move. Black must move
             the king, and 2. Rxd5 wins the queen.
  Idea:      The bishop's check means the enemy has no time for the
             recapture.
  Source:    Schematic, built here. The engine gives 1. Bh6+ about +8.5,
             and the queen falls.
```

### Example 5 · The same attack, the bishop on b4 `[C12 L32]`

```text
  Position:  Schematic. White: king g1, rook d1, bishop d2, pawns f2, g2
             and h2. Black: king f8, queen d5, pawns f7, g7 and h7. White
             to move.
  Line:      1. Bb4+ checks the king f8 along the diagonal b4-e7-f8 and
             unblocks the rook at the same time. After the king moves,
             2. Rxd5 wins the queen.
  Idea:      Two squares give check; check both of them before you choose.
  Source:    Schematic, built here. The engine gives 1. Bb4+ about +8.2.
```

### Example 6 · The unblocked rook hits a rook `[C12 L32]`

```text
  Position:  Schematic. White: king g1, rook d1, bishop d2, pawns f2, g2
             and h2. Black: king f8, rook d5, pawns f7, g7 and h7. White to
             move.
  Line:      1. Bh6+ Kg8 2. Rxd5 wins the rook d5. White was three points
             up before the move and eight after it.
  Idea:      The target does not have to be the queen.
  Source:    Schematic, built here. The engine gives 1. Bh6+ about +8.
```

### Example 7 · The same, with the bishop on b4 `[C12 L32]`

```text
  Position:  Schematic. White: king g1, rook d1, bishop d2, pawns f2, g2
             and h2. Black: king f8, rook d5, pawns f7, g7 and h7. White to
             move.
  Line:      1. Bb4+ Kg8 2. Rxd5 wins the rook. The line stays winning
             after every black reply.
  Idea:      The pattern repeats on another square; the gain is the same.
  Source:    Schematic, built here. The engine gives 1. Bb4+ about +8.
```

### Example 8 · The king on d8 `[C12 L32]`

```text
  Position:  Schematic. White: king g1, rook d1, bishop d2, pawns f2, g2
             and h2. Black: king d8, queen d5, pawns f7, g7 and h7. White
             to move.
  Line:      1. Ba5+ checks the king d8 along a5-b6-c7-d8 and unblocks the
             rook d1, which attacks the queen d5. The king must move, and
             2. Rxd5 wins the queen.
  Idea:      The checking square moves with the king's square.
  Source:    Schematic, built here. The engine gives 1. Ba5+ about +7.9.
```

### Example 9 · The bishop in front of a rook on the e-file `[C12 L32]`

```text
  Position:  Schematic. White: king g1, rook e1, bishop e3, pawns f2, g2
             and h2. Black: king f8, queen e6, pawns f7, g6 and h7. White
             to move.
  Line:      1. Bh6+ unblocks the rook e1, which attacks the queen e6.
             After 1... Kg8 comes 2. Rxe6, and the pawn f7 takes the rook
             back: a queen for a rook.
  Idea:      It does not matter if the rook is taken afterwards; the queen
             was worth more.
  Source:    Schematic, built here. The engine gives 1. Bh6+ about +5.1.
```

### Example 10 · The better square on the same board `[C12 L32]`

```text
  Position:  Schematic. White: king g1, rook e1, bishop e3, pawns f2, g2
             and h2. Black: king f8, queen e6, pawns f7, g6 and h7. White
             to move.
  Line:      1. Bc5+ is the engine's first choice: it checks along
             c5-d6-e7-f8 and also covers e7, so the king cannot escape
             towards the queen. 2. Rxe6 wins her.
  Idea:      Between two checking squares, the one that covers more of the
             king's squares is better.
  Source:    Schematic, built here. The engine gives 1. Bc5+ as its first
             choice, about +6.1.
```

### Example 11 · The bishop on the b-file `[C12 L32]`

```text
  Position:  Schematic. White: king g1, rook b1, bishop b2, pawns f2, g2
             and h2. Black: king f8, queen b5, pawns f7, g7 and h7. White
             to move.
  Line:      1. Ba3+ checks the king f8 along a3-b4-c5-d6-e7-f8 and
             unblocks the rook b1, which attacks the queen b5. After the
             king moves, 2. Rxb5 wins the queen.
  Idea:      The same idea works on any file, with any two line pieces.
  Source:    Schematic, built here. The engine gives 1. Ba3+ as its first
             choice, about +8.5.
```

### Example 12 · The rook takes on f6 `[C5 L77]`

```text
  Position:  White Ng5, Qh4, Rf3, Re1, Kg1, pawns d4 h3 a2 b2 f2 g2. Black
             Rd8, Re8, Kg8, Qc7, Nf6, pawns a7 f7 g7 c6 e6 g6 c5. White to
             move.
             FEN 3rr1k1/p1q2pp1/2p1pnp1/2p3N1/3P3Q/5R1P/PP3PP1/4R1K1
  Line:      1.Rxf6 gxf6 2.Qh7+ Kf8 3.Nxe6+ Rxe6 4.Rxe6 fxe6 5.Qxc7 and White
             wins.
  Idea:      The rook sacrifice opens the file, and each following move
             uncovers another attack on the queen.
  Source:    "Xie v Yu", level 5 file, puzzle 141.
```

### Example 13 · The bishop has no retreat `[C5 L77]`

```text
  Position:  White Nd4, Bb3, Ra1, Nb1, Bc1, Qd1, Ke1, Rh1, pawns e4 a2 b2 c2
             f2 g2 h2. Black Ra8, Bc8, Qd8, Ke8, Bf8, Ng8, Rh8, Nc6, pawns
             c7 f7 g7 h7 a6 d6 b5. Black to move.
             FEN r1bqkbnr/2p2ppp/p1np4/1p6/3NP3/1B6/PPP2PPP/RNBQK2R
  Line:      1...Nxd4 2.Qxd4 c5 3.Qd5 Be6 4.Qc6+ Bd7 5.Qd5 c4 and the bishop
             on b3 is trapped.
  Idea:      The pawn moves uncover the attack on the queen, and each queen
             move loses a square until the bishop is caught.
  Source:    "Ruy Lopez trap after white plays Nxd4", level 7 file, puzzle 114.
```

### Example 14 · The rook goes to g1 `[C5 L79]`

```text
  Position:  White Rc6, Qe5, Bb2, Kg2, pawns b5 a3 f2. Black Kh7, Qd5, Rd1,
             pawns f7 h6 g5 e4. Black to move.
             FEN 8/5p1k/2R4p/1P1qQ1p1/4p3/P7/1B3PK1/3r4
  Line:      1...Rg1+ 2.Kh2 Rh1+ with a perpetual check, and the game was
             drawn.
  Idea:      The rook checks on g1 and h1, and the king cannot escape the
             repetition.
  Source:    "Careless move (Qg3-e5)", level 7 file, puzzle 87.
```

### Example 15 · The rook goes to e2 `[C5 L79]`

```text
  Position:  White Ke4, Ra2, pawns c6 d5 f3 g2. Black Kd6, pawns c7 h7 g6 b3
             c3. White to move.
             FEN 8/2p4p/2Pk2p1/3P4/4K3/1pp2P2/R5P1/8
  Line:      1.Re2 c2 2.Kd4 c1=Q 3.Re6 mate.
  Idea:      The rook steps back to e2 and gives the king the d4 square, and the
             new queen on c1 blocks her own king.
  Source:    "Never resign a won position (16)", level 7 file, puzzle 71.
```


## Where each part comes from

- `[C1 L80]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the tactics module, the discovered-attack lesson and its exercises. The lecture says the discovered CHECK has its own module, coming next. Sent 2026-12-07.
- `[C12 L32]` From the opening lessons of the section on discovered attack. No boards came with them: the transcript gives one position and definitions. All eight examples here are schematic, built from those ideas, and every line was checked with Stockfish 19.
- `[C5 L77]` Lecture on the discovered attack, 12/9/2026. The examples are level 5 and level 7 puzzles; the lecture's games are not in the files.
- `[C5 L79]` Lecture on discoveries that also win a tempo, 12/9/2026. The examples are level 7 puzzles; the lecture's games are not in the files.

