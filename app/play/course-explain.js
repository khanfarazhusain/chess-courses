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
     "Check the square: Count attackers and defenders after the move",
     "Imagine their best reply: Checks and captures first",
     "Judge after the line: Material with the take-back, king safety, activity",
     "when you see a good move, look for a better one: Run step 2 once more"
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
    "name": "Tactics come first",
    "lesson": "M184",
    "lines": [
     "Tactics come first: Look at their last move: what does it attack or threaten; Look for their checks, promotions and forks, then for yours",
     "calculate to the end: In endings the count is exact: play the line to the very end; Count moves to queen for both sides before a pawn race"
    ]
   },
   {
    "key": "count",
    "name": "Count: king or pieces first",
    "lesson": "M184",
    "lines": [
     "Count decides king or pieces first: Add their pieces without pawns: queen 9, rook 5, bishop 3, knight 3; 10 or less: bring the king forward now"
    ]
   },
   {
    "key": "passers",
    "name": "Passers are the plan",
    "lesson": "M184",
    "lines": [
     "Passers are the plan: List every passed pawn, yours and theirs; For theirs: can your king enter the square or a piece blockade it"
    ]
   },
   {
    "key": "king",
    "name": "King",
    "lesson": "B15",
    "lines": [
     "What the endgame is like: Few pieces are left; the queens are often gone.; There may be 4-5 pawns from both sides, but not necessarily.",
     "Activate your king first or your pieces first?: If the opponent's rooks, bishops and knights together are worth more than 10 points: activate the pieces by value. Rook first, then the king (bring it to the centre), then the bishop and the knight.; If the opponent's rooks, bishops and knights together are worth less than 10 points: activate the king first (move it to the centre), then the rook, then the knight or the bishop."
    ]
   },
   {
    "key": "pieces",
    "name": "Pieces",
    "lesson": "B15",
    "lines": [
     "Passed pawns and opposition: A passed pawn has no enemy pawn in front of it or on the two neighbouring files.; Push it, protect it with your king or rook, and clear the square in front.",
     "King and pawn against king: If the attacking king reaches the 6th rank in front of its pawn, the pawn usually promotes.; Use the key squares in front of the pawn: control them with the king first, then push.",
     "Rook endgames: Put your rook behind a passed pawn (yours or the enemy's) so it grows stronger as it advances.; Use the rook to cut off the enemy king along a file or rank."
    ]
   },
   {
    "key": "move",
    "name": "Move",
    "lesson": "M184",
    "lines": [
     "the routine does not replace known positions: First recognise the position: square, Lucena, Philidor, Vancura, wrong bishop; When you know the result, play the method, not the routine",
     "T-C-P-K-P-M: Say six words before each move: Tactics, Count, Passers, King, Pieces, Move; Always in this order: a later step never cancels an earlier one"
    ]
   }
  ]
 },
 "opening": {
  "code": "Opening checklist",
  "lesson": "B13",
  "title": "The opening: centre, development, piece safety and king safety",
  "steps": [
   {
    "key": "safety",
    "name": "Piece safety first",
    "lesson": "B13",
    "lines": [
     "Piece safety while developing: Every piece and pawn should be protected: at least as many defenders as attackers.; Before you move, check which of your pieces or pawns are attacked and undefended.",
     "Do not give a check that wins nothing: A check is good only if it wins something, mates, or helps your development.; If a small pawn move blocks it and hits your piece, you lose time.",
     "Do not trade to help him develop: Look at the recapture: which piece of his comes out with it?; Do not give your developed piece so that a new piece of his gets to a good square."
    ]
   },
   {
    "key": "centre",
    "name": "Centre and development",
    "lesson": "B13",
    "lines": [
     "Control the centre: Put a pawn in the centre: e4 or d4 for White; e5 or d5 for Black.; Support it with another pawn or piece.",
     "Win the development race: Each move should develop a new piece or make your king safe.; Aim to have both knights, both bishops, your king castled, and your rooks connected by about move 8-10.",
     "Knights before bishops: Usually develop knights first (Nf3/Nc3 or Nf6/Nc6).; Knights are short-range and need good central squares early.",
     "A bishop may go first when it pins: Knights before bishops is the usual order.; But a bishop that pins a knight to the queen or king can go out first.",
     "When you want c4, play it before Nc3: In 1.d4 d5 openings the c-pawn attacks the centre from c4.; A knight on c3 stands in front of the c2 pawn and blocks it."
    ]
   },
   {
    "key": "force",
    "name": "Forcing moves",
    "lesson": "M154",
    "lines": [
     "Take what is free: A loose piece is the easiest point",
     "checks before captures before threats: The reply is most forced after a check"
    ]
   },
   {
    "key": "choose",
    "name": "Choose the move that develops and keeps the king safe",
    "lesson": "B13",
    "lines": [
     "The goals of the opening: Fight for the centre with pawns and pieces.; Develop your minor pieces (knights and bishops) to active squares.",
     "Castle early and keep the king safe: Develop the pieces between king and rook quickly, then castle.; Do not move the pawns in front of your castled king (f, g, h) without a real reason: they are the shield.",
     "Pawn structure basics: Do: keep pawns connected and supporting each other; control the centre; avoid unnecessary pawn moves.; Avoid doubled pawns (two pawns on the same file), isolated pawns (no friendly pawn on the next file), backward pawns (left behind and hard to defend), and holes (squares in front of pawns that no pawn can defend)."
    ]
   },
   {
    "key": "move",
    "name": "Move and check",
    "lesson": "M158",
    "lines": [
     "Check the square: Count attackers and defenders after the move",
     "Imagine their best reply: Checks and captures first",
     "Judge after the line: Material with the take-back, king safety, activity"
    ]
   }
  ]
 }
};
  /* which of Adam's steps belongs to which course step */
  const MAP = {
    opening: { read: 'safety', loose: 'safety', room: 'centre', targets: 'centre', plan: 'centre', cands: 'force', spice: 'force', calc: 'force', gate: 'force', rules: 'choose', rules2: 'choose', choose: 'choose', safety: 'move', play: 'move' },
    middlegame: { read: 'guard', loose: 'guard', cands: 'strike', spice: 'strike', calc: 'strike', gate: 'strike', room: 'read', plan: 'read', targets: 'aim', rules: 'improve', rules2: 'improve', choose: 'improve', safety: 'move', play: 'move' },
    endgame: { read: 'tactics', cands: 'tactics', spice: 'tactics', calc: 'tactics', gate: 'tactics', loose: 'count', room: 'count', plan: 'passers', targets: 'king', rules: 'pieces', rules2: 'pieces', choose: 'pieces', safety: 'move', play: 'move' },
  };
  const of = name => PHASES[name] || PHASES.middlegame;
  /* what Adam found for each course step, from its eight-step loop */
  function found(r) {
    const n = i => ((r.loop || []).find(x => x.step === i) || { found: [] }).found;
    const name = PHASES[r.phase && r.phase.name] ? r.phase.name : 'middlegame';
    const src = { read: n(1), loose: n(2), targets: n(3), cands: n(4), spice: n(5), calc: n(6), safety: n(7), choose: (r.reasons || []) };
    const out = {};
    for (const k in src) { const s = MAP[name][k]; if (s && src[k].length) out[s] = (out[s] || []).concat(src[k]); }
    return out;
  }
  return { of, found, key: (phase, g) => (MAP[PHASES[phase] ? phase : 'middlegame'] || {})[g] };
})();
