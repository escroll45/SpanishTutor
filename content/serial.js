// The serial. One new episode for every two days of practice.
// To add one, copy the shape: { titulo: "...", texto: `...` }

const SERIAL = {
  titulo: "La ciudad que no mentía",
  capitulos: [
    { titulo: "El Faro", texto: `En Puerto Hondo nadie tiene reloj. Para qué, si está el Faro.

Todas las mañanas, a las siete, la voz del Faro sale por las bocinas y dice la verdad: la hora, el clima, quién ganó, quién perdió. En doscientos años no se ha equivocado ni una vez.

Yo me llamo Ximena, tengo catorce años y trabajo para la Orden, en el archivo. Copio listas de nombres porque tengo buena letra. Nadie me ha explicado para qué sirven las listas.

Tampoco he preguntado. Ese fue mi primer error.` },
    { titulo: "Una piedra", texto: `El archivo guarda todo lo que la Orden no quiere tirar ni explicar. Aquel martes me mandaron a limpiar el último estante.

Había una caja sin fecha. En la etiqueta, una sola palabra: PIEDRA.

La abrí. Era una piedra, en efecto: gris, ovalada, del tamaño de un melón pequeño. La levanté para sacudir el polvo y casi la suelto.

Estaba caliente.

Y entonces, desde adentro, algo golpeó tres veces, como quien llama a una puerta y ya está perdiendo la paciencia.` },
    { titulo: "No era una piedra", texto: `Quiero dejar claro que intenté hacer lo correcto. Iba a avisar a la capitana. Incluso di dos pasos.

Entonces la piedra se partió, y salió una nariz. Luego un ala mojada. Luego un ruido como de tetera.

Era del color de la ceniza y cabía en mis dos manos. Me miró como si yo hubiera llegado tarde.

Después me arrancó un botón del uniforme, lo masticó despacio y se durmió sobre mi zapato.

Los dragones se extinguieron hace doscientos años. Lo sabe todo el mundo. Lo dijo el Faro.` },
    { titulo: "Las siete en punto", texto: `Esa noche escondí a Ceniza en el cajón de los calcetines. Se comió cuatro.

A las siete, como siempre, sonaron las bocinas.

«Buenos días. Son las siete. Hoy lloverá por la tarde.» Hubo una pausa. El Faro nunca hace pausas. «No hay dragones.»

En la calle la gente siguió caminando. ¿Por qué iba a sorprenderse? Era como decir que no hay unicornios.

Pero yo tenía uno masticando mi almohada, y por primera vez en mi vida pensé tres palabras que en Puerto Hondo no se dicen juntas:

El Faro miente.` },
    { titulo: "Un ladrón mediocre", texto: `Al día siguiente volví al archivo con Ceniza en la mochila. No iba a dejarla sola con mis calcetines.

En el último estante había un muchacho buscando algo dentro de una caja vacía. La caja que decía PIEDRA.

—Soy el inspector de cajas —dijo.

—No existe ese puesto.

—Es muy nuevo.

Se llamaba Nadir y era, según él, el mejor ladrón de la ciudad. Alguien le había pagado una fortuna por robar una piedra.

Entonces mi mochila estornudó, y a Nadir se le quemaron las cejas.` },
    { titulo: "La capitana", texto: `Se oyeron botas. Solo una persona en la Orden camina así, como si el piso le debiera dinero: la capitana Ferrán.

—Huele a humo —dijo.

Nadir y yo nos miramos. Él no tenía cejas. Yo tenía una mochila que respiraba.

—Fui yo —dijo Nadir—. Estaba fumando. Es un vicio horrible.

Lo castigaron con diez días de limpiar letrinas. Mientras se lo llevaban, me guiñó un ojo sin ceja.

Todavía no sabía si me había salvado a mí o a su fortuna. Se lo pregunté después. Me dijo que él tampoco.` },
    { titulo: "La niña del tejado", texto: `Ceniza necesitaba volar, y mi cuarto no daba para más. Subimos a la azotea de noche.

Ya había alguien ahí.

Estaba sentada en el borde, con los pies colgando sobre la ciudad. Llevaba un abrigo enorme en pleno agosto. No se volteó.

—Tu dragón vuela con el codo izquierdo —dijo—. Así se va a caer.

Ceniza se cayó.

La niña saltó del tejado. Yo grité. Un segundo después volvió a subir, con Ceniza en brazos y el abrigo abierto, y entendí para qué era el abrigo.

Tenía alas.` },
    { titulo: "Doce jaulas", texto: `Se llamaba Lía y no contestaba preguntas. Contaba las cosas cuando quería, mirando hacia otro lado.

—Hay una isla —dijo la tercera noche—. Hay un laboratorio. Había doce jaulas.

—¿Y las otras once?

No contestó.

—¿Cómo saliste?

—Alguien me abrió. Un muchacho con uniforme de la Orden. No quiso venir conmigo. Dijo que tenía una hermana.

Se me secó la boca.

—¿Cómo era?

—Tenía una cicatriz aquí —se tocó la barbilla—. Me dijo que se la hizo su hermana, con una cuchara.

Fue con un tenedor. Tomás siempre cuenta mal esa historia.` },
    { titulo: "Mi hermano vuelve", texto: `Tomás llevaba un año destinado «fuera de la ciudad». Mandaba cartas cortas, todas iguales.

Volvió un jueves, sin avisar. Estaba más alto y más flaco. Antes hablaba hasta dormido; ahora comía en silencio, mirando la puerta.

—¿Cómo es la isla? —le pregunté.

Dejó el tenedor en la mesa con mucho cuidado.

—¿Qué isla?

Mamá sirvió más sopa. Nadie dijo nada durante un rato.

—Ximena —dijo él por fin, en voz baja—, ¿por qué te faltan todos los botones?` },
    { titulo: "Una noche", texto: `Esperó a que mamá se durmiera. Luego abrió mi cajón de los calcetines, como si siempre hubiera sabido dónde buscar.

Ceniza le enseñó los dientes. Tenía tres.

—Tengo que entregarla —dijo Tomás.

—A Lía no la entregaste.

Se puso blanco. No sabía que yo sabía.

—Por eso mismo —dijo—. Ya no confían en mí. Si fallo otra vez, los que pagan son mamá y tú.

Se sentó en mi cama. De pronto parecía otra vez mi hermano.

—Te doy una noche. Mañana, a las siete, les diré la verdad.` },
    { titulo: "Hacia abajo", texto: `Hay dos maneras de salir de Puerto Hondo: el mar y las montañas. Las dos estaban vigiladas.

—Hay una tercera —dijo Nadir, que olía todavía a letrina—. Hacia abajo.

Debajo de la ciudad hay otra ciudad. Entramos por el sótano de una panadería: un ladrón sin cejas, una niña que odiaba los techos bajos, un dragón con hipo y yo.

Cada vez que Ceniza tenía hipo, se iluminaba el túnel.

—Por fin sirve para algo —dijo Nadir.

Ceniza se comió su último botón mirándolo a los ojos.` },
    { titulo: "Las paredes", texto: `En lo más hondo, las paredes estaban pintadas.

Dragones sobre la bahía. Dragones cargando piedra, encendiendo hornos, durmiendo en las plazas con niños en el lomo. Nadie huía. Nadie peleaba.

—En la escuela nos dijeron que quemaron la ciudad —dije.

—En la escuela te dijeron que la construyeron ustedes —dijo Lía.

La última pintura estaba raspada con un cuchillo. Solo quedaba una esquina: una torre, una cadena y, dentro de la torre, un ojo.

Debajo había una fecha. Hacía doscientos años.` },
    { titulo: "Mi letra", texto: `Más adelante encontramos una oficina de la Orden: lámparas, sellos, un café todavía tibio. Y en la mesa, una carpeta que decía ISLA.

Adentro había listas de nombres. Al lado de cada nombre, una jaula.

Tardé en entender por qué me sentía tan mal. No eran los nombres. Era la letra.

Era redonda, clara, muy bonita. Una letra excelente.

Era la mía.

Durante dos años yo había copiado esas listas, con cuidado de no manchar el papel. Nunca pregunté para qué servían.` },
    { titulo: "Número siete", texto: `Podía haber cerrado la carpeta. Nadie más la había visto. Lo pensé, y quiero que lo sepas, porque estoy contando la verdad.

—Lía —dije—. Tienes que ver esto.

Leyó despacio. Su nombre era el séptimo.

—¿Tú escribiste esto?

—Sí.

—¿Sabías qué era?

—No. —Y luego, porque no era suficiente—: No pregunté.

Lía dobló la hoja en cuatro partes, se la guardó en el abrigo y se fue por el túnel, sin lámpara. Nadie la siguió.

Hasta Ceniza dejó de tener hipo.` },
    { titulo: "La cuerda", texto: `Pasaron tres horas. Nadir intentó contar un chiste y se arrepintió a la mitad.

Entonces algo pesado cayó a mis pies: una cuerda, larga, de barco.

—La robé en el muelle —dijo Lía desde la oscuridad—. Para subir a la torre.

—Creí que no ibas a volver.

—No te he perdonado —dijo—. Son dos cosas distintas.

Se sentó lejos de mí, pero se sentó.

—En esa lista hay once nombres más —dijo—. Quiero preguntarle al Faro dónde están. Dicen que nunca miente.` },
    { titulo: "Un plan malo", texto: `El plan era este:

Uno. Cruzar la bahía en un bote robado.
Dos. Subir trescientos metros de torre con una cuerda de cien.
Tres. Hacerle una pregunta a una máquina que lo sabe todo.
Cuatro. No morir.

—El dos no funciona —dije.

—El cuatro tampoco —dijo Nadir—. Pero los planes buenos los conocen los guardias.

Lía estaba callada, mirándolo. Yo debí mirarlo también. Nadir se reía demasiado, y no dejaba de tocarse el bolsillo, donde sonaban unas monedas que antes no tenía.` },
    { titulo: "La bahía", texto: `Remamos sin hablar. Sobre nosotros giraba la luz del Faro, lenta, como un ojo que busca algo.

—¿Te has preguntado —dijo Nadir— qué harías si solo hubiera una forma de entrar en un sitio, y fuera una forma horrible?

—¿Como por la chimenea?

—Peor.

Dejó de remar.

—Perdóname, Ximena. O no me perdones. Pero acuérdate de que te lo dije antes.

Entonces se encendieron las lámparas. Seis barcos. Y en el primero, de pie, con las manos en la espalda, la capitana Ferrán.` },
    { titulo: "El precio", texto: `—Buen trabajo —dijo la capitana, y le lanzó a Nadir una bolsa.

Él la atrapó sin mirarnos.

Quisiera decir que grité algo inteligente. La verdad es que le tiré un remo. Fallé.

A Lía le ataron las alas. A Ceniza la metieron en una jaula de hierro, y ella, muy despacio, empezó a comerse el candado.

—¿Adónde nos llevan? —pregunté.

—Querían ver el Faro, ¿no? —dijo la capitana—. Pues van a verlo por dentro.

Y entonces, por fin, entendí la pregunta de Nadir.` },
    { titulo: "Por la puerta", texto: `La celda estaba a la mitad de la torre. A medianoche se abrió la puerta.

Era Nadir, con las llaves, el uniforme de un guardia y un ojo morado.

—Trescientos metros de torre —dijo—. Nos ahorré la mitad.

Lía le dio un puñetazo. Luego tomó las llaves.

—Podías habernos avisado —dije.

—Mientes fatal, Ximena. Se te ponen rojas las orejas.

Era cierto, y eso fue lo que más me molestó.

Ceniza escupió un pedazo de candado, eructó una chispa y nos miró como diciendo: ¿subimos o no?` },
    { titulo: "La máquina", texto: `Arriba no había ninguna máquina.

Había una sala redonda, una cadena más gruesa que yo y, en el centro, un dragón del tamaño de una iglesia. Era blanca de tan vieja. La luz del Faro era su fuego. La voz de las bocinas era su voz.

—Buenas noches —dijo—. Son las doce y nueve. Traes un huevo mío.

—Ya no es un huevo —dije, como una tonta.

Ceniza asomó la nariz. El Faro cerró los ojos. Tardó mucho en abrirlos.

—Ya lo veo —dijo.` },
    { titulo: "Una sola palabra", texto: `—Usted mintió —le dije—. Dijo que no había dragones.

—Los dragones no podemos mentir —dijo—. Es una enfermedad de ustedes.

—Yo la oí.

—Oíste lo que ellos dejaron pasar.

Me enseñó la mesa: cables, bocinas, unas tijeras pequeñas y miles de cintas. La Orden grababa cada frase y la revisaba antes de las siete.

—Aquella mañana dije: «No hay dragones libres.»

Una palabra. Habían cortado una sola palabra.

Pensé en doscientos años de mañanas, y en todas las palabras que faltaban.` },
    { titulo: "Las razones de Tomás", texto: `—Aléjate de la cadena, Ximena.

Tomás estaba en la puerta. Solo.

—¿Tú lo sabías?

—Desde hace un año. —Tenía la voz rota—. Si ella se va, se apaga la luz. Hay cuarenta barcos ahí afuera esta noche. En la isla intentaban hacer algo que la reemplazara. Con alas, con fuego. Por eso las jaulas.

—Eran niños —dijo Lía.

—¡Ya lo sé! ¿Por qué crees que abrí la tuya?

Nadie habló. Afuera, un barco tocó la sirena, muy lejos, confiando en nosotros.` },
    { titulo: "Las siete, otra vez", texto: `Todos me miraban. No sé por qué. Soy la de la buena letra.

—¿Qué quiere usted? —le pregunté al Faro.

Se quedó inmóvil.

—En doscientos años —dijo— nadie me había hecho una pregunta que no supiera contestar.

Esperamos a que llegaran a puerto los cuarenta barcos. Uno por uno, hasta el amanecer. Luego conecté las bocinas y tiré las tijeras por la ventana.

A las siete, Puerto Hondo no oyó el clima. Oyó mi voz, que temblaba, leyendo una lista de nombres. La leí completa. Era mi letra.` },
    { titulo: "Lo que se vio en la oscuridad", texto: `Al anochecer rompimos la cadena.

El Faro abrió las alas y la torre se quedó pequeña. No dijo adiós: los dragones solo dicen lo que es verdad. Dijo: «Volveré, pero no a esto.»

Y la luz se apagó.

La ciudad entera salió a la calle. Nunca habíamos visto una noche completa. Alguien lloraba; alguien nos insultaba, y quizá tenía razón.

—Miren —dijo Lía.

Al otro lado del mar, donde los mapas dicen que no hay nada, se encendió una luz. Luego otra. Luego siete.

Ceniza, en mi hombro, contestó.` }
  ],
  final: "Aquí termina lo que está escrito. ¿Quién encendió esas luces? ¿Va a perdonar Lía a Ximena? ¿Quién le pagó a Nadir por la piedra? El capítulo 25 no existe todavía: alguien tiene que escribirlo."
};

if (typeof module !== "undefined") module.exports = { SERIAL };
