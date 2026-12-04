# Cómo se generaron los videos

Los 10 videos de `Videos/` (intro, final y las 8 transiciones) se dibujan con código en un lienzo de 1280×720 a 30 cuadros por segundo: el fondo de cada escena se desenfoca una sola vez y lo importante va nítido al centro.

Donde el repo ya tiene fotos reales de las obras, los videos las usan en vez de dibujos:

| Video | Imágenes reales que usa |
|---|---|
| nacional-oro | piezas de oro y Balsa Muisca (`MuseoDelOro/.../assets/img/`) |
| oro-florero | tunjo (20.png), moneda de 8 escudos de Carlos IV (`MuseoCasaDeMoneda/assets/monedas/18.png`), *Plaza Mayor de Bogotá*, base del florero y *Reyerta del 20 de julio* (`MuseoDeLaIndependencia/assets/artworks/`) |
| florero-moneda | Acta del 20 de julio, 8 reales de 1820 (monedas/9.png), billetes de 1 peso, 10.000, 1.000 y 50.000 |
| moneda-botero | billete de 50.000, *Monalisa*, *Mandolina sobre una silla* y *Una familia* (`MuseoDeBotero/media/`) |
| botero-mambo | *Una familia* y *Colombia* de Antonio Caro (`MuseoDeArteModerno/museo_V4/textures/obras/obra_23.jpg`) |
| mambo-antimuseo | tres obras del Antimuseo (`Antimuseo/Imagenes/`) |
| antimuseo-minecraft | obra del Antimuseo, sala *Fragmentos* y el museo en Minecraft (`MuseoMinecraft/`) |
| minecraft-tesoro | vista aérea de Minecraft y una miniatura de cada museo en los medallones del mapa |

Si una imagen cambia de nombre o de carpeta, hay que corregir la ruta en `SRC` al principio de `scenes.js`.

- `scenes.js`: todas las escenas. Cada una tiene `dur` (duración), `label` y `text` (los textos de arriba) y una función `draw(t)`.
- `page.html`: la página donde se dibujan.
- `render.js`: abre la página con Playwright, dibuja cada cuadro y lo codifica con ffmpeg en `.webm` (VP9) y `.mp4` (H.264), sin audio.
- `preview.js`: guarda cuadros sueltos como JPG para revisar antes de generar todo.

## Para cambiar un texto y volver a generar
1. Instalar Node.js, `npm i playwright` y ffmpeg.
2. Editar el `label` o el `text` de la escena en `scenes.js`.
3. **Abrir un servidor en la raíz del repo**: `python3 -m http.server 8000`. Es obligatorio: si la página se abre como archivo (`file://`), el navegador no deja leer los píxeles de las fotos y el video sale en blanco o con error.
4. En otra terminal: `node Videos/fuente/render.js nacional-oro` (o varios nombres separados por espacio; sin nombres genera los 10). Los videos salen en `Videos/fuente/out/`.
5. Copiar el `.webm` y el `.mp4` a `Videos/Transiciones/` (o a `Intro/` y `Final/`).

Para revisar unos cuadros antes: `node Videos/fuente/preview.js '{"oro-florero":[1,3.5]}'` → `Videos/fuente/prev/`.

Las fuentes usadas son Crimson Text, Cardo, Anton y Courier; si no están instaladas, el navegador usa otras parecidas.

## La voz del narrador
Los textos están en `narracion.json` (escritos como se pronuncian: «mil ochocientos diez», no «1810»).
`voz.py` los convierte en audio sin internet:
1. **Piper** (síntesis de voz libre) lee el texto con la voz `es-carlfm-x-low` (`pip install piper-tts`; la voz se descarga de las *releases* de `rhasspy/piper` en GitHub, archivo `voice-es-carlfm-x-low.tar.gz`).
2. **ffmpeg + rubberband** baja el tono un 20 % (de ~120 Hz a ~100 Hz) sin cambiar la velocidad: la voz suena más grave.
3. **numpy** agrega la ronquera: una vibración lenta e irregular del volumen (≈46 Hz, como unas cuerdas vocales gastadas), un poco de soplo que sigue la intensidad de la voz y una saturación suave.
4. **ffmpeg** ecualiza (más pecho en 115 Hz, menos nasal en 420 Hz), comprime, añade una sala pequeña y normaliza a −16 LUFS.

```
python3 Videos/fuente/voz.py ruta/es-carlfm-x-low.onnx /tmp/narr           # todas las líneas → /tmp/narr/<clave>.wav
NARR=/tmp/narr node Videos/fuente/render.js nacional-oro                     # video con la voz mezclada
ffmpeg -i /tmp/narr/intro-1.wav -b:a 112k Videos/Narracion/intro-1.mp3       # intro y final van aparte
```
Con `NARR`, cada transición se vuelve más lenta lo necesario para que la narración quepa (empieza a los 0,3 s y termina 0,8 s antes del final).
