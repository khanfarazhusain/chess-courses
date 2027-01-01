// Every kind of board in the app must have its CM button, and the window it opens must show the same pieces.
//   node app/tools/calc_mode/test_places.mjs http://127.0.0.1:8000/ [folder for pictures]
import { chromium } from 'playwright';
const [base, dir] = process.argv.slice(2);
const T = t => `#main button:has-text("${t}"), #main a:has-text("${t}")`;
const PLACES = [
  ['lesson', 'learn/M34/study', []],
  ['adam-lesson', 'learn/adam/l/b1', ['[data-ac="anyway"]']], ['adam-basics', 'learn/adam/b/last', []], ['adam-game', 'learn/adam/game', ['[data-ac="start"], ' + T('Start')]], ['adam-rules', 'learn/adam/daily', []],
  ['trainer', 'learn/trainer/O01/w', [T('Start')]], ['trainer-understand', 'learn/trainer/O01/w', [T('Understand')]], ['repertoire', 'learn/repertoire/O01', [T('Start the lesson')]],
  ['rush', 'practice', ['[data-pa="rush-start"]']], ['daily', 'practice', ['[data-pa="daily"]']],
  ['play', 'play', ['[data-pmodesel="human"]', '[data-pa="start"]']], ['computers', 'play', ['[data-pmodesel="cvc"]', '[data-pside="b"] [data-pseng="adam2"]', '[data-pa="start"]', '[data-pa="pause"]']], ['play-coach', 'play', ['[data-pmodesel="human"]', '[data-pa="start"]', '#main .card button[role="switch"], #main [data-coachsw], #main .card input[type=checkbox]']],
  ['analyze', 'study/analyze/new', []], ['free-board', 'study/board', []], ['library-game', 'study/game/17797', []],
  ['puzzle-lab', null, []], ['burger-lesson', 'learn/burger/l/m1', []], ['burger-count', 'learn/burger/count', []],
];
const browser = await chromium.launch(process.env.CHANNEL ? { channel: process.env.CHANNEL } : {});
let bad = 0;
async function run([name, hash, clicks], width) {
  const ctx = await browser.newContext({ viewport: width > 700 ? { width, height: 800 } : { width, height: 800 }, serviceWorkers: 'block' }), p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await p.goto(hash === null ? new URL('puzzle-lab/', base).href : new URL('#' + hash, base).href);
  try {
    for (const c of clicks) { const l = p.locator(c).filter({ visible: true }).first(); await l.click({ timeout: 8000 }); }
    await p.locator('.board:visible, #board > div').first().waitFor({ timeout: 12000 }); await p.waitForTimeout(700);
  } catch (e) { errs.push(String(e).replace(/\s+/g, ' ').slice(0, 500) + ' no board: ' + (await p.evaluate(() => (document.querySelector('#main') || document.body).innerText.replace(/\s+/g, ' ').slice(0, 260)))); }
  const s = await p.evaluate(() => {
    const vis = e => e.getClientRects().length > 0, boards = [...document.querySelectorAll('.board:not(.cpast), #board')].filter(vis), btns = [...document.querySelectorAll('[data-cm]')].filter(vis);
    const b = boards[0]; let pcs = b && b.id === 'board' ? [...b.children].filter(x => x.firstChild).map(x => x.dataset.s + x.firstChild.alt[0] + x.firstChild.alt[1].toUpperCase()) : b ? [...b.querySelectorAll('.sq')].filter(x => x.querySelector('.pc')).map(x => { const m = x.querySelector('.pc').className.match(/pc (w|b) p-(\w)/); return (x.dataset.sq || x.dataset.lsq) + m[1] + m[2]; }) : [];
    const o = btns[0] && btns[0].getBoundingClientRect(), under = o && document.elementFromPoint(o.x + o.width / 2, o.y + o.height / 2);
    return { boards: boards.length, btns: btns.length, pcs: pcs.sort().join(' '), wide: document.documentElement.scrollWidth > innerWidth + 1, hit: !o || o.bottom > innerHeight || o.top < 0 || (under && under.closest('[data-cm]') === btns[0]) };
  });
  if (dir) await p.screenshot({ path: `${dir}/${name}-${width}.png` });
  let copy = null;
  if (s.btns) {
    // one click event: a page that redraws itself (Analyze) can otherwise make Playwright click again, onto the open window
    await p.locator('[data-cm]').filter({ visible: true }).first().dispatchEvent('click');
    copy = await p.evaluate(() => [...document.querySelectorAll('.cmov .sq')].filter(x => x.querySelector('.pc')).map(x => { const m = x.querySelector('.pc').className.match(/pc (w|b) p-(\w)/); return x.dataset.cmq + m[1] + m[2]; }).sort().join(' '));
    if (dir) await p.screenshot({ path: `${dir}/${name}-${width}-cm.png` });
  }
  const ok = !errs.length && s.boards > 0 && s.boards === s.btns && s.pcs && s.hit && copy === s.pcs; if (!ok) bad++;
  console.log(ok ? 'ok  ' : 'FAIL', name, width, `boards ${s.boards}, buttons ${s.btns}`, copy === s.pcs ? '' : `pieces differ: ${s.pcs.slice(0, 60)} / ${String(copy).slice(0, 60)}`, s.hit ? '' : 'button covered', errs.join(' ; '));
  await ctx.close();
}
const jobs = PLACES.flatMap(x => [[x, 400], [x, 1280]]);
await Promise.all([0, 1, 2, 3, 4, 5].map(async () => { for (let j; (j = jobs.shift());) await run(...j); }));
await browser.close(); console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
