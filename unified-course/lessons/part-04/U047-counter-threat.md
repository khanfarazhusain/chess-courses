# U047 · The counter-threat: answer with a bigger threat

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U030](U030-pin.md) The pin: absolute and relative, [U032](U032-pin-defence.md) Defending against pins: the pinned piece defends nothing, illusory and self-pins

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *back rank* → [U051](U051-back-rank.md); *king in the centre* → [U107](../part-06/U107-king-centre-punish.md); *lock* → [U128](../part-07/U128-lock-king.md); *downside* → [U129](../part-07/U129-downsides.md).

**Merges 3 source lessons:** C12 L39 *Counter Threat: Answer With A Bigger Threat*; C5 L252 *Ignore The Threat, Punish The King*; C3 L55 *Answer A Threat With A Bigger One*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Answer an attack with a bigger attack

1. A counter-threat answers an attack with a larger one instead of moving the attacked piece: before you run, ask what you can take, and look at his king and undefended pieces, not at your attacked piece. List what he threatens, then your checks and attacks on undefended pieces, compare the lists and choose the bigger; play the counter-threat, let him answer it, then take your material. A check is the strongest counter-threat because he must answer it; the counter-threat must be bigger (taking your rook means nothing if you mate first), and a back-rank mate beats any material threat, so when your queen is attacked and his back rank is weak, use it. If his queen is busy taking your piece, it is not defending. The lifeline is the special case with two hanging pieces that protect each other so both are saved (when two of yours hang and he has a loose piece). Pinned pieces can still give check, the counter-pin, so a pin can be broken by a check. The idea also saves drawn games: one sacrifice can lock the position into a draw. His move may look strong and threaten your queen, but ask if you can do more: laugh at it or parry it. With his king in the centre, the bigger issue and the downside to use, look for a check before saving your queen (the lecture's Qd7+ starts the punishment); his king is the real target and your queen can be given; count his king's squares and calculate the forcing line to the end before deciding, since if the checks work you ignore the threat, mating or winning more than you lose (when his threat is slow, you can check at once, and you have more attackers than he has defenders). When a rook attacks your queen, look for a piece that attacks his queen, since a queen move loses a tempo and a piece move can gain one: list every checking or capturing reply with a piece before moving the queen, preferring one with a threat of your own, especially with check, so the defender must answer twice. In the game the point was the check after: 23...Bg4 24.Nxg4 Nxg4+ recaptured on g4 with check, forcing his queen to take, so the queen on b3 was safe: two queens were attacked and only one side could answer with a check, the whole difference. The knight fell on the same move: 25...Qxc2 won a piece because the c2 knight was defended only by the queen that had to leave e2; the same pattern gave the exchange, 26...Nxf2 27.Rxf2 Qxf2, a rook for a knight with White's king on h2 (take the pawn in front of the castled king with a knight when the king is on h2 and no rook can reach the f-file); then the rooks came to the file with ...Rh6, ...Rg6 and ...Rd8 and the material became a won ending. Keep your queen defended by a pawn when you park it near his pieces, so the counter-attack does not lose it. Limits: a counter-threat loses when his threat is faster: if he mates or wins the queen next move, attacking a rook is too slow, so count his threats first, then yours; if the checks run out you lost your queen for nothing, so prove the mate before ignoring the threat; and when his threat wins material outright and no check follows, the bigger threat is only a bluff and costs the game. `[C12 L39, C5 L252, C3 L55]`

## Examples

### Example 1 · Ignore the queen, take the rook `[C12 L39]`

```text
  Position:  White: king g1, queen d4, rooks d1 and e1, pawns f2, g2 and
             h2. Black: king g8, queen c7, rook d8, bishop e6, pawns f7,
             g7 and h7. White to move.
  Line:      1. Qxd8+! and after 1... Qxd8 comes 2. Rxd8 mate. White's
             queen was attacked by the rook d8; instead of moving it,
             White takes the rook.
  Idea:      The counter threat is the capture itself, with check.
  Source:    Board supplied with the request, checked with the engine:
             1. Qxd8+ is its first choice, mate in two.
```

### Example 2 · The same, the queen on b7 `[C12 L39]`

```text
  Position:  White: king g1, queen d4, rooks d1 and e1, pawns f2, g2 and
             h2. Black: king g8, queen b7, rook d8, bishop e6, pawns f7,
             g7 and h7. White to move.
  Line:      1. Qxd8 is mate at once, because the queen b7 cannot reach
             d8.
  Idea:      Check where the enemy queen can and cannot go.
  Source:    Board supplied with the request, checked with the engine:
             1. Qxd8 is mate in one.
```

### Example 3 · The same, the queen on a5 `[C12 L39]`

```text
  Position:  White: king g1, queen d4, rooks d1 and e1, pawns f2, g2 and
             h2. Black: king g8, queen a5, rook d8, pawns f7, g7 and h7.
             White to move.
  Line:      1. Qxd8+ Qxd8 2. Rxd8 mate.
  Idea:      The same mating net, another queen square.
  Source:    Board supplied with the request, checked with the engine:
             1. Qxd8+ is its first choice, mate in two.
```

### Example 4 · The same, the queen on h4 `[C12 L39]`

```text
  Position:  White: king g1, queen d4, rooks d1 and e1, pawns f2, g2 and h2.
             Black: king g8, queen h4, rook d8, bishop e6, pawns f7, g7 and h7.
             White to move.
  Line:      1. Qxd8+ Qxd8 2. Rxd8 is mate, and the black queen on h4 is too
             late.
  Idea:      A queen on the edge is far from the defence of the back rank.
  Source:    Board supplied with the request, checked with the engine: 1. Qxd8
             is mate in one.
```

### Example 5 · Checks instead of defence `[C12 L39]`

```text
  Position:  White: king g1, queen e4, knight g5, pawns f2, g2 and h2. Black:
             king g8, queen b2, pawns a7, b7, f7, h7 and g6. White to move.
             Black threatens a check on the first rank.
  Line:      1. Qe8+ Kg7 and White keeps giving checks. The engine rates White
             about six points better after 1. Qe8+ (2. Qxf7+ follows).
  Idea:      A series of checks is a counter threat that never ends.
  Source:    Board supplied with the request, checked with the engine: 1. Qe8+
             is its first choice, about +8.1.
```

### Example 6 · The counter-pin: the knight gives check `[C12 L39]`

```text
  Position:  White: king g1, knight e4, rook e2, pawns f2, g2 and h2.
             Black: king g8, rook e8, pawns f7, g7 and h7. White to move.
  Line:      1. Nf6+! The knight was pinned on the e-file, and it leaves
             the pin with a check. The engine prefers it by a wide
             margin.
  Idea:      A pinned piece can still give check; that breaks the pin.
  Source:    Board supplied with the request, checked with the engine:
             1. Nf6+ is its first choice, about +8.8.
```

### Example 7 · Both queens hang, the check wins `[C12 L39]`

```text
  Position:  White: king g1, queen d4, rook e1, pawns a2, b2, f2, g2 and
             h2. Black: king g8, queen d5, rook e8, pawns a7, b7, f7, g7
             and h7. White to move.
  Line:      1. Rxe8 is mate. The queens attack each other, and White does
             not move either of them.
  Idea:      Mate is the biggest counter threat of all.
  Source:    Board supplied with the request, checked with the engine:
             1. Rxe8 is mate in one.
```

### Example 8 · The lifeline that saves a draw `[C12 L39]`

```text
  Position:  White: king b1, bishop b2. Black: king d3, pawn b3. White to
             move.
  Line:      1. Bc3! Kxc3 2. Ka1 and the position is a draw, because Black
             cannot make progress with the bishop gone.
  Idea:      Giving the bishop is a counter threat of another kind: it
             takes away Black's winning chances.
  Source:    Board supplied with the request, checked with the engine:
             the line ends at 0.00.
```

### Example 9 · The rook mates on d8 `[C5 L252]`

```text
  Position:  White Kg1, Qd4, Rd1, Rf1, Nf7, pawns h2 a3 b4 g5. Black Ke8,
             Qc6, Rc8, Rg8, Ne7, pawns c4 a6 g6 b7 h7. White to move.
             FEN 2r1k1r1/1p2nN1p/p1q3p1/6P1/1PpQ4/P7/7P/3R1RK1
  Line:      1.Qd8+ Rxd8 2.Rxd8 mate.
  Idea:      The queen gives herself up on d8, and the rook then mates,
             because the knight on e7 can take neither piece.
  Source:    level 5 file. The queen threat on d4 is ignored.
```

### Example 10 · The rook mates on d8 `[C5 L252]`

```text
  Position:  White Kc1, Rd1, Bg5, pawns a2 b2 c2 f2 g2 h2 e4. Black Ke8,
             Qe6, Rh8, Bf8, Nb8, pawns e5 a7 f7 g7 h7. White to move.
             FEN 1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4
  Line:      1.Rd8 mate.
  Idea:      The rook mates on d8. The bishop on g5 guards her, and his
             own knight and bishop take the king's squares.
  Source:    Morphy v Duke of Brunswick and Count Isouard, Paris 1858,
             1-0. Moves replayed.
```

### Example 11 · two queens attacked `[C3 L55]`

```text
  Position:  Topalov v Kramnik, Linares 1997, round 4, after 22...Rh6. White:
             Kh2, Ra1, Rf1, Bc7, Nc2, Ne3, Qe2, Bg2, pawns a4, e4, f2, g3, h3.
             Black: Kg8, Ra8, Rh6, Be6, Bc5, Nd3, Ne5, Qb3, pawns a7, b7, c4,
             c6, f7, g7, h7. White to move, with the black queen on b3 and the
             black rook lifted to h6.
  Line:      23.Rab1 Bg4 24.Nxg4 Nxg4+ 25.Qxg4 Qxc2 26.Qg5 Nxf2 27.Rxf2 Qxf2
             28.Rf1 Qd4, and Black has won first a knight and then the exchange
             while the white king never left h2.
  Idea:      The rook attack on b3 is answered by an attack on e2, and the
             check on g4 is what makes the answer the better of the two.
  Source:    Topalov v Kramnik, Linares 1997, 0-1
```

### Example 12 · the pawn in front of the king `[C3 L55]`

```text
  Position:  The same game, after 26...Nxf2. White: Kh2, Rb1, Rf1, Bc7, Bg2,
             Qg5, pawns a4, e4, g3, h3. Black: Kg8, Ra8, Rh6, Bc5, Qc2, Nf2,
             pawns a7, b7, c4, c6, f7, g7, h7. White to move, with a knight on
             f2 next to the king on h2.
  Line:      27.Rxf2 Qxf2 28.Rf1 Qd4 29.Be5 Qd7 30.Qc1 Qe6 31.Bxg7 Kxg7
             32.Qg5+ Rg6 33.Qxc5 Qd6, and Black is an exchange up with the
             queens about to come off.
  Idea:      The knight on f2 cannot be taken by the king, and the queen on c2
             recaptures on f2, which is why the exchange is free.
  Source:    Topalov v Kramnik, Linares 1997, 0-1
```


## Where each part comes from

- `[C12 L39]` From the section on counter threats, which the transcript also calls the lifeline. Eight boards were supplied with the request and every one was set up and checked with Stockfish 19. The first four are the same pattern with the black queen on a different square.
- `[C5 L252]` Lecture on a frightening move that must be ignored, 12/9/2026. The second example is from Morphy's opera game, Paris 1858.
- `[C3 L55]` A Semi-Slav in which a black rook attacks a queen, a bishop attacks a queen back, and the game is decided inside four moves.

