'use strict';
/* Generated from app/course (tools/build_course_explain.py). Adam's thinking, told in the order the course teaches:
 * opening = the B13 checklist, middlegame = G-S-R-A-I-M (M152-M158), endgame = T-C-P-K-P-M (M184).
 * Only the telling is here: Adam's rules and choice of move are in engines/adam and are not touched. */
window.CourseExplain = (function () {
  const PHASES = {
 "middlegame": {
  "code": "G-S-R-A-I-M",
  "lesson": "M152",
  "title": "The routine for every move",
  "steps": [
   {
    "key": "guard",
    "name": "Guard: what can they do?",
    "lesson": "M153",
    "lines": [
     "Guard: mate threat, attacked pieces, intruders, back rank",
     "Read their last move: What it attacks, what it stopped defending",
     "Stop the mate threat first: Nothing else matters until it is met",
     "Back rank and luft: Make one square before a rook or queen arrives",
     "Stop their wing attack in the centre: Do not copy the pawns"
    ]
   },
   {
    "key": "strike",
    "name": "Strike: forcing moves first",
    "lesson": "M154",
    "lines": [
     "Strike: your checks, captures, loose pieces, focal square near their king",
     "Take what is free: A loose piece is the easiest point",
     "Find the focal square: Two or more attackers on one square",
     "Bring one more piece: Three attackers usually beat two defenders",
     "Break the shield or remove the blocker: Material can be given for the king"
    ]
   },
   {
    "key": "read",
    "name": "Read: kings, centre and pawns",
    "lesson": "M155",
    "lines": [
     "Read: material, kings, centre, weak pawns, passed pawns",
     "The centre sets the pace: Open: pieces and speed; Closed: wings and manoeuvre",
     "Weak pawns are targets: Isolated, doubled and backward pawns",
     "The IQP asks for activity: Its owner attacks, the other side blockades",
     "Opposite castling is a race: Count moves, not pawns"
    ]
   },
   {
    "key": "aim",
    "name": "Aim: choose one target",
    "lesson": "M156",
    "lines": [
     "Aim: their king, your passed pawn, their weak pawn, or your stronger wing",
     "Aim at the king: Only with enough pieces and lines",
     "Aim with a pawn break: It opens the file or diagonal you need",
     "Aim with a wing break: On the side where you are stronger",
     "Aim to make a passer: Push the majority"
    ]
   },
   {
    "key": "improve",
    "name": "Improve and trade wisely",
    "lesson": "M157",
    "lines": [
     "Improve: the least active piece, or a trade that helps you",
     "Improve the worst piece: One better piece improves the whole position",
     "Outposts and the seventh rank: The best homes for knights and rooks",
     "Ahead in material, trade pieces: Keep pawns",
     "Trade queens into a good ending: Only when the ending favours you"
    ]
   },
   {
    "key": "move",
    "name": "Move, check and judge",
    "lesson": "M158",
    "lines": [
     "Move: check the square, their best reply, then judge",
     "Check the square: Count attackers and defenders after the move",
     "Imagine their best reply: Checks and captures first, then their best quiet move",
     "Judge after the line: Material with the take-back, king safety, activity",
     "when you see a good move, look for a better one: Run step 2 once more, and play the better one even if it is only a little better",
     "Spend most of the time on a second look for a better move; a rule only chooses between about equal moves (M158)",
     "Two quiet moves about equal: toward the centre, or a piece nearer to their king (M34)"
    ]
   }
  ]
 },
 "endgame": {
  "code": "T-C-P-K-P-M",
  "lesson": "M184",
  "title": "The routine for every endgame move",
  "steps": [
   {
    "key": "tactics",
    "name": "Tactics",
    "lesson": "M184",
    "lines": [
     "Tactics: their threat, then your forcing moves",
     "Look at their last move: what does it attack or threaten",
     "Look for their checks, promotions and forks, then for yours",
     "In rook endings watch for checks from behind and the skewer",
     "In pawn endings look for a breakthrough for both sides",
     "One missed tactic throws away a whole endgame of good moves"
    ]
   },
   {
    "key": "count",
    "name": "Count",
    "lesson": "M184",
    "lines": [
     "Count: their piece points decide how bold the king can be",
     "Add their pieces without pawns: queen 9, rook 5, bishop 3, knight 3",
     "10 or less: bring the king forward now",
     "More than 10: activate pieces first and keep the king safe",
     "Count material: ahead means trade pieces, behind means trade pawns",
     "Count again after every exchange"
    ]
   },
   {
    "key": "passers",
    "name": "Passers",
    "lesson": "M184",
    "lines": [
     "Passers: stop theirs, push yours",
     "List every passed pawn, yours and theirs",
     "For theirs: can your king enter the square or a piece blockade it",
     "For yours: who escorts it and who can stop it",
     "No passer yet: find the majority that can make one",
     "The passer furthest from their king is the strongest"
    ]
   },
   {
    "key": "king",
    "name": "King",
    "lesson": "M186",
    "lines": [
     "King: towards the centre or the weak pawns"
    ]
   },
   {
    "key": "pieces",
    "name": "Pieces",
    "lesson": "M186",
    "lines": [
     "Pieces: activate or trade"
    ]
   },
   {
    "key": "move",
    "name": "Move",
    "lesson": "M186",
    "lines": [
     "Move: safe square, no stalemate, best reply checked",
     "In endings the count is exact: play the line to the very end",
     "Count moves to queen for both sides before a pawn race",
     "Check whether the new queen arrives with check",
     "Look for stalemate and under-promotion at the end",
     "If you cannot finish the count, choose the safer move"
    ]
   }
  ]
 },
 "opening": {
  "code": "Opening steps",
  "lesson": "B13",
  "title": "What to do in the opening, step by step",
  "steps": [
   {
    "key": "ask",
    "name": "Basic questions before every move",
    "lesson": "B13",
    "lines": [
     "Can my king castle? If yes, which side is safer: where are my pawns intact and the enemy pieces few?",
     "Is any of my pieces or pawns attacked or loose? Protect it, move it, or make a bigger threat.",
     "Can I stop the opponent from castling? Keep their king busy and keep it in the centre.",
     "Am I behind in development? Count my developed pieces and theirs; if behind, develop before attacking.",
     "Am I moving the same piece twice? Do it only for a clear reason: to win material, answer a threat or gain time."
    ]
   },
   {
    "key": "centre",
    "name": "Step 1: take or control the centre",
    "lesson": "B13",
    "lines": [
     "Occupy it with pawns (e4, d4) or control it with pieces.",
     "Ask: which central squares do I hold, and can my pawn there be defended?",
     "Ask: what does my opponent attack in the centre now?"
    ]
   },
   {
    "key": "knights",
    "name": "Step 2: develop the knights",
    "lesson": "B13",
    "lines": [
     "Bring them toward the centre, usually f3 and c3 (f6 and c6 for Black).",
     "Ask: does this square help the centre, and is the knight safe there?"
    ]
   },
   {
    "key": "bishops",
    "name": "Step 3: develop the bishops",
    "lesson": "B13",
    "lines": [
     "Choose an open, active diagonal; do not lock a bishop behind your own pawns.",
     "Ask: what does the bishop look at, and can it be chased away with gain of time?"
    ]
   },
   {
    "key": "king",
    "name": "Step 4: make the king safe and join the rooks",
    "lesson": "B13",
    "lines": [
     "Castle, then clear the back rank (the queen steps to the second rank) so the rooks are connected.",
     "Ask: is it safe to castle on that side?"
    ]
   }
  ]
 }
};
  /* which of Adam's steps belongs to which course step */
  const MAP = {
    opening: { read: 'ask', loose: 'ask', targets: 'ask', safety: 'ask', cands: 'ask', spice: 'ask', calc: 'ask', gate: 'ask', room: 'centre', plan: 'centre', rules: '*', rules2: '*', choose: '*', play: '*' },
    middlegame: { read: 'guard', loose: 'guard', cands: 'strike', spice: 'strike', calc: 'strike', gate: 'strike', room: 'read', plan: 'read', targets: 'aim', rules: 'improve', rules2: 'improve', choose: 'improve', safety: 'move', play: 'move' },
    endgame: { read: 'tactics', cands: 'tactics', spice: 'tactics', calc: 'tactics', gate: 'tactics', loose: 'count', room: 'count', plan: 'passers', targets: 'king', rules: 'pieces', rules2: 'pieces', choose: 'pieces', safety: 'move', play: 'move' },
  };
  /* in the opening the chosen move belongs to the step of the piece that moves (B13 steps 1-4) */
  const openStep = san => (/^N/.test(san) ? 'knights' : /^B/.test(san) ? 'bishops' : /^[OKQR]/.test(san) ? 'king' : 'centre');
  const of = name => PHASES[name] || PHASES.middlegame;
  /* what Adam found for each course step, from its eight-step loop */
  function found(r) {
    const n = i => ((r.loop || []).find(x => x.step === i) || { found: [] }).found;
    const name = PHASES[r.phase && r.phase.name] ? r.phase.name : 'middlegame';
    const src = { read: n(1), loose: n(2), targets: n(3), cands: n(4), spice: n(5), calc: n(6), safety: n(7), choose: (r.reasons || []) };
    const out = {};
    for (const k in src) { const s = MAP[name][k] === '*' ? openStep(r.san) : MAP[name][k]; if (s && src[k].length) out[s] = (out[s] || []).concat(src[k]); }
    return out;
  }
  /* nothing on screen points outside the course: old guide codes become the lesson that teaches them, rule numbers are dropped */
  const ref = h => String(h)
    .replace(/\s*\(U\d{3} safe move\)/g, '')
    .replace(/\s*\((?:[OMTESKXJ][1-9]\d?)(?:, [+\-−]?\d+)?\)/g, '')
    .replace(/\bJ1\/J2\b/g, 'the judgement terms')
    .replace(/\bU\d{3}[a-z]?\b/g, u => (window.AdamLessons && AdamLessons.MAP[u] ? AdamLessons.link(u) : ''))
    .replace(/(?<![#/>\w])(?:M1[4-9]\d|M34|B1[345])\b(?! [A-Z])/g, u => (window.AdamLessons && AdamLessons.MAP[u] ? AdamLessons.link(u) : u));
  return { ref, of, found, key: (phase, g, san) => { const s = MAP[PHASES[phase] ? phase : 'middlegame'][g]; return s === '*' ? openStep(san) : s; } };
})();
