"""Assign every source unit to one unified lesson.

Score = 10 x (title regex hit) + content regex hits in SOURCE/WHAT IT SAYS.
Manual overrides (overrides.py) win over the score. Output: data/assign.json
"""
import json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import taxonomy as T
try:
    from overrides import OVERRIDES
except ImportError:
    OVERRIDES = {}

ROOT = Path(__file__).resolve().parents[1]
d = json.loads((ROOT / "data/sources.json").read_text())
concepts = T.C
for c in concepts:
    c["_t"] = re.compile(c["tre"], re.I) if c["tre"] else None
    c["_c"] = re.compile(c["cre"], re.I) if c["cre"] else None

def head_text(u):
    out = []
    for s in u["sections"]:
        if s["name"] in ("SOURCE", "WHAT IT SAYS", "RULE", "WHY", "BODY", "THE DECISION"):
            out += [i["text"] for i in s["items"]]
    return "\n".join(out)

GENERIC = re.compile(r"^the (queen|rook|knight|bishop|pawn|king) (check|capture|move|sacrifice|that|gives)|^the castle|^the (knight|bishop|rook|queen) (takes|capture)", re.I)
# theme named in the SOURCE line of a C8 puzzle lesson -> concept (first match wins)
THEMES = [
    ("last-move", r"weakness of the last move|downside of the last move"),
    ("common-squares", r"common square|shared square|mutual square"),
    ("liberation", r"liberat"),
    ("lock-king", r"\bcage|\block"),
    ("pin-exploit", r"\bpin\b|pinned"),
    ("skewer", r"skewer"),
    ("blockade-tactic", r"blockad"),
    ("promotion-tactics", r"promot|queens on"),
    ("drawing-tactics", r"\bdraws?\b|perpetual|stalemate"),
    ("candidate-order", r"major threat|threat of mate"),
    ("interference", r"interfer"),
    ("deflection", r"deflect|drag"),
    ("remove-guard", r"defender|guard"),
    ("downsides", r"downside"),
    ("calc-when-eval", r"evaluation of the final"),
]
assign = {}
scores = {}
for u in d["units"]:
    if u["id"] in OVERRIDES:
        assign[u["id"]] = OVERRIDES[u["id"]]; continue
    if u["uid"] == "PRE" or (u["uid"].startswith("X") and not any(s["items"] for s in u["sections"])):
        assign[u["id"]] = "course-frame"; continue
    title = u["title"]
    if u["course"] == "C8" and GENERIC.search(title):
        src = " ".join(i["text"] for sec in u["sections"] if sec["name"] == "SOURCE" for i in sec["items"])
        src = re.sub(r"\s+", " ", src)
        hit = None
        for slug, rx in THEMES:
            if re.search(rx, src, re.I):
                hit = slug; break
        if hit:
            assign[u["id"]] = hit; continue
    ht = head_text(u)
    best = []
    for idx, c in enumerate(concepts):
        sc = 0
        if c["_t"] and c["_t"].search(title):
            sc += 10
        if c["_c"]:
            sc += min(len(c["_c"].findall(ht)), 6)
        if sc:
            best.append((sc, -idx, c["slug"]))
    best.sort(reverse=True)
    assign[u["id"]] = best[0][2] if best else "UNASSIGNED"
    scores[u["id"]] = best[:3]
(ROOT / "data/assign.json").write_text(json.dumps({"assign": assign, "top3": scores}, indent=1))
from collections import Counter
cnt = Counter(assign.values())
print("unassigned", cnt.get("UNASSIGNED", 0))
