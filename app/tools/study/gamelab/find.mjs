// Game Lab for new games, part 1: runs the app's own study/recent.js in Node, so GitHub finds the same games as the app.
//   node find.mjs <games.json>   (the old list, if there is one, is read and the new one written: { at, done, games })
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const file = process.argv[2], KEY = 'chesscourse.recent.v3', store = {}; if (fs.existsSync(file)) store[KEY] = fs.readFileSync(file, 'utf8');
const labs = store[KEY] ? JSON.parse(store[KEY]).labs || [] : [];
Object.defineProperty(globalThis, 'navigator', { value: { onLine: true }, configurable: true });
Object.assign(globalThis, { window: globalThis, RECENT_MAKER: true, location: { hash: '', hostname: 'maker' }, document: { hidden: true }, localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; } } });
(0, eval)(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '../../../study/recent.js'), 'utf8'));
const ask = globalThis.fetch; globalThis.fetch = async (u, o) => { const t = Date.now(), r = await ask(u, o).catch(e => { console.log(u, e.message); throw e; }); console.log(r.status, Date.now() - t, 'ms', String(u).replace('https://lichess.org/api/broadcast', '')); return r; };
const end = Date.now() + 60e3 * (process.env.MINUTES || 20); let before;
while (Date.now() < end) {                                   // a few looks: each one goes on where Lichess asked for a wait
  before = store[KEY]; await Recent.refresh(true); const s = JSON.parse(store[KEY] || '{"games":[]}'), o = before ? JSON.parse(before) : { done: {} };
  console.log(new Date().toISOString(), s.games.length, 'games', Recent.html().match(/<small class="muted">(.*?) ·/)?.[1]);
  if (s.at > Date.now() - 60e3 && Object.keys(s.done).length === Object.keys(o.done).length) break;
  await new Promise(r => setTimeout(r, 95e3));
}
if (!store[KEY]) process.exit(1);
fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify({ ...JSON.parse(store[KEY]), labs })); process.exit(0);
