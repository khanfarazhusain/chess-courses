#!/usr/bin/env python3
"""What grandmasters do after every line of the repertoire: read from the app's own library (app/study/data, 31,520 games).

    python plans.py --out plans.json [--app]      (--app: also app/learn/repertoire/masters/<ID>.json, what the app shows)

For every line (main line and variations) the games that reach its last position the course and the library share, by any order of moves:
  {"n": games, "ply": half-moves of that position, "win": [White %, draw %, Black %],
   "w"/"b": {"piece": [[piece and square it goes to, % of games]], "pawn": [[pawn move, % of games, usual move number]], "castle": [[side, %]]},
   "model": [[game number in the library, White, Black, year, result, half-moves, half-move where the line ends]]}
Only the next AHEAD half-moves of a game count. These numbers are the facts behind the texts in coach/*.json.
For the app: {line id, '' for the main line: [games, half-moves of the position, [student won %, draw %, lost %], [[piece and square, %]], [[pawn move, %, move number]],
  the same two lists for the other side, [[library number, "White – Black", year]] of games the student's side won]}
"""
import argparse
import json
from collections import Counter, defaultdict
from multiprocessing import Pool
from pathlib import Path

import chess

from engine_all import TRAIN, key

DATA = TRAIN.parents[1] / 'study' / 'data'
AHEAD, LEAST, DEEPEST, SHOW = 24, 12, 40, 5


def walk(moves):
    b, out = chess.Board(), []
    for san in moves[:DEEPEST]:
        b.push_san(san)
        out.append(key(b))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', required=True)
    ap.add_argument('--app', action='store_true')
    A = ap.parse_args()
    meta = json.loads((DATA / 'meta.json').read_text())
    lines, want = {}, defaultdict(list)
    for x in json.loads((TRAIN / 'index.json').read_text()):
        for l in json.loads((TRAIN / f'{x[0]}.json').read_text())['lines']:
            if l['k'] != 'reply':
                name = x[0] if l['k'] == 'main' else f'{x[0]}-{l["id"]}'
                b, ks = chess.Board(), []
                for san in l['m'].split():
                    b.push_san(san)
                    ks.append(key(b))
                lines[name] = (x[2], ks)
                for k in ks[3:]:
                    want[k] = []
    games = []
    for f in sorted((DATA / 'moves').glob('*.json')):
        games += json.loads(f.read_text())
    sans = [g[3].split() for g in games]
    with Pool() as pool:
        for i, ks in enumerate(pool.imap(walk, sans, chunksize=200)):
            for ply, k in enumerate(ks):
                if k in want:
                    want[k].append((i, ply + 1))
    out = {}
    for name, (side, ks) in lines.items():
        at = next((j for j in range(len(ks) - 1, 2, -1) if len(want[ks[j]]) >= LEAST), None)
        if at is None:
            at = next((j for j in range(len(ks) - 1, 2, -1) if want[ks[j]]), None)
            if at is None:
                continue
        hit = want[ks[at]]
        out[name] = stats(hit, sans, meta, side)
        out[name]['ply'] = at + 1
    json.dump(out, open(A.out, 'w'), ensure_ascii=False)
    if A.app:
        folder = TRAIN.parent / 'repertoire' / 'masters'
        folder.mkdir(exist_ok=True)
        for x in json.loads((TRAIN / 'index.json').read_text()):
            me, he, d = x[2], 'b' if x[2] == 'w' else 'w', {}
            for name, v in out.items():
                if name.split('-')[0] == x[0] and v['n'] >= SHOW:
                    d[name[len(x[0]) + 1:]] = [v['n'], v['ply'], v['win'] if me == 'w' else v['win'][::-1], v[me]['piece'][:7], v[me]['pawn'][:5], v[he]['piece'][:5], v[he]['pawn'][:4],
                                               [[m[0], f'{m[1]} – {m[2]}', m[3]] for m in v['model'][:4]]]
            (folder / f'{x[0]}.json').write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    print(len(out), 'of', len(lines), 'lines;', sum(v['n'] >= LEAST for v in out.values()), 'with', LEAST, 'games or more')


def stats(hit, sans, meta, side):
    res, seen = Counter(), {c: {'piece': Counter(), 'pawn': Counter(), 'castle': Counter(), 'no': defaultdict(list)} for c in 'wb'}
    model = []
    for i, ply in hit:
        mv, g = sans[i], meta['games'][i]
        res[result(g)] += 1
        got = {c: set() for c in 'wb'}
        for p in range(ply, min(len(mv), ply + AHEAD)):
            c, s = 'wb'[p % 2], mv[p].rstrip('+#')
            kind = 'castle' if s.startswith('O') else 'pawn' if s[0].islower() else 'piece'
            t = s if kind != 'piece' else s[0] + s.replace('x', '')[-2:]
            if (kind, t) not in got[c]:
                got[c].add((kind, t))
                seen[c][kind][t] += 1
                seen[c]['no'][t].append(p // 2 + 1)
        if result(g) == (1 if side == 'w' else -1) and 40 <= len(mv) <= 100:
            model.append((abs(len(mv) - 62), i, ply, len(mv)))
    n = len(hit)
    d = {'n': n, 'win': [round(100 * res[r] / n) for r in (1, 0, -1)]}
    for c in 'wb':
        x = seen[c]
        d[c] = {'piece': [[t, round(100 * k / n)] for t, k in x['piece'].most_common(12) if 100 * k / n >= 15],
                'pawn': [[t, round(100 * k / n), sorted(x['no'][t])[len(x['no'][t]) // 2]] for t, k in x['pawn'].most_common(10) if 100 * k / n >= 12],
                'castle': [[t, round(100 * k / n)] for t, k in x['castle'].most_common()]}
    d['model'] = [[i, *about(meta, i), m, ply] for _, i, ply, m in sorted(model)[:6]]
    return d


def result(g):
    return 1 - g[4]                                           # the library: 0 White won, 1 draw, 2 Black won


def about(meta, i):
    g = meta['games'][i]
    return [meta['players'][g[2]], meta['players'][g[3]], g[5], ['1-0', '½-½', '0-1'][g[4]]]


if __name__ == '__main__':
    main()
