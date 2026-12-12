# Study guide: the 14 chess courses

A study of every file in `khanfarazhusain/chess-courses` (main branch, 14 `.txt` files, about 5.5 MB, roughly 1,550 lessons).
Every file is a set of lessons in one fixed format: **SOURCE, WHAT IT SAYS, PROCESS, TIPS, BEST USE, CONTRARY**, then two worked **EXAMPLES** (position, line, idea, source). Every file calls itself "independent", but the ideas overlap heavily, and section 4 maps where.

---

## 1. At a glance

| # | File | Lessons | Size | Subject | Level | Main idea |
|---|------|---------|------|---------|-------|-----------------|
| 1 | `chess course.txt` | 121 | 469 KB | Full curriculum, from the rules to named mates | Beginner to advanced | Rules are shortcuts with a priority order |
| P | `37 vital chess principles.txt` | 37 rules | 88 KB | Rules of thumb by piece | All | Know each rule's WHY and its EXCEPTIONS |
| 2 | `chess course 2.txt` | 55 | 179 KB | Universal style ("hats"), Carlsen | Intermediate+ | Choose your style for the position, opponent and score |
| 3 | `chess course 3.txt` | 63 | 222 KB | Counting, Rubinstein and Kramnik models | Intermediate+ | Count everything: lines, defenders, replies, squares |
| 4 | `chess course 4.txt` | 78 | 330 KB | Pawn structures, one decision per lesson | Intermediate+ | Count what remains, then name the break |
| 5 | `chess course 5 (chess tactics).txt` | 264 | 718 KB | Tactics, combinations, ~40 named mates | Club | Downsides + differential, the three golden checks |
| 6 | `chess course 6 (middle game plans).txt` | 130 | 476 KB | Middlegame planning, Botvinnik's games | Intermediate+ | A plan is a count, and only stable positions hold one |
| 7 | `chess course 7 (how to play a game).txt` | 16 + 77 rules | 124 KB | Complete game method (Three Rooms) | 100 to 2200 | Three rooms plus one calculation protocol |
| 8 | `chess course 8 (calculation and evaluation).txt` | 471 | 1.48 MB | Calculation and evaluation | Club to expert | Forcing moves with "spices" (the extra gain a forcing move brings) |
| 9 | `chess course 9(GM technique).txt` | 8 + system + 11 drills | 83 KB | GM thinking process and training | Intermediate+ | Thinking process over knowledge |
| 10 | `chess course 10 (chess opening principles).txt` | 141 | 504 KB | Opening principles, Morphy model games | Beginner to club | King safety, then centre, then development |
| 11 | `chess course 11 (The Complete Guide to Chess Endgames).txt` | 139 | 442 KB | Endgames, Capablanca anthology | All | Methods outlast positions, and transitions are decisions |
| 12 | `chess course 12 (sharpen your tactics with GM).txt` | 64 | 441 KB | Tactical motifs, tests | Beginner to club | Three questions: his king, his pieces, my resources |
| 13 | `chess course 13 (not only cct).txt` | 1 | 6 KB | Calculation order | Club | Targets before moves |

**Coverage by game phase:** openings (1, 10, plus structures in 4 and 6), middlegame strategy (1, 2, 3, 4, 6, P), tactics and calculation (1, 5, 8, 12, 13), endgames (1, 11, plus parts of 3 and 7), the whole game and training (7, 9).

### The short version

1. **Two big method families run through the files.** The first is a *counting* family (courses 3, 4, 6, 7, 13), where every judgement is reduced to a number: attackers against defenders, squares, tempi, replies. The second is a *downsides* family (courses 2, 5, 8), which finds the opponent's faults, matches them to your strengths, and uses forcing moves that carry extra gains: weakness of the last move, common squares, liberation, interference and locking the king.
2. **Every course ends at the same in-game loop:** read his move (threats, the squares it gave up) → general assessment → candidates in the order checks, captures, threats (plus quiet locks and liberations) → calculate to a quiet position → judge in one word → blunder-check his forcing replies.
3. **Rules are shortcuts with a priority order**: tactics, then king safety, then the clock, then the initiative, then the endgame verdict, then static principles (course 1, L121). The CONTRARY section in every lesson teaches when a rule fails.
4. **Model players:** Morphy (opening punishment), Capablanca (endgames, simplicity), Rubinstein and Kramnik (structure and counting), Botvinnik (planning), Carlsen (universal style). Lasker, Fischer, Kasparov, Karpov and Tal also recur.

---

## 2. Course by course

### Course 1: `chess course.txt` (121 lessons, dated 2026-12-07)
**Scope.** The broadest file. It goes from the board and how each piece moves to named mating patterns and principle collisions. It cites the 37 principles by code (P1, N16, R23, G35, and so on) and cross-references its own lessons heavily. Most examples are schematic. The real games are Morphy against the Duke of Brunswick and Count Isouard (1858) and Alekhine against Nimzowitsch (1930).
**Structure and key ideas.**
- **L1-L11, the rules:** the board, each piece, promotion (almost always a queen), en passant, opposition, check and its three defences, castling and its five restrictions, stalemate.
- **L12-L16, basic mates:** king and queen (the two patterns, the box), king and rook (opposition is mandatory except in the corner), box method against king method, the ladder.
- **L17-L19, material:** the loose-piece scan after every move. "LPDO", loose pieces drop off: Type 1 targets have no defender, Type 2 targets have attackers ≥ defenders. Piece values come from central mobility (a rook covers 14 squares anywhere; a bishop covers 13 in the centre and 7 on the rim). An exchange is counted lowest attacker first, and the last recapture must be checked.
- **L20-L31, the opening and early middlegame:** the opening ends when the rooks connect. A pawn is worth about 3 tempi. The development quota: no a, b, g or h pawn moves until the minor pieces are out and you have castled. No queen moves before move 6. In d4 openings, do not block the c-pawn. Memorise the tabiya (the typical position where theory ends), not the moves, and know 3 plans per opening. Repertoire depth: 10-12 moves in mainlines, 14-20 plies in sharp lines. Castle kingside by default, by move 8-10. Exchanges need a purpose (8 reasons are given). Keep his king in the centre by controlling f1/f8. Pins: a pawn hitting a pinned piece wins, and relative pins can be fake. A well-placed piece passes 5 tests: protected, mobile, unkickable, coordinated, attacking something.
- **L32-L43, structure and thinking:** a weakness only counts if he can use it. Never play for his mistake. Safety first: read what his move changed, trace his sliding pieces backwards, count the king ring, do a 3-second count before letting go. Prophylaxis: what would he play with two moves in a row? The overloaded piece, the intermediate move, restriction, creating weaknesses, two weaknesses. When you have no plan, improve the worst piece and run a four-factor inventory: king safety, structure, activity, space and files.
- **L44-L70, themes and endgames:** passed pawns. **The calculation loop**: 2-4 candidates, a baseline line, 60% of the time spent trying to refute your own move, stop only at a quiet position, a depth budget by Elo. Majorities and the minority attack, outposts, the IQP (attack with it or blockade it), colour complexes, the seventh rank, bishop against knight, the bishop pair, the positional exchange sacrifice, zugzwang, the bishop rule, opposite-coloured bishops, underpromotion, rook activity, luft. Defending worse positions: activity is the defender's currency, and between -1.5 and -3.0 you steer for a known fortress (the "fortress band"). Key squares, the rule of the square, Lucena, Philidor, Vancura and the short side, fortresses, triangulation.
- **L71-L99, attack and tactics:** a flank attack is paid for from the centre. Remove the key defender. Do not trade while attacking. Then the full motif list: pin, skewer, double attack, fork, distraction, discovered attack and check, double check, back rank, promotion, stalemate and perpetual saves, attraction, interference, clearance, windmill. Then simplification, files and batteries, open and closed centres, pawn chains, counting space.
- **L100-L120, named mates and attacks:** fitted, staircase, crossbow, Damiano, Morphy, Pillsbury, coffin, smothered, hook, train, Vukovic, triangle. Attacking g7, h7, g7+h7, h7+f7 and h6.
- **L121, when principles collide:** the priority order (tactics > king safety > clock > initiative > endgame verdict > static principles), 12 real exceptions, and an **Elo gate on breaking rules**. At 400-1200, follow the rules strictly. At 1200-1800, break one only with a 2-4 ply tactical win. At 1800-2400, break one only with concrete compensation.
**Distinctive features.** Engine-era details: leaf scores (bishop 3.25, the bishop pair +0.5), a "novelty lab" (look for sidelines the engine scores between -0.15 and +0.25), and Elo-graded depth budgets.

### P: `37 vital chess principles.txt` (37 rules)
Collected from a course called "Understanding chess principles". Each rule comes with RULE, WHY, BEST USE and EXCEPTIONS.
- **Pawns, P1-P11:** central pawns; avoid doubled, isolated and backward pawns; leave the king's pawn cover alone; do not open the centre with your king in it; recapture toward the centre; answer a flank attack in the centre; push passed pawns; pawns cannot go back; minimise pawn islands.
- **Knights, N12-N16:** knights before bishops (make the moves you know you want, postpone those that can change); a knight on the rim is dim; the knight is the best blockader; knights are better in closed positions; the best square is central, pawn-supported and unkickable.
- **Bishops, B17-B21:** a bishop is worth more than a knight; open the position for the bishop pair; trade a bad bishop; a pure opposite-coloured bishop ending is a draw; with other pieces on the board, opposite-coloured bishops favour the attacker.
- **Rooks, R22-R26:** open or semi-open files; connect the rooks; the 7th rank is the goal; a rook belongs behind any passed pawn; double rooks on the open file.
- **Queen and king, Q27-K30:** no early queen; when attacking the king, the queen goes first and in front; castle by about move 10; in the endgame the king goes to the centre.
- **General, G31-G37:** develop fast; do not move a piece twice; 2 minor pieces > rook + pawn; 3 minor pieces > queen (+ pawn); with less space trade pieces, with more space keep them; when ahead trade pieces not pawns, when behind trade pawns; when you see a good move, look for a better one.
- It notes topics deferred to other courses (rook-endgame technique, repertoires, tactical motifs), and those topics are covered in courses 11, 10 and 5/12.

### Course 2 (55 lessons, 2026-12-08): the universal style, or "hats"
**Scope.** Style is a *hat*: a micro-style you put on and take off, chosen by the position, the opponent and the score, never by taste. Carlsen is the universal model. Almost every example is a real Carlsen game (against Ivanchuk, Nakamura, Aronian, Vachier-Lagrave, Topalov, Shirov, Polgar, Mamedyarov, and junior games from 2003-2013), plus Lasker against Marshall (1907) and Lasker against Capablanca (St Petersburg 1914, where Lasker deliberately emptied the position).
**Key ideas.** A fixed style is a predictable target, so keep four counters: solid set-ups, long squeezes, prophylaxis, offbeat lines. A hat commits you for about 3 moves, and you change it when the position changes, never in the middle of a forcing line. Metaphors install habits ("lock the criminal up"). Carlsen's method: quiet openings that remove preparation, pressing equal positions, and playing the 5th-best move if it makes the opponent uncomfortable.
**The hats.** Provocative (the Alekhine Defence), colour domination (BxN, where the doubled pawn is the "receipt"), fix-then-take (fix → restrain → remove protectors → collect), opposite castling ("whose volcano erupts first"), iron defence, fighter, problem setter, keen observer (the weakness of the last move), icy winds and fire storm (king attacks), checkmate engineer (Anastasia's mate, smothered mate, back rank), diagonals of death, the pin lessons (absolute pins "collect themselves", torture a relative pin rather than cashing it, the thorn pawn), the Tal hat (a sacrifice removes obstacles), the accumulator (a chain of small gains), translating one advantage into another, the grinding hat, the positional bind, prophylaxis ("delete the horror story"), the positional gambit, the bishop without a counterpart (worth about 1.5 pawns), colour-complex trades, solidity (a stonewall with no cracks), the positional exchange sacrifice, and the theory-avoider (good and unfamiliar beats best and memorised; leave the book by move 5).
**Openings.** Alekhine Defence, Sveshnikov (the d5 hole, the ...f5 break, the Nd5/Bxf6/c3 plan), Dragon (the h-file against the long diagonal, the minority attack with the king on b1), Ware Opening, French (the f5 break), the Steinitz knight manoeuvre (Nf1 before castling).
**Conclusion (L55).** The universal style is freedom, not complexity. Name the story early: squeeze, attack, race or bind. Train the hats you avoid. Aim for practical truth, not engine perfection.

### Course 3 (63 lessons, 2026-12-08): count, don't feel
**Scope.** Every concept is turned into a count. L1-L30 are conceptual lessons using classic and constructed positions: the Opera Game, Anderssen–Kieseritzky (1851), Bernstein–Capablanca (1914), Botvinnik–Capablanca (AVRO 1938), Korchnoi–Fischer, Fischer–Myagmarsuren. L31-L63 are model-game lessons from **Rubinstein** (about 30 games, 1907-1922) and **Kramnik** (about 30 games, 1992-2001, including against Kasparov in 1997 and the 2000 world championship, Karpov, Anand and Polgar), plus Sämisch–Nimzowitsch (1923, the "Immortal Zugzwang Game").
**Key ideas.**
- The board is lines of force: a piece is worth the sum of its usable lines.
- When is a move forcing? A check always is. A capture is forcing only if the recapture is bad. A threat is forcing if every reply loses the same amount.
- Attacked twice, defended once. A pinned, overloaded or x-rayed defender counts as zero.
- The king has no price: count its squares, not points. A sacrifice without a mate is a debt.
- Legal, forcing and sound are three different tests. Check his most forcing reply first.
- A pawn move cannot be taken back, and a square is weak only if a piece can sit there.
- The exchange is -2, paid for in squares. The initiative is a loan (a count of forced replies).
- A pin is a price, not a wall. In a discovered attack, name the piece that opens the line, the piece behind it and the target.
- Domination: count playable moves, not legal ones. An outpost is a square no pawn can attack, best held by a knight.
- A passed pawn's value is the squares it still has to cross. Colour weakness: trade the guard that cannot be replaced.
- Structure outlives the pieces. Closing the centre's tension hands the centre over. Overprotection (Nimzowitsch). Opposite-coloured bishops are not automatically drawn.
- Close one wing before opening the other. A quiet move often ends in zugzwang.
- Model-game lessons: king races, 2-against-1 majorities, Bxh7 conditions, exchange sacrifices on the defender of h2, which bishop survives a break, bad bishops, playing in the direction of the pawn chain, blockade before capture, two connected passers beat a piece, a symmetrical structure needs one asymmetry, keep the tension, a rook on the 7th via checks, "copying has an expiry date", doubled pawns can pay for a file, and choosing the opening your result needs.

### Course 4 (78 lessons, 2026-12-08): pawn structures, one decision at a time
**Scope.** Each lesson is built around a single **DECISION** in a real game, with moves checked against `pawn structures games.pgn`. The game pool is broad: Rubinstein, Lasker–Capablanca, Nimzowitsch–Tarrasch, Botvinnik, Tal, Petrosian, Fischer–Spassky (1972), Fischer–Larsen (1971), Karpov–Kasparov, Kasparov–Short, Carlsen–Caruana (2018), Philidor (1749), and more.
**L1-L36, general structural decisions.** An exchange sacrifice is a purchase (count the pawns that remain; two pawns on adjacent files act as one unit). The IQP is a price paid for squares. A fork needs a landing square. Open the centre when the count is yours. Trade into a pawn you can blockade (the square in front of a backward pawn). A rook trade is judged by the rook that stays. With queens off, the king is a piece. Open a second front. Space is taken by pawns that attack nothing. Defend the IQP or spend it. Take an outpost with tempo. Refuse a pawn when the tempo is worth more. Fix hanging pawns before attacking them. A pawn two moves from queening is worth a piece.
**L37-L58, named structures and their breaks.** **Maroczy Bind** (Black breaks with ...b5/...f5, blockades with ...a5/...Qb6, and breaks with ...d5 when White overextends). **Carlsbad** (the minority attack, the central break; Black trades dark-squared bishops and blockades c4). **Caro-Kann** (c5, f5, f4 and g5 breaks, an exchange sacrifice, the king in the centre). **Slav** (d5, e4 and c5 breaks). **Benoni** (the e5 "flick knife" break, the Nf5 sacrifice, Bf4 against d6, the f5/b5/f4 breaks).
**L59-L78, the Stonewall complex.** The e5 hole is the price. The Bxh7 sacrifice. Delay castling and play Nd2 to support f4. Qh3 instead of castling. The h4 provocation. Trade the bad bishop. Give a bishop for the e5 outpost knight. Trade the bishop that guards e5 (on a3, not d6). The b3 break before f5. The e4 break against the Stonewall.

### Course 5: chess tactics (264 lessons, 2026-12-09)
**Scope.** The largest tactics file. Positions come from graded puzzle files (named puzzles such as "Heavyweight KO" and "King in a corner") plus some of the lecturer's own games.
**Method (L1-L47).**
- A tactic is a move that *cuts the opponent's replies*. A combination is a forced sequence that uses a peculiarity of the position, and a sacrifice is optional.
- **Downsides** are his faults and **upsides** are your assets. The **differential** is the sum of both, and a combination appears where his downside meets your strength.
- **The three golden checks:** what did his last move leave unguarded? Where do two of my pieces meet (a common square)? What does the new position free?
- Further rules: force every check, and never recapture automatically. Calculate like a human, with a short list (checks, attacks on the queen, captures). Survey the downsides first: "the survey is the plan, the lines are the bricks." Only weaknesses you can reach count. **Dream the final position first.** Two of your pieces bearing on one square near his king make a **killer common square**. The **in-effect clause**: look at what a move does, not just the square it lands on.
**Motif catalogue (L48-L171).** Every standard motif with variants: pin (absolute, relative, illusory, "celebrate the pin", Legal's trap), skewer, fork, double attack, decoy, deflection, desperado, discovered attack and double check, interference, overloading, clearance, windmill, in-between move, zugzwang, blockade, Greek gift, queen sacrifice, trapped pieces, f-pawn attacks, Alekhine's gun, demolishing the pawn fence, the diagonal of death, fortress, king walks, pawn storm, positional sacrifices, stalemate, underpromotion, x-ray.
**Mating patterns (L172-L244), about 40 named mates.** Greco, box, support, smothered, Arabian, Anastasia, Anson, Bannister, Blackburne, blind swine, Boden, corner, corridor, Cozio, Damiano, David and Goliath, epaulet, Fool's, hook, kill box, lawnmower, Legal, Lolli, Max Lange, Mayet, Morphy, Opera, Pillsbury, railroad, Réti, Scholar's, suffocation, swallow's tail, triangle, Vukovic (including a Fischer game).
**Practice (L245-L264).** Downside-recognition drills. In a real game there are no clues that a combination exists. See the whole line before moving, and write 5 key points per puzzle.

### Course 6: middle game plans (130 lessons, 2026-12-09)
**Scope.** Planning taught through `middlegame planning games.pgn`, almost entirely **Botvinnik's** games (against Ragozin, Kan, Levenfish, Chekhover, Alatortsev, Capablanca, Flohr, Smyslov and others).
**Theory (L1-L10).** A plan is a count of what each side can exploit, and the pawn chain shows the wing. Plan only in stable positions (fixed structure, closed centre or a bind); in volatile ones, calculation decides. Every move serves one direction. The opponent's counterplay kills plans. Static positions reward plans and dynamic ones reward speed. A blocked piece is not worth 3 points; this lesson contrasts neural engines, which use patterns, with human plans you can explain. Match the plan to the clock. **The plan loop:** evaluate 4 items (material, activity, king safety, structure) → name one favourable difference for each side → plan → judge → execute. Learn plans by theme, from static to dynamic.
**Themes from the games (L11-L130).** Doubled pawns that buy a file. Hit the colour he left. A pawn move in front of the king is forever. Long castling gives a bigger target. The weakness of the last move. A second weakness before striking. A fixed centre pays for a wing attack. Own the file, then name the entry square. The **Sämisch King's Indian plan** (O-O-O, g4-g5, h4, rooks on the h-file). The opposite-castling race. The closed Ruy Lopez ...d5. Grünfeld ...c5/...e5. **Nimzo/Winawer ...Bxc3 structures** (close the squares his bishops need, play on the light squares, don't force the trade he wants). French advance (overprotect e5). **Stonewall** (trade the light-squared bishop). **IQP** (the a2-g8 diagonal, a rook pivot along the 4th rank, blockading d4). Passed pawns (protected passers, keeping the blockade, a passer beats opposite-coloured bishops, cashing in for a king and pawn ending). The Panov majority. Queen and two knights against two bishops. Provoke weaknesses rather than attack. Reverse Maroczy binds on d4 in the English. Catalan waiting moves. The **Botvinnik System** of the Semi-Slav (model game). Late lessons cover tactics inside plans.

### Course 7: how to play a game (16 lessons + 77 rules, from one video)
**Scope.** The "Three Rooms Method", shown in a video that climbs from a 100 rating to 2200 with no opening preparation. A complete operating manual.
- **Frame:** 3 rooms (opening, middlegame, endgame) and one tool, the calculation protocol, used only at key moments. Name the objective, not the move. Change rooms when a condition is met (development lead + safe king), not at a move number.
- **Room 1:** win the development race (count pieces off their starting squares), "mine" the centre (control, not occupation), castle soon, connect the rooks. Pawn moves only to free a bishop or mine the centre. No piece twice without a tempo. Take equal captures that don't develop his pieces. A pawn is a fair price for a development lead against a king in the centre. Attack only when "authorized": count ahead and your king safe.
- **Room 2:** build a **focal square** (a square two or more of your pieces attack) and count attackers against defenders (3 against 2 wins). Add a new attacker every move. Pile on pinned pieces with the cheapest piece. Keep a loose-piece list. Count only real defenders. Drive out intruders at once. Rooks go to the open file, then the 7th. Never put the queen on a line with an enemy rook or bishop. Convert by trading.
- **Room 3:** the **10-point rule** (bring the king out when the opponent has ≤10 points of pieces). Activate the rook, then the king, then the minor pieces. Cut off his king before pushing. Rook behind the passer. Opposition, the square, stalemate checks, keep your king off his bishop's colour, two connected pawns on the 6th beat a rook.
- **Protocol:** key-moment triggers, intuition first, a quick inventory, candidates (checks, captures, threats, one safe move), 2-3 moves deep, "visualize one more move", verify his checks, captures and threats before letting go. If the line fails or the clock is low, play the safe move.
- **Appendices:** how to form a focal square (four tests: worth taking, reachable by 2 pieces in one move, few real defenders, keeps the initiative) and a mirror **defence** lesson ("before every quiet move, name the square he attacks twice", with eleven defensive techniques). Cites Vukovic and Nimzowitsch.

### Course 8: calculation and evaluation (471 lessons, 1.48 MB, 2026-12-10)
**Scope.** The largest file. Lecture transcripts plus a numbered exercise file, with every FEN and line verified with python-chess. Puzzles include Dekhanov (1981), Golubev–Torre, Ahues–Weissgerber (1935), Keene–Mortensen (1983) and Capablanca–Alekhine (1927 WCh, game 1).
**Concepts (L1-L32).**
- Calculation and evaluation are one skill: every move has a strength and a weakness.
- Don't panic, calculate. A threat is a reason to calculate, and a defender calculates before resigning.
- Blunder-check every move against his checks, captures and major threats. Lower the stakes of your errors.
- Know when a position is **critical**: is there a tactical threat, an irreversible change, or high risk?
- Visualization is a separate skill. Evaluate only at the end of the forcing moves (the horizon effect). Kotov's candidate moves give discipline but not accuracy.
- Order: checks, then captures, then major threats. Judge the **related positions** he can force.
- **The five spices of a forcing move:** the weakness of the last move, common squares, liberation, interference, and locking the king. A spice counts only if it can be exploited, and a move with two spices is strongest.
- Build the position, then calculate. Choose depth by the clock. **Play the opponent**: an easy position beats a slightly better one that needs 10 exact moves. Look for the sting in the tail of his line. Calculation serves the plan. Learn from the line that failed. Know when to stop ("greedy 1980s computer"). Ask what your forcing move gives away.
**L33-~L250, refinements through lecture positions.** The **two L's** (Liberations and Locks) are added to the checks-captures-threats list. Also: order checks by common square, keep the cage, test outrageous checks, double checks first, "when you see a strong move, look for a stronger one", don't give the queen without proof, assume his best move, follow the spice trail.
**L251-L471.** One solved exercise per lesson, titled by its key move ("THE ROOK CHECK ON H6"), so this part works as a drill book.

### Course 9: GM technique (8 lessons + system + 11 practical drills)
**Scope.** "The Grandmaster's Secrets" lectures, about how to think and train more than about chess content.
**Ideas.** The thinking process matters more than knowledge. Opening tasks in order: develop, castle, connect the rooks. A pawn move is good only if it prepares development. Improve the least active piece and put pieces as far forward as is safe. Only material and pawn structure are stable. An attacking move is the best kind, and you choose the most aggressive move that survives a short forcing check. Calculate only logical moves (attacking moves first) and stop a line if the candidate doesn't force him back. Scan pieces in the order king, queen, rooks, bishops, knights, pawns. The first target is his most active piece on your half.
**Preparation.** Opponent study: newest games and lost games, a 6-point portrait, choosing the opening, a novelty. Tournament preparation covers body, nerves and chess; play every game for a win. Training: general understanding is 80-90% of strength, active "guess the move" study, about 23 days on one topic, analyse your own games.
**The card for the board:** his idea and threat → principle (attack / least active piece / maximum activity) → candidates → forcing line → judge the end in one word (winning, better, equal, worse) → his best answer.

### Course 10: chess opening principles (141 lessons, 2026-12-11)
**Scope.** Principles before memorisation, taught through model games, mostly **Morphy's**: the Opera Game, the Evans Gambit, King's Gambit, knight-odds and rook-odds games, Anderssen's Immortal Game.
**Core.** Three principles with **king safety first** (mate ends the game), then **central control** (control, not occupation; classical and hypermodern approaches), then **development** (to active squares). On the board the moves come in the order develop → centre → castle, but in your head the priority runs the other way. Castling is a means. Every move needs strategic intent. Morphy shows the tactical punishment of broken principles, and Capablanca completes the positional side. Secure your base before attacking.
**Openings and lines covered.** Evans Gambit (4.b4 Bxb4 5.c3; ...Ba5 keeps the diagonal; 7...Bb6 gives back the pawn and castles), King's Gambit (5...d5 counter; 3...g5/...Bg7), Fried Liver / Two Knights (5...d5; 6.d3 is old and 6.Bb5+ modern), Urusov, Morphy Gambit against the Sicilian, Petrov, Philidor and the Philidor Countergambit, Scotch, Ruy Lopez and the Berlin (4...Nxe4 is sound there but greedy elsewhere), open Spanish, Owen, Rousseau, Danish, Vienna, Nimzo 4.Qc2, Grünfeld Russian, Scandinavian, Maroczy (simplify), Carlsbad and Stonewall with White, Exchange French, Sicilian Bb5+ lines, the delayed Alapin trap.
**Distraction sections.** Too many pawn moves, moving the same piece twice, greed (pawn hunting), an early queen (Qf6, Qe7, the "dancing queen"), unprotected pieces, light- and dark-square themes, castling into an attack, king safety in the middlegame.

### Course 11: the complete guide to chess endgames (139 lessons, 2026-12-11)
**Philosophy (L1-L10).** An endgame shows 4 signs: little material, a king free to fight, pawns that can queen, and methods. Theory is the alphabet and practice is the language. "A passed pawn is a prisoner." Methods outlast positions. Endgame knowledge doesn't expire. **Transitions are decisions**: a good ending has the more active king, the sounder structure and better activity. Keep a rook against an outside passer. Know the result before you enter.
**Technique.**
- **Basic mates:** king and queen box, king and rook box, two bishops, bishop and knight (the W manoeuvre, mating in the corner of the bishop's colour).
- **Pawn endings:** breakthrough, the rule of the square (also as a check before trades), direct, distant, diagonal and horizontal opposition, triangulation, freezing pawns, **shouldering**, outflanking.
- **Queen against pawn:** corner stalemate tricks with rook or bishop pawns.
- **Rook endings:** rook behind the pawn, Lucena (the bridge on f4/b4, check first), Philidor, Vancura (king on g7/h7), the frontal defence, the "ready king", Saavedra.
- **Minor pieces:** the wrong bishop with a rook pawn, evicting the bishop, opposite-coloured bishops, knight endings.
- **Rook against a minor piece:** wins and draws.
**Model endings.** A large **Capablanca** anthology (about 45 games, including against Lasker in 1921 and 1924, Alekhine in 1927, Marshall, Nimzowitsch, Rubinstein, Reshevsky and Vidmar), plus Rubinstein–Lasker, Fischer (against Taimanov, Petrosian, Benko and Unzicker), Polgar–Topalov and Shirov–Topalov. Lessons: simplify when the ending is yours; a backward pawn is not a weakness in the ending; queen endings that look drawn aren't; an ending a pawn down beats a middlegame with a weak king; trade the defender; "make a second target, not a third piece".

### Course 12: sharpen your tactics with GM (64 lessons, 2026-12-11/12)
**Scope.** A tactical motif course with tests. Lines are checked with Stockfish 19.
- **Pins** (killer pin, double, cross and situational pins), **skewers** (a pin from the other end; absolute and relative), **forks** (check fork > quiet fork, triple fork, pawn forks).
- Then annihilation, deflection, windmill, discovered attack, decoy, x-ray, intermediate move, interference, counter-threat ("lifeline"), desperado, double check, overloading, clearance in 3 parts, attraction, mating patterns, the quiet move, zugzwang, blocking, "throwing a bomb" (a self-blocking sacrifice on the mutual square), promotion and underpromotion, Greek gift, multiple sacrifices.
**Final method.** Check a winning move twice. Ask **three key questions** every move: can I target his king? Is anything wrong with his pieces? What resources do I have? All tactics come from the first two. The removal test: what changes if a piece weren't there? Combinations are chains of motifs. Keep sharp through review sweeps.

### Course 13: not only CCT (1 lesson)
A candidate master's lecture, "Targets before moves". Name the target before the move. There are 3 kinds of target: an undefended piece, a piece with attackers equal to defenders, and an open line to the king. A count of 1 against 1 is as loose as 0 against 0. Tip the balance by adding an attacker (only with a threat) or removing a defender. A target list finds quiet moves that a checks-captures-threats (CCT) search misses. Model: **Christiansen–Karpov, Wijk aan Zee 1993, 12.Qd1!**, a queen retreat that double-attacks the loose Nh5 and Bd6, after which Black resigned. The CONTRARY: don't stop to count targets inside a forcing mating sequence.

---

## 3. Recurring themes and recurring games

| Theme | Where it appears |
|------|------------------|
| Checks, captures, threats as the candidate order | 1 (L45), 3 (L2), 5 (L7, L14, L34), 7 (rule 42), 8 (L10-L13), 9 (L4), 12 (L60), 13 (shown as incomplete) |
| Additions to that order | quiet move (3, 5, 8, 12), locks and liberations (8), targets (13), attack on the queen (5), one safe move (7) |
| Weakness of the last move | 2 (L13), 5 (L45), 6 (L16), 8 (L16), 1 (L35 "read what his move did") |
| Common, focal or team squares | 5 (killer common squares), 7 (focal squares), 8 (common squares) |
| Loose pieces / attackers against defenders | 1 (L17 LPDO, Type 1/2), 3 (L3), 7 (rules 17-21), 13 (target types), 5 (L247-248) |
| Blunder check before letting go | 1 (3-second count), 7 (verify), 8 (L3), 9 (his aggressive reply), 12 (L59) |
| Prophylaxis | 1 (L36), 2 (L37), 3 (L20 overprotection), 9 (ask what he threatens) |
| Pawn structure as the source of plans | P1-P11, 1 (L32-33, L94-98), 3, 4 (whole course), 6 (whole course), 9 (L3) |
| Positional exchange sacrifice | 1 (L55), 2 (L42), 3 (L25), 4 (L1, L11, L16, L45) |
| Bishop without a counterpart / colour complexes | 2 (L6, L39-40), 3 (L16, L22, L26), 6 (Nimzo/Winawer lessons) |
| Opposite-coloured bishops | B20/B21, 1 (L58), 3 (L21), 6 (L63), 11 (L89-90, L122) |
| Rook endings (Lucena, Philidor, Vancura) | 1 (L66-68), 11 (L43-L59) |
| Opposition, triangulation, rule of the square | 1 (L6, L64-65, L70), 7 (rules 34-35), 11 (L21-L36) |
| Named mating patterns | 1 (L100-115), 5 (L172-244), 12 (L48), 2 (L15) |
| Opening principles | P (G31-32, Q27, K29), 1 (L20-31), 7 (Room 1), 9 (L2), 10 (whole course) |
| The clock as part of the position | 1 (Elo/depth budgets), 2 (L50), 5 (L5), 6 (L8), 8 (L25), 11 (L5) |

**Games used in more than one course:** the Opera Game (1, 3, 5, 8, 10); Lasker–Capablanca, St Petersburg 1914 (2, 4); Capablanca–Alekhine 1927 (8, 11); Maroczy and Carlsbad structures (4, 6, 10); Stonewall (4, 6, 10); the Botvinnik canon (6, with single games in 3 and 4).

**Where the courses differ in emphasis (not contradictions):**
- **Bishop against knight.** P says the bishop is usually better. Course 7 says don't trade a developed piece for an undeveloped one. Course 2 trades BxN on purpose for colour domination. All three agree that concrete reasons decide.
- **Castling.** Course 10 puts king safety first, but its castling advice is "a means, not an aim". Course 2 sometimes delays castling (Steinitz Nf1, Qh3 in the Stonewall), and so does course 4. Course 1, L121, settles this through the priority order.
- **Taking material.** Course 9 says "take material when you can". Courses 4 and 10 warn against pawn-grabbing that costs tempo. The difference is development and king safety.
- **CCT.** Courses 8 and 12 put CCT at the core. Course 13 argues that CCT alone misses quiet moves, which is why the other courses add locks, liberations and targets.

---

## 4. Overall synthesis: one system from fourteen courses

**A. Before the game (9, 2).** Know the opponent (newest and lost games, a 6-point portrait). Pick the opening your result needs and the "hat" his style dislikes. Play a principled, low-theory repertoire: know the tabiya, 3 plans and the pawn breaks, not long move lists (1, 10).

**B. In the opening (10, 7, P, 1).** King safety, then centre control, then development. Count the development race. Pawn moves only for the centre or to free a bishop. No early queen, no piece moved twice, no wing-pawn grabbing. The opening is over when the rooks connect. Punish an uncastled king by opening the centre (the Morphy model).

**C. Every move (1, 5, 7, 8, 9, 12, 13).**
1. Read his move: what does it threaten, and what did it stop guarding (the weakness of the last move)?
2. Inventory: both kings (ring squares, air), loose and under-defended pieces (attackers against real defenders), alignments, weak pawns and squares, your worst piece.
3. If something is forcing or critical: list candidates (checks, captures, major threats, plus locks, liberations, target-hitting quiet moves). Prefer moves carrying "spices" (common square, liberation, interference, lock). Dream the final position. Calculate the most forcing line to a quiet position, judge it in one word, and spend real effort refuting your own move.
4. If the position is quiet: run the plan loop (6). Evaluate material, activity, king safety and structure. Name one favourable difference for each side. Plan from the pawn structure (4, 6) and choose a hat (2). If nothing else, improve the worst piece (1, 9).
5. Blunder-check his checks, captures and threats before letting go. If the line fails or the clock is short, play the safe move (7, 8).

**D. In the middlegame (2, 3, 4, 6).** Play the breaks the structure dictates: Maroczy, Carlsbad, IQP, Stonewall, Benoni, French, Nimzo. Fix targets before you take them. Create a second weakness. Close one wing before opening the other. Trade with a purpose. Exchange sacrifices and pawn gambits buy squares, files and colours.

**E. In transitions and the endgame (11, 1, 7, 3).** Treat every trade as a choice of ending, and know the result before you enter it. Activate the king (the 10-point rule), put rooks behind passers, cut off the enemy king. Know opposition, triangulation, shouldering, the rule of the square, Lucena, Philidor and Vancura, and the wrong-bishop fortress. Learn the Capablanca way: simplify when the ending is yours, and make a second target.

**F. Rules and their exceptions (P, 1 L121, every CONTRARY section).** Rules are shortcuts. Priority runs tactics > king safety > clock > initiative > endgame verdict > static principles. How freely to break a rule depends on strength (the Elo gate).

**G. Training (9, 12, 5, 8).** Study when fresh, one topic for weeks. Guess the move actively. Solve without guessing: see the whole line first. Write down the key points of each puzzle. Do pattern sweeps of mates and motifs. Visualization drills. Analyse your own games.

### Suggested study order
P → 10 → 7 → 12 → 5 → 13 → 8 → 1 (as the reference spine) → 3 → 4 → 6 → 2 → 11 → 9 (training plan, alongside everything else).
