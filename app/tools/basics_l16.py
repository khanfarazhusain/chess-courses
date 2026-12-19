"""Basics of Chess - Lesson 16: Morphy vs Meek (1857), move by move."""
import chess
from basics_common import *

# (SAN, phase, logic behind the move)
GAME = [
    ('e4', 'Opening', 'White takes the centre with a pawn and opens lines for the queen and the f1 bishop.'),
    ('e5', 'Opening', 'Black copies White: he claims the centre and opens lines for his own pieces.'),
    ('Nf3', 'Opening', 'Develops a knight and attacks the e5 pawn; also prepares castling.'),
    ('Nc6', 'Opening', 'Develops a knight and defends the e5 pawn.'),
    ('Bc4', 'Opening', 'Develops the bishop to an active diagonal and aims at f7, the weak point.'),
    ('Bc5', 'Opening', 'Black copies White: he develops the bishop and aims at the f2 square.'),
    ('b4', 'Opening', 'The Evans Gambit: White offers the b-pawn to gain time and build a big centre with c3 and d4.'),
    ('Bxb4', 'Opening', 'Black accepts the pawn, but the bishop leaves the centre and White gets time to build it.'),
    ('c3', 'Opening', 'Attacks the bishop b4 with a pawn and prepares d4: the pawn buys centre space and time.'),
    ('Ba5', 'Opening', 'The bishop retreats to a5 and keeps an eye on the centre; White will castle next.'),
    ('O-O', 'Opening', 'White castles early: the king is safe on g1 and the rook f1 is ready. This is the opening takeaway.'),
    ('Nf6', 'Opening', 'Black develops his knight and attacks the e4 pawn.'),
    ('d4', 'Opening', 'White builds the big pawn centre d4+e4: the goal of the gambit is complete.'),
    ('Nxe4', 'Opening', 'Black grabs the e4 pawn, but his knight is far from home while White is fully developed.'),
    ('Ba3', 'Middlegame', 'Develops the last bishop on the long diagonal and aims at the e7 pawn and the f8 square.'),
    ('d6', 'Middlegame', 'Defends the e5 pawn and opens the c8 bishop, but the bishop a3 now looks at d6.'),
    ('d5', 'Middlegame', 'Pushes the pawn past the knight c6; it attacks the knight and takes space.'),
    ('Nxc3', 'Middlegame', 'The knight e4 takes the c3 pawn: it removes the pawn that supports the d4 centre.'),
    ('Nxc3', 'Middlegame', 'White recaptures with the b1 knight and keeps the material level.'),
    ('Bxc3', 'Middlegame', 'Trades bishop for knight: Black gives up his active bishop to damage the white pawns.'),
    ('Rc1', 'Middlegame', 'The rook a1 comes to the open c-file and attacks the bishop c3.'),
    ('Bb4', 'Middlegame', 'The bishop retreats to b4, where it stays active for one more move.'),
    ('Bxb4', 'Middlegame', 'White trades bishops: the black bishop leaves the board, so Black has no active minor piece.'),
    ('Nxb4', 'Middlegame', 'The knight c6 takes the bishop on b4; now it stands on b4, where a check will hit it.'),
    ('Qa4+', 'Middlegame', 'Key moment: a double attack. The queen gives check on the king e8 and attacks the knight b4.'),
    ('Nc6', 'Middlegame', 'The knight b4 goes back to c6, blocks the check and saves itself, but a white pawn waits on d5.'),
    ('dxc6', 'Middlegame', 'The pawn d5 takes the knight c6: White wins a piece, and the pawn c6 sits deep in Black\'s camp.'),
    ('b6', 'Middlegame', 'Black plays b6 to control c5 and a5 and to clear b7 for the bishop to attack the pawn c6.'),
    ('Rcd1', 'Middlegame', 'The rook c1 goes to the open d-file and attacks the d6 pawn.'),
    ('Qf6', 'Middlegame', 'The queen d8 defends the d6 pawn and keeps the centre covered.'),
    ('Rfe1', 'Middlegame', 'The rook f1 goes to the e-file: both white rooks now stand on open files.'),
    ('a6', 'Middlegame', 'Black plays a6 to support the b5 push and to give the king a flight square.'),
    ('Qa3', 'Middlegame', 'The queen a4 steps to a3 and keeps the attack on the d6 pawn along the a3-d6 diagonal.'),
    ('O-O', 'Middlegame', 'Black castles at last: the king is safer on g8 and the rook h8 comes to f8.'),
    ('Qb3', 'Middlegame', 'The queen b3 attacks the b6 pawn and aims at f7.'),
    ('b5', 'Middlegame', 'The pawn b6 goes to b5 and attacks the bishop c4 with a pawn, but the b6 pawn leaves its post.'),
    ('Bd5', 'Middlegame', 'The bishop c4 steps to d5: an active square, protected by the queen b3, and it eyes f7.'),
    ('Bg4', 'Middlegame', 'The bishop c8 goes to g4 and attacks the rook d1: key moment, White must answer.'),
    ('h3', 'Middlegame', 'The pawn h2 attacks the bishop g4 with a pawn and gives the king a flight square.'),
    ('Be6', 'Middlegame', 'The bishop g4 goes to e6, attacks the bishop d5 and offers a trade.'),
    ('Re3', 'Middlegame', 'White lifts the rook e1 to e3: the bishop d5 is protected by the queen, and the rook is ready to double on d3.'),
    ('Rae8', 'Middlegame', 'The rook a8 goes to e8 to defend the bishop e6.'),
    ('Nd2', 'Middlegame', 'The knight f3 goes to d2 and heads for the strong square e4.'),
    ('Qh6', 'Middlegame', 'The queen f6 goes to h6 and attacks the rook e3 along the h6-e3 diagonal: key moment.'),
    ('Ne4', 'Middlegame', 'The knight d2 jumps to e4 and attacks the d6 pawn; the rook e3 is safe because the queen b3 defends it.'),
    ('Kh8', 'Middlegame', 'The king g8 steps into the corner h8: he is safe from checks on the g-file, but his own pawns will trap him.'),
    ('Qa3', 'Middlegame', 'The queen b3 returns to a3: both the queen and the knight e4 now attack the d6 pawn.'),
    ('f5', 'Middlegame', 'The pawn f7 goes to f5 and attacks the knight e4 with a pawn.'),
    ('Bxe6', 'Middlegame', 'White takes the bishop e6: a trade that simplifies into an endgame with a strong passed pawn.'),
    ('Rxe6', 'Middlegame', 'The rook e8 recaptures on e6.'),
    ('Nxd6', 'Middlegame', 'The knight e4 takes the d6 pawn: the pawn in front of the c6 passer is gone, and the knight forks the b5 and f5 pawns.'),
    ('Rxd6', 'Middlegame', 'The rook e6 takes the knight d6: Black wins the knight back and opens the d-file.'),
    ('Red3', 'Middlegame', 'The rook e3 goes to d3 and doubles with the rook d1: both rooks attack the rook d6.'),
    ('Rfd8', 'Middlegame', 'The rook f8 goes to d8: Black doubles on the d-file and defends the rook d6.'),
    ('Rxd6', 'Middlegame', 'The rook d3 takes the rook d6: White trades a rook to remove a defender.'),
    ('Rxd6', 'Middlegame', 'The rook d8 recaptures on d6.'),
    ('Rxd6', 'Middlegame', 'The rook d1 takes the rook d6: the last pair of rooks comes off.'),
    ('cxd6', 'Middlegame', 'The pawn c7 takes the rook d6. The c-file is open: the pawn c6 is now a passed pawn, one square from c7!'),
    ('c7', 'Endgame', 'The passed pawn goes to c7, one square from promotion. Black must stop c8=Q.'),
    ('Qe6', 'Endgame', 'The queen h6 returns to e6 and holds the c8 square along the e6-c8 diagonal.'),
    ('Qxd6', 'Endgame', 'The queen a3 takes the d6 pawn: White removes the blocker and frees the pawn c7.'),
    ('Qc8', 'Endgame', 'The queen e6 goes to c8: it stops the promotion and attacks the pawn c7.'),
    ('Qd8+', 'Endgame', 'Key moment: White sacrifices the queen on d8 with check to deflect the black queen from c8.'),
    ('Qxd8', 'Endgame', 'The queen c8 must take on d8: now the pawn c7 can capture the queen on d8.'),
    ('cxd8=Q#', 'Endgame', 'The pawn c7 takes on d8 and promotes to a queen: checkmate! The new queen covers g8, and the pawns g7 and h7 trap the king h8.'),
]

_b = chess.Board()
WALK = []
for _n, (_san, _phase, _why) in enumerate(GAME, 1):
    _mv = _b.parse_san(_san)
    _uci = _mv.uci()
    _frm, _to = _uci[:2], _uci[2:4]
    _cap = _b.is_capture(_mv)
    _side = 'his' if _b.turn == chess.BLACK else 'pick'
    _kind = 'capture' if _cap else _side
    _num = (_n + 1) // 2
    _txt = f"{_num}.{_san}" if _b.turn == chess.WHITE else f"{_num}...{_san}"
    _head = f"{_txt} ({_phase}) - {_why}"
    _fen = ' '.join(_b.fen().split()[:2])
    _promo = chess.piece_symbol(_mv.promotion).lower() if _mv.promotion else None
    _main = [_frm, _to, _kind, _san]
    if _promo:
        _main = [_frm, _to, _kind, _san, None, _promo]
    _arrows = [_main]
    _sqs = [_to]
    if _b.is_castling(_mv):
        # the king arrow alone would leave the rook behind: add the rook move too
        _rank = _to[1]
        _rook_from = ('h' if _to[0] == 'g' else 'a') + _rank
        _rook_to = ('f' if _to[0] == 'g' else 'd') + _rank
        _arrows.append([_rook_from, _rook_to, _side, ''])
        _sqs.append(_rook_to)
    WALK.append({'h': _head, 'fen': _fen, 'm': [['good', ' '.join(_sqs)]], 'a': _arrows,
                 'anim': {'steps': [[_head, ' '.join(_sqs), list(range(len(_arrows))), 'below']], 'ms': 1900}})
    _b.push(_mv)

FINAL_OK = _b.is_checkmate() and 'cxd8=Q#' in GAME[-1][0]
_b = chess.Board()
FENS = []  # FENS[n] = fen after n plies
FENS.append(_b.fen())
for _san, _, _ in GAME:
    _b.push(_b.parse_san(_san))
    FENS.append(_b.fen())


def af(n):
    return FENS[n]


LESSON = {
    'id': 'B16',
    'title': 'A Whole Game Explained: Morphy\'s Pawn Promotion Mate',
    'sec': 'Morphy vs Meek (1857), move by move',
    'pts': [
        lines("About the game",
              "- Paul Morphy (White) played Alexander Meek in New Orleans in 1857.",
              "- It is a model of the basics in this course: centre and development, a tactical middlegame, trades into an endgame, and a passed pawn that promotes to mate.",
              "- Learn the ideas, not just the moves: every move has a purpose."),
        lines("Opening: moves 1-7",
              "- 1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5: both sides take the centre and develop a knight and a bishop. White aims at f7, Black at f2.",
              "- 4.b4 Bxb4 5.c3 Ba5: the Evans Gambit. White offers a pawn to gain time and build a big centre with d4.",
              "- 6.O-O Nf6: White castles early; Black develops his knight and attacks e4.",
              "- 7.d4 Nxe4: White has the big centre; Black grabs the e4 pawn but his knight is far from home while White is ahead in development."),
        lines("Middlegame: moves 8-17",
              "- 8.Ba3 d6 9.d5: White develops the last bishop and pushes the d-pawn past the knight, attacking c6.",
              "- 9...Nxc3 10.Nxc3 Bxc3 11.Rc1 Bb4 12.Bxb4 Nxb4: Black wins pawns, but trades off his active bishop and opens lines for the white rooks.",
              "- 13.Qa4+ Nc6 14.dxc6 b6: a check and an attack on the knight win a piece; the pawn c6 sits deep in Black's camp.",
              "- 15.Rcd1 Qf6 16.Rfe1 a6 17.Qa3 O-O: White puts both rooks on open files; Black castles at last, and the d6 pawn is under attack."),
        lines("Middlegame: moves 18-29",
              "- 18.Qb3 b5 19.Bd5 Bg4 20.h3 Be6: the bishop takes the strong d5 square; Black attacks the rook d1, and h3 answers it and gives the king air.",
              "- 21.Re3 Rae8 22.Nd2 Qh6 23.Ne4 Kh8: the knight jumps to e4 and attacks d6; the king steps into the corner.",
              "- 24.Qa3 f5 25.Bxe6 Rxe6 26.Nxd6 Rxd6: White trades bishops and wins the d6 pawn with a fork; Black must take the knight back.",
              "- 27.Red3 Rfd8 28.Rxd6 Rxd6 29.Rxd6 cxd6: every rook comes off on d6. The black c7 pawn leaves the c-file, so the white c6 pawn is now passed."),
        lines("Endgame: moves 30-33",
              "- 30.c7 Qe6: the passed pawn goes to c7, one square from promotion. Black's queen must watch c8.",
              "- 31.Qxd6 Qc8: White takes the d6 pawn; the black queen holds c8 and attacks the pawn c7.",
              "- 32.Qd8+ Qxd8 33.cxd8=Q#: White sacrifices the queen to deflect the black queen. The pawn captures on d8, promotes and mates; Black's own pawns g7 and h7 trap the king h8."),
        lines("What to learn",
              "- Opening: take the centre, develop knights and bishops, and castle early. Do not grab pawns and fall behind in development, as 7...Nxe4 did.",
              "- Middlegame: look for checks, captures and threats on every move. 13.Qa4+ was a double attack (check plus knight), and White traded pieces when the ending was won.",
              "- Endgame: a passed pawn wins the game. Push it, protect it, and use the key moment (32.Qd8+) to promote with mate."),
    ],
    'walk': WALK,
    'ex': [
        mov('Castle early', 'White to move after 5...Ba5. Castle kingside to make the king safe.', af(10), 'e1g1', 'O-O puts the king on g1 behind its pawns and the rook f1 on an open file; White will build the centre with d4 next.'),
        mov('Find the double attack', 'White to move after 12...Nxb4. Move the queen to a4: a check and an attack on the knight b4 in one move.', af(24), 'd1a4', 'Qa4+ checks the king e8 along the a4-e8 diagonal and attacks the knight b4 at the same time.'),
        mov('Win the knight', 'White to move after 13...Nc6. Take the knight c6 with the pawn d5.', af(26), 'd5c6', 'dxc6 wins a piece, and the pawn on c6 sits deep in Black\'s camp, ready to run to c7 later.'),
        mov('Find the fork', 'White to move after 25...Rxe6. The knight e4 takes the pawn d6 and forks the b5 and f5 pawns.', af(50), 'e4d6', 'Nxd6 removes the pawn in front of the c6 pawn and attacks the pawns b5 and f5.'),
        mov('Promote to mate', 'White to move after 32...Qxd8. Take the queen on d8 with the pawn c7 and promote with check.', af(64), 'c7d8q', 'cxd8=Q#: the new queen covers g8, and Black\'s own pawns g7 and h7 trap the king h8.'),
        tap('King in check', 'Tap the black king that is in check after 13.Qa4+.', af(25), ['e8'], 'The queen a4 checks the king e8 along the a4-b5-c6-d7-e8 diagonal.'),
    ],
    'quiz': [
        T('Who played White in this game?', 'Paul Morphy', ['Alexander Meek', 'Adolf Anderssen', 'Paul Morphy and Alexander Meek as a team'], 'Paul Morphy played White against Alexander Meek in New Orleans in 1857.'),
        T('What is the idea of 4.b4 (the Evans Gambit)?', 'Offer a pawn to gain time and build a big centre with c3 and d4', ['Win the e5 pawn at once', 'Attack the white king', 'Trade queens early'], 'The b-pawn buys time: c3 chases the bishop and d4 builds the pawn centre d4+e4.'),
        T('Why does 13.Qa4+ win a piece?', 'It is a double attack: check on the king e8 and attack on the knight b4', ['It attacks the queen d8', 'It wins the c7 pawn', 'It traps the bishop c5'], 'The check forces a reply, and the knight b4 is attacked by the queen at the same time.'),
        T('What is special about the pawn on c6 after 14.dxc6?', 'It sits deep in Black\'s camp; when the c7 pawn leaves, it becomes a passed pawn one square from promotion', ['It is already promoting', 'It is lost on the next move', 'It blocks the white bishop'], 'The c7 pawn blocks the pawn c6 for now; after 29...cxd6 the c-file is open and the pawn is passed.'),
        T('Why does White play 32.Qd8+?', 'To sacrifice the queen and deflect the black queen from c8, so the pawn c7 can take on d8 and promote', ['To trade queens and draw', 'To defend the pawn c7', 'To attack the rook d8'], 'Qxd8 is forced; then cxd8=Q# promotes and mates.'),
        T('Which move delivered checkmate?', '33.cxd8=Q#', ['32.Qd8+', '30.c7', '29.Rxd6'], 'cxd8=Q# promotes with checkmate.'),
        T('What lesson comes from 7...Nxe4?', 'Do not grab pawns and fall behind in development', ['Always take the e4 pawn', 'Castle only after move ten', 'Trade the queen early'], 'Black wins a pawn but his knight is far from home, and White gets open lines and a big attack.'),
    ],
}
assert FINAL_OK, 'the Morphy-Meek game must end in checkmate by promotion on d8'
