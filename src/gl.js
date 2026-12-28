// WebGL2 sprite renderer: G-buffer (colour + normal/emissive) -> lights -> bloom -> integer upscale.
const FL=24,MAX=6000;
const VS=`#version 300 es
layout(location=0) in vec2 c;layout(location=1) in vec4 aPos;layout(location=2) in vec4 aRect;layout(location=3) in vec4 aXf;layout(location=4) in vec4 aTint;layout(location=5) in vec4 aFx;layout(location=6) in vec4 aFl;
uniform vec2 uView;out vec2 vP;flat out vec4 vR;flat out vec4 vT;flat out vec4 vF;flat out vec4 vL;flat out vec4 vX;
void main(){vec2 l=(c*aRect.zw-aPos.zw)*aXf.xy;l.x+=aFx.x*-l.y;float s=sin(aXf.z),k=cos(aXf.z);vec2 p=vec2(l.x*k-l.y*s,l.x*s+l.y*k)+aPos.xy;
 vP=c*aRect.zw;vR=aRect;vT=aTint;vF=aFx;vL=aFl;vX=aXf;gl_Position=vec4(p.x/uView.x*2.-1.,1.-p.y/uView.y*2.,0,1);}`;
const FS=`#version 300 es
precision highp float;in vec2 vP;flat in vec4 vR;flat in vec4 vT;flat in vec4 vF;flat in vec4 vL;flat in vec4 vX;uniform sampler2D uA,uN;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
void main(){ivec2 q=ivec2(vR.xy+clamp(floor(vP),vec2(0),vR.zw-1.));vec4 a=texelFetch(uA,q,0);if(a.a<.5)discard;vec4 n=texelFetch(uN,q,0);float fl=vL.a<.5?vL.a*smoothstep(.12,.24,max(a.r,max(a.g,a.b))):vL.a;vec3 c=mix(a.rgb*vT.rgb,vL.rgb,fl);
 if(vX.x<0.)n.x=1.-n.x;o0=vec4(c,vT.a);o1=vec4(n.xy,max(max(n.z,vF.y),fl*.5),vT.a);}`;
const QV=`#version 300 es
layout(location=0) in vec2 c;out vec2 u;void main(){u=c;gl_Position=vec4(c*2.-1.,0,1);}`;
const BAY=`float bay(vec2 p){ivec2 i=ivec2(p)&3;int m[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);return (float(m[i.y*4+i.x])+.5)/16.-.5;}`;
const SKY=`#version 300 es
precision highp float;in vec2 u;uniform vec2 uView;uniform vec3 s0,s1,s2,s3;uniform vec4 uSun;uniform vec3 uSunC;uniform float uT,uStars,uAur;uniform vec2 uCam;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;${BAY}
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){vec2 p=vec2(u.x,1.-u.y)*uView;p=floor(p);float v=clamp((p.y-uCam.y*-.05)/uView.y*1.25,0.,.999)*12.,b=floor(v),f=v-b;ivec2 ip=ivec2(p)&3;
 if(f>.9&&((ip.x+ip.y)&1)==0||f>.78&&f<=.9&&(ip.y&1)==0&&ip.x==((ip.y&2)==0?0:2))b+=1.;float y=min(b/12.+.02,.999);vec3 c=y<.33?mix(s0,s1,y/.33):y<.66?mix(s1,s2,(y-.33)/.33):mix(s2,s3,(y-.66)/.34);
 vec2 sp=floor(vec2(uSun.x*uView.x,uSun.y*uView.y));vec2 dq=p-sp;float d=length(dq+.5);float em=.5;
 if(d<uSun.z*1.95)c=mix(c,uSunC,.13);if(d<uSun.z*1.42)c=mix(c,uSunC,.2);
 if(uStars>0.){vec2 g=floor(p/11.);float r=h(g);vec2 f=floor(vec2(h(g+3.),h(g+7.))*10.);if(r>.62&&all(equal(floor(p-g*11.),f))&&p.y<uView.y*.62){float t=.5+.5*sin(uT*(1.+r*3.)+r*50.);c+=vec3(.9,.85,1.)*t*(r>.9?1.:.5)*uStars;}}
 if(uAur>0.){float qx=floor(p.x/4.)*4.,x=qx*.011+uCam.x*.0004,w=sin(x*1.7+uT*.21)*.5+sin(x*3.1-uT*.13)*.3,b=p.y/uView.y-.2-w*.09,r=sin(qx*.19+sin(qx*.031+uT*.4)*3.)*.5+.5;float a=smoothstep(-.17,0.,b)*(1.-smoothstep(0.,.06,b))*(.55+.45*r)*(.6+.4*sin(x*.9+uT*.17));a=floor(a*4.+.5)/4.;c=mix(c,mix(vec3(.55,.35,.95),vec3(.35,1.,.72),smoothstep(-.14,.0,b)),clamp(a,0.,1.)*.55*uAur);em+=a*.06*uAur;}
 if(d<uSun.z){c=uSunC;if(uStars>0.){vec2 q=p-sp;float m=0.;m=max(m,step(length(q-vec2(-9.,-6.)),6.));m=max(m,step(length(q-vec2(8.,7.)),8.));m=max(m,step(length(q-vec2(10.,-12.)),4.));m=max(m,step(length(q-vec2(-10.,12.)),3.5));c*=1.-m*.12;c*=1.-step(uSun.z*.92,length(q-vec2(-3.,-3.)))*.13;}else{if(length(dq-vec2(-uSun.z*.22,-uSun.z*.22))>uSun.z*.86)c*=vec3(1.,.9,.74);}if(d>uSun.z-1.3)c*=uStars>0.?vec3(.74,.72,.88):vec3(.95,.74,.6);}
 o0=vec4(c,1);o1=vec4(.5,.5,em,1);}`;
const STR=`#version 300 es
precision highp float;in vec2 u;uniform vec2 uView;uniform sampler2D uB;uniform float uOx,uOy;uniform int uK;uniform vec3 uTint;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
void main(){vec2 p=floor(vec2(u.x,1.-u.y)*uView);int x=int(p.x+uOx)&1023;int y=int(p.y-uOy);if(y<0)discard;y=min(y,250);vec4 a=texelFetch(uB,ivec2(x,y+uK*256),0);if(a.a<.5)discard;o0=vec4(a.rgb*uTint,1);o1=vec4(.5,.5,.5,1);}`;
const TER=`#version 300 es
precision highp float;in vec2 u;uniform vec2 uView,uCam;uniform sampler2D uB;uniform highp sampler2D uH;uniform int uLen;uniform vec3 uDeep;uniform float uEm;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;${BAY}
void main(){vec2 p=floor(vec2(u.x,1.-u.y)*uView)+uCam;int X=clamp(int(p.x),0,uLen-1);float h=floor(texelFetch(uH,ivec2(X&2047,X>>11),0).r);float d=p.y-h;if(d<-6.)discard;int tx=int(p.x)&1023;
 float hot=0.;vec4 c=vec4(0);if(d<26.)c=texelFetch(uB,ivec2(tx,896+int(d)+6),0);if(c.a<.5){if(d<4.)discard;c=texelFetch(uB,ivec2(tx,768+(int(p.y+4096.)&127)),0);float k=clamp((d-14.)/125.+bay(p)*.14,0.,1.);k=floor(k*6.)/6.;hot=uEm*step(.7,c.r)*step(.35,c.g);k*=1.-hot*.55;c.rgb=mix(c.rgb,uDeep,k*.92);if(d<22.)c.rgb*=mix(.74,1.,hot);}
 float hl=texelFetch(uH,ivec2(max(X-3,0)&2047,max(X-3,0)>>11),0).r,hr=texelFetch(uH,ivec2(min(X+3,uLen-1)&2047,min(X+3,uLen-1)>>11),0).r;vec2 n=normalize(vec2((hr-hl)/6.*1.,1.));if(d>12.)n*=.35;
 o0=vec4(c.rgb,1);o1=vec4(n*.5+.5,hot*.78,1);}`;
const LV=`#version 300 es
layout(location=0) in vec2 c;layout(location=1) in vec4 aL;layout(location=2) in vec4 aC;uniform vec2 uView;out vec2 vD;flat out vec4 vC;flat out float vR;void main(){vec2 q=(c*2.-1.)*aL.z;vD=q;vC=aC;vR=aL.z;vec2 p=aL.xy+q;gl_Position=vec4(p.x/uView.x*2.-1.,1.-p.y/uView.y*2.,0,1);}`;
const LF=`#version 300 es
precision highp float;in vec2 vD;flat in vec4 vC;flat in float vR;uniform sampler2D uN;out vec4 o;${BAY}
void main(){float d=length(floor(vD))/vR;if(d>1.)discard;vec2 n=texelFetch(uN,ivec2(gl_FragCoord.xy),0).xy*2.-1.;vec2 l=normalize(-vD+.001);l.y=-l.y;float k=1.-d;k=k*k*(.62+.75*max(0.,dot(n,l)));k=floor(k*9.+bay(gl_FragCoord.xy)*.9+.5)/9.;o=vec4(vC.rgb*vC.a*max(k,0.)*.5,1);}`;
const CO=`#version 300 es
precision highp float;in vec2 u;uniform sampler2D uC,uN,uL;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
void main(){ivec2 q=ivec2(gl_FragCoord.xy);vec3 c=texelFetch(uC,q,0).rgb;float e=texelFetch(uN,q,0).z;vec3 l=texelFetch(uL,q,0).rgb*2.;float un=min(1.,e*2.);vec3 r=mix(c*l,c,un);o0=vec4(r,1);float b=max(0.,e-.5)*2.;vec3 ov=max(vec3(0),c*l-1.)*(1.-un);o1=vec4(c*b+ov*.5,1);}`;
const BL=`#version 300 es
precision highp float;in vec2 u;uniform sampler2D uT;uniform vec2 uD;out vec4 o;void main(){vec3 c=texture(uT,u).rgb*.227;c+=(texture(uT,u+uD*1.385).rgb+texture(uT,u-uD*1.385).rgb)*.316;c+=(texture(uT,u+uD*3.23).rgb+texture(uT,u-uD*3.23).rgb)*.0703;o=vec4(c,1);}`;
const PR=`#version 300 es
precision highp float;in vec2 u;uniform sampler2D uS,uU,uB1,uB2;uniform vec2 uOff,uIn,uPx;uniform float uScale,uVig,uDesat;uniform vec4 uFlash;uniform vec3 uGrade;out vec4 o;${BAY}
void main(){vec2 f=vec2(gl_FragCoord.x,uPx.y-gl_FragCoord.y)/uScale;vec2 g=f+uOff;ivec2 q=ivec2(clamp(floor(g),vec2(0),uIn-1.));vec3 c=texelFetch(uS,ivec2(q.x,int(uIn.y)-1-q.y),0).rgb;vec2 gq=floor(g)+.5,b=vec2(gq.x/uIn.x,1.-gq.y/uIn.y);c+=texture(uB1,b).rgb*.5+texture(uB2,b).rgb*.65;
 c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.-uDesat);c*=uGrade;c=mix(c,c*c*(3.-2.*c),.3);vec2 v=u-.5;float k=dot(v,v);{vec2 w=(floor(f)+.5)*uScale/uPx-.5;float kv=dot(w,w);c*=1.-uVig*.8*floor(smoothstep(.16,.62,kv)*5.+bay(floor(f))+.5)/5.;}c=mix(c,uFlash.rgb,uFlash.a*smoothstep(.05,.5,k));
 vec4 U=texelFetch(uU,ivec2(int(f.x),int(uIn.y)-1-int(f.y)),0);c=c*(1.-U.a)+U.rgb;o=vec4(c,1);}`;
export async function createGL(canvas,assets){
  const gl=canvas.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false});if(!gl)throw new Error('WebGL2 is not available in this browser.');
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o)+s.slice(0,200));return o};
  const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return{p,u}};
  const P={spr:prog(VS,FS),sky:prog(QV,SKY),str:prog(QV,STR),ter:prog(QV,TER),lit:prog(LV,LF),co:prog(QV,CO),bl:prog(QV,BL),pr:prog(QV,PR)};
  const img=src=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>j(new Error('Could not load artwork.'));i.src=src});
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
  const par=(f,w)=>{gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w)};
  const tex=async s=>{const i=await img(s),t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);par(gl.NEAREST,gl.CLAMP_TO_EDGE);return t};
  const [tA,tN,...tB]=await Promise.all([assets.atlas,assets.normal,...'abcdef'].map(k=>tex(assets['bg_'+k]||k)));const BG=Object.fromEntries([...'abcdef'].map((k,i)=>[k,tB[i]]));
  const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);
  const mkVao=(buf,stride,n)=>{const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);if(buf){gl.bindBuffer(gl.ARRAY_BUFFER,buf);for(let i=0;i<n;i++){gl.enableVertexAttribArray(i+1);gl.vertexAttribPointer(i+1,4,gl.FLOAT,false,stride*4,i*16);gl.vertexAttribDivisor(i+1,1)}}gl.bindVertexArray(null);return v};
  const D=new Float32Array(MAX*FL),bS=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bS);gl.bufferData(gl.ARRAY_BUFFER,D.byteLength,gl.DYNAMIC_DRAW);const vS=mkVao(bS,FL,6);
  const LD=new Float32Array(256*8),bL=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bL);gl.bufferData(gl.ARRAY_BUFFER,LD.byteLength,gl.DYNAMIC_DRAW);const vL=mkVao(bL,8,2),vQ=mkVao();
  let W=0,H=0,scale=1,pw=0,ph=0,n=0,nl=0,F={};const tH=gl.createTexture();let hLen=1;
  const rt=(w,h,k,f=gl.NEAREST)=>{const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);const t=[];for(let i=0;i<k;i++){const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);par(f,gl.CLAMP_TO_EDGE);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,x,0);t.push(x)}gl.drawBuffers(t.map((_,i)=>gl.COLOR_ATTACHMENT0+i));return{fb,t,w,h}};
  const free=()=>{for(const r of Object.values(F)){gl.deleteFramebuffer(r.fb);r.t.forEach(t=>gl.deleteTexture(t))}};
  const bindT=(u,t,loc)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(loc,u)};
  const to=r=>{gl.bindFramebuffer(gl.FRAMEBUFFER,r?r.fb:null);gl.viewport(0,0,r?r.w:pw,r?r.h:ph)};
  const full=()=>{gl.bindVertexArray(vQ);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
  const R={gl,get W(){return W},get H(){return H},get scale(){return scale},
    resize(target=340){const dpr=window.devicePixelRatio||1;const w=Math.max(1,Math.round(canvas.clientWidth*dpr)),h=Math.max(1,Math.round(canvas.clientHeight*dpr));if(w===pw&&h===ph)return false;pw=canvas.width=w;ph=canvas.height=h;scale=Math.max(1,Math.round(h/target));while(scale>1&&(w/scale<440||h/scale<272))scale--;W=Math.ceil(w/scale)+1;H=Math.ceil(h/scale)+1;free();F={g:rt(W,H,2),l:rt(W,H,1),s:rt(W,H,2,gl.LINEAR),u:rt(W,H,1),b1:rt(W>>1,H>>1,1,gl.LINEAR),b2:rt(W>>1,H>>1,1,gl.LINEAR),c1:rt(W>>3,H>>3,1,gl.LINEAR),c2:rt(W>>3,H>>3,1,gl.LINEAR)};return true},
    setTerrain(hs){hLen=hs.length;const rows=Math.ceil(hLen/2048),a=new Float32Array(2048*rows);a.set(hs);gl.bindTexture(gl.TEXTURE_2D,tH);gl.texImage2D(gl.TEXTURE_2D,0,gl.R32F,2048,rows,0,gl.RED,gl.FLOAT,a);par(gl.NEAREST,gl.CLAMP_TO_EDGE)},
    begin(){to(F.g);gl.disable(gl.BLEND);n=0;nl=0},
    sky(t,cam,time){const{p,u}=P.sky;gl.useProgram(p);gl.uniform2f(u.uView,W,H);for(let i=0;i<4;i++)gl.uniform3fv(u['s'+i],t.sky[i]);gl.uniform4f(u.uSun,...t.sun,0);gl.uniform3fv(u.uSunC,t.sunC);gl.uniform1f(u.uT,time);gl.uniform1f(u.uStars,t.stars||0);gl.uniform1f(u.uAur,t.aurora||0);gl.uniform2f(u.uCam,cam.x,cam.y);gl.disable(gl.BLEND);full()},
    strip(b,k,ox,oy,tint){const{p,u}=P.str;gl.useProgram(p);gl.uniform2f(u.uView,W,H);bindT(0,BG[b],u.uB);gl.uniform1f(u.uOx,((Math.floor(ox)%1024)+1024)%1024);gl.uniform1f(u.uOy,Math.floor(oy));gl.uniform1i(u.uK,k);gl.uniform3fv(u.uTint,tint);gl.disable(gl.BLEND);full()},
    terrain(b,cx,cy,deep,em=0){const{p,u}=P.ter;gl.useProgram(p);gl.uniform2f(u.uView,W,H);gl.uniform2f(u.uCam,cx,cy);bindT(0,BG[b],u.uB);bindT(1,tH,u.uH);gl.uniform1i(u.uLen,hLen);gl.uniform3fv(u.uDeep,deep);gl.uniform1f(u.uEm,em);gl.disable(gl.BLEND);full()},
    // f = [x,y,w,h,ox,oy]
    spr(f,x,y,sx=1,sy=1,rot=0,r=1,g=1,b=1,a=1,fr=0,fg=0,fb=0,fa=0,shear=0,em=0){if(!f)return;if(n>=MAX)R.flush();const o=n++*FL;D[o]=Math.floor(x);D[o+1]=Math.floor(y);D[o+2]=f[4];D[o+3]=f[5];D[o+4]=f[0];D[o+5]=f[1];D[o+6]=f[2];D[o+7]=f[3];D[o+8]=sx;D[o+9]=sy;D[o+10]=rot;D[o+12]=r;D[o+13]=g;D[o+14]=b;D[o+15]=a;D[o+16]=shear;D[o+17]=em;D[o+20]=fr;D[o+21]=fg;D[o+22]=fb;D[o+23]=fa},
    flush(){if(!n)return;const{p,u}=P.spr;gl.useProgram(p);gl.uniform2f(u.uView,W,H);bindT(0,tA,u.uA);bindT(1,tN,u.uN);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.bindVertexArray(vS);gl.bindBuffer(gl.ARRAY_BUFFER,bS);gl.bufferSubData(gl.ARRAY_BUFFER,0,D.subarray(0,n*FL));gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n);n=0},
    light(x,y,r,cr,cg,cb,a=1){if(nl>=256||x<-r||y<-r||x>W+r||y>H+r)return;const o=nl++*8;LD[o]=Math.floor(x);LD[o+1]=Math.floor(y);LD[o+2]=r;LD[o+4]=cr;LD[o+5]=cg;LD[o+6]=cb;LD[o+7]=a},
    compose(amb){R.flush();to(F.l);gl.disable(gl.BLEND);gl.clearColor(amb[0]/2,amb[1]/2,amb[2]/2,1);gl.clear(gl.COLOR_BUFFER_BIT);
      if(nl){const{p,u}=P.lit;gl.useProgram(p);gl.uniform2f(u.uView,W,H);bindT(0,F.g.t[1],u.uN);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.bindVertexArray(vL);gl.bindBuffer(gl.ARRAY_BUFFER,bL);gl.bufferSubData(gl.ARRAY_BUFFER,0,LD.subarray(0,nl*8));gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,nl);gl.disable(gl.BLEND)}
      to(F.s);{const{p,u}=P.co;gl.useProgram(p);bindT(0,F.g.t[0],u.uC);bindT(1,F.g.t[1],u.uN);bindT(2,F.l.t[0],u.uL);full()}
      const{p,u}=P.bl;gl.useProgram(p);const bl=(d,s,x,y)=>{to(d);bindT(0,s,u.uT);gl.uniform2f(u.uD,x,y);full()};bl(F.b1,F.s.t[1],1/F.b1.w,0);bl(F.b2,F.b1.t[0],0,1/F.b1.h);bl(F.c1,F.b2.t[0],1/F.c1.w,0);bl(F.c2,F.c1.t[0],0,1/F.c1.h)},
    beginUI(){R.flush();to(F.u);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)},
    present(ox,oy,o){R.flush();to(null);gl.disable(gl.BLEND);const{p,u}=P.pr;gl.useProgram(p);bindT(0,F.s.t[0],u.uS);bindT(1,F.u.t[0],u.uU);bindT(2,F.b2.t[0],u.uB1);bindT(3,F.c2.t[0],u.uB2);gl.uniform2f(u.uOff,ox,oy);gl.uniform2f(u.uIn,W,H);gl.uniform2f(u.uPx,pw,ph);gl.uniform1f(u.uScale,scale);gl.uniform1f(u.uVig,o.vig);gl.uniform1f(u.uDesat,o.desat||0);gl.uniform4f(u.uFlash,...o.flash);gl.uniform3fv(u.uGrade,o.grade||[1,1,1]);full()}
  };return R}
