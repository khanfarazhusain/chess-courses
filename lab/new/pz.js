const fs=require('fs'),vm=require('vm'),path=require('path');
const [dir,lv,shard,shards]=process.argv.slice(2);
const ctx={console,atob};ctx.self=ctx;let out;ctx.postMessage=m=>out=m;vm.createContext(ctx);
ctx.importScripts=(...a)=>a.forEach(f=>vm.runInContext(fs.readFileSync(path.join(dir,'engines/adam3',f),'utf8'),ctx,{filename:f}));
vm.runInContext(fs.readFileSync(path.join(dir,'engines/adam3/adam-worker.js'),'utf8'),ctx);
const V=process.env.V||'base';
global.window=global;require(path.join(dir,'practice/chess.js'));
const L=['tune','hidden','quiet'].flatMap(s=>JSON.parse(fs.readFileSync(process.env.SET==='new2'?path.join(__dirname,`new2/${s}.json`):process.env.SET==='new'?path.join(__dirname,`../pz/new/${s}.json`):path.join(dir,`puzzle-lab/${s}.json`))).map(p=>Object.assign(p,{set:s}))).filter(p=>!process.env.FAILS||require('./fails.json').includes(p.set+':'+p.id)).filter((p,i)=>i%+shards===+shard);const R={},fail=[];const t=Date.now();
const mv=(c,u)=>c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
for(const p of L){if(p.moves.length<2)continue;const r=R[p.set]=R[p.set]||[0,0];r[1]++;const c=new Chess(p.fen),moves=[],fens=[];let good=true;const T=[];
 for(let i=0;i<p.moves.length;i++){if(i%2){if(ctx.AdamSearch)ctx.AdamSearch.tied=null;ctx.onmessage({data:{id:1,type:'think',fen:c.fen(),opts:{level:+lv,method:'course',all:true,moves:moves.slice(),fens:fens.slice()}}});if(!out.ok)throw new Error(out.error);const tied=ctx.AdamSearch&&ctx.AdamSearch.tied;T.push({fen:c.fen(),want:p.moves[i],got:out.r.bestmove,tied});if(out.r.bestmove!==p.moves[i]){const x=new Chess(c.fen());mv(x,out.r.bestmove);if(!x.in_checkmate())good=false;else T[T.length-1].mate=1}}
  fens.push(c.fen());mv(c,p.moves[i]);moves.push(p.moves[i])}
 if(process.env.TIES)console.log('TIE '+JSON.stringify({k:p.set+':'+p.id,T}));
 if(good)r[0]++;else fail.push(p.set+':'+p.id)}
console.log('RESULT '+JSON.stringify({lv:lv+' '+V,R,fail,sec:(Date.now()-t)/1000}))
// combined run
// two moves ahead
// three moves ahead
