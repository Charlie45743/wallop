import {M} from './sdf.mjs'; import {mat,flat} from './palette.mjs';
export const C={
  steel:mat(.74,.03,250),steelD:mat(.52,.035,265),gold:mat(.8,.15,85),red:mat(.6,.21,25),blue:mat(.56,.16,255),navy:mat(.4,.11,268),
  leather:mat(.5,.08,55),boot:mat(.42,.06,45),skin:mat(.8,.09,60),bone:mat(.9,.04,90),boneD:mat(.76,.05,80),white:mat(.95,.02,95),
  orange:mat(.74,.17,55),green:mat(.72,.19,140),lime:mat(.85,.17,118),purple:mat(.5,.18,300),violet:mat(.62,.17,310),pink:mat(.75,.15,5),
  wood:mat(.55,.09,58),woodD:mat(.42,.07,50),black:flat(.17,.03,285),eye:flat(.98,.01,95,{pri:1.3}),pupil:flat(.16,.03,285,{pri:1.7}),glow:flat(.88,.16,95,{em:.8,pri:2}),
  cream:mat(.9,.06,85),teal:mat(.66,.12,195)};
// pale heroes get warmer, deeper shading than props of the same colour
const PALE={bone:mat(.87,.05,92),boneD:mat(.72,.055,82),goose:mat(.87,.045,72),wing:mat(.66,.05,55)};
const PI=Math.PI,S=Math.sin,K=Math.cos;
const HAT={felt:mat(.36,.08,285)};
export function rig(anim,t){const a=t*2*PI;
  const r={y:0,lean:0,fl:[0,0],fr:[0,0],hl:[2,0],hr:[2,0],head:0,hy:0,sq:1,a};
  if(anim==='idle'){const b=S(a);r.y=b*.6;r.hy=b*.5;r.hl=[1,b*.7];r.hr=[1,b*.7]}
  if(anim==='run'){const f=p=>[K(p)*6.5,Math.max(0,S(p))*5.5];r.fl=f(-a);r.fr=f(-a+PI);r.y=Math.abs(S(a))*2.2;r.lean=-.2;r.hl=[-K(-a)*6,Math.abs(K(a))*2];r.hr=[K(-a)*6,Math.abs(K(a))*2];r.head=S(a*2)*.06;r.hy=-S(a*2+.8)*.7}
  if(anim==='jump'){r.y=2;r.lean=-.1;r.fl=[3,5];r.fr=[-4,1];r.hl=[3,8];r.hr=[-2,7];r.hy=.8}
  if(anim==='fall'){const b=S(a)*1.2;r.y=2;r.lean=.05;r.fl=[4,2+b];r.fr=[-4,3-b];r.hl=[4,10+b];r.hr=[-3,10-b];r.hy=1}
  if(anim==='slide'){const b=S(a)*.6;r.y=-3.5;r.lean=.5;r.fl=[11,2.5];r.fr=[8,.5];r.hl=[-6,5+b];r.hr=[2,8-b];r.head=-.3}
  if(anim==='slam'){const b=S(a)*.5;r.y=3;r.lean=-.25;r.fl=[2,6];r.fr=[-1,5.5];r.hl=[4,13+b];r.hr=[0,13-b];r.hy=-1.5;r.head=.2}
  return r}
function legs(m,r,C1,C2,o={}){const h=o.hip??8.5,w=o.w??3,rad=o.r??1.9;for(const[f,z]of[[r.fl,w],[r.fr,-w]]){const fx=f[0],fy=f[1]+1.6;m.limb(C1,[0,h+r.y,z*.8],[fx-.6,fy+1,z],rad,rad*.85);m.ball(C2,fx+.8,fy,z,o.fx??3.2,1.9,2.1)}}
function hands(m,r,C1,C2,o={}){const y=(o.y??13)+r.y,w=o.w??5.5;for(const[h,z]of[[r.hl,w],[r.hr,-w]]){m.limb(C1,[0,y,z*.75],[h[0],y-4.5+h[1],z*1.25],o.r??1.5);m.ball(C2,h[0]+.3,y-5+h[1],z*1.3,2.1)}}

export const HEROES={
 dunk(anim,t){const m=new M(-.85),r=rig(anim,t);legs(m,r,C.navy,C.boot);
  m.at(0,r.y,0,m=>m.rz(r.lean,m=>{
   m.cone(C.blue,0,11,0,5.8,4.6,4.4,1.5);m.ring(C.leather,0,8.6,0,5,1.05);m.box(C.gold,5.2,8.7,0,.9,1.4,1.5,.3);
   m.box(C.gold,4.9,12.6,0,.6,1.7,.5,.2);m.box(C.gold,4.9,12.9,0,.6,.5,1.6,.2);
   m.sm(1,m=>{m.limb(C.red,[-3.5,15,0],[-8-(anim==='run'?3:0)-(anim==='slam'?-2:0),9+(anim==='slam'||anim==='fall'?9:anim==='run'?3+S(r.a*2):0),1],3.4,2.2)});
   m.at(0,15.5+r.hy,0,m=>m.rz(r.head,m=>{
    m.cone(C.steel,0,6.6,0,6.7,7.3,5.8,1.4);m.ball(C.steel,0,12,0,6.6,2.8,6.6);m.ring(C.steelD,0,1.6,0,6.3,1.1);m.ring(C.gold,0,11.6,0,6.7,.75);
    m.box(C.black,5.4,7.4,0,2.3,1.75,5,.5);m.box(C.steel,7.3,6,0,.8,5,.9,.3);
    m.ball(C.glow,7.2,7.4,2.6,1.1,1.45,1.15);m.ball(C.glow,7.2,7.4,-2.7,1.1,1.45,1.15);
    m.sm(1.5,m=>{const w=S(r.a+1)*.8;m.ball(C.red,-1,16,0,2,2.6,1.8);m.ball(C.red,-4,17.6+w*.4,0,3,2.4,1.9);m.ball(C.red,-7.5,15.4+w,0,2.3,2.8,1.6)});
   }))}));hands(m,r,C.blue,C.leather);return m},
 gristle(anim,t){const m=new M(-.85),r=rig(anim,t);legs(m,r,PALE.bone,PALE.boneD,{r:1.2,fx:3});
  m.at(0,r.y,0,m=>m.rz(r.lean,m=>{
   m.limb(PALE.bone,[0,7,0],[0,15,0],1.3);m.ball(PALE.bone,0,7.6,0,3.2,1.6,3.6);for(const y of[10,12.2,14.4])m.ring(PALE.bone,0,y,0,3.1+(y-10)*.25,.8);
   m.sm(1,m=>{m.ring(C.red,0,16.2,0,3.4,1.5);const w=anim==='run'?S(r.a*2)*1.5+4:anim==='fall'||anim==='slam'?8:0;m.limb(C.red,[-3,16,-1],[-9,12+w,-1],1.6,1.3)});
   m.at(0,17+r.hy,0,m=>m.rz(r.head,m=>{
    m.sm(2,m=>{m.ball(PALE.bone,-.5,7.4,0,7.4,6.6,6.8);m.box(PALE.bone,2.6,2.2,0,3.8,2.2,3.8,1.2)});
    m.ball(C.black,5.8,7,3.1,1.9,2.5,2.1);m.ball(C.black,5.8,7,-3.1,1.9,2.5,2.1);m.ball(C.glow,7.3,6.8,2.9,.9,1.1,1);m.ball(C.glow,7.3,6.8,-3.1,.9,1.1,1);
    m.ball(C.black,7,4.1,0,.8,1,.9);for(const z of[-2.2,0,2.2])m.box(C.black,6.2,1.7,z,.6,1.2,.32,.1);
    // a pirate hat worn sideways, skull to the crowd
    m.at(-.6,12.6,0,m=>m.ry(.42,m=>m.rz(.06,m=>{m.cone(HAT.felt,0,.6,0,6.6,6.2,1.6,.8);m.sm(1.6,m=>{m.ball(HAT.felt,0,4,0,7.4,5.4,2.9);m.ball(HAT.felt,-7,2.4,0,4.4,2.5,2.4);m.ball(HAT.felt,7,2.4,0,4.4,2.5,2.4)});
     for(let i=0;i<8;i++){const u=i/8*2-1,v=(i+1)/8*2-1,Y=q=>1.6+7.6*Math.pow(Math.max(0,1-q*q),.75);m.limb(C.gold,[u*11.2,Y(u),1.1],[v*11.2,Y(v),1.1],.75)}
     m.ball(PALE.bone,0,4.5,3,2.3,2.1,1.2);m.box(PALE.bone,0,2.5,3.1,1.2,.8,.7,.3);for(const s of[1,-1])m.ball(C.black,s*1,4.6,4.1,.65,.75,.5)})));
   }))}));hands(m,r,PALE.bone,PALE.bone,{r:1,w:5});return m},
 duchess(anim,t){const m=new M(-.7),r=rig(anim,t);
  for(const[f,z]of[[r.fl,2.6],[r.fr,-2.6]]){m.limb(C.orange,[-.5,8+r.y,z],[f[0]-.6,f[1]+2,z],1.05);m.box(C.orange,f[0]+1,f[1]+1,z,2.9,.8,2.1,.6)}
  m.at(0,r.y,0,m=>m.rz(r.lean*.7,m=>{const flap=anim==='fall'||anim==='jump'||anim==='slam'?1.15+S(r.a)*.5:anim==='run'?.25+S(r.a*2)*.2:anim==='slide'?.6:.05;
   m.sm(2.5,m=>{m.ball(PALE.goose,-1,11,0,8.6,6,6);m.ball(PALE.goose,-8,13.5,0,3.6,2.4,2.8);m.limb(PALE.goose,[4.5,13,0],[6+r.head*4,25+r.hy,0],3.8,2.7);m.ball(PALE.goose,6.8+r.head*4,27.5+r.hy,0,4.6,4.3,4.2)});
   for(const s of[1,-1])m.at(0,13.5,s*5.4,m=>m.rx(-s*flap,m=>m.rz(.15,m=>{m.ball(PALE.goose,-2,-2.4,s*.6,6.6,4.2,1.5);m.ball(PALE.wing,-6.2,-3.4,s*.7,3.4,2.4,1.2)})));
   m.ring(C.pink,5.2,17.6+r.hy*.5,0,3.7,1.15);m.ball(C.gold,8.6,16.6+r.hy*.5,0,1.5,1.7,1.6);
   const hx=6.8+r.head*4,hy=27.5+r.hy;const op=anim==='slam'||anim==='fall'?1.4:0;m.cone(C.orange,hx+4.4,hy-.6,0,1,1,.6,.3);m.limb(C.orange,[hx+3.2,hy-.3,0],[hx+9,hy-.9+op*.5,0],2.3,1.2);if(op)m.limb(C.orange,[hx+3,hy-1.8,0],[hx+7.4,hy-3.4,0],1.4,.9);
   m.ball(C.pupil,hx+2.8,hy+1.4,3.2,1.25,1.6,1.1);m.ball(C.pupil,hx+3.2,hy+1.4,-3,1.2,1.6,1.1);
   m.at(hx-1,hy+4.6,0,m=>m.rz(.12,m=>{m.cone(C.gold,0,0,0,3.3,3.7,1.3,.3);for(let i=0;i<5;i++){const a=i/5*2*PI+.3;m.cone(C.gold,K(a)*3.1,2.4,S(a)*3.1,1.25,.45,1.7,.2)}m.ball(C.red,3.4,.1,.6,.9,1,.9)}));
  }));return m},
 bogwick(anim,t){const m=new M(-.85),r=rig(anim,t);legs(m,r,C.green,C.lime,{r:1.8,fx:4.2,w:3.6});
  m.at(0,r.y,0,m=>m.rz(r.lean,m=>{
   m.cone(C.purple,0,10.6,0,7.2,4.2,5,1.6);m.ring(C.gold,0,7.4,0,6.4,.8);m.ball(C.gold,4.9,13,0,1.2,1.5,1.4);
   m.at(0,14.5+r.hy,0,m=>m.rz(r.head,m=>{
    m.sm(2,m=>{m.ball(C.green,0,5.4,0,8,5.4,8.4);m.ball(C.lime,1.6,2.9,0,7,3.2,7.2);m.ball(C.green,2.6,9.6,4.9,3.2,3.4,3.2);m.ball(C.green,2.6,9.6,-4.9,3.2,3.4,3.2)});
    m.ball(C.eye,4.3,10,5.1,2.5,2.9,2.6);m.ball(C.eye,4.3,10,-4.9,2.5,2.9,2.6);m.ball(C.pupil,6.4,9.9,5,1.1,1.8,1.4);m.ball(C.pupil,6.4,9.9,-4.6,1.1,1.8,1.4);
    m.box(C.black,6.8,4.3,0,1.7,.42,5,.2);
    m.at(-1.6,11.2,0,m=>m.rz(.18,m=>{const w=S(r.a)*.7,u=anim==='fall'||anim==='slam'?2:0;m.cone(C.purple,0,0,0,8.4,8,.8,.5);m.ring(C.gold,0,1.6,0,5,.9);m.cone(C.purple,0,4.5,0,5.2,3,4,.4);m.sm(1,m=>{m.limb(C.purple,[0,8,0],[-3.4,12+u,0],3,2);m.limb(C.purple,[-3.4,12+u,0],[-8.5,11.5+w+u*2,0],2,.9)});m.ball(C.gold,-9.5,11+w+u*2,0,1.6)}));
   }))}));hands(m,r,C.purple,C.green,{r:2});return m}
};
export const HERO_ANIMS={idle:6,run:8,jump:1,fall:2,slide:2,slam:2};
// ---- second wave of heroes ----
const K2={capy:mat(.6,.09,55),capyD:mat(.46,.08,45),orangeF:mat(.76,.18,58),leaf:mat(.66,.19,138),lilac:mat(.68,.13,305),hair:mat(.86,.02,270),skin:mat(.83,.075,55),shawl:mat(.72,.16,5),glass:flat(.82,.1,220,{pri:1.5}),shell:mat(.56,.12,60,{tex:(x,y,z)=>S(x*1.1)*S(z*1.1+1)>.55?-1.1:0}),shellR:mat(.84,.09,85),turt:mat(.72,.16,150),bot:mat(.74,.16,50),botD:mat(.44,.04,265),screen:flat(.24,.06,250,{pri:1.2}),face:flat(.88,.17,155,{em:.85,pri:2})};
export {K2};
Object.assign(HEROES,{
 cappy(anim,t){const m=new M(-.75),r=rig(anim,t);legs(m,r,K2.capy,K2.capyD,{r:2.2,fx:3.2,w:3.4});
  m.at(0,r.y,0,m=>m.rz(r.lean*.8,m=>{m.sm(2,m=>{m.ball(K2.capy,-.5,12,0,7,6.6,6.4);m.ball(K2.capy,-.5,9.4,0,6.8,4.6,6.2)});m.ring(C.teal,.4,17.4,0,5,1.5);
   m.at(1,22.5+r.hy,0,m=>m.rz(r.head,m=>{m.sm(1.8,m=>{m.ball(K2.capy,-.5,0,0,6.6,6,5.8);m.box(K2.capy,5.6,-1.4,0,5,3.9,4.2,2)});m.ball(K2.capyD,10,.6,0,1.3,1.5,2.8);for(const s of[1,-1]){m.ball(K2.capyD,-3,5.4,s*3.6,1.7,1.9,1.4);m.ball(C.pupil,4,2,s*4.7,1.5,1.2,1);m.box(K2.capyD,4,3.3,s*4.9,1.9,.5,.9,.2)}
    m.ball(K2.orangeF,0,9.4+S(r.a+1)*.4,0,4,3.7,4);m.ball(K2.leaf,1.2,13.2,0,2.2,.8,1.4)}))}));hands(m,r,K2.capy,K2.capyD,{r:1.8});return m},
 shelldon(anim,t){const m=new M(-.7),r=rig(anim,t);const shell=m=>{m.sm(1,m=>m.ball(K2.shell,0,0,0,9.4,7,9.4));m.ring(K2.shellR,0,-2.4,0,8.6,1.7);m.cone(K2.shellR,0,-4,0,6.4,7.6,1.4,.6)};
  if(anim==='slide'||anim==='slam'){m.at(0,anim==='slam'?12:7,0,m=>m.rz(anim==='slam'?S(r.a)*.3:-.1+S(r.a)*.1,m=>m.ry(t*PI,m=>{shell(m);m.ball(C.pupil,8.6,-2.4,2,.9,1.1,1);m.ball(C.pupil,8.6,-2.4,-2,.9,1.1,1)})));return m}
  legs(m,r,K2.turt,K2.turt,{r:2.2,fx:3,w:3.4});m.at(0,r.y,0,m=>m.rz(r.lean,m=>{m.ball(K2.shellR,1.4,12,0,5,6.4,5.6);m.at(-3.6,13,0,m=>m.rz(1.25,shell));
   m.at(3,22+r.hy,0,m=>m.rz(r.head,m=>{m.sm(2,m=>{m.ball(K2.turt,0,0,0,6,5.6,5.6);m.ball(K2.turt,4.6,-1.4,0,3.6,3,3.8);m.limb(K2.turt,[-1.4,-4,0],[-3,-8,0],3)});for(const s of[1,-1]){m.ball(C.eye,3,2.4,s*3.5,2.2,2.7,2.2);m.ball(C.pupil,4.9,2.4,s*3.7,.9,1.5,1.1)}m.ring(C.red,-.4,3.6,0,5.4,1);m.limb(C.red,[-5.4,3.6,0],[-9.4,2.6+S(r.a)*1.5,1],1.1,.7);m.box(C.black,6,-2.4,0,1.8,.4,2.6,.2)}))}));hands(m,r,K2.turt,K2.turt,{r:1.7});return m}
});

// ---- third wave of heroes ----
const K3={shirt:mat(.72,.13,195),shirtR:mat(.62,.2,20),skin:mat(.8,.085,58),tash:mat(.4,.07,45),china:mat(.84,.045,235),chinaD:mat(.55,.15,255),tea:mat(.55,.13,55),fox:mat(.68,.18,48),foxW:mat(.88,.04,75),foxD:mat(.38,.06,40),hood:mat(.55,.15,155),coat:mat(.8,.16,90),coatD:mat(.62,.13,80),cat:mat(.5,.035,265),catW:mat(.86,.03,80)};
export {K3};
const KN={pin:mat(.88,.035,80),shorts:mat(.5,.18,262)};
Object.assign(HEROES,{
 bert(anim,t){const m=new M(-.8),r=rig(anim,t);legs(m,r,KN.pin,C.red,{r:1.6,fx:3.6,hip:6,y0:0});
  // the last bowling pin standing. Boxing gloves, a championship belt and a grudge
  m.at(0,r.y,0,m=>m.rz(r.lean,m=>{m.sm(3.6,m=>{m.ball(KN.pin,0,11.4,0,8.2,8,8);m.limb(KN.pin,[0,14,0],[.2,24+r.hy,0],5.6,3.2);m.ball(KN.pin,.4,29+r.hy,0,5.9,6.3,5.9)});
   m.ring(C.red,.1,19.8+r.hy*.4,0,3.9,1.15);m.ring(C.red,.2,23.4+r.hy*.8,0,3.5,1.15);m.cone(KN.shorts,0,7.4,0,6.8,8.3,2.2,1);m.ring(C.gold,0,10.2,0,8.2,1.1);m.at(0,10.4,0,m=>m.ry(-.45,m=>{m.ball(C.gold,8.6,0,0,1.4,2.6,3);m.ball(C.red,9.8,0,0,.6,1.1,1.2)}));
   m.at(.4,29+r.hy,0,m=>m.rz(r.head,m=>m.ry(-.3,m=>{for(const s of[1,-1]){m.ball(C.eye,4.8,0,s*2.5,1.6,2.3,1.9);m.ball(C.pupil,6.2,-.2,s*2.2,.8,1.5,1)}for(const s of[1,-1])m.limb(C.black,[6.6,1.6,s*.9],[5,3.6,s*4.2],.75);m.limb(C.black,[6,-3.4,-1.4],[6,-3.6,1.8],.5)})))}));
  const y=14.6+r.y;for(const[h,z]of[[r.hl,8],[r.hr,-8]]){m.limb(KN.pin,[0,y,z*.7],[h[0]+1,y-3+h[1],z*1.15],1.3);m.sm(1,m=>{m.ball(C.red,h[0]+2.4,y-3.4+h[1],z*1.25,3,3,2.9);m.ball(C.red,h[0]+3.6,y-1.6+h[1],z*1.1,1.4)});m.ball(C.white,h[0]+.4,y-3.4+h[1],z*1.2,1.4,1.9,1.9)}return m},
});
// ---- fourth wave of heroes ----
const K4={wool:mat(.89,.035,85),woolD:mat(.8,.045,75),face:mat(.4,.05,320),skin:mat(.8,.075,35),pants:mat(.95,.02,95),welly:mat(.78,.16,88),
 tin:mat(.68,.025,240,{tex:(x,y,z)=>S(Math.atan2(z,x)*11)>.35?-1.1:0}),tinL:mat(.78,.025,235),tinD:mat(.52,.03,250),fur:mat(.68,.05,65),furD:mat(.32,.05,320),furW:mat(.95,.025,90)};export{K4};
const baa=shorn=>(anim,t)=>{const m=new M(-.8),r=rig(anim,t);legs(m,r,K4.face,K4.welly,{r:1.5,fx:3.5});
 m.at(0,r.y,0,m=>m.rz(r.lean,m=>{
  if(shorn){m.sm(1.6,m=>{m.ball(K4.skin,0,12.6,0,4.9,5.6,4.7);m.limb(K4.skin,[0,15,0],[1,20,0],3.2,2.8)});m.cone(K4.pants,0,9,0,5.1,5.5,2.5,1);m.ring(C.red,0,11.3,0,5,.7);for(const[x,z]of[[4.6,2],[2,4.7],[-1.6,4.9],[5,-1.6]])m.ball(C.red,x,8.8,z,.9,1.05,.9);for(const[x,y,z]of[[-3,16.6,2.6],[2.4,15.4,3.8]])m.ball(K4.wool,x,y,z,1.5)}
  else{m.ball(K4.woolD,0,12.4,0,7,6.6,6.6);for(let i=0;i<20;i++){const y=1-2*(i+.5)/20,q=Math.sqrt(1-y*y),a=i*2.4+.4;m.ball(K4.wool,K(a)*q*6.2,12.4+y*5.8,S(a)*q*6,3.2+(i%3)*.35)}m.ball(K4.wool,-8.6,12+S(r.a)*.5,0,2.6)}
  m.ring(C.red,1.2,18+r.hy*.5,0,3.6,1);m.ball(C.gold,4.6,16.4+r.hy*.5,1.2,1.7,1.8,1.7);
  m.at(1.8,22.6+r.hy,0,m=>m.rz(r.head,m=>{m.sm(1.8,m=>{m.ball(K4.face,0,0,0,5.4,5.4,4.8);m.ball(K4.face,5,-1.8,0,3.6,3.1,3.2)});m.ball(C.pink,8.1,-1,0,.9,.8,1.5);
   for(const s of[1,-1]){const f=(anim==='fall'||anim==='slam'?3.4:0)+S(r.a*(anim==='run'?2:1))*.7;m.limb(K4.face,[-1.4,1.6,s*4],[-3,.4+f,s*9.4],1.7,1.4);m.ball(C.pink,-2,1+f*.7,s*8,1.4,.9,1.2);
    m.ball(C.eye,3.7,1.6,s*2.9,2,2.4,2);m.ball(C.pupil,5.3,1.4,s*2.9+.2,.95,1.5,1.1);m.ball(K4.face,3.9,3.5,s*2.9,2.2,1.1,2.3)}
   for(const[x,y,z,q]of[[-1,5.4,0,3.5],[-3.4,4.2,2.2,2.8],[-3.4,4.2,-2.2,2.8],[1.8,5.6,1.9,2.5],[1.8,5.6,-1.9,2.5],[-.4,8,.4,2.5]])m.ball(K4.wool,x,y,z,q)}))}));
 hands(m,r,shorn?K4.skin:K4.wool,K4.face,{r:shorn?1.4:2});return m};
const lid=(m,b=0)=>{m.cone(K4.tinL,0,0,0,8.2,7.4,.9,.4);m.ball(K4.tinL,0,.8,0,6.6,2,6.6);m.ring(K4.tinD,0,-.4,0,7.9,.6);m.limb(K4.tinD,[-1.9,2.4,b],[-1.4,4.1,b],.7);m.limb(K4.tinD,[1.9,2.4,b],[1.4,4.1,b],.7);m.limb(K4.tinD,[-1.4,4.1,b],[1.4,4.1,b],.75)};
const can=m=>{m.cone(K4.tin,0,0,0,5.9,7.2,6.2,.5);m.ring(K4.tinL,0,5.8,0,7.1,.85);m.ring(K4.tinL,0,-1,0,6.5,.7);m.ring(K4.tinD,0,-5.8,0,5.8,.8)};
Object.assign(HEROES,{
 baabara:baa(0),shorn:baa(1),
 bins(anim,t){const m=new M(-.8),r=rig(anim,t);
  // gets back in the bin to roll, and shuts the lid to slam
  if(anim==='slide'){m.at(0,8.6,0,m=>m.rx(PI/2,m=>m.ry(t*PI+.4,m=>{m.scale(1.04,can);m.at(0,6.8,0,m=>lid(m))})));return m}
  if(anim==='slam'){m.at(0,10,0,m=>m.rz(S(r.a)*.14,m=>{m.scale(1.06,can);m.ball(C.black,0,7,0,6,1.2,6);for(const s of[1,-1]){m.ball(C.glow,5.9,7.5,s*2.4,.9,.9,1.2)}m.at(-.4,9.4,0,m=>lid(m))}));return m}
  legs(m,r,K4.furD,K4.furD,{r:1.7,fx:3.2});
  m.at(0,r.y,0,m=>m.rz(r.lean*.8,m=>{const w=S(r.a*(anim==='run'?1:1))*1.4,up=anim==='fall'||anim==='jump'?3:0;
   m.sm(.6,m=>{const P=[[-5,9],[-8.6,8.4+w*.3],[-11.4,10.4+w*.6+up],[-13,13.6+w+up],[-12.6,17+w*1.2+up*1.4]];for(let i=0;i<4;i++)m.limb(i%2?K4.furD:K4.furW,[...P[i],0],[...P[i+1],0],2.8,2.9);m.ball(K4.furD,P[4][0],P[4][1]+1,0,2.4)});
   m.at(0,12.4,0,can);for(const s of[1,-1])m.ring(K4.tinD,0,14.6,s*7.4,1.5,.5);
   m.at(1,22.8+r.hy,0,m=>m.rz(r.head,m=>{m.ball(K4.fur,0,.6,0,7,6.2,7);
    // one clean mask across both eyes, a white muzzle under it
    m.ball(K4.furD,2.4,1.2,0,5.7,2.5,6.6);m.sm(1,m=>{m.ball(K4.furW,4.4,-2.8,0,4.4,2.4,4);m.ball(K4.furW,1.4,-3,0,5.4,1.8,6)});m.ball(C.pupil,9,-1.8,0,1.3,1.2,1.5);
    for(const s of[1,-1]){m.ball(C.eye,7.3,1.4,s*3,1.3,1.7,1.7);m.ball(C.pupil,8.4,1.2,s*2.9,.6,1.1,.9);m.limb(K4.fur,[-1,4.4,s*5.6],[-1.4,8.4,s*8],2.1,.9);m.ball(K4.furD,-.2,6,s*7,1,1.6,.8)}
    m.at(-1,7+S(r.a+1)*.35+(anim==='fall'||anim==='slam'?2:0),0,m=>m.rz(.2,m=>m.scale(.68,m=>lid(m))))}))}));
  hands(m,r,K4.fur,K4.furD,{r:1.6,w:7});return m}});
// ---- Football Boots: the same pose with a pair of studded boots over whatever feet the hero has
const BT={boot:mat(.62,.25,8),bootD:mat(.45,.19,8),sock:mat(.95,.02,95),stud:mat(.86,.17,95)};export{BT};
const FEET={dunk:[.8,1.6,3],gristle:[.8,1.6,3],duchess:[.8,1.4,2.6],bogwick:[.9,1.6,3.6],cappy:[.8,1.6,3.4],shelldon:[.8,1.6,3.4],bert:[.8,1.6,3],baabara:[.8,1.6,3],shorn:[.8,1.6,3],bins:[.8,1.6,3]};
export function boot(m,s=1){m.scale(s,m=>{m.sm(1.6,m=>{m.ball(BT.boot,1.2,.4,0,4.7,2.5,2.9);m.ball(BT.boot,-1.6,1.4,0,2.9,3,2.7)});m.cone(BT.sock,-1.7,4.3,0,2.7,2.9,1.2,.4);m.box(BT.sock,1.2,1.5,0,.75,2,3,.3);m.box(BT.bootD,.8,-1.9,0,4.8,.7,2.6,.4);for(const x of[-2.6,1,4])m.box(BT.stud,x,-2.9,0,.8,.7,2.2,.2)})}
export function booted(k,anim,t){const m=HEROES[k](anim,t),r=rig(anim,t),[dx,dy,w]=FEET[k];const tuck=k==='shelldon'||k==='bins',L=tuck&&anim==='slide'?[[10.5,3.4,3.4,.25],[8.5,1.8,-3.4,.25]]:tuck&&anim==='slam'?[[2,4.6,3.4,-.5],[-1,4.2,-3.4,-.5]]:[[r.fl,w],[r.fr,-w]].map(([f,z])=>[f[0]+dx,f[1]+dy,z,anim==='slide'?.35:anim==='run'?-f[1]*.09:anim==='idle'?0:-.35]);
 for(const[x,y,z,a]of L)m.at(x,y+.9,z,m=>m.rz(a,m=>boot(m)));return m}
