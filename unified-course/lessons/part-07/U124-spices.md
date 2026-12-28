# U124 · The spices of a forcing move: what a forcing move must also gain

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U027](../part-04/U027-double-attack.md) The double attack: one move, two targets, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U032](../part-04/U032-pin-defence.md) Defending against pins: the pinned piece defends nothing, illusory and self-pins, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U043](../part-04/U043-interference.md) Interference: put a piece in the way, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U100](../part-06/U100-centre.md) The centre: occupy it or control it from a distance, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U122](U122-candidate-order.md) The candidate order: checks, then captures, then threats

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *weakness of the last move* → [U125](U125-last-move.md); *common square* → [U126](U126-common-squares.md); *liberation* → [U127](U127-liberation.md); *lock* → [U128](U128-lock-king.md); *outpost* → [U142](../part-08/U142-outposts.md); *bishop pair* → [U144](../part-08/U144-bishop-pair.md); *battery* → [U148](../part-08/U148-rook-files.md); *hole* → [U155](../part-08/U155-weakness-create.md); *doubled pawn* → [U165](../part-09/U165-doubled-pawns.md).

**Merges 17 source lessons:** C6 L38 *One Move Can Do Two Jobs*; C8 L15 *The Five Spices Of A Forcing Move*; C8 L22 *One Move, Two Jobs*; C8 L31 *Ask What The Forcing Move Gives Away*; C8 L84 *A Multi-Purpose Move*; C8 L85 *One Capture, Two Gains*; C8 L109 *Choose The Capture Over The Exchange*; C8 L122 *One Capture, Two Spices*; C8 L127 *Follow The Spice Trail*; C8 L132 *Order The Checks By The Spice You Can Use*; C8 L215 *Pick The Check With Double Spice*; C8 L216 *Prototype The Spice First*; C8 L217 *Freeing A Piece Is The Spice*; C8 L222 *Two Spices For The Price Of One*; C8 L225 *Two Spices For One Capture*; C8 L240 *The Capture With Spice*; C14 L11 *Pieces And Mate Squares Together*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## A move with two jobs (course 6, lecture 38)

1. White gives up the bishop pair and takes structural damage: 6...Bxc3+ 7.bxc3 Qa5 8.Bd2 Ne4 9.Qc2 Nxd2 10.Nxd2. 9...e5 was an inaccuracy (the lecture says ...Nc6 was more accurate); 10.dxe5 dxe5 isolates the doubled pawns again, and d5 is the target that pays; 14...Nd7 was an inaccuracy (the lecture says 14...exf4 held the game). 15.f5 does two jobs: it stops ...f6 and it stops ...Be6, and both moves defend d5; that is why the bishop reaches d5. A move with two jobs is worth more than a strong move with one job, because it takes two plans away from him at once. Procedure: accept the structural damage when the pieces give more, isolate the doubled pawns and name d5 as the target, find the two moves he needs to defend d5, play one move that stops both, put the bishop on d5 and build the plan on it. Tips: 15.f5 stops ...f6 and ...Be6, the two defenders of d5; 16.Ne4 and 17.Nxf6+ take the knight that guards d5; 21.Bd5 puts the bishop on the outpost; 26.e4 and 27.Qa4 attack b6, the pawn no other pawn protects; 37.Ra8 stops ...Qc2 (the lecture says 37.Qf8 would lose to ...Qc2). Use it when his two defences of one square are both pawn or bishop moves, when you have a hole in his camp and a piece to put there, when a quiet pawn move takes two plans away. Limit: a move with two jobs is strong only when both jobs matter; if he has a third defender of d5, or a check that comes first, the multi-purpose move is just a pawn move that weakens e5 and the lecture's line no longer applies. `[C6 L38]`

## The five spices and multiplicity (course 8)

2. A spice is the tactical plus that a forcing move carries: not only that it is a check, but what the check does to the position. There are five spices: the weakness of the last move, common squares, liberation, interference, and locking the king. A spice counts only when it can be exploited; a technical weakness with no follow-up is not a spice and the move can be dropped at once. One move can carry more than one spice, the strongest kind; test each candidate two moves deep, then drop the ones with no spice. Quiet moves carry spices too: a quiet move can lock the king or take its squares away. The list sorts candidates quickly; it saves time and is not a test a move must pass. Procedure: list the forcing moves, name the spice each carries, test it one or two moves deep, drop the moves with no exploitable spice, keep the move with two spices or the fewest replies, and if no forcing move has spice look for a quiet move that creates one. Tips: a battery sets up a common square before you move; a bishop that leaves a diagonal gives up a square behind it; a pawn move in front of the king can cage it; ask what the spice buys, not what it looks like. Use it with many checks (keep the one with a real spice), a check that looks strong but does nothing (drop it after one move), two of your pieces aiming at one square (look for the entry), the king short of squares (look for the quiet cage move). Limit: five names do not cover chess; a move can win by a plain pin, a fork or a simple capture with no spice at all, and a player who hunts for spices can miss the straightforward move. `[C8 L15]`
3. You get one move per turn, and so does the opponent, so a move with two effects is stronger than a move with one: it can free your piece and block the opponent's piece in the same turn, or make two major threats which one move cannot answer. Do not play cat and mouse (one threat parried, the next parried, nothing changes). A double check is the rarest form: the king must move and no piece can block or take the checker. When you see a strong move, look for a stronger one; multiplicity is a way to find it. Procedure: name the first effect of your candidate, ask what else it does, look for a second threat, a second freed piece, a second blocked defender, count the opponent's answers to both effects (if one move answers both, it is only a chase), take the move with two effects when the calculation allows. Tips: a check that also attacks a piece is two jobs in one; a capture that also blocks a defender is two jobs; a move forcing a defender onto a square can block the king. Use it with a check and a threat (find the move that is both), a chase (look for the second threat), a defender that must recapture (look at the square it lands on), a good move found (look once more for a stronger one). Limit: multiplicity is not always there and a search for a second threat can waste time in a position that needs one simple move; a double threat the opponent meets with one move is only a chase. `[C8 L22]`
4. A forcing move is not free: every capture and every pawn move changes the position for good. Ask what the move gives the opponent: an open line, a good square, a freed defender. In the opening forcing moves can help the opponent develop (the exchange on d5 frees the c8 bishop); a capture that takes pressure off the opponent is anti-positional. Calculation has an opportunity cost: time spent on forcing moves is not spent on the position. Awareness is not the same as playing: see the forcing move, then decide. Procedure: for each forcing move name what the opponent gets, which of your pieces becomes worse, which of theirs becomes better, and if the answer is bad look for a quiet move and keep the forcing move in mind for later. Tips: a capture can free the opponent's worst piece; a pawn move cannot be taken back; awareness costs nothing and playing costs the position. Use it in the opening (do not take just because you can), your bishop is passive (check what a trade does for it), the opponent offers a pawn (ask what the capture gives them), you see a forcing line (name its cost before you play it). Limit: the caution can freeze a player; some forcing moves are simply good and a player who asks what every capture gives away never takes anything; the transcript's own example is clear. `[C8 L31]`

## Spices in worked check lectures (course 8)

5. Lecture 84: four checks existed and three were dropped fast (the king had a square and nothing followed). The knight check on f5 did two jobs: it freed the bishop's diagonal and joined the queen to f7; after the pawn took the knight, the bishop check on e6 arrived with the shared square already waiting on f7. A check that also locks the king beats a check that only gives check; a move with two reasons is the first candidate, a move with one reason waits on the list; the spice shows the follow-up (weakness, shared square, liberation). Procedure: list the checks, count the reasons for each (lock, freed line, shared square), play the move with two reasons first, play the forced reply, use the freed line and the shared square, mate. Tips: a knight can free a bishop by leaving; the queen looks at the king's squares, not only at checks; drop the checks that give the king a square. Use it with many checks (count the reasons), a knight in front of a bishop (move it), the king with one square (use it), an unclear follow-up (the check is weak). Limit: a multi-purpose move that is not forced gives the defender a free move and the shared square may never be reached; the transcript's line is forced; when the defender has a choice, test each answer. `[C8 L84]`
6. Lecture 85: the queen capture on g7 was outrageous and still best: it took a pawn away from h8 so the eighth rank was open and made a shared square on g8 where two heavy pieces could meet; the rook check on g8 was mate at once. A capture can give a square and a line at the same time; look at the square behind the piece you take, not only at the piece. Procedure: find the capture that takes a square away, name the rank or file it opens and the shared square it creates, play it and the forced recapture, mate on the opened line, compare with the quiet captures. Tips: a capture takes a square as well as a piece; the eighth rank is a mating rank; shared squares come from captures; outrageous is not a reason to skip a move. Use it when a pawn guards the back rank (take it with the queen), two pieces look at one square (mate there), the king is on the back rank (open it), the capture is refused (keep the material). Limit: a queen capture that is refused can lose the queen for nothing and the eighth rank may be defended by the king; the transcript's line is a forced mate; without a forced reply this is not safe. `[C8 L85]`
7. Lecture 109: three checks existed; two were dropped and the third led to a knight check winning only an exchange. That was decent but the transcript was not content: look for an even stronger move. The captures were next, most with no spice; the queen capture on f3 won a whole rook and weakened f2, and the knight check on f2 then won the queen back, so the material was a rook. A capture can beat a check: judge both by the end position, not the move type. Procedure: list the checks and find the best, judge what it wins at the end, list the captures, find the capture that weakens a square as well, calculate the reply and the next check, take the bigger win. Tips: an exchange is a small gain; a capture can win a piece and weaken a square; time is part of the decision. Use it when a check wins only an exchange (look at the captures), a capture wins a rook (calculate it), the capture weakens a square (use it), you are short of time (take the safe win). Limit: looking for something stronger on every move costs time and the bigger win may need more calculation than you have; the transcript's line is a clear material win; in a fast game take the safe one. `[C8 L109]`
8. Lecture 122: the rook capture on h7 was the check to test and it carried two spices: if the queen took on h7 the capture took a defender away and a new check on a8 appeared (a weakness of the last move); if the king took on h7 the capture opened the h-file (a liberation). The rook check on h3 was mate in the second line and the queen check on g8 won in the first: one move can carry two spices and each reply needs its own mate; calculate both replies before you give the piece. Procedure: play the capture with check, list every reply, name the spice each creates, find the check that uses it, check the second reply too. Tips: a capture with check has few replies; a file that opens for you is a liberation. Use it with two replies (calculate both), a capture that opens the h-file (look for the rook), the queen must take (look at the square she left), a mate on one reply only (keep looking). Limit: a multi-spice capture can fail on one reply and the second mate may be long; the transcript's line mates on both replies; when one reply holds, the capture is a piece for nothing. `[C8 L122]`
9. Lecture 127: the checks all lost the queen and the captures gave the opponent time and options, so all were dropped. The quiet rook move to f8 attacked the queen and pinned her at once; the pin took the queen's squares away, so a check on h4 won the queen: the spice trail. A computer checks every check; you follow the squares that were weakened. The trail is a guide, not a rule: look at the check that matches the weakness you made. Procedure: list the checks and drop those that lose the queen, list the captures and drop those that give time, find the quiet move that pins a piece, name the squares the pinned piece guarded, check on one of them, win the queen. Tips: follow the spice trail, not every check; a pin takes squares away; a quiet move can force a reply. Use it when all checks lose the queen (find the pin), a piece is pinned (take its squares), the queen is loose (check her), you are short of time (follow the weakness). Limit: following one trail can miss a stronger check and the pin may be broken; the transcript's line wins the queen; the computer method (every check) is the safer habit when time allows. `[C8 L127]`
10. Lecture 132: many checks existed and ordering them all would take too long, so the list was ordered by the spice that could be used. One weakness looked real and was not (the square could not be reached) so it was dropped; the capture on g8 forced the recapture and f6 became a weakness that could be reached; the capture on f6 then opened the diagonal and two mates appeared: the bishop on g7 and the queen on d8. A slow check let the opponent answer and dragged the game out; the fast mate was the one to choose. Order the checks by the spice you can use, not by the order they come to you. Procedure: list the checks, mark those with a spice you can reach, drop the rest with a reason, play the reachable one, follow the diagonal it opens, take the fastest mate. Tips: a weakness you cannot reach is not a weakness; a slow check gives the opponent a move. Use it with many checks (order by usable spice), one weakness unreachable (drop it), two mates (take the faster), endless checks (stop at the mate). Limit: ordering by spice can hide a quiet move that wins more, and "usable" is a judgement; the transcript's line mates at once; when time allows, check the rest of the list. `[C8 L132]`
11. Lecture 215: two checks on the board, the queen capture on b2 and the queen check on d2; the first looked more tempting. The capture on b2 was not the best order: it works, but the enemy had resources to delay, so the line needed a lot of work. The check on d2 had double spice: it closed the escape square d2 and freed our own bishop on that diagonal; because the bishop was free it cut off two more escape squares, so the enemy king had no square left; the king had to go to b1 and Qxb2 was mate, the freed bishop covering the last squares. A quick look at the spice of each check saves work: test the most lucrative check first, like a fast prototype. Procedure: for each check count the spice (a closed square, a freed piece, a weak back rank), start with the check that has the most spice, follow the forced replies, not the pretty ones, see which squares your freed piece covers, mate on the square that is left. Tips: more spice in the check means less work in the line; a check that frees your bishop does two jobs; a tempting check can still be the slower one. Use it with many checks (score the spice before you calculate), a check that closes a square and frees a piece (start there), the enemy with one king move (mate next), a tempting check that needs long work (leave it for later). Limit: the board image could not be matched to the spoken line (the checks of the lecture do not fit the squares shown, and the two kings are drawn in the same light colour), so no example is taken from it. `[C8 L215]`
12. Lecture 216: many checks: the queen checks on e7, d8 and e5, the queen capture on e6, and the rook capture on g6. Each was prototyped for its spice: the checks on e7 and d8 led to a weakness that could not be used, the check on e5 could be answered, and the queen capture on e6 failed (too much material traded, the position simplified, white worse with no follow-up). The rook capture on g6 looked promising at once: it took a defender and hit the square next to the king, and the king had to take the rook. The black knight on f7 could not help and could not run away; it blocked its own king like the bars of a cage, so the king had one square only. Then the queen capture on e6 was a check, the black queen had to take it, and the rook took on e6: mate; the first check made the later check work. Procedure: prototype each (which square it weakens, which piece it frees), drop the checks with no spice, take the check with the most spice first, follow the forced replies only, mate with a piece the first check made free. Tips: prototype the spice before you calculate deep; a knight near its own king can be a cage, not a guard; taking a defender is spice you can use two moves later; the spice tells you where to start, breadth or depth. Use it when a check trades too much (drop it, keep the idea), your rook hits the square next to the king (try it first), the enemy knight blocks its king (count one reply), the first check frees a piece (the mate is near). Limit: the line is short only because black had one reply at each step; the knight on f7 and the pawn on f5 closed the king's escapes; if the king had another square, the win would need more work. `[C8 L216]`
13. Lecture 217: four checks: the queen checks on g7 and h7, the queen capture on f8, and the knight check on e7. The capture on f8 only traded pieces (the king took, nothing followed); the check on g7 created no usable weakness; the check on h7 was anti-spice, only trading queens and giving the enemy king the square h8, the opposite of what we want. The king was already in a cage; the knight check on e7 was the move and was also a liberating move: the knight left f5, so the bishop on d3 could see g6 and h7. The only reply was the knight takes on e7, and that knight left g6, so the diagonal was open; then the bishop took on h7, starting with the cheap piece, the black queen had to take, and the white queen took on h7: mate. Procedure: drop the checks the enemy answers with a trade, find the anti-spice (a check giving the enemy king a new square), find the check that frees your own piece, start the mating sequence with the cheap piece. Tips: a check that trades queens is anti-spice; a check that gives the king a square is anti-spice; liberation spice: count the lines your piece gains. Use it when the enemy king is in a cage (look for a liberating check), your knight blocks your bishop (move it with check), the enemy must take with one piece (see what it leaves), the cheap piece takes first (the queen mates). Limit: the mate needs black to take with the knight on e7 and then with the queen on h7; here both answers were forced; if the enemy had a second answer, the sequence would not work, so count the replies. `[C8 L217]`
14. Lecture 222: three checks: the knight check on h4, the queen check on h3 and the knight check on e1. Ne1+ was dropped (the enemy took the knight, no spice, the small weakness on d3 could not be used; the interruption was only temporary); Qh3+ was dropped (the king took the knight, the rook took on f1, white lost material for nothing); Nh4+ was different: it pushed the king to h1, which made f1 weak (a weakness of the last move), and the knight also locked the king in, two kinds of spice. That spice drew the eye to the rook capture on f1, and that was mate. Another capture had liberation spice (it opened the g-file) but g2 was covered, so that spice could not be used; only the check that created the weakness on f1 won. Procedure: prototype each (which square does it make weak), drop the moves whose spice cannot be used, keep the move that pushes the king and weakens a square at once, use the weak square at once, mate with the piece that took it. Tips: two kinds of spice in one move is a strong sign; a square you cannot use is not spice; a temporary interruption is often worth nothing; win with ease by picking the forcing move by its spice. Use it with many checks (prototype each), the move pushing the king to the corner (check what it makes weak), the new diagonal covered (drop that idea), the weak square f1 (mate there). `[C8 L222]`
15. Lecture 225: there were no checks at first, so the captures came first: the queen capture on g6, the bishop capture on c4 and the rook capture on c4. Qxg6 was dropped (it freed the enemy rook and created no spice, so anti-positional); Bxc4 freed a diagonal that could not be used at once, but was a useful lesson: the enemy king was still in the centre; Rxc4 had two spices in one move: it took a defender and made a4 weak; it also moved a pawn and opened the diagonal, so the bishop check on a4 appeared; the queen had to go to d7 and white simply took it; the black king then had no good square, the bishop check on b6 solved the last problem, and mate followed. Procedure: list the captures when there are no checks, drop the capture that frees an enemy piece, look for the capture with two spices, use the new check the capture creates, follow the forced replies, use the second check to take away the last square. Limit: no board image came with this lecture, so the position could not be checked and no example is taken from it; the method above is what the lecture teaches. `[C8 L225]`
16. Lecture 240: the knight check on f2 was dropped (Black had the rook capture on f2 and the follow-up did not exist); the queen capture on b3 was dropped too (it lost the queen and gave Black free answers); the queen capture on e4 was kept: it took a pawn that guarded f2 (a weakness of the last move), and the queen also left f3, so f1 became weak: one capture made two weak squares. The knight check on f2 then won the queen, and if the rook took, the rook check on d1 came and the blockaded pawn on h1 mated. The transcript calls the capture with a weakness a capture with spice. Limit: the bank position for puzzle id 683 was checked with python-chess; neither side has a knight there, so the knight check on f2 of the transcript does not exist; no example comes from it. `[C8 L240]`

## Pieces and mate squares together (course 14, lecture 11)

17. A mate square belongs on the target list: a square where a check would mate is a target even when no piece stands on it yet, a target with no value printed on it. A balanced piece is one move from hanging: add one attacker, or remove one defender, and the piece is lost. Hit targets of different kinds with one move: a move that attacks a piece and covers or threatens a mate square cannot be answered by one reply, while two threats of the same kind are often met by one reply. The piece that guards the mate square is often the real target: when it has to leave its post, the piece it also guarded is lost, so say which enemy piece guards the mate square before you choose a move. Count the enemy's replies, not your threats: one reply covers one threat, and two threats of different kinds need two replies, which rarely exist. When the position looks complicated, list the targets before any move: complexity is the reason for the list, not the excuse to skip it, and when the list is long the first move is usually cheap to find. Procedure: write the loose pieces on both sides; write the balanced pieces with the count on each; write the mate squares and note which enemy piece holds each of them; look for one move that touches two of these points of different kinds; count the enemy replies that meet both threats at once; when the count is zero play the move, when it is one look for a better square for the same piece. Use it when you see a mate square now (attack the piece that guards it), two loose pieces stand on different lines (look for the one square that hits both), the enemy has one defender for two jobs (play the move that makes the choice), the position is complicated (write the target list before any candidate move). Limit: the method fails when the enemy can meet both threats with one move, such as a check of its own, because then the double attack never lands, and when the mate square looks free but an enemy piece you have not counted can cover it, so the count must include the king and the pawns. `[C14 L11]`

## Examples

### Example 1 · one pawn move, two defences gone `[C6 L38]`

```text
  Position:  Botvinnik-Kan, USSR Championship 1939, round 10, after 14...Nd7.
             White has the king on g1, the queen on c2, the rooks on a1 and
             f1, the bishop on d3, the knight on d2, and pawns on a3, c3, c4,
             e3, f4, g2 and h2. Black has the king on g8, the queen on a5,
             the rooks on a8 and f8, the bishop on c8, the knight on d7, and
             pawns on a7, b7, c5, e5, f7, g7 and h6. White to move.
  Line:      15.f5 Nf6 16.Ne4 Qd8 17.Nxf6+ Qxf6 18.Be4.
  Idea:      f5 stops ...f6 and ...Be6, so d5 has no defender left. The
             knight goes to e4 and takes the last guard on f6, and the bishop
             heads for d5.
  Source:    "middlegame planning games.pgn", game 101, moves as in the file.
```

### Example 2 · the queen on the a file `[C6 L38]`

```text
  Position:  Botvinnik-Kan, after 25...axb6. White has the king on g1, the
             queen on c2, the rook on f1, the bishop on d5, and pawns on a3,
             c4, e3, f5, g2 and h3. Black has the king on g8, the queen on f6,
             the rook on d8, the bishop on a6, and pawns on b6, c5, e5, f7,
             g7 and h6. White to move.
  Line:      26.e4 Bc8 27.Qa4 Bd7 28.Qa7.
  Idea:      b6 is the pawn that no other pawn protects. The queen goes to
             a4 and then a7, and the a file becomes the second front.
  Source:    "middlegame planning games.pgn", game 101, moves as in the file.
```

### Example 3 · The pawn that started it `[C8 L15]`

```text
  Position:  White: Kc1, Qc7, Rd1, Rh1, Bg2, pawns b2, c2, e5, f4, g3, h2.
             Black: Kg8, Qb4, Rb8, Ba6, Ng4, pawns a7, d3, f7, g7, h7. Black
             to move.
  Line:      1...d2+ 2.Rxd2 Qxb2+ 3.Kd1 Qb1#. The pawn checks, the rook takes
             it, and the queen takes on b2 and mates on b1.
  Idea:      The pawn on d3 looks like the weakest piece on the board, and its
             check is the move that wins. The queen then uses the squares that
             the pawn and the rook have opened. Every move limits the king.
  Source:    Resource file, puzzle 569, Golubev-Torre 2003. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 4 · The caged king `[C8 L15]`

```text
  Position:  White: Kg2, Qh4, Rh1, Rh8, pawns e3, f2, f4. Black: Kg6, Qc5,
             Re6, Rf7, pawns c6, e4, g7. White to move.
  Line:      1.Rh6+ gxh6 2.Qxh6+ Kf5 3.Qg5#. The rook is given for the
             g-pawn, and the queen mates next to the king.
  Idea:      The spice is the caged king. It has no square, so the last check
             needs no extra piece, and one rook is enough to buy the pawn that
             blocks it. Look at the king's squares before you count material.
  Source:    Resource file, puzzle 9005, Ahues-Weissgerber 1935. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 5 · A check and a blocked square `[C8 L22]`

```text
  Position:  White: Kh2, Rg2, Nh6, pawns a2, b2, d4, f6, h4. Black: Kh8, Rf8,
             Nd7, pawns a7, b5, c4, d5, f7, h7. White to move.
  Line:      1.Rg8+ Rxg8 2.Nxf7#. The rook checks from g8, the black rook must
             take it, and the knight mates on f7.
  Idea:      The rook move does two jobs: it attacks the rook on f8 and it
             pulls that rook to g8, where it blocks the king's own square. One
             move gives check and closes the cage.
  Source:    Resource file, puzzle 10546, Skripchenko-Zimmer 1991. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 6 · A capture and a check `[C8 L22]`

```text
  Position:  White: Kg1, Qh4, Rf1, Be4, Ng5, pawns a2, b3, c3, g2, h2. Black:
             Kg8, Qe7, Rd8, Bd5, Na5, pawns a6, b5, c5, g6. White to move.
  Line:      1.Bxd5+ Rxd5 2.Rf8+ Kxf8 3.Qh8#. The bishop takes and checks in
             one move, the rook is given on f8, and the queen mates on h8.
  Idea:      The first move is a capture and a check at the same time, so the
             opponent has no time to save the bishop. The rook sacrifice then
             pulls the king to f8, where the queen mates.
  Source:    Resource file, puzzle 1095, Svidler-Christiansen 2003. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 7 · The bishop goes to h6 `[C8 L31]`

```text
  Position:  White: Kg1, Qf6, Bg5, pawns f2, g2, h4. Black: Kh7, Qd7, Bd5,
             pawns a7, b5, e6, f7, g6, h5. White to move.
  Line:      1.Bh6 Kxh6 2.Qh8#. The bishop goes to h6 and is taken, and the
             queen mates on h8.
  Idea:      The question "what does the sacrifice give away" has a good
             answer here: the king must take, and h6 is the square the queen
             needs. Ask the question, then let the line answer it.
  Source:    Resource file, puzzle 10566, Danielian-Brodsky 2006. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 8 · The queen on f3 `[C8 L31]`

```text
  Position:  White: Kg1, Qa6, Ra1, Re1, Bc1, Bd1, Nb1, pawns a2, b2, c3, d2,
             f2, h2. Black: Kg8, Qd3, Rf8, Bg2, Be7, Nf4, Ne5, pawns b5, c7,
             f7, g7, h7. Black to move.
  Line:      1...Qf3 2.Bxf3 Nxf3#. The queen goes to f3 and is taken, and the
             knight mates on f3.
  Idea:      The move looks like a queen given for nothing, and the knight
             mate proves that it is not. This is the other answer to the
             question: the sacrifice gives the opponent a queen and takes his
             king's last square.
  Source:    Resource file, puzzle 57, "2001 - A Space Odyssey" 2001. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 9 · The queen on g7 `[C8 L84]`

```text
  Position:  White: Kg1, Qe5, Rd1, Ra4, Be7, pawns a2, b3, f2, g2, h3. Black:
             Kg8, Qb5, Ra7, Re8, Bc6, pawns a6, b7, f7, g7, h7. White to move.
  Line:      1.Qxg7+ Kxg7 2.Rg4+ Kh6 3.Rd6+ f6 4.Rxf6+ Kh5 5.Rh4+ Kg5 6.f4+
             Kxh4 7.Kh2 Rxe7 8.Rh6+ Qh5 9.g3#. The queen is given on g7, and
             the pawn mates on g3.
  Idea:      The queen offer takes the king to the open board, and every check
             holds the lock. The pawn on g3 gives the last check, and the king
             has no square.
  Source:    Resource file, puzzle 228, Steinikow-Jakowitz 1988. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 10 · The rook on g4 `[C8 L84]`

```text
  Position:  White: Kh1, Qh6, Rc1, Rf4, Bc2, pawns a3, b2, e5, g2, h2. Black:
             Kg8, Qc5, Ra8, Rd8, Be6, Na6, pawns a5, b7, c7, f5, f6, f7, h7.
             White to move.
  Line:      1.Rg4+ fxg4 2.exf6 Qg5 3.Bxh7+ Kh8 4.Qxg5 Rg8 5.Bxg8 Rxg8
             6.Qh6#. The rook checks on g4 and is taken, and the queen mates on
             h6.
  Idea:      The check opens the fourth rank for the rook and the pawn on f6
             closes the king's squares, so one move does two jobs. The queen
             mates on h6.
  Source:    Resource file, puzzle 14323, Plaskett-Johansen 1983; first used in
             L77. FEN and line checked with python-chess; mate confirmed.
```

### Example 11 · The rook on h7 `[C8 L85]`

```text
  Position:  White: Kg2, Qa1, Rh2, Rh3, Ne5, pawns a3, b4, d4, f2, f5, g3.
             Black: Kh8, Qb6, Re7, Rg8, Bd7, pawns a6, b7, c6, d5, e4, h7.
             White to move.
  Line:      1.Rxh7+ Rxh7 2.Rxh7+ Kxh7 3.Qh1+ Kg7 4.f6+ Kxf6 5.Qh6+ Ke7
             6.Qh7+ Kf6 7.Qf7+ Kg5 8.Qf4+ Kh5 9.Qh4#. The rooks give
             themselves on h7, and the queen mates on h4.
  Idea:      Both rooks are given to open the h-file, and the queen walks the
             king to h5. The capture on h7 is the first of two gains.
  Source:    Resource file, puzzle 1180, Ebrailidse-Lubenski 1949. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 12 · The rook on h7, again `[C8 L85]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The capture drags the king off g8, and the last mate comes from a
             pawn. The pawn on g5 could not mate before the h-file was opened.
  Source:    Resource file, puzzle 1741, Rombaldoni-Barillaro 2008; first used
             in L76. FEN and line checked with python-chess; mate confirmed.
```

### Example 13 · The queen on b4 `[C8 L109]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The first check forces a block, and the pawn capture opens the line
             for the queen. The mate comes on h4.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996; first used in
             L57. FEN and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On A8 `[C8 L109]` is the same position and line as U056 Example 15 ([U056](../part-04/U056-blockade-tactic.md)).
### Example 14 · The rook on h7 `[C8 L122]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The capture opens the h-file and the pieces are given to drag the
             king out. The pawn on g5 mates at the end.
  Source:    Resource file, puzzle 1741, Rombaldoni-Barillaro 2008; first used
             in L76. FEN and line checked with python-chess; mate confirmed.
```

### Example 15 · The rook on g3 `[C8 L122]`

```text
  Position:  White: Ke2, Qe7, Rf2, Rf3, pawns a4, c5, d4, e5, g2. Black: Kg7,
             Qc1, Rf7, Rh7, pawns a7, b7, d5, e6, f4. White to move.
  Line:      1.Rg3+ fxg3 2.Qxf7+ Kh6 3.Rf6+ Kg5 4.Rg6+ Kh5 5.Qxh7+ Qh6
             6.Qxh6#. The rook offers itself on g3, and the queen mates on h6.
  Idea:      The sacrifice takes a pawn and opens the rank, and the checks keep
             the king on the edge. Two gains, one move.
  Source:    Resource file, puzzle 632, Marotzke-Ruston 2001; first used in L74.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 16 · The bishop on c5 `[C8 L127]`

```text
  Position:  White: Ke1, Qe6, Rd1, Rh1, Bd4, Nc3, Ng5, pawns a2, b2, c2, e4,
             g2, h2. Black: Kd8, Qc7, Ra8, Rf8, Bg7, Bc8, Nd7, Ne8, pawns a7,
             b7, c6, g6, h7. White to move.
  Line:      1.Bc5 Qa5 2.Qe7+ Kc7 3.Qd6+ Nxd6 4.Ne6+ Kb8 5.Bxd6+ Qc7
             6.Bxc7#. The bishop goes to c5, and the last capture mates on c7.
  Idea:      The quiet bishop move takes the queen's squares, and the queen must
             move before the mate. Follow the squares, not the checks.
  Source:    Resource file, puzzle 6695, Barczay-Spiridonov 1980; first used in
             L76. FEN and line checked with python-chess; mate confirmed.
```

### Example 17 · The rook on f1 `[C8 L127]`

```text
  Position:  White: Kh1, Qh4, Rc1, Bh5, Ng6, pawns a2, c5, d6, g2, h2. Black:
             Kd8, Qb2, Ra8, Bf6, Bc8, Na6, pawns a7, b7, d7, e4, e6. White to
             move.
  Line:      1.Rf1 Nc7 2.Rxf6 Qc1+ 3.Rf1+ Qg5 4.Qxg5+ Ke8 5.Qe7#. The rook
             goes to f1 and takes the bishop, and the queen mates on e7.
  Idea:      The quiet rook move takes the file and attacks the bishop, and the
             queen mates on e7 after the checks. The quiet move starts the
             trail.
  Source:    Resource file, puzzle 14155, Gormally-Zeidler 1999; first used in
             L82. FEN and line checked with python-chess; mate confirmed.
```

### Example 18 · The rook on h7 `[C8 L132]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The capture opens the h-file, and every check keeps the king on the
             edge. The pawn gives the last check.
  Source:    Resource file, puzzle 1741, Rombaldoni-Barillaro 2008; first used
             in L76. FEN and line checked with python-chess; mate confirmed.
```

### Example 19 · The queen on f7 `[C8 L132]`

```text
  Position:  White: Kg1, Qd5, Ra1, Re4, Bc4, pawns a2, b2, f2, g2, h2. Black:
             Kg8, Qg5, Ra8, Rf8, Bc8, Nf5, pawns a7, b7, d6, f7, g7, h7.
             White to move.
  Line:      1.Qxf7+ Rxf7 2.Re8#. The queen is given on f7, the rook takes
             her, and the rook mates on e8.
  Idea:      The capture on f7 creates a weakness on the back rank, and the mate
             is the shortest line. Order by the square you can reach.
  Source:    Resource file, puzzle 10555, Euwe-Van Mindeno 1927; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

- Example 1 - The Queen On B3 `[C8 L215]` is the same position and line as U031 Example 49 ([U031](../part-04/U031-pin-exploit.md)).
- Example 2 - The Queen On H2 `[C8 L215]` is the same position and line as U024 Example 29 ([U024](../part-03/U024-safety-check.md)).
### Example 20 · The rook takes on g6 `[C8 L216]`

```text
  Position:  White: Ke3, Rb6, Rg5, Qd6, Bf3, Nf2, pawns c2, c3, d4, f4, h4.
             Black: Kf6, Qe8, Rh8, Rh7, Nf7, Bg6, pawns c4, d5, e6, f5, g7.
             White to move.
  Line:      1.Rxg6+ Kxg6 2.Qxe6+ Qxe6+ 3.Rxe6#. The rook takes the bishop,
             the king takes the rook, and the queen goes to e6 with check.
  Idea:      The rook capture on g6 takes a defender and forces the king to
             g6. The knight on f7 blocks the king, so the king has one square.
             Then the queen capture on e6 is a check, the black queen must take
             it, and the second rook mates on e6.
  Source:    Transcript position, board image sent 10.12.2026. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On E6 `[C8 L216]` is the same position and line as U072 Example 8 ([U072](../part-05/U072-mate-david.md)).
### Example 21 · The knight goes to e7 `[C8 L217]`

```text
  Position:  White: Kc1, Rd1, Qh6, Bd3, Nf5, Ng5, pawns a2, b2, c2, e3, g2,
             h2. Black: Kg8, Qh8, Ra8, Rf8, Ne8, Ng6, pawns a7, b7, c6, f7,
             h7. White to move.
  Line:      1.Ne7+ Nxe7 2.Bxh7+ Qxh7 3.Qxh7#. The knight checks on e7, the
             knight takes, and the bishop takes on h7.
  Idea:      The knight check frees the bishop on d3. The only reply takes the
             knight with the knight on g6, so the diagonal to h7 opens twice.
             The bishop takes first, and the queen mates on h7.
  Source:    Transcript position, board image sent 10.12.2026. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Rook Takes On G7 `[C8 L217]` is the same position and line as U024 Example 30 ([U024](../part-03/U024-safety-check.md)).
- Example 1 - The Rook Goes To F1 `[C8 L222]` is the same position and line as U023 Example 31 ([U023](../part-03/U023-loose-pieces.md)).
- Example 2 - The Queen On H2 `[C8 L222]` is the same position and line as U024 Example 29 ([U024](../part-03/U024-safety-check.md)).
- Example 1 - The Queen On B3 `[C8 L225]` is the same position and line as U031 Example 49 ([U031](../part-04/U031-pin-exploit.md)).
- Example 2 - The Queen On H2 `[C8 L225]` is the same position and line as U024 Example 29 ([U024](../part-03/U024-safety-check.md)).
- Example 1 - The Queen On B4 `[C8 L240]` is the same position and line as U123 Example 27 ([U123](U123-best-check.md)).
### Example 22 · The queen left the bishop `[C8 L240]`

```text
  Position:  White: Kc1, Qe2, Rd1, Rh1, Bd2, Bd3, Nb3, Nc3, pawns a2, b2, c2,
             e4, g5, h2. Black: Ke8, Qc7, Ra8, Rh8, Bb7, Be7, Ne5, Ng4,
             pawns a6, b5, d7, e6, f7, g7, h7. Black to move.
  Line:      1...b4 2.Nb1 Nf2 3.Qxf2 Nxd3#. The pawn attacks the knight, the
             second knight jumps to f2, and the queen must take it.
  Idea:      The queen on e2 was the only defender of the bishop on d3. When
             it took on f2, the bishop was lost with mate. The weakness came
             from White's own last move, and that is the move to check first.
  Source:    Resource file, puzzle 1046, Jelic-Predojevic 2006; first used in L16. FEN and line
             checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C6 L38]` Plan lesson 38 of the middle game planning course. This is a general plan lesson, not a lesson on one lecture. The game is game 101 of "middlegame planning games.pgn", Botvinnik-Kan, USSR Championship 1939, round 10; the lecture says 1939 USSR Championship round ten and calls the opponent Ilya Khan. The file has Ilia Kan. Both examples use it.
- `[C8 L15]` Transcript: the lecture on the Spice framework, sent 10.12.2026. Its example (knight c7, knight d6 and queen takes d7) is described with spoken moves and no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 569 and 9005). Each FEN and each line was run through python-chess.
- `[C8 L22]` Transcript: the lecture on moves with more than one spice, sent 10.12.2026. Its example (bishop d5, the threats of rook takes f8 and bishop takes e4, and a queen on g8) is described with spoken moves and no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10546 and 1095). Each FEN and each line was run through python-chess.
- `[C8 L31]` Transcript: the lecture on anti-positional forcing moves, sent 10.12.2026. Its examples (the exchange on d5 in the Queen's Gambit Declined, the Queen's Gambit Accepted pawn grab, the Tango line) are spoken only and have no positions, so they are not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10566 and 57). Each FEN and each line was run through python-chess.
- `[C8 L84]` Transcript: the lecture on the knight check on f5, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 comes from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzle 228). Example 2 repeats puzzle 14323, first used in L77.
- `[C8 L85]` Transcript: the lecture on the queen capture on g7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 comes from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzle 1180). Example 2 repeats puzzle 1741, first used in L76.
- `[C8 L109]` Transcript: the lecture on the checks on e5, f4 and g3 and the capture on f3, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9097, first used in L57. Example 2 repeats puzzle 14011, first used in L73.
- `[C8 L122]` Transcript: the lecture on the rook capture on h7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1741, first used in L76. Example 2 repeats puzzle 632, first used in L74.
- `[C8 L127]` Transcript: the lecture on the rook move to f8 and the check on h4, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 6695, first used in L76. Example 2 repeats puzzle 14155, first used in L82.
- `[C8 L132]` Transcript: the lecture on ordering the checks by the exploitable spice, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1741, first used in L76. Example 2 repeats puzzle 10555, first used in L52.
- `[C8 L215]` Transcript: the lecture on the queen capture on b2 and the queen check on d2, sent 10.12.2026. The board image sent with it could not be matched to the spoken line, so no example is taken from it: see CONTRARY. Example 1 repeats puzzle 1432, first used in L62. Example 2 repeats puzzle 1389, first used in L56.
- `[C8 L216]` Transcript: the lecture on the checks on e7, d8, e5 and e6 and the rook capture on g6, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 14011, first used in L73.
- `[C8 L217]` Transcript: the lecture on the checks on g7, f8 and h7 and the knight check on e7, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 10538, first used in L52.
- `[C8 L222]` Transcript: the lecture on the knight check on h4, the queen check on g4 and the rook capture on f1, sent 10.12.2026. The board image sent with it could not be matched to the spoken line, so no example is taken from it: see CONTRARY. Example 1 repeats puzzle 14155, first used in L82. Example 2 repeats puzzle 1389, first used in L56.
- `[C8 L225]` Transcript: the lecture on the captures on g6 and c4 and the bishop checks, sent 10.12.2026. No board image came with this lecture, so Example 1 repeats puzzle 1432, first used in L62, and Example 2 repeats puzzle 1389, first used in L56.
- `[C8 L240]` Transcript: the lecture on the queen capture on e4, the weakness it made on f2 and f1 and the rook check on d1, sent 10.12.2026. The user gave puzzle id 683. That position was checked and does not fit the lecture, so the two examples below are checked examples of the same method.
- `[C14 L11]` One video lesson on clear calculation, transcript and one board diagram supplied by the user. The diagram is turned, with the files running the wrong way, so the moves of the puzzle cannot be played on it. Both examples are schematics, and the counts and the replies were checked with a chess library.
- `[C14 L11]` Engine check (Stockfish 16, depth 22, every line played with python-chess): Examples 1 and 2 are removed: the black queen on e8 already attacks the rook on b5 along e8-d7-c6-b5, so 1...Qxb5 simply wins the rook and the double attack 1...Qd7 is not needed.

