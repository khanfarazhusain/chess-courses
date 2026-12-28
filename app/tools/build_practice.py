#!/usr/bin/env python3
"""Replace the Section 1 examples with practical board tasks.

    python3 app/tools/build_practice.py

The tasks live in tools/part1_practice_data.py. The script checks every task and
updates the lesson files, index.json counts and part1_split.json example lists.
"""
import json
import re
from pathlib import Path

from part1_practice_data import PRACTICE

HERE = Path(__file__).parent
OUT = HERE.parent / 'course'


def bullets(x):
    return sum(1 for ln in x.split('\n') if ln.startswith('- ') or re.match(r'^\d+\. ', ln))


def parse_fen(fen):
    rows = fen.split(' ')[0].split('/')
    assert len(rows) == 8, 'fen needs 8 ranks'
    board = {}
    for ri, row in enumerate(rows):
        f = 0
        for ch in row:
            if ch.isdigit():
                f += int(ch)
            else:
                assert ch in 'KQRBNPkqrbnp', f'bad piece {ch}'
                assert f < 8, 'rank too long'
                board['abcdefgh'[f] + str(8 - ri)] = ch
                f += 1
        assert f == 8, f'rank {8 - ri} has {f} squares'
    return board


def validate(U, tasks):
    assert isinstance(tasks, list) and tasks, U
    for i, e in enumerate(tasks, 1):
        e['id'] = f'{U}.e{i}'
        e['n'] = str(i)
        assert e.get('t') and e.get('task') and e.get('why'), (U, i, 'missing text')
        assert e.get('kind') in ('tap', 'tapset', 'move'), (U, i, 'bad kind')
        B = parse_fen(e['fen'])
        assert len(e['ans']) >= 1, (U, i, 'no answer')
        for a in e['ans']:
            if e['kind'] in ('tap', 'tapset'):
                assert re.fullmatch(r'[a-h][1-8]', a), (U, i, 'bad square', a)
            else:
                assert re.fullmatch(r'[a-h][1-8][a-h][1-8][qrbn]?', a), (U, i, 'bad move', a)
                p = B.get(a[:2])
                white = e['fen'].split(' ')[1] != 'b'
                assert p and (p.isupper() == white), (U, i, 'no own piece on', a[:2])
                assert a[:2] != a[2:4], (U, i, 'move to same square')
        if e['kind'] == 'tapset':
            assert len(e['ans']) >= 2, (U, i, 'tapset needs 2+ squares')
        if e['kind'] == 'tap':
            assert len(set(e['ans'])) == len(e['ans']), (U, i, 'duplicate answers')


def main():
    idx = json.loads((OUT / 'index.json').read_text(encoding='utf-8'))
    p1 = [l['id'] for p in idx['parts'] if p['n'] == 1 for l in p['lessons']]
    assert set(PRACTICE) == set(p1), (set(p1) - set(PRACTICE), set(PRACTICE) - set(p1))
    total_tasks = 0
    for U in p1:
        f = OUT / f'{U}.json'
        d = json.loads(f.read_text(encoding='utf-8'))
        tasks = [dict(t) for t in PRACTICE[U]]
        validate(U, tasks)
        x = [it for s in d['secs'] for it in s['items'] if it['k'] == 'pt'][0]['x']
        need = max(2, bullets(x))
        assert len(tasks) >= need, (U, len(tasks), need)
        d['ex'] = tasks
        d['refs'] = []
        f.write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        total_tasks += len(tasks)
    # refresh the index counts from the lesson files
    totals = dict(idx['totals'])
    for p in idx['parts']:
        for les in p['lessons']:
            d = json.loads((OUT / f"{les['id']}.json").read_text(encoding='utf-8'))
            les['ex'] = len(d['ex'])
    ex_all = board_all = mv_all = 0
    for f in OUT.glob('U*.json'):
        d = json.loads(f.read_text(encoding='utf-8'))
        ex_all += len(d.get('ex', []))
        board_all += sum(1 for e in d.get('ex', []) if 'fen' in e)
        mv_all += sum(1 for e in d.get('ex', []) if 'mv' in e)
    totals['ex'], totals['board'], totals['mv'] = ex_all, board_all, mv_all
    idx['totals'] = totals
    (OUT / 'index.json').write_text(json.dumps(idx, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    # keep the split plan's example numbers in step with the new tasks
    sf = HERE / 'part1_split.json'
    split = json.loads(sf.read_text(encoding='utf-8'))
    counts = {l['id']: l['ex'] for p in idx['parts'] for l in p['lessons']}
    for base, c in split.items():
        for sub in c['lessons']:
            sub['examples'] = list(range(1, counts[base + sub['suffix']] + 1))
    sf.write_text(json.dumps(split, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f'OK: practical examples added to {len(p1)} lessons ({total_tasks} tasks)')


if __name__ == '__main__':
    main()
