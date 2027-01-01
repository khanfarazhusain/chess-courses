"""The reason behind every idea of the Middlegame Lab and the Endgame Lab. why.txt: '## topic', then one line for each idea of the lesson in the same order
(y your plan, h against it, p the pawn rule, s the usual mistake). Writes them as `why` into study/mid/index.json and study/end/index.json: python3 why.py"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)); STUDY = os.path.join(HERE, '..', '..', '..', 'study')
def read():
    W = {}
    for l in open(os.path.join(HERE, 'why.txt'), encoding='utf-8').read().split('\n'):
        if l.startswith('## '): w = W[l[3:].strip()] = {'you': [], 'he': [], 'pawns': '', 'slip': ''}
        elif l.startswith('y '): w['you'].append(l[2:])
        elif l.startswith('h '): w['he'].append(l[2:])
        elif l.startswith('p '): w['pawns'] = l[2:]
        elif l.startswith('s '): w['slip'] = l[2:]
    return W
def add(kind):
    W = read(); p = os.path.join(STUDY, kind, 'index.json'); d = json.load(open(p, encoding='utf-8'))
    for t in d['topics']:
        w = W[t['id']]; assert len(w['you']) == len(t['you']) and len(w['he']) == len(t['he']) and w['pawns'] and w['slip'], (t['id'], len(w['you']), len(t['you']), len(w['he']), len(t['he'])); t['why'] = w
    json.dump(d, open(p, 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False); return len(d['topics'])
if __name__ == '__main__': print(add('mid'), 'and', add('end'), 'topics have their reasons')
