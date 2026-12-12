# U060 · Mating patterns: why named mates save time

*Part 5: Combinations and checkmate patterns*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U051](../part-04/U051-back-rank.md) The back rank, [U058](U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](U059-mating-net.md) Building the mating net: take the escape squares

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *bishop pair* → [U144](../part-08/U144-bishop-pair.md); *luft* → [U197](../part-10/U197-luft.md).

**Merges 2 source lessons:** C12 L48 *Mating Patterns: The Names That Save Time*; C8 L41 *Learn The Mating Pattern*

## Key rules

- A pattern is a stored mate. `[C12 L48]`
- The back-rank mate is the commonest. `[C12 L48]`
- The knight mate is the quietest. `[C12 L48]`
- Every pattern has a guard. `[C12 L48]`

## The concept, point by point

1. A PATTERN IS A STORED MATE. See the shape, play the moves. `[C12 L48]`
2. THE BACK-RANK MATE IS THE COMMONEST. A king behind three pawns is mated by a rook or a queen on the last rank. `[C12 L48]`
3. THE ROOK ON h7, THE KNIGHT ON f6, THE MATE ON g8 is the Anastasia shape. `[C12 L48]`
4. THE KNIGHT MATE IS THE QUIETEST. A knight gives mate where a rook or a queen cannot follow. `[C12 L48]`
5. THE QUEEN SACRIFICE ON h7 IS THE DOOR. Give the queen, bring the rook, and the king has no square. `[C12 L48]`
6. EVERY PATTERN HAS A GUARD. Learn which square must be covered, and you can build the same net yourself. `[C12 L48]`
7. A known mating pattern gives you the target position before you calculate anything. `[C8 L41]`
8. When two bishops cross the king's squares, the mate is often already there. `[C8 L41]`
9. The pattern does not replace the line. It tells you where to look. `[C8 L41]`
10. A position can hide a pattern behind one extra move. Remove that move and the picture appears. `[C8 L41]`
11. Recognition is faster than calculation. That is why the patterns are worth learning. `[C8 L41]`
12. Calculation alone finds the same mate, but it takes longer. `[C8 L41]`

## Process: how to apply it

1. Look at the enemy king: which squares does he own? `[C12 L48]`
2. Cover the flight squares with your pieces. `[C12 L48]`
3. Find the sacrifice that pulls the last guard away. `[C12 L48]`
4. Give the check that has only one answer. `[C12 L48]`
5. Play the mate; do not look for anything better. `[C12 L48]`
6. Look at the king and name the pattern it resembles. `[C8 L41]`
7. List the pieces that the pattern needs. `[C8 L41]`
8. Find the missing piece or the missing square. `[C8 L41]`
9. Look for the forcing move that supplies it. `[C8 L41]`
10. Calculate the line to mate. `[C8 L41]`
11. If the pattern does not fit, calculate normally. `[C8 L41]`

## Tips

1. A king with three pawns in front of it is a back-rank target. `[C12 L48]`
2. h7 and g8 are the squares of the commonest net. `[C12 L48]`
3. A knight gives mate on f7, f2, g3 and h6 more often than anywhere else. `[C12 L48]`
4. Count the king's flight squares before you sacrifice. `[C12 L48]`
5. The mating piece is often the one you did not move. `[C12 L48]`
6. Two bishops that cross often mean mate. `[C8 L41]`
7. A sacrifice on f7 or g6 opens the pattern. `[C8 L41]`
8. The pattern is a candidate, not a proof. `[C8 L41]`
9. Learn one pattern well before the next. `[C8 L41]`

## When to use it

1. When the enemy king has no luft, that is, no free square. `[C12 L48]`
2. When a sacrifice pulls the defender of one square. `[C12 L48]`
3. When your rook and knight can reach h7 and f6. `[C12 L48]`
4. Two bishops point at the king: look for the crossing mate. `[C8 L41]`
5. A pawn stands in front of the king: look for the sacrifice that removes it. `[C8 L41]`
6. Your attack is slow: name the pattern and work back. `[C8 L41]`
7. You know the pattern: check the replies anyway. `[C8 L41]`

## Limits, exceptions and contrary cases

1. A pattern that does not fit is a trap for you. If the king has one flight square you did not count, the sacrifice loses. Before you give a piece for the net, name every square the king can use, and check that your own king is safe while you do it. `[C12 L48]`
2. A pattern can mislead. A player who sees a familiar picture may force the moves that fit it and miss a simpler win, as L1 [→U116]'s second example shows. The pattern proposes the move; the calculation proves it. `[C8 L41]`

## Examples

### Example 1 · The rook on h7 and the knight on f6 `[C12 L48]`

```text
  Position:  White: king b1, rooks f7 and g1, knight e4, pawns a3, b2, f4
             and h4. Black: king h8, rooks f3 and g8, knight d3, pawns
             a7, b7 and h6. White to move.
  Line:      1. Rh7+ Kxh7 2. Nf6+ Kh8 3. Rxg8#.
  Idea:      This is the Anastasia shape. The rook on h7 is given to pull
             the king forward, the knight checks on f6, and the rook g1
             mates on g8.
  Source:    Board from the puzzle file, checked with the engine:
             1. Rh7+ is its first choice, mate in 3.
```

### Example 2 · The knight mates on f2 `[C12 L48]`

```text
  Position:  White: king h1, rooks d1 and f1, knight c3, pawns a2, b2,
             c2, e4 and h2. Black: king e8, rooks g2 and g8, knight h3,
             pawns a7, b7, c7, e5 and h7. Black to move.
  Line:      1... Rg1+ 2. Rxg1 Nf2#.
  Idea:      The rook gives itself on g1 to close the first rank. The
             knight then mates on f2, where nothing can take it.
  Source:    Board from the puzzle file, checked with the engine:
             1... Rg1+ is its first choice, mate in 2.
```

### Example 3 · The queen goes, the knight mates `[C12 L48]`

```text
  Position:  White: king e1, queen a5, bishops f1 and g5, knight d5,
             pawns a2, b2, e4, g2 and h4. Black: king e8, rooks c8 and
             h8, bishops d7 and f8, knight h1, pawns a7, d6, e5, f7, g7
             and h7. White to move.
  Line:      1. Qd8+ Rxd8 2. Nc7#.
  Idea:      The queen is given on d8 to pull the rook off the eighth
             rank. The knight then mates on c7, and the king has no
             square.
  Source:    Board from the puzzle file, checked with the engine:
             1. Qd8+ is its first choice, mate in 2.
```

### Example 4 · The queen mates on the back rank `[C12 L48]`

```text
  Position:  White: king a2, queen e6, rook b3, bishop h6, knight e1,
             pawns a3, b2, d5, f2 and g5. Black: king h8, queen c1, rook
             a8, bishop e5, pawns c5, d6, g6 and h7. Black to move.
  Line:      1... Rxa3+ 2. bxa3 Qa1#.
  Idea:      The rook is given on a3 to pull the b2 pawn off the a-file.
             The queen then mates on a1, with the bishop e5 covering the
             escape square.
  Source:    Board from the puzzle file, checked with the engine:
             1... Rxa3+ is its first choice, mate in 2.
```

### Example 5 · The queen on h7 and the rook lift `[C12 L48]`

```text
  Position:  White: king a2, queen h1, rooks b7 and e3, bishop e6, pawns
             a3, b2 and c2. Black: king h8, queen f6, rook f8, bishop g7,
             knight d4, pawns a7, g6 and h7. White to move.
  Line:      1. Qxh7+ Kxh7 2. Rh3+ Qh4 3. Rxh4#.
  Idea:      The queen is given on h7 to pull the king forward. The rook
             e3 swings to h3 with check, and the black queen must block
             on h4, where the rook takes her and mates.
  Source:    Board from the puzzle file, checked with the engine:
             1. Qxh7+ is its first choice, mate in 3.
```

### Example 6 · The rook on h1 and the queen on g2 `[C12 L48]`

```text
  Position:  White: king g1, queen d1, rooks b3 and c1, pawns a2, b4,
             d4, e3, f2 and g3. Black: king g7, queen e6, rooks a7 and
             h8, pawns a6, b5, c6, d5, f3, f7 and g6. Black to move.
  Line:      1... Rh1+ 2. Kxh1 Qh3+ 3. Kg1 Qg2#.
  Idea:      The rook is given on h1 to pull the king to the h-file. The
             queen e6 comes to h3 with check, and then mates on g2.
  Source:    Board from the puzzle file, checked with the engine:
             1... Rh1+ is its first choice, mate in 3.
```

### Example 7 · The eighth rank with two rooks `[C12 L48]`

```text
  Position:  White: king g1, queen e7, rooks c1 and e1, bishop g2, pawns
             a2, b2, f2 and h2. Black: king g8, queen b6, rooks f5 and
             f8, pawns a7, b7, d5, f7, g7 and h7. White to move.
  Line:      1. Qxf8+ Kxf8 2. Rc8+ Qd8 3. Rxd8#.
  Idea:      The queen is given on f8 to clear the file for the rooks.
             Two rooks on the eighth rank mate a king with no luft.
  Source:    Board from the puzzle file, checked with the engine:
             1. Qxf8+ is its first choice, mate in 3.
```

### Example 8 · The other back-rank door `[C12 L48]`

```text
  Position:  White: king g1, queen e7, rooks a1 and c1, knight e5, pawns
             a3, e3, f2, g2 and h2. Black: king g8, queen b2, rooks c8
             and h8, bishop e8, pawns a7, b6, d4, f7, g7 and h7. White
             to move.
  Line:      1. Qxf7+ Bxf7 2. Rxc8+ Be8 3. Rxe8#.
  Idea:      The queen is given to pull the bishop away, and the rook
             takes c8 with check. The bishop must block on e8, where the
             same rook mates.
  Source:    Board from the puzzle file, checked with the engine:
             1. Qxf7+ is its first choice, mate in 3.
```

### Example 9 · The sacrifice on f6 `[C8 L41]`

```text
  Position:  White: Ke1, Ra1, Rh1, Bc4, Bg5, Nd5, Ne5, pawns a2, b2, c2, d3,
             e4, f2, g2, h2. Black: Ke8, Qd8, Ra8, Rh8, Bd1, Bf8, Nd4, Ne7,
             pawns a7, b7, c5, d6, f7, g7, h7. White to move.
  Line:      1.Nf6+ gxf6 2.Bxf7#. The knight sacrifice on f6 pulls the g-pawn,
             and the bishop mates on f7.
  Idea:      The pattern is the sacrifice in front of the castled king, with a
             bishop behind it. The g-pawn must take, and that opens the bishop's
             line. Knowing the picture makes the calculation short.
  Source:    Resource file, puzzle 10544, Buckle-Amateurs 1840. FEN and line
             checked with python-chess; mate confirmed.
```

### Example 10 · The rook on g6 `[C8 L41]`

```text
  Position:  White: Kg1, Qh6, Rd1, Rg3, Bf5, pawns a2, b2, e5, f2, g2, h5.
             Black: Kg8, Qh4, Rd4, Rd8, Ba6, Ng6, pawns a7, b6, c4, c7, e6,
             f7. White to move.
  Line:      1.Rxg6+ fxg6 2.Bxe6#. The rook takes on g6 and is taken, and the
             bishop mates on e6.
  Idea:      The sacrifice removes the guard of e6, and the mate is the second
             bishop pattern: the king is boxed in and one bishop is enough. The
             picture told White where to give the rook.
  Source:    Resource file, puzzle 10572, Bisguier-Kudrin 1985. FEN and line
             checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C12 L48]` From the section on mates and mating nets. A pattern is a mate you have already seen, so you do not calculate it again. The transcript names the nets; the eight boards here are real game positions from the puzzle file, and every line was checked with Stockfish 19.
- `[C8 L41]` Transcript: the lecture on the bishop mate after a rook check, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Both examples come from the resource file chesscalculaitoncourse-exercises.pgn.txt (puzzles 10544 and 10572). Each FEN and each line was run through python-chess.

