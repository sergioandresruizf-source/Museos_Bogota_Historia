# Videos de la ruta (animaciones)

Aquí van **todas** las animaciones del mapa general. **Ya están las 10** (intro, final y las 8 transiciones, en `.webm` y `.mp4`), generadas con código: la fuente está en `fuente/` por si hay que cambiar un texto. Si el animador hace una versión propia, basta con reemplazar el archivo con el mismo nombre. Si un archivo falta, el mapa usa su animación dibujada por defecto.

```
Videos/
├── Intro/intro.webm          → fondo de la introducción de misterio (al abrir la página)
├── Final/final.webm          → fondo de la escena "La selva se abre" (al terminar la ruta), antes de la bitácora
└── Transiciones/             → un video por tramo de la ruta lineal
    ├── nacional-oro.webm
    ├── oro-florero.webm
    ├── florero-moneda.webm
    ├── moneda-botero.webm
    ├── botero-mambo.webm
    ├── mambo-antimuseo.webm
    ├── antimuseo-minecraft.webm
    └── minecraft-tesoro.webm   (último museo → cofre del tesoro)
```

## Reglas para el animador
- **Nombre exacto** (minúsculas, sin tildes, con guion). Los ids son: `nacional`, `oro`, `florero` (Independencia), `moneda`, `botero`, `mambo`, `antimuseo`, `minecraft`, `tesoro`.
- Formato `.webm` (VP9). Las transiciones también aceptan un `.mp4` con el mismo nombre como respaldo (Safari).
- **Sin audio** (el navegador solo deja reproducir videos silenciados sin que el usuario toque nada).
- Transiciones: 3–6 s. Intro y final: un bucle de 8–15 s que se vea bien oscurecido (se muestra al 55 % de opacidad, con el texto encima).
- 1280×720 o 1920×1080; idealmente menos de 5 MB cada uno (GitHub Pages tarda en cargar videos pesados).
- Las transiciones solo se ven en **Seguir la historia** (ruta lineal). En el recorrido libre no hay transiciones.

## Dónde se configura
`MapaGeneral/Codigo/app.js`:
- `TRANSICION={activa:true, dir:'../../Videos/Transiciones/', ms:3400, maxMs:12000}` (poner `activa:false` las desactiva).
- `ESC_INTRO.video` y el `video` de `finalRuta()` para la intro y el final.

## La historia que cuentan las transiciones
Una bitácora pasa de mano en mano y gana un capítulo en cada museo:
| Video | Qué pasa | Texto |
|---|---|---|
| intro | Selva de noche, la bitácora medio enterrada entre raíces, ojos y luciérnagas (bucle, sin texto) | — |
| nacional-oro | El barco pirata persigue un galeón español cargado de oro, se hunde bajo el agua y emerge en la aldea con un tunjo muisca | «El oro no se perdió. Se lo llevaron.» |
| oro-florero | El tunjo se funde en un crisol y se vuelve una moneda de 2 reales que rueda por Santafé hasta romper el florero | «Un florero roto bastó para que el pueblo hablara.» |
| florero-moneda | Un sello reacuña la moneda colonial como 8 reales de la República; desfilan billetes hasta el de 50.000 | «Una nación nace cuando decide qué rostros pone en su dinero.» |
| moneda-botero | El retrato del billete se infla, aparece la mandolina de 1957 y luego Chela en el barrio de colores | «¿Y quién pinta a los que nunca salen en los billetes?» |
| botero-mambo | Chela se desinfla en figuras geométricas que arman un cuadro abstracto sobre el ladrillo de Salmona | «Mirar distinto también es un acto de rebeldía.» |
| mambo-antimuseo | Un sello «APROBADO», todo pierde el color, gotea pintura negra y aparecen carteles de buena conducta | «Si algo le incomoda, no se preocupe: lo guardamos.» |
| antimuseo-minecraft | Una vitrina se rompe y los vidrios se vuelven bloques que forman el piso de *Fragmentos* | «Lo que no dejan exhibir, se construye bloque por bloque.» |
| minecraft-tesoro | Las 8 paradas se encienden en el mapa y el cofre se abre con la bitácora | «La memoria también es una forma de resistencia.» |
| final | Selva con luz dorada y el cofre abierto con la bitácora flotando (bucle, sin texto) | — |
