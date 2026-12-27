#!/usr/bin/env python3
"""Make app/learn/repertoire/O01.json: the grouped answers with their short reasons, checked against the engine report.

    python build.py [replies.json]        (needs python-chess; the report comes from engine.py on GitHub Actions)

TEXT below is written by hand: which answer, and the reason a student can use at the board. The script refuses to
write the file when a legal Black move is missing or listed twice, when an answer loses more than LIMIT against the
best move, when a move called free does not win material, or when a "nobody guards e5" is not true on the board.
"""
import json
import sys
from pathlib import Path

import chess

from engine import LINES

sys.path.insert(1, str(Path(__file__).resolve().parents[1]))
from build_trainer import why as move_why      # one short true sentence about a move, from the board alone

HERE = Path(__file__).resolve().parent
OUT = HERE.parents[1] / 'learn' / 'repertoire'
LIMIT = 40                 # centipawns: an answer may be this much below the engine's first choice (simple beats perfect)
CONT = 7                   # half-moves shown from the answer on: the answer and three more moves of each side
DEEP = 'Re1 a6 Bb3 Ba7 Nbd2 Ne7 Nf1'          # how the course goes on after the main line (lesson O01, expert line)
GOOD = 20                  # other moves this close to the best are called "good too" in the drill, not wrong

ASK = [['Can I take something for free?', 'A piece, or a pawn that nobody guards. Look at the square Black just moved to first.'],
       ['Does anybody still guard e5?', 'If not, take it with the knight.'],
       ['Is something of mine attacked?', 'Guard it, or chase the attacker away with a pawn.'],
       ['Nothing special?', 'Play the usual answer of this step.']]

# (answer, heading, reason, moves); a move is 'a6' or ('a6', own reason) or, when the answer is None, ('a6', answer, reason).
# kind: '' usual, 'free' = every answer wins material, 'e5' = the pawn on e5 must have no defender
TEXT = {}
exec((HERE / 'italian.py').read_text(encoding='utf-8'))


def defenders(b, sq):
    return len(b.attackers(chess.BLACK, sq))


def main():
    src = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE / 'replies.json'
    rep = {(r['ply'], r['black']): r for r in json.loads(src.read_text())}
    line = LINES['O01'].split()
    steps, bad, note, count = [], [], [], {}
    extra = json.loads((HERE / 'lines.json').read_text())
    full = line + DEEP.split()
    says = {}
    b = chess.Board()
    for ply, san in enumerate(line):
        if b.turn == chess.WHITE:
            b.push_san(san)
            continue
        T = TEXT[ply]
        left = {b.san(m) for m in b.legal_moves}
        groups = []
        for kind, ans, head, why, moves in T['groups']:
            row = []
            for m in moves:
                m = (m,) if isinstance(m, str) else m
                blk = m[0]
                a, own = (ans, m[1] if len(m) > 1 else '') if ans else (m[1], m[2])
                if blk not in left:
                    bad.append(f'{ply} {blk}: not legal or listed twice')
                    continue
                left.discard(blk)
                r = rep[(ply, blk)]
                ev = {x[0]: x[1] for x in r['best']}
                top = r['best'][0][1]
                if a not in ev or top - ev[a] > LIMIT:
                    if not (kind == 'free' and ev.get(a, 0) >= 400):            # a whole piece up either way
                        bad.append(f"{ply} {blk}: {a} {ev.get(a)} but {[x[:2] for x in r['best'][:4]]}")
                p = b.copy()
                p.push_san(blk)
                if kind == 'e5' and (defenders(p, chess.E5) or p.piece_at(chess.E5) is None):
                    bad.append(f'{ply} {blk}: e5 is guarded')
                if kind == 'free' and ev.get(a, 0) < 100:
                    bad.append(f'{ply} {blk}: {a} is only {ev.get(a)}')
                if ply >= 3 and kind != 'free' and a != 'Nxe5' and p.piece_at(chess.E5) and not defenders(p, chess.E5):
                    note.append(f"{ply} {blk}: e5 is not guarded, but the answer is {a} {ev.get(a)}, not Nxe5 {ev.get('Nxe5')}")
                # the line after the answer: the course's own line behind a main-line move, else the engine's
                cont = full[ply + 1:ply + 1 + CONT] if blk == line[ply] else (extra.get(f'{ply} {blk}') or next((x[2] for x in r['best'] if x[0] == a), a)).split()[:CONT]
                if cont[0] != a or len(cont) < CONT:
                    bad.append(f'{ply} {blk}: line after {a} is {cont}')
                ix = []
                for s in cont:
                    mv = p.parse_san(s)
                    ix.append(says.setdefault(move_why(p, mv), len(says)))
                    p.push(mv)
                loss = max(0, top - min(x['best'][0][1] for x in rep.values() if x['ply'] == ply))
                ok = [x[0] for x in r['best'] if x[0] != a and top - x[1] <= GOOD]
                row.append([blk, a, own, ok, ev.get(a, 0), round(1 / (1 + loss / 60), 2) if blk != line[ply] else 1.5, ' '.join(cont[1:]), ix[1:]])
                count[kind or 'usual'] = count.get(kind or 'usual', 0) + 1
            groups.append({'a': ans or '', 'h': head, 'r': why, 'm': row})
        for x in sorted(left):
            bad.append(f"{ply} {x}: no answer yet; {[y[:2] for y in rep[(ply, x)]['best'][:4]]}")
        steps.append({'ply': ply, 'lead': T['lead'], 'ready': T['ready'], 'groups': groups})
        b.push_san(san)
    print('\n'.join(bad) or 'every answer checked')
    print('\n'.join(note))
    print(count, sum(count.values()))
    if bad:
        sys.exit(1)
    OUT.mkdir(parents=True, exist_ok=True)
    d = {'id': 'O01', 't': 'Italian Game', 'line': line, 'ask': ASK, 'why': list(says), 'steps': steps}
    (OUT / 'O01.json').write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()
