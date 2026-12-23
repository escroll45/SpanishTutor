unidad(5, "Unir ideas", "How to argue, twist and connect, which is what written Spanish needs most.");

tema({
  id: "conectores", titulo: "Sin embargo, por lo tanto", en: "Words that turn a sentence",
  explica: `
Good writing shows how one idea pushes the next. In speech *pero, porque, entonces* do it all. On paper you have better tools:

- **Turn:** sin embargo, en cambio (on the other hand), **aunque** (although)
- **Result:** por lo tanto, así que, **por eso**
- **Cause:** ya que, **debido a** (+ noun), como (at the start: *Como nadie miraba...*)
- **Add:** además · **Correct:** más bien, **en realidad**
- **Condition:** de lo contrario (otherwise)

*Sin embargo* starts a new sentence or follows a semicolon. *Aunque* lives inside one.`,
  preguntas: [
    completa("La capitana juró decir la verdad. ___ ___ (However), mintió. (dos palabras)", "Sin embargo"),
    completa("___ (Although) vivía en una torre, le daban miedo las alturas.", "Aunque"),
    completa("La puerta estaba cerrada; ___ ___ ___ (therefore), alguien tenía la llave. (tres palabras)", "por lo tanto"),
    completa("Entrega el libro; de lo ___ (otherwise), quemaremos el archivo.", "contrario"),
    completa("Ceniza muerde y, ___ (besides), guarda rencor.", "además"),
    completa("Yo confío en todos; mi hermano, en ___ (on the other hand), no confía ni en su sombra.", "cambio"),
    completa("___ (Since) nadie miraba, me llevé las dos llaves.", ["Como", "Ya que"]),
    elige("La función se canceló ___ una lluvia de ranas.", ["ya que", "debido a", "por eso"], "debido a", "Debido a + sustantivo."),
    elige("Me traicionó una vez; ___, no habrá segunda.", ["por eso", "aunque", "en cambio"], "por eso"),
    elige("Parece un gato; ___, es otra cosa.", ["en realidad", "por lo tanto", "ya que"], "en realidad"),
    elige("No es valiente; ___, no entiende el peligro.", ["más bien", "así que", "además"], "más bien"),
    arregla("Aunque pero tenía miedo, entró.", "Aunque tenía miedo, entró.", "Aunque ya contiene el «pero»."),
    dictado("Tenía miedo; sin embargo, abrió la puerta.")
  ],
  escribe: "Defiende una decisión horrible que tomó tu personaje. Usa al menos tres: sin embargo, aunque, por lo tanto, de lo contrario, en realidad.",
  revisa: ["¿Cada conector dice lo que quieres: giro, causa o resultado?", "Quita uno que sobre."]
});

tema({
  id: "por-para", titulo: "Por y para", en: "Two kinds of for",
  explica: `
**para** points **forward**, to a goal: purpose, destination, deadline, receiver.
*Es **para** ti. Salimos **para** la isla. Lo quiero **para** mañana. Lo hice **para** salvarte.*

**por** looks **back or around**: cause, exchange, route, duration, means.
*Lo hice **por** miedo. Te cambio la llave **por** el mapa. Entró **por** la ventana. Me avisó **por** radio.*

The pair that proves it: *Lo hice **para** ti* (you receive it) / *Lo hice **por** ti* (you're the reason).`,
  preguntas: [
    completa("Entraron ___ (por / para) la chimenea.", "por"),
    completa("Necesito una excusa ___ (por / para) mañana a las ocho.", "para"),
    completa("Te cambio el secreto ___ (por / para) tu barco.", "por"),
    completa("Este túnel es ___ (por / para) alguien muy pequeño o muy flexible.", "para"),
    completa("Lo castigaron ___ (por / para) decir la verdad.", "por"),
    completa("Construyeron el muro ___ (por / para) que nadie saliera.", "para"),
    completa("Caminamos ___ (por / para) el bosque sin saber quién nos seguía.", "por"),
    completa("Mañana salimos ___ (por / para) el puerto, y no pienso volver sin él.", "para"),
    completa("Me mordió ___ (por / para) costumbre, creo.", "por"),
    elige("Mentí ___ salvarte la vida.", ["por", "para"], "para"),
    elige("Un pasillo tan largo no puede ser ___ nada bueno.", ["por", "para"], "para"),
    arregla("Gracias para salvarme.", "Gracias por salvarme."),
    dictado("Lo hice por ti, no para ti.")
  ],
  escribe: "Una carta de despedida antes de una misión: por qué te vas, para qué, por dónde y para quién es la carta.",
  revisa: ["para mira hacia adelante; por, hacia la causa."]
});

tema({
  id: "relativos", titulo: "Lo que nadie dijo", en: "That, who, what, whose", necesita: ["tu-y-tu"],
  explica: `
These hang one sentence inside another, so your writing can stop sounding like a list.

- **que**: the all-purpose one. *La niña **que** cantaba.* English can drop it (*the girl I saw*); Spanish never can: *la niña **que** vi*.
- **quien**: people, after a preposition. *El hombre con **quien** hablé.*
- **lo que**: "what", the thing that. ***Lo que** dices es mentira.*
- **donde**: places. *La torre **donde** nací.*
- **cuyo/a/os/as**: "whose". It agrees with the **thing owned**: *un rey **cuya** corona...*

None of these has an accent. No question, no mark.`,
  preguntas: [
    completa("___ ___ (What) dijo la capitana no era verdad. (dos palabras)", "Lo que"),
    completa("La niña ___ (that) vimos en la foto no tenía sombra.", "que"),
    completa("El hombre con ___ (whom) hablaste lleva muerto un año.", "quien"),
    completa("Esa es la torre ___ (where) guardan los nombres.", "donde"),
    completa("Una ciudad ___ (whose) leyes nadie recuerda.", "cuyas"),
    completa("Un barco ___ (whose) sombra tapaba el sol.", "cuya"),
    completa("No entiendo ___ ___ (what) quieres. (dos palabras)", "lo que"),
    elige("La persona a ___ buscas soy yo.", ["que", "quien", "cual"], "quien"),
    elige("___ me asusta no es la oscuridad, sino el silencio.", ["Que", "Lo que", "Qué"], "Lo que"),
    elige("El cuchillo ___ encontraste es mío.", ["que", "lo que", "quien"], "que"),
    arregla("El libro yo leí tenía dientes.", "El libro que yo leí tenía dientes."),
    arregla("Que no sabes es que te siguen.", "Lo que no sabes es que te siguen."),
    dictado("Lo que encontré no era lo que buscaba.")
  ],
  escribe: "Una sola persona descrita en cuatro frases, y cada frase con que, quien, cuyo o lo que.",
  revisa: ["¿Falta algún «que» donde el inglés lo quitaría?", "cuyo concuerda con la cosa, no con el dueño."]
});
