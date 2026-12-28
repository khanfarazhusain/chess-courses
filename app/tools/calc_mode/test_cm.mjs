// Calculation mode: the rules of the copy board, and that nothing reaches the real game, puzzle or score.
//   node app/tools/calc_mode/test_cm.mjs http://127.0.0.1:8000/
import { chromium } from 'playwright';
const base = process.argv[2], browser = await chromium.launch(process.env.CHANNEL ? { channel: process.env.CHANNEL } : {});
let bad = 0;
const check = (t, ok, x = '') => { if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', t, ok ? '' : JSON.stringify(x)); };
async function page(hash, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 800 }, serviceWorkers: 'block', ...opts }), p = await ctx.newPage();
  p.on('pageerror', e => check('no page error', false, String(e).slice(0, 200)));
  await p.goto(new URL(hash === null ? 'puzzle-lab/' : '#' + hash, base).href); return p;
}
const sq = (p, q) => p.locator(`.cmov [data-cmq="${q}"]`);
const mv = async (p, ...l) => { for (const u of l) { await sq(p, u.slice(0, 2)).click(); await sq(p, u.slice(2, 4)).click(); if (u[4]) await p.click(`.cmov [data-cmpromo="${u[4]}"]`); } };
const at = (p, q) => p.evaluate(q => { const x = document.querySelector(`.cmov [data-cmq="${q}"] .pc`); return x ? x.className.match(/pc (w|b) p-(\w)/).slice(1).join('') : ''; }, q);
const txt = (p, s) => p.locator('.cmov ' + s).allInnerTexts().then(a => a.join(' | ').replace(/\s+/g, ' '));
const act = (p, a) => p.click(`.cmov [data-cmdo="${a}"]`);
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

async function rules() {
  const p = await page('study/board'); await p.waitForSelector('[data-cm]');
  const open = async (fen, flip) => { await p.evaluate(([f, x]) => { Calc.close(); document.querySelector('#cmtest')?.remove(); const d = document.createElement('div'); d.id = 'cmtest'; d.style = 'position:fixed;top:0;left:0;z-index:9999'; d.innerHTML = Calc.btn(f, x); document.body.append(d); }, [fen, flip]); await p.click('#cmtest [data-cm]'); };
  await open(START); await sq(p, 'e2').click();
  check('dots on the legal squares', (await p.locator('.cmov .tdot').count()) === 2);
  await sq(p, 'e5').click(); check('an illegal move is not played', (await at(p, 'e2')) === 'wP' && (await at(p, 'e5')) === '');
  await mv(p, 'e7e5'); check('only the side to move can move', (await at(p, 'e7')) === 'bP');
  await mv(p, 'e2e4', 'd7d5', 'e4d5', 'd8d5', 'b1c3');
  check('capture and material', (await txt(p, '.cmst')).includes('Material: equal') && (await at(p, 'd5')) === 'bQ', await txt(p, '.cmst'));
  check('the line is written', (await txt(p, '.cmline')).startsWith('A 1.e4 d5 2.exd5 Qxd5 3.Nc3'), await txt(p, '.cmline'));
  await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); check('two moves back with the keys', (await at(p, 'd8')) === 'bQ' && (await at(p, 'd5')) === 'wP');
  check('material after exd5', (await txt(p, '.cmst')).includes('White +1'), await txt(p, '.cmst'));
  await mv(p, 'g8f6'); check('another move there starts line B, A stays', (await p.locator('.cmline').count()) === 2 && (await txt(p, '.cmline')).includes('Qxd5'), await txt(p, '.cmline'));
  await p.click('.cmov [data-cmgo="0,4"]'); check('tap a move of line A', (await at(p, 'c3')) === 'wN' && (await at(p, 'd5')) === 'bQ');
  await act(p, 'reset'); check('reset: the start again, both lines kept', (await at(p, 'e2')) === 'wP' && (await p.locator('.cmline').count()) === 2 && await p.isDisabled('.cmov [data-cmdo="prev"]'));
  await act(p, 'next'); check('forward follows the line', (await at(p, 'e4')) === 'wP');
  await p.click('.cmov [data-cmdel="1"]'); check('remove line B', (await p.locator('.cmline').count()) === 1);
  await act(p, 'flip'); check('flip', (await p.locator('.cmov .sq').first().getAttribute('data-cmq')) === 'h1');
  await act(p, 'close'); await p.click('#cmtest [data-cm]'); check('opened again: at the real position, line kept', (await at(p, 'e2')) === 'wP' && (await p.locator('.cmline').count()) === 1);
  await act(p, 'clear'); check('clear', (await p.locator('.cmline').count()) === 0);
  await p.keyboard.press('Escape'); check('Esc closes', (await p.locator('.cmov').count()) === 0);
  await open('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1'); await mv(p, 'e1g1', 'e8c8'); check('castling, both ways', (await at(p, 'f1')) === 'wR' && (await at(p, 'd8')) === 'bR');
  await open('4k3/8/8/8/8/8/8/R3K2R w'); await mv(p, 'e1c1'); check('short course position: castling allowed from home', (await at(p, 'd1')) === 'wR');
  await open('4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 2'); await mv(p, 'e5d6'); check('en passant', (await at(p, 'd5')) === '' && (await txt(p, '.cmline')).includes('2.exd6'), await txt(p, '.cmline'));
  await open('1n5k/P7/8/8/8/8/8/K7 w - - 0 1'); await mv(p, 'a7b8n'); check('promotion with choice, by capture', (await at(p, 'b8')) === 'wN');
  await open('6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1'); await mv(p, 'a1a8'); check('mate is said', (await txt(p, '.cmst')).startsWith('White mates') && (await txt(p, '.cmline')).includes('Ra8#'), await txt(p, '.cmst'));
  await open('4k3/8/8/8/8/8/4r3/4K3 w - - 0 1'); check('check is said', (await txt(p, '.cmst')).includes('check!'));
  await open('6k1/8/8/8/8/8/8/R5K1 b - - 0 30'); await mv(p, 'g8f7'); check('Black starts, right move number', (await txt(p, '.cmline')).includes('30…Kf7'), await txt(p, '.cmline'));
  await open('8/8/8/3N4/8/8/8/8 w - - 0 1'); await mv(p, 'd5f6'); check('a diagram without kings', (await at(p, 'f6')) === 'wN');
  await open(START, true); check('same side at the bottom as the real board', (await p.locator('.cmov .sq').first().getAttribute('data-cmq')) === 'h1');
  await open(START); const a = await sq(p, 'g1').boundingBox(), z = await sq(p, 'f3').boundingBox();
  await p.mouse.move(a.x + 20, a.y + 20); await p.mouse.down(); await p.mouse.move(a.x, a.y - 60, { steps: 3 }); await p.mouse.move(z.x + 20, z.y + 20, { steps: 3 }); await p.mouse.up();
  check('dragging a piece', (await at(p, 'f3')) === 'wN' && (await p.locator('.cmghost').count()) === 0);
  await sq(p, 'e7').focus(); await p.keyboard.press('Enter'); await sq(p, 'e5').focus(); await p.keyboard.press('Enter'); check('playing with the keyboard', (await at(p, 'e5')) === 'bP');
  await p.context().close();
}

// what the page itself holds: its boards, texts and everything it saved
const real = p => p.evaluate(() => ({ html: (document.querySelector('#main') || document.querySelector('#boardwrap').parentElement).innerText.replace(/\d+:\d\d/g, '').replace(/\s+/g, ' '), pcs: [...document.querySelectorAll('#main .board .pc, #board img')].map(x => (x.closest('[data-sq],[data-s]') || x).outerHTML.replace(/class="[^"]*sq[^"]*"/, '')).join(''), store: JSON.stringify(Object.entries(localStorage).filter(([k]) => !/time|board\.v1/.test(k)).sort()) }));
const anyMoves = (p, n) => p.evaluate(n => {
  const click = e => e.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 0 })), all = [...'abcdefgh'].flatMap(f => [...'12345678'].map(r => f + r));
  for (let i = 0; i < n; i++) { let done = false;
    for (const q of all) { click(document.querySelector(`.cmov [data-cmq="${q}"]`)); const t = document.querySelector('.cmov .tcap') || document.querySelector('.cmov .tdot'); if (!t) continue; click(t); const x = document.querySelector('.cmov [data-cmpromo]'); if (x) x.click(); done = true; break; }
    if (!done) return i; }
  return n; }, n);
async function untouched(name, hash, clicks, wait, plays) {   // plays: the lesson board moves by itself, so its pieces are not compared
  const p = await page(hash);
  for (const c of clicks) await p.locator(c).filter({ visible: true }).first().click();
  await p.locator('[data-cm]').filter({ visible: true }).first().waitFor(); await p.waitForTimeout(wait);
  const before = await real(p);
  await p.locator('[data-cm]').filter({ visible: true }).first().click();
  const n = await anyMoves(p, 5), lines = await p.locator('.cmline').count(); await p.keyboard.press('1'); await p.keyboard.press('Enter'); await p.keyboard.press('ArrowRight'); if (await p.locator('.cmov').count()) await act(p, 'close');
  const after = await real(p);
  for (const k of plays ? ['store'] : ['html', 'pcs', 'store']) check(`${name}: ${n} moves in CM, real ${{ html: 'page and score', pcs: 'board', store: 'saved data' }[k]} the same`, n > 0 && lines > 0 && before[k] === after[k], [n, before[k].slice(0, 300), after[k].slice(0, 300)]);
  return p;
}
async function play() {
  const p = await untouched('Play', 'play', ['[data-pmodesel="human"]', '[data-pa="start"]'], 2500);
  await p.click('#pboard [data-sq="e2"]'); await p.click('#pboard [data-sq="e4"]');
  check('Play: a real move works after CM', await p.evaluate(() => !!document.querySelector('#pboard [data-sq="e4"] .pc')));
  await p.locator('[data-cm]').filter({ visible: true }).first().click();
  check('Play: CM has the position after the real move', (await at(p, 'e4')) === 'wP');
  await p.waitForSelector('.cmnew', { timeout: 30000 }); check('Play: it says when the computer has answered', true);
  await act(p, 'sync'); check('Play: use the new position', (await txt(p, '.cmst')).startsWith('White to move'), await txt(p, '.cmst'));
  await p.context().close();
}
const T = t => `#main button:has-text("${t}"), #main a:has-text("${t}")`;
const parts = [rules, play,
  () => untouched('Puzzle rush', 'practice', ['[data-pa="rush-start"]'], 800),
  () => untouched('Daily practice', 'practice', ['[data-pa="daily"]'], 800),
  () => untouched('Trainer', 'learn/trainer/O01/w', [T('Start')], 1500),
  () => untouched('Lesson', 'learn/M34/study', [], 1500, true),
  () => untouched('Adam lesson', 'learn/adam/b/last', [], 1500),
  () => untouched('Puzzle Lab', null, [], 3000)];
const run = parts.map((f, i) => [f, i]);
await Promise.all([0, 1, 2, 3].map(async () => { for (let j; (j = run.shift());) await j[0]().catch(e => check('part ' + j[1] + ' ran', false, String(e).slice(0, 300))); }));
await browser.close(); console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
