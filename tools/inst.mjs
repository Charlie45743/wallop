// Real instruments used by the soundtrack. All CC0 recordings from Freesound, taken from the FSD50K dataset. Downloaded to audio/src when missing.
import fs from 'node:fs';
export const SR=44100;
// instrument: 'clip:note ...' (note = sounding pitch as a midi hint, corrected by pitch detection)
const n=s=>{const m=/^([A-G])(#?)(-?\d)$/.exec(s);return{C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]?1:0)+12*(+m[3]+1)};
export const INST={
 tp:'374090:F3 374084:A3 374119:C4 374088:D#4 374126:G4 374116:A#4 374118:A5 374120:C6',tps:'374160:F3 374154:A3 374156:C4 374158:D#4 374162:G4 374159:D5 374161:F5 374155:A5 374157:C6',
 tb:'373996:A#1 373972:F2 373969:A#2 373973:F3 373963:A#3 373998:D4 373995:F4',vc:'372778:C2 372782:E2 372799:G2 372776:B2 372806:D3 372775:A3 372805:C4 372783:E4',
 vn:'374544:A3 374571:D4 374563:F#4 374534:A4 374548:C5 374576:G5 374558:B5 374572:D6',trem:'372860:E2 372858:D3 372862:F3 372853:A3 372857:C4 374600:A4 374614:C5 374606:E5 374609:G5 374613:B5',
 pz:'372726:C2 372734:G2 372728:D3 374509:G3 374500:A3 374502:B3 374505:D4 374508:F#4 374501:A4 374504:C5 374507:E5 374510:G5 374503:B5 374506:D6',
 bn:'372638:F2 372629:A2 372631:C3 372636:E3 372639:G3 372630:A3 372632:C4 372637:E4 372640:G4',cl:'372978:D3 372982:F3 372975:A#3 372983:F4',
 harp:'373564:D2 373569:F2 373555:A2 373562:C3 373567:E3 373572:G3 373559:B3 373565:D4 373570:F4 373556:A4 373563:C5 373568:E5 373573:G5 373560:B5 373566:D6',
 glk:'348874:D5 348880:F5 348891:A5 348911:C6 348918:E6',mar:'96083:C3 96095:E3 96107:G#3 96086:C4 96098:E4 96110:G#4 96089:C5 96101:E5 96113:G#5 96092:C6',
 acc:'333849:C3 333854:E3 333852:G3 333848:C4 333853:E4 333851:G4 333850:B4 333847:D5',bass:'353476:E1 353458:G#1 353469:E2 353480:G#2 353473:C3',timp:'373919:A#2 373920:C#3 373921:E3 373922:F3'};
export const HITS={kick:['191600','161760','221016','387931'],snare:['264783','264787','47509','375405','90152','422292','375349'],hat:['45056','45057','191487'],open:['45062','45063','45065'],crash:['375496','45101','154687','116967'],tom:['100940','45899'],tamb:['375716','375722'],bell:['375613'],ride:['116993','117003'],gong:['375532'],roll:['375519']};
const EVAL=new Set((process.env.EVALS||'').split(','));
export async function fetchAll(evals=EVAL){const ids=[...new Set([...Object.values(INST).flatMap(s=>s.split(' ').map(q=>q.split(':')[0])),...Object.values(HITS).flat()])];let k=0,got=0;const bad=[];
 await Promise.all(Array.from({length:6},async()=>{while(k<ids.length){const id=ids[k++],f=`audio/src/${id}.wav`;if(fs.existsSync(f))continue;let ok=0;for(const sp of evals.has(id)?['eval']:['dev','eval']){const r=await fetch(`https://huggingface.co/datasets/Fhrozen/FSD50k/resolve/main/clips/${sp}/${id}.wav`);if(r.ok){fs.writeFileSync(f,Buffer.from(await r.arrayBuffer()));ok=1;got++;break}}if(!ok)bad.push(id)}}));if(bad.length)throw new Error('missing '+bad);return got}
export function wav(id){const b=fs.readFileSync(`audio/src/${id}.wav`);let p=12,ch=1;while(p<b.length){const t=b.toString('latin1',p,p+4),m=b.readUInt32LE(p+4);if(t==='fmt ')ch=b.readUInt16LE(p+10);else if(t==='data'){const N=Math.min(m,b.length-p-8)/(ch*2)|0,a=new Float32Array(N);for(let k=0;k<N;k++)a[k]=b.readInt16LE(p+8+k*ch*2)/32768;return a}p+=8+m+(m&1)}}
// cut silence before the attack, level by the loudest 50 ms
export function trim(x,pre=.002,fade=.02,max=9){let pk=0;for(const v of x)pk=Math.max(pk,Math.abs(v));let i=0;while(i<x.length&&Math.abs(x[i])<pk*.06)i++;i=Math.max(0,i-(pre*SR|0));let y=x.slice(i,Math.min(x.length,i+max*SR|0));
 let e=y.length;while(e>SR*.05&&Math.abs(y[e-1])<pk*.002)e--;y=y.slice(0,e);const h=SR*.05|0;let m=0;for(let a=0;a+h<=Math.max(y.length,h);a+=h>>1){let s=0;for(let j=a;j<Math.min(y.length,a+h);j++)s+=y[j]*y[j];m=Math.max(m,Math.sqrt(s/h))}const g=.25/(m||1),f=Math.min(y.length>>1,fade*SR|0);for(let j=0;j<y.length;j++)y[j]*=g;for(let j=0;j<f;j++)y[y.length-1-j]*=j/f;return y}
// pitch near a hinted midi note, by normalised autocorrelation; tries the octaves too and reports what it found
export function pitch(x,hint){const a=Math.min(x.length*.25|0,SR*.12|0),N=Math.min(SR*.25|0,x.length-a-2)|0;const f0=440*2**((hint-69)/12);let best=[0,0];const test=l=>{let s=0,p=0,q=0;const M=Math.min(N,x.length-a-Math.ceil(l)-1);if(M<l*1.5)return 0;const i0=Math.floor(l),fr=l-i0;for(let i=0;i<M;i+=2){const u=x[a+i],v=x[a+i+i0]*(1-fr)+x[a+i+i0+1]*fr;s+=u*v;p+=u*u;q+=v*v}return s/Math.sqrt(p*q+1e-12)};
 for(const o of[1,.5,2]){for(let c=-240;c<=240;c+=8){const l=SR/(f0*o*2**(c/1200)),r=test(l)-(o===1?0:.08);if(r>best[1])best=[l,r]}}const L=best[0];for(let d=-1.2;d<=1.2;d+=.05){const r=test(L*(1+d*.004));if(r>best[1])best=[L*(1+d*.004),r]}return{m:69+12*Math.log2(SR/best[0]/440),r:best[1]}}
export function load(){const I={},H={};for(const[k,s]of Object.entries(INST))I[k]=s.split(' ').map(q=>{const[id,h]=q.split(':'),x=trim(wav(id)),p=pitch(x,n(h));return{id,h:n(h),x,m:p.m,r:p.r}});for(const[k,L]of Object.entries(HITS))H[k]=L.map(id=>trim(wav(id),.001,.02,4));return{I,H}}
