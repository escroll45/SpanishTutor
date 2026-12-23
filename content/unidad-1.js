unidad(1, "Del oído al papel", "You already hear Spanish. This is how to write down what you hear.");

tema({
  id: "silaba", titulo: "La sílaba fuerte", en: "Hearing the stressed syllable",
  explica: `
Every Spanish word has **one syllable you hit harder**: dra-**GÓN**, es-**CA**-pa, **ÁR**-bol. All the accent rules depend on hearing it, so this comes first.

**Trick:** call the word out as if someone were across the street. The syllable you stretch is the strong one: *¡Ceniiiza!* → ce-**NI**-za.

It matters because it changes meaning. **Quemo** la carta = I burn it. **Quemó** la carta = someone else burned it, yesterday.`,
  preguntas: [
    completa("Escribe solo la sílaba fuerte: es-ca-pa  → ___", "ca"),
    completa("Escribe solo la sílaba fuerte: cen-ti-ne-la  → ___", "ne"),
    completa("Escribe solo la sílaba fuerte: ciu-dad  → ___", "dad"),
    completa("Escribe solo la sílaba fuerte: e-ne-mi-go  → ___", "mi"),
    completa("Escribe solo la sílaba fuerte: vo-la-ban  → ___", "la"),
    completa("Escribe solo la sílaba fuerte: re-loj  → ___", "loj"),
    completa("Escribe solo la sílaba fuerte: o-ri-gen  → ___", "ri"),
    completa("Escribe solo la sílaba fuerte: ca-paz  → ___", "paz"),
    completa("Escribe solo la sílaba fuerte: re-lám-pa-go  → ___", "lám"),
    completa("Escribe solo la sílaba fuerte: ju-ra-men-to  → ___", "men"),
    elige("Anoche alguien ___ la carta y dejó las cenizas.", ["quemo", "quemó"], "quemó", "Fuerza al final: lo hizo otra persona, en el pasado."),
    elige("Yo ___ esta carta ahora mismo y nadie se entera.", ["quemo", "quemó"], "quemo", "Fuerza en QUE: yo, ahora."),
    elige("¿Cuál se dice con la fuerza al final?", ["libro", "libró", "libero"], "libró"),
    dictado("La centinela escapa por el tejado.")
  ],
  escribe: "Inventa un nombre para un ladrón y otro para su peor enemigo. Cuenta en tres frases por qué se odian. Luego subraya la sílaba fuerte de cada nombre.",
  revisa: ["Lee cada nombre en voz alta, gritándolo. ¿Subrayaste la sílaba que se alarga?"]
});

tema({
  id: "tildes", titulo: "Cuándo va la tilde", en: "The accent rules", necesita: ["silaba"], tildeCuenta: true,
  explica: `
Spanish assumes a default. The accent mark means **"this word breaks the default."**

- Ends in a **vowel, n or s** → the default is the **second-to-last** syllable: es-**CA**-pa, **OR**-den, dra-**GO**-nes. No mark.
- Ends in **any other letter** → the default is the **last** syllable: vo-**LAR**, re-**LOJ**. No mark.
- If the word doesn't do that, mark the strong vowel: dra-**GÓN**, **CÁR**-cel.
- Strong syllable **third from the end** (or earlier): always marked. mur-**CIÉ**-la-go.

That is why marks come and go: drag**ó**n but dragones; orden but **ó**rdenes. The strong syllable stayed put; the ending changed.`,
  preguntas: [
    completa("Con tilde o sin tilde: dragon  → ___", "dragón", null, "Termina en n, pero la fuerza está al final: rompe la regla."),
    completa("Con tilde o sin tilde: dragones  → ___", "dragones", null, "Termina en s y la fuerza está en la penúltima: regla normal."),
    completa("Con tilde o sin tilde: murcielago  → ___", "murciélago"),
    completa("Con tilde o sin tilde: carcel  → ___", "cárcel", null, "Termina en l, así que lo normal sería carCEL."),
    completa("Con tilde o sin tilde: traicion  → ___", "traición"),
    completa("Con tilde o sin tilde: traiciones  → ___", "traiciones"),
    completa("Con tilde o sin tilde: examen  → ___", "examen", null, "exAmen termina en n: regla normal. Pero exámenes sí lleva."),
    completa("Con tilde o sin tilde: las ordenes del capitán  → las ___ del capitán", "órdenes"),
    completa("Con tilde o sin tilde: huerfano  → ___", "huérfano"),
    completa("Con tilde o sin tilde: volcan  → ___", "volcán"),
    completa("Con tilde o sin tilde: reloj  → ___", "reloj"),
    completa("Con tilde o sin tilde: joven  → ___", "joven", null, "Y el plural: jóvenes."),
    completa("Con tilde o sin tilde: jovenes  → ___", "jóvenes"),
    arregla("El dragon salio del volcan.", "El dragón salió del volcán."),
    arregla("Nadie escapo de la carcel.", "Nadie escapó de la cárcel."),
    dictado("El capitán dio las órdenes en la cárcel.")
  ],
  escribe: "Describe un lugar del que nadie ha escapado nunca. Usa por lo menos cuatro de estas palabras: cárcel, volcán, océano, murciélago, relámpago, último, prisión.",
  revisa: ["Busca cada palabra de más de una sílaba. ¿Dónde está la fuerza? ¿Rompe la regla?"]
});

tema({
  id: "hiatos", titulo: "Día, país, baúl", en: "The accent that splits two vowels", necesita: ["tildes"], tildeCuenta: true,
  explica: `
**i** and **u** are weak vowels: next to a, e, o they melt into one syllable. **ciu**-dad, **ai**-re, **cui**-da-do.

When the weak one is the one you **hit**, it refuses to melt, and it always gets a mark, whatever the other rules say: d**í**-a, pa-**í**s, ba-**ú**l, pro-fe-c**í**-a.

This is why the whole imperfect is marked: ten**í**a, sab**í**a, viv**í**an. Say *Mario* and *María* aloud and you'll hear the difference.`,
  preguntas: [
    completa("Con tilde o sin tilde: profecia  → ___", "profecía"),
    completa("Con tilde o sin tilde: pais  → ___", "país"),
    completa("Con tilde o sin tilde: baul  → ___", "baúl"),
    completa("Con tilde o sin tilde: aire  → ___", "aire", null, "AI se funden en una sola sílaba."),
    completa("Con tilde o sin tilde: caida  → ___", "caída"),
    completa("Con tilde o sin tilde: ciudad  → ___", "ciudad"),
    completa("Con tilde o sin tilde: cuidado  → ___", "cuidado"),
    completa("Con tilde o sin tilde: raices  → ___", "raíces"),
    completa("Con tilde o sin tilde: frio  → ___", "frío"),
    completa("Con tilde o sin tilde: oido  → ___", "oído"),
    arregla("El baul tenia una profecia dentro.", "El baúl tenía una profecía dentro."),
    arregla("Todavia hacia frio en el teatro vacio.", "Todavía hacía frío en el teatro vacío."),
    dictado("Había un baúl vacío en la bahía."),
    dictado("Lía oía ruidos en el aire frío.")
  ],
  escribe: "Alguien encuentra un baúl que no debería abrir. Escribe lo que había dentro. Usa: había, tenía, todavía, vacío o frío.",
  revisa: ["¿Todas las palabras en -ía llevan su tilde?"]
});

tema({
  id: "tu-y-tu", titulo: "Tu y tú, se y sé", en: "Twin words told apart by an accent", necesita: ["tildes"], tildeCuenta: true,
  explica: `
Short words never need a mark for stress. A few get one only to tell twins apart:

- **tú** (you) / **tu** (your) · **él** (he) / **el** (the) · **mí** (me, after a preposition) / **mi** (my)
- **sé** (I know) / **se** (himself, themselves) · **sí** (yes) / **si** (if) · **más** (more) / **mas** (old-fashioned "but")
- **té** (tea) / **te** (you)

And **question words** are marked whenever there's a question inside, even a buried one: *No sé **qué** quiere. No sé **dónde** está.* Compare: *Creo **que** miente.*

**ti** has no twin, so it never gets a mark.`,
  preguntas: [
    arregla("El no sabe que yo se la verdad.", "Él no sabe que yo sé la verdad."),
    arregla("Tu mientes y tu gata tambien.", "Tú mientes y tu gata también."),
    arregla("¿Que quieres de mi?", "¿Qué quieres de mí?"),
    arregla("No se si el viene o se queda.", "No sé si él viene o se queda."),
    arregla("Si, claro que si.", "Sí, claro que sí."),
    arregla("No se donde esta mi hermano.", "No sé dónde está mi hermano."),
    arregla("Esto es para ti, no para mi.", "Esto es para ti, no para mí."),
    elige("___ no confíes en nadie que sonría tanto.", ["Tu", "Tú"], "Tú"),
    elige("Nadie sabe ___ hay detrás de esa puerta.", ["que", "qué"], "qué", "Hay una pregunta escondida: ¿qué hay?"),
    elige("Me dijeron ___ esa puerta no existe.", ["que", "qué"], "que", "Aquí no hay pregunta."),
    elige("Quiero ___ tiempo y menos profecías.", ["mas", "más"], "más"),
    elige("El coche negro vino por ___.", ["ti", "tí"], "ti"),
    dictado("Él sí sabe quién eres tú.")
  ],
  escribe: "Escribe una discusión entre dos personas que se acusan de lo mismo. Usa tú y tu, sé y se, y al menos dos preguntas.",
  revisa: ["Cada «tu»: ¿es you o your?", "Cada «que»: ¿hay una pregunta escondida?"]
});

tema({
  id: "gemelas", titulo: "Hay, ahí, ¡ay!", en: "Words that sound alike", necesita: ["silaba"], tildeCuenta: true,
  explica: `
Your ear can't help here, because these sound the same or nearly. Your eye has to learn them.

- **hay** (there is) · **ahí** (there) · **ay** (ouch). *¡Ay! Ahí hay un dragón.*
- **a ver** (let's see) · **haber** (the verb: *debe haber una salida*)
- **hecho** (done, from hacer) · **echo** (I throw, from echar). *Echar never has an h.*
- **haya** (from haber) · **halla** (finds) · **allá** (over there)
- **vaya** (from ir) · **valla** (fence)
- **sino** (but rather) · **si no** (if not)`,
  preguntas: [
    completa("___ (There is) alguien debajo de la escalera.", "Hay"),
    completa("No te sientes ___ (there): es la silla de la capitana.", "ahí"),
    completa("___ (Let's see) si tu llave abre el cajón trece.", "A ver"),
    completa("Debe ___ (to be / exist) otra salida.", "haber"),
    completa("¿Qué has ___ (done) con mi mapa?", "hecho"),
    completa("Si no te callas, te ___ (I throw) a los cocodrilos.", "echo"),
    elige("Ojalá ___ alguien vivo en el teatro.", ["halla", "haya", "allá"], "haya"),
    elige("El que ___ la navaja se la queda.", ["halla", "haya", "allá"], "halla"),
    elige("No era un fantasma, ___ mi hermano.", ["sino", "si no"], "sino"),
    elige("Corre: ___, nos alcanzan.", ["sino", "si no"], "si no"),
    elige("Saltaron la ___ y siguieron corriendo.", ["vaya", "valla"], "valla"),
    arregla("Haber si ay alguien hay.", "A ver si hay alguien ahí."),
    dictado("¡Ay! Ahí hay un hueso.")
  ],
  escribe: "Dos personas entran a oscuras en un edificio abandonado. Escribe solo lo que se dicen. Usa hay, ahí, a ver y haber.",
  revisa: ["Cambia cada «hay» por there is. ¿Funciona?", "¿Algún «haber» es en realidad «a ver»?"]
});

tema({
  id: "letras", titulo: "B o V, C o Z, G o J", en: "Letters your ear can't separate", necesita: ["gemelas"],
  explica: `
In Mexican Spanish **b = v**, and **s = z = soft c**. The letters still follow patterns, so learn the patterns and not a thousand words:

- **-aba** is always b: vol**aba**, busc**aba**. And **había** too.
- The strong pasts are v: tu**v**e, estu**v**e.
- **z becomes c before e, i**: vo**z** → vo**c**es, empe**z**ar → empe**c**é, ha**c**er → hi**z**o.
- **hue-** always has its silent h: **hue**so, **hue**vo, **hue**lla.
- **j** holds the sound when the vowel changes: prote**g**er → prote**j**o; di**j**eron, tra**j**eron.`,
  preguntas: [
    completa("Cada noche una lechuza ___ (volar) sobre el puerto.", "volaba", "impf 3s"),
    completa("Los guardias ___ (buscar) a un ladrón que nadie recordaba.", "buscaban", "impf 3p"),
    completa("Una voz, muchas ___.", "voces"),
    completa("Una luz, dos ___.", "luces"),
    completa("Ayer yo ___ (empezar) a sospechar.", "empecé", "pret 1s"),
    completa("Ella ___ (hacer) una trampa con dos cucharas y un calcetín.", "hizo", "pret 3s"),
    completa("Yo ___ (tener) una idea malísima, y funcionó.", "tuve", "pret 1s"),
    completa("En la nieve había una ___ (footprint) enorme.", "huella"),
    completa("Yo te ___ (proteger); tú corre.", "protejo", "pres 1s"),
    completa("El perro enterró un ___ (bone) que no era de perro.", "hueso"),
    elige("No ___ nadie en la torre.", ["avía", "había", "habia"], "había"),
    arregla("Los guardias digeron que no avía nadie.", "Los guardias dijeron que no había nadie."),
    dictado("El teatro vacío estaba lleno de voces."),
    dictado("Hizo una huella en la arena.")
  ],
  escribe: "Alguien sigue unas huellas en la nieve y descubre que no son de animal. Cuéntalo en cuatro frases.",
  revisa: ["¿Todos los -aba con b?", "¿Huella, hueso, huevo con h?"]
});
