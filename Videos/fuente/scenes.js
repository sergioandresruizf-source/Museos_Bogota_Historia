/* Escenas de los videos de la ruta (1280×720, 30 fps).
   · El fondo de cada escena se desenfoca UNA vez; lo importante va nítido al centro.
   · Donde el repo tiene fotos reales de las obras, se usan (billetes, monedas, oro, florero, Botero, MAMBO, Antimuseo, Fragmentos).
   · Las rutas son relativas a esta carpeta: la página debe abrirse desde un servidor en la raíz del repo
     (python3 -m http.server → http://localhost:8000/Videos/fuente/page.html), si no el navegador no deja leer los píxeles. */
const W = 1280, H = 720, FPS = 30;
const cv = document.getElementById('c'), g = cv.getContext('2d');
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), seg = (t, a, b) => cl((t - a) / (b - a)), lerp = (a, b, t) => a + (b - a) * t;
const E = { io: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), o: (t) => 1 - Math.pow(1 - t, 3), i: (t) => t * t * t, back: (t) => { const c1 = 1.70158, c3 = c1 + 1; return t <= 0 ? 0 : 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); } };
function rng(s) { return () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function off(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return [c, c.getContext('2d')]; }
function blurred(fn, px, w = W, h = H) { const m = px * 3; const [c, x] = off(w + 2 * m, h + 2 * m); x.translate(m, m); fn(x); const [c2, x2] = off(w, h); x2.filter = 'blur(' + px + 'px)'; x2.drawImage(c, -m, -m); return c2; }
function glow(x, y, r, rgb, a, ctx = g) { if (!(a > 0)) return; const gr = ctx.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(' + rgb + ',' + Math.min(1, a) + ')'); gr.addColorStop(1, 'rgba(' + rgb + ',0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
function vignette(a = 0.6) { const gr = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.95); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,' + a + ')'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
const GRAIN = [0, 1, 2].map((k) => { const [c, x] = off(320, 180); const R = rng(k + 9), d = x.createImageData(320, 180); for (let i = 0; i < d.data.length; i += 4) { const v = R() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 14; } x.putImageData(d, 0, 0); return c; });
function grain(f) { g.save(); g.imageSmoothingEnabled = false; g.globalCompositeOperation = 'overlay'; g.drawImage(GRAIN[f % 3], 0, 0, W, H); g.restore(); }
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function label(txt, y, a = 1, size = 28) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.font = '700 ' + size + 'px Cardo'; const w = g.measureText(txt).width + 50; g.fillStyle = 'rgba(10,8,6,.55)'; rr(g, W / 2 - w / 2, y - size - 6, w, size + 22, 8); g.fill(); g.fillStyle = '#fff3d6'; g.fillText(txt, W / 2, y); g.restore(); }
/* texto arriba (abajo el mapa ya pone "De X a Y") */
function caption(t, dur, lab, text, t0 = 0.7) {
  const a = seg(t, t0, t0 + 0.6) * (1 - seg(t, dur - 0.55, dur - 0.15)); if (a <= 0) return;
  g.save(); g.globalAlpha = a;
  const gr = g.createLinearGradient(0, 0, 0, 200); gr.addColorStop(0, 'rgba(0,0,0,.66)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, 200);
  g.textAlign = 'center'; g.fillStyle = '#f3d9a0'; g.font = '600 21px Cardo'; g.letterSpacing = '5px'; g.fillText(lab.toUpperCase(), W / 2, 62); g.letterSpacing = '0px';
  g.fillStyle = 'rgba(243,217,160,.6)'; g.fillRect(W / 2 - 40, 76, 80, 1.5);
  g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 14; g.fillStyle = '#fff'; g.font = 'italic 44px "Crimson Text"'; g.fillText(text, W / 2, 128 + (1 - E.o(seg(t, t0, t0 + 0.6))) * 10);
  g.restore();
}
function fades(t, dur, fin = 0.4) { const a = Math.max(1 - seg(t, 0, 0.35), seg(t, dur - fin, dur)); if (a > 0) { g.fillStyle = 'rgba(0,0,0,' + a + ')'; g.fillRect(0, 0, W, H); } }
function shakeAt(t, t0, k = 14, d = 0.35) { const u = seg(t, t0, t0 + d); if (u <= 0 || u >= 1) return [0, 0]; const m = k * (1 - u); return [Math.sin(t * 90) * m, Math.cos(t * 77) * m]; }

/* ------------------------------ imágenes reales del repo ------------------------------ */
const R0 = '../../';
const SRC = {
  oroBalsa: 'MuseoDelOro/museo_oro_50_piezasv7/assets/img/26.png', oroTunjo: 'MuseoDelOro/museo_oro_50_piezasv7/assets/img/20.png',
  oro15: 'MuseoDelOro/museo_oro_50_piezasv7/assets/img/15.png', oro22: 'MuseoDelOro/museo_oro_50_piezasv7/assets/img/22.png', oro43: 'MuseoDelOro/museo_oro_50_piezasv7/assets/img/43.png', oro07: 'MuseoDelOro/museo_oro_50_piezasv7/assets/img/07.png', oro13: 'MuseoDelOro/museo_oro_50_piezasv7/assets/img/13.png', oro16: 'MuseoDelOro/museo_oro_50_piezasv7/assets/img/16.png',
  florero: 'MuseoDeLaIndependencia/assets/artworks/base-del-florero-del-20-de-julio.jpg', reyerta: 'MuseoDeLaIndependencia/assets/artworks/reyerta-del-20-de-julio-de-1810.jpg',
  plaza: 'MuseoDeLaIndependencia/assets/artworks/plaza-mayor-de-bogota.jpg', acta: 'MuseoDeLaIndependencia/assets/artworks/acta-de-la-revolucion-del-20-de-julio.jpg',
  coinCol: 'MuseoCasaDeMoneda/assets/monedas/18.png', coinRep: 'MuseoCasaDeMoneda/assets/monedas/9.png', coinA: 'MuseoCasaDeMoneda/assets/monedas/8.png', coinB: 'MuseoCasaDeMoneda/assets/monedas/1.1.png', coinC: 'MuseoCasaDeMoneda/assets/monedas/20.png', coinD: 'MuseoCasaDeMoneda/assets/monedas/14.png',
  b1: 'MuseoCasaDeMoneda/assets/billetes/Billete_1_Peso.png', b10k: 'MuseoCasaDeMoneda/assets/billetes/Billete_10.000_Policarpa.png', b1k: 'MuseoCasaDeMoneda/assets/billetes/Billete_1.000_Gaitán.png', b50k: 'MuseoCasaDeMoneda/assets/billetes/Billete_50000_pesos_Gabriel.jpg',
  mona: 'MuseoDeBotero/media/8.jpg', mandolina: 'MuseoDeBotero/media/1.jpg', familia: 'MuseoDeBotero/media/15.jpg',
  colombia: 'MuseoDeArteModerno/museo_V4/textures/obras/obra_23.jpg', mamboA: 'MuseoDeArteModerno/museo_V4/textures/obras/obra_12.jpg', mamboB: 'MuseoDeArteModerno/museo_V4/textures/obras/obra_22.jpg',
  anti1: 'Antimuseo/Imagenes/eje3-obra1.jpg', anti2: 'Antimuseo/Imagenes/eje1-obra4.jpg', anti3: 'Antimuseo/Imagenes/eje4-obra1.jpg',
  sala2: 'MuseoMinecraft/imagenes/Sala 2.jpeg', mcHall: 'MuseoMinecraft/image3.png', mcAerial: 'MuseoMinecraft/image_background.png',
  nacional: 'MuseoNacional/juego/obras/isla4_obra1.png'
};
const IMG = {};
window.ready = Promise.all(Object.entries(SRC).map(([k, p]) => new Promise((res) => { const im = new Image(); im.onload = () => { IMG[k] = im; res(); }; im.onerror = () => { console.error('falta imagen ' + p); res(); }; im.src = R0 + encodeURI(p); })))
  .then(() => { CUT.balsa = keyBlack(IMG.oroBalsa); CUT.tunjo = keyBlack(IMG.oroTunjo); CUT.florero = keyBlack(IMG.florero, 22); ['coinCol', 'coinRep', 'coinA', 'coinB', 'coinC', 'coinD'].forEach((k) => { CUT[k] = circleCut(IMG[k]); }); });
const CUT = {};
/* quita el fondo negro de las fotos de piezas (deja el oro) */
function keyBlack(im, th = 16) { if (!im) return null; const [c, x] = off(im.width, im.height); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, c.height); for (let i = 0; i < d.data.length; i += 4) { const m = Math.max(d.data[i], d.data[i + 1], d.data[i + 2]); d.data[i + 3] = Math.round(255 * cl((m - th) / 38)); } x.putImageData(d, 0, 0); return c; }
/* recorta la moneda en círculo (las fotos tienen fondo blanco o verde) */
function circleCut(im) { if (!im) return null; const s = Math.min(im.width, im.height); const [c, x] = off(s, s); x.beginPath(); x.arc(s / 2, s / 2, s * 0.47, 0, 7); x.clip(); x.drawImage(im, (s - im.width) / 2, (s - im.height) / 2); return c; }
function img(ctx, im, cx, cy, w, a = 1) { if (!im) return; const h = (w * im.height) / im.width; ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(im, cx - w / 2, cy - h / 2, w, h); ctx.restore(); return h; }
/* pintura enmarcada: sombra, marco dorado con molduras, paspartú y brillo */
function framed(ctx, im, cx, cy, w, o = {}) {
  if (!im) return; const h = (w * im.height) / im.width, fw = o.fw || Math.max(14, w * 0.06), m = o.mat || 0;
  ctx.save(); ctx.translate(cx, cy); if (o.rot) ctx.rotate(o.rot); if (o.sx || o.sy) ctx.scale(o.sx || 1, o.sy || 1); ctx.globalAlpha *= o.a == null ? 1 : o.a;
  ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14;
  const X = -w / 2 - m - fw, Y = -h / 2 - m - fw, FW = w + 2 * (m + fw), FH = h + 2 * (m + fw);
  const gold = ctx.createLinearGradient(X, Y, X + FW, Y + FH); const pal = o.wood ? ['#5a3418', '#8a5a30', '#3a2010'] : ['#f6d77a', '#b8862a', '#7a5214'];
  gold.addColorStop(0, pal[0]); gold.addColorStop(0.5, pal[1]); gold.addColorStop(1, pal[2]); ctx.fillStyle = gold; ctx.fillRect(X, Y, FW, FH); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(255,240,200,.45)'; ctx.lineWidth = 2; ctx.strokeRect(X + fw * 0.25, Y + fw * 0.25, FW - fw * 0.5, FH - fw * 0.5); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.strokeRect(X + fw * 0.7, Y + fw * 0.7, FW - fw * 1.4, FH - fw * 1.4);
  if (m) { ctx.fillStyle = '#efe8d8'; ctx.fillRect(-w / 2 - m, -h / 2 - m, w + 2 * m, h + 2 * m); }
  ctx.filter = o.filter || 'none'; ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.filter = 'none';
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-w / 2, -h / 2, w, 4); ctx.fillRect(-w / 2, -h / 2, 4, h);
  const sh = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); sh.addColorStop(0, 'rgba(255,255,255,.10)'); sh.addColorStop(0.45, 'rgba(255,255,255,0)'); ctx.fillStyle = sh; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.restore(); return h;
}
/* pedazos de una imagen (triángulos) para romperla */
function shards(seed, n = 7, m = 5) { const R = rng(seed), P = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) P.push([i / n + (i > 0 && i < n ? (R() - 0.5) * 0.08 : 0), j / m + (j > 0 && j < m ? (R() - 0.5) * 0.1 : 0)]); const T = []; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; T.push([P[a], P[b], P[d]], [P[a], P[d], P[c]]); } return T.map((tri) => ({ tri, cx: (tri[0][0] + tri[1][0] + tri[2][0]) / 3, cy: (tri[0][1] + tri[1][1] + tri[2][1]) / 3, vx: (R() - 0.5) * 2, vy: -R() * 1.2, r: (R() - 0.5) * 8 })); }
function drawShards(ctx, im, list, x0, y0, w, h, u, o = {}) {
  list.forEach((s) => { const px = x0 + s.cx * w, py = y0 + s.cy * h; ctx.save(); ctx.translate(px + s.vx * 520 * u, py + s.vy * 420 * u + 900 * u * u); ctx.rotate(s.r * u); ctx.beginPath(); s.tri.forEach((q, i) => { const X = x0 + q[0] * w - px, Y = y0 + q[1] * h - py; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.closePath(); ctx.save(); ctx.clip(); ctx.filter = o.filter || 'none'; ctx.drawImage(im, x0 - px, y0 - py, w, h); ctx.restore(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); });
}

/* ------------------------------ piezas dibujadas (más detalle) ------------------------------ */
function leafV(ctx, x, y, len, wid, ang, col, vein = true) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(len * 0.3, -wid, len * 0.75, -wid * 0.8, len, 0); ctx.bezierCurveTo(len * 0.75, wid * 0.8, len * 0.3, wid, 0, 0); ctx.fill(); if (vein) { ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len * 0.95, 0); for (let k = 1; k < 6; k++) { const px = (len * k) / 6; ctx.moveTo(px, 0); ctx.lineTo(px + len * 0.08, -wid * 0.55); ctx.moveTo(px, 0); ctx.lineTo(px + len * 0.08, wid * 0.55); } ctx.stroke(); } ctx.restore(); }
function palm(ctx, x, y, s, ang, col, R) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.strokeStyle = col; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(120 * s, -30 * s, 240 * s, 10 * s); ctx.stroke(); for (let i = 1; i < 16; i++) { const t = i / 16, px = 240 * s * t, py = -30 * s * 4 * t * (1 - t) + 10 * s * t * t; leafV(ctx, px, py, (70 - 30 * t) * s, 7 * s, -1.2 - R() * 0.2, col, false); leafV(ctx, px, py, (70 - 30 * t) * s, 7 * s, 1.2 + R() * 0.2, col, false); } ctx.restore(); }
function monstera(ctx, x, y, s, ang, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -80, 70, 90, 0, 0, 7); ctx.fill(); ctx.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(-46 + 4 * k, -140 + k * 36, 22, 6, -0.4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(46 - 4 * k, -140 + k * 36, 22, 6, 0.4, 0, 7); ctx.fill(); } ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(0, -165); ctx.stroke(); ctx.restore(); }
function jungle(ctx, seed, cols, dens = 1) {
  const R = rng(seed); const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, cols[0]); gr.addColorStop(1, cols[1]); ctx.fillStyle = gr; ctx.fillRect(-80, -80, W + 160, H + 160);
  for (let i = 0; i < 10; i++) { ctx.fillStyle = cols[4]; const x = R() * W; ctx.fillRect(x, -40, 14 + R() * 30, H + 80); }
  for (let i = 0; i < 18 * dens; i++) palm(ctx, R() * W, R() * H, 0.7 + R() * 0.8, -Math.PI / 2 + (R() - 0.5) * 2, cols[2 + (i % 2)], R);
  for (let i = 0; i < 14 * dens; i++) monstera(ctx, R() * W, H - R() * 220, 0.6 + R() * 0.7, (R() - 0.5) * 1.2, cols[2 + (i % 2)]);
}
function framingLeaves(ctx, seed, col1, col2) { const R = rng(seed); for (let i = 0; i < 14; i++) { const left = i % 2 === 0, x = left ? -40 + R() * 120 : W + 40 - R() * 120, y = R() * H; monstera(ctx, x, y + 120, 1.2 + R() * 0.6, left ? 0.6 + R() * 0.6 : -0.6 - R() * 0.6, i % 3 ? col1 : col2); } for (let i = 0; i < 6; i++) palm(ctx, R() < 0.5 ? -30 : W + 30, R() * H * 0.5, 1.4, R() < 0.5 ? 0.3 : Math.PI - 0.3, col2, R); }
function book(ctx, x, y, s, ang = 0, open = false, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(8, open ? 96 : 78, open ? 230 : 140, 18, 0, 0, 7); ctx.fill();
  if (!open) {
    ctx.fillStyle = '#efe2c2'; rr(ctx, -94, -60, 196, 132, 6); ctx.fill(); ctx.strokeStyle = 'rgba(120,90,50,.45)'; ctx.lineWidth = 1; for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.moveTo(-94, 64 + k * 0.9); ctx.lineTo(100, 64 + k * 0.9); ctx.stroke(); }
    const gr = ctx.createLinearGradient(-100, -72, 100, 66); gr.addColorStop(0, '#8a5430'); gr.addColorStop(0.5, '#6a3a1c'); gr.addColorStop(1, '#43240f'); ctx.fillStyle = gr; rr(ctx, -102, -72, 204, 136, 9); ctx.fill();
    const R = rng(5); for (let i = 0; i < 70; i++) { ctx.fillStyle = 'rgba(0,0,0,' + (0.05 + R() * 0.08) + ')'; ctx.beginPath(); ctx.arc(-100 + R() * 200, -70 + R() * 132, 1 + R() * 3, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#331a0a'; rr(ctx, -102, -72, 26, 136, 6); ctx.fill(); ctx.strokeStyle = 'rgba(255,220,160,.25)'; ctx.lineWidth = 2; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-100, -50 + k * 34); ctx.lineTo(-78, -50 + k * 34); ctx.stroke(); }
    ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(240,210,150,.55)'; ctx.lineWidth = 1.5; rr(ctx, -70, -62, 162, 116, 6); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = '#d9b24a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(11, -4, 30, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(11, -4, 21, 0, 7); ctx.stroke();
    ctx.fillStyle = '#d9b24a'; [0, 1, 2, 3].forEach((k) => { ctx.save(); ctx.translate(11, -4); ctx.rotate((k * Math.PI) / 2); ctx.beginPath(); ctx.moveTo(0, -36); ctx.lineTo(5, -4); ctx.lineTo(-5, -4); ctx.fill(); ctx.restore(); });
    [[-76, -72], [102, -72], [-76, 64], [102, 64]].forEach(([a, b]) => { ctx.fillStyle = '#b8902e'; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(a + (a < 0 ? 20 : -20), b); ctx.lineTo(a, b + (b < 0 ? 20 : -20)); ctx.fill(); });
    ctx.fillStyle = '#2a1408'; ctx.fillRect(80, -12, 30, 18); ctx.fillStyle = '#c9a23a'; rr(ctx, 96, -14, 12, 22, 2); ctx.fill(); ctx.fillStyle = '#2a1408'; ctx.fillRect(100, -8, 4, 10);
  } else {
    ctx.fillStyle = '#4a2410'; rr(ctx, -200, -96, 400, 186, 10); ctx.fill();
    [-1, 1].forEach((d) => { const gp = ctx.createLinearGradient(0, 0, d * 190, 0); gp.addColorStop(0, '#d8c8a0'); gp.addColorStop(0.15, '#f6ecd0'); gp.addColorStop(1, '#efe2c0'); ctx.fillStyle = gp; ctx.beginPath(); ctx.moveTo(0, -84); ctx.quadraticCurveTo(d * 100, -96, d * 188, -84); ctx.lineTo(d * 188, 78); ctx.quadraticCurveTo(d * 100, 68, 0, 80); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(90,60,30,.55)'; ctx.lineWidth = 2; for (let k = 0; k < 8; k++) { const yy = -56 + k * 17, w = 120 - (k % 3) * 18; ctx.beginPath(); ctx.moveTo(d * 26, yy); for (let q = 0; q <= 10; q++) ctx.lineTo(d * (26 + (w * q) / 10), yy + Math.sin(q * 1.7 + k) * 1.6); ctx.stroke(); } });
    ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(-5, -84, 10, 164);
  }
  ctx.restore();
}
function chest(ctx, x, y, s, openK) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, 78, 190, 24, 0, 0, 7); ctx.fill();
  if (openK > 0) glow(0, -30, 260, '255,220,130', 0.6 * openK, ctx);
  const body = ctx.createLinearGradient(0, -20, 0, 76); body.addColorStop(0, '#8a5228'); body.addColorStop(1, '#4a2810'); ctx.fillStyle = body; rr(ctx, -160, -20, 320, 96, 8); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 2; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-160, -20 + k * 24); ctx.lineTo(160, -20 + k * 24); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,220,170,.10)'; for (let k = 0; k < 20; k++) { ctx.beginPath(); const yy = -14 + (k % 4) * 24 + 6, x0 = -150 + ((k * 53) % 280); ctx.moveTo(x0, yy); ctx.quadraticCurveTo(x0 + 20, yy - 3, x0 + 44, yy); ctx.stroke(); }
  const iron = (bx, by, bw, bh) => { const gi = ctx.createLinearGradient(bx, 0, bx + bw, 0); gi.addColorStop(0, '#6a6a72'); gi.addColorStop(0.5, '#b0b0b8'); gi.addColorStop(1, '#5a5a62'); ctx.fillStyle = gi; ctx.fillRect(bx, by, bw, bh); ctx.fillStyle = '#3a3a42'; for (let k = 0; k < bh / 18; k++) { ctx.beginPath(); ctx.arc(bx + bw / 2, by + 8 + k * 18, 2.6, 0, 7); ctx.fill(); } };
  iron(-128, -20, 18, 96); iron(110, -20, 18, 96); ctx.fillStyle = '#9a9aa2'; ctx.fillRect(-160, -22, 320, 8); ctx.fillRect(-160, 70, 320, 6);
  const gp = ctx.createLinearGradient(-22, 0, 22, 0); gp.addColorStop(0, '#a8842a'); gp.addColorStop(0.5, '#f2d27a'); gp.addColorStop(1, '#8a6a1a'); ctx.fillStyle = gp; rr(ctx, -22, -4, 44, 46, 6); ctx.fill(); ctx.fillStyle = '#1a0e06'; ctx.beginPath(); ctx.arc(0, 12, 5, 0, 7); ctx.fill(); ctx.fillRect(-2.5, 14, 5, 12);
  ctx.save(); ctx.translate(0, -20); const sc = Math.cos(openK * 1.95); ctx.scale(1, sc);
  if (sc < 0) { ctx.fillStyle = '#3a1e0c'; ctx.beginPath(); ctx.moveTo(-160, 0); ctx.lineTo(-160, -44); ctx.quadraticCurveTo(0, -118, 160, -44); ctx.lineTo(160, 0); ctx.fill(); }
  else { const gl = ctx.createLinearGradient(0, -100, 0, 0); gl.addColorStop(0, '#a06a38'); gl.addColorStop(1, '#6a3a18'); ctx.fillStyle = gl; ctx.beginPath(); ctx.moveTo(-160, 0); ctx.lineTo(-160, -44); ctx.quadraticCurveTo(0, -118, 160, -44); ctx.lineTo(160, 0); ctx.closePath(); ctx.fill(); iron(-128, -78, 18, 78); iron(110, -78, 18, 78); ctx.fillStyle = '#9a9aa2'; ctx.fillRect(-160, -6, 320, 7); }
  ctx.restore(); ctx.restore();
}
function ship(ctx, x, y, s, kind, t) {
  const gal = kind === 'galeon';
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2.2 + (gal ? 1 : 0)) * 0.035); ctx.scale(s, s);
  // aparejo (detrás de las velas)
  ctx.strokeStyle = 'rgba(40,28,18,.85)'; ctx.lineWidth = 1.2; [[-50, 190], [40, 230], [110, 160]].forEach(([mx, mh]) => { for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(mx, -mh + 20); ctx.lineTo(mx + k * 16, -12); ctx.stroke(); } });
  ctx.beginPath(); ctx.moveTo(150, -30); ctx.lineTo(220, -70); ctx.lineTo(40, -230); ctx.moveTo(-50, -190); ctx.lineTo(40, -230); ctx.lineTo(110, -160); ctx.stroke();
  // casco
  const hc = gal ? ['#7a4a22', '#4a2a10'] : ['#3a2616', '#1e140c'];
  const gh = ctx.createLinearGradient(0, -40, 0, 60); gh.addColorStop(0, hc[0]); gh.addColorStop(1, hc[1]); ctx.fillStyle = gh;
  ctx.beginPath(); ctx.moveTo(-150, -46); ctx.lineTo(-96, -40); ctx.lineTo(-90, -16); ctx.lineTo(150, -20); ctx.quadraticCurveTo(160, 30, 70, 54); ctx.lineTo(-90, 54); ctx.quadraticCurveTo(-140, 30, -150, -46); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = gal ? '#c9a23a' : '#6a4a2a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-140, -6); ctx.lineTo(150, -10); ctx.stroke(); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-130, 22); ctx.quadraticCurveTo(10, 26, 140, 14); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 1; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(-136, 30 + k * 4); ctx.quadraticCurveTo(0, 36 + k * 4, 130, 22 + k * 4); ctx.stroke(); }
  for (let k = 0; k < 7; k++) { ctx.fillStyle = '#120a04'; ctx.fillRect(-70 + k * 30, 2, 12, 10); if (gal) { ctx.fillStyle = '#c9a23a'; ctx.fillRect(-71 + k * 30, 1, 14, 2); } }
  ctx.fillStyle = gal ? '#8a5228' : '#2a1a10'; ctx.fillRect(-150, -80, 62, 40); for (let k = 0; k < 3; k++) { ctx.fillStyle = '#ffd27a'; ctx.fillRect(-142 + k * 18, -70, 10, 14); } glow(-118, -62, 50, '255,200,110', 0.35, ctx);
  ctx.fillStyle = '#c9a23a'; ctx.beginPath(); ctx.arc(-152, -86, 4, 0, 7); ctx.fill();
  ctx.strokeStyle = hc[0]; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(140, -22); ctx.lineTo(230, -74); ctx.stroke();
  // mástiles y velas
  [[-50, 190, 74], [40, 230, 86], [110, 160, 62]].forEach(([mx, mh, sw], k) => {
    ctx.fillStyle = '#3a2614'; ctx.fillRect(mx - 3.5, -mh, 7, mh); ctx.fillStyle = '#2a1a0c'; ctx.fillRect(mx - sw / 2 - 6, -mh + 22, sw + 12, 4); ctx.fillRect(mx - sw / 2, -mh * 0.52, sw, 4);
    [[-mh + 26, mh * 0.42, sw * 0.82], [-mh * 0.5 + 4, mh * 0.42, sw]].forEach(([sy, sh, ww], q) => {
      const bul = 10 + Math.sin(t * 2.6 + k + q) * 3, sc = ctx.createLinearGradient(mx - ww / 2, 0, mx + ww / 2, 0); sc.addColorStop(0, gal ? '#d8ccb0' : '#7a7262'); sc.addColorStop(0.55, gal ? '#f6efdc' : '#a8a088'); sc.addColorStop(1, gal ? '#c8bc9c' : '#5e5848');
      ctx.fillStyle = sc; ctx.beginPath(); ctx.moveTo(mx - ww / 2, sy); ctx.quadraticCurveTo(mx, sy + 8, mx + ww / 2, sy); ctx.quadraticCurveTo(mx + ww / 2 + bul, sy + sh / 2, mx + ww / 2 - 4, sy + sh); ctx.quadraticCurveTo(mx, sy + sh + bul * 0.6, mx - ww / 2 + 4, sy + sh); ctx.quadraticCurveTo(mx - ww / 2 - bul * 0.4, sy + sh / 2, mx - ww / 2, sy); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = 1; for (let z = 1; z < 4; z++) { ctx.beginPath(); ctx.moveTo(mx - ww / 2 + (ww * z) / 4, sy + 2); ctx.lineTo(mx - ww / 2 + (ww * z) / 4 + 2, sy + sh); ctx.stroke(); }
      if (!gal) { const Rp = rng(k * 7 + q + 1); for (let z = 0; z < 3; z++) { ctx.fillStyle = z % 2 ? 'rgba(60,50,36,.55)' : 'rgba(190,180,150,.35)'; ctx.fillRect(mx - ww / 2 + 6 + Rp() * (ww - 24), sy + 6 + Rp() * (sh - 22), 10 + Rp() * 12, 8 + Rp() * 10); } ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.moveTo(mx + ww / 2 - 4, sy + sh); ctx.lineTo(mx + ww / 2 - 14, sy + sh - 12); ctx.lineTo(mx + ww / 2 - 22, sy + sh); ctx.fill(); }
      if (gal) { ctx.strokeStyle = '#a8261e'; ctx.lineWidth = 5; ctx.lineCap = 'round'; const a1 = [mx - ww * 0.32, sy + sh * 0.18], b1 = [mx + ww * 0.32, sy + sh * 0.84]; ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(b1[0], b1[1]); ctx.moveTo(b1[0], a1[1]); ctx.lineTo(a1[0], b1[1]); ctx.stroke(); for (let z = 0; z < 5; z++) { const u = z / 4; ctx.fillStyle = '#a8261e'; ctx.beginPath(); ctx.arc(lerp(a1[0], b1[0], u), lerp(a1[1], b1[1], u), 4, 0, 7); ctx.fill(); } }
    });
    ctx.fillStyle = '#2a1a0c'; ctx.fillRect(mx - 9, -mh * 0.72, 18, 6);
  });
  const fx = 40, fy = -232, wv = Math.sin(t * 7) * 5;
  ctx.fillStyle = gal ? '#f2d24a' : '#0c0c0c'; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.quadraticCurveTo(fx + 30, fy + 4 + wv, fx + 62, fy + 2); ctx.lineTo(fx + 62, fy + 30); ctx.quadraticCurveTo(fx + 30, fy + 32 + wv, fx, fy + 28); ctx.fill();
  if (gal) { ctx.strokeStyle = '#b0302a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(fx + 8, fy + 6); ctx.lineTo(fx + 54, fy + 24); ctx.moveTo(fx + 54, fy + 6); ctx.lineTo(fx + 8, fy + 24); ctx.stroke(); }
  else { ctx.fillStyle = '#f2f2f2'; ctx.beginPath(); ctx.arc(fx + 30, fy + 12, 7, 0, 7); ctx.fill(); ctx.fillRect(fx + 26, fy + 17, 8, 5); ctx.strokeStyle = '#f2f2f2'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(fx + 18, fy + 6); ctx.lineTo(fx + 42, fy + 24); ctx.moveTo(fx + 42, fy + 6); ctx.lineTo(fx + 18, fy + 24); ctx.stroke(); ctx.fillStyle = '#c0392b'; ctx.fillRect(fx + 21, fy + 9, 18, 3); }
  ctx.restore();
}
function waves(ctx, y0, t, col, foam, amp = 10, speed = 60, k = 0) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 16) ctx.lineTo(x, y0 + Math.sin(x * 0.012 + t * 1.6 + k) * amp + Math.sin(x * 0.031 - t * 2.3) * amp * 0.4); ctx.lineTo(W, H); ctx.fill();
  ctx.strokeStyle = foam; ctx.lineWidth = 2; ctx.beginPath(); for (let x = 0; x <= W; x += 16) { const y = y0 + Math.sin(x * 0.012 + t * 1.6 + k) * amp + Math.sin(x * 0.031 - t * 2.3) * amp * 0.4; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
}
function bricks(ctx, x0, y0, w, h, seed) { const R = rng(seed); ctx.fillStyle = '#5a3a2a'; ctx.fillRect(x0, y0, w, h); for (let y = y0; y < y0 + h; y += 30) for (let x = x0 - ((Math.round((y - y0) / 30)) % 2) * 40; x < x0 + w; x += 80) { const v = R(); ctx.fillStyle = 'rgb(' + Math.round(150 + v * 40) + ',' + Math.round(70 + v * 22) + ',' + Math.round(48 + v * 14) + ')'; ctx.fillRect(x + 3, y + 3, 74, 24); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(x + 3, y + 3, 74, 3); ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(x + 3, y + 24, 74, 3); } }
function stamp(ctx, x, y, s, a, txt) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.12); ctx.scale(s, s); ctx.globalAlpha = a; ctx.strokeStyle = '#d02a2a'; ctx.lineWidth = 10; rr(ctx, -230, -64, 460, 128, 14); ctx.stroke(); ctx.lineWidth = 3; rr(ctx, -214, -50, 428, 100, 8); ctx.stroke(); ctx.fillStyle = '#d02a2a'; ctx.font = '400 92px Anton'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.globalCompositeOperation = 'destination-out'; const R = rng(3); for (let i = 0; i < 160; i++) { ctx.beginPath(); ctx.arc(-230 + R() * 460, -64 + R() * 128, R() * 3, 0, 7); ctx.fill(); } ctx.restore(); }
function iso(ctx, x, y, s, top, left, right) { ctx.fillStyle = top; ctx.beginPath(); ctx.moveTo(x, y - s * 0.5); ctx.lineTo(x + s, y); ctx.lineTo(x, y + s * 0.5); ctx.lineTo(x - s, y); ctx.fill(); ctx.fillStyle = left; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x, y + s * 0.5); ctx.lineTo(x, y + s * 1.5); ctx.lineTo(x - s, y + s); ctx.fill(); ctx.fillStyle = right; ctx.beginPath(); ctx.moveTo(x + s, y); ctx.lineTo(x, y + s * 0.5); ctx.lineTo(x, y + s * 1.5); ctx.lineTo(x + s, y + s); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x, y + s * 0.5); ctx.lineTo(x + s, y); ctx.moveTo(x, y + s * 0.5); ctx.lineTo(x, y + s * 1.5); ctx.stroke(); }
function stanchion(ctx, x, y) { const gb = ctx.createLinearGradient(x - 8, 0, x + 8, 0); gb.addColorStop(0, '#8a6a1a'); gb.addColorStop(0.5, '#f2d27a'); gb.addColorStop(1, '#7a5a14'); ctx.fillStyle = gb; ctx.fillRect(x - 6, y - 150, 12, 150); ctx.beginPath(); ctx.arc(x, y - 156, 14, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y, 34, 9, 0, 0, 7); ctx.fill(); }
function sign(ctx, s, x, y, a, t) { ctx.save(); ctx.translate(x, y + Math.sin(t * 3 + x) * 4); ctx.rotate(a + Math.sin(t * 2.5 + x) * 0.03); ctx.strokeStyle = '#555'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-120, -42); ctx.lineTo(0, -110); ctx.lineTo(120, -42); ctx.stroke(); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8; ctx.fillStyle = '#f4f4f0'; ctx.fillRect(-200, -42, 400, 84); ctx.shadowColor = 'transparent'; ctx.strokeStyle = '#0a0a0a'; ctx.lineWidth = 4; ctx.strokeRect(-190, -32, 380, 64); ctx.fillStyle = '#0a0a0a'; ctx.font = '700 30px Courier'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 2); ctx.restore(); }
function parchment(ctx, seed) {
  const gr = ctx.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, 820); gr.addColorStop(0, '#f6e8c0'); gr.addColorStop(0.7, '#e2c88e'); gr.addColorStop(1, '#a07a40'); ctx.fillStyle = gr; ctx.fillRect(-60, -60, W + 120, H + 120);
  const R = rng(seed); for (let i = 0; i < 26; i++) { const x = R() * W, y = R() * H, r = 30 + R() * 120; const s = ctx.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, 'rgba(150,110,50,' + (0.05 + R() * 0.07) + ')'); s.addColorStop(1, 'rgba(150,110,50,0)'); ctx.fillStyle = s; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
  ctx.strokeStyle = 'rgba(110,80,40,.25)'; ctx.lineWidth = 1; for (let i = 0; i < 40; i++) { ctx.beginPath(); const x = R() * W, y = R() * H; ctx.moveTo(x, y); ctx.lineTo(x + (R() - 0.5) * 80, y + (R() - 0.5) * 30); ctx.stroke(); }
  ctx.save(); ctx.translate(1130, 150); ctx.strokeStyle = 'rgba(90,60,30,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 60, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 48, 0, 7); ctx.stroke(); ctx.fillStyle = 'rgba(120,40,30,.55)'; for (let k = 0; k < 8; k++) { ctx.save(); ctx.rotate((k * Math.PI) / 4); ctx.beginPath(); ctx.moveTo(0, -(k % 2 ? 40 : 70)); ctx.lineTo(7, 0); ctx.lineTo(-7, 0); ctx.fill(); ctx.restore(); } ctx.fillStyle = 'rgba(60,40,20,.7)'; ctx.font = '700 20px Cardo'; ctx.textAlign = 'center'; ctx.fillText('N', 0, -76); ctx.restore();
}
function medallion(ctx, im, x, y, r, on, col) { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.arc(x + 3, y + 5, r + 6, 0, 7); ctx.fill(); ctx.fillStyle = on ? col : '#b8a070'; ctx.beginPath(); ctx.arc(x, y, r + 6, 0, 7); ctx.fill(); ctx.strokeStyle = '#3b2a14'; ctx.lineWidth = 3; ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip(); if (im) { const s = Math.max((2 * r) / im.width, (2 * r) / im.height); ctx.filter = on ? 'none' : 'grayscale(1) sepia(.6) brightness(.8)'; ctx.drawImage(im, x - (im.width * s) / 2, y - (im.height * s) / 2, im.width * s, im.height * s); ctx.filter = 'none'; } else { ctx.fillStyle = '#ccc'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); } ctx.restore(); }

/* ------------------------------ escenas ------------------------------ */
const S = {};
/* INTRO: bucle de selva de noche con la bitácora medio enterrada (sin texto) */
S.intro = { dur: 10, setup() {
  this.bg = blurred((x) => jungle(x, 3, ['#020a06', '#061810', '#0b2616', '#0f2e1a', 'rgba(0,0,0,.4)']), 9);
  this.fg = blurred((x) => framingLeaves(x, 8, '#020904', '#041208'), 7);
}, draw(t, f) {
  const P = (k) => Math.sin((t / this.dur) * Math.PI * 2 * k);
  g.drawImage(this.bg, P(1) * 10 - 10, P(1) * 4 - 10, W + 20, H + 20);
  glow(W / 2, H * 0.6, 420, '255,200,110', 0.12 + 0.04 * P(2));
  const mg = g.createRadialGradient(W / 2, H * 0.74, 20, W / 2, H * 0.74, 360); mg.addColorStop(0, '#2a1c10'); mg.addColorStop(1, 'rgba(10,8,4,0)'); g.fillStyle = mg; g.beginPath(); g.ellipse(W / 2, H * 0.75, 380, 100, 0, 0, 7); g.fill();
  g.strokeStyle = '#21140a'; g.lineCap = 'round'; [[-1, 0.2, 18], [1, -0.1, 16], [-1, -0.35, 12], [1, 0.4, 14], [-1, 0.6, 9]].forEach(([d, c, lw], k) => { g.lineWidth = lw; g.beginPath(); g.moveTo(W / 2 + d * 30, H * 0.74); g.bezierCurveTo(W / 2 + d * 160, H * (0.7 + c * 0.1), W / 2 + d * 260, H * (0.8 + c * 0.05), W / 2 + d * (360 + k * 20), H * (0.76 + c * 0.08)); g.stroke(); g.strokeStyle = 'rgba(80,120,60,.35)'; g.lineWidth = lw * 0.3; g.stroke(); g.strokeStyle = '#21140a'; });
  book(g, W / 2, H * 0.62, 1.1, -0.08);
  const R2 = rng(31); for (let i = 0; i < 9; i++) { const sd = i % 2 ? 1 : -1; leafV(g, W / 2 + sd * (130 + R2() * 90), H * 0.74 + R2() * 20, 90 + R2() * 60, 18, sd > 0 ? -0.5 - R2() * 0.7 : -2.6 + R2() * 0.7, i % 3 ? '#15341c' : '#1d4626'); }
  g.fillStyle = 'rgba(60,110,50,.8)'; for (let i = 0; i < 26; i++) { const x = W / 2 - 110 + R2() * 220, y = H * 0.62 + 64 + R2() * 10; g.beginPath(); g.ellipse(x, y, 6 + R2() * 6, 3, 0, 0, 7); g.fill(); }
  glow(W / 2 + 10, H * 0.6, 140, '255,214,130', 0.2 + 0.08 * P(2));
  for (let k = 0; k < 3; k++) { const y = H * (0.5 + k * 0.17); g.fillStyle = 'rgba(170,210,190,' + (0.05 + 0.02 * k) + ')'; g.beginPath(); g.ellipse((((t / this.dur) * (W + 600) + k * 420) % (W + 600)) - 300, y, 440, 42, 0, 0, 7); g.fill(); }
  g.drawImage(this.fg, 0, 0);
  const R = rng(5); for (let i = 0; i < 30; i++) { const ph = R() * 6.28, sp = 1 + Math.floor(R() * 2), x = R() * W + Math.sin((t / this.dur) * 6.2832 * sp + ph) * 30, y = R() * H * 0.8 + 60 + Math.cos((t / this.dur) * 6.2832 * sp + ph) * 20, a = 0.4 + 0.6 * Math.abs(Math.sin((t / this.dur) * 6.2832 * 2 + ph)); glow(x, y, 10, '220,255,140', a * 0.6); g.fillStyle = 'rgba(240,255,190,' + a + ')'; g.fillRect(x - 1.5, y - 1.5, 3, 3); }
  [[180, 260, 1.5], [1090, 210, 3.5], [1010, 470, 6.6], [260, 520, 8.2]].forEach(([x, y, ph]) => { const u = (t - ph + this.dur) % this.dur, o = u < 1.6 ? Math.sin((u / 1.6) * Math.PI) : 0, bl = u > 0.7 && u < 0.8 ? 0.1 : 1; if (o > 0) [-14, 14].forEach((dx) => { glow(x + dx, y, 16, '200,255,60', o * 0.5); g.fillStyle = 'rgba(230,255,120,' + o + ')'; g.beginPath(); g.ellipse(x + dx, y, 7, 4 * bl, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(20,30,0,' + o + ')'; g.beginPath(); g.ellipse(x + dx, y, 1.6, 3 * bl, 0, 0, 7); g.fill(); }); });
  vignette(0.75); grain(f);
} };
/* FINAL: la selva se abre con luz dorada sobre el cofre abierto (sin texto) */
S.final = { dur: 10, setup() {
  this.bg = blurred((x) => jungle(x, 11, ['#0a2614', '#164a26', '#1d5a2e', '#246a36', 'rgba(0,0,0,.25)']), 9);
  this.fg = blurred((x) => framingLeaves(x, 12, '#0a2412', '#103018'), 7);
}, draw(t, f) {
  const P = (k) => Math.sin((t / this.dur) * Math.PI * 2 * k);
  g.drawImage(this.bg, -10, -10, W + 20, H + 20);
  g.save(); g.globalCompositeOperation = 'lighter'; for (let k = 0; k < 7; k++) { const x = 200 + k * 150 + P(1) * 20, gr = g.createLinearGradient(x, 0, x + 120, H); gr.addColorStop(0, 'rgba(255,225,140,' + (0.16 + 0.05 * Math.sin((t / this.dur) * 6.2832 + k)) + ')'); gr.addColorStop(1, 'rgba(255,225,140,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x, -20); g.lineTo(x + 50, -20); g.lineTo(x + 260, H); g.lineTo(x + 140, H); g.fill(); } g.restore();
  glow(W / 2, H * 0.64, 440, '255,220,120', 0.3 + 0.05 * P(2));
  chest(g, W / 2, H * 0.74, 1.15, 1);
  book(g, W / 2, H * 0.47 + P(1) * 6, 0.62, 0, true);
  g.drawImage(this.fg, 0, 0);
  const R = rng(4); for (let i = 0; i < 40; i++) { const ph = R(), x = R() * W, y = H - ((t / this.dur + ph) % 1) * (H + 40), s = 2 + R() * 3; glow(x + Math.sin(t * 2 + i) * 10, y, s * 4, '255,220,120', 0.35); g.fillStyle = '#fff2c0'; g.fillRect(x + Math.sin(t * 2 + i) * 10, y, s, s); }
  vignette(0.6); grain(f);
} };
/* 1 · Nacional → Oro: persecución del galeón, el oro se hunde y aparece la balsa muisca en la vitrina del Museo del Oro */
S['nacional-oro'] = { dur: 6.2, label: 'Capítulo 2 · Museo del Oro', text: 'El oro no se perdió. Se lo llevaron.', setup() {
  this.sky = blurred((x) => { const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#060c22'); gr.addColorStop(0.62, '#22406a'); gr.addColorStop(1, '#0a1a34'); x.fillStyle = gr; x.fillRect(-80, -80, W + 160, H + 160); glow(960, 150, 220, '230,240,255', 0.7, x); x.fillStyle = '#f4f6ff'; x.beginPath(); x.arc(960, 150, 46, 0, 7); x.fill(); const R = rng(4); for (let i = 0; i < 9; i++) { x.fillStyle = 'rgba(40,60,100,.6)'; x.beginPath(); x.ellipse(R() * W, 80 + R() * 220, 160 + R() * 160, 26 + R() * 20, 0, 0, 7); x.fill(); } for (let i = 0; i < 60; i++) { x.fillStyle = 'rgba(255,255,255,' + R() * 0.8 + ')'; x.fillRect(R() * W, R() * 260, 2, 2); } x.fillStyle = 'rgba(200,220,255,.25)'; for (let i = 0; i < 30; i++) x.fillRect(900 + (R() - 0.5) * 160, 450 + i * 9, 40 + R() * 80, 2); }, 6);
  this.vault = blurred((x) => { x.fillStyle = '#050403'; x.fillRect(-80, -80, W + 160, H + 160); [['oro15', 160, 300, 220], ['oro22', 1100, 280, 260], ['oro43', 300, 560, 180], ['oro16', 1000, 580, 170], ['oro13', 620, 200, 170]].forEach(([k, X, Y, w]) => { glow(X, Y, w, '255,190,90', 0.18, x); img(x, IMG[k], X, Y, w, 0.85); }); }, 12);
  this.gold = ['oro07', 'oro13', 'oro16', 'oro22'].map((k) => keyBlack(IMG[k]));
}, draw(t, f) {
  const dive = seg(t, 2.3, 3.2), up = seg(t, 3.2, 4.0);
  if (t < 3.2) {
    const k = E.io(seg(t, 0, 2.5)), pan = k * 60;
    g.drawImage(this.sky, -pan, 0, W + 60, H);
    waves(g, 470, t, '#14305a', 'rgba(150,190,240,.25)', 6, 40, 1);
    ship(g, lerp(820, 960, k) - pan * 0.3, 452 + dive * 30, 0.95, 'galeon', t);
    for (let i = 0; i < 4; i++) glow(lerp(820, 960, k) - pan * 0.3 - 40 + i * 30, 430, 26, '255,210,90', 0.4 + 0.2 * Math.sin(t * 5 + i));
    ship(g, lerp(-300, 380, k) + dive * 200, 492 + dive * 60, 1.08, 'pirata', t + 1);
    waves(g, 520, t, '#0e2448', 'rgba(180,210,255,.45)', 10, 60, 2); for (let i = 0; i < 14; i++) { const R3 = rng(i + 40), w = 30 + R3() * 90; g.fillStyle = 'rgba(210,225,255,' + (0.12 + 0.1 * Math.sin(t * 3 + i)) + ')'; g.fillRect(960 - pan - w / 2 + (R3() - 0.5) * 140, 540 + i * 12, w, 2); } waves(g, 600, t * 1.2, '#0a1a38', 'rgba(200,225,255,.5)', 14, 80, 3);
    if (dive > 0) { g.fillStyle = 'rgba(6,30,64,' + E.i(dive) + ')'; g.fillRect(0, 0, W, H); const R = rng(7); for (let i = 0; i < 40; i++) { const bx = R() * W, by = H - ((t * 0.6 + R()) % 1) * H; g.strokeStyle = 'rgba(200,230,255,' + 0.5 * dive + ')'; g.lineWidth = 1.5; g.beginPath(); g.arc(bx, by, 2 + R() * 6, 0, 7); g.stroke(); } this.gold.forEach((im, i) => { const R2 = rng(i + 3); const x = 300 + i * 220 + R2() * 60, y = lerp(-120, H + 120, seg(t, 2.6 + i * 0.08, 3.4)); g.save(); g.translate(x, y); g.rotate(t * (1 + i * 0.3)); glow(0, 0, 90, '255,200,90', 0.35); if (im) img(g, im, 0, 0, 130); g.restore(); }); }
  } else {
    g.fillStyle = '#061e40'; g.fillRect(0, 0, W, H); g.globalAlpha = E.o(up); g.drawImage(this.vault, 0, 0); g.globalAlpha = 1;
    const k = E.back(seg(t, 3.3, 4.3));
    g.save(); g.globalCompositeOperation = 'lighter'; const cone = g.createLinearGradient(0, 0, 0, H); cone.addColorStop(0, 'rgba(255,230,170,.32)'); cone.addColorStop(1, 'rgba(255,230,170,0)'); g.fillStyle = cone; g.globalAlpha = up; g.beginPath(); g.moveTo(W / 2 - 50, -10); g.lineTo(W / 2 + 50, -10); g.lineTo(W / 2 + 330, H); g.lineTo(W / 2 - 330, H); g.fill(); g.restore();
    const pg = g.createLinearGradient(0, 540, 0, H); pg.addColorStop(0, '#2a2420'); pg.addColorStop(1, '#0a0806'); g.fillStyle = pg; g.fillRect(W / 2 - 300, 560, 600, 200); g.fillStyle = 'rgba(255,230,170,.25)'; g.fillRect(W / 2 - 300, 560, 600, 3);
    glow(W / 2, 470, 340, '255,200,100', 0.45 * k);
    if (CUT.balsa) { g.save(); g.translate(W / 2, 450 + (1 - k) * 60); g.scale(k, k); img(g, CUT.balsa, 0, 0, 560); g.restore(); }
    g.save(); g.strokeStyle = 'rgba(220,235,255,.18)'; g.lineWidth = 2; g.strokeRect(W / 2 - 320, 200, 640, 362); g.fillStyle = 'rgba(220,235,255,.05)'; g.fillRect(W / 2 - 320, 200, 640, 362); g.beginPath(); g.moveTo(W / 2 - 300, 210); g.lineTo(W / 2 - 180, 210); g.lineTo(W / 2 - 300, 400); g.closePath(); g.fillStyle = 'rgba(255,255,255,.06)'; g.fill(); g.restore();
    label('Balsa muisca · la ofrenda que dio origen a la leyenda de El Dorado', 640, seg(t, 4.3, 4.8), 24);
  }
  vignette(0.55); caption(t, this.dur, this.label, this.text, 0.8); grain(f); fades(t, this.dur);
} };
/* 2 · Oro → Independencia: el tunjo se funde, sale una moneda colonial que rueda por Santafé y rompe el florero */
S['oro-florero'] = { dur: 6.8, label: 'Capítulo 3 · Museo de la Independencia', text: 'Un florero roto bastó para que el pueblo hablara.', setup() {
  this.forge = blurred((x) => { x.fillStyle = '#140904'; x.fillRect(-80, -80, W + 160, H + 160); glow(W / 2, H * 0.75, 560, '255,110,30', 0.55, x); const R = rng(2); for (let i = 0; i < 9; i++) { x.fillStyle = 'rgba(50,26,12,.95)'; x.fillRect(i * 150 - 40, 40 + R() * 60, 110, 520); } for (let i = 0; i < 6; i++) { x.fillStyle = '#3a3a40'; x.fillRect(100 + i * 200, 520, 60, 40); } }, 12);
  this.street = blurred((x) => { const im = IMG.plaza; if (im) { const s = Math.max((W + 160) / im.width, (H + 160) / im.height); x.drawImage(im, -80, -80, im.width * s, im.height * s); } x.fillStyle = 'rgba(20,12,6,.25)'; x.fillRect(-80, -80, W + 160, H + 160); }, 8);
  this.shardsF = shards(11, 6, 4);
}, draw(t, f) {
  const melt = seg(t, 0.5, 1.8), pour = seg(t, 1.8, 2.6), roll = seg(t, 2.9, 4.4), hit = 4.4, brk = seg(t, hit, hit + 1.1);
  if (t < 2.9) {
    g.drawImage(this.forge, 0, 0);
    const cy = H * 0.66;
    glow(W / 2, cy, 260, '255,140,40', 0.7);
    const cr = g.createLinearGradient(W / 2 - 170, 0, W / 2 + 170, 0); cr.addColorStop(0, '#2a2a30'); cr.addColorStop(0.5, '#5a5a62'); cr.addColorStop(1, '#202026'); g.fillStyle = cr; g.beginPath(); g.moveTo(W / 2 - 170, cy); g.lineTo(W / 2 + 170, cy); g.quadraticCurveTo(W / 2 + 150, cy + 150, W / 2, cy + 160); g.quadraticCurveTo(W / 2 - 150, cy + 150, W / 2 - 170, cy); g.fill();
    g.strokeStyle = '#7a7a84'; g.lineWidth = 6; g.beginPath(); g.ellipse(W / 2, cy, 170, 26, 0, 0, 7); g.stroke();
    const lg = g.createRadialGradient(W / 2, cy, 10, W / 2, cy, 170); lg.addColorStop(0, '#fffbd0'); lg.addColorStop(0.5, '#ffc040'); lg.addColorStop(1, '#e05a10'); g.fillStyle = lg; g.beginPath(); g.ellipse(W / 2, cy, 164, 22, 0, 0, 7); g.fill();
    const R = rng(Math.floor(t * 8)); for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(255,255,220,.6)'; g.beginPath(); g.ellipse(W / 2 + (R() - 0.5) * 260, cy + (R() - 0.5) * 20, 6 + R() * 8, 2 + R() * 2, 0, 0, 7); g.fill(); }
    if (melt < 1 && CUT.tunjo) { const y = lerp(H * 0.08, cy + 120, E.io(seg(t, 0, 1.8))), h = (300 * CUT.tunjo.height) / CUT.tunjo.width; g.save(); g.beginPath(); g.rect(0, 0, W, cy + 4); g.clip(); glow(W / 2, y - h / 2, 200, '255,200,90', 0.35); img(g, CUT.tunjo, W / 2, y - h / 2, 300); g.restore(); }
    for (let i = 0; i < 24; i++) { const R2 = rng(i + 50), u = (t * (0.6 + R2()) + R2()) % 1; g.fillStyle = 'rgba(255,' + Math.round(160 + R2() * 90) + ',60,' + (1 - u) + ')'; g.fillRect(W / 2 + (R2() - 0.5) * 300 + Math.sin(u * 9 + i) * 20, cy - u * 360, 3, 3); }
    if (pour > 0) { g.save(); g.translate(W / 2 + 260, H * 0.3); g.rotate(-0.5 * E.o(pour)); g.fillStyle = '#3a3a42'; g.beginPath(); g.arc(0, 0, 60, 0, Math.PI); g.fill(); g.fillStyle = '#5a5a62'; g.fillRect(40, -6, 220, 12); g.restore(); const cc = CUT.coinCol, k = E.back(seg(t, 2.2, 2.9)); glow(W / 2 + 120, H * 0.42, 200, '255,200,90', 0.5 * k); if (cc) { g.save(); g.translate(W / 2 + 120, H * 0.42); g.scale(k, k); img(g, cc, 0, 0, 230); g.restore(); } label('Moneda de oro colonial · Carlos IV, 1789', H * 0.42 + 170, seg(t, 2.5, 2.8), 24); }
  } else {
    const k = E.io(roll); g.drawImage(this.street, -k * 50, 0, W + 50, H);
    const ty = 470, tg = g.createLinearGradient(0, ty, 0, ty + 34); tg.addColorStop(0, '#7a4a22'); tg.addColorStop(1, '#4a2a10'); g.fillStyle = tg; g.fillRect(560, ty, 640, 30); g.fillStyle = '#3a2010'; g.fillRect(600, ty + 30, 26, 220); g.fillRect(1140, ty + 30, 26, 220); g.fillStyle = 'rgba(255,230,190,.15)'; g.fillRect(560, ty, 640, 3);
    const fx = 930, fw = 400, fh = (fw * (CUT.florero ? CUT.florero.height / CUT.florero.width : 0.66)), fy = ty - fh / 2 + 18;
    if (t < hit) { glow(fx, fy, 260, '255,240,210', 0.25); if (CUT.florero) img(g, CUT.florero, fx, fy, fw); }
    else if (CUT.florero) { drawShards(g, CUT.florero, this.shardsF, fx - fw / 2, fy - fh / 2, fw, fh, E.o(brk) * 0.9); glow(fx, fy, 300, '255,255,240', 0.8 * (1 - seg(t, hit, hit + 0.35))); }
    if (t < hit + 0.05) { const cx = lerp(-80, fx - fw / 2 + 20, k), cy = t < 3.9 ? 640 - Math.abs(Math.sin(k * 10)) * 50 * (1 - k) : lerp(640, ty - 32, seg(t, 3.9, hit)), sq = 0.25 + 0.75 * Math.abs(Math.cos(t * 9)); if (CUT.coinCol) { g.save(); g.translate(cx, cy); g.rotate(k * 12); g.scale(sq, 1); img(g, CUT.coinCol, 0, 0, 70); g.restore(); } }
    if (t > hit + 0.6 && IMG.reyerta) { const a = E.o(seg(t, hit + 0.6, hit + 1.4)); g.save(); g.globalAlpha = a; framed(g, IMG.reyerta, W / 2, 370, 230, { mat: 10, fw: 16 }); g.restore(); label('20 de julio de 1810 · la reyerta del florero', 660, a, 26); }
  }
  const [sx, sy] = shakeAt(t, hit, 18); if (sx) { g.drawImage(cv, sx, sy); }
  vignette(0.55); caption(t, this.dur, this.label, this.text, 0.9); grain(f); fades(t, this.dur);
} };
/* 3 · Independencia → Casa de Moneda: un sello reacuña la moneda y desfilan billetes reales */
S['florero-moneda'] = { dur: 6.4, label: 'Capítulo 4 · Casa de Moneda', text: 'Una nación nace cuando decide qué rostros pone en su dinero.', setup() {
  this.desk = blurred((x) => { const im = IMG.acta; x.fillStyle = '#2a1a10'; x.fillRect(-80, -80, W + 160, H + 160); const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#5a3418'); gr.addColorStop(1, '#2a1608'); x.fillStyle = gr; x.fillRect(-80, -80, W + 160, H + 160); if (im) { x.save(); x.translate(330, 380); x.rotate(-0.12); x.drawImage(im, -170, -230, 340, 465); x.restore(); x.save(); x.translate(980, 360); x.rotate(0.09); x.drawImage(im, -150, -205, 300, 410); x.restore(); } glow(640, 200, 400, '255,210,140', 0.3, x); }, 8);
  this.vault = blurred((x) => { const gr = x.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, 820); gr.addColorStop(0, '#2a3440'); gr.addColorStop(1, '#06080c'); x.fillStyle = gr; x.fillRect(-80, -80, W + 160, H + 160); const R = rng(6), ks = ['coinA', 'coinB', 'coinC', 'coinD', 'coinRep', 'coinCol']; for (let i = 0; i < 34; i++) { const im = CUT[ks[i % ks.length]]; if (im) img(x, im, R() * W, R() * H, 60 + R() * 90, 0.9); } }, 10);
}, draw(t, f) {
  const st = seg(t, 0.4, 0.85);
  if (t < 2.1) {
    g.drawImage(this.desk, 0, 0); const cy = H * 0.6;
    g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(W / 2 + 10, cy + 128, 150, 20, 0, 0, 7); g.fill();
    const sw = t < 0.85 ? 0 : E.io(seg(t, 0.85, 1.25)); g.save(); g.translate(W / 2, cy); if (CUT.coinCol) img(g, CUT.coinCol, 0, 0, 250, 1 - sw); if (CUT.coinRep) img(g, CUT.coinRep, 0, 0, 250, sw); g.restore();
    if (t > 0.85 && t < 1.5) { const u = seg(t, 0.85, 1.5); g.strokeStyle = 'rgba(255,250,220,' + (1 - u) + ')'; g.lineWidth = 6; g.beginPath(); g.arc(W / 2, cy, 130 + u * 160, 0, 7); g.stroke(); glow(W / 2, cy, 260, '255,255,230', 0.7 * (1 - u)); }
    const y = lerp(-260, cy - 120, E.i(st)) - (t > 0.85 ? E.o(seg(t, 0.85, 1.5)) * 260 : 0);
    g.save(); g.translate(W / 2, y); const wd = g.createLinearGradient(-26, 0, 26, 0); wd.addColorStop(0, '#4a2810'); wd.addColorStop(0.5, '#8a5a30'); wd.addColorStop(1, '#3a2008'); g.fillStyle = wd; rr(g, -24, -230, 48, 150, 18); g.fill(); g.beginPath(); g.ellipse(0, -236, 34, 22, 0, 0, 7); g.fill(); g.fillStyle = '#c9a23a'; g.fillRect(-40, -82, 80, 18); const br = g.createLinearGradient(-90, 0, 90, 0); br.addColorStop(0, '#8a6a1a'); br.addColorStop(0.5, '#f2d27a'); br.addColorStop(1, '#7a5a14'); g.fillStyle = br; g.beginPath(); g.moveTo(-60, -64); g.lineTo(60, -64); g.lineTo(92, -6); g.lineTo(-92, -6); g.fill(); g.restore();
    label('8 reales · República de Colombia · 1820', cy + 175, seg(t, 1.0, 1.3), 26);
  } else {
    g.drawImage(this.vault, 0, 0);
    const B = [IMG.b1, IMG.b10k, IMG.b1k, IMG.b50k], names = ['1 peso oro · Bolívar y Santander', '10.000 pesos · Policarpa Salavarrieta', '1.000 pesos · Jorge Eliécer Gaitán', '50.000 pesos · Gabriel García Márquez'];
    const fl = seg(t, 2.2, 5.4), n = B.length, pos = E.io(fl) * (n - 1);
    for (let k = n - 1; k >= 0; k--) { const d = k - pos; if (d < -1.2 || d > 2.4) continue; const im = B[k]; if (!im) continue; const x = W / 2 + d * 300, sc = 1 - Math.min(1, Math.abs(d)) * 0.3, w = 680 * sc, h = (w * im.height) / im.width; g.save(); g.globalAlpha = cl(1 - Math.abs(d) * 0.55); g.translate(x, H * 0.58); g.rotate(d * 0.1); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 30; g.shadowOffsetY = 16; g.filter = Math.abs(d) > 0.35 ? 'blur(' + Math.round(Math.abs(d) * 5) + 'px)' : 'none'; g.drawImage(im, -w / 2, -h / 2, w, h); g.filter = 'none'; g.shadowColor = 'transparent'; const sh = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(0.5 + Math.sin(t * 2) * 0.2, 'rgba(255,255,255,.18)'); sh.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = sh; g.fillRect(-w / 2, -h / 2, w, h); g.restore(); }
    const ci = Math.round(pos); label(names[ci], H * 0.58 + 210, 1 - Math.abs(pos - ci) * 2.2, 24);
  }
  vignette(0.55); caption(t, this.dur, this.label, this.text, 1.6); grain(f); fades(t, this.dur);
} };
/* 4 · Casa de Moneda → Botero: el retrato del billete se "infla" en la Monalisa de Botero; luego la mandolina y Una familia */
S['moneda-botero'] = { dur: 6.8, label: 'Capítulo 5 · Museo Botero', text: '¿Y quién pinta a los que nunca salen en los billetes?', setup() {
  this.vault = blurred((x) => { const gr = x.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, 820); gr.addColorStop(0, '#3a2a4a'); gr.addColorStop(1, '#0a0812'); x.fillStyle = gr; x.fillRect(-80, -80, W + 160, H + 160); }, 6);
  this.wall = blurred((x) => { x.fillStyle = '#e8d8c0'; x.fillRect(-80, -80, W + 160, H + 160); x.fillStyle = '#c84a6a'; x.fillRect(-80, -80, W / 2 + 80, H + 160); x.fillStyle = '#4a5ab0'; x.fillRect(W / 2, -80, W / 2 + 80, H + 160); x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(-80, H - 120, W + 160, 200); }, 14);
  this.barrio = blurred((x) => { const sky = x.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#f6d7a8'); sky.addColorStop(1, '#f0b08a'); x.fillStyle = sky; x.fillRect(-80, -80, W + 160, H + 160); const cols = ['#e86a8a', '#5ab07a', '#f2c84a', '#4a8ad0', '#f08a3a', '#9a6ad0'], R = rng(7); for (let i = 0; i < 9; i++) { const X = i * 160 - 60, w = 160, h = 260 + R() * 140; x.fillStyle = cols[i % 6]; x.fillRect(X, H - 120 - h, w, h); x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(X + w - 14, H - 120 - h, 14, h); x.fillStyle = '#fff6e0'; x.fillRect(X + 24, H - 120 - h + 50, 40, 56); x.fillRect(X + 92, H - 120 - h + 50, 40, 56); x.fillStyle = '#6a3a1a'; x.fillRect(X + 56, H - 230, 50, 110); x.fillStyle = '#a0442a'; x.fillRect(X - 6, H - 128 - h, w + 12, 12); } x.fillStyle = '#c9a07a'; x.fillRect(-80, H - 120, W + 160, 200); }, 9);
}, draw(t, f) {
  if (t < 2.1) {
    g.drawImage(this.vault, 0, 0); const im = IMG.b50k, zk = E.io(seg(t, 0, 1.2)), z = 1 + zk * 2.3, w = 760;
    if (im) { const h = (w * im.height) / im.width, px = 0.25 * w, py = -0.04 * h; g.save(); g.translate(W / 2, H * 0.56); g.scale(z, z); g.translate(-px * zk, -py * zk); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 30; g.drawImage(im, -w / 2, -h / 2, w, h); g.restore(); }
    const ik = seg(t, 1.05, 1.9); if (ik > 0 && IMG.mona) { const k = E.back(ik), sx = 0.5 + 0.55 * k, sy = 0.5 + 0.5 * k; glow(W / 2, H * 0.56, 400, '255,230,190', 0.4 * ik); framed(g, IMG.mona, W / 2, H * 0.58, 330, { sx, sy, a: cl(ik * 2.2), fw: 20 }); }
  } else if (t < 4.2) {
    g.drawImage(this.wall, 0, 0); if (t < 2.4) { framed(g, IMG.mona, W / 2 - E.io(seg(t, 2.1, 2.4)) * 900, H * 0.58, 330, { fw: 20 }); }
    const k = E.back(seg(t, 2.2, 3.0)); if (IMG.mandolina) framed(g, IMG.mandolina, W / 2 + (1 - k) * 600, H * 0.56, 300, { fw: 18, mat: 8 });
    label('Mandolina sobre una silla, 1957: el agujero pequeño que lo infló todo', H - 64, seg(t, 2.8, 3.2), 24);
  } else {
    g.drawImage(this.barrio, 0, 0); if (t < 4.5) framed(g, IMG.mandolina, W / 2 - E.io(seg(t, 4.2, 4.5)) * 900, H * 0.56, 300, { fw: 18, mat: 8 });
    const k = E.back(seg(t, 4.3, 5.1)); if (IMG.familia) framed(g, IMG.familia, W / 2 + (1 - k) * 700, H * 0.58, 300, { fw: 20 });
    label('Una familia · Fernando Botero', H - 54, seg(t, 4.9, 5.3), 24);
  }
  vignette(0.5); caption(t, this.dur, this.label, this.text, 2.2); grain(f); fades(t, this.dur);
} };
/* 5 · Botero → MAMBO: la pintura se desinfla en formas geométricas que arman «Colombia» de Antonio Caro sobre el ladrillo */
S['botero-mambo'] = { dur: 6.2, label: 'Capítulo 6 · Museo de Arte Moderno', text: 'Mirar distinto también es un acto de rebeldía.', setup() {
  this.barrio = S['moneda-botero'].barrio || blurred((x) => { x.fillStyle = '#f0b08a'; x.fillRect(-80, -80, W + 160, H + 160); }, 9);
  this.bricks = blurred((x) => { bricks(x, -80, -80, W + 160, H + 160, 3); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(-80, -80, W + 160, H + 160); x.fillStyle = '#8a8a8a'; x.fillRect(-80, H - 110, W + 160, 200); }, 7);
}, draw(t, f) {
  const def = seg(t, 0.5, 1.6), geo = seg(t, 1.5, 3.0), wall = seg(t, 2.6, 3.4), rev = seg(t, 3.3, 4.1);
  g.drawImage(this.barrio, 0, 0); g.globalAlpha = E.io(wall); g.drawImage(this.bricks, 0, 0); g.globalAlpha = 1;
  if (def < 1 && IMG.familia) framed(g, IMG.familia, W / 2, H * 0.58, 300, { fw: 20, sx: 1 - 0.85 * E.i(def), sy: 1 - 0.6 * E.i(def), a: 1 - E.i(def) });
  const cols = ['#c8102e', '#f2c84a', '#1f5fae', '#2e8b57', '#f08a3a', '#1a1a1a', '#e86a8a', '#f4f0e6'], R = rng(9), rect = { w: 620, h: 420 };
  if (rev < 1) for (let i = 0; i < 24; i++) {
    const a = R() * 6.28, r0 = 40 + R() * 120, cs = rect.w / 6, tx = W / 2 - rect.w / 2 + cs * (i % 6) + cs / 2, ty = H * 0.58 - rect.h / 2 + (rect.h / 4) * Math.floor(i / 6) + rect.h / 8, sx = W / 2 + Math.cos(a) * r0, sy = H * 0.58 + Math.sin(a) * r0 * 0.8;
    const k = E.io(geo), x = lerp(sx, tx, k), y = lerp(sy, ty, k), s = lerp(def > 0.5 ? 50 * def : 0, cs - 4, k); if (s <= 1) continue;
    g.save(); g.translate(x, y); g.rotate((1 - k) * (i - 12) * 0.25); g.globalAlpha = 1 - rev; g.fillStyle = cols[i % 8]; g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 8; if (i % 5 === 0) { g.beginPath(); g.arc(0, 0, s / 2, 0, 7); g.fill(); } else if (i % 7 === 0) { g.beginPath(); g.moveTo(0, -s / 2); g.lineTo(s / 2, s / 2); g.lineTo(-s / 2, s / 2); g.fill(); } else g.fillRect(-s / 2, -(s * 0.72) / 2, s, s * 0.72); g.restore();
  }
  if (rev > 0 && IMG.colombia) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.5 * rev; const cone = g.createLinearGradient(0, 0, 0, H); cone.addColorStop(0, 'rgba(255,240,210,.5)'); cone.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = cone; g.beginPath(); g.moveTo(W / 2 - 40, -10); g.lineTo(W / 2 + 40, -10); g.lineTo(W / 2 + 420, H); g.lineTo(W / 2 - 420, H); g.fill(); g.restore(); framed(g, IMG.colombia, W / 2, H * 0.55, 560, { a: E.o(rev), fw: 16, wood: true }); }
  label('«Colombia», Antonio Caro · en el edificio de ladrillo de Rogelio Salmona', H - 60, seg(t, 4.0, 4.5), 24);
  vignette(0.5); caption(t, this.dur, this.label, this.text, 0.8); grain(f); fades(t, this.dur);
} };
/* 6 · MAMBO → Antimuseo: obras reales del Antimuseo, el sello «APROBADO», todo pierde el color y gotea */
S['mambo-antimuseo'] = { dur: 6.2, label: 'Capítulo 7 · Antimuseo', text: '«Si algo le incomoda, no se preocupe: lo guardamos.»', setup() {
  this.hall = blurred((x) => { bricks(x, -80, -80, W + 160, H * 0.78 + 80, 5); x.fillStyle = '#b8aa96'; x.fillRect(-80, H * 0.78, W + 160, H); x.fillStyle = 'rgba(0,0,0,.2)'; x.fillRect(-80, H * 0.78, W + 160, 8); }, 8);
}, draw(t, f) {
  const slam = seg(t, 0.7, 0.95), gray = seg(t, 1.3, 2.3), drip = seg(t, 1.8, 3.6), signs = seg(t, 3.0, 4.0);
  const flt = 'grayscale(' + Math.round(gray * 100) + '%) contrast(' + (1 + gray * 0.35) + ')';
  g.save(); g.filter = flt; g.drawImage(this.hall, 0, 0); g.restore();
  g.save(); g.filter = flt + ' blur(3px)'; framed(g, IMG.anti2, 220, 320, 220, { fw: 14 }); framed(g, IMG.anti3, 1060, 320, 200, { fw: 14 }); g.restore();
  const [sx, sy] = shakeAt(t, 0.95, 16, 0.3);
  g.save(); g.translate(sx, sy); framed(g, IMG.anti1, W / 2, 360, 300, { fw: 18, filter: flt }); g.restore();
  if (t > 0.7) { const sc = lerp(2.4, 1, E.o(slam)); g.save(); g.filter = 'grayscale(' + Math.round(gray * 100) + '%)'; stamp(g, W / 2 + sx, 380 + sy, sc * 0.82, slam, 'APROBADO'); g.restore(); }
  if (drip > 0) { const R = rng(12); g.fillStyle = '#0a0a0a'; g.fillRect(0, 0, W, 64 * E.o(drip)); for (let i = 0; i < 30; i++) { const x = R() * W, w = 14 + R() * 34, h = (60 + R() * 360) * E.io(seg(drip, R() * 0.4, 1)); g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.arc(x + w / 2, h, w / 2, Math.PI, 0, true); g.lineTo(x + w, 0); g.fill(); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x + 3, 0, 3, h); g.fillStyle = '#0a0a0a'; } }
  if (signs > 0) { const k = E.back(signs); g.save(); g.translate(0, (1 - k) * 260);
    g.strokeStyle = '#6a0c14'; g.lineWidth = 12; g.beginPath(); g.moveTo(170, 560); g.quadraticCurveTo(W / 2, 650, W - 170, 560); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 3; g.stroke();
    stanchion(g, 170, 700); stanchion(g, W - 170, 700);
    sign(g, 'SILENCIO, POR FAVOR', 300, 280, -0.05, t); sign(g, 'SEA SIEMPRE EDUCADO', 980, 310, 0.06, t); g.restore(); }
  vignette(0.55); caption(t, this.dur, this.label, this.text, 1.3); grain(f); fades(t, this.dur);
} };
/* 7 · Antimuseo → Minecraft: la vitrina se rompe, los pedazos se vuelven bloques sobre el piso de Fragmentos y aparece su versión en Minecraft */
S['antimuseo-minecraft'] = { dur: 6.8, label: 'Capítulo 8 · Museo sin censura', text: 'Lo que no dejan exhibir, se construye bloque por bloque.', setup() {
  this.room = blurred((x) => { x.fillStyle = '#e6e6e6'; x.fillRect(-80, -80, W + 160, H + 160); x.fillStyle = '#121212'; x.fillRect(-80, H * 0.78, W + 160, H); for (let i = 0; i < 5; i++) { x.fillStyle = '#cfcfcf'; x.fillRect(i * 300 - 20, 120, 180, 230); } }, 10);
  this.sala = blurred((x) => { const im = IMG.sala2; if (im) { const s = Math.max((W + 160) / im.width, (H + 160) / im.height); x.drawImage(im, -80, -80, im.width * s, im.height * s); } x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(-80, -80, W + 160, H + 160); }, 8);
  this.mc = blurred((x) => { const im = IMG.mcHall; if (im) { const s = Math.max(W / im.width, H / im.height); x.drawImage(im, 0, 0, im.width * s, im.height * s); } }, 1);
  this.sh = shards(17, 6, 5);
}, draw(t, f) {
  const crack = seg(t, 0.4, 1.0), brk = seg(t, 1.0, 2.6), build = seg(t, 2.3, 4.0), hammer = seg(t, 3.8, 5.0), mc = seg(t, 5.0, 5.8);
  g.drawImage(this.room, 0, 0); g.globalAlpha = E.io(seg(t, 1.9, 2.9)); g.drawImage(this.sala, 0, 0); g.globalAlpha = 1;
  const im = IMG.anti2, fw = 380, fh = im ? (fw * im.height) / im.width : 360, fx = W / 2 - fw / 2, fy = 380 - fh / 2;
  if (t < 1.0) { g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(fx - 40, fy + fh + 30, fw + 80, 16); const pl = g.createLinearGradient(0, fy + fh + 10, 0, H); pl.addColorStop(0, '#f2f2f2'); pl.addColorStop(1, '#b0b0b0'); g.fillStyle = pl; g.fillRect(fx - 30, fy + fh + 10, fw + 60, 300); if (im) { g.save(); g.filter = 'grayscale(1)'; g.drawImage(im, fx, fy, fw, fh); g.restore(); } g.fillStyle = 'rgba(220,235,240,.18)'; g.fillRect(fx - 20, fy - 20, fw + 40, fh + 30); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2; g.strokeRect(fx - 20, fy - 20, fw + 40, fh + 30); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.moveTo(fx - 20, fy - 20); g.lineTo(fx + 120, fy - 20); g.lineTo(fx - 20, fy + 200); g.fill();
    if (crack > 0) { g.strokeStyle = '#fff'; g.lineWidth = 2.5; const R = rng(4); for (let i = 0; i < 10; i++) { const a = R() * 6.28, L = 300 * crack * (0.5 + R() * 0.5); g.beginPath(); let px = W / 2 + 30, py = 340; g.moveTo(px, py); for (let k = 1; k <= 4; k++) { px += (Math.cos(a + (R() - 0.5) * 0.6) * L) / 4; py += (Math.sin(a + (R() - 0.5) * 0.6) * L) / 4; g.lineTo(px, py); } g.stroke(); } } }
  else if (im && build < 0.2) drawShards(g, im, this.sh, fx, fy, fw, fh, E.i(brk) * 0.8, { filter: 'grayscale(1)' });
  const cols = [['#8a8a92', '#5a5a62', '#3a3a42'], ['#9a9aa2', '#6a6a72', '#4a4a52'], ['#7a7a82', '#4a4a52', '#2a2a32']];
  if (build > 0) for (let i = 0; i < 40; i++) {
    const R = rng(i + 100), sx = fx + R() * fw, sy = H + 60, tx = 330 + (i % 8) * 88 + (Math.floor(i / 8) % 2) * 44, ty = 420 + Math.floor(i / 8) * 44, b = E.io(seg(build, (i / 40) * 0.5, 0.5 + (i / 40) * 0.5)); if (b <= 0) continue;
    const x = lerp(sx, tx, b), y = lerp(sy, ty, b) - Math.sin(b * Math.PI) * 120, s = lerp(18, 44, b), h = hammer > 0 && Math.floor(hammer * 7) % 8 === i % 8 ? 1 : 0;
    iso(g, x, y - h * 6, s, cols[i % 3][0], cols[i % 3][1], cols[i % 3][2]); if (h) { glow(x, y, 36, '255,220,140', 0.7); }
  }
  if (hammer > 0 && hammer < 1) { const hx = 330 + (Math.floor(hammer * 7) % 8) * 88, sw = Math.abs(Math.sin(hammer * 7 * Math.PI)); g.save(); g.translate(hx + 40, 380 - sw * 110); g.rotate(-0.7 + sw * 0.9); const hd = g.createLinearGradient(-36, 0, 36, 0); hd.addColorStop(0, '#4a4a52'); hd.addColorStop(0.5, '#9a9aa2'); hd.addColorStop(1, '#3a3a42'); g.fillStyle = '#6a4a2a'; g.fillRect(-6, -10, 12, 120); g.fillStyle = hd; g.fillRect(-38, -36, 76, 30); g.restore(); }
  label('Fragmentos, de Doris Salcedo: piso de armas fundidas, martillado por mujeres víctimas', H - 50, seg(t, 3.6, 4.0) * (1 - seg(t, 5.0, 5.3)), 22);
  if (mc > 0) { g.save(); g.globalAlpha = E.io(mc); g.drawImage(this.mc, 0, 0); g.restore(); label('…y reconstruido en Minecraft para que nadie lo pueda bloquear', H - 50, seg(t, 5.4, 5.8), 24); }
  vignette(0.5); caption(t, this.dur, this.label, this.text, 0.9); grain(f); fades(t, this.dur);
} };
/* 8 · Minecraft → Tesoro: el mapa en pergamino con medallones reales de cada museo y el cofre con la bitácora */
const MCOL = ['#7fb3d5', '#e8b64c', '#c9573f', '#e9ff6d', '#d9693f', '#e0838f', '#b36bff', '#8fbf7a'];
S['minecraft-tesoro'] = { dur: 7, label: 'Fin de la ruta', text: 'La memoria también es una forma de resistencia.', setup() {
  this.aerial = blurred((x) => { const im = IMG.mcAerial; if (im) { const s = Math.max(W / im.width, H / im.height); x.drawImage(im, 0, 0, im.width * s, im.height * s); } }, 2);
  this.parch = blurred((x) => parchment(x, 4), 1.2);
  this.th = [IMG.nacional, CUT.balsa, IMG.reyerta, CUT.coinRep, IMG.mona, IMG.colombia, IMG.anti1, IMG.mcHall];
}, draw(t, f) {
  const up = seg(t, 0, 1.3), path = seg(t, 1.1, 4.0), open = seg(t, 4.4, 5.3);
  g.drawImage(this.parch, 0, 0);
  if (up < 1) { g.save(); g.globalAlpha = 1 - E.io(up); const z = 1 + up * 0.8; g.translate(W / 2, H / 2); g.scale(1 / z, 1 / z); g.drawImage(this.aerial, -W / 2, -H / 2); g.restore(); }
  const pts = [[130, 360], [260, 250], [390, 390], [520, 270], [650, 410], [780, 290], [910, 420], [1020, 300]];
  g.save(); g.strokeStyle = 'rgba(120,90,50,.55)'; g.lineWidth = 5; g.setLineDash([3, 14]); g.lineCap = 'round'; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.lineTo(1120, 520); g.stroke(); g.restore();
  const n = path * pts.length;
  g.save(); g.strokeStyle = '#a8322a'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length && i <= n; i++) { const k = cl(n - i + 1), a = pts[i - 1], b = pts[i]; g.lineTo(lerp(a[0], b[0], k), lerp(a[1], b[1], k)); } g.stroke(); g.restore();
  pts.forEach((p, i) => { const on = n >= i, pop = on ? E.back(cl((n - i) * 3)) : 1, r = 34 * (on ? 0.8 + 0.2 * pop : 0.8); if (on) glow(p[0], p[1], 80, '255,230,150', 0.35); medallion(g, this.th[i], p[0], p[1], r, on, MCOL[i]); g.fillStyle = '#3b2a14'; g.font = '700 18px Cardo'; g.textAlign = 'center'; g.fillText(String(i + 1), p[0], p[1] + r + 26); });
  if (t > 4.0) { const k = E.back(seg(t, 4.0, 4.6)); g.save(); g.translate(1120, 600); g.scale(k * 0.72, k * 0.72); chest(g, 0, 0, 1, open); if (open > 0.3) { const b = E.o(seg(t, 4.8, 5.8)); book(g, 0, -80 - b * 150, 0.5 + b * 0.25, 0, true); } g.restore(); }
  vignette(0.4); caption(t, this.dur, this.label, this.text, 4.8); grain(f); fades(t, this.dur, 0.5);
} };
window.SCENES = S;
/* k > 1 hace la escena más lenta (para que quepa la narración): el cuadro i se dibuja en el tiempo i/(FPS·k) */
window.renderFrame = (name, i, k = 1) => { const sc = S[name]; if (!sc._ok) { sc.setup && sc.setup(); sc._ok = true; } g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none'; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); sc.draw(i / FPS / k, i); };
