import zlib from 'node:zlib'; import fs from 'node:fs';
const T=new Uint32Array(256).map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
const crc=b=>{let c=~0;for(const x of b)c=T[(c^x)&255]^(c>>>8);return ~c>>>0};
const chunk=(t,d)=>{const b=Buffer.alloc(12+d.length);b.writeUInt32BE(d.length);b.write(t,4,'latin1');d.copy(b,8);b.writeUInt32BE(crc(b.subarray(4,8+d.length)),8+d.length);return b};
export class Img{
  constructor(w,h){this.w=w;this.h=h;this.d=new Uint8Array(w*h*4)}
  set(x,y,c,a=255){if(x<0||y<0||x>=this.w||y>=this.h)return;const i=(y*this.w+x)*4;this.d[i]=c[0];this.d[i+1]=c[1];this.d[i+2]=c[2];this.d[i+3]=a}
  a(x,y){return x<0||y<0||x>=this.w||y>=this.h?0:this.d[(y*this.w+x)*4+3]}
  blit(s,X,Y,over=false){for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++){const i=(y*s.w+x)*4;if(over&&!s.d[i+3])continue;const q=((y+Y)*this.w+x+X)*4;if(x+X<0||x+X>=this.w||y+Y<0||y+Y>=this.h)continue;for(let k=0;k<4;k++)this.d[q+k]=s.d[i+k]}}
  scale(n){const o=new Img(this.w*n,this.h*n);for(let y=0;y<o.h;y++)for(let x=0;x<o.w;x++){const i=((y/n|0)*this.w+(x/n|0))*4,j=(y*o.w+x)*4;for(let k=0;k<4;k++)o.d[j+k]=this.d[i+k]}return o}
  fill(c){for(let i=0;i<this.d.length;i+=4){this.d[i]=c[0];this.d[i+1]=c[1];this.d[i+2]=c[2];this.d[i+3]=255}return this}
  save(f){const raw=Buffer.alloc((this.w*4+1)*this.h);for(let y=0;y<this.h;y++)Buffer.from(this.d.buffer,y*this.w*4,this.w*4).copy(raw,y*(this.w*4+1)+1);
    const h=Buffer.alloc(13);h.writeUInt32BE(this.w);h.writeUInt32BE(this.h,4);h[8]=8;h[9]=6;
    fs.writeFileSync(f,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',h),chunk('IDAT',zlib.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]))}
}
