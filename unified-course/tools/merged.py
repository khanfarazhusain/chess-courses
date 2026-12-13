"""Load the hand-merged lesson files (merged/U###.yaml) and check their coverage."""
import csv
import fnmatch
from pathlib import Path

import re

UC = Path(__file__).resolve().parents[1]
NON_POINT = {"examples", "sources"}


def load():
    out = {}
    for f in sorted((UC / "merged").glob("U*.md")):
        out[f.stem] = parse(f.read_text(encoding="utf-8"))
    return out


def parse(text):
    """'## title' starts a section, '- text' a statement, '  @ id, id' its covers."""
    doc = {"sections": []}
    for line in text.splitlines():
        if line.startswith("## "):
            doc["sections"].append({"title": line[3:].strip(), "items": []})
        elif line.startswith("- "):
            doc["sections"][-1]["items"].append({"text": line[2:].strip(), "covers": []})
        elif line.strip().startswith("@ "):
            doc["sections"][-1]["items"][-1]["covers"] += [c.strip() for c in line.strip()[2:].split(",") if c.strip()]
    return doc


def lesson_points(rows, U):
    """Kept point ids of a lesson (every non-example, non-source item printed in it)."""
    return [r["source_item"] for r in rows if r["unified_lesson"] == U and r["status"] == "kept" and r["section"] not in NON_POINT]


def coverage(doc, ids):
    """Map every id to the statement numbers that cover it; return (map, uncovered, unknown patterns)."""
    cov = {i: [] for i in ids}
    unknown = []
    n = 0
    for sec in doc["sections"]:
        for st in sec["items"]:
            n += 1
            for pat in st["covers"]:
                hit = [i for i in ids if fnmatch.fnmatchcase(i, pat)]
                if not hit:
                    unknown.append(pat)
                for i in hit:
                    cov[i].append(n)
    return cov, [i for i, v in cov.items() if not v], unknown


if __name__ == "__main__":
    rows = list(csv.DictReader(open(UC / "traceability/items.csv", encoding="utf-8")))
    for U, doc in load().items():
        cov, unc, unk = coverage(doc, lesson_points(rows, U))
        print(U, "points", len(cov), "uncovered", unc, "unknown", unk)
