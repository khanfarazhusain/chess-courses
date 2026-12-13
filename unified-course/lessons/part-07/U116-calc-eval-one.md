# U116 · Calculation and evaluation are one skill

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](../part-04/U026-what-tactic.md) What a tactic is, and why tactics decide games, [U040](../part-04/U040-deflection.md) Deflection: force the defender off its duty, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U098](../part-06/U098-opening-order.md) The order in your head: king safety, then the centre, then development, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U112](../part-06/U112-opening-traps.md) Opening traps

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *critical moment* → [U118](U118-calc-stakes.md); *weakness of the last move* → [U125](U125-last-move.md); *downside* → [U129](U129-downsides.md); *pawn break* → [U172](../part-09/U172-pawn-breaks.md).

**Merges 6 source lessons:** C5 L12 *Calculation Is Awareness*; C5 L13 *Evaluation Is A Shortcut*; C5 L15 *What A Variation Is*; C5 L34 *Calculate Like A Human*; C8 L1 *Calculation And Evaluation Are One Skill*; C8 L9 *Calculate Like A Human, Not A Machine*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## What calculation is

1. Calculation is the awareness you build move by move: you start with a guess about his weakness and the lines test it. Calculation and evaluation are one job: count each line to its end, then judge the last position (material, king safety, activity, pawns); a line without a judgement is not finished. An evaluation is a shortcut that saves calculation, telling you when a line is good enough to stop looking at it; but one you did not test can be wrong (a king that looks safe and a queen that looks stranded are guesses until a line is checked), and who is to move changes it. Count material first, then king safety: those decide most positions, with piece activity and pawn structure after; prove it with tactics when you can, since calculation gives the truer answer than an opinion about the structure. Evaluation is a shortcut, not a proof: in the lecture the side that looks worse wins with one forcing move, so a shortcut on a sharp position hides the truth. `[C5 L12, C8 L1, C5 L13]`
2. When to stop: when he has no counterplay (no checks and no threats is a full stop, not a guess); Krasenkow advises you to calculate in sharp positions and stop when the position can be judged or more lines cannot change your move. When your line ends in a clear count with no counterplay, stop; when an evaluation says his king is safe, check the forcing moves first; when the position is sharp calculate, do not evaluate; when time is short evaluate the quiet branches and calculate the forcing ones. `[C5 L13]`
3. Human limits: Kotov's candidate moves give discipline, not accuracy, since humans tire and miss, and a list does not fix that; do not try to calculate like an engine: look for forcing moves that keep the line short and the error small. Chess is not only calculation: positional play, prevention and small advantages win many games; tactics flow from a better position, and calculation from a bad one is mostly hope. Spend calculation where the return is high: a critical position, a forced line, an opponent's error; do not analyse a tactic the position does not need. The human approach has a cost: limiting the search to forcing moves can miss a slow move that wins, and "the missing ingredient" can become a hunt for a clever idea that is not there; computers find the move with no such filter. `[C8 L9]`

## The short list

4. A human cannot check every move, so the list must be short: five to seven items is the most you can carry in a game, never more. The list is checks, then attacks on the queen (not a check, but it still forces an answer), then captures; say it in your head. Every item must pay for itself: a move costing a minute and giving no information wastes mental energy, and mental energy is part of the game (a tired player stops after the second check and misses the winner; when tired, shorten the list to the checks). A forcing sequence is easier to count because his replies are few, which is the whole reason the short list works; when a move is not forcing do not calculate it at all, write a quiet candidate down for later and move on. The forcing moves give the most awareness for the least work: start with the checks, then captures, then threats of mate; a quiet move gives the least, leaving him many answers, so it costs the most time for the least information. `[C5 L34, C5 L12]`
5. The list as a filter and its reach: a deflection leaves his guard square empty (the rook leaving the back rank is the weakness you then use); the back rank is the square that weakens most often, so count the rank before giving material, and when a deflection works count the rank it opened before you finish. A short list misses the quiet move that wins: it is a filter for a tired player, not proof no other move works, so widen it when the forcing moves all fail. `[C5 L34]`
6. Procedure: look at his last move and name the square it left unguarded (when his last move leaves a square, add the checks on it); list every check, then every attack on his queen, then every capture; follow each item until you find a reply that is forced; play the first line where every one of his replies loses. `[C5 L34]`

## The weakness of the last move

7. Every move has a strength and a weakness at the same time: the weakness is the square or line the move stopped covering. Name it before you calculate, and say the last move as a sentence ("it covers X and stops Y": the gap in the sentence is the weakness). Each half move can open a new square: when a piece leaves a square or a pawn moves, name the square it opened. When his last move leaves a weakness the punishing move is forcing (a check, capture or mate threat), a quiet move letting him repair it. Your own last move has the same kind of weakness: check it first, because your blunder will come from there. A downside can turn out to be protected, and calculation is how you find that out before you commit a piece; an unproven one is only a candidate, kept on the list until lines decide; when you find a protected weakness, drop it and move on. To test a weakness play one forcing line against it; when a quiet move comes to mind put it last and calculate the checks. A bishop on a good diagonal still fails to cover the squares beside it. `[C8 L1, C5 L12]`
8. A sacrifice is an exchange, not a gift: count what the line buys (an open file, a pawn break, a home for a piece, a safer king), not the material given; a pawn given for a square is paid back when the piece on that square becomes active, so judge the square, not the pawn count; count pawns at the end of the line, never at the start; if the sacrificed material buys nothing after the recapture, do not sacrifice. `[C8 L1]`
9. Procedure: name the square the opponent's last move stopped covering and the one your own stopped covering; list the forcing moves, checks first, then captures, then mate threats; play each line to a quiet position and judge it there; compare the best forcing line with the best quiet move and take the better final position; if his move gave nothing forcing, improve one piece and keep the position. Use it when he plays a quiet move near your pieces (list your checks first), when you want a quiet move (check the square it leaves loose), when you are up material and he has play (keep the extra material and improve a piece rather than force), and when the position looks level (look for the move that gains a tempo and improves a piece). `[C8 L1]`
10. Using failed lines: use the variations as information: when a line fails, name the missing ingredient (often one square, not one piece) and look for the move that supplies it, even a quiet one, then calculate again from the start and compare with the positional alternative; a failed line is information, not waste. Write the candidates (checks first), drop moves that fail to one obvious reply, prefer the forcing move that keeps his options few. When a sacrifice almost works look for the quiet move that makes it work; with a big advantage convert it by position, not by force; short of time choose the short forcing line; when lost look for his one weakness, not a miracle. `[C8 L9]`

## Variations and game study

11. A variation is a line that could have happened, answering a why about the game (why this move, why he resigned). The main line is what was played and the variations are the rest: keep the two apart when you study a game. A resignation is explained by a variation (show the line he saw, the material loss or the mate); a pawn move is the moment to ask why, since a pawn cannot go back and the variation gives the reason. Two lines are enough to test a move (his best answer, and the alternative; more adds little); check the line with an engine, not from memory, since the point is the truth about the position. When you study a game ask why this move and write the line that answers; when a player resigns find the line that made him; when you have two lines for a move take the cleaner one. `[C5 L15]`

## Limits

12. Awareness without a line is guesswork: a weakness that looks real can be guarded by one defensive move, and the lecture tests every idea with a forcing sequence before playing it. Too many variations hide the game: the author says he once drowned a game in lines and his viewers could not follow the main line; keep the count small. The search for the last-move weakness fails when no forcing move follows it: in a closed position with no check, capture or mate threat it finds nothing and costs clock time, and the safe improving move is better. `[C5 L12, C5 L15, C8 L1]`

## Examples

### Example 1 · Lure the king `[C5 L12]`

```text
  Position:  White Ke1, Qb7, Ra1, Rh1, Na7, Ne5, Bf4, pawns d4 c3 g3 a2 b2
             f2 g2 h2. Black Kf6, Qd8, Ra8, Rh8, Bf8, Nd7, Nb6, pawns f7
             h7 e6 g6 c5. White to move.
             FEN r2q1b1r/NQ1n1p1p/1n2pkp1/2p1N3/3P1B2/2P3P1/PP3P1P/R3K2R
  Line:      1.Bg5+ Kxg5 2.Nxf7+ and the queen on d8 falls.
  Idea:      The check pulls the king to a square where the knight hits the
             king and the queen at the same time.
  Source:    "King on walkabout", level 5 file, puzzle 125.
```

### Example 2 · The check that keeps the bishop `[C5 L12]`

```text
  Position:  White Kb6, Re3, Ba6, pawns h4 g3. Black Kf7, Be8, Ra4, pawns
             h7 f6 b4. White to move.
             FEN 4b3/5k1p/BK3p2/8/rp5P/4R1P1/8/8
  Line:      1.Bc4+ Kf8 2.Rxe8+ Kxe8 3.Bb5+ and the rook on a4 falls.
             1.Rxe8 loses to 1...Rxa6+.
  Idea:      The check comes first because the slow capture loses the bishop
             and the game.
  Source:    "Dont rush it!", level 5 file, puzzle 47.
```

### Example 3 · The capture that looks harmless `[C5 L13]`

```text
  Position:  White Kc1, Qd3, Rh1, Rg5, Bc4, Be3, Nc3, pawns a3 b2 d4 f2 f3 h3.
             Black Kg8, Qf6, Ra8, Re8, Bd6, Nc6, Nh5, pawns a7 b7 c7 f7 g7 h7.
             Black to move. FEN
             r3r1k1/ppp2ppp/2nb1q2/6Rn/2BP4/P1NQBP1P/1P3P2/2K4R
  Line:      1...Rxe3 and White resigned. If 2.fxe3 then Qxg5; if 2.Qxe3 then
             Bf4.
  Idea:      The position looks level on material, and the concrete line wins a
             piece.
  Source:    "Even GMs blunder (Rg5??)", level 5 file, puzzle 75.
```

### Example 4 · The pinned knight is not lost `[C5 L13]`

```text
  Position:  White Ka1, Rd2, Re1, Ne5, pawns f4 g4 h3 a2. Black Kc7, Rb6,
             Re3, Ne2, pawns a7 b7 g7 d5 h5 c4. Black to move.
             FEN 8/ppk3p1/1r6/3pN2p/2p2PP1/4r2P/P2Rn3/K3R3
  Line:      1...Nc3 and the knight is safe, because 2.Rxe3 allows Rb1 mate.
  Idea:      The evaluation says the knight is trapped; the line proves that
             it is not.
  Source:    "Simple combination (2)", level 5 file, puzzle 115.
```

### Example 5 · Why the queen goes `[C5 L15]`

```text
  Position:  White Ke1, Qd2, Rd1, Rh1, Nb5, Bg5, pawns e5 a3 b2 f2 g2 h2.
             Black Ke8, Qa4, Rb7, Rh8, Bf8, Ne4, pawns d7 f7 g7 h7 c6. White
             to move.
             FEN 4kb1r/pr1p1ppp/2p5/1N2P1B1/q3n3/P7/1P1Q1PPP/3RK2R
  Line:      1.Qxd7+ Rxd7 2.Nc7+ Rxc7 3.Rd8 mate.
  Idea:      The line shows why the queen goes: the rook that takes her
             leaves d8 for White's rook.
  Source:    "Danger of undevelopment", level 5 file, puzzle 127.
```

### Example 6 · Two lines, both lost `[C5 L15]`

```text
  Position:  White Kg1, Qf6, Rc2, Rc1, Bg5, Ng3, pawns d3 e5 a2 f2 g2 h4.
             Black Ke8, Qd8, Ra8, Rg8, Ba6, Nb5, pawns a7 b6 f7 e6 g6 d5 h5.
             White to move.
             FEN r2qk1r1/p4p2/bp2pQp1/1n1pP1Bp/7P/3P2N1/P1R2PP1/2R3K1
  Line:      1.Rc8 and Black resigned. If 1...Rxc8 then 2.Rxc8; if 1...Bxc8
             then 2.Qxd8 mate.
  Idea:      Two variations prove the move: there is no answer that holds.
  Source:    "One-move finish (8)", level 5 file, puzzle 119.
```

### Example 7 · The queen is overworked `[C5 L34]`

```text
  Position:  White Kg1, Qg4, Ra1, Rf1, Bd3, Nh5, pawns f4 b3 e3 d2 c2 a2 g2
             h2. Black Kg8, Qc6, Ra8, Rf8, Bb7, Bf6, pawns f7 g7 h7 a6 b6 c5
             e5 d4. White to move.
             FEN r4rk1/1b3ppp/ppq2b2/2p1p2N/3p1PQ1/1P1BP3/P1PP2PP/R4RK1
  Line:      1.Be4 Qxe4 2.Nxf6+ and Black loses the queen.
  Idea:      One check is enough once the queen has two jobs to do.
  Source:    "Simple combination (6)", level 7 file, puzzle 187.
```

### Example 8 · The quiet-looking rook move `[C5 L34]`

```text
  Position:  White Kg1, Qg5, Rc1, Re1, Bh6, Bc2, pawns f5 h3 a2 g2. Black
             Kh8, Qc7, Rb8, Rb2, Na5, Bc3, pawns f7 h7 a6 d6 c4. White to
             move.
             FEN 1r5k/2q2p1p/p2p3B/n4PQ1/2p5/2b4P/PrB3P1/2R1R1K1
  Line:      1.Re5 Bxe5 2.f6 Qc5+ 3.Kh1 and 4.Bg7+ mates.
  Idea:      The rook move is a threat, not a check, and it wins because
             every answer allows the mate.
  Source:    "One move finish", level 9 file, puzzle 89.
```

### Example 9 · The bishop that blocked its own rook `[C8 L1]`

```text
  Position:  White: Ke1, Qh4, Rd4, Rc4, Rh6, pawns a2, c3, e3, g3. Black:
             Kg7, Qe8, Ra8, Rf3, Bf5, pawns a7, b7, c7, d6. White to move.
             Black has just played ...Bf5.
  Line:      1.Qf6+ Kg8 2.Rh8#. The king cannot take on f6, because the rook
             on h6 protects the queen. The rook on f3 cannot defend f6,
             because the bishop on f5 stands in its line.
  Idea:      The bishop went to an active square and cut the rook's line at
             the same time. The weakness is what the move stopped covering.
  Source:    Resource file, puzzle 1382, Winter-Gemzoe, Folkestone 1933. FEN
             and line checked with python-chess; mate confirmed.
```

### Example 10 · The capture that was on the board `[C8 L1]`

```text
  Position:  White: Kh2, Rd7, Nd4, pawns a2, b3. Black: Kf7, Rc7, Be7, pawns
             a7, g6, h7. White to move. Black has just played a bishop move.
  Line:      1.Rxc7 wins a rook at once, and the bishop on e7 cannot take
             back. In the game White played 1.Rd5?? and let the win go.
  Idea:      The forcing capture was free, and a quiet idea was chosen
             instead. Look at the captures before the plan.
  Source:    Resource file, puzzle 183, Ebralidze-Ragozin, Tbilisi 1937. FEN
             and 1.Rxc7 checked with python-chess; legal and wins the rook.
```

### Example 11 · The quiet queen move `[C8 L9]`

```text
  Position:  White: Kg1, Qf4, Rh3, Rg3, Nc4, Ne2, pawns a5, d4, f2, g2, h2.
             Black: Kh8, Qb8, Rd8, Rg8, Bf8, Nc7, pawns a6, b7, c6, e6, f7,
             g7, h6. White to move.
  Line:      1.Qg5 g6 2.Rxh6+ Kg7 3.Qf6+ Kxh6 4.Rh3#. The queen goes to g5
             with no check and no capture, and the mate follows.
  Idea:      The candidate moves are the checks, and the queen move is not one
             of them. It covers h6, so the rook sacrifice works. Name the
             missing ingredient, then find the move that supplies it.
  Source:    Resource file, puzzle 279, Vaulin-Izmukhambetov, Tula 2002. FEN
             and line checked with python-chess; mate confirmed.
```

### Example 12 · The bishop belonged on d5 `[C8 L9]`

```text
  Position:  White: Ke1, Ra8, Qd6, Bc4, pawns a2, c3, e3, h3. Black: Kb7,
             Nd8, pawns g7, h7. White to move. In the game White played
             35.Ba6, which does not force mate.
  Line:      1.Bd5+ Nc6 2.Qxc6#. The knight blocks on c6 and the queen takes
             it with mate. 1.Rb8+ Ka7 2.Qb6# mates as well.
  Idea:      The bishop was one square from the mating square, and the move
             played was a near miss. Ask what the mating position needs
             before you choose the check.
  Source:    Resource file, puzzle 1482, paleozoic-mick the carpet,
             ChessWorld 2007. FEN and both lines checked with python-chess;
             mate confirmed.
```


## Where each part comes from

- `[C5 L12]` Lecture on calculation as a form of awareness, 12/9/2026. The positions come from the level 5 puzzle file.
- `[C5 L13]` Lecture on evaluation against calculation, 12/9/2026. Point 7 is Krasenkow's rule (Finding Chess Jewels, 2014); the positions come from the level 5 file.
- `[C5 L15]` Lecture on variations and the questions they answer, 12/9/2026. The positions come from the level 5 puzzle file.
- `[C5 L34]` Lecture on the limits of human calculation (British Championship 2009 case), 12/9/2026. The game is not in the puzzle files; the examples are level 7 and level 9 puzzles that need the same short list.
- `[C8 L1]` Transcript: the opening lecture of this course, "The Complete Guide to Chess Calculation and Evaluation", sent 10.12.2026. Its own game, Abdusattorov v Gukesh 2026, is not used: the move order in the transcript is incomplete and no second source was found, so the position cannot be checked. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1382 and 183). Each FEN and each line was run through python-chess and is legal as written.
- `[C8 L9]` Transcript: the lecture on human calculation against computer calculation, sent 10.12.2026. Its example (rook h3, then e4 to block the bishop) is described with spoken moves and no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 279 and 1482). Each FEN and each line was run through python-chess.

