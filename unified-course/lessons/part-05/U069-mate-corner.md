# U069 · The corner mate and the knight that mates

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces

**Merges 2 source lessons:** C5 L204 *The Knight Delivers The Mate*; C5 L210 *The Corner Mate*

## Key rules

- The knight is the killer. `[C5 L204]`
- The heavy piece takes the squares. `[C5 L204]`
- The mate can come from far away. `[C5 L204]`
- A sacrifice clears the path. `[C5 L204]`
- The pin is illusory. `[C5 L204]`
- Force the checks first. `[C5 L204]`
- Train the pattern, then dream. `[C5 L204]`
- The king is in the corner. `[C5 L210]`
- The rook takes one square. `[C5 L210]`
- A pawn takes another. `[C5 L210]`
- A minor piece mates. `[C5 L210]`
- His queen can be ignored. `[C5 L210]`
- Be aggressive by default. `[C5 L210]`
- The mate is often one move. `[C5 L210]`

## The concept, point by point

1. THE KNIGHT IS THE KILLER. The final check comes from the knight, not from the heavy piece. `[C5 L204]`
2. THE HEAVY PIECE TAKES THE SQUARES. The rook or queen removes the escapes. `[C5 L204]`
3. THE MATE CAN COME FROM FAR AWAY. The lecture says he sees the pattern long before the combination starts. `[C5 L204]`
4. A SACRIFICE CLEARS THE PATH. The queen or rook goes to open the square. `[C5 L204]`
5. THE PIN IS ILLUSORY. A pawn that looks pinned still guards its squares. `[C5 L204]`
6. FORCE THE CHECKS FIRST. Each check limits his replies and shows the next move. `[C5 L204]`
7. TRAIN THE PATTERN, THEN DREAM. Recognition turns a distant idea into a plan you can play. `[C5 L204]`
8. THE KING IS IN THE CORNER. That is the first condition. `[C5 L210]`
9. THE ROOK TAKES ONE SQUARE. It guards the file or the rank beside him. `[C5 L210]`
10. A PAWN TAKES ANOTHER. Even a small pawn can close an escape. `[C5 L210]`
11. A MINOR PIECE MATES. The knight or bishop gives the final check. `[C5 L210]`
12. HIS QUEEN CAN BE IGNORED. The lecture asks whether the threat on your queen matters when mate is available. `[C5 L210]`
13. BE AGGRESSIVE BY DEFAULT. Treat his threats as ordinary moves, not as orders. `[C5 L210]`
14. THE MATE IS OFTEN ONE MOVE. He expects the queen to move; the mate comes instead. `[C5 L210]`

## Process: how to apply it

1. Find the knight's mating square. `[C5 L204]`
2. Remove the piece that guards it. `[C5 L204]`
3. Drive the king with checks. `[C5 L204]`
4. Mate with the knight. `[C5 L204]`
5. Identify the corner. `[C5 L210]`
6. Cover the file and the rank. `[C5 L210]`
7. Close the last square with a pawn. `[C5 L210]`
8. Mate with the minor piece. `[C5 L210]`

## Tips

1. Ask which square the knight can mate from. `[C5 L204]`
2. Take that square's guards away first. `[C5 L204]`
3. Count his replies after each check. `[C5 L204]`
4. Count the corner king's squares. `[C5 L210]`
5. Use a pawn to close one of them. `[C5 L210]`
6. Mate with a minor piece. `[C5 L210]`

## When to use it

1. When his king has no step to the g-file. `[C5 L204]`
2. When a knight can reach his corner. `[C5 L204]`
3. When a queen sacrifice clears the guard. `[C5 L204]`
4. When his pieces are crowded. `[C5 L204]`
5. When his king is on a8, h8, a1 or h1. `[C5 L210]`
6. When a pawn can close a square. `[C5 L210]`
7. When your knight is near his corner. `[C5 L210]`
8. When his queen is attacking yours. `[C5 L210]`

## Limits, exceptions and contrary cases

1. A knight mate fails when his king can take the knight. Count the guards on the knight's square before the sacrifice. `[C5 L204]`
2. A corner mate fails when his king can step along the rank to freedom. Count the squares the rook and pawn really cover. `[C5 L210]`

## Examples

- Example 1 - The Knight Mates On C7 `[C5 L204]` is the same position and line as U023 Example 15 ([U023](../part-03/U023-loose-pieces.md)).
### Example 1 · The knight mates on f7 `[C5 L204]`

```text
  Position:  White Kg1, Qf3, Ra1, Rf1, Bc1, Nc3, Ng5, pawns a2 b2 f2 g2
             h2. Black Kg8, Qh4, Rc8, Rd8, Bd6, Nc6, Ng6, pawns a7 b7 c7
             g7 h7. White to move.
             FEN 2rr2k1/ppp3pp/2nb2n1/6N1/7q/2N2Q2/PP3PPP/R1B2RK1
  Line:      1.Qd5+ Kh8 2.Nf7+ Kg8 3.Nh6+ Kh8 4.Qg8+ Rxg8 5.Nf7 mate.
  Idea:      Two knights take turns checking. The queen is given on g8 to
             fill the square, and the knight mates on f7.
  Source:    "King in a corner", level 9 file, puzzle 48.
```

### Example 2 · The knight mates on f2 `[C5 L210]`

```text
  Position:  White Kh1, Rd1, Rf1, Nc3, pawns a2 b2 c2 h2 e4. Black Ke8,
             Rg2, Rg8, Nh3, pawns e5 a7 b7 c7 h7. Black to move.
             FEN 4k1r1/ppp4p/8/4p3/4P3/2N4n/PPP3rP/3R1R1K b
  Line:      1...Rg1+ 2.Rxg1 Nf2 mate.
  Idea:      The rook sacrifice pulls a rook to g1. The knight mates on f2,
             and his own pieces block the king's squares.
  Source:    "Cochrane v Staunton", level 5 file, puzzle 688.
```

### Example 3 · The rook mates on h8 `[C5 L210]`

```text
  Position:  White Kh1, Rd1, Rg2, Bf1, Nf7, pawns a2 c2 h2 b4 f5. Black
             Kc7, Rb8, Rg8, Bc5, Bb7, Ne4, pawns b5 a6. Black to move.
             FEN 1r4r1/1bk2N2/p7/1pb2P2/1P2n3/8/P1P3RP/3R1B1K b
  Line:      1...Ng3+ 2.hxg3 Rh8+ 3.Nxh8 Rxh8 mate.
  Idea:      The knight sacrifice opens the h-file. One rook is given on
             h8, and the other mates on the same square.
  Source:    "Bishops dominate", level 3 file, puzzle 280.
```


## Where each part comes from

- `[C5 L204]` Lecture on the Arabian pattern in a real game, with the Steinitz game of 1860, 12/9/2026. The examples are level 5 and level 9 puzzles; the Steinitz game is not in the files.
- `[C5 L210]` Lecture on the corner mate, 12/9/2026. The examples are level 5 puzzles; the lecture's game, Micropolis against Farago, 1988, is not in the files.

