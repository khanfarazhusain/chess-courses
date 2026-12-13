# U028 · The fork: knight forks, check forks and triple forks

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](U026-what-tactic.md) What a tactic is, and why tactics decide games, [U027](U027-double-attack.md) The double attack: one move, two targets

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *pin* → [U030](U030-pin.md); *decoy* → [U041](U041-decoy.md); *quiet move* → [U054](U054-quiet-move.md); *escape square* → [U059](../part-05/U059-mating-net.md); *spice* → [U124](../part-07/U124-spices.md); *liberation* → [U127](../part-07/U127-liberation.md).

**Merges 11 source lessons:** C1 L78 *The Knight Fork: Two Targets, One Jump*; C12 L21 *The Fork: One Piece, Two Targets*; C12 L22 *The Check Fork Beats The Quiet Fork*; C12 L23 *The Triple Fork: Three Pieces At Once*; C12 L24 *The Fork The Enemy Cannot Stop*; C12 L25 *Deliver The Knight With A Check*; C12 L28 *Find The Forking Piece Yourself*; C5 L81 *The Fork*; C4 L73 *Fork The Queen And Rook With Nd7*; C8 L121 *The Fork That Frees The Rook*; C8 L142 *One Check, One Fork*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## What a fork is

1. A fork is one piece attacking two or more enemy pieces (targets) at once with one move. That is the whole definition, and it is the simplest tactic in the book: you need no line and no pin, because the opponent has only one move and can save only one piece, so the second piece is the profit. A fork on two loose pieces is free money, since loose pieces give forks. `[C12 L21, C5 L81]`
2. The knight is the usual and best forker, and course 1 treats the knight fork as a module of its own because the knight's jump is the hardest move in chess to see. Its move cannot be blocked, it is easy to miss, and it hits squares no other piece can attack together, even two pieces that stand far apart. A knight forks only two pieces standing on the same colour square; on opposite colours no knight fork exists. Other pieces fork as well: a queen or a rook forking on a rank needs one empty square between the two targets, or the targets defend each other. `[C1 L78, C12 L21, C5 L81, C12 L28]`
3. A fork that starts with a check is absolute and is the one that wins. The king must answer the check, so a check is a free target and the second piece is lost without a reply. A fork without a check is relative: it still wins, because two attacked pieces cannot both move in one turn, but it gives the enemy a free move, and if he moves one attacked piece with a threat of his own the fork wins nothing. So an absolute fork is stronger than a relative one, and a fork forces one reply. `[C1 L78, C12 L21, C5 L81, C12 L22, C8 L121]`
4. The names are optional. A fork of king and queen is the royal fork (the fork square must simply be a knight's move from both), and a fork on queen and rook is the family fork; you do not need to remember them, because royal and family are names, not extra tactics. A check that attacks the queen is a fork. `[C1 L78, C12 L21, C8 L142]`
5. A triple fork attacks three pieces with one move. It is the same tactic with a longer list of targets, any three pieces will do (two rooks and a queen, or two rooks and a bishop), and it does not need a check: one move can save only one piece, so the enemy saves the dearest and loses the next one, and a quiet triple fork almost always wins material. Count the squares your knight reaches: three enemy pieces on those eight squares is the sign to look for; name each target, and three names is a win. `[C12 L23, C5 L81]`

## Making the fork safe and worth it

6. The fork square must be safe, because the squares are what matter. Before the jump count what attacks that square, and count the squares the forking piece attacks before the move. A fork is worth nothing if the enemy can take the forking piece: a knight that lands on a "fork square" his bishop or pawn controls is just a lost knight, an attacked square turns even a triple fork into a lost knight, and a pawn that guards the forking square makes the fork empty. The square comes first, the fork second. (A knight fork is quiet in the sense that it needs no other piece to guard the knight when nothing attacks the square.) `[C1 L78, C12 L21, C12 L23, C5 L81, C12 L28, C12 L25]`
7. If his pieces control the fork square, remove them: list the defenders of the fork square and remove the cheapest one that matters - deflect the defender, sacrifice to lure it away, or pin the piece that guards the square. A pawn that controls the square is usually the whole problem. A pinned pawn cannot take your knight, so forks against pinned pawns are free, which is why pin work comes before the fork module. `[C1 L78]`
8. Count what each target is worth and what defends it. A fork of two defended pieces is a wasted move, and three small pieces still leave you short if the knight is lost. When the targets defend each other (two rooks), a defence saves only part and the fork still wins the exchange: rook for knight is a win too, because the exchange counts as material. `[C1 L78, C12 L23, C12 L25, C12 L21]`
9. Prefer forks that come with check, then forks that win a rook for nothing, then forks that win an exchange, in that order. The same piece often has two forks; two forks on one board are not equal, so compare them before you move and play the one that gives check. A free pawn is not always the best move either: taking the pawn on e5 wins a pawn, the fork wins a rook, so a knight check that heads for the fork beats taking a free pawn. `[C1 L78, C12 L22, C12 L25]`
10. Count the whole trade, including your own king. A fork can leave your own king open: the knight on e3 was holding the e-file, and moving it to d5 let the rook in on e7 for mate, so a knight that leaves a file can open a mate on your own king. Taking the rook looks good until the enemy takes your queen with the move he gained, and a move with tempo can save the attacked piece - in the second board of course 12 the queen leaves the fork and attacks the white queen in the same move. Win the exchange back with a check, not with a slow move. `[C12 L22]`
11. The check fork can also be the wrong move when its square is not safe or when the enemy answers the check by taking your piece. The quiet fork wins whenever the enemy has no move with a threat; its only danger is the tempo he gains, so before a relative fork ask what the enemy can do that also attacks something of yours, and before a quiet fork ask what he can do with a tempo. `[C12 L22, C12 L28]`
12. A fork that lets the enemy take the forking piece, or answer with a bigger threat, wins nothing; a fork can also be met by a capture of the forking piece, the king may defend the queen, and a freed file can be blocked. Check that the square is safe and that neither target can capture your piece before you count the gain. `[C12 L21, C8 L121, C8 L142]`

## Preparing and delivering the fork

13. Most forks are not there yet and need a preparing move: something must first go to a bad square or leave the line, or you must bring the knight to the forking square. Prepare the fork with a capture or a check, and when a capture pulls a piece to a square, check the fork. A piece behind a pawn is half a fork: a rook, a bishop or a knight on the right line needs one move to reach the forking square. `[C5 L81, C12 L25, C12 L28]`
14. A check buys the tempo, and it is the easiest tempo. Bring the knight to the fork through a check: the enemy must answer with his king, the knight makes its forking move on the next turn, and whichever square the king takes does not matter - the fork still comes. The forking square must be free of guards (in the second board no black piece covers e4, so the knight is safe when it lands there). A fork with check cannot be parried by moving one of the two pieces. `[C12 L25, C12 L28]`
15. The lure (decoy): a sacrifice that forces his king or queen onto a square where the fork exists wins a queen for a rook or a bishop. When the fork needs a sacrifice, calculate it. `[C1 L78, C12 L28, C5 L81]`
16. The chain: after he recaptures, the recapturing knight can fork again. One fork buys another, and the second one is the one that wins material. `[C1 L78]`
17. An unstoppable fork is a threat, not a move. You play a quiet move that threatens the fork, and to stop it the enemy must control the forking square; when no enemy piece can reach that square in one move, the fork will happen and is a promise. Three targets make it unstoppable, because one move cannot save three pieces and cover the square as well. Count the defenders by their reach, not their value - the queen, the rooks and the knight in the first board all fail to reach e6. `[C12 L24]`
18. The quiet move must be safe: a threatened knight that is not guarded is a knight the enemy takes, while in the first board the knight on f4 is guarded by the queen on f3, so taking it costs Black a queen. The route can take two moves - a knight on d1 or h2 (on the rim) reaches the forking square only through e3 or f3, so plot the first move before you touch it. The threat is empty when the enemy can guard the square in one move or take the knight on its first square, and a quiet threat also gives him a free move, so count his best answer before you play it. `[C12 L24]`
19. The delivery fails when the check costs you the knight, or when the king's answer also guards the forking square, so look at the king's squares after your check before you rely on it. `[C12 L25]`
20. Look at what a fork frees, not only at the piece it wins. In course 8 the queen check on h7 failed at once (the king went to e7 and the queen was chased away), but the knight check on d7 forked king and queen, so the reply was forced; it also freed the rook's file to e8 and the eighth rank, and locked the king out of e7, so locking and liberation came in one move, and the queen check on h8 was mate. A knight that leaves opens the file behind it, and a file that opens for you can open for the defender. Do not chase the king with the queen. `[C8 L121, C8 L142]`
21. Look for every check, and look twice, because it is easy to miss one. In course 8 one check was on the list and a second was found later: the knight check on e6 attacked king and queen, the king moved and the queen was taken - the weakness of the last move used up in one line. The rook capture on h7 was the other check; it opened a file, but the defender had h8 and g8 and the queen guarded h7, so it was dropped. Two checks can look alike and only one can be used, so order them by the spice you can use: a check that is also a fork beats a check that only opens a file. `[C8 L142]`

## Finding the fork when nobody tells you

22. In a game nobody tells you the fork is with a knight; you must find the piece yourself, which is why course 12 hides it. Start from the loose pieces: two enemy pieces that nothing defends are the first thing to look for, then ask which of your pieces can hit both. Look at knight jumps from his side of the board - which square is a knight's move from his king and from his queen? - and check that first. When his king and queen stand close, look for the knight fork; a rook that guards nothing is a fork target; and look for a triple fork after every quiet move by the enemy. `[C12 L28, C1 L78, C5 L81, C12 L23]`
23. The first idea is often not the best. In course 12 a rook check first spoils the fork, and the pawn push first wins. A fork on two loose pieces is not always the best move either: if the enemy can answer with a check or a threat, the fork waits, and two loose pieces are often loose because the enemy has a tactic of his own, so count his replies before you play. `[C12 L28]`

## When you are forked

24. Do not simply move one of the two attacked pieces. Look for a broken fork: give check with one of the two pieces, threaten mate, capture the forking knight's support, or move one piece with tempo, before you give one up. `[C1 L78, C12 L22]`

## Process at the board

25. 1. Note his king, queen and loose pieces (list the enemy pieces nothing defends), and list every check, looking a second time. `[C5 L81, C12 L28, C8 L121, C8 L142]`
26. 2. For each of your pieces, mark the squares from which it hits two or more of them: look for one move that hits two enemy pieces at once, check all eight squares a knight reaches from the square it can go to, count the enemy pieces on them, and find every fork your piece can make from this position (and every forking check). `[C12 L21, C12 L23, C5 L81, C12 L28, C12 L22, C12 L24, C12 L25, C8 L121]`
27. 3. Check the square and the route: is the route free, is the square attacked, and which enemy pieces can reach it in one move? Name the forking square, then count the pieces that can guard it. When that list is empty, find the route to it; when the knight is two moves away, look for a square it reaches with a check, or for a sacrifice that puts an enemy piece on the square you want. Drop the checks where the king has a safe square or escapes, and for each check name the spice it uses. `[C12 L28, C12 L24, C12 L25, C5 L81, C8 L121, C8 L142]`
28. 4. Choose: prefer the move that gives check, because the enemy must answer the check first. Before you move, look at your own king - does the forking piece guard a file or a diagonal? - and if you must fork without a check, name the enemy's best move with a threat. Name the file or rank the fork frees. `[C12 L21, C12 L22, C8 L142, C8 L121]`
29. 5. Play it: play the first move of the route and check that the knight is guarded there, or play the check and answer the king's move with the fork; play the forced reply and mate on the freed line if there is one. `[C12 L24, C12 L25, C8 L121]`
30. 6. Take the piece the enemy leaves behind (when he saves the dearest, take the next), taking the piece that is worth more when you choose, or count the trade if he answers with a threat; count what he can still save and what he must lose, then evaluate. `[C12 L21, C12 L23, C12 L24, C12 L25, C12 L22, C5 L81, C12 L28, C8 L142]`

## When to use it

31. When two enemy pieces stand one knight move from one square, or two heavy pieces stand one knight move apart; when the enemy king and a rook, or a rook and a bishop, are both in reach of one move; when two enemy rooks stand near each other on the same rank or file; when two pieces stand loose and far apart and one of yours is one move from the square that hits both. `[C12 L21, C12 L23, C12 L25, C12 L28]`
32. When your knight can reach two forking squares and the enemy king stands in reach of one of them; when your knight is two moves from the forking square and one of them is a check; when the knight stands far away on d1 or h2, or three enemy pieces stand on one knight move's squares and no enemy piece can reach the forking square in one move; when a check or a sacrifice can put an enemy piece where you want it; when the enemy has just moved a piece onto a square your knight reaches. `[C12 L22, C12 L25, C12 L24, C12 L28, C12 L23]`
33. When one of your pieces guards a line a mate runs on (check before you fork with it); when your own piece is attacked and the fork comes with a check; when a free pawn stands on the board and a fork is close by. `[C12 L22, C12 L21, C12 L25]`
34. From the course 8 positions: the queen check fails, so look for a knight fork; a piece leaves a line, so use the line; the king has one reply, so mate; two letters work at once, so play the move. When there is one check, test it fully; when the check attacks two pieces, play it; when the defender has two squares, drop that check; when you win the queen, evaluate. `[C8 L121, C8 L142]`

## The model game: Kasparov-Gueye, move 20 (course 4)

35. After 19...Qb6 White chose 20.Nd7, forking the queen on b6 and the rook on b8 (the rook on a8 is won after the queen falls), instead of 20.Nc4 keeping the knight central. The criterion is the queen's escape squares: play Nd7 when the queen on b6 is undefended, the knight covers b6, c5 and b8, and the b4 pawn cannot take the knight; if the queen can reach c5 or the knight can be taken, keep the knight on c4. `[C4 L73]`
36. From d7 the knight covers b6, b8, c5, e5, f6 and f8, so the queen cannot go to c5. 20...b4 attacks the queen on a3 but does not win the knight: 21.Nxb6 wins the queen first. And if 21...bxa3 takes White's queen, 22.Nxa8 wins the rook, leaving Black a rook down. So after 20...b4 play 21.Nxb6 and 22.Nxa8. `[C4 L73]`
37. If the queen has c5, keep the knight: 20.Nc4 Qc5 keeps the queen on the board and the knight active on c4, White has no forced win, and White improves the rooks. The fork fails when the queen can go to c5 or d8 with check and the rook on a8 is defended; then the knight on d7 is exchanged for a pawn. `[C4 L73]`

## Examples

### Example 1 · the check that also hits the bishop (schematic) `[C1 L78]`

```text
  Position:  black king e8, black bishop f7, a White knight that can reach d6.
  Line:      Nd6+ checks the king and attacks f7 on the same jump; the king
             must move and the bishop falls. Both squares are a knight's move
             from d6 - that is the only geometry needed.
  Idea:      The checking fork is the whole tactic: one jump, two jobs, and
             his reply is forced (L9, L8).
  Source:    tactics module, knight-fork exercises, schematic
```

### Example 2 · the four-way fork (schematic) `[C1 L78]`

```text
  Position:  black king a8, black rooks a6 and e8, black queen b5, and a White
             knight that can reach c7.
  Line:      Nc7+ attacks the king on a8 and, from the same square, the rooks
             on a6 and e8 and the queen on b5. He answers the check; the queen
             goes next.
  Idea:      A knight in the middle of four pieces is a count, not a trick:
             every square a knight's move away is a target (L8, L19).
  Source:    tactics module, knight-fork exercises, schematic
```

### Example 3 · The fork that starts with a check `[C12 L21]`

```text
  Position:  White: king g1, knight f3, pawns f2, g3 and h2. Black: king g6,
             rook d7, pawns f5, g7 and h6. White to move. This is the first
             diagram of the lesson.
  Line:      1. Nf3-e5+ attacks the king g6 and the rook d7 at the same time.
             The check must be answered, so the king steps away, and 2. Nxd7
             wins the rook. The knight is safe on e5: the king g6 is two
             squares away, and the pawn f5 cannot take it.
  Idea:      A fork with a check is called absolute, because the enemy must
             answer the check and cannot save the other piece.
  Source:    The first board of the transcript, with its answer.
```

### Example 4 · The fork without a check `[C12 L21]`

```text
  Position:  White: king g1, queen f1, knight f3, pawns f2, g3 and h2. Black:
             king h7, queen g6, rook d7, pawns f5, g7 and h6. White to move.
  Line:      1. Ne5 attacks the queen g6 and the rook d7 with one move. There
             is no check, so black may choose which piece to save: the queen
             steps off g6, and 2. Nxd7 wins the rook.
  Idea:      A fork without a check is called relative, and it wins because
             the enemy cannot move two pieces in one turn.
  Source:    The second board of the transcript, with its answer.
```

### Example 5 · The royal fork (schematic) `[C12 L21]`

```text
  Position:  Schematic. The board of Example 2 with the black king on g6, a
             black queen on f7 and no black rook. White: king g1, knight f3,
             pawns f2, g3 and h2. White to move.
  Line:      1. Ne5+ attacks the king g6 and the queen f7 at once. The king
             must leave g6, and 2. Nxf7 wins the queen. Even if the king stops
             on f6 and defends f7, the trade is a knight for a queen.
  Idea:      A fork on the king and the queen is called a royal fork; it is
             the same tactic with a better pair of targets.
  Source:    Schematic, built for the transcript's remark about the royal
             fork; no board came with that remark.
```

### Example 6 · The fork that lets a rook in `[C12 L22]`

```text
  Position:  White: king g1, queen b2, knight e3, pawns f2, g2 and h2. Black:
             king g7, queen c7, rook e7, pawns f6, g5 and h7. White to move.
  Line:      White has two forks. 1. Nf5+ attacks the king g7 and the rook e7
             with one move, the check must be answered, and 2. Nxe7 wins the
             rook. 1. Nd5 attacks the queen c7 and the rook e7, which looks
             even better, but it is a blunder: the knight was the only piece
             on the e-file, and 1... Re1 is mate, because the white pawns f2,
             g2 and h2 block their own king.
  Idea:      The absolute fork wins a piece; the relative fork here loses the
             game.
  Source:    The first board of the transcript, with its two answers.
```

### Example 7 · The queen that saves the exchange with tempo `[C12 L22]`

```text
  Position:  White: king g1, queen b1, rook f3, knight e4, pawns d4, f2, g2
             and h3. Black: king g8, queen c8, rooks e8 and f8, pawns f7, g6
             and h7. White to move.
  Line:      1. Nf6+ attacks the king g8 and the rook e8. The king moves, and
             2. Nxe8 Rxe8 wins the exchange for white. The other fork,
             1. Nd6, attacks the queen c8 and the rook e8, but it gives black
             a move with a threat: 1... Qb8 leaves the attack and attacks
             the white queen b1 on the b-file. Now 2. Nxe8 loses to 2... Qxb1
             and 2. Qxb8 Rxb8 trades the queens, after which the rook is
             safe on b8. So black loses nothing.
  Idea:      A quiet fork leaves the enemy one move, and one good move with a
             threat is enough to undo it.
  Source:    The second board of the transcript, with its two answers and its
             answer 1... Qb8.
```

### Example 8 · The queen and two rooks `[C12 L23]`

```text
  Position:  White: king g1, queen b1, rooks d1 and f1, knight e3, pawns f2,
             g2 and h3. Black: king g8, queen c7, rooks e7 and f6, knight g6,
             pawns f7, g7 and h6. White to move. This is the first diagram of
             the lesson.
  Line:      1. Ne3-d5 attacks the queen c7, the rook e7 and the rook f6 with
             one move. There is no check, but black can save only one of the
             three, so white wins a rook for nothing. The square d5 is
             attacked by no black piece, so the knight is safe there.
  Idea:      Three targets make a quiet fork as strong as a check.
  Source:    The first board of the transcript, with its answer.
```

### Example 9 · Two rooks and a bishop `[C12 L23]`

```text
  Position:  White: king h2, rooks a1 and e1, knight f3, pawns e3, f2, g2 and
             h3. Black: king g8, rooks b3 and c6, bishop f5, pawns d5, f7, g7
             and h6. White to move.
  Line:      1. Nf3-d4 attacks the rook b3, the rook c6 and the bishop f5 at
             the same time. Black saves one of them and loses another, and the
             square d4 is safe, because no black pawn or piece guards it.
  Idea:      A triple fork does not need the king: any three pieces will do.
  Source:    The second board of the transcript, with its answer.
```

### Example 10 · The knight that reaches e6 `[C12 L24]`

```text
  Position:  White: king g1, queen f3, rooks a1 and e1, knight e2, pawns f2,
             g2 and h3. Black: king h8, queen c7, rooks d8 and f8, knight e7,
             pawns f6, g7 and h7. White to move. This is the first diagram of
             the lesson.
  Line:      A knight on e6 would attack the queen c7 and both rooks d8 and
             f8, but the knight e2 cannot jump there. So 1. Nf4 comes first,
             with the threat of 2. Ne6. No black piece can reach e6 in one
             move: the knight e7 does not go there, and the queen and both
             rooks have no line to it. The queen c7 does attack f4, but
             1... Qxf4 loses to 2. Qxf4, because the queen f3 guards the
             knight.
  Idea:      A fork you cannot reach this move can still be a threat the
             enemy cannot stop.
  Source:    The first board of the transcript, with its answer.
```

### Example 11 · The knight that reaches d4 `[C12 L24]`

```text
  Position:  White: king g1, queen f1, rooks a1 and e1, knight h2, pawns f2,
             g2 and h3. Black: king g8, queen e6, rooks b3 and c6, knight f6,
             pawns d5, f7, g7 and h6. White to move.
  Line:      1. Nf3 threatens 2. Nd4, which attacks the queen e6 and both
             rooks b3 and c6. Nothing black owns can guard d4: the knight f6
             does not reach it and the pawn d5 guards c4 and e4 only. If a
             rook moves, 2. Nd4 still hits the queen and the other rook; if
             the queen moves, 2. Nd4 takes both rooks.
  Idea:      Whatever the enemy moves, the fork takes what is left.
  Source:    The second board of the transcript, with its answer.
```

### Example 12 · The knight that reaches f5 `[C12 L24]`

```text
  Position:  White: king g1, queen b1, rook e1, knight d1, pawns f2, g2 and
             h3. Black: king g7, queen e7, rook d6, knight e5, pawns f6, g5
             and h7. White to move.
  Line:      1. Ne3 threatens 2. Nf5+, and the knight on f5 would attack the
             king g7, the queen e7 and the rook d6 at once. No black piece
             can guard f5: the knight e5 covers other squares, the rook d6 has
             no line to it, and the queen e7 is blocked by her own knight on
             the e-file. So there is no defence against the fork.
  Idea:      When the fork comes with a check, the threat is even stronger:
             the king must answer it while the other two pieces fall.
  Source:    The third board of the transcript, with its answer.
```

### Example 13 · The knight goes to e6 through g5 `[C12 L25]`

```text
  Position:  White: king g1, queen b2, rook f1, knight f3, pawns f2, g2 and
             h3. Black: king h7, queen c7, rook f8, knight b7, pawns f5, g7
             and h5. White to move. This is the first diagram of the lesson.
  Line:      A knight on e6 would attack the queen c7 and the rook f8. The
             route is 1. Ng5+, which checks the king h7, and nothing black
             owns can take the knight on g5: the pawns f5 and h5 guard g4,
             and the queen c7 has no line to it. The king steps to g8, g6,
             h6 or h8, and 2. Ne6 forks the queen and the rook. Black saves
             the queen and loses the rook.
  Idea:      A check is the cheapest way to bring a knight to the square you
             want.
  Source:    The first board of the transcript, with its answer and its list
             of king squares.
```

### Example 14 · The knight goes to e4 through g5 `[C12 L25]`

```text
  Position:  White: king h2, rook e1, knight f3, pawns f2, g2 and h3. Black:
             king h7, rooks c5 and d6, pawns e5, g6 and h5. White to move.
  Line:      The pawn e5 is free, but 1. Ng5+ is stronger: the check drives the
             king away, and 2. Ne4 attacks both rooks, c5 and d6. The square e4
             is guarded by nothing, and the pawn e5 covers d4 and f4 only.
             Black can defend one rook with 2... R5c6 or 2... R6d5, and then 3.
             Nxd6 Rxd6 or 3. Nxc5 Rxc5 wins the exchange. If he defends
             nothing, white wins a whole rook.
  Idea:      Delivery with a check turns a free pawn into a rook.
  Source:    The second board of the transcript, with its answer and its
             defence moves.
```

### Example 15 · The rook names the bishop `[C12 L28]`

```text
  Position:  Schematic. White: king g1, queen c1, rook d1, pawns f2, g2 and
             h2. Black: king h8, queen a4, bishop c8, pawns g7 and h7.
             White to move.
  Line:      1. Rd8+ checks the king h8 along the eighth rank and attacks
             the bishop c8 with the same move. The bishop cannot take the
             rook, because a bishop never moves along a rank, so black must
             block: 1... Qe8, and 2. Rxe8 is mate.
  Idea:      One rook move can hit a king and a piece on the same rank; the
             forking piece here is the rook.
  Source:    Schematic, built here. The engine gives 1. Rd8+ as the best
             move, mate in two.
```

### Example 16 · The knight names the rook `[C12 L28]`

```text
  Position:  Schematic. White: king g1, knight d3, rook f1, pawns f2, g2 and
             h2. Black: king g6, rooks a8 and d7, pawns a7, b7 and h7. White to
             move.
  Line:      1. Ne5+ checks the king g6 and attacks the rook d7 at the same
             time. Nothing guards e5, and after 1... Kf5 the knight takes: 2.
             Nxd7 wins the rook.
  Idea:      The knight forks two targets that stand a knight's move apart; no
             guard is needed for it.
  Source:    Schematic, built here. The engine gives 1. Ne5+ as the best move,
             about +4.5.
```

### Example 17 · The queen names the knight `[C12 L28]`

```text
  Position:  Schematic. White: king h1, queen d4, pawns f2, g2 and h3.
             Black: king h7, rook a8, knight b7, pawns f7 and g7. White to
             move.
  Line:      1. Qe4+ checks the king h7 on the long diagonal and attacks the
             knight b7 on the same diagonal. The check must be answered,
             and after 1... Kh8 the queen takes: 2. Qxb7 wins the knight.
  Idea:      A queen fork with check is the easiest of all: the enemy cannot
             save the piece while he answers the check.
  Source:    Schematic, built here. The engine gives 1. Qe4+ as the best
             move, about +7.6.
```

### Example 18 · The king names both pieces `[C12 L28]`

```text
  Position:  Schematic. White: king d3, rooks a1 and c1, pawns f2, g2 and
             h2. Black: king g8, knight d5, rook f5, pawns a7 and b7.
             White to move.
  Line:      1. Ke4 attacks the knight d5 and the rook f5 together. Neither
             black piece guards the king's square, so black saves one, for
             example 1... Rxf2, and 2. Kxd5 wins the knight.
  Idea:      The king is a forking piece too, and in the endgame it is often
             the only one that can reach both targets.
  Source:    Schematic, built here. The engine gives 1. Ke4 as the best
             move, about +6.4.
```

### Example 19 · The knight behind the enemy knight `[C12 L28]`

```text
  Position:  Schematic. White: king g1, knight c3, rooks a1 and f1, pawns
             f2, g2 and h2. Black: king g8, knight c6, rooks b6 and f6,
             pawn h7. White to move.
  Line:      1. Nd5 attacks the rook b6 and the rook f6 in one move. The
             black knight c6 stands between the two rooks, so they cannot
             defend each other: after 1... Ne5 comes 2. Nxb6 and a rook is
             won.
  Idea:      Find the two targets first, then the square from which one
             piece hits both.
  Source:    Schematic, built here. The engine gives 1. Nd5 as the best
             move, about +7.5.
```

### Example 20 · The queen on two loose pieces `[C12 L28]`

```text
  Position:  Schematic. White: king g1, queen d1, pawns f2, g2, h2 and h3.
             Black: king g8, knight a5, rook h5, pawns a7, b7 and f7.
             White to move.
  Line:      1. Qd5 attacks the knight a5 along the fifth rank and the rook
             h5 along the same rank. The knight cannot reach h5 and the rook
             cannot reach a5 without being taken, so one piece is lost:
             1... b6 defends the knight, and 2. Qxh5 wins the rook.
  Idea:      A queen fork without check works when both targets are loose
             and cannot defend each other.
  Source:    Schematic, built here. The engine scores 1. Qd5 about +5 and
             black's best answer 1... b6.
```

### Example 21 · The bishop names the knight `[C12 L28]`

```text
  Position:  Schematic. White: king g1, rook f1, bishop h1, pawns f2 and h2.
             Black: king h7, rook a8, knight b7, pawns f7 and g7. White to
             move.
  Line:      1. Be4+ checks the king h7 along the diagonal h1-e4-h7 and
             attacks the knight b7 along the other diagonal e4-b7. After
             1... Kh8 the bishop takes: 2. Bxb7 wins the knight.
  Idea:      A bishop on a central square has two diagonals, and that is
             enough for a fork.
  Source:    Schematic, built here. The engine gives 1. Be4+ about +5, level
             with the plain capture on b7.
```

### Example 22 · The knight names the queen `[C12 L28]`

```text
  Position:  Schematic. White: king g1, knight d3, rook f1, pawns f2, g2 and
             h2. Black: king g6, queen f7, pawns a7, b7 and h7. White to
             move.
  Line:      1. Ne5+ checks the king g6 and attacks the queen f7. Black must
             move the king, and 1... Kf6 walks into 2. Nxf7 forking again.
             The queen is won for the knight, which is a clear gain.
  Idea:      A knight fork that starts with a check cannot be answered by
             moving the queen.
  Source:    Schematic, built here. The engine gives 1. Ne5+ as the best
             move, about +7.1.
```

### Example 23 · The knight takes on d6 `[C5 L81]`

```text
  Position:  White Bg5, Ne4, Qa2, Bg2, Ra1, Rc1, Kg1, pawns b4 d4 h4 c3 g3 f2.
             Black Rc8, Rf8, Nb7, Kf7, Bg7, Nf5, Qc4, pawns a6 d6 g6 b5 d5 h5.
             White to move.
             FEN 2r2r2/1n3kb1/p2p2p1/1p1p1nBp/1PqPN2P/2P3P1/Q4PB1/R1R3K1
  Line:      1.Nxd6+ Nbxd6 2.Bxd5+ and the queen on c4 is won.
  Idea:      The knight takes on d6 with check, and the bishop then checks and
             forks the king and the queen.
  Source:    "Minor pieces rule!", level 3 file, puzzle 160.
```

### Example 24 · The rook takes on d7 `[C5 L81]`

```text
  Position:  White Ng4, Bc3, Qh3, Rd1, Kg1, pawns a5 e4 b2 g2 h2. Black Ra8,
             Bb7, Qc7, Nd7, Be7, Kf7, pawns g7 h7 a6 e5. White to move.
             FEN r7/1bqnbkpp/p7/P3p3/4P1N1/2B4Q/1P4PP/3R2K1
  Line:      1.Rxd7 Qxd7 2.Nxe5+ and the knight forks the king and the queen.
  Idea:      The rook sacrifice pulls the queen to d7, and the knight check then
             wins her on e5.
  Source:    "Devastating blow", level 3 file, puzzle 217.
```

### Example 25 · Nd7 forks the queen `[C4 L73]`

```text
  Position:  White Kg1, Qa3, Ra1, Rc1, Bf1, Ne5, Nf4, pawns a2, b3, d4, e3,
             f2, g3, h2; Black Kg8, Qb6, Ra8, Re8, Bb7, Na6, Nd6, pawns a7,
             b5, d5, e6, f5, g7, h7; White to move, 35 points each.
  Line:      Nd7 b4 21.Nxb6 bxa3 22.Nxa8 g5 23.Bxa6 Bxa6 24.Nc7 gxf4
             25.Nxe8 Nxe8 26.exf4
  Idea:      White traded queens and won the a8 rook; the knight on c7 then
             took the e8 rook.
  Source:    Garry Kasparov v Gorgui Gueye, Cannes simultaneous 1988, 1-0
```

### Example 26 · Nc4 keeps the queen `[C4 L73]`

```text
  Position:  same as Example 1, White to move.
  Line:      Nc4 Qc5 21.Ne5
  Idea:      White kept the knight on c4; Black's queen reached c5 and White
             had no fork.
  Source:    Garry Kasparov v Gorgui Gueye, Cannes simultaneous 1988, 1-0
             (variation 20.Nc4)
```

### Example 27 · The bishop on d6 `[C8 L121]`

```text
  Position:  White: Kg1, Qh7, Rb1, Re1, Bf4, Ng5, pawns a3, c3, d4, f2, g2.
             Black: Kf8, Qc4, Ra8, Rd8, Bf6, Bc8, pawns a7, b7, f5, f7, g6.
             White to move.
  Line:      1.Bd6+ Rxd6 2.Qh6+ Bg7 3.Nh7+ Kg8 4.Re8+ Bf8 5.Rxf8#. The bishop
             checks on d6 and is taken, and the rook mates on f8.
  Idea:      The bishop offer frees the rook's line to e8, and the mate comes on
             f8. The offer is the liberation.
  Source:    Resource file, puzzle 14379, Filip-Sliwa 1954; first used in L73.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 28 · The queen on e7 `[C8 L121]`

```text
  Position:  White: Kg1, Qe3, Bf4, Nf5, pawns c5, d4, f2, g2, h2. Black: Kf7,
             Qc6, Rh8, Be1, Ba6, pawns b5, d5, f6, g7, h7. White to move.
  Line:      1.Qe7+ Kg6 2.g4 Bxf2+ 3.Kxf2 Rg8 4.Nh4#. The queen checks on e7,
             the pawn takes a square, and the knight mates on h4.
  Idea:      The queen check forces the king to g6, and the pawn takes the last
             square before the knight mates. The lock is never opened.
  Source:    Resource file, puzzle 1349, Gormally-Gourlay 2005; first used in
             L54. FEN and line checked with python-chess; mate confirmed.
```

### Example 29 · The queen on b3 `[C8 L142]`

```text
  Position:  White: Kh2, Qg3, Re7, Nh6, pawns f2, g2, h3. Black: Kh8, Qa4, Re8,
             Nh5, pawns a5, b4, g7, h7. White to move.
  Line:      1.Qb3 Qxb3 2.Rxe8+ Qg8 3.Rxg8#. The queen offers herself on b3,
             the queen takes, and the rook mates on g8.
  Idea:      The queen offer attacks the queen and takes her off the eighth
             rank, and the rook mates. One move, one weakness used.
  Source:    Resource file, puzzle 1432, Nunn-Miroslaw 1987; first used in L62.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 30 · The queen on b4 `[C8 L142]`

```text
  Position:  White: Kc1, Qf4, Re1, Rg3, Bd3, Ne5, pawns a2, b2, c2, d5, f2, g2,
             h5. Black: Ke7, Ra8, Re8, Bc8, Nd8, Nf8, pawns a7, b7, c7, e6, f5,
             h7. White to move.
  Line:      1.Qb4+ c5 2.dxc6+ Kf6 3.Qh4#. The queen checks on b4, the pawn
             blocks on c5, and the pawn takes on c6 with check.
  Idea:      The check attacks the defender and the capture opens the diagonal,
             and the mate comes on h4.
  Source:    Resource file, puzzle 9097, Fridman-Arcimenia 1996; first used in
             L57. FEN and line checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C1 L78]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the tactics module, the knight-fork lesson in two parts (about twenty-five exercises). Sent 2026-12-07. Also: "Chess Mastery Manual: 400 to 3000 Elo", sent 2026-12-07.
- `[C12 L21]` From the first lesson of the fork section: the definition, the two kinds and the extra names. Examples 1 and 2 are the two boards sent with it. Example 3 is marked schematic: the transcript describes the royal fork but sends no board for it, so it uses the board of Example 2 with the king on g6, a queen on f7 and no rook.
- `[C12 L22]` From the second lesson of the fork section. Both examples are the boards sent with it, and both follow the answers the transcript gives. The mate and the tempo move in them were checked here on the boards.
- `[C12 L23]` From the lesson on the triple fork. Both examples are the boards sent with it, and both follow the answers the transcript gives. The list of targets in each example was checked here on the board.
- `[C12 L24]` From the lesson on the unstoppable fork. Each example is one board sent with it, and each follows the answer the transcript gives. The squares that no black piece can reach were checked here on the boards.
- `[C12 L25]` From the lesson on moving a knight to a forking square with tempo. The transcript gives three boards; two came with it and are written here. The third, a board with a queen on e8, a rook on c8 and a bishop on h2, was not sent, so it is not written. The lines of the two examples were checked here on the boards.
- `[C12 L28]` From the lesson that mixes all the forks and names no forking piece. No boards came with it: the transcript walks through eleven positions and never says which piece forks. Every example here is schematic, built from those ideas, and every line was checked with Stockfish 19.
- `[C5 L81]` Lecture on the fork, 12/9/2026. The examples are level 3 puzzles; the lecture's games are not in the files.
- `[C4 L73]` Garry Kasparov against Gorgui Gueye, Cannes simultaneous 1988, 1-0. White played 20.Nd7, hitting the queen on b6; 21.Nxb6 and 22.Nxa8 won the queen and the rook.
- `[C8 L121]` Transcript: the lecture on the checks on h7 and h8 and the knight check on d7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14379, first used in L73. Example 2 repeats puzzle 1349, first used in L54.
- `[C8 L142]` Transcript: the lecture on the knight check on e6 and the capture on h7, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1432, first used in L62. Example 2 repeats puzzle 9097, first used in L57.

