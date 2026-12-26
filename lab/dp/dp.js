// How far ahead must one look? node dp.js <app> <A|B> <shard> <shards>
// C: three moves, 2nd and 3rd sharp only; D: three moves, 3rd sharp only
// A: two moves of mine, every move; B: my second move only check, capture or threat. Then captures until quiet, counted.
const fs=require('fs'),vm=require('vm'),path=require('path');
const [dir,V,shard,shards]=process.argv.slice(2);
const ctx={console,Date};ctx.self=ctx;vm.createContext(ctx);
const load=f=>{let t=fs.readFileSync(path.join(dir,'engines',f),'utf8');if(f.endsWith('adam-method.js'))t=t.replace('Object.assign(S, {','S.quiet = quiet; Object.assign(S, {');vm.runInContext(t,ctx,{filename:f})};
load('adam2/adam-search.js');load('adam3/adam-method.js');
const S=ctx.AdamSearch;S.step=5;
global.window=global;require(path.resolve(dir,'practice/chess.js'));
const {Pos,MATE,uciOf}=S,INF=1e9,to=m=>(m>>6)&63,promo=m=>(m>>12)&7,flag=m=>(m>>15)&3;
const takes=(p,m)=>!!p.b[to(m)]||flag(m)===2||!!promo(m);
const [DEPTH,K]={A:[2,0],B:[2,1],C:[3,2],D:[3,1],E:[4,2],F:[3,0]}[V];
const ONLY=new Set(JSON.parse(fs.readFileSync(path.join(__dirname,'fails.json'))));
let TOPS=[],end=0,WANT=null,WV=0,OV=0;
// WHY=1: exact value of the solution's move against the best other move
const EXACT=!!process.env.WHY;const OUT=Symbol();
const sharp=(p,m)=>{if(takes(p,m))return true;p.make(m);let x=p.inCheck(p.stm);if(!x){p.makeNull();x=p.legalMoves(false).some(q=>takes(p,q)&&(p.b[to(q)]&7)>(p.b[q&63]&7));p.unmakeNull()}p.unmake();return x};
// value for the side to move; n = my moves still to be made
function deep(p,n,a,b,ply){
  if(n===0)return S.quiet(p,a,b,ply,[1,1]);
  if(Date.now()>end)throw OUT;
  const chk=p.inCheck(p.stm),all=p.legalMoves(false);
  if(!all.length)return chk?-MATE+ply:0;
  let ms=all,best=-INF;
  if(n<=K&&!chk){best=S.quiet(p,a,b,ply,[0,0]);if(best>=b)return best;if(best>a)a=best;ms=all.filter(m=>sharp(p,m))}
  ms=ms.slice().sort((x,y)=>(p.b[to(y)]&7)-(p.b[to(x)]&7));
  for(const m of ms){p.make(m);
    let w=INF;const rs=p.legalMoves(false);
    if(!rs.length)w=p.inCheck(p.stm)?MATE-ply:0;
    else{rs.sort((x,y)=>(p.b[to(y)]&7)-(p.b[to(x)]&7));let beta=b;
      for(const r of rs){p.make(r);const v=deep(p,n-1,a,beta,ply+2);p.unmake();if(v<w){w=v;if(v<beta)beta=v;if(v<=a)break}}}
    p.unmake();
    if(w>best){best=w;if(w>a)a=w;if(w>=b)break}}
  return best;
}
function pick(fen,hist){
  const sh=S.analyse(fen,{history:hist}),p=new Pos(fen);let top=[],best=-INF;end=Date.now()+150000;
  try{for(const m of sh.moves){p.make(m.m);const rs=p.legalMoves(false);let w=INF;
      if(!rs.length)w=p.inCheck(p.stm)?MATE:0;
      else{rs.sort((x,y)=>(p.b[to(y)]&7)-(p.b[to(x)]&7));for(const r of rs){p.make(r);const v=deep(p,DEPTH-1,EXACT?-INF:best-1,w,3);p.unmake();if(v<w){w=v;if(!EXACT&&v<best)break}}}
      p.unmake();if(WANT){if(uciOf(m.m)===WANT)WV=w;if(uciOf(m.m)!==WANT&&w>OV)OV=w}
      if(w>best){best=w;top=[m]}else if(w===best)top.push(m)}}
  catch(e){if(e!==OUT)throw e;return {u:S.tiePick(fen,sh.best,{history:hist}),out:1}}
  TOPS=top.map(m=>[m.uci,m.v,m.replies.filter(r=>r.v<=m.v).length]);
  const sv=Math.max(...top.map(m=>m.v));top=top.filter(m=>m.v===sv);
  const good=m=>-m.replies.filter(r=>r.v<=m.v).length,g=Math.max(...top.map(good));top=top.filter(m=>good(m)===g);
  const c=m=>Math.max(Math.abs(m.uci.charCodeAt(2)-100.5),Math.abs(+m.uci[3]-4.5));top.sort((x,y)=>c(x)-c(y));
  return {u:top[0].uci};
}
const L=['tune','hidden','quiet'].flatMap(s=>JSON.parse(fs.readFileSync(path.join(dir,`puzzle-lab/${s}.json`))).map(p=>Object.assign(p,{set:s}))).filter((p,i)=>i%+shards===+shard&&p.moves.length>1);
const mv=(c,u)=>c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
for(const p of L){const c=new Chess(p.fen),fens=[];let ok=1,out=0,P=[];const t=Date.now();
  for(let i=0;i<p.moves.length;i++){if(i%2){TOPS=[];const r=pick(c.fen(),fens.slice());out+=r.out||0;P.push({want:p.moves[i],got:r.u,top:TOPS});if(r.u!==p.moves[i]){const x=new Chess(c.fen());mv(x,r.u);if(!x.in_checkmate())ok=0;else P[P.length-1].mate=1}}fens.push(c.fen());mv(c,p.moves[i])}
  console.log('T',JSON.stringify({k:p.set+':'+p.id,P}));console.log('D',p.set+':'+p.id,ok,out,((Date.now()-t)/1000).toFixed(1))}
