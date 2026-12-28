/* Small UI helpers for the engines: download/delete list, the first-use download prompt, licence text.
 * Used by the Settings tab (app.js) and by engines/test.html. Needs engines.js first. */
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const S = Engines.sources;

  function licenceHtml(prefix = '') {
    return `This app is free software under the <b>GNU AGPL v3</b> (it includes AGPL and GPL engines), so you may use, share and change it.
      Full source code of this app: <a href="${S.app}" target="_blank" rel="noopener">${S.app.replace('https://', '')}</a>.<br><br>
      <b>Stockfish 19</b> (lite, WebAssembly build by Nathan Rugg and the Stockfish developers), GPL v3.
      Source: <a href="${S.stockfish}" target="_blank" rel="noopener">stockfish.js v19.0.2</a> and
      <a href="https://github.com/official-stockfish/Stockfish" target="_blank" rel="noopener">official-stockfish/Stockfish</a>.<br>
      <b>Maia-3 23M</b> by the University of Toronto CSSLab (Monroe, Eilender, Chalmers, Tang, Anderson, ICLR 2026), AGPL v3.
      Source: <a href="${S.maia}" target="_blank" rel="noopener">CSSLab/maia3</a>; browser model file:
      <a href="${S.maiaOnnx}" target="_blank" rel="noopener">bqrio/maia3-onnx</a>.<br>
      <b>DSC-23M-FEN</b> model weights by <b>Albert W. Hamood / ChessDS</b>
      (<a href="https://chessds.com/" target="_blank" rel="noopener">chessds.com</a>), licensed under
      <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.
      Changed for this app: converted to ONNX with 16-bit stored weights (results checked against the original).
      Weights: <a href="${S.dscWeights}" target="_blank" rel="noopener">ChessDS/DSC-23M-FEN</a>; code:
      <a href="${S.dsc}" target="_blank" rel="noopener">ChessDS/chessds-dsc</a>. DSC builds on the Chessformer architecture of Maia-3.<br>
      <b>chess-autocomplete</b> 91M and 350M by Alfredvc, Apache License 2.0, used unchanged.
      Source: <a href="${S.ac}" target="_blank" rel="noopener">Alfredvc/chess-autocomplete</a>; model files:
      <a href="${S.ac91}" target="_blank" rel="noopener">v1-91m</a>, <a href="${S.ac350}" target="_blank" rel="noopener">v1-350m</a>.<br>
      <b>ONNX Runtime Web</b> 1.31.1, MIT licence, Microsoft.<br>
      Licence texts: <a href="${prefix}engines/NOTICE.md" target="_blank">NOTICE</a> ·
      <a href="${prefix}engines/stockfish/COPYING.txt" target="_blank">GPL v3</a> ·
      <a href="${prefix}engines/LICENSE-AGPL-3.0.txt" target="_blank">AGPL v3</a> ·
      <a href="${prefix}engines/LICENSE-Apache-2.0.txt" target="_blank">Apache 2.0</a> ·
      <a href="${prefix}engines/dsc/LICENSE.txt" target="_blank">DSC weights (CC BY 4.0)</a>.` +
      Engines.licences.map(f => '<br>' + f(prefix)).join('');
  }

  let host = null;
  async function draw() {
    if (!host) return;
    const inf = await Engines.info();
    host.innerHTML = Object.keys(inf).map(n => `<div class="eng-row" style="display:flex;align-items:center;gap:10px;justify-content:space-between;margin:8px 0">
      <span style="flex:1;line-height:1.3"><b>${esc(inf[n].label)}</b><br>${inf[n].note ? `<small>${esc(inf[n].note)}</small><br>` : ''}<small class="muted">${inf[n].builtin ? '✓ Built into the app' : inf[n].cached ? '✓ Saved on this phone' : `Not downloaded · about ${inf[n].mb} MB`}${inf[n].big ? ' · large, best on a computer' : ''}</small></span>
      ${inf[n].builtin ? '' : inf[n].cached ? `<button class="btn ghost" data-eng-del="${n}" style="padding:9px 14px;flex:none;width:auto">Delete</button>`
        : `<button class="btn main" data-eng-get="${n}" style="padding:9px 14px;flex:none;width:auto">Download</button>`}</div>
      <div class="bar lb" id="engbar-${n}" hidden style="margin:4px 0"><i style="width:0"></i></div><p class="muted small" id="engmsg-${n}"></p>`).join('');
  }

  async function get(name) {
    const bar = document.getElementById('engbar-' + name), msg = document.getElementById('engmsg-' + name);
    if (bar) bar.hidden = false;
    try {
      await Engines.download(name, (d, t) => {
        if (bar) bar.firstElementChild.style.width = (100 * d / t).toFixed(1) + '%';
        if (msg) msg.textContent = `Downloading… ${(d / 1e6).toFixed(1)} of ${(t / 1e6).toFixed(1)} MB`;
      });
      await draw(); return true;
    } catch (e) { if (msg) msg.textContent = 'Could not download: ' + e.message + '. Check the internet and try again.'; return false; }
  }

  function mount(el) {
    host = el; draw();
    el.addEventListener('click', async e => {
      const g = e.target.closest('[data-eng-get]'), d = e.target.closest('[data-eng-del]');
      if (g) { g.disabled = true; await get(g.dataset.engGet); }
      if (d) { await Engines.remove(d.dataset.engDel); draw(); }
    });
  }

  // First use: ask before downloading, show the size, then download with progress. Resolves true when ready.
  function askDownload(name) {
    return Promise.all([Engines.info(), Engines.check(name)]).then(([inf, chk]) => new Promise(resolve => {
      const it = inf[name];
      if (it.cached) return resolve(true);
      const warn = chk.warn.map(w => `<p class="small" style="color:#9a5b00;margin:6px 0">⚠ ${esc(w)}</p>`).join('');
      const box = document.createElement('div');
      box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
      box.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center;z-index:99;padding:16px';
      box.innerHTML = `<div class="card" style="max-width:460px;width:100%">
        <div class="chead"><h2>Download ${esc(it.label)}?</h2></div>
        <p class="muted small">This is a one-time download of about <b>${it.mb} MB</b>. After that it works offline.
          Wi-Fi is best.</p>${warn}
        <div class="bar lb" hidden style="margin:6px 0"><i style="width:0"></i></div><p class="muted small" data-msg></p>
        <div style="display:flex;gap:8px;margin-top:10px"><button class="btn ghost" data-no style="flex:1">Not now</button>
          <button class="btn main" data-yes style="flex:1">Download</button></div></div>`;
      document.body.appendChild(box);
      const close = v => { box.remove(); resolve(v); draw(); };
      box.querySelector('[data-no]').onclick = () => close(false);
      box.querySelector('[data-yes]').onclick = async ev => {
        ev.target.disabled = true; const bar = box.querySelector('.bar'), msg = box.querySelector('[data-msg]'); bar.hidden = false;
        try {
          await Engines.download(name, (d, t) => { bar.firstElementChild.style.width = (100 * d / t).toFixed(1) + '%'; msg.textContent = `${(d / 1e6).toFixed(1)} of ${(t / 1e6).toFixed(1)} MB`; });
          close(true);
        } catch (e) { msg.textContent = 'Could not download: ' + e.message; ev.target.disabled = false; ev.target.textContent = 'Try again'; }
      };
    }));
  }

  window.EngineUI = { mount, askDownload, licenceHtml, refresh: draw };
})();
