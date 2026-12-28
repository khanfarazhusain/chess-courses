# U105 · Checks and open lines in the opening: two things not to do

*Part 6: The opening*

**Builds on:** [U001](../part-01/U001-glossary.md) First words: a glossary of every term in the course, [U003](../part-01/U003-board.md) The board, the pieces and the starting position, [U010](../part-01/U010-check-mate.md) Check, the three defences, and checkmate, [U011](../part-01/U011-castling.md) Castling, [U022](../part-03/U022-exchange-count.md) Judging an exchange: attackers, defenders and the last recapture, [U025](../part-03/U025-forcing-moves.md) Forcing moves: checks, captures and threats, [U026](../part-04/U026-what-tactic.md) What a tactic is, and why tactics decide games, [U028](../part-04/U028-fork.md) The fork: knight forks, check forks and triple forks, [U035](../part-04/U035-xray.md) The X-ray, [U036](../part-04/U036-discovered.md) The discovered attack, [U051](../part-04/U051-back-rank.md) The back rank, [U099](U099-development.md) Development: what it really means and the development race, [U100](U100-centre.md) The centre: occupy it or control it from a distance, [U101](U101-threats-opening.md) Make threats: the move that costs him a move

**Terms met here before their full lesson** (their basic meaning is in [U001](../part-01/U001-glossary.md), the glossary): *king in the centre* → [U107](U107-king-centre-punish.md); *open file* → [U148](../part-08/U148-rook-files.md); *backward pawn* → [U167](../part-09/U167-backward-pawn.md); *pawn break* → [U172](../part-09/U172-pawn-breaks.md); *bind* → [U174](../part-09/U174-struct-maroczy.md).

**Merges 3 source lessons:** C1 L27 *Checks And Open Lines In The Opening: Two Things Not To Do*; P37 P6 *Do Not Open The Centre While Your King Is In It*; C10 L134 *Bishop B5 Check In The Sicilian*

*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*

## Unnecessary checks

1. An unnecessary check is one he answers with a move he wanted anyway - block, capture or step aside, and the answer develops something. So most early checks backfire: he gets his king safer and his pieces out, and you have spent a move on a check that produced nothing. Before any check, ask what his three answers are and what each does for him; if one develops or wins a tempo, do not give it. Checks are for forcing something concrete - a king on the wrong square, a piece that must be lost, a mate; otherwise play a developing move. `[C1 L27]`
2. Checks are not bad in themselves: a check that forces the king to a worse square, or wins a piece by discovered attack, is the best move on the board; the target is the check played for its own sake. A check may also be chosen for style: in course 10 Adams plays 3.Bb5+ although it is not the top engine move, because it fits his positional style - Bb5+ avoids the sharp main lines, and 5...Bd7 6.Bxd7+ Qxd7 kept the position quiet with a small edge and no sharp variation. The best engine move is not always the best move for you: choose a variation that matches your style (as a positional player, Bb5+), and trade the bishops to steer away from tactics - trading bishops leads to calmer positions. `[C1 L27, C10 L134]`

## Opening lines: who benefits

3. An open position favours the better-developed side: open lines are highways for pieces, and the side with more pieces out uses them first. So open the position when you are ahead in development and keep it closed when you are behind - closed lines buy you the moves you still need - and if your opponent is behind, it is your job to open it before he catches up. Judge "open" yourself: count the pawn trades already made and the files without pawns; if you are ahead, trade pawns and open files, if behind, avoid pawn contact. A central break is an opening of the position, so make it when your pieces are ready. "Keep it closed" is not a plan, though: you still need a way to develop. `[C1 L27]`
4. Castle first, then open the centre: never open it while you are uncastled, and open it at once when he is. Do not exchange central pawns or create open central files while your own king is on the e-file. Opening the centre is how you fight for space, but it also opens files and diagonals straight to your king: a rook on the e-file then x-rays the king and every pawn or piece in front of it needs other defence, so the same break that is strong after castling is a liability before it. `[C1 L27, P37 P6]`
5. If you want ...d5 or exd5, castle first if at all possible, then play it: after castling the same idea is "totally justified" - a rook on e1 is no longer a threat, and the pawn can be defended by pieces or a rook from a8/a1 without exposing the king. Use the time you would spend on the break to finish development and get the king off the e-file. Exceptions: when the centre is already open and staying passive loses anyway, keep the king in the centre and counter-attack there, as you have nothing to protect; and when the king has an obviously safe square other than by castling (already-transposed endgames, long castling available later). `[P37 P6]`

## Course 10: the quiet road to a bind (Adams)

6. 9.c4 Nf6 10.Nc3 g6 11.d4 cxd4 12.Nxd4 Bg7 is a Maroczy bind, not a tactical position: play c4 and d4 for the bind, and with the bind press slowly. 24.e5 Ne8 25.cxd5 exd5 gave White a grip on the centre and a weak pawn on d5: fix the pawn before you attack it. 30...Nc7 was worse than Nxd4; 31.Nxc6 bxc6 32.Ne4 33.Nc5 put the knight on c5 for good - a knight on c5 in front of a backward pawn is the ideal square, a dream piece, so when he has a backward pawn put a knight in front of it, and when his knight is passive keep it passive. 36...f5 was a concession, and after 41.Nc5 Ra8 42.Na4 White won material - with a fork, not with a rush. The engines do not rate 3.Bb5+ highly and the position was only a small edge for a long time: the win came from d5 and f5, not from the bind alone. `[C10 L134]`

## Examples

### Example 1 · the check he wanted (schematic) `[C1 L27]`

```text
  Position:  White bishop goes to b5 with check; Black's two legal answers
             are ...c6 and ...Nc6.
  Line:      ...c6 attacks the bishop and prepares ...d5; ...Nc6 develops and
             covers the centre. Either way the bishop must move again, so
             White spent two moves on the bishop and Black spent one on a move
             he needed.
  Idea:      A check is only strong if his answer is worse than his plan. Here
             his answer IS his plan.
  Source:    Opening Phase Tips, check card, schematic
```

### Example 2 · open only when ready (schematic) `[C1 L27]`

```text
  Position:  Both sides have castled kingside, the centre is locked with
             pawns on d4/e4 against d5/e5, but White has four pieces developed
             and Black one.
  Line:      White should look for cxd5/exd5 or a pawn break to open files,
             because every open line leads to a White piece and only to
             Black's back rank. Black should avoid the trades and keep the
             pawns locked.
  Idea:      The pawn structure is a decision, not an accident: the side that
             is developed is the side that wants it open.
  Source:    Opening Phase Tips, open-position card, schematic
```

### Example 3 · The pawn on d5 `[C10 L134]`

```text
  Position:  White: Ke1, Qd1, Rc1, Rh1, Be3, Nc3, Nd4, pawns a2, b3,
        e5, f3, g2, h2. Black: Kg8, Qd7, Ra8, Rc8, Bg7, Nb8, Ne8, pawns
        a7, b7, d5, f7, g6, h7. White to move after e4 c5 Nf3 d6 Bb5+
        Bd7 Bxd7+ Qxd7 c4 Nf6 Nc3 g6 d4 cxd4 Nxd4 Bg7 f3 0-0 Be3 Rc8 b3
        e6 Rc1 d5 e5 Ne8 cxd5 exd5.
  Line:      f4 Nc6 0-0 Nc7
  Idea:      24.e5 and 25.cxd5 leave the d5 pawn fixed and weak. 29.f4
        and 30.0-0 bring the last pieces, and 30...Nc7 is a passive
        move with the knight on c5 waiting.
  Source:    Transcript 134; Adams against Williams, 2010, game 131 of
        the course resource.
```

### Example 4 · The knight on c5 `[C10 L134]`

```text
  Position:  White: Kg1, Qf3, Rc1, Rf1, Be3, Nc5, pawns a2, b3, e5, f4,
        g2, h2. Black: Kg8, Qe7, Ra8, Rc8, Bg7, Ne8, pawns a5, c6, d5,
        f7, g6, h7. White to move after e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+
        Qxd7 c4 Nf6 Nc3 g6 d4 cxd4 Nxd4 Bg7 f3 0-0 Be3 Rc8 b3 e6 Rc1 d5
        e5 Ne8 cxd5 exd5 f4 Nc6 0-0 Nc7 Nxc6 bxc6 Ne4 Ne8 Nc5 Qe7 Nd3
        Qe6 Qf3 a5 Nc5 Qe7.
  Line:      Bf2 Rab8 Qh3 f5 Qc3
  Idea:      The knight sits on c5 for good, and 45.Bf2 46.Qh3 attack
        the c6 pawn and h7. 46...f5 is forced, and 47.Qc3 leaves the
        knight on c5 with no rival.
  Source:    Transcript 134; the same game, game 131 of the course
        resource.
```


## Where each part comes from

- `[C1 L27]` "Chess Course! 13 COURSES in 1 [MASTER THE GAME]" - the unnecessary-check card and the open-position card. Sent 2026-12-07. Also: "Chess Mastery Manual: 400 to 3000 Elo", sent 2026-12-07.
- `[C10 L134]` Transcript 134 of this course, the lecture on Michael Adams against Simon Williams, the British Championship 2010, round ten, sent 11.12.2026. The game is game 131 of the course resource, and it was played out with python-chess, move by move.

