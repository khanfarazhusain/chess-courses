# U012 · Stalemate and how not to throw away a win

*Part 1: The game and its rules*

**Builds on:** [U001](U001-glossary.md) First words: a glossary of every term in the course, [U005](U005-promotion.md) Pawn promotion, [U010](U010-check-mate.md) Check, the three defences, and checkmate

**Merges 1 source lesson:** C1 L11 *Stalemate - And How Not To Throw Away A Win*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Stalemate

1. Stalemate is the position where the player to move has no legal move at all, by king, piece or pawn, and is not in check: a draw. A single pawn that can still step ends it (the lecture shows the same position without a pawn, a draw, and with a pawn on a2, where mate follows), but a pawn that cannot move does not help (a pawn on a3 with a4 covered by the enemy king is still zero moves). Mate and stalemate are two halves of one test (L9 defines mate): in check with no defence is checkmate, a win; not in check with no legal move is stalemate, a draw; everything else is just a check or a position. The strong side's duty is to leave the enemy king one square: with king and queen against a bare king the win is a formality and the only way to lose it is to take the last square without giving check, so before the final squeeze count both the king's squares and the enemy's other legal moves, and keep a spare tempo (an unpushed pawn, or a queen move that takes no square) to turn "almost mate" into mate. Watch the mirror trap: a promotion that looks like mate but is not, as the lecture's Qb7?? is captured and the "won" position becomes a long queen-against-king lesson. The weak side's duty is to play on: a lone king can still draw by stalemate, so resigning with only a king throws away a result, a mistake common even among good players short of time; holding the lone king, stay in the corner, take every square given and never resign before mate is on the board, because stalemate is a legitimate defence, not luck. `[C1 L11]`

## Examples

### Example 1 · stalemate in its purest form (schematic) `[C1 L11]`

```text
  Position:  White Kg6 and Qf7; black Kh8. Black to move.
  Line:      Black is not in check: Qf7 attacks g7, h7 and g8, and Kg6 covers
             g7 as well. Every king square is covered and Black has nothing
             else. Draw.
  Idea:      One queen and one king did all of it - the mate was one move
             away (Qg7#) and instead Black has no move at all. This is the
             position the whole lesson is warning about.
  Source:    stalemate lesson, schematic
```

### Example 2 · one pawn that can still step (schematic) `[C1 L11]`

```text
  Position:  White Kh1 and pawn a2; black Kg3 and Qf2. White to move.
  Line:      Qf2 covers g1, g2 and h2, so the king himself has no square - but
             White is NOT stalemated, because 1.a3 (or 1.a4) is legal. After
             the pawn moves the mate is immediate: 1...Qg2#.
  Idea:      Stalemate is decided by the side to move having no legal move at
             all, not by the king alone. One pawn that can still step keeps
             the game alive - here only long enough for the mate.
  Source:    stalemate lesson, schematic
```


## Where each part comes from

- `[C1 L11]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the stalemate lesson. Sent 2026-12-07.

