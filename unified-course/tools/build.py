#!/usr/bin/env python3
"""Build the unified course from data/sources.json + data/assign.json.

Writes:
  lessons/<part>/U###-<slug>.md     one file per unified lesson
  SYLLABUS.md                        the ordered list of lessons with their sources
  traceability/units.csv             source lesson -> unified lesson
  traceability/items.csv             every source point/example -> unified lesson,
                                     section and position, or the item it was merged into
  data/build.json                    machine-readable copy used by verify.py
"""
import csv
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(HERE))
import taxonomy as T  # noqa: E402
import glossary as GL  # noqa: E402
import merged as MG  # noqa: E402
MERGED = MG.load()

SRC = json.loads((ROOT / "data/sources.json").read_text())
ASSIGN = json.loads((ROOT / "data/assign.json").read_text())["assign"]

COURSE_RANK = ["C1", "P37", "C12", "C5", "C10", "C7", "C3", "C4", "C6", "C2", "C8", "C11", "C9", "C13", "C14"]
COURSE_NAME = {c["code"]: c["name"] for c in SRC["courses"]}
COURSE_FILE = {c["code"]: c["file"] for c in SRC["courses"]}

# which merged section each source section goes to
ROLE = {
    "WHAT IT SAYS": "points", "RULE": "points", "WHY": "points", "BODY": "points",
    "THE DECISION": "decision",
    "PROCESS": "process", "WORK PLAN": "process", "THE INSTRUCTION": "process",
    "TIPS": "tips", "PRINCIPLES TO REMEMBER": "keyrules",
    "BEST USE": "use", "HOW TO APPLY THE COURSE": "use",
    "CONTRARY": "limits", "EXCEPTIONS": "limits",
    "SOURCE": "sources",
}
ROLE_TITLES = [
    ("keyrules", "Rules to remember"),
    ("points", "The concept, point by point"),
    ("decision", "Decisions at the board"),
    ("process", "Process: how to apply it"),
    ("tips", "Tips"),
    ("use", "When to use it"),
    ("limits", "Limits, exceptions and contrary cases"),
    ("special", "Extended material"),
    ("examples", "Examples"),
    ("sources", "Where each part comes from"),
]

GENERIC_ALIASES = {"line", "lines of play", "quiet", "active", "activity", "passive", "structure", "structures", "break",
                   "ending", "endings", "air", "trade", "trades", "trading", "book", "theory", "develop", "developed",
                   "attacker", "attacking", "attackers", "defenders", "candidate", "candidates", "mate", "castle", "castles",
                   "castled", "forcing", "tactical", "lock", "locked", "locking", "the pair", "last move", "target", "targets",
                   "evaluate", "evaluating", "calculate", "calculating", "plans", "planning", "trap", "trapped", "hanging",
                   "unprotected", "light squares", "dark squares", "fence", "first rank", "eighth rank", "majority",
                   "majorities", "rooms", "room one", "room two", "room three", "free the piece", "liberate", "lure",
                   "visualize", "visualise", "promote", "promotes", "perpetual", "sac", "sacrifices", "pins", "pinned",
                   "forks", "skewers", "threats", "exchanges", "weaknesses", "weak pawn", "holes", "attraction", "deflect",
                   "interfere", "undermine", "restrict", "simplify", "blockader", "blockaded", "compensation", "spices"}
# words whose glossary meaning is enough everywhere; they are not listed as "met before their full lesson"
BASIC_TERMS = {"check", "checkmate", "castling", "threat", "attack", "plan", "target", "exchange", "the exchange", "endgame",
               "principle", "centre", "space", "weakness", "tempo", "development", "calculation", "evaluation", "variation",
               "candidate move", "room", "hat", "trap", "sacrifice", "combination", "tactic", "active piece", "file", "rank",
               "diagonal", "kingside", "queenside", "major piece", "minor piece", "notation", "fen", "ply", "promotion",
               "king safety", "pawn structure", "attackers and defenders", "forcing move", "quiet position", "theory",
               "compensation", "imbalance", "point system", "repertoire"}

LEAD_NUM = re.compile(r"^\s*(\d{1,3}[.)]|[-*•])\s+")


def norm(s):
    s = LEAD_NUM.sub("", s.strip())
    return re.sub(r"\s+", " ", s).strip()


def words(s):
    return set(re.findall(r"[a-z0-9]+", s.lower()))


def unit_key(u):
    m = re.search(r"(\d+)", u["uid"])
    n = int(m.group(1)) if m else 0
    return (COURSE_RANK.index(u["course"]), u["uid"][0] != "L", n, u["uid"])


def short_ref(u):
    uid = u["uid"]
    if uid == "PRE":
        uid = "intro"
    return f"{u['course']} {uid}"


def caps_lead(text):
    """The all-caps lead of a point ('A KNIGHT ON THE RIM IS DIM.')"""
    t = norm(text)
    m = re.match(r"^([A-Z0-9][A-Z0-9 ,'’\-:;()/+&=<>%]{6,}?[A-Z0-9)])(?:\.|:|\s—|\s-\s|$)", t)
    if not m:
        return None
    lead = m.group(1).strip()
    letters = [c for c in lead if c.isalpha()]
    if len(letters) < 8 or sum(c.isupper() for c in letters) / len(letters) < 0.9 or len(lead.split()) < 3:
        return None
    return lead[0] + lead[1:].lower()


def main():
    concepts = T.C
    order = {c["slug"]: i for i, c in enumerate(concepts)}
    uid_of = {c["slug"]: f"U{i + 1:03d}" for i, c in enumerate(concepts)}
    parts = dict(T.PARTS)
    units_by = defaultdict(list)
    units = {u["id"]: u for u in SRC["units"]}
    for u in SRC["units"]:
        units_by[ASSIGN[u["id"]]].append(u)
    for k in units_by:
        units_by[k].sort(key=unit_key)

    # global example dedup: identical example text appears once, in the first lesson that uses it
    seen_examples = {}
    item_rows = []
    unit_rows = []
    lessons = []

    for ci, c in enumerate(concepts):
        U = uid_of[c["slug"]]
        us = units_by.get(c["slug"], [])
        merged = defaultdict(list)  # role -> list of entries {text, refs:[...], ids:[...]}
        special = []  # (heading, entries)
        examples = []
        for u in us:
            ref = short_ref(u)
            unit_rows.append([u["id"], COURSE_FILE[u["course"]], u["uid"], u["title"], U, c["title"]])
            for sec in u["sections"]:
                if sec["kind"] == "example":
                    for it in sec["items"]:
                        key = norm(it["text"])
                        if key in seen_examples:
                            first = seen_examples[key]
                            examples.append({"kind": "dup", "head": sec["name"], "ref": ref, "ids": [it["id"]], "first": first})
                            item_rows.append([it["id"], U, "examples", "merged-into", first["id"], ""])
                        else:
                            n = len([e for e in examples if e["kind"] == "ex"]) + 1
                            e = {"kind": "ex", "head": sec["name"], "ref": ref, "ids": [it["id"]], "text": it["text"], "n": n, "U": U}
                            seen_examples[key] = {"id": it["id"], "U": U, "n": n}
                            examples.append(e)
                            item_rows.append([it["id"], U, "examples", "kept", "", f"Example {n}"])
                    continue
                role = ROLE.get(sec["name"])
                if sec["name"] in ("INDEX", "CONTENTS"):
                    role = "sources"
                if role is None:
                    # a named sub-section of its own (course 7 L5X/L5Y, course 9 system/drills)
                    entries = []
                    for it in sec["items"]:
                        entries.append({"text": it["text"], "refs": [ref], "ids": [it["id"]]})
                        item_rows.append([it["id"], U, "special", "kept", "", sec["name"]])
                    special.append((sec["name"].title() + f" ({ref})", entries))
                    continue
                for it in sec["items"]:
                    nt = norm(it["text"])
                    bag = merged[role]
                    dup = None
                    if role not in ("sources",):
                        w = words(nt)
                        for e in bag:
                            en = e["norm"]
                            if nt == en or (len(nt) > 40 and (nt in en)):
                                dup = e
                                break
                            ew = e["words"]
                            if len(w) > 6 and len(ew) > 6:
                                j = len(w & ew) / len(w | ew)
                                if j >= 0.85 and w <= ew:
                                    dup = e
                                    break
                    if dup is not None:
                        dup["refs"].append(ref)
                        dup["ids"].append(it["id"])
                        item_rows.append([it["id"], U, role, "merged-into", dup["ids"][0], ""])
                    else:
                        bag.append({"text": it["text"], "norm": nt, "words": words(nt), "refs": [ref], "ids": [it["id"]]})
                        item_rows.append([it["id"], U, role, "kept", "", ""])

        # key rules: PRINCIPLES TO REMEMBER items + caps leads of the points, deduplicated
        leads = []
        for e in merged.get("points", []) + merged.get("decision", []):
            ld = caps_lead(e["text"])
            if ld:
                lw = words(ld)
                if not any(len(lw & words(x[0])) / max(1, len(lw | words(x[0]))) > 0.7 for x in leads):
                    leads.append((ld, e["refs"][0]))
        lessons.append({"U": U, "slug": c["slug"], "title": c["title"], "part": c["part"],
                        "partname": parts[c["part"]], "terms": c["terms"],
                        "units": [u["id"] for u in us], "merged": merged, "special": special,
                        "examples": examples, "leads": leads})

    write_all(lessons, units, item_rows, unit_rows, uid_of)


XREF = {}  # (course, lesson id) -> U id, filled in write_all


def annotate(body, course):
    """Point an in-course reference such as (L17) or (G33) at its unified lesson."""
    def rep(m):
        key = m.group(1)
        tgt = XREF.get((course, key)) or (XREF.get(("P37", key)) if course == "C1" and key[0] != "L" else None)
        return f"{key} [→{tgt}]" if tgt else key
    pat = r"(?<![A-Za-z0-9])(L\d+[XY]?|[PNBRQKG]\d{1,2})(?![A-Za-z0-9])" if course == "C1" else r"(?<![A-Za-z0-9])(L\d+[XY]?)(?![A-Za-z0-9])"
    return re.sub(pat, rep, body)


def fmt_item(text, n=None, course=None):
    body = norm(text)
    if course:
        body = annotate(body, course)
    return (f"{n}. " if n else "- ") + body


def render_examples(L, lessons_by_U):
    out = []
    for e in L["examples"]:
        if e["kind"] == "ex":
            head = re.sub(r"^EXAMPLE\s*\d*[A-Z]?\s*[-–—:]?\s*", "", e["head"]).strip()
            out.append(f"### Example {e['n']}{' · ' + head if head else ''} `[{e['ref']}]`\n")
            out.append("```text\n" + e["text"].rstrip() + "\n```\n")
        else:
            f = e["first"]
            out.append(f"- {e['head'].title()} `[{e['ref']}]` is the same position and line as {f['U']} Example {f['n']}" + (" in this lesson." if f["U"] == L["U"] else f" ([{f['U']}]({lessons_by_U[f['U']]['relpath_from'][L['part']]}))."))
    out.append("")
    return out


def lesson_md(L, units, prev_terms_index, lessons_by_U):
    out = []
    out.append(f"# {L['U']} · {L['title']}\n")
    out.append(f"*Part {L['part']}: {L['partname']}*\n")
    refs = [f"{units[i]['course']} {units[i]['uid']} *{units[i]['title'].title()}*" for i in L["units"]]
    if L.get("builds_on"):
        out.append("**Builds on:** " + ", ".join(f"[{b}]({lessons_by_U[b]['relpath_from'][L['part']]}) {lessons_by_U[b]['title']}" for b in L["builds_on"]) + "\n")
    else:
        out.append("**Builds on:** nothing; this lesson can be read first.\n")
    if L.get("forward"):
        out.append("**Terms met here before their full lesson** (their basic meaning is in [U001](" + lessons_by_U["U001"]["relpath_from"][L["part"]] + "), the glossary): " + "; ".join(f"*{t}* → [{u}]({lessons_by_U[u]['relpath_from'][L['part']]})" for t, u in L["forward"]) + ".\n")
    out.append(f"**Merges {len(refs)} source lesson{'s' if len(refs) != 1 else ''}:** " + "; ".join(refs) + "\n")
    if L["U"] in MERGED:
        doc = MERGED[L["U"]]
        out.append("*Merged edition: the points of every source lesson are rewritten into single statements. Each statement keeps every detail of the source points listed in its tag; `traceability/merged.csv` maps every source point to its statement.*\n")
        k = 0
        for sec in doc["sections"]:
            out.append(f"## {sec['title']}\n")
            for st in sec["items"]:
                k += 1
                refs = []
                for pat in st["covers"]:
                    parts = pat.split(".")
                    refs.append(f"{parts[0]} {parts[1]}")
                out.append(f"{k}. {st['text']} `[{', '.join(dict.fromkeys(refs))}]`")
            out.append("")
        for role, title in ROLE_TITLES:
            if role not in ("examples", "sources"):
                continue
            if role == "examples" and L["examples"]:
                out.append(f"## {title}\n")
                out += render_examples(L, lessons_by_U)
            if role == "sources" and L["merged"].get("sources"):
                out.append(f"## {title}\n")
                for e in L["merged"]["sources"]:
                    out.append(f"- `[{', '.join(e['refs'])}]` {norm(e['text'])}")
                out.append("")
        return "\n".join(out) + "\n"
    if L["leads"]:
        out.append("## Key rules\n")
        for ld, ref in L["leads"]:
            out.append(f"- {ld}. `[{ref}]`")
        out.append("")
    for role, title in ROLE_TITLES:
        if role == "special":
            if L["special"]:
                out.append(f"## {title}\n")
                for head, entries in L["special"]:
                    out.append(f"### {head}\n")
                    for e in entries:
                        m = re.match(r"^\s*(\d{1,3})[.)]\s", e["text"])
                        out.append(fmt_item(e["text"], int(m.group(1)) if m else None, e["refs"][0].split()[0]))
                    out.append("")
            continue
        if role == "examples":
            if L["examples"]:
                out.append(f"## {title}\n")
                out += render_examples(L, lessons_by_U)
            continue
        entries = L["merged"].get(role, [])
        if not entries:
            continue
        out.append(f"## {title}\n")
        if role == "sources":
            for e in entries:
                out.append(f"- `[{', '.join(e['refs'])}]` {norm(e['text'])}")
        else:
            for k, e in enumerate(entries, 1):
                tag = ", ".join(dict.fromkeys(e["refs"]))
                course = None if L["slug"] == "course-frame" else e["refs"][0].split()[0]
                out.append(f"{fmt_item(e['text'], k, course)} `[{tag}]`")
        out.append("")
    return "\n".join(out) + "\n"


def write_all(lessons, units, item_rows, unit_rows, uid_of):
    # cross references: (course, lesson id) -> unified lesson
    for r in unit_rows:
        u = units[r[0]]
        XREF[(u["course"], u["uid"])] = r[4]
    # prerequisite analysis: every glossary term -> the lesson that teaches it in full
    idx = {L["slug"]: i for i, L in enumerate(lessons)}
    term_def = []
    for term, aliases, _d, slug in GL.G:
        names = [term] + [a for a in aliases if a.lower() not in GENERIC_ALIASES]
        term_def.append((term, names, idx[slug]))
    def lesson_text(L):
        parts = []
        for role, es in L["merged"].items():
            if role != "sources":
                parts += [e["text"] for e in es]
        for _, es in L["special"]:
            parts += [e["text"] for e in es]
        return "\n".join(parts)
    examples_text = lambda L: "\n".join(e.get("text", "") for e in L["examples"])
    for i, L in enumerate(lessons):
        if L["slug"] == "glossary":
            L["builds_on"], L["forward"] = [], []
            continue
        txt = lesson_text(L)
        full = txt + "\n" + examples_text(L)
        builds, fwd = set(), []
        for term, names, j in term_def:
            if j == i:
                continue
            pat = r"(?<![A-Za-z])(" + "|".join(re.escape(n) for n in names) + r")(?![A-Za-z])"
            if j < i and re.search(pat, full, re.I):
                builds.add(lessons[j]["U"])
            elif j > i and term.lower() not in BASIC_TERMS and re.search(pat, txt, re.I):
                fwd.append((term, lessons[j]["U"]))
        builds.add("U001")
        L["builds_on"] = sorted(builds)
        L["forward"] = sorted(set(fwd), key=lambda x: (x[1], x[0]))
    for L in lessons:
        L["dir"] = f"part-{int(L['part']):02d}"
        L["file"] = f"{L['U']}-{L['slug']}.md"
    by_U = {L["U"]: L for L in lessons}
    parts_dirs = {L["part"]: L["dir"] for L in lessons}
    for L in lessons:
        L["relpath_from"] = {p: (L["file"] if d == L["dir"] else f"../{L['dir']}/{L['file']}") for p, d in parts_dirs.items()}

    lroot = ROOT / "lessons"
    if lroot.exists():
        for f in lroot.rglob("*.md"):
            f.unlink()
    for L in lessons:
        d = lroot / L["dir"]
        d.mkdir(parents=True, exist_ok=True)
        if L["slug"] == "glossary":
            text = glossary_md(L, by_U)
        else:
            text = lesson_md(L, units, None, by_U)
            if L["slug"] == "course-frame":
                intro = (HERE / "intro.md").read_text(encoding="utf-8")
                text = text.replace("## Rules to remember", intro + "\n## Rules to remember", 1) if "## Rules to remember" in text else text.replace("\n## ", "\n" + intro + "\n## ", 1)
        (d / L["file"]).write_text(text, encoding="utf-8")

    # syllabus
    syl = ["# Syllabus of the unified chess course\n",
           "Every unified lesson in teaching order. Ids are stable: cite them as `U###`.",
           "Each line lists the source lessons it merges (course code and lesson id; see README for the course codes).\n"]
    cur = None
    for L in lessons:
        if L["part"] != cur:
            cur = L["part"]
            syl.append(f"\n## Part {cur}: {L['partname']}\n")
        src = ", ".join(f"{units[i]['course']} {units[i]['uid']}" for i in L["units"])
        nex = len([e for e in L["examples"] if e["kind"] == "ex"])
        syl.append(f"- **[{L['U']}](lessons/{L['dir']}/{L['file']})** {L['title']} · {len(L['units'])} source lessons, {nex} examples · {src}")
    (ROOT / "SYLLABUS.md").write_text("\n".join(syl) + "\n", encoding="utf-8")

    tdir = ROOT / "traceability"
    tdir.mkdir(exist_ok=True)
    with open(tdir / "units.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["source_unit", "source_file", "source_lesson", "source_title", "unified_lesson", "unified_title"])
        w.writerows(sorted(unit_rows, key=lambda r: unit_key(units[r[0]])))
    with open(tdir / "items.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["source_item", "unified_lesson", "section", "status", "merged_into", "label"])
        w.writerows(item_rows)
    # source lesson -> unified, in source order (markdown), one file per course
    md = ["# Source lesson → unified lesson map\n",
          "Every lesson of every source file, in the source file's own order, with the unified lesson that holds all of it.\n"]
    for code in [c["code"] for c in SRC["courses"]]:
        md.append(f"\n## {code}: {COURSE_FILE[code]}\n")
        md.append("| Source | Title | Unified lesson |\n|---|---|---|")
        for r in unit_rows_sorted(unit_rows, units, code):
            L = by_U[r[4]]
            md.append(f"| {r[2]} | {r[3].title()} | [{r[4]}](../lessons/{L['dir']}/{L['file']}) {L['title']} |")
    (tdir / "SOURCE_TO_UNIFIED.md").write_text("\n".join(md) + "\n", encoding="utf-8")

    with open(tdir / "merged.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["unified_lesson", "statement", "source_item"])
        rows_ = list(csv.DictReader(open(tdir / "items.csv", encoding="utf-8")))
        for U, doc in MERGED.items():
            cov, unc, unk = MG.coverage(doc, MG.lesson_points(rows_, U))
            for iid, sts in cov.items():
                for n_ in sts:
                    w.writerow([U, n_, iid])
    slim = [{"U": L["U"], "slug": L["slug"], "title": L["title"], "part": L["part"], "path": f"lessons/{L['dir']}/{L['file']}",
             "units": L["units"], "builds_on": L["builds_on"], "forward": L["forward"], "terms": L["terms"],
             "leads": L["leads"]} for L in lessons]
    (ROOT / "data/build.json").write_text(json.dumps(slim, indent=1, ensure_ascii=False), encoding="utf-8")
    nf = sum(1 for L in lessons if L["forward"])
    print(f"lessons={len(lessons)} items={len(item_rows)} units={len(unit_rows)} lessons_with_forward_refs={nf}")


def glossary_md(L, by_U):
    out = [f"# {L['U']} · {L['title']}\n", f"*Part {L['part']}: {L['partname']}*\n",
           "**Builds on:** nothing. Read this lesson first.\n",
           "This lesson is added by the unified course. It gives the basic meaning of every term the course uses, "
           "in the order a beginner meets them, and each definition uses only words defined above it. "
           "When a later lesson mentions a term before the lesson that teaches it in full, this basic meaning is all "
           "it relies on, so no lesson ever depends on a lesson that comes after it.\n",
           "| # | Term | Also written | Basic meaning | Full lesson |", "|---|---|---|---|---|"]
    for k, (term, aliases, d, slug) in enumerate(GL.G, 1):
        T_ = next(x for x in by_U.values() if x["slug"] == slug)
        out.append(f"| {k} | **{term}** | {', '.join(aliases)} | {d} | [{T_['U']}]({T_['relpath_from'][L['part']]}) |")
    return "\n".join(out) + "\n"


def unit_rows_sorted(rows, units, code):
    rs = [r for r in rows if units[r[0]]["course"] == code]
    return sorted(rs, key=lambda r: units[r[0]]["line"])


if __name__ == "__main__":
    main()
