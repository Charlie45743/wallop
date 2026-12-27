import {Img} from './png.mjs'; import {mat,oklch} from './palette.mjs'; import {rng} from './props.mjs'; import {M,render} from './sdf.mjs'; import {C} from './heroes.mjs';
const T=Math.PI*2,S=Math.sin,K=Math.cos;const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
const px=(w,h,f)=>{const c=new Img(w,h),n=new Img(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const r=f(x+.5,y+.5,x,y);if(r){c.set(x,y,r[0]);n.set(x,y,[128,128,(r[1]??0)*255])}}return{col:c,nor:n,ox:w>>1,oy:h>>1}};
export function fx(){const o={};
 // drifting leaves, petals and fireflies drawn pixel by pixel
 {const art=(rows,pal)=>{const h=rows.length,w=rows[0].length;return px(w,h,(x,y,X,Y)=>pal[rows[Y][X]]?[pal[rows[Y][X]],pal.em||0]:null)};
  const leaf=[['.ooo..','oabbo.','obabco','.obcco','..ooo.'],['.oooo.','oabbbo','obccco','.oooo.'],['..ooo.','.oabbo','oababo','occbo.','.ooo..']];
  for(const[n,m]of[['Leaf',mat(.72,.18,128)],['Petal',mat(.82,.13,355)]])leaf.forEach((g,i)=>o['mote'+n+i]=art(g,{o:m.line,a:m.ramp[5],b:m.ramp[4],c:m.ramp[2]}));
  const fl=mat(.85,.16,150);o.fly0=art(['.o.','oao','.o.'],{o:fl.ramp[2],a:fl.ramp[5],em:.55});o.fly1=art(['...','.o.','...'],{o:fl.ramp[4],em:.55})}
 const W=[oklch(.98,.03,95),oklch(.93,.13,95),oklch(.82,.18,70),oklch(.67,.22,40),oklch(.5,.18,20),oklch(.36,.08,330)];
 const sm=mat(.92,.015,80);
 {const r=rng(5),B=Array.from({length:7},(_,i)=>[K(i/7*T)*(.35+r()*.4),S(i/7*T)*(.35+r()*.4),.45+r()*.25]);for(let f=0;f<6;f++){const t=f/5;o['puff'+f]=px(24,24,(x,y,X,Y)=>{let b=-9,l=0;for(const[a,c,q]of B){const R=q*9*(1-t*.55)*(.75+t*.6),dx=x-12-a*(6+t*7),dy=y-12-c*(6+t*7)+t*3,d=R-Math.hypot(dx,dy);if(d>b){b=d;l=(-dx*.5-dy)/R}}if(b<0||BAY[(Y&3)*4+(X&3)]<t*1.15-.35)return null;return[sm.ramp[l>.35?5:l>-.3?4:3]]})}}
 {const r=rng(9),B=Array.from({length:13},(_,i)=>[i*2.4,r()*.85,.35+r()*.4]);for(let f=0;f<8;f++){const t=f/7;o['boom'+f]=px(80,80,(x,y,X,Y)=>{let b=-9;const e=1-(1-t)**3;for(const[a,d,q]of B){const R=q*26*(f===0?.6:1.05-t*.5),dx=x-40-K(a)*d*(10+e*24),dy=y-40-S(a)*d*(10+e*24)+t*t*8;b=Math.max(b,(R-Math.hypot(dx,dy))/R)}if(b<0)return null;const k=f<1?0:Math.min(5,Math.floor((1-b)*2.6+t*4.6+BAY[(Y&3)*4+(X&3)]*.8-.4));if(t>.5&&BAY[(Y&3)*4+(X&3)]<(t-.5)*1.9)return null;return[W[Math.max(0,k)],k<4?1:0]})}}
 for(let f=0;f<4;f++){const t=f/3;o['hit'+f]=px(40,40,(x,y)=>{const dx=x-20,dy=y-20,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx);const s=Math.pow(Math.abs(K(a*2.5+.3)),7);const R=(6+13*s)*(.55+t*.6),I=R*(t*1.02)-1;if(d>R||d<I)return null;return[W[d<R*.55&&f<2?0:d<R*.8?1:2],1]})}
 for(let f=0;f<5;f++){const t=f/4;o['slash'+f]=px(112,112,(x,y,X,Y)=>{const dx=x-56,dy=y-56,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx);const a0=-1.9+t*1.1,a1=-1.1+Math.min(1,t*1.8)*2.4;if(a<a0||a>a1)return null;const u=(a-a0)/(a1-a0),th=22*S(Math.pow(u,1.7)*Math.PI)*(1-t*.65);const R=50;if(d>R||d<R-th)return null;const q=(R-d)/th;if(t>.5&&BAY[(Y&3)*4+(X&3)]<(t-.5)*1.5)return null;return[W[q<.3?0:q<.65?1:2],.9]})}
 for(let f=0;f<4;f++){const t=f/3;o['star'+f]=px(14,14,(x,y)=>{const a=Math.abs(x-7),b=Math.abs(y-7),R=6*(1-t*.75);return(a<.7&&b<R)||(b<.7&&a<R)||(a+b<R*.45)?[W[a+b<1.6?0:1],1]:null})}
 o.portal0=null;for(let f=0;f<6;f++)o['portal'+f]=px(56,64,(x,y,X,Y)=>{const dx=(x-28)/26,dy=(y-32)/30,d=Math.hypot(dx,dy);if(d>1)return null;const a=Math.atan2(dy,dx)+d*4.5-f/6*T/3;const v=S(a*3)*.5+.5+(1-d)*.9+(BAY[(Y&3)*4+(X&3)]-.5)*.4;const P=[[.3,.14,295],[.45,.2,300],[.6,.22,320],[.78,.16,340],[.96,.05,60]];return[oklch(...P[d>.92?3:Math.max(0,Math.min(4,Math.floor(v*2.4)))]),.85]});
 o.shadow=px(32,8,(x,y,X,Y)=>{const d=Math.hypot((x-16)/16,(y-4)/4);return d<1?[[255,255,255]]:null});
 o.white=px(4,4,()=>[[255,255,255]]);
 // one beam of light, point at the left, breaking up into dots at the far end
 {const w=256,h=52,R=px(w,h,(x,y,X,Y)=>{const d=Math.abs(y-26),e=2+x*.088;if(d>e)return null;const q=x/w;if(q>.55&&BAY[(Y&3)*4+(X&3)]<(q-.55)*2.3)return null;const k=d<e*.55?255:214;return[[k,k,k],.6]});R.ox=0;o.ray=R}
 o.leafA=px(5,4,(x,y,X,Y)=>['01100','11110','01111','00010'][Y][X]==='1'?[[255,255,255]]:null);
 o.chunk=px(5,5,(x,y,X,Y)=>['01110','11111','11111','11110','01100'][Y][X]==='1'?[[255,255,255].map(v=>v-(Y>2?60:0)-(X>3?30:0))]:null);
 o.wind=px(24,1,(x)=>[[255,255,255]]);
 // clouds
 const cl=mat(.97,.02,240,{dith:.35,con:.7});for(let i=0;i<4;i++){const r=rng(40+i),m=new M(-.2,.1);const n=6+i*2;m.sm(4,m=>{for(let k=0;k<n;k++){const u=k/(n-1)*2-1;m.ball(cl,u*(32+i*9),4+r()*3+(1-u*u)*(9+r()*7),(r()-.5)*8,(9+r()*4)*(1.2-Math.abs(u)*.55),(8+r()*5)*(1.25-Math.abs(u)*.65),9)}m.limb(cl,[-30-i*8,1,0],[30+i*8,1,0],5)});o['cloud'+i]=render(m,{w:110+i*20,h:50,oy:40,outline:false,ao:.35})}
 // logo
 const face=mat(.8,.175,78,{dith:.3}),side=mat(.5,.2,28),X=(m,L)=>{const Q=[];for(const[p,q]of L)Q.push([p,q]);for(const[p,q]of Q){m.limb(side,[p[0],p[1],-6],[q[0],q[1],-6],6.6);m.limb(side,[p[0],p[1],-1],[q[0],q[1],-1],6.9)}for(const[p,q]of Q)m.limb(face,[p[0],p[1],6],[q[0],q[1],6],5.2)};
 const LT={W:[[[-14,16],[-9,-14]],[[-9,-14],[0,6]],[[0,6],[9,-14]],[[9,-14],[14,16]]],A:[[[-10,-15],[0,16]],[[0,16],[10,-15]],[[-6,-5],[6,-5]]],L:[[[-7,16],[-7,-14]],[[-7,-14],[9,-14]]],P:[[[-8,16],[-8,-15]],[[-8,16],[4,15]],[[4,15],[9,8]],[[9,8],[4,0]],[[4,0],[-8,0]]]};
 {const m=new M(0,.16);let x=-103;const put=(k,w,dy,r)=>{x+=w/2;m.at(x,dy,0,m=>m.rz(r,m=>{if(k==='O'){m.rx(Math.PI/2,m=>{m.ring(side,0,-6,0,13,7);m.ring(side,0,-1,0,13,7.2);m.ring(face,0,5.4,0,13,5.4)});}else X(m,LT[k])}));x+=w/2};
  put('W',44,34,.07);put('A',34,32,-.06);put('L',30,35,.05);put('L',30,32,-.08);put('O',42,33,0);put('P',34,35,.09);
  o.logo=render(m,{w:236,h:78,oy:68,edge:3.4})}
 return o}
