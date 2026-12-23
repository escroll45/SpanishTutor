unidad(2, "El presente, rápido", "Mostly things you already say. Prove it with the Desafío and move on.");

tema({
  id: "botas", titulo: "Verbos bota", en: "Verbs that change their vowel", tabla: "pres",
  explica: `
You'd never say *yo podo*. Your ear already knows that some verbs change when the stress lands on the stem, and stay plain in **nosotros**:

| | volver | mentir | pedir |
|---|---|---|---|
| yo | v**ue**lvo | m**ie**nto | p**i**do |
| tú | v**ue**lves | m**ie**ntes | p**i**des |
| ella | v**ue**lve | m**ie**nte | p**i**de |
| nosotros | volvemos | mentimos | pedimos |
| ellos | v**ue**lven | m**ie**nten | p**i**den |

Draw a line around the changed ones and you get a boot. The strong syllable causes it, the same one from Unit 1.`,
  preguntas: [
    completa("Si no ___ (volver) antes del amanecer, no me esperes.", "vuelvo", "pres 1s"),
    completa("Tú ___ (mentir) fatal: se te ponen rojas las orejas.", "mientes", "pres 2s"),
    completa("Nosotros no ___ (poder) fiarnos de la capitana.", "podemos", "pres 1p"),
    completa("Los gatos de este barrio ___ (morder) todo lo que brilla.", "muerden", "pres 3p"),
    completa("Ella ___ (seguir) las órdenes sin preguntar. Todavía.", "sigue", "pres 3s"),
    completa("Nosotros ___ (pedir) una sola cosa: que abran la puerta.", "pedimos", "pres 1p"),
    completa("¿Por qué ___ (dormir) tú con un ojo abierto?", "duermes", "pres 2s"),
    completa("Yo ___ (preferir) un enemigo honesto a un amigo como tú.", "prefiero", "pres 1s"),
    completa("Nadie ___ (recordar) quién cerró esa puerta.", "recuerda", "pres 3s"),
    completa("Los fugitivos ___ (jugar) cartas mientras cae la bomba.", "juegan", "pres 3p"),
    completa("Nosotras ___ (dormir) en el techo, por si acaso.", "dormimos", "pres 1p"),
    completa("Esa máquina ___ (servir) para todo menos para lo que dice la etiqueta.", "sirve", "pres 3s"),
    arregla("Nosotros vuelvemos mañana.", "Nosotros volvemos mañana."),
    dictado("Si pierdes el mapa, volvemos sin ti.")
  ],
  escribe: "Presenta a un villano en presente: qué quiere, qué pide, a quién miente, con qué sueña.",
  revisa: ["¿Los verbos de nosotros se quedaron sin cambio?"]
});

tema({
  id: "yo-raro", titulo: "Yo conozco, yo protejo", en: "Verbs with a strange yo",
  explica: `
Some verbs behave perfectly except in **yo**. Learn that one form and you get the whole subjunctive free later (Unit 7), so it pays twice.

- **-go**: tengo, vengo, pongo, salgo, hago, digo, traigo, caigo, oigo
- **-zco**: conozco, reconozco, desaparezco
- **g → j** to keep the sound: protejo, escojo
- **gu → g**: sigo
- Loners: sé, doy, veo`,
  preguntas: [
    completa("Yo no ___ (conocer) a nadie que haya vuelto de ese sótano.", "conozco", "pres 1s"),
    completa("Si ___ (oír) un silbido, corro.", "oigo", "pres 1s"),
    completa("Yo ___ (escoger) la puerta de la izquierda. Siempre es la izquierda.", "escojo", "pres 1s"),
    completa("No ___ (saber) quién soy, pero sí a quién busco.", "sé", "pres 1s"),
    completa("Yo ___ (traer) la navaja; tú trae una buena excusa.", "traigo", "pres 1s"),
    completa("Cuando hay problemas, yo ___ (desaparecer).", "desaparezco", "pres 1s"),
    completa("Te ___ (decir) la verdad, pero no te va a gustar.", "digo", "pres 1s"),
    completa("Yo ___ (seguir) aquí, colgada de una cuerda, gracias por preguntar.", "sigo", "pres 1s"),
    completa("Si me ___ (caer), por lo menos caigo con estilo.", "caigo", "pres 1s"),
    completa("___ (reconocer, yo) esa voz: es la de mi hermano.", "Reconozco", "pres 1s"),
    completa("Te ___ (dar) tres segundos de ventaja.", "doy", "pres 1s"),
    completa("Yo ___ (salir) por la ventana; las puertas son para visitas.", "salgo", "pres 1s"),
    dictado("Yo protejo a mi hermano, aunque no lo merezca.")
  ],
  escribe: "Escribe un monólogo de alguien que se presenta antes de una misión: lo que sé, lo que hago, a quién protejo, lo que nunca digo.",
  revisa: ["Subraya cada verbo en yo. ¿Hay alguno raro?"]
});

tema({
  id: "ser-estar", titulo: "Ser o estar, de verdad", en: "Ser vs estar, without the bad rule",
  explica: `
Many books say *ser is permanent, estar is temporary*. That rule is wrong: the king **está** muerto, and that's as permanent as it gets.

Better:
- **SER** says **what something is**: identity, material, origin, character, time. *Es un dragón. Es de hierro. Es cruel.*
- **ESTAR** says **what state it's in or where it is**: *Está dormido. Está muerto. Está en la torre.*
- One twist: **events** use ser for location. *La batalla **es** en la plaza* (it takes place there), but *la estatua **está** en la plaza*.

Some words change meaning: *es lista* (clever) / *está lista* (ready).`,
  preguntas: [
    completa("El rey ___ (ser / estar) muerto desde hace cien años, y sigue dando órdenes.", "está"),
    completa("La ceremonia ___ (ser / estar) en la torre, a medianoche.", "es", null, "Un evento ocurre: ser."),
    completa("La torre ___ (ser / estar) junto al mar.", "está"),
    completa("Las lágrimas de la capitana ___ (ser / estar) de verdad, no de teatro.", "son"),
    completa("Todas las puertas ___ (ser / estar) cerradas por fuera.", "están"),
    completa("¿Por qué ___ (ser / estar) tú tan callada hoy?", "estás"),
    completa("Nosotros ___ (ser / estar) atrapados entre el mar y la capitana.", "estamos"),
    elige("Mi hermana ___ lista: resuelve cualquier acertijo.", ["es", "está"], "es"),
    elige("El barco ya ___ listo para zarpar.", ["es", "está"], "está"),
    elige("___ las tres de la mañana y alguien toca el piano.", ["Son", "Están"], "Son"),
    elige("El juicio ___ mañana, y yo soy la acusada.", ["es", "está"], "es"),
    elige("La sopa ___ fría y el cocinero, desaparecido.", ["es", "está"], "está"),
    arregla("Mi casa es en la montaña.", "Mi casa está en la montaña."),
    dictado("El ladrón está muerto, pero la joya es falsa.")
  ],
  escribe: "Describe a alguien que parece una cosa y es otra. Usa ser para lo que es y estar para cómo está hoy.",
  revisa: ["Pregúntale a cada verbo: ¿qué es, o cómo está?"]
});

tema({
  id: "gustar", titulo: "Me faltan tres platos", en: "Backwards verbs: gustar and family",
  explica: `
In *me gusta el fuego*, the fire is doing the pleasing. The verb agrees with **the thing**, and the person is only the target:

*A Lía **le** gust**an** las tormentas.* (Storms please her.)

You use a whole family of these every day: **faltar** (to be missing), **sobrar** (to be left over), **doler** (to hurt), **importar** (to matter), **encantar**, **molestar**.

- One thing, or an action → **gusta**: *me gusta volar*
- Several things → **gustan**
- Person: me, te, **le**, nos, **les**`,
  preguntas: [
    completa("A Lía no le ___ (gustar) los finales felices.", "gustan", "pres 3p"),
    completa("Me ___ (doler) las muelas, y eso que son postizas.", "duelen", "pres 3p"),
    completa("Nos ___ (faltar) un plan, una llave y un poco de suerte.", "faltan", "pres 3p"),
    completa("A nadie le ___ (importar) lo que diga un fantasma.", "importa", "pres 3s"),
    completa("A los ladrones ___ (pronombre) encantan las ventanas.", "les"),
    completa("A mi hermano ___ (pronombre) molesta que respires.", "le"),
    completa("A nosotros ___ (pronombre) sobran enemigos.", "nos"),
    completa("Me ___ (gustar) caminar de noche por los tejados.", "gusta", "pres 3s", "Una acción cuenta como una sola cosa."),
    elige("A la capitana le ___ tres dedos.", ["falta", "faltan"], "faltan"),
    elige("¿A ti ___ da miedo la oscuridad o lo que hay en ella?", ["te", "le", "se"], "te"),
    arregla("A mi hermano le gusta las tormentas.", "A mi hermano le gustan las tormentas."),
    arregla("Los guardias les falta un tornillo.", "A los guardias les falta un tornillo.", "«A los guardias»: la persona necesita la a."),
    dictado("A Ceniza le molestan las visitas y los domingos.")
  ],
  escribe: "Haz el retrato de un monstruo: qué le gusta, qué le molesta, qué le falta y qué le duele.",
  revisa: ["Busca la cosa que gusta o duele. ¿Es una o son varias?"]
});
