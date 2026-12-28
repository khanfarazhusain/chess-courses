#!/usr/bin/env python3
"""Check the simple-language edition (unified-course/simple/U###.json) against the lesson points it replaces.

    python3 unified-course/tools/verify_simple.py [U030 ...]      (from the repository root)

The simple edition rewrites the theory of each lesson as short points in easy words. Nothing may be lost,
so every file must prove its coverage:

1. Structure: points are numbered 1, 2, 3 ... with no gaps; each has a lead line "x" and may have
   bullets "sub" or numbered "steps".
2. Coverage map: "cover" lists, for every original point of the lesson, each idea in it and the new point
   that now holds that idea. Every original point must be listed, no unknown id may appear, and every new
   point must hold at least one idea (no invented points).
3. Hard facts: every move (Nf3, ...Qe6, 12.Qxd4), square (c2), number (10, 1.5) and quoted phrase of an
   original point must appear in the new points that cover it. Course references are the only exception:
   tags such as C5 L104, "course 8" and lesson ids (U032) are removed on purpose. An idea that is itself
   only a reference or a note about the source files may be mapped to "ref" instead of a point number:
   it is hidden on purpose, and the report lists every such idea so a reader can check it.
4. No references: the new text may not contain course tags, course numbers, lesson ids or source notes.

Writes unified-course/SIMPLE_COVERAGE.md and exits 1 on any error.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SIMPLE = ROOT / 'unified-course' / 'simple'
COURSE = ROOT / 'app' / 'course'

REF_RX = re.compile(r'\bC\d{1,2} L\d+[a-z]?\b|\bpuzzles? (?:ids? )?\d+(?:\s*(?:/|,|and|or)\s*\d+)*\b|\b(?:puzzle|bank) ids? \d+(?:\s*(?:/|,|and|or)\s*\d+)*\b|\bpython-chess\b|\blectures? \d+(?:(?:,| and| to|-)\s*\d+)*\b|\brules? \d+(?:(?:,| and| to|-)\s*\d+)*\b|\bL\d+ (?:point|p\.) ?\d+\b|\b(?-i:[GPKNL])\d{1,3}(?-i:[a-z])?\b|\bnotes? ids?\b|\b(?:course|courses|lesson|lessons) \d+\b|\bU\d{3}[a-z]?\b|\bcourse [IVX]+\b|`\[', re.I)
MOVE_RX = re.compile(r'(?<![\w/])(?:\d+\.(?:\.\.)?\s?)?(?:\.\.\.)?((?:[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|[a-h]x[a-h][1-8]|[a-h][1-8]=[QRBN]|O-O-O|O-O|0-0-0|0-0)[+#]?)(?![\w])')
SQ_RX = re.compile(r'(?<![\w/.-])([a-h][1-8])(?![\w])')
NUM_RX = re.compile(r'(?<![\w.])(\d+(?:\.\d+)?)(?![\w])')
QUOTE_RX = re.compile(r'"([^"]{3,60})"')


def strip_refs(t):
    return REF_RX.sub(' ', t)


def facts(text):
    t = strip_refs(text)
    out = set()
    out |= {('move', m.group(1).replace('0', 'O').rstrip('+#')) for m in MOVE_RX.finditer(t)}
    out |= {('sq', m.group(1)) for m in SQ_RX.finditer(t)}
    out |= {('num', m.group(1)) for m in NUM_RX.finditer(t)}
    out |= {('quote', m.group(1).lower().strip(' .,')) for m in QUOTE_RX.finditer(t)}
    return out


def present(fact, text):
    kind, v = fact
    if kind == 'move':
        return v in text.replace('0-0', 'O-O')
    if kind == 'sq':
        return re.search(r'(?<![a-z])' + v + r'(?![0-9])', text) is not None
    if kind == 'num':
        return re.search(r'(?<![\d.])' + re.escape(v) + r'(?![\d])', text) is not None
    return v in text.lower()


def point_text(p):
    return '\n'.join(([p['x']] if p.get('x') else []) + ['- ' + x for x in p.get('sub', [])] + [f'{i}. {x}' for i, x in enumerate(p.get('steps', []), 1)])


def lesson_md(U):
    """The lesson as the unified course writes it (the merged edition), parsed the way the app build reads it."""
    sys.path.insert(0, str(ROOT / 'app' / 'tools'))
    from build_course import parse_lesson
    meta = next(b for b in json.loads((ROOT / 'unified-course/data/build.json').read_text()) if b['U'] == U)
    return parse_lesson(ROOT / 'unified-course' / meta['path'], meta)


def orig_points(U):
    d = lesson_md(U)
    pts = {}
    for s in d['secs']:
        for it in s['items']:
            if it['k'] == 'pt':
                pts[it['id']] = it['x']
            elif it['k'] == 'para':
                pts.setdefault(f'{U}.para', '')
                pts[f'{U}.para'] += it['x'] + ' '
    return d, pts


STOP = set('that this with from they them their there then than when what which while your yours into only also have been were will would could should does just more most very much many such each every other some same about after before over under where here those these because without again still always never often usually first'.split())


def words(t):
    return {w[:6] for w in re.findall(r'[a-z]{4,}', t.lower()) if w not in STOP}


def clauses(t):
    t = strip_refs(t)
    parts = re.split(r'(?<=[.;:!?])\s+(?=[A-Z(\-"])|;\s+', t)
    return [p.strip() for p in parts if len(words(p)) >= 3]


SOURCE_NOTE = re.compile(r"\bbank(?:'s)? (?:record|position)|\bone record back|\bFEN (?:sits|is) one record|python-chess|\bwas checked with\s+[:.]?$|\bthe FEN of that id\b|\bExample \d+ uses that position|does not confirm a forced mate", re.I)


def check_summary(U, s, errors):
    """A lesson built from the owner's point-wise summary. With no hand-made map, coverage is checked over the
    whole lesson: every move, square, number and quoted phrase of the original theory must be in the new text,
    and every clause of the original must share at least half of its content words with one new point, or be
    confirmed by hand in "confirm" ([start of the clause, point number], or "ref" for a pure reference)."""
    e = lambda m: errors.append(f'{U}: {m}')
    d, orig = orig_points(U)
    newpts, n_expect = {}, 1
    for sec in s['secs']:
        if not sec.get('h') or REF_RX.search(sec['h']):
            e(f'bad section heading {sec.get("h")!r}')
        for p in sec['pts']:
            if p.get('n') != n_expect:
                e(f'point numbers must run 1, 2, 3...: expected {n_expect}, got {p.get("n")}')
            n_expect = (p.get('n') or n_expect) + 1
            if not (p.get('x', '').strip() or p.get('sub') or p.get('steps')):
                e(f'point {p.get("n")} is empty')
            if p.get('sub') and p.get('steps'):
                e(f'point {p.get("n")} has both bullets and steps: use one')
            txt = point_text(p)
            if REF_RX.search(txt) or re.search(r'\blectures?\b', txt, re.I):
                m = REF_RX.search(txt) or re.search(r'\blectures?\b', txt, re.I)
                e(f'point {p["n"]} still holds a reference: {m.group(0)!r}')
            newpts[p['n']] = txt
    text = '\n'.join(newpts.values())
    refc = [x[0][:60] for x in s.get('confirm', []) if isinstance(x, list) and x and x[-1] == 'ref']
    is_ref = lambda c: SOURCE_NOTE.search(c) or any(c.startswith(r) or r in c for r in refc)
    allf = set()
    for o in orig.values():
        allf |= facts(' '.join(c for c in clauses(o) if not is_ref(c)))
    for f in sorted(allf):
        if not present(f, text):
            e(f'{f[0]} {f[1]!r} of the original is not in the new text')
    conf = s.get('confirm', [])
    for c in conf:
        if not (isinstance(c, list) and len(c) == 2 and (c[1] == 'ref' or c[1] in newpts)):
            e(f'bad confirm entry {c!r}')
    bw = {n: words(t) for n, t in newpts.items()}
    ncl = low = 0
    for oid, o in orig.items():
        for c in clauses(o):
            if SOURCE_NOTE.search(c):  # a note about the source files (the puzzle bank, its records, the check tool)
                continue
            ncl += 1
            cw = words(c)
            best = max((len(cw & b) / len(cw) for b in bw.values()), default=0)
            if best >= 0.5:
                continue
            if any(c.startswith(x[0][:60]) or x[0][:60] in c for x in conf if isinstance(x, list) and x):
                continue
            low += 1
            e(f'{oid}: clause not clearly covered ({best:.2f}): {c[:160]!r}')
    olen = sum(len(strip_refs(x)) for x in orig.values())
    return {'U': U, 'title': d['title'], 'refs': [c[0] for c in conf if isinstance(c, list) and c[-1] == 'ref'],
            'orig': len(orig), 'new': len(newpts), 'ideas': ncl, 'olen': olen, 'nlen': len(text), 'facts': len(allf), 'mode': 'summary'}


def check(U, errors):
    s = json.loads((SIMPLE / f'{U}.json').read_text())
    if s.get('mode') == 'summary':
        return check_summary(U, s, errors)
    e = lambda m: errors.append(f'{U}: {m}')
    if s.get('id') != U:
        e('id field does not match the file name')
    d, orig = orig_points(U)
    newpts = {}
    n_expect = 1
    for sec in s['secs']:
        if not sec.get('h') or REF_RX.search(sec['h']):
            e(f'bad section heading {sec.get("h")!r}')
        for p in sec['pts']:
            if p.get('n') != n_expect:
                e(f'point numbers must run 1, 2, 3...: expected {n_expect}, got {p.get("n")}')
            n_expect = (p.get('n') or n_expect) + 1
            if not p.get('x', '').strip():
                e(f'point {p.get("n")} has no lead line')
            for k in p:
                if k not in ('n', 'x', 'sub', 'steps'):
                    e(f'point {p.get("n")} has unknown key {k}')
            if p.get('sub') and p.get('steps'):
                e(f'point {p.get("n")} has both bullets and steps: use one')
            txt = point_text(p)
            if REF_RX.search(txt):
                e(f'point {p["n"]} still holds a reference: {REF_RX.search(txt).group(0)!r}')
            newpts[p['n']] = txt
    cover = s.get('cover', {})
    used = set()
    refs_hidden = []
    for oid in orig:
        if oid not in cover or not cover[oid]:
            e(f'original point {oid} is not in the coverage map')
    for oid, ideas in cover.items():
        if oid not in orig:
            e(f'coverage map names unknown point {oid}')
            continue
        targets = set()
        for idea in ideas:
            if not (isinstance(idea, list) and len(idea) == 2 and isinstance(idea[0], str)):
                e(f'{oid}: bad coverage entry {idea!r}'); continue
            ns = idea[1] if isinstance(idea[1], list) else [idea[1]]
            if ns == ['ref']:  # a course reference or a note about the source files: hidden on purpose, kept in the lesson file
                refs_hidden.append(f'{oid}: {idea[0]}')
                continue
            for n in ns:
                if n not in newpts:
                    e(f'{oid}: idea {idea[0]!r} points to missing new point {n}')
                targets.add(n)
        used |= targets
        if not targets:
            continue
        text = '\n'.join(newpts[n] for n in targets if n in newpts)
        for f in sorted(facts(' '.join(c for c in re.split(r'(?<=[.;])\s+', orig[oid]) if not SOURCE_NOTE.search(c)))):
            if not present(f, text):
                e(f'{oid}: {f[0]} {f[1]!r} is not in its new point(s) {sorted(targets)}')
    for n in newpts:
        if n not in used:
            e(f'new point {n} covers no original idea')
    ideas = sum(len(v) for v in cover.values())
    olen = sum(len(strip_refs(x)) for x in orig.values())
    nlen = sum(len(x) for x in newpts.values())
    return {'U': U, 'title': d['title'], 'refs': refs_hidden, 'orig': len(orig), 'new': len(newpts), 'ideas': ideas, 'olen': olen, 'nlen': nlen,
            'facts': sum(len(facts(x)) for x in orig.values())}


def main():
    want = sys.argv[1:] or sorted(p.stem for p in SIMPLE.glob('U*.json'))
    errors, rows = [], []
    for U in want:
        before = len(errors)
        try:
            r = check(U, errors)
            r['ok'] = len(errors) == before
            rows.append(r)
        except Exception as ex:  # a broken file is an error, not a crash
            errors.append(f'{U}: cannot read ({ex})')
    allU = sorted(p.stem for p in COURSE.glob('U*.json'))
    done = {r['U'] for r in rows}
    if not sys.argv[1:]:
        lines = ['# Simple edition: coverage report', '',
                 'Each lesson\'s theory is rewritten as short points in easy words (`unified-course/simple/U###.json`). '
                 '`tools/verify_simple.py` checks every lesson: every original point is listed in its coverage map with each of its ideas and the new point that holds it, '
                 'every move, square, number and quoted phrase of the original is still in that new point, every new point holds at least one original idea, and no course reference is left in the text.', '',
                 f'Lessons rewritten: **{len(done)} of {len(allU)}**. Errors: **{len(errors)}**.', '',
                 f'Totals: {sum(r["orig"] for r in rows)} original points → {sum(r["new"] for r in rows)} new points; '
                 f'{sum(r["ideas"] for r in rows)} ideas mapped; {sum(r["facts"] for r in rows)} hard facts checked; '
                 f'{sum(r["olen"] for r in rows):,} → {sum(r["nlen"] for r in rows):,} characters.', '',
                 '| Lesson | Title | Original points | New points | Ideas mapped | Hard facts | Characters before → after | Check |',
                 '|---|---|---:|---:|---:|---:|---|---|']
        for r in rows:
            lines.append(f'| {r["U"]} | {r["title"]} | {r["orig"]} | {r["new"]} | {r["ideas"]} | {r["facts"]} | {r["olen"]:,} → {r["nlen"]:,} | {"pass" if r["ok"] else "FAIL"} |')
        hid = [(r['U'], x) for r in rows for x in r['refs']]
        if hid:
            lines += ['', '## Ideas hidden on purpose (course references and notes about the source files)', '',
                      'These stay in the lesson files and the source data; the app does not show them.', ''] + [f'- {u} · {x}' for u, x in hid]
        missing = [u for u in allU if u not in done]
        if missing:
            lines += ['', f'Not rewritten yet ({len(missing)}): ' + ', '.join(missing)]
        if errors:
            lines += ['', '## Errors', ''] + ['- ' + x for x in errors]
        (ROOT / 'unified-course' / 'SIMPLE_COVERAGE.md').write_text('\n'.join(lines) + '\n')
    for x in errors:
        print(x)
    print(f'{len(rows)} lessons checked, {len(errors)} errors')
    sys.exit(1 if errors else 0)


if __name__ == '__main__':
    main()
