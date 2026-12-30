# makes app/engines/var: a copy of Adam 2.0 with one change of the course method, for a match against Adam 2.0 as it is
import shutil, sys, re
v = sys.argv[1]; shutil.copytree('app/engines/adam2', 'app/engines/var'); p = 'app/engines/var/adam.js'; s = open(p).read()
def rep(a, b):
    global s; assert s.count(a) == 1, (v, a); s = s.replace(a, b)
def apply(v):
    global s
    if v == 'look0': rep('const LOOK = 5;', 'const LOOK = 0;')
    elif v == 'hint0': rep('const HINT = 5;', 'const HINT = 0;')
    elif v == 'nolazy': rep('if (course && lazy && lookV', 'if (false && lazy && lookV')
    elif v == 'gate20': rep('const LOOK_GATE = 40;', 'const LOOK_GATE = 20;')
    elif v == 'morelook':       # the short first calculation and check give most of their time to the second look
        s2 = re.sub(r'calc: (\d+), check: (\d+), look: \[(\d+), (\d+), (\d+)\]', lambda m: 'calc: %d, check: %d, look: [%d, %d, %d]' % ((int(m[1]) // 3, int(m[2]) // 3) + tuple(int(m[i]) + 2 * (int(m[1]) + int(m[2])) // 3 for i in (3, 4, 5))), s)
        assert s2 != s; s = s2
    elif v == 'alllong': rep('look[opts.clock ? 2 : think ? 0 : 1]', 'look[opts.clock ? 2 : 0]')   # every position gets the key-moment time (slower)
    else: sys.exit('unknown ' + v)
for x in (['look0', 'hint0', 'nolazy', 'morelook'] if v == 'combo' else [v]): apply(x)
open(p, 'w').write(s)
