"""Give every example in course lessons a stable id (UID.eN) and number (n)."""
import glob
import json
import os

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COURSE = os.path.join(BASE, 'course')
idx_path = os.path.join(COURSE, 'index.json')
with open(idx_path, encoding='utf-8') as f:
    idx = json.load(f)
meta = {}
for p in idx['parts']:
    for l in p['lessons']:
        meta[l['id']] = l

changed = 0
total_fixed = 0
for path in sorted(glob.glob(os.path.join(COURSE, '*.json'))):
    bn = os.path.basename(path)
    if bn == 'index.json':
        continue
    U = bn[:-5]
    with open(path, encoding='utf-8') as f:
        d = json.load(f)
    ex = d.get('ex') or []
    used = {e.get('id') for e in ex if e.get('id')}
    fix = 0
    for i, e in enumerate(ex, 1):
        if not e.get('id'):
            eid = f'{U}.e{i}'
            while eid in used:
                eid += 'x'
            e['id'] = eid
            used.add(eid)
            fix += 1
        if not e.get('n'):
            e['n'] = str(i)
            fix += 1
    if fix:
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(d, f, ensure_ascii=False, separators=(',', ':'))
        changed += 1
        total_fixed += fix
        if U in meta:
            meta[U]['kb'] = round(len(json.dumps(d, ensure_ascii=False, separators=(',', ':'))) / 1024)

with open(idx_path, 'w', encoding='utf-8') as f:
    json.dump(idx, f, ensure_ascii=False, separators=(',', ':'))
print('files changed:', changed, 'missing fields fixed:', total_fixed)
