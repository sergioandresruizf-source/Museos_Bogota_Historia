/* Uso (desde la raíz del repo):  python3 -m http.server 8000   y en otra terminal:
   node Videos/fuente/render.js [escena ...]      → Videos/fuente/out/<escena>.webm y .mp4
   URL=http://localhost:8790/Videos/fuente/page.html OUT=/otra/carpeta node render.js ...   (opcional) */
const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');
const URL=process.env.URL||'http://localhost:8000/Videos/fuente/page.html';
const OUT=(process.env.OUT||__dirname+'/out')+'/';fs.mkdirSync(OUT,{recursive:true});
const FONTS=['italic 44px "Crimson Text"','600 21px Cardo','700 30px Cardo','400 92px Anton','700 30px Courier'];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const err=[];p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(m.type()==='error')err.push(m.text())});
await p.goto(URL);await p.evaluate(async(F)=>{await Promise.all(F.map(f=>document.fonts.load(f)));await window.ready},FONTS);
const names=process.argv.slice(2).length?process.argv.slice(2):await p.evaluate(()=>Object.keys(window.SCENES));
for(const name of names){
 const dur=await p.evaluate(n=>window.SCENES[n].dur,name),N=Math.round(dur*30);
 const tw=OUT+'tmp_'+name+'.webm',tm=OUT+'tmp_'+name+'.mp4';
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-',
  '-c:v','libvpx-vp9','-b:v','0','-crf','34','-deadline','good','-cpu-used','4','-row-mt','1','-pix_fmt','yuv420p','-an',tw,
  '-c:v','libx264','-crf','21','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart','-an',tm]);
 let ferr='';ff.stderr.on('data',d=>ferr+=d);const done=new Promise(r=>ff.on('close',r));
 for(let i=0;i<N;i++){const d=await p.evaluate(([n,i])=>{window.renderFrame(n,i);return document.getElementById('c').toDataURL('image/jpeg',0.92)},[name,i]);const buf=Buffer.from(d.split(',')[1],'base64');if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
 ff.stdin.end();const code=await done;
 if(code===0){fs.renameSync(tw,OUT+name+'.webm');fs.renameSync(tm,OUT+name+'.mp4');console.log('ok',name,N,'frames');}else console.log('FAIL',name,ferr);
}
console.log('ERR',JSON.stringify(err));await b.close()})();
