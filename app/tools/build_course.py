#!/usr/bin/env python3
"""Turn the unified course (unified-course/lessons/*.md, merged edition) into the app's data files.

    python3 app/tools/build_course.py      (from the repository root)

Writes app/course/index.json (parts and lessons in SYLLABUS order) and app/course/U###.json (one per lesson).
Every line of every lesson is kept: numbered points, paragraphs, glossary rows, examples, cross-references
and sources. app/tools/verify_course.py checks that nothing was dropped.

Each point and each example gets a stable id (U028.p3, U028.e12, U001.g15) that the app uses for
spaced-repetition review. Points also get study chunks (1-3 sentences each) and fill-the-blank questions.
"""
import json
import random
import re
import sys
from pathlib import Path

import chess

sys.path.insert(0, str(Path(__file__).parent))
from posparse import parse_position, fix_turn  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / 'unified-course'
OUT = ROOT / 'app' / 'course'

TAG_END = re.compile(r'\s*`\[([^\]]+)\]`\s*$')
EX_HEAD = re.compile(r'^### Example (\d+[a-z]?) · (.*?)(?:\s*`\[([^\]]+)\]`)?\s*$')
REF_LINE = re.compile(r'^- (Example .*?) is the same position and line as (U\d{3}[a-z]?) Example (\d+[a-z]?)')
FIELD = re.compile(r'^  ([A-Z][A-Za-z /-]{1,24}):\s*(.*)$')
FEN_IN = re.compile(r'\b([pnbrqkPNBRQK1-8]{1,8}(?:/[pnbrqkPNBRQK1-8]{1,8}){7} [wb] (?:-|[KQkq]{1,4}) (?:-|[a-h][36])(?: \d+ \d+)?)')
SQ = r'[a-h][1-8]'
MOVE_RE = re.compile(r'(?<![\w/-])((?:[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|[a-h]x[a-h][1-8]|[a-h][1-8]=[QRBN]|O-O-O|O-O|0-0-0|0-0)[+#]?)(?![\w/-])')
SQ_RE = re.compile(r'(?<![\w/.-])(' + SQ + r')(?![\w/-])')
NUM_WORDS = ['two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
NUM_RE = re.compile(r'\b(' + '|'.join(NUM_WORDS) + r')\b')
ABBR = re.compile(r'(?:\b(?:e\.g|i\.e|etc|vs|v|St|Dr|Mr|No|cf|approx)\.|\b\d+\.|\.\.\.|\b[A-Z]\.)$')


def sentences(text):
    """Split a point into sentences without breaking move numbers (1.e4, 12...Nf6) or abbreviations."""
    out, start = [], 0
    for m in re.finditer(r'[.!?](?:["\')\]]*)\s+(?=[A-Z"(\[*`])', text):
        piece = text[start:m.start() + 1]
        if ABBR.search(piece):
            continue
        out.append((start, m.end()))
        start = m.end()
    out.append((start, len(text)))
    return [(a, b) for a, b in out if text[a:b].strip()]


def line_sentences(text):
    """sentences() for a point of the simple edition, which is written as lines: a lead line, then
    bullets ("- ...") or steps ("1. ..."). Each line is split on its own, without its bullet mark.
    A point without line breaks is split exactly as sentences() splits it."""
    if '\n' not in text:
        return sentences(text)
    out, o = [], 0
    for line in text.split('\n'):
        mk = re.match(r'^(?:- |\d+\. )', line)
        k = mk.end() if mk else 0
        out += [(o + k + a, o + k + b) for a, b in sentences(line[k:])]
        o += len(line) + 1
    return out


def chunks(text, limit=320):
    """Group sentences into study chunks of about one screen line-block. Returns the end offsets.
    A simple-edition point (with line breaks) is cut only between lines, so a bullet is never split."""
    if '\n' in text:
        ends, cur_start, o = [], 0, 0
        for line in text.split('\n'):
            if o + len(line) - cur_start > limit and o > cur_start:
                ends.append(o - 1)
                cur_start = o
            o += len(line) + 1
        ends.append(len(text))
        return ends
    ends, cur_start = [], 0
    for a, b in sentences(text):
        if b - cur_start > limit and a > cur_start:
            ends.append(a)
            cur_start = a
    ends.append(len(text))
    return ends


def load_glossary():
    terms = []
    for line in (SRC / 'lessons/part-01/U001-glossary.md').read_text().splitlines():
        m = re.match(r'^\| (\d+) \| \*\*(.+?)\*\* \| (.*?) \| (.*?) \| (.*?) \|$', line)
        if m:
            alts = [a.strip() for a in m.group(3).split(',') if a.strip()]
            terms.append({'n': int(m.group(1)), 'term': m.group(2), 'alts': alts, 'def': m.group(4), 'link': m.group(5)})
    return terms


GLOSS = load_glossary()
TERM_FORMS = sorted({f for t in GLOSS for f in [t['term']] + t['alts'] if len(f) >= 4}, key=len, reverse=True)
FORM2TERM = {f.lower(): t['term'] for t in GLOSS for f in [t['term']] + t['alts']}
TERM_RE = re.compile(r'(?<![\w-])(' + '|'.join(re.escape(f) for f in TERM_FORMS) + r')(?![\w-])', re.I)


def plain(s):
    """Markdown-light text without links/emphasis, for cloze matching."""
    return s


def make_clozes(text, ends, pools, lesson_terms, tfreq, rnd):
    """One fill-the-blank question per study chunk: a key term, move, square or number hidden in one sentence.
    Rare course terms are preferred (they carry the idea), then moves, squares and numbers."""
    out = []
    sents = line_sentences(text)
    starts = [0] + ends[:-1]
    for cs, ce in zip(starts, ends):
        cands = []
        for a, b in sents:
            if a < cs or b > ce + 1:
                continue
            s = text[a:b]
            if len(s) < 40:
                continue
            for kind, rx in (('term', TERM_RE), ('move', MOVE_RE), ('sq', SQ_RE), ('num', NUM_RE)):
                for m in rx.finditer(s):
                    ans = m.group(1)
                    pre = s[:m.start()]
                    if pre.count('[') > pre.count(']') or pre.count('**') % 2 or pre.count('`') % 2:
                        continue
                    if kind == 'term':
                        f = tfreq.get(canon(ans), 0)
                        score = f / 400 if f < 400 else 2.5
                    else:
                        score = {'move': 1.0, 'sq': 1.5, 'num': 2.0}[kind]
                    cands.append((score + rnd.random() * 0.2, a, b, a + m.start(1), a + m.end(1), kind, ans))
        cands.sort()
        for score, sa, sb, st, en, kind, ans in cands:
            sent = text[sa:sb].lower()
            if kind == 'term':
                near = [x for x in lesson_terms if x.lower() != ans.lower()] + pools['term']
                pool = []
                for x in near:
                    xl = x.lower()
                    if xl in sent or xl in ans.lower() or ans.lower() in xl or x in pool or canon(x) == canon(ans):
                        continue
                    pool.append(x)
                plural = ans.endswith('s') and not ans.endswith('ss')
                same = [x for x in pool if (x.endswith('s') and not x.endswith('ss')) == plural]
                if len(same) >= 3:
                    pool = same
                head = pool[:8] if len(pool) >= 8 else pool
                if len(head) < 3:
                    continue
                opts = [x.upper() if ans.isupper() else (x[0].upper() + x[1:] if ans[0].isupper() else x) for x in rnd.sample(head, 3)]
            else:
                pool = [x for x in pools[kind] if x.lower() != ans.lower() and x.lower() not in sent]
                if kind == 'move':
                    same = [x for x in pool if x[0] == ans[0]]
                    pool = same if len(same) >= 3 else pool
                if len(pool) < 3:
                    continue
                opts = rnd.sample(pool, 3)
            out.append({'s': [sa, sb], 'b': [st, en], 'a': ans, 'o': opts})
            break
    return out


def canon(form):
    """The glossary term a written form belongs to."""
    return FORM2TERM.get(form.lower(), form.lower())


def sq_pool():
    return [f + r for f in 'abcdefgh' for r in '12345678']


def parse_lesson(path, meta):
    lines = path.read_text().splitlines()
    U = meta['U']
    les = {'id': U, 'title': meta['title'], 'part': int(meta['part']), 'head': [], 'secs': [], 'ex': [], 'refs': [], 'src': []}
    sec = None
    i = 0
    pc = ec = gc = nc = 0
    seen_ids = set()
    in_sources = in_examples = False
    while i < len(lines):
        ln = lines[i]
        if ln.startswith('# U'):
            i += 1; continue
        if ln.startswith('## '):
            h = ln[3:].strip()
            in_sources = h.startswith('Where each part comes from')
            in_examples = h == 'Examples'
            sec = None
            if not in_sources and not in_examples:
                sec = {'h': h, 'items': []}
                les['secs'].append(sec)
            i += 1; continue
        if ln.startswith('### '):
            m = EX_HEAD.match(ln)
            assert m, (path, ln)
            # code block follows
            j = i + 1
            while not lines[j].startswith('```'):
                assert not lines[j].strip(), (path, lines[j]); j += 1
            k = j + 1
            body = []
            while not lines[k].startswith('```'):
                body.append(lines[k]); k += 1
            fields = []
            for b in body:
                fm = FIELD.match(b)
                if fm:
                    fields.append([fm.group(1), fm.group(2).strip()])
                else:
                    assert fields, (path, b)
                    fields[-1][1] = (fields[-1][1] + ' ' + b.strip()).strip()
            ec += 1
            ex = {'id': f'{U}.e{m.group(1)}', 'n': m.group(1), 't': m.group(2), 'tags': [x.strip() for x in (m.group(3) or '').split(',') if x.strip()], 'f': fields}
            les['ex'].append(ex)
            i = k + 1; continue
        if not ln.strip():
            i += 1; continue
        if in_sources:
            assert ln.startswith('- '), (path, ln)
            les['src'].append(ln[2:])
            i += 1; continue
        if in_examples:
            m = REF_LINE.match(ln)
            assert m, (path, ln)
            les['refs'].append({'text': ln[2:], 'ref': f'{m.group(2)}.e{m.group(3)}', 'after': les['ex'][-1]['id'] if les['ex'] else None})
            i += 1; continue
        if sec is None and ln.startswith('|'):
            sec = {'h': 'Glossary', 'items': [], 'auto': True}
            les['secs'].append(sec)
        if sec is None:
            les['head'].append(ln)
            i += 1; continue
        m = re.match(r'^(\d+)\. (.*)$', ln)
        if m:
            text = m.group(2)
            tags = []
            tm = TAG_END.search(text)
            if tm:
                tags = [x.strip() for x in tm.group(1).split(',')]
                text = text[:tm.start()]
            pc += 1
            pid = f'{U}.p{m.group(1)}'
            if pid in seen_ids:
                pid = f'{U}.s{len(les["secs"])}p{m.group(1)}'
            seen_ids.add(pid)
            sec['items'].append({'k': 'pt', 'id': pid, 'n': int(m.group(1)), 'x': text, 'tags': tags})
            i += 1; continue
        if ln.startswith('|'):
            gm = re.match(r'^\| (\d+) \| \*\*(.+?)\*\* \| (.*?) \| (.*?) \| (.*?) \|$', ln)
            if gm:
                gc += 1
                sec['items'].append({'k': 'gl', 'id': f'{U}.g{gm.group(1)}', 'n': int(gm.group(1)), 'term': gm.group(2), 'alts': gm.group(3), 'def': gm.group(4), 'link': gm.group(5)})
            else:
                sec['items'].append({'k': 'raw', 'x': ln})
            i += 1; continue
        nc += 1
        sec['items'].append({'k': 'para', 'x': ln})
        i += 1
    return les


def point_lines(p):
    """One simple-edition point as the text the app shows: the lead line, then its bullets and steps."""
    return '\n'.join(([p['x']] if p.get('x') else []) + ['- ' + b for b in p.get('sub', [])] + [f'{i}. {t}' for i, t in enumerate(p.get('steps', []), 1)])


def apply_simple(les):
    """Show the simple edition of the theory when the lesson has one (unified-course/simple/U###.json,
    checked by unified-course/tools/verify_simple.py): short points in easy words, with no course references.
    The original points stay in the lesson files; each new point keeps, out of sight, the ids and course
    tags of the original points it covers ("from" and "tags")."""
    f = SRC / 'simple' / f"{les['id']}.json"
    if not f.exists():
        return False
    simple = json.loads(f.read_text())
    tags = {it['id']: it['tags'] for s in les['secs'] for it in s['items'] if it['k'] == 'pt'}
    frm = {}
    for oid, ideas in simple.get('cover', {}).items():
        for _idea, ns in ideas:
            for n in (ns if isinstance(ns, list) else [ns]):
                if n == 'ref':
                    continue
                frm.setdefault(n, [])
                if oid not in frm[n]:
                    frm[n].append(oid)
    keep = [s for s in les['secs'] if s.get('auto')]  # the glossary table is not part of the rewrite
    les['secs'] = keep + [{'h': sec['h'], 'items': [
        {'k': 'pt', 'id': f"{les['id']}.p{p['n']}", 'n': p['n'], 'x': point_lines(p),
         'tags': sorted({t for o in frm.get(p['n'], []) for t in tags.get(o, [])}), 'from': frm.get(p['n'], [])}
        for p in sec['pts']]} for sec in simple['secs']]
    if simple.get('mode') == 'summary':  # built from the owner's summary: every original point's course tags stay with the lesson
        alltags = sorted({t for v in tags.values() for t in v})
        for sec in les['secs']:
            for it in sec['items']:
                if it['k'] == 'pt' and not it['tags']:
                    it['tags'] = alltags
    les['simple'] = True
    return True


OVERRIDES = {k: v for k, v in json.loads((Path(__file__).parent / 'board_overrides.json').read_text()).items() if not k.startswith('_')}


def add_boards(les):
    """Give every example a board.
    fen + mv: the position was read and the first move of the line is legal in it (a "find the move" question).
    fen only, with bk telling where the board came from:
      list - full piece lists from the text;  game - a move list from the start;  prev - an earlier example moved on;
      lgame - the position the line (a game from move 1) reaches;  part - only the pieces the text names (schematic);
      near - the game continues from the previous example with moves skipped: that earlier board is shown;
      hand - drawn by hand in board_overrides.json because the text gives no exact position."""
    from posfallback import read_prev, read_game, read_lists, read_line_game, read_partial, play_moves, read_continuation
    by_n, last, bytag, by_id = {}, None, {}, {}
    stats = {'board': 0, 'noboard': 0}
    for ex in les['ex']:
        f = dict(ex['f'])
        pos, line = f.get('Position', ''), f.get('Line', '')
        tg = ex['tags'][0] if ex['tags'] else ''
        bt = bytag.setdefault(tg, {})
        fen, ok, kind = None, None, None
        fm = FEN_IN.search(pos)
        if fm:
            try:
                b = chess.Board(fm.group(1) if len(fm.group(1).split()) == 6 else fm.group(1) + ' 0 1')
                if b.is_valid():
                    fen = b.fen()
            except ValueError:
                fen = None
        if not fen:
            sm = re.match(r'^\s*(?:same as|the position of|the same position as) example (\d+)\b[,.]?\s*(.*)$', pos, re.I | re.S)
            # "Example N" counts the examples of the same source lesson (the tag), not the unified lesson
            if sm and bt.get(sm.group(1)):
                b = apply_mods(chess.Board(bt[sm.group(1)][0]), sm.group(2))
                if b is not None and b.is_valid():
                    fen = b.fen()
        if not fen:
            fen = parse_position(pos, line)
        named = False
        said = {x.lower() for x in re.findall(r'\b(white|black)\b(?: \w+)? to (?:move|play)\b', pos, re.I)}
        if fen:
            fen0 = fen
            fen, ok = fix_turn(fen, line)
            if ok is False:
                fen = None
            elif len(said) == 1 and (fen.split()[1] == 'w') != ('white' in said):
                fen, ok, named = fen0, None, True  # the Position names the side to move: the line's first move is not the answer
        if fen:
            mv = None if named else first_move_uci(fen, line)
            if mv:
                ex['mv'] = mv
        else:
            tw = not re.search(r'black to (?:move|play)', pos, re.I)
            if ex['id'] in OVERRIDES:
                v = OVERRIDES[ex['id']]
                if isinstance(v, dict):
                    b = chess.Board(by_id[v['base']]) if 'base' in v else chess.Board()
                    play_moves(b, v['moves']); fen = b.fen()
                else:
                    fen = v + ' - - 0 1'
                kind = 'hand'
            if not fen and re.search(r'\b(?:white|black)\s*:', pos, re.I):
                fen, kind = read_lists(pos), 'list'
            if not fen and re.search(r'example \d', pos, re.I):
                fen, kind = read_prev(pos, {k: v for k, v in bt.items() if v}, last), 'prev'
            if not fen:
                fen, kind = read_prev(pos, by_n, last), 'prev'
            if not fen:
                fen, kind = read_continuation(pos, last), 'prev'
            if not fen:
                fen, kind = read_game(pos), 'game'
            if not fen:
                fen, kind = read_lists(pos), 'list'
            if not fen:
                fen, kind = read_line_game(line), 'lgame'
            if not fen and not re.match(r'^\s*\d+\.', pos):
                fen, _n = read_partial(pos, tw)
                kind = 'part'
            if not fen and last and re.match(r'^\s*\d+\.', pos):
                fen, kind = last[0], 'near'  # moves skipped between the two examples: show the earlier board of the game
            if fen:
                ex['bk'] = kind
        if fen:
            ex['fen'] = fen.split(' ')[0] + ' ' + fen.split(' ')[1]
            by_n[ex['n']] = (fen, line)
            by_id[ex['id']] = fen
            last = (fen, line)
            stats['board'] += 1
        else:
            stats['noboard'] += 1
        bt[str(len(bt) + 1)] = (fen, line) if fen else None
    return stats


PIECE = {'king': 'k', 'queen': 'q', 'rook': 'r', 'bishop': 'b', 'knight': 'n', 'pawn': 'p'}


def apply_mods(b, rest):
    """Apply the changes a Position names after 'the position of Example N': pieces moved or added, moves played,
    the side to move. Returns None when the text holds anything else (the board is then not exact)."""
    t = ' ' + ' '.join(rest.split())
    for m in re.finditer(r'with (?:the |a |an )?(white|black) (king|queen|rook|bishop|knight|pawn) moved from ([a-h][1-8]) to ([a-h][1-8])', t, re.I):
        a, z = chess.parse_square(m.group(3)), chess.parse_square(m.group(4))
        pc = b.piece_at(a)
        if not pc or pc.symbol().lower() != PIECE[m.group(2).lower()] or (pc.color == chess.WHITE) != (m.group(1).lower() == 'white'):
            return None
        b.remove_piece_at(a); b.set_piece_at(z, pc)
    t = re.sub(r'with (?:the |a |an )?(white|black) (king|queen|rook|bishop|knight|pawn) moved from [a-h][1-8] to [a-h][1-8]', '', t, flags=re.I)
    for m in re.finditer(r'with (?:a |an )?(white|black) (king|queen|rook|bishop|knight|pawn) added on ([a-h][1-8])', t, re.I):
        z = chess.parse_square(m.group(3))
        if b.piece_at(z):
            return None
        sym = PIECE[m.group(2).lower()]
        b.set_piece_at(z, chess.Piece.from_symbol(sym.upper() if m.group(1).lower() == 'white' else sym))
    t = re.sub(r'with (?:a |an )?(white|black) (king|queen|rook|bishop|knight|pawn) added on [a-h][1-8]', '', t, flags=re.I)
    mt = re.search(r'\b(white|black) to (?:move|play)\b', t, re.I)
    if mt:
        b.turn = mt.group(1).lower() == 'white'
    t = re.sub(r'\b(white|black) to (?:move|play)\b', '', t, flags=re.I)
    for m in re.finditer(r'(?:after|(?:white|black) plays) ((?:\d+\s*\.(?:\s*\.\.)?\s*[KQRBNO][^\s.,]*|\d+\s*\.(?:\s*\.\.)?\s*[a-h][^\s.,]*)\s*)', t, re.I):
        mv = re.sub(r'^\d+\s*\.(\s*\.\.)?\s*', '', m.group(1).strip())
        b.turn = not bool(re.search(r'\.\s*\.\.', m.group(1))) if not mt else b.turn
        try:
            b.push_san(mv)
        except ValueError:
            return None
    t = re.sub(r'(?:after|(?:white|black) plays) (?:\d+\s*\.(?:\s*\.\.)?\s*\S+?)(?=[\s.,]|$)', '', t, flags=re.I)
    if re.search(r'[a-z]{3,}', re.sub(r'\b(?:and|the|of|this|is|it)\b', '', t, flags=re.I)):
        return None
    return chess.Board(b.fen())


def first_move_uci(fen, line):
    from posparse import NUMBERED, LEAD
    line = ' '.join(line.split())
    m = NUMBERED.search(line)
    lead = LEAD.match(line)
    mv = None
    if lead and (not m or lead.start(1) < m.start()):
        mv = lead.group(1)
    elif m and m.start() < 3:  # the line starts with the move: it is the move to find
        mv = m.group(3)
    if not mv:
        return None
    b = chess.Board(fen)
    s = mv.rstrip('+#!?').replace('0', 'O')
    lm = re.match(r'^([KQRBN]?)([a-h][1-8])[-x]([a-h][1-8])(=?[QRBN])?$', s)
    try:
        if lm:
            move = chess.Move.from_uci(lm.group(2) + lm.group(3) + (lm.group(4) or '').lstrip('=').lower())
            if move not in b.legal_moves:
                return None
        else:
            move = b.parse_san(s)
    except Exception:
        return None
    return [move.uci(), b.san(move)]


def split_part1(lessons):
    """Section 1: one lesson per point. part1_split.json gives each small lesson its title.
    Every point keeps its text word for word. The new practical examples (part1_practice_data.py)
    are attached after the split."""
    cfg = json.loads((Path(__file__).parent / 'part1_split.json').read_text())
    out = []
    for les in lessons:
        c = cfg.get(les['id'])
        if not c:
            out.append(les)
            continue
        assert not les['refs'], les['id']
        pts, exs = {}, {}
        for s in les['secs']:
            for it in s['items']:
                assert it['k'] == 'pt', (les['id'], it['k'])
                pts[it['n']] = (s['h'], it)
        for e in les['ex']:
            exs[str(e['n'])] = e
        used_p, used_e = set(), set()
        for sub in c['lessons']:
            U = les['id'] + sub['suffix']
            sec_h, pt = pts[sub['point']]
            used_p.add(sub['point'])
            item = {k: v for k, v in pt.items() if k not in ('ch', 'cz')}
            item['id'] = f'{U}.p1'
            item['n'] = 1
            new = {'id': U, 'title': sub['title'], 'part': les['part'], 'head': list(les['head']),
                   'secs': [{'h': sec_h, 'items': [item]}], 'ex': [], 'refs': [], 'src': list(les['src'])}
            if les.get('simple'):
                new['simple'] = True
            out.append(new)
        assert used_p == set(pts), (les['id'], 'points not all used')
    return out


def main():
    build = json.loads((SRC / 'data/build.json').read_text())
    syl = re.findall(r'^- \*\*\[(U\d{3}[a-z]?)\]\(lessons/(part-\d+)/[^)]*\)\*\* (.*?) ·', (SRC / 'SYLLABUS.md').read_text(), re.M)
    part_titles = dict(re.findall(r'^## Part (\d+): (.*)$', (SRC / 'SYLLABUS.md').read_text(), re.M))
    order = [u for u, _, _ in syl]
    metas = {b['U']: b for b in build}
    assert len(order) == len(set(order)), 'duplicate lesson in SYLLABUS'
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob('U*.json'):
        old.unlink()
    lessons = []
    total = {'pt': 0, 'gl': 0, 'para': 0, 'ex': 0, 'ref': 0, 'src': 0, 'board': 0, 'mv': 0, 'cloze': 0}
    for U in order:
        meta = metas[U]
        les = parse_lesson(SRC / meta['path'], meta)
        total['simple'] = total.get('simple', 0) + apply_simple(les)
        st = add_boards(les)
        lessons.append(les)
        total['board'] += st['board']
    lessons = split_part1(lessons)
    from part1_walk_data import WALK as PART1_WALK
    from part1_practice_data import PRACTICE as PART1_PRACTICE
    walked = 0
    for les in lessons:
        if les['id'] in PART1_WALK:
            les['walk'] = PART1_WALK[les['id']]; walked += 1
        if les['id'] in PART1_PRACTICE:
            les['ex'] = [dict(t, id=f"{les['id']}.e{i}", n=str(i)) for i, t in enumerate(PART1_PRACTICE[les['id']], 1)]
            les['refs'] = []
    assert walked == len(PART1_WALK), 'a Section 1 lesson has no board walkthrough'
    assert sum(1 for les in lessons if les['id'] in PART1_PRACTICE) == len(PART1_PRACTICE), 'a Section 1 lesson has no practical tasks'
    total['board'] = sum(1 for les in lessons for e in les['ex'] if 'fen' in e)
    total['simple'] = sum(1 for l in lessons if l.get('simple'))
    # answer pools for fill-the-blank options
    pools = {'term': sorted({t['term'] for t in GLOSS}), 'sq': sq_pool(), 'num': NUM_WORDS}
    allmoves = set()
    for les in lessons:
        for s in les['secs']:
            for it in s['items']:
                if it['k'] == 'pt':
                    allmoves.update(m.group(1) for m in MOVE_RE.finditer(it['x']))
    pools['move'] = sorted(allmoves)
    ex_by_id = {e['id']: e for les in lessons for e in les['ex']}
    tfreq, lterms = {}, {}
    for les in lessons:
        seen = {}
        for sct in les['secs']:
            for it in sct['items']:
                if it['k'] == 'pt':
                    for m in TERM_RE.finditer(it['x']):
                        seen[canon(m.group(1))] = seen.get(canon(m.group(1)), 0) + 1
        for t in seen:
            tfreq[t] = tfreq.get(t, 0) + 1
        lterms[les['id']] = [t for t, _ in sorted(seen.items(), key=lambda kv: -kv[1])]
    index = {'v': 1, 'parts': []}
    for les in lessons:
        rnd = random.Random(les['id'])
        for s in les['secs']:
            for it in s['items']:
                if it['k'] == 'pt':
                    it['ch'] = chunks(it['x'])
                    cz = make_clozes(it['x'], it['ch'], pools, lterms[les['id']], tfreq, rnd)
                    if cz:
                        it['cz'] = cz
                    total['cloze'] += len(cz)
                    total['pt'] += 1
                elif it['k'] == 'gl':
                    total['gl'] += 1
                    pool = [g['def'] for g in GLOSS if g['term'] != it['term']]
                    it['o'] = rnd.sample(pool, 3)
                else:
                    total['para'] += 1
        for r in les['refs']:
            assert r['ref'] in ex_by_id, r
            r['copy'] = {k: v for k, v in ex_by_id[r['ref']].items()}
            total['ref'] += 1
        total['ex'] += len(les['ex'])
        total['mv'] += sum(1 for e in les['ex'] if 'mv' in e)
        total['src'] += len(les['src'])
        (OUT / f"{les['id']}.json").write_text(json.dumps(les, ensure_ascii=False, separators=(',', ':')))
        if les['id'] in ('U001', 'U002'):
            continue  # glossary (readable list) and course guide: not lessons
        p = les['part']
        if not index['parts'] or index['parts'][-1]['n'] != p:
            index['parts'].append({'n': p, 'title': part_titles[str(p)], 'lessons': []})
        index['parts'][-1]['lessons'].append({
            'id': les['id'], 'title': les['title'],
            'pts': sum(1 for s in les['secs'] for it in s['items'] if it['k'] in ('pt', 'gl')),
            'ex': len(les['ex']),
            'kb': round((OUT / f"{les['id']}.json").stat().st_size / 1024)})
    index['glossary'] = {'id': 'U001', 'title': 'Glossary'}
    index['totals'] = total
    (OUT / 'index.json').write_text(json.dumps(index, ensure_ascii=False, separators=(',', ':')))
    print(json.dumps(total))


if __name__ == '__main__':
    main()
