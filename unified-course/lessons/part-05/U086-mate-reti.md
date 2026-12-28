# U086 · Reti's mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces

**Merges 1 source lesson:** C5 L237 *Reti'S Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Reti's mate

1. The queen is given on d8: the sacrifice pulls the king out. The bishop checks with discovery and the rook behind it gives the second check: a double check forces the king to move, since he cannot block both lines, and the bishop mates on d8 with the rook's support. It came from a real game: Reti beat Tartakower with it in Vienna, and some games create the names. Check every check: the forcing moves show the way. `[C5 L237]`
2. Procedure: look for a queen sacrifice that opens a line and pulls the king; check if your bishop can give double check, keeping the rook behind the bishop; drive the king to the mating square; mate with the bishop. Use it when his king can be pulled from the corner, your bishop and rook share a diagonal, a queen sacrifice opens the line, and he has no piece to block. Limit: the sacrifice fails when his king can stay put; count his legal squares after the queen goes. `[C5 L237]`

## Examples

### Example 1 · The bishop mates on d8 `[C5 L237]`

```text
  Position:  White Kc1, Rd1, Rh1, Bf1, Bg5, Ng1, pawns a2 b2 c2 f2 g2 h2.
             Black Kc7, Qe5, Ra8, Rh8, Bc8, Bf8, Ne4, Nb8, pawns c6 a7 b7
             f7 g7 h7. White to move.
             FEN rnb2b1r/ppk2ppp/2p5/4q1B1/4n3/8/PPP2PPP/2KR1BNR
  Line:      1.Bd8 mate.
  Idea:      The queen was given on d8 to pull the king to c7. The bishop
             on g5 gives the check, and the rook on d1 guards it.
  Source:    Reti v Tartakower, Vienna 1910, 1-0. Moves replayed.
```

- Example 2 - The Bishops Take Turns `[C5 L237]` is the same position and line as U068 Example 2 ([U068](U068-mate-boden.md)).

## Where each part comes from

- `[C5 L237]` Lecture on Reti's mate, with the game Reti against Tartakower, Vienna 1910, 12/9/2026. The second example is a level 1 puzzle.

