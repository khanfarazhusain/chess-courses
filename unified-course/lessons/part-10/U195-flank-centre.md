# U195 · Answer a flank attack in the centre

*Part 10: Attack and defence*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U011](../part-01/U011-castling.md) Castling, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U100](../part-06/U100-centre.md) The centre: occupy it or control it from a distance, [U101](../part-06/U101-threats-opening.md) Make threats: the move that costs him a move, [U152](../part-08/U152-space.md) Space: count the squares in his half; more space keep pieces, [U155](../part-08/U155-weakness-create.md) Weaknesses: only exploitable ones count, and how to create them, [U172](../part-09/U172-pawn-breaks.md) Pawn breaks: name the break you can play, [U181](U181-attack-prepare.md) Preparing the attack: weaknesses, pieces and the centre

**Merges 3 source lessons:** P37 P8 *Answer A Flank Attack With A Strike In The Centre*; C3 L28 *Answer The Attack Where It Is Not*; C3 L56 *Defend By Attacking The Pawns That Attack You*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Meet a wing attack with a central break (principle P8)

1. When the opponent starts pushing pawns on a wing, do not copy him on that wing: hit back in the centre. A wing attack only works if the centre is closed or stable. If the centre is still fluid, a flank advance is just a commitment: it weakens squares (g4 weakens f4, f3, h3, h4 around White's king) and takes time, while a central break opened in reply destroys the point of the wing attack and leaves the opponent's weaknesses behind for free. `[P37 P8]`
2. The model: 1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.d3 Nf6 5.h3 (fine, per P5) ... castling ... 6.g4?! - here ...d5! refutes it. The pawn on g5 is pointless once the attacked knight has gone, and every square g4 weakened belongs to Black. Generally: when the opponent spends moves on the flank, look for the central pawn break (...d5, ...e5, ...c5) before anything else. `[P37 P8]`
3. Limits: if the centre is locked or closed, a flank attack is legitimate (that is the standard rule for attacking on the side where you have more space). If the opponent has already prevented your central break (e.g. he has played Nc3 to control d5/e4 first), the central strike may not exist; then meet the flank attack directly. `[P37 P8]`

## An attack is a loan: counting what his pieces left (course 3, lecture 28)

4. AN ATTACK IS A LOAN: the pieces that go forward leave squares behind, and the counter-blow is aimed at the squares they left. THE COUNT IS WHAT HIS ATTACKING PIECES NO LONGER DEFEND, and which of your pieces can reach one of those squares in a single move. THE FIRST MOVE OF THE ANSWER IS USUALLY QUIET, taking a square from his attack before taking anything of his. THERE ARE TWO KINGS ON THE BOARD, and the side that reaches the enemy king first wins whatever the material says. SACRIFICING TO OPEN THE SQUARES AROUND HIS KING is normal when all his pieces are on the other wing, because none of them can come back. THE LAST BLOW IS A CHECK WITH THE PIECE HE STOPPED WATCHING, and it is usually the piece that has been sitting on his diagonal all game. `[C3 L28]`
5. When you are attacked, count his attacking pieces against your defenders before you defend; if the count favours you, look the other way. Look for the check that opens his king, not the move that blocks his threat. Keep one piece on the long diagonal towards his king, even if it does nothing for several moves. When his queen goes to the wing your bishop is not on, take the square that her retreat needs. `[C3 L28]`
6. Looking the other way is only right when the count is right. In this game Black's attack needed three pieces and had two squares to work with, which is why White could ignore it; against a queen, two rooks and a bishop with the file open, the same decision loses in five moves. The rule is the count and not the courage. `[C3 L28]`

## Defending against the storm pawns (course 3, lecture 56)

7. THE DEFENDER ATTACKS THE STORM PAWNS, not the king, since a pawn on g5 has no piece behind it once the f pawn has gone past it. THE QUEEN GOES TO b4 TO HIT THE SQUARES THE STORM NEEDS, and from b4 it looks at b2 behind the white king and f4 in front of the g pawn. THE PAWN IS THEN WON, and 35.hxg6 Nxg6 36.Qh3 Qxg5 takes the pawn that cost White two tempi and a hole on f5. A BISHOP ON g2 TAKES THE ROOK'S SQUARE, and after 27.Rf1 the reply 30...Bg2 drives the rook off the f file and covers f1 as well. THE KNIGHT GOES TO f8 TO COVER h7, and it is the only piece that can do that job, which is why it is worth spending two moves on. THE QUEEN TRADE ENDS THE ATTACK, and 37.Qe3 Qxe3 38.Nxe3 leaves Black a pawn up with the better bishop, which is enough to win. `[C3 L56]`
8. When his pawns come forward, count the squares they stop defending rather than the squares they attack. Put your queen where it touches his king's pawns from behind, especially the one in front of his castled position. Cover the square where his rook wants to land on the f file, since that rook is usually the whole attack. Trade queens the moment your king is safe, because a storm without queens is a pawn down. `[C3 L56]`
9. Limit: attacking the storm pawns is wrong when they are supported by a pawn and cannot be taken. Against g5 with a pawn on h4 and a bishop on the long diagonal, the pawn is a shield and the defence has to be on the other wing. `[C3 L56]`

## Examples

### Example 1 · the attack and the piece it ignored `[C3 L28]`

```text
  Position:  Rubinstein v Alekhine, Vienna 1922, round 10, after 20...Qg5.
             White: Kg1, Qc2, Rc1, Bc5, pawns a2, e3, f2, g2, h2. Black: Kf7,
             Qg5, Ra8, Bd5, pawns a6, b5, e6, g6, h7. White to move, with the
             bishop on c5 looking at f8 and Black's king on f7.
  Line:      21.g3 Qg4 22.f3 Bxf3 23.Rf1 e5, and every black piece except
             the rook is on the kingside with the white king hemmed in.
  Idea:      Black's queen and bishop are both attacking, and the pieces that
             could defend f8 and g7 are the ones doing the attacking.
  Source:    Rubinstein v Alekhine, Vienna 1922, 1-0
```

### Example 2 · the answer `[C3 L28]`

```text
  Position:  The same game, after 23...e5. White: Kg1, Qc2, Rf1, Bc5, pawns
             a2, d4, e3, g3, h2. Black: Kf7, Qg4, Ra8, Bf3, pawns a6, b5,
             e5, g6, h7. White to move, with one rook and one bishop each, and
             the black king standing on f7 with the bishop on c5 watching
             the dark squares around it.
  Line:      24.e4 Kg7 25.Qf2 Bxe4 26.Bf8+ Kg8 27.Qf7+ Kh8 28.Bg7 mate. The
             bishop that had stood on c5 since move 20 delivered the mate.
  Idea:      White never defended the king; the bishop on c5 was worth more
             than the rook, and the checks came from the piece Black had
             stopped watching.
  Source:    Rubinstein v Alekhine, Vienna 1922, 1-0
```

### Example 3 · the queen comes to b4 `[C3 L56]`

```text
  Position:  Ivanchuk v Kramnik, Linares 1997, round 6, after 28.Qh6. White:
             Kc1, Rf1, Bd3, Nc3, Qh6, pawns a2, b2, c2, g5, h4. Black: Kg8,
             Ra8, Bb7, Nf8, Qg4, pawns a6, b5, e6, f7, g6. White to move, with
             the white queen already on h6 and the g5 pawn advanced.
  Line:      29.Be2 Qh3 30.h5 Bg2 31.Rd1 Qf5 32.Rd3 b4 33.Nd1 Be4, and the rook
             has left the f file while the queenside pawns begin to roll.
  Idea:      Every black move either attacks a storm pawn or takes a square from
             a white piece, and the attack has produced nothing.
  Source:    Ivanchuk v Kramnik, Linares 1997, 0-1
```

### Example 4 · the queens come off `[C3 L56]`

```text
  Position:  The same game, after 36.Qh3. White: Kc1, Rd2, Be2, Nd1, Qh3,
             pawns a2, b2, c2. Black: Kg8, Ra8, Be4, Ng6, Qg5, pawns a6, b4, e6,
             f7. White to move, a pawn down with the queen on the edge.
  Line:      37.Qe3 Qxe3 38.Nxe3 a5 39.Rd4 f5 40.Ng4 Nf4 41.Bc4 Kg7, and Black
             is a pawn up with a bishop on e4 against a knight on g4.
  Idea:      The queen trade is the moment the defence is complete, because the
             white pieces have no squares left and the black king is safe.
  Source:    Ivanchuk v Kramnik, Linares 1997, 0-1
```


## Where each part comes from

- `[C3 L28]` A Gruenfeld in which Black spends every piece on the white king, White ignores all of it, and the game ends with mate on the other side.
- `[C3 L56]` A Sicilian with opposite-side castling in which White plays g4 and g5, and Black spends the next ten moves taking the storm apart from the front.

