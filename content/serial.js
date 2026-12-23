// The serial. One new episode for every two days of practice.
// To add one, copy the shape: { titulo: "...", texto: `...` }

const SERIAL = {
  titulo: "La ciudad que no mentía",
  capitulos: [
    { titulo: "El Faro", texto: `En Puerto Hondo la niebla entra por la noche, como los gatos y las malas noticias, y nadie sabe nunca qué hora es. Para eso está el Faro.

Todas las mañanas, a las siete, su voz sale por las bocinas de bronce que cuelgan en cada esquina, verdes de tan viejas, y dice la verdad: la hora, el clima, quién ha nacido, quién ha muerto. En doscientos años no se había equivocado ni una vez.

Yo me llamo Leonor. Aquel invierno tenía catorce años y trabajaba para la Orden, en el sótano del archivo, copiando listas de nombres a la luz de una lámpara de gas. Tenía buena letra. Nadie me explicó para qué servían las listas.

Tampoco pregunté. Ese fue mi primer error.` },
    { titulo: "Una piedra", texto: `El archivo había sido un convento. Todavía olía a cera y a rezos, y los estantes se perdían en la oscuridad como calles sin nombre. Ahí guardaba la Orden todo lo que no quería tirar ni explicar.

Un martes de lluvia me mandaron a limpiar el último estante. Detrás de un siglo de polvo había una caja sin fecha. En la etiqueta, una sola palabra: PIEDRA.

La abrí. Era una piedra, en efecto: gris, ovalada, del tamaño de un melón pequeño. La levanté y casi la suelto.

Estaba caliente.

Y entonces, desde adentro, algo golpeó tres veces, como quien llama a una puerta y ya está perdiendo la paciencia.` },
    { titulo: "No era una piedra", texto: `Quiero dejar claro que intenté hacer lo correcto. Iba a avisar a la capitana. Incluso di dos pasos.

Entonces la piedra se partió, con un ruido de hielo en primavera, y salió una nariz. Luego un ala mojada. Luego un suspiro como de tetera. La llama de mi lámpara se inclinó hacia aquella criatura, como si la saludara.

Era del color de la ceniza y cabía en mis dos manos. Me miró como si yo hubiera llegado doscientos años tarde.

Después me arrancó un botón del uniforme, lo masticó despacio y se durmió sobre mi zapato.

Los dragones se habían extinguido hacía dos siglos. Lo sabía todo el mundo. Lo había dicho el Faro.` },
    { titulo: "Las siete en punto", texto: `Vivíamos en el último piso de una casa que se quejaba de noche, en una calle tan estrecha que el sol solo la visitaba en junio. Ahí escondí a Ceniza, en el cajón de los calcetines. Se comió cuatro.

A las siete, como siempre, despertaron las bocinas.

«Buenos días. Son las siete. Hoy lloverá por la tarde.» Hubo una pausa. El Faro nunca hacía pausas. «No hay dragones.»

Abajo, en la niebla, la gente siguió caminando con sus paraguas negros. ¿Por qué iba a sorprenderse? Era como decir que no hay unicornios.

Pero yo tenía uno masticando mi almohada, y por primera vez en mi vida pensé tres palabras que en Puerto Hondo no se decían juntas ni en voz baja:

El Faro miente.` },
    { titulo: "Un ladrón mediocre", texto: `Volví al archivo con Ceniza en la mochila. No iba a dejarla sola con mis calcetines.

Al fondo, donde no debía haber nadie, temblaba una vela. Un muchacho con un abrigo demasiado elegante para ser suyo buscaba algo dentro de una caja vacía. La caja que decía PIEDRA.

—Soy el inspector de cajas —dijo, sin perder la calma.

—No existe ese puesto.

—Es muy nuevo.

Se llamaba Nadir y era, según él, el mejor ladrón de la ciudad. Alguien sin nombre, con guantes grises, le había pagado una fortuna por robar una piedra.

—¿Y no preguntaste para qué? —le dije.

—¿Tú preguntas?

No supe qué contestar. Entonces mi mochila estornudó, y a Nadir se le quemaron las cejas.` },
    { titulo: "La capitana", texto: `Se oyeron botas en la escalera. Solo una persona en la Orden caminaba así, como si el piso le debiera dinero: la capitana Ferrán. Iba siempre de negro, y decían que no había dormido desde el día en que enterró a su marido. Otros decían que el marido no estaba muerto cuando lo enterró.

—Huele a humo —dijo.

Nadir y yo nos miramos. Él no tenía cejas. Yo tenía una mochila que respiraba.

—Fui yo —dijo Nadir—. Estaba fumando. Es un vicio horrible.

Lo castigaron con diez días de limpiar letrinas. Mientras se lo llevaban, me guiñó un ojo sin ceja.

No sabía si me había salvado a mí o a su fortuna. Se lo pregunté después. Me dijo que él tampoco.` },
    { titulo: "La niña del tejado", texto: `Ceniza necesitaba volar, y mi cuarto no daba para más. Subimos a la azotea a medianoche, entre chimeneas y ángeles de piedra a los que la lluvia les había borrado la cara.

Uno de los ángeles movió los pies.

Era una niña. Estaba sentada en el borde, sobre el vacío, con un abrigo enorme que había sido de alguien mucho más grande. No se volteó.

—Tu dragón vuela con el codo izquierdo —dijo—. Así se va a caer.

Ceniza se cayó.

La niña saltó detrás. Yo grité. La niebla se cerró sobre las dos como agua, y durante un segundo no hubo nada. Luego volvió a subir, con Ceniza en brazos y el abrigo abierto, y entendí para qué era el abrigo.

Tenía alas.` },
    { titulo: "Doce jaulas", texto: `Se llamaba Lía y no contestaba preguntas. Contaba las cosas cuando quería, mirando hacia el mar.

—Hay una isla —dijo la tercera noche—. No sale en los mapas. Hay una casa con las ventanas tapadas, y abajo, doce jaulas.

—¿Y las otras once?

La lluvia siguió cayendo. No contestó.

—¿Cómo saliste?

—Alguien me abrió. Un muchacho con uniforme de la Orden. No quiso venir conmigo. Dijo que tenía una hermana.

Se me secó la boca.

—¿Cómo era?

—Tenía una cicatriz aquí. —Se tocó la barbilla—. Me dijo que se la hizo su hermana, con una cuchara.

Fue con un tenedor. Tomás siempre cuenta mal esa historia.` },
    { titulo: "Mi hermano vuelve", texto: `Tomás llevaba un año destinado «fuera de la ciudad». Mandaba cartas cortas, todas iguales, que parecían escritas por alguien parado detrás de él.

Volvió un jueves, sin avisar, con la niebla pegada al abrigo. Estaba más alto y más flaco. Antes hablaba hasta dormido; ahora comía en silencio, mirando la puerta, como si hubiera dejado a alguien del otro lado.

—¿Cómo es la isla? —le pregunté.

Dejó el tenedor en la mesa con mucho cuidado.

—¿Qué isla?

Mamá sirvió más sopa. En la pared, el retrato de mi abuelo nos miraba con cara de saberlo todo. Nadie dijo nada durante un rato.

—Leonor —dijo él por fin, en voz baja—, ¿por qué te faltan todos los botones?` },
    { titulo: "Una noche", texto: `Esperó a que mamá se durmiera. Luego entró con una vela y abrió mi cajón de los calcetines, como si siempre hubiera sabido dónde buscar.

Ceniza le enseñó los dientes. Tenía tres.

—Tengo que entregarla —dijo Tomás.

—A Lía no la entregaste.

Se puso blanco. No sabía que yo sabía.

—Por eso mismo. Ya no confían en mí. Si fallo otra vez, los que pagan son mamá y tú.

Se sentó en mi cama. La vela le dibujaba en la pared una sombra mucho más vieja que él. De pronto, sin embargo, parecía otra vez mi hermano.

—Te doy una noche —dijo—. Mañana, a las siete, les diré la verdad.

Y sopló la vela, para que yo no le viera la cara.` },
    { titulo: "Hacia abajo", texto: `Hay dos maneras de salir de Puerto Hondo: el mar y las montañas. Las dos estaban vigiladas.

—Hay una tercera —dijo Nadir, que todavía olía a letrina—. Hacia abajo.

Debajo de la ciudad hay otra ciudad. Entramos por la cripta de una iglesia sin campanas: un ladrón sin cejas, una niña que odiaba los techos bajos, un dragón con hipo y yo. Bajamos entre nichos y nombres gastados, por una escalera que nadie había barrido desde que murieron todos los que la usaban.

Cada vez que Ceniza tenía hipo, se iluminaba el túnel, y los muertos nos miraban un instante.

—Por fin sirve para algo —dijo Nadir, en voz muy baja.

Ceniza se comió su último botón mirándolo a los ojos.` },
    { titulo: "Las paredes", texto: `En lo más hondo, donde se acababan los muertos, las paredes estaban pintadas.

Dragones sobre la bahía. Dragones cargando piedra, encendiendo hornos, durmiendo en las plazas con niños en el lomo. Los colores seguían vivos, como si el pintor acabara de salir a cenar. Nadie huía. Nadie peleaba.

—En la escuela nos dijeron que quemaron la ciudad —dije.

—En la escuela te dijeron que la construyeron ustedes —dijo Lía.

La última pintura estaba raspada con un cuchillo, con rabia, hasta la piedra. Solo quedaba una esquina: una torre, una cadena y, dentro de la torre, un ojo.

Debajo había una fecha. Hacía doscientos años.

El ojo, lo juro, parecía estar esperando a alguien.` },
    { titulo: "Mi letra", texto: `Más adelante había una puerta con luz por debajo. Era una oficina de la Orden: lámparas, sellos, un abrigo en el perchero, un café todavía tibio. No hay nada que dé más miedo que un café todavía tibio.

En la mesa, una carpeta negra decía ISLA. Adentro había listas de nombres. Al lado de cada nombre, una jaula.

Tardé en entender por qué me sentía tan mal. No eran los nombres. Era la letra.

Era redonda, clara, muy bonita. Una letra excelente.

Era la mía.

Durante dos años yo había copiado esas listas, en mi sótano, con cuidado de no manchar el papel. Nunca pregunté para qué servían. Se me había olvidado que un nombre siempre es de alguien.` },
    { titulo: "Número siete", texto: `Podía haber cerrado la carpeta. Nadie más la había visto. Lo pensé, y quiero que lo sepas, porque estoy contando la verdad.

—Lía —dije—. Tienes que ver esto.

Leyó despacio, acercando la hoja a la lámpara. Su nombre era el séptimo.

—¿Tú escribiste esto?

—Sí.

—¿Sabías qué era?

—No. —Y luego, porque no era suficiente—: No pregunté.

Hay silencios que hacen ruido. Aquel lo oigo todavía.

Lía dobló la hoja en cuatro partes, se la guardó en el abrigo y se fue por el túnel, sin lámpara, hasta que la oscuridad la borró. Nadie la siguió.

Hasta Ceniza dejó de tener hipo.` },
    { titulo: "La cuerda", texto: `Pasaron tres horas, o tres años. Bajo tierra no hay Faro que te lo diga. Nadir intentó contar un chiste y se arrepintió a la mitad.

Entonces algo pesado cayó a mis pies: una cuerda larga, de barco, que olía a sal.

—La robé en el muelle —dijo la voz de Lía desde lo oscuro—. Para subir a la torre.

—Creí que no ibas a volver.

—No te he perdonado —dijo—. Son dos cosas distintas.

Se sentó lejos de mí, donde apenas llegaba la luz. Pero se sentó.

—En esa lista hay once nombres más —dijo—. Quiero preguntarle al Faro dónde están. Dicen que nunca miente.` },
    { titulo: "Un plan malo", texto: `Hicimos el plan en la cripta, sobre la tumba de un tal don Evaristo, que no se opuso. Era este:

Uno. Cruzar la bahía en un bote robado.
Dos. Subir trescientos metros de torre con una cuerda de cien.
Tres. Hacerle una pregunta a una máquina que lo sabe todo.
Cuatro. No acabar como don Evaristo.

—El dos no funciona —dije.

—El cuatro tampoco —dijo Nadir—. Pero los planes buenos los conocen los guardias.

Lía estaba callada, mirándolo. Yo debí mirarlo también. Nadir se reía demasiado, y no dejaba de tocarse el bolsillo, donde sonaban unas monedas que antes no tenía.` },
    { titulo: "La bahía", texto: `Remamos sin hablar. El agua era negra y lisa como un piano cerrado. Sobre nosotros giraba la luz del Faro, lenta, tocando la niebla como un ciego que busca una cara.

—¿Te has preguntado —dijo Nadir— qué harías si solo hubiera una forma de entrar en un sitio, y fuera una forma horrible?

—¿Como por la chimenea?

—Peor.

Dejó de remar. Sin su sonrisa parecía mucho más joven.

—Perdóname, Leonor. O no me perdones. Pero acuérdate de que te lo dije antes.

Entonces, una por una, se encendieron las lámparas. Seis barcos. Y en el primero, de pie, vestida de luto, con las manos en la espalda, la capitana Ferrán.` },
    { titulo: "El precio", texto: `—Buen trabajo —dijo la capitana, y le lanzó a Nadir una bolsa. Llevaba guantes grises.

Él la atrapó sin mirarnos.

Quisiera decir que grité algo inteligente. La verdad es que le tiré un remo. Fallé.

A Lía le ataron las alas. No dijo nada, pero cerró los ojos, y supe que por dentro estaba otra vez en la isla. A Ceniza la metieron en una jaula de hierro, y ella, muy despacio, empezó a comerse el candado.

—¿Adónde nos llevan? —pregunté.

La torre salió de la niebla, enorme y casi sin ventanas.

—Querían ver el Faro, ¿no? —dijo la capitana—. Pues van a verlo por dentro.

Y entonces, por fin, entendí la pregunta de Nadir.` },
    { titulo: "Por la puerta", texto: `La celda estaba a la mitad de la torre. En las paredes había nombres escritos con las uñas. El viento subía por la escalera cantando algo sin letra. A medianoche se abrió la puerta.

Era Nadir, con las llaves, el uniforme de un guardia y un ojo morado.

—Trescientos metros de torre —dijo—. Nos ahorré la mitad.

Lía le dio un puñetazo. Luego tomó las llaves.

—Podías habernos avisado —dije.

—Mientes fatal, Leonor. Se te ponen rojas las orejas.

Era cierto, y eso fue lo que más me molestó.

Ceniza escupió un pedazo de candado, eructó una chispa y nos miró como diciendo: ¿subimos o no?` },
    { titulo: "La máquina", texto: `Arriba no había ninguna máquina.

Había una sala redonda, alta como una catedral, una cadena más gruesa que yo y, en el centro, un dragón. Era blanca de tan vieja. El hierro le había dejado en el cuello una marca que ya parecía parte de ella. La luz del Faro era su fuego. La voz de las bocinas era su voz.

—Buenas noches —dijo, y la reconocí. Había oído esa voz todas las mañanas de mi vida—. Son las doce y nueve. Traes un huevo mío.

—Ya no es un huevo —dije, como una tonta.

Ceniza asomó la nariz. El Faro cerró los ojos, y la luz tembló sobre toda la bahía. Tardó mucho en abrirlos.

—Ya lo veo —dijo.` },
    { titulo: "Una sola palabra", texto: `—Usted mintió —le dije—. Dijo que no había dragones.

—Los dragones no podemos mentir —dijo—. Es una enfermedad de ustedes.

—Yo la oí.

—Oíste lo que ellos dejaron pasar.

Me enseñó la mesa del rincón: una lámpara, unas tijeras pequeñas y miles de cintas negras, colgadas como ropa de luto. La Orden grababa cada frase y la revisaba antes de las siete.

—Aquella mañana dije: «No hay dragones libres.»

Una palabra. Habían cortado una sola palabra.

La busqué con los ojos en el suelo, entre los recortes. Había doscientos años de recortes. Nos llegaban a los tobillos, y crujían al pisarlos como hojas secas.` },
    { titulo: "Las razones de Tomás", texto: `—Aléjate de la cadena, Leonor.

Tomás estaba en la puerta, empapado. Solo.

—¿Tú lo sabías?

—Desde hace un año. —Tenía la voz rota—. Si ella se va, se apaga la luz. Hay cuarenta barcos ahí afuera esta noche, con esta niebla. En la isla intentaban hacer algo que la reemplazara. Con alas, con fuego. Por eso las jaulas.

—Eran niños —dijo Lía.

—¡Ya lo sé! ¿Por qué crees que abrí la tuya? A los otros once los oigo todas las noches.

Nadie habló. La vieja dragona lo miraba sin odio, y creo que eso fue lo que él no pudo soportar.

Afuera, un barco tocó la sirena, muy lejos, confiando en nosotros.` },
    { titulo: "Las siete, otra vez", texto: `Todos me miraban. No sé por qué. Yo era la de la buena letra.

—¿Qué quiere usted? —le pregunté al Faro.

Se quedó inmóvil.

—En doscientos años —dijo— nadie me había hecho una pregunta que no supiera contestar.

Esperamos a que llegaran a puerto los cuarenta barcos. Uno por uno, como fantasmas que encuentran su casa, hasta el amanecer. Tomás los contó en voz alta. Luego conecté las bocinas y tiré las tijeras al mar.

A las siete, Puerto Hondo no oyó el clima. Oyó mi voz, que temblaba, leyendo una lista de nombres. En las calles se fueron parando los paraguas. La leí completa, despacio, como se lee en los entierros y en los bautizos.

Era mi letra. Por fin sabía para qué servía.` },
    { titulo: "Lo que se vio en la oscuridad", texto: `Al anochecer rompimos la cadena.

El Faro abrió las alas y la torre se quedó pequeña. No dijo adiós: los dragones solo dicen lo que es verdad. Dijo: «Volveré, pero no a esto.»

Y la luz se apagó.

La ciudad entera salió a la calle. Con ella se había ido también la niebla, que quizá nunca fue niebla, sino el humo de doscientos años de cansancio. Encima de los tejados había estrellas. Nadie nos había hablado de ellas. Alguien lloraba; alguien nos insultaba, y quizá tenía razón.

—Miren —dijo Lía.

Al otro lado del mar, donde los mapas dicen que no hay nada, se encendió una luz. Luego otra. Luego siete.

Ceniza, en mi hombro, contestó.` }
  ],
  final: "Aquí termina lo que está escrito. ¿Quién encendió esas luces? ¿Va a perdonar Lía a Leonor? ¿Para qué quería la capitana la piedra? El capítulo 25 no existe todavía: alguien tiene que escribirlo."
};

if (typeof module !== "undefined") module.exports = { SERIAL };
