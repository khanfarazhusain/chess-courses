'use strict';
/* Learn tab: the course (lessons and parts come from course/index.json and course/*.json; the lesson files are built by tools/build_course.py if you use the unified course source).
   Section 1 lessons also have a board walkthrough (walk): Start lesson shows each point and sub point on the board (tools/build_walk.py).
   The glossary (U001) is a readable list in its own section, not a lesson. The course guide (U002) is not shown.

   How the course is taught (so that every point is remembered and revised):
   1. STUDY: a lesson is split into small steps. A point is shown one chunk (1-3 sentences) at a time.
   2. EXAMPLES: every example is a "find the move" card on a board (or a recall card when the position
      can't be drawn). You try first, then the line and the idea are shown.
   3. QUIZ: after the examples, a short multiple-choice quiz checks the ideas. You need 60% to pass;
      80%+ gives 2 stars and 100% gives 3 stars (1 star for a pass below 80%).
   4. REVISION: every point, glossary term and example becomes a review card with a spaced-repetition
      schedule (SM-2: 1 day, 3 days, then the gap grows by your ease, at most 120 days, so revision never
      stops). "Today's revision" mixes due cards from all your lessons (interleaved).

   Saved on the device: localStorage 'chesscourse.srs.v1' (review cards) and P.learn (lesson progress). */

const SRS_KEY = 'chesscourse.srs.v1';
const MAX_IVL = 120;
const PASS_PCT = 60;
const dayNo = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
function freshSrs() { return { v: 1, it: {}, log: {}, opt: { round: 20 }, n: { rev: 0, ok: 0 } }; }
function loadSrs() {
  try { const s = JSON.parse(localStorage.getItem(SRS_KEY)); if (s && s.v === 1) { const f = freshSrs(); return Object.assign(f, s, { opt: Object.assign(f.opt, s.opt), n: Object.assign(f.n, s.n) }); } } catch (e) { /* start fresh */ }
  return freshSrs();
}
let S = loadSrs();
function saveSrs() { try { localStorage.setItem(SRS_KEY, JSON.stringify(S)); } catch (e) { /* storage full */ } }

/* card record: [due day, interval days, ease x100, repetitions, lapses, times asked] */
function srsGrade(id, q) {
  const t = dayNo(); const r = S.it[id] || [t, 0, 250, 0, 0, 0];
  let [, ivl, ef, reps, lap, n] = r;
  if (q < 3) { reps = 0; ivl = 1; lap++; }
  else {
    ivl = reps === 0 ? (q === 5 ? 2 : 1) : reps === 1 ? (q === 3 ? 2 : q === 5 ? 4 : 3) : Math.round(ivl * ef / 100 * (q === 3 ? 0.7 : q === 5 ? 1.3 : 1));
    reps++;
  }
  ivl = Math.min(MAX_IVL, Math.max(1, ivl));
  ef = Math.max(130, Math.min(320, ef + Math.round(100 * (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)))));
  S.it[id] = [t + ivl, ivl, ef, reps, lap, n + 1];
  S.log[today()] = (S.log[today()] || 0) + 1;
  S.n.rev++; if (q >= 3) S.n.ok++;
  saveSrs();
}
function srsIntroduce(id, missed) { if (!S.it[id]) S.it[id] = [dayNo() + 1, 1, missed ? 230 : 250, missed ? 0 : 1, 0, 0]; }
const mastery = id => { const r = S.it[id]; return !r ? 0 : r[1] >= 21 ? 3 : r[1] >= 7 ? 2 : 1; };
const MASTERY = ['New', 'Learning', 'Getting there', 'Solid'];
/* only cards of lessons that still exist (splitting a lesson can leave old saved cards behind) */
const cardKnown = k => !!META[String(k).split('.')[0]];
function dueIds() { const t = dayNo(); return Object.keys(S.it).filter(k => S.it[k][0] <= t && cardKnown(k)); }
function weakIds() { return Object.keys(S.it).filter(k => S.it[k][4] >= 2 && S.it[k][1] < 7 && cardKnown(k)); }
function dueTomorrow() { const t = dayNo() + 1; return Object.keys(S.it).filter(k => S.it[k][0] === t && cardKnown(k)).length; }

/* ================= course data ================= */
/* ORDER: every lesson. MAIN: the main course. OPEN: the openings (parts 2-5), optional: study any, or none */
let IDX = null, ORDER = [], MAIN = [], OPEN = [], META = {}, IDX_ERR = false;
const LES = {}, ITEM = {};
function loadIndex() {
  if (IDX) return Promise.resolve(IDX);
  return Promise.all([fetch('course/index.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }), window.LearnOrder ? LearnOrder.load() : null]).then(([j]) => {
    IDX = j; ORDER = [];
    j.parts.forEach(p => p.lessons.forEach(l => { ORDER.push(l.id); META[l.id] = Object.assign({ part: p.n, partTitle: p.title, i: ORDER.length - 1 }, l); }));
    OPEN = ORDER.filter(openPart); MAIN = ORDER.filter(U => !openPart(U));
    [OPEN, MAIN].forEach(L => L.forEach((U, k) => { META[U].k = k; }));
    return j;
  }).catch(e => { IDX_ERR = true; throw e; });
}
function loadLesson(U) {
  if (LES[U]) return Promise.resolve(LES[U]);
  return fetch(`course/${U}.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => {
    LES[U] = d;
    d.secs.forEach((s, si) => s.items.forEach(it => { if (it.id) ITEM[it.id] = { U, si, it }; }));
    (d.subs || []).forEach(sb => sb.secs.forEach((s, si) => s.items.forEach(it => { if (it.id) ITEM[it.id] = { U, si, it }; })));
    d.ex.forEach(e => { ITEM[e.id] = { U, ex: e }; });
    return d;
  });
}
const lessonOf = id => id.split('.')[0];
const LS = U => P.learn[U] || (P.learn[U] = {});
const passed = U => !!(P.learn[U] && P.learn[U].pass);
function curLesson() { return MAIN.find(U => !passed(U)) || null; }
const trackOf = U => (openPart(U) ? OPEN : MAIN);
const beside = (U, d) => trackOf(U)[META[U].k + d];   // the lesson before or after, in the same course
function openPart(U) { const m = META[U]; return !!m && m.part >= 2 && m.part <= 5; }
function midPart(U) { const m = META[U]; return !!m && m.part >= 6; }
const boardOptPart = U => openPart(U) || midPart(U);
function unlocked(U) {
  if (openPart(U) || midPart(U)) return true;   // Opening and Middlegame lessons are open: study any of them in any order
  const vm = String(U).match(/^([A-Z]\d+)V\d+$/);
  if (vm && vm[1] !== U && unlocked(vm[1])) return true;
  const c = curLesson(); return !!P.unlockAll || passed(U) || U === c;
}
function cardCount(U) { const m = META[U]; return m ? m.pts + m.ex : 0; }
function lessonMastery(U) {
  const pre = U + '.'; let n = 0, m2 = 0, m3 = 0;
  for (const k in S.it) if (k.startsWith(pre)) { n++; const v = S.it[k][1]; if (v >= 7) m2++; if (v >= 21) m3++; }
  return { n, m2, m3, total: cardCount(U) };
}
function starsOf(U) {
  if (!passed(U)) return 0;
  const L = P.learn[U];
  if (L && L.quiz != null) return L.quiz >= 100 ? 3 : L.quiz >= 80 ? 2 : 1;
  const m = lessonMastery(U), tot = Math.max(1, m.total);
  return m3ok(m, tot) ? 3 : m.m2 >= tot ? 2 : 1;
}
const m3ok = (m, tot) => m.m3 >= tot;
function courseStats() {
  const n = L => L.filter(passed).length, pass = n(MAIN), open = n(OPEN);
  let solid = 0; for (const k in S.it) if (S.it[k][1] >= 21 && cardKnown(k)) solid++;
  return { pass, total: MAIN.length, open, openTotal: OPEN.length, all: pass + open, solid, cards: Object.keys(S.it).length };
}

/* ================= small text helpers ================= */
/* a point of the simple edition is written as lines: a lead line, then bullets ("- ") or numbered steps ("1. ") */
function mdPoint(s) {
  if (!/\n/.test(s) && !/^(- |\d+\. )/.test(s)) return md(s);
  let h = '', list = null;
  s.split('\n').forEach(ln => {
    const m = ln.match(/^(- |\d+\. )(.*)$/), kind = m ? (m[1] === '- ' ? 'ul' : 'ol') : null;
    if (list && kind !== list) { h += `</${list}>`; list = null; }
    if (kind && !list) { h += `<${kind} class="ptl"${kind === 'ol' ? ` start="${parseInt(m[1])}"` : ''}>`; list = kind; }
    if (kind) h += `<li>${md(m[2])}</li>`;
    else {
      const ws = (ln.match(/^[ \t]*/) || [''])[0].replace(/\t/g, '    ').length;
      const body = ln.replace(/^[ \t]+/, '');
      const mk = ws && !kind ? body.match(/^(\(\w+\)|\d+[.)\-]|[a-z]\))\s+/i) : null;
      if (mk) h += `<p class="plead pleadi" style="padding-left:${(ws * 0.28).toFixed(2)}em"><span class="pmk">${esc(mk[1])}</span><span class="ptx">${md(body.slice(mk[0].length))}</span></p>`;
      else h += ws ? `<p class="plead pleadi" style="padding-left:${(ws * 0.28).toFixed(2)}em">${md(body)}</p>` : `<p class="plead">${md(ln)}</p>`;
    }
  });
  return h + (list ? `</${list}>` : '');
}
function md(s) {
  let h = esc(s);
  h = h.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, t, url) => { const u = (url.match(/(U\d{3}[a-z]?)[^/]*\.md/) || [])[1]; return u ? `<a href="#learn/${u}" class="ulink">${t}</a>` : t; });
  h = h.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1<i>$2</i>').replace(/`([^`]+)`/g, '<code>$1</code>');
  return h;
}
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const firstWords = (s, n) => { const w = s.replace(/[*`]/g, '').replace(/^(- |\d+\. )/, '').split(/\s+/); return w.slice(0, n).join(' ') + (w.length > n ? ' …' : ''); };
function chunkText(it, c) { const st = c ? it.ch[c - 1] : 0; return it.x.slice(st, it.ch[c]).trim(); }
function chunkOf(it, pos) { for (let c = 0; c < it.ch.length; c++) if (pos < it.ch[c]) return c; return it.ch.length - 1; }
function addXP(n) { if (n > 0) { P.xp += n; markActive(); checkBadges(); save(); } }
let toastT = null;
function toast(msg) {
  let el = document.getElementById('toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2200);
}

/* ================= chess board ================= */
const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
function fenBoard(fen) {
  const rows = fen.split(' ')[0].split('/'), B = {};
  rows.forEach((row, ri) => { let f = 0; for (const ch of row) { if (/\d/.test(ch)) f += +ch; else { B['abcdefgh'[f] + (8 - ri)] = ch; f++; } } });
  return B;
}
/* the board after one move (uci like e2e4 or e7e8q): enough for showing the answer */
function playUci(B, uci) {
  B = Object.assign({}, B); const a = uci.slice(0, 2), b = uci.slice(2, 4), p = B[a]; if (!p) return B;
  if (p.toLowerCase() === 'p' && a[0] !== b[0] && !B[b]) delete B[b[0] + a[1]];
  if (p.toLowerCase() === 'k' && Math.abs(a.charCodeAt(0) - b.charCodeAt(0)) === 2) {
    const r = a[1], [rf, rt] = b[0] === 'g' ? ['h', 'f'] : ['a', 'd']; B[rt + r] = B[rf + r]; delete B[rf + r];
  }
  delete B[a]; B[b] = uci[4] ? (p === p.toUpperCase() ? uci[4].toUpperCase() : uci[4]) : p;
  return B;
}
function afterUci(fen, u) {
  const c = window.Chess && new Chess(), f = String(fen).trim().split(/\s+/), d = ['', 'w', '-', '-', '0', '1'].map((x, i) => f[i] || x);
  if (c && c.load(d.join(' ')) && c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] })) return c.fen();
  const B = playUci(fenBoard(fen), u), rows = [];
  for (let r = 8; r; r--) rows.push([...'abcdefgh'].map(x => B[x + r] || '1').join('').replace(/1+/g, m => m.length));
  return `${rows.join('/')} ${d[1] === 'b' ? 'w' : 'b'} - - 0 1`;
}
function boardHTML(fen, o = {}) {
  const B = o.play ? playUci(fenBoard(fen), o.play) : fenBoard(fen), flip = !!o.flip, files = 'abcdefgh'; let h = '';
  // legal-move dots for the chosen piece (only when the FEN is a real position)
  const dots = o.dots || (o.tap && o.sel && window.Board ? Board.legalTargets(fen, o.sel) : []);
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const file = flip ? files[7 - f] : files[f], rank = flip ? r + 1 : 8 - r, sq = file + rank, p = B[sq];
    const cls = ['sq', (f + r) % 2 ? 'dk' : 'lt'];
    if (o.sel === sq) cls.push('sel'); if (o.from === sq) cls.push('hfrom'); if (o.to === sq) cls.push('hto'); if (o.bad === sq) cls.push('bad'); if (o.good && o.good.includes(sq)) cls.push('good');
    if (dots.includes(sq)) cls.push(p ? 'tcap' : 'tdot');
    const co = (f === 0 ? `<em class="rk">${rank}</em>` : '') + (r === 7 ? `<em class="fl">${file}</em>` : '');
    const c = p && (p === p.toUpperCase() ? 'w' : 'b'), t = p && p.toLowerCase();
    h += `<button class="${cls.join(' ')}" data-sq="${sq}" aria-label="${sq}${p ? ' ' + (c === 'w' ? 'white ' : 'black ') + ({ k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' })[t] : ''}" ${o.tap ? '' : 'tabindex="-1"'}>${co}${p ? `<span class="pc ${c} p-${t.toUpperCase()}" aria-hidden="true"></span>` : ''}</button>`;
  }
  const turn = fen.split(' ')[1] === 'b' ? 'Black' : 'White';
  // a board that shows a move slides the piece the first time it is drawn (board/board.js)
  const mv = o.from && o.to && !B[o.from] && B[o.to] ? o.from + o.to : '', anim = mv ? ` data-mv="${mv}" data-pos="${esc(Object.keys(B).sort().map(k => k + B[k]).join(''))}"` : '';
  const sw = window.Board && !o.noswitch ? Board.switchHTML() : '';
  const opCls = o.opening ? ' opboard' + (boardTextOpacity <= 0 ? ' wkcap-off' : '') : '';
  const capBtn = o.opening ? capBtnHTML() : '';
  // calculation mode (board/calc.js) gets the position that is shown: after o.play it is the other side's turn
  const cm = window.Calc && !o.nocm ? Calc.btn(o.play ? afterUci(fen, o.play) : fen, flip) : '';
  return `<div class="bwrap${opCls}">${o.above || ''}<div class="board ${o.tap ? 'tap' : ''}" role="grid" aria-label="Chess board"${anim}>${h}${o.inside || ''}</div><div class="bturn"><i class="${turn === 'White' ? 'tw' : 'tb'}"></i>${o.label ? esc(o.label) : turn + ' to move'}${sw}${capBtn}${cm}</div></div>`;
}

const BOARD_NOTE = {
  part: 'Diagram: only the pieces named in the text are shown.',
  hand: 'Illustration: the course gives no exact position, so this board was drawn to match the text.',
  near: 'Earlier position of the same game; the moves in the text continue from later in that game.',
  list: 'Board read from the piece list in the text.', game: 'Board after the moves in the text.',
  prev: 'Board taken from the earlier example the text names.', lgame: 'Board after the game moves in the line.',
};
function exBoard(e, U) {
  if (!e.fen) return '';
  const note = BOARD_NOTE[e.bk];
  const def = e.fen.split(' ')[1] === 'b';
  const flip = U !== undefined ? boardFlipFor(U, def) : def;
  const opening = U !== undefined && boardOptPart(U);
  return boardHTML(e.fen, { flip, opening, label: e.bk && e.bk !== 'list' && e.bk !== 'prev' && e.bk !== 'game' && e.bk !== 'lgame' ? 'Schematic board' : '' }) + (note ? `<p class="bnote">${note}</p>` : '');
}

/* ================= Section 1 board walkthrough ================= */
/* Start lesson of a Section 1 small lesson shows the point on the board: one slide per point and sub point.
   A slide has: h (text), fen (position), m (marked squares), a (arrows), show ('nums'|'names'), lab (square labels). */
const WK_KINDS = ['pick', 'his', 'check', 'capture', 'threat', 'out', 'jump'];
let WK_ANIM = 0;
let WK_MANUAL = null;
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-wkstep]');
  if (b && WK_MANUAL) { e.preventDefault(); WK_MANUAL.go(+b.dataset.wkstep); }
});
function stopWalkAnim() { if (WK_ANIM) { clearTimeout(WK_ANIM); clearInterval(WK_ANIM); WK_ANIM = 0; } }
/* Knight arrows: two squares straight, then one to the side. Returns the 3 points of the L (or null). */
function wkJumpPts(a, b, k, corner) {
  if (k !== 'jump') return null;
  const af = a.charCodeAt(0) - 97, ar = +a[1], bf = b.charCodeAt(0) - 97, br = +b[1];
  if (corner) return [a, corner, b];
  return Math.abs(bf - af) >= Math.abs(br - ar) ? [a, String.fromCharCode(97 + bf) + ar, b] : [a, String.fromCharCode(97 + af) + br, b];
}
function wkLineSq(a, b) {
  const af = a.charCodeAt(0) - 97, ar = +a[1], bf = b.charCodeAt(0) - 97, br = +b[1];
  const n = Math.max(Math.abs(bf - af), Math.abs(br - ar));
  if (!n) return [a];
  const df = Math.sign(bf - af), dr = Math.sign(br - ar), out = [];
  for (let i = 0; i <= n; i++) out.push(String.fromCharCode(97 + af + df * i) + (ar + dr * i));
  return out;
}
function wkArrowSq(ar) {
  const pts = wkJumpPts(ar[0], ar[1], ar[2], ar[4]);
  if (!pts) return wkLineSq(ar[0], ar[1]);
  return [...new Set([...wkLineSq(pts[0], pts[1]), ...wkLineSq(pts[1], pts[2])])];
}
function wkAnimSeq(st) {
  if (st.anim === 'arrows') return (st.a || []).map((x, i) => [x[3] ? String(x[3]) : `${x[0]} → ${x[1]}`, wkArrowSq(x), [i], 'mid', null]);
  if (st.anim && typeof st.anim === 'object' && Array.isArray(st.anim.steps)) {
    return st.anim.steps.map(s => [s[0], String(s[1] || '').split(/\s+/).filter(Boolean), s.length > 2 ? s[2] : null, s.length > 3 ? s[3] : null, s.length > 4 ? s[4] : null, s.length > 5 ? s[5] : null, s.length > 6 ? s[6] : null]);
  }
  return null;
}
/* Place the animation caption on a free part of the board. It never hides pieces if an empty area exists. */
function wkPlaceLabel(b, lb) {
  const br = b.getBoundingClientRect();
  if (!br.width || !br.height) return false;
  const occ = [];
  b.querySelectorAll('.sq').forEach((q, i) => {
    let s = 0;
    q.querySelectorAll('.pc').forEach(p => {
      if (p.classList.contains('wk-fly')) s = Math.max(s, 7);
      else if (p.style.visibility !== 'hidden') s = Math.max(s, 10);
    });
    if (q.classList.contains('wk-act')) s = Math.max(s, 3);
    occ[i] = s;
  });
  const baseFs = parseFloat(getComputedStyle(lb).fontSize) || 13;
  let fallback = null;
  for (const scale of [1, .9, .8, .72, .64]) {
    lb.style.left = '50%'; lb.style.top = '6px'; lb.style.maxWidth = '92%'; lb.style.transform = 'translateX(-50%)';
    lb.style.fontSize = Math.max(9, baseFs * scale).toFixed(1) + 'px';
    const cw = br.width / 8, ch = br.height / 8;
    const needC = Math.min(8, Math.max(1, Math.ceil(lb.offsetWidth / cw - .02)));
    const needR = Math.min(8, Math.max(1, Math.ceil(lb.offsetHeight / ch - .02)));
    let best = null;
    for (let r = 0; r + needR <= 8; r++) for (let c = 0; c + needC <= 8; c++) {
      let cost = 0;
      for (let dr = 0; dr < needR; dr++) for (let dc = 0; dc < needC; dc++) cost += occ[(r + dr) * 8 + c + dc];
      const edge = (r === 0 || r + needR === 8) ? 0 : 1;
      const score = -cost * 1000 - edge * 40 - Math.abs((c + needC / 2) - 4) * 3 - Math.abs((r + needR / 2) - 4);
      if (!best || score > best.score) best = { r, c, needC, needR, cost, score };
    }
    if (best && (!fallback || best.cost < fallback.cost)) fallback = best;
    if (best && best.cost === 0) {
      lb.style.left = ((best.c + best.needC / 2) / 8 * 100).toFixed(2) + '%';
      lb.style.top = (best.r / 8 * 100).toFixed(2) + '%';
      lb.style.maxWidth = (best.needC / 8 * 100).toFixed(2) + '%';
      return true;
    }
  }
  if (fallback) {
    lb.style.left = ((fallback.c + fallback.needC / 2) / 8 * 100).toFixed(2) + '%';
    lb.style.top = (fallback.r / 8 * 100).toFixed(2) + '%';
    lb.style.maxWidth = (fallback.needC / 8 * 100).toFixed(2) + '%';
    return true;
  }
  lb.textContent = ''; lb.removeAttribute('style');
  return false;
}
function wkSetText(b, txt, place) {
  const box = document.querySelector('.wktext'), cap = box && box.querySelector('.stitle');
  if (box && box.dataset.base == null && cap) box.dataset.base = cap.textContent;
  const lb = b.querySelector('.wkanim');
  if (lb) {
    lb.removeAttribute('style'); lb.className = 'wkanim';
    lb.textContent = place === 'none' ? '' : (txt || '');
  }
  const ok = !!(lb && place !== 'none' && txt && wkPlaceLabel(b, lb));
  if (cap) cap.textContent = (ok || place === 'none' || !txt) ? (box.dataset.base || '') : txt;
}
function capBtnHTML() { const off = boardTextOpacity <= 0; return `<button type="button" class="capbtn${off ? ' on' : ''}" data-btext aria-pressed="${off}">${off ? 'Show text' : 'Hide text'}</button>`; }
function walkBoard(st, forceFlip, opening) {
  stopWalkAnim();
  const initPcs = {};
  const seq = wkAnimSeq(st);
  if (seq && seq.length) {
    let j = 0, ms = (st.anim && st.anim.ms) || (st.anim === 'arrows' ? 1600 : 850);
    const isSteps = st.anim && typeof st.anim === 'object';
    const resetPcs = b => {
      b.querySelectorAll('.wk-fly').forEach(x => x.remove());
      b.querySelectorAll('.sq').forEach(q => {
        const cur = q.querySelector('.pc');
        if (cur) cur.style.visibility = '';
        const init = initPcs[q.dataset.sq];
        if (init) { if (!cur) q.insertAdjacentHTML('beforeend', init); else if (cur.outerHTML !== init) { cur.remove(); q.insertAdjacentHTML('beforeend', init); } }
        else if (cur) cur.remove();
      });
    };
    const movePc = (b, idx, dur) => {
      const ar = (st.a || [])[idx]; if (!ar) return;
      const [a, to, k] = ar, pron = ar[5], ep = ar[6];
      /* indicator arrows (a check, a fork, a blocked or too-late move) never move a piece */
      if (k === 'out' || k === 'check' || k === 'threat') return;
      if (/^(check|fork)$/i.test(String(ar[3] || '').trim())) return;
      const qa = b.querySelector(`.sq[data-sq="${a}"]`), qb = b.querySelector(`.sq[data-sq="${to}"]`);
      if (!qa || !qb) return;
      const pc = qa.querySelector('.pc'); if (!pc) return;
      const XY = (wkJumpPts(a, to, k, ar[4]) || [a, to]).map(xy);
      const [x0, y0] = XY[0];
      const fly = pc.cloneNode(true);
      fly.classList.add('wk-fly'); fly.style.visibility = ''; fly.style.transform = 'translate(0%, 0%)';
      qa.appendChild(fly);
      pc.style.visibility = 'hidden';
      const done = () => {
        if (!fly.isConnected) return;
        fly.remove();
        if (qa.contains(pc)) qa.removeChild(pc);
        pc.style.visibility = '';
        /* any move that lands on an occupied square captures that piece (capture, jump, his) */
        { const old = qb.querySelector('.pc'); if (old) old.remove(); }
        /* en passant: the captured pawn stands on another square (for example d5) */
        if (ep) { const qe = b.querySelector(`.sq[data-sq="${ep}"]`), gone = qe && qe.querySelector('.pc'); if (gone) gone.remove(); }
        qb.appendChild(pc);
        if (pron && 'qrbn'.includes(pron)) {
          pc.className = pc.className.replace(/p-[PNBRQK]/, 'p-' + pron.toUpperCase()) + ' wk-new';
          qb.classList.add('wk-promo');
          setTimeout(() => { pc.classList.remove('wk-new'); qb.classList.remove('wk-promo'); }, 700);
        }
      };
      if (!dur) { done(); return; }
      const segs = []; let total = 0;
      for (let i = 1; i < XY.length; i++) {
        const dx = XY[i][0] - XY[i - 1][0], dy = XY[i][1] - XY[i - 1][1], l = Math.hypot(dx, dy);
        segs.push({ x0: XY[i - 1][0], y0: XY[i - 1][1], dx, dy, l, start: total }); total += l;
      }
      const t0 = performance.now();
      const timer = setInterval(() => {
        if (!fly.isConnected) { clearInterval(timer); return; }
        const u = Math.min(1, (performance.now() - t0) / dur);
        const e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, d = e * total;
        let seg = segs[segs.length - 1];
        for (const s of segs) { if (d <= s.start + s.l) { seg = s; break; } }
        const k = seg.l ? Math.min(1, (d - seg.start) / seg.l) : 1;
        const px = seg.x0 + seg.dx * k, py = seg.y0 + seg.dy * k;
        fly.style.transform = `translate(${((px - x0) * 100).toFixed(2)}%, ${((py - y0) * 100).toFixed(2)}%)`;
        if (u >= 1) { clearInterval(timer); done(); }
      }, 16);
    };
    const tickS = () => {
      const b = document.querySelector('.wkboard[data-wkanim]');
      if (!b) { stopWalkAnim(); return; }
      const si = j % seq.length; j++;
      const [txt, sqs, aIdx, place0, sty, rs, long] = seq[si];
      const under = long && document.querySelector('.wktext .pstep');
      if (under) under.textContent = plainMaterial(long);
      if (isSteps && (si === 0 || rs === 'reset')) resetPcs(b);
      const place = isSteps ? (place0 || 'mid') : place0;
      const on = new Set(sqs);
      b.classList.toggle('wk-sty-lt', sty === 'lt');
      b.classList.toggle('wk-sty-dk', sty === 'dk');
      b.querySelectorAll('.sq').forEach(q => q.classList.toggle('wk-act', on.has(q.dataset.sq)));
      if ((st.a || []).length) b.querySelectorAll('.la').forEach((g, gi) => {
        const show = !aIdx || aIdx.includes(gi);
        g.classList.toggle('la-on', show); g.classList.toggle('la-off', !show);
      });
      if (isSteps && aIdx && aIdx.length) aIdx.forEach(i => movePc(b, i, Math.round(ms * .72)));
      wkSetText(b, txt, place);
    };
    if (isSteps && st.anim.manual) {
      /* one step per click: going back rebuilds the position and replays the moves at once */
      WK_MANUAL = {
        n: seq.length,
        go(d) {
          const target = Math.max(0, Math.min(seq.length - 1, j - 1 + d));
          const b = document.querySelector('.wkboard[data-wkanim]');
          if (!b) return;
          if (target < j - 1) { resetPcs(b); for (let i = 0; i < target; i++) (seq[i][2] || []).forEach(x => movePc(b, x, 0)); j = target; }
          else if (target === j - 1) return;
          tickS(); this.show();
        },
        show() {
          const c = document.querySelector('.wkmanual');
          if (!c) return;
          c.querySelector('[data-wkstep="-1"]').disabled = j <= 1;
          c.querySelector('[data-wkstep="1"]').disabled = j >= seq.length;
          c.querySelector('.wkcount').textContent = `${j} / ${seq.length}`;
          /* the big button under the text stays quiet until the last step of the board */
          const go = document.querySelector('.snav [data-act=fwd]'), end = j >= seq.length;
          if (go) { go.classList.toggle('main', end); go.classList.toggle('ghost', !end); go.textContent = end ? 'Next' : 'Skip this board'; }
        }
      };
      WK_ANIM = setTimeout(() => { tickS(); WK_MANUAL.show(); }, 40);
    } else WK_ANIM = setTimeout(() => { tickS(); WK_ANIM = setInterval(tickS, ms); }, 40);
  } else if (st.anim === 'diags') {
    const ar = st.a || [], lines = [];
    ar.forEach(([a, b, k, lab]) => {
      const f0 = a.charCodeAt(0) - 97, r0 = +a[1], f1 = b.charCodeAt(0) - 97, r1 = +b[1];
      const df = Math.sign(f1 - f0), dr = Math.sign(r1 - r0), n = Math.abs(f1 - f0) + 1, on = new Set();
      for (let i = 0; i < n; i++) on.add(String.fromCharCode(97 + f0 + df * i) + (r0 + dr * i));
      lines.push([`${lab} · ${n} squares`, on]);
    });
    let j = 0;
    const tickD = () => {
      const b = document.querySelector('.wkboard[data-wkanim]');
      if (!b) { stopWalkAnim(); return; }
      const idx = j % lines.length, [txt, on] = lines[idx]; j++;
      b.querySelectorAll('.sq').forEach(q => q.classList.toggle('wk-act', on.has(q.dataset.sq)));
      b.querySelectorAll('.la').forEach((g, gi) => { g.classList.toggle('la-on', gi === idx); g.classList.toggle('la-off', gi !== idx); });
      wkSetText(b, txt, 'mid');
    };
    WK_ANIM = setTimeout(() => { tickD(); WK_ANIM = setInterval(tickD, 1600); }, 40);
  } else if (st.anim) {
    const seq = st.anim === 'files' ? [...'abcdefgh'].map((f, i) => ['file ' + f, sq => sq[0] === 'abcdefgh'[i]])
      : ['1', '2', '3', '4', '5', '6', '7', '8'].map((r, i) => ['rank ' + r, sq => sq[1] === String(i + 1)]);
    let i = 0;
    const tick = () => {
      const b = document.querySelector('.wkboard[data-wkanim]');
      if (!b) { stopWalkAnim(); return; }
      const idx = i % 8; i++;
      const [txt, on] = seq[idx];
      b.querySelectorAll('.sq').forEach(q => q.classList.toggle('wk-hl', on(q.dataset.sq)));
      wkSetText(b, txt, 'mid');
    };
    WK_ANIM = setTimeout(() => { tick(); WK_ANIM = setInterval(tick, 1900); }, 40);
  }
  const B = fenBoard(st.fen), flip = forceFlip === undefined ? !!st.flip : !!forceFlip, files = 'abcdefgh';
  const marks = {};
  (st.m || []).forEach(([k, list]) => String(list).split(/\s+/).forEach(q => { if (q) (marks[q] = marks[q] || []).push(k); }));
  const labs = {}; (st.lab || []).forEach(([q, t]) => { labs[q] = t; });
  let h = '';
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const file = flip ? files[7 - f] : files[f], rank = flip ? r + 1 : 8 - r, sq = file + rank, p = B[sq];
    const cls = ['sq', (f + r) % 2 ? 'dk' : 'lt'];
    (marks[sq] || []).forEach(k => cls.push('wk-' + k));
    const co = (f === 0 ? `<em class="rk">${rank}</em>` : '') + (r === 7 ? `<em class="fl">${file}</em>` : '');
    const num = st.show === 'nums' ? `<span class="wknum">${(8 - +sq[1]) * 8 + files.indexOf(sq[0]) + 1}</span>`
      : st.show === 'names' ? `<span class="wkname">${sq}</span>` : '';
    const lab = labs[sq] ? `<span class="wklab">${esc(labs[sq])}</span>` : '';
    const c = p && (p === p.toUpperCase() ? 'w' : 'b'), t = p && p.toLowerCase();
    if (p) initPcs[sq] = `<span class="pc ${c} p-${t.toUpperCase()}" aria-hidden="true"></span>`;
    h += `<div class="${cls.join(' ')}" data-sq="${sq}">${co}${num}${lab}${p ? `<span class="pc ${c} p-${t.toUpperCase()}" aria-hidden="true"></span>` : ''}</div>`;
  }
  const xy = q => { const f = q.charCodeAt(0) - 97, rk = +q[1] - 1; return flip ? [7 - f + .5, rk + .5] : [f + .5, 7 - rk + .5]; };
  const fmt = p => `${p[0].toFixed(2)},${p[1].toFixed(2)}`;
  const arrows = (st.a || []).map(ar => {
    const [a, b, k, lab] = ar, pts = wkJumpPts(a, b, k, ar[4]);
    const XY = (pts || [a, b]).map(xy);
    const p0 = XY[0], p1 = XY[1], pn = XY[XY.length - 1], pm = XY[XY.length - 2];
    const d0 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1, dn = Math.hypot(pn[0] - pm[0], pn[1] - pm[1]) || 1;
    const sx = p0[0] + (p1[0] - p0[0]) / d0 * .16, sy = p0[1] + (p1[1] - p0[1]) / d0 * .16;
    const ux = (pn[0] - pm[0]) / dn, uy = (pn[1] - pm[1]) / dn;
    const base = [pn[0] - ux * .44, pn[1] - uy * .44];
    const px = -uy, py = ux, hw = .27;
    const shaft = [ [sx, sy], ...XY.slice(1, -1), [base[0] + ux * .04, base[1] + uy * .04] ];
    const head = [pn, [base[0] + px * hw, base[1] + py * hw], [base[0] - px * hw, base[1] - py * hw]];
    const [x1, y1] = XY[0], [x2, y2] = pn, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    const wide = lab && String(lab).length > 2, tf = len < 1.6 ? (wide ? .42 : .62) : .5;
    const lx = pts ? XY[1][0] : x1 + dx * tf, ly = pts ? XY[1][1] : y1 + dy * tf;
    const pill = lab ? (wide ? `<ellipse cx="${lx.toFixed(2)}" cy="${ly.toFixed(2)}" rx="${(String(lab).length * .065 + .05).toFixed(2)}" ry=".19"/>` : `<circle cx="${lx.toFixed(2)}" cy="${ly.toFixed(2)}" r=".22"/>`) + `<text x="${lx.toFixed(2)}" y="${(ly + .09).toFixed(2)}">${esc(lab)}</text>` : '';
    return `<g class="la a-${esc(k)}${wide ? ' la-wide' : ''}"><polyline points="${shaft.map(fmt).join(' ')}"/><polygon class="la-head" points="${head.map(fmt).join(' ')}"/>${pill}</g>`;
  }).join('');
  const sw = window.Board ? Board.switchHTML() : '';
  const full = Object.keys(labs).length > 16;
  const opCls = opening ? ' opboard' + (boardTextOpacity <= 0 ? ' wkcap-off' : '') : '';
  const capBtn = opening ? capBtnHTML() : '';
  return `<div class="bwrap wkwrap${opCls}"><div class="board wkboard${full ? ' wklabfull' : ''}" role="img" aria-label="${esc(st.h)}"${st.anim ? ' data-wkanim="1"' : ''}>${h}${st.anim ? '<span class="wkanim"></span>' : st.cap ? `<span class="wkanim">${esc(st.cap)}</span>` : ''}${arrows ? `<svg class="lparrows" viewBox="0 0 8 8" aria-hidden="true">${numbersOnTop(arrows)}</svg>` : ''}</div>` +
    (st.anim && st.anim.manual ? `<div class="wkmanual"><button class="btn ghost" data-wkstep="-1" disabled>‹ Back</button><span class="wkcount"></span><button class="btn main" data-wkstep="1">Next step ›</button></div>` : '') +
    `<div class="bturn"><i class="${flip ? 'tb' : 'tw'}"></i>${flip ? 'Black' : 'White'} side at the bottom${sw}${capBtn}${window.Calc ? Calc.btn(st.fen, flip) : ''}</div></div>`;
}
function placeCaps() {
  document.querySelectorAll('.wkboard').forEach(b => {
    const lb = b.querySelector('.wkanim');
    if (lb && lb.textContent) wkPlaceLabel(b, lb);
  });
}

/* ================= questions (used by study quizzes, the lesson test and revision) ================= */
/* Each question: { id, kind:'mcq'|'recall'|'move', ... }. variant rotates the chunk/blank that is asked. */
function makeQ(id, variant, mode) {
  const ref = ITEM[id]; if (!ref) return null;
  if (ref.ex) {
    const e = ref.ex;
    if (e.kind && e.fen) return { id, kind: 'do', e };
    if (e.mv && e.fen) return { id, kind: 'move', e };
    return { id, kind: 'recall', e };
  }
  const it = ref.it;
  if (it.k === 'gl') {
    if (variant % 2 === 0 || mode === 'study') return { id, kind: 'mcq', gl: it, prompt: `What does <b>${esc(it.term)}</b> mean?`, ans: it.def, opts: shuffle([it.def, ...it.o]) };
    const others = shuffle(LES.U001.secs.flatMap(s => s.items).filter(x => x.k === 'gl' && x.term !== it.term)).slice(0, 3).map(x => x.term);
    return { id, kind: 'mcq', gl: it, prompt: `Which term means: “${esc(it.def)}”`, ans: it.term, opts: shuffle([it.term, ...others]) };
  }
  const cz = it.cz || [];
  const useMcq = cz.length && (mode === 'study' || variant % 2 === 0);
  if (useMcq) {
    const c = mode === 'study' ? cz[Math.floor(Math.random() * cz.length)] : cz[(variant >> 1) % cz.length];
    return { id, kind: 'mcq', it, c, ans: c.a, opts: shuffle([c.a, ...c.o]), chunk: chunkOf(it, c.s[0]) };
  }
  const nch = it.ch.length, ch = mode === 'study' ? Math.floor(Math.random() * nch) : (variant >> 1) % nch;
  return { id, kind: 'recall', it, chunk: ch };
}
function ctxLine(id) {
  const ref = ITEM[id], U = lessonOf(id), d = LES[U];
  if (ref.ex) return `${esc(d.title)} · ${ref.ex.kind ? 'Practice' : 'Example'} ${esc(ref.ex.n)}`;
  const s = d.secs[ref.si];
  return `${esc(d.title)} › ${esc(s.h)}${ref.it.k === 'pt' ? ` · point ${ref.it.n}` : ''}`;
}
/* Course references are kept in the data but never shown: the Source field of an example, the course tags of
   points and examples, the lesson header (builds on, merges, edition note) and "Where each part comes from". */
const HIDDEN_FIELDS = ['Source'];
const SEEN_BEFORE = 'The same position and line, met in an earlier lesson';
function exFields(e, skip) {
  return (e.f || []).filter(f => !skip.includes(f[0]) && !HIDDEN_FIELDS.includes(f[0])).map(f => `<p class="exf"><b>${esc(f[0])}:</b> ${md(f[1])}</p>`).join('');
}
function exAnswer(e) { return exFields(e, ['Position']) + calcBtn(e); }
/* "Calculate it step by step": the example walked through on the board the way the course calculates (learn/calc-walk.js).
   In the calculation lessons (Part 7) it is the main button. */
function calcBtn(e) { const n = +String(e && e.id || '').slice(1, 4); return window.CalcWalk ? CalcWalk.button(e, n >= 116 && n <= 139) : ''; }

/* Q state while a question is on screen */
let Q = null;
function qHTML(q) {
  let h = `<div class="qctx">${ctxLine(q.id)}</div>`;
  if (q.kind === 'mcq') {
    if (q.gl) h += `<h3 class="qprompt">${q.prompt}</h3>`;
    else {
      const x = q.it.x, c = q.c;
      const sent = esc(x.slice(c.s[0], c.b[0])) + `<span class="blank">${q.done ? esc(c.a) : '?'.repeat(Math.max(3, Math.min(10, c.a.length)))}</span>` + esc(x.slice(c.b[1], c.s[1]));
      h += `<p class="qhint">Fill the blank</p><blockquote class="qsent">${sent}</blockquote>`;
    }
    h += `<div class="opts">${q.opts.map((o, i) => {
      let cls = 'opt'; if (q.done) { if (o === q.ans) cls += ' right'; else if (o === q.pick) cls += ' wrong'; }
      return `<button class="${cls}" data-opt="${i}" ${q.done ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div>`;
    if (q.done) {
      h += `<div class="fb ${q.ok ? 'ok' : 'no'}">${q.ok ? '✓ Right!' : '✗ Not quite. Read it once more:'}</div>`;
      if (q.it) h += `<div class="readbox">${mdPoint(chunkText(q.it, q.chunk))}</div>`;
      if (q.gl) h += `<div class="readbox"><b>${esc(q.gl.term)}</b>${q.gl.alts ? ` <span class="muted">(${esc(q.gl.alts)})</span>` : ''}: ${esc(q.gl.def)}</div>`;
      h += `<button class="btn main" data-act="next">Next</button>`;
    }
  } else if (q.kind === 'recall' && q.it) {
    const it = q.it, nch = it.ch.length;
    h += `<p class="qhint">Recall ${nch > 1 ? `part ${q.chunk + 1} of ${nch} of ` : ''}this point, in your own words, before you look</p>
      <blockquote class="qsent cue">${esc(firstWords(chunkText(it, q.chunk), 7))}</blockquote>`;
    if (!q.done) h += `<button class="btn main" data-act="show">Show the point</button>`;
    else h += `<div class="readbox">${mdPoint(chunkText(it, q.chunk))}</div>` + gradeHTML();
  } else if (q.kind === 'recall' && q.e) {
    const e = q.e, pos = (e.f.find(f => f[0] === 'Position') || ['', ''])[1];
    h += `<p class="qhint">Example: recall what happens here (the line and the idea)</p>` + exBoard(e, lessonOf(q.id)) + `<p class="exf"><b>Position:</b> ${md(pos)}</p>`;
    if (!q.done) h += `<button class="btn main" data-act="show">Show the answer</button>`;
    else h += `<div class="readbox"><b class="extitle">${esc(e.t)}</b>${exAnswer(e)}</div>` + gradeHTML();
  } else if (q.kind === 'do') {
    const e = q.e, u = e.ans[0];
    h += e.scene ? `<div class="readbox"><p><b>Scenario:</b> ${md(e.scene)}</p><p><b>Your task:</b> ${md(e.task)}</p>${e.how ? `<p><b>How to look:</b> ${md(e.how)}</p>` : ''}</div>` : `<p class="qhint">${md(e.task)}</p>`;
    if (q.done && e.play) {
      /* the answer is played out on the board, move by move, like a lesson slide */
      h += walkBoard(e.play, boardFlipFor(lessonOf(q.id), e.play.fen.split(' ')[1] === 'b'), boardOptPart(lessonOf(q.id))) + `<div class="wktext"><p class="plead"><b class="pstep">${md(e.play.anim.steps[0][6] || e.why)}</b></p></div>`;
    } else if (e.kind === 'move') {
      const white = e.fen.split(' ')[1] !== 'b';
      h += boardHTML(e.fen, { opening: boardOptPart(lessonOf(q.id)), flip: boardFlipFor(lessonOf(q.id), e.flip), tap: !q.done, sel: q.done ? null : q.sel, play: q.done ? u : null, label: q.done ? e.t : (white ? 'White to move' : 'Black to move'), from: q.done ? u.slice(0, 2) : null, to: q.done ? u.slice(2, 4) : null, bad: q.done ? null : q.bad, good: q.done ? [u.slice(2, 4)] : [], dots: [] });
    } else {
      const good = q.done ? (q.good || []) : (q.got || []);
      h += boardHTML(e.fen, { opening: boardOptPart(lessonOf(q.id)), flip: boardFlipFor(lessonOf(q.id), e.flip), tap: !q.done, good, bad: q.done ? null : q.bad, label: q.done ? e.t : 'Tap a square', dots: [] });
    }
    if (!q.done) {
      if (q.tries) h += `<div class="fb no">Not quite. ${md(e.hint || 'Try again.')}</div>`;
      h += `<button class="btn ghost" data-act="giveup">Show me</button>`;
    } else {
      h += `<div class="fb ${q.ok ? 'ok' : 'no'}">${q.ok ? '✓ Right!' : 'Here is the answer:'}</div>`;
      h += `<div class="readbox"><b class="extitle">${esc(e.t)}</b><p>${md(e.why)}</p></div>`;
      h += q.ok ? `<button class="btn main" data-act="next">Next</button>` : gradeHTML();
    }
  } else if (q.kind === 'move') {
    const e = q.e, black = e.fen.split(' ')[1] === 'b', [uci, san] = e.mv;
    const pos = (e.f.find(f => f[0] === 'Position') || ['', ''])[1];
    h += `<p class="qhint">${q.done ? (q.ok ? '✓ That is the move' : `The move was <b>${esc(san)}</b>`) : `Find the move from the lesson: tap a piece, then its square`}</p>`;
    h += boardHTML(e.fen, { opening: boardOptPart(lessonOf(q.id)), flip: boardFlipFor(lessonOf(q.id), black), tap: !q.done, sel: q.done ? null : q.sel, play: q.done ? uci : null, label: q.done ? `${black ? 'Black' : 'White'} played ${san}` : '', from: q.done ? uci.slice(0, 2) : null, to: q.done ? uci.slice(2, 4) : null, bad: q.badSq });
    h += `<details class="posd"><summary>Position in words</summary><p class="exf">${md(pos)}</p></details>`;
    if (!q.done) h += `<button class="btn ghost" data-act="giveup">I don't know, show me</button>`;
    else {
      h += `<div class="readbox"><b class="extitle">${esc(e.t)}</b>${exAnswer(e)}</div>`;
      h += q.ok ? `<button class="btn main" data-act="next">Next</button>` :
        `<div class="grades two"><button class="btn g1" data-grade="1">I missed it</button><button class="btn g3" data-grade="3">My move works too</button></div>`;
    }
  }
  return h;
}
function gradeHTML() {
  return `<p class="qhint center">How well did you remember it?</p><div class="grades">
    <button class="btn g1" data-grade="1">Forgot<small>again soon</small></button><button class="btn g3" data-grade="3">Hard</button>
    <button class="btn g4" data-grade="4">Good</button><button class="btn g5" data-grade="5">Easy</button></div>`;
}
/* returns a grade when the question is finished, else null */
function qClick(t) {
  const q = Q; if (!q) return null;
  const o = t.closest('[data-opt]');
  if (o && !q.done) { q.pick = q.opts[+o.dataset.opt]; q.ok = q.pick === q.ans; q.done = true; return 'shown'; }
  const a = t.closest('[data-act]');
  if (a) {
    if (a.dataset.act === 'show') { q.done = true; return 'shown'; }
    if (a.dataset.act === 'giveup') {
      if (q.kind === 'do') {
        const e = q.e; q.sel = null;
        if (e.kind === 'tap') q.good = e.ans.length <= 12 ? e.ans.slice() : [];
        else if (e.kind === 'tapset') q.good = [...new Set([...(q.got || []), ...e.ans])];
        else q.good = [e.ans[0].slice(2, 4)];
      }
      q.done = true; q.ok = false; return 'shown';
    }
    if (a.dataset.act === 'next' && q.done) return q.ok ? 4 : 1;
  }
  const g = t.closest('[data-grade]'); if (g && q.done) return +g.dataset.grade;
  const sq = t.closest('[data-sq]');
  if (sq && q.kind === 'do' && !q.done) {
    const e = q.e, s = sq.dataset.sq;
    if (e.kind === 'tap') {
      if (e.ans.includes(s)) { q.ok = true; q.done = true; q.good = [s]; q.bad = null; }
      else { q.bad = s; q.tries = (q.tries || 0) + 1; }
      return 'shown';
    }
    if (e.kind === 'tapset') {
      if (e.ans.includes(s)) {
        q.got = q.got || [];
        if (!q.got.includes(s)) { q.got.push(s); if (q.got.length === e.ans.length) { q.ok = true; q.done = true; q.good = e.ans.slice(); } }
        q.bad = null;
      } else { q.bad = s; q.tries = (q.tries || 0) + 1; }
      return 'shown';
    }
    if (e.kind === 'move') {
      const B = fenBoard(e.fen), white = e.fen.split(' ')[1] !== 'b', mine = p => p && (p === p.toUpperCase()) === white;
      if (!q.sel) { if (mine(B[s])) { q.sel = s; q.bad = null; } else { q.bad = s; q.tries = (q.tries || 0) + 1; } return 'shown'; }
      if (s === q.sel) { q.sel = null; return 'shown'; }
      if (mine(B[s])) { q.sel = s; q.bad = null; return 'shown'; }
      const u = q.sel + s;
      if (e.ans.some(x => x.slice(0, 4) === u)) { q.ok = true; q.done = true; q.sel = null; q.good = [s]; q.bad = null; }
      else { q.bad = s; q.tries = (q.tries || 0) + 1; q.sel = null; }
      return 'shown';
    }
  }
  if (sq && q.kind === 'move' && !q.done) {
    const s = sq.dataset.sq, B = fenBoard(q.e.fen), white = q.e.fen.split(' ')[1] === 'w';
    const mine = p => p && (p === p.toUpperCase()) === white;
    if (!q.sel) { if (mine(B[s])) q.sel = s; return 'shown'; }
    if (s === q.sel) { q.sel = null; return 'shown'; }
    if (mine(B[s])) { q.sel = s; return 'shown'; }
    const want = q.e.mv[0];
    if (q.sel + s === want.slice(0, 4)) { q.ok = true; q.done = true; }
    else { q.ok = false; q.done = true; q.badSq = s; }
    return 'shown';
  }
  return null;
}

/* ================= STUDY a lesson ================= */
let ST = null;
const singlePoint = d => d.secs.length === 1 && d.secs[0].items.length === 1 && d.secs[0].items[0].k === 'pt';
function buildSteps(d, U) {
  const steps = [], walk = Array.isArray(d.walk) ? orderedWalk(U, d.walk) : [];
  const one = singlePoint(d), exs = orderedEx(U, d.ex);
  const addSec = (s, si) => {
    if (!one && !midPart(U)) steps.push({ t: 'sec', si });   // middlegame lessons: no section title slides
    orderedItems(U, s.items).forEach(it => {
      if (it.k === 'pt') {
        (it.bds || []).forEach((_, i) => steps.push({ t: 'bd', id: it.id, i }));
        if (!(midPart(U) && (it.bds || []).length)) it.ch.forEach((_, c) => steps.push({ t: 'read', id: it.id, c }));   // middlegame lessons: the board explains the point, the text stays in the notes
      }
      else if (it.k === 'gl') steps.push({ t: 'term', id: it.id });
      else if (it.k === 'para') steps.push({ t: 'para', x: it.x, si });
    });
  };
  if (walk.length) {
    walk.forEach((_, i) => steps.push({ t: 'walk', i }));
    if (d.tw) {
      steps.push({ t: 'intro' });
      d.secs.forEach((s, si) => addSec(s, si));
    }
  }
  else {
    if (!midPart(U)) steps.push({ t: 'intro' });     // middlegame lessons start straight on the first board
    d.secs.forEach((s, si) => addSec(s, si));
  }
  if ((d.ex.length || d.refs.length) && !midPart(U)) steps.push({ t: 'exhead' });
  const refsAfter = {}; d.refs.forEach(r => { (refsAfter[r.after || ''] = refsAfter[r.after || ''] || []).push(r); });
  (refsAfter[''] || []).forEach(r => steps.push({ t: 'ref', r }));
  exs.forEach(e => { steps.push({ t: 'ex', id: e.id }); (refsAfter[e.id] || []).forEach(r => steps.push({ t: 'ref', r })); });
  if (d.quiz && d.quiz.length) { steps.push({ t: 'quizhead' }); d.quiz.forEach((_, qi) => steps.push({ t: 'quiz', qi })); steps.push({ t: 'quizdone' }); }
  steps.push({ t: 'done' });
  return steps;
}
function startStudy(U) {
  return loadLesson(U).then(d => {
    const L = LS(U), steps = buildSteps(d, U);
    let i = Math.min(L.pos || 0, steps.length - 1);
    /* resume at the start of the current block (section, examples, repeat or example); a board walkthrough resumes on its slide */
    if (!Array.isArray(d.walk) || !d.walk.length) while (i > 0 && !['sec', 'bd', 'exhead', 'ex', 'ref', 'quizhead'].includes(steps[i].t)) i--;
    ST = { U, d, steps, i, missed: new Set(L.missed || []), quiz: null, qz: { cur: null, res: [], correct: 0 } };
    renderLearn();
  });
}
const openInfo = () => (openPart(ST.U) && window.LearnOrder ? LearnOrder.info(ST.U, U => esc(LearnOrder.name(META[U].title))) : '');
function studyStepHTML() {
  const { d, steps, i } = ST, s = steps[i];
  const pct = Math.round(100 * i / (steps.length - 1));
  let h = `<div class="sbar"><button class="iconbtn" data-act="exit" aria-label="Close lesson">✕</button><div class="bar lb"><i style="width:${pct}%"></i></div><span class="muted">${pct}%</span></div>`;
  if (openPart(ST.U)) h += openingBar();
  else if (midPart(ST.U)) h += midBar();
  h += `<section class="scard">`;
  if (s.t === 'walk') {
    const wl = orderedWalk(ST.U, d.walk), w = wl[s.i], n = wl.length, ex = d.ex.length + d.refs.length + (d.quiz ? d.quiz.length : 0);
    const step = `<span class="eyebrow green">${esc(d.title)}</span><p class="muted wkcnt">Step ${s.i + 1} of ${n}${d.ex.length || d.quiz ? ` · then ${d.ex.length} example${d.ex.length === 1 ? '' : 's'}${d.quiz && d.quiz.length ? ` and a ${d.quiz.length}-question quiz` : ''}` : ''}</p>`;
    const nav = `<div class="snav"><button class="btn ghost" data-act="back" ${s.i === 0 ? 'disabled' : ''}>Back</button><button class="btn main" data-act="fwd">Next</button></div>`;
    if (w.notes) {
      h += `${step}<h2 class="stitle">${esc(w.h)}</h2><div class="wknotes">${mdPoint(w.notes)}</div>${nav}${i ? '' : openInfo()}`;
      return h + '</section>';
    }
    h += `${step}${walkBoard(w, openFlip(ST.U), boardOptPart(ST.U))}
      <div class="wktext"><h2 class="stitle">${esc(w.h)}</h2>${w.anim && w.anim.manual ? '<p class="plead"><b class="pstep"></b></p>' : ''}</div>
      ${nav}${i ? '' : openInfo()}`;
    return h + '</section>';
  } else if (s.t === 'intro') {
    const m = META[ST.U];
    h += `<span class="eyebrow green">Part ${m.part}</span><h2 class="stitle">${esc(d.title)}</h2>
      <p class="muted">${m.pts} point${m.pts === 1 ? '' : 's'} to remember${m.ex ? `, ${m.ex} example${m.ex === 1 ? '' : 's'} on the board. Read each small step, then study the example${m.ex === 1 ? '' : 's'}.` : '. Read each small step.'} Everything goes into your revision.</p>${i ? '' : openInfo()}
`;
  } else if (s.t === 'sec') {
    const sec = d.secs[s.si];
    h += `<span class="eyebrow green">Section ${s.si + 1} of ${d.secs.length}</span><h2 class="stitle">${md(sec.h)}</h2><p class="muted">${sec.items.filter(x => x.k === 'pt').length || sec.items.filter(x => x.k === 'gl').length} ${sec.items.some(x => x.k === 'gl') ? 'terms' : 'points'} in this section.</p>`;
  } else if (s.t === 'bd') {
    const ref = ITEM[s.id], it = ref.it, sec = d.secs[ref.si], bds = it.bds || [], mid = midPart(ST.U);
    const st = Object.assign({}, bds[s.i], { anim: mid ? bds[s.i].anim : null, cap: mid ? '' : bds[s.i].h });
    const lines = String(it.x || '').split('\n');
    /* middlegame lessons read like the basic course: the board, what it shows, then the theory of the point */
    const under = mid ? `<div class="wktext"><p class="plead"><b class="pstep">${md(st.h)}</b></p></div>${lines.length > 1 ? `<div class="readbox">${mdPoint(lines.slice(1).join('\n'))}</div>` : ''}`
      : `<div class="readbox"><p class="plead">${md(st.h)}</p></div>`;
    h += `<span class="eyebrow green">${md(sec.h)}</span><div class="pnum">Point ${it.n}${bds.length > 1 ? ` <small>· board ${s.i + 1} of ${bds.length}</small>` : ''}</div>${mid ? `<h2 class="stitle">${md(lines[0])}</h2>` : ''}${walkBoard(st, openFlip(ST.U), boardOptPart(ST.U))}${under}`;
  } else if (s.t === 'read') {
    const it = ITEM[s.id].it, sec = d.secs[ITEM[s.id].si];
    const oi = openPart(ST.U) && openColor !== 'all' ? orderedItems(ST.U, sec.items).findIndex(x => x.id === it.id) : -1;
    const pno = oi >= 0 ? oi + 1 : it.n;
    h += `<span class="eyebrow green">${md(sec.h)}</span><div class="pnum">Point ${pno}${it.ch.length > 1 ? ` <small>· part ${s.c + 1} of ${it.ch.length}</small>` : ''}</div>
      <div class="readbox big">${s.c && it.x.includes('\n') ? `<p class="plead cont">${md(it.x.split('\n')[0])}</p>` : ''}${mdPoint(chunkText(it, s.c))}</div>`;
  } else if (s.t === 'term') {
    const it = ITEM[s.id].it;
    h += `<span class="eyebrow green">Term ${it.n} of 155</span><h2 class="stitle">${esc(it.term)}</h2>${it.alts ? `<p class="muted">Also written: ${esc(it.alts)}</p>` : ''}<div class="readbox big">${esc(it.def)}</div>`;
  } else if (s.t === 'para') {
    h += `<div class="readbox">${md(s.x)}</div>`;
  } else if (s.t === 'exhead') {
    const practical = d.ex.length && d.ex.every(e => e.kind);
    h += practical ? `<span class="eyebrow green">Practice</span><h2 class="stitle">Now on the board</h2><p class="muted">${d.ex.length} practice task${d.ex.length === 1 ? '' : 's'}. Do each one on the board: tap the square or move the piece. If you are stuck, use "Show me".</p><div class="snav exskip"><button class="btn ghost" data-act="skip">Skip practice</button></div>`
      : `<span class="eyebrow green">Examples</span><h2 class="stitle">Now on the board</h2><p class="muted">${d.ex.length} example${d.ex.length === 1 ? '' : 's'}. Try to find the move first; then read the line and the idea.${d.refs.length ? ` ${d.refs.length} more examples are repeats from other lessons, shown again here.` : ''}</p>`;
  } else if (s.t === 'ex') {
    if (!ST.exQ || ST.exQ.id !== s.id) { ST.exQ = makeQ(s.id, 0, 'study'); }
    Q = ST.exQ;
    const e = ITEM[s.id].ex;
    const exOrder = openPart(ST.U) && openColor !== 'all' ? orderedEx(ST.U, d.ex).findIndex(x => x.id === e.id) : -1;
    const eno = exOrder >= 0 ? exOrder + 1 : e.n;
    h += `<span class="eyebrow green">${e.kind ? 'Practice' : 'Example'} ${esc(eno)} of ${d.ex.length}</span>` + qHTML(Q).replace(/<div class="qctx">.*?<\/div>/, '');
    if (Q.kind === 'recall' && Q.done) h = h.replace(gradeHTML(), `<button class="btn main" data-act="next">Next</button>`);
    if (Q.kind === 'do' && Q.done && !Q.ok) h = h.replace(gradeHTML(), `<button class="btn main" data-act="next">Next</button>`);
    if (Q.kind === 'move' && Q.done && !Q.ok) h = h.replace(/<div class="grades two">[\s\S]*?<\/div>/, `<button class="btn main" data-act="next">Next</button>`);
    if (e.kind && !Q.done) h += `<div class="snav exskip"><button class="btn ghost" data-act="skip">Skip task</button></div>`;
    return h + '</section>';
  } else if (s.t === 'ref') {
    const r = s.r, e = r.copy;
    h += `<span class="eyebrow green">Seen before</span><p class="muted">${esc(SEEN_BEFORE)}</p>${exBoard(e, ST.U)}<div class="readbox"><b class="extitle">${esc(e.t)}</b>${exFields(e, [])}${calcBtn(e)}</div>`;
  } else if (s.t === 'quizhead') {
    h += `<span class="eyebrow green">Quiz</span><h2 class="stitle">Check your understanding</h2><p class="muted">${d.quiz.length} quick question${d.quiz.length === 1 ? '' : 's'} on this lesson. Answer them all. You need ${PASS_PCT}% to pass: ★ pass, ★★ 80%+, ★★★ 100%. You can read the theory again any time from the lesson page.</p>`;
  } else if (s.t === 'quiz') {
    const z = ST.qz, q = d.quiz[s.qi];
    if (!z.cur || z.cur.qi !== s.qi) z.cur = { qi: s.qi, pick: null, done: false, ok: false };
    const cur = z.cur;
    h += `<span class="eyebrow green">Quiz · question ${s.qi + 1} of ${d.quiz.length}</span><h2 class="stitle">${esc(q.q)}</h2><div class="opts">${q.opts.map((o, oi) => {
      let cls = 'opt'; if (cur.done) { if (oi === q.a) cls += ' right'; else if (oi === cur.pick) cls += ' wrong'; }
      return `<button class="${cls}" data-qzopt="${oi}" ${cur.done ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div>`;
    if (cur.done) {
      h += `<div class="fb ${cur.ok ? 'ok' : 'no'}">${cur.ok ? '✓ Right!' : '✗ Not quite. The answer is: ' + esc(q.opts[q.a])}</div><div class="readbox">${esc(q.why)}</div><button class="btn main" data-act="next">${s.qi === d.quiz.length - 1 ? 'See my score' : 'Next question'}</button>`;
    }
    return h + '</section>';
  } else if (s.t === 'quizdone') {
    const z = ST.qz, pct = Math.round(100 * z.correct / d.quiz.length), ok = pct >= PASS_PCT, st = pct >= 100 ? 3 : pct >= 80 ? 2 : 1;
    h += `<span class="eyebrow green">Quiz result</span><div class="donebig">${ok ? '🎉' : '💪'}</div><h2 class="stitle center">${ok ? 'Quiz passed!' : 'Almost there'}</h2><p class="center">You got <b>${z.correct} of ${d.quiz.length}</b> right (${pct}%).</p>`;
    if (ok) h += `<p class="center pstars big">${[1, 2, 3].map(j => `<i class="${j <= st ? 'on' : ''}">★</i>`).join('')}</p><p class="center muted">${st === 3 ? 'Perfect score: three stars!' : st === 2 ? 'Two stars. Get 100% for three stars.' : 'One star. Get 80% for two stars and 100% for three.'}</p><div class="snav"><a class="btn ghost" href="#learn/${ST.U}/read">Read the theory</a><button class="btn main" data-act="fwd">Finish lesson</button></div>`;
    else h += `<p class="center muted">You need ${PASS_PCT}% to pass the lesson. Review the theory, then try the quiz again.</p><div class="snav"><a class="btn ghost" href="#learn/${ST.U}/read">Read the theory again</a><button class="btn main" data-act="qretry">Try the quiz again</button></div>`;
    return h + '</section>';
  } else if (s.t === 'done') {
    const nc = cardCount(ST.U), nu = beside(ST.U, 1), basicsEnd = META[ST.U].part === 1 && nu && META[nu].part !== 1;
    h += `<div class="donebig">🏆</div><h2 class="stitle center">Lesson passed!</h2><p class="center muted">${nc === 1 ? 'This card is now in your revision. It comes back tomorrow, then after 3 days, then later and later.' : `All ${nc} cards from this lesson are now in your revision. They come back tomorrow, then after 3 days, then later and later.`}</p>
      <button class="btn ghost wide" data-practise="${ST.U}">🎯 Practise this idea with puzzles</button>
      <div class="snav"><button class="btn ghost" data-act="exit">Back to the course</button>${nu ? `<a class="btn main" href="#learn/${nu}/study">Next lesson →</a>` : '<span></span>'}</div>${basicsEnd ? `<p class="center">Basics finished! Next is <b>${esc(META[nu].partTitle)}</b>. Openings are optional: learn one or two now, later, or none.</p><a class="btn ghost wide" href="#learn" onclick="showOpenings()">♞ Choose an opening</a>` : ''}`;
    return h + '</section>';
  }
  h += `<div class="snav">${i > 0 ? '<button class="btn ghost" data-act="back">Back</button>' : '<span></span>'}<button class="btn main" data-act="fwd">${s.t === 'intro' ? 'Start' : 'Next'}</button></div>`;
  return h + '</section>';
}
function studyClick(t) {
  const a = t.closest('[data-act]'), act = a && a.dataset.act;
  if (act === 'exit') { const U = ST.U; saveStudyPos(); ST = null; Q = null; location.hash = '#learn/' + U; return true; }
  const s = ST.steps[ST.i];
  const zo = t.closest('[data-qzopt]');
  if (zo && s.t === 'quiz') {
    const q = ST.d.quiz[s.qi], z = ST.qz, cur = z.cur;
    if (cur && !cur.done) {
      cur.pick = +zo.dataset.qzopt; cur.done = true; cur.ok = cur.pick === q.a;
      z.res[s.qi] = { ok: cur.ok }; z.correct = z.res.filter(x => x && x.ok).length;
      addXP(cur.ok ? 2 : 0); renderLearn();
    }
    return true;
  }
  if (act === 'qretry') { ST.qz = { cur: null, res: [], correct: 0 }; ST.i = ST.steps.findIndex(x => x.t === 'quizhead'); renderLearn(); scrollTo(0, 0); return true; }
  if (act === 'next' && (s.t === 'quiz' || s.t === 'quizdone')) { nextStep(); scrollTo(0, 0); return true; }
  if (act === 'skip') {
    if (s.t === 'exhead') {
      const qi = ST.steps.findIndex(x => x.t === 'quizhead'), di = ST.steps.findIndex(x => x.t === 'done');
      ST.i = Math.max(0, qi >= 0 ? qi - 1 : di >= 0 ? di - 1 : ST.i);
    } else { ST.exQ = null; Q = null; }
    nextStep(); return true;
  }
  if (s.t === 'ex') {
    const r = qClick(t); if (r == null) return false;
    if (r === 'shown') { if (Q.done) addXP(Q.ok ? 2 : 0); renderLearn(); return true; }
    ST.exQ = null; Q = null; nextStep(); return true;
  }
  if (act === 'fwd') { nextStep(); return true; }
  if (act === 'back') { ST.i = Math.max(0, ST.i - 1); renderLearn(); return true; }
  return false;
}
function nextStep() { ST.i = Math.min(ST.steps.length - 1, ST.i + 1); if (ST.steps[ST.i].t === 'done' && !passed(ST.U)) { passLesson(); scrollTo(0, 0); return; } saveStudyPos(); renderLearn(); scrollTo(0, 0); }
function saveStudyPos() { if (!ST) return; const L = LS(ST.U); if (!L.pass) { L.pos = ST.i; L.missed = [...ST.missed]; } save(); }
function passLesson() {
  const U = ST.U, d = ST.d, L = LS(U);
  d.secs.forEach(s => s.items.forEach(it => { if (it.id) srsIntroduce(it.id, ST.missed.has(it.id)); }));
  d.ex.forEach(e => srsIntroduce(e.id, false));
  saveSrs();
  const first = !L.pass;
  if (d.quiz && d.quiz.length) L.quiz = ST.qz && ST.qz.res.length ? Math.round(100 * ST.qz.correct / d.quiz.length) : 0;
  L.pass = L.pass || today(); delete L.pos; delete L.missed; L.stars = Math.max(1, starsOf(U));
  if (first) { addXP(30); P.lstat = P.lstat || {}; }
  checkBadges(); save();
  ST.i = ST.steps.length - 1; Q = null; ST.test = null;
  renderLearn();
}

/* ================= REVISION rounds ================= */
let RV = null;
function interleave(ids) {
  const by = {}; ids.forEach(id => { const U = lessonOf(id); (by[U] = by[U] || []).push(id); });
  const groups = shuffle(Object.values(by).map(g => g.sort((a, b) => (S.it[a] || [0])[0] - (S.it[b] || [0])[0])));
  const out = []; let k = 0;
  while (out.length < ids.length) { groups.forEach(g => { if (g[k]) out.push(g[k]); }); k++; }
  return out;
}
function startReview(kind, U) {
  let ids = kind === 'due' ? dueIds() : kind === 'weak' ? weakIds() : Object.keys(S.it).filter(k => lessonOf(k) === U);
  if (!ids.length) { toast('Nothing to revise right now'); return; }
  ids = kind === 'lesson' ? shuffle(ids) : interleave(ids);
  const size = S.opt.round || 20, batch = ids.slice(0, size);
  RV = { kind, U, q: batch, n: batch.length, right: 0, wrong: 0, left: ids.length - batch.length, again: new Set(), loading: true };
  location.hash = '#learn/review';
  Promise.all([...new Set(batch.map(lessonOf).concat(['U001']))].map(loadLesson)).then(() => {
    RV.q = RV.q.filter(id => ITEM[id]); RV.n = RV.q.length; RV.loading = false; renderLearn();
  }).catch(() => { RV.loading = false; RV.err = true; renderLearn(); });
}
function reviewHTML() {
  const z = RV;
  let h = `<div class="sbar"><button class="iconbtn" data-act="rexit" aria-label="Stop revision">✕</button><div class="bar lb or"><i style="width:${z.n ? Math.round(100 * (z.n - z.q.length) / z.n) : 0}%"></i></div><span class="muted">${z.n - z.q.length}/${z.n}</span></div><section class="scard">`;
  if (z.loading) return h + `<p class="muted center">Loading cards…</p></section>`;
  if (z.err) return h + `<p class="center">Could not load the lessons. Check the internet once, then try again.</p><button class="btn main" data-act="rexit">Back</button></section>`;
  if (!z.q.length) {
    const more = z.kind === 'due' ? dueIds().length : z.kind === 'weak' ? weakIds().length : 0;
    h += `<div class="donebig">${z.wrong ? '💪' : '🌟'}</div><h2 class="stitle center">Round done</h2>
      <p class="center">${z.right} right first time · ${z.wrong} to practise again</p>
      <p class="center muted">${more ? `${more} more cards are due.` : z.kind === 'due' ? `All revision done for today. Tomorrow: ${dueTomorrow()} cards.` : ''}</p>
      ${more ? `<button class="btn main" data-review="${z.kind}">Next round</button>` : ''}<button class="btn ghost" data-act="rexit">Back to the course</button>`;
    return h + '</section>';
  }
  const id = z.q[0];
  if (!Q || Q.id !== id || Q.mode !== 'rev') { const r = S.it[id]; Q = makeQ(id, r ? r[5] : 0, z.kind === 'lesson' ? 'study' : 'rev'); Q.mode = 'rev'; }
  h += `<span class="eyebrow orange">${z.kind === 'due' ? "Today's revision" : z.kind === 'weak' ? 'Weak points' : 'Lesson revision'} · ${MASTERY[mastery(id)]}</span>` + qHTML(Q);
  return h + '</section>';
}
function reviewClick(t) {
  const a = t.closest('[data-act]');
  if (a && a.dataset.act === 'rexit') { RV = null; Q = null; location.hash = '#learn'; return true; }
  if (!RV || !RV.q.length) return false;
  const r = qClick(t); if (r == null) return false;
  if (r === 'shown') { renderLearn(); return true; }
  const id = RV.q.shift(), firstTime = !RV.again.has(id);
  if (firstTime) {
    if (RV.kind !== 'lesson' || r < 3) srsGrade(id, r);
    if (r >= 3) { RV.right++; addXP(2); } else RV.wrong++;
  }
  if (r < 3) { RV.again.add(id); RV.q.splice(Math.min(RV.q.length, 3 + Math.floor(Math.random() * 3)), 0, id); }
  Q = null;
  if (!RV.q.length) { addXP(5); P.badges && checkBadges(); save(); }
  refreshStars(lessonOf(id));
  renderLearn(); scrollTo(0, 0);
  return true;
}
function refreshStars(U) { if (passed(U)) { LS(U).stars = starsOf(U); save(); } }

/* ================= pages ================= */
let learnPart = null, learnSection = null, learnPartList = [], learnListOpen = false;
let popDismissed = null, lastPopLesson = null;
/* Opening Phase view: selected color's plans/moves come first, and the chosen side sits at the bottom */
let openColor = 'all', boardView = 'white', boardTextOpacity = 75, boardTextLast = 75;
try { const o = JSON.parse(localStorage.getItem('chesscourse.opening.v1') || 'null'); if (o) { if (['all', 'white', 'black'].includes(o.color)) openColor = o.color; if (['white', 'black'].includes(o.board)) boardView = o.board; if (o.text === 'off') boardTextOpacity = 0; else if (typeof o.opacity === 'number' && isFinite(o.opacity)) boardTextOpacity = Math.max(0, Math.min(100, o.opacity)); if (typeof o.last === 'number' && isFinite(o.last) && o.last > 0) boardTextLast = Math.max(1, Math.min(100, o.last)); } } catch (e) { /* default */ }
function saveOpeningPrefs() { try { localStorage.setItem('chesscourse.opening.v1', JSON.stringify({ color: openColor, board: boardView, opacity: boardTextOpacity, last: boardTextLast })); } catch (e) { /* storage full */ } }
const openFlip = U => boardOptPart(U) ? boardView === 'black' : undefined;
const boardFlipFor = (U, def) => boardOptPart(U) ? boardView === 'black' : !!def;
/* Walkthrough slides always follow the legal move order (White, Black, White, Black), so each move
   plays one at a time on the board. In Black view the board flips; Black's move slides keep
   Black notation (for example "1... e5") from the course data. */
function orderedWalk(U, list) { return list; }
function openingItemRank(it, color) {
  const h = String(it.x || '').split('\n')[0].toLowerCase();
  const wp = /white['’]s plan/.test(h) || /^if white\b/.test(h);
  const bp = /black['’]s plan/.test(h) || /^if black\b/.test(h);
  if (color === 'white') return wp && !bp ? 0 : bp && !wp ? 2 : 1;
  if (color === 'black') return bp && !wp ? 0 : wp && !bp ? 2 : 1;
  return 1;
}
function orderedItems(U, items) {
  if (!openPart(U) || openColor === 'all') return items;
  return items.map((it, i) => ({ it, i, r: it.k === 'pt' ? openingItemRank(it, openColor) : 1 }))
    .sort((a, b) => a.r - b.r || a.i - b.i).map(x => x.it);
}
function orderedEx(U, exs) {
  if (!openPart(U) || openColor === 'all') return exs;
  const side = e => { if (!e.fen) return null; return e.fen.split(' ')[1] === 'b' ? 'black' : 'white'; };
  return exs.map((e, i) => ({ e, i, r: side(e) === openColor ? 0 : 1 })).sort((a, b) => a.r - b.r || a.i - b.i).map(x => x.e);
}
function openingBar() {
  return `<div class="opbar" role="group" aria-label="Opening Phase filter and board view">
    <div class="opseg"><span class="oplab">Plans &amp; moves first</span>${[['all', 'All'], ['white', '♔ White'], ['black', '♚ Black']].map(([v, l]) => `<button type="button" class="${openColor === v ? 'on' : ''}" data-ofilter="${v}" aria-pressed="${openColor === v}">${l}</button>`).join('')}</div>
    <div class="opright">
      <button type="button" class="opflip${boardView === 'black' ? ' on' : ''}" data-oflip aria-pressed="${boardView === 'black'}">⇅ Flip board · ${boardView === 'black' ? 'Black' : 'White'} bottom</button>
      <div class="opopac"><label for="opacRange">Board text</label><input type="range" id="opacRange" min="0" max="100" step="5" value="${boardTextOpacity}" data-otextop aria-label="Green board text opacity"><span id="opacVal">${boardTextOpacity}%</span></div>
    </div>
  </div>`;
}
function midBar() {
  return `<div class="opbar" role="group" aria-label="Board view">
    <div class="opright">
      <button type="button" class="opflip${boardView === 'black' ? ' on' : ''}" data-oflip aria-pressed="${boardView === 'black'}">⇅ Flip board · ${boardView === 'black' ? 'Black' : 'White'} bottom</button>
      <div class="opopac"><label for="opacRange">Board text</label><input type="range" id="opacRange" min="0" max="100" step="5" value="${boardTextOpacity}" data-otextop aria-label="Board text opacity"><span id="opacVal">${boardTextOpacity}%</span></div>
    </div>
  </div>`;
}
const curWalkHeading = () => (ST && ST.steps[ST.i] && ST.steps[ST.i].t === 'walk' && Array.isArray(ST.d.walk)) ? (((orderedWalk(ST.U, ST.d.walk) || [])[ST.i] || {}).h || '') : null;
function rebuildStudyOrder(walkH) {
  if (!ST) return;
  const cur = ST.steps[ST.i], steps = buildSteps(ST.d, ST.U);
  const wl = Array.isArray(ST.d.walk) ? orderedWalk(ST.U, ST.d.walk) : [];
  const key = s => (s.t === 'read' || s.t === 'ex') ? s.t + ':' + s.id : s.t === 'bd' ? 'bd:' + s.id + ':' + s.i : s.t === 'quiz' ? 'quiz:' + s.qi : s.t;
  const k = cur ? key(cur) : '';
  const j = !cur ? -1 : cur.t === 'walk' ? steps.findIndex(x => x.t === 'walk' && ((wl[x.i] && wl[x.i].h) || '') === (walkH || '')) : steps.findIndex(x => key(x) === k);
  ST.steps = steps; ST.i = j >= 0 ? j : Math.min(ST.i, steps.length - 1); Q = null; ST.exQ = null;
}
/* Learn page with the opening phase chosen */
function showOpenings() { ST = null; Q = null; learnSection = 'opening'; learnPart = 2; }
let moreOpen = false;
function moreCourses(on) { moreOpen = on; }
/* "You are -3 in material" in words a new player knows; the numbers in the lesson files stay as they are */
function plainMaterial(t) {
  const pts = n => `${n} point${n === 1 ? '' : 's'}`, like = { 1: 'a pawn', 2: 'two pawns', 3: 'a knight or a bishop', 5: 'a rook', 9: 'a queen' };
  const side = n => (n ? `${pts(Math.abs(n))} ${n < 0 ? 'behind' : 'ahead'}` : 'level');
  return String(t || '')
    .replace(/You are ([+-]\d+) in material\./g, (m, n) => `You are ${side(+n)} in material${like[Math.abs(n)] ? `, as much as ${like[Math.abs(n)]}` : ''}.`)
    .replace(/Material went from ([+-]\d+) to ([+-]\d+) for you \(look for a take-back\)\./g, (m, a, b) => `Material: you were ${side(+a)}, now you are ${side(+b)}. Check if he can take back.`);
}
function learnHome() {
  const cur = curLesson(), cs = courseStats(), due = dueIds().length, weak = weakIds().length;
  if (!IDX.parts.length) return emptyCard('📚', 'No lessons yet', 'This course is empty. Add your parts and lessons to course/index.json.');
  const curI = cur ? META[cur].k : MAIN.length;
  const gloss = learnPart === 'glossary';
  const basicsPart = IDX.parts.find(p => p.n === 1) || IDX.parts[0];
  const openingParts = IDX.parts.filter(p => p.n >= 2 && p.n <= 5);
  const middleParts = IDX.parts.filter(p => p.n >= 6 && p.n < 15);
  const endParts = IDX.parts.filter(p => p.n >= 15);
  const curPart = cur ? META[cur].part : (basicsPart ? basicsPart.n : 1);
  let part = gloss ? null : (typeof learnPart === 'number' && IDX.parts.some(p => p.n === learnPart) ? learnPart : curPart);
  const section = gloss ? 'basics' : (learnSection === 'basics' ? 'basics' : learnSection === 'opening' ? 'opening' : learnSection === 'middlegame' ? 'middlegame' : learnSection === 'endgame' ? 'endgame' : (part >= 15 ? 'endgame' : part >= 6 ? 'middlegame' : (part >= 2 && part <= 5 ? 'opening' : 'basics')));
  if (section === 'basics' && !gloss) part = basicsPart.n;
  if (section === 'opening' && !(part >= 2 && part <= 5)) part = openingParts.length ? openingParts[0].n : null;
  if (section === 'middlegame' && !(part >= 6 && part < 15)) part = middleParts.length ? middleParts[0].n : null;
  if (section === 'endgame' && !(part >= 15)) part = endParts.length ? endParts[0].n : null;
  const passedIn = p => p.lessons.filter(l => passed(l.id)).length;
  const pct = Math.round(100 * cs.pass / cs.total);
  const rev = `<section class="feat rev"><div class="frow"><div><b>🔁 Today's revision</b><small>${due ? `${due} cards due, mixed from all your lessons` : cs.cards ? `All done for today. Tomorrow: ${dueTomorrow()} cards.` : 'Pass your first lesson and its points start coming back here.'}</small></div><span class="fnum">${due}</span></div>
    ${due ? `<button class="btn light" data-review="due">Start revision</button>` : ''}${weak ? `<button class="btn light2" data-review="weak">Weak points (${weak})</button>` : ''}</section>`;
  let h = '';
  if (cur) {
    const L = P.learn[cur] || {}, m = META[cur];
    h += `<section class="lnow"><div class="lnow-top"><span class="lnum">${curI + 1}</span><div style="min-width:0"><small class="muted">Lesson ${curI + 1} / ${cs.total} · Part ${m.part}</small><b>${esc(m.title)}</b></div></div>
      <div class="pct"><div class="bar"><i style="width:${pct}%"></i></div><b>${pct}%</b></div><span class="ptext">${cs.pass}/${cs.total} lessons passed · ${fmt(cs.solid)} cards solid</span>
      <button class="btn main wide" data-study="${cur}">${L.pos ? 'Continue lesson' : 'Start lesson'}</button>${L.pos ? `<button class="btn ghost wide" data-restart="${cur}">Restart lesson</button>` : ''}</section>`;
  } else h += `<section class="lnow"><b>🎉 Main course finished!</b><span class="ptext">The openings are open for you whenever you like. Keep the daily revision going so nothing is forgotten.</span></section>`;
  h += rev;
  if (section !== 'opening' && window.Trainer) h += Trainer.card(false);
  const more = [window.AdamCourse, window.BurgerCourse, window.CalcCourse].filter(Boolean).map(c => c.card()).join('');
  if (more) h += `<details class="card morec"${moreOpen ? ' open' : ''} ontoggle="moreCourses(this.open)"><summary><b>More courses</b><small>Learn like Adam, Burger Technique, How to Calculate</small></summary><div class="morel">${more}</div></details>`;
  const openTotal = openingParts.reduce((n, p) => n + p.lessons.length, 0);
  const openPassed = openingParts.reduce((n, p) => n + passedIn(p), 0);
  const midTotal = middleParts.reduce((n, p) => n + p.lessons.length, 0);
  const midPassed = middleParts.reduce((n, p) => n + passedIn(p), 0);
  h += `<div class="sects" role="tablist" aria-label="Course sections">
    <button role="tab" class="${section === 'basics' ? 'on' : ''}" aria-selected="${section === 'basics'}" data-section="basics"><b>♟ Basics of Chess</b><small>${passedIn(basicsPart)}/${basicsPart.lessons.length} lessons</small></button>
    ${openingParts.length ? `<button role="tab" class="${section === 'opening' ? 'on' : ''}" aria-selected="${section === 'opening'}" data-section="opening"><b>♞ Opening Phase</b><small>Optional · ${openPassed}/${openTotal}</small></button>` : ''}
    <button role="tab" class="${section === 'middlegame' ? 'on' : ''}" aria-selected="${section === 'middlegame'}" data-section="middlegame"><b>♜ Middlegame Phase</b><small>${midPassed}/${midTotal} lessons</small></button>
    ${endParts.length ? `<button role="tab" class="${section === 'endgame' ? 'on' : ''}" aria-selected="${section === 'endgame'}" data-section="endgame"><b>♔ Endgame Phase</b><small>${endParts.reduce((n, p) => n + passedIn(p), 0)}/${endParts.reduce((n, p) => n + p.lessons.length, 0)} lessons</small></button>` : ''}
  </div>`;
  if (gloss) return h + glossaryHTML();
  if (section === 'opening' || (section === 'middlegame' && middleParts.length) || (section === 'endgame' && endParts.length)) {
    const secParts = section === 'opening' ? openingParts : section === 'endgame' ? endParts : middleParts;
    h += `<div class="parts" role="tablist" aria-label="${section === 'opening' ? 'Opening Phase' : section === 'endgame' ? 'Endgame Phase' : 'Middlegame Phase'} sections">
      ${secParts.map(p => {
      const ls = p.lessons, d = passedIn(p);
      return `<button role="tab" class="${p.n === part ? 'on' : ''}" aria-selected="${p.n === part}" data-part="${p.n}"><b>${esc(p.title)}</b><small>${d}/${ls.length}</small></button>`; }).join('')}</div>`;
    if (section === 'opening') {
      h += '<div class="opnote small">Openings are optional. They do not hold up the main course.</div>';
      if (window.LearnOrder) h += LearnOrder.card(U => esc(LearnOrder.name(META[U].title)), passed) + ((IDX.parts.find(p => p.n === part) || { lessons: [] }).lessons.some(l => LearnOrder.row(l.id)) ? LearnOrder.toggle() : '');
      if (window.Trainer) h += Trainer.card(true);
      if (window.Repertoire) h += Repertoire.card();
      h += openingBar();
      if (openColor !== 'all') h += `<div class="opnote muted small">${openColor === 'white' ? "White's plans and White-to-move tasks come first." : "Black's plans and Black-to-move tasks come first."} Board: ${boardView === 'black' ? 'Black' : 'White'} at bottom.</div>`;
    }
  }
  if (section === 'middlegame' && !middleParts.length) return h + emptyCard('♜', 'Middlegame Phase', 'New lessons for this phase will be added soon.');
  const P0 = IDX.parts.find(p => p.n === part);
  if (!P0 || !P0.lessons.length) return h + emptyCard('♟', 'No lessons yet', 'New lessons for this part will be added soon.');
  const first = META[P0.lessons[0].id].k;
  const rel = openPart(P0.lessons[0].id) ? -1 : curI - first;
  const always = part >= 2 && part <= 5;
  if (always) {
    learnPartList = window.LearnOrder ? LearnOrder.sort(P0.lessons) : P0.lessons;
    const rows = learnPartList.map(l => { const st = starsOf(l.id); return `<button class="lrow" type="button" data-level="${esc(l.id)}"><span class="lid">${esc(l.id)}</span><span class="lt">${esc(l.title)}${window.LearnOrder && !/V/.test(l.id) ? LearnOrder.tag(l.id) : ''}</span><span class="lst">${[1, 2, 3].map(j => `<i class="${j <= st ? 'on' : ''}">★</i>`).join('')}</span></button>`; }).join('');
    h += `<div class="ltools"><div class="lsearchwrap"><input class="linput" id="lsearch" type="search" placeholder="Search lessons in ${esc(P0.title)}…" aria-label="Search lessons in ${esc(P0.title)}" autocomplete="off" spellcheck="false"><div class="lsug" id="lsug" hidden></div></div><button class="btn ghost llistbtn" id="llistbtn" type="button" aria-expanded="${learnListOpen ? 'true' : 'false'}">${learnListOpen ? 'Hide list' : `List all (${P0.lessons.length})`}</button></div>` +
      (learnListOpen ? `<div class="llist" id="llist">${rows}</div>` : '');
  }
  const g = { ic: ['', '♟', '♚', '⚖️', '⚔️', '💥', '🚀', '🧮', '♞', '🧱', '🛡', '🗺', '🏁', '🧠', '♔', '♜', '♝', '🔁', '✅'][part] || '📘', title: `Part ${part}: ${P0.title}`, sub: `Lessons ${first + 1}-${first + P0.lessons.length}`, cls: ['', '', 'c2', 'c3', 'c4', 'c5', 'c6'][part % 7], levels: P0.lessons.map(l => ({ id: l.id, title: l.title })) };
  h += `<p class="muted lhint">${always ? '🔓 All lessons in this part are open. Search or open List all to jump to any lesson.' : '👇 Tap a lesson to open it'}</p>` + pathHTML(always && window.LearnOrder && LearnOrder.row(P0.lessons[0].id) ? LearnOrder.groups(learnPartList, P0.title) : [g], starsOf, rel < 0 ? -1 : rel, !!P.unlockAll || always || midPart(P0.lessons[0].id));
  return h;
}
/* Glossary: every term of the course in one readable list (not a lesson: no study steps, quiz or cards). */
let GL_ERR = false;
function glossaryHTML() {
  if (!LES.U001) {
    if (!GL_ERR) loadLesson('U001').then(renderLearn, () => { GL_ERR = true; renderLearn(); });
    return GL_ERR ? emptyCard('📡', 'Glossary not loaded', 'Connect to the internet once to download the glossary.')
      : emptyCard('📚', 'Loading the glossary…', '');
  }
  const terms = LES.U001.secs.flatMap(s => s.items).filter(it => it.k === 'gl')
    .slice().sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }));
  let h = `<section class="card gloss"><div class="chead"><h2>📖 Glossary</h2><span id="glcount">${terms.length} terms</span></div>
    <p class="glhint">Every term used in the course, in plain words. This is a list to read, not a lesson. Type to search, or scroll.</p>
    <input class="glinput" id="glsearch" type="search" placeholder="Search a term…" aria-label="Search the glossary" autocomplete="off" spellcheck="false">`;
  let letter = '';
  terms.forEach(it => {
    const L = (it.term[0] || '#').toUpperCase();
    if (L !== letter) { if (letter) h += `</div>`; letter = L; h += `<div class="glgroup"><h3 class="glletter">${esc(L)}</h3>`; }
    const s = `${it.term} ${it.alts || ''} ${it.def}`.toLowerCase();
    h += `<div class="glitem" data-s="${esc(s)}"><div class="glhead"><b class="glterm">${esc(it.term)}</b>${it.alts ? `<span class="glalts">also: ${esc(it.alts)}</span>` : ''}</div><p class="gldef">${esc(it.def)}</p></div>`;
  });
  if (letter) h += `</div>`;
  return h + `</section>`;
}
function filterGlossary(q) {
  q = String(q || '').trim().toLowerCase();
  const items = [...document.querySelectorAll('.glitem')];
  let n = 0;
  items.forEach(el => { const hit = !q || el.dataset.s.includes(q); el.hidden = !hit; if (hit) n++; });
  document.querySelectorAll('.glgroup').forEach(g => { g.hidden = !g.querySelector('.glitem:not([hidden])'); });
  const c = document.getElementById('glcount'); if (c) c.textContent = q ? `${n} of ${items.length} terms` : `${items.length} terms`;
}
function bindGlossary() { const gs = document.getElementById('glsearch'); if (gs) gs.addEventListener('input', () => filterGlossary(gs.value)); }
function bindPartTools() {
  const inp = document.getElementById('lsearch'), box = document.getElementById('lsug'), btn = document.getElementById('llistbtn');
  if (!inp || !box) return;
  const hide = () => { box.hidden = true; box.innerHTML = ''; };
  let lastHit = null;
  const markLadder = hits => {
    document.querySelectorAll('.pmap .pnode.phit').forEach(n => n.classList.remove('phit'));
    if (!hits.length) { lastHit = null; return; }
    const ids = new Set(hits.map(l => l.id));
    document.querySelectorAll('.pmap .pnode').forEach(n => { if (ids.has(n.dataset.level)) n.classList.add('phit'); });
    const first = document.querySelector('.pmap .pnode.phit');
    if (first && first.dataset.level !== lastHit) { lastHit = first.dataset.level; first.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  };
  inp.addEventListener('input', () => {
    const q = inp.value.trim().toLowerCase();
    if (!q) { hide(); markLadder([]); return; }
    const hits = learnPartList.filter(l => (l.id + ' ' + l.title).toLowerCase().includes(q));
    markLadder(hits);
    box.hidden = false;
    if (!hits.length) { box.innerHTML = '<div class="lsug-empty">No matching lesson on the ladder</div>'; return; }
    box.innerHTML = hits.slice(0, 12).map(l => `<button type="button" class="lsug-item" data-level="${esc(l.id)}"><span class="lid">${esc(l.id)}</span><span>${esc(l.title)}</span></button>`).join('') +
      (hits.length > 12 ? `<div class="lsug-more">${hits.length - 12} more matches — open List all</div>` : '');
  });
  inp.addEventListener('keydown', e => {
    if (e.key === 'Escape') { inp.value = ''; hide(); }
    if (e.key === 'Enter') { const first = box.querySelector('.lsug-item'); if (first) { location.hash = '#learn/' + first.dataset.level; hide(); } }
  });
  if (btn) btn.addEventListener('click', () => { learnListOpen = !learnListOpen; renderLearn(); });
  const tools = btn ? btn.closest('.ltools') : null;
  if (tools) {
    inp.addEventListener('focus', () => tools.classList.add('float'));
    inp.addEventListener('blur', () => setTimeout(() => { if (!tools.contains(document.activeElement)) tools.classList.remove('float'); }, 250));
    const outside = e => { if (!tools.contains(e.target)) tools.classList.remove('float'); };
    if (window._ltoolsOutside) document.removeEventListener('pointerdown', window._ltoolsOutside);
    window._ltoolsOutside = outside; document.addEventListener('pointerdown', outside);
  }
}
function lessonPage(U) {
  const m = META[U], L = P.learn[U] || {}, ok = unlocked(U), ms = lessonMastery(U), st = starsOf(U);
  let h = `<div class="sbar"><a class="iconbtn" href="#learn" aria-label="Back">←</a><span class="muted">Part ${m.part}: ${esc(m.partTitle)}</span></div>
  <section class="card lpage"><h2>${esc(m.title)}</h2><p class="pstars big">${[1, 2, 3].map(j => `<i class="${j <= st ? 'on' : ''}">★</i>`).join('')}</p>
  <p class="muted">${m.pts} point${m.pts === 1 ? '' : 's'} · ${m.ex} example${m.ex === 1 ? '' : 's'}${L.pass ? ` · passed ${esc(L.pass)}` : ''}</p>`;
  if (openPart(U)) h += openingBar();
  else if (midPart(U)) h += midBar();
  if (L.pass) {
    const tot = Math.max(1, ms.total);
    h += `<div class="mbar" aria-label="Mastery"><i class="m3" style="width:${100 * ms.m3 / tot}%"></i><i class="m2" style="width:${100 * (ms.m2 - ms.m3) / tot}%"></i><i class="m1" style="width:${100 * (ms.n - ms.m2) / tot}%"></i></div>
      <p class="mleg"><span><i class="m3"></i>Solid ${ms.m3}</span><span><i class="m2"></i>Getting there ${ms.m2 - ms.m3}</span><span><i class="m1"></i>Learning ${ms.n - ms.m2}</span></p>
      <p class="muted small">${m.qz ? '★ quiz passed · ★★ 80%+ on the quiz · ★★★ 100% on the quiz' : '★ passed · ★★ every card reached 1 week · ★★★ every card solid (3 weeks+)'}</p>`;
  }
  h += `<div class="lbtns">`;
  if (!ok) h += `<p class="muted">🔒 Opens after you pass ${curLesson()} (lessons go in order, each one builds on the ones before). To open every lesson now, use Settings → Unlock all lessons.</p>`;
  else {
    if (P.unlockAll && !openPart(U) && !L.pass && U !== curLesson()) h += `<p class="muted small">🔓 Opened by "Unlock all lessons". It builds on earlier lessons you have not passed yet.</p>`;
    h += `<button class="btn main" data-study="${U}">${L.pass ? 'Study again' : L.pos ? 'Continue lesson' : 'Start lesson'}</button>`;
    if (!L.pass && L.pos) h += `<button class="btn ghost" data-restart="${U}">Restart lesson</button>`;
    if (L.pass) h += `<button class="btn ghost" data-review="lesson" data-u="${U}">Revise this lesson now</button>`;
  }
  h += `<a class="btn ghost" href="#learn/${U}/read">Read the whole lesson</a>${window.Trainer ? Trainer.button(U) : ''}</div>`;
  const lv = m.lv || [];
  if (lv.length) h += `<div class="lvsel"><b>Choose a level</b><div class="lvbtns">${lv.map((t, i) => ok ? `<a class="lvbtn" href="#learn/${U}/level/${i + 1}"><span>${esc(t)}</span></a>` : `<span class="lvbtn off"><span>${esc(t)}</span></span>`).join('')}</div></div>`;
  const pu = beside(U, -1), nu = beside(U, 1);
  h += `<div class="lbtns"><div class="snav">${pu ? `<a class="btn ghost" href="#learn/${pu}">← Previous</a>` : '<span></span>'}${nu ? (unlocked(nu) ? `<a class="btn main" href="#learn/${nu}">Next lesson →</a>` : `<button class="btn ghost" disabled>Next lesson 🔒</button>`) : '<span></span>'}</div></div></section>`;
  return h;
}
function popupHTML(U) {
  if (!openPart(U) || popDismissed === U) return '';
  return `<div class="bpop" id="bpop" role="dialog" aria-modal="true" aria-labelledby="bpopTitle">
      <div class="bpop-card">
        <div class="bpop-head"><h3 id="bpopTitle">Opening basics reminder</h3><button type="button" class="bpop-close" id="bpopClose" aria-label="Close">✕ Close</button></div>
        <div class="bpop-top">If any line of any named opening, opening system or gambit changes, do not panic. You always follow basics in opening phase. Never forget what the basics say.</div>
        <div class="bpop-sub">Basics of Chess · Lesson 13: The Opening — last slide (Takeaway)</div>
        <div class="bpop-body" id="bpopBody"><p class="muted">Loading opening basics…</p></div>
      </div>
    </div>`;
}
function bindLessonPop() {
  if (window._popEsc) { document.removeEventListener('keydown', window._popEsc); window._popEsc = null; }
  const pop = document.getElementById('bpop');
  if (!pop) return;
  const close = () => { popDismissed = learnRoute[0] || null; const p = document.getElementById('bpop'); if (p) p.remove(); if (window._popEsc) { document.removeEventListener('keydown', window._popEsc); window._popEsc = null; } };
  const btn = document.getElementById('bpopClose');
  if (btn) btn.addEventListener('click', close);
  pop.addEventListener('click', e => { if (e.target === pop) close(); });
  if (window._popEsc) document.removeEventListener('keydown', window._popEsc);
  window._popEsc = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', window._popEsc);
  const showNotes = d => {
    const el = document.getElementById('bpopBody'); if (!el) return;
    const walk = d && d.walk && d.walk.length ? d.walk[d.walk.length - 1] : null;
    const notes = walk && walk.notes ? walk.notes : '';
    el.innerHTML = notes ? `<pre class="bpop-notes">${esc(notes)}</pre>` : '<p class="muted">Opening basics notes not found.</p>';
  };
  if (LES.B13) showNotes(LES.B13);
  else loadLesson('B13').then(showNotes).catch(() => { const el = document.getElementById('bpopBody'); if (el) el.innerHTML = '<p class="muted">Open with internet once to load Basics Lesson 13.</p>'; });
}
let LV = {};
function levelBar(U, d, n, cur) {
  const lab = i => esc(d.secs[i].h.split(' - ')[0]);
  return `<div class="lvsel"><b>Choose a level</b><div class="lvbtns">${d.secs.map((_, i) => `<a class="lvbtn${i === cur ? ' on' : ''}" href="#learn/${U}/level/${i + 1}"><span>${lab(i)}</span></a>`).join('')}</div></div>`;
}
function levelPage(U, n) {
  const d = LES[U];
  n = Math.max(1, Math.min(d.secs.length, n));
  const s = d.secs[n - 1];
  const lab = i => esc(d.secs[i].h.split(' - ')[0]);
  let h = `<div class="sbar"><a class="iconbtn" href="#learn/${U}" aria-label="Back">←</a><span class="muted">${esc(d.title)}</span></div>`;
  h += `<article class="card reader lvpage"><h2>${md(s.h)}</h2>` + levelBar(U, d, n, n - 1);
  if (openPart(U)) h += openingBar();
  else if (midPart(U)) h += midBar();
  const items = orderedItems(U, s.items);
  const hasBd = items.some(it => it.bds && it.bds.length);
  if (!hasBd && d.walk && d.walk.length) {
    h += `<div class="lvboards">${orderedWalk(U, d.walk).filter(w => w.fen).slice(0, 4).map(w => walkBoard(w, openFlip(U), boardOptPart(U))).join('')}</div>`;
  }
  items.forEach(it => {
    if (it.k === 'pt') {
      h += `<div class="lvitem">`;
      const bds = orderedWalk(U, it.bds || []);
      if (bds.length) {
        const n2 = bds.length, si = Math.max(0, Math.min(n2 - 1, LV[it.id] || 0));
        const st = Object.assign({}, bds[si], { anim: null, cap: bds[si].h });
        const nav = n2 > 1 ? `<div class="lvnav"><button class="lvbtn-nav" data-lvp="-1" data-pid="${it.id}" ${si === 0 ? 'disabled' : ''} aria-label="Previous move"><span class="lvico">‹</span><span>Back</span></button><span class="lvcnt">${si + 1}<small> / ${n2}</small></span><button class="lvbtn-nav next" data-lvp="1" data-pid="${it.id}" ${si === n2 - 1 ? 'disabled' : ''} aria-label="Next move"><span>Next</span><span class="lvico">›</span></button></div>` : '';
        h += `<div class="lvb">${walkBoard(st, openFlip(U), boardOptPart(U))}${nav}</div>`;
      }
      h += `<div class="lvtext readbox">${mdPoint(it.x)}${it.vlesson ? `<p><a class="btn main lvsub" href="#learn/${it.vlesson}">Open variation lesson →</a></p>` : ''}</div></div>`;
    } else if (it.k === 'gl') h += `<div class="rpt"><b>${esc(it.term)}</b>: ${esc(it.def)}</div>`;
    else if (it.k === 'para') h += `<p>${md(it.x)}</p>`;
  });
  h += `<div class="snav">${n > 1 ? `<a class="btn ghost" href="#learn/${U}/level/${n - 1}">← ${lab(n - 2)}</a>` : '<span></span>'}${n < d.secs.length ? `<a class="btn main" href="#learn/${U}/level/${n + 1}">${lab(n)} →</a>` : `<a class="btn main" href="#learn/${U}/study">Study the lesson</a>`}</div>`;
  h += `<div class="snav"><a class="btn ghost" href="#learn/${U}">Lesson page</a><a class="btn ghost" href="#learn/${U}/study">Start lesson</a></div></article>`;
  return h;
}
function subPage(U, vi, n) {
  const d = LES[U], sb = d.subs && d.subs[vi];
  if (!sb) return `<p class="muted center">Variation lesson not found.</p><p class="center"><a class="btn ghost" href="#learn/${U}/level/3">Back to Level 3</a></p>`;
  n = Math.max(1, Math.min(sb.secs.length, n));
  const s = sb.secs[n - 1], pn = META[U].title.replace(/ \([^)]*\)$/, '');
  const lab = i => esc(sb.secs[i].h.split(' - ')[0]);
  let h = `<div class="sbar"><a class="iconbtn" href="#learn/${U}/level/3" aria-label="Back">←</a><span class="muted">${esc(pn)} · Variation</span></div>`;
  h += `<article class="card reader lvpage"><span class="eyebrow green">Sub-lesson of ${esc(pn)}</span><h2>${esc(sb.name)}</h2>`;
  h += `<div class="lvsel"><b>Choose a level</b><div class="lvbtns">${sb.secs.map((_, i) => `<a class="lvbtn${i === n - 1 ? ' on' : ''}" href="#learn/${U}/var/${vi}/${i + 1}"><span>${lab(i)}</span></a>`).join('')}</div></div>`;
  if (openPart(U)) h += openingBar();
  else if (midPart(U)) h += midBar();
  const items = orderedItems(U, s.items);
  items.forEach(it => {
    if (it.k === 'pt') {
      h += `<div class="lvitem">`;
      const bds = orderedWalk(U, it.bds || []);
      if (bds.length) {
        const n2 = bds.length, si = Math.max(0, Math.min(n2 - 1, LV[it.id] || 0));
        const st = Object.assign({}, bds[si], { anim: null, cap: bds[si].h });
        const nav = n2 > 1 ? `<div class="lvnav"><button class="lvbtn-nav" data-lvp="-1" data-pid="${it.id}" ${si === 0 ? 'disabled' : ''} aria-label="Previous move"><span class="lvico">‹</span><span>Back</span></button><span class="lvcnt">${si + 1}<small> / ${n2}</small></span><button class="lvbtn-nav next" data-lvp="1" data-pid="${it.id}" ${si === n2 - 1 ? 'disabled' : ''} aria-label="Next move"><span>Next</span><span class="lvico">›</span></button></div>` : '';
        h += `<div class="lvb">${walkBoard(st, openFlip(U), boardOptPart(U))}${nav}</div>`;
      }
      h += `<div class="lvtext readbox">${mdPoint(it.x)}</div></div>`;
    }
  });
  h += `<div class="snav">${n > 1 ? `<a class="btn ghost" href="#learn/${U}/var/${vi}/${n - 1}">← ${lab(n - 2)}</a>` : '<span></span>'}${n < sb.secs.length ? `<a class="btn main" href="#learn/${U}/var/${vi}/${n + 1}">${lab(n)} →</a>` : `<a class="btn ghost" href="#learn/${U}/level/3">Back to Level 3</a>`}</div>`;
  h += `<div class="snav"><a class="btn ghost" href="#learn/${U}/level/3">All variations</a><a class="btn ghost" href="#learn/${U}/study">Main lesson</a></div></article>`;
  return h;
}
function readerPage(U) {
  const d = LES[U];
  let h = `<div class="sbar"><a class="iconbtn" href="#learn/${U}" aria-label="Back">←</a><span class="muted">Read</span></div><article class="card reader"><h2>${esc(d.title)}</h2>${openPart(U) ? openingBar() : midPart(U) ? midBar() : ''}`;
  const dot = id => `<i class="mdot m${mastery(id)}" title="${MASTERY[mastery(id)]}"></i>`;
  const one = singlePoint(d);
  d.secs.forEach(s => {
    if (!one) h += `<h3>${md(s.h)}</h3>`;
    orderedItems(U, s.items).forEach((it, oi) => {
      if (it.k === 'pt') h += `<div class="rpt">${dot(it.id)}<b>${openPart(U) && openColor !== 'all' ? oi + 1 : it.n}.</b> <div class="rpx">${mdPoint(it.x)}</div></div>`;
      else if (it.k === 'gl') h += `<div class="rpt">${dot(it.id)}<b>${esc(it.term)}</b>${it.alts ? ` <span class="muted">(${esc(it.alts)})</span>` : ''}: ${esc(it.def)}</div>`;
      else if (it.k === 'para') h += `<p>${md(it.x)}</p>`;
    });
  });
  const pu = beside(U, -1), nu = beside(U, 1);
  h += `<div class="snav">${pu ? `<a class="btn ghost" href="#learn/${pu}/read">← Previous</a>` : '<span></span>'}${nu ? `<a class="btn main" href="#learn/${nu}/read">Next lesson →</a>` : '<span></span>'}</div>`;
  return h + `</article>`;
}

/* ================= router for the Learn tab ================= */
let learnRoute = [];
function vLearn() {
  const r = learnRoute;
  const wrapH = inner => `<div class="stack">${inner}</div>`;
  if (r[0] === 'trainer') { Trainer.view(r.slice(1)); return; }
  if (r[0] === 'repertoire') { Repertoire.view(r.slice(1)); return; }
  if (r[0] === 'adam') { AdamCourse.view(r.slice(1)); return; }
  if (r[0] === 'burger') { BurgerCourse.view(r.slice(1)); return; }
  if (r[0] === 'calc') { CalcCourse.view(r.slice(1)); return; }
  if (r[0] === 'review') {
    if (!RV) { location.hash = '#learn'; return; }
    main.innerHTML = wrapH(reviewHTML()); return;
  }
  if (!IDX) {
    main.innerHTML = wrapH(tabHero('t-learn', '♜', 'Step by step', 'Learn', 'The unified chess course') + (IDX_ERR ? emptyCard('📡', 'Course not loaded', 'Open the app once with internet so the course can be saved on this phone.') : emptyCard('📚', 'Loading the course…', '')));
    if (!IDX_ERR) loadIndex().then(renderLearn, renderLearn);
    return;
  }
  const U = r[0] && META[r[0]] ? r[0] : null;
  /* reminder shows only when the user enters a lesson, not when moving back inside the same lesson */
  if (U !== lastPopLesson) { lastPopLesson = U; popDismissed = null; }
  if (U && r[1] === 'study') {
    if (!unlocked(U)) { location.hash = '#learn/' + U; return; }
    if (!ST || ST.U !== U) { main.innerHTML = wrapH(`<p class="muted center">Loading lesson…</p>`); startStudy(U).catch(() => { main.innerHTML = wrapH(emptyCard('📡', 'Lesson not loaded', 'Connect to the internet once to download this lesson.')); }); return; }
    main.innerHTML = wrapH(studyStepHTML() + popupHTML(U)); placeCaps(); bindLessonPop(); return;
  }
  if (U && r[1] === 'var') {
    if (!unlocked(U)) { location.hash = '#learn/' + U; return; }
    if (!LES[U]) { main.innerHTML = wrapH(`<p class="muted center">Loading lesson…</p>`); loadLesson(U).then(renderLearn).catch(() => { main.innerHTML = wrapH(emptyCard('📡', 'Lesson not loaded', 'Connect to the internet once to download this lesson.')); }); return; }
    main.innerHTML = wrapH(subPage(U, +r[2] || 0, +r[3] || 1) + popupHTML(U)); placeCaps(); bindLessonPop(); return;
  }
  if (U && r[1] === 'level') {
    if (!unlocked(U)) { location.hash = '#learn/' + U; return; }
    if (!LES[U]) { main.innerHTML = wrapH(`<p class="muted center">Loading lesson…</p>`); loadLesson(U).then(renderLearn).catch(() => { main.innerHTML = wrapH(emptyCard('📡', 'Lesson not loaded', 'Connect to the internet once to download this lesson.')); }); return; }
    main.innerHTML = wrapH(levelPage(U, +r[2] || 1) + popupHTML(U)); placeCaps(); bindLessonPop(); return;
  }
  if (U && r[1] === 'read') {
    if (!LES[U]) { main.innerHTML = wrapH(`<p class="muted center">Loading lesson…</p>`); loadLesson(U).then(renderLearn).catch(() => { main.innerHTML = wrapH(emptyCard('📡', 'Lesson not loaded', 'Connect to the internet once to download this lesson.')); }); return; }
    main.innerHTML = wrapH(readerPage(U) + popupHTML(U)); bindLessonPop(); return;
  }
  if (U) { main.innerHTML = wrapH(lessonPage(U) + popupHTML(U)); bindLessonPop(); return; }
      main.innerHTML = wrapH(tabHero('t-learn', '♜', 'Step by step', 'Learn', ORDER.length ? `${ORDER.length} lessons · learn, recall, revise` : 'Your course is empty for now') + learnHome());
    bindGlossary();
    bindPartTools();
}
function renderLearn() { if (tab === 'learn') vLearn(); }
function learnClick(e) {
  const t = e.target;
  if (learnRoute[0] === 'trainer') return Trainer.click(e);
  if (learnRoute[0] === 'repertoire') return Repertoire.click(e);
  if (learnRoute[0] === 'adam') return AdamCourse.click(e);
  if (learnRoute[0] === 'burger') return BurgerCourse.click(e);
  if (learnRoute[0] === 'calc') return CalcCourse.click(e);
  if (learnRoute[0] === 'review' && reviewClick(t)) return true;
  if (learnRoute[1] === 'study' && ST && studyClick(t)) return true;
  const of = t.closest('[data-ofilter]');
  if (of) {
    const v = of.dataset.ofilter;
    if (['all', 'white', 'black'].includes(v)) {
      const keepH = curWalkHeading();
      openColor = v;
      if (v === 'white') boardView = 'white'; else if (v === 'black') boardView = 'black';
      saveOpeningPrefs();
      if (ST && learnRoute[1] === 'study' && openPart(ST.U)) rebuildStudyOrder(keepH);
      renderLearn();
    }
    return true;
  }
  const ofl = t.closest('[data-oflip]');
  if (ofl) {
    const keepH = curWalkHeading();
    boardView = boardView === 'black' ? 'white' : 'black';
    saveOpeningPrefs();
    if (ST && learnRoute[1] === 'study' && openPart(ST.U)) rebuildStudyOrder(keepH);
    renderLearn();
    return true;
  }
  const btx = t.closest('[data-btext]');
  if (btx) {
    if (boardTextOpacity > 0) { boardTextLast = boardTextOpacity; boardTextOpacity = 0; }
    else boardTextOpacity = boardTextLast || 75;
    saveOpeningPrefs();
    applyOpeningTextOpacity();
    renderLearn();
    return true;
  }
  const lp = t.closest('[data-lvp]');
  if (lp) {
    const pid = lp.dataset.pid, ref = ITEM[pid], n = ref && ref.it && ref.it.bds ? ref.it.bds.length : 0;
    if (n) { LV[pid] = Math.max(0, Math.min(n - 1, (LV[pid] || 0) + (+lp.dataset.lvp))); renderLearn(); }
    return true;
  }
  const rs = t.closest('[data-restart]'); if (rs) { const U0 = rs.dataset.restart, L0 = LS(U0); delete L0.pos; delete L0.missed; save(); ST = null; Q = null; location.hash = `#learn/${U0}/study`; return true; }
  const s = t.closest('[data-study]'); if (s) { location.hash = `#learn/${s.dataset.study}/study`; return true; }
  const rv = t.closest('[data-review]'); if (rv) { startReview(rv.dataset.review, rv.dataset.u); return true; }
  const sec = t.closest('[data-section]');
  if (sec) {
    learnSection = sec.dataset.section;
    if (learnSection === 'basics') { const bp = IDX.parts.find(x => x.n === 1) || IDX.parts[0]; learnPart = bp ? bp.n : 1; }
    else if (learnSection === 'opening') { if (!(typeof learnPart === 'number' && learnPart >= 2 && learnPart <= 5)) learnPart = 2; }
    else if (learnSection === 'middlegame') { const mp = IDX.parts.find(x => x.n >= 6); learnPart = mp ? mp.n : null; }
    else if (learnSection === 'endgame') { const ep = IDX.parts.find(x => x.n >= 15); learnPart = ep ? ep.n : null; }
    renderLearn(); return true;
  }
  const p = t.closest('[data-part]'); if (p) { learnPart = p.dataset.part === 'glossary' ? 'glossary' : +p.dataset.part; learnSection = (typeof learnPart === 'number' && learnPart >= 15) ? 'endgame' : (typeof learnPart === 'number' && learnPart >= 6) ? 'middlegame' : ((typeof learnPart === 'number' && learnPart >= 2 && learnPart <= 5) ? 'opening' : 'basics'); renderLearn(); return true; }
  const lo = t.closest('[data-lorder]'); if (lo) { LearnOrder.set(lo.dataset.lorder); renderLearn(); return true; }
  const l = t.closest('[data-level]');
  if (l) { const U = l.dataset.level; if (unlocked(U)) location.hash = '#learn/' + U; else toast(`🔒 Pass ${curLesson()} first`); return true; }
  return false;
}

/* badges for the course (added to the list in app.js) */
const COURSE_BADGES = [
  { id: 'lesson-1', ic: '📗', name: 'First lesson', how: 'Pass your first lesson.', ok: () => courseStats().all >= 1 },
  { id: 'lessons-10', ic: '📚', name: '10 lessons', how: 'Pass 10 lessons.', ok: () => courseStats().all >= 10 },
  { id: 'lessons-50', ic: '🎓', name: '50 lessons', how: 'Pass 50 lessons.', ok: () => courseStats().all >= 50 },
  { id: 'lessons-all', ic: '👑', name: 'Whole course', how: 'Pass every lesson of the main course. Openings are extra.', ok: () => MAIN.length && courseStats().pass >= MAIN.length },
  { id: 'reviews-100', ic: '🔁', name: '100 reviews', how: 'Answer 100 revision cards.', ok: () => S.n.rev >= 100 },
  { id: 'reviews-1000', ic: '♻️', name: '1,000 reviews', how: 'Answer 1,000 revision cards.', ok: () => S.n.rev >= 1000 },
  { id: 'solid-100', ic: '🧠', name: '100 solid', how: 'Make 100 cards solid (3 weeks+ in memory).', ok: () => courseStats().solid >= 100 },
  { id: 'solid-1000', ic: '💎', name: '1,000 solid', how: 'Make 1,000 cards solid.', ok: () => courseStats().solid >= 1000 },
];

/* Opening Phase board text opacity control (flip board setting ke baju slider) */
function applyOpeningTextOpacity() { document.documentElement.style.setProperty('--opcap', String(Math.max(0, Math.min(100, +boardTextOpacity || 0)) / 100)); }
applyOpeningTextOpacity();
document.addEventListener('input', e => {
  if (!e.target || !e.target.matches || !e.target.matches('[data-otextop]')) return;
  boardTextOpacity = Math.max(0, Math.min(100, +e.target.value || 0));
  if (boardTextOpacity > 0) boardTextLast = boardTextOpacity;
  saveOpeningPrefs();
  applyOpeningTextOpacity();
  const v = document.getElementById('opacVal'); if (v) v.textContent = boardTextOpacity + '%';
  document.querySelectorAll('.opboard').forEach(b => b.classList.toggle('wkcap-off', boardTextOpacity <= 0));
  document.querySelectorAll('.capbtn').forEach(b => { const off = boardTextOpacity <= 0; b.classList.toggle('on', off); b.setAttribute('aria-pressed', off); b.textContent = off ? 'Show text' : 'Hide text'; });
});
