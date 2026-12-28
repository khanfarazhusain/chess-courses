import json,csv,re,sys
os_=__import__('os')
os_.chdir('.')
src=json.load(open('data/sources.json'))
txt={i['id']:i['text'] for u in src['units'] for s in u['sections'] for i in s['items']}
secname={i['id']:s['name'] for u in src['units'] for s in u['sections'] for i in s['items']}
rows=[r for r in csv.DictReader(open('traceability/items.csv')) if r['status']=='kept' and r['section'] not in('examples','sources')]
n=lambda s:re.sub(r'\s+',' ',re.sub(r'^\s*(\d{1,3}[.)]|[-*•])\s+','',s)).strip()
STOP=set('the a an of to and in on is it as at be by or for with that this you your his he its are was were from but not no if then than so do does'.split())
def toks(s): return [w for w in re.findall(r"[a-z0-9+#=]+",s.lower()) if w not in STOP]
def r_sec(i): return secname[i]
def build(U,lectures=None):
    rs=[r for r in rows if r['unified_lesson']==U]
    order=[];by={}
    for r in rs:
        k=r['source_item'].rsplit('.',3)[0] if r['source_item'].count('.')>=3 else r['source_item']
        k='.'.join(r['source_item'].split('.')[:2])
        if k not in by: by[k]=[];order.append(k)
        by[k].append(r)
    out=[f"<!-- {U} merged edition: one statement per lecture; sentences that repeat another sentence of the same lecture are folded into it. -->","## Lectures, one statement each"]
    bag=set()
    for k in order:
        kept=[];seen=set()
        groups={'poin':[],'proc':[],'tips':[],'use':[],'limi':[],'other':[]}
        for r in by[k]:
            sec=r['section'][:4]
            groups.setdefault(sec,groups['other']).append(r['source_item'])
        parts=[]
        last=[None]
        for g,label in (('poin',''),('other',''),('proc','Procedure: '),('tips','Tips: '),('use','Use it: '),('limi','Limit: ')):
            items=[]
            for i in groups[g]:
                t=n(txt[i]); tk=toks(t)
                if not tk: continue
                if len(tk)>=2 and sum(1 for w in tk if w in bag)/len(tk)>=0.85: 
                    continue
                t=t.rstrip('.')+'.' if not t.endswith(('.','!','?',')',':')) else t
                if g=='other' and r_sec(i)!=last[0]:
                    t=r_sec(i)+': '+t; last[0]=r_sec(i)
                items.append(t)
                bag.update(tk)
            if items: parts.append(label+' '.join(items))
        lec=k.split('.',1)[1].lstrip('LP') if '.' in k else k
        out.append(f"- Lecture {lec}: "+' '.join(parts)+f"\n  @ {k}.*")
    return '\n'.join(out)+'\n'
if __name__=='__main__':
    for U in sys.argv[1:]:
        open(f'merged/{U}.md','w').write(build(U))
        print(U,'written')
