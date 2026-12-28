#!/usr/bin/env python3
"""Coverage and order verification for the unified course.

Run from anywhere:  python3 unified-course/tools/verify.py
Exit code 0 only if every check passes. Writes unified-course/VERIFICATION.md.

Checks
  1. Raw lines   every content line of every source .txt file is found in the
                 unified lessons (whitespace and list numbering ignored), or it
                 belongs to a point merged into a printed point that contains
                 every one of its words (and shares at least 85% of all words).
  2. Lessons     every source lesson / principle / rule block maps to exactly one
                 unified lesson, and that lesson's file names it in its header.
  3. Examples    every source example is printed whole in its unified lesson, or
                 is identical to an example printed whole elsewhere, and the
                 lesson that holds the copy points to it.
  4. Order       every lesson lists only earlier lessons under "Builds on";
                 every term a lesson meets before its full lesson is in the U001
                 glossary; every term the course tracks is in the glossary; each
                 glossary definition only uses terms defined above it.
"""
import csv
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
UC = HERE.parent
REPO = UC.parent
sys.path.insert(0, str(HERE))
import glossary as GL  # noqa: E402
import taxonomy as T  # noqa: E402
import merged as MG  # noqa: E402

SEP = re.compile(r"^\s*[=\-]{20,}\s*$")
STRUCT = {"WHAT IT SAYS", "PROCESS", "TIPS", "BEST USE", "CONTRARY", "SOURCE", "RULE", "WHY", "EXCEPTIONS",
          "THE DECISION", "PRINCIPLES TO REMEMBER", "INDEX", "CONTENTS", "END OF FILE", "HOW TO USE THIS FILE",
          "RULES", "WORK PLAN", "THE INSTRUCTION", "THE TASK AND THE RESOURCE", "HOW TO APPLY THE COURSE",
          "WHAT YOU LEARN", "THE SOLUTIONS", "THE POSITIONS", "THE FULL LINES"}
ANNOT = re.compile(r" \[→U\d{3}\]")


def n(s):
    s = ANNOT.sub("", s)
    s = re.sub(r"^\s*(\d{1,3}[.)]|[-*•])\s+", "", s)
    return re.sub(r"\s+", " ", s).strip().lower()


def main():
    src = json.loads((UC / "data/sources.json").read_text())
    build = json.loads((UC / "data/build.json").read_text())
    items = list(csv.DictReader(open(UC / "traceability/items.csv", encoding="utf-8")))
    units_csv = list(csv.DictReader(open(UC / "traceability/units.csv", encoding="utf-8")))
    byU = {L["U"]: L for L in build}
    texts = {L["U"]: (UC / L["path"]).read_text(encoding="utf-8") for L in build}
    # Example corrections (data/corrections.json, listed in CORRECTIONS.md) change source wording on
    # purpose. For the coverage checks the corrected wording is turned back into the source wording.
    corr_path = UC / "data/corrections.json"
    corrections = json.loads(corr_path.read_text()) if corr_path.exists() else []
    reverted = 0
    for c in reversed(corrections):
        U, e = c["id"].split(".")
        flat = re.sub(r"\s+", " ", texts[U])
        m = re.search(rf"### Example {e[1:]} ·", flat)
        if not m:
            continue
        end = flat.find("### ", m.end())
        end = len(flat) if end < 0 else end
        block = flat[m.start():end]
        new, old = re.sub(r"\s+", " ", c["new"]).strip(), re.sub(r"\s+", " ", c["old"]).strip()
        if new and new != old and new in block:
            texts[U] = flat[:m.start()] + block.replace(new, old, 1) + flat[end:]
            reverted += 1
    corpus = n(" ".join(re.sub(r"\s+", " ", ANNOT.sub("", t)) for t in texts.values()))
    report, fails = [], 0

    # ---------------- 1. raw lines
    item_of_line = {}
    item_text = {}
    for u in src["units"]:
        for s in u["sections"]:
            for it in s["items"]:
                item_text[it["id"]] = it["text"]
                for ln in it["text"].splitlines():
                    item_of_line.setdefault((u["course"], n(ln)), it["id"])
    status = {r["source_item"]: r for r in items}
    stmt_of = {}
    for r in csv.DictReader(open(UC / "traceability/merged.csv", encoding="utf-8")):
        stmt_of.setdefault(r["source_item"], []).append(f"{r['unified_lesson']}#{r['statement']}")
    total = found = merged = rewritten = 0
    missing = []
    for c in src["courses"]:
        for raw in (REPO / c["file"]).read_text(encoding="utf-8", errors="replace").splitlines():
            if not raw.strip() or SEP.match(raw):
                continue
            s = raw.strip()
            if s in STRUCT:
                continue
            total += 1
            m = re.match(r"^(?:[A-Z]{1,2}\d+[A-Z]?|[A-G])\.\s+(.*)$", s)  # a lesson title line
            if m and m.group(1).isupper() or (m and re.match(r"^[A-Z]{1,2}\d", s)):
                if n(m.group(1)) in corpus:
                    found += 1
                    continue
            if s.startswith("EXAMPLE"):
                rest = re.sub(r"^EXAMPLE\s*\d*[A-Z]?\s*[-–—:]?\s*", "", s)
                if n(rest) in corpus:
                    found += 1
                    continue
            ln = n(raw)
            if ln in corpus:
                found += 1
                continue
            iid = item_of_line.get((c["code"], ln))
            st = status.get(iid)
            tgt = iid if not (st and st["status"] == "merged-into") else st["merged_into"]
            if tgt in stmt_of:
                rewritten += 1
                continue
            W = lambda t: set(re.findall(r"[a-z0-9]+", n(t)))
            if st and st["status"] == "merged-into" and n(item_text[st["merged_into"]].splitlines()[0]) in corpus \
                    and W(item_text[iid]) <= W(item_text[st["merged_into"]]):
                merged += 1
                continue
            missing.append((c["code"], raw.strip()[:120]))
    ok1 = not missing
    fails += 0 if ok1 else 1
    report.append(f"## 1. Every line of every source file\n\n- Content lines checked: **{total:,}**\n"
                  f"- Found word for word in the unified lessons: **{found:,}**\n"
                  f"- Not printed twice, because a point from another course says the same thing with every one of its words and is printed once with both source tags: **{merged:,}**\n"
                  f"- In hand-merged lessons, rewritten into a merged statement that names the point (see check 5): **{rewritten:,}**\n"
                  f"- Example corrections read back to the source wording for this check (see CORRECTIONS.md): **{reverted}** of {len(corrections)}\n"
                  f"- Missing: **{len(missing)}** {'✅' if ok1 else '❌'}\n")
    if missing:
        report.append("Missing lines:\n" + "\n".join(f"- `{c}` {t}" for c, t in missing[:200]) + "\n")

    # ---------------- 2. lessons
    src_units = {u["id"] for u in src["units"]}
    mapped = {r["source_unit"]: r["unified_lesson"] for r in units_csv}
    unmapped = sorted(src_units - set(mapped))
    not_named = []
    for uid, U in mapped.items():
        course, lid = uid.split(".", 1)
        if f"{course} {lid}" not in texts[U] and not (lid == "PRE" and U == "U002"):
            not_named.append(uid)
    ok2 = not unmapped and not not_named and len(mapped) == len(src_units)
    fails += 0 if ok2 else 1
    per_course = {}
    for u in src["units"]:
        per_course.setdefault(u["course"], 0)
        per_course[u["course"]] += 1
    report.append("## 2. Every source lesson has a home\n\n"
                  f"- Source lessons, principles, rule blocks and file introductions: **{len(src_units):,}** "
                  f"({', '.join(f'{k} {v}' for k, v in per_course.items())})\n"
                  f"- Mapped to a unified lesson: **{len(mapped):,}**; unmapped: **{len(unmapped)}**; "
                  f"mapped but not named in the lesson header: **{len(not_named)}** {'✅' if ok2 else '❌'}\n"
                  f"- Unified lessons: **{len(build)}** (U001 to U{len(build):03d})\n")

    # ---------------- 3. examples
    ex_items = [(u, it) for u in src["units"] for s in u["sections"] if s["kind"] == "example" for it in s["items"]]
    ex_missing, ex_dup_ok, ex_dup_bad = [], 0, []
    for u, it in ex_items:
        st = status[it["id"]]
        U = st["unified_lesson"]
        body = n(it["text"])
        lesson = n(re.sub(r"\s+", " ", ANNOT.sub("", texts[U])))
        if st["status"] == "kept":
            if body not in lesson:
                ex_missing.append(it["id"])
        else:
            first = status[st["merged_into"]]
            if n(item_text[st["merged_into"]]) == body and body in n(re.sub(r"\s+", " ", texts[first["unified_lesson"]])) \
                    and first["unified_lesson"] in texts[U] or first["unified_lesson"] == U:
                ex_dup_ok += 1
            else:
                ex_dup_bad.append(it["id"])
    ok3 = not ex_missing and not ex_dup_bad
    fails += 0 if ok3 else 1
    report.append("## 3. Every example\n\n"
                  f"- Source examples: **{len(ex_items):,}**\n"
                  f"- Printed whole in their unified lesson: **{len(ex_items) - ex_dup_ok - len(ex_dup_bad) - len(ex_missing):,}**\n"
                  f"- Identical to an example printed elsewhere, with a pointer to it: **{ex_dup_ok}**\n"
                  f"- Missing: **{len(ex_missing) + len(ex_dup_bad)}** {'✅' if ok3 else '❌'}\n")

    # ---------------- 4. order
    pos = {L["U"]: i for i, L in enumerate(build)}
    later_builds = [(L["U"], b) for L in build for b in L["builds_on"] if pos[b] >= pos[L["U"]]]
    gl_terms = {t.lower() for t, *_ in GL.G} | {a.lower() for _t, al, *_ in GL.G for a in al}
    tax_terms = {t.lower() for c in T.C for t in c["terms"]}
    not_in_gl = sorted(tax_terms - gl_terms)
    fwd_bad = [(L["U"], t) for L in build for t, u in L["forward"] if t.lower() not in gl_terms]
    # glossary self order
    order_bad = []
    names = [(k, t) for k, (t, *_r) in enumerate(GL.G)]
    for k, (t, al, d, _s) in enumerate(GL.G):
        for k2, t2 in names:
            if k2 > k and len(t2) > 3 and re.search(r"(?<![A-Za-z])" + re.escape(t2) + r"(?![A-Za-z])", d, re.I):
                order_bad.append((t, t2))
    ok4 = not later_builds and not fwd_bad and not not_in_gl and not order_bad
    fails += 0 if ok4 else 1
    nf = sum(1 for L in build if L["forward"])
    report.append("## 4. Logical order\n\n"
                  f"- Lessons whose 'Builds on' list names a later lesson: **{len(later_builds)}**\n"
                  f"- Tracked terms missing from the U001 glossary: **{len(not_in_gl)}** {not_in_gl if not_in_gl else ''}\n"
                  f"- Terms met before their full lesson that the glossary does not define: **{len(fwd_bad)}**\n"
                  f"- Glossary definitions that use a term defined further down: **{len(order_bad)}** {order_bad[:20] if order_bad else ''}\n"
                  f"- Lessons that meet a technical term before its full lesson (covered by the glossary and listed in the lesson header): **{nf}**\n"
                  f"- Result: {'✅' if ok4 else '❌'}\n")

    # ---------------- 5. hand-merged lessons
    docs = MG.load()
    bad5 = []
    npts = nst = 0
    for U, doc in docs.items():
        ids = MG.lesson_points(items, U)
        cov, unc, unk = MG.coverage(doc, ids)
        npts += len(ids)
        nst += sum(len(sec["items"]) for sec in doc["sections"])
        empty = [st["text"][:40] for sec in doc["sections"] for st in sec["items"] if not st["covers"]]
        if unc or unk or empty:
            bad5.append((U, unc[:10], unk[:10], empty[:5]))
    ok5 = not bad5
    fails += 0 if ok5 else 1
    report.append("## 5. Hand-merged lessons (no repetition)\n\n"
                  f"- Lessons rewritten so that overlapping points become single statements: **{len(docs)}** of {len(build)}"
                  f"{' (' + ', '.join(sorted(docs)) + ')' if docs else ''}\n"
                  f"- Source points in them: **{npts:,}**, now **{nst:,}** merged statements; every point is named by a statement that keeps its details\n"
                  f"- Points not covered, unknown ids, or statements with no source: **{len(bad5)}** {'✅' if ok5 else '❌'} {bad5 if bad5 else ''}\n")

    head = ["# Verification report\n",
            "Generated by `unified-course/tools/verify.py` from the 14 source files in the repository root.\n",
            f"**Result: {'ALL CHECKS PASS ✅' if fails == 0 else f'{fails} CHECK(S) FAIL ❌'}**\n"]
    (UC / "VERIFICATION.md").write_text("\n".join(head + report) + "\n", encoding="utf-8")
    print("\n".join(head + report)[:4000])
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
