// Hue-shifted colour ramps in OKLCH: shadows lean violet, highlights lean warm.
const g=x=>x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055;
export function oklch(L,C,H){for(let c=C;;c-=.004){const a=c*Math.cos(H*Math.PI/180),b=c*Math.sin(H*Math.PI/180);
  const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;
  const r=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];
  if(c<=.004||r.every(v=>v>-.002&&v<1.002))return r.map(v=>Math.round(255*g(Math.min(1,Math.max(0,v)))))}}
const lerpH=(a,b,t)=>{let d=((b-a+540)%360)-180;return a+d*t};
const mats=new Map();
export function mat(L,C,H,o={}){const key=JSON.stringify([L,C,H,o,o.tex?.toString()]);if(mats.has(key))return mats.get(key);
  const con=o.con??1,sh=o.sh??1;
  const dl=[-.36,-.245,-.125,0,.085,.16],hs=[.30,.2,.09,0,.1,.2];
  const ramp=dl.map((d,i)=>oklch(Math.min(.985,Math.max(.1,L+d*con)),C*(i<3?1-.06*(3-i):1-.13*(i-3)),lerpH(H,i<3?285:92,hs[i]*sh)));
  const m={ramp,line:oklch(Math.max(.1,L*.32),C*.55,lerpH(H,285,.35)),...o};mats.set(key,m);return m}
export const flat=(L,C,H,o={})=>{const c=oklch(L,C,H);return{ramp:[c,c,c,c,c,c],line:oklch(L*.35,C*.6,H),flat:true,...o}};
