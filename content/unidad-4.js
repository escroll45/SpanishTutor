unidad(4, "Las palabras pequeñas", "Lo, la, le, se: tiny words that do most of the work.");

tema({
  id: "lo-la-le", titulo: "Lo, la, le", en: "It, him, her, to her",
  explica: `
Once everyone knows what you're talking about, a small word takes its place.

- **lo, la, los, las** = the thing or person that gets acted on. *Escondí el retrato → **Lo** escondí.*
- **le, les** = who receives it. *Di las llaves a Lía → **Le** di las llaves.*

Before a conjugated verb: ***lo** veo*. Glued to an infinitive, -ndo form or positive command: *ver**lo**, viéndo**lo**, escónde**lo***.

Mexican Spanish usually doubles the receiver, and that's correct: ***Le** di las llaves **a Lía***.`,
  preguntas: [
    completa("¿El retrato? ___ escondí en el archivo.", "Lo"),
    completa("¿Las cartas? Nadir ___ quemó.", "las"),
    completa("¿La capitana? Nadie ___ vio salir.", "la"),
    completa("¿Los guardias? ___ encerramos en su propia celda.", "Los"),
    completa("A Ceniza ___ dimos una sardina y nos perdonó.", "le"),
    completa("A los presos ___ quitaron hasta los cordones.", "les"),
    completa("Tengo un mapa, pero no puedo ver___ sin luz.", "lo"),
    completa("La puerta está abierta. ¡Ciérra___!", "la"),
    elige("___ dije a mi hermano que no tocara nada.", ["Lo", "Le", "La"], "Le", "Mi hermano recibe el mensaje."),
    elige("Al fantasma ___ oímos todas las noches.", ["lo", "les", "se"], "lo"),
    elige("¿Dónde están las placas? — ___ tiene el fotógrafo.", ["Los", "Las", "Les"], "Las"),
    arregla("Yo vi lo en la torre.", "Yo lo vi en la torre."),
    dictado("La reconocí por la voz y le devolví la espada.")
  ],
  escribe: "Un objeto peligroso pasa por tres personas. Nómbralo una sola vez; después usa lo, la o le.",
  revisa: ["¿Repetiste el nombre del objeto? Cámbialo por lo o la."]
});

tema({
  id: "se-lo", titulo: "Se lo dije", en: "Two small words together", necesita: ["lo-la-le"],
  explica: `
When both appear, the **person comes first**: *me lo dio, te las traigo, nos la robaron*.

Spanish refuses to say *le lo*. Before lo, la, los, las, both **le** and **les** turn into **se**:

*Le di el mapa → **Se lo** di.*

This **se** has nothing to do with reflexives. It's **le** in disguise.

Glued to the end, the stress must stay put, so you often need a mark: *dá**selo**, di**ciéndomelo***.`,
  preguntas: [
    completa("Le di el mapa a Nadir. → ___ ___ di. (dos palabras)", "Se lo"),
    completa("Les robamos las llaves a los guardias. → ___ ___ robamos. (dos palabras)", "Se las"),
    completa("Me contaron la verdad. → ___ ___ contaron. (dos palabras)", "Me la"),
    completa("Le devolví la espada. → ___ ___ devolví. (dos palabras)", "Se la"),
    completa("Te traigo los planos. → ___ ___ traigo. (dos palabras)", "Te los"),
    completa("Nos quitaron el barco. → ___ ___ quitaron. (dos palabras)", "Nos lo"),
    elige("¿Le dijiste el secreto? — Sí, ___ dije.", ["le lo", "se lo", "lo le"], "se lo"),
    elige("¿Quién te hizo esa cicatriz? — ___ hizo mi hermana.", ["Me la", "Se la", "La me"], "Me la"),
    elige("¿Y el secreto? — No ___ digas a nadie.", ["le lo", "lo se", "se lo"], "se lo"),
    arregla("Le lo expliqué tres veces.", "Se lo expliqué tres veces."),
    arregla("La me robaron.", "Me la robaron."),
    completa("Si quieres la llave, pídemela a mí; no ___ ___ pidas a ella. (dos palabras)", "se la"),
    dictado("Se lo advertí, y no me creyó.")
  ],
  escribe: "Un chisme que pasa de boca en boca y va cambiando. Usa me lo dijo, se lo conté, nos lo juró.",
  revisa: ["Primero la persona, luego la cosa.", "¿Algún «le lo»? Es «se lo»."]
});

tema({
  id: "se-me-cayo", titulo: "Se me cayó", en: "It fell, and it wasn't my fault", necesita: ["lo-la-le", "pret-regular"],
  explica: `
English says *I dropped it*. Spanish has a wonderful way of blaming the object: ***Se me cayó***, "it fell itself on me."

**se + me/te/le/nos/les + verb**, and the verb agrees with **the thing**:

- *Se me cay**ó** el plato. Se me cay**eron** los platos.*
- *Se nos acab**ó** el tiempo. Se le olvid**aron** las llaves.*

And the plain reflexive changes many verbs: *ir* (go) / *irse* (leave), *dormir* (sleep) / *dormirse* (fall asleep), *comer* / *comerse* (eat it all up).`,
  preguntas: [
    completa("Perdón: se me ___ (caer) la bomba.", "cayó", "pret 3s"),
    completa("Ayer se me ___ (olvidar) las llaves dentro de la caja fuerte.", "olvidaron", "pret 3p"),
    completa("A Lía se ___ (pronombre) rompió el megáfono.", "le"),
    completa("Corrimos, pero se ___ (pronombre) acabó el puente.", "nos"),
    completa("Anoche se nos ___ (acabar) las excusas.", "acabaron", "pret 3p"),
    completa("¿A ti se ___ (pronombre) perdió un hermano? Tengo uno de sobra.", "te"),
    completa("A los guardias se les ___ (escapar) dos presos ayer.", "escaparon", "pret 3p"),
    elige("El centinela ___ a los cinco minutos, y ya no despertó.", ["durmió", "se durmió"], "se durmió"),
    elige("Me ___: aquí hay demasiadas trampas.", ["voy", "va"], "voy"),
    elige("Ceniza ___ las doce sardinas, una por una.", ["se comió", "le comió"], "se comió"),
    arregla("Se me cayó los planos al mar.", "Se me cayeron los planos al mar."),
    arregla("Se le olvidó las botas.", "Se le olvidaron las botas."),
    dictado("Se me ocurrió una idea terrible.")
  ],
  escribe: "Un ayudante torpe explica un desastre sin admitir nunca la culpa. Usa se me cayó, se me olvidó, se nos rompió.",
  revisa: ["¿El verbo concuerda con la cosa que se cayó?"]
});
