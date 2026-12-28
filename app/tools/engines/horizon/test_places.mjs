/* Horizon in every place where FHK or Adam 2.0 can be chosen.  node test_places.mjs <app address> [part] [folder for pictures]
 * CHANNEL=chrome uses the Chrome of this computer. Each part also checks that no button is cut off on a phone. */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const [base, only, out = 'out'] = process.argv.slice(2), W = +process.env.WIDTH || 375; mkdirSync(out, { recursive: true });
const browser = await chromium.launch(process.env.CHANNEL ? { channel: process.env.CHANNEL } : {}); let bad = 0;
const ok = (n, good, more = '') => { if (!good) bad++; console.log(good ? 'ok  ' : 'BAD ', n, String(more).slice(0, 300)); };
const START = [['pmodesel', 'human'], ['peng', 'horizon'], ['pa', 'start']];
async function part(name, before, f) {
  if (only && !only.split(',').includes(name)) return;
  const page = await (await browser.newContext({ viewport: { width: W, height: 850 }, deviceScaleFactor: 2 })).newPage(), errors = []; page.on('pageerror', e => errors.push(String(e))); page.setDefaultTimeout(90000);
  if (before) await page.addInitScript(before);
  const open = async h => { await page.goto(base + h); if (!h.startsWith('puzzle')) await page.waitForFunction(() => window.Engines && Engines.horizon && window.Play); };
  const fits = async () => { const r = await page.evaluate(() => [...document.querySelectorAll('button, a.btn')].filter(e => e.offsetParent && !e.closest('.pengs, .acbots') && e.scrollWidth > e.clientWidth + 1).map(e => e.textContent.trim().slice(0, 30))); ok(name + ': no button is cut off', !r.length, r); };
  const tap = async l => { for (const [k, v] of l) await page.locator(`[data-${k}="${v}"]`).filter({ visible: true }).first().click(); };
  const move = async (a, b) => { await page.locator(`[data-sq="${a}"]`).first().click(); await page.waitForTimeout(250); await page.locator(`[data-sq="${b}"]`).first().click(); };
  const ready = () => page.waitForFunction(() => { const t = (document.getElementById('coach') || {}).innerText || ''; return /Coach:/.test(t) && !/checking deeper|thinking/.test(t); });
  try { await f({ page, open, fits, tap, move, ready, shot: (n = '') => page.screenshot({ path: `${out}/${name}${n}-${W}.png`, fullPage: true }) }); } catch (e) { ok(name, false, e); await page.screenshot({ path: `${out}/${name}-failed.png` }).catch(() => {}); }
  ok(name + ': no script error', !errors.length, errors); await page.context().close();
}
const set = o => `for (const [k, v] of Object.entries(${JSON.stringify(o)})) if (localStorage.getItem(k) == null) localStorage.setItem(k, v)`, coachOn = set({ 'chesscourse.coach.v1': JSON.stringify({ on: true, speed: 'full', eng: 'horizon', method: 'course', opening: '' }) });

await part('play', null, async ({ page, open, fits, tap, move, shot }) => {
  await open('#play'); await tap(START.slice(0, 2)); ok('play: five levels', await page.locator('[data-plevel]').count() === 5); await fits(); await tap(START.slice(2)); await page.waitForTimeout(600); await move('e2', 'e4');
  await page.locator('[data-fold="why"]').waitFor(); const w = await page.locator('[data-fold="why"] > summary').innerText(); ok('play: why Horizon played it', /Why Horizon played/.test(w), w);
  await tap([['fold', 'why']]).catch(() => {}); ok('play: the reasons are kept', await page.evaluate(() => Object.values(JSON.parse(localStorage['chesscourse.play.v1']).game.whys).some(x => x.eng === 'horizon' && x.reasons.length))); await fits(); await shot();
});
await part('coach', coachOn, async ({ page, open, fits, tap, move, ready, shot }) => {
  await open('#play'); await tap(START); await ready(); await move('g2', 'g4'); await page.locator('[data-cdrop="you"]').waitFor(); await ready();
  for (const k of ['you', 'why', 'set']) await page.locator(`[data-cdrop="${k}"] > summary`).click(); const t = await page.locator('#coach').innerText();
  ok('coach: my move against Horizon’s', /Your move and Horizon/.test(t)); ok('coach: threat, plan and what changed', /HIS THREAT/i.test(t) && /PLAN/i.test(t)); ok('coach: no FHK or raw text in the card', !/\$\{/.test(t) && !/FHK (plays|always|speaks)/.test(t));
  ok('coach: four coaches', (await page.locator('[data-coach="eng"]').allInnerTexts()).join() === 'Adam 2.0,Adam 4.0,FHK,Horizon'); await fits(); await shot(); await tap([['v', 'adam2']]); await page.waitForTimeout(500); await fits();
});
await part('cvc', set({ 'chesscourse.play.v1': JSON.stringify({ v: 1, set: { cvc: { w: { eng: 'horizon', ss: { horizon: { level: 2 } } }, b: { eng: 'fhk', ss: { fhk: { level: 1 } } } } } }) }), async ({ page, open, fits, tap, shot }) => {
  await open('#play'); await tap([['pmodesel', 'cvc']]); await page.locator('[data-pa="start"]').filter({ visible: true }).first().click();
  await page.waitForFunction(() => { const g = JSON.parse(localStorage['chesscourse.play.v1']).game, w = Object.values((g && g.whys) || {}).map(x => x.eng); return w.includes('horizon') && w.includes('fhk'); });
  await page.waitForFunction(() => /Horizon and FHK|FHK and Horizon/.test((document.querySelector('[data-fold="whys"] summary') || {}).textContent || '')); ok('cvc: Horizon v FHK, both explained', true); await fits(); await shot();
});
await part('review', set({ 'chesscourse.adamver': 'horizon' }), async ({ page, open }) => {
  await open('#play'); const r = await page.evaluate(() => Engines.horizon.review('e2e4 e7e5 g1f3 b8c6 f1c4 c6d4 f3e5 d8g5 e5f7 g5g2 h1f1 g2e4 c4e2 d4f3'.split(' '), { color: 'w' })); ok('review: Be2 loses to mate', r.moments.some(m => m.move === 'Be2') && r.conclusion, r.conclusion);
});
await part('analyze', set({ 'chesscourse.adamver': 'horizon' }), async ({ page, open, fits, shot }) => {
  await open('#study/analyze/new'); await page.waitForSelector('[data-an-text]', { state: 'attached' }); await page.evaluate(() => { document.querySelector('[data-androp="load"]').open = true; });
  { // the coach's answers redraw the page: typing goes on, and a pressed button still works
    const redraw = () => page.evaluate(() => { document.querySelector('.an [data-coachpick]').dispatchEvent(new Event('change', { bubbles: true })); }), text = page.locator('[data-an-text]');
    await redraw(); await text.click(); await page.keyboard.type('d4 '); await redraw(); await page.keyboard.type('d5'); ok('analyze: typing survives a redraw', await text.inputValue() === 'd4 d5');
    const b = page.locator('[data-an="load"]'); await b.scrollIntoViewIfNeeded(); const r = await b.boundingBox(); await page.mouse.move(r.x + 9, r.y + 9); await page.mouse.down(); await redraw(); await page.mouse.up(); await page.waitForTimeout(300);
    ok('analyze: Load works during a redraw', await page.locator('.anmoves [data-ply]').count() === 2); await page.evaluate(() => { document.querySelector('[data-androp="load"]').open = true; });
  }
  await page.fill('[data-an-text]', 'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#'); await page.click('[data-an="load"]'); for (let i = 1; i < 10; i++) await page.click(`.anmoves [data-ply="${i}"]`);
  await page.waitForFunction(() => /Horizon plays/.test(document.querySelector('.anright').innerText)); await page.click('[data-an="report"]'); await page.waitForSelector('.antab'); ok('analyze: report marks Be2??', /Be2\?\?/.test(await page.locator('.anmoves').innerText())); await fits(); await shot();
});
await part('board', coachOn, async ({ open, fits, ready, shot }) => { await open('#study/board'); await ready(); ok('free board: Horizon coaches', true); await fits(); await shot(); });
await part('strip', set({ 'chesscourse.strip.eng': 'horizon' }), async ({ page, open, tap }) => {
  await open('#play'); await tap(START.slice(0, 1)); ok('strip: Horizon chosen', await page.locator('[data-stripeng]').inputValue() === 'horizon'); await tap(START.slice(1)); await page.locator('#evstrip').waitFor();
  const v = await page.evaluate(() => Engines.horizon.value('6k1/5ppp/8/8/8/8/5PPP/3RQ1K1 w - - 0 1', 250)); ok('strip: value', v > 90000, v);
});
await part('lab', null, async ({ page, open, fits, shot }) => {
  await open('puzzle-lab/#fen=' + encodeURIComponent('6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1') + '&sol=d1d8&id=x&eng=horizon'); await page.waitForSelector('#board img'); ok('lab: Horizon chosen by the link', await page.locator('#adamver').inputValue() === 'horizon');
  await page.click('#start'); await page.waitForFunction(() => /step 1 of/.test(document.getElementById('ccount').textContent)); ok('lab: Horizon’s own method', await (async () => { await page.click('#method'); const t = await page.locator('#methodbox').innerText(); return /Horizon’s method/.test(t) && /Order/.test(t); })()); await fits(); await shot(); const seen = []; let last = ''; while (!(await page.locator('#cnext').isDisabled())) { await page.click('#cnext'); last = await page.locator('#cbody .now').innerText(); seen.push(last); if (/^⚖/.test(last)) await shot('-count'); } ok('lab: order and count are shown', seen.some(s => /Which move first/.test(s)) && seen.some(s => /Count: pieces/.test(s))); ok('lab: every step, to the move', /Final choice: Rd8#/.test(last), last);
});
await part('walk', set({ 'chesscourse.adamver': 'horizon' }), async ({ page, open, fits, shot }) => {   // the walkthrough data is made up here: the app has none at the moment
  await page.route('**/course/calc/U022.json*', r => r.fulfill({ json: { 'U022.1': { steps: [{ g: 'start', h: 'x', t: 'x', sq: [], ar: [], fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w' }, { g: 'verdict', h: 'x', t: 'x', sq: [], ar: [], mv: 'h5f7', fen: 'r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b' }] } } }));
  await open('#learn'); await page.evaluate(() => CalcWalk.open('U022.1', 'Test')); await page.locator('[data-cwmode="deep"]').click(); await page.waitForFunction(() => /Horizon's calculation/.test((document.querySelector('.cwstep') || {}).textContent || '')); ok('deep calculation: Horizon', true); await fits(); await shot();
});
await part('course', null, async ({ page, open, fits, tap, shot }) => {
  await open('#learn/adam/game'); await page.locator('[data-ac="bot"][data-v="horizon"]').click(); await fits(); await page.locator('[data-ac="color"][data-v="b"]').click(); await shot(); await page.locator('[data-ac="start"]').click();
  await page.waitForFunction(() => /against Horizon/.test(document.querySelector('main').textContent)); await page.waitForFunction(() => /1\.\s*\S/.test((document.querySelector('.acmoves') || {}).textContent || '')); ok('Adam course: Horizon plays the first move', true);
});
await part('practice', null, async ({ page, open, fits, shot }) => {
  await open('#practice'); await page.waitForTimeout(800); await page.evaluate(() => { const d = document.createElement('div'); d.className = 'card'; d.innerHTML = labLink({ t: 'pz', p: { fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', sol: ['d1d8'], id: 'x' }, e: {} }); document.querySelector('main').prepend(d); });
  ok('practice: three engines', (await page.locator('.solvewith a').allInnerTexts()).join() === 'Adam 2.0,FHK,Horizon'); await fits(); await shot();
});
await part('offline', null, async ({ page, open }) => {
  await open('#play'); await page.evaluate(() => navigator.serviceWorker.ready.then(() => 1)); await page.waitForTimeout(12000); await page.reload(); await page.context().setOffline(true); await page.reload(); await page.waitForFunction(() => window.Engines && Engines.horizon);
  const r = await page.evaluate(() => Engines.horizon.coach('6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', { level: 5 })); ok('offline: Horizon and its explanation', r.san === 'Rd8#' && r.coach, r.san);
});
await browser.close(); process.exit(bad ? 1 : 0);
