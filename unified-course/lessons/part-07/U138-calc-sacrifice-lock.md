# U138 · Sacrifices that lock, drag and open: the queen and rook offers

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](../part-04/U026-what-tactic.md) What a tactic is, and why tactics decide games, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U119](U119-calc-visualise.md) See the whole line in your head, [U124](U124-spices.md) The spices of a forcing move: what a forcing move must also gain, [U125](U125-last-move.md) The weakness of the last move, [U127](U127-liberation.md) Liberation: free the blocked piece, [U128](U128-lock-king.md) Lock the king: cages and locking moves, [U130](U130-targets-first.md) Targets before moves; dream the final position first

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *bishop pair* → [U144](../part-08/U144-bishop-pair.md).

**Merges 13 source lessons:** C8 L67 *Give The Piece, Take The Squares*; C8 L124 *Bring The Queen Near The King*; C8 L176 *Put The Queen Near The King*; C8 L181 *Dare To Put The Knight On D7*; C8 L186 *Even The Rook Offer On H6*; C8 L227 *Do Not Give The Queen Without Proof*; C8 L231 *The Rook Gives Itself On F8*; C8 L248 *The Rook That Gives Itself On G8*; C8 L250 *The Queen That Gives Itself On D8*; C8 L257 *The Queen That Gives Itself On B7*; C8 L271 *The Bishop That Gives Itself On G7*; C8 L281 *The Queen Sacrifice On H1*; C8 L432 *The Queen Sacrifice On H7*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Lectures, one statement each

1. Lecture 67: Several checks existed. Two were dropped fast, because they gained nothing. The queen offer on d8 looked wild, and it created real weaknesses. The rook that took the queen stopped guarding the squares it held. The king was already in a cage, so a piece offer was cheap: the replies were few. The check that followed mated on the square the rook had left. The weakness of the last move is the strongest of the spices. Order the checks by it. A piece offer with check is easy to calculate, because the opponent has no time to plan. Procedure: List the checks and drop the ones that gain nothing. Notice the king's cage. Find the offer that pulls a defender away. Play the forced reply. Mate. Tips: A cage makes an offer cheap. Name the squares the defender guarded. The reply to an offer is usually forced. Order the checks by the weakness they create. Use it: The king is caged: look for an offer. A defender holds two squares: pull it away. The checks gain nothing: give a piece. The offer fails: keep the piece. Limit: An offer that fails loses a piece for nothing, and the squares it frees may be out of reach. The transcript's line is a forced mate. When the king has more than one square, the offer must be checked twice. `[C8 L67]`
2. Lecture 124: The rook capture on f7 was played, and the king had to take. That gave several checks. The rook check on f1 and the bishop check on g6 both looked dangerous, and both left the queen far from the king. The queen check on g6 was the best. The queen stood next to the king, so more escape squares were locked. The estimates were compared by the lock, not by the material. A sacrificed rook is a price for a stronger lock. After the queen check, the checks ran to a mate in a few moves. So compare two winning lines by how close the queen is to the king. Procedure: Play the capture and the forced recapture. List the checks that appear. For each one, count the king's squares. Keep the check with the queen nearest the king. Run the checks to a mate. Check the king's other moves too. Tips: A queen near the king locks more squares. A sacrificed rook is a price, not a mistake. Several checks can all look dangerous. Use it: Your queen is far away: bring her near. You gave a rook: judge the lock. The king has one move: mate. Limit: A queen next to the king can be taken, and the lock may not last. The transcript's line mates by force. When the queen can be taken safely, the distant check is better. `[C8 L124]`
3. Lecture 176: The checks were listed: the pawn check on e6, the queen check on g6 and the rook capture on g7. The rook capture on g7 was put first, because it takes a pawn with check. A pawn capture near the king is liberation spice. After the king took, two checks were ready: the knight check on h5 and the queen check on h5. The queen check was better. A queen near the king takes squares away and keeps the king in a cage. That is locking spice. The queen check on h5 forced the king to f8, and the queen check on g8 was mate. So put your resources near the enemy king, and the winning move comes first. Procedure: After the king takes, list the new checks. Prefer the check that puts the queen near the king. Name the squares the queen takes away. Force the king with the checks. Mate on the square the cage allows. Tips: A pawn capture with check is a high priority. A queen near the king restricts it more than a knight. The cage is built by taking squares. Find the win first and check it later. Use it: A pawn can be taken with check: try it first. Two checks look alike: take the queen check. The king has few squares: mate. Time is short: go for the win at once. Limit: A queen near the king can be taken when it is not defended, and the knight check may be the only safe one. The transcript's line mates at once. Check the defence of the queen before you play it. `[C8 L176]`
4. Lecture 181: There were no checks. The one capture, the queen capture on d6, gave no spice that could be used. No queen attack and no mate in one were ready, so the next targets were the pieces of lower value in the enemy camp. The knight on d7 looked trapped, but the move was worth the calculation. The knight check on f6 was dropped, because it had no spice. The capture on e5 was the point. It attacked the queen and the rook at the same time, and if the pawn took, the d8 square opened. That opening gave a new capture: the queen capture on d8. The rook could not take back, so White won a pawn. So it is not only about mate. A small gain from a good tactic is enough. Procedure: List the checks and the captures; both may be empty. Look for an attack on two pieces at once. Note the square a capture can open. Follow the opening with a new capture. Count the material after the enemy reply. Take the small win when it is forced. Tips: A knight in the enemy camp can be safe. Two attacks at once limit the replies. A pawn is a win too. Use it: The knight looks trapped: calculate it. Two pieces are attacked: play it. Limit: The knight can be trapped after all, and the two attacks can both be met. The transcript's line wins a pawn by force. Count the defends of both pieces first. `[C8 L181]`
5. Lecture 186: There were six checks, and one more that looked crazy: the rook check on h6. The pawn check on g6 was dropped. After the king went to h6, the pawn on h5 was taken, and nothing came of it. The rook check on h6 was kept. The pawn had to take on h6, and that put the pawn in front of the king, so the king was locked in the cage. The pawn check on g7 came, and the king had to go to h7. Then the pawn went to g8 and became a queen, and that was mate. So the crazy check was the only winning move, and it came from a simple endgame. Procedure: List every check, even the ones that look wrong. Drop the check that gives the king a safe square. Try the check that the enemy must answer with a pawn. Note the square the new pawn takes away from the king. Follow with a check on the file the pawn opens. Promote the pawn and mate. Tips: A forced pawn move can lock the king. A rook is not too much to give for a lock. A new queen on the eighth rank ends the game. In an endgame, the checks still work. Use it: The king has few squares: try every check. The mate is one move away: play it. Limit: The pawn need not take the rook when the king can move away, and the new queen can be taken. The transcript's line forces both. Count the king's squares first. `[C8 L186]`
6. Lecture 227: Two checks were listed: the queen capture on h7 and the queen check on g7. The queen sacrifice on h7 was tested first. The king had to take the queen, and then the knight check on f6 followed. It looked dangerous, and there was a mate in one on g8. But black had resources. Black could take the knight on d3 and remove the attacker, and that was enough to hold. Engines even found the queen capture on c2 as a counter. It freed several lines for black. The checks then came the other way, and white lost. So the queen sacrifice was not clear. In a real game with the enemy already pressing, an unclear sacrifice is a way to lose. The lesson: give the queen only when the line is clear. If the enemy still has a resource, keep the queen and look at the captures and threats. Procedure: List the checks, and mark the sacrifices. For each sacrifice, list the enemy resources, not only the king moves. Drop the sacrifice that leaves the enemy with a clear resource. Look at the captures and the threats instead. Tips: The enemy's best move decides, not your prettiest line. A counter-check can be worth more than a piece. An unclear sacrifice is a losing plan. Use it: Your queen sacrifice looks good: list the enemy's best answers. The enemy has a counter-check: stop and count. Nothing is clear: keep the piece. Limit: No board image came with this lecture, so the position could not be checked and no example is taken from it. The method above is what the lecture teaches. `[C8 L227]`
7. Lecture 231: Several checks were on the board: the bishop capture on f7, the queen check on h8, the rook check on f8, and the queen check on g7. The bishop capture on f7 relieved the attack and created nothing. The queen check on g7 ran out of pieces. Both were dropped. The queen check on h8 was taken by the king, and the square f8 was guarded by the rook. So that check was dropped too. The rook check on f8 was different. The enemy rook could not take it, so the king had to leave. That made weakness of the last move: the square h8 was left without its king. The queen then went to h8, and the bishop covered the square e7, so the king had no escape. So the rook check was crushing, and no long calculation was needed. Procedure: List the checks. Drop the ones that relieve the enemy or run out of pieces. Find the check the enemy cannot answer with a capture. Look at the square the king leaves. Mate on that square. Check the escape squares with your other pieces. Tips: One covered escape square is enough. Short checks are often the strongest. Use it: Your rook can go to f8 and cannot be taken: play it. The king must move: look at the square it left. Your bishop covers the escape: mate. The check relieves the attack: drop it. `[C8 L231]`
8. Lecture 248: Two checks were on the board: the rook capture on h7 and the rook check on g8. The rook capture on h7 was dropped. The bishop could take it, and the weakness on f7 was not exploitable. The rook check on g8 was kept. Only the rook could take, so the reply was forced. That capture put the black rook on g8, and the bishop check on f6 came at once. The only answer was the block on g7, and the bishop took it with check. The second bishop check was mate. The transcript calls the first move the maker of the weakness. Procedure: Check the captures first, and test the weakness each one makes. Keep the check that forces one reply. Look at the square the reply fills. Use that square with a second check. Mate with the piece that took the blocked square. Tips: A check with one legal reply is worth more than a capture of a pawn. The enemy's forced block can be a target. Two bishops can mate a bare king on the edge. A weakness that cannot be used is not a weakness. Use it: A capture looks free: test the check instead. The reply is forced: count it as a gift. The king has one square: mate next to it. Limit: The bank's record for puzzle id 720 holds a different board. The FEN of that id sits one record back, in the record of puzzle 712, and the line mates there. Example 1 uses that position; the report says the same. `[C8 L248]`
9. Lecture 250: The queen was also looking at the square g2, so the order of the checks mattered. The queen check on d8 was kept. The bishop had to take, so the queen bought the back rank with her life. The rook took on d8 with check, and the king walked to g7, then to h6. The transcript notes that the cage around the king was a spice that should not be thrown away, so the checks kept the king near the corner. The pawn check on f5 freed the bishop on e3, and the pawn block on g5 made the last square. The bishop mate on g5 finished the game. The queen was the first sacrifice and the bishop was the mate. Procedure: Check the queen sacrifices first. Walk the king to the corner with checks. Free the last piece with a pawn check. Tips: A queen sacrifice can buy a rank, a file or one square. Keep the king in the cage while the checks run. A pawn check can free the piece that mates. The piece that mates is often not the piece that starts. Use it: The back rank is guarded: give the queen to take the guard. The king runs: keep it near the corner. A pawn can make the last square: use it. Limit: The bank's record for puzzle id 729 holds a different board. The FEN of that id sits one record back, in the record of puzzle 721, and the line mates there. Example 1 uses that position; the report says the same. `[C8 L250]`
10. Lecture 257: Three checks were on the board: the queen check on b7, the queen check on a8 and the queen capture on c7. The queen capture on c7 was dropped. It gave the black rook the square c6, and no follow up was there. The queen check on a8 was dropped too. The king took the queen and nothing followed. The queen check on b7 was kept. The knight had to take, and that took the knight off the square c5. The knight check on c6 then came, the king went to a8, and the pawn capture on b7 opened the a-file. The rook mate on a7 ended the game. The transcript calls the first check the one that unlocks the rest. Procedure: Drop the check that frees an enemy piece. Keep the check that pulls a defender away. Use the square that the defender left. Mate on the file the pawn opens. Tips: One piece watching a square near the king is already a spice. A check that frees an enemy rook is a bad check. A defender that leaves opens a line for you. A pawn capture can open a file for a rook. Use it: The king is in the corner: count the squares around it. Limit: The bank's record for puzzle id 770 holds a different board. The FEN of that id sits one record back, in the record of puzzle 765, and the line mates there. Example 1 uses that position; the report says the same. `[C8 L257]`
11. Lecture 271: A piece can restrain your queen's access to a square. The bishop on g7 was blocking the queen from h7. A check that takes that piece liberates the queen. Bg7+ Kxg7 opens the h7 diagonal. The queen then checks on h7, and the king has no cover. Qxh7+ Kf8. A new check follows when the king moves. Qg8+ drives the king to e7. A loose pawn becomes a tactical liability. The pawn on d5 was hanging, and Nd5 mates. Visualization pressure is real: the line has several moves. See the complete guide to chess visualization. Procedure: Look at the opponent's king and name the square you want the queen to reach. Find the piece that restrains the queen's access to that square. Play the check that takes that piece and liberates the queen. Drive the king to a square where a new check is available. Collect the loose pawn or piece that the king left behind. Mate on the square the defender cannot guard. Tips: A check that takes a restrainer is a liberation. A loose pawn is a tactical liability in the final position. Count the moves in the line before you commit. Use it: The queen wants to reach a square near the king: check what blocks it. A pawn is hanging in the opponent's camp: treat it as a target. The line runs four moves or more: say each move. You are stuck: name the mating picture and work backwards. Limit: A liberation of the queen fails when the restrainer can be replaced. If the opponent can cover the square with another piece, the check only loses the bishop. In that case the quiet move or the direct capture is better. `[C8 L271]`
12. Lecture 281: When many queen checks exist, test the one that liberates a piece. Qh1+ sacrifices the queen but opens the bishop's diagonal. The double check (after Kxh1 Nf2+) forces the king to move. Nh3# mates because the bishop covers the escape. An alternate (Nf2) also wins by liberating the bishop and queen. A check that is also a liberation is worth more than a check that is only a check. Procedure: List all queen checks (Qf2+, Qg2+, Qh1+). Reject Qf2+ and Qg2+ (no follow-up). Test Qh1+ (sacrifice, liberation). Deliver Nh3#. Tips: The double check forces the king, simplifying calculation. Nh3# is mate, not just a check. Nf2 is a winning alternate (liberates bishop and queen). Use it: A queen check can open a line for a bishop. You have a knight ready for a double check. The king has one escape square you can cover. A slower winning check exists; look for the forcing one. Limit: A queen sacrifice only works if the freed piece really mates. If the king escapes or the bishop is taken, the queen is lost for nothing. The second example shows a queen check that looked like a liberation but the opponent escaped. `[C8 L281]`
13. Lecture 432: Qxh7+ Kxh7 Rh3+ Nh4 Rxh4+ Kg6 Rh6+ Kg5 f4+ Kxg4 Ne3++ mates (white to play). Qxh7+ is a check that creates a weakness. Ne3++ is the final blow. A check that creates a weakness is very strong. The king is in a cage; the checks are forced. The opponent resigned. Procedure: List checks; note Qxh7+ creates a weakness. Judge the final position: mate. Prefer the check that creates the weakness. Check every reply is forced. Verify the mate. Tips: Qxh7+ works because it creates a weakness. The king has no escape. A queen can create a weakness. Use it: A check can create a weakness of the last move (h7). The opponent's king is in a cage. A knight is ready for the final square. Limit: A check that creates a weakness only works if the weakness is exploitable. If the opponent can cover the square or give a check first, the check only spends time. The second example shows a check that looked like it created a weakness but the opponent escaped. `[C8 L432]`

## Examples

### Example 1 · The bishop on d4 `[C8 L67]`

```text
  Position:  White: Kf2, Qf5, Rc1, Rd1, Bd5, pawns a2, b2, e4, f3, g2. Black:
             Kh6, Qf4, Rh4, Rg6, Be5, pawns a6, b7, d6, h7. Black to move.
  Line:      1...Bd4+ 2.Rxd4 Rxg2+ 3.Kxg2 Rh2+ 4.Kg1 Qg3+ 5.Kf1 Qf2#. The
             bishop checks on d4 and is taken, and the rooks and the queen
             finish.
  Idea:      The bishop offer pulls a rook away, and the second rook uses the
             second rank. Every piece helps, and the queen mates on f2.
  Source:    Resource file, puzzle 1303, Hajtun-Fabian 1953. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 2 · The rook on h3 `[C8 L67]`

```text
  Position:  White: Kh1, Qc1, Rd1, Ra2, Bd2, Nb2, pawns a5, b6, f5, g2, h3.
             Black: Kg8, Qb5, Re2, Rb3, Bf8, Ne5, pawns a6, b7, d5, f6, g7.
             Black to move.
  Line:      1...Rxh3+ 2.gxh3 d4 3.Qc4+ Nxc4 4.Rf1 Qd5+ 5.Kg1 Qg2#. The rook
             takes on h3 and is taken, and the queen mates on g2.
  Idea:      The rook offer pulls the pawn off g2, and the queen then uses the
             square the pawn held. The offer buys one square, and that is
             enough.
  Source:    Resource file, puzzle 521, Stohlberg-Botvinnik 1940. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 3 · The queen on f7 `[C8 L124]`

```text
  Position:  White: Kg1, Qh5, Rc1, Re1, Bd3, Ne5, pawns a3, b2, d4, f2, g2, g3.
             Black: Kg8, Qd6, Rc8, Rd8, Bf6, Bb7, Nc7, pawns a7, b5, e6, g7,
             h6. White to move.
  Line:      1.Qf7+ Kh8 2.Ng6+ Kh7 3.Ne7+ Be4 4.Bxe4+ Kh8 5.Qg6 Bxe7
             6.Qh7#. The queen checks on f7 and comes closer on g6, and the mate
             is on h7.
  Idea:      The queen stands next to the king and takes the squares, and the
             knight helps. The mate comes on h7 when the king has no square.
  Source:    Resource file, puzzle 14040, Hodgson-Trevelman 1995; first used in
             L81. FEN and line checked with python-chess; mate confirmed.
```

### Example 4 · The queen on h2 `[C8 L124]`

```text
  Position:  White: Kc1, Qh7, Rf1, Nc3, Nd4, pawns a2, b2, c2, g4. Black: Ke5,
             Qd8, Rc4, Re8, Bd7, pawns a7, b7, d6, e6, f7, g6. White to move.
  Line:      1.Qh2+ Kxd4 2.Qxd6+ Ke3 3.Qd3#. The queen checks on h2, the king
             takes the knight, and the queen mates on d3.
  Idea:      The queen follows the king and mates when it has no square. Every
             check is close to the king.
  Source:    Resource file, puzzle 1389, Adorjan-Ostojic 1974; first used in
             L56. FEN and line checked with python-chess; mate confirmed.
```

- Example 1 - The Rook On H7 `[C8 L176]` is the same position and line as U031 Example 53 ([U031](../part-04/U031-pin-exploit.md)).
### Example 5 · The queen on g6 `[C8 L176]`

```text
  Position:  White: Kh2, Qc2, Rf1, Rf7, Bh3, pawns a4, e5, g3. Black: Kh6, Qd5,
             Rd4, Rh8, Ng6, pawns a7, b6, c4. White to move.
  Line:      1.Qxg6+ Kxg6 2.R1f6+ Kg5 3.Rf5+ Kg6 4.R7f6+ Kh7 5.Rh5+ Kg7
             6.Rg5+ Kh7 7.Bf5#. The queen is given on g6, and the bishop mates
             on f5.
  Idea:      The queen goes right next to the king and is given for the cage.
             The rooks keep the king on the edge and the bishop mates on f5.
  Source:    Resource file, puzzle 124, Nezhmetdinov-Kasparian 1955; first used
             in L79. FEN and line checked with python-chess; mate confirmed.
```

### Example 6 · The queen on g6 `[C8 L181]`

```text
  Position:  White: Kh2, Qc2, Rf1, Rf7, Bh3, pawns a4, e5, g3. Black: Kh6, Qd5,
             Rd4, Rh8, Ng6, pawns a7, b6, c4. White to move.
  Line:      1.Qxg6+ Kxg6 2.R1f6+ Kg5 3.Rf5+ Kg6 4.R7f6+ Kh7 5.Rh5+ Kg7
             6.Rg5+ Kh7 7.Bf5#. The queen is given on g6, and the bishop mates
             on f5.
  Idea:      The knight on g6 is the loose piece, and the queen takes it with
             check. The win needs calculation, not a safe move.
  Source:    Resource file, puzzle 124, Nezhmetdinov-Kasparian 1955; first used
             in L79. FEN and line checked with python-chess; mate confirmed.
```

### Example 7 · The queen on h2 `[C8 L181]`

```text
  Position:  White: Kc1, Qh7, Rf1, Nc3, Nd4, pawns a2, b2, c2, g4. Black: Ke5,
             Qd8, Rc4, Re8, Bd7, pawns a7, b7, d6, e6, f7, g6. White to move.
  Line:      1.Qh2+ Kxd4 2.Qxd6+ Ke3 3.Qd3#. The queen checks on h2, the king
             takes the knight, and the queen mates on d3.
  Idea:      The knight on d4 is offered, and the queen takes the pawn on d6 as
             the win. The knight in the enemy camp is worth the calculation.
  Source:    Resource file, puzzle 1389, Adorjan-Ostojic 1974; first used in
             L56. FEN and line checked with python-chess; mate confirmed.
```

### Example 8 · The rook on f1 `[C8 L186]`

```text
  Position:  White: Kh1, Qh4, Rc1, Bh5, Ng6, pawns a2, c5, d6, g2, h2. Black:
             Kd8, Qb2, Ra8, Bf6, Bc8, Na6, pawns a7, b7, d7, e4, e6. White to
             move.
  Line:      1.Rf1 Nc7 2.Rxf6 Qc1+ 3.Rf1+ Qg5 4.Qxg5+ Ke8 5.Qe7#. The rook
             goes to f1, the knight moves, and the queen mates on e7.
  Idea:      The quiet rook move is the odd move here, and it makes the threat
             that ends the game. The queen mates on e7.
  Source:    Resource file, puzzle 14155, Gormally-Zeidler 1999; first used in
             L82. FEN and line checked with python-chess; mate confirmed.
```

### Example 9 · The bishop on d6 `[C8 L186]`

```text
  Position:  White: Kg1, Qh7, Rb1, Re1, Bf4, Ng5, pawns a3, c3, d4, f2, g2.
             Black: Kf8, Qc4, Ra8, Rd8, Bf6, Bc8, pawns a7, b7, f5, f7, g6.
             White to move.
  Line:      1.Bd6+ Rxd6 2.Qh6+ Bg7 3.Nh7+ Kg8 4.Re8+ Bf8 5.Rxf8#. The bishop
             checks on d6 and is taken, and the mate comes on f8.
  Idea:      The bishop is offered for the cage, and the rook takes on f8 as the
             last move. The offer is the odd move that wins.
  Source:    Resource file, puzzle 14379, Filip-Sliwa 1954; first used in L73.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 10 · The queen on b3 `[C8 L227]`

```text
  Position:  White: Kh2, Qg3, Re7, Nh6, pawns f2, g2, h3. Black: Kh8, Qa4, Re8,
             Nh5, pawns a5, b4, g7, h7. White to move.
  Line:      1.Qb3 Qxb3 2.Rxe8+ Qg8 3.Rxg8#. The queen offers herself on b3,
             the queen takes, and the rook mates on g8.
  Idea:      The queen offer pulls the defender off the eighth rank, and the
             rook takes the rank. The capture by the opponent makes the mate.
             Here every enemy answer is forced, which is why the offer is safe.
  Source:    Resource file, puzzle 1432, Nunn-Miroslaw 1987; first used in L62.
             FEN and line checked with python-chess; mate confirmed.
```

- Example 2 - The Bishop On D6 `[C8 L227]` is the same position and line as U023 Example 30 ([U023](../part-03/U023-loose-pieces.md)).
- Example 1 - The Bishop On D6 `[C8 L231]` is the same position and line as U023 Example 30 ([U023](../part-03/U023-loose-pieces.md)).
- Example 2 - The Queen On B3 `[C8 L231]` is the same position and line as U031 Example 49 ([U031](../part-04/U031-pin-exploit.md)).
### Example 11 · The rook on g8 `[C8 L248]`

```text
  Position:  White: Kc1, Re7, Rg7, Bb3, Bc3, pawns a2, b2, c2, f2. Black: Kh8, Rd8, Rf8, Bg6, Nf6,
             pawns a7, b7, c5, h7. White to move.
  Line:      1.Rg8+ Rxg8 2.Bxf6+ Rg7 3.Bxg7#. The rook checks on g8 and the rook takes it. The
             bishop checks on f6, the rook blocks on g7, and the bishop mates on g7.
  Idea:      The rook capture on h7 looked natural and led nowhere. The rook check on g8 pulled a
             rook onto the square that the bishop needed, and two bishop checks finished the game.
             One sacrifice can make two moves possible.
  Source:    Resource file, puzzle id 720 given by the user. The bank keeps the FEN and the hint for
             that line one record back, at puzzle 712, game Jakubiec-Gross, Czech Republic 2000. FEN
             and line checked with python-chess; mate confirmed.
```

- Example 2 - The Rook On G7 `[C8 L248]` is the same position and line as U127 Example 26 ([U127](U127-liberation.md)).
### Example 12 · The queen on d8 `[C8 L250]`

```text
  Position:  White: Kh2, Qd2, Rd1, Be3, Nf6, pawns a2, a4, e5, f4, g2, h3. Black: Kh8, Qc6, Rb4,
             Bb7, Be7, pawns a7, c4, e6, f7, g6, h5. White to move.
  Line:      1.Qd8+ Bxd8 2.Rxd8+ Kg7 3.Rg8+ Kh6 4.f5+ g5 5.Bxg5#. The queen checks on d8 and the
             bishop takes it. The rook checks on d8, then checks on g8 and drives the king to h6.
             The pawn check f5 and the bishop mate on g5 end the game.
  Idea:      The queen gave itself on d8 to take the bishop off the back rank, and the rook took its
             place. The king was walked to h6, where the pawn check made the final square, and the
             bishop mated. The queen is not the piece that mates here.
  Source:    Resource file, puzzle id 729 given by the user. The bank keeps the FEN and the hint for
             that line one record back, at puzzle 721, game Petraki-Alagiannis, Gilfada Open 1999.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 13 · The bishop on d4 `[C8 L250]`

```text
  Position:  White: Kf2, Qf5, Rc1, Rd1, Bd5, pawns a2, b2, e4, f3, g2. Black:
             Kh6, Qf4, Rh4, Rg6, Be5, pawns a6, b7, d6, h7. Black to move.
  Line:      1...Bd4+ 2.Rxd4 Rxg2+ 3.Kxg2 Rh2+ 4.Kg1 Qg3+ 5.Kf1 Qf2#. The
             bishop checks on d4 and is taken, and the queen mates on f2.
  Idea:      One check starts a forced mate of four moves, and the queen finishes
             on f2. The shorter line is the one that matters.
  Source:    Resource file, puzzle 1303, Hajtun-Fabian 1953; first used in L67. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 14 · The queen on b7 `[C8 L257]`

```text
  Position:  White: Kg1, Qc6, Ra1, Rf1, Nb4, Nf3, pawns a6, b5, c2, e4, f2, g2, h2. Black: Kb8, Qg8,
             Rc8, Rh8, Bd8, Nc5, pawns a7, b6, c7, d6, e5, g7, h7. White to move.
  Line:      1.Qb7+ Nxb7 2.Nc6+ Ka8 3.axb7+ Kxb7 4.Rxa7#. The queen checks on b7 and the knight
             takes it. The knight checks on c6, the king goes to a8, the pawn takes on b7, and the
             rook mates on a7.
  Idea:      The queen check on b7 made the knight take. That took the knight off c5, so the second
             knight could check on c6. The pawn capture on b7 then opened the a-file, and the rook
             mated on a7. One check bought the file.
  Source:    Resource file, puzzle id 770 given by the user. The bank keeps the FEN and the hint for
             that line one record back, at puzzle 765, game Koloborot-Balbe, Correspondence 1971.
             FEN and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L257]` is the same position and line as U128 Example 29 ([U128](U128-lock-king.md)).
### Example 15 · The bishop that gives itself on g7 `[C8 L271]`

```text
  Position:  White: Kg1, Qh4, Rs f1, f4, Bh6, Nf6, pawns a4, b2, d4, f2, g2,
             h2. Black: Kh8, Qc7, Rs a8, e6, Bs d6, d7, pawns a6, b7, d5, f7,
             g6, h7. White to move.
  Line:      1.Bg7+ Kxg7 2.Qxh7+ Kf8 3.Qg8+ Ke7 4.Nxd5#. White's bishop
             checks on g7, black takes, white checks on h7, black goes to f8,
             white checks on g8, black goes to e7, and the knight takes on
             d5 with mate.
  Idea:      Bg7+ took the bishop that restrained the queen's access to h7.
             Qxh7+ followed, and the loose pawn on d5 became mate. The
             hanging pawn was the tactical liability.
  Source:    Resource file, puzzle 1344, 14th Chigorin Memorial 2006. FEN
             and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L271]` is the same position and line as U031 Example 55 ([U031](../part-04/U031-pin-exploit.md)).
### Example 16 · the queen sacrifices on h1 `[C8 L281]`

```text
  Position:  White: Kg1, Qc2, Rs e2, f1, Bs a3, d3, pawns a2, c4, c5, e5, f4,
             g3, h2. Black: Kg8, Qf3, Rs b8, e8, Bb7, Ne4, pawns a6, b5, d7,
             e6, f5, g7, h7. Black to move.
  Line:      1...Qh1+ 2.Kxh1 Nf2+ 3.Kg1 Nh3#.
  Idea:      Qh1+ sacrificed the queen but opened the bishop's diagonal. Kxh1
             Nf2+ was a double check that forced Kg1, and Nh3# mated because
             the bishop covered the escape. The alternate Nf2 also won by
             liberating the bishop and queen.
  Source:    Resource file, puzzle 1393, Caspi vs Kaplan. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L281]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 17 · the queen sacrifices on h7 `[C8 L432]`

```text
  Position:  White: Kg1, Qh5, Rs e3, f1, Nf5, pawns a3, b3, d4, f2, g4, h2.
             Black: Kh8, Qd7, Rs a8, g8, Ng6, pawns a5, b7, d5, f6, f7, h7.
             White to move.
  Line:      1.Qxh7+ Kxh7 2.Rh3+ Nh4 3.Rxh4+ Kg6 4.Rh6+ Kg5 5.f4+ Kxg4
             6.Ne3++.
  Idea:      Qxh7+ created a weakness (h7). Kxh7 Rh3+ Nh4 Rxh4+ Kg6 Rh6+ Kg5
             f4+ Kxg4 Ne3++ mated. The king was in a cage.
  Source:    Resource file, puzzle 333, Seeing a combination through. FEN and
             line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L432]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).

## Where each part comes from

- `[C8 L67]` Transcript: the lecture on the queen check on d8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1303 and 521). Each FEN and each line was run through python-chess.
- `[C8 L124]` Transcript: the lecture on the capture on f7 and the checks on f1, g6 and the queen check on g6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14040, first used in L81. Example 2 repeats puzzle 1389, first used in L56.
- `[C8 L176]` Transcript: the lecture on the checks on g6 and the rook capture on g7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 6695, first used in L76. Example 2 repeats puzzle 124, first used in L79.
- `[C8 L181]` Transcript: the lecture on the knight move to d7 and the capture on e5, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 124, first used in L79. Example 2 repeats puzzle 1389, first used in L56.
- `[C8 L186]` Transcript: the lecture on the rook check on h6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14155, first used in L82. Example 2 repeats puzzle 14379, first used in L73.
- `[C8 L227]` Transcript: the lecture on the queen sacrifice on h7 and the knight check on f6, sent 10.12.2026. No board image came with this lecture, so Example 1 repeats puzzle 1432, first used in L62, and Example 2 repeats puzzle 14379, first used in L73.
- `[C8 L231]` Transcript: the lecture on the bishop capture on f7, the queen check on h8 and the rook check on f8, sent 10.12.2026. No board image came with this lecture, so Example 1 repeats puzzle 14379, first used in L73, and Example 2 repeats puzzle 1432, first used in L62.
- `[C8 L248]` Transcript: the lecture on the rook capture on h7, the rook check on g8 and the two bishop checks, sent 10.12.2026. The user gave puzzle id 720, and Example 1 is that puzzle.
- `[C8 L250]` Transcript: the lecture on the queen check on d8, the rook checks and the bishop mate on g5, sent 10.12.2026. The user gave puzzle id 729, and Example 1 is that puzzle.
- `[C8 L257]` Transcript: the lecture on the queen checks on b7, a8 and c7, and the rook mate on a7, sent 10.12.2026. The user gave puzzle id 770, and Example 1 is that puzzle.
- `[C8 L271]` Transcript: the lecture on bishop g7 check, queen h7 and the hanging pawn on d5, sent 10.12.2026. The user gave puzzle id 1344, and Example 1 is that puzzle.
- `[C8 L281]` Transcript: the lecture on queen h1, knight h3 mate and the alternate on f2, sent 10.12.2026. The user gave puzzle id 1393, and Example 1 is that puzzle.
- `[C8 L432]` Transcript: the lecture on queen takes h7, rook h3 and the mate, sent 10.12.2026. The user gave puzzle id 333, and Example 1 is that puzzle.

