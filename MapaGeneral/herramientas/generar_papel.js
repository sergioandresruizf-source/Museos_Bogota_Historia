/* Genera MapaGeneral/Codigo/papel.webp: el pergamino del mapa con todos sus filtros ya aplicados.
   Solo hay que volver a correrlo si se cambia el grupo <g id="pergamino"> o sus filtros en app.js.
   Uso (desde la raíz del repo):  python3 -m http.server 8000   y en otra terminal:
        node MapaGeneral/herramientas/generar_papel.js            (necesita: npm i playwright) */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const URL=process.env.URL||'http://localhost:8000/MapaGeneral/Codigo/index.html';
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.addInitScript(()=>{try{sessionStorage.setItem('museos.intro','1');localStorage.setItem('museos.modo','lineal')}catch(e){}});
await p.goto(URL);await p.waitForTimeout(1200);
if(!await p.$('#m'))await p.click('[data-m="lineal"]');await p.waitForSelector('#m defs',{state:'attached'});
const data=await p.evaluate(()=>new Promise((res,rej)=>{const svg=document.getElementById('m');
 /* se toma el grupo original desde el código (el mapa ya lo pudo haber reemplazado por la imagen) */
 const tmp=document.createElement('div');tmp.innerHTML=svg.outerHTML;let g=tmp.querySelector('#pergamino');if(g)g.removeAttribute('style');   // el mapa lo oculta al poner la imagen
 if(!g){const s=[...document.scripts].map(x=>x.src).find(x=>/app\.js/.test(x));return fetch(s).then(r=>r.text()).then(t=>{const m=t.match(/<g id="pergamino"[\s\S]*?<g id="ter">/);if(!m)return rej('no encuentro el pergamino');const d=document.createElement('div');d.innerHTML='<svg xmlns="http://www.w3.org/2000/svg">'+m[0].replace(/<g id="ter">$/,'')+'</svg>';pintar(d.querySelector('#pergamino').outerHTML)})}
 pintar(g.outerHTML);
 function pintar(gs){const src='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 1100" width="600" height="1100"><defs>'+svg.querySelector('defs').innerHTML+'</defs>'+gs+'</svg>';
  const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=1200;c.height=2200;c.getContext('2d').drawImage(img,0,0,1200,2200);res(c.toDataURL('image/webp',0.86))};img.onerror=()=>rej('el SVG no cargó');
  img.src=URL.createObjectURL(new Blob([src],{type:'image/svg+xml'}))}
}));
const out=path.join(__dirname,'..','Codigo','papel.webp');fs.writeFileSync(out,Buffer.from(data.split(',')[1],'base64'));
console.log('listo',out,(fs.statSync(out).size/1024).toFixed(0)+' KB');await b.close()})();
