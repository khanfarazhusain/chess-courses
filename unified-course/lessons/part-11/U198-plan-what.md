# U198 · What a plan is: the count of what each side can exploit

*Part 11: Middlegame planning*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U011](../part-01/U011-castling.md) Castling, [U021](../part-03/U021-imbalances.md) Material imbalances: minor pieces against rook, queen and more, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](../part-04/U026-what-tactic.md) What a tactic is, and why tactics decide games, [U040](../part-04/U040-deflection.md) Deflection: force the defender off its duty, [U054](../part-04/U054-quiet-move.md) The quiet move: no check, no capture, no mercy, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U098](../part-06/U098-opening-order.md) The order in your head: king safety, then the centre, then development, [U100](../part-06/U100-centre.md) The centre: occupy it or control it from a distance, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U107](../part-06/U107-king-centre-punish.md) When he does not castle: keep his king in the centre and hunt it, [U110](../part-06/U110-gambits.md) Gambits: pawns for development and open lines, [U116](../part-07/U116-calc-eval-one.md) Calculation and evaluation are one skill, [U130](../part-07/U130-targets-first.md) Targets before moves; dream the final position first, [U140](../part-08/U140-well-placed.md) The well-placed piece: five tests, and good and bad pieces, [U142](../part-08/U142-outposts.md) Outposts: the knight's permanent home, [U144](../part-08/U144-bishop-pair.md) The bishop pair, and how to play against it, [U145](../part-08/U145-bad-bishop.md) Good and bad bishops: the bishop rule, [U148](../part-08/U148-rook-files.md) Rooks on open and semi-open files; batteries; doubling, [U152](../part-08/U152-space.md) Space: count the squares in his half; more space keep pieces, [U155](../part-08/U155-weakness-create.md) Weaknesses: only exploitable ones count, and how to create them, [U159](../part-08/U159-positional-sac.md) Positional sacrifices and positional gambits, [U160](../part-08/U160-initiative.md) The initiative and tempo, [U161](../part-09/U161-pawn-structure.md) Pawn structure: the backbone, [U165](../part-09/U165-doubled-pawns.md) Doubled pawns, [U168](../part-09/U168-passed-pawns.md) Passed pawns: push them, stop them, blockade them, [U170](../part-09/U170-majorities.md) Pawn majorities and the minority attack, [U171](../part-09/U171-pawn-chains.md) Pawn chains: play in the direction of the chain, [U172](../part-09/U172-pawn-breaks.md) Pawn breaks: name the break you can play, [U174](../part-09/U174-struct-maroczy.md) The Maroczy bind and other binds, [U181](../part-10/U181-attack-prepare.md) Preparing the attack: weaknesses, pieces and the centre, [U191](../part-10/U191-opposite-castling.md) Opposite-side castling: whose attack comes first

**Merges 12 source lessons:** C6 L1 *The Plan Is The Count Of What Each Side Can Exploit*; C6 L2 *Stable Positions First, Then The Plan*; C6 L3 *Plan Only Where The Position Is Quiet Enough*; C6 L4 *Each Move Serves One Direction*; C6 L8 *Match The Plan To The Clock*; C6 L9 *The Plan Loop: Evaluate, Plan, Judge, Execute*; C6 L10 *Learn Plans By Theme*; C6 L35 *Repeat The Plan That Worked Before*; C6 L39 *Find The Plan In The Wreckage*; C6 L75 *Build The Plan From The Opening Imbalance*; C6 L82 *Plan Long When The Structure Is Fixed*; C9 L3 *Play The Plan, And Correct It When The Position Changes*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## A plan is a count (course 6, lecture 1)

1. A plan is a count: ask what each side can attack, and how many pieces each side can bring to it. A target needs a name and a square: "Attack the king" is not a plan until you say which square you will take. He has a plan too: count his targets before you count your own. Plans change when the count changes: recount after every trade. `[C6 L1]`
2. The pawn chain shows the wing: your pawns point at the side where you have more space. A closed centre makes both wings safe to open; that is when plans start. `[C6 L1]`
3. Procedure: count the pawns and the pieces on each wing; name one target for each side; choose the wing where you have more pieces than he has defenders; make the pawn move that opens that wing; recount after the trades, and change the plan if the count changed. Game moves: 12.a4 meets 12...b4 and closes the queenside, the plan moves to the centre; 13.Ne4 trades the knight that holds the centre; 18.Nb3 and 20.Nc5 put the knight on the square the pawns left; 46.d7 and 47.Nxd7 turn two passed pawns into a queen. `[C6 L1]`
4. Use it when the centre is closed and both sides have time; when you have more pieces on one wing than he has there; when his best piece is tied to the defence of one pawn. Limit: a count is only a plan when the pieces can reach the wing; if his counter in the centre is faster than your build-up, the count on the wing means nothing, and the first plan must be to make the centre safe. `[C6 L1]`

## Stability first (course 6, lectures 2 and 3)

5. Deep planning works only where the number of variables is small, so make the position stable before you make the plan (L2). A plan works only when the position is stable enough to hold it, and in a volatile position calculation decides instead (L3). A position is stable when its pawn structure is fixed, its centre is closed, or a bind takes one square away from the opponent for good (L2). Stability comes first: a bind or a closed centre takes the opponent's choices away before the plan begins (L3). Fewer variables means fewer ways to go wrong, so the positional player removes the opponent's pawn breaks before he builds anything (L3). `[C6 L2, C6 L3]`
6. The opening decides which differences you inherit and how stable the play will be, so an opening with a fixed structure is easier to plan in. A prepared system makes the plan repeat, so the same plan scores in game after game. Attack the wing where your pawns point, and keep your king on the wing where you have moved fewest pawns. A sacrificed pawn is sound when his extra pawn has no safe square to advance to and no file to open (L2). `[C6 L2]`
7. Even in a stable position, keep the plan to two or three moves. If making the plan feels forced or joyless, the position is telling you that it wants calculation. The opponent's counterplay must be counted in the plan: a plan that ignores his break loses even when it wins material (L3). `[C6 L3]`
8. Procedure (L2): before move ten, look at the pawn skeleton and decide whether it will stay fixed or open up; if it will stay fixed, name the plan you have for this structure before you choose a move; put your king on the wing your pawns protect; give a pawn only when you can name the file or diagonal that it buys; look at his fastest plan, then play the move that serves your own; when the structure opens, drop the plan and calculate. Procedure (L3): count the pawn breaks each side can still make; take his break away with a pawn move or a piece before you do anything else; fix your own pawns so that your plan has a target that cannot run; write the plan as three moves at most; after each of his moves, look for a new break and a new target. `[C6 L2, C6 L3]`
9. Tips (L2): in the Semi-Slav, 5.Bg5 dxc4 6.e4 b5 gives White a pawn; Black gets the long diagonal, the b-file and a quick queenside castle. Two pawns that cannot advance are worth less than one pawn that can. Opposite-side castling turns the game into a race, so count moves, not pawns. A bind on one square is worth more than a plan on three files. Tips (L3): pawns on f5 and d5 stop e3-e4 for the rest of the game; that is a bind, not a pawn move. Moving one piece to a better square is a plan of its own: the knight goes d7-d6-f7-e6 in this game. Fun is a signal: planning that feels easy usually means the position suits planning. A target that cannot move is worth more than a target that can run. `[C6 L2, C6 L3]`
10. Use it (L2): when you choose a defence, choose one whose pawn structure you already know, so the plan is ready before the game; when you give a pawn, name the file or diagonal it buys, if you cannot name one, keep the pawn; when the kings stand on opposite wings, push the pawns in front of his king before you defend on your own wing; when his extra pawn can advance and be supported, do not give the pawn. Use it (L3): when he has one pawn break left, spend a move on it before you continue; when the plan feels joyless, switch to forcing moves and calculate; when you have fixed his pawns, attack the pawn that cannot move; when his pieces have no square, do not trade, keep the bind. `[C6 L2, C6 L3]`
11. Limits: this advice (L2) fails when the extra pawn can march; a gambit pawn is sound only while his pawn is blocked or isolated; if his pawn can advance with support, the sacrifice is simply a lost pawn, and the attack must be fast or not at all. Making a position stable (L3) costs a tempo, and in a sharp position you do not have that tempo; a quiet bind move in an open Sicilian hands the initiative to the opponent, and the plan never gets the time it needs. `[C6 L2, C6 L3]`

## Plans add advantages and restrict counterplay (course 6, lecture 4)

12. A plan adds one advantage to the next, so every move in it must serve the same direction. A two-against-one pawn majority is a difference worth keeping, and the recapture that keeps both pawns is the correct one. Restricting his counterplay matters more than your own plan: of two plans the one that limits the other side more wins. A concession by the opponent starts a new plan, so name the square he weakened before you choose your next move. Tactics serve the plan: a deflection or a check is worth playing when it opens the file or the square the plan already needs. A plan saves energy, because it turns each choice into one question. `[C6 L4]`
13. Procedure: name the difference you own, in pawns or in squares; take back with the pawn that keeps the difference; put both rooks on the file that leads to his weakest pawn; when he concedes a square, name it, then switch the plan to it; use the tactic at the moment it opens the file you already chose. Tips: a majority of two against one gives a passed pawn only while both pawns stay on the board; doubling rooks costs one tempo and takes a file, do it before the tactics start; a queen check that makes a passed pawn is part of the plan, not a detour; write the plan on the score sheet in three words, if you cannot, it is not a plan yet. `[C6 L4]`
14. Use it: when you have more pawns on one wing, take back toward that wing; when his pawn move leaves a weak pawn, name it before your next move; when you can double rooks on an open file, do it before you calculate; when your plan needs one file, spend the tactic on that file only. Limit: a pawn majority is worth nothing when his pieces stand on the file in front of it and your king is open; in that case the majority waits, and the plan belongs on the wing where your pieces already work. `[C6 L4]`

## The clock sets the size of the plan (course 6, lecture 8)

15. The shorter the clock, the simpler the plan, because a plan you cannot finish in time is a loss on time. In bullet the plan comes from your own library of patterns, and there is no time to invent one. In blitz one purposeful positional move is the unit of planning, and a three-move mini plan is usually too long. In rapid a two- or three-move plan works, but each move is checked for tactics before it is played. In classical a full plan is possible, because the clock allows a full evaluation of the differences. Deep planning moves from the game to the post-mortem at fast controls: there you repair the opening and fix the plan for the next game. `[C6 L8]`
16. Procedure: before the game, name the pattern you will use in this opening; look at the clock, then choose the size of the plan: one move, three moves, or a full plan; look at the pawn structure, a fixed structure holds a plan longer, whatever the clock says; in bullet and blitz, play the pattern move and save the new idea for the post-mortem; after the game, find one opening error and one plan error, and repair one of the two. Tips: the bullet game in Example 1 took about twelve seconds for White, and every move came from a plan played many times before; to practise planning, play longer games, or choose d4 systems such as the London and the Colle, which give fixed structures; a plan that checkmates is worth more than a plan that wins a pawn, because mate ends the game; a closed position is easier to plan in at any speed, because it offers fewer moves to choose from. `[C6 L8]`
17. Use it: when the clock is under three minutes, use a plan you already know; when the plan needs three moves, play rapid or classical; when the post-mortem starts, repair the opening first; when you want to learn a new plan, play it in a long game first. Limit: the clock is not the only limit. A closed position offers few choices, so even a blitz game can carry a three-move plan. The structure sets the second limit, and a short clock on a quiet board costs less than a short clock on a sharp one. `[C6 L8]`

## The evaluation loop (course 6, lecture 9)

18. Every plan starts with an evaluation of four items: material, piece activity, king safety and pawn structure. The evaluation names one favourable difference for each side, and those two differences are the raw material of both plans. The loop is: evaluate, make a mini plan, judge counterplay, execute with calculation, then evaluate again when the position changes. A weakness is hidden when no enemy unit can attack it, so doubled pawns that cannot be reached are accepted, not repaired. Preventing counterplay can serve the plan better than taking a pawn, and a quiet move that keeps a file is often the correct move. Every plan move is checked for checks, captures and mate threats before it is played, because a plan that ignores a check fails. `[C6 L9]`
19. Procedure: evaluate material, piece activity, king safety and pawn structure; name the difference that favours White and the difference that favours Black; choose one strength to use or one weakness to hide, in three moves; judge his counterplay: prevent it, or permit it when it is harmless; calculate the forcing moves of the move you chose; after his reply, evaluate again and start a new mini plan. Tips: the doubled pawns here were forced, 9...Bxc3 was the answer to Qe4, and the pawns were never attacked in the rest of the game; the centre is not fixed for ever, once Black closed it, d5 became the difference to play on; a bishop without a counterpart is a difference you can use for ten moves; name the plan in one sentence before the move, or the move is not planned. `[C6 L9]`
20. Use it: when the position changes, run the loop again before your next move; when you can win a pawn or remove counterplay, remove the counterplay; when his counterplay is harmless, allow it and keep your plan; when either side has a check, calculate it before you choose. Limit: the loop costs time, and it is the wrong tool in a sharp position: there the evaluation changes with every move, so calculation runs first. In the bullet game of L8 the loop was replaced by a pattern that had been checked long before, which is the other way to save time. `[C6 L9]`

## Learning by theme and model games (course 6, lecture 10)

21. Learning by theme turns scattered knowledge into one list of patterns, and a pattern is faster to recall than a rule. The themes are studied from static to dynamic, so each pattern is met in a fixed structure before it is met in a sharp one. A model game is the source of a plan, because a plan seen in a game is easier to repeat than a plan read in a list. A game that many players collect and study is a good model game, because a wide audience has already found it instructive. `[C6 L10]`
22. Procedure: take one theme at a time; find one game that shows the theme, and play its main line to the end; write the difference and the plan in one sentence; keep the sentence on your theme list, and read the list before your next game. Tips: Botvinnik is the model of this course because his plans can be explained in one sentence; a theme you cannot state in one sentence is not learned yet; one theme can be met in many openings, so the same sentence serves five different games; a theme with no example from your own games needs a model game. `[C6 L10]`
23. Use it: when you meet a new opening, ask which theme of your list it belongs to; when you study a game, write the theme before the moves; when two themes meet in one position, let the evaluation choose the plan; when a plan fails, check whether the theme or the execution was wrong. Limit: a theme list fails when one position holds two themes at once; then the list offers two plans and no order, and only the evaluation of the imbalances can say which one wins the tempo. `[C6 L10]`

## Repeating a tested plan: f4-f5 against f7 (course 6, lecture 35)

24. Botvinnik met this position before and won with the same plan: a plan you have tested is a plan you can trust. The opening gives the same imbalances every time: doubled f-pawns and the bishop pair for Black, the e-file and activity for White. Favourable exchanges are the plan: trade the pieces that help him and keep the pieces that help you. A plan needs a lever; here it is f4-f5, which opens the bishop on b3 against f7. One move can kill the lever: the lecture says ...Ne3 with ...h6 and ...Rc8 would have held; ...Ne8 let f5 come. When the lever opens the position, switch to tactics: check the checks and the captures before you count the pawns. `[C6 L35]`
25. Procedure: name the structure and the plan you used in it before; take on c4 and keep the e-file; trade the pieces that help him and keep the bishop on b3; play f4 and f5 to open the diagonal to f7; when the position opens, look for checks and captures first. Game moves: 7.Bxc4 Nxf4 8.exf4 Bd6 9.g3 O-O 10.O-O is the plan of L34 again; the lecture calls 14.a3 a slight inaccuracy, it does not help the exchanges; 18.Qxe5 was played, the lecture says 18.fxe5 was better; 20...Ne8 was the losing move, the lecture gives ...Ne3, ...h6 and ...Rc8 as the way to stop f5; 24.fxe6 Bxb3 25.e7+ wins the exchange. `[C6 L35]`
26. Use it: when you meet a structure you have played before; when your bishop has a diagonal to his king's pawn; when his knight is the only piece that can stop your lever. Limit: a repeated plan is not a copy; if his pieces already stand on the squares that stopped the lever last time, the plan fails, and the first job is the move that changes the structure. `[C6 L35]`

## Wrecked pawns, active pieces (course 6, lecture 39)

27. White's structure is wrecked on both wings: doubled c-pawns and doubled g-pawns. The pieces are good, so the structure is not the plan. 7...Bxc3+ 8.bxc3 costs White the dark bishop; the lecture asks what the compensation is: the open h file and the active pieces. 11...Nxg3 12.hxg3 opens the h file for the rook (12.hxg3 opens the h file for the rook on h1), and the doubled g-pawns then make g4 and g5 possible. 14.Kf2 keeps the rook on h1 and prepares f4; castling would waste the file. 14...Nf8 kept the king in the centre; the lecture says castling held the game, and a king in the centre is a target on the diagonals. 15.c5 opens the bishop for a check (15.c5 dxc5 16.Bb5+ wins a tempo on the king); the plan changes from the h file to the king in the centre. 19.Nxh6 and 20.g4 use the doubled g-pawns for space; 31.Rxf7 and 32.g6 make the passed pawn. `[C6 L39]`
28. Procedure: count the perks of the wrecked structure: the file, the bishop, the space; keep the rook on the file that the pawn moves opened; make the pawn moves that gain space on that wing; when his king stays in the centre, open a diagonal with a pawn break; use the checks to win material. Use it when your pawns are doubled on both wings but your pieces are active; when a pawn move has opened a file for your rook; when his king stays in the centre. Limit: wreckage is not a plan by itself; if the open file leads to nothing and the doubled pawns cannot advance, the structure is just bad. The lecture's note on 14...Nf8 shows the other side: a king in the centre is a target only when you can open a line to it. `[C6 L39]`

## A bishop without a counterpart (course 6, lecture 75)

29. 6...Be6 offers a trade of the c4 bishop, and 7.d4 refuses to defend it (7.d4 is the move; defending c4 gives nothing). 7...Bxc4 8.d5 wins the bishop for a pawn and gives White the light-square bishop without a counterpart. 9.Qa4+ and 11.Qxb5+ pick up b7 with check. 15...c5 and 16...Nxc6 give Black a knight on d4, but that knight needs the pawn on e5. 20.f4 and 21.f5 attack the support, and 21...f6 then weakens the diagonal (21...f6 stops f6 by White and weakens e6 and g6). 23.Qd1 starts the second plan: fight on the light squares instead of trading the bad bishop; 25.Qg4 puts the queen on the light squares his bishop cannot cover. 32.Rxf5 gives the exchange, and Black resigned after 40.Rf7+ (40.Rf7+ wins the rook on g8 after 40...Rg7). `[C6 L75]`
30. Procedure: look at his offer of a bishop trade and ask what a pawn break does; take the bishop and let the pawn go; collect the pawns with check; find the pawn that supports his strong knight and attack it; keep your bad bishop while it guards your king, and play on the other colour. Use it when the opening gives you a bishop and his bishop is gone; when his central knight needs a pawn that you can attack; when a rook trade leaves you with a bishop and a pawn for a rook. Limit: the plan fails if the extra bishop has no target; if his king is safe and every light square is covered by a knight, the bishop without a counterpart is only equal, and the pawn you gave is a real pawn. `[C6 L75]`

## A long plan in a fixed structure (course 6, lecture 82)

31. 16...f5 fixes the pawn structure, and the lecture says a fixed structure makes long plans possible (16...f5 is the move that makes the long plan possible; 16...e5 kept the structure flexible). 18...e4 makes the structure fixed for the rest of the game. 20.Nc5 and 21.Bc4 shut the bishop on b7 in and put the knight on the outpost. 22.Qe2 and 24.g3 stop the f4 break before it starts (24.g3 stops f4 for good). 25.Rc2 and 26.Rfc1 double the rooks on the c-file that leads to c6. 27.Nxe4 wins on the loose pieces: after 27...Rxc2 28.Qxc2 Black must answer the threat to c6 (27.Nxe4 works because c6 has no defender). 28...Bd7 29.Nc5 and 30.Qb3 keep the extra pawns and leave the bishop on b7 passive. The lecture calls this game close to Alekhine-Yates: a clear plan first, then the tactic. `[C6 L82]`
32. Procedure: look at his pawn breaks before you choose a plan; fix the structure so that the plan lasts; shut his bishop in with pawns and a knight; stop his freeing break with a small pawn move; double the rooks on the file that leads to his weak pawn. Use it when his structure has become fixed and slow; when his bishop has one diagonal and your knight can sit in front of it; when his freeing pawn break can be stopped with one move. Limit: a long plan needs his structure to stay fixed; if he can still play e5 or f5 in one move, the plan changes under your feet, and his flexible pawns are worth more than your good knight. `[C6 L82]`

## Plan moves in order (course 9, lecture 3)

33. After the opening tasks, play the plan. The first plan move is the move that improves the least active piece, and the others follow the same order. Only two things are stable in a position: the material and the pawn structure. When one of them changes, the plan needs a correction. An attacking move is the best kind of move: it improves your pieces and forces the opponent back. Try the attacking moves first in any position. Among the attacking moves, take the most aggressive one that survives a short forcing check. An attacking move that loses material is not an attacking move. A pawn move that covers one square leaves another square weaker. The g6 move covers f5 and leaves f6 and h6 without a pawn, so those squares become the new objects of the attack. `[C9 L3]`
34. In the endgame the pawn structure decides the plan. There are two plans: advance your passed pawns, or attack the opponent's weak pawns. In the endgame the king belongs in the center and the pieces go forward. The side that is active pushes the pawns. `[C9 L3]`
35. Procedure: name the least active piece and move it toward its best square; after every opponent pawn move or capture, say what changed in the material and in the pawn structure; if a stable factor changed, write the new weak objects and the new routes for your pieces; list the attacking moves, then check the forcing reply to each one; in the endgame, name the passed pawn you can make and the weak pawn you can attack; bring the king forward to the center and the rook forward to the pawns. Tips: a move is aggressive only if it stays on the board after the reply; write the new weak squares down after every pawn move, memory is not enough; in the endgame, count the pawns on each wing before you choose the plan; push the pawns on the side where your king and rook already stand. `[C9 L3]`
36. Use it: you have several logical plan moves, play the least active piece first; the opponent makes a pawn move, name the squares it stopped covering and rewrite the plan; you reach a rook endgame, count the pawn majority and name the file of the passed pawn; you think the plan is finished, check the material and the pawn structure again. Limit: attacking first fails when no attacking move is safe. In the first example White had two attacking moves, 17.Nd5 and 17.Qf3. 17.Nd5 loses a pawn to 17...Nxd5 18.Rxd5 Qxc2, so the safer attack was correct. When no attacking move survives, a quiet improving move is the right choice. `[C9 L3]`

## Examples

### Example 1 · the count on the queenside `[C6 L1]`

```text
  Position:  Botvinnik-Kagan, Leningrad 1926, after 11...a6. White has the
             king on g1, the queen on d1, the rooks on c1 and f1, the bishops
             on d3 and g5, the knights on c3 and f3, and pawns on a2, b2, d4,
             e3, f2, g2 and h2. Black has the king on g8, the queen on d8,
             the rooks on a8 and f8, the bishops on b7 and e7, the knights on
             d7 and f6, and pawns on a6, b5, c6, e6, f7, g7 and h7. White to
             move.
  Line:      12.a4 b4 13.Ne4 Nxe4 14.Bxe7 Qxe7 15.Bxe4.
  Idea:      White counts the queenside first: the a pawn and the rook on
             c1. The move a4 fixes the pawns there, and the plan turns to
             the centre, where the bishop on d3 can work.
  Source:    "middlegame planning games.pgn", game 4, moves as in the file.
```

### Example 2 · two passed pawns `[C6 L1]`

```text
  Position:  Botvinnik-Kagan, after 45...Ra2. White has the king on h1, the
             queen on e3, the rook on c1, the knight on c5, and pawns on d6,
             e7, f3, g3 and h2. Black has the king on h8, the queen on e8,
             the rook on a2, the bishop on h3, and pawns on g7 and h5. White
             to move.
  Line:      46.d7 Bxd7 47.Nxd7 Qxd7 48.e8=Q+.
  Idea:      The count is now two passed pawns against one bishop. White
             gives the knight for the bishop and makes a queen on e8.
  Source:    "middlegame planning games.pgn", game 4, moves as in the file.
             White won.
```

### Example 3 · two pawns for the open lines `[C6 L2]`

```text
  Position:  Denker-Botvinnik, USSR-USA radio match 1945, after 12...Qb6.
             White has the king on e1, the queen on d1, the rooks on a1 and
             h1, the bishops on e2 and g5, the knight on c3, and pawns on a2,
             b2, d4, f2, f6, g2 and h2. Black has the king on e8, the queen on
             b6, the rooks on a8 and h8, the bishops on b7 and f8, the knight
             on d7, and pawns on a7, b5, c4, c6, e6 and f7. White to move.
  Line:      13.O-O O-O-O 14.a4 b4 15.Ne4 c5 16.Qb1 Qc7 17.Ng3 cxd4 18.Bxc4
             Qc6 19.f3 d3 20.Qc1 Bc5+ 21.Kh1 Qd6 22.Qf4 Rxh2+ 23.Kxh2 Rh8+
             24.Qh4 Rxh4+ 25.Bxh4 Qf4.
  Idea:      Black gave the pawn on c4 and got an open b-file, a bishop on
             the long diagonal and a queen that reaches d6. The extra pawn
             never moved, so it never counted.
  Source:    "middlegame planning games.pgn", game 128, moves as in the file.
             The lecture names the same game and the same plan.
```

### Example 4 · the locked centre gives the plan its time `[C6 L2]`

```text
  Position:  Schematic. The centre is locked: White has pawns on d4 and e5,
             Black has pawns on d5 and e6, so neither side has a pawn break on
             the two centre files. Both kings have castled short. White has
             the queen on e2, the rook on f1 and the bishop on d3; Black has
             the queen on e7, the rook on f8 and the bishop on d7.
  Line:      No move order. The position is built, not played.
  Idea:      With no break in the centre, neither side can open the position
             in one move, and the three-move plan f4 and f5 has the time it
             needs. The locked centre is what makes the plan safe.
  Source:    schematic.
```

### Example 5 · the bind on e4 comes first `[C6 L3]`

```text
  Position:  Chekhover-Botvinnik, Leningrad 1932, after 13...f5. White has the
             king on g1, the queen on c2, the rooks on c1 and f1, the bishops
             on f4 and g2, the knights on c3 and f3, and pawns on a2, b2, d4,
             e2, f2, g3 and h2. Black has the king on g8, the queen on d8, the
             rooks on a8 and f8, the bishops on b7 and e7, the knights on d6
             and d7, and pawns on a7, b6, c6, d5, f5, g7 and h7. White to
             move.
  Line:      14.Bh3 g6 15.Rfd1 Nf7 16.Bg2 g5 17.Bd2 Nd6 18.Ne1 Bf6 19.e3 Qe7
             20.Nd3 Ne4.
  Idea:      The pawns on d5 and f5 take e4 away, and g5 takes f4. With his
             breaks gone, White has no counterplay, and the later plan runs
             itself: 33...Bxf4 34.gxf4 Qh5 35.Qb3 Re6 36.Qxb6 Be2.
  Source:    "middlegame planning games.pgn", game 46, moves as in the file.
             The lecture names the same game and the same bind.
```

### Example 6 · the quiet move in a sharp position `[C6 L3]`

```text
  Position:  Schematic. Both sides have castled to opposite wings. White has
             an open g-file, a queen on g3 and a rook on g1. Black has an open
             h-file, a queen on h4 and a rook on h8. White to move.
  Line:      No move order. The position is built, not played.
  Idea:      Here both sides race, and one quiet bind move loses the tempo
             the attack needs. Two moves decide the game, so calculation, not
             planning, is the correct tool.
  Source:    schematic.
```

### Example 7 · one direction from move 17 to the end `[C6 L4]`

```text
  Position:  Botvinnik-Kholodkevich, 1927 USSR Championship, round 14, after
             23...a6. White has the king on g1, the queen on d4, the rooks on
             e1 and e3, the bishop on g2, and pawns on a4, b5, d5, f2, g3 and
             h2. Black has the king on g8, the queen on d7, the rooks on a8
             and f7, the bishop on b7, and pawns on a6, d6, e7, f5, g6 and h7.
             White to move.
  Line:      24.b6 Rc8 25.a5 Rc5 26.Rc3 Rxc3 27.Qxc3 Rf8 28.Qe3 Re8 29.Rc1 Rc8
             30.Rxc8+ Bxc8 31.Qe6+ Qxe6 32.dxe6 Kg7 33.b7.
  Idea:      Every move from 17.cxb5 on serves the b-pawn: b5, b6, a5, the
             c-file, then the pawn on b7. The check on e6 is part of the plan,
             because it makes the passed pawn.
  Source:    "middlegame planning games.pgn", game 19, moves as in the file.
```

### Example 8 · the move that serves two plans and neither `[C6 L4]`

```text
  Position:  Schematic. White has pawns on a4 and b4 against Black's a7 and
             b7, rooks on a1 and c1, and the queen on c2. Black has the queen
             on c7, the rook on c8 and a knight on d5. White to move.
  Line:      No move order. The position is built, not played.
  Idea:      A rook move to the second rank looks active, but it serves
             neither wing. The c-file is the only file that leads to a
             target, so one direction wins the tempo and two directions lose
             it.
  Source:    schematic.
```

### Example 9 · a plan reused at bullet speed `[C6 L8]`

```text
  Position:  Kingscrusher-CoolerMove, Elite Bullet Arena 2025, after 12...Be6.
             White has the king on h1, the queen on g3, the rooks on a1 and
             f1, the bishops on c1 and e2, the knight on f3, and pawns on a2,
             c2, d3, e5, g2 and h2. Black has the king on g8, the queen on d8,
             the rooks on a8 and f8, the bishops on c5 and e6, the knight on
             c6, and pawns on a7, b7, c3, c7, f7, g7 and h7. White to move.
  Line:      13.Bg5 Qd7 14.Bf6 g6 15.Qh4 Rfe8 16.Ng5 h5 17.Bxh5 Bf8 18.Bf3 Bg7
             19.Qh7+.
  Idea:      Every move comes from a pattern White had played many times:
             Qe1-g3, Bg5-f6, Qh4, Ng5, Bxh5. The pattern took the place of the
             plan, and the game lasted twelve seconds for White.
  Source:    "middlegame planning games.pgn", game 127, moves as in the file.
             The lecture shows the same game.
```

### Example 10 · the plan that is one move `[C6 L8]`

```text
  Position:  Schematic. White has castled short with pawns on f2, g2 and h2.
             Black's bishop stands on g4, and the pawn on h2 is the only White
             pawn that can ask it to move. White to move.
  Line:      No move order. The position is built, not played.
  Idea:      In a three-minute game the whole plan is h3: it asks the bishop to
             move and it gives the king an escape square. One move is a plan
             when the clock is short.
  Source:    schematic.
```

### Example 11 · the loop on the d-file `[C6 L9]`

```text
  Position:  Botvinnik-Chekhover, Leningrad 1938, after 21...Qe7. White has
             the king on g1, the queen on e4, the rook on d5, the bishop on
             f3, and pawns on a2, c3, c4, e3, f2, g2 and h3. Black has the
             king on g8, the queen on e7, the rook on e8, the knight on a5,
             and pawns on a7, b6, c5, e5, f7, g7 and h6. White to move.
  Line:      22.Bg4 Qb7 23.Bf5 Qb8 24.Rd7 Rd8 25.Qxe5 Nxc4 26.Qxb8 Rxb8.
  Idea:      White's difference is the d-file and the pawn on e5. The bishop
             goes to f5 to keep the d-file and to hit f7, and the tactic 25.Qxe5
             works because 26.Qxb8 Rxb8 leaves White a pawn up with the better
             bishop.
  Source:    "middlegame planning games.pgn", game 89, moves as in the file.
             The lecture shows the same game.
```

### Example 12 · remove the counterplay, not the pawn `[C6 L9]`

```text
  Position:  Botvinnik-Chekhover, after 26...Rxb8. White has the king on g1,
             the rook on d7, the bishop on f5, and pawns on a2, c3, e3, f2, g2
             and h3. Black has the king on g8, the rook on b8, the knight on
             c4, and pawns on a7, b6, c5, f7, g7 and h6. White to move.
  Line:      27.Be4 Na3 28.Bd5 Rf8 29.e4 a5 30.c4 b5 31.cxb5 Nxb5.
  Idea:      The pawn on a7 can be taken, but the lecture gives 27.Rxa7 Rd8 as
             the answer and calls the result less clear. The quiet move 27.Be4
             keeps the d-file and takes the c6 square from the knight.
  Source:    "middlegame planning games.pgn", game 89, moves as in the file.
             The alternative 27.Rxa7 is the lecture's, not the game's.
```

### Example 13 · the static theme, reused `[C6 L10]`

```text
  Position:  Chekhover-Botvinnik, Leningrad 1932, after 13...f5. White has the
             king on g1, the queen on c2, the rooks on c1 and f1, the bishops
             on f4 and g2, the knights on c3 and f3, and pawns on a2, b2, d4,
             e2, f2, g3 and h2. Black has the king on g8, the queen on d8, the
             rooks on a8 and f8, the bishops on b7 and e7, the knights on d6
             and d7, and pawns on a7, b6, c6, d5, f5, g7 and h7. White to
             move.
  Line:      14.Bh3 g6 15.Rfd1 Nf7 16.Bg2 g5.
  Idea:      This is the static theme: a bind takes the opponent's break away,
             and the plan then has no branches. It belongs early in a theme
             list.
  Source:    "middlegame planning games.pgn", game 46; reused from L3, Example
             1.
```

### Example 14 · the dynamic theme, reused `[C6 L10]`

```text
  Position:  Botvinnik-Capablanca, AVRO 1938, after 18...Nb3. White has the
             king on g1, the queen on c2, the rooks on e1 and f1, the bishop
             on b2, the knight on g3, and pawns on a4, c3, d4, e3, f3, g2 and
             h2. Black has the king on g8, the queen on d7, the rooks on a8
             and e8, the knights on b3 and f6, and pawns on a7, b6, c4, d5,
             f7, g7 and h7. White to move.
  Line:      19.e4 Qxa4 20.e5 Nd7 21.Qf2 g6 22.f4.
  Idea:      This is the dynamic theme: material is won on one wing while the
             attack arrives on the other. It belongs later in the theme list,
             after the static patterns.
  Source:    "middlegame planning games.pgn", game 97; reused from L5, Example
             1.
```

### Example 15 · the lever `[C6 L35]`

```text
  Position:  Botvinnik-Menchik, Hastings 1934/35, round 4, after 20...Ne8.
             White has the king on g1, the rooks on c1 and d1, the bishop on
             b3, the knight on d4, and pawns on a3, b2, e5, f2, g3 and h2.
             Black has the king on g8, the rooks on a8 and d8, the bishop on
             b7, the knight on e8, and pawns on a7, b6, e6, f7, g7 and h7.
             White to move.
  Line:      21.f4 a6 22.Kf2 Kf8 23.f5 Bd5 24.fxe6.
  Idea:      The queens are gone, so White plays the lever at once. f4 and
             f5 open the b3 bishop against f7, and Black has no piece that
             can stop it.
  Source:    "middlegame planning games.pgn", game 64, moves as in the file.
```

### Example 16 · the in-between check `[C6 L35]`

```text
  Position:  Botvinnik-Menchik, after 23...Bd5. White has the king on f2, the
             rooks on c1 and d1, the bishop on b3, the knight on d4, and pawns
             on a3, b2, e5, f5, g3 and h2. Black has the king on f8, the rooks
             on a8 and d8, the bishop on d5, the knight on e8, and pawns on
             a6, b6, e6, f7, g7 and h7. White to move.
  Line:      24.fxe6 Bxb3 25.e7+ Kxe7 26.Nc6+ Ke6 27.Nxd8+.
  Idea:      White does not recapture on b3. The pawn runs to e7 with check,
             and the knight forks on c6. White wins the exchange.
  Source:    "middlegame planning games.pgn", game 64, moves as in the file.
             White won.
```

### Example 17 · the king in the centre `[C6 L39]`

```text
  Position:  Botvinnik-Levenfish, USSR Championship 1940, round 4, after
             14...Nf8. White has the king on f2, the queen on c2, the rooks
             on a1 and h1, the bishop on f1, the knight on d4, and pawns on
             a2, c3, c4, e3, f4, g2 and g3. Black has the king on e8, the
             queen on e7, the rooks on a8 and h8, the bishop on c8, the
             knight on f8, and pawns on a7, b7, c7, d6, f7, g7 and h6. White
             to move.
  Line:      15.c5 dxc5 16.Bb5+ Nd7 17.Nf5 Qf6 18.Rad1.
  Idea:      The king on e8 is the target. c5 opens the bishop, the check
             drives the king, and the knight lands on f5 with the rook
             coming to d1.
  Source:    "middlegame planning games.pgn", game 108, moves as in the file.
```

### Example 18 · the pawn runs `[C6 L39]`

```text
  Position:  Botvinnik-Levenfish, after 30...Kd8. White has the king on f2,
             the queen on e4, the rooks on d1 and h7, the bishop on f3, the
             knight on f6, and pawns on a2, c3, f5, g2 and g5. Black has the
             king on d8, the queen on b5, the rooks on a8 and f8, the bishop
             on d7, the knight on b6, and pawns on a6, b7, c5, c7 and f7.
             White to move.
  Line:      31.Rxf7 Rh8 32.g6 Qb2+ 33.Kg3 c6 34.g7.
  Idea:      The rook takes f7 and the g pawn goes to g6 and g7. Black's
             checks do not stop the pawn, and the file authority of the rook
             on h7 holds the position together.
  Source:    "middlegame planning games.pgn", game 108, moves as in the file.
```

### Example 19 · the pawn break against the knight `[C6 L75]`

```text
  Position:  Botvinnik-Levenfish, 1937 match, round 12, after 20.f4. White has
             the king on g1, the queen on d2, the rooks on c1 and f1, the
             bishops on e3 and g2, the knight on c3, and pawns on a2, b2, e4,
             f4, g3 and h2. Black has the king on g8, the queen on d8, the
             rooks on b8 and f8, the bishop on g7, the knights on c6 and d4,
             and pawns on a7, d6, e5, f7, g6 and h7. Black to move.
  Line:      20...Qa5 21.f5 f6 22.Rf2 Kh8 23.Qd1.
  Idea:      20.f4 prepares f5. The knight on d4 needs the pawn on e5, so
             21.f5 and 21...f6 come at once, and 23.Qd1 moves to the light
             squares.
  Source:    "middlegame planning games.pgn", game 85, moves as in the file.
```

### Example 20 · the exchange for the attack `[C6 L75]`

```text
  Position:  Botvinnik-Levenfish, 1937 match, round 12, after 32.Rxf5. White
             has the king on g1, the queen on g6, the rook on f5, the bishops
             on c5 and f1, and pawns on a2, b4, d5, g3 and h2. Black has the
             king on h8, the queen on c1, the rooks on d8 and f8, the bishop
             on h6, and pawns on a7, e5 and f6. Black to move.
  Line:      32...Bg5 33.h4 Rg8 34.Qh5+ Bh6 35.Rxf6 Kh7 36.Qf5+.
  Idea:      32.Rxf5 takes the knight with the rook. The bishop on c5 covers
             the dark squares, and the queen on g4 attacks g6 and h7.
  Source:    "middlegame planning games.pgn", game 85, moves as in the file.
```

### Example 21 · the pawn structure is fixed `[C6 L82]`

```text
  Position:  Botvinnik-Kagan, Leningrad 1926, after 16...f5. White has the
             king on g1, the queen on d1, the rooks on c1 and f1, the bishop
             on e4, the knight on d2, and pawns on a4, b2, d4, e3, f2, g2 and
             h2. Black has the king on g8, the queen on e7, the rooks on c8
             and f8, the bishop on b7, the knight on d7, and pawns on a6, b4,
             c6, e6, f5, g7 and h7. White to move.
  Line:      17.Bf3 e5 18.Nb3 e4 19.Be2 Nf6 20.Nc5 Nd5 21.Bc4 Kh8.
  Idea:      16...f5 makes the structure fixed. 18...e4 takes e5 away from
             White's knight, and 20.Nc5 21.Bc4 shut the bishop on b7 in.
  Source:    "middlegame planning games.pgn", game 8, moves as in the file.
```

### Example 22 · the knight takes on e4 `[C6 L82]`

```text
  Position:  Botvinnik-Kagan, Leningrad 1926, after 27.Nxe4. White has the
             king on g1, the queen on e2, the rooks on c1 and c2, the knight
             on e4, and pawns on a4, b2, d4, e3, f2, g3 and h2. Black has the
             king on h8, the queen on e7, the rooks on a8 and c6, the bishop
             on c8, and pawns on a6, b4, d5, f5, g7 and h7. Black to move.
  Line:      27...Rxc2 28.Qxc2 Bd7 29.Nc5 Rc8 30.Qb3 a5 31.Qxd5 Bxa4.
  Idea:      27.Nxe4 wins a pawn with the initiative. After 28...Bd7 29.Nc5
             the knight takes the outpost, and the queen collects the
             queenside pawns.
  Source:    "middlegame planning games.pgn", game 8, moves as in the file.
```

### Example 23 · The pawn move that changes the plan `[C9 L3]`

```text
  Position:  White: Kg1, Qe2, Ra1, Rd1, Bg5, Nc3, Nh4, pawns b2, b3, c2, e4,
        f2, g2, h2. Black: Kg8, Qc7, Rc8, Re8, Be7, Nf6, Nd7, pawns a6,
        b7, d6, e5, f7, g6, h7. White to move after 1.e4 c5 2.Nf3 d6
        3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Be3 e5 7.Nf3 Be7 8.Bc4 0-0
        9.0-0 Be6 10.Bb3 Bxb3 11.axb3 Nbd7 12.Qe2 Re8 13.Rfd1 Qc7
        14.Bg5 Rac8 15.Nh4 g6.
  Line:      16.g3 Bf8 17.Qf3. The g6 pawn covers f5, so f5 is no longer an
        object. The new objects are d6, d5 and f6, and the routes are
        Qf3 or Qd3, rooks on the d-file, Nc3 to d5, and Nh4 to g2, e3
        and d5. The move 17.Qf3 is an attacking move.
  Idea:      The plan was corrected at once, because a pawn move changed the
        pawn structure. The new weak squares drove the new plan.
  Source:    resource 1.pdf, Lesson 1.1, moves to 15...g6 and the plan text.
        Position rebuilt and checked with python-chess.
```

### Example 24 · The plan that comes from the pawn structure `[C9 L3]`

```text
  Position:  White: Kg2, Rd6, pawns b2, b3, c3, e4, f3, g3, h2. Black: Kf8,
        Re7, pawns a6, b7, e5, f7, g6, h5. White to move after 33...Re7,
        in the same game. Both sides have a rook and pawns; White has
        three pawns against one on the queenside.
  Line:      34.Kf2 Rc7 35.Ke3 Ke7 36.Rb6 Rd7 37.f4. The plan is to make a
        passed pawn on the c-file from the queenside majority, and to
        attack the weak pawns on b7 and f7 at the same time. The king
        walks to the center and the rook works on the sixth rank.
  Idea:      In the endgame the plan comes from the pawns. The passed pawn and
        the weak enemy pawns give the targets; the king and the rook
        serve them.
  Source:    resource 1.pdf, Lesson 1.1, endgame of the Sudarkin game. The
        board was rebuilt from the move order and checked with
        python-chess.
```


## Where each part comes from

- `[C6 L1]` Plan lesson 1 of the middle game planning course. This is a general plan lesson, not a lesson on one lecture. The game is game 4 of "middlegame planning games.pgn", Botvinnik-Kagan, Leningrad championship 1926. Both examples use it.
- `[C6 L2]` Plan lesson 2 of the middle game planning course. This is a general plan lesson, not a lesson on one lecture. The Denker-Botvinnik game is game 128 of "middlegame planning games.pgn"; the moves below follow that file exactly. Example 2 is a schematic.
- `[C6 L3]` Plan lesson 3 of the middle game planning course. This is a general plan lesson, not a lesson on one lecture. The Chekhover-Botvinnik game is game 46 of "middlegame planning games.pgn"; the moves below follow that file exactly. Example 2 is a schematic.
- `[C6 L4]` Plan lesson 4 of the middle game planning course. This is a general plan lesson, not a lesson on one lecture. The lecture calls the opponent "Karlovich"; "middlegame planning games.pgn" game 19 gives Kholodkevich, 1927 USSR Championship, round 14, and the same moves. The text follows the file. Example 2 is a schematic.
- `[C6 L8]` Plan lesson 8 of the middle game planning course. This is a general plan lesson, not a lesson on one lecture. The bullet game is game 127 of "middlegame planning games.pgn", Kingscrusher-CoolerMove, Elite Bullet Arena 2025, and the moves follow that file. Example 2 is a schematic.
- `[C6 L9]` Plan lesson 9 of the middle game planning course. This is a general plan lesson, not a lesson on one lecture. The game is game 89 of "middlegame planning games.pgn", Botvinnik-Chekhover, Leningrad 1938, round 4 of the Soviet Championship semi-final; the lecture calls it the 1938 US Championship. The moves follow the file.
- `[C6 L10]` Plan lesson 10 of the middle game planning course. This is a general plan lesson, not a lesson on one lecture. The lecture is mostly course organisation, so four points remain. Both examples reuse positions already in this file, as the course brief allows. The first is reused from L3, and the second is reused from L5.
- `[C6 L35]` Plan lesson 35 of the middle game planning course. This is a general plan lesson, not a lesson on one lecture. The game is game 64 of "middlegame planning games.pgn", Botvinnik-Menchik, Hastings 1934/35, round 4; the lecture says 1934 Hastings round four. The lecture says Botvinnik had played this plan before; the earlier game is L34 of this file. Both examples use game 64.
- `[C6 L39]` Plan lesson 39 of the middle game planning course. This is a general plan lesson, not a lesson on one lecture. The game is game 108 of "middlegame planning games.pgn", Botvinnik-Levenfish, USSR Championship 1940, round 4; the lecture says 1940 USSR Championship round four. Both examples use it.
- `[C6 L75]` Lecture 35 of the middle game planning course. The game is game 85 of "middlegame planning games.pgn", Botvinnik-Levenfish, 1937 match, round 12; the lecture gives the same details. The file lists this game twice, as game 85 and game 86. Both examples use game 85.
- `[C6 L82]` Lecture 42 of the middle game planning course. The game is game 8 of "middlegame planning games.pgn", Botvinnik-Kagan, Leningrad championship 1926; the lecture gives the same details. The file lists the game twice, as game 4 and game 8, and game 4 is the game of L1, so this lesson uses game 8. Both examples use game 8.
- `[C9 L3]` Transcript: Lesson 1.1 of this course, part 2, sent 11.12.2026. The same lecture is printed in resource 1.pdf. Both examples use the Smirnov against Sudarkin game, with the move orders printed there. The board in each example was rebuilt from that move order and checked with python-chess.

