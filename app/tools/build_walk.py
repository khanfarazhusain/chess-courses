#!/usr/bin/env python3
"""Add the Section 1 board walkthrough (`walk`) to each split lesson file.

    python3 app/tools/build_walk.py

The slides live in tools/part1_walk_data.py. Every split lesson must have at least one slide per
point line: the lead line (unless it is only a heading ending in ":") and every bullet or numbered step.
"""
import json
from pathlib import Path

from part1_walk_data import WALK

HERE = Path(__file__).parent
OUT = HERE.parent / 'course'


def needed_slides(x):
    lines = [ln for ln in x.split('\n') if ln.strip()]
    if len(lines) == 1:
        return 1
    bullets = len(lines) - 1
    return bullets + (0 if lines[0].rstrip().endswith(':') else 1)


def main():
    idx = json.loads((OUT / 'index.json').read_text(encoding='utf-8'))
    p1 = [l['id'] for p in idx['parts'] if p['n'] == 1 for l in p['lessons']]
    assert set(WALK) == set(p1), (set(p1) - set(WALK), set(WALK) - set(p1))
    total = 0
    for U in p1:
        f = OUT / f'{U}.json'
        d = json.loads(f.read_text(encoding='utf-8'))
        w = WALK[U]
        pts = [it for s in d['secs'] for it in s['items'] if it['k'] == 'pt']
        need = sum(needed_slides(it['x']) for it in pts)
        assert len(w) >= need, (U, len(w), need)
        for st in w:
            assert st['h'].strip(), U
            assert st['fen'].count('/') == 7, (U, st['fen'])
            assert st.get('show') in (None, 'nums', 'names'), U
            for k, v in st.get('m', []):
                assert k in ('lt', 'dk', 'hl', 'good', 'bad'), (U, k)
                for q in v.split():
                    assert len(q) == 2 and q[0] in 'abcdefgh' and q[1] in '12345678', (U, q)
            for a in st.get('a', []):
                assert len(a) in (3, 4, 5), (U, a)
                assert a[0][0] in 'abcdefgh' and a[1][0] in 'abcdefgh', (U, a)
                assert a[2] in ('pick', 'his', 'check', 'capture', 'threat', 'out', 'jump'), (U, a)
                if len(a) == 5:
                    assert len(a[4]) == 2 and a[4][0] in 'abcdefgh' and a[4][1] in '12345678', (U, a)
            an = st.get('anim')
            assert an in (None, 'files', 'ranks', 'diags', 'arrows') or isinstance(an, dict), (U, 'bad anim')
            if isinstance(an, dict):
                assert isinstance(an.get('steps'), list) and an['steps'], (U, 'bad anim steps')
                for step in an['steps']:
                    assert isinstance(step, list) and len(step) in (2, 3, 4, 5, 6) and step[0], (U, 'bad anim step')
                    if len(step) >= 4:
                        assert step[3] in ('file', 'area', 'mid', 'none', 'below'), (U, 'bad anim step place')
                    if len(step) >= 5:
                        assert step[4] in (None, 'lt', 'dk'), (U, 'bad anim step style')
                    if len(step) == 6:
                        assert step[5] == 'reset', (U, 'bad anim step reset')
                    for q in str(step[1]).split():
                        assert len(q) == 2 and q[0] in 'abcdefgh' and q[1] in '12345678', (U, q)
        d['walk'] = w
        f.write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        total += len(w)
    print(f'OK: walk slides added to {len(p1)} lessons ({total} slides)')


if __name__ == '__main__':
    main()
