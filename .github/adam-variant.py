# makes app/engines/var: a copy of Adam 2.0 with one change of the course method, for a match against Adam 2.0 as it is
import shutil, sys, re
v = sys.argv[1]; shutil.copytree('app/engines/adam2', 'app/engines/var'); p = 'app/engines/var/adam.js'; s = open(p).read()
def rep(a, b):
    global s; assert s.count(a) == 1, (v, a); s = s.replace(a, b)
rep('if (course && !pick.mate && !between && !timeLow && level >= 2 && !(SEARCH.step', 'if (course && !pick.mate && !timeLow && level >= 2 && !(SEARCH.step')   # second look also after an in-between move
rep('pick === freeTaken ? 40 :', 'pick === freeTaken ? 10 :')   # a free capture is changed for a move 10 better, not 40
open(p, 'w').write(s)
