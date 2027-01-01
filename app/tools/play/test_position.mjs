// "Add position to play from" in every way to play: a game really starts from the pasted FEN. Lichess is a pretend one (nothing is sent there).
//   node app/tools/play/test_position.mjs http://127.0.0.1:8000/ [folder for screenshots]
import { chromium } from 'playwright';
const [, , BASE, SHOTS] = process.argv, browser = await chromium.launch();
let bad = 0; const ok = (name, yes, more) => { if (!yes) bad++; console.log(yes ? 'ok  ' : 'FAIL', name, yes ? '' : more ?? ''); };
const page = await (await browser.newContext({ serviceWorkers: 'block', viewport: { width: 390, height: 844 } })).newPage();
page.on('pageerror', e => ok('no page error', false, String(e.stack || e))); page.on('dialog', d => d.accept());
await page.addInitScript(() => {
  localStorage.setItem('chesscourse.lichess', JSON.stringify({ tok: 'test', exp: Date.now() + 1e10 }));
  const real = window.fetch, F = window.FAKE = { sent: [], full: null }, json = o => new Response(JSON.stringify(o)), enc = o => new TextEncoder().encode(JSON.stringify(o) + '\n');
  window.fetch = async (u, o) => {
    u = String(u); if (!u.startsWith('https://lichess.org')) return real(u, o);
    const p = u.slice(19); if (o && o.method === 'POST') F.sent.push([p, Object.fromEntries(new URLSearchParams(o.body))]);
    if (p === '/api/account') return json({ id: 'me', username: 'me', perfs: {} });
    if (p === '/api/account/playing') return json({ nowPlaying: [] });
    if (p === '/api/challenge') return json({ in: [] });
    if (p === '/api/stream/event') return new Response(new ReadableStream({}));
    if (p.startsWith('/api/board/game/stream/')) return new Response(new ReadableStream({ start(c) { F.push = x => c.enqueue(enc(x)); c.enqueue(enc(F.full)); } }));
    return json({ id: 'game0001' });
  };
});
const shot = async n => { if (SHOTS) await page.screenshot({ path: `${SHOTS}/${n}.png` }); };
const st = () => page.evaluate(() => { const s = Play.state(); return { start: s.G && s.G.fens[0], n: s.G ? s.G.moves.length : -1, fen: s.fen, err: s.engErr, view: s.view, rated: s.G && s.G.rated }; });
const wait = (n, ms = 60000) => page.waitForFunction(n => Play.state().G && Play.state().G.moves.length >= n, n, { timeout: ms });
const tap = async u => { for (const q of [u.slice(0, 2), u.slice(2, 4)]) await page.locator(`#pboard [data-sq="${q}"]`).click(); };
const openMode = async m => { await page.evaluate(() => { if (Lichess.active) Lichess.close(); Play.menu(); Play.view(); }); await page.locator(m === 'lichess' ? '[data-lichess]' : `.pmenu [data-pmodesel="${m}"]`).click(); };
const openCard = async () => { if (!(await page.locator('[data-ppos]').evaluate(e => e.open))) await page.locator('[data-ppos] summary').click(); };
const END = '8/8/8/4k3/8/8/4P3/4K3 b - - 0 40', MID = 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3';
await page.goto(new URL('#play', BASE).href); await page.waitForFunction(() => window.Lichess && window.Play && document.querySelector('.pmenu'));

// reading a FEN
const P = t => page.evaluate(t => PlayFrom.parse(t), t);
ok('a good FEN stays as it is', (await P(MID)).fen === MID, JSON.stringify(await P(MID)));
ok('a board alone is enough', (await P('8/8/8/4k3/8/8/4P3/4K3')).fen === '8/8/8/4k3/8/8/4P3/4K3 w - - 0 1');
ok('a PGN FEN line', (await P(`[FEN "${END}"]`)).fen === END);
ok('impossible castling and en passant are dropped', (await P('4k3/8/8/8/8/8/4P3/4K3 w KQkq e6 0 1')).fen === '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1');
ok('a real en passant stays', (await P('4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 2')).fen === '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 2');
for (const [n, t] of [['no rows', 'hello'], ['no king', '8/8/8/8/8/8/4P3/4K3 w - - 0 1'], ['short row', '7/8/8/4k3/8/8/4P3/4K3 w'], ['pawn on row 1', '4k3/8/8/8/8/8/8/P3K3 w'], ['king can be taken', '4k3/8/8/8/8/8/8/4RK2 w'], ['checkmate', 'R5k1/5ppp/8/8/8/8/8/6K1 b'], ['bad letter', 'x7/8/8/4k3/8/8/4P3/4K3 w']])
  ok('refused, with the reason: ' + n, !!(await P(t)).err && !(await P(t)).fen, JSON.stringify(await P(t)));

// you v computer: Black to move in the position
await openMode('human'); await openCard();
await page.locator('[data-pfen]').fill('8/8/8'); ok('a bad FEN shows the reason', await page.locator('[data-ppos] .perr').count() === 1);
await page.locator('[data-pa="start"]').click(); ok('and no game starts', (await st()).view === 'setup');
await page.locator('[data-pfen]').fill(MID); ok('a good FEN shows its board', await page.locator('.pprev .pc').count() === 32); await shot('human');
await page.locator('[data-peng="ac91"]').click(); await page.locator('[data-pa="start"]').click();
ok('a bot that needs the normal start says so', (await st()).view === 'setup' && /normal start/.test(await page.locator('[data-ppos] .perr').innerText()));
await page.locator('[data-peng="adam2"]').click(); await page.locator('[data-pcol="w"]').click(); await page.locator('[data-plevel="1"]').click(); await page.locator('[data-pa="start"]').click();
await wait(1); let s = await st(); ok('Adam plays the first move for Black from the position', s.start === MID && s.n === 1 && s.fen.split(' ')[1] === 'w' && !s.err, JSON.stringify(s));
await tap('d2d3'); await wait(3); s = await st(); ok('the game goes on', s.n === 3 && !s.err, JSON.stringify(s));
ok('the moves are numbered from the position', (await page.locator('#pmoves').textContent()).startsWith('3…') && /4\./.test(await page.locator('#pmoves').textContent()), await page.locator('#pmoves').textContent());
await shot('human-game');
await page.locator('[data-pa="undo"]').click(); ok('undo keeps the position', (await st()).start === MID && (await st()).n === 1, JSON.stringify(await st()));
await page.reload(); await page.waitForFunction(() => window.Play && document.querySelector('.pmenu')); await page.locator('[data-pa="resume"]').click(); s = await st(); ok('after a reload the game is still there', s.start === MID && s.n === 1, JSON.stringify(s));
await tap('d2d3'); await wait(3);
for (let i = 0; i < 2; i++) await page.locator('[data-pa="resign"]').click();
ok('not rated, and it says why', /your own position/.test(await page.locator('.pres').innerText()) || /too short/.test(await page.locator('.pres').innerText()));
const g = await page.evaluate(() => Games.list()[0]); ok('saved with its start position', g.startFen === MID && g.moves.length === 3, JSON.stringify(g));
await page.evaluate(() => { document.querySelectorAll('details').forEach(d => { d.open = true; }); }); await page.locator('button.main.wide[data-pa="analyze"]').click();
await page.waitForFunction(() => document.querySelectorAll('.anmoves button').length === 3, null, { timeout: 15000 }).then(() => ok('the analysis opens it with all moves', true), () => ok('the analysis opens it with all moves', false));
await page.evaluate(() => { location.hash = '#play'; }); await page.waitForFunction(() => document.querySelector('.stack.play'));

// with the coach on
await openMode('human'); await openCard(); await page.locator('[data-pfen]').fill(END); await page.locator('[data-peng="fhk"]').click(); await page.locator('[data-plevel="1"]').click(); await page.locator('[data-pcol="b"]').click();
await page.evaluate(() => { const c = document.querySelector('[data-coachsw]') || [...document.querySelectorAll('.ptgl input')].find(x => /coach/i.test(x.closest('label').textContent)); if (c && !c.checked) c.click(); });
await page.locator('[data-pa="start"]').click();
await page.waitForFunction(() => window.Coach.on && /\b(K[a-h]\d|…)/.test(document.querySelector('#main').innerText), null, { timeout: 60000 }).catch(() => ok('the coach answers', false));
s = await st(); ok('I play Black and move first', s.start === END && s.n === 0, JSON.stringify(s)); await shot('coach');
await tap('e5e4'); await wait(2); s = await st(); ok('FHK answers from the position', s.n === 2 && !s.err, JSON.stringify(s));
await page.evaluate(() => { const c = [...document.querySelectorAll('.ptgl input')].find(x => /coach/i.test(x.closest('label').textContent)); if (c && c.checked) c.click(); });

// computer v computer
await openMode('cvc'); await openCard(); ok('the position is kept for the next game', await page.locator('[data-pfen]').inputValue() === END);
await page.locator('[data-pfen]').fill(MID); await page.locator('[data-pside="w"] [data-pseng="fhk"]').click(); await page.locator('[data-pside="b"] [data-pseng="adam2"]').click();
for (const c of ['w', 'b']) await page.locator(`[data-pside="${c}"] [data-plevel="1"]`).click();
await page.locator('[data-pspeed="fast"]').click(); await shot('cvc'); await page.locator('[data-pa="start"]').click(); await wait(4);
s = await st(); ok('two computers play on from the position', s.start === MID && s.n >= 4 && !s.err, JSON.stringify(s));

// the normal start again
await openMode('human'); await openCard(); await page.locator('[data-pfenx]').click(); await page.locator('[data-pcol="w"]').click(); await page.locator('[data-pa="start"]').click();
s = await st(); ok('without a position: the normal start', /^rnbqkbnr\/pppppppp/.test(s.start) && s.n === 0, JSON.stringify(s));

// Lichess
await openMode('lichess'); await page.waitForSelector('[data-lwho]'); await openCard(); await page.locator('[data-pfen]').fill(MID);
await page.locator('[data-lwho="seek"]').click(); ok('a random opponent: told that it cannot be done', await page.locator('[data-l="seek"]').isDisabled() && /random games/.test(await page.locator('[data-ppos]').innerText())); await shot('lichess');
await page.evaluate(() => { const C = JSON.parse(localStorage.getItem('chesscourse.lichess.cf') || '{}'); FAKE.full = { type: 'gameFull', id: 'game0001', variant: { key: 'fromPosition' }, white: { aiLevel: 3 }, black: { id: 'me', name: 'me' }, clock: { initial: 6e5, increment: 0 }, initialFen: PlayFrom.fen, state: { type: 'gameState', moves: '', wtime: 6e5, btime: 6e5, status: 'started' } }; });
await page.locator('[data-lwho="friend"]').click(); await page.locator('[data-lfriend]').fill('pal'); await page.locator('[data-l="friend"]').click(); await page.waitForFunction(() => FAKE.sent.length);
let q = await page.evaluate(() => FAKE.sent[0]); ok('a friend gets the challenge with the position, casual', q[0] === '/api/challenge/pal' && q[1].fen === MID && q[1].variant === 'fromPosition' && q[1].rated === 'false', JSON.stringify(q));
await page.locator('[data-l="cancel"]').click(); await page.locator('[data-lwho="ai"]').click(); await page.locator('[data-lcolor="black"]').click(); await page.locator('[data-l="ai"]').click(); await page.waitForFunction(() => Lichess.state().game?.pos);
q = await page.evaluate(() => FAKE.sent.find(x => x[0] === '/api/challenge/ai')); ok('the Lichess computer too, with my colour', q[1].fen === MID && q[1].color === 'black' && q[1].variant === 'fromPosition', JSON.stringify(q));
for (const x of ['g8', 'f6']) await page.locator(`[data-lsq="${x}"]`).click();
await page.waitForFunction(() => FAKE.sent.some(x => x[0].endsWith('/move/g8f6'))).then(() => ok('I can move in that game', true));
await page.evaluate(() => FAKE.push({ type: 'gameState', moves: 'g8f6 d2d3', wtime: 6e5, btime: 6e5, status: 'resign', winner: 'white' })); await page.waitForFunction(() => Games.list()[0].src === 'lichess');
ok('the Lichess game is saved with its start', await page.evaluate(() => Games.list()[0].startFen) === MID);
await browser.close(); console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
