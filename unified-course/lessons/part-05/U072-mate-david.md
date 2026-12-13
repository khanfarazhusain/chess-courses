# U072 · David and Goliath mate, and pawn mates

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U004](../part-01/U004-pawn-moves.md) How the pawn moves and captures, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U013](../part-02/U013-kq-mate.md) King and queen against king: the patterns and the shrinking box, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](U059-mating-net.md) Building the mating net: take the escape squares

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *spice* → [U124](../part-07/U124-spices.md).

**Merges 4 source lessons:** C5 L216 *The David And Goliath Mate*; C5 L217 *The Pawn Delivers The Mate*; C5 L218 *The F-Pawn Makes The Mate*; C8 L212 *The Pawn Takes And Mates*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## The pawn mates

1. A pawn can mate: the smallest piece delivers the final check, the humble pawn, the little piece that wins (the lecture calls it the David of the board); never underestimate a pawn, as the lecture repeats. The pawn is an attacking piece: near his king it is as dangerous as a piece (Kasparov: a pawn near the enemy king acts like an attacker), the pawns round his king are weapons, so do not look only at the pieces, and count pawn moves in the attack: a push can be the strongest move. Pawns far forward near his king make killer squares again and again, so look at them first; even a blocked f-pawn can mate. His king is surrounded or in a box, his own pieces taking the other squares; the pawn needs one square, one push with check; one pawn guards the other, the second supporting the one that mates, and a pawn that mates must be guarded or out of the king's reach. `[C5 L216, C5 L217, C5 L218, C8 L212]`
2. The queen sacrifice is on g7: the queen goes to g7 with check, pulling his king or knight (or rook) onto the square and clearing the file; the move vacates a square (the queen leaves f6 and the knight uses it): the knight checks on f6, driving the king back to the corner, and the pawn takes on g7 for mate because the knight guards the square. Pieces can vacate squares for each other, which the lecture adds to the three golden checks; old games still teach, Bird's game of 1850 shows the pattern. The mate is short, two or three moves after the sacrifice. `[C5 L217, C5 L218]`
3. Procedure: find the square where a pawn can mate, clear it with the other pieces, sacrifice to pull the guard away (the queen on the square he must take), push the pawn with check or use the vacated square for a check, take back with the pawn, confirm the guard and that he has no reply. Tips: ask if a pawn can give the last check; keep one pawn near his king and a second pawn to guard it; take his squares with the other pieces; count his king's squares, not your material; look at the square your sacrifice frees and whether a knight can use it. Use it when your pawns (the f-pawn) are near his king, he is boxed by his own pieces or in the corner, a queen sacrifice opens a file or clears a square, your knight is one hop away, and you attack with pawns on the kingside. `[C5 L216, C5 L217, C5 L218]`
4. Limits: a pawn that mates must be guarded or the king can take it (check the guard before the sacrifice, and that he cannot take it before you push); the sacrifice fails when the king can take the knight on f6, so count the guards before you play it. `[C5 L216, C5 L217, C5 L218]`
5. Worked example (course 8, lecture 212): two checks, Qxa7+ and Qg7+. The capture on a7 did nothing: no follow-up, no spice. Qg7+ was crushing: g7 is a killer common square between the white knight and the white pawn; the rook had to take the queen there, the only legal reply, and then the pawn on h6 took on g7 for mate; the pawn did the work, not the pieces. Procedure: list the checks, drop the capture-check with no follow-up, look at the squares near his king your pawns watch, offer the queen on the square the enemy must take, take back with the pawn, confirm the mate before playing. Tips: a pawn near the king can be the mate square; a queen offer that pulls a piece to a pawn's square wins; pawns attack too, count them; the winning check often gives material away; when his king is near your pawns look at their squares, when one check has no follow-up drop it, when he must take your queen take back with the pawn. Limit: the mate needs the rook to take on g7, the only reply here; in another position he may have a second answer, so check the replies before giving the queen. `[C8 L212]`

## Examples

### Example 1 · The pawn mates on h4 `[C5 L216]`

```text
  Position:  White Kh1, Qd3, Rf1, Rf2, Bd1, pawns g2 h2 d5. Black Kg8,
             Qd7, Rc1, Rc3, Bb4, pawns a6 d6 g6 b7 e7 f7. White to move.
             FEN 6k1/1p1qpp2/p2p2p1/3P4/1b6/2rQ4/5RPP/2rB1R1K
  Line:      1.Qxg6+ fxg6 2.Rf8+ Kg7 3.R1f7+ Kh6 4.Rh8+ Kg5 5.h4 mate.
  Idea:      The queen sacrifice opens the file. The rooks drive the king
             to g5, and the small pawn on h2 mates with one push.
  Source:    "Mating attack", level 5 file, puzzle 339.
```

### Example 2 · The pawn mates on f4 `[C5 L216]`

```text
  Position:  White Kg3, Qd5, Ra1, Rh1, pawns a2 c2 f3 g4. Black Kg7, Qd4,
             Rb2, Bb5, Bf6, pawns d6 g6 a7 e7 h7. White to move.
             FEN 8/p3p1kp/3p1bp1/1b1Q4/3q2P1/5PK1/PrP5/R6R
  Line:      1.Rxh7+ Kxh7 2.Qf7+ Kh6 3.Rh1+ Bh4+ 4.Rxh4+ Kg5 5.Qxe7+ Qf6
             6.f4 mate.
  Idea:      The rooks drag the king into the open. Every piece is given,
             and the pawn on f3 mates in the end.
  Source:    "Meijers v Raber", level 5 file, puzzle 692.
```

### Example 3 · The pawn mates on e4 `[C5 L217]`

```text
  Position:  White Kg1, Qh4, Ra1, Rd1, Nf5, pawns a2 e2 f2 h2 b3 g3 c4.
             Black Kg6, Qb8, Ra8, Rh8, Ne6, pawns b4 c5 e5 b6 f6 f7 h7.
             White to move.
             FEN rq5r/5p1p/1p2npk1/2p1pN2/1pP4Q/1P4P1/P3PP1P/R2R2K1
  Line:      1.Qh6+ Kxf5 2.g4+ Kxg4 3.f3+ Kf5 4.e4 mate.
  Idea:      The queen sacrifice pulls the king out. Three pawns check in
             turn, and the last one mates on e4.
  Source:    "Blagojevic v Jeremic", level 9 file, puzzle 303.
```

### Example 4 · The pawn queens with mate `[C5 L217]`

```text
  Position:  White Kh1, Qc3, Rd2, pawns a2 b2 g2 h2 d7. Black Kg8, Rf8,
             Bd8, pawns e2 f2 a5 g7 h7. Black to move.
             FEN 3b1rk1/3P2pp/8/p7/8/2Q5/PP1RppPP/7K
  Line:      1...e1=Q mate.
  Idea:      The pawn on e2 is one step from the last rank. It promotes
             with check, and his king has no square.
  Source:    McDonnell v La Bourdonnais, London 1834, 0-1. Moves replayed.
```

### Example 5 · The pawn mates on h4 `[C5 L218]`

```text
  Position:  White Kh1, Qd3, Rf1, Rf2, Bd1, pawns g2 h2 d5. Black Kg8,
             Qd7, Rc1, Rc3, Bb4, pawns a6 d6 g6 b7 e7 f7. White to move.
             FEN 6k1/1p1qpp2/p2p2p1/3P4/1b6/2rQ4/5RPP/2rB1R1K
  Line:      1.Qxg6+ fxg6 2.Rf8+ Kg7 3.R1f7+ Kh6 4.Rh8+ Kg5 5.h4 mate.
  Idea:      The queen sacrifice opens the file. The rooks drive the king
             to g5, and the pawn on h2 mates with one push.
  Source:    "Mating attack", level 5 file, puzzle 339.
```

### Example 6 · The pawn mates on f4 `[C5 L218]`

```text
  Position:  White Kg3, Qd5, Ra1, Rh1, pawns a2 c2 f3 g4. Black Kg7, Qd4,
             Rb2, Bb5, Bf6, pawns d6 g6 a7 e7 h7. White to move.
             FEN 8/p3p1kp/3p1bp1/1b1Q4/3q2P1/5PK1/PrP5/R6R
  Line:      1.Rxh7+ Kxh7 2.Qf7+ Kh6 3.Rh1+ Bh4+ 4.Rxh4+ Kg5 5.Qxe7+ Qf6
             6.f4 mate.
  Idea:      The rooks drag the king into the open. Every piece is given,
             and the pawn on f3 mates at the end.
  Source:    "Meijers v Raber", level 5 file, puzzle 692.
```

### Example 7 · The queen on g7 `[C8 L212]`

```text
  Position:  White: Kb1, Rd1, Rh1, Qf7, Nf5, Bd3, pawns a2, b3, c2, e4, f2, h6.
             Black: Kh8, Ng8, Qe5, Rd7, Rb4, Nc5, pawns a5, f6, g5, h7. White
             to move.
  Line:      1.Qg7+ Rxg7 2.hxg7#. The queen checks on g7, the rook takes it,
             and the pawn on h6 takes on g7 and mates.
  Idea:      The square g7 is watched by the knight on f5 and by the pawn on
             h6, so it is a killer square. The queen offer forces the rook to
             come there, and the pawn takes the rook and mates. The king has no
             square because the pawn on g7 and the pieces cover them all.
  Source:    Transcript position, board image sent 10.12.2026. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 8 · The queen on e6 `[C8 L212]`

```text
  Position:  White: Kg1, Qe6, Ra1, Rb1, Bb2, Nd4, pawns a2, b3, c4, f2, g2,
             h2. Black: Kh8, Qe7, Ra8, Rf8, Bd7, Ng4, pawns a6, b5, c5, f7,
             g7, h7. White to move.
  Line:      1.Ra8 Nf6 2.Rxf8+ Bxe6 3.Rxe8 Qxe8 4.Qxe8+ Nxe8 5.Rxe8#. The
             rook goes to a8, and the mate comes on e8.
  Idea:      The rook on the eighth rank takes the defenders one by one, and
             each capture comes with check. The last piece on the square is the
             mate.
  Source:    Resource file, puzzle 14011, Winawer-Schlechter 1895; first used
             in L73. FEN and line checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C5 L216]` Lecture on the David and Goliath mate, 12/9/2026. The examples are level 5 puzzles; the lecture's game is not in the files.
- `[C5 L217]` Lecture on a pawn mate in a Greco game, 12/9/2026. The examples are a level 9 puzzle and the game McDonnell against La Bourdonnais, London 1834.
- `[C5 L218]` Lecture on Henry Bird's game, London 1850, 12/9/2026. The examples are level 5 puzzles; the Bird game is not in the files.
- `[C8 L212]` Transcript: the lecture on the queen capture on a7 and the queen check on g7, sent 10.12.2026. The board image sent with it gave the position, which was checked with python-chess. Example 2 repeats puzzle 14011, first used in L73.

