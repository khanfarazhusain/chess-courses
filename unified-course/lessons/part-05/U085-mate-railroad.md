# U085 · The train (railroad) mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U060](U060-mate-patterns.md) Mating patterns: why named mates save time

**Merges 2 source lessons:** C1 L113 *The Train Mate: The King Walks Along The Tracks*; C5 L236 *The Railroad Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The railroad mate

1. The picture: your queen on one file and your rook on the next are the two tracks; his king stands on the file between them, the train car, and can only move along it [L16, L12]. It is a process, not a shape, a way of mating: two parallel tracks cut the board like rails, the king is dragged up the board, each check taking one rank, and he cannot cross the tracks, the second piece covering the file. The march is forced: the rook checks from its track, he steps one square along his file, the queen checks from hers, he steps again, alternating until the last square [L22, L13]; force him with every check, he has no time to defend; it is fast and safe, good when the clock is short; learn the order of the checks, the sequence being the pattern. The mate square is on the edge: the last move is the queen arriving beside the king while the rook guards her (the lecture calls the rook her guard, not her partner) [L51, L31]. Off the edge it needs a third piece to cover the square outside the track, the same rule as the coffin mate [L109, L37]. It also runs along a rank, the tracks two ranks, the king walking sideways and mated on the file instead [L43, L35]. If the king hides behind a pawn or piece on his track, the queen simply takes it and the capture is the mate [L73, L19]. The first move is often a sacrifice to get him onto the track at all, a bishop given on b7, a rook given to remove the pawn on g7 [L41, L38]. `[C1 L113, C5 L236]`
2. Procedure: look for the two adjacent files your queen and rook already control; if his king is between them the march is a counting exercise [L35, L43]; start with a check on the side of his king he cannot cross, keep the two heavy pieces on neighbouring lines, follow with the second piece, repeat up the board, pushing him to the edge step by step, mate on the edge. Drive him with the piece that covers more, each check leaving him one square, and the pattern repeats [L22, L40]; take the blocker without hesitation, a pawn on his track being a gift because the capture comes with mate [L73, L19]. Learn it as the endgame finisher: queen and rook against a bare king is this mate, the lecture's exercises all the same rhythm [L16, L61]. Use it when his king has no defender near or is in the open, you have a rook and a queen, and the clock is short. `[C1 L113, C5 L236]`
3. Limits: if he can step off the track sideways the march stops and the checks run out, the third piece (or the edge) being the whole condition [L34, L109]; a queen arriving without the rook guarding her is a queen given away; the railroad stops when his piece can block a track, so count his blocks and his checks first. `[C1 L113, C5 L236]`

## Examples

### Example 1 · the straight march (schematic) `[C1 L113]`

```text
  Position:  black king on d3; White rook on the e-file, White queen on the
             c-file; nothing between them and the king's file.
  Line:      Re3+ Kd4, Qc3+ Kd5, Re5+ Kd6, Qc5+ Kd7, Re7+ Kd8, Qc7 mate -
             six checks and the king never had a choice.
  Idea:      Two tracks, one car, and a forced march to the edge (L13, L16).
  Source:    mating patterns, train-mate lesson, schematic
```

### Example 2 · the hiding king (schematic) `[C1 L113]`

```text
  Position:  black king on g7 with his own pawn on h7 beside him and his own
             rook on g8; the h-file is the track he wants to hide on.
  Line:      The rook checks on the seventh, he steps to h6/h8, and the queen
             takes the pawn on h7 - the capture is the mate, with the rook
             guarding her.
  Idea:      Hiding behind a pawn does not help: the pawn is the last square he
             needed (L73, L19).
  Source:    mating patterns, train-mate exercises, schematic
```

- Example 1 - The Rook Mates On G6 `[C5 L236]` is the same position and line as U015 Example 4 ([U015](../part-02/U015-ladder-mate.md)).
- Example 2 - The Rook Mates On H8 `[C5 L236]` is the same position and line as U015 Example 3 ([U015](../part-02/U015-ladder-mate.md)).

## Where each part comes from

- `[C1 L113]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the mating-patterns section, the train mate in two parts. Sent 2026-12-07.
- `[C5 L236]` Lecture on the railroad mate, with the game Duras against Bross, 1958, 12/9/2026. The second example is Rubinstein against Berger, Carlsbad 1907.

