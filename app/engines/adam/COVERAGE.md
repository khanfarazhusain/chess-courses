# Adam: rule coverage

Every rule line of [how-to-play/rules/](../../../how-to-play/rules/README.md), and what Adam does with it. Built by `tools/build_rule_map.py`, which fails if any lesson or rule line has no entry. The line-by-line map is `rule-map.json`.

**full**: Adam checks it on every move of its phase · **partial**: part of it is checked · **calc**: no named check, Adam finds it only through its calculation (tactics and mates within its depth) · **judged**: a judgement rule, weighed by a term of `adam-judgment.js` whose weight was fitted on the course examples · **human**: cannot be mechanized · **example**: a game score or drill position, not a rule.

| Phase file | full | partial | calc | judged | human | example | lines |
|---|---|---|---|---|---|---|---|
| 0-before-the-game | 0 | 18 | 0 | 0 | 2 | 0 | 20 |
| 1-every-move | 432 | 297 | 52 | 101 | 0 | 29 | 911 |
| 2-opening | 167 | 22 | 3 | 0 | 0 | 56 | 248 |
| 3-middlegame | 418 | 204 | 51 | 35 | 0 | 154 | 862 |
| 4-endgame | 138 | 51 | 37 | 52 | 0 | 5 | 283 |
| 5-after-the-game | 0 | 4 | 0 | 0 | 0 | 13 | 17 |
| **all** | **1155** | **596** | **143** | **188** | **2** | **257** | **2341** |

## By lesson

| Lesson | Phase | Rule lines | Status | Adam's checks | Note |
|---|---|---|---|---|---|
| U002 | 0-before-the-game | 2 | human | - | how the course is built: no move to make |
| U113 | 0-before-the-game | 4 | partial | O19 O3 BG1 | the opening book: the lines the course quotes (adam-book.js), played only when the calculation keeps them; what a draw is worth and surprise choices are human |
| U232 | 0-before-the-game | 10 | partial | MODE | the hat is chosen from the one-word verdict (convert, squeeze, imbalance, defend); style talk itself is not mechanized |
| U233 | 0-before-the-game | 4 | partial | BG1 | plays every game for a win (a repetition counts as a small minus when not worse); sleep, nerves and opponent study are human |
| U003 | 1-every-move | 2 | full | LEGAL | legal moves, check and mate come from chess.js |
| U004 | 1-every-move | 2 | full | LEGAL | legal moves, check and mate come from chess.js |
| U006 | 1-every-move | 2 | full | LEGAL | legal moves, check and mate come from chess.js |
| U007 | 1-every-move | 2 | full | LEGAL | legal moves, check and mate come from chess.js |
| U008 | 1-every-move | 1 | full | LEGAL | legal moves, check and mate come from chess.js |
| U009 | 1-every-move | 1 | full | LEGAL | legal moves, check and mate come from chess.js |
| U010 | 1-every-move | 1 | full | LEGAL | legal moves, check and mate come from chess.js |
| U019 | 1-every-move | 3 | full | J-material L2 |  |
| U020 | 1-every-move | 2 | full | J-mobility | a piece is worth its squares: mobility in the judgement |
| U021 | 1-every-move | 5 | partial | J-material J-passers | imbalances are counted by points and squares; special cases (two pawns on the sixth) via the passer terms |
| U022 | 1-every-move | 4 | full | SEE L2 | the exchange count: attackers, defenders, the last recapture, pinned defenders excluded |
| U023 | 1-every-move | 4 | full | L2 |  |
| U024 | 1-every-move | 5 | full | L1 L7 |  |
| U025 | 1-every-move | 5 | full | L4 |  |
| U026 | 1-every-move | 5 | full | L3 L4 L6 |  |
| U027 | 1-every-move | 22 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U028 | 1-every-move | 24 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U029 | 1-every-move | 1 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U030 | 1-every-move | 20 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U031 | 1-every-move | 40 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U032 | 1-every-move | 20 | full | SEE L2 | a pinned piece defends nothing: pinned pieces are left out of the exchange count |
| U033 | 1-every-move | 8 | calc | L4 L6 | the motif is found when the forcing calculation wins material or mates; this one is not named |
| U034 | 1-every-move | 23 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U035 | 1-every-move | 6 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U036 | 1-every-move | 10 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U037 | 1-every-move | 20 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U038 | 1-every-move | 1 | calc | L4 L6 | the motif is found when the forcing calculation wins material or mates; this one is not named |
| U039 | 1-every-move | 3 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U040 | 1-every-move | 5 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U041 | 1-every-move | 3 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U042 | 1-every-move | 4 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U043 | 1-every-move | 5 | partial | L5 L6 | interference is one of the five spices of step 5 |
| U044 | 1-every-move | 4 | calc | L4 L6 | the motif is found when the forcing calculation wins material or mates; this one is not named |
| U045 | 1-every-move | 1 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U046 | 1-every-move | 1 | calc | L4 L6 | the motif is found when the forcing calculation wins material or mates; this one is not named |
| U047 | 1-every-move | 1 | calc | L4 L6 | the motif is found when the forcing calculation wins material or mates; this one is not named |
| U048 | 1-every-move | 3 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U049 | 1-every-move | 3 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U050 | 1-every-move | 1 | calc | L4 L6 | the motif is found when the forcing calculation wins material or mates; this one is not named |
| U051 | 1-every-move | 9 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U052 | 1-every-move | 10 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U053 | 1-every-move | 8 | full | E12 LEGAL |  |
| U054 | 1-every-move | 10 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U055 | 1-every-move | 7 | partial | E14 E7 | zugzwang: waiting moves and the opposition in pawn endings |
| U056 | 1-every-move | 8 | calc | L4 L6 | the motif is found when the forcing calculation wins material or mates; this one is not named |
| U057 | 1-every-move | 6 | partial | E11 BG1 E13 | stalemate tricks and perpetual check: a draw scores 0, so a worse Adam heads for it and a better Adam avoids it |
| U058 | 1-every-move | 12 | partial | X1 MOTIF L4 L6 | named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth |
| U059 | 1-every-move | 13 | partial | L5 L6 | the lock spice counts the king's flight squares; the net itself by calculation |
| U060 | 1-every-move | 2 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U061 | 1-every-move | 6 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U062 | 1-every-move | 1 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U063 | 1-every-move | 2 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U064 | 1-every-move | 2 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U065 | 1-every-move | 1 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U066 | 1-every-move | 2 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U067 | 1-every-move | 1 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U068 | 1-every-move | 1 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U069 | 1-every-move | 2 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U070 | 1-every-move | 1 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U071 | 1-every-move | 2 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U072 | 1-every-move | 3 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U073 | 1-every-move | 1 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U074 | 1-every-move | 2 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U075 | 1-every-move | 2 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U076 | 1-every-move | 2 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U077 | 1-every-move | 1 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U078 | 1-every-move | 1 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U079 | 1-every-move | 1 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U080 | 1-every-move | 1 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U081 | 1-every-move | 2 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U082 | 1-every-move | 3 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U083 | 1-every-move | 1 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U084 | 1-every-move | 1 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U085 | 1-every-move | 1 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U086 | 1-every-move | 1 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U087 | 1-every-move | 1 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U088 | 1-every-move | 1 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U089 | 1-every-move | 1 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U090 | 1-every-move | 2 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U091 | 1-every-move | 1 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U092 | 1-every-move | 1 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U093 | 1-every-move | 2 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U094 | 1-every-move | 1 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U095 | 1-every-move | 1 | partial | MATE L4 L6 | the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line |
| U096 | 1-every-move | 1 | calc | L4 L6 | mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name |
| U116 | 1-every-move | 9 | full | L6 | calculate to a quiet position, judge in one word (winning, better, equal, worse, losing) |
| U117 | 1-every-move | 7 | full | L6 | calculate to a quiet position, judge in one word (winning, better, equal, worse, losing) |
| U118 | 1-every-move | 5 | full | KM COL | key moments get deeper calculation; irreversible trades are judged by the transition rules |
| U119 | 1-every-move | 7 | full | L6 | calculate to a quiet position, judge in one word (winning, better, equal, worse, losing) |
| U120 | 1-every-move | 3 | calc | L6 | patterns: by calculation |
| U121 | 1-every-move | 6 | full | L6 | calculate to a quiet position, judge in one word (winning, better, equal, worse, losing) |
| U122 | 1-every-move | 26 | full | L4 | checks, then captures, then threats, then safe moves; every check is tested |
| U123 | 1-every-move | 66 | full | L4 | checks, then captures, then threats, then safe moves; every check is tested |
| U124 | 1-every-move | 17 | full | L5 |  |
| U125 | 1-every-move | 18 | full | L5 |  |
| U126 | 1-every-move | 27 | full | L5 |  |
| U127 | 1-every-move | 41 | full | L5 |  |
| U128 | 1-every-move | 43 | full | L5 |  |
| U129 | 1-every-move | 10 | full | L3 |  |
| U130 | 1-every-move | 6 | full | L3 |  |
| U131 | 1-every-move | 8 | full | L6 L7 | every one of his replies is listed and the best one assumed |
| U132 | 1-every-move | 4 | partial | CLOCK LEVELS X2 | with a clock, Adam lowers its level as its time runs down (under 60, 30 and 15 seconds); without a clock its level sets the depth |
| U133 | 1-every-move | 2 | partial | COL | calculation serves the plan through the room's rules choosing among safe moves |
| U134 | 1-every-move | 3 | partial | REVIEW | Adam.review shows the step of the loop that failed |
| U135 | 1-every-move | 2 | full | L6 | every candidate is calculated, not only the first good one |
| U136 | 1-every-move | 28 | full | KM L6 | few candidates first, then the safe move: forcing moves get extra depth at key moments |
| U137 | 1-every-move | 65 | judged | J3 J4 J5 SAFE L6 | drill banks: their positions are in the training set of the judgement terms (tools/tune_judgment.js); the wall capture (J3), the check that locks or lets him regroup (J4) and the quiet threat (J5) are weighted terms; the combinations themselves are found by the calculation |
| U138 | 1-every-move | 13 | judged | J3 J4 J5 SAFE L6 | drill banks: their positions are in the training set of the judgement terms (tools/tune_judgment.js); the wall capture (J3), the check that locks or lets him regroup (J4) and the quiet threat (J5) are weighted terms; the combinations themselves are found by the calculation |
| U139 | 1-every-move | 37 | judged | J3 J4 J5 SAFE L6 | drill banks: their positions are in the training set of the judgement terms (tools/tune_judgment.js); the wall capture (J3), the check that locks or lets him regroup (J4) and the quiet threat (J5) are weighted terms; the combinations themselves are found by the calculation |
| U228 | 1-every-move | 16 | full | PHASE | three rooms: the room is found by condition every move |
| U229 | 1-every-move | 17 | full | L1 L2 L3 L4 L5 L6 L7 L8 |  |
| U230 | 1-every-move | 6 | full | COL | tactics first (a move that loses material is never kept for a rule), then king safety, initiative, endgame, static rules; the move that asks more breaks ties |
| U231 | 1-every-move | 5 | partial | CLOCK X2 | time controls in Play; in time trouble Adam plays the safe move, trades when ahead and does not sacrifice; the psychology of time trouble is human |
| U011 | 2-opening | 1 | full | O1 LEGAL |  |
| U097 | 2-opening | 16 | partial | O1 O3 O4 | principles first: the opening rules; the study advice is human |
| U098 | 2-opening | 16 | full | O1 O3 O4 PHASE |  |
| U099 | 2-opening | 21 | full | O3 O4 O5 O6 O7 O10 O11 O12 O16 |  |
| U100 | 2-opening | 15 | full | O3 |  |
| U101 | 2-opening | 15 | full | O8 O6 |  |
| U102 | 2-opening | 20 | full | O1 O15 |  |
| U103 | 2-opening | 13 | full | O5 |  |
| U104 | 2-opening | 8 | full | O6 O7 |  |
| U105 | 2-opening | 5 | full | O2 O9 |  |
| U106 | 2-opening | 9 | full | O10 PHASE |  |
| U107 | 2-opening | 26 | full | O13 M26 |  |
| U108 | 2-opening | 5 | full | O11 |  |
| U109 | 2-opening | 13 | full | O12 |  |
| U110 | 2-opening | 22 | partial | O12 L6 J2 | gambits: Adam accepts or declines a pawn by calculation; it offers a pawn only when J2 finds the development and lines the lesson asks for |
| U111 | 2-opening | 9 | judged | O1 O4 O12 J2 J14 | Morphy's model games: their positions are in the training set of the judgement terms; development, the open line and the gambit for development are the opening rules and J2/J14 |
| U112 | 2-opening | 5 | calc | L6 L7 | traps work by pins and check forks: step 7 refuses a move that walks into one within the calculation |
| U114 | 2-opening | 6 | partial | O17 J-badbishop |  |
| U115 | 2-opening | 23 | partial | M20 J-pawns | opening structures: judged by the pawn-structure terms |
| U140 | 3-middlegame | 5 | full | M10 J-mobility |  |
| U141 | 3-middlegame | 7 | full | O4 J-rim |  |
| U142 | 3-middlegame | 8 | full | M11 J-outpost |  |
| U143 | 3-middlegame | 4 | full | M12 J-pair |  |
| U144 | 3-middlegame | 10 | full | M12 J-pair |  |
| U145 | 3-middlegame | 22 | full | M13 E10 J-badbishop |  |
| U146 | 3-middlegame | 10 | partial | M33 O17 J-badbishop | colour complexes: when he has lost a bishop, Adam uses that colour round his king and keeps the bishop that rules it |
| U147 | 3-middlegame | 5 | partial | T2 J-drawish J11 |  |
| U148 | 3-middlegame | 9 | full | M14 J-rooks |  |
| U149 | 3-middlegame | 4 | full | M14 J-rooks |  |
| U150 | 3-middlegame | 5 | full | M28 M14 S2 | the rook lift to the third or fourth rank that can swing to his king |
| U151 | 3-middlegame | 10 | full | M15 |  |
| U152 | 3-middlegame | 15 | full | M16 |  |
| U153 | 3-middlegame | 9 | full | M17 |  |
| U154 | 3-middlegame | 14 | full | M18 |  |
| U155 | 3-middlegame | 34 | full | M19 |  |
| U156 | 3-middlegame | 23 | full | M19 |  |
| U157 | 3-middlegame | 39 | full | M23 E16 |  |
| U158 | 3-middlegame | 28 | judged | J1 J2 J13 J14 SAFE | positional sacrifices are weighed, not counted: J1 (the exchange) and J2 (a pawn) measure the compensation the lessons name (no file for his rooks, a post or colour complex, his broken pawns, his king, his lost squares, a passer); the safety check plays such a sacrifice only when half of that is there, and never gives a queen or a piece for compensation |
| U159 | 3-middlegame | 20 | judged | J1 J2 J13 J14 SAFE | positional sacrifices are weighed, not counted: J1 (the exchange) and J2 (a pawn) measure the compensation the lessons name (no file for his rooks, a post or colour complex, his broken pawns, his king, his lost squares, a passer); the safety check plays such a sacrifice only when half of that is there, and never gives a queen or a piece for compensation |
| U160 | 3-middlegame | 6 | full | M24 |  |
| U161 | 3-middlegame | 13 | full | M20 J-pawns |  |
| U162 | 3-middlegame | 39 | full | O7 O15 M25 |  |
| U163 | 3-middlegame | 2 | full | O14 |  |
| U164 | 3-middlegame | 1 | full | M20 J-pawns |  |
| U165 | 3-middlegame | 9 | full | M20 J-pawns |  |
| U166 | 3-middlegame | 5 | full | M20 J-pawns |  |
| U167 | 3-middlegame | 5 | full | M20 J-pawns |  |
| U168 | 3-middlegame | 26 | full | M21 E3 J-passers |  |
| U169 | 3-middlegame | 1 | full | M21 E3 J-passers |  |
| U170 | 3-middlegame | 14 | partial | M22 M31 PLAN | breaks, the minority attack and the wing the chain points at; the base of his chain is named in the plan |
| U171 | 3-middlegame | 7 | partial | M22 M31 PLAN | breaks, the minority attack and the wing the chain points at; the base of his chain is named in the plan |
| U172 | 3-middlegame | 15 | partial | M22 M31 PLAN | breaks, the minority attack and the wing the chain points at; the base of his chain is named in the plan |
| U173 | 3-middlegame | 23 | partial | M32 M7 O2 | the centre is classified (open, closed, semi-open, semi-closed, fluid) and steers trades and wing play |
| U174 | 3-middlegame | 18 | partial | S1 S2 S3 S4 S5 S6 S7 | the structure is recognised from the pawns (either colour) and its main breaks and piece squares get a bonus; the game-specific lessons stay examples |
| U175 | 3-middlegame | 30 | partial | S1 S2 S3 S4 S5 S6 S7 | the structure is recognised from the pawns (either colour) and its main breaks and piece squares get a bonus; the game-specific lessons stay examples |
| U176 | 3-middlegame | 20 | partial | S1 S2 S3 S4 S5 S6 S7 | the structure is recognised from the pawns (either colour) and its main breaks and piece squares get a bonus; the game-specific lessons stay examples |
| U177 | 3-middlegame | 16 | partial | S1 S2 S3 S4 S5 S6 S7 | the structure is recognised from the pawns (either colour) and its main breaks and piece squares get a bonus; the game-specific lessons stay examples |
| U178 | 3-middlegame | 12 | partial | S1 S2 S3 S4 S5 S6 S7 | the structure is recognised from the pawns (either colour) and its main breaks and piece squares get a bonus; the game-specific lessons stay examples |
| U179 | 3-middlegame | 10 | partial | S1 S2 S3 S4 S5 S6 S7 | the structure is recognised from the pawns (either colour) and its main breaks and piece squares get a bonus; the game-specific lessons stay examples |
| U180 | 3-middlegame | 4 | partial | S1 S2 S3 S4 S5 S6 S7 | the structure is recognised from the pawns (either colour) and its main breaks and piece squares get a bonus; the game-specific lessons stay examples |
| U181 | 3-middlegame | 16 | full | M2 |  |
| U182 | 3-middlegame | 35 | full | M2 M6 M9 |  |
| U183 | 3-middlegame | 4 | full | M4 |  |
| U184 | 3-middlegame | 3 | full | M3 |  |
| U185 | 3-middlegame | 42 | calc | M2 L6 | attacks on g7/h7, the Greek gift, the diagonal of death, the king hunt and sacrifices: found by calculation and the focal-square count |
| U186 | 3-middlegame | 2 | calc | M2 L6 | attacks on g7/h7, the Greek gift, the diagonal of death, the king hunt and sacrifices: found by calculation and the focal-square count |
| U187 | 3-middlegame | 8 | full | M30 J-king M2 | captures and levers against the pawns in front of his castled king |
| U188 | 3-middlegame | 4 | calc | M2 L6 | attacks on g7/h7, the Greek gift, the diagonal of death, the king hunt and sacrifices: found by calculation and the focal-square count |
| U189 | 3-middlegame | 2 | full | M29 M14 | batteries on files and the Alekhine gun; queen and bishop at his king |
| U190 | 3-middlegame | 11 | full | M5 M2 |  |
| U191 | 3-middlegame | 4 | full | M5 M2 |  |
| U192 | 3-middlegame | 5 | calc | M2 L6 | attacks on g7/h7, the Greek gift, the diagonal of death, the king hunt and sacrifices: found by calculation and the focal-square count |
| U193 | 3-middlegame | 6 | calc | M2 L6 | attacks on g7/h7, the Greek gift, the diagonal of death, the king hunt and sacrifices: found by calculation and the focal-square count |
| U194 | 3-middlegame | 4 | calc | M2 L6 | attacks on g7/h7, the Greek gift, the diagonal of death, the king hunt and sacrifices: found by calculation and the focal-square count |
| U195 | 3-middlegame | 3 | full | M7 |  |
| U196 | 3-middlegame | 7 | partial | E20 E13 MODE M23 | the -1.5 to -3.0 fortress band is measured: keep it closed, keep pawns, keep pieces protected (endgame room) |
| U197 | 3-middlegame | 3 | full | M8 |  |
| U198 | 3-middlegame | 15 | partial | PLAN M34 MODE | a written three-move plan every move (worst piece, pawn break, target) whose moves get a bonus |
| U199 | 3-middlegame | 4 | full | M10 M25 |  |
| U200 | 3-middlegame | 13 | partial | M19 M23 MODE | small edges: only through the general rules |
| U201 | 3-middlegame | 10 | partial | M19 M23 MODE | small edges: only through the general rules |
| U202 | 3-middlegame | 21 | partial | M19 M23 MODE | small edges: only through the general rules |
| U203 | 3-middlegame | 61 | partial | M35 M33 E21 E4 | the Botvinnik setup (knight to d5, f4), the wing majority that makes a passer and the bishop without a counterpart; the rest are model games |
| U204 | 3-middlegame | 22 | partial | M35 M33 E21 E4 | the Botvinnik setup (knight to d5, f4), the wing majority that makes a passer and the bishop without a counterpart; the rest are model games |
| U005 | 4-endgame | 1 | full | E12 LEGAL |  |
| U012 | 4-endgame | 1 | full | E11 L7 |  |
| U013 | 4-endgame | 2 | full | E8 J-matedrive |  |
| U014 | 4-endgame | 3 | full | E8 J-matedrive |  |
| U015 | 4-endgame | 2 | full | E8 J-matedrive |  |
| U016 | 4-endgame | 1 | full | E8 J-matedrive |  |
| U017 | 4-endgame | 1 | partial | E18 J-kbn E8 | bishop and knight: Adam drives the king toward the corner of the bishop's colour and searches every move against a bare king, but its depth is still too short to mate reliably within 50 moves |
| U018 | 4-endgame | 3 | full | E7 J-kpk |  |
| U205 | 4-endgame | 26 | full | PHASE J-passers |  |
| U206 | 4-endgame | 32 | full | E1 E2 J-king |  |
| U207 | 4-endgame | 20 | full | T1 T3 |  |
| U208 | 4-endgame | 12 | full | E6 J-square |  |
| U209 | 4-endgame | 7 | full | J-kpk E7 |  |
| U210 | 4-endgame | 9 | partial | E19 E14 E7 | shouldering is named in pawn endings; triangulation is found only by calculation |
| U211 | 4-endgame | 28 | partial | E19 E14 E7 | shouldering is named in pawn endings; triangulation is found only by calculation |
| U212 | 4-endgame | 30 | calc | L6 J-square | breakthroughs and king races: by calculation and the square rule |
| U213 | 4-endgame | 4 | calc | L6 | queen or knight against a pawn: by calculation |
| U214 | 4-endgame | 2 | calc | L6 | queen or knight against a pawn: by calculation |
| U215 | 4-endgame | 4 | partial | E15 E17 | Philidor's third rank, Lucena's bridge rank and the Vancura side attack on a rook pawn |
| U216 | 4-endgame | 3 | partial | E15 E17 | Philidor's third rank, Lucena's bridge rank and the Vancura side attack on a rook pawn |
| U217 | 4-endgame | 3 | partial | E15 E17 | Philidor's third rank, Lucena's bridge rank and the Vancura side attack on a rook pawn |
| U218 | 4-endgame | 5 | full | E3 E4 E5 E9 |  |
| U219 | 4-endgame | 1 | calc | E12 L6 | the Saavedra under-promotion is found by the stalemate check and calculation |
| U220 | 4-endgame | 8 | full | J-drawish |  |
| U221 | 4-endgame | 5 | calc | L6 J-material |  |
| U222 | 4-endgame | 3 | partial | E13 | known fortresses: opposite bishops, the wrong rook pawn and too little material; other fortresses are not recognised |
| U223 | 4-endgame | 15 | full | T3 |  |
| U224 | 4-endgame | 24 | judged | E1-E16 J6 J7 J8 J9 J10 J11 J12 J16 | model endings: their positions are in the training set; the judgements they teach are weighted terms: the active rook (J6), the king first (J7), trade when ahead (J8), fragment his pawns (J9), bishop or knight (J10), opposite bishops (J11), the passed pawns (J12), look at the pawn ending first (J16) |
| U225 | 4-endgame | 12 | judged | E1-E16 J6 J7 J8 J9 J10 J11 J12 J16 | model endings: their positions are in the training set; the judgements they teach are weighted terms: the active rook (J6), the king first (J7), trade when ahead (J8), fragment his pawns (J9), bishop or knight (J10), opposite bishops (J11), the passed pawns (J12), look at the pawn ending first (J16) |
| U226 | 4-endgame | 4 | judged | E1-E16 J6 J7 J8 J9 J10 J11 J12 J16 | model endings: their positions are in the training set; the judgements they teach are weighted terms: the active rook (J6), the king first (J7), trade when ahead (J8), fragment his pawns (J9), bishop or knight (J10), opposite bishops (J11), the passed pawns (J12), look at the pawn ending first (J16) |
| U227 | 4-endgame | 12 | judged | E1-E16 J6 J7 J8 J9 J10 J11 J12 J16 | model endings: their positions are in the training set; the judgements they teach are weighted terms: the active rook (J6), the king first (J7), trade when ahead (J8), fragment his pawns (J9), bishop or knight (J10), opposite bishops (J11), the passed pawns (J12), look at the pawn ending first (J16) |
| U234 | 5-after-the-game | 17 | partial | REVIEW | Adam.review names the step of the move loop that was skipped (one conclusion); the training plan is human |

## What the check names mean

- **L1-L8**: the eight steps of the move loop (guide section 1). **KM**: the key-moment protocol (section 2). **COL**: the collision order (section 8). **PHASE**: the room, found by condition.
- **O1-O18**: opening rules (section 3). **M1-M27**: middlegame rules (section 5). **T1-T3**: the transition (section 6). **E1-E16**: endgame rules (section 7). They are in `adam-rules.js`, each with its guide section and lessons.
- **J-…**: terms of the one-word judgement in `adam-core.js` (material, mobility, king, pawns, passers, the square, key squares, known draws, mate drive).
- **J1-J16**: the weighted judgement terms in `adam-judgment.js`, with their weights in `adam-weights.js` (fitted by `tools/tune_judgment.js`). **SAFE**: the safety check (no material given without a forced return).
- **SEE**: the exchange count. **LEGAL**: chess.js. **BG1**: play for a win (no cheap repetition). **MODE**: the hat chosen from the verdict. **LEVELS**: calculation depth. **REVIEW**: `Adam.review` after the game.
