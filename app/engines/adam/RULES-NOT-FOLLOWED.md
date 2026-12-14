# Rules Adam does not follow: every rule line

Out of **2,325 rule lines** in how-to-play/rules: Adam checks **1,143** fully on every move, **593** only in part, **142** only through its calculation (it does not name the motif), and **188** are judgement rules that Adam now **weighs** instead of skipping. Only **2** lines are left that no move can follow (U002, how the course is built). The other 257 lines are example games or drill positions, not rules.

## The judgement rules: weighed, not skipped

These lines were once marked "cannot be mechanized": drill banks (U137-U139), Morphy's games (U111), positional sacrifices (U158, U159) and model endings (U224-U227). A strong player does not follow them as yes-or-no rules; he weighs them. Adam now does the same:

- **Sixteen judgement terms** (`adam-judgment.js`, J1-J16). Each measures one thing on the board after the move and his expected reply, usually from -1 to 1, and multiplies it by its weight: the exchange sacrifice that leaves his rooks without a file (J1, U158), the pawn for development and lines (J2, U159), the capture that breaks his king's wall (J3, U137), the check that locks his king or lets him regroup (J4, U137/U138), the quiet threat (J5, U139), the active rook (J6, U224), the king first in the ending (J7, U227), trade when ahead (J8), fragment his pawns (J9), bishop or knight (J10, U225), opposite-coloured bishops (J11, U226), passed and connected pawns (J12, U227), his counterplay (J13, U159), his king as the target (J14, U159), the defender (J15, U225), the pawn ending first (J16, U224).
- **The weights were fitted on the course's own worked examples** (`tools/tune_judgment.js`, report in `tools/judgment-fit.json`): every lesson example that the example check verified with Stockfish is a training position, and its answer is the lesson's move (or Stockfish's correction). The drill-bank positions of U137-U139 and the model-ending positions of U224-U227 are among them, so Adam is trained to solve them.
- **The safety check** (`adam.js`): a sacrifice is played only when it is a pawn or the exchange and J1/J2 find the compensation the lessons ask for, or when every other move is two pawns worse. A queen or a piece is never given for compensation.

The lists below keep every one of those lines, with the reason they were once left out.

## A. The judgement rules, now weighed (190 lines: 188 weighed by J1-J16, 2 with no move to make)

### U002 · How this course is built and how to use it (Before the game, 2 lines)

**Why not:** how the course is built: no move to make

- The source material is fourteen independent courses, each numbered from L1 inside its own file with no shared lesson numbers or cross-references: course 1, the general chess course (every lecture written up, newest at the bottom, with the closed reference n… *(line 10)*
- The opening course has three core sections in thinking order: king safety, then central control, then development, development being the tool; read them in that order when you want a study order. *(line 11)*

### U137 · Captures that make weaknesses and open lines, and drill bank B: positions opened by a capture (Every move, 56 lines)

**Why not:** drill banks: positions for training, not rules

- Lecture 46: A pawn in front of the king is a wall. Take it, and the wall is gone. *(line 1064)*
- Lecture 53: A check can open a line for another piece. The check is the tool, and the mate is the point. *(line 1065)*
- Lecture 131: The queen checks did nothing. The queen capture on g8 did not make a weakness that could be used. *(line 1066)*
- Lecture 155: Several checks were on the list. Most were dropped, because the weakness they made could not be reached, and the position looked lost. *(line 1067)*
- Lecture 160: The queen was attacked. The rule is: do not panic, calculate. *(line 1068)*
- Lecture 166: The checks were few. The bishop capture on g2 and the queen capture on g2 were dropped, because nothing followed. *(line 1069)*
- Lecture 173: There were few checks, so the one check was easy to pick: the rook capture on b8. *(line 1070)*
- Lecture 193: Black had no check in the position. So the captures were listed: the knight capture on d1, the queen capture on c5 and the queen capture on d7. *(line 1071)*
- Lecture 198: White already had a lock on the enemy king: the bishops and the queen took escape squares away. *(line 1072)*
- Lecture 226: Two checks were on the board: the knight check on f2 and the knight check on g3. *(line 1073)*
- Lecture 232: The enemy could move the king to g7 and stay a pawn down, but that loses slowly. *(line 1074)*
- Lecture 238: The rook capture on d6 was dropped too. It won a pawn, but it left Black many answers and the line became hard to calculate. *(line 1075)*
- Lecture 256: Three checks were on the board: the rook check on g1, the knight capture on h4 and one more. *(line 1076)*
- Lecture 259: Procedure: Drop the check that lets the enemy regroup. *(line 1077)*
- Lecture 260: The transcript counts the material: even if the knight is lost later, White stays the exchange up. *(line 1078)*
- Lecture 261: No checks were on the board, so the transcript went straight to the captures. *(line 1079)*
- Lecture 282: A forced sequence starts with a capture that the opponent cannot refuse. *(line 1080)*
- Lecture 306: Bxf7+ is really forcing; Kxf7 loses to Ng5+ Kf6 Nd5#. If Kf8, Ne6 wins the queen (weakness of the last move). *(line 1081)*
- Lecture 330: Rxh7+ Kxh7 Qh4+ mates. Rxh7+ liberates the h file. *(line 1082)*
- Lecture 350: Qxd8 Qxd8 Rf8+ Kg7 R1f7+ mates next move. Qxd8 creates a weakness of the last move (d8). *(line 1083)*
- Lecture 351: Qxe5 Qc8 Qxf6 wins material. Procedure: Verify the gain. *(line 1084)*
- Lecture 352: Rxa4 Bxa4 Qf5 wins material. Rxa4 removes the defender of a4. *(line 1085)*
- Lecture 366: Rxg7+ Nxg7 Qf7+ Kh8 Qf8+ Rxf8 Rxf8++ mates. *(line 1086)*
- Lecture 377: Qxd7+ Rxd7 Nc7+ Rxc7 Rd8++ mates. *(line 1088)*
- Lecture 383: Nxf7 Kxf7 Bxg6+ Kg8 Bf7+ Kxf7 Qh5+ Kg8 Qg6+ Bg7 Qxg7++ mates. *(line 1089)*
- Lecture 384: Qxd5 exd5 exd6+ (any) dxc7 wins material. *(line 1090)*
- Lecture 386: Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ (black to play). *(line 1091)*
- Lecture 387: Nxh6+ gxh6 Qxh6 Rxf1+ Rxf1 Nf8 Bf7++ mates. *(line 1092)*
- Lecture 389: Qxf7+ Rxf7 Rxc8+ Bd8 Rxd8++ mates. *(line 1093)*
- Lecture 390: Bxf2 Qxd7 Ne3+ Kxf2 Nxd1+ Qxd1 Rxd1 (black to play). *(line 1094)*
- Lecture 395: Rxg3+ Kxg3 Rg6+ Kf2 Qc2+ (black to play). *(line 1096)*
- Lecture 396: Bxh3 Qxh3 Ng4+ Kg2 Ne3+ Kh2 Nxf1+ Qxf1 Rf8 Qe1 Rf2+ Qxf2 Bxf2 wins (black to play). *(line 1097)*
- Lecture 397: Bxf5 exf5 Rxe8 (or 1...Qxf5 Qxh6+ Kf7 Rf3) wins. *(line 1098)*
- Lecture 398: Rxg6 Qxg6 Rg3 Qb1+ Kh2 Rg8 Qh5+ Rg6 Qxh7+ Kf8 Qe7+ Kg8 Qe8+ Kh7 Qh8++ mates. *(line 1099)*
- Lecture 402: Rxa3 Qxa1+ Rb1 Re1+ mates (black to play). *(line 1100)*
- Lecture 404: Qxf7+ Kxf7 Bd5+ Kg6 Bf7++ mates. *(line 1101)*
- Lecture 408: Rxc1 Qxc1 Bxe6+ Kh8 Bxg7+ Kxg7 Qf7+ Kh8 Qf6++ mates. *(line 1102)*
- Lecture 409: Qxf4 Bxf4 Rxh5 gxh5 Rxh5 (white soon mates on h8). *(line 1103)*
- Lecture 411: Bxc3 bxc3 g5 Nh3 Rxe2 wins a piece (black to play). *(line 1104)*
- Lecture 413: Qxf3+ gxf3 Rh1+ Kg2 R8h2+ Kg3 Rh3+ Kg2 R1h2+ (black to play). *(line 1105)*
- Lecture 416: Qxg2+ Qxg2 Ng3+ hxg3 Rh8++ mates (black to play). *(line 1106)*
- Lecture 417: Rxg7 Bxg7 Rxh6+ Bxh6 Qxh6++ mates. *(line 1107)*
- Lecture 420: Rxd6 Bxd6 Qg7++ mates. *(line 1108)*
- Lecture 421: Rxe4+ fxe4 Bg4++ mates (black to play). *(line 1109)*
- Lecture 425: Qxf1+ Kxf1 Ra1+ Qc1 b2 wins material (black to play). *(line 1110)*
- Lecture 426: Qxg7 Kxg7 Nxd7 Kg8 Nf6+ Kf7 Nd5+ Kg8 Nxc7 wins (white to play). *(line 1111)*
- Lecture 430: Rxe7 Kxe7 Re1 wins (white to play). *(line 1112)*
- Lecture 431: Nxf6+ Nxf6 Rxf6 Qxf6 Re8+ Rxe8 Qxe8+ Bf8 Qxd7 wins (white to play). *(line 1113)*
- Lecture 434: Bxh6 gxh6 Qxh6+ Bxh6 Rg7+ Kh8 Rxh6++ mates (white to play). *(line 1114)*
- Lecture 435: Bxd7 Bxd7 Rxd7 Qxd7 Nf6+ gxf6 Rg1+ wins (white to play). *(line 1115)*
- Lecture 436: Qxd4 Qxd4 Nf5 wins (white to play). *(line 1116)*
- Lecture 439: Nxf3+ is the follow up. *(line 1117)*
- Lecture 441: Qxd7 Rxd7 Re8+ Kh7 Rcc8 Rd8 Rexd8 wins (white to play). *(line 1118)*
- Lecture 452: Rxg5+ hxg5 h6+ Kxh6 Qh8+ Rh7 Qxh7++ mates (white to play). *(line 1119)*
- Lecture 454: Qxb7+ Kxb7 Bxd7+ Ka8 Rxb8+ Kxb8 Rb1+ Ka8 Bc6 mates (white to play). *(line 1120)*
- Lecture 460: Qxe4 Rxe4 Bxe4 Qe2 Rd1+ Qxd1 Nf2+ wins (black to play). *(line 1122)*

### U138 · Sacrifices that lock, drag and open: the queen and rook offers (Every move, 13 lines)

**Why not:** drill banks: positions for training, not rules

- Lecture 67: Several checks existed. Two were dropped fast, because they gained nothing. *(line 1132)*
- Lecture 124: The rook capture on f7 was played, and the king had to take. *(line 1133)*
- Lecture 176: The checks were listed: the pawn check on e6, the queen check on g6 and the rook capture on g7. *(line 1134)*
- Lecture 181: There were no checks. The one capture, the queen capture on d6, gave no spice that could be used. *(line 1135)*
- Lecture 186: There were six checks, and one more that looked crazy: the rook check on h6. *(line 1136)*
- Lecture 227: Two checks were listed: the queen capture on h7 and the queen check on g7. *(line 1137)*
- Lecture 231: The rook check on f8 was different. The enemy rook could not take it, so the king had to leave. *(line 1138)*
- Lecture 248: The second bishop check was mate. The transcript calls the first move the maker of the weakness. *(line 1139)*
- Lecture 250: The queen was also looking at the square g2, so the order of the checks mattered. *(line 1140)*
- Lecture 257: Three checks were on the board: the queen check on b7, the queen check on a8 and the queen capture on c7. *(line 1141)*
- Lecture 271: A piece can restrain your queen's access to a square. *(line 1142)*
- Lecture 281: When many queen checks exist, test the one that liberates a piece. *(line 1143)*
- Lecture 432: Qxh7+ Kxh7 Rh3+ Nh4 Rxh4+ Kg6 Rh6+ Kg5 f4+ Kxg4 Ne3++ mates (white to play). *(line 1144)*

### U139 · Drill bank C: positions opened by a quiet piece move (Every move, 32 lines)

**Why not:** drill banks: positions for training, not rules

- Lecture 309: Qb8+ forces Kxb8 or Kd8. Kxb8 loses to c7#. Kd8 loses to Qxd6+ (more material). *(line 1148)*
- Lecture 311: Nd5 is a major threat: exd5 Bxf6 threatens Bxe7 and Qh7 mate. *(line 1149)*
- Lecture 315: Rh6+ gxh6 Qxh6+ Kf5 Qg5+ (or Rh5+ Kg4 Rg5+ Qxg5 Qxg5#) wins. *(line 1150)*
- Lecture 320: Rh8+ Kxh8 Qd8+ Kh7 Qxh4+ mates. Rh8+ vacates the h8 square (square vacation spice). *(line 1151)*
- Lecture 358: Qf2 f6 (f5 Qh4 Kf7 Rxf5+ exf5 Re7+ Kg6 Qg5++) Re3 wins. *(line 1152)*
- Lecture 360: Qe2 Nf6 Nc6+ wins the queen. Qe2 is a quiet move (not a check). *(line 1153)*
- Lecture 361: b6 axb6 c6 bxc6 a6 creates a pass pawn. The king is too slow to catch the pawn. *(line 1154)*
- Lecture 364: g5 Be3 g4 wins a piece (black to play). g5 is a pawn move that attacks the bishop. *(line 1155)*
- Lecture 372: Qxd8+ Kxd8 O-O-O+ wins material. Qxd8+ is a check that creates a weakness. *(line 1156)*
- Lecture 374: Nc3 saves the knight (black to play). Rb1++ is the follow up. *(line 1157)*
- Lecture 393: Rd1+ Kh2 Qh3+ Kxh3 Rh1+ mates (black to play). Use it: A check can create a weakness of the last move (d1). *(line 1158)*
- Lecture 401: Re8 Qxe8 Qxf6+ Kg8 Bh6 wins. *(line 1160)*
- Lecture 403: Rc7 Qxc7 Qxe6+ Ke8 Qf7+ Kd7 Be6+ Kc6 Rc1+ Kb7 Rxc7+ Kxc7 Qxe7+ wins. *(line 1161)*
- Lecture 419: Bh6 Nxe5 Bxg7+ Kg8 Bxe5+ Bg5 Rxg5++ mates. *(line 1162)*
- Lecture 424: d6 Bxd6 Nf5 wins (white to play). *(line 1163)*
- Lecture 427: Qf6 Qxf6 Re8++ mates (white to play). *(line 1164)*
- Lecture 429: Be7 Qxh8 Bh4++ mates (black to play). *(line 1165)*
- Lecture 433: Be4 Qxb3 cxb3 e3 b2 wins material (black to play). *(line 1166)*
- Lecture 438: Qa8+ Kh7 Rxg7+ Rxg7 Nf6 mates (white to play). *(line 1167)*
- Lecture 440: Nf4 Rxg6 Bg2+ Rxg2 fxg2+ Kg1 Ne2+ Kxg2 Nxd4 wins material (black to play). *(line 1168)*
- Lecture 442: Rd8+ wins (1...Rxd8 Qxa1 or 1...Nxd8 Qf8+ Rg8 Qxg8 mate) (white to play). *(line 1169)*
- Lecture 445: Qg7+ Nxg7 Nh6++ mates (white to play). *(line 1171)*
- Lecture 446: Ng5 Bxh2 Rxh7+ Qxh7 Nxf7++ mates (white to play). *(line 1172)*
- Lecture 447: Rd8 Rxd8 Rxc7 wins a piece (white to play). *(line 1173)*
- Lecture 448: Qf6 Bg3 e4 wins a piece (black to play). *(line 1174)*
- Lecture 449: Be1 wins more material (black to play). *(line 1175)*
- Lecture 450: Qe8+ Rxe8 Bd5+ wins (a pawn queens) (white to play). *(line 1176)*
- Lecture 455: Bg8 wins (threatening Qh7 mate and Rxd8) (white to play). *(line 1179)*
- Lecture 459: Re8+ Nf8 Nh6+ Qxh6 Rxf8+ Kxf8 Qd8 mates (white to play). *(line 1180)*
- Lecture 461: e6 Qxb2 exf7+ Kxf7 Qg6+ Kf8 Qxe8# mates (white to play). *(line 1181)*
- Lecture 462: Rd7+ Kxf6 Qh4+ g5 Qh6+ Ke5 Qg7++ mates (white to play). *(line 1182)*
- Lecture 467: Tips: Qf6 wins (threatening Qf8 mate). *(line 1183)*

### U158 · The positional exchange sacrifice (Middlegame, 17 lines)

**Why not:** positional sacrifices: Adam gives material only when its calculation gets it back; long-term compensation cannot be counted by rule

- A ROOK FOR A MINOR PIECE IS TWO POINTS ON THE TABLE and can still be right: the sacrifice is sound when his rooks have no open file and your surviving minor piece owns a colour complex he cannot contest (L57, L95). *(line 297)*
- THE CLASSIC PATTERN: Rxc3 bxc3. His queen's structure is shattered, the c-file is yours, and his rooks stare at closed pawns for the rest of the game (L33). *(line 298)*
- DEMAND SOMETHING CONCRETE: a central pawn plus the blockade, or an unassailable outpost on the fifth or sixth rank. *(line 299)*
- QUEENS ON FOR THE ATTACK, QUEENS OFF FOR THE BLOCKADE: keep them to hunt his king, trade them when the fortress is the aim (L74, L92). *(line 300)*
- JUDGE IT AFTERWARDS BY THE PAWN, THE FILE AND THE PIECE, not by the material table: two pawns and a file is already payment (L19). *(line 301)*
- AN EXCHANGE SACRIFICE GIVES A ROOK FOR A MINOR PIECE, and it is a positional one when what comes back is pawns and squares rather than a forced mate. *(line 302)*
- THE TREND MUST BE VISIBLE: if the same process collects a second pawn in a few moves, the sacrifice does not need calculating to the end. *(line 303)*
- THE ROOK GIVEN AWAY MUST BE THE ONE WITH NO FUTURE, and the square it gave up must be the square the attack needs. *(line 304)*
- At move 22 Black chose between 22...Bc5, giving the rook on a8 for the bishop on d5, and 22...Qd8 or 22...Bb7, which keep the material and wait. *(line 312)*
- At move 24 Black chose between ...Rxg2+, giving a rook for a bishop, and ...Rg8, keeping the rook. *(line 316)*
- REMOVE THE DEFENDER: if the rook you sacrifice takes the piece that defends a key square, the square is yours; sacrifice the exchange when it removes the defender of a key square. *(line 317)*
- THE KING MUST BE EXPOSED: the exchange sacrifice works only when the enemy king has no shelter; otherwise the rook is just lost. *(line 318)*
- THE FOLLOW-UP MATTERS: the sacrifice must be followed by a concrete threat; if there is no threat, the compensation evaporates. *(line 319)*
- Rxd5 gives the exchange back to keep the white king in the centre; it is an exchange sacrifice, and the lecture calls it forced but strong. *(line 321)*
- Bxa2 wins a second pawn, and the two pawns pay for the exchange; 23...Bxa2 is the second pawn; do not stop at one. *(line 322)*
- A ROOK FOR A MINOR PIECE IS A PURCHASE; name what it buys: name the asset the exchange buys before you play it, and count it in pawns. *(line 323)*
- DO NOT SACRIFICE BEFORE THE KING IS COMMITTED. THE EXTRA PAWN MUST HAVE A SQUARE TO RUN TO. *(line 324)*

### U159 · Positional sacrifices and positional gambits (Middlegame, 18 lines)

**Why not:** positional sacrifices: Adam gives material only when its calculation gets it back; long-term compensation cannot be counted by rule

- A PAWN CAN BE GIVEN FOR POSITION, NOT FOR A LINE. The gain is squares and lines, not material. *(line 328)*
- THE SACRIFICE OFTEN SHUTS A BISHOP OUT: his good bishop loses its diagonal; ask which bishop the pawn takes squares from; when his bishop needs a diagonal, take it with a pawn. *(line 329)*
- THE PAWN LEAVES A SQUARE BEHIND: your own piece uses it, and it becomes a strong post. *(line 330)*
- FISCHER'S RULE APPLIES: tactics flow from a superior position, and the sacrifice makes the position superior. *(line 331)*
- THE QUEEN GOES FOR TWO PIECES: you get a bishop, a rook or two pieces, and the game goes on. *(line 332)*
- THE REASON IS THE STRUCTURE: the pawns and the squares matter more than the points here; find his weak squares and the weak pawn; use it when his pawns will be weak after the trade. *(line 333)*
- HIS KING SAFETY IS THE TARGET: the sacrifice is good when his king is weak and your pieces work together; look at his king safety first; use it when his king is weak and your bishops are strong. *(line 334)*
- THIS IS FOR ADVANCED PLAYERS: there is no forced line, so the risk is high; use it when you are a strong player and time is short. *(line 335)*
- TACTICS SERVE THE POSITION: you use a tactic to get the structure you want. *(line 336)*
- REMOVE HIS GOOD BISHOP: trade off the bishop that could fight your knight, and the rest is easy; trade the piece that fights your plan; offer a pawn to take his bishop off; use it when his bishop is the only defender of his squares. *(line 337)*
- TAKE HIS COUNTERPLAY AWAY: the pawn he wins must not give him a single active move; check that he gets no counterplay; use it when he has no active plan. *(line 338)*
- At move 23 Black chose between 23...Ne3, giving a knight for a rook and two pawns, and 23...Nf6, keeping the knight and the tension. *(line 339)*
- COUNT THE PAWNS THAT REMAIN, NOT THE ONES YOU WON: after 26...Qxb3 Black was three points up with five pawns against four, but two of his five stood doubled on b7 and b5, where the front pawn blocks the back one, and the rest were on c6, g6 and h6 with no n… *(line 340)*
- TWO PAWNS ON NEIGHBOURING FILES ARE ONE UNIT; TWO ON ONE FILE ARE ONE PAWN. *(line 341)*
- PASSEDNESS IS DECIDED BY THREE FILES: a pawn is passed when no enemy pawn stands ahead of it on its own file or on either neighbouring file; count those three files before you call a pawn a runner. *(line 342)*
- A ROOK IS WORTH FIVE ONLY WHEN IT HAS A FILE: count the files it can enter before you trade it for a minor piece: Black's rooks reached the a-file only after 25...Rxa2, and the f-file was closed by White's f5 pawn. *(line 343)*
- JUDGE THE TRADE IN THE ENDGAME IT LEAVES: when the queens came off at move 30 and the b5 pawn fell at move 31, the position was three pawns each, White's e5 and f5 connected and passed, and Black's material plus could not stop them: the sacrifice was decide… *(line 344)*
- b4 32...c3 32...c2 make the passed pawn, and 44...Qxh5+ ends it; 32...c2 makes the passer; the queen then wins the endgame. *(line 347)*

### U224 · Model endings II: rook endings in practice (Endgame, 24 lines)

**Why not:** model endings: master games to study; their rules are carried by E1-E16

- Pawns can be given for activity: here White gives two pawns and wins, because the king and the rook are worth more; count the pawns, then count the activity, activity decides here (you are two pawns down with an active king, keep the activity). *(line 322)*
- The rook can attack and defend in one move, so make the multi-purpose rook move first: that is the first move here, and Rook a6 is the move to remember from this game. *(line 323)*
- A bishop trade can give a rook and pawn ending that is won or lost (you have a bishop to trade, look at the rook ending first): here c5 was the losing decision. *(line 324)*
- There are two ways to win such endings, the tactical sacrifice and the modest one; the modern way is to keep the pawn (choose your method: the modest one keeps the pawn; the modest plan is the safer one; you are a pawn up, keep the pawn, take space; you can… *(line 325)*
- Rook and pawn endings are hard for everyone: here Fischer made a mistake in a technically winning position, and his opponent later made a worse one. *(line 326)*
- A pawn up with isolated pawns is not a win by itself: the king must become active first (activate the king before you defend the pawns; you are a pawn up with weak pawns, use the king). *(line 327)*
- Both players were grandmasters and both made inaccuracies in the same ending: these endings are not simple for anyone. *(line 328)*
- A rook ending is won by the king, not by the pawns: get the king to a central square first (walk the king to the centre; the king must cross the centre in these endings; you have an extra pawn and rooks, bring the king). *(line 329)*
- Rubinstein won endings that looked drawn, and he began by centralising the king (centralise the king first; the king in the centre is worth a pawn here; you have an extra pawn and rooks, centralise the king). *(line 330)*
- Bishop a6 takes the bishop pair away and leaves him with a worse structure in the ending; trade into the ending that suits your structure (you have the better structure, go into the double rook ending). *(line 331)*
- Take with the bishop on c6: it fragments his pawns, and a7 becomes a target (take the pawn that fragments his structure; a bishop trade can be the best move in a double rook ending; you can fragment his pawns, do it before the rooks come off). *(line 332)*
- Rook d4 is a multi-purpose move: it can take f4, it controls c4, and it lets the rook go to e4 later. *(line 333)*
- Rook a6 is a multi-purpose square: from there the rook hits c6 and a7 at the same time (rook a6 or rook h6 hits two pawns from one square; you can hit two pawns, find that square; find the square that hits two pawns, and take it with the rook). *(line 334)*
- Shirov chose the double rook ending on purpose: the knight looked good, but the rooks had targets (choose the ending where your rooks have targets; a knight trade can be right when the rooks are the winners; you can trade a good knight for a rook ending wit… *(line 335)*
- Trade queens: here the queen trade was the best move and the engine's choice, because the ending favours Black; the queen trade is a decision, not a simplification (you can trade queens into a better ending, do it). *(line 336)*
- The first move of the ending can already lose: Rook b3 let b takes c5 with two extra pawns, so rook c4 was the only good move (look at the pawn on the fourth rank before you move the rook). *(line 337)*
- Bishop takes d5 goes into a rook ending with pawns everywhere: that is the best move, and it is about equal on paper, but equal on paper does not mean drawn in practice (you have a rook ending with equal pawns, try the grind; do not agree a draw in a rook e… *(line 338)*
- King g2 was a mistake: it gave away the chance to keep the rook, and the rook against knight and bishop is a heavy responsibility. *(line 339)*
- Bishop takes b6 loosens his pawns: that is the right decision, and it leads to a rook and knight against rook and knight ending (take on b6 to loosen his pawns; his pawns are loose, take on b6). *(line 340)*
- Do not trade rooks to simplify: trade the knights, and keep the rooks for the rook ending that follows; trade only when the ending that follows is clearly won (he offers the rook trade, look at the pawn ending first). *(line 341)*
- Knight b5 was a bad trade: rook d1 check first would have kept the knights on and the game even. *(line 342)*
- A bishop on b7 or d7 keeps the king out: bishop c6 was the strong move (keep his king out with the bishop; a bishop that covers the entry squares is worth a pawn; your king wants to enter, cover the squares with the bishop). *(line 343)*
- Rook f6 check is a good move: the active king is not needed, and the ending is even whatever he chooses. *(line 344)*
- Rook c4 is one of the best moves: one pair of rooks comes off and the a5 pawn is left as the target (trade one pair of rooks to fix the target; he has a weak a pawn, trade the rooks first). *(line 345)*

### U225 · Model endings III: knight and bishop endings in practice (Endgame, 12 lines)

**Why not:** model endings: master games to study; their rules are carried by E1-E16

- In a knight ending, structure comes first: look at the pawn structure before the pieces. *(line 349)*
- A knight ending can be drawn in theory and still be lost in practice: the defender must find a plan, and the attacker only has to wait. *(line 350)*
- The bishop is of the wrong colour: with only the a pawn left, the corner saves him, and the king never leaves it (a rook pawn on the bishop's colour is a draw). *(line 351)*
- With a knight against a bishop, the knight forks and the bishop skewers (knights fork; bishops skewer): keep that in mind and check both every move. *(line 352)*
- Simplify when your bishop is the better piece: compare the bishop with the knight before you trade, and trade the rooks if your bishop is better (trade rooks and queens). *(line 353)*
- Prepare the ending before you enter it: Fischer used his rooks to put Black's pawns on the light squares and the bishop's colour (fix his pawns on your bishop's colour). *(line 354)*
- His bishop is bad and it has no targets: that is the whole character of the ending; a bishop with no targets is a bad piece, not a weak one, so do not offer it any. *(line 355)*
- Trade the defender, not just a piece: find the bishop that guards his king's squares and trade it off; taking the light-squared bishop off leaves the king a road on the light squares; you can take his light-squared bishop, do it. *(line 356)*
- Take the knight with the bishop when the bishop has no scope (trade the bishop for the strong knight if the bishop is bad): Bishop takes e5 is the move. *(line 357)*
- Take the bishop, even with a good knight: Knight takes d7 check leaves him weak on the light squares (take the bishop that guards the light squares; his bishop guards the light squares, take it). *(line 358)*
- Take on f3 and trade the queens: the same-coloured bishop ending is good for Black because the white bishop is stranded on g3 (trade queens when his bishop is bad; his bishop is shut in, trade everything else). *(line 359)*
- Two knights against a bishop is good when the pawns are fixed (his pawns are fixed, trade into two knights against a bishop); the lecture gives White a small edge and a comfortable game, and two knights cover more squares than a bishop and a knight. *(line 360)*

### U226 · Model endings IV: opposite-coloured bishop endings (Endgame, 4 lines)

**Why not:** model endings: master games to study; their rules are carried by E1-E16

- Opposite-coloured bishop endings are often drawish, and two extra pawns do not always win them (L89). *(line 364)*
- Put your pawns on the squares his bishop does not control (L89): here they went to dark squares, away from his light-squared bishop. *(line 365)*
- Once the target exists, fix it with a5 and the passed pawn ties the bishop down for the rest of the game (L90). *(line 366)*
- A positional pawn sacrifice can be the best defence (L89): giving another pawn can build a fortress that two extra pawns cannot break. *(line 367)*

### U227 · Model endings V: majorities, passed pawns and breaks in the ending (Endgame, 12 lines)

**Why not:** model endings: master games to study; their rules are carried by E1-E16

- His doubled pawns are his problem; yours can be a resource: trading one pawn gives you a target on a file. *(line 371)*
- A protected passed pawn on the h-file and a pawn on g4 are a big endgame asset; here Black had both. *(line 372)*
- With a pawn majority far from the kings, the king must go to the centre first: that is the whole plan (take the centre with your king; you have a distant majority, king to the centre). *(line 373)*
- Activate the king first: King d2 came before anything else, even when the knight could take a pawn (activate the king before you take pawns; the king is the strongest piece in this ending; bishop against knight, walk the king in first). *(line 374)*
- Take the pawn that makes the passed pawn: pawn b2 was the best move and it won a piece or a pawn. *(line 375)*
- Rook b2 invited the trade, and Capablanca took it: the rook on the seventh rank was worth more than the pawns. *(line 376)*
- The tactic in the middle game gave White two connected passed pawns: that is the reason the ending is won; take on d7 for the two connected passed pawns. *(line 377)*
- Take on d2: the bishop capture wins the d4 pawn, and that isolated queen pawn is a sign of a good ending; an isolated queen pawn is a target in every ending (take towards the weak pawn; he has an isolated pawn, trade pieces, not pawns). *(line 378)*
- Simplify when the ending is yours (trade into the ending you want): rook takes d2 check starts a rook and knight against rook and knight that favours Black. *(line 379)*
- His isolated queen pawn is the weakness: after the rooks come off, it is only a target; an isolated pawn is a target for the whole ending, keep it under attack. *(line 380)*
- Simplify when you have the majority: queen takes e4 was the strongest move, because each piece left on the board is work you must do (trade queens when the ending is clear; you are offered the queen trade, take it if your majority is better; every piece on … *(line 381)*
- Look for the two connected passed pawns: the pawn on b7 is the only stopper, and it can be removed (find the pawn that stops your connected passed pawns; connected passed pawns need one stopper removed; your pawns are blocked by one pawn, undermine it). *(line 382)*

## B. Rules Adam follows only partly (593 lines)

### U113 · Building a repertoire: tabiyas, plans and surprises (Before the game, 4 lines)

**Adam checks:** O19 O3 BG1. **Not checked / why:** the opening book: the lines the course quotes (adam-book.js), played only when the calculation keeps them; what a draw is worth and surprise choices are human

- The result you need picks the opening: before the game decide what a draw is worth, and if it is worth nothing open with a defence that gives both sides winning chances (2...g6, 4...d6 and 6...e5 instead of the quiet Nimzo-Indian), keeping a second opening … *(line 15)*
- A repeated retreat gains tempo: 9...Qe8 and 12...Nf6 make White's bishop go to e3, g5, d2 and e3 again in four moves. *(line 16)*
- Copying is comfortable for the side that would accept a draw, and here every move is answered in kind through move ten; copy while the position is equal and stop the moment you can take something he cannot take back the same way. *(line 17)*
- The opening does not end when the pieces leave their first squares: it leaves a grip on a square, and the middlegame plan grows from it, so before you leave the opening name the square your pawns hold in his half. *(line 18)*

### U232 · Style: why a fixed style is a liability, and the hats (Before the game, 10 lines)

**Adam checks:** MODE. **Not checked / why:** the hat is chosen from the one-word verdict (convert, squeeze, imbalance, defend); style talk itself is not mechanized

- Black has a protected passed pawn on d3, and the lecture says this already gives him the better game. *(line 22)*
- A FIXED STYLE IS A PREDICTABLE TARGET. Preparation makes a one-track player cheapest to beat. *(line 23)*
- Buy the opposite position with your first three moves, before tactics can decide anything. *(line 24)*
- STYLE EXISTS ONLY WHERE SEVERAL MOVES ARE REASONABLE. With one best move there is nothing to choose. *(line 25)*
- Choose by cost-benefit, not taste: keeping queens helps against the weaker player and hurts against the stronger. *(line 26)*
- A METAPHOR TRANSFERS PROPERTIES, it does not describe them: "clear the blockages" makes you look for blockages. *(line 27)*
- RANGE IS PAID FOR BY ACCURACY. Every phase has to be sound or the range costs material. *(line 28)*
- THE FIGHTER HAT IS A DECISION: choose the position where your pieces are worth more than his. *(line 29)*
- THE HAT TRADES MATERIAL FOR QUESTIONS. Count what the sacrifice buys, not what it costs. *(line 30)*
- UNIVERSAL STYLE IS FREEDOM, NOT COMPLEXITY. The more hats you wear, the fewer positions you fear. *(line 31)*

### U233 · Know the opponent; prepare body, nerves and chess (Before the game, 4 lines)

**Adam checks:** BG1. **Not checked / why:** plays every game for a win (a repetition counts as a small minus when not worse); sleep, nerves and opponent study are human

- Preparation has one base idea: know yourself first, then compare your strengths with the opponent's weaknesses. *(line 35)*
- Build a six-point portrait: attacker or defender, type of center he handles, strategical skill, tactical skill, endgame skill, opening repertoire. *(line 36)*
- Training before a tournament has one aim: bring you to your top condition. *(line 37)*
- Play every game for a win: playing for a draw against a stronger opponent makes you passive and hands him the initiative. *(line 38)*

### U021 · Material imbalances: minor pieces against rook, queen and more (Every move, 2 lines)

**Adam checks:** J-material J-passers. **Not checked / why:** imbalances are counted by points and squares; special cases (two pawns on the sixth) via the passer terms

- Do not do the arithmetic: 3+3 = 5+1 = 6, but two minor pieces are much better than a rook and a pawn in the vast majority of positions, and 9 = 3+3+3 does not make three minor pieces equal to a queen: they are much better, usually better than queen and pawn. *(line 53)*
- An imbalance is not a score sheet: after every major trade ask which side has the shorter plan. *(line 57)*

### U027 · The double attack: one move, two targets (Every move, 22 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- A double attack is one move that makes two threats at once - two targets, one move - so the opponent, who has only one move, can save only one; two targets need two moves to save. *(line 99)*
- There are two kinds. One piece hitting two targets is a fork - the fork is a double attack by a knight (or any one piece); the words overlap, the transcript uses both names and either is fine, and the knight fork has its own lesson. *(line 100)*
- The geometry is the square, not the piece: two targets one move apart from your piece, whatever they are. *(line 101)*
- The gain is the difference between the two targets, not their sum, because the opponent answers one of them. *(line 102)*
- The best form checks and attacks. A check that also hits a piece cannot be ignored: it is two moves in one, because the check must be answered first and the fork collects afterwards, so the piece is lost anyway and the second attack is free. *(line 103)*
- The best targets are undefended pieces, king plus piece, and piece plus mate threat; the second target is often the king but need not be - two loose pieces are enough - and is often the queen, whose value pays for any sacrifice. *(line 104)*
- The second form is a pawn push. The pawn is the cheapest forker: a push costs one tempo, attacks both squares beside it, and cannot be taken by either target, so a pawn move that attacks two pieces is free. *(line 105)*
- The move is often quiet: a queen or a rook move to a safe square can make two threats at once, and a quiet move that makes two threats is strong. *(line 106)*
- A double threat is one move that creates two threats for the next move - normally a mate threat and a threat to win material. *(line 107)*
- The classic shape: a rook goes to a square where it threatens mate on the back rank and attacks a bishop - one square, two jobs. *(line 108)*
- The mate threat must be real: if he can stop mate with one move that also saves the piece, you have gained nothing. *(line 109)*
- It also works as defence: a threat of mate buys the tempo you need to deal with his attack. *(line 110)*
- Check plus promotion: the first threat is often a check and the second the capture you want, but the second can be a pawn - a pawn near the queening square is a permanent problem, and a check plus a promotion threat is very strong. *(line 111)*
- The first move is often a sacrifice: checks, a capture or a lure (a sacrifice that must be accepted) pull his king or queen to the square you need, so that one move can hit two of his pieces. *(line 112)*
- A pin and a double attack together win a piece: the pin stops the defence and the fork takes two targets; a pin is a free second target, because a pinned piece cannot run and the other piece is the one that goes. *(line 113)*
- An overworked piece is a threat in waiting: one defender cannot guard two targets on the same turn, so take one and the other falls. *(line 114)*
- Openings are full of double attacks: a pawn move or a knight move often hits two pieces, and the king in the centre is the first target, with a check the easiest second target. *(line 115)*
- Some double attacks are better than others, and the first one you see is not always the one that wins. *(line 116)*
- Aim for a threat he cannot answer: he has one move, so give him two problems, not one. *(line 117)*
- Both threats must be real, and the attacking piece must be safe from both targets: before a fork count the targets and check that the forking piece cannot be taken on the square it lands on. *(line 118)*
- A double attack on two defended pieces wins nothing - both can be defended and you have only lost a tempo - so check the guards first. *(line 119)*
- The defender has a count too. A double attack fails when one enemy move answers both threats - a pawn push in front of your queen often blocks the mating line, and a target that can take your attacking piece ends the tactic - and it can be answered by a big… *(line 120)*

### U028 · The fork: knight forks, check forks and triple forks (Every move, 21 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- A fork is one piece attacking two or more enemy pieces (targets) at once with one move. *(line 124)*
- The knight is the usual and best forker, and course 1 treats the knight fork as a module of its own because the knight's jump is the hardest move in chess to see. *(line 125)*
- A fork that starts with a check is absolute and is the one that wins. *(line 126)*
- The names are optional. A fork of king and queen is the royal fork (the fork square must simply be a knight's move from both), and a fork on queen and rook is the family fork; you do not need to remember them, because royal and family are names, not extra t… *(line 127)*
- A triple fork attacks three pieces with one move. It is the same tactic with a longer list of targets, any three pieces will do (two rooks and a queen, or two rooks and a bishop), and it does not need a check: one move can save only one piece, so the enemy … *(line 128)*
- The fork square must be safe, because the squares are what matter. *(line 129)*
- If his pieces control the fork square, remove them: list the defenders of the fork square and remove the cheapest one that matters - deflect the defender, sacrifice to lure it away, or pin the piece that guards the square. *(line 130)*
- Count what each target is worth and what defends it. A fork of two defended pieces is a wasted move, and three small pieces still leave you short if the knight is lost. *(line 131)*
- Prefer forks that come with check, then forks that win a rook for nothing, then forks that win an exchange, in that order. *(line 132)*
- Count the whole trade, including your own king. A fork can leave your own king open: the knight on e3 was holding the e-file, and moving it to d5 let the rook in on e7 for mate, so a knight that leaves a file can open a mate on your own king. *(line 133)*
- Most forks are not there yet and need a preparing move: something must first go to a bad square or leave the line, or you must bring the knight to the forking square. *(line 134)*
- A check buys the tempo, and it is the easiest tempo. Bring the knight to the fork through a check: the enemy must answer with his king, the knight makes its forking move on the next turn, and whichever square the king takes does not matter - the fork still … *(line 135)*
- The lure (decoy): a sacrifice that forces his king or queen onto a square where the fork exists wins a queen for a rook or a bishop. *(line 136)*
- The chain: after he recaptures, the recapturing knight can fork again. *(line 137)*
- An unstoppable fork is a threat, not a move. You play a quiet move that threatens the fork, and to stop it the enemy must control the forking square; when no enemy piece can reach that square in one move, the fork will happen and is a promise. *(line 138)*
- The quiet move must be safe: a threatened knight that is not guarded is a knight the enemy takes, while in the first board the knight on f4 is guarded by the queen on f3, so taking it costs Black a queen. *(line 139)*
- Look at what a fork frees, not only at the piece it wins. In course 8 the queen check on h7 failed at once (the king went to e7 and the queen was chased away), but the knight check on d7 forked king and queen, so the reply was forced; it also freed the rook… *(line 140)*
- Look for every check, and look twice, because it is easy to miss one. *(line 141)*
- In a game nobody tells you the fork is with a knight; you must find the piece yourself, which is why course 12 hides it. *(line 142)*
- The first idea is often not the best. In course 12 a rook check first spoils the fork, and the pawn push first wins. *(line 143)*
- Do not simply move one of the two attacked pieces. Look for a broken fork: give check with one of the two pieces, threaten mate, capture the forking knight's support, or move one piece with tempo, before you give one up. *(line 144)*

### U029 · The pawn fork (Every move, 1 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- After the knight, the pawn is the usual forker: most forks in a game are made by one of the two, and a pawn fork costs one point and wins as much as a knight fork (a rook, often; do not look for more). *(line 151)*

### U030 · The pin: absolute and relative (Every move, 20 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- A pin is a line attack on a piece that stands in front of a piece worth more. *(line 155)*
- Only line pieces pin. A bishop pins on diagonals, a rook on ranks and files, and the queen on any line (rank, file or diagonal); a king, a knight and a pawn give no line to hold a piece on. *(line 156)*
- A pin against the king is absolute. The pinned piece may not leave the line at all, because the king would be in check; it is the strongest pin, and every square the piece watched is open. *(line 157)*
- A pin against a queen or a rook is relative. The piece may move, but then the piece behind it falls, so the move must be worth more than the loss. *(line 158)*
- A pinned piece may not leave the line, but it may still move along the line and may still capture the piece that pins it. *(line 159)*
- The power of a pinned piece is illusory. It guards squares it cannot reach, so treat them as free; what a piece pinned to its king defends is hanging, and a pinned piece cannot come to the help of its king. *(line 160)*
- Pins are a "meat and potatoes" tactic. They appear in almost every game and are easy to find, so look for one in every position. *(line 161)*
- A pin does not win material by itself; it wins when you attack the pinned piece, which cannot run. *(line 162)*
- When nothing defends the pinned piece, the attack wins it whole (one bishop move takes a rook that may not leave the line - take it at once). *(line 163)*
- So when the pinned piece is defended, add a second attacker before you take (a pawn attacker if it has one defender), and count attackers against defenders before you call the piece lost. *(line 164)*
- An absolute pin wins material by force - count the pieces. It is often made with a tempo move (one rook or queen move creates it), and it often comes with a deflection, because the pinned piece is also the guard of an important square; when his queen is the… *(line 165)*
- Choose the pin square with care. Pick the one that leaves your next move free (a square further back can let the defence interfere), and count every enemy defence, above all one that also attacks your queen, because it takes the move you needed. *(line 166)*
- A pin can last for many moves; it is a plan and a strategy, not only a tactic that wins at once. *(line 167)*
- So do not rush. Exploiting a pin at once is often weak because you simplify and lose the gain; do not simplify while it holds. *(line 168)*
- The pin often comes with a pawn wall - a pawn near his king holds a square while his piece is pinned - and you should keep your own pawn structure while the pin does the work. *(line 169)*
- Before trading into a pin, ask what the pinned piece is defending; the answer is usually the pawn or square the pin is really aimed at. *(line 170)*
- Remove your own pins quickly. A pinned piece is half out of the game; break the alignment and it comes back to life. *(line 171)*
- A pin can be broken. The pinned piece may capture the pinner; the pinned side may move the piece behind and release the line (a relative pin is broken by the shielded piece simply moving to a better square); he may break it with a check, or by taking the pi… *(line 172)*
- Pins and loose pieces are two halves of one lesson. Every loose piece on your side is a combination waiting to happen, so every move ask of each piece whether it is the only guard of a loose man - sole defenders are the pieces to move first. *(line 173)*
- In the course 8 position, the candidate order decided it. The knight checks were dropped because the enemy queen did not have to be given up (the liberation was there but could not be used); the captures were dropped because taking the queen let a knight re… *(line 174)*

### U031 · Exploiting a pin: add attackers, hit it with a pawn, torture it (Every move, 39 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- You have a pin; this is what you do with it. A pin is three pieces on one line - the attacker, the piece in the middle and whatever stands behind it - and any line piece pins: bishop, rook or queen (a rook on the same file does the work of a bishop). *(line 178)*
- An absolute pin is a list of forbidden moves, not a win. The pinned piece is not yet lost: it can still be defended, and it falls only when you attack it with something it cannot capture back. *(line 179)*
- Use the cheapest attacker - pawn, then knight, then bishop - and never a piece that is doing other work. *(line 180)*
- Take the squares, then the piece: every defender you trade off or drive away flips the count faster. *(line 181)*
- A killer pin is a pin the opponent cannot answer: the pinned piece may not move, cannot be defended again and cannot be unpinned in time. *(line 182)*
- Do not break your own pin to grab a pawn. When the bishop leaves the line, the pinned piece is free to run and the exchange goes the other way; leave the pawns on the pin line alone until the piece is won, and when a pawn sits on the pin line keep the pin a… *(line 183)*
- Count the ending before you cash in. The ending after the trade can be worse than the exchange, so count the pawns that remain before you accept the rook for the bishop, and when the trade gives a pawn ending, count the pawns before you take. *(line 184)*
- Pin the defender, not the target. The commonest winning pattern: his knight defends his queen, you pin the knight to the king, and the queen is suddenly defended by nothing. *(line 185)*
- A pinned piece guards nothing it cannot reach. Pinned to its king, it cannot move, so the squares it guarded are free and the square it cannot cover can be attacked: a pinned pawn is not guarding the square it seems to guard, so that square is open to you, … *(line 186)*
- Course 3 adds a caution: a pinned piece still guards its squares in one sense. *(line 187)*
- A pin is a weakness, and a pin made by a forced move is the weakness of the last move. *(line 188)*
- Pins make mates. A pawn pinned in front of the king cannot capture, so Qh5 or Qg6 arrives with threats nothing can answer; a pawn in front of its king can be pinned by a bishop; a king that must take a piece can pin its own pawn; and a pin makes the squares… *(line 189)*
- Discovered check is the conversion tool: a check that moves a piece out of the way wins what it uncovers, and the same pin motif then repeats on the new file. *(line 190)*
- Do not stop at the check. A check (or a capture) can be the tool that creates a pin rather than the win itself: a check that forces the king onto a line with its own piece makes an absolute pin, a forcing check is stronger than one that does not force, and … *(line 191)*
- A major threat can be stronger than a check, and a downside such as a pin can drive the calculation. *(line 192)*
- h-file mate: one check existed, the queen took on h7 and the king took it; the bishop on h6 was pinned to the king, so h6 was not defended; the rook check on h3 used that, as there was no bishop to block, and the queen mate on h4 finished, the bishop coveri… *(line 193)*
- Rxe7: the checks were dropped and most captures did little; one capture won an exchange and left work to do. *(line 194)*
- Nxd6 and Qa3: there were no checks, and most captures were dropped for lack of a follow-up. *(line 195)*
- Rh1+: three checks existed (rook b2, queen c2, rook h1); the first two had no follow-up and the opponent had a dangerous check of his own. *(line 196)*
- Mate threats while pinned: the queen checks on g7 and g8 and the bishop check on e5 reached no exploitable weakness, and one check was a mistake because our knight was pinned and could not move, so only the major threats were left. *(line 197)*
- Nf6+: three checks were listed (rook d8, knight d6, knight f6). *(line 198)*
- Rh1+ and Qh3: two checks were listed; the queen check on d1 lost the queen to the rook and was dropped. *(line 199)*
- Bxg2 or Qxg2: both checks had to be tested. The bishop capture was dropped (the queen takes it with no follow-up, leaving White a piece down); the queen capture was tested against blocks on g1 and king moves, so the check alone was not enough - the real gai… *(line 200)*
- Rxh2+: the only check on the board, which the transcript calls a very high priority move. *(line 201)*
- Rh8+: of two checks the knight check on f6 was dropped because it blocked White's own diagonal (anti-liberation - a check that blocks your own diagonal costs you the line). *(line 202)*
- Qxg2+ dragging the queen: the check dragged the queen away from e1 (a weakness of the last move); Rxe1 followed with the queen on g1 pinned and not defending g2, and Bxf3+ mated on g2; if the queen had gone to f1, Rxf1 was mate at once. *(line 203)*
- Rxf7 and Bb3: checks and other captures had no spice; Rxf7 tapped a downside (the queen was pinned to the rook), and after Qxf7, Bb3 pinned the queen to the king, leaving the opponent in a dreadful situation with no good reply and losing material. *(line 204)*
- Qf6+: the check creates an absolute pin (a weakness of the last move), and Qg6 Bxg5+ Kh5 g4+ mates; the king is in a cage, the checks are forced and a bishop is ready for the final square. *(line 205)*
- Rxf6+: Rxf6+ Bxf6 Ng6# mates, and if Qf7, Ng6# (or Qg8#) also mates, so the opponent resigned. *(line 206)*
- Qxf7+ (two lectures): Qxf7+ Rxf7 Re8+ mates. The check creates an absolute pin on f8 - a weakness of the last move - and the rook on e8 is the follow-up and final blow; f8 is the killer square. *(line 207)*
- Major threats instead of checks: Re8! (no check is convincing and no capture either) attacks the queen; Qxe8 is forced and Nf6+ Kh8 Nxe8 Rxe8 Bxc6 wins, the king being in a cage and a knight ready for the final square. *(line 208)*
- Captures and checks that create a weakness: Rxf6 gxf6 Qh7+ Kf8 Nxe6+ Rxe6 Rxe6 fxe6 Qxc7 wins - the capture creates a weakness of the last move on f6 (gxf6 is forced) and Qxc7 is the final blow, a queen ready for the final square; Qg7+ Rxg7 Rxe8+ Qf8 Rxf8+ … *(line 209)*
- A pin needs one guard. When one piece guards f7, a pin on that piece wins the square; count the guards of f7, find the piece that guards it, and pin it or take it. *(line 210)*
- One loose rook move and the pin decides the game at once, and the same pin wins games at every level, so practise the pattern. *(line 211)*
- A relative pin is a price to pay: the piece may move whenever the move is worth more than what stands behind it, and the count decides. *(line 212)*
- The pin ends when the line breaks: by moving the king off it, by putting a piece in between, or by taking the attacking piece. *(line 213)*
- A relative pin can be unpinned, so the work is the pressure, not the pin. *(line 214)*
- Pins are not one-way: answer his pin with one of your own, and when you are pinned look for the pinning move that also develops, blocks or defends (Bc8 in the Pelletier game did all three). *(line 215)*
- Pressure is not an attack: it is small demands he cannot answer. *(line 216)*

### U034 · The skewer (Every move, 22 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- A skewer and a pin are the same line seen from the other end: two enemy pieces stand on one straight line and your bishop, rook or queen attacks from the far end. *(line 255)*
- The gain is the piece behind - it is a way of eating material: think of a barbecue skewer and take the piece behind, not the king. *(line 256)*
- With the king in front, a skewer begins with a check and the line runs through the king. *(line 257)*
- The check is the standard and the stronger form, so look for it first. *(line 258)*
- A skewer does not need a check: a bishop that attacks a queen attacks the piece behind her as well, because one line carries both. *(line 259)*
- Any line piece skewers: rooks skewer too - a rook check on an open file wins the piece behind the king, and a rook on a file wins the piece behind a queen - and a bishop needs a diagonal and a rook a file or rank, while the queen skewers on every line. *(line 260)*
- The conditions are strict: both pieces on one line, the front one forced to move, and no way for him to interpose or block between them. *(line 261)*
- With the king in front, the king must have no escape on the line - a flight square that still guards the piece behind kills the idea. *(line 262)*
- Your attacker must be safe: the front piece must not be able to take it. *(line 263)*
- Look for two of his pieces on one line after every capture: the pieces he has just used to defend something are exactly the ones that line up. *(line 264)*
- Force the alignment: the usual delivery is a lure - a check, a capture or a sacrifice that had to be taken puts the defender on the line. *(line 265)*
- The weakness of his last move is the tool: the square he left behind is the square you use, so look at it. *(line 266)*
- Find the defence and the square that stops it: look for the defence move that would guard the piece behind (such as Rf4) and for the square you control that stops it - in course 12's third board the rook would defend the bishop from f4, and the pawn on g3 g… *(line 267)*
- Take the bigger prize on the same line: when one board offers a bishop and a queen, compare the prizes first - in the last board two moves win a bishop, and the check on f7 wins the queen behind the king instead. *(line 268)*
- A skewer often needs a pin to work. Your attacker must stand on a square the enemy cannot use, and a pinned guard cannot use it: a pinned piece still looks like a guard (the knight on e7 covers d5 on the board, but it may not move, so d5 is free for the bis… *(line 269)*
- Name the square, then the guards: find the square your attacker needs, list every enemy piece that guards it, and ask which is pinned. *(line 270)*
- Sometimes the skewer line is not ready: the square your bishop needs is covered, so open the line first. *(line 271)*
- The defender of the piece behind must go: the rook on d2 guards the queen on d7, so the check from h7 wins nothing until that guard is gone, and a check that lets the king defend the queen is a check you should not give. *(line 272)*
- Two moves can take the same pawn and only one is safe: the one that steps onto a line with your own bishop behind it is the blunder. *(line 274)*
- Promote with a check: a pawn that promotes with tempo takes the move the enemy needs for his own pawn, so before you promote ask whether it gives check and look down the file behind your own pawn. *(line 275)*
- The defender's answers: block the line, move the front piece with a threat (do not defend the back piece - move the front piece so that it attacks something and make him answer you), counter-check, or give the back piece away for something better. *(line 276)*
- Bxg5 fxg5 Qe5 Rg8 Re1 Kf7 Qxe6+ Qxe6 Rxe6 Kxe6 Bc4+ Kf6 Bxg8 wins material, and the opponent resigned. *(line 277)*

### U035 · The X-ray (Every move, 5 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- An x-ray is an attack, or a defence, through a piece: your line piece works on the square behind another piece, its own or the enemy's, so look through his pieces, not at them, and ask on every file and diagonal what stands in front of your piece and what i… *(line 281)*
- The commonest use is the back rank: a rook defends or attacks a first- or eighth-rank square through a piece in the way, and the defender cannot take, because the capture opens the line for the piece behind and the mate arrives. *(line 282)*
- An x-ray does not appear by itself: build the line, putting your line piece on the line where his two pieces stand (stacked on a file, or his king blocking his own piece), clear the squares between, and put your piece behind his, from where it hits the piec… *(line 283)*
- The pawn on h7 is the front piece: your bishop on the long diagonal from b1 or c4, or your queen, attacks it, and the square behind is also a target; with his king on h7 or g8 the pawn hides nothing and the king is on the line himself. *(line 284)*
- Add the obstructed check to the list (a check that a piece blocks still counts as forcing; when every check is blocked, look at the blocked one again), and count a threat of mate in one as a forcing move, since he must answer it and his replies stay few: li… *(line 285)*

### U036 · The discovered attack (Every move, 10 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- A discovered attack unblocks a piece: you move one piece out of the way and the line of the piece behind it opens onto a target. *(line 290)*
- Names: in a discovered attack the target is not the king, or the check comes from the piece that moved; when the check comes from the piece whose line was opened, it is a discovered check, which has its own lesson. *(line 291)*
- One move makes two attacks: the moving piece hits one square and the piece behind it hits another, and two threats beat one defence, because he has one move and cannot answer both. *(line 292)*
- The moving piece is free to do something else on the same move, and it must: move it to a square where it attacks something, takes something or gives check, so the enemy has no free move. *(line 293)*
- The with-check version is the strongest: if the moving piece gives check, he must answer the check, the uncovered piece takes its target for nothing, and he cannot save the rook or queen you attack. *(line 294)*
- Tempo: an absolute tempo is a check - he must answer and has no choice. *(line 295)*
- A perpetual check is a draw, not a win: count the result before you take it. *(line 296)*
- You must look for it on every move - the move that wins is often not the move you wanted to play. *(line 297)*
- The discovered attack can be set up: a check or a sacrifice (a lure) can put the enemy king or queen on the square you need, setting up the discovery without other preparation. *(line 298)*
- The defence is the same as against any line attack: block the line, move the target, or trade the back piece. *(line 299)*

### U037 · Discovered check and double check (Every move, 20 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- In a discovered check the check comes from the piece whose line has been opened: you move one piece and the piece behind it gives check (in a discovered attack the moving piece was the one that checked). *(line 303)*
- The moving piece is free: choose its square by what it wins, not by whether it attacks. *(line 304)*
- It is also a defensive move: when you are in check, a piece that steps between can open your own line at the same time - answer and counter in one move. *(line 305)*
- It needs preparation like everything else: the king must be on the line, the line must be clear behind your piece, and the moving piece must have a square that wins something; lure the king onto the line if he is not there yet. *(line 306)*
- Use it as the conversion in a winning position: check, king moves, you take the piece, check again - endgames with a king on an open file are full of these. *(line 307)*
- In a double check two of your pieces check the king at once. *(line 308)*
- He cannot defend. Blocking stops only one of the two lines (there is no square that stops both), capturing one checker still leaves the other, and taking the piece that moved changes nothing - so the only legal move is a king move. *(line 309)*
- That gives you a free hand. The moving piece's safety does not matter: it often stands next to the enemy king and cannot be taken, you may give the checking piece away freely, your queen can stand in front, attacked and still safe, and your other pieces may… *(line 310)*
- A double check can save a lost position: if your pieces hang, look at it before you give up, and the position is not lost while the checks last - keep calculating instead of resigning. *(line 311)*
- Count the king's squares, not his blocks, before you play the double check - list them one by one, including captures of your pieces; if there are none, it is mate. *(line 312)*
- The moving piece often takes the escape square itself: a knight that checks and covers the flight square at once is the commonest mate in this module. *(line 313)*
- The preparation is a lure or a sacrifice: sacrifice or check to drag the king onto the square where the double check mates (Qd8+ Rxd8, then the discovered double check arrives), or give material to open the line or put the second piece on it. *(line 314)*
- The rooks work as a pair: one drives and the other mates. When the king is on h8, the h-file and the seventh rank are the tools: bring the second piece to the file or rank the king left and mate on the square the king cannot cover. *(line 315)*
- The pattern repeats: the same net appears in many games under different names, so look for the double check first in every position, but calculate it to the end, because a double check that fails leaves you a piece down, and a combination that needs three c… *(line 316)*
- The sequence is five moves and every one is forced: Nf7+ Kg8, Nh6+ (double check) Kh8, Qg8+ Rxg8, Nf7 mate - nothing in it is optional for either side. *(line 317)*
- The pre-conditions are exact: he has castled, the squares beside the king (g7, h7) are occupied by his own pieces, the rook can reach g8, f7 (c7) is empty - no pawn, no piece - and your queen stands on the long diagonal with a clear path to g8. *(line 318)*
- Learn the five moves as one unit, so in a game you only have to notice the pre-conditions, not calculate. *(line 319)*
- Smothered mate by calculation: several checks existed and one was a double check - the cheapest line on the list, because the king must move. *(line 320)*
- Qxh7+: three queen checks existed and all were dropped - they gave the defender options or freed his rook, and a check that frees the defender is a loss. *(line 321)*
- Capture first, then the double check: the knight check on g3 had liberation spice (it set the bishop free, and the pin on g2 made h3 weak) but White had nothing after it, and the enemy could take the knight, so both knight checks looked weak. *(line 322)*

### U039 · Removing the defender (removing the guard) (Every move, 3 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- Every king has a bodyguard, one piece doing most of the defensive work: the classic is a knight on f6 (f3 for Black), guarding h7 and h5, covering g4 and blocking the h-file (L37), but the same logic covers the fianchetto bishop (L50), the rook on f8, a kni… *(line 330)*
- Deflection means giving something up so a defender must leave its square, the gift's price being the value of the square it clears. *(line 331)*
- The value of a check or capture can be the defender it removes rather than the check itself; a capture often works because it removes a guard, so look for the guard first and take the defender, not only the piece. *(line 332)*

### U040 · Deflection: force the defender off its duty (Every move, 5 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- A defender that is busy is not defending: deflection (distraction) forces a piece off the important duty it performs, then you take what it left behind (L37, L17). *(line 336)*
- A guard is also a piece with work of its own, and the two pull in opposite directions, the square it holds and the move it wants to make: before attacking a guarded square, name every square and piece the guard holds and count the moves it wants for itself. *(line 337)*
- Interference blocks the line between an enemy piece and the square it guards: the defender stays on the board but its guard is gone; it is the other side of liberation, taking away his use of a line instead of freeing your own. *(line 338)*
- First example: batteries on two lines made killer-square candidates (a battery makes a killer square ready), so the checks were listed; the knight capture on g5 opened the long diagonal and gave access to g7 and h8, liberation spice (take the piece that ope… *(line 339)*
- With a pawn on the seventh in a bishop ending, both king h7 and king f8 win; king h7 is preferred because it controls the short diagonal without a tactic, and king h8 is simpler still, the bishop being driven off from there without any trick (when winning e… *(line 340)*

### U041 · Decoy and attraction: bring him to the square you chose (Every move, 3 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- A decoy (attraction) lures an enemy piece to a square where a tactic hits it: the square is poisoned and the piece is safe until it goes there. *(line 344)*
- A decoy can remove a defender: the guard is offered something it must take, and the square it held is left empty, usually the square the mating move needs. *(line 345)*
- A check is the rope, the cheapest way to move the king, since he must answer it; the point is the new square: you want him on one exact square, and the prize is behind him, the piece he was guarding or blocking, which falls once he steps aside (look at the … *(line 346)*

### U042 · The overloaded defender (Every move, 3 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- An overloaded piece has two jobs, or too many: it defends two things, or defends one and attacks with the other, or guards two entry squares, and it can do only one, so a defender guarding two things guards neither well: attack one job and it must give up t… *(line 350)*
- A pawn can be the hero: the sacrifice aims at the queening square, not material. *(line 351)*
- At move 42 Black chose between 42...Bxe3, giving a bishop for two pawns to empty d2, and 42...Rdxg2, taking the pawn at once and keeping the bishop. *(line 352)*

### U043 · Interference: put a piece in the way (Every move, 5 lines)

**Adam checks:** L5 L6. **Not checked / why:** interference is one of the five spices of step 5

- Interference (disconnection; use the word that helps you see it) puts one of your pieces on the line between his guard and the square or piece it defends, so the guard loses contact and cannot reach it; it is the opposite of liberation. *(line 357)*
- A passed pawn can win the game and a blockading piece is the only thing stopping it, tying that piece out of the game; interference removes the blockader: find the piece blocking the pawn and the line keeping it in place, cut that line with a threat or chec… *(line 358)*
- Annihilation means destruction, the crushing of an enemy piece, and it is bigger than one thing: it removes the piece stopping mate, guarding another piece or a square, or the enemy attacker. *(line 359)*
- A discovered attack is two pieces in one move: one steps aside and the line of the other opens onto something. *(line 360)*
- A check can cut a defender off, a spice of its own: a cut-off defender loses all the squares on its line. *(line 361)*

### U045 · The intermediate move (zwischenzug) (Every move, 1 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- Before you recapture, look for one more move: the recapture is an obligation you can postpone, not a law, and an automatic recapture is often the second-best move, since it restores the count and nothing else, giving him the move and taking no square. *(line 372)*

### U048 · Trapping a piece (Every move, 2 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- A piece with no retreat square is lost without a capture: it can be mated like a king, the same skill and process as mate with another target, squares rather than pieces being the target. *(line 384)*
- A bad bishop is one with no squares, not one with pawns on its colour; it needs a future square or must be traded, so ask where yours will live in the ending, and if nowhere, change the structure. *(line 385)*

### U049 · Undermining (Every move, 2 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- Undermining takes the support away from below, so the piece on top has nothing: the same idea as removing the guard, pictured as pulling the weed out by the root. *(line 390)*
- A capture that removes a defender can make another check work, the weak square being the goal. *(line 392)*

### U051 · The back rank (Every move, 9 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- The back-rank mate: his king sits on the eighth rank (your first), the default square after castling, since most players castle short; his own pawns or pieces box it in, and a rook or queen (she mates on the rank like a rook) arrives on that rank with check… *(line 400)*
- The corridor generalises it: a corridor is a line with locked doors, the king caught on a rank, a file or a diagonal. *(line 401)*
- Back rank, f7 and the long diagonal (the diagonal of death) are defaults: downsides players accept without thinking, and many games end on them. *(line 402)*
- Usually one piece guards the entry square, so the tactic is really a removal: sacrifice, deflect or overload that guard, then the check lands [L73, L37]; the piece that guards is the target, hit it and the net opens. *(line 403)*
- The three forms. First, the standard queen sacrifice: Qd8+ Rxd8 (forced), Rxd8 mate, pulling the defender onto the square where the rook wins [L41, L38]; the queen sacrifice on the rank draws the king or guard into the open and the rook or pawn finishes. *(line 404)*
- The defence is one move, made early: luft (h3/g3) or a rook kept on the back rank [L62, R23]; so count the luft squares before the attack, not after it has started [L35], and count his blocks (if he has one, look for another way in). *(line 405)*
- Look at his last move: it often leaves the rank, opens the file or moves the piece that guarded the mate, and that move is the weakness you use. *(line 406)*
- The trap is often quiet: the first move only threatens mate and is not a check, so look for the threat before the check. *(line 407)*
- An open centre is a tactical sign: lines are open in both directions and loose pieces appear because nothing guards them. *(line 408)*

### U052 · Promotion tactics: help the pawn home (Every move, 10 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- A passed pawn on the seventh is a threat that wins material without moving: pieces must stop it, and the squares they leave are the real profit [L44, P9]; a pawn on the seventh is worth a rook, so spend a rook to help it. *(line 412)*
- The tactics are all about the last obstacle: one pawn, one piece or one square stands between you and a queen [L72]; one guard, one problem, find the piece that stops the pawn and the tactic writes itself. *(line 413)*
- Promote with check or mate whenever possible (the new queen is strongest arriving with check; after promotion look for the mate at once, the queen is new on the board), and choose the right piece: a queen that stalemates is a draw, a rook or knight that win… *(line 414)*
- Pawn race (lecture 110): both sides pushed a pawn to queen; the side that queens first wins and one tempo decides it. *(line 415)*
- Underpromotion with double check (lecture 196): White had a pawn on f7 and a check was available; the easy f8=Q worked (the king took, and the rook came to f7 for mate), but promoting to a bishop was stronger: the pawn left f7, so the rook on b7 checked the… *(line 416)*
- Removing the guard of the promotion square (lecture 255): the pawn check e7 tested first failed, the bishop took and e5 could not be used; so Qxf6 took the defender of e7, the queen for a rook; Black's one good answer was Rxf6, then e7+ came with the threat… *(line 417)*
- Sacrifice that opens the promotion (lecture 283): Qh1+ forces Kxh1, the only move, then c1=Q+ promotes with check (the pawn on c2 was one step from queening; the check made it happen), and the new queen keeps checking from c6 or h1; the killer common square… *(line 418)*
- A quiet king move (lecture 367, Black to play): after listing checks and captures (none convincing) and major threats, Kd5, a king move that avoids panic, then Ne7+ (forced) Ke4 Nxc8 f3+ Kf2 Bh4+ Kg1 f2+ Kh2 f1=Q, the final blow, wins; the opponent resigned. *(line 419)*
- Checks that create a weakness (lectures 394 and 405): Qg4+ Kh7 (forced) Qg7+ Bxg7 hxg7+ Kg6 g8=Q+ mates: Qg4+ creates a weakness of the last move (g4), a queen can create one, the king is in a cage, the checks are forced and a queen is ready for the final s… *(line 420)*
- Major threats stronger than a check (lectures 412 and 418): Rf2 (a threat, not a check, the rook creating a weakness) c2 (forced) Ba3 c1=Q Rxb2 wins, with a bishop ready for the final square; e5 (a threat, not a check, creating a weakness) Qc5 (forced) Qf6+… *(line 421)*

### U054 · The quiet move: no check, no capture, no mercy (Every move, 10 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- The quiet move is the one you skip: the eye looks for checks and captures, so the strong quiet move stays hidden. *(line 436)*
- What it does: it makes two threats, or one that cannot be met; a threat of mate is enough and forces him as much as a check (a move that threatens mate is a forcing move). *(line 437)*
- The king is often the target: the move takes a square, not a piece; a quiet queen or rook move takes squares from the king before any check. *(line 438)*
- It needs a calm position for him: no check of his own and no good move. *(line 439)*
- Lecture 169: Rf3+ was dropped at once (nothing followed); Rxg7 was kept, exposing the king and opening squares like h7 (liberation spice). *(line 440)*
- Lecture 172 (Black to play): the checks were few (the only queen check, on g2, gave nothing) and the captures too (one lost the queen, the other a lost position), so major threats (a mate threat or an attack on the queen) were the only source. *(line 441)*
- Lecture 182: the checks (Qg7+, Qxf8, Qxh7) were all dropped because the spice was not usable: Qxh7 opened the h-file but the rook was taken and Black had time to defend; White lacked the pieces. *(line 442)*
- Lecture 224: three checks (Ra7+, Ng5+, Ne5+). Ra7+ was dropped at once: too few pieces to follow up, and an attack without follow-up is not a candidate. *(line 443)*
- Lecture 242: the king was in a cage before any move, a spice already on the board. *(line 444)*
- Lecture 249: two checks, one a sacrifice with a point: Qxh2+ was kept, the king had to take, pulled to h2; Rh4+ next, the king had to go to g1. *(line 445)*

### U055 · Zugzwang (Every move, 6 lines)

**Adam checks:** E14 E7. **Not checked / why:** zugzwang: waiting moves and the opposition in pawn endings

- Zugzwang means the side to move would rather not move at all: every legal move makes his position worse, and the rules do not let him pass; the move (the turn) is the weakness, and a side that must move must give something up. *(line 449)*
- It lives in the endgame, where with few pieces one square decides, and it decides endgames: a king move that wins the race is zugzwang in practice. *(line 450)*
- In bishop versus knight it is decisive for a structural reason: the bishop loses a tempo by sliding along its diagonal while controlling almost the same squares, while the knight loses the squares it covered every time it moves [N14, B19]; so the bishop sid… *(line 451)*
- The waiting move is the tool: play a move that changes nothing for you and let the enemy move first. *(line 452)*
- Take away his waiting moves (fix his pawns, control the squares his pieces could shuffle on) and keep one pawn move of your own in reserve for the last tempo [L40, P10]; exhaust his pawn tempos first, fixing or trading harmless moves like a6 and h6 before y… *(line 453)*
- It wins material: put a piece where the only answer to your threat abandons a defence (a rook on c8, and the bishop it guarded falls, because he has no free move to keep it) [L37]. *(line 454)*

### U057 · Saving lost games: stalemate tricks and perpetual check (Every move, 6 lines)

**Adam checks:** E11 BG1 E13. **Not checked / why:** stalemate tricks and perpetual check: a draw scores 0, so a worse Adam heads for it and a better Adam avoids it

- A lost position is not a lost game: stalemate, perpetual check and the fortress are real resources, and finding one is a skill like any other [L63, L11]; a combination can save a lost game, the aim being the draw, not the win. *(line 470)*
- Endless checks are a draw: if he cannot stop them, the game is drawn whatever the material (threefold repetition ends it [L19, L56]); his extra pieces cannot block a check on the king, and some players call it unfair, but it is part of the rules and you use… *(line 471)*
- The seesaw (windmill) is the winning cousin: a run of checks coming back to the same file wins material; the discovered check is its engine (one piece moves, another checks), and the defender cannot answer two lines at once, which is why the same two moves … *(line 472)*
- Stalemate is a draw: he (or you) has no legal move and is not in check; it needs no check, and a check is not stalemate, only a check. *(line 473)*
- The same idea saves the winner from blunders: before promoting check stalemate, before taking the last piece check he still has a move [L59, L11]; if you are winning, make luft and keep one piece able to move, the two things that make these draws impossible… *(line 474)*
- Worked example (course 8, lecture 114): f6 looked winning but had to be calculated against the strongest reply, the stalemate trick: Kg8 drew, since f7+, Kf8 and the king on g7 with no legal move was stalemate. *(line 475)*

### U058 · Combinations: chains of motifs, and the sacrifice that forces (Every move, 12 lines)

**Adam checks:** X1 MOTIF L4 L6. **Not checked / why:** named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth

- A combination is a forced sequence that uses a peculiarity of the position to reach a goal: mate, a won piece or a won pawn; a small gain is enough (the micro downsides: one square, one tempo or one improved piece). *(line 479)*
- A real combination is a chain of two to four motifs, not one: the lecture takes a single queen move and finds three in it (a sacrifice, a distraction and an attraction), with the knight fork as the fourth [L79, L87, L78]. *(line 480)*
- The names are labels, not the skill: nobody needs to memorise the list, what matters is seeing the geometry and the order [L34, L43], and a good calculator finds these without knowing the terms; forcing moves hide in plain sight as plain tactics that rarely… *(line 481)*
- The peculiarity is what you name first: a relative pin, an undefended piece or a king with no square. *(line 482)*
- The removal test: ask "if this enemy piece were not there, what would work?" and find the move that removes it. *(line 483)*
- A battery is two pieces on one line, usually the queen behind a bishop or rook; the arrangement is not the point, the common square the two can use is, and the battery often needs a preparing move so the pieces can meet there. *(line 484)*
- The sacrifice is meat and potatoes: it appears in most combinations and is not a tactic of its own; you must be willing to give material for the position. *(line 485)*
- Give it a job: open a line, remove a guard, take an escape square, or buy the file, square or tempo for the rest; a sacrifice is the usual price in a chain, and one piece for one square is enough when the square gives the mate. *(line 486)*
- Calculated sacrifices are safe: if you see the line to the end the risk is very small; longer ones like the exchange sacrifice are a judgement of the position, not a calculation. *(line 487)*
- The double rook sacrifice on the king: the mate needs the pawns gone, with f7 and h7 removed the queen on g6 or h5 mates, and the sacrifices are only the road to that picture. *(line 488)*
- Not every check is cheap to calculate: in the transcript Be4+ had three replies and Qe4+ more, while Rxh6+ had one; it was clearer, opened the h-file, and the mate came on h8 in a short line. *(line 489)*
- A chain of motifs that is not forced is a plan, not a combination: he plays a quiet move and the line evaporates [L34]; one bad link spoils the rest, a single non-forcing move in the middle ends it [L38]. *(line 490)*

### U059 · Building the mating net: take the escape squares (Every move, 12 lines)

**Adam checks:** L5 L6. **Not checked / why:** the lock spice counts the king's flight squares; the net itself by calculation

- Checkmating is the art of taking squares: the job is counting squares, not attacking; the king's squares are the real target, a mate needs a contained king, and when you take his squares the mate follows without effort, the mate being the last step (the las… *(line 494)*
- The net is built first and the mate is the last move, not the first: every move takes a square, one per move, and the net closes; keep the order, squares first, the mate last. *(line 495)*
- But a check can give him a square: before you check, ask if the king gains a flight square; a square that looks strong (the common square) can give the king an escape, so compare it with the better move, and play the move that leaves no square rather than t… *(line 496)*
- His own pieces help you: they are walls, not defenders (a rook on f8 or g8, a pawn on h7 or h6 blocks his road), and the pawns around the king are part of the net. *(line 497)*
- A support mate needs two pieces on one square: one checks, the other covers the escape squares (a knight and queen work together, the knight taking the squares and the queen mating next to the king; a knight on the rim covers fewer squares, so check what ea… *(line 498)*
- One move ignites the mate: a forcing move makes the mating square possible, and the first move is often quiet (a rook lift or a pawn move is better than a check). *(line 499)*
- Start with every check: they are few, so list them all and write them down before you choose. *(line 500)*
- Read the attacking signals: a missing h-pawn, an open file, a pinned defender; judge the defence, not the attack. *(line 501)*
- Lecture 40: a long forced line is a tour, not a commitment: you can look at it and not play it. *(line 503)*
- Lecture 86: two checks looked strong and both were calculated: Qc2+ Ka1 then Nd2 mated; or Qc2+ with a reply giving a rook check on c1, and Nd2 mated again; both paths ended in the same mate on c2. *(line 504)*
- Lecture 230: many checks (Nh4+, Rc3+, several queen checks); the most lucrative had to be found. *(line 505)*
- Lecture 235: the king had no escape square, the spicy part before any calculation; three checks: Qxh7+, Nxf7+ and Nxg6+. Nxg6 was dropped: it closed the way to h7 by itself and Black had answers like h6, so nothing was clear. *(line 506)*

### U060 · Mating patterns: why named mates save time (Every move, 2 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- A pattern is a stored mate: see the shape, play the moves. A known pattern gives you the target position before you calculate anything; recognition is faster than calculation (calculation alone finds the same mate, but takes longer), which is why patterns a… *(line 510)*
- The commonest shapes: the back-rank mate (a king behind three pawns, a back-rank target, mated by a rook or queen on the last rank); the Anastasia shape (rook on h7, knight on f6, mate on g8; h7 and g8 are the squares of the commonest net); the knight mate,… *(line 511)*

### U061 · Smothered mate (Every move, 6 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- The name is the definition: his king is completely surrounded by his own pieces, which should defend him, and has no square, and your knight mates, which no blocked piece can touch [L8, L16]. *(line 515)*
- The pieces next to him must be unable to take: his rook, knight and pawns are fine; his bishop or queen only if pinned by one of your pieces. *(line 516)*
- In most positions he is almost smothered, one or two squares short, and the queen sacrifice closes the gap by putting one of his pieces on the missing square [L41, L87]: the queen is the decoy, her check dragging one piece onto the king's square; one piece … *(line 517)*
- Sometimes the first job is to remove a defender of the knight's square (a bishop on g6, a queen on b6), and the queen does that with a capture that is also a sacrifice [L73, L19]. *(line 518)*
- The battery version: bishop and queen on one line threaten mate on a square next to his king; his answer is often the wrong one, taking a piece and leaving the mate ready; a piece takes the bishop and opens the way, giving you the square you need; the queen… *(line 519)*
- Not the smothered mate, where the knight does all the work: here the bishop takes the squares and cuts the king's flight, and the knight gives the mating check. *(line 520)*

### U062 · Arabian mate (Every move, 1 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- The pattern is very old, from the Arabic manuscripts and the older Persian form of the game, and it appears in real games (the lecture shows Karpov using it), so it is not only a study. *(line 524)*

### U063 · Anastasia's mate (Every move, 2 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- The name comes from a novel, Anastasia and the game of chess (1803); young players find it too (the lecture's game is from a junior event, and White resigned because the mate was clear). *(line 528)*
- Worked example (course 8, lecture 102): two checks, Ng3+ and Qxh2+. Ng3+ was dropped: it gave the king an escape square, an anti-lock move (a lost move). *(line 529)*

### U068 · Boden's mate (Every move, 1 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- Two bishops cross: one cuts the escape squares, the other mates; the queen can do the same job, being a rook and a bishop in one. *(line 551)*

### U069 · The corner mate and the knight that mates (Every move, 2 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- The knight is the killer: the final check comes from the knight, not the heavy piece, which takes the squares (the rook or queen removes the escapes). *(line 555)*
- The king is in the corner, the first condition: the rook takes one square (guarding the file or rank beside him), a pawn takes another (even a small pawn can close an escape), and a minor piece, the knight or bishop, gives the final check. *(line 556)*

### U070 · Cozio's mate (Every move, 1 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- The queen mates alone: one queen is enough for the final check, since his pieces take the squares (the enemy pieces block their own king) and his pawns are walls (a pawn that cannot move back); use his pieces as yours, what blocks him helps you, so do not c… *(line 560)*

### U071 · Damiano's mate (Every move, 2 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- The formula is three things: your queen checks on an open or semi-open file next to his king, your pawn is on the sixth rank (covering two escape squares), and the square a knight's move from the mating square is occupied by his own piece [L12, L8]; that la… *(line 564)*
- Only two pieces: the queen is the hunter and the guard, the bishop the helper on the same-colour diagonal; nothing else is required [L104, L49]. *(line 565)*

### U073 · Epaulette mate (Every move, 1 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- The rooks sit on his shoulders: his own pieces flank the king, and these epaulets are a liability, taking the squares he needs; his pieces are your walls, so count what his rooks block. *(line 575)*

### U075 · Greco's mate and the Greco pattern (Every move, 2 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- The pattern is a check next to the king: a bishop gives check on h7 and the king must take it; then the knight checks, going to g5 and forcing the king out of the corner; the queen gives the mate, on h7 or h5, the pawns holding the squares. *(line 584)*
- The bishop takes an escape: it cuts one square beside his king, and the queen takes the rest, mating on the square the bishop leaves free; two pieces are enough. *(line 585)*

### U076 · The hook mate (Every move, 2 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- The shape is a hook: the rook sits at the start of it and checks the king along the rank or file, covering three escape squares at once [L51, L13] and delivering the mate beside his king. *(line 589)*
- The method: force his king onto the square of the hook, then bring the rook to the start of the hook; the knight reaches f6/g6-style squares with tempo, often by a discovered double check [L82, L22]. *(line 590)*

### U079 · Lolli's mate (Every move, 1 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- The queen mates on g7, giving the final check beside the king, and a pawn on f6 guards her, doing the supporting work. *(line 602)*

### U082 · Morphy's mate (Every move, 3 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- The picture: his king in the corner, one square beside it occupied by his own pawn (h7 for a king on h8), a guard piece of yours on the file, and your bishop delivering the mate on the diagonal [L12, L16]. *(line 615)*
- The opera mate is different: there the rook checks and the bishop guards; the two names are often confused and the lecture tells them apart; know the difference and you see both. *(line 616)*
- The method is two moves: the guard checks on the file or the g-file, forcing the king into the corner, and the hunter takes the square on the diagonal [L41, L22]. *(line 617)*

### U083 · The Opera mate (Every move, 1 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- The rook gives the check and the bishop guards the rook's square; the bishop takes an escape, its job in this pattern. *(line 621)*

### U084 · Pillsbury's mate (Every move, 1 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- Two pieces, two jobs: the rook is the hunter and the bishop guards the two escape squares (on the h-side g7 and h8, on the queenside b7 and a8; L106 is the sibling pattern). *(line 625)*

### U087 · Swallow's tail mate (Every move, 1 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- Two diagonals form a triangle with the king between them: the king has two walls, his own pieces making one and your piece the other, and the queen mates inside, checking on the square the walls leave. *(line 637)*

### U091 · The staircase mate (Every move, 1 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- A diagonal is a staircase: the king can climb one step or go down one, and several staircases cross the board, so at every moment he is choosing which ladder to be on (L16 is the rook version on ranks). *(line 654)*

### U094 · The box mate (Every move, 1 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- The king makes the box: your king takes the squares and the rook gives the check. *(line 667)*

### U095 · The support mate and the common-square mate (Every move, 1 lines)

**Adam checks:** MATE L4 L6. **Not checked / why:** the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line

- Two pieces make the mate: one gives the check and the other guards the piece that gives it, two pieces on the same square being enough. *(line 671)*

### U132 · Choose the depth by the clock; know when to stop (Every move, 3 lines)

**Adam checks:** CLOCK LEVELS X2. **Not checked / why:** with a clock, Adam lowers its level as its time runs down (under 60, 30 and 15 seconds); without a clock its level sets the depth

- Some positions are like a penalty: you must score cleanly. Several downsides exist at once (a pin, a king away from his pieces, an open line), and there are checks and checks: only one is best, so find it; the pieces watch from afar (the lecture notes the s… *(line 1015)*
- When the mate is two moves away, play it and stop looking: a short mate is easier to check and harder to get wrong, and the shortest line also saves clock time, which is part of the game. *(line 1016)*
- Two checks exist: the first wins material and the game, and the second wins faster. *(line 1017)*

### U133 · Calculate in service of the plan; positional calculation (Every move, 2 lines)

**Adam checks:** COL. **Not checked / why:** calculation serves the plan through the room's rules choosing among safe moves

- Positional calculation means the agenda rejects moves, not the engine. *(line 1021)*
- Calculation serves the plan: its job is to keep the plan safe, not to replace it. *(line 1022)*

### U134 · Learn from the line that failed; debug the variation (Every move, 1 lines)

**Adam checks:** REVIEW. **Not checked / why:** Adam.review shows the step of the loop that failed

- A failed line is information: ask what it lacked, not only that it failed. *(line 1026)*

### U231 · The clock: practical decisions and time trouble (Every move, 5 lines)

**Adam checks:** CLOCK X2. **Not checked / why:** time controls in Play; in time trouble Adam plays the safe move, trades when ahead and does not sacrifice; the psychology of time trouble is human

- At fast time controls the clock is a resource. Play the move that needs a precise reply, not the prettiest evaluation; in rapid and blitz, pick the move that needs a precise reply, not the one with the nicest evaluation. *(line 1236)*
- Slow games allow depth: more moves, more patterns, better quality. *(line 1237)*
- When you are winning, keep it simple; when you are losing, make it complicated. *(line 1238)*
- Two checks existed, and the first one already won: the knight check on f2 left the rook pinned and the position won. *(line 1239)*
- So a winning move is not the end: a winning position is not the end of the search. *(line 1240)*

### U097 · Why principles come before memorisation, and how the rules are shortcuts (Opening, 15 lines)

**Adam checks:** O1 O3 O4. **Not checked / why:** principles first: the opening rules; the study advice is human

- A principle is a short rule that holds in many positions - in every opening - so it replaces memory of single positions; a memorised line holds only while the line occurs, and often never occurs. *(line 14)*
- The opening has three principles: king safety, control of the central squares and development of the pieces, and a move that serves none of them is a wasted move. *(line 15)*
- King safety is the aim, because checkmate ends the game; development and central control are the tools that reach it. *(line 16)*
- A good opening buys a good middlegame; a bad opening leaves a weakness you carry into the middlegame. *(line 17)*
- A principle is a guide, not a rule, and not the position: the board in front of you decides, and two positions with the same name still differ. *(line 18)*
- Castling is a means to king safety: ask what makes the king safe, not whether you have castled, and before castling from habit check the diagonals to your king first. *(line 19)*
- Predictability is a weakness: a player who always plays the same move can be prepared for and misses the moves the principle did not name. *(line 20)*
- A gambit is not needed for a strong opening: the aim is a position you can play for 40 moves without risk, so finish development without a pawn sacrifice you cannot explain, and when tempted by a gambit you do not know, play the sound line. *(line 22)*
- The fastest way to learn a principle is to watch it broken: choose games where one side breaks it and name the punishment. *(line 23)*
- A model game shows the opening, the middlegame it creates and the endgame it may reach; a memorised line shows only its own moves. *(line 24)*
- Morphy's games are the clearest place to see a principle broken and punished, because his opponents broke them often and he answered at once - for the open game, read Morphy, not a modern line. *(line 25)*
- Learn his games in the order violation, answer, mate - one game, one violation: mark the move where the loser stopped developing, find the winner's answer in the centre, count the pieces in attack and defence, replay without notes saying each reason aloud, … *(line 26)*
- One example teaches the rule; many teach the recognition. Take several examples (three to five games where the principle decides) for each principle, from different openings, pawn structures and players, or you learn one line instead of one idea - three gam… *(line 27)*
- The endgame has its own short rules. A passed pawn is a prisoner: blockade it when it is the enemy's - when it is one square from queening, put a piece on the square in front of it, not behind (a blockading piece is safe from the pawn) - and free it when it… *(line 28)*
- A pawn break opens a door: one pawn move can make a passed pawn and give your king entry squares that did not exist, so when the position is closed and equal, look for the break - but a break you cannot follow up is only a pawn move. *(line 29)*

### U110 · Gambits: pawns for development and open lines (Opening, 5 lines)

**Adam checks:** O12 L6. **Not checked / why:** gambits: Adam accepts or declines a pawn by calculation; it does not play gambits on purpose

- A gambit is time bought with material - time is the point, and the gambit is a plan, not a pawn: play it for the lines, not for the material, and count the moves you gain, not the pawn you give (in the King's Gambit, count your development and the pawns you… *(line 235)*
- A positional gambit buys a structure with material: pawns go, squares and files stay. *(line 236)*
- A move is good or bad only in its move order: judge every move by it. *(line 237)*
- The knight on d4 is bait: Black gives the e5 pawn on purpose to pull White in, and his last move - the knight leaving the pawn unguarded - is the weakness and the invitation. *(line 238)*
- It is a one-trick line: if he does not take the pawn, Black is only worse. *(line 239)*

### U114 · Light and dark squares in the opening (Opening, 1 lines)

**Adam checks:** O17 J-badbishop. **Not checked / why:** only the part named by those checks

- A bishop without a counterpart dominates its colour and is a long-term weapon, so a bishop trade can buy a colour complex: do not give up the bishop that covers your king or its weak squares (a double fianchetto with g6 leaves the dark squares weak; weak li… *(line 280)*

### U115 · Opening structures: what the pawn moves decide (Opening, 1 lines)

**Adam checks:** M20 J-pawns. **Not checked / why:** opening structures: judged by the pawn-structure terms

- The centre is four squares, d4, d5, e4 and e5: name them before you name a move, judge every opening move by what it does to them, and count the pieces pressing on d5 and e5. *(line 293)*

### U146 · Colour complexes: weak squares of one colour (Middlegame, 9 lines)

**Adam checks:** M33 O17 J-badbishop. **Not checked / why:** colour complexes: when he has lost a bishop, Adam uses that colour round his king and keeps the bishop that rules it

- A BISHOP SEES ONE COLOUR. If he has only one bishop, the other colour is open country: put your pieces on squares his bishop can never touch, and his best piece becomes a spectator (L31, B19). *(line 84)*
- THE DEFINITION IS A COUNT: three holes of the SAME COLOUR in a row make a weak colour complex; one hole is a target, three in a line is a system (L94). *(line 85)*
- WEAK SQUARES HAVE A COLOUR: if his light squares are weak, your light bishop matters. *(line 86)*
- A SQUARE IS WEAK WHEN NO PAWN OF ITS OWN COLOUR CAN EVER DEFEND IT, so weakness is decided by the pawns and not by the pieces. *(line 87)*
- A PAWN SACRIFICED FOR A COLOUR MEANS GIVING A PAWN SO THAT THE SQUARES OF ONE COLOUR BELONG TO YOUR PIECES for the rest of the game. *(line 88)*
- A PUSH THAT CLOSES THE CENTRE HANDS OVER THE LIGHT SQUARES, since 12...e5 and 13...e4 leave d5 and f5 to White's pieces. *(line 89)*
- A pawn move that takes a light square weakens the dark squares beside it, so the dark squares are where you hit back (name the squares his pawn moves have weakened; when he fixes pawns on the light squares, play your queen and knight to the dark squares). *(line 90)*
- BxN IS A TRADE OF COLOURS: his bishop for your knight, and one colour becomes yours. *(line 92)*
- A COLOUR COMPLEX IS ONE COLOUR'S SET OF SQUARES; trade influence on it. *(line 93)*

### U147 · Opposite-coloured bishops: attack in the middlegame, draw in the endgame (Middlegame, 5 lines)

**Adam checks:** T2 J-drawish. **Not checked / why:** only the part named by those checks

- TWO BISHOPS ON DIFFERENT COLOURS CANNOT TOUCH EACH OTHER'S SQUARES: each only influences its own colour, so neither can attack what the other defends (B20). *(line 97)*
- An ending with opposite-coloured bishops and nothing but bishops and pawns is usually a draw, whatever the pawn count. *(line 98)*
- With opposite-coloured bishops AND any other piece on the board, the side that is attacking has a big advantage: take the initiative and attack on the colour of your own bishop. *(line 99)*
- OPPOSITE-COLOURED BISHOPS MAKE A DRAW EASIER AND NOT CERTAIN: each side has a bishop the other cannot oppose, which cuts both ways. *(line 100)*
- The bishops are on opposite colours, and the lecture says this does not save Black. *(line 101)*

### U170 · Pawn majorities and the minority attack (Middlegame, 10 lines)

**Adam checks:** M22 M31 PLAN. **Not checked / why:** breaks, the minority attack and the wing the chain points at; the base of his chain is named in the plan

- A PAWN MAJORITY is more pawns than he has on one wing - two against one, three against two. *(line 488)*
- THE MINORITY ATTACK is the mirror: when HE has the majority on a wing, YOU advance your FEWER pawns there and force trades. *(line 489)*
- Decision: in the Carlsbad, White has two main plans: the minority attack (b4-b5 to isolate c6) and the central break (e3-e4, then e4-e5, to open lines). *(line 490)*
- THE STRUCTURE. After ...exd5 White has d4 and Black has ...c6: a semi-open c-file and a c6 pawn as the target. *(line 491)*
- Decision: Black's antidote to the minority attack: trade the dark-squared bishops, play ...b5 and ...a5 (or ...a6 and ...b6) to blockade c4 before White's b4-b5, then switch to the French-defense plan (...f4, ...e5, ...Qh4) to attack the king. *(line 492)*
- THE DREADED ATTACK. White's minority attack (b4-b5) isolates c6 and damages Black's structure; White wins most of these, so Black must prevent it before it starts. *(line 493)*
- Limit (L129): the lecture says the structure can be played by both sides, and that Black can also use the minority attack in some Caro-Kann lines. *(line 495)*
- Limit (L130): the lecture says Petrosian refused to castle because of the attack, and that the position after 11...Rc8 was still playable for Black. *(line 497)*
- The opening leaves White a 2 to 1 pawn majority on the queenside. *(line 499)*
- A MAJORITY IS A COUNT YOU CAN CONVERT; 4-3 becomes a passer if pushed right. *(line 501)*

### U171 · Pawn chains: play in the direction of the chain (Middlegame, 5 lines)

**Adam checks:** M22 M31 PLAN. **Not checked / why:** breaks, the minority attack and the wing the chain points at; the base of his chain is named in the plan

- A PAWN CHAIN is pawns supporting each other diagonally - White b2-c3-d4-e5 against Black f7-e6-d5-c4. *(line 505)*
- THE BREAKTHROUGH HAPPENS BY ADVANCING THE PAWNS ON THAT SIDE WITH THE PIECES BEHIND THEM - not by throwing one piece over the wall, which lands alone and dies (L74, L22). *(line 506)*
- ATTACK THE BASE, NOT THE HEAD: the base has no pawn defending it (L32). *(line 507)*
- A CHAIN POINTS ONE WAY AND THE PIECES FOLLOW IT: the pawns on d5 and e4 point at the queenside, so the rooks and queen belong on the a and b files. *(line 508)*
- Limit: the lecture says 7...Bxc3 was fine here and the doubled pawns were not the fault. *(line 511)*

### U172 · Pawn breaks: name the break you can play (Middlegame, 8 lines)

**Adam checks:** M22 M31 PLAN. **Not checked / why:** breaks, the minority attack and the wing the chain points at; the base of his chain is named in the plan

- Decision at move 23: Black chose between 23...d4, pushing the d-pawn past the c-pawn, and 23...Ne4 or 23...Bd6, which keep both pawns on the fourth rank. *(line 516)*
- Decision: offer the bishop and keep it on h4 and g3. Every answer he has to it costs a king's pawn move, and both of the moves he needs for counterplay, ...f5 and ...h5, fix a pawn White can attack and, in the case of ...h5, hand over the h-file as well. *(line 518)*
- Decision: keep the light-squared bishop and get it to h6, then push the f-pawn again, f4 or f3, to open the g-file. *(line 519)*
- Decision: at move 24 (Spassky-Karpov) and move 16 (Kasparov-Anand) Black chose between ...g5, breaking the kingside, and ...g6 or ...h6, which keep the position closed. *(line 520)*
- The centre is a tug of war. Pieces that look at a square cannot always stop a pawn from moving there; play the break when they cannot. *(line 523)*
- The closed Ruy Lopez gives a fixed plan: cover d4, play ...Be6, then play ...d5 (13...Be6 and 14...d5 open the road from e7 to d6 for the bishop). ...d5 frees the dark-square bishop: judge the move by the bishop it opens, not by the pawn it offers. *(line 524)*
- Nbd7 keeps the game passive; the lecture says 3...g6 with a King's Indian was the better try. 7...c6 and 8...Qc7 leave Black with no active plan; the lecture wanted 9...Re8. 13...g5 weakens the kingside; the lecture calls it overambitious and says 13...c5 w… *(line 527)*
- A THORN PAWN IS h5 AGAINST h6 OR g6; it fixes the wing. THE THORN TAKES SQUARES, NOT PAWNS. h6 ATTACKS NOTHING AND STOPS EVERYTHING. *(line 529)*

### U173 · Open and closed centres (Middlegame, 17 lines)

**Adam checks:** M32 M7 O2. **Not checked / why:** the centre is classified (open, closed, semi-open, semi-closed, fluid) and steers trades and wing play

- THE PAWN STRUCTURE TELLS THE PIECES WHERE TO GO: the squares, the open files and the long diagonals all come from your own pawn moves, so your pieces are only ever as good as the structure you gave them (L32, L26). *(line 533)*
- WITH AN OPEN CENTRE (no central pawns) YOU ATTACK AND CONTROL THE CENTRE: rooks on the open files, bishops on the long diagonals, and no pawns to shelter either king (L21, L24). *(line 534)*
- WITH A CLOSED CENTRE THE GAME MOVES TO THE WINGS. Play where your pawn chain points, and break with a pawn move when your pieces are ready (L98, L72). *(line 535)*
- IN A CLOSED POSITION THE KNIGHTS GAIN and the bishops lose: the knight jumps the wall, the bishop stares at it (L94, L52). *(line 536)*
- Planning pays in a static position, where the pawn structure is fixed and there is time for the plan; a fixed pawn structure means predictable play, and predictable play means the plan can be made in advance. *(line 537)*
- Tactics can serve the plan: a sacrifice that opens a diagonal or frees a square is part of the strategy, not a departure from it. *(line 538)*
- A SQUARE IS STRONG WHEN NO PAWN OF HIS CAN EVER ATTACK IT, and e5 is strong here because White's pawns are fixed on d3, e4 and the f pawn is gone after the exchange on f4. *(line 539)*
- THE PRICE IS PAID IN PAWNS AND BISHOPS: taking on f4 and then trading the dark square bishops is the cost of the structure that leaves e5 empty. *(line 540)*
- THE KNIGHT ARRIVES LAST, after three quiet moves by the other knight and only once the square cannot be defended by a pawn: move the knight there only when a piece cannot chase it and a pawn cannot reach it. *(line 541)*
- THE SECOND FRONT IS OPENED WHILE THE KNIGHT SITS THERE, and b5 with bxc4 gives Black the b and c files without moving the e5 knight; open it on the side his king is not on, and leave the strong square alone once the knight is on it. *(line 542)*
- A SYMMETRICAL PAWN STRUCTURE IS A DRAW UNLESS ONE SIDE OWNS SOMETHING ELSE, so the extra thing has to be built before the pawns are fixed: look first for the piece you can keep that he cannot match, and trade everything else. *(line 543)*
- THE ROOKS COME OFF FIRST, because the side with the better minor piece wants the board emptied down to the pieces that decide it: trade rooks when your minor piece is better, and keep them when your pawn structure is better. *(line 544)*
- THE QUEENSIDE TRADE GIVES THE PAWNS THEIR SHAPE, and after b4 and bxc3 the black c pawn is passed while the white c pawn is doubled and weak; trade the queenside pawns so that his pawn becomes doubled and yours becomes passed. *(line 545)*
- THE FINAL PHASE IS A QUEEN ENDING WON BY CHECKS, since the queen that gives the checks collects the pawns while the other king walks; in a queen ending with pawns on both wings, check first and take pawns second, because the checks are what keep his king fr… *(line 546)*
- When the centre is closed, a wing attack is free: no counterattack can come through the middle. *(line 552)*
- A knight that goes to g5 to open the f file is a positional move, not a sacrifice; the rook on f1 gets the file. *(line 553)*
- Do not stop at the first win: the hunt goes on while his king has no escape square. *(line 554)*

### U174 · The Maroczy bind and other binds (Middlegame, 13 lines)

**Adam checks:** S1 S2 S3 S4 S5 S6 S7. **Not checked / why:** the structure is recognised from the pawns (either colour) and its main breaks and piece squares get a bonus; the game-specific lessons stay examples

- Decision: play c4 after ...cxd4 Nxd4 to create the bind, then keep the pieces on and squeeze: restrict Black's ...b5 and ...f5, shut in the light-squared bishop, and push f4 or c5 to make the pressure concrete. *(line 559)*
- BLACK'S LIGHT-SQUARED BISHOP IS OFTEN BAD. With pawns on d6 and e6 or e7, the bishop on g7 or b7 has no diagonal unless Black plays ...e5 or ...d5 first; in both games it stayed shut in. *(line 561)*
- WHITE'S BREAKS ARE f4 AND c5: f4 gains space on the kingside and c5 opens the c-file or creates a passed pawn; e5 is the other break when Black plays ...d5. *(line 562)*
- KEEP THE PIECES ON. The bind needs pieces to maintain pressure; exchanging queens or rooks usually helps Black, unless the exchange leads to an outside passed pawn, as in the second game: trade only when the trade creates an outside passed pawn or removes B… *(line 563)*
- A BIND FIXES THE STRUCTURE, and fixed structures make plans: fix the pawns first, then improve pieces; a bind that still lets him change the structure is not a bind. *(line 564)*
- Against the bind the lecture says simplification is best: 10...Nxd4 and ...Bc6 free the game. *(line 565)*
- Decision: Black's plan against the Maroczy Bind is either to simplify and remove White's space advantage, or to break the bind with a liberating ...d5 or a dark-square ...f5 counterattack when White overextends. *(line 570)*
- SIMPLIFY WHEN WHITE'S SPACE IS THE MAIN THREAT. Trade pieces to reduce White's advantage; with fewer pieces the space advantage becomes a responsibility, not a weapon. *(line 571)*
- BLOCKADE WITH ...a5 AND ...Qb6. Put pawns and pieces on a5, b6 and c6 to stop c5, and keep the rooks on the c-file and b-file; White's space then has no entry. *(line 572)*
- BREAK WITH ...d5 WHEN WHITE OVEREXTENDS. Sacrifice a pawn (...d5 cxd5 exd5) to free the dark-squared bishop and the c8 rook; the freed pieces then attack the center and the king. *(line 573)*
- COUNTERATTACK ON THE DARK SQUARES WITH ...f5. Play ...Qa5 and ...Qe5 to hit e4 and c4, then ...f5 and ...Nxe4 to open the position; the dark squares around White's king become the target. *(line 574)*
- USE THE HEDGEHOG AND EXCHANGE SACRIFICE. Keep pawns on a6, b6, d6 and e6, wait, and when White overextends, sacrifice the exchange on f5 or d5 to destroy the bind and activate the pieces. *(line 575)*
- KEEP TACTICAL READINESS. The bind can look impregnable, but one inaccurate move by White (f4, h3, a misplaced queen) lets Black exploit the dark squares or the king; always calculate the ...f5, ...b5 and ...d5 breaks. *(line 576)*

### U175 · The Stonewall (Middlegame, 13 lines)

**Adam checks:** S1 S2 S3 S4 S5 S6 S7. **Not checked / why:** the structure is recognised from the pawns (either colour) and its main breaks and piece squares get a bonus; the game-specific lessons stay examples

- A simple setup can be strong without theory (C10.L131); a solid setup with an extra tempo can be strong (C10.L132). *(line 580)*
- Limit: the lecture says 8...Nfd7 was an inaccuracy and that Nb8-d7 kept the game equal. *(line 588)*
- THE KING WAITS SIX MOVES: White castles only on move 11; until then the pawns d4, e3 and f4 cover the centre and e1 is not exposed. *(line 590)*
- e4 IS SUPPORTED BY f3: the f3 pawn covers e4, so ...fxe4 can be met by fxe4 and the centre stays closed (check that ...fxe4 can be met by fxe4 or Bxe4; if ...fxe4 opens the f-file for a Black rook, keep the pawn at home). e4 ATTACKS f5: the pawn on e4 attac… *(line 593)*
- Decision (C4.L59): at move 5 (Caruana-Carlsen and Anand-Carlsen) Black chose between ...d5, committing to the Stonewall with the bishop on c8 and an e5 hole, and ...Bd6 or ...Be7, developing the bishop outside the pawn chain. *(line 595)*
- THE BISHOP STAYS HOME: ...d5 keeps the c8 bishop behind its own pawns, so Black trades a developed bishop for a solid pawn chain. *(line 596)*
- COUNT THE ATTACKERS ON e5: play ...d5 only when White has no piece that can reach e5 in one move; otherwise the hole is exploited. *(line 597)*
- THE ATTACK COMES LATER: the Stonewall gives Black a solid base for a kingside attack with ...g5 and ...h5 once the centre is closed; after ...d5, aim for ...g5 and ...h5 to attack the king. *(line 598)*
- Fighting the Stonewall (C6.L50): White builds a Stonewall with pawns on d4 and f4, and the light squares round them are weak. *(line 599)*
- Qc8 and 10...Qb7 put the queen on the light squares: the bishop is gone, so the queen takes its job (10...Qb7 takes the bishop's job on the light squares; put the queen on the squares the bishop left). 11...cxd4 opens the c file (open a file with a pawn bre… *(line 600)*
- Qg5 22...Bxg3 23...h5 and 24...Qg4 break through on the h-file (open the h-file with a pawn break); take on g3 when his king has no defender left. 26...hxg3 27...gxf2+ 28...Nxg4 and 30...Ne4+ win, and White resigned (26...hxg3 wins a piece because the bisho… *(line 607)*
- "PLAY SOLIDLY" IS AN EMPTY PHRASE; the picture is a stonewall with no cracks: name the crack before the game, and spend a move covering it. *(line 608)*
- THE BISHOP TRADE WINS THE LIGHT SQUARES AND THE h-FILE. Keep the dark squares covered by a knight when the dark bishop goes. *(line 609)*

### U176 · The Benoni structures (Middlegame, 16 lines)

**Adam checks:** S1 S2 S3 S4 S5 S6 S7. **Not checked / why:** the structure is recognised from the pawns (either colour) and its main breaks and piece squares get a bonus; the game-specific lessons stay examples

- Decisions. L51: at move 19 (Penrose-Tal) and move 19 (Korchnoi-Tal) White chose between e5, breaking the centre, and f4 or Nf3, which keep the tension. *(line 617)*
- L53: at move 19 (Kasparov-Nunn) and move 19 (Petrosian-Rashkovsky) White chose between Nf5, sacrificing a piece, and Nd2 or Bg5, which keep the material. *(line 618)*
- L54: at move 10 (Petrosian-Nunn) and move 7 (Polgar-Hardicsay) White chose between Bf4, hitting the centre, and Bg5 or Nf3, which keep the tension. *(line 619)*
- L58: at move 14 (McGregor-Nunn) and move 13 (Larsen-Ljubojevic) White chose between f4, breaking the centre, and e5 or Bg5, which keep the tension. *(line 620)*
- THE BREAK OPENS THE CENTRE: e5 removes the e-pawn and opens the e-file for a rook or queen (L51); the Nf5 sacrifice removes the knight and opens the f-file for a rook or queen (L53); f4 removes the f-pawn and opens the f-file for a rook or queen (L58); the … *(line 621)*
- COUNT THE ATTACKERS: play e5 only when White has two pieces that can reach e5 or d6 in one move (L51); play Nf5 only when White has two pieces that can reach f5 or e6 in one move (L53); play Bf4 only when White has two pieces that can reach d6 or f4 in one … *(line 622)*
- THE LONE CENTRAL PAWN IS THE TARGET: if Black's d6 pawn is the only central pawn, e5 removes it and leaves Black with no centre (L51); if Black's e6 pawn is the only central pawn, Nf5 removes it (L53); if Black's d6 pawn is the only central pawn, Bf4 remove… *(line 623)*
- THE BISHOP GETS OUT: after e5 (L51), after Nf5 (L53), after Bf4 (L54) and after f4 (L58) the c1 bishop can reach b2 or a3 without being blocked by its own pawns. *(line 624)*
- BLACK'S COUNTER: ...e6 stops the e5 break and keeps the centre closed; if ...e6 is possible, the break fails (L51; do not break on e5). ...f6 stops the Nf5 sacrifice and keeps the centre closed; if ...f6 is possible, the sacrifice fails (L53; do not sacrifi… *(line 625)*
- After the break, aim for e6 or d6 to keep the centre open (L51); after Nf5, aim for f6 or e6 (L53); after Bf4, aim for e5 or d6 (L54); after f4, aim for f5 or e5 (L58). *(line 626)*
- Decisions. L55: at move 20 (Birbrager-Tal) and move 19 (Gurgenidze-Tal) Black chose between ...f5, striking at the centre, and ...e6 or ...Nd7, which keep the pawn chain; the criterion is a count of pieces that can use the f5 square and the e4 pawn: play ..… *(line 627)*
- THE BREAK LIBERATES: ...f5 attacks e4 and opens the f-file for the queen and rook (L55); ...b5 attacks c4 and opens the b-file for the queen and rook (L56); if Black's pieces are cramped, the break is worth a pawn. *(line 628)*
- COUNT THE ATTACKERS: play ...f5 only when Black has at least two pieces that can reach e4 or f5 (L55); play ...b5 only when Black has at least two pieces that can reach c4 or b5 (L56); otherwise White simply takes and keeps the centre. *(line 629)*
- THE ANCHOR: if White's e-pawn is the only pawn in the centre, ...f5 removes it and leaves White with no central pawn (L55); if White's c-pawn is the only pawn in the centre, ...b5 removes it (L56). *(line 630)*
- AVOID SYMMETRY: ...f5 (L55) and ...b5 (L56) prevent the symmetrical structure that favours the side with the simpler position; the break creates asymmetry. *(line 631)*
- WHITE'S COUNTER: if White plays e5 (L55) Black recaptures with a piece and gains the e4 square; if White takes on b5 (L56) Black recaptures with a piece and gains the c4 square; count the resulting pawn structure. *(line 632)*

### U177 · Caro-Kann and Slav structures (Middlegame, 16 lines)

**Adam checks:** S1 S2 S3 S4 S5 S6 S7. **Not checked / why:** the structure is recognised from the pawns (either colour) and its main breaks and piece squares get a bonus; the game-specific lessons stay examples

- Decisions. L41: at move 10 Black (Tal-Petrosian) and move 22 Black (Akopian-Bareev) chose between ...c5, striking at the centre, and ...e6 or ...Nd7, which keep the pawn chain and leave White's centre intact. *(line 636)*
- THE BREAK LIBERATES: ...c5 attacks d4 and opens the c-file for the queen and rook; if Black's pieces are cramped, the break is worth a pawn. *(line 637)*
- THE d-Pawn IS THE ANCHOR: if White's d-pawn is the only pawn in the centre, ...c5 removes it and leaves White with no central pawn (play ...c5 when White's d-pawn is the only central pawn). *(line 638)*
- WHITE'S COUNTER IS dxc5: if White takes on c5, Black recaptures with a piece (not a pawn) and gains the d4 square; count the resulting pawn structure. *(line 639)*
- Decision: at move 7 Black (game 1) and move 31 White (game 6) chose between sacrificing on f5 and keeping the piece. *(line 640)*
- THE SACRIFICE OPENS A FILE: Nxf5 or ...f5 removes the f-pawn and opens the f-file for a rook or queen. *(line 641)*
- THE KNIGHT BUYS TWO PAWNS: a knight on f5 often wins the g6 and h6 pawns in return; count the pawns you get before you play it (count the pawns you win on g6 and h6 before sacrificing). *(line 642)*
- BLACK'S COUNTER IS ...g6: ...g6 stops the knight on f5 and keeps the king safe; if ...g6 is possible, the sacrifice fails (play ...g6 if you are the defender and the knight lands on f5). *(line 643)*
- Decision: at move 46 (Ljubojevic-Karpov) and move 36 (Dueckstein-Petrosian) Black chose between ...f4, breaking the kingside, and ...g6 or ...Nd7, which keep the position closed. *(line 644)*
- THE BREAK OPENS THE f-FILE: ...f4 removes the f-pawn and opens the f-file for a rook or queen. *(line 645)*
- THE KING IS EXPOSED: if White's king is on g1 or h1, ...f4 is dangerous; if it is on c1 or d2, the break is safer (play ...f4 when White's king is on the queenside). *(line 646)*
- WHITE'S COUNTER IS g5: if White can play g5, ...f4 loses a pawn and opens the king (do not break on f4); count White's pawn moves. *(line 647)*
- Decisions. L47: at move 13 (Rubinstein-Schlechter) and move 14 (Kasparov-Bareev) White chose between d5, breaking the centre, and e4 or Nf3, which keep the tension; the criterion is a count of pieces that can use the d5 square and the e-file: play d5 when W… *(line 648)*
- THE BREAK OPENS THE CENTRE: d5 removes the d-pawn and opens the d-file for a rook or queen (L47); e4 removes the e-pawn and opens the e-file for a rook or queen (L48). *(line 649)*
- THE TARGET: if Black's c6 pawn is the only defender of d5, d5 removes it and leaves Black with no central pawn (L47; play d5 when c6 is the only defender of d5); if Black's d5 pawn is the only central pawn, e4 removes it and leaves Black with no centre (L48… *(line 650)*
- BLACK'S COUNTER IS ...e6 against d5 (L47) and ...e5 against e4 (L48): it stops the break and keeps the centre closed; if it is possible, the break fails (do not break on d5 if Black can play ...e6; do not break on e4 if Black can play ...e5). *(line 651)*

### U178 · The French structure: the wall and the f5 break (Middlegame, 4 lines)

**Adam checks:** S1 S2 S3 S4 S5 S6 S7. **Not checked / why:** the structure is recognised from the pawns (either colour) and its main breaks and piece squares get a bonus; the game-specific lessons stay examples

- f5 was the mistake. It used the f5 square, so the bishop could not come to a6 and trade the light bishops: f5 takes the square from your own bishop (do not take a square from your own piece). *(line 657)*
- A PAWN BREAK IS THE POINT OF THE STRUCTURE; name your two breaks early. *(line 664)*
- QUEENS OFF FIRST, BREAKS AFTERWARDS. EVERY TRADE HELPS when the break is the plan: trade the pieces that guard the square the break will use, not the ones that attack it. *(line 665)*
- THE BREAK COMES WHEN THE DEFENDER IS TIED, not when it looks good: hold the break until the defender's piece has left the x-ray; the moment 25...Bc6 was played, f5 was correct. *(line 666)*

### U179 · Sicilian structures: Sveshnikov and Dragon (Middlegame, 5 lines)

**Adam checks:** S1 S2 S3 S4 S5 S6 S7. **Not checked / why:** the structure is recognised from the pawns (either colour) and its main breaks and piece squares get a bonus; the game-specific lessons stay examples

- Limit: the lecture says Karpov needed a win in the last round and the storm was a match decision, not a positional one (match decisions change the value of a move). *(line 674)*
- THE BREAK f5 IS THE WHOLE POINT; meet it or accept the bind. *(line 676)*
- THE ROOK MUST NOT BE ALLOWED A SAFE RANK: put a rook on the third rank and slide it to the open file. *(line 677)*
- THE DRAGON TRADES THE h-FILE FOR THE LONG DIAGONAL. WHITE'S PAWN STORM IS THE PLAN; count the tempi it needs. *(line 678)*
- THE X-RAY ROOK ON c5 HITS THE QUEEN AND THE FILE: use the c-file rook before White's pawns arrive. *(line 679)*

### U180 · Provocative openings: the Alekhine Defence (Middlegame, 3 lines)

**Adam checks:** S1 S2 S3 S4 S5 S6 S7. **Not checked / why:** the structure is recognised from the pawns (either colour) and its main breaks and piece squares get a bonus; the game-specific lessons stay examples

- PLAY THE PROPHYLACTIC MOVE BEFORE THE TACTIC; ...Re8 looks passive and stops the fork. *(line 684)*
- IF HE REFUSES THE INVITATION he is passive, and the better structure is yours. *(line 685)*
- THE HAT CHANGES MID-GAME: provocation turns into defence the moment you are a pawn up. *(line 686)*

### U196 · Defending worse positions: activity, over-protection and the fortress band (Middlegame, 4 lines)

**Adam checks:** E20 E13 MODE M23. **Not checked / why:** the -1.5 to -3.0 fortress band is measured: keep it closed, keep pawns, keep pieces protected (endgame room)

- INFERIOR POSITIONS ARE SAVED ALL THE TIME. The defender's job is not to find the equalising move - it is to make the win as hard as possible (L34). *(line 884)*
- THE TOOLS ARE CONCRETE: counterplay with your own passed pawn (P9), a blockade on the right colour (L44, L58), an active rook over a passive one (L60), and keeping the rooks on when he wants them off (L28). *(line 885)*
- White has the dark-square bishop without a counterpart, a battery and pressure on g7, and the lecture says Black is under pressure. *(line 886)*
- THE AGENDA IS THE PLAN YOU CAN STILL PLAY WHEN WORSE. OVER-PROTECT THE SENSITIVE SQUARE BEFORE IT IS ATTACKED. *(line 890)*

### U198 · What a plan is: the count of what each side can exploit (Middlegame, 13 lines)

**Adam checks:** PLAN M34 MODE. **Not checked / why:** a written three-move plan every move (worst piece, pawn break, target) whose moves get a bonus

- A plan is a count: ask what each side can attack, and how many pieces each side can bring to it. *(line 900)*
- The pawn chain shows the wing: your pawns point at the side where you have more space. *(line 901)*
- Deep planning works only where the number of variables is small, so make the position stable before you make the plan (L2). *(line 902)*
- The opening decides which differences you inherit and how stable the play will be, so an opening with a fixed structure is easier to plan in. *(line 903)*
- Even in a stable position, keep the plan to two or three moves. *(line 904)*
- A plan adds one advantage to the next, so every move in it must serve the same direction. *(line 905)*
- The shorter the clock, the simpler the plan, because a plan you cannot finish in time is a loss on time. *(line 906)*
- Every plan starts with an evaluation of four items: material, piece activity, king safety and pawn structure. *(line 907)*
- Learning by theme turns scattered knowledge into one list of patterns, and a pattern is faster to recall than a rule. *(line 908)*
- Botvinnik met this position before and won with the same plan: a plan you have tested is a plan you can trust. *(line 909)*
- White's structure is wrecked on both wings: doubled c-pawns and doubled g-pawns. *(line 910)*
- After the opening tasks, play the plan. The first plan move is the move that improves the least active piece, and the others follow the same order. *(line 913)*
- In the endgame the pawn structure decides the plan. There are two plans: advance your passed pawns, or attack the opponent's weak pawns. *(line 914)*

### U200 · Accumulating small advantages: the accumulator and the grind (Middlegame, 13 lines)

**Adam checks:** M19 M23 MODE. **Not checked / why:** small edges: only through the general rules

- A SMALL EDGE IS KEPT BY NOT TRADING IT AWAY: every exchange that leaves the weakness standing makes that weakness worth more. *(line 925)*
- THE TARGETS ARE THE PAWNS ON THE LONG DIAGONALS, and the bishop that looks along them is worth more than the knight that does not: when your opponent's pawns stand on the colour of your bishop, keep that bishop and keep the diagonal open. *(line 926)*
- A KNIGHT ON THE FIFTH RANK ATTACKS TWO SQUARES AT ONCE, and the opponent must spend a piece to watch both of them: when you have a knight on the fifth, count the squares it attacks and the pieces needed to watch them. *(line 927)*
- A ROOK IN FRONT OF ITS OWN PAWNS IS THE WEAKEST PIECE ON THE BOARD: it has no squares and it becomes a target itself. *(line 928)*
- MANY IMPROVING MOVES IN A ROW; none is a threat, all are gains. *(line 929)*
- TRADE THE BISHOP THAT HAS NO FUTURE. *(line 930)*
- FIX THE PAWN, THEN PROVOKE THE WEAKENING PUSH. Fix the target before attacking it; a pawn that cannot move is worth more than one you can win. *(line 931)*
- CHANGE THE BLOCKADER when the first one is needed elsewhere: change the blockader when a better one arrives, and let the old one go to the attack. *(line 932)*
- OPEN THE FILE WITH A PAWN SACRIFICE when the pieces are ready. *(line 933)*
- REFUSE THE UNCLEAR LINE; take the small edge. When two moves are equal, take the one that simplifies, then win the simpler game. *(line 934)*
- QUEENS OFF WITH THE BETTER KING is a grind, not a draw. In a wrong-coloured bishop ending, walk the king to f5 before pushing the pawn. *(line 935)*
- THE BISHOP PAIR GRINDS ONE PAWN AT A TIME. TARGET THE PAWN THE BISHOP CANNOT DEFEND: count the pawns he can attack and the pawns you can attack; the hat wins on the second number. *(line 936)*
- ONE BISHOP MOVE STOPS THE PASSED PAWN. Keep a bishop move that does two jobs; the a5 bishop stopped the b-pawn and covered f1. *(line 937)*

### U201 · Translating one advantage into another (Middlegame, 4 lines)

**Adam checks:** M19 M23 MODE. **Not checked / why:** small edges: only through the general rules

- Ng6 does not answer the queenside. The lecture says ...b6 was the move (11...b6 was better than 11...Ng6). 13...f5 weakens e5 (it leaves e5 weak), and the bishop on e8 stays locked behind its own pawns; note the squares his pawn moves weaken. *(line 942)*
- AN ADVANTAGE IS WORTH ONLY THE FORM IT TAKES: ask what your advantage is actually worth in the position in front of you, not what it is called. *(line 948)*
- GIVE A PAWN TO KEEP THE INITIATIVE when the structure favours you. *(line 949)*
- A PASSED PAWN THAT DRAWS A ROOK is worth more than a pawn: treat a passed pawn as a tempo weapon, since it forces a defender to stand still while you improve everything else. *(line 950)*

### U202 · Fix, restrain, remove the protectors, collect (Middlegame, 7 lines)

**Adam checks:** M19 M23 MODE. **Not checked / why:** small edges: only through the general rules

- White plays the French advance and overprotects e5. The lecture compares it to Nimzowitsch: the pawn is weak, but the square is strong. *(line 954)*
- Black's answer is ...Bc5, which hits the a3 pawn and the d4 pawn at once (5...cxd4 and 6...Bc5 put the bishop on the a7-g1 diagonal). *(line 955)*
- f6 is the plan. It attacks the head of the chain, and the lecture says castling was possible but ...f6 is more testing; ...f6 attacks e5, and ...fxe5 gives Black the h file. *(line 956)*
- e5 is the move that wins the battle. It takes the square the whole game was about (the lecture calls it the crushing move): take the square with a pawn when the guards are gone. *(line 957)*
- d3 opens the dark bishop (open your bad bishop's diagonal with a pawn) and doubles White's pawns; the bishop then takes d2. *(line 958)*
- The dark bishops are traded early, and Black's pawns stand on light squares. *(line 959)*
- Qb6 was the big mistake; the lecture says 12...Be7 would have held (12...Be7 held; 12...Qb6 lost). *(line 967)*

### U203 · Model plans: the Botvinnik system (Middlegame, 17 lines)

**Adam checks:** M35 M33 E21 E4. **Not checked / why:** the Botvinnik setup (knight to d5, f4), the wing majority that makes a passer and the bishop without a counterpart; the rest are model games

- Nf5 puts the knight on the square the lecture calls good for Black. 15...Bc6 holds d5 and hits d6. 17...cxd4 was an inaccuracy; the lecture says keeping the tension with 17...O-O was better (keep the tension longer than he does). *(line 979)*
- d5 3...Nxd5 and 4...Nc7 give Black a Maroczy bind from the symmetrical English; 4...Nc7 looks odd but keeps the bind, says the lecture. *(line 982)*
- Bb4 26...Bc3 win the exchange back, and 33...Bxb3 ends the game (it wins a pawn and the game). *(line 987)*
- e5 7...Be7 8...O-O 9...f6 and 10...Be6 bind d4 and keep the bishop active: bind the pawn before you attack the king. *(line 988)*
- Re8 25...Bh3 and 26...Bf3 aim the bishop at the king (25...Bh3 aims at e2 and g2): move the bishop to the long diagonal near his king. *(line 991)*
- Nb4 30...Bd5 and 32...Bd6 bring the bishop to d6 and the knight to b4 (32...Bd6 points at h2). *(line 992)*
- Qxf4 43...Nxf2+ 44...Nxd3 win, and 45...Rxe1 ends the game (43...Nxf2+ 44...Nxd3 win two pawns): finish with the knight on the second rank. *(line 993)*
- b6 4...Bb7 and 5...Be7 fix White's e-pawn and keep the structure stable (fix his e-pawn before it can move). *(line 994)*
- f5 14...g6 15...Nf7 and 16...g5 attack the kingside while e4 stays fixed (open the kingside with the pawns that cover e4; 16...g5 and 17...Nd6 are the attack). *(line 996)*
- Bf6 20...Ne4 21...Rac8 and 22...Rfe8 hit d4 and the e-file (put the rooks on the e-file). *(line 997)*
- Re6 36...Be2 37...Rce8 and 39...Bxd1 win material, and White resigned (36...Be2 and 37...Rce8 win the bishop on d1). *(line 1000)*
- Qa5 was the mistake; the lecture says 6...h6 and a queen trade were fine for Black (6...h6 held; 6...Qa5 lost the bind). *(line 1002)*
- b6 and 5...Bb7 aim for the double fianchetto, and the lecture says the trade on g2 frees the bind of a bad bishop: let him fianchetto, then trade the bishop that could be bad. *(line 1014)*
- Bc5+ 21...Qd6 22...Rxh2+ 23...Rh8+ 24...Rxh4+ and 26...Qxc4 win, and White resigned. 22...Rxh2+ works only because the white king has no escape square. *(line 1026)*
- Qb5 9...Bd7 hits the queen (answer Qb3 with Qb5 and Bd7), and 8...Nxd5 9...Nb4 wins the rook on a1, says the lecture. *(line 1036)*
- c4 10...Qa4+ 11...Bd7 takes the a4-e8 diagonal and the dark squares (take on the queen side with c4 and Qa4+); 9...c4 is stronger than 9...Nb4, which the lecture calls inaccurate. *(line 1037)*
- Be7 or 11...Bc5 keeps f2 under fire while the king castles short. 12...Qb6 threatens Qf2 mate, and the lecture says White resigned here (finish with Qb6 and the mate on f2); the queen on b6 works only while f2 has one guard. *(line 1038)*

### U204 · Model plans from Rubinstein and Kramnik: count, don't feel (Middlegame, 22 lines)

**Adam checks:** M35 M33 E21 E4. **Not checked / why:** the Botvinnik setup (knight to d5, f4), the wing majority that makes a passer and the bishop without a counterpart; the rest are model games

- TWO PAWNS AGAINST ONE ON A WING PRODUCE A PASSED PAWN when the opponent has no pawn on the file the second pawn uses, as b4 against a6 does. *(line 1042)*
- THE PAWN THAT QUEENS IS THE ONE FURTHEST FROM HIS KING, so the pawn on b4 runs while the black king sits on f8 and cannot cross in time. *(line 1043)*
- THE ROOK STANDS BEHIND THE PASSED PAWN AND NOT IN FRONT, since every push then gains a tempo against whatever blocks the file: put the rook on the file of the passed pawn, behind it, before pushing. *(line 1044)*
- THE PAWN ON THE OTHER FILE IS SPENT, and it buys the move that puts the rook on the seventh rank: a4 and Ra7 are the price of the b pawn. *(line 1045)*
- THE PROMOTION IS COVERED BY THE ROOK ON THE EIGHTH, and the check on a8 is what makes the pawn cost a rook rather than win one. *(line 1046)*
- A KING ON G8 WITH NO PAWN ON F7 HAS ONE FEWER DEFENDER, so every piece that reaches the seventh rank is a threat and not just a nuisance. *(line 1047)*
- THE PAWN THAT COVERS F7 IS THE FIRST TARGET, and taking it with a bishop for two pawns is sound when the queen check follows at once: give a bishop for two pawns only when the next move is a check with the queen and the third move takes something. *(line 1048)*
- THE BISHOP ON B7 IS A CARGO PIECE once the queen reaches b3, since it has only one defender and cannot move to a better diagonal. *(line 1049)*
- COUNT THE DEFENDERS OF THE SEVENTH RANK before the queen goes there: one rook and one knight, and the knight is the one that has to move. *(line 1050)*
- THE KNIGHT ON D6 IS THE WHOLE PLAN, because from d6 it attacks the rook and covers f7 in the same move. *(line 1051)*
- THE MATE COMES FROM HIS OWN PIECES, since his knight takes the queen on the eighth rank and blocks the only square his king could use. *(line 1052)*
- WHEN TWO MOVES COMPETE ON THE SAME PAWN, CHOOSE BY WHAT HE CAN OCCUPY AFTERWARDS, not by which one keeps the pawn count level. *(line 1053)*
- TEST EACH OPTION BY NAMING HIS NEXT THREE MOVES. If one of them leaves a knight on a square you cannot cover, that option has lost already. *(line 1054)*
- A PAWN THAT CAN BE BLOCKADED IS NOT A THREAT, while a square you open for his knight can never be closed again. *(line 1055)*
- THE BISHOP WITHOUT A COUNTERPART SHOULD BE KEPT AND CENTRALISED, which is why the bishop goes to b3 and then to a4 rather than being traded: keep the bishop that has no opposite number and walk it towards the long diagonal instead of trading it for a knight. *(line 1056)*
- THE ROOK ON THE SEVENTH IS THE PAYMENT, since it takes the piece defending the square the knight is using. *(line 1057)*
- THE MATE ARRIVES ON THE BACK RANK while his king is still walled in by his own pieces, and no move of his covers the square in time. *(line 1058)*
- A ROOK FOR A KNIGHT IS ONLY WORTH THE ATTACK IT BUYS, and here the white king on e1 gives the black queen the checks that the material cannot buy. *(line 1059)*
- THE SACRIFICE IS MADE ON A SQUARE THAT DOES NOT MATTER, since the knight on a8 is far from both kings and the rook it takes was doing nothing. *(line 1060)*
- THE CHECK COMES AT ONCE, and 19...Qa5+ is available the moment the knight lands on a8, which is exactly what an exchange should not allow. *(line 1061)*
- THE BLACK KING IS ALREADY SAFE ON f7, so the extra rook has no target and the bishops get the squares in front of the white king instead. *(line 1062)*
- THE WHITE KING HAS TO WALK, from e1 to d1 to c1, and every square on that walk is a square the queen can use. *(line 1063)*

### U017 · Bishop and knight against king: the W manoeuvre (Endgame, 1 lines)

**Adam checks:** E18 J-kbn E8. **Not checked / why:** bishop and knight: Adam drives the king toward the corner of the bishop's colour and searches every move against a bare king, but its depth is still too short to mate reliably within 50 moves

- Mate is possible only in a corner of the bishop's colour (with a dark-squared bishop, a1 or h8), so count the bishop's colour before you plan and go to the bishop's corner, not the nearest one. *(line 38)*

### U210 · Triangulation and corresponding squares (Endgame, 9 lines)

**Adam checks:** E19 E14 E7. **Not checked / why:** shouldering is named in pawn endings; triangulation is found only by calculation

- ZUGZWANG IS THE GOAL, TRIANGULATION IS THE TOOL: walk your king round a triangle of three squares to reach the same position with him to move (L56). *(line 160)*
- It is only useful when you want the opponent to move. In zugzwang positions, that one tempo is the whole game. *(line 161)*
- IT NEEDS THREE SQUARES FOR YOUR KING AND ONLY TWO FOR HIS: without that surplus the triangle closes on itself (L61). *(line 162)*
- The triangle must avoid the square the defender wants. Kasparov went to e5, not to f4, to avoid the position with Black to move. *(line 163)*
- The pawn move is the last resource, not the first. Pushing the pawn usually gives the opposition back; do not push the pawn to gain the tempo. *(line 164)*
- IT FAILS IF HE HAS A SPARE PAWN MOVE (h6, a6): fix or trade his pawns before you start counting tempos (L33). *(line 165)*
- TRIANGULATE CLOSE TO THE ENTRY SQUARES so he has nowhere else to go: a triangle played far away lets his king choose another defence (L43). *(line 166)*
- CORRESPONDING SQUARES: in a locked pawn ending every square you step on has one paired square his king must occupy; step onto a square whose pair is out of reach (L6). *(line 167)*
- THE SAME TOOLS WORK WITH A BISHOP on a diagonal or a queen in an open endgame, not only with kings (L49, L61). *(line 168)*

### U211 · Shouldering and outflanking (Endgame, 28 lines)

**Adam checks:** E19 E14 E7. **Not checked / why:** shouldering is named in pawn endings; triangulation is found only by calculation

- Shouldering means using your king to block the enemy king's road to the key squares, while your own king walks toward the pawn. *(line 172)*
- The shortest road is not always the fastest. A diagonal road that also blocks the enemy king wins where the straight road only draws; a diagonal king move can be the shortest road with a second job. *(line 173)*
- The blocking square must be one the enemy king cannot pass: beside him, or in front of his road. *(line 174)*
- The enemy king's counter-road is the real threat: count his moves to the key square, not yours (count his moves, then yours; the enemy king's road is the thing you count). *(line 175)*
- When the shoulder works, your pawn queens while his king walks the long way. *(line 176)*
- With a rook on the board, the rook checks and the king shoulders; the two jobs are separate. *(line 177)*
- A rook check can drive your king away, so the block must be a square no check can break. *(line 178)*
- A draw is a result too: shouldering can save a pawn down position by keeping the enemy king away from the pawn he needs to win. *(line 179)*
- A check first, then read his answer. His king's square decides whether you need a bridge at all. *(line 180)*
- If he comes to f6, the pawn queens at once: your pawn controls h8 and his rook has no check (if it leaves the pawn's road, queen at once; his king is on f6 or h6: queen). *(line 181)*
- If he stays on the seventh rank, you need the bridge (his king stays on the seventh: build the bridge). *(line 182)*
- Do not rush. Pushing the pawn too early lets his rook take it (do not push the pawn while his rook still attacks it). *(line 183)*
- Shouldering is a general idea, not only a king and pawn one. *(line 184)*
- The king move comes first; the pawns move second, when the squares in front of them are safe (the king leads; the pawns follow). *(line 185)*
- In the lecture the king takes f5, then f4, then f3, and the pawns follow one square behind without any risk. *(line 186)*
- Pushing the pawn at once (f5) is the losing idea: his king comes to e4 and takes both pawns (one square given to his king can cost both pawns). *(line 187)*
- Shouldering can be the only drawing move even in a simple rook ending. *(line 188)*
- King b5 is the natural move and it loses: after the check, the white king reaches a6 and a7, and the black rook is lost or mate follows. *(line 189)*
- Taking the pawn with the rook also loses, for the same reason: the white king reaches a7 and the black king is too near the edge. *(line 190)*
- The shoulder square takes the mate squares away from his king. *(line 191)*
- Check the shoulder move before you count material. Material does not win this position. *(line 192)*
- Outflanking is a military word. It means going past the enemy to attack from the side or from behind. *(line 193)*
- King f6 first, then king g5. The black king cannot shoulder the white king away from the squares it wants. *(line 194)*
- Then the rook takes the pawn from behind, and the game is over: bring the rook behind the pawn, and take the pawn when it can no longer move. *(line 195)*
- Trying to mate while the pawn runs does not work: an underpromotion to a knight draws. *(line 196)*
- Outflanking works from far away. The king can even step back first and still win (one move back is often the fastest route). *(line 197)*
- The white king goes to c6, then b5, b4 and b3, and the pawn never gets past it (take the squares beside the pawn: b5, b4, b3). *(line 198)*
- When the pawn moves, the rook takes it, with check if the king is on the same file (take it at once; take with check if you can; it saves a tempo). *(line 199)*

### U215 · The Lucena position: building the bridge (Endgame, 4 lines)

**Adam checks:** E15 E17. **Not checked / why:** Philidor's third rank, Lucena's bridge rank and the Vancura side attack on a rook pawn

- THE POSITION: your pawn on the seventh, your king on the queening square, his king cut off by at least one file, and his rook checking from the side (L60). *(line 248)*
- With the pawn on the seventh rank the king steps in front of it, and the pawn queens on the next move, but the danger is the enemy rook behind the pawn: it mates the king on the back rank and the king has no escape square. *(line 249)*
- A bridge is a tool, not a law; sometimes you do not need one at all. *(line 250)*
- In the classic position the king cannot leave the pawn and the checks never end: that is when the bridge is needed (L46). *(line 251)*

### U216 · The Philidor position: the third-rank defence (Endgame, 3 lines)

**Adam checks:** E15 E17. **Not checked / why:** Philidor's third rank, Lucena's bridge rank and the Vancura side attack on a rook pawn

- DEFENDING ROOK AND PAWN AGAINST ROOK with your king in front of the pawn: the one thing you must never allow is his king reaching the sixth rank (L63). *(line 255)*
- One pawn down, the draw comes from checks, so keep the checks available. *(line 256)*
- With the pawn on the fourth rank, the drawing method is a check from behind the pawn, on the a- or h-file. *(line 257)*

### U217 · Vancura and the short side (Endgame, 3 lines)

**Adam checks:** E15 E17. **Not checked / why:** Philidor's third rank, Lucena's bridge rank and the Vancura side attack on a rook pawn

- VANCURA: his rook pawn is on the sixth, your king is cut off on the far side, and the drawing method is to attack the pawn sideways from the sixth rank, not from behind (L63). *(line 261)*
- THE SHORT SIDE: when your king is cut off from a centre passer, put the KING on the short side and the ROOK on the long side, three or more files away (L60). *(line 262)*
- The defending king belongs on g7 or h7, where it can never be trapped and where it controls h8 (king on g7 controls h8 and the whole checking area); on g6, g7 or h7, not near the pawn (L52). *(line 263)*

### U222 · The fortress: the draw you build (Endgame, 3 lines)

**Adam checks:** E13. **Not checked / why:** known fortresses: opposite bishops, the wrong rook pawn and too little material; other fortresses are not recognised

- DOWN TWO OR THREE PAWNS IN AN ENDGAME, STOP PLAYING NORMALLY and aim for a barrier that cannot be broken open (L63, L86). *(line 298)*
- A FORTRESS IS A POSITION HE CANNOT ENTER: he has more material and still no road into your camp. *(line 299)*
- TAKE THE PIN AND SMILE: a pin on your piece can help you, because it keeps the piece on the square he needs (let your piece stay pinned if it holds the square). *(line 300)*

### U234 · Training: active, deep, one topic; analysing your games (After the game, 4 lines)

**Adam checks:** REVIEW. **Not checked / why:** Adam.review names the step of the move loop that was skipped (one conclusion); the training plan is human

- Chess training has two parts, and they are not equal: general understanding gives 80 to 90 per cent of your strength, concrete knowledge 10 to 20 per cent. *(line 10)*
- Deep analysis of one game takes days; thirty minutes on a game gives no improvement. *(line 11)*
- The last move of each game, and what it wins (read this block after your own work on the game). *(line 18)*
- Strategy: this file holds 20 complete games in P1 to P4, and the notes of the key moves of five of them; start there. *(line 26)*

## C. Rules followed only through calculation, never named (142 lines)

Adam plays these when its calculation finds them, but it has no check that recognises them by name.

| Lesson | Phase | Lines | Why |
|---|---|---|---|
| U033 Double pins, cross pins and situational pins | Every move | 8 | the motif is found when the forcing calculation wins material or mates; this one is not named |
| U038 The windmill | Every move | 1 | the motif is found when the forcing calculation wins material or mates; this one is not named |
| U044 Clearance and square vacation | Every move | 3 | the motif is found when the forcing calculation wins material or mates; this one is not named |
| U046 The desperado | Every move | 1 | the motif is found when the forcing calculation wins material or mates; this one is not named |
| U047 The counter-threat: answer with a bigger threat | Every move | 1 | the motif is found when the forcing calculation wins material or mates; this one is not named |
| U050 Annihilation and throwing a bomb | Every move | 1 | the motif is found when the forcing calculation wins material or mates; this one is not named |
| U056 Blocking and blockade as a tactic | Every move | 8 | the motif is found when the forcing calculation wins material or mates; this one is not named |
| U064 Anson's mate | Every move | 2 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U065 Bannister's mate | Every move | 1 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U066 Blackburne's mate | Every move | 2 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U067 Blind swine mate (pigs on the seventh) | Every move | 1 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U072 David and Goliath mate, and pawn mates | Every move | 3 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U074 Fool's mate and Scholar's mate | Every move | 2 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U077 Kill box mate | Every move | 1 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U078 Legal's trap and Legal's mate | Every move | 1 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U080 Max Lange's mate | Every move | 1 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U081 Mayet's mate | Every move | 2 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U085 The train (railroad) mate | Every move | 1 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U086 Reti's mate | Every move | 1 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U088 The triangle mate | Every move | 1 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U089 Vukovic's mate | Every move | 1 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U090 The fitted mate | Every move | 2 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U092 The crossbow mate | Every move | 1 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U093 The coffin mate | Every move | 2 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U096 The X-ray that becomes a mate | Every move | 1 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U120 Use patterns you already know | Every move | 2 | patterns: by calculation |
| U112 Opening traps | Opening | 3 | traps work by pins and check forks: step 7 refuses a move that walks into one within the calculation |
| U185 Attacking g7, h7, f7 and h6 | Middlegame | 32 | attacks on g7/h7, the Greek gift, the diagonal of death, the king hunt and sacrifices: found by calculation and the focal-square count |
| U186 The Greek gift | Middlegame | 2 | attacks on g7/h7, the Greek gift, the diagonal of death, the king hunt and sacrifices: found by calculation and the focal-square count |
| U188 The diagonal of death | Middlegame | 3 | attacks on g7/h7, the Greek gift, the diagonal of death, the king hunt and sacrifices: found by calculation and the focal-square count |
| U192 The king hunt, the king walk and the king as an attacker | Middlegame | 5 | attacks on g7/h7, the Greek gift, the diagonal of death, the king hunt and sacrifices: found by calculation and the focal-square count |
| U193 The queen sacrifice | Middlegame | 6 | attacks on g7/h7, the Greek gift, the diagonal of death, the king hunt and sacrifices: found by calculation and the focal-square count |
| U194 Sacrifices that remove obstacles; you do not have to accept them | Middlegame | 3 | attacks on g7/h7, the Greek gift, the diagonal of death, the king hunt and sacrifices: found by calculation and the focal-square count |
| U212 Pawn endings: breakthroughs, frozen pawns, two wings and the king race | Endgame | 25 | breakthroughs and king races: by calculation and the square rule |
| U213 Queen against pawn | Endgame | 4 | queen or knight against a pawn: by calculation |
| U214 Knight against pawn | Endgame | 2 | queen or knight against a pawn: by calculation |
| U219 The Saavedra position | Endgame | 1 | the Saavedra under-promotion is found by the stalemate check and calculation |
| U221 Rook against knight, rook against bishop | Endgame | 5 |  |
