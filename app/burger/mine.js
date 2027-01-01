/* My games (burger-mine/): paste a game, Stockfish looks at your moves, and every big mistake becomes a Burger lesson: targets first, then the right move.
   The last 100 mistakes are kept in the course progress (burger.mine) and can be practised again. */
(() => {
  const Bu = window.Burger, S = window.BurgerScan, { frames: F, st, e, shuffle } = Bu, main = document.getElementById('main');
  const mine = () => (st().mine = st().mine || []);
  let busy = false, stop = false, msg = '';

  function engine() {
    const w = new Worker('engines/stockfish/stockfish-19-lite-single.js'); let got = null, best = {};
    w.onmessage = x => { const l = String(x.data), m = l.match(/ score (cp|mate) (-?\d+).* pv (\S+)/); if (m) best = { v: m[1] === 'cp' ? +m[2] : (+m[2] > 0 ? 10000 - +m[2] : -10000 - +m[2]), u: m[3] }; if (/^(bestmove|readyok)/.test(l) && got) { const g = got; got = null; g(best); } };
    const wait = cmd => new Promise((ok, no) => { got = ok; w.onerror = no; cmd.forEach(c => w.postMessage(c)); });
    return { ready: () => wait(['uci', 'isready']), look: (fen, only) => { best = {}; return wait([`position fen ${fen}`, `go depth 13${only ? ' searchmoves ' + only : ''}`]); }, quit: () => w.terminate() };
  }
  async function analyse(text, name) {
    const games = text.split(/\n(?=\[Event )/).map(t => t.trim()).filter(Boolean), found = []; let n = 0, moves = 0;
    const E = engine(); await E.ready();
    for (const g of games) {
      const c = new Chess(); if (!c.load_pgn(g, { sloppy: true })) { msg = 'One game could not be read and was left out.'; continue; }
      const h = c.header(), who = name.toLowerCase(), col = who && (h.White || '').toLowerCase().includes(who) ? 'w' : who && (h.Black || '').toLowerCase().includes(who) ? 'b' : ['w', 'b'].includes(name) ? name : '';
      const L = c.history({ verbose: true }), r = new Chess(h.FEN || undefined); n++;
      for (const m of L) {
        if (stop) break; const fen = r.fen(), u = m.from + m.to + (m.promotion || ''), my = !col || r.turn() === col; r.move(m.san, { sloppy: true }); if (!my) continue;
        moves++; msg = `Game ${n} of ${games.length}, move ${moves} looked at, ${found.length} mistakes found.`; status();
        const a = await E.look(fen); if (!a.u || a.u === u) continue;
        const b = await E.look(fen, u), loss = Math.min(a.v, 1000) - Math.min(b.v, 1000); if (loss >= 150) found.push({ fen, u, best: a.u, loss, game: `${h.White || 'White'} – ${h.Black || 'Black'}` });
      }
      if (stop) break;
    }
    E.quit(); const T = mine(), had = new Set(T.map(x => x.fen)); st().mine = [...found.filter(x => !had.has(x.fen)), ...T].slice(0, 100); Bu.keep();
    msg = `${moves} moves looked at, ${found.length} mistakes of a pawn and a half or more.`; return found;
  }
  /* a mistake as two or three tasks */
  function tasks(x) {
    const me = x.fen.split(' ')[1], loose = S.scan(x.fen).his.filter(t => t.f === 0)[0], san = Bu.san(x.fen, x.best), played = Bu.san(x.fen, x.u), name = 'My game';
    const text = `In the game you played <b>${e(played)}</b>. It lost about ${(x.loss / 100).toFixed(1)} pawns of advantage. ${loose ? loose.t : 'None of his pieces was unprotected: look at your own pieces and at quiet moves.'}`;
    const p = { id: 'mine ' + x.fen, rating: 0, fen: x.fen, me, line: [x.best], book: [x.best], pats: [], raw: [''], no: 'is not the best move here', quiet: { name, t: text, sq: loose ? [[loose.sq, 'hit']] : [], ar: [], plan: `The computer plays ${e(san)}. Which target did you not notice?` } };
    return [{ k: 'tap', side: 'his', p, set: 1 }, { k: 'tap', side: 'own', p, set: 1 }, { k: 'move', p, set: 1, title: e(x.game), hint: `You played ${e(played)} here. Find the better move.` }];
  }
  const practise = L => Bu.start({ title: 'My mistakes', items: L.flatMap(tasks), back: 'burger-mine/', restart: home });
  function status() { const s = document.getElementById('mstat'); if (s) s.textContent = msg; }
  function home() {
    Bu.stop(); const T = mine();
    main.innerHTML = `<div class="stack trn acr"><section class="card acpanel"><p>Paste one game or many games (PGN, the game text from Lichess or Chess.com). Write your user name so that only your moves are checked.</p>
      <p><textarea id="mpgn" rows="8" style="width:100%" aria-label="PGN" placeholder="[Event ...] 1. e4 e5 ..."></textarea></p><p><input id="mname" style="width:100%" aria-label="Your user name" placeholder="Your user name (empty: both sides)" value="${e(localStorage.getItem('burger.name') || '')}"></p>
      <p id="mstat" class="acnote">${e(msg)}</p><div class="tnav">${busy ? '<button class="btn ghost" data-m="stop">Stop</button>' : '<button class="btn main" data-m="go">Find my mistakes</button>'}${T.length ? `<button class="btn ghost" data-m="again">Practise (${T.length})</button><button class="btn ghost" data-m="clear">Forget them</button>` : ''}</div></section></div>`;
  }
  document.addEventListener('click', async ev => {
    const a = ev.target.closest('[data-m]'); if (!a) { if (ev.target.closest('#main')) Bu.click(ev); return; }
    const k = a.dataset.m;
    if (k === 'stop') stop = true; else if (k === 'again') practise(shuffle(mine()).slice(0, 8)); else if (k === 'clear') { st().mine = []; Bu.keep(); msg = ''; home(); }
    else if (k === 'go' && !busy) { const text = document.getElementById('mpgn').value.trim(), name = document.getElementById('mname').value.trim(); if (!text) return; localStorage.setItem('burger.name', name); busy = true; stop = false; msg = 'Starting the engine…'; home(); document.getElementById('mpgn').value = text;
      try { const found = await analyse(text, name); busy = false; if (found.length) practise(found.slice(0, 8)); else home(); } catch (x) { console.error(x); busy = false; msg = 'The engine did not start. Open this page once with internet.'; home(); } }
  });
  Bu.host = { root: () => main, draw() { main.innerHTML = `<div class="stack trn acr acrun bufit">${Bu.html()}</div>`; Bu.fit(main); }, xp() {} };
  document.documentElement.classList.add('burgerlab'); if (window.Board) Board.apply(); home();
})();
