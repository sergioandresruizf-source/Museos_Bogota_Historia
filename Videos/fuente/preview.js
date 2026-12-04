/* node preview.js '{"oro-florero":[1,3.5]}'  → fotogramas sueltos en Videos/fuente/prev/ (mismo servidor que render.js) */
const {chromium}=require('playwright');const fs=require('fs');
const URL=process.env.URL||'http://localhost:8000/Videos/fuente/page.html';
const OUT=(process.env.OUT||__dirname+'/prev')+'/';fs.mkdirSync(OUT,{recursive:true});
const want=JSON.parse(process.argv[2]);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const err=[];p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(m.type()==='error')err.push(m.text())});
await p.goto(URL);await p.evaluate(async()=>{await Promise.all(['italic 44px "Crimson Text"','600 21px Cardo','700 30px Cardo','400 92px Anton','700 30px Courier'].map(f=>document.fonts.load(f)));await window.ready});
for(const [name,times] of Object.entries(want)){for(const t of times){await p.evaluate(([n,i])=>window.renderFrame(n,i),[name,Math.round(t*30)]);const d=await p.evaluate(()=>document.getElementById('c').toDataURL('image/jpeg',0.85));fs.writeFileSync(OUT+name+'_'+t+'.jpg',Buffer.from(d.split(',')[1],'base64'));}}
console.log('ERR',JSON.stringify(err));await b.close()})();
