"""Basics of Chess - Lesson 13: The Opening Phase."""
from basics_common import *

# Realistic opening position used for the piece safety slides (bishop c4 attacked by knight b6)
OPEN = 'Kg1 Rf1 Qd1 Nf3 Nc3 Bc4 Bc1 Pa2 Pb2 Pc2 Pd4 Pe4 Pf2 Pg2 Ph2 ke8 qd8 ra8 rh8 bf8 bc8 nb6 nf6 pa7 pb7 pc7 pd6 pe5 pf7 pg7 ph7'
# Both sides castled with developed pieces (king safety slide)
BOTH = 'Kg1 Rf1 Qd1 Nf3 Nc3 Bc4 Bc1 Pa2 Pb2 Pc2 Pd4 Pe4 Pf2 Pg2 Ph2 kg8 rf8 qd8 ra8 bf8 bc8 nf6 nc6 pa7 pb7 pc7 pd6 pe5 pf7 pg7 ph7'
# Opening plan: White has developed Nf3, Nc3 and Bc4, ready to castle
CASTLE = 'Ke1 Rh1 Qd1 Nf3 Nc3 Bc4 Bc1 Pa2 Pb2 Pc2 Pd4 Pe4 Pf2 Pg2 Ph2 ke8 qd8 ra8 rh8 bf8 bc8 nf6 ng8 pa7 pb7 pc7 pd7 pe5 pf7 pg7 ph7'
# Opening position with the bishop still on f1 (bishop development task)
DEV_B = CASTLE.replace('Bc4 Bc1', 'Bf1 Bc1')
# Opening position with doubled white pawns a2 and a3
DOUBLE = OPEN.replace('Pb2 ', 'Pa3 ')
# Development race: White has developed four pieces and castled, Black is still on the starting squares
RACE = 'Kg1 Rf1 Qd1 Nf3 Nc3 Bc4 Bc1 Pa2 Pb2 Pc2 Pd4 Pe4 Pf2 Pg2 Ph2 ke8 qd8 ra8 rh8 bf8 bc8 ng8 nb8 pa7 pb7 pc7 pd7 pe7 pf7 pg7 ph7'
# All four minor pieces developed (Nf3, Nc3, Bc4, Bg5), king not castled yet
MINOR = 'Ke1 Ra1 Rh1 Qd1 Nf3 Nc3 Bc4 Bg5 Pa2 Pb2 Pc2 Pd4 Pe4 Pf2 Pg2 Ph2 ke8 ra8 rh8 qd8 bf8 bc8 nf6 nc6 pa7 pb7 pc7 pd6 pe5 pf7 pg7 ph7'
# Opening complete: both sides castled and the rooks a1 and f1 are connected (back rank cleared)
ROOKS = 'Kg1 Ra1 Rf1 Qe2 Nc3 Nf3 Bc4 Bg5 Pa2 Pb2 Pc2 Pd4 Pe4 Pf2 Pg2 Ph2 kg8 ra8 rf8 qe7 nc6 nf6 bc5 bd7 pa7 pb7 pc7 pd6 pe5 pf7 pg7 ph7'
# Same opening with the queen still on d1 (queen to the second rank slide)
QUEEN2 = ROOKS.replace('Qe2', 'Qd1')
# Pawn capture choice: c4 can take the knight d5 (toward the centre) or the pawn b5 (away)
CPOS = 'Kg1 Ra1 Rf1 Qe2 Nf3 Nc3 Bc4 Be3 Pa2 Pb2 Pc4 Pd3 Pe4 Pf2 Pg2 Ph2 kg8 ra8 rf8 qd8 nc6 nd5 bc8 bc5 pa7 pb5 pc7 pd6 pe5 pf7 pg7 ph7'

LESSON = {
    'id': 'B13',
    'title': 'The Opening: Centre, Development, Piece Safety and King Safety',
    'sec': '',
    'pts': [
        lines("The goals of the opening",
              "- Fight for the centre with pawns and pieces.",
              "- Develop your minor pieces (knights and bishops) to active squares.",
              "- Castle early to make your king safe.",
              "- Connect your rooks by clearing the back rank.",
              "- Avoid moving the same piece twice.",
              "- Do not send the queen out early for a pawn. On b2 or b7 she is far from home: his pieces come out and hit her, and you lose moves."),
        lines("Control the centre",
              "- Put a pawn in the centre: e4 or d4 for White; e5 or d5 for Black.",
              "- Support it with another pawn or piece.",
              "- Develop knights toward the centre (Nc3, Nf3) and bishops to active diagonals.",
              "- A piece in the centre controls more squares and is harder to chase."),
        lines("Win the development race",
              "- Each move should develop a new piece or make your king safe.",
              "- Aim to have both knights, both bishops, your king castled, and your rooks connected by about move 8-10.",
              "- Time (a tempo) is precious: do not waste moves on unnecessary pawn pushes or queen moves.",
              "- Count how many pieces each side has developed and try to be ahead."),
        lines("Piece safety while developing",
              "- Every piece and pawn should be protected: at least as many defenders as attackers.",
              "- Before you move, check which of your pieces or pawns are attacked and undefended.",
              "- Do not leave a piece hanging: if the opponent can take it for free, they will.",
              "- If you attack something, make sure your attacking piece is safe too."),
        lines("Knights before bishops",
              "- Usually develop knights first (Nf3/Nc3 or Nf6/Nc6).",
              "- Knights are short-range and need good central squares early.",
              "- Bishops can wait: the pawn structure and centre will show which diagonal is best for them.",
              "- It is a guideline, not a law: if a bishop has a clear strong diagonal, it can go first."),
        lines("Castle early and keep the king safe",
              "- Develop the pieces between king and rook quickly, then castle.",
              "- Do not move the pawns in front of your castled king (f, g, h) without a real reason: they are the shield.",
              "- Keep a defender near your king and watch attacks on f7/f2 and g7/g2.",
              "- If the centre opens, castle before starting an attack."),
        lines("Pawn structure basics",
              "- Do: keep pawns connected and supporting each other; control the centre; avoid unnecessary pawn moves.",
              "- Avoid doubled pawns (two pawns on the same file), isolated pawns (no friendly pawn on the next file), backward pawns (left behind and hard to defend), and holes (squares in front of pawns that no pawn can defend).",
              "- Do not push the pawns in front of your castled king.",
              "- A pawn move cannot be taken back, so ask what it weakens before you push.",
              "- If you want to capture any piece or pawn with your pawn, choose the pawn that moves toward the centre while taking."),
        lines("A model opening start",
              "- 1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6 4.O-O: White takes the centre, develops a knight and bishop, and castles.",
              "- Black answers by developing two knights, fighting for the centre.",
              "- Every move has a purpose: centre, development, king safety."),
        """takeaway:
The opening has one job: finish your development safely before your opponent does.

1- What to do in the opening, step by step
Step 1: take or control the centre (d4, e4, d5, e5)
- Occupy it with pawns (e4, d4) or control it with pieces.
- Ask: which central squares do I hold, and can my pawn there be defended?
- Ask: what does my opponent attack in the centre now?
Step 2: develop the knights
- Bring them toward the centre, usually f3 and c3 (f6 and c6 for Black).
- Ask: does this square help the centre, and is the knight safe there?
Step 3: develop the bishops
- Choose an open, active diagonal; do not lock a bishop behind your own pawns.
- Ask: what does the bishop look at, and can it be chased away with gain of time?
Step 4: make the king safe and join the rooks
- Castle, then clear the back rank (the queen steps to the second rank) so the rooks are connected.
- Ask: is it safe to castle on that side?
Repeat the basic questions before every move until the opening is complete.

2- Basic questions before every move
1. Can my king castle? If yes, which side is safer: where are my pawns intact and the enemy pieces few?
2. Is any of my pieces or pawns attacked or loose? Protect it, move it, or make a bigger threat.
3. Can I stop the opponent from castling? Keep their king busy and keep it in the centre.
4. Am I behind in development? Count my developed pieces and theirs; if behind, develop before attacking.
5. Am I moving the same piece twice? Do it only for a clear reason: to win material, answer a threat or gain time.

3- What the opening should achieve (checklist)
1. Finish the opening before your opponent does.
2. Control the centre with pawns or pieces.
3. Develop all minor pieces (both knights and both bishops).
4. Castle: the king is safe.
5. Keep the queen safe, usually on the second rank.
6. Connect the rooks.
7. Keep the pawns connected and avoid doubled pawns where you can.
8. Keep every piece and pawn protected.
9. When a pawn can capture two ways, usually capture toward the centre.
10. Try to stop the opponent's king from castling, without neglecting your own development.

These are guides: a concrete tactic always comes first.""",
    ],
    'walk': [
        S("Opening goal 1: take the centre with pawns. White e2-e4 and d2-d4 fight for the central squares.", pos='ST',
          m=[('good', 'e4 d4')], a=[('e2', 'e4', 'pick', 'e4'), ('d2', 'd4', 'pick', 'd4')], anim='arrows'),
        S("Develop knights toward the centre: Ng1-f3 and Nb1-c3 control d4, e5 and other central squares.", pos='ST',
          m=[('good', 'f3 c3')], a=[('g1', 'f3', 'jump', 'Nf3'), ('b1', 'c3', 'jump', 'Nc3')],
          anim=asteps([['Knight g1 to f3', 'f3', [0], 'below'], ['Knight b1 to c3', 'c3', [1], 'below', None, 'reset']], 1600)),
        S("Then develop bishops to active diagonals: Bf1-c4 aims at f7, Bc1-f4 or g5 aims at the centre.", pos='ST',
          m=[('good', 'c4 f4')], a=[('f1', 'c4', 'pick', 'Bc4'), ('c1', 'f4', 'pick', 'Bf4')],
          anim=asteps([['Bishop f1 to c4', 'c4', [0], 'below'], ['Bishop c1 to f4', 'f4', [1], 'below', None, 'reset']], 1600)),
        S("After the centre, develop all your minor pieces: both knights (Nf3, Nc3) and both bishops (Bc4, Bg5) go to active squares before you start moving rooks or the queen.", pos=MINOR,
          m=[('good', 'f3 c3 c4 g5')], anim=am("All four minor pieces are developed", 'f3 c3 c4 g5', 'mid', 1700)),
        S("Castle early: after developing knight and bishop, O-O puts the king on g1 behind its pawns.", pos=CASTLE,
          m=[('good', 'g1 f1')], a=[('e1', 'g1', 'pick', 'O-O'), ('h1', 'f1', 'pick', 'Rf1')],
          anim=asteps([['King e1 to g1', 'e1 g1', [0]], ['Rook h1 to f1', 'h1 f1', [1]]], 1500)),
        S("Do not bring the queen out early. The white queen stays home while the minor pieces develop.", pos='ST',
          m=[('good', 'd1')], lab=[('d1', 'stay home')], anim=am("Queen stays home during development", 'd1')),
        S("Piece safety in the opening: the bishop c4 is loose. The black knight b6 attacks it and no white piece defends it.", pos=OPEN,
          m=[('bad', 'c4')], a=[('b6', 'c4', 'jump', 'attacks')], anim=am("Loose bishop c4: attacked and undefended", 'c4 b6', 'mid', 1600)),
        S("Add a defender: pawn b2 moves to b3 and protects the bishop c4. Every piece and pawn should be defended.", pos=OPEN.replace('Pb2', 'Pb3'),
          m=[('good', 'c4 b3')], a=[('b3', 'c4', 'out', 'defends')], anim=am("Pawn b3 defends the bishop c4", 'b3 c4', 'mid', 1600)),
        S("Castled king safety: keep the pawn shield f2, g2, h2 in front of the king g1.", pos=BOTH,
          m=[('good', 'f2 g2 h2')], anim=am("Pawns f2, g2, h2 are the king's shield", 'f2 g2 h2', 'area', 1600)),
        S("Pawn structure to avoid: doubled pawns on a2 and a3. Two pawns on the same file block each other and are hard to defend.", pos=DOUBLE,
          m=[('bad', 'a2 a3')], anim=am("Doubled pawns: two pawns on the same file", 'a2 a3', 'mid', 1600)),
        S("Good pawns are connected: d4 and e4 stand side by side and control the centre.", pos=OPEN,
          m=[('good', 'd4 e4')], anim=am("Connected pawns d4 and e4 control the centre", 'd4 e4', 'mid', 1600)),
        S("If you must capture with a pawn, capture toward the centre: c4xd5 takes the knight and puts the pawn on the central d-file. c4xb5 takes the pawn and moves away from the centre.", pos=CPOS,
          m=[('good', 'd5'), ('bad', 'b5')], a=[('c4', 'd5', 'capture', 'cxd5'), ('c4', 'b5', 'capture', 'cxb5')],
          anim=asteps([['c4xd5: the pawn moves toward the centre (good)', 'd5', [0], 'mid'], ['c4xb5: the pawn moves away from the centre (bad)', 'b5', [1], 'mid', None, 'reset']], 1900)),
        S("Development race: count developed pieces. White has Nf3, Nc3, Bc4, and a castled king; Black is still underdeveloped.", pos=RACE,
          m=[('good', 'f3 c3 c4 g1')], anim=am("White is ahead in development: 4 pieces active", 'f3 c3 c4 g1', 'mid', 1700)),
        S("Bring the queen to the second rank with safety: Qd1-e2 puts her behind the pawns, defended by the knight c3. Do not bring her out into the battlefield now.", pos=QUEEN2,
          m=[('good', 'e2')], a=[('d1', 'e2', 'pick', 'Qe2')],
          anim=asteps([['Queen d1 to e2: safe behind the pawns and defended by Nc3', 'e2', [0], 'mid']], 1700)),
        S("Then connect your rooks: move the queen and bishops off the back rank so the rooks a1 and f1 protect each other along the first rank.", pos=ROOKS,
          m=[('good', 'a1 b1 c1 d1 e1 f1')], anim=am("Back rank cleared: rooks a1 and f1 are connected", 'a1 b1 c1 d1 e1 f1', 'area', 1700)),
        S("That is how the opening phase ends: centre taken, all minor pieces developed, king castled and rooks connected. From here the middlegame begins.", pos=ROOKS,
          m=[('good', 'd4 e4 a1 f1')], anim=am("Opening complete: centre, minor pieces, safe king, connected rooks", 'd4 e4 a1 f1', 'area', 1800)),
        {'h': 'Takeaway'},
    ],
    'ex': [
        mov('Take the centre', 'Play the centre pawn move e2 to e4.', 'ST', 'e2e4', 'A centre pawn takes space and opens lines.'),
        mov('Develop a knight', 'Develop the knight g1 to f3.', 'ST', 'g1f3', 'Nf3 attacks e5 and prepares castling.'),
        mov('Develop a bishop', 'Develop the bishop f1 to c4, aiming at f7.', DEV_B, 'f1c4', 'Bc4 is an active square on a long diagonal.'),
        mov('Castle early', 'Castle kingside: move the king e1 to g1.', fen(CASTLE) + ' w K - 0 1', 'e1g1', 'King safety and rook development in one move.'),
        tap('Loose piece', 'Tap the undefended white piece that Black can take.', OPEN, ['c4'], 'The bishop c4 has no defender.'),
        tap('Defended piece', 'The pawn b3 now defends the bishop c4. Tap the defender.', OPEN.replace('Pb2', 'Pb3'), ['b3'], 'Pawn b3 protects the bishop c4.'),
        tapset('Doubled pawns', 'Tap the two doubled white pawns.', DOUBLE, ['a2', 'a3'], 'Two pawns on the same file are doubled.'),
        tapset('Connected pawns', 'Tap the two connected white pawns that support each other.', OPEN, ['d4', 'e4'], 'Pawns on neighbouring files that protect each other are connected.'),
    ],
    'quiz': [
        T('What should you do in the opening?', 'Develop pieces, control the centre, castle', ['Move the queen out as fast as possible', 'Push every pawn', 'Start an attack with the king'], 'Opening goals: centre, development, king safety.'),
        T('Why develop knights before bishops?', 'Knights need good central squares early; bishops can wait for the pawn structure', ['Knights are worth more', 'Bishops cannot move in the opening', 'Knights must always move first by rule'], 'It is a guideline: knights are short range and need direction; bishops can choose a diagonal later.'),
        T('What does "piece safety" mean during development?', 'Every piece and pawn should be protected', ['Every piece must attack something', 'The queen must be safe on d1', 'Only the king matters'], 'Do not leave pieces or pawns undefended where they can be taken for free.'),
        T('Which pawn structure is usually bad?', 'Isolated pawn', ['Connected pawns', 'A pawn chain', 'Pawns supporting the centre'], 'Isolated, doubled and backward pawns are weaknesses.'),
        T('What should you do with the pawns in front of your castled king?', 'Keep them as a shield and do not push them without a reason', ['Push all three as fast as possible', 'Trade them for the enemy pawns at once', 'Move the king out instead'], 'Pawns f2/g2/h2 (or f7/g7/h7) protect the castled king.'),
        T('Why not bring the queen out early?', 'The opponent can attack it with developing moves and win time', ['The queen is not allowed to move', 'The queen is worth only 1', 'The queen blocks the king'], 'Early queen moves lose tempi to enemy attacks.'),
    ],
}

# Last slide: takeaway notes, no board.
LESSON['walk'][-1]['notes'] = LESSON['pts'][-1].split('\n', 1)[1]

from basics_more import add, B13_PTS, B13_WALK  # noqa: E402
add(LESSON, B13_PTS, B13_WALK)
