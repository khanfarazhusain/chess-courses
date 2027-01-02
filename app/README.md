# Chess Course app

A phone app (PWA) with 5 tabs: **Home, Learn, Practice, Play, Settings**.
Plain HTML + CSS + JavaScript, no build step, same tech and look as the "64 Squares" app in `minds-eye-chess`.
It works offline after the first open and can be installed with "Add to Home Screen".

## What is in it now

| Tab | Status |
|---|---|
| Home | Streak, ELO, XP (with levels) and badges. All saved on the phone (localStorage). |
| Learn | The unified course: 234 lessons in 13 parts, study steps, recall quizzes, a lesson test, and daily spaced-repetition revision. |
| Practice | Course-linked practice: daily practice, every course example as an exercise, and unlimited Lichess puzzles per lesson. Only lessons passed in Learn unlock. See "Practice tab" below. |
| Play | Play a full game against any of the engines below, or watch two of them play each other, with each one's own strength setting. "Learn while playing" shows Adam's thinking for every move. See "Play tab" below. |
| Settings | Board look (2D/3D, tilt, 8 board colours, 5 piece styles, coordinates, legal-move dots, move animation), revision round size, save the whole course offline, backup / load / reset progress. |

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

Middlegame lessons B14A to B14G (Basics, after Lesson 14): written in `tools/basics_rooms.py`, checked with `tools/check_basics_rooms.py <stockfish>`, built with `python3 app/tools/build_basics_rooms.py`. Run that last one again after `build_basics.py`, which deletes B*.json and rewrites part 1.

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

When you change files, bump the cache name in `sw.js` (for example `chess-course-v10` → `v11`) so phones get the update.

**Openings are optional:** parts 2-5 (`OPEN`, 351 lessons) are always open and have their own progress. The main course (`MAIN`, 207 lessons) is what the big button, "Lesson n / 207", the lock order of the basics and the progress bar use. "Previous" and "Next lesson" stay inside the course of the lesson (`beside`).

## Calculate it step by step (every course example on the board)

Every example with a real position (not a schematic or hand-drawn board) has a **🧮 Calculate it step by step, the course way** button: in Learn (after you answer the example, in "Read the whole lesson", and on repeated examples) and in Practice. In the calculation lessons (Part 7, U116-U139) it is the main green button.

It opens the example on its own board (2D/3D, your theme and pieces) and walks through it with **Back / Next** (or the arrow keys, or a swipe on the board), with arrows and marked squares, in the order the course teaches (how-to-play section 1 "the move loop" and section 2 "the calculation protocol"):

1. **Look:** material count, loose pieces of both sides (green: his, red: ours), his king and its free squares.
2. **Candidates in the fixed order:** checks, then captures, then threats (U122), numbered on the board; each check with the number of his replies (U123), each candidate judged in one word after his best reply.
3. **What the course also tested:** the variations of the course's Line that try another move for us, played on the board, and why the course drops them.
4. **The line, move by move:** each of our moves with what it does (check and his replies, capture, threat, the pieces it frees, U127). Before each of his moves, **all his answers** (U131): his forcing answers, his three toughest defences with a one-word judgement each, whether the course line uses his best defence, and the course's own answer to his other tries (the variations in the Line), each shown on the board.
5. **Stop at a quiet position and judge it** (U121, U136): if the end of the line still has a check, a winning capture or a hanging piece, one more move is shown; then the material count and the judgement in one word (winning, better, equal, worse, losing, mates).
6. **The idea** in the course's words.

**🔭 Deep calculation** (the switch at the top of the walkthrough): Adam, the app's built-in engine, searches the same position with its deep method (`Engines.bestMove('adam', fen, {method:'engine', trace:true, all:true, level:4})`, a few seconds on the phone, no download). It shows every move ranked with a one-word verdict, the best lines move by move with all his answers searched, the course's move if the deep search ranks it lower, and the two methods side by side. The course way is the short, forcing calculation a person can do at the board; the deep calculation is how an engine looks at the same position.

The course-way moves are the course's own Line and variations, read by the same reader that checks every example (`unified-course/tools/check_examples.py`), so the board shows exactly what the course says. Stockfish is only used when building, to give the one-word judgements and name his toughest defence.

```
python3 app/tools/build_calc.py --engine path/to/stockfish [--nodes 120000] [--jobs 4] [--lesson U116 U123]
```
writes `app/course/calc/U###.json` (one file per lesson, loaded when a walkthrough is opened, saved by "Save the whole course offline") and `app/course/calc/index.json` (which examples have one). The step format is described at the top of `build_calc.py`; the player is `learn/calc-walk.js` and `learn/calc-walk.css`.

## Opening Trainer (`learn/trainer.js`, route `#learn/trainer`)

Learns one opening until every course line of it is remembered. Pick any of the 89 openings, as White or Black:
1 understand the main line, 2 play it from memory 3 times, 3 learn every line, 4 traps and plans, 5 exam. After the exam each line
comes back after 1, 3, 7 and 21 days; a forgotten line starts again from 1 day. When every line has passed the 21-day revision the opening gets 🏆.
Lines can be switched off. Saved in `P.trainer['O13b']` (opening + side); the fields are described at the top of `trainer.js`.

The lines are in `learn/train/<ID>.json`, built from the course by `python3 tools/build_trainer.py`. Run it after `build_opening.py`,
with `--engine` when a line was changed or added: Stockfish then checks the new moves (`tools/trainer_mistakes.json`), so a move that loses
is never taught as a good one but asked as "avoid the trap".

## Opening Repertoire (`learn/repertoire.js`, route `#learn/repertoire`)

89 openings, for White or Black. Each has one main line, and an answer to **every** legal move of the other side at each step of it (17,496 answers).
The moves played most in real games come first ("Learn these first", shares from Lichess games rated 1000 to 2000).
Moves with the same answer stand together with one short reason, so there are few things to remember: free pieces, "nobody guards e5",
and one usual answer per step. The lesson shows every answer on the board; the drill plays any of these moves and asks for the answer.
After the answer both show how the game can go on (three more moves of each side, with a reason for each).
An answer is known after 2 right in a row. Saved in `P.rep[id]`.

The Italian Game is written by hand. Its answers come from Stockfish 18 on GitHub Actions (`.github/workflows/opening-replies.yml`, 20 shards, `tools/opening_replies/engine.py`);
its merged report is saved as `tools/opening_replies/replies.json`. The groups and reasons are written by hand in `tools/opening_replies/italian.py`.
`python3 app/tools/opening_replies/build.py` checks them against the report and writes `learn/repertoire/O01.json`. It stops when a legal
Black move has no answer, or when an answer is more than 0.4 of a pawn below the engine's best move.

The lines after the answers are the engine's own lines from the report; `lines.py` plays out the few that were cut short (`lines.json`).

All other openings are built by `tools/opening_replies/build_all.py --replies DIR --counts DIR` from two runs on GitHub Actions:
`opening-replies-all.yml` (Stockfish, `engine_all.py`) and `opening-counts.yml` (how often each move is played, `count.py`). Download the artifacts of both
runs into two folders first. It shares one answer between moves when that costs at most 0.4 of a pawn, writes the reasons from the board, links a move that
leads into another opening, and adds counts and plan to `O01.json`. A main-line move the engine likes much less (mostly gambits) keeps its place and says so.

**Variations.** `build_all.py` also builds (`--variations O01,O02` only for these) every variation of the course (`engine_all.py --set variations`) as its own line with an answer to every
move: `learn/repertoire/<ID>-<line>.json`. The page of an opening groups them: the other side leaves the main line, your other choices, the main line goes on.

**FARAZ KHAN's own openings**: the Khan Gambit (`G29`, 1.b3 d5 2.Bb2 Nf6 3.e3 e6 4.g4) and the Khan Poisonous Knight (`O48`, 1.b3 Nf6 2.Bb2 e6 3.e3 Be7 4.Nf3 O-O 5.h4) are in
`tools/khan_openings.py`, with all 70 lines found for them (Level 8 of the lessons). Never remove one of these lines: `python3 tools/khan_openings.py` checks them.
**A new opening** needs no new run for the others: write its id in `tools/opening_replies/add-run.txt`; `.github/workflows/opening-add.yml` then makes the answers, the deep tree, the captures and the
Opening Lab only for it. Where nobody has played the moves yet, the tree follows the three best moves of the engine and the moves of the course (`tree.py --wide`).

**My repertoire** (`#learn/repertoire/mine`, `P.repMine`): one opening for White, one against 1.e4, one against 1.d4. The drill, the revision and the finder then use only these.
**Find my answer** (`/<ID>/find`): play the moves as they happened at the board; the same position by another order of moves is found too. Revision comes after 1, 3, 7, 21 and 60 days.
**Where I left my repertoire** (`/mine/games`): every saved game of the player (Play page, Lichess) is compared with these openings; the page shows the first own move that was not the
repertoire's, and drills these positions. A new slip counts as a missed answer, so it also comes first in the other drills (`P.repSeen`).

**Go deeper** (`/<ID>/deep`, `/play`, `/punish`, `learn/repertoire-deep.js`): the repertoire 10 to 15 moves on, along the moves that 4% or more of the players choose, with a link when
another order of moves gives the same position; a whole line played against the app; and the other side's mistakes to punish. Data `learn/repertoire/tree/`, made from `opening-tree.yml`
(`tree.py`) by `tree_build.py DIR`. Without this data the app does not show these pages. The sentences about single moves come from `reasons.py`.

**Coaches follow it** (`play/opening-line.js`): an opening chosen for Adam 2.0 or FHK (coach settings, or the strength settings of the opponent) is played from these lines; when the
game leaves them the engine thinks for itself. Data `learn/repertoire/follow/<ID>.json`, made by `node tools/opening_replies/follow.js`: run it again after `build_all.py` or `tree_build.py`.

**Understand it** (`/<ID>/coach`, `/<ID>/game`): plans of both sides, pawn breaks, where the pieces belong, the problem piece, trades, usual mistakes, the endgame, and a model game with
questions. The texts are written by hand in `tools/opening_replies/coach/<ID>.json`; `plans.py` gives the facts from the game library (what masters play from there),
`coach.py --engine SF` checks lines and questions with Stockfish and writes `learn/repertoire/coach/`.
**What grandmasters do here**, at the end of every line: where their pieces and pawns go in the next 12 moves and how the games ended, from the game library
(`plans.py --app` writes `learn/repertoire/masters/`).

## Learn like Adam (`learn/adam-course.js`, route `#learn/adam`)

A course in which the player finds Adam's moves. Every move goes through his six steps: Guard, Strike, Read, Aim, Improve, Move.

- 66 lessons in 9 parts: one whole move, each step alone, the 100 rules (20 lessons, 10 or more boards for each rule), which moves go on the list (7 lessons), rules that disagree,
  calculation (how to find his best answer, then 1, 2 and 3 moves deep, then without moving the pieces), quiet moves (what they are, how to find them), 10 grandmaster games, a final test.
- A whole game against any bot of the Play page, with Adam's questions on every move; today's practice (10 questions on the step missed most);
  Adam's thoughts on every move of an old game; three levels. Any rule can be tapped for its meaning, a board and its lesson.
- Basics first (`#learn/adam/basics`, `learn/adam-basics.js`): the 31 small skills inside the six steps (my loose pieces, every check, every capture, the phase, my least active piece ...).
- Seven more tools (`learn/adam-deep.js`, loaded after `adam-core.js` and `adam-motifs.js`): which move to calculate first (the five "spices" of `adam.js`), hidden lines, seven more tactics, the first ten moves with Noah's Ark, endings with pieces, zugzwang, and playing on the clock. 42 drills and 15 boards to play out. A drill can have a time limit (`limit`, seconds), an ending one clock for all my moves (`clock`), an opening counts as good while he does not stand better (`open`).
- Twenty-five more topics (`learn/adam-plans.js`, loaded after `adam-deep.js`): castled on opposite sides, stop his plan, rooks, two bishops, weak colour squares, the lonely d-pawn, few pawns against many, passed pawns, two weaknesses, space, the king in the middle, taking back, the queen, bishops of opposite colours, rook against small pieces, when a pawn step is good, the first moves of an ending, a little worse or ahead, more pictures of mate (18 in `PICS`, each with a test that the board really shows it), four rare tactics (windmill, desperado, cross-pin, staircase), keep the pressure, give for position, one pawn against a piece (with the Saavedra board), finish the opening, the last heavy piece (queen against rook, rook against bishop or knight). 132 drills, 22 more in topics of `adam-more.js` (trades, checks, best square, when to think, won games, sacrifices, structures, endings, after the game) and 31 kinds of boards to play out. A drill id may be used only once: the builder checks it. `JOBS` says when a plan is on the board and which moves do its work, with the conditions of Adam's own rules; boards are in `more.json` under `plans`.
- Seven more topics and single drills for older ones (`learn/adam-extra.js`, loaded after `adam-plans.js`): pins (use them, get out), his gift, after my own mistake, draws, the bishop sacrifice on h7, chase the king, two pawns side by side; King's Indian and Hedgehog, backward pawn and pawn islands, a real weakness, one guard more, a better move, two rules against each other, queen sacrifice, queen against pieces, bishop or knight, which ending, the triangle, the pawn race, short and long side, fourteen opening traps. 50 drills and 5 kinds of boards to play out.
- Five more topics and nine single drills (`learn/adam-round.js`, loaded after `adam-extra.js`): Adam's own openings (questions made from `engines/adam2/adam-book.js`), break the pawn shield, the board in my head, a line to its end, who stands better; doubled pawns, more pawns on one side, my trapped piece, the opposition from far away, the active rook, rook against two pawns.
- Six more topics (`learn/adam-skill.js`, loaded after `adam-round.js`): read the written moves, see the whole board, two tactics in one win (and a pawn that drives a guard away), endings with one kind of piece (pawns, queens, bishops of the same colour, knights), win or draw with few men (rows from the Syzygy endgame tables, which also checked all older boards with four men), at a real board (rules after the FIDE Laws of Chess, nerves, training).
- Two topics from real games (`learn/adam-games.js`, loaded after `adam-words.js`): no wasted move (`plans.best.waste`, `plans.ask.waste`: can he chase my piece straight back?) and the last look (`plans.best.last`: 158 mistakes from 195 Lichess games, sorted by the reason, checked with Stockfish).
- Shortcuts (`learn/adam-tips.js`, loaded after `adam-games.js`): two or three for each lesson, and the texts of the page "Speed plan" (`#learn/adam/speed`), which shows the ready practices that are still slower than their goal.
- The words of chess (`learn/adam-words.js`, loaded after `adam-skill.js`): 69 names with their meaning, and 13 of them found on real boards. The same file holds the topic of two pawns that can take each other (take, step past or leave, `plans.touch`) and the fortress practice with bishop and edge pawn (`plans.fort`, from ending tables), the two kinds of pin crossing out the bad move, the king with two goals (`plans.reti`, from ending tables), zugzwang for both sides (`plans.both`), mate in three, castling and quiet moves as tactics, rook and pawn against rook (`plans.rook`), a piece against three pawns (`plans.best.three`), attack with both kings on one side (`plans.best.same`), traps that cost nothing (`plans.bait`), rook and bishop against rook (`plans.rbr`, from the complete table of this ending), queen or rook at the goal (`plans.under`), a pawn that beats a rook (`plans.prun`), and the Carlsbad structure (`plans.carlwhite`, `plans.carlblack`).
- New boards without end (`learn/adam-live.js`, `feed()` in `adam-course.js`): while a drill is open, positions of the 31,000 grandmaster games (`learn/adam/spots.json` says where a master did a job) or drawn endings are checked with the Stockfish of the app on the device, and good ones join the lists of `more.json` in memory. It needs the Stockfish download (asked once); without it the checked boards come again. Puzzle drills have their own packs from the Lichess database (CC0), `learn/adam/puz/<drill>-<n>.json`, 250 puzzles each, a new file after every 200 answers. The last 400 boards of a skill are not asked again (`bas[id].seen`, short hashes).
- The order of the course: basics, lessons, tools, 100 rules, final exam ("My way through the course" on the first page). `AdamMore.CHAPTERS` puts the tools in nine parts, `first` of a topic names the topics to know before, `rules` its rules, and each topic page links to the next one. The big button on the first page is `nextStep()`: the small skills the next lesson needs, the lesson (done from 70% on), the test on the basics, the tools part by part with a small test after each part (`#learn/adam/test/<part>`, 10 questions, 8 to pass), the rules, the exam.
- A ready skill comes back after 1, 3, 7 and 21 days (`box` and `due` of a skill, `reviewed()`). Today's practice asks up to six of them first, then the weakest step. A wrong answer in a low box: the skill has to be trained again.
- Final exam (`#learn/adam/exam`): about 72 questions from every part (6 steps, 4 basics, 8 rules, 1 or 2 for each topic), one try each and no hints, saved after every answer; 80% is a pass. Then three boards to play out. The result links to the practice for each missed question. Saved as `P.adam.exam`.
- Adam's tools (`#learn/adam/t/<topic>`, `learn/adam-more.js`): fifteen topics for what Adam does after he has seen something: stop a threat, tactics by name, attack the king (20 mate pictures, 43 whole attacks at `#learn/adam/attack/next`), plan, best square, endings, pawn structures, sacrifices, trades, when to think, checks, win a won game, stop an attack, save a lost game, after the game. 79 drills without end; boards come from games, from the puzzle pack (`practice/lichess`, read only) and from `learn/adam/more.json` (source `tools/adam_course/more.json`, checked with Stockfish, built by `tools/build_adam_course.js`).
- Play it to the end (`#learn/adam/end/<id>`): 17 endings, won games and lost games against Stockfish (Adam when it is not downloaded). A move that throws the result away is shown and taken back.
- After the game (`#learn/adam/t/review`): `Engines.adam2.review` names the step that was forgotten at each mistake and links to its practice.
  Each has an explanation, shortcuts and boards without end (`#learn/adam/b/<id>`, all together `b/mix`). A skill is ready when 18 of the last 20 answers are right at the first try.
  A lesson shows the skills it needs first (`AdamBasics.needs`); "Start the lesson anyway" skips that.
- 100 rules by heart (`#learn/adam/mem`): five new rules at a time, asked again after 0, 1, 3, 7 and 21 days, first as a choice and at the end aloud; the wake-up quiz asks 10 rules with 5 seconds each.
- Practice without end (`#learn/adam/practice`): positions of every recorded game that Adam played (`Games.list()`, his side; in Lichess games
  the player's side). New games join by themselves, also the games played inside this course. The other source is the grandmaster library.
- `AdamGen.reading(p)` reads a board in seven looks (pieces, phase, kings, centre, pawns, files, activity) and says what follows from each.
- `AdamGen.candList(p)` sorts every legal move with the same tests as Adam's engine (check, capture, threat, strong quiet move, one safe move, not on the list) and says why.
- `AdamGen.stepQs(p)` holds all questions inside the six steps with Adam's answer and the arrows and rings that show it on the board.
- The calculation is shown as in Puzzle Lab (`openWalk` in `adam-course.js`): numbered arrow, the piece moves, Play / Pause / Move, or arrows only.
- `learn/adam-gen.js` turns an answer of Adam 2.0 into questions. It works on any position, also in a live game, and changes nothing in the engine.
- Saved in `P.adam` (`lv` level, `pace`, `les` lessons done, `st` right/asked for each step, `miss`, `day`, `game`, `set`, `test`, `prac` practice without end, `bas` basics, `mem` rules by heart, `skip` lessons started without the basics).

The data is in `learn/adam/*.json`, built by `node tools/build_adam_course.js` from `tools/adam_course/`: `rules.js` (the rules in plain words),
`boards.json` (boards for the rules, checked with Stockfish), `positions.json` (Adam's own answers), `quiet.json` (quiet moves, checked with Stockfish), `lessons.js`, `games.json`.
When Adam's method or the course changes, change `rules.js` too, make `positions.json` again with `AdamGen.pack`, and build.

## Burger Technique (`burger/`, routes `#learn/burger...`, and Burger Lab at `burger-lab/`)

One way of looking at every position: **1 Count** the material, **2 Targets** with five fingers (loose pieces, lines, guards, king, squares), then turn the board round and find your own, **3 Move**, then a safety check. The course ends with `g5`, "How to play a game".

- `scan.js` (`BurgerScan`): `scan(fen)` gives material, both sides' targets and the threat score; `does(fen, uci)` says what a move does to the targets. Works in Node too. The coach card in Play uses the same file ("🍔 Burger", and "The target you missed" after a mistake), whichever coach is chosen.
- `patterns.js`: the 24 patterns of the target repertoire. `cards.js`: their texts. `course.js`: lessons `m` method, 24 patterns, `t` target drills, `d` seeing ahead, `e` dream states, `x` mixed, `g` whole games. `burger.js`: player, tasks and memory (revision after 1, 2, 4, 8 and 16 days; saved in `P.burger`). `depth.js`: depth, covered board, slow drill, won or drawn. `lab.js`: the lab (board, buttons right under it, then the words; all in one window, settings in the bar on top). Lessons use the same layout (`Burger.fit`), with a lesson bar on top: previous, all lessons, next.
- The final exam opens when all 24 patterns are known (80% to pass).
- `data/`: puzzles from the Lichess database, each checked with Stockfish 17.1; endings checked with Syzygy tablebases. Rebuild with the tools in `tools/burger/` (`merge.py`, `engine.py`, `dreams.py`, then `build.js`).
- GitHub workflows: "Burger course test" plays through every lesson and trainer in a browser (`tools/burger/test.mjs`); "Coaches on the burger puzzles" measures how often each coach finds the first move (`tools/burger/bench.js`).

Upgrade (lessons and lab): eight micro-geometry lessons on 10,000 more puzzles (`data/geo.json`), ten quiet middlegame targets found in Stockfish-checked positions (`data/quiet.json`, `upgrade.js`), targets in the app's own openings, middlegames and endings, ten pawn structures, sixty picture drills (`drills.json`), nine theory endings checked with the Syzygy tablebase (`endgames.json`, workflow `burger-endgames`), 12,372 puzzles in the 64 course themes (`data/themes.json`), 3,820 positions of the app's own exercises (`coursex.json`), and `burger-mine/`: paste a game and every big mistake becomes a lesson.

## Practice tab

Code in `practice/`, loaded after `learn.js` (it reuses `loadLesson`, `passed`, `boardHTML`, ...). Only lessons you have **passed** in Learn (`P.learn[U].pass`) open their practice, so practice grows as lessons are completed.

- **Daily practice:** a new set every day: course examples that are due again (spaced: 1, 3, 7, 14, 30, 60, 120 days; a miss starts again at 1 day), new examples from the lessons passed most recently, and 5 puzzles on those lessons' themes. A lesson passed during the day adds its examples to today's set.
- **Course practice, per lesson:**
  1. **Course examples:** every example of the lesson (3,118 in the course, plus the 331 "same position" repeats, shown in the lesson that points to them and sharing progress with the original). 2,603 are "find the move" on the board; the others show the position (the board when it is exact, else in words), then the line and idea, and you mark whether you had it.
  2. **More like this (unlimited):** puzzles from the Lichess puzzle database with the lesson's themes (`practice/themes.json`, made by `practice/tools/lesson_themes.py`). Online, new puzzles come from `lichess.org/api/puzzle/batch/<theme>` (no login needed); offline, the pack in `practice/lichess/` is used (saved for offline by `sw.js`). Done puzzles are remembered and not shown again; the difficulty follows your puzzle rating.
- Saved on the phone in `chesscourse.practice.v1`. `Practice.reset()` in the console clears it.

Licences: the Lichess puzzle database is CC0 (public domain). `practice/chess.js` is chess.js 0.13.4 (BSD-2-Clause, see `practice/chess.js.LICENSE`).

Rebuild and check:

```
python3 app/practice/tools/lesson_themes.py      # lesson -> Lichess themes
python3 app/practice/tools/build_practice.py     # Section 1 list from app/course (run after build_course.py)
python3 app/practice/tools/build_pack.py lichess_db_puzzle.csv   # offline puzzle pack (needs python-chess)
python3 app/practice/tools/verify_practice.py    # every course example is in Section 1, answers legal
```

The GitHub Action `practice-pack.yml` rebuilds the pack from the full Lichess database (now 25,076 puzzles in 64 themes, about 2.4 MB, so every lesson has offline puzzles of its own themes). `build_pack.py --mec ../minds-eye-chess/packs/puz` is a fallback that uses the smaller Lichess subset in `minds-eye-chess`.

## Play tab

Code in `play/play.js` and `play/play.css`. Pick an opponent, set its strength, pick a colour (White, Black or Random) and play.

| Opponent | Strength setting in the Play tab | Changes your Elo? |
|---|---|---|
| Stockfish 19 | Elo 1320-3190 (Stockfish's own UCI_Elo) or Skill level 0-20 | Elo mode: yes · Skill mode: no |
| Patricia 5.1 | Elo 500-3000 (Patricia's own levels; the nearest one is used) | yes |
| FHK (own engine, built in) | Level 1-5: 2 or 4 half-moves deep, then 0.3 s, 1 s, 3 s (no Elo; levels 3-5 are very strong) | no |
| Leela Chess Zero | Nodes 1 / 10 / 50 / 150 / 400 (no Elo; strong but not human-like) | no |
| Maia-3 | Elo 600-2600 (the model's rating input; human-like) | yes |
| DSC | "Copies players rated" 2200-2800 (a model input, not a measured Elo) | no |
| chess-autocomplete 91M / 350M | "Copies players rated" 1000-2500 (a model input, not a measured Elo) | no |

The three human-like bots also have **Varied moves** (temperature 1: the move is picked at random by its probability,
instead of always the most likely one).

The board: tap a piece then a square, or drag it. Legal moves are dotted, the last move and a king in check are
coloured, and a pawn reaching the last rank asks which piece to take. All rules come from chess.js: castling,
en passant, promotion, check, mate, stalemate, the 50-move rule, threefold repetition and insufficient material.
**Clock**: None, 1+0, 3+2, 5+0, 10+0 or 15+10 (minutes + seconds added per move), in both modes. The clocks show in the
player bars, the running one is outlined and turns red under 20 seconds, and whoever runs out of time loses (a draw if
the other side has no mating material). In computer vs computer a clock runs only while that engine thinks. Adam adapts
to its clock (see Adam's README).
Buttons: Undo (takes back your move and the engine's reply), Flip, Resign, New game; after the game Play again,
Change and Copy PGN. If the opponent is not downloaded yet, Start shows the download prompt with its size.
The engine always thinks in its own worker, so the screen never freezes. The game in progress is saved and comes back
after closing the app.

**My games** (`play/games.js`) has a **Download all … games (PGN)** button: one PGN file with every saved game of the open tab (All, vs Comp, Comp v Comp or Lichess).

After a game (10 plies or more): +20 XP for a win, +10 for a draw, +5 for a loss. Games against an opponent with a real
Elo setting and without takebacks change the Home ELO (Elo formula, K = 24). The last 100 results are kept in
`localStorage['chesscourse.play.v1'].hist`. Hook for other features:

```js
Play.onResult = r => { /* r = {date, eng, engName, level, color, result, score, why, moves, rated, oppElo, eloBefore, eloAfter, xp, pgn} */ };
Play.history();   // saved results, newest first
```

### Computer vs computer

The switch at the top of Play chooses **You vs computer** or **Computer vs computer**. In computer vs computer you pick
the engine and its strength (Elo, level, skill or nodes, the same settings as above) for White and for Black separately,
even the same engine twice at different strengths, and watch. Buttons: Play / Pause, One move (while paused), speed
(Slow, Normal, Fast), Flip and New; after the game Play again, Change and Copy PGN. No rating and no XP; the last results
are listed under "Computer games".

### Winning strip

`play/strip.js`: a 4px white and black strip in the gap above the board shows who is winning (White's share from the left, orange tick = middle).
Adam 2.0's search judges each position for 250 ms in its own worker. The switch is on the setup page and under the board, saved in `chesscourse.strip.v1`.
On Lichess it shows only against the Lichess computer or after the game.

### Learn while playing

`play/learn-play.js`. Turn it on in the Play setup or with the 🎓 button under the game board, in either mode. For every
move of the game it shows, on its own board (2D or 3D, the app's board), how **Adam** thinks about that position:

1. Step 1-3 of the move loop, one question per step on the board: what his moved piece attacks, what it stopped defending, which line it opened or closed, the new squares it took, his mate and material threats, his long-range pieces traced through pieces, the squares his pawns attack, intruders; the material count, every piece of both sides with attackers and real defenders, pins, alignments, the squares each piece has; his undefended, equally attacked and loose pieces, his king zone and open files, what is wrong with his pieces, my resources, his weak pawns.
2. The room (opening, middlegame, endgame): every test Adam asks and its answer.
3. The rule sets of the room with every rule, which ones fire on some move, and the facts of the position the rules read.
4. The candidates in their fixed order, each forcing move with why it is in its group, then each forcing move's five spices (yes or no), then the key-moment triggers of section 2, and in step 7 his checks, captures and threats against the chosen move one by one.
5. The calculation of **every** candidate: all of his replies with their values (and which were proved good enough and
   cut short by the search), the expected line drawn as numbered arrows, the value in one word, kept or dropped.
   With detail "Every ply" each move of each line is its own step on the board.
5b. **Structure and plan**: the named pawn structure, the kind of centre, the clock, and Adam's written three-move plan (worst piece, pawn break, target) as arrows. **Name the tactics**: every move's tactic and mating pattern (and book moves), then one step per name with its squares on the board.
6. The 0.7-pawn gate (kept and dropped moves), every rule that fired on every kept move with its points, the ranking,
   his best answer (step 7) and the move (step 8). For a move by you or another engine, the last step compares it
   with Adam's choice (its value, rank and the rules it followed or broke).

Controls: first / previous / next / latest move (Live follows the game), first / previous / next / last step, autoplay
(0.5×-4×), a step slider, jump buttons for each part, step-by-step or full list view, detail (Summary, Every move, Every
ply), Adam's level for other players' moves, arrows on/off, safe moves as arrows, autoplay each new move, and in
computer vs computer "wait while the explanation plays". Keyboard: ← → steps, Shift+↑ ↓ moves.

For Adam's own moves the trace is the thinking that chose the move (`trace: true`); for other moves Adam thinks about
the same position in its worker. It is all built in and works offline. Adam's trace:

```js
Engines.bestMove('adam', fen, {level, moves, fens, trace: true, all: true})
// -> {...the usual result, loop[i].marks (squares and arrows per step), phase.detail.tests,
//     trace: {fen, me, depth, checks, extra, keyMoment, gate, best, sets, facts, pick,
//             cands: [{uci, san, kind, order, calc, line, replies, cut, out, rules, ruleSum, score, spices, nodes, motifs, mateName, lineMate, book}],
//             structure, centre, plan, clock}}
```

In course mode Adam 2.0 (`engines/adam2/`) also returns `quietTie`: the quiet moves about as good as the one it played,
as `[{uci, san, v, hints}]` with the played move first, or `null`. The hints are those of lesson M34. Puzzle Lab, the coach
and the Why card in Play show them.

## Chess engines (`app/engines/`)

These engines and bots run on the phone, each in its own Web Worker, started only when first asked for a move:

| Engine | Files | Download | Strength setting |
|---|---|---|---|
| Stockfish 19 lite, single thread (npm `stockfish` 19.0.2) | `engines/stockfish/` | about 1.9 MB | `{elo: 1320-3190}` (UCI_LimitStrength) or `{skill: 0-20}`, plus `movetime` or `depth` |
| Maia-3 23M, human-like (ONNX fp16, via ONNX Runtime Web 1.31.1, WASM) | `engines/ort/` + model from Hugging Face (pinned commit, SHA-256 checked) | about 61 MB | `{elo: 600-2600, oppElo, temperature}` |
| ChessDS DSC-23M-FEN, human-like, trained on 2200+ online and 2400+ classical games (our ONNX conversion, fp16 weights, WASM) | `engines/dsc/` (served from this site) + `engines/ort/` | about 60 MB (15 MB of it shared with Maia-3) | `{whiteElo, blackElo, timeControl, history, temperature}` |
| chess-autocomplete 91M, human-like, reads the whole move list (official int8 ONNX, WebGPU, WASM fallback) | `engines/ort/` WebGPU build + model from Hugging Face (pinned, SHA-256 checked) | about 145 MB | `{moves, whiteElo, blackElo: 1000-2500, timeControl, temperature}` |
| chess-autocomplete 350M, same but bigger (for computers) | same | about 386 MB | same |
| Patricia 5.1, aggressive alpha-beta + NNUE (MIT), our WebAssembly build with SIMD (`engines/more-engines.js`) | `engines/patricia/` | about 4.9 MB | `{elo: 500-3000}` (Patricia's own human mode) or `{skill: 1-21}`, plus `movetime`, `depth` or `nodes` |
| Leela Chess Zero, network T1-256x10-distilled (GPL-3.0), ONNX via ONNX Runtime Web + a small PUCT search (`engines/more-engines.js`) | `engines/lc0/` + `engines/ort/` (shared with Maia-3) | about 56 MB (41 MB if Maia-3 is already saved) | `{nodes: 1-10000}` (1 = network instinct), optional `movetime`, `history` (earlier FENs), `temperature` |

Nothing downloads until the player agrees (a prompt shows the size). Files go into the cache `chess-engines-v1`,
which `sw.js` serves first and keeps across app updates, so the engines work offline afterwards.
Deleting one engine keeps files another downloaded engine still uses (ONNX Runtime, chess.js).
If you change any engine file, rename that cache in both `sw.js` and `engines/engines.js` (`-v2`).

```js
await Engines.download('maia', (done, total) => {});            // or let EngineUI.askDownload('maia') prompt the player
await Engines.bestMove('stockfish', fen, { elo: 1800, movetime: 800 });  // {bestmove:'e2e4', san, score:{cp|mate}, depth, ms}
await Engines.bestMove('maia', fen, { elo: 1500 });                       // {bestmove, san, moves:[{uci,san,p}], wdl, ms}
await Engines.bestMove('dsc', fen, { whiteElo: 2500, blackElo: 2400, history: earlierFens }); // same shape as Maia-3
await Engines.bestMove('ac91', fen, { moves: ['e2e4', 'e7e5'], whiteElo: 1500, blackElo: 1500 }); // needs the moves from the start
const { warn } = await Engines.check('ac91');                              // storage / WebGPU / memory warnings before a download
await Engines.bestMove('patricia', fen, { elo: 1800, movetime: 800 });   // {bestmove, san, score, depth, elo, ms}
await Engines.bestMove('lc0', fen, { nodes: 50, history: [...] });        // {bestmove, san, moves:[{uci,san,p,visits}], wdl, q, nodes, ms}
```

A call for an engine that is not downloaded yet throws an error with `code === 'NEEDS_DOWNLOAD'`.
Lc0 is very strong but **not human-like** (its moves match human moves only about 26-46% of the time);
use Maia-3 for human-like play. Speed measured in Chromium on a Pixel 7-size screen (cloud CPU, single thread; a real
phone is likely 2-4x slower): Patricia reaches depth 14-16 in 0.5-0.8 s; Lc0 needs about 50 ms per node (1 node ≈ 55 ms,
50 nodes ≈ 2.6 s). How both were built and checked: `tools/engines/README.md`. More engines plug in with
`Engines.register(name, {label, note, files, sha, move})`.
Strength of the three human-like bots in this app has not been measured; the model cards report move-matching
accuracy against human games, not playing strength. `engines/test.html` has a check that runs saved positions
through the phone's copy of DSC and chess-autocomplete and compares the answers with the original Python code
(`engines/tools/*.vectors.json`, made by `engines/tools/dsc_to_onnx.py` and the upstream encoder).
**FHK** (`engines/fhk/`) is the owner's own engine from `minds-eye-chess/engine`; `VERSION.json` says which commit it was copied from,
with the SHA-256 of every file and the small changes to three of them. It runs in its own worker and needs no download:
`await Engines.fhk.analyze(fen, {time: 1000})` gives `{bestMove, eval, reasons: [...]}` (`eval` in centipawns for the side to move).
To update: copy the files again, repeat the changes, renew `VERSION.json`, raise the version in `sw.js`, and run the
"FHK engine test" workflow (or open `engines/fhk/test.html`). `positions.json` and `examples.json` are only used by the test so far.

**FHK as coach** (`engines/fhk/fhk-ideas.js`, `fhk-more.js` (tactics, sacrifices, mate patterns and endings that Adam 2.0's list lacks, and "How to find this move"), `fhk-openings.js` (position -> opening lesson; rebuild with `node tools/engines/fhk/build_openings.js` after changing an O lesson), `fhk-coach.js`; card: `play/fhk-view.js`). `Engines.fhk.coach(fen)` gives the move, his threat (null-move test),
the plan, the tactics by name, the pawn structure with advice, what the move changed, the kind of quiet move, the course rules with links to the lessons, and the
search depth by depth. `Engines.fhk.explain(fen, move)` says what a played move costs and which rule it broke. `Engines.fhk.review(moves)` reads a whole game.
As a coach FHK always uses its highest level (3 seconds for the main search). `play/coach-pick.js` is the one choice of coach (Adam 2.0, FHK) for the game analysis,
the review after a game, "Next" mode, Puzzle Lab, Learn like Adam's game review and the deep calculation of an example; the coach in Play and the winning strip have their own switch.
`engines/fhk/fhk-verified.js` says how often Stockfish 19 (depth 12) agreed with each idea: an idea is shown as a **rule** only at 90% or more
(at least 100 moves, in both halves of the test; pairs of ideas need 300), everything else as a **pattern** with its percentage. "Agreed" = the move was at most half a pawn worse than
Stockfish's best. The positions come from engine games, not from students' games. To repeat the check: the "FHK coach v Stockfish" workflow, then `tools/engines/fhk/verify_merge.js`.

Try the engines at `engines/test.html` (Settings → Test the engines). Licences: `engines/NOTICE.md`; the app is
AGPL-3.0 (`app/LICENSE`) because it ships GPL/AGPL engines.

## Board look (board/)

`board/board.js` and `board/board.css` style every board in the app (Learn, Practice, Play and the Settings preview), in the same way as the 64 Squares board.

- **2D or 3D:** switch in Settings → Board, or with the small 2D/3D button under any board (in Play, next to "Your move"). 3D tilts the board with CSS perspective and stands the pieces up; no WebGL, so it stays fast on phones. Switching never redraws the board or loses a game.
- **Board colours:** Green, Wood, Brown, Blue, Marble, Mughal, Space, Neon. **Pieces:** Classic, Bold, Flat, Royal, Glass (SVG), with 3D piece sprites in 3D.
- Last-move and selected-square highlights, check glow, legal-move dots (from chess.js; skipped for diagram-only positions), coordinates, and a short slide animation for each new move.
- Saved in localStorage under `chesscourse.board.v1`. A board that shows a move sets `data-mv` / `data-pos` so the piece slides only the first time that move is drawn.
- **Settings** is laid out like 64 Squares: profile card with your name and rank, quick-jump chips, colour-coded groups (Look and board, Sound and voice, Learning, Offline, Backup, Engines, Danger zone). Piece size (Small/Medium/Large) and a "System" piece style (the phone's chess font) are also there.
- **Sound:** move sounds per piece, capture, castle, promotion, check and game end (`board/sounds/`), vibration on each move, volume, and "Read moves aloud" for the computer's moves in Play.
- Piece art (`board/pieces/`) and sounds (`board/sounds/`) come from the 64 Squares app (minds-eye-chess).

## Library: strip and recent games

- **Winning strip** (`EvalStrip.bar` in `play/strip.js`): the same strip as in the player's own games, above every grandmaster game and inside a better line. The value is Stockfish's. The strip switch on the Play page turns it on and off.
- **Recent big tournaments** (`study/recent.js`, route `#study/recent`): new games come by themselves from the public broadcasts of lichess.org. Finished games only; in the highest Lichess tier (5) both players are GMs (title or 2500+), in tier 4 both are 2600+; the 20 highest rated games of a round. Blitz only from tier 5 over the board (World Blitz and the like), never online events, bullet or Chess960. Checked at most every 20 minutes while the app is open; the newest 300 games are kept on the device (`chesscourse.recent.v3`). "Delete games" removes chosen games, the 50 oldest or all of them, on that device; deleted games do not come back (`gone`).
- **New games get a Game Lab by themselves** (`.github/workflows/gamelab-recent.yml`, about every 3 hours): `tools/study/gamelab/find.mjs` runs `recent.js` in Node, `recent.py` explains games that are new, and the results are saved in `study/recent/` on `main`. The newest 300 stay.
- **Game Lab** (`study/lab.js`, route `#study/lab/<game id>`): the reader sits in the grandmaster's chair. Five steps for each own move: look, candidates, calculate, compare, play. The thoughts are worked out from the position, not quoted from the player. Every library game has one, made by programs in `tools/study/gamelab/`:
  1. `engine.py` (workflow `gamelab-engine.yml`, 60 jobs): Stockfish's three best lines for every position.
  2. `explain.py` (workflow `gamelab-text.yml`, starts when `run.txt` gets the id of the engine run; a second line `try` makes only a report): board facts, plans, candidates, reasons and mistakes. `--show` prints readable text.
  3. `pack.py`: 50 games per file in `study/labs/all/<id // 50>.gz`. The sentences are in `study/labs/phrases.json`; the games hold only numbers. Never delete or insert a sentence in `phrases.py`, add new ones to the end of `MORE`.
- **Why behind every idea** of the two labs: `tools/study/gamelab/why.txt`, written into both `index.json` files by `why.py`. The real game moment for each idea: conditions in `show.txt`, found by `show.py` (run `--part k/n --out f`, then `--join`), shown move by move on the topic page.
- **The six steps of the course in every lab** (`study/walk.js`, `study/lab.js`): Guard, Strike, Read, Aim, Improve, Move (M152) in openings and middlegames, Tactics, Count, Passers, King, Pieces, Move (M184) in endings, or the FHK order with its rounds of calculation (button in the lab). Read, Aim and Count are decided once and then shown as fixed. Steps shared by the burger and the calculation: `BurgerScan.sameCard` (`burger/scan.js`). Each step links its lesson (`TAUGHT` in `study/lab.js`), general rules are said only once in a game; check with `tools/study/gamelab/taught.mjs`. Names and lessons of the topics: `tools/study/gamelab/course.py`. Counts over all library games: `decide.py`; quality of the suggested moves against Stockfish: `audit.mjs`, `audit.py`.
- **Middlegame Lab and Endgame Lab** (`study/mid.js`, `study/lab.js`, routes `#study/lab/mid`, `#study/lab/mid/<topic>`, `#study/lab/mid/quiz`, `#study/lab/end`, `#study/lab/end/<topic>`, `#study/lab/t<position>`, game at a place: `#study/lab/<game>/<half-move>/<topic>`): topics found in all library games by `midscan.py` and `endscan.py` (no engine), lessons in `midtopics.py` and `endtopics.py`, chosen games and numbers in `study/mid/index.json` and `study/end/index.json`. `midlab.py` and `endlab.py` add tempting wrong moves and pawn moves (`x/<id % 64>.gz`), Stockfish games (`sf/<topic>.gz`) and the theory positions (`study/end/theory.gz`); on GitHub: `midlab.yml`, `endlab.yml`, started by a change of `midlab-run.txt`, `endlab-run.txt`.
- **Opening Lab** (`study/lab.js`, routes `#study/lab/open`, `#study/lab/open/<ID>`, `#study/lab/o<ID>-<line>`): the Game Lab for the 1,089 course lines of the 89 openings, with the tempting wrong move, what else the other side plays (shares and answers of the Opening Repertoire), the plans of the coach page, how it goes on, and grandmaster games. `tools/study/gamelab/openlab.py` makes `learn/lab/<ID>.gz` from `learn/train/`, `learn/repertoire/` and Stockfish; on GitHub: `openlab.yml`, started by a change of `openlab-run.txt`. The whole Opening Repertoire (43,580 positions, route `#study/lab/o<ID>~<node>`, button 🧪 on the "Go deeper" page) is in `learn/lab/tree/<ID>.gz`, made with `--tree`: one entry for each position in the order of `learn/repertoire/tree/<ID>.json`, and for the end of each line the plan and the pawn moves that are right or wrong now. Run it again when a course line or the repertoire changes.
- Game 18215 is written by hand: `tools/study/labs/18215.mjs`, built with `node app/tools/study/build_lab.mjs <id> <seconds>`. A device copy of the app without `study/labs/all/` loads those files from the site.
- Test: `node app/tools/study/test_library.mjs <address>` (pretend Lichess; `LIVE=1` uses the real one).

## What to learn first (Opening Phase)
`learn/order.js` shows it, `learn/order.json` holds it: for each opening, system and gambit the place in the order to learn, a label (Learn first, Learn next, Later, Just for fun), the number of grandmaster games and one sentence why. The order is written by hand in `tools/study/gamelab/learnorder.py`; the counts come from `mostplayed.py`. After new games: `python mostplayed.py > list.md; python learnorder.py list.md`.

## Labs: the board stays in view
In the three labs the board and its buttons stay on the screen (`study/study.css`, the last block) and the text moves under them. A long step shows its first paragraphs; the rest is under "Details" (`words2` in `study/lab.js`), which stays open or closed for every step.

## When a file does not arrive
`net.js` (first script of the page) asks again for a file of the app before a page gives up. On the PC the files come from `run-app.bat`, not from the internet: when that window is closed a bar says so and the page loads by itself when it is open again. `sw.js` never answers a missing file with the start page, and keeps saved lessons when the app is updated. Only these need the internet on the PC: Game Labs of library games (if `study/labs/all/` is not copied), new tournament games and their labs, Lichess (your games, online play, new puzzles), and the one-time download of some engines. After new library games run `tools/study/gamelab/heroes.py`.

## One click, one move
In the labs ⏮ and ⏭ go one move of the game back or further, never two. When a page must go several moves at once (a calculated line is taken back), `oneByOne()` in `board/board.js` compares the board that was there with the new one and lets the pieces go one after the other. It works for every board of the app except Play, which has its own.
