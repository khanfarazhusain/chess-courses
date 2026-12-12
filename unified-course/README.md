# The unified chess course

One course, from the rules of the game to master technique, built from the 14 course files in the root of this repository (about 1,600 lessons). Start at **[SYLLABUS.md](SYLLABUS.md)**, then read [U001](lessons/part-01/U001-glossary.md) and [U002](lessons/part-01/U002-course-frame.md).

| | |
|---|---|
| Unified lessons | 234, ids `U001` to `U234`, in 13 parts |
| Source lessons merged | 1,631 (every lesson, principle, rule block and file introduction) |
| Source points kept | 34,657 (each one printed, or merged into a point that contains all its words) |
| Source examples kept | 3,449 (3,118 printed whole; 331 were the same position and line used twice, printed once and pointed to) |
| Verification | [VERIFICATION.md](VERIFICATION.md), all checks pass |

## The merged edition

Every lesson now prints its points as merged statements (`merged/U###.md`), and `tools/merged.py` checks that every kept point of every lesson is named by a statement and that no id is unknown.

- **U002 to U139** were merged by hand: overlapping points from different courses became single statements that keep every move, square and course reference, with caveats such as "bank position checked with python-chess" kept.
- **U140 to U234** were merged by tool (`tools/auto_merge.py): one statement per source lecture, in the order of the lesson, with any sentence whose words already appear earlier in the lesson folded into the earlier statement. Nothing is dropped, but these lessons are less compact than the hand-merged ones and cross-course repeats that are worded differently are still printed twice.
- `how-to-play/tools/phase_rules.py` pulls the merged statements, so the guide shrinks as lessons are merged.

## The parts

1. The game and its rules (glossary, board, moves, check, castling, stalemate)
2. First checkmates (king and queen, king and rook, the ladder, two bishops, bishop and knight, the opposition)
3. Material, safety and forcing moves
4. Tactical motifs (double attack to the windmill, promotion, zugzwang, drawing tricks)
5. Combinations and checkmate patterns (about 40 named mates)
6. The opening (principles, development, centre, castling, gambits, Morphy's games, traps, repertoire)
7. Calculation and evaluation (candidate order, spices, common squares, liberation, locks, the drill banks)
8. Pieces and squares (outposts, bishops, files, the seventh rank, space, prophylaxis, weaknesses, exchanges)
9. Pawn structure (islands, doubled, isolated, backward and passed pawns, majorities, chains, breaks, named structures)
10. Attack and defence
11. Middlegame planning
12. Endgames (pawn endings, rook endings, minor pieces, fortresses, model endings)
13. The practical player (three rooms method, thinking system, clock, style, preparation, training)

## How it was built

- **One concept, one lesson.** Lessons from different courses that teach the same concept are merged into one unified lesson. Inside it, every point is grouped by its job (key rules, the concept point by point, process, tips, when to use it, limits and exceptions, examples, sources) and carries a tag such as `[C5 L104]`. A point is printed once when another course states it with every one of its words; then it carries both tags.
- **Strict order.** Each lesson depends only on earlier lessons. [U001](lessons/part-01/U001-glossary.md) defines every term in a beginner's order, so a term met before its full lesson (a pin inside an opening game, for instance) is already known in its basic form. Every lesson header lists the lessons it builds on and the terms it meets early.
- **Stable ids.** `U###` ids are permanent and can be cited by other guides. New material is added with a letter suffix (for example `U057a`), never by renumbering.

## Files

| Path | What it holds |
|---|---|
| `SYLLABUS.md` | every lesson in order, with its source lessons |
| `lessons/part-NN/U###-slug.md` | the lessons |
| `traceability/SOURCE_TO_UNIFIED.md` | every source lesson, in its file's order, with the unified lesson that holds it |
| `traceability/units.csv` | the same map as a table |
| `traceability/items.csv` | every source point and example (34,657 rows) with its unified lesson, section and status |
| `VERIFICATION.md` | the coverage and order report |
| `tools/` | the scripts: `parse_sources.py` → `classify.py` (with `taxonomy.py`, `overrides.py`) → `build.py` (with `glossary.py`, `intro.md`) → `verify.py` |
| `data/` | the parsed sources and the build output used by the checks |

To rebuild and re-verify from the repository root:

```bash
python3 unified-course/tools/parse_sources.py
python3 unified-course/tools/classify.py
python3 unified-course/tools/build.py
python3 unified-course/tools/verify.py
```
