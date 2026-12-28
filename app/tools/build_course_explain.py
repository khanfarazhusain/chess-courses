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
def text(U,h): return pts(U)[h]
TAKE=text('B13','takeaway:')
def block(head,n=None):
    i=next(k for k,x in enumerate(TAKE) if x.startswith(head)); out=[]
    for x in TAKE[i+1:]:
        if not x.strip() or x.startswith(('Step ','Repeat','1-','2-','3-')): break
        out.append(x.lstrip('- '))
    return out[:n]
def every(U,h,word):
    return next(x.lstrip('- ') for x in text(U,h) if x.lstrip('- ').startswith(word+':'))
def head(start): return next(x for x in TAKE if x.startswith(start))
G=lambda w:every('M161','Every move, G-S-R-A-I-M',w)
E=lambda w:every('M186','Every move, T-C-P-K-P-M',w)
def det(U,h): return [x.lstrip('- ') for x in text(U,h)[1:]]
DATA={
 'middlegame':{'code':'G-S-R-A-I-M','lesson':'M152','title':'The routine for every move','steps':[
  step(k,n,l,[G(w)]+first(l,4)) for k,n,l,w in [('guard','Guard: what can they do?','M153','Guard'),('strike','Strike: forcing moves first','M154','Strike'),('read','Read: kings, centre and pawns','M155','Read'),('aim','Aim: choose one target','M156','Aim'),('improve','Improve and trade wisely','M157','Improve'),('move','Move, check and judge','M158','Move')]]},
 'endgame':{'code':'T-C-P-K-P-M','lesson':'M184','title':'The routine for every endgame move','steps':[
  step('tactics','Tactics','M184',[E('Tactics')]+det('M184','Tactics come first')),
  step('count','Count','M184',[E('Count')]+det('M184','Count decides king or pieces first')),
  step('passers','Passers','M184',[E('Passers')]+det('M184','Passers are the plan')),
  step('king','King','M186',[E('King')]),
  step('pieces','Pieces','M186',[E('Pieces')]),
  step('move','Move','M186',[E('Move')]+det('M184','calculate to the end'))]},
 'opening':{'code':'Opening steps','lesson':'B13','title':'What to do in the opening, step by step','steps':[
  step('ask','Basic questions before every move','B13',[x[3:] for x in TAKE if x[:3] in ('1. ','2. ','3. ','4. ','5. ')][:5]),
  step('centre','Step 1: take or control the centre','B13',block('Step 1:')),
  step('knights','Step 2: develop the knights','B13',block('Step 2:')),
  step('bishops','Step 3: develop the bishops','B13',block('Step 3:')),
  step('king','Step 4: make the king safe and join the rooks','B13',block('Step 4:'))]}}
js="""'use strict';
/* Generated from app/course (tools/build_course_explain.py). Adam's thinking, told in the order the course teaches:
 * opening = the B13 checklist, middlegame = G-S-R-A-I-M (M152-M158), endgame = T-C-P-K-P-M (M184).
 * Only the telling is here: Adam's rules and choice of move are in engines/adam and are not touched. */
window.CourseExplain = (function () {
  const PHASES = %s;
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
    .replace(/\\s*\\(U\\d{3} safe move\\)/g, '')
    .replace(/\\s*\\((?:[OMTESKXJ][1-9]\\d?)(?:, [+\\-−]?\\d+)?\\)/g, '')
    .replace(/\\bJ1\\/J2\\b/g, 'the judgement terms')
    .replace(/\\bU\\d{3}[a-z]?\\b/g, u => (window.AdamLessons && AdamLessons.MAP[u] ? AdamLessons.link(u) : ''));
  return { ref, of, found, key: (phase, g, san) => { const s = MAP[PHASES[phase] ? phase : 'middlegame'][g]; return s === '*' ? openStep(san) : s; } };
})();
"""%json.dumps(DATA,ensure_ascii=False,indent=1)
open('play/course-explain.js','w',encoding='utf-8',newline='\n').write(js)
