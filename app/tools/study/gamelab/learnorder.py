#!/usr/bin/env python3
"""Which opening, system and gambit first? The order is written here by hand: how much there is to learn, how often grandmasters play it, and if Stockfish likes it.
The numbers of games come from mostplayed.py.   python mostplayed.py > list.md; python learnorder.py list.md   -> learn/order.json {n: games in the library, l: {id: [place to learn, label 1-4, games, place by games, why]}}"""
import json, os, re, sys
A = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
T = '''
O01 1 Your first opening for White. The pieces come out fast, you castle early, and the plans are easy to understand.
O15 1 Your first defence against 1.e4. Pawns on c6 and d5 give a strong centre, and there are few early traps.
O22 1 Your first defence against 1.d4. It has the same pawns on c6 and d5 as the Caro-Kann, so you learn one picture for both.
O21 2 Your second opening for White. The pawn on c4 attacks his centre, and most 1.d4 games start like this.
O02 2 Learn it after the Italian Game: this is Black's other good answer to the bishop on c4.
O08 2 All four knights come out. You practise normal development without much theory.
O03 2 White opens the centre on move three. Good practice for active pieces.
O04 2 The most played opening after 1.e4 e5. The plans are deep, so learn the Italian Game first.
O14 2 A solid defence against 1.e4 with a clear plan: attack the pawn on d4 with c5.
O05 2 Black copies White and gets a safe, equal game. Learn the first five moves exactly.
O27 2 Black pins the knight on c3 and plays for a better pawn structure. A very good second defence against 1.d4.
O23 2 The next step after the Slav: the same centre, and a pawn on e6.
O13 3 Grandmasters play it most of all, but it also has the most variations. Take it when your first defence is safe in your head.
O29 3 Black controls e4 with a bishop on b7. It goes together with the Nimzo-Indian.
O28 3 Black lets White take the centre and then attacks the king. Exciting, but you must know the pawn chains.
O30 3 Black attacks the big white centre with pieces. You need exact moves.
O26 3 A bishop on g2 presses for the whole game. It is easier when you know the Queen's Gambit.
O35 3 A quiet start with c4 that can turn into many other openings. So learn those first.
O36 3 A flexible start with the knight. It also turns into other openings, so it comes later.
O24 3 Black gets active pieces and an isolated pawn. Read the lesson on the isolated pawn first.
O33 3 A simple partner of the Nimzo-Indian, for the games where the knight goes to f3.
O10 3 A quiet way into positions like the Italian Game.
O07 3 White waits with the knight on g1, so the f-pawn can go forward. Good for attackers.
O16 3 Easy to learn, but Black loses time with the queen.
O17 3 Black lets White build a big centre. You must know when to hit back.
O18 3 Close to the Pirc, and even more flexible. White gets more room.
O31 3 Sharp play with an unusual pawn structure. One slow move can be too much.
O32 3 Black fights for e4 with the f-pawn. The king gets a little weaker.
O19 3 Black invites the white pawns forward and attacks them later. Fun, but White gets more room.
O38 3 White starts with b3 and a bishop on b2. Little theory, and no real advantage.
O06 4 Safe but a little passive. Know it to play against it.
O34 4 Solid, but the bishop on e7 has little to do. The King's Indian is the better choice.
O45 4 Two early knights surprise many players. White gets more room with good moves.
O25 4 Active pieces, but the knight on c6 blocks the c-pawn.
O20 4 A surprise answer to 1.e4. White gets a good centre.
O44 4 Black gives White the whole centre. Exact moves are needed.
O46 4 The bishop comes out early, but the pawn on b7 is left alone.
O09 4 An old opening. Black is equal with the right answer.
O11 4 The white queen comes out too early and loses time.
O41 4 The knight on c3 blocks the c-pawn. Often it turns into another opening.
O37 4 White plays f4 first. It weakens the king a little.
O39 4 White starts with b4. A surprise, not a strong plan.
O43 4 Black gives up the centre. White stands better with simple moves.
O47 4 Black starts with a6 and b5. White gets the whole centre.
O42 4 White starts with d3. Nothing is wrong, but nothing is attacked.
O40 4 White starts with g4 and is worse at once. Know how to beat it.
O12 4 The move f6 is a mistake. Learn how to punish it, do not play it.
S01 1 The first system to learn. You play nearly the same moves against everything. Good when you have little time for theory.
S02 2 Close to the London, but the bishop stays behind the pawns until you play e4.
S10 2 The bishop goes to g5 instead of f4. The same easy development as in the London.
S03 2 One set-up with the bishop on g2 and the push e4. Good against the French and the Sicilian.
S11 3 The bishop goes to g5 on move two. It avoids a lot of theory, but leads to unusual positions.
S09 3 The London with a knight on c3 and quick attacks. Learn the normal London first.
S05 3 Black's pawns on d5, e6 and f5 hold e4. Learn about bad bishops first.
S12 3 For players who know the English Opening and the Nimzo-Indian.
S06 3 Black waits behind a row of small pawns and then plays b5 or d5. You need patience and a feeling for timing.
S08 3 A weapon against the set-up with g6. Useful, but only against that one set-up.
S04 4 A direct attack on the king, but the pawn on f4 leaves a hole on e4. Strong players stop it easily.
S07 4 Black builds a wall and gives White the whole centre. One mistake and you have no room.
G14 1 Not a real gambit, because White wins the pawn back. The best gambit to start with.
G02 2 Learn it after the Italian Game. One pawn buys a strong centre and fast development, and Stockfish says it is fully playable.
G04 2 It also starts like the Italian Game. You learn why open lines are worth a pawn.
G06 2 A pawn for open c- and d-files against the Sicilian. Good practice in attacking play.
G01 3 The most famous old gambit. The white king gets open too, so learn to calculate first.
G08 3 The King's Gambit idea, but safer, because the knight on c3 is out first.
G17 3 Black gives a pawn for open lines on the queenside. The pressure lasts until the endgame.
G20 3 The most played real gambit of grandmasters. It is part of the Ruy Lopez and has long lines to remember.
G27 3 A sharp answer to the Ruy Lopez. You must know it well.
G18 3 Black gets quick piece play against 1.d4. White is a little better with good moves.
G25 3 Black gives a pawn for a big centre. Know the Modern Benoni first.
G19 3 Black's pawn on d4 makes White uncomfortable. White is better with exact play.
G24 3 The sharpest answer to the King's Gambit. Learn it together with that gambit.
G05 3 A pawn for quick development, close to the Scotch Gambit.
G03 4 White gives two pawns. Fun for practising attack, but Black gets a good game with the right answer.
G10 4 A rare way to play the King's Gambit. Your king loses the right to castle after a check.
G09 4 A trap in the Bishop's Opening. Black can simply play on safely.
G07 4 A wing pawn against the Sicilian. Black is fine with good moves.
G13 4 Popular with club players. Good attacking practice, but the pawn is really gone.
G12 4 A trap against the Scandinavian. It works only when Black does not know it.
G15 4 A pawn against the Dutch. Know the idea if you play the Dutch.
G16 4 An answer to Bird's Opening. Learn the trap, so that you do not fall into it.
G26 4 An early f5 in the Italian Game. White is better with calm moves.
G28 4 White gives a knight for two pawns against the Petrov. Nice to know, hard to prove.
G22 4 Black attacks the centre at once. White keeps an extra pawn.
G21 4 Black plays f5 on move two. White stands clearly better.
G23 4 It lives from one trap. Learn the trap, then White is much better.
G11 4 White gives a knight for one pawn. Only for quick games with friends.
O48 3 FARAZ KHAN's own opening. A knight stays on g5 as bait, and taking it loses by force. Learn the safe move Nh3 too, because 8...Nc6 is a good answer.
G29 3 FARAZ KHAN's own gambit. Two bishops are given for the king. Learn when it works and when to play the safe 7.Nc3.
'''
def main():
    C = {}; part = None; K = {'Openings': 'O', 'Opening systems': 'S', 'Gambits': 'G'}; n = 0
    for x in open(sys.argv[1]):
        if x.startswith('# '): n = int(re.search(r'([\d,]+) library', x)[1].replace(',', ''))
        if x.startswith('## '): part = K.get(x[3:].strip())
        m = re.match(r'\| (\d+) \| ([^|]+) \| ([\d,]+) \|', x)
        if m and part: C[part, m[2]] = (int(m[3].replace(',', '')), int(m[1]))
    I = {l['id']: l['title'].split(' (')[0] for p in json.load(open(f'{A}/course/index.json'))['parts'][1:4] for l in p['lessons'] if 'V' not in l['id']}; L, k = {}, {}
    for r in T.strip().split('\n'):
        i, t, why = r.split(' ', 2); k[i[0]] = k.get(i[0], 0) + 1; g, p = C.get((i[0], I[i]), (0, sum(x[0] == i[0] for x in I))); L[i] = [k[i[0]], int(t), g, p, why]
    assert set(L) == set(I), set(I) ^ set(L)
    json.dump({'n': n, 'l': L}, open(f'{A}/learn/order.json', 'w'), ensure_ascii=False, separators=(',', ':')); print(len(L), 'rows')
if __name__ == '__main__': main()
