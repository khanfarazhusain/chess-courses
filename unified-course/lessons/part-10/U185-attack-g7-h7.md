# U185 · Attacking g7, h7, f7 and h6

*Part 10: Attack and defence*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U006](../part-01/U006-en-passant.md) En passant, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U011](../part-01/U011-castling.md) Castling, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U027](../part-04/U027-double-attack.md) The double attack: one move, two targets, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U042](../part-04/U042-overload.md) The overloaded defender, [U051](../part-04/U051-back-rank.md) The back rank, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U099](../part-06/U099-development.md) Development: what it really means and the development race, [U100](../part-06/U100-centre.md) The centre: occupy it or control it from a distance, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U116](../part-07/U116-calc-eval-one.md) Calculation and evaluation are one skill, [U130](../part-07/U130-targets-first.md) Targets before moves; dream the final position first, [U144](../part-08/U144-bishop-pair.md) The bishop pair, and how to play against it, [U148](../part-08/U148-rook-files.md) Rooks on open and semi-open files; batteries; doubling, [U149](../part-08/U149-seventh-rank.md) The seventh rank, [U150](../part-08/U150-rook-lift.md) Rook lifts and rook pivots, [U155](../part-08/U155-weakness-create.md) Weaknesses: only exploitable ones count, and how to create them, [U158](../part-08/U158-exchange-sac.md) The positional exchange sacrifice, [U159](../part-08/U159-positional-sac.md) Positional sacrifices and positional gambits, [U168](../part-09/U168-passed-pawns.md) Passed pawns: push them, stop them, blockade them, [U181](U181-attack-prepare.md) Preparing the attack: weaknesses, pieces and the centre

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *Greek gift* → [U186](U186-greek-gift.md); *luft* → [U197](U197-luft.md).

**Merges 13 source lessons:** C1 L116 *Attacking G7: The Pawn That Holds The File*; C1 L117 *Attacking H7: The Pawn At The Corner*; C1 L118 *Attacking G7 And H7 Together: Open Both Files*; C1 L119 *Attacking H7 And F7 Together: The Two Outside Pawns*; C1 L120 *Attacking H6: The Pawn That Hooks The Kingside*; C5 L145 *The F Pawn*; C5 L146 *The F Pawn At His King*; C5 L147 *The F Pawn To The End*; C3 L33 *The Bishop On H7*; C3 L35 *A Rook For The Defender Of H2*; C4 L60 *The Bishop Sacrifice On H7*; C4 L72 *Sacrifice The Knight On E6*; C6 L91 *Push The E-Pawn To Soften H2*

## Key rules

- The double check is the prize. `[C1 L116]`
- The second form starts with the queen. `[C1 L116]`
- The third form wins material, not mate. `[C1 L116]`
- What makes it work is the piece count. `[C1 L116]`
- The simplest version is a rook sacrifice. `[C1 L117]`
- The second version is a double attack on the pawn. `[C1 L117]`
- The third version is a knight jump. `[C1 L117]`
- The fourth version is the file first. `[C1 L117]`
- The fifth version is positional, not mate. `[C1 L117]`
- In every version the pieces line up on the same two lines. `[C1 L117]`
- And the pawn pushes are part of the attack. `[C1 L117]`
- Two pawns, two files. `[C1 L118]`
- The rook lift is the finishing tool. `[C1 L118]`
- And the positional version wins without mate. `[C1 L120]`
- The f pawn is a weapon. `[C5 L145]`
- It opens the road. `[C5 L145]`
- It guards the mating square. `[C5 L145]`
- It anchors the attack. `[C5 L145]`
- It is slow, so start early. `[C5 L145]`
- The pawn can also take. `[C5 L145]`
- The pawn is not a piece. `[C5 L145]`
- The pawn can stay quiet. `[C5 L146]`
- It takes two squares. `[C5 L146]`
- It is a guard for the queen. `[C5 L146]`
- His own pawn can help you. `[C5 L146]`
- The mate is the goal. `[C5 L146]`
- Count his defenders. `[C5 L146]`
- The pawn cannot be taken. `[C5 L146]`
- The pawn ends the game. `[C5 L147]`
- Give the rook to get there. `[C5 L147]`
- The pawn dissuades him. `[C5 L147]`
- One defender is too few. `[C5 L147]`
- The mate is forced. `[C5 L147]`
- The pawn is cheap. `[C5 L147]`
- Keep it on the board. `[C5 L147]`
- The bishop is not spent. `[C3 L33]`
- Count the attackers on that square before the trade. `[C3 L35]`
- The knight is the only defender. `[C4 L60]`
- The centre pawn is won. `[C4 L60]`
- The rook lift finishes. `[C4 L60]`
- The queen recaptures with check. `[C4 L72]`
- Black's king stays in the centre. `[C4 L72]`
- If the knight retreats, black consolidates. `[C4 L72]`

## The concept, point by point

1. g7 IS THE PAWN THAT KEEPS THE g-FILE SHUT. While it stands there your rooks have no way in; the moment it is gone the file is open and the attack writes itself (L72 [→U181], L51 [→U149]). `[C1 L116]`
2. THE OPENING MOVE IS A SACRIFICE ON g7: a rook or a bishop given on the square, with a second attacker behind it, so the recapture opens everything (L41 [→U155], L73 [→U039]). `[C1 L116]`
3. THE DOUBLE CHECK IS THE PRIZE: bishop and rook landing on the file at the same time means his king must move, and it is driven to the corner where the other rook mates (L82 [→U037], L16 [→U015]). `[C1 L116]`
4. THE SECOND FORM STARTS WITH THE QUEEN: she takes on g7 with check, the king goes to the corner, and the rook that was waiting on the g-file mates (L22 [→U101], L13 [→U013]). `[C1 L116]`
5. THE THIRD FORM WINS MATERIAL, NOT MATE: the same sacrifice opens the file, the queen arrives, and every check gains a piece - the lecture ends such a line with a queen and a rook for the price of a bishop (L83 [→U027], L19 [→U022]). `[C1 L116]`
6. WHAT MAKES IT WORK IS THE PIECE COUNT: when four or five of your pieces point at his king and only two of his defend, you do not need to calculate to mate - you need to be willing to give material (L71 [→U181], L74 [→U183]). `[C1 L116]`
7. AND THE g7 PAWN IS OFTEN OVERLOADED: it guards h6, f6 and the king at once. Take it and something behind it always falls (L37 [→U042], L73 [→U039]). `[C1 L116]`
8. h7 IS THE WEAKEST PAWN ON THE BOARD when his king castles short: only the king defends it, and a bishop on the long diagonal points straight at it (L50 [→U145], L29 [→U107]). `[C1 L117]`
9. THE SIMPLEST VERSION IS A ROOK SACRIFICE: Rxh7+ (or the rook given on the file) pulls the king to h7, and the second rook arrives on the h-file to mate (L41 [→U155], L16 [→U015]). `[C1 L117]`
10. THE SECOND VERSION IS A DOUBLE ATTACK ON THE PAWN: two attackers on h7 force him to block with a piece, and the check on h8 wins that piece (L77 [→U027], L19 [→U022]). `[C1 L117]`
11. THE THIRD VERSION IS A KNIGHT JUMP: Nf6+ or Ne7+ with check, and whichever way he recaptures, the queen takes h7 with mate - or the queen is given on h7 and the rook mates behind her (L8 [→U009], L41 [→U155]). `[C1 L117]`
12. THE FOURTH VERSION IS THE FILE FIRST: a rook given on the edge opens the h-file, the queen comes to h7 with check, and the second rook comes to the third rank and then the h-file (L72 [→U181], L51 [→U149]). `[C1 L117]`
13. THE FIFTH VERSION IS POSITIONAL, NOT MATE: the same h7 pressure wins the queen and a knight by a chain of checks, and the game is decided by material (L83 [→U027], L34 [→U229]). `[C1 L117]`
14. IN EVERY VERSION THE PIECES LINE UP ON THE SAME TWO LINES - the long diagonal at h7 and the h-file - which is why the lecture always starts by asking which of your pieces already aim there (L71 [→U181], L35 [→U024]). `[C1 L117]`
15. AND THE PAWN PUSHES ARE PART OF THE ATTACK: h4-h5 gains the tempo that opens the h-file, and a pawn on h5 or h6 often covers the square the knight needs next. Do not look only for sacrifices - the pawn move is the cheap way to the same file (L33 [→U162], L72 [→U181]). `[C1 L117]`
16. TWO PAWNS, TWO FILES: g7 holds the g-file and h7 holds the h-file. Take both and every major piece you own has a road to his king (L116 [→U185], L117 [→U185]). `[C1 L118]`
17. THE ORDER IS ALWAYS h7 FIRST, THEN g7: the bishop (or rook) is given on h7 and the second bishop takes g7, so that BOTH files open in one wave (L72 [→U181], L41 [→U155]). `[C1 L118]`
18. THE QUEEN FOLLOWS ON THE FILE, checking along h5-h8, and every check pushes his king onto a square the rooks already cover (L22 [→U101], L13 [→U013]). `[C1 L118]`
19. THE ROOK LIFT IS THE FINISHING TOOL: Rf3-e4-h4 or Rd4-h4 comes to the h-file with check, and the last defender cannot hold (L51 [→U149], L24 [→U106]). `[C1 L118]`
20. THE DEFENSIVE RESOURCE YOU MUST KNOW (the lecture's warning): his OWN queen comes down with check and then to b1, where she can BLOCK the rook's check on the h-file, and that position is a draw. So the order matters: give the queen check first (Qh6+) and only then lift the rook (L63 [→U196], L34 [→U229]). `[C1 L118]`
21. WHEN HE DOES NOT TAKE the sacrificed bishop, the mate is even quicker: Qh5, and his king has no square the queen does not cover (L83 [→U027], L16 [→U015]). `[C1 L118]`
22. IF HE HAS NO LIGHT-SQUARED BISHOP the plan still works: the open g-file and a rook on it replace the bishop, and the same sacrifices open the other file (L49 [→U146], L54 [→U144]). `[C1 L118]`
23. f7 AND h7 ARE THE TWO PAWNS ONLY HIS KING DEFENDS after castling, and they are a knight's move apart - which is exactly why a fork square usually exists somewhere (L8 [→U009], L29 [→U107]). `[C1 L119]`
24. THE FIRST SACRIFICE TAKES ONE OF THEM and forces the recapture; the second move takes the other with check. Whichever pawn he recaptures with, the other falls (L41 [→U155], L22 [→U101]). `[C1 L119]`
25. THE ROOK ON f7 OR h7 IS THE THREAT that makes him recapture: the sacrifice is legal because the mate is on the next move (L83 [→U027], L51 [→U149]). `[C1 L119]`
26. THE QUEEN COMES TO THE FILE with check and the bishop or the rook finishes `[C1 L119]`
27. the same closing technique as L117 [→U185] and L118 [→U185] (L13 [→U013], L16 [→U015]). `[C1 L119]`
28. HE CAN DECLINE, and then the material is free: if he pushes h5 or f5 to block, the piece you offered is simply taken and the attack continues with no sacrifice at all (L19 [→U022], L33 [→U162]). `[C1 L119]`
29. A PASSED PAWN OFTEN APPEARS as a by-product on the g-file or the e-file, and the lecture counts it as part of the win, not as a bonus (L44 [→U168], L93 [→U168]). `[C1 L119]`
30. h6 IS A HOOK, NOT A WALL: a pawn on h6 (his own, after h6 or g6-h6) is a square your bishop can take, and taking it opens the h-file and the diagonal at once (L50 [→U145], L72 [→U181]). `[C1 L120]`
31. THE SACRIFICE ON h6 IS USUALLY DECLINED OR ACCEPTED WITH A PIECE, and both answers lose: if he recaptures with the g-pawn, the g-file opens; if he does not, the bishop sits on h6 and the queen comes to the h-file (L41 [→U155], L38 [→U045]). `[C1 L120]`
32. THE QUEEN ARRIVES ON h6 OR h5 WITH CHECK, and the pawn on h6 also supports her: that is why the lecture calls the pawn the hook - it holds the square the queen needs (L31 [→U140], L22 [→U101]). `[C1 L120]`
33. THE KNIGHT JOINS FROM g5 OR f6, and the lecture's mating nets are all knight-plus-queen on the h-file with the rook behind (L8 [→U009], L82 [→U037]). `[C1 L120]`
34. HIS BEST DEFENCE IS A PAWN PUSH THAT BLOCKS THE DIAGONAL (f5 or g6), and then the answers are: en passant, or a rook lift to the h-file, or simply taking on g6 and playing on the open file (L33 [→U162], L4 [→U006]). `[C1 L120]`
35. AND THE POSITIONAL VERSION WINS WITHOUT MATE: the h6 pawn falls, his king is left without cover, his pieces are passive, and the lecture's lines end in a queen and rook advantage with a passed pawn (L83 [→U027], L34 [→U229]). `[C1 L120]`
36. THE F PAWN IS A WEAPON. When it is near his king, it opens a file and it guards the g file. `[C5 L145]`
37. IT OPENS THE ROAD. A pawn on f5 or f6 takes the g6 and e6 squares from his pieces. `[C5 L145]`
38. IT GUARDS THE MATING SQUARE. The pawn on f6 or f5 covers g7, so your queen can work there. `[C5 L145]`
39. IT ANCHORS THE ATTACK. The pawn stays, so your pieces have a square to stand on. `[C5 L145]`
40. IT IS SLOW, SO START EARLY. The pawn needs moves, so push it before the attack begins. `[C5 L145]`
41. THE PAWN CAN ALSO TAKE. When his king must move, the pawn check is often the strongest move. `[C5 L145]`
42. THE PAWN IS NOT A PIECE. It cannot be taken back easily, so count the cost when you give it up. `[C5 L145]`
43. THE PAWN CAN STAY QUIET. It is not only for opening lines; it can wait and help the mate from its square. `[C5 L146]`
44. IT TAKES TWO SQUARES. A pawn on f6 takes e6 and g6 from his king and his pieces. `[C5 L146]`
45. IT IS A GUARD FOR THE QUEEN. The queen mates on g7 when the pawn holds the square behind her. `[C5 L146]`
46. HIS OWN PAWN CAN HELP YOU. When his pawn moves in front of his king, your attack gets a square. `[C5 L146]`
47. THE MATE IS THE GOAL. The pawn is strong only because it closes roads to his king. `[C5 L146]`
48. COUNT HIS DEFENDERS. One defender of the mating square is enough to stop you. `[C5 L146]`
49. THE PAWN CANNOT BE TAKEN. If his pieces cannot take it, they cannot use that square. `[C5 L146]`
50. THE PAWN ENDS THE GAME. The last move of the attack uses the pawn or the square it covers. `[C5 L147]`
51. GIVE THE ROOK TO GET THERE. A rook for a mate is always a good trade, and it keeps the pawn in place. `[C5 L147]`
52. THE PAWN DISSUADES HIM. He cannot use the square because the pawn covers it. `[C5 L147]`
53. ONE DEFENDER IS TOO FEW. Count his pieces before you give material. `[C5 L147]`
54. THE MATE IS FORCED. Every check leaves him one answer only. `[C5 L147]`
55. THE PAWN IS CHEAP. It costs one point, and it wins nine or the game. `[C5 L147]`
56. KEEP IT ON THE BOARD. A pawn that stays near his king is worth more than a pawn that trades. `[C5 L147]`
57. A BISHOP ON H7 IS SOUND WHEN THE QUEEN CAN REACH G4 OR H5 AND THE KING HAS NO PAWN ON H6, so the first check after the sacrifice comes free. `[C3 L33]`
58. THE PAWN ON F6 IS THE TRIGGER, since capturing on f6 and recapturing with the g pawn opens the file the rook needs. `[C3 L33]`
59. THE ROOK GOES TO THE THIRD RANK AND THEN TO THE FILE, one move each, and that lift is worth more than the bishop it costs. `[C3 L33]`
60. THE KING IS DRIVEN TO THE SEVENTH RANK, where the file is blocked by his own rook and the eighth rank is empty behind him. `[C3 L33]`
61. THE BISHOP IS NOT SPENT: on h7 it covers g8 and takes squares from the king, and it is worth more there than on its original diagonal. `[C3 L33]`
62. THE MATE COMES FROM THE OTHER ROOK, which arrives on the empty back rank with a check the king cannot answer. `[C3 L33]`
63. THE EXCHANGE SACRIFICE IS SOUND WHEN THE ROOK TAKES THE ONLY PIECE THAT DEFENDS A SQUARE BESIDE HIS KING, as the f3 knight alone defended h2. `[C3 L35]`
64. COUNT THE ATTACKERS ON THAT SQUARE BEFORE THE TRADE: after the knight is gone the queen and the bishop on g3 are two against none. `[C3 L35]`
65. THE CHECK HAS TO COME AT ONCE, since a waiting move lets him bring the second rook across and the sacrificed material is simply lost. `[C3 L35]`
66. THE COMPENSATION IS HIS KING WALKING, and every square he leaves behind is taken by a piece that arrives with a check. `[C3 L35]`
67. THE SECOND ROOK COMES BY A FILE, not by a rank: it reaches e8, then takes on e4, and the king is driven to the first rank. `[C3 L35]`
68. THE SACRIFICE IS REPAID IN PIECES AND NOT IN PAWNS, and the last move that finishes the hunt takes a rook and a bishop for the material given. `[C3 L35]`
69. THE KNIGHT IS THE ONLY DEFENDER. With pawns on f7 and g7, h7 is defended only by the f6 knight; no pawn covers the square. `[C4 L60]`
70. THE SACRIFICE FORCES THE KING TO f8. 12.Bxh7+ Nxh7 13.Qh5 threatens 14.Qxh7#, so Black must play 13...Rfe8 and 14...Kf8. `[C4 L60]`
71. THE QUEEN TAKES h7. After 14...Kf8 White plays 15.exd4, and the queen on h7 with the knight on e5 keep the king boxed in. `[C4 L60]`
72. THE CENTRE PAWN IS WON. 15.exd4 removes the pawn that took on d4 and leaves Black's d5 pawn weak and his king exposed. `[C4 L60]`
73. THE ROOK LIFT FINISHES. Rf3-Rh3 and Bd2 join the attack; Black's queen on c7 cannot defend both h7 and the centre. `[C4 L60]`
74. IF BLACK PLAYS ...g6, DECLINE. 11...g6 covers h7 and gives counterplay with ...h5; White should play 12.Ndf3 and 13.Bxe4 instead. `[C4 L60]`
75. THE KNIGHT ON e6 HITS d8 AND f8. 15.Nxe6 attacks the queen on d8 and the rook on f8, so Black must answer the threat. `[C4 L72]`
76. THE BISHOP ON f7 TAKES. 15...Bxe6 removes the knight; if the bishop moves, 16.Nxf8 wins the rook. `[C4 L72]`
77. THE QUEEN RECAPTURES WITH CHECK. 16.Qxe6+ puts the queen on e6 and checks the king on e8. `[C4 L72]`
78. THE QUEEN BLOCKS ON e7. 16...Qe7 blocks the check; 17.Rxe4 wins the e4 pawn, and the queens stand opposed on e6 and e7. `[C4 L72]`
79. BLACK'S KING STAYS IN THE CENTRE. 17...Kd8 leaves the king on d8 with the rook h8 undeveloped; White's queen and rook dominate the e-file. `[C4 L72]`
80. IF THE KNIGHT RETREATS, BLACK CONSOLIDATES. 15.Nf3 Bg6 keeps the bishop on g6 and the king on e8; White has no attack. `[C4 L72]`
81. 9...dxc4 10.Bxc4 10...e5 and 11...Bg4 give Black the centre and a pin. `[C6 L91]`
82. 12...Qe7 14...e4 and 15...Qe5 push towards h2. `[C6 L91]`
83. 16...Qh5 forces 17.Bxg4 17...Qxg4, and 18.Kg2 was a mistake; the lecture says 18.Rd1 was safer. `[C6 L91]`
84. 19...Be5 20...Qg6 and 21...Rfd8 put the rooks on the d-file behind the bishop. `[C6 L91]`
85. 24...Bxf4 25...gxf6 and 26...Qe2 leave White with a broken kingside. `[C6 L91]`
86. 28...Rd6 and 29...Rg6+ lift the rook to the attack. `[C6 L91]`
87. 31...Ne7 32...Nxf5 33...Ng3 win material, and 40...Qb2 ends the game. `[C6 L91]`

## Decisions at the board

1. At move 12 (Pillsbury-Hanham), after 11...cxd4, White chose between 12.Bxh7+, sacrificing the bishop for a mating attack, and 12.exd4, keeping material. The criterion is the defence of h7: play 12.Bxh7+ only when Black's g-pawn is still on g7 and his f-pawn is on f7, so the f6 knight is the only defender of h7; if Black has played ...g6, the sacrifice fails and White should play 12.Ndf3 and 13.Bxe4. `[C4 L60]`
2. At move 15 (Kramnik-Beliavsky), after 14...dxe4, White chose 15.Nxe6, giving the knight for the e6 pawn and the attack, instead of 15.Nf3, keeping the knight. The criterion is the e-file: sacrifice when the knight on e6 attacks the queen on d8 and the rook on f8, and the bishop on f7 cannot take without opening the e-file to the rook on e1 and the queen on b3; keep the knight when the e-file is blocked. `[C4 L72]`

## Process: how to apply it

1. Look at the squares near his king. `[C5 L145]`
2. Find the f pawn push that takes one. `[C5 L145]`
3. Put your queen and rook on the open squares. `[C5 L145]`
4. Mate with the pawn as the guard. `[C5 L145]`
5. See where his king can still go. `[C5 L146]`
6. Push the f pawn to take a square. `[C5 L146]`
7. Put the queen on the mating square. `[C5 L146]`
8. Check that his pieces cannot take the pawn. `[C5 L146]`
9. Find the mating square near his king. `[C5 L147]`
10. Check that the pawn covers a square he needs. `[C5 L147]`
11. Give the material that clears the road. `[C5 L147]`
12. Mate with the queen or the rook. `[C5 L147]`
13. Trade the c-pawn so your e-pawn can move. `[C6 L91]`
14. Put the bishop on g4 to pin the knight on f3. `[C6 L91]`
15. Push e4 to open the diagonal to h2. `[C6 L91]`
16. Lift the rook behind the bishop on the open file. `[C6 L91]`
17. Attack the pawn that covers his king. `[C6 L91]`

## Tips

1. Ask if f5 or f6 helps your queen. `[C5 L145]`
2. Push the pawn before the big attack. `[C5 L145]`
3. Remember the pawn check when his king must move. `[C5 L145]`
4. Ask which square the f pawn can take. `[C5 L146]`
5. Count his defenders on g7. `[C5 L146]`
6. A pawn that cannot be taken is a guard. `[C5 L146]`
7. Keep the pawn near his king. `[C5 L147]`
8. Give the rook if the mate follows. `[C5 L147]`
9. Count his defenders on the mating square. `[C5 L147]`
10. 9...dxc4 is the plan; the e-pawn follows. `[C6 L91]`
11. 18.Rd1 was safer than 18.Kg2, says the lecture. `[C6 L91]`
12. 29...Rg6+ is the rook lift; the file is more important than the pawn. `[C6 L91]`
13. White resigned after 40...Qb2; the queen beats the rook. `[C6 L91]`

## When to use it

1. Count attackers and defenders of g7 first: two of yours against one of his is already a sacrifice worth making (L19 [→U022], L35 [→U024]). `[C1 L116]`
2. Aim the bishop at g7 along the long diagonal and put a rook on the g-file BEFORE the sacrifice, so the recapture is a double check (L72 [→U181], L49 [→U146]). `[C1 L116]`
3. Expect the corner: the king goes to h8, and the rook or queen follows on the h-file or the eighth rank (L84 [→U051], L13 [→U013]). `[C1 L116]`
4. Do not be afraid of giving two pieces: when his king has no defenders left, the material count stops mattering (L34 [→U229], L74 [→U183]). `[C1 L116]`
5. Check the guard count on h7 before anything: his king alone is not enough when two of your pieces attack it (L35 [→U024], L19 [→U022]). `[C1 L117]`
6. Put the bishop on the diagonal and the queen behind it: the pawn then cannot be defended, only abandoned (L49 [→U146], L72 [→U181]). `[C1 L117]`
7. Use the knight as the can-opener: a check on f6 or e7 makes his recapture the move that opens h7 (L8 [→U009], L38 [→U045]). `[C1 L117]`
8. Be ready to give the queen for the pawn: Qxh7+ with the rook behind is a standard price, and the mate is forced (L41 [→U155], L16 [→U015]). `[C1 L117]`
9. Count the two pawns' defenders before starting: h7 usually has the king, g7 has the king and maybe a knight - two pawns, four attackers is enough (L35 [→U024], L19 [→U022]). `[C1 L118]`
10. Open the file you can open first, then the second one in the same wave: the second sacrifice is nearly always accepted because mate is threatened (L41 [→U155], L83 [→U027]). `[C1 L118]`
11. Watch for his queen's counter-checks and the b1-style block: play the queen check before the rook lift and the draw disappears (L63 [→U196], L34 [→U229]). `[C1 L118]`
12. Do not calculate every line - the lecture says it plainly: count the attackers, make the sacrifice, and read the position after each check (L43 [→U199], L74 [→U183]). `[C1 L118]`
13. Look at the two pawns together: if one is defended by a piece and the other only by the king, take the defended one first - his recapture is forced and the second pawn is undefended (L35 [→U024], L19 [→U022]). `[C1 L119]`
14. Watch his declining move: when he blocks the diagonal with f5, the answer is en passant, and the file opens anyway (L4 [→U006], L72 [→U181]). `[C1 L119]`
15. Count what your worst case is before you start: the lecture does it out loud - "even in the worst case we come out a bishop up" (L34 [→U229], L43 [→U199]). `[C1 L119]`
16. Keep the passed pawn in mind: the attack that does not mate still leaves a runner on the g-file or e-file (L93 [→U168], L44 [→U168]). `[C1 L119]`
17. Look for a pawn on h6 whenever your dark-squared bishop is still on the board: Bxh6 is the cheapest way to open two lines at once (L49 [→U146], L72 [→U181]). `[C1 L120]`
18. Check the recapture before you take: if gxh6 opens the g-file for your rook, the sacrifice pays for itself immediately (L51 [→U149], L19 [→U022]). `[C1 L120]`
19. Follow with the queen to h6 or h5 and the knight to g5/f6: the h-file plus a knight is a mating net, not a slow attack (L8 [→U009], L82 [→U037]). `[C1 L120]`
20. If he blocks with f5 or g6, do not retreat: en passant or the rook lift keeps the file open (L4 [→U006], L24 [→U106]). `[C1 L120]`
21. When his king has castled short. `[C5 L145]`
22. When you have a rook on the g file. `[C5 L145]`
23. When his h pawn has moved. `[C5 L145]`
24. When you need a guard for g7. `[C5 L145]`
25. When his king is in the corner. `[C5 L146]`
26. When his rook must guard his own king. `[C5 L146]`
27. When the queen can reach g7 or h7. `[C5 L146]`
28. When his pieces stand on the wrong squares. `[C5 L146]`
29. When the mate is two moves away. `[C5 L147]`
30. When his defender is pinned or overloaded. `[C5 L147]`
31. When a rook sacrifice clears the file. `[C5 L147]`
32. When the pawn guards the last square. `[C5 L147]`
33. Look for the h7 bishop when your queen can reach g4 or h5 and his h pawn is still on h7 without a pawn on h6 in front of it. `[C3 L33]`
34. Play Bxf6 first if it opens the g file for the rook, even when the bishop is not otherwise doing much. `[C3 L33]`
35. Keep the bishop after the sacrifice when it covers the flight squares instead of trading it for another pawn. `[C3 L33]`
36. Bring the second rook to the back rank only after his king has committed to the seventh rank. `[C3 L33]`
37. Before sacrificing the exchange, name the square the sacrifice opens and count what attacks it once the defender is gone. `[C3 L35]`
38. Pick the defender that cannot be replaced; a knight on f3 guarding h2 is worth more than the rook that removes it. `[C3 L35]`
39. Follow the sacrifice with a check on every move, and use the checks to bring the last piece into the attack. `[C3 L35]`
40. When you are the defender, look for the rook that can cover the second rank, since the king cannot cover it himself. `[C3 L35]`
41. Play 12.Bxh7+ when Black's g-pawn is on g7 and f-pawn on f7. `[C4 L60]`
42. Play 12.Bxh7+ when the f6 knight is Black's only defender of h7. `[C4 L60]`
43. After 12.Bxh7+, follow with Qh5, exd4 and the rook lift. `[C4 L60]`
44. If Black has played ...g6, play 12.Ndf3 and 13.Bxe4 instead. `[C4 L60]`
45. Sacrifice on e6 when the knight attacks the queen and rook and the e-file opens. `[C4 L72]`
46. Count the defenders of e6: the bishop on f7 and the queen on d8. `[C4 L72]`
47. After 16.Qxe6+ Qe7, play 17.Rxe4 and keep the queen on e6. `[C4 L72]`
48. If the knight has no target on e6, retreat with Nf3 and keep the piece. `[C4 L72]`
49. When his king has castled to the side your pawns can open. `[C6 L91]`
50. When his bishop pair has no target and your bishops have lines. `[C6 L91]`
51. When you can trade into a queen against a rook. `[C6 L91]`

## Limits, exceptions and contrary cases

1. A sacrifice on g7 with no second attacker is a piece for a pawn (L19 [→U022], L34 [→U229]). And if his h7 pawn and a defender cover the corner, the king walks away from the checks (L62 [→U197]). `[C1 L116]`
2. With his bishop on the long diagonal covering h7, or a knight on f6 guarding it, the sacrifice is simply lost material - remove that defender first (L73 [→U039], L34 [→U229]). And a king with luft on g8/h8 escapes the follow-up (L62 [→U197]). `[C1 L117]`
3. A sacrifice on h7 with the g-file still shut gives him the tempo for a counter-attack on the other wing (L72 [→U181], L34 [→U229]). And the blocking resource of point 5 turns a winning attack into a draw if the order is wrong (L63 [→U196]). `[C1 L118]`
4. If both pawns are defended twice, neither sacrifice works and the attack has to wait for the defenders to be removed (L73 [→U039], L34 [→U229]). And a rook given on f7 with no second attacker is a rook for a pawn (L19 [→U022]). `[C1 L119]`
5. If his h6 pawn is defended by two pieces and the recapture does not open a file, the sacrifice is just a bishop for a pawn (L19 [→U022], L34 [→U229]). And with his queen able to reach the h-file behind your attack, mind the counter-checks (L63 [→U196]). `[C1 L120]`
6. A pawn pushed too early, without support, becomes a weakness. Push it when your pieces are ready. `[C5 L145]`
7. The pawn near his king can also be weak. If he can take it with a piece that then attacks your queen, the push costs you the game. `[C5 L146]`
8. A rook given for a mate that does not come leaves you a rook down. Calculate every check before you give it. `[C5 L147]`
9. The bishop on h7 is a mistake when his king still has the g8 square and a rook on the f or g file. Then the sacrifice is a pawn for a piece, and the attack is over before the rook lift can be played. `[C3 L33]`
10. The sacrifice fails when his queen or a bishop can reach the second rank first, or when his king has a flight square towards the centre. Then the checks run out and the exchange is a piece for a pawn. `[C3 L35]`
11. The sacrifice fails when Black's g-pawn has moved to g6: then h7 has pawn cover, ...h5 and ...Be7 give counterplay, and 12.Bxh7+ loses the bishop. Check the g-pawn before you sacrifice. `[C4 L60]`
12. The sacrifice fails when the e-file is blocked by a White pawn or piece and Black's queen can cover e6 without blocking the check; then the knight is lost for one pawn. `[C4 L72]`
13. The e4 push is wrong if it opens the centre for his pieces. If his rooks reach the d-file first and his king is safe, the pawn on e4 is weak and the attack on h2 never starts. `[C6 L91]`

## Examples

### Example 1 · the double check on the file (schematic) `[C1 L116]`

```text
  Position:  black king g8 with pawn g7; White rook able to reach g1 and a
             bishop on the long diagonal aimed at g7; h8 available to the king.
  Line:      Take on g7 with check; he recaptures, and the second rook arrives
             on g8 with a double check - the king must take, and the remaining
             rook mates on the file.
  Idea:      Two attackers, one pawn, and the file opens by itself
             (L82, L51).
  Source:    kingside-attack section, g7 theme, schematic
```

### Example 2 · the queen first (schematic) `[C1 L116]`

```text
  Position:  black king g8, pawn g7, knight f6 defending it; White queen and
             bishop aimed at g7 and a rook ready on the g-file.
  Line:      Qxg7+ (or the bishop's capture first) drives the king to the
             corner, the rook enters with check, and the bishop finishes on the
             diagonal.
  Idea:      The queen takes the pawn, the rook takes the file, the bishop takes
             the corner (L22, L49).
  Source:    kingside-attack section, g7 theme, schematic
```

### Example 3 · the rook sacrifice (schematic) `[C1 L117]`

```text
  Position:  black king g8 with pawn h7 and pawn g6 in front of your bishop;
             two White rooks able to line up on the h-file.
  Line:      Rxh7 sacrifices the rook to open the file; Kxh7 is forced (mate on
             h8 was threatened), then Rh1+ Kg8 and the mate lands on the file.
  Idea:      Open the h-file with a rook, mate with the other (L72, L16).
  Source:    kingside-attack section, h7 theme, schematic
```

### Example 4 · knight check, queen mate (schematic) `[C1 L117]`

```text
  Position:  black king g8, pawns g7 and h7; queen and bishop aimed at h7; a
             White knight able to reach f6 with check.
  Line:      Nf6+ - if the bishop takes, Qxh7 is mate; if the pawn takes, the
             queen mates on h7 as well; if the king goes to h8, it is also
             mate.
  Idea:      The knight's check forces the move that opens h7 (L8, L38).
  Source:    kingside-attack section, h7 theme, schematic
```

### Example 5 · two files in one wave (schematic) `[C1 L118]`

```text
  Position:  black king g8 with pawns g7 and h7; two White bishops on the
             diagonals, queen and a rook ready for the h-file.
  Line:      Bxh7+ Kxh7, Qh5+ Kg8, Bxg7 - both files open - and the rook comes
             to h3/h4 with mate.
  Idea:      Two pawns are two doors, and the second bishop opens the second one
             (L116, L117).
  Source:    kingside-attack section, g7+h7 theme, schematic
```

### Example 6 · the order that avoids the draw (schematic) `[C1 L118]`

```text
  Position:  the same attack, but his queen can reach b1 to block on the
             h-file.
  Line:      Qh6+ first (he must move the king), and only then the rook lift to
             h4 - with the queen already on h6 he has no blocking square and no
             draw.
  Idea:      The order of the two checks decides between mate and half a point
             (L63, L34).
  Source:    kingside-attack section, defensive-resource lecture, schematic
```

### Example 7 · f7 then h7 (schematic) `[C1 L119]`

```text
  Position:  black king g8 with pawns f7 and h7; queen aimed at f7, rook able
             to reach h7 after the pawn or the rook moves.
  Line:      Take on f7 with check; if the pawn recaptures, the rook goes to f7
             with mate threatening, and the queen or the bishop takes h7 next.
  Idea:      Two king-defended pawns cannot both be held (L8, L41).
  Source:    kingside-attack section, h7+f7 theme, schematic
```

### Example 8 · he blocks instead (schematic) `[C1 L119]`

```text
  Position:  the same position, but his best defence is f5, blocking the long
             diagonal.
  Line:      gxf6 en passant opens the diagonal again, or the offered piece is
             simply taken: either way the material is yours and the file is
             open.
  Idea:      Declining the sacrifice does not save him, it only changes the
             price (L4, L19).
  Source:    kingside-attack section, h7+f7 theme, schematic
```

### Example 9 · the hook (schematic) `[C1 L120]`

```text
  Position:  black king g8 with pawns g7 and h6; White bishop aimed at h6, queen
             able to reach h5/h6, knight able to reach g5.
  Line:      Bxh6 - if gxh6 then the g-file opens and the queen comes to g6 with
             check; if he declines, Qh5 with mate threats on h7.
  Idea:      One pawn, two lines, and the queen takes the square it opened
             (L72, L41).
  Source:    kingside-attack section, h6 theme, schematic
```

### Example 10 · the knight net (schematic) `[C1 L120]`

```text
  Position:  black king h8, pawn g7 in front of him, his rook f8; a White knight
             able to reach g6 with check, a White queen on the h-file and a rook
             able to cover g8.
  Line:      Ng6+ forces an answer; Qh7 is then mate, with the rook covering
             g8 and his own pieces jamming the rest.
  Idea:      The h6 hook turns into a knight net on the same file (L8, L82).
  Source:    kingside-attack section, h6 theme, schematic
```

### Example 11 · The queen takes on h7 `[C5 L145]`

```text
  Position:  White Qh6, Rg3, Bd3, Nf3, Rg1, Kh1, pawns g7 f5 f2 h2 a2. Black
             Kg8, Qd6, Rd8, Rf7, Bb6, Na5, pawns a7 h7 c5 e5 b4. White to move.
             FEN 3r2k1/p4rPp/1b1q3Q/n1p1pP2/1p6/3B1NR1/P4P1P/6RK
  Line:      1.Qxh7+ Kxh7 2.f6+ Kg8 3.Bh7+ Kxh7 4.Rh3+ Kg8 5.Rh8 mate.
  Idea:      The queen sacrifice pulls the king to h7, and the f pawn then gives
             the check that keeps the king there for the rooks.
  Source:    "Must be a quick finish here??", level 7 file, puzzle 41.
```

### Example 12 · The rook takes on f7 `[C5 L145]`

```text
  Position:  White Ne4, Bg2, Ra1, Qd1, Rf1, Kg1, pawns d3 h3 a2 b2 c2. Black
             Ke7, Qc8, Ra8, Rh8, Nh4, pawns a7 b7 f7 g7 d6 c5 e5 h5. White to
             move.
             FEN r1q4r/pp2kpp1/3p4/2p1p2p/4N2n/3P3P/PPP3B1/R2Q1RK1
  Line:      1.Rxf7+ Ke6 2.Ng5 mate. If 1...Kxf7 then 2.Nxd6+ wins material.
  Idea:      The rook takes the f pawn with check, and the knight then mates
             because the king has no square.
  Source:    "Sanchez v Alcaraz", level 3 file, puzzle 142.
```

### Example 13 · The queen goes to d5 `[C5 L146]`

```text
  Position:  White Qf3, Ra1, Rf1, Bc1, Ng5, Nc3, Kg1, pawns a2 b2 f2 g2 h2.
             Black Qh4, Rc8, Rd8, Bd6, Nc6, Ng6, Kg8, pawns a7 b7 c7 g7 h7.
             White to move.
             FEN 2rr2k1/ppp3pp/2nb2n1/6N1/7q/2N2Q2/PP3PPP/R1B2RK1
  Line:      1.Qd5+ Kh8 2.Nf7+ Kg8 3.Nh6+ Kh8 4.Qg8+ Rxg8 5.Nf7 mate.
  Idea:      The queen sacrifice on g8 makes his own rook block the king, and
             the knight then mates on f7.
  Source:    "King in a corner", level 7 file, puzzle 48.
```

### Example 14 · The queen goes to g3 `[C5 L146]`

```text
  Position:  White Kg1, Qg5, Rc5, Rf1, pawns a2 c2 f2 g2 h2. Black Kg8, Qc3,
             Rf8, Rh3, Nd4, pawns a7 b7 g7 h7 e6. Black to move.
             FEN 5rk1/pp4pp/4p3/2R3Q1/3n4/2q4r/P1P2PPP/5RK1
  Line:      1...Qg3 and White resigned, because 2...Qxh2 is the threat. If
             2.Qxg3 then 2...Ne2+ wins a knight.
  Idea:      The queen offers herself next to the king, and the knight then
             gives check and the queen on h2 cannot be saved.
  Source:    "A brilliant finish", level 9 file, puzzle 18.
```

### Example 15 · The queen takes on f8 `[C5 L147]`

```text
  Position:  White Kg1, Qf6, Rf3, Re1, Bh6, pawns d5 e4 h3 a2 f2 g2. Black Kg8,
             Qa5, Rc8, Rf7, Be8, pawns h7 d6 e5 b4 c4. White to move.
             FEN 2r1b1k1/5r1p/3p1QpB/q2Pp3/1pp1P3/5R1P/P4PP1/4R1K1
  Line:      1.Qe7 Qc7 2.Qf8+ Rxf8 3.Rxf8 mate.
  Idea:      The queen goes to f8 and gives herself up so that the rook mates on
             the same square, and his own bishop blocks the king.
  Source:    "Pressure on the defence", level 7 file, puzzle 151.
```

### Example 16 · The bishop takes on f7 `[C5 L147]`

```text
  Position:  White Rb7, Qh6, Bc4, Kg1, pawns d3 g3 a2 h2. Black Rd8, Kg8, Bf5,
             Qc3, pawns a7 c7 f7 g6. White to move.
             FEN 3r2k1/pRp2p2/6pQ/5b2/2B5/2qP2P1/P6P/6K1
  Line:      1.Bxf7+ Kxf7 2.Rxc7+ Qxc7 3.Qh7+ and the black queen is won.
  Idea:      The bishop goes with check and the checks then win the queen, and
             the pawn on g6 stops the king from running.
  Source:    "Pleasing geometry", level 3 file, puzzle 122.
```

### Example 17 · the square before the sacrifice `[C3 L33]`

```text
  Position:  Rubinstein v Kostic, Gothenburg 1920, round 4, after 17.Qg4+.
             White: Kg1, Ra1, Re1, Qg4, Bd3, pawns a2, b3, c4, f2, g2, h2.
             Black: Kh8, Ra8, Rd8, Qd6, Bb7, pawns a7, b6, e6, f6, h7. White
             to move, with the queen already on the diagonal that meets h7.
  Line:      18.Bxh7 f5 19.Qh5 Kg7 20.Re3 Qf4 21.Rg3+ Kf8 22.Rg8+ Ke7
             23.Rg7, and the rook has reached the seventh while the king is
             cut off on the eighth.
  Idea:      The sacrifice works because the queen was already on g4, so the
             check that follows costs nothing, and because the f6 pawn was
             taken earlier to open the g file for the rook.
  Source:    Rubinstein v Kostic, Gothenburg 1920, 1-0
```

### Example 18 · the bishop stays `[C3 L33]`

```text
  Position:  The same game, after 23...Rf8. White: Kg1, Ra1, Rg7, Qh5, Bh7,
             pawns a2, b3, c4, f2, g2, h2. Black: Ke7, Ra8, Rf8, Qf4, Bb7,
             pawns a7, b6, e6, f5, f7. White to move, a pawn up, with the
             bishop still on h7.
  Line:      24.Bg8 Qe4 25.Rd1 Rad8 26.Qg5+ Ke8 27.Qxd8 mate, and the second
             rook takes the eighth rank while the king has no square.
  Idea:      The bishop on g8 takes the flight squares and the rook on g7
             protects it, so the black rooks cannot touch it and the other
             white rook arrives on the open file.
  Source:    Rubinstein v Kostic, Gothenburg 1920, 1-0
```

### Example 19 · the square before the sacrifice `[C3 L35]`

```text
  Position:  Kasparov v Kramnik, Dos Hermanas 1996, after 23...Bxg3. White:
             Kg1, Ra1, Rf1, Qd1, Bc1, Na4, Nf3, pawns b3, e4, h2. Black: Kg8,
             Ra8, Rf8, Qh3, Bb7, Bg3, pawns a6, b4, g7, h7. White to move, with
             the black bishop already on g3 and the black queen on h3.
  Line:      24.Nc5 Rxf3 25.Rxf3 Qxh2+ 26.Kf1, and the exchange has removed
             the only defender of h2 and forced the king off the first rank.
  Idea:      The knight on f3 was the one piece covering h2, so Black pays a
             rook for it and the queen check follows without a pause.
  Source:    Kasparov v Kramnik, Dos Hermanas 1996, 0-1
```

### Example 20 · the king on the run `[C3 L35]`

```text
  Position:  The same game, after 24...Rxf3. White: Kg1, Ra1, Rf1, Qd1, Bc1,
             Nc5, pawns b3, e4, h2. Black: Kg8, Ra8, Qh3, Bb7, Rf3, Bg3,
             pawns a6, b4, g7, h7. White to move, with a rook offered for the
             knight and the black queen one move from h2.
  Line:      25.Rxf3 Qxh2+ 26.Kf1 Bc6 27.Bg5 Bb5+ 28.Nd3 Re8 29.Ra2 Qh1+
             30.Ke2 Rxe4+ 31.Kd2 Qg2+ 32.Kc1 Qxa2, and Black has taken the
             rook back with interest.
  Idea:      Every check moves the king one square further from the centre,
             and the pieces arrive in the order that keeps the checks coming.
  Source:    Kasparov v Kramnik, Dos Hermanas 1996, 0-1
```

### Example 21 · Bxh7 and the mating attack `[C4 L60]`

```text
  Position:  White Ke1, Qd1, Ra1, Rh3, Bc1, Bd3, Nd2, Ne5, pawns a2, b2, c3,
             e3, f4, g2, h2; Black Ke8, Qc7, Ra8, Rf8, Bb7, Bd6, Nc6, Nf6,
             pawns a7, b6, d4, d5, e6, f7, g7, h7; White to move, 38 to 39
             points.
  Line:      Bxh7+ Nxh7 13.Qh5 Rfe8 14.Qxh7+ Kf8 15.exd4 f6 16.Ng6+ Kf7
             17.Rg3 Rg8 18.Nf3 Ne7 19.Nfh4 Nxg6 20.Nxg6 Ba6 21.Bd2 Qc4
             22.Re1 Qxa2 23.Nh8+ Kf8 24.Qg6 Rxh8 25.Qxg7+ Ke8 26.Rxe6+ Kd8
             27.Rxd6+ Kc8 28.Rc6+ Kd8 29.Qc7+ Ke8 30.Re6+ Kf8 31.Qg7#
  Idea:      White sacrificed on h7; 13.Qh5 forced 14...Kf8, and the queen on
             h7 with the knight on e5 decided the game.
  Source:    Harry Nelson Pillsbury v James Moore Hanham, 1st City Chess Club
             Tournament 1893, 1-0
```

### Example 22 · g6 covers h7 `[C4 L60]`

```text
  Position:  White Ke1, Qd1, Ra1, Rh3, Bc1, Bd3, Nd2, Ne5, pawns a2, b2, c3,
             d4, e3, f4, g2, h2; Black Ke8, Qc7, Ra8, Rf8, Bb7, Bd6, Nc6, Nf6,
             pawns a7, b6, c5, d5, e6, f7, g6, h7; White to move, 39 points
             each.
  Line:      Ndf3 Ne4 13.Bxe4 dxe4 14.Ng5 h5 15.Nxe4 Be7 16.Nf2
  Idea:      Black's 11...g6 covered h7, so White played 12.Ndf3 and 13.Bxe4
             instead of the sacrifice.
  Source:    Harry Nelson Pillsbury v James Moore Hanham, 1st City Chess Club
             Tournament 1893, 1-0 (variation 11...g6)
```

### Example 23 · Nxe6 and the e-file `[C4 L72]`

```text
  Position:  White Kg1, Qb3, Ra1, Re1, Bc1, Bg2, Ng5, pawns a2, b2, d4, f2,
             g3, h3; Black Ke8, Qd8, Rb8, Rh8, Bd6, Bf7, Nd7, Nh6, pawns a7,
             b7, e6, f5, g7, h7, e4; White to move, 34 points to 37.
  Line:      Nxe6 Bxe6 16.Qxe6+ Qe7 17.Rxe4 Kd8 18.Qd5 Nf6 19.Rxe7 Nxd5
             20.Re6
  Idea:      White gave the knight on e6; the queen check and the rook on e4
             won the black queen and the game.
  Source:    Vladimir Kramnik v Alexander Beliavsky, Belgrade Investbank
             1995, 1-0
```

### Example 24 · Nf3 keeps the knight `[C4 L72]`

```text
  Position:  same as Example 1, White to move.
  Line:      Nf3 Bg6
  Idea:      White kept the knight; Black kept the bishop on g6 and the king
             on e8, and White had no attack.
  Source:    Vladimir Kramnik v Alexander Beliavsky, Belgrade Investbank
             1995, 1-0 (variation 15.Nf3)
```

### Example 25 · the queen comes to h5 `[C6 L91]`

```text
  Position:  Krastins-Botvinnik, Leningrad 1928, after 16...Qh5. White has the
             king on g1, the queen on c2, the rooks on a1 and f1, the bishops
             on b2 and e2, the knights on c3 and e1, and pawns on a3, b4, e3,
             f2, g3 and h2. Black has the king on g8, the queen on h5, the
             rooks on a8 and f8, the bishops on d6 and g4, the knights on c6
             and f6, and pawns on a7, b7, e4, f7, g7 and h7. White to move.
  Line:      17.Bxg4 Qxg4 18.Kg2 Rac8 19.Rd1 Be5 20.h3 Qg6.
  Idea:      14...e4 and 15...Qe5 probe h2. 16...Qh5 forces the bishop trade,
             and 18.Kg2 walks into the attack; the lecture says 18.Rd1 held.
  Source:    "middlegame planning games.pgn", game 20, moves as in the file.
```

### Example 26 · the rook lift to g6 `[C6 L91]`

```text
  Position:  Krastins-Botvinnik, Leningrad 1928, after 29...Rg6+. White has
             the king on g2, the queen on h4, the rook on f1, the knight on
             e1, and pawns on a3, b4, e3, f2, f4 and h3. Black has the king on
             g8, the queen on d2, the rook on g6, the knight on c6, and pawns
             on a7, b7, e4, f7 and h7. White to move.
  Line:      30.Kh2 Qe2 31.Rh1 Ne7 32.f5 Nxf5 33.Qf4 Ng3 34.Qb8+.
  Idea:      28...Rd6 and 29...Rg6+ bring the rook to the attack. 30...Qe2 and
             31...Ne7 then win with the knight on g3.
  Source:    "middlegame planning games.pgn", game 20, moves as in the file.
```


## Where each part comes from

- `[C1 L116]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the "attacking kingside castling" section, first theme: the pawn on g7, in two lectures. Sent 2026-12-07.
- `[C1 L117]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the same section, second theme: the pawn on h7, in three lectures from simple to complex. Sent 2026-12-07.
- `[C1 L118]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the kingside-attack section, third theme: the two pawns at once, in three lectures including the defensive resource that draws. Sent 2026-12-07.
- `[C1 L119]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the kingside-attack section, fourth theme: h7 and f7. Sent 2026-12-07.
- `[C1 L120]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the kingside-attack section, the h6 lecture in two parts. Sent 2026-12-07.
- `[C5 L145]` Lecture on the f pawn near the enemy king, 12/9/2026. The examples are level 7 and level 3 puzzles; the lecture's game is not in the files.
- `[C5 L146]` Second lecture on the f pawn, 12/9/2026. The examples are level 7 and level 9 puzzles; the lecture's game is not in the files.
- `[C5 L147]` Lecture on Bronstein and the f pawn, 12/9/2026. The examples are level 7 and level 3 puzzles; the lecture's game is not in the files.
- `[C3 L33]` A short attacking game in which a bishop goes to h7 for a pawn and then stays there for six moves while the rook and the queen finish the job.
- `[C3 L35]` A queenless opening gone wrong for White, in which Black gives a rook for a knight and hunts the white king across three ranks.
- `[C4 L60]` Harry Nelson Pillsbury against James Moore Hanham, 1st City Chess Club Tournament 1893, 1-0. White played 8.Ne5 and 12.Bxh7+; Black's 11...cxd4 allowed the sacrifice.
- `[C4 L72]` Vladimir Kramnik against Alexander Beliavsky, Belgrade Investbank 1995, 1-0. White played 15.Nxe6; after 15...Bxe6 16.Qxe6+ Qe7 17.Rxe4, Black resigned a piece down for two pawns.
- `[C6 L91]` Lecture 51 of the middle game planning course. The game is game 20 of "middlegame planning games.pgn", Krastins-Botvinnik, Leningrad-Riga match 1928; the lecture says the 1928 Leningrad-Riga match. Both examples use it.

