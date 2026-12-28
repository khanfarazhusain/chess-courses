# U123 · Choosing the best check, and drill bank A: positions opened by a check

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U005](../part-01/U005-promotion.md) Pawn promotion, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U044](../part-04/U044-clearance.md) Clearance and square vacation, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U061](../part-05/U061-mate-smothered.md) Smothered mate, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U112](../part-06/U112-opening-traps.md) Opening traps, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U119](U119-calc-visualise.md) See the whole line in your head

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *spice* → [U124](U124-spices.md); *weakness of the last move* → [U125](U125-last-move.md); *common square* → [U126](U126-common-squares.md); *liberation* → [U127](U127-liberation.md); *lock* → [U128](U128-lock-king.md); *open file* → [U148](../part-08/U148-rook-files.md); *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *initiative* → [U160](../part-08/U160-initiative.md); *blockade* → [U168](../part-09/U168-passed-pawns.md).

**Merges 67 source lessons:** C5 L49 *Pick The Clearest Check*; C5 L180 *The Best Check*; C8 L35 *The Most Forcing Check Wins Fastest*; C8 L36 *A Check Can Make The Next Check*; C8 L39 *Reject The Checks That Help The Opponent*; C8 L43 *One Check Is Enough*; C8 L55 *The First Check Is Not Always The Best*; C8 L57 *The Second Check Can Be The One That Wins*; C8 L59 *One Check Can Be Enough*; C8 L77 *The Check That Joins A Piece To The Square*; C8 L82 *Check First, Take Later*; C8 L88 *Run The Attack With Check Only*; C8 L90 *The Check That Takes The King'S Support*; C8 L101 *The Check That Leaves A Weakness*; C8 L106 *The Check That Frees A8*; C8 L108 *The Check That Frees The Rook*; C8 L116 *The Check That Wins A Queen*; C8 L117 *The Check That Drives The King*; C8 L129 *A Check That Is Also A Threat To The Queen*; C8 L139 *Choose The Knight Check With The Shared Square*; C8 L167 *The Check That Makes The Weakness On F7*; C8 L170 *The Knight Check That Opens The H-File*; C8 L175 *Take The Key Pawn With Check First*; C8 L190 *The Queen Check Closer To The King*; C8 L195 *The Check That Clears Your Own Line*; C8 L199 *Take The Pawn, Then Check On H7*; C8 L228 *The Rook Check On G8*; C8 L233 *The Queen Check On G6*; C8 L237 *The Check That Keeps The Square*; C8 L244 *The Check That Opens A File*; C8 L247 *The Check That Makes The Weakness*; C8 L264 *The Rook Check That Keeps It Forcing*; C8 L267 *The Bishop Check That Drags The Defender*; C8 L279 *The Queen Check On H8*; C8 L284 *The Bishop Check On F7*; C8 L286 *The Knight Check On E6*; C8 L291 *The Queen Check On H1*; C8 L292 *The Knight Check On F1*; C8 L296 *The Queen Check On H6*; C8 L302 *The Rook Check On H8*; C8 L303 *The Queen Check On H7*; C8 L304 *The Queen Check On B8*; C8 L308 *The Rook Check On H6*; C8 L312 *The Rook Check On H1*; C8 L318 *The Knight Check On D6*; C8 L322 *The Queen Check On D7*; C8 L326 *The Queen Check On H5*; C8 L333 *The Queen Check On E7*; C8 L339 *The Pawn Check On G5*; C8 L346 *The Queen Check On A8*; C8 L349 *The Queen Check On A5*; C8 L362 *The Bishop Check On C4*; C8 L368 *The Pawn Check On G4*; C8 L370 *The Rook Check On H8*; C8 L373 *The Rook Check On E7*; C8 L376 *The Bishop Check On G5*; C8 L378 *The Rook Check On H4*; C8 L380 *The Queen Check On E6*; C8 L385 *The Rook Check On G8*; C8 L414 *The Knight Check On F6*; C8 L422 *The Bishop Check On B5*; C8 L428 *The Queen Check On G2*; C8 L437 *The Bishop Check On C3*; C8 L444 *The Rook Check On G3*; C8 L456 *The Bishop Check On G3*; C8 L457 *The Bishop Check On D5*; C8 L465 *The Rook Check On G8*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Not all checks are equal

1. There are checks and checks: all force, but only some win. One mates, another only chases the king. Some give him a choice (if his king is not forced to move the check is weaker than it looks; a check he can meet with a block is weak, so count his blocks and reject the ones he can block). The clearest check is the one with no defence: prefer the line where he has no resource and no counterplay; resistance costs time (a line that leaves him a rook to run with is bad in a fast game). The best check takes a square: it closes a road while it gives check, and a check on the edge is often best, the king having fewer squares there; the mate is the measure, so choose the check that leads to it. The obvious (flashiest) check is often wrong and the quiet or odd one wins. Do not take for granted that he recaptures: he has his own list and a retreat may be best. The second-best check can be the best move when his defence is thin: take the simple line that wins. Go through every check: the list is short and each costs seconds; write them down before you choose. Ask for each whether his king must move, write his best reply and best counterplay, take the check that gives him the fewest options, and recheck the order of your moves before you play. Use it when two checks both look good (take the one with fewer replies), a capture ends the defence (take it even if a check is available), his king has a flight square (cut it first), the line is long (look for the short clear one), his king is on the edge, his pieces can block a file, two checks look similar, and time is short. A queen for two rooks is not always a win. Limit: the clearest check is not always the strongest, and if the forcing line wins more material a little resistance does not matter; the flashiest check is not always best, and if he can block it a simpler check wins. `[C5 L49, C5 L180]`

## The checks of course 8: worked lectures

2. Lecture 35: a check is the highest-priority forcing move; with two checks compare the replies, the one with fewer replies being the better candidate. Reject a check that gives the opponent choices and helps his pieces: a knight move to g6 lets either pawn take and blocks your own rook on the g-file; the good check removes the choice: the knight on f7 is taken, which is almost all, and the reply leaves a square weak: after the knight is taken e5 is free for the queen. The most forcing move is also the fastest: a slow win costs clock time. Procedure: write every check, count the legal replies to each, drop checks giving several good answers, keep the check with one or two forced replies, play the reply and look for the square it leaves weak, finish with the check that mates. Tips: a check blocking your own rook is not a resource; count replies, not beauty; a forced reply leaves a square unguarded; the fastest win is the best win. Use it when two checks are available (compare), one gives a choice (look at the other), you see a forcing win (play it, not a prettier one), time is short. Limit: fewer replies do not always mean a better move: a forced check can lead to a lost endgame and a check with several replies can still win; the transcript uses the reply count as a filter. `[C8 L35]`
3. Lecture 36: check every check and check again after the reply: a new check can appear. The only check was a rook capture, looking simple; the reply took with a pawn, and that pawn left g6 unguarded, a square covered before the reply; with the square open the bishop move to g6 is mate, not only a check. The first check buys information: it forces the reply and the reply creates the weakness; if he refuses the capture the first move still wins material, so the line is safe either way. Procedure: play the check and look at every reply, name for each the square the moving piece stopped covering, check the checks again from the new position, calculate a new check at once, compare the mate with the material win, play the line that wins in both cases. Tips: the board changes after every reply; a pawn that recaptures leaves the squares it covered; a new check after the reply is often the real point; if both replies lose the first move is safe. Use it when your check is taken by a pawn (look at the squares that pawn left), your first check gains little (look for the second), he has two replies (check both lose), you see a capture with check (test it first). Limit: not every check makes a second one and a player who checks hoping for a follow-up can lose the initiative; the line works because the reply is forced. `[C8 L36]`
4. Lecture 39: not every check is a candidate: some give the opponent a better position. A knight check on f3 let him take it and freed his rook to defend h2; a knight check on e2 gave the king a flight square on f2 (a check that opens a square for the king is a gift). Rule out the checks that give the opponent an upside and keep looking; the check that remains gave up the queen, the reply was forced, and the follow-up used the common square, the rook mating. Procedure: list every check, name what the opponent gets from the reply, drop checks that free a defender or open a flight square, keep the check with no upside, play the forced reply and find the mating square, mate. Tips: a check freeing his rook is a gift; every square opened for his king costs a tempo; a sacrifice with a forced reply is safer than a quiet check; sort checks by what the reply gives. Use it with several checks (list what each reply gives), when a check opens a flight square (drop it), when his rook is passive (do not wake it up), when the only good check is a sacrifice (play it). Limit: the rule can be taken too far: a check giving a small concession can still be best and a player who rejects every untidy check can miss the win. `[C8 L39]`
5. Lecture 43: when there is one check, take it seriously: it can be the whole game; a single check is easy to dismiss because it looks forced and simple; play it and look at the reply, which decides whether the check is strong. In the transcript the one check was a capture with check, and the mate followed. Having one check does not mean having one idea: the follow-up is the idea; if it wins, play it at once. Procedure: count the checks (if one, keep it), play it and list the replies, if forced calculate the next move, look for the mate on the square the reply leaves, if it fails go on to the captures, play the win. Tips: one check is a candidate like any other; a check that is also a capture does two jobs; the reply decides the value; a simple win is still a win. Use it when you have one check (play it on the board in your head), it is a capture (test it first), the reply is forced (look for the mate), nothing else works (the check is the move). Limit: a single check can be a wasted tempo when the reply improves his position; it worked because the reply was forced; when the reply has a choice, calculate each. `[C8 L43]`
6. Lecture 55: the first check you see is a candidate, not the answer: Qf7+ was the obvious check and gained nothing; the second, Qf8+, forced a capture and left the king caged; then the rook check on h1 was mate. A check that costs a piece can be cheap to calculate because the replies are few (cheap to calculate means few lines, not cheap in material). Procedure: list the checks in the order they come, test the first and say what it gains, drop it if nothing, test the next and look at the king's squares, find the mate after the forced reply, play the check that wins. Tips: the obvious check is often the weakest; a sacrifice check can be the easiest to calculate; do not stop at the first check that looks fine. Use it with two checks (test both), when the obvious check gains nothing (drop it), a sacrifice check cages the king (play it), the mate is one move away (find the check). Limit: looking for a better check on every move costs time and the first check is often correct; the method is to test quickly and compare; in a fast game the first sound check is enough. `[C8 L55]`
7. Lecture 57: two checks, one natural and leading nowhere: the rook check on f5 let the king go to the light square away from the bishop with no follow-up; the other check drove the king toward the bishop's diagonal and won material: the difference was liberation, the second check freeing the bishop against the rook. Name what each check does before you calculate it. Procedure: for each check name the square the king must go to, check whether your pieces gain a line from it, keep the check that frees a piece, count the material after the reply, play it. Tips: the king's square decides the value of the check; a check freeing your bishop is a double move; "no follow-up" is a reason to drop a check; a material win is enough. Use it with two checks (compare the king's destination), when a check drives the king away from your bishop (look again), a check gains nothing (drop it). Limit: a material win is not always enough, the opponent's counterplay can be worth more than the piece; the example is a crushing capture; count the whole position. `[C8 L57]`
8. Lecture 59: sometimes only one check exists: the rook check on h1 forced the king to take; one piece looked at g2, so g2 was a shared square and the queen mate on g2 came next. The check was not the win but the fast way to reach the shared square (the check can be the taxi, not the blow). Any piece or pawn that looks at a square near the king is a danger: find the shared square before you look for checks. The quiet Qh3 looked strong and was not: White answered Qxf3 and the attack was gone (a quiet move that does not limit the replies gives the defender time). Procedure: find the square near the king that your pieces share, play the check that brings a piece to it, look at the reply, mate on the shared square, compare with the quiet move before you choose. Use it with only one check (calculate it first), a piece looking at a square near the king (find the mate there), the check a sacrifice (count the replies), a quiet move looking strong (test the defender's answer). Limit: a sacrifice check can be a waste when a quiet move also wins and unsound when the king has more than one reply; the line is forced; a quiet move that limits the replies may be better. `[C8 L59]`
9. Lecture 77: two checks; the capture on g6 was dropped (nothing followed); the check on a8 was kept: it pinned the king on h7 and joined the bishop to a shared square; the king had one reply, from the pin, making the line cheap; then an outrageous check worked and freed a rook, the freed rook making the last check possible. A check can join a piece to a square without moving that piece (a shared square by another name); watch for the piece that steps out of the way and frees the one behind it. Procedure: list the checks, drop those with no follow-up, keep the check that pins the king, find the piece that steps aside, use the freed rook or queen, mate on the joined square. Tips: a pin gives the king one reply (cheap to calculate); use it when the king has one square (mate there), a piece blocks your rook (move it), nothing follows a check (drop it). Limit: a pin can be broken by a check or capture and the joined piece may be taken; the line is forced; when the pin can be broken the joined square is not a mate. `[C8 L77]`
10. Lecture 82: the checks come first, before material: a quiet move that takes a piece gives the opponent a free move; in the transcript the quiet option allowed a check on e3 and a rook on c1 (White could have been mated). Rf8+ was right: it forced the rook to take and opened a diagonal for the queen; Qe5+ came next and Black resigned, the mate on g7 or f8 after any reply. A check that opens a diagonal is worth more than a piece taken quietly; mate beats material; do not be tempted by material when a forcing move exists. Procedure: list the checks before the captures, find the check that opens a line, play the forced reply, look at the king's squares, take material only if the checks fail. Use it when a capture looks good (check first), the opponent threatens mate (checks come first), a check opens a line (calculate it), no mate (take the material). Limit: a check can be the wrong move when it opens a line for the defender and a quiet move can win when the checks all fail; the transcript's line is a forced mate. `[C8 L82]`
11. Lecture 88: several checks, most with no spice, dropped; Ng4+ was different: it freed the bishop; the follow-ups all came with check, since quiet moves would have given the opponent a check on our king and stopped the attack; the lock on the king was kept at every move (a check that opens a square for the king is a step back); the mate came from one square the king could not use. When your own king is open, every move must be a check (only checks are safe); a check freeing a bishop is two moves in one; a quiet move in a sharp position is a lost tempo. Procedure: list the checks, drop those with no spice, find the one that frees a piece, play only forcing moves (a check, or a reply that must be answered), keep the king locked, mate, do not give a free move. Use it when your king is open (check only), a piece is blocked (free it with check), the king is caged (do not open it), the checks run out (count the position). Limit: a long chain of checks is only safe while every reply is forced; one free move for the defender can end the attack and lose the game. `[C8 L88]`
12. Lecture 90: the queen checks on g3, g2, g1 were dropped (queen taken or king safe); Rxh3 took a pawn that had been guarding the king's squares; the first check on h6 failed (the defender had one reply, on h4); the second check drove the king away from h4 so the defender could no longer use it; then Qh5 mated because the defence on h4 was gone: a check can take a piece, open a file and take the defence of a square at once. Procedure: drop checks that lose the queen, find the capture taking a defending pawn, name the square it guarded, play the check driving the defender away from it, mate there, compare with the other checks. Tips: a pawn in front of the king defends squares; a failed check can work after the king is pushed; the defender's best square is the target; two checks in a row can take one defence away. Use it when the queen checks all lose (try the capture), the defender blocks on one square (push the king away), a pawn guards the king (take it), a check fails (try the next). Limit: a capture taking a pawn can open the file for the defender's rooks too and the failed check may be the only idea; the line is forced. `[C8 L90]`
13. Lecture 101: two checks, Nxf7+ and Rg8+: the knight capture left a weakness but g8 could not be used, so it was dropped; Rg8+ forced the rook to take, the rook that had been guarding f7, and Nxf7 was then mate: the same square can be useless after one check and decisive after another; the weakness must be reachable. Procedure: find the square each check makes weak, ask whether you can reach it, play the check with the forced reply, reach the weak square with the next check. Tips: a weakness you cannot reach is not a weakness; a forced recapture leaves the square it guarded; the second check is the one that mates. Use it when a weakness appears (test whether you can reach it), a rook must take (look at the square it guarded), one check fails (try the other first), the mate is one square away (take it). Limit: a reachable weakness can still be guarded again and the forced reply may improve the defender; the line is forced. `[C8 L101]`
14. Lecture 106: four checks, three dropped (queen lost or only a rook left); Rxb6+ was the move: if the king moved, Qxb7 was mate; if the rook took the rook the capture opened the a-file and freed the queen's square on a8, making a new check, mate: one capture can give two mating squares depending on the reply. Procedure: list the checks, drop those losing the queen, keep the capture with check, play each reply, find the mating square for each, choose the line mating in one. Tips: a capture with check frees a file; two replies can need two mating squares; a queen with no line is not a dead queen. Use it when a capture with check is available, the rook must take (look at the file it leaves), the queen has one square (free it), the king can move (have a mate ready). Limit: a capture freeing a file can free the defender's pieces too and the mating square may be guarded; here the line mates on both replies. `[C8 L106]`
15. Lecture 108: one check, Qd8+; the bishop had to take, forced, so the line was cheap; the capture freed the rook, and the rook's file became a shared square on e8: two spices pointing at the same square, the strongest signal; Re8 mated. A queen offer can free a rook and open a file at once. Procedure: play the check and the forced capture, name the piece now free, the file or rank it uses, look at the shared square, mate with the freed piece. Tips: a forced capture frees the piece behind it; a rook reaching an open file mates; the queen offer is cheap to calculate. Use it when the bishop must take (look at the file it leaves), a rook is blocked (free it), a shared square appears (mate there), the king is caged (the mate is short). Limit: a queen offer that is refused wins nothing and the freed rook may face a block; here the line is a forced mate; when the defender can decline, calculate that. `[C8 L108]`
16. Lecture 116: the queen checks on g7 were dropped (Black had two ways to take, nothing followed); Bxf7+ was a check with spice, weakening h7, but the follow-up was not clear; then a new check appeared from the rook: Rc7+ (the rook on the king's rank with only a pawn blocking); the queen had to take, becoming an unprotected piece; Qh7+ then won the queen: the king moved and the rook took on c7. The material result decides the move, not the beauty of the check. Procedure: list the checks, drop those with two replies, find the check that appears after a quiet look, play it and read the reply, check whether the reply leaves a piece unprotected, win the piece, evaluate. Tips: two replies mean two lines; a pawn on the king's rank hides a check; an unprotected piece is the goal. Use it when a check has two replies (keep it last), the king's rank is almost open (look for the rook), the queen must take (check her defenders), you win a queen (count the rest). Limit: a check winning a queen can leave your own king weak and the queen may be defended by a piece you missed; here it wins material. `[C8 L116]`
17. Lecture 117: one check, Qf1+; the king had to take; then three checks were available, two dropped (the pieces were gone); Bb5+ was the move, forcing the king to g1, a weakness of the last move; Re1 was then mate, the bishop also cutting the king's squares; a block on d3 only delayed the mate. The first check gets the king to a bad square and the last mates there. Procedure: play the check the king must answer with a capture, list the checks that appear, keep the check that moves the king, mate on the square the king leaves, do not worry about a delay that changes nothing. Tips: a capture by the king puts it on one square; the last check comes from the file the king left; a block that delays is not a defence; drop checks with no pieces behind them. Use it when the king must take (note its square), two checks fail (try the bishop check), the rook can reach the first rank (mate), the opponent blocks (mate anyway). Limit: a check pulling the king forward can give it a better square and the mate may need a piece you traded; here the line mates on every reply. `[C8 L117]`
18. Lecture 129: many checks, one much stronger: it took a pawn and attacked the queen at once (the queen the only piece near the king); the king had no dark square, so had to leave the queen, which was taken: a check and a major threat in one, two reasons for one move; the king was almost caged already, so the queen could not be defended. Look for the check that also attacks the queen: the top of the list. Procedure: list the checks, find the one that also attacks the queen, count the king's squares, play it and watch the king leave the queen, take it, evaluate. Tips: a check plus a threat to the queen is two reasons; the king must leave a piece it cannot defend; a cage wins the queen; one strong check beats many weak ones. Use it with many checks (find the one hitting the queen), the king has no square (take the loose piece), the queen is near the king (check her), no mate (win the queen). Limit: a check attacking the queen can be answered by capturing the checker and the queen may be defended; here it wins the queen. `[C8 L129]`
19. Lecture 139: the queen checks were dropped (one lost the queen, the other ran out of pieces; the position was close to a mate against us); Bxc7+ was the move: if the king did not take, Rxc7 weakened the squares and Qd8 mated; if the king took on c7, two knight checks appeared and they did not look the same: Nb5+ was the move because the knight then looked at a7; the king was forced to b8 and Qa7 mated. Two checks can differ by one square: choose the one that shares the mating square. Procedure: play the sacrifice and list the replies, for each reply list the checks that appear, find the one that looks at the mating square, check the other reply too. Tips: the knight looking at the corner is the one; a sacrifice with two replies needs two mates; running out of pieces is a sign to drop a line. Use it when two checks look equal (find the shared square), the king must take (count the checks that appear), the corner is the target (use the knight), one line mates (keep looking). Limit: the checking piece that shares the square can also be taken and the corner may have a defender; here the line mates on both replies. `[C8 L139]`
20. Lecture 167: Ng6+ was anti-spice (the pawn took the knight and the g-file was blocked by White's own pawn); Nf7+ made a weakness of the last move but White had no spare queen to use it, so not exploitable; Rg8+ made the weakness on f7 and this one was exploitable: the knight mate on f7 was ready; he had to take the rook and the knight mate came. Order the checks by how well their spice can be used, not how pretty they look; the faster you find the winning check the more games you win. Procedure: list the checks, name the spice each makes, name the piece that can use it, drop the checks with no piece to use the spice, play the check with the most useful spice, mate with the piece that uses it. Tips: a check can block your own line; a weakness is worth nothing without a piece to use it; a rook offer can bring the mate. Use it when many checks look alike (test the spice), your own pawn blocks the file (drop it), the mate is ready (give the check that makes it), the enemy must take (the mate is next). Limit: he may not take the offered piece and the mate square may be guarded; here the line wins in every reply; count the guards on the mate square. `[C8 L167]`
21. Lecture 170: Qf1+ made a weakness too small to use; Qxh2+ made liberation spice on the h-file but White had no rook to bring to h8, so not exploitable here; Ng3+ made liberation on the h-file too and the pawn had only one move to make; after the pawn moved a new check was ready, Qh5+: the king could not go to g1 and the queen took on h5 with mate. The same spice gives different results and only one check can use it: the knight check was the one, because the queen was already near the file. Procedure: list the checks and name the spice of each, ask which piece can use it, drop spice no piece can use, play the check whose spice your queen can use, look for the new check the pawn move allows, mate on the opened file. Tips: a queen near the file uses the opening at once; a knight check can force a pawn move; look for the new check after the pawn moves. Use it when a capture opens a file (check your pieces can use it), no rook for h8 (use the queen near the file), the knight check forces a pawn (play it), the king cannot go to g1 (mate on the file). Limit: the pawn need not move when the knight can be taken and the queen may not reach the file in time; here the pawn has one move. `[C8 L170]`
22. Lecture 175: several checks (Bb7+, Qc6+, Qb7+); Qxa7+ was also a check and took a pawn: a capture of a pawn near the king is liberation spice; it was put first, because a winning first move makes the other checks unnecessary (lazy evaluation: find the win and stop); none of the others kept the king out of b7 but one did (the move that locked the king out of b7); the enemy had to take the rook, and queen and rook finished with a mate. The check with the most spice came first. Procedure: put the capture of a pawn near the king first, look for the square the king needs, find the check taking it away, take the piece the enemy offers, mate with the pieces left. Tips: a pawn near the king is a key piece; a capture with check is high priority; stop when you have the win; the piece blocking the king is worth more than a pawn. Use it when a pawn can be taken with check (look first), many checks (take the one with most spice), the king needs a square (take it away), the win is clear (stop calculating). Limit: a pawn capture can waste a tempo when the king escapes and the ordering is a guess until you check it; here the line mates; confirm the lock. `[C8 L175]`
23. Lecture 190: four checks (Be6+, Bh7+, Qxg7+, Rh8+); Be6+ and Qxg7+ had no follow-up (the capture lost the queen for a pawn); Qg6 made a mate threat but opened counterplay (checks of his own; counterplay must not be given away); so Rh8+ was played: if the king takes, Qh5+ follows; the queen on h5, not h4, controls f7, the escape square, a lock worth more than anything the h4 check gives; Be6+ came next and the queen mate on f7 ended the game. Procedure: list every check, even weak ones, drop those with no follow-up or giving counterplay, play the forcing check that starts the net, put the queen on the square controlling the escape square, mate on the square the lock covers. Tips: two similar checks are not equal; the square closer to the king locks more; counterplay can spoil a good attack; a rook given on h8 is worth it when the mate follows. Use it when your queen can go to h5 or h4 (take h5), your attack gives checks away (find a forcing move), the king has one escape square (cover it), the mate is two checks away (play it). Limit: Qh5+ is only good when the king must stay near it; the line mates in four here; in another position the same check may release him. `[C8 L190]`
24. Lecture 195: White was under pressure (enemy checks, the white queen attacked), so the answer had to be a check. Checks: Qd4+, Qe5+, Bf6+, Qxh7+, Rf8+; the queen checks were dropped (the enemy bishop takes the queen and keeps e5 covered, the follow-up only a dream); Rf8+ made a weakness with nothing to take; Qxh7+ looked good but the white bishop on g5 blocked the h-file, the clue; so Bf6+ did two jobs: it locked the king in place and cleared the h-file for the rook; then Qxh7+, Kxh7, the rook came to h1, the enemy blocked on h4, and the rook took for mate. Play the line you want on the board and find the piece that stops it: that piece is your clue; move it with check so the enemy cannot use the tempo. Procedure: when under pressure list only the checks; finish on the line now open. Tips: a move that locks the king and opens a line is worth a lot; your own piece can block your best line; a check must be answered so it wins a tempo; the capture of your queen makes a check the best move. Use it when your queen is attacked (look for a check first), your line is blocked (move the blocker with check), the king must take (follow up on the file), the enemy must block (take the blocker). Limit: the bishop check works because he has only one reply and every later move is forced; the mate needs his king to take on h7, and in another position it may not. `[C8 L195]`

## Checks of course 8, continued

25. Lecture 199: only one check, the queen capture on h7, made no spice (the h-file was no use, the white army small, the check went nowhere); so the captures were listed. The bishop capture on g6 opened the h-file and made the queen check on h8 a real threat; the pawn capture on g6 also gave Qe6+, but the bishop capture did more because it attacked too: one move took a pawn and opened h8 for the queen. If Black gave the king air with the bishop to g7, the checks still worked: queen takes h7, king f8, bishop takes g7 with check, knight takes, and mate followed on h8; the check on h7 only worked after the pawn on g6 was gone. Procedure: test the only check for a follow-up, if it fails name the defender of the square you need, find the capture that removes it, prefer the capture that also attacks, follow the checks it opens, mate on the square that was blocked. Tips: a blocked file needs one capture, not a better check; the capture that attacks beats the one that does not; keep the checks coming after the enemy adds a defender; a mate threat can also be quiet. Use it when your check goes nowhere (find the pawn in the way), two captures work (take the one that attacks), the enemy gives the king air (keep checking), the last mate is on h8 (play it). Limit: the mate needs black to add the bishop on g7; if black plays a quiet move, white takes on h7 at once for mate, so the threat is the point. `[C8 L199]`
26. Lecture 228: two checks, the knight check on f7 and the rook check on g8. The knight check made a weakness on the back rank but no piece could use it, so it had no follow-up and was dropped; the rook check on g8 made f7 weak (the weakness of the last move, usable at once); the king was caged, g7 covered, so the rook took everything the king needed; the enemy rook had to take on g8 and the knight check on f7 was mate: the second check was the killer. Procedure: look for the follow-up of each check, play the check that makes a square near the king weak, follow the forced reply, mate with the piece that was waiting. Tips: a weakness with no piece to use it is not spice; the weakness of the last move is often the mate square; a covered escape square is a cage; small checks can win. Use it with two checks (find the follow-up of each), your rook can go to g8 (check what it makes weak), the king has no escape (mate on the empty square), the enemy must take (mate next). Limit: no board image came with this lecture, so the position could not be checked and no example is taken from it; the method above is what the lecture teaches. `[C8 L228]`
27. Lecture 233: several checks, the queen checks on g4, g5, g6 and the rook check on f8. Qg4+ lost the queen for almost nothing and was dropped; Rf8+ looked promising until counted: the enemy rook could go to g7 and defend, leaving the position unclear; Qg6+ looked crazy but made f8 weak: if the queen was taken the rook went to f8, mate; if the king went to h8, the queen on g6 was unprotected and white simply took it (so test that reply); Qg5+ also won: the king went to f7 and the killer square f8 was there. Procedure: drop the checks that lose the queen for nothing, test the enemy's best defence, not the polite one, find the check that makes a square weak, use the unprotected piece, take the killer square. Tips: a crazy check can be best; the enemy is not obliged to play the king move you want; an unprotected queen is the simplest weakness; the weakness of the last move lasts one move. Use it when your queen check looks absurd (test it anyway), the queen is taken (mate on the weakened square), the king moves instead (take the queen), the defence has an extra move (count it first). `[C8 L233]`
28. Lecture 237: all the checks: the queen check on h7, and the knight checks on f6 from two squares. Qh7+ was dropped (no follow-up; look for a mate instead); the knight check on f6 was kept (it took a piece, and the material was counted before the mate); when the king stayed on h8, Qg8+ was mate because g8 was a killer common square; when the king went to g7, two queen checks were on the board: the check on g4 gave Black f6 as an answer and the check on g5 did not, so g5 was chosen: it kept f6 protected and left Black very few moves; mate followed. Procedure: list all the checks and count the material of each, reject a check with no follow-up, compare two checks and look at the answers each allows, choose the check that keeps your own piece protected, mate on the square the king must go to. Tips: a check giving the enemy a free square is weaker than one that does not; count the enemy replies, not only your moves; protect the piece that does the mating work; the same mate often comes from two squares. Use it with two similar checks (compare the enemy answers), the enemy gains a capture (drop that check), the king on the back rank (mate next to it). Limit: the bank position for puzzle id 672 was checked with python-chess; White has no knight in it, so the knight check on f6 of the transcript is not legal. `[C8 L237]`
29. Lecture 244: two checks, the rook check on c1 and the knight check on f3. Rc1+ was dropped (it made a weakness of the last move, but not an exploitable one); Nf3+ was kept: the pawn had to take, and that move opened the g-file for the rook; the rook check on g6 then pushed the king into a cage on the back rank, and the knight mate on f2 followed because the knight took g1 away from the king; the transcript calls it a liberation from a pawn move, and it shows a pawn move can also take a square away. Procedure: check all the checks and look for the pawn move each makes, drop the check with no exploitable weakness, play the check that opens a line for your own piece, use the opened line with a check, mate with the piece covering the last square. Tips: a pawn that moves opens a file and closes a square at once; the weakness of the last move must be exploitable, or it is nothing; a knight on f2 covers the square next to the king; two checks can share one idea and only one works. Use it when a check forces a pawn move (look at the file it opens), the king is pushed back (mate on the back rank), the weakness is not exploitable (choose the other check). Limit: the bank position for puzzle id 704 was checked with python-chess; Black has no knight in it, so the knight check on f3 of the transcript is not legal. `[C8 L244]`
30. Lecture 247: many checks, mostly queen checks. The queen capture on f6 was dropped (it opened the e-file for Black and let a black piece in as a shield); Qe6+ was dropped (it locked White's own bishop and cut the line of White's own rook); Qd6+ was dropped (the rook took the queen and the king walked away to d6); Re8+ was kept: it forced the king to take and that made the weakness; the knight check on f6 came next, then the rook took the queen on e5, and the queen mate on d7 finished. Procedure: list the checks and look at the piece giving each, drop those that help the enemy's pieces, keep the check that pulls the king to a bad square, follow the weakness with a second check, mate on the square the king cannot guard. Tips: a queen check can block your own pieces; the king that must take a piece leaves its square; run the line with checks or the enemy gets a free move; the strongest check is often not the queen check. Use it with many checks (test the cheapest piece first), a queen check closes your own line (drop it), the king takes (the square behind it is weak). Limit: the bank's record for puzzle id 712 holds a different board; the FEN of that id sits one record back, in the record of puzzle 708, and the line mates there. `[C8 L247]`
31. Lecture 264: Rg8+ forced the queen to take, and the queen check on g8 followed at once; Rd8 was then mate, because the pawn on f6 supported the rook. A clever rook d8 earlier was only a James Bond escape: if the opponent flung in Bg4, the win was not clear; the checks were the real high-priority forcing moves and the clever move gave resources; following the checks to the end was clearer than any clever try; the mate arrived because no escape was offered. Procedure: list the checks first, follow the most forcing check to its end, drop the clever move that gives an escape, check the last move is really mate, confirm no counterplay remains. Tips: a check forcing a capture is the highest priority; a clever move offering an escape is a trap for you; follow the checks before you try to be clever; a pawn supporting the mating rook is part of the mate. Use it when the opponent has a resource (prefer the forcing check), a mate looks available on two squares (choose the forced one), you are tempted by a clever capture (test the escape), the king is on the back rank (count the checks on the eighth rank). Limit: a forcing check fails when it gives a counter-check or a saving capture; if the check can be met without changing the result, the clever move may be better. `[C8 L264]`
32. Lecture 267: the king was a crucial defender of the queen, and the king is usually a bad defender. Bf7+ dragged the king away from the queen, creating a weakness of the last move; Qxh6 followed and the bishop took on e8; the pawn on d7 then queened and Black could not stop it; the capture on h6 was the move the drag made available. Self-priming the evaluation (key defender) saved time. Procedure: find the key defender of the opponent's piece, look for the check that drags it away, play it and name the weakness, take the piece the defender left, promote the pawn it can no longer stop. Tips: the king is a bad defender, drag it away; a check removing a defender is a major threat; a pawn that queens is worth more than a piece; evaluate the key defender before you calculate. Use it when the king defends the queen (look for the check that moves it), a pawn is one step from queening (count the defender's squares), many checks (prioritise the one that drags the defender), time is short (prime on the key defender). Limit: the drag fails when the defender can stay and still cover the pawn; if the check does not force the defender to move, the weakness is not there. `[C8 L267]`
33. Lecture 279: a pawn on the sixth rank (h6) can be a mating resource. Re8+ is the plain check; it wins but slowly. Qh8+ is the outrageous check that mates faster: after Kf7, Qg7# mates, the pawn on h6 covering g7 so Qg7 is supported; the king's escape squares are removed by pawn and queen. Procedure: note the pawn on h6 (a resource, not a weakness), list all checks including the outrageous Qh8+, play Qh8+ and follow Kf7, find the mating square g7, play Qg7#, prefer the check that mates in two over the check that wins slowly. Tips: Re8+ wins but is slower; test even the outrageous-looking checks; the king has no escape after Qg7. Use it with a pawn on the sixth rank near the enemy king, one flight square, queen and pawn cooperating, a slower win existing (look for the faster). Limit: an outrageous check is only good if it mates; if the opponent can block or capture, the check wastes time and the slower win was better. `[C8 L279]`
34. Lecture 284: Bf7+ can win the queen: if Kxf7, e6+ wins the queen; if the king moves to f8 or d8, Bxg6 wins a piece; the bishop on f7 is protected so the check costs nothing. Count the king's replies (Kxf7, Kf8, Kd8) before you commit, verify every reply loses, and judge the final position, not just the material gained. Tips: Bf7+ works because the bishop is protected; e6+ is the key follow-up after Kxf7; Kf8 and Kd8 both lose to Bxg6. Use it when the king is on e8 and f7 is reachable, your bishop on the b3/f7 line is protected, a pawn on e5 supports e6+, the opponent's queen is loose after the check. Limit: Bf7+ only wins if every king reply loses; if the king can move to a square where the bishop does not win a piece, the check only spends a tempo. `[C8 L284]`
35. Lecture 286: check all checks: Re8+ has spice because it wins the queen if taken (Re8? Rxe8 loses the queen). If the king runs to g7, the knight forks king and queen: Ne6+ interrupts the pawn and lifts the blockade on the seventh rank; after the pawn moves, Re7+ wins the queen. A check that interrupts a pawn can be stronger than a check that only attacks. Evaluate: queen against rook and knight; when ahead take the pawn simply rather than complicate, and prefer the simple win over a forced but delayed one. Procedure: list checks and note Re8+, follow Kg7 and look for the fork, play Ne6+ so the pawn must move, play Re7+. Use it when a check wins material if taken, a knight can fork king and queen after the king runs, a pawn blocks a rank (a check can make it move), you are ahead and want a simple win. Limit: a check that interrupts a pawn only works if the pawn really must move; if the king can stay or the pawn can block, the check only spends time. `[C8 L286]`
36. Lecture 291: Qh1+ forces Ng1; Qxg1+ takes the knight and drags the king to g1 (Kxg1); the killer common square h1 is the mating square and Rh1# mates because the king is on g1. A check that drags the king to a square is very strong; Qh1+ is crushing, no escape for the king. Procedure: list the checks, play Qh1+ Ng1 Qxg1+ Kxg1, play Rh1#, judge the final position, prefer the check that drags the king to the mating square, check the killer square is covered. Tips: Qh1+ works because it forces Ng1; h1 is the killer square; Rh1# is mate, not just a check. Use it when a check can force a piece to a square, a rook is ready for the mating square, the killer square is visible. Limit: dragging only works if the mating square is reachable; if the king can escape or block, the check only spends time. `[C8 L291]`
37. Lecture 292: Nf1+ is a double check that forces the king to move; double checks make calculation easier (king must move). After Kh1 Qh2+ Nxh2 (forced), Ng3# is a smothered mate; the killer common square h2 guides the calculation, and the knight sacrifice on h2 is the key. Procedure: list checks, note Nf1+ (double check), play Nf1+ Kh1 Qh2+ Nxh2 Ng3#, judge the final position, prefer a double check over single checks. Use it when a double check exists and the king has no air. Limit: a smothered mate only works if the king has no air; if one square is free the mate fails and the sacrifice loses; the second example shows a smothered attempt that failed. `[C8 L292]`
38. Lecture 296: Qxh6+ sacrifices the queen but opens the h-file; Bxh6+ is forced; Rxh6+ drives the king to g7; Rh7+ Kxf6 Rxf8# mates. A queen sacrifice can open a file for a rook; the king is in a cage, the checks are forced; judge the final position: mate, not material. Limit: a queen sacrifice only works if the freed file really mates; if the king can escape or block, the queen is lost for nothing; the second example shows a queen sacrifice that failed. `[C8 L296]`
39. Lecture 302: Rh8+ is more effective than Rd8+ (faster mate): after Bxh8 Rd8+ Qxd8 Qh7+ Kf8 Qf7# mates; if Kg7, Qxh8# is even faster. A check that distracts a defender can create a weakness of the last move; switching move order can make a win faster. Limit: a distraction only works if the defender really must move; if the opponent can ignore it, the check only spends time. `[C8 L302]`
40. Lecture 303: Qh7+ forces Kf8 (Kxh7 loses to Rxg7+ Rxg7 Rxg7); Qxh8+ Bxh8 Rg8# mates. A check that takes away an escape square is very strong; the killer common square g8 is visible (doubled rooks); Rxg7+ fails because the king escapes to f8. Limit: it only works if the mating square is really covered; if the king can find another square, the check only spends time. `[C8 L303]`
41. Lecture 304: Qxb8+ Nxb8 Nb6# mates in two; the other checks (Nb6+, Nd6+) win material but take longer. Some checks are much more efficient than others, and a check that mates immediately is best. Limit: a fast mate only works if the opponent cannot block or escape; if the king has air, the mate fails and a slower win may be better. `[C8 L304]`
42. Lecture 308: Rh6+ Kxh6 Qh8+ Kg6 Qh5# mates; if gxh6, Qg8 wins. A check that forces the king to take is very strong; the killer common square h5 is provided by the pawn; the opponent resigned. Limit: it only works if the mating square is really covered; if the opponent can block or move the king, the check only spends time. `[C8 L308]`
43. Lecture 312: Rh1+ forces Kxh1; Qxh3+ forces Nh2; Ng3+ wins the queen. A check that creates a weakness of the last move is very strong. Limit: winning the queen only works if the queen is really lost; if the opponent can save it or give a check first, the check only spends time. `[C8 L312]`
44. Lecture 318: Nd6+ is a double check (king must move): Nd6+ Kd8 Qe8+ Nxe8 Nf7+ mates; a double check takes priority, and Nf7+ is the final blow. Limit: a double check only works if the killer square really mates; if the king can escape or cover the square, the check only spends time. `[C8 L318]`
45. Lecture 322: Qd7+ Bxd7 Nxf7# mates; Qd7+ makes a weakness of the last move (b7 pawn) and Nxf7# is the final blow. Alternate: Nc6+ Ke8 Na5+ Kd8 Nb7# also mates. A check that wins material in all variations is very strong; the king is in a cage. Limit: a mate only works if the king has no escape; if the opponent can find air, the mate fails; the second example shows a mate that looked winning but failed. `[C8 L322]`
46. Lecture 326: Qh5+ gxh5 Rh4# mates (black to play); Qh5+ is a weakness of the last move (g4 pawn), Rh4# the final blow, and White has no good move. Limit: a check that creates a weakness only works if it is exploitable; if the opponent can cover the square or give a check first, the check only spends time. `[C8 L326]`
47. Lecture 333: Qe7+ Bxe7 Nf7+ mates; Qe7+ closes the king (no escape squares) and Nf7+ is the smothered mate. A check that closes the king is very strong. Limit: it only works if the king has no escape; if the opponent can find air, the mate fails. `[C8 L333]`
48. Lecture 339: g5+ hxg5 Ng4+ mates; g5+ is a square clearance (liberates g4 for the knight) and Ng4+ is the final blow. A check that clears a square is very strong. Limit: it only works if the freed square really delivers mate; if the king can escape or block, the check only spends time. `[C8 L339]`
49. Lecture 346: Qa8+ Rd8 d7+ Ke7 Qa3+ b4 Qxb4+ Qd6 Qxd6+ wins the queen. Qa8+ is a bouncy road of attack (A3-F8 diagonal); a check can use a bouncy road; Queen a8 is counterintuitive. Limit: it only works if the road really reaches the king; if the opponent can block or move the king, the check only spends time. `[C8 L346]`
50. Lecture 349: Qa5+ Qc3 Qxe5 Nf3+ wins the queen (white to move, no good move); Qa5+ is a weakness of the last move and Nf3+ the final blow. A check that exploits a weakness is very strong. Limit: it only works if the weakness is real; if the opponent can defend or move the king, the check only spends time. `[C8 L349]`
51. Lecture 362: Bc4+ Kf8 Rxe8+ Kxe8 Bb5+ wins material; Bc4+ creates a weakness and Bb5+ is the follow-up. `[C8 L362]`
52. Lecture 368: g4+ fxg4+ Nxg4+ g5 Qe8+ Qg6 Nf6# mates; g4+ is a pawn check that creates a weakness and Nf6# is the final blow. A pawn check can be stronger than a queen check. Limit: it only works if the weakness is exploitable; if the opponent can cover the square or give a check first, the check only spends time. `[C8 L368]`
53. Lecture 370: Rh8+ Kxh8 Rh1+ Kg8 Rh8+ Kxh8 Qh1+ Kg8 Qh7++ mates; Rh8+ liberates the h-file and Qh7++ is the final blow. A check that liberates a file is very strong. Limit: it only works if the file really reaches the king; if the opponent can block or move the king, the check only spends time. `[C8 L370]`
54. Lecture 373: Re7 Qxe7 Qd5+ Qf7 Qxf7# mates; Re7 is a check that creates a weakness and Qxf7# the final blow. `[C8 L373]`
55. Lecture 376: Bg5+ Kxg5 Nxf7+ wins the queen; Bg5+ creates a weakness and Nxf7+ is the follow-up. `[C8 L376]`
56. Lecture 378: Rh4+ Nxh4 Qh5+ wins (2...Qh6 Qxf7+ mates); Rh4+ liberates a diagonal and Qh5+ is the follow-up. A check that liberates a diagonal is very strong. Limit: it only works if the diagonal really reaches the king; if the opponent can block or move the king, the check only spends time. `[C8 L378]`
57. Lecture 380: Qe6+ Kf8 Nh6 gxh6 Bxh6++ mates; Qe6+ creates a weakness (f6) and Bxh6++ is the final blow (liberation). `[C8 L380]`
58. Lecture 385: Rg8+ Rxg8 Bxf6+ Rg7 Bxg7++ mates; Rg8+ creates a weakness (f6) and Bxg7++ is the final blow. `[C8 L385]`
59. Lecture 414: Nf6+ gxf6 Rxe5 f5 Qg5+ Kh8 Qf6+ Kg8 Rxf5 wins; Nf6+ creates a weakness and Rxf5 is the final blow. `[C8 L414]`
60. Lecture 422: Bb5+ Qxb5 Rc7 wins (or mates); Bb5+ creates a weakness and Rc7 is the final blow. `[C8 L422]`
61. Lecture 428: Qg2+ Rxg2 fxg2++ mates (black to play); Qg2+ creates a weakness and fxg2++ is the final blow. `[C8 L428]`
62. Lecture 437: Bc3+ Qxc3 a5+ wins the queen (black to play); Bc3+ creates a weakness and a5+ is the follow-up. `[C8 L437]`
63. Lecture 444: Rg3+ Kxg3 Qe3+ Kh2 Qxf2+ Bg2 Qxg2++ mates (black to play); Rg3+ creates a weakness and Qxg2++ is the final blow. `[C8 L444]`
64. Lecture 456: Bxg3+ Kxg3 Qg5+ Kh2 Qf4+ Kg1 Qxc1+ mates shortly (black to play); Bxg3+ creates a weakness and Qxc1+ is the final blow. `[C8 L456]`
65. Lecture 457: Bd5+ cxd5 Qxd5+ Ke8 Qe6+ Qe7 Qxe7 mates (white to play); Bd5+ creates a weakness and Qxe7 is the final blow. `[C8 L457]`
66. Lecture 465: Rg8+ Kh7 2.Qg6+ fxg6 3.fxg6+ Kxg8 4.f7++ mates (white to play); f7++ is the final blow. `[C8 L465]`

## Examples

### Example 1 · The queen goes first `[C5 L49]`

```text
  Position:  White Be7, Qe5, Ra4, Rd1, Kg1, pawns b3 h3 a2 f2 g2. Black Re8,
             Kg8, Ra7, Bc6, Qb5, pawns b7 f7 g7 h7 a6. White to move.
             FEN 4r1k1/rp2Bppp/p1b5/1q2Q3/R7/1P5P/P4PP1/3R2K1
  Line:      1.Qxg7+ Kxg7 2.Rg4+ Kh6 3.Rd6+ f6 4.Rxf6+ Kh5 5.Rh4+ Kg5
             6.f4+ Kxh4 7.Kh2 and mates.
  Idea:      Every move is a check, and the two rooks take turns to drive the
             king to the middle of the board.
  Source:    "Test your OTB visualisation!", level 9 file, puzzle 228.
```

### Example 2 · The queen check on h5 `[C5 L49]`

```text
  Position:  White Bd6, Bb3, Qe2, Re1, Rf1, Kg1, pawns e5 f5 d4 c3 a2 g2 h2.
             Black Qc8, Rd8, Re8, Ng8, Bd7, Kf7, Nf6, pawns g7 c6 e6 h6 b5
             a4. White to move.
             FEN 2qrr1n1/3b1kp1/2pBpn1p/1p2PP2/p2P4/1BP5/P3Q1PP/4RRK1
  Line:      1.Qh5+ Nxh5 2.fxe6+ Kg6 3.Bc2+ Kg5 4.Rf5+ Kg6 5.Rf6+ Kg5
             6.Rg6+ Kh4 7.Re4+ Nf4 8.Rxf4+ Kh5 9.g3 Nf6 10.Rh4 mate.
  Idea:      The check on h5 pulls the knight away from f6, and the pawn then
             takes on e6 with a second check.
  Source:    "Alekhine v Prat", level 9 file, puzzle 396.
```

### Example 3 · The rook goes to c7 `[C5 L180]`

```text
  Position:  White Kg8, Qh7, Re7, Rc1, Ba2, Bb2, Nb7, Na4, pawn b3. Black Kd5,
             Qh1, Ra5, Rh5, Bd1, Bg1, Nd4, pawns a7 a6 e3 h2. White to move.
             FEN 6K1/pN2R1PQ/p7/r2k3r/N2n4/1P2p3/BB5p/2Rb2bq
  Line:      1.Rcc7 with the threat of 2.Nc3 mate, so 1...Nc2 is forced and
             White then plays 2.b4 and the attack continues.
  Idea:      The check is not the point here: the rook takes the c7 square and
             makes a mate threat that his knight must answer.
  Source:    "Black Knight Wheel (G. Heathcote, 1905)", level 9 file, puzzle
             472.
```

### Example 4 · The rook takes on f6 `[C5 L180]`

```text
  Position:  White Kg1, Qd3, Rf4, Ne6, pawns d5 g4 h3 f2. Black Kf7, Qd7, Re8,
             Bb6, Nb8, pawns a6 d6 f6 g6. White to move.
             FEN 1n2r3/2pq1k2/pb1pNpp1/3P4/5RP1/3Q3P/5P2/6K1
  Line:      1.Rxf6+ Kxf6 2.Qc3+ Ke7 3.Qg7 mate. If 1...Kg8 then 2.Rxg6+.
  Idea:      The rook check is the one that works, because it takes the f6 pawn
             and pulls the king onto the square where the queen mates.
  Source:    "Alekhine v Partners", level 7 file, puzzle 309.
```

### Example 5 · One reply, one mate `[C8 L35]`

```text
  Position:  White: Kg1, Qh7, Re1, Rc6, Nd6, Ng6, pawns a2, b2, f2, g2, h2.
             Black: Kf6, Qd3, Ra8, Rg8, Be6, pawns a4, f5, g5. White to move.
  Line:      1.Rxe6+ Kxe6 2.Qf7#. The rook takes the bishop on e6 with check,
             the king must take, and the queen mates.
  Idea:      The check has one reply, and the mate follows at once. A check
             with a forced reply is better than a check with three, because
             the opponent cannot choose the line that suits them.
  Source:    Resource file, puzzle 10543, De La Bourdonnais-MacDonnell 1834.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 6 · The queen is the check `[C8 L35]`

```text
  Position:  White: Ke2, Qf7, Ra1, Bc1, Nd5, Ne5, pawns a2, b2, c2, d4, f2,
             h2. Black: Kd8, Qh1, Ra8, Rh8, Bf6, Bc8, Nb8, Ne8, pawns a7,
             b7, c7, d7, e4, g7, h7. White to move.
  Line:      1.Qe7+ Bxe7 2.Nf7#. The queen is given on e7 and taken by the
             bishop, and the knight mates on f7.
  Idea:      The queen sacrifice is a check, so the reply is forced, and the
             mate lands on the square that the bishop has left. The most
             forcing check is often the one that costs the most material.
  Source:    Resource file, puzzle 10557, Probst-Lowig 1922. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 7 · The f-pawn opens g6 `[C8 L36]`

```text
  Position:  White: Kg1, Qe4, Ra1, Rf1, Bd3, Bg5, Nf3, pawns a2, c4, d4, f2,
             g2, h2. Black: Ke8, Qb6, Ra8, Rh8, Bc8, Bf8, Nd7, pawns a7, b7,
             c6, e6, f7, g7, h6. White to move.
  Line:      1.Qxe6+ fxe6 2.Bg6#. The queen takes on e6 and the f-pawn takes
             it, and the bishop mates on g6.
  Idea:      The first check forces the pawn to move, and that pawn was the
             only guard of g6. The second check is the point, and it is mate.
             Look at the checks again after the reply.
  Source:    Resource file, puzzle 10579, Springe-Gebhard 1927. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 8 · The h-pawn opens g6 `[C8 L36]`

```text
  Position:  White: Kg1, Qf5, Ra1, Re1, Bc2, Bc5, Nb1, pawns c3, e6, f2, g2,
             h2. Black: Ke8, Qd8, Ra8, Rh8, Bf6, Bb7, Nb6, pawns a4, c4, a7,
             g7, h7. White to move.
  Line:      1.Qg6+ hxg6 2.Bxg6#. The queen goes to g6 and the h-pawn takes
             it, and the bishop mates on g6.
  Idea:      Two checks, and the pawn move in between opens the diagonal for
             the bishop. The queen is given so that the second check exists.
  Source:    Resource file, puzzle 10545, Tarrasch-Kurschner 1893. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 9 · The rook on g7 `[C8 L39]`

```text
  Position:  White: Kb2, Qa8, Rg2, Nf4, Nh5, pawns d4, e3. Black: Kh7, Qf1,
             Rc7, Rf7, pawns b3, c6, e4, g7, h6. White to move.
  Line:      1.Rxg7+ Rxg7 2.Nf6#. The rook takes on g7 and is taken, and the
             knight mates on f6.
  Idea:      The sacrifice is a check with one reply, and the mate uses the
             square the rook has cleared. A check the opponent must take is
             safe; a check that offers them a choice is not.
  Source:    Resource file, puzzle 10553, Petrosian-Tomic 1970. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 10 · The knight on b7 `[C8 L39]`

```text
  Position:  White: Kg1, Qe6, Rd1, Rf1, Bc2, Bg3, Nd6, pawns b5, f3, g2, h2.
             Black: Kd8, Qa2, Ra8, Rf8, Bc8, Nc3, Nd7, pawns a7, b7, g7, h7.
             White to move.
  Line:      1.Nxb7+ Bxb7 2.Qxd7#. The knight takes on b7 and the bishop takes
             it, and the queen mates on d7.
  Idea:      The bishop on c8 was the guard of d7, and taking the knight pulled
             it away. The sacrifice forces the reply and the guard leaves its
             post.
  Source:    Resource file, puzzle 10562, Golubenko-Oja 2001. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 11 · The queen on h8 `[C8 L43]`

```text
  Position:  White: Kg2, Qd4, Re3, pawns a2, f2, g3, h6. Black: Kg8, Qc6, Rd7,
             pawns a6, b5, d5, g6, h7. White to move.
  Line:      1.Qh8+ Kf7 2.Qg7#. The queen checks on h8, the king must go to f7,
             and the queen mates on g7.
  Idea:      The only check is a queen sacrifice, and the pawn on h6 protects
             the mating square. One check, one forced reply, one mate. A single
             check deserves the same care as three.
  Source:    Resource file, puzzle 1384, Smagin-Kupreichik 1985. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 12 · The rook on g5 `[C8 L43]`

```text
  Position:  White: Kg1, Qh4, Rf1, Rf5, pawns a3, b4, d3, d5, f6, g4, h3.
             Black: Kg8, Qc2, Re8, Be5, pawns a7, b7, d4, d6, f7, h6. White to
             move.
  Line:      1.Rg5+ hxg5 2.Qxg5+ Kf8 3.Qg7#. The rook goes to g5 and is taken,
             and the queen mates on g7.
  Idea:      The check is a sacrifice, and the pawn that takes it is pulled away
             from the king. One check starts the whole line, and the rest is
             forced.
  Source:    Resource file, puzzle 9072, De Firmian-Caresana 1993. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 13 · The quiet knight move `[C8 L55]`

```text
  Position:  White: Kh1, Qe6, Rd1, Rf7, Bh4, Ne5, pawns a4, b2, g2, h2. Black:
             Kh6, Qc8, Rd6, Re8, Nb4, Nd5, pawns a5, c5, e7, g6, h5. White to
             move.
  Line:      1.Nf3 Rxe6 2.Bg5#. The knight goes to f3, the rook takes the queen
             on e6, and the bishop mates on g5.
  Idea:      The first move is not a check, and it is the one that wins. Look
             past the obvious check at the quiet move that takes a square.
  Source:    Resource file, puzzle 10576, Kaidanov-Petit 1991. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 14 · The pawn on g5 `[C8 L55]`

```text
  Position:  White: Ke3, Rc7, Bc2, Ne5, pawns a2, f4, g4, h2. Black: Kf6, Rc8,
             Bd5, Nd6, pawns a4, e6, g6, h6. White to move.
  Line:      1.g5+ hxg5 2.Ng4#. The pawn checks on g5, the h-pawn takes it, and
             the knight mates on g4.
  Idea:      The pawn check is not the natural first choice, and it is the move
             that mates. A check with few replies is cheap to calculate, even
             when it looks odd.
  Source:    Resource file, puzzle 10587, Karpov-Bidjukova 1997. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 15 · The queen on b4 `[C8 L57]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The first check forces a pawn to block, and the pawn capture opens
             the line for the queen. The second check is the one that wins.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 16 · The queen on a8 `[C8 L57]`

```text
  Position:  White: Kf2, Qa5, Rg2, Bd1, Bg5, pawns e2, f5. Black: Kh5, Rd7,
             Ba1, Ba2. White to move.
  Line:      1.Qa8 Rd5 2.Qe8#. The queen goes to a8, the rook must block on d5,
             and the queen mates on e8.
  Idea:      A composed mate in two: the first move is quiet, the reply is
             forced, and the second check mates. The first idea is not always
             the one that wins.
  Source:    Resource file, puzzle 184, a composed mate by Niemeijer and
             Hartong. FEN and line checked with python-chess; mate confirmed.
```

### Example 17 · The knight on g3 `[C8 L59]`

```text
  Position:  White: Ke2, Qa2, Rd2, Nc3, Nc4, pawns a4, h4. Black: Kg8, Qh1,
             Rd6, Nh5, Nf6, pawns a5, f5, g7, h6. Black to move.
  Line:      1...Ng3+ 2.Kf2 Qf1+ 3.Kxg3 f4+ 4.Kh2 Ng4#. The knight checks on
             g3, the queen checks on f1, and the mate comes on g4.
  Idea:      Black has one idea: keep checking and keep the king in the open.
             Each check takes a square, and the last one mates.
  Source:    Resource file, puzzle 14088, Enklaar-Basman 1965. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 18 · The queen and the bare king `[C8 L59]`

```text
  Position:  White: Ke4, Qb5, Ba5. Black: Kc8. White to move.
  Line:      1.Qb2 Kd7 2.Qe5 Kc6 3.Qd5#. The queen takes the squares one by
             one, and the bishop holds a5.
  Idea:      A study with one black king. No check is needed at the start. The
             queen shortens the cage until the king has no square, then mates.
  Source:    Resource file, puzzle 679, a study by W. A. Shinkman. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 19 · The knight on g6 `[C8 L77]`

```text
  Position:  White: Kg1, Qg5, Re1, Rc7, Nh4, Ne5, pawns f2, g2, h3. Black: Kh8,
             Qg8, Rf6, Ra8, Bg7, Bc8, pawns a5, h7. White to move.
  Line:      1.Nhg6+ hxg6 2.Qh4+ Qh7 3.Nxg6+ Kg8 4.Re8+ Rf8 5.Rxf8+ Bxf8
             6.Qxh7#. The knight checks on g6, and the queen mates on h7.
  Idea:      The first knight gives itself to open the h-file, and the second
             knight comes back to the same square. The queen mates on h7.
  Source:    Resource file, puzzle 1695, Ioseliani-Akhmilovskaya 1988. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 20 · The rook on g4 `[C8 L77]`

```text
  Position:  White: Kh1, Qh6, Rc1, Rf4, Bc2, pawns a3, b2, e5, g2, h2. Black:
             Kg8, Qc5, Ra8, Rd8, Be6, Na6, pawns a5, b7, c7, f5, f6, f7, h7.
             White to move.
  Line:      1.Rg4+ fxg4 2.exf6 Qg5 3.Bxh7+ Kh8 4.Qxg5 Rg8 5.Bxg8 Rxg8
             6.Qh6#. The rook checks on g4 and is taken, and the queen mates on
             h6.
  Idea:      The rook sacrifice opens the fourth rank, and the pawn on f6
             closes the king's squares. The queen mates on h6 with no defence.
  Source:    Resource file, puzzle 14323, Plaskett-Johansen 1983. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 21 · The queen on h6 `[C8 L82]`

```text
  Position:  White: Kg1, Qe3, Re1, Rd4, Bf3, Nf6, pawns a3, b2, c2, e5, f2, g2,
             h3. Black: Kg7, Qc7, Rd8, Rf8, Ba6, Nd7, pawns a4, b7, e6, f7, g6,
             h7. White to move.
  Line:      1.Qh6+ Kxh6 2.Rh4+ Kg5 3.Nxh7+ Kf5 4.Bg4+ Kf4 5.Bxe6#. The queen
             is given on h6, and the bishop mates on e6.
  Idea:      The queen offer drags the king out, and every check takes one more
             square. The bishop mates on the diagonal it has used all along.
  Source:    Resource file, puzzle 2045, Andreikin-Kretov 2004. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 22 · The rook on f1 `[C8 L82]`

```text
  Position:  White: Kh1, Qh4, Rc1, Bh5, Ng6, pawns a2, c5, d6, g2, h2. Black:
             Kd8, Qb2, Ra8, Bf6, Bc8, Na6, pawns a7, b7, d7, e4, e6. White to
             move.
  Line:      1.Rf1 Nc7 2.Rxf6 Qc1+ 3.Rf1+ Qg5 4.Qxg5+ Ke8 5.Qe7#. The rook
             goes to f1, the knight moves, and the queen mates on e7.
  Idea:      The rook move takes the f-file and prepares to take the bishop,
             and the queen mates on e7 after the checks are answered. A quiet
             first move that keeps the initiative.
  Source:    Resource file, puzzle 14155, Gormally-Zeidler 1999. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 23 · The queen on h2 `[C8 L88]`

```text
  Position:  White: Kc1, Qh7, Rf1, Nc3, Nd4, pawns a2, b2, c2, g4. Black: Ke5,
             Qd8, Rc4, Re8, Bd7, pawns a7, b7, d6, e6, f7, g6. White to move.
  Line:      1.Qh2+ Kxd4 2.Qxd6+ Ke3 3.Qd3#. The queen checks on h2, the king
             takes the knight, and the queen mates on d3.
  Idea:      The king walks across the board and every reply is forced, so the
             line is cheap. The queen's checks cover every square.
  Source:    Resource file, puzzle 1389, Adorjan-Ostojic 1974; first used in
             L56. FEN and line checked with python-chess; mate confirmed.
```

### Example 24 · The queen on e7 `[C8 L88]`

```text
  Position:  White: Kg1, Qe3, Bf4, Nf5, pawns c5, d4, f2, g2, h2. Black: Kf7,
             Qc6, Rh8, Be1, Ba6, pawns b5, d5, f6, g7, h7. White to move.
  Line:      1.Qe7+ Kg6 2.g4 Bxf2+ 3.Kxf2 Rg8 4.Nh4#. The queen checks on e7,
             the pawn takes a square, and the knight mates on h4.
  Idea:      Black gives a check, and White takes it and mates at once, because
             the king is locked. The cage holds while the checks run.
  Source:    Resource file, puzzle 1349, Gormally-Gourlay 2005; first used in
             L54. FEN and line checked with python-chess; mate confirmed.
```

### Example 25 · The queen on b4 `[C8 L90]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check forces a pawn to block, and the capture on c6 opens the
             diagonal for the queen. The second check mates on h4.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996; first used in
             L57. FEN and line checked with python-chess; mate confirmed.
```

### Example 26 · The rook on g3 `[C8 L90]`

```text
  Position:  White: Ke2, Qe7, Rf2, Rf3, pawns a4, c5, d4, e5, g2. Black: Kg7,
             Qc1, Rf7, Rh7, pawns a7, b7, d5, e6, f4. White to move.
  Line:      1.Rg3+ fxg3 2.Qxf7+ Kh6 3.Rf6+ Kg5 4.Rg6+ Kh5 5.Qxh7+ Qh6
             6.Qxh6#. The rook offers itself on g3, and the queen mates on h6.
  Idea:      The rook sacrifice takes the pawn that guards the king, and the
             checks keep the king on the edge. The mate comes on h6.
  Source:    Resource file, puzzle 632, Marotzke-Ruston 2001; first used in
             L74. FEN and line checked with python-chess; mate confirmed.
```

### Example 27 · The queen on b4 `[C8 L101]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check leaves c6 weak, and the pawn capture reaches it with a
             check. The queen mates on the square the king has left.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996; first used in
             L57. FEN and line checked with python-chess; mate confirmed.
```

### Example 28 · The rook on g2 `[C8 L101]`

```text
  Position:  White: Kg1, Qd6, Rd1, Bg3, Nf1, pawns b5, c4, f3, g2, h2. Black:
             Kg8, Qh5, Ra2, Bb7, Ne6, pawns b6, f7, g7, h7. Black to move.
  Line:      1...Rxg2+ 2.Kxg2 Qxf3+ 3.Kh3 Qh5+ 4.Bh4 Ng5+ 5.Kg3 Qf3#. The
             rook takes on g2 and is taken, and the queen mates on f3.
  Idea:      The capture on g2 leaves f3 weak, and the queen reaches it at once.
             The weakness created by the forced reply is the whole point.
  Source:    Resource file, puzzle 617, Dearing-Kunte 1999; first used in L72.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 29 · The queen on b3 `[C8 L106]`

```text
  Position:  White: Kh2, Qg3, Re7, Nh6, pawns f2, g2, h3. Black: Kh8, Qa4, Re8,
             Nh5, pawns a5, b4, g7, h7. White to move.
  Line:      1.Qb3 Qxb3 2.Rxe8+ Qg8 3.Rxg8#. The queen offers herself on b3,
             the queen takes, and the rook mates on g8.
  Idea:      The queen offer empties the eighth rank, and the rook uses it. The
             capture by the defender creates the mating square.
  Source:    Resource file, puzzle 1432, Nunn-Miroslaw 1987; first used in L62.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 30 · The queen on c6 `[C8 L106]`

```text
  Position:  White: Ke2, Qh6, pawns a6, c4, d3, e4. Black: Ka7, Qe7, pawns b6,
             c7, e5, h4. White to move.
  Line:      1.Qc6 Kxa6 2.Qa8#. The queen goes to c6, the king takes the pawn
             on a6, and the queen mates on a8.
  Idea:      The quiet move takes the a8 square, and the king has to walk into
             it. The pawn on a6 is the bait.
  Source:    Resource file, puzzle 10559, Svidler-Ivanchuk 2008; first used in
             L56. FEN and line checked with python-chess; mate confirmed.
```

### Example 31 · The bishop on d6 `[C8 L108]`

```text
  Position:  White: Kg1, Qh7, Rb1, Re1, Bf4, Ng5, pawns a3, c3, d4, f2, g2.
             Black: Kf8, Qc4, Ra8, Rd8, Bf6, Bc8, pawns a7, b7, f5, f7, g6.
             White to move.
  Line:      1.Bd6+ Rxd6 2.Qh6+ Bg7 3.Nh7+ Kg8 4.Re8+ Bf8 5.Rxf8#. The bishop
             checks on d6 and is taken, and the rook mates on f8.
  Idea:      The bishop offer keeps the king on the back rank, and the rook uses
             the eighth rank. The last capture is the mate.
  Source:    Resource file, puzzle 14379, Filip-Sliwa 1954; first used in L73.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 32 · The rook on g2 `[C8 L108]`

```text
  Position:  White: Kg1, Qd6, Rd1, Bg3, Nf1, pawns b5, c4, f3, g2, h2. Black:
             Kg8, Qh5, Ra2, Bb7, Ne6, pawns b6, f7, g7, h7. Black to move.
  Line:      1...Rxg2+ 2.Kxg2 Qxf3+ 3.Kh3 Qh5+ 4.Bh4 Ng5+ 5.Kg3 Qf3#. The
             rook takes on g2 and is taken, and the queen mates on f3.
  Idea:      The rook offer frees the queen's diagonal to f3, and the mate comes
             after the king is pulled out. The freed piece does the work.
  Source:    Resource file, puzzle 617, Dearing-Kunte 1999; first used in L72.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 33 · The queen on b4 `[C8 L116]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check forces a block, and the capture on c6 opens the diagonal.
             The mate comes on h4, and every reply is forced.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996; first used in
             L57. FEN and line checked with python-chess; mate confirmed.
```

### Example 34 · The queen on c6 `[C8 L116]`

```text
  Position:  White: Ke2, Qh6, pawns a6, c4, d3, e4. Black: Ka7, Qe7, pawns b6,
             c7, e5, h4. White to move.
  Line:      1.Qc6 Kxa6 2.Qa8#. The queen goes to c6, the king takes the pawn
             on a6, and the queen mates on a8.
  Idea:      The quiet queen move takes the a8 square, and the king must walk
             into it. The position is decided by the square, not the material.
  Source:    Resource file, puzzle 10559, Svidler-Ivanchuk 2008; first used in
             L56. FEN and line checked with python-chess; mate confirmed.
```

### Example 35 · The rook on f7 `[C8 L117]`

```text
  Position:  White: Kh1, Qe5, Rf1, Rg4, pawns d4, g2. Black: Kh7, Qe7, Ra5,
             Bd5, pawns a7, b6, e6, g6. White to move.
  Line:      1.Rf7+ Qxf7 2.Rh4+ Kg8 3.Qh8#. The rook checks on f7, the queen
             takes it, and the second rook checks on h4.
  Idea:      The first check pulls a piece away and the second check drives the
             king, and the queen mates on the eighth rank.
  Source:    Resource file, puzzle 9006, Akobian-Lugo 2005; first used in L51.
             FEN and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On F7 `[C8 L117]` is the same position and line as U121 Example 12 ([U121](U121-calc-when-eval.md)).
### Example 36 · The queen on b4 `[C8 L129]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check also attacks the pawn that guards the king, and the
             capture opens the diagonal. Two jobs, one move.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996; first used in
             L57. FEN and line checked with python-chess; mate confirmed.
```

### Example 37 · The queen on a8 `[C8 L129]`

```text
  Position:  White: Kb1, Qc6, Rd1, Rf1, pawns a2, b2, c3, d6, g3, h2. Black:
             Ke8, Qe5, Rd7, Rf8, Bg7, pawns b5, e6, h7. White to move.
  Line:      1.Qa8+ Rd8 2.d7+ Ke7 3.Qa3+ b4 4.Qxb4+ Qd6 5.Qxd6#. The queen
             checks on a8, the rook blocks on d8, and the pawn checks on d7.
  Idea:      The check takes a square and the pawn move opens the diagonal, and
             the last capture mates on d6. Every reply is forced.
  Source:    Resource file, puzzle 14011, Baklan-Belozerov 2006; first used in
             L73. FEN and line checked with python-chess; mate confirmed.
```

### Example 38 · The queen on b4 `[C8 L139]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check forces a block and the capture opens the diagonal, and the
             mate comes on h4. One check, one shared square.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996; first used in
             L57. FEN and line checked with python-chess; mate confirmed.
```

### Example 39 · The rook on g3 `[C8 L139]`

```text
  Position:  White: Ke2, Qe7, Rf2, Rf3, pawns a4, c5, d4, e5, g2. Black: Kg7,
             Qc1, Rf7, Rh7, pawns a7, b7, d5, e6, f4. White to move.
  Line:      1.Rg3+ fxg3 2.Qxf7+ Kh6 3.Rf6+ Kg5 4.Rg6+ Kh5 5.Qxh7+ Qh6
             6.Qxh6#. The rook offers itself on g3, and the queen mates on h6.
  Idea:      The sacrifice takes the pawn and opens the rank, and the checks
             keep the king on the edge. The mate is on h6.
  Source:    Resource file, puzzle 632, Marotzke-Ruston 2001; first used in L74.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 40 · The rook on h7 `[C8 L167]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The capture makes the weakness on the king's squares, and the
             pieces that can use it are already near. The pawn mates.
  Source:    Resource file, puzzle 1432, Caruana-Wojtaszek 2014; first used in
             L62. FEN and line checked with python-chess; mate confirmed.
```

### Example 41 · The queen on b4 `[C8 L167]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      Each check makes one more weakness in the black camp, and each
             weakness is used at once. The mate is on h4.
  Source:    Resource file, puzzle 10555, Short-Spassky 1993; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 42 · The rook on f1 `[C8 L170]`

```text
  Position:  White: Kh1, Qh4, Rc1, Bh5, Ng6, pawns a2, c5, d6, g2, h2. Black:
             Kd8, Qb2, Ra8, Bf6, Bc8, Na6, pawns a7, b7, d7, e4, e6. White to
             move.
  Line:      1.Rf1 Nc7 2.Rxf6 Qc1+ 3.Rf1+ Qg5 4.Qxg5+ Ke8 5.Qe7#. The rook
             goes to f1, the knight moves, and the queen mates on e7.
  Idea:      The quiet rook move forces the knight to move, and the queen uses
             the opened file at the end. The mate is on e7.
  Source:    Resource file, puzzle 14155, Gormally-Zeidler 1999; first used in
             L82. FEN and line checked with python-chess; mate confirmed.
```

### Example 43 · The bishop on d6 `[C8 L170]`

```text
  Position:  White: Kg1, Qh7, Rb1, Re1, Bf4, Ng5, pawns a3, c3, d4, f2, g2.
             Black: Kf8, Qc4, Ra8, Rd8, Bf6, Bc8, pawns a7, b7, f5, f7, g6.
             White to move.
  Line:      1.Bd6+ Rxd6 2.Qh6+ Bg7 3.Nh7+ Kg8 4.Re8+ Bf8 5.Rxf8#. The bishop
             checks on d6 and is taken, and the mate comes on f8.
  Idea:      The bishop check opens the way for the queen on the h-file, and the
             rook finishes on f8. The mate uses the file the first check made.
  Source:    Resource file, puzzle 14379, Filip-Sliwa 1954; first used in L73.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 44 · The queen on b4 `[C8 L175]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The queen check comes first and the pawn capture keeps the check.
             The mate is on h4.
  Source:    Resource file, puzzle 10555, Short-Spassky 1993; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 45 · The queen on f7 `[C8 L175]`

```text
  Position:  White: Kg1, Qh5, Rc1, Re1, Bd3, Ne5, pawns a3, b2, d4, f2, g2, g3.
             Black: Kg8, Qd6, Rc8, Rd8, Bf6, Bb7, Nc7, pawns a7, b5, e6, g7,
             h6. White to move.
  Line:      1.Qf7+ Kh8 2.Ng6+ Kh7 3.Ne7+ Be4 4.Bxe4+ Kh8 5.Qg6 Bxe7
             6.Qh7#. The queen checks on f7, the knight comes in, and the queen
             mates on h7.
  Idea:      The queen check comes first and takes the squares around the king.
             The mate is on h7.
  Source:    Resource file, puzzle 14040, Hodgson-Trevelman 1995; first used in
             L81. FEN and line checked with python-chess; mate confirmed.
```

### Example 46 · The rook goes to h8 `[C8 L190]`

```text
  Position:  White: Kh1, Qg4, Rh5, Bf5, pawns a2, b2, c2, e4, g3, h2. Black:
             Kg8, Qb4, Rd8, Bg7, pawns a7, b7, c6, e5, f6. White to move.
  Line:      1.Rh8+ Kxh8 2.Qh5+ Kg8 3.Be6+ Kf8 4.Qf7#. The rook offers itself
             on h8, the king takes, and the queen checks on h5.
  Idea:      The queen on h5 takes f7 from the king, so the bishop check on e6
             leaves the king only one square, and the queen mates on f7. The
             lock on f7 is the whole point.
  Source:    Transcript position, board image sent 10.12.2026. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Bishop On D6 `[C8 L190]` is the same position and line as U023 Example 30 ([U023](../part-03/U023-loose-pieces.md)).
### Example 47 · The bishop checks on f6 `[C8 L195]`

```text
  Position:  White: Kc1, Rf1, Rg3, Qe4, Bg5, pawns a2, c4. Black: Kh8, Ra8,
             Re8, Qa5, Bc3, pawns a7, b7, c5, d6, h7. White to move.
  Line:      1.Bf6+ Bxf6 2.Qxh7+ Kxh7 3.Rh1+ Bh4 4.Rxh4#. The bishop checks
             on f6, the enemy bishop takes, and the queen takes on h7.
  Idea:      The bishop on g5 blocked the h-file. The same bishop moves to f6
             with check, so the enemy must answer it and the file opens for the
             rook. The lock on the king is a second gain.
  Source:    Transcript position, board image sent 10.12.2026. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Rook Takes On G7 `[C8 L195]` is the same position and line as U031 Example 46 ([U031](../part-04/U031-pin-exploit.md)).
### Example 48 · The bishop takes on g6 `[C8 L199]`

```text
  Position:  White: Kg1, Re1, Qh3, Bd4, Bd3, Nc3, pawns a2, b2, f2, g2, h2.
             Black: Kg8, Ra8, Qd8, Ne8, Bf8, Bb7, pawns a6, d5, f7, g6, h7.
             White to move.
  Line:      1.Bxg6 Bg7 2.Qxh7+ Kf8 3.Bxg7+ Nxg7 4.Qh8#. The bishop takes on
             g6, the enemy bishop gives air on g7, and the checks follow.
  Idea:      The bishop on g6 takes the pawn and opens the h-file at the same
             time. The checks on h7, g7 and h8 then come in order, and the
             queen mates on h8. The bishop on d4 stays put and keeps the lock.
  Source:    Transcript position, board image sent 10.12.2026. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L199]` is the same position and line as U031 Example 49 ([U031](../part-04/U031-pin-exploit.md)).
- Example 1 - The Rook Goes To F1 `[C8 L228]` is the same position and line as U023 Example 31 ([U023](../part-03/U023-loose-pieces.md)).
- Example 2 - The Queen On H2 `[C8 L228]` is the same position and line as U024 Example 29 ([U024](../part-03/U024-safety-check.md)).
- Example 1 - The Queen On B3 `[C8 L233]` is the same position and line as U031 Example 49 ([U031](../part-04/U031-pin-exploit.md)).
- Example 2 - The Rook Takes On G7 `[C8 L233]` is the same position and line as U024 Example 30 ([U024](../part-03/U024-safety-check.md)).
### Example 49 · Two knights, three checks `[C8 L237]`

```text
  Position:  White: Kg1, Qb1, Re1, Ng3, Ne4, pawns c5, g2, h2. Black: Kg6,
             Qd7, Rf8, Ba8, Nd5, pawns c6, g5, h6. White to move.
  Line:      1.Nf6+ Kxf6 2.Nh5+ Kf7 3.Qh7#. The first knight is taken, the
             second one checks, and the queen mates along the long diagonal.
  Idea:      The checks come from the pieces that look least dangerous. Both
             knights are given or offered, and the queen is the piece that
             mates. List the checks from every piece, not only the queen.
  Source:    Resource file, puzzle 670, Petrosian-Stein 1960; first used in L11. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On F7 `[C8 L237]` is the same position and line as U039 Example 13 ([U039](../part-04/U039-remove-guard.md)).
### Example 50 · The f-pawn opens g6 `[C8 L244]`

```text
  Position:  White: Kg1, Qe4, Ra1, Rf1, Bd3, Bg5, Nf3, pawns a2, c4, d4, f2,
             g2, h2. Black: Ke8, Qb6, Ra8, Rh8, Bc8, Bf8, Nd7, pawns a7, b7,
             c6, e6, f7, g7, h6. White to move.
  Line:      1.Qxe6+ fxe6 2.Bg6#. The queen takes on e6 and the f-pawn takes
             it, and the bishop mates on g6.
  Idea:      The first check forces the pawn to move, and that pawn was the
             only guard of g6. The second check is the point, and it is mate.
             Look at the checks again after the reply.
  Source:    Resource file, puzzle 10579, Springe-Gebhard 1927; first used in L36. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Pawn On G5 `[C8 L244]` is the same position and line as U122 Example 35 ([U122](U122-candidate-order.md)).
### Example 51 · The rook on e8 `[C8 L247]`

```text
  Position:  White: Kh1, Qc6, Rb8, Re1, Bd3, Ne4, pawns a2, f3, g2, h2. Black: Ke7, Qe5, Rd7, Rh8,
             Bf8, Bg6, pawns a7, f6, f7, h7. White to move.
  Line:      1.Re8+ Kxe8 2.Nxf6+ Ke7 3.Rxe5+ Kd8 4.Qxd7#. The rook checks on e8 and the king takes
             it. The knight checks on f6, the rook takes the queen on e5, and the queen mates on d7.
  Idea:      Five queen checks were on the board and each one helped Black. The rook check on e8
             pulled the king off its square, and the pieces that stayed behind did the work. A check
             that is not a queen check can be the strongest one.
  Source:    Resource file, puzzle id 712 given by the user. The bank keeps the FEN and the hint for
             that line one record back, at puzzle 708, game Geller-Lubashov, Russia 2003. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 52 · The rook on f7 `[C8 L247]`

```text
  Position:  White: Kh1, Qe5, Rf1, Rg4, pawns d4, g2. Black: Kh7, Qe7, Ra5,
             Bd5, pawns a7, b6, e6, g6. White to move.
  Line:      1.Rf7+ Qxf7 2.Rh4+ Kg8 3.Qh8#. The rook checks on f7, the queen
             takes it, and the second rook checks on h4.
  Idea:      The check makes the defender open the eighth rank, and the mate
             comes on the square the queen left.
  Source:    Resource file, puzzle 9006, Akobian-Lugo 2005; first used in L51. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 53 · The rook on g8 `[C8 L264]`

```text
  Position:  White: Kg1, Qg3, Rd3, Rg7, pawns b5, c5, f6, h2. Black: Kh8,
             Qe8, Rc5, Ba8, pawns a5, b7, c7, f7, h7. White to move.
  Line:      1.Rg8+ Qxg8 2.Qxg8+ Kxg8 3.Rd8#. The rook checks on g8, the
             queen takes, the queen checks on g8, the king takes, and the rook
             mates on d8.
  Idea:      Rook d8 earlier looked clever but offered an escape. The checks
             forced everything: no escape, no counterplay, mate on d8.
  Source:    Resource file, puzzle id 1284. FEN and line checked with
             python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L264]` is the same position and line as U031 Example 55 ([U031](../part-04/U031-pin-exploit.md)).
### Example 54 · The bishop on f7 `[C8 L267]`

```text
  Position:  White: Kg1, Qd2, Bb3, pawns a4, d6, g3, h2. Black: Kg6, Qh6,
             Re8, Nf6, pawns a7, b6, h7. White to move.
  Line:      1.Bf7+ Kg7 2.Qxh6+ Kxh6 3.Bxe8 Nxe8 4.d7. The bishop checks on
             f7, the king goes to g7, the queen takes on h6, the bishop takes
             on e8, and the pawn queens.
  Idea:      Bishop f7 dragged the king, the key defender of the queen, away
             from h6. Queen takes h6 followed, and the pawn on d7 queened.
             The drag made the capture and the promotion possible.
  Source:    Resource file, puzzle id 1293. FEN and line checked with
             python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L267]` is the same position and line as U031 Example 55 ([U031](../part-04/U031-pin-exploit.md)).
### Example 55 · the queen checks on h8 `[C8 L279]`

```text
  Position:  White: Kg2, Qd4, Re3, pawns a2, f2, g3, h6. Black: Kg8, Qc6, Rd7,
             pawns a6, b5, d5, g6, h7. White to move.
  Line:      1.Qh8+ Kf7 2.Qg7#.
  Idea:      The pawn on h6 was the key resource: it covered g7, so Qh8+
             forced Kf7 and Qg7# mated. R e8+ also won but much more slowly.
             Testing the outrageous check found the quick mate.
  Source:    Resource file, puzzle 1384, Smagin-Kupreichik, Minsk 1985. FEN
             and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L279]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 56 · the bishop checks on f7 `[C8 L284]`

```text
  Position:  White: Ke1, Qh5, Rs a1, h1, Bs b2, b3, Ns b1, g1, pawns a3, c2,
             d2, e5, g2, h2. Black: Ke8, Qa5, Rs a8, h8, Bs c8, e7, Ns b8, g6,
             pawns a7, b7, c6, f4, f6, g7, h7. White to move.
  Line:      1.Bf7+ Kxf7 2.e6+.
  Idea:      Bf7+ was crushing: Kxf7 lost to e6+ (queen lost), while Kf8 or
             Kd8 lost to Bxg6 (a piece). The bishop was protected, so the
             check cost nothing.
  Source:    Resource file, puzzle 1437, Katalimov vs Ilivickij. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L284]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 57 · the knight checks on e6 `[C8 L286]`

```text
  Position:  White: Kg1, Qb7, Re1, Ng5, pawns b5, f2, g3, h4. Black: Kg8, Qc7,
             Rc8, Nb6, pawns f7, g6, h7. White to move.
  Line:      1.Re8+ Kg7 2.Ne6+ fxe6 3.Re7+ Qxe7 4.Qxe7+.
  Idea:      R e8+ had spice: taking it lost the queen. After Kg7, Ne6+ forked
             king and queen and lifted the blockade on the seventh rank. R e7+
             then won the queen. Up a queen against rook and knight, taking
             the pawn simply was best.
  Source:    Resource file, puzzle 1481, Ivanchuk vs Van Wely. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L286]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 58 · the queen checks on h1 `[C8 L291]`

```text
  Position:  White: Kf1, Qe2, Ra1, Bb7, Nf3, pawns a5, b4, c3, f2, g4. Black:
             Kb8, Qh4, Rh8, Bs a7, e4, pawns a6, f7, g7. Black to move.
  Line:      1...Qh1+ 2.Ng1 Qxg1+ 3.Kxg1 Rh1#.
  Idea:      Qh1+ forced Ng1. Qxg1+ dragged the king to g1, and Rh1# mated on
             the killer square h1. The king had no escape.
  Source:    Resource file, puzzle 1522, Samu vs Petkov. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L291]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 59 · the knight checks on f1 `[C8 L292]`

```text
  Position:  White: Kh2, Qd3, Rs a1, e1, Ng4, pawns a2, b2, d5, f3, g2, h3.
             Black: Kg8, Qf4, Rc8, Bd4, Ng3, pawns a7, b6, d6, e2, f5, g6, h6.
             Black to move.
  Line:      1...Nf1+ 2.Kh1 Qh2+ 3.Nxh2 Ng3#.
  Idea:      Nf1+ was a double check that forced Kh1. Qh2+ forced Nxh2, and
             Ng3# was a smothered mate. The double check simplified the
             calculation.
  Source:    Resource file, puzzle 1527, Nestorovic vs Zivkovic. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L292]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 60 · the queen checks on h6 `[C8 L296]`

```text
  Position:  White: Kc1, Qh4, Rs d8, h1, Be2, Ns f3, f6, pawns a2, b2, c3, g4.
             Black: Kh8, Qb6, Rs a8, f8, Bs c8, g7, Na5, pawns a7, b7, e6, g6,
             h6. White to move.
  Line:      1.Qxh6+ Bxh6+ 2.Rxh6+ Kg7 3.Rh7+ Kxf6 4.Rxf8#.
  Idea:      Qxh6+ sacrificed the queen but opened the h-file. Bxh6+ Rxh6+
             drove the king to g7, Rh7+ forced Kxf6, and Rxf8# mated. The king
             was in a cage.
  Source:    Resource file, puzzle 1565, Stein vs Liberzon. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L296]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 61 · the rook checks on h8 `[C8 L302]`

```text
  Position:  White: Kb1, Qh3, Rs d1, h4, Ng5, pawns a2, b2, c2, e4, f2, g4.
             Black: Kg8, Qe7, Ra8, Bs c8, g7, pawns a7, b7, c5, c6, e5, f3,
             g6. White to move.
  Line:      1.Rh8+ Bxh8 2.Rd8+ Qxd8 3.Qh7+ Kf8 4.Qf7#.
  Idea:      Rh8+ distracted the bishop. Bxh8 Rd8+ Qxd8 Qh7+ Kf8 Qf7# mated.
             Kg7 lost faster (Qxh8#). Rh8+ was more effective than Rd8+.
  Source:    Resource file, puzzle 1619, David vs Nedev. FEN and line checked
             with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L302]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 62 · the queen checks on h7 `[C8 L303]`

```text
  Position:  White: Kc1, Qf5, Rs g1, g3, Bf6, Na3, pawns a2, b2, c3, d4, e5,
             f2, h5. Black: Kg8, Qe6, Rs a8, f7, Bg7, Ns c6, h8, pawns a6, b6,
             c7, d7, h6. White to move.
  Line:      1.Qh7+ Kf8 2.Qxh8+ Bxh8 3.Rg8#.
  Idea:      Qh7+ took away the escape square. Kxh7 lost to Rxg7+ Rxg7 Rxg7.
             Qxh8+ Bxh8 Rg8# mated on the killer square g8. Rxg7+ failed
             because the king escaped to f8.
  Source:    Resource file, puzzle 1627, Lasker vs Ettlinger. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L303]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 63 · the queen checks on b8 `[C8 L304]`

```text
  Position:  White: Kc1, Qa8, Rs d1, e1, Be5, Nc4, pawns b2, b3, c2, d3, g2,
             h3. Black: Kc8, Qd5, Rs d8, h8, Bb8, Nd7, pawns b7, c5, f7, g7,
             h5. White to move.
  Line:      1.Qxb8+ Nxb8 2.Nb6#.
  Idea:      Qxb8+ forced Nxb8, and Nb6# mated in two. Other checks (Nb6+,
             Nd6+) won material but took much longer. Efficiency mattered.
  Source:    Resource file, puzzle 1645, Sharma vs Madhukiran. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L304]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 64 · the rook checks on h6 `[C8 L308]`

```text
  Position:  White: Kg1, Qe8, Rh3, pawns b3, d4, e5, f2, g4, h2. Black: Kg6,
             Qa2, Rc2, Na3, pawns a5, b4, d5, e6, f7, g5, g7. White to move.
  Line:      1.Rh6+ Kxh6 2.Qh8+ Kg6 3.Qh5#.
  Idea:      Rh6+ forced Kxh6. Qh8+ drove the king to g6, and Qh5# mated (the
             pawn covered f5). gxh6 lost to Qg8.
  Source:    Resource file, puzzle 1837, Golsov-Moiseev, Kaluga 1970. FEN and
             line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L308]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 65 · the rook checks on h1 `[C8 L312]`

```text
  Position:  White: Kh2, Qh6, Rs a1, f2, Bb5, Ns d5, f1, pawns a2, b2, c2, d3,
             e4, f3, h3. Black: Kc8, Qd7, Rs g1, g8, Ns c6, h5, pawns b6, b7,
             c7, d6, e5, f7. Black to move.
  Line:      1...Rh1+ 2.Kxh1 Qxh3+ 3.Nh2 Ng3+.
  Idea:      Rh1+ created a weakness of the last move. Kxh1 Qxh3+ Nh2 Ng3+ won
             the queen. The king was in a cage.
  Source:    Resource file, puzzle 2036, Hausler vs Tarrasch. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L312]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 66 · the knight checks on d6 `[C8 L318]`

```text
  Position:  White: Ke1, Qh5, Rs a1, h1, Bc1, Nf7, pawns a2, b2, c5, d4, e6,
             f2, h4. Black: Ke8, Qc7, Rs a8, g8, Bf8, Ns c8, f6, pawns a7, b7,
             c6, d5, e7, h6. White to move.
  Line:      1.Nd6+ Kd8 2.Qe8+ Nxe8 3.Nf7#.
  Idea:      Nd6+ was a double check that forced Kd8. Qe8+ Nxe8 Nf7# mated.
             The king was in a cage.
  Source:    Resource file, puzzle 9014, Nigmadzianov vs Kaplun. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L318]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 67 · the queen checks on d7 `[C8 L322]`

```text
  Position:  White: Kg1, Qa4, Re1, Bs a3, d3, Ns d5, e5, pawns a2, d4, f2, g2,
             h2. Black: Kd8, Qh4, Rs a8, h8, Bs c7, e6, Nc8, pawns a6, f7, g7,
             h7. White to move.
  Line:      1.Qd7+ Bxd7 2.Nxf7#.
  Idea:      Qd7+ created a weakness of the last move. Bxd7 Nxf7# mated. The
             alternate Nc6+ Ke8 Na5+ Kd8 Nb7# also won.
  Source:    Resource file, puzzle 10540, Blackburne vs Smith. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L322]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 68 · the queen checks on h5 `[C8 L326]`

```text
  Position:  White: Kh1, Qd1, Rs a1, e1, Be3, Nb3, pawns a2, b2, c3, f2, g2,
             g4. Black: Kg8, Qb5, Rs e4, f8, Bg7, Ne2, pawns a7, b7, c7, d6,
             f7, g6, h7. Black to move.
  Line:      1...Qh5+ 2.gxh5 Rh4#.
  Idea:      Qh5+ created a weakness of the last move (g4 pawn). gxh5 Rh4#
             mated. The king was in a cage.
  Source:    Resource file, puzzle 10550, Hammer vs Carlsen. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L326]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 69 · the queen checks on e7 `[C8 L333]`

```text
  Position:  White: Ke2, Qf7, Ra1, Bc1, Ns d5, e5, pawns a2, b2, c2, d4, f2,
             h2. Black: Kd8, Qh1, Rs a8, h8, Bs c8, f6, Ns b8, e8, pawns a7,
             b7, c7, d7, e4, g7, h7. White to move.
  Line:      1.Qe7+ Bxe7 2.Nf7#.
  Idea:      Qe7+ closed the king. Bxe7 Nf7# mated. The king was in a cage.
  Source:    Resource file, puzzle 10557, Probst vs Lowig. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L333]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 70 · the pawn checks on g5 `[C8 L339]`

```text
  Position:  White: Ke3, Rc7, Bc2, Ne5, pawns a2, f4, g4, h2. Black: Kf6, Rc8,
             Bd5, Nd6, pawns a4, e6, g6, h6. White to move.
  Line:      1.g5+ hxg5 2.Ng4#.
  Idea:      g5+ cleared g4 for the knight. hxg5 Ng4# mated. The king was in a
             cage.
  Source:    Resource file, puzzle 10587, Karpov vs Bidjukova. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L339]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 71 · the queen checks on a8 `[C8 L346]`

```text
  Position:  White: Kb1, Qc6, Rs d1, f1, pawns a2, b2, c3, d6, g3, h2. Black:
             Ke8, Qe5, Rs d7, f8, Bg7, pawns b5, e6, h7. White to move.
  Line:      1.Qa8+ Rd8 2.d7+ Ke7 3.Qa3+ b4 4.Qxb4+ Qd6 5.Qxd6+.
  Idea:      Qa8+ used a bouncy road of attack (A3-F8 diagonal). Rd8 d7+ Ke7
             Qa3+ b4 Qxb4+ Qd6 Qxd6+ won the queen. The king was in a cage.
  Source:    Resource file, puzzle 14011, Baklan vs Belozerov. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L346]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 72 · the queen checks on a5 `[C8 L349]`

```text
  Position:  White: Kd2, Qc2, Ne5, pawns b3, c4, f2, g3. Black: Kg8, Qa2, Nh2,
             pawns a7, f5, g7, h6. Black to move.
  Line:      1...Qa5+ 2.Qc3 Qxe5 3.Qxe5 Nf3+.
  Idea:      Qa5+ exploited a weakness of the last move. Qc3 Qxe5 Nf3+ won the
             queen. The king was in a cage.
  Source:    Resource file, puzzle 14052, Morrison vs Adams. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L349]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 73 · the bishop checks on c4 `[C8 L362]`

```text
  Position:  White: Kb6, Re3, Ba6, pawns g3, h4. Black: Kf7, Ra4, Be8, pawns
             b4, f6, h7. White to move.
  Line:      1.Bc4+ Kf8 2.Rxe8+ Kxe8 3.Bb5+.
  Idea:      Bc4+ created a weakness. Kf8 Rxe8+ Kxe8 Bb5+ won material. The
             king was in a cage.
  Source:    Resource file, puzzle 47, Dont rush it! FEN and line checked with
             python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L362]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 74 · the pawn checks on g4 `[C8 L368]`

```text
  Position:  White: Kh3, Qb5, Ne5, pawns a3, b2, f4, g3, h2. Black: Kh5, Qa6,
             Rc2, pawns a7, b7, f5, g6, h6. White to move.
  Line:      1.g4+ fxg4+ 2.Nxg4+ g5 3.Qe8+ Qg6 4.Nf6#.
  Idea:      g4+ created a weakness. fxg4+ Nxg4+ g5 Qe8+ Qg6 Nf6# mated. The
             king was in a cage.
  Source:    Resource file, puzzle 67, Never resign a won position (12). FEN
             and line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L368]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 75 · the rook checks on h8 `[C8 L370]`

```text
  Position:  White: Kb1, Qe1, Rs g1, h1, Bd3, Nc1, pawns a2, b3, c2, e4, f2,
             g6. Black: Kg8, Qa3, Rs c7, d8, Bf8, Ne6, pawns a6, b5, c3, f7,
             g7. White to move.
  Line:      1.Rh8+ Kxh8 2.Rh1+ Kg8 3.Rh8+ Kxh8 4.Qh1+ Kg8 5.Qh7++.
  Idea:      Rh8+ liberated the h file. Kxh8 Rh1+ Kg8 Rh8+ Kxh8 Qh1+ Kg8 Qh7++
             mated. The king was in a cage.
  Source:    Resource file, puzzle 84, Both kings in danger. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L370]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 76 · the rook checks on e7 `[C8 L373]`

```text
  Position:  White: Kg1, Qf3, Rs a1, e6, Bc1, Ng5, pawns a2, b2, c2, f2, g4,
             h2. Black: Kg8, Qd7, Rs a8, h8, Bf8, Nc6, pawns a7, b7, c4, c7,
             d4, g7, h7. White to move.
  Line:      1.Re7 Qxe7 2.Qd5+ Qf7 3.Qxf7#.
  Idea:      Re7 created a weakness. Qxe7 Qd5+ Qf7 Qxf7# mated. The king was
             in a cage.
  Source:    Resource file, puzzle 111, One-move finish 9. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L373]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 77 · the bishop checks on g5 `[C8 L376]`

```text
  Position:  White: Ke1, Qb7, Rs a1, h1, Bf4, Ns a7, e5, pawns a2, b2, c3, d4,
             f2, g3, h2. Black: Kf6, Qd8, Rs a8, h8, Bf8, Ns b6, d7, pawns c5,
             e6, f7, g6, h7. White to move.
  Line:      1.Bg5+ Kxg5 2.Nxf7+.
  Idea:      Bg5+ created a weakness. Kxg5 Nxf7+ won the queen. The king was
             in a cage.
  Source:    Resource file, puzzle 125, King on walkabout. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L376]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 78 · the rook checks on h4 `[C8 L378]`

```text
  Position:  White: Kh1, Qg5, Rf4, Bf6, pawns c2, c3, d4, e5, g3, h2. Black:
             Kh7, Qf8, Ra8, Ng6, pawns a3, b6, c7, d5, e6, f7. White to move.
  Line:      1.Rh4+ Nxh4 2.Qh5+.
  Idea:      Rh4+ liberated a diagonal (h5-f7). Nxh4 Qh5+ won. 2...Qh6 lost to
             Qxf7+ mate. The king was in a cage.
  Source:    Resource file, puzzle 131, Soviet champion beaten. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L378]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 79 · the queen checks on e6 `[C8 L380]`

```text
  Position:  White: Kg1, Qb3, Rs b1, d1, Be3, Ng4, pawns a3, c3, c5, d4, g2,
             h3. Black: Ke8, Qa6, Rs d8, f5, Bh7, Nd7, pawns a7, b7, c6, e4,
             f6, g7, h4. White to move.
  Line:      1.Qe6+ Kf8 2.Nh6 gxh6 3.Bxh6+.
  Idea:      Qe6+ created a weakness (f6). Kf8 Nh6 gxh6 Bxh6++ mated. The king
             was in a cage.
  Source:    Resource file, puzzle 139, Mueller v Van Weersel. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L380]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 80 · the rook checks on g8 `[C8 L385]`

```text
  Position:  White: Kc1, Rs e7, g7, Bs b3, c3, pawns a2, b2, c2, f2. Black:
             Kh8, Rs d8, f8, Bg6, Nf6, pawns a7, b7, c6, h7. White to move.
  Line:      1.Rg8+ Rxg8 2.Bxf6+ Rg7 3.Bxg7+.
  Idea:      Rg8+ created a weakness (f6). Rxg8 Bxf6+ Rg7 Bxg7++ mated. The
             king was in a cage.
  Source:    Resource file, puzzle 147, Rooks and Bishops. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L385]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 81 · the knight checks on f6 `[C8 L414]`

```text
  Position:  White: Kg1, Qd2, Rs a1, e1, Bd3, Ne4, pawns a3, b2, c4, f2, g2,
             h3. Black: Kg8, Qb6, Rs a8, f8, Bc8, Ne5, pawns a6, b7, e6, f7,
             g7, h7. White to move.
  Line:      1.Nf6+ gxf6 2.Rxe5 f5 3.Qg5+ Kh8 4.Qf6+ Kg8 5.Rxf5.
  Idea:      Nf6+ created a weakness (f6). gxf6 Rxe5 f5 Qg5+ Kh8 Qf6+ Kg8 Rxf5
             won. The king was in a cage.
  Source:    Resource file, puzzle 263, Blowing up a safe position. FEN and
             line checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L414]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 82 · the bishop checks on b5 `[C8 L422]`

```text
  Position:  White: Kg1, Qa3, Rs c1, f1, Be2, pawns a2, b2, e5, f2, g2, h2.
             Black: Ke8, Qb6, Rs a8, h8, Bf5, pawns a7, b7, e6, f7, g7, h7.
             White to move.
  Line:      1.Bb5+ Qxb5 2.Rc7.
  Idea:      Bb5+ created a weakness (b5). Qxb5 Rc7 won. The king was in a
             cage.
  Source:    Resource file, puzzle 299, Handke v Andre. FEN and line checked
             with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L422]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 83 · the queen checks on g2 `[C8 L428]`

```text
  Position:  White: Kf1, Qc3, Rs a1, h2, Bg1, pawns a3, b5, c5, d4, f4, h3.
             Black: Kh8, Qh1, Re8, Bs d5, h4, pawns a7, b7, c7, f3, f5, g7,
             h7. Black to move.
  Line:      1...Qg2+ 2.Rxg2 fxg2++.
  Idea:      Qg2+ created a weakness (g2). Rxg2 fxg2++ mated. The king was in
             a cage.
  Source:    Resource file, puzzle 317, Viakhirev v Alekhine. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L428]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 84 · the bishop checks on c3 `[C8 L437]`

```text
  Position:  White: Kb4, Qe1, Ra1, Bs c5, d3, Nb3, pawns a2, c2, e6. Black:
             Ke8, Qb2, Rc8, Bg7, Ng3, pawns a6, b5, f7, g6, h7. Black to move.
  Line:      1...Bc3+ 2.Qxc3 a5+.
  Idea:      Bc3+ created a weakness (c3). Qxc3 a5+ won the queen. The king
             was in a cage.
  Source:    Resource file, puzzle 359, End of Kramnik king hunt. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L437]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 85 · the rook checks on g3 `[C8 L444]`

```text
  Position:  White: Kf3, Qd6, Rs c1, h1, Bf1, Nf2, pawns a2, b4, c4, e5, h4.
             Black: Ke8, Qb6, Rs a8, g8, Bc8, Nf4, pawns a7, c6, d7, e6, f5,
             h7. Black to move.
  Line:      1...Rg3+ 2.Kxg3 Qe3+ 3.Kh2 Qxf2+ 4.Bg2 Qxg2++.
  Idea:      Rg3+ created a weakness (g3). Kxg3 Qe3+ Kh2 Qxf2+ Bg2 Qxg2++
             mated. The king was in a cage.
  Source:    Resource file, puzzle 390, Kuznetsov v Bachich. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L444]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 86 · the bishop checks on g3 `[C8 L456]`

```text
  Position:  White: Kh2, Qf7, Rc1, Bg2, pawns a4, b3, d7, g3, h3. Black: Kh8,
             Qd8, Re8, Be5, pawns a5, d4, e2, f5, g6, h7. Black to move.
  Line:      1...Bxg3+ 2.Kxg3 Qg5+ 3.Kh2 Qf4+ 4.Kg1 Qxc1+.
  Idea:      Bxg3+ created a weakness (g3). Kxg3 Qg5+ Kh2 Qf4+ Kg1 Qxc1+
             mated. The king was in a cage.
  Source:    Resource file, puzzle 451, Atlas v Almasi. FEN and line checked
             with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L456]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 87 · the bishop checks on d5 `[C8 L457]`

```text
  Position:  White: Kg1, Qe5, Bs b2, g2, pawns a2, b3, c5, d6, f2, g4. Black:
             Kf7, Qf8, Rd8, Bd3, pawns a7, b7, c6, g6. White to move.
  Line:      1.Bd5+ cxd5 2.Qxd5+ Ke8 3.Qe6+ Qe7 4.Qxe7.
  Idea:      Bd5+ created a weakness (d5). cxd5 Qxd5+ Ke8 Qe6+ Qe7 Qxe7 mated.
             The king was in a cage.
  Source:    Resource file, puzzle 457, Karpov v Malaniuk. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L457]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 88 · the rook checks on g8 `[C8 L465]`

```text
  Position:  White: Kc1, Qg4, Rs d1, g7, Bd4, pawns b2, b3, c2, f2, f5, f6,
             h2. Black: Kh8, Qa5, Rs a8, e8, Bs d7, f8, pawns a6, b4, d6, f7,
             h6. White to move.
  Line:      1.Rg8+ Kh7 2.Qg6+ fxg6 3.fxg6+ Kxg8 4.f7++.
  Idea:      Rg8+ created a weakness (g8). Kh7 Qg6+ fxg6 fxg6+ Kxg8 f7++
             mated. The king was in a cage.
  Source:    Resource file, puzzle 506, Stean v Schneider (variation). FEN and
             line checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L465]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).

## Where each part comes from

- `[C5 L49]` Lecture on checks and checks, 12/9/2026. The examples are level 9 puzzles; the lecture's position is not in the files.
- `[C5 L180]` Lecture on choosing the best check, 12/9/2026. The examples are level 9 and level 7 puzzles; the lecture's games are not in the files.
- `[C8 L35]` Transcript: the lecture on choosing between the knight checks on f7 and g6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10543 and 10557). Each FEN and each line was run through python-chess.
- `[C8 L36]` Transcript: the lecture on the rook check on e6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10579 and 10545). Each FEN and each line was run through python-chess.
- `[C8 L39]` Transcript: the lecture on the knight checks on f3 and e2, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10553 and 10562). Each FEN and each line was run through python-chess.
- `[C8 L43]` Transcript: the lecture on the single rook check on h3, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1384 and 9072). Each FEN and each line was run through python-chess.
- `[C8 L55]` Transcript: the lecture on the checks on f7 and f8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10576 and 10587). Each FEN and each line was run through python-chess.
- `[C8 L57]` Transcript: the lecture on the checks on f5 and the other check, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 9097 and 184). Each FEN and each line was run through python-chess.
- `[C8 L59]` Transcript: the lecture on the single rook check on h1, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 14088 and 679). Each FEN and each line was run through python-chess.
- `[C8 L77]` Transcript: the lecture on the checks on g6 and a8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1695 and 14323). Each FEN and each line was run through python-chess.
- `[C8 L82]` Transcript: the lecture on the check on f8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 2045 and 14155). Each FEN and each line was run through python-chess.
- `[C8 L88]` Transcript: the lecture on the knight check on g4, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1389, first used in L56. Example 2 repeats puzzle 1349, first used in L54.
- `[C8 L90]` Transcript: the lecture on the checks on g3, g2, g1 and the capture on h3, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9097, first used in L57. Example 2 repeats puzzle 632, first used in L74.
- `[C8 L101]` Transcript: the lecture on the knight capture on f7 and the rook check on g8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9097, first used in L57. Example 2 repeats puzzle 617, first used in L72.
- `[C8 L106]` Transcript: the lecture on the checks on b5, b7, b6 and the capture on b6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1432, first used in L62. Example 2 repeats puzzle 10559, first used in L56.
- `[C8 L108]` Transcript: the lecture on the queen check on d8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14379, first used in L73. Example 2 repeats puzzle 617, first used in L72.
- `[C8 L116]` Transcript: the lecture on the checks on g7 and the capture on f7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9097, first used in L57. Example 2 repeats puzzle 10559, first used in L56.
- `[C8 L117]` Transcript: the lecture on the queen check on f1 and the bishop check on b5, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9006, first used in L51. Example 2 repeats puzzle 10555, first used in L52.
- `[C8 L129]` Transcript: the lecture on the check that wins the queen, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9097, first used in L57. Example 2 repeats puzzle 14011, first used in L73.
- `[C8 L139]` Transcript: the lecture on the bishop capture on c7 and the knight checks, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9097, first used in L57. Example 2 repeats puzzle 632, first used in L74.
- `[C8 L167]` Transcript: the lecture on the checks on f7, g6 and g8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1432, first used in L62. Example 2 repeats puzzle 10555, first used in L52.
- `[C8 L170]` Transcript: the lecture on the checks on f1, h2 and g3, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14155, first used in L82. Example 2 repeats puzzle 14379, first used in L73.
- `[C8 L175]` Transcript: the lecture on the queen capture on a7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 10555, first used in L52. Example 2 repeats puzzle 14040, first used in L81.
- `[C8 L190]` Transcript: the lecture on the rook check on h8 and the queen checks on h5 and h4, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 14379, first used in L73.
- `[C8 L195]` Transcript: the lecture on the checks on d4, e5, f6, h7 and f8, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 10538, first used in L52.
- `[C8 L199]` Transcript: the lecture on the bishop capture on g6 and the queen check on h7, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 1432, first used in L62.
- `[C8 L228]` Transcript: the lecture on the knight check on f7 and the rook check on g8, sent 10.12.2026. No board image came with this lecture, so Example 1 repeats puzzle 14155, first used in L82, and Example 2 repeats puzzle 1389, first used in L56.
- `[C8 L233]` Transcript: the lecture on the queen checks on g4, g5 and g6 and the rook check on f8, sent 10.12.2026. No board image came with this lecture, so Example 1 repeats puzzle 1432, first used in L62, and Example 2 repeats puzzle 10538, first used in L52.
- `[C8 L237]` Transcript: the lecture on the several knight checks on f6 and the queen check on g4 and g8, sent 10.12.2026. The user gave puzzle id 672. That position was checked and does not fit the lecture, so the two examples below are checked examples of the same method.
- `[C8 L244]` Transcript: the lecture on the rook check on c1, the knight check on f3 that frees the g-file and the knight mate on f2, sent 10.12.2026. The user gave puzzle id 704. That position was checked and does not fit the lecture, so the two examples below are checked examples of the same method.
- `[C8 L247]` Transcript: the lecture on the many queen checks, the rook check on e8 and the mate on d7, sent 10.12.2026. The user gave puzzle id 712, and Example 1 is that puzzle.
- `[C8 L264]` Transcript: the lecture on rook g8 check, the queen check on g8 and the mate on d8, sent 10.12.2026. The user gave puzzle id 1284, and Example 1 is that puzzle.
- `[C8 L267]` Transcript: the lecture on bishop f7, the queen on h6 and the pawn on d7, sent 10.12.2026. The user gave puzzle id 1293, and Example 1 is that puzzle.
- `[C8 L279]` Transcript: the lecture on the pawn on h6, rook e8 and queen h8, sent 10.12.2026. The user gave puzzle id 1384, and Example 1 is that puzzle.
- `[C8 L284]` Transcript: the lecture on bishop f7, the killer square and the win of the queen, sent 10.12.2026. The user gave puzzle id 1437, and Example 1 is that puzzle.
- `[C8 L286]` Transcript: the lecture on rook e8 check, knight e6 fork and the seventh rank, sent 10.12.2026. The user gave puzzle id 1481, and Example 1 is that puzzle.
- `[C8 L291]` Transcript: the lecture on queen h1, knight g1 and rook h1 mate, sent 10.12.2026. The user gave puzzle id 1522, and Example 1 is that puzzle.
- `[C8 L292]` Transcript: the lecture on knight f1, smothered mate and knight g3, sent 10.12.2026. The user gave puzzle id 1527, and Example 1 is that puzzle.
- `[C8 L296]` Transcript: the lecture on queen takes h6, bishop takes h6 and rook h7 mate, sent 10.12.2026. The user gave puzzle id 1565, and Example 1 is that puzzle.
- `[C8 L302]` Transcript: the lecture on rook h8 check, queen h7 mate and the more effective move order, sent 10.12.2026. The user gave puzzle id 1619, and Example 1 is that puzzle.
- `[C8 L303]` Transcript: the lecture on queen h7 check, king f8 and rook g8 mate, sent 10.12.2026. The user gave puzzle id 1627, and Example 1 is that puzzle.
- `[C8 L304]` Transcript: the lecture on queen takes b8, knight b6 mate and the efficient check, sent 10.12.2026. The user gave puzzle id 1645, and Example 1 is that puzzle.
- `[C8 L308]` Transcript: the lecture on rook h6 check, queen h8 and queen h5 mate, sent 10.12.2026. The user gave puzzle id 1837, and Example 1 is that puzzle.
- `[C8 L312]` Transcript: the lecture on rook h1 check, queen h3 and knight g3, sent 10.12.2026. The user gave puzzle id 2036, and Example 1 is that puzzle.
- `[C8 L318]` Transcript: the lecture on knight d6, queen e8 and knight f7, sent 10.12.2026. The user gave puzzle id 9014, and Example 1 is that puzzle.
- `[C8 L322]` Transcript: the lecture on queen d7, knight f7 mate and knight c6 alternate, sent 10.12.2026. The user gave puzzle id 10540, and Example 1 is that puzzle.
- `[C8 L326]` Transcript: the lecture on queen h5, gxh5 and rook h4 mate, sent 10.12.2026. The user gave puzzle id 10550, and Example 1 is that puzzle.
- `[C8 L333]` Transcript: the lecture on queen e7, knight f7 and the smothered mate, sent 10.12.2026. The user gave puzzle id 10557, and Example 1 is that puzzle.
- `[C8 L339]` Transcript: the lecture on pawn g5, square clearance and knight g4 mate, sent 10.12.2026. The user gave puzzle id 10587, and Example 1 is that puzzle.
- `[C8 L346]` Transcript: the lecture on queen a8, bouncy roads of attack and the diagonal, sent 10.12.2026. The user gave puzzle id 14011, and Example 1 is that puzzle.
- `[C8 L349]` Transcript: the lecture on queen a5, if only and queen e5, sent 10.12.2026. The user gave puzzle id 14052, and Example 1 is that puzzle.
- `[C8 L362]` Transcript: the lecture on bishop c4, discernment and rook e8, sent 10.12.2026. The user gave puzzle id 47, and Example 1 is that puzzle.
- `[C8 L368]` Transcript: the lecture on pawn g4, g5 and knight f6 mate, sent 10.12.2026. The user gave puzzle id 67, and Example 1 is that puzzle.
- `[C8 L370]` Transcript: the lecture on rook h8, queen h7 and the h file, sent 10.12.2026. The user gave puzzle id 84, and Example 1 is that puzzle.
- `[C8 L373]` Transcript: the lecture on rook e7, queen takes e7 and queen f7 mate, sent 10.12.2026. The user gave puzzle id 111, and Example 1 is that puzzle.
- `[C8 L376]` Transcript: the lecture on bishop g5, knight f7 and the queen, sent 10.12.2026. The user gave puzzle id 125, and Example 1 is that puzzle.
- `[C8 L378]` Transcript: the lecture on rook h4, queen h5 and the diagonal, sent 10.12.2026. The user gave puzzle id 131, and Example 1 is that puzzle.
- `[C8 L380]` Transcript: the lecture on queen e6, knight h6 and bishop h6 mate, sent 10.12.2026. The user gave puzzle id 139, and Example 1 is that puzzle.
- `[C8 L385]` Transcript: the lecture on rook g8, bishop f6 and bishop g7 mate, sent 10.12.2026. The user gave puzzle id 147, and Example 1 is that puzzle.
- `[C8 L414]` Transcript: the lecture on knight f6, rook e5 and the sacrifice, sent 10.12.2026. The user gave puzzle id 263, and Example 1 is that puzzle.
- `[C8 L422]` Transcript: the lecture on bishop b5, rook c7 and the queen, sent 10.12.2026. The user gave puzzle id 299, and Example 1 is that puzzle.
- `[C8 L428]` Transcript: the lecture on queen g2, rook g2 and the mate, sent 10.12.2026. The user gave puzzle id 317, and Example 1 is that puzzle.
- `[C8 L437]` Transcript: the lecture on bishop c3, queen c3 and the win, sent 10.12.2026. The user gave puzzle id 359, and Example 1 is that puzzle.
- `[C8 L444]` Transcript: the lecture on rook g3, queen e3 and the mate, sent 10.12.2026. The user gave puzzle id 390, and Example 1 is that puzzle.
- `[C8 L456]` Transcript: the lecture on bishop g3, queen g5 and the mate, sent 10.12.2026. The user gave puzzle id 451, and Example 1 is that puzzle.
- `[C8 L457]` Transcript: the lecture on bishop d5, queen e6 and the mate, sent 10.12.2026. The user gave puzzle id 457, and Example 1 is that puzzle.
- `[C8 L465]` Transcript: the lecture on rook g8, f pawn and the mate, sent 10.12.2026. The user gave puzzle id 506, and Example 1 is that puzzle.

