#!/usr/bin/env python3
"""Game Lab for new games, part 2: explains the games of study/recent/games.json that have no lab yet (study/recent/<id>.gz) and removes labs of games that left the list.
  python recent.py --engine <stockfish> [--minutes 60] [--max 100] [--jobs 4]"""
import argparse, glob, gzip, json, os, sys, time
from concurrent.futures import ProcessPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from engine import APP, Engine, asker, lines
from explain import explain, small
DIR = f'{APP}/study/recent'
def one(job):
    path, g = job; num = lambda x: int(x) if str(x).isdigit() else 0
    try:
        sans = g['m'].split(' '); h = 'w' if g['res'] == 0 else 'b' if g['res'] == 2 else 'b' if num(g['be']) > num(g['we']) else 'w'; e = Engine(path)
        raw = lines(asker(e), sans, h); e.say('quit'); op = (g.get('op') or '').split(': ')[0]
        E = explain(0, [0, 0, 0, 0, g['res']], raw, sans, op, g['d'][:4], (g['w'], g['b']))
        b = json.dumps({g['id']: small(E)}, separators=(',', ':'), ensure_ascii=False).encode(); open(f"{DIR}/{g['id']}.gz", 'wb').write(gzip.compress(b, 9, mtime=0)); return g['id'], None
    except Exception as x: return g['id'], repr(x)
def main():
    a = argparse.ArgumentParser(); a.add_argument('--engine', required=True); a.add_argument('--max', type=int, default=100); a.add_argument('--minutes', type=float, default=60); a.add_argument('--jobs', type=int, default=4); o = a.parse_args()
    f = f'{DIR}/games.json'; S = json.load(open(f)); ids = {g['id'] for g in S['games']}
    for x in glob.glob(f'{DIR}/r*.gz'):
        if os.path.basename(x)[:-3] not in ids: os.remove(x)
    todo = [(o.engine, g) for g in S['games'] if not os.path.exists(f"{DIR}/{g['id']}.gz")][:o.max]; t0 = time.time(); ok = 0
    with ProcessPoolExecutor(o.jobs) as P:
        for k in range(0, len(todo), o.jobs * 2):
            if time.time() - t0 > 60 * o.minutes: print('out of time'); break
            for i, e in P.map(one, todo[k:k + o.jobs * 2]): ok += not e; print('failed', i, e) if e else None
    S['labs'] = [g['id'] for g in S['games'] if os.path.exists(f"{DIR}/{g['id']}.gz")]; json.dump(S, open(f, 'w'), separators=(',', ':'), ensure_ascii=False)
    print(ok, 'explained,', len(S['labs']), 'of', len(ids), 'have a lab,', round(time.time() - t0), 's')
if __name__ == '__main__': main()
