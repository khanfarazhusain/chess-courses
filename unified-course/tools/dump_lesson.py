import json,csv,re,sys
src=json.load(open('data/sources.json'))
txt={i['id']:i['text'] for u in src['units'] for s in u['sections'] for i in s['items']}
rows=[r for r in csv.DictReader(open('traceability/items.csv')) if r['status']=='kept' and r['section'] not in('examples','sources')]
n=lambda s:re.sub(r'\s+',' ',re.sub(r'^\s*(\d{1,3}[.)]|[-*•])\s+','',s)).strip()
for U in sys.argv[1:]:
    rs=[r for r in rows if r['unified_lesson']==U]
    print('#####',U,len(rs))
    for r in rs: print(r['source_item'],r['section'][:4],'|',n(txt[r['source_item']]))
