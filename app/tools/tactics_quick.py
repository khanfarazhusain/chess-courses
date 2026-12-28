"""Compact lesson builder. A board is (source, caption): source is a Lichess puzzle id (CC0 packs in
practice/lichess) or (fen, 'uci uci ...'). The first move of the line is the lesson move."""
import glob
import json
from pathlib import Path

import chess
import tactics_extra

from tactics_common import P, R, X, Q

_DB = {}
for _f in glob.glob(str(Path(__file__).resolve().parent.parent / 'practice' / 'lichess' / '*.json')):
    _d = json.load(open(_f, encoding='utf-8'))
    for _e in (_d if isinstance(_d, list) else _d.get('puzzles', [])):
        if isinstance(_e, list) and len(_e) > 2:
            _DB[_e[0]] = (_e[1], _e[2])

_NAMES = {1: 'pawn', 2: 'knight', 3: 'bishop', 4: 'rook', 5: 'queen', 6: 'king'}


def _get(src):
    fen, sol = _DB[src] if isinstance(src, str) else src
    b = chess.Board(fen)
    moves, sans = [], []
    for u in sol.split():
        m = chess.Move.from_uci(u)
        moves.append(m)
        sans.append(b.san(m))
        b.push(m)
    return fen, moves, sans


def _side(fen):
    return 'White' if chess.Board(fen).turn else 'Black'


def _arrow(b, m, san):
    kind = 'jump' if b.piece_type_at(m.from_square) == 2 else 'capture' if b.is_capture(m) else 'pick'
    return (chess.square_name(m.from_square), chess.square_name(m.to_square), kind, san)


def _slides(src, cap):
    fen, mv, sans = _get(src)
    b = chess.Board(fen)
    head = '%s to move. %s' % (_side(fen), cap)
    out = [R(fen, head, [_arrow(b, mv[0], sans[0])], [('good', chess.square_name(mv[0].to_square))])]
    out[0]['line'] = ' '.join(m.uci() for m in mv)
    return out


def _move_task(title, goal, src, pt, cap):
    fen, mv, sans = _get(src)
    piece = _NAMES[chess.Board(fen).piece_type_at(mv[0].from_square)]
    task = X(title, 'move', pt, fen, '%s to move. %s' % (_side(fen), goal), mv[0].uci(),
             '%s Line: %s.' % (cap, ' '.join(sans)), 'Look at your %s.' % piece)
    task['line'] = ' '.join(m.uci() for m in mv)
    return task


def _tap_task(title, src, pt, cap):
    fen, mv, sans = _get(src)
    sq = chess.square_name(mv[0].to_square)
    return X(title, 'tap', pt, fen, '%s to move. Tap the square where the key move lands.' % _side(fen), sq,
             '%s The move is %s.' % (cap, sans[0]), 'Think about the idea of this point.')


def _line_slide(src, cap, squares):
    """A position (after `ply` moves) with the pieces of one line marked: 'ply:sq sq sq'."""
    ply, _, sqs = squares.rpartition(':')
    fen, mv, sans = _get(src)
    b = chess.Board(fen)
    for m in mv[:int(ply or 1)]:
        b.push(m)
    q = sqs.split()
    slide = R(b.fen(), cap, [(q[0], q[-1], 'threat', 'line')], [('hl', sqs)])
    task = X('', 'tapset', 0, b.fen(), 'Tap the %d pieces that stand on this one line.' % len(q), sqs,
             cap, 'Follow the line from one end to the other.')
    return slide, task


def _mined(title, pt, goal, board):
    """One slide with the pattern marked, then the move; the board and words come from the same facts."""
    f, squares, text = board
    b, m = f.boards[0], f.mv[0]
    names = ' '.join(dict.fromkeys(chess.square_name(x) for x in squares))
    cap = tactics_extra.say(f, text)
    slides = [R(b.fen(), '%s to move. %s' % (_side(b.fen()), cap), [(chess.square_name(m.from_square), chess.square_name(m.to_square), 'pick', 'move')],
                [('hl', names)])]
    task = _move_task(title, goal, f.id, pt, cap)
    slides[0]['line'] = ' '.join(x.uci() for x in f.mv)
    return slides, task


def lesson(mid, title, themes, goal, look, concept, tricks, finer, quiz):
    """concept/tricks/finer: lists of (heading, bullets 'a|b|c', [(source, caption)])."""
    sections, ex, seen, pt = [], [], set(), 0
    n_trick = 0
    used = {src for items in (concept, tricks, finer) for _, _, bs in items for src in (b[0] for b in bs) if isinstance(src, str)}
    more = tactics_extra.extra(mid, used)
    concept, tricks, finer = (tactics_extra.checked(mid, items, used, _DB) for items in (concept, tricks, finer))
    tricks = list(tricks) + [(h, bl, bs) for sec, h, bl, bs in more if sec == 1]
    finer = list(finer) + [(h, bl, bs) for sec, h, bl, bs in more if sec == 2]
    for sec, items in ((title + ': the concept', concept), (title + ': tricks to find it', tricks),
                       (title + ': before you play it', finer)):
        points = []
        for head, bullets, boards in items:
            pt += 1
            if items is tricks:
                n_trick += 1
                head = 'Trick %d: %s' % (n_trick, head)
            slides, added = [], 0
            for board in boards:
                if isinstance(board[0], tactics_extra.F):
                    mined, task = _mined(title, pt, goal, board)
                    slides += mined
                    ex.append(task)
                    added += 1
                    continue
                if len(board) == 3:
                    slide, task = _line_slide(*board)
                    task['t'], task['pt'] = title, pt
                    slides.append(slide)
                    ex.append(task)
                    added += 1
                    continue
                src, cap = board
                slides += _slides(src, cap)
                if str(src) not in seen:
                    seen.add(str(src))
                    ex.append(_move_task(title, goal, src, pt, cap))
                    added += 1
            if not added:
                src, cap = boards[0][:2]
                ex.append(_tap_task(title, src, pt, cap))
            text = head + '\n' + '\n'.join('- ' + x.strip() for x in bullets.split('|'))
            points.append(P(text, slides, themes[0]))
        sections.append((sec, points))
    return {'id': mid, 'part': 7, 'title': title, 'themes': themes, 'gym': themes[0], 'look': look,
            'sections': sections, 'ex': ex,
            'quiz': [Q(q, r, a, b, c, why, i) for i, (q, r, a, b, c, why) in enumerate(quiz)]}
