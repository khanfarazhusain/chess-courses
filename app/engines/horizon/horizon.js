/* Horizon in the app's engine list: FARAZ's own engine from the Lightning Chess app (see VERSION.json). Load after ../fhk/fhk-engine.js.
 * Same calls and answers as Engines.fhk; as an opponent it starts from the course's opening book. */
(function () {
  const E = window.Engines;
  // coach: 99 game positions against Stockfish: moves that lose 1.5 or more were 8% with 0.3 s, 3% with 1.5 s, 1% with 3 s
  // 2 to 4 are Horizon's own Bullet, Blitz and Rapid
  const horizon = E.own('horizon', { name: 'Horizon', file: 'horizon/horizon-worker.js', start: { book: true }, coach: { time: 1500, look: 300, quick: 15 },
    levels: [{ depth: 2, time: 5000 }, { depth: 4, time: 150 }, { depth: 6, time: 400 }, { depth: 7, time: 1000 }, { time: 3000 }] });
  E.register('horizon', {
    label: 'Horizon (own engine)', builtin: true, files: [],
    note: 'Built into the app: no download. Our light engine from Lightning Chess, with the course\'s opening book. It says why it played its move.', move: horizon.move,
  });
  E.licences.push(() => '<b>Horizon</b>, this app\'s owner\'s own engine, from the Lightning Chess app.');
})();
