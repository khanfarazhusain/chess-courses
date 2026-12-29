// Plays every lesson and trainer of the Burger Technique course and some Burger Lab puzzles in a real browser, with right and wrong answers.
//   node app/tools/burger/test.mjs http://127.0.0.1:8000/ [part/parts] [folder for pictures]
import { chromium } from 'playwright';
const [base, part = '0/1', dir] = process.argv.slice(2), [k, n] = part.split('/').map(Number);
const browser = await chromium.launch(process.env.CHANNEL ? { channel: process.env.CHANNEL } : {});
let bad = 0;
/* one step in the page: answers the open question by clicking on it. miss: chance of a wrong answer */
const step = miss => {
  const B = window.Burger, R = B.run, T = B.task, q = s => document.querySelector('#main ' + s), S = window.BurgerScan; if (!R) return 'no run'; if (R.fail) return 'failed to load'; if (R.end) return 'end'; if (!T || T.wait) return 'wait';
  const txt = q('.acpanel') ? q('.acpanel').innerText : ''; if (/undefined|NaN|\[object|\bnull\b/.test(txt)) return 'bad text: ' + txt.slice(0, 300); if (!txt.trim()) return 'empty panel';
  const x = T.x, click = s => { const e = q(s); if (!e) throw new Error('missing ' + s + ' in ' + x.k + ': ' + txt.slice(0, 120)); e.click(); return x.k; }, wrong = Math.random() < miss && !T.over;
  if (T.walk || T.over) return q('[data-bu=fwd]') ? click('[data-bu=fwd]') : click('[data-bu=next]');
  if (x.k === 'pairs' && T.off.length < B.leftOver(T.fen).dim.length) { const D = B.leftOver(T.fen).dim, i = T.off.length; if (i === 0 && Math.random() < .3) return click('[data-bu=give]'); click(`[data-sq=${D[i]}]`); return click(`[data-sq=${D[i + 1]}]`); }
  if (x.k === 'mat' || x.k === 'pairs') { const d = S.scan(T.fen).mat.diff + (wrong ? 1 : 0); while (T.n !== d) click(`[data-bu=${T.n < d ? 'plus' : 'less'}]`); return click('[data-bu=mat]'); }
  if (x.k === 'count') { const b = S.read(T.fen), i = S.ix(x.sq), c = b[i].c, o = c === 'w' ? 'b' : 'w'; for (const [w, m] of [['a', S.hitters(b, i, o).length], ['d', S.hitters(b, i, c).length + (wrong ? 1 : 0)]]) while (T[w] < m) click(`[data-bu=plus][data-v=${w}]`); return click('[data-bu=count]'); }
  if (x.k === 'tap') { if (!wrong && !T.tap.length) [...new Set(S.scan(T.fen)[x.side === 'own' ? 'own' : 'his'].filter(t => t.f === 0 && !t.pawn).map(t => t.sq))].forEach(s => click(`[data-sq=${s}]`)); return click('[data-bu=tap]'); }
  if (x.k === 'blind') { (wrong ? ['a1'] : x.want).forEach(s => click(`[data-sq=${s}]`)); return click('[data-bu=blind]'); }
  if (x.k === 'slow') return q('[data-bu=slow]') ? click('[data-bu=slow]') : click('[data-bu=clear]');
  if (x.k === 'sweep') return click(`[data-bu=sweep][data-v="${T.tap.length}"]`);
  if (x.k === 'recall') return T.show ? click(`[data-bu=knew][data-v="${wrong ? 0 : 1}"]`) : click('[data-bu=show]');
  if (x.k === 'move') { if (T.bad) return click('[data-bu=again]'); const right = x.p.line[T.ply]; let u = right; if (wrong) { const L = B.at(x.p, T.ply), best = Math.max(...L.map(y => y.v)), w = L.filter(y => !B.good(best, y.v)); if (w.length) u = w[Math.floor(Math.random() * w.length)].u; } if (T.sel) click(`[data-sq=${T.sel}]`); click(`[data-sq=${u.slice(0, 2)}]`); click(`[data-sq=${u.slice(2, 4)}]`); if (q('[data-bu=promo]')) click(`[data-bu=promo][data-v=${u[4] || 'q'}]`); return x.k + (wrong ? ' wrong' : ''); }
  const o = T.ch.opts, i = o.findIndex(y => !!y[1] !== wrong); return click(`[data-bu=opt][data-v="${i < 0 ? 0 : i}"]`);
};
async function run(name, url, width, max, before) {
  const ctx = await browser.newContext({ viewport: { width, height: width > 700 ? 860 : 800 }, serviceWorkers: 'block' }), p = await ctx.newPage(), errs = [], kinds = {}; let end = '', i = 0;
  p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 400))); p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(base)) errs.push(r.status() + ' ' + r.url()); });
  if (before) await p.addInitScript(before);
  await p.goto(new URL(url, base).href); let still = 0;
  try {
    await p.waitForSelector('#main .acpanel, #main .buhand', { timeout: 15000 });
    for (; i < max; i++) {
      const s = await p.evaluate(step, .25); if (s === 'end') { end = s; break; }
      if (/^(bad|no run|empty|failed)/.test(s)) { errs.push(s); break; }
      if (s === 'wait') { if (++still > 60) { errs.push('stuck'); break; } await p.waitForTimeout(120); } else { still = 0; kinds[s] = (kinds[s] || 0) + 1; }
      if (dir && [3, 9].includes(i)) await p.screenshot({ path: `${dir}/${name}-${width}-${i}.png` });
      if (i % 12 === 0 && await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) { errs.push('page wider than the screen'); break; }
    }
  } catch (e) { errs.push(String(e).slice(0, 500)); }
  if (max > 900 && end !== 'end') errs.push('did not end');
  if (dir && end) await p.screenshot({ path: `${dir}/${name}-${width}-end.png` });
  if (errs.length) bad++; console.log(errs.length ? 'FAIL' : 'ok  ', name, width, i, 'steps', JSON.stringify(kinds), errs.join(' ; ')); await ctx.close();
}
const p0 = await browser.newPage(); await p0.goto(new URL('#learn/burger', base).href); await p0.waitForFunction(() => window.BurgerCourse); const ids = await p0.evaluate(() => BurgerCourse.lessons), all = await p0.evaluate(() => BurgerPatterns.PATTERNS.map(q => q.id)); await p0.close();
const learned = `localStorage.setItem('chesscourse.progress.v1', JSON.stringify({ v: 1, xp: 0, unlockAll: true, elo: 800, badges: {}, learn: {}, streak: { count: 0, best: 0, last: null, days: [] }, burger: { pat: ${JSON.stringify(Object.fromEntries(all.map(i => [i, [3, 0, 1, 0]])))} } }))`;
const jobs = [...ids.map((id, i) => [id, '#learn/burger/l/' + id, i % 2 ? 400 : 1280, 2000]),
  ...['count', 'depth', 'covered', 'dreams'].flatMap(x => [[x, '#learn/burger/' + x, 400, 160], [x, '#learn/burger/' + x, 1280, 160]]), ['slow', '#learn/burger/slow', 400, 2000], ['today', '#learn/burger/today', 400, 2000, learned], ['p-fork', '#learn/burger/p/fork', 1280, 2000, learned], ['say', '#learn/burger/say', 400, 2000, learned], ['exam', '#learn/burger/exam', 1280, 4000, learned],
  ...all.map((x, i) => ['lab-' + x, 'burger-lab/#p=' + x, i % 2 ? 400 : 1280, 70]), ['lab-mixed', 'burger-lab/#p=mixed', 1280, 90],
  ...['geo:Quiet_Target_Creation_Or_Trap', 'geo:Knight_L_Jump_Geometry', 'q:openfile', 'q:prophylaxis', 'book', 'mg', 'eg:rook', 'eg:queen', 'course', 'plab', 'th:fork', 'th:castling'].map((x, i) => ['lab-' + x.replace(':', '-'), 'burger-lab/#p=' + x, i % 2 ? 400 : 1280, 70])].filter((x, i) => i % n === k);
await Promise.all([0, 1, 2, 3].map(async () => { for (let j; (j = jobs.shift());) await run(...j); }));
await browser.close(); console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
