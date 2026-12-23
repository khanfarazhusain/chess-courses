# Adds up the games of quiet_study.js: python3 quiet_result.py q*.json   (needs numpy)
# For each kind of position and each feature of a quiet move: Elo won by liking it against not caring, per 10 quiet moves
# in that kind of position, with its standard error. z above 3 (or below -3) is clear; below 2 is noise.
import json, sys
import numpy as np
S = X = None; xs, ys = [], []
for f in sys.argv[1:]:
    d = json.load(open(f)); S, F = d['SIT'], d['FEAT']
    for r in d['rows']:
        t = np.array(r['t'], float); u = np.array(r['use'], float)[:, :, None] / 10
        xs.append((t[0] * u[0] - t[1] * u[1]).ravel()); ys.append(r['s'])
X = np.array(xs); y = np.array(ys); n = len(y); print(n, 'games, White scores %.3f' % y.mean())
def fit(X):
    A = np.c_[np.ones(n), X]; C = np.linalg.pinv(A.T @ A); b = C @ (A.T @ y); e = y - A @ b
    return b[1:] * 695, np.sqrt(np.diag(C)[1:] * (e @ e) / n) * 695          # 1% of score = about 7 Elo near 50%
g, h = fit(X.reshape(n, len(S), len(F)).sum(1)); b, s = fit(X); b = b.reshape(len(S), -1); s = s.reshape(len(S), -1)
print('%-12s %13s' % ('', 'all') + ''.join('%14s' % q for q in S))
for j, q in enumerate(F): print('%-12s %5.1f±%.1f z%4.1f' % (q, g[j], h[j], g[j] / h[j]) + ''.join('  %5.1f±%3.1f%s' % (b[i, j], s[i, j], ' **' if abs(b[i, j]) > 3 * s[i, j] else ' * ' if abs(b[i, j]) > 2 * s[i, j] else '   ') for i in range(len(S))))
