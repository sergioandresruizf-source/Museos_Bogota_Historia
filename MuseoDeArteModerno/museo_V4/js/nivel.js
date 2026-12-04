// ===== NIVEL: aquí editas pisos, mapas, salas, texturas, objetos y textos =====
// MÚSICA: una canción de la carpeta audio/ por área, y cada una de las 22 suena en al menos un área del recorrido.
// Cada área repite su canción en bucle. Una sala usa su "musica"; si no tiene, usa la del piso.
// Las áreas de MusicaMIMAMBO.pdf conservan una de las canciones que les daba el plan (comentario "plan: …");
// la otra pasó a un área que el plan no tenía (calle, salas del sótano, bóveda). Dos salas vecinas no comparten canción.
// audio/elevador.mp3 no es música: es el sonido del elevador (NIVEL.sonidoElevador).
const PISTA = {
  a_walk:         "audio/a_walk.mp3",           // Tycho – A Walk
  acid_rain:      "audio/acid_rain.mp3",        // Lorn – Acid Rain
  an_ending:      "audio/an_ending.mp3",        // Brian Eno – An Ending (Ascent)
  boc_1969:       "audio/boc_1969.mp3",         // Boards of Canada – 1969
  broken_date:    "audio/broken_date.mp3",      // Com Truise – Broken Date
  chrome_country: "audio/chrome_country.mp3",   // Oneohtrix Point Never – Chrome Country
  crystals:       "audio/crystals.mp3",         // M.O.O.N. – Crystals
  das_spiegel:    "audio/das_spiegel.mp3",      // The Chemical Brothers – Das Spiegel
  eutow:          "audio/eutow.mp3",            // Autechre – Eutow
  forgive:        "audio/forgive.mp3",          // Burial – Forgive
  halcyon:        "audio/halcyon.mp3",          // Orbital – Halcyon + On + On
  immunity:       "audio/immunity.mp3",         // Jon Hopkins – Immunity
  lesalpx:        "audio/lesalpx.mp3",          // Floating Points – LesAlpx
  looped:         "audio/looped.mp3",           // Kiasmos – Looped
  nightcall:      "audio/nightcall.mp3",        // Kavinsky – Nightcall
  repetition:     "audio/repetition.mp3",       // Max Cooper – Repetition
  resonance:      "audio/resonance.mp3",        // HOME – Resonance
  rhubarb:        "audio/rhubarb.mp3",          // Aphex Twin – Rhubarb
  solar_sailer:   "audio/solar_sailer.mp3",     // Daft Punk – Solar Sailer
  untravel:       "audio/untravel.mp3",         // Rival Consoles – Untravel
  vortex:         "audio/vortex.mp3",           // John Carpenter – Vortex
  xtal:           "audio/xtal.mp3"              // Aphex Twin – Xtal
};
const MUSICA = {
  calle:          [PISTA.nightcall],        // Exterior: Calle 24 y plazoleta del MAMBO
  // Sótano (semisótano)
  sotano_hall:    [PISTA.solar_sailer],     // Hall de entrada (plan: Tienda / Salida · Sótano, Solar Sailer / Das Spiegel)
  exposicion:     [PISTA.untravel],         // Sala de exposición
  auditorio:      [PISTA.halcyon],          // Auditorio
  proyecciones:   [PISTA.forgive],          // Sala de proyecciones
  deposito_norte: [PISTA.boc_1969],         // Depósito junto a la sala de exposición
  deposito_sur:   [PISTA.lesalpx],          // Depósito junto al vestier
  vestier:        [PISTA.das_spiegel],      // Vestier de empleados
  bodega:         [PISTA.eutow],            // Bodega de obras de arte
  boveda:         [PISTA.vortex],           // Bóveda secreta (pelea con el jefe)
  // Nivel 1
  hall:           [PISTA.a_walk],           // Hall (plan: Hall de Entrada, A Walk)
  marta_traba:    [PISTA.looped],           // Sala Marta Traba (plan: Halcyon / Looped)
  haime:          [PISTA.crystals],         // Sala Sonia y Carlos Haime (plan: Eutow / Crystals)
  fotografia:     [PISTA.repetition],       // Sala de Fotografía (plan: Espacio Experimental, Repetition / Forgive)
  multiple:       [PISTA.xtal],             // Salón Múltiple (plan: Xtal / LesAlpx)
  patio1:         [PISTA.an_ending],        // Patio de Esculturas I (plan: Patio de Esculturas, An Ending)
  patio2:         [PISTA.immunity],         // Patio de Esculturas II
  // Nivel 2
  triangulo:      [PISTA.rhubarb],          // Sala Triángulo · Sala Alejandro Obregón (plan: Rhubarb / Immunity)
  patio_cubierto: [PISTA.resonance],        // Patio Cubierto (plan: Escalera Central / Rampas, Resonance / 1969)
  // Nivel 3
  galeria:        [PISTA.broken_date],      // Galería Tercer Piso (plan: Pasillo Intermedio / Galería, Broken Date / Untravel)
  rojas:          [PISTA.acid_rain],        // Sala Carlos Rojas (plan: Acid Rain / Vortex)
  mirador:        [PISTA.chrome_country],   // Mirador (plan: Nightcall / Chrome Country)
  final:          [PISTA.an_ending]         // pantalla de agradecimiento (también suena en el Patio de Esculturas I)
};

const NIVEL = {
  nombre: 'Museo de Arte Moderno de Bogotá',
  // El juego empieza en la calle (piso 4, "Exterior"). Al cruzar la puerta principal ("@")
  // pasas al piso "museo" (Nivel 1) frente a la puerta "junto" ("^", la salida del museo).
  inicio: { piso: 4 },
  entrada: { museo: 1, junto: "^" },
  // RECORRIDO: orden en que se desbloquean los pisos (índices de "pisos"; el primero es el piso inicial).
  // Para ir al siguiente hay que ver CONFIG.umbralPiso de las obras del piso anterior o su obra "principal".
  // Al completar el último (el Sótano) se abre la puerta secreta "%".
  recorrido: [1, 2, 3, 0],   // Nivel 1 → Nivel 2 → Nivel 3 → Sótano
  suelo: "ladrillo",          // texturas por defecto de suelo y techo (cada piso o sala puede cambiarlas)
  techo: "techo",
  sonidoElevador: "audio/elevador.mp3",

  // LEYENDA del mapa (compartida por todos los pisos). "." o espacio = suelo.
  //   textura      nombre en "texturas"            interaccion  id en "interacciones" (se examina con E)
  //   puerta       true = puerta estilo DOOM (se abre con E y se cierra sola) · "secreta" = se abre al completar el Sótano
  //   alto         alto del hueco de la puerta (el muro llega a CONFIG.alturaTecho)
  //   estirar      la textura ocupa todo el alto del muro      ventana  se ve el cielo/la ciudad a través
  //   zocalo:false sin zócalo oscuro abajo
  leyenda: {
    "#": { textura: "yeso" },                         // muro blanco
    "L": { textura: "yeso" },                         // columnas y paneles
    "W": { textura: "madera" },
    "E": { textura: "elevador", interaccion: "elevador", pista: "Usar elevador", zocalo: false },
    "T": { textura: "placa", interaccion: "placa_piso", pista: "Leer placa" },    // lista de obras del piso (título y autor)
    "P": { textura: "placa", interaccion: "placa_piso", pista: "Leer placa" },
    "V": { textura: "ventana", interaccion: "calle26", pista: "Mirar por la ventana", estirar: true, ventana: true, zocalo: false },
    // --- sótano ---
    "/": { textura: "escalera", estirar: true, zocalo: false },     // escalera central en diagonal (antepecho y pasamanos)
    "[": { textura: "rejilla1", estirar: true, zocalo: false },     // rejillas de la bodega con obras colgadas
    "]": { textura: "rejilla2", estirar: true, zocalo: false },
    "<": { textura: "escenario", estirar: true, zocalo: false },    // escenario del auditorio
    ">": { textura: "escenario_logo", estirar: true, zocalo: false },
    "v": { textura: "porton", estirar: true, zocalo: false },       // portón de la zona de descargue
    "_": { textura: "casilleros", estirar: true, zocalo: false },   // casilleros del vestier
    "w": { textura: "puerta_banos", estirar: true, zocalo: false }, // baños del hall
    "+": { puerta: true, textura: "puerta", marco: "marco", alto: 1.25, pista: "Abrir puerta" },
    "%": { puerta: "secreta", textura: "yeso", alto: 1, marco: "piedra" },   // parece un muro más
    "&": { textura: "piedra", zocalo: false },        // muros de la bóveda secreta
    "$": { textura: "ladrillo", zocalo: false },      // pilares de la bóveda
    // --- entrada y salida del museo ---
    "^": { textura: "puerta_salida", interaccion: "salida", pista: "Salir del museo", estirar: true, ventana: true, zocalo: false },   // Nivel 1: misma función que el botón Salir
    "@": { puerta: true, textura: "puerta_vidrio", marco: "marco", dintel: "fachada", alto: 1.25, pista: "Entrar al museo" },   // calle: puerta principal
    // --- exterior (calle) ---
    "=": { textura: "fachada", zocalo: false },       // fachada de ladrillo a la vista (Salmona)
    "!": { textura: "pendon_mambo", estirar: true, zocalo: false },
    "(": { textura: "pendon_rojo", estirar: true, zocalo: false },
    ")": { textura: "pendon_blanco", estirar: true, zocalo: false },
    "{": { textura: "letrero_mambo", estirar: true, zocalo: false },
    ":": { textura: "biblioteca", estirar: true, zocalo: false },   // Biblioteca Nacional
    "*": { textura: "valla", estirar: true, ventana: true, zocalo: false },   // valla de obra (se ve el cielo por encima)
    "-": { textura: "reja", estirar: true, ventana: true, zocalo: false },    // reja del Parque de la Independencia
    "x": { textura: "edificio1", estirar: true, zocalo: false },   // edificios al otro lado de la calle
    "y": { textura: "edificio2", estirar: true, zocalo: false },
    "z": { textura: "edificio3", estirar: true, zocalo: false }
  },

  // Texturas: archivo de imagen o "gen:<nombre>" = dibujada por js/recursos.js.
  // Todas las paredes del museo son de yeso (muro blanco); el suelo es de ladrillo.
  texturas: {
    yeso: "textures/paredes/yeso.png", piedra: "textures/paredes/piedra.png",
    ladrillo: "textures/paredes/ladrillo.png", madera: "textures/paredes/madera.png",
    placa: "textures/paredes/placa_yeso.png", elevador: "textures/paredes/elevador_yeso.png",
    ventana: "gen:ventana",
    escalera: "gen:escalera", rejilla1: "gen:rejilla1", rejilla2: "gen:rejilla2", escenario: "gen:escenario", escenario_logo: "gen:escenario_logo",
    porton: "gen:porton", casilleros: "gen:casilleros", puerta_banos: "gen:puerta_banos",
    puerta: "gen:puerta", marco: "gen:marco",
    // entrada y salida del museo, fachada y calle (dibujadas en js/recursos.js)
    fachada: "gen:fachada", puerta_vidrio: "gen:puerta_vidrio", puerta_salida: "gen:puerta_salida",
    pendon_mambo: "gen:pendon_mambo", pendon_rojo: "gen:pendon_rojo", pendon_blanco: "gen:pendon_blanco", letrero_mambo: "gen:letrero_mambo",
    biblioteca: "gen:biblioteca", valla: "gen:valla", reja: "gen:reja",
    edificio1: "gen:edificio1", edificio2: "gen:edificio2", edificio3: "gen:edificio3",
    // suelos y techos (128 × 128)
    suelo_ladrillo: "textures/suelos/ladrillo.png", concreto: "textures/suelos/concreto.png",
    techo: "textures/suelos/techo.png", luz: "gen:luz", claraboya: "gen:claraboya", techo_boveda: "gen:techo_boveda",
    asfalto: "gen:asfalto", asfalto_linea: "gen:asfalto_linea", cebra: "gen:cebra", parquet: "textures/suelos/parquet.png"
  },
  // Suelos y techos usan estos nombres (pueden apuntar a otra textura)
  superficies: { ladrillo: "suelo_ladrillo", concreto: "concreto", techo: "techo", claraboya: "claraboya", techo_boveda: "techo_boveda",
                 asfalto: "asfalto", asfalto_linea: "asfalto_linea", cebra: "cebra", parquet: "parquet" },

  // SPRITES: alto en casillas (los ojos están a CONFIG.alturaOjos); solido = radio que bloquea el paso.
  sprites: {
    jarron:  { src: "textures/objetos/jarron.png",  alto: 0.42, solido: 0.18 },
    estatua: { src: "textures/objetos/estatua.png", alto: 0.8,  solido: 0.25 },
    cofre:   { src: "textures/objetos/cofre.png",   alto: 0.4,  solido: 0.25 },
    planta:  { src: "textures/objetos/planta.png",  alto: 0.62, solido: 0.22 },
    atril:   { src: "gen:atril",    alto: 0.5,  solido: 0.15 },   // tótem con información de la sala
    banca:   { src: "gen:banca",    alto: 0.2,  solido: 0.3 },
    silla:   { src: "gen:silla",    alto: 0.3,  solido: 0.18 },   // silla del auditorio
    podio:   { src: "gen:podio",    alto: 0.55, solido: 0.15 },   // atril del conferencista
    lampara: { src: "gen:lampara",  alto: 0.95, solido: 0.15, brillo: true },
    caja:    { src: "gen:caja",     alto: 0.45, solido: 0.3 },
    cubierta:{ src: "gen:cubierta", alto: 0.75, solido: 0.25 },   // escultura tapada con una sábana
    // exterior (calle)
    arbol:   { src: "gen:arbol",    alto: 1.9,  solido: 0.2 },
    pino:    { src: "gen:pino",     alto: 2.4,  solido: 0.2 },
    farol:   { src: "gen:farol",    alto: 1.75, solido: 0.1 },
    escultura: { src: "gen:escultura", alto: 1.6, solido: 0.3 }  // escultura de acero frente a la fachada
  },

  // PISOS. "salas": rectángulos [x1,y1,x2,y2] en casillas (inclusive); si dos se solapan manda la primera.
  // Sirven para el nombre en pantalla, la música y el mapa (tecla M o Tab). "grupo" es opcional (sala madre).
  // Opcional por sala: suelo, techo, luz (1 = normal), cielo (al aire libre), secreta (no sale en el mapa),
  //   niebla [r,g,b] (color con la distancia) y efecto: "parpadeo".
  // "principal": obra (su "img") que, al verla, desbloquea el siguiente piso aunque no llegues al umbral.
  pisos: [
    { nombre: "Sótano", musica: MUSICA.sotano_hall,
      principal: "obra_33",   // «Cantándole a las plantas», Naufus Ramírez-Figueroa
      // Semisótano del edificio de Salmona según el PDF (planta de sótanos, p. 60, y «Las instalaciones», p. 24):
      // auditorio, sala de exposición, sala de proyecciones de 40 m², vestier de empleados y zona de descargue con
      // depósito, alrededor de la escalera central en diagonal. La bodega de obras sigue la foto de la Fig. 19.
      // La "%" del muro este de la bodega es la puerta secreta; detrás está la bóveda (no sale en el mapa).
      mapa: [
        "##########d##e##i#################&&&&&&&&&&&&&&&&&&&&&&&&&&&&",
        "#.....##...........##............#&&&&&&&&&&&................&",
        "#.....+.............+............#&&&&&&&&&&&................&",
        "#.....##...........##............<&&&&&&&&&&&................&",
        "########...........##............<&&&&&&&&&&&................&",
        "########...........##............>&&&&&&&&&&&...$$......$$...&",
        "##....#j...........k#............>&&&&&&&&&&&...$$......$$...&",
        "#.....##...........##............<&&&&&&&&&&&................&",
        "f.....##...........##............<&&&&&&&&&&&................&",
        "#.....#####.....#P###............#&&&&&&&&&&&................&",
        "#.....###T#.....#####............#&&&&&.....&................&",
        "g..................###############&&&&&.....&.......$$.......&",
        "#..................##............%..................$$.......&",
        "##....##........//.##............#&&&&&.....&................&",
        "###h####.......//..##...[..]..[..#&&&&&.....&................&",
        "########......//........[..]..[..#&&&&&&&&&&&................&",
        "#.....##.....//.........[..]..[..#&&&&&&&&&&&................&",
        "#.....##....//..........[..]..[..#&&&&&&&&&&&................&",
        "#.....+....//...........[..]..[..#&&&&&&&&&&&...$$......$$...&",
        "#.....##..//.......##...[..]..[..#&&&&&&&&&&&...$$......$$...&",
        "#.....##...........##...[..]..[..#&&&&&&&&&&&................&",
        "#.....##...........##............#&&&&&&&&&&&................&",
        "###+########E##T#w###............#&&&&&&&&&&&................&",
        "#.....###############............#&&&&&&&&&&&................&",
        "#.....###############............#&&&&&&&&&&&................&",
        "#_____###################vvv######&&&&&&&&&&&&&&&&&&&&&&&&&&&&"],
      salas: [
        { nombre: "Bóveda secreta", r: [[45, 1, 60, 24], [34, 12, 44, 12], [39, 10, 43, 14]], secreta: true,
          musica: MUSICA.boveda, suelo: "concreto", techo: "techo_boveda", luz: 0.8, niebla: [70, 8, 6], efecto: "parpadeo" },
        { nombre: "Sala de exposición", r: [[8, 1, 18, 10]], musica: MUSICA.exposicion },
        { nombre: "Hall de entrada", r: [[8, 11, 18, 21]], musica: MUSICA.sotano_hall },
        { nombre: "Sala de proyecciones", r: [[1, 6, 5, 13]], musica: MUSICA.proyecciones, luz: 0.62 },
        { nombre: "Depósito", r: [[1, 1, 5, 3]], musica: MUSICA.deposito_norte, suelo: "concreto", luz: 0.85 },
        { nombre: "Depósito", r: [[1, 16, 5, 21]], musica: MUSICA.deposito_sur, suelo: "concreto", luz: 0.85 },   // el plano tiene dos
        { nombre: "Vestier de empleados", r: [[1, 23, 5, 24]], musica: MUSICA.vestier, suelo: "concreto" },
        { nombre: "Auditorio", r: [[21, 1, 32, 10]], musica: MUSICA.auditorio, suelo: "parquet", luz: 0.88 },
        { nombre: "Bodega de obras", r: [[21, 12, 33, 24]], musica: MUSICA.bodega, suelo: "concreto", luz: 0.8 }],
      objetos: [
        // hall de entrada (alrededor de la escalera)
        { x: 15.5, y: 18.5, sprite: "atril", interaccion: "semisotano" },
        { x: 8.5, y: 20.5, sprite: "planta" }, { x: 18.5, y: 11.5, sprite: "planta" }, { x: 9.5, y: 12.6, sprite: "banca" },
        // sala de exposición
        { x: 13.5, y: 4.6, sprite: "banca" }, { x: 8.5, y: 1.5, sprite: "planta" }, { x: 18.5, y: 1.5, sprite: "planta" },
        { x: 10.5, y: 7.5, sprite: "estatua" }, { x: 16.5, y: 7.5, sprite: "jarron" },
        // sala de proyecciones (oscura, una banca frente a los videos)
        { x: 3.2, y: 9.6, sprite: "banca" },
        // depósitos y vestier
        { x: 1.5, y: 1.5, sprite: "caja" }, { x: 3.5, y: 1.5, sprite: "caja" }, { x: 1.5, y: 3.4, sprite: "cofre" },
        { x: 1.5, y: 16.5, sprite: "caja" }, { x: 1.5, y: 20.5, sprite: "caja" }, { x: 4.5, y: 20.5, sprite: "cubierta" },
        { x: 5.4, y: 23.6, sprite: "planta" },
        // auditorio: sillas mirando al escenario (muro este) y el atril del conferencista
        ...[23.5, 25, 26.5, 28].flatMap(x => [2.4, 3.3, 4.2, 6.8, 7.7, 8.6].map(y => ({ x, y, sprite: "silla" }))),
        { x: 31.8, y: 4.4, sprite: "podio" }, { x: 32.4, y: 1.5, sprite: "planta" }, { x: 32.4, y: 9.5, sprite: "planta" },
        // bodega de obras: rejillas (en el mapa), cajas de embalaje y esculturas tapadas
        { x: 22.5, y: 13.5, sprite: "atril", interaccion: "bodega" },
        { x: 25.5, y: 22.5, sprite: "caja" }, { x: 26.6, y: 22.6, sprite: "caja" }, { x: 31.5, y: 22.5, sprite: "cubierta" },
        { x: 28.5, y: 13.4, sprite: "caja" }, { x: 32.3, y: 15.5, sprite: "cubierta" }, { x: 22.4, y: 21.5, sprite: "caja" },
        // ---- sección secreta ----
        { x: 41.5, y: 12.5, tipo: "arma" },                 // la escopeta, en la antesala
        { x: 40.5, y: 10.5, tipo: "municion" }, { x: 42.5, y: 14.5, tipo: "armadura" },
        { x: 39.5, y: 14.5, sprite: "caja" }, { x: 43.5, y: 10.5, sprite: "caja" },
        { x: 57.5, y: 12.5, tipo: "jefe" },                 // el jefe espera al fondo de la bóveda
        { x: 46.5, y: 2.5, tipo: "botiquin" }, { x: 59.5, y: 22.5, tipo: "botiquin" },
        { x: 52.5, y: 2.5, tipo: "botiquin" }, { x: 52.5, y: 22.5, tipo: "botiquin" },
        { x: 59.5, y: 2.5, tipo: "armadura" }, { x: 46.5, y: 22.5, tipo: "armadura" },
        { x: 50.5, y: 9.5, tipo: "municion" }, { x: 50.5, y: 15.5, tipo: "municion" },
        { x: 59.5, y: 8.5, tipo: "municion" }, { x: 59.5, y: 16.5, tipo: "municion" },
        { x: 46.5, y: 8.5, tipo: "municion" }, { x: 46.5, y: 16.5, tipo: "botiquin" },
        { x: 47.5, y: 1.5, sprite: "lampara" }, { x: 59.5, y: 1.5, sprite: "lampara" },
        { x: 47.5, y: 24.5, sprite: "lampara" }, { x: 59.5, y: 24.5, sprite: "lampara" },
        { x: 54.5, y: 6.5, sprite: "cubierta" }, { x: 54.5, y: 18.5, sprite: "cubierta" },
        { x: 50.5, y: 5.5, sprite: "caja" }, { x: 50.5, y: 19.5, sprite: "caja" }, { x: 58.5, y: 10.5, sprite: "caja" }] },

    { nombre: "Nivel 1", musica: MUSICA.hall,
      principal: "obra_1",    // «De una vida a otra», Ana María Devis (la más cercana al elevador)
      mapa: [
        "###A#####1######E##^^####B####m###",
        "#...........#........#...........#",
        "#...........#........#...........C",
        "#....................#...........#",
        "9...L...L...L........+...........#",
        "#....................#...........#",
        "#...........#........#...........l",
        "#...........#........#...........#",
        "2...L...L...#T###+#########+######",
        "#...........##......##...........#",
        "#...........##......#3...........#",
        "#...........##......##...........4",
        "######+#######......##...........#",
        "#...........##......##########.###",
        "#...........##......##...........#",
        "#...........##......##...........#",
        "8...........##......##...........#",
        "#....................+...........5",
        "#...........##......##...........#",
        "#...........##......##...........#",
        "#...........##......##...........#",
        "#####7###T######n#######T##6######"],
      salas: [
        { nombre: "Hall", r: [[13, 1, 20, 7]], musica: MUSICA.hall },
        { nombre: "Sala Marta Traba", r: [[1, 1, 11, 11]], musica: MUSICA.marta_traba },
        { nombre: "Sala Sonia y Carlos Haime", r: [[22, 1, 32, 7]], musica: MUSICA.haime },
        { nombre: "Sala de Fotografía", r: [[22, 9, 32, 12]], musica: MUSICA.fotografia, luz: 0.72 },
        { nombre: "Salón Múltiple", r: [[22, 14, 32, 20]], musica: MUSICA.multiple },
        { nombre: "Patio de Esculturas I", r: [[1, 13, 11, 20]], musica: MUSICA.patio1, cielo: true, luz: 1.1 },
        { nombre: "Patio de Esculturas II", r: [[14, 9, 19, 20]], musica: MUSICA.patio2, cielo: true, luz: 1.1 }],
      objetos: [
        { x: 13.5, y: 1.5, sprite: "planta" }, { x: 20.5, y: 1.5, sprite: "planta" },
        { x: 16.5, y: 5.5, sprite: "banca" },
        { x: 6.5, y: 6.5, sprite: "estatua" },
        { x: 6.5, y: 3.5, sprite: "atril", interaccion: "marta_traba" },
        { x: 2.5, y: 10.5, sprite: "banca" }, { x: 10.5, y: 10.5, sprite: "banca" },
        { x: 25.5, y: 4.5, sprite: "atril", interaccion: "haime" },
        { x: 29.5, y: 4.5, sprite: "jarron" }, { x: 31.5, y: 7.5, sprite: "jarron" }, { x: 22.5, y: 1.5, sprite: "planta" },
        { x: 24.5, y: 10.5, sprite: "atril", interaccion: "fotografia" }, { x: 29.5, y: 10.5, sprite: "banca" },
        { x: 25.5, y: 17.5, sprite: "atril", interaccion: "multiple" },
        { x: 28.5, y: 15.5, sprite: "banca" }, { x: 28.5, y: 19.5, sprite: "banca" }, { x: 32.5, y: 20.5, sprite: "planta" },
        { x: 6.5, y: 14.5, sprite: "atril", interaccion: "patios" },
        { x: 3.5, y: 17.5, sprite: "estatua" }, { x: 9.5, y: 17.5, sprite: "estatua" }, { x: 6.5, y: 19.5, sprite: "estatua" },
        { x: 1.5, y: 20.5, sprite: "planta" }, { x: 11.5, y: 13.5, sprite: "planta" },
        { x: 16.5, y: 13.5, sprite: "estatua" }, { x: 17.5, y: 18.5, sprite: "estatua" },
        { x: 14.5, y: 20.5, sprite: "planta" }, { x: 19.5, y: 9.5, sprite: "planta" }] },

    { nombre: "Nivel 2", musica: MUSICA.patio_cubierto,
      principal: "obra_13",   // «El revés de la armadura», Silvia Rivas
      // la Sala Triángulo es el triángulo del sureste (muro diagonal escalonado)
      mapa: [
        "###F####o#####D##E####O#####q#####",
        "#................................#",
        "#................................#",
        "#.....L....L...........L.....L...N",
        "p................................#",
        "#................................#",
        "#................................#",
        "#.................#########+######",
        "#..................#####M##.######",
        "#...................##...........#",
        "#....L....L..........##..........#",
        "#.....................##.........#",
        "#......................##........Q",
        "G..............L........#K.......#",
        "#........................##......#",
        "#.........................##.....#",
        "#....L....L................##....J",
        "#..................L........##...#",
        "#............................##..#",
        "#.............................##.#",
        "#..............................###",
        "###H####T####I##########T#########"],
      salas: [
        { nombre: "Sala Triángulo", grupo: "Sala Alejandro Obregón", r: [[22, 9, 32, 11], [25, 12, 32, 14], [28, 15, 32, 17], [30, 18, 32, 19], [27, 8, 27, 8]], musica: MUSICA.triangulo },
        { nombre: "Patio Cubierto", grupo: "Sala Alejandro Obregón", r: [[1, 1, 32, 20]], musica: MUSICA.patio_cubierto, techo: "claraboya", luz: 1.08 }],
      objetos: [
        { x: 15.5, y: 1.5, sprite: "planta" }, { x: 19.5, y: 1.5, sprite: "planta" },
        { x: 8.5, y: 5.5, sprite: "atril", interaccion: "obregon" },
        { x: 17.5, y: 9.5, sprite: "atril", interaccion: "patio_cubierto" },
        { x: 7.5, y: 13.5, sprite: "estatua" }, { x: 12.5, y: 18.5, sprite: "jarron" }, { x: 3.5, y: 18.5, sprite: "planta" },
        { x: 7.5, y: 10.5, sprite: "banca" }, { x: 7.5, y: 16.5, sprite: "banca" }, { x: 26.5, y: 4.5, sprite: "banca" },
        { x: 29.5, y: 12.5, sprite: "atril", interaccion: "triangulo" },
        { x: 31.5, y: 9.5, sprite: "jarron" }, { x: 23.5, y: 9.5, sprite: "planta" }] },

    { nombre: "Nivel 3", musica: MUSICA.galeria,
      principal: "obra_47",   // «Annemiek (I Wanna Be With You)», Rineke Dijkstra (junto al elevador)
      mapa: [
        "##X##T##s##R####E#r###b###T##t####",
        "#................................#",
        "#................................#",
        "#............L......L............a",
        "#................................#",
        "#................................#",
        "########+################+########",
        "#................................#",
        "#....L......................L....#",
        "#................................#",
        "U........#S#..........#Z#........u",
        "#................................#",
        "#................................#",
        "#....L......................L....#",
        "#................................#",
        "############..L....L..############",
        "#................................#",
        "#................................#",
        "Y................................c",
        "#................................#",
        "#................................#",
        "#VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV#"],
      salas: [{ nombre: "Galería Tercer Piso", r: [[1, 1, 32, 5]], musica: MUSICA.galeria },
        { nombre: "Sala Carlos Rojas", r: [[1, 7, 32, 14]], musica: MUSICA.rojas },
        { nombre: "Mirador", r: [[1, 15, 32, 20]], musica: MUSICA.mirador, luz: 1.1 }],
      objetos: [
        { x: 15.5, y: 1.5, sprite: "planta" }, { x: 17.5, y: 1.5, sprite: "planta" },
        { x: 9.5, y: 3.5, sprite: "banca" }, { x: 24.5, y: 3.5, sprite: "banca" },
        { x: 16.5, y: 10.5, sprite: "atril", interaccion: "carlos_rojas" },
        { x: 12.5, y: 12.5, sprite: "jarron" }, { x: 20.5, y: 8.5, sprite: "jarron" },
        { x: 1.5, y: 7.5, sprite: "planta" }, { x: 32.5, y: 14.5, sprite: "planta" },
        { x: 8.5, y: 18.5, sprite: "banca" }, { x: 16.5, y: 18.5, sprite: "banca" }, { x: 24.5, y: 18.5, sprite: "banca" },
        { x: 1.5, y: 16.5, sprite: "planta" }, { x: 32.5, y: 16.5, sprite: "planta" }] },

    // EXTERIOR: la calle frente al museo, donde empieza el juego. No sale en el elevador ni en las pestañas del mapa.
    // Fachada de ladrillo a la vista con pendones, la Biblioteca Nacional al lado y edificios al otro lado de la calle.
    // Al cruzar la puerta "@" y pisar el vestíbulo (sala con "portal") pasas al Nivel 1.
    { nombre: "Exterior", exterior: true, musica: MUSICA.calle,
      inicio: { x: 17.5, y: 17.6, a: -Math.PI / 2 },   // en el andén de enfrente, mirando a la entrada
      mapa: [
        "====================================",
        "====================================",
        "====================================",
        "====================================",
        "================###=================",
        "================#.#=================",
        "================#.#=================",
        "=======)========!@!========(========",
        "===)===.==(=={==...==)==(==.==:::::=",
        "=..................................-",
        "=..................................-",
        "=..................................-",
        "=..................................-",
        "*..................................*",
        "*..................................*",
        "*..................................*",
        "*..................................*",
        "x..................................z",
        "x..................................z",
        "xxxxyyyyyzzzzxxxyyyyzzzzzxxxxyyyzzzz"],
      salas: [
        { nombre: "Entrada del museo", r: [[17, 5, 17, 6]], portal: true, etiqueta: false, luz: 1.05 },
        { nombre: "Calle 24", r: [[16, 14, 18, 16]], suelo: "cebra", cielo: true, luz: 1.12, etiqueta: false },        // paso de cebra
        { nombre: "Calle 24", r: [[1, 15, 34, 15]], suelo: "asfalto_linea", cielo: true, luz: 1.12, etiqueta: false },  // línea central
        { nombre: "Calle 24", r: [[1, 14, 34, 16]], suelo: "asfalto", cielo: true, luz: 1.12 },
        { nombre: "Calle 24", r: [[1, 13, 34, 13], [1, 17, 34, 18]], suelo: "concreto", cielo: true, luz: 1.12, etiqueta: false },   // andenes
        { nombre: "Plazoleta del MAMBO", r: [[1, 8, 34, 12]], suelo: "ladrillo", cielo: true, luz: 1.12 }],
      objetos: [
        { x: 12.5, y: 10.2, sprite: "escultura" },
        { x: 15.5, y: 9.4, sprite: "planta" }, { x: 19.5, y: 9.4, sprite: "planta" },
        { x: 6.5, y: 11.6, sprite: "banca" }, { x: 27.5, y: 11.6, sprite: "banca" },
        { x: 3.5, y: 10.5, sprite: "arbol" }, { x: 31.5, y: 9.6, sprite: "pino" }, { x: 33.6, y: 9.6, sprite: "pino" },
        // andén del museo: árboles y faroles
        { x: 3.5, y: 13.5, sprite: "arbol" }, { x: 9.5, y: 13.5, sprite: "arbol" }, { x: 25.5, y: 13.5, sprite: "arbol" }, { x: 31.5, y: 13.5, sprite: "arbol" },
        { x: 6.5, y: 13.7, sprite: "farol" }, { x: 13.5, y: 13.7, sprite: "farol" }, { x: 21.5, y: 13.7, sprite: "farol" }, { x: 28.5, y: 13.7, sprite: "farol" },
        // andén de enfrente
        { x: 8.5, y: 17.3, sprite: "farol" }, { x: 26.5, y: 17.3, sprite: "farol" },
        { x: 3.5, y: 18.3, sprite: "arbol" }, { x: 13.5, y: 18.3, sprite: "arbol" }, { x: 22.5, y: 18.3, sprite: "arbol" }, { x: 31.5, y: 18.3, sprite: "arbol" }] }
  ],

  // JEFE de la bóveda. La imagen es una hoja de 4 × 2 cuadros con rótulos encima de cada cara;
  // "cuadros" recorta cada estado sin el rótulo y el fondo gris se vuelve transparente al cargar.
  jefe: {
    nombre: "Rogelio Salmona", imagen: "textures/jefe.jpeg",
    cuadros: {               // [x, y, ancho, alto] en píxeles de jefe.jpeg
      quieto:      [44, 62, 256, 298],     // IDLE (FRONT)
      mira_izq:    [388, 62, 256, 298],    // IDLE (LOOK LEFT)
      mira_der:    [732, 62, 256, 298],    // IDLE (LOOK RIGHT)
      dolor_leve:  [1076, 62, 256, 298],   // DAMAGE (LIGHT)
      dolor_grave: [44, 438, 256, 298],    // DAMAGE (HEAVY)
      sonrisa:     [388, 438, 256, 298],   // GRIN / ACTIVE
      camina_a:    [732, 438, 256, 298],   // WALKING (FRONT)
      camina_b:    [1076, 438, 256, 298]   // WALKING (BOB)
    },
    alto: 1.45,              // tamaño en casillas (es una cabeza gigante que flota; los muros miden 2)
    vida: 1200
  },

  // TEXTOS. "imagen" opcional = se muestra grande (zoom).
  // Las placas "T" y "P" ("placa_piso") no tienen texto fijo: el motor arma la lista de obras del piso (título y autor).
  interacciones: {
    semisotano: { titulo: "Semisótano", texto: "En el semisótano del edificio de Salmona están el auditorio, con capacidad para 215 personas, " +
      "una sala de exposición de 162,60 m², una sala de proyecciones de 40 m², el vestier de los empleados y la zona de descargue con depósito." },
    bodega: { titulo: "Bodega de obras de arte", texto: "Aquí se guarda la colección permanente del museo, que alcanza las 3.000 obras de artistas " +
      "nacionales e internacionales. Las obras cuelgan de rejillas metálicas que se deslizan para ahorrar espacio." },
    calle26: { titulo: "Vista a la Calle 26", texto: "Los ventanales dan hacia la Calle 26 y la ciudad." },
    marta_traba: { titulo: "Sala Marta Traba", texto: "Sala principal del Nivel 1, en honor a la crítica de arte argentino-colombiana que fundó el museo en 1955." },
    haime: { titulo: "Sala Sonia y Carlos Haime", texto: "Espacio de exhibición más recogido, nombrado en honor a dos importantes benefactores." },
    fotografia: { titulo: "Sala de Fotografía", texto: "Dedicada a exposiciones fotográficas y piezas sensibles a la luz." },
    multiple: { titulo: "Salón Múltiple", texto: "Utilizado para conferencias y eventos." },
    patios: { titulo: "Patios de Esculturas", texto: "Dos espacios al aire libre para obra escultórica." },
    obregon: { titulo: "Sala Alejandro Obregón", texto: "En honor al icónico pintor colombo-español. Se compone del Patio Cubierto y la Sala Triángulo." },
    patio_cubierto: { titulo: "Patio Cubierto", texto: "Espacio de Salmona donde la luz natural entra desde arriba." },
    triangulo: { titulo: "Sala Triángulo", texto: "Sección de geometría particular que rompe con la ortogonalidad." },
    carlos_rojas: { titulo: "Sala Carlos Rojas", texto: "En honor a un pionero del arte abstracto y geométrico en Colombia, con ventanales hacia la Calle 26." }
  }
};

// Las OBRAS (js/obras.js) se convierten en paredes interactivas con zoom.
// La pared con el cuadro es textures/paredes/<img>.png (cuadro sobre yeso);
// las versiones sobre ladrillo siguen en textures/paredes/obras_ladrillo/.
OBRAS.forEach(o => {
  NIVEL.leyenda[o.car] = { textura: o.img, superior: 'yeso', interaccion: o.img, pista: 'Ver obra', obra: true };   // obra: cuenta en los contadores
  NIVEL.texturas[o.img] = `textures/paredes/${o.img}.png`;
  NIVEL.interacciones[o.img] = { titulo: o.titulo, subtitulo: o.artista + (o.serie ? ' · ' + o.serie : ''),
                                 texto: o.texto, imagen: `textures/obras/${o.img}.jpg` };
});
