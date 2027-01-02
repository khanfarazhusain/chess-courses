#!/usr/bin/env python3
"""Make app/learn/repertoire/*.json for every opening from the engine report and the Lichess counts.

    python build_all.py --replies DIR --counts DIR     (the unpacked artifacts of opening-replies-all.yml and opening-counts.yml)

O01 (the Italian Game) keeps its hand-written answers from build.py; it only gets the counts and the links here.
For the others the answers are chosen like this, so that there is little to remember:
- a main-line move gets the course's answer;
- when taking something is clearly best, take it;
- the other moves get the smallest number of different answers, each at most LIMIT below the engine's best move.
Then every variation of the course, and its answers to single moves of the other side, becomes a line of its own (<ID>-<line id>.json) with the
steps that are not in the main line or in an earlier variation. Where the student leaves a known line by choice, the step has that one move.
Where a course line starts with a move of the other side, that move gets the course's answer everywhere in the opening, when it is at most
COURSE below the engine's best move.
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
from reasons import why  # noqa: E402
from engine_all import TRAIN, key, openings, variations  # noqa: E402

OUT = TRAIN.parent / 'repertoire'
LIMIT, GOOD, CONT, MANY, COURSE = 40, 20, 7, 40, 60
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


def choose(rows, line_move, line_answer, fixed):
    """{opponent move: answer}. rows: {move: [[answer, score, line]]}; fixed: {opponent move: the course's answer in another line}."""
    out, may = {}, {}
    for m, r in rows.items():
        if m == line_move and line_answer:
            out[m] = line_answer
            continue
        top = r[0][1]
        if any(x[0] == fixed.get(m) and top - x[1] <= COURSE for x in r):
            out[m] = fixed[m]
            continue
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


class Opening:
    """What the steps of one opening share: the course's answers and lines, and the sentences of the file being made."""

    def __init__(self, op, side, lines, rep, freq, links):
        self.op, self.side, self.rep, self.freq, self.links = op, side, rep, freq, links
        self.fixed, self.rest, self.says, self.warn, self.name = {}, {}, {}, [], op
        for line in lines:                                    # the main line first: an earlier line wins
            b = chess.Board()
            for i, san in enumerate(line):
                if (b.turn == chess.WHITE) != (side == 'w') and i + 1 < len(line):
                    self.fixed.setdefault((key(b), san), line[i + 1])
                    if len(line) - i >= 5:
                        self.rest.setdefault((key(b), san, line[i + 1]), line[i + 1:i + 1 + CONT])
                b.push_san(san)


def step(C, b, ply, line):
    """(the step for every legal move in b, {opponent move: answer}); line[ply] is the move of the line."""
    san, rep = line[ply], C.rep
    rows, after = {}, {}
    for mv in b.legal_moves:
        s = b.san(mv)
        p = b.copy()
        p.push(mv)
        after[s] = p
        if not p.is_game_over():
            rows[s] = rep[key(p)]
    nxt = line[ply + 1] if ply + 1 < len(line) else ''
    here = key(b)
    pick = choose(rows, san, nxt, {m: a for (k, m), a in C.fixed.items() if k == here})
    seen = C.freq.get(here, Counter())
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
            C.warn.append((C.name, ply, m, a, ev.get(a), r[0][:2]))
            own += f' This is the move of this {'line' if '-' in C.name else 'opening'}. The engine likes {r[0][0]} more.'
        cont = line[ply + 1:ply + 1 + CONT] if m == san and nxt else C.rest.get((here, m, a)) or sans(next((x[2] for x in r if x[0] == a), ''))[:CONT]
        if not cont or cont[0] != a:
            cont = [a]
        q, ix = p.copy(), []
        for i, s in enumerate(cont):
            mv = q.parse_san(s)
            if i:
                ix.append(C.says.setdefault(why(q, mv), len(C.says)))
            q.push(mv)
        share = round(100 * seen[m] / games, 1) if games >= 200 else None
        w = share / 10 + .1 if share is not None else round(1 / (1 + max(0, top - low) / 60), 2)
        ok = [x[0] for x in r if x[0] != a and top - x[1] <= GOOD]
        p.push_san(a)
        to = next((x for x in (C.links.get(key(after[m])), C.links.get(key(p))) if x and x != C.op), '')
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
        add(a, 'This line' if '-' in C.name else 'The main line', [m for m in order if item[m]['row'][1] == a and not item[m]['free']])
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
    return ({'ply': ply, 'lead': f'Usual answer: {usual}', 'ready': reason(after[groups[0]['m'][0][0] if n else san], usual), 'top': top, 'groups': groups}, pick)


def choice(C, b, ply, line, known):
    """The step of one move: the student leaves a known line here because this variation plays something else."""
    san, a = line[ply], line[ply + 1]
    p = b.copy()
    p.push_san(san)
    row = next((x for x in C.rep.get(key(p), []) if x[0] == a), None)
    q, ix = p.copy(), []
    cont = line[ply + 1:ply + 1 + CONT]
    for i, s in enumerate(cont):
        mv = q.parse_san(s)
        if i:
            ix.append(C.says.setdefault(why(q, mv), len(C.says)))
        q.push(mv)
    m = [san, a, '', [known], row[1] if row else None, 1, ' '.join(cont[1:]), ix, None, '']
    return {'ply': ply, 'lead': f'Your choice: {a} after {san}', 'ready': reason(p, a), 'top': [],
            'groups': [{'a': a, 'h': 'Your choice', 'r': f'{reason(p, a)} The other line plays {known} here.', 'm': [m]}]}


def build(C, title, line, train):
    b, steps, known = chess.Board(), [], {}
    for ply, san in enumerate(line):
        if (b.turn == chess.WHITE) != (C.side == 'w'):
            s, known[key(b)] = step(C, b, ply, line)
            steps.append(s)
        b.push_san(san)
    d = {'id': C.op, 't': title, 'side': C.side, 'line': line, 'ask': ASK, 'why': list(C.says), 'steps': steps}
    d.update(extra(train, C.side))
    return d, known


def no(ply, san):
    return f'{ply // 2 + 1}{"..." if ply % 2 else "."}{san}'


def add_variations(C, main, known):
    """Write the variations. known: {position: {opponent move: answer}} of the main line's steps.
    Returns the list for the opening's file, and {(position, opponent move, answer): line} for the links from the steps."""
    out, leads, me = [], {}, C.side == 'w'
    for l in [l for o, l in C.lines if o == C.op]:
        line, steps = l['m'].split(), []
        C.says, C.name = {}, f'{C.op}-{l["id"]}'
        b, where = chess.Board(), []
        for ply, san in enumerate(line):
            if (b.turn == chess.WHITE) != me:
                k, a = key(b), line[ply + 1] if ply + 1 < len(line) else ''
                if k not in known:
                    s, known[k] = step(C, b, ply, line)
                    steps.append(s)
                elif a and known[k].get(san) != a and (k, san, a) not in leads:
                    steps.append(choice(C, b, ply, line, known[k][san]))
                where.append((k, san, a))
            b.push_san(san)
        for w in where:
            if w[2]:
                leads.setdefault(w, C.name)
        if not steps and l['k'] == 'var' and not l['n'].startswith('Main line') and where:
            b = chess.Board()                                 # every answer is known from other lines: the last one again, so that the variation has its page
            at = max(p for p in range(len(line)) if (p % 2 == 0) != me)
            for san in line[:at]:
                b.push_san(san)
            steps.append(step(C, b, at, line)[0])
        if not steps:
            continue
        i = next((i for i, (x, y) in enumerate(zip(line, main)) if x != y), min(len(line), len(main)))
        kind = 'deep' if i >= len(main) else 'mine' if (i % 2 == 0) == me else 'their'
        share = None
        if kind == 'their':
            b = chess.Board()
            for san in line[:i]:
                b.push_san(san)
            n = C.freq.get(key(b), Counter())
            if sum(n.values()) >= 200:
                share = round(100 * n[line[i]] / sum(n.values()), 1)
        d = {'id': C.name, 't': l['n'], 'side': C.side, 'line': line, 'ask': ASK, 'why': list(C.says), 'steps': steps,
             'plan': l[C.side + 'p'], 'their': l[('b' if me else 'w') + 'p'], 'key': l['note']}
        write(C.name, d)
        out.append([C.name, l['n'], kind, no(i, line[i]) if i < len(line) else '', share, size(d)])
    order = {'their': 0, 'mine': 1, 'deep': 2}
    first = {}                                                # lines that start with the same move stay together, the common ones first
    for i, v in enumerate(out):
        first.setdefault((v[2], v[3]), i)
    out.sort(key=lambda v: (order[v[2]], -(v[4] or 0), first[v[2], v[3]]))
    return out, leads


def add_leads(d, leads):
    """Column 11 of a row: the variation that goes on from this move and answer."""
    b, at = chess.Board(), {s['ply']: s for s in d['steps']}
    for ply, san in enumerate(d['line']):
        for g in at[ply]['groups'] if ply in at else []:
            for r in g['m']:
                del r[10:]
                to = leads.get((key(b), r[0], r[1]))
                if to and to != d['id'] and not (r[0] == san and d['line'][ply + 1:ply + 2] == [r[1]]):
                    r.append(to)
        b.push_san(san)


def size(d):
    return sum(len(g['m']) for s in d['steps'] for g in s['groups'])


def write(name, d):
    (OUT / f'{name}.json').write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')


def extra(train, side):
    m = next(l for l in train['lines'] if l['k'] == 'main')
    return {'plan': m[side + 'p'], 'their': m[('b' if side == 'w' else 'w') + 'p'], 'key': train['key']}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--replies', required=True)
    ap.add_argument('--counts', required=True)
    ap.add_argument('--variations', help='only the variations of these openings, O01,O02')
    ap.add_argument('--only', help='build only these openings, O48,G29, and keep the files of all others')
    A = ap.parse_args()
    only = A.only.split(',') if A.only else None
    rep = {}
    for f in sorted(glob.glob(f'{A.replies}/all-*.json')):    # a later file wins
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
    for f in OUT.glob('*-*.json'):
        if not only or f.name.split('-')[0] in only:
            f.unlink()
    index, bad = [], []
    var = [(o, l) for o, l in variations() if (not A.variations or o in A.variations.split(',')) and (not only or o in only)]

    for _, l in var:                                          # the course leaves out some of the + signs
        b = chess.Board()
        l['m'] = ' '.join(b.san_and_push(b.parse_san(s)) for s in l['m'].split())

    def finish(C, d, known):
        C.lines = var
        d['vars'], leads = add_variations(C, d['line'], known)
        for x in [d] + [json.loads((OUT / f'{v[0]}.json').read_text()) for v in d['vars']]:
            add_leads(x, leads)
            write(x['id'], x)
        index.append([C.op, d['t'], C.side, size(d), [v[0].split('-')[1] for v in d['vars']], d['line'][0]])
        bad.extend(C.warn)

    def opening(op, side, line):
        return Opening(op, side, [line] + [l['m'].split() for k in ('var', 'reply') for o, l in var if o == op and l['k'] == k], rep, freq, links)

    for op, title, side, line in ops:
        if only and op not in only:
            continue
        C, train = opening(op, side, line), json.loads((TRAIN / f'{op}.json').read_text())
        d, known = build(C, title, line, train)
        finish(C, d, known)
    if only:
        old = [x for x in json.loads((OUT / 'index.json').read_text()) if x[0] not in only]
        rank = {x[0]: i for i, x in enumerate(json.loads((TRAIN / 'index.json').read_text()))}
        index = sorted(old + index, key=lambda x: rank[x[0]])
        (OUT / 'index.json').write_text(json.dumps(index, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
        print(len(index), 'openings;', *bad, sep='\n')
        return
    # the hand-written Italian Game: counts, links and plan
    d = json.loads((OUT / 'O01.json').read_text())
    train = json.loads((TRAIN / 'O01.json').read_text())
    d.update(extra(train, 'w'), side='w')
    b, known = chess.Board(), {}
    for ply, san in enumerate(d['line']):
        for s in d['steps']:
            if s['ply'] != ply:
                continue
            c = freq.get(key(b), Counter())
            known[key(b)] = {r[0]: r[1] for g in s['groups'] for r in g['m']}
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
    finish(opening('O01', 'w', d['line']), d, known)
    index.insert(0, index.pop())
    (OUT / 'index.json').write_text(json.dumps(index, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    print(len(index), 'openings', sum(x[3] for x in index), 'answers on the main lines;', sum(len(x[4]) for x in index), 'variations')
    print('course moves far below the engine:', len(bad))
    for x in bad:
        print('  ', *x)


if __name__ == '__main__':
    main()
