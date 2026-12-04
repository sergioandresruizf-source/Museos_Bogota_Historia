// ===== RECURSOS: imágenes, texturas dibujadas por código ("gen:...") y fotogramas del jefe =====
// Normalmente no necesitas tocar este archivo. Las texturas "gen:" se dibujan aquí píxel a píxel,
// así funcionan aunque abras index.html sin servidor.
const RECURSOS = (() => {
  const TS = 128;   // tamaño de las texturas de suelo y techo
  const imgs = {}, gen = {}, pix = {};
  const cargar = ruta => imgs[ruta] || (imgs[ruta] = Object.assign(new Image(), { src: ruta }));
  const lista = d => !!d && (d instanceof HTMLCanvasElement || (d.complete && d.naturalWidth > 0));
  const ancho = d => d.naturalWidth || d.width, alto = d => d.naturalHeight || d.height;
  const rgba = (r, g, b, a = 255) => ((a << 24) | (Math.max(0, Math.min(255, b | 0)) << 16) | (Math.max(0, Math.min(255, g | 0)) << 8) | Math.max(0, Math.min(255, r | 0))) >>> 0;
  function azar(semilla) {   // números pseudoaleatorios repetibles (mulberry32)
    let s = semilla >>> 0;
    return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  // Lienzo de píxeles con utilidades de dibujo
  function lienzo(w, h) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'), im = g.createImageData(w, h), d = new Uint32Array(im.data.buffer);
    const P = {
      w, h, d,
      set(x, y, col) { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < w && y < h) d[y * w + x] = col; },
      rect(x0, y0, x1, y1, col) {
        for (let y = Math.max(0, y0 | 0); y <= Math.min(h - 1, y1 | 0); y++)
          for (let x = Math.max(0, x0 | 0); x <= Math.min(w - 1, x1 | 0); x++) d[y * w + x] = typeof col === 'function' ? col(x, y) : col;
      },
      elipse(cx, cy, rx, ry, col) {
        for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
          for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
            const u = (x + .5 - cx) / rx, v = (y + .5 - cy) / ry;
            if (u * u + v * v <= 1) P.set(x, y, typeof col === 'function' ? col(x, y, u, v) : col);
          }
      },
      poli(pts, col) {   // polígono relleno (barrido por filas)
        const ys = pts.map(p => p[1]), y0 = Math.floor(Math.min(...ys)), y1 = Math.ceil(Math.max(...ys));
        for (let y = y0; y <= y1; y++) {
          const cy = y + .5, xs = [];
          for (let i = 0; i < pts.length; i++) {
            const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
            if ((ay <= cy && by > cy) || (by <= cy && ay > cy)) xs.push(ax + (cy - ay) / (by - ay) * (bx - ax));
          }
          xs.sort((a, b) => a - b);
          for (let k = 0; k + 1 < xs.length; k += 2)
            for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) P.set(x, y, typeof col === 'function' ? col(x, y) : col);
        }
      },
      linea(x0, y0, x1, y1, col) {
        const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
        for (let i = 0; i <= n; i++) P.set(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), col);
      },
      fin() { g.putImageData(im, 0, 0); return c; }
    };
    return P;
  }
  const ruido = (r, g, b, k, rnd) => () => { const f = 1 + (rnd() - .5) * k; return rgba(r * f, g * f, b * f); };
  // ladrillo a la vista de las fachadas de Salmona: hiladas de 8 px; se repite cada 64 px (igual que la textura "fachada")
  function ladrillos(P, x0, y0, x1, y1, R) {
    P.rect(x0, y0, x1, y1, (x, y) => {
      const f = y >> 3, yy = y & 7, off = (f & 1) * 8, xx = (x + off) & 15;
      if (yy >= 6 || xx >= 14) { const m = .92 + R() * .12; return rgba(132 * m, 112 * m, 98 * m); }   // mortero
      const id = ((f & 7) * 5 + (((x + off) >> 4) & 3) * 3) % 8, v = (.84 + id * .035) * (.95 + R() * .1);
      return rgba(176 * v, 90 * v, 58 * v);
    });
  }
  // texto sobre una textura ya dibujada (letreros, pendones)
  function rotulo(c, txt, x, y, px, col, sombra, alinear = 'center') {
    const g = c.getContext('2d'); g.font = `bold ${px}px Arial, sans-serif`; g.textAlign = alinear; g.textBaseline = 'middle';
    if (sombra) { g.fillStyle = sombra; g.fillText(txt, x + 1, y + 1); }
    g.fillStyle = col; g.fillText(txt, x, y);
    return c;
  }
  function pendon(fondo, dibujo) {   // pendón vertical colgado sobre el ladrillo (textura estirada: 64 × 128 = todo el alto del muro)
    const P = lienzo(64, 128), R = azar(83);
    ladrillos(P, 0, 0, 63, 127, R);
    P.rect(17, 3, 46, 3, rgba(60, 60, 64)); P.rect(31, 0, 32, 3, rgba(60, 60, 64));   // varilla
    P.rect(18, 4, 45, 102, rgba(...fondo)); P.rect(46, 6, 47, 104, rgba(70, 40, 28)); P.rect(20, 103, 47, 104, rgba(70, 40, 28));   // tela y sombra
    if (dibujo) dibujo(P);
    return P.fin();
  }
  // cuadros pequeños para las rejillas de la bodega
  const cuadroGeometrico = (P, x0, y0, x1, y1) => {
    const w = x1 - x0, h = y1 - y0;
    P.rect(x0, y0, x1, y1, rgba(232, 120, 40)); P.rect(x0, y0 + h * .3, x1, y0 + h * .55, rgba(20, 20, 24));
    for (let k = 0; k < 4; k++) P.rect(x0 + k * w / 4, y0 + h * .3 + k * 2, x0 + k * w / 4 + w / 8, y0 + h * .55, rgba(40, 150, 70));
    P.rect(x0, y0 + h * .55, x1, y0 + h * .75, rgba(40, 70, 170)); P.elipse((x0 + x1) / 2, y0 + h * .86, w * .35, h * .1, rgba(210, 30, 40));
  };
  const cuadroPaisaje = (P, x0, y0, x1, y1) => {
    P.rect(x0, y0, x1, y1, (x, y) => y < (y0 + y1) / 2 ? rgba(120, 160, 200) : rgba(80, 120, 60));
    P.elipse(x0 + (x1 - x0) * .7, y0 + 6, 3, 3, rgba(250, 230, 150));
  };
  const cuadroRojo = (P, x0, y0, x1, y1) => { P.rect(x0, y0, x1, y1, rgba(170, 30, 36)); P.rect(x0 + 4, y0 + 8, x1 - 4, y0 + 12, rgba(240, 230, 210)); P.elipse((x0 + x1) / 2, (y0 + y1) / 2 + 8, 5, 5, rgba(20, 20, 24)); };
  function rejilla(R, cuadros) {   // rejilla metálica de la bodega con marco de madera y obras colgadas
    const P = lienzo(64, 128);
    P.rect(0, 0, 63, 127, (x, y) => (x % 4 === 0 || y % 4 === 0) ? rgba(84, 86, 90) : rgba(30, 30, 34));
    P.rect(0, 0, 3, 127, rgba(168, 98, 46)); P.rect(60, 0, 63, 127, rgba(150, 86, 40)); P.rect(0, 0, 63, 4, rgba(168, 98, 46)); P.rect(0, 120, 63, 127, rgba(120, 70, 34));
    P.rect(1, 0, 1, 127, rgba(214, 140, 76));
    for (const [x0, y0, x1, y1, dib] of cuadros) {
      P.rect(x0 - 2, y0 - 2, x1 + 2, y1 + 2, rgba(26, 20, 16)); dib(P, x0, y0, x1, y1);
      P.linea((x0 + x1) >> 1, y0 - 2, (x0 + x1) >> 1, y0 - 8, rgba(200, 200, 206));   // gancho
    }
    return P.fin();
  }
  function escenario(logo) {   // muro del escenario: paneles acústicos de madera y el frente de la tarima
    const P = lienzo(64, 128), R = azar(121);
    P.rect(0, 0, 63, 99, (x, y) => { const v = (x % 8 < 1 ? .7 : 1) * (.9 + (R() - .5) * .1); return rgba(112 * v, 74 * v, 46 * v); });
    P.rect(0, 100, 63, 103, rgba(180, 130, 80)); P.rect(0, 104, 63, 127, (x, y) => rgba(70, 46, 30));
    if (logo) { P.rect(8, 30, 55, 62, rgba(240, 238, 230)); P.rect(8, 30, 55, 31, rgba(255, 255, 250)); }
    const c = P.fin();
    if (logo) { rotulo(c, 'MAMBO', 32, 42, 12, '#1a1a1a'); rotulo(c, 'AUDITORIO', 32, 54, 6, '#7a2a1e'); }
    return c;
  }
  function edificio(muro, vidrio, marco, tienda, letrero, R) {   // fachada de enfrente: dos pisos de ventanas y un local abajo
    const P = lienzo(64, 128);
    P.rect(0, 0, 63, 127, ruido(...muro, .08, R));
    P.rect(0, 0, 63, 3, rgba(muro[0] * .7, muro[1] * .7, muro[2] * .7));                       // cornisa
    for (const y0 of [12, 46]) for (const x0 of [6, 36]) {
      P.rect(x0, y0, x0 + 21, y0 + 24, rgba(...marco));
      P.rect(x0 + 2, y0 + 2, x0 + 19, y0 + 22, (x, y) => (x + y) % 11 < 2 ? rgba(vidrio[0] + 50, vidrio[1] + 50, vidrio[2] + 50) : rgba(...vidrio));
      P.rect(x0 + 10, y0 + 2, x0 + 11, y0 + 22, rgba(...marco));
    }
    P.rect(0, 80, 63, 87, rgba(...letrero));                                                     // aviso del local
    P.rect(4, 90, 59, 127, rgba(...tienda));
    for (let y = 92; y < 128; y += 3) P.rect(4, y, 59, y, rgba(tienda[0] * .8, tienda[1] * .8, tienda[2] * .8));
    P.rect(0, 88, 63, 89, rgba(60, 60, 62));
    return P.fin();
  }

  // ---------- TEXTURAS GENERADAS ----------
  const GEN = {
    puerta() {   // puerta doble de madera (64 × 80 = 1 × 1,25 casillas)
      const P = lienzo(64, 80), R = azar(7);
      P.rect(0, 0, 63, 79, (x, y) => { const v = .82 + .18 * Math.sin(x * .9 + Math.sin(y * .15) * 2) + (R() - .5) * .12; return rgba(92 * v, 58 * v, 34 * v); });
      for (const x0 of [3, 34]) {
        for (const [y0, y1] of [[6, 34], [40, 68]]) {
          P.rect(x0 + 3, y0, x0 + 24, y1, (x, y) => { const v = .9 + (R() - .5) * .1; return rgba(78 * v, 48 * v, 28 * v); });
          P.rect(x0 + 3, y0, x0 + 24, y0, rgba(40, 24, 14)); P.rect(x0 + 3, y0, x0 + 3, y1, rgba(40, 24, 14));
          P.rect(x0 + 3, y1, x0 + 24, y1, rgba(140, 96, 60)); P.rect(x0 + 24, y0, x0 + 24, y1, rgba(140, 96, 60));
        }
      }
      P.rect(31, 0, 32, 79, rgba(28, 16, 10));                     // junta central
      P.rect(0, 0, 1, 79, rgba(40, 26, 16)); P.rect(62, 0, 63, 79, rgba(40, 26, 16)); P.rect(0, 0, 63, 1, rgba(40, 26, 16));
      for (const x of [27, 36]) { P.rect(x, 32, x + 1, 46, rgba(214, 172, 74)); P.rect(x, 32, x, 46, rgba(250, 220, 130)); }   // tiradores de bronce
      P.rect(2, 72, 61, 79, (x, y) => rgba(150 - (y - 72) * 6, 150 - (y - 72) * 6, 156 - (y - 72) * 6));                  // placa metálica
      P.rect(2, 72, 61, 72, rgba(200, 200, 205));
      return P.fin();
    },
    marco() {   // jamba metálica de la puerta (el "DOORTRAK" de DOOM)
      const P = lienzo(64, 64), R = azar(3);
      P.rect(0, 0, 63, 63, ruido(104, 106, 112, .12, R));
      for (let x = 0; x < 64; x += 8) { P.rect(x, 0, x, 63, rgba(62, 64, 70)); P.rect(x + 1, 0, x + 1, 63, rgba(150, 152, 160)); }
      for (let y = 6; y < 64; y += 16) for (let x = 4; x < 64; x += 8) P.set(x, y, rgba(190, 190, 196));
      return P.fin();
    },
    ventana() {   // ventanal (estirado a todo el alto): el vidrio deja ver la ciudad
      const P = lienzo(64, 128), R = azar(11);
      const muro = ruido(236, 233, 224, .05, R), alu = rgba(196, 200, 206), aluO = rgba(118, 122, 130), aluC = rgba(236, 238, 242);
      P.rect(0, 0, 63, 7, muro); P.rect(0, 103, 63, 127, muro);
      P.rect(0, 10, 63, 98, (x, y) => rgba(185, 215, 240, 26 + ((x + y * 2) % 37 < 3 ? 40 : 0)));   // vidrio con reflejos
      P.rect(0, 8, 63, 9, alu); P.rect(0, 8, 63, 8, aluC); P.rect(0, 44, 63, 46, alu); P.rect(0, 44, 63, 44, aluC); P.rect(0, 46, 63, 46, aluO);
      for (const [x, c] of [[0, aluO], [1, aluC], [2, alu], [61, alu], [62, aluC], [63, aluO]]) P.rect(x, 8, x, 102, c);
      P.rect(0, 99, 63, 102, rgba(214, 214, 208)); P.rect(0, 99, 63, 99, rgba(250, 250, 246)); P.rect(0, 102, 63, 102, rgba(160, 160, 154));
      return P.fin();
    },
    // ---------- SÓTANO (según la planta y las fotos del PDF) ----------
    rejilla1() { return rejilla(azar(111), [[10, 22, 54, 84, cuadroGeometrico]]); },   // bodega: rejilla con obras colgadas (Fig. 19)
    rejilla2() { return rejilla(azar(113), [[8, 14, 30, 46, cuadroPaisaje], [34, 30, 56, 88, cuadroRojo], [10, 60, 28, 92, cuadroGeometrico]]); },
    escenario() { return escenario(false); },   // auditorio: frente del escenario y paneles de madera
    escenario_logo() { return escenario(true); },
    escalera() {   // escalera central en diagonal: antepecho blanco con pasamanos de madera oscura (Fig. 9 del PDF)
      const P = lienzo(64, 128), R = azar(123);
      P.rect(0, 0, 63, 127, (x, y) => { const v = .55 + .2 * (y / 70); return rgba(150 * v, 146 * v, 140 * v); });   // hueco de la escalera
      for (let y = 6; y < 72; y += 9) { P.rect(0, y, 63, y + 1, rgba(214, 210, 202)); P.rect(0, y + 2, 63, y + 2, rgba(90, 88, 84)); }   // peldaños
      P.rect(0, 72, 63, 127, ruido(236, 233, 224, .05, R));                                              // antepecho
      P.rect(0, 72, 63, 79, rgba(58, 36, 24)); P.rect(0, 72, 63, 72, rgba(104, 70, 48)); P.rect(0, 80, 63, 81, rgba(180, 176, 168));   // pasamanos
      return P.fin();
    },
    porton() {   // portón de la zona de descargue
      const P = lienzo(64, 128), R = azar(115);
      P.rect(0, 0, 63, 127, ruido(150, 150, 148, .1, R));
      P.rect(4, 16, 59, 27, rgba(230, 190, 40)); for (let x = 4; x < 60; x += 8) P.poli([[x, 16], [x + 4, 16], [x, 27], [x - 4, 27]], rgba(24, 24, 24));
      P.rect(4, 30, 59, 127, (x, y) => (y - 30) % 6 < 1 ? rgba(96, 98, 104) : (y - 30) % 6 < 2 ? rgba(176, 178, 184) : rgba(140, 142, 148));
      P.rect(0, 28, 3, 127, rgba(70, 70, 74)); P.rect(60, 28, 63, 127, rgba(70, 70, 74)); P.rect(26, 118, 37, 121, rgba(60, 60, 64));
      return rotulo(P.fin(), 'DESCARGUE', 32, 9, 7, '#2a2a2a');
    },
    casilleros() {   // vestier de los empleados
      const P = lienzo(64, 128), R = azar(117);
      P.rect(0, 0, 63, 127, ruido(236, 233, 224, .05, R));
      for (const x0 of [2, 22, 42]) {
        P.rect(x0, 26, x0 + 19, 125, rgba(92, 112, 132)); P.rect(x0, 26, x0 + 19, 27, rgba(140, 160, 180)); P.rect(x0 + 19, 26, x0 + 19, 125, rgba(52, 64, 78));
        for (let y = 34; y < 46; y += 3) P.rect(x0 + 5, y, x0 + 14, y, rgba(52, 64, 78));
        P.rect(x0 + 15, 70, x0 + 16, 80, rgba(200, 204, 210));
      }
      return P.fin();
    },
    puerta_banos() {   // puerta de los baños del hall
      const P = lienzo(64, 128), R = azar(119);
      P.rect(0, 0, 63, 127, ruido(236, 233, 224, .05, R));
      P.rect(12, 46, 51, 127, rgba(96, 92, 88)); P.rect(14, 48, 49, 127, rgba(132, 126, 118)); P.rect(42, 86, 45, 90, rgba(210, 200, 170));
      P.rect(18, 24, 45, 40, rgba(30, 80, 150));
      for (const cx of [25, 38]) { P.elipse(cx, 28, 2, 2, rgba(255, 255, 255)); P.rect(cx - 2, 31, cx + 2, 37, rgba(255, 255, 255)); }
      P.poli([[35, 37], [38, 30], [41, 37]], rgba(255, 255, 255)); P.rect(31, 26, 31, 38, rgba(255, 255, 255));
      return P.fin();
    },
    luz() {   // techo con panel de luz
      const P = lienzo(TS, TS), R = azar(13);
      P.rect(0, 0, TS - 1, TS - 1, ruido(230, 230, 226, .04, R));
      P.rect(0, 0, TS - 1, 0, rgba(168, 168, 164)); P.rect(0, 0, 0, TS - 1, rgba(168, 168, 164));
      P.rect(0, 64, TS - 1, 64, rgba(180, 180, 176)); P.rect(64, 0, 64, TS - 1, rgba(180, 180, 176));
      P.rect(22, 34, 105, 93, rgba(176, 176, 172));
      P.rect(25, 37, 102, 90, (x, y) => (y - 37) % 9 === 0 ? rgba(236, 236, 226) : rgba(255, 254, 242));
      return P.fin();
    },
    claraboya() {   // techo de vidrio del Patio Cubierto
      const P = lienzo(TS, TS), R = azar(17);
      P.rect(0, 0, TS - 1, TS - 1, (x, y) => { const v = y / TS; const nube = Math.sin(x * .07 + y * .03) + Math.sin(x * .021 - y * .05) > 1.3; return nube ? rgba(236, 244, 252) : rgba(150 + 50 * v, 196 + 30 * v, 238 + 12 * v); });
      for (const [a, b] of [[0, 5], [61, 66], [122, 127]]) { P.rect(a, 0, b, TS - 1, rgba(238, 238, 232)); P.rect(0, a, TS - 1, b, rgba(238, 238, 232)); }
      P.rect(0, 5, TS - 1, 5, rgba(170, 170, 166)); P.rect(5, 0, 5, TS - 1, rgba(170, 170, 166));
      return P.fin();
    },
    techo_boveda() {   // techo de hormigón de la bóveda
      const P = lienzo(TS, TS), R = azar(19);
      P.rect(0, 0, TS - 1, TS - 1, ruido(84, 80, 78, .16, R));
      for (const a of [0, 64]) { P.rect(a, 0, a + 9, TS - 1, ruido(54, 50, 48, .1, R)); P.rect(0, a, TS - 1, a + 9, ruido(54, 50, 48, .1, R)); P.rect(a + 9, 0, a + 9, TS - 1, rgba(110, 104, 100)); }
      return P.fin();
    },
    // --- respaldos de suelo/techo por si el navegador no deja leer los PNG (abriendo sin servidor) ---
    suelo_ladrillo() {
      const P = lienzo(TS, TS), R = azar(23);
      P.rect(0, 0, TS - 1, TS - 1, ruido(92, 86, 82, .2, R));
      for (let f = 0; f < 8; f++) for (let k = -1; k < 4; k++) {
        const x0 = k * 32 + (f % 2) * 16, v = .8 + R() * .3;
        P.rect(x0 + 2, f * 16 + 2, x0 + 29, f * 16 + 13, () => { const n = v * (.9 + R() * .2); return rgba(150 * n, 58 * n, 48 * n); });
      }
      return P.fin();
    },
    techo() {
      const P = lienzo(TS, TS), R = azar(29);
      P.rect(0, 0, TS - 1, TS - 1, ruido(232, 232, 228, .05, R));
      for (const a of [0, 64]) { P.rect(a, 0, a + 1, TS - 1, rgba(160, 160, 156)); P.rect(0, a, TS - 1, a + 1, rgba(160, 160, 156)); }
      return P.fin();
    },
    concreto() {
      const P = lienzo(TS, TS), R = azar(31);
      P.rect(0, 0, TS - 1, TS - 1, ruido(150, 150, 148, .14, R));
      for (const a of [0, 64]) { P.rect(a, 0, a, TS - 1, rgba(112, 112, 110)); P.rect(0, a, TS - 1, a, rgba(112, 112, 110)); }
      return P.fin();
    },

    // ---------- ENTRADA, SALIDA Y EXTERIOR ----------
    fachada() { const P = lienzo(64, 64); ladrillos(P, 0, 0, 63, 63, azar(81)); return P.fin(); },
    puerta_vidrio() {   // hoja de la puerta principal (64 × 80 = 1 × 1,25 casillas): vidrio con el vestíbulo iluminado detrás
      const P = lienzo(64, 80), alu = rgba(186, 190, 198), aluO = rgba(110, 114, 122);
      P.rect(0, 0, 63, 79, alu);
      P.rect(3, 3, 30, 72, (x, y) => { const t = y / 72; return rgba(255 - t * 40, 232 - t * 50, 184 - t * 60); });
      P.rect(33, 3, 60, 72, (x, y) => { const t = y / 72; return rgba(255 - t * 40, 232 - t * 50, 184 - t * 60); });
      for (const x0 of [3, 33]) for (let i = 0; i < 9; i++) P.linea(x0 + 4 + i, 3, x0 + i - 4, 72, rgba(255, 250, 236));   // reflejo
      P.rect(31, 0, 32, 79, aluO); P.rect(0, 73, 63, 79, aluO); P.rect(0, 0, 63, 2, rgba(220, 222, 228));
      for (const x of [24, 38]) P.rect(x, 30, x + 1, 50, rgba(70, 72, 78));                        // tiradores
      return rotulo(P.fin(), 'MAMBO', 32, 18, 9, 'rgba(60,40,30,.85)');
    },
    puerta_salida() {   // puertas de vidrio del Hall vistas desde dentro (se ve la calle) con el aviso de SALIDA
      const P = lienzo(64, 128), R = azar(85), alu = rgba(186, 190, 198), aluO = rgba(110, 114, 122);
      P.rect(0, 0, 63, 127, ruido(236, 233, 224, .05, R));
      P.rect(4, 46, 59, 127, alu);
      P.rect(7, 49, 30, 124, rgba(205, 228, 245, 70)); P.rect(33, 49, 56, 124, rgba(205, 228, 245, 70));   // vidrio: deja ver el cielo y la calle
      for (const x0 of [7, 33]) for (let i = 0; i < 6; i++) P.linea(x0 + 3 + i, 49, x0 + i - 3, 124, rgba(255, 255, 255, 120));
      P.rect(31, 46, 32, 127, aluO); P.rect(4, 46, 59, 47, rgba(220, 222, 228));
      for (const x of [25, 38]) P.rect(x, 80, x + 1, 98, rgba(70, 72, 78));
      P.rect(16, 24, 47, 38, rgba(16, 120, 60)); P.rect(17, 25, 46, 37, rgba(26, 160, 82));          // aviso verde
      return rotulo(P.fin(), 'SALIDA', 32, 31.5, 8, '#fff');
    },
    pendon_mambo() {   // pendón turquesa del MAMBO (como en la fachada real)
      return pendon([238, 242, 240], P => { P.rect(18, 4, 21, 102, rgba(0, 150, 160)); P.rect(42, 4, 45, 102, rgba(0, 150, 160)); });
    },
    pendon_rojo() {   // pendón de exposición
      return pendon([190, 30, 40], P => {
        P.elipse(32, 34, 9, 9, rgba(245, 238, 230)); P.poli([[22, 60], [42, 52], [42, 58], [22, 66]], rgba(20, 20, 24));
        P.poli([[22, 74], [42, 66], [42, 72], [22, 80]], rgba(20, 20, 24)); P.rect(22, 88, 41, 92, rgba(245, 238, 230));
      });
    },
    pendon_blanco() {   // pendón de exposición
      return pendon([242, 240, 234], P => {
        P.rect(22, 14, 41, 44, rgba(36, 70, 170)); P.elipse(34, 52, 8, 8, rgba(240, 196, 40)); P.rect(22, 66, 41, 70, rgba(200, 40, 40));
        P.rect(22, 76, 34, 79, rgba(40, 40, 44)); P.rect(22, 84, 39, 87, rgba(40, 40, 44));
      });
    },
    letrero_mambo() {   // letras de bronce sobre el ladrillo, junto a la entrada
      const P = lienzo(64, 128); ladrillos(P, 0, 0, 63, 127, azar(87));
      P.rect(3, 58, 60, 86, rgba(40, 30, 26)); P.rect(4, 59, 59, 85, rgba(70, 52, 40));
      const c = P.fin(); rotulo(c, 'MAMBO', 32, 68, 15, '#e7c27a', '#1a120c');
      rotulo(c, 'MUSEO DE ARTE MODERNO', 32, 79, 5, '#e7c27a');
      return c;
    },
    biblioteca() {   // Biblioteca Nacional: muro crema con ventanas de marco rojizo
      const P = lienzo(64, 128), R = azar(89);
      P.rect(0, 0, 63, 127, ruido(228, 212, 168, .06, R)); P.rect(0, 0, 63, 4, rgba(196, 180, 140));
      for (const y0 of [12, 56]) for (const x0 of [8, 38]) {
        P.rect(x0, y0, x0 + 17, y0 + 32, rgba(122, 52, 40));
        P.rect(x0 + 2, y0 + 2, x0 + 15, y0 + 30, (x, y) => (x - y) % 9 === 0 ? rgba(150, 170, 190) : rgba(74, 92, 112));
        P.rect(x0 + 2, y0 + 15, x0 + 15, y0 + 16, rgba(122, 52, 40));
      }
      P.rect(0, 104, 63, 127, ruido(150, 146, 136, .1, R)); P.rect(0, 104, 63, 105, rgba(110, 106, 98));   // zócalo de piedra
      return P.fin();
    },
    valla() {   // valla de obra (la parte de arriba es transparente: se ve el cielo)
      const P = lienzo(64, 128);
      P.rect(0, 0, 63, 127, 0);
      P.rect(0, 62, 63, 127, (x, y) => x % 16 === 0 ? rgba(20, 90, 110) : rgba(40, 150 - (y - 62) * .3, 178));
      P.rect(0, 62, 63, 68, (x, y) => ((x + y) >> 2) % 2 ? rgba(240, 200, 30) : rgba(24, 24, 24));
      for (const x of [0, 31, 63]) P.rect(x, 58, x, 127, rgba(90, 90, 96));
      return P.fin();
    },
    reja() {   // reja negra con seto (Parque de la Independencia); el resto es transparente
      const P = lienzo(64, 128), R = azar(91);
      P.rect(0, 0, 63, 127, 0);
      for (let x = 3; x < 64; x += 8) { P.rect(x, 44, x + 1, 127, rgba(30, 32, 34)); P.rect(x, 41, x + 1, 43, rgba(60, 62, 66)); }
      P.rect(0, 48, 63, 49, rgba(30, 32, 34)); P.rect(0, 118, 63, 119, rgba(30, 32, 34));
      for (let i = 0; i < 26; i++) { const x = R() * 64, r = 6 + R() * 7; P.elipse(x, 104 + R() * 8, r, r * .8, () => rgba(40 + R() * 30, 96 + R() * 40, 44 + R() * 20)); }
      P.rect(0, 112, 63, 127, (x, y) => rgba(42 + R() * 20, 90 + R() * 30, 42));
      return P.fin();
    },
    edificio1() { return edificio([150, 72, 56], [60, 74, 92], [226, 222, 214], [120, 122, 126], [30, 80, 160], azar(93)); },
    edificio2() { return edificio([222, 212, 190], [70, 110, 150], [120, 90, 70], [180, 200, 214], [200, 40, 40], azar(95)); },
    edificio3() { return edificio([150, 152, 156], [40, 56, 80], [90, 92, 98], [90, 92, 96], [240, 190, 40], azar(97)); },
    asfalto() { const P = lienzo(TS, TS), R = azar(99); P.rect(0, 0, TS - 1, TS - 1, ruido(74, 76, 80, .22, R)); return P.fin(); },
    asfalto_linea() {   // línea central amarilla discontinua
      const P = lienzo(TS, TS), R = azar(99); P.rect(0, 0, TS - 1, TS - 1, ruido(74, 76, 80, .22, R));
      P.rect(0, 58, 71, 69, ruido(226, 190, 60, .1, R)); return P.fin();
    },
    cebra() {   // paso de cebra
      const P = lienzo(TS, TS), R = azar(99); P.rect(0, 0, TS - 1, TS - 1, ruido(74, 76, 80, .22, R));
      P.rect(0, 16, TS - 1, 79, ruido(232, 232, 226, .06, R)); return P.fin();
    },

    // ---------- SPRITES ----------
    arbol() {   // árbol del andén
      const P = lienzo(48, 96), R = azar(101);
      P.rect(21, 50, 26, 95, (x, y) => rgba(x === 21 ? 70 : 100, x === 21 ? 48 : 70, 42));
      P.linea(24, 62, 14, 46, rgba(90, 62, 38)); P.linea(24, 58, 34, 44, rgba(90, 62, 38));
      for (const [cx, cy, rx, ry] of [[24, 30, 20, 22], [13, 40, 12, 12], [35, 40, 12, 12], [24, 14, 14, 12]])
        P.elipse(cx, cy, rx, ry, (x, y, u, v) => { const k = .7 + .3 * (1 - v) * .5 + (R() - .5) * .25 - u * .08; return rgba(52 * k, 118 * k, 50 * k); });
      return P.fin();
    },
    pino() {   // pino alto, como los de la calle 24 frente a la Biblioteca Nacional
      const P = lienzo(32, 112), R = azar(103);
      P.rect(14, 96, 17, 111, rgba(86, 60, 40));
      for (let y = 2; y < 100; y++) {
        const a = 2 + (y / 100) * 12 + Math.sin(y * .7) * 1.5;
        P.rect(16 - a, y, 15 + a, y, (x) => { const k = .75 + (R() - .5) * .3 - (x - 16) * .012; return rgba(30 * k, 82 * k, 48 * k); });
      }
      return P.fin();
    },
    farol() {   // farol de la calle
      const P = lienzo(20, 96);
      P.rect(9, 10, 10, 91, rgba(44, 48, 54)); P.rect(9, 10, 9, 91, rgba(96, 100, 108));
      P.rect(6, 90, 13, 95, rgba(40, 42, 46)); P.rect(6, 90, 13, 90, rgba(90, 92, 98));
      P.linea(10, 10, 15, 4, rgba(44, 48, 54)); P.linea(10, 11, 15, 5, rgba(44, 48, 54));
      P.rect(13, 3, 19, 5, rgba(52, 56, 62)); P.rect(14, 6, 18, 8, rgba(255, 240, 190));
      return P.fin();
    },
    escultura() {   // escultura de acero oxidado frente a la fachada (como en la foto de la fachada del PDF)
      const P = lienzo(40, 96), oxido = (x, y) => { const v = .8 + .2 * Math.sin(x * .8 + y * .2); return rgba(104 * v, 58 * v, 38 * v); };
      P.rect(8, 88, 31, 95, rgba(70, 66, 62)); P.rect(8, 88, 31, 88, rgba(120, 116, 110));
      P.rect(13, 36, 19, 87, oxido); P.rect(21, 30, 27, 87, oxido); P.rect(13, 36, 13, 87, rgba(150, 90, 58));
      P.poli([[6, 22], [20, 12], [34, 22], [20, 32]], oxido); P.poli([[10, 8], [22, 0], [36, 10], [24, 18]], oxido);
      P.linea(6, 22, 20, 12, rgba(160, 96, 62)); P.linea(10, 8, 22, 0, rgba(160, 96, 62));
      return P.fin();
    },
    atril() {   // tótem con información
      const P = lienzo(32, 48);
      P.rect(8, 44, 23, 47, rgba(46, 46, 52)); P.rect(8, 44, 23, 44, rgba(92, 92, 100));
      P.rect(14, 22, 17, 43, rgba(70, 70, 78)); P.rect(14, 22, 14, 43, rgba(110, 110, 120));
      P.rect(3, 4, 28, 22, rgba(34, 34, 40)); P.rect(4, 5, 27, 21, rgba(240, 238, 230)); P.rect(4, 5, 27, 5, rgba(255, 255, 250));
      P.elipse(16, 12, 5.5, 5.5, rgba(36, 92, 176)); P.rect(15, 9, 16, 9, rgba(255, 255, 255)); P.rect(15, 11, 16, 15, rgba(255, 255, 255));
      for (const y of [18, 20]) P.rect(7, y, 24, y, rgba(150, 150, 156));
      return P.fin();
    },
    banca() {   // banca de museo
      const P = lienzo(64, 20);
      for (const [y0, y1] of [[3, 5], [7, 9]]) { P.rect(2, y0, 61, y1, rgba(156, 104, 58)); P.rect(2, y0, 61, y0, rgba(196, 140, 84)); }
      P.rect(2, 10, 61, 11, rgba(98, 62, 34));
      for (const x of [6, 54]) { P.rect(x, 12, x + 3, 18, rgba(42, 42, 48)); P.rect(x - 1, 19, x + 4, 19, rgba(30, 30, 34)); P.rect(x, 12, x, 18, rgba(90, 90, 98)); }
      return P.fin();
    },
    silla() {   // silla del auditorio vista desde atrás
      const P = lienzo(24, 30);
      P.rect(4, 0, 19, 19, rgba(24, 28, 40));
      P.rect(5, 1, 18, 18, (x, y) => { const v = .78 + .22 * Math.sin((x - 4) / 15 * Math.PI); return rgba(64 * v, 78 * v, 108 * v); });
      P.rect(0, 12, 3, 21, rgba(44, 44, 48)); P.rect(20, 12, 23, 21, rgba(44, 44, 48));
      P.rect(4, 20, 19, 23, rgba(52, 62, 88)); P.rect(8, 24, 15, 29, rgba(36, 36, 40));
      return P.fin();
    },
    podio() {   // atril de madera del escenario
      const P = lienzo(24, 44);
      P.poli([[3, 8], [21, 8], [18, 43], [6, 43]], (x, y) => rgba(120 - y, 78 - y * .6, 46 - y * .3));
      P.rect(2, 6, 22, 9, rgba(150, 104, 64)); P.rect(9, 18, 15, 22, rgba(230, 200, 120));
      P.linea(16, 6, 19, 0, rgba(40, 40, 44)); P.rect(18, 0, 20, 1, rgba(20, 20, 22));
      return P.fin();
    },
    lampara() {   // lámpara de pie (brilla sola)
      const P = lienzo(16, 64);
      P.poli([[4, 0], [12, 0], [15, 13], [1, 13]], (x, y) => rgba(255, 238 - y * 3, 186 - y * 5));
      P.rect(1, 13, 15, 14, rgba(170, 130, 70));
      P.rect(7, 15, 8, 60, rgba(52, 52, 58)); P.rect(7, 15, 7, 60, rgba(98, 98, 106));
      P.rect(3, 60, 12, 63, rgba(40, 40, 44)); P.rect(3, 60, 12, 60, rgba(90, 90, 96));
      return P.fin();
    },
    caja() {   // caja de embalaje de obras
      const P = lienzo(48, 40), R = azar(37);
      P.rect(0, 0, 47, 39, ruido(178, 138, 84, .14, R));
      P.rect(0, 0, 47, 1, rgba(120, 88, 50)); P.rect(0, 38, 47, 39, rgba(110, 80, 46)); P.rect(0, 0, 1, 39, rgba(120, 88, 50)); P.rect(46, 0, 47, 39, rgba(110, 80, 46));
      for (const y of [13, 26]) P.rect(2, y, 45, y, rgba(132, 98, 58));
      for (let i = 0; i < 44; i++) { const x = 2 + i, y = 37 - Math.round(i * 35 / 43); P.rect(x, y - 1, x, y + 1, rgba(146, 108, 62)); }
      P.rect(6, 4, 22, 10, rgba(186, 42, 38)); P.rect(7, 5, 21, 9, rgba(178, 138, 84)); P.rect(9, 7, 19, 7, rgba(186, 42, 38));
      for (const x of [32, 39]) { P.rect(x, 4, x + 1, 10, rgba(30, 24, 20)); P.rect(x - 2, 6, x + 3, 6, rgba(30, 24, 20)); P.rect(x - 1, 5, x + 2, 5, rgba(30, 24, 20)); }
      return P.fin();
    },
    cubierta() {   // escultura tapada con una sábana
      const P = lienzo(40, 56);
      P.rect(8, 46, 31, 55, rgba(70, 70, 76)); P.rect(8, 46, 31, 46, rgba(120, 120, 128));
      const tela = (x, y) => { const v = .82 + .12 * Math.sin(x * .9 + y * .12) - (x - 20) * .006; return rgba(228 * v, 224 * v, 214 * v); };
      P.elipse(20, 11, 9, 10, tela); P.poli([[11, 12], [29, 12], [36, 46], [4, 46]], tela);
      for (const x of [13, 19, 25, 31]) P.linea(x - 1, 20, x + (x - 20) * .3, 45, rgba(176, 172, 162));
      return P.fin();
    },
    // --- objetos de la sección secreta ---
    botiquin() {
      const P = lienzo(28, 20);
      P.rect(10, 1, 17, 3, rgba(70, 70, 76));
      P.rect(1, 4, 26, 19, rgba(110, 110, 112)); P.rect(2, 5, 25, 18, rgba(238, 238, 232)); P.rect(2, 16, 25, 18, rgba(196, 196, 190));
      P.rect(11, 6, 16, 16, rgba(208, 24, 24)); P.rect(6, 9, 21, 13, rgba(208, 24, 24)); P.rect(11, 6, 16, 6, rgba(255, 90, 90)); P.rect(6, 9, 10, 9, rgba(255, 90, 90));
      return P.fin();
    },
    armadura() {   // chaleco verde (como en DOOM)
      const P = lienzo(32, 26);
      const verde = (x, y) => { const v = 1.15 - x / 40 + ((x === 15 || x === 16) ? -.25 : 0); return rgba(46 * v, 160 * v, 52 * v); };
      P.poli([[3, 2], [11, 2], [13, 7], [18, 7], [20, 2], [28, 2], [31, 10], [27, 12], [27, 25], [4, 25], [4, 12], [0, 10]], rgba(12, 52, 14));
      P.poli([[4, 3], [10, 3], [12, 8], [19, 8], [21, 3], [27, 3], [29, 9], [26, 11], [26, 24], [5, 24], [5, 11], [2, 9]], verde);
      P.rect(7, 14, 24, 15, rgba(26, 100, 30)); P.rect(7, 19, 24, 20, rgba(26, 100, 30));
      return P.fin();
    },
    municion() {   // caja de cartuchos
      const P = lienzo(28, 20);
      for (let i = 0; i < 5; i++) { const x = 3 + i * 5; P.rect(x, 1, x + 3, 9, rgba(196, 30, 30)); P.rect(x, 1, x, 9, rgba(250, 96, 90)); P.rect(x, 1, x + 3, 1, rgba(120, 16, 16)); }
      P.rect(1, 8, 26, 19, rgba(70, 30, 20)); P.rect(2, 9, 25, 18, rgba(150, 44, 32)); P.rect(2, 12, 25, 15, rgba(226, 192, 116)); P.rect(2, 9, 25, 9, rgba(196, 80, 60));
      return P.fin();
    },
    arma() {   // escopeta tirada en el suelo
      const P = lienzo(56, 16);
      P.rect(2, 4, 40, 5, rgba(64, 64, 72)); P.rect(2, 4, 40, 4, rgba(120, 120, 132));
      P.rect(12, 7, 38, 8, rgba(50, 50, 56));
      P.rect(20, 6, 32, 9, rgba(134, 82, 42)); for (let x = 22; x < 32; x += 3) P.rect(x, 6, x, 9, rgba(96, 58, 28));
      P.rect(38, 4, 45, 10, rgba(46, 46, 52)); P.rect(38, 4, 45, 4, rgba(96, 96, 106));
      P.poli([[45, 5], [55, 3], [55, 13], [45, 10]], rgba(140, 90, 46)); P.linea(45, 5, 55, 3, rgba(186, 128, 70));
      P.rect(40, 11, 42, 12, rgba(40, 40, 44));
      return P.fin();
    },
    bola() { return bola(0); }, bola2() { return bola(1); },
    impacto0() { return estallido(0); }, impacto1() { return estallido(1); }, impacto2() { return estallido(2); },
    humo0() { return nube(0, [235, 235, 230]); }, humo1() { return nube(1, [190, 190, 186]); }, humo2() { return nube(2, [150, 150, 146]); },
    sangre0() { return nube(0, [220, 30, 30]); }, sangre1() { return nube(1, [170, 16, 16]); }, sangre2() { return nube(2, [120, 8, 8]); }
  };
  function bola(k) {   // proyectil del jefe
    const P = lienzo(24, 24), R = azar(41 + k);
    P.elipse(12, 12, 11, 11, (x, y, u, v) => {
      const r = Math.hypot(u, v) + (R() - .5) * .25;
      if (r > .95) return 0;
      if (r < .3) return rgba(255, 255, 214);
      if (r < .5) return rgba(255, 226, 90);
      if (r < .72) return rgba(255, 140, 30);
      return rgba(214, 46, 20, 230);
    });
    return P.fin();
  }
  function estallido(k) {
    const P = lienzo(32, 32), R = azar(53 + k), r0 = 5 + k * 5;
    P.elipse(16, 16, r0 + 4, r0 + 4, (x, y, u, v) => {
      const r = Math.hypot(u, v) + (R() - .5) * .3;
      if (r > .98) return 0;
      if (k === 2) return r < .6 ? rgba(120, 40, 20, 150) : rgba(80, 30, 20, 110);
      return r < .4 ? rgba(255, 250, 200) : r < .7 ? rgba(255, 170, 40) : rgba(220, 60, 20, 220);
    });
    return P.fin();
  }
  function nube(k, [r, g, b]) {
    const P = lienzo(12, 12), R = azar(61 + k), rad = 2.5 + k * 1.4;
    P.elipse(6, 6, rad, rad, () => R() < .8 - k * .2 ? rgba(r, g, b, 230 - k * 60) : 0);
    return P.fin();
  }

  // ---------- CIELO (Bogotá: cerros orientales y la Calle 26) ----------
  // Panorama que se ve por las ventanas y sobre los patios al aire libre (como el cielo de DOOM).
  let cieloC = null;
  function cielo() {
    if (cieloC) return cieloC;
    const W = 1024, H = 256, hz = 128, P = lienzo(W, H), R = azar(71);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const t = Math.min(1, y / hz);
      P.d[y * W + x] = rgba(70 + 120 * t, 118 + 100 * t, 196 + 44 * t);
    }
    for (let i = 0; i < 26; i++) {   // nubes
      const cx = R() * W, cy = 12 + R() * 70, rx = 20 + R() * 46, ry = 5 + R() * 9;
      for (let j = 0; j < 5; j++) P.elipse((cx + (R() - .5) * rx) % W, cy + (R() - .5) * ry, rx * (.4 + R() * .4), ry * (.6 + R() * .5), rgba(244, 246, 250));
    }
    const per = (x, f, s) => Math.sin(x / W * Math.PI * 2 * f + s);
    for (let x = 0; x < W; x++) {   // cerros: lejanos (azulados) y cercanos (verdes)
      const a = hz - 34 - 18 * per(x, 2, .5) - 9 * per(x, 5, 1.2) - 4 * per(x, 13, 2);
      for (let y = Math.floor(a); y < hz + 6; y++) P.set(x, y, rgba(112, 146, 156));
      const b = hz - 16 - 10 * per(x, 3, 2.1) - 5 * per(x, 9, .3) - 2 * per(x, 23, 1);
      for (let y = Math.floor(b); y < hz + 8; y++) P.set(x, y, rgba(62 - (y - b) * .3, 104 - (y - b) * .5, 70 - (y - b) * .3));
    }
    for (let x = 0; x < W;) {   // edificios
      const w = 8 + Math.floor(R() * 22), h = 6 + Math.floor(R() * 34), tono = R();
      const col = tono < .45 ? [150, 82, 62] : tono < .8 ? [170, 168, 172] : [214, 206, 190];
      P.rect(x, hz + 10 - h, x + w - 1, hz + 26, (px, py) => rgba(col[0] * (px === x ? .8 : 1), col[1] * (px === x ? .8 : 1), col[2] * (px === x ? .8 : 1)));
      for (let wy = hz + 13 - h; wy < hz + 24; wy += 4) for (let wx = x + 2; wx < x + w - 2; wx += 3) P.set(wx, wy, R() < .5 ? rgba(250, 232, 160) : rgba(60, 70, 90));
      x += w + Math.floor(R() * 4);
    }
    for (let x = 0; x < W; x += 2) { const r = 3 + R() * 6; P.elipse(x * 7 % W, hz + 28 + R() * 6, r, r * .8, rgba(48 + R() * 20, 98 + R() * 30, 52)); }   // árboles
    P.rect(0, hz + 36, W - 1, hz + 62, rgba(70, 72, 78));                     // Calle 26
    for (let x = 0; x < W; x += 24) P.rect(x, hz + 48, x + 11, hz + 49, rgba(236, 236, 220));
    P.rect(0, hz + 63, W - 1, H - 1, (x, y) => rgba(150 - (y - hz - 63) * .4, 146 - (y - hz - 63) * .4, 136 - (y - hz - 63) * .4));
    for (let x = 0; x < W; x += 16) P.rect(x, hz + 63, x, H - 1, rgba(120, 118, 110));
    const c = P.fin();
    cieloC = { c, w: W, h: H, pix: new Uint32Array(P.d) };
    return cieloC;
  }

  // ---------- ARMA EN PRIMERA PERSONA (escopeta) ----------
  let armaC = null;
  function arma() {
    if (armaC) return armaC;
    const cuadro = (bombeo, fuego) => {
      const P = lienzo(80, 84), b = bombeo ? 6 : 0;
      const piel = (x, y) => rgba(222 - (x % 3 === 0 ? 14 : 0), 164 - (y % 4 === 0 ? 12 : 0), 118);
      P.poli([[37, 24], [43, 24], [47, 66], [33, 66]], rgba(70, 72, 82));
      P.linea(37, 24, 33, 66, rgba(150, 154, 166)); P.linea(39, 24, 37, 66, rgba(112, 114, 124)); P.linea(43, 24, 47, 66, rgba(36, 36, 42));
      P.rect(38, 21, 42, 23, rgba(206, 206, 196)); P.rect(37, 24, 43, 25, rgba(40, 40, 46));
      P.poli([[31, 37 + b], [49, 37 + b], [52, 56 + b], [28, 56 + b]], rgba(144, 88, 46));
      for (let y = 40 + b; y < 56 + b; y += 3) P.linea(30, y, 50, y, rgba(102, 60, 30));
      P.linea(31, 37 + b, 28, 56 + b, rgba(184, 122, 70));
      P.poli([[29, 60], [51, 60], [56, 84], [24, 84]], rgba(56, 58, 66)); P.linea(29, 60, 51, 60, rgba(104, 106, 116));
      P.rect(43, 64, 48, 69, rgba(24, 24, 28));
      P.elipse(29, 49 + b, 8, 10, piel); P.elipse(27, 52 + b, 7, 9, rgba(186, 130, 90));
      for (let i = 0; i < 3; i++) { P.rect(30, 41 + b + i * 4, 38, 43 + b + i * 4, piel); P.rect(30, 44 + b + i * 4, 38, 44 + b + i * 4, rgba(150, 96, 64)); }
      P.elipse(54, 78, 10, 9, piel); P.elipse(57, 81, 8, 7, rgba(186, 130, 90)); P.rect(46, 71, 52, 74, piel);
      if (fuego) {
        P.elipse(40, 12, 9, 8, (x, y, u, v) => { const r = Math.hypot(u, v); return r < .45 ? rgba(255, 255, 230) : r < .75 ? rgba(255, 220, 90) : rgba(255, 140, 30, 220); });
        for (const [dx, dy] of [[-12, -4], [12, -4], [-8, -10], [8, -10], [0, -12], [-13, 6], [13, 6]]) P.linea(40, 12, 40 + dx, 12 + dy, rgba(255, 200, 80));
        P.linea(37, 24, 43, 24, rgba(255, 210, 120));
      }
      return P.fin();
    };
    armaC = { quieta: cuadro(false, false), fuego: cuadro(false, true), bombeo: cuadro(true, false) };
    return armaC;
  }

  // ---------- JEFE: recorta cada cuadro de la hoja y vuelve transparente el fondo ----------
  function jefe(def) {
    const out = {}, img = cargar(def.imagen);
    let avisado = false;
    const procesar = () => {
      for (const [n, [x, y, w, h]] of Object.entries(def.cuadros)) {
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        const g = c.getContext('2d'); g.drawImage(img, x, y, w, h, 0, 0, w, h);
        try { quitarFondo(g, w, h); }
        catch (e) {   // sin servidor el navegador no deja leer los píxeles: recorte ovalado
          g.globalCompositeOperation = 'destination-in'; g.beginPath(); g.ellipse(w / 2, h * .54, w * .42, h * .46, 0, 0, Math.PI * 2); g.fill();
          if (!avisado) { avisado = true; console.warn('Jefe sin fondo transparente (abre el proyecto con Live Server):', def.imagen); }
        }
        out[n] = c;
      }
    };
    if (lista(img)) procesar(); else img.addEventListener('load', procesar);
    return out;
  }
  function quitarFondo(g, w, h) {
    const im = g.getImageData(0, 0, w, h), d = im.data, n = w * h;
    const borde = [];
    for (let x = 0; x < w; x++) borde.push(x, (h - 1) * w + x);
    for (let y = 0; y < h; y++) borde.push(y * w, y * w + w - 1);
    const med = k => { const v = borde.map(i => d[i * 4 + k]).sort((a, b) => a - b); return v[v.length >> 1]; };
    const fr = med(0), fg = med(1), fb = med(2), tol = 16;
    const fondo = i => Math.abs(d[i * 4] - fr) <= tol && Math.abs(d[i * 4 + 1] - fg) <= tol && Math.abs(d[i * 4 + 2] - fb) <= tol;
    const quita = new Uint8Array(n), cola = new Int32Array(n);
    let a = 0, b = 0;
    for (const i of borde) if (!quita[i] && fondo(i)) { quita[i] = 1; cola[b++] = i; }
    while (a < b) {   // relleno desde los bordes: todo el gris conectado es fondo
      const i = cola[a++], x = i % w;
      for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w])
        if (j >= 0 && j < n && !quita[j] && fondo(j)) { quita[j] = 1; cola[b++] = j; }
    }
    // se queda solo con la mancha más grande (quita motas sueltas de la compresión JPEG)
    const comp = new Int32Array(n).fill(-1); let mejor = -1, tamMejor = 0, id = 0;
    for (let s = 0; s < n; s++) {
      if (quita[s] || comp[s] >= 0) continue;
      a = 0; b = 0; cola[b++] = s; comp[s] = id;
      while (a < b) {
        const i = cola[a++], x = i % w;
        for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w])
          if (j >= 0 && j < n && !quita[j] && comp[j] < 0) { comp[j] = id; cola[b++] = j; }
      }
      if (b > tamMejor) { tamMejor = b; mejor = id; }
      id++;
    }
    // cierre morfológico (dilatar y erosionar 2 px): tapa agujeritos donde el pelo gris toca el fondo
    let m = new Uint8Array(n);
    for (let i = 0; i < n; i++) m[i] = !quita[i] && comp[i] === mejor ? 1 : 0;
    const pasada = (src, dil, horiz) => {
      const o = new Uint8Array(n), r = 2;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        let v = dil ? 0 : 1;
        for (let k = -r; k <= r; k++) {
          const xx = horiz ? x + k : x, yy = horiz ? y : y + k;
          const s = xx < 0 || yy < 0 || xx >= w || yy >= h ? 0 : src[yy * w + xx];
          if (dil ? s : !s) { v = dil ? 1 : 0; break; }
        }
        o[y * w + x] = v;
      }
      return o;
    };
    const cerrado = pasada(pasada(pasada(pasada(m, true, true), true, false), false, true), false, false);
    for (let i = 0; i < n; i++) if (!(m[i] || cerrado[i])) d[i * 4 + 3] = 0;
    g.putImageData(im, 0, 0);
  }

  // ---------- acceso común ----------
  function fuente(src) {   // imagen o lienzo listo para drawImage
    if (src && src.startsWith('gen:')) { const k = src.slice(4); return gen[k] || (gen[k] = GEN[k] ? GEN[k]() : GEN.concreto()); }
    return cargar(src);
  }
  const respaldo = { 'textures/suelos/ladrillo.png': 'suelo_ladrillo', 'textures/suelos/techo.png': 'techo', 'textures/suelos/concreto.png': 'concreto' };
  let avisoPix = false;
  function pixeles(src) {   // píxeles de una textura de suelo/techo (TS × TS); null mientras carga
    if (pix[src]) return pix[src];
    const d = fuente(src);
    const leer = dib => {
      const c = document.createElement('canvas'); c.width = c.height = TS;
      const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(dib, 0, 0, TS, TS);
      return new Uint32Array(g.getImageData(0, 0, TS, TS).data.buffer);
    };
    const gen2 = () => leer(fuente('gen:' + (respaldo[src] || 'concreto')));
    if (!lista(d)) return d.complete ? (pix[src] = gen2()) : null;   // imagen rota → textura de respaldo
    try { return pix[src] = leer(d); }
    catch (e) {
      if (!avisoPix) { avisoPix = true; console.warn('Suelo/techo con textura de respaldo (abre el proyecto con Live Server para usar los PNG):', src); }
      return pix[src] = gen2();
    }
  }
  const sombras = new WeakMap();
  function sombreado(d, f, col) {   // versión oscurecida de un sprite (f de 0 a 1), guardada en caché
    const k = Math.round(f * 10); if (k <= 0) return d;
    let m = sombras.get(d); if (!m) sombras.set(d, m = {});
    const clave = k + col;
    if (m[clave]) return m[clave];
    const c = document.createElement('canvas'); c.width = ancho(d); c.height = alto(d);
    const g = c.getContext('2d'); g.drawImage(d, 0, 0);
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(${col},${k / 10})`; g.fillRect(0, 0, c.width, c.height);
    return m[clave] = c;
  }
  return { TS, rgba, cargar, fuente, lista, ancho, alto, pixeles, cielo, arma, jefe, sombreado };
})();
