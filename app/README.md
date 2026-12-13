# Chess Course app

A phone app (PWA) with 5 tabs: **Home, Learn, Practice, Play, Settings**.
Plain HTML + CSS + JavaScript, no build step, same tech and look as the "64 Squares" app in `minds-eye-chess`.
It works offline after the first open and can be installed with "Add to Home Screen".

## What is in it now

| Tab | Status |
|---|---|
| Home | Streak, ELO, XP (with levels) and badges. All saved on the phone (localStorage). |
| Learn | Design only, no lessons. The level-path design is saved in the code and shows up as soon as a course is added. |
| Practice | Empty page (hero + "coming soon"). |
| Play | Empty page (hero + "coming soon"). |
| Settings | Empty page (hero + "coming soon"). |

## Run it on a computer

```
cd app
python3 -m http.server 8000
```
Open http://localhost:8000 in the browser. (Opening `index.html` directly also works, but offline mode needs a server.)

To preview the saved Learn design with placeholder levels: http://localhost:8000/?demo#learn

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
{ v:1, streak:{count,best,last,days}, elo:800, xp:0, badges:{id:date}, learn:{levelId:{stars}} }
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

## Adding your course to Learn

Fill `COURSE` in `app.js`:

```js
const COURSE = { tracks: [
  { id: 'course', ic: '📘', title: 'Chess course', groups: [
    { ic: '🌱', title: 'Beginner', sub: 'Levels 1-4', cls: '', levels: [
      { id: 'L1', title: 'Board and pieces' },
      { id: 'L2', title: 'How pieces move' } ] } ] } ] };
```

`cls` picks the section colour (`''`, `c2` … `c6`). With 2 tracks the switcher at the top appears.
Stars per level are read from `P.learn[levelId].stars` (0-3).

When you change files, bump the cache name in `sw.js` (`chess-course-v1` → `v2`) so phones get the update.
