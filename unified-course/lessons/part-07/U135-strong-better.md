# U135 · When you see a good move, look for a better one

*Part 7: Calculation and evaluation*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](../part-04/U026-what-tactic.md) What a tactic is, and why tactics decide games, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U030](../part-04/U030-pin.md) The pin: absolute and relative, [U034](../part-04/U034-skewer.md) The skewer, [U037](../part-04/U037-discovered-check.md) Discovered check and double check, [U051](../part-04/U051-back-rank.md) The back rank, [U058](../part-05/U058-combination.md) Combinations: chains of motifs, and the sacrifice that forces, [U059](../part-05/U059-mating-net.md) Building the mating net: take the escape squares, [U097](../part-06/U097-principles-first.md) Why principles come before memorisation, and how the rules are shortcuts, [U098](../part-06/U098-opening-order.md) The order in your head: king safety, then the centre, then development, [U099](../part-06/U099-development.md) Development: what it really means and the development race, [U113](../part-06/U113-repertoire.md) Building a repertoire: tabiyas, plans and surprises, [U122](U122-candidate-order.md) The candidate order: checks, then captures, then threats, [U126](U126-common-squares.md) Common squares: the squares your pieces share, [U128](U128-lock-king.md) Lock the king: cages and locking moves

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *passed pawn* → [U168](../part-09/U168-passed-pawns.md).

**Merges 2 source lessons:** P37 G37 *If You See A Good Move, Look For A Better One*; C8 L97 *When You See A Strong Move, Look For A Stronger*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Look for the stronger move (course 37 lecture G37; course 8, lecture 97)

1. When you find a strong move, pause and search for a stronger one before you play it; if none exists, play the good one. A good move ends the search, which is exactly its danger. The lecture's reasoning about what the game is for: the goal is to win the KING, and checkmate is only the rule that stops you from doing it by force; so a move that wins the queen is a means, and if something wins the king it is better. A move that looks brilliant can be the reason you stop looking. The practical procedure when solving: count the material first, then look at checks, captures and threats (counting keeps you honest about who is actually winning). The model: a knight fork on f7+ wins the queen with a discovered check, and it feels compulsory (one is a whole queen down, how can you not?); look further: a mating net exists that wins the king instead, and after it the queen never mattered. That is what "look for a better one" means in practice: not a marginally better move, a categorically better one. Limit: time pressure: in blitz the good move now beats the perfect move later, so the rule needs a clock you can afford to spend; when the strong move is also forcing (a check, a capture, a threat that cannot be met) the opponent has no counterplay and the search is cheap, but still do it; in a completely won position play the simplest continuation, since looking for the prettiest win is how won positions get thrown away. `[P37 G37]`
2. Course index notes carried in the source file. Chapter index (to extend as the course continues): Chapter 1 - Pawns, in this file (P1-P11); Chapter 2 - Knights (N12-N16); Chapter 3 - Bishops (B17-B21); Chapter 4 - Rooks (R22-R26); Chapter 5 - Queen (Q27-Q28); Chapter 6 - King (K29-K30); Chapter 7 - General principles (G31-G37). Running total: 37 principles written up, the complete course list. Known principles mentioned in the lectures so far but belonging to later chapters (recorded so they are not lost, to be expanded when the matching lecture arrives): advanced rook-endgame technique (escorting a passer with the king, cutting the king off, giving checks from behind: endgame chapter); opening repertoire choices and specific lines (openings course); tactical motifs (the f7/g7 attack patterns, back-rank mates, pin/skewer/fork recognition: tactics course). Now covered properly instead of deferred (from earlier lists): castle early and king safety (K29), the king as a strong endgame piece (K30), "do not develop the queen early" (Q27), quick development and doing no pointless pawn moves in the opening (G31, G32). `[P37 G37]`
3. Course 8, lecture 97: the checks revealed little, so the captures came next; most gained nothing; the knight capture on e6 was different: it took a pawn and opened a diagonal, and it made a shared square on f8, and the bishop mate on g6 followed. Then the rule applied again: look for a stronger move; the knight capture on g7 was mate at once. The strong capture was not the best move, and only a second look found the mate: a capture that wins a queen is good, a mate is better, and the checks tell you which is which. Procedure: list the checks, then the captures, take the capture that opens a line, look at the mate it prepares, look again (is there a mate in one?), calculate that first, take the material only if the mate fails. Tips: a queen won is not the game won; a capture can open a diagonal and make a shared square; look for the mate in one before the big capture; one more look costs nothing. Use it when a capture wins the queen (look for mate first), a pawn is in front of the king (take it), the king is caged (check every square), the game can end now (end it). Limit: looking for the stronger move on every turn costs time and the mate may not exist; the transcript's line is a forced mate; when the king has a square, the queen capture is the result. `[C8 L97]`

## Examples

### Example 1 · The queen on g6 `[C8 L97]`

```text
  Position:  White: Kh2, Qc2, Rf1, Rf7, Bh3, pawns a4, e5, g3. Black: Kh6, Qd5,
             Rd4, Rh8, Ng6, pawns a7, b6, c4. White to move.
  Line:      1.Qxg6+ Kxg6 2.R1f6+ Kg5 3.Rf5+ Kg6 4.R7f6+ Kh7 5.Rh5+ Kg7
             6.Rg5+ Kh7 7.Bf5#. The queen is given on g6, and the bishop mates
             on f5.
  Idea:      The queen sacrifice opens the king, and the rooks keep checking on
             the fifth and sixth ranks. The mate comes from a small piece.
  Source:    Resource file, puzzle 124, Nezhmetdinov-Kasparian 1955; first used
             in L79. FEN and line checked with python-chess; mate confirmed.
```

### Example 2 · The bishop on d6 `[C8 L97]`

```text
  Position:  White: Kg1, Qh7, Rb1, Re1, Bf4, Ng5, pawns a3, c3, d4, f2, g2.
             Black: Kf8, Qc4, Ra8, Rd8, Bf6, Bc8, pawns a7, b7, f5, f7, g6.
             White to move.
  Line:      1.Bd6+ Rxd6 2.Qh6+ Bg7 3.Nh7+ Kg8 4.Re8+ Bf8 5.Rxf8#. The bishop
             checks on d6 and is taken, and the mate comes on f8.
  Idea:      The bishop offer keeps the king on the back rank, and every check
             holds the lock. The last capture mates on f8.
  Source:    Resource file, puzzle 14379, Filip-Sliwa 1954; first used in L73.
             FEN and line checked with python-chess; mate confirmed.
```


## Where each part comes from

- `[C8 L97]` Transcript: the lecture on the knight capture on e6, sent 10.12.2026. Its position has no board image and no FEN, so it is not used. Example 1 repeats puzzle 124, first used in L79. Example 2 repeats puzzle 14379, first used in L73.

