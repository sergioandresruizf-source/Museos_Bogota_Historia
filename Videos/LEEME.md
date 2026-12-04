# Videos de la ruta (animaciones)

Aquí van **todas** las animaciones del mapa general. **Ya están las 10** (intro, final y las 8 transiciones, en `.webm` y `.mp4`), generadas con código: la fuente está en `fuente/` por si hay que cambiar un texto. Si el animador hace una versión propia, basta con reemplazar el archivo con el mismo nombre. Si un archivo falta, el mapa usa su animación dibujada por defecto.

```
Videos/
├── Intro/intro.webm          → fondo de la introducción de misterio (al abrir la página)
├── Final/final.webm          → fondo de la escena "La selva se abre" (al terminar la ruta), antes de la bitácora
├── Narracion/                → voz del narrador para las 3 líneas de la intro y del final (intro-1.mp3 … final-3.mp3)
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
- Las **transiciones traen la voz del narrador** dentro del video. El mapa las reproduce con sonido si el botón de sonido está activo; si el navegador no lo permite, siguen en silencio. Intro y final van **sin audio** (son fondos en bucle): su voz está aparte en `Narracion/` y suena línea por línea cuando aparece cada texto.
- Transiciones: 6–11 s (lo que dure la narración). Intro y final: un bucle de 8–15 s que se vea bien oscurecido (se muestra al 55 % de opacidad, con el texto encima).
- 1280×720 o 1920×1080; idealmente menos de 5 MB cada uno (GitHub Pages tarda en cargar videos pesados).
- Las transiciones solo se ven en **Seguir la historia** (ruta lineal). En el recorrido libre no hay transiciones.

## Dónde se configura
`MapaGeneral/Codigo/app.js`:
- `TRANSICION={activa:true, dir:'../../Videos/Transiciones/', ms:3400, maxMs:16000}` (poner `activa:false` las desactiva).
- `ESC_INTRO.video` y el `video` de `finalRuta()` para la intro y el final.

## La historia que cuentan las transiciones
Una bitácora pasa de mano en mano y gana un capítulo en cada museo. La voz es la de un narrador grave y ronco (cómo se genera: `fuente/LEEME.md`).

| Video | Qué pasa | Narración |
|---|---|---|
| intro | Selva de noche, la bitácora medio enterrada entre raíces, ojos y luciérnagas (bucle) | «Dicen que en lo profundo de la selva hay un mapa que nadie se atrevió a terminar. Ocho museos guardan lo que la historia oficial prefirió esconder: obras retiradas, oro saqueado, voces calladas. El camino solo se abre a quien se atreve a mirar.» |
| nacional-oro | El barco pirata persigue al galeón español; el oro muisca se hunde y aparece la Balsa Muisca en la vitrina del Museo del Oro | «Mil quinientos treinta y siete. Los galeones cruzaron el mar cargados de ofrendas muiscas. Lo que para un pueblo era sagrado, para la Corona fue solo metal.» |
| oro-florero | El tunjo se funde y sale una moneda de Carlos IV (1789) que rueda por la Plaza Mayor y rompe el florero; aparece la *Reyerta del 20 de julio* | «El oro se fundió en monedas con la cara de un rey lejano. Hasta que, un veinte de julio de mil ochocientos diez, un florero se rompió.» |
| florero-moneda | Un sello reacuña la moneda colonial como 8 reales de 1820; desfilan billetes reales hasta el de 50.000 | «Mil ochocientos veinte. La república acuñó su propia moneda. Desde entonces, cada billete decide a quién recordamos... y a quién no.» |
| moneda-botero | El retrato de García Márquez se infla en la *Monalisa* de Botero; luego la *Mandolina sobre una silla* y *Una familia* | «Los billetes guardaron los rostros de los próceres. Botero, en cambio, pintó a la gente común: enorme, desbordada, imposible de ignorar.» |
| botero-mambo | *Una familia* se desinfla en figuras geométricas que arman *Colombia* de Antonio Caro sobre ladrillo | «Las formas se rompieron. El arte moderno llegó a Bogotá para incomodar la mirada... y enseñarnos a ver distinto.» |
| mambo-antimuseo | Obras del Antimuseo reciben el sello «APROBADO», pierden el color, gotea pintura negra y aparecen carteles de buena conducta | «Pero toda institución aprende a callar. Lo incómodo se aprueba, se archiva... y se guarda donde nadie mire.» |
| antimuseo-minecraft | La vitrina se rompe, los pedazos se vuelven bloques sobre el piso de *Fragmentos* y aparece su versión en Minecraft | «Las armas de la guerra se fundieron en un piso que hoy se camina. Lo que no dejan exhibir, se reconstruye bloque por bloque.» |
| minecraft-tesoro | Las 8 paradas se encienden en el mapa con su obra y el cofre se abre con la bitácora | «Ocho museos. Cinco siglos. El tesoro nunca fue el oro: era la memoria que alguien quiso enterrar.» |
| final | Selva con luz dorada y el cofre abierto con la bitácora flotando (bucle) | «Recorriste los ocho museos. El cofre ya no guarda oro: guarda memoria. Lo que viste, lo retirado, lo saqueado, lo censurado, también es la historia del país. Ahora que lo sabes, ya no se puede des-saber.» |
