import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'; import os from 'node:os'; import crypto from 'node:crypto'; import v8 from 'node:v8';
import {Img} from './png.mjs'; import {M,render} from './sdf.mjs'; import {HEROES,HERO_ANIMS,booted} from './heroes.mjs'; import {ENEMIES,BOSSES} from './enemies.mjs'; import {MINIS} from './minis.mjs'; import {PROPS,ITEMS,ICONS} from './props.mjs';
import {ui} from './ui.mjs'; import {backdrops,groundTile,quiltTile,lipTile,tuft} from './backdrop.mjs'; import {font} from './font.mjs'; import {fx} from './fx.mjs'; import {mat,oklch} from './palette.mjs'; import fs from 'node:fs';
const t0=Date.now(),L=[],anims={},meta={isles:{},lights:{}};
const add=(n,s)=>{// trim
  const c=s.col;let x0=1e9,y0=1e9,x1=-1,y1=-1;for(let y=0;y<c.h;y++)for(let x=0;x<c.w;x++)if(c.a(x,y)){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  if(x1<0){x0=y0=x1=y1=0}
  if((x0===0||y0===0||x1===c.w-1||y1===c.h-1)&&!s.noclip&&!/^(prop_(oak|dead|ruin)|fx_|f_)/.test(n))clip.push(n);
  L.push({n,s,x0,y0,w:x1-x0+1,h:y1-y0+1,ox:s.ox-x0,oy:s.oy-y0})};const clip=[];
const plain=im=>{const n=new Img(im.w,im.h);for(let i=0;i<im.d.length;i+=4){n.d[i]=128;n.d[i+1]=128;n.d[i+3]=im.d[i+3]}return n};
// every job renders one group of sprites; jobs are shared out over worker threads
const pair=(t,B)=>Object.keys(B).flatMap(k=>Object.entries(B[k].anims).flatMap(([a,n])=>Array.from({length:Math.ceil(n/2)},(_,i)=>[t,k,a,i*2])));
const jobs=[...'abcdef'.split('').map(k=>['bg',k]),...pair('mini',MINIS),...Object.keys(BOSSES).flatMap(k=>Object.entries(BOSSES[k].anims).flatMap(([a,n])=>Array.from({length:Math.ceil(n/2)},(_,i)=>['boss',k,a,i*2]))),...Object.keys(HEROES).flatMap(k=>[['hero',k],['boots',k]]),...Object.keys(ENEMIES).map(k=>['mob',k]),['item'],['icon'],['fx'],['ui'],...Array.from({length:14},(_,k)=>['prop',k])];
// the whole cast shares one dark outline, so pale heroes stay readable on snow and grass
const INK=oklch(.17,.05,290);
const run={
 hero(k){const f=HEROES[k];for(const[a,n]of Object.entries(HERO_ANIMS)){anims[k+'_'+a]=n;for(let i=0;i<n;i++)add(`${k}_${a}${i}`,render(f(a,i/n),{w:64,h:64,oy:54,line:INK}))}},
 boots(k){for(const[a,n]of Object.entries(HERO_ANIMS))for(let i=0;i<n;i++)add(`bt_${k}_${a}${i}`,render(booted(k,a,i/n),{w:68,h:68,oy:56,line:INK}))},
 mob(k){const d=ENEMIES[k];anims[k]=d.n;for(let i=0;i<d.n;i++)add(k+i,render(d.f(i/d.n),{w:d.w+14,h:d.h+12,oy:d.h+2}))},
 boss(k,a,i0){const d=BOSSES[k],n=d.anims[a];{anims[k+'_'+a]=n;for(let i=i0;i<Math.min(n,i0+2);i++)add(`${k}_${a}${i}`,render(d.f(a,i/n),{w:d.w+20,h:d.h+20,oy:(d.oy??d.h-4)+10}))}},
 mini(k,a,i0){const d=MINIS[k],n=d.anims[a];anims[k+'_'+a]=n;for(let i=i0;i<Math.min(n,i0+2);i++)add(`${k}_${a}${i}`,render(d.f(a,i/n),{w:d.w+20,h:d.h+20,oy:d.oy+10}))},
 prop(q){Object.entries(PROPS).forEach(([k,p],i)=>{if(i%14!==q)return;const m=new M(p.yaw??-.5,p.pitch??.24);p.fn(m);add('prop_'+k,render(m,{w:p.w+24,h:p.h+24,oy:p.isle?p.oy+10:p.h+8}));if(p.isle)meta.isles[k]=p.isle;if(p.light)meta.lights[k]=p.light})},
 item(){for(const[k,p]of Object.entries(ITEMS)){anims[k]=p.n;for(let i=0;i<p.n;i++){const m=new M(p.yaw,p.pitch);p.fn(m,i/p.n);add(k+i,render(m,{w:p.w+8,h:p.h+8,oy:p.oy?p.oy+4:(p.h+8)/2}))}}},
 icon(){for(const[k,p]of Object.entries(ICONS)){const m=new M(p.yaw,p.pitch);p.fn(m);add('i_'+k,render(m,{w:34,h:34,oy:17}))}},
 ui(){ui(add)},
 fx(){for(const[k,s]of Object.entries(fx()))add('fx_'+k,s)},
 bg(k){BD[k]=backdrops(k)[k]}};const BD={};
if(!isMainThread){parentPort.on('message',j=>{if(!j)return process.exit(0);L.length=0;clip.length=0;const t=Date.now();run[j[0]](...j.slice(1));parentPort.postMessage({L:[...L],anims:{...anims},meta,BD:j[0]==='bg'?{[j[1]]:BD[j[1]]}:null,clip:[...clip],t:Date.now()-t})});await new Promise(()=>{})}
{const img=o=>Object.assign(Object.create(Img.prototype),o),out=[];let next=0;const n=Math.max(1,Math.min(8,os.availableParallelism()-3));
 // a job is only redrawn when a file it depends on has changed
 const CD='node_modules/.cache/wallop/';fs.mkdirSync(CD,{recursive:true});const src=k=>fs.readFileSync(`tools/${k}.mjs`,'utf8'),core=src('sdf')+src('palette')+src('png'),DEP={hero:['heroes'],boots:['heroes'],mob:['enemies','heroes'],boss:['enemies','heroes'],mini:['minis','enemies','heroes'],prop:['props','enemies','heroes'],item:['props','enemies','heroes'],icon:['props','enemies','heroes'],fx:['fx','heroes'],ui:['ui','props','enemies','heroes'],bg:['backdrop','props','enemies','heroes']};
 const cf=j=>CD+j.join('_')+'-'+crypto.createHash('md5').update(core+DEP[j[0]].map(src).join('')+run[j[0]]+add).digest('hex').slice(0,12);
 const todo=[];jobs.forEach((j,i)=>{const f=cf(j);if(fs.existsSync(f)&&!process.argv.includes('--fresh'))out[i]=v8.deserialize(fs.readFileSync(f));else todo.push(i)});
 const keep=new Set(jobs.map(j=>cf(j).slice(CD.length)));for(const f of fs.readdirSync(CD))if(!keep.has(f))fs.unlinkSync(CD+f);await Promise.all(Array.from({length:Math.min(n,todo.length)},()=>new Promise((ok,no)=>{const w=new Worker(new URL(import.meta.url));let cur;const go=()=>{if(next>=todo.length){w.postMessage(0);ok();return}cur=todo[next++];w.postMessage(jobs[cur])};w.on('message',r=>{out[cur]=r;fs.writeFileSync(cf(jobs[cur]),v8.serialize(r));if(process.argv.includes('--time'))console.log(r.t,jobs[cur].join(' '));go()});w.on('error',no);go()})));
 for(const r of out){for(const s of r.L){s.s.col=img(s.s.col);s.s.nor=img(s.s.nor);L.push(s)}Object.assign(anims,r.anims);Object.assign(meta.isles,r.meta.isles);Object.assign(meta.lights,r.meta.lights);clip.push(...r.clip);if(r.BD)for(const k in r.BD)BD[k]=r.BD[k].map(img)}}
for(const[k,im]of Object.entries(font()))L.push({n:k,s:{col:im,nor:plain(im)},x0:0,y0:0,w:im.w,h:im.h,ox:0,oy:0});
const col=(c,h,l)=>mat(l,c,h);const fl=(l,c,h,ct)=>Object.assign({ctr:ct},mat(l,c,h));const Y=oklch(.86,.17,90);
const TF={a:[mat(.68,.19,137),[fl(.95,.02,95,Y),fl(.74,.18,355,Y),fl(.72,.16,300,Y),fl(.85,.17,90)]],b:[mat(.74,.12,78),[fl(.7,.18,40)]],c:[mat(.45,.12,172),[Object.assign({ctr:oklch(.95,.08,190)},mat(.75,.14,195)),fl(.6,.2,320)]],d:[mat(.86,.06,225),[Object.assign({ctr:oklch(.97,.03,220)},mat(.8,.12,215)),fl(.62,.2,15)]],f:[mat(.64,.17,356),[Object.assign({ctr:oklch(.3,.05,290)},mat(.8,.14,195)),Object.assign({ctr:oklch(.3,.05,290)},mat(.86,.15,90))]],e:[mat(.44,.11,28),[Object.assign({ctr:oklch(.95,.12,90)},mat(.74,.2,50))]]};
for(const[b,[m,bl]]of Object.entries(TF)){for(let i=0;i<4;i++){const im=tuft(60+i,14,9+i*2,m,9+i,{thick:1});L.push({n:`tuft_${b}${i}`,s:{col:im,nor:plain(im)},x0:0,y0:0,w:im.w,h:im.h,ox:7,oy:im.h})}for(let i=4;i<7;i++){const im=tuft(80+i,14,14,m,5,{bloom:{p:b==='b'?.35:.75,m:bl}});L.push({n:`tuft_${b}${i}`,s:{col:im,nor:plain(im)},x0:0,y0:0,w:im.w,h:im.h,ox:7,oy:im.h})}}
// pack (shelf)
const AW=2048;L.sort((a,b)=>b.h-a.h||b.w-a.w);let x=1,y=1,rh=0;for(const s of L){if(x+s.w+1>AW){x=1;y+=rh+1;rh=0}s.x=x;s.y=y;x+=s.w+1;rh=Math.max(rh,s.h)}const need=y+rh+1;let AH=256;while(AH<need)AH+=64;
const A=new Img(AW,AH),N=new Img(AW,AH),frames={};
for(const s of L){for(let j=0;j<s.h;j++)for(let i=0;i<s.w;i++){const q=((j+s.y0)*s.s.col.w+i+s.x0)*4;const a=s.s.col.d,b=s.s.nor.d;if(!a[q+3])continue;A.set(s.x+i,s.y+j,[a[q],a[q+1],a[q+2]]);N.set(s.x+i,s.y+j,[b[q],b[q+1],b[q+2]])}frames[s.n]=[s.x,s.y,s.w,s.h,s.ox,s.oy]}
A.save('assets/atlas.png');N.save('assets/normal.png');
// backdrops + ground, one sheet per biome: 3 strips (1024x256) + ground tile + lip
const GR={a:[groundTile(3,[mat(.52,.09,52),mat(.62,.05,75)],oklch(.33,.07,40)),lipTile(4,mat(.7,.19,136))],b:[groundTile(5,[mat(.66,.13,52),mat(.74,.09,70)],oklch(.44,.12,36)),lipTile(6,mat(.85,.125,80),{flat:1})],c:[groundTile(8,[mat(.34,.07,298),mat(.42,.06,275)],oklch(.2,.05,295)),lipTile(9,mat(.53,.14,168))],d:[groundTile(12,[mat(.56,.08,248),mat(.7,.09,220)],oklch(.36,.08,262)),lipTile(13,mat(.94,.03,235))],e:[groundTile(15,[mat(.3,.05,18),mat(.36,.07,25)],oklch(.74,.2,48)),lipTile(16,mat(.44,.09,28))],f:[quiltTile(21,[mat(.48,.1,205),mat(.52,.14,355),mat(.62,.12,75),mat(.44,.12,300),mat(.52,.11,155)],oklch(.34,.06,300),oklch(.95,.03,90)),lipTile(22,mat(.66,.17,358))]};
for(const b of'abcdef'){const im=new Img(1024,1024);BD[b].forEach((s,i)=>im.blit(s,0,i*256));for(let i=0;i<8;i++){im.blit(GR[b][0],i*128,768);im.blit(GR[b][1],i*128,896)}im.save(`assets/bg_${b}.png`)}
fs.writeFileSync('assets/atlas.json',JSON.stringify({w:AW,h:AH,frames,anims,...meta}));
console.log(L.length,'sprites',AW+'x'+AH,'in',Date.now()-t0,'ms; touching edge:',clip.join(' ')||'none');
