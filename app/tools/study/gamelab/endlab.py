#!/usr/bin/env python3
"""Endgame Lab, step 2 (the lessons are in endtopics.py, the endings of each game come from endscan.py). Works like midlab.py and uses its parts.
  python endlab.py --pick <endscan files>                  -> study/end/index.json
  python endlab.py --engine <stockfish> --part k/n [--self | --theory]   chosen games, Stockfish games, theory positions;  python endlab.py --join"""
import argparse, glob, json, os, sys, time
from concurrent.futures import ProcessPoolExecutor
import chess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import midlab as M
from engine import Engine, asker, lines
from explain import explain, small
from endtopics import GROUPS, T, TH
M.MID = END = f'{M.APP}/study/end'; meta = M.meta; slug = M.slug
def pick(files):
    G, S = {}, {}
    for f in files:
        d = json.load(open(f)); G.update(d['games'])
        for t, z in d['stats'].items():
            y = S.setdefault(t, {'n': 0, 'up': {}, 'win': [0, 0], 'what': {}}); y['n'] += z['n']; y['win'] = [a + b for a, b in zip(y['win'], z['win'])]
            for k in ('up', 'what'):
                for m, v in z[k].items(): y[k][m] = [a + b for a, b in zip(y[k].get(m, [0] * 3), v)]
    used = {}; out = []; n = {}
    for g in G.values():
        for x in g[4]: n[x[0]] = n.get(x[0], 0) + 1
    for t in T:
        L = {'+': [], '=': []} if t[1] == 'type' else {'': []}                    # + the hero wins it, = he is worse and holds
        for i, (res, slips, ln, last, top) in G.items():
            for k, q, e, d in top:
                if k != t[0]: continue
                s = slips * 2 + used.get(i, 0) * 1.5 + abs(ln - q - 40) / 40 + (abs(e) > 250)
                if res != 1 and -60 <= e <= 350: L['+' if '+' in L else ''].append((s, int(i), q))
                elif res == 1 and e <= -30 and '=' in L: L['='].append((s, int(i), q))
        lists = {}
        for r, l in L.items():
            l.sort(); got = []; who = {}
            for s, i, q in l:
                g = meta['games'][i]; hero = g[2] if G[str(i)][0] == 0 else g[3]
                if who.get(hero, 0) >= 5: continue
                who[hero] = who.get(hero, 0) + 1; got.append([i, q, M.names(i), g[5]]); used[str(i)] = used.get(str(i), 0) + 1
                if len(got) == (25 if r == '=' else 50): break
            lists[r] = got
        z = S.get(t[0]); st = z and {'n': z['n'], 'up': {k: [v[0], round(100 * v[1] / v[0]), round(100 * v[2] / v[0])] for k, v in sorted(z['up'].items()) if v[0] >= 10}, 'win': [z['win'][0], round(100 * z['win'][1] / max(1, z['win'][0]))], 'what': {k: [v[0], round(100 * v[1] / v[0]), round(100 * v[2] / v[0])] for k, v in z['what'].items() if v[0] >= 30}}
        out.append({'id': slug(t[0]), 'g': t[1], 't': t[2], 'sign': t[3], 'you': t[4], 'he': t[5], 'pawns': t[6], 'tool': t[7], 'slip': t[8], 'all': n.get(t[0], 0), 'games': lists, 'st': st}); print(t[0], {r: len(l) for r, l in lists.items()}, n.get(t[0], 0))
    os.makedirs(END, exist_ok=True); json.dump({'groups': GROUPS, 'topics': out, 'games': len(G), 'theory': [dict(zip(('id', 'g', 't', 'fen', 'win', 'steps', 'rule'), x)) for x in TH]}, open(f'{END}/index.json', 'w'), separators=(',', ':'), ensure_ascii=False); import why; why.add('end')
    print(len({i for t in out for l in t['games'].values() for i, *_ in l}), 'different games')
FORCE = {'phil': 'Rg3 Rb2 Rh3 e3 Rh8 Kd3 Rd8+ Ke4 Re8+ Kf3 Rf8+', 'lucena': 'Rd1+ Ke7 Rd4 Ra1 Kc7 Rc1+ Kb6 Rb1+ Kc6 Rc1+ Kb5 Rb1+ Rb4'}         # the line every book shows, then Stockfish goes on
def theory(job):
    path, x = job; t, g, title, fen, win, steps, rule = x
    try:
        e = Engine(path); b = chess.Board(fen); s = []; v0 = e.search(fen, 1, 3000000, 1)[0][0]
        if (v0 > 150) != bool(win) and t not in ('qvrp',): raise ValueError(f'expected {win}, score {v0}')
        for q in FORCE.get(t, '').split(): s.append(b.san(b.parse_san(q))); b.push_san(q)
        while len(s) < (130 if win else 30) and not b.is_game_over(claim_draw=False):
            if win and g != 'mates' and any('=' in x for x in s[:-6:2]) and v0 > 1500: break                      # a new queen and no danger: the lesson is over
            r = e.search(b.fen(), 1, 1200000 if win else 600000, 1)[0]; m = chess.Move.from_uci(r[1]); s.append(b.san(m)); b.push(m); v0 = r[0] * (1 if not b.turn else -1)
            if win and abs(r[0]) < 30 and len(s) > 10 and b.is_repetition(3): raise ValueError('the win was lost')
        if win and not b.is_checkmate() and v0 < 1500: raise ValueError(f'no mate after {len(s)}')
        raw = lines(asker(e), s, 'w', fen); e.say('quit'); E = explain(0, [0, 0, 0, 0, 0 if win else 1], raw, s, '', '', ('You', 'Black'), fen=fen)
        E['ch'] = [{'at': 0, 'f': 2, 'h': title, 't': [f'<b>{"You win this." if win else "You hold the draw."}</b>'] + [f'<b>{k + 1}.</b> {q}' for k, q in enumerate(steps)] + [f'<b>Rule:</b> {rule}'], 'm': [], 'ar': []}] + [{**E['ch'][-1], 'h': 'What to take home', 't': [f'<b>Rule:</b> {rule}', *(['It ends with mate.'] if b.is_checkmate() else ['The new queen wins easily.'] if win else ['Nobody can make progress: a draw.'])], 'at': len(s)}]
        O = small(E); O.update(sn=' '.join(s), fen=fen); return t, O, None
    except Exception as z:
        import traceback; return t, None, repr(z) + traceback.format_exc()[-300:]
def main():
    a = argparse.ArgumentParser(); a.add_argument('--pick', nargs='*'); a.add_argument('--engine'); a.add_argument('--part', default='0/1'); a.add_argument('--self', action='store_true'); a.add_argument('--theory', action='store_true'); a.add_argument('--join', action='store_true'); a.add_argument('--jobs', type=int, default=4); a.add_argument('--max', type=int, default=0); a.add_argument('--each', type=int, default=6); a.add_argument('--ids'); o = a.parse_args(); k, n = map(int, o.part.split('/')); t0 = time.time()
    if o.pick: return pick(o.pick)
    if o.theory:
        os.makedirs(f'{END}/sf', exist_ok=True); out = {}
        with ProcessPoolExecutor(o.jobs) as P:
            for t, v, e in P.map(theory, [(o.engine, x) for x in TH if not o.ids or x[0] in o.ids.split(',')][k::n]):
                if e: print('FAILED', t, e)
                else: out[t] = v; print(t, v['sn'][:90])
        json.dump(out, open(f'{END}/sf/theory-{k}.json', 'w'), separators=(',', ':'), ensure_ascii=False); print(len(out), 'theory,', round(time.time() - t0), 's'); return
    if o.join:
        X = {}
        for f in glob.glob(f'{END}/sf/theory-*.json'): X.update(json.load(open(f))); os.remove(f)
        M.dump(f'{END}/theory.gz', X); d = json.load(open(f'{END}/index.json')); d['theory'] = [x for x in d['theory'] if x['id'] in X]; json.dump(d, open(f'{END}/index.json', 'w'), separators=(',', ':'), ensure_ascii=False); print(len(X), 'theory positions')
    sys.argv = [sys.argv[0]] + [x for x in sys.argv[1:] if x != '--ids']; M.main()
if __name__ == '__main__': main()
