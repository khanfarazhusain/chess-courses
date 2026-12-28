import json,sys,numpy as np,onnxruntime as ort
s=ort.InferenceSession(sys.argv[1],providers=['CPUExecutionProvider'])
for c in json.load(open(sys.argv[2])):
    x=np.array(c['planes'],np.float32).reshape(1,112,8,8)
    p,w,_=s.run(None,{'/input/planes':x}); p=p[0]
    idx=[i for _,i in c['moves']]; assert None not in idx and len(set(idx))==len(idx)
    l=p[idx]/1.359; e=np.exp(l-l.max()); e/=e.sum()
    allp=np.exp(p-p.max()); legal_mass=allp[idx].sum()/allp.sum()
    top=sorted(zip(e,[m for m,_ in c['moves']]),reverse=True)[:4]
    print(' '.join(f'{m}:{v*100:.2f}' for v,m in top),' wdl',np.round(w[0],3),' legalmass',round(float(legal_mass),4))
