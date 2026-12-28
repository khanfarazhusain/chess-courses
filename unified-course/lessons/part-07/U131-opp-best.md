# U131 · Assume the opponent's best reply; play the opponent and his counterplay

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U036](../part-04/U036-discovered.md) The discovered attack, [U047](../part-04/U047-counter-threat.md) The counter-threat: answer with a bigger threat, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U112](../part-06/U112-opening-traps.md) Opening traps, [U122](U122-candidate-order.md) The candidate order: checks, then captures, then threats, [U124](U124-spices.md) The spices of a forcing move: what a forcing move must also gain, [U126](U126-common-squares.md) Common squares: the squares your pieces share, [U127](U127-liberation.md) Liberation: free the blocked piece, [U128](U128-lock-king.md) Lock the king: cages and locking moves, [U130](U130-targets-first.md) Targets before moves; dream the final position first

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *initiative* → [U160](../part-08/U160-initiative.md); *key square* → [U209](../part-12/U209-key-squares.md).

**Merges 9 source lessons:** C5 L47 *The In-Effect Clause*; C5 L78 *The In-Effect Clause*; C8 L26 *Play The Opponent, Not The Position*; C8 L79 *One Reply Means One Line*; C8 L91 *The Forced Reply Tells The Next Check*; C8 L148 *Assume The Opponent'S Best Move*; C8 L192 *Every Answer Still Loses*; C14 L2 *Loose Pieces And The Saving Threat*; C14 L12 *The Two Threats Ledger*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Look at the effect of a move (course 5, lectures 47 and 78)

1. Look at the effect, not the square: a move changes the whole board, far from the square it lands on. Pawns block pieces and pieces block pieces, so every move frees something; a pawn move can free a bishop, a rook or a queen that was shut in; pieces free other pieces (a discovered attack is the clear case, but a quiet retreat can do the same work); a quiet move can have the same effect as a capture, since the line opens all the same. The free piece is the real move, the capture often being only the reason the line opens. The interface fools you: the arrow points at your move and your eye stays on the square you touched instead of looking at the lines it opened, so look away from it (at the far side of the board) and find the piece that is now free; do not trust the arrow on the screen. The highest priority is still the check, since it limits his replies and a capture does not. A move that opens a line and attacks the queen is doubly strong: he must answer the attack and he loses the line he was defending; a rook move that attacks the queen often frees a bishop. The new line is a new opportunity: after every move ask what your other pieces can do now that they could not before, and say the effect out loud in your head (the habit is what makes it fast); the effect can be defensive too, since a move can free his piece as well as yours. Procedure: note what each of your pieces cannot do in the position (which cannot reach the attack), find the move that frees one of them, choose the form of that move that also attacks something, check the same effect for his pieces and his best defence before you play it, play the move that frees the most useful piece. Limit: every freeing move has a price; if it frees his bishop as well the move may be bad, and a freeing move that gives him a free hand on the other wing loses; count his reply before you take the new line. `[C5 L47, C5 L78]`

## The initiative and playing the opponent (course 8, lecture 26)

2. Chess is a fight between two people, not a search for the perfect move; sometimes the best move is the one that is hardest to face. The initiative decides who carries the risk: with the initiative your mistakes cost less and the opponent's cost more. A position that is easy to play is worth more than a slightly better one that needs ten exact moves (humans tire and slip); a series of threats wears the opponent down (ten checks in a row usually produce one mistake); tension is a weapon (if you keep the position unclear the opponent has more to calculate and more chances to go wrong). Do not set traps that damage your own position: a trap is only good when your position stays sound. Procedure: ask who has the initiative and who must defend, look for the move that keeps the initiative (not only the best engine move), list the checks and threats that keep the opponent busy, keep the tension if you are better at calculating, simplify only when the simpler position is clearly winning for you, judge a move by the problems it gives the opponent. Tips: an easy position is an advantage in itself; a check that repeats the pressure is a plan; do not simplify into a position you cannot win. Limit: playing the opponent can become a reason to avoid the best move; a move that is unpleasant but objectively bad still loses to a strong defender and a player who only looks for discomfort stops improving the position; the transcript keeps both ideas together: play the position well and make the result unpleasant; discomfort is an extra, not a substitute. `[C8 L26]`

## Checks with one reply (course 8)

3. Lecture 79: Black had many checks and most were dropped at once (the queen was lost, or the queens came off); the queen check on h2 had a weakness behind it but nothing to use it; the knight check on g5 was the one: it had one reply and also opened the h-file; the new check on h8 came from that file and was mate. A check with one reply is the cheapest line to calculate, so look there first; the king's own squares decide which check is worth the time. Procedure: list the checks and drop the losing ones, count the replies to each, keep the check with one reply, look at the file or diagonal the move opens, find the new check, mate. Tips: count the replies before anything else; a check can open a file by itself; a lost queen ends the list. Limit: a check with one reply can still be wrong and the reply may be the only move that defends well; the transcript's line mates at once; when the one reply holds the check gains only a tempo. `[C8 L79]`
4. Lecture 91: three checks existed: the capture on f1 was dropped (the queen recapture defended h3); the queen capture on h3 was dropped (the king had squares and nothing followed); the rook capture on h3 was kept: the defender had one reply, on h2, which left f1 weak; the rook capture on f1 was then a check and the rook took back with mate. The forced reply names the next square, so read it before you calculate; a check that takes a pawn also opens the file for the rooks. Procedure: list the checks, drop the ones whose reply defends the key square, play the check with one reply, name the square that reply weakens, play the check on that square. Tips: one reply tells you where the weakness is; a forced block weakens the square it leaves; two checks can be enough. Limit: a forced reply can also give the defender a good square and the follow-up check may be guarded; the transcript's lines are forced mates; when the reply improves the defence the first check gains only a tempo. `[C8 L91]`
5. Lecture 148: three checks existed; the queen check on f7 looked best because the rook reply won an exchange, but the defender does not have to play that: the queen could take on f7 and the position was a knight down (the transcript calls it a cold shower move); the queen checks on f8 and h8 were also unconvincing; the rook check on g7 forced the reply, opened the file for our rook, and the rook reached e8 with check; one reply, a queen block, allowed the capture on f8 and the rook was won. Calculate the defender's best move, not the move that suits you: write down the defender's best reply for each check, drop the checks that fail against it, keep the check that forces the reply, use the opened file, win the material. Tips: the best reply is the one that hurts you; a line that needs a bad reply is a work of fiction; a forcing check leaves one reply; the opened file is the gain. Limit: assuming the best reply costs time and in a fast game the practical move may be the shorter line; the transcript's line wins a rook by force; count the reply before you commit. `[C8 L148]`
6. Lecture 192: the position was already good: the enemy king was in a cage and many escape squares were covered; the task was to make it decisive. Four checks were listed: the queen checks on b7, c6 and b8 and the bishop check on c6; Qb8 had no follow-up, Qb7 could be taken by the bishop or the knight, Qc6 lost material, so all were dropped; the bishop check on c6 was the move: it opened the d-file for the rook, so the rook on d1 could join the attack; every answer then lost: the knight takes and the queen mates on b7; the knight blocks and the queen takes on b7; the bishop takes and the queen takes on c6 and mates on c8. Follow the spices: a lock, a killer square and a liberation. Procedure: name the spice already in the position (the cage, the squares you cover), list every check and test the replies, drop the checks the enemy can take with a free piece, play the check that also frees a piece behind it, check every enemy answer (not only the first), take the mate each answer allows. Tips: a good position needs one move, not many; one check can work for three different answers; a check that opens a file brings in another piece; follow the spice trail (each move makes the next). Limit: one line is longer than the transcript says; when the enemy bishop takes on c6 there is no mate in one: the queen takes, and the mate comes on c8 after two more checks; the win is there, but count the moves. `[C8 L192]`

## Loose pieces and the saving threat (course 14, lecture 2)

7. List every piece of yours that can be taken before you look at a move: a piece with one enemy attacker and no defender is on fire, and two such pieces set the size of the problem. When two of your pieces are attacked, one move cannot save both: count them first, save one, and buy the time to save the other. A move that leaves the attacked square and makes a threat pays for the other piece: only a real threat makes the enemy answer, and that answer is your free move. Count attackers and defenders on the enemy entry square before you call a back rank weak: one attacker against one defender is not a weakness yet, an entry square with no defender is. An undefended enemy piece is the target for your saving move: if the enemy queen must answer, it cannot take your other piece. A saving move that also threatens mate ends the position at once: save and threaten in one move, and the enemy never gets the free move that takes the second piece. Procedure: write down each of your pieces that an enemy piece attacks and mark whether it has a defender; write down the enemy squares held by one attacker against one defender, and the enemy squares with no defender at all; mark the enemy pieces with no defender that stand on a line your queen or your rook can reach; look for one move that leaves the attacked square and hits a marked point; test the enemy's three answers to the threat (block the line, capture the piece that makes the threat, or guard the point), and if the enemy has a free move that does none of these the threat is not real; save the second piece on your next move, while the enemy is busy. Tips: count your loose pieces before you count candidate moves; a saving move with no threat is half a move, since the enemy gets a free move too; look at the enemy entry square on the back rank before you look at checks; say out loud which piece you save and which one you leave. Use it when two of your pieces are attacked and no single move guards both (look for the saving move that also makes a threat), the enemy back rank shows a square with no defender (look for a saving move that lands on that rank), an enemy piece stands with no defender (aim your saving move at it); when every saving move you find is quiet, calculate, because the position may need a defensive move instead. Limit: the method fails when the enemy has a forcing move that ignores your threat (a check or a capture that comes first makes your threat weightless, and the second piece falls), and when your own king is open (with an unsafe king the saving move is a king move, not a threat). `[C14 L2]`

## The two threats ledger (course 14, lecture 12)

8. Count threats as a ledger, with one column for each side: write your own threats on one line and the enemy threats on the other before any move, then write the score under the columns (for example one one). The score decides the move: two threats against zero cannot both be met; one against one needs a move that changes the score. Defend and threaten with the same move: the move that answers the enemy threat and makes a new one takes the score from one one to one zero. When you are ahead on the ledger, expect the counter: the enemy will try to save one piece and make a threat, and the score returns to one one. At an equal score the side to move has the tempo, because it can add a threat first, so in practice count a half point for the move. Make the new threat on the soft targets: the pieces with one defender or none are where the second threat comes from. Procedure: write your threats in one column and the enemy threats in the other; write the score; when your score is not higher, look for a move that meets their threat and makes a new one; test the new threat on a soft target and count the enemy replies that meet both threats; after the enemy reply write the score again before the next move; play on while the score moves toward one zero, and stop when it does not. Tips: write the ledger on paper, since the score is easy to lose in the head; a threat against a piece with two defenders is not a threat yet; their reply usually makes a threat of its own, so expect it and count it; two threats of the same kind are weaker than two of different kinds. Use it when the position looks messy (write the two columns before any candidate), the score is one one and their threat is a mate (look first for a move that defends the mate square and hits one of their pieces), your score is one zero (look for the enemy's counter threat and answer it in the same move); when no move changes the score, improve the position of one piece instead. Limit: the ledger fails when a threat cannot be seen from the pieces on the board, as with a quiet pawn move that prepares a fork two moves later, and when one enormous threat outweighs two small ones, because a mate ends the game before the material count can be settled. `[C14 L12]`

## Examples

### Example 1 · The rook opens the bishop `[C5 L47]`

```text
  Position:  White Qh5, Nd4, Bb2, Bc2, Re1, Rf1, Kh1, pawns c4 b3 a2 g2 h2.
             Black Ra8, Bc8, Re8, Bf8, Kg8, Ng6, Qc5, pawns b7 f7 h7 a6 e6
             e5. White to move.
             FEN r1b1rbk1/1p3p1p/p3p1n1/2q1p2Q/2PN4/1P6/PBB3PP/4RR1K
  Line:      1.Rxf7 Kxf7 2.Qxh7+ Bg7 3.Bxg6+ Ke7 4.Qxg7+ Kd8 5.Rd1 and White
             wins.
  Idea:      The rook leaves f1 and the bishop behind it joins the attack; the
             rook sacrifice is the price of the open line.
  Source:    "Bromberger v Lutz", level 9 file, puzzle 194.
```

### Example 2 · The bishop leaves c1 `[C5 L47]`

```text
  Position:  White Rb7, Ba4, Bc1, Qd1, Rf1, Kg1, pawns c6 e4 a3 h3 c2 f2 g2.
             Black Kc8, Rd8, Rh8, Qg7, Nf6, Bd4, pawns a7 c7 d6 e6 e5 h5 g4.
             White to move.
             FEN 2kr3r/pRp3q1/2Pppn2/4p2p/B2bP1p1/P6P/2P2PP1/2BQ1RK1
  Line:      1.Bh6 Rxh6 2.Qxd4 exd4 3.Rfb1 Nd7 4.cxd7+ Rxd7 5.Rb8 mate.
  Idea:      The bishop move opens the d1 queen to d4, and the a4 bishop and
             the b7 rook cover the escape squares.
  Source:    "Freeing lines, opening files", level 9 file, puzzle 109.
```

### Example 3 · The bishop takes on f5 `[C5 L78]`

```text
  Position:  White Qh5, Bd3, Rh3, Bd2, Re1, Kg1, pawns d4 c3 a2 b2 f2 g2 h2.
             Black Ra8, Re8, Nd7, Kg7, Bd6, Qf6, pawns a7 b7 c6 e6 h6 f5 g5.
             White to move.
             FEN r3r3/pp1n2k1/2pbpq1p/5ppQ/3P4/2PB3R/PP1B1PPP/4R1K1
  Line:      1.Bxf5 exf5 2.Rxe8 and White wins. If 1...Qxf5 then 2.Qxh6+ Kf7
             3.Rf3 wins the queen.
  Idea:      The capture opens the e-file for the rook, and the queen on f5 is
             the piece the new line hits.
  Source:    "Weak link", level 5 file, puzzle 216.
```

### Example 4 · The bishop takes on a2 `[C5 L78]`

```text
  Position:  White Bd5, Rd1, Kg1, pawns e4 g3 h3 f2. Black Kg8, Rc5, Ba2,
             pawns f7 h7 g6 e5 b2. White to move.
             FEN 6k1/5p1p/6p1/2rBp3/4P3/6PP/bp3P2/3R2K1
  Line:      1.Bxa2 Rc1 2.Rf1 and the b-pawn is stopped.
  Idea:      The bishop takes the dangerous pawn, and the rook goes to f1 to
             meet the last threat on the first rank.
  Source:    "Never resign a won position (10)", level 7 file, puzzle 66.
```

### Example 5 · Four checks in a row `[C8 L26]`

```text
  Position:  White: Kg1, Qc7, Rc8, Be4, pawns a2, b3, d5, f3. Black: Kg8,
             Qf4, Rf8, Bb5, pawns a6, d4, d6, e5, g3, h6. Black to move.
  Line:      1...Qe3+ 2.Kg2 Bf1+ 3.Kxg3 Qg1+ 4.Kh4 Qg5#. Four checks, and the
             white king is dragged to h4.
  Idea:      Black never gives White a quiet move. Each check takes one square
             away from the king, and the last one mates. The pressure is the
             plan: the opponent has no time to organise a defence.
  Source:    Resource file, puzzle 305, Zivkovic-Prudnikova 2002. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 6 · The king walked across the board `[C8 L26]`

```text
  Position:  White: Kc3, Qf8, Rd1, Rh1, Bg2, Be3, pawns e4, h4. Black: Kh7,
             Qa8, Ra2, pawns b3, d6, g7. Black to move.
  Line:      1...Qa5+ 2.Kd3 Qb5+ 3.Kd4 Ra4+ 4.Kc3 Qc4+ 5.Kd2 Ra2+ 6.Ke1 Qe2#.
             Six checks, and the white king is driven from c3 to e1.
  Idea:      Black uses one rook and the queen, and every move is a check. The
             king never gets a move of its own, and the last check mates. This
             is pressure, not material: Black is not winning on the count.
  Source:    Resource file, puzzle 1044, Karjakin-Anand 2006. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 7 · The queen on g6 `[C8 L79]`

```text
  Position:  White: Kh2, Qc2, Rf1, Rf7, Bh3, pawns a4, e5, g3. Black: Kh6, Qd5,
             Rd4, Rh8, Ng6, pawns a7, b6, c4. White to move.
  Line:      1.Qxg6+ Kxg6 2.R1f6+ Kg5 3.Rf5+ Kg6 4.R7f6+ Kh7 5.Rh5+ Kg7
             6.Rg5+ Kh7 7.Bf5#. The queen is given on g6, and the bishop mates
             on f5.
  Idea:      The queen sacrifice opens the king, and the rooks keep checking on
             the fifth and sixth ranks. The bishop mates on the last square.
  Source:    Resource file, puzzle 124, Nezhmetdinov-Kasparian 1955. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 8 · The bishop on c4 `[C8 L79]`

```text
  Position:  White: Kh1, Qh4, Rf1, Rf3, Bd3, Bh6, pawns a2, b2, g2, g3, g6.
             Black: Kg8, Qd5, Re5, Re8, Bd4, Bb7, pawns a7, c5, f6. White to
             move.
  Line:      1.Bc4 Qxc4 2.Bg7 Kxg7 3.Qh7+ Kf8 4.Rxf6+ Qf7 5.Qxf7#. The bishop
             goes to c4 and is taken, and the queen mates on f7.
  Idea:      The bishop offer pulls the queen away from f7, and the mate comes
             on the square it left. One reply, one line.
  Source:    Resource file, puzzle 1380, Szabo-Ree 1975. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 9 · The rook on f7 `[C8 L91]`

```text
  Position:  White: Kh1, Qe5, Rf1, Rg4, pawns d4, g2. Black: Kh7, Qe7, Ra5,
             Bd5, pawns a7, b6, e6, g6. White to move.
  Line:      1.Rf7+ Qxf7 2.Rh4+ Kg8 3.Qh8#. The rook checks on f7, the queen
             takes it, and the second rook checks on h4.
  Idea:      The forced capture pulls the queen off h8, and the mate comes on
             the square it left. One reply, one follow-up.
  Source:    Resource file, puzzle 9006, Akobian-Lugo 2005; first used in L51.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 10 · The knight on f3 `[C8 L91]`

```text
  Position:  White: Kg1, Qc7, Rb1, Bf1, Nd1, pawns a5, b2, e2, f2, g3, h2.
             Black: Kg8, Qe1, Re8, Bg4, Ne5, pawns b7, c6, f6, g7, h7. Black
             to move.
  Line:      1...Nf3+ 2.exf3 Qxf1+ 3.Kxf1 Bh3+ 4.Kg1 Re1#. The knight checks
             on f3 and is taken, and the rook mates on e1.
  Idea:      The forced recapture opens the first rank, and the rook uses it.
             The second check is the one that mates.
  Source:    Resource file, puzzle 825, Torre-Timman 1982; first used in L69.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 11 · The bishop on c5 `[C8 L148]`

```text
  Position:  White: Ke1, Qe6, Rd1, Rh1, Bd4, Nc3, Ng5, pawns a2, b2, c2, e4,
             g2, h2. Black: Kd8, Qc7, Ra8, Rf8, Bg7, Bc8, Nd7, Ne8, pawns a7,
             b7, c6, g6, h7. White to move.
  Line:      1.Bc5 Qa5 2.Qe7+ Kc7 3.Qd6+ Nxd6 4.Ne6+ Kb8 5.Bxd6+ Qc7
             6.Bxc7#. The bishop goes to c5, and the last capture mates on c7.
  Idea:      The quiet move takes the queen's squares first, and the checks
             follow. The best defence was played, and it still mated.
  Source:    Resource file, puzzle 6695, Barczay-Spiridonov 1980; first used in
             L76. FEN and line checked with python-chess; mate confirmed.
```

### Example 12 · The rook on f1 `[C8 L148]`

```text
  Position:  White: Kh1, Qh4, Rc1, Bh5, Ng6, pawns a2, c5, d6, g2, h2. Black:
             Kd8, Qb2, Ra8, Bf6, Bc8, Na6, pawns a7, b7, d7, e4, e6. White to
             move.
  Line:      1.Rf1 Nc7 2.Rxf6 Qc1+ 3.Rf1+ Qg5 4.Qxg5+ Ke8 5.Qe7#. The rook
             goes to f1 and takes the bishop, and the queen mates on e7.
  Idea:      The quiet rook move takes the file, and the defender's check is
             answered. The mate comes on e7.
  Source:    Resource file, puzzle 14155, Gormally-Zeidler 1999; first used in
             L82. FEN and line checked with python-chess; mate confirmed.
```

### Example 13 · The bishop check on c6 `[C8 L192]`

```text
  Position:  White: Kc1, Rd1, Qb5, Bd7, Ng3, pawns a2, a6, c3, g6. Black: Ka8,
             Qf8, Rh8, Nd8, Bf3, pawns a7, c5, c7, e5, f6, g7. White to move.
  Line:      1.Bc6+ Nxc6 2.Qb7#. If 1...Nb7, then 2.Qxb7#. If 1...Bxc6, then
             2.Qxc6+ Kb8 3.Rxd8+ Qxd8 4.Qb7#.
  Idea:      The bishop check covers b7 and opens the d-file for the rook. The
             a6 pawn guards the queen on b7, so the king cannot take it. Each
             answer has its own mate.
  Source:    Transcript position, board image sent 10.12.2026. FEN and all
             three lines checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On H2 `[C8 L192]` is the same position and line as U024 Example 29 ([U024](../part-03/U024-safety-check.md)).
### Example 14 · the saving move that mates `[C14 L2]`

```text
  Position:  White: king g1, queen b6, rook a3, pawns f2 g2 h2. Black: king
             g8, rook c7, queen d7, pawns f7 g7 h7. Black to move. The white
             queen attacks the rook on c7, and white has no defender on the
             first rank.
  Line:      1...Rc1 mate. The rook leaves the attacked square and lands on the
             first rank, where the king on g1 is held in by its own pawns on
             f2, g2 and h2.
  Idea:      A saving move that also mates ends the position at once, so the
             second piece never needs a rescue.
  Source:    schematic, built for this lesson from the video's point about the
             back rank.
```

### Example 15 · the enemy threat `[C14 L12]`

```text
  Position:  White: king h1, queen e6, rook c4, knight b3, pawns a2, b2, g2,
             h2. Black: king g7, queen b6, rook f3, bishop c1, pawns a7, b7, d6,
             g6, h7. White to move. Black has one threat: 1...Rf1 is mate, since
             the king on h1 is held by its own pawns.
  Line:      A quiet move allows 1...Rf1 mate. The ledger is one threat to black
             and none to white, so white must answer the mate square first.
  Idea:      Write the enemy threat down before your own. The mate on f1 is the
             line that must be answered in the next move.
  Source:    position from the diagram supplied by the user; the mate checked
             with a chess library.
```

### Example 16 · one move, two jobs `[C14 L12]`

```text
  Position:  The same position as Example 1, white to move. The mate square f1
             is defended by nothing.
  Line:      1.Qe2 defends f1 along the diagonal and attacks the rook on f3 at
             the same time. The mate is gone, the rook is attacked by the queen
             and by the pawn g2, and the ledger turns from one one to one zero.
  Engine:    Stockfish 19 prefers 1.gxf3 at 20 plies, so 1.Qe2 shows the method
             and is not the best move in the position.
  Idea:      One move that answers the enemy threat and makes your own takes
             the score to one zero, and black must answer on your terms.
  Source:    reused from Example 1, same position; the defence of f1 and the
             attack on f3 checked with a chess library.
```


## Where each part comes from

- `[C5 L47]` Lecture on the effect of a move on the whole position, 12/9/2026. The examples are level 9 puzzles; the lecture's position is not in the files.
- `[C5 L78]` Lecture on the effect of a move on the whole board, 12/9/2026. The examples are level 5 and level 7 puzzles; the lecture's games are not in the files.
- `[C8 L26]` Transcript: the lecture on blunder awareness and chess as a fight, sent 10.12.2026. Its game, Maroczy-Lasker, Nuremberg 1896, is given in spoken moves only and no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 305 and 1044). Each FEN and each line was run through python-chess.
- `[C8 L79]` Transcript: the lecture on black's checks on g3, h2, e3, c3 and g5, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 124 and 1380). Each FEN and each line was run through python-chess.
- `[C8 L91]` Transcript: the lecture on the checks on h3 and the capture on f1, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9006, first used in L51. Example 2 repeats puzzle 825, first used in L69.
- `[C8 L148]` Transcript: the lecture on the queen checks on f7, f8 and h8 and the cold shower move, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 6695, first used in L76. Example 2 repeats puzzle 14155, first used in L82.
- `[C8 L192]` Transcript: the lecture on the checks on b7, c6 and b8, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 1389, first used in L56.
- `[C14 L2]` One video lesson on how strong players avoid blunders, transcript and one board diagram supplied by the user. The video gives no FEN and no move order, and the diagram leaves out most pieces, so both examples below are schematics.
- `[C14 L2]` Engine check (Stockfish 16, depth 22, every line played with python-chess): Example 1 is removed: black has a forced mate that starts with 1...Ra1+, so the saving move 1...Qa5 is not the point of the position.
- `[C14 L12]` One video lesson on making a complex position simple, transcript and one board diagram supplied by the user. The diagram is set up with all of its pieces and one fact of the video is confirmed by it: black threatens mate on f1. The video's counted move 1.Qe2 is legal here and defends f1, and it wins no piece in one move, so the examples claim only what the diagram shows. Moves checked with a chess library.

