#!/usr/bin/env python3
"""A model game with questions for every variation: writes "game" into coach/<ID>-<line id>.json.

    python variation_games.py --games candidates.json --engine stockfish [--only O01-36bb668,...] [--jobs 4]

candidates.json: {variation: [{w, b, e: [Elo, Elo], y: year, r: result, m: moves, p: half-moves of the line that the game shares, at: half-move where it leaves it,
url, ev: event, src: 'B' (Lichess broadcast) or 'L' (Lichess rated game)}]}, games that the student's side won.
The game with the fewest mistakes of the winner is taken. A question stands where the winner's move is the engine's best (or within 15 centipawns), is not a plain
recapture, and matters. The sentence after it comes from reasons.py, so every fact in it is read from the board, and the engine's line follows.
A page that already has a game written by hand keeps it.
"""
import argparse
import json
import re
from multiprocessing import Pool
from pathlib import Path

import chess
import chess.engine

import reasons
from engine_all import TRAIN

HERE = Path(__file__).resolve().parent / 'coach'
N = {1: 'pawn', 2: 'knight', 3: 'bishop', 4: 'rook', 5: 'queen', 6: 'king'}
VAL = {1: 1, 2: 3, 3: 3, 4: 5, 5: 9, 6: 99}
BARE = re.compile(r'^(Brings|Moves|Develops) the \w+( away from the attack,)? to \w\d\.$|^Moves the pawn to \w\d\.$')
E = SF = None


def start(path):
    global SF
    SF = path


def look(b, nodes, tag, n=1):
    global E
    if E is None:
        E = chess.engine.SimpleEngine.popen_uci(SF)
        E.configure({'Hash': 64})
    return E.analyse(b, chess.engine.Limit(nodes=nodes), multipv=n, game=tag)


def score(x, me):
    return x['score'].pov(me).score(mate_score=3000)


def question(b):
    me, last = b.turn, b.peek()
    if b.is_check():
        return 'You are in check. What is the best answer?'
    q = b.copy()
    q.pop()
    pc, sq = N[b.piece_type_at(last.to_square)], chess.square_name(last.to_square)
    s = 'The other king castled.' if q.is_castling(last) else f'The {pc} took on {sq}.' if q.is_capture(last) else f'The {pc} went to {sq}.'
    hang = [t for t in b.occupied_co[me] and chess.SquareSet(b.occupied_co[me]) if b.piece_type_at(t) in (2, 3, 4, 5) and b.attackers(not me, t)
            and (not b.attackers(me, t) or min(VAL[b.piece_type_at(a)] for a in b.attackers(not me, t)) < VAL[b.piece_type_at(t)])]
    if hang:
        t = max(hang, key=lambda t: VAL[b.piece_type_at(t)])
        s += f' Your {N[b.piece_type_at(t)]} on {chess.square_name(t)} is attacked.'
    return s + ' What do you play?'


def work(job):
    name, cs, me = job
    ok = []
    for g in cs[:4]:
        b, v = chess.Board(), []
        try:
            for san in g['m'].split():
                v.append(max(-900, min(900, score(look(b, 12000, g['url'])[0], me))))
                b.push_san(san)
        except (ValueError, AssertionError):
            continue
        own = [max(0, v[p] - v[p + 1]) for p in range(g['at'], len(v) - 1) if (p % 2 == 0) == me]
        g['cost'] = sum(own) / max(1, len(own)) + max(own or [0]) / 15 - g['p'] * 4 - (6 if g['src'] == 'B' else 0) + (200 if v[-1] < 250 else 0)
        ok.append(g)
    if not ok:
        return name, None
    g = min(ok, key=lambda g: g['cost'])
    b, st, mv = chess.Board(), [], g['m'].split()
    for p, san in enumerate(mv):
        m = b.parse_san(san)
        last = b.peek() if b.move_stack else None
        if b.turn == me and p >= g['at'] - 1 and b.legal_moves.count() > 2 and not (b.is_capture(m) and last and m.to_square == last.to_square):
            r = look(b, 150000, g['url'] + 'x', 4)
            v = [(x['pv'][0], score(x, me), x['pv'][:5]) for x in r]
            own = next((x for x in v if x[0] == m), None)
            if own and v[0][1] - own[1] <= 15 and own[1] > -150:
                other = max([x for y, x, _ in v if y != m] or [own[1]])
                why = reasons.why(b, m)
                worth = min(200, own[1] - other) * (.3 if own[1] > 900 and not b.gives_check(m) else 1) + (0 if BARE.match(why) else 30) + (15 if b.is_check() else 0) * -1
                good = [b.san(y) for y, x, _ in v if y != m and x >= own[1] - 20]
                text = f'{san}. {why}' + (' Everything else is much weaker.' if own[1] - other >= 150 else '')
                if len(own[2]) > 2:
                    text += f' The engine goes on {b.variation_san(own[2])}.'
                st.append((worth, p, [p, question(b), text if me else '...' + text, good]))
        b.push(m)
    g['stops'] = []
    for worth, p, s in sorted(st, key=lambda x: (-x[0], x[1])):
        if len(g['stops']) < 6 and all(abs(p - x[0]) >= 4 for x in g['stops']):
            g['stops'].append(s)
    g['stops'].sort(key=lambda s: s[0])
    return name, g


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--games', required=True)
    ap.add_argument('--engine', required=True)
    ap.add_argument('--only')
    ap.add_argument('--jobs', type=int, default=4)
    A = ap.parse_args()
    side = {x[0]: x[2] for x in json.loads((TRAIN / 'index.json').read_text())}
    C, jobs = json.loads(Path(A.games).read_text()), []
    for name, cs in sorted(C.items()):
        f = HERE / f'{name}.json'
        if f.exists() and (not A.only or name in A.only.split(',')):
            old = json.loads(f.read_text(encoding='utf-8')).get('game')
            if not old or old.get('auto'):
                jobs.append((name, cs, side[name.split('-')[0]] == 'w'))
    with Pool(A.jobs, start, (A.engine,)) as pool:
        for name, g in pool.imap_unordered(work, jobs):
            if not g or len(g['stops']) < 3:
                print('no game', name, flush=True)
                continue
            f = HERE / f'{name}.json'
            d = json.loads(f.read_text(encoding='utf-8'))
            win, me = (g['w'], g['b']) if g['r'] == '1-0' else (g['b'], g['w']), g['r'] == '1-0'
            elo = f" ({g['e'][0 if me else 1]})" if g['e'][0 if me else 1] else ''
            d['game'] = {'auto': 1, 't': f'{win[0]} plays your side', 'who': [g['w'], g['b'], g['y'], g['r']], 'src': g['url'], 'ev': g['ev'], 'm': g['m'],
                         'intro': f"{win[0]}{elo} wins with this line. The game follows it for {(g['p'] + 1) // 2} moves. Find the moves that decided it.",
                         'stops': g['stops'], 'last': f"Your plan on this page starts with {d['you'][0][0]}. Look in the game where the winner followed the plan, and where the other side let it happen."}
            f.write_text(json.dumps(d, indent=1, ensure_ascii=False) + '\n', encoding='utf-8')
            print(name, g['w'], g['b'], g['e'], len(g['stops']), 'questions', flush=True)


if __name__ == '__main__':
    main()
