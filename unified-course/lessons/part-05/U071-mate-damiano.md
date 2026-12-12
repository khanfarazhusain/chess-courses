# U071 · Damiano's mate

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U042](../part-04/U042-overload.md) The overloaded defender, [U043](../part-04/U043-interference.md) Interference: put a piece in the way, [U051](../part-04/U051-back-rank.md) The back rank, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](U059-mating-net.md) Building the mating net: take the escape squares, [U060](U060-mate-patterns.md) Mating patterns: why named mates save time

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *open file* → [U148](../part-08/U148-rook-files.md).

**Merges 3 source lessons:** C1 L104 *Damiano'S Mate: Queen, And One Pawn On The Sixth*; C1 L105 *Damiano'S Mate With The Bishop: Two Pieces Are Enough*; C5 L214 *The Damiano Mate*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Queen with the pawn on the sixth

1. The formula is three things: your queen checks on an open or semi-open file next to his king, your pawn is on the sixth rank (covering two escape squares), and the square a knight's move from the mating square is occupied by his own piece [L12, L8]; that last piece can be a rook, bishop or even his queen, never a knight, because a knight there would take your queen [L19]. The queen's job is the chase along the file: check, he steps, check again, and the mate lands on the same file two or three moves later [L22, L13]. The pawn is the cheapest helper in chess: it never moves again, covers two squares, and is why this mate is 500 years old and still winning [L3, L33]; a pawn guards the queen (a pawn on g6 supports her on h7), a pawn near his king is an attacking piece, and the lecture says pushing pawns at his king wins many fast games. The work is the file: a rook sacrifice on the back rank drags his king onto the file or clears the square the queen needs [L41, L38], and the net is his: his own piece on the knight-square and his own pawns do half the work [L62, L37]. His rook on the first rank takes one escape. Do not stop at material: a queen for a rook is nothing if the mate follows; look for a stronger move (Damiano: when you see a strong move, look for a stronger one); the mate is short, two or three moves. `[C1 L104, C5 L214]`
2. Procedure: when your pawn reaches the sixth near his king, look for the file first: which open file does your queen reach the seventh on? [L44, L85]; find the square beside his king and which pawn can guard it, count the squares his rook and pawns take; check the knight-square first: if empty, the pattern is not there yet, lure or force a piece onto it [L87, L35]; clear the other squares with a sacrifice and mate with the queen. Spend rooks freely: the lecture's exercises sacrifice one and sometimes two rooks to drag the king onto the file [L41, L19]; prefer mate to material; learn the ending by heart, the standard finish of a kingside attack with a sixth-rank pawn [L71, L16]. Use it when your pawns are near his king (you attack with pawns), his king has castled short, and a rook can cut the first rank. `[C1 L104, C5 L214]`
3. Limits: without the pawn on the sixth the queen alone gives checks until she runs out [L34, L27]; if his king can step off the file onto a square your pawn does not cover, the chase restarts and the advantage is gone [L35]; a pawn that guards the queen is useless if his king can take the pawn first, so check the order of moves. `[C1 L104, C5 L214]`

## Queen and bishop on a diagonal (course 1, lecture 105)

4. Only two pieces: the queen is the hunter and the guard, the bishop the helper on the same-colour diagonal; nothing else is required [L104, L49]. The king is always on the edge, the pattern an edge mate, and the queen takes the square next to him along the edge [L12, L13]. The two pieces connect on a diagonal and cover between them every square around him; the queen also blocks his escape herself [L31, L53]. The mating square is often guarded by him, so the work is removal: take the knight that defends the pawn, then the queen takes on the edge [L73, L37]. The second technique is interference: a bishop or rook between his queen and the mating square cuts the defence without capturing anything [L38, L72]. The third is the overload: his queen defends the mate square and the back rank; give her a second job with a rook on the eighth and the mate square falls [L37, L83]. And pins do the rest: the pawn guarding the mating square is pinned, so it cannot move, and the queen takes it [L75, L30]. `[C1 L105]`
5. Procedure: find the diagonal first: which square next to his king can your queen take, where your bishop already stands on that diagonal? [L49, L35]; list the defenders of that square and pick the cheapest way to remove each: capture, interfere, overload, pin [L43, L73]; prefer interference when the defender is a queen: it costs a tempo, not a piece, and also wins the file [L38, L72]; watch the double purpose: the move that cuts the defence often gives check, which makes the combination work [L81, L22]. Limits: the bishop must be on the same colour as the mating square (queen and bishop on different colours cannot split the squares [L49, L57]); a "sacrifice" that does not remove a real defender is just material lost [L34]. `[C1 L105]`

## Examples

### Example 1 · the classic (schematic) `[C1 L104]`

```text
  Position:  black king g8 with pawns f7 and h7; White pawn on f6 and a White
             queen able to reach g7.
  Line:      Qg7 is mate: the queen covers f8, h8 and g8, the pawn on f6
             covers e7, and his own pawns fill f7 and h7.
  Idea:      Queen on the file, pawn on the sixth, his piece on the knight
             square (L12, L33).
  Source:    mating patterns, Damiano exercises, schematic
```

### Example 2 · rook first, queen after (schematic) `[C1 L104]`

```text
  Position:  black king b8, his rook a8 and pawn a7; White pawn a6, with a
             White rook and queen able to use the a-file.
  Line:      Rxa8+ forces Kxa8 (he must recapture); Qa7 is then mate - the
             pawn on a6 covers b7 and the queen covers b8.
  Idea:      The sacrifice is the lure that puts the king on the queen's file
             (L41, L87).
  Source:    mating patterns, Damiano exercises, schematic
```

### Example 3 · interference on the defender (schematic) `[C1 L105]`

```text
  Position:  his king on g8; your queen can take on f7 but his queen guards
             f7; your bishop able to reach c4, cutting that diagonal.
  Line:      Bc4 interferes with the queen's defence (and gives check); he must
             answer, and Qxf7 is then mate with the bishop covering the
             escapes.
  Idea:      Cut the line, do not take the piece (L38, L72).
  Source:    mating patterns, Damiano-with-bishop exercises, schematic
```

### Example 4 · the pinned guard (schematic) `[C1 L105]`

```text
  Position:  his king g8, pawn g7 in front of him pinned by your bishop on the
             long diagonal; your queen able to reach h6 and then take g7.
  Line:      Qh6+ forces the king to g8; the pinned pawn cannot recapture, so
             Qxg7 is mate - the bishop holds the last square.
  Idea:      A pinned defender is not a defender (L75, L30).
  Source:    mating patterns, Damiano-with-bishop exercises, schematic
```

### Example 5 · The queen mates on g7 `[C5 L214]`

```text
  Position:  White Kc1, Qe7, Rf6, Bc3, Bg4, pawns b2 f2 g2 h2. Black Kh6,
             Qa2, Rb8, Rh8, Na6, pawns f4 f5 b6 c6 g6 a7 h7. White to
             move.
             FEN 1r5r/p3Q2p/npp2Rpk/5p2/5pB1/2B5/qP3PPP/2K5
  Line:      1.Rxg6+ Kxg6 2.Qg7 mate.
  Idea:      The rook sacrifice pulls the king to g6. The queen mates on
             g7, and the bishop on c3 guards her from the long diagonal.
  Source:    "Better coordinated attack wins out", level 5 file, puzzle 368.
```

### Example 6 · The queen mates on g7 `[C5 L214]`

```text
  Position:  White Kg1, Qd2, Re1, Rf2, Nf5, pawns a2 b2 c2 h2 g3. Black
             Kh8, Qd8, Rc8, Rf8, Ba6, Nc6, pawns d4 a5 b6 f7 h7. White to
             move.
             FEN 2rq1r1k/5p1p/bpn5/p4N2/3p4/6P1/PPPQ1R1P/4R1K1
  Line:      1.Qh6 Rg8 2.Re8 Qxe8 3.Qf6+ Rg7 4.Qxg7 mate.
  Idea:      The quiet queen move threatens mate. The rook sacrifice pulls
             the queen away, and the second rook guards the mating square.
  Source:    "Variation on a theme", level 9 file, puzzle 212.
```


## Where each part comes from

- `[C1 L104]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the mating-patterns section, Damiano's mate (over 500 years old) and its exercises. Sent 2026-12-07.
- `[C1 L105]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the mating-patterns section, Damiano's mate with the bishop. Sent 2026-12-07.
- `[C5 L214]` Lecture on the Damiano mate, with the author's own games, 12/9/2026. The examples are level 5 and level 9 puzzles; the author's games are not in the files.

