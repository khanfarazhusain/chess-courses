#!/usr/bin/env python3
"""Are the steps right? Stockfish judges every move that the steps suggest (the positions come from audit.mjs).
  python audit.py --engine <stockfish> --in a.json --out b.json     python audit.py --join b*.json     a move loses: best score minus the score after it (both for the side to move), in centipawns"""
import argparse, collections, json, sys, os
import chess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from engine import Engine
cap = lambda v: max(-1500, min(1500, v))
def main():
    a = argparse.ArgumentParser(); a.add_argument('--engine'); a.add_argument('--in', dest='i'); a.add_argument('--out'); a.add_argument('--join', nargs='*'); o = a.parse_args()
    if o.join: return join(o.join)
    e = Engine(o.engine); D = json.load(open(o.i))
    for x in D:
        b = chess.Board(x['fen']); r = e.search(x['fen'], 1, 150000, 1)[0]; x['best'] = r[1]; top = cap(r[0]); seen = {}
        def lose(u):
            if u not in seen:
                n = b.copy(stack=False); m = chess.Move.from_uci(u); m = m if m in n.legal_moves else chess.Move.from_uci(u + 'q'); n.push(m); seen[u] = max(0, top - cap(-e.search(n.fen(), 1, 60000, 1)[0][0])) if not n.is_game_over() else 0 if n.is_checkmate() else max(0, top)
            return seen[u]
        x['S'] = [[t, u, v, lose(u)] for t, u, v in x['S']]; x['gml'] = lose(b.parse_san(x['gm']).uci()); x['top'] = top; n = b.copy(stack=False); n.push(chess.Move.null()); x['threat'] = max(0, top + cap(e.search(n.fen(), 1, 60000, 1)[0][0])) if not n.is_check() and n.is_valid() else None
    json.dump(D, open(o.out, 'w'), separators=(',', ':')); e.say('quit')
def line(n, l): l = list(l); print(f'{n:34}{len(l):6}  right {100 * sum(v < 35 for v in l) / max(1, len(l)):5.1f}%  mistake {100 * sum(v >= 80 for v in l) / max(1, len(l)):5.1f}%  average {sum(min(v, 500) for v in l) / max(1, len(l)):6.1f}')
def join(files):
    D = [x for f in files for x in json.load(open(f))]; json.dump(D, open('/tmp/audit-all.json', 'w'))
    for end, quiet in ((False, False), (False, True), (True, False), (True, True)):
        X = [x for x in D if x['end'] == end and (not quiet or x['k'] == 2)]; print('\n==', 'ENDGAME' if end else 'MIDDLEGAME', 'quiet positions, where the lab shows the plan' if quiet else 'all positions', len(X)); line('grandmaster', (x['gml'] for x in X)); T = collections.defaultdict(list)
        for x in X:
            for t, u, v, l in x['S']: T[t].append(l); T[t.split(':')[0] + ' all'].append(l) if ':' in t else None; (T[f'{t} power {min(v, 12) // 3 * 3}+'].append(l) if t == 'burger1' else None); (T[f'{t} wins {min(v, 9)}'].append(l) if t == 'capture' else None); (T[f'plan, attack verdict {v}'].append(l) if t.startswith('plan') else None); (T[f'home, way free {v}'].append(l) if t.startswith('home') else None)
        for t in sorted(T): line(t, T[t])
        for s in (True, False): l = [x['threat'] for x in X if x['safe'] == s and x['threat'] is not None]; print(f'step 1 says safe={s}: {len(l)}, he really threatens 1.0 or more in {100 * sum(v >= 100 for v in l) / max(1, len(l)):.0f}%')
if __name__ == '__main__': main()
