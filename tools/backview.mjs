// The backdrops as the game stacks them, without a full bake: node tools/backview.mjs out.png [stages] [scale]
import {Img} from './png.mjs'; import {backdrops} from './backdrop.mjs'; import {BIOMES} from '../src/data.js';
const [,,f='back.png',ks='abcdef',sc='2']=process.argv,W=640,H=250,n=ks.length,cols=n>1?2:1,o=new Img(W*cols,H*Math.ceil(n/cols));
[...ks].forEach((k,i)=>{const X=i%cols*W,Y=(i/cols|0)*H,B=BIOMES.find(b=>b.k===k),t=Date.now(),L=backdrops(k)[k];for(let y=0;y<H;y++){const u=y/H*3,a=B.sky[Math.min(3,u|0)],b=B.sky[Math.min(3,(u|0)+1)],v=u%1;for(let x=0;x<W;x++)o.set(X+x,Y+y,[0,1,2].map(q=>Math.round((a[q]+(b[q]-a[q])*v)*255)))}
 L.forEach((s,j)=>{for(let y=0;y<256;y++)for(let x=0;x<W;x++){const p=(y*1024+(x+40+j*60)%1024)*4,yy=y-34+j*15;if(s.d[p+3]&&yy>=0&&yy<H)o.set(X+x,Y+yy,[s.d[p],s.d[p+1],s.d[p+2]])}});console.log(k,Date.now()-t,'ms')});
o.scale(+sc).save(f);
