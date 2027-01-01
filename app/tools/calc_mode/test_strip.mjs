// The winning strip above the calculation board: on every page that has CM, right side winning, its switch, and the game's own strip untouched.
//   node app/tools/calc_mode/test_strip.mjs http://127.0.0.1:8000/ [folder for pictures]
import { chromium } from 'playwright';
const [base, dir] = process.argv.slice(2), browser = await chromium.launch();
let bad = 0;
const check = (t, ok, x = '') => { if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', t, ok ? '' : JSON.stringify(x)); };
async function run(name, path, size) {
  const n = `${name} ${size.width}:`, ctx = await browser.newContext({ viewport: size, serviceWorkers: 'block' }), p = await ctx.newPage();
  p.on('pageerror', e => check(`${n} no page error`, false, String(e).slice(0, 200)));
  await p.goto(new URL(path, base).href); await p.waitForFunction(() => window.Calc && window.EvalStrip && window.Engines);
  const open = (fen, flip = false) => p.evaluate(([f, x]) => { Calc.close(); document.querySelector('#cmt')?.remove(); const d = document.createElement('div'); d.id = 'cmt'; d.innerHTML = Calc.btn(f, x); document.body.append(d); d.firstChild.click(); }, [fen, flip]);
  const val = () => p.evaluate(() => { const e = document.querySelector('.cmov .evstrip'); return e ? { w: parseInt(e.firstElementChild.style.width), t: e.title } : null; });
  const until = async (t, f) => { let v; for (let i = 0; i < 60; i++) { v = await val(); if (f(v)) break; await p.waitForTimeout(150); } check(`${n} ${t}`, f(v), v); };
  const mv = async u => { await p.click(`.cmov [data-cmq="${u.slice(0, 2)}"]`); await p.click(`.cmov [data-cmq="${u.slice(2, 4)}"]`); };
  await open('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNB1KBNR w KQkq - 0 1'); await until('White without a queen: black strip', v => v && v.w < 15);
  await open('rnb1kbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR b KQkq - 0 1', true); await until('Black without a queen, board turned: white strip', v => v && v.w > 85);
  await open('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'); await until('the start: about the middle', v => v && v.w > 42 && v.w < 60 && v.w !== 50);
  for (const u of ['e2e4', 'e7e5', 'd1h5', 'g7g6']) await mv(u); await until('after a blunder the value follows', v => v && v.w !== 50 && /better|equal/.test(v.t));
  await mv('h5e5'); await until('a pawn up with check: White better', v => v && v.w > 60);
  if (dir) await p.screenshot({ path: `${dir}/${name}-${size.width}.png` });
  const at = () => p.evaluate(() => { const r = document.querySelector('.cmov .board').getBoundingClientRect(); return [r.x, r.y, r.width].map(Math.round).join(); }), on = await at();
  const fits = await p.evaluate(() => { const s = document.querySelector('.cmov .evstrip').getBoundingClientRect(), h = document.querySelector('.cmhead').getBoundingClientRect(); return s.height === 4 && s.top >= h.bottom - 1; }); check(`${n} 4px, clear of the heading`, fits);
  await p.click('.cmov [data-cmdo="strip"]'); check(`${n} off, the board stays where it is`, await val() === null && await at() === on, [on, await at()]);
  await p.click('.cmov [data-cmdo="strip"]'); await p.click('.cmov [data-cmdo="reset"]'); await p.click('.cmov [data-cmdo="clear"]'); await mv('d2d4'); await until('on again, works again', v => v && v.w !== 50);
  await open('6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1'); await mv('a1a8'); await until('mate: all white', v => v && v.w === 100);
  await open('8/8/8/3N4/8/8/8/8 w - - 0 1'); check(`${n} no strip without kings`, await val() === null);
  await ctx.close();
}
async function game() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: 'block' }), p = await ctx.newPage();
  p.on('pageerror', e => check('game: no page error', false, String(e).slice(0, 200)));
  await p.goto(new URL('#play', base).href); await p.click('[data-pmodesel="human"]'); await p.click('[data-pa="start"]'); await p.waitForFunction(() => EvalStrip.state().fen);
  const w = () => p.evaluate(() => document.querySelector('#evstrip').firstElementChild.style.width), was = await w();
  await p.click('#main [data-cm]'); for (const u of ['g2g4', 'e7e5', 'f2f3', 'd8h4']) { await p.click(`.cmov [data-cmq="${u.slice(0, 2)}"]`); await p.click(`.cmov [data-cmq="${u.slice(2, 4)}"]`); }
  await p.waitForFunction(() => document.querySelector('#cmstrip i').style.width === '0%'); check("game: mate on the copy, the game's strip did not move", await w() === was, [was, await w()]);
  await ctx.close();
}
const P = { width: 390, height: 844 }, W = { width: 1280, height: 800 };
const jobs = [game, ...[['app', '#study/board'], ['puzzle-lab', 'puzzle-lab/'], ['burger-lab', 'burger-lab/'], ['burger-mine', 'burger-mine/']].flatMap(([n, u]) => [P, W].map(s => () => run(n, u, s)))];
await Promise.all([0, 1, 2].map(async () => { for (let j; (j = jobs.shift());) await j().catch(e => check('ran to the end', false, String(e).slice(0, 300))); }));
await browser.close(); console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
