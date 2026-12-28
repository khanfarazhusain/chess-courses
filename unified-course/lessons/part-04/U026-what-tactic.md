# U026 · What a tactic is, and why tactics decide games

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *double attack* → [U027](U027-double-attack.md); *fork* → [U028](U028-fork.md); *pin* → [U030](U030-pin.md); *pinned piece* → [U032](U032-pin-defence.md); *discovered check* → [U037](U037-discovered-check.md); *deflection* → [U040](U040-deflection.md); *decoy* → [U041](U041-decoy.md); *overloaded* → [U042](U042-overload.md); *quiet move* → [U054](U054-quiet-move.md); *escape square* → [U059](../part-05/U059-mating-net.md); *mating pattern* → [U060](../part-05/U060-mate-patterns.md); *visualisation* → [U119](../part-07/U119-calc-visualise.md); *common square* → [U126](../part-07/U126-common-squares.md); *downside* → [U129](../part-07/U129-downsides.md); *battery* → [U148](../part-08/U148-rook-files.md); *initiative* → [U160](../part-08/U160-initiative.md); *pawn shield* → [U187](../part-10/U187-pawn-shield.md).

**Merges 11 source lessons:** C12 L1 *Fresh Eyes, One Section A Day*; C12 L2 *Awareness First, Then The Sharp Eye*; C12 L64 *Keeping Your Tactics Sharp: Review And Mating Patterns*; C5 L1 *What A Tactic Is*; C5 L5 *Why Tactics Win Games Quickly*; C5 L6 *Checkmate Beats Material*; C5 L7 *Winning Material On Purpose*; C5 L260 *No Clues In A Real Game*; C5 L262 *Do Not Guess: Win The Material*; C5 L263 *Do Not Guess: Force The Mate*; C5 L264 *Abstract The Key Points*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## What a tactic is

1. A tactic is a move or sequence that cuts the opponent's replies; if he keeps many good answers, the move is a plan, not a tactic, so keep looking. Strategy is the long game, leaving him many options over many moves; a tactic is the short one, taking most of them away at once. A sound tactic returns a gain, material, a safer king or mate; a sequence that gains nothing has failed. The common blocks are few: the pin, the fork (a double attack by a knight or pawn), the plain double attack, the deflection, the decoy and the discovered check, and two or more blocks in one forced sequence make a combination; when a block looks new to you, find one game where it wins material before you trust it. A sacrifice is a tactic only when every reply is calculated: list every reply first, and if one holds, do not play it; played on hope the same queen sacrifice is a lost queen (the moves are the same, the result is not). When a check takes squares from his king, calculate it before the quiet move. Limit: a forcing move is not the same as a winning one: limit his replies, then check that each reply loses. `[C5 L1]`

## Finish the game: mate before material, and the killer square

2. A finish removes every later risk: a mate or resignation ends the game, a won pawn does not, so with an advantage press it now, because the longer the game lasts the more chances he has to escape; the clock is part of the position, and a forcing line that ends the game saves time and is worth more than a slow win (winning and short of time, choose the line that ends it; a piece up with his king central, calculate the forcing finish before taking another pawn). A lead in development makes the quick finish possible: count your developed pieces against his before you attack, and when ahead in development keep the pieces on. Two pieces meeting on a square next to his king make a killer common square, f7 the commonest, and a battery on one line makes it (queen and bishop on the b1-h7 diagonal both hitting f7 cannot be met by one piece), so when two of your pieces aim at f7 or h7, look at the sacrifice there. Mate ends the game and material does not: when both are on the board (a rook or mate), calculate the mate first. A pawn is the smallest gain and the most dangerous to take: a grab can open lines for his pieces (the poisoned pawn), so a material win must survive his counterplay: before taking, list his next checks and captures (his next two checks before you release a pawn capture) and see what a "free" capture opens toward your king. Mate is made by control of the escape squares: with his king on the edge count its flight squares and cover every one before you pick a check, since a check that takes the last square finishes, and at the top level a mate is usually a resignation, so aim at the position he must resign in, not the final move. Limits: a quick finish not on the board cannot be forced; attacking with half your pieces developed gives him the counter and the win, and Morphy finished in a few moves because every piece already worked; and a mate hunt without a forced line loses time and the initiative, so if every line meets a defence take the material and keep the safer king (the lecture wins a queen in its own example). `[C5 L5, C5 L6]`

## The search order: checks, captures, threats

3. Look at forcing moves in a fixed order, checks, then captures, then threats, which finds the moves with the fewest replies. A threat is last but still limits him: with no check and no good capture, a move threatening to win a piece is the next candidate, and it can beat a free capture that only restores equality, because the threat wins more. A pin makes a capture safe, since a pinned piece cannot recapture: count the captures the pin allows. A capture he answers with mate is not a capture: check his mating reply first and keep the piece still if so. A material win is enough when the position stays safe: a stable extra piece with no counterplay wins without a mate. Limit: the order is a search order, not a proof: a quiet move can win more than any check, and the lecture finds its win only after rejecting the checks, so stop when the line is clear, not at the first forcing move. `[C5 L7]`

## Puzzles and real games: work out the whole line

4. A puzzle tells you a combination exists; a game does not, so you must detect the downsides yourself, the real skill: do not wait for a sign, look for one; list his weak and loose points, find a forcing move against them, calculate his forced replies and compare your strength with his weakness, then trap the piece or mate. Example: a bishop comes to b5, hitting the knight and starting a trap; his queen must take or lose the piece, then has one square, and the rook closes it (ask what your last move attacks, count his queen's squares after you attack her; use it when his queen has few squares, your bishop can attack her and a rook can cut the last escape). Train with and without clues: puzzles help, real games teach detection. Not every puzzle ends in mate; some win a piece or the queen (a queen check can win the queen, and a pawn can queen with check, the same idea; when his queen is loose, a pawn is one step from promotion or you have a check that attacks): list the checks and captures, pick the biggest forcing move, not the prettiest, the one winning most, calculate his best reply and count the material at the end, rechecking the count. When the puzzle says mate, find it, do not guess: start with the checks, take the one leaving one answer (a rook check first, the second move forced), say his reply out loud and only then look for the next move, following the forced line and mating with the piece left (when his king is on the edge, your checks are few and two attackers are near him); the mate need not be long, two or three moves teach, and this trains visualization, seeing ahead. Work out the whole thing: do not take the first good-looking move, do not guess, and have the whole line clear before you move. Limits: many positions have no combination, so spend little time when the downsides are small; a big material gain can hide a counter-check, so check his reply before taking; and a check that lets the king run is worse than a quiet move that mates, so count his replies each time. `[C5 L260, C5 L262, C5 L263]`

## How to study a tactics course

5. Pause on every position and name a candidate before you continue, writing it down and playing the answer only after your move is on paper, then comparing: an answer you did not choose teaches almost nothing, and a written move is harder to talk yourself out of. Study fresh, at the rested time of day kept for the course, because a tired reader lists fewer candidates. Take one section a day and stop even when the next looks interesting, since the brain needs time between sessions to store a pattern; a missed day is not a debt: never take two or three sections next day, just one, and let it go. Remove distractions first: phone and devices out of reach or in another room, the people around told the session is starting; thirty quiet minutes, enough for one section, beat a longer session a phone keeps breaking. Learn the motifs before hunting them: you cannot find a shape you cannot name. Step one is awareness: meet every motif once, in order, one section per session, until each name brings its picture; after each section say its name in one phrase from memory and tick it on your one list. Step two, only after all motifs are known, is the sharp eye, the method for noticing a chance: in a new position run the noticing method first, then calculate. One position can need two motifs: name both before calculating them together; when a shape looks familiar name the motif, then calculate, out loud before giving the move. Random puzzles come late: a puzzle solved without a name leaves no hook, and one lost with its name is worth more than one won without it. The puzzles get harder, so if the first section feels easy stay in order. Write the motif you missed next to any tactic you missed and review that list. Ask what each puzzle represents, not just its moves: solve it slowly, write five key points (overloaded pieces, forcing moves, a broken pawn cover: which piece was overloaded, which pawn move opened the king) and the motif in one sentence, link it to positions you know and use it in your next games; the abstract point travels, rushing to the next puzzle loses the lesson, and writing as well as reading makes it stick. Do it after every puzzle, every loss (treat a loss as a case study, since pain hides the lesson), when reviewing your games and when teaching; be persistent, because the key points come back. Training is sweeping: one pass does not keep tactics sharp, so do a fast second pass stopping only on videos whose solution you do not remember (do not rewatch what you remember), repeat three or four times, return after months straight to the weak sections, and repeat the whole cycle every few weeks. Solve sets of puzzles per motif, not single ones: fast sets build recognition better than one hard puzzle a day, and a quiz set shows which motif you really know; list the motifs that cost you points in your own games, solve a set for each in turn and write the one line you missed after each. A flipped board is a new puzzle testing pattern, not memory. Learn the mating patterns, about 37 according to the course, one at a time with its typical sacrifice: with them you only check rather than search, a pattern is faster than a calculation, the same mate appears with queen, rook or bishop as the last piece, and a pattern you cannot draw from memory you do not know; name it when you see it, naming being the skill you train. Before each game look at one pattern set for ten minutes; use the cycle when your rating stalls and games feel slow, to prepare in a short time before a tournament, and to check which motifs are still weak. Limits: these rules serve a reader learning new patterns; a player drilling speed on a motif he owns can pause less, but if you cannot name the move before it appears the pause is still owed; random solving is not useless for a strong player who owns the motifs, since only the search is new for him; a list of names without the reason is useless, the point must explain why the move worked; and pattern knowledge can make you lazy, playing the first pattern seen without checking the reply: a pattern gives the candidate, not the proof, so calculate the line, count the defenders and confirm the mate, because a known pattern with a wrong first move still loses. `[C12 L1, C12 L2, C12 L64, C5 L264]`

## Examples

### Example 1 · The mate that needs a second look `[C12 L1]`

```text
  Position:  White: king g1, queen d5. Black: king g8, pawns f7, g7 and h7.
             White to move.
  Line:      1. Qd5-d8 is mate. The queen covers e8, f8 and g8, and the black
             pawns block f7, g7 and h7. The first check that comes to mind, 1.
             Qd5xf7+, loses the queen to 1... Kxf7.
  Idea:      The mate appears only after you ask where the black king can go.
  Source:    schematic.
```

### Example 2 · The pawn that was not on h7 `[C12 L1]`

```text
  Position:  White: king g1, queen d5. Black: king g8, pawns f7, g7 and h6.
             White to move. The position looks like the one above, and it is not.
  Line:      1. Qd5-d8+ Kh7, because the pawn is on h6 and the square h7 is
             free. The back-rank mate needs the pawn on h7.
  Idea:      A tired reader sees the pattern he remembers, not the board in
             front of him; a fresh reader checks the escape square.
  Source:    schematic.
```

### Example 3 · The name that finds the move `[C12 L2]`

```text
  Position:  White: king g1, knight d5. Black: king e8, rook a8, pawns a7, f7,
             g7 and h7. White to move.
  Line:      1. Nc7+ forks the king on e8 and the rook on a8. The check forces
             the king to move, and 2. Nxa8 wins the rook.
  Idea:      A reader who knows the name "knight fork" finds the move quickly.
  Source:    schematic.
```

### Example 4 · The fork in a busy position `[C12 L2]`

```text
  Position:  The same position with two more pieces: White adds a rook on e1,
             Black adds a knight on c6. Everything else is as above.
  Line:      1. Nc7+ is still a fork. The king must move, to d7 or f8, and
             2. Nxa8 wins the rook. The knight on c6 defends neither a8 nor c7.
  Idea:      The sharp eye is the habit of testing one known shape in a crowded
             position, not a new pattern.
  Source:    schematic.
```

### Example 5 · The knight takes f7 `[C12 L64]`

```text
  Position:  White: king a2, queen e3, rook g1, bishop b3, knight e5, pawns
             b2, a4, d4 and f4. Black: king h8, queen f5, rooks h3 and c8,
             pawns b4, a5, h5, c6, e6, f7 and h7. White to move.
  Line:      1. Nxf7+ Qxf7 2. Qe5+ Qf6 3. Qxf6#.
  Idea:      Pattern: a queen with a bishop on the long diagonal and a rook
             that can enter. The knight takes f7 and deflects the queen. The
             queen checks on e5, the black queen must block, and the queen
             takes her with mate.
  Source:    Board from the puzzle file, checked with the engine: 1. Nxf7+ is
             its first choice, mate in 3.
```

### Example 6 · The queen takes h2 for Black `[C12 L64]`

```text
  Position:  White: king g1, queen c3, rooks d1 and f2, bishops b2 and d3,
             knight d2, pawns g2, h2, f3, a4, c4, e4 and b5. Black: king g8,
             queen h6, rooks f6 and d8, bishop b7, knights g3 and d4, pawns
             f4, c5, e5, a6, d6, g7 and h7. Black to move.
  Line:      1... Qxh2+ 2. Kxh2 Rh6+ 3. Kg1 Rh1#.
  Idea:      Pattern: the queen gives herself next to the king, the rook
             comes to the h-file with check, and the same rook mates on h1.
             The white king has no square, because its own pieces block the
             first rank.
  Source:    Board from the puzzle file, checked with the engine: 1...Qxh2+ is
             its first choice, mate in 3.
```

### Example 7 · The queen takes h7 `[C12 L64]`

```text
  Position:  White: king g1, queen h5, rooks d3 and g3, knight f5, pawns a2,
             c2, f2, g2, b3 and e4. Black: king h8, queen e6, rooks g6 and g8,
             bishop c7, pawns c5, e5, d6, f6, a7 and h7. White to move.
  Line:      1. Qxh7+ Kxh7 2. Rh3+ Rh6 3. Rxh6#.
  Idea:      Pattern: the queen takes the pawn next to the king, the rook
             comes to the h-file, and the enemy rook must block on h6. The
             second rook takes it with mate. This is the Greco idea.
  Source:    Board from the puzzle file, checked with the engine: 1. Qxh7+ is
             its first choice, mate in 3.
```

### Example 8 · The rook takes h7 with the knight behind `[C12 L64]`

```text
  Position:  White: king b1, rooks g1 and f7, knight e4, pawns b2, a3, f4 and
             h4. Black: king h8, rooks f3 and g8, knight d3, pawns h6, a7 and
             b7. White to move.
  Line:      1. Rh7+ Kxh7 2. Nf6+ Kh8 3. Rxg8#.
  Idea:      Pattern: Anastasia's mate. The rook gives herself on h7, the
             knight checks on f6 and covers g8, and the last rook takes g8
             with mate. The pawn h6 blocks the king.
  Source:    Board from the puzzle file, checked with the engine: 1. Rh7+ is
             its first choice, mate in 3.
```

### Example 9 · The rook takes h5 `[C12 L64]`

```text
  Position:  White: king h1, queen g5, rooks d1 and h4, bishop g2, pawns h2,
             g3, b4, e5 and f6. Black: king h7, queen f5, rooks b3 and d8,
             bishop e8, pawns a4, d5, h5, g6, a7 and f7. White to move.
  Line:      1. Rxh5+ Kg8 2. Qh6 Qxf6 3. exf6 gxh5 4. Qg7#.
  Idea:      Pattern: two pieces give themselves on the h-file to open g7.
             The rook takes h5, the queen comes to h6, and after the pawn
             takes the rook, the queen mates on g7.
  Source:    Board from the puzzle file, checked with the engine: 1. Rxh5+ is
             its first choice, mate in 4.
```

### Example 10 · The queen gives herself on f8 `[C12 L64]`

```text
  Position:  White: king g2, queen f3, rooks f1 and f2, bishop g5, pawns a2,
             g4 and e5. Black: king g8, queen e6, rook a8, knights c4 and d4,
             pawns c6, g6, a7, b7 and g7. White to move.
  Line:      1. Qf8+ Rxf8 2. Rxf8+ Kh7 3. Rh1#.
  Idea:      Pattern: the queen gives herself on the back rank, the rook takes
             with check, and the last rook comes from the other side of the
             board to mate on h1. Two rooks against a bare king.
  Source:    Board from the puzzle file (Uhlmann), checked with the engine:
             1. Qf8+ is its first choice, mate in 3.
```

### Example 11 · The rook takes h1 for Black `[C12 L64]`

```text
  Position:  White: king g1, queen d1, rooks c1 and b3, pawns a2, f2, e3, g3,
             b4 and d4. Black: king g7, queen e6, rooks a7 and h8, pawns f3,
             b5, d5, a6, c6, g6 and f7. Black to move.
  Line:      1... Rh1+ 2. Kxh1 Qh3+ 3. Kg1 Qg2#.
  Idea:      Pattern: the rook gives herself on h1 next to the king, the queen
             checks on h3, and the queen mates on g2, covered by the pawn f3.
             The king cannot go to the corner because its own pawn is there.
  Source:    Board from the puzzle file, checked with the engine: 1...Rh1+ is
             its first choice, mate in 3.
```

### Example 12 · The queen takes on d8 and the pawn promotes `[C12 L64]`

```text
  Position:  White: king h2, queen b6, bishop d5, pawns f2, g3, h3 and e6.
             Black: king g8, queen e7, bishop c8, pawns f6, b7, g7 and h7.
             White to move.
  Line:      1. Qd8+ Qxd8 2. e7+ Be6 3. Bxe6+ Kh8 4. exd8=Q#.
  Idea:      Pattern: the queen gives herself on d8, the pawn checks on e7,
             the bishop gives herself on e6, and the pawn promotes with mate.
             Four white pieces work on one square.
  Source:    Board from the puzzle file, checked with the engine: 1. Qd8+ is
             its first choice, mate in 4.
```

### Example 13 · The queen takes h7 and the rook follows `[C12 L64]`

```text
  Position:  White: king a2, queen h1, rooks e3 and b7, bishop e6, pawns b2,
             c2 and a3. Black: king h8, queen f6, rook f8, bishop g7, knight
             d4, pawns g6, a7 and h7. White to move.
  Line:      1. Qxh7+ Kxh7 2. Rh3+ Qh4 3. Rxh4#.
  Idea:      Pattern: the queen takes h7, the rook checks on h3, and the black
             queen must block on h4. The rook takes her with mate. The bishop
             g7 blocks the king.
  Source:    Board from the puzzle file, checked with the engine: 1. Qxh7+ is
             its first choice, mate in 3.
```

### Example 14 · The bishop checks on g2 for Black `[C12 L64]`

```text
  Position:  White: king h1, rooks g1 and b2, knight d1, pawns a2, h2, b3, d3
             and c4. Black: king g8, rook e5, bishops f2 and h3, pawns f3, c6,
             g6, a7 and h7. Black to move.
  Line:      1... Bg2+ 2. Rxg2 Re1+ 3. Rg1 Rxg1#.
  Idea:      Pattern: the bishop gives herself on g2, the rook checks on e1,
             and the rook mates on g1. The bishop f2 covers the flight square,
             so the last rook cannot be taken.
  Source:    Board from the puzzle file, checked with the engine: 1...Bg2+ is
             its first choice, mate in 3.
```

### Example 15 · Every reply loses `[C5 L1]`

```text
  Position:  White Kg1, Qd4, Rf1, Rg3, pawns a2 b3 d5 e3 h2. Black Kh7,
             Qe7, Re8, Bd7, Ne5, Nf7, pawns a7 b7. White to move. FEN
             4r3/pp1bqn1k/8/3Pn3/3Q4/1P2P1R1/P6P/5RK1
  Line:      1.Rxf7+. If 1...Nxf7 then 2.Qg7 mate; if 1...Qxf7 then
             2.Qh4+ Qh5 3.Qxh5 mate.
  Idea:      One check leaves two replies and both lose; that is what a
             limited set of answers means.
  Source:    "No hiding place", level 1 file, puzzle 182.
```

### Example 16 · The queen goes first `[C5 L1]`

```text
  Position:  White Kc1, Qd2, Rd1, Re1, Bc6, pawns a2 b2 c2 f2 h2. Black
             Kf8, Qf6, Ra8, Rh8, Bc8, Be7, pawns a6 b7 f7 g7 h7. White to
             move. FEN r1b2k1r/1p2bppp/p1B2q2/8/8/8/PPPQ1P1P/2KRR3
  Line:      1.Qd8+ Bxd8 2.Re8 mate.
  Idea:      The sacrifice leaves Black one reply, and that reply is the
             one White wants on the board.
  Source:    "Coup de grace", level 3 file, puzzle 21.
```

### Example 17 · Mate in five `[C5 L5]`

```text
  Position:  White Kh1, Qd3, Rf2, Rf1, Bd1, pawns d5 g2 h2. Black Kg8,
             Qd7, Rc3, Rc1, Bb4, pawns a6 b7 d6 e7 f7 g6. White to move.
             FEN 6k1/1p1qpp2/p2p2p1/3P4/1b6/2rQ4/5RPP/2rB1R1K
  Line:      1.Qxg6+ fxg6 2.Rf8+ Kg7 3.R1f7+ Kh6 4.Rh8+ Kg5 5.h4 mate.
  Idea:      A queen sacrifice starts a chain in which every move is a
             check, so his replies stay few.
  Source:    "Mating attack", level 1 file, puzzle 339.
```

### Example 18 · One check is enough `[C5 L5]`

```text
  Position:  White Kg2, Qa5, Rf3, Bh6, Be4, pawns g4 h2. Black Kg8, Qb7,
             Nb5, Bd5, Be7, pawns a6 d6 e5. White to move. FEN
             6k1/1q2b3/p2p3B/Qn1bp3/4B1P1/5R2/6KP/8
  Line:      1.Qd8+ Bxd8 2.Rf8 mate.
  Idea:      The queen gives one check, the rook mates; nothing else is
             needed to finish.
  Source:    "Attacking with all pieces", level 1 file, puzzle 367.
```

### Example 19 · The queen for the mate `[C5 L6]`

```text
  Position:  White Kg1, Qc3, Rd1, Rf2, Bb2, Bd3, Nd2, pawns a4 b5 c4 e4
             f3 g2 h2. Black Kg8, Qh6, Rd8, Rf6, Bb7, Nd4, Ng3, pawns a6
             c5 d6 e5 f4 g7 h7. Black to move.
             FEN 3r2k1/1b4pp/p2p1r1q/1Pp1p3/P1PnPp2/2QB1Pn1/1B1N1RPP/3R2K1
  Line:      1...Qxh2+ 2.Kxh2 Rh6+ 3.Kg1 Rh1 mate.
  Idea:      The queen goes for the mate while a rook and a pawn were also
             on offer.
  Source:    "Smart finish", level 1 file, puzzle 330.
```

### Example 20 · The bishop waits on the diagonal `[C5 L6]`

```text
  Position:  White Ka2, Qh1, Rb7, Re3, Be6, pawns a3 b2 c2. Black Kh8,
             Qf6, Rf8, Bg7, Nd4, pawns a7 g6 h7. White to move. FEN
             5r1k/pR4bp/4Bqp1/8/3n4/P3R3/KPP5/7Q
  Line:      1.Qxh7+ Kxh7 2.Rh3+ Qh4 3.Rxh4 mate.
  Idea:      The mate is certain, so the queen is spent; taking the knight
             instead leaves the game running.
  Source:    "Garcia v Letelier", level 1 file, puzzle 592.
```

### Example 21 · The mate answer protects the queen `[C5 L7]`

```text
  Position:  White Kg1, Qd4, Rc1, Rf1, Bc4, Bb2, Ng3, pawns a3 b5 c5 f2 g2
             h2. Black Kh8, Qd8, Ra8, Rf6, Bc7, Bd7, Ne7, Nb8, pawns a5 b7
             c6 f5 g7 h7. White to move. FEN
             rn1q3k/1pbbn1pp/2p2r2/pPP2p2/2BQ4/P5N1/1B3PPP/2R2RK1
  Line:      1.Qxf6 wins the rook, because 1...gxf6 2.Bxf6 mate.
  Idea:      The rook falls because the capture of the queen is met by
             mate.
  Source:    "Staunton v Worrall", level 1 file, puzzle 710.
```

### Example 22 · The check comes first `[C5 L7]`

```text
  Position:  White Kf2, Rb6, Nc3, pawns a2 b2 h4. Black Kf7, Bg7, Rc5,
             pawns a5 e7 h7. Black to move.
             FEN 8/4pkbp/1R6/p1r5/7P/2N5/PP3K2/8
  Line:      1...Bd4+ and White resigned. Black's next move takes the
             knight on c3, or a rook check wins it.
  Idea:      The check is played before the capture because it leaves White
             no time to save the knight.
  Source:    "Hodgson v Plaskett", level 1 file, puzzle 417.
```

### Example 23 · The queen mates on g7 `[C5 L260]`

```text
  Position:  White Kg1, Qg6, Ra1, Rg3, pawns b2 f2 g2 h2 a3 e5. Black Kh8,
             Qd8, Rc8, Re8, Bb7, Bg7, pawns b6 e6 a7. White to move.
             FEN 2rqr2k/pb4b1/1p2p1Q1/4P3/8/P5R1/1P3PPP/R5K1
  Line:      1.Qxg7 mate.
  Idea:      The queen mates on g7 beside the king. The rook on g3 guards
             her up the g-file.
  Source:    Keene v Miles, 1976, 1-0. Moves replayed. The bishop on b7 and
             the rooks on c8 and d8 cannot help.
```

### Example 24 · The queen mates on g2 `[C5 L260]`

```text
  Position:  White Kg1, Qf7, Rd1, Rf2, Bc2, Nb4, pawns a2 b2 g2 h2 c3 f3
             d5. Black Kh8, Qg5, Rg8, Bd4, pawns f4 b5 f5 a6 h7. Black to
             move.
             FEN 6rk/5Q1p/p7/1p1P1pq1/1N1b1p2/2P2P2/PPB2RPP/3R2K1
  Line:      1...Qxg2 mate.
  Idea:      The queen mates on g2 beside the king. The rook on g8 guards
             her down the g-file.
  Source:    Zinn v Sveshnikov, 1974, 0-1. Moves replayed.
```

### Example 25 · The queen mates on a1 `[C5 L262]`

```text
  Position:  White Kb2, Qc4, Ra1, Rf4, Nf3, Ne4, pawns c2 f2 b3 d4 h4.
             Black Kg8, Qa5, Rf7, Ra8, Bc8, pawns e6 f6 b7 g7. Black to
             move.
             FEN r1b3k1/1p3rp1/4pp2/q7/2QPNR1P/1P3N2/1KP2P2/R7
  Line:      1...Qxa1 mate.
  Idea:      The queen takes the rook and mates on a1 beside the king.
  Source:    Tal v Petrosian, 1973, 0-1. Moves replayed.
```

### Example 26 · The pawn promotes and mates on c1 `[C5 L262]`

```text
  Position:  White Ka1, Rh1, Rd7, Bf1, Ne5, pawns b2 f2 h2 g3. Black Kg8,
             Ra8, Rf8, Bb3, Na2, pawns c2 e4 a6 f7 h7. Black to move.
             FEN r4rk1/3R1p1p/p7/4N3/4p3/1b4P1/nPp2P1P/K4B1R
  Line:      1...c1=Q mate.
  Idea:      The pawn promotes on c1 and mates along the first rank,
             because the bishop on b3 takes the king's square.
  Source:    Ljubojevic v Kramnik, 1995, 0-1. Moves replayed.
```

### Example 27 · The knight mates on f6 `[C5 L263]`

```text
  Position:  White Kf2, Re7, Bh6, Ne4, pawns a2 b2 g2 h2 d5. Black Kg8,
             Qb8, Rh8, Bd7, pawns b4 c5 d6 g6 f7 h7. White to move.
             FEN 1q4kr/3bRp1p/3p2pB/2pP4/1p2N3/8/PP3KPP/8
  Line:      1.Nf6 mate.
  Idea:      The knight mates on f6. The bishop on h6 and the rook on e7
             take the king's squares.
  Source:    Polgar v Hardicsay, 1985, 1-0. Moves replayed.
```

### Example 28 · The queen mates on h8 `[C5 L263]`

```text
  Position:  White Ke2, Qh6, Rg1, Bd4, pawns a2 b2 h2 d3 e3 f4. Black Kg8,
             Qd7, Rf7, Ra8, Nc5, pawns d5 b6 e6 g6 a7. White to move.
             FEN r5k1/p2q1r2/1p2p1pQ/2np4/3B1P2/3PP3/PP2K2P/6R1
  Line:      1.Qh8 mate.
  Idea:      The queen mates on h8. The bishop on d4 guards her along the
             long diagonal, and his own rook on f7 and pawn on g6 hold the
             king in.
  Source:    Sultan Khan v Mattison, 1931, 1-0. Moves replayed.
```

### Example 29 · The queen mates on d2 `[C5 L264]`

```text
  Position:  White Kd1, Qc4, Re1, Re3, Bd2, pawns b2 a4. Black Kg8, Qg2,
             Rd5, Re8, pawns c5 b6 d6 g6 a7 h7. Black to move.
             FEN 4r1k1/p6p/1p1p2p1/2pr4/P1Q5/4R3/1P1B2q1/3KR3
  Line:      1...Qxd2 mate.
  Idea:      The queen takes the bishop and mates on d2 beside the king.
             The rook on d5 takes the king's square.
  Source:    Gurgenidze v Tal, 1957, 0-1. Moves replayed. The point: one
             overloaded defender.
```

### Example 30 · The queen mates on g2 `[C5 L264]`

```text
  Position:  White Kg1, Qf7, Rd1, Rf2, Bc2, Nb4, pawns a2 b2 g2 h2 c3 f3
             d5. Black Kh8, Qg5, Rg8, Bd4, pawns f4 b5 f5 a6 h7. Black to
             move.
             FEN 6rk/5Q1p/p7/1p1P1pq1/1N1b1p2/2P2P2/PPB2RPP/3R2K1
  Line:      1...Qxg2 mate.
  Idea:      The queen mates on g2 beside the king. The rook on g8 guards
             her down the g-file.
  Source:    Zinn v Sveshnikov, 1974, 0-1. Moves replayed. The point: the
             f-pawn had left the king.
```


## Where each part comes from

- `[C12 L1]` From the second introduction transcript: three rules for how to work through the lessons. The two examples are schematic.
- `[C12 L2]` From the third introduction transcript: the two steps of the course and the order of the puzzles. Both examples are schematic and are built on the knight fork.
- `[C12 L64]` From the closing section of the course. The transcript compares training to sweeping a floor: the dust comes back every day, so you sweep every day. It gives a review routine, points to quiz sets, and says that a player who knows the mating patterns finds combinations much faster than one who does not. The boards here come from the project puzzle file, and every line was checked with Stockfish 19 at 1.5 seconds.
- `[C5 L1]` Lecture on the meaning of tactics, 12/9/2026. The two positions come from the level 1 and level 3 puzzle files, and each line follows them exactly.
- `[C5 L5]` Lecture on finishing games fast, with the Morphy game as the case, 12/9/2026. The examples are from the level 1 file.
- `[C5 L6]` Lecture on the goal of a combination, 12/9/2026. The two positions come from the level 1 puzzle file.
- `[C5 L7]` Lecture on winning material without mate, 12/9/2026. The two positions come from the level 1 puzzle file and the lines follow it.
- `[C5 L260]` Lecture on finding a combination without a hint, 12/9/2026. The examples are Keene against Miles, 1976, and Zinn against Sveshnikov, 1974.
- `[C5 L262]` Lecture on puzzles that win material, not mate, 12/9/2026. The examples are Tal against Petrosian, 1973, and Ljubojevic against Kramnik, 1995.
- `[C5 L263]` Lecture on working out a mating puzzle in full, 12/9/2026. The examples are Polgar against Hardicsay, 1985, and Sultan Khan against Mattison, 1931.
- `[C5 L264]` Lecture on taking lessons from every puzzle and every loss, 12/9/2026. The examples are Gurgenidze against Tal, 1957, and Zinn against Sveshnikov, 1974.

