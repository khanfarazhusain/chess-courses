"""Practical board tasks for Section 1 (the examples of the small lessons).

Every example of Section 1 is a task the user does on the board:
  tap    - tap one square (any square in `ans` is accepted)
  tapset - tap every square in `ans`, one by one
  move   - tap a piece, then tap its target square (`ans` is a list of uci moves)
A task has: t (short title), kind, fen, task (the instruction), ans, why (shown after), hint.
`pos` is either piece tokens (see part1_walk_data.fen) or a full FEN board.
"""
from part1_walk_data import fen, ALL, LIGHT, DARK

FILES = 'abcdefgh'
RANKS = '12345678'


def _f(pos, side='w'):
    if '/' in pos:
        return pos if ' ' in pos else pos + ' ' + side
    return fen(pos) + ' ' + side


def _list(ans):
    return list(ans) if isinstance(ans, (list, tuple)) else [ans]


def _mk(kind, t, task, pos, ans, why, hint='', side='w', flip=False):
    d = {'t': t, 'kind': kind, 'fen': _f(pos, side), 'task': task,
         'ans': _list(ans), 'why': why}
    if hint:
        d['hint'] = hint
    if flip:
        d['flip'] = True
    return d


def tap(t, task, pos, ans, why, hint='', side='w', flip=False):
    return _mk('tap', t, task, pos, ans, why, hint, side, flip)


def tapset(t, task, pos, ans, why, hint='', side='w', flip=False):
    return _mk('tapset', t, task, pos, ans, why, hint, side, flip)


def mov(t, task, pos, uci, why, hint='', side='w', flip=False):
    return _mk('move', t, task, pos, uci, why, hint, side, flip)


def rank(r):
    return [f + str(r) for f in FILES]


def file_(f):
    return [f + str(r) for r in RANKS]


def qatt(sq):
    f, r = ord(sq[0]) - 97, int(sq[1])
    out = []
    for q in ALL:
        if q == sq:
            continue
        f2, r2 = ord(q[0]) - 97, int(q[1])
        if f == f2 or r == r2 or abs(f - f2) == abs(r - r2):
            out.append(q)
    return out


def natt(sq):
    f, r = ord(sq[0]) - 97, int(sq[1])
    return [q for q in ALL if sorted([abs(ord(q[0]) - 97 - f), abs(int(q[1]) - r)]) == [1, 2]]


def kadj(sq):
    f, r = ord(sq[0]) - 97, int(sq[1])
    return [q for q in ALL if q != sq and abs(ord(q[0]) - 97 - f) <= 1 and abs(int(q[1]) - r) <= 1]


KINGSIDE = [f + r for f in 'efgh' for r in RANKS]
QUEENSIDE = [f + r for f in 'abcd' for r in RANKS]
BIG_CENTRE = 'c3 d3 e3 f3 c4 f4 c5 f5 c6 d6 e6 f6'.split()

PRACTICE = {
    'U003a': [
        tap('Find a square', 'Tap the square e4.', '', ['e4'],
            'e4 is on the e-file and the 4th rank. Count from the a-file and rank 1.'),
        tap('Light corner', 'On a real board the bottom right square is light. Tap it.', '', ['h1'],
            'With White at the bottom, the bottom right corner is h1, and on a real board it is light.'),
        tapset('The four corners', 'Tap the four corner squares of the board.', '', ['a1', 'h1', 'a8', 'h8'],
               'The corners are a1, h1, a8 and h8.'),
        tap('Name a square', "Tap the square that is named f2.", '', ['f2'],
            'f2 is the f-file, 2nd rank: the square in front of the king\'s bishop pawn.'),
        tapset('The a-file', 'Tap all eight squares of the a-file.', '', file_('a'),
               'A file is a column. The a-file is the first column: a1 to a8.'),
        tapset('Rank 5', 'Tap all eight squares of rank 5.', '', rank(5),
               'A rank is a row. Rank 5 runs from a5 to h5.'),
        tap('End of a diagonal', 'Tap the square where the diagonal from a1 up to the right ends.', '', ['h8'],
            'The longest diagonal from a1 runs through b2, c3 and so on to h8.'),
        tap('Colour of a square', 'Tap any light square.', '', LIGHT,
            'Light squares never touch each other by a side. Light and dark always alternate.'),
    ],
    'U003b': [
        tapset('The small centre', 'Tap the four squares of the small centre.', '',
               ['d4', 'e4', 'd5', 'e5'], 'The small centre is d4, e4, d5 and e5. This is where the pawns belong.'),
        tapset('The large centre', 'Tap all twelve squares of the large centre.', '', BIG_CENTRE,
               'The large centre is the twelve squares from c3 to f6 around the small centre.'),
        tap('Kingside', 'Tap any square on the kingside.', '', KINGSIDE,
            'The kingside is the e-, f-, g- and h-files: the side where you castle.'),
        tap('Queenside', 'Tap any square on the queenside.', '', QUEENSIDE,
            'The queenside is the a-, b-, c- and d-files.'),
        tap('Defence and attack', 'Tap any square in White\'s defence area.', '', rank(1) + rank(2) + rank(3) + rank(4),
            'Up to the middle line (ranks 1 to 4 for White) is the defence area. Past it is the attack area.'),
    ],
    'U003c': [
        tapset('The rooks', 'Tap the two white rooks in the starting position.', 'ST', ['a1', 'h1'],
               'Each side has two rooks, and they start in the corners.'),
        tapset('The minor pieces', 'Tap the four white minor pieces in the starting position.', 'ST',
               ['b1', 'c1', 'f1', 'g1'], 'The minor pieces are the two knights (b1, g1) and the two bishops (c1, f1).'),
        tapset('The major pieces', 'Tap the three white major pieces in the starting position.', 'ST',
               ['a1', 'd1', 'h1'], 'The major pieces are the queen and the two rooks.'),
        tap('White queen', 'Tap the white queen\'s starting square.', 'ST', ['d1'],
            'The white queen starts on d1, a light square.'),
        tap('Black queen', 'Tap the black queen\'s starting square.', 'ST', ['d8'],
            'The black queen starts on d8, a dark square.'),
        tap('Worth five', 'Tap a piece that is worth 5 points.', 'ST', ['a1', 'h1', 'a8', 'h8'],
            'A rook is worth 5 points. The values are: pawn 1, bishop or knight 3, rook 5, queen 9.'),
    ],
    'U003d': [
        tap('Light corner', 'The light square must be at your bottom right. Tap that corner.', '', ['h1'],
            'Start the setup with the board right: light square at the bottom right, h1 for White.'),
        tap('White queen', 'Tap the square where the white queen goes.', '', ['d1'],
            'The white queen stands on a light square: d1.'),
        tap('Black queen', 'Tap the square where the black queen goes.', '', ['d8'],
            'The black queen stands on a dark square: d8.'),
        tap('White king', 'Tap the square where the white king goes.', '', ['e1'],
            'The king stands next to the queen: e1 for White.'),
        tapset('The bishops', 'Tap the two squares where the white bishops go.', '', ['c1', 'f1'],
               'A bishop stands next to the king and the queen, as an advisor: c1 and f1.'),
        tapset('The knights', 'Tap the two squares where the white knights go.', '', ['b1', 'g1'],
               'The knights take the two squares left over: b1 and g1.'),
        tapset('The rooks', 'Tap the two squares where the white rooks go.', '', ['a1', 'h1'],
               'The rooks stand in the corners: a1 and h1.'),
        tapset('The pawns', 'Tap all eight squares where the white pawns go.', '', rank(2),
               'The eight pawns stand in front of the pieces, on the 2nd rank.'),
    ],
    'U003e': [
        mov('White moves first', 'Make White\'s first move: move the pawn e2 two squares to e4.', 'ST', 'e2e4',
            'White moves first. Two pieces never stand on one square, and the e4 square is empty.'),
        mov('One turn, one move', 'Move the knight g1 to f3.', 'ST', 'g1f3',
            'One turn is one move. You cannot pass, so moving one piece means another piece waits its turn.'),
        tap('No passing', 'White has just moved. Tap a black pawn that can now move.', 'ST',
            ['a7', 'b7', 'c7', 'd7', 'e7', 'f7', 'g7', 'h7'],
            'Now it is Black\'s turn. Black must move one piece; passing is not allowed.'),
        tap('Setup on a real board', 'In a correct setup the white king stands here. Tap its square.', '', ['e1'],
            'A wrong setup on a real board is an error online play never corrects: light corner h1, queen d1, king e1.'),
    ],
    'U004a': [
        tap('White king', 'As White, tap your king\'s starting square.', 'ST', ['e1'],
            'Your king starts on your 1st rank: e1 for White.'),
        tapset('White pawns', 'As White, tap all the squares of your pawns\' starting rank.', 'ST', rank(2),
               'Your pawns start on your 2nd rank: rank 2 for White.'),
        tap('Names never flip', 'Tap the square that is called h8 for both players.', 'ST', ['h8'],
            'Square names never change: h8 is h8 whether White or Black is at the bottom.'),
        tap('Black king', 'As Black, tap your king\'s starting square (White sits at the bottom).', 'ST', ['e8'],
            'From Black\'s side, the king\'s 1st rank is e8.'),
        tapset('Black pawns', 'As Black, tap all the squares of your pawns\' starting rank.', 'ST', rank(7),
               'Black counts ranks from its own side, so Black\'s 2nd rank is rank 7.'),
    ],
    'U004b': [
        mov('Two squares', 'Move the e2 pawn two squares forward to e4.', 'ST', 'e2e4',
            'From its starting rank a pawn may move one or two squares.'),
        mov('One square', 'Move the pawn e4 one square forward to e5.', 'Ke1 Ke8 Pe4', 'e4e5',
            'After its first move, a pawn moves one square at a time.'),
        tap('Blocked', 'Both pawns on e4 and e5 are blocked. Tap either blocked pawn.',
            'Ke1 Ke8 Pe4 pe5', ['e4', 'e5'],
            'A man directly in front stops a pawn completely. There is no move and no capture.'),
        mov('Capture diagonally', 'Capture the black pawn on d5: move your pawn e4 to d5.', 'Ke1 Kh8 Pe4 pd5',
            'e4d5', 'A pawn captures one square diagonally forward. It never captures straight ahead.'),
        tap('Pawn attacks', 'The white pawn e4 attacks two squares. Tap one of them.', 'Ke1 Ke8 Pe4',
            ['d5', 'f5'], 'A white pawn on e4 attacks d5 and f5, the two squares diagonally in front.'),
        tap('Cannot take straight', 'A black pawn stands right in front on e5. Tap a square the white pawn e4 attacks.',
            'Ke1 Ke8 Pe4 pe5', ['d5', 'f5'], 'The pawn attacks only diagonally; it cannot take the pawn on e5.'),
    ],
    'U004c': [
        mov('Real-board capture', 'Capture the black pawn d5 with your pawn e4: move e4 to d5.',
            'Ke1 Kh8 Pe4 pd5', 'e4d5',
            'First take the captured man off the board, then put your pawn on its now empty square.'),
        tap('Take it off first', 'On a real board you take the black pawn on d5. Tap the enemy man you remove first.',
            'Ke1 Kh8 Pe4 pd5', ['d5'],
            'First take the captured man off the board. Then put your pawn on the empty square. Never drag through it.'),
    ],
    'U004d': [
        tap('Promotion rank', 'A white pawn promotes on the far rank. Tap any square of that rank.', '',
            rank(8), 'A white pawn promotes when it reaches the 8th rank.'),
        mov('Can it move?', 'Nothing stands in front of the d2 pawn. Move it two squares to d4.',
            'ST', 'd2d4', 'First ask: can the pawn move at all? Here yes, so it may go one or two squares.'),
        tap('Blocked pawn', 'A black pawn on e5 stands in front of the white pawn e4. Tap the square where it is blocked.',
            'Ke1 Ke8 Pe4 pe5', ['e5'],
            'A man right in front stops the pawn completely: no one-square move, no two-square move, no capture.'),
        tap('Good home', 'The blocked pawns stand on e4 and e5. Tap the square in front of the blocked white pawn, a good home for a knight.',
            'Ke1 Ke8 Pe4 pe5', ['e5'],
            'Pawn chains are made of blocked pawns, and the square in front of a blocked pawn suits a knight or bishop.'),
    ],
    'U004e': [
        mov('Permanent push', 'Push the pawn e2 to e3.', 'ST', 'e2e3',
            'A pawn can never go back. Every push is permanent, so check what it gives up.'),
        tap('No way back', 'The white pawn moves from e5 to e6. Tap the square it can never go back to.',
            'Ke1 Ke8 Pe5', ['e5'],
            'A pawn on e6 can never defend e5 again: pawns never move backwards.'),
        tap('Backward pawn', 'Pawns on c4 and e2, with the d-pawn on d3. Tap the d-pawn left behind its neighbours.',
            'Ke1 Ke8 Pc4 Pe2 Pd3', ['d3'],
            'The d3 pawn is behind its neighbours: a backward pawn. Do not push a pawn past its neighbours without asking.'),
        tapset('Three questions', 'Before a push ask what the pawn leaves behind. Tap the two pawns that support d5.',
            'Ke1 Ke8 Pc4 Pe4 Pd5', ['c4', 'e4'],
            'Which squares can a pawn never defend again? Here c4 and e4 are the pawns that can defend d5. Push with care.'),
    ],
    'U004f': [
        mov('...f5?', 'Play ...f5 for Black: move the pawn f7 two squares to f5.', 'Ke1 Kh8 pf7', 'f7f5',
            'If White can use e5, ...f5 gives e5 away for good: a white knight there can never be kicked.', side='b'),
        tap('The outpost', 'When the black f-pawn goes to f5, e5 becomes White\'s for good. Tap e5.',
            'Ke1 Kh8 Pe4 pf5', ['e5'],
            'With the f-pawn gone, nothing can play ...f6 to kick a white knight off e5.'),
        tap('The kick', 'The pawn stays on f7. Tap the square from which it can kick a white knight on e5.',
            'Ke1 Kh8 Pe5 pf7', ['f6'],
            'Kept on f7, the pawn can play ...f6 whenever you want and kick the knight off e5.'),
        tap('Where it belongs', 'In the Dutch (...f5 with ...Nf6 and ...d6), tap the black pawn that belongs on f7.',
            'Ke1 Kh8 pf7', ['f7'],
            'There ...f5 is right because f6 is no outpost for White: e5 can still be challenged later.'),
    ],
    'U004g': [
        mov('Pawns as a wave', 'Advance the wave: move the c2 pawn two squares to c4.', 'Ke1 Ke8 Pc2 Pd2 Pe2', 'c2c4',
            'Pawns side by side advance together and keep protecting each other.'),
        tapset('Side by side', 'Tap the two side-by-side pawns that protect each other.', 'Ke1 Ke8 Pc4 Pd4 Pf4',
               ['c4', 'd4'],
               'c4 and d4 stand side by side and protect each other. f4 is separated from d4.'),
        tap('The gap', 'Pawns on d5 and f5 leave a gap. Tap the square between them that becomes weak for good.',
            'Ke1 Ke8 Pd5 Pf5', ['e5'],
            'Pawns that are not side by side break the wave and leave the square between them weak for good.'),
        tap('Left behind', 'Advancing all the pawns is fine only if none is left behind. Tap the pawn left behind on d2.',
            'Ke1 Ke8 Pc5 Pg5 Pd2', ['d2'],
            'All the pawns advanced except d2. That pawn is left behind and the square between them is given away.'),
    ],
    'U004h': [
        tap('A hole', 'A pawn pushed to c5 can leave a hole on d5. Tap d5.', 'Ke1 Ke8 Pc5', ['d5'],
            'A hole is a square that no pawn can defend again. Check what you give away for good.'),
        tapset('Pawns defend d5', 'Tap the two white pawns that could defend d5.', 'Ke1 Ke8 Pc4 Pe4', ['c4', 'e4'],
               'Pawns on c4 and e4 control d5. Pushing far is not wrong if the square stays covered.'),
        mov('Space is real', 'Pushing far is not wrong by itself. Move the pawn c4 to c5.', 'Ke1 Ke8 Pc4', 'c4c5',
            'The rule says check what you give away for good. It does not say "do not move pawns".'),
        mov('Space is real', 'No enemy piece can reach d5. Push the pawn c5 to c6 and take the space.',
            'Ke1 Ke8 Pc5', 'c5c6',
            'If no enemy piece can reach the weak square, the weakness is only theory and the space you gained is real.'),
    ],
    'U005a': [
        mov('Push it home', 'Push the white pawn d6 one square to d7.', 'Ke1 Ke8 Pd6', 'd6d7',
            'A pawn goes forward one square at a time when it is no longer on its starting rank.'),
        mov('Promote it', 'Promote the white pawn: move e7 to e8 and make a queen.', 'Ke1 Ka8 Pe7', 'e7e8q',
            'A pawn that reaches the 8th rank must at once become a queen, rook, bishop or knight.'),
        tap('Must change', 'A white pawn on a7 is about to reach the 8th rank. Tap the square where it must change piece.',
            'Ke1 Kh8 Pa7', ['a8'],
            'It must change piece at once. It can never stay a pawn and never become a second king.'),
        tap('Never a pawn', 'A white pawn stands on the 8th rank in this diagram. Tap the pawn that must have changed piece.',
            'Ke1 Kh8 Pe8', ['e8'],
            'A pawn can never stay on the 8th rank: it must become a queen, rook, bishop or knight.'),
    ],
    'U005b': [
        mov('Habit: queen', 'Promote the pawn a7 to a queen: move a7 to a8.', 'Ke1 Kc8 Pa7', 'a7a8q',
            'Almost always choose the queen: 9 beats 5, 3 and 3, and nothing does so much work alone.'),
        mov('Exception: knight', 'The new knight gives check and fork. Promote the pawn b7 to a knight: move b7 to b8.',
            'Ke1 kc6 Pb7 ra6', 'b7b8n',
            'A knight is chosen only when its check and fork win at once and a queen cannot do the same.'),
        mov('Exception: rook', 'A queen would stalemate the bare king. Promote the pawn f7 to a rook: move f7 to f8.',
            'Kf6 Kh7 Pf7', 'f7f8r',
            'A queen that stalemates is worth less than a rook that wins. An exception needs a reason you can say.'),
    ],
    'U005c': [
        tap('Upside-down rook', 'No spare queen? Tap a white rook that can be turned upside down to be your new queen.',
            'ST', ['a1', 'h1'],
            'A captured rook turned upside down stands for the new queen. Newer sets often include an extra queen.'),
        mov('Promote with a rook', 'No spare queen: promote by moving b7 to b8 and use the rook as a queen.',
            'Ke1 Kh8 Pb7', 'b7b8r',
            'Agree before the game that an upside-down rook means a queen, so it never turns into an argument.'),
        tap('Agree first', 'On a real board, before the game, tap the place where the new queen will stand when promoted.',
            'Ke1 Kh8 Pb7', ['b8'],
            'Agree before the game what an upside-down rook means. Then put it on the promotion square: b8.'),
    ],
    'U005d': [
        tap('Distance to the far rank', 'Tap the square where the white pawn b6 must arrive to promote.',
            'Ke1 Ke8 Pb6', ['b8'],
            'Judge pawns by their distance from the far rank. b6 is two squares from b8.'),
        tap('Closer pawn', 'Two white pawns: b6 and g2. Tap the pawn closer to promoting.', 'Ke1 Ke8 Pb6 Pg2',
            ['b6'], 'b6 is two steps from promotion; g2 is six. Count squares, not pieces.'),
        tap('The threat', 'The pawn on e7 is blocked by the black king on e8. Tap the pawn that ties the king down.',
            'Ke1 Ke8 Pe7', ['e7'],
            'A pawn one square from promoting ties enemy pieces down even when it cannot move. The threat is the asset.'),
        mov('Spare tempo', 'The pawn e7 ties the black king e8 down. Use your spare tempo: move the pawn a2 two squares to a4.',
            'Ke1 Ke8 Pe7 Pa2', 'a2a4',
            'The blocked pawn e7 ties the black king to defence; use your spare tempo elsewhere.'),
    ],
    'U006a': [
        tap('The double step', 'Black plays d7-d5. Tap the square where the black pawn lands.', 'Ke1 Ke8 Pe5 pd5',
            ['d5'], 'The black pawn moved two squares from d7 to d5. It now stands right beside your e5 pawn.'),
        mov('Take en passant', 'Capture en passant: move your pawn e5 to d6.', 'Ke1 Ke8 Pe5 pd5', 'e5d6',
            'Your pawn goes to d6, the square the black pawn passed over. The d5 pawn is taken off, though it never stood on d6.'),
        tap('Landing square', 'En passant lands on the square the enemy pawn passed over. Tap that square.',
            'Ke1 Ke8 Pe5 pd5', ['d6'],
            'The pawn goes to d6, the square passed over, and the pawn on d5 is removed.'),
        tap('Either pawn may take', 'White pawns on c5 and e5, black pawn just landed on d5. Tap the black pawn to take en passant.',
            'Ke1 Ke8 Pc5 Pe5 pd5', ['d5'],
            'With two of your pawns on the fifth beside the double-stepping pawn, either may take it. Both would land on d6.'),
    ],
    'U006b': [
        mov('Take now', 'Black just played d7-d5. Take en passant at once: move e5 to d6.', 'Ke1 Ke8 Pe5 pd5', 'e5d6',
            'You may take only on the very next move after the double step.'),
        tap('Right is gone', 'White moved another pawn instead of taking. Tap the square where en passant would have landed.',
            'Ke1 Ke8 Pe5 pd5 Pa3', ['d6'],
            'Any other move, even a king move, loses the right to take en passant for the rest of the game.'),
    ],
    'U006c': [
        tap('Only one square', 'The black pawn moved one square to d5, not from its start. Tap the pawn that is safe.',
            'Ke1 Ke8 Pe5 pd5', ['d5'],
            'En passant is not allowed when his pawn moved only one square. The pawn on d5 is safe.'),
        tap('Not from its start', 'A black pawn on d5 moved from d6, not from its starting square. Tap the pawn that is safe.',
            'Ke1 Ke8 Pe5 pd5', ['d5'],
            'The pawn did not come from its starting square, so en passant is not allowed.'),
        tap('Wrong rank', 'White pawn on d6 is on the sixth rank. Black pawn e6 stands beside it. Tap the pawn that can never take en passant.',
            'Ke1 Ke8 Pd6 pe6', ['d6'],
            'Your pawn must be on the fifth rank. A pawn on the sixth can never take en passant.'),
        tap('Must double-step', 'White pawn e5, black pawn still on d6. Tap the square it must move to for en passant to be possible.',
            'Ke1 Ke8 Pe5 pd6', ['d5'],
            'His pawn must double-step from its starting square to d5, right beside your e5 pawn.'),
    ],
    'U006d': [
        mov('French Advance', 'After 1.e4 e6 2.e5 d5, take en passant: move e5 to d6.', 'Ke1 Ke8 Pe5 pd5', 'e5d6',
            'En passant is the one exception to "a pawn moves one way and captures another". In openings it is routine.'),
        tap('Where it lands', 'Tap the square the white pawn lands on after 3.exd6.', 'Ke1 Ke8 Pe5 pd5', ['d6'],
            'The pawn lands on d6, the square it passed over, while the d5 pawn is removed.'),
    ],
    'U006e': [
        mov('Take en passant', 'Take en passant: move the b5 pawn to a6.', 'R3k3/8/8/pP6/R1B5/8/8/4K3', 'b5a6',
            '23.bxa6 removes the a5 pawn, puts White\'s pawn on a6, and the rook on a4 escorts it.'),
        mov('Decline with Bf1', 'Decline the pawn: move the bishop c4 to f1.', 'R3k3/8/8/pP6/R1B5/8/8/4K3', 'c4f1',
            'If you decline, ...Bc6 hits b5, which has no defender. White loses time and the a5 pawn stays.'),
        tap('The escort', 'After bxa6, tap the white rook that supports the a6 pawn.', 'R3k3/8/P7/8/R7/8/8/4K3', ['a4'],
            'The rook on a4 covers a6 and escorts the passed pawn up the file.'),
    ],
    'U006f': [
        mov('bxa6', 'Take en passant: move the b5 pawn to a6.', 'R3k3/8/8/pP6/R1B5/8/8/4K3', 'b5a6',
            'En passant removes the a5 pawn; the white pawn lands on a6. The rook on a4 covers a6 and escorts it.'),
        tap('A pawn on the seventh', 'Tap the square that gives White a pawn on the seventh and forces the a8 rook to stay home.',
            'R3k3/P7/8/8/R7/8/8/4K3', ['a7'],
            '27.a7 forces the a8 rook to stay home. Then 28.Ra6 ties the rook to defence.'),
        tap('Defenders', 'Tap the black bishop on c6 that defends the entry squares.', 'R3k3/P7/2b5/8/R3n3/5N2/8/2B1K3',
            ['c6'],
            'The c6 bishop and the e4 knight cover the entry squares. Trade them off: 24.Ng5 Nxg5 25.hxg5 and 26.Bxc6.'),
        tap('Deflect', 'Tap the square where the white knight jumps to deflect the helper of the c6 bishop.',
            'R3k3/P7/2b5/8/R3n3/5N2/8/2B1K3', ['g5'],
            '24.Ng5 deflects the knight that guards c5 and b6. After the trades the entry squares open.'),
    ],
    'U006g': [
        tap('Landing square', 'A bishop or knight can blockade a6 and no rook supports the pawn. Tap the square b5 would land on.',
            'Ke1 Kh8 Pb5 pa5', ['a6'],
            'When a bishop or knight can blockade a6 and no rook supports the pawn, en passant is wrong. Keep the cramping b5 pawn.'),
        tap('With a rook', 'A rook on a4 supports a6. Tap the square it supports.', 'Ke1 Kh8 Pb5 pa5 Ra4', ['a6'],
            'With a rook supporting a6, the capture works. Without support, keep the b5 pawn as a cramping pawn.'),
    ],
    'U007a': [
        tap('The king', 'Tap the white king in the starting position.', 'ST', ['e1'],
            'The king can never be captured, so he stays on the board from the first move to the last.'),
        tap('Strongest piece', 'The queen is the strongest piece, the king is the most important man. Tap the strongest piece.',
            'Kh1 Qg2 ke8', ['g2'],
            'The queen is still the strongest. Trap the enemy king and you win; get yours trapped and you lose.'),
        tap('Both kings', 'Tap the black king in this position.', 'Ke1 ke8', ['e8'],
            'He is the most important man: lose yours and you lose the game, even though you keep the queen.'),
    ],
    'U007b': [
        mov('One square', 'Move the white king e4 one square to e5.', 'Ke4 Ke8', 'e4e5',
            'The king moves one square in any direction. He is the slowest piece.'),
        tap('Boxed in', 'In the starting position the king cannot move at all. Tap the white king that is boxed in.', 'ST', ['e1'],
            'His own pawns and the two pieces beside him box him in at the start.'),
        tap('Into check?', 'A black rook on e6 attacks e5. Tap the square the white king e4 may not move to.', 'Ke4 Ke8 re6',
            ['e5'],
            'The king may never move into check: a square attacked by an enemy man is not available.'),
        mov('Undefended capture', 'Capture the undefended black pawn d5: move the white king e4 to d5.', 'Ke4 Kh8 pd5', 'e4d5',
            'The king captures the way he moves. He may take anything undefended.'),
        tap('Defended capture', 'The black pawn d5 is defended by the black king d6. Tap the pawn the white king may not take.',
            'Ke4 Kd6 pd5', ['d5'],
            'A defended man cannot be taken: that square is attacked, so the move does not exist.'),
    ],
    'U007c': [
        tap('Own men', 'White king e4, own pawn e3. Tap the square crossed out because his own man stands there.',
            'Ke4 Ke8 Pe3', ['e3'],
            'First cross out the squares his own men stand on.'),
        tap('Enemy attacks', 'White king e4, black rook e8 attacks e5. Tap the square crossed out by the rook.', 'Ke4 Ke8 re8',
            ['e5'],
            'Then cross out the squares an enemy man attacks.'),
        tap('Defended enemy man', 'White king e4, black pawn d5 defended by the pawn c6. Tap the pawn the king may not take.',
            'Ke4 Kh8 pd5 pc6', ['d5'],
            'Then cross out defended enemy men. d5 is protected by the c6 pawn, so it is not on the list.'),
        mov('What is left', 'What is left is the move list. Move the white king e4 to f5.', 'Ke4 Ke8 Pe3 re8', 'e4f5',
            'f5 has no own man, is not attacked, and holds no defended enemy man. It is a legal king move.'),
    ],
    'U007d': [
        tap('Centre: eight squares', 'A white king on e4. Tap any square it can move to.', 'Ke4 Kh8', kadj('e4'),
            'A king in the middle has eight squares.'),
        tap('Corner: three squares', 'A white king on a1. Tap any square it can move to.', 'Ka1 Kh8', ['a2', 'b1', 'b2'],
            'A corner king has only three squares.'),
        tap('Edge: five squares', 'A white king on e1. Tap any square it can move to.', 'Ke1 Kh8', kadj('e1'),
            'A king on the edge has five squares, half of a central king.'),
        mov('Off the edge', 'Endgame: walk the king to the centre. Move the white king a1 to b2.', 'Ka1 Kh8', 'a1b2',
            'That is why you walk the king to the centre once the pieces are gone.'),
    ],
    'U007e': [
        tap('Opening home', 'Opening: the king belongs on his first rank behind his pawns. Tap the white king\'s home square.',
            'ST', ['e1'],
            'In the opening and middlegame the king stays on his first rank behind pawns and pieces.'),
        mov('Endgame worker', 'Endgame: move the white king e4 to e5 and take part in the game.', 'Ke4 Ke8', 'e4e5',
            'Once the queens are off, the king works as a piece: he attacks, defends, blockades and escorts.'),
        tap('Cut him off', 'Winning: cut the enemy king off instead of checking. Tap the square where your king on e4 cuts the black king e8 off.',
            'Ke4 Ke8', ['e5'],
            'e5 takes the opposition and cuts the black king off. Checks would only push him where he wants to go.'),
    ],
    'U008a': [
        mov('Along a file', 'Move the white queen d1 to d5 along the d-file.', 'Ke1 Ke8 Qd1', 'd1d5',
            'The queen moves any number of squares along ranks, files and diagonals.'),
        mov('Along a diagonal', 'Move the white queen d1 to h5 along the diagonal.', 'Ke1 Ke8 Qd1', 'd1h5',
            'She moves the king\'s eight directions without the one-square limit.'),
        mov('Stops at a man', 'A white pawn on d4 blocks the d-file. Move the queen d1 to d3, as far as she can go.',
            'Ke1 Ke8 Qd1 Pd4', 'd1d3',
            'The queen cannot jump over men, hers or his. Her line stops at the first man.'),
        tap('The blocker', 'A white pawn on d4 stops the queen on d1. Tap the piece the queen cannot jump over.',
            'Ke1 Ke8 Qd1 Pd4', ['d4'],
            'Nothing beyond the blocker is attacked. Take the blocker legally first, one move at a time.'),
    ],
    'U008b': [
        tap('A central queen', 'A white queen on d4 covers 27 squares. Tap any square she attacks.', 'Ke8 Qd4', qatt('d4'),
            'A queen in the small centre covers 27 squares.'),
        tap('A corner queen', 'A white queen on a1. Tap any square she cannot reach in one move.', 'Ke8 Qa1',
            [q for q in ALL if q not in qatt('a1') and q != 'a1'],
            'From the a1 corner she covers only 21 squares with free lines. The corner is her worst square.'),
        tap('Blocked line', 'A white pawn on e1 blocks the queen a1 along rank 1. Tap a square on rank 1 she cannot reach.',
            'Ke8 Qa1 Pe1', ['f1', 'g1', 'h1'],
            'Her line stops at the first man: nothing beyond it is attacked.'),
        mov('Out of the crowd', 'Her own pawn d2 blocks the queen on d1. Move the pawn d2 to d4 to free her.',
            'Ke1 Ke8 Qd1 Pd2', 'd2d4',
            'A blocked queen is passive. When her own pawns cut her lines, move the pawn or admit she is not working.'),
    ],
    'U008c': [
        tap('Centralise', 'Tap a small-centre square where the queen covers the most squares.', '', ['d4', 'e4', 'd5', 'e5'],
            'Centralise her. From a small-centre square she covers 27 squares, about three times a corner.'),
        mov('Opening: wait home', 'Opening: keep the queen home. Move the knight g1 to f3 instead.', 'ST', 'g1f3',
            'In the opening she waits at home, because pieces can still chase her. She centralises once they are gone.'),
        tap('Blocked queen', 'Her own pawn d2 cuts the queen\'s d-file. Tap the pawn that makes her passive.', 'Ke1 Ke8 Qd1 Pd2',
            ['d2'],
            'A blocked queen is passive. Move the pawn or admit she is not working.'),
        mov('Open lines', 'With open lines, move the queen d1 to d5 where she can attack and retreat.', 'Ke1 Ke8 Qd1', 'd1d5',
            'She needs open lines and a way out: place her where she can both attack and retreat.'),
    ],
    'U008d': [
        mov('Loose pawn', 'Capture the loose black pawn d5 with your queen d1: move d1 to d5.', 'Ke1 Kh8 Qd1 pd5', 'd1d5',
            'Capture the way she moves, and hunt what is loose. Here d5 has no defender.'),
        tap('Defended pawn', 'The black pawn d5 is defended by the black pawn e6. Tap the pawn the queen should not take.',
            'Ke1 Kh8 Qd1 pd5 pe6', ['d5'],
            'A defended pawn is bait. Before every queen capture ask: is it defended? If yes, add an attacker first or leave it.'),
        mov('Queen takes pawn?', 'Capture the loose black pawn a4 with your queen d1: move d1 to a4.', 'Ke1 Kh8 Qd1 pa4', 'd1a4',
            'A queen given for a pawn loses on the spot. Here the pawn on a4 is loose, so the capture is safe.'),
    ],
    'U009a': [
        tapset('The knights', 'Tap the two white knights in the starting position.', 'ST', ['b1', 'g1'],
               'The knights are minor pieces.'),
        mov('Knight and king', 'King and knight cannot force mate, but it is a useful team. Move the knight b1 to c3.',
            'Ke1 Ke8 Nb1', 'b1c3', 'Knight and king cannot force mate against a lone king; two bishops can.'),
        tapset('Two bishops', 'Tap the two white bishops that together can force mate.', 'Ke1 Ke8 Bc1 Bf1', ['c1', 'f1'],
               'Two bishops can force mate. That is what separates the minor pieces from the major pieces.'),
    ],
    'U009b': [
        mov('An L', 'Move the knight b1 to c3: one square across and two up.', 'Ke1 Ke8 Nb1', 'b1c3',
            'Two squares straight, then one square to the side: an L.'),
        tap('Knight jumps', 'A white knight on d4, with white pawns on c4 and e4 in the way. Tap any square the knight can jump to.',
            'Ke1 Ke8 Nd4 Pc4 Pe4', natt('d4'),
            'The knight jumps over pieces, its own or the enemy\'s. It captures only on the square it lands on.'),
        tap('Same square', 'A knight on c2: turning first and counting two lands on the same square. Tap a square the knight c2 can reach.',
            'Ke1 Ke8 Nc2', natt('c2'), 'Two straight then one to the side lands on the same squares as one then two. It is the same move.'),
    ],
    'U009c': [
        mov('Colour change', 'A knight on b1 is on a light square. Move it to c3: the colour changes.', 'Ke1 Ke8 Nb1', 'b1c3',
            'A knight changes colour on every move: never dark to dark.'),
        tap('Other colour', 'A knight on c3 stands on a dark square. Tap any square it reaches in one move.', 'Ke1 Ke8 Nc3', natt('c3'),
            'Every square a knight reaches in one move has the opposite colour.'),
        tap('One move only', 'A knight on b1 stands on a light square. Tap a dark square it can reach in one move.', 'Ke1 Ke8 Nb1',
            natt('b1'), 'An odd number of moves reaches the other colour; an even number reach the same colour.'),
    ],
    'U009d': [
        tap('Centre: eight', 'A white knight on d4. Tap any square it covers.', 'Ke1 Ke8 Nd4', natt('d4'),
            'A central knight covers eight squares.'),
        tap('Corner: two', 'A white knight on a1. Tap any square it covers.', 'Ke1 Ke8 Na1', natt('a1'),
            'A knight in the corner covers only two squares.'),
        tap('Edge: four', 'A white knight on e1. Tap any square it covers.', 'Ke1 Ke8 Ne1', natt('e1'),
            'A knight near the edge covers four squares: the rim is weak.'),
        tap('g1: three', 'A white knight on g1. Tap any square it covers.', 'Ke1 Ke8 Ng1', natt('g1'),
            'A knight on g1 covers three squares. Count before you move it: that difference is material.'),
    ],
    'U009e': [
        tap('The checking knight', 'The white knight on f6 checks the black king e8. Tap the checking knight.',
            'Kf6 ke8', ['f6'],
            'A knight check cannot be blocked: there is no square between knight and king.'),
        mov('Answer the check', 'The black king e8 is in check from the knight f6. Move the king e8 to d8 out of check.',
            'Kf6 ke8', 'e8d8', 'Against a knight check, count only captures and king moves. Here d8 is safe.', side='b'),
    ],
    'U009f': [
        mov('Smothered mate', 'Play the smothered mate: move the white knight g5 to f7.', '6rk/6pp/8/6N1/8/8/8/7K w', 'g5f7',
            'The knight lands on f7 and checks the king h8. The check cannot be blocked and the king has no square.'),
        tap('Boxed in', 'The black king h8 is boxed in by his own men. Tap the black rook that takes his escape square.',
            '6rk/6pp/8/6N1/8/8/8/7K w', ['g8'],
            'His own rook on g8 and pawns on g7 and h7 take every square. The knight jumps in and it is mate.'),
        tap('Landing square', 'Tap the square where your knight lands to give the smothered mate.', '6rk/6pp/8/6N1/8/8/8/7K w',
            ['f7'], 'A knight on f7 checks h8 and cannot be blocked. That is smothered mate.'),
    ],
    'U010a': [
        tap('Point at the king', 'Tap the black king you must attack to win the game.', 'ST', ['e8'],
            'The whole game points at the king: attack him, leave him no defence, and the game is over.'),
        tap('Two bare kings', 'Two bare kings is a draw. Tap the black king in this position.', 'Ke4 Ke7', ['e7'],
            'A game ends in checkmate, a draw or resignation. Two bare kings is the one draw you know so far.'),
        tap('Resignation', 'Resignation ends the game at once. Tap the black king whose side resigns and loses.', 'Ke4 Ke7', ['e7'],
            'The player who resigns loses at once. You do not need to play on until mate if you resign.'),
    ],
    'U010b': [
        tap('Find the check', 'The black queen g4 checks the white king g1. Tap the checking piece.', '8/8/8/8/6q1/8/8/3Q2K1 w',
            ['g4'], 'Check is an enemy man attacking the king\'s square. The king can never be captured, so a check must be answered.'),
        mov('Defence 1: capture', 'Capture the checking queen: move your queen d1 to g4.', '8/8/8/8/6q1/8/8/3Q2K1 w', 'd1g4',
            'Capture the attacker. It removes the threat and a piece, so look at this defence first.'),
        tap('The checking knight', 'A knight check cannot be blocked. The black knight f3 checks your king e1. Tap the knight.',
            'Ke1 Kh8 nf3', ['f3'], 'There is no square between a knight and the king, so blocking never works against a knight check.'),
        mov('Defence 2: king moves', 'The black rook e8 checks your king e1. Move the king e1 to d1 out of check.',
            'Ke1 Kh8 re8', 'e1d1', 'Move the king to a square that is not in check.'),
        mov('Defence 3: block', 'The black rook e8 checks your king e1. Block the line: move your rook a4 to e4.',
            'Ke1 Kh8 re8 Ra4', 'a4e4', 'Blocking puts a man on the line of the check between the rook and the king.'),
    ],
    'U010c': [
        mov('Prefer capture', 'Prefer capture: the black rook g4 checks your king g1. Take it: move your rook a4 to g4.',
            'Kg1 Kh8 rg4 Ra4', 'a4g4', 'Capture removes the threat and a piece. Look at it first.'),
        mov('Then escape', 'Prefer escape: the black rook e8 checks your king e1. Move the king e1 to d1.', 'Ke1 Kh8 re8', 'e1d1',
            'No method is best in the abstract, but prefer capture, then escape.'),
        tap('Bad block', 'A queen block that gets captured is worse than a king step. Tap the checking rook that would take the blocker.',
            'Ke1 Kh8 re8', ['e8'], 'Blocking most often loses material: you put a piece on the line of the strongest attacker.'),
    ],
    'U010d': [
        mov('Give mate', 'Black king g8 is boxed in by his pawns f7, g7, h7. Give mate: move your rook d1 to d8.',
            '6k1/5ppp/8/8/8/8/8/3RK3 w', 'd1d8',
            'Check with no defence: the king cannot capture, block or step anywhere safe. Three noes = mate.'),
        tap('Mate square', 'Tap the square where the rook lands to give the checkmate.', '6k1/5ppp/8/8/8/8/8/3RK3 w', ['d8'],
            'The rook on d8 checks along the 8th rank. No capture, no block, no king step: mate.'),
        tap('Boxed king', 'Tap the black king that is boxed in by his own pawns.', '6k1/5ppp/8/8/8/8/8/3RK3 w', ['g8'],
            'His own pawns on f7, g7 and h7 take the escape squares. That is why the check is mate.'),
        tap('Checkmated king', 'White queen g7 checks the black king h8. His own pawns take his squares and the white king guards the queen. Tap the checkmated king.',
            '7k/6Q1/5K2/8/8/8/8/8 b', ['h8'],
            'Three noes = mate: no capture, no block, no safe king step. Otherwise it is only a check.'),
    ],
    'U010e': [
        mov('Useful check = mate', 'Black king g8 is boxed in by his own pawns. Give checkmate: move your rook d1 to d8.',
            '6k1/5ppp/8/8/8/8/8/3RK3 w', 'd1d8',
            'Count his escapes before the material. With his own pawns in the way, the check is mate.'),
        tap('Just a check', 'White queen a4 gives check to the black king e8 on an open board. Tap any square the king can escape to.',
            'Ke1 Qa4 ke8', ['d8', 'f8', 'e7', 'f7'],
            'A queen check on an open board is usually just a check. Count his king\'s escapes before you cheer.'),
    ],
    'U011a': [
        mov('Kingside', 'Castle kingside: move the king e1 two squares to g1.', 'Ke1 Rh1 Pf2 Pg2 Ph2 Ke8', 'e1g1',
            'The king goes two squares toward the h-rook (g1) and the rook jumps to f1.'),
        mov('Queenside', 'Castle queenside: move the king e1 two squares to c1.', 'Ke1 Ra1 Pa2 Pb2 Pc2 Ke8', 'e1c1',
            'The king goes to c1 and the a-rook jumps to d1. Castling is the only move with two men in one turn.'),
        tap('The jumping rook', 'When you castle kingside, tap the square where the h1 rook lands.', 'Ke1 Rh1 Pf2 Pg2 Ph2 Ke8',
            ['f1'], 'The rook jumps over the king to f1.'),
    ],
    'U011b': [
        mov('Touch the king first', 'On a real board, first say "castling", then touch the king. Castle kingside: move e1 to g1.',
            'Ke1 Rh1 Pf2 Pg2 Ph2 Ke8', 'e1g1',
            'Say that you are castling, touch the king first, move it two squares and let go. Then put the rook beside it.'),
        tap('Touch rule', 'Touching the rook first counts as a rook move. Tap the piece you must touch first to castle.',
            'Ke1 Rh1 Pf2 Pg2 Ph2 Ke8', ['e1'],
            'Touch the king first. Moving the rook first counts as a rook move, not castling.'),
        mov('Queenside on the board', 'Castle queenside: touch the king first and move it e1 to c1.', 'Ke1 Ra1 Pa2 Pb2 Pc2 Ke8',
            'e1c1', 'Then put the rook beside the king on d1.'),
    ],
    'U011c': [
        mov('Two jobs in one move', 'Castle kingside: move the king e1 to g1.', 'Ke1 Rh1 Pf2 Pg2 Ph2 Ke8', 'e1g1',
            'The king goes behind an unbroken pawn wall, and the rook leaves the corner for the central files.'),
        tap('Rook lands', 'After kingside castling the rook lands on f1. Tap f1.', 'Ke1 Rh1 Pf2 Pg2 Ph2 Ke8', ['f1'],
            'The rook develops and defends at once from f1.'),
        tap('Castle early', 'Try to castle before move ten. Tap the white king\'s starting square.', 'ST', ['e1'],
            'Castle early: the king is safe and the rook joins the game.'),
    ],
    'U011d': [
        tap('Condition 1: king home', 'Tap the white king that still has its castling right.', '4k3/8/8/8/8/8/8/4K2R w', ['e1'],
            'The king has not moved: the right is there.'),
        tap('Condition 2: rook home', 'Tap the white rook that still has its castling right.', '4k3/8/8/8/8/8/8/4K2R w', ['h1'],
            'That rook has not moved either. Both must stay home for kingside castling.'),
        tap('Condition 3: empty', 'A white knight on g1 blocks the way. Tap the piece that stops kingside castling.',
            '4k3/8/8/8/8/8/8/4KN1R w', ['g1'],
            'Every square between king and rook must be empty: f1 and g1 here.'),
        tap('Condition 4: not in check', 'A black rook on e8 checks the white king e1. Tap the checking rook.',
            'k3r3/8/8/8/8/8/8/4K2R w', ['e8'], 'The king is not in check. Castling cannot answer a check.'),
        tap('Condition 5: transit square', 'A black rook f8 attacks f1, the square the king crosses. Tap the rook that stops castling.',
            '2k2r2/8/8/8/8/8/8/4K2R w', ['f8'],
            'The king may not pass through or land on an attacked square. Only the king\'s squares count: the rook may cross an attacked square.'),
        tapset('King path', 'With an empty kingside and no attacks, tap the two squares the king crosses and lands on when castling.',
               '4k3/8/8/8/8/8/5PPP/4K2R w', ['f1', 'g1'],
               'The king crosses f1 and lands on g1. The rook jumps from h1 to f1.'),
    ],
    'U011e': [
        mov('King moves', 'The king moves e1 to f1. Move it.', 'Ke1 Rh1 Pf2 Pg2 Ph2 Ke8', 'e1f1',
            'The right to castle is gone for good once the king moves, even if it comes back.'),
        mov('Rook moves', 'The rook moves h1 to g1. Move it.', 'Ke1 Rh1 Pf2 Pg2 Ph2 Ke8', 'h1g1',
            'That rook has moved: the right to castle on that side is gone for good, even if it comes back.'),
        tap('Cannot answer check', 'The black rook e8 checks your king e1. Tap the piece that gives the check.',
            'k3r3/8/8/8/8/8/8/4K2R w', ['e8'], 'Deal with the check first. Castling cannot answer a check, and a king move loses the right.'),
    ],
    'U011f': [
        mov('Kingside choice', 'The h-rook\'s file will matter. Castle kingside: move the king e1 to g1.',
            'Ke1 Rh1 Pf2 Pg2 Ph2 Ke8', 'e1g1', 'Kingside: the king shelters behind g2 and h2 and the rook lands on f1.'),
        mov('Queenside choice', 'You want the rook on d1. Castle queenside: move the king e1 to c1.', 'Ke1 Ra1 Pa2 Pb2 Pc2 Ke8',
            'e1c1', 'Queenside puts the rook on d1 and the king out of the centre on the other wing.'),
        tap('Rook on d1', 'After queenside castling the rook lands on d1. Tap d1.', 'Ke1 Ra1 Pa2 Pb2 Pc2 Ke8', ['d1'],
            'Castle for the position, not by habit: queenside gives you the rook on d1.'),
    ],
    'U012a': [
        tap('Stalemate', 'Black to move: not in check and no legal move. Tap the black king that has no move.',
            'k7/2K5/1Q6/8/8/8/8/8 b', ['a8'],
            'Stalemate = the player to move has no legal move at all and is not in check. It is a draw.'),
        tap('Pawn can still step', 'Black to move: a black pawn on a2 can still step. Tap that pawn.', 'k7/2K5/1Q6/8/8/8/p7/8 b',
            ['a2'], 'A single pawn that can still step means there is no stalemate.'),
        tap('Pawn cannot move', 'A white pawn a3 wants a4, but the black king a4 covers it. Tap the square the pawn cannot move to.',
            '8/8/8/8/k7/P7/8/7K w', ['a4'],
            'A pawn that cannot move does not help: a pawn on a3 with a4 covered still gives zero moves.'),
    ],
    'U012b': [
        tap('Mate', 'Black to move: in check with no defence. Tap the white queen g7 that gives checkmate.',
            '7k/6Q1/6K1/8/8/8/8/8 b', ['g7'], 'In check with no defence = checkmate, a win.'),
        tap('Stalemate', 'Black to move: not in check but no legal move. Tap the black king h8.', '7k/5Q2/6K1/8/8/8/8/8 b',
            ['h8'], 'Not in check with no legal move = stalemate, a draw.'),
        mov('One test, mate', 'Give mate: move the white rook a1 to a8. Black king h8 is boxed in by his own pawns g7 and h7.',
            'Ra1 Kh1 pg7 ph7 kh8', 'a1a8', 'In check with no defence = checkmate. Test every check in order: capture, block, king step.'),
    ],
    'U012c': [
        tap('One square left', 'Black king a8, white king c6 and queen b1. Tap the one square you leave the black king.',
            'k7/8/2K5/8/8/8/8/1Q6 w', ['a7'],
            'The winning side\'s job: always leave the enemy king one square.'),
        tapset('Do not stalemate', 'Black king a8. Tap every square next to him that you must not take without giving check.',
               'k7/8/1QK5/8/8/8/8/8 w', ['b8', 'a7', 'b7'],
               'King and queen against a bare king is a sure win. The only way to throw it away is to take the last square without giving check.'),
        mov('Spare tempo', 'Keep a spare tempo. Move the unused pawn a2 to a3.', 'k7/8/2K5/8/8/8/P7/1Q6 w', 'a2a3',
            'A pawn not yet pushed turns "almost mate" into mate.'),
        tap('Mirror trap', 'The queen on b7 looks like mate, but the black king a8 takes it. Tap the square the king takes it on.',
            'k7/1Q6/8/8/8/8/8/4K3 w', ['b7'],
            'Qb7?? is captured by Kxb7. A promotion or queen move that looks like mate may simply hang the piece.'),
    ],
    'U012d': [
        tap('Stay in the corner', 'A lone black king. Tap the corner square where he should stay.', 'k7/8/2K5/8/8/8/8/1Q6 b',
            ['a8'], 'Stay in the corner, take every square you are given, and never resign before mate is on the board.'),
        tap('Saved by stalemate', 'Black to move has no legal move and is not in check. Tap the black king who saved a draw.',
            'k7/2K5/1Q6/8/8/8/8/8 b', ['a8'],
            'A lone king can still draw by stalemate. Resigning with only a king throws away a result.'),
    ],
}
