# The simple edition

The app's Learn tab shows the theory of each lesson from `U###.json` in this folder when the lesson has one.
It is the same theory as the lesson file (`lessons/part-NN/U###-*.md`), rewritten so that it is short, pointwise
and in easy words, with no course references. The lesson files, their examples and their source notes are not
changed; examples and board walkthroughs are shown exactly as before.

## Rules for writing a lesson

1. **Nothing is lost.** Every idea, rule, condition, exception, step, move, square, number and named phrase of
   every original point must be in the new points. When in doubt, keep it.
2. **Pointwise.** A point is one topic: a short lead line (`x`), then short bullets (`sub`), one idea per
   bullet, or numbered steps (`steps`). Use `steps` for any procedure ("what to do at the board"), one action
   per step, in order. Use either `sub` or `steps` in a point, not both. Aim for 2 to 7 bullets in a point; a bullet is one or two short sentences.
3. **Easy words.** Short sentences (aim for under 20 words), active voice, "you" and "he" (the opponent).
   Plain words: "stop" not "prevent", "use" not "exploit", "cash in" for "exploit a pin". Chess terms from the
   glossary stay (pin, fork, outpost, opposition...), because the course teaches them.
4. **As few points as possible.** Group bullets on the same topic under one point, and merge points that say
   the same thing; drop repeated words, filler and "story" sentences. Never merge away a condition or an
   exception. Fewer points means fewer review cards, so a lesson should usually have fewer (or no more)
   points than before, each easier to read.
5. **No references.** No course tags (`C5 L104`), no "course 8", "the course says", no lesson ids (`U032`),
   no "see lesson ...", no author or video names as sources. A named game whose moves are quoted becomes
   "In one game, ..." (the moves stay).
6. **Examples stay as they are.** Do not rewrite example positions, lines or ideas.

## File format

```json
{
  "id": "U030",
  "secs": [
    {"h": "What a pin is", "pts": [
      {"n": 1, "x": "Lead line.", "sub": ["bullet", "bullet"]},
      {"n": 2, "x": "How to do it:", "steps": ["first", "second"]}
    ]}
  ],
  "cover": {
    "U030.p1": [["short note of one idea of the original point", 1], ["another idea", [1, 2]]]
  }
}
```

- `n` runs 1, 2, 3 ... through the whole lesson. The app gives the point the review id `U030.p<n>`.
- `cover` is the proof that nothing is lost: for **every** original point (`U###.p<n>`, and `U###.para` for
  plain paragraphs), each idea it holds and the new point(s) that now hold that idea. An idea that is only a
  course reference or a note about the source files (which course or video it came from, how the files were
  merged) is mapped to `"ref"`: it is hidden on purpose and listed in `SIMPLE_COVERAGE.md`. Never use `"ref"`
  for chess content or study advice.

## The check

```bash
python3 unified-course/tools/simple_input.py U030     # the original theory of a lesson, with point ids
python3 unified-course/tools/verify_simple.py U030    # check one lesson
python3 unified-course/tools/verify_simple.py         # check all, write SIMPLE_COVERAGE.md
python3 app/tools/build_course.py && python3 app/tools/verify_course.py
```

`verify_simple.py` fails when an original point is missing from `cover`, when an idea points to a missing new
point, when a new point holds no original idea, when a move, square, number or quoted phrase of an original
point is not in the new points that cover it, or when a course reference is left in the new text.

## Lessons built from the owner's summary (`"mode": "summary"`)

166 lessons start from the course owner's own point-wise summary, then had every gap the checker found put
back. They have no `cover` map; instead the checker tests the whole lesson: every move, square, number and
quoted phrase of the original theory must be in the new text, and every clause of the original must share at
least half of its content words with one new point, or be listed in `confirm` (`[start of the clause, point]`,
or `"ref"` for a pure source note). In these files `x` may be empty when a point is only bullets.

U001 (the glossary) is not rewritten: its 155 short definitions are shown as before.
