# U130 · Targets before moves; dream the final position first

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](../part-04/U026-what-tactic.md) What a tactic is, and why tactics decide games, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U039](../part-04/U039-remove-guard.md) Removing the defender (removing the guard), [U040](../part-04/U040-deflection.md) Deflection: force the defender off its duty, [U042](../part-04/U042-overload.md) The overloaded defender, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U122](U122-candidate-order.md) The candidate order: checks, then captures, then threats, [U129](U129-downsides.md) Downsides and the differential: match his faults to your strengths

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *bad bishop* → [U145](../part-08/U145-bad-bishop.md); *good bishop* → [U145](../part-08/U145-bad-bishop.md); *pawn majority* → [U170](../part-09/U170-majorities.md).

**Merges 7 source lessons:** C5 L37 *Dream The Final Position First*; C8 L24 *Build The Position, Then Calculate*; C13 L1 *Targets Before Moves*; C14 L5 *Balanced Squares Near The King*; C14 L8 *Work The Line From Both Ends*; C14 L9 *The Full Target List*; C14 L15 *Preconditions Before The Move List*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Work backwards from the dream (course 5, lecture 37)

1. A combination is easier to find from the end: picture the mate, then find the moves that reach it. The dream need not be legal (you may imagine pieces off the board to see what the mate would need), and it gives your calculation a target; without a target the lines wander. Name the square the dream needs (if the mate needs f7, the plan is to clear f7); a clearing move is often a sacrifice, since removing the guard is the price of the dream. The dream must survive his best answer, so test it against his best defence, not his careless one, before you play the first move; it is a tool, not a prediction, and if the picture cannot be reached go back to the survey. Describe the final picture in one sentence before you calculate and say which square must be cleared and by what. Procedure: picture the mating position and name the mating square, list what stands in the way of that square, find the move that removes the obstacle even at a cost, check his best reply still loses. Use it when the checks lead nowhere (work backwards from the mate), a defender sits on the mating square (look for the sacrifice on it), you imagine a piece away (note the square it frees), the dream fails (return to the survey of downsides). Limit: a dream can blind you to a simpler win; if the picture needs three sacrifices that do not force, the material win is the better choice. `[C5 L37]`

## A combination needs a good position under it (course 8, lecture 24)

2. A combination needs a good position under it; Fischer said it in one line: tactics flow from superior positions. Build the advantage first (better pieces, a weak square, a good bishop against a bad one, a pawn majority); the signal to calculate is a downside in the opponent's position (a loose piece, a king that must defend, a weak square); when your pieces are already placed well, calculation pays and before that it costs time. A quiet positional move can be better than a forcing line because it keeps the advantage; the Petrosian game shows the order: a solid opening, small gains, and only then a forced mate. Ask what your worst piece needs and improve it with a quiet move, watch the opponent's downsides, and when every piece is placed well list the forcing moves; calculate the forcing line only from a real advantage and if the line is unclear take the quiet move that keeps the advantage. Tips: build first, calculate second; a king that defends a piece is a target; a good bishop against a bad bishop is an advantage to keep; nothing announces a combination in a real game. Use it when your pieces are placed (look for the forcing move), your pieces are passive (improve one, do not force), the opponent's king must defend (look for the tactic), a combination is unclear (keep the advantage with a quiet move). Limit: the advice can become an excuse to avoid calculation; a player who always improves first can miss the moment when the advantage is already there, and a good position is lost by one slow move; the transcript calls the combination the celebration of the advantage, not a substitute for it; the hard part is judging when the position is good enough. `[C8 L24]`

## Start from the target (course 13, lecture 1)

3. Start from the target, not from the move (a check, capture and threat search has no starting filter: it makes a long list and hides the quiet move that often wins, and many tactics need one; a check is a means, not a reason, and still needs a target, so do not list every check, list every target, then the moves that touch them): a combination needs a target that already exists on the board, so name the target before you name a move. Three kinds of target exist: a piece with no attackers and no defenders, a piece with the same number of attackers and defenders, and an open line to the king; look for these three and not for a list of forcing moves. Equal counts are enough: one attacker and one defender, or two and two, leave the piece one move away from hanging, because one added attacker or one removed defender wins it; the size of the two numbers does not matter, so a one-to-one piece is as loose as a zero-to-zero piece. Ask what must be true for material to be won in this position, the precondition question: what had to be true one move before the win? The answer names the target and the target names the move: for a win of material the precondition is a piece with as many attackers as defenders (the pair of numbers is the whole precondition, so write it down); for a mate it is an open line to the king and a square that the enemy cannot cover in time; when no piece has an equal count, look at the lines to the enemy king and at the pawns in front of it. A defender that only cancels your attacker is not protection but a working place, because one more attacker or one less defender breaks it; when a piece is defended once, look for the move that removes the defender instead of adding a third attacker. Tip the balance one of two ways: add an attacker or remove a defender; add only when the new attacker arrives with a threat, otherwise the owner moves the defended piece away and the added attacker gains nothing. A target list finds quiet moves: a search that starts with checks, captures and threats never reaches a quiet retreat, while a search that starts with two loose pieces reaches it at once. Procedure: list every piece with no defender, count the attackers and defenders of every attacked piece, mark the pieces where the two counts are equal, ask whether one move attacks two marked pieces at once, if none exists look for a move that removes a defender (that move needs no slow buildup), check the opponent's best answer to the move you chose, then play it. Tips: counting attackers is faster than calculating a line and often enough; keep quiet moves in the list while the targets are still on the board; a long list of forcing moves with no result means the list has no order. Use it when a position looks tactical (count defenders before you calculate), one move can hit two pieces that have no defender (look for it first, even when it is a retreat), a defended piece is attacked once (try to remove the defender rather than add a second attacker), you review your own game (ask whether the idea could have been found before you knew the answer; when your own analysis feels obvious, treat that as a warning and check the process again, and when you explain a move after the game, test the explanation against a position you have not solved), you meet a puzzle (write the target list before any candidate move), two loose pieces stand on different lines (look for one move that hits both, even if that move does nothing forcing). Limit: target hunting is the wrong tool inside a forcing sequence, where the king is already the target and each move is a check; in a mating attack the order of the checks is the calculation and stopping to count defenders costs time; use the counts to find the start of a combination, not to replace the calculation that follows it; the method also fails when the position holds a forced mate, because a mate does not wait for a target to become loose, and when the target list is long and flat, since the list then tells you what to attack but not which of the attacks is fastest. `[C13 L1, C14 L15]`

## Balanced squares near the king (course 14, lecture 5)

4. Put the squares next to the enemy king on the target list with their counts: write each square with two numbers, the attackers and the defenders (count the king as a defender of the squares next to it, and say the count as a fraction: one one, two two); the squares where the two numbers are equal are the ones most players never look at. A balanced square is not a safe square: the attacker can take, and the defender must come onto the square; after that the square holds a real piece, and a real piece can be attacked. Count before you judge: one against two is not a target, one against one and two against two are, and three against two is a weakness you take at once with no trick. Hit a balanced square with a check when you can: a check takes the enemy's free move away, so the fork inside the check does two jobs at one time. Count the square again when the piece arrives: one defender and one attacker on the new piece means deflect the defender; no defender at all means take the piece. A square with no defender is a target at once: do not wait for a count to balance, an unprotected piece is the plainest target on the board. Procedure: write each square next to the enemy king with its two numbers; mark the squares where the numbers are equal; look for one move that hits a marked square and gives check; play it in your head, then count the square again after the enemy answer; if the piece that arrived has one defender, look for a check that moves that defender away, and if it has none, take it; write the square on the list for the next position, because the same shape comes back. Tip: put the target list before the candidate list, every time. Use it when a square next to the enemy king shows the same number of attackers and defenders (look for a check that lands on it), your rook can reach the square with check and fork a piece (play it before you calculate anything else), the enemy piece has one defender (look for a check that pulls that defender away), the enemy has two guards on the square (park the square and play a move that adds a third attacker). Limit: the method fails when the enemy can answer the check with the king and keep the guard, because the piece on the square then never becomes loose, and when the attacker is a piece you cannot spare: a deflection that costs a rook gains a queen only when the exchange is fair or better. `[C14 L5]`

## Work the line from both ends (course 14, lecture 8)

5. Name the likely end of the line before the candidate moves: a tactic ends in mate or in a won piece, so start at the end and work back to the start, and ask at every fork "which end point does this move get nearer to?". A target is a piece with as many attackers as defenders: add one attacker, or take one defender away, and the piece is yours. Count attackers and defenders on the same square and write the pair; a piece with zero on both sides is the plainest target on the board, so take it before you calculate anything else. Do not count a defender that can be taken on the next move: a piece held only by a piece you can win stays loose in your count, not safe. When two candidate moves look equal, take the one with more contact with a target: a check that also looks at the enemy queen or a loose enemy piece touches more end points. Count the targets again after every move: each capture changes the count, a defender that leaves the board changes the target list, and the new count is the filter for the next candidate. Procedure: write the two or three pieces that a winning line would end with; count attackers and defenders for each and write the pair; cross out any defender that can be taken on the coming move; name the squares from which a new attacker would hit a target; play the move that takes the loose piece and count the targets again; at each fork in the line keep the move that touches the most targets. Tips: write the target list first, before any candidate move; count the value of the exchange (a bishop for a rook is a win). Use it also when the line stops making progress: count the targets again and look for the square that reaches two of them. Limit: the method fails when the end of the line is not a piece at all, because a mating net or a draw has no loose piece to count, and when the count is wrong: a defender you forget, such as a king or a pawn, turns a winning capture into a loss. `[C14 L8]`

## The full target list (course 14, lecture 9)

6. List every hanging piece before you move: a piece with more attackers than defenders is on fire, and you must see all of them before you choose; count the enemy's loose pieces and your own in the same pass. Then list the pieces under potential threat: a piece held once, with a second enemy attacker one move away, is barely holding and belongs on the list too. Then list the squares: a square can be a target even when no piece stands on it yet, and a square with one attacker and one defender can be the real target when a mate or a fork sits behind it; a piece that must hold that square is not a real attacker of anything else, and a defender that must hold the back rank is worth less than its value. A piece with two jobs cannot do both: take it off one square and the count changes on both squares, so count with the job list, not the piece list, and say which job the defender will drop before you play the move. Order the moves so that the enemy capture gives no check: a capture with check buys the enemy a free tempo, and the mate then arrives too late. Count again after every exchange: each pair of traded pieces changes which enemy pieces are loose, the next loose piece is often one that was safe a move earlier, and the next move is chosen from the new list. Procedure: mark each piece with more attackers than defenders; mark each piece held once that you can attack a second time; mark each square with one attacker and one defender and look behind it for a mate or a fork; write which enemy piece holds two jobs and which square it must keep; choose the move that wins on the marked points and keeps the enemy capture free of check; count the list again after each exchange, then choose the next move. Use it when a piece is attacked twice and held once (look for the capture with the cheaper piece before anything else), an enemy piece has two jobs (attack the square it can no longer hold), an enemy capture would come with check (change the order of the moves or the square of the first move), an exchange is finished (count the loose pieces again before you decide the next move). Limit: the method fails when the target list is long and the position gives you no move that hits two of them, because the list then only shows how much work is left, and when a defender you count as overloaded can in fact do both jobs, so the attack on the second square loses time. `[C14 L9]`

## Examples

### Example 1 · The h-file dream `[C5 L37]`

```text
  Position:  White Kg1, Qh4, Rd4, Ra1, Bf6, Bg2, pawns e4 b3 g3 a2 f2 h2.
             Black Kh7, Qc2, Ra8, Rf8, Bb7, Na6, pawns a7 f7 b6 e6 g6 h6.
             White to move.
             FEN r4r2/pb3p1k/np2pBpp/8/3RP2Q/1P4P1/P1q2PBP/R5K1
  Line:      1.e5 Bxg2 2.Qxh6+ Kxh6 3.Rh4 mate.
  Idea:      The dream is the queen on h6 with the rook arriving on h4, and
             the pawn move invites the bishop to leave.
  Source:    "Black overlooks something", level 7 file, puzzle 235.
```

### Example 2 · The knight on f7 `[C5 L37]`

```text
  Position:  White Kg1, Qe2, Ra1, Rf1, Bf4, Bd3, Ne5, Nf3, pawns c4 d4 a2 b2
             f2 g2 h2. Black Kg8, Qd8, Ra8, Re8, Bb7, Be7, Nd7, Nf6, pawns
             a7 g7 h7 b6 e6 c5 f5. White to move.
             FEN r2qr1k1/pb1nb1pp/1p2pn2/2p1Np2/2PP1B2/3B1N2/PP2QPPP/R4RK1
  Line:      1.Nf7 Kxf7 2.Qxe6+ Kg6 3.g4 Be4 4.Nh4 mate. If 2...Kxe6 then
             3.Ng5 mate.
  Idea:      The dream is the king pulled to g6 with the knight arriving on
             h4; the first sacrifice starts the walk.
  Source:    "Alekhine Blindfold (!) Display", level 9 file, puzzle 78.
```

### Example 3 · The quiet queen on f6 `[C8 L24]`

```text
  Position:  White: Kh2, Qa1, Rf2, Bc6, Bh6, pawns d5, e4, g2, h3. Black: Kg8,
             Qc7, Rb8, Bd3, Ba5, pawns d6, g6, h7. White to move.
  Line:      1.Qf6 Qe7 2.Qxe7 Bc3 3.Rf8+ Rxf8 4.Qxf8#. The queen offers a
             trade, takes the black queen, and the rook is given on f8.
  Idea:      White's pieces are already active, so a queen move is enough to
             start the forcing sequence. The combination is short because the
             position was already good. Build first, and the finish is easy.
  Source:    Resource file, puzzle 510, Karjakin-Shirov 2002. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 4 · The knight check on f7 `[C8 L24]`

```text
  Position:  White: Kh1, Qh4, Rb1, Bb3, Ng5, Nh5, pawns a2, c3, g2, h2.
             Black: Kh8, Qd3, Rd8, Rf8, Bg4, Ne5, pawns a6, b7, d6, e2, f7,
             h7. White to move.
  Line:      1.Nxf7+ Rxf7 2.Qxd8+ Rf8 3.Qxf8#. The knight takes on f7 with
             check, the rook takes it, and the queen takes the rook on d8 and
             mates on f8.
  Idea:      The first check takes a pawn and pulls the rook off f8, and the
             queen then reaches d8. Each move is forced, and the attack was in
             place before the calculation started.
  Source:    Resource file, puzzle 10387, Kasparov-Magerramov 1982. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 5 · Two loose bishops `[C13 L1]`

```text
  Position:  White: Kg1, Ra1, Bf4, Bd3, pawns a2, b2, f2, g2, h2. Black: Kg8,
             Ng7, Ba6, pawns a7, b7, d5, f7. The black bishop on a6 attacks d3,
             and White has no pawn on c2 or on g3, so neither bishop has a
             defender. Black to move.
  Line:      1...Ne6. The knight attacks the bishop on f4, and the bishop on a6
             already attacks the bishop on d3. Both bishops are attacked and
             neither is defended, so White saves one and Black wins the other.
             White cannot take the knight, because the d5 pawn defends it.
  Idea:      Find the loose pieces first, then look for one move that attacks
             two of them at once.
  Source:    Schematic, built to match the second puzzle of the lecture; the
             lecture names the loose bishops, the knight and its landing square.
```

### Example 6 · The queen retreat `[C13 L1]`

```text
  Position:  Christiansen - Karpov, Wijk aan Zee 1993. The moves 1.d4 Nf6 2.c4
             e6 3.Nf3 b6 4.a3 Ba6 5.Qc2 Bb7 6.Nc3 c5 7.e4 cxd4 8.Nxd4 Nc6
             9.Nxc6 Bxc6 10.Bf4 Nh5 11.Be3 Bd6 leave White with two targets:
             the knight on h5 and the bishop on d6, neither of them defended.
             White to move.
  Line:      12.Qd1, and Black resigned. The queen attacks both targets from
             d1, so Black cannot save both pieces. A search for checks and
             captures does not produce a queen retreat to its own first square.
  Idea:      A quiet move becomes natural once the two targets are named, and it
             stays invisible when the search starts with forcing moves.
  Source:    Chessgames.com game 1069116 and the chess.com article "The Tactic
             That Catches World Champions"; the move order agrees in both.
```

### Example 7 · the square with two and two `[C14 L5]`

```text
  Position:  White: king g1, queen d1, bishops e3 and e4, rook b3, pawns d4,
             g2, g5, h6. Black: king g8, queen a6, bishop d6, knight b4, rook
             f8, pawns a7, b7, e6, h7. Black to move. The square f1 has two
             black attackers, the rook f8 and the queen a6, and two white
             defenders, the queen d1 and the king g1.
  Line:      1...Rf1+ uses the square. The rook forks the queen on d1, and
             2.Qxf1 is the only legal white move, because every king square is
             covered. The white queen now stands on f1 with one attacker, the
             queen a6, and one defender, the king g1.
  Idea:      A square with an even count is a target: the attacker forces the
             defender onto the square, and the square turns into a piece.
  Engine:    Stockfish 19 gives 1...Rf1+ 0.00, so the line wins the material
             back to equality; it is not a win.
  Source:    position from the diagram supplied by the user; the count of f1
             and h2 checked with a chess library.
```

### Example 8 · the defender of the new piece `[C14 L5]`

```text
  Position:  The same position after 1...Rf1+ 2.Qxf1, black to move. The white
             queen on f1 has one attacker, the queen a6, and one defender, the
             king g1.
  Line:      3...Bh2+ takes the only defender off the square. If 4.Kxh2, then
             5.Qxf1 and the queen falls with no defender left. If 4.Kf2, then
             5.Qxf1+ trades the rook for the queen. If 4.Kh1, the queen on f1
             is again undefended.
  Idea:      Count the same square a second time. One attacker against one
             defender invites a deflection; no defender invites a free capture.
  Source:    reused from Example 1, same position; moves checked against a
             chess library.
```

### Example 9 · the piece held by nothing `[C14 L8]`

```text
  Position:  White: king g1, rook e1, knight e2, pawns f2, h2. Black: king g8,
             bishop b4, rook b8, pawns f7, g7, h7. Black to move. The rook on e1
             has one black attacker, the bishop b4, and no defender at all.
  Line:      1...Bxe1 wins a rook for a bishop. Nothing on the white side
             recaptures on e1, because the knight on e2 does not cover that
             square and the king on g1 cannot reach it.
  Idea:      A piece with no defender is the end point of the line, and the
             count on the square shows it before any calculation.
  Source:    schematic, built for this lesson; the counts and the move checked
             with a chess library.
```

### Example 10 · the count after the capture `[C14 L8]`

```text
  Position:  The same position after 1...Bxe1, white to move. The rook on e1 was
             the only defender of the knight on e2.
  Line:      Black counts the knight on e2 again: no attacker and one defender
             before, no attacker and no defender now. White has to spend a move
             on the knight, and the legal ones are Nc3, Nc1, Nd4, Nf4 and Ng3.
  Idea:      Take the piece, then count again. A defender that leaves the board
             changes the target list for the next move.
  Source:    reused from Example 1, same position; the replies checked with a
             chess library.
```

### Example 11 · a piece held once, attacked twice `[C14 L9]`

```text
  Position:  White: king g1, rook d1, bishop d5, pawns f2, g2, h2. Black: king
             g8, rook d8, pawn e6, pawns f7, g7, h7. Black to move. The bishop
             on d5 has two black attackers, the pawn e6 and the rook d8, and one
             white defender, the rook d1.
  Line:      1...exd5 wins the bishop for nothing. If 2.Rxd5, then 2...Rxd5
             and black is a rook against nothing. If white declines, black is
             a pawn up (white had the extra piece before the capture).
  Engine:    Stockfish 16 gives 1...exd5 about +0.5 (a sound extra pawn).
  Idea:      Two attackers against one defender is a real target, not a hint;
             the count on the square decides the move before any calculation.
  Source:    schematic, built for this lesson; the counts and the line checked
             with a chess library.
```

### Example 12 · the count after the exchange `[C14 L9]`

```text
  Position:  The same position after 1...exd5 2.Rxd5 Rxd5, white to move. The
             two rooks have left the board and the pawn has reached d5.
  Line:      White has king moves and pawn moves only, and the old target list
             is empty because the bishop has gone. Black counts the new loose
             pieces from the new position.
  Idea:      The list is not fixed. After every exchange, count again; the next
             loose piece is often one that was safe a move earlier.
  Source:    reused from Example 1, same position; the move list checked with a
             chess library.
```

### Example 13 · two pieces with no defender `[C14 L15]`

```text
  Position:  White: king h1, bishops f4 and d3, pawns a2, b2, h2. Black: king
             g8, queen h5, pawns f7, h7. Black to move. Both white bishops stand
             with no attacker and no defender.
  Line:      1...Qf3 gives check along the long diagonal and attacks both
             bishops at the same time. White has one legal reply, 2.Kg1, and
             then black takes the bishop it prefers.
  Idea:      The targets were two pieces with an equal count of zero and zero;
             the move came from the count, not from a list of forcing moves.
  Source:    schematic, built for this lesson; the counts and the replies checked
             with a chess library.
```

### Example 14 · the piece that cannot be saved twice `[C14 L15]`

```text
  Position:  The same position after 1...Qf3+ 2.Kg1, black to move. Both bishops
             are attacked and neither has a defender.
  Line:      Black takes on f4 or on d3. The other bishop still has no defender,
             so the second one can follow when the position allows it.
  Idea:      One attacker against zero defenders is already a win; no second
             threat is needed to make it real.
  Source:    reused from Example 1, same position; the counts checked with a
             chess library.
```


## Where each part comes from

- `[C5 L37]` Lecture on imagination and reverse engineering (Alekhine blindfold, 1916), 12/9/2026. The examples are level 7 and level 9 puzzles.
- `[C8 L24]` Transcript: the lecture on rewarding calculations in real games, sent 10.12.2026. Its game, Petrosian-Pachman 1961, is given in spoken moves only and no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 510 and 10387). Each FEN and each line was run through python-chess.
- `[C13 L1]` One YouTube lecture on calculation by a candidate master (video bSpssu1Ro98). Example 2 follows the published game exactly; Example 1 is a schematic.
- `[C14 L5]` One video lesson on finding targets, transcript and one board diagram of the game supplied by the user. The diagram is the game position and the numbers in the narration match it: h2 has one attacker and one defender, f1 has two of each. All pieces of the diagram are set up exactly, and every move below was checked against a chess library. No move order beyond the shown line is claimed.
- `[C14 L8]` One video lesson on guessing the best move, transcript and one board diagram supplied by the user. The diagram is turned, with the ranks running the wrong way, and the moves of the video cannot be played on it, so both examples are schematics. The counts and the moves were checked with a chess library.
- `[C14 L9]` One video lesson on how strong players calculate, transcript and one board diagram supplied by the user. The diagram is turned, with the files running the wrong way, and the moves of the game cannot be played on it, so both examples are schematics. The counts and the moves were checked with a chess library.
- `[C14 L15]` One video lesson on why checks, captures and threats is not enough, plus four board diagrams supplied by the user. All four diagrams are turned, with the files running the wrong way, so none of the puzzle positions could be read from them. Both examples are schematics, and the counts and replies were checked with a chess library.

