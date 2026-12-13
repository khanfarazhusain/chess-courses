# U222 · The fortress: the draw you build

*Part 12: Endgames*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U004](../part-01/U004-pawn-moves.md) How the pawn moves and captures, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U130](../part-07/U130-targets-first.md) Targets before moves; dream the final position first, [U168](../part-09/U168-passed-pawns.md) Passed pawns: push them, stop them, blockade them, [U171](../part-09/U171-pawn-chains.md) Pawn chains: play in the direction of the chain, [U181](../part-10/U181-attack-prepare.md) Preparing the attack: weaknesses, pieces and the centre, [U198](../part-11/U198-plan-what.md) What a plan is: the count of what each side can exploit, [U205](U205-endgame-what.md) What makes a position an endgame, and why endgame knowledge lasts, [U209](U209-key-squares.md) Key squares

**Merges 3 source lessons:** C1 L69 *The Fortress: The Draw You Build*; C5 L154 *The Fortress*; C5 L155 *The Fortress Against Him*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Building a fortress when down material (course 1, lecture 69)

1. DOWN TWO OR THREE PAWNS IN AN ENDGAME, STOP PLAYING NORMALLY and aim for a barrier that cannot be broken open (L63, L86). TRADE PAWNS, NOT ONLY PIECES: fortresses are broken by pawn breakthroughs, so the last pawns are the most valuable things on the board (L44); in a bad endgame, the fortress is the plan and the pawn trades are the method (L44). THE WRONG ROOK PAWN: sacrifice everything else to put your king in the corner of the OPPOSITE colour to his bishop, and the pawn cannot be promoted (L57); if his bishop is the attacker, your pawns go on the other colour and your king goes to the corner (L57). AGAINST A BISHOP, PUT YOUR PAWNS ON THE OTHER COLOUR so it can never attack the blockade; the bishop then has no target at all (L49). A LOCKED STRUCTURE plus a rook that has no entry square is a draw with a piece less: that is the shape to look for (L30). SACRIFICE A PIECE FOR HIS LAST PAWN if that is what the barrier needs: a draw is a draw (L19). ENGINES SCORE THESE POSITIONS +4 AND THEY ARE DEAD DRAWN: trust the geometry, not the number (L34); practise holding one against an engine from a known position, the moves look passive and are exactly right (L34). RECOGNISE IT EARLY, AT MINUS ONE OR TWO, not at minus six: by then the pawns are gone and there is nothing to build with (L43). Ask what your opponent needs to break through, then take that one thing away: a pawn, a file, or the square in front of the pawn (L63). `[C1 L69]`
2. Limit: a fortress that needs your king on two squares at once is not a fortress. Most bad endgames have no barrier, and shuffling in hope only loses faster; then the correct choice is maximum activity, not the wall (L63). And a fortress disappears the moment he keeps one pawn he can sacrifice to open a file. `[C1 L69]`

## A fortress is a position he cannot enter (course 5, lecture 154)

3. A FORTRESS IS A POSITION HE CANNOT ENTER: he has more material and still no road into your camp. IT IS A DRAWING TOOL: when you are a piece down, a fortress saves half a point. PICK THE ENTRY SQUARES: list the squares he would use, then close them, with one piece if you can, and do not open the position to look for more. THE BISHOP IS OFTEN THE GUARD: a bishop moves back and forth and holds the same square for ever. THE BLOCKADE IS PART OF IT: a pawn that cannot move cannot open the road. HIS KING CANNOT JOIN: when his king has no square to enter, his extra material does nothing. IT IS EASIER TO DRAW THAN TO WIN: make your position solid and wait. Procedure: find the squares he needs to enter; cover them with your pieces; blockade the pawn that could open a road; hold the same squares and take the draw. `[C5 L154]`
4. Use: when you are material down and cannot attack; when his extra piece has no good square; when a pawn can be blocked for ever; when you want a draw against a stronger player. `[C5 L154]`
5. Limit: a fortress that has one open road is not a fortress. One entry square and his extra piece wins the game. `[C5 L154]`

## Keep it closed: pins, pawn wall and king as blocker (course 5, lecture 155)

6. TAKE THE PIN AND SMILE: a pin on your piece can help you, because it keeps the piece on the square he needs (let your piece stay pinned if it holds the square). NO ENTRY POINT IS THE GOAL: he may have more pieces, none of them can come in. THE PAWN IS THE WALL: a blocked pawn chain has no holes, and his pieces cannot pass it; keep the pawns blocked. THE KING CAN BE A BLOCKER: in the ending your king is a strong piece, and it can stand in front of his pawns. HE MUST BREAK THE WALL: he has to give material to open it, and that costs him the win. DO NOT ATTACK: in a fortress you keep the position closed and take the draw, without opening the position for a chance. IT WORKS AGAINST COMPUTERS: a closed position gives the engine nothing to calculate. Procedure: see where he would enter; block the pawns in front of his pieces; put your king on the key square; wait and take the draw. `[C5 L155]`
7. Use: when the position is closed; when you are a piece down but solid; when his pawns cannot move; when you need half a point more than a risk. `[C5 L155]`
8. Limit: a fortress needs every pawn blockaded. One pawn that can move opens the wall, and the position is lost. `[C5 L155]`

## Examples

### Example 1 · the wrong rook pawn (schematic) `[C1 L69]`

```text
  Position:  Black king on a8, Black pawn a7, White bishop on the light
             squares, White king free to roam.
  Line:      White's bishop can never control a8, the pawn cannot be forced
             off a7 without the king leaving the corner, and the game is drawn
             whatever White does.
  Idea:      The corner of the opposite colour is a wall, not a coincidence
             (L57).
  Source:    Chess Mastery Manual, wrong rook pawn, schematic
```

### Example 2 · the barrier that fails (schematic) `[C1 L69]`

```text
  Position:  Black has two pawns on the same colour as White's bishop and his
             king on the wrong side of them.
  Line:      White's bishop attacks both pawns, the king comes to help, one
             pawn falls and the second follows: there was no barrier to build.
  Idea:      Pawns on the bishop's colour are targets, not a fortress (L49).
  Source:    Chess Mastery Manual, failed fortress, schematic
```

### Example 3 · Reshevsky against Petrosian `[C5 L154]`

```text
  Position:  White Kg1, Qf4, Re1, Re3, Bb2, Bg4, pawns a3 c3 d4 e5 g2 h2.
             Black Kg8, Qe8, Rd8, Re7, Bg6, Nc6, pawns a5 b5 c4 f7 g7 h7.
             Black to move.
             FEN 3rq1k1/4rppp/2n3b1/pp2P3/2pP1QB1/P1P1R3/1B4PP/4R1K1
  Line:      25...Re6 26.a4 Ne7 27.Bxe6 fxe6 28.Qf1 Nd5 29.Rf3 Bd3
             30.Rxd3 cxd3 31.Qxd3 b4 and the game was drawn.
  Idea:      Black gives a rook for the bishop so that the knight can reach
             d5 and blockade the pawns, and nothing can enter the position.
  Source:    Reshevsky - Petrosian, Zurich 1953. Moves checked by replay.
```

### Example 4 · The bishop goes to f5 `[C5 L154]`

```text
  Position:  White Kb6, Rf4, Be4. Black Kd7, pawns e3 e2. White to move.
             FEN 8/3k4/1K6/8/4BR2/4p3/4p3/8
  Line:      1.Bf5+ Kd6 2.Rd4+ Ke7 3.Re4+ Kd8 4.Bd7 e1=Q 5.Bb5, and the checks
             continue, so White draws.
  Idea:      White cannot win, so the bishop and the rook check from a distance
             and hold the draw, because the pawns cannot queen in peace.
  Source:    "Endgame study - R. Reti", level 9 file, puzzle 39.
```

### Example 5 · Adams against Hydra `[C5 L155]`

```text
  Position:  White Kd3, Qb3, Rh1, Bf5, Nd5, pawns a2 c4 e4 g4 b5 h5. Black
             Kh8, Qd6, Rb7, Re8, Bc5, pawns a3 d4 e5 f6 h6 g7. White to move.
             FEN 4r2k/1r4p1/3q1p1p/1PbNpB1P/2PpP1P1/pQ1K4/P7/7R
  Line:      65...Re8 and the players agreed a draw, because no black piece can
             enter the white camp.
  Idea:      The knight on d5 and the bishop on f5 block the pawns, and every
             road into the position is closed. That is the fortress.
  Source:    Adams - Hydra, London 2005, game 2. Moves checked by replay.
```

### Example 6 · The knight goes to c3 `[C5 L155]`

```text
  Position:  White Kh5, Bc1, Ne2, pawns c7 d6 f6 e5 e3 b2. Black Kh7, Rh8, Bg8,
             pawns d7 f7 e6 b3 a2 c2. White to move.
             FEN 6br/2Pp1p1k/3PpP2/4P2K/8/1p2P3/pPp1N3/2B5
  Line:      1.Nc3 a1=N 2.Na2 bxa2 3.c8=Q Nb3 4.Qxc2 mate.
  Idea:      White keeps the position closed and queens a pawn, and the black
             pieces have no square to use.
  Source:    "Mate in 4 (Krabbe)", level 9 file, puzzle 73.
```


## Where each part comes from

- `[C1 L69]` "Chess Mastery Manual: 400 to 3000 Elo" (other courses), the chapters on fortress construction. Sent 2026-12-07.
- `[C5 L154]` Lecture on the fortress, 12/9/2026. The examples are level 9 puzzles; the lecture's games are not in the files.
- `[C5 L155]` Second lecture on the fortress, 12/9/2026. The examples are level 9 puzzles; the lecture's game, Adams against a computer, is not in the files.

