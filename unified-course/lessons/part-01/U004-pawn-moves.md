# U004 · How the pawn moves and captures

*Part 1: The game and its rules*

**Builds on:** [U001](U001-glossary.md) First words: a glossary of every term in the course, [U003](U003-board.md) The board, the pieces and the starting position

**Terms met here before their full lesson** (their basic meaning is in [U001](U001-glossary.md), the glossary): *outpost* → [U142](../part-08/U142-outposts.md); *hole* → [U155](../part-08/U155-weakness-create.md); *backward pawn* → [U167](../part-09/U167-backward-pawn.md); *pawn chain* → [U171](../part-09/U171-pawn-chains.md).

**Merges 2 source lessons:** C1 L2 *How The Pawn Moves And Captures*; P37 P10 *Pawns Do Not Go Backwards*

## Key rules

- Two squares, once. `[C1 L2]`
- A man in front stops it. `[C1 L2]`
- It moves one way and captures another. `[C1 L2]`
- Capturing is a choice. `[C1 L2]`

## The concept, point by point

1. PERSPECTIVE. Our king stands on the 1st rank and our pawns on the 2nd, whether we are white or black; ranks are counted from our own side. The square names never flip: our king is e1 as white and e8 as black, and h8 is h8 for both players. `[C1 L2]`
2. FORWARD ONLY. The pawn is the one man that can never go back. Already: (P10 [→U004]) - that entry is this rule turned into a principle. `[C1 L2]`
3. TWO SQUARES, ONCE. From its starting rank a pawn may go one square or two. Once it has left that rank it goes one square at a time, forever. `[C1 L2]`
4. A MAN IN FRONT STOPS IT. A pawn cannot pass through anything: with a piece or pawn squarely in front of it, it has no move at all - not one square, not two, and no capture either. That pawn is BLOCKED. `[C1 L2]`
5. IN THE STARTING POSITION every pawn is free. After 1.e4 e5 those two pawns block each other and neither side can push them again. `[C1 L2]`
6. IT MOVES ONE WAY AND CAPTURES ANOTHER. Straight forward to move, one square diagonally forward to capture. There is no capture straight ahead and none backwards. `[C1 L2]`
7. CAPTURING IS A CHOICE. A pawn attacks the two diagonal squares in front of it; a man standing there may be taken, and may just as well be left while something else is played. `[C1 L2]`
8. ON A REAL BOARD the captured man leaves the board first, then your pawn is lifted and set down on the empty square. Never drag your piece through the enemy man - online the software does it for you, over the board nobody does. `[C1 L2]`
9. Every pawn push is permanent: before pushing, check what it weakens. Do not advance a pawn two squares past its neighbours if that creates a permanently weak square or a backward pawn behind it. `[P37 P10]`
10. Pawns cannot retreat, so each push either weakens squares or does not - and there is no undo. Therefore: `[P37 P10]`
11. ...f5 in the position where White can later plant a knight on e5 is a mistake: e5 becomes permanently White's, and Black can never kick anything off it because the f-pawn is gone. Keep the pawn back on f7 and the same knight can be kicked with ...f6 whenever you want - the option has value even if you never use it. `[P37 P10]`
12. The same move played in a position where the pawn really belongs there (the Dutch structure ...f5 with ...Nf6 and ...d6 to follow, when f6 is not available to White as an outpost) weakens nothing permanently: e5 can still be challenged, and if a piece goes to g5/h4 you chase it with h6/g6. `[P37 P10]`

## When to use it

1. Count a pawn in squares, not moves: from its own 2nd rank it is five moves from promotion, from the 4th it is two. That number is what makes a pawn fast or slow. `[C1 L2]`
2. When you look for a pawn move, ask two questions in this order: can it move at all (what is in front of it?), and does it want to capture (what is diagonally in front of it?). `[C1 L2]`
3. A blocked pawn is not a blunder by itself - it is what a pawn chain is made of, and the reason the square in front of it is a good home for a knight or bishop (N14 [→U142]). `[C1 L2]`
4. Perspective is why a diagram with black at the bottom reads one rank off from what your eye expects. Trust the square name, not the rank count. `[C1 L2]`
5. Point 8 is worth drilling once on a real board; it is the one habit no computer game ever teaches you. `[C1 L2]`
6. Ask three questions before a pawn push: 1. Which squares can never be defended by a pawn again? 2. Did I create a backward pawn behind it? 3. Can the opponent put a piece on the square I just weakened? `[P37 P10]`
7. Push pawns as a wave: adjacent pawns advancing together keep their ability to support each other. Advancing non-adjacent pawns (d5 and f5) breaks the harmony and leaves the square between them permanently weak. `[P37 P10]`
8. Advancing all your pawns in a mass is fine as long as no pawn is left behind and no square between them is handed to the opponent. `[P37 P10]`

## Limits, exceptions and contrary cases

1. None. P10 [→U004] is the same rule in principle form; nothing here contradicts a notes id. `[C1 L2]`
2. Pushing far is not wrong by itself - e.g. pushing c-pawn to c5 after the queenside chase creates a hole on d5 that belongs to the opponent, and that is exactly the case to avoid. Nothing here says "do not move pawns": it says "check what you permanently give away". `[P37 P10]`
3. If the weakened square cannot be reached by any enemy piece in the foreseeable future, the weakness is theoretical and the space is real. `[P37 P10]`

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

