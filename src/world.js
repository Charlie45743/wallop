import {BIOMES} from './data.js';
const clampN=(v,a,b)=>v<a?a:v>b?b:v;
export function mulberry(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const LEN=7000,EDGE=150,ISLEW=[0,34,52,76,108],ISLED=[0,24,34,46,60];
// landmarks that may turn up in a stage, never two of a kind: [room, half width of level ground]
const MARK={slots:[260,26],wanted:[260,34],cannon:[260,36],pinata:[260,54],dig:[260,30]};
export function makeWorld(bi,seed,atlas,title=false,first=false,marks=[]){
  const B=BIOMES[bi],r=mulberry(seed),H=new Float32Array(LEN),mid=LEN/2;
  // control points out from a flat start
  const side=d=>{let x=mid+d*150,y=0,P=[[x,y]],up=r()<.5?-1:1,flat=0;while(d>0?x<LEN+400:x>-400){let dx,ny;if(!flat&&r()<.26){dx=130+r()*110;ny=y;flat=1}else{flat=0;const dy=48+r()*88;ny=y+up*dy;if(ny<-185||ny>125){up=-up;ny=y+up*dy}up=-up;if(r()<.12)up=-up;dx=Math.max(Math.abs(ny-y)*2.1,150)+r()*120}x+=d*dx;y=ny;P.push([x,y])}return P};
  const P=[...side(-1).reverse(),...side(1)];let k=0;for(let x=0;x<LEN;x++){while(k<P.length-2&&P[k+1][0]<=x)k++;const[a,b]=[P[k],P[k+1]],t=(x-a[0])/(b[0]-a[0]);H[x]=a[1]+(b[1]-a[1])*(.5-.5*Math.cos(Math.PI*t))+Math.sin(x*.041+seed%7)*1.6}
  for(let x=0;x<EDGE;x++){const e=(1-x/EDGE);const w=e>.45?1:Math.max(0,(e-.12)/.33);const q=w*w*(3-2*w)*420;H[x]-=q;H[LEN-1-x]-=q}
  const w={bi,B,H,LEN,seed,isles:[],poi:[],props:[],tufts:[],lights:[]};
  w.h=x=>{x=x<0?0:x>LEN-1.01?LEN-1.01:x;const i=x|0,f=x-i;return H[i]+(H[Math.min(i+1,LEN-1)]-H[i])*f};w.slope=x=>(w.h(x+4)-w.h(x-4))/8;
  if(title){w.gateX=-999}
  const taken=[];const free=(x,d)=>taken.every(q=>Math.abs(q-x)>d);const flatSpot=(lo,hi,gap,ms=.16)=>{for(let i=0;i<260;i++){const x=lo+r()*(hi-lo),m=ms+i*.0012;if(Math.abs(w.slope(x))<m&&free(x,gap)){taken.push(x);return x|0}}return null};
  taken.push(mid);if(first)taken.push(mid+190);
  if(!title){const s=r()<.5?-1:1;w.gateX=s<0?flatSpot(420,1100,120,.1):flatSpot(LEN-1100,LEN-420,120,.1);w.poi.push({t:'gate',x:w.gateX,y:w.h(w.gateX)+5})}
  // landmarks first: level the ground under each one, so it stands on a shelf instead of leaning into a slope
  const tall=[],level=(x,hw)=>{x|=0;const y=w.h(x),e=46;for(let i=x-hw-e;i<=x+hw+e;i++){const d=Math.max(0,Math.abs(i-x)-hw)/e,k=d>=1?0:.5+.5*Math.cos(Math.PI*d);H[i]+=(y-H[i])*k}};
  const put=(t,n,gap,o={},hw=0)=>{for(let i=0;i<n;i++){let x=flatSpot(260,LEN-260,gap);if(x===null)continue;if(hw){level(x,hw);tall.push(x)}w.poi.push({t,x,y:w.h(x)+5,...o})}};
  if(!title){level(w.gateX,44);w.poi[0].y=w.h(w.gateX)+5;tall.push(w.gateX);put('shop',1,150,{},40);for(const k of marks)if(MARK[k])put(k,1,MARK[k][0],{},MARK[k][1])}
  // sky islands: same stepping-stone stacks as ever, spaced so the rock under one never covers another
  if(!title){const isle=(x,y,n)=>w.isles.push({x:Math.round(x),y:Math.round(y),n,w:ISLEW[n],D:ISLED[n],v:r()<.5?1:0,ph:r()*6.28}),low=(x,hw)=>{let y=1e9;for(let q=-hw-8;q<=hw+8;q+=4)y=Math.min(y,w.h(x+q));return y},hit=(x,y,n)=>w.isles.some(i=>Math.abs(i.x-x)<i.w+ISLEW[n]+8&&y<i.y+i.D+44&&y+ISLED[n]+44>i.y);
   for(let x=320;x<LEN-320;x+=210+r()*330){const n=1+(r()*3|0),hw=ISLEW[n];if(Math.abs(x-mid)<200||Math.abs(x-w.gateX)<200||tall.some(q=>Math.abs(q-x)<hw+46))continue;const y=low(x,hw)-42-ISLED[n];if(hit(x,y,n))continue;isle(x,y,n);let cx=x,cy=y,cn=n;const lv=(r()<.55)+(r()<.4);
    for(let l=0;l<lv;l++){const m=l===lv-1&&r()<.4?4:1+(r()*3|0),d=r()<.5?-1:1;for(const s of[d,-d]){const nx=cx+s*(ISLEW[cn]+ISLEW[m]+10+r()*18),ny=Math.min(cy-50-r()*16,low(nx,ISLEW[m])-50-ISLED[m]);if(nx<330||nx>LEN-330||hit(nx,ny,m)||cy-ny>104)continue;isle(nx,ny,m);cx=nx;cy=ny;cn=m;break}}}}
  if(!title){put('chest',2,240);if(first)w.poi.push({t:'chest',x:mid+190,y:w.h(mid+190)+5,free:1});
   const hi=w.isles.filter(i=>i.n>1).sort(()=>r()-.5);for(const i of hi.slice(0,2)){w.poi.push({t:'chest',x:i.x,y:i.y+3});i.used=1}
   for(const i of w.isles)if(!i.used)for(let k=0;k<Math.min(3,i.n);k++)if(r()<.62)w.poi.push({t:'pot',x:i.x+(k-(i.n-1)/2)*26,y:i.y+3});put('pot',16,34);}
  // hoop runs: six hoops strung over the hills
  if(marks.includes('hoop')){const n=r()<.5,lo=n?LEN*.55:500,hi=n?LEN-1500:LEN*.42;let x0=lo+r()*(hi-lo)|0,dir=r()<.5?1:-1;if(dir<0)x0+=900;const list=[];for(let i=0;i<6;i++){const x=clampN(x0+dir*i*170,240,LEN-240),base=w.h(x);let up=[30,30,78,36,92,30][i];for(let k=0;k<6&&w.isles.some(q=>Math.abs(q.x-x)<q.w+16&&base-up+34>q.y-6&&base-up-34<q.y+q.D);k++)up=up===30?78:up+22;list.push({x,y:base-up})}w.poi.push({t:'hoop',x:list[0].x,y:list[0].y,list,dir,i:0,tm:0})}
  // scenery
  const tot=B.props.reduce((a,p)=>a+p[1],0);const pick=()=>{let q=r()*tot;for(const p of B.props){q-=p[1];if(q<=0)return p[0]}return B.props[0][0]};let lp='';
  for(let x=30;x<LEN-30;x+=26+r()*58){let p=pick();if(p===lp)p=pick();lp=p;if(!title&&Math.abs(x-w.gateX)<75)continue;const big=/oak|pine|dead|palm|crypt|mesa|ribs|saguaro|spine|igloo|cabin|charT|fork|spoon|skillet|btnT|dhouse|pencilP|cubes/.test(p);if(!title&&(!big&&!free(x,24)||tall.some(q=>Math.abs(q-x)<(big?74:34))))continue;if(p==='crypt'||p==='ribs'||p==='mesa'||p==='fence'||p==='ironf'||p==='igloo'||p==='cabin'||p==='dhouse'||p==='cubes'||p==='domT'){if(Math.abs(w.slope(x))>.16)continue}
   const y=Math.max(w.h(x-5),w.h(x+5))+(big?6:4);const o={k:p,x:x|0,y:y|0,f:r()<.5?-1:1,sway:/oak|pine|palm|sun|saguaro|spine/.test(p)?1:0,rot:p==='fence'||p==='ironf'?Math.atan(w.slope(x)):0};w.props.push(o);const L=atlas.lights['prop_'+p]||atlas.lights[p];if(L)w.lights.push({x:o.x+L[0]*o.f,y:o.y-L[1],c:p==='caps'?[.35,.95,1]:p==='jackP'?[1,.55,.2]:p==='iceR'?[.35,.8,1]:p==='vent'?[1,.45,.15]:[1,.8,.45],r:p==='lampP'||p==='vent'?92:64,ph:r()*9})}
  w.props.sort((a,b)=>a.x-b.x);
  for(let x=4;x<LEN-4;x+=3+r()*(bi===1?13:bi===4?17:bi===3?9:6)){const n=r()<.74?r()*4|0:4+(r()*3|0);w.tufts.push({x:x|0,y:w.h(x)|0,n,front:r()<.36,b:0,ph:r()*6})}
  w.idx=(arr,x)=>{let a=0,b=arr.length;while(a<b){const m=(a+b)>>1;if(arr[m].x<x)a=m+1;else b=m}return a};
  return w}
