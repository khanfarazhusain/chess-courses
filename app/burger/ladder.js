/* The Burger Ladder: the whole technique, one skill at a time, from beginner to master. Each level: the rule, one solved
   example, two positions with help, then ten alone. Eight right out of ten opens the next level.
   Positions: data/ladder.json (tools/burger/ladder.mjs). The course page and the run are wired in course.js. */
(() => {
  const Bu = window.Burger;
  const L = [
    { name: 'Take what is free', who: 'Beginner', steps: ['mat'],
      learn: ['<b>Count first:</b> cross out equal pieces. Queen 9, rook 5, bishop 3, knight 3, pawn 1.', '<b>Then look for a free piece:</b> one of his pieces that no other piece of his protects.', '<b>Take it</b> if one of your pieces can reach it.'],
      ask: 'Which of his pieces can you take for free?' },
    { name: 'Count attackers and defenders', who: 'Beginner', steps: ['count'],
      learn: ['A protected piece can still be a target.', '<b>Attackers</b> are your pieces that hit it. <b>Defenders</b> are his pieces that can take back.', 'More attackers than defenders: you can usually win it.', 'Start with your cheapest attacker.'],
      ask: 'His piece is protected, but not enough. Which capture do you start with?' },
    { name: 'Checks and mate in one', who: 'Improver', steps: ['tap'],
      learn: ['The king is the biggest target.', '<b>Look at every check you can give.</b>', 'For each check ask: can he move the king, take the checking piece, or block it?', 'If the answer is no three times, it is mate.'],
      ask: 'Find the check that is mate.' },
    { name: 'Two targets at once', who: 'Club player', steps: ['tap'],
      learn: ['He can answer only one threat at a time.', '<b>Fork:</b> one piece attacks two things.', '<b>Pin:</b> his piece cannot move, because something bigger is behind it.', '<b>Skewer:</b> you attack the big piece, it moves, and you take the one behind.', 'First name two targets. Then find the square or line that joins them.'],
      ask: 'Find the move that uses two targets.' },
    { name: 'The five fingers and his side', who: 'Strong player', steps: ['mat', 'tap', 'own'],
      learn: ['Check the five fingers in order: <b>Loose, Lines, Guards, King, Squares</b>.', 'Then <b>look from his side</b>: which of your pieces are weak?', 'Choose your target in this order: his king, then the biggest unprotected piece, then a piece with too few defenders.', 'Before you play, find his best reply.'],
      ask: 'Choose the target, then find the move. Look at his best reply first.' },
    { name: 'Quiet moves and long lines', who: 'Master', steps: ['mat', 'tap', 'own'],
      learn: ['When no check and no capture works, the targets are still there.', 'Look for a <b>quiet move</b> that makes two threats or takes away the last safe square.', 'Look ahead one move at a time. After each move say which square is empty and what is now unprotected.', 'Stop when the board is calm, then count again.'],
      ask: 'Find the best move. It may be quiet.' },
  ];
  const NEED = 8, SIZE = 10;
  const open = () => (typeof P !== 'undefined' && P.unlockAll ? L.length : (Bu.st().ladder || 0) + 1);
  async function items(n, score) {
    const lv = L[n], all = (await Bu.load('ladder'))[n].map(Bu.puzzle), seen = Bu.st().seen;
    const fresh = Bu.shuffle(all.slice(1).filter(p => !seen.includes(p.id))), L2 = [...fresh, ...Bu.shuffle(all.slice(1))].filter((p, i, a) => a.findIndex(q => q.id === p.id) === i);
    const ex = all[0], out = [{ k: 'walk', title: `Level ${n + 1}: the rule`, frames: [{ h: lv.name, fen: ex.fen, me: ex.me, t: lv.learn }] },
      { k: 'walk', title: `Level ${n + 1}: tricks`, frames: [{ h: 'Remember these', fen: ex.fen, me: ex.me, t: window.BurgerDrills.remember(n) }] },
      { k: 'walk', title: 'A solved example', p: ex, frames: Bu.frames.review(ex) }];
    const before = p => lv.steps.map(s => s === 'mat' ? { k: 'mat', fen: p.fen } : s === 'count' ? { k: 'count', fen: p.fen, sq: p.line[0].slice(2, 4) } : { k: 'tap', side: s === 'own' ? 'own' : 'his', p });
    L2.slice(0, 2).forEach((p, i) => out.push(...before(p).map(x => Object.assign(x, { title: `With help ${i + 1} of 2` })), { k: 'move', p, title: `With help ${i + 1} of 2`, hint: `${lv.ask} ${lv.learn[lv.learn.length - 1]}` }));
    L2.slice(2, 2 + SIZE).forEach((p, i) => out.push({ k: 'move', p, title: `Alone ${i + 1} of ${SIZE}`, hint: lv.ask, on: ok => { if (ok) score.ok++; score.done++; } }));
    return out;
  }
  async function run(n) {
    n = Math.max(0, Math.min(L.length - 1, n | 0));
    if (n >= open()) n = open() - 1;
    const score = { ok: 0, done: 0 };
    return { title: `Level ${n + 1}: ${L[n].name}`, items: await items(n, score), back: '#learn/burger/ladder',
      done() { const pass = score.ok >= NEED; if (pass) Bu.st().ladder = Math.max(Bu.st().ladder || 0, n + 1); return pass ? 25 : 5; },
      over: () => { const pass = score.ok >= NEED, next = pass && n + 1 < L.length;
        return `<section class="card tend"><span class="tbig">${pass ? '🏆' : '🔁'}</span><h3>${score.ok} of ${SIZE} alone</h3><p>${pass ? (next ? 'Level passed. The next level is open.' : 'You finished the last level. The burger is yours.') : `You need ${NEED} of ${SIZE}. Read the rule again, then try new positions.`}</p><div class="tnav"><a class="btn ghost" href="#learn/burger/ladder">All levels</a>${next ? `<a class="btn main" href="#learn/burger/ladder/${n + 1}">Level ${n + 2}</a>` : `<a class="btn main" href="#learn/burger/ladder/${n}" data-bucourse="again">Again</a>`}</div></section>`; } };
  }
  const list = () => `<section class="card acpanel"><p><b>From beginner to master.</b> Learn one skill, then solve ${SIZE} positions alone. ${NEED} right opens the next level. After each answer the app shows the targets and why.</p><p><b>♾ Practice without end:</b> under every level. New positions every time, with a clock. Do it until you are a ⭐⭐⭐ master.</p></section>` +
    L.map((l, i) => { const ok = i < open(), done = i < (Bu.st().ladder || 0); return `<a class="card trow ${ok ? '' : 'disabled'}" ${ok ? `href="#learn/burger/ladder/${i}"` : ''}><span class="tpc">${done ? '✅' : ok ? '▶️' : '🔒'}</span><span class="tn"><b>Level ${i + 1}: ${l.name}</b><small>${l.who}${ok ? '' : `. Pass level ${i} first.`}</small></span><span class="tst">›</span></a>` + window.BurgerDrills.links(i); }).join('');
  window.BurgerLadder = { run, list, levels: L };
})();
