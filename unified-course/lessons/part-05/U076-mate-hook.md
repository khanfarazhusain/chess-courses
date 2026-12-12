# U076 · The hook mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](U059-mating-net.md) Building the mating net: take the escape squares, [U060](U060-mate-patterns.md) Mating patterns: why named mates save time

**Merges 2 source lessons:** C1 L112 *The Hook Mate: Six Elements And A Rook At The Start Of The Hook*; C5 L222 *The Hook Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The hook mate

1. The shape is a hook: the rook sits at the start of it and checks the king along the rank or file, covering three escape squares at once [L51, L13] and delivering the mate beside his king. The knight is the second element: it covers one more square and cannot be taken because a third piece defends it, a pawn, bishop or the king; the professor insists the defender usually does a second job too, guarding an escape square; the knight guards the rook, which is why the king cannot take it, and a pawn guards the knight, the chain making the mate solid. The count is six: two escape squares (E1 and E2), the knight's guard, the knight, his king, your rook; five if his king is already on the edge, because then E2 is the edge itself [L35, L43]. The blockers can be his: his own pawn, rook, bishop or queen on E1 or E2 does your work (one exception at the tip of the hook: not his bishop or queen, which could capture your rook [L37, L17]); the hook needs that wall. It comes from pawn pushes (the h-pawn often makes the hook) and is common in practice: learn it and you see it. `[C1 L112, C5 L222]`
2. The method: force his king onto the square of the hook, then bring the rook to the start of the hook; the knight reaches f6/g6-style squares with tempo, often by a discovered double check [L82, L22]. The hook often comes in pairs: one knight move creates the same shape on two neighbouring squares, so whichever way he runs the rook mates on the other [L83, L13]. The sacrifices are to clear the file for the rook or to pull the king onto the hook's square: a bishop given on b8, a queen on a5, a knight given to the bishop that blocks the mate [L41, L38]. `[C1 L112]`
3. Count the six elements rather than looking for a "pattern": if four are in place the mate is usually two moves away [L43, L35]. Put the knight where it both covers a square and is defended, then check whether his king has a second square to run to [L31, L8]; use the king as the knight's guard in the endgame, free and covering a square [L61, L13]; expect the blocker to be his own piece near the edge, castled kings building this shape with their own pawns [L62, L29]. Procedure: find the square where the rook can mate, put the knight where it guards it, guard the knight with a pawn, mate and confirm his blocks. Use it when his king is on the edge, your knight is near his corner, a pawn can guard the knight, and his own piece blocks his flight. `[C1 L112, C5 L222]`
4. Limits: his bishop or queen at the tip of the hook takes the rook and the net is a piece lost [L17, L34]; an undefended knight is just a knight given away [L19]; the hook fails when the knight is not guarded, the king then taking the rook or knight. `[C1 L112, C5 L222]`

## Examples

### Example 1 · the six elements (schematic) `[C1 L112]`

```text
  Position:  black king on g7; your rook able to check along the h-file or the
             seventh rank; your knight able to reach f5/f6 covering one square
             and defended by a pawn; his own pawn blocking the other.
  Line:      The rook checks on the rank, covering three squares; the knight
             covers the fourth and is defended by the pawn; his pawn takes the
             fifth: mate.
  Idea:      Rook three squares, knight one, guard one, his piece the last
             (L51, L100).
  Source:    mating patterns, hook exercises, schematic
```

### Example 2 · the pair of hooks (schematic) `[C1 L112]`

```text
  Position:  his king with two possible squares, both of which are hook
             squares for the same knight.
  Line:      The knight jumps with a discovered double check; if he goes one
             way the rook mates on that square, if he goes the other, the rook
             mates on the other.
  Idea:      One knight move, two hooks - the double check removes his choice
             (L82, L83).
  Source:    mating patterns, hook exercises, schematic
```

### Example 3 · The rook mates on e8 `[C5 L222]`

```text
  Position:  White Kf2, Rg8, Be2, Nf6, pawns a2 e3 d4 e5 h5. Black Ke7,
             Rc7, Ra8, Bf5, Nd8, pawns b5 d5 a6 e6 h6 f7. White to move.
             FEN r2n2R1/2r1kp2/p3pN1p/1p1pPb1P/3P4/4P3/P3BK2/8
  Line:      1.Re8 mate.
  Idea:      The rook mates on e8, the knight on f6 guards it, and his own
             rook on c7 blocks the king's square.
  Source:    Short v Seirawan, Manila Interzonal 1990, 1-0. Moves replayed.
```

### Example 4 · The rook mates on g8 `[C5 L222]`

```text
  Position:  White Kb1, Rg1, Rf7, Ne4, pawns b2 a3 f4 h4. Black Kh8, Rf3,
             Rg8, Nd3, pawns h6 a7 b7. White to move.
             FEN 6rk/pp3R2/7p/8/4NP1P/P2n1r2/1P6/1K4R1
  Line:      1.Rh7+ Kxh7 2.Nf6+ Kh8 3.Rxg8 mate.
  Idea:      The rook sacrifice pulls the king to h7. The knight guards
             g8, and the other rook mates on that square.
  Source:    "Sakalauskas v Chuah", level 5 file, puzzle 424.
```


## Where each part comes from

- `[C1 L112]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the mating-patterns section, the hook mate and its exercises. Sent 2026-12-07.
- `[C5 L222]` Lecture on the hook mate, 12/9/2026. The first example is Short against Seirawan, Manila 1990; the second is a level 5 puzzle.

