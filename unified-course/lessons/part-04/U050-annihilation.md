# U050 · Annihilation and throwing a bomb

*Part 4: Tactical motifs*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *key square* → [U209](../part-12/U209-key-squares.md).

**Merges 1 source lesson:** C12 L52 *Throwing A Bomb: Land On The Mutual Square*

## Key rules

- The bomb is a self-blocking sacrifice. `[C12 L52]`
- The enemy has two guards. `[C12 L52]`
- Any capture helps you. `[C12 L52]`
- The piece that takes becomes a wall. `[C12 L52]`
- The bomb is often a bishop or a queen. `[C12 L52]`
- The threat is the mate, not the piece. `[C12 L52]`
- The enemy often resigns. `[C12 L52]`

## The concept, point by point

1. THE BOMB IS A SELF-BLOCKING SACRIFICE. Your piece stands on the square that both enemy pieces need, and it is usually lost. `[C12 L52]`
2. THE ENEMY HAS TWO GUARDS. One piece guards the mating square, the other guards a key square or a piece. Find where their lines cross. `[C12 L52]`
3. ANY CAPTURE HELPS YOU. If guard one takes, it closes its own line. If guard two takes, it closes the other line. `[C12 L52]`
4. THE PIECE THAT TAKES BECOMES A WALL. A rook or a bishop that steps onto the bomb square cannot guard its old square any more. `[C12 L52]`
5. THE BOMB IS OFTEN A BISHOP OR A QUEEN. These pieces work on long lines, so they land on the crossing point without losing time. `[C12 L52]`
6. THE THREAT IS THE MATE, NOT THE PIECE. Count the mate first, then find the square that both guards cover. `[C12 L52]`
7. THE ENEMY OFTEN RESIGNS. When every capture loses, the bomb ends the game. `[C12 L52]`

## Process: how to apply it

1. Find your mating square and name the enemy guards of it. `[C12 L52]`
2. Mark the square where the lines of those guards cross. `[C12 L52]`
3. Check that you can put a piece there and that the mate follows after every capture. `[C12 L52]`
4. Play the bomb and look at each capture in turn. `[C12 L52]`
5. Take the mate or the queen at the end. `[C12 L52]`

## Tips

1. Two guards of one mating square is a sign: look for their crossing point. `[C12 L52]`
2. A bomb that also attacks the queen is the best kind. `[C12 L52]`
3. After the bomb, the enemy piece on your square blocks its own line. That is the whole trick. `[C12 L52]`
4. Do not move the bomb piece again; it has done its work. `[C12 L52]`
5. If the enemy does not take, the mate or the queen follows at once. `[C12 L52]`

## When to use it

1. When two enemy pieces guard the same mating square. `[C12 L52]`
2. When a rook and a queen work together on one file or diagonal. `[C12 L52]`
3. When your attack needs one square cut, not one piece taken. `[C12 L52]`

## Limits, exceptions and contrary cases

1. A bomb on a square that only one guard covers is just a lost piece. Check that both enemy pieces need that square, and that the mate works after either capture. If the enemy can ignore the bomb and defend the mate, the idea fails, and you have given material for nothing. `[C12 L52]`

## Examples

### Example 1 · The bishop lands on c7 `[C12 L52]`

```text
  Position:  White: king g1, queen f3, rooks c1 and c2, bishop e5, pawns
             a5, b3, d3, g2 and h2. Black: king b5, queen d7, rooks c8
             and g8, bishop h6, pawns a6, b4, c5, d4 and h7. White to
             move.
  Line:      1. Bc7 Rxg2+ 2. Qxg2 Be3+ 3. Kh1 and Black has no defence.
  Idea:      The bishop stands on c7, the square that the rook c8 and
             the queen d7 both need. The rook cannot guard c5 and the
             queen cannot guard b7 any more, so the mate is ready.
  Source:    Board from the puzzle file, checked with the engine:
             1. Bc7 is its first choice, mate in 6.
```

### Example 2 · The bishop goes to g8 `[C12 L52]`

```text
  Position:  White: king g2, queen f5, rooks d1 and d2, bishop d5, pawns
             a2, b2, c3, e4, f2, g3 and h5. Black: king h8, queen f8,
             rooks b6 and d8, bishop g7, pawns a7, b5, c5, e5, f6, g5
             and h6. White to move.
  Line:      1. Bg8 Qxg8 2. Rxd8 Rb8 3. Rxg8+ Rxg8.
  Idea:      The bishop takes g8 and cuts the queen f8 from the rook d8.
             The rook on d1 is behind the bishop d5, so the eighth rank
             belongs to White.
  Source:    Board from the puzzle file, checked with the engine:
             1. Bg8 is its first choice, about +11.9.
```

### Example 3 · The bishop takes f8 `[C12 L52]`

```text
  Position:  White: king h1, queen h4, rooks h3 and f4, bishop h6, pawns
             a4, c3, c4, d3, e4, f5 and g2. Black: king h8, queen e8,
             rooks a8 and g8, knight f7, pawns a6, b7, c5, d6, e7, f6
             and h7. White to move.
  Line:      1. Bf8 Rg7 2. Bxg7+ Kxg7 3. Qxh7+ Kf8 4. Rg4.
  Idea:      The bishop steps between the queen e8 and the rook g8. The
             rook must step away, and the rook h3 and queen h4 then break
             the king's cover.
  Source:    Board from the puzzle file, checked with the engine:
             1. Bf8 is its first choice, about +13.
```

### Example 4 · The rook stands on e7 `[C12 L52]`

```text
  Position:  White: king g1, queen b7, rook e1, bishop b3, pawns a2, b2,
             f2, g2 and h3. Black: king g8, queen d7, rook f7, bishop
             g7, knight f6, pawns a7, g6 and h7. White to move.
  Line:      1. Re7 Qxb7 2. Rxb7 Ne4 3. Rxf7.
  Idea:      The rook takes e7, the square the queen d7 and the rook f7
             both need. The queen is attacked and the f7 rook is cut off;
             White wins the rook.
  Source:    Board from the puzzle file, checked with the engine:
             1. Re7 is its first choice, about +7.7.
```

### Example 5 · The knight jumps to e6 `[C12 L52]`

```text
  Position:  White: king b1, queen d3, rook g2, knights d7 and f4, pawns
             a3, b2, e3 and h4. Black: king h7, queen e7, rook c7,
             bishop h8, knight e4, pawns a6, b5, f7 and h6. White to
             move.
  Line:      1. Ne6 Bxb2 2. Qxe4+ f5 3. Nef8+ and the mate follows.
  Idea:      The knight lands on e6 between the queen e7 and the knight
             e4. Two pieces are attacked, and every defence loses to the
             mate on f8.
  Source:    Board from the puzzle file, checked with the engine:
             1. Ne6 is its first choice, mate in 9.
```

### Example 6 · The rook stands on d5 for Black `[C12 L52]`

```text
  Position:  White: king g1, queen d1, rooks c5 and g5, bishops d2 and
             e6, pawns a2, b2, b6 and f2. Black: king h8, queen h4, rooks
             d6 and f8, bishops b8 and c8, pawns a6, f3, g4 and g7.
             Black to move.
  Line:      1... Rd5 2. Rc7 Bxe6 3. Qe1 g3 and Black wins.
  Idea:      The rook stands on d5, the square the bishop c8 and the
             rook f8 both need. The bishop b8 stays shut and the attack
             on the white king cannot be met.
  Source:    Board from the puzzle file, checked with the engine:
             1... Rd5 is its first choice, about +10.8 for Black.
```

### Example 7 · The knight takes b6 `[C12 L52]`

```text
  Position:  White: king g1, queen d1, rooks a1 and b3, bishop f3,
             knights a4 and e2, pawns a2, d5, e4, f4, g3 and h2. Black:
             king g7, queen a7, rooks b4 and f8, knight g4, pawns d6,
             e7, f7, g6 and h7. White to move.
  Line:      1. Nb6 Qxb6+ 2. Qd4+ Qxd4+ 3. Nxd4.
  Idea:      The knight takes b6, the square that the queen a7 and the
             rook b4 both need. The queen must take, and the exchange on
             d4 leaves White a rook up.
  Source:    Board from the puzzle file, checked with the engine:
             1. Nb6 is its first choice, about +7.
```

### Example 8 · The knight steps to f3 `[C12 L52]`

```text
  Position:  White: king g1, rooks g2 and d7, bishop b2, knight e5,
             pawns a2, c4 and h2. Black: king g8, queen f6, rook f8,
             pawns a7, b6, c5, e4, g6 and h7. White to move.
  Line:      1. Nf3 Rf7 2. Bxf6 Rxd7 3. Ne1.
  Idea:      The knight steps to f3 and cuts the queen f6 from the rook
             f8. The queen is attacked and the rook on d7 is safe, so
             White wins the queen.
  Source:    Board from the puzzle file, checked with the engine:
             1. Nf3 is its first choice, about +7.4.
```


## Where each part comes from

- `[C12 L52]` From the section called throwing a bomb. Two enemy pieces guard the mating square. Find the square where their lines cross, the mutual square, and put a piece there. Whichever piece takes your piece cuts its own line, and the mate appears. The transcripts give twelve examples from master games. The eight boards here are real positions from the puzzle file, and every line was checked with Stockfish 19.

