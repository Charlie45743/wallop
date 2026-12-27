// How long the unlocks last: one fresh save plays run after run and spends as it goes. node tools/pace.mjs [skill] [seconds of real time]
// The bot moves well but never aims for quests, so a person who chases them will be quicker, and one who dies more will be slower.
import fs from 'node:fs'; import {buildSync} from 'esbuild';
const[skill=.8,budget=90]=process.argv.slice(2).map(Number),F=`node_modules/.cache/wallop-pace${process.env.TAG||''}.mjs`;buildSync({stdin:{contents:"export * from './src/game.js';export * from './src/data.js';export {inp} from './src/input.js'",resolveDir:'.'},bundle:true,format:'esm',outfile:F,logLevel:'error'});
globalThis.localStorage={getItem(){return null},setItem(){}};const g=await import('../'+F),{G,SAVE,HEROES,PERKS,QUESTS,WEPS,ITEMS}=g;G.A=JSON.parse(fs.readFileSync('assets/atlas.json'));G.F=G.A.frames;G.R={W:641,H:361,setTerrain(){}};G.easy=skill;G.sim=1;
const t0=Date.now();let play=0,n=0;const need=Object.keys({...WEPS,...ITEMS}).filter(k=>(WEPS[k]||ITEMS[k]).q).length;
while(Date.now()-t0<budget*1000){const own=SAVE.heroes,h=own[own.length-1-(n%Math.min(3,own.length))];g.startRun(h);const r=G.run,p=g.player();let won=0;SAVE.tier='normal';
 for(let f=0;f<3600*20;f++){const near=r.near,gt=G.W.poi.find(q=>q.t==='gate');let use=!!near&&(near.t==='chest'&&(near.free||r.gold>=g.chestCost())||near.t==='wanted'&&r.lvl>8||near.t==='cannon'&&!near.v||near.t==='shop'&&r.gold>90&&!near.v||near.t==='gate'&&(r.gate===3||r.gate===0&&r.t>125));if(!r.boss&&(r.gate===3||r.gate===0&&r.t>125)){p.bd=gt.x>p.x?1:-1;if(Math.abs(gt.x-p.x)<22)p.vx*=.5}
  const I=g.bot();g.inp.use=use;for(let k=0;k<2;k++){g.update(1/120,I);I.jumpP=I.downP=false;g.inp.use=false}
  if(r.prize){r.prize=0;g.offers('prize')[0].go()}if(r.chest){const c=r.chest;r.chest=null;g.rollItem(c.lucky)}if(r.open){const o=r.open;r.open=null;if(o.scr==='poster')g.takeJob(o.q);if(o.scr==='shop'){o.q.v=1;for(const s of o.q.stock)g.buy(s)}}
  while(r.pend>0&&!p.dead){r.pend--;const o=g.offers();(o.find(q=>q.evo)||o.find(q=>q.match)||o[Math.random()*o.length|0]).go()}
  if(p.dead>1)break;if(r.won){won=1;break}}
 const b=Math.round(r.silver+Math.floor(r.kills/11)+r.stage*12);SAVE.silver+=b;SAVE.hx[h]=(SAVE.hx[h]||0)+r.kills+r.stage*150;if(won){SAVE.wins++;SAVE.gr=Math.max(1,SAVE.gr)}SAVE.runs++;play+=r.total;n++;
 for(let go=1;go;){go=0;const nh=HEROES.find(q=>!own.includes(q.k));const ps=PERKS.filter(q=>(SAVE.perks[q.k]||0)<q.max).map(q=>[q,g.perkCost(q,SAVE.perks[q.k]||0)]).sort((a,b)=>a[1]-b[1])[0];if(nh&&SAVE.silver>=nh.cost){SAVE.silver-=nh.cost;own.push(nh.k);go=1}else if(ps&&SAVE.silver>=ps[1]&&(!nh||ps[1]<nh.cost*.25)){SAVE.silver-=ps[1];SAVE.perks[ps[0].k]=(SAVE.perks[ps[0].k]||0)+1;go=1}}
 const q=Object.keys(SAVE.q).length,u=QUESTS.filter(q=>q.u&&SAVE.q[q.k]).length;console.log(`run ${String(n).padStart(2)} ${h.padEnd(8)} ${won?'WIN ':'st '+(r.stage+1)} ${String(play/60|0).padStart(3)} min in | +${String(b).padStart(3)} buttons | quests ${q}/${QUESTS.length} unlocks ${u}/${need} heroes ${own.length}/${HEROES.length} shed ${Object.values(SAVE.perks).reduce((a,b)=>a+b,0)}/${PERKS.reduce((a,q)=>a+q.max,0)}`)}
process.exit(0)
