"""Extra Practice exercises from the course's own opening lines, and puzzle themes for lessons that had none.

practice/drill/<lesson>.json = [[fen, [uci, ...], title], ...]   "which move does the course line play here?"
Every move is read from the lesson's walk boards and checked to be the one legal move from fen0 to fen.
In "Reply: If Black plays ..." lines only the other side is asked (the sideline move itself is not a
move to learn). Model games are left out. Positions that are already lesson examples are left out.
Run after build_tactics.py and build_practice.py.
"""
import json
import os
import re

import chess

APP = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))


def load(*p):
    return json.load(open(os.path.join(APP, *p), encoding='utf-8'))


def move_between(fen0, fen):
    b = chess.Board(fen0 if len(fen0.split()) > 2 else fen0 + ' KQkq -')
    b.castling_rights = b.clean_castling_rights()
    want = fen.split()[0]
    hits = []
    for m in b.legal_moves:
        b.push(m)
        if b.board_fen() == want:
            hits.append(m)
        b.pop()
    return (b, hits[0]) if len(hits) == 1 else (b, None)


def key(b):
    return ' '.join(b.fen().split()[:2])


BASIC = {'B04': ['hangingPiece'], 'B05': ['promotion', 'enPassant'], 'B07': ['hangingPiece'], 'B08': ['mateIn1', 'mateIn2'],
         'B09': ['mateIn1'], 'B10': ['castling'], 'B12': ['mix'], 'B13': ['opening'], 'B14': ['middlegame', 'fork', 'pin'], **{f'B14{c}': ['middlegame'] for c in 'ABCDEFG'},
         'B15': ['pawnEndgame', 'rookEndgame', 'endgame'], 'B16': ['promotion', 'advancedPawn']}


def main():
    idx = load('course', 'index.json')
    packs = load('practice', 'lichess', 'index.json')['themes']
    themes = load('practice', 'themes.json')
    out_dir = os.path.join(APP, 'practice', 'drill')
    os.makedirs(out_dir, exist_ok=True)
    counts, total, skipped = {}, 0, 0
    for p in idx['parts']:
        for l in p['lessons']:
            U = l['id']
            if p['n'] <= 5:
                th = BASIC.get(U, ['opening'] if p['n'] > 1 else ['hangingPiece', 'mateIn1'])
                themes[U] = {'themes': [t for t in th if t == 'mix' or t in packs] or ['mix'], 'rating': [400, 1400]}
            if p['n'] not in (2, 3, 4):
                continue
            d = load('course', U + '.json')
            have = {' '.join(e['fen'].split()[:2]) for e in d['ex'] if e.get('fen')}
            pos = {}
            for w in d.get('walk', []):
                h = w.get('h', '')
                if not w.get('fen0') or not w.get('fen') or re.search(r'model|game \d', h, re.I):
                    continue
                b, m = move_between(w['fen0'], w['fen'])
                if m is None:
                    skipped += 1
                    continue
                r = re.match(r'Reply: If (White|Black) plays', h)
                if r and b.turn == (r.group(1) == 'White'):
                    continue
                k = key(b)
                if k in have:
                    continue
                e = pos.setdefault(k, [b.fen(), [], re.sub(r'\s*\d+\.+\s*\S+$', '', h).strip(' :') or 'Line move'])
                if m.uci() not in e[1]:
                    e[1].append(m.uci())
            if pos:
                json.dump(list(pos.values()), open(os.path.join(out_dir, U + '.json'), 'w', encoding='utf-8'), separators=(',', ':'))
                counts[U] = len(pos)
                total += len(pos)
    json.dump(counts, open(os.path.join(out_dir, 'index.json'), 'w', encoding='utf-8'), separators=(',', ':'))
    json.dump(themes, open(os.path.join(APP, 'practice', 'themes.json'), 'w', encoding='utf-8'), separators=(',', ':'))
    print('drill lessons', len(counts), 'exercises', total, 'unreadable moves skipped', skipped)


if __name__ == '__main__':
    main()
