// Offline support: try the network first so updates show up, fall back to the saved copy.
// Bump the version below when you change any file listed in CORE.
const C = 'chess-course-v486';
// Engine files (Stockfish, Maia-3, Patricia, Lc0, DSC, chess-autocomplete) are saved only when the player asks, in their own cache, kept across updates.
const ENG = 'chess-engines-v1';
const CORE = ['./', 'index.html', 'style.css', 'net.js', 'app.js', 'arrows.js', 'learn/order.js', 'learn/order.json', 'learn.js', 'course/index.json', 'manifest.webmanifest',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'practice/practice.js', 'practice/rush.js', 'practice/practice.css', 'practice/chess.js', 'practice/course-ex.json', 'practice/themes.json', 'practice/tactics.json', 'practice/examples/M78.json',
  'practice/lichess/index.json', 'engines/engines.js', 'engines/more-engines.js', 'engines/engine-ui.js',
  'study/study.js', 'study/recent.js', 'study/lab.js', 'study/walk.js', 'study/teach.js', 'study/mid.js', 'study/allgames.js', 'study/mid/index.json', 'study/mid/quiz.json', 'study/end/index.json', 'study/end/theory.gz', 'study/labs/index.json', 'study/labs/18215.json', 'study/labs/phrases.json', 'study/labs/heroes.txt', 'learn/lab/index.json', 'study/analyze.js', 'study/board.js', 'ui.css', 'info.js', 'shell.js', 'shell.css', 'theme.css', 'pc.css', 'palette.js', 'study/study.css', 'study/data/meta.json', 'play/games.js', 'engines/adam2/adam-lessons.js',
  'play/play.js', 'play/position.js', 'play/play.css', 'play/coach.js', 'play/opening-line.js', 'learn/repertoire/follow/index.json', 'play/fhk-view.js', 'play/coach-pick.js', 'play/strip.js', 'play/coach-rules.js', 'play/coach.css', 'play/lichess.js', 'play/course-explain.js',
  // Calculate it step by step (the walkthroughs themselves, course/calc/U###.json, are saved with "Save the whole course offline")
  'learn/trainer.js', 'learn/trainer.css', 'learn/train/index.json', 'learn/repertoire.js', 'learn/repertoire-deep.js', 'learn/repertoire/index.json', 'learn/repertoire/coach/index.json', 'learn/repertoire/tree/index.json', 'learn/repertoire/O01.json',
  // Learn like Adam: the course, its positions, the 100 rules with their boards and the model games
  'learn/adam-gen.js', 'learn/adam-basics.js', 'learn/adam-more.js', 'learn/adam-deep.js', 'learn/adam-plans.js', 'learn/adam-extra.js', 'learn/adam-round.js', 'learn/adam-skill.js', 'learn/adam-words.js', 'learn/adam-games.js', 'learn/adam-tips.js', 'learn/adam-live.js', 'learn/adam-course.js', 'learn/adam-course.css', 'learn/adam/course.json', 'learn/adam/rules.json', 'learn/adam/games.json', 'learn/adam/quiet.json', 'learn/adam/more.json', 'learn/adam/spots.json',
  'learn/calc-walk.js', 'learn/calc-walk.css', 'learn/walk.css', 'course/calc/index.json',
  // Adam, the built-in rule-based engine and coach (no download)
  'engines/adam2/adam-engine.js', 'engines/adam2/adam-worker.js', 'engines/adam2/adam-core.js', 'engines/adam2/adam-rules.js', 'engines/adam2/adam-book.js', 'engines/adam2/adam-motifs.js', 'engines/adam2/adam-search.js', 'engines/adam2/adam-search-wasm.js', 'engines/adam2/adam-weights.js', 'engines/adam2/adam-judgment.js', 'engines/adam2/adam.js',
  // FHK, the app's own engine with its neural network (no download; about 0.95 MB)
  ...['fhk-engine.js', 'me-worker.js', 'me-engine.js', 'me-explain.js', 'me-rules.js', 'fhk-wasm.js', 'fhk-analyze.js', 'fhk-coach.js', 'fhk-ideas.js', 'fhk-more.js', 'fhk-openings.js', 'fhk-verified.js', 'fhk.wasm', 'fhk-net.bin'].map(f => 'engines/fhk/' + f),
  'board/board.js', 'board/board.css', 'board/calc.js', 'board/calc.css',
  // Burger Technique: the course, its lab page and what the lessons need; the big puzzle files are saved when they are used
  'calc/calc.js', 'calc/calc.css', ...[1, 3, 5, 7, 9, 11, 13, 15].map(p => `calc/data/p${p}.json`), 'burger-lab/', 'burger-mine/', 'burger/drills.json', 'burger/coursex.json', 'burger/endgames.json', ...['scan', 'patterns', 'burger', 'depth', 'cards', 'course', 'lab', 'upgrade', 'v4', 'mine', 'ladder', 'drills'].map(f => 'burger/' + f + '.js'), 'burger/burger.css', ...['index', 'examples', 'positions', 'depth', 'games', 'dreams', 'geo', 'quiet', 'themes', 'ladder'].map(f => 'burger/data/' + f + '.json'),
  // Puzzle Lab: its page, puzzles and saved results
  'puzzle-lab/', ...['tune', 'hidden', 'quiet', 'runs', 'before.tune', 'before.hidden', 'before.quiet', 'after.tune', 'after.hidden', 'after2.tune', 'after2.hidden', 'after2.quiet', 'after3.tune', 'after3.hidden', 'after3.quiet'].map(f => `puzzle-lab/${f}.json`),
  // board pieces: every 2D style and the 3D pieces
  ...['classic', 'heavy', 'flat', 'royal', 'glass'].flatMap(s => ['w', 'b'].flatMap(c => [...'KQRBNP'].map(t => `board/pieces/${s}/${c}${t}.svg`))),
  ...['w', 'b'].flatMap(c => [...'KQRBNP'].map(t => `board/pieces/3d/${c}${t}.webp`)),
  ...['P', 'N', 'B', 'R', 'Q', 'K', 'cap1', 'castle', 'promo', 'check', 'win', 'lose', 'stale'].map(k => `board/sounds/${k}.mp3`)];
// The offline puzzle pack (one file per theme, about 2.4 MB in all) is saved in the background after install,
// so the Practice tab's "More like this" works offline from the first day.
const packFiles = () => fetch('practice/lichess/index.json').then(r => r.json())
  .then(j => Object.keys(j.themes).map(t => 'practice/lichess/' + t + '.json'));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => Promise.all(CORE.map(f => c.add(f).catch(() => {})))).catch(() => {}));
  caches.open(C).then(c => packFiles().then(f => c.addAll(f))).catch(() => {});
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  // lessons, positions and games saved by the version before stay readable offline (a newer copy from the network always wins)
  const keep = async old => { const a = await caches.open(old), b = await caches.open(C); for (const r of await a.keys()) if (/\.(json|gz|txt)$/.test(new URL(r.url).pathname) && !await b.match(r, { ignoreSearch: true })) { const m = await a.match(r); if (m && !/text\/html/.test(m.headers.get('content-type') || '')) await b.put(r, m); } };
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(x => x !== C && x !== ENG).map(x => keep(x).catch(() => {}).then(() => caches.delete(x)))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.url.includes('?alive=')) return;            // net.js asks if the server answers: never from the saved copy
  const path = new URL(r.url).pathname;
  if (/\/engines\/(stockfish|ort|patricia|lc0|dsc)\/|\/engines\/(maia|lc0|patricia|dsc|autocomplete)-worker\.js$/.test(path)) {
    // big engine files: from the engine cache when downloaded, else straight from the network (never into the app cache)
    e.respondWith(caches.open(ENG).then(c => c.match(r, { ignoreSearch: true })).then(m => m || fetch(r))
      // a module is only run with a script type; some local servers (Python on Windows) send .mjs as text/plain
      .then(m => path.endsWith('.mjs') && m.ok ? new Response(m.body, { status: 200, headers: { 'Content-Type': 'text/javascript' } }) : m));
    return;
  }
  e.respondWith(fetch(r, { cache: 'no-cache' })
    .then(res => { if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)).catch(() => {}); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
