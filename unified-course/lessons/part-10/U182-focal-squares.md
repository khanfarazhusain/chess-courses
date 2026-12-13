# U182 · Focal squares: build them, count them, cash them

*Part 10: Attack and defence*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](../part-04/U026-what-tactic.md) What a tactic is, and why tactics decide games, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U029](../part-04/U029-pawn-fork.md) The pawn fork, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U032](../part-04/U032-pin-defence.md) Defending against pins: the pinned piece defends nothing, illusory and self-pins, [U034](../part-04/U034-skewer.md) The skewer, [U040](../part-04/U040-deflection.md) Deflection: force the defender off its duty, [U042](../part-04/U042-overload.md) The overloaded defender, [U047](../part-04/U047-counter-threat.md) The counter-threat: answer with a bigger threat, [U051](../part-04/U051-back-rank.md) The back rank, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U097](../part-06/U097-principles-first.md) Why principles come before memorisation, and how the rules are shortcuts, [U099](../part-06/U099-development.md) Development: what it really means and the development race, [U100](../part-06/U100-centre.md) The centre: occupy it or control it from a distance, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U107](../part-06/U107-king-centre-punish.md) When he does not castle: keep his king in the centre and hunt it, [U116](../part-07/U116-calc-eval-one.md) Calculation and evaluation are one skill, [U130](../part-07/U130-targets-first.md) Targets before moves; dream the final position first, [U142](../part-08/U142-outposts.md) Outposts: the knight's permanent home, [U145](../part-08/U145-bad-bishop.md) Good and bad bishops: the bishop rule, [U148](../part-08/U148-rook-files.md) Rooks on open and semi-open files; batteries; doubling, [U149](../part-08/U149-seventh-rank.md) The seventh rank, [U150](../part-08/U150-rook-lift.md) Rook lifts and rook pivots, [U154](../part-08/U154-prophylaxis.md) Prophylaxis: stop his plan before yours, [U155](../part-08/U155-weakness-create.md) Weaknesses: only exploitable ones count, and how to create them, [U156](../part-08/U156-two-weaknesses.md) The principle of two weaknesses, [U160](../part-08/U160-initiative.md) The initiative and tempo, [U161](../part-09/U161-pawn-structure.md) Pawn structure: the backbone, [U166](../part-09/U166-isolated-pawn.md) The isolated pawn and the IQP, [U167](../part-09/U167-backward-pawn.md) Backward pawns and holes, [U168](../part-09/U168-passed-pawns.md) Passed pawns: push them, stop them, blockade them, [U172](../part-09/U172-pawn-breaks.md) Pawn breaks: name the break you can play, [U181](U181-attack-prepare.md) Preparing the attack: weaknesses, pieces and the centre

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *luft* → [U197](U197-luft.md); *transition* → [U207](../part-12/U207-transitions.md).

**Merges 4 source lessons:** C7 L5 *Into Room Two: Focal Squares*; C7 L5X *Forming Focal Squares In Detail*; C7 L5Y *His Focal Square: Spot It And Defend It*; C7 RC *Rules C. Room Two: The Middle Game*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## What a focal square is and how to count it (course 7, L5 and L5X; rules card)

1. A FOCAL SQUARE IS A SQUARE THAT TWO OR MORE OF YOUR PIECES ATTACK. Pick one before you start an attack, and name it out loud (RC: create a focal square; name it before you attack it). Say the square out loud in your own game: the name keeps the team together. How to build one, and how to hold two at once, is the whole of L5X. `[C7 L5, C7 RC]`
2. COUNT THE ATTACKERS AND THE DEFENDERS ON THAT SQUARE EVERY MOVE: three attackers against two defenders wins, two against two wins nothing yet (RC: count before every capture). Count your attackers against his real defenders. Count only real defenders: a piece that is pinned, or tied to the defence of a mate, is not a defender (a pinned piece cannot defend a second time; count it as half a defender). Count his king as a defender only when it can really recapture; a king that must stay on g8 defends less than it looks. Subtract pinned and overloaded pieces. `[C7 L5, C7 RC, C7 L5X]`
3. THE SHORT VERSION (MEMORIZE THIS): EVERY MOVE OF THE ATTACK MUST ADD A NEW ATTACKER. Do not replace an old attacker with a new one; the count must go up (RC: replace nothing). Pick a square next to his king that you can hit twice and add one new attacker every move. If the count is not higher, remove a defender instead of adding. `[C7 L5, C7 RC, C7 L5X]`
4. Two attackers is a candidate, three is an attack, four is a mate net. The least valuable attacker goes first and the queen goes last (rule 19): send the least valuable attacker first; add pressure to a pinned piece with the least valuable piece available, the pawn first, the queen last. A knight on g5 is worth more than a rook in the corner: it touches two focal squares in one move. On an open board, equal counts are not a target, they are a trade. `[C7 L5X, C7 L5, C7 RC]`
5. THE BEST FOCAL SQUARES ARE NEXT TO THE ENEMY KING: f7, h7 and g7. A focal square on the king makes a mate; a focal square on a pawn wins the pawn. Not every focal square is near a king (see the weak-pawn focal square below). `[C7 L5]`
6. A FOCAL SQUARE THAT IS DEFENDED IS STILL A SUCCESS: the defenders are tied to the square and cannot attack you back. If the opponent defends the square, keep the pieces there; the defense costs him every move. A tied-down opponent is a success: a defended focal square that keeps his pieces passive is worth as much as a pawn. `[C7 L5, C7 RC]`
7. WHEN THE DIRECT WAY IS SLOW, CHANGE THE MOVE ORDER: take first, then arrive on the focal square with a check or with a gain of a tempo. When your attack needs speed, put the second piece on the focal square with check rather than on a quiet square. `[C7 L5]`
8. TWO ENEMY PIECES WITH ONE FILE BETWEEN THEM ARE A PAWN FORK CUE: look at the square between them and at the pawn that can reach it, and the focal square appears by itself. `[C7 L5]`
9. Process (L5): look at the enemy camp and pick the square next to the king or the square of a weak pawn; count your attackers and his defenders on that square; add one new attacker with a move that also does something else (a check, a threat, a capture); count again, and when your attackers outnumber his defenders, cash in. Before the sacrifice, look at his checks and captures. Then play it. `[C7 L5]`
10. Use: when your opponent leaves a knight or a bishop undefended near his king, look for the square that both it and the king touch. When you have three attackers and he has two defenders, do not look for a better plan. Take. `[C7 L5]`
11. Limit: the count lies when one of your attackers is pinned or can be deflected, and it lies when the defenders include a king that can step away. Against a king that has no cover, a direct check often wins before the team is complete, so do not build a focal square when a mate in one is on the board. The count is a map, not the terrain: a pinned attacker, an overloaded defender, or a king that cannot leave all change the number, and sometimes a simple check or capture wins before the square is complete (L5 contrary). Build the square when the position is quiet; do not build it while a tactic is on the board. Reading the square he builds against you is the other half of the job, and it is L5Y. `[C7 L5, C7 L5X]`

## Five mistakes, four tests (course 7, L5X)

12. WHY YOU COULD NOT FORM ONE: Most players who cannot form a focal square make one of five mistakes; fix the mistake and the square appears. (1) YOU COUNTED SQUARES YOUR PIECES ONLY "SEE": a bishop on c4 looks at f7, but a piece that cannot safely go there is not an attacker; an attacker is a piece that can move onto the square, or capture on it, next move. (2) YOU CALLED ONE ATTACKER A FOCAL SQUARE: one piece is a look, not an attack; two attackers make a candidate, three make a threat. (3) YOU REPLACED AN ATTACKER INSTEAD OF ADDING ONE: if the new move takes one of your attackers off the square and puts another there, the count did not go up (rule 18: every move of the attack adds a new attacker). (4) YOU ATTACKED A SQUARE HE DEFENDS TWICE with only two attackers: two against two gains nothing; add a third attacker, or remove a defender with a pin, a deflection or a trade. (5) YOU STARTED BEFORE YOU WERE ALLOWED TO: attack needs the development lead and a safe king (rule 15); a focal square built in room one is a piece hanging in room one. `[C7 L5X]`
13. THE FOUR TESTS A SQUARE MUST PASS: Before you call a square a focal square, it must pass all four. IT IS WORTH TAKING: it holds a piece, a pawn, or it is a mating square next to the king; a focal square on an empty square far from the king is a daydream. TWO OF YOUR PIECES CAN REACH IT IN ONE MOVE: count moves, not wishes. IT HAS FEW REAL DEFENDERS: a pinned piece, a piece tied to mate, and a piece that must guard something bigger do not defend (rule 21). TAKING IT DOES NOT COST YOU THE INITIATIVE: if cashing in means your queen leaves the attack, the square was not ready. `[C7 L5X]`

## The four-step process and the one-minute scan (course 7, L5X)

14. THE LOOP: FIND, CONNECT, COUNT, CASH: Before every attacker, check your king, your loose pieces and his checks; if any of the three is bad, the square waits. This is L5's process made mechanical; run the same four steps every move. FIND: take each of your pieces and list the squares it attacks in his half of the board; any square on two lists is a candidate, on three it is a target. CONNECT: ask which single move puts a new piece on one of those lists; the move should also do a second job (a check, a threat, a capture or a defence); a move that only adds an attacker is slow but legal. COUNT: attackers against real defenders. CASH: when attackers outnumber defenders, take; when they do not, add one attacker or remove one defender, then count again. `[C7 L5X]`
15. THE SCAN: HOW TO FIND YOUR FIRST FOCAL SQUARE: Use it literally in your next game; it costs one minute. Look only at the enemy king and name the three squares in front of it: for a king castled short, f7, g7 and h7; for a king castled long, a7, b7 and c7; for a king in the center, the squares around it and the open files that point at it. For each square, count the pieces you have that can attack it in one move and write the number under the square. The highest number is your focal square; if two share the highest number, you have two focal squares (see below). If every square shows one or zero, you are not ready to attack: improve a piece, open a line, or castle first. When you cannot find a focal square, run the scan on f7, g7 and h7. `[C7 L5X]`
16. THE DRILL THAT MAKES IT AUTOMATIC: Drill on ten quiet positions (it trains the eye, not the memory): set up any position after both sides have castled; for each of your pieces, say the squares it attacks in the enemy half; put a coin on every square that two pieces attack; remove the coin from every square he defends twice; the coin left nearest his king is your focal square, write it down; play the move that adds one more attacker to it. Repeat until step five takes you under ten seconds. That speed is the point: a focal square must be seen, not searched. `[C7 L5X]`
17. When one square has equal counts, do not add a fourth piece; remove a defender with a pin, a deflection or a trade. `[C7 L5X]`

## Techniques that add an attacker (course 7, L5X; each technique is a way to put a new attacker on the square: learn the first four by heart, the rest are variations)

18. THE TEN TECHNIQUES THAT BUILD THEM: THE KNIGHT RING. One knight can touch two or three focal squares at once. On g5 it hits f7 and h7; on f5 it hits g7 and h6; on e5 it hits f7 and d7; on d5 it hits e7 and f6. This is the fastest way to create two focal squares with one move. Safety: the knight must be defended or untouchable. A pawn on h7 can play h6 and attack g5, so park there only when the square is guarded or the tactic works if the knight is taken. `[C7 L5X]`
19. THE BISHOP LINE. Aim a bishop at the king's ring: c4 hits f7, d3 hits h7, and a fianchetto bishop on b2 or g2 hits g7 or b7. The bishop is the cheapest long-range attacker because it never has to stand next to the target. Safety: the diagonal must stay open, and the bishop must not be tradeable for a knight without a reason (rule 72). `[C7 L5X]`
20. THE QUEEN BATTERY. The queen is the strongest attacker and the last to join (rule 19). On h5 she hits h7 up the file and f7 down the g6 diagonal. Put her behind the pieces, never in front of them. Safety: never put the queen on the same line as an enemy rook or bishop (rule 26; RC: it is safe now and it will not stay safe). A queen in front of the attack is a target, not an attacker. `[C7 L5X, C7 RC]`
21. THE PAWN LEVER. A pawn push is the cheapest way to add an attacker and open a line. f4-f5, g4-g5 and h4-h5 attack the king's cover; e4-e5 and d4-d5 do the same in the center. Safety: a pawn push leaves a square behind. Check his checks first (L12), and never push the pawn that guards your own king. `[C7 L5X]`
22. THE ROOK LIFT. A rook travels along its own ranks to join the attack: e1-e3-g3 or h3, or a1-c1-c3. It becomes the third attacker on g7 or h7. Safety: before the last rook leaves the first rank, give your king air (L4, L12). A back-rank mate ends more attacks than a good defence does. Infiltrate with the rooks (RC): open file first, then the seventh rank; two rooks on the seventh win, one rook ties the defence down. `[C7 L5X, C7 RC]`
23. THE TRANSFER. A piece takes two or three quiet moves to reach the attack: b1-d2-f1-g3, b1-c3-e2-g3, c1-g5, d1-e2-h5. Each move of the route should threaten something or defend something. Safety: a long route warns him. Check that he cannot use the time to open the center or start his own attack. `[C7 L5X]`
24. THE PIN AS A FREE ATTACKER. A pinned defender counts as zero. If his knight on f6 is pinned, h7 loses a defender and your third attacker is suddenly enough. Safety: a pin is real only when the pinned piece cannot move usefully. A relative pin can be broken by a counterattack on the pinning piece. `[C7 L5X]`
25. DEFLECT THE DEFENDER. When a piece guards the focal square, attack that piece or the bigger thing it guards. When it leaves, the square loses a defender. This is how one focal square becomes two (rules 74 and 75). Safety: a deflection that costs you more than the square is worth is not a deflection, it is a trade you chose badly. `[C7 L5X]`
26. THE WEAK-PAWN FOCAL SQUARE. Not every focal square is near a king. An isolated, doubled or backward pawn, and the hole in front of it, is a focal square too. Two pieces on it and one defender wins the pawn without opening your own king. Safety: support the piece that blockades the hole with a pawn or a bishop, or he kicks it away with a pawn and the square is gone. Mind the pawn structure (RC): name the weak pawns (isolated, doubled, backward) and the passed pawns of both sides. `[C7 L5X, C7 RC]`
27. THE FORK CUE. Two of his pieces one file apart, or a knight's move apart, point at the square between them. That square is the focal square and the fork is the cash (rule 69). Safety: the forking square must not be guarded. Check the defenders of that square before the piece lands on it. Do not let two of your pieces stand on one line or diagonal of an enemy long-range piece: that is a fork and a skewer in one (RC). `[C7 L5X, C7 RC]`

## Two focal squares at once (course 7, L5X)

28. MULTIPLE FOCAL SQUARES: THE TWO-WEAKNESS ENGINE: You do not need five focal squares. You need two that he cannot defend at the same time. Two are enough to win a piece; three make a mating net; more than three usually means you have not chosen. The engine is one piece that attacks two squares at once; learn the set: a knight on g5 attacks f7 and h7; a queen on h5 attacks h7, f7 and e8; a knight on f5 attacks g7 and h6; a knight on e5 attacks f7, d7 and g6; a bishop on b2 attacks g7 and h8; a rook on the f-file attacks f7 and f8 once the f-pawn has left. `[C7 L5X]`
29. Build the pair in four steps: put one piece on a square that touches two targets, the knight on g5; put a second piece on the more dangerous target, and a third on the other, so that now he must answer both; when he defends one square, the defender has left the other, so count again: the second square is now under-defended; cash on the square where your count is higher, never on the square that still has equal defenders. When he defends one of your two squares, count the other at once: the defender can only stand on one. `[C7 L5X]`
30. THE SWITCH. The defender tells you where to attack. If he covers f7, hit h7; if he plays g6 to stop the queen, the f7 diagonal and the h6 square open; if his queen leaves the queenside to defend the king, the weak pawn on b7 becomes the second focal square. Do not repeat an attack that has already failed; change targets (L15, tip 4). `[C7 L5X]`
31. THE DECISION RULE. With two focal squares, cash the one that is (a) closest to his king, (b) defended by the fewest real defenders, and (c) forced when you take. If none of them is forced, add one more attacker instead of guessing. `[C7 L5X]`

## Six safety questions (course 7, L5X)

32. THE SAFETY GATE: SIX QUESTIONS BEFORE YOU TOUCH THE PIECE: A focal square built unsafely loses faster than a slow attack. Ask these six in order, once before you add the third attacker and again before you cash. (1) IS MY KING SAFE? Castled, or the center closed, and he has no check; if he has a check, it comes first (L12). (2) IS MY ATTACKER LOOSE? A piece you add to the attack that nothing defends is a piece he can take; defend it, or check that taking it loses to a tactic (rule 20); mind unprotected pieces: keep a list of the loose pieces of both sides after every move (RC). (3) IS MY ATTACKER PINNED OR TIED DOWN? A pinned attacker does not count; count your own pieces by the same rule you use for his (rule 21). (4) CAN HE DEFEND THE SQUARE AGAIN? If his next move adds a defender, the count goes back to level; have the answer ready before you commit. (5) WHAT IS THE FOLLOW-UP? After the capture or sacrifice, is his reply forced? A sacrifice with no forced follow-up is a piece given away. (6) WHAT IS HIS COUNTER? His checks, then his captures, then his threats, in the L6 order; if any of them is faster than your attack, stop. `[C7 L5X, C7 RC]`

## Defending against the focal square (course 7, L5Y)

33. THE ONE SENTENCE THAT SAVES THE GAME: Before every quiet move, name the square he attacks twice. If you cannot name it, you have not looked at his side of the board; a focal square you do not see is the one that mates you. Name his square out loud: a named threat is half-defended. `[C7 L5Y]`
34. THE MIRROR SCAN: FIND HIS SQUARE IN ONE MINUTE: Run L5X's scan from his side of the board. Look at your own king and name your ring squares: f2, g2 and h2 for a king castled short, a2, b2 and c2 for a king castled long, and the squares around it while the king is still in the center. Take each of his pieces and list the squares it attacks in your half; any square on two of his lists is his candidate, on three it is a threat now. Subtract your real defenders (a pinned defender, a defender tied to mate, and a defender that must guard something bigger do not count, rule 21). The square where his count is higher than your defence is the danger square; say its name out loud. Do the same for your weak pawns and loose pieces: his focal square does not have to be near your king. `[C7 L5Y]`
35. WHAT TELLS YOU HE IS BUILDING ONE: A focal square is rarely announced; it is assembled. Treat these as triggers, and stop to scan when one appears (rule 39): he moves a second piece toward the same wing (then scan that wing before your next move); a knight arrives on the ring, or a bishop takes the diagonal to it; his queen comes to the file or diagonal of your king; he opens a file or a diagonal with a pawn break; one of your defenders moves away from a square it was guarding; a transition (he castles, trades queens, or wins material, L11); a piece of his stands in your camp, which is a focal-square seed: drive it out at once (rule 24, L8; RC: drive away intruders at once, a piece of his in your camp is a focal square waiting to be made, kick it out before you start your own plan). `[C7 L5Y, C7 RC]`
36. DEFENCE IS THE SAME COUNT, BACKWARDS: You already know the arithmetic; on defence it reads: HIS ATTACKERS against YOUR REAL DEFENDERS on the square. Count a defender only if it can recapture on the square without losing more than the exchange. Your king counts as a defender only when it really guards the square and can take back safely. A defender that guards two attacked squares is not two defenders: it is overloaded, and the tactic attacks the second square (rule 75); a defender that must hold two squares is a tactic waiting to happen; when your defender is the only guard of two squares, add a second guard or trade the attacker. When his count equals yours, he cannot win the square by force yet, but the next attacker he adds breaks it: do not relax on an equal count. When his count is higher, the square is already lost unless you change the count this move: add a defender, remove an attacker, or block. `[C7 L5Y]`
37. THE ELEVEN DEFENSIVE TECHNIQUES: Defensive methods; each changes the count on his focal square, and you should prefer the one that also improves your position (defend with a move that also improves something, or you fall behind in the race: a move spent only on defence falls behind in the race). ADD THE SECOND DEFENDER: put one more piece on the square so his count is no longer higher, preferring a defender that also develops, connects the rooks, or guards a second weakness (Re8, Qe7, Nf6, Bd6, Kf8); safety: the new defender must be real, and must not be overloaded by a second target. REMOVE AN ATTACKER: trade it, pin it, attack it, or drive it away, so three attackers become two and the square holds; safety: do not trade one of your defenders to do it; check the value (the cheapest defence is often his attacker traded, not your defender added). UNPIN OR UNOVERLOAD YOUR DEFENDER: a pinned defender counts as zero; move the piece behind it, break the pin, or add help to the defender that guards two squares; safety: moving the pinned piece may open the line it was blocking, so verify before you move it. `[C7 L5Y]`
38. BLOCK THE LINE: put a pawn or a piece in the path of his long-range attacker so it no longer sees the focal square: f6 blocks a bishop on the long diagonal, g6 blocks a queen's diagonal, a piece on the file blocks a rook; safety: a block leaves a hole, so check that the hole is not his next focal square, and that the blocking pawn is defended. OCCUPY OR CONTROL THE SQUARE: if the focal square is an empty square he wants to use, put a piece on it or control it so his piece cannot land (an outpost knight and a pawn on the hole are the same idea in two forms); safety: the occupying piece must be defended, or he trades it off and the square opens again. GIVE THE KING AIR: against a mating square, make luft or a flight square before the attack lands (h3, g3, or a king step to f8); safety: push the pawn only when it opens no diagonal to your king; a flight square that opens a check is not a flight square. `[C7 L5Y]`
39. THE PROPHYLACTIC MOVE: play the defensive move before he commits, on a move where it also improves something (h6, a6, Re8, Kf8, or a rook to the file he wants); the best defence is made one move early; safety: prophylaxis that weakens a pawn or a square creates the next focal square, so weigh the cure against the disease. COUNTERATTACK IN THE CENTER OR ON THE OTHER WING: if his attack is slower than yours, you do not have to defend: open the center, attack his king, or make your own focal square; an attack that must answer a counterattack loses a tempo; safety: count the tempos honestly, since a counterattack that is one move slow is a loss, not a defence (rule 15); when you cannot defend a square, look for the counterattack that is faster. STRIKE THE BASE: attack the pawn or piece that supports his attackers, or the outpost that anchors them, and the attack comes down without your touching the focal square; safety: the base is often defended, so count before you take it, and do not leave your own king open to do it. `[C7 L5Y]`
40. TRADE THE KEY ATTACKER: on defence the trade rule flips, every attacker he trades is a gain for you, the opposite of rule 60; offer the trade of his queen, or of the bishop aimed at your king, even at a small cost; safety: do not trade into a losing ending, and do not remove your last defender of the square (L10). GIVE UP THE PAWN TO LIFT THE SIEGE: sometimes the cheapest defence is to let the weak pawn go and consolidate, since a pawn is cheaper than a piece or the king; give it at the moment it disarms the attack, not before; safety: only when the pawn is not a passed pawn and the attack truly ends with it; a pawn given to a continuing attack is a pawn wasted. `[C7 L5Y]`
41. WHEN HE BUILDS TWO FOCAL SQUARES: Against two squares: L5X teaches him to hold two squares against you, so on defence you must answer the second square too, or he switches and you have defended the wrong one. COUNT BOTH: a defence that covers one square and ignores the other is not a defence; it is half a move. FIND THE SHARED ATTACKER: one piece of his often attacks both squares; trade or drive away that piece and both threats fall together. PREFER THE MOVE THAT COVERS BOTH: a piece that really guards both squares is worth more than two separate defenders, but check that he cannot overload it. IF YOU CANNOT COVER BOTH, CHOOSE: give up the square that costs a pawn, hold the one that costs the king (losing a pawn is a game; losing the king is a result). OR BREAK THE ATTACK AT ITS SOURCE: a counterattack in the center can make both of his focal squares irrelevant. `[C7 L5Y]`
42. VERIFY THE DEFENCE BEFORE YOU PLAY IT: A defensive move can lose the game as easily as an attacking one; after you choose it, recount before you let go. Recount the square: is his count still higher after your move? Is your new defender real: not pinned, not overloaded, not loose? Did the move create a second focal square somewhere else? What is his most forcing reply: checks, then captures, then threats (L6)? Can he simply switch to the other square (L5X)? Does the move leave another weakness undefended? If any answer is bad, the defence is not finished. `[C7 L5Y]`
43. THE DRILL: DEFEND IN YOUR HEAD: Defence drill: take any position where you are the defender; name your king's ring squares; for each enemy piece, say the ring square it attacks; put a coin on every ring square hit twice; say which coin is not covered by a real defender; play the move that changes that count. Do it for five minutes before each game: the scan is the skill. `[C7 L5Y]`
44. Limit: defence can be overdone. A player who only defends loses the initiative; sometimes the correct answer is to ignore his square and attack faster (rule 77). And a defence that weakens a pawn or a square can create the next threat: count the tempos, then choose. Not every two-attacker square is a real threat either: if his attackers are pinned or his follow-up is slow, you may have time to finish your own plan. `[C7 L5Y]`

## Rules card (course 7, RC): converting

45. CONVERT BY TRADING DOWN when you are ahead in material: trade pieces and keep the pawns. `[C7 RC]`

## Examples

### Example 1 · Two attackers on f7 are not enough `[C7 L5]`

```text
  Position:  An open Italian. White has a bishop on c4 and a knight that can
             reach g5. Black has a king on e8 and one defender of f7, his
             rook on h8 cannot help.
  Line:      1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.d3 Nf6 5.Ng5. White attacks f7
             twice, black defends it once with the king, so the count is two
             against one and nothing falls yet.
  Idea:      A focal square is a count, not a wish. Two against one gains
             pressure, not material.
  Source:    schematic.
```

### Example 2 · The third attacker decides `[C7 L5]`

```text
  Position:  A Sicilian where black has castled short and the white bishop
             stands on the b1-h7 diagonal.
  Line:      1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Be3 e6 7.f3
             Be7 8.Qd2 0-0 9.0-0-0 Nc6 10.g4. White adds pawns and pieces to
             the king's side every move.
  Idea:      The attack grows by one new attacker per move. When the third one
             arrives, one of the defenders must leave.
  Source:    schematic.
```

### Example 3 · The count on f7 with three attackers `[C7 L5]`

```text
  Position:  Black has castled short. White has a knight that can reach g5, a
             bishop on c4 and a queen that can reach h5. The defenders of f7
             are the king and one rook that is far away.
  Line:      1.Ng5. The knight adds the second attacker to f7 with a threat,
             and the queen on h5 becomes the third. The count goes from one to
             three while black answers each threat.
  Idea:      The count grows one attacker per move, and the last attacker
             arrives with a threat of its own.
  Source:    schematic.
```

### Example 4 · Three attackers against two defenders `[C7 L5]`

```text
  Position:  A castled black king with pawns on f7, g7 and h7. White has a
             queen on h5, a knight that can reach g5 and a bishop on the b1-h7
             diagonal.
  Line:      White plays the knight to g5, then the bishop takes on h7 with
             check, and the queen follows on h5 with the third attacker. The
             defender of g7 is pinned by the bishop and counts as no defender.
  Idea:      The count is not the number of pieces near the king. It is the
             number of pieces that can attack the square, minus the pieces that
             can really defend it.
  Source:    schematic.
```

### Example 5 · From one attacker to three on f7 `[C7 L5X]`

```text
  Position:  White has castled short. Black has castled short with pawns on
             f7, g7 and h7. White has a bishop on c4, a knight on f3 and the
             queen on d1.
  Line:      1.Ng5. The knight attacks f7 (the second attacker) and h7 (a
             second focal square) in one move. 2.Qh5 adds the third attacker
             to f7 and the second to h7. On f7 the count is three (bishop,
             knight, queen) against two (the king and the rook on f8).
  Idea:      One move made two focal squares. The queen's arrival broke the
             tie on f7 at three against two. The h7 square is not yet won,
             so the attack goes in on f7 first and h7 waits.
  Source:    schematic.
```

### Example 6 · One piece, two squares `[C7 L5X]`

```text
  Position:  A castled king on g8 with pawns on f7, g7 and h7. White can put
             a knight on g5, and f7 and h7 are each defended by the king and
             one more piece.
  Line:      The knight lands on g5 and attacks f7 and h7 in the same move.
             Black can add a defender to one of them; the other stays
             under-defended. White counts again and hits the square he left.
  Idea:      A single well-placed piece can create two focal squares. The
             defender cannot answer both, so the second square is the target.
  Source:    schematic.
```

### Example 7 · The Greek gift: count the defenders first `[C7 L5X]`

```text
  Position:  Black castled short with pawns on f7, g7 and h7. White has a
             bishop on the b1-h7 diagonal, a knight that can reach g5 and a
             queen that can reach h5. The black knight that used to guard h7
             from f6 has been traded.
  Line:      Count before the sacrifice: three white pieces aim at h7
             (bishop, knight, queen) and one black piece defends it (the
             king). The count pays, so 1.Bxh7+ Kxh7 2.Ng5+ and the queen
             follows to h5. If the f6 knight were still there, the count
             would be three against two and the bishop would be lost.
  Idea:      The Greek gift is a focal square with a cash price. Three
             against one pays, and the f6 knight is the defender that makes
             it three against two.
  Source:    schematic. The four conditions are in rule 73 and L15.
```

### Example 8 · The focal square on a weak pawn `[C7 L5X]`

```text
  Position:  A queenless middlegame. Black has an isolated pawn on d5,
             defended once by a bishop on b7. White has a bishop on g2 that
             looks down the long diagonal and a rook that can reach d1.
  Line:      1.Rd1. Two white pieces now attack d5 and only one black piece
             defends it. Black cannot add a second defender without giving
             something else, so the pawn falls or the bishop is traded for
             it.
  Idea:      A weak pawn is a focal square. Two attackers against one
             defender is the whole plan, and no king attack is needed.
  Source:    schematic.
```

### Example 9 · Two weaknesses, one defender `[C7 L5X]`

```text
  Position:  A middlegame with the black king castled short and a weak pawn
             on b7. White has several pieces that can attack f7 and a rook
             that can reach the b-file.
  Line:      White attacks f7 first. Black brings pieces to the kingside to
             defend. The moment his queen leaves the queenside, White
             switches the rook to the b-file, and the second focal square,
             b7, is defended by nothing. One set of defenders cannot cover
             both squares.
  Idea:      The principle of two weaknesses. You do not have to win the
             first attack; you only need him to commit to it. The second
             focal square is the payoff.
  Source:    schematic.
```

### Example 10 · The loose attacker that ends the attack `[C7 L5X]`

```text
  Position:  White puts a knight on g5 to attack f7 and h7. Nothing defends
             the knight, the tactics that justify it are not there, and Black
             still has his h-pawn.
  Line:      1.Ng5 h6. The knight must move or be taken, and both focal
             squares disappear with the piece. The h6 pawn now guards g5 for
             the rest of the game.
  Idea:      An attacker that is loose is a target, not an attacker. Before
             you park a piece, defend it or check that taking it loses
             (rule 20, safety question two).
  Source:    schematic.
```

### Example 11 · Spot the standard kingside build `[C7 L5Y]`

```text
  Position:  You are black, castled short, pawns on f7, g7 and h7. White has
             a bishop on c4, a knight on g5 and a queen on h5. On f7 he has
             three attackers (bishop, knight, queen); you have two defenders
             (the king on g8 and the rook on f8). h7 has two against two.
  Line:      The scan names f7. You play ...Qe7, the third defender: f7 is
             now three against three and holds. The other fix is ...h6,
             removing the knight from the attack, but first check Nxh7.
  Idea:      The scan names the danger square before he plays Nxf7. The
             cheapest fix changes the count: add a defender, or remove an
             attacker.
  Source:    schematic.
```

### Example 12 · The king cannot guard two squares `[C7 L5Y]`

```text
  Position:  You have castled short. His knight on g5 attacks f7 and h7.
             Your rook on f8 and knight on f6 have been traded, so the king
             on g8 is the only defender of both squares.
  Line:      He forces the king to choose. If he sacrifices on h7, the king
             must recapture, and the king that recaptures no longer guards
             f7; if the king declines, the h7 pawn falls. One king cannot
             guard two ring squares at once.
  Idea:      The king is a defender that cannot be in two places. When your
             king is the only guard of two squares, add a second defender to
             the more dangerous one, or drive away the knight that attacks
             both with ...h6.
  Source:    schematic.
```

### Example 13 · Block the long diagonal `[C7 L5Y]`

```text
  Position:  You have castled short. His bishop stands on b2 and looks down
             the long diagonal at g7. Your g7 is defended by the king, and
             the bishop is the main attacker.
  Line:      ...f6 blocks the diagonal before g7, and the bishop no longer
             sees the square. The attack on the long diagonal is dead
             without your touching the king's cover.
  Idea:      A long-range attacker needs an open line. Block it one square
             before the target and the focal square disappears.
  Source:    schematic.
```

### Example 14 · The prophylactic move `[C7 L5Y]`

```text
  Position:  You have castled short. His bishop can reach the b1-h7
             diagonal and his knight can reach g5, but the attack has not
             started. You are about to make a quiet move.
  Line:      ...h6 first. It takes g5 from the knight, gives the king a
             flight square on h7, and asks his bishop a question. The
             defensive move also improves the position.
  Idea:      The best defence is made one move early, while it still does a
             second job. Prophylaxis is cheaper than a rescue.
  Source:    schematic.
```

### Example 15 · Counterattack in the center `[C7 L5Y]`

```text
  Position:  He builds on the kingside with three pieces, but his own king
             is still in the center and his center is loose. You have a
             central pawn break available.
  Line:      Instead of defending, you break in the center and open lines
             to his king. If your counter is faster, his focal square never
             lands, because he must answer your threats.
  Idea:      The best defence is sometimes a faster attack. Count the tempos
             before you choose it.
  Source:    schematic.
```

### Example 16 · The defender that was a target `[C7 L5Y]`

```text
  Position:  You add a defender to f7 with ...Qe7. The queen is the only
             guard of f7, but she now stands on the e-file with his rook on
             e1.
  Line:      He attacks the queen on e7. She must move, and f7 loses its
             defender on the same move. The square falls anyway.
  Idea:      A defender that is pinned, overloaded or loose is not a
             defender. Count it by the same rule you use for his pieces, and
             check the new defender's own safety before you rely on it.
  Source:    schematic.
```


## Where each part comes from

- `[C7 L5]` The block from 2:38:13 to 3:06:53. Focal squares are the first room-two objective. The examples are constructed positions, marked in their Source lines.
- `[C7 L5X]` An extension of L5. L5 tells you to name a focal square; this lesson answers the question L5 leaves open: how do you actually build one, and how do you build several at once without losing your king? The patterns are standard attacking technique (Vukovic, The Art of Attack; the f7 and h7 complexes; the principle of two weaknesses). Where an example is a named pattern the Source line says so; the rest are schematic. Nothing here replaces L5; it turns "find a square" into a procedure you can repeat at the board.
- `[C7 L5Y]` A companion to L5 and L5X, written for the half of the job those lessons leave open: they teach you to build a focal square, but the opponent is building one against you at the same time. The defensive patterns are standard technique (Vukovic, The Art of Attack, on the defence of the focal square; Nimzowitsch on prophylaxis and overprotection; the blockade). Where an example is a named pattern the Source line says so; the rest are schematic. This lesson does not replace L5X; it runs the same scan with the colors reversed.

