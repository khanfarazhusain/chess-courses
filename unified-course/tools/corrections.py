#!/usr/bin/env python3
"""Apply the example corrections in unified-course/data/corrections.json to the lessons and write CORRECTIONS.md.

    python3 unified-course/tools/corrections.py           (from the repository root)

Each correction is {"id": "U028.e12", "field": "Line", "old": "...", "new": "...", "why": "..."}:
`old` is replaced by `new` inside that field of that example (whitespace is free, the field is re-wrapped
to the lesson's layout). `field` may be Position, Line, Idea, Source or Title. Running the script again is
safe: a correction already applied is skipped.

Every correction is listed in unified-course/CORRECTIONS.md with the text before and after and the reason,
and marked "source course" when the wrong text came from the original course file (it is printed there
word for word) or "unified edition" when it was introduced while the course was merged.
verify.py reads the same file, so a corrected example still counts as kept.
"""
import json
import re
import sys
import textwrap
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
UC = ROOT / 'unified-course'
CORR = UC / 'data' / 'corrections.json'
EX_HEAD = re.compile(r'^### Example (\d+[a-z]?) · (.*?)(\s*`\[[^\]]+\]`)?\s*$')
FIELD = re.compile(r'^  ([A-Z][A-Za-z /-]{1,24}):(\s*)(.*)$')


def ws(s):
    return re.sub(r'\s+', ' ', s).strip()


def lesson_path(U):
    hits = list((UC / 'lessons').glob(f'part-*/{U}-*.md'))
    assert len(hits) == 1, (U, hits)
    return hits[0]


def load():
    return json.loads(CORR.read_text()) if CORR.exists() else []


def find_block(lines, n):
    for i, ln in enumerate(lines):
        m = EX_HEAD.match(ln)
        if m and m.group(1) == n:
            j = i + 1
            while not lines[j].startswith('```'):
                j += 1
            k = j + 1
            while not lines[k].startswith('```'):
                k += 1
            return i, j + 1, k
    raise KeyError(n)


def read_fields(body):
    fields = []
    for b in body:
        fm = FIELD.match(b)
        if fm:
            fields.append([fm.group(1), ws(fm.group(3))])
        else:
            fields[-1][1] = ws(fields[-1][1] + ' ' + b)
    return fields


def write_fields(fields, width):
    out = []
    for k, v in fields:
        lead = f'  {k}:'.ljust(13)
        out += textwrap.wrap(v, width=width, initial_indent=lead, subsequent_indent=' ' * 13,
                             break_long_words=False, break_on_hyphens=False) or [lead.rstrip()]
    return out


def apply_one(c):
    U, n = c['id'].split('.e')
    p = lesson_path(U)
    lines = p.read_text().split('\n')
    h, a, b = find_block(lines, n)
    old, new = ws(c['old']), ws(c['new'])
    if c['field'] == 'Title':
        m = EX_HEAD.match(lines[h])
        t = m.group(2)
        if old in t:
            lines[h] = f'### Example {n} · {t.replace(old, new, 1)}{m.group(3) or ""}'
        elif new in t:
            return 'skip'
        else:
            return 'missing'
        p.write_text('\n'.join(lines))
        return 'ok'
    body = lines[a:b]
    fields = read_fields(body)
    width = max(79, max(len(x) for x in body))
    for f in fields:
        if f[0] == c['field']:
            if old and f[1].count(old) == 1:
                f[1] = f[1].replace(old, new, 1)
                break
            if new and new in f[1] and (not old or old not in f[1]):
                return 'skip'
            return 'missing' if old not in f[1] else 'twice'
    else:
        return 'nofield'
    lines[a:b] = write_fields(fields, width)
    p.write_text('\n'.join(lines))
    return 'ok'


def origin(c, src_text):
    return 'source course' if ws(c['old']).lower() in src_text else 'unified edition'


def report(cs):
    src = ' '.join(ws(p.read_text(errors='replace')) for p in ROOT.glob('*.txt')).lower()
    by = {}
    for c in cs:
        by.setdefault(c['id'].split('.')[0], []).append(c)
    out = ['# Corrections to the course examples', '',
           'Every example of the unified course was played on a board and checked with python-chess, Stockfish 17.1 and the',
           'Lichess tablebase (`tools/check_examples.py`, run on GitHub Actions by `.github/workflows/example-check.yml`).',
           'These are the examples that were wrong and how they were corrected. The original wording is kept wherever it was',
           'right; only the words shown here changed. "Source course" means the mistake is in the original course file',
           'in the repository root (the file itself is left as it was), "unified edition" means it came in when the',
           'course was merged.', '',
           f'Corrections: **{len(cs)}** in **{len(by)}** lessons.', '']
    for U in sorted(by):
        out.append(f'## {U}')
        out.append('')
        for c in by[U]:
            out.append(f'### {c["id"]} · {c["field"]} · {origin(c, src)}')
            out.append('')
            out.append(f'- Before: {ws(c["old"])}')
            out.append(f'- After: {ws(c["new"])}')
            out.append(f'- Why: {c["why"]}')
            out.append('')
    (UC / 'CORRECTIONS.md').write_text('\n'.join(out))


def main():
    cs = load()
    bad = 0
    for c in cs:
        r = apply_one(c)
        if r not in ('ok', 'skip'):
            print(r, c['id'], c['field'], c['old'][:80])
            bad += 1
    report(cs)
    print(f'{len(cs)} corrections, {bad} not applied')
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
