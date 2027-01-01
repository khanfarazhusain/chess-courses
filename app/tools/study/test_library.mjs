// The Library: the Stockfish strip above a grandmaster game, and the recent games against a pretend Lichess (nothing is sent to it).
// node test_library.mjs <address of the app>          LIVE=1: the recent games from the real lichess.org instead
import { chromium } from 'playwright';
const BASE = process.argv[2] || 'http://127.0.0.1:8000/', LIVE = !!process.env.LIVE;
let bad = 0; const ok = (c, t) => { console.log((c ? 'ok   ' : 'FAIL ') + t); if (!c) bad++; };
const now = Date.now(), H = 36e5, calls = [];
const M = '1. e4 e5 2. Nf3 { [%eval 0.2] } Nc6 3. Bb5 (3. Bc4 Bc5 (3... Nf6)) a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8 10. d4 Nbd7 11. Nbd2 Bb7';
const pgn = (id, w, b, res, x = {}) => Object.entries({ Event: 'E', Site: 'https://lichess.org/broadcast/a/b/ROUNDxxx/' + id, Date: '2026.12.30', White: w, Black: b, Result: res, WhiteElo: 2750, BlackElo: 2740, WhiteTitle: 'GM', BlackTitle: 'GM', Variant: 'Standard', ECO: 'C95', Opening: 'Ruy Lopez: Closed, Breyer', GameURL: 'https://lichess.org/broadcast/a/b/ROUNDxxx/' + id, ...x }).map(([k, v]) => `[${k} "${v}"]`).join('\n') + `\n\n${M} ${res}\n\n\n`;
const round = (id, name, h, fin) => ({ id, name, slug: 'r', startsAt: now - h * H, ongoing: !fin, ...(fin ? { finishedAt: now - h * H + H } : {}), url: 'x' });
const T = (id, name, tier, info, rounds) => ({ tour: { id, name, tier, info, dates: [now - 9 * 864e5, now], slug: 's', url: 'x', createdAt: 1 }, rounds });
const LIST = [
  T('bigTour1', 'Super Masters', 5, { fideTC: 'standard' }, [round('roundAA1', 'Round 1', 30, true), round('roundAA2', 'Round 2', 3, false), { id: 'roundAA3', name: 'Round 3', startsAt: now + 20 * H }]),
  T('smallT01', 'Village Open', 3, { fideTC: 'standard' }, [round('roundBB1', 'Round 1', 3, true)]),
  T('blitzT01', 'World Blitz', 5, { fideTC: 'blitz' }, [round('roundCC1', 'Round 1', 5, true)]),
  T('rapidT01', 'World Rapid & Blitz | Rapid', 5, { fideTC: 'rapid' }, [round('roundDD1', 'Round 1', 60, true)]),
  T('onlineT1', 'Titled Tuesday Blitz', 5, {}, [round('roundEE1', 'Round 1', 3, true)])];
const GROUP = { blitzT01: { tours: [{ id: 'blitzT01', name: 'Blitz' }, { id: 'rapidT01', name: 'Rapid' }] } };
const PGN = {
  roundAA1: pgn('game0001', 'Alpha, A', 'Beta, B', '1-0') + pgn('game0002', 'Weak, W', 'Beta, B', '0-1', { WhiteTitle: 'FM', WhiteElo: 2300 }) + pgn('game0003', 'Gamma, <b>G', 'Delta, D', '1/2-1/2'),
  roundCC1: pgn('game0008', 'Blitz, B', 'Beta, B', '1-0', { TimeControl: '3+2' }) + pgn('game0009', 'Bullet, B', 'Beta, B', '1-0', { TimeControl: '1+0' }),
  roundDD1: pgn('game0006', 'Rapid, R', 'Beta, B', '1-0') + pgn('game0007', 'Engine, E', 'Beta, B', '1-0', { WhiteElo: 3500 }),
  roundAA2: pgn('game0004', 'Alpha, A', 'Gamma, G', '0-1') + pgn('game0005', 'Beta, B', 'Delta, D', '*') };
const browser = await chromium.launch(), ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' }), p = await ctx.newPage();
if (!LIVE) await p.addInitScript(() => { window.RECENT_GAP = 20; });
p.on('pageerror', e => ok(false, 'page error: ' + e.message));
let down = false;
if (!LIVE) await ctx.route(/study\/recent\/games\.json/, r => r.abort());   // GitHub's own list: not part of this test
if (!LIVE) await ctx.route('https://lichess.org/**', r => {
  const u = r.request().url(); calls.push(u);
  if (down) return r.abort();
  const id = (u.match(/round\/(\w+)\.pgn/) || [])[1], headers = { 'access-control-allow-origin': '*' };
  const one = LIST.find(x => u.endsWith('/' + x.tour.id));
  const top = page => JSON.stringify({ active: page > 1 ? [] : [LIST[0], LIST[1], LIST[4]].map(x => ({ tour: x.tour, round: x.rounds[0] })), past: { currentPageResults: page > 1 ? [] : [{ tour: LIST[2].tour, round: LIST[2].rounds[0], group: 'World Rapid & Blitz' }] } });
  return r.fulfill({ body: id ? PGN[id] || '' : one ? JSON.stringify({ ...one, group: GROUP[one.tour.id] }) : top(+u.split('page=')[1]), headers });
});
const strip = () => p.evaluate(() => { const e = document.getElementById('ownstrip'); return e && { w: parseInt(e.firstElementChild.style.width), t: e.title, card: (document.querySelector('.steval') || {}).textContent || '' }; });
const ply = async n => { await p.evaluate(n => document.querySelector(`.stmoves [data-ply="${n}"]`).click(), n); await p.waitForSelector('.steval', { timeout: 60000 }); await p.waitForTimeout(600); };

await p.goto(BASE + '#study/recent');
await p.waitForFunction(() => window.Recent && /Checked/.test(document.getElementById('main').innerText), null, { timeout: 280000 });
const rows = () => p.$$eval('.strow', l => l.map(e => e.innerText.replace(/\s+/g, ' ')));
let r = await rows(); console.log(r.slice(0, 8).join('\n'));
if (LIVE) {
  ok(r.length > 0, `${r.length} rows from the real Lichess`);
  console.log(await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('chesscourse.recent.v3')), n = {}; s.games.forEach(g => { const k = `${g.t} · ${g.r} · ${g.d}`; n[k] = (n[k] || 0) + 1; }); return JSON.stringify(n, null, 1) + JSON.stringify(s).length; }));
} else {
  ok(r.length === 5 && /Rapid, R/.test(r[4]) && /Blitz, B/.test(r[1]), 'only finished grandmaster games of the big tournaments, World Blitz too, the rapid one found through its group');
  ok(/Gamma, G/.test(r[0]) && /0-1/.test(r[0]) && /NEW/.test(r[0]), 'newest round first, marked NEW');
  ok(!calls.some(u => /AA3|BB1|EE1/.test(u)), 'no request for small, online blitz or future rounds');
  const n = calls.length; await p.click('[data-recent=now]'); await p.waitForFunction(() => /Checked/.test(document.getElementById('main').innerText));
  ok(calls.length === n + 3 && !calls.slice(n).some(u => /AA1|CC1|DD1|rapidT01/.test(u)), 'a finished round is not asked for again');
  down = true; await p.click('[data-recent=now]'); await p.waitForFunction(() => /could not be reached/.test(document.getElementById('main').innerText));
  ok((await rows()).length === 5, 'without Lichess the saved games stay');
  await p.click('[data-recent=seen]'); ok(!/NEW/.test((await rows()).join()), 'mark all as seen');
  await p.click('[data-recent=pick]'); await p.click('.strow'); await p.click('[data-recent=del]'); await p.waitForFunction(() => /MB/.test(document.querySelector('.card').innerText)); await p.screenshot({ path: '/tmp/delete.png' }); await p.click('[data-recent=yes]');
  const left = await rows(); await p.click('[data-recent=pick]'); down = false; await p.evaluate(() => { const k = 'chesscourse.recent.v3', x = JSON.parse(localStorage.getItem(k)); x.done = {}; x.at = 0; localStorage.setItem(k, JSON.stringify(x)); });
  await p.reload(); await p.waitForSelector('[data-recent=now]'); await p.click('[data-recent=now]'); await p.waitForFunction(() => /Checked/.test(document.getElementById('main').innerText));
  ok(left.length === 4 && (await rows()).length === 4, 'a deleted game is gone and does not come back');
}
await p.click('.strow'); await p.waitForSelector('#stboard .board'); await p.waitForSelector('.steval', { timeout: 60000 });
ok(await p.$$eval('.stmoves button', l => l.length) >= 20, 'a recent game opens with its moves'); ok(!!(await strip()), 'with the strip');
await p.goto(BASE + '#study/game/5'); await p.waitForFunction(() => /Benjamin|–/.test(document.getElementById('main').innerText) && document.querySelector('.stmoves'), null, { timeout: 60000 });
const last = await p.$$eval('.stmoves button', l => l.length);
await ply(last); const s = await strip();
ok(s && s.w < 25 && /Black/.test(s.t) && /Black/.test(s.card), `lost for White at the end: strip ${s && s.w}% (${s && s.t}), text ${s && s.card}`);
await ply(1); const e = await strip(); ok(e.w > 40 && e.w < 65, `about equal after move 1: ${e.w}%`);
await p.goto(BASE + '#study/game/rnothere'); await p.waitForTimeout(500); ok(/not found/.test(await p.innerText('#main')), 'a game that is no longer kept');
// the Game Lab: walk through the whole sample game
for (const id of ['18215', '5', '31000']) {
  await p.goto(BASE + '#study/lab/' + id); await p.waitForFunction(t => location.hash.endsWith('/' + t) && (document.querySelector('.lbp') || {}).innerText, id, { timeout: 30000 });
  const r = await p.evaluate(() => { const seen = {}, bad = []; let n = 0; for (; n < 5000; n++) { const t = document.querySelector('.lbp').innerText, k = document.querySelector('.lbk').innerText.toUpperCase(); seen[k] = (seen[k] || 0) + 1; if (/undefined|NaN|[{}]|\[object/.test(t)) bad.push(t.slice(0, 200)); const b = document.querySelector('[data-lab=next]'); if (b.disabled) break; b.click(); } return { n, seen, bad: bad.slice(0, 3) }; });
  ok(r.n < 5000 && (r.seen.CALCULATION || 0) + (r.seen['6 MOVE: PLAY IT OUT'] || 0) > 40 && r.seen.PLAYED > 15 && !r.bad.length, `Game Lab ${id}, first to last picture: ${r.n} ${JSON.stringify(r.seen)} ${r.bad.join()}`);
}
await browser.close(); console.log(bad ? `${bad} failed` : 'all good'); process.exit(bad ? 1 : 0);
