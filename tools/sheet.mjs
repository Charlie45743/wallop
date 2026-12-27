// contact sheet helper: node tools/sheet.mjs <module> <export> [scale]
import {render} from './sdf.mjs'; import {Img} from './png.mjs';
export function sheet(rows,cw,ch,scale,file,bg=[116,190,92]){const W=Math.max(...rows.map(r=>r.length));const o=new Img(W*cw,rows.length*ch).fill(bg);rows.forEach((r,y)=>r.forEach((s,x)=>s&&o.blit(s.col,x*cw+((cw-s.col.w)>>1),y*ch+ch-s.col.h,true)));o.scale(scale).save(file)}
