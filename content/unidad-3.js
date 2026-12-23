unidad(3, "Contar lo que pasó", "The tenses every story runs on.");

tema({
  id: "pret-regular", titulo: "El pretérito", en: "Finished actions", necesita: ["tildes"], tildeCuenta: true, tabla: "pret",
  explica: `
The preterite is a **snapshot**: it happened, it's over.

| | -ar | -er / -ir |
|---|---|---|
| yo | escap**é** | corr**í** |
| tú | escap**aste** | corr**iste** |
| ella | escap**ó** | corr**ió** |
| nosotros | escap**amos** | corr**imos** |
| ellos | escap**aron** | corr**ieron** |

- The accents carry the meaning: *escapo* (I escape) / *escapó* (she escaped).
- **tú never ends in s here.** You'll hear *dijistes, corristes* in many families. It's real speech with a long history, but formal writing wants **dijiste, corriste**.
- Yo keeps the sound of the stem: bus**qu**é, lle**gu**é, empe**c**é.`,
  preguntas: [
    completa("Anoche yo ___ (encontrar) mi retrato en el cajón trece.", "encontré", "pret 1s"),
    completa("Lía ___ (escapar) del teatro con el telón puesto de capa.", "escapó", "pret 3s"),
    completa("Yo ___ (llegar) tarde a mi propia ejecución.", "llegué", "pret 1s"),
    completa("Yo ___ (buscar) una salida y encontré tres problemas.", "busqué", "pret 1s"),
    completa("Tú me ___ (vender) por un barco.", "vendiste", "pret 2s"),
    completa("Los guardias ___ (correr) en la dirección equivocada.", "corrieron", "pret 3p"),
    completa("Ceniza ___ (abrir) un ojo y nos juzgó a todos.", "abrió", "pret 3s"),
    completa("Nosotros ___ (cruzar) el puente antes de que cayera.", "cruzamos", "pret 1p"),
    completa("Ayer yo ___ (apagar) un incendio y nadie me dio las gracias.", "apagué", "pret 1s"),
    completa("La niña ___ (gritar) una sola vez.", "gritó", "pret 3s"),
    completa("¿Tú ___ (escribir) esta amenaza? Tiene faltas de ortografía.", "escribiste", "pret 2s"),
    arregla("Tú me mentistes.", "Tú me mentiste."),
    arregla("Yo busque la llave toda la noche.", "Yo busqué la llave toda la noche."),
    dictado("Alguien robó el mapa y quemó el resto.")
  ],
  escribe: "Cuenta una fuga en cinco acciones, una por frase, sin describir nada. Solo lo que pasó.",
  revisa: ["Yo y ella llevan tilde: -é, -í, -ó, -ió.", "¿Algún «tú» terminó en -stes?"]
});

tema({
  id: "pret-fuerte", titulo: "Tuve, dije, traje", en: "The strong pasts", necesita: ["pret-regular"], tildeCuenta: true,
  explica: `
The oldest, most used verbs changed their stem and **lost their accents**. The stress moved back: **TU**-ve, **DI**-jo.

- tener **tuv-**, estar **estuv-**, poder **pud-**, poner **pus-**, saber **sup-**, haber **hub-**
- hacer **hic-** (él hi**z**o), venir **vin-**, querer **quis-**
- decir **dij-**, traer **traj-**, traducir **traduj-**, conducir **conduj-**

Endings, all the same: **-e, -iste, -o, -imos, -ieron**. After **j** drop the i: di**jeron**, tra**jeron**.

**ir** and **ser** share one past: fui, fuiste, fue, fuimos, fueron. Also: di, dio; vi, vio. No accents.`,
  preguntas: [
    completa("Nadie ___ (saber) quién abrió el cajón.", "supo", "pret 3s"),
    completa("Los guardias ___ (decir) que era el viento.", "dijeron", "pret 3p"),
    completa("Lía ___ (traer) noticias, y ninguna buena.", "trajo", "pret 3s"),
    completa("Yo ___ (tener) que elegir entre mi hermano y la ciudad.", "tuve", "pret 1s"),
    completa("¿Quién ___ (poner) una gallina en mi mochila?", "puso", "pret 3s"),
    completa("Los tres ___ (venir) solos, como pedía la nota.", "vinieron", "pret 3p"),
    completa("Tú ___ (hacer) lo correcto y salió fatal.", "hiciste", "pret 2s"),
    completa("Nosotros no ___ (poder) salvarlos a todos.", "pudimos", "pret 1p"),
    completa("La primera víctima ___ (ser) el reloj.", "fue", "pret 3s"),
    completa("Ella me ___ (dar) la llave y desapareció.", "dio", "pret 3s"),
    completa("Los espías ___ (traducir) mal la profecía.", "tradujeron", "pret 3p"),
    completa("Ceniza ___ (querer) morder a la capitana, y pudo.", "quiso", "pret 3s"),
    arregla("Me trajieron una carta sin firma.", "Me trajeron una carta sin firma."),
    dictado("No hubo testigos, o eso dijeron.")
  ],
  escribe: "Un interrogatorio: ¿qué hiciste, adónde fuiste, qué dijeron, quién lo supo? Escribe preguntas y respuestas.",
  revisa: ["Estos verbos no llevan tilde: dijo, hizo, tuvo, pudo.", "Después de j: -eron."]
});

tema({
  id: "pret-cambios", titulo: "Durmió, pidió, leyó", en: "Third-person surprises", necesita: ["pret-regular"], tildeCuenta: true,
  explica: `
Two small changes, only in **él/ella** and **ellos**:

- **-ir verbs that change in the present** change here too, but more weakly: e → **i**, o → **u**. p**i**dió, m**i**ntieron, s**i**guió, d**u**rmió, m**u**rieron. *-ar and -er verbs never do this:* volvió, pensó.
- **Two vowels squeeze the i into a y**: le**y**ó, ca**y**eron, o**y**ó, hu**y**eron, constru**y**ó. The other persons get a mark: leí, caíste, oímos.`,
  preguntas: [
    completa("El centinela ___ (dormir) durante todo el robo.", "durmió", "pret 3s"),
    completa("Los testigos ___ (mentir), cada uno a su manera.", "mintieron", "pret 3p"),
    completa("Nadie ___ (pedir) perdón.", "pidió", "pret 3s"),
    completa("La capitana ___ (leer) la carta dos veces y se la comió.", "leyó", "pret 3s"),
    completa("Dos fugitivos ___ (caer) al mar; salieron tres.", "cayeron", "pret 3p"),
    completa("Los ladrones ___ (huir) por el tejado.", "huyeron", "pret 3p"),
    completa("El dueño de esta casa ___ (morir) hace cien años. Supuestamente.", "murió", "pret 3s"),
    completa("Yo ___ (oír) pasos en el techo.", "oí", "pret 1s"),
    completa("Lía ___ (seguir) actuando con el escenario en llamas.", "siguió", "pret 3s"),
    completa("La Compañía ___ (construir) el muelle sobre un cementerio.", "construyó", "pret 3s"),
    completa("Mi hermano ___ (volver) distinto.", "volvió", "pret 3s", "Es -er: no cambia."),
    completa("Nosotros ___ (pedir) ayuda y mandaron un gato.", "pedimos", "pret 1p"),
    arregla("El guardia dormió y los presos huieron.", "El guardia durmió y los presos huyeron."),
    dictado("Leyó la nota, sonrió y se cayó de la silla.")
  ],
  escribe: "Alguien pidió un deseo y se cumplió mal. Cuéntalo con pidió, oyó, siguió, cayó, durmió o murió.",
  revisa: ["Solo ella y ellos cambian. ¿Tocaste algún «yo» por error?"]
});

tema({
  id: "imperfecto", titulo: "El imperfecto", en: "How things used to be", necesita: ["hiatos"], tildeCuenta: true, tabla: "impf",
  explica: `
The imperfect is the **video running in the background**: what used to happen, what was going on, how things were.

- **-ar → -aba**: vol**aba**, vol**abas**, vol**aba**, vol**ábamos**, vol**aban** (always b)
- **-er / -ir → -ía**: ten**ía**, ten**ías**, ten**ía**, ten**íamos**, ten**ían** (always marked)

Only three irregular verbs in the whole language: **ser** (era), **ir** (iba), **ver** (veía).`,
  preguntas: [
    completa("Antes las campanas ___ (proteger) la ciudad.", "protegían", "impf 3p"),
    completa("De noche nosotros ___ (escuchar) pasos sobre el techo.", "escuchábamos", "impf 1p"),
    completa("Mi abuela ___ (saber) más de lo que decía.", "sabía", "impf 3s"),
    completa("Cuando yo ___ (ser) aprendiz, creía en las reglas.", "era", "impf 1s"),
    completa("Todos los días Lía ___ (ir) a la azotea a mirar el horizonte.", "iba", "impf 3s"),
    completa("Desde la torre se ___ (ver) toda la bahía.", "veía", "impf 3s"),
    completa("Nosotros ___ (tener) un código: tres golpes, silencio, uno.", "teníamos", "impf 1p"),
    completa("La capitana nunca ___ (dormir); nadie sabía por qué.", "dormía", "impf 3s"),
    completa("Tú siempre ___ (inventar) la peor excusa posible.", "inventabas", "impf 2s"),
    completa("En la mesa ___ (haber) doce platos, y once vacíos.", "había", "impf 3s"),
    completa("Los niños ___ (contar) historias de un fantasma con zapatos nuevos.", "contaban", "impf 3p"),
    arregla("Nosotros ibamos al faro cuando eramos amigos.", "Nosotros íbamos al faro cuando éramos amigos."),
    dictado("Había una vez una ciudad que olvidaba a su gente.")
  ],
  escribe: "Describe cómo era el mundo antes de que algo lo cambiara todo. No cuentes todavía qué pasó.",
  revisa: ["-aba con b, -ía con tilde.", "¿Se coló alguna acción terminada?"]
});

tema({
  id: "foto-o-video", titulo: "¿Foto o video?", en: "Preterite vs imperfect", necesita: ["pret-fuerte", "pret-cambios", "imperfecto"],
  explica: `
Every good story mixes both. The **imperfect paints the scene**; the **preterite makes something happen in it**.

*Llov**ía**, todos dorm**ían**, y entonces la puerta se abr**ió**.*

Ask: **does this move the story forward?** Yes → preterite. Is it the wallpaper → imperfect.

A few verbs change meaning in the snapshot:
- sab**ía** (knew) / **supo** (found out)
- conoc**ía** (knew someone) / **conoció** (met)
- pod**ía** (was able) / **pudo** (managed to)
- no quer**ía** (didn't want to) / no **quiso** (refused)`,
  preguntas: [
    elige("Todos dormían cuando la puerta se ___.", ["abrió", "abría"], "abrió"),
    elige("___ tanta niebla que el barco chocó con la torre.", ["Hubo", "Había"], "Había", "La niebla es el escenario."),
    elige("Yo ya ___ la verdad; por eso no me sorprendí.", ["supe", "sabía"], "sabía"),
    elige("En ese momento Lía ___ la verdad y se quedó helada.", ["supo", "sabía"], "supo", "La descubrió: es un instante."),
    elige("La capitana me ofreció un trato y yo no ___ aceptarlo.", ["quise", "quería"], "quise", "Me negué."),
    elige("Después de tres intentos, por fin ___ abrir la caja.", ["pude", "podía"], "pude"),
    completa("Mientras los guardias ___ (dormir), robamos las llaves.", "dormían", "impf 3p"),
    completa("Ceniza dormía en mi mochila cuando ___ (empezar) la alarma.", "empezó", "pret 3s"),
    completa("___ (ser) las doce cuando la campana sonó por primera vez.", "Eran", "impf 3p"),
    completa("Yo caminaba por el muelle y de repente ___ (oír) mi nombre.", "oí", "pret 1s"),
    completa("Lía ___ (tener) diez años cuando la ciudad la olvidó.", "tenía", "impf 3s"),
    completa("El reloj dio la una y la luz se ___ (apagar).", "apagó", "pret 3s"),
    elige("Conocí a Nadir el día que me ___ la cartera.", ["robó", "robaba"], "robó"),
    dictado("Llovía mucho cuando cayó la primera piedra.")
  ],
  escribe: "Una escena en dos partes: tres frases de escenario (imperfecto) y luego «de repente» y tres frases de acción (pretérito).",
  revisa: ["Subraya en un color el escenario y en otro la acción.", "¿Todo lo que hace avanzar la historia está en pretérito?"]
});

tema({
  id: "participios", titulo: "He visto, había roto", en: "Have done, had done", necesita: ["pret-regular"],
  explica: `
**haber + participle** connects one time to another.

- **he, has, ha, hemos, han** + done: *Nunca **he visto** un dragón.* (up to now)
- **había, habías...** + done: *Cuando llegamos, ya **habían escapado**.* (earlier than another past)

Regular participles: -ado, -ido. The rebels, worth learning by heart:
**visto, hecho, dicho, puesto, escrito, abierto, roto, vuelto, muerto, descubierto**.

Next to haber they never change: *la puerta que han **abierto***. As adjectives they do: *la puerta **abierta***.`,
  preguntas: [
    completa("Nadie había ___ (ver) esa puerta abierta en cincuenta años.", "visto", "part"),
    completa("¿Qué has ___ (hacer) con mi brújula?", "hecho", "part"),
    completa("Alguien ha ___ (abrir) el archivo prohibido.", "abierto", "part"),
    completa("Cuando llegamos, el prisionero ya había ___ (escapar).", "escapado", "part"),
    completa("Me han ___ (decir) que muerdes.", "dicho", "part"),
    completa("Ceniza ha ___ (romper) otra lámpara.", "roto", "part"),
    completa("Los que bajaron al sótano no han ___ (volver).", "vuelto", "part"),
    completa("Nosotros ___ (haber) perdido el barco, el mapa y la paciencia.", "hemos", "pres 1p"),
    completa("Ellos ya ___ (haber) leído la carta cuando la robé.", "habían", "impf 3p"),
    completa("La capitana ha ___ (descubrir) nuestro escondite.", "descubierto", "part"),
    completa("Alguien ha ___ (escribir) mi nombre en la lista.", "escrito", "part"),
    elige("Encontramos la ventana ___.", ["roto", "rota"], "rota", "Sin haber es un adjetivo: concuerda."),
    arregla("He escribido tres cartas y no he ponido mi nombre.", "He escrito tres cartas y no he puesto mi nombre."),
    dictado("Nunca he dicho que fuera fácil.")
  ],
  escribe: "Una lista de cinco cosas que tu personaje ha hecho y no le ha contado a nadie. Explica una.",
  revisa: ["Rebeldes: visto, hecho, dicho, puesto, escrito, abierto, roto, vuelto."]
});
