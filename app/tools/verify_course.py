#!/usr/bin/env python3
"""Check that the app's course data holds every lesson, point and example of the unified course.

    python3 app/tools/verify_course.py      (from the repository root)

The check works from the lesson files, not from the build script: each non-empty line of each lesson
(outside example boxes) must be rebuilt exactly from the JSON, and each example box must match word for
word. It also checks the lesson order against SYLLABUS.md and that every review id is unique.
"""
import collections
import glob
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / 'unified-course'
OUT = ROOT / 'app' / 'course'
errors = []


def err(msg):
    errors.append(msg)


def json_lines(d):
    """Every line of the lesson as the JSON can print it back."""
    lines = [f"# {d['id']} · {d['title']}"] + list(d['head'])
    boxes = []
    for s in d['secs']:
        if not s.get('auto'):
            lines.append('## ' + s['h'])
        for it in s['items']:
            if it['k'] == 'pt':
                tag = f" `[{', '.join(it['tags'])}]`" if it['tags'] else ''
                lines.append(f"{it['n']}. {it['x']}{tag}")
            elif it['k'] == 'gl':
                lines.append(f"| {it['n']} | **{it['term']}** | {it['alts']} | {it['def']} | {it['link']} |")
            else:
                lines.append(it['x'])
    if d['ex'] or d['refs']:
        lines.append('## Examples')
    for e in d['ex']:
        tag = f" `[{', '.join(e['tags'])}]`" if e.get('tags') else ''
        lines.append(f"### Example {e['n']} · {e['t']}{tag}")
        if 'f' in e:
            boxes.append(' '.join(w for f in e['f'] for w in (f[0] + ': ' + f[1]).split()))
    for r in d['refs']:
        lines.append('- ' + r['text'])
    if d['src']:
        lines.append('## Where each part comes from')
    lines += ['- ' + x for x in d['src']]
    return lines, boxes


def md_lines(path):
    lines, boxes, cur, inbox = [], [], [], False
    for ln in path.read_text().splitlines():
        if ln.startswith('```'):
            if inbox:
                boxes.append(' '.join(' '.join(cur).split()))
                cur = []
            inbox = not inbox
            continue
        if inbox:
            cur.append(ln)
        elif ln.strip():
            lines.append(ln.rstrip())
    return lines, boxes


def merge_split(base, c, subs):
    """Rebuild a Section 1 lesson from its small lessons and check the small lessons themselves."""
    bypt, exs = [], []
    for sub, d in subs:
        sid = base + sub['suffix']
        if d.get('id') != sid or d.get('part') != 1 or d.get('title') != sub['title']:
            err(f'{sid}: wrong id, part or title')
        pts = [it for s in d.get('secs', []) for it in s.get('items', []) if it['k'] == 'pt']
        if len(pts) != 1 or len(d.get('secs', [])) != 1:
            err(f'{sid}: must hold exactly one point in one section')
            continue
        w = d.get('walk')
        lines = [x for x in pts[0]['x'].split(chr(10)) if x.strip()]
        need = 1 if len(lines) == 1 else len(lines) - 1 + (0 if lines[0].rstrip().endswith(':') else 1)
        if not isinstance(w, list) or len(w) < need:
            err(f'{sid}: board walkthrough has {len(w) if isinstance(w, list) else 0} slides, needs {need}')
        else:
            for st in w:
                if not st.get('h') or str(st.get('fen', '')).count('/') != 7:
                    err(f'{sid}: bad board walkthrough slide'); break
        it2 = dict(pts[0])
        it2['n'] = sub['point']
        bypt.append((sub['point'], d['secs'][0]['h'], it2))
        from part1_practice_data import PRACTICE
        want = PRACTICE.get(sid, [])
        if len(d.get('ex', [])) != len(want):
            err(f'{sid}: {len(d.get("ex", []))} practical examples, expected {len(want)}')
        for i, e in enumerate(d.get('ex', [])):
            if e.get('id') != f'{sid}.e{i + 1}' or e.get('kind') not in ('tap', 'tapset', 'move') or str(e.get('fen', '')).count('/') != 7 or not e.get('task') or not e.get('why') or not e.get('ans'):
                err(f'{sid}: bad practical example {e.get("id")}')
                break
            e2 = dict(e)
            e2['n'] = str(i + 1)
            exs.append((e2['n'], e2))
    bypt.sort(key=lambda x: x[0])
    exs.sort(key=lambda x: x[0])
    secs = []
    for _n, h, it in bypt:
        if not secs or secs[-1]['h'] != h:
            secs.append({'h': h, 'items': []})
        secs[-1]['items'].append(it)
    d0 = subs[0][1]
    merged = {'id': base, 'title': c['title'], 'part': 1, 'head': d0['head'], 'secs': secs,
              'ex': [e for _n, e in exs], 'refs': [], 'src': d0['src']}
    if d0.get('simple'):
        merged['simple'] = True
    return merged


def main():
    syl = re.findall(r'^- \*\*\[(U\d{3}[a-z]?)\]\((lessons/[^)]*)\)', (SRC / 'SYLLABUS.md').read_text(), re.M)
    split = json.loads((Path(__file__).parent / 'part1_split.json').read_text())
    idx = json.loads((OUT / 'index.json').read_text())
    # U001 (glossary) and U002 (how the course is built) are shown outside the lesson list, not as lessons
    app_order = [l['id'] for p in idx['parts'] for l in p['lessons']]
    want_order = []
    for u, _ in syl:
        if u in ('U001', 'U002'):
            continue
        if u in split:
            want_order += [u + s['suffix'] for s in split[u]['lessons']]
        else:
            want_order.append(u)
    if app_order != want_order:
        err('lesson order in index.json differs from SYLLABUS.md (or the Section 1 split)')
    files = sorted(glob.glob(str(SRC / 'lessons/*/*.md')))
    if len(files) != len(syl):
        err(f'{len(files)} lesson files but {len(syl)} lessons in SYLLABUS')
    ids = collections.Counter()
    n = collections.Counter()
    for U, rel in syl:
        path = SRC / rel
        subs = []
        if U in split:
            ok = True
            for sub in split[U]['lessons']:
                jf = OUT / f"{U}{sub['suffix']}.json"
                if not jf.exists():
                    err(f'{U}{sub["suffix"]}: no app file'); ok = False; break
                subs.append((sub, json.loads(jf.read_text())))
            if not ok:
                continue
            d = merge_split(U, split[U], subs)
            n['lessons'] += len(subs)
        else:
            jf = OUT / f'{U}.json'
            if not jf.exists():
                err(f'{U}: no app file'); continue
            d = json.loads(jf.read_text())
            n['lessons'] += 1
        jl, jb = json_lines(d)
        ml, mb = md_lines(path)
        if d.get('simple'):
            # the theory of this lesson is shown in the simple edition: its points and section headings are
            # checked against the lesson file by unified-course/tools/verify_simple.py; everything else is checked here
            def drop_theory(lines):
                out, inside = [], False
                for x in lines:
                    if x.startswith('## '):
                        inside = x not in ('## Examples', '## Where each part comes from')
                        if inside:
                            continue
                    if inside and not x.startswith('|'):
                        continue
                    out.append(x)
                return out
            ml, jl = drop_theory(ml), drop_theory(jl)
            n['lessons in the simple edition'] += 1
        if U in split:
            # Section 1 examples were replaced by practical board tasks, so the Examples part of the
            # source lesson is not compared; the tasks themselves are checked in merge_split.
            def drop_examples(lines):
                out, inside = [], False
                for x in lines:
                    if x.startswith('## '):
                        inside = x == '## Examples'
                        if inside:
                            continue
                    if not inside:
                        out.append(x)
                return out
            ml, jl = drop_examples(ml), drop_examples(jl)
            mb, jb = [], []
        miss = collections.Counter(ml) - collections.Counter(jl)
        extra = collections.Counter(jl) - collections.Counter(ml)
        for x in miss:
            err(f'{U}: line missing in app data: {x[:120]}')
        for x in extra:
            err(f'{U}: line in app data not in lesson: {x[:120]}')
        if jb != mb:
            err(f'{U}: example boxes differ ({len(jb)} in app, {len(mb)} in lesson)')
        for s in d['secs']:
            for it in s['items']:
                if 'id' in it:
                    ids[it['id']] += 1
                if it['k'] == 'pt':
                    n['points'] += 1
                    if it['ch'][-1] != len(it['x']):
                        err(f"{it['id']}: study chunks do not cover the whole point")
                    for c in it.get('cz', []):
                        if it['x'][c['b'][0]:c['b'][1]] != c['a']:
                            err(f"{it['id']}: fill-the-blank answer not at its place")
                elif it['k'] == 'gl':
                    n['glossary terms'] += 1
        for e in d['ex']:
            ids[e['id']] += 1
            n['examples'] += 1
            n['examples with a board'] += 'fen' in e
        for r in d['refs']:
            n['repeated examples (pointed to)'] += 1
            if not (OUT / (r['ref'].split('.')[0] + '.json')).exists():
                err(f'{U}: reference to a missing lesson {r["ref"]}')
        n['source notes'] += len(d['src'])
        n['lines checked'] += len(ml) + len(mb)
    for k, v in ids.items():
        if v > 1:
            err(f'review id used twice: {k}')
    for k, v in n.items():
        print(f'{k:32} {v}')
    if errors:
        print(f'\nFAILED: {len(errors)} problems')
        for e in errors[:50]:
            print(' -', e)
        sys.exit(1)
    print('\nOK: every lesson, point, glossary term, example and source note of the course is in the app data.')


if __name__ == '__main__':
    main()
