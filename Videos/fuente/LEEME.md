# Cómo se generaron los videos

Los 10 videos de `Videos/` (intro, final y las 8 transiciones) se dibujan con código en un lienzo de 1280×720 a 30 cuadros por segundo: el fondo de cada escena se desenfoca una sola vez y lo importante va nítido al centro.

- `scenes.js`: todas las escenas. Cada una tiene `dur` (duración), `label` y `text` (los textos de arriba) y una función `draw(t)`.
- `page.html`: la página donde se dibujan.
- `render.js`: abre la página con Playwright, dibuja cada cuadro y lo codifica con ffmpeg en `.webm` (VP9) y `.mp4` (H.264), sin audio.
- `preview.js`: guarda cuadros sueltos como JPG para revisar antes de generar todo.

## Para cambiar un texto y volver a generar
1. Instalar Node.js, `npm i playwright` y ffmpeg.
2. Editar el `label` o el `text` de la escena en `scenes.js`.
3. `node render.js nacional-oro` (o varios nombres separados por espacio). Los videos salen en `out/`.
4. Copiar el `.webm` y el `.mp4` a `Videos/Transiciones/` (o a `Intro/` y `Final/`).

Las fuentes usadas son Crimson Text, Cardo, Anton y Courier; si no están instaladas, el navegador usa otras parecidas.
