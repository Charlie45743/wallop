import {build} from 'esbuild';import fs from 'node:fs';
const r=await build({entryPoints:['src/main.js'],bundle:true,minify:!process.argv.includes('--dev'),write:false,format:'iife',target:'es2022'});
const b=f=>'data:image/png;base64,'+fs.readFileSync('assets/'+f+'.png').toString('base64');
const A={atlas:b('atlas'),normal:b('normal'),...Object.fromEntries([...'abcdef'].map(k=>['bg_'+k,b('bg_'+k)])),sfx:{map:JSON.parse(fs.readFileSync('assets/sfx.json')),src:'data:audio/ogg;base64,'+fs.readFileSync('assets/sfx.ogg').toString('base64')},music:Object.fromEntries([...'abcdefxts'].map(k=>[k,{...JSON.parse(fs.readFileSync(`assets/music_${k}.json`)),src:fs.readFileSync(`assets/music_${k}.ogg`).toString('base64')}])),data:JSON.parse(fs.readFileSync('assets/atlas.json'))};
const js=r.outputFiles[0].text.replaceAll('</script','<\\/script');
const html=fs.readFileSync('src/index.html','utf8').replace('/*ASSETS*/',()=>'globalThis.WALLOP_ASSETS='+JSON.stringify(A)).replace('/*GAME*/',()=>js).replace('/*BUILD*/',Date.now().toString(36));
fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/wallop.html',html);console.log('dist/wallop.html',(html.length/1024|0)+' KB');
