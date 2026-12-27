// Runs FARAZ's C solver on whole puzzle lines (every solver move must be right), shard by shard.
const fs=require('fs'),path=require('path'),{execFile}=require('child_process');
const [shard,shards,ms]=process.argv.slice(2);global.window=global;require(path.join(__dirname,'../../app/practice/chess.js'));
const root=path.join(__dirname,'../..'),all=[];
for(const s of ['old','new','new2'])for(const k of ['tune','hidden','quiet'])for(const p of JSON.parse(fs.readFileSync(path.join(root,s==='new2'?`lab/new/new2/${k}.json`:s==='new'?`lab/pz/new/${k}.json`:`app/puzzle-lab/${k}.json`))))all.push(Object.assign(p,{key:s+'|'+k+':'+p.id}));
const L=all.filter((p,i)=>i%+shards===+shard),tmp=require('os').tmpdir();
const mv=(c,u)=>c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
const ask=(fen,want,n)=>new Promise((ok,no)=>{const f=path.join(tmp,'pos'+n);fs.writeFileSync(f,`x|${want}|${fen}\n`);execFile(path.join(__dirname,'t'),[f,ms],(e,out)=>e?no(e):ok(out.trim().split('|')[2]))});
let next=0,tot=0,solved=0,first=0;const fail=[];
const worker=async n=>{while(next<L.length){const p=L[next++];const c=new Chess(p.fen);let good=true;
 for(let i=0;i<p.moves.length&&good;i++){if(i%2){const got=await ask(c.fen(),p.moves[i],n);if(got!==p.moves[i]){const x=new Chess(c.fen());mv(x,got);if(!x.in_checkmate())good=false}if(i===1&&good)first++}mv(c,p.moves[i])}
 tot++;if(good)solved++;else fail.push(p.key)}};
Promise.all([...Array(require('os').cpus().length)].map((_,n)=>worker(n))).then(()=>console.log('RESULT '+JSON.stringify({tot,solved,first,fail})));
