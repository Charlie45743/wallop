// Tiny SDF modeller + renderer. 1 unit = 1 pixel. Models face +x, y up, z towards the viewer.
import {Img} from './png.mjs';
const mul=(a,b)=>{const o=new Array(9);for(let r=0;r<3;r++)for(let c=0;c<3;c++)o[r*3+c]=a[r*3]*b[c]+a[r*3+1]*b[3+c]+a[r*3+2]*b[6+c];return o};
const ap=(m,x,y,z)=>[m[0]*x+m[1]*y+m[2]*z,m[3]*x+m[4]*y+m[5]*z,m[6]*x+m[7]*y+m[8]*z];
const RX=a=>[1,0,0,0,Math.cos(a),-Math.sin(a),0,Math.sin(a),Math.cos(a)],RY=a=>[Math.cos(a),0,Math.sin(a),0,1,0,-Math.sin(a),0,Math.cos(a)],RZ=a=>[Math.cos(a),-Math.sin(a),0,Math.sin(a),Math.cos(a),0,0,0,1];
export class M{
  constructor(yaw=-.5,pitch=.22){this.p=[];this.R=mul(RX(pitch),RY(yaw));this.T=[0,0,0];this.S=1;this.k=0}
  _w(R,T,S,fn){const s=[this.R,this.T,this.S];this.R=R;this.T=T;this.S=S;fn(this);[this.R,this.T,this.S]=s;return this}
  pt(x,y,z){const v=ap(this.R,x*this.S,y*this.S,z*this.S);return[v[0]+this.T[0],v[1]+this.T[1],v[2]+this.T[2]]}
  at(x,y,z,fn){return this._w(this.R,this.pt(x,y,z),this.S,fn)}
  rx(a,fn){return this._w(mul(this.R,RX(a)),this.T,this.S,fn)} ry(a,fn){return this._w(mul(this.R,RY(a)),this.T,this.S,fn)} rz(a,fn){return this._w(mul(this.R,RZ(a)),this.T,this.S,fn)}
  scale(s,fn){return this._w(this.R,this.T,this.S*s,fn)}
  sm(k,fn){const o=this.k;this.k=k;fn(this);this.k=o;return this}
  _a(t,m,x,y,z,q,b){const c=this.pt(x,y,z);this.p.push({t,m,R:this.R,c,q:q.map(v=>v*this.S),b:b*this.S,k:this.k*this.S,s:this.S});return this}
  ball(m,x,y,z,a,b=a,c=a){return this._a(0,m,x,y,z,[a,b,c],Math.max(a,b,c))}
  box(m,x,y,z,a,b,c,r=.6){return this._a(1,m,x,y,z,[a-r,b-r,c-r,r],Math.hypot(a,b,c))}
  cone(m,x,y,z,r1,r2,h,r=.3){return this._a(2,m,x,y,z,[r1-r,r2-r,h-r,r],Math.hypot(Math.max(r1,r2),h))} // r1 bottom, r2 top, h half height
  ring(m,x,y,z,R,r){return this._a(3,m,x,y,z,[R,r],R+r)} // lies flat (axis y)
  limb(m,a,b,r1,r2=r1){const A=this.pt(...a),B=this.pt(...b);const c=[(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2];
    this.p.push({t:4,m,R:this.R,c,A,D:[B[0]-A[0],B[1]-A[1],B[2]-A[2]],q:[r1*this.S,r2*this.S],b:Math.hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2])/2+Math.max(r1,r2)*this.S,k:this.k*this.S,s:this.S});return this}
}
// the same model, bigger, on the same pixel grid
export function grow(m,s){const f=v=>v.map(q=>q*s);for(const p of m.p){p.c=f(p.c);p.q=f(p.q);p.b*=s;p.k*=s;p.s*=s;if(p.A){p.A=f(p.A);p.D=f(p.D)}}return m}
function pd(p,x,y,z){let X=x-p.c[0],Y=y-p.c[1],Z=z-p.c[2];const q=p.q;
  if(p.t===4){const D=p.D,ax=x-p.A[0],ay=y-p.A[1],az=z-p.A[2];const dd=D[0]*D[0]+D[1]*D[1]+D[2]*D[2]||1e-6;let h=(ax*D[0]+ay*D[1]+az*D[2])/dd;h=h<0?0:h>1?1:h;return Math.hypot(ax-D[0]*h,ay-D[1]*h,az-D[2]*h)-q[0]-(q[1]-q[0])*h}
  const R=p.R,a=R[0]*X+R[3]*Y+R[6]*Z,b=R[1]*X+R[4]*Y+R[7]*Z,c=R[2]*X+R[5]*Y+R[8]*Z;
  if(p.t===0){const i=a/q[0],j=b/q[1],k=c/q[2],k0=Math.sqrt(i*i+j*j+k*k);if(k0<1e-4)return -Math.min(q[0],q[1],q[2]);const u=i/q[0],v=j/q[1],w=k/q[2];return k0*(k0-1)/Math.sqrt(u*u+v*v+w*w)}
  if(p.t===1){const i=Math.abs(a)-q[0],j=Math.abs(b)-q[1],k=Math.abs(c)-q[2];const m=Math.max(i,j,k);return Math.hypot(Math.max(i,0),Math.max(j,0),Math.max(k,0))+Math.min(m,0)-q[3]}
  if(p.t===2){const r=Math.hypot(a,c),r1=q[0],r2=q[1],h=q[2];const cx=r-Math.min(r,b<0?r1:r2),cy=Math.abs(b)-h;const kx=r2-r1,ky=2*h;const f=Math.min(1,Math.max(0,((r2-r)*kx+(h-b)*ky)/(kx*kx+ky*ky)));const bx=r-r2+kx*f,by=b-h+ky*f;const s=bx<0&&cy<0?-1:1;return s*Math.sqrt(Math.min(cx*cx+cy*cy,bx*bx+by*by))-q[3]}
  const l=Math.hypot(a,c)-q[0];return Math.hypot(l,b)-q[1]}
let HIT=null;
function field(P,x,y,z){let d=1e9;HIT=null;for(let i=0;i<P.length;i++){const p=P[i];const dx=x-p.c[0],dy=y-p.c[1],dz=z-p.c[2];const lb=Math.sqrt(dx*dx+dy*dy+dz*dz)-p.b;if(lb-p.k>d)continue;const e=pd(p,x,y,z);
  if(p.k>0&&d<1e8){const h=Math.max(p.k-Math.abs(d-e),0)/p.k;if(e<d){d=e;HIT=p}d-=h*h*p.k*.25}else if(e<d){d=e;HIT=p}}return d}
const LV=[-.42,.72,.55],LL=Math.hypot(...LV);LV.forEach((v,i)=>LV[i]=v/LL);
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16-.5);
// facet directions for a chunky low-poly look
const FD=[];for(let i=0;i<46;i++){const y=1-2*(i+.5)/46,r=Math.sqrt(1-y*y),a=i*2.39996;FD.push([Math.cos(a)*r,y,Math.sin(a)*r])}
export function render(model,{w,h,ox=w>>1,oy=h-4,outline=true,line=null,ss=2,ao=1,edge=2.6}={}){
  const P=model.p,N=w*h,mt=new Array(N).fill(null),dep=new Float32Array(N).fill(-1e9),val=new Float32Array(N),nx=new Float32Array(N),ny=new Float32Array(N),idx=new Int8Array(N),sub=ss*ss;
  let zmax=-1e9,zmin=1e9;for(const p of P){zmax=Math.max(zmax,p.c[2]+p.b);zmin=Math.min(zmin,p.c[2]-p.b)}
  for(let py=0;py<h;py++)for(let px=0;px<w;px++){const S=[];
    for(let s=0;s<sub;s++){const x=px-ox+((s%ss)+.5)/ss,y=oy-py-(((s/ss)|0)+.5)/ss;
      const Q=P.filter(p=>Math.hypot(x-p.c[0],y-p.c[1])<p.b+p.k+.5);if(!Q.length)continue;
      let z=zmax+1,hit=null;for(let i=0;i<90;i++){const d=field(Q,x,y,z);if(d<.03){hit=HIT;break}z-=Math.max(.04,d*.92);if(z<zmin-1)break}
      if(!hit)continue;const e=.12,f=(a,b,c)=>field(Q,a,b,c);
      let n=[f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);
      let oc=0;if(ao)for(const r of [1.6,3.6]){oc+=Math.max(0,r-field(P,x+n[0]*r,y+n[1]*r+.2,z+n[2]*r))/r}
      S.push({m:hit.m,p:hit,n,z,x,y,oc})}
    if(S.length*2<sub||!S.length)continue;const cnt=new Map();for(const s of S)cnt.set(s.m,(cnt.get(s.m)||0)+(s.m.pri||1));let bm=null,bc=0;for(const[m,c]of cnt)if(c>bc){bc=c;bm=m}
    const G=S.filter(s=>s.m===bm),i=py*w+px;let n=[0,0,0],z=0,oc=0;for(const s of G){n[0]+=s.n[0];n[1]+=s.n[1];n[2]+=s.n[2];z+=s.z;oc+=s.oc}const l=Math.hypot(...n)||1;n=n.map(v=>v/l);z/=G.length;oc/=G.length;
    let m=bm,sn=n;if(m.facet){let b=-9;const s0=G[0];for(const f of FD){const q=f[0]*n[0]+f[1]*n[1]+f[2]*n[2];if(q>b){b=q;sn=f}}}
    let v=.5+.5*(sn[0]*LV[0]+sn[1]*LV[1]+sn[2]*LV[2]);v=Math.pow(v,1.15)*6.1-.35-oc*1.05*ao;
    if(m.tex){const s=G[0],p=s.p,X=s.x-p.c[0],Y=s.y-p.c[1],Z=s.z-p.c[2],R=p.R;const r=m.tex((R[0]*X+R[3]*Y+R[6]*Z)/p.s,(R[1]*X+R[4]*Y+R[7]*Z)/p.s,(R[2]*X+R[5]*Y+R[8]*Z)/p.s,px,py);if(typeof r==='number')v+=r;else if(r)m=r}
    if(m.dith)v+=BAY[(py&3)*4+(px&3)]*m.dith;
    mt[i]=m;dep[i]=z;val[i]=v;nx[i]=n[0];ny[i]=n[1];idx[i]=Math.max(0,Math.min(5,Math.floor(v)))}
  // despeckle
  const o2=idx.slice();for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,m=mt[i];if(!m||m.flat||m.dith)continue;let same=0,c=[];for(const j of[i-1,i+1,i-w,i+w])if(mt[j]===m){c.push(idx[j]);if(idx[j]===idx[i])same++}if(same===0&&c.length>=2){c.sort();o2[i]=c[c.length>>1]}}
  const col=new Img(w,h),nor=new Img(w,h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,m=mt[i];const nb=[x>0?i-1:-1,x<w-1?i+1:-1,y>0?i-w:-1,y<h-1?i+w:-1];
    if(m){let k=o2[i];if(!m.flat)for(const j of nb)if(j>=0&&mt[j]&&dep[j]-dep[i]>edge){k=Math.max(0,k-2);break}
      col.set(x,y,m.ramp[k]);nor.set(x,y,[128+nx[i]*127|0,128+ny[i]*127|0,(m.em||0)*255|0])}
    else if(outline){let b=null,bd=-1e9;for(const j of nb)if(j>=0&&mt[j]&&!mt[j].noline&&dep[j]>bd){b=mt[j];bd=dep[j]}if(b){col.set(x,y,line||b.line);nor.set(x,y,[128,128,0])}}}
  return{col,nor,ox,oy}}
