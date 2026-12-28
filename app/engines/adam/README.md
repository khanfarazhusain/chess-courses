# Adam: the rule-based engine and coach

Adam plays chess by the course's own guide, [How to really play a chess game](../../../how-to-play/HOW_TO_PLAY_A_GAME.md), and the complete rule set of each phase in [how-to-play/rules/](../../../how-to-play/rules/README.md). There is no neural network and no borrowed engine: the calculation, the judgement and the rules are written here, from the course. Its only memory is a small opening book made from the lines the course itself quotes. It is built into the app: no download, and it works offline. It runs in its own Web Worker, so the board never freezes.

## How Adam chooses a move

Every move, in this order:

1. **The move loop** (guide section 1, all eight steps, every move):
   1. *What did his move do?* What it attacks now, what it stopped defending (the weakness of the last move), which line it opened, his threats including mate in one, and intruders in my camp.
   2. *Loose pieces of both sides*, with the exchange count (attackers, defenders, the last recapture). A pinned piece is not counted as a defender.
   3. *Targets*: his loose pieces, pieces with equal attackers and defenders, pieces held only by his king (the king alone is not a defender, so they count as zero against zero), pinned pieces, his king zone count, his king box (his free squares), his weak pawns; then the three piles of my own pieces (in trouble now, in trouble later, safe) and the two-threats ledger (my threats against his, a mate above material) from the full calculation system (U136, U129, U130, U131).
   4. *Candidates in a fixed order*: every check, then captures, then threats (including threats of mate), then safe moves. Every legal move is on the list. The quiet key rule (U136): a quiet move does not come from a list of forcing moves, so Adam also writes up to three quiet candidates of its own, a safe quiet move that touches two targets or one that shrinks his king box to one square or none.
   5. *Spices* of each forcing move: weakness of the last move, common square next to his king, liberation, interference, lock.
   6. *Calculate to a quiet position and judge it in one word* (winning, better, equal, worse, losing). `adam-search.js` calculates every candidate, every reply and every next move several moves deep (iterative deepening: 5 to 7 moves at level 3 in 0.7 s), extends checks, then follows the captures until the position is quiet. Every term of its judgement is a course rule (material U019, squares U020, centre U100, the rim U141, outposts U142, the bishop pair U144, pawns U165-U169, rooks on files and the seventh U148/U149, king shelter U098/U181, the king in the ending U206, the rule of the square U208, known draws U220/U226). Every move within the gate of the best gets an exact value; the others are proved worse. At a **key moment** (guide section 2: several captures, a threat against me, a pin, the position just changed) Adam takes 40% more time.
   7. *His checks, captures and threats against my move*: this is the reply list of step 6, so a move that hangs a piece or walks into mate is never kept. Stalemate is checked.
   - **The safety check** (U158, U159, U230): a move whose expected line leaves Adam 1.5 pawns or more down, without mate, is a sacrifice. It is refused unless it is a pawn or the exchange (2.6 pawns at most) and the judgement terms J1/J2 find at least half the compensation the lessons ask for, or every other move is 2 pawns worse. A queen or a piece is never given for compensation.
   8. *Play.*
2. **The room**, found by condition and not by move number (U228): the endgame when he has 10 points or less in pieces (the 10-point rule, U206) or both sides have 13 or less; the opening while I still have minor pieces at home, an unsafe king or unconnected rooks; otherwise the middlegame.
3. **Every rule of that room** is run on every candidate the calculation kept: opening rules O1-O19 (section 3, O19 is the book), the pawn-structure plans S1-S7 (opening and middlegame), middlegame M1-M35 (section 5), transition T1-T3 (section 6), endgame E1-E21 (section 7), and in every room X1 (a move that creates a named tactic) and X2 (time trouble). They are in `adam-rules.js`, each with its guide section and lessons.
   - **Names** (`adam-motifs.js`): the tactic each move creates (fork, pawn fork, double attack, pin, skewer, x-ray, discovered attack and check, double check, back rank, removing the guard, undermining, overload, trapped piece, promotion, intermediate move, quiet move, threat of mate, and from the calculated line sacrifice, decoy and deflection); the mating pattern of a mate or of a line that ends in mate (smothered, back-rank, Opera, Arabian, Anastasia, hook, Boden, double bishop, Morphy, Pillsbury, corner, Greco, Damiano, Lolli, swallow's tail, Cozio, epaulette, ladder, box, support); the pawn structure (Maroczy, Sicilian with Sveshnikov or Dragon, Stonewall, Benoni, Caro-Kann/Slav, French, Alekhine, either colour); the centre (open, closed, semi-open, semi-closed, fluid); the wing the pawn chain points at and the base of his chain.
   - **The three-move plan** (U198), written every move: improve the worst piece, the pawn break, the target. Rule M34 gives its moves a small bonus.
   - **The book** (`adam-book.js`, built by `tools/build_book.js` from 375 lines quoted in the lessons): a book move gets a bonus only when the calculation keeps it.
   - **The clock** (U132, U231): with a clock in Play, Adam drops to level 3, 2 and 1 under 60, 30 and 15 seconds, and in time trouble rule X2 prefers the safe move, trades when ahead and refuses sacrifices.
4. **The judgement rules, weighted** (`adam-judgment.js`, `adam-weights.js`). The rules a machine cannot answer with yes or no (the 190 lines of the drill banks U137-U139, Morphy's games U111, the positional sacrifices U158-U159 and the model endings U224-U227) are sixteen terms J1-J16. Each measures one thing on the board, usually from -1 to 1, and multiplies it by its weight: the exchange sacrifice that leaves his rooks without a file (J1), the pawn for development and lines (J2), the capture that breaks his king's wall (J3), the check that locks his king or lets him regroup (J4), the quiet threat (J5), the active rook that hits two pawns (J6), the king first in the ending (J7), trade when ahead (J8), fragment his pawns (J9), bishop or knight (J10), opposite-coloured bishops (J11), make and connect passed pawns (J12), take his counterplay (J13), bring pieces to his king (J14), take the defender (J15), look at the pawn ending first (J16).
   - **The weights were fitted on the course's own examples** (`tools/tune_judgment.js`): 2,839 lesson positions that the example check verified with Stockfish. The answer is the lesson's move (or Stockfish's correction when the lesson's move was wrong). The fit is made on the even-numbered lessons and measured on the odd ones; the report is `tools/judgment-fit.json`.
5. **When rules collide** (section 8, U230): tactics first. Only moves whose calculated value is within 0.5 pawn of the best are kept, so a rule or a judgement can never pay for lost material; a mate is played at once. The room's rules and the judgement terms then choose (calculated value + rules + judgement); when two moves are equal, the one that asks more (a check, capture or threat) wins. The verdict picks the plan: convert, squeeze, create imbalance, or defend actively.

Each move returns its reasons, the room and why, the verdict, all eight steps with what each found, every rule of the room with whether it fired, every judgement term with its measure, weight and points, and what the safety check refused. The Play tab shows this under the board ("Why Adam played …"). After every game (against any engine) Adam reviews your moves and names **one** step of the move loop you skipped most (U234: change one step only).

```js
Engines.bestMove('adam', fen, {level: 1-4, moves, fens}) // the move, with reasons, phase, verdict, loop, rules
Engines.adam.explain(fen, uci, opts)                     // the coach: how Adam judges one move, rules followed and broken
Engines.adam.review(moves, {color, level})               // after the game: the moments and one conclusion
```

Legal moves come from chess.js. Inside a calculation Adam moves the pieces on its own small 64-square board (`adam-core.js`): no castling, no en passant and only queen promotions inside a line, the way a player calculates in the head; the move it plays is always one of chess.js's legal moves.

## Two ways to calculate

In Play, "How Adam calculates" chooses the method of step 6 (Learn while playing uses the course method for the moves of other players by default):

- **Deep (strongest, the default)**: every move and every answer, as deep as the time allows (`AdamSearch.analyse`).
- **Course method**, exactly as the guide teaches it (`AdamSearch.analyseCourse`; guide 1.4-1.7 and section 2): the candidates are every check, every capture, every threat and **one** safe move (the safest quiet move, or the book's move when it is as safe: "intuition first", U136), plus the quiet candidates of step 4 (two targets, a smaller king box), which are proved before the checking ones (the quiet key rule of the full system, U136). For each candidate **all** his answers are listed and his best one is assumed (U131). After that the line continues only with **my forcing moves** (checks and captures: "calculate the most forcing", section 2), up to 1, 2, 3 or 4 of them by level (two or three, plus one more: U119, U132), and he always gets every answer. A line ends only at a **quiet position** (U121), never at the horizon. The candidates are then compared by their **one-word verdict** (winning, better, equal, worse, losing: "compare the words, not the moves", U121/U136); among the moves with the best word the room's rules and the judgement terms choose. The safety check applies as in Deep. It is weaker than Deep, but every line it shows is one a player could calculate at the board.

## Levels

| Level | What it calculates |
|---|---|
| 1 Verify only | 2 moves deep (my move and his answer), then the captures; about 0.1 s |
| 2 Short lines | up to 4 moves deep in 0.2 s |
| 3 Full loop (default) | as deep as 0.7 s allows: usually 5 to 7 moves, then captures and checks |
| 4 Deep | as deep as 2 s allows |

Every level runs the whole move loop, every rule of the room, the judgement terms and the safety check. With a clock in Play the level drops under 60, 30 and 15 seconds.

## Strength

Matches with `tools/match.js` (Adam level 3, 0.7 s per move; Stockfish 16 native at 100 ms per move; Maia-3 23M at the given rating, its most likely move), colours alternating, from 16 common openings. "Before" is Adam as it was before the new calculation (December 2026, #16). Drops = Adam's moves after which it was 3+ points of material down two plies later and still six plies later; queen = those where the queen went.

| Opponent | Games | Before | After | Drops before → after | Queen lost before → after |
|---|---|---|---|---|---|
| Maia-3, 1500 | 16 | 2 W, 6 D, 8 L (31%) | **16 W, 0 D, 0 L (100%)** | 29 → 3 | 5 → 0 |
| Maia-3, 1900 | 8 | 1 W, 3 D, 4 L (31%) | 6 W, 1 D, 1 L (81%) | | |
| Stockfish Skill 0 | 16 | 12 W, 0 D, 4 L (75%) | 15 W, 0 D, 1 L (94%) | 17 → 7 | 3 → 2 |
| Stockfish Skill 3 | 16 | 2 W, 0 D, 14 L (13%) | 14 W, 1 D, 1 L (91%) | 26 → 9 | 4 → 0 |
| Stockfish Skill 5 | 16 | 1 W, 1 D, 14 L (9%) | 8 W, 1 D, 7 L (53%) | 31 → 26 | 5 → 4 |
| Stockfish UCI_Elo 1500 | 8 | | 7 W, 0 D, 1 L (88%) | | |

**Course method** (level 3, 12 games each): Maia-3 1500 5 W, 3 D, 4 L (54%); Stockfish Skill 0 63%; Skill 3 46%; 0 illegal moves. It beats the old Adam (31% against Maia-3 1500) because he now always gets all his answers, but it stays well below Deep.

Illegal moves: 0 in every match. The queen losses that remain are mating sacrifices that won, or a tactic deeper than Adam's calculation against the stronger settings, not a queen given away for compensation. Stockfish's Elo setting is calibrated at longer time controls and 8-16 games is a small sample (about ±15-25%), so these are not an Elo; Adam still has no measured rating and games against it do not change yours.

**The course's own examples** (`tools/tune_judgment.js`, 2,839 Stockfish-verified lesson positions): the old Adam played the lesson's move (or Stockfish's correction) in 53% of them, the new calculation alone in 70%, and with the fitted judgement terms in 71% (72% on the half the weights were fitted on, 70% on the half they never saw: the judgement terms help a little, the calculation does most of the work). The lessons of the judgement rules (U111, U137-U139, U158-U159, U224-U227): 70%, per lesson in `tools/judgment-fit.json`.

## What cannot be mechanized, and how it is handled

[COVERAGE.md](COVERAGE.md) maps all 2,325 rule lines of the six phase files to Adam's checks, lesson by lesson (`tools/build_rule_map.py` fails if any lesson has no entry): 1,143 lines belong to lessons Adam checks on every move, 593 partly, 142 only through its calculation, 188 are judgement rules weighed by J1-J16, 2 have no move to make (how the course is built), and 257 are example games or drill positions, not rules. A lesson marked "full" has a check for its rule; not every sentence of its explanation is a separate check.

- **Tactics and mating patterns**: named and rewarded when a move creates them, but found only within the calculation depth; 18 of the 37 named mates are reported as a plain mating net.
- **Positional sacrifices** (U158, U159) and long-term compensation: weighed by J1 and J2, and played only within the safety check (a pawn or the exchange, with at least half the compensation the lessons name). A judgement term is a weight, not a proof: it makes the lesson's move more likely, and the fit shows how often (`tools/judgment-fit.json`).
- **Named structures and model plans**: recognised, with their main breaks and piece squares; the game-by-game lessons stay examples.
- **Endgame technique**: bishop and knight against king is driven toward the right corner and searched move by move, but Adam's depth is still too short to mate reliably within 50 moves; triangulation is found only by calculation.
- **Before and after the game**: sleep, nerves, opponent study and training plans are for the player. Adam plays every game for a win (a repetition counts as a small minus when it is not worse), and after the game names the step of the loop that was skipped.

## Files

- `adam-core.js`: the board, attack map, pins, exchange count, move generator for calculation, and the one-word judgement (every term tagged with its lesson).
- `adam-rules.js`: the rules of each room.
- `adam-motifs.js`: the names of tactics, mates, structures, the centre and the chain; the book lookup.
- `adam-book.js`: the opening book (generated by `tools/build_book.js`).
- `adam-search.js`: the calculation of step 6 (its own full-rules board, iterative deepening, the judgement of a quiet position).
- `adam-judgment.js`, `adam-weights.js`: the judgement terms J1-J16 and their fitted weights.
- `adam.js`: the move loop, the room, the safety check, the collision order, `explainMove` and `review`.
- `adam-worker.js`, `adam-engine.js`: the worker and its place in the app's engine list.
- `tools/test_adam.js`: known positions (`node app/engines/adam/tools/test_adam.js`). `tools/match.js`: the strength matches against Maia-3 and Stockfish. `tools/tune_judgment.js`: fits the judgement weights on the course examples. `tools/build_rule_map.py`: the coverage map.
