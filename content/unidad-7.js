unidad(7, "El subjuntivo", "The mood for what isn't a fact: wishes, fears, orders, traps.");

tema({
  id: "subj-formas", titulo: "Cómo se forma", en: "Building it", necesita: ["yo-raro", "botas"], tildeCuenta: true, tabla: "subj",
  explica: `
You use it all the time: *que te vaya bien, ojalá venga, no me digas*. Here's the machine behind it.

Take **yo** in the present, drop the **o**, and **swap the vowel**: -ar verbs take **e**, -er/-ir verbs take **a**.

- hablo → habl**e** · corro → corr**a** · teng**o** → teng**a** · conozc**o** → conozc**a** · dig**o** → dig**a**
- The spelling keeps the sound: bus**qu**e, lle**gu**e, empie**c**e.
- Six loners: **sea, vaya, sepa, haya, esté, dé**

One warning: many people say *haiga, váyamos, puédamos*. Old and widespread, but in formal writing: **haya, vayamos, podamos**.`,
  preguntas: [
    completa("Ojalá ___ (venir) alguien pronto.", "venga", "subj 3s"),
    completa("Ojalá la capitana no lo ___ (saber).", "sepa", "subj 3s"),
    completa("Ojalá nosotros ___ (poder) salir de esta.", "podamos", "subj 1p"),
    completa("Ojalá no ___ (haber) más secretos.", "haya", "subj 3s"),
    completa("Ojalá los guardias no ___ (llegar) todavía.", "lleguen", "subj 3p"),
    completa("Ojalá tú ___ (tener) razón, por una vez.", "tengas", "subj 2s"),
    completa("Ojalá el testigo ___ (decir) la verdad.", "diga", "subj 3s"),
    completa("Ojalá no nos ___ (reconocer) nadie.", "reconozca", "subj 3s"),
    completa("Ojalá el tesoro ___ (ser) de verdad.", "sea", "subj 3s"),
    completa("Ojalá mi hermano ___ (estar) vivo.", "esté", "subj 3s"),
    completa("Ojalá yo ___ (encontrar) la otra mitad del mapa.", "encuentre", "subj 1s"),
    completa("Ojalá ellos no ___ (dormir) esta noche.", "duerman", "subj 3p"),
    arregla("Ojalá no haiga nadie.", "Ojalá no haya nadie."),
    dictado("Ojalá empiece pronto y acabe rápido.")
  ],
  escribe: "Cinco deseos de alguien encerrado en una torre. Empiezan sensatos y se van volviendo raros. Usa ojalá.",
  revisa: ["Vocal cambiada: -ar con e, -er/-ir con a."]
});

tema({
  id: "subj-querer", titulo: "Quiero que, dudo que", en: "Wishes, feelings, doubts", necesita: ["subj-formas"],
  explica: `
The first half of the sentence decides. If it **doesn't state a fact** about the second half, the second half goes subjunctive:

- **Wanting, ordering:** quiero que, necesito que, te pido que
- **Feeling:** me alegra que, me da miedo que, es una lástima que
- **Doubting:** dudo que, **no** creo que, no es cierto que
- **Judging:** es raro que, es importante que

But a claim is a claim: **creo que miente**, **sé que miente**, *es verdad que miente*: indicative.

Same person on both sides? No que: *quiero **volver***, not *quiero que yo vuelva*.`,
  preguntas: [
    completa("Quiero que me ___ (decir, tú) quién te manda.", "digas", "subj 2s"),
    completa("Dudo que una gallina ___ (caber) en esa mochila.", "quepa", null, "caber: quepo → quepa."),
    completa("Me da miedo que el guardia nos ___ (escuchar).", "escuche", "subj 3s"),
    completa("No creo que ellos ___ (volver).", "vuelvan", "subj 3p"),
    completa("Creo que ellos ___ (volver) siempre por el mismo camino.", "vuelven", "pres 3p", "Creo que afirma: indicativo."),
    completa("Es raro que no ___ (haber) guardias.", "haya", "subj 3s"),
    completa("Necesito que tú ___ (abrir) la ventana cuando yo silbe.", "abras", "subj 2s"),
    completa("Sé que tú me ___ (mentir) desde el primer día.", "mientes", "pres 2s"),
    elige("No es cierto que los borrados ___ muertos.", ["están", "estén"], "estén"),
    elige("Es verdad que ___ peligroso.", ["es", "sea"], "es"),
    elige("Prefiero que no me ___ nadie.", ["busca", "busque"], "busque"),
    elige("Lía quiere ___ sola.", ["actuar", "que actúe"], "actuar"),
    arregla("Quiero que tú vienes conmigo.", "Quiero que tú vengas conmigo."),
    dictado("Me alegra que sigas viva.")
  ],
  escribe: "Una nota de rescate, muy exigente y muy educada: quiero que, exijo que, espero que, no me gustaría que.",
  revisa: ["¿La primera mitad afirma un hecho? Entonces indicativo."]
});

tema({
  id: "subj-tiempo", titulo: "Cuando vuelvas", en: "Not yet, unless, so that", necesita: ["subj-querer"],
  explica: `
If it **hasn't happened yet**, it isn't a fact yet.

- **cuando, en cuanto, hasta que, mientras**: future → subjunctive. *Cuando **vuelvas**, hablamos.* Habit or past → indicative. *Cuando **vuelves**, siempre traes problemas.*
- **Always subjunctive:** para que, antes de que, sin que, a menos que, con tal de que
- **aunque** lets you choose. *Aunque **duele*** (it does hurt) / *aunque **duela*** (even if it hurts).`,
  preguntas: [
    completa("Cuando ___ (salir, tú), no mires atrás.", "salgas", "subj 2s"),
    completa("Escóndelo antes de que ___ (llegar) la capitana.", "llegue", "subj 3s"),
    completa("Te doy el mapa para que me ___ (dejar) en paz.", "dejes", null),
    completa("No me iré hasta que me ___ (decir, ustedes) la verdad.", "digan", "subj 3p"),
    completa("Nadie entra sin que Ceniza lo ___ (morder).", "muerda", "subj 3s"),
    completa("Todas las noches, cuando ___ (salir) la luna, se oye un piano.", "sale", "pres 3s", "Es costumbre: indicativo."),
    completa("No funciona, a menos que tú ___ (tener) la otra llave.", "tengas", "subj 2s"),
    elige("En cuanto lo ___, te aviso.", ["sé", "sepa"], "sepa"),
    elige("Cuando ___ al muelle, ya no quedaba nadie.", ["llegamos", "lleguemos"], "llegamos", "Pasado: es un hecho."),
    elige("Iré aunque ___ una trampa; todavía no lo sé.", ["es", "sea"], "sea"),
    elige("Habla bajo para que no nos ___.", ["oyen", "oigan"], "oigan"),
    arregla("Cuando vienes mañana, trae la cuerda.", "Cuando vengas mañana, trae la cuerda."),
    dictado("Corre antes de que cambien de idea.")
  ],
  escribe: "Las instrucciones de un plan de fuga: cuando..., en cuanto..., antes de que..., a menos que...",
  revisa: ["¿Ya pasó o pasa siempre? Indicativo. ¿Todavía no? Subjuntivo."]
});

tema({
  id: "mandatos", titulo: "Corre. No mires.", en: "Orders", necesita: ["subj-formas", "lo-la-le"],
  explica: `
- **Yes, tú:** same as *ella* in the present. *Corre. Abre. Escucha.* Eight short ones: **di, haz, ve, pon, sal, sé, ten, ven**.
- **No, tú:** subjunctive. *No corr**as**. No abr**as**.*
- **Usted / ustedes:** subjunctive always. *Suelte el arma. No se muevan.*
- **Nosotros:** subjunctive. *Salt**emos**.* But *vámonos*.

Small words **stick to a yes** and **run ahead of a no**: *dí**melo** / no **me lo** digas*. Sticking them on usually forces an accent: *escónd**e**lo → esc**ó**ndelo*.`,
  preguntas: [
    completa("¡No ___ (abrir, tú) ese cajón!", "abras", "subj 2s"),
    completa("¡___ (hacer, tú) algo, que se escapa!", "Haz"),
    completa("___ (decir, tú) la verdad por una vez.", "Di"),
    completa("No ___ (confiar, tú) en esa sonrisa.", "confíes"),
    completa("___ (salir, tú) por la ventana y no hagas ruido.", "Sal"),
    completa("Capitana, ___ (soltar, usted) al prisionero.", "suelte"),
    completa("No se ___ (mover, ustedes): está dormido, por ahora.", "muevan"),
    completa("No me ___ (seguir, tú).", "sigas", "subj 2s"),
    completa("___ (poner, tú) el retrato donde estaba.", "Pon"),
    elige("El secreto no ___ a nadie.", ["cuéntaselo", "se lo cuentes"], "se lo cuentes"),
    elige("Aquí está el mapa. ¡___!", ["Escóndelo", "Lo esconde", "Lo escondas"], "Escóndelo"),
    arregla("No dime mentiras.", "No me digas mentiras."),
    arregla("No corre.", "No corras."),
    dictado("Dímelo ahora y no me mientas.")
  ],
  escribe: "Las diez reglas de una sociedad secreta. Cinco órdenes y cinco prohibiciones, y una de ellas no tiene sentido.",
  revisa: ["Prohibiciones: vocal cambiada.", "Afirmativo: pronombre pegado, y quizá tilde."]
});

tema({
  id: "si-fuera", titulo: "Si tuviera alas", en: "If I had, I would", necesita: ["pret-fuerte", "pret-cambios", "condicional", "subj-querer"], tildeCuenta: true, tabla: "impsubj",
  explica: `
The past subjunctive comes straight from **ellos** in the preterite, so all that work pays off: drop **-ron**, add **-ra, -ras, -ra, -ramos, -ran**.

tuvie**ron** → tuvie**ra** · dije**ron** → dije**ra** · fue**ron** → fue**ra** · durmie**ron** → durmie**ra** (nosotros takes a mark: tuvi**é**ramos)

- **Unreal ifs:** *Si **tuviera** alas, no **estaría** aquí.* Past subjunctive in the *si* half, conditional in the other. **Never** *si tendría*.
- **Real ifs:** plain present. *Si **corres**, te **atrapan**.*
- **Wanting, in the past:** *Quería que me **dijeras** la verdad.*
- **como si** always: *Me miró como si **fuera** un fantasma.*`,
  preguntas: [
    completa("Si yo ___ (tener) alas, no usaría las escaleras.", "tuviera", "impsubj 1s"),
    completa("Si tú ___ (decir) la verdad, nadie te creería.", "dijeras", "impsubj 2s"),
    completa("Me miró como si yo ___ (ser) un fantasma.", "fuera", "impsubj 1s"),
    completa("Si nosotros ___ (poder) elegir, no habría secretos.", "pudiéramos", "impsubj 1p"),
    completa("Si alguien nos borrara, ¿cómo lo ___ (saber) nosotros?", "sabríamos", "cond 1p"),
    completa("La capitana quería que todos ___ (dormir) con la luz encendida.", "durmieran", "impsubj 3p"),
    completa("Si te atrapan, no ___ (hablar, tú).", "hables", "subj 2s"),
    completa("Si yo fuera tú, ___ (correr).", "correría", "cond 1s"),
    completa("Ceniza actúa como si la ciudad le ___ (pertenecer).", "perteneciera", null),
    completa("Le pedí a Nadir que ___ (traer) una cuerda, y trajo un pato.", "trajera", "impsubj 3s"),
    elige("Si ___ más tiempo, inventaría un plan mejor.", ["tendría", "tuviera", "tengo"], "tuviera"),
    elige("Si ___ esa puerta, suena la alarma: ya lo hemos probado.", ["abres", "abrieras"], "abres"),
    arregla("Si tendría un barco, me iría hoy.", "Si tuviera un barco, me iría hoy."),
    dictado("Si pudiera volver, haría lo mismo.")
  ],
  escribe: "Una sola cosa del mundo es distinta: si pudiéramos..., si no existiera..., si todos supieran... Sigue las consecuencias hasta que algo salga mal.",
  revisa: ["Mitad con si: -ra. Otra mitad: -ía.", "¿Algún «si tendría»?"]
});
