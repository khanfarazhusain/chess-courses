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
        tag = f" `[{', '.join(e['tags'])}]`" if e['tags'] else ''
        lines.append(f"### Example {e['n']} · {e['t']}{tag}")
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


def main():
    syl = re.findall(r'^- \*\*\[(U\d{3}[a-z]?)\]\((lessons/[^)]*)\)', (SRC / 'SYLLABUS.md').read_text(), re.M)
    idx = json.loads((OUT / 'index.json').read_text())
    app_order = [l['id'] for p in idx['parts'] for l in p['lessons']]
    if app_order != [u for u, _ in syl]:
        err('lesson order in index.json differs from SYLLABUS.md')
    files = sorted(glob.glob(str(SRC / 'lessons/*/*.md')))
    if len(files) != len(syl):
        err(f'{len(files)} lesson files but {len(syl)} lessons in SYLLABUS')
    ids = collections.Counter()
    n = collections.Counter()
    for U, rel in syl:
        path = SRC / rel
        jf = OUT / f'{U}.json'
        if not jf.exists():
            err(f'{U}: no app file'); continue
        d = json.loads(jf.read_text())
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
        n['lessons'] += 1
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
