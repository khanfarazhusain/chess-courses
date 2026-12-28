#!/usr/bin/env python3
"""Print the theory of one lesson (headings and numbered points, with their ids) as the input for the
simple-language rewrite. Examples are not printed: they are not rewritten.

    python3 unified-course/tools/simple_input.py U030
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def theory(U):
    sys.path.insert(0, str(ROOT / 'unified-course' / 'tools'))
    from verify_simple import lesson_md
    return lesson_md(U)


def main():
    for U in sys.argv[1:]:
        d = theory(U)
        print(f"# {U} · {d['title']}")
        for s in d['secs']:
            print(f"\n## {s['h']}")
            for it in s['items']:
                if it['k'] == 'pt':
                    print(f"\n[{it['id']}] {it['x']}")
                elif it['k'] == 'para':
                    print(f"\n[para] {it['x']}")
                elif it['k'] == 'gl':
                    print(f"\n[{it['id']}] {it['term']} ({it['alts']}): {it['def']}")
        print()


if __name__ == '__main__':
    main()
