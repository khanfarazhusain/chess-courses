# U084 · Pillsbury's mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U013](../part-02/U013-kq-mate.md) King and queen against king: the patterns and the shrinking box, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U039](../part-04/U039-remove-guard.md) Removing the defender (removing the guard), [U040](../part-04/U040-deflection.md) Deflection: force the defender off its duty, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](U059-mating-net.md) Building the mating net: take the escape squares, [U060](U060-mate-patterns.md) Mating patterns: why named mates save time

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *open file* → [U148](../part-08/U148-rook-files.md).

**Merges 2 source lessons:** C1 L107 *Pillsbury'S Mate: Rook Hunts, Bishop Guards Two Squares*; C5 L235 *Pillsbury'S Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Pillsbury's mate

1. Two pieces, two jobs: the rook is the hunter and the bishop guards the two escape squares (on the h-side g7 and h8, on the queenside b7 and a8; L106 is the sibling pattern). The bishop mates on g7 with the rook supporting her from the first rank: the rook comes to g1 after a deflection pulls his queen away from the mating square, and the bishop also cuts the king's flight. The pre-conditions are three: his pawn on g7 (b7) is gone, the file is open for your rook, and the king is shut in by his own two pawns and rook [L62, L35]. The finish is a short sequence: rook to the open file with check, he blocks with a queen or bishop, you take the blocker, and the same rook mates [L22, L75]. The bishop's square is the whole pattern: c6 (or the mirror) guards both squares; when it stands elsewhere the lesson is the repositioning maneuver (check on b7, the king goes back, Bxc6 arrives with tempo). If his rook sits in the corner the bishop takes the shorter diagonal (h6-f8, guarding g7 and g8; or a6-c8): one square of difference, same mate [L49, L51]. The file often has to be opened by sacrifice, a queen given on c6 to remove the guard, then the rook arrives [L41, L38]. The pattern came from analysis (Pillsbury did not play it in the game, it was found after) and he played blindfold, the game one of many at the same time; check the queen's checks, a queen check being a high-priority move. `[C1 L107, C5 L235]`
2. Procedure: look for it whenever his king is castled and the g-pawn (b-pawn) has traded: the two escape squares and the bishop's square are all that is left to check [L29, L35]; put the bishop on c6 first or find the maneuver that gets it there (the pattern is the bishop's square, not the check) [L43, L31]; find the bishop's mating square, deflect the queen that guards g7 (or the piece guarding it), bring the rook to the first rank (look at the first rank for a rook), mate with the bishop; count the blockers he can interpose on the file, queen, then bishop, then rook, and make sure your rook can take each in turn [L19, L75]; the corner variant is worth knowing cold [L49]. Check every check, including checks on the queen. Use it when his king has castled short, his queen guards g7, your rook can reach g1, and your bishop is near his corner. `[C1 L107, C5 L235]`
3. Limits: if his king still has a flight square or the bishop is not on the guarding square, the checks run out and the sacrifices are wasted [L34, L17]; a rook arriving on the file before g7 is cleared gets taken; the mate fails when his queen can return to g7 or take the bishop, so pull her away with a real threat. `[C1 L107, C5 L235]`

## Examples

### Example 1 · queenside version (schematic) `[C1 L107]`

```text
  Position:  black king on b8 with pawns a7 and c7 and his rook on a8; his b7
             pawn gone; White bishop on c6 guarding b7 and a8; White rook able
             to reach b1.
  Line:      Rb1+ and he must block; the rook takes the blocker and mates -
             the bishop's two squares mean the king never escapes.
  Idea:      Rook on the file, bishop on c6, his own pieces closing the box
             (L100, L106).
  Source:    mating patterns, Pillsbury exercises, schematic
```

### Example 2 · the bishop maneuver (schematic) `[C1 L107]`

```text
  Position:  black king b8, his b7 pawn already on c6, White bishop on a6 and
             White rook ready to come to b1.
  Line:      Rb1+ Ka8, then Bb7+ forces Kb8, and Bxc6 takes the pawn: the
             bishop is now the guard and the rook's discovered check is mate.
  Idea:      Move the bishop to the guarding square with tempo, then mate
             (L40, L75).
  Source:    mating patterns, Pillsbury exercises, schematic
```

- Example 1 - The Queen Mates On G7 `[C5 L235]` is the same position and line as U077 Example 1 ([U077](U077-mate-killbox.md)).
- Example 2 - The Rook Mates On F8 `[C5 L235]` is the same position and line as U051 Example 20 ([U051](../part-04/U051-back-rank.md)).

## Where each part comes from

- `[C1 L107]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the mating-patterns section, Pillsbury's mate and its exercises. Sent 2026-12-07.
- `[C5 L235]` Lecture on Pillsbury's mate, 12/9/2026. The examples are level 9 and level 1 puzzles; the Pillsbury game is not in the files.

