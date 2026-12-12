# U054 · The quiet move: no check, no capture, no mercy

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U004](../part-01/U004-pawn-moves.md) How the pawn moves and captures, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](U026-what-tactic.md) What a tactic is, and why tactics decide games, [U030](U030-pin.md) The pin: absolute and relative, [U037](U037-discovered-check.md) Discovered check and double check, [U043](U043-interference.md) Interference: put a piece in the way, [U047](U047-counter-threat.md) The counter-threat: answer with a bigger threat

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *zugzwang* → [U055](U055-zugzwang.md); *escape square* → [U059](../part-05/U059-mating-net.md); *spice* → [U124](../part-07/U124-spices.md); *common square* → [U126](../part-07/U126-common-squares.md); *liberation* → [U127](../part-07/U127-liberation.md); *lock* → [U128](../part-07/U128-lock-king.md); *open file* → [U148](../part-08/U148-rook-files.md); *blockade* → [U168](../part-09/U168-passed-pawns.md); *pawn break* → [U172](../part-09/U172-pawn-breaks.md).

**Merges 12 source lessons:** C12 L49 *The Quiet Move: No Check, No Capture, No Mercy*; C5 L43 *When A Quiet Move Wins*; C5 L69 *The Quiet Killer Move*; C5 L162 *The Quiet Move*; C5 L178 *The Quiet Mate*; C3 L30 *The Quiet Move*; C8 L169 *Check First, Then The Quiet Move*; C8 L172 *The Quiet Threat That Opens The File*; C8 L182 *Debug The Variation With A Quiet Move*; C8 L224 *No Calculation Needed*; C8 L242 *The Quiet Move That Takes A Square*; C8 L249 *The Quiet Knight After The Queen Goes*

## Key rules

- The quiet move is the one you skip. `[C12 L49]`
- It makes two threats, or one that cannot be met. `[C12 L49]`
- The king is often the target. `[C12 L49]`
- It is usually a small move. `[C12 L49]`
- It is often a retreat. `[C12 L49]`
- The check comes next. `[C12 L49]`
- A quiet move can win when every check fails. `[C5 L43]`
- A blockade is a quiet pin. `[C5 L43]`
- A check that runs into a defensive resource is a lost tempo. `[C5 L43]`
- A move that takes an escape square can be better than a check. `[C5 L43]`
- The quiet move usually defends or blocks, and it still threatens. `[C5 L43]`
- The pattern is common in endgames and in attacks on the pawn fence. `[C5 L43]`
- If the forcing moves do not win, stop and think quietly. `[C5 L43]`
- The hunt starts with a check. `[C5 L69]`
- Then a quiet move can win. `[C5 L69]`
- A quiet move can be the only win. `[C5 L69]`
- The move often takes a square, not a piece. `[C5 L69]`
- A threat of mate is enough. `[C5 L69]`
- The position must be checked by engine or by hand. `[C5 L69]`
- The moment feels slow. `[C5 L69]`
- The last move of a combination is often quiet. `[C5 L162]`
- A quiet move takes a square. `[C5 L162]`
- Your own king can do it. `[C5 L162]`
- It needs a calm position. `[C5 L162]`
- It takes the escape square. `[C5 L162]`
- Look for it before the check. `[C5 L162]`
- It is part of the calculation. `[C5 L162]`
- The killer move is not a check. `[C5 L178]`
- A check can be the mistake. `[C5 L178]`
- Take the escape square first. `[C5 L178]`
- The position must be quiet for him. `[C5 L178]`
- Look for the threat of mate. `[C5 L178]`
- Calculate the quiet move too. `[C5 L178]`
- The count comes first. `[C3 L30]`

## The concept, point by point

1. THE QUIET MOVE IS THE ONE YOU SKIP. The eye looks for checks and captures, so the strong quiet move stays hidden. `[C12 L49]`
2. IT MAKES TWO THREATS, OR ONE THAT CANNOT BE MET. That is the whole of it: a threat the enemy cannot answer. `[C12 L49]`
3. THE KING IS OFTEN THE TARGET. A quiet queen or rook move takes squares from the king before any check is given. `[C12 L49]`
4. IT IS USUALLY A SMALL MOVE. One square, one file, one rank. `[C12 L49]`
5. IT IS OFTEN A RETREAT. The piece steps back to a square where it is safe and where it sees more. `[C12 L49]`
6. THE CHECK COMES NEXT. The quiet move prepares the mate; the mate itself is easy. `[C12 L49]`
7. A QUIET MOVE CAN WIN WHEN EVERY CHECK FAILS. The forcing list is a way to start, not a law. `[C5 L43]`
8. A BLOCKADE IS A QUIET PIN. The blocked pawn cannot advance and the piece in front of it cannot be pushed away. `[C5 L43]`
9. A CHECK THAT RUNS INTO A DEFENSIVE RESOURCE IS A LOST TEMPO. Find the resource first, then look for the move that stops it. `[C5 L43]`
10. A MOVE THAT TAKES AN ESCAPE SQUARE CAN BE BETTER THAN A CHECK. The mate needs the squares, not the check. `[C5 L43]`
11. THE QUIET MOVE USUALLY DEFENDS OR BLOCKS, AND IT STILL THREATENS. That double job is why it wins. `[C5 L43]`
12. THE PATTERN IS COMMON IN ENDGAMES AND IN ATTACKS ON THE PAWN FENCE. A blockade works on both wings. `[C5 L43]`
13. IF THE FORCING MOVES DO NOT WIN, STOP AND THINK QUIETLY. The board is telling you the line is closed. `[C5 L43]`
14. THE HUNT STARTS WITH A CHECK. Drive the king first, so that it has no way back. `[C5 L69]`
15. THEN A QUIET MOVE CAN WIN. With the king short of squares, one calm move ends the game. `[C5 L69]`
16. A QUIET MOVE CAN BE THE ONLY WIN. Sometimes no check works at all. `[C5 L69]`
17. THE MOVE OFTEN TAKES A SQUARE, NOT A PIECE. It is small, and it is worth more than the checks. `[C5 L69]`
18. A THREAT OF MATE IS ENOUGH. A quiet move that makes a mate threat forces him as much as a check does. `[C5 L69]`
19. THE POSITION MUST BE CHECKED BY ENGINE OR BY HAND. Quiet moves are easy to doubt, so prove them. `[C5 L69]`
20. THE MOMENT FEELS SLOW. In a sharp game, a slow move is often the best move. `[C5 L69]`
21. THE LAST MOVE OF A COMBINATION IS OFTEN QUIET. It is not a check, but it wins. `[C5 L162]`
22. A QUIET MOVE TAKES A SQUARE. It removes the one square his king needs and leaves him without an answer. `[C5 L162]`
23. YOUR OWN KING CAN DO IT. A king move can give a discovered check or close a square. `[C5 L162]`
24. IT NEEDS A CALM POSITION. A quiet move works when he has no check and no good move. `[C5 L162]`
25. IT TAKES THE ESCAPE SQUARE. If his king can step back, remove that square first. `[C5 L162]`
26. LOOK FOR IT BEFORE THE CHECK. A check that lets the king out is worse than a quiet move that keeps him in. `[C5 L162]`
27. IT IS PART OF THE CALCULATION. Add the quiet move to your list of candidate moves. `[C5 L162]`
28. THE KILLER MOVE IS NOT A CHECK. A quiet move that takes the last square mates. `[C5 L178]`
29. A CHECK CAN BE THE MISTAKE. A check lets his king step out of the net. `[C5 L178]`
30. TAKE THE ESCAPE SQUARE FIRST. Then the check mates on the next move. `[C5 L178]`
31. YOUR OWN KING CAN DO IT. A king move can give a discovered check. `[C5 L178]`
32. THE POSITION MUST BE QUIET FOR HIM. If he has a check of his own, the quiet move fails. `[C5 L178]`
33. LOOK FOR THE THREAT OF MATE. A move that threatens mate is a forcing move. `[C5 L178]`
34. CALCULATE THE QUIET MOVE TOO. Put it on your list with the checks and the captures. `[C5 L178]`
35. A QUIET MOVE ADDS A THREAT WITHOUT MAKING ONE, and it wins when every reply leaves the opponent worse than he was. `[C3 L30]`
36. THE COUNT COMES FIRST: his checks, his captures, and then the number of his moves that do not lose something. `[C3 L30]`
37. QUIET MOVES ARE JUDGED BY HIS REPLIES, not by what your move attacks. If every reply costs a square, the quiet move is the winning move. `[C3 L30]`
38. A QUIET MOVE IS WORTH NOTHING IF HE HAS A FORCING REPLY, so the checks and captures are counted before the move is played and not after. `[C3 L30]`
39. THE POSITION FOR IT IS THE ONE WHERE HIS PIECES ARE PINNED OR TIED, since a piece that cannot move cannot answer a threat it does not see. `[C3 L30]`
40. THE FINAL POSITION IS USUALLY HIS ZUGZWANG and not your combination: the game ends because he has to move, not because you took something. `[C3 L30]`
41. The rook check on f3 was dropped at once, because nothing followed. `[C8 L169]`
42. The rook capture on g7 was kept. It exposed the king and opened access to squares like h7. That is liberation spice. `[C8 L169]`
43. The queen check on f7 was next, and after the king went to h6, the rook check on f6 won the queen. `[C8 L169]`
44. When the king went to h8 instead, the quiet queen move to h5 made a mate threat on h7, and the rook was on the file that carried it. `[C8 L169]`
45. When a pawn blocked with h6, the quiet queen move to f7 was a killer move: the mate threat on h7 could not be met. `[C8 L169]`
46. When the king went to g5, the rook check on f5 made a killer square on h5, and the queen mate on h5 came at once. `[C8 L169]`
47. Black to play. The checks were few, and the only queen check on g2 gave nothing. `[C8 L172]`
48. The captures were few too. One lost the queen and the other led to a lost position. `[C8 L172]`
49. So the major threats were the only source of ideas. A major threat is a mate threat or an attack on the enemy queen. `[C8 L172]`
50. The rook move to e2 was the major threat. It also meant that the h2 square would be free when the queen moved away. That is liberation spice. `[C8 L172]`
51. The queen had to move, and the queen check on f3 came. `[C8 L172]`
52. The rook check on h2 was then mate. The quiet threat did the work. `[C8 L172]`
53. The checks were listed: the queen check on g7 and the queen captures on f8 and h7. All were dropped, because the spice was not usable. `[C8 L182]`
54. The queen capture on h7 opened the h-file, but the rook was taken and Black had time to defend. White did not have the pieces to use it. `[C8 L182]`
55. The major threats were next. The rook move to h3 made a mate threat, but the bishop could take on h3. That was the flaw. `[C8 L182]`
56. So the flaw was fixed from the start. The knight move to g4 interfered, but it was short lived, because the bishop took on g4. `[C8 L182]`
57. The knight move to f5 was the answer. It locked the bishop in and took the h3 square away from it. That is anti-liberation: you close a line for the enemy. `[C8 L182]`
58. Then the rook move to h3 worked, and the queen capture on h7 and the queen check on g7 were both mate threats. `[C8 L182]`
59. Three checks were on the board: the rook check on a7 and the knight checks on g5 and e5. `[C8 L224]`
60. The rook check on a7 was dropped at once. There were not enough pieces to follow it up, so there was no follow-up at all. An attack without a follow-up is not a candidate. `[C8 L224]`
61. The knight check on g5 was played even though the knight was attacked. That is the point: do not defend before you look at your forcing moves. `[C8 L224]`
62. The check made a killer square at once, and that gave a mate. If the king took on f6, the rook took the killer square and the king had no escape. `[C8 L224]`
63. If the king went to f8, another killer square appeared, and the rook took it with mate. `[C8 L224]`
64. So no long calculation was needed. The right move came first, and the win followed from the killer squares. The knight check on e5 was not clear at all, so the order of the moves mattered. `[C8 L224]`
65. The king was in a cage before any move was played. The transcript calls the cage a spice that is already on the board. `[C8 L242]`
66. Four checks were there, and each of them gave the king an escape square. Checking all checks was counterproductive here. `[C8 L242]`
67. The captures were tested and dropped. The rook capture on d6 lost the rook and opened the cage. `[C8 L242]`
68. The rook capture on c4 lost the rook and gave the king the square g5. `[C8 L242]`
69. The win was a quiet move that took the last escape square and threatened a mate in one. `[C8 L242]`
70. The transcript calls this a major threat made by a quiet move, and it says that taking an escape square often makes a mate in one threat. `[C8 L242]`
71. Two checks were on the board, and the transcript calls one of them a sacrifice with a point. `[C8 L249]`
72. The queen capture on h2 was kept. The king had to take, so the check cost the queen and pulled the king to h2. `[C8 L249]`
73. The rook check on h4 was played next, and the king had to go to g1. `[C8 L249]`
74. Two more checks were there, and both were dropped. Each one freed the king from the cage, and no follow up existed. `[C8 L249]`
75. The win was a quiet knight move to g3. It held the square g1 and threatened the rook mate on h1. `[C8 L249]`
76. White had no defence. Every white move lost to the rook mate on h1, as the transcript says. `[C8 L249]`

## Process: how to apply it

1. Ask what the enemy can answer if you give a check. `[C12 L49]`
2. Look for the move that takes his answers away. `[C12 L49]`
3. Check that the move is safe: nothing can take the piece. `[C12 L49]`
4. Name the threat, and see if he has a defence. `[C12 L49]`
5. Play the check or the mate on the next move. `[C12 L49]`
6. Calculate the forcing moves until one resource stops each of them. `[C5 L43]`
7. Name that resource and the square it uses. `[C5 L43]`
8. Find the move that blocks the resource and keeps your threat. `[C5 L43]`
9. Play it, then check what he can do against the new threat. `[C5 L43]`
10. Drive the king with checks until it has no way back. `[C5 L69]`
11. Count the squares it still has. `[C5 L69]`
12. Find the quiet move that takes one of them. `[C5 L69]`
13. Check his best reply, then play it. `[C5 L69]`
14. Find his last safe square. `[C5 L162]`
15. See if a quiet move takes it. `[C5 L162]`
16. Check that he has no counter check. `[C5 L162]`
17. Mate on the next move. `[C5 L162, C5 L178]`
18. Find his last free square. `[C5 L178]`
19. Take it with a quiet move. `[C5 L178]`
20. Confirm that he has no check. `[C5 L178]`
21. Drop the checks with no follow-up. `[C8 L169]`
22. Take the piece that exposes the king. `[C8 L169]`
23. Give the check that wins material first. `[C8 L169]`
24. When the enemy defends, look for a quiet mate threat. `[C8 L169]`
25. Name the square the mate needs. `[C8 L169]`
26. Give the check that opens that square. `[C8 L169]`
27. List the checks and drop the ones that give nothing. `[C8 L172]`
28. List the captures and drop the ones that lose the queen. `[C8 L172]`
29. Look for a mate threat or an attack on the queen. `[C8 L172]`
30. Note the square the enemy queen must leave. `[C8 L172]`
31. Play the check that uses that square. `[C8 L172]`
32. Mate on the square the queen has left. `[C8 L172]`
33. List the checks and drop the ones with no usable spice. `[C8 L182]`
34. Try the mate threat and find the flaw. `[C8 L182]`
35. Fix the flaw with an earlier move. `[C8 L182]`
36. Close the line the defender needs. `[C8 L182]`
37. Play the threat again, now without the flaw. `[C8 L182]`
38. Mate with the two threats you have. `[C8 L182]`
39. List the checks. `[C8 L224]`
40. Drop the ones with no pieces to follow up. `[C8 L224]`
41. Do not defend a piece before you list your checks. `[C8 L224]`
42. Play the check that makes a killer square. `[C8 L224]`
43. Prepare the mate for both king moves. `[C8 L224]`
44. Keep the calculation short when the squares do the work. `[C8 L224]`
45. Look at the cage first, before the checks. `[C8 L242]`
46. Test the checks, and see which one opens the cage. `[C8 L242]`
47. Drop the captures that lose material for a square. `[C8 L242]`
48. Find the quiet move that takes the last escape square. `[C8 L242]`
49. Name the mate in one it threatens. `[C8 L242]`
50. Give the queen on a check that pulls the king. `[C8 L249]`
51. Follow with the check that puts the king in a corner. `[C8 L249]`
52. Drop the checks that free the king. `[C8 L249]`
53. Find the quiet move that holds the escape square. `[C8 L249]`
54. Mate with the rook on the open file. `[C8 L249]`

## Tips

1. When every check fails, stop and look for a quiet move. `[C12 L49]`
2. A quiet move that covers a flight square is worth more than a check. `[C12 L49]`
3. The best quiet move is the one the enemy cannot copy. `[C12 L49]`
4. Look for the retreat: back is often stronger than forward. `[C12 L49]`
5. Count the enemy's legal replies; if all lose, the quiet move is right. `[C12 L49]`
6. When the checks all fail, name his defensive resource. `[C5 L43]`
7. Look for the move that blocks a pawn or covers a square. `[C5 L43]`
8. A quiet move that also makes a threat is the best kind. `[C5 L43]`
9. Drive the king first, then look for the quiet move. `[C5 L69]`
10. Ask which square the quiet move takes. `[C5 L69]`
11. A mate threat is as strong as a check. `[C5 L69]`
12. Ask what his king can still do. `[C5 L162]`
13. Take the escape square before you check. `[C5 L162]`
14. Look at your own king moves too. `[C5 L162]`
15. Ask which square his king still has. `[C5 L178]`
16. Take it before you check. `[C5 L178]`
17. Count his checks against you. `[C5 L178]`
18. A quiet threat can be stronger than a check. `[C8 L169]`
19. A mate in one is a major threat. `[C8 L169]`
20. A capture exposes the king and opens squares. `[C8 L169]`
21. Look at the file your rook can reach. `[C8 L169]`
22. A major threat can be an attack on the queen. `[C8 L172]`
23. The enemy queen can block a square you need. `[C8 L172]`
24. A quiet threat can win when the checks do not. `[C8 L172]`
25. Look at the file behind the enemy queen. `[C8 L172]`
26. A flaw in a line points to a new candidate move. `[C8 L182]`
27. Closing a line for the enemy is anti-liberation. `[C8 L182]`
28. Short-lived interference can be enough if it is forced. `[C8 L182]`
29. Fix the variation, then run it again. `[C8 L182]`
30. An attack with no follow-up is not a candidate. `[C8 L224]`
31. A knight can be attacked and still be the right move. `[C8 L224]`
32. Killer squares save you calculation. `[C8 L224]`
33. The order of the checks decides the win. `[C8 L224]`
34. A cage is worth more than a check. `[C8 L242]`
35. A check that frees the king is a bad check. `[C8 L242]`
36. The last escape square is the whole position. `[C8 L242]`
37. A quiet move can be the strongest move on the board. `[C8 L242]`
38. A sacrifice with a point is a forced move, not a gamble. `[C8 L249]`
39. The quiet move is often the one that holds a square. `[C8 L249]`
40. A pin can make a quiet move work. `[C8 L249]`
41. When the enemy has no answer, the line is over. `[C8 L249]`

## When to use it

1. When the enemy king has one flight square left. `[C12 L49]`
2. When your queen can cut off a rank or a file without a check. `[C12 L49]`
3. When a knight needs one more square covered before the mate. `[C12 L49]`
4. When every check meets one defence, stop checking. `[C5 L43]`
5. When his pawn is the resource, blockade it. `[C5 L43]`
6. When the king has escape squares, take them before you check. `[C5 L43]`
7. When the position is closed, accept the quiet move. `[C5 L43]`
8. When every check fails, look for the quiet move. `[C5 L69]`
9. When his pieces are tied, a calm move wins. `[C5 L69]`
10. When the mate threat cannot be met, the move is enough. `[C5 L69]`
11. When the king can walk back, check first. `[C5 L69]`
12. When every check lets him out. `[C5 L162, C5 L178]`
13. When your king can close a square. `[C5 L162]`
14. When he is in a net already. `[C5 L162, C5 L178]`
15. When his pieces are tied down. `[C5 L162]`
16. When your king can join the attack. `[C5 L178]`
17. When you see a mate threat. `[C5 L178]`
18. Before any forcing move, count his replies; if the count is two or three and all are bad, look for the quiet move instead. `[C3 L30]`
19. Keep the queen behind the rooks on a file and improve the worst piece, in that order. `[C3 L30]`
20. When your opponent is tied down, do not open the position; bring one more piece to the square he cannot defend. `[C3 L30]`
21. When you are the one tied down, look for the pawn break or the sacrifice that changes the position, because waiting loses. `[C3 L30]`
22. The king has no air: look at the quiet mate threat. `[C8 L169]`
23. A piece is hanging: look at the mate first. `[C8 L169]`
24. The king steps to g5: check on f5. `[C8 L169]`
25. The mate square is h5: use it. `[C8 L169]`
26. No good checks: look at the major threats. `[C8 L172]`
27. The queen guards a square: attack it. `[C8 L172]`
28. The queen must move: use the square it left. `[C8 L172]`
29. The mate is on the file: play it. `[C8 L172]`
30. Your threat has one defence: block that defence first. `[C8 L182]`
31. A bishop needs a diagonal: take it. `[C8 L182]`
32. Two mates are ready: the defence cannot meet both. `[C8 L182]`
33. A quiet move helps the tactic: play it. `[C8 L182]`
34. Your rook checks but nothing follows: drop it. `[C8 L224]`
35. Your knight is attacked: check with it anyway. `[C8 L224]`
36. The king can go two ways: prepare both mates. `[C8 L224]`
37. The killer square is free: mate on it. `[C8 L224]`
38. The king is caged: do not check it. `[C8 L242]`
39. All escapes are covered: look for the mate in one. `[C8 L242]`
40. A capture opens the cage: drop it. `[C8 L242]`
41. The king has one square: hunt that square. `[C8 L249]`
42. A check frees the king: drop it. `[C8 L249]`
43. Mate in one is near: find the quiet move first. `[C8 L249]`

## Limits, exceptions and contrary cases

1. A quiet move that does nothing is a lost tempo, and the enemy uses it. If the enemy can meet your threat with one move of his own, or can start a counter threat, the quiet move was not worth it. The move is correct only when every reply loses, or when the mate follows whatever he plays. `[C12 L49]`
2. A quiet move in a sharp position can lose a tempo and the attack. Play it only when you can name the resource it stops. `[C5 L43]`
3. A quiet move in a sharp position can lose a tempo and the attack. Play it only when you can name the square it takes. `[C5 L69]`
4. A quiet move in a sharp position gives him a free move. Use it only when he has no threat of his own. `[C5 L162, C5 L178]`
5. A quiet move is only strong when the opponent is short of good moves. In the same game the same kind of waiting was played while Black still had a rook sacrifice that forced a draw, and the quiet move did nothing about it. The rule is the count of his replies and not the beauty of the move. `[C3 L30]`
6. A quiet move can give the enemy a tempo for a check, and the mate threat can be met by a defence you missed. The transcript's line wins in each branch. Count the enemy checks first. `[C8 L169]`
7. The enemy may not move the queen at all, and the quiet threat may give a tempo for a counter attack. The transcript's line mates at once. Check the other replies first. `[C8 L172]`
8. The blocking move can be taken, and the enemy may find another defence. The transcript's line wins in each branch. Count the replies to the blocking move first. `[C8 L182]`
9. No board image came with this lecture, so the position could not be checked and no example is taken from it. The method above is what the lecture teaches. `[C8 L224]`
10. The bank position for puzzle id 691 was checked with python-chess. The pawn move on h4 is legal there, but the recorded line needs a black rook that can check on a3 and a white pawn on b2, and neither one is on the board. No example comes from that id. `[C8 L242]`
11. The bank's record for puzzle id 721 holds a different board. The FEN of that id sits one record back, in the record of puzzle 720, and the line mates there with a white waiting move. Example 1 uses that position; the report says the same. `[C8 L249]`

## Examples

### Example 1 · The queen steps to c6 and mates `[C12 L49]`

```text
  Position:  White: king e2, queen h6, pawns a6, c4, d3 and e4. Black:
             king a7, queen e7, pawns b6, c7, e5 and h4. White to move.
  Line:      1. Qc6 Qd7 2. Qb7#.
  Idea:      The queen does not check; it takes b7 and a8 from the king.
             Every black reply loses, and the mate comes on b7.
  Source:    Board from the puzzle file, checked with the engine:
             1. Qc6 is its first choice, mate in 2.
```

### Example 2 · The rook steps to c7 `[C12 L49]`

```text
  Position:  White: king g1, rook d7, bishop b6, knight c5, pawns b2, c2,
             e5, g2 and h2. Black: king b8, rook h8, bishop g7, knight
             f5, pawns d5, e6, f4, f7 and h7. White to move.
  Line:      1. Rc7 Bf6 2. Nd7+ Ka8 3. Ra7#.
  Idea:      The rook moves to c7 without a check and cuts the king off
             from the seventh rank. The knight check then drives the king
             to a8, where the rook mates.
  Source:    Board from the puzzle file, checked with the engine:
             1. Rc7 is its first choice, mate in 3.
```

### Example 3 · The queen takes g5 and the net closes `[C12 L49]`

```text
  Position:  White: king g1, queen c1, rook c6, bishop h6, pawns a2, b2,
             d5, e2, f2, g3 and h2. Black: king g8, queen b7, rook d8,
             knight f6, pawns a6, b6, d6, e5, f7, g6 and h7. White to
             move.
  Line:      1. Qg5 Qe7 2. Rc7 Qf8 3. Qxf6 and the queen is won.
  Idea:      The queen comes to g5 with no check, and the knight f6 is
             attacked twice. The rook also hits the seventh rank, and
             Black cannot meet both.
  Source:    Board from the puzzle file, checked with the engine:
             1. Qg5 is its first choice, about +9.8.
```

### Example 4 · The bishop steps to e5 and mates `[C12 L49]`

```text
  Position:  White: king g2, queen f7, rook d1, bishop c7, knight d5,
             pawns b2, f2, g3 and h2. Black: king h8, queen c6, rook b5,
             bishop g7, knight b4, pawns g6 and h7. White to move.
  Line:      1. Be5 Qxd5+ 2. Rxd5 Bxe5 3. Rd8#.
  Idea:      The bishop moves to e5 with no check. The queen c6 must
             answer the threat, and the rook then mates on d8 with the
             queen's own support gone.
  Source:    Board from the puzzle file, checked with the engine:
             1. Be5 is its first choice, mate in 3.
```

### Example 5 · The rook goes back to a1 `[C12 L49]`

```text
  Position:  White: king c3, rooks h1 and g8, knight d6, pawns b2, b4,
             c5, d4, e5, f2 and g3. Black: king a6, rooks d7 and a8,
             bishop a4, knight f8, pawns c6, d5, e6, f5 and g6. White to
             move.
  Line:      1. Ra1 Rxd6 2. Rxa4+ Kb7 3. Rxa8 and the rook is won.
  Idea:      The rook retreats to a1, where it hits the bishop a4 and
             pins the a-file. The biggest move on the board is a step
             back.
  Source:    Board from the puzzle file, checked with the engine:
             1. Ra1 is its first choice, about +12.5.
```

### Example 6 · The knight steps to e5 `[C12 L49]`

```text
  Position:  White: king g2, rooks g3 and h6, knights f6 and g4, pawn f2.
             Black: king h8, queen c2, rook e7, knight h7, pawns a7 and
             d4. White to move.
  Line:      1. Ne5 Qa2 2. Ng6+ Kg7 3. Nxe7+ and the rook falls.
  Idea:      The knight comes to e5 with no check and makes two threats:
             the rook e7 and the mate on g6. Black cannot meet both.
  Source:    Board from the puzzle file, checked with the engine:
             1. Ne5 is its first choice, about +8.7.
```

### Example 7 · The rook steps to f8 for Black `[C12 L49]`

```text
  Position:  White: king f2, queen f6, rook d6, pawns a3, b2, c4, e2 and
             e3. Black: king g8, queen g4, rook e8, pawns g6 and h6.
             Black to move.
  Line:      1... Rf8 Qxf8+ 2. Kxf8 Rd4 and Black wins the queen.
  Idea:      The rook comes to f8 with no check and offers the exchange
             to the queen. She must take or lose her attack, and the rook
             then enters d4.
  Source:    Board from the puzzle file, checked with the engine:
             1... Rf8 is its first choice, about +5.7.
```

### Example 8 · The bishop steps to f6 for Black `[C12 L49]`

```text
  Position:  White: king g2, queen h4, bishops e1 and h5, knight d3,
             pawns a5, b3, c4, d5, f4 and h3. Black: king g8, queen c7,
             bishop g7, knights e4 and f8, pawns a6, b7, c5, d6 and f5.
             Black to move.
  Line:      1... Bf6 Qg5+ 2. Bxg5 fxg5 3. Nxg5 and Black is two points
             up with a winning attack.
  Idea:      The bishop comes to f6 with no check and offers itself. The
             queen has no good square, and every capture loses material.
  Source:    Board from the puzzle file, checked with the engine:
             1... Bf6 is its first choice, about +7.7.
```

### Example 9 · The bishop gives itself up `[C5 L43]`

```text
  Position:  White Kg1, Bc3, pawns h4 g2. Black Ke6, Bf5, pawns f6 g6 d5 a4.
             Black to move.
             FEN 8/8/4kpp1/3p1b2/p6P/2B5/6P1/6K1
  Line:      1...Bh3 2.gxh3 Kf5 3.Kf2 Ke4 4.Bxf6 d4 5.Be7 Kd3 6.Bc5 Kc4
             7.Be7 Kb3 and the pawns win.
  Idea:      The quiet bishop move gives the bishop away to reach a winning
             king position; no check was needed.
  Source:    "Opposite bishops usually draw....", level 9 file, puzzle 60.
```

### Example 10 · The rook takes the sixth rank `[C5 L43]`

```text
  Position:  White Kg1, Qe2, Re6, Rf1, Bd2, Nc3, pawns a5 d5 b2 c2 g2 h2.
             Black Kf7, Qc7, Ra8, Rf8, Bg7, Nc8, pawns b7 a6 f6 g6 h6 c5.
             White to move.
             FEN r1n2r2/1pq2kb1/p3Rppp/P1pP4/8/2N5/1PPBQ1PP/5RK1
  Line:      1.Rc6 Qd7 2.Rc7 and Black resigned. If 1...bxc6 then 2.Qe6
             mate.
  Idea:      The rook move is a threat on a square, not a check, and it
             cannot be met.
  Source:    "Radford v Kobylka", level 9 file, puzzle 175.
```

### Example 11 · The bishop goes to g1 `[C5 L69]`

```text
  Position:  White Nf5, Qd3, Bb1, Rd1, Kh1, pawns e4 a2 g2 h2. Black Kh8, Bb7,
             Rd7, Qe5, Bd4, pawns g7 a6 h6 b5. Black to move.
             FEN 7k/1b1r2p1/p6p/1p2qN2/3bP3/3Q4/P5PP/1B1R3K
  Line:      1...Bg1 and White resigned, because the mate on h2 or f2 cannot
             be stopped.
  Idea:      The bishop goes to the corner with no threat and no check; it takes
             the g1 square and opens the road to h2.
  Source:    "Never resign a won position!", level 5 file, puzzle 223.
```

### Example 12 · The bishop goes to h6 `[C5 L69]`

```text
  Position:  White Bg5, Qd4, Re1, Rf1, Kg1, pawns c2 g2 h2. Black Ra8, Bc8,
             Qd8, Kg7, Nf6, pawns b7 h7 d6 a5 f5 c4. White to move.
             FEN r1bq4/1p4kp/3p1n2/p4pB1/2pQ4/8/2P3PP/4RRK1
  Line:      1.Re8 Qxe8 2.Qxf6+ Kg8 3.Bh6 and Black resigned, because mate on
             g7 follows.
  Idea:      The bishop goes to h6 with a mate threat, and the rook sacrifice
             has already pulled the queen away from the defence.
  Source:    "Nimzovitch combination", level 5 file, puzzle 224.
```

### Example 13 · The queen goes to d7 `[C5 L162]`

```text
  Position:  White Kg3, Qc8, Rg6, Rg2, pawns d4 f4 c3 c2. Black Kf7, Qb1, Rh8,
             Rh5, pawns a7 b7 g7 d5 f5. White to move.
             FEN 2Q4r/pp3kp1/6R1/3p1p1r/3P1P2/2P3K1/2P3R1/1q6
  Line:      1.Qd7+ Kxg6 2.Kf2+ Kf6 3.Qxg7+ Ke6 4.Rg6 mate.
  Idea:      The king move to f2 is quiet and gives a discovered check, and the
             mate then follows because the black king has no square.
  Source:    "Heavyweight KO", level 7 file, puzzle 242.
```

### Example 14 · The rook goes to e8 `[C5 L162]`

```text
  Position:  White Qf7, Bc4, Re1, Kg1, pawns b3 h3 a2 c2 d2 f2 g2. Black Kh8,
             Qd8, Ra8, Bd7, Bf6, pawns a7 b7 h7 d6 g6 f5. White to move.
             FEN r2q3k/pp1b1Q1p/3p1bp1/5p2/2B5/1P5P/P1PP1PP1/4R1K1
  Line:      1.Re8+ Bxe8 2.Qf8 mate. If 1...Qxe8 then 2.Qxf6 mate.
  Idea:      The rook goes with check and the queen then mates on f8, and the
             quiet mate uses the square that the bishop and the queen guard.
  Source:    "Final twist", level 3 file, puzzle 129.
```

### Example 15 · The queen goes to d7 `[C5 L178]`

```text
  Position:  White Kg3, Qc8, Rg6, Rg2, pawns d4 f4 c3 c2. Black Kf7, Qb1, Rh8,
             Rh5, pawns a7 b7 g7 d5 f5. White to move.
             FEN 2Q4r/pp3kp1/6R1/3p1p1r/3P1P2/2P3K1/2P3R1/1q6
  Line:      1.Qd7+ Kxg6 2.Kf2+ Kf6 3.Qxg7+ Ke6 4.Rg6 mate.
  Idea:      The king move to f2 is quiet and gives a discovered check, and the
             mate then follows because his king has no square.
  Source:    "Heavyweight KO", level 7 file, puzzle 242.
```

### Example 16 · The queen takes on h4 `[C5 L178]`

```text
  Position:  White Qf6, Bg3, Kh2, pawn g2. Black Qe4, Ne6, Kg4, pawn h4. White
             to move.
             FEN 8/8/4nQ2/8/4q1kp/6B1/6PK/8
  Line:      1.Qxh4+ Kf5 2.Qh7+ and the black queen on e4 is won.
  Idea:      The first check takes the h4 pawn and the second check wins the
             queen, so the quiet move is the mate threat behind it.
  Source:    "Even GMs blunder (...gxh4??)", level 3 file, puzzle 192.
```

### Example 17 · the waiting before the storm `[C3 L30]`

```text
  Position:  Rubinstein v Nimzowitsch, San Sebastian 1912, round 22, after
             20...Ng5. White: Kg2, Qd2, Rd1, Rf1, Bb2, Nb1, pawns a2, b3,
             c4, e4, f2, g3, h2. Black: Kg8, Qf6, Ra8, Re5, Bf8, Nd7, Ng5,
             pawns a7, b7, c6, f7, g7, h7. White to move, a knight down, with
             the black rook on e5 and the black knight loose on g5.
  Line:      21.f4 Qg6 22.fxg5 Rxe4 23.Qxd7 Re2+ 24.Rf2, and Black's attack
             has run out at the moment White's queen reached the seventh.
  Idea:      White's quiet improvements came first, the queen to d2 and the
             rook to f1, and the pawn move only worked because they had.
  Source:    Rubinstein v Nimzowitsch, San Sebastian 1912, 1-0
```

### Example 18 · the checks that follow `[C3 L30]`

```text
  Position:  The same game, after 23.Qxd7. White: Kg2, Qd7, Rd1, Rf1, Bb2,
             Nb1, pawns a2, b3, c4, g3, g5, h2. Black: Kg8, Qg6, Ra8, Bf8,
             Re2, pawns a7, b7, c6, f7, g7, h7. Black to move, a rook and a
             knight for the queen, with checks to spend.
  Line:      23...Re2+ 24.Rf2 Qe4+ 25.Kg1 Bc5 26.Bd4 Bxd4 27.Qxd4 Re1+
             28.Rf1 Rxf1+ 29.Kxf1 Qh1+ 30.Kf2 Qxh2+ 31.Kf3, and Black's
             checks ran out before White's material did.
  Idea:      The side with checks must keep giving them, and the side with
             the pieces must keep the king on a square where the checks stop.
  Source:    Rubinstein v Nimzowitsch, San Sebastian 1912, 1-0
```

### Example 19 · The queen on h2 `[C8 L169]`

```text
  Position:  White: Kc1, Qh7, Rf1, Nc3, Nd4, pawns a2, b2, c2, g4. Black: Ke5,
             Qd8, Rc4, Re8, Bd7, pawns a7, b7, d6, e6, f7, g6. White to move.
  Line:      1.Qh2+ Kxd4 2.Qxd6+ Ke3 3.Qd3#. The queen checks on h2, the king
             takes the knight, and the queen mates on d3.
  Idea:      The checks pull the king across the board, and the last mate is a
             quiet one on d3. Every reply is forced.
  Source:    Resource file, puzzle 1389, Adorjan-Ostojic 1974; first used in
             L56. FEN and line checked with python-chess; mate confirmed.
```

### Example 20 · The queen on f7 `[C8 L169]`

```text
  Position:  White: Kg1, Qh5, Rc1, Re1, Bd3, Ne5, pawns a3, b2, d4, f2, g2, g3.
             Black: Kg8, Qd6, Rc8, Rd8, Bf6, Bb7, Nc7, pawns a7, b5, e6, g7,
             h6. White to move.
  Line:      1.Qf7+ Kh8 2.Ng6+ Kh7 3.Ne7+ Be4 4.Bxe4+ Kh8 5.Qg6 Bxe7
             6.Qh7#. The queen checks on f7, the knight comes in, and the queen
             mates on h7.
  Idea:      The checks come in the right order, and the mate on h7 is the
             quiet threat the king cannot meet. The knight is the spare piece.
  Source:    Resource file, puzzle 14040, Hodgson-Trevelman 1995; first used in
             L81. FEN and line checked with python-chess; mate confirmed.
```

### Example 21 · The rook on g2 `[C8 L172]`

```text
  Position:  White: Kg1, Qd6, Rd1, Bg3, Nf1, pawns b5, c4, f3, g2, h2. Black:
             Kg8, Qh5, Ra2, Bb7, Ne6, pawns b6, f7, g7, h7. Black to move.
  Line:      1...Rxg2+ 2.Kxg2 Qxf3+ 3.Kh3 Qh5+ 4.Bh4 Ng5+ 5.Kg3 Qf3#. The rook
             takes on g2 and is taken, and the queen mates on f3.
  Idea:      The rook takes the pawn in front of the king and the file opens.
             The queen and the knight finish the work on f3.
  Source:    Resource file, puzzle 617, Dearing-Kunte 1999; first used in L72.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 22 · The rook on g3 `[C8 L172]`

```text
  Position:  White: Ke2, Qe7, Rf2, Rf3, pawns a4, c5, d4, e5, g2. Black: Kg7,
             Qc1, Rf7, Rh7, pawns a7, b7, d5, e6, f4. White to move.
  Line:      1.Rg3+ fxg3 2.Qxf7+ Kh6 3.Rf6+ Kg5 4.Rg6+ Kh5 5.Qxh7+ Qh6
             6.Qxh6#. The rook offers itself on g3, and the queen mates on h6.
  Idea:      The rook offer takes the pawn off f4 and opens the file the rooks
             use. The queen mates on h6.
  Source:    Resource file, puzzle 632, Marotzke-Ruston 2001; first used in L74.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 23 · The rook on h7 `[C8 L182]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The first capture takes the defender of the king's squares, and the
             checks fix the flaw as they go. The pawn mates.
  Source:    Resource file, puzzle 6695, Neiman-Miles 1975; first used in L76.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 24 · The rook takes on g7 `[C8 L182]`

```text
  Position:  White: Kf2, Rc7, Nh5, pawns a2, b2, d4, g3, h4. Black: Kg6, Re4,
             Nh6, pawns a7, d5, e6, g7. White to move.
  Line:      1.Rxg7+ Kxh5 2.Rg5#. The rook takes on g7 with check, the king
             takes the knight on h5, and the rook mates on g5.
  Idea:      The first capture takes the defender of the king's squares, and the
             second check closes the last one. The mate is on g5.
  Source:    Resource file, puzzle 10538, Amura-Bulcourf 1996; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

- Example 1 - The Rook Goes To F1 `[C8 L224]` is the same position and line as U023 Example 31 ([U023](../part-03/U023-loose-pieces.md)).
- Example 2 - The Queen On B3 `[C8 L224]` is the same position and line as U031 Example 49 ([U031](U031-pin-exploit.md)).
### Example 25 · The pawn move that made the threat `[C8 L242]`

```text
  Position:  White: Kg1, Qg5, Rd8, Bb2, Be4, pawns a3, e2, e5, f2, g3, h2.
             Black: Kg8, Qb3, Rb8, Re8, Nb6, pawns a7, c5, c6, f7, g7. White
             to move.
  Line:      1.e6 Qxb2 2.exf7+ Kxf7 3.Qg6+ Kf8 4.Qxe8#. The pawn goes to e6
             and makes exf7+ a threat, and the forced line ends with the queen
             on e8.
  Idea:      The quiet pawn move is the strongest move in the position because
             of the position it leads to, not because it wins material at
             once. Judge the end of the line, and the pawn move makes sense.
  Source:    Resource file, puzzle 490, Olafsson-Alexander 1956; first used in L14. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 26 · The bishop on c5 `[C8 L242]`

```text
  Position:  White: Ke1, Qe6, Rd1, Rh1, Bd4, Nc3, Ng5, pawns a2, b2, c2, e4,
             g2, h2. Black: Kd8, Qc7, Ra8, Rf8, Bg7, Bc8, Nd7, Ne8, pawns a7,
             b7, c6, g6, h7. White to move.
  Line:      1.Bc5 Qa5 2.Qe7+ Kc7 3.Qd6+ Nxd6 4.Ne6+ Kb8 5.Bxd6+ Qc7
             6.Bxc7#. The bishop makes the threat, and the last capture mates
             on c7.
  Idea:      The bishop move is not a check. It takes the queen's squares and
             threatens the mate, and the opponent must react. The mate comes on
             c7.
  Source:    Resource file, puzzle 6695, Barczay-Spiridonov 1980; first used in L76. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 27 · The queen on h2 `[C8 L249]`

```text
  Position:  White: Kh1, Qe1, Rc1, Re2, Bd2, Bf3, pawns a5, b4, c3, e5, f2, g2, h2. Black: Kg7, Qh4,
             Rc4, Re8, Ba7, Nf5, pawns a6, b5, d5, e6, f7, g5, h5. Black to move.
  Line:      1.Qxh2+ Kxh2 2.Rh4+ Kg1 3.Ng3 Rd1 4.Rh1#. The queen takes on h2 and the king takes it.
             The rook checks on h4, the knight goes to g3, and the rook mates on h1.
  Idea:      The queen goes first, and the point is the quiet knight move on g3. The knight holds
             the square g1, so the rook mate on h1 cannot be stopped. The transcript calls the pin
             on the h-file the reason the knight works.
  Source:    Resource file, puzzle id 721 given by the user. The bank keeps the FEN and the hint for
             that line one record back, at puzzle 720, game Reshevsky-Ivanovic, Skopje 1976. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 28 · The rook on g3 `[C8 L249]`

```text
  Position:  White: Ke2, Qe7, Rf2, Rf3, pawns a4, c5, d4, e5, g2. Black: Kg7,
             Qc1, Rf7, Rh7, pawns a7, b7, d5, e6, f4. White to move.
  Line:      1.Rg3+ fxg3 2.Qxf7+ Kh6 3.Rf6+ Kg5 4.Rg6+ Kh5 5.Qxh7+ Qh6
             6.Qxh6#. The rook offers itself on g3, and the queen mates on h6.
  Idea:      The rook move is a threat the pawn must answer, and the mate comes
             on h6. The threat is the whole point.
  Source:    Resource file, puzzle 632, Marotzke-Ruston 2001; first used in L74. FEN and line
             checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C12 L49]` From the section on quiet moves. A quiet move gives no check and takes nothing. It creates a threat that cannot be met, and that is why it is the hardest move to see. The transcripts give the idea; the eight boards here are real game positions from the puzzle file, and every line was checked with Stockfish 19.
- `[C5 L43]` Lecture on quiet moves that beat forcing moves, 12/9/2026. The examples are level 9 puzzles; the lecture's own game is not in the files.
- `[C5 L69]` Lecture on the quiet move in a king hunt, 12/9/2026. The examples are level 5 puzzles; the lecture's games are not in the files.
- `[C5 L162]` Lecture on the quiet move, 12/9/2026. The examples are level 7 and level 3 puzzles; the lecture's game is not in the files.
- `[C5 L178]` Lecture on the mate that needs a quiet move, 12/9/2026. The examples are level 7 and level 3 puzzles; the lecture's games are not in the files.
- `[C3 L30]` A game between the two men who wrote about the idea, in which the strongest moves are rook and queen moves that attack nothing at all.
- `[C8 L169]` Transcript: the lecture on the rook capture on g7 and the quiet queen moves, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1389, first used in L56. Example 2 repeats puzzle 14040, first used in L81.
- `[C8 L172]` Transcript: the lecture on the rook move to e2, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 617, first used in L72. Example 2 repeats puzzle 632, first used in L74.
- `[C8 L182]` Transcript: the lecture on the knight move to f5 that blocks the bishop, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 6695, first used in L76. Example 2 repeats puzzle 10538, first used in L52.
- `[C8 L224]` Transcript: the lecture on the rook check on a7 and the knight check on g5, sent 10.12.2026. No board image came with this lecture, so Example 1 repeats puzzle 14155, first used in L82, and Example 2 repeats puzzle 1432, first used in L62.
- `[C8 L242]` Transcript: the lecture on the checks that free a caged king, the rook captures and the quiet pawn move on h4, sent 10.12.2026. The user gave puzzle id 691. That position was checked and does not fit the lecture, so the two examples below are checked examples of the same method.
- `[C8 L249]` Transcript: the lecture on the queen capture on h2, the rook check on h4 and the quiet knight move on g3, sent 10.12.2026. The user gave puzzle id 721, and Example 1 is that puzzle.

