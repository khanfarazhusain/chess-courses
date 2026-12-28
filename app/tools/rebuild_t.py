"""Rebuild only Opening Training (T01-T08) lesson JSONs and index metadata from opening_t.py."""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import opening_t  # noqa: E402

BASE = os.path.dirname(HERE)
COURSE = os.path.join(BASE, 'course')

idx_path = os.path.join(COURSE, 'index.json')
with open(idx_path, encoding='utf-8') as f:
    idx = json.load(f)
totals = idx['totals']
part5 = next(p for p in idx['parts'] if p['n'] == 5)
meta_by_id = {x['id']: x for x in part5['lessons']}

for les in opening_t.LESSONS:
    U = les['id']
    path = os.path.join(COURSE, U + '.json')
    with open(path, encoding='utf-8') as f:
        d = json.load(f)
    old_ex = len(d.get('ex', []))
    d['walk'] = les['walk']
    d['ex'] = [dict(e, id=f'{U}.e{i}', n=str(i)) for i, e in enumerate(les['ex'], 1)]
    new_ex = len(d['ex'])
    delta = new_ex - old_ex
    totals['ex'] += delta
    totals['board'] += delta
    totals['mv'] += delta
    meta = meta_by_id[U]
    meta['ex'] = new_ex
    meta['kb'] = round(len(json.dumps(d, ensure_ascii=False, separators=(',', ':'))) / 1024)
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(d, f, ensure_ascii=False, separators=(',', ':'))
    print(U, 'walk', len(d['walk']), 'ex', old_ex, '->', new_ex)

with open(idx_path, 'w', encoding='utf-8') as f:
    json.dump(idx, f, ensure_ascii=False, separators=(',', ':'))
print('updated index totals ex/board/mv =', totals['ex'], totals['board'], totals['mv'])
