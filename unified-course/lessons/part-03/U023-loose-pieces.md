# U023 · Loose pieces drop off: the unprotected-piece scan

*Part 3: Material, safety and forcing moves*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *double attack* → [U027](../part-04/U027-double-attack.md); *fork* → [U028](../part-04/U028-fork.md); *pin* → [U030](../part-04/U030-pin.md); *pinned piece* → [U032](../part-04/U032-pin-defence.md); *skewer* → [U034](../part-04/U034-skewer.md); *discovered attack* → [U036](../part-04/U036-discovered.md); *overloaded* → [U042](../part-04/U042-overload.md); *counter-threat* → [U047](../part-04/U047-counter-threat.md); *undermining* → [U049](../part-04/U049-undermining.md); *back rank* → [U051](../part-04/U051-back-rank.md); *quiet move* → [U054](../part-04/U054-quiet-move.md); *checks, captures and threats* → [U122](../part-07/U122-candidate-order.md); *spice* → [U124](../part-07/U124-spices.md); *lock* → [U128](../part-07/U128-lock-king.md); *downside* → [U129](../part-07/U129-downsides.md); *prophylaxis* → [U154](../part-08/U154-prophylaxis.md); *initiative* → [U160](../part-08/U160-initiative.md); *key square* → [U209](../part-12/U209-key-squares.md).

**Merges 15 source lessons:** C1 L17 *Loose Pieces: The Scan After Every Opponent Move*; C5 L51 *Loose Pieces Tend To Drop Off*; C5 L89 *Hanging Pieces*; C5 L124 *The Unprotected Piece*; C5 L125 *Change The Status Of His Piece*; C5 L126 *Loose Pieces Drop Off*; C5 L247 *Loose Pieces*; C5 L248 *Insufficiently Protected Pieces*; C5 L256 *Loose Pieces And The Double Attack*; C7 L8 *Mind Unprotected Pieces*; C7 L16 *Unprotected Pieces, Then 2200*; C2 L27 *The Downside List: The Unprotected Piece*; C8 L111 *Find The Unprotected Piece First*; C8 L179 *Win The Unprotected Piece*; C8 L185 *Look For The Unprotected Pieces*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The scan and the inventory

1. Every time the opponent moves, ask two questions in order: can I take the piece that just moved, and what did that move stop defending? The second is the one people miss: a piece that leaves a square takes its defence with it (the knight goes to d5 and the pawn behind it is loose; a pawn steps forward and no longer guards its neighbour, L2; the knight leaves e5 and the bishop it guarded hangs), and a piece that moves away may also have been blocking (a knight leaving the long diagonal hands your bishop or queen that line: the lecture's Bxf7 and Qxe6 are this, not loose pieces). Look at what a piece was doing before it moved, not only where it went, since defence, blocking and protection all leave with it; his last move is the usual suspect. Keep an inventory after every move, yours first: name every undefended piece of yours, then every undefended piece of his, then look at the lines and diagonals between them, before you play, not after (take your time over the whole board, the lecture's closing instruction); it costs five seconds and finds more material than any opening line a beginner can memorise. Loose means undefended and undefended means free: no recapture, so the capture is material, not an exchange; LPDO: a loose piece is a magnet, his are your tactics and yours are his (L37), since fork, skewer, discovered attack and pin all need an unguarded target. Count only real defenders: a piece guarded by a pinned piece, tied to the king, is not guarded, and a piece defended once is safe only if the attacker is not cheaper. Type 1 targets have no defender (free material); Type 2 have attackers at least equal to defenders, and must be solved this move because one more attacker or one less defender cashes them (L19, L30). Take the whole move, not just the piece: in one example the rook takes the loose bishop and at the same time defends White's own bishop. Before you take, check that the square is really undefended and the capture leaves nothing of yours hanging ("free" is a claim the position changes when you move), count the values first (L18: a free pawn is 1, a knight that ends up trapped is -3), and recount after the trade, since the piece that defended him may hang next (L19). Leaving your piece hanging to counter-attack works only when your threat is bigger and no check intervenes (L22). An undefended queen on the same line as an enemy rook, bishop or knight is a tactic waiting to happen: never put her on a line pointing at an enemy long-range piece. The colour rule finds forks fast: a knight hits only pieces on the colour of its landing square and a bishop only on its own colour, so when your knight lands anywhere every enemy piece on that colour is the fork list. A bishop two squares from a knight controls it: the knight cannot jump on it and is watched for the rest of the game. You need not defend every loose piece, only know which are loose: knowledge costs no move, defence costs moves; defend one not yet attacked with a move that also improves something; one you cannot defend, move or trade, because a piece that stays loose becomes a tactic; with two loose pieces on one line, trade one before he finds the skewer; a weak pawn and a loose piece on one square are the same target. When nothing is loose, do not force it: that is information too, and your move should improve something. Limits: this is the practical form of Q27's "she can only win loose things" with G33's values behind it; defending every loose piece makes your game passive and loses the initiative (keep track, do not panic); a loose pawn is also bait that can cost the attacker a piece, so the inventory is a list of candidates, not orders. `[C1 L17, C7 L8]`

## Loose, hanging and free: take what is free, guard what is yours

2. A loose piece guards nothing and nothing guards it, so it is always a target and a liability, a warning that it tends to fall in ways you do not expect, even when it looks safe; a hanging piece is the stronger case, takeable at once for free and safe for you to take, while a loose piece is taken after one move. Most blunders give a hanging piece, a piece or pawn left where you can take it with no penalty, and fast games give more of them, rapid and blitz at every level, grandmasters and champions included (blunders and drama are part of why people watch and play), so the habit matters at every level: in a fast game look for free material first, ask what is free before you plan, and when the capture is safe take it rather than looking for a prettier move (when he leaves a piece next to your pawns, take it). The piece need not fall at once: the threat against it often wins because it costs him time, and the attack needs no brilliance; a simple hit is enough (when he leaves a knight loose, attack it with a pawn; when his rook is loose, attack it with a piece that also threatens). Loose pieces lose games fast, and the opponent may resign at once. Look for the double attack, the usual tool: two loose pieces are perfect targets for one move (one rook in the lecture's game attacks the queen, a rook and a pawn), so list the pieces he does not guard, count the ones he must defend before you attack, find the move that hits two (a fork, or a check that also attacks), check he cannot save both and take the one that stays; expect a fork or pin, and a pin on a loose piece is stronger because it cannot run and stays loose (when a piece is pinned, check if it is also loose). With two loose pieces, take the one that costs him most to defend. A king that must guard a piece is a bad king that stays central for your attack: when his king guards the rook, attack the king. A bishop without a counterpart is itself a downside: with one bishop each, the missing bishop's colour is yours, so play on that colour and look for such squares near his king. Count the guards on the back rank, since a weakened first rank is another loose point (when it has one guard). Use it both ways: protect all your pieces, which is prophylaxis that removes his chances; your own hanging pieces are the danger, so look at your pieces before his attack and guard or move a loose one now. If he defends, look at what the defence leaves unguarded. Before taking, check his reply: a discovery after the capture does not always work, so calculate his follow-up when a capture opens a line, take when the reply fails and find another move when it is strong. Limits: a loose piece far from the action matters little, so take the one standing on a line into his king; a loose piece that guards a key square is not free, its capture possibly opening his defence or the mate; a free piece can be bait for a mate, so count his checks first; and a piece defended by a tactic is not loose, so check his replies before you take. `[C5 L51, C5 L89, C5 L124, C5 L247]`

## Change the status: remove the guard, make a loose piece

3. A protected piece is only a nuisance, but it becomes a target when its guard goes: change the status, not the piece, since one move turns a defended piece into a hanging one. Find the guard, not the piece: find the piece you want and its guards, then the move that removes or hits a guard, ideally with a check (when a bishop guards a rook take the bishop; when the guard is a queen hit her with a check); a guarded piece can still be weak because one defender is often not enough, and undermining is the standard method, the instinct being to count defenders and then look for the removal (forcing moves first: checks, captures and threats show the way, and a check, like the lecture's knight check, can loosen the guard; when his pieces are overloaded or a knight can check the guard). His last move helps when the guard arrives and leaves its old square. Do not recapture by habit: look first for the capture that hits something else, and when a trade is equal look for the piece behind it; when a piece looks safe, count its guards again after each move. A piece that defends a loose piece can become loose itself: look at the defender and the line it stands on; when he must defend a loose piece, find the move attacking both defender and target, or the square it guards, with a check or mate threat (a mate threat against a loose queen wins the queen, often without the mate; keep your queen on while the attack exists). The game that crossed 2200 was won by a queen that had to defend an undefended bishop: the last point of the course is the first, loose pieces, and the method is the same at 2200 as at 100, only accuracy and opponent speed change. The pinned piece is often loose too, so one move attacks it and the square behind; look at the piece that guards the pin, which carries the load, and attack the pinned piece. A declined sacrifice is often worse than taking (when he declines, take the other piece). If he has no loose piece yet, make one with a forcing move, add a second threat to the same move, and let the double attack pick it up (his spread-out pieces and a loose rook, which cannot defend and attack at once, are the usual targets); quiet old moves become strong after the new weakness, and the threat of mate comes first, then the loose piece falls, so weigh the mate threat with the gain. Look at both sides of the position, his downsides and your upsides: keep a list of unprotected pieces, weak squares and a king without air, the unprotected piece first; the bishop is not the weakness, the square behind it is; write three downsides at the start of the middlegame and play the move that adds a fourth rather than attacking the first, since a chain of small moves beats one big one; force trades that remove his defenders even at a pawn's cost; the last move often creates the skewer; order of operations is pawn first, then piece; prefer the forcing move that also vacates a square for your piece; never take the loose pawn first when a back-rank check wins the rook guarding it. Check every forcing move, even one that only blocks, the highest-clarity move being best (the check needing no calculation; prefer the line you can calculate to the end); most such sacrifices are calculated, not risky, and they win many club games. Before the winning capture verify his checks and captures and your own back rank, and when a loose piece is bait, verify that the recapture does not win something bigger; when all checks fail, keep the position quiet. Practical: count the material and name the loose pieces before the first endgame move; do not take a pawn while a loose piece of his is on the board; when an attack has no plan, improve one piece and look again, the focal square appearing, since quiet improvement brings the attack by itself; near a goal slow down (the rating came in 2 hours 41 minutes and the losses came from speed; stop a few minutes before the game closest to your goal, play the objective list, not the rating, and plan the time, because the last hundred points take as long as the first). Limits: a piece with two real guards is still safe, so change the status of both or take another piece, and undermining fails when the second guard takes over; a double attack on two guarded pieces gains nothing, so count guards first; a loose piece can be bait, defended tactically, or slower than his counter-threat, so keep the inventory, verify, and treat a loose piece as a candidate, not a win; and the chain can run out of steam: the Yurtaev win needed twenty forcing moves after 21...e4, any inaccuracy leaving Black a pawn down with no attack (L15 p.4), and in the Dolmatov game 11...h6! kept the position playable, so a downside becomes fatal only when the defender cannot improve his pieces (L10 p.7). `[C5 L125, C5 L126, C5 L248, C5 L256, C7 L16, C2 L27]`

## Loose pieces as the goal of calculation (course 8, lectures 111, 179, 185)

4. An unprotected piece is a spice of its own and a goal for the calculation: list the downsides before the checks (loose pieces, pins, pieces on a line), then list the checks and aim them at the loose pieces, dropping checks the enemy can answer by taking, by protecting the piece or by winning your rook, and follow up on any loose piece the reply leaves; the enemy's checks come last, not first. In the first example the checks on c6 and c7 did little; the check on b8 put the king in front of the unprotected rook, a skewer, the knight took, the rook took back with check and then took the unprotected piece on h8. In the second, the queen capture on e7 had no follow-up and was dropped; the enemy queen was unprotected, the queen check on f6 let her be protected and was low priority, and the rook capture on e8 was the check: after the king took, the check hitting the queen won it; the knight move to c7 also made a mate in one with the king in a cage, so two moves won and the simpler, the check taking the loose piece, was chosen, keeping the cage as a second plan; a piece up, stop and count. In the third, Black had an unprotected bishop on d2 and an unprotected knight; the queen check on b8 failed because Black brought the rook back and took the rook, while the queen check on e8 kept the attack: if the rook came to g8, White took on h5 and won material (the queen guarded f3, so the rook could take back), and if the king moved, the next check took the d2 bishop; the enemy checks, examined at the end, were not dangerous, so White was better. Two loose pieces are hard to defend, a forcing move can make a piece loose, and when material down, find a loose piece. Limits: a loose piece can be defended in one move, the skewer blocked, or the piece be bait, and the check going for it can lose a tempo; the lines shown win by force, but when the defender has a move to spare a loose piece is only a small edge, so confirm it is still loose after your move and after his reply. `[C8 L111, C8 L179, C8 L185]`

## Examples

### Example 1 · the moved piece is the loose one (schematic) `[C1 L17]`

```text
  Position:  White rook on d1; black knight on c6, nothing defending d5.
             Black plays 1...Nd5.
  Line:      2.Rxd5 wins a knight outright - nothing can recapture on d5.
  Idea:      The knight walked into the rook's file and nobody is covering it.
             The scan's first question answers itself.
  Source:    module part 1, schematic
```

### Example 2 · what the move stopped defending (schematic) `[C1 L17]`

```text
  Position:  Black knight on c6 was the only defender of the pawn on b4; the
             knight plays ...Nd4. White bishop on f1 covers b5/b4 diagonally.
  Line:      2.Bxb4 wins a pawn that was defended one move ago.
  Idea:      The knight is safe on d4 - the point is the pawn it left behind.
             This is the second question of the scan, and it is the one that
             wins games at every level.
  Source:    module part 1, schematic
```

### Example 3 · The knight goes to e5 `[C5 L51]`

```text
  Position:  White Rh5, Qd4, Nf3, Kc1, Rh1, pawns g5 a2 b2 c2 f2 g2. Black
             Ra8, Rf8, Kg8, Bc6, Qe6, Ne4, pawns a7 b7 c7 g7 d6 f5. White to
             move.
             FEN r4rk1/ppp3p1/2bpq3/5pPR/3Qn3/5N2/PPP2PP1/2K4R
  Line:      1.Ne5 dxe5 2.g6 Qxg6 3.Qc4+ and White won. The pawn push g6 is
             not good before the knight move.
  Idea:      The knight sacrifice takes the defender of g6 and of d6, and the
             queen check finishes the attack.
  Source:    "Alekhine v Mindeno", level 9 file, puzzle 319.
```

### Example 4 · The rook goes to g2 `[C5 L51]`

```text
  Position:  White Kf4, Nb3, Be3, Rb1, Rh1, pawns g4 h2. Black Re8, Kg8, Bg7,
             Ne5, Ra2, pawns h7 g6 f5 b4. Black to move.
             FEN 4r1k1/6bp/6p1/4np2/1p3KP1/1N2B3/r6P/1R5R
  Line:      1...Rg2 2.Rhg1 Bh6+ 3.g5 Bxg5 and Black wins. If 2.gxf5 then
             2...Rg4 mate.
  Idea:      The rook on g2 ties the h1 rook to the defence, and the bishop
             check wins on the dark squares.
  Source:    "Closing the net", level 9 file, puzzle 351.
```

### Example 5 · The rook takes on d8 `[C5 L89]`

```text
  Position:  White Rc8, Bh6, Qd4, Kh2, pawns d7 f4 h3 a2 g2. Black Rd8, Kg8,
             Qe7, Bf6, pawns a7 f7 h7 b6 g6. White to move.
             FEN 2Rr2k1/p2Pqp1p/1p3bpB/8/3Q1P2/7P/P5PK/8
  Line:      1.Rxd8+ Qxd8 2.Qxf6 Qxf6 3.Bg5 and the queen is trapped.
  Idea:      The rook takes the loose rook, and the bishop then shuts the queen
             in on the open board.
  Source:    "Powerful passed pawn", level 3 file, puzzle 120.
```

### Example 6 · The bishop goes to f6 `[C5 L89]`

```text
  Position:  White Bh5, Qh4, Nd3, Kg2, Be1, pawns a5 d5 c4 f4 b3 h3. Black
             Nf8, Kg8, Qc7, Bg7, Ne4, pawns b7 a6 d6 c5 f5. Black to move.
             FEN 5nk1/1pq3b1/p2p4/P1pP1p1B/2P1nP1Q/1P1N3P/6K1/4B3
  Line:      1...Bf6 2.Bxf7+ Qxf7 and the white queen has no square, so Black
             wins her.
  Idea:      The bishop takes the h4 to d8 diagonal, and the white queen is left
             with no safe square.
  Source:    "Even GMs blunder (Be1?)", level 3 file, puzzle 248.
```

### Example 7 · The queen takes on f8 `[C5 L124]`

```text
  Position:  White Bg5, Qf3, Rf2, Kg2, Rf1, pawns e5 g4 a2. Black Ra8, Kg8, Qe6,
             Nc4, Nd4, pawns a7 b7 g7 c6 g6. White to move.
             FEN r5k1/pp4p1/2p1q1p1/4P1B1/2nn2P1/5Q2/P4RK1/5R2
  Line:      1.Qf8+ Rxf8 2.Rxf8+ Kh7 3.Rh1 mate.
  Idea:      The queen gives herself up to pull the rook to f8, and the rooks
             then mate on the back rank.
  Source:    "Uhlmann v Smyslov", level 1 file, puzzle 515.
```

### Example 8 · The king takes on g7 `[C5 L124]`

```text
  Position:  White Nf7, Rg7, Qh4, Bd2, Rf1, Kg1, pawns a2 g2 h2. Black Ra8, Bc8,
             Rf8, Kh7, Nf6, Qh5, Nd4, pawns a7 b7 d5 e5. Black to move.
             FEN r1b2r2/pp3NRk/5n2/3pp2q/3n3Q/8/P2B2PP/5RK1
  Line:      1...Kxg7 2.Qxf6+ Kg8 3.Nh6+ Qxh6 4.Qxh6 Ne2+ 5.Kh1 Rxf1 mate.
  Idea:      The king takes the loose rook, and the knight fork on e2 then wins
             the first rank.
  Source:    "Never resign a won position (13)", level 3 file, puzzle 68.
```

### Example 9 · The knight goes to g5 `[C5 L125]`

```text
  Position:  White Qb3, Kh3, Bg2, pawn h4. Black Nf7, Qe5, Kf2, pawn f5. Black
             to move.
             FEN 8/5n2/8/4qp2/7P/1Q5K/5kB1/8
  Line:      1...Ng5+ 2.hxg5 Qh8 mate.
  Idea:      The knight gives himself up on g5 to take the h4 pawn, and the
             queen then mates on h8.
  Source:    "Dorfman v Tseshkovsky", level 1 file, puzzle 715.
```

### Example 10 · The queen takes on f2 `[C5 L125]`

```text
  Position:  White Na8, Be2, Bf2, Rc1, Qd1, Ne1, Rf1, Kh1, pawns a5 d5 b4 e4
             f3 g2. Black Bf8, Kg8, Bd7, Ne7, Rf6, Nh5, Qh4, pawns b7 d6 e5 f4
             h2. Black to move.
             FEN N4bk1/1p1bn3/3p1r2/P2Pp2n/1P2Pp1q/5P2/4BBPp/2RQNR1K
  Line:      1...Qxf2 2.Rxf2 Ng3+ 3.Kxh2 Rh6+ 4.Kg1 Rh1 mate.
  Idea:      The queen takes the f2 bishop and gives herself up, and the knight
             and rook then mate the bare king.
  Source:    "Friesen v Lomineischwili", level 1 file, puzzle 579.
```

### Example 11 · The knight goes to c4 `[C5 L126]`

```text
  Position:  White Nd4, Qe3, Kd2, Rb1, Rh1, pawns e4 g4 h4 f3 c2. Black Kg8,
             Bd7, Nf6, Ne5, Qb4, Rc3, pawns b7 e7 f7 h7 d6 g6. Black to move.
             FEN 6k1/1p1bpp1p/3p1np1/4n3/1q1NP1PP/2r1QP2/2PK4/1R5R
  Line:      1...Nc4+ 2.Kc1 Qa3+ 3.Kd1 Rxe3, and Black wins the queen.
  Idea:      The knight check on c4 pulls the king away, and the queen check
             then takes the white queen.
  Source:    "Sicilian Dragon combination", level 7 file, puzzle 173.
```

### Example 12 · The king goes to f7 `[C5 L126]`

```text
  Position:  White Ke8, Qf8, Ne7, Rg6, Ne3, Bh2, Re1, pawns b6 b4. Black Kd6,
             Bf6, Rf4, Ba2, Qc1, pawns d7 c6 e6 d4 h4. White to move.
             FEN 4KQ2/3pN3/1PpkpbR1/8/1P1p1r1p/4N3/b6B/2q1R3
  Line:      1.Kf7 and every black check is met by a knight: 1...e5+ 2.N7d5,
             1...Be5+ 2.N7f5, 1...Bxe7+ 2.Bxf4.
  Idea:      The king finds the one square where no check works, and the loose
             black pieces cannot answer the threats.
  Source:    "G. Guidelli", level 9 file, puzzle 452.
```

- Example 1 - Both Rooks Mate On H8 `[C5 L247]` is the same position and line as U015 Example 3 ([U015](../part-02/U015-ladder-mate.md)).
### Example 13 · The rook mates on f1 `[C5 L247]`

```text
  Position:  White Re7, Qc5, Rb3, Bf1, Kg1, pawns c4 e4 a2 h2. Black Rd8, Kg8,
             Qf3, Rd2, pawns h7 g6. Black to move.
             FEN 3r2k1/4R2p/6p1/2Q5/2P1P3/1R3q2/P2r3P/5BK1
  Line:      1...Rg2+ 2.Bxg2 Rd1+ 3.Bf1 Rxf1 mate.
  Idea:      The rook sacrifice pulls the bishop to g2. The second rook
             takes the first rank, and the bishop must block before mate.
  Source:    "Smaller forces overcome", level 3 file, puzzle 283.
```

### Example 14 · The knight mates on h6 `[C5 L248]`

```text
  Position:  White Kc1, Qe2, Rg8, Bg5, Ng4, pawns a2 b2 d5. Black Kf7, Qf5,
             Ra8, Bf6, Nd7, pawns a5 d6 c7. White to move.
             FEN r5R1/2pn1k2/3p1b2/p2P1qB1/6N1/8/PP2Q3/2K5 w
  Line:      1.Nh6 mate.
  Idea:      The knight mates on h6. The bishop on g5 and the queen on e2
             cover the king's squares, and his own pieces block the rest.
  Source:    Kramnik v Nakamura, Zurich 2014, 1-0. Moves replayed.
```

### Example 15 · The knight mates on c7 `[C5 L248]`

```text
  Position:  White Ke1, Qa5, Bf1, Bg5, Nd5, pawns a2 b2 g2 e4 h4. Black
             Ke8, Rc8, Rh8, Bd7, Bf8, Nh1, pawns e5 d6 a7 f7 g7 h7. White
             to move.
             FEN 2r1kb1r/p2b1ppp/3p4/Q2Np1B1/4P2P/8/PP4P1/4KB1n
  Line:      1.Qd8+ Rxd8 2.Nc7 mate.
  Idea:      The queen sacrifice pulls the rook off the eighth rank. The
             knight mates on c7, and the bishop on g5 guards the escape.
  Source:    "Ganguly v Venkatesh", level 5 file, puzzle 609.
```

### Example 16 · The queen mates on e1 `[C5 L256]`

```text
  Position:  White Kg1, Qc2, Bd1, Be1, pawns g2 h2 c3 c4 d5. Black Kf8,
             Qe4, Nf4, pawns a5 c5 e5 g5 b6 h6 g7. Black to move.
             FEN 5k2/6p1/1p5p/p1pPp1p1/2P1qn2/2P5/2Q3PP/3BB1K1
  Line:      1...Qxe1 mate.
  Idea:      The queen takes the bishop and mates along the first rank. His
             own pieces block the king's squares, and the knight on f4
             takes g2.
  Source:    Spassky v Fischer, Reykjavik 1972, 0-1. Moves replayed.
```

### Example 17 · The queen mates on e6 `[C5 L256]`

```text
  Position:  White Kc1, Qh3, Re1, Be5, Ng7, pawns a2 b2 f2 g2 c4 d4 g6.
             Black Ke7, Qd8, Ra8, Rg8, Bf8, Nb4, pawns a4 c6 h6 b7. White
             to move.
             FEN r2q1br1/1p2k1N1/2p3Pp/4B3/pnPP4/7Q/PP3PP1/2K1R3
  Line:      1.Qe6 mate.
  Idea:      The queen mates beside the king. The bishop on e5 and the pawn
             on g6 take his squares, and his own pieces block the rest.
  Source:    Beliavsky v Larsen, 1981, 1-0. Moves replayed.
```

### Example 18 · The queen that guarded a bishop `[C7 L8]`

```text
  Position:  A middlegame with a black bishop on b7 that nobody defends. Black
             moves the queen to c6 to defend it.
  Line:      The queen on c6 now stands on the same diagonal as a white bishop
             on g2, and a white knight can reach d4 with a check. The defender
             became the second target.
  Idea:      Repairing one loose piece can create a worse one. Look at the
             whole line, not only at the piece you saved.
  Source:    schematic.
```

### Example 19 · The fork list `[C7 L8]`

```text
  Position:  White has a knight on e5 and a black queen on d7 and a black rook
             on c8. Both stand on dark squares, the color of the knight's
             square.
  Line:      White moves the knight to d7 with a check, the king steps aside,
             and the knight takes on c8. One move, two pieces, because both
             stood on the color of the knight.
  Idea:      Loose pieces on one color are a list. The knight reads the list
             faster than any calculation.
  Source:    schematic.
```

### Example 20 · The loose knight and the open d-file `[C7 L8]`

```text
  Position:  Reti against Tartakower, Vienna 1910. White has castled long, the
             d-file is open and black takes the knight on e4.
  Line:      1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Qd3 e5 6.dxe5 Qa5+
             7.Bd2 Qxe5 8.0-0-0 Nxe4 9.Qd8+ Kxd8 10.Bg5+. Black took a knight
             that was defended and left his own king in the middle of the
             board.
  Idea:      The loose piece of the opponent is not the knight on e4. It is the
             king, which has no defender at all.
  Source:    found. Move order checked on 365chess.com (game 2636005) and on
             chesshistory.com/winter/extra/retitartakower.html.
```

### Example 21 · Two squares from the knight `[C7 L8]`

```text
  Position:  A middlegame with a black knight on c5 and a white bishop that can
             reach a3, b4 or d4.
  Line:      White plays the bishop to a3. The knight jumps to b3 or e4 and the
             bishop still watches it from two squares away, so the knight can
             never jump on the bishop.
  Idea:      Distance two is the safe distance. It controls the knight and it
             keeps the bishop out of reach.
  Source:    schematic.
```

### Example 22 · The defender becomes the target `[C7 L16]`

```text
  Position:  An endgame with a black bishop on b7 that no piece defends. Black
             moves his queen to c6 to guard it, and the queen now stands on the
             c6-h1 diagonal.
  Line:      White plays the queen to g5, threatening mate on g7 and looking
             down the diagonal. Black must answer the mate, and the bishop on
             b7 falls on the next move.
  Idea:      Hit the defender and his duty at the same time. The piece that
             repairs one weakness makes a new one.
  Source:    schematic.
```

### Example 23 · Quiet improvement becomes an attack `[C7 L16]`

```text
  Position:  A middlegame with no tactic in sight. White has a rook on a1 and a
             queen on d2.
  Line:      White plays the rook to e1, then the queen to f4, then the knight
             to g5. Three quiet moves later there are three attackers on f7 and
             one defender.
  Idea:      The attack is the reward of the improvement, not a separate plan.
  Source:    schematic.
```

### Example 24 · The defender becomes the loose piece `[C7 L16]`

```text
  Position:  An endgame with a black bishop on b7 that no piece defends. Black
             moves the queen to c6 to guard it.
  Line:      The queen on c6 stands on the same diagonal as the white bishop on
             g2 and can be hit by a knight from d4 with a check. Black has
             repaired one weakness and made a bigger one.
  Idea:      Look at the defender and at the line it now stands on. The piece
             that defends is the next target.
  Source:    schematic.
```

### Example 25 · Verify before the last capture `[C7 L16]`

```text
  Position:  A winning position where white can take the last black rook with
             the queen, and the black king stands two squares away.
  Line:      White checks the list of black forcing moves: one check by the
             king, no captures. The capture is safe, and the game ends on the
             next move.
  Idea:      The last capture of a game deserves the same check as the first
             one.
  Source:    schematic.
```

### Example 26 · twenty forcing moves for one knight `[C2 L27]`

```text
  Position:  1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Be2 e5
             7.Nb3 Be7 8.0-0 0-0 9.f4 b5 10.Bf3 Bb7 11.fxe5 dxe5
             12.Qxd8 Rxd8 13.Na5 Bc8 14.Nd5 Nxd5 15.exd5 Bc5+ 16.Kh1
             Bb6 17.Bd2 Bf5 18.c4 Bd3 19.Rfe1 Nd7 20.Rac1? Re8 21.b3
             e4 22.Be2 Bf2 23.Rf1 e3 24.Bxd3 exd2 25.Rcd1 Re1 26.Rxd2
             Rxf1+ 27.Bxf1 Be1! 28.Rd1 Bxa5 29.cxb5 axb5 30.Bxb5 Rd8
             31.d6 Kf8 32.g3 Nf6 33.d7 Ke7 34.a3 Nxd7 35.b4 Ne5
             36.Rxd8 Bxd8 37.a4 Kd6.
  Line:      38.a5 Nc6 39.Bc4 f5 40.a6 Bb6 41.b5 Nd4 42.Bd3 g5
             43.Kg2 h6 44.Kf1 Kd5 45.Kg2 Bc5 46.Kh1 Bb6 47.Kg2 Ke5
             48.Bf1 Ke4 49.h4 g4 50.Bc4 Bc5 51.Bf1 Nc2 52.Be2 Ne3+
             53.Kg1 Bb6 54.Kh1 f4 55.gxf4 Kxf4 (0-1).
  Idea:      The a5 knight was unprotected from move 13 and lost on move
             28; the e-pawn did all the forcing (L27 p.2, p.6).
  Source:    Leonid Yurtaev v Carlsen, Aeroflot Open 2004, round 2
             (0-1, Carlsen was Black)
```

### Example 27 · the pawn that could not be taken `[C2 L27]`

```text
  Position:  1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.0-0 Nxe4 6.d4 b5
             7.Bb3 d5 8.dxe5 Be6 9.Nbd2 Bc5 10.c3 0-0 11.Bc2 Bf5
             12.Nb3 Bg6 13.Nfd4 Bxd4 14.cxd4 a5 15.Be3 a4 16.Nd2 f6
             17.exf6 Qxf6 18.Rc1 Rae8 19.Nxe4 Bxe4 20.Bxe4 Rxe4
             21.Qd3 Kh8 22.f3 Re6 23.Bf2 Qf4 24.Rfd1 Rb8 25.Rc5 Nb4
             26.Rxb5! c6.
  Line:      27.Qf5! cxb5 (27...Qxf5 28.Rxb8+ Re8 29.Rxe8+ Qf8
             30.Rxf8 mate) 28.Qxf4 (1-0; 27...Qd6 28.Rxb8+ Qxb8
             29.Qxe6).
  Idea:      The b5 pawn was defended by the rook on b8 and by nothing
             else, so Qf5 attacked the defender and the back rank at once
             (L27 p.13).
  Source:    Carlsen v Laurent Fressinet, Cap d'Agde 2006, round 2.1
             (1-0)
```

### Example 28 · The rook on h7 `[C8 L111]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The rook takes the loose pawn in front of the king, and the pieces
             are given to drag the king out. The pawn mates at the end.
  Source:    Resource file, puzzle 1741, Rombaldoni-Barillaro 2008; first used
             in L76. FEN and line checked with python-chess; mate confirmed.
```

### Example 29 · The queen on f7 `[C8 L111]`

```text
  Position:  White: Kg1, Qd5, Ra1, Re4, Bc4, pawns a2, b2, f2, g2, h2. Black:
             Kg8, Qg5, Ra8, Rf8, Bc8, Nf5, pawns a7, b7, d6, f7, g7, h7.
             White to move.
  Line:      1.Qxf7+ Rxf7 2.Re8#. The queen is given on f7, the rook takes
             her, and the rook mates on e8.
  Idea:      The queen takes the loose pawn on f7, and the recapture pulls the
             rook off the back rank. The loose piece was the entry.
  Source:    Resource file, puzzle 10555, Euwe-Van Mindeno 1927; first used in
             L52. FEN and line checked with python-chess; mate confirmed.
```

### Example 30 · The bishop on d6 `[C8 L179]`

```text
  Position:  White: Kg1, Qh7, Rb1, Re1, Bf4, Ng5, pawns a3, c3, d4, f2, g2.
             Black: Kf8, Qc4, Ra8, Rd8, Bf6, Bc8, pawns a7, b7, f5, f7, g6.
             White to move.
  Line:      1.Bd6+ Rxd6 2.Qh6+ Bg7 3.Nh7+ Kg8 4.Re8+ Bf8 5.Rxf8#. The bishop
             checks on d6 and is taken, and the mate comes on f8.
  Idea:      The check makes the black pieces loose one after another, and the
             mate takes the last one. The free pieces are taken with check.
  Source:    Resource file, puzzle 14379, Filip-Sliwa 1954; first used in L73.
             FEN and line checked with python-chess; mate confirmed.
```

### Example 31 · The rook on f1 `[C8 L179]`

```text
  Position:  White: Kh1, Qh4, Rc1, Bh5, Ng6, pawns a2, c5, d6, g2, h2. Black:
             Kd8, Qb2, Ra8, Bf6, Bc8, Na6, pawns a7, b7, d7, e4, e6. White to
             move.
  Line:      1.Rf1 Nc7 2.Rxf6 Qc1+ 3.Rf1+ Qg5 4.Qxg5+ Ke8 5.Qe7#. The rook
             goes to f1, the knight moves, and the queen mates on e7.
  Idea:      The quiet rook move attacks a loose piece, and the queen mates on
             e7 when the checks are answered. The loose piece is the reason.
  Source:    Resource file, puzzle 14155, Gormally-Zeidler 1999; first used in
             L82. FEN and line checked with python-chess; mate confirmed.
```

### Example 32 · The queen on h2 `[C8 L185]`

```text
  Position:  White: Kc1, Qh7, Rf1, Nc3, Nd4, pawns a2, b2, c2, g4. Black: Ke5,
             Qd8, Rc4, Re8, Bd7, pawns a7, b7, d6, e6, f7, g6. White to move.
  Line:      1.Qh2+ Kxd4 2.Qxd6+ Ke3 3.Qd3#. The queen checks on h2, the king
             takes the knight, and the queen mates on d3.
  Idea:      The loose knight on d4 is the bait, and the win comes from the
             pawn on d6. The king is walked to d3.
  Source:    Resource file, puzzle 1389, Adorjan-Ostojic 1974; first used in
             L56. FEN and line checked with python-chess; mate confirmed.
```

### Example 33 · The rook on h7 `[C8 L185]`

```text
  Position:  White: Kg1, Qe3, Re1, Rh3, Bc2, Bf6, pawns a2, b2, c4, e5, f2,
             g4, h2. Black: Kg8, Qc7, Rd7, Re8, Bf8, Ne7, pawns a7, b7, c6,
             e6, f7, g6, h7. White to move.
  Line:      1.Rxh7 Kxh7 2.Qh3+ Bh6 3.Qxh6+ Kxh6 4.Re3 Qxe5 5.Rh3+ Qh5
             6.Rxh5+ gxh5 7.g5#. The rook takes on h7, and the pawn mates on
             g5.
  Idea:      The loose pieces around the king are the targets, and each check
             takes one. The pawn mates.
  Source:    Resource file, puzzle 6695, Neiman-Miles 1975; first used in L76.
             FEN and line checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C1 L17]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the "captures and exchanges" module, part 1: recognising undefended pieces. Sent 2026-12-07. Also: "Chess Mastery Manual: 400 to 3000 Elo", sent 2026-12-07.
- `[C5 L51]` Lecture on loose pieces, 12/9/2026. The examples are level 9 puzzles; the lecture's game is not in the files.
- `[C5 L89]` Lecture on hanging pieces, 12/9/2026. The examples are level 3 puzzles; the lecture's game is not in the files.
- `[C5 L124]` Lecture on the unprotected piece, 12/9/2026. The examples are level 1 puzzles; the lecture's games are not in the files.
- `[C5 L125]` Lecture on making his piece hanging, 12/9/2026. The examples are level 1 puzzles; the lecture's game is not in the files.
- `[C5 L126]` Lecture on loose pieces in unexpected places, 12/9/2026. The examples are level 7 and level 9 puzzles; the lecture's games are not in the files.
- `[C5 L247]` Lecture on loose and unprotected pieces, 12/9/2026. The first example is Rubinstein against Berger, Carlsbad 1907. The second is a level 3 puzzle.
- `[C5 L248]` Lecture on pieces that are guarded, but not well enough, 12/9/2026. The first example is Kramnik against Nakamura, 2014. The second is a level 5 puzzle.
- `[C5 L256]` Lecture on undefended pieces that a forcing move creates, 12/9/2026. The examples are Spassky against Fischer, 1972, and Beliavsky against Larsen, 1981.
- `[C7 L8]` The block from 4:02:45 to 4:44:47. The rule is the second room-two objective. The examples are constructed positions.
- `[C7 L16]` The last block, 8:51:25 to the end of the video, including the game that crossed 2200. The rule is the same room-two objective met again at a higher rating. The examples are constructed.
- `[C2 L27]` The games named in the examples below; move orders follow the published score.
- `[C8 L111]` Transcript: the lecture on the unprotected rook and the check on b8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1741, first used in L76. Example 2 repeats puzzle 10555, first used in L52.
- `[C8 L179]` Transcript: the lecture on the rook capture on e8 and the queen check on f6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 14379, first used in L73. Example 2 repeats puzzle 14155, first used in L82.
- `[C8 L185]` Transcript: the lecture on the unprotected bishop on d2 and the queen check on e8, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 1389, first used in L56. Example 2 repeats puzzle 6695, first used in L76.

