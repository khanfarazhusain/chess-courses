'use strict';
/* Learn tab: the unified chess course (234 lessons, course/*.json built by tools/build_course.py).

   How the course is taught (so that every point is remembered and revised):
   1. STUDY: a lesson is split into small steps. A point is shown one chunk (1-3 sentences) at a time.
   2. RECALL: after every few points a short quiz asks each of them back (fill the blank, or recall and
      check). A wrong answer comes back at the end of the quiz until it is right.
   3. EXAMPLES: every example is a "find the move" card on a board (or a recall card when the position
      can't be drawn). You try first, then the line and the idea are shown.
   4. LESSON TEST: a mixed test of the points you missed plus a sample of the others. Only when every
      question is right does the lesson count as passed. The next lesson opens then.
   5. REVISION: every point, glossary term and example becomes a review card with a spaced-repetition
      schedule (SM-2: 1 day, 3 days, then the gap grows by your ease, at most 120 days, so revision never
      stops). "Today's revision" mixes due cards from all your lessons (interleaved).

   Saved on the device: localStorage 'chesscourse.srs.v1' (review cards) and P.learn (lesson progress). */

const SRS_KEY = 'chesscourse.srs.v1';
const MAX_IVL = 120;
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
function dueIds() { const t = dayNo(); return Object.keys(S.it).filter(k => S.it[k][0] <= t); }
function weakIds() { return Object.keys(S.it).filter(k => S.it[k][4] >= 2 && S.it[k][1] < 7); }
function dueTomorrow() { const t = dayNo() + 1; return Object.keys(S.it).filter(k => S.it[k][0] === t).length; }

/* ================= course data ================= */
let IDX = null, ORDER = [], META = {}, IDX_ERR = false;
const LES = {}, ITEM = {};
function loadIndex() {
  if (IDX) return Promise.resolve(IDX);
  return fetch('course/index.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(j => {
    IDX = j; ORDER = [];
    j.parts.forEach(p => p.lessons.forEach(l => { ORDER.push(l.id); META[l.id] = Object.assign({ part: p.n, partTitle: p.title, i: ORDER.length - 1 }, l); }));
    return j;
  }).catch(e => { IDX_ERR = true; throw e; });
}
function loadLesson(U) {
  if (LES[U]) return Promise.resolve(LES[U]);
  return fetch(`course/${U}.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => {
    LES[U] = d;
    d.secs.forEach((s, si) => s.items.forEach(it => { if (it.id) ITEM[it.id] = { U, si, it }; }));
    d.ex.forEach(e => { ITEM[e.id] = { U, ex: e }; });
    return d;
  });
}
const lessonOf = id => id.split('.')[0];
const LS = U => P.learn[U] || (P.learn[U] = {});
const passed = U => !!(P.learn[U] && P.learn[U].pass);
function curLesson() { return ORDER.find(U => !passed(U)) || null; }
function unlocked(U) { const c = curLesson(); return !!P.unlockAll || passed(U) || U === c; }
function cardCount(U) { const m = META[U]; return m ? m.pts + m.ex : 0; }
function lessonMastery(U) {
  const pre = U + '.'; let n = 0, m2 = 0, m3 = 0;
  for (const k in S.it) if (k.startsWith(pre)) { n++; const v = S.it[k][1]; if (v >= 7) m2++; if (v >= 21) m3++; }
  return { n, m2, m3, total: cardCount(U) };
}
function starsOf(U) {
  if (!passed(U)) return 0;
  const m = lessonMastery(U), tot = Math.max(1, m.total);
  return m3ok(m, tot) ? 3 : m.m2 >= tot ? 2 : 1;
}
const m3ok = (m, tot) => m.m3 >= tot;
function courseStats() {
  let pass = 0; ORDER.forEach(U => { if (passed(U)) pass++; });
  let solid = 0; for (const k in S.it) if (S.it[k][1] >= 21) solid++;
  return { pass, total: ORDER.length, solid, cards: Object.keys(S.it).length };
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
    h += kind ? `<li>${md(m[2])}</li>` : `<p class="plead">${md(ln)}</p>`;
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
function boardHTML(fen, o = {}) {
  const B = o.play ? playUci(fenBoard(fen), o.play) : fenBoard(fen), flip = !!o.flip, files = 'abcdefgh'; let h = '';
  // legal-move dots for the chosen piece (only when the FEN is a real position)
  const dots = o.dots || (o.tap && o.sel && window.Board ? Board.legalTargets(fen, o.sel) : []);
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const file = flip ? files[7 - f] : files[f], rank = flip ? r + 1 : 8 - r, sq = file + rank, p = B[sq];
    const cls = ['sq', (f + r) % 2 ? 'dk' : 'lt'];
    if (o.sel === sq) cls.push('sel'); if (o.from === sq) cls.push('hfrom'); if (o.to === sq) cls.push('hto'); if (o.bad === sq) cls.push('bad');
    if (dots.includes(sq)) cls.push(p ? 'tcap' : 'tdot');
    const co = (f === 0 ? `<em class="rk">${rank}</em>` : '') + (r === 7 ? `<em class="fl">${file}</em>` : '');
    const c = p && (p === p.toUpperCase() ? 'w' : 'b'), t = p && p.toLowerCase();
    h += `<button class="${cls.join(' ')}" data-sq="${sq}" aria-label="${sq}${p ? ' ' + (c === 'w' ? 'white ' : 'black ') + ({ k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' })[t] : ''}" ${o.tap ? '' : 'tabindex="-1"'}>${co}${p ? `<span class="pc ${c} p-${t.toUpperCase()}" aria-hidden="true"></span>` : ''}</button>`;
  }
  const turn = fen.split(' ')[1] === 'b' ? 'Black' : 'White';
  // a board that shows a move slides the piece the first time it is drawn (board/board.js)
  const mv = o.from && o.to && !B[o.from] && B[o.to] ? o.from + o.to : '', anim = mv ? ` data-mv="${mv}" data-pos="${esc(Object.keys(B).sort().map(k => k + B[k]).join(''))}"` : '';
  const sw = window.Board && !o.noswitch ? Board.switchHTML() : '';
  return `<div class="bwrap"><div class="board ${o.tap ? 'tap' : ''}" role="grid" aria-label="Chess board"${anim}>${h}</div><div class="bturn"><i class="${turn === 'White' ? 'tw' : 'tb'}"></i>${o.label ? esc(o.label) : turn + ' to move'}${sw}</div></div>`;
}

const BOARD_NOTE = {
  part: 'Diagram: only the pieces named in the text are shown.',
  hand: 'Illustration: the course gives no exact position, so this board was drawn to match the text.',
  near: 'Earlier position of the same game; the moves in the text continue from later in that game.',
  list: 'Board read from the piece list in the text.', game: 'Board after the moves in the text.',
  prev: 'Board taken from the earlier example the text names.', lgame: 'Board after the game moves in the line.',
};
function exBoard(e) {
  if (!e.fen) return '';
  const note = BOARD_NOTE[e.bk];
  return boardHTML(e.fen, { flip: e.fen.split(' ')[1] === 'b', label: e.bk && e.bk !== 'list' && e.bk !== 'prev' && e.bk !== 'game' && e.bk !== 'lgame' ? 'Schematic board' : '' }) + (note ? `<p class="bnote">${note}</p>` : '');
}

/* ================= questions (used by study quizzes, the lesson test and revision) ================= */
/* Each question: { id, kind:'mcq'|'recall'|'move', ... }. variant rotates the chunk/blank that is asked. */
function makeQ(id, variant, mode) {
  const ref = ITEM[id]; if (!ref) return null;
  if (ref.ex) {
    const e = ref.ex;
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
  if (ref.ex) return `${U} · ${esc(d.title)} · Example ${esc(ref.ex.n)}`;
  const s = d.secs[ref.si];
  return `${U} · ${esc(d.title)} › ${esc(s.h)}${ref.it.k === 'pt' ? ` · point ${ref.it.n}` : ''}`;
}
/* Course references are kept in the data but never shown: the Source field of an example, the course tags of
   points and examples, the lesson header (builds on, merges, edition note) and "Where each part comes from". */
const HIDDEN_FIELDS = ['Source'];
const SEEN_BEFORE = 'The same position and line, met in an earlier lesson';
function exFields(e, skip) {
  return e.f.filter(f => !skip.includes(f[0]) && !HIDDEN_FIELDS.includes(f[0])).map(f => `<p class="exf"><b>${esc(f[0])}:</b> ${md(f[1])}</p>`).join('');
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
    h += `<p class="qhint">Example: recall what happens here (the line and the idea)</p>` + exBoard(e) + `<p class="exf"><b>Position:</b> ${md(pos)}</p>`;
    if (!q.done) h += `<button class="btn main" data-act="show">Show the answer</button>`;
    else h += `<div class="readbox"><b class="extitle">${esc(e.t)}</b>${exAnswer(e)}</div>` + gradeHTML();
  } else if (q.kind === 'move') {
    const e = q.e, black = e.fen.split(' ')[1] === 'b', [uci, san] = e.mv;
    const pos = (e.f.find(f => f[0] === 'Position') || ['', ''])[1];
    h += `<p class="qhint">${q.done ? (q.ok ? '✓ That is the move' : `The move was <b>${esc(san)}</b>`) : `Find the move from the lesson: tap a piece, then its square`}</p>`;
    h += boardHTML(e.fen, { flip: black, tap: !q.done, sel: q.done ? null : q.sel, play: q.done ? uci : null, label: q.done ? `${black ? 'Black' : 'White'} played ${san}` : '', from: q.done ? uci.slice(0, 2) : null, to: q.done ? uci.slice(2, 4) : null, bad: q.badSq });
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
    if (a.dataset.act === 'giveup') { q.done = true; q.ok = false; return 'shown'; }
    if (a.dataset.act === 'next' && q.done) return q.ok ? 4 : 1;
  }
  const g = t.closest('[data-grade]'); if (g && q.done) return +g.dataset.grade;
  const sq = t.closest('[data-sq]');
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
function buildSteps(d) {
  const steps = [{ t: 'intro' }];
  d.secs.forEach((s, si) => {
    steps.push({ t: 'sec', si });
    let grp = [], weight = 0;
    const flush = () => { if (grp.length) { steps.push({ t: 'quiz', ids: grp, si }); grp = []; weight = 0; } };
    s.items.forEach(it => {
      if (it.k === 'pt') { it.ch.forEach((_, c) => steps.push({ t: 'read', id: it.id, c })); grp.push(it.id); weight += 5; if (weight >= 20) flush(); }
      else if (it.k === 'gl') { steps.push({ t: 'term', id: it.id }); grp.push(it.id); weight += 2; if (weight >= 20) flush(); }
      else if (it.k === 'para') steps.push({ t: 'para', x: it.x, si });
    });
    flush();
  });
  if (d.ex.length || d.refs.length) steps.push({ t: 'exhead' });
  const refsAfter = {}; d.refs.forEach(r => { (refsAfter[r.after || ''] = refsAfter[r.after || ''] || []).push(r); });
  (refsAfter[''] || []).forEach(r => steps.push({ t: 'ref', r }));
  d.ex.forEach(e => { steps.push({ t: 'ex', id: e.id }); (refsAfter[e.id] || []).forEach(r => steps.push({ t: 'ref', r })); });
  steps.push({ t: 'test' }, { t: 'done' });
  return steps;
}
function startStudy(U) {
  return loadLesson(U).then(d => {
    const L = LS(U), steps = buildSteps(d);
    let i = Math.min(L.pos || 0, steps.length - 1);
    /* resume at the start of the current group of points (just after the last quiz), so its quiz still follows what was read */
    while (i > 0 && !['sec', 'exhead', 'test', 'ex', 'ref', 'quiz'].includes(steps[i].t) && !['quiz', 'sec'].includes(steps[i - 1].t)) i--;
    ST = { U, d, steps, i, missed: new Set(L.missed || []), quiz: null };
    renderLearn();
  });
}
function studyStepHTML() {
  const { d, steps, i } = ST, s = steps[i];
  const pct = Math.round(100 * i / (steps.length - 1));
  let h = `<div class="sbar"><button class="iconbtn" data-act="exit" aria-label="Close lesson">✕</button><div class="bar lb"><i style="width:${pct}%"></i></div><span class="muted">${pct}%</span></div><section class="scard">`;
  if (s.t === 'intro') {
    const m = META[ST.U];
    h += `<span class="eyebrow green">${ST.U} · Part ${m.part}</span><h2 class="stitle">${esc(d.title)}</h2>
      <p class="muted">${m.pts} points to remember, ${m.ex} examples on the board. Read each small step, then answer the quiz. Wrong answers come back until they are right.</p>
`;
  } else if (s.t === 'sec') {
    const sec = d.secs[s.si];
    h += `<span class="eyebrow green">Section ${s.si + 1} of ${d.secs.length}</span><h2 class="stitle">${md(sec.h)}</h2><p class="muted">${sec.items.filter(x => x.k === 'pt').length || sec.items.filter(x => x.k === 'gl').length} ${sec.items.some(x => x.k === 'gl') ? 'terms' : 'points'} in this section.</p>`;
  } else if (s.t === 'read') {
    const it = ITEM[s.id].it, sec = d.secs[ITEM[s.id].si];
    h += `<span class="eyebrow green">${md(sec.h)}</span><div class="pnum">Point ${it.n}${it.ch.length > 1 ? ` <small>· part ${s.c + 1} of ${it.ch.length}</small>` : ''}</div>
      <div class="readbox big">${s.c && it.x.includes('\n') ? `<p class="plead cont">${md(it.x.split('\n')[0])}</p>` : ''}${mdPoint(chunkText(it, s.c))}</div>`;
  } else if (s.t === 'term') {
    const it = ITEM[s.id].it;
    h += `<span class="eyebrow green">Term ${it.n} of 155</span><h2 class="stitle">${esc(it.term)}</h2>${it.alts ? `<p class="muted">Also written: ${esc(it.alts)}</p>` : ''}<div class="readbox big">${esc(it.def)}</div>`;
  } else if (s.t === 'para') {
    h += `<div class="readbox">${md(s.x)}</div>`;
  } else if (s.t === 'quiz') {
    return h + quizStepHTML() + '</section>';
  } else if (s.t === 'exhead') {
    h += `<span class="eyebrow green">Examples</span><h2 class="stitle">Now on the board</h2><p class="muted">${d.ex.length} examples. Try to find the move first; then read the line and the idea.${d.refs.length ? ` ${d.refs.length} more examples are repeats from other lessons, shown again here.` : ''}</p>`;
  } else if (s.t === 'ex') {
    if (!ST.exQ || ST.exQ.id !== s.id) { ST.exQ = makeQ(s.id, 0, 'study'); }
    Q = ST.exQ;
    const e = ITEM[s.id].ex;
    h += `<span class="eyebrow green">Example ${esc(e.n)} of ${d.ex.length}</span>` + qHTML(Q).replace(/<div class="qctx">.*?<\/div>/, '');
    if (Q.kind === 'recall' && Q.done) h = h.replace(gradeHTML(), `<button class="btn main" data-act="next">Next</button>`);
    if (Q.kind === 'move' && Q.done && !Q.ok) h = h.replace(/<div class="grades two">[\s\S]*?<\/div>/, `<button class="btn main" data-act="next">Next</button>`);
    return h + '</section>';
  } else if (s.t === 'ref') {
    const r = s.r, e = r.copy;
    h += `<span class="eyebrow green">Seen before</span><p class="muted">${esc(SEEN_BEFORE)}</p>${exBoard(e)}<div class="readbox"><b class="extitle">${esc(e.t)}</b>${exFields(e, [])}${calcBtn(e)}</div>`;
  } else if (s.t === 'test') {
    return h + testStepHTML() + '</section>';
  } else if (s.t === 'done') {
    h += `<div class="donebig">🏆</div><h2 class="stitle center">Lesson passed!</h2><p class="center muted">All ${cardCount(ST.U)} points and examples of ${ST.U} are now in your revision. They come back tomorrow, then after 3 days, then later and later.</p>
      <button class="btn main" data-act="exit">Back to the course</button>`;
    return h + '</section>';
  }
  h += `<div class="snav">${i > 0 ? '<button class="btn ghost" data-act="back">Back</button>' : '<span></span>'}<button class="btn main" data-act="fwd">${s.t === 'intro' ? 'Start' : 'Next'}</button></div>`;
  return h + '</section>';
}
function quizStepHTML() {
  const s = ST.steps[ST.i];
  if (!ST.quiz) ST.quiz = { q: shuffle(s.ids), n: s.ids.length, right: 0 };
  const z = ST.quiz;
  if (!Q || Q.id !== z.q[0] || Q.mode !== 'quiz') { Q = makeQ(z.q[0], 0, 'study'); Q.mode = 'quiz'; }
  return `<span class="eyebrow orange">Quick recall · ${z.right} of ${z.n} right</span>` + qHTML(Q);
}
function testStepHTML() {
  if (!ST.test) {
    const d = ST.d, pts = d.secs.flatMap(s => s.items).filter(it => it.k === 'pt' || it.k === 'gl').map(it => it.id);
    const miss = pts.filter(id => ST.missed.has(id));
    const rest = shuffle(pts.filter(id => !ST.missed.has(id))).slice(0, Math.max(5, Math.min(15, Math.ceil(pts.length * 0.25))));
    const exs = shuffle(d.ex.filter(e => e.mv).map(e => e.id)).slice(0, 5);
    const ids = shuffle([...miss, ...rest, ...exs]);
    if (!ids.length) { ST.test = { q: [], n: 0, right: 0 }; }
    else ST.test = { q: ids, n: ids.length, right: 0 };
  }
  const z = ST.test;
  if (!z.q.length) return `<span class="eyebrow orange">Lesson test</span><h2 class="stitle">Nothing to test here</h2><p class="muted">This lesson has no points to recall.</p><div class="snav"><span></span><button class="btn main" data-act="pass">Finish lesson</button></div>`;
  if (!Q || Q.id !== z.q[0] || Q.mode !== 'test') { Q = makeQ(z.q[0], 0, 'study'); Q.mode = 'test'; }
  return `<span class="eyebrow orange">Lesson test · ${z.right} of ${z.n} right</span><p class="muted small">Every answer must be right to pass. Missed ones come back.</p>` + qHTML(Q);
}
function studyClick(t) {
  const a = t.closest('[data-act]'), act = a && a.dataset.act;
  if (act === 'exit') { const U = ST.U; saveStudyPos(); ST = null; Q = null; location.hash = '#learn/' + U; return true; }
  const s = ST.steps[ST.i];
  if (s.t === 'quiz' || s.t === 'test' || s.t === 'ex') {
    if (act === 'pass') { passLesson(); return true; }
    const r = qClick(t); if (r == null) return false;
    if (r === 'shown') { if (s.t === 'ex' && Q.done) { addXP(Q.ok ? 2 : 0); } renderLearn(); return true; }
    if (s.t === 'ex') { ST.exQ = null; Q = null; nextStep(); return true; }
    const z = s.t === 'quiz' ? ST.quiz : ST.test, id = z.q.shift();
    if (r >= 3) { z.right++; addXP(2); }
    else { z.q.push(id); ST.missed.add(id); }
    Q = null;
    if (!z.q.length) { if (s.t === 'quiz') { ST.quiz = null; nextStep(); } else passLesson(); }
    else renderLearn();
    return true;
  }
  if (act === 'fwd') { nextStep(); return true; }
  if (act === 'back') { ST.i = Math.max(0, ST.i - 1); while (ST.i > 0 && ['quiz', 'test'].includes(ST.steps[ST.i].t)) ST.i--; renderLearn(); return true; }
  return false;
}
function nextStep() { ST.i = Math.min(ST.steps.length - 1, ST.i + 1); saveStudyPos(); renderLearn(); scrollTo(0, 0); }
function saveStudyPos() { if (!ST) return; const L = LS(ST.U); if (!L.pass) { L.pos = ST.i; L.missed = [...ST.missed]; } save(); }
function passLesson() {
  const U = ST.U, d = ST.d, L = LS(U);
  d.secs.forEach(s => s.items.forEach(it => { if (it.id) srsIntroduce(it.id, ST.missed.has(it.id)); }));
  d.ex.forEach(e => srsIntroduce(e.id, false));
  saveSrs();
  const first = !L.pass;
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
let learnPart = null;
function learnHome() {
  const cur = curLesson(), cs = courseStats(), due = dueIds().length, weak = weakIds().length;
  const curI = cur ? META[cur].i : ORDER.length;
  const part = learnPart || (cur ? META[cur].part : 1);
  const pct = Math.round(100 * cs.pass / cs.total);
  let h = `<section class="feat rev"><div class="frow"><div><b>🔁 Today's revision</b><small>${due ? `${due} cards due, mixed from all your lessons` : cs.cards ? `All done for today. Tomorrow: ${dueTomorrow()} cards.` : 'Pass your first lesson and its points start coming back here.'}</small></div><span class="fnum">${due}</span></div>
    ${due ? `<button class="btn light" data-review="due">Start revision</button>` : ''}${weak ? `<button class="btn light2" data-review="weak">Weak points (${weak})</button>` : ''}</section>`;
  if (cur) {
    const L = P.learn[cur] || {}, m = META[cur];
    h += `<section class="lnow"><div class="lnow-top"><span class="lnum">${curI + 1}</span><div style="min-width:0"><small class="muted">Lesson ${curI + 1} / ${cs.total} · ${cur} · Part ${m.part}</small><b>${esc(m.title)}</b></div></div>
      <div class="pct"><div class="bar"><i style="width:${pct}%"></i></div><b>${pct}%</b></div><span class="ptext">${cs.pass}/${cs.total} lessons passed · ${fmt(cs.solid)} cards solid</span>
      <button class="btn main wide" data-study="${cur}">${L.pos ? 'Continue lesson' : 'Start lesson'}</button></section>`;
  } else h += `<section class="lnow"><b>🎉 Every lesson passed!</b><span class="ptext">Keep the daily revision going so nothing is forgotten.</span></section>`;
  h += `<div class="parts" role="tablist" aria-label="Parts">${IDX.parts.map(p => {
    const ls = p.lessons, d = ls.filter(l => passed(l.id)).length;
    return `<button role="tab" class="${p.n === part ? 'on' : ''}" aria-selected="${p.n === part}" data-part="${p.n}"><b>${p.n}</b><small>${d}/${ls.length}</small></button>`; }).join('')}</div>`;
  const P0 = IDX.parts.find(p => p.n === part), first = META[P0.lessons[0].id].i;
  const rel = curI - first;
  const g = { ic: ['', '♟', '♚', '⚖️', '⚔️', '💥', '🚀', '🧮', '♞', '🧱', '🛡', '🗺', '🏁', '🧠'][part] || '📘', title: `Part ${part}: ${P0.title}`, sub: `Lessons ${first + 1}-${first + P0.lessons.length}`, cls: ['', '', 'c2', 'c3', 'c4', 'c5', 'c6'][part % 7], levels: P0.lessons.map(l => ({ id: l.id, title: `${l.id} · ${l.title}` })) };
  h += `<p class="muted lhint">👇 Tap a lesson to open it</p>` + pathHTML([g], starsOf, rel < 0 ? -1 : rel, !!P.unlockAll);
  return h;
}
function lessonPage(U) {
  const m = META[U], L = P.learn[U] || {}, ok = unlocked(U), ms = lessonMastery(U), st = starsOf(U);
  let h = `<div class="sbar"><a class="iconbtn" href="#learn" aria-label="Back">←</a><span class="muted">${U} · Part ${m.part}: ${esc(m.partTitle)}</span></div>
  <section class="card lpage"><h2>${esc(m.title)}</h2><p class="pstars big">${[1, 2, 3].map(j => `<i class="${j <= st ? 'on' : ''}">★</i>`).join('')}</p>
  <p class="muted">${m.pts} points · ${m.ex} examples${L.pass ? ` · passed ${esc(L.pass)}` : ''}</p>`;
  if (L.pass) {
    const tot = Math.max(1, ms.total);
    h += `<div class="mbar" aria-label="Mastery"><i class="m3" style="width:${100 * ms.m3 / tot}%"></i><i class="m2" style="width:${100 * (ms.m2 - ms.m3) / tot}%"></i><i class="m1" style="width:${100 * (ms.n - ms.m2) / tot}%"></i></div>
      <p class="mleg"><span><i class="m3"></i>Solid ${ms.m3}</span><span><i class="m2"></i>Getting there ${ms.m2 - ms.m3}</span><span><i class="m1"></i>Learning ${ms.n - ms.m2}</span></p>
      <p class="muted small">★ passed · ★★ every card reached 1 week · ★★★ every card solid (3 weeks+)</p>`;
  }
  h += `<div class="lbtns">`;
  if (!ok) h += `<p class="muted">🔒 Opens after you pass ${curLesson()} (lessons go in order, each one builds on the ones before). To open every lesson now, use Settings → Unlock all lessons.</p>`;
  else {
    if (P.unlockAll && !L.pass && U !== curLesson()) h += `<p class="muted small">🔓 Opened by "Unlock all lessons". It builds on earlier lessons you have not passed yet.</p>`;
    h += `<button class="btn main" data-study="${U}">${L.pass ? 'Study again' : L.pos ? 'Continue lesson' : 'Start lesson'}</button>`;
    if (L.pass) h += `<button class="btn ghost" data-review="lesson" data-u="${U}">Revise this lesson now</button>`;
  }
  h += `<a class="btn ghost" href="#learn/${U}/read">Read the whole lesson</a></div></section>`;
  return h;
}
function readerPage(U) {
  const d = LES[U];
  let h = `<div class="sbar"><a class="iconbtn" href="#learn/${U}" aria-label="Back">←</a><span class="muted">${U} · read</span></div><article class="card reader"><h2>${esc(d.title)}</h2>`;
  const dot = id => `<i class="mdot m${mastery(id)}" title="${MASTERY[mastery(id)]}"></i>`;
  d.secs.forEach(s => {
    h += `<h3>${md(s.h)}</h3>`;
    s.items.forEach(it => {
      if (it.k === 'pt') h += `<div class="rpt">${dot(it.id)}<b>${it.n}.</b> <div class="rpx">${mdPoint(it.x)}</div></div>`;
      else if (it.k === 'gl') h += `<div class="rpt">${dot(it.id)}<b>${esc(it.term)}</b>${it.alts ? ` <span class="muted">(${esc(it.alts)})</span>` : ''}: ${esc(it.def)}</div>`;
      else if (it.k === 'para') h += `<p>${md(it.x)}</p>`;
    });
  });
  if (d.ex.length || d.refs.length) h += `<h3>Examples</h3>`;
  const refsAfter = {}; d.refs.forEach(r => { (refsAfter[r.after || ''] = refsAfter[r.after || ''] || []).push(r); });
  const refH = r => `<details class="rex"><summary><b>${esc(SEEN_BEFORE)}</b> · ${esc(r.copy.t)}</summary>${exBoard(r.copy)}${exFields(r.copy, [])}${calcBtn(r.copy)}</details>`;
  (refsAfter[''] || []).forEach(r => { h += refH(r); });
  d.ex.forEach(e => {
    h += `<details class="rex"><summary>${dot(e.id)}<b>Example ${esc(e.n)}</b> · ${esc(e.t)}</summary>${exBoard(e)}${exFields(e, [])}${calcBtn(e)}</details>`;
    (refsAfter[e.id] || []).forEach(r => { h += refH(r); });
  });
  return h + `</article>`;
}

/* ================= router for the Learn tab ================= */
let learnRoute = [];
function vLearn() {
  const r = learnRoute;
  const wrapH = inner => `<div class="stack">${inner}</div>`;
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
  if (U && r[1] === 'study') {
    if (!unlocked(U)) { location.hash = '#learn/' + U; return; }
    if (!ST || ST.U !== U) { main.innerHTML = wrapH(`<p class="muted center">Loading lesson…</p>`); startStudy(U).catch(() => { main.innerHTML = wrapH(emptyCard('📡', 'Lesson not loaded', 'Connect to the internet once to download this lesson.')); }); return; }
    main.innerHTML = wrapH(studyStepHTML()); return;
  }
  if (U && r[1] === 'read') {
    if (!LES[U]) { main.innerHTML = wrapH(`<p class="muted center">Loading lesson…</p>`); loadLesson(U).then(renderLearn).catch(() => { main.innerHTML = wrapH(emptyCard('📡', 'Lesson not loaded', 'Connect to the internet once to download this lesson.')); }); return; }
    main.innerHTML = wrapH(readerPage(U)); return;
  }
  if (U) { main.innerHTML = wrapH(lessonPage(U)); return; }
  main.innerHTML = wrapH(tabHero('t-learn', '♜', 'Step by step', 'Learn', `${ORDER.length} lessons · learn, recall, revise`) + learnHome());
}
function renderLearn() { if (tab === 'learn') vLearn(); }
function learnClick(e) {
  const t = e.target;
  if (learnRoute[0] === 'review' && reviewClick(t)) return true;
  if (learnRoute[1] === 'study' && ST && studyClick(t)) return true;
  const s = t.closest('[data-study]'); if (s) { location.hash = `#learn/${s.dataset.study}/study`; return true; }
  const rv = t.closest('[data-review]'); if (rv) { startReview(rv.dataset.review, rv.dataset.u); return true; }
  const p = t.closest('[data-part]'); if (p) { learnPart = +p.dataset.part; renderLearn(); return true; }
  const l = t.closest('[data-level]');
  if (l) { const U = l.dataset.level; if (unlocked(U)) location.hash = '#learn/' + U; else toast(`🔒 Pass ${curLesson()} first`); return true; }
  return false;
}

/* badges for the course (added to the list in app.js) */
const COURSE_BADGES = [
  { id: 'lesson-1', ic: '📗', name: 'First lesson', how: 'Pass your first lesson.', ok: () => courseStats().pass >= 1 },
  { id: 'lessons-10', ic: '📚', name: '10 lessons', how: 'Pass 10 lessons.', ok: () => courseStats().pass >= 10 },
  { id: 'lessons-50', ic: '🎓', name: '50 lessons', how: 'Pass 50 lessons.', ok: () => courseStats().pass >= 50 },
  { id: 'lessons-all', ic: '👑', name: 'Whole course', how: 'Pass all 234 lessons.', ok: () => ORDER.length && courseStats().pass >= ORDER.length },
  { id: 'reviews-100', ic: '🔁', name: '100 reviews', how: 'Answer 100 revision cards.', ok: () => S.n.rev >= 100 },
  { id: 'reviews-1000', ic: '♻️', name: '1,000 reviews', how: 'Answer 1,000 revision cards.', ok: () => S.n.rev >= 1000 },
  { id: 'solid-100', ic: '🧠', name: '100 solid', how: 'Make 100 cards solid (3 weeks+ in memory).', ok: () => courseStats().solid >= 100 },
  { id: 'solid-1000', ic: '💎', name: '1,000 solid', how: 'Make 1,000 cards solid.', ok: () => courseStats().solid >= 1000 },
];
