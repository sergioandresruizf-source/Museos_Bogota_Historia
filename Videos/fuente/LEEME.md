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
