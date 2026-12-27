#!/usr/bin/env python3
"""Make app/learn/repertoire/*.json for every opening from the engine report and the Lichess counts.

    python build_all.py --replies DIR --counts DIR     (the unpacked artifacts of opening-replies-all.yml and opening-counts.yml)

O01 (the Italian Game) keeps its hand-written answers from build.py; it only gets the counts and the links here.
For the others the answers are chosen like this, so that there is little to remember:
- a main-line move gets the course's answer;
- when taking something is clearly best, take it;
- the other moves get the smallest number of different answers, each at most LIMIT below the engine's best move.
Every reason is a true sentence about the move on the board (build_trainer.why). File format: see learn/repertoire.js.
"""
import argparse
import glob
import json
import re
import sys
from collections import Counter
from pathlib import Path

import chess

HERE = Path(__file__).resolve().parent
sys.path[:0] = [str(HERE), str(HERE.parent)]
from build_trainer import why  # noqa: E402
from engine_all import TRAIN, key, openings  # noqa: E402

OUT = TRAIN.parent / 'repertoire'
LIMIT, GOOD, CONT, MANY = 40, 20, 7, 40
VALUE = {1: 1, 2: 3, 3: 3, 4: 5, 5: 9, 6: 0}
ASK = [['Can I take something for free?', 'A piece, or a pawn that nobody guards. Look at the square of the last move first.'],
       ['Is something of mine attacked?', 'Move it, guard it, or chase the attacker away.'],
       ['Nothing special?', 'Play the usual answer of this step.']]


def counts(folder):
    """{position: Counter(move)} from the counted move sequences."""
    seq = Counter()
    for f in glob.glob(f'{folder}/counts-*.json'):
        seq.update(json.load(open(f))['seq'])
    pos, boards = {}, {'': chess.Board()}
    for s in sorted(seq, key=lambda s: s.count(' ')):
        if seq[s] < MANY:
            continue
        head, _, san = s.rpartition(' ')
        b = boards.get(head)
        if b is None:
            continue
        try:
            mv = b.parse_san(san)
        except ValueError:
            continue
        pos.setdefault(key(b), Counter())[b.san(mv)] += seq[s]
        a = b.copy(stack=False)
        a.push(mv)
        boards[s] = a
    return pos


def sans(text):
    return re.sub(r'\d+\.+\s*', '', text).split()


def takes_free(p, mv):
    """A capture that wins material at once: nobody can take back, or the taken piece is worth more."""
    if not p.is_capture(mv) or p.is_en_passant(mv):
        return False
    got, mine = VALUE[p.piece_type_at(mv.to_square)], VALUE[p.piece_type_at(mv.from_square)]
    a = p.copy(stack=False)
    a.push(mv)
    return got > mine or not a.attackers(a.turn, mv.to_square)


def reason(p, san):
    mv = p.parse_san(san)
    t = why(p, mv)
    if takes_free(p, mv):
        a = p.copy(stack=False)
        a.push(mv)
        if not a.attackers(a.turn, mv.to_square):
            t += ' Nobody can take back.'
    return t


def choose(rows, line_move, line_answer):
    """{opponent move: answer}. rows: {move: [[answer, score, line]]}."""
    out, may = {}, {}
    for m, r in rows.items():
        if m == line_move and line_answer:
            out[m] = line_answer
            continue
        top = r[0][1]
        slack = LIMIT if abs(top) < 300 else 80
        may[m] = {x[0]: x[1] for x in r if top - x[1] <= slack and (top < 90000 or x[1] == top)}
    if line_answer:                                       # the course's move first: it is learned anyway
        c = Counter(a for v in may.values() for a in v)
        if c[line_answer] >= max(c.values(), default=0) * .5:
            for m in [m for m in may if line_answer in may[m]]:
                out[m] = line_answer
                del may[m]
    while may:
        c = Counter(a for v in may.values() for a in v)
        best = max(c, key=lambda a: (c[a], sum(v.get(a, 0) for v in may.values()) / c[a]))
        if c[best] == 1:                                  # nothing to share any more: the engine's first choice
            out.update({m: max(v, key=v.get) for m, v in may.items()})
            break
        for m in [m for m in may if best in may[m]]:
            out[m] = best
            del may[m]
    return out


def build(op, title, side, line, rep, freq, train, links):
    me = side == 'w'
    b, steps, says, warn = chess.Board(), [], {}, []
    for ply, san in enumerate(line):
        if b.turn == me:
            b.push_san(san)
            continue
        rows, after = {}, {}
        for mv in b.legal_moves:
            s = b.san(mv)
            p = b.copy()
            p.push(mv)
            after[s] = p
            if not p.is_game_over():
                rows[s] = rep[key(p)]
        nxt = line[ply + 1] if ply + 1 < len(line) else ''
        pick = choose(rows, san, nxt)
        seen = freq.get(key(b), Counter())
        games = sum(seen.values())
        low = min(r[0][1] for r in rows.values())
        item = {}
        for m, a in pick.items():
            p, r = after[m].copy(), rows[m]
            ev = {x[0]: x[1] for x in r}
            top = r[0][1]
            own = reason(p, a)
            free = takes_free(p, p.parse_san(a)) and ev.get(a, -999) >= 100
            if m == san and nxt and (a not in ev or top - ev[a] > 100):
                warn.append((ply, m, a, ev.get(a), r[0][:2]))
                own += f' This is the move of this opening. The engine likes {r[0][0]} more.'
            cont = line[ply + 1:ply + 1 + CONT] if m == san and nxt else sans(next((x[2] for x in r if x[0] == a), ''))[:CONT]
            if not cont or cont[0] != a:
                cont = [a]
            q, ix = p.copy(), []
            for i, s in enumerate(cont):
                mv = q.parse_san(s)
                if i:
                    ix.append(says.setdefault(why(q, mv), len(says)))
                q.push(mv)
            share = round(100 * seen[m] / games, 1) if games >= 200 else None
            w = share / 10 + .1 if share is not None else round(1 / (1 + max(0, top - low) / 60), 2)
            ok = [x[0] for x in r if x[0] != a and top - x[1] <= GOOD]
            p.push_san(a)
            to = next((x for x in (links.get(key(after[m])), links.get(key(p))) if x and x != op), '')
            item[m] = {'row': [m, a, own, ok, ev.get(a), round(w, 2), ' '.join(cont[1:]), ix, share, to], 'free': free}
        order = sorted(item, key=lambda m: (-(item[m]['row'][8] or 0), -item[m]['row'][5]))
        n = Counter(item[m]['row'][1] for m in order if not item[m]['free'])
        if not n:                                         # few legal moves, and each one gives something
            usual = item[san]['row'][1]
        else:
            usual = nxt if nxt and n[nxt] >= max(n.values()) * .5 else n.most_common(1)[0][0]
        groups, special = [], []

        def add(ans, head, moves):
            c = Counter(item[m]['row'][2] for m in moves)
            r = c.most_common(1)[0][0] if ans else ''
            rows_ = []
            for m in moves:
                row = item[m]['row']
                if row[2] == r:
                    row[2] = ''
                rows_.append(row)
            groups.append({'a': ans, 'h': head, 'r': r, 'm': rows_})
        if n:
            add(usual, 'The usual answer', [m for m in order if item[m]['row'][1] == usual and not item[m]['free']])
        if san in item and item[san]['row'][1] != usual and not item[san]['free']:
            a = item[san]['row'][1]
            add(a, 'The main line', [m for m in order if item[m]['row'][1] == a and not item[m]['free']])
        done = {g['a'] for g in groups}
        for a, k in n.most_common():
            ms = [m for m in order if item[m]['row'][1] == a and not item[m]['free']]
            if a in done:
                continue
            if k >= 3:
                add(a, f'Answer: {a}', ms)
            else:
                special += ms
        take = [m for m in order if item[m]['free']]
        if take:
            add('', 'Take it', take)
            groups[-1]['r'] = 'The last move gave you something. Take it.'
        if special:
            add('', 'Special answers', sorted(special, key=order.index))
            groups[-1]['r'] = 'These moves need their own answer.'
        top = [[m, item[m]['row'][8]] for m in order if (item[m]['row'][8] or 0) >= 5][:6]
        steps.append({'ply': ply, 'lead': f'Usual answer: {usual}', 'ready': reason(after[groups[0]['m'][0][0] if n else san], usual), 'top': top, 'groups': groups})
        b.push_san(san)
    d = {'id': op, 't': title, 'side': side, 'line': line, 'ask': ASK, 'why': list(says), 'steps': steps}
    d.update(extra(train, side))
    return d, warn


def extra(train, side):
    m = next(l for l in train['lines'] if l['k'] == 'main')
    return {'plan': m[side + 'p'], 'their': m[('b' if side == 'w' else 'w') + 'p'], 'key': train['key']}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--replies', required=True)
    ap.add_argument('--counts', required=True)
    A = ap.parse_args()
    rep = {}
    for f in glob.glob(f'{A.replies}/all-*.json'):
        rep.update(json.load(open(f)))
    freq = counts(A.counts)
    print(len(rep), 'positions;', len(freq), 'positions with counts;', sum(freq[key(chess.Board())].values()), 'games')
    ops = openings()
    # where the main line of an opening first stands alone: a move that reaches it can link to that opening
    seen = {}
    lines = [(o, l) for o, _, _, l in ops] + [('O01', json.loads((OUT / 'O01.json').read_text())['line'])]
    for o, l in lines:
        b = chess.Board()
        for i, s in enumerate(l):
            b.push_san(s)
            if i >= 1:
                seen.setdefault(key(b), []).append((i, o))
    links = {}
    for k, v in seen.items():                             # shared by several: the plainest one, openings before systems and gambits
        v = [x[1] for x in v]
        links[k] = sorted(v, key=lambda o: ('OSG'.index(o[0]), o))[0]
    index, bad = [], []
    for op, title, side, line in ops:
        d, warn = build(op, title, side, line, rep, freq, json.loads((TRAIN / f'{op}.json').read_text()), links)
        (OUT / f'{op}.json').write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
        index.append([op, title, side, sum(len(g['m']) for s in d['steps'] for g in s['groups'])])
        bad += [(op, *w) for w in warn]
    # the hand-written Italian Game: counts, links and plan
    d = json.loads((OUT / 'O01.json').read_text())
    d.update(extra(json.loads((TRAIN / 'O01.json').read_text()), 'w'), side='w')
    b = chess.Board()
    for ply, san in enumerate(d['line']):
        for s in d['steps']:
            if s['ply'] != ply:
                continue
            c = freq.get(key(b), Counter())
            n = sum(c.values())
            for g in s['groups']:
                for r in g['m']:
                    del r[8:]
                    p = b.copy()
                    p.push_san(r[0])
                    k1 = key(p)
                    p.push_san(r[1])
                    share = round(100 * c[r[0]] / n, 1) if n >= 200 else None
                    if share is not None:
                        r[5] = round(share / 10 + .1, 2)
                    r += [share, next((x for x in (links.get(k1), links.get(key(p))) if x and x != 'O01'), '')]
                g['m'].sort(key=lambda r: -(r[8] or 0))
            s['top'] = sorted(([r[0], r[8]] for g in s['groups'] for r in g['m'] if (r[8] or 0) >= 5), key=lambda x: -x[1])[:6]
        b.push_san(san)
    (OUT / 'O01.json').write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    index.insert(0, ['O01', d['t'], 'w', sum(len(g['m']) for s in d['steps'] for g in s['groups'])])
    (OUT / 'index.json').write_text(json.dumps(index, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    print(len(index), 'openings', sum(x[3] for x in index), 'answers')
    print('course moves far below the engine:', len(bad))
    for x in bad:
        print('  ', *x)


if __name__ == '__main__':
    main()
