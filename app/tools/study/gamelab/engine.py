#!/usr/bin/env python3
"""Game Lab, step 1: Stockfish on every position of every library game.
Output (gzip JSON): {"<game id>": {"h": hero 'w'|'b', "p": [per position: [lines, threat]]}}
  lines: [[score, "uci uci ..."], ...] best first, score for the side to move (mate in n = 10000 - n); three lines when the hero is to move, else one
  threat: [score, "uci ..."] what the side that just moved would do with a second move, or null (in check)
The hero is the winner; in a draw the higher rated player, else White.
  python engine.py --engine <stockfish> --part 0/240 --out part-0.json.gz [--games 18215,5]"""
import argparse, gzip, json, os, subprocess, sys, time
import chess
APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')
NODES = {'hero': 200000, 'other': 80000, 'threat': 40000}

class Engine:
    def __init__(s, path):
        s.p = subprocess.Popen([path], stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True, bufsize=1); s.pv = 1
        s.say('uci'); s.wait('uciok'); s.say('setoption name Hash value 64'); s.say('isready'); s.wait('readyok')
    def say(s, t): s.p.stdin.write(t + '\n'); s.p.stdin.flush()
    def wait(s, w):
        out = []
        while True:
            l = s.p.stdout.readline()
            if not l: raise RuntimeError('engine stopped')
            out.append(l)
            if l.startswith(w): return out
    def search(s, fen, k, nodes, keep):
        if k != s.pv: s.say(f'setoption name MultiPV value {k}'); s.pv = k
        s.say('position fen ' + fen); s.say(f'go nodes {nodes}'); best = {}
        for l in s.wait('bestmove'):
            if ' pv ' not in l or 'bound' in l: continue
            t = l.split(); i = t.index('score'); n = int(t[t.index('multipv') + 1]) if 'multipv' in t else 1; v = int(t[i + 2])
            if t[i + 1] == 'mate': v = 10000 - v if v > 0 else -10000 - v
            best[n] = [v, ' '.join(t[t.index('pv') + 1:][:keep])]
        return [best[n] for n in sorted(best)]

def hero(g, m):
    if g[4] != 1: return 'w' if g[4] == 0 else 'b'
    w, b = (int(x) if str(x).isdigit() else 0 for x in m[1:3])
    return 'b' if b > w else 'w'

def asker(e):
    cache = {}
    def ask(kind, fen, k, keep):
        if len(cache) > 150000: cache.clear()
        key = (kind, fen.rsplit(' ', 2)[0])
        if key not in cache: cache[key] = e.search(fen, k, NODES[kind], keep)
        return cache[key]
    return ask
def lines(ask, sans, h, fen=chess.STARTING_FEN):
    b = chess.Board(fen); rows = []
    for san in sans + [None]:
        if b.is_game_over(claim_draw=False): rows.append([[], None])
        else:
            mine = (b.turn == chess.WHITE) == (h == 'w'); row = ask('hero' if mine else 'other', b.fen(), 3 if mine else 1, 12); th = None
            if not b.is_check():
                c = b.copy(stack=False); c.turn = not c.turn; c.ep_square = None
                if c.is_valid() and any(c.legal_moves): th = ask('threat', c.fen(), 1, 7); th = th[0] if th else None
            rows.append([row, th])
        if san: b.push_san(san)
    return {'h': h, 'p': rows}

def main():
    a = argparse.ArgumentParser(); a.add_argument('--engine', required=True); a.add_argument('--part', default='0/1'); a.add_argument('--out', required=True); a.add_argument('--games'); a.add_argument('--minutes', type=float, default=330); o = a.parse_args()
    meta = json.load(open(f'{APP}/study/data/meta.json')); G = meta['games']; part, parts = map(int, o.part.split('/')); chunks = {}
    def moves(i):
        n = i // meta['chunk']
        if n not in chunks: chunks.clear(); chunks[n] = json.load(open(f'{APP}/study/data/moves/{n:02d}.json'))
        return chunks[n][i - n * meta['chunk']]
    ids = [int(x) for x in o.games.split(',')] if o.games else range(len(G) * part // parts, len(G) * (part + 1) // parts)
    e, out, t0 = Engine(o.engine), {}, time.time(); ask = asker(e)
    for i in ids:
        if time.time() - t0 > 60 * o.minutes: print('out of time at', i); break
        m = moves(i); h = hero(G[i], m); out[i] = lines(ask, m[3].split(' '), h)
    with gzip.open(o.out, 'wt', compresslevel=9) as f: json.dump(out, f, separators=(',', ':'))
    print(len(out), 'games', round(time.time() - t0), 's', os.path.getsize(o.out), 'bytes'); e.say('quit')
if __name__ == '__main__': main()
