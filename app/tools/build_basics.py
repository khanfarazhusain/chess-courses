#!/usr/bin/env python3
"""Build the Basics of Chess course (part 1) into app/course and app-pc/course.

    python app/tools/build_basics.py      (or run from app/tools)

Reads tools/basics_l01.py ... basics_l16.py, validates every slide, task and quiz,
writes B01.json ... B16.json and updates course/index.json in both app folders.
"""
import json
import random
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import chess  # noqa: E402
from part1_walk_data import FILES, ALL  # noqa: E402

ROOT = HERE.parents[1]
APPS = [ROOT / 'app', ROOT / 'app-pc']
PASS_PCT = 60
PART_TITLE = 'Basics of Chess'


def load_lessons():
    out = []
    for i in range(1, 17):
        m = __import__(f'basics_l{i:02d}')
        out.append(m.LESSON)
    return out


def chunks(text, limit=320):
    if '\n' in text:
        ends, cs, o = [], 0, 0
        for line in text.split('\n'):
            if o + len(line) - cs > limit and o > cs:
                ends.append(o - 1)
                cs = o
            o += len(line) + 1
        ends.append(len(text))
        return ends
    return [len(text)]


def parse_fen(fen):
    rows = fen.split(' ')[0].split('/')
    assert len(rows) == 8, f'bad fen {fen}'
    for row in rows:
        n = 0
        for ch in row:
            if ch.isdigit():
                assert 1 <= int(ch) <= 8, fen
                n += int(ch)
            else:
                assert ch in 'KQRBNPkqrbnp', (fen, ch)
                n += 1
        assert n == 8, (fen, row)


def check_board(b, fen):
    assert len(fen) == 2 and fen[0] in 'wb', fen
    try:
        b.set_fen(fen + ' - - 0 1')
    except ValueError as e:
        raise AssertionError(f'bad board {fen}: {e}')


def validate_walk(U, walk):
    assert walk, f'{U}: no walk slides'
    for si, st in enumerate(walk):
        assert st['h'].strip(), (U, si, 'no h')
        if st.get('notes') is not None:
            assert isinstance(st['notes'], str) and st['notes'].strip(), (U, si, 'empty notes')
            continue
        parse_fen(st['fen'])
        assert st.get('show') in (None, 'nums', 'names'), (U, si)
        for k, v in st.get('m', []):
            assert k in ('lt', 'dk', 'hl', 'good', 'bad'), (U, si, k)
            for q in v.split():
                assert len(q) == 2 and q[0] in 'abcdefgh' and q[1] in '12345678', (U, si, q)
        for a in st.get('a', []):
            assert len(a) in (3, 4, 5, 6, 7), (U, si, a)
            assert a[0][0] in 'abcdefgh' and a[1][0] in 'abcdefgh', (U, si, a)
            assert a[2] in ('pick', 'his', 'check', 'capture', 'threat', 'out', 'jump'), (U, si, a)
            if len(a) == 5:
                assert len(a[4]) == 2 and a[4][1] in '12345678', (U, si, a)
            if len(a) >= 6 and a[5] is not None:
                assert a[5] in ('q', 'r', 'b', 'n'), (U, si, a)
            if len(a) == 7:
                assert len(a[6]) == 2 and a[6][0] in 'abcdefgh' and a[6][1] in '12345678', (U, si, a)
        for q, t in st.get('lab', []):
            assert len(q) == 2 and q[0] in 'abcdefgh' and q[1] in '12345678', (U, si, q)
        an = st.get('anim')
        assert an in (None, 'files', 'ranks', 'diags', 'arrows') or isinstance(an, dict), (U, si, 'bad anim')
        if isinstance(an, dict):
            assert isinstance(an.get('steps'), list) and an['steps'], (U, si, 'bad anim steps')
            for step in an['steps']:
                assert isinstance(step, list) and len(step) in (2, 3, 4, 5, 6) and step[0], (U, si, step)
                if len(step) >= 4:
                    assert step[3] in (None, 'file', 'area', 'mid', 'none', 'below'), (U, si, step)
                if len(step) >= 5:
                    assert step[4] in (None, 'lt', 'dk'), (U, si, step)
                if len(step) == 6:
                    assert step[5] == 'reset', (U, si, step)
                for q in str(step[1]).split():
                    assert len(q) == 2 and q[0] in 'abcdefgh' and q[1] in '12345678', (U, si, q)
                if len(step) >= 3 and step[2] is not None:
                    for ai in step[2]:
                        assert 0 <= ai < len(st.get('a', [])), (U, si, 'bad arrow index', step)


def validate_tasks(U, ex):
    assert ex, f'{U}: no examples'
    for i, e in enumerate(ex):
        assert e.get('t') and e.get('task') and e.get('why'), (U, i, 'missing text')
        assert e.get('kind') in ('tap', 'tapset', 'move'), (U, i, 'bad kind')
        parse_fen(e['fen'])
        b = chess.Board(e['fen'] + ' - - 0 1' if len(e['fen'].split()) == 2 else e['fen'])
        assert len(e['ans']) >= 1, (U, i, 'no answer')
        for a in e['ans']:
            if e['kind'] in ('tap', 'tapset'):
                assert re.fullmatch(r'[a-h][1-8]', a), (U, i, 'bad square', a)
            else:
                assert re.fullmatch(r'[a-h][1-8][a-h][1-8][qrbn]?', a), (U, i, 'bad move', a)
                try:
                    mv = chess.Move.from_uci(a)
                except ValueError:
                    raise AssertionError((U, i, 'bad uci', a))
                assert mv in b.legal_moves, (U, i, 'illegal move', a, e['fen'], [m.uci() for m in b.legal_moves][:10])
        if e['kind'] == 'tapset':
            assert len(e['ans']) >= 2, (U, i, 'tapset needs 2+ squares')


def build_quiz(U, quiz, rnd):
    out = []
    for qi, q in enumerate(quiz):
        assert q['q'] and q['a'] and q['why'] and len(q['o']) >= 3, (U, qi, 'bad quiz')
        opts = [q['a']] + list(q['o'][:3])
        for o in opts:
            assert isinstance(o, str) and o.strip(), (U, qi, 'empty option')
        assert len(set(opts)) == len(opts), (U, qi, 'duplicate option')
        rnd.shuffle(opts)
        out.append({'q': q['q'], 'opts': opts, 'a': opts.index(q['a']), 'why': q['why']})
    return out


def build():
    lessons = load_lessons()
    part_lessons = []
    totals = {'pt': 0, 'gl': 0, 'para': 0, 'ex': 0, 'ref': 0, 'src': 0, 'board': 0, 'mv': 0, 'cloze': 0, 'simple': 0}
    ids = set()
    built = []
    for les in lessons:
        U = les['id']
        assert U not in ids, U
        ids.add(U)
        assert len(les['walk']) >= 5, (U, 'needs a full board walkthrough')
        validate_walk(U, les['walk'])
        validate_tasks(U, les['ex'])
        quiz = build_quiz(U, les['quiz'], random.Random(U + 'quiz'))
        assert len(quiz) >= 5, (U, 'needs at least 5 quiz questions')
        pts = []
        for i, x in enumerate(les['pts'], 1):
            pts.append({'k': 'pt', 'id': f'{U}.p{i}', 'n': i, 'x': x, 'ch': chunks(x)})
        ex = []
        for i, e in enumerate(les['ex'], 1):
            d = dict(e)
            d['id'] = f'{U}.e{i}'
            d['n'] = str(i)
            ex.append(d)
        d = {'id': U, 'title': les['title'], 'part': 1, 'head': [], 'simple': True,
             'secs': [{'h': les['sec'], 'items': pts}], 'ex': ex, 'refs': [], 'src': [],
             'walk': les['walk'], 'quiz': quiz}
        built.append(d)
        part_lessons.append({'id': U, 'title': les['title'], 'pts': len(pts), 'ex': len(ex), 'qz': len(quiz),
                             'kb': round(len(json.dumps(d, ensure_ascii=False, separators=(',', ':'))) / 1024)})
        totals['pt'] += len(pts)
        totals['ex'] += len(ex)
        totals['board'] += len(ex)
        totals['mv'] += sum(1 for e in ex if e['kind'] == 'move')
        totals['simple'] += 1
        print(f"{U}: {len(pts)} points, {len(les['walk'])} slides, {len(ex)} tasks, {len(quiz)} quiz")
    idx = {'v': 1, 'parts': [{'n': 1, 'title': PART_TITLE, 'lessons': part_lessons},
                              {'n': 2, 'title': 'Opening Phase', 'lessons': []}],
           'glossary': {'id': 'U001', 'title': 'Glossary'}, 'totals': totals}
    for app in APPS:
        out = app / 'course'
        out.mkdir(parents=True, exist_ok=True)
        for old in out.glob('B*.json'):
            old.unlink()
        for d in built:
            (out / f"{d['id']}.json").write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        (out / 'index.json').write_text(json.dumps(idx, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f"OK: {len(built)} lessons written to app/course and app-pc/course")


if __name__ == '__main__':
    build()
