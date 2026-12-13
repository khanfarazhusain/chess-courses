# U025 · Forcing moves: checks, captures and threats

*Part 3: Material, safety and forcing moves*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *fork* → [U028](../part-04/U028-fork.md); *pin* → [U030](../part-04/U030-pin.md); *double check* → [U037](../part-04/U037-discovered-check.md); *deflection* → [U040](../part-04/U040-deflection.md); *quiet move* → [U054](../part-04/U054-quiet-move.md); *escape square* → [U059](../part-05/U059-mating-net.md); *lock* → [U128](../part-07/U128-lock-king.md); *downside* → [U129](../part-07/U129-downsides.md); *bishop pair* → [U144](../part-08/U144-bishop-pair.md); *seventh rank* → [U149](../part-08/U149-seventh-rank.md); *blockade* → [U168](../part-09/U168-passed-pawns.md); *passed pawn* → [U168](../part-09/U168-passed-pawns.md); *key square* → [U209](../part-12/U209-key-squares.md).

**Merges 9 source lessons:** C5 L14 *Why Forcing Moves Come First*; C5 L42 *Tips For Prioritising Forcing Moves*; C5 L56 *Forcing Moves And Sacrifices*; C5 L64 *Do Not Force For Forcing'S Sake*; C3 L2 *Checks, Captures And Threats*; C3 L5 *Legal, Forcing And Sound*; C6 L126 *Take On F8, Not On A7*; C8 L10 *Prioritize The Forcing Move*; C8 L75 *The Check Sets Up The Sacrifice*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## What a forcing move is, and the order to look at them

1. A move is forcing when the opponent must answer it before anything else, and only three kinds qualify: a check, a capture, and a threat that loses material or mates if ignored ("major threats" is wider than attacks: mate in one or two, and an attack on the queen, which must move and often loses a square or tempo). A forcing move limits his replies, while a quiet move leaves him free to be resourceful, and that freedom is the risk. A check is the strongest because he must answer it and nothing cuts his replies more: by law the king moves, a piece blocks or the checker is taken, so count those three replies before calling it good; if more than one is playable it is a question and the forcing move you want is elsewhere; a double check is stronger still, since he can neither block nor take and the king must move, so when a check can be blocked or taken, look for the double check. A capture comes second: it wins material if ignored and changes the squares his pieces control, but it is forcing only when the recapture is bad, so count the material left after the recapture, not what the capture wins. A threat is forcing when every reply loses the same amount; a threat with one good answer is a question, not a forcing move. A mate threat ranks with the captures and limits him more than a fork; Dan Heisman's order in Novice Nook puts mate threats before captures (checks, mate threats, captures, other threats), and a plain fork in a quiet position is often a waste of time because it leaves him many answers, so when you find a fork ask whether a mate threat does more. Look for the three in order, then choose: before any quiet move list your checks (write them all down first, even the foolish and outrageous ones, which train your eye so you see such lines at once later), then captures, then threats, and play from the list, not from the pattern you saw first; a check you never listed is a move you never considered, and the list costs under a minute. The list is shorter than the position (checks, queen attacks and captures cover most winning moves), but the survey comes first: his faults tell you which forcing moves are worth the time: note split pawns, whose gaps are attacking squares (structure tells you where the attack goes; split pawns leave more squares than a solid chain), and his loose or central queen (look for a rook move that hits her; attack the queen before the king when the king is safe), then choose the forcing move that removes a guard or takes a square (when a piece guards two squares, attack both: a deflection then a fork is one combination). Your own pin is a downside too: check what your move unguards and do not push a pinned pawn without reason. The defender must have no time to repair: count his checks and defensive moves before you commit. Two checks one square apart are not equal: prefer the one leaving fewer legal replies, counting them rather than trusting the more violent one, and when a capture and a check both exist compare his legal replies after each, not the material. Play each forcing line and count his replies; before the second forcing move count material and his replies at the end of the sequence, and if that is worse than now, stop; if a line needs one more move, name the quiet move that supplies it. When the checks run out go to the captures, then the threats; when nothing forcing wins, improve your worst piece. A win is a win: with many checks take the shortest win, not the beautiful one, and say the threat in one sentence (mate in one, mate in two, or the queen). Watch the clock: a long list costs time, so keep it short in a fast game. Limits: the order is a way to spend time and a guide, not a proof or a law: a quiet move can win when every check fails, so leave the list and look again when the forcing moves are empty (a filter, not the whole search); forcing is a property of the reply, not the move: a check handing him his only escape square is weaker than a quiet threat and a capture opening a file for his rook spends the tempo it won; in the second game the capture-check makes the queen take and the next check leaves exactly one legal reply, 32.Ke2, into the square the queen just vacated. `[C5 L14, C5 L42, C3 L2, C8 L10]`

## Forcing is not sound: the count, the quiet move and the cost

2. Legality is the floor: a move is a candidate because the rules allow it; whether it is sound is a separate question with a separate test. Forcing is not sound: a check, capture or threat narrows his replies without making any of them bad, so its forcing nature says nothing about its result. Every candidate has one reply that matters, his most forcing answer, to check before the likely one; before a check ask what the reply captures and what the board looks like after, since a check is a move, not an argument. A working tactic has a count, material or mate at the end of the sequence; without one it is a hope, and when the pattern is familiar still count, because the pattern names the candidate and the count is the proof. When the count comes out level the move is a trade, judged by the position it leaves. The quiet move is also a candidate and often the missing ingredient: a move that neither checks nor captures can be the tactic by taking a defender or a square, caging the king or preparing the winning check (a quiet move taking the king's squares is a forcing idea too; forcing and strong are different measures), so when every forcing move fails, look for the quiet move in the same position before giving up the idea. A forcing move also has a cost: it releases tension and can help him finish developing, and a trade can give him the bishop pair (do not trade bishop for knight without reason, and not when it helps his pair). Awareness is not a move: calculate the forcing moves to know the position, but you need not play them; list them, ask what each gives him, and if the answer is a better position keep it in reserve and improve your worst piece with a quiet move. Keep the tension when he has no weakness (when his position is sound improve your pieces; when it is tense let him move first; when he is short of time keep it), because forcing moves are for the moment of his mistake: strike when he makes a real weakness. A series of small trades usually ends in a draw, and patience needs a plan: say what you will do while you wait. Calculation is a tool, not the whole game: build the position first and let the combination be the last step; with a better position improve a piece rather than force. Match the opening to your state: tired, play solid pawn-based systems and a simple structure; sharp, open tactical positions. When winning keep it simple and add no risk for beauty; when losing make it complex and force him to calculate. Limits: the test must be run honestly in both directions in the position in front of you: the lecture's bishop move wins because the queen is dragged off the blockade of the e6 pawn, while the same bishop on a3 without that pawn is a bad square and a lost tempo (the reason transfers, the square does not); waiting has a limit, and if his position improves each move the forcing move is right even at a cost; and a player who seeks a combination every move stops building, over-forcing in a quiet position gives targets, the climb comes first and the knockout when the advantage exists, and in a level position the slow improving move is often strongest. `[C3 L5, C5 L64, C8 L10]`

## The sacrifice with a job (course 5, lecture 56)

3. Forcing moves and sacrifices are the common pair in most combinations. A sacrifice that also forces costs him a move: he must answer while your other pieces go to work, and without it the attack is slow, since normal moves let him bring a defender to the key square. The sacrifice must have a job: open a line, remove a guard or take a square; flash alone wins nothing and a sacrifice with no job is a blunder, so ask what it opens. Often a pawn is enough, opening a file or diagonal for the heavy pieces (when a pawn blocks your bishop, give the pawn; when the h-file is closed, open it with a sacrifice; when two rooks can join, one may be given). Method: find the square where his king is weakest, name the piece guarding it and the line you must open, give the cheapest piece that opens it with a threat, and continue with checks to mate: the pay-off comes in checks, every following move a check (count them after the sacrifice), and the last move is often the quiet one, the mate arriving after the checks took every square (when the checks run out, look for the quiet mate). Limit: a sacrifice that works only if he blunders is not a combination: check his best reply first. `[C5 L56]`

## A check as preparation: name the king's square (course 8, lecture 75)

4. Three checks were listed and two dropped at once because nothing followed (drop a check that gains nothing). The queen check on c2 was kept: it forced the king to a1, a corner square with one file and one rank and few exits; from there the rook capture on a3 became a check, the pawn had to take and opened the a-file (a pawn that must take opens a line), and the queen mated on a2. The first check was the step that made the sacrifice possible: a check can be a preparation whose value is the square the king goes to, so play it, name the king's square after every check, find the forcing move the new square allows, count the replies, mate on the opened line (with the king on one square, mate there) and compare with the other checks. Limit: a check driving the king to a corner can also give it a safe square, and then the sacrifice is a loss; the line shown is a forced mate. `[C8 L75]`

## Forcing moves that must each be best: two rooks for the queen (course 6, lecture 126)

5. 9.Nxe4 was a mistake; 9.Qb3 kept a small edge. 9...dxe4 10.Rxc7 Bc8 11.Bb5 pressed d7 and left Black uncomfortable; 11...exf3 was an inaccuracy, while 11...Qd8 broke the pin and attacked the rook with Black the exchange up. 12.Qxf3 hit the rook and 12...Qd6 was the big mistake (12...Qd8 kept the balance). 13.Qc6 is the forcing move, working because the queen hits a8 and d7 at once (use it when his queen can be pinned on the seventh): 13...Qb4 14.Qxa8 Ba6 hits queen and bishop, and 15.Qxf8+ Nxf8 gives two rooks for the queen with a solid structure, two rooks being worth more here. Take on f8, not a7 (18.Qxf8+ was stronger than 18.Qxa7, which allows 18...Qxb5); then Bxa6 Rxa7 Bc4 and h4 leave White winning: keep the rook on the seventh, use the bishop pair on the long diagonal, push the passed pawn when his pieces are tied and his king cannot reach it, and Black resigned when it reached e6. Check your forcing moves before you take a quiet one. Limit: forcing moves are strong only while each is the best move: if the queen goes to a7 for the second rook, his queen reaches b5 with mate threats and the game turns. `[C6 L126]`

## Examples

### Example 1 · The rook lands on e7 `[C5 L14]`

```text
  Position:  White Kg1, Qf3, Ra1, Re6, Bc1, Ng5, pawns a2 b2 c2 f2 g4 h2.
             Black Kg8, Qd7, Ra8, Rh8, Bf8, Nc6, pawns a7 b7 c7 d4 g7 h7.
             White to move.
             FEN r4bkr/pppq2pp/2n1R3/6N1/2pp2P1/5Q2/PPP2P1P/R1B3K1
  Line:      1.Re7 Qxe7 (1...Nxe7 2.Qf7 mate) (1...Ne5 2.Rxe5) 2.Qd5+
             Qf7 3.Qxf7 mate.
  Idea:      The rook move is a capture and a threat at once, so every reply
             loses.
  Source:    "One-move finish 9", level 5 file, puzzle 111.
```

### Example 2 · Checks to the end `[C5 L14]`

```text
  Position:  White Kb1, Qe1, Rg1, Rh1, Bd3, Nc1, pawns g6 e4 b3 a2 c2 f2.
             Black Kg8, Qa3, Rd8, Rc7, Bf8, Ne6, pawns f7 g7 a6 b5 c3. White
             to move.
             FEN 3r1bk1/2r2pp1/p3n1P1/1p6/4P3/qPpB4/P1P2P2/1KN1Q1RR
  Line:      1.Rh8+ Kxh8 2.Rh1+ Kg8 3.Rh8+ Kxh8 4.Qh1+ Kg8 5.Qh7 mate.
  Idea:      Every move is a check, so Black never gets the move his own
             attack needs.
  Source:    "Both kings in danger", level 5 file, puzzle 84.
```

### Example 3 · The b5 pawn goes `[C5 L42]`

```text
  Position:  White Kc1, Qe2, Rb3, Rd1, Nd4, pawns h4 a2 b2 c2 f2 g2. Black
             Ka7, Qb6, Ra8, Rh8, Nd5, pawns f7 g7 a6 e6 h6 b5. White to move.
             FEN r6r/k4pp1/pq2p2p/1p1n4/3N3P/1R6/PPP1QPP1/2KR4
  Line:      1.Nxb5 axb5 2.Rxb5 Qc6 3.Rdxd5 exd5 4.Qe7+ Ka6 5.Rb3 and
             White wins.
  Idea:      Each capture removes a guard, and the last check brings the
             queen into the attack.
  Source:    "Topalov breakthrough", level 9 file, puzzle 148.
```

### Example 4 · The bishop goes first `[C5 L42]`

```text
  Position:  White Kg1, Qf3, Rc2, Rc1, Be5, pawns a5 b3 d3 g2 h2. Black Kb5,
             Qd7, Rc8, Rg8, Bh6, pawns h7 a6 c5 b4 d4. White to move.
             FEN 2r3r1/3q3p/p6b/Pkp1B3/1p1p4/1P1P1Q2/2R3PP/2R3K1
  Line:      1.Bc7 Qxc7 2.Rxc5+ Qxc5 3.Qb7+ Kxa5 4.Ra1 mate. If 1...Rxc7
             then 2.Qb7+ wins as well.
  Idea:      The bishop removes the guard on c5, and the rooks open the a-file
             for the queen.
  Source:    "Problem-like Tarrasch finish", level 9 file, puzzle 55.
```

### Example 5 · The queen takes on h7 `[C5 L56]`

```text
  Position:  White Qh6, Bd3, Nf3, Rg3, Rg1, Kh1, pawns g7 f5 a2 f2 h2. Black
             Rd8, Kg8, Rf7, Bb6, Qd6, Na5, pawns a7 h7 c5 e5 b4. White to
             move.
             FEN 3r2k1/p4rPp/1b1q3Q/n1p1pP2/1p6/3B1NR1/P4P1P/6RK
  Line:      1.Qxh7+ Kxh7 2.f6+ Kg8 3.Bh7+ Kxh7 4.Rh3+ Kg8 5.Rh8 mate.
  Idea:      The queen sacrifice removes the h7 pawn, and each following move is
             a check that opens the file for the rooks.
  Source:    "Must be a quick finish here?", level 7 file, puzzle 41.
```

### Example 6 · The rook takes on g7 `[C5 L56]`

```text
  Position:  White Bf6, Rg6, Bf3, Qe1, Kh1, pawns d5 f5 a4 c4 g4 b3. Black
             Bc8, Rf8, Rb7, Qc7, Kf7, Ng5, pawns d6 a5 c5 b4 f4. White to
             move.
             FEN 2b2r2/1rq2k2/3p1BR1/p1pP1Pn1/PpP2pP1/1P3B2/8/4Q2K
  Line:      1.Rg7+ Kxf6 2.Qa1 mate.
  Idea:      The rook sacrifice takes the g7 pawn and the king must take on f6,
             and the bishop on f3 then opens the a1 to h8 diagonal.
  Source:    "Long diagonals", level 7 file, puzzle 106.
```

### Example 7 · The knight goes to f5 `[C5 L64]`

```text
  Position:  White Qc7, Rd7, Ng3, Kg1, pawns a4 c4 b3. Black Qa8, Re8, Nf8,
             Kh8, Ng2, pawns a6 b6 e6 f6. White to move.
             FEN q3rn1k/2QR4/pp2pp2/8/P1P5/1P4N1/6n1/6K1
  Line:      1.Nf5 and Black resigned, because 1...exf5 and 1...Nxd7 both
             lose to 2.Qh2+.
  Idea:      The knight moves to f5 to make a mate threat, and it is not a
             capture; the quiet threat wins.
  Source:    "One-move finish (3)", level 5 file, puzzle 189.
```

### Example 8 · The queen goes to e2 `[C5 L64]`

```text
  Position:  White Ne5, Ra1, Nb1, Bc1, Qd1, Ke1, Bf1, Rh1, pawns a2 b2 c2 d2
             e2 f2 g2 h2. Black Ne4, Ra8, Nb8, Bc8, Qd8, Ke8, Bf8, Rh8,
             pawns a7 b7 c7 d7 e7 f7 g7 h7. White to move.
             FEN rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R
  Line:      1.Qe2 and the knight on e4 is pinned. If 1...Nf6 then 2.Nc6+
             wins the queen; every other black move loses at least a pawn.
  Idea:      No check and no capture: the quiet queen move pins the knight, and
             the pinned knight has no good square.
  Source:    "Early mistake in Petroff opening", level 5 file, puzzle 35.
```

### Example 9 · the quiet threat `[C3 L2]`

```text
  Position:  Bernstein v Capablanca, Moscow 1914, after 29.Rxc3. White: Kg1,
             Qe2, Rc3, pawns a2, e3, f2, g2, h2. Black: Kg8, Qb6, Rd8,
             pawns a7, f7, g7, h7. Black to move; material is level and the
             White king has no flight square.
  Line:      29...Qb2 attacks the rook on c3 and threatens mate on the first
             rank. 30.Qxb2 Rd1 mate. 30.Rc2 Qb1+ 31.Qf1 Qxc2 wins the rook.
             30.Qe1 Qxc3 wins the rook. White resigned without playing any
             of the three.
  Idea:      A threat forces when every answer loses the same piece; the move
             is chosen by counting the replies, not by its look.
  Source:    Bernstein v Capablanca, Moscow 1914, 0-1
```

### Example 10 · two checks, one square `[C3 L2]`

```text
  Position:  Korchnoi v Fischer, Herceg Novi blitz 1970, after 30.Kf2.
             Black: Kg8, Qd8, Ra8, Rg6, Bg7, Bh3, Nf6, pawns a7, c5, d6,
             e5, f4. White: Kf2, Qe2, Rb1, Rd3, Be1, Bf3, Nb3, Nc3, pawns
             a5, c4, d5, e4. Black to move, with three checks available.
  Line:      30...Ng4+ 31.Bxg4 (31.Kg1 leaves the knight on g4, hitting f2
             and e3) Bxg4, and White resigned. The other check is the
             capture 30...Nxe4+, which wins a pawn: 31.Qxe4 Qh4+ 32.Ke2,
             the only legal move, into the square White's queen had been
             standing on.
  Idea:      A check is worth the squares it takes away. Ng4+ leaves the
             queen on e2, blocking the king's flight; the capture-check
             moves that same queen off e2 and hands the king the square.
  Source:    Korchnoi v Fischer, Herceg Novi blitz 1970, 0-1
```

### Example 11 · a quiet move with a count `[C3 L5]`

```text
  Position:  Botvinnik v Capablanca, AVRO tournament 1938, after 29...Qe7.
             White: Kg1, Qe5, Bb2, Ng3, pawns c3, d4, e6, g2, h2. Black:
             Kg7, Qe7, Nb3, Nf6, pawns a7, b6, c4, d5, g6, h7. White to
             move, with a pawn on e6 that Black's queen is holding back.
  Line:      30.Ba3 Qxa3 31.Nh5+ gxh5 32.Qg5+ Kf8 33.Qxf6+ Kg8 34.e7, and
             the pawn decides. The knight on f6 cannot take the knight on
             h5: the white queen on e5 pins it to the king on g7. Black
             resigned at 41.Kh5, out of checks. 30.Ba3 neither checks nor
             captures; its work is done by the square the queen leaves.
  Idea:      The move that looks like the tactic is a bishop going to the
             edge; the count, not the shape of the move, says it wins.
  Source:    Botvinnik v Capablanca, AVRO 1938, 1-0
```

### Example 12 · a check that loses `[C3 L5]`

```text
  Position:  Constructed. White: Kg1, Qe5, Rd1, pawns f2, g2, h2. Black:
             Kg8, Qf6, Rd8, pawns f7, g7, h7. White to move; the queen on
             e5 is on the same file as the rook on d8's rank, and the king
             on g8 is two squares away.
  Line:      1.Qe8+ Rxe8. The check is legal, the king really is attacked,
             and the only reply takes the queen. White is then eight points
             against seventeen with a rook each and no attack.
  Idea:      The most forcing move on the board is the worst move on the
             board; nothing about being a check made it sound.
  Source:    constructed
```

### Example 13 · the pawn on f8 `[C6 L126]`

```text
  Position:  Botvinnik-Stoltz, Stockholm-Leningrad 1926, round 2, after
             15.Qxf3. White has the king on g1, the queen on f3, the rooks on
             c7 and f1, the bishop on b5, and pawns on a2, b2, d4, e3, f2, g2
             and h2. Black has the king on g8, the queen on e7, the rooks on
             a8 and f8, the bishop on c8, the knight on d7, and pawns on a7,
             b6, f7, g7 and h7. Black to move.
  Line:      15...Qd6 16.Qc6 Qb4 17.Qxa8 Ba6 18.Qxf8+ Nxf8.
  Idea:      14...Qd6 was the big mistake. 15.Qc6 is the forcing move:
             16...Qb4 17.Qxa8 17...Ba6 wins the rook, and 18.Qxf8+ 18...Nxf8
             then leaves two rooks for the queen.
  Source:    "middlegame planning games.pgn", game 12, moves as in the file.
```

### Example 14 · the pawn goes to e6 `[C6 L126]`

```text
  Position:  Botvinnik-Stoltz, Stockholm-Leningrad 1926, round 2, after 29.e6.
             White has the king on g1, the rooks on d7 and e1, the bishop on
             b3, and pawns on a2, d5, e6, f2, g2 and h3. Black has the king on
             h7, the queen on b6, the knight on d8, and pawns on b4, f7, g7
             and h4. Black to move.
  Line:      29...fxe6 30.dxe6 Nxe6 31.Rxe6 Qc5 32.Re4 Qc1+ 33.Kh2.
  Idea:      Bxa6, Rxa7 and Bc4 won the exchange and a pawn. 29.e6 then opens
             the seventh rank, and the pawn on e6 decides the game because the
             black king cannot reach it.
  Source:    "middlegame planning games.pgn", game 12, moves as in the file.
```

### Example 15 · Two checks and mate `[C8 L10]`

```text
  Position:  White: Kg1, Qf7, Re1, Bc4, pawns a2, c2, d2, f2, g2, b3, h3.
             Black: Kh8, Qd8, Ra8, Bf6, Bd7, pawns a7, b7, d6, f5, g6, h7.
             White to move.
  Line:      1.Re8+ Bxe8 2.Qf8#. The rook is given for the bishop, and the
             queen mates on the square next to the king.
  Idea:      Two forcing moves finish the game. The extra rook and the extra
             bishop are never used. Take the short win; the score does not
             record how elegant it was.
  Source:    Resource file, puzzle 129, Nezhmetdinov-Kotkov 1957. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 16 · The capture came first `[C8 L10]`

```text
  Position:  White: Ke1, Qh5, Ra1, Rh1, Be3, Bg6, pawns a2, b2, c4, d5, f2,
             g2, h3. Black: Ke7, Qd8, Ra8, Rh8, Bd7, Bf8, pawns a7, b7, c7,
             d6, e5, f6, h7. White to move.
  Line:      1.Qxe5+ dxe5 2.Bc5#. The queen takes a pawn with check, the pawn
             takes back, and the bishop mates on the diagonal that the pawn
             has just left.
  Idea:      The capture is the first move on the list after the checks, and
             here it is also a check. The recapture is forced, and it opens the
             line that the bishop needs.
  Source:    Resource file, puzzle 1205, Donisthorpe-Mundell 1892. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 17 · The rook on g8 `[C8 L75]`

```text
  Position:  White: Kg1, Qc6, Ra6, Be3, Be4, pawns a2, c5, d6, f2, h2. Black:
             Kb8, Qc8, Rd8, Rh8, pawns a7, b6, c7, e5, f3, h7. Black to move.
  Line:      1...Rdg8+ 2.Kh1 Rg1+ 3.Kxg1 Qg8+ 4.Kf1 Qc4+ 5.Kg1 Rg8+ 6.Bg6
             Rxg6+ 7.Bg5 Qc1#. The rooks check on the g-file, and the queen
             mates on c1.
  Idea:      The first rook check drives the king to h1, and every later check
             keeps it there. The mate comes on the first rank, in the corner.
  Source:    Resource file, puzzle 1356, Saemisch-Schifferdecker 1953. FEN and
             line checked with python-chess; mate confirmed.
```

### Example 18 · The queen on h8 `[C8 L75]`

```text
  Position:  White: Kg1, Qh4, Rd1, Re6, Bf5, pawns a3, b2, d4, e5, f2, g2.
             Black: Kf8, Qe8, Re7, Rd8, Bc8, pawns a7, b5, c4, g7. White to
             move.
  Line:      1.Qh8+ Kf7 2.Bg6+ Kxe6 3.Qh3+ Kd5 4.Be4+ Kxe4 5.Qf3#. The queen
             checks on h8, the bishop checks, and the queen mates on f3.
  Idea:      The first check pushes the king into the middle, and the pieces
             give themselves to pull it there. The queen mates on the square
             the king has to take.
  Source:    Resource file, puzzle 1657, a mate in five by Salov, Salov-Smagin
             1982. FEN and line checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C5 L14]` Lecture on the priority of forcing moves, 12/9/2026. Point 7 is Heisman's order (Novice Nook, 2011); the positions come from the level 5 file.
- `[C5 L42]` Lecture of concrete tips for the forcing-move list, 12/9/2026. The examples are level 9 puzzles; the lecture's own positions are not in the files.
- `[C5 L56]` Lecture on the two common ingredients of a combination, 12/9/2026. The examples are level 7 puzzles; the lecture's games are not in the files.
- `[C5 L64]` Lecture on the cost of forcing moves, 12/9/2026. The examples are level 5 puzzles; the lecture's games are not in the files.
- `[C3 L2]` Two forcing sequences: one that ends a game with a quiet threat, and one that ends it by taking a square away from the king.
- `[C3 L5]` A quiet bishop move that wins, and a check that loses a queen: the two measures of a candidate move set against each other.
- `[C6 L126]` Lecture 86 of the middle game planning course. The game is game 12 of "middlegame planning games.pgn", Botvinnik-Stoltz, Stockholm-Leningrad 1926, round 2; the lecture says the same match and calls the play of a young Botvinnik. Both examples use it.
- `[C8 L10]` Transcript: the opening lecture on the limits of human calculation, sent 10.12.2026. Its example (checks on b8, b6 and b7, then a knight to b6) has no position in the transcript, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 129 and 1205). Each FEN and each line was run through python-chess.
- `[C8 L75]` Transcript: the lecture on the checks on e4, d3 and c2, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 1356 and 1657). Each FEN and each line was run through python-chess.

