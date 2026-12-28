#!/usr/bin/env python3
"""Map every rule line of how-to-play/rules/*.md to what Adam does with it.

Each lesson (U###) of the six phase files gets one entry in LESSONS below: how far Adam mechanizes it
and which of Adam's checks carry it. Every rule line then inherits its lesson's entry, except lines that
are example games or drill positions (move lists, tasks), which are material to study, not rules.

Writes app/engines/adam/rule-map.json and app/engines/adam/COVERAGE.md; exits 1 if a rule line or a
lesson has no entry, so no rule can be skipped silently.
"""
import json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[4]
RULES = REPO / "how-to-play" / "rules"
OUT = Path(__file__).resolve().parents[1]
FILES = ["0-before-the-game", "1-every-move", "2-opening", "3-middlegame", "4-endgame", "5-after-the-game"]

# status: full = Adam checks it on every move of its phase; partial = part of the rule is mechanized;
#         calc = no named check: Adam finds it only when its calculation reaches it;
#         judged = a judgement rule: a weighted term of adam-judgment.js measures it, fitted on the lesson's examples;
#         human = cannot be mechanized (preparation, psychology, study method, clock) - reason given.
L = {}
def put(us, status, checks, note=""):
    for u in us.split():
        L[u] = {"status": status, "checks": checks.split() if checks else [], "note": note}

# ---- before the game
put("U002", "human", "", "how the course is built: no move to make")
put("U113", "partial", "O19 O3 BG1", "the opening book: the lines the course quotes (adam-book.js), played only when the calculation keeps them; what a draw is worth and surprise choices are human")
put("U232", "partial", "MODE", "the hat is chosen from the one-word verdict (convert, squeeze, imbalance, defend); style talk itself is not mechanized")
put("U233", "partial", "BG1", "plays every game for a win (a repetition counts as a small minus when not worse); sleep, nerves and opponent study are human")
# ---- every move: the rules of play
put("U003 U004 U006 U007 U008 U009 U010", "full", "LEGAL", "legal moves, check and mate come from chess.js")
put("U019", "full", "J-material L2")
put("U020", "full", "J-mobility", "a piece is worth its squares: mobility in the judgement")
put("U021", "partial", "J-material J-passers", "imbalances are counted by points and squares; special cases (two pawns on the sixth) via the passer terms")
put("U022", "full", "SEE L2", "the exchange count: attackers, defenders, the last recapture, pinned defenders excluded")
put("U023", "full", "L2")
put("U024", "full", "L1 L7")
put("U025", "full", "L4")
put("U026", "full", "L3 L4 L6")
# tactics: found by calculation, not by name
put("U027 U028 U029 U030 U031 U034 U035 U036 U037 U039 U040 U041 U042 U045 U048 U049 U051 U052 U054 U058",
    "partial", "X1 MOTIF L4 L6", "named on the board (adam-motifs.js) and given a small bonus when the move creates it; decoy, deflection and the quiet move are named from the calculated line; found only within the calculation depth")
put("U033 U038 U044 U046 U047 U050 U056",
    "calc", "L4 L6", "the motif is found when the forcing calculation wins material or mates; this one is not named")
put("U032", "full", "SEE L2", "a pinned piece defends nothing: pinned pieces are left out of the exchange count")
put("U043", "partial", "L5 L6", "interference is one of the five spices of step 5")
put("U053", "full", "E12 LEGAL")
put("U055", "partial", "E14 E7", "zugzwang: waiting moves and the opposition in pawn endings")
put("U057", "partial", "E11 BG1 E13", "stalemate tricks and perpetual check: a draw scores 0, so a worse Adam heads for it and a better Adam avoids it")
put("U059", "partial", "L5 L6", "the lock spice counts the king's flight squares; the net itself by calculation")
put("U060 U061 U062 U063 U068 U069 U070 U071 U073 U075 U076 U079 U082 U083 U084 U087 U091 U094 U095",
    "partial", "MATE L4 L6", "the mate is found within the calculation depth and named by its pattern (adam-motifs.js), also at the end of a calculated line")
put("U064 U065 U066 U067 U072 U074 U077 U078 U080 U081 U085 U086 U088 U089 U090 U092 U093 U096",
    "calc", "L4 L6", "mating patterns: mates within the calculation depth are found; this pattern is reported as a mating net, not by its own name")
put("U116 U117 U119 U121", "full", "L6", "calculate to a quiet position, judge in one word (winning, better, equal, worse, losing)")
put("U118", "full", "KM COL", "key moments get deeper calculation; irreversible trades are judged by the transition rules")
put("U120", "calc", "L6", "patterns: by calculation")
put("U122 U123", "full", "L4", "checks, then captures, then threats, then safe moves; every check is tested")
put("U124 U125 U126 U127 U128", "full", "L5")
put("U129 U130", "full", "L3")
put("U131", "full", "L6 L7", "every one of his replies is listed and the best one assumed")
put("U132", "partial", "CLOCK LEVELS X2", "with a clock, Adam lowers its level as its time runs down (under 60, 30 and 15 seconds); without a clock its level sets the depth")
put("U133", "partial", "COL", "calculation serves the plan through the room's rules choosing among safe moves")
put("U134", "partial", "REVIEW", "Adam.review shows the step of the loop that failed")
put("U135", "full", "L6", "every candidate is calculated, not only the first good one")
put("U136", "full", "KM L6", "few candidates first, then the safe move: forcing moves get extra depth at key moments")
put("U137 U138 U139", "judged", "J3 J4 J5 SAFE L6", "drill banks: their positions are in the training set of the judgement terms (tools/tune_judgment.js); the wall capture (J3), the check that locks or lets him regroup (J4) and the quiet threat (J5) are weighted terms; the combinations themselves are found by the calculation")
put("U228", "full", "PHASE", "three rooms: the room is found by condition every move")
put("U229", "full", "L1 L2 L3 L4 L5 L6 L7 L8")
put("U230", "full", "COL", "tactics first (a move that loses material is never kept for a rule), then king safety, initiative, endgame, static rules; the move that asks more breaks ties")
put("U231", "partial", "CLOCK X2", "time controls in Play; in time trouble Adam plays the safe move, trades when ahead and does not sacrifice; the psychology of time trouble is human")
# ---- opening
put("U011", "full", "O1 LEGAL")
put("U097", "partial", "O1 O3 O4", "principles first: the opening rules; the study advice is human")
put("U098", "full", "O1 O3 O4 PHASE")
put("U099", "full", "O3 O4 O5 O6 O7 O10 O11 O12 O16")
put("U100", "full", "O3")
put("U101", "full", "O8 O6")
put("U102", "full", "O1 O15")
put("U103", "full", "O5")
put("U104", "full", "O6 O7")
put("U105", "full", "O2 O9")
put("U106", "full", "O10 PHASE")
put("U107", "full", "O13 M26")
put("U108", "full", "O11")
put("U109", "full", "O12")
put("U110", "partial", "O12 L6 J2", "gambits: Adam accepts or declines a pawn by calculation; it offers a pawn only when J2 finds the development and lines the lesson asks for")
put("U111", "judged", "O1 O4 O12 J2 J14", "Morphy's model games: their positions are in the training set of the judgement terms; development, the open line and the gambit for development are the opening rules and J2/J14")
put("U112", "calc", "L6 L7", "traps work by pins and check forks: step 7 refuses a move that walks into one within the calculation")
put("U114", "partial", "O17 J-badbishop")
put("U115", "partial", "M20 J-pawns", "opening structures: judged by the pawn-structure terms")
# ---- middlegame
put("U140", "full", "M10 J-mobility")
put("U141", "full", "O4 J-rim")
put("U142", "full", "M11 J-outpost")
put("U143 U144", "full", "M12 J-pair")
put("U145", "full", "M13 E10 J-badbishop")
put("U146", "partial", "M33 O17 J-badbishop", "colour complexes: when he has lost a bishop, Adam uses that colour round his king and keeps the bishop that rules it")
put("U147", "partial", "T2 J-drawish J11")
put("U148 U149", "full", "M14 J-rooks")
put("U150", "full", "M28 M14 S2", "the rook lift to the third or fourth rank that can swing to his king")
put("U151", "full", "M15")
put("U152", "full", "M16")
put("U153", "full", "M17")
put("U154", "full", "M18")
put("U155 U156", "full", "M19")
put("U157", "full", "M23 E16")
put("U158 U159", "judged", "J1 J2 J13 J14 SAFE", "positional sacrifices are weighed, not counted: J1 (the exchange) and J2 (a pawn) measure the compensation the lessons name (no file for his rooks, a post or colour complex, his broken pawns, his king, his lost squares, a passer); the safety check plays such a sacrifice only when half of that is there, and never gives a queen or a piece for compensation")
put("U160", "full", "M24")
put("U161 U164 U165 U166 U167", "full", "M20 J-pawns")
put("U162", "full", "O7 O15 M25")
put("U163", "full", "O14")
put("U168 U169", "full", "M21 E3 J-passers")
put("U170 U171 U172", "partial", "M22 M31 PLAN", "breaks, the minority attack and the wing the chain points at; the base of his chain is named in the plan")
put("U173", "partial", "M32 M7 O2", "the centre is classified (open, closed, semi-open, semi-closed, fluid) and steers trades and wing play")
put("U174 U175 U176 U177 U178 U179 U180", "partial", "S1 S2 S3 S4 S5 S6 S7", "the structure is recognised from the pawns (either colour) and its main breaks and piece squares get a bonus; the game-specific lessons stay examples")
put("U181", "full", "M2")
put("U182", "full", "M2 M6 M9")
put("U183", "full", "M4")
put("U184", "full", "M3")
put("U185 U186 U188 U192 U193 U194", "calc", "M2 L6", "attacks on g7/h7, the Greek gift, the diagonal of death, the king hunt and sacrifices: found by calculation and the focal-square count")
put("U187", "full", "M30 J-king M2", "captures and levers against the pawns in front of his castled king")
put("U189", "full", "M29 M14", "batteries on files and the Alekhine gun; queen and bishop at his king")
put("U190 U191", "full", "M5 M2")
put("U195", "full", "M7")
put("U196", "partial", "E20 E13 MODE M23", "the -1.5 to -3.0 fortress band is measured: keep it closed, keep pawns, keep pieces protected (endgame room)")
put("U197", "full", "M8")
put("U198", "partial", "PLAN M34 MODE", "a written three-move plan every move (worst piece, pawn break, target) whose moves get a bonus")
put("U199", "full", "M10 M25")
put("U200 U201 U202", "partial", "M19 M23 MODE", "small edges: only through the general rules")
put("U203 U204", "partial", "M35 M33 E21 E4", "the Botvinnik setup (knight to d5, f4), the wing majority that makes a passer and the bishop without a counterpart; the rest are model games")
# ---- endgame
put("U005", "full", "E12 LEGAL")
put("U012", "full", "E11 L7")
put("U013 U014 U015 U016", "full", "E8 J-matedrive")
put("U017", "partial", "E18 J-kbn E8", "bishop and knight: Adam drives the king toward the corner of the bishop's colour and searches every move against a bare king, but its depth is still too short to mate reliably within 50 moves")
put("U018", "full", "E7 J-kpk")
put("U205", "full", "PHASE J-passers")
put("U206", "full", "E1 E2 J-king")
put("U207", "full", "T1 T3")
put("U208", "full", "E6 J-square")
put("U209", "full", "J-kpk E7")
put("U210 U211", "partial", "E19 E14 E7", "shouldering is named in pawn endings; triangulation is found only by calculation")
put("U212", "calc", "L6 J-square", "breakthroughs and king races: by calculation and the square rule")
put("U213 U214", "calc", "L6", "queen or knight against a pawn: by calculation")
put("U215 U216 U217", "partial", "E15 E17", "Philidor's third rank, Lucena's bridge rank and the Vancura side attack on a rook pawn")
put("U218", "full", "E3 E4 E5 E9")
put("U219", "calc", "E12 L6", "the Saavedra under-promotion is found by the stalemate check and calculation")
put("U220", "full", "J-drawish")
put("U221", "calc", "L6 J-material")
put("U222", "partial", "E13", "known fortresses: opposite bishops, the wrong rook pawn and too little material; other fortresses are not recognised")
put("U223", "full", "T3")
put("U224 U225 U226 U227", "judged", "E1-E16 J6 J7 J8 J9 J10 J11 J12 J16", "model endings: their positions are in the training set; the judgements they teach are weighted terms: the active rook (J6), the king first (J7), trade when ahead (J8), fragment his pawns (J9), bishop or knight (J10), opposite bishops (J11), the passed pawns (J12), look at the pawn ending first (J16)")
# ---- after the game
put("U234", "partial", "REVIEW", "Adam.review names the step of the move loop that was skipped (one conclusion); the training plan is human")

EXAMPLE = re.compile(r"(\b\d{1,3}\.\s?(?:[KQRBN]?[a-h]?x?[a-h][1-8]|O-O)|\bTask \d|\bFEN\b|[1-8kqrbnpKQRBNP]{3,}/)")

def main():
    rows, per_lesson, missing = [], {}, []
    for f in FILES:
        lesson = None
        for n, line in enumerate((RULES / f"{f}.md").read_text(encoding="utf-8").splitlines(), 1):
            m = re.match(r"^## \[(U\d{3})\]", line)
            if m:
                lesson = m.group(1)
                if lesson not in L: missing.append(lesson)
                continue
            if not line.startswith("- "):
                continue
            e = L.get(lesson)
            status = "example" if EXAMPLE.search(line) and e and e["status"] != "full" else (e["status"] if e else "MISSING")
            rows.append([f, n, lesson, status, (e or {}).get("checks", [])])
            per_lesson.setdefault((f, lesson), []).append(status)
    if missing:
        print("lessons without an entry:", sorted(set(missing))); sys.exit(1)
    (OUT / "rule-map.json").write_text(json.dumps({"columns": ["file", "line", "lesson", "status", "checks"],
        "statuses": {"full": "checked by Adam on every move of its phase", "partial": "part of the rule is checked",
                     "calc": "no named check; found by Adam's calculation", "judged": "a weighted judgement term measures it (adam-judgment.js), fitted on the course examples", "human": "cannot be mechanized (reason in COVERAGE.md)",
                     "example": "an example game or position, not a rule"}, "rows": rows}, separators=(",", ":")))
    count = {}
    for r in rows: count.setdefault(r[0], {}).setdefault(r[3], 0); count[r[0]][r[3]] += 1
    S = ["full", "partial", "calc", "judged", "human", "example"]
    md = ["# Adam: rule coverage", "",
          "Every rule line of [how-to-play/rules/](../../../how-to-play/rules/README.md), and what Adam does with it. "
          "Built by `tools/build_rule_map.py`, which fails if any lesson or rule line has no entry. The line-by-line map is `rule-map.json`.", "",
          "**full**: Adam checks it on every move of its phase · **partial**: part of it is checked · **calc**: no named check, Adam finds it only "
          "through its calculation (tactics and mates within its depth) · **judged**: a judgement rule, weighed by a term of `adam-judgment.js` whose weight was fitted on the course examples · **human**: cannot be mechanized · **example**: a game score or drill position, not a rule.", "",
          "| Phase file | " + " | ".join(S) + " | lines |", "|---|" + "---|" * (len(S) + 1)]
    tot = {s: 0 for s in S}
    for f in FILES:
        c = count.get(f, {}); md.append(f"| {f} | " + " | ".join(str(c.get(s, 0)) for s in S) + f" | {sum(c.values())} |")
        for s in S: tot[s] += c.get(s, 0)
    md.append("| **all** | " + " | ".join(f"**{tot[s]}**" for s in S) + f" | **{sum(tot.values())}** |")
    md += ["", "## By lesson", "", "| Lesson | Phase | Rule lines | Status | Adam's checks | Note |", "|---|---|---|---|---|---|"]
    for (f, u), sts in per_lesson.items():
        e = L[u]; md.append(f"| {u} | {f} | {len(sts)} | {e['status']} | {' '.join(e['checks']) or '-'} | {e['note']} |")
    md += ["", "## What the check names mean", "",
           "- **L1-L8**: the eight steps of the move loop (guide section 1). **KM**: the key-moment protocol (section 2). **COL**: the collision order (section 8). **PHASE**: the room, found by condition.",
           "- **O1-O18**: opening rules (section 3). **M1-M27**: middlegame rules (section 5). **T1-T3**: the transition (section 6). **E1-E16**: endgame rules (section 7). They are in `adam-rules.js`, each with its guide section and lessons.",
           "- **J-…**: terms of the one-word judgement in `adam-core.js` (material, mobility, king, pawns, passers, the square, key squares, known draws, mate drive).",
           "- **J1-J16**: the weighted judgement terms in `adam-judgment.js`, with their weights in `adam-weights.js` (fitted by `tools/tune_judgment.js`). **SAFE**: the safety check (no material given without a forced return).",
           "- **SEE**: the exchange count. **LEGAL**: chess.js. **BG1**: play for a win (no cheap repetition). **MODE**: the hat chosen from the verdict. **LEVELS**: calculation depth. **REVIEW**: `Adam.review` after the game.", ""]
    (OUT / "COVERAGE.md").write_text("\n".join(md), encoding="utf-8")
    print(json.dumps(tot), sum(tot.values()), "rule lines")

main()
