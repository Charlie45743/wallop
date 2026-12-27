// Offline music renderer: sampled instruments plus synth guitars, chip leads and pads, mixed by measured loudness. Everything wraps, so each track loops without a seam.
import {SR,load} from './inst.mjs';
const PI2=Math.PI*2,mtof=m=>440*2**((m-69)/12);
const NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
export const midi=s=>{const m=/^([A-G])([#b]?)(-?\d)$/.exec(s);if(!m)throw new Error('note '+s);return NOTE[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)};
const QUAL={'':[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],M7:[0,4,7,11],dim:[0,3,6],5:[0,7],sus:[0,5,7]};
export const chord=s=>{const m=/^([A-G][#b]?)(.*)$/.exec(s),r=((NOTE[m[1][0]]+(m[1][1]==='#'?1:m[1][1]==='b'?-1:0))+12)%12;if(!QUAL[m[2]])throw new Error('chord '+s);return{r,q:QUAL[m[2]],pcs:QUAL[m[2]].map(i=>(r+i)%12)}};
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},rr=(a,b)=>a+(b-a)*rnd();
// ---- filters: run twice round the loop so the start already carries the end's tail
const biq=(type,f,q=.707,g=0)=>{const w=PI2*f/SR,c=Math.cos(w),s=Math.sin(w),al=s/(2*q),A=10**(g/40);let b0,b1,b2,a0,a1,a2;if(type==='lp'){b1=1-c;b0=b2=b1/2;a0=1+al;a1=-2*c;a2=1-al}else if(type==='hp'){b1=-(1+c);b0=b2=-b1/2;a0=1+al;a1=-2*c;a2=1-al}else if(type==='pk'){b0=1+al*A;b1=-2*c;b2=1-al*A;a0=1+al/A;a1=-2*c;a2=1-al/A}else{const r=2*Math.sqrt(A)*al;b0=A*((A+1)+(A-1)*c+r);b1=-2*A*((A-1)+(A+1)*c);b2=A*((A+1)+(A-1)*c-r);a0=(A+1)-(A-1)*c+r;a1=2*((A-1)-(A+1)*c);a2=(A+1)-(A-1)*c-r}return[b0/a0,b1/a0,b2/a0,a1/a0,a2/a0]};
export function filt(x,...f){for(const[t,fr,q,g]of f){const[b0,b1,b2,a1,a2]=biq(t,fr,q,g),N=x.length;let x1=0,x2=0,y1=0,y2=0;for(let i=Math.max(0,N-SR);i<N;i++){const v=x[i],y=b0*v+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=v;y2=y1;y1=y}
  // state now matches the end of the loop, so run the real pass
  for(let i=0;i<N;i++){const v=x[i],y=b0*v+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=v;y2=y1;y1=y;x[i]=y}}return x}
// gated loudness (ITU-R BS.1770 style) of a stereo pair
export function lufs(L,R){const a=[L,R].map(x=>filt(Float32Array.from(x),['hs',1681,.707,4],['hp',38,.5])),h=SR*.1|0,n=L.length/h|0,p=[];for(let i=0;i<n;i++){let s=0;for(const x of a)for(let j=i*h;j<(i+1)*h;j+=2)s+=x[j]*x[j];p.push(s/(h/2))}const b=[];for(let i=0;i<n;i++)b.push((p[i]+p[(i+1)%n]+p[(i+2)%n]+p[(i+3)%n])/4);const db=v=>-.691+10*Math.log10(v+1e-12),mean=l=>l.reduce((q,v)=>q+v,0)/(l.length||1);let g=b.filter(v=>db(v)>-60);const m=db(mean(g))-10;g=g.filter(v=>db(v)>m);return db(mean(g))}
const blep=(t,d)=>t<d?(t/=d,t+t-t*t-1):t>1-d?(t=(t-1)/d,t*t+t+t+1):0;
export function song(T){seed=T.seed||7;const{I,H}=load();for(const s of I.timp){let b=[0,0];for(let m=s.h-14;m<=s.h+14;m+=.1){const w=PI2*mtof(m)/SR,k=2*Math.cos(w);let a=0,c=0;const N=SR*.6|0;for(let i=2000;i<N&&i<s.x.length;i++){const v=s.x[i]+k*a-c;c=a;a=v}const e=a*a+c*c-k*a*c;if(e>b[1])b=[m,e]}s.m=b[0]}for(const k in I)for(const s of I[k])if(k!=='timp'&&(s.r<.8||Math.abs(s.m-s.h)>.8))s.m=s.h;
 const s16=SR*60/T.bpm/4,bars=T.form.reduce((a,f)=>a+f.ch.split(/\s+/).length,0),N=Math.round(bars*16*s16),sw=(T.swing||0)*s16;const at=st=>st*s16+((st|0)%(T.sw8?4:2)>=(T.sw8?2:1)?sw:0);
 const B={},bus=(k,o)=>B[k]||(B[k]={L:new Float32Array(N),R:new Float32Array(N),...o}),kicks=[];
 const wrap=i=>{i%=N;return i<0?i+N:i};
 // one sampled note
 const smp=(b,x,from,to,at0,dur,v,pan=0,rel=.08)=>{const r=2**((to-from)/12),l=Math.cos((pan+1)*Math.PI/4)*v,q=Math.sin((pan+1)*Math.PI/4)*v,n=Math.min((x.length-3)/r|0,dur===0?1e9:(dur+rel*4*SR)|0);let j=wrap(Math.round(at0)),e=1;const k=Math.exp(-1/(rel*SR));for(let i=0;i<n;i++){const p=i*r,a=p|0,f=p-a,y0=a?x[a-1]:0,y1=x[a],y2=x[a+1],y3=x[a+2],c=.5*(y2-y0),d=y0-2.5*y1+2*y2-.5*y3,g=.5*(y3-y0)+1.5*(y1-y2),s=((g*f+d)*f+c)*f+y1;if(dur&&i>dur)e*=k;b.L[j]+=s*l*e;b.R[j]+=s*q*e;if(++j===N)j=0}};
 const inst=(b,k,m,at0,dur,v=1,pan=0,rel=.08)=>{let s=I[k][0];for(const q of I[k])if(Math.abs(q.m-m)<Math.abs(s.m-m))s=q;smp(b,s.x,s.m,m,at0,dur,v,pan+rr(-.04,.04),rel)};
 // synth voice: detuned saws or pulses, vibrato, glide and a one-pole-pair filter envelope
 const voice=(b,m,at0,dur,v,o={})=>{const{w='saw',n=1,det=0,wid=0,pw=.5,a=.004,d=0,sus=1,rel=.06,vib=0,from=null,cut=9000,env=0,ed=.15,oct=0,sub=0,pan=0}=o,f=mtof(m+oct*12),len=(dur+rel*5*SR)|0,ph=[],dt=[],gl=[],gr=[];for(let i=0;i<n;i++){const u=n>1?i/(n-1)*2-1:0;ph.push(rnd());dt.push(2**(u*det/1200));const p=pan+u*wid;gl.push(Math.cos((p+1)*Math.PI/4));gr.push(Math.sin((p+1)*Math.PI/4))}
  let j=wrap(Math.round(at0)),e=0,l1=0,l2=0,r1=0,r2=0,sp=0;const ka=1/(a*SR),kd=d?Math.exp(-1/(d*SR)):1,kr=Math.exp(-1/(rel*SR)),norm=v/Math.sqrt(n);let lv=1,g=1,k=0,fm=1;
  for(let i=0;i<len;i++){if((i&31)===0){const t=i/SR,vb=vib?Math.sin(PI2*5.6*t)*vib*Math.min(1,Math.max(0,(t-.14)*5)):0,gd=from!==null?(from-m)*Math.exp(-t/.014):0;fm=2**((vb+gd)/12);const c=Math.min(16000,cut*(1+env*Math.exp(-t/ed)));k=1-Math.exp(-PI2*c/SR)}
   e=Math.min(1,e+ka);lv=sus+(lv-sus)*kd;if(i>dur)g*=kr;let L=0,R=0;for(let q=0;q<n;q++){const inc=f*dt[q]*fm/SR;let p=ph[q]+inc;if(p>=1)p-=1;ph[q]=p;let s;if(w==='saw')s=2*p-1-blep(p,inc);else if(w==='tri')s=4*Math.abs(p-.5)-1;else if(w==='sin')s=Math.sin(PI2*p);else{let p2=p+1-pw;if(p2>=1)p2-=1;s=(p<pw?1:-1)+blep(p,inc)-blep(p2,inc)-(2*pw-1)}L+=s*gl[q];R+=s*gr[q]}
   if(sub){sp+=f*fm*.5/SR;if(sp>=1)sp-=1;const s=Math.sin(PI2*sp)*sub;L+=s;R+=s}l1+=(L-l1)*k;l2+=(l1-l2)*k;r1+=(R-r1)*k;r2+=(r1-r2)*k;const z=e*lv*g*norm;b.L[j]+=l2*z;b.R[j]+=r2*z;if(++j===N)j=0}};
 // plucked string (Karplus-Strong) for harpsichord and twang
 const pluck=(b,m,at0,v,{bright=.9,dec=.996,pan=0,len=1.6,oct=0}={})=>{const f=mtof(m+oct*12),P=SR/f-.5,n=P|0,fr=P-n,d=new Float32Array(n+2);let q=0;for(let i=0;i<d.length;i++){const z=rnd()*2-1;q+=(z-q)*bright;d[i]=q}const M=d.length,l=Math.cos((pan+1)*Math.PI/4)*v,r=Math.sin((pan+1)*Math.PI/4)*v;let j=wrap(Math.round(at0)),p=0,pr=0;const T0=len*SR|0;for(let i=0;i<T0;i++){const a=d[(p-n+2*M)%M],c=d[(p-n-1+2*M)%M],y=a*(1-fr)+c*fr,o=(y*.5+pr*.5)*dec;pr=y;d[p]=o;p=(p+1)%M;const g=i>T0-2000?(T0-i)/2000:1;b.L[j]+=y*l*g;b.R[j]+=y*r*g;if(++j===N)j=0}};
 const ladder=(c,lo,k)=>{const o=[];for(let m=lo;o.length<k;m++)if(c.pcs.includes(m%12))o.push(m);return o};
 const inR=(pc,lo)=>lo+((pc-lo)%12+12)%12;
 // ---- mix table: loudness of each part relative to the lead
 const MIX={lead:{lv:0,rev:.16,del:.2},dbl:{lv:-5,rev:.22},harm:{lv:-7,rev:.25},drum:{lv:0,rev:.07},cym:{lv:-8,rev:.12},perc:{lv:-13,rev:.12},bass:{lv:-4,duck:.35},gL:{lv:-5.5,rev:.05},gR:{lv:-5.5,rev:.05},str:{lv:-7,rev:.34},pad:{lv:-13,rev:.4,duck:.4},arp:{lv:-11,rev:.2,del:.35,duck:.3},pl:{lv:-9,rev:.24},brs:{lv:-8,rev:.26},timp:{lv:-11,rev:.3},fx:{lv:-14,rev:.4}};
 const get=(k,v='')=>bus(v?k+':'+v:k,{...MIX[k],...(T.mix?.[k]||{})}),each=(k,f)=>{for(const q in B)if(q.split(':')[0]===k)for(const c of['L','R'])f(B[q][c],q)};
 let bar=0;
 T.form.forEach((F,fi)=>{const ch=F.ch.split(/\s+/).map(chord),nb=ch.length,S0=bar*16;const P=F;
  const pat=(p,b)=>{const L=Array.isArray(p)?p:[p];return L[b%L.length]};
  // melodies: 'note:sixteenths', one bar per '|'
  const line=(s,tr=0)=>{const out=[];let st=0;s.trim().split('|').forEach((B0,bi)=>{let c=0;for(const t of B0.trim().split(/\s+/)){const[n,l]=t.split(':');if(n!=='-'&&n!=='~')out.push([st+c,+l,midi(n)+tr]);else if(n==='~')out[out.length-1][1]+=+l;c+=+l}if(c!==16)throw new Error(`${T.name} part ${fi} bar ${bi+1}: ${c}/16 (${B0})`);st+=16});if(st/16>nb)throw new Error(`${T.name} part ${fi}: ${st/16} bars of tune, ${nb} of chords`);return out};
  if(P.mel){const M=line(P.mel,P.tr||0),v=P.leadV||T.lead||'chip',b=get('lead',v);let pr=null,pe=-1;for(const[st,l,m]of M){const a=at(S0+st),d=(l*s16*.94);const from=pe===st&&Math.abs(pr-m)<9?pr:null;pr=m;pe=st+l;
    if(v==='chip'){voice(b,m,a,d,.5,{w:'pul',pw:.25,vib:.22,from,cut:7500,d:.25,sus:.72,pan:-.08});voice(b,m,a,d,.42,{w:'pul',pw:.5,n:2,det:9,wid:.5,vib:.22,from,cut:5200,d:.3,sus:.7})}
    else if(v==='saw'){voice(b,m,a,d,.75,{n:3,det:13,wid:.45,vib:.2,from,cut:3600,env:1.4,ed:.12,d:.4,sus:.78});voice(b,m,a,d,.3,{w:'pul',pw:.3,oct:0,vib:.2,from,cut:8000,d:.2,sus:.6})}
    else if(v==='gtr'){voice(b,m,a,d,.9,{n:2,det:7,wid:.25,vib:.3,from,cut:2600,env:.8,ed:.2,d:.7,sus:.7})}
    else if(v==='organ'){for(const[h,g]of[[1,.6],[2,.5],[3,.34],[4,.26],[6,.16],[8,.13]])voice(b,m+12*Math.log2(h),a,d,g*.55,{w:'sin',vib:.12,rel:.05,cut:15000,pan:h%2?-.2:.2})}
    else if(v==='twang'){pluck(b,m,a,.9,{bright:.75,dec:.9975,len:Math.max(.5,l*s16/SR+.5)});pluck(b,m+.06,a+300,.6,{bright:.9,dec:.997,pan:.3,len:Math.max(.5,l*s16/SR+.4)});voice(b,m,a,d,.2,{w:'pul',pw:.35,vib:.25,from,cut:3500})}
    else inst(b,v,m,a-(v==='tps'?700:200),d,.9,0,.09)}
   for(const k of[].concat(P.dbl||[])){const[ins,tr=0]=k.split('@'),b2=get('dbl',ins);for(const[st,l,m]of M){let q=m+ +tr;const a=at(S0+st),d=l*s16*.95;if(ins==='tp')inst(b2,l>=4?'tps':'tp',q,a-(l>=4?900:250),d,.9,.15,.1);else if(ins==='vn'){inst(b2,l>=6?'trem':'vn',q,a-300,d,.9,-.3,.12)}else if(ins==='glk')inst(b2,'glk',q,a,0,.8,.25);else inst(b2,ins,q,a-200,d,.9,.1)}}
   if(P.harm){const kind=P.harm===1?(v==='gtr'||v==='saw'||v==='chip'?v:'chip'):P.harm,b3=get('harm',kind);for(const[st,l,m]of M){const c=ch[(st/16|0)%nb];let q=m-3;while(!c.pcs.includes(q%12)&&q>m-9)q--;const a=at(S0+st),d=l*s16*.92;if(kind==='tp')inst(b3,l>=4?'tps':'tp',q,a-(l>=4?900:250),d,.8,-.35,.1);else if(kind==='tb')inst(b3,'tb',q-12,a-250,d,.9,-.3,.1);else voice(b3,q,a,d,.7,{w:kind==='chip'?'pul':'saw',pw:.25,n:2,det:9,wid:.4,vib:.2,cut:4200,d:.3,sus:.7,pan:.3})}}}
  if(P.mel2){const[ins,s]=P.mel2,b=get('harm',ins);for(const[st,l,m]of line(s))inst(b,ins==='tp'&&l>=4?'tps':ins,m,at(S0+st)-(ins==='tp'?700:250),l*s16*.95,.9,-.25,.12)}
  ch.forEach((c,b0)=>{const S=S0+b0*16,last=b0===nb-1,fill=P.fill!==0&&(last||(nb>=8&&b0%4===3));const lo=T.lo??28;
   // bass: real bass guitar over a synth sub
   if(P.bass){const p=pat(P.bass,b0),b=get('bass'),r=inR(c.r,lo),third=c.q[1]===7?0:c.q[1],V={1:0,3:third,5:c.q.includes(6)?6:7,8:12,7:10,2:2,9:-1};for(let i=0;i<16;i++){const k=p[i];if(k==='.'||k==='-')continue;let l=1;while(i+l<16&&p[i+l]==='-')l++;const m=r+V[k],a=at(S+i),d=l*s16*.9;inst(b,T.bassI||'bass',m,a,d,i%4===0?1:.85,0,.03);voice(b,m,a,d,.42,{w:T.bassW||'saw',cut:T.bassCut||420,env:2.4,ed:.07,sub:0,rel:.02});if(m>=36)voice(b,m-12,a,d,.2,{w:'sin',rel:.02});else voice(b,m,a,d,.3,{w:'sin',rel:.02})}}
   // two takes of rhythm guitar, one each side
   if(P.gtr){const p=pat(P.gtr,b0),r=inR(c.r,T.gLo??40);for(const[k,pn]of[['gL',-.95],['gR',.95]]){const b=get(k);for(let i=0;i<16;i++){const x=p[i];if(x==='.'||x==='-')continue;let l=1;while(i+l<16&&p[i+l]==='-')l++;const mute=x==='m',a=at(S+i)+rr(0,170),d=mute?s16*.55:l*s16*.93;for(const[iv,g]of mute?[[0,1],[7,.7]]:[[0,1],[c.q.includes(6)?6:7,.9],[12,.75]])voice(b,r+iv+rr(-.05,.05),a+rr(0,60),d,g*(mute?.8:1),{cut:mute?900:3800,env:mute?2:0,ed:.03,d:mute?.06:1.6,sus:mute?.15:.6,rel:mute?.012:.03,pan:pn})}}}
   if(P.str){const[ins,p0,base=57]=P.str,p=pat(p0,b0),b=get('str'),L=ladder(c,base,9);for(let i=0;i<16;i++){const k=p[i];if(k==='.'||k==='-'||k===' ')continue;const m=k==='h'?L[0]+1:k==='l'?L[0]-1:L[+k];inst(b,ins==='vc'&&m>66?'vn':ins,m,at(S+i)-250,s16*.9,i%4===0?1:.74,ins==='vc'?.3:-.35,.05)}}
   if(P.pad){const b=get('pad'),L=ladder(c,P.pad===2?60:55,4);for(const m of L){if(T.pad!=='syn')inst(b,'trem',m,at(S)-900,16*s16,.6,(m%5-2)*.2,.18);if(T.pad!=='str')voice(b,m,at(S),16*s16,.4,{n:4,det:16,wid:.9,cut:1500,a:.12,rel:.2})}}
   if(P.arp){const p=pat(P.arp,b0),b=get('arp'),L=ladder(c,T.arpLo??69,8);for(let i=0;i<16;i++){const k=p[i];if(k==='.')continue;const m=L[+k];if(T.arp==='harp')inst(b,'harp',m,at(S+i),s16*4,.8,i%2?.4:-.4,.3);else if(T.arp==='glk')inst(b,'glk',m,at(S+i),0,.7,i%2?.4:-.4);else voice(b,m,at(S+i),s16*.6,.6,{w:'pul',pw:.125,cut:6500,d:.05,sus:.3,rel:.03,pan:i%2?.45:-.45})}}
   if(P.pl){const[ins,p0,base=60]=P.pl,p=pat(p0,b0),b=get('pl'),L=ladder(c,base,9);for(let i=0;i<16;i++){const k=p[i];if(k==='.')continue;for(const m of k==='c'?L.slice(0,3):[L[+k]])if(ins==='hc'){pluck(b,m,at(S+i),.7,{bright:1,dec:.995,len:.7,pan:.25});pluck(b,m+12,at(S+i)+60,.4,{bright:1,dec:.993,len:.5,pan:-.2})}else if(ins==='oud')pluck(b,m,at(S+i),.8,{bright:.55,dec:.994,len:.6,pan:-.2});else inst(b,ins,m,at(S+i)-150,s16*(ins==='harp'?6:1.6),.8,.2,.12)}}
   if(P.brs){const p=pat(P.brs,b0),b=get('brs'),L=ladder(c,58,3),r=inR(c.r,34);for(let i=0;i<16;i++){const k=p[i];if(k==='.'||k==='-')continue;let l=1;while(i+l<16&&p[i+l]==='-')l++;const d=l*s16*.9,a=at(S+i);L.forEach((m,q)=>inst(b,l>5?'tps':'tp',m,a-(l>5?800:250),d,.7,-.2+q*.2,.09));inst(b,'tb',r+12,a-250,d,.9,.2);inst(b,'tb',r+19,a-250,d,.7,.3)}}
   if(P.timp){const p=pat(P.timp,b0),b=get('timp');for(let i=0;i<16;i++)if(p[i]!=='.')inst(b,'timp',inR(c.r,41),at(S+i),0,p[i]==='X'?1:.6,-.1)}
   // drums
   const D=P.dr&&KIT[P.dr];if(D){const b=get('drum'),cy=get('cym'),K=T.kit||{k:1,s:0},vel={X:1,x:.72,o:.3};const f=fill?FILLS[P.fl??(last?(T.fl??0):1)]:null;const k=pat(D.k,b0),s=pat(D.s,b0),h=pat(D.h,b0);
    for(let i=0;i<16;i++){const a=at(S+i);let kk=k[i],ss=s[i],hh=h[i];if(f&&i>=f.from){kk=f.k[i-f.from]||'.';ss=f.s[i-f.from]||'.';hh='.';const tt=f.t?.[i-f.from];if(tt&&tt!=='.')smp(b,H.tom[1],50,{h:57,m:52,l:46}[tt],a,0,.95,{h:-.35,m:0,l:.35}[tt])}
     if(vel[kk]){const v=vel[kk];kicks.push([a,v]);smp(b,H.kick[K.k],60,60,a,0,.8*v);let j=wrap(Math.round(a)),ph=0;for(let q=0;q<SR*.2;q++){const t=q/SR;ph+=(46+120*Math.exp(-t/.022))/SR;const y=Math.sin(PI2*ph)*Math.exp(-t/.075)*.75*v;b.L[j]+=y;b.R[j]+=y;if(++j===N)j=0}}
     if(vel[ss]){const v=vel[ss]*rr(.93,1.03);smp(b,H.snare[K.s],60,60+rr(-.2,.2),a+(ss==='o'?0:40),0,1.05*v,.05);if(ss!=='o'){smp(b,H.snare[4],60,60,a,0,.5*v,-.05);let j=wrap(Math.round(a)),ph=0;for(let q=0;q<SR*.12;q++){const t=q/SR;ph+=(185+90*Math.exp(-t/.012))/SR;const y=Math.sin(PI2*ph)*Math.exp(-t/.04)*.3*v;b.L[j]+=y;b.R[j]+=y;if(++j===N)j=0}}}
     if(hh==='O')smp(cy,H.open[0],60,60,a,s16*1.6,.55,.3,.03);else if(hh==='R')smp(cy,H.ride[1],60,60,a,s16*3,.5,.35,.2);else if(hh==='B')smp(cy,H.ride[0],60,60,a,s16*3,.7,.35,.2);else if(vel[hh])smp(cy,H.hat[i%4===2?1:0],60,60+rr(-.3,.3),a,s16,.62*vel[hh]*rr(.85,1.05),.3,.02);
     if(D.p){const q=pat(D.p,b0)[i];if(q==='t')smp(get('perc'),H.tamb[0],60,60+rr(-.3,.3),a,0,.8,-.4);else if(q==='c')smp(get('perc'),H.bell[0],60,62,a,0,.7,-.35);else if(q==='s')smp(get('perc'),H.tamb[0],60,66,a,s16*.6,.45,-.4,.02)}}
    if((b0===0&&P.crash!==0)||P.crash===2&&b0%4===0)smp(cy,H.crash[fi%3],60,60,at(S),0,1.1,-.25)}
   if(P.rise&&last){const b=get('fx');const n=16*s16|0;let l=0,j=wrap(Math.round(at(S)));for(let i=0;i<n;i++){const u=i/n,z=rnd()*2-1;l+=(z-l)*(.03+.5*u*u);const y=(z-l)*u*u*.5;b.L[j]+=y*(1-u*.4);b.R[j]+=y*(.6+u*.4);if(++j===N)j=0}}});
  bar+=nb});
 // ---- guitar amp: drive then cabinet, on the whole chord
 const amp=x=>{filt(x,['hp',110,.7],['pk',750,.8,4]);let m=0;for(const v of x)m+=v*v;const g=9*.2/(Math.sqrt(m/x.length)+1e-6);for(let i=0;i<x.length;i++){const a=x[i]*g,n=(x[(i+1)%N])*g,h=(a+n)/2;x[i]=(Math.tanh(a+.15)+Math.tanh(h+.15))*.5}return filt(x,['hp',95,.8],['pk',420,.9,-4],['pk',2300,.9,4],['lp',5200,.8],['lp',4600,.7])};
 for(const k of['gL','gR'])if(B[k])for(const c of['L','R']){let e=0;for(const v of B[k][c])e+=v*v;if(e/N>1e-7)amp(B[k][c]);else B[k][c].fill(0)}
 if(T.leadAmp)each('lead',(x,q)=>{if(q!=='lead:gtr')return;let m=0;for(const v of x)m+=v*v;const g=3.2*.2/(Math.sqrt(m/N)+1e-6);for(let i=0;i<N;i++)x[i]=Math.tanh(x[i]*g);filt(x,['hp',160,.7],['pk',1500,.8,3],['lp',6200,.7])});
 if(B.bass)for(const c of['L','R']){const x=B.bass[c];for(let i=0;i<N;i++)x[i]=Math.tanh(x[i]*1.7)*.6;filt(x,['hp',32,.7],['pk',900,1,3],['lp',4500,.7])}
 for(const k of['pad','str','arp','brs','harm','dbl','pl','lead'])each(k,x=>filt(x,['hp',k==='brs'||T.name==='Snail shop'?120:180,.7]));if(B.cym)for(const c of['L','R'])filt(B.cym[c],['hp',420,.7],['hs',9000,.7,-2]);
 const duck=new Float32Array(N);for(const[a,v]of kicks){let j=wrap(Math.round(a));for(let i=0;i<SR*.3;i++){const d=Math.exp(-i/SR/.07)*v;if(d>duck[j])duck[j]=d;if(++j===N)j=0}}
 const L=new Float32Array(N),R=new Float32Array(N),rs=new Float32Array(N),dl=new Float32Array(N),dr=new Float32Array(N),rep={};
 for(const k in B){const b=B[k],l=lufs(b.L,b.R),g=10**((-18+b.lv+(b.off||0)-l)/20);rep[k]=+l.toFixed(1);if(!isFinite(g)||l<-58)continue;for(let i=0;i<N;i++){const q=g*(b.duck?1-b.duck*duck[i]:1),x=b.L[i]*q,y=b.R[i]*q;L[i]+=x;R[i]+=y;if(b.rev)rs[i]+=(x+y)*.5*b.rev;if(b.del){dl[i]+=x*b.del;dr[i]+=y*b.del}}}
 // ping-pong delay, dotted eighth
 {const D=Math.round(6*s16)/2|0,D3=D*1;const n=Math.round(3*s16);const a=new Float32Array(N),c=new Float32Array(N);for(let p=0;p<2;p++)for(let i=0;i<N;i++){const j=i-n<0?i-n+N:i-n;a[i]=(dl[j]+dr[j])*.5+c[j]*.42;c[i]=a[j]*.6}filt(a,['hp',350,.7],['lp',4200,.7]);filt(c,['hp',350,.7],['lp',4200,.7]);for(let i=0;i<N;i++){L[i]+=a[i];R[i]+=c[i];rs[i]+=(a[i]+c[i])*.12}}
 // reverb: eight-line feedback network
 {filt(rs,['hp',240,.7],['lp',7500,.7]);const Ls=[1423,1777,1993,2333,2659,3011,3331,3673],G=T.room||.82,bf=Ls.map(n=>new Float32Array(n)),ix=Ls.map(()=>0),lp=Ls.map(()=>0),pre=SR*.018|0,W=new Float32Array(8);for(let p=0;p<2;p++)for(let i=p?0:Math.max(0,N-3*SR);i<N;i++){const x=rs[(i-pre+N)%N];let s=0;for(let q=0;q<8;q++){const v=bf[q][ix[q]];lp[q]+=(v-lp[q])*.55;W[q]=lp[q];s+=lp[q]}s*=.25;if(p){L[i]+=(W[0]-W[2]+W[4]-W[6])*.62;R[i]+=(W[1]-W[3]+W[5]-W[7])*.62}for(let q=0;q<8;q++){bf[q][ix[q]]=x+(W[q]-s)*G;if(++ix[q]===Ls[q])ix[q]=0}}}
 // master: glue, tone, limiter
 for(const x of[L,R])filt(x,['hp',30,.7],['pk',380,.8,1.5],['hs',7000,.7,2]);
 {const sd=new Float32Array(N);for(let i=0;i<N;i++)sd[i]=(L[i]-R[i])*.5;filt(sd,['hp',220,.7]);for(let i=0;i<N;i++){L[i]+=sd[i]*.45;R[i]-=sd[i]*.45}}
 const norm=t=>{const g=10**((t-lufs(L,R))/20);for(let i=0;i<N;i++){L[i]*=g;R[i]*=g}};norm(-15);
 {let e=0;const at1=Math.exp(-1/(.012*SR)),re=Math.exp(-1/(.14*SR)),th=.16;for(let p=0;p<2;p++)for(let i=p?0:N-SR;i<N;i++){const v=Math.max(Math.abs(L[i]),Math.abs(R[i]));e=v>e?v+(e-v)*at1:v+(e-v)*re;if(p){const g=e>th?(th/e)**.42:1;L[i]*=g;R[i]*=g}}}norm(-14);
 {const la=SR*.004|0,ce=.84,pk=new Float32Array(N);for(let i=0;i<N;i++){const v=Math.max(Math.abs(L[i]),Math.abs(R[i]));pk[i]=v>ce?ce/v:1}const g=new Float32Array(N);let q=1;const re=1-Math.exp(-1/(.06*SR));for(let p=0;p<2;p++)for(let i=0;i<N;i++){let m=1;const t=pk[(i+la)%N];m=t;q=m<q?m:q+(1-q)*re;g[i]=q}let a=0;for(let i=0;i<la;i++)a+=g[(i-la+N)%N];for(let i=0;i<N;i++){a+=g[i]-g[(i-la+N)%N];const z=Math.min(a/la,1);L[i]=Math.max(-.93,Math.min(.93,L[i]*z));R[i]=Math.max(-.93,Math.min(.93,R[i]*z))}}
 let pk=0;for(let i=0;i<N;i++)pk=Math.max(pk,Math.abs(L[i]),Math.abs(R[i]));return{L,R,N,bars,sec:N/SR,rep,lufs:lufs(L,R),peak:pk,B}}
export const KIT={
 rock:{k:['X.....x.X.x.....','X.....x.X.....x.'],s:['....X.......X...','....X..o.o..X..o'],h:['X.x.X.x.X.x.X.x.']},
 drive:{k:['X.x...x.X.x...x.','X.x...x.X..x..x.'],s:['....X..o....X...','....X..o.o..X.o.'],h:['Xoxoxoxoxoxoxoxo','Xoxoxoxoxoxoxoxo']},
 dance:{k:['X...X...X...X...'],s:['....X.......X...','....X.......X..o'],h:['x.O.x.O.x.O.x.O.'],p:['s.sss.sss.sss.ss']},
 dnb:{k:['X.........X.....','X.x.......X.....'],s:['....X..o.o..X..o','....X..o.o..X.o.'],h:['x.x.xox.x.x.xoxo'],p:['..t...t...t...t.']},
 metal:{k:['XxX.XxX.XxX.XxX.','XxX.XxX.XxXxXxXx'],s:['....X.......X...'],h:['R...R...R...R...']},
 thrash:{k:['X.x.X.x.X.x.X.x.'],s:['..X...X...X...X.'],h:['x.x.x.x.x.x.x.x.']},
 half:{k:['X.........x.....','X.....x...x.....'],s:['........X.......','........X......o'],h:['R...R...R...R...']},
 surf:{k:['X..x..x.X..x..x.'],s:['....X.X.....X...','....X.X.....X.xx'],h:['x.xxx.xxx.xxx.xx'],p:['t...t...t...t...']},
 hand:{k:['X.....x...x.....'],s:['................'],h:['................'],p:['t.sst.sst.sst.st']},
 soft:{k:['X.......x.......'],s:['....o.......o...'],h:['x...o.x.x...o.x.'],p:['..s...s...s...s.']},
 build:{k:['X...X...X...X...'],s:['x.x.x.x.x.x.x.x.','xxxxxxxxXXXXXXXX'],h:['................']}};
const FILLS=[{from:8,k:'X...X...',s:'X.xx....',t:'....hhml'},{from:12,k:'X...',s:'XxXX'},{from:4,k:'X...X...X...',s:'X.xxX.......',t:'......hhmmll'},{from:8,k:'X.X.X.X.',s:'xxxxXXXX'}];
