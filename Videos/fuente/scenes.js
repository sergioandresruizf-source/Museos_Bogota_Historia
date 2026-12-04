/* Escenas de los videos de la ruta. Todo se dibuja a 1280×720: el fondo se desenfoca una sola vez y el elemento importante va nítido al centro. */
const W = 1280, H = 720, FPS = 30;
const cv = document.getElementById('c'), g = cv.getContext('2d');
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), seg = (t, a, b) => cl((t - a) / (b - a)), lerp = (a, b, t) => a + (b - a) * t;
const E = { io: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), o: (t) => 1 - Math.pow(1 - t, 3), i: (t) => t * t * t, back: (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); } };
function rng(s) { return () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function off(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function blurred(fn, px, w = W, h = H) { const [c, x] = off(w + 2 * px * 3, h + 2 * px * 3); x.translate(px * 3, px * 3); fn(x); const [c2, x2] = off(w, h); x2.filter = 'blur(' + px + 'px)'; x2.drawImage(c, -px * 3, -px * 3); return c2; }
function glow(x, y, r, rgb, a, ctx = g) { if (a <= 0) return; const gr = ctx.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(' + rgb + ',' + Math.min(1, a) + ')'); gr.addColorStop(1, 'rgba(' + rgb + ',0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
function vignette(a = 0.6) { const gr = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.95); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,' + a + ')'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
const GRAIN = [0, 1, 2].map((k) => { const [c, x] = off(320, 180); const R = rng(k + 9), d = x.createImageData(320, 180); for (let i = 0; i < d.data.length; i += 4) { const v = R() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 14; } x.putImageData(d, 0, 0); return c; });
function grain(f) { g.save(); g.imageSmoothingEnabled = false; g.globalCompositeOperation = 'overlay'; g.drawImage(GRAIN[f % 3], 0, 0, W, H); g.restore(); }
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
/* texto arriba (abajo el mapa ya pone "De X a Y") */
function caption(t, dur, label, text, t0 = 0.7) {
  const a = seg(t, t0, t0 + 0.6) * (1 - seg(t, dur - 0.55, dur - 0.15));
  if (a <= 0) return;
  g.save(); g.globalAlpha = a;
  const gr = g.createLinearGradient(0, 0, 0, 190); gr.addColorStop(0, 'rgba(0,0,0,.62)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, 190);
  g.textAlign = 'center'; g.fillStyle = '#f3d9a0'; g.font = '600 21px Cardo'; g.letterSpacing = '5px'; g.fillText(label.toUpperCase(), W / 2, 62); g.letterSpacing = '0px';
  g.fillStyle = 'rgba(243,217,160,.6)'; g.fillRect(W / 2 - 40, 76, 80, 1.5);
  g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 14; g.fillStyle = '#fff'; g.font = 'italic 44px "Crimson Text"'; g.fillText(text, W / 2, 128 + (1 - E.o(seg(t, t0, t0 + 0.6))) * 10);
  g.restore();
}
function fades(t, dur, fin = 0.4) { const a = Math.max(1 - seg(t, 0, 0.35), seg(t, dur - fin, dur)); if (a > 0) { g.fillStyle = 'rgba(0,0,0,' + a + ')'; g.fillRect(0, 0, W, H); } }
function shake(t, t0, k = 14, d = 0.35) { const u = seg(t, t0, t0 + d); if (u <= 0 || u >= 1) return [0, 0]; const m = k * (1 - u); return [Math.sin(t * 90) * m, Math.cos(t * 77) * m]; }

/* ------------------------------ piezas ------------------------------ */
function book(ctx, x, y, s, ang = 0, openK = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(6, 70, 130, 16, 0, 0, 7); ctx.fill();
  if (openK < 0.5) {
    const gr = ctx.createLinearGradient(-100, -70, 100, 70); gr.addColorStop(0, '#7a4a28'); gr.addColorStop(1, '#4a2a14');
    ctx.fillStyle = '#e8dcc0'; rr(ctx, -96, -62, 196, 132, 8); ctx.fill();
    ctx.fillStyle = gr; rr(ctx, -100, -70, 200, 136, 10); ctx.fill();
    ctx.fillStyle = '#3a2010'; ctx.fillRect(-100, -70, 22, 136);
    ctx.strokeStyle = '#c9a23a'; ctx.lineWidth = 3; rr(ctx, -66, -52, 150, 100, 6); ctx.stroke();
    ctx.beginPath(); ctx.arc(9, -2, 26, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(9, -28); ctx.lineTo(9, 24); ctx.moveTo(-17, -2); ctx.lineTo(35, -2); ctx.stroke();
    ctx.fillStyle = '#c9a23a'; [[-66, -52], [84, -52], [-66, 48], [84, 48]].forEach(([a, b]) => { ctx.beginPath(); ctx.arc(a, b, 5, 0, 7); ctx.fill(); });
  } else {
    ctx.fillStyle = '#4a2a14'; rr(ctx, -190, -86, 380, 168, 10); ctx.fill();
    ['#f2e8cc', '#ece0c0'].forEach((c, k) => { ctx.fillStyle = c; rr(ctx, k ? 4 : -180, -78, 176, 152, 6); ctx.fill(); });
    ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(-6, -78, 12, 152);
  }
  ctx.restore();
}
function leaf(ctx, x, y, len, wid, ang, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * 0.5, -wid, len, 0); ctx.quadraticCurveTo(len * 0.5, wid, 0, 0); ctx.fill(); ctx.restore(); }
function fern(ctx, x, y, s, ang, col, R) { for (let i = 0; i < 9; i++) leaf(ctx, x, y, (120 + R() * 90) * s, (16 + R() * 10) * s, ang + (i - 4) * 0.22 + R() * 0.1, col); }
function jungleBG(ctx, seed, cols) {
  const R = rng(seed); const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, cols[0]); gr.addColorStop(1, cols[1]); ctx.fillStyle = gr; ctx.fillRect(-60, -60, W + 120, H + 120);
  for (let i = 0; i < 26; i++) { const x = R() * W, y = R() * H * 0.9 + 60; fern(ctx, x, y, 0.8 + R() * 0.9, -Math.PI / 2 + (R() - 0.5) * 1.6, cols[2 + (i % 2)], R); }
  for (let i = 0; i < 8; i++) { ctx.fillStyle = cols[4]; ctx.fillRect(R() * W, 0, 10 + R() * 26, H); }
}
function ship(ctx, x, y, s, kind, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2.2) * 0.04); ctx.scale(s, s);
  const hull = kind === 'galeon' ? '#5a3418' : '#2e1e14';
  ctx.fillStyle = hull; ctx.beginPath(); ctx.moveTo(-120, -10); ctx.lineTo(130, -14); ctx.quadraticCurveTo(110, 40, 60, 46); ctx.lineTo(-80, 46); ctx.quadraticCurveTo(-120, 30, -132, -26); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 2; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-118, 4 + k * 13); ctx.lineTo(120, 0 + k * 13); ctx.stroke(); }
  if (kind === 'galeon') { ctx.fillStyle = '#6a4020'; ctx.fillRect(-132, -54, 52, 44); ctx.fillStyle = '#ffd27a'; for (let k = 0; k < 3; k++) ctx.fillRect(-124 + k * 15, -42, 8, 10); }
  ctx.fillStyle = '#3a2614'; [[-40, 150], [40, 190], [100, 120]].forEach(([mx, mh]) => ctx.fillRect(mx - 3, -mh, 6, mh));
  [[-40, 150], [40, 190], [100, 120]].forEach(([mx, mh], k) => {
    const sw = 70 - k * 8, sh = mh * 0.62, bulge = Math.sin(t * 3 + k) * 4;
    ctx.fillStyle = kind === 'galeon' ? '#efe4c8' : '#e8e0d0'; ctx.beginPath(); ctx.moveTo(mx - sw / 2, -mh + 18); ctx.quadraticCurveTo(mx + 6 + bulge, -mh + 18 + sh / 2, mx - sw / 2, -mh + 18 + sh); ctx.lineTo(mx + sw / 2, -mh + 18 + sh); ctx.quadraticCurveTo(mx + 14 + bulge, -mh + 18 + sh / 2, mx + sw / 2, -mh + 18); ctx.closePath(); ctx.fill();
    if (kind === 'galeon') { ctx.strokeStyle = '#b0302a'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(mx - sw / 2 + 10, -mh + 26); ctx.lineTo(mx + sw / 2 - 10, -mh + 10 + sh); ctx.moveTo(mx + sw / 2 - 10, -mh + 26); ctx.lineTo(mx - sw / 2 + 10, -mh + 10 + sh); ctx.stroke(); }
  });
  ctx.fillStyle = kind === 'galeon' ? '#c9a23a' : '#111'; ctx.beginPath(); ctx.moveTo(43, -190); ctx.lineTo(43 + 46 + Math.sin(t * 6) * 4, -180); ctx.lineTo(43, -168); ctx.fill();
  if (kind !== 'galeon') { ctx.fillStyle = '#eee'; ctx.beginPath(); ctx.arc(60, -181, 5, 0, 7); ctx.fill(); }
  ctx.restore();
}
function coin(ctx, x, y, r, top, mid, metal = 'oro', squash = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(squash, 1);
  const c = metal === 'plata' ? ['#f4f6f8', '#a8aeb8', '#6a707a'] : ['#fff0a8', '#e0a830', '#8a5a10'];
  const gr = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r); gr.addColorStop(0, c[0]); gr.addColorStop(0.6, c[1]); gr.addColorStop(1, c[2]);
  ctx.fillStyle = c[2]; ctx.beginPath(); ctx.arc(2, 3, r, 0, 7); ctx.fill(); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.strokeStyle = c[2]; ctx.lineWidth = r * 0.06; ctx.beginPath(); ctx.arc(0, 0, r * 0.82, 0, 7); ctx.stroke();
  if (squash > 0.35) { ctx.fillStyle = c[2]; ctx.textAlign = 'center'; const fit = (txt, size, maxW) => { let s2 = size; ctx.font = '700 ' + s2 + 'px Cardo'; while (s2 > 6 && ctx.measureText(txt).width > maxW) { s2--; ctx.font = '700 ' + s2 + 'px Cardo'; } }; fit(top, Math.round(r * 0.2), r * 1.3); ctx.fillText(top, 0, -r * 0.3); fit(mid, Math.round(r * 0.5), r * 1.25); ctx.fillText(mid, 0, r * 0.3); }
  ctx.restore();
}
function vase(ctx, x, y, s, broken = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const gr = ctx.createLinearGradient(-50, 0, 50, 0); gr.addColorStop(0, '#d8d4c8'); gr.addColorStop(0.4, '#fffdf6'); gr.addColorStop(1, '#c4beb0');
  ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(-22, -110); ctx.quadraticCurveTo(-26, -80, -48, -50); ctx.quadraticCurveTo(-70, 0, -36, 40); ctx.lineTo(36, 40); ctx.quadraticCurveTo(70, 0, 48, -50); ctx.quadraticCurveTo(26, -80, 22, -110); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2a5aa0'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-52, -20); ctx.quadraticCurveTo(0, -6, 52, -20); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -36, 12, 0, 7); ctx.stroke();
  ctx.fillStyle = '#2a5aa0'; ctx.fillRect(-26, -116, 52, 8);
  ctx.restore();
}
function colonialBG(ctx, seed) {
  const R = rng(seed); const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#9cc3d8'); sky.addColorStop(1, '#e8d8b8'); ctx.fillStyle = sky; ctx.fillRect(-60, -60, W + 120, H + 120);
  for (let i = 0; i < 7; i++) { const x = i * 200 - 40, w = 190, h = 330 + R() * 80; ctx.fillStyle = ['#f2ece0', '#ebe2cc', '#f6f0e4'][i % 3]; ctx.fillRect(x, H - 160 - h, w, h); ctx.fillStyle = '#a0442a'; ctx.beginPath(); ctx.moveTo(x - 12, H - 160 - h); ctx.lineTo(x + w / 2, H - 200 - h); ctx.lineTo(x + w + 12, H - 160 - h); ctx.fill();
    ctx.fillStyle = '#5a3418'; ctx.fillRect(x + 30, H - 140 - h + 60, 130, 14); for (let k = 0; k < 2; k++) { ctx.fillStyle = '#2a4a6a'; ctx.fillRect(x + 40 + k * 70, H - 160 - h + 80, 42, 70); } ctx.fillStyle = '#6a3a1a'; ctx.fillRect(x + 70, H - 270, 50, 110); }
  ctx.fillStyle = '#8a7a64'; ctx.fillRect(-60, H - 160, W + 120, 220); for (let y = H - 150; y < H + 40; y += 22) for (let x = -60 + ((y / 22) % 2) * 20; x < W + 60; x += 40) { ctx.fillStyle = R() < 0.5 ? '#9a8a72' : '#7a6a54'; rr(ctx, x, y, 36, 18, 7); ctx.fill(); }
}
function bill(ctx, x, y, w, col, num, who, ang = 0) {
  const h = w * 0.46; ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(ctx, -w / 2 + 8, -h / 2 + 10, w, h, 10); ctx.fill();
  const gr = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); gr.addColorStop(0, col[0]); gr.addColorStop(1, col[1]); ctx.fillStyle = gr; rr(ctx, -w / 2, -h / 2, w, h, 10); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3; rr(ctx, -w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 6); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.beginPath(); ctx.ellipse(-w * 0.2, 0, w * 0.15, h * 0.34, 0, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(30,20,40,.55)'; ctx.beginPath(); ctx.arc(-w * 0.2, -h * 0.08, w * 0.06, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(-w * 0.2, h * 0.22, w * 0.1, h * 0.14, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.textAlign = 'right'; ctx.font = '700 ' + Math.round(w * 0.13) + 'px Cardo'; ctx.fillText(num, w / 2 - 26, -h * 0.08); ctx.font = '600 ' + Math.round(w * 0.045) + 'px Cardo'; ctx.fillText(who, w / 2 - 26, h * 0.22);
  ctx.restore();
}
function houses(ctx, seed) {
  const R = rng(seed); const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#f6d7a8'); sky.addColorStop(1, '#f0b08a'); ctx.fillStyle = sky; ctx.fillRect(-60, -60, W + 120, H + 120);
  const cols = ['#e86a8a', '#5ab07a', '#f2c84a', '#4a8ad0', '#f08a3a', '#9a6ad0'];
  for (let i = 0; i < 8; i++) { const x = i * 175 - 50, w = 170, h = 260 + R() * 120; ctx.fillStyle = cols[i % 6]; ctx.fillRect(x, H - 120 - h, w, h); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(x + w - 16, H - 120 - h, 16, h); ctx.fillStyle = '#fff6e0'; ctx.fillRect(x + 28, H - 120 - h + 50, 44, 60); ctx.fillRect(x + 100, H - 120 - h + 50, 44, 60); ctx.fillStyle = '#6a3a1a'; ctx.fillRect(x + 60, H - 230, 54, 110); }
  ctx.fillStyle = '#c9a07a'; ctx.fillRect(-60, H - 120, W + 120, 200);
}
function chela(ctx, x, y, s, inflate = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, 6, 120 * inflate, 18, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#7a3a1a'; ctx.fillRect(-40, -40, 22, 46); ctx.fillRect(18, -40, 22, 46);
  const gr = ctx.createRadialGradient(-30, -170, 20, 0, -130, 150 * inflate); gr.addColorStop(0, '#ff8aa8'); gr.addColorStop(1, '#c03a6a');
  ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(0, -130, 110 * inflate, 100, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#e8b07a'; ctx.beginPath(); ctx.ellipse(-112 * inflate, -140, 22, 40, 0.3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(112 * inflate, -140, 22, 40, -0.3, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -262, 44, 0, 7); ctx.fill();
  ctx.fillStyle = '#3a2010'; ctx.beginPath(); ctx.arc(0, -282, 40, Math.PI, 0); ctx.fill(); ctx.beginPath(); ctx.arc(0, -312, 18, 0, 7); ctx.fill();
  ctx.fillStyle = '#2a1a10'; ctx.fillRect(-16, -266, 6, 6); ctx.fillRect(10, -266, 6, 6); ctx.fillStyle = '#c04a3a'; ctx.fillRect(-8, -244, 16, 4);
  ctx.restore();
}
function mandolin(ctx, x, y, s, inflate, ang) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.fillStyle = '#5a3418'; ctx.fillRect(-12, -260, 24, 170); ctx.fillStyle = '#3a2010'; rr(ctx, -22, -300, 44, 50, 8); ctx.fill();
  const gr = ctx.createRadialGradient(-30 * inflate, -40, 10, 0, 0, 120 * inflate); gr.addColorStop(0, '#c87a3a'); gr.addColorStop(1, '#6a3414');
  ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(0, 0, 80 * inflate, 100 * inflate, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#1a0a04'; ctx.beginPath(); ctx.arc(0, -10, 14 / Math.max(1, inflate * 0.9), 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,240,200,.6)'; ctx.lineWidth = 1.5; for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(k * 5, -290); ctx.lineTo(k * 5, 50 * inflate); ctx.stroke(); }
  ctx.restore();
}
function bricks(ctx, x0, y0, w, h, seed, sat = 1) {
  const R = rng(seed); for (let y = y0; y < y0 + h; y += 26) for (let x = x0 - ((y / 26) % 2) * 34; x < x0 + w; x += 68) { const v = R(); const r = Math.round(lerp(150, 176 + v * 30, sat)), gg = Math.round(lerp(150, 78 + v * 20, sat)), b = Math.round(lerp(150, 52 + v * 14, sat)); ctx.fillStyle = 'rgb(' + r + ',' + gg + ',' + b + ')'; ctx.fillRect(x + 2, y + 2, 64, 22); }
}
function stamp(ctx, x, y, s, a, txt) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.12); ctx.scale(s, s); ctx.globalAlpha = a; ctx.strokeStyle = '#d02a2a'; ctx.lineWidth = 10; rr(ctx, -230, -64, 460, 128, 14); ctx.stroke(); ctx.lineWidth = 3; rr(ctx, -214, -50, 428, 100, 8); ctx.stroke(); ctx.fillStyle = '#d02a2a'; ctx.font = '400 92px Anton'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.restore(); }
function iso(ctx, x, y, s, top, left, right) { ctx.fillStyle = top; ctx.beginPath(); ctx.moveTo(x, y - s * 0.5); ctx.lineTo(x + s, y); ctx.lineTo(x, y + s * 0.5); ctx.lineTo(x - s, y); ctx.fill(); ctx.fillStyle = left; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x, y + s * 0.5); ctx.lineTo(x, y + s * 1.5); ctx.lineTo(x - s, y + s); ctx.fill(); ctx.fillStyle = right; ctx.beginPath(); ctx.moveTo(x + s, y); ctx.lineTo(x, y + s * 0.5); ctx.lineTo(x, y + s * 1.5); ctx.lineTo(x + s, y + s); ctx.fill(); }
function chest(ctx, x, y, s, openK) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 70, 170, 22, 0, 0, 7); ctx.fill();
  const gr = ctx.createLinearGradient(0, -20, 0, 70); gr.addColorStop(0, '#8a5228'); gr.addColorStop(1, '#5a3014'); ctx.fillStyle = gr; rr(ctx, -150, -20, 300, 90, 10); ctx.fill();
  ctx.fillStyle = '#c9a23a'; ctx.fillRect(-150, -20, 300, 10); ctx.fillRect(-110, -20, 14, 90); ctx.fillRect(96, -20, 14, 90); rr(ctx, -16, 6, 32, 34, 4); ctx.fill();
  ctx.save(); ctx.translate(0, -20); ctx.scale(1, Math.cos(openK * 1.9)); const g2 = ctx.createLinearGradient(0, -80, 0, 0); g2.addColorStop(0, '#9a6234'); g2.addColorStop(1, '#6a3a18'); ctx.fillStyle = g2; ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(-150, -40); ctx.quadraticCurveTo(0, -110, 150, -40); ctx.lineTo(150, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#c9a23a'; ctx.fillRect(-110, -70, 14, 70); ctx.fillRect(96, -70, 14, 70); ctx.restore();
  ctx.restore();
}

/* tunjo muisca: figura plana y alargada, con tocado y brazos en relieve */
function tunjo(ctx) {
  const gr = ctx.createLinearGradient(-60, -170, 60, 140); gr.addColorStop(0, '#fff0a0'); gr.addColorStop(0.45, '#e0a830'); gr.addColorStop(1, '#8a5a10'); ctx.fillStyle = gr;
  ctx.beginPath(); ctx.moveTo(-46, -150); ctx.lineTo(46, -150); ctx.lineTo(40, -128); ctx.lineTo(-40, -128); ctx.closePath(); ctx.fill();
  for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * 18 - 6, -150); ctx.lineTo(k * 18, -172); ctx.lineTo(k * 18 + 6, -150); ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(-36, -128); ctx.lineTo(36, -128); ctx.lineTo(30, -70); ctx.lineTo(-30, -70); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-44, -70); ctx.lineTo(44, -70); ctx.lineTo(34, 120); ctx.lineTo(-34, 120); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7a4a08'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-18, -106); ctx.lineTo(-6, -106); ctx.moveTo(6, -106); ctx.lineTo(18, -106); ctx.moveTo(0, -100); ctx.lineTo(0, -88); ctx.moveTo(-10, -80); ctx.lineTo(10, -80); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-38, -60); ctx.quadraticCurveTo(-30, -10, -6, 0); ctx.moveTo(38, -60); ctx.quadraticCurveTo(30, -10, 6, 0); ctx.stroke();
  ctx.lineWidth = 2.5; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-28, 30 + k * 20); ctx.lineTo(28, 30 + k * 20); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-14, 120); ctx.lineTo(-14, 140); ctx.moveTo(14, 120); ctx.lineTo(14, 140); ctx.stroke();
}
/* ------------------------------ escenas ------------------------------ */
const S = {};
/* INTRO: bucle de selva de noche con la bitácora medio enterrada (sin texto: el mapa pone el suyo encima) */
S.intro = { dur: 10, loop: true, setup() {
  this.bg = blurred((x) => jungleBG(x, 3, ['#020a06', '#071a10', '#0c2a18', '#10301c', 'rgba(0,0,0,.35)']), 10);
  this.mid = blurred((x) => { const R = rng(8); for (let i = 0; i < 14; i++) fern(x, R() < 0.5 ? R() * 260 : W - R() * 260, H - R() * 260, 1.2, -Math.PI / 2 + (R() - 0.5) * 1.3, i % 2 ? '#03110a' : '#06180e', R); }, 4);
}, draw(t, f) {
  const P = (k) => Math.sin((t / this.dur) * Math.PI * 2 * k);
  g.drawImage(this.bg, P(1) * 10, P(1) * 4 - 10, W + 20, H + 20);
  glow(W / 2, H * 0.58, 380, '255,200,110', 0.1 + 0.04 * P(2));
  // raíces y bitácora
  { const mg = g.createRadialGradient(W / 2, H * 0.72, 20, W / 2, H * 0.72, 300); mg.addColorStop(0, '#2a1c10'); mg.addColorStop(1, 'rgba(10,8,4,0)'); g.fillStyle = mg; g.beginPath(); g.ellipse(W / 2, H * 0.72, 320, 90, 0, 0, 7); g.fill();
    g.strokeStyle = '#24160c'; g.lineWidth = 16; g.lineCap = 'round'; [[-1, 0.2], [1, -0.1], [-1, -0.35], [1, 0.4]].forEach(([d, c], k) => { g.beginPath(); g.moveTo(W / 2 + d * 40, H * 0.72); g.bezierCurveTo(W / 2 + d * 160, H * (0.7 + c * 0.1), W / 2 + d * 260, H * (0.78 + c * 0.05), W / 2 + d * (330 + k * 20), H * (0.74 + c * 0.08)); g.stroke(); }); }
  book(g, W / 2, H * 0.62, 1.05, -0.08);
  { const R2 = rng(31); for (let i = 0; i < 7; i++) leaf(g, W / 2 + (R2() - 0.5) * 300, H * 0.7 + R2() * 30, 110 + R2() * 50, 22, -2.6 + R2() * 1.6, i % 2 ? '#16361e' : '#1e4a28'); }
  glow(W / 2 + 10, H * 0.58, 120, '255,214,130', 0.22 + 0.08 * P(2));
  for (let k = 0; k < 3; k++) { const y = H * (0.5 + k * 0.18); g.fillStyle = 'rgba(170,210,190,' + (0.05 + 0.02 * k) + ')'; g.beginPath(); g.ellipse(((t / this.dur) * W + k * 420) % (W + 600) - 300, y, 420, 40, 0, 0, 7); g.fill(); }
  g.drawImage(this.mid, 0, 0);
  const R = rng(5); for (let i = 0; i < 26; i++) { const ph = R() * 6.28, sp = 1 + Math.floor(R() * 2), x = R() * W + Math.sin((t / this.dur) * 6.2832 * sp + ph) * 30, y = R() * H * 0.8 + 60 + Math.cos((t / this.dur) * 6.2832 * sp + ph) * 20, a = 0.4 + 0.6 * Math.abs(Math.sin((t / this.dur) * 6.2832 * 2 + ph)); glow(x, y, 9, '220,255,140', a * 0.6); g.fillStyle = 'rgba(240,255,190,' + a + ')'; g.fillRect(x - 1.5, y - 1.5, 3, 3); }
  [[180, 260, 1.5], [1090, 210, 3.5], [1010, 470, 6.6], [260, 520, 8.2]].forEach(([x, y, ph]) => { const u = (t - ph + this.dur) % this.dur; const o = u < 1.6 ? Math.sin((u / 1.6) * Math.PI) : 0; const blink = u > 0.7 && u < 0.8 ? 0.1 : 1; if (o > 0) [-14, 14].forEach((dx) => { glow(x + dx, y, 14, '200,255,60', o * 0.5); g.fillStyle = 'rgba(230,255,120,' + o + ')'; g.beginPath(); g.ellipse(x + dx, y, 7, 4 * blink, 0, 0, 7); g.fill(); }); });
  vignette(0.75); grain(f);
} };
/* FINAL: bucle de selva que se abre con luz dorada sobre el cofre abierto */
S.final = { dur: 10, loop: true, setup() {
  this.bg = blurred((x) => jungleBG(x, 11, ['#0a2614', '#164a26', '#1d5a2e', '#246a36', 'rgba(0,0,0,.25)']), 10);
}, draw(t, f) {
  const P = (k) => Math.sin((t / this.dur) * Math.PI * 2 * k);
  g.drawImage(this.bg, -10, -10, W + 20, H + 20);
  g.save(); g.globalCompositeOperation = 'lighter'; for (let k = 0; k < 7; k++) { const x = 200 + k * 150 + P(1) * 20; const gr = g.createLinearGradient(x, 0, x + 120, H); gr.addColorStop(0, 'rgba(255,225,140,' + (0.16 + 0.05 * Math.sin((t / this.dur) * 6.2832 + k)) + ')'); gr.addColorStop(1, 'rgba(255,225,140,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x, -20); g.lineTo(x + 50, -20); g.lineTo(x + 260, H); g.lineTo(x + 140, H); g.fill(); } g.restore();
  glow(W / 2, H * 0.62, 420, '255,220,120', 0.3 + 0.05 * P(2));
  chest(g, W / 2, H * 0.72, 1.15, 1);
  glow(W / 2, H * 0.6, 200, '255,236,170', 0.55);
  book(g, W / 2, H * 0.5 + P(1) * 6, 0.62, 0, 1);
  const R = rng(4); for (let i = 0; i < 40; i++) { const ph = R(), x = R() * W, sp = 30 + R() * 50, y = H - ((t / this.dur + ph) % 1) * (H + 40), s = 2 + R() * 3; glow(x + Math.sin(t * 2 + i) * 10, y, s * 4, '255,220,120', 0.35); g.fillStyle = '#fff2c0'; g.fillRect(x + Math.sin(t * 2 + i) * 10, y, s, s); }
  vignette(0.6); grain(f);
} };
/* 1 · Nacional → Oro */
S['nacional-oro'] = { dur: 5.6, label: 'Capítulo 2 · Museo del Oro', text: 'El oro no se perdió. Se lo llevaron.', setup() {
  this.sea = blurred((x) => { const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0a1430'); gr.addColorStop(0.55, '#24406a'); gr.addColorStop(0.56, '#0e2442'); gr.addColorStop(1, '#06142a'); x.fillStyle = gr; x.fillRect(-60, -60, W + 120, H + 120); glow(980, 150, 160, '230,240,255', 0.8, x); x.fillStyle = '#f4f6ff'; x.beginPath(); x.arc(980, 150, 46, 0, 7); x.fill(); for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(200,220,255,.12)'; x.fillRect(Math.random() * W, 400 + Math.random() * 320, 80 + Math.random() * 120, 3); } }, 9);
  this.village = blurred((x) => { const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#7ab8d8'); gr.addColorStop(1, '#f0d89a'); x.fillStyle = gr; x.fillRect(-60, -60, W + 120, H + 120); const R = rng(2); for (let i = 0; i < 18; i++) fern(x, R() * W, H - R() * 120, 1, -Math.PI / 2 + (R() - 0.5), i % 2 ? '#3a7a3a' : '#4a8a3a', R); x.fillStyle = '#a07a4a'; x.fillRect(-60, H - 140, W + 120, 200); [[300, 1], [980, 0.8]].forEach(([hx, s]) => { x.fillStyle = '#c8a070'; x.fillRect(hx - 90 * s, H - 330 * s, 180 * s, 200 * s); x.fillStyle = '#8a6a3a'; x.beginPath(); x.moveTo(hx - 130 * s, H - 320 * s); x.lineTo(hx, H - 520 * s); x.lineTo(hx + 130 * s, H - 320 * s); x.fill(); }); }, 10);
}, draw(t, f) {
  const dive = seg(t, 2.0, 3.1), up = seg(t, 3.1, 4.0);
  if (t < 3.1) {
    g.drawImage(this.sea, -20 - t * 20, 0, W + 120, H);
    const k = E.io(seg(t, 0, 2.2));
    ship(g, lerp(1500, 860, k), 470 - dive * 40, 0.95, 'galeon', t);
    ship(g, lerp(-200, 330, k) + dive * 200, 500 + dive * 80, 1.05, 'pirata', t + 1);
    for (let i = 0; i < 5; i++) { const sx = lerp(1500, 860, k) - 60 + i * 30; glow(sx, 430 + Math.sin(t * 4 + i) * 3, 22, '255,210,90', 0.5); }
    g.fillStyle = 'rgba(14,36,66,.6)'; g.fillRect(0, 528, W, 200); for (let i = 0; i < 10; i++) { g.fillStyle = 'rgba(180,210,255,.18)'; g.fillRect((i * 160 + t * 60) % (W + 200) - 100, 540 + (i % 3) * 40, 120, 3); }
    if (dive > 0) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(8,40,80,0)'); gr.addColorStop(1, 'rgba(8,40,80,1)'); g.fillStyle = gr; g.globalAlpha = E.i(dive); g.fillRect(0, (1 - dive) * H, W, H); g.globalAlpha = 1; }
  } else {
    g.fillStyle = '#082850'; g.fillRect(0, 0, W, H);
    g.globalAlpha = E.o(up); g.drawImage(this.village, 0, 0); g.globalAlpha = 1;
    const k = E.back(seg(t, 3.3, 4.2)); glow(W / 2, H * 0.6, 260, '255,214,120', 0.5 * k);
    g.save(); g.translate(W / 2, H * 0.62 + (1 - k) * 80); g.scale(k, k); const gr = g.createLinearGradient(-60, -150, 60, 120); gr.addColorStop(0, '#fff0a0'); gr.addColorStop(0.5, '#e0a830'); gr.addColorStop(1, '#8a5a10'); g.fillStyle = gr;
    tunjo(g); g.restore();
  }
  for (let i = 0; i < 18 && dive > 0 && t < 3.6; i++) { const R = rng(i + 1); const x = 400 + R() * 500, y = lerp(-40, H + 60, seg(t, 2.1 + R() * 0.4, 3.6)); coin(g, x, y, 14 + R() * 8, '', '', 'oro', Math.abs(Math.cos(t * 6 + i))); }
  vignette(0.55); caption(t, this.dur, this.label, this.text, 0.8); grain(f); fades(t, this.dur);
} };
/* 2 · Oro → Independencia */
S['oro-florero'] = { dur: 6, label: 'Capítulo 3 · Museo de la Independencia', text: 'Un florero roto bastó para que el pueblo hablara.', setup() {
  this.forge = blurred((x) => { x.fillStyle = '#1a0c06'; x.fillRect(-60, -60, W + 120, H + 120); glow(W / 2, H * 0.7, 500, '255,120,40', 0.5, x); for (let i = 0; i < 12; i++) { x.fillStyle = 'rgba(60,30,14,.9)'; x.fillRect(i * 120 - 40, 80 + (i % 3) * 30, 90, 420); } }, 12);
  this.street = blurred((x) => colonialBG(x, 4), 9);
}, draw(t, f) {
  const melt = seg(t, 0.4, 1.6), pour = seg(t, 1.6, 2.4), roll = seg(t, 2.6, 4.2), crash = seg(t, 4.2, 4.6);
  if (t < 2.6) {
    g.drawImage(this.forge, 0, 0);
    glow(W / 2, H * 0.68, 220, '255,140,40', 0.7);
    g.fillStyle = '#3a3a40'; g.beginPath(); g.moveTo(W / 2 - 150, H * 0.6); g.lineTo(W / 2 + 150, H * 0.6); g.lineTo(W / 2 + 110, H * 0.8); g.lineTo(W / 2 - 110, H * 0.8); g.fill();
    const lg = g.createLinearGradient(0, H * 0.6, 0, H * 0.66); lg.addColorStop(0, '#fff2a0'); lg.addColorStop(1, '#ff8a20'); g.fillStyle = lg; g.beginPath(); g.ellipse(W / 2, H * 0.6, 146, 22, 0, 0, 7); g.fill();
    if (melt < 1) { const k = 1 - melt, y = lerp(H * 0.2, H * 0.5, E.i(seg(t, 0, 0.7))); g.save(); g.translate(W / 2, y); g.scale(0.8 + 0.2 * k, k * 0.8); tunjo(g); g.restore(); glow(W / 2, y, 140 * k, '255,200,80', 0.4); }
    if (pour > 0) { g.fillStyle = '#ffb030'; g.fillRect(W / 2 - 6, H * 0.62, 12, H * 0.2 * E.o(pour)); coin(g, W / 2, H * 0.86, 70 * E.back(pour), '2 REALES', 'FERN. VII', 'oro', 1); glow(W / 2, H * 0.86, 140, '255,190,60', 0.5 * pour); }
  } else {
    const k = E.io(roll); g.drawImage(this.street, -k * 60, 0, W + 60, H);
    g.fillStyle = '#5a3418'; g.fillRect(780, 470, 420, 30); g.fillStyle = '#3a2010'; g.fillRect(800, 500, 20, 140); g.fillRect(1160, 500, 20, 140);
    const cx = lerp(-80, 860, k) - (crash > 0 ? 0 : 0), cy = crash > 0 ? 455 : lerp(640, 455, seg(t, 3.6, 4.2)) - Math.abs(Math.sin(k * 9)) * 30 * (1 - k);
    if (crash <= 0) coin(g, cx, cy, 34, '2 REALES', 'VII', 'oro', Math.abs(Math.cos(t * 9)) * 0.7 + 0.3);
    if (crash <= 0) vase(g, 1000, 470, 1.15);
    else { const R = rng(3); for (let i = 0; i < 16; i++) { const a = R() * 6.28, sp = 300 + R() * 400, u = seg(t, 4.2, 5.2), x = 1000 + Math.cos(a) * sp * u, y = 420 + Math.sin(a) * sp * u * 0.6 + 600 * u * u; g.save(); g.translate(x, y); g.rotate(u * 8 + i); g.fillStyle = i % 3 ? '#fbf6ea' : '#2a5aa0'; g.beginPath(); g.moveTo(0, -18 + i % 4); g.lineTo(16, 8); g.lineTo(-12, 12); g.fill(); g.restore(); } glow(1000, 420, 260, '255,255,240', 0.6 * (1 - seg(t, 4.2, 4.6))); coin(g, 960, 470, 30, '', '', 'oro', 1); }
    if (t > 4.5) { const a = seg(t, 4.5, 4.9); g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.font = '700 64px Cardo'; g.fillStyle = '#fff'; g.shadowColor = '#000'; g.shadowBlur = 20; g.fillText('20 de julio de 1810', W / 2, H * 0.56); g.restore(); }
  }
  const [sx, sy] = shake(t, 4.2, 18); if (sx) { const im = g.getImageData(0, 0, W, H); g.putImageData(im, sx, sy); }
  vignette(0.55); caption(t, this.dur, this.label, this.text, 0.8); grain(f); fades(t, this.dur);
} };
/* 3 · Independencia → Casa de Moneda */
S['florero-moneda'] = { dur: 5.6, label: 'Capítulo 4 · Casa de Moneda', text: 'Una nación nace cuando decide qué rostros pone en su dinero.', setup() {
  this.desk = blurred((x) => { x.fillStyle = '#2a1a10'; x.fillRect(-60, -60, W + 120, H + 120); const gr = x.createLinearGradient(0, H * 0.45, 0, H); gr.addColorStop(0, '#6a4024'); gr.addColorStop(1, '#3a2010'); x.fillStyle = gr; x.fillRect(-60, H * 0.45, W + 120, H); glow(300, 180, 260, '255,200,120', 0.4, x); x.fillStyle = '#e8dcc0'; for (let i = 0; i < 4; i++) { x.save(); x.translate(160 + i * 260, 520); x.rotate((i - 1.5) * 0.2); x.fillRect(-90, -60, 180, 120); x.restore(); } }, 11);
  this.vault = blurred((x) => { const gr = x.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, 800); gr.addColorStop(0, '#3a4a5a'); gr.addColorStop(1, '#0a1018'); x.fillStyle = gr; x.fillRect(-60, -60, W + 120, H + 120); for (let i = 0; i < 30; i++) coin(x, Math.random() * W, Math.random() * H, 20 + Math.random() * 30, '', '', Math.random() < 0.5 ? 'oro' : 'plata', 1); }, 12);
}, draw(t, f) {
  const st = seg(t, 0.5, 0.9), flip = seg(t, 1.8, 4.6);
  if (t < 1.8) {
    g.drawImage(this.desk, 0, 0);
    coin(g, W / 2, H * 0.62, 110, st < 1 ? '2 REALES' : 'REPÚBLICA DE COLOMBIA', st < 1 ? 'VII' : '8 R', 'plata', 1);
    const y = lerp(-120, H * 0.62 - 150, E.i(st)) - (t > 0.9 ? E.o(seg(t, 0.9, 1.5)) * 220 : 0);
    g.save(); g.translate(W / 2, y); g.fillStyle = '#5a3418'; g.fillRect(-16, -200, 32, 160); g.fillStyle = '#8a1a1a'; g.beginPath(); g.arc(0, 0, 70, 0, 7); g.fill(); g.fillStyle = '#b02a2a'; g.beginPath(); g.arc(0, 0, 54, 0, 7); g.fill(); g.restore();
    if (t > 0.9 && t < 1.4) glow(W / 2, H * 0.62, 240, '255,255,220', 0.7 * (1 - seg(t, 0.9, 1.4)));
    if (t > 0.95) { g.save(); g.globalAlpha = seg(t, 0.95, 1.2); g.textAlign = 'center'; g.font = '700 30px Cardo'; g.fillStyle = '#ffe9a8'; g.shadowColor = '#000'; g.shadowBlur = 12; g.fillText('8 Reales · República de Colombia · 1820', W / 2, H * 0.62 + 160); g.restore(); }
  } else {
    g.drawImage(this.vault, 0, 0);
    const B = [[['#c8a050', '#8a6a2a'], '1', 'PESO ORO · BOLÍVAR Y SANTANDER'], [['#c04a8a', '#7a2a6a'], '10.000', 'POLICARPA SALAVARRIETA'], [['#a0b84a', '#5a7a2a'], '1.000', 'JORGE ELIÉCER GAITÁN'], [['#9a5ac8', '#5a2a8a'], '50.000', 'GABRIEL GARCÍA MÁRQUEZ']];
    const n = B.length, pos = flip * (n - 1) + 0.0001, i0 = Math.min(n - 1, Math.floor(pos)), fr = pos - i0;
    for (let k = n - 1; k >= 0; k--) { const d = k - pos; if (d < -1 || d > 2.2) continue; const x = W / 2 + d * 260, sc = 1 - Math.min(1, Math.abs(d)) * 0.35, a = 1 - Math.min(1, Math.abs(d) * 0.6); g.save(); g.globalAlpha = cl(a, 0, 1); g.filter = Math.abs(d) > 0.4 ? 'blur(' + Math.round(Math.abs(d) * 4) + 'px)' : 'none'; bill(g, x, H * 0.6, 620 * sc, B[k][0], B[k][1], B[k][2], d * 0.12); g.restore(); }
    if (flip >= 1) glow(W / 2, H * 0.6, 420, '200,160,255', 0.25);
  }
  vignette(0.55); caption(t, this.dur, this.label, this.text, 1.6); grain(f); fades(t, this.dur);
} };
/* 4 · Casa de Moneda → Botero */
S['moneda-botero'] = { dur: 6.3, label: 'Capítulo 5 · Museo Botero', text: '¿Y quién pinta a los que nunca salen en los billetes?', setup() {
  this.vault = blurred((x) => { const gr = x.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, 800); gr.addColorStop(0, '#3a2a4a'); gr.addColorStop(1, '#0a0812'); x.fillStyle = gr; x.fillRect(-60, -60, W + 120, H + 120); }, 6);
  this.studio = blurred((x) => { x.fillStyle = '#e8c89a'; x.fillRect(-60, -60, W + 120, H + 120); x.fillStyle = '#c84a6a'; x.fillRect(-60, -60, W / 2 + 60, H + 120); x.fillStyle = '#5a5ab0'; x.fillRect(W / 2, -60, W / 2 + 60, H + 120); }, 14);
  this.barrio = blurred((x) => houses(x, 7), 9);
}, draw(t, f) {
  if (t < 2.0) {
    g.drawImage(this.vault, 0, 0); const zk = seg(t, 0, 1.1), z = 1 + E.io(zk) * 1.6; g.save(); g.translate(W / 2, H * 0.56); g.scale(z, z); g.translate(112 * E.io(zk), 0); bill(g, 0, 0, 560, ['#9a5ac8', '#5a2a8a'], '50.000', 'GABRIEL GARCÍA MÁRQUEZ'); g.restore();
    const ik = seg(t, 1.15, 1.9), inf = ik > 0 ? E.back(ik) : 0; if (ik > 0) { const rx = 40 + 300 * inf, ry = 46 + 230 * inf, cx = W / 2, cy = H * 0.56; const fg = g.createRadialGradient(cx - rx * 0.3, cy - ry * 0.3, 10, cx, cy, Math.max(rx, ry)); fg.addColorStop(0, '#f4c89a'); fg.addColorStop(1, '#c8865a'); g.fillStyle = fg; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.fill();
      g.fillStyle = '#2a1a10'; g.beginPath(); g.arc(cx - rx * 0.3, cy - ry * 0.12, 4 + 6 * inf, 0, 7); g.arc(cx + rx * 0.3, cy - ry * 0.12, 4 + 6 * inf, 0, 7); g.fill(); g.fillStyle = 'rgba(220,90,90,.35)'; g.beginPath(); g.arc(cx - rx * 0.45, cy + ry * 0.15, 20 * inf, 0, 7); g.arc(cx + rx * 0.45, cy + ry * 0.15, 20 * inf, 0, 7); g.fill(); g.fillStyle = '#9a3a3a'; g.fillRect(cx - 14 * inf, cy + ry * 0.35, 28 * inf, 6); g.fillStyle = '#2a1a10'; g.beginPath(); g.ellipse(cx, cy - ry * 0.62, rx * 0.8, ry * 0.4, 0, Math.PI, 0); g.fill(); }
  } else if (t < 3.7) {
    g.drawImage(this.studio, 0, 0); const k = E.back(seg(t, 2.05, 3.3));
    mandolin(g, W / 2, H * 0.62, 0.95, 0.7 + k * 0.75, -0.18);
    g.save(); g.globalAlpha = seg(t, 2.5, 2.9); g.textAlign = 'center'; g.font = '700 28px Cardo'; g.fillStyle = '#fff'; g.shadowColor = '#000'; g.shadowBlur = 10; g.fillText('1957 · un agujero demasiado pequeño', W / 2, H - 70); g.restore();
    if (t < 2.3) { g.fillStyle = 'rgba(232,176,122,' + (1 - seg(t, 2.0, 2.3)) + ')'; g.fillRect(0, 0, W, H); }
  } else {
    g.drawImage(this.barrio, 0, 0); const k = E.back(seg(t, 3.7, 4.7));
    chela(g, W / 2, H * 0.96, 1.25, 0.6 + 0.45 * k, t);
    if (t < 4.0) { g.fillStyle = 'rgba(255,255,255,' + (1 - seg(t, 3.7, 4.0)) + ')'; g.fillRect(0, 0, W, H); }
  }
  vignette(0.5); caption(t, this.dur, this.label, this.text, 2.1); grain(f); fades(t, this.dur);
} };
/* 5 · Botero → MAMBO */
S['botero-mambo'] = { dur: 5.6, label: 'Capítulo 6 · Museo de Arte Moderno', text: 'Mirar distinto también es un acto de rebeldía.', setup() {
  this.barrio = blurred((x) => houses(x, 7), 12);
  this.bricks = blurred((x) => { x.fillStyle = '#5a2a18'; x.fillRect(-60, -60, W + 120, H + 120); bricks(x, -60, -60, W + 120, H + 120, 3); x.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 0; i < 6; i++) x.fillRect(i * 230 + 40, 0, 90, H); }, 9);
}, draw(t, f) {
  const def = seg(t, 0.4, 1.8), geo = seg(t, 1.8, 3.0), wall = seg(t, 2.8, 4.0);
  g.drawImage(this.barrio, 0, 0); g.globalAlpha = E.io(wall); g.drawImage(this.bricks, 0, 0); g.globalAlpha = 1;
  const cols = ['#e86a8a', '#f2c84a', '#4a8ad0', '#5ab07a', '#f08a3a', '#1a1a1a'];
  if (def < 1) chela(g, W / 2, H * 0.96, 1.25, 1.05 - 0.55 * E.io(def), t);
  const R = rng(9);
  for (let i = 0; i < 18; i++) {
    const a = R() * 6.28, r0 = 60 + R() * 120, cs = lerp(140, 92, E.io(wall)), tx = W / 2 + ((i % 6) - 2.5) * cs, ty = H * 0.56 + (Math.floor(i / 6) - 1) * cs, sx = W / 2 + Math.cos(a) * r0 * 0.6, sy = H * 0.6 + Math.sin(a) * r0;
    const k = E.io(geo);
    const x = lerp(sx, tx, k), y = lerp(sy, ty, k), s = lerp(def > 0.6 ? 40 * def : 0, cs - 4, k);
    if (s <= 1) continue; g.save(); g.translate(x, y); g.rotate((1 - k) * (i - 9) * 0.2);
    g.fillStyle = cols[i % 6]; if (i % 4 === 0) { g.beginPath(); g.arc(0, 0, s / 2, 0, 7); g.fill(); } else g.fillRect(-s / 2, -s / 2, s, s * (i % 3 ? 1 : 0.5));
    g.restore();
  }
  if (wall > 0) { const fw = 6 * 92 + 40, fh = 3 * 92 + 40, a = E.o(wall); g.save(); g.globalAlpha = a; g.strokeStyle = '#f2eadc'; g.lineWidth = 16; g.strokeRect(W / 2 - fw / 2, H * 0.56 - fh / 2, fw, fh); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2; g.strokeRect(W / 2 - fw / 2 + 9, H * 0.56 - fh / 2 + 9, fw - 18, fh - 18); g.restore(); glow(W / 2, 80, 500, '255,240,210', 0.12 * a); }
  if (wall > 0.4) { g.save(); g.globalAlpha = seg(t, 3.4, 3.9); g.textAlign = 'center'; g.font = '700 30px Cardo'; g.fillStyle = '#ffe9d0'; g.shadowColor = '#000'; g.shadowBlur = 12; g.fillText('Ladrillo, luz y espacio: el edificio de Rogelio Salmona', W / 2, H - 80); g.restore(); }
  vignette(0.5); caption(t, this.dur, this.label, this.text, 0.7); grain(f); fades(t, this.dur);
} };
/* 6 · MAMBO → Antimuseo */
S['mambo-antimuseo'] = { dur: 5.8, label: 'Capítulo 7 · Antimuseo', text: '«Si algo le incomoda, no se preocupe: lo guardamos.»', setup() {
  this.hall = blurred((x) => { x.fillStyle = '#4a2010'; x.fillRect(-60, -60, W + 120, H + 120); bricks(x, -60, -60, W + 120, H * 0.7, 5); x.fillStyle = '#c8b8a0'; x.fillRect(-60, H * 0.72, W + 120, H); [[260, '#d8603a'], [640, '#3a6ab0'], [1020, '#e8c040']].forEach(([cx, c]) => { x.fillStyle = '#f2eadc'; x.fillRect(cx - 110, 160, 220, 260); x.fillStyle = c; x.fillRect(cx - 90, 180, 180, 220); }); }, 9);
}, draw(t, f) {
  const slam = seg(t, 0.5, 0.75), gray = seg(t, 1.2, 2.2), drip = seg(t, 1.6, 3.4), signs = seg(t, 2.8, 3.8);
  g.save(); g.filter = 'grayscale(' + Math.round(gray * 100) + '%) contrast(' + (1 + gray * 0.4) + ')'; g.drawImage(this.hall, 0, 0); g.restore();
  const [sx, sy] = shake(t, 0.75, 16, 0.3); g.save(); g.translate(sx, sy);
  if (t > 0.5) { const sc = lerp(2.2, 1, E.o(slam)); g.save(); g.filter = 'grayscale(' + Math.round(gray * 100) + '%)'; stamp(g, W / 2, H * 0.52, sc, slam, 'APROBADO'); g.restore(); }
  g.restore();
  if (drip > 0) { const R = rng(12); g.fillStyle = '#0a0a0a'; g.fillRect(0, 0, W, 60 * E.o(drip)); for (let i = 0; i < 26; i++) { const x = R() * W, w = 16 + R() * 34, h = (60 + R() * 380) * E.io(seg(drip, R() * 0.4, 1)); g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.arc(x + w / 2, h, w / 2, Math.PI, 0, true); g.lineTo(x + w, 0); g.fill(); } }
  if (signs > 0) {
    const k = E.back(signs);
    g.save(); g.translate(0, (1 - k) * 200);
    g.strokeStyle = '#7a1018'; g.lineWidth = 10; g.beginPath(); g.moveTo(180, 600); g.quadraticCurveTo(W / 2, 680, W - 180, 600); g.stroke();
    [180, W - 180].forEach((x) => { g.fillStyle = '#c9a23a'; g.fillRect(x - 6, 560, 12, 160); g.beginPath(); g.arc(x, 556, 14, 0, 7); g.fill(); });
    [['SILENCIO, POR FAVOR', 300, 300, -0.05], ['SEA SIEMPRE EDUCADO', 980, 330, 0.06]].forEach(([s, x, y, a]) => { g.save(); g.translate(x, y + Math.sin(t * 3 + x) * 4); g.rotate(a + Math.sin(t * 2.5 + x) * 0.03); g.fillStyle = '#f2f2f2'; g.fillRect(-190, -40, 380, 80); g.strokeStyle = '#0a0a0a'; g.lineWidth = 4; g.strokeRect(-182, -32, 364, 64); g.fillStyle = '#0a0a0a'; g.font = '700 30px Courier'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 2); g.restore(); });
    g.restore();
  }
  vignette(0.55); caption(t, this.dur, this.label, this.text, 1.1); grain(f); fades(t, this.dur);
} };
/* 7 · Antimuseo → Minecraft */
S['antimuseo-minecraft'] = { dur: 6, label: 'Capítulo 8 · Museo sin censura', text: 'Lo que no dejan exhibir, se construye bloque por bloque.', setup() {
  this.room = blurred((x) => { x.fillStyle = '#e8e8e8'; x.fillRect(-60, -60, W + 120, H + 120); x.fillStyle = '#0a0a0a'; x.fillRect(-60, H * 0.75, W + 120, H); for (let i = 0; i < 5; i++) { x.fillStyle = '#cfcfcf'; x.fillRect(i * 300, 100, 180, 240); } }, 10);
  this.sky = blurred((x) => { const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#6aa8e8'); gr.addColorStop(1, '#b8d8f0'); x.fillStyle = gr; x.fillRect(-60, -60, W + 120, H + 120); for (let i = 0; i < 9; i++) { x.fillStyle = 'rgba(255,255,255,.9)'; x.fillRect(i * 160 + 20, 80 + (i % 3) * 50, 120, 36); } for (let i = 0; i < 40; i++) iso(x, (i % 10) * 140 + 70, 470 + Math.floor(i / 10) * 70, 70, '#5aa03a', '#7a5a3a', '#5a4028'); }, 10);
}, draw(t, f) {
  const crack = seg(t, 0.4, 1.0), shatter = seg(t, 1.0, 2.6), build = seg(t, 2.4, 4.0), hammer = seg(t, 3.8, 5.6);
  g.drawImage(this.room, 0, 0); g.globalAlpha = E.io(seg(t, 2.0, 3.0)); g.drawImage(this.sky, 0, 0); g.globalAlpha = 1;
  const fx = W / 2, fy = H * 0.5, fw = 440, fh = 300;
  if (shatter <= 0) { g.fillStyle = '#1a1a1a'; g.fillRect(fx - fw / 2 - 18, fy - fh / 2 - 18, fw + 36, fh + 36); g.fillStyle = '#9a9a9a'; g.fillRect(fx - fw / 2, fy - fh / 2, fw, fh); g.fillStyle = '#5a5a5a'; g.beginPath(); g.arc(fx, fy - 10, 70, 0, 7); g.fill(); g.fillRect(fx - 110, fy + 60, 220, 90); g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.moveTo(fx - fw / 2, fy - fh / 2); g.lineTo(fx - fw / 2 + 140, fy - fh / 2); g.lineTo(fx - fw / 2, fy + 40); g.fill();
    if (crack > 0) { g.strokeStyle = '#fff'; g.lineWidth = 2.5; const R = rng(4); for (let i = 0; i < 9; i++) { const a = R() * 6.28, L = 260 * crack * (0.5 + R() * 0.5); g.beginPath(); g.moveTo(fx + 30, fy - 20); let px = fx + 30, py = fy - 20; for (let k = 1; k <= 4; k++) { px += Math.cos(a + (R() - 0.5) * 0.6) * L / 4; py += Math.sin(a + (R() - 0.5) * 0.6) * L / 4; g.lineTo(px, py); } g.stroke(); } } }
  const R = rng(21), cols = [['#9a9aa2', '#6a6a72', '#4a4a52'], ['#b0b0b8', '#7a7a82', '#5a5a62'], ['#8a8a92', '#5a5a62', '#3a3a42']];
  for (let i = 0; i < 40; i++) {
    const sx = fx - fw / 2 + R() * fw, sy = fy - fh / 2 + R() * fh, vx = (R() - 0.5) * 500, vy = -R() * 300;
    const tx = 340 + (i % 8) * 86 + (Math.floor(i / 8) % 2) * 43, ty = 430 + Math.floor(i / 8) * 43;
    const u = shatter, b = E.io(seg(build, (i / 40) * 0.5, 0.5 + (i / 40) * 0.5));
    if (u <= 0) continue;
    const px = sx + vx * u, py = sy + vy * u + 700 * u * u, x = lerp(px, tx, b), y = lerp(py, ty, b), s = lerp(14, 43, b);
    if (b < 0.05) { g.save(); g.translate(x, y); g.rotate(u * 10 + i); g.fillStyle = 'rgba(230,240,245,.85)'; g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.8, s * 0.6); g.lineTo(-s * 0.7, s * 0.5); g.fill(); g.restore(); }
    else { const c = cols[i % 3], h = hammer > 0 && Math.floor(hammer * 7) % 8 === i % 8 ? 1 : 0; iso(g, x, y - h * 6, s, c[0], c[1], c[2]); if (h) glow(x, y, 30, '255,220,140', 0.6); }
  }
  if (hammer > 0) { const hx = 340 + (Math.floor(hammer * 7) % 8) * 86, hy = 400 - Math.abs(Math.sin(hammer * 7 * Math.PI)) * 120; g.save(); g.translate(hx + 30, hy); g.rotate(-0.6 + Math.abs(Math.sin(hammer * 7 * Math.PI)) * 0.8); g.fillStyle = '#7a5a3a'; g.fillRect(-6, -10, 12, 110); g.fillStyle = '#5a5a62'; g.fillRect(-34, -34, 68, 30); g.restore();
    g.save(); g.globalAlpha = seg(t, 4.2, 4.7); g.textAlign = 'center'; g.font = '700 30px Cardo'; g.fillStyle = '#fff'; g.shadowColor = '#000'; g.shadowBlur = 12; g.fillText('Fragmentos: 37 toneladas de armas fundidas, martilladas por mujeres víctimas', W / 2, H - 60); g.restore(); }
  vignette(0.5); caption(t, this.dur, this.label, this.text, 0.9); grain(f); fades(t, this.dur);
} };
/* 8 · Minecraft → Tesoro */
const MCOL = ['#7fb3d5', '#e8b64c', '#c9573f', '#e9ff6d', '#d9693f', '#e0838f', '#b36bff', '#8fbf7a'];
S['minecraft-tesoro'] = { dur: 6.4, label: 'Fin de la ruta', text: 'La memoria también es una forma de resistencia.', setup() {
  this.blocks = blurred((x) => { x.fillStyle = '#6aa8e8'; x.fillRect(-60, -60, W + 120, H + 120); for (let i = 0; i < 80; i++) iso(x, (i % 12) * 120 + 20, 260 + Math.floor(i / 12) * 60, 60, '#5aa03a', '#7a5a3a', '#5a4028'); }, 8);
  this.parch = blurred((x) => { const gr = x.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, 800); gr.addColorStop(0, '#f3e3b5'); gr.addColorStop(1, '#b99a5e'); x.fillStyle = gr; x.fillRect(-60, -60, W + 120, H + 120); }, 4);
}, draw(t, f) {
  const up = seg(t, 0, 1.2), path = seg(t, 1.0, 3.6), open = seg(t, 3.8, 4.8);
  g.drawImage(this.parch, 0, 0);
  if (up < 1) { g.save(); g.globalAlpha = 1 - E.io(up); const z = 1 + up * 0.6; g.translate(W / 2, H / 2); g.scale(1 / z, 1 / z); g.drawImage(this.blocks, -W / 2, -H / 2); g.restore(); }
  const pts = [[150, 330], [280, 220], [410, 360], [540, 240], [670, 380], [800, 260], [930, 390], [1030, 280]];
  g.save(); g.strokeStyle = 'rgba(138,106,58,.6)'; g.lineWidth = 5; g.setLineDash([3, 14]); g.lineCap = 'round'; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.lineTo(1120, 500); g.stroke(); g.restore();
  const n = path * pts.length;
  g.save(); g.strokeStyle = '#b0382a'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length && i <= n; i++) { const k = cl(n - i + 1); const a = pts[i - 1], b = pts[i]; g.lineTo(lerp(a[0], b[0], k), lerp(a[1], b[1], k)); } g.stroke(); g.restore();
  pts.forEach((p, i) => { const on = n >= i; g.fillStyle = on ? MCOL[i] : '#c9b48a'; g.strokeStyle = '#3b2a14'; g.lineWidth = 4; g.beginPath(); g.arc(p[0], p[1], on ? 22 : 16, 0, 7); g.fill(); g.stroke(); if (on) glow(p[0], p[1], 50, '255,230,150', 0.35); g.fillStyle = '#3b2a14'; g.font = '700 20px Cardo'; g.textAlign = 'center'; g.fillText(String(i + 1), p[0], p[1] + 7); });
  if (t > 3.4) { const k = E.back(seg(t, 3.4, 4.0)); g.save(); g.translate(1110, 580); g.scale(k, k); glow(0, -40, 260, '255,220,120', 0.5 * open); chest(g, 0, 0, 0.75, open); if (open > 0.3) { const b = E.o(seg(t, 4.3, 5.2)); book(g, 0, -40 - b * 120, 0.42 + b * 0.25, 0, 1); } g.restore(); }
  vignette(0.4); caption(t, this.dur, this.label, this.text, 4.4); grain(f); fades(t, this.dur, 0.5);
} };
window.SCENES = S;
window.renderFrame = (name, i) => { const sc = S[name]; if (!sc._ok) { sc.setup && sc.setup(); sc._ok = true; } g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none'; g.clearRect(0, 0, W, H); sc.draw(i / FPS, i); };
