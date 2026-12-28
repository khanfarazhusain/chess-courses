// Dump planes + legal move policy indices from lc0-worker.js's encoder for given positions.
const fs=require('fs'),vm=require('vm');
const ctx={self:{},performance,Math,Map,Float32Array,console};ctx.self=ctx;ctx.window=ctx;ctx.importScripts=()=>{};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(process.argv[2]+'/practice/chess.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(process.argv[2]+'/engines/lc0-worker.js','utf8'),ctx);
const cases=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
const out=cases.map(c=>{ // c: {fen, moves:[uci...]} applied from fen
  const ch=new ctx.Chess(c.fen); const fens=[ch.fen()];
  for(const u of c.moves||[]){ch.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});fens.push(ch.fen());}
  const black=ch.turn()==='b';
  return {planes:Array.from(ctx.encode(fens.slice(-8))),moves:ch.moves({verbose:true}).map(m=>[m.from+m.to+(m.promotion||''),ctx.policyIndex(m,black)])};
});
fs.writeFileSync(process.argv[4],JSON.stringify(out));
