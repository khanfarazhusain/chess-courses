# runner only: look deeper when few pieces are left (python3 lab/pz/variant.py <name>)
import sys,re
f='app/engines/adam3/adam-method.js'; s=open(f).read()
m=re.search(r'const more = [^\n]*\n',s); assert m
n='pos.b.filter(p => p && (p & 7) > 1 && (p & 7) < 6).length'
new={'few2':f'const np = {n}, more = np === 0 ? 2 : np <= 2 ? 2 : 0;\n','few1':f'const np = {n}, more = np === 0 ? 2 : np <= 2 ? 1 : 0;\n','mid1':f'const np = {n}, more = np === 0 ? 2 : np <= 4 ? 1 : 0;\n'}[sys.argv[1]]
s=s[:m.start()]+new+s[m.end():]; open(f,'w').write(s)
