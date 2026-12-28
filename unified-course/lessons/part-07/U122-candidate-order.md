# U122 · The candidate order: checks, then captures, then threats

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U032](../part-04/U032-pin-defence.md) Defending against pins: the pinned piece defends nothing, illusory and self-pins, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U040](../part-04/U040-deflection.md) Deflection: force the defender off its duty, [U043](../part-04/U043-interference.md) Interference: put a piece in the way, [U047](../part-04/U047-counter-threat.md) The counter-threat: answer with a bigger threat, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U057](../part-04/U057-drawing-tactics.md) Saving lost games: stalemate tricks and perpetual check, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U061](../part-05/U061-mate-smothered.md) Smothered mate, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U116](U116-calc-eval-one.md) Calculation and evaluation are one skill, [U121](U121-calc-when-eval.md) Evaluate at the right moment: quiet positions and the horizon

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *spice* → [U124](U124-spices.md); *weakness of the last move* → [U125](U125-last-move.md); *common square* → [U126](U126-common-squares.md); *liberation* → [U127](U127-liberation.md); *lock* → [U128](U128-lock-king.md); *downside* → [U129](U129-downsides.md); *bishop pair* → [U144](../part-08/U144-bishop-pair.md); *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *hole* → [U155](../part-08/U155-weakness-create.md); *simplification* → [U157](../part-08/U157-exchanges-purpose.md); *initiative* → [U160](../part-08/U160-initiative.md); *passed pawn* → [U168](../part-09/U168-passed-pawns.md); *pawn majority* → [U170](../part-09/U170-majorities.md).

**Merges 32 source lessons:** C5 L17 *The Three Golden Checks*; C5 L19 *Force Every Check*; C5 L29 *Only Two Checks, And One Wins*; C5 L50 *Threats Of Mate Come First*; C5 L65 *Checks Are The Heart Of Combinations*; C5 L66 *Every Check In A Row*; C5 L71 *Captures And The Recapture Weakness*; C6 L42 *In Chaos, The Mate Threat Comes First*; C8 L11 *Check Every Check First*; C8 L12 *Captures Come Second*; C8 L13 *Look For The Major Threats*; C8 L27 *Look Past The Opponent'S Line*; C8 L33 *Check The Free Capture First*; C8 L44 *Put Every Check On The List*; C8 L50 *When There Are No Checks, Look At The Captures*; C8 L58 *Test Every Check, Even The Outrageous One*; C8 L89 *Three Checks, One Real*; C8 L103 *Make A Threat Of Mate In One*; C8 L105 *Do Not Reject The Only Check*; C8 L133 *A Major Threat Looks Through To The Mate*; C8 L171 *Even The Outrageous Check*; C8 L177 *The Major Threat Of A Mate In One*; C8 L183 *The Major Threat Beats The Counterplay*; C8 L188 *A Threat Can Be The First Move*; C8 L205 *The Checks Show You The Truth*; C8 L221 *Check The Checks Before The Captures*; C8 L262 *The Knight That Threatens Mate On G7*; C8 L285 *The Rook Move To C5*; C8 L287 *The Rook Move To C8*; C8 L297 *The Queen Move To H6*; C8 L337 *The Bishop Check On H6*; C8 L348 *The Knight Check On G5*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The three questions

1. Ask what the last move left unguarded: every move takes energy from one square and gives it to another, so one square is weaker; when his last move pulls a piece away from a square, look at that square first. Ask where two of your pieces meet: a shared square next to his king is the killer common square, the place a combination ends (when two pieces aim at one square near his king, count the sacrifices there). Ask what the position now frees: a pawn move or capture can open a file for a rook or a diagonal for a bishop (the lecture's in-effect clause); look at the file or diagonal a moved pawn opens, and past the square the move touched, since the effect on the whole board matters more than the square in front of you. A deflection imposes the weakness on him: pull a defender away and his next position has a square nobody guards. The three checks work together on one move: a capture can weaken a square, free a piece and create a common square at once. Kotov (Think Like a Grandmaster): list the candidates before you analyse one, fix them first, then examine each branch once and only once; write the candidate moves down first. Limit: the three checks say where to look, they do not prove a move; a quiet move can win with no weakness and no common square, so use them to shorten the search, not end it. `[C5 L17]`

## Checks

2. A check is the strongest forcing move, because the rules oblige him to answer it: it gives him no choice and cuts his replies most, so checks come before captures and threats. Check every check before anything else, writing every check on the board, even the ones that look silly or outrageous: a check that fails is one line you no longer have to calculate (an outrageous check costs one line of work: look at it and drop it if the answer holds, giving each rejected check a reason, not a feeling; a silly check can show the real weakness: test it, since the list is cheap and missing the winning check is expensive; the winning check is often the last on the list; when the first fails do not stop; test all three if you see three). A check that fails can still show you where the real one is. Rank the checks: the most forcing one leaves the fewest replies (count the legal replies to each and keep the one with the fewest), and the best also does something useful; do not play a check because it sounds strong. A quiet move can be stronger than a check: judge by result, not by how loud it sounds. Looking for checks trains your eye: you learn where the king's squares are and see the attack before it exists. `[C5 L19, C8 L11, C8 L44]`
3. A double check is the strongest kind: the king must move and no piece can block or take the checker; a queen far from the king often reaches it by a bounce over two squares. A sacrifice is a check when it forces the reply: if he must take, you have chosen his next move for him, and the sacrifice that leaves one reply is the cheapest win, his forced answer part of your plan; treat it as fixed and go on. Every check makes a new position: calculate the board after the check, not the board you hoped for. Many combinations are checks from the first move to the last, the path forced and visible to the end, so he has one reply at each step; the first check tells you where his king goes and every following move uses that square. Take the highest-quality check: one drives the king to a bad square and another does not; a check that also gains a tempo (driving the king and freeing your piece) is the best kind, and a check with a sacrifice is stronger still, taking material and keeping the move. `[C8 L11, C5 L19, C5 L29, C5 L65, C5 L66]`
4. Chains of checks: a chain ends in mate when each check takes a square (count the squares the king loses as the chain runs); irreversible damage comes from checks, each removing a square he can never regain; the escape squares come first, taken while the checks last; the queen is often given last, when the net is tight, one more sacrifice ending it; the pawn in front of the king is a defender, take it with a check; start with the check that drives the king to the edge and note the tempo each check gives; the last move is usually the quiet mate. Count to the end before the first check: if one check frees the king the chain is broken. Count the checks before you calculate (two checks take two lines; ten take ten; with two checks calculate both first), and ask where the check puts his king, not only what it attacks; look for the whole chain, not the first one. `[C5 L19, C5 L65, C5 L66, C5 L29]`
5. The sacrifice that leaves one reply collects: a fork after the sacrifice collects the pieces, the check bringing the knight to the square that hits both; a king hunt needs a second attacker (one piece cannot chase a king alone; the lecture's finish works because the sacrifice and the fork use different pieces); the attack ends when the material is enough, a whole piece up winning without a mate; the final mate often comes from a piece you did not move, so leave the covering pieces in place. When the sacrifice forces one reply follow it with the fork; when the king runs bring a second piece; when material is enough stop the hunt and keep the piece. `[C5 L29]`
6. Procedure: list all your checks and the square each drives the king to, choose the one that takes the most squares, follow the forced replies to the end, continue with checks while each keeps the king trapped, use the tempo each check gives to bring another piece, check the final position once more, stop when a check would free his king. Use it when his king has no square (start the chain), two checks exist (take the one covering more squares), a check frees his king (keep it in reserve), the chain ends in mate (play it), his king is near the edge (hold it there), a piece is loose (look for the check that saves it), the pawn wall stands in front (break it with a check), the queen can be given (calculate it). Write every check including sacrifices, count legal replies, keep the fewest, look once more for a better check, and if no check wins go on to the captures (if two win, take the easier to calculate). Use it when your queen and rook are near the king (write the checks), a check looks silly (look one move, then drop it), two checks win (take fewer replies), the king has one escape square (find the check that takes it). `[C5 L65, C5 L66, C8 L11]`
7. Limits: checks are not free: a check that gains nothing gives him a free move and can push your queen to a worse square; a check that pushes the king toward safety helps him and the chain ends with a lost piece (a check can be the worst move; the Immortal's checks all take squares, which is why its chain ends in mate); a check that leaves his king better placed ruins the chain: if a quiet move takes a square and a check gives one, play the quiet move; a check that gives him a square is a bad check; stop when a check would free his king; look at silly checks only to discard them: in a quiet position with no useful check the time belongs to the plan; the advice needs the position, so check every position with your own eyes before you take the rule; testing every check costs time and in a fast game the list must be short: test and drop quickly, not calculate each to the end; a check that leaves your own piece pinned is not a resource. `[C5 L19, C5 L65, C5 L66, C8 L11, C8 L44]`

## Captures

8. Captures are the second priority: they do not force a reply, so he keeps several answers; a capture is a forcing move of the second rank, he usually must recapture and his reply is nearly forced. Look first at the captures that gain most and calculate only those deeper; before the capture write his likely recapture. List your captures before your plans: a free rook is the first move to check, not the last, and the calculation must not end too early: it has to reach the last simple capture, not only the first clever idea (in the transcript game a grandmaster played Rd5 and missed Rxc7, winning a whole rook; strong players are human too). If there are no checks, the captures are the next list: look at the capture that gains most and calculate it first, even if it looks absurd (the queen capture on a6 looked absurd and won); test the biggest first; no checks does not mean no forcing move. A capture that wins material is a result too, not every game ends in mate; after the recapture look for the check that wins the piece back; a capture can be the first move of a mating net; drop the captures that lose material for nothing, with a reason. `[C5 L71, C8 L12, C8 L33, C8 L50]`
9. The effect of the capture: a capture can open a line, make a new check possible or take away the defender of a square, worth more than the piece taken (a capture opening a diagonal can be worth more than the piece); look at the effect, the square you open mattering more than the material you take. The recapture leaves a weakness: the piece that takes has left the square it guarded; the recapture square is a new opportunity (check what your pieces can do once his pawn or piece has moved there); a pawn that takes leaves holes behind it. A semi-protected piece is a target: if his queen is guarded once and attacked once a capture can undo the guard (a queen guarded once is a target; when his queen has one guard, cut it). The capture can drag a piece out to a less useful square (when a capture drags a knight, attack the square it left). Do not recapture on reflex: the recapture is the move he has prepared and sometimes a check is stronger; do not recapture until you have looked for something better (look for the check first); do not capture only to relieve tension: tension makes him calculate, which is pressure (keeping it makes him work); judge the position after the capture, not the material gained; in an endgame a pawn capture gains value, since the pawn can become a queen; count pawns only when no forcing move is left. `[C8 L12, C5 L71]`
10. Know what is legal: a move that looks possible may be forbidden and a wrong belief about legality ruins the line (a line that needs an illegal move is not a line, so check that your own move is legal before you play it); a pin saves work (the bishop on e7 cannot move at all, so no line with a bishop move exists): ask which of his pieces can move at all, drop every line needing a pinned enemy piece to move, and remember a pinned piece cannot defend the square it attacks. The check is the same at every level and the cost of missing it the same. `[C8 L33]`
11. Procedure: list the captures (and the piece that will recapture); note the squares the recapture frees or blocks and find the move that uses the new weakness; take the capture that gains most or opens the most lines, look for the check the capture makes possible; take the free capture first and check the recapture; play the line to a quiet position and judge it there; compare the capture with keeping the tension; check his best defence, then take; if the capture wins material, play it. Use it when a piece is offered (calculate the capture and the refusal; count the recapture, then take it), he has a loose piece (take it if nothing better), the position is sharp (keep the tension, do not simplify), his defender is pinned (attack what it guards), when short of time (take the free material), when his pawn recaptures (look at the hole), when the recapture is not forced (count his other replies), when you are material up (simplify). `[C5 L71, C8 L12, C8 L33, C8 L50]`
12. Limits: a capture that opens a line for him is a gift (check what the recapture frees before you take); capturing is not always right: every capture changes the position and can help the defender untangle, simplification helps the side that is worse, and the transcript warns not to capture for its own sake (the priority order says when to look at captures, not that one must be played); captures release tension and can help the defender, and a capture that wins a pawn can still lose the game if it opens a file for the opponent; "take the free material" fails when the capture is poisoned (the recapture can be a fork, pin or mate): the free rook in the example was really free and the miss was a calculation error, so check the recapture and what the capture opens before you take. `[C5 L71, C8 L12, C8 L50, C8 L33]`

## Threats

13. Checks and captures are the base, and the threat of mate is the top of the list: a mate in one or two limits his replies more than a capture does. "Major threats" is wider than "attacks": a mate in one or two, a new passed pawn, an attack on the queen (the queen costs most, and an attacked queen is not a check, so you need not move it at once). A major threat is urgent: if he ignores it the loss is a piece or the game, which is what makes the move forcing. A threat is weaker than a check: he has several answers, so one threat often becomes a chase (cat and mouse), and a threat he meets with one move is only a chase; two threats at once are much stronger and the position is usually decided: two threats beat one, always. A quiet move can make the threat, and a pin or interference can supply the missing piece; prefer the threat his pieces cannot reach and the one whose defence costs the most (a piece). The order is checks, captures, then threats, used when there are no checks; the survey comes before the list: look at his king and loose pieces first, then build it. `[C5 L50, C8 L13]`
14. A lazy shortcut finds the mate: imagine he cannot answer, then ask how you would mate him in two moves; then return to the real game, take the same path and check he has no defence against it. A smothered mate is common when the king is shut in, the knight delivering it. Mate ends the war and material only wins a battle: choose the line that ends the game (when material and mate compete, take the mate). Procedure: look at his king and loose pieces, list checks, captures, mate threats, solve the mate in two as if he had no reply, check his best defence and take the line that survives it. With no checks look for a mate threat first; when the king is boxed in look for the smothered mate; when no check works take the capture that threatens mate; when the mate needs a sacrifice, look at it twice. Ask what mate in one you could threaten, which piece can attack the queen, what passed pawn your next move could create; find the move that makes two threats, calculate the best defence to each, and if both cannot be met the position is won. Use it when his king has one defender (look for two mating threats), his queen is active (attack it and improve a piece), you have a pawn majority (make a passed pawn), your attack is slow (check whether a quiet threat is stronger than a check). `[C5 L50, C8 L13]`
15. Limits: a mate threat that fails leaves your pieces on bad squares, so count his defensive moves before you commit; a threat that can be parried with one move is only a chase and costs clock time; a threat can be met by a counter-threat so the move must still be calculated: the idea sorts the candidates, it does not prove the win. `[C5 L50, C8 L13]`

## The sting in the tail

16. A sting in the tail is a move near the end of his line that he did not see, refuting it from behind: his combination is not sound just because it exists, so examine it; the sting is often quiet (a freeing or caging move, not a check); a combination ends where he stopped looking. Take his idea seriously and play it out, find the first move in his line that is not forced, look at the position after his last planned move, ask what your pieces can do there (especially quiet moves), judge the final position, not the material in the middle, and if the tail is good for you play into the line. A material bias stops the search (a bishop with no counterpart can be worth more than its value, even more than a rook); if his line wins a pawn but gives you counterplay, the tail may be yours; be skeptical and check the end of his line, not only the start; do not accept a sacrifice because it looks forced; the last move decides. Use it when he offers a sacrifice (calculate the end, not the start), his line wins a pawn (look for your counterplay), a capture looks forced (check the position after it), you see a quiet resource (look one move further). Limit: suspicion can become paranoia: some sacrifices are simply sound, a player who looks for a sting in every line stops trusting good moves, and the search costs clock time; in a fast game the safe answer is to decline the line; check the tail, do not hunt for ghosts. `[C8 L27]`

## Model game (course 6, lecture 42)

17. Black gives the bishop pair for the c3 knight again, planning to let the bishop come to a3 and take it. 12.Nd2 is an inaccuracy (12.Bd3 was better, since ...Bxa4 then leaves the bishop loose); 12...Bxa4 wins a pawn and takes the bishop White wanted to use. White's c4 breaks open the position for the bishops and the game becomes chaotic: in chaos the forcing move wins. 29...Ra1 ties the white pieces to the back rank (30.Nf6+ does not help White); 33...Nd2 was the best move, threatening Nf1+; 35...Qg1 threatens Qh2 mate, and every check after it drives the king into the net; 41...Nxg6 holds f8, so hxg6 and fxg6 do not mate. Procedure: count the forcing moves before the quiet ones, look for a mate in one you can threaten, use the rook on the back rank to take escape squares, keep your king safe and the checks coming, and when his checks run out take the material. Use it when the position has opened and both kings are exposed, his pieces are tied to the defence of one square, and you can threaten mate in one. Limit: a mate threat is strong only while the checks last; if his king has an escape square and your queen has no second target, the forcing move is a check that loses a tempo and the quiet move was better. `[C6 L42]`

## Worked examples (course 8)

18. Lecture 58: four checks (Qb1+, Qa1+, Rb2xb2, Ra3+): the queen checks were easy to drop (nothing new appeared); the rook capture on b2 freed b1 but with no follow-up; the rook check on a3 was a sacrifice, and it won: the pawn move freed the rook to b1 and Qb1 was mate; the king that takes on a3 has left b2 and a1, the weakness of the last move, which gives the next check its point. A check that looks outrageous can be the best: test before you drop it; do not drop a check only because it loses material; a sacrifice check is cheap to calculate (few replies); a pawn move that takes a defender is a liberation. Procedure: write every check, say what the reply is and changes, drop those that change nothing, look at the square a sacrifice opens or frees, find the mate on it. Use it with many checks (test all, then order), obvious checks gaining nothing (try the sacrifice), a defender in the way (take it with a check), the king must take (look at the squares it left). Limit: a sacrifice check that fails loses the game and the replies are not always forced; this line is a forced mate; when the king has a choice of squares calculate each before giving the piece. `[C8 L58]`
19. Lecture 89: three checks (Qf2+, Qf1+, Bxf3): Qf2+ was dropped (the piece that took it was safe and nothing followed), Qf1+ for the same reason (guarded); Bxf3 was the one: it took a defender and forced the rook to take, leaving f1 weak, then Qf1+ mated: a weak check becomes the winning check after the right capture, the weak square coming from the capture. Procedure: list the checks, drop those landing on a guarded piece, look at the captures for one that takes a defender, play the forced recapture, check the now weak square, mate. Tips: a check on a guarded piece gains nothing; a capture can prepare the check you dropped; the list order is not the move order; name the weak square after the recapture. Use it when a check is refused (try the capture first), a defender holds a square (take it), the queen check failed early (look again later), the rook must recapture (look at the file). Limit: a capture preparing a check can also give the rook a better square and the weak square can be guarded again; the line is forced; if the defender has a resource the prepared check fails too. `[C8 L89]`
20. Lecture 103: the checks did nothing and neither did the captures, so the list moved to the major threats; the threat of a mate in one is the biggest, because it forces a reply: a pawn on a6 already made b7 a shared square, and the threat of mate on b7 came from it; he had no check, so he had to answer; if he took the pawn a8 became weak and the check on a8 was mate. A threat can be stronger than a check: it keeps your pieces and forces the reply. Procedure: list the checks, then the captures, then the threats; find the mate in one; check he has no check of his own; play the threat and read the reply; mate on the square it weakens. Tips: a pawn can make a shared square; a threat works only if he has no check; do not take a pawn when a mate is available. Use it when checks and captures do nothing, a pawn is near the king (look at the squares it takes), he has no check (make the threat), the reply weakens a square (mate there). Limit: a threat gives him a free move when he has a check of his own and the mate in one may not exist; check that first for the defender. `[C8 L103]`
21. Lecture 105: only one check existed, and it looked like it lost the queen; calculated anyway: Black had to take or block, and the block lost the queen at once; the capture created two spices (a weakness of the last move and an open diagonal); the position already had a lock on the king, so the mate was near, and the bishop check on g6 mated. Do not reject a check because it looks bad: follow it one move; a check that loses the queen can still mate; a block usually loses at once. Procedure: play the check and list the replies, play each including the worst-looking, name the square the reply weakens, look for the mate on it, confirm. Use it when only one check exists, it offers the queen (count the replies), the king is caged (the mate is near), the block loses (the capture is safe). Limit: a check that offers the queen can lose the game and the reply may be a defensive capture you did not see; the line is a forced mate; when the defender has a second reply the offer is a loss. `[C8 L105]`
22. Lecture 133: no checks existed and the captures did nothing (each left a weakness that could not be used), so the list went to the major threats, an attack on the queen counting: Qg5 attacked the knight and looked through to d8, two jobs (the queen and the mate): if the knight took, Qxd8 mated, so the move limited the replies after all; then the rook check on c7 attacked the queen and the shared square g7 was promoted from candidate to mating square (from the start the bishop looked at g7 and f8: a candidate; the forcing moves turned it into a mate). Procedure: list the checks, if none the captures; drop those whose weakness cannot be used; find the move that attacks the queen and looks through to a mating square; play it and read the reply; promote the candidate square with the next check; mate on it. Tips: a weakness you cannot use is not a weakness; an attack on the queen is a major threat; look through your pieces to the mating square; a candidate square becomes a mate when the checks arrive. Use it when no checks and useless captures (attack the queen), two of your pieces look at one square (keep it in mind), the queen must move (take the square she leaves), the candidate square is g7. Limit: a threat that is not forced gives him a free move and the queen may be defended; when the queen can move safely the threat gains only a tempo. `[C8 L133]`
23. Lecture 171: the Qg8+ check was dropped (the king took, nothing followed); the bishop check on g7 was dangerous (even a perpetual check was a check to keep in hand, the black king very exposed); the queen check on g7 did not work (the king went to g8); the pawn capture on g7 was the winner: it took the piece and opened the file, so a new check was ready on f8, and the pawn capture on f8 was mate, the pawn acting like a new queen; the outrageous check was worth the look. Procedure: list every check including bad-looking ones, drop the one giving the king a safe square, keep the dangerous check in hand for a perpetual, look for the capture that opens the file in front of the king, use the new check, mate with the piece that has just arrived. Tips: a check that looks bad can be useful; the pawn on the seventh is a new queen; a perpetual check is a result to keep in hand; the capture opening the file wins. Use it when the king takes (drop that check), a dangerous check is there (keep it in mind), a pawn can take on g7 (look at the file), the pawn reaches f8 (mate). Limit: the capture on g7 can lose the pawn for nothing if the file stays closed, and the perpetual is only half a point; the line mates at once; count the guards on the mate square. `[C8 L171]`
24. Lecture 177: the one check and the captures (Rxf8, Nxf5, one more) had no usable spice; the major threats were next, and a mate in one was ready: the rook move to a1 threatened Rxa4; so the quiet rook move was best and gave no check; Black had no good answer (if the rook moved, White played the check then took more material) and even a careless move kept a winning position, since the pin was still there and a rook could double on the file. A mate in one is a major threat and wins even without a check. Procedure: list checks and drop those with no follow-up, captures with no spice, look for a mate in one, play the quiet move that makes it, take the material the enemy gives, keep the pin and the doubling as a fallback. Tips: a quiet move can be the strongest; the enemy must answer a mate threat; a pin keeps the position safe. Use it when no check works (look for a mate in one), the mate is quiet (play it), the enemy has no good answer (take the material), the position is winning (keep it simple). Limit: a mate threat can be met by a check on your own king and the quiet move can lose a tempo; the line wins in each reply; count his checks first. `[C8 L177]`
25. Lecture 183: Qe8+ was dropped (no usable weakness; White lacked the pieces to use the back rank); the captures too (one let him take the knight and answer with a check, giving counterplay); counterplay is the reason to keep to forcing moves: you do not want him to get a check of his own. The major threat was a mate in one that also attacked the rook; he had to answer the mate, so his counterplay never came, and every defence made a weakness the checks used: a strong threat takes the initiative and he has no time. Procedure: list checks (drop those with no usable weakness), drop captures that give him a check, look for a mate in one that also attacks a piece, let him answer, use the weakness each answer makes, mate or win material. Tips: counterplay is a check of the enemy; a mate threat keeps the initiative; every defence can make a new weakness; a threat attacking a piece is stronger. Use it when your move gives him a check (look again), a mate in one is ready (play it), he defends (look at the squares left), he has no time (you are winning). Limit: the mate threat can be met by a check on your king and the attacked piece defended with tempo; the line wins in each branch; count his checks before the move. `[C8 L183]`
26. Lecture 188: the checks were short (Qh7+ and Qxg8+: the capture lost the queen, the check hit h5 with no gain) and so were the captures (Qxf6, Qxe5, Qxg5 all lost the queen for small gain), but a piece still scanned the squares around his king, a candidate killer square, part of evaluation. So a major threat was tried (an attack on the queen or a mate in one): the bishop move to g8 made the mate threat on h7 and also opened the d8 file: if the rook takes on d2 the mate on h7 ends the game, if the king takes the rook takes on d8; the same capture won material by force; the threat was the first move of the line. Procedure: list checks and drop those that lose, captures that lose, find the piece that scans the squares around the king, make the threat it allows (mate in one or attack on the queen), count his replies and find the line they open, take the material when the king must move. Tips: not every position has a good check; a threat can be stronger than a check; your own quiet move can open a line for another piece. Use it when the checks all lose (look for a threat), your bishop scans the king's squares, he has one good reply (count it first), the line wins material (play it). Limit: a mate threat loses a tempo when he can guard the mate square; this line wins material by force; check he cannot both stop the mate and keep the material. `[C8 L188]`
27. Lecture 205: several checks (Rd8+, Qg7+, Qf8+, Qf6+, Qxh7+): none won, but one told a truth: Qf8+ would be mate if the black queen on e7 did not guard f8 (the value of checking all the checks: a check that looks silly can show the real weakness; write the condition down, ask what is missing for it to be mate; "if only this piece were not there" is a clue, not a waste). So the checks were put aside and a major threat played: Rd7, attacking the queen: if the queen takes on d7 the square f8 is free and the queen mates there; if the queen goes to e8, Qf6+ comes, the king goes to g8 and the rook takes on d8, the queen lost; the threat against the queen won, and the failed checks gave the idea. Procedure: list every check even silly ones, ask what is missing for mate, write that condition down, look for a major threat that makes it true, play the move that attacks the queen, use the square the enemy had to leave. Tips: a threat on the queen always needs an answer; keep the notes from the lines that failed. Use it when your checks all fail (read them for the truth), one piece guards the mate square (attack it), the queen must leave its post (mate next), the queen has many squares (win material instead). Limit: the mate needs the queen to leave e8 or take on d7; here the queen has many squares so the win is material, not mate; count the queen's escapes before you call the position mate. `[C8 L205]`
28. Lecture 221: only one check, Qxe1+, was tested first, before the captures; the order was right: the check made a position where he had no good answer; after it the captures were listed and Nxf5 was the one: overwhelming: if the enemy queen moved away Rxe1 was mate; if the queen took the knight the same idea came again with another piece; he had to give a knight to guard e1, and White took the queen and was a piece up with the exchange in hand. The capture on f5 first was not as clear (he had a check solving the e1 problem), so the check first was the clearer win. Procedure: list the checks before the captures, test the only check first even when small, then list the captures, take the capture he cannot answer without giving material, look at the square your pieces attack (he must guard it), compare with the other order and take the clearer win. Tips: the order of the list changes the result; a check may be small and still the clearest win; one guarded square can make a whole position lost; compare both orders. Use it when only one check exists (play it first in your head), the enemy must guard one square (attack it twice), the capture first leaves a defence (keep the check first), the clearer line is the one with fewer answers. Limit: the board image could not be matched to the spoken line (the lecture's squares are empty and two kings are drawn in the same light colour), so no example is taken; the method is what it teaches. `[C8 L221]`
29. Lecture 262: the checks (Qxg6+, Qg7+, Qh8+) were dropped (they threw away the queen and the spice and freed his king), the captures on d8 and a6 too (no exploitable weakness); the knight on d4 was the real move: Nf5 threatened mate in one with Qg7 (Ne6 the other candidate); Nf5 was chosen because it promised liberation: if the pawn took, the g-file opened and Qg5+ became a new check; after the pawn took, the queen checked on g5, the king went to f8 and the rook on h6 threatened mate on h8; his Qc6+ delayed the mate but the reply took the queen and the position stayed winning. Procedure: list checks and drop those that free the king, captures with no exploitable spice, look for a major threat of mate in one, prefer the one that also liberates a line, follow the forced reply and find the new check, treat his counter-check as a delay, not a refutation. Tips: a threat of mate in one is a major threat, not only a check; a move that threatens mate and frees a line has two spices; a check giving the king escape squares costs you the attack. Use it when the queen scans a mating square (look for the quiet move that threatens it), a pawn blocks your mating file (make it take), he has a check in reply (count whether it changes the result), two knight moves threaten the same mate (choose the one with liberation). Limit: a threat of mate in one fails when he can answer it with a move that does not change the position; if no liberation follows the threat is only noise and the capture or quiet improving move is better. `[C8 L262]`
30. Lectures 285, 287, 297, 337, 348 (major threats tapping a downside): a downside (weak back row, a pin, a cage) can be the basis of a major threat, and the opponent's downsides, not your own ideas, drive the calculation; a major threat can be stronger than a check. 285: Rc5 is not a check but a major threat to the rook on c7: if dxc5, Qd1# mates (weak back row); if Rxd7, Rc1#; list his downsides, find a move that taps into it, check his replies, judge the final position; use it when he has a weak back row, your rook can reach a square threatening a rook, his king has no air, and no check or capture wins. 287: a major threat is a mate in one or two or an attack on the queen; Rc8 taps a subtle downside: the queen is pinned to the rook on c8; if Qxc8, Ne7+ Rxe7 Qxc8 wins material; an outside passed pawn plus material makes the evaluation favourable; list checks and captures (none with spice), look for downsides, play Rc8, follow Qxc8 Ne7+ Rxe7 Qxc8, evaluate; use it when a rook can reach the pinned square and you have a passed pawn. 297: Qh6 is not a check but a major threat (mate in one on h7): if Qxb1+, Kh2 Rg8 Qxh7+ Kxh7 Rh4# mates; the king is in a cage and the opponent has no good defence; losing a rook can be worth it to keep the threat; the cage makes it work; verify every reply loses. 337: Bh6 Kxh6 Qh8+ mates: Bh6 is a major threat (mate in one), Qh8+ the final blow, the king in a cage with the checks forced, the opponent resigned; prefer the major threat over the check and check every reply is forced. 348: Ng5 Kg8 (Rd8 Rxd6) Ne4 wins material: Ng5 is a major threat setting up Ne4 and Rxd6, a knight setting up two threats at once, the king in a cage and the threat forced; Kg8 is forced, Ne4 wins material, Rd8 loses to Rxd6; list checks and captures (none convincing), play Ng5, follow, verify the gain. Limit for all five: a major threat only works if the downside is real and exploitable and he cannot defend (both threats): if he can cover the back row, move the queen or king, block or move the king, or has air, the threat loses force and spends time, and a check or capture is better; each lecture's second example shows a threat that looked strong but the opponent had air or escaped. `[C8 L285, C8 L287, C8 L297, C8 L337, C8 L348]`

## Examples

### Example 1 · The rook clears the file `[C5 L17]`

```text
  Position:  White Kh1, Qg5, Rf4, Bf6, pawns e5 d4 c3 g3 c2 h2. Black Kh7,
             Qf8, Ra8, Ng6, pawns c7 f7 b6 e6 d5 a3. White to move.
             FEN r4q2/2p2p1k/1p2pBn1/3pP1Q1/3P1R2/p1P3P1/2P4P/7K
  Line:      1.Rh4+ Nxh4 2.Qh5+ and Black resigned; if 2...Qh6 then 3.Qxf7+
             mates.
  Idea:      The rook takes the knight with it, so h5 becomes a shared square
             for the queen and the bishop.
  Source:    "Soviet champion beaten", level 5 file, puzzle 131.
```

### Example 2 · The pawn screen goes `[C5 L17]`

```text
  Position:  White Kg1, Qh3, Ra1, Rf1, Bg6, Bd2, Nf7, pawns d4 c3 e3 a2 b2
             g2 h2. Black Kg8, Qc6, Ra8, Rf8, Bb7, Be7, Nd7, pawns a7 g7 b6
             e6 h6 c5 d5. White to move.
             FEN r4rk1/pb1nbNp1/1pq1p1Bp/2pp4/3P4/2P1P2Q/PP1B2PP/R4RK1
  Line:      1.Nxh6+ gxh6 2.Qxh6 Rxf1+ 3.Rxf1 Nf8 4.Bf7 mate (or 3...Nf6
             4.Rxf6).
  Idea:      The knight removes the pawn in front of the king, and the queen
             arrives on the square that pawn held.
  Source:    "Paper thin defences", level 5 file, puzzle 165.
```

### Example 3 · Five checks to the end `[C5 L19]`

```text
  Position:  White Kh1, Qh6, Rg1, Rg3, Bd3, Nf3, pawns g7 f5 a2 f2 h2.
             Black Kg8, Qd6, Rd8, Rf7, Bb6, Na5, pawns h7 a7 c5 e5 b4. White
             to move.
             FEN 3r2k1/p4rPp/1b1q3Q/n1p1pP2/1p6/3B1NR1/P4P1P/6RK
  Line:      1.Qxh7+ Kxh7 2.f6+ Kg8 3.Bh7+ Kxh7 4.Rh3+ Kg8 5.Rh8 mate.
  Idea:      Every move is a check and every move takes a square; the king
             has nowhere left at the end.
  Source:    "Must be a quick finish here??", level 7 file, puzzle 41.
```

### Example 4 · Seven checks in a row `[C5 L19]`

```text
  Position:  White Kh2, Qc2, Rf1, Rf7, Bh3, pawns e5 a4 g3. Black Kh6, Qd5,
             Rh8, Rd4, Ng6, pawns a7 b6 c4. White to move.
             FEN 7r/p4R2/1p4nk/3qP3/P1pr4/6PB/2Q4K/5R2
  Line:      1.Qxg6+ Kxg6 2.R1f6+ Kg5 3.Rf5+ Kg6 4.R7f6+ Kh7 5.Rh5+ Kg7
             6.Rg5+ Kh7 7.Bf5 mate.
  Idea:      The king never gets a free move, so the checks do all the work.
  Source:    "Mating net", level 7 file, puzzle 124.
```

### Example 5 · The rook goes to e8 `[C5 L29]`

```text
  Position:  White Kh1, Qe2, Rd1, Re1, Bf2, Ne4, pawns f3 a2 b2 g2 h2.
             Black Kf7, Qd8, Rb8, Bd7, Bg7, Nc8, Ne8, pawns h7 a6 g6 b5.
             White to move.
             FEN 1rnqn3/3b1kbp/p5p1/1p6/4N3/5P2/PP2QBPP/3RR2K
  Line:      1.Ng5+ Kg8 2.Rxd7 Qxd7 3.Qxe8+ Qxe8 4.Rxe8+ Bf8 5.Bc5, and
             Black is lost.
  Idea:      One check brings the king back, and the rest is a series of
             captures on the e-file.
  Source:    "Attacking the exposed king", level 7 file, puzzle 161.
```

### Example 6 · The king is pulled down the board `[C5 L29]`

```text
  Position:  White Kg2, Qd2, Ra1, Re1, Be3, Be2, Nf3, pawns b4 d4 a3 g3 f2
             h2. Black Kh7, Qd5, Ra8, Rf6, Bb7, Bc7, Nc6, pawns f7 a6 g6 h6
             b5 c4. Black to move.
             FEN r7/1bb2p1k/p1n2rpp/1p1q4/1PpP4/P3BNP1/3QBPKP/R3R3
  Line:      1...Rxf3 2.Bxf3 Qxf3+ 3.Kxf3 Nxd4+ 4.Kg4 Bc8+ 5.Kh4 Nf3 mate.
  Idea:      Each check pulls the king one square further, and a second piece
             joins before the mate.
  Source:    "Mini king-hunt", level 7 file, puzzle 126.
```

### Example 7 · The bishop goes to f6 `[C5 L50]`

```text
  Position:  White Be5, Qh5, Ra1, Rf1, Kh1, pawns c4 b3 a2 f2 g2 h2. Black
             Rb8, Rf8, Kg8, Qc7, Bc5, pawns f7 g7 a6 c6 d6 e6. White to
             move.
             FEN 1r3rk1/2q2pp1/p1ppp3/2b1B2Q/2P5/1P6/P4PPP/R4R1K
  Line:      1.Bf6 gxf6 2.f4 Rfe8 3.Qh6 e5 4.Rf3 exf4 5.Rh3 and mates.
  Idea:      The bishop sacrifice opens the h-file, and the rook arrives on h3
             with the threat of mate.
  Source:    "Surprise resource in a simple position", level 9 file, puzzle
             229.
```

### Example 8 · The queen takes on f8 `[C5 L50]`

```text
  Position:  White Rb7, Qg7, Nd4, Ke1, pawns c6 e5 h5 g4 a2 c2. Black Kc8,
             Rf8, Nb6, Qa3, pawns a7 f7 e6 g5 c3. White to move.
             FEN 2k2r2/pR3pQ1/1nP1p3/4P1pP/3N2P1/q1p5/P1P5/4K3
  Line:      1.Qxf8+ Qxf8 2.Nb5 Qc5 3.Nd6+ Kd8 4.c7+ Qxc7 5.Rxc7 Kxc7 6.h6
             and the h-pawn queens.
  Idea:      The queen sacrifice draws the queen to f8, and the h-pawn wins the
             race in the endgame.
  Source:    "Leko v Radjabov", level 9 file, puzzle 433.
```

### Example 9 · The rook takes on g3 `[C5 L65]`

```text
  Position:  White Qd4, Kf3, Rb1, Rh1, pawns a5 b4 f4 e3 g3. Black Kg8, Re6,
             Qf5, Rg4, pawns g7 a6 c6 b5 d5. Black to move.
             FEN 6k1/6p1/p1p1r3/Pp1p1q2/1P1Q1Pr1/4PKP1/8/1R5R
  Line:      1...Rxg3+ 2.Kxg3 Rg6+ 3.Kf2 Qc2+ 4.Kf3 Qg2 mate.
  Idea:      Each check drives the king to a worse square, and the queen
             arrives on g2 while the rook holds the file.
  Source:    "Major piece breakthrough", level 5 file, puzzle 211.
```

### Example 10 · The pawn goes to g4 `[C5 L65]`

```text
  Position:  White Qb5, Ne5, Kh3, pawns f4 a3 g3 b2 h2. Black Qa6, Kh5, Rc2,
             pawns a7 b7 g6 h6 f5. White to move.
             FEN 8/pp6/q5pp/1Q2Np1k/5P2/P5PK/1Pr4P/8
  Line:      1.g4+ fxg4+ 2.Nxg4+ g5 3.Qe8+ Qg6 4.Nf6 mate.
  Idea:      Every move is a check, and the pawn move opens the file that the
             queen needs for the last check.
  Source:    "Never resign a won position (12)", level 5 file, puzzle 67.
```

### Example 11 · The knight takes on f7 `[C5 L66]`

```text
  Position:  White Bf6, Ng5, Qh4, Bd3, Ra1, Rf1, Kg1, pawns e5 a2 f2 g2 h2.
             Black Ra8, Re8, Bf8, Kg8, Bd7, Na5, Qc3, pawns a7 b7 f7 e6 g6
             h6. White to move.
             FEN r3rbk1/pp1b1p2/4pBpp/n3P1N1/7Q/2qB4/P4PPP/R4RK1
  Line:      1.Nxf7 Kxf7 2.Bxg6+ Kg8 3.Bf7+ Kxf7 4.Qh5+ Kg8 5.Qg6+ Bg7
             6.Qxg7 mate.
  Idea:      The knight sacrifice pulls the king to f7, and every bishop and
             queen check uses the squares the knight has opened.
  Source:    "Basto v Alcaraz", level 5 file, puzzle 144.
```

### Example 12 · The queen goes to e6 `[C5 L66]`

```text
  Position:  White Ng4, Qb3, Be3, Rb1, Rd1, Kg1, pawns c5 d4 a3 c3 h3 g2.
             Black Rd8, Ke8, Nd7, Bh7, Qa6, Rf5, pawns a7 b7 g7 c6 f6 e4 h4.
             White to move.
             FEN 3rk3/pp1n2pb/q1p2p2/2P2r2/3Pp1Np/PQP1B2P/6P1/1R1R2K1
  Line:      1.Qe6+ Kf8 2.Nh6 gxh6 3.Bxh6 mate.
  Idea:      The queen check drives the king to f8, and the knight sacrifice
             opens the h-file so the bishop mates on h6.
  Source:    "Mueller v Van Weersel", level 5 file, puzzle 139.
```

### Example 13 · The bishop takes on h3 `[C5 L71]`

```text
  Position:  White Nc3, Ra2, Bb2, Qg2, Kh2, Rf1, pawns c4 e4 a3 b3 d3 g3 h3.
             Black Ra8, Kg8, Ba7, Qd7, Be6, Nf6, pawns b7 g7 h7 c6 d6 a5 e5.
             Black to move.
             FEN r5k1/bp1q2pp/2ppbn2/p3p3/2P1P3/PPNP2PP/RB4QK/5R2
  Line:      1...Bxh3 2.Qxh3 Ng4+ 3.Kg2 Ne3+ 4.Kh2 Nxf1+ 5.Qxf1 Rf8 6.Qe1
             Rf2+ 7.Qxf2 Bxf2 and Black wins.
  Idea:      The capture on h3 drags the queen there, and each knight check wins
             another piece.
  Source:    "Unpleasant surprise for white", level 5 file, puzzle 214.
```

### Example 14 · The rook takes on h2 `[C5 L71]`

```text
  Position:  White Rb6, Nc5, Ra1, Qe1, Bf1, Kg1, pawns a4 d4 e3 g3 h2. Black
             Ra7, Kg7, Nf6, Rh6, Qf5, Bf3, pawns f7 d5 g5 e4. Black to move.
             FEN 8/r4pk1/1R3n1r/2Np1qp1/P2Pp3/4PbP1/7P/R3QBK1
  Line:      1...Rxh2 2.Kxh2 Qh7+ 3.Bh3 Ng4+ 4.Kg1 Qxh3 and the mate on h1
             follows.
  Idea:      The capture on h2 pulls the king out, and the queen and knight
             then take the h-file squares one by one.
  Source:    "Martinsen v Pluemer", level 5 file, puzzle 137.
```

### Example 15 · the back rank ties him down `[C6 L42]`

```text
  Position:  Tolush-Botvinnik, 23rd Moscow Championship 1943, after 29...Ra1.
             White has the king on g1, the queen on g3, the rooks on d4 and
             e1, the bishops on c1 and f3, the knight on e4, and pawns on d5,
             f2, g2 and h4. Black has the king on g8, the queen on c2, the
             rooks on a1 and e8, the bishop on f5, the knights on c4 and g6,
             and pawns on b6, f7, g7 and h7. White to move.
  Line:      30.Nf6+ gxf6 31.Rxe8+ Kg7 32.h5 Rxc1+ 33.Kh2 Qb1.
  Idea:      White wins the exchange, but the rook on a1 and the queen on b1
             make the threats. The lecture says the exchange does not help
             White.
  Source:    "middlegame planning games.pgn", game 118, moves as in the file.
```

### Example 16 · every check drives the king `[C6 L42]`

```text
  Position:  Tolush-Botvinnik, after 35...Qg1. White has the king on g3, the
             queen on b8, the rooks on d4 and e8, the bishop on f3, and pawns
             on d5, f2, g2 and h5. Black has the king on g7, the queen on g1,
             the rook on h1, the bishop on f5, the knights on c4 and g6, and
             pawns on b6, f6, f7 and h7. White to move.
  Line:      36.Rg8+ Kh6 37.Bg4 Qh2+ 38.Kf3 Nce5+ 39.Ke2 Bxg4+.
  Idea:      Every check drives the white king into the open. The queen on g1
             threatens Qh2 mate, and the knights and the bishop join the
             attack.
  Source:    "middlegame planning games.pgn", game 118, moves as in the file.
```

### Example 17 · Every move a check `[C8 L11]`

```text
  Position:  White: Kh2, Qh4, Rg3, Bh5, pawns a2, b2, c3, e4, g2, h3, d6.
             Black: Kh7, Qb6, Rg7, Rg8, pawns a6, b5, c4, e5, g5. White to
             move.
  Line:      1.Bg6+ Kxg6 2.Qxg5+ Kf7 3.Qe7#. The bishop is given on the first
             move, and the queen gives the last two checks alone.
  Idea:      All three white moves are checks, and the first one is the move
             that most players would reject. A king with few squares can be
             chased by checks even after a piece is gone.
  Source:    Resource file, puzzle 9008, Alekhine-Meck 1925. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 18 · Two knights, three checks `[C8 L11]`

```text
  Position:  White: Kg1, Qb1, Re1, Ng3, Ne4, pawns c5, g2, h2. Black: Kg6,
             Qd7, Rf8, Ba8, Nd5, pawns c6, g5, h6. White to move.
  Line:      1.Nf6+ Kxf6 2.Nh5+ Kf7 3.Qh7#. The first knight is taken, the
             second one checks, and the queen mates along the long diagonal.
  Idea:      The checks come from the pieces that look least dangerous. Both
             knights are given or offered, and the queen is the piece that
             mates. List the checks from every piece, not only the queen.
  Source:    Resource file, puzzle 670, Petrosian-Stein 1960. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 19 · The capture that opened the h-file `[C8 L12]`

```text
  Position:  White: Ke1, Qd1, Ra1, Rh1, Bb2, Bd3, Nb1, Ng5, pawns a2, b3, c2,
             d2, e3, f4, g2, h4. Black: Kg8, Qd8, Ra8, Rf8, Be7, Bc8, Nb8,
             Nh5, pawns a7, b7, c5, d5, e6, f7, g6, h7. White to move.
  Line:      1.Qxh5 Bxg5 2.Qxh7+ Kxh7 3.hxg5+ Kg8 4.Rh8#. The queen takes a
             knight, is given, and the rook mates on the file that the queen
             opened.
  Idea:      The first move is a capture, and it gains a knight. The point is
             the open h-file, not the knight: the h-pawn and the rook use it
             two moves later. Look at what the capture opens.
  Source:    Resource file, puzzle 1105, Cook-Mueller 1906. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 20 · Two captures, one mate `[C8 L12]`

```text
  Position:  White: Kg1, Qh5, Rf1, Ng5, Nf6, pawns c4, d5, f2, g2, h3.
             Black: Kh8, Qb8, Ra2, Rf8, Na4, pawns d6, f7, g7, h6. White to
             move.
  Line:      1.Qxf7 Rxf2 2.Qg8+ Rxg8 3.Nf7#. White takes on f7, black takes on
             f2, and the queen is given for the mate on f7.
  Idea:      Both sides capture, and the captures are not the point. The mate
             is on f7, the square White took on the first move. A capture can
             also be the first step of a mating net.
  Source:    Resource file, puzzle 1266, Hebden-Pichon 1990. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 21 · The pawn that pulled the defender `[C8 L13]`

```text
  Position:  White: Kh2, Qd2, Ra8, Rh8, pawns b2, e5, f4, g4, h3. Black: Kg6,
             Qe4, Rb4, Rb7, pawns d5, e6, f7, g7, h6. White to move.
  Line:      1.f5+ exf5 2.Qxh6+ gxh6 3.Rag8#. The pawn check pulls the e6
             pawn to f5, the queen is given for the g-pawn, and the second
             rook mates.
  Idea:      The first move is a pawn check, and its job is to make the mate
             threat work. Giving the queen takes the last defender of g8
             away. A threat that pulls a defender off its square is worth more
             than a check that does not.
  Source:    Resource file, puzzle 909, Bernstein-Kotov 1946. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 22 · Two sacrifices for one square `[C8 L13]`

```text
  Position:  White: Kg1, Qf2, Rf1, Rg6, Bc1, Bc2, pawns b4, c3, d5, g2, h3.
             Black: Kg8, Qc7, Rb8, Rf8, Bd7, Nb7, Ng7, pawns b5, c4, e5, g4.
             White to move.
  Line:      1.Rxg7+ Kxg7 2.Bh6+ Kxh6 3.Qh4+ Kg7 4.Qh7#. The rook and the
             bishop are both given, and the queen mates on h7 with the bishop
             on c2 as its guard.
  Idea:      The king is pulled out and then pushed back, and every move is
             forced. The bishop on c2 protects the mating square, so the
             queen can stand next to the king. Look for the guard before you
             give the pieces.
  Source:    Resource file, puzzle 1422, Nunn-Short 1986. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 23 · The rook given on f7 `[C8 L27]`

```text
  Position:  White: Kh1, Qh5, Rg1, Rf4, Ng5, pawns a4, b3, h4. Black: Kh8,
             Qe5, Rd3, Rd7, Ng6, pawns a6, b6, h7. White to move.
  Line:      1.Rf8+ Kg7 2.Rf7+ Rxf7 3.Qxh7+ Kf8 4.Qxf7#. The rook is given on
             f7, and the queen takes on h7 and then on f7.
  Idea:      The material count stops at the rook and says Black is fine. The
             sting is two moves later: the queen reaches f7 and mates. Play the
             line to its end before you judge the sacrifice.
  Source:    Resource file, puzzle 154, Gonzalez-Pazos 2001. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 24 · Nine moves after the sacrifice `[C8 L27]`

```text
  Position:  White: Kg1, Qe4, Rc6, Rh6, Nf4, pawns a2, b2, e2, f2, g3, h2.
             Black: Ke7, Qd8, Re5, Rb8, Bc7, Bc8, pawns a5, b5, d4, f7. White
             to move.
  Line:      1.Ng6+ fxg6 2.Rh7+ Kf8 3.Qxg6 Rf5 4.Qg7+ Ke8 5.Rh8+ Rf8 6.Rxf8#.
             The knight is given on g6, and the attack runs on for five more
             moves.
  Idea:      Black takes the knight and wins material, and the tail is mate.
             The line is long and every move is a check. A calculation that
             stops at the sacrifice never sees the last move.
  Source:    Resource file, puzzle 816, Kasparov-Gavrikov 1981. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 25 · The rook that was free `[C8 L33]`

```text
  Position:  White: Kh2, Rd7, Nd4, pawns a2, b3. Black: Kf7, Rc7, Be7, pawns
             a7, g6, h7. White to move.
  Line:      1.Rxc7 wins a rook. The bishop on e7 cannot recapture, and it
             cannot move at all: the rook on d7 pins it to the king on f7. In
             the game White played 1.Rd5?? and gave the win away.
  Idea:      The capture is simple and the recapture does not exist. The pinned
             bishop has no legal move, so no line with ...Bd6 exists. Count the
             free piece before the plan, and check which pieces can move.
  Source:    The lecture's own position, sent 10.12.2026, from Ebralidze-
             Ragozin, Tbilisi 1937. FEN checked with python-chess; the bishop
             on e7 has no legal move.
```

### Example 26 · The queen that could be attacked `[C8 L33]`

```text
  Position:  White: Ke1, Qg3, Ra1, Rh1, Bb2, Be2, Nb1, Nh7, pawns a2, b3, c2,
             d2, e5, f4, g2, h2. Black: Ke8, Qd8, Ra8, Rh8, Bh4, Bd7, Nb6,
             Nc6, pawns a7, b7, c5, d5, e6, f5, g7. White to move.
  Line:      1.Bh5+ Ke7 2.Qxh4+ g5 3.Qxg5#. The bishop goes to h5 with check,
             the queen takes the bishop on h4, and the mate comes on g5.
  Idea:      The black bishop on h4 attacks the white queen, and White ignores
             it. A piece that is attacked is not always a piece in danger. Check
             the checks first, and the attacked piece often takes care of
             itself.
  Source:    Resource file, puzzle 1524, Repkova-Vlkovic 2007. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 27 · Three checks on the eighth rank `[C8 L44]`

```text
  Position:  White: Kg1, Qb5, Rf7, pawns a2, b2, e6, g2, h2. Black: Kd8, Rc7,
             Re8, Be7, pawns a7, c5, d4, h4, h6. White to move.
  Line:      1.Qb8+ Rc8 2.Qd6+ Bxd6 3.Rd7#. The queen checks on b8, the rook
             blocks, and the queen gives herself on d6.
  Idea:      Three checks, and the first two exist to pull the defenders onto
             the squares the rook needs. Each one is tested and kept for a
             reason.
  Source:    Resource file, puzzle 10457, Krush-Stefanova 2004. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 28 · The queen on h4 `[C8 L44]`

```text
  Position:  White: Kg1, Qg3, Re1, Bc3, Ng6, pawns a3, b4, c4, g2, h2. Black:
             Kh6, Qd6, Ra8, Re8, Bc6, pawns a7, b7, c7, h7. White to move.
  Line:      1.Qh4+ Kxg6 2.Qg4+ Kf7 3.Qg7#. The queen checks on h4, the king
             takes the knight, and the queen mates on g7.
  Idea:      Each check drives the king to a worse square, and the last one
             mates. The first check is not the mate, and it is still the move
             that wins.
  Source:    Resource file, puzzle 8999, Krasenkow-Nikolenko 1994. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 29 · The knight takes on e6 `[C8 L50]`

```text
  Position:  White: Kb1, Qb4, Rd1, Rh1, Bd3, Nd4, pawns a2, b2, c2, e5, f4,
             g2, h4. Black: Ke8, Qc7, Rc8, Rd8, Bc6, Nd7, pawns a6, b5, d5,
             e6, f7, g7, h6. White to move.
  Line:      1.Nxe6 fxe6 2.Bg6#. The knight takes on e6, the pawn takes it, and
             the bishop mates on g6.
  Idea:      The capture opens the diagonal for the bishop, and the recapture is
             forced. The capture is not only material. It is the first move of
             the mate.
  Source:    Resource file, puzzle 4414, Spraggett-Khedkar 2004. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 30 · The queen takes on h7 `[C8 L50]`

```text
  Position:  White: Kh3, Qh4, Rf1, Rg4, Nf5, pawns e4, f7, g5. Black: Kg6, Qd7,
             Rd2, Rc8, Bf8, pawns a7, c2, d6, e5, h7. White to move.
  Line:      1.Qxh7+ Kxh7 2.g6+ Kh8 3.Rh4+ Bh6 4.Rxh6#. The queen takes on h7
             and is taken, and the pawn and both rooks finish the mate.
  Idea:      The capture starts a forced mate, so the material does not matter.
             The pawn on g6 takes the squares, and the rooks use the h-file.
  Source:    Resource file, puzzle 10418, Anderssen-NN 1866. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 31 · The queen on f2 `[C8 L58]`

```text
  Position:  White: Kg1, Qf3, Rd1, Be6, pawns e3, f4, g5, h3. Black: Kh4, Ra8,
             Rh8, Bc3, pawns a2, b4, d2, f5, g6, h7. White to move.
  Line:      1.Qf2+ Kxh3 2.Qf3+ Kh4 3.Kg2 a1=Q 4.Qh3#. The queen checks on f2,
             the king takes on h3, and the queen mates on h3.
  Idea:      The king is pulled to h3 by the captures, and the mate comes when
             it returns. Black even makes a new queen, and the mate arrives
             first. Every check on the list must be tested.
  Source:    Resource file, puzzle 667, Mohr-Bratovic 2002. FEN and line checked
             with python-chess; mate confirmed.
```

### Example 32 · The bishop on b5 `[C8 L58]`

```text
  Position:  White: Kh2, Qg5, Rh4, Bf1, pawns e5, g2, h3. Black: Ke8, Qc7, Ra3,
             Bd5, pawns a4, e6, f7. White to move.
  Line:      1.Bb5+ Bc6 2.Bxc6+ Qxc6 3.Rh8+ Kd7 4.Qd8#. The bishop checks on
             b5, gives itself for the block, and the rook checks on h8.
  Idea:      Four moves and three checks, and the first one is a piece offer.
             The mate on d8 comes from the queen, after the checks have taken
             the squares.
  Source:    Resource file, puzzle 10426, Ashley-Arnett 1993. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 1 - The Queen On B3 `[C8 L89]` is the same position and line as U031 Example 49 ([U031](../part-04/U031-pin-exploit.md)).
### Example 33 · The knight on f3 `[C8 L89]`

```text
  Position:  White: Kh1, Qe6, Rd1, Rf7, Bh4, Ne5, pawns a4, b2, g2, h2. Black:
             Kh6, Qc8, Rd6, Re8, Nb4, Nd5, pawns a5, c5, e7, g6, h5. White to
             move.
  Line:      1.Nf3 Rxe6 2.Bg5#. The knight goes to f3, the rook takes the queen
             on e6, and the bishop mates on g5.
  Idea:      The quiet knight move is the only check-like move on the list, and
             it takes a square from the king. The bishop mates on g5.
  Source:    Resource file, puzzle 10576, Kaidanov-Petit 1991; first used in
             L55. FEN and line checked with python-chess; mate confirmed.
```

- Example 1 - The Bishop On C5 `[C8 L103]` is the same position and line as U054 Example 26 ([U054](../part-04/U054-quiet-move.md)).
### Example 34 · The rook on f1 `[C8 L103]`

```text
  Position:  White: Kh1, Qh4, Rc1, Bh5, Ng6, pawns a2, c5, d6, g2, h2. Black:
             Kd8, Qb2, Ra8, Bf6, Bc8, Na6, pawns a7, b7, d7, e4, e6. White to
             move.
  Line:      1.Rf1 Nc7 2.Rxf6 Qc1+ 3.Rf1+ Qg5 4.Qxg5+ Ke8 5.Qe7#. The rook
             goes to f1 and takes the bishop, and the queen mates on e7.
  Idea:      The quiet rook move threatens the bishop and the king at once,
             and the queen mates on e7 after the checks. A threat that keeps
             the pieces is the point.
  Source:    Resource file, puzzle 14155, Gormally-Zeidler 1999; first used in
             L82. FEN and line checked with python-chess; mate confirmed.
```

### Example 35 · The pawn on g5 `[C8 L105]`

```text
  Position:  White: Ke3, Rc7, Bc2, Ne5, pawns a2, f4, g4, h2. Black: Kf6, Rc8,
             Bd5, Nd6, pawns a4, e6, g6, h6. White to move.
  Line:      1.g5+ hxg5 2.Ng4#. The pawn checks on g5, the pawn takes it, and
             the knight mates on g4.
  Idea:      The only check is a pawn check, and it mates after the recapture.
             The square the pawn left is the mating square.
  Source:    Resource file, puzzle 10587, Karpov-Bidjukova 1997; first used in
             L55. FEN and line checked with python-chess; mate confirmed.
```

### Example 36 · The queen on f7 `[C8 L105]`

```text
  Position:  White: Kg1, Qh5, Rc1, Re1, Bd3, Ne5, pawns a3, b2, d4, f2, g2, g3.
             Black: Kg8, Qd6, Rc8, Rd8, Bf6, Bb7, Nc7, pawns a7, b5, e6, g7,
             h6. White to move.
  Line:      1.Qf7+ Kh8 2.Ng6+ Kh7 3.Ne7+ Be4 4.Bxe4+ Kh8 5.Qg6 Bxe7
             6.Qh7#. The queen checks on f7, and the mate comes on h7.
  Idea:      The queen check offers her to the king, and the knight takes the
             squares instead. The mate is on the square the king cannot use.
  Source:    Resource file, puzzle 14040, Hodgson-Trevelman 1995; first used in
             L81. FEN and line checked with python-chess; mate confirmed.
```

### Example 37 · The queen on b4 `[C8 L133]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check attacks the defender and opens the diagonal for the mate.
             One move does the work of a threat and a check.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996; first used in
             L57. FEN and line checked with python-chess; mate confirmed.
```

### Example 38 · The queen on b3 `[C8 L133]`

```text
  Position:  White: Kh2, Qg3, Re7, Nh6, pawns f2, g2, h3. Black: Kh8, Qa4, Re8,
             Nh5, pawns a5, b4, g7, h7. White to move.
  Line:      1.Qb3 Qxb3 2.Rxe8+ Qg8 3.Rxg8#. The queen offers herself on b3,
             the queen takes, and the rook mates on g8.
  Idea:      The queen offer attacks the defender and takes her off the line,
             and the rook mates. The candidate square becomes a mate.
  Source:    Resource file, puzzle 1432, Nunn-Miroslaw 1987; first used in L62.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 39 · The rook on h7 `[C8 L171]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The capture in front of the king opens the file, and the last mate
             comes from a pawn. Even the pawn is a mating piece.
  Source:    Resource file, puzzle 6695, Neiman-Miles 1975; first used in L76.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 40 · The queen on b4 `[C8 L171]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The pawn capture on c6 keeps the check and takes a square from the
             king. The mate is on h4.
  Source:    Resource file, puzzle 9006, Kasparov-Topalov 1999; first used in
             L51. FEN and line checked with python-chess; mate confirmed.
```

### Example 41 · The rook on g2 `[C8 L177]`

```text
  Position:  White: Kg1, Qd6, Rd1, Bg3, Nf1, pawns b5, c4, f3, g2, h2. Black:
             Kg8, Qh5, Ra2, Bb7, Ne6, pawns b6, f7, g7, h7. Black to move.
  Line:      1...Rxg2+ 2.Kxg2 Qxf3+ 3.Kh3 Qh5+ 4.Bh4 Ng5+ 5.Kg3 Qf3#. The rook
             takes on g2 and is taken, and the queen mates on f3.
  Idea:      The rook move is a threat on the king, and every reply is taken
             away one by one. The mate is on f3.
  Source:    Resource file, puzzle 617, Dearing-Kunte 1999; first used in L72.
             FEN and line checked with python-chess; mate confirmed.
```

- Example 2 - The Rook On G3 `[C8 L177]` is the same position and line as U054 Example 28 ([U054](../part-04/U054-quiet-move.md)).
### Example 42 · The queen on f7 `[C8 L183]`

```text
  Position:  White: Kg1, Qh5, Rc1, Re1, Bd3, Ne5, pawns a3, b2, d4, f2, g2, g3.
             Black: Kg8, Qd6, Rc8, Rd8, Bf6, Bb7, Nc7, pawns a7, b5, e6, g7,
             h6. White to move.
  Line:      1.Qf7+ Kh8 2.Ng6+ Kh7 3.Ne7+ Be4 4.Bxe4+ Kh8 5.Qg6 Bxe7
             6.Qh7#. The queen checks on f7, the knight comes in, and the queen
             mates on h7.
  Idea:      The checks keep the initiative, so Black never gets a check of his
             own. The mate is on h7.
  Source:    Resource file, puzzle 14040, Hodgson-Trevelman 1995; first used in
             L81. FEN and line checked with python-chess; mate confirmed.
```

### Example 43 · The queen on b4 `[C8 L183]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      Every move is a check, so the enemy never has a move of their own.
             The mate is on h4.
  Source:    Resource file, puzzle 10555, Short-Spassky 1993; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

- Example 1 - The Queen Check On A8 `[C8 L188]` is the same position and line as U031 Example 48 ([U031](../part-04/U031-pin-exploit.md)).
### Example 44 · The rook goes to f1 `[C8 L188]`

```text
  Position:  White: Kh1, Qh4, Rc1, Bh5, Ng6, pawns a2, c5, d6, g2, h2. Black:
             Kd8, Qb2, Ra8, Bf6, Bc8, Na6, pawns a7, b7, d7, e4, e6. White to
             move.
  Line:      1.Rf1 Nc7 2.Rxf6 Qc1+ 3.Rf1+ Qg5 4.Qxg5+ Ke8 5.Qe7#. The rook
             goes to f1, the knight moves, and the queen mates on e7.
  Idea:      The first move is quiet and makes a threat on a loose piece. The
             enemy must answer it, and the queen mates on e7.
  Source:    Resource file, puzzle 14155, Gormally-Zeidler 1999; first used in
             L82. FEN and line checked with python-chess; mate confirmed.
```

### Example 45 · The rook goes to d7 `[C8 L205]`

```text
  Position:  White: Kh1, Rd1, Qh6, pawns a4, b2, c2, e4, h2. Black: Kh8, Qe7,
             Ra7, pawns a6, b7, e5, f7, g4, h7. White to move.
  Line:      1.Rd7 Qe8 2.Qf6+ Kg8 3.Rd8 Qxd8 4.Qxd8+ Kg7. The rook attacks
             the queen, and the queen checks on f6.
  Idea:      The queen on e7 guards f8, so the queen check on f8 was only a
             dream. The rook attack on d7 forces the queen away, the check on
             f6 takes the killer square, and the rook takes on d8. The queen is
             won.
  Source:    Transcript position, board image sent 10.12.2026. FEN and line
             checked with python-chess.
```

- Example 2 - The Bishop On D6 `[C8 L205]` is the same position and line as U023 Example 30 ([U023](../part-03/U023-loose-pieces.md)).
- Example 1 - The Bishop On D6 `[C8 L221]` is the same position and line as U023 Example 30 ([U023](../part-03/U023-loose-pieces.md)).
- Example 2 - The Queen On B3 `[C8 L221]` is the same position and line as U031 Example 49 ([U031](../part-04/U031-pin-exploit.md)).
### Example 46 · The knight on f5 `[C8 L262]`

```text
  Position:  White: Kg2, Qf6, Rd6, Nd4, pawns a2, b4, c5, e3, f2, g3. Black:
             Kg8, Qe8, Re7, Nd8, pawns a6, b7, f7, g6, h5. White to move.
  Line:      1.Nf5 gxf5 2.Qg5+ Kf8 3.Rh6. The knight threatens mate on g7.
             The pawn takes and opens the g-file, the queen checks on g5, the
             king goes to f8, and the rook threatens mate on h8. If black
             checks on c6, the rook takes it and the queen takes on f5.
  Idea:      The knight move did two jobs: it threatened mate and it made the
             pawn take. The queen could not do that alone. Threaten mate with
             the move that also frees a line.
  Source:    Resource file, puzzle id 1141, Lautier v Sokolov, Linares. FEN
             and line checked with python-chess; the moves are legal and the
             position is winning.
```

- Example 2 - The Queen On B3 `[C8 L262]` is the same position and line as U031 Example 55 ([U031](../part-04/U031-pin-exploit.md)).
### Example 47 · the rook moves to c5 `[C8 L285]`

```text
  Position:  White: Kg1, Qb7, Rc7, pawns a2, b2, d4, e3, f2, g2, h2. Black:
             Kh7, Qd7, Rd5, pawns a7, e6, f5, g7, h6. Black to move.
  Line:      1...Rc5.
  Idea:      Rc5 was a major threat based on the weak back row. dxc5 lost to
             Qd1# and Rxd7 lost to Rc1#. The downside drove the calculation
             and found a move no check could.
  Source:    Resource file, puzzle 1477, Surprise rook move. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L285]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 48 · the rook moves to c8 `[C8 L287]`

```text
  Position:  White: Kg1, Qa6, Rc1, Bd2, Nd5, pawns a4, b2, e4, f2, g2, h3.
             Black: Kg8, Qb8, Rb7, Bg7, Ne8, pawns d4, e5, f7, g6, h7. White
             to move.
  Line:      1.Rc8 Qxc8 2.Ne7+ Rxe7 3.Qxc8.
  Idea:      Checks and captures had no spice, but the queen was pinned to the
             rook on c8. Rc8 tapped that downside: Qxc8 lost to Ne7+ Rxe7
             Qxc8. The material plus the outside passed pawn made the
             evaluation favorable.
  Source:    Resource file, puzzle 1484, Unzicker vs Sanchez. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L287]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 49 · the queen moves to h6 `[C8 L297]`

```text
  Position:  White: Kh1, Qg5, Rs b1, f4, pawns b2, c4, e4, f6, g2, h3. Black:
             Kh8, Qc2, Rs a8, f8, pawns a6, c5, d6, f7, g6, h7. White to move.
  Line:      1.Qh6 Qxb1+ 2.Kh2 Rg8 3.Qxh7+ Kxh7 4.Rh4#.
  Idea:      Qh6 threatened mate in one on h7. Qxb1+ lost to Kh2 Rg8 Qxh7+
             Kxh7 Rh4#. The king was in a cage, so the major threat was
             stronger than any check.
  Source:    Resource file, puzzle 1567, Bronstein vs Keres. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L297]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 50 · the bishop checks on h6 `[C8 L337]`

```text
  Position:  White: Kg1, Qf6, Bg5, pawns f2, g2, h4. Black: Kh7, Qd7, Bd5,
             pawns a7, b5, e6, f7, g6, h5. White to move.
  Line:      1.Bh6 Kxh6 2.Qh8#.
  Idea:      Bh6 threatened mate in one. Kxh6 Qh8# mated. The king was in a
             cage.
  Source:    Resource file, puzzle 10566, Danielian vs Brodsky. FEN and line
             checked with python-chess; mate confirmed.
```

- Example 2 - The Queen On B3 `[C8 L337]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).
### Example 51 · the knight checks on g5 `[C8 L348]`

```text
  Position:  White: Kg1, Rd3, Ne6, pawns a3, b4, e3, f2, g2, h2. Black: Kh8,
             Rd7, Nd6, pawns a6, b7, c6, e5, g7, h7. White to move.
  Line:      1.Ng5 Kg8 2.Ne4.
  Idea:      Ng5 set up two threats (Ne4 and Rxd6). Kg8 Ne4 won material. Rd8
             lost to Rxd6. The king was in a cage.
  Source:    Resource file, puzzle 14041, Hodgson vs Shaw. FEN and line
             checked with python-chess; the moves are legal.
```

- Example 2 - The Queen On B3 `[C8 L348]` is the same position and line as U031 Example 57 ([U031](../part-04/U031-pin-exploit.md)).

## Where each part comes from

- `[C5 L17]` Lecture on the three checks used during calculation, 12/9/2026. Point 7 is Kotov's rule (Think Like a Grandmaster, 1971); the positions come from the level 5 file.
- `[C5 L19]` Lecture on Anderssen's Immortal Game (London, 1851; quoted in Blade Runner), 12/9/2026. The game is not in the puzzle files; both examples are level 7 puzzles that use the same method.
- `[C5 L29]` Lecture on Petrosian against Spassky, 12/9/2026. The position is not in the puzzle files; both examples are level 7 puzzles with a short list of checks.
- `[C5 L50]` Lecture on the order of forcing moves, 12/9/2026. The examples are level 9 puzzles; the lecture's position is not in the files.
- `[C5 L65]` Lecture on checks as the engine of a combination, 12/9/2026. The examples are level 5 puzzles; the lecture's games are not in the files.
- `[C5 L66]` Lecture on a combination made only of checks, 12/9/2026. The examples are level 5 puzzles; the lecture's game is not in the files.
- `[C5 L71]` Lecture on captures, 12/9/2026. The examples are level 5 puzzles; the lecture's positions are not in the files.
- `[C6 L42]` Lecture 2 of the middle game planning course. The game is game 118 of "middlegame planning games.pgn", Tolush-Botvinnik, 23rd Moscow Championship 1943; the lecture says 1943 23rd Moscow Championship. Both examples use it.
- `[C8 L11]` Transcript: the lecture on checking all checks, sent 10.12.2026. Its example (bishop h7, rook f8, bishop takes d5, then queen d8) is described with spoken moves and no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 9008 and 670). Each FEN and each line was run through python-chess.
- `[C8 L12]` Transcript: the lecture on checking all captures, sent 10.12.2026. Its example (queen takes f2, then knight g3, rook h6 and rook h1 mate) has no position in the transcript, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1105 and 1266). Each FEN and each line was run through python-chess.
- `[C8 L13]` Transcript: the lecture on checking all major threats, sent 10.12.2026. Its three examples (rook a8 and queen takes f7; the interference on f8; a queen on g8) are described with spoken moves and no positions, so they are not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 909 and 1422). Each FEN and each line was run through python-chess.
- `[C8 L27]` Transcript: the lecture on stings in the tail, sent 10.12.2026. Its game, Fischer-Byrne, US Championship 1963, is described in spoken moves with no position, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 154 and 816). Each FEN and each line was run through python-chess.
- `[C8 L33]` Transcript: the lecture on a grandmaster's miscalculation, sent 10.12.2026. Its position is the one in the transcript, and it is also puzzle 183 in the resource file chesscalculaitoncourse-exercises.pgn.txt (Ebralidze-Ragozin, Tbilisi 1937). The FEN was checked with python-chess: the bishop on e7 is pinned and has no legal move. The second example is puzzle 1524 from the same file, and its line was run through python-chess.
- `[C8 L44]` Transcript: the lecture on three checks, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10457 and 8999). Each FEN and each line was run through python-chess.
- `[C8 L50]` Transcript: the lecture with no checks and the queen capture on a6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 4414 and 10418). Each FEN and each line was run through python-chess.
- `[C8 L58]` Transcript: the lecture on the four checks on b1, a1, b2 and a3, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 667 and 10426). Each FEN and each line was run through python-chess.
- `[C8 L89]` Transcript: the lecture on the checks on f2, f1 and the capture on f3, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1432, first used in L62. Example 2 repeats puzzle 10576, first used in L55.
- `[C8 L103]` Transcript: the lecture on the threat of a mate in one, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 6695, first used in L76. Example 2 repeats puzzle 14155, first used in L82.
- `[C8 L105]` Transcript: the lecture on the only check, the queen capture on e6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 10587, first used in L55. Example 2 repeats puzzle 14040, first used in L81.
- `[C8 L133]` Transcript: the lecture on the queen move to g5, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 9097, first used in L57. Example 2 repeats puzzle 1432, first used in L62.
- `[C8 L171]` Transcript: the lecture on the checks on g8, g7 and the pawn capture on g7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 6695, first used in L76. Example 2 repeats puzzle 9006, first used in L51.
- `[C8 L177]` Transcript: the lecture on the rook move to a1, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 617, first used in L72. Example 2 repeats puzzle 632, first used in L74.
- `[C8 L183]` Transcript: the lecture on the queen check on e8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14040, first used in L81. Example 2 repeats puzzle 10555, first used in L52.
- `[C8 L188]` Transcript: the lecture on the bishop move to g8 and the mate threat on h7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14011, first used in L73. Example 2 repeats puzzle 14155, first used in L82.
- `[C8 L205]` Transcript: the lecture on the checks on d8, g7, f8 and f6 and the rook move to d7, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 14379, first used in L73.
- `[C8 L221]` Transcript: the lecture on the queen capture on e1 and the knight capture on f5, sent 10.12.2026. The board image sent with it could not be matched to the spoken line, so no example is taken from it: see CONTRARY. Example 1 repeats puzzle 14379, first used in L73. Example 2 repeats puzzle 1432, first used in L62.
- `[C8 L262]` Transcript: the lecture on the threat of mate in one, sent 10.12.2026. The user gave puzzle id 1141, and Example 1 is that puzzle.
- `[C8 L285]` Transcript: the lecture on the weak back row, the major threat on c5 and the opponent's downsides, sent 10.12.2026. The user gave puzzle id 1477, and Example 1 is that puzzle.
- `[C8 L287]` Transcript: the lecture on major threats, rook c8 and the downside on c8, sent 10.12.2026. The user gave puzzle id 1484, and Example 1 is that puzzle.
- `[C8 L297]` Transcript: the lecture on queen h6, major threat mate in one and queen takes h7, sent 10.12.2026. The user gave puzzle id 1567, and Example 1 is that puzzle.
- `[C8 L337]` Transcript: the lecture on bishop h6, queen h8 and the major threat, sent 10.12.2026. The user gave puzzle id 10566, and Example 1 is that puzzle.
- `[C8 L348]` Transcript: the lecture on knight g5, major threat and knight e4, sent 10.12.2026. The user gave puzzle id 14041, and Example 1 is that puzzle.

