import json, glob, math, sys
w = d = l = bad = 0
for f in glob.glob(f'all/m{sys.argv[1]}-*/m*.json'):
    r = json.load(open(f))['res']
    w += r['wins']; d += r['draws']; l += r['losses']; bad += r['illegal']
n = w + d + l
p = (w + d / 2) / max(n, 1)
se = math.sqrt((w * (1 - p) ** 2 + d * (.5 - p) ** 2 + l * p * p) / max(n, 1) ** 2)
elo = lambda x: round(-400 * math.log10(1 / min(max(x, .001), .999) - 1))
print(json.dumps(dict(idea=int(sys.argv[1]), games=n, wins=w, draws=d, losses=l, elo=elo(p), range=[elo(p - 1.96 * se), elo(p + 1.96 * se)], illegal=bad)))
