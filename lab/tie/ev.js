const fs=require('fs');const sets=process.argv.slice(2);
const D=sets.flatMap(s=>JSON.parse(fs.readFileSync(`/tmp/lt/tie_${s}.json`)));
const K={mate:m=>+m.mate,check:m=>+m.check,fewReplies:m=>-m.rs,fewGood:m=>-m.eq,cap:m=>m.cap,threat:m=>m.thr,mateThreat:m=>+m.mateT,fork:m=>m.forks,avg:m=>m.avg,cheap:m=>-m.piece,big:m=>m.piece,centre:m=>-m.toC,promo:m=>+m.promo};
const pick=(P,keys)=>{let c=P.top;for(const k of keys){const b=Math.max(...c.map(K[k]));c=c.filter(m=>K[k](m)===b)}const g=c.find(m=>m.u===P.got);return (g||c[0]).u};
const score=keys=>D.filter(L=>L.every(P=>{const u=pick(P,keys);return u===P.want||(P.mateWant&&P.top.find(m=>m.u===u)?.mate)})).length;
console.log('puzzles',D.length,'now',D.filter(L=>L.every(P=>P.got===P.want||(P.mateWant&&P.top.find(m=>m.u===P.got)?.mate))).length,'ceiling(want in top)',D.filter(L=>L.every(P=>P.top.some(m=>m.u===P.want))).length);
let chain=[];for(let n=0;n<7;n++){let best=null;for(const k in K){if(chain.includes(k))continue;const s=score([...chain,k]);if(!best||s>best[1])best=[k,s]}chain.push(best[0]);console.log('step',n+1,best[0],best[1])}
