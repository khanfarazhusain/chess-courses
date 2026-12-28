// The Lichess connection of the Play page against a pretend Lichess (nothing is sent to lichess.org): each stream is opened once,
// a lost one is opened again after a pause, and after "too many requests" nothing is opened for a minute.
//   node app/tools/lichess/test_stream.mjs http://127.0.0.1:8000/
import { chromium } from 'playwright';
const browser = await chromium.launch(process.env.CHANNEL ? { channel: process.env.CHANNEL } : {});
let bad = 0; const ok = (name, yes, more) => { if (!yes) bad++; console.log(yes ? 'ok  ' : 'FAIL', name, more ?? ''); };
async function start(limited) {
  const page = await (await browser.newContext({ serviceWorkers: 'block' })).newPage(); page.on('pageerror', e => ok('no page error', false, String(e)));
  await page.clock.install();
  await page.route('https://lichess.org/**', r => r.abort());
  await page.addInitScript(limited => {
    localStorage.setItem('chesscourse.lichess', JSON.stringify({ tok: 'test', exp: Date.now() + 1e10 }));
    const real = window.fetch, F = window.FAKE = { games: [], events: [], limited, moves: '', id: 'game0001' };
    const json = (o, status) => new Response(JSON.stringify(o), { status: status || 200 });
    const open = (list, o, first) => { let c; const e = { t: Date.now(), open: true }; list.push(e);
      const body = new ReadableStream({ start(x) { c = x; if (first) x.enqueue(new TextEncoder().encode(JSON.stringify(first) + '\n')); } });
      e.send = d => c.enqueue(new TextEncoder().encode(JSON.stringify(d) + '\n')); e.end = () => { e.open = false; c.close(); };
      if (o && o.signal) o.signal.addEventListener('abort', () => { if (e.open) { e.open = false; c.error(new DOMException('stop', 'AbortError')); } });
      return new Response(body); };
    window.fetch = async (u, o) => {
      u = String(u); if (!u.startsWith('https://lichess.org')) return real(u, o);
      const p = u.slice(19);
      if (p === '/api/account') return json({ id: 'me', username: 'me', perfs: {} });
      if (p === '/api/account/playing') return json({ nowPlaying: [] });
      if (p === '/api/challenge') return json({ in: [] });
      if (p === '/api/stream/event') return open(FAKE.events, o, FAKE.started ? { type: 'gameStart', game: { gameId: FAKE.id } } : null);
      if (p === '/api/challenge/ai') { FAKE.started = true; FAKE.events.at(-1).send({ type: 'gameStart', game: { gameId: FAKE.id } }); await new Promise(r => setTimeout(r, 300)); return json({ id: FAKE.id }); }
      if (p.startsWith('/api/board/game/stream/')) {
        if (FAKE.limited > 0) { FAKE.limited--; FAKE.games.push({ t: Date.now(), open: false }); return json({ error: "Please don't poll this endpoint, it is intended to be streamed." }, 429); }
        return open(FAKE.games, o, { type: 'gameFull', id: FAKE.id, white: { id: 'me', name: 'me' }, black: FAKE.person ? { id: 'other', name: 'other' } : { aiLevel: 3 }, initialFen: 'startpos', state: { type: 'gameState', moves: FAKE.moves, wtime: 6e5, btime: 6e5, winc: 0, binc: 0, status: 'started' } });
      }
      return json({ ok: true });
    };
  }, limited);
  await page.goto(new URL('#play', process.argv[2]).href); await page.waitForFunction(() => window.Lichess);
  await page.evaluate(() => Lichess.open()); await page.clock.runFor(1000);
  await page.locator('[data-lwho]').last().click(); await page.locator('[data-l="ai"]').click(); await page.clock.runFor(2000);
  return page;
}
const skip = async (p, ms) => { for (let left = ms; left > 0; left -= 5000) { await p.clock.fastForward(Math.min(left, 5000)); await p.waitForTimeout(20); } };   // quicker than running every tick
const look = p => p.evaluate(() => ({ n: FAKE.games.length, open: FAKE.games.filter(x => x.open).length, gaps: FAKE.games.slice(1).map((x, i) => Math.round((x.t - FAKE.games[i].t) / 1000)), events: FAKE.events.length, msg: Lichess.state().msg, full: !!Lichess.state().game?.full, btn: document.querySelectorAll('[data-l="reconnect"]').length }));

let p = await start(0), s = await look(p);
ok('a new game opens one stream, though the event and the answer both name it', s.n === 1 && s.open === 1 && s.full, JSON.stringify(s));
await skip(p, 300000); s = await look(p); ok('nothing more is opened in 5 minutes', s.n === 1 && s.events === 1, JSON.stringify(s));
await p.evaluate(() => { FAKE.moves = 'e2e4 e7e5'; FAKE.games.at(-1).end(); }); await p.clock.runFor(1000); s = await look(p);
ok('a lost connection is told, and not opened at once', s.n === 1 && /by itself/.test(s.msg) && !s.btn, JSON.stringify(s));
await p.clock.runFor(4000); s = await look(p); ok('it joins again by itself, with the moves played meanwhile', s.n === 2 && s.open === 1 && !s.msg && await p.evaluate(() => Lichess.state().game.pos.moves.length) === 2, JSON.stringify(s));
for (let i = 0; i < 6; i++) { await p.evaluate(() => { const g = FAKE.games.at(-1); if (g.open) g.end(); }); await skip(p, 65000); }
const cm = () => p.locator('[data-cm]').count(), c1 = await cm(); await p.evaluate(() => { FAKE.person = true; FAKE.games.at(-1).end(); }); await skip(p, 65000);
ok('calculation mode: there against the computer, not in a running game against a person', c1 === 1 && await cm() === 0, `${c1} ${await cm()}`);
s = await look(p); ok('at least 3 s between two openings, with a longer pause each time it breaks quickly', s.gaps.every(g => g >= 3) && s.open === 1, JSON.stringify(s));
await p.evaluate(() => FAKE.events.at(-1).end()); await skip(p, 10000); s = await look(p);
ok('the event stream comes back and does not open the running game again', s.events === 2 && s.open === 1, JSON.stringify(s));

p = await start(1); s = await look(p);
ok('after "do not poll" the app says that it waits', s.n === 1 && /asked the app to wait/.test(s.msg) && !s.btn, JSON.stringify(s));
await p.evaluate(() => document.querySelector('[data-l="lobby"]')?.click()); await skip(p, 20000); s = await look(p);
ok('going to the lobby opens nothing', s.n === 1, JSON.stringify(s));
await p.evaluate(() => { FAKE.events.at(-1).send({ type: 'gameStart', game: { gameId: FAKE.id } }); }); await skip(p, 20000); s = await look(p);
ok('nor does coming back to the game', s.n === 1, JSON.stringify(s));
await skip(p, 25000); s = await look(p); ok('after a minute the game opens', s.n === 2 && s.gaps[0] >= 60 && s.full && !s.msg, JSON.stringify(s));
await browser.close(); console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
