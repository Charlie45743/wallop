// Look at sprites without playing. node tools/gallery.mjs icons|mobs|heroes|shots|props|minis <out.png> [filter,filter]
import {render} from './sdf.mjs'; import {Img} from './png.mjs'; import {M} from './sdf.mjs'; import {oklch} from './palette.mjs'; import {HEROES} from './heroes.mjs'; import {ENEMIES} from './enemies.mjs'; import {MINIS} from './minis.mjs'; import {ICONS,ITEMS,PROPS} from './props.mjs';
const[,,what,out,filt]=process.argv,INK=oklch(.17,.05,290),F=filt?.split(','),ok=k=>!F||F.includes(k),mk=(p,...a)=>{const m=new M(p.yaw??-.5,p.pitch??.24);p.fn(m,...a);return m};
const L=[];let cols=12,cell=40,sc=4;
if(what==='icons')for(const k in ICONS)ok(k)&&L.push([k,render(mk(ICONS[k]),{w:34,h:34,oy:17}).col]);
if(what==='shots')for(const k in ITEMS){const p=ITEMS[k];ok(k)&&L.push([k,render(mk(p,0),{w:p.w+8,h:p.h+8,oy:p.oy?p.oy+4:(p.h+8)/2}).col])}
if(what==='mobs')for(const k in ENEMIES)if(ok(k)){const d=ENEMIES[k];for(const i of F?[0,d.n>>2,d.n>>1]:[0])L.push([k,render(d.f(i/d.n),{w:d.w+14,h:d.h+12,oy:d.h+2}).col])}
if(what==='heroes')for(const k in HEROES)if(ok(k))for(const[a,t]of[['idle',0],['run',0],['run',.25],['jump',0],['fall',0],['slide',0],['slam',0]])L.push([k+a,render(HEROES[k](a,t),{w:64,h:64,oy:54,line:INK}).col]);
if(what==='props')for(const k in PROPS)if(ok(k)){const p=PROPS[k];L.push([k,render(mk(p),{w:p.w+24,h:p.h+24,oy:p.isle?p.oy+10:p.h+8}).col])}
if(what==='minis')for(const k in MINIS)if(ok(k)){const d=MINIS[k];for(const a in d.anims)for(let i=0;i<d.anims[a];i+=a.startsWith('walk')?3:1)L.push([k+'_'+a+i,render(d.f(a,i/d.anims[a]),{w:d.w+20,h:d.h+20,oy:d.oy+10}).col])}
cell=Math.max(...L.map(l=>Math.max(l[1].w,l[1].h)))+2;cols=what==='heroes'?7:Math.max(4,Math.min(L.length,Math.floor(480/cell)));sc=Math.max(1,Math.min(6,Math.floor(1900/(cols*cell))));
const rows=Math.ceil(L.length/cols),o=new Img(cols*cell,rows*cell).fill(what==='icons'?[52,34,66]:[116,190,92]);L.forEach(([,s],i)=>o.blit(s,(i%cols)*cell+((cell-s.w)>>1),(i/cols|0)*cell+cell-s.h-1,true));o.scale(sc).save(out);
for(let r=0;r<rows;r++)console.log(L.slice(r*cols,r*cols+cols).map(l=>l[0]).join(' '));
