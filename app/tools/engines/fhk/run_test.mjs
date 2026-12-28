// Runs app/engines/fhk/test.html in Chromium and saves the result.
//   node run_test.mjs <app address, e.g. http://127.0.0.1:8000/> <files|perft|positions|game-white|game-black|play> <out.json>
import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';
const [base, part, out] = process.argv.slice(2);
const browser = await chromium.launch(), page = await (await browser.newContext({ deviceScaleFactor: 2, viewport: { width: 430, height: 900 } })).newPage();
const errors = []; page.on('pageerror', e => errors.push(String(e)));
let r;
if (part === 'play') {                                     // the real Play tab: pick FHK, play a move, read its answer and reasons
  await page.goto(new URL('#play', base).href); await page.waitForFunction(() => window.Play && window.Engines && Engines.fhk);
  await page.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready.then(() => 1));
  await page.waitForTimeout(8000); await page.reload();    // from here on the service worker serves the files
  await page.locator('[data-pmodesel="human"]').first().click();
  await page.locator('[data-peng="fhk"]').first().click();
  await page.screenshot({ path: out.replace('.json', '-picker.png') });
  await page.locator('[data-pa="start"]').first().click();
  await page.waitForTimeout(1000); await page.locator('[data-sq="e2"]').first().click(); await page.waitForTimeout(400); await page.locator('[data-sq="e4"]').first().click();
  try { await page.locator('[data-fold="why"]').waitFor({ timeout: 30000 }); } catch (e) {
    await page.screenshot({ path: out.replace('.json', '-failed.png') });
    console.log(await page.evaluate(() => ({ stats: Play.stats, saved: JSON.parse(localStorage.getItem('chesscourse.play.v1') || '{}').game, text: document.body.innerText.slice(0, 600) })), errors); throw e; }
  await page.locator('[data-fold="why"] summary').click();
  await page.locator('[data-fold="why"]').scrollIntoViewIfNeeded(); await page.screenshot({ path: out.replace('.json', '-game.png'), fullPage: true });
  r = { why: await page.locator('[data-fold="why"]').innerText(), controlled: await page.evaluate(() => !!navigator.serviceWorker.controller) };
  await page.context().setOffline(true); await page.reload(); // and without the internet
  r.offline = await page.evaluate(async () => { const a = await Engines.fhk.analyze('6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', { time: 300 }); return { core: await Engines.fhk.core(), move: a.san, eval: a.evalText }; });
  r.ok = r.controlled && r.offline.core === 'wasm-net' && r.offline.move === 'Rd8#' && /Why FHK played/.test(r.why);
} else {
  await page.goto(new URL('engines/fhk/test.html', base).href);
  r = await page.evaluate(p => (p.startsWith('game') ? FHKTest.game({ white: p === 'game-white' ? 'fhk' : 'adam4' }) : FHKTest[p]()), part);
}
r.part = part; r.base = base; r.errors = errors; r.ok = r.ok && !errors.length;
writeFileSync(out, JSON.stringify(r, null, 1) + '\n'); console.log(JSON.stringify(r, null, 1));
await browser.close(); process.exit(r.ok ? 0 : 1);
