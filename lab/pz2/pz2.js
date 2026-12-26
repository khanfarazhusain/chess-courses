// Adam 2.0 (course method) on the puzzles Adam 3.0 fails: node pz2.js <app> <shard> <shards>
const fs=require('fs'),path=require('path'),APP=path.resolve(process.argv[2]),[shard,shards]=process.argv.slice(3).map(Number);
global.window=global;require(path.join(APP,'practice/chess.js'));const Adam=require(path.join(APP,'engines/adam2/adam.js'));
const F=JSON.parse(fs.readFileSync(path.join(__dirname,'fails.json'))).filter((x,i)=>i%shards===shard);
const sets={};for(const s of ['tune','hidden','quiet'])sets[s]=JSON.parse(fs.readFileSync(path.join(APP,`puzzle-lab/${s}.json`)));
const mv=(c,u)=>c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
for(const k of F){const [s,id]=k.split(':'),p=sets[s].find(x=>x.id===id),c=new Chess(p.fen),moves=[],fens=[];let ok=true;
 for(let i=0;i<p.moves.length;i++){if(i%2){const r=Adam.think(c.fen(),{level:3,method:'course',moves:moves.slice(),fens:fens.slice(),startFen:p.fen});if(r.bestmove!==p.moves[i]){const t=new Chess(c.fen());mv(t,r.bestmove);ok=t.in_checkmate();break}}
  fens.push(c.fen());mv(c,p.moves[i]);moves.push(p.moves[i])}
 console.log('P2',k,ok?1:0)}
