'use strict';
/* The card of our own engines as coach (FHK and Horizon): his threat, the engine's move and why, what it changed, plan, tactics, pawns, the calculation.
 * Used by the coach (coach.js), by "Why FHK played" (play.js) and, for the texts, by Puzzle Lab.  FHKView.card(r), r = answer of Engines.fhk.coach or Engines.horizon.coach */
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // a code is one of Adam's (U022) or a lesson with its title (M23|Interference)
  const own = u => `<a class="ulink" href="#learn/${esc(u.split('|')[0])}">${esc(u.replace('|', ' '))}</a>`;
  const link = codes => { const L = window.AdamLessons, seen = new Set(); const at = u => (u.includes('|') ? u.split('|')[0] : L.MAP[u] && L.MAP[u][0]); return L ? (codes || []).filter(u => at(u) && !seen.has(at(u)) && seen.add(at(u))).slice(0, 2).map(u => (u.includes('|') ? own(u) : L.link(u))).join(', ') : ''; };
  // 90% or more of the moves with this idea were good for Stockfish: a rule. Less: only a pattern.
  const badge = i => (i.pct == null ? '' : i.rule ? `<em class="frule" title="Stockfish agreed in ${i.pct}% of ${i.n} moves">Rule ${i.pct}%</em>` : `<em class="fpat" title="Stockfish agreed in ${i.pct}% of ${i.n} moves: a hint, not a rule">Pattern ${i.pct}%</em>`);
  const row = (mark, cls, text, codes, extra = '') => { const l = link(codes); return `<div class="crow ${cls}"><i>${mark}</i><span>${text}${l ? `<small class="fles">${l}</small>` : ''}</span>${extra}</div>`; };
  const part = (title, h) => (h ? `<h4 class="ch4">${title}</h4>${h}` : '');
  const more = (title, h) => (h ? `<details class="fmore"><summary>${title}</summary>${h}</details>` : '');
  function card(r) {
    const c = r.coach; if (!c) return '';
    const shown = c.ideas.filter(i => i.rule), hints = c.ideas.filter(i => !i.rule && !(i.id.startsWith('C:') && i.pct == null));
    const idea = i => row(i.rule ? '✓' : '•', i.rule ? 'ok' : '', `<b>${esc(i.title)}</b>: ${esc(i.why)}`, i.lessons, badge(i));
    return `<div class="fcard"><p class="flead">${r.reasons.map(esc).join(' ')}</p>${c.quiet ? `<p class="fquiet"><b>Quiet move: ${esc(c.quiet.label)}</b> ${c.quiet.text === c.lead ? '' : esc(c.quiet.text)} ${link(c.quiet.lessons)}</p>` : ''}
      ${c.opening ? part('Opening', row('📖', '', `<b>${esc(c.opening.name)}</b>${c.opening.now ? c.opening.next ? ': this move stays in the course line' : ': the course line ends here or goes another way' : ': the game has left the course line'}`, c.opening.lessons)) : ''}
      ${c.threat ? part('His threat', row(c.threat.real || c.threat.check ? '!' : '•', c.threat.real || c.threat.check ? 'no' : '', esc(c.threat.text), c.threat.real ? c.threat.lessons : [])) : ''}
      ${part('Rules behind the move', shown.map(idea).join(''))}
      ${part('Plan', c.plans.slice(0, 2).map(p => row(p.now ? '▶' : '•', p.now ? 'ok' : '', `<b>${esc(p.name)}</b>${p.now ? ' (this move helps it)' : ''}: ${esc(p.text)}`, p.lessons)).join(''))}
      ${part('Ending', (c.endings || []).map(e => row('•', '', `<b>${esc(e.name)}</b>: ${esc(e.text)}`, e.lessons)).join(''))}
      ${part('What the move changed', c.changes.map(x => row(x.good ? '+' : '−', x.good ? 'ok' : 'no', esc(x.text), x.lessons)).join(''))}
      ${part('Tactics', c.board.map(t => row(t.side === 'mine' ? '🎯' : '!', t.side === 'mine' ? 'ok' : 'no', `<b>${esc(t.name)}</b>: ${esc(t.why)}`, t.lessons)).concat(c.line.map(t => row(t.i % 2 ? '!' : '🎯', t.i % 2 ? 'no' : 'ok', `<b>${esc(t.name)}</b> with ${esc(t.san)}${t.i ? ` (${t.i} half-move${t.i > 1 ? 's' : ''} later)` : ''}: ${esc(t.why)}`, t.lessons))).join(''))}
      ${more('How to find this move', (c.method || []).map((m, i) => row(i + 1, '', `<b>${esc(m.step)}</b>: ${esc(m.text)}`, m.lessons)).join(''))}
      ${more('Patterns (hints: Stockfish agrees less than 90%)', hints.map(idea).join(''))}
      ${more('Pawn structure', c.pawns.map(p => row(p.side === 'mine' ? 'me' : p.side === 'his' ? 'him' : '•', 'fpawn', `<b>${esc(p.text)}</b>. ${esc(p.advice)}`, p.lessons)).join(''))}
      ${more('Course rules', c.kept.map(k => row('✓', 'ok', esc(k.why), [], badge(k))).concat(c.broke.map(k => row('✗', 'no', esc(k.why)))).join(''))}
      ${more('How Horizon counts it', countText(c.count).map(t => row('⚖', '', esc(t))).join(''))}
      ${more(`Calculation: ${r.depth} half-moves deep`, `<p class="fline">${esc(r.line.join(' '))}</p>${c.deep.filter((d, i) => !i || d.changed || i === c.deep.length - 1).map(d => row(d.depth, '', `<b>${esc(d.san)}</b> ${esc(d.line.slice(0, 6).join(' '))}`)).join('')}`)}</div>`;
  }
  // Horizon's own way to value a position: pieces, and the squares they stand on
  const pts = v => (v > 0 ? '+' : v < 0 ? '−' : '') + (Math.abs(v) / 100).toFixed(2);
  function countText(k) {
    if (!k) return [];
    const say = s => `pieces ${pts(s.mat)}, squares ${pts(s.sq)}, together ${pts(s.mat + s.sq)}`, L = [`Now: ${say(k.now)}.`];
    L.push(k.mate ? 'The line ends in checkmate: nothing to count.' : k.end ? `At the end of the line${k.extra.length ? ` and the captures ${k.extra.join(' ')}` : ''}: ${say(k.end)}.` : 'The line ends in a draw by stalemate.');
    if (k.worst) L.push(`My worst-placed piece is the ${k.worst.piece} on ${k.worst.sq} (${pts(k.worst.v)}).${k.worst.to ? ` Its best square now: ${k.worst.to.san} (${pts(k.worst.to.v)}).` : ' It has no better square right now.'}`);
    return L;
  }
  // the student's own move against the engine's
  function verdict(san, t) {
    if (!t || !t.ok) return '';
    const who = esc(t.by || 'FHK');
    if (san === t.adam.san || t.lost < 15) return `<p class="fyou ok">✓ ${esc(san)}${san === t.adam.san ? `: the same move as ${who}.` : `: as good as ${esc(t.adam.san)}.`}</p>`;
    const cost = t.lost > 5000 ? 'allows or misses mate' : `costs ${(t.lost / 100).toFixed(2)} pawns`;
    return `<div class="fyou ${t.lost >= 80 ? 'no' : ''}"><p><b>${esc(san)}</b> ${cost}. ${who}: <b>${esc(t.adam.san)}</b>.${t.costs ? ' ' + esc(t.costs) : ''}</p>
      ${t.missed.map(i => row('✗', 'no', `Missed: <b>${esc(i.title)}</b>${i.why ? ': ' + esc(i.why) : ''}`, i.lessons, badge(i))).join('')}${t.bad.map(b => row('−', 'no', esc(b.text), b.lessons)).join('')}${t.broke.map(b => row('✗', 'no', `Course rule broken: ${esc(b.why)}`)).join('')}</div>`;
  }
  window.FHKView = { card, verdict, countText };
})();
