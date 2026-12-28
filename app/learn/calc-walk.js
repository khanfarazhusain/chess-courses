'use strict';
/* Calculate it on the board (learn/calc-walk.js): every course example, calculated step by step the way the course
 * teaches it (the move loop and the calculation protocol of how-to-play/HOW_TO_PLAY_A_GAME.md):
 *   look (material, loose pieces, his king) → candidates (checks, captures, threats, each judged in one word)
 *   → the candidates the course tested and dropped → the line move by move, with all his answers before each of his
 *   moves and the course's answer to his other tries → stop at a quiet position and judge it in one word → the idea.
 * Each step is drawn on the app's board (2D/3D, the player's theme and pieces) with arrows and marked squares;
 * Back / Next (or the arrow keys, or a swipe) walk through the steps.
 *
 * A switch at the top changes to **Deep calculation**: Adam, the app's built-in engine, searches the same position
 * with its deep method (Engines.bestMove('adam2', fen, {method:'engine', trace:true, all:true, level:4})): every candidate
 * ranked with its one-word verdict, then the best few calculated move by move with all his answers, and the deep choice
 * compared with the course's move. It runs on the phone (no download) the first time it is opened for an example.
 *
 * The steps are built from the course text by app/tools/build_calc.py into course/calc/U###.json (loaded when needed).
 *   CalcWalk.has(id)       true when the example has a walkthrough (course/calc/index.json is loaded at start)
 *   CalcWalk.button(e)     the "Calculate it step by step" button for example e (empty when there is none)
 *   CalcWalk.open(id)      open the walkthrough of example id
 */
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\b(U\d{3})\b/g, '<span class="cwu">$1</span>');
  const GROUPS = { start: ['▶', 'Start'], look: ['👁', 'Look'], cands: ['🎯', 'Candidates'], reply: ['🛡', 'His answers'], calc: ['🧮', 'Calculate'], judge: ['⚖', 'Judge'], idea: ['💡', 'Idea'],
    dstart: ['🔭', 'Deep search'], d1: ['①', 'Line 1'], d2: ['②', 'Line 2'], d3: ['③', 'Line 3'], dc: ['★', 'Course move'], dverdict: ['⚖', 'Verdict'], fsee: ['👁', 'Read the board'], fdeep: ['🔬', 'Deeper and deeper'] };
  const KINDS = ['his', 'threat', 'check', 'capture', 'out', 'pick'];
  let IDX = null;                          // lesson -> list of example ids with a walkthrough
  const DATA = {};                         // lesson -> { id: walk }
  let W = null, id = '', step = 0, flip = false, title = '';
  let mode = 'course', Wc = null;          // the course walkthrough; W is the one on screen
  const DEEP = {};                         // example id -> deep steps, or a promise while Adam calculates

  fetch('course/calc/index.json').then(r => r.ok ? r.json() : null).then(j => { IDX = j; refreshButtons(); }).catch(() => {});
  const lessonOf = x => String(x).split('.')[0];
  const has = x => { const L = IDX && IDX[lessonOf(x)]; return Array.isArray(L) && L.includes(String(x).split('.')[1]); };
  function load(U) {
    if (DATA[U]) return Promise.resolve(DATA[U]);
    return fetch(`course/calc/${U}.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(j => (DATA[U] = j));
  }
  /* buttons drawn before the index arrived are shown once it is here */
  function refreshButtons() { document.querySelectorAll('[data-cw]').forEach(b => { b.hidden = !has(b.dataset.cw); }); }
  function button(e, big) {
    if (!e || !e.id || !e.fen || e.bk === 'part' || e.bk === 'hand') return '';
    return `<button class="btn ${big ? 'main' : 'ghost'} wide cwbtn" data-cw="${esc(e.id)}" data-cwt="${esc(`${e.id.split('.')[0]} · Example ${e.n} · ${e.t}`)}" ${IDX && !has(e.id) ? 'hidden' : ''}>🧮 Calculate it step by step, the course way</button>`;
  }

  /* ---------- the board with arrows and marked squares ---------- */
  function boardHTML(st) {
    const files = 'abcdefgh', rows = st.fen.split(' ')[0].split('/');
    const grid = rows.map(r => { const o = []; for (const ch of r) { if (/\d/.test(ch)) for (let i = 0; i < +ch; i++) o.push(null); else o.push(ch); } return o; });
    const marks = {}; (st.sq || []).forEach(([q, k]) => { (marks[q] = marks[q] || []).push(k); });
    const mv = st.mv || '';
    let h = '';
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const R = flip ? 7 - r : r, F = flip ? 7 - f : f, sq = files[F] + (8 - R), p = grid[R][F];
      const cls = ['sq', (f + r) % 2 ? 'dk' : 'lt'];
      if (mv.slice(0, 2) === sq) cls.push('hfrom'); if (mv.slice(2, 4) === sq) cls.push('hto');
      (marks[sq] || []).forEach(k => cls.push('lm-' + k));
      const co = (f === 0 ? `<em class="rk">${8 - R}</em>` : '') + (r === 7 ? `<em class="fl">${files[F]}</em>` : '');
      h += `<div class="${cls.join(' ')}" data-sq="${sq}">${co}${p ? `<span class="pc ${p === p.toUpperCase() ? 'w' : 'b'} p-${p.toUpperCase()}"></span>` : ''}</div>`;
    }
    const xy = q => { const f = q.charCodeAt(0) - 97, rk = +q[1] - 1; return flip ? [7 - f + 0.5, rk + 0.5] : [f + 0.5, 7 - rk + 0.5]; };
    const arrows = (st.ar || []).map(([a, b, k, lab]) => {
      const [x1, y1] = xy(a), [x2, y2] = xy(b), dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
      const sx = x1 + ux * 0.25, sy = y1 + uy * 0.25, ex = x2 - ux * 0.32, ey = y2 - uy * 0.32, lx = x1 + dx * (len < 1.6 ? 0.62 : 0.5), ly = y1 + dy * (len < 1.6 ? 0.62 : 0.5);
      return `<g class="la a-${k}"><line x1="${sx.toFixed(2)}" y1="${sy.toFixed(2)}" x2="${ex.toFixed(2)}" y2="${ey.toFixed(2)}" marker-end="url(#cwh-${k})"/>${lab ? `<circle cx="${lx.toFixed(2)}" cy="${ly.toFixed(2)}" r=".22"/><text x="${lx.toFixed(2)}" y="${(ly + 0.09).toFixed(2)}">${esc(lab)}</text>` : ''}</g>`;
    }).join('');
    const defs = `<defs>${KINDS.map(k => `<marker id="cwh-${k}" class="a-${k}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="2.6" markerHeight="2.6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker>`).join('')}</defs>`;
    const turn = st.fen.split(' ')[1] === 'b' ? 'Black' : 'White';
    const sw = window.Board ? Board.switchHTML() : '';
    return `<div class="bwrap"><div class="board lpboard cwboard" role="img" aria-label="Chess board"${mv ? ` data-mv="${mv.slice(0, 4)}" data-pos="cw${esc(st.fen)}"` : ''}>${h}<svg class="lparrows" viewBox="0 0 8 8" aria-hidden="true">${defs}${arrows}</svg></div>` +
      `<div class="bturn"><i class="${turn === 'White' ? 'tw' : 'tb'}"></i>${turn} to move${sw}${window.Calc ? Calc.btn(st.fen, flip) : ''}</div></div>`;
  }


  /* ---------- deep calculation: Adam's deep search on the same position ---------- */
  const MATE = 100000;
  const fmtV = v => v == null ? '' : v >= MATE - 1000 ? 'mate' : v <= -MATE + 1000 ? 'gets mated' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v / 100).toFixed(1);
  const wordOf = v => v >= MATE - 1000 ? 'mates' : v <= -MATE + 1000 ? 'gets mated' : v >= 250 ? 'winning' : v >= 60 ? 'better' : v > -60 ? 'equal' : v > -250 ? 'worse' : 'losing';
  const vw = v => wordOf(v) + (Math.abs(v) >= MATE - 1000 ? '' : ` (${fmtV(v)})`);   // 'winning (+2.6)', but just 'mates'
  const KINDW = { check: 'check', capture: 'capture', threat: 'threat', safe: 'quiet move', quiet: 'quiet move' };
  function fullFen(f) {                     // the course keeps placement and turn: castling where king and rook stand at home
    const [pl, t] = f.split(' '), rows = pl.split('/'), at = (r, c) => { let i = 0; for (const ch of rows[r]) { if (/\d/.test(ch)) { i += +ch; if (i > c) return null; } else { if (i === c) return ch; i++; } } return null; };
    let c = ''; if (at(7, 4) === 'K') { if (at(7, 7) === 'R') c += 'K'; if (at(7, 0) === 'R') c += 'Q'; } if (at(0, 4) === 'k') { if (at(0, 7) === 'r') c += 'k'; if (at(0, 0) === 'r') c += 'q'; }
    return `${pl} ${t || 'w'} ${c || '-'} - 0 1`;
  }
  const short = c => c.fen().split(' ').slice(0, 2).join(' ');
  function deepSteps(fen0, tr, courseUci) {
    const hero = fen0.split(' ')[1] === 'b' ? 'Black' : 'White', steps = [], st0 = short0(fen0);
    const C = tr.cands.slice(), calcd = C.filter(c => !c.out && c.score != null).sort((a, b) => b.calc - a.calc);
    const rank = calcd.concat(C.filter(c => !calcd.includes(c)).sort((a, b) => b.calc - a.calc));
    const num = (ply, san, black) => `${Math.floor(ply / 2) + 1}${(ply % 2 === 0) !== black ? '.' : '...'}${san}`;
    const blackFirst = hero === 'Black';
    const nm = (i, san) => { const p = i + (blackFirst ? 1 : 0); return `${Math.floor(p / 2) + 1}${p % 2 ? '...' : '.'}${san}`; };
    const top = rank.slice(0, 6);
    steps.push({ g: 'dstart', h: 'Deep calculation: every move searched', fen: st0, sq: [],
      ar: top.map((c, i) => [c.uci.slice(0, 2), c.uci.slice(2, 4), c.uci === tr.pick ? 'pick' : c.kind === 'check' ? 'check' : c.kind === 'capture' ? 'capture' : c.kind === 'threat' ? 'threat' : 'out', String(i + 1)]),
      t: `The course way looks at a short list and calculates only the forcing lines. **Deep calculation** is how an engine works: Adam searched **every** legal move, ${tr.searchDepth} moves deep plus all checks and captures after that (${(tr.searchNodes || 0).toLocaleString()} positions in ${((tr.searchMs || 0) / 1000).toFixed(1)} s), and gives each one a number.\n\n` +
        top.map((c, i) => `${i + 1}. ${nm(0, c.san)} (${KINDW[c.kind] || c.kind}) → ${vw(c.calc)}${c.uci === courseUci ? ' ← the course\'s move' : ''}`).join('\n') +
        (rank.length > 6 ? `\n… and ${rank.length - 6} more moves, all weaker.` : '') });
    const walk = (c, g, lab) => {
      if (!window.Chess) return;
      const ch = new Chess(fullFen(fen0)); let mv;
      try { mv = ch.move({ from: c.uci.slice(0, 2), to: c.uci.slice(2, 4), promotion: c.uci[4] || 'q' }); } catch (e) { mv = null; }
      if (!mv) return;
      const reps = (c.replies || []).slice().sort((a, b) => a.v - b.v).slice(0, 3);
      const rsan = u => { try { const x = new Chess(ch.fen()); const m = x.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }); return m ? m.san : u; } catch (e) { return u; } };
      const nRep = ch.moves().length;
      steps.push({ g, h: `${lab}: ${nm(0, mv.san)} → ${wordOf(c.calc)}`, fen: short(ch), mv: c.uci, sq: [],
        ar: [[c.uci.slice(0, 2), c.uci.slice(2, 4), 'pick', '']].concat(reps.map((r, i) => [r.uci.slice(0, 2), r.uci.slice(2, 4), i ? 'out' : 'his', String(i + 1)])),
        t: `${nm(0, mv.san)} is a ${KINDW[c.kind] || c.kind}${mv.san.includes('+') ? ` and he has ${nRep} repl${nRep === 1 ? 'y' : 'ies'}` : ''}. ` +
          (reps.length ? `**All his answers were searched**; the toughest: ${reps.map((r, i) => `${i + 1}. ${rsan(r.uci)} → ${hero} ${vw(r.v)}`).join('; ')}.` : (c.mate ? '**Checkmate.**' : 'He has no answer to search.')) +
          (c.line && c.line.length ? `\n\nThe deep line: **${c.line.map((m, i) => nm(i + 1, m.san)).join(' ').replace(/ (\d+)\.\.\./g, ' ')}**` : '') });
      (c.line || []).slice(0, 12).forEach((m, i) => {
        let r; try { r = ch.move({ from: m.uci.slice(0, 2), to: m.uci.slice(2, 4), promotion: m.uci[4] || 'q' }); } catch (e) { r = null; }
        if (!r) return;
        const his = (i % 2) === 0, last = i === Math.min(c.line.length, 12) - 1;
        steps.push({ g, h: `${nm(i + 1, r.san)} ${his ? 'his move' : 'our move'}`, fen: short(ch), mv: m.uci, sq: [], ar: [[m.uci.slice(0, 2), m.uci.slice(2, 4), his ? 'his' : 'pick', '']],
          t: (ch.isCheckmate && ch.isCheckmate() || ch.in_checkmate && ch.in_checkmate() ? '**Checkmate.** ' : r.san.includes('+') ? 'Check. ' : '') + (r.captured ? `Takes the ${({ p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen' })[r.captured]} on ${r.to}. ` : '') +
            (last ? `\n\nThe search stops here: **${hero} ${vw(c.calc)}**.${c.line.length > 12 ? ` (The line goes on for ${c.line.length - 12} more moves.)` : ''}` : (his ? 'His best reply in the deep search.' : 'Our best move in the deep search.')) });
      });
    };
    calcd.slice(0, 3).forEach((c, i) => walk(c, 'd' + (i + 1), `Line ${i + 1}`));
    const cc = C.find(c => c.uci === courseUci);
    if (cc && !calcd.slice(0, 3).includes(cc)) walk(cc, 'dc', 'The course\'s move');
    const pk = C.find(c => c.uci === tr.pick) || calcd[0];
    const same = pk && pk.uci === courseUci;
    // M34: two quiet moves about equal, so the hints choose, not a deeper calculation
    const quiet = c => c && (c.kind === 'safe' || c.kind === 'quiet');
    const tieText = !same && quiet(pk) && quiet(cc) && Math.abs(pk.calc - cc.calc) <= 15 ? `\n\nBoth are quiet moves and about equal, so the hints of lesson M34 choose: toward the centre, or a piece nearer to ${hero === 'White' ? 'Black' : 'White'}'s king; with both kings castled kingside, a piece nearer to its own king; with kings on opposite sides, a protected square.` : '';
    steps.push({ g: 'dverdict', h: 'Course way and deep calculation side by side', fen: st0, sq: [],
      ar: [].concat(pk ? [[pk.uci.slice(0, 2), pk.uci.slice(2, 4), 'pick', 'D']] : []).concat(cc && !same ? [[cc.uci.slice(0, 2), cc.uci.slice(2, 4), 'his', 'C']] : []),
      t: (pk ? `Deep calculation picks **${nm(0, pk.san)}**: ${hero} ${vw(pk.calc)}. ` : '') +
        (same ? 'The course plays the same move: the short, forcing calculation found what the deep search found.' :
          cc ? `The course plays **${nm(0, cc.san)}** — deep search: ${vw(cc.calc)}. Compare the words, not the numbers (U136): when both are the same word, the course's move is just as good and easier to calculate. In your own games do the same after the course way: take a second look at the whole board for a better move (M158).` : 'The course\'s move was not on the deep list.') +
        tieText + '\n\nThe numbers come from Adam\'s own evaluation, so they can differ from the one-word verdicts of the course way (those come from Stockfish).' });
    return steps;
  }
  function short0(f) { return f.split(' ').slice(0, 2).join(' '); }
  /* The calculation of FHK or Horizon: the board first, then its three best moves, then how the choice grew with the depth */
  function deepStepsF(fen0, r, courseUci) {
    const who = r.by || 'FHK';
    const hero = fen0.split(' ')[1] === 'b' ? 'Black' : 'White', black = hero === 'Black', st0 = short0(fen0), c = r.coach, steps = [];
    const nm = (i, san) => { const p = i + (black ? 1 : 0); return `${Math.floor(p / 2) + 1}${p % 2 ? '...' : '.'}${san}`; }, ar = (u, k, l = '') => [u.slice(0, 2), u.slice(2, 4), k, l];
    const L = r.candidates, forced = L.filter(x => x.kind !== 'safe').length;
    steps.push({ g: 'dstart', h: `${who}'s calculation: ${r.depth} half-moves deep`, fen: st0, sq: [], ar: L.slice(0, 5).map((x, i) => ar(x.uci, i ? 'out' : 'pick', String(i + 1))),
      t: `${who} looked at ${r.nodes.toLocaleString('en')} positions. There are ${forced} checks, captures and threats. Its best moves, for ${hero}:\n` + L.slice(0, 5).map((x, i) => `${i + 1}. ${nm(0, x.san)} (${KINDW[x.kind] || x.kind}) → ${vw(x.calc)}${x.uci === courseUci ? ' ← the course\'s move' : ''}`).join('\n') });
    const see = (h, t, sq = [], a = []) => t && steps.push({ g: 'fsee', h, fen: st0, sq, ar: a, t });
    if (c.threat) see('What does he want?', c.threat.text, [], c.threat.uci ? [ar(c.threat.uci, 'threat')] : []);
    see('Tactics on the board', c.board.map(b => `**${b.name}**: ${b.why}.`).join('\n'), [].concat(...c.board.map(b => b.sq.map(q => [q, b.side === 'mine' ? 'target' : 'danger']))));
    see('Pawns', c.pawns.map(p => `**${p.text}.** ${p.advice}`).join('\n'), [].concat(...c.pawns.map(p => p.sq.map(q => [q, p.side === 'mine' ? 'danger' : 'target']))));
    see('The plan', c.plans.map((p, i) => `${i + 1}. **${p.name}**: ${p.text}`).join('\n'), [].concat(...c.plans.map(p => p.sq.map(q => [q, 'target']))));
    const walk = (x, g, lab) => {
      const ch = new Chess(fullFen(fen0));
      x.pv.forEach((u, i) => { const m = ch.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); if (!m) return; const his = i % 2 === 1;
        steps.push({ g, h: i ? `${nm(i, m.san)} ${his ? 'his move' : 'our move'}` : `${lab}: ${nm(0, m.san)} → ${wordOf(x.calc)}`, fen: short(ch), mv: u, sq: [], ar: [ar(u, his ? 'his' : 'pick')],
          t: `${ch.in_checkmate() ? '**Checkmate.** ' : m.san.includes('+') ? 'Check. ' : ''}${m.captured ? `Takes the ${({ p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen' })[m.captured]} on ${m.to}. ` : ''}${i === x.pv.length - 1 ? `The line stops here: **${hero} ${vw(x.calc)}**.` : his ? 'His best answer.' : i ? 'Our best move.' : `${nm(0, m.san)} is a ${KINDW[x.kind] || x.kind}.`}` }); });
    };
    const main = Object.assign({}, L[0], { pv: r.pv.slice(0, 12) }), cc = L.find(x => x.uci === courseUci);
    walk(main, 'd1', 'Line 1'); L.slice(1, 3).forEach((x, i) => walk(x, 'd' + (i + 2), `Line ${i + 2}`)); if (cc && L.indexOf(cc) > 2) walk(cc, 'dc', 'The course\'s move');
    c.deep.forEach((d, i) => steps.push({ g: 'fdeep', h: `${d.depth} half-move${d.depth > 1 ? 's' : ''} deep: ${nm(0, d.san)} → ${wordOf(d.v)}`, fen: st0, sq: [], ar: d.pv.slice(0, 4).map((u, k) => ar(u, k % 2 ? 'his' : 'pick', String(k + 1))),
      t: `${!i ? 'The first idea.' : d.changed ? `**The choice changes** from ${c.deep[i - 1].san} to ${d.san}.` : 'The same move.'} ${d.line.slice(0, 10).join(' ')}\n\n${d.nodes.toLocaleString('en')} positions so far.` }));
    const same = main.uci === courseUci;
    steps.push({ g: 'dverdict', h: `Course way and ${who} side by side`, fen: st0, sq: [], ar: [ar(main.uci, 'pick', who[0])].concat(cc && !same ? [ar(cc.uci, 'his', 'C')] : []),
      t: `${who} picks **${nm(0, main.san)}**: ${hero} ${vw(main.calc)}. ${r.reasons[0]}\n\n${same ? 'The course plays the same move.' : cc ? `The course plays **${nm(0, cc.san)}**: ${vw(cc.calc)}. When both are the same word, the course's move is just as good and easier to calculate.` : ''}` });
    return steps;
  }
  if (window.CoachPick) CoachPick.onChange((v, el) => { if (ov && ov.contains(el) && mode === 'deep') loadDeep(); });
  const picked = () => CoachPick.get(['adam2', 'fhk', 'horizon']);
  function loadDeep() {
    if (!Wc) return;
    const by = picked(), at = id, lvl = CoachPick.deep(by) ? 5 : Engines.adam2 ? Engines.adam2.level() : 5, key = at + '|' + by + lvl, fen0 = Wc.steps[0].fen, mv0 = (Wc.steps.find(s => s.mv) || {}).mv || '';
    if (DEEP[key] && !DEEP[key].then) return showDeep(key);
    if (!DEEP[key]) {
      if (!window.Engines) { DEEP[key] = { err: 'The engine is not loaded.' }; return showDeep(key); }
      DEEP[key] = (CoachPick.deep(by) ? Engines[by].coach(fullFen(fen0), { level: 5 }) : Engines.bestMove('adam2', fullFen(fen0), { method: 'engine', trace: true, all: true, level: lvl }))
        .then(r => { DEEP[key] = r && r.coach ? { steps: deepStepsF(fen0, r, mv0) } : r && r.trace ? { steps: deepSteps(fen0, r.trace, mv0) } : { err: CoachPick.name(by) + ' gave no calculation for this position.' }; })
        .catch(e => { DEEP[key] = { err: CoachPick.name(by) + ' could not calculate this position: ' + (e && e.message || e) }; })
        .then(() => { if (id === at && mode === 'deep' && by === picked()) showDeep(key); });
    }
    W = { steps: [{ g: 'dstart', h: 'Deep calculation…', fen: fen0, ar: [], sq: [], t: CoachPick.name(by) + ' is searching this position, deep. This takes a few seconds the first time.' }] }; step = 0; draw();
  }
  function showDeep(key) {
    const d = DEEP[key];
    W = d.steps ? { steps: d.steps } : { steps: [{ g: 'dstart', h: 'Deep calculation', fen: Wc.steps[0].fen, ar: [], sq: [], t: d.err || 'Not available.' }] };
    step = 0; draw();
  }
  function setMode(m) {
    if (m === mode || !Wc) return;
    mode = m;
    if (m === 'deep') loadDeep(); else { W = Wc; step = 0; draw(); }
  }

  /* ---------- the sheet ---------- */
  function legend(st) {
    const used = new Set((st.ar || []).map(a => a[2])), m = new Set((st.sq || []).map(a => a[1]));
    const L = [['pick', 'course move'], ['check', 'check'], ['capture', 'capture'], ['threat', 'threat'], ['his', 'his move'], ['out', 'other try']].filter(([k]) => used.has(k)).map(([k, t]) => `<span class="a-${k}">${t}</span>`);
    const S = [['target', 'his loose piece'], ['danger', 'our loose piece'], ['weak', 'his king'], ['zone', 'squares his king cannot use']].filter(([k]) => m.has(k)).map(([k, t]) => `<span class="cwm m-${k}">${t}</span>`);
    return L.length || S.length ? `<div class="lplg">${L.join('')}${S.join('')}</div>` : '';
  }
  function html() {
    const steps = W.steps, st = steps[step], g = GROUPS[st.g] || ['•', st.g];
    const groups = []; steps.forEach((s, i) => { if (!groups.length || groups[groups.length - 1][0] !== s.g) groups.push([s.g, i]); });
    const chips = groups.map(([k, i]) => `<button class="cwchip ${st.g === k ? 'on' : ''}" data-cwgo="${i}">${(GROUPS[k] || ['•'])[0]} ${(GROUPS[k] || ['', k])[1]}</button>`).join('');
    return `<div class="cwsheet" role="dialog" aria-modal="true" aria-label="Calculate it step by step">
      <div class="cwhead"><div><span class="eyebrow green">${mode === 'deep' ? 'Deep calculation' : 'Calculate it the course way'}</span><b>${esc(title)}</b></div><button class="cwx" data-cwx aria-label="Close">✕</button></div>
      <div class="cwmode" role="tablist"><button class="${mode === 'course' ? 'on' : ''}" data-cwmode="course" role="tab">🧮 Course way</button><button class="${mode === 'deep' ? 'on' : ''}" data-cwmode="deep" role="tab">🔭 Deep calculation</button></div>${mode === 'deep' && window.CoachPick ? CoachPick.select(['adam2', 'fhk', 'horizon']) : ''}
      <div class="cwchips">${chips}</div>
      ${boardHTML(st)}
      ${legend(st)}
      <div class="cwstep"><span class="cwg">${g[0]} ${esc(g[1])} · step ${step + 1} of ${steps.length}</span><h3>${esc(st.h)}</h3>${(st.t || '').split('\n\n').map(p => `<p>${md(p).replace(/\n/g, '<br>')}</p>`).join('')}</div>
      <div class="cwnav"><button class="btn ghost" data-cwstep="-1" ${step ? '' : 'disabled'}>◀ Back</button><button class="btn main" data-cwstep="1">${step < steps.length - 1 ? 'Next ▶' : 'Done ✓'}</button></div>
      <div class="cwbar"><i style="width:${((step + 1) / steps.length * 100).toFixed(1)}%"></i></div>
    </div>`;
  }
  let ov = null;
  function draw() { if (ov) ov.innerHTML = html(); }
  function close() { if (ov) { ov.remove(); ov = null; document.body.classList.remove('cwopen'); } }
  function open(x, t) {
    const U = lessonOf(x);
    close();
    ov = document.createElement('div'); ov.className = 'cwov';
    ov.innerHTML = '<div class="cwsheet"><p class="muted">Loading the calculation…</p></div>';
    document.body.appendChild(ov); document.body.classList.add('cwopen');
    load(U).then(d => {
      if (!ov) return;
      W = Wc = d[x]; id = x; step = 0; mode = 'course';
      if (!W) { ov.innerHTML = '<div class="cwsheet"><p class="muted">This example has no position to calculate on the board.</p><button class="btn ghost wide" data-cwx>Close</button></div>'; return; }
      flip = W.steps[0].fen.split(' ')[1] === 'b';
      title = t || x;
      draw();
    }).catch(() => { if (ov) ov.innerHTML = '<div class="cwsheet"><p class="muted">Could not load the calculation (no internet?).</p><button class="btn ghost wide" data-cwx>Close</button></div>'; });
  }
  function go(n) {
    if (!W) return;
    if (n >= W.steps.length) { close(); return; }
    step = Math.max(0, Math.min(W.steps.length - 1, n)); draw();
    const s = ov && ov.querySelector('.cwstep'); if (s) s.scrollTop = 0;
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-cw]');
    if (b) { e.preventDefault(); e.stopPropagation(); open(b.dataset.cw, b.dataset.cwt || b.closest('.readbox, details, .card')?.querySelector('.extitle, summary b')?.textContent || ''); return; }
    if (!ov || !ov.contains(e.target)) return;
    if (e.target === ov || e.target.closest('[data-cwx]')) { close(); return; }
    const s = e.target.closest('[data-cwstep]'); if (s) { go(step + +s.dataset.cwstep); return; }
    const c = e.target.closest('[data-cwgo]'); if (c) { go(+c.dataset.cwgo); return; }
    const md2 = e.target.closest('[data-cwmode]'); if (md2) setMode(md2.dataset.cwmode);
  }, true);
  document.addEventListener('keydown', e => {
    if (!ov || !W) return;
    if (e.key === 'ArrowRight') { go(step + 1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { go(step - 1); e.preventDefault(); }
    else if (e.key === 'Escape') close();
  });
  let tx = null;
  document.addEventListener('touchstart', e => { if (ov && e.target.closest('.cwboard')) tx = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', e => {
    if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) go(step + (dx < 0 ? 1 : -1));
  }, { passive: true });

  window.CalcWalk = { has, hasLesson: U => !!(IDX && IDX[U]), button, open, close, files: () => IDX ? Object.keys(IDX).map(U => `course/calc/${U}.json`) : [] };
})();
