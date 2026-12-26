# runner only: try one idea on top of the app (python3 lab/pz/variant.py <name>)
import sys
def ed(f,a,b):
    s=open(f).read(); assert s.count(a)==1,(f,a); open(f,'w').write(s.replace(a,b))
j='app/engines/adam3/adam-method.js'; c='app/engines/adam3/wasm/adam-method.c'
def near(w):   # moves within w of the best (not only equal) get the deeper look
    ed(j,'    let top = [], best = -INF;\n    try {\n      for (const m of one.moves) {','    let top = [], best = -INF; const vals = [];\n    try {\n      for (const m of one.moves) {')
    ed(j,'const v = deep(pos, 2, best - 1, worst, 3, end);',f'const v = deep(pos, 2, best - {w+1}, worst, 3, end);')
    ed(j,'if (v < worst) { worst = v; if (v < best) break; }',f'if (v < worst) {{ worst = v; if (v < best - {w}) break; }}')
    ed(j,'if (worst > best) { best = worst; top = [m]; } else if (worst === best) top.push(m);',f'vals.push([m, worst]); if (worst > best) best = worst;\n        top = vals.filter(x => x[1] >= best - {w}).map(x => x[0]);')
v=sys.argv[1]
if v=='near100': near(100)
if v=='near200': near(200)
if v=='leaf2': ed(c,'int checks[2] = {1, 1};','int checks[2] = {2, 2};')
if v=='five':
    ed(c,'if (n == 1 && depth4 && !check) {','if (n <= 2 && depth4 && !check) {')
    ed(c,'depth4 = n == 3;','depth4 = n == 4;')
    ed(j,'const v = deep(pos, 3, b4 - 1, worst, 3, end);','const v = deep(pos, 4, b4 - 1, worst, 3, end);')
