// Large drawings for the shop and the slot machine.
import {M,render} from './sdf.mjs'; import {mat,flat} from './palette.mjs'; import {C} from './heroes.mjs'; import {P,cabinet} from './props.mjs';
const PI=Math.PI,S=Math.sin,K=Math.cos;
const G=mat(.67,.17,136),GD=mat(.56,.15,140),RED=mat(.56,.21,18),REDD=mat(.42,.16,15),PUR=mat(.42,.14,310),SN=mat(.82,.1,72),SND=mat(.7,.1,62),SH=mat(.6,.19,345),SH2=mat(.78,.13,20),CO=mat(.7,.17,78),INK=flat(.2,.04,320,{pri:1.4}),TONG=mat(.68,.18,12);
// holes for the three reels, in sprite pixels from the bottom centre: [x centre, half width], and the rows they span
export const SLOT={xs:[-44,0,44],hw:19,y0:80,y1:127,lever:[97,88]};
const machine=()=>{const m=new M(0,.1);cabinet(m);return m};
const lever=t=>{const m=new M(0,.1),a=-.22+t*2.15,L=54,y=K(a)*L,z=S(a)*L;m.ball(C.steelD,0,0,0,6);m.limb(C.steel,[0,0,0],[2,y,z],3,2.3);m.ball(C.red,2,y,z,8.4+S(Math.max(0,a))*1.4);m.ball(C.white,-1,y+3.6*K(a)+2,z+6.5,1.9,1.5,1);return m};
// f: 0 calm, 1 blink, 2 delighted, 3 talking, 4 unimpressed
const snail=f=>{const m=new M(-.92,.1),hy=f===2?2:f===4?-2:0;
 m.at(-24,32,-4,m=>m.ry(.42,m=>{m.rx(PI/2,m=>{m.ball(SH,0,0,0,35,15,35)});for(let i=0;i<30;i++){const a=i*.42,q=30*(1-i/31);m.ball(SH2,K(a)*q,S(a)*q,12.4+(1-q/30)*4.4,3.5-i*.045,3.5-i*.045,2.6)}}));
 m.sm(4,m=>{m.limb(SN,[-10,-8,0],[4,6,0],20,14);m.limb(SN,[4,6,0],[8,30+hy,0],14,11);m.limb(SN,[8,30+hy,0],[14,46+hy,0],11,12);m.ball(SN,18,50+hy,0,14,13,15)});m.ball(SND,13,20,0,8,14,9);
 for(const s of[1,-1]){const X=22+(f===2?1:0),Y=80+hy*1.6+(f===4?-3:0),Z=s*13;m.limb(SN,[17,56+hy,s*7],[X-1,Y-4,Z],3.8,3);
  if(f===1||f===2){m.ball(SN,X,Y+2,Z,9.4);if(f===1)m.limb(INK,[X+8.6,Y+1,Z-5],[X+8.6,Y+1,Z+5],1.1);else{m.limb(INK,[X+8,Y,Z-5],[X+9,Y+4.4,Z],1.3);m.limb(INK,[X+9,Y+4.4,Z],[X+8,Y,Z+5],1.3)}}
  else{m.ball(C.eye,X,Y+2,Z,9.4);m.ball(C.pupil,X+7.8,Y+1.6,Z,2.8,4.4,3.6);m.ball(C.eye,X+10.4,Y+3.8,Z+1.2,.9,1.3,1.1);if(f===4)m.ball(SN,X+.6,Y+7,Z,10.2,6.4,10.2)}}
 if(f===2){m.ball(INK,29,45+hy,0,4.6,5.4,8);m.ball(TONG,32,42+hy,0,2.4,2.6,5)}else if(f===3){m.ball(INK,30.6,44.6,0,3,3.8,4.6)}else if(f===4)m.limb(INK,[31,43+hy,-4.6],[31,44.4+hy,4.6],.9);else{m.limb(INK,[30.4,46.4,-6],[31.6,43.8,0],1);m.limb(INK,[31.6,43.8,0],[30.4,46.4,6],1)}
 for(const s of[1,-1])m.ball(mat(.74,.15,25),28,48.4+hy,s*10,1.6,2.2,2.8);
 m.at(23,26,0,m=>{for(const s of[1,-1])m.ball(C.teal,0,0,s*6.4,2.6,5.2,5.6);m.ball(C.gold,1.8,0,0,2.4,2.8,2.6)});return m};
export function ui(add){const m=render(machine(),{w:236,h:228,ox:112,oy:218}),im=m.col,nm=m.nor;for(const x of SLOT.xs)for(let px=x-SLOT.hw;px<=x+SLOT.hw;px++)for(let y=SLOT.y0;y<=SLOT.y1;y++){const i=((218-y)*236+112+px)*4;im.d[i+3]=0;nm.d[i+3]=0}
 // dark inner edge round each hole
 for(const x of SLOT.xs)for(let px=x-SLOT.hw-1;px<=x+SLOT.hw+1;px++)for(const y of[SLOT.y0-1,SLOT.y1+1])im.set(112+px,218-y,[45,16,36]);for(const x of SLOT.xs)for(let y=SLOT.y0;y<=SLOT.y1;y++)for(const px of[x-SLOT.hw-1,x+SLOT.hw+1])im.set(112+px,218-y,[45,16,36]);
 add('ui_slot',m);for(let i=0;i<10;i++)add('ui_lever'+i,render(lever(i/9),{w:34,h:160,oy:74}));for(let i=0;i<5;i++)add('ui_snail'+i,render(snail(i),{w:130,h:132,ox:66,oy:108}))}
