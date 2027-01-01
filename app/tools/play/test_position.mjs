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

// the moves of a game instead of a FEN, one word on each line as a website's move list gives them
const GAME = `1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. d3 Nf6 5. O-O O-O 6. Bg5 h6 7. Bh4 Be7 8. Bg3 d6 9. a4 a5 10. c3 g6 11. h3 Nh5 12. Nbd2 Kg7 13. Bh2 Bg5 14. Re1 Bf4 15. Nf1 Bxh2+ 16. Kxh2 Nf4 17. Ne3 f5 18. Nd5 fxe4 19. Rxe4 g5 20. d4 Bf5 21. Re3 g4 22. hxg4 Bxg4 23. Qd2 Nxd5 24. Bxd5 Ne7 25. dxe5 dxe5 26. Bxb7 Qxd2 27. Nxd2 Rab8 28. Bf3 Bxf3 29. Nxf3 Rxb2 30. Rf1 Nd5 31. Rxe5 Nxc3 32. Rxa5 Ne4 33. Kg1 Ra2 34. Re5 Rxa4 35. Re1 Nd6 36. Rc1 Rf7 37. Rec5 Ne8 38. Re5 Nd6 39. Rec5 Ne8 40. Ne5 Re7 41. R1c3 Re4 42. Nf3 Rd7 43. g3 Rde7 44. Kg2 Rd7 45. Nh4 Rf7 46. Nf5+ Kh7 47. Ne3 Rd4 48. Nd5 Rd2 49. Nf4 Rd6 50. Rc1 Rdd7 51. Ne6 Rde7 52. Nf4 Nf6 53. Rc6 Ng4 54. R1c2`.replace(/ /g, '\n');
let r = await P(GAME); ok('the moves of a game: its last position', r.fens?.length === 108 && r.sans.at(-1) === 'R1c2' && r.fen.split(' ')[1] === 'b' && r.fen.endsWith(' 54'), JSON.stringify(r).slice(0, 300));
ok('a PGN with tags, comments and side lines', (await P('[Event "x"]\n[Result "1-0"]\n\n1. e4 {best} e5 (1... c5 2. Nf3) 2. Nf3!? Nc6 $1 3. Bc4 1-0')).sans?.join() === 'e4,e5,Nf3,Nc6,Bc4');
ok('a PGN from its own position', (await P(`[SetUp "1"]\n[FEN "${END}"]\n\n40... Ke4 41. Kd2 *`)).sans?.join() === 'Ke4,Kd2');
ok('a game that ends in mate: the position before it', (await P('1. f3 e5 2. g4 Qh4#')).fens?.length === 4);
ok('an impossible move is named', /2\. Nf6/.test((await P('1. e4 e5 2. Nf6')).err));

// you v computer: Black to move in the position
await openMode('human'); await openCard();
await page.locator('[data-pfen]').fill(GAME); ok('the last position of the game is shown', /After 54\. R1c2/.test(await page.locator('[data-ppos]').innerText())); await shot('moves');
await page.locator('[data-ppos] [data-pfat]').nth(1).click(); ok('one move back', /After 53… Ng4/.test(await page.locator('[data-ppos]').innerText()) && await page.evaluate(() => PlayFrom.fen.split(' ')[1]) === 'w');
await page.locator('[data-pfen]').fill('8/8/8'); ok('a bad FEN shows the reason', await page.locator('[data-ppos] .perr').count() === 1);
await page.locator('[data-pa="start"]').click(); ok('and no game starts', (await st()).view === 'setup');
await page.locator('[data-pfen]').fill(MID); ok('a good FEN shows its board', await page.locator('.pprev .pc').count() === 32); await shot('human');
await page.locator('.pfcm [data-cm]').click(); ok('the CM button opens that position', await page.evaluate(f => document.querySelectorAll('.cmov .sq .pc').length === 32 && document.querySelector('.pfcm [data-cm]').dataset.cm === f, MID)); await shot('human-cm');
await page.evaluate(() => Calc.close()); ok('and closes back to the setup', await page.locator('.cmov').count() === 0 && (await st()).view === 'setup');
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
