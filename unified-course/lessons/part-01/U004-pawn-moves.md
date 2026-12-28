# U004 · How the pawn moves and captures

*Part 1: The game and its rules*

**Builds on:** [U001](U001-glossary.md) First words: a glossary of every term in the course, [U003](U003-board.md) The board, the pieces and the starting position

**Terms met here before their full lesson** (their basic meaning is in [U001](U001-glossary.md), the glossary): *outpost* → [U142](../part-08/U142-outposts.md); *hole* → [U155](../part-08/U155-weakness-create.md); *backward pawn* → [U167](../part-09/U167-backward-pawn.md); *pawn chain* → [U171](../part-09/U171-pawn-chains.md).

**Merges 2 source lessons:** C1 L2 *How The Pawn Moves And Captures*; P37 P10 *Pawns Do Not Go Backwards*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## How the pawn moves

1. Perspective: our king stands on the 1st rank and our pawns on the 2nd whether we are White or Black, ranks counted from our own side, while square names never flip (our king is e1 as White and e8 as Black; h8 is h8 for both), which is why a diagram with Black at the bottom reads one rank off: trust the square name, not the rank count. From its starting rank a pawn may go one or two squares, afterwards one at a time forever. A man squarely in front stops it completely, no one-square, two-square move or capture: that pawn is blocked (all pawns are free at the start; after 1.e4 e5 those two block each other and neither can be pushed again). It moves straight forward and captures one square diagonally forward, never straight ahead or backwards, and capturing is a choice: it attacks the two diagonal squares in front, and a man there may be taken or left. On a real board the captured man leaves the board first, then your pawn is set on the empty square; never drag your piece through the enemy man (online the software does it; over the board nobody does), a habit worth drilling once on a real board because no computer game teaches it. Count a pawn in squares, not moves: from its 2nd rank it is five moves from promotion, from the 4th two, and that number makes it fast or slow. Look for a pawn move with two questions in order: can it move at all (what is in front?), and does it want to capture (what is diagonally in front?). A blocked pawn is not a blunder by itself: it is what a pawn chain is made of, and the square in front of it is a good home for a knight or bishop (N14). Limit: P10 is the same rule in principle form; nothing here contradicts a notes id. `[C1 L2]`

## Forward only: every pawn push is permanent (P10)

2. The pawn is the one man that can never go back, so every push is permanent and either weakens squares or does not, with no undo: before pushing check what it weakens, and do not advance a pawn two squares past its neighbours if that creates a permanently weak square or a backward pawn behind it. ...f5 where White can later plant a knight on e5 is a mistake: e5 becomes permanently White's and nothing can be kicked off it because the f-pawn is gone, whereas kept on f7 the pawn can kick that knight with ...f6 whenever you want, an option with value even if never used. The same move where the pawn belongs (the Dutch ...f5 with ...Nf6 and ...d6, when f6 is no outpost for White) weakens nothing permanently: e5 can still be challenged and a piece on g5 or h4 is chased with ...h6 or ...g6. Ask three questions before a push: which squares can never be defended by a pawn again; did I create a backward pawn behind it; can the opponent put a piece on the weakened square. Push pawns as a wave: adjacent pawns advancing together keep supporting each other, while non-adjacent pawns (d5 and f5) break the harmony and leave the square between permanently weak; advancing all your pawns in a mass is fine as long as none is left behind and no square between them is handed over. Limits: pushing far is not wrong by itself (c5 after a queenside chase that hands the opponent a hole on d5 is exactly the case to avoid); the rule says check what you permanently give away, not "do not move pawns"; and if no enemy piece can reach the weakened square in the foreseeable future, the weakness is theoretical and the space is real. `[C1 L2, P37 P10]`

## Examples

### Example 1 · the two blocked pawns (schematic) `[C1 L2]`

```text
  Position:  the starting position.
  Line:      1.e4 e5. Both e-pawns now stand in front of each other and
             neither can move again: no push, no capture.
  Idea:      A pawn's mobility is decided by the single square in front of
             it. The two freest pawns on move one become the two most stuck
             pawns on move two, and they stay stuck until one is captured.
  Source:    pawn lesson, schematic
```

### Example 2 · a pawn may take, but is not obliged to (schematic) `[C1 L2]`

```text
  Position:  White pawn e4, black pawn f5. White to move.
  Line:      1.exf5, or 1.e5, or any piece move - all three are legal.
  Idea:      The black pawn on f5 stands one square diagonally in front of
             White's e4 pawn, so it can be taken. It can also be left alone
             and the e-pawn pushed to e5. The geometry is fixed; the choice
             belongs to the player.
  Source:    pawn lesson, schematic
```


## Where each part comes from

- `[C1 L2]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the pawn lesson. Sent 2026-12-07.

