# Chess Course app

A phone app (PWA) with 5 tabs: **Home, Learn, Practice, Play, Settings**.
Plain HTML + CSS + JavaScript, no build step, same tech and look as the "64 Squares" app in `minds-eye-chess`.
It works offline after the first open and can be installed with "Add to Home Screen".

## What is in it now

| Tab | Status |
|---|---|
| Home | Streak, ELO, XP (with levels) and badges. All saved on the phone (localStorage). |
| Learn | The unified course: 234 lessons in 13 parts, study steps, recall quizzes, a lesson test, and daily spaced-repetition revision. |
| Practice | Empty page (hero + "coming soon"). |
| Play | Empty page (hero + "coming soon"). |
| Settings | Revision round size, save the whole course offline, backup / load / reset progress. |

## Run it on a computer

```
cd app
python3 -m http.server 8000
```
Open http://localhost:8000 in the browser. (Opening `index.html` directly also works, but offline mode needs a server.)

## Install it on a phone

1. Put the app online once. Easiest: on GitHub open this repo → **Settings → Pages** → Source "Deploy from a branch" → branch `main`, folder `/ (root)` → Save.
   After a minute the app is at `https://khanfarazhusain.github.io/chess-courses/app/`.
2. Open that link on the phone.
   - **Android (Chrome):** menu ⋮ → **Add to Home screen** / **Install app**.
   - **iPhone (Safari):** Share button → **Add to Home Screen**.
3. Open it from the home-screen icon. It runs full screen and works offline.

## Progress data (Home tab)

Saved in the phone's browser storage under the key `chesscourse.progress.v1`:

```
{ v:1, streak:{count,best,last,days}, elo:800, xp:0, badges:{id:date}, learn:{U###:{pass,stars,pos,missed}} }
```

- **Streak:** a day counts when the app is opened that day; missing a full day resets it to 1.
- **XP levels:** level 1→2 needs 50 XP, 2→3 needs 100, each level +50 more.
- **ELO:** starts at 800 with rank names (Beginner, Improver, Club player, ...).
- **Badges:** list in `BADGES` in `app.js`; each one has a rule and unlocks by itself.

Hooks for future features (call from any new code):

```js
Progress.addXP(20);        // add XP (also counts today for the streak)
Progress.setElo(950);      // set the ELO
Progress.award('my-id');   // give a badge by id
Progress.reset();          // clear all progress
```

## The course in Learn

The lessons come from `unified-course/lessons/` (the merged edition). A script turns them into app data:

```
python3 app/tools/build_course.py    # writes app/course/index.json and app/course/U###.json (needs: pip install chess)
python3 app/tools/verify_course.py   # checks every line of every lesson is in the app data
```

`verify_course.py` rebuilds each lesson line by line from the JSON and compares it with the lesson file (14,265 lines and example boxes), checks the lesson order against `SYLLABUS.md`, and that every review id is unique. It must print `OK`.

What the data holds: 234 lessons, 3,228 points, 155 glossary terms, 3,118 examples, every one on a board. 2,632 positions are read from the text and checked: the first move of the line is legal in them (python-chess), and 2,603 of them become a "find the move" question. The other 486 boards come from piece lists or move lists in the text, from an earlier example of the same game, from the pieces the text names (a schematic diagram), or are drawn by hand in `tools/board_overrides.json` when the text gives no exact position (169). The app shows a note under each board that is not an exact, checked position, 331 repeated examples, 1,579 source notes. Each point is split into study chunks of 1-3 sentences, and each chunk gets a fill-the-blank question (7,497 in all).

How a lesson is taught (`learn.js`):

1. **Study:** small steps, one chunk at a time. Every 4 points (or 10 glossary terms) a quick recall quiz asks each of them back; a wrong answer returns until it is right.
2. **Examples:** find the move on the board first (tap piece, tap square), then the line and idea are shown. Repeated examples from other lessons are shown again.
3. **Lesson test:** every point missed earlier, plus a sample of the rest and five board examples, mixed. Every answer must be right. Only then is the lesson passed and the next one opens (strict SYLLABUS order).
4. **Revision:** every point, term and example becomes a review card with an SM-2 schedule (1 day, 3 days, then longer by ease, capped at 120 days so cards keep coming back). "Today's revision" mixes due cards from all lessons (interleaved) in rounds of 20. Each review asks a different chunk or blank of the point, alternating fill-the-blank and free recall. "Weak points" repeats cards forgotten twice or more.
5. **Mastery and stars:** Learning (under 1 week), Getting there (1-3 weeks), Solid (3 weeks+). ★ passed, ★★ every card reached 1 week, ★★★ every card solid. "Read the whole lesson" shows everything with a mastery dot per point.

Saved on the phone: lesson progress in `P.learn[U] = { pass:'date', stars, pos, missed }`, review cards in `localStorage['chesscourse.srs.v1'].it[id] = [dueDay, intervalDays, ease×100, reps, lapses, timesAsked]` (ids `U028.p3`, `U001.g15`, `U028.e12`). XP: +2 per right answer, +30 per lesson passed, +5 per finished round. Eight course badges are added to Home.

When you change files, bump the cache name in `sw.js` (`chess-course-v3` → `v4`) so phones get the update.
