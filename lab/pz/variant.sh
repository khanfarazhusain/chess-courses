# runner only: when moves tie after three moves, those moves get a fourth sharp move
set -e
command -v wasm-ld >/dev/null || { sudo apt-get update -qq && sudo apt-get install -y -qq lld clang >/dev/null; }
python3 -I - <<'PY'
def ed(f,a,b):
    s=open(f).read(); assert s.count(a)==1,(f,a); open(f,'w').write(s.replace(a,b))
c='app/engines/adam3/wasm/adam-method.c'
ed(c,'static double end3;','static double end3;\nstatic int depth4;')
ed(c,'  int v = deep3(n, alpha, beta, ply);','  depth4 = n == 3;\n  int v = deep3(n, alpha, beta, ply);')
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
ed(c,'  byCapture(all, cnt);\n','''  if (n == 1 && depth4 && !check) {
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
ed(j,'    } catch (e) {\n      if (e !== deep) throw e;\n      return chosen;','''      if (top.length > 1) {                              // second stage: only the tied moves, one move deeper
        let b4 = -INF; const top4 = [];
        for (const m of top) {
          pos.make(m.m);
          const rs = pos.legalMoves(false);
          let worst = INF;
          if (!rs.length) worst = pos.inCheck(pos.stm) ? MATE : 0;
          else {
            rs.sort((x, y) => captureValue(pos, y) - captureValue(pos, x));
            for (const r of rs) {
              pos.make(r);
              const v = deep(pos, 3, b4 - 1, worst, 3, end);
              pos.unmake();
              if (v < worst) { worst = v; if (v < b4) break; }
            }
          }
          pos.unmake();
          if (worst > b4) { b4 = worst; top4.length = 0; top4.push(m); } else if (worst === b4) top4.push(m);
        }
        top = top4;
      }
    } catch (e) {
      if (e !== deep) throw e;
      if (!top.length) return chosen;''')
ed(j,'(S.lookMs || 60000)','(S.lookMs || 90000)')
PY
sh app/engines/adam3/wasm/build.sh
