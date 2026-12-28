# U093 · The coffin mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U013](../part-02/U013-kq-mate.md) King and queen against king: the patterns and the shrinking box, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](U059-mating-net.md) Building the mating net: take the escape squares, [U060](U060-mate-patterns.md) Mating patterns: why named mates save time

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *hole* → [U155](../part-08/U155-weakness-create.md).

**Merges 2 source lessons:** C1 L108 *The Coffin Mate: Queen And Rook In A Three By Three Box*; C1 L109 *The Coffin Mate Away From The Edge*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The box mate

1. The box is three by three with his king, your queen and your rook all inside it: a box mate, not an edge mate [L13, L16]. The rule that makes it work: queen and rook must be connected by a diagonal; on the same file or rank they leave one square uncovered, always the square a knight's move from the queen [L8, L102]. The roles: the rook mates and guards one escape square; the queen guards three and is the helper a knight's move from the mating square [L31, L19]; that single fact tells you where both pieces go: put the queen, then read the square [L43, L100]. Off the edge it needs one more thing: the square just outside the box must be controlled by a third piece of yours or occupied by one of his (his rook, knight or pawn will do) [L62, L37]; the one exception is that the blocker may not be his bishop or queen, which can capture your hunting rook [L17, L49]. The method: get the queen inside the box, drive the king onto the mating square, and bring the rook in on the diagonal [L22, L41]. The sacrifices are for lines: the box is often right and the lines are not: a knight given on e7 removes the defender of the eighth rank, a bishop offered to the knight clears the box's diagonal, a rook given on b6 clears a file. `[C1 L108]`
2. Procedure: draw the three-by-three box in your head around his king and ask two questions: is the queen a knight's move from the mating square, and are queen and rook on one diagonal? [L35, L43]; use the queen to summon him, the check that takes every square but one pushing him onto the mating square [L22, L87]; check the outside square before you commit, a free one meaning the king walks out and your pieces did nothing [L34, L13]; learn it as the endgame finisher, queen and rook against a bare king being the fastest mate there is [L16, L61]. Limit: it fails when the outside square is free, when queen and rook are on the same line instead of a diagonal, or when his bishop or queen can take the hunting rook; all three are one-glance checks [L17, L34]. `[C1 L108]`

## The coffin mate

3. Same box, different address: the mating square is inside the board, so the square just outside the box is always the deciding detail [L108, L13]. That square is closed in only two ways: one of your pieces controls it, or one of his stands on it (his rook on f7, his pawn on e6, your pawn on e5, your bishop on d6) [L37, L62]. The queen does the summoning: her check leaves exactly one square, the mating square a knight's move from her [L22, L87]. Sometimes the first job is to push his rook out of the box onto the escape square: a check on h6 forces it to block, the box closed with his own piece [L41, L73]. Then the king is summoned and the rook enters on the diagonal, the same two-move rhythm as L108 played in the middle of the board [L100]. The pattern is flexible: the lecture mates a king on d4, g5, e5, b6; the box moves with the king, the geometry does not [L43, L35]. `[C1 L109]`
4. Procedure: find the mating square first, the one a knight's move from where your queen can go, with the box around his king [L43, L108]; then find what closes the outside square, and if nothing does, create it: push his rook there with a check, or bring a pawn or bishop to the controlling square [L40, L33]; use it as the winning trick in a lost position, when he is about to mate you, the coffin mate often faster than his attack (the lecture's exercises are that race) [L86, L22]; practise counting the box squares out loud: four escape squares become one after the queen's summoning check, and that one is the mate square [L35, L19]. Limit: off the edge there is one more hole than on it, and a free outside square means the king leaves the box [L34, L13]; his bishop or queen on the outside square is worse than useless, it can take the hunting rook [L17]. `[C1 L109]`

## Examples

### Example 1 · standard coffin (schematic) `[C1 L108]`

```text
  Position:  black king f7 with only one escape square; White rook g6 inside
             the box; White queen able to enter on e6.
  Line:      Qe6 forces the king to the mating square f8, a knight's move from
             the queen; Rg8 mates with the rook and queen connected on the
             diagonal.
  Idea:      Queen summons, rook finishes, one diagonal holds the box
             (L100, L102).
  Source:    mating patterns, coffin exercises, schematic
```

### Example 2 · off the edge with a helper (schematic) `[C1 L108]`

```text
  Position:  black king d4 with three squares; White rook already inside the
             box; a White bishop controlling c5; White queen able to reach d2.
  Line:      Qd2 forces the king onto the mating square c4; Rb4 mates - the
             bishop's control of c5 is the square outside the box.
  Idea:      The third piece covers the one square the box does not
             (L108 point 5, L31).
  Source:    mating patterns, coffin exercises, schematic
```

### Example 3 · his rook closes the box (schematic) `[C1 L109]`

```text
  Position:  black king g5 with four squares; his rook on f6; White queen able
             to reach g3 and a White rook able to enter the box.
  Line:      Qg3 leaves one square; if he takes the pawn on f5, Re5 mates - his
             own rook on f6 closes the outside square, and queen and rook are
             connected on the diagonal.
  Idea:      His piece on the escape square is as good as yours (L37, L108).
  Source:    mating patterns, coffin-off-edge exercises, schematic
```

### Example 4 · push his rook out first (schematic) `[C1 L109]`

```text
  Position:  black king h8, his rook inside the box; White queen and rook
             already waiting.
  Line:      Rh6+ forces his rook to block on h6 - now his rook closes the
             outside square; Qe8 summons the king to the mating square, and the
             rook re-enters with mate.
  Idea:      Two objectives, one order: close the box with his piece, then
             summon the king (L73, L87).
  Source:    mating patterns, coffin-off-edge exercises, schematic
```


## Where each part comes from

- `[C1 L108]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the mating-patterns section, the coffin mate (the box is the coffin) and its exercises. Sent 2026-12-07.
- `[C1 L109]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the mating-patterns section, the coffin mate where the mating square is never on the edge. Sent 2026-12-07.

