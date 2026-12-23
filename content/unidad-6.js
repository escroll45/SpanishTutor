unidad(6, "Lo que será, lo que sería", "Prophecies, promises and what-ifs.");

tema({
  id: "futuro", titulo: "El futuro", en: "Will, and I wonder", necesita: ["tildes"], tildeCuenta: true, tabla: "fut",
  explica: `
In conversation you say *voy a volver*. The one-word future sounds like a **vow or a prophecy**, and it's easy: the whole infinitive + **-é, -ás, -á, -emos, -án**.

*Volver**é**. Arder**á** la torre. Nos encontrar**án**.*

Short stems: **tendr-, vendr-, pondr-, saldr-, podr-, sabr-, habr-, querr-, har-, dir-**.

In real Spanish its commonest job is **guessing about now**: *¿Quién **será**?* (Who can that be?) *Est**ará** dormido.* (He's probably asleep.)`,
  preguntas: [
    completa("La profecía dice: «El menor ___ (abrir) la puerta».", "abrirá", "fut 3s"),
    completa("Te lo juro: yo ___ (volver) por ti.", "volveré", "fut 1s"),
    completa("Si nos quedamos, los guardias nos ___ (encontrar).", "encontrarán", "fut 3p"),
    completa("Mañana nosotros ___ (tener) otro nombre.", "tendremos", "fut 1p"),
    completa("¿Tú qué ___ (hacer) cuando te toque elegir?", "harás", "fut 2s"),
    completa("Yo no ___ (decir) nada. Casi nada.", "diré", "fut 1s"),
    completa("___ (haber) una sola oportunidad, y será de noche.", "Habrá", "fut 3s"),
    completa("Golpean la puerta. ¿Quién ___ (ser) a estas horas?", "será", "fut 3s"),
    completa("No contesta: ___ (estar) dormido, o fingiendo.", "estará", "fut 3s"),
    completa("Nadie ___ (poder) decir que no lo intentamos.", "podrá", "fut 3s"),
    completa("Los olvidados ___ (venir) cuando suene la campana.", "vendrán", "fut 3p"),
    arregla("Mañana sabre la verdad y tu no estaras.", "Mañana sabré la verdad y tú no estarás."),
    dictado("Vendrán tres; volverá uno.")
  ],
  escribe: "Escribe una profecía de cuatro líneas que suene terrible y que se pueda cumplir de una forma ridícula.",
  revisa: ["Todas llevan tilde menos nosotros."]
});

tema({
  id: "condicional", titulo: "El condicional", en: "Would", necesita: ["futuro", "hiatos"], tildeCuenta: true, tabla: "cond",
  explica: `
Same stems as the future, with the endings **-ía, -ías, -ía, -íamos, -ían**.

- What **would** happen: *Yo no **abriría** esa puerta.*
- Advice: *Yo que tú, **correría**.* *Deber**ías** callarte.*
- Softening a request: *¿**Podrías** soltarme, por favor?*
- The future seen from the past: *Dijo que **volvería**.*`,
  preguntas: [
    completa("Yo que tú, no ___ (tocar) ese botón.", "tocaría", "cond 1s"),
    completa("Prometiste que ___ (volver) solo.", "volverías", "cond 2s"),
    completa("¿Me ___ (poder) usted soltar? Se me duerme el pie.", "podría", "cond 3s"),
    completa("Nosotros ___ (hacer) lo mismo por ti. Probablemente.", "haríamos", "cond 1p"),
    completa("Dijeron que nadie ___ (salir) herido.", "saldría", "cond 3s"),
    completa("Sin su megáfono, Lía ___ (ser) una niña más, y el teatro sería más aburrido.", "sería", "cond 3s"),
    completa("¿Tú qué ___ (decir) en mi lugar?", "dirías", "cond 2s"),
    completa("Mis enemigos ___ (dar) cualquier cosa por este cuaderno.", "darían", "cond 3p"),
    completa("Yo ___ (tener) más cuidado con esa sopa.", "tendría", "cond 1s"),
    elige("Sabía que la capitana ___.", ["mentiría", "mentirá"], "mentiría", "Futuro visto desde el pasado."),
    arregla("Yo no abriria esa puerta ni loca.", "Yo no abriría esa puerta ni loca."),
    arregla("¿Que harias tu sin mi?", "¿Qué harías tú sin mí?"),
    dictado("Yo no saldría sin una linterna.")
  ],
  escribe: "Puedes salvar a una persona o a mil desconocidos. ¿Qué harías? ¿Qué diría la gente? No busques quedar bien: di la verdad.",
  revisa: ["Todas las formas llevan tilde en la í."]
});
