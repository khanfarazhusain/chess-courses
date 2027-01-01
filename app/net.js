/* Files of the app that do not arrive the first time. Every page reads its lessons and positions with fetch. Here a file of the app itself is asked for again a few times
   before a page says that it could not be loaded. On the PC the files come from run-app.bat and not from the internet: if that window is closed, a bar says so,
   and the page opens by itself when the window is open again. Requests to other sites are not touched. */
(() => {
  const PC = /^(localhost|127\.|\[::1\])/.test(location.hostname), real = window.fetch.bind(window), WAITS = PC ? [300, 900, 2000] : [800];
  const sleep = ms => new Promise(f => setTimeout(f, ms)), again = () => { if (typeof go === 'function') go(location.hash.slice(1) || 'home', false); else location.reload(); };
  let poll = 0, bar = null;
  const TEXT = PC ? 'The app could not reach its files. You do not need the internet for this: open run-app.bat and keep its black window open. The page then loads by itself.'
    : 'Open it once with internet so it can be saved on this device.';
  /* an old saved copy of the app answered with its start page when a file was missing: that is not the file */
  const wrong = (r, p) => r.ok && /text\/html/.test(r.headers.get('content-type') || '') && /\.\w+$/.test(p) && !/\.html$/.test(p);
  window.fetch = async (input, o) => {
    let u; try { u = new URL(typeof input === 'string' ? input : input.url || String(input), document.baseURI); } catch (e) { return real(input, o); }
    if (u.origin !== location.origin || (o && o.method && o.method !== 'GET') || (typeof input === 'object' && input.method && input.method !== 'GET')) return real(input, o);
    for (let k = 0; ; k++) {
      let err; try { const r = await real(input, o); if (!wrong(r, u.pathname)) { if (r.status < 500) return r; if (k >= WAITS.length) return r; } err = new TypeError('Not loaded: ' + u.pathname); } catch (e) { err = e; if (e && e.name === 'AbortError') throw e; }
      if (k >= WAITS.length || (!PC && navigator.onLine === false)) { down(); throw err; }
      await sleep(WAITS[k]);
    }
  };
  const alive = () => real('manifest.webmanifest?alive=' + Date.now(), { cache: 'no-store' }).then(r => r.ok && !/html/.test(r.headers.get('content-type') || '')).catch(() => false);
  let asking = false;
  async function down() {
    if (!PC || poll || asking) return; asking = true; const up = await alive(); asking = false; if (up || poll) return;
    bar = document.createElement('div'); bar.setAttribute('role', 'alert'); bar.style.cssText = 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;max-width:min(620px,92vw);padding:12px 16px;border-radius:14px;background:#7A1F12;color:#fff;font:600 15px/1.4 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35)';
    bar.textContent = 'The app\'s black window (run-app.bat) is closed or does not answer. Open run-app.bat again. This page then loads by itself.'; (document.body || document.documentElement).append(bar);
    poll = setInterval(async () => { if (!await alive() || !poll) return; clearInterval(poll); poll = 0; bar.remove(); again(); }, 3000);
  }
  document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-netretry]'); if (t) { e.stopPropagation(); again(); } }, true);
  addEventListener('online', () => { if (document.querySelector('[data-netretry]')) again(); });
  window.Net = { text: TEXT, again, pc: PC };
})();
