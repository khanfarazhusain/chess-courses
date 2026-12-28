# Every move, in every phase: the complete rule set

*Covers the rules of play, material and safety, tactics, mating patterns, calculation, the whole-game method, collisions and the clock.*

Back to [the guide](../HOW_TO_PLAY_A_GAME.md) · [all phases](README.md)


## [U003](../../unified-course/lessons/part-01/U003-board.md) The board, the pieces and the starting position

- The board is 8x8 with light and dark squares, and on a real board the light square sits at your bottom right. `[C1 L1]`
- Each side has 1 king, 1 queen, 2 rooks, 2 bishops, 2 knights and 8 pawns; the queen and rooks are the major pieces, bishops and knights the minor pieces, and pawns are pawns, not pieces (the vocabulary meant by "the major pieces are off", K30, or "the pawns in front of your king", P5). `[C1 L1]`

## [U004](../../unified-course/lessons/part-01/U004-pawn-moves.md) How the pawn moves and captures

- Perspective: our king stands on the 1st rank and our pawns on the 2nd whether we are White or Black, ranks counted from our own side, while square names never flip (our king is e1 as White and e8 as Black; h8 is h8 for both), which is why a diagram with Black at the bottom reads one rank off: trust the square name, not the rank count. `[C1 L2]`
- The pawn is the one man that can never go back, so every push is permanent and either weakens squares or does not, with no undo: before pushing check what it weakens, and do not advance a pawn two squares past its neighbours if that creates a permanently weak square or a backward pawn behind it. ...f5 where White can later plant a knight on e5 is a mistake: e5 becomes permanently White's and nothing can be kicked ... `[C1 L2, P37 P10]`

## [U006](../../unified-course/lessons/part-01/U006-en-passant.md) En passant

- En passant means "in passing" and exists only between pawns. `[C1 L4]`
- At move 23, after 22...a5, White chose 23.bxa6 en passant over 23.Bf1. `[C4 L77]`

## [U007](../../unified-course/lessons/part-01/U007-king-moves.md) How the king moves, attacks and captures

- The king stands for the player: he is the only man that can never be captured, so he stays on the board from first move to last, even when checkmated. `[C1 L5]`
- He shrinks toward the edge: eight squares in the middle, five on an edge, three in a corner, so a king on the edge has half the moves of a central one, a material difference in an ending, which is the whole argument for walking him central once the pieces are gone (K30). `[C1 L5]`

## [U008](../../unified-course/lessons/part-01/U008-queen-moves.md) How the queen, rook and bishop move

- The queen is the most mobile man and the strongest piece: any number of squares along ranks, files and diagonals, the king's eight directions without the one-square limit. `[C1 L7]`

## [U009](../../unified-course/lessons/part-01/U009-knight-moves.md) How the knight moves and captures

- The knight is a minor piece because knight and king cannot force mate, and even two knights cannot force mate against a lone king (mathematically impossible in normal play), while two bishops can; that separates the minors from the majors (L7). `[C1 L8]`

## [U010](../../unified-course/lessons/part-01/U010-check-mate.md) Check, the three defences, and checkmate

- The whole game points at the king: attack him and leave him no defence and the game is over. `[C1 L9]`

## [U019](../../unified-course/lessons/part-03/U019-piece-values.md) Piece values and the point system

- The standard table is pawn 1, knight 3, bishop 3, rook 5, queen 9 (sources disagree about the queen, 9 or 10: use one table for the whole game so your count stays comparable). `[C1 L18, C5 L2]`
- To count a position, ignore the kings, cancel equal pieces and add what is left (two bishops each and 5 pawns against 4: White +1; a knight against nothing with 4 pawns against 3: Black +3 and White +1, so White -2), and count an exchange as a difference (rook for bishop is +2 for the side with the rook, queen for rook +4). `[C1 L18, C5 L2]`
- Every square lies on four lines, one file, one rank and two diagonals: count them before judging what a piece is worth there. `[C3 L1]`

## [U020](../../unified-course/lessons/part-03/U020-values-fail.md) Where the point system fails: the value of a piece is its squares

- The table comes from general mobility, so it is an estimate: the true value of a piece is the squares it can use in this position, and a piece is worth three only while it can do something. `[C5 L3, C6 L7]`
- The table prices trades, not positions: 1-3-3-5-9 compares pieces while the game continues and none of them prices the king. `[C3 L4]`

## [U021](../../unified-course/lessons/part-03/U021-imbalances.md) Material imbalances: minor pieces against rook, queen and more

- Do not do the arithmetic: 3+3 = 5+1 = 6, but two minor pieces are much better than a rook and a pawn in the vast majority of positions, and 9 = 3+3+3 does not make three minor pieces equal to a queen: they are much better, usually better than queen and pawn. `[P37 G33, P37 G34]`
- 3.Qf3 is unusual (3.Nf3 and 3.Bc4 are normal); 5.d4 and 6.e5 give White the centre and 6...Ne4 and 7...g5 hit back on the kingside. 9.Nd2 looks like a blunder because 9...Bg4 wins the queen (with his queen on f3, play ...Bg4), and the lecture asks whether Capablanca has just lost it: 10.Nxe4 Bxf3 11.Nf6+, the move that keeps the attack (with his king on e7, check on f6), is the point, giving the queen for two pieces ... `[C10 L62]`
- At move 24 White chose between 24.Nxd5, a knight and rook for two rooks and a pawn, and 24.a4 or 24.Na4, keeping material level and squeezing; the criterion is a count including the pawns, since two pieces for a rook is bad arithmetic unless the exchange leaves a majority that cannot be stopped, so count the pawns on both wings, and the minority that becomes a majority after the trades, before the pieces. `[C4 L24]`
- 27.Bc2 and 28.Qg4 keep the bishops, the doubled pawns being their price; count what his bishops can do before you go forward. 28...b4 and 29...Kg7 stop the checks and put the king safe; 30...Qd5 centralises the queen and holds c6 (centralise the queen before the king walks). 31.Qa8 was the mistake, since the e4 break had to be met at once; take the pawn break he ignores: 33...e4 works because the b1 bishop cannot ... `[C6 L81]`
- An imbalance is not a score sheet: after every major trade ask which side has the shorter plan. `[C2 L51]`

## [U022](../../unified-course/lessons/part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture

- The method in three steps: list your attackers of the target from lowest value to highest, list his defenders the same way, then play the whole sequence in your head, lowest piece first each time, adding what each side wins and loses (bishop takes pawn +1, his bishop recaptures -3, your knight takes his bishop +3: +1 overall; take with the bishop first precisely because it forces the sequence, since taking with the ... `[C1 L19]`
- Count the defenders before the attackers: a target is loose when more pieces attack it than can recapture, counting only pieces that can actually arrive, not those that merely see the square, and one extra attacker is enough (two against one, three against two, win a piece with no combination). `[C3 L3]`
- The exchange is five for three, minus two on the table, and that debit is the price of whatever the position gives back; it is judged by his files and your colour, not the table: if his rooks have no file the two points are not really there (L95). `[C1 L19, C3 L7]`
- Overprotection means more defenders than the square has attackers, the guards being pieces put on squares they would not otherwise reach. `[C3 L20]`

## [U023](../../unified-course/lessons/part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan

- Every time the opponent moves, ask two questions in order: can I take the piece that just moved, and what did that move stop defending? `[C1 L17, C7 L8]`
- A loose piece guards nothing and nothing guards it, so it is always a target and a liability, a warning that it tends to fall in ways you do not expect, even when it looks safe; a hanging piece is the stronger case, takeable at once for free and safe for you to take, while a loose piece is taken after one move. `[C5 L51, C5 L89, C5 L124, C5 L247]`
- A protected piece is only a nuisance, but it becomes a target when its guard goes: change the status, not the piece, since one move turns a defended piece into a hanging one. `[C5 L125, C5 L126, C5 L248, C5 L256, C7 L16, C2 L27]`
- An unprotected piece is a spice of its own and a goal for the calculation: list the downsides before the checks (loose pieces, pins, pieces on a line), then list the checks and aim them at the loose pieces, dropping checks the enemy can answer by taking, by protecting the piece or by winning your rook, and follow up on any loose piece the reply leaves; the enemy's checks come last, not first. `[C8 L111, C8 L179, C8 L185]`

## [U024](../../unified-course/lessons/part-03/U024-safety-check.md) Safety first: read his move and check yours before you let go

- Before your own plan, work out what his last move was for (the threat, the preparation, the square it took): defence first is not timidity but how you stay in control (L17, P6); run it as a fixed habit after every opponent move, before you look at your own pieces, ten seconds that buy most of the game. `[C1 L35]`
- Put yourself out of reach before you attack: finish development and make the king safe first, because an attacker with an unsafe king loses to the counter; a king in the centre is a target, so do not start operations with it still on e1 or e8, and with the king uncastled and the centre able to open, castle before you attack. `[C5 L4]`
- Before every move, after you have decided it, look at the opponent's forcing moves: his checks first, then his captures, then his major threats (mate in one or two, forks, pins), in a fixed order, all three every move; a check ends the list because it must be answered at once and is the one move that cannot be ignored, so count checks first, list every enemy piece that could reach your king and every check it gives, ... `[C7 L6, C7 L12, C8 L3]`
- A move that wins at once is a critical moment: stop and look at it again two or three times, spending your time on the move that wins, not the easy moves, because the opponent has tactics too: write down your move and its threat, list every check, capture and threat he has in reply and ask which is faster than your idea. `[C12 L59]`
- Intuition is no reason to skip the list: say the position is quiet, then check every check anyway, since a quiet position can hide one winning check, and when your candidate list is empty run the checks again; the order does not change (checks, captures, major threats such as mate in one or two), and a check that is also a capture does two jobs and is the first candidate to test. `[C8 L32, C8 L98, C8 L213]`

## [U025](../../unified-course/lessons/part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats

- A move is forcing when the opponent must answer it before anything else, and only three kinds qualify: a check, a capture, and a threat that loses material or mates if ignored ("major threats" is wider than attacks: mate in one or two, and an attack on the queen, which must move and often loses a square or tempo). `[C5 L14, C5 L42, C3 L2, C8 L10]`
- Legality is the floor: a move is a candidate because the rules allow it; whether it is sound is a separate question with a separate test. `[C5 L64, C3 L5, C8 L10]`
- Forcing moves and sacrifices are the common pair in most combinations. `[C5 L56]`
- Three checks were listed and two dropped at once because nothing followed (drop a check that gains nothing). `[C8 L75]`
- 9.Nxe4 was a mistake; 9.Qb3 kept a small edge. 9...dxe4 10.Rxc7 Bc8 11.Bb5 pressed d7 and left Black uncomfortable; 11...exf3 was an inaccuracy, while 11...Qd8 broke the pin and attacked the rook with Black the exchange up. 12.Qxf3 hit the rook and 12...Qd6 was the big mistake (12...Qd8 kept the balance). 13.Qc6 is the forcing move, working because the queen hits a8 and d7 at once (use it when his queen can be ... `[C6 L126]`

## [U026](../../unified-course/lessons/part-04/U026-what-tactic.md) What a tactic is, and why tactics decide games

- A tactic is a move or sequence that cuts the opponent's replies; if he keeps many good answers, the move is a plan, not a tactic, so keep looking. `[C5 L1]`
- A finish removes every later risk: a mate or resignation ends the game, a won pawn does not, so with an advantage press it now, because the longer the game lasts the more chances he has to escape; the clock is part of the position, and a forcing line that ends the game saves time and is worth more than a slow win (winning and short of time, choose the line that ends it; a piece up with his king central, calculate ... `[C5 L5, C5 L6]`
- Look at forcing moves in a fixed order, checks, then captures, then threats, which finds the moves with the fewest replies. `[C5 L7]`
- A puzzle tells you a combination exists; a game does not, so you must detect the downsides yourself, the real skill: do not wait for a sign, look for one; list his weak and loose points, find a forcing move against them, calculate his forced replies and compare your strength with his weakness, then trap the piece or mate. `[C5 L260, C5 L262, C5 L263]`
- Pause on every position and name a candidate before you continue, writing it down and playing the answer only after your move is on paper, then comparing: an answer you did not choose teaches almost nothing, and a written move is harder to talk yourself out of. `[C12 L1, C12 L2, C12 L64, C5 L264]`

## [U027](../../unified-course/lessons/part-04/U027-double-attack.md) The double attack: one move, two targets

- A double attack is one move that makes two threats at once - two targets, one move - so the opponent, who has only one move, can save only one; two targets need two moves to save. `[C1 L77, C12 L33, C12 L41, C5 L54, C5 L82, C5 L93]`
- There are two kinds. One piece hitting two targets is a fork - the fork is a double attack by a knight (or any one piece); the words overlap, the transcript uses both names and either is fine, and the knight fork has its own lesson. `[C1 L77, C12 L33, C12 L41, C5 L53, C5 L82]`
- The geometry is the square, not the piece: two targets one move apart from your piece, whatever they are. `[C1 L77, C12 L41]`
- The gain is the difference between the two targets, not their sum, because the opponent answers one of them. `[C3 L9]`
- The best form checks and attacks. A check that also hits a piece cannot be ignored: it is two moves in one, because the check must be answered first and the fork collects afterwards, so the piece is lost anyway and the second attack is free. `[C1 L77, C12 L41, C5 L28, C5 L82, C5 L84, C3 L9]`
- The best targets are undefended pieces, king plus piece, and piece plus mate threat; the second target is often the king but need not be - two loose pieces are enough - and is often the queen, whose value pays for any sacrifice. `[C1 L77, C12 L41, C5 L82, C3 L9]`
- The second form is a pawn push. The pawn is the cheapest forker: a push costs one tempo, attacks both squares beside it, and cannot be taken by either target, so a pawn move that attacks two pieces is free. `[C1 L77, C12 L41]`
- The move is often quiet: a queen or a rook move to a safe square can make two threats at once, and a quiet move that makes two threats is strong. `[C5 L54, C5 L83]`
- A double threat is one move that creates two threats for the next move - normally a mate threat and a threat to win material. `[C1 L83, C12 L33, C5 L83]`
- The classic shape: a rook goes to a square where it threatens mate on the back rank and attacks a bishop - one square, two jobs. `[C1 L83, C12 L33]`
- The mate threat must be real: if he can stop mate with one move that also saves the piece, you have gained nothing. `[C1 L83, C12 L33]`
- It also works as defence: a threat of mate buys the tempo you need to deal with his attack. `[C1 L83]`
- Check plus promotion: the first threat is often a check and the second the capture you want, but the second can be a pawn - a pawn near the queening square is a permanent problem, and a check plus a promotion threat is very strong. `[C5 L93]`
- The first move is often a sacrifice: checks, a capture or a lure (a sacrifice that must be accepted) pull his king or queen to the square you need, so that one move can hit two of his pieces. `[C1 L77, C12 L41, C5 L53, C5 L82]`
- A pin and a double attack together win a piece: the pin stops the defence and the fork takes two targets; a pin is a free second target, because a pinned piece cannot run and the other piece is the one that goes. `[C12 L41, C5 L28]`
- An overworked piece is a threat in waiting: one defender cannot guard two targets on the same turn, so take one and the other falls. `[C5 L28, C5 L54]`
- Openings are full of double attacks: a pawn move or a knight move often hits two pieces, and the king in the centre is the first target, with a check the easiest second target. `[C5 L84]`
- Some double attacks are better than others, and the first one you see is not always the one that wins. `[C5 L83]`
- Aim for a threat he cannot answer: he has one move, so give him two problems, not one. `[C5 L53]`
- Both threats must be real, and the attacking piece must be safe from both targets: before a fork count the targets and check that the forking piece cannot be taken on the square it lands on. `[C1 L77, C12 L33, C12 L41, C3 L9]`
- A double attack on two defended pieces wins nothing - both can be defended and you have only lost a tempo - so check the guards first. `[C1 L77, C1 L83, C12 L41, C5 L54, C5 L82, C5 L93]`
- The defender has a count too. A double attack fails when one enemy move answers both threats - a pawn push in front of your queen often blocks the mating line, and a target that can take your attacking piece ends the tactic - and it can be answered by a bigger threat, after which the attacking piece is the one that must be rescued or lost. `[C12 L33, C12 L41, C3 L9]`

## [U028](../../unified-course/lessons/part-04/U028-fork.md) The fork: knight forks, check forks and triple forks

- A fork is one piece attacking two or more enemy pieces (targets) at once with one move. `[C12 L21, C5 L81]`
- The knight is the usual and best forker, and course 1 treats the knight fork as a module of its own because the knight's jump is the hardest move in chess to see. `[C1 L78, C12 L21, C12 L28, C5 L81]`
- A fork that starts with a check is absolute and is the one that wins. `[C1 L78, C12 L21, C12 L22, C5 L81, C8 L121]`
- The names are optional. A fork of king and queen is the royal fork (the fork square must simply be a knight's move from both), and a fork on queen and rook is the family fork; you do not need to remember them, because royal and family are names, not extra tactics. `[C1 L78, C12 L21, C8 L142]`
- A triple fork attacks three pieces with one move. It is the same tactic with a longer list of targets, any three pieces will do (two rooks and a queen, or two rooks and a bishop), and it does not need a check: one move can save only one piece, so the enemy saves the dearest and loses the next one, and a quiet triple fork almost always wins material. `[C12 L23, C5 L81]`
- The fork square must be safe, because the squares are what matter. `[C1 L78, C12 L21, C12 L23, C12 L25, C12 L28, C5 L81]`
- If his pieces control the fork square, remove them: list the defenders of the fork square and remove the cheapest one that matters - deflect the defender, sacrifice to lure it away, or pin the piece that guards the square. `[C1 L78]`
- Count what each target is worth and what defends it. A fork of two defended pieces is a wasted move, and three small pieces still leave you short if the knight is lost. `[C1 L78, C12 L21, C12 L23, C12 L25]`
- Prefer forks that come with check, then forks that win a rook for nothing, then forks that win an exchange, in that order. `[C1 L78, C12 L22, C12 L25]`
- Count the whole trade, including your own king. A fork can leave your own king open: the knight on e3 was holding the e-file, and moving it to d5 let the rook in on e7 for mate, so a knight that leaves a file can open a mate on your own king. `[C12 L22]`
- Most forks are not there yet and need a preparing move: something must first go to a bad square or leave the line, or you must bring the knight to the forking square. `[C12 L25, C12 L28, C5 L81]`
- A check buys the tempo, and it is the easiest tempo. Bring the knight to the fork through a check: the enemy must answer with his king, the knight makes its forking move on the next turn, and whichever square the king takes does not matter - the fork still comes. `[C12 L25, C12 L28]`
- The lure (decoy): a sacrifice that forces his king or queen onto a square where the fork exists wins a queen for a rook or a bishop. `[C1 L78, C12 L28, C5 L81]`
- The chain: after he recaptures, the recapturing knight can fork again. `[C1 L78]`
- An unstoppable fork is a threat, not a move. You play a quiet move that threatens the fork, and to stop it the enemy must control the forking square; when no enemy piece can reach that square in one move, the fork will happen and is a promise. `[C12 L24]`
- The quiet move must be safe: a threatened knight that is not guarded is a knight the enemy takes, while in the first board the knight on f4 is guarded by the queen on f3, so taking it costs Black a queen. `[C12 L24]`
- Look at what a fork frees, not only at the piece it wins. In course 8 the queen check on h7 failed at once (the king went to e7 and the queen was chased away), but the knight check on d7 forked king and queen, so the reply was forced; it also freed the rook's file to e8 and the eighth rank, and locked the king out of e7, so locking and liberation came in one move, and the queen check on h8 was mate. `[C8 L121, C8 L142]`
- Look for every check, and look twice, because it is easy to miss one. `[C8 L142]`
- In a game nobody tells you the fork is with a knight; you must find the piece yourself, which is why course 12 hides it. `[C1 L78, C12 L23, C12 L28, C5 L81]`
- The first idea is often not the best. In course 12 a rook check first spoils the fork, and the pawn push first wins. `[C12 L28]`
- Do not simply move one of the two attacked pieces. Look for a broken fork: give check with one of the two pieces, threaten mate, capture the forking knight's support, or move one piece with tempo, before you give one up. `[C1 L78, C12 L22]`
- After 19...Qb6 White chose 20.Nd7, forking the queen on b6 and the rook on b8 (the rook on a8 is won after the queen falls), instead of 20.Nc4 keeping the knight central. `[C4 L73]`
- From d7 the knight covers b6, b8, c5, e5, f6 and f8, so the queen cannot go to c5. 20...b4 attacks the queen on a3 but does not win the knight: 21.Nxb6 wins the queen first. `[C4 L73]`
- If the queen has c5, keep the knight: 20.Nc4 Qc5 keeps the queen on the board and the knight active on c4, White has no forced win, and White improves the rooks. `[C4 L73]`

## [U029](../../unified-course/lessons/part-04/U029-pawn-fork.md) The pawn fork

- After the knight, the pawn is the usual forker: most forks in a game are made by one of the two, and a pawn fork costs one point and wins as much as a knight fork (a rook, often; do not look for more). `[C12 L26, C12 L27]`

## [U030](../../unified-course/lessons/part-04/U030-pin.md) The pin: absolute and relative

- A pin is a line attack on a piece that stands in front of a piece worth more. `[C12 L3, C12 L4]`
- Only line pieces pin. A bishop pins on diagonals, a rook on ranks and files, and the queen on any line (rank, file or diagonal); a king, a knight and a pawn give no line to hold a piece on. `[C12 L3, C12 L7]`
- A pin against the king is absolute. The pinned piece may not leave the line at all, because the king would be in check; it is the strongest pin, and every square the piece watched is open. `[C12 L3, C5 L48, C5 L104]`
- A pin against a queen or a rook is relative. The piece may move, but then the piece behind it falls, so the move must be worth more than the loss. `[C1 L30, C12 L3]`
- A pinned piece may not leave the line, but it may still move along the line and may still capture the piece that pins it. `[C1 L30, C12 L3]`
- The power of a pinned piece is illusory. It guards squares it cannot reach, so treat them as free; what a piece pinned to its king defends is hanging, and a pinned piece cannot come to the help of its king. `[C1 L30, C5 L48, C5 L104, C5 L105, C8 L159]`
- Pins are a "meat and potatoes" tactic. They appear in almost every game and are easy to find, so look for one in every position. `[C5 L48, C5 L105]`
- A pin does not win material by itself; it wins when you attack the pinned piece, which cannot run. `[C1 L30, C12 L3, C12 L7, C5 L48, C5 L104]`
- When nothing defends the pinned piece, the attack wins it whole (one bishop move takes a rook that may not leave the line - take it at once). `[C12 L4]`
- So when the pinned piece is defended, add a second attacker before you take (a pawn attacker if it has one defender), and count attackers against defenders before you call the piece lost. `[C1 L30, C12 L3, C12 L4, C12 L7, C5 L48, C5 L105]`
- An absolute pin wins material by force - count the pieces. It is often made with a tempo move (one rook or queen move creates it), and it often comes with a deflection, because the pinned piece is also the guard of an important square; when his queen is the only guard, deflect her. `[C5 L48, C5 L104, C5 L105]`
- Choose the pin square with care. Pick the one that leaves your next move free (a square further back can let the defence interfere), and count every enemy defence, above all one that also attacks your queen, because it takes the move you needed. `[C12 L7]`
- A pin can last for many moves; it is a plan and a strategy, not only a tactic that wins at once. `[C5 L48, C5 L105, C5 L110, C2 L21]`
- So do not rush. Exploiting a pin at once is often weak because you simplify and lose the gain; do not simplify while it holds. `[C5 L48, C5 L105, C5 L110, C2 L21]`
- The pin often comes with a pawn wall - a pawn near his king holds a square while his piece is pinned - and you should keep your own pawn structure while the pin does the work. `[C5 L105, C2 L21]`
- Before trading into a pin, ask what the pinned piece is defending; the answer is usually the pawn or square the pin is really aimed at. `[C2 L21]`
- Remove your own pins quickly. A pinned piece is half out of the game; break the alignment and it comes back to life. `[C1 L30, C12 L3, C12 L4]`
- A pin can be broken. The pinned piece may capture the pinner; the pinned side may move the piece behind and release the line (a relative pin is broken by the shielded piece simply moving to a better square); he may break it with a check, or by taking the pinning piece; he can cross-pin your pinner. `[C1 L30, C12 L3, C5 L48, C5 L104, C8 L159]`
- Pins and loose pieces are two halves of one lesson. Every loose piece on your side is a combination waiting to happen, so every move ask of each piece whether it is the only guard of a loose man - sole defenders are the pieces to move first. `[C1 L30]`
- In the course 8 position, the candidate order decided it. The knight checks were dropped because the enemy queen did not have to be given up (the liberation was there but could not be used); the captures were dropped because taking the queen let a knight recapture and taking on c2 led to nothing. `[C8 L159]`

## [U031](../../unified-course/lessons/part-04/U031-pin-exploit.md) Exploiting a pin: add attackers, hit it with a pawn, torture it

- You have a pin; this is what you do with it. A pin is three pieces on one line - the attacker, the piece in the middle and whatever stands behind it - and any line piece pins: bishop, rook or queen (a rook on the same file does the work of a bishop). `[C1 L75, C12 L6, C3 L10]`
- An absolute pin is a list of forbidden moves, not a win. The pinned piece is not yet lost: it can still be defended, and it falls only when you attack it with something it cannot capture back. `[C1 L75, C12 L5, C12 L6, C3 L10, C2 L22]`
- Use the cheapest attacker - pawn, then knight, then bishop - and never a piece that is doing other work. `[C1 L75, C12 L6, C6 L94]`
- Take the squares, then the piece: every defender you trade off or drive away flips the count faster. `[C1 L75, C2 L23]`
- A killer pin is a pin the opponent cannot answer: the pinned piece may not move, cannot be defended again and cannot be unpinned in time. `[C12 L5, C12 L6]`
- Do not break your own pin to grab a pawn. When the bishop leaves the line, the pinned piece is free to run and the exchange goes the other way; leave the pawns on the pin line alone until the piece is won, and when a pawn sits on the pin line keep the pin and leave the pawn. `[C12 L5, C12 L6]`
- Count the ending before you cash in. The ending after the trade can be worse than the exchange, so count the pawns that remain before you accept the rook for the bishop, and when the trade gives a pawn ending, count the pawns before you take. `[C12 L5]`
- Pin the defender, not the target. The commonest winning pattern: his knight defends his queen, you pin the knight to the king, and the queen is suddenly defended by nothing. `[C1 L75]`
- A pinned piece guards nothing it cannot reach. Pinned to its king, it cannot move, so the squares it guarded are free and the square it cannot cover can be attacked: a pinned pawn is not guarding the square it seems to guard, so that square is open to you, and a pinned pawn cannot capture, so the squares it "controls" are yours - the pinned pawn is the strongest attacking tool in these positions. `[C1 L75, C8 L63, C8 L126, C8 L140, C8 L158, C8 L191, C8 L194, C8 L236, C8 L251]`
- Course 3 adds a caution: a pinned piece still guards its squares in one sense. `[C3 L10, C8 L63, C8 L126]`
- A pin is a weakness, and a pin made by a forced move is the weakness of the last move. `[C8 L63, C8 L126, C8 L191, C8 L208, C8 L236, C8 L266, C8 L319]`
- Pins make mates. A pawn pinned in front of the king cannot capture, so Qh5 or Qg6 arrives with threats nothing can answer; a pawn in front of its king can be pinned by a bishop; a king that must take a piece can pin its own pawn; and a pin makes the squares near the king weak. `[C1 L75, C8 L140, C8 L158, C8 L194, C8 L251]`
- Discovered check is the conversion tool: a check that moves a piece out of the way wins what it uncovers, and the same pin motif then repeats on the new file. `[C1 L75]`
- Do not stop at the check. A check (or a capture) can be the tool that creates a pin rather than the win itself: a check that forces the king onto a line with its own piece makes an absolute pin, a forcing check is stronger than one that does not force, and a check can be worth a rook if mate follows. `[C8 L126, C8 L128, C8 L191, C8 L194, C8 L208, C8 L251, C8 L319, C8 L331]`
- A major threat can be stronger than a check, and a downside such as a pin can drive the calculation. `[C8 L158, C8 L294, C8 L381]`
- h-file mate: one check existed, the queen took on h7 and the king took it; the bishop on h6 was pinned to the king, so h6 was not defended; the rook check on h3 used that, as there was no bishop to block, and the queen mate on h4 finished, the bishop covering the escape square. `[C8 L63]`
- Rxe7: the checks were dropped and most captures did little; one capture won an exchange and left work to do. `[C8 L126]`
- Nxd6 and Qa3: there were no checks, and most captures were dropped for lack of a follow-up. `[C8 L128]`
- Rh1+: three checks existed (rook b2, queen c2, rook h1); the first two had no follow-up and the opponent had a dangerous check of his own. `[C8 L140]`
- Mate threats while pinned: the queen checks on g7 and g8 and the bishop check on e5 reached no exploitable weakness, and one check was a mistake because our knight was pinned and could not move, so only the major threats were left. `[C8 L158]`
- Nf6+: three checks were listed (rook d8, knight d6, knight f6). `[C8 L191]`
- Rh1+ and Qh3: two checks were listed; the queen check on d1 lost the queen to the rook and was dropped. `[C8 L194]`
- Bxg2 or Qxg2: both checks had to be tested. The bishop capture was dropped (the queen takes it with no follow-up, leaving White a piece down); the queen capture was tested against blocks on g1 and king moves, so the check alone was not enough - the real gain was the absolute pin it made, and the answer to the weakness of the last move was a capture, not a check. `[C8 L208]`
- Rxh2+: the only check on the board, which the transcript calls a very high priority move. `[C8 L236]`
- Rh8+: of two checks the knight check on f6 was dropped because it blocked White's own diagonal (anti-liberation - a check that blocks your own diagonal costs you the line). `[C8 L251]`
- Qxg2+ dragging the queen: the check dragged the queen away from e1 (a weakness of the last move); Rxe1 followed with the queen on g1 pinned and not defending g2, and Bxf3+ mated on g2; if the queen had gone to f1, Rxf1 was mate at once. `[C8 L266]`
- Rxf7 and Bb3: checks and other captures had no spice; Rxf7 tapped a downside (the queen was pinned to the rook), and after Qxf7, Bb3 pinned the queen to the king, leaving the opponent in a dreadful situation with no good reply and losing material. `[C8 L294]`
- Qf6+: the check creates an absolute pin (a weakness of the last move), and Qg6 Bxg5+ Kh5 g4+ mates; the king is in a cage, the checks are forced and a bishop is ready for the final square. `[C8 L319]`
- Rxf6+: Rxf6+ Bxf6 Ng6# mates, and if Qf7, Ng6# (or Qg8#) also mates, so the opponent resigned. `[C8 L323]`
- Qxf7+ (two lectures): Qxf7+ Rxf7 Re8+ mates. The check creates an absolute pin on f8 - a weakness of the last move - and the rook on e8 is the follow-up and final blow; f8 is the killer square. `[C8 L331, C8 L332]`
- Major threats instead of checks: Re8! (no check is convincing and no capture either) attacks the queen; Qxe8 is forced and Nf6+ Kh8 Nxe8 Rxe8 Bxc6 wins, the king being in a cage and a knight ready for the final square. `[C8 L381, C8 L388, C8 L400]`
- Captures and checks that create a weakness: Rxf6 gxf6 Qh7+ Kf8 Nxe6+ Rxe6 Rxe6 fxe6 Qxc7 wins - the capture creates a weakness of the last move on f6 (gxf6 is forced) and Qxc7 is the final blow, a queen ready for the final square; Qg7+ Rxg7 Rxe8+ Qf8 Rxf8+ Kxf8 Ne6+ wins material - the check creates a weakness on g7 (Rxg7 is forced) and Ne6+ is the final blow. `[C8 L382, C8 L415]`
- A pin needs one guard. When one piece guards f7, a pin on that piece wins the square; count the guards of f7, find the piece that guards it, and pin it or take it. `[C5 L153]`
- One loose rook move and the pin decides the game at once, and the same pin wins games at every level, so practise the pattern. `[C5 L153]`
- A relative pin is a price to pay: the piece may move whenever the move is worth more than what stands behind it, and the count decides. `[C3 L10]`
- The pin ends when the line breaks: by moving the king off it, by putting a piece in between, or by taking the attacking piece. `[C1 L75, C3 L10]`
- A relative pin can be unpinned, so the work is the pressure, not the pin. `[C2 L22]`
- Pins are not one-way: answer his pin with one of your own, and when you are pinned look for the pinning move that also develops, blocks or defends (Bc8 in the Pelletier game did all three). `[C2 L23]`
- Pressure is not an attack: it is small demands he cannot answer. `[C2 L25]`
- The lecture of course 6 calls a pin a slow, strategic feature: the pin on f7 is the base of the plan. 11.d5 Nd8 12.Ne5 makes the pin work, and 12...dxe5 13.Bxe7 Rf7 keeps White on top, though 12.Ne5 is not needed - 12.Rd1 keeps the pressure. 15.Nxd5 keeps the long diagonal open; 15.cxd5 let 15...f4 give Black play. 20.Bc5 eyes f8, so a rook cannot sit on d8, and 21.b4 and 22.b5 start the second plan. 21...a6 was the ... `[C6 L94]`

## [U032](../../unified-course/lessons/part-04/U032-pin-defence.md) Defending against pins: the pinned piece defends nothing, illusory and self-pins

- Only three pieces pin: queen, bishop and rook. A knight never pins; its own weapon is the fork. `[C12 L8]`
- Before you call a pin complete, list every enemy piece - the king, the pawns and the other pieces - and ask of each whether it can move to the pinned piece in one move. `[C12 L8]`
- When no piece can defend, take the pinned piece at once: waiting gives the enemy the move that puts a defender in place. `[C12 L8]`
- An absolute pin takes a piece out of the defence and is the strongest form - the piece may not move at all, a pin on the king is complete, and it is a kind of disabling: his piece stays on the board and cannot work. `[C5 L23, C5 L103, C5 L107]`
- A pin is often a double attack: the pinned piece is a target, and the squares behind it and the squares it stood guard over are attack squares too - count them as undefended. `[C5 L103, C5 L107]`
- A sacrifice on the pinned line works, because the piece that should recapture may not. `[C5 L23, C5 L107]`
- The pin can be created: a check or a queen move can make it before you use it, and when a pin needs a queen move first, make it with a threat. `[C5 L23, C5 L103]`
- Check the pin before the count: a piece that cannot move is worth less than the table says. `[C5 L23]`
- When your own piece is pinned, cover the squares it has stopped guarding. `[C5 L23, C5 L33]`
- A quiet move that attacks a piece wins it - a threat is a forcing move when the piece cannot be saved - and a threat on two pieces needs one move that saves both, which he usually cannot find. `[C5 L33]`
- A relative pin is not a law. If your king is not on the line, the pinned piece may move, and you may give it up: a queen that seems lost can be a sacrifice with a win. `[C5 L106]`
- The king must be safe first: a relative pin is a chance only when your own king is not exposed. `[C5 L106]`
- A pinned queen is not a lost attack: it can still defend and support, so still count her support and look at the other pieces - do not panic. `[C8 L92]`
- Look for an absolute pin in your own camp first. In course 8 the rook on e2 looked along the second rank and the white pawn on g2 had the king on h2 behind it, so the pawn could not move and g3 was impossible - a pinned pawn is a weakness of your own position and cannot work for you, so note it. `[C8 L197]`
- Debug the line. In course 8 the queen could not go to d8 because it was pinned, so the move everyone wants was not legal: ask why the move fails and look for a way to repair it - a move that is not legal is a question, not an answer. `[C8 L245]`
- A trap can be built on his belief: he trusts the pin and takes the pawn, and his capture breaches a principle - he attacks before his king is safe. `[C5 L108]`
- Traps need a safe king: never set one with your own king in the centre. `[C5 L108]`
- The pin is only a threat when the pinning piece has a home: 14...Bb4 pins a bishop that is defended twice and has no square after the capture. `[C3 L61]`
- The intermediate check comes first: 13.exd7+ wins the knight on d7 before Black can enjoy the knight he took on c3, so take the check that wins a piece before the pawn that wins nothing. `[C3 L61]`
- 1.Bg5 is a provocation: it takes f3 from the pawn, so White cannot break the pressure on the diagonal to g2. `[C6 L125]`

## [U033](../../unified-course/lessons/part-04/U033-double-cross-pin.md) Double pins, cross pins and situational pins

- A double pin is two enemy pieces pinned at once, each on its own line; two pins in one position usually mean a fork is there. `[C12 L10]`
- The queen must move, and her defence of the other piece is trapped: if she recaptures on the pinned square she lands on a square a white piece holds. `[C12 L10]`
- A cross pin pins the same piece along two lines, one holding it to the king and the other to the queen. `[C12 L11, C12 L13]`
- Two attackers against one defender win the piece, because the pinned piece cannot run and the count of attackers decides. `[C12 L11]`
- A situational pin is not a pin by the rules: the piece may move legally, but the move loses more elsewhere, because a check or a mate opens when it leaves - the piece shields a line, not a queen. `[C12 L12]`
- The threat must be worth more than the piece you attack: count the follow-up before you call the piece held. `[C12 L12]`
- Find the closed line first: name the piece that may not move, and the line it may not leave, before you look for a capture. `[C12 L13]`
- When your attackers equal the defenders, add one more: when the pinned piece is defended, count attackers against defenders and bring the rooks to its file one at a time until the count is yours. `[C12 L13]`

## [U034](../../unified-course/lessons/part-04/U034-skewer.md) The skewer

- A skewer and a pin are the same line seen from the other end: two enemy pieces stand on one straight line and your bishop, rook or queen attacks from the far end. `[C1 L76, C12 L14, C12 L15, C5 L111]`
- The gain is the piece behind - it is a way of eating material: think of a barbecue skewer and take the piece behind, not the king. `[C1 L76, C12 L14, C5 L111]`
- With the king in front, a skewer begins with a check and the line runs through the king. `[C12 L15, C5 L111, C5 L112]`
- The check is the standard and the stronger form, so look for it first. `[C1 L76, C12 L15, C12 L16, C5 L111]`
- A skewer does not need a check: a bishop that attacks a queen attacks the piece behind her as well, because one line carries both. `[C12 L15, C12 L16, C5 L113]`
- Any line piece skewers: rooks skewer too - a rook check on an open file wins the piece behind the king, and a rook on a file wins the piece behind a queen - and a bishop needs a diagonal and a rook a file or rank, while the queen skewers on every line. `[C12 L16]`
- The conditions are strict: both pieces on one line, the front one forced to move, and no way for him to interpose or block between them. `[C1 L76, C5 L111, C5 L112, C5 L113]`
- With the king in front, the king must have no escape on the line - a flight square that still guards the piece behind kills the idea. `[C5 L112]`
- Your attacker must be safe: the front piece must not be able to take it. `[C12 L14, C12 L16, C5 L111, C5 L112, C5 L113]`
- Look for two of his pieces on one line after every capture: the pieces he has just used to defend something are exactly the ones that line up. `[C1 L76, C12 L14, C12 L15, C5 L111, C5 L112]`
- Force the alignment: the usual delivery is a lure - a check, a capture or a sacrifice that had to be taken puts the defender on the line. `[C1 L76, C5 L112]`
- The weakness of his last move is the tool: the square he left behind is the square you use, so look at it. `[C5 L113]`
- Find the defence and the square that stops it: look for the defence move that would guard the piece behind (such as Rf4) and for the square you control that stops it - in course 12's third board the rook would defend the bishop from f4, and the pawn on g3 guards f4; without that pawn Black plays Rf4 and keeps the bishop. `[C12 L14, C12 L16]`
- Take the bigger prize on the same line: when one board offers a bishop and a queen, compare the prizes first - in the last board two moves win a bishop, and the check on f7 wins the queen behind the king instead. `[C12 L16]`
- A skewer often needs a pin to work. Your attacker must stand on a square the enemy cannot use, and a pinned guard cannot use it: a pinned piece still looks like a guard (the knight on e7 covers d5 on the board, but it may not move, so d5 is free for the bishop). `[C12 L17]`
- Name the square, then the guards: find the square your attacker needs, list every enemy piece that guards it, and ask which is pinned. `[C12 L17]`
- Sometimes the skewer line is not ready: the square your bishop needs is covered, so open the line first. `[C12 L18]`
- The defender of the piece behind must go: the rook on d2 guards the queen on d7, so the check from h7 wins nothing until that guard is gone, and a check that lets the king defend the queen is a check you should not give. `[C12 L18]`
- A skewer can be the whole plan: one rook move, 1.Ra8, attacks the queen and lines her up with her own king on every square she runs to. `[C12 L19]`
- Two moves can take the same pawn and only one is safe: the one that steps onto a line with your own bishop behind it is the blunder. `[C12 L20]`
- Promote with a check: a pawn that promotes with tempo takes the move the enemy needs for his own pawn, so before you promote ask whether it gives check and look down the file behind your own pawn. `[C12 L20]`
- The defender's answers: block the line, move the front piece with a threat (do not defend the back piece - move the front piece so that it attacks something and make him answer you), counter-check, or give the back piece away for something better. `[C1 L76]`
- Bxg5 fxg5 Qe5 Rg8 Re1 Kf7 Qxe6+ Qxe6 Rxe6 Kxe6 Bc4+ Kf6 Bxg8 wins material, and the opponent resigned. `[C8 L356]`

## [U035](../../unified-course/lessons/part-04/U035-xray.md) The X-ray

- An x-ray is an attack, or a defence, through a piece: your line piece works on the square behind another piece, its own or the enemy's, so look through his pieces, not at them, and ask on every file and diagonal what stands in front of your piece and what is behind his. `[C5 L60, C5 L169, C5 L171]`
- The commonest use is the back rank: a rook defends or attacks a first- or eighth-rank square through a piece in the way, and the defender cannot take, because the capture opens the line for the piece behind and the mate arrives. `[C12 L35]`
- An x-ray does not appear by itself: build the line, putting your line piece on the line where his two pieces stand (stacked on a file, or his king blocking his own piece), clear the squares between, and put your piece behind his, from where it hits the piece in front and the one behind; use his own piece as the block, since he cannot move it without losing what stands behind. `[C5 L170, C5 L172]`
- The pawn on h7 is the front piece: your bishop on the long diagonal from b1 or c4, or your queen, attacks it, and the square behind is also a target; with his king on h7 or g8 the pawn hides nothing and the king is on the line himself. `[C5 L173]`
- Add the obstructed check to the list (a check that a piece blocks still counts as forcing; when every check is blocked, look at the blocked one again), and count a threat of mate in one as a forcing move, since he must answer it and his replies stay few: list the checks, obstructed checks and mate threats, then the attacks on his queen and the captures. `[C5 L44]`
- First game: White keeps the dark bishop and a better structure, and Black's plan is to make it passive and use the c2 pawn. 15...Bxa4 takes a pawn and looks like a self-pin, but the pin is harmless and not exploitable, c2 being the real target; 16...Qb5 threatens ...Bxc2, so White spends moves on defence, and 17.Kd1 and 20.Kd2 show the cost, the king walking because the bishop hits c2 with check (attack the pawn his ... `[C6 L43, C6 L96, C2 L29]`

## [U036](../../unified-course/lessons/part-04/U036-discovered.md) The discovered attack

- A discovered attack unblocks a piece: you move one piece out of the way and the line of the piece behind it opens onto a target. `[C1 L80, C12 L32, C5 L77, C5 L79]`
- Names: in a discovered attack the target is not the king, or the check comes from the piece that moved; when the check comes from the piece whose line was opened, it is a discovered check, which has its own lesson. `[C1 L80, C12 L32]`
- One move makes two attacks: the moving piece hits one square and the piece behind it hits another, and two threats beat one defence, because he has one move and cannot answer both. `[C5 L77]`
- The moving piece is free to do something else on the same move, and it must: move it to a square where it attacks something, takes something or gives check, so the enemy has no free move. `[C1 L80, C12 L32, C5 L77, C5 L79]`
- The with-check version is the strongest: if the moving piece gives check, he must answer the check, the uncovered piece takes its target for nothing, and he cannot save the rook or queen you attack. `[C1 L80, C12 L32, C5 L77, C5 L79]`
- Tempo: an absolute tempo is a check - he must answer and has no choice. `[C5 L79]`
- A perpetual check is a draw, not a win: count the result before you take it. `[C5 L79]`
- You must look for it on every move - the move that wins is often not the move you wanted to play. `[C1 L80, C12 L32, C5 L77]`
- The discovered attack can be set up: a check or a sacrifice (a lure) can put the enemy king or queen on the square you need, setting up the discovery without other preparation. `[C1 L80, C12 L32]`
- The defence is the same as against any line attack: block the line, move the target, or trade the back piece. `[C1 L80]`

## [U037](../../unified-course/lessons/part-04/U037-discovered-check.md) Discovered check and double check

- In a discovered check the check comes from the piece whose line has been opened: you move one piece and the piece behind it gives check (in a discovered attack the moving piece was the one that checked). `[C1 L81, C5 L80]`
- The moving piece is free: choose its square by what it wins, not by whether it attacks. `[C1 L81]`
- It is also a defensive move: when you are in check, a piece that steps between can open your own line at the same time - answer and counter in one move. `[C1 L81]`
- It needs preparation like everything else: the king must be on the line, the line must be clear behind your piece, and the moving piece must have a square that wins something; lure the king onto the line if he is not there yet. `[C1 L81]`
- Use it as the conversion in a winning position: check, king moves, you take the piece, check again - endgames with a king on an open file are full of these. `[C1 L81]`
- In a double check two of your pieces check the king at once. `[C1 L82, C12 L43, C5 L80, C5 L86, C5 L87, C5 L189]`
- He cannot defend. Blocking stops only one of the two lines (there is no square that stops both), capturing one checker still leaves the other, and taking the piece that moved changes nothing - so the only legal move is a king move. `[C1 L82, C12 L43, C5 L80, C5 L86, C5 L189, C8 L93, C8 L151, C8 L168]`
- That gives you a free hand. The moving piece's safety does not matter: it often stands next to the enemy king and cannot be taken, you may give the checking piece away freely, your queen can stand in front, attacked and still safe, and your other pieces may hang, because he cannot take them while his king is in check from two pieces - the king is the only piece that must move. `[C12 L43, C5 L80, C5 L86, C5 L88, C5 L189]`
- A double check can save a lost position: if your pieces hang, look at it before you give up, and the position is not lost while the checks last - keep calculating instead of resigning. `[C5 L86, C5 L88, C5 L189]`
- Count the king's squares, not his blocks, before you play the double check - list them one by one, including captures of your pieces; if there are none, it is mate. `[C1 L82, C12 L43, C5 L80, C5 L86, C5 L87, C5 L88, C5 L189]`
- The moving piece often takes the escape square itself: a knight that checks and covers the flight square at once is the commonest mate in this module. `[C1 L82, C12 L43, C5 L80, C5 L87]`
- The preparation is a lure or a sacrifice: sacrifice or check to drag the king onto the square where the double check mates (Qd8+ Rxd8, then the discovered double check arrives), or give material to open the line or put the second piece on it. `[C1 L82, C12 L43, C5 L80, C5 L86, C5 L87]`
- The rooks work as a pair: one drives and the other mates. When the king is on h8, the h-file and the seventh rank are the tools: bring the second piece to the file or rank the king left and mate on the square the king cannot cover. `[C5 L88]`
- The pattern repeats: the same net appears in many games under different names, so look for the double check first in every position, but calculate it to the end, because a double check that fails leaves you a piece down, and a combination that needs three checks is fragile - check his first reply before you start. `[C5 L87]`
- The sequence is five moves and every one is forced: Nf7+ Kg8, Nh6+ (double check) Kh8, Qg8+ Rxg8, Nf7 mate - nothing in it is optional for either side. `[C1 L111]`
- The pre-conditions are exact: he has castled, the squares beside the king (g7, h7) are occupied by his own pieces, the rook can reach g8, f7 (c7) is empty - no pawn, no piece - and your queen stands on the long diagonal with a clear path to g8. `[C1 L111]`
- Learn the five moves as one unit, so in a game you only have to notice the pre-conditions, not calculate. `[C1 L111]`
- Smothered mate by calculation: several checks existed and one was a double check - the cheapest line on the list, because the king must move. `[C8 L93]`
- Qxh7+: three queen checks existed and all were dropped - they gave the defender options or freed his rook, and a check that frees the defender is a loss. `[C8 L151]`
- Capture first, then the double check: the knight check on g3 had liberation spice (it set the bishop free, and the pin on g2 made h3 weak) but White had nothing after it, and the enemy could take the knight, so both knight checks looked weak. `[C8 L168]`

## [U038](../../unified-course/lessons/part-04/U038-windmill.md) The windmill

- A windmill is a discovered check that keeps coming back, a series of checks in which each check wins material and the same position returns. `[C1 L91, C12 L31, C5 L130]`

## [U039](../../unified-course/lessons/part-04/U039-remove-guard.md) Removing the defender (removing the guard)

- Every king has a bodyguard, one piece doing most of the defensive work: the classic is a knight on f6 (f3 for Black), guarding h7 and h5, covering g4 and blocking the h-file (L37), but the same logic covers the fianchetto bishop (L50), the rook on f8, a knight on e7 covering g6, or a queen on f7 or another key square: the defender is whatever makes your best square unavailable, found by asking what the guard does, ... `[C1 L73, C5 L24, C5 L116, C5 L118]`
- Deflection means giving something up so a defender must leave its square, the gift's price being the value of the square it clears. `[C3 L17]`
- The value of a check or capture can be the defender it removes rather than the check itself; a capture often works because it removes a guard, so look for the guard first and take the defender, not only the piece. `[C8 L78, C8 L104, C8 L135, C8 L163, C8 L184]`

## [U040](../../unified-course/lessons/part-04/U040-deflection.md) Deflection: force the defender off its duty

- A defender that is busy is not defending: deflection (distraction) forces a piece off the important duty it performs, then you take what it left behind (L37, L17). `[C1 L79, C12 L30, C5 L74, C5 L75, C5 L117]`
- A guard is also a piece with work of its own, and the two pull in opposite directions, the square it holds and the move it wants to make: before attacking a guarded square, name every square and piece the guard holds and count the moves it wants for itself. `[C3 L12]`
- Interference blocks the line between an enemy piece and the square it guards: the defender stays on the board but its guard is gone; it is the other side of liberation, taking away his use of a line instead of freeing your own. `[C8 L19]`
- First example: batteries on two lines made killer-square candidates (a battery makes a killer square ready), so the checks were listed; the knight capture on g5 opened the long diagonal and gave access to g7 and h8, liberation spice (take the piece that opens the line if safe); the queen checks on c4 and f6 lost the queen and were dropped; the rook check on e7 beat the queen check on g7 because it dragged the bishop ... `[C8 L161, C8 L202]`
- With a pawn on the seventh in a bishop ending, both king h7 and king f8 win; king h7 is preferred because it controls the short diagonal without a tactic, and king h8 is simpler still, the bishop being driven off from there without any trick (when winning easily, use it). `[C11 L86]`

## [U041](../../unified-course/lessons/part-04/U041-decoy.md) Decoy and attraction: bring him to the square you chose

- A decoy (attraction) lures an enemy piece to a square where a tactic hits it: the square is poisoned and the piece is safe until it goes there. `[C1 L87, C12 L34, C5 L30, C5 L72, C5 L73]`
- A decoy can remove a defender: the guard is offered something it must take, and the square it held is left empty, usually the square the mating move needs. `[C12 L42]`
- A check is the rope, the cheapest way to move the king, since he must answer it; the point is the new square: you want him on one exact square, and the prize is behind him, the piece he was guarding or blocking, which falls once he steps aside (look at the line he opens). `[C12 L47]`

## [U042](../../unified-course/lessons/part-04/U042-overload.md) The overloaded defender

- An overloaded piece has two jobs, or too many: it defends two things, or defends one and attacks with the other, or guards two entry squares, and it can do only one, so a defender guarding two things guards neither well: attack one job and it must give up the other, leaving something loose or a square unguarded. `[C1 L37, C12 L44, C5 L95, C5 L185]`
- A pawn can be the hero: the sacrifice aims at the queening square, not material. `[C5 L115]`
- At move 42 Black chose between 42...Bxe3, giving a bishop for two pawns to empty d2, and 42...Rdxg2, taking the pawn at once and keeping the bishop. `[C4 L3]`
- First game: 17.Bf4 answers the attack on the queen with an attack on the queen and still hits the c5 bishop (answer an attack on your queen with a bigger attack). 17...Qe7 18.Qc3 Bd6 19.Bxd6 Rxd6 20.c5 bxc5 21.bxc5 puts the d6 rook under fire; 21...Rd7 22.Be4, stronger than it looks because the d7 rook must guard b7 and d8, Rb8 leaves the rook with no escape square (put his rook on a square with no exit). 23.Ne5 ... `[C6 L127, C6 L128]`

## [U043](../../unified-course/lessons/part-04/U043-interference.md) Interference: put a piece in the way

- Interference (disconnection; use the word that helps you see it) puts one of your pieces on the line between his guard and the square or piece it defends, so the guard loses contact and cannot reach it; it is the opposite of liberation. `[C1 L89, C12 L38, C5 L32, C5 L90, C5 L91]`
- A passed pawn can win the game and a blockading piece is the only thing stopping it, tying that piece out of the game; interference removes the blockader: find the piece blocking the pawn and the line keeping it in place, cut that line with a threat or check (when a bishop blockades, place a piece on its diagonal), and the pawn runs. `[C5 L92]`
- Annihilation means destruction, the crushing of an enemy piece, and it is bigger than one thing: it removes the piece stopping mate, guarding another piece or a square, or the enemy attacker. `[C12 L29]`
- A discovered attack is two pieces in one move: one steps aside and the line of the other opens onto something. `[C3 L11, C8 L72]`
- A check can cut a defender off, a spice of its own: a cut-off defender loses all the squares on its line. `[C8 L118, C8 L218]`

## [U044](../../unified-course/lessons/part-04/U044-clearance.md) Clearance and square vacation

- Your own piece can block your own line: before you look at the enemy, look at the squares between your pieces, and before any sacrifice check whether your own piece is the only thing stopping your attack (L96). `[C1 L90, C12 L45, C12 L46, C12 L53, C5 L135, C5 L136, C5 L137]`
- Every move also vacates a square, which becomes free for another piece: square vacation is the strength of your last move, the other side of the coin from the weakness of the last move, and the idea is easy to forget, so name the square your move leaves empty before you play it. `[C5 L59]`
- White's 15.f4 put his pawns on dark squares, so the light squares c4 and e4 became targets: find the colour his pawns left weak and trade the bishop of that colour, 16...Bf5 being the logical plan, since White has no light bishop to answer it. `[C6 L53]`
- Two checks were on the board, the bishop capture on d7 and the queen capture on e6. `[C8 L207]`

## [U045](../../unified-course/lessons/part-04/U045-intermediate.md) The intermediate move (zwischenzug)

- Before you recapture, look for one more move: the recapture is an obligation you can postpone, not a law, and an automatic recapture is often the second-best move, since it restores the count and nothing else, giving him the move and taking no square. `[C1 L38, C12 L36, C5 L21, C5 L131]`

## [U046](../../unified-course/lessons/part-04/U046-desperado.md) The desperado

- A desperado is a piece that is lost anyway (already attacked and unsavable), so before it goes it takes as much as it can: you do not choose the loss, you choose the price. `[C12 L40, C5 L76]`

## [U047](../../unified-course/lessons/part-04/U047-counter-threat.md) The counter-threat: answer with a bigger threat

- A counter-threat answers an attack with a larger one instead of moving the attacked piece: before you run, ask what you can take, and look at his king and undefended pieces, not at your attacked piece. `[C12 L39, C5 L252, C3 L55]`

## [U048](../../unified-course/lessons/part-04/U048-trapped-piece.md) Trapping a piece

- A piece with no retreat square is lost without a capture: it can be mated like a king, the same skill and process as mate with another target, squares rather than pieces being the target. `[C5 L26, C5 L143, C5 L144, C5 L249, C3 L27, C2 L46]`
- A bad bishop is one with no squares, not one with pawns on its colour; it needs a future square or must be traded, so ask where yours will live in the ending, and if nowhere, change the structure. `[C2 L54]`
- First game: 6...Qb6 was the mistake (6...e6 or 6...Be6 equalised); 7.cxd5 Qxb2 8.Rc1 made it worse, the queen having no safe square; 8...Nb4 9.Na4 is the trap, home preparation from Paczynski's column after the 1933 match, the queen having only a2 and a3; 9...Qxa2 10.Bc4 and 11.Nf3 cut off her retreat, 11...Bxf3 12.gxf3 kept her on a3 with no way home, and 13.Rc3 Nd3+ 14.Qxd3 Qd6 15.Nc5 won the queen, Black ... `[C6 L98, C6 L114, C8 L138]`

## [U049](../../unified-course/lessons/part-04/U049-undermining.md) Undermining

- Undermining takes the support away from below, so the piece on top has nothing: the same idea as removing the guard, pictured as pulling the weed out by the root. `[C5 L119]`
- 4.d4 provokes 4...e4, inviting the pawn you want to attack, since a pawn on e4 is easier to undermine than one on e5 (provoke the pawn forward so it leaves its chain, when his chain points at your centre). 6.e3 fixes the e4 pawn and prepares f3: fix the head of the chain with a pawn that also prepares a break, then undermine with the f-pawn (f3 undermines it, f4 gives a half-open f-file; 6.e3 and 10.f3 are the ... `[C6 L69]`
- A capture that removes a defender can make another check work, the weak square being the goal. `[C8 L120, C8 L146, C8 L243]`

## [U050](../../unified-course/lessons/part-04/U050-annihilation.md) Annihilation and throwing a bomb

- The bomb is a self-blocking sacrifice: your piece lands on the square both enemy guards need and is usually lost. `[C12 L52]`

## [U051](../../unified-course/lessons/part-04/U051-back-rank.md) The back rank

- The back-rank mate: his king sits on the eighth rank (your first), the default square after castling, since most players castle short; his own pawns or pieces box it in, and a rook or queen (she mates on the rank like a rook) arrives on that rank with check: mate, because the king has nowhere to go [L62, L16]. `[C1 L84, C5 L25, C5 L179, C5 L181, C5 L183, C5 L246, C5 L253, C5 L258]`
- The corridor generalises it: a corridor is a line with locked doors, the king caught on a rank, a file or a diagonal. `[C5 L211]`
- Back rank, f7 and the long diagonal (the diagonal of death) are defaults: downsides players accept without thinking, and many games end on them. `[C5 L179, C5 L246, C5 L253]`
- Usually one piece guards the entry square, so the tactic is really a removal: sacrifice, deflect or overload that guard, then the check lands [L73, L37]; the piece that guards is the target, hit it and the net opens. `[C1 L84, C5 L25, C5 L181, C5 L184, C5 L258]`
- The three forms. First, the standard queen sacrifice: Qd8+ Rxd8 (forced), Rxd8 mate, pulling the defender onto the square where the rook wins [L41, L38]; the queen sacrifice on the rank draws the king or guard into the open and the rook or pawn finishes. `[C1 L84, C5 L25]`
- The defence is one move, made early: luft (h3/g3) or a rook kept on the back rank [L62, R23]; so count the luft squares before the attack, not after it has started [L35], and count his blocks (if he has one, look for another way in). `[C1 L84, C5 L179, C5 L181, C5 L182, C5 L183, C5 L253]`
- Look at his last move: it often leaves the rank, opens the file or moves the piece that guarded the mate, and that move is the weakness you use. `[C5 L179, C5 L181, C5 L183, C5 L253]`
- The trap is often quiet: the first move only threatens mate and is not a check, so look for the threat before the check. `[C5 L183, C5 L184]`
- An open centre is a tactical sign: lines are open in both directions and loose pieces appear because nothing guards them. `[C5 L258]`

## [U052](../../unified-course/lessons/part-04/U052-promotion-tactics.md) Promotion tactics: help the pawn home

- A passed pawn on the seventh is a threat that wins material without moving: pieces must stop it, and the squares they leave are the real profit [L44, P9]; a pawn on the seventh is worth a rook, so spend a rook to help it. `[C1 L85, C12 L54, C5 L99]`
- The tactics are all about the last obstacle: one pawn, one piece or one square stands between you and a queen [L72]; one guard, one problem, find the piece that stops the pawn and the tactic writes itself. `[C1 L85, C12 L54]`
- Promote with check or mate whenever possible (the new queen is strongest arriving with check; after promotion look for the mate at once, the queen is new on the board), and choose the right piece: a queen that stalemates is a draw, a rook or knight that wins is a win [L59, L11]; underpromotion wins some games, a knight giving check, a rook avoiding a stalemate trick. `[C1 L85, C12 L54]`
- Pawn race (lecture 110): both sides pushed a pawn to queen; the side that queens first wins and one tempo decides it. `[C8 L110]`
- Underpromotion with double check (lecture 196): White had a pawn on f7 and a check was available; the easy f8=Q worked (the king took, and the rook came to f7 for mate), but promoting to a bishop was stronger: the pawn left f7, so the rook on b7 checked the king on g7 together with the new bishop on f8, a double check no piece can block. `[C8 L196]`
- Removing the guard of the promotion square (lecture 255): the pawn check e7 tested first failed, the bishop took and e5 could not be used; so Qxf6 took the defender of e7, the queen for a rook; Black's one good answer was Rxf6, then e7+ came with the threat of e8, the king could not go to e8 (a white bishop saw it) and had to go to d7, and the pawn queened on e8 with mate, a very neat line. `[C8 L255]`
- Sacrifice that opens the promotion (lecture 283): Qh1+ forces Kxh1, the only move, then c1=Q+ promotes with check (the pawn on c2 was one step from queening; the check made it happen), and the new queen keeps checking from c6 or h1; the killer common square h1 is the key, covered by the queen after promotion. `[C8 L283]`
- A quiet king move (lecture 367, Black to play): after listing checks and captures (none convincing) and major threats, Kd5, a king move that avoids panic, then Ne7+ (forced) Ke4 Nxc8 f3+ Kf2 Bh4+ Kg1 f2+ Kh2 f1=Q, the final blow, wins; the opponent resigned. `[C8 L367]`
- Checks that create a weakness (lectures 394 and 405): Qg4+ Kh7 (forced) Qg7+ Bxg7 hxg7+ Kg6 g8=Q+ mates: Qg4+ creates a weakness of the last move (g4), a queen can create one, the king is in a cage, the checks are forced and a queen is ready for the final square; prefer the check that creates the weakness, check every reply is forced, judge the final position and verify the mate. `[C8 L394, C8 L405]`
- Major threats stronger than a check (lectures 412 and 418): Rf2 (a threat, not a check, the rook creating a weakness) c2 (forced) Ba3 c1=Q Rxb2 wins, with a bishop ready for the final square; e5 (a threat, not a check, creating a weakness) Qc5 (forced) Qf6+ Kd7 e6+ wins. `[C8 L412, C8 L418]`

## [U053](../../unified-course/lessons/part-04/U053-underpromotion.md) Under-promotion: which piece to make

- Promotion is a choice, not a reflex: a pawn can become any piece, and a queen is right almost always; the "almost" is where games are thrown away [L3]. `[C1 L59, C12 L55, C12 L56, C5 L167]`
- The trap is stalemate: a new queen covers more squares, can take away every square around his king without giving check, and the game is a draw with a queen on the board [L11]; a queen that stalemates is worth less than a rook that wins. `[C1 L59, C12 L55, C12 L56, C5 L167]`
- The knight is the common underpromotion: it gives checks a queen cannot give on that square, so some squares need a knight. `[C1 L59, C12 L55, C12 L56, C5 L167, C5 L168]`
- Do not hurry: the pawn is still a pawn, so promote late, when the checks and threats are ready, and improve everything before the irreversible push [L63]. `[C1 L59, C12 L55, C12 L56]`
- The same precision wins 0.00 endings: stalemate nets and zugzwang construction are weapons, not accidents; before accepting a draw, look for the underpromotion, the waiting move, and the net that leaves him no legal move that does not lose [L56, L69, L86]. `[C1 L59]`
- Find and name the promotion square and the piece that stops the pawn (the guard), and find the move that removes or deflects it. `[C12 L56, C5 L167]`
- When the knight for a mate is missing, create one by promotion: with a pawn on the seventh, promote to a knight (not a queen, rook or bishop); the check drives him to the back rank, then the knight moves with a discovered check, opening a line, and the rook mates on the edge, on f8 or h8, guarded by the knight. `[C5 L223]`
- Under-promotion is rare, so check it twice: reaching for it every time is its own mistake, and a rook or knight that cannot mate a king with no support converts a win into a draw [L12, L14]; promote to a queen in 99 positions out of 100 and check the hundredth before you move. `[C1 L59, C12 L55, C12 L56, C5 L167, C5 L168]`

## [U054](../../unified-course/lessons/part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy

- The quiet move is the one you skip: the eye looks for checks and captures, so the strong quiet move stays hidden. `[C12 L49, C5 L43, C5 L69, C5 L162, C5 L178]`
- What it does: it makes two threats, or one that cannot be met; a threat of mate is enough and forces him as much as a check (a move that threatens mate is a forcing move). `[C12 L49, C5 L43, C5 L69, C5 L178, C3 L30]`
- The king is often the target: the move takes a square, not a piece; a quiet queen or rook move takes squares from the king before any check. `[C12 L49, C5 L43, C5 L69, C5 L162, C5 L178]`
- It needs a calm position for him: no check of his own and no good move. `[C5 L69, C5 L162, C5 L178, C3 L30]`
- Choosing between two quiet moves that calculate about equal: first toward the centre, then the piece move nearer to his king; with both kings castled kingside, a piece nearer to your own king; with kings on opposite sides, a protected square. A step back is a normal candidate. `[Adam's test games, December 2026; app lesson M34]`
- Give the first idea and its safety check a short time, and most of the time to a second look over all moves for a better one. A rule or a plan only chooses between moves that calculate about equal; waking up a sleeping piece must not cost anything. `[Adam's test games, December 2026; app lessons M158, M88, M189]`
- Lecture 169: Rf3+ was dropped at once (nothing followed); Rxg7 was kept, exposing the king and opening squares like h7 (liberation spice). `[C8 L169]`
- Lecture 172 (Black to play): the checks were few (the only queen check, on g2, gave nothing) and the captures too (one lost the queen, the other a lost position), so major threats (a mate threat or an attack on the queen) were the only source. `[C8 L172]`
- Lecture 182: the checks (Qg7+, Qxf8, Qxh7) were all dropped because the spice was not usable: Qxh7 opened the h-file but the rook was taken and Black had time to defend; White lacked the pieces. `[C8 L182]`
- Lecture 224: three checks (Ra7+, Ng5+, Ne5+). Ra7+ was dropped at once: too few pieces to follow up, and an attack without follow-up is not a candidate. `[C8 L224]`
- Lecture 242: the king was in a cage before any move, a spice already on the board. `[C8 L242]`
- Lecture 249: two checks, one a sacrifice with a point: Qxh2+ was kept, the king had to take, pulled to h2; Rh4+ next, the king had to go to g1. `[C8 L249]`

## [U055](../../unified-course/lessons/part-04/U055-zugzwang.md) Zugzwang

- Zugzwang means the side to move would rather not move at all: every legal move makes his position worse, and the rules do not let him pass; the move (the turn) is the weakness, and a side that must move must give something up. `[C1 L56, C12 L50, C5 L132, C11 L11]`
- It lives in the endgame, where with few pieces one square decides, and it decides endgames: a king move that wins the race is zugzwang in practice. `[C1 L56, C12 L50, C5 L132]`
- In bishop versus knight it is decisive for a structural reason: the bishop loses a tempo by sliding along its diagonal while controlling almost the same squares, while the knight loses the squares it covered every time it moves [N14, B19]; so the bishop side can shuffle for ever and the knight side must keep giving ground, which is why B-vs-N endings are often won by zugzwang rather than material [L53]. `[C1 L56]`
- The waiting move is the tool: play a move that changes nothing for you and let the enemy move first. `[C1 L56, C12 L50, C5 L132, C11 L11]`
- Take away his waiting moves (fix his pawns, control the squares his pieces could shuffle on) and keep one pawn move of your own in reserve for the last tempo [L40, P10]; exhaust his pawn tempos first, fixing or trading harmless moves like a6 and h6 before you squeeze [L33]; restrict him to one square, then play the waiting move [L31]. `[C1 L56, C12 L50]`
- It wins material: put a piece where the only answer to your threat abandons a defence (a rook on c8, and the bishop it guarded falls, because he has no free move to keep it) [L37]. `[C1 L56]`
- 3.g3, 4.Bg2, 5.O-O is the Catalan, and the bishop on g2 is the piece the plans serve. `[C6 L120]`

## [U056](../../unified-course/lessons/part-04/U056-blockade-tactic.md) Blocking and blockade as a tactic

- Blocking is not interference: interference cuts the line of a piece; blocking stops a pawn before it moves, or takes the square where the king wants to go. `[C12 L51]`
- The flight square is a target: when the king has one square, cover it or take it and the mate follows; the blockade is often a square, not a pawn, closed the same way. `[C12 L51, C5 L134]`
- A blockaded passed pawn is a goal, not a problem, and a future check, not only a weakness: a pawn one step from promotion is a spice to look at first, before any calculation, even when blocked (a blockaded passer cannot move, so it is not yet a check source). `[C8 L115, C8 L239, C8 L254, C8 L258]`
- Lecture 115: the position's goal was to free a passed pawn blocked by a piece; checks did nothing and captures did not help the pawn, so the list went to major threats, where an attack on the queen counts because the queen costs most. `[C8 L115]`
- Lecture 239: one check was there, with the perks of the position (weaknesses of the last move, killer squares, liberation). `[C8 L239]`
- Lecture 254: a white pawn on the seventh, its liberation a spice to see before calculation. `[C8 L254]`
- Lecture 258: two checks, Rxg3 and Rf8+. Rxg3 gave a rook for nothing and did nothing for the blocked pawn; Rf8+ was kept: the bishop had to take, lifting the blockade on the d-pawn. d6+ came at once; Black had two legal moves, both blocks: the queen block on d5 was taken by the bishop, the block on e6 too, and Be6 was mate; the rook check was absolutely crushing. `[C8 L258]`
- Lecture 263: Black had a blockaded pawn begging to be liberated (a criminal that wants to be freed), so spice potential was high. `[C8 L263]`

## [U057](../../unified-course/lessons/part-04/U057-drawing-tactics.md) Saving lost games: stalemate tricks and perpetual check

- A lost position is not a lost game: stalemate, perpetual check and the fortress are real resources, and finding one is a skill like any other [L63, L11]; a combination can save a lost game, the aim being the draw, not the win. `[C1 L86, C5 L101, C5 L102]`
- Endless checks are a draw: if he cannot stop them, the game is drawn whatever the material (threefold repetition ends it [L19, L56]); his extra pieces cannot block a check on the king, and some players call it unfair, but it is part of the rules and you use it. `[C1 L86, C5 L101, C5 L102]`
- The seesaw (windmill) is the winning cousin: a run of checks coming back to the same file wins material; the discovered check is its engine (one piece moves, another checks), and the defender cannot answer two lines at once, which is why the same two moves repeat. `[C5 L27]`
- Stalemate is a draw: he (or you) has no legal move and is not in check; it needs no check, and a check is not stalemate, only a check. `[C1 L86, C5 L165, C5 L166]`
- The same idea saves the winner from blunders: before promoting check stalemate, before taking the last piece check he still has a move [L59, L11]; if you are winning, make luft and keep one piece able to move, the two things that make these draws impossible [L62, L56]. `[C1 L86]`
- Worked example (course 8, lecture 114): f6 looked winning but had to be calculated against the strongest reply, the stalemate trick: Kg8 drew, since f7+, Kf8 and the king on g7 with no legal move was stalemate. `[C8 L114]`

## [U058](../../unified-course/lessons/part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces

- A combination is a forced sequence that uses a peculiarity of the position to reach a goal: mate, a won piece or a won pawn; a small gain is enough (the micro downsides: one square, one tempo or one improved piece). `[C1 L88, C12 L58, C5 L8, C5 L9, C5 L55]`
- A real combination is a chain of two to four motifs, not one: the lecture takes a single queen move and finds three in it (a sacrifice, a distraction and an attraction), with the knight fork as the fourth [L79, L87, L78]. `[C1 L88, C12 L63]`
- The names are labels, not the skill: nobody needs to memorise the list, what matters is seeing the geometry and the order [L34, L43], and a good calculator finds these without knowing the terms; forcing moves hide in plain sight as plain tactics that rarely have a special name. `[C1 L88, C12 L63, C5 L55, C5 L57]`
- The peculiarity is what you name first: a relative pin, an undefended piece or a king with no square. `[C5 L8, C5 L9, C5 L55]`
- The removal test: ask "if this enemy piece were not there, what would work?" and find the move that removes it. `[C12 L62]`
- A battery is two pieces on one line, usually the queen behind a bishop or rook; the arrangement is not the point, the common square the two can use is, and the battery often needs a preparing move so the pieces can meet there. `[C5 L52]`
- The sacrifice is meat and potatoes: it appears in most combinations and is not a tactic of its own; you must be willing to give material for the position. `[C5 L8, C5 L9, C5 L61, C5 L120]`
- Give it a job: open a line, remove a guard, take an escape square, or buy the file, square or tempo for the rest; a sacrifice is the usual price in a chain, and one piece for one square is enough when the square gives the mate. `[C12 L63, C5 L57, C5 L61, C5 L120]`
- Calculated sacrifices are safe: if you see the line to the end the risk is very small; longer ones like the exchange sacrifice are a judgement of the position, not a calculation. `[C5 L61, C5 L120]`
- The double rook sacrifice on the king: the mate needs the pawns gone, with f7 and h7 removed the queen on g6 or h5 mates, and the sacrifices are only the road to that picture. `[C12 L58]`
- Not every check is cheap to calculate: in the transcript Be4+ had three replies and Qe4+ more, while Rxh6+ had one; it was clearer, opened the h-file, and the mate came on h8 in a short line. `[C8 L68]`
- A chain of motifs that is not forced is a plan, not a combination: he plays a quiet move and the line evaporates [L34]; one bad link spoils the rest, a single non-forcing move in the middle ends it [L38]. `[C1 L88, C12 L63, C5 L8, C5 L55, C5 L120]`

## [U059](../../unified-course/lessons/part-05/U059-mating-net.md) Building the mating net: take the escape squares

- Checkmating is the art of taking squares: the job is counting squares, not attacking; the king's squares are the real target, a mate needs a contained king, and when you take his squares the mate follows without effort, the mate being the last step (the last check) of that work. `[C5 L20, C5 L67, C5 L68, C5 L175, C5 L195, C5 L196, C5 L250, C2 L15]`
- The net is built first and the mate is the last move, not the first: every move takes a square, one per move, and the net closes; keep the order, squares first, the mate last. `[C5 L67, C5 L175, C5 L176, C5 L177, C5 L250]`
- But a check can give him a square: before you check, ask if the king gains a flight square; a square that looks strong (the common square) can give the king an escape, so compare it with the better move, and play the move that leaves no square rather than the first idea that gives the king air. `[C5 L68]`
- His own pieces help you: they are walls, not defenders (a rook on f8 or g8, a pawn on h7 or h6 blocks his road), and the pawns around the king are part of the net. `[C5 L67, C5 L68, C5 L175, C5 L177, C5 L196, C5 L250]`
- A support mate needs two pieces on one square: one checks, the other covers the escape squares (a knight and queen work together, the knight taking the squares and the queen mating next to the king; a knight on the rim covers fewer squares, so check what each piece guards before the sacrifice). `[C5 L20, C5 L67, C5 L195, C2 L15]`
- One move ignites the mate: a forcing move makes the mating square possible, and the first move is often quiet (a rook lift or a pawn move is better than a check). `[C5 L31, C5 L176, C5 L195, C5 L196, C5 L250]`
- Start with every check: they are few, so list them all and write them down before you choose. `[C5 L196, C5 L201]`
- Read the attacking signals: a missing h-pawn, an open file, a pinned defender; judge the defence, not the attack. `[C2 L15]`
- White's small inaccuracies accumulate: 15.Nf5, 20.Rc1 and 21.g4 each weaken a square, and 21.g4 puts more pawns on light squares, so the dark squares round the king are weak. 23...Bd6 is the plan: trade the dark bishop, because White has none to answer it; 24...Bg5 takes the g2 escape square (one piece on that square is enough for a tactic); 27...Nxd4 wins a pawn and opens the d-file; 28...Nf3+ starts the mate, and ... `[C6 L52]`
- Lecture 40: a long forced line is a tour, not a commitment: you can look at it and not play it. `[C8 L40]`
- Lecture 86: two checks looked strong and both were calculated: Qc2+ Ka1 then Nd2 mated; or Qc2+ with a reply giving a rook check on c1, and Nd2 mated again; both paths ended in the same mate on c2. `[C8 L86]`
- Lecture 230: many checks (Nh4+, Rc3+, several queen checks); the most lucrative had to be found. `[C8 L230]`
- Lecture 235: the king had no escape square, the spicy part before any calculation; three checks: Qxh7+, Nxf7+ and Nxg6+. Nxg6 was dropped: it closed the way to h7 by itself and Black had answers like h6, so nothing was clear. `[C8 L235]`

## [U060](../../unified-course/lessons/part-05/U060-mate-patterns.md) Mating patterns: why named mates save time

- A pattern is a stored mate: see the shape, play the moves. A known pattern gives you the target position before you calculate anything; recognition is faster than calculation (calculation alone finds the same mate, but takes longer), which is why patterns are worth learning, one well before the next. `[C12 L48, C8 L41]`
- The commonest shapes: the back-rank mate (a king behind three pawns, a back-rank target, mated by a rook or queen on the last rank); the Anastasia shape (rook on h7, knight on f6, mate on g8; h7 and g8 are the squares of the commonest net); the knight mate, the quietest, given where a rook or queen cannot follow, most often on f7, f2, g3 and h6; the queen sacrifice on h7 as the door (give the queen, bring the rook, ... `[C12 L48, C8 L41]`

## [U061](../../unified-course/lessons/part-05/U061-mate-smothered.md) Smothered mate

- The name is the definition: his king is completely surrounded by his own pieces, which should defend him, and has no square, and your knight mates, which no blocked piece can touch [L8, L16]. `[C1 L110, C5 L188, C5 L191, C5 L192]`
- The pieces next to him must be unable to take: his rook, knight and pawns are fine; his bishop or queen only if pinned by one of your pieces. `[C1 L110, C5 L191]`
- In most positions he is almost smothered, one or two squares short, and the queen sacrifice closes the gap by putting one of his pieces on the missing square [L41, L87]: the queen is the decoy, her check dragging one piece onto the king's square; one piece must move, one move must be a sacrifice, and the piece you give is the one that closes the last square. `[C1 L110, C5 L188, C5 L191]`
- Sometimes the first job is to remove a defender of the knight's square (a bishop on g6, a queen on b6), and the queen does that with a capture that is also a sacrifice [L73, L19]. `[C1 L110]`
- The battery version: bishop and queen on one line threaten mate on a square next to his king; his answer is often the wrong one, taking a piece and leaving the mate ready; a piece takes the bishop and opens the way, giving you the square you need; the queen goes last, giving herself up so his own piece blocks the king. `[C5 L191, C5 L192]`
- Not the smothered mate, where the knight does all the work: here the bishop takes the squares and cuts the king's flight, and the knight gives the mating check. `[C5 L239]`

## [U062](../../unified-course/lessons/part-05/U062-mate-arabian.md) Arabian mate

- The pattern is very old, from the Arabic manuscripts and the older Persian form of the game, and it appears in real games (the lecture shows Karpov using it), so it is not only a study. `[C5 L197]`

## [U063](../../unified-course/lessons/part-05/U063-mate-anastasia.md) Anastasia's mate

- The name comes from a novel, Anastasia and the game of chess (1803); young players find it too (the lecture's game is from a junior event, and White resigned because the mate was clear). `[C5 L198, C5 L199, C8 L102]`
- Worked example (course 8, lecture 102): two checks, Ng3+ and Qxh2+. Ng3+ was dropped: it gave the king an escape square, an anti-lock move (a lost move). `[C8 L102]`

## [U064](../../unified-course/lessons/part-05/U064-mate-anson.md) Anson's mate

- A rook or queen mates on the eighth rank, supported by a bishop or pawn (any diagonal piece will do): it is a family, not one mate; the exact piece does not matter, the support does. `[C5 L200, C5 L202]`
- He plays for it on purpose: the opening is chosen to put a bishop on the long diagonal, and he sees the mate from far away and plays towards it; long-range dreams pay, and practice turns a distant hope into a plan. `[C5 L200, C5 L202]`

## [U065](../../unified-course/lessons/part-05/U065-mate-bannister.md) Bannister's mate

- The queen controls every escape except one, and the bishop takes the last one, mating on it with check; his own pieces do not help him, the mate often needs no help from them and sometimes they block. `[C5 L205]`

## [U066](../../unified-course/lessons/part-05/U066-mate-blackburne.md) Blackburne's mate

- The knight and bishop share the work, one taking the escape squares, the other mating, and the other bishop helps by covering the square the first one needs; the bishops control the dark squares, one guarding the escapes, and the knight comes to g5 to attack the squares they need. `[C5 L206, C5 L207]`
- He builds the position on purpose, choosing the opening for this mate, and it scores points in practice: the lecture says he wins many fast games with it. `[C5 L206, C5 L207]`

## [U067](../../unified-course/lessons/part-05/U067-mate-blindswine.md) Blind swine mate (pigs on the seventh)

- Two rooks on the seventh are called pigs on the seventh because they eat the pawns; the name comes from Janowski, who called a pair that could not mate blind swine. `[C5 L208]`

## [U068](../../unified-course/lessons/part-05/U068-mate-boden.md) Boden's mate

- Two bishops cross: one cuts the escape squares, the other mates; the queen can do the same job, being a rook and a bishop in one. `[C5 L209]`

## [U069](../../unified-course/lessons/part-05/U069-mate-corner.md) The corner mate and the knight that mates

- The knight is the killer: the final check comes from the knight, not the heavy piece, which takes the squares (the rook or queen removes the escapes). `[C5 L204]`
- The king is in the corner, the first condition: the rook takes one square (guarding the file or rank beside him), a pawn takes another (even a small pawn can close an escape), and a minor piece, the knight or bishop, gives the final check. `[C5 L210]`

## [U070](../../unified-course/lessons/part-05/U070-mate-cozio.md) Cozio's mate

- The queen mates alone: one queen is enough for the final check, since his pieces take the squares (the enemy pieces block their own king) and his pawns are walls (a pawn that cannot move back); use his pieces as yours, what blocks him helps you, so do not chase them away. `[C5 L212, C5 L213]`

## [U071](../../unified-course/lessons/part-05/U071-mate-damiano.md) Damiano's mate

- The formula is three things: your queen checks on an open or semi-open file next to his king, your pawn is on the sixth rank (covering two escape squares), and the square a knight's move from the mating square is occupied by his own piece [L12, L8]; that last piece can be a rook, bishop or even his queen, never a knight, because a knight there would take your queen [L19]. `[C1 L104, C5 L214]`
- Only two pieces: the queen is the hunter and the guard, the bishop the helper on the same-colour diagonal; nothing else is required [L104, L49]. `[C1 L105]`

## [U072](../../unified-course/lessons/part-05/U072-mate-david.md) David and Goliath mate, and pawn mates

- A pawn can mate: the smallest piece delivers the final check, the humble pawn, the little piece that wins (the lecture calls it the David of the board); never underestimate a pawn, as the lecture repeats. `[C5 L216, C5 L217, C5 L218, C8 L212]`
- The queen sacrifice is on g7: the queen goes to g7 with check, pulling his king or knight (or rook) onto the square and clearing the file; the move vacates a square (the queen leaves f6 and the knight uses it): the knight checks on f6, driving the king back to the corner, and the pawn takes on g7 for mate because the knight guards the square. `[C5 L217, C5 L218]`
- Worked example (course 8, lecture 212): two checks, Qxa7+ and Qg7+. The capture on a7 did nothing: no follow-up, no spice. `[C8 L212]`

## [U073](../../unified-course/lessons/part-05/U073-mate-epaulet.md) Epaulette mate

- The rooks sit on his shoulders: his own pieces flank the king, and these epaulets are a liability, taking the squares he needs; his pieces are your walls, so count what his rooks block. `[C5 L219]`

## [U074](../../unified-course/lessons/part-05/U074-mate-fool-scholar.md) Fool's mate and Scholar's mate

- It is a shape, not a move order: a queen and a boxed king, not the two-move mate. `[C5 L220]`
- The mate is on f7: the queen takes the pawn with check; f7 is the soft spot, guarded by the king alone, and the bishop on c4 supports her, two pieces attacking the square. `[C5 L238]`

## [U075](../../unified-course/lessons/part-05/U075-mate-greco.md) Greco's mate and the Greco pattern

- The pattern is a check next to the king: a bishop gives check on h7 and the king must take it; then the knight checks, going to g5 and forcing the king out of the corner; the queen gives the mate, on h7 or h5, the pawns holding the squares. `[C5 L174]`
- The bishop takes an escape: it cuts one square beside his king, and the queen takes the rest, mating on the square the bishop leaves free; two pieces are enough. `[C5 L221]`

## [U076](../../unified-course/lessons/part-05/U076-mate-hook.md) The hook mate

- The shape is a hook: the rook sits at the start of it and checks the king along the rank or file, covering three escape squares at once [L51, L13] and delivering the mate beside his king. `[C1 L112, C5 L222]`
- The method: force his king onto the square of the hook, then bring the rook to the start of the hook; the knight reaches f6/g6-style squares with tempo, often by a discovered double check [L82, L22]. `[C1 L112]`

## [U077](../../unified-course/lessons/part-05/U077-mate-killbox.md) Kill box mate

- There is a box of four squares round his king: the queen guards the rook, the key of the box, and the rook gives the mate, checking on the edge of the box. `[C5 L224]`

## [U078](../../unified-course/lessons/part-05/U078-mate-legal.md) Legal's trap and Legal's mate

- The trap is old: Legal played it in 1750 and it still works. `[C5 L109, C5 L228]`

## [U079](../../unified-course/lessons/part-05/U079-mate-lolli.md) Lolli's mate

- The queen mates on g7, giving the final check beside the king, and a pawn on f6 guards her, doing the supporting work. `[C5 L229]`

## [U080](../../unified-course/lessons/part-05/U080-mate-maxlange.md) Max Lange's mate

- The bishop takes the escape squares and the queen gives the mate; the bishop also supports her, guarding the queen's square. `[C5 L230]`

## [U081](../../unified-course/lessons/part-05/U081-mate-mayet.md) Mayet's mate

- The rook checks and the bishop guards: a support mate too, one piece checking, one guarding. `[C5 L231]`
- The second pattern: the bishop hits his queen, a threat that asks him a question; the bishop goes to f6, breaking the pawns round his king; the rook comes to the h-file and checks the king from the side; the pawn in front is a wall (his own pawn blocks his escape); the pin is not real (a relative pin does not hold the piece); the rooks double up, two beating one defender; the mate needs no extra piece, rook and ... `[C5 L232]`

## [U082](../../unified-course/lessons/part-05/U082-mate-morphy.md) Morphy's mate

- The picture: his king in the corner, one square beside it occupied by his own pawn (h7 for a king on h8), a guard piece of yours on the file, and your bishop delivering the mate on the diagonal [L12, L16]. `[C1 L106, C5 L233]`
- The opera mate is different: there the rook checks and the bishop guards; the two names are often confused and the lecture tells them apart; know the difference and you see both. `[C5 L233]`
- The method is two moves: the guard checks on the file or the g-file, forcing the king into the corner, and the hunter takes the square on the diagonal [L41, L22]. `[C1 L106]`

## [U083](../../unified-course/lessons/part-05/U083-mate-opera.md) The Opera mate

- The rook gives the check and the bishop guards the rook's square; the bishop takes an escape, its job in this pattern. `[C5 L234]`

## [U084](../../unified-course/lessons/part-05/U084-mate-pillsbury.md) Pillsbury's mate

- Two pieces, two jobs: the rook is the hunter and the bishop guards the two escape squares (on the h-side g7 and h8, on the queenside b7 and a8; L106 is the sibling pattern). `[C1 L107, C5 L235]`

## [U085](../../unified-course/lessons/part-05/U085-mate-railroad.md) The train (railroad) mate

- The picture: your queen on one file and your rook on the next are the two tracks; his king stands on the file between them, the train car, and can only move along it [L16, L12]. `[C1 L113, C5 L236]`

## [U086](../../unified-course/lessons/part-05/U086-mate-reti.md) Reti's mate

- The queen is given on d8: the sacrifice pulls the king out. The bishop checks with discovery and the rook behind it gives the second check: a double check forces the king to move, since he cannot block both lines, and the bishop mates on d8 with the rook's support. `[C5 L237]`

## [U087](../../unified-course/lessons/part-05/U087-mate-swallow.md) Swallow's tail mate

- Two diagonals form a triangle with the king between them: the king has two walls, his own pieces making one and your piece the other, and the queen mates inside, checking on the square the walls leave. `[C5 L240]`

## [U088](../../unified-course/lessons/part-05/U088-mate-triangle.md) The triangle mate

- The triangle has three vertices: your queen, your rook and his king; queen and rook always share a file or rank, so the shape is a right triangle [L100, L13]. `[C1 L115, C5 L241]`

## [U089](../../unified-course/lessons/part-05/U089-mate-vukovic.md) Vukovic's mate

- The line is three pieces in a row: his king (R), your rook (T), your knight (C), always read in that order and always on one line, a file or rank [L16, L13]. `[C1 L114, C5 L242, C5 L243, C5 L244]`

## [U090](../../unified-course/lessons/part-05/U090-mate-fitted.md) The fitted mate

- The shape in three parts: the enemy king sits on the seat; two squares next to it are blocked by his own pieces, the two rear wheels; your queen takes the front wheel, on a diagonal facing the king. `[C1 L100]`
- The second version, one substitution: your bishop controls both squares beside the king instead of his own pieces blocking them; seat, front wheel and shape unchanged [L100, L49]. `[C1 L101]`

## [U091](../../unified-course/lessons/part-05/U091-mate-staircase.md) The staircase mate

- A diagonal is a staircase: the king can climb one step or go down one, and several staircases cross the board, so at every moment he is choosing which ladder to be on (L16 is the rook version on ranks). `[C1 L102]`

## [U092](../../unified-course/lessons/part-05/U092-mate-crossbow.md) The crossbow mate

- The shape is a crossbow: his king sits at one tip of the bow and your queen at the other, a knight's move from the king [L100, L102]. `[C1 L103]`

## [U093](../../unified-course/lessons/part-05/U093-mate-coffin.md) The coffin mate

- The box is three by three with his king, your queen and your rook all inside it: a box mate, not an edge mate [L13, L16]. `[C1 L108]`
- Same box, different address: the mating square is inside the board, so the square just outside the box is always the deciding detail [L108, L13]. `[C1 L109]`

## [U094](../../unified-course/lessons/part-05/U094-mate-box.md) The box mate

- The king makes the box: your king takes the squares and the rook gives the check. `[C5 L186]`

## [U095](../../unified-course/lessons/part-05/U095-mate-support.md) The support mate and the common-square mate

- Two pieces make the mate: one gives the check and the other guards the piece that gives it, two pieces on the same square being enough. `[C5 L187, C5 L215]`

## [U096](../../unified-course/lessons/part-05/U096-mate-xray.md) The X-ray that becomes a mate

- See the x-ray first: the bishop looks through a piece to the square behind it. `[C5 L203]`

## [U116](../../unified-course/lessons/part-07/U116-calc-eval-one.md) Calculation and evaluation are one skill

- Calculation is the awareness you build move by move: you start with a guess about his weakness and the lines test it. `[C5 L12, C5 L13, C8 L1]`
- When to stop: when he has no counterplay (no checks and no threats is a full stop, not a guess); Krasenkow advises you to calculate in sharp positions and stop when the position can be judged or more lines cannot change your move. `[C5 L13]`
- Human limits: Kotov's candidate moves give discipline, not accuracy, since humans tire and miss, and a list does not fix that; do not try to calculate like an engine: look for forcing moves that keep the line short and the error small. `[C8 L9]`
- A human cannot check every move, so the list must be short: five to seven items is the most you can carry in a game, never more. `[C5 L12, C5 L34]`
- The list as a filter and its reach: a deflection leaves his guard square empty (the rook leaving the back rank is the weakness you then use); the back rank is the square that weakens most often, so count the rank before giving material, and when a deflection works count the rank it opened before you finish. `[C5 L34]`
- Every move has a strength and a weakness at the same time: the weakness is the square or line the move stopped covering. `[C5 L12, C8 L1]`
- A sacrifice is an exchange, not a gift: count what the line buys (an open file, a pawn break, a home for a piece, a safer king), not the material given; a pawn given for a square is paid back when the piece on that square becomes active, so judge the square, not the pawn count; count pawns at the end of the line, never at the start; if the sacrificed material buys nothing after the recapture, do not sacrifice. `[C8 L1]`
- Using failed lines: use the variations as information: when a line fails, name the missing ingredient (often one square, not one piece) and look for the move that supplies it, even a quiet one, then calculate again from the start and compare with the positional alternative; a failed line is information, not waste. `[C8 L9]`
- A variation is a line that could have happened, answering a why about the game (why this move, why he resigned). `[C5 L15]`

## [U117](../../unified-course/lessons/part-07/U117-calc-calm.md) Do not panic: calculate

- A threat is a reason to calculate, not a reason to retreat: list the forcing moves before you choose the passive one; write the threat in one sentence (which piece, which square, which move follows), since the answer often sits in the sentence. `[C8 L2, C8 L34, C8 L113]`
- Order of search under pressure: with few resources left the checks come first (list the checks before you judge the position, and when a threat lands on your king list every check you can give before you defend); count the captures first when checks are few (a capture that only loses a piece is not a resource), and if the captures lose, list the checks. `[C8 L2, C8 L34, C8 L113, C8 L136, C8 L203]`
- Judge the final position, not the gain: a line winning material is not good if it leaves him counterplay enough to hold; compare the loss of your queen with your own threat and play the bigger one. `[C8 L2, C8 L156]`
- Lecture 113: the position looked lost, the rook had to be taken and the attack looked finished; the opponent's knight check on h6 also hit the rook on f8 (two things under attack). `[C8 L113]`
- Lecture 136: the position looked bad and the checks were calculated before any panic; only one check existed, Rf1+, taking h2 from the king so it had few options: if the king took the rook the queen check won the queen (two passed pawns decided after); if Kg2 the rook stayed and the queen check still won the queen. `[C8 L136]`
- Lecture 156: the checks were listed and dropped because the opened file led to no reachable weakness; the capture Rxd3 stayed because the queen reply weakens the rank and the checks reach the king; a queen check on e1 was blocked and the check on f1 was mate. `[C8 L156]`
- Lecture 203: Black was up material and under attack at once; the answer was still to start with the checks (do not panic, check the checks first). `[C8 L203]`

## [U118](../../unified-course/lessons/part-07/U118-calc-stakes.md) Lower the stakes of your errors; know when the position is critical

- A key moment is a moment that deserves time. The triggers: you do not know what to play, there are several captures, a piece is aligned with another, a threat against you exists, the opponent played something unexpected, the position just changed, or you are about to give material. `[C7 L9, C8 L5]`
- A move that cannot be taken back needs a good reason: a queen sent away from the king cannot return to defend him; demand a forced line, not a hope (ask if the move can be undone; when you cannot decide choose the move you can undo; when your queen leaves the king, count the checks he gains). `[C5 L39]`
- Intuition goes first: say the move your eye likes, look at it for a moment, and if it holds play it fast; the protocol is the fallback. `[C7 L9]`
- A transition is a change of room or of material: the castle, the queen trade, the first sacrifice, the king that starts to walk. `[C7 L11]`
- Humans calculate badly: players below 2000 often lose by leaving a piece undefended, not by missing a deep combination. `[C8 L4]`

## [U119](../../unified-course/lessons/part-07/U119-calc-visualise.md) See the whole line in your head

- A check buys a move: the enemy must answer and cannot start his own plan; a chain of checks wins material, each check pushing the king to a worse square. `[C12 L37]`
- After your last calculated move, play one more move of the opponent in your head: the line is not finished until you have seen the position after his reply (reach the end of your line, ask his most forcing reply, a check first, then a capture, then a quiet defending move, play it and look at the new position). `[C7 L14]`
- Visualization is a separate skill: it holds the board in your head while calculation chooses the moves; train it apart and use it here (the course shows the calculation mechanics step by step on purpose). `[C8 L6]`
- Do not guess the first move: see the whole solution before you move; that builds visualization (you learn to hold the position in your head). `[C5 L261]`
- Lecture 56: a forced line has few replies, which makes it cheap to calculate even when long. `[C8 L56]`
- WHAT YOU LEARN: THE FULL LINES: THE POSITIONS: THE TASK AND THE RESOURCE: THE INSTRUCTION: Task 7: five positions; move the pieces while you calculate, and when you know the answer go back to each starting position and see the whole line in your head without touching a piece (the second pass, seen blind). `[C9 P7]`
- Task 8: five positions; do not move the pieces: see the lines in your head and write them down; the time limit is 20 minutes per position, and if the move does not come stop and read the solution, then find the step you missed. `[C9 P8]`

## [U120](../../unified-course/lessons/part-07/U120-calc-patterns.md) Use patterns you already know

- A pattern is a position you have seen before and recognise at once: one researcher puts an expert's store near one thousand patterns, and a grandmaster stores many more, from ten thousand up; the count grows with strength, which is why strong players see the move in seconds. `[C5 L16, C8 L7]`
- A puzzle gives you the advantage already: the work is to finish it, a different skill from building it. `[C8 L23]`
- A move you understand is not a move you will find: study each tactic twice, why it works and which observation on the board starts the search; understanding an answer afterwards is not the same as finding it. `[C14 L7]`

## [U121](../../unified-course/lessons/part-07/U121-calc-when-eval.md) Evaluate at the right moment: quiet positions and the horizon

- Evaluate at the end of the line and only when the forcing moves are finished: play the line until no check, capture or mate threat is left, check the position again (is it really quiet?), and judge material, king safety, piece activity and pawn structure (keep the judgement simple so you can judge more positions). `[C8 L8]`
- The horizon is the end of your calculation: you cannot see past it, and an engine sees further; it lies to you when a line looks won at its edge and is lost a few moves later. `[C8 L21]`
- The judgement of your move must include the positions he can force: a strongly related position is one you reach by force, and if it is bad the move is bad, however good it looks on general principles; a natural move with a bad forced reply is a bad move, and is not judged until you have seen his checks. `[C8 L14]`
- Calculation has a cost: a line that wins a pawn but opens your king is not good, and a pawn is not worth an open king. `[C8 L30]`
- Lecture 119: one check existed, Rxf7+, calculated to the end. `[C8 L119]`
- Lecture 241: three checks were on the board: Bh6+, Qf8+ and Qxf6+. Qxf6 was dropped (the piece was well protected, no follow-up); Bh6+ was tested and dropped (no exploitable weakness, every line a dead end); Qf8+ was kept: it drove the king to g8 and took e8 away from it. `[C8 L241]`

## [U122](../../unified-course/lessons/part-07/U122-candidate-order.md) The candidate order: checks, then captures, then threats

- Ask what the last move left unguarded: every move takes energy from one square and gives it to another, so one square is weaker; when his last move pulls a piece away from a square, look at that square first. `[C5 L17]`
- A check is the strongest forcing move, because the rules oblige him to answer it: it gives him no choice and cuts his replies most, so checks come before captures and threats. `[C5 L19, C8 L11, C8 L44]`
- A double check is the strongest kind: the king must move and no piece can block or take the checker; a queen far from the king often reaches it by a bounce over two squares. `[C5 L19, C5 L29, C5 L65, C5 L66, C8 L11]`
- Chains of checks: a chain ends in mate when each check takes a square (count the squares the king loses as the chain runs); irreversible damage comes from checks, each removing a square he can never regain; the escape squares come first, taken while the checks last; the queen is often given last, when the net is tight, one more sacrifice ending it; the pawn in front of the king is a defender, take it with a check; ... `[C5 L19, C5 L29, C5 L65, C5 L66]`
- The sacrifice that leaves one reply collects: a fork after the sacrifice collects the pieces, the check bringing the knight to the square that hits both; a king hunt needs a second attacker (one piece cannot chase a king alone; the lecture's finish works because the sacrifice and the fork use different pieces); the attack ends when the material is enough, a whole piece up winning without a mate; the final mate often ... `[C5 L29]`
- Limits: checks are not free: a check that gains nothing gives him a free move and can push your queen to a worse square; a check that pushes the king toward safety helps him and the chain ends with a lost piece (a check can be the worst move; the Immortal's checks all take squares, which is why its chain ends in mate); a check that leaves his king better placed ruins the chain: if a quiet move takes a square and a ... `[C5 L19, C5 L65, C5 L66, C8 L11, C8 L44]`
- Captures are the second priority: they do not force a reply, so he keeps several answers; a capture is a forcing move of the second rank, he usually must recapture and his reply is nearly forced. `[C5 L71, C8 L12, C8 L33, C8 L50]`
- The effect of the capture: a capture can open a line, make a new check possible or take away the defender of a square, worth more than the piece taken (a capture opening a diagonal can be worth more than the piece); look at the effect, the square you open mattering more than the material you take. `[C5 L71, C8 L12]`
- Know what is legal: a move that looks possible may be forbidden and a wrong belief about legality ruins the line (a line that needs an illegal move is not a line, so check that your own move is legal before you play it); a pin saves work (the bishop on e7 cannot move at all, so no line with a bishop move exists): ask which of his pieces can move at all, drop every line needing a pinned enemy piece to move, and ... `[C8 L33]`
- Checks and captures are the base, and the threat of mate is the top of the list: a mate in one or two limits his replies more than a capture does. `[C5 L50, C8 L13]`
- A lazy shortcut finds the mate: imagine he cannot answer, then ask how you would mate him in two moves; then return to the real game, take the same path and check he has no defence against it. `[C5 L50, C8 L13]`
- A sting in the tail is a move near the end of his line that he did not see, refuting it from behind: his combination is not sound just because it exists, so examine it; the sting is often quiet (a freeing or caging move, not a check); a combination ends where he stopped looking. `[C8 L27]`
- Black gives the bishop pair for the c3 knight again, planning to let the bishop come to a3 and take it. 12.Nd2 is an inaccuracy (12.Bd3 was better, since ...Bxa4 then leaves the bishop loose); 12...Bxa4 wins a pawn and takes the bishop White wanted to use. `[C6 L42]`
- Lecture 58: four checks (Qb1+, Qa1+, Rb2xb2, Ra3+): the queen checks were easy to drop (nothing new appeared); the rook capture on b2 freed b1 but with no follow-up; the rook check on a3 was a sacrifice, and it won: the pawn move freed the rook to b1 and Qb1 was mate; the king that takes on a3 has left b2 and a1, the weakness of the last move, which gives the next check its point. `[C8 L58]`
- Lecture 89: three checks (Qf2+, Qf1+, Bxf3): Qf2+ was dropped (the piece that took it was safe and nothing followed), Qf1+ for the same reason (guarded); Bxf3 was the one: it took a defender and forced the rook to take, leaving f1 weak, then Qf1+ mated: a weak check becomes the winning check after the right capture, the weak square coming from the capture. `[C8 L89]`
- Lecture 103: the checks did nothing and neither did the captures, so the list moved to the major threats; the threat of a mate in one is the biggest, because it forces a reply: a pawn on a6 already made b7 a shared square, and the threat of mate on b7 came from it; he had no check, so he had to answer; if he took the pawn a8 became weak and the check on a8 was mate. `[C8 L103]`
- Lecture 105: only one check existed, and it looked like it lost the queen; calculated anyway: Black had to take or block, and the block lost the queen at once; the capture created two spices (a weakness of the last move and an open diagonal); the position already had a lock on the king, so the mate was near, and the bishop check on g6 mated. `[C8 L105]`
- Lecture 133: no checks existed and the captures did nothing (each left a weakness that could not be used), so the list went to the major threats, an attack on the queen counting: Qg5 attacked the knight and looked through to d8, two jobs (the queen and the mate): if the knight took, Qxd8 mated, so the move limited the replies after all; then the rook check on c7 attacked the queen and the shared square g7 was ... `[C8 L133]`
- Lecture 171: the Qg8+ check was dropped (the king took, nothing followed); the bishop check on g7 was dangerous (even a perpetual check was a check to keep in hand, the black king very exposed); the queen check on g7 did not work (the king went to g8); the pawn capture on g7 was the winner: it took the piece and opened the file, so a new check was ready on f8, and the pawn capture on f8 was mate, the pawn acting ... `[C8 L171]`
- Lecture 177: the one check and the captures (Rxf8, Nxf5, one more) had no usable spice; the major threats were next, and a mate in one was ready: the rook move to a1 threatened Rxa4; so the quiet rook move was best and gave no check; Black had no good answer (if the rook moved, White played the check then took more material) and even a careless move kept a winning position, since the pin was still there and a rook ... `[C8 L177]`
- Lecture 183: Qe8+ was dropped (no usable weakness; White lacked the pieces to use the back rank); the captures too (one let him take the knight and answer with a check, giving counterplay); counterplay is the reason to keep to forcing moves: you do not want him to get a check of his own. `[C8 L183]`
- Lecture 188: the checks were short (Qh7+ and Qxg8+: the capture lost the queen, the check hit h5 with no gain) and so were the captures (Qxf6, Qxe5, Qxg5 all lost the queen for small gain), but a piece still scanned the squares around his king, a candidate killer square, part of evaluation. `[C8 L188]`
- Lecture 205: several checks (Rd8+, Qg7+, Qf8+, Qf6+, Qxh7+): none won, but one told a truth: Qf8+ would be mate if the black queen on e7 did not guard f8 (the value of checking all the checks: a check that looks silly can show the real weakness; write the condition down, ask what is missing for it to be mate; "if only this piece were not there" is a clue, not a waste). `[C8 L205]`
- Lecture 221: only one check, Qxe1+, was tested first, before the captures; the order was right: the check made a position where he had no good answer; after it the captures were listed and Nxf5 was the one: overwhelming: if the enemy queen moved away Rxe1 was mate; if the queen took the knight the same idea came again with another piece; he had to give a knight to guard e1, and White took the queen and was a piece ... `[C8 L221]`
- Lecture 262: the checks (Qxg6+, Qg7+, Qh8+) were dropped (they threw away the queen and the spice and freed his king), the captures on d8 and a6 too (no exploitable weakness); the knight on d4 was the real move: Nf5 threatened mate in one with Qg7 (Ne6 the other candidate); Nf5 was chosen because it promised liberation: if the pawn took, the g-file opened and Qg5+ became a new check; after the pawn took, the queen ... `[C8 L262]`
- Lectures 285, 287, 297, 337, 348 (major threats tapping a downside): a downside (weak back row, a pin, a cage) can be the basis of a major threat, and the opponent's downsides, not your own ideas, drive the calculation; a major threat can be stronger than a check. 285: Rc5 is not a check but a major threat to the rook on c7: if dxc5, Qd1# mates (weak back row); if Rxd7, Rc1#; list his downsides, find a move that ... `[C8 L285, C8 L287, C8 L297, C8 L337, C8 L348]`

## [U123](../../unified-course/lessons/part-07/U123-best-check.md) Choosing the best check, and drill bank A: positions opened by a check

- There are checks and checks: all force, but only some win. One mates, another only chases the king. `[C5 L49, C5 L180]`
- Lecture 35: a check is the highest-priority forcing move; with two checks compare the replies, the one with fewer replies being the better candidate. `[C8 L35]`
- Lecture 36: check every check and check again after the reply: a new check can appear. `[C8 L36]`
- Lecture 39: not every check is a candidate: some give the opponent a better position. `[C8 L39]`
- Lecture 43: when there is one check, take it seriously: it can be the whole game; a single check is easy to dismiss because it looks forced and simple; play it and look at the reply, which decides whether the check is strong. `[C8 L43]`
- Lecture 55: the first check you see is a candidate, not the answer: Qf7+ was the obvious check and gained nothing; the second, Qf8+, forced a capture and left the king caged; then the rook check on h1 was mate. `[C8 L55]`
- Lecture 57: two checks, one natural and leading nowhere: the rook check on f5 let the king go to the light square away from the bishop with no follow-up; the other check drove the king toward the bishop's diagonal and won material: the difference was liberation, the second check freeing the bishop against the rook. `[C8 L57]`
- Lecture 59: sometimes only one check exists: the rook check on h1 forced the king to take; one piece looked at g2, so g2 was a shared square and the queen mate on g2 came next. `[C8 L59]`
- Lecture 77: two checks; the capture on g6 was dropped (nothing followed); the check on a8 was kept: it pinned the king on h7 and joined the bishop to a shared square; the king had one reply, from the pin, making the line cheap; then an outrageous check worked and freed a rook, the freed rook making the last check possible. `[C8 L77]`
- Lecture 82: the checks come first, before material: a quiet move that takes a piece gives the opponent a free move; in the transcript the quiet option allowed a check on e3 and a rook on c1 (White could have been mated). `[C8 L82]`
- Lecture 88: several checks, most with no spice, dropped; Ng4+ was different: it freed the bishop; the follow-ups all came with check, since quiet moves would have given the opponent a check on our king and stopped the attack; the lock on the king was kept at every move (a check that opens a square for the king is a step back); the mate came from one square the king could not use. `[C8 L88]`
- Lecture 90: the queen checks on g3, g2, g1 were dropped (queen taken or king safe); Rxh3 took a pawn that had been guarding the king's squares; the first check on h6 failed (the defender had one reply, on h4); the second check drove the king away from h4 so the defender could no longer use it; then Qh5 mated because the defence on h4 was gone: a check can take a piece, open a file and take the defence of a square at ... `[C8 L90]`
- Lecture 101: two checks, Nxf7+ and Rg8+: the knight capture left a weakness but g8 could not be used, so it was dropped; Rg8+ forced the rook to take, the rook that had been guarding f7, and Nxf7 was then mate: the same square can be useless after one check and decisive after another; the weakness must be reachable. `[C8 L101]`
- Lecture 106: four checks, three dropped (queen lost or only a rook left); Rxb6+ was the move: if the king moved, Qxb7 was mate; if the rook took the rook the capture opened the a-file and freed the queen's square on a8, making a new check, mate: one capture can give two mating squares depending on the reply. `[C8 L106]`
- Lecture 108: one check, Qd8+; the bishop had to take, forced, so the line was cheap; the capture freed the rook, and the rook's file became a shared square on e8: two spices pointing at the same square, the strongest signal; Re8 mated. `[C8 L108]`
- Lecture 116: the queen checks on g7 were dropped (Black had two ways to take, nothing followed); Bxf7+ was a check with spice, weakening h7, but the follow-up was not clear; then a new check appeared from the rook: Rc7+ (the rook on the king's rank with only a pawn blocking); the queen had to take, becoming an unprotected piece; Qh7+ then won the queen: the king moved and the rook took on c7. `[C8 L116]`
- Lecture 117: one check, Qf1+; the king had to take; then three checks were available, two dropped (the pieces were gone); Bb5+ was the move, forcing the king to g1, a weakness of the last move; Re1 was then mate, the bishop also cutting the king's squares; a block on d3 only delayed the mate. `[C8 L117]`
- Lecture 129: many checks, one much stronger: it took a pawn and attacked the queen at once (the queen the only piece near the king); the king had no dark square, so had to leave the queen, which was taken: a check and a major threat in one, two reasons for one move; the king was almost caged already, so the queen could not be defended. `[C8 L129]`
- Lecture 139: the queen checks were dropped (one lost the queen, the other ran out of pieces; the position was close to a mate against us); Bxc7+ was the move: if the king did not take, Rxc7 weakened the squares and Qd8 mated; if the king took on c7, two knight checks appeared and they did not look the same: Nb5+ was the move because the knight then looked at a7; the king was forced to b8 and Qa7 mated. `[C8 L139]`
- Lecture 167: Ng6+ was anti-spice (the pawn took the knight and the g-file was blocked by White's own pawn); Nf7+ made a weakness of the last move but White had no spare queen to use it, so not exploitable; Rg8+ made the weakness on f7 and this one was exploitable: the knight mate on f7 was ready; he had to take the rook and the knight mate came. `[C8 L167]`
- Lecture 170: Qf1+ made a weakness too small to use; Qxh2+ made liberation spice on the h-file but White had no rook to bring to h8, so not exploitable here; Ng3+ made liberation on the h-file too and the pawn had only one move to make; after the pawn moved a new check was ready, Qh5+: the king could not go to g1 and the queen took on h5 with mate. `[C8 L170]`
- Lecture 175: several checks (Bb7+, Qc6+, Qb7+); Qxa7+ was also a check and took a pawn: a capture of a pawn near the king is liberation spice; it was put first, because a winning first move makes the other checks unnecessary (lazy evaluation: find the win and stop); none of the others kept the king out of b7 but one did (the move that locked the king out of b7); the enemy had to take the rook, and queen and rook ... `[C8 L175]`
- Lecture 190: four checks (Be6+, Bh7+, Qxg7+, Rh8+); Be6+ and Qxg7+ had no follow-up (the capture lost the queen for a pawn); Qg6 made a mate threat but opened counterplay (checks of his own; counterplay must not be given away); so Rh8+ was played: if the king takes, Qh5+ follows; the queen on h5, not h4, controls f7, the escape square, a lock worth more than anything the h4 check gives; Be6+ came next and the queen ... `[C8 L190]`
- Lecture 195: White was under pressure (enemy checks, the white queen attacked), so the answer had to be a check. `[C8 L195]`
- Lecture 199: only one check, the queen capture on h7, made no spice (the h-file was no use, the white army small, the check went nowhere); so the captures were listed. `[C8 L199]`
- Lecture 228: two checks, the knight check on f7 and the rook check on g8. `[C8 L228]`
- Lecture 233: several checks, the queen checks on g4, g5, g6 and the rook check on f8. `[C8 L233]`
- Lecture 237: all the checks: the queen check on h7, and the knight checks on f6 from two squares. `[C8 L237]`
- Lecture 244: two checks, the rook check on c1 and the knight check on f3. `[C8 L244]`
- Lecture 247: many checks, mostly queen checks. The queen capture on f6 was dropped (it opened the e-file for Black and let a black piece in as a shield); Qe6+ was dropped (it locked White's own bishop and cut the line of White's own rook); Qd6+ was dropped (the rook took the queen and the king walked away to d6); Re8+ was kept: it forced the king to take and that made the weakness; the knight check on f6 came next, ... `[C8 L247]`
- Lecture 264: Rg8+ forced the queen to take, and the queen check on g8 followed at once; Rd8 was then mate, because the pawn on f6 supported the rook. `[C8 L264]`
- Lecture 267: the king was a crucial defender of the queen, and the king is usually a bad defender. `[C8 L267]`
- Lecture 279: a pawn on the sixth rank (h6) can be a mating resource. `[C8 L279]`
- Lecture 284: Bf7+ can win the queen: if Kxf7, e6+ wins the queen; if the king moves to f8 or d8, Bxg6 wins a piece; the bishop on f7 is protected so the check costs nothing. `[C8 L284]`
- Lecture 286: check all checks: Re8+ has spice because it wins the queen if taken (Re8? `[C8 L286]`
- Lecture 291: Qh1+ forces Ng1; Qxg1+ takes the knight and drags the king to g1 (Kxg1); the killer common square h1 is the mating square and Rh1# mates because the king is on g1. `[C8 L291]`
- Lecture 292: Nf1+ is a double check that forces the king to move; double checks make calculation easier (king must move). `[C8 L292]`
- Lecture 296: Qxh6+ sacrifices the queen but opens the h-file; Bxh6+ is forced; Rxh6+ drives the king to g7; Rh7+ Kxf6 Rxf8# mates. `[C8 L296]`
- Lecture 302: Rh8+ is more effective than Rd8+ (faster mate): after Bxh8 Rd8+ Qxd8 Qh7+ Kf8 Qf7# mates; if Kg7, Qxh8# is even faster. `[C8 L302]`
- Lecture 303: Qh7+ forces Kf8 (Kxh7 loses to Rxg7+ Rxg7 Rxg7); Qxh8+ Bxh8 Rg8# mates. `[C8 L303]`
- Lecture 304: Qxb8+ Nxb8 Nb6# mates in two; the other checks (Nb6+, Nd6+) win material but take longer. `[C8 L304]`
- Lecture 308: Rh6+ Kxh6 Qh8+ Kg6 Qh5# mates; if gxh6, Qg8 wins. `[C8 L308]`
- Lecture 312: Rh1+ forces Kxh1; Qxh3+ forces Nh2; Ng3+ wins the queen. `[C8 L312]`
- Lecture 318: Nd6+ is a double check (king must move): Nd6+ Kd8 Qe8+ Nxe8 Nf7+ mates; a double check takes priority, and Nf7+ is the final blow. `[C8 L318]`
- Lecture 322: Qd7+ Bxd7 Nxf7# mates; Qd7+ makes a weakness of the last move (b7 pawn) and Nxf7# is the final blow. `[C8 L322]`
- Lecture 326: Qh5+ gxh5 Rh4# mates (black to play); Qh5+ is a weakness of the last move (g4 pawn), Rh4# the final blow, and White has no good move. `[C8 L326]`
- Lecture 333: Qe7+ Bxe7 Nf7+ mates; Qe7+ closes the king (no escape squares) and Nf7+ is the smothered mate. `[C8 L333]`
- Lecture 339: g5+ hxg5 Ng4+ mates; g5+ is a square clearance (liberates g4 for the knight) and Ng4+ is the final blow. `[C8 L339]`
- Lecture 346: Qa8+ Rd8 d7+ Ke7 Qa3+ b4 Qxb4+ Qd6 Qxd6+ wins the queen. `[C8 L346]`
- Lecture 349: Qa5+ Qc3 Qxe5 Nf3+ wins the queen (white to move, no good move); Qa5+ is a weakness of the last move and Nf3+ the final blow. `[C8 L349]`
- Lecture 362: Bc4+ Kf8 Rxe8+ Kxe8 Bb5+ wins material; Bc4+ creates a weakness and Bb5+ is the follow-up. `[C8 L362]`
- Lecture 368: g4+ fxg4+ Nxg4+ g5 Qe8+ Qg6 Nf6# mates; g4+ is a pawn check that creates a weakness and Nf6# is the final blow. `[C8 L368]`
- Lecture 370: Rh8+ Kxh8 Rh1+ Kg8 Rh8+ Kxh8 Qh1+ Kg8 Qh7++ mates; Rh8+ liberates the h-file and Qh7++ is the final blow. `[C8 L370]`
- Lecture 373: Re7 Qxe7 Qd5+ Qf7 Qxf7# mates; Re7 is a check that creates a weakness and Qxf7# the final blow. `[C8 L373]`
- Lecture 376: Bg5+ Kxg5 Nxf7+ wins the queen; Bg5+ creates a weakness and Nxf7+ is the follow-up. `[C8 L376]`
- Lecture 378: Rh4+ Nxh4 Qh5+ wins (2...Qh6 Qxf7+ mates); Rh4+ liberates a diagonal and Qh5+ is the follow-up. `[C8 L378]`
- Lecture 380: Qe6+ Kf8 Nh6 gxh6 Bxh6++ mates; Qe6+ creates a weakness (f6) and Bxh6++ is the final blow (liberation). `[C8 L380]`
- Lecture 385: Rg8+ Rxg8 Bxf6+ Rg7 Bxg7++ mates; Rg8+ creates a weakness (f6) and Bxg7++ is the final blow. `[C8 L385]`
- Lecture 414: Nf6+ gxf6 Rxe5 f5 Qg5+ Kh8 Qf6+ Kg8 Rxf5 wins; Nf6+ creates a weakness and Rxf5 is the final blow. `[C8 L414]`
- Lecture 422: Bb5+ Qxb5 Rc7 wins (or mates); Bb5+ creates a weakness and Rc7 is the final blow. `[C8 L422]`
- Lecture 428: Qg2+ Rxg2 fxg2++ mates (black to play); Qg2+ creates a weakness and fxg2++ is the final blow. `[C8 L428]`
- Lecture 437: Bc3+ Qxc3 a5+ wins the queen (black to play); Bc3+ creates a weakness and a5+ is the follow-up. `[C8 L437]`
- Lecture 444: Rg3+ Kxg3 Qe3+ Kh2 Qxf2+ Bg2 Qxg2++ mates (black to play); Rg3+ creates a weakness and Qxg2++ is the final blow. `[C8 L444]`
- Lecture 456: Bxg3+ Kxg3 Qg5+ Kh2 Qf4+ Kg1 Qxc1+ mates shortly (black to play); Bxg3+ creates a weakness and Qxc1+ is the final blow. `[C8 L456]`
- Lecture 457: Bd5+ cxd5 Qxd5+ Ke8 Qe6+ Qe7 Qxe7 mates (white to play); Bd5+ creates a weakness and Qxe7 is the final blow. `[C8 L457]`
- Lecture 465: Rg8+ Kh7 2.Qg6+ fxg6 3.fxg6+ Kxg8 4.f7++ mates (white to play); f7++ is the final blow. `[C8 L465]`

## [U124](../../unified-course/lessons/part-07/U124-spices.md) The spices of a forcing move: what a forcing move must also gain

- White gives up the bishop pair and takes structural damage: 6...Bxc3+ 7.bxc3 Qa5 8.Bd2 Ne4 9.Qc2 Nxd2 10.Nxd2. 9...e5 was an inaccuracy (the lecture says ...Nc6 was more accurate); 10.dxe5 dxe5 isolates the doubled pawns again, and d5 is the target that pays; 14...Nd7 was an inaccuracy (the lecture says 14...exf4 held the game). 15.f5 does two jobs: it stops ...f6 and it stops ...Be6, and both moves defend d5; that ... `[C6 L38]`
- A spice is the tactical plus that a forcing move carries: not only that it is a check, but what the check does to the position. `[C8 L15]`
- You get one move per turn, and so does the opponent, so a move with two effects is stronger than a move with one: it can free your piece and block the opponent's piece in the same turn, or make two major threats which one move cannot answer. `[C8 L22]`
- A forcing move is not free: every capture and every pawn move changes the position for good. `[C8 L31]`
- Lecture 84: four checks existed and three were dropped fast (the king had a square and nothing followed). `[C8 L84]`
- Lecture 85: the queen capture on g7 was outrageous and still best: it took a pawn away from h8 so the eighth rank was open and made a shared square on g8 where two heavy pieces could meet; the rook check on g8 was mate at once. `[C8 L85]`
- Lecture 109: three checks existed; two were dropped and the third led to a knight check winning only an exchange. `[C8 L109]`
- Lecture 122: the rook capture on h7 was the check to test and it carried two spices: if the queen took on h7 the capture took a defender away and a new check on a8 appeared (a weakness of the last move); if the king took on h7 the capture opened the h-file (a liberation). `[C8 L122]`
- Lecture 127: the checks all lost the queen and the captures gave the opponent time and options, so all were dropped. `[C8 L127]`
- Lecture 132: many checks existed and ordering them all would take too long, so the list was ordered by the spice that could be used. `[C8 L132]`
- Lecture 215: two checks on the board, the queen capture on b2 and the queen check on d2; the first looked more tempting. `[C8 L215]`
- Lecture 216: many checks: the queen checks on e7, d8 and e5, the queen capture on e6, and the rook capture on g6. `[C8 L216]`
- Lecture 217: four checks: the queen checks on g7 and h7, the queen capture on f8, and the knight check on e7. `[C8 L217]`
- Lecture 222: three checks: the knight check on h4, the queen check on h3 and the knight check on e1. `[C8 L222]`
- Lecture 225: there were no checks at first, so the captures came first: the queen capture on g6, the bishop capture on c4 and the rook capture on c4. `[C8 L225]`
- Lecture 240: the knight check on f2 was dropped (Black had the rook capture on f2 and the follow-up did not exist); the queen capture on b3 was dropped too (it lost the queen and gave Black free answers); the queen capture on e4 was kept: it took a pawn that guarded f2 (a weakness of the last move), and the queen also left f3, so f1 became weak: one capture made two weak squares. `[C8 L240]`
- A mate square belongs on the target list: a square where a check would mate is a target even when no piece stands on it yet, a target with no value printed on it. `[C14 L11]`

## [U125](../../unified-course/lessons/part-07/U125-last-move.md) The weakness of the last move

- Every move leaves a weakness: the piece that moved is no longer on the square it guarded, and every move takes new squares and gives up the squares it covered before. `[C5 L45, C2 L13, C8 L16]`
- A pawn on b5 that leaves c5 weak gives the plan at once: take on d5, trade the dark bishop, put the knight on c5; trade the bishop that defends the square you want. `[C6 L16]`
- Lecture 61: one check exists, so it goes first on the list; do not skip it because it looks weak on the surface. `[C8 L61]`
- Lecture 94: two checks existed, the bishop capture on f6 and the rook capture on f8. `[C8 L94]`
- Lecture 178: the enemy check on g7 looked dangerous and the knight on e6 covered it; White had the move, an advantage. `[C8 L178]`
- Lecture 211: the checks were listed first, the queen checks on g8, h8, g7 and f5, and none did anything: one only gave away the line, one lost the queen, one restricted the king with no piece to use it; the captures were just as bad. `[C8 L211]`
- Lecture 277: a move that safeguards a piece can still create a weakness of the last move: Bf5 locks the rook out of the f-file, but the bishop on f5 cannot defend f6, so Qf6+ is a check; the king must step back to g8 and Rh8# is mate because the queen covers h8. `[C8 L277]`
- Lecture 288: Qxe1+ creates a weakness of the last move and forces the king to take or move; after Nxe1 Rxe1+ the king on f2 loses to Rf1+ and Ng3+ (Rf1+ Kxf1 Ng3+ wins a piece); the weakness of the last move (g3) becomes the mating square; if the king hides on h2, Bxf4+ wins. `[C8 L288]`
- Lecture 298: the queen is the only defender of g7, so g7 is vulnerable. `[C8 L298]`
- Lecture 300: Na2+ creates a weakness of the last move (e4): after Kd1 Nxc3+ bxc3 Qxd2+ Kxd2 Rxe4 wins the exchange. `[C8 L300]`
- Lecture 301: Re1+ creates a weakness of the last move: Re1+ Rxe1 Qxe1+ Rxe1 Rxe1+ drives the king; Bf1 Bxf2+ Kh1 Rxf1# mates. `[C8 L301]`
- Lecture 310: Nxf7 wins at least the exchange; after Kxf7, Bg6+ loses the queen. `[C8 L310]`
- Lecture 324: Rxe6+ Kxe6 Qf7+ mates (or Qf7+ Bxf7 Ne8); Rxe6+ creates a weakness of the last move (f7 undefended) and Qf7+ is the follow-up; the king is in a cage and two winning lines exist. `[C8 L324]`
- Lecture 334: Nxb7+ Bxb7 Qxd7+ mates; Nxb7+ creates a weakness of the last move and Qxd7+ is the final blow; the opponent resigned. `[C8 L334]`
- Lecture 341: Rb8+ exploits a downside of the last move (the queen on a8 is unprotected); Qh8+ then wins the queen. `[C8 L341]`
- Lecture 344: Ne5 exploits a weakness of the last move (g6) and threatens mate in one; Rg6 is the follow-up. `[C8 L344]`
- Lecture 363: Bxe3 fxe3 Nc2 Rf1 Nxe3+ wins material (black to play); Bxe3 creates a weakness of the last move and Nxe3+ is the final blow. `[C8 L363]`
- Lecture 375: Rc8 wins (1...Rxc8 Rxc8 or 1...Bxc8 Qxd8++) (white to play); Rc8 is a major threat (not a check) and Qxd8++ is the final blow. `[C8 L375]`

## [U126](../../unified-course/lessons/part-07/U126-common-squares.md) Common squares: the squares your pieces share

- Two of your pieces on one square make a license to kill: that square is supported twice and he cannot take it. `[C5 L46, C5 L70]`
- The support mate: find one square next to his king and put two pieces on it, one attacking and one guarding. `[C5 L194]`
- Lecture 17: a common square is a square that two or more of your pieces cover; the attack lands there and the pieces work as a team. `[C8 L17]`
- Lecture 37: the mating move often lands on the square that two of your pieces already cover; in the transcript the rook took on f8 with check and the reply left b1 free for the rook. `[C8 L37]`
- Lecture 38: two pieces on one line already share every square beyond them (an x-ray common square); a battery sets up common squares before you move, so the target is already covered twice. `[C8 L38]`
- Lecture 42: a capture that clears a line frees a piece and the freed piece often joins another on a square; liberation and common squares are one mechanism (free the piece and it shares the mating square). `[C8 L42]`
- Lecture 51: when several checks exist order them by what they do, the shared square being the best guide: three white pieces looked at d8, so the checks on that square came first. `[C8 L51]`
- Lecture 70: one square was already shared: the bishop on b2 looked at a1, so a common square existed before any check. `[C8 L70]`
- Lecture 99: two checks, the queen on g5 and the rook on g5. The queen check was dropped (it gave the king a square, no follow-up; the shared square on g7 was there but the rook was not on it). `[C8 L99]`
- Lecture 143: three checks existed and all were dropped (each weakened a square that could not be reached and the pieces ran out). `[C8 L143]`
- Lecture 209: at first the enemy passed pawn looked dangerous; the habit is to think the game is lost: do not panic, calculate. `[C8 L209]`
- Lecture 234: one check stood out, the knight check on f7, which had liberation spice because it opened the queen's way to g6. `[C8 L234]`
- Lecture 269: a capture can create a killer common square: Bxc6+ opens the d-file and d8 becomes the square; the opponent's queen can try to stop the mate but the square stays (Qc5 loses to Rd8 mate). `[C8 L269]`
- Lecture 272: a sacrifice can create a killer common square: Rf8+ Kxf8 opens e8 for the queen; Kxf8 is forced and e8 stays open; a second check drives the king to the square where the killer square mates (Qc8+ Ke7), and the final check is mate (Qe8 on the square the rook sacrifice opened). `[C8 L272]`
- Lecture 273: a position can have too many checks, and checking all costs time and energy. `[C8 L273]`
- Lecture 275: many checks, most of them discovered checks that do not change the picture; a candidate killer square (here d7) gives a filter, preferring the check that reinforces it: Be6 check creates the killer square d7, Bd5 check does not. `[C8 L275]`
- Lecture 276: a capture can be both a weakness-of-the-last-move spice and a liberation spice: Rxc5+ either exposes the king or opens a killer square; the king may run along a diagonal, where interference is a resource; after the king runs, the square (c7 or e5) becomes the killer; check all checks in the final position (a bishop check can mate); a capture that looks like it helps the opponent can still be crushing. `[C8 L276]`
- Lecture 289: many single checks can be ruled out (none creates exploitable spice). `[C8 L289]`
- Lecture 290: prioritise checks that seem logical with spices. `[C8 L290]`
- Lecture 293: some checks keep the king locked and others let it escape; a check that lets the king escape is not the best. `[C8 L293]`
- Lecture 295: Nf6 is a major threat (mate in one on h7): the downside is that h7 is only protected by the king; if gxf6, Qxf6+ crashes through; if h6, Qxh6+ gxh6 Rg8# mates. `[C8 L295]`
- Lecture 305: Ra2+ forces Kxa2; Qxc2+ forces Ka1; Ra8+ Qa4 Rxa4+ bxa4 Qa2# mates. `[C8 L305]`
- Lecture 314: Qh4+ Kxg6 Qg4+ Kf7 (or Kh6 Bg7#) Qg7+ mates. Qh4+ locks out king escape squares (the king must take); a candidate killer square (g7) is visible (the bishop scans g7); Qg4+ liberates the g-file (access to g7); Bg7 or Qg7 mates; liberation and killer common squares work together. `[C8 L314]`
- Lecture 316: Bg6+ Kxg6 Qxg5+ Kf7 Qe7+ mates. Bg6+ is a double check (king must move) and double checks take priority; a candidate killer square (g5) is visible; Qxg5+ liberates the g-file; Qe7+ is the final blow. `[C8 L316]`
- Lecture 406: Rh6+ Kxh6 Qxf6+ Kh7 Rh3+ Kg8 Qe6+ Rf7 Qe8+ Kg7 Qh8+ Kg6 Qh6++ mates; Rh6+ is a check that creates a weakness, Qh6++ the final blow; the opponent resigned. `[C8 L406]`
- Use a short target list before you make a check list: in a complex position the checks are too many to test, and a check that hits no target only wastes the tempo. `[C14 L3]`
- Name the kind of target you need before you look for a move: with a queen against a queen and no attack, the targets are the squares your checks need. `[C14 L14]`

## [U127](../../unified-course/lessons/part-07/U127-liberation.md) Liberation: free the blocked piece

- A backward pawn is a target only while it cannot advance. Clamp it with pawns; put the rook on the file in front of the pawn, not behind it, when the pawn cannot move at all, and the other rook behind it; reroute the worst piece to the blockading square (reroute the piece that does nothing before you double anything; the reroute usually wins a tempo on the defence). `[C2 L31]`
- Pawns constrain the pieces, and other pieces constrain them too; almost every position has one piece that is boxed in. `[C8 L18]`
- The list has three steps: checks, captures, major threats; two more letters are worth adding: liberations and locks. `[C8 L49]`
- Lecture 60: the list of checks was long (queen f7, queen g8, queen f6, queen g6, rook f7 and knight f5); most changed nothing and were dropped fast. `[C8 L60]`
- Lecture 65: one check was on the list, the bishop check on g2: the bishop gave itself and the rook had to take it; that rook had guarded e1 and d1, so when it took on g2 those squares were open; the new check on e1 was not available before (the weakness of the last move made it), the rook had to block on g1 and the rook capture on g1 was mate. `[C8 L65]`
- Lecture 71: the queen check on g2 led to mass trades and an endgame, which was not wanted; the queen capture on h2 removed a piece standing in the way of the rooks, which then had the second rank, and three pieces shared g1; the rook check on g1 forced a queen to take and the rook took back; when the king took on h2 instead, the king was locked and the mate was still there. `[C8 L71]`
- Lecture 76: there were no checks at all, so the captures came next; the queen took on f6, winning a rook and opening the diagonal to h8 for the bishop; the other captures were dropped (the bishop capture developed the opponent's piece, the knight capture gave the queen a way out); after the queen capture the bishop took on f6 and mated; the defender could have played on and given more material, still lost for him. `[C8 L76]`
- Lecture 81: two checks existed, Bg8 and Rh8. The bishop check was dropped: it drove the king to h6 and blocked the rook, the opposite of a liberation. `[C8 L81]`
- Lecture 83: only one check was available and it was still worth the time. `[C8 L83]`
- Lecture 123: only one check existed and it was the first move to calculate. `[C8 L123]`
- Lecture 125: the rook capture on g1 was the first check and the king had to take it; it made no square weak (the squares around the king were already off the board) but it cleared the rank. `[C8 L125]`
- Lecture 130: the check on f7 was the first move to test. If the bishop took on f7, it left its square and the rank was no longer blocked (a liberation) and a new check appeared on a8, which did not exist before; if the king took on f7 instead, the rook check on f1 came with a shared square near the king and the rook check on f8 mated. `[C8 L130]`
- Lecture 134: four checks were on the list; the queen checks and the capture on f1 were dropped (nothing followed and the pieces ran out); the knight check on f3 was the move: it left the opponent very few replies so the line was cheap; the knight was taken, which took the piece off the king's rank, so the rook looked along the first rank to h1, and the queen check on h1 was mate; if the king went to h1 instead, the ... `[C8 L134]`
- Lecture 147: three checks existed and Rg8+ was dropped (it weakened f7 and nothing could reach it). `[C8 L147]`
- Lecture 150: five checks existed and four were dropped (no spice, or the pieces ran out, or the defender had two good replies). `[C8 L150]`
- Lecture 162: the rook capture on b2 was a check and freed the square b6 for the other rook (liberation spice). `[C8 L162]`
- Lecture 189: the bishop check on g5 was tried first: no follow-up and the enemy queen could take the bishop, so it was dropped, but it showed a weak square, e7, and White wanted a piece that could reach it. `[C8 L189]`
- Lecture 204: two checks were on the board, the rook check on h8 and the queen capture on g6 (the second looked crazy at first). `[C8 L204]`
- Lecture 229: there were no checks and no good captures apart from Rxg7, which gave no spice, so the major threats were listed. `[C8 L229]`
- Lecture 252: one check was on the board, the bishop check on g7 by the bishop on h6; it nearly worked (the king took the bishop, the rook took on f5, no clear follow-up); the bishop capture on e8 was dropped (no follow-up either); the rook capture on f5 was kept: it gave a rook and the pawn on g6 had to take, so the g-file opened; with the file open the bishop check on g7 worked: if the bishop took, h4 became weak ... `[C8 L252]`
- Lecture 265: the knight check on f7 liberated the queen, giving access to h6, and created a killer common square on h6; Qxf7 was another candidate with liberation potential but less clear. `[C8 L265]`
- Lecture 268: a threat on your queen is a reason to calculate, not to retreat: list your own forcing moves before you defend. `[C8 L268]`
- Lecture 270: not every check is worth a line: rule out the checks that create no exploitable weakness. `[C8 L270]`
- Lecture 278: when the king is caged, a check that liberates a piece is stronger than a check that only attacks. `[C8 L278]`
- Lecture 280: priming: imagine the knight gone and the bishop would pin the piece on h6; a knight move can liberate a bishop across a whole diagonal. `[C8 L280]`
- Lecture 299: Ng3+ liberates access down the h-file to h1; the knight is pinned, so taking it loses the queen; Qh3+ is prioritised because it is near the king and cuts escape squares; after Qxg3+, Kh1, Rh4+ Nxh4 Qxe3 wins material. `[C8 L299]`
- Lecture 307: Qxf7+ liberates the e-file; Rxf7+ Kh8 Ng6+ is crushing (after Kh8, Ng6+ wins); a check that liberates a file is very strong; the king is in a cage and the checks are forced; the opponent resigned. `[C8 L307]`
- Lecture 313: Qxh2+ liberates access along the h-file; a candidate killer common square (h4) is visible (bishop + queen); after Kxh2 Rh6+ Kg3 Bh4+ Kh3 Bxf2++ mates; Bf2 mate is the final blow (a double check); the pawns control the escape square g2; liberation and killer common squares work together. `[C8 L313]`
- Lecture 317: Qxg7+ Rxg7 Rf8+ Rg8 Rfxg8+ mates; Qxg7+ liberates the f-file (access to f8) and Rf8+ is the follow-up. `[C8 L317]`
- Lecture 321: Qb8+ Rc8 Qd6+ Bxd6 Rd7# mates; Qb8+ liberates the diagonal (rook access to d7); a check that liberates a piece is very strong; Rd7# is the final blow. `[C8 L321]`
- Lecture 327: Rg8+ Nxg8 (or Kxg8 2.Qxe8#) Qg7# mates; Rg8+ liberates the g-file; Kxg8 loses to Qxe8#. `[C8 L327]`
- Lecture 328: Qxh7+ Kxh7 Rh2# mates; Qxh7+ liberates the h-file and Rh2# is the final blow. `[C8 L328]`
- Lecture 335: Ng3+ hxg3 Rh5+ mates (black to play); Ng3+ liberates the h-file and Rh5+ is the final blow; White has no good move. `[C8 L335]`
- Lecture 343: g3 is a quiet move (it liberates the bishop) and threatens mate in one; a quiet move can be stronger than a check; the king is in a cage and the threat is forced; a liberation can be silent. `[C8 L343]`
- Lecture 345: Kf2+ Qxb3 Ng5+ hxg5 Qh8# mates (black to play); Kf2+ liberates the h-file and Ng5+ is the follow-up; White has no good move. `[C8 L345]`
- Lecture 353: f4 Bxf4 Nxf4 Qxf4 Qxf4 exf4 Bf8 (white to move, no good move); f4 liberates the f8 square and Bxf4 is the follow-up; a pawn move can be stronger than a check. `[C8 L353]`
- Lecture 354: Rf1 Nc7 (e3 Rxf6 Qa1+ Rf1+ Qf6 Qxf6+ Ke8 Qf8+) Rxf6 Qc1+ Rf1+ Qg5 Qxg5+ Ke8 Qe7+ wins; Rf1 is a major threat and Qe7+ is the final blow; a major threat can be stronger than a check. `[C8 L354]`
- Lecture 391: Nf5 (1...exf5 or Nxd7 Qh2+) wins; Nf5 is a major threat (mate in two) and Qh2+ is the follow-up. `[C8 L391]`
- Lecture 407: Rf2 Rg2 Rf1+ Rg1 Qe4++ mates (black to play); Rf2 is a major threat (not a check) and Qe4++ is the final blow. `[C8 L407]`
- Lecture 410: Qg7+ Kxg7 Rfxf7+ Kh8 Rh7+ Kg8 Rbg7++ mates; Qg7+ is a check that creates a weakness and Rbg7++ is the final blow; a check that creates a weakness is very strong. `[C8 L410]`
- Lecture 423: Rd7+ Bxd7 Qe7+ Kg8 Qf7+ Kh8 Qxh7 mates; Rd7+ is a check that creates a weakness and Qxh7 is the final blow. `[C8 L423]`

## [U128](../../unified-course/lessons/part-07/U128-lock-king.md) Lock the king: cages and locking moves

- A mate needs two things: a check and no escape square. Locking the king means taking the escape squares first; the escape squares are the target, so count them before you calculate the checks. `[C8 L20, C8 L48]`
- Lecture 45: a sacrifice can open a line and cage the king at once: the first move takes a defender and the second takes the squares; in the transcript the rook sacrifice on g6 opened the line and the queen mated on g7. `[C8 L45]`
- Lecture 52: two checks are not equal: one keeps the king in its cage and the other lets it out. `[C8 L52]`
- Lecture 54: one of the two L's is lock: a check that takes the king's squares is a lock. `[C8 L54]`
- Lecture 66: the pawns limit the pieces: a pawn on the h-file stops every heavy piece from using that file. `[C8 L66]`
- Lecture 69: the queen check on f7 lost at once (black took it and mated on a1). `[C8 L69]`
- Lecture 73: three checks existed: Rxh2, Nf2 and Rg1. The knight check on f2 created a weakness but g1 could not be used, so it was dropped; Rxh2 would have opened the h-file on another day but here there was no way in; the rook check on g1 kept the lock on the king (the knight on h3 had left f2 open, and the knight check on f2 was mate). `[C8 L73]`
- Lecture 74: three checks were on the list; two were dropped because the king escaped and nothing followed. `[C8 L74]`
- Lecture 80: three checks existed; two were dropped (the king had a square to go to and nothing followed); the queen capture on d2 was kept: it won material and the rook had to take, so the reply was forced; it also kept the king locked (f2 and e2 were gone, so the lock was worth more than the material); two other checks won material and let the king go and were dropped; the rook check on a1 was mate, found after the ... `[C8 L80]`
- Lecture 95: one check existed and it was dropped (it opened the king's cage and the king had squares after it); the captures came next and most lost the queen or gained nothing; one capture moved a pawn in front of the king and that opened the long diagonal; a new check appeared on that diagonal and was mate (it did not exist before the capture): a capture can be a liberation. `[C8 L95]`
- Lecture 96: most checks were dropped at once (the queen was lost, or there was no follow-up). `[C8 L96]`
- Lecture 100: three checks existed and two were knight checks that took a piece; both were anti-lock moves (they gave the king e8 and g8 back and the attack stopped); a check that unlocks the cage is a loss, even when it wins material. `[C8 L100]`
- Lecture 107: many checks were on the list and none mated (some won only a pawn); the captures did little (the knight was pinned and taking on f7 won a pawn and nothing more); so the list went to the major threats, a mate in one or two: the quiet rook move to c7 locked the king out of c8 and made the threat (no check, and still forcing); the reply forced the king to the corner and the rook check on a7 mated. `[C8 L107]`
- Lecture 112: one check existed, the rook on d2, with the reply king c1. `[C8 L112]`
- Lecture 144: three checks existed and two were dropped (no spice, the pieces ran out; the queen check on h4 was also refused); the queen check on f8 was kept, the rook having to take (one reply); then a new check appeared on e7 and forced the king to g8; the king was then caged by the bishop and the last check mated: a check can be the first step of a cage, and the cage gives the mate. `[C8 L144]`
- Lecture 152: the rook checks were anti-lock moves (they opened the king's cage and we were a knight down) and were dropped; there were no captures, so the list went to the major threats: two moves threatened a mate in one, the first stopped by a defence; the second put our rook on the g-file as a roadblock, so the defender's rook could no longer reach g3 and the mate stood: interference against the defender, the ... `[C8 L152]`
- Lecture 153: one check existed, the rook capture on h7, which opened the h-file and the rank; the king took, and two checks appeared, the rook on d7 and a new queen check on h5. `[C8 L153]`
- Lecture 154: two checks existed, Rf8+ and Rxg7+. Rf8+ was dropped (the reply lost a knight and the line ran out of material); Rxg7+ opened the queen's line to f7, which the rook had blocked (a liberation); the king had to take; then the checks were counted: one let the king out and lost the queen, so it was dropped; the rook capture on f8 was mate because the king was already in a cage and the knight held the escape ... `[C8 L154]`
- Lecture 157: the opponent played a careless knight move and left the king with no air (a king with no air is a caged king); there were no checks and no captures, only the major threats: the knight to g4 made two major threats at once (the queen takes on h2, and the knight mates). `[C8 L157]`
- Lecture 164: many checks were listed (the queen checks on d8, c8 and b8 and the rook check on d8 led to nothing and were dropped); the rook capture on e7 was the check: it removed the defender of c8 and made c8 weak; the queen check on c8 was logical but the bishop block on d8 won the queen, so the queen was not the right piece for the square; the queen check on d7 came first and forced the king to f8, then the rook ... `[C8 L164]`
- Lecture 165: the checks were listed; the queen capture on h2 and the queen check on g3 had no follow-up (dropped); the bishop check on e4 gave only a perpetual check (dropped; with the best defence White was still only drawing); the rook check on g3 was the move: if the pawn took, the file opened (liberation spice); the king went to the light square where the bishop reached it, and the bishop check on e4 was mate ... `[C8 L165]`
- Lecture 174: the knight check on f7 looked dangerous, but the rook check on h5 and the bishop on g6 stopped it; the queen check on h5 was the move and the king had to take; then the knight check on f7 locked the king and took the square h8 from it, so the king could not go back; if the king went forward the knight check on h6 was mate; if the king went to g7, the queen check on h7 forced it to f8 and the queen ... `[C8 L174]`
- Lecture 180: the checks were listed (the rook capture on h7, the knight captures on d6 and f7 and a knight check); the captures too (the knight on d6 lost the queen, the knight on f7 lost to the rook); the major threats were next: the bishops looked through the queen, so many knight moves attacked the queen; the knight move to e7 was the move: it attacked the queen with two pieces and locked the king in more; the ... `[C8 L180]`
- Lecture 187: the first checks were the rook capture on g8 and the knight check on f6. `[C8 L187]`
- Lecture 200: three checks were listed (the queen captures on h3 and g3 and the rook capture on f2); the queen checks were dropped (the capture on h3 gave the white queen counterplay on d4, the capture on g3 had no follow-up); the rook capture on f2 made a weakness but the pieces were not there to use it; so the captures were listed and the rook capture on f1 was the move: it took a rook and gave the queen away at ... `[C8 L200]`
- Lecture 214: five checks were there (the queen checks on f1, g2, h5 and g4 and the queen capture on h2) and had to be ranked: the capture on h2 did nothing and left white a rook down; the check on g2 was taken by the enemy and created no weakness; the check on h5 was good but slow (the rook could block on h4); the check on g4 was the move: the rook covered the escape squares so the king was already in a cage; the ... `[C8 L214]`
- Lecture 219: Black threatened the rook capture on b2, which won the queen; White had to act at once, so the checks came first: the pawn capture on f8 with promotion, the bishop check on e6 and the bishop check on h7. `[C8 L219]`
- Lecture 220: two checks were on the board, the rook check on g2 and the rook check on f1; the square f1 was a killer common square. `[C8 L220]`
- Lecture 246: six checks were on the board and the transcript orders them by the spice they give. `[C8 L246]`
- Lecture 274: a queen check can cage the king: Qh1+ drives the king to f2 and takes away escape squares. `[C8 L274]`
- Lecture 325: Nf6+ gxf6 Bxf7+ mates; Nf6+ is a weakness of the last move (g7 pawn) and Bxf7+ the final blow; the king is in a cage and the checks are forced; the opponent resigned. `[C8 L325]`
- Lecture 329: Rxg7+ Rxg7 Nf6# mates; Rxg7+ creates a weakness of the last move (g8) and Nf6# is the final blow. `[C8 L329]`
- Lecture 336: f5+ Kf6 (Kh6 Bf8#) Bd4+ mates; f5+ preserves the cage (the king stays on the dark squares) and Bd4+ is the final blow; a check that preserves the cage is very strong. `[C8 L336]`
- Lecture 338: Rxg6+ fxg6 Bxe6+ mates; Rxg6+ creates a weakness of the last move (g6) and Bxe6+ is the final blow. `[C8 L338]`
- Lecture 340: Bxf4 Nxf4 Rd7 mates (after the knight takes); Bxf4 removes the defender of d7 and Rd7 is the follow-up; a capture that removes a defender is very strong. `[C8 L340]`
- Lecture 342: Bg6 Ne5 Rxe5 wins material; Bg6 threatens mate in one, Ne5 is the only reply and Rxe5 wins material; a major threat can be stronger than a check. `[C8 L342]`
- Lecture 347: Rb1 Nxc4 Rb7 Qxb7 Qe6+ mates; Rb1 is a major threat (not a check) and Qe6+ is the final blow; the king is in a cage and the threat is forced. `[C8 L347]`
- Lecture 355: e6 fxe6 Bxe6+ Kh8 Bxd7 wins material; e6 is a pawn move that creates a weakness and Bxe6+ is the follow-up; a pawn move can be stronger than a check. `[C8 L355]`
- Lecture 357: Rxf7+ Kxf7 Rf1+ Ke7 Qg7+ Ke8 Qxh8+ wins material; Rxf7+ creates a weakness of the last move (f7) and Rf1+ is the follow-up; a capture that creates a weakness is very strong. `[C8 L357]`
- Lecture 359: Rb1 Ba8 Rd6 Qxe7 Rb8 mate; Rb8 mate is the final blow. `[C8 L359]`
- Lecture 365: Rc4+ Kd2 Rxc5 bxc5 f2 wins (black to play); Rc4+ is a check that creates a weakness and f2 is the final blow (promotion). `[C8 L365]`
- Lecture 371: Rxa2 draws at least (black to play); Rxa2 is a capture that avoids loss: a capture can save the game, and a rook can save the game. `[C8 L371]`
- Lecture 379: Rxh2 Kxh2 Qh7+ Bh3 Ng4+ Kg1 Qxh3 wins (black to play); Rxh2 is a capture that liberates a file and Qxh3 is the final blow; a capture that liberates a file is very strong. `[C8 L379]`

## [U129](../../unified-course/lessons/part-07/U129-downsides.md) Downsides and the differential: match his faults to your strengths

- A combination exists when his weakness meets your strength; one weakness alone is not enough, the sum is what makes the line work. `[C5 L10, C5 L40, C5 L245]`
- A combination rests on leverage: his downside or your upside; name which of the two the line uses before the first move. `[C5 L11]`
- Survey his position before you calculate one line: the survey costs no moves and tells you where to look; a downside is any fault, including a slight one; the survey is the plan and the lines are the bricks (you choose the house before the bricks); name each downside in your own words, since a named fault is easier to aim at than a feeling; the survey points at the forcing moves to calculate and narrows the short ... `[C5 L35]`
- A position has more than one side, so do not decide too early: a fault for him can be a fault for you on the next move. `[C5 L38]`
- A small fault can be enough when the position is sharp: one overloaded piece can decide the game. `[C5 L41]`
- The soft spots are f7 and f2, the squares in front of the king and his rook. `[C5 L142]`
- 19...Qd7 offers the queen trade, and 20.Qxd7 Rxd7 leaves Black with the better structure (the lecture calls it the point of 19...Qd7); 12...Ne4, 13...Nb4 and 14...f6 provoke 15.Nd3 Nxd3 16.Bxd3, which takes the knight off f3; 16...Rfd8 puts a rook on the d-file and covers f5; 17...g6, 18...Rac8 and 19...Qd7 keep the rooks on the c- and d-files; 23...Rf8, 24...Rd5 and 25...Rfd8 pile both rooks on the d-file; 26...g5 ... `[C6 L95]`
- Passive defence has a price: the side that only defends loses the initiative. `[C2 L20]`
- Write the threat in one sentence before you list a move: which piece lands where, and what it wins; a threat named in one line is the anchor of the survey, and every later look at the position is made against it. `[C14 L1]`
- Sort every piece, yours and his, into three piles: safe, in trouble now, in trouble later; mark the last two and forget the first, so the whole board fits on one page. `[C14 L13]`

## [U130](../../unified-course/lessons/part-07/U130-targets-first.md) Targets before moves; dream the final position first

- A combination is easier to find from the end: picture the mate, then find the moves that reach it. `[C5 L37]`
- A combination needs a good position under it; Fischer said it in one line: tactics flow from superior positions. `[C8 L24]`
- Start from the target, not from the move (a check, capture and threat search has no starting filter: it makes a long list and hides the quiet move that often wins, and many tactics need one; a check is a means, not a reason, and still needs a target, so do not list every check, list every target, then the moves that touch them): a combination needs a target that already exists on the board, so name the target before ... `[C13 L1, C14 L15]`
- Put the squares next to the enemy king on the target list with their counts: write each square with two numbers, the attackers and the defenders (count the king as a defender of the squares next to it, and say the count as a fraction: one one, two two); the squares where the two numbers are equal are the ones most players never look at. `[C14 L5]`
- Name the likely end of the line before the candidate moves: a tactic ends in mate or in a won piece, so start at the end and work back to the start, and ask at every fork "which end point does this move get nearer to?". `[C14 L8]`
- List every hanging piece before you move: a piece with more attackers than defenders is on fire, and you must see all of them before you choose; count the enemy's loose pieces and your own in the same pass. `[C14 L9]`

## [U131](../../unified-course/lessons/part-07/U131-opp-best.md) Assume the opponent's best reply; play the opponent and his counterplay

- Look at the effect, not the square: a move changes the whole board, far from the square it lands on. `[C5 L47, C5 L78]`
- Chess is a fight between two people, not a search for the perfect move; sometimes the best move is the one that is hardest to face. `[C8 L26]`
- Lecture 79: Black had many checks and most were dropped at once (the queen was lost, or the queens came off); the queen check on h2 had a weakness behind it but nothing to use it; the knight check on g5 was the one: it had one reply and also opened the h-file; the new check on h8 came from that file and was mate. `[C8 L79]`
- Lecture 91: three checks existed: the capture on f1 was dropped (the queen recapture defended h3); the queen capture on h3 was dropped (the king had squares and nothing followed); the rook capture on h3 was kept: the defender had one reply, on h2, which left f1 weak; the rook capture on f1 was then a check and the rook took back with mate. `[C8 L91]`
- Lecture 148: three checks existed; the queen check on f7 looked best because the rook reply won an exchange, but the defender does not have to play that: the queen could take on f7 and the position was a knight down (the transcript calls it a cold shower move); the queen checks on f8 and h8 were also unconvincing; the rook check on g7 forced the reply, opened the file for our rook, and the rook reached e8 with ... `[C8 L148]`
- Lecture 192: the position was already good: the enemy king was in a cage and many escape squares were covered; the task was to make it decisive. `[C8 L192]`
- List every piece of yours that can be taken before you look at a move: a piece with one enemy attacker and no defender is on fire, and two such pieces set the size of the problem. `[C14 L2]`
- Count threats as a ledger, with one column for each side: write your own threats on one line and the enemy threats on the other before any move, then write the score under the columns (for example one one). `[C14 L12]`

## [U132](../../unified-course/lessons/part-07/U132-calc-depth-clock.md) Choose the depth by the clock; know when to stop

- Some positions are like a penalty: you must score cleanly. Several downsides exist at once (a pin, a king away from his pieces, an open line), and there are checks and checks: only one is best, so find it; the pieces watch from afar (the lecture notes the spectators); the combination is evident (he calls it an open goal), but calculate, do not guess: precision is the whole lesson, and the reward is the game, one ... `[C5 L254]`
- When the mate is two moves away, play it and stop looking: a short mate is easier to check and harder to get wrong, and the shortest line also saves clock time, which is part of the game. `[C8 L47]`
- Two checks exist: the first wins material and the game, and the second wins faster. `[C8 L64]`
- Use the target list as the stop-and-go signal, not as a first hint: count the targets again after every move you calculate, and say the count after each move, not only at the start. `[C14 L10]`

## [U133](../../unified-course/lessons/part-07/U133-calc-plan.md) Calculate in service of the plan; positional calculation

- Positional calculation means the agenda rejects moves, not the engine. `[C2 L26]`
- Calculation serves the plan: its job is to keep the plan safe, not to replace it. `[C8 L28]`

## [U134](../../unified-course/lessons/part-07/U134-calc-learn.md) Learn from the line that failed; debug the variation

- A failed line is information: ask what it lacked, not only that it failed; use the first candidate as information, not as a promise. `[C8 L29, C14 L6]`
- A candidate that almost works is not a dead candidate: write down the one square or the one piece where it breaks, and make that point the next target. `[C14 L4]`
- When the first candidate nearly works, the exact reason it fails names the job the position needs. `[C14 L6]`

## [U135](../../unified-course/lessons/part-07/U135-strong-better.md) When you see a good move, look for a better one

- When you find a strong move, pause and search for a stronger one before you play it; if none exists, play the good one. `[P37 G37]`
- With time on the clock, a move that is only a little better is worth choosing too. Adam's own test: with this rule it scored 62.5% over 200 games against the same Adam without it. `[Adam matches, December 2026]`
- Course 8, lecture 97: the checks revealed little, so the captures came next; most gained nothing; the knight capture on e6 was different: it took a pawn and opened a diagonal, and it made a shared square on f8, and the bishop mate on g6 followed. `[C8 L97]`

## [U136](../../unified-course/lessons/part-07/U136-calc-loop.md) The calculation loop: few candidates, then try to break them

- Do not calculate for sixteen pieces: the active set is small (the two kings, everything that can give check, every loose or overloaded piece, every pawn in contact, every slider aimed at his king); locked pawns and rooks behind closed files are ignored (L35). `[C1 L45]`
- Two to four candidates, not sixteen: write them down before you calculate (six or more means you have not yet decided what the position is about; L34, L43). `[C1 L45]`
- Match the depth to the level, because depth is a budget: 400-1000 priorities 1-2, to 1-2 ply; 1000-1400 priorities 1-3, to 2-3 ply; 1400-2000 priorities 1-5, to 3-5 ply; 2000-3000 priorities 1-6, to 5-8 ply at critical nodes only; below the band you blunder, far above it you burn the clock on a position you had already judged (L43). `[C1 L45]`
- Every half move creates a new opportunity: track them while you calculate, since the board after your move is a different board. `[C5 L18]`
- A key moment is a moment that deserves time. The triggers: you do not know what to play; several captures exist; a piece is aligned with another; a threat exists against you; the opponent played something unexpected; the position just changed; you are about to give material. `[C7 RE]`
- Think about the position in general first, then calculate: you are not a computer, so you cannot calculate every legal move. `[C9 L4]`
- Sulejmanova - Smirnov, Geller Memorial 2007, round 5: 0-1. Sulejmanova Ava (RUS) - Smirnov Igor, 2007: 0-1. 1.e4 d5 2.exd5 Nf6 3.c4 c6 4.d4 cxd5 5.Nc3 g6 6.Nf3 Bg7 7.cxd5 O-O 8.Bc4 Nbd7 9.O-O Nb6 10.Qb3 Bf5 11.Bg5 Ne4 12.Rfe1 Nxg5 13.Nxg5 Rc8 14.Bf1 e5 15.Nxf7 Rxf7 16.dxe5 Rxc3 17.bxc3 Qxd5 18.Qb4 Bf8 19.Qh4 Be7 20.Qg3 Be6 21.Kh1 Qd2 22.f3 Qxc3 23.Rac1 Qd2 24.Bb5 Qb4 25.Rb1 Qf4 26.a4 Qxg3 27.hxg3 Bc5 28.Kh2 a6 ... `[C9 P2]`
- Nimzowitsch - Capablanca, 1914: 0-1. Nimzowitsch Aaron - Capablanca Jose Raul (CUB), 1914: 0-1. 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.Bb5 d6 5.d4 Bd7 6.Bxc6 Bxc6 7.Qd3 exd4 8.Nxd4 g6 9.Nxc6 bxc6 10.Qa6 Qd7 11.Qb7 Rc8 12.Qxa7 Bg7 13.O-O O-O 14.Qa6 Rfe8 15.Qd3 Qe6 16.f3 Nd7 17.Bd2 Ne5 18.Qe2 Nc4 19.Rab1 Ra8 20.a4 Nxd2 21.Qxd2 Qc4 22.Rfd1 Reb8 23.Qe3 Rb4 24.Qg5 Bd4+ 25.Kh1 Rab8 26.Rxd4 Qxd4 27.Rd1 Qc4 28.h4 Rxb2 29.Qd2 Qc5 ... `[C9 P2]`
- Smirnov - Stolarczyk, Gdansk 2008, round 8: 1-0. Smirnov Igor - Stolarczyk Adam (POL), 2008: 1-0. 1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.f4 Bg7 5.Nf3 c5 6.Bb5+ Bd7 7.Bxd7+ Nfxd7 8.d5 Qa5 9.O-O b5 10.e5 O-O 11.e6 fxe6 12.Qe2 e5 13.Nxb5 Na6 14.Bd2 Qb6 15.c4 Nb4 16.fxe5 Rxf3 17.Qxf3 Nxe5 18.Qe4 Nbd3 19.b3 a6 20.Nc3 Qb7 21.Rad1 a5 22.Nb5 a4 23.Bc3 Nb4 24.a3 Na6 25.bxa4 Nc7 26.Rb1 Qc8 27.Nxc7 Qxc7 28.a5 Qc8 29.h3 Qa6 30.Rb5 Re8 ... `[C9 P2]`
- Capablanca - Hodges, 1916: 1-0. Capablanca Jose Raul (CUB) - Hodges Albert, 1916: 1-0. 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Nxe4 6.d4 b5 7.Bb3 d5 8.dxe5 Be6 9.c3 Be7 10.Nbd2 Nc5 11.Bc2 d4 12.Ne4 dxc3 13.Nxc5 Bxc5 14.Be4 Qd7 15.bxc3 Rd8 16.Qxd7+ Bxd7 17.Rd1 Nb8 18.Nd4 Be7 19.Be3 O-O 20.Rd2 c5 21.Nb3 Rc8 22.Rad1 Bg4 23.f3 Be6 24.f4 g6 25.h3 c4 26.Nd4 Bc5 27.Kf2 Bd7 28.Nc2 Bxe3+ 29.Kxe3 Bc6 30.Rd6 Rc7 31.Nb4 Bxe4 ... `[C9 P2]`
- Golovlev - Smirnov, Geller Memorial 2007: 0-1. The printed answer for game 5 stops at 26...Rc3. `[C9 P2]`
- Stopkin - Smirnov, 2007: 0-1. Stopkin Vladimir (UKR) - Smirnov Igor, 2007: 0-1. 1.Nf3 Nf6 2.g3 d5 3.Bg2 e6 4.O-O Be7 5.d3 c5 6.Nbd2 Nc6 7.e4 b6 8.Re1 Bb7 9.e5 Nd7 10.Nf1 g5 11.h3 h5 12.N1h2 Rg8 13.g4 hxg4 14.Nxg4 Qc7 15.c3 O-O-O 16.a3 f5 17.exf6 Nxf6 18.Rxe6 Nxg4 19.hxg4 Qd7 20.Qe2 Rde8 21.Nh2 Bd6 22.Rxe8+ Rxe8 23.Qd1 Rh8 24.Nf1 Ne5 25.Bxg5 Nxg4 26.f4 Nh6 27.Qf3 Nf7 28.Re1 Kb8 29.Re2 Qf5 30.Ng3 Qg6 31.Qg4 Nxg5 ... `[C9 P4]`
- Smirnov - Kislinsky, 2007: 1-0. Smirnov Igor - Kislinsky Alexey, 2007: 1-0. 1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 g6 5.Nc3 Bg7 6.Be3 Nf6 7.Bc4 O-O 8.Bb3 d6 9.f3 Bd7 10.h4 h5 11.Qd2 Rc8 12.O-O-O Ne5 13.Bg5 Rc5 14.f4 Neg4 15.e5 dxe5 16.fxe5 Rxe5 17.Nf3 Rc5 18.Rhe1 Rc8 19.Bxf6 Nxf6 20.Ne5 Kh7 21.Nxd7 Bh6 22.Nxf6+ exf6 23.Qxh6+ Kxh6 24.Rxd8 Rcxd8 25.Re7 Rd4 26.g3 Rfd8 27.Bxf7 b5 28.Re1 b4 29.Nd1 Rg4 30.Re3 Rgd4 31.Nf2 a5 ... `[C9 P4]`
- Smirnov - Alqasem, 2006: 1-0. Smirnov Igor - Mohannad Alqasem (JOR), 2006: 1-0. 1.e4 e5 2.Nf3 Nf6 3.d4 Nxe4 4.Bd3 d5 5.Nxe5 Nd7 6.Nxd7 Bxd7 7.O-O Bd6 8.Nc3 Nxc3 9.bxc3 O-O 10.Qh5 f5 11.Re1 Qf6 12.Qf3 f4 13.Qxd5+ Kh8 14.Qxb7 Qh4 15.Bd2 Rab8 16.Qd5 Rf6 17.g3 Qh3 18.Qg2 Qh5 19.gxf4 Bg4 20.Rab1 Rbf8 21.Rb5 c5 22.dxc5 Bxf4 23.Bxf4 Rxf4 24.Rb4 Bf3 25.Qg3 g5 26.Re7 h6 27.Bf1 Bc6 28.Rxf4 Rxf4 29.h3 Be4 30.Qe3 Qh4 31.Qd4+ ... `[C9 P4]`
- Frhat - Smirnov, 2006: 0-1. Frhat (EGY) - Smirnov Igor, 2006: 0-1. 1.e4 c5 2.Nf3 e6 3.d4 cxd4 4.Nxd4 a6 5.Nc3 Qc7 6.Bd3 Nc6 7.Be3 Nf6 8.O-O Bd6 9.h3 b5 10.a3 Bb7 11.Qd2 O-O 12.Nde2 Be7 13.f4 d5 14.e5 Ne4 15.Bxe4 dxe4 16.Ng3 Na5 17.Ncxe4 Rfd8 18.Qf2 Nc4 19.Bd4 Bh4 20.Nd6 Nxd6 21.exd6 Qxd6 22.c3 Qc6 23.Kh2 Rd6 24.Qf3 Bxg3+ 25.Kxg3 Qd7 26.Qg4 f5 27.Qe2 e5 28.Bxe5 Rg6+ 29.Kh2 Rxg2+ 30.Qxg2 Bxg2 31.Kxg2 Rd8 32.Bd4 Qd5+ ... `[C9 P4]`
- Smirnov - Computer, 2008: 1-0. The fifth game starts from a position, not from move one. `[C9 P4]`
- White to move, FEN r3rn1k/3q2b1/4p2p/1Q1pn1p1/1N1N2P1/1R4BP/PP6/5RK1 Candidates: Rxf8+, Be5, Qd7. `[C9 P5]`
- White to move, FEN 5rk1/R6p/3pp3/2p1n2r/2q5/2B5/1PQ2PPP/5RK1 Candidates: Rg7+, Qxh7+, Bxe5. 1.Rg7+ Kxg7 2.Bxe5+ Rxe5 3.Qxc4 wins the queen. `[C9 P5]`
- White to move, FEN 4r2k/R6p/1p4pq/1N1Q1b2/PP1p4/5P2/5PRb/7K Candidates: Rxh7+, Qxd4+. 1.Rxh7+ Qxh7 2.Rxh2 Bh3 3.Qxd4+. `[C9 P5]`
- Black to move, FEN 4q1k1/R1Nr2p1/1pb1r2p/2b5/4PpP1/5P2/1B5P/4RQ1K Candidates: Rxe4, Bxe4, Rc7. 1...Rxe4 2.Nxe8 Rxe1 3.Qxe1 Bxf3 is mate. `[C9 P5]`
- White to move, FEN 3r3k/5pp1/p3n2p/1p1Bq3/1P5P/P4QP1/5PK1/3R4 Candidates: Qxf7, Bxe6. 1.Bxe6 Rxd1 2.Qa8+ Kh7 3.Bxf7 wins. `[C9 P5]`
- THE FULL LINES: White to move, FEN 4q3/2R1p1k1/3p1bpr/1p1P4/4Q3/5RP1/1P3P2/rB4K1 Key: 1.Rxf6. `[C9 P6]`
- White to move, FEN 8/1p1r1pk1/6p1/P1R1P1qp/3N3n/7P/P4QPK/8 Key: 1.e6. `[C9 P6]`
- Black to move, FEN 2r4k/pp1P4/7b/4p2B/8/2Q1p1P1/PP3q2/3K3R Key: 1...e2+. The pawn on the seventh rank is stronger than the queen. 1...e2+ 2.Bxe2 Qd4+ 3.Ke1 Rxc3 4.Rxh6+ Kg7 5.bxc3. `[C9 P6]`
- White to move, FEN 1n1q1r1k/r3p1bp/1pp1b1p1/p3Np2/2pP4/1P4P1/PB1QPPBP/2RR2K1 Key: 1.d5. `[C9 P6]`
- Black to move, FEN r1bQ1nk1/bp3ppp/p7/P2B4/1P6/4P1P1/2P4P/q1B2RK1 Key: 1...Bxe3+. White must take, and 2...Qxf1+ follows. 1...Bxe3+ 2.Bxe3 Qxf1+ 3.Kxf1 Bh3+ 4.Kf2 Rxd8. `[C9 P6]`
- Stage 0 - set up: write the enemy threat in one sentence (which piece lands where, and what it wins); count your own loose pieces, attacked and undefended; look at your own king (open lines toward it, bare squares next to it, pinned pieces). `[C14 L16]`
- The one-page checklist: 1. their threat, in one sentence; 2. my loose pieces and my king; 3. three piles, both sides; 4. the enemy king box, squares and guards; 5. two numbers on every enemy piece and on every square that matters; 6. score, mine against theirs, mate above material; 7. candidates: two targets, a smaller box, a quiet move, a sacrifice; 8. every enemy reply, answered; 9. targets and box counted again, ... `[C14 L16]`

## [U137](../../unified-course/lessons/part-07/U137-calc-capture-spices.md) Captures that make weaknesses and open lines, and drill bank B: positions opened by a capture

- Lecture 46: A pawn in front of the king is a wall. Take it, and the wall is gone. `[C8 L46]`
- Lecture 53: A check can open a line for another piece. The check is the tool, and the mate is the point. `[C8 L53]`
- Lecture 131: The queen checks did nothing. The queen capture on g8 did not make a weakness that could be used. `[C8 L131]`
- Lecture 155: Several checks were on the list. Most were dropped, because the weakness they made could not be reached, and the position looked lost. `[C8 L155]`
- Lecture 160: The queen was attacked. The rule is: do not panic, calculate. `[C8 L160]`
- Lecture 166: The checks were few. The bishop capture on g2 and the queen capture on g2 were dropped, because nothing followed. `[C8 L166]`
- Lecture 173: There were few checks, so the one check was easy to pick: the rook capture on b8. `[C8 L173]`
- Lecture 193: Black had no check in the position. So the captures were listed: the knight capture on d1, the queen capture on c5 and the queen capture on d7. `[C8 L193]`
- Lecture 198: White already had a lock on the enemy king: the bishops and the queen took escape squares away. `[C8 L198]`
- Lecture 226: Two checks were on the board: the knight check on f2 and the knight check on g3. `[C8 L226]`
- Lecture 232: The enemy could move the king to g7 and stay a pawn down, but that loses slowly. `[C8 L232]`
- Lecture 238: The rook capture on d6 was dropped too. It won a pawn, but it left Black many answers and the line became hard to calculate. `[C8 L238]`
- Lecture 256: Three checks were on the board: the rook check on g1, the knight capture on h4 and one more. `[C8 L256]`
- Lecture 259: Procedure: Drop the check that lets the enemy regroup. `[C8 L259]`
- Lecture 260: The transcript counts the material: even if the knight is lost later, White stays the exchange up. `[C8 L260]`
- Lecture 261: No checks were on the board, so the transcript went straight to the captures. `[C8 L261]`
- Lecture 282: A forced sequence starts with a capture that the opponent cannot refuse. `[C8 L282]`
- Lecture 306: Bxf7+ is really forcing; Kxf7 loses to Ng5+ Kf6 Nd5#. If Kf8, Ne6 wins the queen (weakness of the last move). `[C8 L306]`
- Lecture 330: Rxh7+ Kxh7 Qh4+ mates. Rxh7+ liberates the h file. `[C8 L330]`
- Lecture 350: Qxd8 Qxd8 Rf8+ Kg7 R1f7+ mates next move. Qxd8 creates a weakness of the last move (d8). `[C8 L350]`
- Lecture 351: Qxe5 Qc8 Qxf6 wins material. Procedure: Verify the gain. `[C8 L351]`
- Lecture 352: Rxa4 Bxa4 Qf5 wins material. Rxa4 removes the defender of a4. `[C8 L352]`
- Lecture 366: Rxg7+ Nxg7 Qf7+ Kh8 Qf8+ Rxf8 Rxf8++ mates. `[C8 L366]`
- Lecture 369: Rxe3 wins (2.fxe3 Qxg5 or 2.Qxe3 Bf4) (black to play). `[C8 L369]`
- Lecture 377: Qxd7+ Rxd7 Nc7+ Rxc7 Rd8++ mates. `[C8 L377]`
- Lecture 383: Nxf7 Kxf7 Bxg6+ Kg8 Bf7+ Kxf7 Qh5+ Kg8 Qg6+ Bg7 Qxg7++ mates. `[C8 L383]`
- Lecture 384: Qxd5 exd5 exd6+ (any) dxc7 wins material. `[C8 L384]`
- Lecture 386: Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ (black to play). `[C8 L386]`
- Lecture 387: Nxh6+ gxh6 Qxh6 Rxf1+ Rxf1 Nf8 Bf7++ mates. `[C8 L387]`
- Lecture 389: Qxf7+ Rxf7 Rxc8+ Bd8 Rxd8++ mates. `[C8 L389]`
- Lecture 390: Bxf2 Qxd7 Ne3+ Kxf2 Nxd1+ Qxd1 Rxd1 (black to play). `[C8 L390]`
- Lecture 392: Rxe7 Nd5 Rxe6+ Nxb4 Bd6+ Kf7 (3...Kg8 Re8+ Kf7 Re7+ Kg8 Bxb4) 4.Re7+ Kg8 5.Bxb4 wins. `[C8 L392]`
- Lecture 395: Rxg3+ Kxg3 Rg6+ Kf2 Qc2+ (black to play). `[C8 L395]`
- Lecture 396: Bxh3 Qxh3 Ng4+ Kg2 Ne3+ Kh2 Nxf1+ Qxf1 Rf8 Qe1 Rf2+ Qxf2 Bxf2 wins (black to play). `[C8 L396]`
- Lecture 397: Bxf5 exf5 Rxe8 (or 1...Qxf5 Qxh6+ Kf7 Rf3) wins. `[C8 L397]`
- Lecture 398: Rxg6 Qxg6 Rg3 Qb1+ Kh2 Rg8 Qh5+ Rg6 Qxh7+ Kf8 Qe7+ Kg8 Qe8+ Kh7 Qh8++ mates. `[C8 L398]`
- Lecture 402: Rxa3 Qxa1+ Rb1 Re1+ mates (black to play). `[C8 L402]`
- Lecture 404: Qxf7+ Kxf7 Bd5+ Kg6 Bf7++ mates. `[C8 L404]`
- Lecture 408: Rxc1 Qxc1 Bxe6+ Kh8 Bxg7+ Kxg7 Qf7+ Kh8 Qf6++ mates. `[C8 L408]`
- Lecture 409: Qxf4 Bxf4 Rxh5 gxh5 Rxh5 (white soon mates on h8). `[C8 L409]`
- Lecture 411: Bxc3 bxc3 g5 Nh3 Rxe2 wins a piece (black to play). `[C8 L411]`
- Lecture 413: Qxf3+ gxf3 Rh1+ Kg2 R8h2+ Kg3 Rh3+ Kg2 R1h2+ (black to play). `[C8 L413]`
- Lecture 416: Qxg2+ Qxg2 Ng3+ hxg3 Rh8++ mates (black to play). `[C8 L416]`
- Lecture 417: Rxg7 Bxg7 Rxh6+ Bxh6 Qxh6++ mates. `[C8 L417]`
- Lecture 420: Rxd6 Bxd6 Qg7++ mates. `[C8 L420]`
- Lecture 421: Rxe4+ fxe4 Bg4++ mates (black to play). `[C8 L421]`
- Lecture 425: Qxf1+ Kxf1 Ra1+ Qc1 b2 wins material (black to play). `[C8 L425]`
- Lecture 426: Qxg7 Kxg7 Nxd7 Kg8 Nf6+ Kf7 Nd5+ Kg8 Nxc7 wins (white to play). `[C8 L426]`
- Lecture 430: Rxe7 Kxe7 Re1 wins (white to play). `[C8 L430]`
- Lecture 431: Nxf6+ Nxf6 Rxf6 Qxf6 Re8+ Rxe8 Qxe8+ Bf8 Qxd7 wins (white to play). `[C8 L431]`
- Lecture 434: Bxh6 gxh6 Qxh6+ Bxh6 Rg7+ Kh8 Rxh6++ mates (white to play). `[C8 L434]`
- Lecture 435: Bxd7 Bxd7 Rxd7 Qxd7 Nf6+ gxf6 Rg1+ wins (white to play). `[C8 L435]`
- Lecture 436: Qxd4 Qxd4 Nf5 wins (white to play). `[C8 L436]`
- Lecture 439: Nxf3+ is the follow up. `[C8 L439]`
- Lecture 441: Qxd7 Rxd7 Re8+ Kh7 Rcc8 Rd8 Rexd8 wins (white to play). `[C8 L441]`
- Lecture 452: Rxg5+ hxg5 h6+ Kxh6 Qh8+ Rh7 Qxh7++ mates (white to play). `[C8 L452]`
- Lecture 454: Qxb7+ Kxb7 Bxd7+ Ka8 Rxb8+ Kxb8 Rb1+ Ka8 Bc6 mates (white to play). `[C8 L454]`
- Lecture 458: Qxf4 wins a piece (2.exf4 Rh1 mate) (black to play). `[C8 L458]`
- Lecture 460: Qxe4 Rxe4 Bxe4 Qe2 Rd1+ Qxd1 Nf2+ wins (black to play). `[C8 L460]`
- Lecture 463: Qxd5 Bxd5 (2.Qf3 Qxf3 3.Bxf3 Bxf3) Bxd5 and mates on h1 (black to play). `[C8 L463]`
- Lecture 464: Qxh7+ Kxh7 2.hxg7+ Bh5 3.g8=Q+ Rxg8 4.Rxh5++ mates (white to play). `[C8 L464]`
- Lecture 466: Bxh2 wins (2.Kxh2 Rh6+ 3.gxh6 Rh5++) (black to play). `[C8 L466]`
- Lecture 468: Rxg7 Kxg7 2.Qg4+ (2...Kh8 3.Bxf6+ Bxf6 4.Qh5) wins (white to play). `[C8 L468]`
- Lecture 469: Rxg5+ Nxg5 2.Ng3+ Ke5 3.f4++ mates (white to play). `[C8 L469]`
- Lecture 471: Qxf7+ Bxf7 2.Rfxf7+ Kxg6 3.Rg7+ Kh5 4.Rxh7+ Kg6 5.Rcg7++ mates (white to play). `[C8 L471]`

## [U138](../../unified-course/lessons/part-07/U138-calc-sacrifice-lock.md) Sacrifices that lock, drag and open: the queen and rook offers

- Lecture 67: Several checks existed. Two were dropped fast, because they gained nothing. `[C8 L67]`
- Lecture 124: The rook capture on f7 was played, and the king had to take. `[C8 L124]`
- Lecture 176: The checks were listed: the pawn check on e6, the queen check on g6 and the rook capture on g7. `[C8 L176]`
- Lecture 181: There were no checks. The one capture, the queen capture on d6, gave no spice that could be used. `[C8 L181]`
- Lecture 186: There were six checks, and one more that looked crazy: the rook check on h6. `[C8 L186]`
- Lecture 227: Two checks were listed: the queen capture on h7 and the queen check on g7. `[C8 L227]`
- Lecture 231: The rook check on f8 was different. The enemy rook could not take it, so the king had to leave. `[C8 L231]`
- Lecture 248: The second bishop check was mate. The transcript calls the first move the maker of the weakness. `[C8 L248]`
- Lecture 250: The queen was also looking at the square g2, so the order of the checks mattered. `[C8 L250]`
- Lecture 257: Three checks were on the board: the queen check on b7, the queen check on a8 and the queen capture on c7. `[C8 L257]`
- Lecture 271: A piece can restrain your queen's access to a square. `[C8 L271]`
- Lecture 281: When many queen checks exist, test the one that liberates a piece. `[C8 L281]`
- Lecture 432: Qxh7+ Kxh7 Rh3+ Nh4 Rxh4+ Kg6 Rh6+ Kg5 f4+ Kxg4 Ne3++ mates (white to play). `[C8 L432]`

## [U139](../../unified-course/lessons/part-07/U139-calc-moves.md) Drill bank C: positions opened by a quiet piece move

- Lecture 309: Qb8+ forces Kxb8 or Kd8. Kxb8 loses to c7#. Kd8 loses to Qxd6+ (more material). `[C8 L309]`
- Lecture 311: Nd5 is a major threat: exd5 Bxf6 threatens Bxe7 and Qh7 mate. `[C8 L311]`
- Lecture 315: Rh6+ gxh6 Qxh6+ Kf5 Qg5+ (or Rh5+ Kg4 Rg5+ Qxg5 Qxg5#) wins. `[C8 L315]`
- Lecture 320: Rh8+ Kxh8 Qd8+ Kh7 Qxh4+ mates. Rh8+ vacates the h8 square (square vacation spice). `[C8 L320]`
- Lecture 358: Qf2 f6 (f5 Qh4 Kf7 Rxf5+ exf5 Re7+ Kg6 Qg5++) Re3 wins. `[C8 L358]`
- Lecture 360: Qe2 Nf6 Nc6+ wins the queen. Qe2 is a quiet move (not a check). `[C8 L360]`
- Lecture 361: b6 axb6 c6 bxc6 a6 creates a pass pawn. The king is too slow to catch the pawn. `[C8 L361]`
- Lecture 364: g5 Be3 g4 wins a piece (black to play). g5 is a pawn move that attacks the bishop. `[C8 L364]`
- Lecture 372: Qxd8+ Kxd8 O-O-O+ wins material. Qxd8+ is a check that creates a weakness. `[C8 L372]`
- Lecture 374: Nc3 saves the knight (black to play). Rb1++ is the follow up. `[C8 L374]`
- Lecture 393: Rd1+ Kh2 Qh3+ Kxh3 Rh1+ mates (black to play). Use it: A check can create a weakness of the last move (d1). `[C8 L393]`
- Lecture 399: f5 traps the bishop (2.Rg3). Tips: The bishop is trapped; Rg3 follows. `[C8 L399]`
- Lecture 401: Re8 Qxe8 Qxf6+ Kg8 Bh6 wins. `[C8 L401]`
- Lecture 403: Rc7 Qxc7 Qxe6+ Ke8 Qf7+ Kd7 Be6+ Kc6 Rc1+ Kb7 Rxc7+ Kxc7 Qxe7+ wins. `[C8 L403]`
- Lecture 419: Bh6 Nxe5 Bxg7+ Kg8 Bxe5+ Bg5 Rxg5++ mates. `[C8 L419]`
- Lecture 424: d6 Bxd6 Nf5 wins (white to play). `[C8 L424]`
- Lecture 427: Qf6 Qxf6 Re8++ mates (white to play). `[C8 L427]`
- Lecture 429: Be7 Qxh8 Bh4++ mates (black to play). `[C8 L429]`
- Lecture 433: Be4 Qxb3 cxb3 e3 b2 wins material (black to play). `[C8 L433]`
- Lecture 438: Qa8+ Kh7 Rxg7+ Rxg7 Nf6 mates (white to play). `[C8 L438]`
- Lecture 440: Nf4 Rxg6 Bg2+ Rxg2 fxg2+ Kg1 Ne2+ Kxg2 Nxd4 wins material (black to play). `[C8 L440]`
- Lecture 442: Rd8+ wins (1...Rxd8 Qxa1 or 1...Nxd8 Qf8+ Rg8 Qxg8 mate) (white to play). `[C8 L442]`
- Lecture 443: Qd2 Qxd2 Rxf1+ wins (3.Kg2 Rg1 mate) (black to play). `[C8 L443]`
- Lecture 445: Qg7+ Nxg7 Nh6++ mates (white to play). `[C8 L445]`
- Lecture 446: Ng5 Bxh2 Rxh7+ Qxh7 Nxf7++ mates (white to play). `[C8 L446]`
- Lecture 447: Rd8 Rxd8 Rxc7 wins a piece (white to play). `[C8 L447]`
- Lecture 448: Qf6 Bg3 e4 wins a piece (black to play). `[C8 L448]`
- Lecture 449: Be1 wins more material (black to play). `[C8 L449]`
- Lecture 450: Qe8+ Rxe8 Bd5+ wins (a pawn queens) (white to play). `[C8 L450]`
- Lecture 451: Bd5 wins the queen or mates (1...Rxf2 2.Qg8++) (white to play). `[C8 L451]`
- Lecture 453: Nf5+ gxf5 Qg8+ wins (2...Kf6 3.Rh6 mate) (white to play). `[C8 L453]`
- Lecture 455: Bg8 wins (threatening Qh7 mate and Rxd8) (white to play). `[C8 L455]`
- Lecture 459: Re8+ Nf8 Nh6+ Qxh6 Rxf8+ Kxf8 Qd8 mates (white to play). `[C8 L459]`
- Lecture 461: e6 Qxb2 exf7+ Kxf7 Qg6+ Kf8 Qxe8# mates (white to play). `[C8 L461]`
- Lecture 462: Rd7+ Kxf6 Qh4+ g5 Qh6+ Ke5 Qg7++ mates (white to play). `[C8 L462]`
- Lecture 467: Tips: Qf6 wins (threatening Qf8 mate). `[C8 L467]`
- Lecture 470: Ra8 Rxa8 2.Qxf7+ Kh8 3.Ne8 (threatening Qxg7#) wins (white to play). `[C8 L470]`

## [U228](../../unified-course/lessons/part-13/U228-three-rooms.md) The three rooms method: a whole-game frame from 100 to 2200

- THE GAME HAS THREE ROOMS AND ONE TOOL. Room one is the opening, room two the middle game, room three the end game. `[C7 L1, C7 RA]`
- ROOM ONE HAS FOUR OBJECTIVES: win the development race, mine the center, secure the king, connect the rooks. `[C7 L1, C7 RA]`
- ROOM TWO HAS SIX OBJECTIVES: create focal squares, mine unprotected pieces, mind the pawn structure, drive away intruders, infiltrate with the rooks, and identify key moments. `[C7 L1]`
- ROOM THREE HAS FOUR OBJECTIVES: activate the king with the 10-point rule, activate pieces by value, restrict the enemy king, simplify with purpose. `[C7 L1]`
- EVERY MOVE OF THE COURSE FALLS INSIDE ONE OF THESE OBJECTIVES. `[C7 L1, C7 RA]`
- Change room by condition, not by move number. The condition for room two is a lead in development and a safe king. `[C7 RA]`
- THE TRACKER IS A LIST OF THE OBJECTIVES OF EACH ROOM, one line each, and one mark per line: automatic, or not yet. `[C7 L7]`
- THE BEST EVIDENCE IS YOUR OWN LOSSES. Open the game you lost and name the objective you skipped; in the stream both losses carried the same name: verify before you let go. `[C7 L7]`
- Opening, before every move: bring out a new piece; count both sides; never move a pawn without a reason; castle as soon as the path is clear; never attack from behind in development; check whether your capture develops his piece; ask "which piece can I improve" when you do not know what to play. `[C7 RF]`
- Middle game, before every move: name the focal square; count attackers and defenders; list the loose pieces of both sides; check for an intruder in your camp; put the idle rook on an open file; look at his checks before your quiet move; never trade while you are the attacker; verify before you capture. `[C7 RF]`
- End game, before every move: count his attacking points against 10; activate the rook, then the king, then the minor piece; cut his king off before you push; put the rook behind the passed pawn; keep your king on the other color from his bishop; check for stalemate; trade only into endings you can win. `[C7 RF]`
- Piece placement cues: two pieces separated by one file are a pawn fork cue (look at the square in the middle and at the pawn that can reach it). `[C7 RG]`
- Bishops: the bishop's graveyard: when an enemy bishop can be buried behind a pawn chain on b3 or b6, it stops working for the rest of the game, so do not break the chain that buries it. `[C7 RG]`
- Tactics: the Greek gift (Bxh7+) needs four conditions: a bishop on the b1-h7 diagonal, a queen ready to follow, a knight that can join, and no defender of h7 that can recapture safely. `[C7 RG]`
- Pawns and space: weak pawns are a plan: an isolated, doubled or backward pawn is a target for a focal square, and a passed pawn is a plan of its own. `[C7 RG]`
- Judgement and psychology: attacking is easier than defending; when the position is unclear, choose the side that gives the checks. `[C7 RG]`

## [U229](../../unified-course/lessons/part-13/U229-thinking-system.md) The thinking system: one order for every move

- NEVER PLAY FOR HIS MISTAKE. A move that only works if he misses the best reply is not a good move, it is a bet. `[C1 L34]`
- A WEAKNESS IS ONLY A WEAKNESS IF HE CAN USE IT. A pawn is weak if he can actually take it; a square is weak if he can actually occupy it with a piece that does something there. `[C1 L34]`
- AND NO PRINCIPLE APPLIES 100% OF THE TIME. Every rule in this course carries an unspoken "unless": avoid advancing the king's pawns UNLESS you have a reason; put rooks on open files UNLESS the file is not where the game is. `[C1 L34]`
- LOCK AN EVALUATION AND REUSE IT: recalculating the same position twice is how a clock disappears (L43). `[C1 L34]`
- ASYMMETRICAL MOBILISATION: against a prepared opponent, accept a small static concession (a slightly worse structure, one tempo, an unusual pawn move) to step out of his lines. `[C1 L34]`
- USE THREE QUESTIONS ON EVERY MOVE. Question one: can I target the enemy king? `[C12 L60]`
- A king without a guard is question one answered: count the squares around it and the pieces that can reach them; if a mate in one exists, the whole position is about that. `[C12 L60, C12 L61]`
- When the first two answers are weak (or no), question three still works. `[C12 L60, C12 L61]`
- LIST YOUR RESOURCES BEFORE YOUR MOVES. Name the checks, the captures, the pins, the discoveries and the pieces that stand badly. `[C12 L61]`
- Two parts make a player: knowledge and the thinking process. `[C9 L1]`
- A book counts as good only when your play gets better after it; ask that question about every book you finish. `[C9 L1]`
- The eight lessons give the parts of one method. This section puts them in the order you use them: before the game, during the game, after the game. `[C9 S1]`
- THE SYSTEM, STEP BY STEP: Before the game. Body and nerves (L7): sleep, food, light exercise, rest in the last days; write two or three goals for the game. `[C9 S1]`
- During the game. After every opponent move (L5, L6), ask one question: what is the idea of this move, and what does he threaten next? `[C9 S1]`
- After the game. Analyze the game without an engine, then with it (L8, P10); write one conclusion: the step of this system you skipped. `[C9 S1]`
- THE CARD FOR THE BOARD: Before the move, say these lines in this order: his idea and his threat; the principle: attack, least active piece, maximum activity; the candidates: attacking moves, then every piece; the forcing line: check, capture, attack; the end of the line and its word; his best answer to my move. `[C9 S1]`
- THE SYSTEM OF THE COURSE: The system: after every opponent move, and again before you move, ask: what is the idea of his last move, and what will he do next? `[C9 P9]`

## [U230](../../unified-course/lessons/part-13/U230-principle-collide.md) When two principles collide: which one wins

- RULES ARE SHORTCUTS, NOT LAWS, and they have an order: tactics first, then king safety and his attack map, then the clock, then the initiative, then the endgame verdict, and only then the static principles (L34, L35). `[C1 L121]`
- THE TWELVE REAL EXCEPTIONS, one list: bishop before knight when it pins; the same piece twice when it is attacked; the queen out early when it takes something free; castling later when the queens are off; a pawn push in front of your king for luft; doubled pawns for a file or the bishop pair; no trade into a drawn ending; the rook not behind the passer in the Vancura and Philidor defences; no prophylaxis when your ... `[C1 L121]`
- THE COLLISIONS THAT ACTUALLY HAPPEN: develop against win material; castle against keep the king in the centre; trade when ahead against avoid the drawn ending; structure against activity; prophylaxis against your own attack; worst piece against the urgent break; the pawn shield against luft; the rook behind the passer against the Vancura; deep search against the clock (L23, L28, L74, L92). `[C1 L121]`
- THE PHASE-5 BREAKS, THE ONES THAT NEED A LINE: an early g4/h4 storm against a fianchettoed king, and rook development delayed to keep the tension. `[C1 L121]`
- MATCH THE MODE TO THE SCORE. Clearly better: convert, strip his counterplay, no adventures. `[C1 L121]`
- DO NOT BREAK A RULE BY FEELING. Early on the rules are followed; later they are broken only with a concrete line or a concrete compensation you can name (L34). `[C1 L121]`

## [U231](../../unified-course/lessons/part-13/U231-clock.md) The clock: practical decisions and time trouble

- At fast time controls the clock is a resource. Play the move that needs a precise reply, not the prettiest evaluation; in rapid and blitz, pick the move that needs a precise reply, not the one with the nicest evaluation. `[C2 L50]`
- Slow games allow depth: more moves, more patterns, better quality. `[C8 L25]`
- When you are winning, keep it simple; when you are losing, make it complicated. `[C8 L25]`
- Two checks existed, and the first one already won: the knight check on f2 left the rook pinned and the position won. `[C8 L149]`
- So a winning move is not the end: a winning position is not the end of the search. `[C8 L149]`
