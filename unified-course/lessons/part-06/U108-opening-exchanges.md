# U108 · Exchanges in the opening: equal captures and developed pieces

*Part 6: The opening*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U023](../part-03/U023-loose-pieces.md) Loose pieces drop off: the unprotected-piece scan, [U051](../part-04/U051-back-rank.md) The back rank, [U097](U097-principles-first.md) Why principles come before memorisation, and how the rules are shortcuts, [U106](U106-rooks-connect.md) Connect the rooks: the end of the opening

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *gambit* → [U110](U110-gambits.md).

**Merges 3 source lessons:** C10 L61 *The Copycat Defeat*; C10 L105 *Bishop Takes C3*; C10 L118 *The Bishop On A5*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The copycat (course 10)

1. Black copied every move - 3...Nf6, 4...Bc5, 5...0-0, 6...d6 - a lazy way to play. 7...Bg4 was the first mistake: 7...h6 was better, breaking the symmetry and keeping the position even (h6 is the move that breaks the mirror - when you can play it, do it). Break the symmetry before your opponent does. 8...Nd4 was the copycat error: the knight on d4 has no future (a knight with no squares is not a piece) while White's knight on d5 is strong - do not copy a move that leaves a piece without a future, and against his knight on d4 play Nd5. `[C10 L61]`
2. 10.Bxf6 and 10...Bxf3 look symmetrical, but 11.Ne7+ is a check, and a check cannot be copied: copying is safe only while no check is possible, so when your opponent copies, look for a check. 12.Bxg7+ Kxg7 started the mate by taking the bishop that guarded the king (take on g7 when you can), 13.Qg5+ drove the king back to h8, and 14.Qf6# mated with the g7 bishop gone and no square left - use the queen on g5 and f6 and count the king's squares, not the material. The copycat plan is not silly by itself - in the English it can work - but here Black copied into a check. `[C10 L61]`

## The greedy capture on c3 (course 10, Evans Gambit)

3. 1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4 Bxb4 5.c3 Ba5 6.d4 exd4 7.0-0 is the Evans Gambit. 7...Bxc3 took a pawn with the king on e8 and the pieces at home, opening the b-file and the a3-f8 diagonal: do not take a pawn that opens lines to your king - a pawn taken near your king must pay for the open lines, and the a3-f8 diagonal matters more than a pawn. When c3 is offered, check your king and the diagonal to e1 first, keep the king able to castle, keep the a3-f8 diagonal closed while your king is on e8, and count the pawns only after the king is safe. 7...Nf6 was the safe plan: with the bishop on a5 covering e1, Black can meet cxb4 with Nxe4. `[C10 L105]`
4. 9.Ba3 was inaccurate only because a knight on h6 holds f7: 9.Qb3 first was stronger, keeping Ba3 in reserve - bring the queen to b3 before the bishop commits to a3 (to hit h7, play Qb3 first). After 9.Ba3 d6 10.Qb3 Nh6 11.Qxc3 Qf6 the greedy move survived - meet a queen raid with a knight on h6. Morphy was human here and the win came from the extra pawn, not the opening; the capture was not refuted and Black was even equal, so it is called a mistake because of the principle, not the result. `[C10 L105]`

## Connected rooks and a loose rook (course 10)

5. Connected rooks protect each other and the back rank - connect the rooks so they protect each other. Course 10's loose rook on e8: 11.d5 Ne5 12.Nxe5 dxe5 13.Bxe5 gave White the pawn back and Black castled into a safe position; 15.Kh1 was passive, but the real fault was 15...Ba5 - a blunder: 14...Qxf6 had left the e8 rook without a defender, Ba5 did not cover it, and 15...Qf4 with dark-square ideas was accurate. Do not leave a rook on e8 without a defender, and before Ba5 check the c8 bishop. 16.Qa4 hit a5 and e8 at once - a queen on a4 can hit two loose pieces, so use her when she has two targets - and 16...b5 17.Qxb5 lost the a6 bishop as well. 21.Nd6 kept f7 and the back rank covered (a knight on d6 covers f7 and the back rank; cover a weak back rank with a knight), 21...Qxa1 22.Qxf7+ Kh8 23.Qxe8+ won the rook back - take the back rank with check and count pieces only after the checks end. Connecting the rooks would have protected them: Bd7 was the safe move. The position was already only slightly better for White. `[C10 L118]`

## Examples

### Example 1 · The check on e7 `[C10 L61]`

```text
  Position:  White: Kg1, Qd1, Ra1, Rf1, Bc4, Bg5, Nd5, Nf3, pawns a2, b2, c2,
        d3, e4, f2, g2, h2. Black: Kg8, Qd8, Ra8, Rf8, Bc5, Bg4, Nd4, Nf6,
        pawns a7, b7, c7, d6, e5, f7, g7, h7. White to move after 1.e4 e5 2.Nf3
        Nc6 3.Nc3 Nf6 4.Bc4 Bc5 5.0-0 0-0 6.d3 d6 7.Bg5 Bg4 8.Nd5 Nd4.
  Line:      9.Qd2 Qd7 10.Bxf6 Bxf3 11.Ne7+ Kh8 12.Bxg7+.
  Idea:      White takes on f6 and Black takes on f3. The knight checks on e7
        and the king goes to h8. The bishop takes on g7 with check.
  Source:    Transcript 61; Capablanca against an unnamed player, 1918, game 92
        of the course resource.
```

### Example 2 · Mate on f6 `[C10 L61]`

```text
  Position:  White: Kg1, Qd2, Ra1, Rf1, Bc4, Bf6, Ne7, pawns a2, b2, c2, d3,
        e4, f2, g2, h2. Black: Kh8, Qd7, Ra8, Rf8, Bc5, Bf3, Nd4, pawns a7, b7,
        c7, d6, e5, f7, g7, h7. White to move after 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6
        4.Bc4 Bc5 5.0-0 0-0 6.d3 d6 7.Bg5 Bg4 8.Nd5 Nd4 9.Qd2 Qd7 10.Bxf6 Bxf3
        11.Ne7+ Kh8.
  Line:      12.Bxg7+ Kxg7 13.Qg5+ Kh8 14.Qf6#.
  Idea:      The bishop takes on g7 and the king takes. The queen checks on g5,
        the king goes to h8, and the queen mates on f6. The knight on e7 covers
        g8.
  Source:    Transcript 61; the same game, game 92 of the course resource.
```

### Example 3 · The greedy capture `[C10 L105]`

```text
  Position:  White: Kg1, Qd1, Ra1, Rf1, Bc1, Bc4, Nf3, pawns a2, e4,
        f2, g2, h2. Black: Ke8, Qd8, Ra8, Rh8, Bc8, Nc6, Ng8, pawns a7,
        b7, c3, c7, d7, f7, g7, h7. White to move after e4 e5 Nf3 Nc6
        Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 0-0 Bxc3 Nxc3 dxc3.
  Line:      Qb3 d6 Ba3
  Idea:      Black took on c3 and got a pawn for the open b-file. The
        lecture says White should play 9.Qb3 first, because the bishop
        still watches h6 and Ba3 stays available.
  Source:    Schematic. The lecture line, replayed with python-chess;
        the game is not in the course resource.
```

### Example 4 · The knight on h6 `[C10 L105]`

```text
  Position:  White: Kg1, Qb3, Ra1, Rf1, Ba3, Bc4, Nf3, pawns a2, e4,
        f2, g2, h2. Black: Ke8, Qd8, Ra8, Rh8, Bc8, Nc6, Nh6, pawns a7,
        b7, c3, c7, d6, f7, g7, h7. White to move after e4 e5 Nf3 Nc6
        Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 0-0 Bxc3 Nxc3 dxc3 Ba3 d6 Qb3
        Nh6.
  Line:      Qxc3 Qf6
  Idea:      Morphy played 9.Ba3 and Black found 10...Nh6. The knight
        holds f7, so the queen on b3 has no target, and 11.Qxc3 Qf6
        leaves Black safe with the extra pawn.
  Source:    Schematic. The lecture line, replayed with python-chess;
        the game is not in the course resource.
```

### Example 5 · The bishop on a5 `[C10 L118]`

```text
  Position:  White: Kg1, Qd1, Ra1, Rf1, Bc4, Nd2, pawns a2, d5, e4, f2,
        g2, h2. Black: Kg8, Qf6, Ra8, Re8, Bb6, Bc8, pawns a7, b7, c7,
        f7, g7, h7. White to move after e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4
        c3 Bc5 0-0 d6 d4 exd4 cxd4 Bb6 Bb2 Nf6 Nbd2 0-0 d5 Ne5 Nxe5
        dxe5 Bxe5 Re8 Bxf6 Qxf6.
  Line:      Kh1 Ba5 Qa4 b5 Qxb5
  Idea:      Black played 15...Ba5 with the rook on e8 loose. 16.Qa4
        hit a5 and e8 at once, and 16...b5 17.Qxb5 won the bishop,
        because the bishop on a6 is pinned by the queen.
  Source:    Transcript 118; Morphy against Mongredien, 1859, game 47
        of the course resource.
```

### Example 6 · The knight on d6 `[C10 L118]`

```text
  Position:  White: Kh1, Qc7, Ra1, Rf1, Nc4, pawns a2, d5, f2, g2, h2.
        Black: Kg8, Qf6, Re4, Re8, pawns a7, f7, g7, h7. White to move
        after e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bc5 0-0 d6 d4 exd4 cxd4
        Bb6 Bb2 Nf6 Nbd2 0-0 d5 Ne5 Nxe5 dxe5 Bxe5 Re8 Bxf6 Qxf6 Kh1
        Ba5 Qa4 b5 Qxb5 Ba6 Qxa5 Bxc4 Nxc4 Rxe4 Qxc7 Rae8.
  Line:      Nd6 Qxa1 Qxf7+ Kh8 Qxe8+
  Idea:      21.Nd6 covers f7 and keeps the back rank safe. Black takes
        on a1, and 22.Qxf7+ Kh8 23.Qxe8+ takes the rook back with
        check, so the raid on a1 gains nothing.
  Source:    Transcript 118; the same game, game 47 of the course
        resource.
```


## Where each part comes from

- `[C10 L61]` Transcript 61 of this course, the lecture on Capablanca against an unnamed player, New York 1918, sent 11.12.2026. The game is game 92 of the course resource. Both positions were rebuilt from it with python-chess.
- `[C10 L105]` Transcript 105 of this course, the lecture on Paul Morphy against Ernest Morphy, 1856, an Evans Gambit, sent 11.12.2026. That game is not in the course resource, so both examples are schematic: they replay the moves the lecture states, with python-chess.
- `[C10 L118]` Transcript 118 of this course, the lecture on Paul Morphy against Augustus Mongredien, Paris 1859, match round two, sent 11.12.2026. The game is game 47 of the course resource, and it was played out with python-chess, move by move.

