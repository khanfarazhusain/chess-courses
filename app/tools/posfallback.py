"""Second pass for example positions that posparse.py cannot read as a full, checked position.

Each reader returns (fen, kind):
  'game'  - a move list from the starting position, played with python-chess
  'list'  - a full piece list per side (not checked against the line)
  'prev'  - the board of an earlier example of the same lesson, moved on where the text says "after ..."
  'part'  - a schematic diagram: only the pieces the text names on a square
"""
import re
import chess

PIECE = {'king': 'k', 'queen': 'q', 'rook': 'r', 'bishop': 'b', 'knight': 'n', 'pawn': 'p'}
SQ = r'[a-h][1-8]'


def strip_variations(s):
    out, depth = [], 0
    for ch in s:
        if ch == '(':
            depth += 1
        elif ch == ')':
            depth = max(0, depth - 1)
        elif depth == 0:
            out.append(ch)
    return ''.join(out)


SAN_TOK = re.compile(r'^(?:O-O-O|O-O|0-0-0|0-0|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](?:=?[QRBN])?)[+#]?$')


def play_moves(board, text, stop=None):
    """Play the SAN moves found in text on board. Returns the number of moves played.
    Stops at the first word that is not a legal move once moves have started, or at stop (e.g. '33...Ne8')."""
    text = strip_variations(text)
    n = 0
    for tok in re.split(r'[\s,;]+', text):
        raw = tok
        tok = re.sub(r'^\d+\.(?:\.\.)?', '', tok).strip()
        tok = tok.lstrip('.').rstrip('.,;:!?)').rstrip('!?')
        if not tok:
            continue
        if tok in ('1-0', '0-1', '1/2-1/2', '*'):
            break
        if not SAN_TOK.match(tok):
            if n:
                break
            continue
        try:
            board.push_san(tok.replace('0-0-0', 'O-O-O').replace('0-0', 'O-O'))
            n += 1
        except Exception:
            break
        if stop and raw.rstrip('.,;:!?').endswith(stop):
            break
    return n


def read_game(pos):
    """'1.e4 e5 2.Nf3 ...' (possibly after some words) from the starting position."""
    t = ' '.join(pos.split())
    m = re.search(r'(?<![\w.])1\.\s*(?:[a-hNBRQKO])', t)
    if not m:
        m = re.search(r'\bafter\s+((?:[a-h][1-8]|[NBRQK][a-h]?[1-8]?x?[a-h][1-8])\s+(?:[a-h][1-8]|[NBRQK]))', t)
        if not m:
            return None
    b = chess.Board()
    n = play_moves(b, t[m.start():])
    return b.fen() if n >= 2 else None


def read_lists(pos):
    """Full piece lists per side, checked only for sanity (one king each at most, no pawn on rank 1/8)."""
    t = ' '.join(pos.split())
    mt = re.search(r'\b(white|black)\b(?:\s+\w+)?\s+to (?:move|play)', t, re.I)
    body = t[:mt.start()] if mt else t
    marks = list(re.finditer(r'\b(white|black)\b\s*(?:has\s+|:)?\s*', body, re.I))
    b = chess.Board(None)
    placed = 0
    for i, m in enumerate(marks):
        seg = body[m.end(): marks[i + 1].start() if i + 1 < len(marks) else len(body)]
        seg = re.split(r'\.\s|;|\(', seg)[0]
        seg = re.sub(r'\b(?:the|a|an|on|with|has|and)\b', ' ', seg, flags=re.I)
        white = m.group(1).lower() == 'white'
        cur = None
        for tm in re.finditer(r'\b(?:([KQRBN])(' + SQ + r')|(' + SQ + r')|(kings?|queens?|rooks?|bishops?|knights?|pawns?|Rs|Bs|Ns|Qs))\b', seg):
            if tm.group(1):
                cur = tm.group(1).lower(); sq = tm.group(2)
            elif tm.group(3):
                if not cur:
                    continue
                sq = tm.group(3)
            else:
                w = tm.group(4).lower().rstrip('s')
                cur = PIECE.get(w, {'r': 'r', 'b': 'b', 'n': 'n', 'q': 'q'}.get(w))
                continue
            s = chess.parse_square(sq)
            if cur == 'p' and chess.square_rank(s) in (0, 7):
                continue
            b.set_piece_at(s, chess.Piece.from_symbol(cur.upper() if white else cur))
            placed += 1
    kings = [len(b.pieces(chess.KING, c)) for c in (True, False)]
    if placed < 3 or max(kings) > 1 or not all(kings):
        return None
    if mt:
        b.turn = mt.group(1).lower() == 'white'
    return b.fen()


COLW = r'(white|black|his|her|your|my|our|their|enemy|opponent\'s)'


def read_partial(pos, turn_white=True):
    """A schematic diagram from phrases like 'black king h8', 'White rook on f1', 'pawns f7, g7 and h7',
    'his knight on d4', 'Kg8'. Squares after verbs (reach, covers, attacks, to) are not used."""
    t = ' '.join(pos.split())
    t = re.sub(r'(?:\d+\.\s*(?:\.\.\.)?|\.\.\.)\s*[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8][+#]?', ' ', t)  # drop moves
    b = chess.Board(None)
    placed = 0
    for clause in re.split(r'[.;:]\s+|\.$|,\s+(?=(?:and\s+)?(?:white|black|his|your|the|a)\b)', t, flags=re.I):
        color = None
        for m in re.finditer(r'\b' + COLW + r'\b|\b(kings?|queens?|rooks?|bishops?|knights?|pawns?)\b((?:\s*(?:on|at|is on|stands on|still on|on the)?\s*(?:' + SQ + r')(?:/' + SQ + r')?(?:\s*(?:,|and)\s*(?:' + SQ + r'))*)?)|\b([KQRBN])(' + SQ + r')\b', clause, re.I):
            if m.group(1):
                w = m.group(1).lower()
                color = True if w == 'white' else False if w == 'black' else (turn_white if w in ('your', 'my', 'our') else not turn_white)
                continue
            if m.group(4):
                p, sqs = m.group(4).lower(), [m.group(5)]
            else:
                if not m.group(3):
                    continue
                pre = clause[max(0, m.start() - 12):m.start()].lower()
                if re.search(r'(reach|to|toward|towards|cover|covers|attack|attacks|eyes|at)\s*$', pre):
                    continue
                p = PIECE[m.group(2).lower().rstrip('s')]
                sqs = [s.split('/')[0] for s in re.findall(SQ + r'(?:/' + SQ + r')?', m.group(3))]
            c = color if color is not None else turn_white
            for sq in sqs:
                s = chess.parse_square(sq)
                if p == 'p' and chess.square_rank(s) in (0, 7):
                    continue
                if p == 'k' and b.king(c) is not None:
                    continue
                if b.piece_at(s) is None:
                    b.set_piece_at(s, chess.Piece.from_symbol(p.upper() if c else p))
                    placed += 1
    if not placed:
        return None, 0
    b.turn = turn_white
    return b.fen(), placed


def read_prev(pos, prev, last):
    """'same as Example 1', 'The position of Example 1 after 1. Ra8. Black to move', 'the starting position again',
    'The same diagram as Example 1', 'Same game after 33...Ne8'. prev maps example number -> (fen, line); last = previous example."""
    t = ' '.join(pos.split())
    low = t.lower()
    if re.match(r'^the starting position\b', low):
        b = chess.Board()
    else:
        m = re.search(r'\bexample (\d+[a-z]?)\b', low)
        src = prev.get(m.group(1)) if m else None
        if m and not src:
            return None
        if not src and re.match(r'^(?:the )?same (?:game|position|diagram|attack)|^(?:the )?position above|\bagain\b', low) and last:
            src = last
        if not src:
            return None
        b = chess.Board(src[0])
        am = re.search(r'\bafter\s+((?:\d+\.\s*(?:\.\.\.)?\s*)?\S+)', t)
        if am and re.search(r'\d+\.', am.group(1)):
            target = re.sub(r'\s+', '', am.group(1)).rstrip('.,:;')
            mv = re.sub(r'^\d+\.(?:\.\.)?', '', target)
            bb = b.copy()
            # either the move continues from the earlier board, or it is a point inside the earlier example's line
            try:
                bb.push_san(mv.replace('0-0', 'O-O')); b = bb
            except Exception:
                bb = b.copy()
                n = play_moves(bb, src[1], stop=mv)
                if not n:
                    return None
                b = bb
        pm = re.search(r'\b(?:black|white) plays\s+((?:\d+\.\s*(?:\.\.\.)?\s*)?[KQRBNa-h][^\s.,;]*)', t, re.I)
        if pm:
            try:
                b.push_san(re.sub(r'^\d+\.(?:\.\.\.)?\s*', '', pm.group(1)).lstrip('.'))
            except Exception:
                pass
    mt = re.search(r'\b(white|black)\b\s+to (?:move|play)', low)
    if mt:
        b.turn = mt.group(1) == 'white'
    return b.fen()


def read_line_game(line):
    """The Line is a game from move 1: show the position it reaches."""
    t = ' '.join(line.split())
    if not re.match(r'^1\.\s*[a-hNBRQKO]', t):
        return None
    b = chess.Board()
    return b.fen() if play_moves(b, t) >= 4 else None


def read_continuation(pos, last):
    """'34.Bxe5 g4 35.Nxg4 ...': the game goes on from the previous example (its board, or its board after its line)."""
    t = ' '.join(pos.split())
    if not last or not re.match(r'^\d+\.', t):
        return None
    want = len([w for w in strip_variations(t).split() if re.sub(r'^\d+\.(?:\.\.)?', '', w).strip('.!?,')])
    for with_line in (False, True):
        b = chess.Board(last[0])
        if with_line:
            line = strip_variations(last[1])
            # play the earlier line only up to the move before this text starts
            first = re.match(r'^(\d+)\.(\.\.)?', t)
            stop_no, black = int(first.group(1)), bool(first.group(2))
            moves = []
            for tok in line.split():
                m = re.match(r'^(\d+)\.(\.\.)?', tok)
                if m and (int(m.group(1)) > stop_no or (int(m.group(1)) == stop_no and (black or not m.group(2)) and not (black and not m.group(2)))):
                    if int(m.group(1)) > stop_no or not black or m.group(2):
                        break
                moves.append(tok)
            if not play_moves(b, ' '.join(moves)):
                continue
        n = play_moves(b, t)
        if n and n >= want - 1:
            return b.fen()
    return None
