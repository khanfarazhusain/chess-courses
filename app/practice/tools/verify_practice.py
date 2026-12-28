"""Check that the Practice tab misses no course example, and that its puzzle data is sound.

1. Reads every lesson markdown in unified-course/lessons (the source, not the app data) and lists
   every "### Example N" heading and every "same position and line as U### Example N" pointer.
2. Checks each one is a Section 1 exercise of that lesson in app/practice/course-ex.json, that no
   extra or duplicate id is there, and that the exercise can be shown (it exists in app/course/U###.json
   with the same title and kind).
3. Checks every lesson has a theme for Section 2 and that the offline Lichess pack loads.
4. With python-chess installed: every "find the move" answer is legal in its board, and every offline
   puzzle's solution is legal from its FEN.
Exit code 0 = all checks pass.  Run: python3 app/practice/tools/verify_practice.py
"""
import glob, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.abspath(os.path.join(HERE, '..', '..'))
ROOT = os.path.dirname(APP)
fails = []
def bad(msg):
    fails.append(msg)
    if len(fails) <= 40: print('FAIL', msg)

try:
    import chess
except ImportError:
    chess = None

# 1. the source: lesson markdown
src = {}          # U -> list of (id, repeat?)
titles = {}
for fn in sorted(glob.glob(os.path.join(ROOT, 'unified-course', 'lessons', 'part-*', 'U*.md'))):
    U = re.match(r'(U\d{3}[a-z]?)', os.path.basename(fn)).group(1)
    if U in ('U001', 'U002'):
        continue  # glossary and course guide are not lessons in the app
    lst = []
    for line in open(fn, encoding='utf-8'):
        m = re.match(r'### Example (\d+) · (.*?)(?: `\[[^\]]*\]`)?\s*$', line)
        if m:
            lst.append((f'{U}.e{m.group(1)}', 0)); titles[f'{U}.e{m.group(1)}'] = m.group(2).strip()
            continue
        m = re.search(r'is the same position and line as (U\d{3}[a-z]?) Example (\d+)', line)
        if m:
            lst.append((f'{m.group(1)}.e{m.group(2)}', 1))
    src[U] = lst
# Section 1 is split into one lesson per point (same split as app/tools/part1_split.json).
split = json.load(open(os.path.join(APP, 'tools', 'part1_split.json')))
for base, c in split.items():
    src.pop(base, None)
    for sub in c['lessons']:
        nb = base + sub['suffix']
        lst = []
        for i, en in enumerate(sub.get('examples', []), 1):
            oid, nid = f'{base}.e{en}', f'{nb}.e{i}'
            titles[nid] = titles[oid]
            lst.append((nid, 0))
        src[nb] = lst
n_ex = sum(1 for v in src.values() for _, r in v if not r)
n_ref = sum(1 for v in src.values() for _, r in v if r)

# 2. the practice list
P = json.load(open(os.path.join(APP, 'practice', 'course-ex.json')))
L = P['lessons']
for U, lst in src.items():
    want = sorted(lst)
    have = sorted((e[0], 1 if len(e) > 3 else 0) for e in L.get(U, []))
    if want != have:
        miss = set(want) - set(have); extra = set(have) - set(want)
        bad(f'{U}: section 1 differs from the lesson; missing {sorted(miss)[:5]} extra {sorted(extra)[:5]}')
for U in L:
    if U not in src: bad(f'{U}: in practice but not a lesson')
ids = [e[0] for lst in L.values() for e in lst if len(e) == 3]
if len(ids) != len(set(ids)): bad('an example is listed twice as an original')

LES = {}
def lesson(U):
    if U not in LES:
        LES[U] = json.load(open(os.path.join(APP, 'course', U + '.json')))
    return LES[U]
kinds = {'m': 0, 'b': 0, 't': 0}; legal = 0
for U, lst in L.items():
    for e in lst:
        eid, k = e[0], e[1]
        ex = next((x for x in lesson(eid.split('.')[0])['ex'] if x['id'] == eid), None)
        if not ex:
            bad(f'{U}: {eid} has no data in app/course'); continue
        if ex['t'].strip().rstrip('.') != titles.get(eid, '').strip().rstrip('.') and \
           re.sub(r'\W', '', ex['t'].lower()) != re.sub(r'\W', '', titles.get(eid, '').lower()):
            bad(f'{eid}: title differs: {ex["t"]!r} vs {titles.get(eid)!r}')
        kk = 'm' if ex.get('fen') and ex.get('mv') else 'b' if ex.get('fen') and not ex.get('bk') else 't'
        if kk != k: bad(f'{eid}: kind {k} but data says {kk}')
        if len(e) == 3: kinds[k] += 1
        if e[2] != ex['t']: bad(f'{eid}: title in practice list differs')
        if not any(n == 'Line' or n == 'Idea' for n, _ in ex['f']): bad(f'{eid}: no answer text')
        if chess and k == 'm' and len(e) == 3:
            b = chess.Board(ex['fen'] + ' - - 0 1')
            try:
                mv = chess.Move.from_uci(ex['mv'][0])
                if mv in b.legal_moves or chess.Board(ex['fen'] + ' KQkq - 0 1').is_legal(mv): legal += 1
                else: bad(f'{eid}: answer {ex["mv"]} not legal')
            except Exception as er:
                bad(f'{eid}: answer {ex["mv"]}: {er}')

# 3. section 2 themes and the offline pack
T = json.load(open(os.path.join(APP, 'practice', 'themes.json')))
order = P['order']
for U in order:
    if not T.get(U, {}).get('themes'): bad(f'{U}: no Lichess theme')
pk = json.load(open(os.path.join(APP, 'practice', 'lichess', 'index.json')))
offline = set(pk['themes'])
no_off = [U for U in order if not any(t in offline or t == 'mix' for t in T[U]['themes'])]
npz = 0; seen = set()
for t in pk['themes']:
    arr = json.load(open(os.path.join(APP, 'practice', 'lichess', t + '.json')))
    if len(arr) != pk['themes'][t]: bad(f'pack {t}: count differs')
    for pid, fen, sol, r in arr:
        if pid in seen: continue
        seen.add(pid); npz += 1
        if chess:
            b = chess.Board(fen)
            try:
                for u in sol.split(): b.push_uci(u)
            except Exception:
                bad(f'puzzle {pid}: solution not legal')

print()
print(f'Lessons read from markdown: {len(src)}')
print(f'Course examples in the lessons: {n_ex} (+ {n_ref} "same position" repeats)')
print(f'Section 1 exercises: {len(ids)} originals; kinds: find-the-move {kinds["m"]}, board {kinds["b"]}, text {kinds["t"]}')
if chess: print(f'Find-the-move answers legal on their board: {legal} of {kinds["m"]}')
print(f'Section 2: {len(order)} lessons with themes; offline pack {npz} unique puzzles in {len(offline)} themes;'
      f' {len(no_off)} lessons rely on the online Lichess feed only: {" ".join(no_off)}')
print('ALL CHECKS PASS' if not fails else f'{len(fails)} FAILURES')
sys.exit(1 if fails else 0)
