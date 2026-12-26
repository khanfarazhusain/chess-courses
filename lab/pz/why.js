const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=process.cwd()+'/app',[shard,N]=process.argv.slice(2).map(Number);
const ctx={console,atob};ctx.self=ctx;let out;ctx.postMessage=m=>out=m;vm.createContext(ctx);
ctx.importScripts=(...a)=>a.forEach(f=>vm.runInContext(fs.readFileSync(path.join(dir,'engines/adam3',f),'utf8'),ctx,{filename:f}));
vm.runInContext(fs.readFileSync(path.join(dir,'engines/adam3/adam-worker.js'),'utf8'),ctx);
global.window=global;require(dir+'/practice/chess.js');
const F=require('./fails.json').filter((x,i)=>i%N===shard);
const P={};for(const s of ['tune','hidden','quiet'])for(const p of require(dir+`/puzzle-lab/${s}.json`))P[s+':'+p.id]=p;
for(const s of ['tune','hidden','quiet'])for(const p of require(`./new/${s}.json`))P['new_'+s+':'+p.id]=p;
const mv=(c,u)=>c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
const S=ctx.AdamSearch;
for(const k of F){const p=P[k],c=new Chess(p.fen),moves=[],fens=[];
 for(let i=0;i<p.moves.length;i++){if(i%2){S.tied=null;ctx.onmessage({data:{id:1,type:'think',fen:c.fen(),opts:{level:5,all:true,moves:moves.slice(),fens:fens.slice()}}});const got=out.r.bestmove,want=p.moves[i];
   if(got!==want){const fen=c.fen(),L=new S.Pos(fen).legalMoves(true),m=u=>L.find(x=>S.uciOf(x)===u);const row=[k,fen,'| want',c.move({from:want.slice(0,2),to:want.slice(2,4),promotion:want[4]}).san];c.undo();row.push('got',c.move({from:got.slice(0,2),to:got.slice(2,4),promotion:got[4]}).san);c.undo();
    row.push('line',p.moves.slice(i).join(' '));
    for(const n of [2,3,4,5,6]){const t=Date.now(),v=[want,got].map(u=>S.job({fen,m:m(u),floor:-1e9,n,end:Date.now()+240000,step:5}));row.push(`n${n}=${v[0]}/${v[1]}`);console.log('N '+k+' n'+n+'='+v[0]+'/'+v[1]);if(Date.now()-t>30000)break}
    console.log('WHY '+row.join(' '));break}}
  fens.push(c.fen());mv(c,p.moves[i]);moves.push(p.moves[i])}}
