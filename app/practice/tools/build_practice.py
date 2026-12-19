"""Build app/practice/course-ex.json: the Section 1 exercise list of every lesson.

Section 1 = every example of the unified course, as a practice exercise. It is read from the Learn tab's
data (app/course/U###.json), so the two tabs share example ids and text.
Per lesson, in the lesson's own order: its examples, plus the "same position" repeats (refs) that point to an
example printed in an earlier lesson (same id, so progress is shared and nothing is counted twice).

Each entry: [example id, kind, title] plus a 4th value 1 for a repeat.
Exercise kinds:  m = find the move on the board (board + first move known)
                 b = board shown, find the square(s) or think, then check the line
                 t = read the position, think, then check the line (no exact board: ex.bk marks schematic/approximate boards)
Run: python3 app/practice/tools/build_practice.py
"""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.abspath(os.path.join(HERE, '..', '..'))


def kind(e):
    if e.get('kind') == 'move':
        return 'm'
    if e.get('kind') in ('tap', 'tapset'):
        return 'b'
    return 'm' if e.get('fen') and e.get('mv') else 'b' if e.get('fen') and not e.get('bk') else 't'


def main():
    idx = json.load(open(os.path.join(APP, 'course', 'index.json'), encoding='utf-8'))
    order = [l['id'] for p in idx['parts'] for l in p['lessons']]
    out, kinds, own, rep = {}, {'m': 0, 'b': 0, 't': 0}, 0, 0
    for U in order:
        d = json.load(open(os.path.join(APP, 'course', U + '.json'), encoding='utf-8'))
        lst = []
        after = {}
        for r in d.get('refs', []):
            after.setdefault(r.get('after'), []).append(r)
        for r in after.pop(None, []):
            lst.append([r['ref'], kind(r['copy']), r['copy']['t'], 1]); rep += 1
        for e in d['ex']:
            lst.append([e['id'], kind(e), e['t']]); kinds[kind(e)] += 1; own += 1
            for r in after.pop(e['id'], []):
                lst.append([r['ref'], kind(r['copy']), r['copy']['t'], 1]); rep += 1
        for rs in after.values():          # refs placed after a non-example item
            for r in rs:
                lst.append([r['ref'], kind(r['copy']), r['copy']['t'], 1]); rep += 1
        if lst:
            out[U] = lst
    res = {'v': 1, 'order': order, 'lessons': out,
           'totals': {'examples': own, 'repeats': rep, 'kinds': kinds}}
    with open(os.path.join(APP, 'practice', 'course-ex.json'), 'w', encoding='utf-8') as f:
        json.dump(res, f, separators=(',', ':'))
    print(json.dumps(res['totals']))


if __name__ == '__main__':
    main()
