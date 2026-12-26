# changes the checked-out app on the runner only: a fourth move of mine, only checks, captures and threats
set -e
command -v wasm-ld >/dev/null || { sudo apt-get update -qq && sudo apt-get install -y -qq lld clang >/dev/null; }
python3 -I - <<'PY'
def ed(f,a,b):
    s=open(f).read(); assert s.count(a)==1,(f,a); open(f,'w').write(s.replace(a,b))
c='app/engines/adam3/wasm/adam-method.c'
ed(c,'static void byCapture(int *ms, int n)','''static int sharp3(int m) {
  if (takes3(m)) return 1;
  make(m);
  int x = inCheck(stm);
  if (!x) {
    makeNull();
    int ms[256], n = legalMoves(ms, 0);
    for (int i = 0; i < n && !x; i++) x = takes3(ms[i]) && (bd[mvTo(ms[i])] & 7) > (bd[mvFrom(ms[i])] & 7);
    unmakeNull();
  }
  unmake();
  return x;
}
static void byCapture(int *ms, int n)''')
ed(c,'  byCapture(all, cnt);\n','''  if (n == 1 && !check) {
    int none[2] = {0, 0};
    best = quiet3(a, b, ply, none);
    if (best >= b) return best;
    if (best > a) a = best;
    int k = 0;
    for (int i = 0; i < cnt; i++) if (sharp3(all[i])) all[k++] = all[i];
    cnt = k;
  }
  byCapture(all, cnt);
''')
j='app/engines/adam3/adam-method.js'
ed(j,'const v = deep(pos, 2, best - 1, worst, 3, end);','const v = deep(pos, 3, best - 1, worst, 3, end);')
ed(j,'(S.lookMs || 60000)','(S.lookMs || 90000)')
PY
sh app/engines/adam3/wasm/build.sh
