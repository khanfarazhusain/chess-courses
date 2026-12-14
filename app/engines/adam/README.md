# Adam: the rule-based engine and coach

Adam plays chess by the course's own guide, [How to really play a chess game](../../../how-to-play/HOW_TO_PLAY_A_GAME.md), and the complete rule set of each phase in [how-to-play/rules/](../../../how-to-play/rules/README.md). There is no neural network and no borrowed search engine. Its only memory is a small opening book made from the lines the course itself quotes. It is built into the app: no download, and it works offline. It runs in its own Web Worker, so the board never freezes.

## How Adam chooses a move

Every move, in this order:

1. **The move loop** (guide section 1, all eight steps, every move):
   1. *What did his move do?* What it attacks now, what it stopped defending (the weakness of the last move), which line it opened, his threats including mate in one, and intruders in my camp.
   2. *Loose pieces of both sides*, with the exchange count (attackers, defenders, the last recapture). A pinned piece is not counted as a defender.
   3. *Targets*: his loose pieces, pieces with equal attackers and defenders, pinned pieces, his king zone count, his weak pawns.
   4. *Candidates in a fixed order*: every check, then captures, then threats (including threats of mate), then safe moves. Every legal move is on the list.
   5. *Spices* of each forcing move: weakness of the last move, common square next to his king, liberation, interference, lock.
   6. *Calculate to a quiet position and judge it in one word* (winning, better, equal, worse, losing). For each candidate Adam lists **all** of his replies and assumes the best one, then follows captures (and checks, at levels 3 and 4) until the position is quiet. At a **key moment** (guide section 2: several captures, a threat against me, a pin, the position just changed) forcing moves get two more plies.
   7. *His checks, captures and threats against my move*: this is the reply list of step 6, so a move that hangs a piece or walks into mate is never kept. Stalemate is checked.
   8. *Play.*
2. **The room**, found by condition and not by move number (U228): the endgame when he has 10 points or less in pieces (the 10-point rule, U206) or both sides have 13 or less; the opening while I still have minor pieces at home, an unsafe king or unconnected rooks; otherwise the middlegame.
3. **Every rule of that room** is run on every candidate the calculation kept: opening rules O1-O19 (section 3, O19 is the book), the pawn-structure plans S1-S7 (opening and middlegame), middlegame M1-M35 (section 5), transition T1-T3 (section 6), endgame E1-E21 (section 7), and in every room X1 (a move that creates a named tactic) and X2 (time trouble). They are in `adam-rules.js`, each with its guide section and lessons.
   - **Names** (`adam-motifs.js`): the tactic each move creates (fork, pawn fork, double attack, pin, skewer, x-ray, discovered attack and check, double check, back rank, removing the guard, undermining, overload, trapped piece, promotion, intermediate move, quiet move, threat of mate, and from the calculated line sacrifice, decoy and deflection); the mating pattern of a mate or of a line that ends in mate (smothered, back-rank, Opera, Arabian, Anastasia, hook, Boden, double bishop, Morphy, Pillsbury, corner, Greco, Damiano, Lolli, swallow's tail, Cozio, epaulette, ladder, box, support); the pawn structure (Maroczy, Sicilian with Sveshnikov or Dragon, Stonewall, Benoni, Caro-Kann/Slav, French, Alekhine, either colour); the centre (open, closed, semi-open, semi-closed, fluid); the wing the pawn chain points at and the base of his chain.
   - **The three-move plan** (U198), written every move: improve the worst piece, the pawn break, the target. Rule M34 gives its moves a small bonus.
   - **The book** (`adam-book.js`, built by `tools/build_book.js` from 375 lines quoted in the lessons): a book move gets a bonus only when the calculation keeps it.
   - **The clock** (U132, U231): with a clock in Play, Adam drops to level 3, 2 and 1 under 60, 30 and 15 seconds, and in time trouble rule X2 prefers the safe move, trades when ahead and refuses sacrifices.
4. **When rules collide** (section 8, U230): tactics first. Only moves whose calculated value is within 0.7 pawn of the best are kept, so a rule can never pay for lost material; a mate is played at once. The room's rules then choose; when two moves are equal, the one that asks more (a check, capture or threat) wins. The verdict picks the plan: convert, squeeze, create imbalance, or defend actively.

Each move returns its reasons, the room and why, the verdict, all eight steps with what each found, and every rule of the room with whether it fired. The Play tab shows this under the board ("Why Adam played …"). After every game (against any engine) Adam reviews your moves and names **one** step of the move loop you skipped most (U234: change one step only).

```js
Engines.bestMove('adam', fen, {level: 1-4, moves, fens}) // the move, with reasons, phase, verdict, loop, rules
Engines.adam.explain(fen, uci, opts)                     // the coach: how Adam judges one move, rules followed and broken
Engines.adam.review(moves, {color, level})               // after the game: the moments and one conclusion
```

Legal moves come from chess.js. Inside a calculation Adam moves the pieces on its own small 64-square board (`adam-core.js`): no castling, no en passant and only queen promotions inside a line, the way a player calculates in the head; the move it plays is always one of chess.js's legal moves.

## Levels

| Level | What it calculates |
|---|---|
| 1 Verify only | his direct answer to every move, then the exchange count |
| 2 Short lines | plus captures two plies further |
| 3 Full loop (default) | plus captures four plies further and my checks after his answer |
| 4 Deep | six plies of captures and two of checks |

Every level runs the whole move loop and every rule of the room. A move takes about 20-120 ms on a computer.

## Strength

Matches against Stockfish 16 (native, 100 ms per move, `tools/match_vs_stockfish.js`), 20 games each, colours alternating:

| Adam | Stockfish | Adam's score |
|---|---|---|
| level 3 | Skill 0 | 9 / 20 (45%) |
| level 3 | Skill 1 | 11.5 / 20 (58%) |
| level 3 | Skill 2 | 7 / 20 (35%) |
| level 3 | Skill 3 | 2 / 20 (10%) |
| level 3 | Skill 5 | 0 / 20 (0%) |
| level 3 | UCI_Elo 1320 | 13 / 20 (65%) |
| level 1 | Skill 0 | 5 / 20 (25%) |

So Adam at level 3 is about as strong as Stockfish Skill 0-2 and clearly weaker from Skill 3 up. Stockfish's own 1320 Elo setting is calibrated at longer time controls, so the 65% against it at 100 ms is not an Elo of 1320 or more; Adam has no measured Elo and games against it do not change your rating. Twenty games per setting is a small sample (about ±20%).

## What cannot be mechanized, and how it is handled

[COVERAGE.md](COVERAGE.md) maps all 2,325 rule lines of the six phase files to Adam's checks, lesson by lesson (`tools/build_rule_map.py` fails if any lesson has no entry): 1,143 lines belong to lessons Adam checks on every move, 593 partly, 142 only through its calculation, 190 cannot be mechanized, and 257 are example games or drill positions, not rules. A lesson marked "full" has a check for its rule; not every sentence of its explanation is a separate check.

- **Tactics and mating patterns**: named and rewarded when a move creates them, but found only within the calculation depth; 18 of the 37 named mates are reported as a plain mating net.
- **Positional sacrifices** (U158, U159) and long-term compensation: Adam gives material only when its calculation gets it back.
- **Named structures and model plans**: recognised, with their main breaks and piece squares; the game-by-game lessons stay examples.
- **Endgame technique**: bishop and knight against king is driven toward the right corner and searched move by move, but Adam's depth is still too short to mate reliably within 50 moves; triangulation is found only by calculation.
- **Before and after the game**: sleep, nerves, opponent study and training plans are for the player. Adam plays every game for a win (a repetition counts as a small minus when it is not worse), and after the game names the step of the loop that was skipped.

## Files

- `adam-core.js`: the board, attack map, pins, exchange count, move generator for calculation, and the one-word judgement (every term tagged with its lesson).
- `adam-rules.js`: the rules of each room.
- `adam-motifs.js`: the names of tactics, mates, structures, the centre and the chain; the book lookup.
- `adam-book.js`: the opening book (generated by `tools/build_book.js`).
- `adam.js`: the move loop, the room, the collision order, `explainMove` and `review`.
- `adam-worker.js`, `adam-engine.js`: the worker and its place in the app's engine list.
- `tools/test_adam.js`: known positions (`node app/engines/adam/tools/test_adam.js`). `tools/match_vs_stockfish.js`: the strength matches. `tools/build_rule_map.py`: the coverage map.
