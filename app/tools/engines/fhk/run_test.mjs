// Runs app/engines/fhk/test.html in Chromium and saves the result.
//   node run_test.mjs <app address, e.g. http://127.0.0.1:8000/> <files|perft|positions|game|play|coach|lab|analysis|course> <out.json>
import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';
const [base, part, out] = process.argv.slice(2);
const browser = await chromium.launch(), page = await (await browser.newContext({ deviceScaleFactor: 2, viewport: { width: 430, height: 900 } })).newPage();
const errors = []; page.on('pageerror', e => errors.push(String(e)));
let r;
if (part === 'play') {                                     // the real Play tab: pick FHK, play a move, read its answer and reasons
  await page.goto(new URL('#play', base).href); await page.waitForFunction(() => window.Play && window.Engines && Engines.fhk);
  await page.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready.then(() => 1));
  await page.waitForTimeout(8000); await page.evaluate(() => localStorage.setItem('chesscourse.play.v1', JSON.stringify({ v: 1, set: { s: { fhk: { level: 2 } } } })));   // the old default: must go to full strength
  await page.reload();    // from here on the service worker serves the files
  await page.locator('[data-pmodesel="human"]').first().click();
  await page.locator('[data-peng="fhk"]').first().click();
  await page.screenshot({ path: out.replace('.json', '-picker.png') });
  await page.locator('[data-pa="start"]').first().click();
  await page.waitForTimeout(1000); await page.locator('[data-sq="e2"]').first().click(); await page.waitForTimeout(400); await page.locator('[data-sq="e4"]').first().click();
  try { await page.locator('[data-fold="why"]').waitFor({ timeout: 30000 }); } catch (e) {
    await page.screenshot({ path: out.replace('.json', '-failed.png') });
    console.log(await page.evaluate(() => ({ stats: Play.stats, saved: JSON.parse(localStorage.getItem('chesscourse.play.v1') || '{}').game, text: document.body.innerText.slice(0, 600) })), errors); throw e; }
  await page.locator('[data-fold="why"] summary').first().click();
  await page.locator('[data-fold="why"]').scrollIntoViewIfNeeded(); await page.screenshot({ path: out.replace('.json', '-game.png'), fullPage: true });
  r = { time: await page.locator('.pms').first().innerText().catch(() => ''), level: await page.evaluate(() => JSON.parse(localStorage.getItem('chesscourse.play.v1')).set.s.fhk.level), why: await page.locator('[data-fold="why"]').innerText(), controlled: await page.evaluate(() => !!navigator.serviceWorker.controller) };
  // a few quick moves: every move FHK played keeps its reason, also when the player does not wait for it
  for (const [a, b] of [['d2', 'd3'], ['h2', 'h3'], ['a2', 'a3']]) { await page.waitForFunction(() => { const g = JSON.parse(localStorage.getItem('chesscourse.play.v1')).game; return g.moves.length % 2 === 0; }); await page.waitForTimeout(150); await page.locator(`[data-sq="${a}"]`).first().click(); await page.waitForTimeout(100); await page.locator(`[data-sq="${b}"]`).first().click(); await page.waitForTimeout(200); }
  await page.waitForTimeout(25000);
  Object.assign(r, await page.evaluate(() => { const g = JSON.parse(localStorage.getItem('chesscourse.play.v1')).game; return { fhkMoves: Math.floor(g.moves.length / 2), whys: Object.values(g.whys || {}).map(w => w.san + ': ' + w.reasons.join(' ')), list: !!document.querySelector('[data-fold="whys"]') }; }));
  await page.locator('[data-fold="whys"] summary').first().click(); await page.locator('[data-fold="whys"]').screenshot({ path: out.replace('.json', '-whys.png') });
  await page.context().setOffline(true); await page.reload(); // and without the internet
  r.offline = await page.evaluate(async () => { const a = await Engines.fhk.analyze('6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', { time: 300 }); return { core: await Engines.fhk.core(), move: a.san, eval: a.evalText, coach: (await Engines.fhk.coach('6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', { level: 5 })).coach.lead }; });
  r.ok = r.level === 5 && +(/depth (\d+)/.exec(r.time) || [0, 0])[1] >= 9 && r.controlled && r.offline.core === 'wasm-net' && r.offline.move === 'Rd8#' && r.offline.coach === 'It is checkmate.' && /Why FHK played/.test(r.why) && r.list && r.fhkMoves >= 3 && r.whys.length === r.fhkMoves;
} else if (part === 'coach') {                             // the coach set to FHK: its card, and its answer to a weak move
  await page.addInitScript(() => localStorage.setItem('chesscourse.coach.v1', JSON.stringify({ on: true, speed: 'full', eng: 'fhk', method: 'course', opening: '' })));
  await page.goto(new URL('#play', base).href); await page.locator('[data-pmodesel="human"]').first().click(); await page.locator('[data-peng="fhk"]').first().click(); await page.locator('[data-pa="start"]').first().click();
  const ready = () => page.waitForFunction(() => { const t = (document.getElementById('coach') || {}).innerText || ''; return /Coach:/.test(t) && !/checking deeper|is thinking/.test(t); }, null, { timeout: 90000 });
  await ready(); await page.locator('[data-sq="g2"]').first().click(); await page.waitForTimeout(400); await page.locator('[data-sq="g4"]').first().click();
  await page.locator('[data-cdrop="you"]').waitFor({ timeout: 90000 }); await ready();
  for (const k of ['you', 'why']) await page.locator(`[data-cdrop="${k}"] > summary`).click();
  await page.screenshot({ path: out.replace('.json', '-game.png'), fullPage: true });
  r = { card: await page.evaluate(() => document.getElementById('coach').innerText) }; r.ok = /costs [0-9.]+ pawns/.test(r.card) && /PLAN/i.test(r.card) && /HIS THREAT/i.test(r.card);
} else if (part === 'course') {                            // the course's own examples: the card names the idea and links to its lesson, and the lesson opens
  await page.goto(new URL('#play', base).href); await page.waitForFunction(() => window.FHKView && window.Chess && window.AdamLessons && Engines.fhk);
  const want = [['1k2r3/1q1r1p1p/1P6/1QR2p2/4b3/3P2PB/2PK1P1P/8 w - - 0 1', 'interference', 'M23'], ['r1b2rk1/ppp2ppp/3p1n2/8/3q4/3B4/PPP2PPP/R1BQ1RK1 w - - 0 1', 'Greek gift', 'M133'], ['2r2r2/ppb4k/2p3p1/2Pp3p/1P2P3/P4NqP/2Q3P1/4RRK1 b - - 0 1', 'exchange sacrifice', 'M108'],
    ['4r2k/1b1n1rp1/pp1qp1Rp/2p2p2/2PP4/2NB3R/PP1Q1PPP/6K1 w - - 0 1', 'Triangle mate', 'M68'], ['1R4k1/6p1/6Bp/6bP/3P4/4r3/1PPK4/8 b - - 3 34', 'windmill idea', 'M18'], ['rn4k1/5rpp/p1q5/1p2P3/8/1BN5/PPP2PPP/1K1R4 w - - 0 21', 'Mate next move against every answer', 'M40'], ['8/K7/8/8/8/8/3pk3/7Q w - - 0 1', 'Queen against pawn', 'M175'], ['1. e4 e5 2. Nf3 Nc6 3. Bc4', 'Italian Game', 'O01']];
  const got = []; for (const [at, name, id] of want) got.push(await page.evaluate(async ([at, name, id]) => {
    const c = new Chess(), fens = []; let fen = at; if (at[1] === '.') { const g = new Chess(); g.load_pgn(at); g.history().forEach(m => { fens.push(c.fen()); c.move(m); }); fen = c.fen(); }
    const r = await Engines.fhk.coach(fen, { level: 5, fens }), d = document.createElement('div'); d.innerHTML = FHKView.card(r); d.id = 'fhkcourse'; const old = document.getElementById('fhkcourse'); if (old) old.remove(); document.body.prepend(d); d.querySelectorAll('details').forEach(x => { x.open = true; });
    return { id, move: r.san, named: d.textContent.includes(name), linked: !!d.querySelector(`a[href="#learn/${id}"]`), method: /How to find this move/.test(d.textContent), bad: /undefined|NaN/.test(d.textContent) }; }, [at, name, id]));
  await page.locator('#fhkcourse').screenshot({ path: out.replace('.json', '-card.png') });
  const lessons = []; for (const [, , id] of want) { await page.goto(new URL('#learn/' + id, base).href); await page.waitForTimeout(1500); lessons.push(await page.evaluate(() => (document.body.innerText.match(/([^\n]+)\s+(?:★+\s+)?\d+ points/) || [])[1] || '')); }
  await page.screenshot({ path: out.replace('.json', '-lesson.png') });
  r = { got, lessons, ok: got.every(g => g.named && g.linked && g.method && !g.bad) && lessons.every(Boolean) };
} else if (part === 'lab') {                               // Puzzle Lab with FHK: every step of its calculation, and the first 12 puzzles
  await page.addInitScript(() => localStorage.setItem('chesscourse.adamver', 'fhk'));
  await page.goto(new URL('puzzle-lab/', base).href); await page.waitForSelector('#board img'); await page.click('#start');
  await page.waitForFunction(() => /step 1 of/.test(document.getElementById('ccount').textContent), null, { timeout: 90000 });
  const steps = []; for (;;) { steps.push(await page.locator('#cbody .now').innerText()); if (await page.locator('#cnext').isDisabled()) break; await page.click('#cnext'); if (/^Depth 6/.test(steps[steps.length - 1])) await page.screenshot({ path: out.replace('.json', '-depth.png'), fullPage: true }); }
  await page.evaluate(() => { for (let e = document.getElementById('test'); e; e = e.parentElement) if (e.tagName === 'DETAILS') e.open = true; }); await page.click('#test'); await page.waitForFunction(() => /\/12 solved/.test(document.getElementById('testout').textContent), null, { timeout: 400000 });
  r = { steps, solved: await page.locator('#testout').innerText() }; r.ok = steps.some(s => /What does he want/.test(s)) && steps.some(s => /^Depth 8/.test(s)) && steps.some(s => /main line/.test(s)) && /^Final choice/.test(steps[steps.length - 1]);
} else if (part === 'analysis') {                          // the coach chooser in the game analysis: FHK, its report, then Adam 2.0; and FHK's review of a game
  await page.addInitScript(() => { if (!localStorage.getItem('chesscourse.adamver')) localStorage.setItem('chesscourse.adamver', 'fhk'); });
  await page.goto(new URL('#study/analyze/new', base).href); await page.waitForSelector('[data-an-text]', { state: 'attached' });
  const says = async re => { await page.waitForFunction(s => new RegExp(s).test(document.querySelector('.anright').innerText), re, { timeout: 120000 }); return page.locator('.anright section').first().innerText(); };
  await page.evaluate(() => { document.querySelector('[data-androp="load"]').open = true; });
  await page.fill('[data-an-text]', 'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#'); await page.click('[data-an="load"]');
  for (let i = 1; i < 10; i++) await page.click(`.anmoves [data-ply="${i}"]`);
  r = { fhk: await says('FHK plays') }; await page.locator('[data-androp="why"] > summary').click(); await page.screenshot({ path: out.replace('.json', '-fhk.png'), fullPage: true });
  await page.click('[data-an="report"]'); await page.waitForSelector('.antab', { timeout: 120000 }); r.report = await page.locator('.antab').innerText(); r.marks = await page.locator('.anmoves').innerText();
  await page.selectOption('.an [data-coachpick]', 'adam2'); r.adam2 = await says('Adam 2.0 plays');
  r.review = await page.evaluate(() => Engines.fhk.review('e2e4 e7e5 g1f3 b8c6 f1c4 c6d4 f3e5 d8g5 e5f7 g5g2 h1f1 g2e4 c4e2 d4f3'.split(' '), { color: 'w' }));
  r.ok = /Nxf7\?\?/.test(r.marks) && /Be2\?\?/.test(r.marks) && r.review.moments.some(m => m.move === 'Be2');
} else {
  await page.goto(new URL('engines/fhk/test.html', base).href);
  r = await page.evaluate(p => FHKTest[p](), part);
}
r.part = part; r.base = base; r.errors = errors; r.ok = r.ok && !errors.length;
writeFileSync(out, JSON.stringify(r, null, 1) + '\n'); console.log(JSON.stringify(r, null, 1));
await browser.close(); process.exit(r.ok ? 0 : 1);
