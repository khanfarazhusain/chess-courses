#!/usr/bin/env python3
"""Parse the 14 source course files into units, sections, points and examples.

Output: unified-course/data/sources.json

A *unit* is one source lesson (or one principle, rule section, drill, preamble
block). Every unit is split into *sections* (SOURCE, WHAT IT SAYS, PROCESS,
TIPS, BEST USE, CONTRARY, EXAMPLE n, and any other all-caps heading). Every
section is split into *items*: a numbered point, a bullet, or a paragraph.
Every item gets a stable id: <course>.<unit>.<section-index>.<item-index>.
Examples are kept whole (one item per example) because an example is only
complete with its position, line, idea and source together.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

COURSES = [
    # (code, file, short name)
    ("C1", "chess course.txt", "Chess Course (13 courses in 1)"),
    ("P37", "37 vital chess principles.txt", "37 Vital Chess Principles"),
    ("C2", "chess course 2.txt", "Course 2: the universal style"),
    ("C3", "chess course 3.txt", "Course 3: count, don't feel"),
    ("C4", "chess course 4.txt", "Course 4: pawn-structure decisions"),
    ("C5", "chess course 5 (chess tactics).txt", "Course 5: chess tactics"),
    ("C6", "chess course 6 (middle game plans).txt", "Course 6: middlegame plans"),
    ("C7", "chess course 7 (how to play a game).txt", "Course 7: how to play a game"),
    ("C8", "chess course 8 (calculation and evaluation).txt", "Course 8: calculation and evaluation"),
    ("C9", "chess course 9(GM technique).txt", "Course 9: GM technique"),
    ("C10", "chess course 10 (chess opening principles).txt", "Course 10: opening principles"),
    ("C11", "chess course 11 (The Complete Guide to Chess Endgames).txt", "Course 11: endgames"),
    ("C12", "chess course 12 (sharpen your tactics with GM).txt", "Course 12: sharpen your tactics"),
    ("C13", "chess course 13 (not only cct).txt", "Course 13: not only CCT"),
    ("C14", "chess course 14 (new calculation course).txt", "Course 14: new calculation course"),
]

RULE = re.compile(r"^[=\-]{20,}\s*$")
UNIT_HDR = re.compile(r"^([A-Z]{1,2}\d+[A-Z]?)\.\s+(\S.*)$")
C7_RULE_SEC = re.compile(r"^([A-G])\.\s+([A-Z][A-Z0-9 ,:()/'.-]+)$")
SEC_HDR = re.compile(r"^([A-Z][A-Z0-9 ,:;()/'&+?!.-]{1,80})$")
EX_HDR = re.compile(r"^(EXAMPLE\s*\d*[A-Z]?\b.*)$")
NUM_ITEM = re.compile(r"^\s{0,4}(\d{1,3})[.)]\s+\S")
BULLET = re.compile(r"^\s{0,6}[-*•]\s+\S")


def is_upper_title(s, thr=0.85):
    letters = [c for c in s if c.isalpha()]
    return bool(letters) and sum(c.isupper() for c in letters) / len(letters) > thr


def split_units(code, text):
    lines = text.splitlines()
    starts = []  # (line_no, unit_id, title)
    for i, ln in enumerate(lines):
        m = UNIT_HDR.match(ln)
        if m and is_upper_title(m.group(2), 0.6):
            starts.append((i, m.group(1), m.group(2).strip()))
            continue
        if code == "C7":
            m = C7_RULE_SEC.match(ln)
            if m and i < 230:
                starts.append((i, "R" + m.group(1), "RULES " + m.group(1) + ". " + m.group(2).strip()))
        # standalone blocks introduced by a rule line then a caps title (e.g. PRACTICAL PART, chapter heads)
        if i > 0 and RULE.match(lines[i - 1]) and SEC_HDR.match(ln.strip()) and not UNIT_HDR.match(ln) \
                and ln.strip() not in ("INDEX", "END OF FILE") and i + 1 < len(lines) and RULE.match(lines[i + 1]) \
                and i > 8:
            starts.append((i, "X" + str(i), ln.strip()))
    starts.sort()
    units = []
    # preamble
    first = starts[0][0] if starts else len(lines)
    pre = lines[:first]
    units.append(("PRE", "PREAMBLE AND INDEX", 0, pre))
    for k, (i, uid, title) in enumerate(starts):
        end = starts[k + 1][0] if k + 1 < len(starts) else len(lines)
        units.append((uid, title, i, lines[i + 1:end]))
    return units


def clean_block(lines):
    out = [l.rstrip() for l in lines]
    while out and (not out[0].strip() or RULE.match(out[0])):
        out.pop(0)
    while out and (not out[-1].strip() or RULE.match(out[-1]) or out[-1].strip() == "END OF FILE"):
        out.pop()
    return out


def split_sections(body):
    secs = []
    cur_name, cur = "BODY", []
    for ln in body:
        s = ln.strip()
        if RULE.match(ln):
            continue
        if ln and not ln[0].isspace() and (EX_HDR.match(s) or (SEC_HDR.match(s) and is_upper_title(s)) or
                                           (s.startswith("EXAMPLE") )):
            if cur_name != "BODY" or any(x.strip() for x in cur):
                secs.append((cur_name, cur))
            cur_name, cur = s, []
        else:
            cur.append(ln)
    secs.append((cur_name, cur))
    return [(n, clean_block(c)) for n, c in secs if n != "BODY" or any(x.strip() for x in c)]


def split_items(lines):
    items, cur = [], []

    def flush():
        if cur and any(x.strip() for x in cur):
            items.append("\n".join(cur).strip("\n"))
        cur.clear()

    for ln in lines:
        if not ln.strip():
            flush()
            continue
        if NUM_ITEM.match(ln) or BULLET.match(ln):
            flush()
        cur.append(ln)
    flush()
    return items


def norm(s):
    return re.sub(r"\s+", " ", s).strip()


def main():
    data = {"courses": [], "units": []}
    for code, fname, short in COURSES:
        text = (ROOT / fname).read_text(encoding="utf-8", errors="replace")
        data["courses"].append({"code": code, "file": fname, "name": short, "chars": len(text)})
        for uid, title, line, body in split_units(code, text):
            body = clean_block(body)
            unit = {"id": f"{code}.{uid}", "course": code, "uid": uid, "title": title,
                    "line": line + 1, "sections": []}
            for si, (sname, slines) in enumerate(split_sections(body)):
                is_ex = sname.startswith("EXAMPLE")
                if is_ex:
                    items = ["\n".join(slines)] if slines else []
                else:
                    items = split_items(slines)
                sec = {"name": sname, "kind": "example" if is_ex else "text", "items": []}
                for ii, it in enumerate(items):
                    sec["items"].append({"id": f"{code}.{uid}.{si}.{ii}", "text": it})
                unit["sections"].append(sec)
            data["units"].append(unit)
    out = ROOT / "unified-course" / "data" / "sources.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(data, indent=1, ensure_ascii=False), encoding="utf-8")
    n_items = sum(len(s["items"]) for u in data["units"] for s in u["sections"])
    n_ex = sum(len(s["items"]) for u in data["units"] for s in u["sections"] if s["kind"] == "example")
    print(f"units={len(data['units'])} items={n_items} examples={n_ex}")


if __name__ == "__main__":
    main()
