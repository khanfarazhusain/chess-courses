#!/usr/bin/env python3
"""Build the complete rule set of each game phase from the unified course.

Every unified lesson (U002-U234) belongs to exactly one phase. Every point of
the unified course that states a rule (the concept points, the rules to
remember, the decisions, the 37 principles' RULE and WHY, the course 7 rule
blocks) gives one rule line: its first sentence, tagged with the unified lesson
and the source lesson. Identical rule lines are printed once with all tags.

Writes how-to-play/rules/*.md and checks that every lesson and every rule point
is present; exits 1 if anything is missing.
"""
import csv
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
UC = REPO / "unified-course"
OUT = REPO / "how-to-play" / "rules"

PHASES = [
    ("0-before-the-game", "Before the game", "preparation, the opening choice, style and the frame of the course"),
    ("1-every-move", "Every move, in every phase", "the rules of play, material and safety, tactics, mating patterns, calculation, the whole-game method, collisions and the clock"),
    ("2-opening", "Room one: the opening", "king safety, centre, development, castling, tempi, gambits, traps, opening structures"),
    ("3-middlegame", "Room two: the middlegame", "pieces and squares, pawn structure, attack and defence, planning"),
    ("4-endgame", "Room three: the endgame", "basic mates, the king, transitions, pawn, rook and minor-piece endings, fortresses, model endings"),
    ("5-after-the-game", "After the game", "analysis and training"),
]


def phase_of(U, part):
    n = int(U[1:])
    if n in (2, 113, 232, 233):
        return "0-before-the-game"
    if n == 234:
        return "5-after-the-game"
    if n == 11:
        return "2-opening"
    if n in (5, 12) or part in ("2", "12"):
        return "4-endgame"
    if part == "6":
        return "2-opening"
    if part in ("8", "9", "10", "11"):
        return "3-middlegame"
    return "1-every-move"


RULE_ROLES = {"points", "keyrules", "decision"}


def norm(s):
    s = re.sub(r"^\s*(\d{1,3}[.)]|[-*•])\s+", "", s.strip())
    return re.sub(r"\s+", " ", s).strip()


def first_sentence(t):
    """The rule statement: the first sentence, plus the second when the first is a short headline."""
    t = norm(t)
    out = ""
    for _ in range(2):
        rest = t[len(out):]
        m = re.search(r"(?<=[a-z0-9)\]'\"A-Z])[.!?](?=\s+[A-Z(\"'])", rest[15:])
        out = t if not m else out + rest[: 15 + m.end()]
        if out == t or len(out) >= 60:
            break
    return out.strip()


def main():
    build = json.loads((UC / "data/build.json").read_text())
    src = json.loads((UC / "data/sources.json").read_text())
    text = {}
    unit_of = {}
    for u in src["units"]:
        for s in u["sections"]:
            for it in s["items"]:
                text[it["id"]] = it["text"]
                unit_of[it["id"]] = f"{u['course']} {u['uid']}"
    rows = list(csv.DictReader(open(UC / "traceability/items.csv", encoding="utf-8")))
    byU = {L["U"]: L for L in build}
    sys.path.insert(0, str(UC / "tools"))
    import merged as MG
    docs = MG.load()
    merged_rules = defaultdict(list)
    for U, doc in docs.items():
        cov, _u, _k = MG.coverage(doc, MG.lesson_points(list(csv.DictReader(open(UC / "traceability/items.csv", encoding="utf-8"))), U))
        k = 0
        for sec in doc["sections"]:
            for st in sec["items"]:
                k += 1
                ids = [i for i, v in cov.items() if k in v]
                merged_rules[U].append((st["text"], ", ".join(dict.fromkeys(" ".join(i.split(".")[:2]) for i in ids)), ids))
    rules = defaultdict(list)  # U -> [(rule, tag)]
    needed = []
    for r in rows:
        if r["section"] in RULE_ROLES and r["status"] == "kept":
            U = r["unified_lesson"]
            if U == "U001":
                continue
            rules[U].append((first_sentence(text[r["source_item"]]), unit_of[r["source_item"]], r["source_item"]))
            needed.append((U, r["source_item"]))
    # the course 7 rule blocks and other named rule lists sit in "special" sections: include numbered rules too
    for r in rows:
        if r["section"] == "special" and re.match(r"^\s*\d{1,3}[.)]\s", text[r["source_item"]]):
            U = r["unified_lesson"]
            rules[U].append((first_sentence(text[r["source_item"]]), unit_of[r["source_item"]], r["source_item"]))
            needed.append((U, r["source_item"]))

    OUT.mkdir(parents=True, exist_ok=True)
    present = set()
    index = ["# The complete rule set, phase by phase\n",
             "Every rule stated in the unified course (and so in the 14 source courses), sorted into the phase of the game where you use it. "
             "Each line is the first sentence of a rule point, tagged with the source lesson; the heading above it names the unified lesson that explains it. "
             "Rules that two courses state in the same words appear once with both tags. The guide [HOW_TO_PLAY_A_GAME.md](../HOW_TO_PLAY_A_GAME.md) tells you when to apply them.\n",
             "| Phase | Lessons | Rules |", "|---|---|---|"]
    lessons_in = defaultdict(list)
    for L in build:
        if L["U"] == "U001":
            continue
        lessons_in[phase_of(L["U"], L["part"])].append(L)
    for slug, title, desc in PHASES:
        out = [f"# {title}: the complete rule set\n", f"*Covers {desc}.*\n",
               f"Back to [the guide](../HOW_TO_PLAY_A_GAME.md) · [all phases](README.md)\n"]
        count = 0
        for L in lessons_in[slug]:
            rel = f"../../unified-course/{L['path']}"
            out.append(f"\n## [{L['U']}]({rel}) {L['title']}\n")
            seen = {}
            lines = []
            if L["U"] in merged_rules:
                rule_ids = {i for (u2, i) in needed if u2 == L["U"]}
                for rule, tag, ids in merged_rules[L["U"]]:
                    hit = [i for i in ids if i in rule_ids]
                    if not hit:
                        continue
                    head = first_sentence(rule)
                    if len(head) > 420:
                        head = head[:420].rsplit(" ", 1)[0] + " ..."
                    out.append(f"- {head} `[{tag}]`")
                    present.update((L["U"], i) for i in hit)
                    count += 1
                continue
            for rule, tag, iid in rules.get(L["U"], []):
                key = rule.lower()
                if key in seen:
                    seen[key][1].append(tag)
                    seen[key][2].append(iid)
                else:
                    seen[key] = [rule, [tag], [iid]]
                    lines.append(seen[key])
            for rule, tags, iids in lines:
                out.append(f"- {rule} `[{', '.join(dict.fromkeys(tags))}]`")
                present.update((L["U"], i) for i in iids)
                count += 1
            if not lines:
                out.append("- (This lesson states its content as process steps and examples; read the lesson.)")
        (OUT / f"{slug}.md").write_text("\n".join(out) + "\n", encoding="utf-8")
        index.append(f"| [{title}]({slug}.md) | {len(lessons_in[slug])} | {count:,} |")
    index.append("\n## Which lessons belong to which phase\n")
    for slug, title, _d in PHASES:
        index.append(f"**{title}:** " + " · ".join(f"[{L['U']}](../../unified-course/{L['path']}) {L['title']}" for L in lessons_in[slug]) + "\n")
    missing_rules = [x for x in needed if x not in present]
    all_U = {L["U"] for L in build} - {"U001"}
    placed = {L["U"] for v in lessons_in.values() for L in v}
    missing_lessons = sorted(all_U - placed)
    index.append(f"\n**Check:** {len(placed)} of {len(all_U)} lessons placed in a phase; "
                 f"{len(needed) - len(missing_rules):,} of {len(needed):,} rule points present. "
                 f"{'All present ✅' if not missing_rules and not missing_lessons else 'Missing ❌'}\n")
    (OUT / "README.md").write_text("\n".join(index) + "\n", encoding="utf-8")
    print(index[-1])
    sys.exit(1 if missing_rules or missing_lessons else 0)


if __name__ == "__main__":
    main()
