#!/usr/bin/env python3
"""Opening Lab: the Game Lab for the lines of the openings (learn/train/<ID>.json) -> learn/lab/<ID>.gz and learn/lab/index.json
  python openlab.py --engine <stockfish> [--ids O01,S01] [--lines 2] [--jobs 4] [--part 0/20]   or only --index
Each line gets what a library game gets (explain.py), and more for each own move:
  w  the tempting move that is wrong, and the line that punishes it: [[idea], line, score, [why]]
  b  what the other side plays most in real games instead of the line, with the answer of the Opening Repertoire (learn/repertoire): [line, score, % of games or 0, why]
  pp the pawn moves at the end of the line, good ones and bad ones: [half-moves of "go" before it, [[move and what follows, score, [why], [what punishes it]]]]
  ch the plans, pawn breaks, pieces and usual mistakes of the coach page (learn/repertoire/coach), and how the game can go on (the engine plays both sides)
Scores in the file are for White.
  python openlab.py --tree ...: the same for every position of the deep repertoire (learn/repertoire/tree) -> learn/lab/tree/<ID>.gz:
  { root: [half-move], n: [[their half-move, your half-move] for each node in the order of the tree], leaf: { number of the node: [chapter, pp, moves of the engine where the tree ends] } }"""
import argparse, glob, gzip, json, os, sys, time
from concurrent.futures import ProcessPoolExecutor
import chess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from engine import APP, Engine, asker, lines, NODES
from explain import see, explain, small, pack, facts, pick, swing, quiet_end, calm, ucis, level, pct
from openings import plan
NODES.update(reply=120000, tempt=60000, go=150000); ON = 12
LURE = {'free', 'win', 'check', 'fork', 'hitx', 'hit', 'kick', 'trade', 'centre', 'develop', 'sac', 'break', 'pin'}
load = lambda p, d=None: json.load(open(f'{APP}/learn/{p}')) if os.path.exists(f'{APP}/learn/{p}') else d
key = lambda b: ' '.join(b.fen().split(' ')[:4])
def known():
    """positions of every course line of every opening: a move that is an opening of its own is never called wrong"""
    out = set()
    for f in glob.glob(f'{APP}/learn/train/[OSG]*.json'):
        for l in json.load(open(f))['lines']:
            b = chess.Board()
            for s in l['m'].split(): b.push_san(s); out.add(key(b))
    return out
def answers(ID):
    """every position of the repertoire of this opening -> [(their move, answer, why, line after it, % of games or None, eval)]"""
    out = {}
    for f in [f'{APP}/learn/repertoire/{ID}.json'] + sorted(glob.glob(f'{APP}/learn/repertoire/{ID}-*.json')):
        d = json.load(open(f)); b = chess.Board(); at = [b.copy()]
        for s in d['line']: b.push_san(s); at.append(b.copy())
        for st in d['steps']: out.setdefault(key(at[st['ply']]), [(m[0], m[1], m[2] or g['r'], m[6].split(), m[8] if (m[8] or 0) < 95 else None, m[4], m[5] or 0) for g in st['groups'] for m in g['m']])
    return out
def legal(b, sans):
    c = b.copy(stack=False); u = []
    for s in sans:
        try: m = c.parse_san(s)
        except ValueError: break
        u.append(m.uci()); c.push(m)
    return u, c
def branches(ask, b, real, rep, side):
    """b: the other side is to move; real: the move of the line"""
    rows = [r for r in rep.get(key(b), []) if r[0] != real]; out = []; seen = set()
    often = sorted([r for r in rows if (r[4] or 0) >= 4], key=lambda r: -r[4])[:3]
    if not often:
        best = ask('reply', b.fen(), 4, 10)
        for v, pv in best:
            if v < best[0][0] - 60: continue
            s = b.san(chess.Move.from_uci(pv.split()[0])); r = next((r for r in rows if r[0] == s), None)
            if s != real and r: often.append(r)
        often = often[:2]
    gift = sorted([r for r in rows if r not in often and (r[5] or 0) >= 150 and ((r[4] or 0) >= .5 or r[6] >= .15)], key=lambda r: (-(r[4] or 0), -r[6]))[:1]
    for r in often + gift:
        u, c = legal(b, [r[0], r[1]] + r[3][:3])
        if len(u) < 2 or u[0] in seen: continue
        k = len(u)
        while k > 2 and not calm(b, u, k): k -= 1
        c = b.copy(stack=False)
        for x in u[:k]: c.push_uci(x)
        v = ask('reply', c.fen(), 1, 2); v = v[0][0] * (1 if c.turn else -1) if v else 0; seen.add(u[0]); out.append([ucis(u[:k]), v, round(r[4] or 0), r[2], 1 if r in gift else 0])
    return out
def tempting(ask, b, C, side, last, told, book):
    """the move the hand wants to play, and why it is wrong"""
    best = C[0][0]; skip = {l.split()[0] for v, l in C}; found = []
    if abs(best) > 700: return None
    for m in b.legal_moves:
        if m.uci() in skip or m.to_square in told or b.is_capture(m) and see(b, m) < 0 and not b.gives_check(m): continue      # a piece that is simply lost tempts nobody
        t = b.piece_type_at(m.from_square)
        if t == chess.QUEEN and b.is_capture(m) and see(b, m) < 0: continue
        if t != chess.PAWN and not b.is_capture(m):                                   # somebody next to the square simply takes it: no temptation; a queen far away is easy to forget
            z = b.copy(stack=False); z.push(m); near = [q for q in z.attackers(not side, m.to_square) if z.piece_type_at(q) == chess.PAWN or chess.square_distance(q, m.to_square) < 3]
            if near and (not z.attackers(side, m.to_square) or any(z.piece_type_at(q) == chess.PAWN for q in near) or t == chess.QUEEN): continue
        a = b.copy(stack=False); a.push(m); F = [f for f in facts(b, m, a, last, None, None, (), False, True, None, side)[0] if f[1] in LURE]
        if F and key(a) not in book: found.append((F[0][0], m, F, a))
    found.sort(key=lambda f: -f[0]); good = []
    for w, m, F, a in found[:6]:
        r = ask('tempt', a.fen(), 1, 10)
        if not r: continue
        loss = best + r[0][0]
        if not 70 <= loss <= 1200: continue
        R = r[0][1].split(); k = quiet_end(a, R, 1, 7); d, what = swing(a, R[:k]); took = swing(b, [m.uci()])[0]; n = d - took
        if not calm(a, R, k): what = ''
        good.append((w + 12 * (n >= 1) + min(loss, 400) / 40, m, F, R[:k], -r[0][0], n, loss, a))
    if not good: return None
    w, m, F, R, v, n, loss, a = max(good, key=lambda g: g[0]); told.add(m.to_square); s = a.san(chess.Move.from_uci(R[0])); d, what = swing(b, [m.uci()] + R)
    why = ['w_bad', s, ['w_mateq']] if v < -9000 else ['w_bad', s, ['w_win', swing(chess_after(b, m), R)[1]]] if d <= -1 and calm(a, R, len(R)) and swing(a, R)[0] >= 1 else ['w_less', s, pct(loss)]
    return [[list(f[1:]) for f in F[:1]], ucis([m.uci()] + R), v * (1 if side else -1), [why]]
def chess_after(b, m): a = b.copy(stack=False); a.push(m); return a
def pushes(ask, b, side):
    """the pawn moves of the reader in this position: up to three good ones and three that are wrong now"""
    if b.turn != side or b.is_check(): return []
    top = ask('hero', b.fen(), 3, 12); best = top[0][0] if top else 0; out = []
    if not top or abs(best) > 700: return []
    for m in b.legal_moves:
        if b.piece_type_at(m.from_square) != chess.PAWN or m.promotion and m.promotion != chess.QUEEN: continue
        a = chess_after(b, m); q = ask('tempt', a.fen(), 1, 10)
        if not q: continue
        R = q[0][1].split(); v = -q[0][0]; lost = best - v; k = quiet_end(a, R, 1, 5); F = [f for f in facts(b, m, a, None, None, None, (), False, False, None, side)[0]]; n, what = swing(a, R[:k]); s = a.san(chess.Move.from_uci(R[0]))
        if lost >= 60: F = [(f[0], 'w_king') if f[1] == 'luft' else f for f in F]
        bad = [['w_bad', s, ['w_win', what]]] if lost >= 60 and n >= 1 and calm(a, R, k) else [['w_less', s, pct(lost)]] if lost >= 60 else []
        out.append([lost, (F[0][0] if F else 0), ucis([m.uci()] + R[:k]), v * (1 if side else -1), pack([list(f[1:]) for f in pick(F, 1)]), pack(bad)])
    good = sorted([q for q in out if q[0] < 45], key=lambda q: (q[0] // 15, -q[1]))[:3]; wrong = sorted([q for q in out if q[0] >= 60], key=lambda q: -q[1])[:3]
    return [q[2:] for q in good + wrong]
def shape(b): return {(s, c) for c in (True, False) for s in b.pieces(chess.PAWN, c)}
def near(ID, l, b):
    """a line without a coach page: the page of a variation of the same opening with (nearly) the same pawns"""
    best = None
    for f in glob.glob(f'{APP}/learn/repertoire/coach/{ID}*.json'):
        c = json.load(open(f)); x = chess.Board()
        try:
            for s in c['pos']['line'].split(): x.push_san(s)
        except (ValueError, KeyError): continue
        d = len(shape(x) ^ shape(b))
        if d <= 4 and (best is None or d < best[0]): best = (d, c)
    return best and best[1]
def chapters(ID, l, main, t, side, n, sv, end=None):
    """texts of the course and of the coach page around the line"""
    me, he = (l['wp'], l['bp']) if side else (l['bp'], l['wp']); c = load(f"repertoire/coach/{ID}-{l['id']}.json") or (load(f'repertoire/coach/{ID}.json') if l['k'] == 'main' or l['n'].startswith('Main line') else None); P = plan(t)
    first = {'at': 0, 'f': 0, 'h': f"{t}: {l['n']}", 't': [f"You have {'White' if side else 'Black'}. {l['note']}", f'<b>Your plan:</b> {me}', f'<b>The plan of the other side:</b> {he}', ['c_jobs']]}
    out = [first, sv]
    other = not c and end is not None and near(ID, l, end); c = c or other
    if c:
        two = lambda rows: [f'<b>{a}</b>: {b}' for a, b in rows]; sq = [[s, 'ok'] for s in c['pos'].get('marks', [])]; add = lambda h, t, m=(): out.append({'at': n, 'f': 1, 'h': h, 't': t, 'm': m}) if t else None; c = {**{k: [] for k in ('you', 'them', 'breaks', 'pieces', 'trades', 'slips')}, **c}
        
        if other: add('The plans of this kind of position', ['The pawns stand almost as in another line of this opening, so its plans help you here too. Look first if the pieces can really do it.'])
        else: out.insert(1, {'at': n, 'f': 1, 'h': c['pos']['t'], 't': c['pos']['p'], 'm': sq})
        add('Your plan, step by step', two(c['you'])); add('What the other side wants, and your answer', two(c['them']))
        add('The pawn moves that open the game', [f'<b>{q[0]}: when?</b> {q[1]}' + (f' <b>When not?</b> {q[2]}' if len(q) > 2 and q[2] else '') for q in c['breaks']]); add('Where your pieces belong', two(c['pieces']) + ([f"<b>Your problem piece: {c['bad'][0][0].lower() + c['bad'][0][1:]}.</b> {c['bad'][1]}"] if c.get('bad') else []))
        add('Good trades and bad trades', [f"<b>{'Good' if g == 'good' else 'Bad'}: {a[0].lower() + a[1:]}.</b> {b}" for g, a, b in c['trades']]); add('The usual mistakes here', two(c['slips'])); add('If it comes to an endgame', [c['end']] if c.get('end') else [])
    return out
def one(job):
    path, ID, limit, cut = job; d = load(f'train/{ID}.json'); side = d['side'] == 'w'; rep = answers(ID); book = known(); e = Engine(path); ask = asker(e); M = load(f'repertoire/masters/{ID}.json', {}); labs, rows, bad = {}, [], []
    for l in piece(d['lines'][:limit or 999], cut):
        try:
            sans = l['m'].split(); n = len(sans); told = set(); main = d['lines'][0]['m'].split(); same = 0 if l is d['lines'][0] else next((i for i, (u, v) in enumerate(zip(sans, main)) if u != v), min(n, len(main)))      # moves known from the main line
            b = chess.Board(); at = [b.copy()]
            for s in sans: b.push_san(s); at.append(b.copy())
            more = []
            while len(more) < ON and not b.is_game_over():
                u = ask('go', b.fen(), 1, 12)[0][1].split()[0]; m = chess.Move.from_uci(u); more.append(u); sans.append(b.san(m)); b.push(m)
            raw = lines(ask, sans, d['side']); E = explain(0, [0, 0, 0, 0, 1], raw, sans, d['t'], '', ('', ''), upto=n); E['mv'] = E['mv'][:n]; W, Bb = [0] * n, [0] * n
            for p in range(n):
                if (p % 2 == 0) != side: continue
                x = at[p]; mv = E['mv'][p]; D = mv.get('d') or []
                if D and D[0][0] in ('d_bad', 'd_badx'): D[0] = ['d_gamb', sans[p], D[0][1], pct(raw['p'][p][0][0][0] - E['ev'][p + 1] * (1 if side else -1))]
                mv.pop('x', None); t = mv.get('t')
                if t and t[0] == 't_miss': mv.pop('t')
                last = (chess.parse_square(at[p].peek().uci()[2:4]), at[p - 1].is_capture(at[p].peek())) if p and at[p].move_stack else None
                if p >= 2 and raw['p'][p][0]: w = tempting(ask, x, [r for r in raw['p'][p][0]] + [[0, x.parse_san(sans[p]).uci()]], side, last, told, book); W[p] = w and [pack(w[0]), w[1], w[2], pack(w[3])] or 0
                if p + 1 >= same: Bb[p] = branches(ask, at[p + 1], sans[p + 1] if p + 1 < n else None, rep, side) or 0
            k = calm(at[n], more, len(more)) and len(more) or next((k for k in range(len(more), 3, -1) if calm(at[n], more, k)), len(more)); E['ch'] = chapters(ID, l, d, d['t'], side, n, E['ch'][0], at[n]); ev = E['ev'][n + k]; E['ev'] = E['ev'][:n + 1]
            for c in E['ch']: c['m'] = [tuple(q) for q in c.get('m', [])]
            S = small(E); S['w'] = W; S['b'] = Bb; S['same'] = same; z = at[n] if at[n].turn == side else chess_after(at[n], chess.Move.from_uci(more[0])) if more else at[n]; S['pp'] = [0 if at[n].turn == side else 1, pushes(ask, z, side)]; S['go'] = [ucis(more[:k]), ev]; g = (M.get(l['id']) or M.get('') if l['k'] == 'main' or l['n'].startswith('Main line') else M.get(l['id'])) or []; S['gm'] = [[q[0], q[1], q[2]] for q in (g[-1] if g and isinstance(g[-1], list) else [])[:3]]
            labs[l['id']] = S; rows.append([l['id'], l['n'], l['k'], l['m']])
        except Exception as x:
            import traceback; bad.append((ID, l['id'], repr(x), traceback.format_exc()[-400:]))
    e.say('quit'); os.makedirs(f'{APP}/learn/lab', exist_ok=True)
    open(f'{APP}/learn/lab/{ID}{tail(cut)}.gz', 'wb').write(gzip.compress(json.dumps({'t': d['t'], 'side': d['side'], 'lines': rows, 'labs': labs}, separators=(',', ':'), ensure_ascii=False).encode(), 9, mtime=0)); return ID, len(labs), bad
FIELDS = ('p', 'a', 'g', 'x', 'd', 'see', 'r', 'm', 'ar', 't', 'cl', 'ce', 'ci', 'cv')
def treelab(job):
    path, ID, limit, cut = job; T = load(f'repertoire/tree/{ID}.json'); d = load(f'train/{ID}.json'); R = load(f'repertoire/{ID}.json'); side = R['side'] == 'w'; e = Engine(path); ask = asker(e); book = known(); rep = None; bad = []
    nodes = []; leaves = []                                  # nodes: [path of moves up to and with the answer]; leaves: (number, moves, tail)
    def walk(kids, ms):
        for k in kids:
            if len(k) == 3: continue
            me = ms + [k[0], k[2]]; i = len(nodes); nodes.append(me); real = [q for q in k[5] if len(q) > 3]
            if real: walk(k[5], me)
            else: leaves.append((i, me, [q[0] for q in k[6]] if not k[5] else []))
    walk(T['kids'], T['root']); num = {tuple(m): i for i, m in enumerate(nodes)}; out = [None] * len(nodes); leaf = {}; root = [None] * len(T['root'])
    for i, ms, rest in piece(leaves[:limit or None], cut):
        try:
            b = chess.Board(); at = [b.copy()]; sans = []
            for s in ms + rest:
                try: b.push_san(s)
                except ValueError: break
                sans.append(s); at.append(b.copy())
            n = len(ms); Q = []; pv = []
            if len(sans) == n and not b.is_game_over():           # the tree only repeats a position from here: the engine plays on
                q = ask('other' if b.turn != side else 'hero', b.fen(), 1 if b.turn != side else 3, 12); pv = q[0][1].split()[:6] if q else []
                for u in pv: m = chess.Move.from_uci(u); sans.append(b.san(m)); b.push(m); at.append(b.copy())
            for p, x in enumerate(at):
                if p <= n and not x.is_game_over():
                    mine = x.turn == side; row = ask('hero' if mine else 'other', x.fen(), 3 if mine else 1, 12); th = None
                    if not x.is_check():
                        c = x.copy(stack=False); c.turn = not c.turn; c.ep_square = None
                        if c.is_valid() and any(c.legal_moves): th = ask('threat', c.fen(), 1, 7); th = th[0] if th else None
                    Q.append([row, th]); v = row[0][0] * (1 if x.turn else -1) if row else 0
                else: Q.append([[[v * (1 if x.turn else -1), at[p + 1].peek().uci() if p + 1 < len(at) else next((m.uci() for m in x.legal_moves), '')]], None])
            E = explain(0, [0, 0, 0, 0, 1], {'h': R['side'], 'p': Q}, sans, d['t'], '', ('', ''), upto=n); E['mv'] = E['mv'][:n]
            want = [p for p in range(n) if (p < len(root) and root[p] is None) or (p >= len(root) and out[num[tuple(ms[:p + 1 + (len(root) + p + 1) % 2])]] is None)]
            told = set(); W = {}
            for p in want:
                if (p % 2 == 0) != side: continue
                mv = E['mv'][p]; D = mv.get('d') or []
                if D and D[0][0] in ('d_bad', 'd_badx'): D[0] = ['d_gamb', sans[p], D[0][1], pct(Q[p][0][0][0] - E['ev'][p + 1] * (1 if side else -1))]
                mv.pop('x', None)
                if mv.get('t') and mv['t'][0] == 't_miss': mv.pop('t')
                last = (at[p].peek().to_square, at[p - 1].is_capture(at[p].peek())) if p else None
                if p >= 2 and Q[p][0]:
                    w = tempting(ask, at[p], Q[p][0] + [[0, at[p].parse_san(sans[p]).uci()]], side, last, told, book)
                    if w: W[p] = [pack(w[0]), w[1], w[2], pack(w[3])]
            S = small(E); ent = lambda p: {**{k: S[k][p] for k in FIELDS if S[k][p]}, **({'w': W[p]} if p in W else {}), 'e': E['ev'][p + 1]}
            for p in want:
                if p < len(root): root[p] = ent(p)
                elif (p - len(root)) % 2 == 1: out[num[tuple(ms[:p + 1])]] = [ent(p - 1), ent(p)]
            z = at[n]; off = 0
            if z.turn != side and n + 1 < len(at): z = at[n + 1]; off = 1
            leaf[i] = [S['ch'][0], [off, pushes(ask, z, side)], ' '.join(pv)]
        except Exception as x:
            import traceback; bad.append((ID, i, repr(x), traceback.format_exc()[-300:]))
    e.say('quit'); os.makedirs(f'{APP}/learn/lab/tree', exist_ok=True)
    open(f'{APP}/learn/lab/tree/{ID}{tail(cut)}.gz', 'wb').write(gzip.compress(json.dumps({'root': root, 'n': out, 'leaf': leaf, 'ev0': E['ev'][0]}, separators=(',', ':'), ensure_ascii=False).encode(), 9, mtime=0)); return ID, sum(q is not None for q in out), bad[:3] + ([len(bad)] if bad else []) + [f'of {len(out)} nodes, {len(leaves)} lines']
def piece(rows, cut): k, n = cut; return rows[len(rows) * k // n:len(rows) * (k + 1) // n]
def tail(cut): return f'.{cut[0]}' if cut[1] > 1 else ''
def join(ids):
    """the pieces <ID>.<k>.gz of --cut -> <ID>.gz"""
    save = lambda f, d: open(f, 'wb').write(gzip.compress(json.dumps(d, separators=(',', ':'), ensure_ascii=False).encode(), 9, mtime=0))
    for d in (f'{APP}/learn/lab', f'{APP}/learn/lab/tree'):
        for i in ids:
            fs = sorted(glob.glob(f'{d}/{i}.*.gz'), key=lambda f: int(f.split('.')[-2])); P = [json.loads(gzip.open(f).read()) for f in fs]
            if not P: continue
            x = P[0]
            for y in P[1:]:
                if 'labs' in x: x['lines'] += y['lines']; x['labs'].update(y['labs'])
                else: x['leaf'].update(y['leaf']); x['n'] = [u or v for u, v in zip(x['n'], y['n'])]; x['root'] = [u or v for u, v in zip(x['root'], y['root'])]
            save(f'{d}/{i}.gz', x); print(i, len(x['labs']) if 'labs' in x else f"{sum(q is not None for q in x['n'])} of {len(x['n'])} nodes", 'from', len(P), 'pieces')
            for f in fs: os.remove(f)
def main():
    a = argparse.ArgumentParser(); a.add_argument('--engine'); a.add_argument('--ids'); a.add_argument('--lines', type=int, default=0); a.add_argument('--jobs', type=int, default=4); a.add_argument('--part', default='0/1'); a.add_argument('--index', action='store_true'); a.add_argument('--tree', action='store_true'); a.add_argument('--cut', default='0/1', help='only piece k of n of the lines of each opening; --join puts the pieces together'); a.add_argument('--join', action='store_true'); o = a.parse_args(); t0 = time.time()
    ALL = [x[0] for x in load('train/index.json')]; k, parts = map(int, o.part.split('/')); cut = tuple(map(int, o.cut.split('/'))); ids = [] if o.index else o.ids.split(',') if o.ids else ALL[k::parts]
    if o.join: return join(ids)
    with ProcessPoolExecutor(o.jobs) as X:
        for i, n, bad in X.map(treelab if o.tree else one, [(o.engine, i, o.lines, cut) for i in ids if not o.tree or os.path.exists(f'{APP}/learn/repertoire/tree/{i}.json')]): print(i, n, 'lines', round(time.time() - t0), 's', *bad, sep=' ', flush=True)
    if o.tree: return
    idx = []
    for i in ALL:
        f = f'{APP}/learn/lab/{i}.gz'
        if os.path.exists(f): d = json.loads(gzip.open(f).read()); idx.append([i, d['t'], d['side'], [r[:3] for r in d['lines']]] + ([1] if os.path.exists(f'{APP}/learn/lab/tree/{i}.gz') else []))
    json.dump(idx, open(f'{APP}/learn/lab/index.json', 'w'), separators=(',', ':'), ensure_ascii=False)
if __name__ == '__main__': main()
