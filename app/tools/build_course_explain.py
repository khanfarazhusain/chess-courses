"""Writes app/play/course-explain.js from the lessons. Run from the app folder."""
import json,io
def pts(U):
    d=json.load(open(f'course/{U}.json',encoding='utf-8'))
    return {it['x'].split('\n')[0].strip():it['x'].split('\n') for s in d['secs'] for it in s['items'] if it.get('k')=='pt'}
def line(U,h):
    L=pts(U)[h]; return L[0]+': '+'; '.join(x.lstrip('- ') for x in L[1:3])
def first(U,n=4):
    return [line(U,h) for h in list(pts(U))[:n]]
def step(key,name,lesson,lines): return {'key':key,'name':name,'lesson':lesson,'lines':lines}
B15=pts('B15')
DATA={
 'middlegame':{'code':'G-S-R-A-I-M','lesson':'M152','title':'The routine for every move','steps':[
  step('guard','Guard: what can they do?','M153',first('M153')),
  step('strike','Strike: forcing moves first','M154',first('M154')),
  step('read','Read: kings, centre and pawns','M155',first('M155')),
  step('aim','Aim: choose one target','M156',first('M156')),
  step('improve','Improve and trade wisely','M157',first('M157')),
  step('move','Move, check and judge','M158',first('M158'))]},
 'endgame':{'code':'T-C-P-K-P-M','lesson':'M184','title':'The routine for every endgame move','steps':[
  step('tactics','Tactics come first','M184',[line('M184','Tactics come first'),line('M184','calculate to the end')]),
  step('count','Count: king or pieces first','M184',[line('M184','Count decides king or pieces first')]),
  step('passers','Passers are the plan','M184',[line('M184','Passers are the plan')]),
  step('king','King','B15',first('B15',2)),
  step('pieces','Pieces','B15',[line('B15',h) for h in list(B15)[2:5]]),
  step('move','Move','M184',[line('M184','the routine does not replace known positions'),line('M184','T-C-P-K-P-M')])]},
 'opening':{'code':'Opening checklist','lesson':'B13','title':'The opening: centre, development, piece safety and king safety','steps':[
  step('safety','Piece safety first','B13',[line('B13','Piece safety while developing'),line('B13','Do not give a check that wins nothing'),line('B13','Do not trade to help him develop')]),
  step('centre','Centre and development','B13',[line('B13',h) for h in ['Control the centre','Win the development race','Knights before bishops','A bishop may go first when it pins','When you want c4, play it before Nc3']]),
  step('force','Forcing moves','M154',[line('M154',list(pts('M154'))[0]),line('M154','checks before captures before threats')]),
  step('choose','Choose the move that develops and keeps the king safe','B13',[line('B13','The goals of the opening'),line('B13','Castle early and keep the king safe'),line('B13','Pawn structure basics')]),
  step('move','Move and check','M158',first('M158',3))]}}
js="""'use strict';
/* Generated from app/course (tools/build_course_explain.py). Adam's thinking, told in the order the course teaches:
 * opening = the B13 checklist, middlegame = G-S-R-A-I-M (M152-M158), endgame = T-C-P-K-P-M (M184).
 * Only the telling is here: Adam's rules and choice of move are in engines/adam and are not touched. */
window.CourseExplain = (function () {
  const PHASES = %s;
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
"""%json.dumps(DATA,ensure_ascii=False,indent=1)
open('play/course-explain.js','w',encoding='utf-8',newline='\n').write(js)
