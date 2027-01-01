#!/usr/bin/env python3
"""Middlegame Lab, step 2. The lessons are in midtopics.py, the topics of each game come from midscan.py.
  python midlab.py --pick <midscan files>                 chooses the games -> study/mid/index.json (lessons, numbers from all games, lists) and quiz.json
  python midlab.py --engine <stockfish> --part k/n        the chosen games: tempting wrong moves and pawn moves -> study/mid/x/<id % 64>-<part>.json (--join puts them together)
  python midlab.py --engine <stockfish> --self --part k/n Stockfish plays on from a position of a topic, explained like a library game -> study/mid/sf/<topic>.gz
  python midlab.py --join"""
import argparse, glob, gzip, json, os, sys, time
from concurrent.futures import ProcessPoolExecutor
import chess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from engine import APP, Engine, asker, lines, NODES
from explain import explain, small, pack
from midtopics import GROUPS, T
MID = f'{APP}/study/mid'; meta = json.load(open(f'{APP}/study/data/meta.json')); NODES['tempt'] = NODES['other']
dump = lambda f, o: open(f, 'wb').write(gzip.compress(json.dumps(o, separators=(',', ':'), ensure_ascii=False).encode(), 9, mtime=0))
def lab(i): return json.loads(gzip.open(f'{APP}/study/labs/all/{i // 50}.gz').read())[str(i)]
import functools
@functools.lru_cache(2)
def chunk(k): return json.load(open(f'{APP}/study/data/moves/{k:02d}.json'))
def sans(i): return chunk(i // meta['chunk'])[i % meta['chunk']][3].split(' ')
def slug(t): return t.replace(':', '')
def pick(files):
    G, S = {}, {}
    for f in files:
        d = json.load(open(f)); G.update(d['games'])
        for t, z in d['stats'].items():
            y = S.setdefault(t, {'n': 0, 's': 0, 'm': {}, 'tool': [0, 0, 0]}); y['n'] += z['n']; y['s'] += z['s']; y['tool'] = [a + b for a, b in zip(y['tool'], z.get('tool', [0] * 3))]
            for m, v in z['m'].items(): y['m'][m] = [a + b for a, b in zip(y['m'].get(m, [0] * 5), v)]
    used = {}; out = []
    for t in T:
        L = {'': []} if t[0][1] == ':' else {'+': []} if t[0] in ('dopen', 'open', 'opp', 'oppb') else {'+': [], '-': []}
        for i, (res, slips, n, last, top) in G.items():
            for r in L:
                if t[0] + r not in top: continue
                q, e = top[t[0] + r]
                if t[0][0] != 'x' and not (-120 <= e <= 250 and last >= 100): continue       # the hero wins it from a normal position
                L[r].append((slips * 2 + used.get(i, 0) * 1.5 + abs(n - 75) / 60 + (q > 60) + (e > 150), int(i), q))
        lists = {}
        for r, l in L.items():
            l.sort(); want = 40 if len(L) > 1 else 60; got = []; who = {}
            for s, i, q in l:
                g = meta['games'][i]; hero = g[2] if G[str(i)][0] == 0 else g[3]
                if who.get(hero, 0) >= 5: continue
                who[hero] = who.get(hero, 0) + 1; got.append([i, q]); used[str(i)] = used.get(str(i), 0) + 1
                if len(got) == want: break
            lists[r] = [[i, q, names(i), meta['games'][i][5]] for i, q in got]
        st = {}
        for r in L:
            z = S.get(t[0] + r)
            if not z or not r: continue
            P = [[m, round(100 * v[0] / z['n'], 1), round(100 * v[2] / v[1]), round(100 * v[3] / v[1]), round(v[4] / v[1] / 100, 2)] for m, v in z['m'].items() if v[0] >= 8 and v[0] >= z['n'] * .015]
            isp = lambda m: m[0] in 'abcdefghx'; by = lambda l, k: sorted(l, key=lambda x: -x[1])[:k]; pa = [x for x in P if isp(x[0]) and x[0][0] != 'x']
            st[r] = {'n': z['n'], 's': round(100 * z['s'] / z['n']), 'tool': [round(100 * x / max(1, sum(z['tool']))) for x in z['tool']], 'pawn': by(pa, 8), 'risky': sorted([x for x in pa if x[2] < 78 and x not in by(pa, 8)], key=lambda x: x[2])[:4], 'piece': by([x for x in P if not isp(x[0])], 8)}
        out.append({'id': slug(t[0]), 'g': t[1], 't': t[2], 'sign': t[3], 'you': t[4], 'he': t[5], 'pawns': t[6], 'tool': t[7], 'slip': t[8], 'all': sum(t[0] + r in g[4] for g in G.values() for r in L), 'games': lists, 'st': st})
        print(t[0], {r: len(l) for r, l in lists.items()}, out[-1]['all'])
    os.makedirs(MID, exist_ok=True); json.dump({'groups': GROUPS, 'topics': out, 'games': len(G)}, open(f'{MID}/index.json', 'w'), separators=(',', ':'), ensure_ascii=False); import why; why.add('mid')
    ids = {i for t in out for l in t['games'].values() for i, *_ in l}; Q = quiz(ids); json.dump(Q, open(f'{MID}/quiz.json', 'w'), separators=(',', ':')); print(len(ids), 'different games,', len(Q), 'questions')
def names(i): g = meta['games'][i]; return ' – '.join(meta['players'][x].split(',')[0] for x in g[2:4])
def quiz(ids):
    """positions for the question: checks and captures first, count a target (Burger), or make a plan? [game, half-move, 0 1 2]"""
    from midscan import HITS
    from explain import NUM
    out = [[], [], []]; packs = {}; calm = {NUM[k] for k in ('better', 'route', 'prepare', 'outpost', 'lift', 'openfile', 'double', 'prevent', 'luft', 'ksafe', 'battery', 'zone', 'space')}
    for i in sorted(ids, key=lambda x: (x * 7919) % 10007):
        E = lab(i); s = sans(i); b = chess.Board(); got = False
        for p, x in enumerate(s):
            mv = b.parse_san(x); c = E['ce'][p] if p < len(E['ce']) else 0
            if not got and 24 <= p <= 70 and c and len(c) >= 2 and (b.turn == (E['h'] == 'w')) and not b.is_check() and abs(E['ev'][p]) < 250 and len(b.piece_map()) >= 18:
                w = 1 if b.turn else -1; gap = (c[0] - c[1]) * w; best = (E['ev'][p] - E['ev'][p + 1]) * w < 15; keys = {z[0] for z in E['p'][p] or []}; take = b.is_capture(mv); back = take and b.move_stack and b.peek().to_square == mv.to_square
                k = 0 if (take or b.gives_check(mv)) and not back and gap >= 80 else 1 if not take and not b.gives_check(mv) and keys & HITS and gap >= 50 else 2 if not take and not b.gives_check(mv) and not keys & HITS and keys & calm and abs(gap) < 30 else None
                if best and k is not None and len(out[k]) < 120 and len(out[k]) <= min(map(len, out)) + 8: out[k].append([i, p, k]); got = True
            b.push(mv)
    return [x for r in zip(*out) for x in r]
def chosen():
    d = json.load(open(f'{MID}/index.json')); g = {}
    for t in d['topics']:
        for l in t['games'].values():
            for r in l: g.setdefault(r[0], []).append(r[1])
    return sorted((i, sorted(set(q))) for i, q in g.items())
def extra(job):
    from openlab import pushes, tempting
    path, i, starts = job
    try:
        E = lab(i); s = sans(i); e = Engine(path); ask = asker(e); hero = E['h'] == 'w'; b = chess.Board(); W = {}; P = {}; told = set(); due = set()
        for q in starts:
            q += (q % 2 == 0) != hero; due |= {q, q + 8, q + 16}
        for p, x in enumerate(s):
            if b.turn == hero and min(starts) - 2 <= p <= min(starts) + 40 and not b.is_game_over() and abs(E['ev'][p]) < 700:
                row = ask('hero', b.fen(), 3, 12); mv = b.parse_san(x); last = (b.peek().to_square, b.move_stack and chess_cap(b)) if b.move_stack else None
                w = tempting(ask, b, row + [[0, mv.uci()]], hero, last, told, {})
                if w: W[p] = [pack(w[0]), w[1], w[2], pack(w[3])]
                if p in due:
                    z = pushes(ask, b, hero)
                    if z: P[p] = z
            b.push_san(x)
        e.say('quit'); return i, {'w': W, 'pp': P}, None
    except Exception as x:
        import traceback; return i, None, repr(x) + traceback.format_exc()[-400:]
def chess_cap(b):
    m = b.pop(); r = b.is_capture(m); b.push(m); return r
def play(job):
    """Stockfish on the side of the topic against a much weaker Stockfish (few nodes), so that the plan can be seen and the mistakes get punished"""
    path, t, k, i, q = job
    try:
        s = sans(i)[:q]; e = Engine(path); b = chess.Board(); E = lab(i); side = E['h'] == 'w'; quiet = 0
        for x in s: b.push_san(x)
        while len(s) < q + 110 and not b.is_game_over(claim_draw=True):
            r = e.search(b.fen(), 1, 300000 if b.turn == side else 3000, 1)[0]; m = chess.Move.from_uci(r[1]); s.append(b.san(m)); b.push(m); quiet = quiet + 1 if abs(r[0]) < 12 and len(s) > q + 50 else 0
            if abs(r[0]) > 900 and len(s) > q + 24 or quiet > 8: break
        v = e.search(b.fen(), 1, 300000, 1)[0][0] * (1 if b.turn else -1) if not b.is_game_over() else (0 if b.result(claim_draw=True)[0:3] == '1/2' else 9999 if b.result()[0] == '1' else -9999)
        res = 0 if v > 300 else 2 if v < -300 else 1; h = 'w' if res == 0 else 'b' if res == 2 else 'w' if side else 'b'
        raw = lines(asker(e), s, h); e.say('quit'); op = meta['openings'][meta['games'][i][0]]; X = explain(0, [0, 0, 0, 0, res], raw, s, op, '2027', ('Stockfish', 'Stockfish')); O = small(X); O.update(sn=' '.join(s), st=q, of=i, res=res, same=(h == 'w') == side)
        return t, f's{t}-{k}', O, None
    except Exception as x:
        import traceback; return t, k, None, repr(x) + traceback.format_exc()[-400:]
def main():
    a = argparse.ArgumentParser(); a.add_argument('--pick', nargs='*'); a.add_argument('--engine'); a.add_argument('--part', default='0/1'); a.add_argument('--self', action='store_true'); a.add_argument('--join', action='store_true'); a.add_argument('--jobs', type=int, default=4); a.add_argument('--max', type=int, default=0); a.add_argument('--each', type=int, default=9); o = a.parse_args(); k, n = map(int, o.part.split('/')); t0 = time.time()
    if o.pick: return pick(o.pick)
    os.makedirs(f'{MID}/x', exist_ok=True); os.makedirs(f'{MID}/sf', exist_ok=True)
    if o.join:
        X = {}
        for f in glob.glob(f'{MID}/x/part-*.json'): X.update(json.load(open(f))); os.remove(f)
        for m in range(64):
            z = {i: v for i, v in X.items() if int(i) % 64 == m}
            if z: dump(f'{MID}/x/{m}.gz', z)
        S = {}
        for f in glob.glob(f'{MID}/sf/part-*.json'):
            for g, v in json.load(open(f)).items(): S.setdefault(g[1:].rsplit('-', 1)[0], {})[g] = v
            os.remove(f)
        for t in S: S[t] = dict(sorted(sorted(S[t].items(), key=lambda g: (g[1]['res'] == 1 or not g[1]['same'], len(g[1]['sn'])))[:6]))
        for t, z in S.items(): dump(f'{MID}/sf/{t}.gz', z)
        d = json.load(open(f'{MID}/index.json'))
        for t in d['topics']: t['sf'] = [[g, v['st'], v['res'], int(v['same']), (len(v['sn'].split(' ')) + 1) // 2] for g, v in sorted(S.get(t['id'], {}).items())]
        json.dump(d, open(f'{MID}/index.json', 'w'), separators=(',', ':'), ensure_ascii=False); print(len(X), 'games with extras,', sum(map(len, S.values())), 'Stockfish games'); return
    out = {}
    with ProcessPoolExecutor(o.jobs) as P:
        if o.self:
            d = json.load(open(f'{MID}/index.json')); J = []
            for t in d['topics']:
                if t['g'] in ('mate', 'tactic'): continue
                l = []
                for i, q, *_ in t['games'].get('+', t['games'].get('', [])):
                    E = lab(i)
                    if q >= 12 and 40 <= E['ev'][q] * (1 if E['h'] == 'w' else -1) <= 180: l.append((i, q))
                    if len(l) == o.each: break
                J += [(o.engine, t['id'], j, i, q) for j, (i, q) in enumerate(l[:o.each])]
            for t, g, v, e in P.map(play, J[k::n][:o.max or None]):
                if e: print('FAILED', t, g, e)
                else: out[g] = v
            json.dump(out, open(f'{MID}/sf/part-{k}.json', 'w'), separators=(',', ':'), ensure_ascii=False)
        else:
            for i, v, e in P.map(extra, [(o.engine, i, q) for i, q in chosen()[k::n][:o.max or None]]):
                if e: print('FAILED', i, e)
                else: out[i] = v
            json.dump(out, open(f'{MID}/x/part-{k}.json', 'w'), separators=(',', ':'), ensure_ascii=False)
    print(len(out), 'done,', round(time.time() - t0), 's')
if __name__ == '__main__': main()
