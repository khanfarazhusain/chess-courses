"""Basics of Chess - Lesson 6: Major, Minor, Long-Range and Short-Range Pieces."""
from basics_common import *

WPOS = 'Ra1 Nb1 Bc1 Qd1 Ke1 Bf1 Ng1 Rh1 Pa2 Pb2 Pc2 Pd2 Pe2 Pf2 Pg2 Ph2 ra8 nb8 bc8 qd8 ke8 bf8 ng8 rh8 pa7 pb7 pc7 pd7 pe7 pf7 pg7 ph7'

MAJ_W, MAJ_B = ['d1', 'a1', 'h1'], ['d8', 'a8', 'h8']
MIN_W, MIN_B = ['c1', 'f1', 'b1', 'g1'], ['c8', 'f8', 'b8', 'g8']
MAJ_A, MAJ_ANIM = callout([('Queen', 'd1 d8', [wa('d1'), ba('d8')]),
                           ('Rooks', 'a1 h1 a8 h8', [wa('a1'), wa('h1'), ba('a8'), ba('h8')]),
                           ('Major pieces: queen and rooks', ' '.join(MAJ_W + MAJ_B), [wa(q) for q in MAJ_W] + [ba(q) for q in MAJ_B])], 1600)
MIN_A, MIN_ANIM = callout([('Bishops', 'c1 f1 c8 f8', [wa('c1'), wa('f1'), ba('c8'), ba('f8')]),
                           ('Knights', 'b1 g1 b8 g8', [wa('b1'), wa('g1'), ba('b8'), ba('g8')]),
                           ('Minor pieces: bishops and knights', ' '.join(MIN_W + MIN_B), [wa(q) for q in MIN_W] + [ba(q) for q in MIN_B])], 1600)
PAWN_A, PAWN_ANIM = callout([('White pawns', ' '.join(WP), [wa(q) for q in WP]),
                             ('Black pawns', ' '.join(BP), [ba(q) for q in BP]),
                             ('Pawns are pawns, not pieces', PAWN_SQ, [])], 1600)

LESSON = {
    'id': 'B06',
    'title': 'Major Pieces, Minor Pieces, Long-Range and Short-Range Pieces',
    'sec': 'Piece groups',
    'pts': [
        lines("Men on the board",
              "- Each side starts with 16 men: 1 king, 1 queen, 2 rooks, 2 bishops, 2 knights and 8 pawns.",
              "- In chess words, \"piece\" usually means a non-pawn: king, queen, rook, bishop or knight.",
              "- Pawns are called pawns, not pieces, when we compare piece types."),
        lines("Major pieces",
              "- The major pieces are the queen and the two rooks.",
              "- They are called major because they are worth more (queen 9, rook 5) and have long range.",
              "- They do the heavy work: attacking the king, controlling open files and ranks, and giving mate with the king."),
        lines("Minor pieces",
              "- The minor pieces are the two bishops and the two knights.",
              "- They are called minor because they are worth less (3 each) and cannot force mate alone with their king.",
              "- They develop fast and work well with pawns; bishops are long range, knights are short range."),
        lines("Long-range pieces (sliding pieces)",
              "- Queen, rook and bishop are long-range pieces.",
              "- They can move any number of squares in one move if the path is clear.",
              "- They are blocked by the first piece on their line."),
        lines("Short-range pieces",
              "- Knight, king and pawn are short-range men.",
              "- The knight jumps a fixed L-shape, at most two squares each way.",
              "- The king moves one square; a pawn moves one or two.",
              "- Short range does not mean weak: a knight fork can win a queen."),
        lines("Why the groups matter",
              "- Major for major (queen for queen, rook for rook) is usually an equal trade.",
              "- A rook for a minor piece (5 for 3) loses about 2 points for the giver.",
              "- Two rooks (10) are about equal to a queen (9); the queen is stronger in open positions, the rooks work well together on open files."),
    ],
    'walk': [
        S("Each side starts with 1 king, 1 queen, 2 rooks, 2 bishops, 2 knights and 8 pawns.", pos='ST', a=PAWN_A, anim=PAWN_ANIM),
        S("Major pieces: the queen and the two rooks.", pos='ST', m=[('good', 'd1 a1 h1 d8 a8 h8')], a=MAJ_A, anim=MAJ_ANIM),
        S("Minor pieces: the two bishops and the two knights.", pos='ST', m=[('good', 'c1 f1 b1 g1 c8 f8 b8 g8')], a=MIN_A, anim=MIN_ANIM),
        S("Long-range pieces are queen, rook and bishop. They slide any distance until a piece blocks them.", pos='Qd4 Ra1 Bc1 ke8',
          m=[('good', 'd4 a1 c1')], a=[('d4', 'd8', 'pick', 'Q'), ('a1', 'a8', 'pick', 'R'), ('c1', 'h6', 'pick', 'B')], anim='arrows'),
        S("Short-range men are the knight and the king. The knight jumps in an L; the king moves one square.",
          pos='Nd4 Ke1 ke8', m=[('good', 'b3 b5 c2 c6 e2 e6 f3 f5 d1 d2 e2 f1 f2')],
          anim=asteps([['Knight d4 reaches 8 L-squares', 'b3 b5 c2 c6 e2 e6 f3 f5'], ['King e1 reaches 5 neighbouring squares', 'd1 d2 e2 f1 f2']], 1700)),
        S("A major piece for a major piece is equal: queen for queen, rook for rook.", pos='Qd1 Ra1 qd8 ra8', m=[('good', 'd1 a1 d8 a8')],
          anim=asteps([['Queens: 9 for 9', 'd1 d8'], ['Rooks: 5 for 5', 'a1 a8']], 1400)),
    ],
    'ex': [
        tapset('White major pieces', 'Tap all three white major pieces in the starting position.', 'ST', ['a1', 'd1', 'h1'], 'Major pieces are the queen and the two rooks.'),
        tapset('White minor pieces', 'Tap all four white minor pieces in the starting position.', 'ST', ['b1', 'c1', 'f1', 'g1'], 'Minor pieces are the two bishops and the two knights.'),
        tapset('All major pieces', 'Tap all six major pieces on the board at the start.', 'ST', ['a1', 'd1', 'h1', 'a8', 'd8', 'h8'], 'Each side has a queen and two rooks as major pieces.'),
        tap('Long-range piece', 'Tap a long-range piece.', 'Ke1 Qd4 Ra1 Bc1 Nf3 ke8', ['d4', 'a1', 'c1'], 'Queen, rook and bishop are long-range pieces.'),
        tap('Short-range piece', 'Tap a short-range piece.', 'Ke1 Qd4 Ra1 Bc1 Nf3 ke8', ['f3', 'e1'], 'Knight, king and pawn are short-range men.'),
        mov('Knight fork', 'Move the knight g4 to e5 to fork the king d7 and rook f7.', 'Ke1 Ng4 kd7 rf7', 'g4e5', 'A knight on e5 attacks d7 and f7 at once.'),
        tap('What are pawns?', 'Tap the pawn that is not counted as a piece in the piece groups.', 'ST', rank(2) + rank(7), 'Pawns are called pawns, not pieces, in the major and minor piece groups.'),
    ],
    'quiz': [
        T('Which pieces are the major pieces?', 'Queen and rooks', ['Bishops and knights', 'Queen and bishops', 'Rooks and knights'], 'Queen (9) and rooks (5) are the major pieces.'),
        T('Which pieces are the minor pieces?', 'Bishops and knights', ['Queen and rooks', 'Rooks and bishops', 'Knights and pawns'], 'Bishops and knights (3 each) are the minor pieces.'),
        T('Why are they called major and minor?', 'Major pieces are worth more and have more power; minor pieces are worth less', ['Major pieces are taller', 'Minor pieces cannot capture', 'Major pieces start on the board, minor pieces do not'], 'Major pieces are worth more (9 and 5) and do the heavy work; minor pieces are worth 3.'),
        T('Which of these is a long-range piece?', 'Bishop', ['Knight', 'King', 'Pawn'], 'Bishop, rook and queen slide along lines; knight, king and pawn are short range.'),
        T('Which of these is a short-range piece?', 'Knight', ['Rook', 'Bishop', 'Queen'], 'The knight is short range: it jumps an L and is blocked by nothing.'),
        T('A rook for a minor piece is worth about...', '2 points for the giver (5 for 3)', ['0, it is equal', '4 points for the giver', 'The minor is worth more'], 'Rook 5 for minor 3 loses about 2 points.'),
    ],
}
