"""Which Lichess puzzle themes match each unified-course lesson.

Each lesson maps to Lichess theme keys (the exact names the Lichess puzzle database
and https://lichess.org/api/puzzle/batch/{angle} use). The first key is the main one.
Lessons with no single tactical theme get the closest phase/theme mix, so that every
lesson has an unlimited "more like this" section.

Run: python3 app/practice/tools/lesson_themes.py  ->  writes app/practice/themes.json
"""
import json, os

LICHESS = set('''advancedPawn advantage anastasiaMate arabianMate attackingF2F7 attraction backRankMate balestraMate
blindSwineMate triangleMate bishopEndgame bodenMate capturingDefender collinearMove castling clearance cornerMate crushing
defensiveMove deflection discoveredAttack discoveredCheck doubleBishopMate doubleCheck dovetailMate equality endgame
epauletteMate enPassant exposedKing fork hangingPiece hookMate interference intermezzo kingsideAttack killBoxMate
pillsburysMate morphysMate vukovicMate knightEndgame long master masterVsMaster mate mateIn1 mateIn2 mateIn3 mateIn4
mateIn5 smotheredMate middlegame oneMove opening operaMate pawnEndgame pin promotion queenEndgame queenRookEndgame
queensideAttack quietMove rookEndgame sacrifice short skewer superGM swallowstailMate trappedPiece underPromotion
veryLong xRayAttack zugzwang'''.split())

R = lambda lo, hi: (lo, hi)
# U### : (themes, (min rating, max rating) or None)
MAP = {
 'U001': (['mateIn1', 'hangingPiece', 'fork'], R(400, 1200)),
 'U002': (['hangingPiece', 'mateIn1', 'fork'], R(400, 1200)),
 'U003': (['hangingPiece', 'mateIn1'], R(400, 1000)),
 'U004': (['advancedPawn', 'promotion'], R(400, 1200)),
 'U005': (['promotion', 'advancedPawn'], R(400, 1400)),
 'U006': (['enPassant'], None),
 'U007': (['hangingPiece', 'pawnEndgame'], R(400, 1200)),
 'U008': (['hangingPiece', 'mateIn1'], R(400, 1200)),
 'U009': (['fork', 'hangingPiece'], R(400, 1200)),
 'U010': (['mateIn1'], R(400, 1400)),
 'U011': (['castling'], None),
 'U012': (['defensiveMove', 'queenEndgame', 'endgame'], R(600, 1600)),
 'U013': (['mateIn1', 'mateIn2', 'queenEndgame'], R(400, 1400)),
 'U014': (['mateIn1', 'mateIn2', 'rookEndgame'], R(400, 1400)),
 'U015': (['mateIn2', 'mateIn1', 'backRankMate'], R(400, 1500)),
 'U016': (['doubleBishopMate', 'mateIn2', 'mateIn3'], None),
 'U017': (['mateIn2', 'mateIn3', 'bishopEndgame'], None),
 'U018': (['pawnEndgame'], None),
 'U019': (['hangingPiece', 'capturingDefender'], R(400, 1300)),
 'U020': (['trappedPiece', 'advantage'], None),
 'U021': (['advantage', 'crushing'], None),
 'U022': (['hangingPiece', 'capturingDefender'], R(400, 1500)),
 'U023': (['hangingPiece'], None),
 'U024': (['defensiveMove', 'hangingPiece'], None),
 'U025': (['mateIn2', 'fork', 'hangingPiece', 'short'], None),
 'U026': (['fork', 'pin', 'skewer', 'discoveredAttack', 'short'], None),
 'U027': (['fork'], None),
 'U028': (['fork'], None),
 'U029': (['fork', 'advancedPawn'], None),
 'U030': (['pin'], None),
 'U031': (['pin'], None),
 'U032': (['pin', 'defensiveMove'], None),
 'U033': (['pin'], None),
 'U034': (['skewer'], None),
 'U035': (['xRayAttack'], None),
 'U036': (['discoveredAttack'], None),
 'U037': (['discoveredCheck', 'doubleCheck'], None),
 'U038': (['discoveredCheck', 'discoveredAttack'], None),
 'U039': (['capturingDefender'], None),
 'U040': (['deflection'], None),
 'U041': (['attraction'], None),
 'U042': (['deflection', 'capturingDefender'], None),
 'U043': (['interference'], None),
 'U044': (['clearance'], None),
 'U045': (['intermezzo'], None),
 'U046': (['intermezzo', 'hangingPiece'], None),
 'U047': (['defensiveMove', 'intermezzo'], None),
 'U048': (['trappedPiece'], None),
 'U049': (['capturingDefender', 'deflection'], None),
 'U050': (['sacrifice', 'exposedKing'], None),
 'U051': (['backRankMate'], None),
 'U052': (['promotion', 'advancedPawn'], None),
 'U053': (['underPromotion'], None),
 'U054': (['quietMove'], None),
 'U055': (['zugzwang'], None),
 'U056': (['defensiveMove', 'equality'], None),
 'U057': (['equality', 'defensiveMove'], None),
 'U058': (['sacrifice', 'long'], None),
 'U059': (['mateIn2', 'mateIn3'], None),
 'U060': (['mateIn2', 'mate'], None),
 'U061': (['smotheredMate'], None),
 'U062': (['arabianMate'], None),
 'U063': (['anastasiaMate'], None),
 'U064': (['mateIn2', 'backRankMate'], None),
 'U065': (['mateIn2', 'mate'], None),
 'U066': (['mateIn2', 'kingsideAttack'], None),
 'U067': (['blindSwineMate'], None),
 'U068': (['bodenMate'], None),
 'U069': (['cornerMate'], None),
 'U070': (['dovetailMate'], None),
 'U071': (['mateIn1', 'mateIn2', 'kingsideAttack'], None),
 'U072': (['mateIn1', 'mateIn2', 'advancedPawn'], None),
 'U073': (['epauletteMate'], None),
 'U074': (['attackingF2F7', 'mateIn1'], R(400, 1300)),
 'U075': (['mateIn2', 'kingsideAttack'], None),
 'U076': (['hookMate'], None),
 'U077': (['killBoxMate'], None),
 'U078': (['mateIn2', 'opening', 'sacrifice'], None),
 'U079': (['mateIn2', 'kingsideAttack'], None),
 'U080': (['mateIn2', 'mate'], None),
 'U081': (['mateIn1', 'mateIn2'], None),
 'U082': (['morphysMate'], None),
 'U083': (['operaMate'], None),
 'U084': (['pillsburysMate'], None),
 'U085': (['mateIn2', 'backRankMate'], None),
 'U086': (['mateIn2', 'opening'], None),
 'U087': (['swallowstailMate'], None),
 'U088': (['triangleMate'], None),
 'U089': (['vukovicMate'], None),
 'U090': (['mateIn2', 'mate'], None),
 'U091': (['mateIn2', 'mateIn3'], None),
 'U092': (['mateIn2', 'mate'], None),
 'U093': (['mateIn2', 'mate'], None),
 'U094': (['mateIn2', 'mate'], None),
 'U095': (['mateIn1', 'mateIn2'], None),
 'U096': (['xRayAttack', 'mateIn2'], None),
}
OPENING = ['opening']
for u, th in [('U097', ['opening']), ('U098', ['opening']), ('U099', ['opening']), ('U100', ['opening']),
              ('U101', ['opening', 'fork']), ('U102', ['opening', 'castling']), ('U103', ['opening', 'trappedPiece']),
              ('U104', ['opening']), ('U105', ['opening', 'exposedKing']), ('U106', ['opening']),
              ('U107', ['opening', 'exposedKing']), ('U108', ['opening']), ('U109', ['opening', 'hangingPiece']),
              ('U110', ['opening', 'sacrifice']), ('U111', ['opening', 'exposedKing', 'sacrifice']),
              ('U112', ['opening', 'attackingF2F7', 'trappedPiece']), ('U113', ['opening']),
              ('U114', ['opening']), ('U115', ['opening'])]:
    MAP[u] = (th, None)
for u, th in [('U116', ['long', 'advantage']), ('U117', ['defensiveMove', 'long']), ('U118', ['defensiveMove', 'equality']),
              ('U119', ['long', 'veryLong']), ('U120', ['mateIn2', 'fork', 'pin']), ('U121', ['quietMove', 'long']),
              ('U122', ['mateIn2', 'fork', 'hangingPiece']), ('U123', ['mateIn2', 'mateIn3', 'discoveredCheck']),
              ('U124', ['fork', 'discoveredAttack', 'sacrifice']), ('U125', ['hangingPiece', 'defensiveMove']),
              ('U126', ['mateIn2', 'fork']), ('U127', ['clearance', 'discoveredAttack']), ('U128', ['mateIn3', 'quietMove']),
              ('U129', ['advantage', 'long']), ('U130', ['mateIn3', 'long']), ('U131', ['defensiveMove', 'intermezzo']),
              ('U132', ['short', 'long']), ('U133', ['quietMove', 'advantage']), ('U134', ['long', 'veryLong']),
              ('U135', ['crushing', 'long']), ('U136', ['long', 'sacrifice']), ('U137', ['sacrifice', 'capturingDefender']),
              ('U138', ['sacrifice', 'attraction', 'deflection']), ('U139', ['quietMove'])]:
    MAP[u] = (th, None)
for u, th in [('U140', ['middlegame', 'quietMove']), ('U141', ['middlegame', 'fork']), ('U142', ['middlegame', 'quietMove']),
              ('U143', ['bishopEndgame', 'knightEndgame']), ('U144', ['middlegame', 'bishopEndgame']),
              ('U145', ['bishopEndgame']), ('U146', ['middlegame', 'kingsideAttack']),
              ('U147', ['bishopEndgame', 'kingsideAttack']), ('U148', ['middlegame', 'xRayAttack']),
              ('U149', ['rookEndgame', 'middlegame']), ('U150', ['kingsideAttack', 'middlegame']),
              ('U151', ['middlegame', 'queenEndgame']), ('U152', ['middlegame', 'advantage']),
              ('U153', ['trappedPiece', 'quietMove']), ('U154', ['defensiveMove', 'quietMove']),
              ('U155', ['middlegame', 'advantage']), ('U156', ['endgame', 'advantage']),
              ('U157', ['endgame', 'advantage']), ('U158', ['sacrifice', 'middlegame']),
              ('U159', ['sacrifice', 'quietMove']), ('U160', ['middlegame', 'exposedKing'])]:
    MAP[u] = (th, None)
for u, th in [('U161', ['pawnEndgame', 'middlegame']), ('U162', ['advancedPawn']), ('U163', ['middlegame', 'opening']),
              ('U164', ['pawnEndgame']), ('U165', ['pawnEndgame']), ('U166', ['middlegame', 'advancedPawn']),
              ('U167', ['pawnEndgame', 'middlegame']), ('U168', ['advancedPawn', 'promotion']),
              ('U169', ['advancedPawn', 'pawnEndgame']), ('U170', ['pawnEndgame', 'queensideAttack']),
              ('U171', ['middlegame', 'advancedPawn']), ('U172', ['advancedPawn', 'middlegame']),
              ('U173', ['middlegame', 'opening']), ('U174', ['opening', 'middlegame']),
              ('U175', ['opening', 'kingsideAttack']), ('U176', ['opening', 'advancedPawn']),
              ('U177', ['opening', 'middlegame']), ('U178', ['opening', 'advancedPawn']),
              ('U179', ['opening', 'middlegame']), ('U180', ['opening', 'advancedPawn'])]:
    MAP[u] = (th, None)
for u, th in [('U181', ['kingsideAttack']), ('U182', ['kingsideAttack', 'sacrifice']), ('U183', ['kingsideAttack']),
              ('U184', ['kingsideAttack', 'mateIn2']), ('U185', ['kingsideAttack', 'attackingF2F7', 'mateIn2']),
              ('U186', ['kingsideAttack', 'sacrifice', 'exposedKing']), ('U187', ['kingsideAttack', 'sacrifice', 'exposedKing']),
              ('U188', ['kingsideAttack', 'mateIn2']), ('U189', ['xRayAttack', 'backRankMate']),
              ('U190', ['kingsideAttack', 'advancedPawn']), ('U191', ['queensideAttack', 'kingsideAttack']),
              ('U192', ['exposedKing', 'mateIn3']), ('U193', ['sacrifice', 'mateIn2', 'mateIn3']),
              ('U194', ['sacrifice', 'clearance']), ('U195', ['middlegame', 'defensiveMove']),
              ('U196', ['defensiveMove', 'equality']), ('U197', ['backRankMate', 'defensiveMove'])]:
    MAP[u] = (th, None)
for u, th in [('U198', ['middlegame', 'advantage']), ('U199', ['quietMove', 'middlegame']), ('U200', ['advantage', 'endgame']),
              ('U201', ['advantage', 'endgame']), ('U202', ['middlegame', 'capturingDefender']),
              ('U203', ['middlegame', 'opening']), ('U204', ['middlegame', 'endgame'])]:
    MAP[u] = (th, None)
for u, th in [('U205', ['endgame']), ('U206', ['pawnEndgame', 'endgame']), ('U207', ['pawnEndgame', 'endgame']),
              ('U208', ['pawnEndgame', 'advancedPawn']), ('U209', ['pawnEndgame']), ('U210', ['pawnEndgame', 'zugzwang']),
              ('U211', ['pawnEndgame']), ('U212', ['pawnEndgame']), ('U213', ['queenEndgame', 'advancedPawn']),
              ('U214', ['knightEndgame']), ('U215', ['rookEndgame']), ('U216', ['rookEndgame', 'defensiveMove']),
              ('U217', ['rookEndgame', 'equality']), ('U218', ['rookEndgame']), ('U219', ['underPromotion', 'promotion']),
              ('U220', ['bishopEndgame']), ('U221', ['endgame']), ('U222', ['equality', 'endgame']),
              ('U223', ['queenEndgame', 'pawnEndgame']), ('U224', ['rookEndgame']),
              ('U225', ['knightEndgame', 'bishopEndgame']), ('U226', ['bishopEndgame']),
              ('U227', ['advancedPawn', 'endgame'])]:
    MAP[u] = (th, None)
for u in ['U228', 'U229', 'U230', 'U231', 'U232', 'U233', 'U234']:
    MAP[u] = (['mix'], None)

def main():
    here = os.path.dirname(os.path.abspath(__file__))
    root = os.path.abspath(os.path.join(here, '..', '..', '..'))
    build = json.load(open(os.path.join(root, 'unified-course', 'data', 'build.json')))
    ids = [x['U'] for x in build]
    missing = [u for u in ids if u not in MAP]
    assert not missing, 'lessons without themes: %s' % missing
    # Section 1 is split into one lesson per point; each small lesson takes its parent's themes.
    split = json.load(open(os.path.join(root, 'app', 'tools', 'part1_split.json')))
    out = {}
    for u in ids:
        th, rr = MAP[u]
        bad = [t for t in th if t != 'mix' and t not in LICHESS]
        assert not bad, (u, bad)
        targets = [u + s['suffix'] for s in split[u]['lessons']] if u in split else [u]
        for v in targets:
            out[v] = {'themes': th}
            if rr:
                out[v]['rating'] = list(rr)
    dst = os.path.join(root, 'app', 'practice', 'themes.json')
    with open(dst, 'w') as f:
        json.dump(out, f, separators=(',', ':'))
    print('wrote', dst, len(out), 'lessons')

if __name__ == '__main__':
    main()
