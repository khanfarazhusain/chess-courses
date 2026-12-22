# Puzzle round 1: Adam 2.0, practice set (hidden set is only scored, never studied)

| Puzzle | Right idea | Taught in course? | Why Adam 2.0 missed it |
|---|---|---|---|
| wMupy | Promote to a queen (he played a rook) | Yes: M32, M33 | Bug: his look-ahead only knew queen promotions, so a rook looked just as good. FIXED. |
| fTSBw | In-between move (exf6) before recapturing | Yes: M25 Zwischenzug | No step makes him look for in-between moves before recapturing; look-ahead too short. |
| TmnLp | Noah's Ark trap: pawns trap the b3 bishop | Only in general: M28 Trapping a Piece | The trap closes three moves later with quiet pawn moves. |
| qoG6H | Noah's Ark trap again | Only in general: M28 | Same. Found when given more time. |
| 1CrPy | Discovered attack on the long diagonal | Yes: M16 | Look-ahead too short (Strong mode finds it with more time). |
| MWdpD | Queen check that keeps the gain | Yes: M80 checks first | Look-ahead too short (Strong mode finds it with more time). |

## Missing teaching to add to the course (draft)
**Noah's Ark trap.** A bishop retreated to b3 (or b6) with pawns around it can be trapped: push ...c5 and ...c4 (c4, c5 for White). Before retreating a bishop there, count its escape squares after two enemy pawn moves. Before pushing, check that the queen or bishop really has no way out.

## Teaching Adam has but does not apply
**Before you recapture, look for a stronger check or threat (M25).**
