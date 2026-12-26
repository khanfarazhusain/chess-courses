# runner only: try one idea (python3 lab/pz/variant.py <name>)
import sys
def ed(f,a,b):
    s=open(f).read(); assert s.count(a)==1,(f,a); open(f,'w').write(s.replace(a,b))
j='app/engines/adam3/adam-method.js'; c='app/engines/adam3/wasm/adam-method.c'
v=sys.argv[1]
if v=='mid2': ed(j,'more = np <= 2 ? 2 : 0;','more = np <= 4 ? 2 : 0;')
if v=='few3': ed(j,'more = np <= 2 ? 2 : 0;','more = np <= 2 ? 3 : 0;')
if v=='leaf2': ed(c,'int checks[2] = {1, 1};','int checks[2] = {2, 2};')
if v=='all1': ed(j,'more = np <= 2 ? 2 : 0;','more = np <= 2 ? 2 : 1;')
