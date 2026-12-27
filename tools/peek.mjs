// quick look at a few sprites without a full bake: node tools/peek.mjs out.png scale width names... ('|' starts a row)
// heroes are hero:anim:frame, enemies are name or name:frame, props and icons use their own names
import {Img} from './png.mjs';import {M,render} from './sdf.mjs';import {HEROES,HERO_ANIMS} from './heroes.mjs';import {PROPS,ITEMS,ICONS} from './props.mjs';import {ENEMIES} from './enemies.mjs';import {oklch} from './palette.mjs';
const [out,s0,W0,...N]=process.argv.slice(2),s=+s0,W=+W0,pl=[];let x=2,y=2,rh=0;
for(const n of N){if(n==='|'){x=2;y+=rh+3;rh=0;continue}let r;const eb=n.split(':');if(ENEMIES[eb[0]]){const d=ENEMIES[eb[0]];r=render(d.f((eb[1]||0)/d.n),{w:d.w+14,h:d.h+12,oy:d.h+2})}else if(n.includes(':')){const[h,a,i]=eb;r=render(HEROES[h](a,i/HERO_ANIMS[a]),{w:64,h:64,oy:54,line:oklch(.17,.05,290)})}else{const p=PROPS[n]||ICONS[n]||ITEMS[n],m=new M(p.yaw??-.5,p.pitch??.24);p.fn(m,0);r=ICONS[n]&&!PROPS[n]?render(m,{w:34,h:34,oy:17}):render(m,{w:p.w+24,h:p.h+24,oy:p.oy??p.h+8})}const c=r.col;if(x+c.w>W){x=2;y+=rh+3;rh=0}pl.push([c,x,y]);x+=c.w;rh=Math.max(rh,c.h)}
const H=y+rh+2,o=new Img(W*s,H*s);for(let i=0;i<W*s;i++)for(let j=0;j<H*s;j++)o.set(i,j,[120,170,215]);
for(const[c,X,Y]of pl)for(let i=0;i<c.w*s;i++)for(let j=0;j<c.h*s;j++){const q=((j/s|0)*c.w+(i/s|0))*4;if(c.d[q+3])o.set(X*s+i,Y*s+j,[c.d[q],c.d[q+1],c.d[q+2]])}o.save(out);
