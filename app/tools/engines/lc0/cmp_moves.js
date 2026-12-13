const fs=require('fs');
const src=fs.readFileSync(process.argv[2],'utf8');
const ref=[...src.slice(src.indexOf('kMoveStrs[] = {'),src.indexOf('};',src.indexOf('kMoveStrs[] = {'))).matchAll(/"([a-h1-8qrb]+)"/g)].map(m=>m[1]);
const n=i=>'abcdefgh'[i&7]+((i>>3)+1);
const out=[];
for(let f=0;f<64;f++){const ff=f&7,fr=f>>3,to=[];
 for(let t=0;t<64;t++){if(t===f)continue;const df=(t&7)-ff,dr=(t>>3)-fr;
  if(df===0||dr===0||Math.abs(df)===Math.abs(dr)||(Math.abs(df)*Math.abs(dr)===2))to.push(t);}
 to.forEach(t=>out.push(n(f)+n(t)));}
for(let ff=0;ff<8;ff++)for(let tf=ff-1;tf<=ff+1;tf++){if(tf<0||tf>7)continue;for(const p of 'qrb')out.push(n(48+ff)+n(56+tf)+p);}
console.log(ref.length,out.length,JSON.stringify(ref)===JSON.stringify(out));
