#!/usr/bin/env python3
"""Write the seven middlegame lessons B14A ... B14G and put them after B14 in the course.

    python3 app/tools/build_basics_rooms.py

Reads basics_rooms.py, checks every slide, task and quiz (same checks as build_basics.py), writes course/B14A.json ...,
and updates course/index.json, practice/themes.json and practice/course-ex.json. Safe to run again.
"""
import json
import random

from build_basics import HERE, build_quiz, chunks, validate_tasks, validate_walk
from basics_rooms import LESSONS

APP = HERE.parent


def load(p):
    return json.loads((APP / p).read_text(encoding='utf-8'))


def dump(p, d, ascii_only=False):
    (APP / p).write_text(json.dumps(d, ensure_ascii=ascii_only, separators=(',', ':')), encoding='utf-8')


def clean(slide):
    """The slide without the notes for the engine check."""
    return {k: v for k, v in slide.items() if k != '_keys'}


def check_walk(U, walk):
    """validate_walk knows steps of up to 6 fields: the text under the board is the 7th."""
    short = []
    for w in walk:
        if 'anim' in w:
            for s in w['anim']['steps']:
                assert len(s) == 7 and s[6].strip(), (U, w['h'], s)
            w = dict(w, anim={'ms': 1, 'steps': [s[:5] + (['reset'] if s[5] else []) for s in w['anim']['steps']]})
        short.append(w)
    validate_walk(U, short)


def main():
    idx, themes, prac = load('course/index.json'), load('practice/themes.json'), load('practice/course-ex.json')
    part = idx['parts'][0]
    new = [L['id'] for L in LESSONS]
    old = [l for l in part['lessons'] if l['id'] in new]
    part['lessons'] = [l for l in part['lessons'] if l['id'] not in new]
    tot = idx['totals']
    for l in old:
        moves = sum(1 for e in load(f"course/{l['id']}.json")['ex'] if e['kind'] == 'move')
        for k, n in (('pt', l['pts']), ('ex', l['ex']), ('board', l['ex']), ('mv', moves), ('simple', 1)):
            tot[k] -= n
        prac['totals']['examples'] -= l['ex']
        prac['totals']['kinds']['m'] -= moves
        prac['totals']['kinds']['b'] -= l['ex'] - moves
    prac['order'] = [u for u in prac['order'] if u not in new]
    at = [l['id'] for l in part['lessons']].index('B14') + 1
    pat = prac['order'].index('B14') + 1
    for n, les in enumerate(LESSONS):
        U, walk = les['id'], [clean(w) for w in les['walk']]
        check_walk(U, walk)
        validate_tasks(U, les['ex'])
        quiz = build_quiz(U, les['quiz'], random.Random(U + 'quiz'))
        pts = [{'k': 'pt', 'id': f'{U}.p{i}', 'n': i, 'x': x, 'ch': chunks(x)} for i, x in enumerate(les['pts'], 1)]
        ex = [dict(e, id=f'{U}.e{i}', n=str(i)) for i, e in enumerate(les['ex'], 1)]
        d = {'id': U, 'title': les['title'], 'part': 1, 'head': [], 'simple': True, 'secs': [{'h': les['sec'], 'items': pts}],
             'ex': ex, 'refs': [], 'src': [], 'walk': walk, 'quiz': quiz}
        dump(f'course/{U}.json', d)
        part['lessons'].insert(at + n, {'id': U, 'title': les['title'], 'pts': len(pts), 'ex': len(ex), 'qz': len(quiz),
                                        'kb': round(len(json.dumps(d, ensure_ascii=False, separators=(',', ':'))) / 1024)})
        for k, v in (('pt', len(pts)), ('ex', len(ex)), ('board', len(ex)), ('mv', sum(e['kind'] == 'move' for e in ex)), ('simple', 1)):
            tot[k] += v
        themes[U] = {'themes': ['middlegame'], 'rating': [400, 1400]}
        prac['order'].insert(pat + n, U)
        kinds = ['m' if e['kind'] == 'move' else 'b' for e in ex]
        prac['lessons'][U] = [[e['id'], k, e['t']] for e, k in zip(ex, kinds)]
        prac['totals']['examples'] += len(ex)
        for k in kinds:
            prac['totals']['kinds'][k] += 1
        print(f'{U}: {len(pts)} points, {len(walk)} slides, {sum(len(w["anim"]["steps"]) for w in walk if "anim" in w)} steps, {len(ex)} tasks, {len(quiz)} quiz')
    dump('course/index.json', idx)
    dump('practice/themes.json', themes)
    dump('practice/course-ex.json', prac, ascii_only=True)


if __name__ == '__main__':
    main()
