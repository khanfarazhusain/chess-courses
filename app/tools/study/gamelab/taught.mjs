// Is every step of the labs taught, and is nothing said twice? Opens labs in the app and looks at all their pictures.
//   node taught.mjs http://127.0.0.1:8013/ 868/36/iqp 868/64/rook oG01-0 ...     (both ways of calculation: Adam and FHK)
import { chromium } from 'playwright'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const [U, ...labs] = process.argv.slice(2), A = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../..'), L = new Set(JSON.parse(fs.readFileSync(path.join(A, 'course/index.json'))).parts.flatMap(p => p.lessons.map(l => l.id)));
const b = await chromium.launch(), un = {}, bad = new Set(), twice = {}, same = {}; let n = 0, jobs = [...labs];
await Promise.all([0, 1, 2, 3].map(async () => { const p = await b.newPage({ viewport: { width: 1200, height: 800 }, serviceWorkers: 'block' }); p.on('pageerror', e => bad.add('ERROR ' + String(e).slice(0, 150)));
  for (let r; (r = jobs.shift());) for (const way of ['', 'fhk']) {
    await p.goto('about:blank'); await p.goto(`${U}#study/lab/${r}`); try { await p.waitForSelector('[data-lab=next]', { timeout: 15000 }); } catch (e) { bad.add('NO LAB ' + r); break; }
    const F = await p.evaluate(w => { document.querySelector(`[data-lab=way][data-v="${w}"]`).click(); return GameLab.frames().map(f => ({ ply: f.ply, k: f.kind, h: f.head, t: f.t || [], r: f.rows || [], l: GameLab.lesson(f), fen: f.fen, last: f.last, list: f.list || [], calc: f.calc && f.calc.sans.join(' ') + f.calc.k, ar: f.ar, m: f.m })); }, way);
    n += F.length; const said = new Set(), pic = new Set();
    for (const f of F) { const k = f.k.replace(/\d+( of \d+)?/g, '#'); if (!f.l && f.k !== 'Back to the game') un[k] = (un[k] || 0) + 1; else if (f.l && /^learn\/M/.test(f.l[0]) && !L.has(f.l[0].slice(6))) bad.add('NO LESSON ' + f.l[0]);
      const txt = JSON.stringify([f.ply, f.h, f.t, f.r, f.list, f.calc]); if (pic.has(txt)) same[k] = (same[k] || 0) + 1; pic.add(txt); if (f.calc) { const c = f.ply + f.calc; if (pic.has(c)) same['line ' + k] = (same['line ' + k] || 0) + 1; pic.add(c); } if (/undefined|NaN|\[object/.test(txt)) bad.add('TEXT ' + r + ' ' + f.k);
      for (const t of f.t) { const x = t.replace(/<[^>]+>/g, '').trim(); if (x.length < 45 || (/\b[a-h][1-8]\b/.test(x) && !/“/.test(x))) continue; if (said.has(x)) twice[x.slice(0, 140)] = (twice[x.slice(0, 140)] || 0) + 1; said.add(x); } } } }));
await b.close(); console.log(labs.length, 'labs,', n, 'pictures'); console.log('steps without a lesson:', un); console.log('errors:', [...bad]); console.log('the same picture twice:', same); console.log('said twice:', Object.entries(twice).sort((a, b) => b[1] - a[1]).slice(0, 25));
