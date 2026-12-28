"""Read a chess position written in words (as in the course examples) and return a FEN, or None."""
import re
import chess

WORD = {'king': 'k', 'kings': 'k', 'queen': 'q', 'queens': 'q', 'rook': 'r', 'rooks': 'r', 'bishop': 'b',
        'bishops': 'b', 'knight': 'n', 'knights': 'n', 'pawn': 'p', 'pawns': 'p',
        'k': 'k', 'q': 'q', 'r': 'r', 'b': 'b', 'n': 'n', 'p': 'p', 'rs': 'r', 'bs': 'b', 'ns': 'n', 'qs': 'q', 'ps': 'p'}
COLOR = re.compile(r'\b(white|black)\b\s*(?:has\s+|:)?\s*', re.I)
TOK = re.compile(r"\b(?:([KQRBN])([a-h][1-8])|([a-h][1-8])|(kings?|queens?|rooks?|bishops?|knights?|pawns?|Rs|Bs|Ns|Qs|[KQRBNP]))\b")


def side_pieces(seg):
    """Pieces in one colour's list: [(piece letter, square)]. None if something odd is found."""
    out, cur = [], None
    for m in TOK.finditer(seg):
        if m.group(1):
            cur = m.group(1).lower(); out.append((cur, m.group(2)))
        elif m.group(3):
            if cur is None:
                cur = 'p'  # a bare square list starts with pawns only in rare texts; treat as pawn
                return None
            out.append((cur, m.group(3)))
        else:
            cur = WORD.get(m.group(4).lower())
    return out


def parse_position(text, line=''):
    t = ' '.join(text.split())
    low = t.lower()
    mv = re.match(r'^(?:.*?:\s*)?(1\.\s*[a-hNBRQKO].*?)\.?$', t)
    if mv and not re.search(r'\b(white|black)\b', low):
        b = chess.Board()
        try:
            for tok in mv.group(1).split():
                tok = re.sub(r'^\d+\.(\.\.)?', '', tok).strip()
                if not tok or tok in ('1-0', '0-1', '1/2-1/2', '*'):
                    continue
                b.push_san(tok.replace('0-0-0', 'O-O-O').replace('0-0', 'O-O'))
            return b.fen()
        except Exception:
            return None
    if 'starting position' in low and 'white:' not in low and 'white k' not in low:
        return chess.STARTING_FEN if re.search(r'^the starting position\.?$', low) else None
    mt0 = re.search(r'\b(white|black)\b(?:\s+\w+)?\s+to (?:move|play)', t, re.I)
    body = t[:mt0.end()] if mt0 else t
    marks = list(COLOR.finditer(body))
    segs = {}
    for i, m in enumerate(marks):
        start = m.end()
        end = marks[i + 1].start() if i + 1 < len(marks) else len(body)
        seg = body[start:end]
        seg = re.split(r'\.\s|;|\.$|\bto move\b|\bafter\b|\(', seg)[0]
        # must look like a list of pieces
        seg = re.sub(r"\b(?:the|a|an|on|with|has)\b", " ", seg, flags=re.I)
        if not re.match(r"\s*(?:[KQRBN][a-h][1-8]|kings?\b|queens?\b|rooks?\b|bishops?\b|knights?\b|pawns?\b|Rs\b|Bs\b|Ns\b|Qs\b|[KQRBN]\b)", seg):
            continue
        col = m.group(1).lower()
        segs[col] = segs.get(col, '') + ' , ' + seg
    if set(segs) != {'white', 'black'}:
        return None
    board = chess.Board(None)
    for col, seg in segs.items():
        ps = side_pieces(seg)
        if not ps:
            return None
        for p, sq in ps:
            s = chess.parse_square(sq)
            if board.piece_at(s):
                return None
            board.set_piece_at(s, chess.Piece.from_symbol(p.upper() if col == 'white' else p))
    turn = None
    mt = re.search(r'\b(white|black)\b(?:\s+\w+)?\s+to (?:move|play)', low)
    if mt:
        turn = mt.group(1) == 'white'
    elif re.match(r'\s*\d+\s*\.\.\.|\s*\.\.\.', line):
        turn = False
    elif re.match(r'\s*\d+\s*\.\s*[A-Za-z]', line):
        turn = True
    for tr in ([turn] if turn is not None else [True, False]):
        board.turn = tr
        board.castling_rights = 0
        if board.is_valid():
            return board.fen()
    return None


MOVE = r"(?:O-O-O|O-O|0-0-0|0-0|[KQRBN]?[a-h]?[1-8]?[-x]?[a-h][1-8](?:=?[QRBN])?)[+#!?]*"
NUMBERED = re.compile(r"(\d+)\s*\.(\s*\.\.\.?)?\s*(" + MOVE + ")")
LEAD = re.compile(r"^\s*(?:\.\.\.)?\s*(" + MOVE + r")(?=[\s,.;]|$)")


def _try(board, mv):
    mv = mv.rstrip('+#!?').replace('0', 'O')
    lm = re.match(r'^([KQRBN]?)([a-h][1-8])[-x]([a-h][1-8])(=?[QRBN])?$', mv)
    try:
        if lm:
            u = lm.group(2) + lm.group(3) + (lm.group(4) or '').lstrip('=').lower()
            m = chess.Move.from_uci(u)
            p = board.piece_at(m.from_square)
            ok = m in board.legal_moves and p and (p.symbol().upper() == (lm.group(1) or 'P'))
            return bool(ok)
        board.parse_san(mv)
        return True
    except Exception:
        return False


def fix_turn(fen, line):
    """Check the board against the first move of the line.
    Returns (fen, True) when the first move is legal (turn fixed if the move numbers say the other side moves),
    (fen, None) when the line has no move to test, (fen, False) when it does not fit."""
    line = ' '.join(line.split())
    m = NUMBERED.search(line)
    lead = LEAD.match(line)
    cand = []
    if lead and (not m or lead.start(1) < m.start()):
        cand.append((lead.group(1), None))
    if m:
        cand.append((m.group(3), not m.group(2)))
    if not cand:
        return fen, None
    mv, white = cand[0]
    b = chess.Board(fen)
    if _try(b, mv):
        return fen, True
    b.turn = not b.turn
    if b.is_valid() and _try(b, mv) and (white is None or white == b.turn):
        return b.fen(), True
    return fen, False
