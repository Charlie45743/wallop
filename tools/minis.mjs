// Mini-bosses. Each one is made of a different stuff: hedge, gold, stained glass, wool, china, paper.
import {M} from './sdf.mjs'; import {mat,flat} from './palette.mjs'; import {C} from './heroes.mjs'; import {E} from './enemies.mjs';
const PI=Math.PI,T=PI*2,S=Math.sin,K=Math.cos,fl=Math.floor;
const hash=(a,b,c=0)=>{const v=S(a*127.1+b*311.7+c*74.7)*43758.5;return v-fl(v)};
const step=(t,l,h)=>{const a=t*T;return{a,l:[S(a)*l,Math.max(0,K(a))*h],r:[-S(a)*l,Math.max(0,-K(a))*h],y:Math.abs(K(a))}};
// --- hedge
const blossom=flat(.86,.12,350),blossomY=flat(.9,.15,95),leafL=mat(.7,.17,130),leafD=mat(.4,.11,155);
const hedge=mat(.54,.145,142,{tex:(x,y,z)=>{const h=hash(fl(x/2.3),fl(y/2.3),fl(z/2.3));return h>.972?blossom:h>.955?blossomY:h>.74?.95:h<.24?-1.15:0}});
const pot=mat(.62,.14,42),potD=mat(.5,.13,38),twig=mat(.45,.07,55),blade=mat(.84,.02,240),glowY=flat(.93,.17,100,{em:1,pri:1.6});
// --- gold and lapis
const gold=mat(.82,.15,86),goldD=mat(.62,.13,72),lapis=mat(.45,.17,262),turq=mat(.74,.12,190),carn=mat(.58,.19,30),wrap=mat(.87,.05,85,{tex:(x,y,z)=>S(y*2.2+x*.7+z*.4)>.55?-1.3:0}),soulP=flat(.8,.17,310,{em:1,pri:1.6}),dark=flat(.16,.05,300);
const stripes=mat(.82,.15,86,{tex:(x,y)=>((fl(y/3)%2)+2)%2?lapis:0});
const chev=mat(.82,.15,86,{tex:(x,y,z)=>{const a=Math.atan2(z,x)*9,q=((y+Math.abs(((a%6)+6)%6-3))/3.2),i=((fl(q)%4)+4)%4;return i===0?lapis:i===1?turq:i===2?carn:0}});
// --- stained glass
const lead=mat(.27,.03,280),leadG=mat(.66,.12,80),PANE=[[.6,.22,18],[.72,.17,55],[.86,.16,95],[.68,.17,150],[.7,.13,205],[.52,.2,268],[.58,.23,325]].map(q=>mat(...q,{em:.55}));
const glass=(ox,oy,sz,seed)=>mat(.6,.2,300,{em:.5,seed,tex:(x,y,z)=>{const u=z,v=y;const du=u-ox,dv=v-oy,r=Math.hypot(du,dv),a=Math.atan2(dv,du);
  // a rose in the middle of the wing, cut panes round it
  if(r<sz*.17)return PANE[2];if(r<sz*.17+1.3)return lead;if(r<sz*.46){const n=8,q=(a/T*n%1+1)%1;return Math.abs(q-.5)>.5-.9/(r*T/n)?lead:PANE[(fl(a/T*n+n)+seed)%2?0:5]}if(r<sz*.46+1.4)return leadG;
  let b1=1e9,b2=1e9,id=0;const G=sz*.36;for(let i=-3;i<4;i++)for(let j=-3;j<4;j++){const cx=fl(u/G)+i,cy=fl(v/G)+j,X=(cx+.2+.6*hash(cx,cy,seed))*G,Y=(cy+.2+.6*hash(cy,cx,seed+3))*G,d=Math.hypot(u-X,v-Y);if(d<b1){b2=b1;b1=d;id=cx*7+cy*13}else if(d<b2)b2=d}return b2-b1<1.25?lead:PANE[((id+seed)%7+7)%7]}});
const GL=[glass(4,4,24,1),glass(-4,4,24,1),glass(2,-2,17,4),glass(-2,-2,17,4)],fuzz=mat(.42,.09,300,{tex:(x,y,z)=>hash(fl(x/1.6),fl(y/1.6),fl(z/1.6))>.7?1:0}),fuzzL=mat(.86,.05,85,{tex:(x,y,z)=>hash(fl(x/1.7),fl(y/1.7),fl(z/1.7))>.7?-1:0});
// --- knitting: every surface is rows of stitches, with a pattern worked in
const wR=mat(.56,.2,22),wC=mat(.93,.03,88),wG=mat(.5,.11,165),wN=mat(.4,.1,262);
const knit=(R,base,rows)=>mat(...base,{rows,R,tex:(x,y,z)=>{const u=Math.atan2(z,x)*R,row=fl(y/2.2),col=fl(u/2.2),b=((row%14)+14)%14,c8=((col%8)+8)%8,st=((u/2.2%1)+1)%1<.32?-1.15:0;
  if(!rows)return st;const D=Math.abs(c8-4);if(b===0||b===8)return wC;if(b===1||b===7)return(c8&1)?wC:st;if(b>=2&&b<=6){const e=Math.abs(b-4);if(D+e===3||D===0&&e<2||e===0&&D<2)return wC;return wN}if(b===11)return(c8%4)<2?wG:st;return st}});
const kB=knit(25,[.57,.19,22],1),kH=knit(15,[.57,.19,22],1),kP=knit(8,[.57,.19,22],0),kC=knit(8,[.92,.03,88],0),needle=mat(.8,.04,235),needleB=mat(.7,.17,150),btn=mat(.3,.04,280);
// --- blue and white china. The cracks are mended with gold until they start to glow
const blue=mat(.48,.17,262),crackG=mat(.82,.15,86),crackL=flat(.8,.19,55,{em:1,pri:1.4});
const white=mat(.96,.012,250),crk=(x,y,z)=>Math.abs(S(x*.2+S(y*.27+1)*1.7+z*.15));
// big painted flowers with a gold middle, one to a tile, on white or on cobalt
const paint=(bg,petal,c,G=13)=>(x,y,z)=>{if(c){const v=crk(x,y,z);if(v<.11)return crackL;if(v<.2)return crackG}const u=((x+G*.5)%G+G)%G-G/2,w=((y+(fl((x+G*.5)/G)&1)*G/2)%G+G)%G-G/2,r=Math.hypot(u,w),a=Math.atan2(w,u);if(r<1.3)return crackG;if(r<4.3&&K(a*5)>-.25)return petal;return bg};
const BL=c=>mat(.44,.17,262,{k:c,tex:paint(0,white,c,12)}),CH=[0,1].map(c=>mat(.96,.012,250,{k:c,tex:paint(0,blue,c)})),CB=[BL(0),BL(1)],china0=mat(.96,.01,250),chinaB=mat(.96,.01,250,{k:3,tex:(x,y)=>((fl(y/3)%3)+3)%3===0?blue:0});
// --- paper
const foil=mat(.84,.15,88,{facet:1});const news=mat(.93,.02,90,{facet:1,tex:(x,y,z)=>((fl(y/2)%2)+2)%2&&hash(fl(x/2),fl(y/2),fl(z/3))>.28?-1.5:0}),inkP=mat(.27,.03,280,{facet:1}),paperW=mat(.96,.015,90,{facet:1}),
 washi=mat(.66,.19,48,{facet:1,tex:(x,y,z)=>{const q=((x+Math.abs(y+z)*.45)%11+11)%11;return q<3.6?inkP:q<4.5?foil:-.7}}),washiH=mat(.68,.19,48,{facet:1,tex:()=>-.6}),washiL=mat(.66,.19,48,{facet:1,tex:(x,y,z)=>((y%8)+8)%8<2.6?inkP:-.5}),eyeG=flat(.88,.19,125,{em:.8,pri:1.6});
export const MINIS={
 stag:{w:150,h:146,oy:132,anims:{walk:6,rear:2,run:4},f(an,t){const m=new M(-.62,.16),run=an==='run',rear=an==='rear',w=step(t,run?15:8,run?12:6),bob=run?S(w.a)*3:w.y*1.4;
  const leg=(x,z,q,lift=0)=>{m.sm(1.6,m=>{m.limb(hedge,[x,40+bob+lift,z],[x+q[0]*.45-2,23+q[1]*.6+lift,z],6,4);m.limb(hedge,[x+q[0]*.45-2,23+q[1]*.6+lift,z],[x+q[0],9+q[1]+lift,z],4,3)});m.cone(potD,x+q[0],4.6+q[1]+lift,z,3.6,5,3.8,.4);m.cone(pot,x+q[0],8.4+q[1]+lift,z,5.6,5.8,1.2,.4)};
  const f1=rear?[14,18+t*6]:w.l,f2=rear?[17,26-t*6]:w.r;leg(-17,9,rear?[-3,0]:w.r);leg(-17,-9,rear?[3,0]:w.l);
  m.at(-14,46+bob,0,m=>m.rz(rear?.5:run?-.07+S(w.a)*.06:0,m=>{const X=14;m.sm(3,m=>{m.box(hedge,X,0,0,24,12.5,12.5,7);m.ball(hedge,X+17,3,0,12.5,14,13);m.ball(hedge,X-17,1,0,12,13.6,13)});m.ball(hedge,X-31,9+S(w.a)*1.4,0,6.6);m.limb(twig,[X-24,5,0],[X-28,8,0],1.6);
   if(rear)for(const[z,q]of[[9,f1],[-9,f2]]){m.sm(1.6,m=>{m.limb(hedge,[X+18,-6,z],[X+30,-3+(z>0?4:0),z],6,4);m.limb(hedge,[X+30,-3+(z>0?4:0),z],[X+33,-15,z],4,3)});m.at(X+33,-19,z,m=>{m.cone(potD,0,0,0,3.6,5,3.8,.4);m.cone(pot,0,3.6,0,5.6,5.8,1.2,.4)})}
   // the shears somebody left in him
   m.at(X-6,15,3,m=>m.rz(.35,m=>{for(const s of[1,-1])m.rz(s*.2,m=>{m.limb(blade,[0,-4,s],[0,8,s],1.7,1.3);m.limb(C.red,[0,8,s],[s*-2.4,18,s],1.6,1.9)});m.ball(C.gold,0,5,1.6,1.3)}));
   m.at(X+25,17,0,m=>m.rz(rear?-.25:run?-.42:0,m=>{m.sm(2.4,m=>{m.limb(hedge,[-4,-10,0],[4,9,0],10,7);m.box(hedge,9,16,0,9.5,7,7,4.5);m.box(hedge,18,12.6,0,7.6,4.6,5,3)});m.ball(blossom,25.4,13.6,0,2.4,2,2.6);for(const s of[1,-1]){m.limb(leafL,[2,18,s*6.4],[-5,21,s*14],2.4,.7);m.ball(dark,14.6,18,s*6.2,3.4,2.7,2.2);m.ball(glowY,16.2,17.8,s*7.2,1.9,1.6,1.7);m.limb(leafD,[11.4,22,s*5],[18.6,20.2,s*7.4],1.6,1.2);
     // branches for antlers, still in leaf
     const B=(a,b,r1,r2)=>m.limb(twig,a,b,r1,r2);B([4,22,s*3.6],[0,33,s*10],2.5,2);B([0,33,s*10],[-5,43,s*20],2,1.5);B([-5,43,s*20],[-2,54,s*26],1.5,.6);B([0,33,s*10],[9,42,s*13],1.7,.7);B([-3,39,s*16],[6,49,s*21],1.5,.6);B([-5,43,s*20],[-13,49,s*24],1.4,.5);
     for(const[x,y,z,r]of[[-2,55,26,4],[9.4,43,13,3.4],[6.4,50,21,3.4],[-13,50,24,3.4],[-5,43,20,2.6]])m.ball(hedge,x,y,s*z,r)}
    m.at(1,24,0,m=>{m.cone(twig,0,0,0,3.6,5.4,1.8,.6);m.ball(C.navy,0,4,0,3.2,3,2.8);m.ball(C.navy,2.4,6.6,0,2.2);m.limb(C.orange,[4,6.6,0],[7,6,0],1,.4);m.ball(C.eye,3.4,7.4,1.5,.9)})}))}));
  if(!rear){leg(18,9,f1);leg(18,-9,f2)}return m}},
 sarco:{w:112,h:138,oy:126,anims:{walk:6,open:2,air:1},f(an,t){const m=new M(-.62,.13),op=an==='open',a=t*T,hop=an==='walk'?Math.max(0,S(a))*7:0,tilt=an==='walk'?S(a)*.09:an==='air'?-.12:0;
  m.at(0,hop,0,m=>m.rz(tilt,m=>{m.cone(goldD,0,4,0,14.6,13.4,3.6,.8);
   // the box itself
   m.sm(2,m=>{m.cone(op?goldD:chev,op?-4:0,32,0,12,19.6,25,2);m.cone(op?goldD:chev,op?-4:0,64,0,19.6,15.5,8,2)});
   const lidUp=m=>{ // face, headdress, beard, arms
    m.at(0,80,0,m=>m.ry(op?0:-.38,m=>{m.sm(2,m=>{m.ball(stripes,-2,2,0,14.6,15,17);for(const s of[1,-1]){m.limb(stripes,[1,0,s*13.4],[8,-20,s*12.4],5.6,4.4)}});m.ball(gold,7.6,.6,0,9.4,11,10);m.cone(lapis,1,11.4,0,14.4,13.6,1.6,.5);m.cone(gold,1,8.6,0,15.4,15,1.1,.4);
     for(const s of[1,-1]){m.ball(C.eye,15,2.6,s*4.2,2.6,2.7,3.2);m.ball(op?soulP:C.black,17,2.5,s*4.4,1.4,1.9,1.7);m.limb(lapis,[15.6,5.6,s*1.6],[14,5.9,s*7.8],1.1);m.limb(lapis,[14.8,1.2,s*6.6],[11.6,-1.6,s*9.4],.9,.6)}m.ball(goldD,17.4,-1,0,1.7,2.4,1.8);m.box(carn,15.6,-5,0,1.3,1,3.2,.4);m.limb(lapis,[14.6,-10,0],[17,-20,0],2.4,2.8);
     // the cobra
     m.limb(turq,[14,10,0],[19,16,0],1.8,2.2);m.limb(turq,[19,16,0],[17.4,21,0],2.2,2.8);m.ball(turq,19.4,23,0,3,2,2.4);for(const s of[1,-1])m.ball(C.red,21.4,23.6,s*1.3,.8)}));
    for(const s of[1,-1]){m.limb(gold,[5,60,s*17],[17,48,s*8],4,3.4);m.limb(gold,[17,48,s*8],[18.6,56,-s*6],3.4,3);m.ball(gold,18.8,57,-s*7,3.6)}
    m.limb(stripes,[20,44,-7],[20,72,-8],1.7);m.limb(gold,[20,72,-8],[22,77,-6],1.7);m.limb(gold,[22,77,-6],[22,75,-1],1.7,1.2);m.limb(stripes,[20,44,7],[20,70,8],1.7);for(const d of[-3,0,3])m.limb(carn,[20,70,8],[21,60,12+d],.9,1.4)};
   if(!op)lidUp(m);else{m.ball(dark,8,42,0,10,28,14);m.ball(dark,6,66,0,10,10,13);const g=t>.2?1:0;for(const s of[1,-1]){m.ball(soulP,17,60+g,s*4.6,2,2.8+g*.5,2.7);m.sm(1,m=>{m.limb(wrap,[12,44,s*8],[24,40+g*3+s*3,s*13],3.4,3);m.ball(wrap,27,40+g*3+s*3,s*13.6,4.4,4,4);for(let i=0;i<3;i++)m.limb(wrap,[28,40+g*3+s*3,s*13.6+(i-1)*2.6],[34,43+g*3+s*3-i,s*13.6+(i-1)*4],1.4,.8)})}
    m.limb(wrap,[14,34,2],[26,24-g*2,4],1.6,1);m.limb(wrap,[26,24-g*2,4],[31,28,9],1,.6);m.ball(turq,18,30,-5,2);
    m.at(-2,0,-17,m=>m.ry(1.25,m=>m.at(-3,2,15,m=>{m.sm(2,m=>{m.ball(chev,5,34,0,5,26,14);m.ball(chev,5,62,0,5,11,16)});lidUp(m)})))}}));return m}},
 moth:{w:176,h:150,oy:75,anims:{walk:6,cast:2,dive:2},f(an,t){const m=new M(-1.18,.1),a=t*T,fold=an==='dive'?1.02+t*.2:an==='cast'?.02+t*.1:.36+S(a)*.36,y=an==='walk'?-S(a)*3:0;m.at(0,y,0,m=>m.rz(an==='dive'?-.55:0,m=>{
   for(const s of[1,-1])m.at(-2,3,s*4,m=>m.ry(s*fold,m=>{const g=s>0?0:1;m.rx(s*-.16,m=>{m.ball(GL[g],0,20,s*33,2,23,32);m.ball(GL[2+g],-1.6,-17,s*21,1.8,21,20);
     // lead frames and little lead points along the edge
     for(let i=0;i<15;i++){const A=i/15*T,B=(i+1)/15*T,P=(q)=>[.4,20+S(q)*22.6,s*(33+K(q)*31.6)],Q=q=>[-1.4,-17+S(q)*20.6,s*(21+K(q)*19.6)];m.limb(lead,P(A),P(B),1.7);m.limb(lead,Q(A),Q(B),1.5)}m.limb(leadG,[1,0,0],[1.4,40,s*50],1.7,.9);m.ball(leadG,1,41,s*53,2.8);m.limb(lead,[-1,-36,s*24],[-1.4,-49,s*27],2,.6)})}));
   m.sm(2,m=>{m.ball(fuzz,0,-4,0,7.6,13,7.6);m.limb(fuzz,[0,-14,0],[-4,-32,0],6.4,2);m.ball(fuzzL,2,8,0,9,7,10)});for(let i=0;i<3;i++)m.ring(leadG,-1.6-i,-17-i*4.6,0,5.6-i*1,1);
   m.at(4,18,0,m=>{m.ball(fuzz,0,0,0,7.6,7,8.4);m.ball(fuzzL,5.4,-3,0,3.4,2.8,4);for(const s of[1,-1]){m.ball(PANE[4],4.4,1.6,s*4.4,3.6,4.2,3.7);m.ball(flat(.98,.03,200,{em:1,pri:1.6}),7.4,3,s*5.2,1.1,1.5,1.1);
     const pts=[[1,6,s*3],[3,14,s*8],[2,20,s*15],[0,21,s*22]];for(let i=0;i<3;i++)m.limb(leadG,pts[i],pts[i+1],1.2,1);for(let i=0;i<5;i++){const u=i/4,x=3-u*2,yy=12+u*9,z=s*(7+u*13);m.limb(leadG,[x,yy,z],[x,yy+5,z-s*2.4],.8,.4)}}
    m.at(0,7.4,0,m=>{for(let i=0;i<5;i++){const q=(i-2)*.42;m.limb(C.gold,[0,0,S(q)*5],[0,5+K(q)*3,S(q)*9],1.1,.5)}m.ball(PANE[0],2,2.4,0,2.2)})});
   for(const s of[1,-1])m.limb(fuzz,[6,0,s*5],[11,-7+(an==='cast'?10:0),s*7],1.7,.8)}));return m}},
 mammoth:{w:164,h:132,oy:120,anims:{walk:6,air:1,blow:2},f(an,t){const m=new M(-.62,.16),w=step(t,8,7),air=an==='air',bl=an==='blow',bob=an==='walk'?w.y*2:air?4:0;
  const leg=(x,z,q)=>{const e=air?[x>0?7:-7,6]:q;m.limb(kP,[x,28+bob,z],[x+e[0],9+e[1],z],9,8);m.cone(kC,x+e[0],6+e[1],z,8.6,8.8,4.6,1.4);for(let i=-1;i<2;i++)m.ball(btn,x+e[0]+7.8,3.4+e[1],z+i*4,1.3,1.8,1.6)};
  leg(-16,11,bl?[0,0]:w.l);leg(-16,-11,bl?[0,0]:w.r);leg(15,11,bl?[0,0]:w.r);leg(15,-11,bl?[0,0]:w.l);
  m.at(0,42+bob,0,m=>m.rz(air?.16:bl?-.05:S(w.a)*.03,m=>{m.sm(4,m=>{m.ball(kB,-3,4,0,30,25,24);m.ball(kB,-6,14,0,20,19,19)});for(let i=0;i<14;i++){const q=i/14*T;m.limb(kC,[K(q)*26-3,-11,S(q)*21],[K(q)*28-3,-20-(i%2)*2,S(q)*23],2.4,1)}
   // a loose end, coming undone
   const L=[[-32,8,2],[-40,4+S(w.a)*2,4],[-44,-8,2],[-38,-18+S(w.a+1)*2,6],[-47,-27,8]];for(let i=0;i<4;i++)m.limb(wR,L[i],L[i+1],1.3);
   m.at(27,16,0,m=>m.rz(bl?.12+t*.1:air?.2:S(w.a+1)*.05,m=>{m.sm(3,m=>{m.ball(kH,0,3,0,17,17,16);m.ball(kH,2,14,0,11,9,11)});m.ball(kC,-1,27,0,7.6,7,7.6);for(const s of[1,-1]){
      m.at(-5,5,s*13,m=>m.rx(s*(.3+S(w.a)*.1+(air?.7:0)),m=>m.sm(2,m=>{m.ball(kP,-3,-3,s*6,4,14,9);m.ball(kC,-1,-3,s*6.6,3.2,9,5.6)})));
      m.ball(btn,14.4,8,s*8.6,2.4,4,4);m.ball(wC,16.8,9,s*9.4,.8,1,1);m.ball(wC,16.6,6.8,s*8.4,.7,.9,.9);m.limb(wN,[12,14.6,s*4.4],[15,13,s*11.6],1.7,1.4);
      // knitting needles for tusks
      m.limb(needle,[11,-5,s*8.6],[25,-13,s*13],2.4,2.2);m.limb(needle,[25,-13,s*13],[42,-4,s*14],2.2,.5);m.ball(needleB,10.6,-5,s*8.4,3.6)}
     const U=bl?[[15,1,0],[25,4,0],[33,12,0],[41,16+t*4,0],[49,16+t*4,0]]:air?[[15,1,0],[23,-6,0],[31,-4,0],[37,4,0],[35,11,0]]:[[15,1,0],[21,-9,0],[22+S(w.a)*2,-21,0],[25+S(w.a)*3,-31,0],[32+S(w.a)*3,-34,0]];m.sm(1.5,m=>{for(let i=0;i<4;i++)m.limb(i%2?kC:kP,U[i],U[i+1],8.4-i*1.3,7.2-i*1.3)});if(bl)m.ball(dark,52,16.4+t*4,0,1.4,2.6,2.6)}))}));return m}},
 china:{w:176,h:134,oy:122,anims:{walk:6,snap:2,walkc:6,snapc:2},f(an,t){const c=an.endsWith('c')?1:0,sn=an.startsWith('snap'),m=new M(-.6,.17),w=step(t,5,4),mt=CH[c],cb=CB[c],b=sn?0:w.y*1.3;
  for(const s of[1,-1])for(let i=0;i<3;i++){const q=S(w.a+i*2.1+(s>0?0:PI))*(sn?0:3),x=-10+i*10;m.limb(blue,[x,24+b,s*9],[x+q-2,27+b,s*20],2.8,2.4);m.limb(china0,[x+q-2,27+b,s*20],[x+q*1.6,1.6,s*24],2.3,1.1);m.ball(gold,x+q-2,27+b,s*20,2.7)}
  m.at(0,25+b,0,m=>{ // tail: a stack of plates, blue rim and gold edge on each
   for(let i=4;i>=0;i--){const u=i/4;m.at(-13-i*8.6,3+i*1.2-(i>2?(i-2)*2:0),0,m=>m.rz(.1+u*.35,m=>{const k=1-u*.42;m.ball(mt,0,0,0,8,13*k,14*k);m.rz(PI/2,m=>{m.ring(blue,-1,3.6,0,11.4*k,1.7);m.ring(gold,-1,5.6,0,9.6*k,.9)})}))}
   for(const q of[-1,0,1])m.at(-54,1,q*6,m=>m.ry(q*.5,m=>{m.ball(cb,-5,2,0,10,3.4,5);m.ball(gold,-14,2,0,1.6)}));
   m.sm(2,m=>{m.ball(mt,0,9,0,16,15,15);m.ball(mt,8,25,0,13,17,13)});m.cone(blue,6,15,0,14.4,14,2,.4);m.cone(gold,6,18,0,14,13.8,.9,.3);for(const y of[24,31])m.ball(gold,20.8-(y-24)*.15,y,3,1.8);
   for(const s of[1,-1])m.at(5,36,s*14,m=>m.rx(s*.5,m=>{m.cone(blue,0,0,0,9,5.4,1.6,.4);m.ring(gold,0,-1.2,0,8.6,1);for(let i=0;i<5;i++)m.limb(gold,[(i-2)*3.2,-1,s*6],[(i-2)*3.7,-7,s*8],1.2,.9)}));
   m.at(13,44,0,m=>{m.ball(china0,0,0,0,10.4,9.4,10);for(const s of[1,-1]){m.limb(blue,[5,4,s*4.8],[11,8,s*6.6],2.2);m.ball(C.eye,12,9.4,s*7,4.4);m.ball(C.pupil,15.4,9.2,s*7.6,1.7,2.4,2);m.limb(blue,[10,14.6,s*3.4],[15,12.6,s*10.6],1.7,1.4);
      const A=[[7,2,s*5],[22,14,s*13],[22,32,s*20],[8,45,s*26]];for(let i=0;i<3;i++)m.limb(gold,A[i],A[i+1],1.6-i*.3,1.3-i*.3);
      m.limb(blue,[9.6,-3,s*1.4],[14,-3.4,s*8],2.2,1.6);m.limb(blue,[14,-3.4,s*8],[13,.6,s*12],1.6,.5)}
     // a teacup, worn as a helmet
     m.at(-3,10,0,m=>m.rz(.22,m=>{m.cone(china0,0,4.6,0,11.4,7,6,.8);m.cone(blue,0,3,0,11.4,10.2,1.5,.4);m.ring(gold,0,-1.4,0,11.2,1.2);m.cone(gold,0,11.4,0,4.4,5,1,.3);m.rx(PI/2,m=>m.ring(blue,-12.4,0,-4.6,4.2,1.7))}))});
   // one claw for shaking hands, one for everything else
   const claw=(x,y,z,k,open,rot)=>m.at(x,y,z,m=>m.rz(rot,m=>m.scale(k,m=>{m.ring(gold,-8,0,0,4,1.6);m.ball(cb,0,0,0,11,9.6,7);m.rz(open,m=>{m.sm(1.5,m=>{m.ball(cb,12,6,0,11,6,5.6);m.limb(cb,[19,6.6,0],[30,1.6,0],4.4,1)});for(let i=0;i<4;i++)m.cone(china0,10+i*4.6,0,0,.4,1.7,1.7,.2)});m.rz(-open*.9,m=>{m.sm(1.5,m=>{m.ball(cb,11,-5,0,9.4,4.4,5);m.limb(cb,[17,-5.4,0],[28,-1,0],3.4,.8)})})})));
   const o=sn?(t<.4?.62:.02):.26+S(w.a)*.1,X=sn&&t>=.4?16:0;m.limb(china0,[7,24,13],[18+X*.5,17,22],4.8,4);m.limb(china0,[18+X*.5,17,22],[27+X,18,25],4,4.8);claw(35+X,19,26,1.32,o,sn?.05:.2);m.limb(china0,[7,27,-13],[20,34,-21],4,3.4);claw(32,41,-22,.95,.3,.7)});return m}},
 tiger:{w:158,h:118,oy:106,anims:{walk:6,leap:1,crouch:1,plane:2},f(an,t){const m=new M(-.62,.16),w=step(t,9,7);
  if(an==='plane'){m.at(0,53,0,m=>m.rx(.8+t*.24,m=>{for(const s of[1,-1]){m.rx(s*.3,m=>{for(let i=0;i<9;i++){const u=i/9;m.box(washi,32-i*8,3,s*(1.4+u*13),4.4,.7,1.6+u*13,.2)}m.box(paperW,-39,3,s*14,1,1,14,.2)});m.box(news,-6,-3,s*1,34,5,.9,.2)}for(const s of[1,-1]){m.ball(inkP,24,5,s*4.4,4,1.6,2.6);m.ball(eyeG,25,6.2,s*4.6,2.2,1.4,1.4)}m.ball(inkP,41,2.6,0,3,2.4,2.4);for(let i=0;i<4;i++)m.limb(i%2?paperW:washiH,[-36-i*7,3+(i%2)*4,0],[-43-i*7,7-(i%2)*4,0],2,1.8)}));return m}
  const cr=an==='crouch',lp=an==='leap',b=cr?-9:lp?4:w.y*1.6;
  const leg=(x,z,q,front)=>{const e=lp?(front?[19,16]:[-19,10]):cr?[front?8:-3,0]:q,y0=36+b;m.limb(washiL,[x,y0,z],[x+e[0]*.35+(front?3:-6),19+e[1]*.7+b*.4,z],8,4.6);m.limb(washiH,[x+e[0]*.35+(front?3:-6),19+e[1]*.7+b*.4,z],[x+e[0],5+e[1],z],4.4,3.4);m.at(x+e[0]+3,3.4+e[1],z,m=>{m.box(paperW,0,0,0,6,3,4.4,.3);for(let i=-1;i<2;i++)m.limb(inkP,[5,-1,i*2.8],[9,-2.6,i*2.8],1,.3)})};
  leg(-20,9,w.l);leg(-20,-9,w.r);leg(17,9,w.r,1);leg(17,-9,w.l,1);
  m.at(0,40+b,0,m=>m.rz(cr?-.12:lp?.16:S(w.a)*.03,m=>{ // folded body: sharp back ridge, printed belly
   m.rx(PI/4,m=>m.box(washi,-2,0,0,25,10.6,10.6,.4));m.at(15,3,0,m=>m.rx(PI/4,m=>m.rz(.12,m=>m.box(washi,0,0,0,12,11.6,11.6,.4))));m.at(-20,1,0,m=>m.rx(PI/4,m=>m.box(washi,0,0,0,9,10.8,10.8,.4)));m.box(news,-2,-9,0,24,4,7,.4);
   for(let i=0;i<4;i++)m.cone(paperW,-22+i*11,16.6,0,2.4,.2,3,.1);
   const Z=[[-28,4],[-38,14],[-34,24],[-45,33],[-40,42]];for(let i=0;i<4;i++)m.limb(i%2?paperW:washiH,[Z[i][0],Z[i][1]+S(w.a+i)*1.4,0],[Z[i+1][0],Z[i+1][1]+S(w.a+i+1)*1.4,0],3.8-i*.4,3.4-i*.4);m.limb(inkP,[-40,42+S(w.a+4)*1.4,0],[-46,50,0],3.4,.4);
   m.at(30,15,0,m=>m.rz(lp?.1:cr?.12:0,m=>{m.rx(PI/4,m=>m.box(washiH,0,0,0,11,10.4,10.4,.5));m.rx(PI/4,m=>m.box(paperW,11.4,-1.4,-1.4,6,5,5,.4));m.box(inkP,17.6,1.6,0,1.6,1.7,2.8,.3);
     m.box(dark,13.4,-6.6,0,4.6,lp?3:1.2,4.6,.3);for(const s of[1,-1]){m.limb(paperW,[17,-3.4,s*3],[17.6,-9.4,s*3],1.5,.2);m.cone(washiH,-3,16,s*9,5.6,.3,6,.1);m.cone(news,-1.4,14.6,s*9.4,3.4,.2,4.4,.1);m.at(9.6,5,s*6.4,m=>m.rx(-s*.4,m=>{m.box(inkP,0,0,0,2.4,2.8,4.2,.2);m.box(eyeG,1.8,-.2,0,1.4,1.4,2.6,.1);m.box(dark,3,-.2,-s*.4,.5,1.4,.6,.1)}));
       m.limb(inkP,[8,11.4,s*3],[4,10,s*9],1.4,.4);m.at(1,-3,s*11,m=>m.rx(s*.3,m=>{m.cone(paperW,0,0,0,.3,6,6,.1)}));for(let i=0;i<2;i++)m.limb(paperW,[14,-2-i*2.4,s*6],[13,-1-i*5,s*17],.6,.3)}
     for(const y of[7,11])m.limb(inkP,[9.6-(y-7)*.7,y+2,-2.4],[9.6-(y-7)*.7,y+2,2.4],1.1)}))}));return m}}
};
