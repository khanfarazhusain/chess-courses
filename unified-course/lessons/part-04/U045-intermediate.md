# U045 · The intermediate move (zwischenzug)

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](U026-what-tactic.md) What a tactic is, and why tactics decide games

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *desperado* → [U046](U046-desperado.md); *back rank* → [U051](U051-back-rank.md); *escape square* → [U059](../part-05/U059-mating-net.md).

**Merges 4 source lessons:** C1 L38 *The Intermediate Move: Do Not Recapture Too Fast*; C12 L36 *Intermediate Move: The Check In Between*; C5 L21 *Do Not Recapture Automatically*; C5 L131 *The In-Between Move*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The in-between move: the recapture can wait

1. Before you recapture, look for one more move: the recapture is an obligation you can postpone, not a law, and an automatic recapture is often the second-best move, since it restores the count and nothing else, giving him the move and taking no square. If you have a check, a capture or a big threat, play it first and recapture afterwards: you get both, keeping the trade and gaining a tempo (the zwischenzug, its German name; the old books called it a finesse: the name is new, the idea old). It must be forcing, a check, a mate threat or a capture of something bigger, or he simply takes again and gets a free move (L22); when the candidate is quiet, do not interrupt, and when the interruption fails, recapture. A check is the commonest and strongest form, buying one free move because it cannot be ignored and leaving him no time for his own plan, which is why king safety is the price of not looking: an unexpected check is the foundation of most combinations (L9, K29); a check can be worth more than the piece while his king is open, so when he takes, look at his king first, list the checks before you take back, and prefer the check to the recapture when his king is exposed; look for it when your own king is safe and his is the open one, giving your king air before the tactic starts. The value is the surprise: almost everybody recaptures at once, so the inserted move is the one he has not calculated and his analysed position becomes one he has never seen (G37). The habit runs both ways: always look for your intermediate move, and ask whether his last capture hides one; when you are the one being recaptured, make sure the recapture is really forced, or see to your king's safety first (K29, L30). Look in the two places that pay most: a check gaining a tempo on a loose piece, and a capture removing the piece that was going to recapture; ask what the captured piece was guarding, since its square was doing a job. The order is the whole tactic: the same moves in another order win nothing. The pattern often wins the queen: with two queens attacking each other and one defended, a rook gives itself on the back rank with check, on a square the enemy queen cannot reach, the enemy takes, and only then is the queen taken: you give a rook and win a queen. It often comes with a sacrifice, after which only forcing moves keep the attack alive: a sacrifice must be followed by checks, and when you are a piece down mid-line keep calculating, because a mid-line count is provisional and the count comes at the end of the line. Pair it with the count of L19: the intermediate move often turns a -1 exchange into +2 without changing the exchange. Related ideas: desperado, a doomed piece taking the most valuable thing on its way out (L19), and attack the attacker, answering a hit on your queen with a bigger threat (L22). Method: see his capture and your natural recapture, ask what he does after it, find the check or threat that comes first, calculate the line after his forced reply and count his replies, then take the material at the end. Limits: it is a luxury you cannot always afford: if the attacked piece is your queen or your king is in check, the recapture or defence comes first (L9); a "forcing" move that forces him to improve his position is not forcing (L27); the check must be real, and if the enemy queen can answer it or take your rook, the in-between move loses material; and a recapture is right when no forcing move exists and the material matters, since giving a piece for checks that lead nowhere leaves you a piece down. `[C1 L38, C12 L36, C5 L21, C5 L131]`

## Examples

### Example 1 · check first, capture after (schematic) `[C1 L38]`

```text
  Position:  Black has just taken your bishop on d5 with his bishop, and you
             can recapture with the c-pawn.
  Line:      Instead, play Qh5+ first. After his forced reply (g6 or Kh8) the
             c-pawn still recaptures on d5 - and now his king is loose and his
             bishop is gone anyway.
  Idea:      The recapture was available before and after; the check was only
             available before (L38's whole point in one line).
  Source:    Middle Game Tips, intermediate-move card, schematic
```

### Example 2 · capture instead of recapture (schematic) `[C1 L38]`

```text
  Position:  his knight has just captured your knight on e4 and your queen
             can take it back; meanwhile his bishop on b7 is undefended.
  Line:      Qxb7 first: he must answer the loss (or the mate threat on e7
             along the diagonal), and only then do you take the knight - two
             captures, one reply each time.
  Idea:      The intermediate CAPTURE works when it removes the defender or a
             bigger man; the intermediate CHECK works when his reply is
             forced. Anything else is a wasted move (L22).
  Source:    Middle Game Tips, intermediate-move card, schematic
```

### Example 3 · Rook check on e8, then the queen falls on a7 `[C12 L36]`

```text
  Position:  Schematic. White: king g1, queen a1, rook e1, pawns f2, g2
             and h3. Black: king g8, rook a8, queen a7, pawns f7, g7 and
             h6. Material is equal. White to move.
  Line:      Taking the queen at once only trades. 1. Re8+ comes first:
             1... Rxe8 is forced, and then 2. Qxa7 wins the queen. A
             rook is given for a queen.
  Idea:      The check is the intermediate move; the capture comes after
             it.
  Source:    Schematic, built here. The engine gives 1. Re8+ as its first
             choice, about +6.2, and 2. Qxa7 about +6.2.
```

### Example 4 · The same on the b-file `[C12 L36]`

```text
  Position:  Schematic. White: king g1, queen b1, rook e1, pawns f2, g2
             and h3. Black: king g8, rook b8, queen b7, pawns f7, g7 and
             h6. Material is equal. White to move.
  Line:      1. Re8+ Rxe8 2. Qxb7 wins the queen.
  Idea:      The file does not matter; the order does.
  Source:    Schematic, built here. The engine gives 1. Re8+ as its first
             choice, about +6.5.
```

### Example 5 · The same on the c-file `[C12 L36]`

```text
  Position:  Schematic. White: king g1, queen c1, rook e1, pawns f2, g2
             and h3. Black: king g8, rook c8, queen c7, pawns f7, g7 and
             h6. Material is equal. White to move.
  Line:      1. Re8+ Rxe8 2. Qxc7 wins the queen.
  Idea:      Taking the queen first gives only an even trade.
  Source:    Schematic, built here. The engine gives 1. Re8+ as its first
             choice, about +6.7.
```

### Example 6 · The rook checks from d8 `[C12 L36]`

```text
  Position:  Schematic. White: king g1, queen b1, rook d1, pawns f2, g2
             and h3. Black: king g8, rook b8, queen b7, pawns f7, g7 and
             h6. Material is equal. White to move.
  Line:      1. Rd8+ Rxd8 2. Qxb7 wins the queen.
  Idea:      The checking square must be one the black queen cannot
             reach; from b7 she cannot guard d8.
  Source:    Schematic, built here. The engine gives 1. Rd8+ as its first
             choice, about +6.4.
```

### Example 7 · The same with the queen on a7 `[C12 L36]`

```text
  Position:  Schematic. White: king g1, queen a1, rook d1, pawns f2, g2
             and h3. Black: king g8, rook a8, queen a7, pawns f7, g7 and
             h6. Material is equal. White to move.
  Line:      1. Rd8+ Rxd8 2. Qxa7 wins the queen.
  Idea:      Check where the enemy cannot answer with his queen.
  Source:    Schematic, built here. The engine gives 1. Rd8+ as its first
             choice, about +6.1.
```

### Example 8 · The black king on h8 `[C12 L36]`

```text
  Position:  Schematic. White: king g1, queen a1, rook e1, pawns f2, g2
             and h3. Black: king h8, rook a8, queen a7, pawns f7, g7 and
             h6. Material is equal. White to move.
  Line:      1. Re8+ Rxe8 2. Qxa7 wins the queen.
  Idea:      The check works on the eighth rank against either king
             square.
  Source:    Schematic, built here. The engine gives 1. Re8+ as its first
             choice, about +6.1.
```

### Example 9 · King on h8, the b-file `[C12 L36]`

```text
  Position:  Schematic. White: king g1, queen b1, rook e1, pawns f2, g2
             and h3. Black: king h8, rook b8, queen b7, pawns f7, g7 and
             h6. Material is equal. White to move.
  Line:      1. Re8+ Rxe8 2. Qxb7 wins the queen.
  Idea:      Same three moves, a different king square.
  Source:    Schematic, built here. The engine gives 1. Re8+ as its first
             choice, about +6.2.
```

### Example 10 · King on h8, the c-file `[C12 L36]`

```text
  Position:  Schematic. White: king g1, queen c1, rook e1, pawns f2, g2
             and h3. Black: king h8, rook c8, queen c7, pawns f7, g7 and
             h6. Material is equal. White to move.
  Line:      1. Re8+ Rxe8 2. Qxc7 wins the queen.
  Idea:      The pattern is the same in every corner of the board.
  Source:    Schematic, built here. The engine gives 1. Re8+ as its first
             choice, about +5.9.
```

### Example 11 · The rook goes to e8 `[C5 L21]`

```text
  Position:  White Kh1, Qa3, Rd1, Re1, Nd6, pawns a2 b2 h3. Black Kg8, Qf4,
             Rc2, Bg7, pawns f7 b6 h6 a5 g5. White to move.
             FEN 6k1/5pb1/1p1N3p/p5p1/5q2/Q6P/PPr5/3RR2K
  Line:      1.Re8+ Bf8 2.Rxf8+ Kxf8 3.Nf5+ Kg8 4.Qf8+ Kxf8 5.Rd8 mate.
  Idea:      The exchange and the queen go, and every move is a check; the
             recapture would have kept a level position.
  Source:    "Just in time", level 7 file, puzzle 56.
```

### Example 12 · The check comes before the capture `[C5 L21]`

```text
  Position:  White Kh1, Qe1, Rg6, Bf6, Bf3, pawns d5 f5 a4 c4 g4 b3. Black
             Kf7, Qc7, Rf8, Rb7, Bc8, Ng5, pawns d6 a5 c5 b4 f4. White to
             move.
             FEN 2b2r2/1rq2k2/3p1BR1/p1pP1Pn1/PpP2pP1/1P3B2/8/4Q2K
  Line:      1.Rg7+ Kxf6 2.Qa1 mate.
  Idea:      The rook gives the check that drives the king onto the diagonal,
             and the queen mates from a1.
  Source:    "Long diagonals", level 7 file, puzzle 106.
```

### Example 13 · The queen takes on f3 `[C5 L131]`

```text
  Position:  White Bf7, Qc4, Nf3, Ra1, Bc1, Kf1, Rh1, pawns a2 b2 c2 d2 g2 h2.
             Black Ra8, Nb8, Bc8, Kd8, Re8, Bf6, Qh5, pawns a7 b7 c7 g7 h7 f4.
             Black to move.
             FEN rnbkr3/ppp2Bpp/5b2/7q/2Q2p2/5N2/PPPP2PP/R1B2K1R
  Line:      1...Qxf3+ 2.gxf3 Bh3+ 3.Kf2 Bh4+ 4.Kg1 Re1+ 5.Qf1 Rxf1 mate.
  Idea:      The queen takes the knight and the bishop check comes before any
             recapture, and the mate then follows.
  Source:    "Bishop pair", level 3 file, puzzle 107.
```

### Example 14 · The queen goes to d1 `[C5 L131]`

```text
  Position:  White Qh8, Bc6, Kd2, pawns d5 b4 h4 a2 c2 f2 g2. Black Ra8, Bc8,
             Ke7, Qh1, pawns a7 b6 d6 f6 g6. Black to move.
             FEN r1b4Q/p3k3/1pBp1pp1/3P4/1P5P/8/P1PK1PP1/7q
  Line:      1...Qd1+ and the bishop check on the long diagonal then wins the
             white queen.
  Idea:      The queen gives herself up on d1 and pulls the king there, and the
             bishop check comes in between the two captures.
  Source:    "Never resign a won position (11)", level 3 file, puzzle 258.
```


## Where each part comes from

- `[C1 L38]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the intermediate-move card and the "unexpected checks" card. Sent 2026-12-07. Also: "Chess Mastery Manual: 400 to 3000 Elo", sent 2026-12-07.
- `[C12 L36]` From the section on the intermediate move, also called the in-between move. The transcript gives game positions but no boards. All eight examples here are schematic, built from the pattern it repeats, and every line was checked with Stockfish 19.
- `[C5 L21]` Lecture on Steinitz, 12/9/2026. The position is not in the puzzle files; both examples are level 7 puzzles where the automatic recapture loses.
- `[C5 L131]` Lecture on the in-between move, 12/9/2026. The examples are level 3 puzzles; the lecture's games are not in the files.

