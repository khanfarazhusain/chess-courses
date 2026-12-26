// cache every solver position: all moves' counted value + features
const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=process.argv[2],shard=+process.argv[3],shards=+process.argv[4],checks=+process.argv[5];
const ctx={console};ctx.self=ctx;let out;ctx.postMessage=m=>out=m;vm.createContext(ctx);
ctx.importScripts=(...a)=>a.forEach(f=>{let t=fs.readFileSync(path.join(dir,'engines/adam3',f),'utf8');if(f==='adam-method.js'){if(!t.includes('CHECKS = 2'))throw new Error('CHECKS');t=t.replace('CHECKS = 2','CHECKS = '+checks)}vm.runInContext(t,ctx,{filename:f})});
vm.runInContext(fs.readFileSync(path.join(dir,'engines/adam3/adam-worker.js'),'utf8'),ctx);
global.window=global;require(path.join(dir,'practice/chess.js'));
const L=['tune','hidden','quiet'].flatMap(s=>JSON.parse(fs.readFileSync(path.join(dir,`puzzle-lab/${s}.json`))).map(p=>Object.assign(p,{set:s}))).filter((p,i)=>i%shards===shard);const R=[];
const V={p:1,n:3,b:3,r:5,q:9,k:0};
const mv=(c,u)=>c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
for(const p of L){if(p.moves.length<2)continue;const c=new Chess(p.fen),moves=[],fens=[],P=[];
 for(let i=0;i<p.moves.length;i++){if(i%2){const fen=c.fen();
   ctx.onmessage({data:{id:1,type:'think',fen,opts:{level:4,all:true,moves:moves.slice(),fens:fens.slice()}}});const got=out.r.bestmove;
   ctx.AdamSearch.step=5;const S=ctx.AdamSearch.analyse(fen,{});
   const top=S.moves.filter(m=>m.v>=S.value);
   const F=top.map(m=>{const t=new Chess(fen),x=mv(t,m.uci),check=t.in_check(),mate=t.in_checkmate();const rs=t.moves().length;
     const eq=m.replies.filter(r=>r.v<=m.v).length;const vals=m.replies.map(r=>Math.min(r.v,m.v+900));const avg=vals.length?vals.reduce((a,b)=>a+b,0)/vals.length:0;
     // my threats if they do nothing
     let thr=0,mateT=false,forks=0;if(!check){const f=t.fen().split(' ');f[1]=f[1]==='w'?'b':'w';f[3]='-';const n=new Chess();if(n.load(f.join(' '))){for(const y of n.moves({verbose:true})){if(y.captured){const d=new Chess(f.join(' '));d.move(y);const rec=d.moves({verbose:true}).some(z=>z.to===y.to);const g=V[y.captured]-(rec?V[y.piece]:0);if(g>0){thr=Math.max(thr,g);if(y.from===x.to)forks+=1}}if(y.san.includes('#'))mateT=true}}}
     return {u:m.uci,check,mate,cap:x.captured?V[x.captured]:0,piece:V[x.piece],rs,eq,avg,thr,mateT,forks,promo:!!x.promotion,toC:Math.max(Math.abs(x.to.charCodeAt(0)-100.5),Math.abs(+x.to[1]-4.5))}});
   P.push({want:p.moves[i],got,top:F,mateWant:(()=>{const t=new Chess(fen);mv(t,p.moves[i]);return t.in_checkmate()})()})}
  fens.push(c.fen());mv(c,p.moves[i]);moves.push(p.moves[i])}
 P.length&&(P[0].set=p.set,P[0].id=p.id);R.push(P)}
fs.writeFileSync(`out/c${checks}_${shard}.json`,JSON.stringify(R));console.log('done',checks,shard,R.length);
