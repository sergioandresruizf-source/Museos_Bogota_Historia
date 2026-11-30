# Voces del Museo Nacional

Graben aquí las voces de los personajes. **Ningún audio es obligatorio:** si falta un archivo, el juego lee esa línea con la voz sintética del navegador (cada personaje con su propio tono). Si el navegador no tiene voces en español, suenan los pitidos de siempre.

## Cómo grabar
- Un archivo **.mp3** por línea, con el nombre exacto de la columna *Archivo* (minúsculas, con guion bajo).
- Mono, 44,1 kHz, 96–128 kbps. Sin música de fondo (la música ya la pone el juego).
- Lean el texto tal como está: si cambian el texto en el código, vuelvan a grabar esa línea.
- Si una línea es muy larga, en pantalla se parte en dos páginas, pero el audio es **uno solo** y sigue sonando en la segunda página.
- Para desactivar: en `obras.js` → `voces: { sintetica: false }` (sin voz sintética) o `grabadas: false` (ignora esta carpeta).

## Líneas (49)

| Archivo | Personaje | Texto |
|---|---|---|
| `prologo_01.mp3` | Narrador | Bitácora del capitán. Me llaman pirata porque navego sin la bandera de ningún rey. Anoche, la tormenta nos arrastró hasta una isla que no aparece en ningún mapa: la Isla Calavera. |
| `prologo_02.mp3` | Narrador | En la orilla, atado con grilletes a un poste, había un hombre. No era un prisionero de guerra: era prisionero de otros hombres. |
| `prologo_03.mp3` | Indígena | No te acerques al templo, extranjero. Ahí encierran todo lo que ellos llaman pecado, desorden o traición. |
| `prologo_04.mp3` | Capitán | ¿Ellos? ¿Quiénes son ellos? |
| `prologo_05.mp3` | Indígena | El rey, el inquisidor y el conquistador. Decidieron qué memoria es digna y cuál hay que esconder. Todo lo que creyeron contrario a sus normas y a su cultura terminó en esta isla. |
| `prologo_06.mp3` | Indígena | Grabados de la Violencia, banderas de quienes aman distinto, la papeleta de una nueva Constitución, una denuncia contra la minería… Se lo llevaron de 3 islas del museo, y dejaron los muros vacíos. |
| `prologo_07.mp3` | Indígena | A mí me trajeron para cuidarlo. A mi pueblo también lo escondieron así: primero nuestras cosas, después nuestra voz. |
| `prologo_08.mp3` | Narrador | El capitán rompe los grilletes con la culata de su pistola. |
| `prologo_09.mp3` | Capitán | Entonces esta isla no guarda tesoros: guarda historia robada. Y la historia no es de quien la encierra, sino de quien la vive. Voy a devolver cada obra a donde pertenece. |
| `prologo_10.mp3` | Indígena | Dentro hay trampas, y el chamán que protege el templo no confía en nadie que llegue en barco. Muchos vinieron antes con cruces y espadas. |
| `prologo_11.mp3` | Indígena | Si de verdad vienes a devolver y no a llevarte, demuéstraselo. |
| `indigena_charla_1.mp3` | Indígena | Extranjero… |
| `indigena_charla_2.mp3` | Indígena | El templo está al frente. Cuídate de las trampas, y no le levantes la mano al chamán si no es para defenderte. |
| `indigena_charla_3.mp3` | Indígena | Lo lograste. Ahora llévalas a casa, capitán: que nadie vuelva a decidir por nosotros qué se puede recordar. |
| `reto1_01.mp3` | Capitán | Esta es la Isla Calavera. Aquí quedaron guardadas las obras que removieron de los museos. |
| `reto1_02.mp3` | Narrador | Antes de la Colonia, los pueblos que habitaban estas tierras protegían sus lugares sagrados con trampas: rocas rodantes, fosos con estacas y dardos de cerbatana. |
| `reto1_03.mp3` | Capitán | Mucho cuidado donde pisas. Los fosos se avisan antes de cerrarse… si estás atento. |
| `reto2_01.mp3` | Capitán | Ya recorrimos la sala y vimos las obras removidas. Ahora toca llevárnoslas, una por una, en el saco. |
| `reto2_02.mp3` | Narrador | Las comunidades indígenas guardaban su memoria al ritmo de los tambores. |
| `reto2_03.mp3` | Capitán | Caminaré con el saco a la espalda. Cuando una obra quede justo sobre mí, ¡la tomo al compás del tambor! |
| `chaman_ataque_01.mp3` | Narrador | Justo cuando el pirata cruza la puerta de salida, entre la niebla y los árboles antiguos, una sombra enorme se alza: el Chamán, guardián de la isla. |
| `chaman_ataque_02.mp3` | Chamán | ¡Un colono español! Otra vez llegan por el mar, con sus botas, sus espadas y su codicia. |
| `chaman_ataque_03.mp3` | Capitán | ¡Espera! No soy español. Soy un pirata, y vengo a devolver las obras que se llevaron. |
| `chaman_ataque_04.mp3` | Chamán | Mentiras. Ya conozco esas palabras… las mismas con las que nos quitaron la tierra, el oro y hasta los nombres. |
| `chaman_ataque_05.mp3` | Capitán | Escúchame, por favor. Yo no vine a quitarles nada… |
| `chaman_ataque_06.mp3` | Chamán | ¡Basta! No oiré más a un invasor. ¡La isla te devolverá al mar! |
| `chaman_acepta_01.mp3` | Narrador | El golpe rompe su escudo. El chamán se deshace en humo y luciérnagas… pero esta vez su voz no ataca: se queda a escuchar. |
| `chaman_acepta_02.mp3` | Capitán | No vine a robar, chamán. Vengo a devolver lo que otros escondieron aquí. |
| `chaman_acepta_03.mp3` | Chamán | …Muchos llegaron hablando de devolver y se llevaron hasta el nombre de nuestros ríos. Pero tú liberaste al guardián de la orilla, y no golpeaste al vencido. |
| `chaman_acepta_04.mp3` | Chamán | Llévate las obras. Que vuelvan a las salas donde la gente pueda mirarlas y recordar. |
| `chaman_acepta_05.mp3` | Chamán | Te esperan en Isla 4 · Memoria y nación, Isla 6 · Hacer sociedad y Sala 8 · Tierra como recurso. Allí siguen el rey, el inquisidor y el conquistador: los que las arrancaron. No te dejarán colgarlas sin pelear. |
| `chaman_acepta_06.mp3` | Chamán | Que el viento te sea favorable, capitán. Buena suerte. |
| `rey_01.mp3` | El Rey | ¡Alto, pirata! Por orden de la Corona, nada de lo que llevas en ese saco vuelve a colgarse en Isla 4 · Memoria y nación. |
| `rey_02.mp3` | El Rey | «La cosecha de los violentos», «La muerte de un desconocido»… cuerpos, muertos, gente sin nombre. Un reino no exhibe sus heridas: las tapa para que el pueblo duerma tranquilo. |
| `rey_03.mp3` | El Rey | Y esa bandera con rostros de cualquiera… La bandera es del rey y del orden, no del pueblo que protesta. A la protesta yo la llamo «libertinaje y desorden». |
| `rey_04.mp3` | Capitán | La memoria de un país no se decreta desde un trono. Lo que tú escondes es lo que más necesitamos recordar. |
| `rey_05.mp3` | El Rey | Entonces tendrás que pasar por encima de la Corona. |
| `rey_final.mp3` | Capitán | La corona rueda por el suelo. Ninguna obra volverá a taparse por decreto real. |
| `inquisidor_01.mp3` | El Inquisidor | Detente, hereje. El Santo Oficio ya juzgó estos objetos y los declaró impuros. |
| `inquisidor_02.mp3` | El Inquisidor | Banderas de colores, zapatos hechos para una mujer trans, cartas escritas desde una cárcel… todo eso va contra la moral y contra el orden que dicta la Iglesia. |
| `inquisidor_03.mp3` | El Inquisidor | Un libro de ideales feministas, ¡escrito por una mujer que quería votar! La papeleta que cambió la Constitución, el bolígrafo de una paz firmada con rebeldes… Todo eso desordena el rebaño. |
| `inquisidor_04.mp3` | Capitán | Lo que tú llamas pecado es la vida de personas reales. Su historia también es la historia de Isla 6 · Hacer sociedad y de todo el país. |
| `inquisidor_05.mp3` | El Inquisidor | Arderás junto a estos objetos, pirata. |
| `inquisidor_final.mp3` | Capitán | La cruz del Inquisidor cae al suelo. Nadie volverá a decidir qué vidas merecen estar en un museo. |
| `conquistador_01.mp3` | El Conquistador | ¿Devolver eso? Esta tierra la tomé en nombre de la Corona, y lo que hay bajo ella me pertenece. |
| `conquistador_02.mp3` | El Conquistador | Ese trapo con la palabra «MINERÍA» sobre la bandera ofende al progreso. El oro, la plata, el carbón: para eso sirve la tierra, no para que los nativos la defiendan. |
| `conquistador_03.mp3` | Capitán | La tierra no es un botín: es el territorio de quienes la habitan. Y esa obra lo dice en voz alta. |
| `conquistador_04.mp3` | El Conquistador | Lo mismo decían los que enterré bajo mis minas. Prepárate, pirata. |
| `conquistador_final.mp3` | Capitán | La espada del Conquistador se oxida en el suelo. La tierra vuelve a contar su propia historia. |

