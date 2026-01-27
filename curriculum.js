// Spanish Tutor Curriculum
// Adapted from "Teach Yourself Spanish" by N. Scarlyn Wilson
// Contextualized for a 12-year-old in Mexican family/school life

const CURRICULUM = {
  lessons: [
    {
      id: 1,
      title: "Pronunciación del Español",
      titleEn: "Spanish Pronunciation",
      days: [
        {
          day: 1,
          focus: "Vowels and Basic Sounds",
          grammar: `
## Las Vocales (The Vowels)

Spanish has 5 vowel sounds - much simpler than English! Each vowel has ONE sound only.

| Letter | Sound | Example | Meaning |
|--------|-------|---------|---------|
| a | "ah" (like "father") | casa | house |
| e | "eh" (like "pet") | leche | milk |
| i | "ee" (like "see") | sí | yes |
| o | "oh" (like "go") | poco | a little |
| u | "oo" (like "food") | tú | you |

### Try saying these family words:
- **mamá** (mah-MAH) - mom
- **papá** (pah-PAH) - dad
- **hermana** (air-MAH-nah) - sister
- **familia** (fah-MEE-lee-ah) - family
- **abuela** (ah-BWEH-lah) - grandmother

### Practice with school words:
- **escuela** (es-KWAY-lah) - school
- **maestra** (mah-ES-trah) - teacher (female)
- **tarea** (tah-REH-ah) - homework
- **clase** (KLAH-seh) - class
          `,
          vocabulary: [
            { spanish: "sin embargo", english: "however/nevertheless", example: "Quería ir, sin embargo no pude." },
            { spanish: "además", english: "furthermore/besides", example: "Además, necesito terminar mi proyecto." },
            { spanish: "a pesar de", english: "despite/in spite of", example: "A pesar de la lluvia, fuimos al parque." },
            { spanish: "por lo tanto", english: "therefore", example: "Estudié mucho, por lo tanto saqué buena nota." },
            { spanish: "mientras tanto", english: "meanwhile", example: "Mientras tanto, mi hermano jugaba videojuegos." },
            { spanish: "desarrollar", english: "to develop", example: "Quiero desarrollar mis habilidades de escritura." },
            { spanish: "lograr", english: "to achieve/accomplish", example: "Logré terminar todo a tiempo." },
            { spanish: "realizar", english: "to carry out/accomplish", example: "Vamos a realizar un experimento en ciencias." },
            { spanish: "pertenecer", english: "to belong", example: "Este libro pertenece a la biblioteca." },
            { spanish: "alcanzar", english: "to reach/achieve", example: "Quiero alcanzar mis metas." },
            { spanish: "surgir", english: "to arise/emerge", example: "Surgió un problema con el proyecto." },
            { spanish: "destacar", english: "to stand out/emphasize", example: "Es importante destacar los puntos principales." },
            { spanish: "el comportamiento", english: "behavior", example: "Su comportamiento en clase es excelente." },
            { spanish: "el conocimiento", english: "knowledge", example: "El conocimiento se construye poco a poco." },
            { spanish: "la habilidad", english: "skill/ability", example: "Tiene mucha habilidad para las matemáticas." },
            { spanish: "el esfuerzo", english: "effort", example: "Con esfuerzo todo se puede lograr." },
            { spanish: "el propósito", english: "purpose", example: "¿Cuál es el propósito de este ejercicio?" },
            { spanish: "cotidiano", english: "daily/everyday", example: "Las actividades cotidianas son importantes." },
            { spanish: "actual", english: "current (not 'actual'!)", example: "La situación actual es complicada." },
            { spanish: "anteriormente", english: "previously", example: "Anteriormente, vivíamos en otra ciudad." }
          ],
          practicePrompt: "Let's practice! I'll give you some Spanish words and you tell me what they mean. Then I'll give you English words for you to try in Spanish.",
          writtenExercise: "Write 5 sentences about your family using the vocabulary words. For example: 'Mi mamá se llama...' (My mom's name is...) Include at least 3 different family members."
        },
        {
          day: 2,
          focus: "Consonants",
          grammar: `
## Las Consonantes (The Consonants)

Most consonants sound similar to English, but watch out for these special ones:

### Special Consonant Sounds

| Letter | Sound | Example | Meaning |
|--------|-------|---------|---------|
| h | SILENT! | hola | hello |
| j | "h" sound | jugar | to play |
| ll | "y" sound | calle | street |
| ñ | "ny" sound | niño | boy |
| rr | rolled "r" | perro | dog |
| v | same as "b" | vamos | let's go |
| z | "s" sound | zapato | shoe |

### The Letter C
- Before a, o, u: sounds like "k" → **casa** (KAH-sah)
- Before e, i: sounds like "s" → **cena** (SEH-nah) = dinner

### The Letter G
- Before a, o, u: sounds like "g" in "go" → **gato** (GAH-toh)
- Before e, i: sounds like "h" → **gente** (HEN-teh) = people

### Practice words for around the house:
- **baño** (BAH-nyo) - bathroom
- **cocina** (koh-SEE-nah) - kitchen
- **jardín** (har-DEEN) - garden
- **carro** (KAH-rro) - car
          `,
          vocabulary: [
            { spanish: "aunque", english: "although/even though", example: "Aunque estaba cansada, terminé la tarea." },
            { spanish: "en cuanto", english: "as soon as", example: "En cuanto llegue, te llamo." },
            { spanish: "mientras", english: "while", example: "Escucho música mientras estudio." },
            { spanish: "apenas", english: "barely/as soon as", example: "Apenas llegué cuando empezó a llover." },
            { spanish: "ni siquiera", english: "not even", example: "Ni siquiera me contestó el mensaje." },
            { spanish: "sino", english: "but rather", example: "No es rojo, sino anaranjado." },
            { spanish: "agregar", english: "to add", example: "Hay que agregar más detalles al ensayo." },
            { spanish: "apoyar", english: "to support", example: "Mis papás siempre me apoyan." },
            { spanish: "averiguar", english: "to find out", example: "Necesito averiguar qué pasó." },
            { spanish: "convertirse en", english: "to become", example: "Quiero convertirme en veterinaria." },
            { spanish: "darse cuenta de", english: "to realize", example: "Me di cuenta de mi error." },
            { spanish: "equivocarse", english: "to be wrong/make a mistake", example: "Todos nos equivocamos a veces." },
            { spanish: "extrañar", english: "to miss (someone)", example: "Extraño mucho a mis abuelos." },
            { spanish: "el ambiente", english: "environment/atmosphere", example: "El ambiente en la escuela es agradable." },
            { spanish: "el recurso", english: "resource", example: "Internet es un recurso importante." },
            { spanish: "la meta", english: "goal", example: "Mi meta es sacar buenas calificaciones." },
            { spanish: "el reto", english: "challenge", example: "Este proyecto es un gran reto." },
            { spanish: "el paso", english: "step", example: "El primer paso es organizarse." },
            { spanish: "en cambio", english: "on the other hand", example: "A mí me gusta leer; mi hermano, en cambio, prefiere los deportes." },
            { spanish: "de hecho", english: "in fact/actually", example: "De hecho, ya terminé la tarea." }
          ],
          practicePrompt: "Let's practice pronunciation! I'll give you words and you tell me how they should be pronounced, focusing on the special consonants we learned.",
          writtenExercise: "Write 5 sentences about your home and what you eat, using words with special consonants (h, j, ll, ñ, rr). Example: 'Mi perro está en el jardín.'"
        },
        {
          day: 3,
          focus: "Stress and Accents",
          grammar: `
## El Acento (Stress and Accent Marks)

In Spanish, knowing which syllable to stress is important!

### Rule 1: Words ending in vowel, -n, or -s
Stress the **second-to-last** syllable:
- ca-**SA** (house)
- ha-**BLAN** (they speak)
- a-**MI**-gos (friends)

### Rule 2: Words ending in other consonants
Stress the **last** syllable:
- ha-**BLAR** (to speak)
- es-pa-**ÑOL** (Spanish)
- ciu-**DAD** (city)

### Rule 3: Accent marks (´)
If a word breaks rules 1 or 2, it gets an accent mark:
- ma-**MÁ** (mom) - ends in vowel but stress is on last
- **FÁ**-cil (easy) - ends in consonant but stress is NOT on last
- te-**LÉ**-fo-no (telephone)

### Question words ALWAYS have accents:

| Spanish | English | Example |
|---------|---------|---------|
| ¿Qué? | What? | ¿Qué quieres? |
| ¿Cómo? | How? | ¿Cómo estás? |
| ¿Dónde? | Where? | ¿Dónde vives? |
| ¿Cuándo? | When? | ¿Cuándo es? |
| ¿Por qué? | Why? | ¿Por qué no? |
| ¿Quién? | Who? | ¿Quién es? |
| ¿Cuánto? | How much? | ¿Cuánto cuesta? |
          `,
          vocabulary: [
            { spanish: "no obstante", english: "nevertheless/however", example: "Es difícil; no obstante, lo voy a intentar." },
            { spanish: "por consiguiente", english: "consequently/therefore", example: "No estudié, por consiguiente reprobé." },
            { spanish: "debido a", english: "due to/because of", example: "Debido a la lluvia, cancelaron el partido." },
            { spanish: "a fin de que", english: "so that/in order that", example: "Te explico a fin de que entiendas." },
            { spanish: "puesto que", english: "since/given that", example: "Puesto que terminaste, puedes salir." },
            { spanish: "siempre y cuando", english: "as long as", example: "Puedes ir siempre y cuando termines la tarea." },
            { spanish: "caber", english: "to fit", example: "No cabe en la mochila." },
            { spanish: "carecer de", english: "to lack", example: "El ensayo carece de ejemplos." },
            { spanish: "sostener", english: "to maintain/hold/argue", example: "El autor sostiene que es importante." },
            { spanish: "plantear", english: "to raise (a question)/propose", example: "El texto plantea varias preguntas." },
            { spanish: "abordar", english: "to address/tackle", example: "Vamos a abordar el tema principal." },
            { spanish: "el enfoque", english: "approach/focus", example: "Necesitamos un nuevo enfoque." },
            { spanish: "el planteamiento", english: "approach/statement", example: "Su planteamiento es interesante." },
            { spanish: "el resultado", english: "result/outcome", example: "Los resultados fueron sorprendentes." },
            { spanish: "la conclusión", english: "conclusion", example: "En conclusión, debemos actuar ahora." },
            { spanish: "el argumento", english: "argument (reasoning)", example: "Tu argumento es convincente." },
            { spanish: "el matiz", english: "nuance/shade", example: "Hay varios matices en su respuesta." },
            { spanish: "actual (≠ actual)", english: "current (false cognate!)", example: "La situación actual es complicada." },
            { spanish: "eventualmente (≠ eventually)", english: "possibly (false cognate!)", example: "Eventualmente podría pasar." },
            { spanish: "sensible (≠ sensible)", english: "sensitive (false cognate!)", example: "Es un tema muy sensible." }
          ],
          practicePrompt: "Let's practice using these academic connectors. I'll give you two ideas and you connect them using the appropriate transition word.",
          writtenExercise: "Write a short opinion paragraph (6-8 sentences) about something you care about (a book, movie, or issue). Use at least 4 transition words: sin embargo, además, por lo tanto, debido a, no obstante."
        }
      ]
    },
    {
      id: 2,
      title: "Verbos y Pronombres",
      titleEn: "Verbs and Pronouns",
      days: [
        {
          day: 1,
          focus: "Subject Pronouns",
          grammar: `
## Los Pronombres Personales (Subject Pronouns)

| Spanish | English | When to use |
|---------|---------|-------------|
| yo | I | talking about yourself |
| tú | you (informal) | friends, family, kids |
| él | he | a boy or man |
| ella | she | a girl or woman |
| usted (Ud.) | you (formal) | teachers, adults |
| nosotros | we (mixed/male) | you + others |
| nosotras | we (all female) | you + girls only |
| ustedes (Uds.) | you all | any group |
| ellos | they (mixed/male) | group with males |
| ellas | they (all female) | group of females |

### Important for Mexico!
In Mexico, we use **ustedes** for ALL groups of "you" (formal AND informal). Spain uses "vosotros" but you won't hear that in Mexico!

### When to use tú vs. usted:
- **Tú** → friends, siblings, cousins, pets, people your age
- **Usted** → teachers, friends' parents, strangers, showing respect

### Fun fact:
In Spanish, we often DROP the pronoun because the verb tells us who!
- "Yo tengo hambre" = "Tengo hambre" (I'm hungry)
- Both are correct!
          `,
          vocabulary: [
            { spanish: "en primer lugar", english: "in the first place/firstly", example: "En primer lugar, hay que analizar los datos." },
            { spanish: "en segundo lugar", english: "secondly", example: "En segundo lugar, consideremos las alternativas." },
            { spanish: "por último", english: "finally/lastly", example: "Por último, quiero agregar que..." },
            { spanish: "por un lado... por otro lado", english: "on one hand... on the other hand", example: "Por un lado es caro, por otro lado es de calidad." },
            { spanish: "asimismo", english: "likewise/also (formal)", example: "Asimismo, debemos considerar otros factores." },
            { spanish: "en resumen", english: "in summary", example: "En resumen, el proyecto fue exitoso." },
            { spanish: "constar de", english: "to consist of", example: "El examen consta de tres partes." },
            { spanish: "tratar de", english: "to try to / to be about", example: "La novela trata de una familia mexicana." },
            { spanish: "tratarse de", english: "to be a matter of", example: "Se trata de un problema serio." },
            { spanish: "consistir en", english: "to consist of/involve", example: "El trabajo consiste en leer y resumir." },
            { spanish: "depender de", english: "to depend on", example: "Todo depende de las circunstancias." },
            { spanish: "disponer de", english: "to have available", example: "No disponemos de mucho tiempo." },
            { spanish: "la perspectiva", english: "perspective", example: "Desde mi perspectiva, es correcto." },
            { spanish: "el criterio", english: "criterion/judgment", example: "¿Cuál es el criterio de evaluación?" },
            { spanish: "el ámbito", english: "scope/field/realm", example: "En el ámbito académico es importante." },
            { spanish: "el factor", english: "factor", example: "Hay varios factores a considerar." },
            { spanish: "la cuestión", english: "issue/question/matter", example: "La cuestión es complicada." },
            { spanish: "el asunto", english: "matter/affair/issue", example: "El asunto requiere atención inmediata." },
            { spanish: "someter", english: "to subject/submit", example: "Hay que someter la propuesta a revisión." },
            { spanish: "aportar", english: "to contribute/provide", example: "Cada uno debe aportar ideas." }
          ],
          practicePrompt: "Let's practice choosing the right pronoun! I'll describe people and you tell me which pronoun to use - and whether to use tú or usted.",
          writtenExercise: "Write a short paragraph introducing a topic (a book you read, a movie, or an issue). Use organizational words: en primer lugar, en segundo lugar, por último, en resumen."
        },
        {
          day: 2,
          focus: "The Verb SER (to be - permanent)",
          grammar: `
## El Verbo SER (To Be - for permanent things)

SER is used for things that don't change (or change slowly):
- Identity: who you ARE
- Origin: where you're FROM
- Characteristics: what you're LIKE
- Profession: what you DO
- Time and dates

### Conjugation of SER:

| Pronoun | SER | Example |
|---------|-----|---------|
| yo | soy | Yo soy mexicana. |
| tú | eres | Tú eres mi amigo. |
| él/ella/Ud. | es | Ella es estudiante. |
| nosotros | somos | Somos hermanos. |
| ustedes | son | Ustedes son amables. |
| ellos/ellas | son | Ellos son de Monterrey. |

### When to use SER:

**Identity**: Soy María. (I'm María.)

**Origin**: Somos de México. (We're from Mexico.)

**Profession**: Mi papá es doctor. (My dad is a doctor.)

**Characteristics**: Mi hermana es alta. (My sister is tall.)

**Time**: Son las tres. (It's three o'clock.)

**Relationships**: Él es mi primo. (He's my cousin.)

### Memory trick: Use SER for things on your ID card!
          `,
          vocabulary: [
            { spanish: "es decir", english: "that is to say/in other words", example: "Es muy responsable, es decir, siempre cumple." },
            { spanish: "o sea", english: "in other words/I mean", example: "Es difícil, o sea, requiere mucho esfuerzo." },
            { spanish: "de modo que", english: "so that/in such a way that", example: "Estudia mucho de modo que pueda pasar." },
            { spanish: "de manera que", english: "so that/in a way that", example: "Organízate de manera que termines a tiempo." },
            { spanish: "tal como", english: "just as/such as", example: "Tal como dije antes, es importante." },
            { spanish: "así como", english: "just as/as well as", example: "Así como tú, yo también tengo dudas." },
            { spanish: "contrastar", english: "to contrast", example: "Vamos a contrastar las dos ideas." },
            { spanish: "comparar", english: "to compare", example: "Hay que comparar los resultados." },
            { spanish: "relacionar", english: "to relate/connect", example: "Es difícil relacionar estos conceptos." },
            { spanish: "distinguir", english: "to distinguish", example: "Hay que distinguir entre causa y efecto." },
            { spanish: "reflejar", english: "to reflect", example: "Sus palabras reflejan su personalidad." },
            { spanish: "manifestar", english: "to manifest/express", example: "Quiero manifestar mi opinión." },
            { spanish: "la diferencia", english: "difference", example: "¿Cuál es la diferencia entre los dos?" },
            { spanish: "la semejanza", english: "similarity", example: "Hay muchas semejanzas entre ellos." },
            { spanish: "la relación", english: "relationship/connection", example: "¿Qué relación hay entre estos hechos?" },
            { spanish: "el contraste", english: "contrast", example: "El contraste es evidente." },
            { spanish: "el vínculo", english: "link/bond", example: "Existe un vínculo entre las ideas." },
            { spanish: "significativo", english: "significant/meaningful", example: "Es un cambio significativo." },
            { spanish: "relevante", english: "relevant", example: "La información es muy relevante." },
            { spanish: "determinante", english: "determining/decisive", example: "Fue un factor determinante." }
          ],
          practicePrompt: "Let's practice SER! I'll ask you questions about yourself, your family, and friends. Answer using the correct form of SER.",
          writtenExercise: "Write 6 sentences comparing two things (books, movies, places, people). Use: es decir, o sea, tal como, así como, la diferencia es, la semejanza es."
        },
        {
          day: 3,
          focus: "The Verb ESTAR (to be - temporary)",
          grammar: `
## El Verbo ESTAR (To Be - for temporary things)

ESTAR is used for things that CAN change:
- Location: where something IS right now
- Emotions: how you FEEL right now
- Conditions: temporary states

### Conjugation of ESTAR:

| Pronoun | ESTAR | Example |
|---------|-------|---------|
| yo | estoy | Estoy en mi cuarto. |
| tú | estás | ¿Cómo estás? |
| él/ella/Ud. | está | Mamá está en la cocina. |
| nosotros | estamos | Estamos contentos. |
| ustedes | están | ¿Dónde están? |
| ellos/ellas | están | Están cansados. |

### When to use ESTAR:

**Location**: El libro está en la mesa.

**Emotions**: Estoy feliz.

**Conditions**: La sopa está caliente.

**Actions in progress**: Estoy estudiando.

### SER vs. ESTAR - Classic Examples:

La manzana **es** verde. (It's a green apple variety)
La manzana **está** verde. (It's not ripe yet!)

María **es** aburrida. (María is boring - her personality)
María **está** aburrida. (María is bored - right now)

### Memory trick: ESTAR = STATES that change!
          `,
          vocabulary: [
            { spanish: "a diferencia de", english: "unlike/in contrast to", example: "A diferencia de mi hermano, yo prefiero leer." },
            { spanish: "en contraste con", english: "in contrast with", example: "En contraste con el año pasado, ahora hay más opciones." },
            { spanish: "al igual que", english: "just like/the same as", example: "Al igual que tú, yo también tengo dudas." },
            { spanish: "en comparación con", english: "in comparison with", example: "En comparación con otros países, México es grande." },
            { spanish: "respecto a", english: "regarding/with respect to", example: "Respecto a tu pregunta, no tengo respuesta." },
            { spanish: "en cuanto a", english: "as for/regarding", example: "En cuanto a la tarea, ya la terminé." },
            { spanish: "afirmar", english: "to affirm/state", example: "El autor afirma que es verdad." },
            { spanish: "negar", english: "to deny", example: "No puedo negar que tienes razón." },
            { spanish: "sugerir", english: "to suggest", example: "El texto sugiere una alternativa." },
            { spanish: "implicar", english: "to imply/involve", example: "Esto implica más trabajo." },
            { spanish: "suponer", english: "to suppose/assume", example: "Supongo que vendrá mañana." },
            { spanish: "proponer", english: "to propose", example: "Propongo que votemos." },
            { spanish: "la afirmación", english: "statement/assertion", example: "Su afirmación es controvertida." },
            { spanish: "la suposición", english: "assumption", example: "Esa es solo una suposición." },
            { spanish: "la hipótesis", english: "hypothesis", example: "Mi hipótesis es que funciona mejor así." },
            { spanish: "el supuesto", english: "assumption/supposed", example: "El supuesto beneficio no existe." },
            { spanish: "evidente", english: "evident/obvious", example: "Es evidente que hay un problema." },
            { spanish: "obvio", english: "obvious", example: "Es obvio que necesitamos ayuda." },
            { spanish: "aparente", english: "apparent", example: "A pesar de su aparente calma, estaba nervioso." },
            { spanish: "cierto", english: "certain/true", example: "Es cierto que hay desafíos." }
          ],
          practicePrompt: "Let's practice choosing between SER and ESTAR! I'll give you sentences and you decide which verb to use and why.",
          writtenExercise: "Write a short comparison paragraph (6-8 sentences) about two things you know well (two books, two places, two people). Use: a diferencia de, al igual que, en comparación con, en cuanto a."
        }
      ]
    },
    {
      id: 3,
      title: "El Género",
      titleEn: "Gender",
      days: [
        {
          day: 1,
          focus: "Masculine and Feminine Nouns",
          grammar: `
## El Género (Gender of Nouns)

In Spanish, ALL nouns are either masculine or feminine!

### General Rules:

**Masculine nouns** (use "el"):
- Usually end in **-o**: el libro, el cuaderno
- Days of the week: el lunes, el martes
- Many words ending in -ma: el problema, el programa

**Feminine nouns** (use "la"):
- Usually end in **-a**: la casa, la mesa
- Words ending in **-ción/-sión**: la canción, la televisión
- Words ending in **-dad/-tad**: la ciudad, la amistad

### Common Exceptions:
- **el día** (the day) - ends in -a but masculine!
- **la mano** (the hand) - ends in -o but feminine!
- **el mapa** (the map) - ends in -a but masculine!

### People follow natural gender:
- el niño / la niña
- el hermano / la hermana
- el maestro / la maestra

### Around the House:

| Masculine (el) | Feminine (la) |
|----------------|---------------|
| el cuarto | la cocina |
| el baño | la sala |
| el comedor | la recámara |
| el refrigerador | la estufa |
| el televisor | la cama |
| el closet | la mesa |
| el espejo | la silla |
| el escritorio | la lámpara |
          `,
          vocabulary: [
            { spanish: "dado que", english: "given that/since", example: "Dado que no hay tiempo, empecemos." },
            { spanish: "ya que", english: "since/given that", example: "Ya que estás aquí, ayúdame." },
            { spanish: "con tal de que", english: "provided that", example: "Iré con tal de que vengas tú también." },
            { spanish: "a menos que", english: "unless", example: "No iremos a menos que mejore el clima." },
            { spanish: "en caso de que", english: "in case", example: "En caso de que llueva, trae paraguas." },
            { spanish: "a pesar de que", english: "despite the fact that", example: "A pesar de que estudié, no pasé." },
            { spanish: "precisar", english: "to specify/clarify", example: "Es necesario precisar los detalles." },
            { spanish: "aclarar", english: "to clarify", example: "Quiero aclarar un punto importante." },
            { spanish: "definir", english: "to define", example: "Primero hay que definir el problema." },
            { spanish: "determinar", english: "to determine", example: "Vamos a determinar la causa." },
            { spanish: "establecer", english: "to establish", example: "Hay que establecer reglas claras." },
            { spanish: "comprobar", english: "to verify/prove", example: "Necesito comprobar los datos." },
            { spanish: "la aclaración", english: "clarification", example: "Gracias por la aclaración." },
            { spanish: "la definición", english: "definition", example: "¿Cuál es la definición exacta?" },
            { spanish: "el requisito", english: "requirement", example: "¿Cuáles son los requisitos?" },
            { spanish: "la condición", english: "condition", example: "Hay una condición importante." },
            { spanish: "preciso", english: "precise/necessary", example: "Es preciso ser más cuidadoso." },
            { spanish: "concreto", english: "concrete/specific", example: "Dame un ejemplo concreto." },
            { spanish: "específico", english: "specific", example: "Necesito información más específica." },
            { spanish: "claro", english: "clear", example: "El mensaje debe ser claro." }
          ],
          practicePrompt: "Let's practice gender! I'll give you nouns and you tell me if they're masculine (el) or feminine (la), and why.",
          writtenExercise: "Write 6 conditional sentences about plans or rules. Use: dado que, ya que, con tal de que, a menos que, en caso de que. Example: 'En caso de que no termine, pediré ayuda.'"
        },
        {
          day: 2,
          focus: "Articles (el, la, los, las, un, una)",
          grammar: `
## Los Artículos (Articles)

### Definite Articles (THE):
Use when talking about something specific.

| | Singular | Plural |
|---|----------|--------|
| Masculine | el libro | los libros |
| Feminine | la mesa | las mesas |

### Indefinite Articles (A, AN, SOME):
Use when talking about something non-specific.

| | Singular | Plural |
|---|----------|--------|
| Masculine | un libro | unos libros |
| Feminine | una mesa | unas mesas |

### Examples:

**Definite (the)** - specific:
- Dame **el** libro. (Give me THE book)
- ¿Dónde están **las** llaves? (Where are THE keys?)

**Indefinite (a/some)** - non-specific:
- Necesito **un** lápiz. (I need A pencil - any pencil)
- Hay **unas** galletas. (There are SOME cookies)

### Contractions:
- **a + el = al**: Voy **al** parque.
- **de + el = del**: Vengo **del** parque.

Only with "el" - never with "la, los, las"!
          `,
          vocabulary: [
            { spanish: "de todas formas", english: "anyway/in any case", example: "De todas formas, hay que intentarlo." },
            { spanish: "en todo caso", english: "in any case", example: "En todo caso, lo decidiremos después." },
            { spanish: "de hecho", english: "in fact/actually", example: "De hecho, ya lo sabía." },
            { spanish: "en realidad", english: "in reality/actually", example: "En realidad, no es tan difícil." },
            { spanish: "por cierto", english: "by the way", example: "Por cierto, ¿viste la noticia?" },
            { spanish: "dicho de otro modo", english: "in other words", example: "Dicho de otro modo, no funciona." },
            { spanish: "cuestionar", english: "to question/challenge", example: "Es válido cuestionar las reglas." },
            { spanish: "justificar", english: "to justify", example: "Hay que justificar cada respuesta." },
            { spanish: "demostrar", english: "to demonstrate/prove", example: "Debes demostrar tu punto." },
            { spanish: "fundamentar", english: "to substantiate/base", example: "Es importante fundamentar el argumento." },
            { spanish: "evaluar", english: "to evaluate", example: "Vamos a evaluar las opciones." },
            { spanish: "analizar", english: "to analyze", example: "Hay que analizar los datos primero." },
            { spanish: "la evidencia", english: "evidence", example: "No hay suficiente evidencia." },
            { spanish: "el fundamento", english: "foundation/basis", example: "¿Cuál es el fundamento de tu idea?" },
            { spanish: "la razón", english: "reason", example: "La razón principal es el costo." },
            { spanish: "el motivo", english: "motive/reason", example: "¿Cuál fue el motivo de tu decisión?" },
            { spanish: "válido", english: "valid", example: "Tu argumento es válido." },
            { spanish: "razonable", english: "reasonable", example: "Es una propuesta razonable." },
            { spanish: "discutible", english: "debatable/questionable", example: "Ese punto es discutible." },
            { spanish: "indiscutible", english: "indisputable", example: "Es un hecho indiscutible." }
          ],
          practicePrompt: "Let's practice articles! I'll describe situations and you choose the right article (el, la, los, las, un, una, unos, unas).",
          writtenExercise: "Write a persuasive paragraph (6-8 sentences) arguing for or against something (school uniforms, homework, etc.). Use: de hecho, en realidad, por cierto, la razón es, es válido que, hay que demostrar."
        }
      ]
    },
    {
      id: 4,
      title: "Verbos Regulares -AR",
      titleEn: "Regular -AR Verbs",
      days: [
        {
          day: 1,
          focus: "Present Tense -AR Conjugation",
          grammar: `
## Verbos Regulares -AR (Regular -AR Verbs)

The largest group of Spanish verbs end in -AR. To conjugate, remove the -AR and add these endings:

### Present Tense Endings for -AR Verbs:

| Pronoun | Ending | HABLAR (to speak) |
|---------|--------|-------------------|
| yo | -o | hablo |
| tú | -as | hablas |
| él/ella/Ud. | -a | habla |
| nosotros | -amos | hablamos |
| ustedes | -an | hablan |
| ellos/ellas | -an | hablan |

### Common -AR Verbs:

| Verb | Meaning | Example |
|------|---------|---------|
| hablar | to speak | Hablo español e inglés. |
| estudiar | to study | Estudio mucho para los exámenes. |
| trabajar | to work | Mi papá trabaja en una oficina. |
| llegar | to arrive | Siempre llego a tiempo. |
| comprar | to buy | Compramos fruta en el mercado. |
| escuchar | to listen | Escucho música mientras estudio. |
| mirar | to look at/watch | Miramos las estrellas. |
| caminar | to walk | Caminamos a la escuela. |
| cocinar | to cook | Mi abuela cocina muy rico. |
| limpiar | to clean | Limpio mi cuarto los sábados. |

### Remember:
The verb ending tells you WHO is doing the action, so you can often drop the pronoun:
- "Yo hablo" = "Hablo" (both mean "I speak")
          `,
          vocabulary: [
            { spanish: "al fin y al cabo", english: "in the end/after all", example: "Al fin y al cabo, todos cometemos errores." },
            { spanish: "en definitiva", english: "ultimately/in short", example: "En definitiva, la decisión es tuya." },
            { spanish: "a la larga", english: "in the long run", example: "A la larga, el esfuerzo vale la pena." },
            { spanish: "a corto plazo", english: "in the short term", example: "A corto plazo, puede ser difícil." },
            { spanish: "a largo plazo", english: "in the long term", example: "A largo plazo, verás los resultados." },
            { spanish: "tarde o temprano", english: "sooner or later", example: "Tarde o temprano, lo entenderás." },
            { spanish: "generar", english: "to generate", example: "Esto puede generar problemas." },
            { spanish: "provocar", english: "to provoke/cause", example: "Sus palabras provocaron una reacción." },
            { spanish: "ocasionar", english: "to cause/occasion", example: "El accidente ocasionó mucho tráfico." },
            { spanish: "fomentar", english: "to foster/promote", example: "Es importante fomentar la lectura." },
            { spanish: "impulsar", english: "to drive/boost", example: "Queremos impulsar el cambio." },
            { spanish: "promover", english: "to promote", example: "La escuela promueve la diversidad." },
            { spanish: "el impacto", english: "impact", example: "El impacto fue significativo." },
            { spanish: "la consecuencia", english: "consequence", example: "Hay consecuencias para cada acción." },
            { spanish: "el efecto", english: "effect", example: "El efecto fue inmediato." },
            { spanish: "la repercusión", english: "repercussion", example: "Esto tendrá repercusiones importantes." },
            { spanish: "paulatino", english: "gradual", example: "El cambio fue paulatino." },
            { spanish: "repentino", english: "sudden", example: "Hubo un cambio repentino de planes." },
            { spanish: "inmediato", english: "immediate", example: "Necesito una respuesta inmediata." },
            { spanish: "prolongado", english: "prolonged/extended", example: "Fue un proceso prolongado." }
          ],
          practicePrompt: "Let's practice -AR verb conjugations! I'll give you a subject and an infinitive, and you conjugate it correctly.",
          writtenExercise: "Write a paragraph about your daily routine using at least 8 different -AR verbs conjugated correctly. Include time expressions like 'a la larga' and 'a corto plazo'."
        },
        {
          day: 2,
          focus: "More -AR Verbs and Negation",
          grammar: `
## Más Verbos -AR y la Negación

### More Useful -AR Verbs:

| Verb | Meaning | Example |
|------|---------|---------|
| ayudar | to help | Ayudo a mi hermano con la tarea. |
| buscar | to look for | Busco mis llaves. |
| contestar | to answer | Contesta el teléfono, por favor. |
| dejar | to leave/let | Deja tu mochila aquí. |
| enseñar | to teach | La maestra enseña matemáticas. |
| entrar | to enter | Entramos a las ocho. |
| esperar | to wait/hope | Espero que todo salga bien. |
| ganar | to win/earn | Mi equipo siempre gana. |
| guardar | to keep/save | Guardo mis cosas en el closet. |
| llamar | to call | Te llamo más tarde. |
| llevar | to carry/wear | Llevo uniforme a la escuela. |
| pasar | to pass/happen | ¿Qué pasa? |
| quedar | to stay/remain | Me quedo en casa hoy. |
| terminar | to finish | Termino la tarea a las seis. |
| tomar | to take/drink | Tomo agua todos los días. |

### Negation - Making Sentences Negative:

Simply put **NO** before the verb:
- Hablo español. → **No** hablo francés.
- Ella estudia. → Ella **no** estudia.
- Trabajamos aquí. → **No** trabajamos allí.

### Double Negatives (¡Sí se usan en español!):
Unlike English, Spanish uses double (and triple!) negatives:
- No tengo **nada**. (I don't have nothing = I don't have anything)
- No veo a **nadie**. (I don't see nobody = I don't see anyone)
- **Nunca** como **nada**. (I never eat nothing = I never eat anything)
          `,
          vocabulary: [
            { spanish: "aun así", english: "even so", example: "Es difícil; aun así, lo intentaré." },
            { spanish: "con todo", english: "nevertheless/still", example: "Con todo, vale la pena el esfuerzo." },
            { spanish: "pese a", english: "despite", example: "Pese a los obstáculos, lo logramos." },
            { spanish: "si bien", english: "although/while", example: "Si bien es cierto, hay excepciones." },
            { spanish: "por más que", english: "no matter how much", example: "Por más que intento, no entiendo." },
            { spanish: "lejos de", english: "far from", example: "Lejos de mejorar, empeoró." },
            { spanish: "rechazar", english: "to reject", example: "Rechazaron mi propuesta." },
            { spanish: "aceptar", english: "to accept", example: "Acepto las consecuencias." },
            { spanish: "descartar", english: "to rule out/discard", example: "No podemos descartar esa posibilidad." },
            { spanish: "excluir", english: "to exclude", example: "No quiero excluir a nadie." },
            { spanish: "incorporar", english: "to incorporate", example: "Hay que incorporar nuevas ideas." },
            { spanish: "incluir", english: "to include", example: "El precio incluye todo." },
            { spanish: "la excepción", english: "exception", example: "Esta es la excepción a la regla." },
            { spanish: "la norma", english: "norm/rule", example: "Es la norma en esta escuela." },
            { spanish: "el obstáculo", english: "obstacle", example: "El mayor obstáculo es el tiempo." },
            { spanish: "la barrera", english: "barrier", example: "El idioma no debe ser una barrera." },
            { spanish: "insuperable", english: "insurmountable", example: "No hay obstáculo insuperable." },
            { spanish: "inevitable", english: "inevitable", example: "El cambio es inevitable." },
            { spanish: "imprescindible", english: "essential/indispensable", example: "Tu ayuda es imprescindible." },
            { spanish: "prescindible", english: "dispensable", example: "Ese paso es prescindible." }
          ],
          practicePrompt: "Let's practice negation and more -AR verbs. I'll give you affirmative sentences and you make them negative, or vice versa.",
          writtenExercise: "Write 8 sentences about things you DON'T do or things that are NOT true, using negation and double negatives. Use: no...nada, no...nadie, no...nunca, and phrases like 'pese a' and 'por más que'."
        },
        {
          day: 3,
          focus: "Questions with -AR Verbs",
          grammar: `
## Preguntas con Verbos -AR (Questions)

### Forming Questions:

**Method 1: Intonation only** (raise voice at end)
- Hablas español. → ¿Hablas español?
- Ella estudia. → ¿Ella estudia?

**Method 2: Invert subject and verb**
- Tú hablas → ¿Hablas tú español?
- María estudia → ¿Estudia María?

### Question Words + -AR Verbs:

| Question | Example | Meaning |
|----------|---------|---------|
| ¿Qué...? | ¿Qué estudias? | What do you study? |
| ¿Dónde...? | ¿Dónde trabajas? | Where do you work? |
| ¿Cuándo...? | ¿Cuándo llegas? | When do you arrive? |
| ¿Cómo...? | ¿Cómo cocinas esto? | How do you cook this? |
| ¿Por qué...? | ¿Por qué estudias? | Why do you study? |
| ¿Cuánto...? | ¿Cuánto ganas? | How much do you earn? |
| ¿Quién...? | ¿Quién llama? | Who is calling? |

### Common Question Patterns:

- ¿**A qué hora** llegas? (What time do you arrive?)
- ¿**Con quién** hablas? (Who are you talking with?)
- ¿**Para qué** estudias? (What are you studying for?)
- ¿**Cuántas veces** practicas? (How many times do you practice?)

### Answering Questions:
- ¿Hablas español? → Sí, hablo español. / No, no hablo español.
- ¿Dónde estudias? → Estudio en mi cuarto.
          `,
          vocabulary: [
            { spanish: "en lo que respecta a", english: "as regards/concerning", example: "En lo que respecta a tu pregunta, no sé." },
            { spanish: "en relación con", english: "in relation to", example: "En relación con el tema, tengo dudas." },
            { spanish: "con respecto a", english: "with respect to", example: "Con respecto a eso, estoy de acuerdo." },
            { spanish: "en torno a", english: "around/concerning", example: "Hay debate en torno a este tema." },
            { spanish: "acerca de", english: "about/concerning", example: "Quiero saber más acerca de esto." },
            { spanish: "a propósito de", english: "regarding/apropos of", example: "A propósito de tu comentario..." },
            { spanish: "indagar", english: "to investigate/inquire", example: "Voy a indagar más sobre el tema." },
            { spanish: "explorar", english: "to explore", example: "Es importante explorar todas las opciones." },
            { spanish: "profundizar", english: "to deepen/go deeper", example: "Necesito profundizar en el tema." },
            { spanish: "investigar", english: "to research/investigate", example: "Vamos a investigar las causas." },
            { spanish: "examinar", english: "to examine", example: "Hay que examinar los datos." },
            { spanish: "revisar", english: "to review/check", example: "Debo revisar mi trabajo." },
            { spanish: "la indagación", english: "inquiry/investigation", example: "La indagación reveló la verdad." },
            { spanish: "el hallazgo", english: "finding/discovery", example: "Fue un hallazgo importante." },
            { spanish: "el descubrimiento", english: "discovery", example: "El descubrimiento cambió todo." },
            { spanish: "la averiguación", english: "investigation/inquiry", example: "La averiguación tomó tiempo." },
            { spanish: "exhaustivo", english: "exhaustive/thorough", example: "Hicimos una revisión exhaustiva." },
            { spanish: "superficial", english: "superficial", example: "El análisis fue muy superficial." },
            { spanish: "detallado", english: "detailed", example: "Necesito un informe detallado." },
            { spanish: "preliminar", english: "preliminary", example: "Estos son resultados preliminares." }
          ],
          practicePrompt: "Let's practice forming questions! I'll give you information and you create appropriate questions to get that information.",
          writtenExercise: "Write an interview with 10 questions you would ask a famous person you admire. Use various question words and -AR verbs. Include phrases like 'en relación con' and 'acerca de'."
        }
      ]
    },
    {
      id: 5,
      title: "Verbos Regulares -ER/-IR",
      titleEn: "Regular -ER/-IR Verbs",
      days: [
        {
          day: 1,
          focus: "Present Tense -ER Conjugation",
          grammar: `
## Verbos Regulares -ER (Regular -ER Verbs)

The second group of verbs ends in -ER. The endings are similar to -AR but with "e" instead of "a":

### Present Tense Endings for -ER Verbs:

| Pronoun | Ending | COMER (to eat) |
|---------|--------|----------------|
| yo | -o | como |
| tú | -es | comes |
| él/ella/Ud. | -e | come |
| nosotros | -emos | comemos |
| ustedes | -en | comen |
| ellos/ellas | -en | comen |

### Common -ER Verbs:

| Verb | Meaning | Example |
|------|---------|---------|
| comer | to eat | Comemos a las dos. |
| beber | to drink | Bebo mucha agua. |
| leer | to read | Leo todos los días. |
| correr | to run | Corro en el parque. |
| aprender | to learn | Aprendo español. |
| comprender | to understand | ¿Comprendes la lección? |
| creer | to believe | Creo que tienes razón. |
| vender | to sell | Venden frutas frescas. |
| responder | to respond | Responde las preguntas. |
| meter | to put in | Meto los libros en la mochila. |

### -ER vs -AR Comparison:

| | -AR (hablar) | -ER (comer) |
|---|---|---|
| yo | habl**o** | com**o** |
| tú | habl**as** | com**es** |
| él | habl**a** | com**e** |
| nosotros | habl**amos** | com**emos** |
| ellos | habl**an** | com**en** |
          `,
          vocabulary: [
            { spanish: "cabe destacar", english: "it's worth noting", example: "Cabe destacar que no es la única opción." },
            { spanish: "cabe mencionar", english: "it's worth mentioning", example: "Cabe mencionar algunos detalles." },
            { spanish: "es preciso", english: "it's necessary", example: "Es preciso actuar con cuidado." },
            { spanish: "es menester", english: "it's necessary (formal)", example: "Es menester considerar todas las opciones." },
            { spanish: "conviene", english: "it's advisable", example: "Conviene revisar los datos." },
            { spanish: "hace falta", english: "it's needed", example: "Hace falta más información." },
            { spanish: "percibir", english: "to perceive", example: "Puedo percibir su preocupación." },
            { spanish: "captar", english: "to grasp/capture", example: "No logro captar la idea principal." },
            { spanish: "discernir", english: "to discern", example: "Es difícil discernir la diferencia." },
            { spanish: "apreciar", english: "to appreciate/notice", example: "Se aprecia un cambio notable." },
            { spanish: "detectar", english: "to detect", example: "Logramos detectar el error." },
            { spanish: "notar", english: "to notice", example: "Noté algo extraño en su actitud." },
            { spanish: "la percepción", english: "perception", example: "Mi percepción es diferente." },
            { spanish: "la interpretación", english: "interpretation", example: "Esa es tu interpretación." },
            { spanish: "el criterio", english: "criterion/judgment", example: "Cada quien tiene su criterio." },
            { spanish: "el punto de vista", english: "point of view", example: "Desde mi punto de vista, es correcto." },
            { spanish: "subjetivo", english: "subjective", example: "Es una opinión subjetiva." },
            { spanish: "objetivo", english: "objective", example: "Trato de ser objetivo." },
            { spanish: "parcial", english: "partial/biased", example: "Tu análisis es parcial." },
            { spanish: "imparcial", english: "impartial", example: "Necesitamos un juicio imparcial." }
          ],
          practicePrompt: "Let's practice -ER verb conjugations! I'll give you subjects and infinitives, and you conjugate correctly.",
          writtenExercise: "Write about your reading and eating habits using -ER verbs. Include at least 6 different -ER verbs and use phrases like 'cabe destacar' and 'desde mi punto de vista'."
        },
        {
          day: 2,
          focus: "Present Tense -IR Conjugation",
          grammar: `
## Verbos Regulares -IR (Regular -IR Verbs)

The third group ends in -IR. Very similar to -ER verbs!

### Present Tense Endings for -IR Verbs:

| Pronoun | Ending | VIVIR (to live) |
|---------|--------|-----------------|
| yo | -o | vivo |
| tú | -es | vives |
| él/ella/Ud. | -e | vive |
| nosotros | -imos | vivimos |
| ustedes | -en | viven |
| ellos/ellas | -en | viven |

### Common -IR Verbs:

| Verb | Meaning | Example |
|------|---------|---------|
| vivir | to live | Vivo en México. |
| escribir | to write | Escribo en mi diario. |
| abrir | to open | Abro la ventana. |
| subir | to go up/upload | Subo las escaleras. |
| recibir | to receive | Recibo muchos mensajes. |
| decidir | to decide | ¿Qué decides? |
| describir | to describe | Describe tu casa. |
| permitir | to permit | No permiten celulares. |
| compartir | to share | Comparto mi comida. |
| asistir | to attend | Asisto a clases todos los días. |

### -ER vs -IR - Spot the Difference:

| | -ER (comer) | -IR (vivir) |
|---|---|---|
| yo | com**o** | viv**o** |
| tú | com**es** | viv**es** |
| él | com**e** | viv**e** |
| nosotros | com**emos** | viv**imos** ← DIFFERENT! |
| ellos | com**en** | viv**en** |

**Only the "nosotros" form is different!**
          `,
          vocabulary: [
            { spanish: "en síntesis", english: "in summary", example: "En síntesis, hay tres puntos clave." },
            { spanish: "para resumir", english: "to summarize", example: "Para resumir, necesitamos más tiempo." },
            { spanish: "en pocas palabras", english: "in a few words", example: "En pocas palabras, no funcionó." },
            { spanish: "a grandes rasgos", english: "broadly speaking", example: "A grandes rasgos, el plan es bueno." },
            { spanish: "en términos generales", english: "in general terms", example: "En términos generales, estoy de acuerdo." },
            { spanish: "grosso modo", english: "roughly/broadly", example: "Grosso modo, así es como funciona." },
            { spanish: "sintetizar", english: "to synthesize", example: "Hay que sintetizar la información." },
            { spanish: "resumir", english: "to summarize", example: "¿Puedes resumir el texto?" },
            { spanish: "abreviar", english: "to abbreviate/shorten", example: "Voy a abreviar mi explicación." },
            { spanish: "condensar", english: "to condense", example: "Necesito condensar estas ideas." },
            { spanish: "ampliar", english: "to expand/elaborate", example: "¿Puedes ampliar tu respuesta?" },
            { spanish: "desarrollar", english: "to develop/elaborate", example: "Desarrolla más tu argumento." },
            { spanish: "la síntesis", english: "synthesis/summary", example: "Haz una síntesis del capítulo." },
            { spanish: "el resumen", english: "summary", example: "Lee el resumen primero." },
            { spanish: "el bosquejo", english: "outline/sketch", example: "Primero haz un bosquejo." },
            { spanish: "el esquema", english: "outline/diagram", example: "El esquema ayuda a entender." },
            { spanish: "conciso", english: "concise", example: "Sé conciso en tu respuesta." },
            { spanish: "extenso", english: "extensive/lengthy", example: "El documento es muy extenso." },
            { spanish: "breve", english: "brief", example: "Seré breve." },
            { spanish: "pormenorizado", english: "detailed/thorough", example: "Necesito un análisis pormenorizado." }
          ],
          practicePrompt: "Let's practice -IR verbs and compare them with -ER verbs. I'll mix both types and you conjugate correctly.",
          writtenExercise: "Write a summary of your typical week using -IR verbs (vivir, escribir, asistir, compartir, decidir). Use summary phrases like 'en síntesis', 'a grandes rasgos', and 'en pocas palabras'."
        },
        {
          day: 3,
          focus: "Mixing -AR, -ER, -IR Verbs",
          grammar: `
## Combinando Todos los Verbos Regulares

Now let's put it all together! Here's a comparison of all three verb types:

### All Regular Verb Endings:

| Pronoun | -AR | -ER | -IR |
|---------|-----|-----|-----|
| yo | -o | -o | -o |
| tú | -as | -es | -es |
| él/ella | -a | -e | -e |
| nosotros | -amos | -emos | -imos |
| ustedes | -an | -en | -en |
| ellos | -an | -en | -en |

### Pattern Recognition:
- **Yo** always ends in **-o** (all three types!)
- **-AR** uses **"a"** vowel: -as, -a, -amos, -an
- **-ER/-IR** use **"e"** vowel: -es, -e, -en
- Only **nosotros** is different between -ER and -IR

### Practice Paragraph:
*Yo **vivo** (vivir) en la Ciudad de México. Todos los días **camino** (caminar) a la escuela donde **aprendo** (aprender) muchas cosas. Mis amigos y yo **comemos** (comer) juntos y **compartimos** (compartir) la comida. Por la tarde, **escribo** (escribir) mi tarea y **leo** (leer) un poco. Mi familia **cena** (cenar) a las ocho y después **vemos** (ver-irregular!) la televisión.*

### Quick Tips:
1. Look at the infinitive ending (-AR, -ER, -IR)
2. Remove the ending
3. Add the correct ending for the subject
4. Remember: only "nosotros" differs between -ER and -IR!
          `,
          vocabulary: [
            { spanish: "por ende", english: "therefore/hence", example: "No estudié, por ende reprobé." },
            { spanish: "de ahí que", english: "hence/that's why", example: "De ahí que sea tan importante." },
            { spanish: "en consecuencia", english: "consequently", example: "En consecuencia, tomamos otra decisión." },
            { spanish: "así pues", english: "therefore/thus", example: "Así pues, debemos actuar." },
            { spanish: "de este modo", english: "in this way", example: "De este modo resolvemos el problema." },
            { spanish: "de tal manera", english: "in such a way", example: "Actúa de tal manera que no ofendas." },
            { spanish: "emplear", english: "to employ/use", example: "Hay que emplear diferentes estrategias." },
            { spanish: "utilizar", english: "to utilize", example: "Utilizamos varios métodos." },
            { spanish: "aplicar", english: "to apply", example: "Vamos a aplicar lo aprendido." },
            { spanish: "implementar", english: "to implement", example: "Es hora de implementar el plan." },
            { spanish: "ejecutar", english: "to execute/carry out", example: "Ejecutamos el proyecto con éxito." },
            { spanish: "llevar a cabo", english: "to carry out", example: "Vamos a llevar a cabo la investigación." },
            { spanish: "el método", english: "method", example: "Este método es más eficiente." },
            { spanish: "la técnica", english: "technique", example: "Aprendí una nueva técnica." },
            { spanish: "el procedimiento", english: "procedure", example: "Sigue el procedimiento indicado." },
            { spanish: "la estrategia", english: "strategy", example: "Necesitamos una mejor estrategia." },
            { spanish: "eficaz", english: "effective", example: "Es un método muy eficaz." },
            { spanish: "eficiente", english: "efficient", example: "Trabaja de manera eficiente." },
            { spanish: "práctico", english: "practical", example: "Busco soluciones prácticas." },
            { spanish: "viable", english: "viable/feasible", example: "¿Es una opción viable?" }
          ],
          practicePrompt: "Let's practice all three verb types together! I'll give you sentences with blanks and you fill in the correct conjugation.",
          writtenExercise: "Write a paragraph about how you study for exams. Use at least 3 -AR verbs, 3 -ER verbs, and 3 -IR verbs. Include phrases like 'de este modo', 'llevar a cabo', and discuss methods and techniques."
        }
      ]
    },
    {
      id: 6,
      title: "Verbos Irregulares Comunes",
      titleEn: "Common Irregular Verbs",
      days: [
        {
          day: 1,
          focus: "TENER and VENIR",
          grammar: `
## TENER (to have) y VENIR (to come)

These important verbs follow the same pattern - they're called "go verbs" because the yo form ends in -go.

### TENER (to have):

| Pronoun | TENER |
|---------|-------|
| yo | **tengo** |
| tú | tienes |
| él/ella/Ud. | tiene |
| nosotros | tenemos |
| ustedes | tienen |
| ellos/ellas | tienen |

### Uses of TENER:

**Possession:** Tengo dos hermanos.

**Age:** Tengo doce años. (NOT "soy doce años")

**Expressions:**
- tener hambre (to be hungry)
- tener sed (to be thirsty)
- tener sueño (to be sleepy)
- tener frío/calor (to be cold/hot)
- tener miedo (to be scared)
- tener razón (to be right)
- tener que + infinitive (to have to)

### VENIR (to come):

| Pronoun | VENIR |
|---------|-------|
| yo | **vengo** |
| tú | vienes |
| él/ella/Ud. | viene |
| nosotros | venimos |
| ustedes | vienen |
| ellos/ellas | vienen |

### TENER QUE vs DEBER:
- **Tener que** = have to (obligation): Tengo que estudiar.
- **Deber** = should/must (moral): Debo ser honesto.
          `,
          vocabulary: [
            { spanish: "no solo... sino también", english: "not only... but also", example: "No solo estudia, sino también trabaja." },
            { spanish: "tanto... como", english: "both... and / as much as", example: "Tanto tú como yo sabemos la verdad." },
            { spanish: "ya sea... o", english: "whether... or", example: "Ya sea hoy o mañana, hay que hacerlo." },
            { spanish: "ni... ni", english: "neither... nor", example: "No tengo ni tiempo ni ganas." },
            { spanish: "o bien... o bien", english: "either... or", example: "O bien vienes, o bien te quedas." },
            { spanish: "sea... sea", english: "whether... or", example: "Sea fácil o difícil, lo intentaré." },
            { spanish: "poseer", english: "to possess", example: "Posee grandes habilidades." },
            { spanish: "carecer", english: "to lack", example: "Carece de experiencia." },
            { spanish: "adquirir", english: "to acquire", example: "Quiero adquirir nuevos conocimientos." },
            { spanish: "obtener", english: "to obtain", example: "Logré obtener el permiso." },
            { spanish: "disponer", english: "to have/arrange", example: "Dispongo de poco tiempo." },
            { spanish: "contar con", english: "to count on/have", example: "Cuento con tu apoyo." },
            { spanish: "la posesión", english: "possession", example: "La posesión de datos es clave." },
            { spanish: "la carencia", english: "lack/shortage", example: "Hay carencia de recursos." },
            { spanish: "la disponibilidad", english: "availability", example: "Depende de la disponibilidad." },
            { spanish: "el recurso", english: "resource", example: "Es un recurso valioso." },
            { spanish: "indispensable", english: "indispensable", example: "Tu ayuda es indispensable." },
            { spanish: "prescindible", english: "dispensable", example: "Ese detalle es prescindible." },
            { spanish: "escaso", english: "scarce", example: "El tiempo es escaso." },
            { spanish: "abundante", english: "abundant", example: "Hay información abundante." }
          ],
          practicePrompt: "Let's practice TENER and VENIR! I'll ask about things you have, your age, how you feel (tener expressions), and when people come places.",
          writtenExercise: "Write about yourself and your family using TENER (age, possessions, tener que obligations) and VENIR (who comes to visit, when you come home). Use correlative conjunctions like 'no solo... sino también' and 'tanto... como'."
        },
        {
          day: 2,
          focus: "IR and HACER",
          grammar: `
## IR (to go) y HACER (to do/make)

### IR (to go) - Completely Irregular:

| Pronoun | IR |
|---------|-----|
| yo | voy |
| tú | vas |
| él/ella/Ud. | va |
| nosotros | vamos |
| ustedes | van |
| ellos/ellas | van |

### IR + A + Place:
- Voy **a** la escuela.
- Vamos **al** (a + el) parque.
- ¿Adónde vas? (Where are you going?)

### IR + A + Infinitive (Near Future):
- Voy **a estudiar**. (I'm going to study.)
- ¿Qué vas **a hacer**? (What are you going to do?)
- Vamos **a comer** pizza. (We're going to eat pizza.)

### HACER (to do/make):

| Pronoun | HACER |
|---------|-------|
| yo | **hago** |
| tú | haces |
| él/ella/Ud. | hace |
| nosotros | hacemos |
| ustedes | hacen |
| ellos/ellas | hacen |

### Uses of HACER:

**To do/make:** ¿Qué haces? Hago la tarea.

**Weather expressions:**
- Hace calor/frío. (It's hot/cold.)
- Hace sol. (It's sunny.)
- Hace viento. (It's windy.)
- Hace buen/mal tiempo. (The weather is good/bad.)

**Time expressions:**
- Hace dos años... (Two years ago...)
- Hace mucho tiempo... (A long time ago...)
          `,
          vocabulary: [
            { spanish: "ante todo", english: "first of all/above all", example: "Ante todo, hay que ser honesto." },
            { spanish: "sobre todo", english: "above all/especially", example: "Me gusta leer, sobre todo novelas." },
            { spanish: "en particular", english: "in particular", example: "Me interesa, en particular, la historia." },
            { spanish: "especialmente", english: "especially", example: "Especialmente me gusta el chocolate." },
            { spanish: "principalmente", english: "mainly", example: "Principalmente estudio ciencias." },
            { spanish: "fundamentalmente", english: "fundamentally", example: "Fundamentalmente, es un problema de comunicación." },
            { spanish: "efectuar", english: "to carry out/effect", example: "Vamos a efectuar los cambios." },
            { spanish: "realizar", english: "to carry out/accomplish", example: "Realizamos el experimento con éxito." },
            { spanish: "concretar", english: "to specify/finalize", example: "Hay que concretar los detalles." },
            { spanish: "materializar", english: "to materialize", example: "Quiero materializar mis ideas." },
            { spanish: "lograr", english: "to achieve", example: "Logré terminar a tiempo." },
            { spanish: "alcanzar", english: "to reach/achieve", example: "Alcancé mis metas." },
            { spanish: "la realización", english: "realization/accomplishment", example: "La realización del proyecto tomó meses." },
            { spanish: "el logro", english: "achievement", example: "Es un gran logro personal." },
            { spanish: "la meta", english: "goal", example: "Mi meta es aprender bien." },
            { spanish: "el objetivo", english: "objective", example: "El objetivo principal es mejorar." },
            { spanish: "factible", english: "feasible", example: "Es un plan factible." },
            { spanish: "realizable", english: "achievable", example: "La meta es realizable." },
            { spanish: "ambicioso", english: "ambitious", example: "Es un proyecto ambicioso." },
            { spanish: "modesto", english: "modest", example: "Es un objetivo modesto pero importante." }
          ],
          practicePrompt: "Let's practice IR and HACER! I'll ask where you go, what you're going to do (ir + a + infinitive), and about weather and activities.",
          writtenExercise: "Write about your plans for the weekend using 'ir a + infinitive' and activities using HACER. Discuss your goals using 'ante todo', 'sobre todo', and vocabulary about achievements and objectives."
        },
        {
          day: 3,
          focus: "DECIR and DAR",
          grammar: `
## DECIR (to say/tell) y DAR (to give)

### DECIR (to say/tell):

| Pronoun | DECIR |
|---------|-------|
| yo | **digo** |
| tú | dices |
| él/ella/Ud. | dice |
| nosotros | decimos |
| ustedes | dicen |
| ellos/ellas | dicen |

### Uses of DECIR:

**To say:** ¿Qué dices? - What are you saying?

**To tell:** Me dice que venga. - She tells me to come.

**Common expressions:**
- decir la verdad (to tell the truth)
- decir mentiras (to tell lies)
- querer decir (to mean): ¿Qué quiere decir? (What does it mean?)
- es decir (that is to say)

### DAR (to give):

| Pronoun | DAR |
|---------|-----|
| yo | **doy** |
| tú | das |
| él/ella/Ud. | da |
| nosotros | damos |
| ustedes | dan |
| ellos/ellas | dan |

### Common Expressions with DAR:

- dar un paseo (to take a walk)
- dar las gracias (to thank)
- dar la bienvenida (to welcome)
- darse cuenta de (to realize)
- dar igual (to not matter): Me da igual. (I don't care.)
- dar miedo (to frighten): Me da miedo. (It scares me.)

### Indirect Object Pronouns with DAR:
- **Me** das el libro. (You give **me** the book.)
- **Te** doy un regalo. (I give **you** a gift.)
- **Le** damos las gracias. (We thank **him/her**.)
          `,
          vocabulary: [
            { spanish: "según", english: "according to", example: "Según el artículo, es verdad." },
            { spanish: "conforme a", english: "in accordance with", example: "Conforme a las reglas, no se puede." },
            { spanish: "de acuerdo con", english: "according to/in agreement with", example: "De acuerdo con el plan, empezamos mañana." },
            { spanish: "en virtud de", english: "by virtue of", example: "En virtud de tu esfuerzo, lo mereces." },
            { spanish: "a juzgar por", english: "judging by", example: "A juzgar por su cara, está enojado." },
            { spanish: "a raíz de", english: "as a result of", example: "A raíz de los cambios, mejoró todo." },
            { spanish: "expresar", english: "to express", example: "Quiero expresar mi opinión." },
            { spanish: "manifestar", english: "to manifest/express", example: "Manifestaron su desacuerdo." },
            { spanish: "comunicar", english: "to communicate", example: "Es difícil comunicar mis ideas." },
            { spanish: "transmitir", english: "to transmit/convey", example: "Quiero transmitir un mensaje claro." },
            { spanish: "revelar", english: "to reveal", example: "El estudio revela datos importantes." },
            { spanish: "ocultar", english: "to hide/conceal", example: "No quiero ocultar la verdad." },
            { spanish: "la expresión", english: "expression", example: "Esa expresión es muy común." },
            { spanish: "la declaración", english: "statement/declaration", example: "Hizo una declaración importante." },
            { spanish: "el testimonio", english: "testimony", example: "Su testimonio fue clave." },
            { spanish: "la afirmación", english: "affirmation/statement", example: "Es una afirmación controvertida." },
            { spanish: "explícito", english: "explicit", example: "El mensaje debe ser explícito." },
            { spanish: "implícito", english: "implicit", example: "Hay un mensaje implícito." },
            { spanish: "directo", english: "direct", example: "Prefiero ser directo." },
            { spanish: "indirecto", english: "indirect", example: "Lo dijo de manera indirecta." }
          ],
          practicePrompt: "Let's practice DECIR and DAR! I'll create scenarios about telling information, giving things, and using the common expressions.",
          writtenExercise: "Write a dialogue between two friends where they give opinions (decir), give things to each other (dar), and react. Use 'según', 'de acuerdo con', and expressions like 'darse cuenta de' and 'es decir'."
        }
      ]
    },
    {
      id: 7,
      title: "Más Verbos Irregulares",
      titleEn: "More Irregular Verbs",
      days: [
        {
          day: 1,
          focus: "PODER and QUERER",
          grammar: `
## PODER (can/to be able) y QUERER (to want)

These are "stem-changing" verbs: the O changes to UE in most forms.

### PODER (can/to be able):

| Pronoun | PODER |
|---------|-------|
| yo | p**ue**do |
| tú | p**ue**des |
| él/ella/Ud. | p**ue**de |
| nosotros | podemos ← no change! |
| ustedes | p**ue**den |
| ellos/ellas | p**ue**den |

### PODER + Infinitive:
- Puedo hablar español. (I can speak Spanish.)
- ¿Puedes ayudarme? (Can you help me?)
- No podemos ir. (We can't go.)

### QUERER (to want):

| Pronoun | QUERER |
|---------|--------|
| yo | q**uie**ro |
| tú | q**uie**res |
| él/ella/Ud. | q**uie**re |
| nosotros | queremos ← no change! |
| ustedes | q**uie**ren |
| ellos/ellas | q**uie**ren |

### Uses of QUERER:

**Want + noun:** Quiero pizza.

**Want + infinitive:** Quiero comer. (I want to eat.)

**Love (people):** Te quiero. (I love you.)

### Pattern: O → UE Stem-Changing Verbs:
Other verbs that follow this pattern:
- dormir → duermo (to sleep)
- volver → vuelvo (to return)
- encontrar → encuentro (to find)
- recordar → recuerdo (to remember)
- morir → muero (to die)
          `,
          vocabulary: [
            { spanish: "en lugar de", english: "instead of", example: "En lugar de quejarme, actúo." },
            { spanish: "a cambio de", english: "in exchange for", example: "A cambio de tu ayuda, te invito." },
            { spanish: "en vez de", english: "instead of", example: "En vez de hablar, escucha." },
            { spanish: "a costa de", english: "at the cost of", example: "Lo logró a costa de mucho esfuerzo." },
            { spanish: "a expensas de", english: "at the expense of", example: "No quiero triunfar a expensas de otros." },
            { spanish: "en detrimento de", english: "to the detriment of", example: "Actuó en detrimento de sus intereses." },
            { spanish: "anhelar", english: "to yearn for", example: "Anhelo un futuro mejor." },
            { spanish: "aspirar a", english: "to aspire to", example: "Aspiro a ser médico." },
            { spanish: "pretender", english: "to intend/aim (not 'pretend'!)", example: "Pretendo terminar hoy." },
            { spanish: "procurar", english: "to try/endeavor", example: "Procuro ser puntual." },
            { spanish: "intentar", english: "to try/attempt", example: "Voy a intentar de nuevo." },
            { spanish: "esforzarse", english: "to make an effort", example: "Me esfuerzo por mejorar." },
            { spanish: "la aspiración", english: "aspiration", example: "Mi mayor aspiración es viajar." },
            { spanish: "el anhelo", english: "yearning/longing", example: "Tengo el anhelo de aprender." },
            { spanish: "la ambición", english: "ambition", example: "La ambición puede ser positiva." },
            { spanish: "el deseo", english: "desire/wish", example: "Mi deseo es ayudar a otros." },
            { spanish: "capaz", english: "capable", example: "Eres capaz de lograrlo." },
            { spanish: "incapaz", english: "incapable", example: "No soy incapaz, solo necesito práctica." },
            { spanish: "apto", english: "apt/suitable", example: "Es apto para el trabajo." },
            { spanish: "dispuesto", english: "willing/ready", example: "Estoy dispuesto a ayudar." }
          ],
          practicePrompt: "Let's practice PODER and QUERER! I'll ask what you can do, what you want, and we'll use other stem-changing verbs too.",
          writtenExercise: "Write about your dreams and abilities. What do you want to be? What can you do well? What do you aspire to? Use 'en lugar de', 'aspirar a', and words about capability and ambition."
        },
        {
          day: 2,
          focus: "SABER and CONOCER",
          grammar: `
## SABER y CONOCER (Two Ways to Say "Know")

Both mean "to know" but are used differently!

### SABER (to know facts/how to):

| Pronoun | SABER |
|---------|-------|
| yo | **sé** |
| tú | sabes |
| él/ella/Ud. | sabe |
| nosotros | sabemos |
| ustedes | saben |
| ellos/ellas | saben |

### Uses of SABER:

**Know facts:** Sé la respuesta. (I know the answer.)

**Know information:** ¿Sabes dónde está? (Do you know where it is?)

**Know how to:** Sé nadar. (I know how to swim.) - NO "cómo"!

### CONOCER (to know/be familiar with):

| Pronoun | CONOCER |
|---------|---------|
| yo | **conozco** |
| tú | conoces |
| él/ella/Ud. | conoce |
| nosotros | conocemos |
| ustedes | conocen |
| ellos/ellas | conocen |

### Uses of CONOCER:

**Know people:** Conozco a María. (I know María.) - Note the "a"!

**Be familiar with places:** ¿Conoces México? (Do you know/Have you been to Mexico?)

**Be familiar with things:** Conozco esa canción. (I know that song.)

### SABER vs CONOCER - Key Difference:

| SABER | CONOCER |
|-------|---------|
| facts, information | people |
| how to do things | places |
| answers | things (familiarity) |

- **Sé** su nombre. (I know his name.) - fact
- **Conozco** a Juan. (I know Juan.) - person
          `,
          vocabulary: [
            { spanish: "al parecer", english: "apparently", example: "Al parecer, no viene hoy." },
            { spanish: "por lo visto", english: "apparently", example: "Por lo visto, ya se fue." },
            { spanish: "supuestamente", english: "supposedly", example: "Supuestamente, es el mejor." },
            { spanish: "presuntamente", english: "presumably", example: "Presuntamente, hay más detalles." },
            { spanish: "en apariencia", english: "apparently/seemingly", example: "En apariencia, todo está bien." },
            { spanish: "a primera vista", english: "at first glance", example: "A primera vista, parece fácil." },
            { spanish: "reconocer", english: "to recognize", example: "No lo reconocí al principio." },
            { spanish: "identificar", english: "to identify", example: "Puedo identificar el problema." },
            { spanish: "distinguir", english: "to distinguish", example: "Es difícil distinguir la diferencia." },
            { spanish: "diferenciar", english: "to differentiate", example: "Hay que diferenciar los conceptos." },
            { spanish: "ignorar", english: "to be unaware of/ignore", example: "Ignoraba que estaba mal." },
            { spanish: "desconocer", english: "to be unaware of/not know", example: "Desconozco los detalles." },
            { spanish: "el conocimiento", english: "knowledge", example: "El conocimiento es poder." },
            { spanish: "el desconocimiento", english: "ignorance/unfamiliarity", example: "El desconocimiento causa problemas." },
            { spanish: "la sabiduría", english: "wisdom", example: "La sabiduría viene con la experiencia." },
            { spanish: "la ignorancia", english: "ignorance", example: "La ignorancia no es excusa." },
            { spanish: "informado", english: "informed", example: "Es importante estar informado." },
            { spanish: "desinformado", english: "misinformed", example: "Muchos están desinformados." },
            { spanish: "consciente", english: "aware/conscious", example: "Soy consciente del problema." },
            { spanish: "inconsciente", english: "unaware/unconscious", example: "Era inconsciente del peligro." }
          ],
          practicePrompt: "Let's practice the difference between SABER and CONOCER! I'll give you situations and you choose the right verb.",
          writtenExercise: "Write about what you know and who you know. Include: facts you know (saber), skills (saber + infinitive), people you know (conocer a), and places you're familiar with (conocer). Use 'al parecer', 'a primera vista', and vocabulary about knowledge and awareness."
        },
        {
          day: 3,
          focus: "PONER and SALIR",
          grammar: `
## PONER (to put) y SALIR (to leave/go out)

More "yo-go" verbs - irregular only in the yo form!

### PONER (to put/place):

| Pronoun | PONER |
|---------|-------|
| yo | **pongo** |
| tú | pones |
| él/ella/Ud. | pone |
| nosotros | ponemos |
| ustedes | ponen |
| ellos/ellas | ponen |

### Uses of PONER:

**To put:** Pongo los libros en la mesa.

**Expressions:**
- poner la mesa (to set the table)
- poner atención (to pay attention)
- poner en duda (to question/doubt)
- ponerse + adjective (to become): Me pongo nervioso. (I get nervous.)
- ponerse + clothing (to put on): Me pongo la chaqueta.

### SALIR (to leave/go out):

| Pronoun | SALIR |
|---------|-------|
| yo | **salgo** |
| tú | sales |
| él/ella/Ud. | sale |
| nosotros | salimos |
| ustedes | salen |
| ellos/ellas | salen |

### Uses of SALIR:

**To leave:** Salgo a las ocho.

**To go out:** ¿Sales con tus amigos?

**Expressions:**
- salir bien/mal (to turn out well/badly)
- salir de (to leave from)
- salir con (to go out with/date)

### Summary: "YO-GO" Verbs:
| Verb | Yo Form |
|------|---------|
| tener | tengo |
| venir | vengo |
| hacer | hago |
| decir | digo |
| poner | pongo |
| salir | salgo |
| traer | traigo |
| oír | oigo |
          `,
          vocabulary: [
            { spanish: "a medida que", english: "as (gradually)", example: "A medida que creces, entiendes más." },
            { spanish: "conforme", english: "as/in accordance with", example: "Conforme avanza el tiempo, mejora." },
            { spanish: "en la medida en que", english: "to the extent that", example: "En la medida en que practiques, mejorarás." },
            { spanish: "a medida que", english: "as/while", example: "A medida que estudiaba, entendía más." },
            { spanish: "paulatinamente", english: "gradually", example: "Paulatinamente fue mejorando." },
            { spanish: "progresivamente", english: "progressively", example: "El problema creció progresivamente." },
            { spanish: "colocar", english: "to place", example: "Coloca los libros en orden." },
            { spanish: "ubicar", english: "to locate/place", example: "No puedo ubicar el archivo." },
            { spanish: "situar", english: "to situate/place", example: "Hay que situar el problema en contexto." },
            { spanish: "disponer", english: "to arrange/have available", example: "Dispuse todo con cuidado." },
            { spanish: "retirar", english: "to remove/withdraw", example: "Hay que retirar los obstáculos." },
            { spanish: "desplazar", english: "to displace/move", example: "Se desplazaron a otra ciudad." },
            { spanish: "la ubicación", english: "location", example: "¿Cuál es la ubicación exacta?" },
            { spanish: "la posición", english: "position", example: "Cambió de posición." },
            { spanish: "el desplazamiento", english: "displacement/movement", example: "El desplazamiento tomó horas." },
            { spanish: "la salida", english: "exit/departure", example: "La salida está a la derecha." },
            { spanish: "gradual", english: "gradual", example: "Fue un cambio gradual." },
            { spanish: "abrupto", english: "abrupt", example: "El cambio fue abrupto." },
            { spanish: "constante", english: "constant", example: "Hay un progreso constante." },
            { spanish: "intermitente", english: "intermittent", example: "El avance es intermitente." }
          ],
          practicePrompt: "Let's practice PONER and SALIR, plus review other 'yo-go' verbs! I'll create scenarios about placing things, leaving places, and becoming different emotions.",
          writtenExercise: "Describe your morning routine using PONER (getting dressed, setting table) and SALIR (leaving for school). Discuss how things change 'a medida que' and use words about gradual vs. sudden changes."
        }
      ]
    },
    {
      id: 8,
      title: "Pronombres de Objeto",
      titleEn: "Object Pronouns",
      days: [
        {
          day: 1,
          focus: "Direct Object Pronouns",
          grammar: `
## Pronombres de Objeto Directo (Direct Object Pronouns)

Direct objects receive the action of the verb. "I see **the book**" → "I see **it**"

### Direct Object Pronouns:

| Person | Singular | Plural |
|--------|----------|--------|
| 1st | me (me) | nos (us) |
| 2nd | te (you) | los/las (you all) |
| 3rd | lo (him/it-m) | los (them-m) |
| 3rd | la (her/it-f) | las (them-f) |

### Position: BEFORE the conjugated verb

- Veo el libro. → **Lo** veo. (I see it.)
- Compro las frutas. → **Las** compro. (I buy them.)
- ¿Conoces a María? → ¿**La** conoces? (Do you know her?)
- Me llama todos los días. (He calls **me** every day.)

### With Infinitives - Two Options:

1. Before conjugated verb: **Lo** quiero ver.
2. Attached to infinitive: Quiero ver**lo**.

Both mean: "I want to see it."

### With Present Progressive - Two Options:

1. **Lo** estoy haciendo. (I'm doing it.)
2. Estoy haciendo**lo**. (I'm doing it.)

### Common Mistakes to Avoid:
- ❌ Yo veo lo. (WRONG - pronoun goes BEFORE)
- ✓ Yo lo veo. (CORRECT)
          `,
          vocabulary: [
            { spanish: "más bien", english: "rather", example: "No es feo, más bien es peculiar." },
            { spanish: "mejor dicho", english: "rather/or rather", example: "Es difícil, mejor dicho, imposible." },
            { spanish: "digamos", english: "let's say/so to speak", example: "Es, digamos, complicado." },
            { spanish: "por así decirlo", english: "so to speak", example: "Es, por así decirlo, único." },
            { spanish: "en cierto modo", english: "in a way", example: "En cierto modo, tienes razón." },
            { spanish: "hasta cierto punto", english: "to a certain extent", example: "Hasta cierto punto, estoy de acuerdo." },
            { spanish: "percatar", english: "to notice/realize", example: "Me percaté de su ausencia." },
            { spanish: "advertir", english: "to notice/warn", example: "Advertí un cambio en su actitud." },
            { spanish: "reparar en", english: "to notice", example: "No reparé en ese detalle." },
            { spanish: "fijarse en", english: "to notice/pay attention to", example: "Fíjate en los detalles." },
            { spanish: "pasar por alto", english: "to overlook", example: "No podemos pasar por alto este error." },
            { spanish: "omitir", english: "to omit", example: "Omitió información importante." },
            { spanish: "el detalle", english: "detail", example: "Los detalles son importantes." },
            { spanish: "el matiz", english: "nuance", example: "Hay matices que considerar." },
            { spanish: "la sutileza", english: "subtlety", example: "No capté la sutileza." },
            { spanish: "la omisión", english: "omission", example: "La omisión fue intencional." },
            { spanish: "minucioso", english: "meticulous", example: "Hizo un análisis minucioso." },
            { spanish: "superficial", english: "superficial", example: "La revisión fue superficial." },
            { spanish: "atento", english: "attentive", example: "Sé atento a los detalles." },
            { spanish: "descuidado", english: "careless", example: "Fue un error descuidado." }
          ],
          practicePrompt: "Let's practice direct object pronouns! I'll give you sentences with direct objects and you replace them with the correct pronoun.",
          writtenExercise: "Rewrite these sentences using direct object pronouns, then write 6 original sentences about things you do/see/have, using lo, la, los, las. Include phrases like 'mejor dicho', 'en cierto modo', and discuss being attentive to details."
        },
        {
          day: 2,
          focus: "Indirect Object Pronouns",
          grammar: `
## Pronombres de Objeto Indirecto (Indirect Object Pronouns)

Indirect objects tell us TO WHOM or FOR WHOM something is done.
"I give the book **to her**" → "I give **her** the book"

### Indirect Object Pronouns:

| Person | Singular | Plural |
|--------|----------|--------|
| 1st | me (to me) | nos (to us) |
| 2nd | te (to you) | les (to you all) |
| 3rd | le (to him/her/you formal) | les (to them/you all) |

### Position: Same as direct - BEFORE conjugated verb

- Doy el libro a María. → **Le** doy el libro. (I give her the book.)
- Escribo una carta a mis padres. → **Les** escribo una carta.
- Mi mamá **me** cocina. (My mom cooks for me.)
- **Te** digo la verdad. (I tell you the truth.)

### Common Verbs that Use Indirect Objects:
- dar (to give): Te doy un regalo.
- decir (to tell): Le digo la verdad.
- escribir (to write): Les escribo correos.
- enviar (to send): Me envía mensajes.
- preguntar (to ask): Te pregunto algo.
- explicar (to explain): Le explico el problema.
- mostrar (to show): Nos muestra fotos.
- prestar (to lend): Me prestas tu libro?
- regalar (to give as gift): Le regalo flores.

### Clarifying "LE" and "LES":
Since le/les can mean him/her/you/them, we often clarify:
- **Le** doy el libro **a ella**. (I give the book to HER.)
- **Le** doy el libro **a él**. (I give the book to HIM.)
- **Les** hablo **a ustedes**. (I'm talking to YOU ALL.)
          `,
          vocabulary: [
            { spanish: "a fin de cuentas", english: "when all is said and done", example: "A fin de cuentas, lo importante es el esfuerzo." },
            { spanish: "en última instancia", english: "ultimately/in the last resort", example: "En última instancia, tú decides." },
            { spanish: "después de todo", english: "after all", example: "Después de todo, lo logró." },
            { spanish: "al cabo", english: "in the end", example: "Al cabo de un mes, mejoró." },
            { spanish: "finalmente", english: "finally", example: "Finalmente, encontré la solución." },
            { spanish: "en conclusión", english: "in conclusion", example: "En conclusión, debemos actuar." },
            { spanish: "otorgar", english: "to grant/award", example: "Le otorgaron el premio." },
            { spanish: "conceder", english: "to concede/grant", example: "Le concedieron el permiso." },
            { spanish: "negar", english: "to deny", example: "Le negaron la entrada." },
            { spanish: "facilitar", english: "to facilitate/provide", example: "Nos facilitaron los materiales." },
            { spanish: "proporcionar", english: "to provide", example: "Les proporcionaron la información." },
            { spanish: "suministrar", english: "to supply", example: "Nos suministraron los datos." },
            { spanish: "el beneficiario", english: "beneficiary", example: "El beneficiario recibió la ayuda." },
            { spanish: "el destinatario", english: "recipient/addressee", example: "¿Quién es el destinatario?" },
            { spanish: "el receptor", english: "recipient/receiver", example: "El receptor del mensaje." },
            { spanish: "el emisor", english: "sender/issuer", example: "¿Quién es el emisor?" },
            { spanish: "correspondiente", english: "corresponding", example: "Entrega la documentación correspondiente." },
            { spanish: "pertinente", english: "pertinent/relevant", example: "Solo incluye información pertinente." },
            { spanish: "adecuado", english: "adequate/appropriate", example: "Es el momento adecuado." },
            { spanish: "debido", english: "due/proper", example: "Con el debido respeto, no estoy de acuerdo." }
          ],
          practicePrompt: "Let's practice indirect object pronouns! I'll give you scenarios about giving, telling, and doing things for people.",
          writtenExercise: "Write about gifts and favors - what do people give you? What do you give others? Who do you write/talk to? Use me, te, le, nos, les. Include phrases like 'a fin de cuentas' and vocabulary about providing and receiving."
        },
        {
          day: 3,
          focus: "Combining Direct and Indirect Object Pronouns",
          grammar: `
## Combinando Pronombres (Double Object Pronouns)

When you have BOTH direct and indirect objects, they go together!

### Order: Indirect BEFORE Direct (I.D. = Indirect, Direct)

- Me lo da. (He gives it to me.)
- Te las compro. (I buy them for you.)
- Nos los explica. (She explains them to us.)

### Special Rule: LE/LES → SE before LO/LA/LOS/LAS

When le or les comes before lo/la/los/las, change le/les to **SE**:

- ❌ Le lo doy. (WRONG)
- ✓ **Se** lo doy. (I give it to him/her.)

- ❌ Les las envío. (WRONG)
- ✓ **Se** las envío. (I send them to them.)

### Since SE is ambiguous, clarify with "a":
- **Se** lo doy **a ella**. (I give it to her.)
- **Se** lo doy **a él**. (I give it to him.)
- **Se** las envío **a ustedes**. (I send them to you all.)
- **Se** lo explico **a ellos**. (I explain it to them.)

### Position with Infinitives - Two Options:

1. Before conjugated: **Te lo** quiero dar.
2. Attached to infinitive: Quiero dár**telo**. (Note accent!)

### Practice Examples:
- El libro → a María: **Se** lo doy (a ella).
- Las flores → a ti: **Te** las doy.
- La verdad → a mí: **Me** la dicen.
- Los regalos → a nosotros: **Nos** los dan.
          `,
          vocabulary: [
            { spanish: "de entrada", english: "right from the start", example: "De entrada, quiero aclarar algo." },
            { spanish: "para empezar", english: "to begin with", example: "Para empezar, lee las instrucciones." },
            { spanish: "en principio", english: "in principle", example: "En principio, estoy de acuerdo." },
            { spanish: "inicialmente", english: "initially", example: "Inicialmente, parecía fácil." },
            { spanish: "originalmente", english: "originally", example: "Originalmente, el plan era diferente." },
            { spanish: "previamente", english: "previously", example: "Previamente, había investigado." },
            { spanish: "ceder", english: "to yield/give up", example: "No quiero ceder mi posición." },
            { spanish: "transferir", english: "to transfer", example: "Voy a transferirte el archivo." },
            { spanish: "traspasar", english: "to transfer/pass on", example: "Le traspasaron la responsabilidad." },
            { spanish: "delegar", english: "to delegate", example: "Hay que delegar tareas." },
            { spanish: "asignar", english: "to assign", example: "Te asigno esta tarea." },
            { spanish: "atribuir", english: "to attribute", example: "Se lo atribuyen a él." },
            { spanish: "la transferencia", english: "transfer", example: "La transferencia fue exitosa." },
            { spanish: "la cesión", english: "cession/transfer", example: "Firmó la cesión de derechos." },
            { spanish: "la asignación", english: "assignment", example: "¿Cuál es tu asignación?" },
            { spanish: "la distribución", english: "distribution", example: "La distribución fue equitativa." },
            { spanish: "consecutivo", english: "consecutive", example: "Tres días consecutivos." },
            { spanish: "simultáneo", english: "simultaneous", example: "Fueron eventos simultáneos." },
            { spanish: "sucesivo", english: "successive", example: "En días sucesivos, mejoró." },
            { spanish: "recíproco", english: "reciprocal", example: "Es un acuerdo recíproco." }
          ],
          practicePrompt: "Let's practice combining object pronouns! I'll give you sentences with both objects and you combine them correctly.",
          writtenExercise: "Write 8 sentences using double object pronouns. Describe giving things to people, explaining things to others, sending messages, etc. Use se lo/la/los/las correctly. Include 'de entrada', 'para empezar', and vocabulary about transferring and assigning."
        }
      ]
    },
    {
      id: 9,
      title: "Verbos Reflexivos",
      titleEn: "Reflexive Verbs",
      days: [
        {
          day: 1,
          focus: "Introduction to Reflexive Verbs",
          grammar: `
## Los Verbos Reflexivos (Reflexive Verbs)

Reflexive verbs show that the subject does something to THEMSELVES.
"I wash myself" vs "I wash the car"

### Reflexive Pronouns:

| Pronoun | Reflexive | Example |
|---------|-----------|---------|
| yo | me | Me lavo. (I wash myself.) |
| tú | te | Te levantas. (You get up.) |
| él/ella/Ud. | se | Se baña. (He bathes.) |
| nosotros | nos | Nos vestimos. (We dress.) |
| ustedes | se | Se despiertan. (They wake up.) |
| ellos/ellas | se | Se acuestan. (They go to bed.) |

### Common Reflexive Verbs - Daily Routine:

| Infinitive | Meaning | Example |
|------------|---------|---------|
| levantarse | to get up | Me levanto a las siete. |
| despertarse (e→ie) | to wake up | Me despierto temprano. |
| bañarse | to bathe | Me baño por la mañana. |
| ducharse | to shower | Me ducho rápido. |
| lavarse | to wash oneself | Me lavo las manos. |
| cepillarse | to brush | Me cepillo los dientes. |
| peinarse | to comb one's hair | Me peino antes de salir. |
| vestirse (e→i) | to get dressed | Me visto rápido. |
| ponerse | to put on | Me pongo la chaqueta. |
| quitarse | to take off | Me quito los zapatos. |
| acostarse (o→ue) | to go to bed | Me acuesto a las diez. |
| dormirse (o→ue) | to fall asleep | Me duermo rápido. |

### Position of Reflexive Pronouns:
Same as object pronouns - BEFORE conjugated verb or ATTACHED to infinitive:
- **Me** quiero bañar. OR Quiero bañar**me**.
          `,
          vocabulary: [
            { spanish: "de antemano", english: "beforehand", example: "Te aviso de antemano." },
            { spanish: "con anticipación", english: "in advance", example: "Hay que planear con anticipación." },
            { spanish: "con anterioridad", english: "previously/before", example: "Con anterioridad, no sabía nada." },
            { spanish: "de ahora en adelante", english: "from now on", example: "De ahora en adelante, seré más cuidadoso." },
            { spanish: "en lo sucesivo", english: "henceforth", example: "En lo sucesivo, seguiremos el protocolo." },
            { spanish: "a partir de ahora", english: "from now on", example: "A partir de ahora, todo cambiará." },
            { spanish: "incorporarse", english: "to join/get up", example: "Me incorporo al equipo mañana." },
            { spanish: "adaptarse", english: "to adapt", example: "Hay que adaptarse a los cambios." },
            { spanish: "acostumbrarse", english: "to get used to", example: "Me acostumbré a madrugar." },
            { spanish: "transformarse", english: "to transform", example: "Todo se transformó rápidamente." },
            { spanish: "convertirse en", english: "to become", example: "Se convirtió en experto." },
            { spanish: "recuperarse", english: "to recover", example: "Me recuperé de la enfermedad." },
            { spanish: "la adaptación", english: "adaptation", example: "La adaptación fue difícil." },
            { spanish: "la transformación", english: "transformation", example: "Fue una transformación completa." },
            { spanish: "el cambio", english: "change", example: "El cambio fue positivo." },
            { spanish: "la transición", english: "transition", example: "La transición tomó tiempo." },
            { spanish: "gradual", english: "gradual", example: "Fue un proceso gradual." },
            { spanish: "drástico", english: "drastic", example: "Fue un cambio drástico." },
            { spanish: "radical", english: "radical", example: "Tomó medidas radicales." },
            { spanish: "moderado", english: "moderate", example: "Prefiero cambios moderados." }
          ],
          practicePrompt: "Let's practice reflexive verbs for daily routines! I'll ask about your morning and evening routines.",
          writtenExercise: "Describe your complete daily routine from waking up to going to bed, using at least 10 different reflexive verbs. Include phrases like 'de antemano' and 'de ahora en adelante', and discuss how you've adapted to your routine."
        },
        {
          day: 2,
          focus: "Reflexive Verbs for Emotions and Reciprocal Actions",
          grammar: `
## Verbos Reflexivos - Emociones y Acciones Recíprocas

### Reflexive Verbs for Emotions/States:

| Verb | Meaning | Example |
|------|---------|---------|
| sentirse (e→ie) | to feel | Me siento feliz. |
| enojarse | to get angry | Se enoja fácilmente. |
| preocuparse | to worry | Me preocupo mucho. |
| alegrarse | to be glad | Me alegro de verte. |
| aburrirse | to get bored | Se aburren en clase. |
| cansarse | to get tired | Me canso rápido. |
| asustarse | to get scared | Se asustó mucho. |
| enamorarse | to fall in love | Se enamoró de ella. |
| quejarse | to complain | Se queja de todo. |
| reírse (e→í) | to laugh | Nos reímos mucho. |
| divertirse (e→ie) | to have fun | Nos divertimos ayer. |

### Reciprocal Actions (each other):

When two or more people do something TO EACH OTHER, use reflexive pronouns:

- Nos vemos. (We see each other.)
- Se hablan. (They talk to each other.)
- Nos escribimos. (We write to each other.)
- Se quieren. (They love each other.)
- Nos conocemos. (We know each other.)
- Se ayudan. (They help each other.)

### Regular vs Reflexive - Different Meanings:

| Regular | Reflexive |
|---------|-----------|
| dormir (to sleep) | dormirse (to fall asleep) |
| ir (to go) | irse (to leave/go away) |
| llevar (to carry) | llevarse (to get along) |
| poner (to put) | ponerse (to put on/become) |
| hacer (to do) | hacerse (to become) |

- Duermo ocho horas. → Me duermo a las diez.
- Voy al parque. → Me voy. (I'm leaving.)
- Llevo una mochila. → Me llevo bien con ella.
          `,
          vocabulary: [
            { spanish: "por otro lado", english: "on the other hand", example: "Por otro lado, hay ventajas." },
            { spanish: "en cambio", english: "on the other hand/instead", example: "Él estudia; ella, en cambio, trabaja." },
            { spanish: "por el contrario", english: "on the contrary", example: "Por el contrario, empeoró." },
            { spanish: "al contrario", english: "on the contrary", example: "Al contrario, me parece bien." },
            { spanish: "no obstante", english: "nevertheless", example: "No obstante, sigo intentando." },
            { spanish: "con todo y eso", english: "even so", example: "Con todo y eso, lo logré." },
            { spanish: "emocionarse", english: "to get excited/emotional", example: "Me emocioné con la noticia." },
            { spanish: "tranquilizarse", english: "to calm down", example: "Necesito tranquilizarme." },
            { spanish: "estresarse", english: "to get stressed", example: "Me estreso con los exámenes." },
            { spanish: "relajarse", english: "to relax", example: "Me relajo escuchando música." },
            { spanish: "animarse", english: "to cheer up/dare", example: "¡Anímate! No es tan difícil." },
            { spanish: "desanimarse", english: "to get discouraged", example: "No te desanimes." },
            { spanish: "el ánimo", english: "mood/spirit", example: "Tengo buen ánimo hoy." },
            { spanish: "el estado de ánimo", english: "mood/state of mind", example: "Mi estado de ánimo mejoró." },
            { spanish: "la actitud", english: "attitude", example: "Tu actitud es positiva." },
            { spanish: "la disposición", english: "disposition/willingness", example: "Tiene buena disposición." },
            { spanish: "entusiasta", english: "enthusiastic", example: "Es muy entusiasta." },
            { spanish: "apático", english: "apathetic", example: "Está apático últimamente." },
            { spanish: "optimista", english: "optimistic", example: "Soy optimista." },
            { spanish: "pesimista", english: "pessimistic", example: "No seas pesimista." }
          ],
          practicePrompt: "Let's practice reflexive verbs for emotions and reciprocal actions! I'll ask how you feel in different situations and about relationships.",
          writtenExercise: "Write about your emotions and relationships. How do you feel in different situations? How do you and your friends/family interact with each other (reciprocal)? Use 'por otro lado', 'en cambio', and vocabulary about moods and attitudes."
        },
        {
          day: 3,
          focus: "Reflexive Verbs with Body Parts and Idiomatic Uses",
          grammar: `
## Verbos Reflexivos con Partes del Cuerpo y Usos Idiomáticos

### Reflexive Verbs with Body Parts:

In Spanish, use reflexive verbs (NOT possessive adjectives) with body parts:

- ❌ Lavo mis manos.
- ✓ **Me** lavo **las** manos. (I wash my hands.)

- ❌ Cepillo mi pelo.
- ✓ **Me** cepillo **el** pelo. (I brush my hair.)

### Common Examples:

| Spanish | English |
|---------|---------|
| Me lavo la cara. | I wash my face. |
| Te cepillas los dientes. | You brush your teeth. |
| Se rompe la pierna. | He breaks his leg. |
| Nos cortamos el pelo. | We cut our hair. |
| Se pintan las uñas. | They paint their nails. |

### Idiomatic Reflexive Expressions:

| Expression | Meaning |
|------------|---------|
| darse cuenta (de) | to realize |
| darse prisa | to hurry |
| hacerse daño | to hurt oneself |
| ponerse de acuerdo | to agree/come to agreement |
| llevarse bien/mal | to get along well/badly |
| meterse en | to get into (trouble, etc.) |
| quedarse | to stay/remain |
| irse | to leave/go away |
| morirse de | to be dying of (figurative) |
| volverse loco | to go crazy |
| hacerse + profession | to become |

### Examples in Context:
- ¡**Date prisa**! Vamos a llegar tarde.
- **Me di cuenta de** que olvidé mi tarea.
- **Se lleva bien** con todos.
- **Se quedó** en casa.
- ¡**Me muero de** hambre! (I'm starving!)
- **Se volvió** famoso. (He became famous.)
          `,
          vocabulary: [
            { spanish: "por lo general", english: "generally", example: "Por lo general, me levanto temprano." },
            { spanish: "en general", english: "in general", example: "En general, todo salió bien." },
            { spanish: "normalmente", english: "normally", example: "Normalmente estudio por la tarde." },
            { spanish: "habitualmente", english: "habitually", example: "Habitualmente como fruta." },
            { spanish: "por regla general", english: "as a general rule", example: "Por regla general, no como dulces." },
            { spanish: "típicamente", english: "typically", example: "Típicamente, dura una hora." },
            { spanish: "percatarse de", english: "to notice/realize", example: "Me percaté de su error." },
            { spanish: "enterarse de", english: "to find out", example: "Me enteré de la noticia." },
            { spanish: "acordarse de", english: "to remember", example: "No me acuerdo de su nombre." },
            { spanish: "olvidarse de", english: "to forget", example: "Se olvidó de llamarme." },
            { spanish: "arrepentirse de", english: "to regret", example: "Se arrepiente de su decisión." },
            { spanish: "avergonzarse de", english: "to be ashamed of", example: "No te avergüences de tus errores." },
            { spanish: "la costumbre", english: "habit/custom", example: "Tengo la costumbre de leer." },
            { spanish: "el hábito", english: "habit", example: "Es un buen hábito." },
            { spanish: "la rutina", english: "routine", example: "Mi rutina es muy simple." },
            { spanish: "la práctica", english: "practice", example: "Con la práctica, mejoras." },
            { spanish: "frecuente", english: "frequent", example: "Es un problema frecuente." },
            { spanish: "esporádico", english: "sporadic", example: "Sus visitas son esporádicas." },
            { spanish: "cotidiano", english: "daily/everyday", example: "Es parte de la vida cotidiana." },
            { spanish: "excepcional", english: "exceptional", example: "Fue una situación excepcional." }
          ],
          practicePrompt: "Let's practice reflexive verbs with body parts and idiomatic expressions! I'll create scenarios for daily care routines and common expressions.",
          writtenExercise: "Describe your personal care routine and common realizations/experiences. Use reflexive verbs with body parts (lavarse la cara, etc.) and idiomatic expressions (darse cuenta de, darse prisa, etc.). Include 'por lo general', 'normalmente', and vocabulary about habits and routines."
        }
      ]
    },
    {
      id: 10,
      title: "El Pretérito",
      titleEn: "The Preterite Tense",
      days: [
        {
          day: 1,
          focus: "Regular Preterite (-AR verbs)",
          grammar: `
## El Pretérito - Verbos -AR (Preterite - Past Tense)

The preterite is used for completed actions in the past - things that happened and ended.

### Regular -AR Verb Endings in Preterite:

| Pronoun | Ending | HABLAR |
|---------|--------|--------|
| yo | -é | hablé |
| tú | -aste | hablaste |
| él/ella/Ud. | -ó | habló |
| nosotros | -amos | hablamos* |
| ustedes | -aron | hablaron |
| ellos/ellas | -aron | hablaron |

*Note: The nosotros form is the same as present tense! Context tells you which.

### Examples:
- Ayer **hablé** con mi abuela. (Yesterday I spoke with my grandmother.)
- ¿**Estudiaste** para el examen? (Did you study for the exam?)
- Ella **llegó** tarde. (She arrived late.)
- **Compramos** comida. (We bought food.)
- Ellos **terminaron** la tarea. (They finished the homework.)

### Time Expressions Used with Preterite:

| Spanish | English |
|---------|---------|
| ayer | yesterday |
| anoche | last night |
| la semana pasada | last week |
| el mes/año pasado | last month/year |
| hace dos días | two days ago |
| el otro día | the other day |
| una vez | once |
| de repente | suddenly |

### Spelling Changes in -AR Verbs (yo form only):
- **-car** → **-qué**: buscar → bus**qué**
- **-gar** → **-gué**: llegar → lle**gué**
- **-zar** → **-cé**: empezar → empe**cé**
          `,
          vocabulary: [
            { spanish: "anteriormente", english: "previously", example: "Anteriormente, vivía en otra ciudad." },
            { spanish: "previamente", english: "previously", example: "Previamente había investigado." },
            { spanish: "posteriormente", english: "subsequently", example: "Posteriormente, cambió de opinión." },
            { spanish: "ulteriormente", english: "subsequently/later", example: "Ulteriormente se demostró la verdad." },
            { spanish: "en aquel entonces", english: "at that time/back then", example: "En aquel entonces, todo era diferente." },
            { spanish: "en aquella época", english: "in that era/at that time", example: "En aquella época, no había internet." },
            { spanish: "acontecer", english: "to happen/occur", example: "¿Qué aconteció después?" },
            { spanish: "suceder", english: "to happen", example: "¿Qué sucedió anoche?" },
            { spanish: "ocurrir", english: "to occur", example: "Ocurrió algo inesperado." },
            { spanish: "transcurrir", english: "to pass (time)/elapse", example: "Transcurrieron varios años." },
            { spanish: "desencadenar", english: "to trigger/unleash", example: "Eso desencadenó una serie de eventos." },
            { spanish: "provocar", english: "to provoke/cause", example: "Provocó una gran reacción." },
            { spanish: "el acontecimiento", english: "event/happening", example: "Fue un acontecimiento histórico." },
            { spanish: "el suceso", english: "event/incident", example: "El suceso causó conmoción." },
            { spanish: "el hecho", english: "fact/event", example: "El hecho es que sucedió." },
            { spanish: "la circunstancia", english: "circumstance", example: "Dadas las circunstancias, actuó bien." },
            { spanish: "repentino", english: "sudden", example: "Fue un cambio repentino." },
            { spanish: "inesperado", english: "unexpected", example: "Fue completamente inesperado." },
            { spanish: "imprevisto", english: "unforeseen", example: "Surgió un problema imprevisto." },
            { spanish: "previsible", english: "predictable", example: "Era un resultado previsible." }
          ],
          practicePrompt: "Let's practice the preterite with -AR verbs! I'll ask about what you did yesterday, last week, and in the past.",
          writtenExercise: "Write about something that happened to you last week or last month. Use at least 10 preterite -AR verbs. Include time expressions and phrases like 'anteriormente', 'en aquel entonces', and vocabulary about events and circumstances."
        },
        {
          day: 2,
          focus: "Regular Preterite (-ER and -IR verbs)",
          grammar: `
## El Pretérito - Verbos -ER/-IR

Good news: -ER and -IR verbs share the SAME preterite endings!

### Regular -ER/-IR Verb Endings in Preterite:

| Pronoun | Ending | COMER | VIVIR |
|---------|--------|-------|-------|
| yo | -í | comí | viví |
| tú | -iste | comiste | viviste |
| él/ella/Ud. | -ió | comió | vivió |
| nosotros | -imos | comimos | vivimos* |
| ustedes | -ieron | comieron | vivieron |
| ellos/ellas | -ieron | comieron | vivieron |

*Note: -IR nosotros form is same as present! Context tells you which.

### Examples:
- **Comí** tacos anoche. (I ate tacos last night.)
- ¿**Escribiste** el ensayo? (Did you write the essay?)
- Ella **aprendió** mucho. (She learned a lot.)
- **Salimos** temprano. (We left early.)
- Ellos **recibieron** un premio. (They received a prize.)

### -AR vs -ER/-IR Preterite Comparison:

| | -AR | -ER/-IR |
|---|---|---|
| yo | -é | -í |
| tú | -aste | -iste |
| él | -ó | -ió |
| nosotros | -amos | -imos |
| ellos | -aron | -ieron |

### Notice the Pattern:
- -AR uses "a" vowels: -aste, -amos, -aron
- -ER/-IR use "i" vowels: -iste, -imos, -ieron
- Yo and él forms have accents: -é/-ó (AR) and -í/-ió (ER/IR)

### Verbs with Spelling Changes:
- leer: yo leí, él le**yó**, ellos le**yeron** (i→y between vowels)
- oír: yo oí, él o**yó**, ellos o**yeron**
- creer: yo creí, él cre**yó**, ellos cre**yeron**
          `,
          vocabulary: [
            { spanish: "al instante", english: "instantly", example: "Al instante supe la respuesta." },
            { spanish: "de inmediato", english: "immediately", example: "Reaccioné de inmediato." },
            { spanish: "en el acto", english: "on the spot", example: "Lo resolvió en el acto." },
            { spanish: "acto seguido", english: "immediately after", example: "Acto seguido, salió de la habitación." },
            { spanish: "a continuación", english: "next/following", example: "A continuación, explicaré el proceso." },
            { spanish: "seguidamente", english: "immediately after", example: "Seguidamente, presentó su informe." },
            { spanish: "experimentar", english: "to experience", example: "Experimenté muchas emociones." },
            { spanish: "vivenciar", english: "to experience (live through)", example: "Vivencié momentos inolvidables." },
            { spanish: "atravesar", english: "to go through", example: "Atravesamos tiempos difíciles." },
            { spanish: "enfrentar", english: "to face", example: "Enfrentamos varios desafíos." },
            { spanish: "superar", english: "to overcome", example: "Superamos todos los obstáculos." },
            { spanish: "sobrellevar", english: "to endure/cope with", example: "Supo sobrellevar la situación." },
            { spanish: "la vivencia", english: "experience (lived)", example: "Fue una vivencia única." },
            { spanish: "la experiencia", english: "experience", example: "Fue una gran experiencia." },
            { spanish: "el recuerdo", english: "memory", example: "Tengo buenos recuerdos." },
            { spanish: "la anécdota", english: "anecdote", example: "Te cuento una anécdota." },
            { spanish: "memorable", english: "memorable", example: "Fue un momento memorable." },
            { spanish: "inolvidable", english: "unforgettable", example: "Fue una experiencia inolvidable." },
            { spanish: "significativo", english: "significant", example: "Fue un evento significativo." },
            { spanish: "trascendental", english: "transcendental/momentous", example: "Fue un cambio trascendental." }
          ],
          practicePrompt: "Let's practice preterite with -ER and -IR verbs! I'll ask about what you ate, read, learned, and experienced recently.",
          writtenExercise: "Write about a memorable experience you had - a trip, event, or special day. Use preterite -ER and -IR verbs (comer, beber, ver, escribir, salir, recibir, etc.). Include 'de inmediato', 'a continuación', and vocabulary about experiences and memories."
        },
        {
          day: 3,
          focus: "Common Irregular Preterites",
          grammar: `
## Pretéritos Irregulares Comunes

Some very common verbs have irregular preterite forms. The good news: they share endings!

### Irregular Preterite Endings (no accents!):

| Pronoun | Ending |
|---------|--------|
| yo | -e |
| tú | -iste |
| él/ella/Ud. | -o |
| nosotros | -imos |
| ustedes | -ieron |
| ellos/ellas | -ieron |

### Key Irregular Verbs:

| Infinitive | Stem | Yo | Él |
|------------|------|----|----|
| tener | tuv- | tuve | tuvo |
| estar | estuv- | estuve | estuvo |
| poder | pud- | pude | pudo |
| poner | pus- | puse | puso |
| saber | sup- | supe | supo |
| hacer | hic-/hiz- | hice | hizo |
| venir | vin- | vine | vino |
| querer | quis- | quise | quiso |
| decir | dij- | dije | dijo |
| traer | traj- | traje | trajo |

### Completely Irregular: IR and SER (same forms!)

| Pronoun | IR/SER |
|---------|--------|
| yo | fui |
| tú | fuiste |
| él/ella/Ud. | fue |
| nosotros | fuimos |
| ustedes | fueron |
| ellos/ellas | fueron |

Context tells you if it's "went" or "was":
- **Fui** al cine. (I went to the movies.)
- **Fue** un buen día. (It was a good day.)

### DAR (irregular but uses -ER/-IR endings):
di, diste, dio, dimos, dieron
          `,
          vocabulary: [
            { spanish: "en consecuencia", english: "consequently", example: "En consecuencia, tomamos otra decisión." },
            { spanish: "como resultado", english: "as a result", example: "Como resultado, mejoró todo." },
            { spanish: "por consiguiente", english: "therefore", example: "Por consiguiente, debemos actuar." },
            { spanish: "a causa de", english: "because of", example: "A causa de la lluvia, no fuimos." },
            { spanish: "debido a", english: "due to", example: "Debido a su esfuerzo, lo logró." },
            { spanish: "gracias a", english: "thanks to", example: "Gracias a ti, todo salió bien." },
            { spanish: "constatar", english: "to verify/confirm", example: "Pude constatar la información." },
            { spanish: "comprobar", english: "to verify/prove", example: "Comprobamos los datos." },
            { spanish: "verificar", english: "to verify", example: "Hay que verificar los hechos." },
            { spanish: "confirmar", english: "to confirm", example: "Confirmé la reservación." },
            { spanish: "descubrir", english: "to discover", example: "Descubrí algo interesante." },
            { spanish: "revelar", english: "to reveal", example: "La investigación reveló la verdad." },
            { spanish: "la causa", english: "cause", example: "¿Cuál fue la causa?" },
            { spanish: "el motivo", english: "motive/reason", example: "No sé el motivo de su decisión." },
            { spanish: "el origen", english: "origin", example: "El origen del problema es claro." },
            { spanish: "la raíz", english: "root", example: "Hay que ir a la raíz del problema." },
            { spanish: "determinante", english: "determining/decisive", example: "Fue un factor determinante." },
            { spanish: "decisivo", english: "decisive", example: "Fue un momento decisivo." },
            { spanish: "crucial", english: "crucial", example: "Era un punto crucial." },
            { spanish: "fundamental", english: "fundamental", example: "Fue fundamental para el éxito." }
          ],
          practicePrompt: "Let's practice irregular preterite verbs! I'll ask about what you had, did, went, said, and could do in the past.",
          writtenExercise: "Write about an important decision you made or something significant that happened. Use irregular preterites: tuve, estuve, hice, fui, dije, pude, supe, vine, quise. Include cause-effect phrases like 'debido a', 'en consecuencia', and vocabulary about causes and decisive moments."
        }
      ]
    },
    {
      id: 11,
      title: "El Imperfecto",
      titleEn: "The Imperfect Tense",
      days: [
        {
          day: 1,
          focus: "Regular Imperfect Forms",
          grammar: `
## El Imperfecto (The Imperfect Tense)

The imperfect describes ongoing, habitual, or background actions in the past.

### Regular -AR Verb Endings:

| Pronoun | Ending | HABLAR |
|---------|--------|--------|
| yo | -aba | hablaba |
| tú | -abas | hablabas |
| él/ella/Ud. | -aba | hablaba |
| nosotros | -ábamos | hablábamos |
| ustedes | -aban | hablaban |
| ellos/ellas | -aban | hablaban |

### Regular -ER/-IR Verb Endings:

| Pronoun | Ending | COMER / VIVIR |
|---------|--------|---------------|
| yo | -ía | comía / vivía |
| tú | -ías | comías / vivías |
| él/ella/Ud. | -ía | comía / vivía |
| nosotros | -íamos | comíamos / vivíamos |
| ustedes | -ían | comían / vivían |
| ellos/ellas | -ían | comían / vivían |

### When to Use the Imperfect:

**1. Habitual actions (used to):**
- Cuando era niña, **jugaba** mucho. (When I was a girl, I used to play a lot.)

**2. Descriptions in the past:**
- La casa **era** grande y **tenía** un jardín.

**3. Age, time, weather in the past:**
- **Tenía** doce años. / **Eran** las tres. / **Hacía** frío.

**4. Background/setting:**
- **Llovía** cuando salí.

**5. Ongoing past actions:**
- **Estudiaba** cuando llamaste.
          `,
          vocabulary: [
            { spanish: "en aquellos tiempos", english: "in those times", example: "En aquellos tiempos, todo era diferente." },
            { spanish: "antiguamente", english: "formerly/in the old days", example: "Antiguamente, no había internet." },
            { spanish: "en el pasado", english: "in the past", example: "En el pasado, vivíamos de otra manera." },
            { spanish: "hace mucho tiempo", english: "a long time ago", example: "Hace mucho tiempo, era más fácil." },
            { spanish: "cuando era niño/a", english: "when I was a child", example: "Cuando era niña, jugaba afuera." },
            { spanish: "en mi infancia", english: "in my childhood", example: "En mi infancia, todo parecía mágico." },
            { spanish: "solía", english: "used to", example: "Solía caminar a la escuela." },
            { spanish: "acostumbraba", english: "was accustomed to", example: "Acostumbraba leer antes de dormir." },
            { spanish: "solíamos", english: "we used to", example: "Solíamos visitar a los abuelos." },
            { spanish: "recordar", english: "to remember", example: "Recuerdo cuando era pequeño." },
            { spanish: "evocar", english: "to evoke", example: "Esa canción evoca recuerdos." },
            { spanish: "rememorar", english: "to recall/reminisce", example: "Me gusta rememorar esos días." },
            { spanish: "la infancia", english: "childhood", example: "Tuve una infancia feliz." },
            { spanish: "la niñez", english: "childhood", example: "En mi niñez, todo era simple." },
            { spanish: "la juventud", english: "youth", example: "En su juventud, era atleta." },
            { spanish: "la época", english: "era/time period", example: "Fue una época de cambios." },
            { spanish: "nostálgico", english: "nostalgic", example: "Me pongo nostálgico." },
            { spanish: "añorado", english: "longed for/missed", example: "Son tiempos añorados." },
            { spanish: "memorable", english: "memorable", example: "Fueron años memorables." },
            { spanish: "entrañable", english: "dear/endearing", example: "Son recuerdos entrañables." }
          ],
          practicePrompt: "Let's practice the imperfect! I'll ask about what you used to do as a child, what things were like before, and habitual past actions.",
          writtenExercise: "Write about your childhood - what did you used to do? What was your life like? Describe your house, your school, your habits. Use imperfect tense throughout. Include 'en aquellos tiempos', 'cuando era niño/a', and vocabulary about memories and childhood."
        },
        {
          day: 2,
          focus: "Irregular Imperfect Verbs",
          grammar: `
## Imperfecto Irregular

Great news! Only THREE verbs are irregular in the imperfect!

### IR (to go):

| Pronoun | IR |
|---------|-----|
| yo | iba |
| tú | ibas |
| él/ella/Ud. | iba |
| nosotros | íbamos |
| ustedes | iban |
| ellos/ellas | iban |

### SER (to be):

| Pronoun | SER |
|---------|-----|
| yo | era |
| tú | eras |
| él/ella/Ud. | era |
| nosotros | éramos |
| ustedes | eran |
| ellos/ellas | eran |

### VER (to see):

| Pronoun | VER |
|---------|-----|
| yo | veía |
| tú | veías |
| él/ella/Ud. | veía |
| nosotros | veíamos |
| ustedes | veían |
| ellos/ellas | veían |

### Examples in Context:

**IR:** Todos los veranos **íbamos** a la playa.
(Every summer we used to go to the beach.)

**SER:** Mi abuela **era** muy cariñosa.
(My grandmother was very loving.)

**VER:** De niño, **veía** muchas caricaturas.
(As a child, I used to watch a lot of cartoons.)

### Remember: These are the ONLY irregular imperfects!
Every other verb follows the regular patterns you learned.
          `,
          vocabulary: [
            { spanish: "a menudo", english: "often", example: "A menudo visitábamos a los tíos." },
            { spanish: "con frecuencia", english: "frequently", example: "Con frecuencia íbamos al parque." },
            { spanish: "de vez en cuando", english: "from time to time", example: "De vez en cuando veíamos películas." },
            { spanish: "rara vez", english: "rarely", example: "Rara vez comíamos fuera." },
            { spanish: "cada vez que", english: "every time that", example: "Cada vez que iba, me divertía." },
            { spanish: "siempre que", english: "whenever", example: "Siempre que podía, leía." },
            { spanish: "percibir", english: "to perceive", example: "Percibía que algo cambiaba." },
            { spanish: "apreciar", english: "to appreciate/notice", example: "Apreciaba los pequeños detalles." },
            { spanish: "notar", english: "to notice", example: "Notaba diferencias cada año." },
            { spanish: "observar", english: "to observe", example: "Observaba a los animales." },
            { spanish: "contemplar", english: "to contemplate", example: "Contemplaba el atardecer." },
            { spanish: "presenciar", english: "to witness", example: "Presencié momentos únicos." },
            { spanish: "la perspectiva", english: "perspective", example: "Mi perspectiva era diferente." },
            { spanish: "el punto de vista", english: "point of view", example: "Desde mi punto de vista, era mejor." },
            { spanish: "la percepción", english: "perception", example: "Mi percepción cambió con el tiempo." },
            { spanish: "la visión", english: "vision/view", example: "Tenía una visión idealizada." },
            { spanish: "habitual", english: "habitual", example: "Era mi rutina habitual." },
            { spanish: "cotidiano", english: "daily/everyday", example: "Era parte de la vida cotidiana." },
            { spanish: "periódico", english: "periodic/regular", example: "Hacíamos visitas periódicas." },
            { spanish: "constante", english: "constant", example: "Era una presencia constante." }
          ],
          practicePrompt: "Let's practice the irregular imperfects IR, SER, and VER! I'll ask about where you used to go, what things and people were like, and what you used to see/watch.",
          writtenExercise: "Write about your past routines and perceptions. Where did you used to go (ir)? What were people and places like (ser)? What did you used to watch or see (ver)? Use frequency words like 'a menudo', 'con frecuencia', and vocabulary about habits and perspectives."
        },
        {
          day: 3,
          focus: "Imperfect in Descriptions and Stories",
          grammar: `
## El Imperfecto en Descripciones y Narrativas

The imperfect is essential for setting scenes and describing background in stories.

### Setting the Scene:

**Time:** *Eran* las ocho de la noche.
**Weather:** *Hacía* mucho frío y *nevaba*.
**Place:** La casa *era* vieja y *estaba* en una colina.
**People:** Mi abuela *tenía* el pelo blanco y *usaba* lentes.

### Physical and Emotional States:

- *Estaba* cansado/nervioso/feliz.
- *Tenía* hambre/sueño/miedo.
- *Se sentía* triste/emocionado.

### Ongoing Actions (Background):

When something else happened (preterite), use imperfect for what WAS happening:
- **Estudiaba** (imperfect) cuando **sonó** (preterite) el teléfono.
- **Dormía** cuando **llegó** mi papá.
- **Caminábamos** y **empezó** a llover.

### Describing People, Places, Things:

**Appearance:**
- La ciudad *era* hermosa.
- El edificio *tenía* muchas ventanas.
- Ella *llevaba* un vestido azul.

**Personality/Character:**
- Mi maestro *era* muy paciente.
- Los vecinos *parecían* amables.

### Key Verbs Often in Imperfect:
ser, estar, tener, haber (había), parecer, querer, saber, conocer, poder, creer
          `,
          vocabulary: [
            { spanish: "mientras tanto", english: "meanwhile", example: "Mientras tanto, todo seguía igual." },
            { spanish: "en aquel momento", english: "at that moment", example: "En aquel momento, no sabía qué hacer." },
            { spanish: "por aquel entonces", english: "around that time", example: "Por aquel entonces, vivíamos en el centro." },
            { spanish: "en ese tiempo", english: "at that time", example: "En ese tiempo, no existían celulares." },
            { spanish: "durante", english: "during", example: "Durante el verano, nadábamos mucho." },
            { spanish: "a lo largo de", english: "throughout", example: "A lo largo de mi infancia, fui feliz." },
            { spanish: "caracterizar", english: "to characterize", example: "Lo caracterizaba su generosidad." },
            { spanish: "distinguir", english: "to distinguish", example: "Lo distinguía su forma de hablar." },
            { spanish: "destacar", english: "to stand out", example: "Se destacaba por su inteligencia." },
            { spanish: "predominar", english: "to predominate", example: "Predominaba un ambiente tranquilo." },
            { spanish: "prevalecía", english: "prevailed", example: "Prevalecía la calma." },
            { spanish: "imperaba", english: "reigned/prevailed", example: "Imperaba el silencio." },
            { spanish: "el ambiente", english: "atmosphere/environment", example: "El ambiente era acogedor." },
            { spanish: "el entorno", english: "surroundings", example: "El entorno era muy verde." },
            { spanish: "el contexto", english: "context", example: "En ese contexto, era normal." },
            { spanish: "el escenario", english: "setting/scenario", example: "El escenario era perfecto." },
            { spanish: "característico", english: "characteristic", example: "Era característico de la época." },
            { spanish: "predominante", english: "predominant", example: "Era la actitud predominante." },
            { spanish: "típico", english: "typical", example: "Era típico de aquellos tiempos." },
            { spanish: "propio", english: "characteristic of/typical", example: "Era propio de su personalidad." }
          ],
          practicePrompt: "Let's practice using imperfect for descriptions and scene-setting! I'll ask you to describe places, people, and situations from the past.",
          writtenExercise: "Write the opening of a story set in your childhood. Describe the setting (time, weather, place), the people (appearance, personality), and what was happening. Use imperfect throughout. Include 'mientras tanto', 'en aquel momento', and vocabulary about atmosphere and context."
        }
      ]
    },
    {
      id: 12,
      title: "Pretérito vs. Imperfecto",
      titleEn: "Preterite vs. Imperfect",
      days: [
        {
          day: 1,
          focus: "Key Differences",
          grammar: `
## Pretérito vs. Imperfecto - Las Diferencias Clave

Both are past tenses, but they serve different purposes!

### PRETERITE: Completed Actions
- Single, completed events
- Actions with clear beginning/end
- Sequence of events
- Interrupting actions

### IMPERFECT: Ongoing/Background
- Habitual/repeated actions
- Background descriptions
- Ongoing actions (was doing)
- Time, weather, age, feelings

### Visual Metaphor:
- **Preterite** = Taking a PHOTO (captures a moment)
- **Imperfect** = Recording a VIDEO (captures ongoing action)

### Side-by-Side Examples:

| Preterite | Imperfect |
|-----------|-----------|
| Ayer **comí** pizza. (Yesterday I ate pizza - completed) | De niño **comía** pizza cada viernes. (As a child I used to eat pizza every Friday - habitual) |
| **Fui** al cine anoche. (I went to the movies last night - single event) | **Iba** al cine todos los sábados. (I used to go to the movies every Saturday - habitual) |
| **Llegó** a las tres. (She arrived at three - specific time) | **Eran** las tres. (It was three o'clock - telling time) |

### Key Time Expressions:

**Preterite triggers:**
ayer, anoche, la semana pasada, de repente, una vez, primero, luego, después, finalmente

**Imperfect triggers:**
siempre, nunca, a menudo, todos los días, generalmente, mientras, cuando era niño
          `,
          vocabulary: [
            { spanish: "de repente", english: "suddenly", example: "De repente, todo cambió." },
            { spanish: "de pronto", english: "suddenly", example: "De pronto, apareció un extraño." },
            { spanish: "súbitamente", english: "suddenly", example: "Súbitamente, se fue la luz." },
            { spanish: "inesperadamente", english: "unexpectedly", example: "Inesperadamente, ganó el premio." },
            { spanish: "por fin", english: "finally", example: "Por fin, llegó el momento." },
            { spanish: "finalmente", english: "finally", example: "Finalmente, todo terminó bien." },
            { spanish: "interrumpir", english: "to interrupt", example: "El ruido interrumpió mi concentración." },
            { spanish: "irrumpir", english: "to burst in", example: "Irrumpió en la habitación." },
            { spanish: "sobrevenir", english: "to occur suddenly", example: "Sobrevino un problema inesperado." },
            { spanish: "acaecer", english: "to happen/occur (formal)", example: "Acaeció un evento histórico." },
            { spanish: "transcurrir", english: "to elapse/pass", example: "Mientras transcurría la tarde..." },
            { spanish: "desenvolverse", english: "to unfold/develop", example: "Los eventos se desenvolvieron rápido." },
            { spanish: "la interrupción", english: "interruption", example: "La interrupción fue molesta." },
            { spanish: "el suceso", english: "event/incident", example: "El suceso marcó un antes y después." },
            { spanish: "el acontecimiento", english: "event/happening", example: "Fue un acontecimiento inesperado." },
            { spanish: "el transcurso", english: "course (of time)", example: "En el transcurso del día..." },
            { spanish: "abrupto", english: "abrupt", example: "Fue un cambio abrupto." },
            { spanish: "paulatino", english: "gradual", example: "Fue un proceso paulatino." },
            { spanish: "simultáneo", english: "simultaneous", example: "Fueron eventos simultáneos." },
            { spanish: "consecutivo", english: "consecutive", example: "Fueron tres días consecutivos." }
          ],
          practicePrompt: "Let's practice distinguishing preterite and imperfect! I'll give you scenarios and you decide which tense to use and why.",
          writtenExercise: "Write about a day that started normally but then something unexpected happened. Use imperfect for the background/routine and preterite for the sudden events. Use 'de repente', 'mientras', 'de pronto', and vocabulary about sudden vs. gradual events."
        },
        {
          day: 2,
          focus: "Combining Both Tenses",
          grammar: `
## Combinando Pretérito e Imperfecto

In narration, we constantly switch between both tenses!

### The Classic Pattern: Background + Action

**Imperfect** (what was happening) + **Preterite** (what happened)

- **Dormía** (impf) cuando **sonó** (pret) el teléfono.
  (I was sleeping when the phone rang.)

- **Caminaba** (impf) por el parque cuando **vi** (pret) a mi amigo.
  (I was walking through the park when I saw my friend.)

- **Hacía** (impf) sol y **estaba** (impf) tranquilo, pero de repente **empezó** (pret) a llover.

### Sequences of Completed Actions: Preterite + Preterite

- **Llegué**, **comí** y me **acosté**.
  (I arrived, ate, and went to bed.)

- **Abrió** la puerta, **entró** y **se sentó**.

### Ongoing Background: Imperfect + Imperfect

- Mientras yo **estudiaba**, mi hermano **veía** la tele.
- **Hacía** calor y todos **tenían** sed.

### Cause and Effect Pattern:

- Como **estaba** (impf) cansado, **me dormí** (pret) temprano.
  (Since I was tired, I fell asleep early.)

- **Tenía** (impf) hambre, así que **compré** (pret) un taco.
  (I was hungry, so I bought a taco.)
          `,
          vocabulary: [
            { spanish: "mientras", english: "while", example: "Mientras estudiaba, sonó el teléfono." },
            { spanish: "cuando", english: "when", example: "Cuando llegué, ya no estaban." },
            { spanish: "en cuanto", english: "as soon as", example: "En cuanto lo vi, lo reconocí." },
            { spanish: "tan pronto como", english: "as soon as", example: "Tan pronto como llegó, empezó a llover." },
            { spanish: "apenas", english: "barely/as soon as", example: "Apenas salí, empezó a llover." },
            { spanish: "al + infinitive", english: "upon (doing)", example: "Al verla, sonrió." },
            { spanish: "coincidir", english: "to coincide", example: "Los eventos coincidieron." },
            { spanish: "suceder", english: "to happen", example: "Todo sucedió muy rápido." },
            { spanish: "desarrollarse", english: "to develop/unfold", example: "La historia se desarrolló así." },
            { spanish: "desencadenarse", english: "to be triggered", example: "Se desencadenó una serie de eventos." },
            { spanish: "derivar en", english: "to result in", example: "Derivó en un gran cambio." },
            { spanish: "conducir a", english: "to lead to", example: "Eso condujo a problemas." },
            { spanish: "la secuencia", english: "sequence", example: "La secuencia de eventos fue clara." },
            { spanish: "el desarrollo", english: "development", example: "El desarrollo fue gradual." },
            { spanish: "el desenlace", english: "outcome/ending", example: "El desenlace fue inesperado." },
            { spanish: "el trasfondo", english: "background", example: "El trasfondo era complejo." },
            { spanish: "simultáneamente", english: "simultaneously", example: "Ocurrieron simultáneamente." },
            { spanish: "paralelamente", english: "in parallel", example: "Paralelamente, otros eventos sucedían." },
            { spanish: "posteriormente", english: "subsequently", example: "Posteriormente, todo cambió." },
            { spanish: "entretanto", english: "meanwhile", example: "Entretanto, yo esperaba." }
          ],
          practicePrompt: "Let's practice combining preterite and imperfect in narratives! I'll start stories and you continue them using both tenses correctly.",
          writtenExercise: "Write a short narrative (8-10 sentences) about an interesting or funny experience. Use imperfect for background (weather, feelings, ongoing actions) and preterite for main events. Use 'mientras', 'cuando', 'en cuanto', and vocabulary about sequences and developments."
        },
        {
          day: 3,
          focus: "Verbs with Different Meanings",
          grammar: `
## Verbos con Significados Diferentes en Pretérito vs. Imperfecto

Some verbs change meaning depending on which past tense you use!

### SABER

| Imperfect | Preterite |
|-----------|-----------|
| sabía = knew (had knowledge) | supe = found out |
| Yo **sabía** la respuesta. | Ayer **supe** la verdad. |
| (I knew the answer.) | (Yesterday I found out the truth.) |

### CONOCER

| Imperfect | Preterite |
|-----------|-----------|
| conocía = knew (was familiar with) | conocí = met (for first time) |
| Yo **conocía** a Juan. | **Conocí** a Juan ayer. |
| (I knew Juan.) | (I met Juan yesterday.) |

### QUERER

| Imperfect | Preterite |
|-----------|-----------|
| quería = wanted | quise = tried to |
| **Quería** ir al cine. | **Quise** abrir la puerta. |
| (I wanted to go.) | (I tried to open the door.) |
| | no quise = refused |
| | **No quise** hacerlo. (I refused.) |

### PODER

| Imperfect | Preterite |
|-----------|-----------|
| podía = was able to (general) | pude = managed to |
| **Podía** nadar bien. | Por fin **pude** terminar. |
| (I could swim well.) | (I finally managed to finish.) |
| | no pude = failed to |

### TENER

| Imperfect | Preterite |
|-----------|-----------|
| tenía = had | tuve = got/received |
| **Tenía** dos perros. | **Tuve** una idea. |
| (I had two dogs.) | (I got an idea.) |
          `,
          vocabulary: [
            { spanish: "enterarse de", english: "to find out about", example: "Me enteré de la noticia ayer." },
            { spanish: "descubrir", english: "to discover", example: "Descubrí algo interesante." },
            { spanish: "averiguar", english: "to find out/investigate", example: "Averigüé la verdad." },
            { spanish: "reconocer", english: "to recognize", example: "Lo reconocí inmediatamente." },
            { spanish: "lograr", english: "to manage/achieve", example: "Logré terminar a tiempo." },
            { spanish: "conseguir", english: "to manage/obtain", example: "Conseguí los boletos." },
            { spanish: "intentar", english: "to try/attempt", example: "Intenté llamarte." },
            { spanish: "procurar", english: "to try/endeavor", example: "Procuré ser puntual." },
            { spanish: "negarse a", english: "to refuse to", example: "Se negó a ayudar." },
            { spanish: "rechazar", english: "to reject", example: "Rechazó la oferta." },
            { spanish: "fracasar", english: "to fail", example: "Fracasé en el intento." },
            { spanish: "tener éxito", english: "to succeed", example: "Tuve éxito en el proyecto." },
            { spanish: "el descubrimiento", english: "discovery", example: "Fue un gran descubrimiento." },
            { spanish: "el logro", english: "achievement", example: "Fue un logro importante." },
            { spanish: "el intento", english: "attempt", example: "El primer intento falló." },
            { spanish: "el fracaso", english: "failure", example: "El fracaso fue temporal." },
            { spanish: "exitoso", english: "successful", example: "El proyecto fue exitoso." },
            { spanish: "fallido", english: "failed", example: "Fue un intento fallido." },
            { spanish: "inesperado", english: "unexpected", example: "El resultado fue inesperado." },
            { spanish: "previsto", english: "expected/planned", example: "Todo salió como estaba previsto." }
          ],
          practicePrompt: "Let's practice verbs that change meaning between preterite and imperfect! I'll create scenarios and you choose the right form based on the intended meaning.",
          writtenExercise: "Write about learning or discovering something new. Use saber/conocer/poder/querer in both tenses to show the contrast: what you knew vs. what you found out, who you knew vs. who you met, what you could do vs. what you managed to do. Include 'enterarse de', 'lograr', and vocabulary about discoveries and achievements."
        }
      ]
    },
    {
      id: 13,
      title: "El Futuro",
      titleEn: "The Future Tense",
      days: [
        {
          day: 1,
          focus: "Regular Future Forms",
          grammar: `
## El Futuro Simple (Simple Future Tense)

The future tense expresses what WILL happen.

### Formation: Infinitive + Endings

Unlike other tenses, add endings to the WHOLE infinitive!

### Future Endings (same for ALL verbs):

| Pronoun | Ending | HABLAR | COMER | VIVIR |
|---------|--------|--------|-------|-------|
| yo | -é | hablaré | comeré | viviré |
| tú | -ás | hablarás | comerás | vivirás |
| él/ella | -á | hablará | comerá | vivirá |
| nosotros | -emos | hablaremos | comeremos | viviremos |
| ustedes | -án | hablarán | comerán | vivirán |
| ellos | -án | hablarán | comerán | vivirán |

### Examples:
- Mañana **estudiaré** para el examen.
- ¿Qué **comerás** esta noche?
- El año que viene **viviremos** en otra ciudad.
- Ellos **llegarán** a las tres.

### Uses of the Future:

**1. Future actions:**
- El próximo año **viajaré** a España.

**2. Predictions:**
- Creo que **lloverá** mañana.

**3. Promises:**
- Te **llamaré** más tarde, lo prometo.

**4. Probability/conjecture (present):**
- ¿Dónde está Juan? — No sé, **estará** en su cuarto.
  (He's probably in his room.)

### Future Time Expressions:
mañana, pasado mañana, la próxima semana, el próximo año, dentro de dos días, pronto, algún día
          `,
          vocabulary: [
            { spanish: "próximamente", english: "soon/shortly", example: "Próximamente anunciarán los resultados." },
            { spanish: "en el futuro", english: "in the future", example: "En el futuro, todo será diferente." },
            { spanish: "a largo plazo", english: "in the long term", example: "A largo plazo, será beneficioso." },
            { spanish: "eventualmente", english: "possibly (NOT eventually!)", example: "Eventualmente podría pasar." },
            { spanish: "tarde o temprano", english: "sooner or later", example: "Tarde o temprano, lo sabrás." },
            { spanish: "algún día", english: "someday", example: "Algún día viajaré por el mundo." },
            { spanish: "predecir", english: "to predict", example: "Es difícil predecir el futuro." },
            { spanish: "prever", english: "to foresee", example: "No podía prever lo que pasaría." },
            { spanish: "anticipar", english: "to anticipate", example: "Anticipamos grandes cambios." },
            { spanish: "proyectar", english: "to project", example: "Proyectamos un crecimiento del 10%." },
            { spanish: "estimar", english: "to estimate", example: "Estimamos que tomará dos semanas." },
            { spanish: "pronosticar", english: "to forecast", example: "Pronostican lluvia para mañana." },
            { spanish: "la predicción", english: "prediction", example: "La predicción resultó correcta." },
            { spanish: "el pronóstico", english: "forecast", example: "El pronóstico es favorable." },
            { spanish: "la proyección", english: "projection", example: "Las proyecciones son optimistas." },
            { spanish: "la expectativa", english: "expectation", example: "Las expectativas son altas." },
            { spanish: "probable", english: "probable", example: "Es probable que llueva." },
            { spanish: "improbable", english: "improbable", example: "Es improbable que falle." },
            { spanish: "inminente", english: "imminent", example: "El cambio es inminente." },
            { spanish: "venidero", english: "coming/forthcoming", example: "En los años venideros..." }
          ],
          practicePrompt: "Let's practice the future tense! I'll ask about your plans, predictions, and what you think will happen.",
          writtenExercise: "Write about your plans and predictions for the next year. What will you do? What do you think will happen in your school, family, or the world? Use future tense throughout. Include 'próximamente', 'a largo plazo', and vocabulary about predictions and expectations."
        },
        {
          day: 2,
          focus: "Irregular Future Stems",
          grammar: `
## Futuro Irregular

Some common verbs have irregular STEMS in the future, but use the SAME endings!

### Irregular Future Stems:

| Infinitive | Stem | Example (yo) |
|------------|------|--------------|
| tener | tendr- | tendré |
| venir | vendr- | vendré |
| poner | pondr- | pondré |
| salir | saldr- | saldré |
| poder | podr- | podré |
| saber | sabr- | sabré |
| querer | querr- | querré |
| hacer | har- | haré |
| decir | dir- | diré |
| haber | habr- | habrá |

### Patterns to Notice:

**Drop the "e" or "i" and add "d":**
- tener → tendr- (tener → tendr)
- venir → vendr-
- poner → pondr-
- salir → saldr-

**Drop the "e" or "i":**
- poder → podr-
- saber → sabr-
- querer → querr-

**Completely different:**
- hacer → har-
- decir → dir-

### Examples in Context:
- ¿Cuándo **vendrás** a visitarme?
- No **podré** ir a la fiesta.
- ¿Qué **harás** este fin de semana?
- Te lo **diré** mañana.
- **Habrá** una reunión el lunes.
- **Saldremos** a las ocho.
          `,
          vocabulary: [
            { spanish: "sin duda", english: "without a doubt", example: "Sin duda, lo logrará." },
            { spanish: "seguramente", english: "surely/probably", example: "Seguramente vendrá mañana." },
            { spanish: "probablemente", english: "probably", example: "Probablemente lloverá." },
            { spanish: "posiblemente", english: "possibly", example: "Posiblemente cambie de planes." },
            { spanish: "quizás/quizá", english: "perhaps", example: "Quizás tengamos suerte." },
            { spanish: "tal vez", english: "maybe", example: "Tal vez podamos ir juntos." },
            { spanish: "disponer de", english: "to have available", example: "Dispondremos de más recursos." },
            { spanish: "contar con", english: "to count on", example: "Contaremos con tu apoyo." },
            { spanish: "depender de", english: "to depend on", example: "Dependerá de las circunstancias." },
            { spanish: "consistir en", english: "to consist of", example: "El proyecto consistirá en..." },
            { spanish: "carecer de", english: "to lack", example: "No careceremos de nada." },
            { spanish: "prescindir de", english: "to do without", example: "Podremos prescindir de eso." },
            { spanish: "la certeza", english: "certainty", example: "No hay certeza de que pase." },
            { spanish: "la incertidumbre", english: "uncertainty", example: "Hay mucha incertidumbre." },
            { spanish: "la posibilidad", english: "possibility", example: "Existe la posibilidad." },
            { spanish: "la probabilidad", english: "probability", example: "La probabilidad es alta." },
            { spanish: "inevitable", english: "inevitable", example: "El cambio es inevitable." },
            { spanish: "incierto", english: "uncertain", example: "El resultado es incierto." },
            { spanish: "previsible", english: "foreseeable", example: "Era un resultado previsible." },
            { spanish: "imprevisible", english: "unforeseeable", example: "Las consecuencias son imprevisibles." }
          ],
          practicePrompt: "Let's practice irregular future verbs! I'll ask what you'll have, be able to do, want, say, and make happen in the future.",
          writtenExercise: "Write about what you and others will be able to do (poder), will have (tener), will make/do (hacer), and will say (decir) in the future. Discuss certainties and uncertainties. Use 'sin duda', 'probablemente', 'tal vez', and vocabulary about certainty and possibility."
        },
        {
          day: 3,
          focus: "Future of Probability",
          grammar: `
## El Futuro de Probabilidad

The future tense can express probability or conjecture about the PRESENT!

### Present Probability with Future Tense:

When wondering or guessing about something happening NOW:

- ¿Qué hora **será**? (I wonder what time it is.)
- **Serán** las tres. (It's probably three o'clock.)

- ¿Dónde **estará** María? (Where could María be?)
- **Estará** en casa. (She's probably at home.)

### More Examples:

**Making guesses:**
- ¿Quién **será** ese señor? (Who could that man be?)
- **Tendrá** unos cuarenta años. (He's probably about 40.)

**Wondering aloud:**
- ¿Qué **querrá** decir esto? (What could this mean?)
- ¿Por qué no **contestará** el teléfono? (Why isn't he answering?)

**Suppositions:**
- Ya **sabrás** la noticia. (You probably already know the news.)
- **Habrá** mucho tráfico a esta hora. (There's probably a lot of traffic right now.)

### Compare:

| Statement | Probability |
|-----------|-------------|
| Es la una. (It's one o'clock.) | **Será** la una. (It's probably one.) |
| Está enfermo. (He's sick.) | **Estará** enfermo. (He's probably sick.) |
| Tiene hambre. (She's hungry.) | **Tendrá** hambre. (She probably hungry.) |
| Hay muchas personas. (There are many people.) | **Habrá** muchas personas. (There are probably many people.) |

### Common Phrases:
- ¿Qué será? (I wonder what it is...)
- ¿Quién será? (I wonder who it is...)
- Será que... (It must be that...)
          `,
          vocabulary: [
            { spanish: "suponer", english: "to suppose", example: "Supongo que tendrá razón." },
            { spanish: "imaginar", english: "to imagine", example: "Me imagino que estará ocupado." },
            { spanish: "figurarse", english: "to figure/imagine", example: "Me figuro que no vendrá." },
            { spanish: "conjeturar", english: "to conjecture", example: "Solo puedo conjeturar." },
            { spanish: "especular", english: "to speculate", example: "No quiero especular." },
            { spanish: "presumir", english: "to presume", example: "Presumo que es cierto." },
            { spanish: "sospechar", english: "to suspect", example: "Sospecho que miente." },
            { spanish: "dudar", english: "to doubt", example: "Dudo que venga." },
            { spanish: "cuestionar", english: "to question", example: "Cuestiono su versión." },
            { spanish: "preguntarse", english: "to wonder", example: "Me pregunto qué pasará." },
            { spanish: "plantearse", english: "to consider/wonder", example: "Me planteo si será verdad." },
            { spanish: "cuestionarse", english: "to question oneself", example: "Me cuestiono si hice bien." },
            { spanish: "la suposición", english: "supposition", example: "Es solo una suposición." },
            { spanish: "la conjetura", english: "conjecture", example: "Eso es pura conjetura." },
            { spanish: "la especulación", english: "speculation", example: "Hay mucha especulación." },
            { spanish: "la duda", english: "doubt", example: "Tengo mis dudas." },
            { spanish: "hipotético", english: "hypothetical", example: "Es un caso hipotético." },
            { spanish: "supuesto", english: "supposed/alleged", example: "El supuesto culpable..." },
            { spanish: "presunto", english: "presumed", example: "El presunto autor..." },
            { spanish: "aparente", english: "apparent", example: "A pesar de su aparente calma..." }
          ],
          practicePrompt: "Let's practice the future of probability! I'll describe situations and you make guesses or suppositions using the future tense.",
          writtenExercise: "Write a mystery scenario where you speculate about what's happening. Someone isn't answering their phone, a door is locked, there are strange noises - what could be happening? Use future tense to express probability. Include 'suponer', 'preguntarse', and vocabulary about speculation and doubt."
        }
      ]
    },
    {
      id: 14,
      title: "El Condicional",
      titleEn: "The Conditional Tense",
      days: [
        {
          day: 1,
          focus: "Regular Conditional Forms",
          grammar: `
## El Condicional (The Conditional Tense)

The conditional expresses what WOULD happen.

### Formation: Infinitive + Imperfect -ER/-IR Endings

| Pronoun | Ending | HABLAR | COMER | VIVIR |
|---------|--------|--------|-------|-------|
| yo | -ía | hablaría | comería | viviría |
| tú | -ías | hablarías | comerías | vivirías |
| él/ella | -ía | hablaría | comería | viviría |
| nosotros | -íamos | hablaríamos | comeríamos | viviríamos |
| ustedes | -ían | hablarían | comerían | vivirían |
| ellos | -ían | hablarían | comerían | vivirían |

### Notice: Same endings as imperfect -ER/-IR verbs, added to infinitive!

### Uses of the Conditional:

**1. What would happen (hypothetical):**
- Yo **viajaría** más si tuviera dinero.
  (I would travel more if I had money.)

**2. Polite requests:**
- ¿**Podrías** ayudarme? (Could you help me?)
- ¿**Te importaría** cerrar la ventana? (Would you mind closing the window?)

**3. Advice (with deber/poder):**
- **Deberías** estudiar más. (You should study more.)
- **Podrías** intentarlo de nuevo. (You could try again.)

**4. Desires:**
- Me **gustaría** conocer España. (I would like to visit Spain.)
- **Preferiría** quedarme en casa. (I would prefer to stay home.)

**5. Probability in the past:**
- **Serían** las diez cuando llegó. (It was probably ten when he arrived.)
          `,
          vocabulary: [
            { spanish: "en caso de que", english: "in case", example: "En caso de que llueva, me quedaría." },
            { spanish: "de ser así", english: "if that were the case", example: "De ser así, cambiaría de planes." },
            { spanish: "en tal caso", english: "in that case", example: "En tal caso, lo reconsideraría." },
            { spanish: "bajo ningún concepto", english: "under no circumstances", example: "Bajo ningún concepto lo haría." },
            { spanish: "en cualquier caso", english: "in any case", example: "En cualquier caso, te ayudaría." },
            { spanish: "de lo contrario", english: "otherwise", example: "De lo contrario, sería difícil." },
            { spanish: "preferir", english: "to prefer", example: "Preferiría no hacerlo." },
            { spanish: "optar por", english: "to opt for", example: "Optaría por la primera opción." },
            { spanish: "inclinarse por", english: "to be inclined to", example: "Me inclinaría por aceptar." },
            { spanish: "decantarse por", english: "to lean towards", example: "Me decantaría por ir." },
            { spanish: "considerar", english: "to consider", example: "Consideraría otras opciones." },
            { spanish: "contemplar", english: "to contemplate", example: "Contemplaría la posibilidad." },
            { spanish: "la preferencia", english: "preference", example: "Mi preferencia sería quedarnos." },
            { spanish: "la opción", english: "option", example: "Esa sería una buena opción." },
            { spanish: "la alternativa", english: "alternative", example: "Habría otras alternativas." },
            { spanish: "la elección", english: "choice", example: "La elección sería tuya." },
            { spanish: "ideal", english: "ideal", example: "Lo ideal sería empezar temprano." },
            { spanish: "preferible", english: "preferable", example: "Sería preferible esperar." },
            { spanish: "conveniente", english: "convenient/advisable", example: "Sería conveniente confirmar." },
            { spanish: "recomendable", english: "advisable", example: "Sería recomendable planear." }
          ],
          practicePrompt: "Let's practice the conditional! I'll ask what you would do in different situations, what you would prefer, and what would be ideal.",
          writtenExercise: "Write about your ideal life - where would you live? What would you do? Who would you meet? What would your day be like? Use conditional throughout. Include 'en caso de que', 'de lo contrario', and vocabulary about preferences and options."
        },
        {
          day: 2,
          focus: "Irregular Conditional Stems",
          grammar: `
## Condicional Irregular

The irregular stems are THE SAME as the future tense!

### Irregular Conditional Stems:

| Infinitive | Stem | Example (yo) |
|------------|------|--------------|
| tener | tendr- | tendría |
| venir | vendr- | vendría |
| poner | pondr- | pondría |
| salir | saldr- | saldría |
| poder | podr- | podría |
| saber | sabr- | sabría |
| querer | querr- | querría |
| hacer | har- | haría |
| decir | dir- | diría |
| haber | habr- | habría |

### Common Polite Expressions:

- ¿**Podrías** pasarme la sal? (Could you pass me the salt?)
- ¿**Tendría** usted tiempo? (Would you have time?)
- ¿**Podría** hablar con el gerente? (Could I speak with the manager?)
- ¿**Sabría** decirme dónde está...? (Would you happen to know where...?)
- ¿Qué **haría** usted en mi lugar? (What would you do in my place?)

### Giving Advice:

- Yo que tú, **estudiaría** más. (If I were you, I'd study more.)
- En tu lugar, **hablaría** con ella. (In your place, I'd talk to her.)
- **Deberías** descansar. (You should rest.)
- No **deberías** preocuparte. (You shouldn't worry.)
- Yo **no lo haría**. (I wouldn't do it.)

### Expressing Desires:

- Me **encantaría** ir contigo. (I would love to go with you.)
- **Querría** pedirte un favor. (I would like to ask you a favor.)
- Nos **gustaría** invitarte. (We would like to invite you.)
          `,
          vocabulary: [
            { spanish: "en tu lugar", english: "in your place", example: "En tu lugar, lo pensaría bien." },
            { spanish: "yo que tú", english: "if I were you", example: "Yo que tú, no iría." },
            { spanish: "de estar en tu situación", english: "if I were in your situation", example: "De estar en tu situación, pediría ayuda." },
            { spanish: "si fuera posible", english: "if it were possible", example: "Si fuera posible, me quedaría." },
            { spanish: "en el mejor de los casos", english: "in the best case", example: "En el mejor de los casos, llegaríamos a tiempo." },
            { spanish: "en el peor de los casos", english: "in the worst case", example: "En el peor de los casos, tendríamos que cancelar." },
            { spanish: "aconsejar", english: "to advise", example: "Te aconsejaría pensarlo." },
            { spanish: "recomendar", english: "to recommend", example: "Te recomendaría esperar." },
            { spanish: "sugerir", english: "to suggest", example: "Sugeriría otra estrategia." },
            { spanish: "proponer", english: "to propose", example: "Propondría una alternativa." },
            { spanish: "advertir", english: "to warn", example: "Te advertiría de los riesgos." },
            { spanish: "desaconsejar", english: "to advise against", example: "Te desaconsejaría esa opción." },
            { spanish: "el consejo", english: "advice", example: "Mi consejo sería no apresurarte." },
            { spanish: "la sugerencia", english: "suggestion", example: "Es solo una sugerencia." },
            { spanish: "la recomendación", english: "recommendation", example: "Mi recomendación sería esperar." },
            { spanish: "la advertencia", english: "warning", example: "Toma esto como una advertencia." },
            { spanish: "prudente", english: "prudent", example: "Lo prudente sería esperar." },
            { spanish: "sensato", english: "sensible", example: "Sería lo más sensato." },
            { spanish: "arriesgado", english: "risky", example: "Sería muy arriesgado." },
            { spanish: "aconsejable", english: "advisable", example: "No sería aconsejable." }
          ],
          practicePrompt: "Let's practice giving advice and making polite requests using the conditional! I'll present situations where you can offer suggestions.",
          writtenExercise: "A friend has a problem (choose: school, family, friendship issue). Write advice using conditional: what would you do in their place? What should they consider? What would you recommend? Use 'en tu lugar', 'yo que tú', and vocabulary about advice and suggestions."
        },
        {
          day: 3,
          focus: "Conditional in Hypothetical Sentences",
          grammar: `
## El Condicional en Oraciones Hipotéticas

The conditional often appears with the past subjunctive in "if" clauses.

### The Basic Pattern:

**Si + imperfect subjunctive, conditional**

- Si **tuviera** dinero, **viajaría** más.
  (If I had money, I would travel more.)

- Si **pudiera**, te **ayudaría**.
  (If I could, I would help you.)

### For Now: Focus on the Conditional Part

You'll learn the subjunctive later, but you can already use these common expressions:

**With "si tuviera" (if I had):**
- Si tuviera tiempo, **leería** más.
- Si tuviera un carro, **iría** a la playa.

**With "si pudiera" (if I could):**
- Si pudiera volar, **visitaría** muchos países.
- Si pudiera cambiar algo, **sería** mi horario.

**With "si fuera" (if I were):**
- Si fuera presidente, **mejoraría** las escuelas.
- Si fuera tú, **hablaría** con ella.

### Other Hypothetical Structures:

**En caso de + noun:**
- En caso de emergencia, **llamaría** al 911.

**De + infinitive:**
- De poder elegir, **escogería** el azul.
  (If I could choose, I'd pick the blue one.)

### Past Probability (what probably happened):

- **Serían** las diez cuando llegó.
  (It was probably ten when he arrived.)
- **Tendría** unos veinte años.
  (He was probably about twenty.)
          `,
          vocabulary: [
            { spanish: "supongamos que", english: "let's suppose that", example: "Supongamos que tuvieras más tiempo..." },
            { spanish: "imaginemos que", english: "let's imagine that", example: "Imaginemos que pudieras viajar..." },
            { spanish: "pongamos que", english: "let's say that", example: "Pongamos que te ofrecen el trabajo..." },
            { spanish: "en el supuesto de que", english: "in the event that", example: "En el supuesto de que aceptara..." },
            { spanish: "dado el caso de que", english: "given that/in case", example: "Dado el caso de que no funcione..." },
            { spanish: "suponiendo que", english: "supposing that", example: "Suponiendo que sea cierto..." },
            { spanish: "hipotizar", english: "to hypothesize", example: "Podríamos hipotizar que..." },
            { spanish: "plantear", english: "to pose/raise", example: "Planteemos un escenario diferente." },
            { spanish: "formular", english: "to formulate", example: "Formulemos la pregunta de otra manera." },
            { spanish: "suponer", english: "to suppose", example: "Supongamos el mejor escenario." },
            { spanish: "asumir", english: "to assume", example: "Asumamos que es verdad." },
            { spanish: "especular", english: "to speculate", example: "Solo podemos especular." },
            { spanish: "el supuesto", english: "assumption/hypothesis", example: "Bajo ese supuesto, funcionaría." },
            { spanish: "la hipótesis", english: "hypothesis", example: "La hipótesis sería que..." },
            { spanish: "el escenario", english: "scenario", example: "En ese escenario, sería posible." },
            { spanish: "la premisa", english: "premise", example: "La premisa es que..." },
            { spanish: "hipotético", english: "hypothetical", example: "Es una situación hipotética." },
            { spanish: "teórico", english: "theoretical", example: "En teoría, funcionaría." },
            { spanish: "ficticio", english: "fictitious", example: "Es un ejemplo ficticio." },
            { spanish: "plausible", english: "plausible", example: "Es un escenario plausible." }
          ],
          practicePrompt: "Let's practice hypothetical situations! I'll give you 'what if' scenarios and you describe what would happen using the conditional.",
          writtenExercise: "Write about three hypothetical scenarios: If you could have any superpower... If you were invisible for a day... If you could live in any time period... Use conditional and expressions like 'supongamos que', 'imaginemos que', and vocabulary about hypothetical scenarios."
        }
      ]
    },
    {
      id: 15,
      title: "Los Mandatos",
      titleEn: "Commands (Imperatives)",
      days: [
        {
          day: 1,
          focus: "Informal (Tú) Commands",
          grammar: `
## Mandatos Informales (Tú Commands)

Used with friends, family, and people your age.

### Affirmative Tú Commands (Regular):

For regular verbs, use the él/ella present tense form!

| Infinitive | Command | Example |
|------------|---------|---------|
| hablar | ¡Habla! | ¡Habla más despacio! |
| comer | ¡Come! | ¡Come tus verduras! |
| escribir | ¡Escribe! | ¡Escribe tu nombre! |

### Affirmative Tú Commands (Irregular):

| Infinitive | Command |
|------------|---------|
| tener | ¡Ten! | ¡Ten cuidado! |
| venir | ¡Ven! | ¡Ven aquí! |
| poner | ¡Pon! | ¡Pon atención! |
| salir | ¡Sal! | ¡Sal de ahí! |
| hacer | ¡Haz! | ¡Haz tu tarea! |
| decir | ¡Di! | ¡Di la verdad! |
| ir | ¡Ve! | ¡Ve a tu cuarto! |
| ser | ¡Sé! | ¡Sé bueno! |

### Negative Tú Commands:

Put "no" + present subjunctive (tú form):
- No **hables** tan rápido.
- No **comas** eso.
- No **escribas** aquí.
- No **tengas** miedo.
- No **vengas** tarde.
- No **hagas** ruido.

### With Pronouns:

**Affirmative:** Attach to the end (add accent if needed)
- ¡Dímelo! (Tell me it!)
- ¡Hazlo! (Do it!)
- ¡Cómpralo! (Buy it!)

**Negative:** Put before the verb
- ¡No me lo digas!
- ¡No lo hagas!
- ¡No lo compres!
          `,
          vocabulary: [
            { spanish: "por favor", english: "please", example: "Ayúdame, por favor." },
            { spanish: "si no te importa", english: "if you don't mind", example: "Cierra la puerta, si no te importa." },
            { spanish: "si eres tan amable", english: "if you'd be so kind", example: "Pásame la sal, si eres tan amable." },
            { spanish: "hazme el favor de", english: "do me the favor of", example: "Hazme el favor de escuchar." },
            { spanish: "te pido que", english: "I ask you to", example: "Te pido que tengas paciencia." },
            { spanish: "te ruego que", english: "I beg you to", example: "Te ruego que me perdones." },
            { spanish: "exigir", english: "to demand", example: "Te exijo una explicación." },
            { spanish: "ordenar", english: "to order", example: "Te ordeno que te sientes." },
            { spanish: "solicitar", english: "to request", example: "Solicito tu atención." },
            { spanish: "requerir", english: "to require", example: "Esto requiere concentración." },
            { spanish: "insistir en", english: "to insist on", example: "Insisto en que me escuches." },
            { spanish: "rogar", english: "to beg", example: "Te ruego que me ayudes." },
            { spanish: "la orden", english: "order/command", example: "Es una orden directa." },
            { spanish: "la instrucción", english: "instruction", example: "Sigue las instrucciones." },
            { spanish: "la petición", english: "request", example: "Tengo una petición." },
            { spanish: "la súplica", english: "plea", example: "Escucha mi súplica." },
            { spanish: "imperativo", english: "imperative", example: "Es un asunto imperativo." },
            { spanish: "urgente", english: "urgent", example: "Es urgente que actúes." },
            { spanish: "inmediato", english: "immediate", example: "Necesito una respuesta inmediata." },
            { spanish: "obligatorio", english: "mandatory", example: "Es obligatorio cumplir." }
          ],
          practicePrompt: "Let's practice tú commands! I'll create situations where you need to give instructions to a friend or sibling.",
          writtenExercise: "Write instructions for a friend on how to: 1) Make your favorite recipe (use affirmative commands), and 2) What NOT to do when visiting your house (use negative commands). Use polite expressions like 'por favor', 'si no te importa', and vocabulary about requests and instructions."
        },
        {
          day: 2,
          focus: "Formal (Usted/Ustedes) Commands",
          grammar: `
## Mandatos Formales (Usted/Ustedes Commands)

Used with adults, teachers, strangers, and in professional settings.

### Formation: Present Subjunctive

Take the yo form, drop the -o, add opposite endings:
- -AR verbs → -e (Ud.), -en (Uds.)
- -ER/-IR verbs → -a (Ud.), -an (Uds.)

### Regular Formal Commands:

| Infinitive | Yo form | Ud. | Uds. |
|------------|---------|-----|------|
| hablar | hablo | ¡Hable! | ¡Hablen! |
| comer | como | ¡Coma! | ¡Coman! |
| escribir | escribo | ¡Escriba! | ¡Escriban! |

### Irregular Formal Commands:

Based on irregular yo forms:

| Infinitive | Yo form | Ud. | Uds. |
|------------|---------|-----|------|
| tener | tengo | ¡Tenga! | ¡Tengan! |
| venir | vengo | ¡Venga! | ¡Vengan! |
| hacer | hago | ¡Haga! | ¡Hagan! |
| decir | digo | ¡Diga! | ¡Digan! |
| poner | pongo | ¡Ponga! | ¡Pongan! |
| salir | salgo | ¡Salga! | ¡Salgan! |

### Completely Irregular:

| Infinitive | Ud. | Uds. |
|------------|-----|------|
| ir | ¡Vaya! | ¡Vayan! |
| ser | ¡Sea! | ¡Sean! |
| estar | ¡Esté! | ¡Estén! |
| saber | ¡Sepa! | ¡Sepan! |
| dar | ¡Dé! | ¡Den! |

### Negative Formal Commands:

Just add "no" - the form stays the same:
- ¡No hable! ¡No hablen!
- ¡No coma! ¡No coman!

### With Pronouns:
**Affirmative:** Attach to end: ¡Dígame! ¡Siéntese!
**Negative:** Before verb: ¡No me diga! ¡No se siente!
          `,
          vocabulary: [
            { spanish: "le ruego que", english: "I beg you to (formal)", example: "Le ruego que me disculpe." },
            { spanish: "le solicito que", english: "I request that you", example: "Le solicito que revise el documento." },
            { spanish: "tenga la bondad de", english: "be so kind as to", example: "Tenga la bondad de esperar." },
            { spanish: "sírvase", english: "please (very formal)", example: "Sírvase tomar asiento." },
            { spanish: "le agradecería que", english: "I would appreciate if you", example: "Le agradecería que me informara." },
            { spanish: "permítame", english: "allow me", example: "Permítame explicar." },
            { spanish: "atender", english: "to attend to/assist", example: "Atienda al cliente, por favor." },
            { spanish: "proceder", english: "to proceed", example: "Proceda con cautela." },
            { spanish: "verificar", english: "to verify", example: "Verifique la información." },
            { spanish: "confirmar", english: "to confirm", example: "Confirme su asistencia." },
            { spanish: "completar", english: "to complete", example: "Complete el formulario." },
            { spanish: "presentar", english: "to present/submit", example: "Presente los documentos." },
            { spanish: "el formulario", english: "form", example: "Complete el formulario." },
            { spanish: "el trámite", english: "procedure/paperwork", example: "Realice el trámite necesario." },
            { spanish: "la solicitud", english: "application/request", example: "Presente su solicitud." },
            { spanish: "el requisito", english: "requirement", example: "Cumpla con los requisitos." },
            { spanish: "formal", english: "formal", example: "Use un tono formal." },
            { spanish: "cortés", english: "courteous", example: "Sea cortés con los clientes." },
            { spanish: "respetuoso", english: "respectful", example: "Sea respetuoso." },
            { spanish: "profesional", english: "professional", example: "Mantenga una actitud profesional." }
          ],
          practicePrompt: "Let's practice formal commands! I'll create professional and formal situations where you need to give polite instructions.",
          writtenExercise: "Write a formal letter or professional instructions (e.g., for an office procedure, a doctor's recommendations, or classroom rules). Use formal commands (Ud./Uds.) throughout. Include formal expressions like 'le ruego que', 'tenga la bondad de', and professional vocabulary."
        },
        {
          day: 3,
          focus: "Nosotros Commands and Review",
          grammar: `
## Mandatos con Nosotros (Let's...)

Express suggestions for a group that includes yourself.

### Formation: Present Subjunctive Nosotros Form

| Infinitive | Command | Meaning |
|------------|---------|---------|
| hablar | ¡Hablemos! | Let's talk! |
| comer | ¡Comamos! | Let's eat! |
| salir | ¡Salgamos! | Let's leave! |
| ir | ¡Vamos! / ¡Vayamos! | Let's go! |

### Affirmative with IR:
Use "vamos" (not vayamos) in affirmative:
- ¡Vamos! (Let's go!)
- ¡Vamos al cine! (Let's go to the movies!)

But negative uses "vayamos":
- ¡No vayamos todavía! (Let's not go yet!)

### Alternative: Vamos a + Infinitive
- ¡Vamos a comer! (Let's eat!)
- ¡Vamos a estudiar! (Let's study!)

### With Reflexive Verbs:

**Affirmative:** Drop the -s before "nos"
- sentarse → ¡Sentémonos! (Let's sit down!)
- irnos → ¡Vámonos! (Let's leave!)

**Negative:** Keep nos before verb
- ¡No nos sentemos aquí! (Let's not sit here!)
- ¡No nos vayamos todavía! (Let's not leave yet!)

### Summary of All Command Forms:

| | Tú (+) | Tú (-) | Ud. | Uds. | Nosotros |
|---|---|---|---|---|---|
| hablar | ¡Habla! | ¡No hables! | ¡Hable! | ¡Hablen! | ¡Hablemos! |
| comer | ¡Come! | ¡No comas! | ¡Coma! | ¡Coman! | ¡Comamos! |
| ir | ¡Ve! | ¡No vayas! | ¡Vaya! | ¡Vayan! | ¡Vamos! |
          `,
          vocabulary: [
            { spanish: "pongámonos de acuerdo", english: "let's agree", example: "Pongámonos de acuerdo sobre el plan." },
            { spanish: "hagamos un esfuerzo", english: "let's make an effort", example: "Hagamos un esfuerzo por entendernos." },
            { spanish: "tomemos en cuenta", english: "let's take into account", example: "Tomemos en cuenta todas las opiniones." },
            { spanish: "consideremos", english: "let's consider", example: "Consideremos las opciones." },
            { spanish: "analicemos", english: "let's analyze", example: "Analicemos la situación." },
            { spanish: "reflexionemos", english: "let's reflect", example: "Reflexionemos sobre lo que pasó." },
            { spanish: "colaborar", english: "to collaborate", example: "Colaboremos en este proyecto." },
            { spanish: "cooperar", english: "to cooperate", example: "Cooperemos para terminar." },
            { spanish: "coordinarse", english: "to coordinate", example: "Coordinémonos mejor." },
            { spanish: "organizarse", english: "to organize oneself", example: "Organicémonos bien." },
            { spanish: "comprometerse", english: "to commit", example: "Comprometámonos a mejorar." },
            { spanish: "esforzarse", english: "to make an effort", example: "Esforcémonos más." },
            { spanish: "el acuerdo", english: "agreement", example: "Lleguemos a un acuerdo." },
            { spanish: "el compromiso", english: "commitment", example: "Asumamos el compromiso." },
            { spanish: "la colaboración", english: "collaboration", example: "Fomentemos la colaboración." },
            { spanish: "el trabajo en equipo", english: "teamwork", example: "Valoremos el trabajo en equipo." },
            { spanish: "conjunto", english: "joint/combined", example: "Hagamos un esfuerzo conjunto." },
            { spanish: "colectivo", english: "collective", example: "Es una decisión colectiva." },
            { spanish: "solidario", english: "supportive/showing solidarity", example: "Seamos solidarios." },
            { spanish: "unido", english: "united", example: "Mantengámonos unidos." }
          ],
          practicePrompt: "Let's practice nosotros commands and review all command forms! I'll create group situations where you suggest activities.",
          writtenExercise: "Write a speech motivating your classmates or team. Use nosotros commands to suggest collective actions (let's work together, let's make an effort, let's not give up). Include expressions like 'pongámonos de acuerdo', 'hagamos un esfuerzo', and vocabulary about collaboration and teamwork."
        }
      ]
    },
    {
      id: 16,
      title: "Introducción al Subjuntivo",
      titleEn: "Introduction to the Subjunctive",
      days: [
        {
          day: 1,
          focus: "What is the Subjunctive?",
          grammar: `
## ¿Qué es el Subjuntivo?

The subjunctive is a MOOD (not a tense) that expresses subjectivity.

### Indicative vs. Subjunctive:

**Indicative (what you've learned):**
- Expresses facts, certainty, objectivity
- "Juan **está** aquí." (Juan IS here - fact)

**Subjunctive:**
- Expresses wishes, doubts, emotions, hypotheticals
- "Espero que Juan **esté** aquí." (I hope Juan IS here - wish)

### When to Use the Subjunctive:

**W**ishes/Wants: Quiero que...
**E**motions: Me alegra que...
**I**mpersonal expressions: Es importante que...
**R**equests/Recommendations: Sugiero que...
**D**oubt/Denial: Dudo que...
**O**jalá: Ojalá que...

Remember: **WEIRDO**

### Present Subjunctive Formation:

Like formal commands! Yo form → drop -o → opposite endings

**-AR verbs:** -e, -es, -e, -emos, -en
**-ER/-IR verbs:** -a, -as, -a, -amos, -an

| | hablar | comer | vivir |
|---|---|---|---|
| yo | hable | coma | viva |
| tú | hables | comas | vivas |
| él | hable | coma | viva |
| nosotros | hablemos | comamos | vivamos |
| ellos | hablen | coman | vivan |

### Key Point:
The subjunctive almost always appears in a DEPENDENT clause after "que":
- Main clause + **que** + subjunctive clause
- Quiero + que + estudies
          `,
          vocabulary: [
            { spanish: "es necesario que", english: "it's necessary that", example: "Es necesario que estudies." },
            { spanish: "es importante que", english: "it's important that", example: "Es importante que llegues a tiempo." },
            { spanish: "es posible que", english: "it's possible that", example: "Es posible que llueva." },
            { spanish: "es probable que", english: "it's probable that", example: "Es probable que venga." },
            { spanish: "es dudoso que", english: "it's doubtful that", example: "Es dudoso que funcione." },
            { spanish: "es mejor que", english: "it's better that", example: "Es mejor que descanses." },
            { spanish: "desear", english: "to wish/desire", example: "Deseo que seas feliz." },
            { spanish: "esperar", english: "to hope", example: "Espero que todo salga bien." },
            { spanish: "querer", english: "to want", example: "Quiero que me escuches." },
            { spanish: "preferir", english: "to prefer", example: "Prefiero que hablemos mañana." },
            { spanish: "necesitar", english: "to need", example: "Necesito que me ayudes." },
            { spanish: "pedir", english: "to ask for", example: "Te pido que tengas paciencia." },
            { spanish: "el deseo", english: "wish/desire", example: "Mi deseo es que seas feliz." },
            { spanish: "la esperanza", english: "hope", example: "Tengo la esperanza de que mejore." },
            { spanish: "la necesidad", english: "necessity", example: "Hay necesidad de que actúes." },
            { spanish: "la voluntad", english: "will/desire", example: "Es mi voluntad que continúes." },
            { spanish: "subjetivo", english: "subjective", example: "Es una opinión subjetiva." },
            { spanish: "objetivo", english: "objective", example: "Es un hecho objetivo." },
            { spanish: "incierto", english: "uncertain", example: "El resultado es incierto." },
            { spanish: "hipotético", english: "hypothetical", example: "Es un caso hipotético." }
          ],
          practicePrompt: "Let's start with the subjunctive! I'll ask about your wishes, hopes, and what you think is necessary or important.",
          writtenExercise: "Write about your wishes and hopes for the future, and what you think is important or necessary. Use expressions like 'espero que', 'quiero que', 'es importante que', 'es necesario que'. Include vocabulary about desires, hopes, and necessities."
        },
        {
          day: 2,
          focus: "Subjunctive with Emotions",
          grammar: `
## Subjuntivo con Emociones

Use subjunctive when expressing emotional reactions to something!

### Emotion Triggers:

**Positive emotions:**
- Me alegra que... (I'm glad that...)
- Me encanta que... (I love that...)
- Estoy feliz de que... (I'm happy that...)
- Me gusta que... (I like that...)

**Negative emotions:**
- Me molesta que... (It bothers me that...)
- Me preocupa que... (It worries me that...)
- Me entristece que... (It saddens me that...)
- Tengo miedo de que... (I'm afraid that...)
- Me sorprende que... (It surprises me that...)

### Examples:

- **Me alegra que** estés aquí.
  (I'm glad you're here.)

- **Me molesta que** no escuches.
  (It bothers me that you don't listen.)

- **Me preocupa que** no comas bien.
  (It worries me that you don't eat well.)

- **Me sorprende que** no lo sepas.
  (It surprises me that you don't know.)

### Important Pattern:

The emotion is in the MAIN clause (indicative).
The CAUSE of the emotion is in the subordinate clause (subjunctive).

Me alegra (indicative) + que + estés aquí (subjunctive)
[My feeling] + que + [what causes the feeling]

### Same Subject = Infinitive (no que, no subjunctive):
- Me alegra **estar** aquí. (I'm glad to BE here - same person)
- Me alegra que **estés** aquí. (I'm glad you ARE here - different person)
          `,
          vocabulary: [
            { spanish: "me alegra que", english: "I'm glad that", example: "Me alegra que estés mejor." },
            { spanish: "me entristece que", english: "it saddens me that", example: "Me entristece que te vayas." },
            { spanish: "me preocupa que", english: "it worries me that", example: "Me preocupa que no duermas bien." },
            { spanish: "me molesta que", english: "it bothers me that", example: "Me molesta que lleguen tarde." },
            { spanish: "me sorprende que", english: "it surprises me that", example: "Me sorprende que no lo sepas." },
            { spanish: "me frustra que", english: "it frustrates me that", example: "Me frustra que no entiendas." },
            { spanish: "lamentar", english: "to regret/be sorry", example: "Lamento que estés enfermo." },
            { spanish: "temer", english: "to fear", example: "Temo que sea demasiado tarde." },
            { spanish: "sentir", english: "to feel/be sorry", example: "Siento que tengas problemas." },
            { spanish: "alegrarse de", english: "to be glad about", example: "Me alegro de que vengas." },
            { spanish: "asombrarse de", english: "to be amazed that", example: "Me asombra que lo hayas logrado." },
            { spanish: "indignarse de", english: "to be indignant that", example: "Me indigna que mientan." },
            { spanish: "la alegría", english: "joy", example: "Me da alegría que estés bien." },
            { spanish: "la tristeza", english: "sadness", example: "Me da tristeza que sufras." },
            { spanish: "la preocupación", english: "worry", example: "Me causa preocupación que no llames." },
            { spanish: "el temor", english: "fear", example: "Tengo temor de que pase algo." },
            { spanish: "conmovedor", english: "moving/touching", example: "Es conmovedor que lo hagas." },
            { spanish: "indignante", english: "outrageous", example: "Es indignante que ocurra esto." },
            { spanish: "reconfortante", english: "comforting", example: "Es reconfortante que me apoyes." },
            { spanish: "desalentador", english: "discouraging", example: "Es desalentador que no funcione." }
          ],
          practicePrompt: "Let's practice subjunctive with emotions! I'll describe situations and you express how they make you feel using the subjunctive.",
          writtenExercise: "Write about things that make you happy, sad, worried, or surprised. Use emotion expressions + subjunctive: 'Me alegra que...', 'Me preocupa que...', 'Me sorprende que...'. Include vocabulary about emotions and emotional reactions."
        },
        {
          day: 3,
          focus: "Subjunctive with Doubt and Denial",
          grammar: `
## Subjuntivo con Duda y Negación

Use subjunctive when expressing doubt, uncertainty, or denying something!

### Doubt Triggers:

- Dudo que... (I doubt that...)
- No creo que... (I don't think that...)
- No estoy seguro/a de que... (I'm not sure that...)
- Es dudoso que... (It's doubtful that...)
- Es imposible que... (It's impossible that...)
- No es verdad que... (It's not true that...)
- No es cierto que... (It's not certain that...)

### Examples:

- **Dudo que** venga hoy.
  (I doubt he'll come today.)

- **No creo que** sea verdad.
  (I don't think it's true.)

- **Es imposible que** termine a tiempo.
  (It's impossible for him to finish on time.)

### CAREFUL: Certainty = Indicative!

| Doubt (Subjunctive) | Certainty (Indicative) |
|---------------------|------------------------|
| Dudo que **venga**. | Sé que **viene**. |
| No creo que **sea**... | Creo que **es**... |
| No es verdad que **tenga**... | Es verdad que **tiene**... |

### Negating Certainty Creates Doubt:

| Certainty (Indicative) | Doubt (Subjunctive) |
|------------------------|---------------------|
| Creo que es verdad. | **No** creo que sea verdad. |
| Es seguro que viene. | **No** es seguro que venga. |
| Pienso que tiene razón. | **No** pienso que tenga razón. |

### Tal vez / Quizás / Ojalá:

These can trigger subjunctive (more doubt) or indicative (more certainty):

- **Tal vez venga** mañana. (Maybe he'll come - doubtful)
- **Tal vez viene** mañana. (Maybe he's coming - more certain)
- **Ojalá que llueva**. (I hope it rains - always subjunctive)
          `,
          vocabulary: [
            { spanish: "dudo que", english: "I doubt that", example: "Dudo que sea cierto." },
            { spanish: "no creo que", english: "I don't think that", example: "No creo que funcione." },
            { spanish: "es improbable que", english: "it's unlikely that", example: "Es improbable que ganen." },
            { spanish: "es poco probable que", english: "it's unlikely that", example: "Es poco probable que venga." },
            { spanish: "no es seguro que", english: "it's not certain that", example: "No es seguro que lo sepa." },
            { spanish: "no parece que", english: "it doesn't seem that", example: "No parece que entienda." },
            { spanish: "cuestionar", english: "to question", example: "Cuestiono que sea verdad." },
            { spanish: "poner en duda", english: "to call into question", example: "Pongo en duda su versión." },
            { spanish: "negar", english: "to deny", example: "Niego que sea culpable." },
            { spanish: "desmentir", english: "to deny/refute", example: "Desmiento que haya dicho eso." },
            { spanish: "refutar", english: "to refute", example: "Refuto esa afirmación." },
            { spanish: "contradecir", english: "to contradict", example: "Eso contradice lo que dijiste." },
            { spanish: "la duda", english: "doubt", example: "Tengo dudas de que sea posible." },
            { spanish: "la incertidumbre", english: "uncertainty", example: "Hay incertidumbre sobre el resultado." },
            { spanish: "el escepticismo", english: "skepticism", example: "Hay cierto escepticismo." },
            { spanish: "la negación", english: "denial", example: "Su negación es sospechosa." },
            { spanish: "cuestionable", english: "questionable", example: "La decisión es cuestionable." },
            { spanish: "dudoso", english: "doubtful", example: "Es dudoso que funcione." },
            { spanish: "incierto", english: "uncertain", example: "El futuro es incierto." },
            { spanish: "improbable", english: "improbable", example: "Parece improbable." }
          ],
          practicePrompt: "Let's practice subjunctive with doubt and denial! I'll make statements and you express doubt or disagreement using the subjunctive.",
          writtenExercise: "Write about things you doubt, don't believe, or think are unlikely. Also write about things you're certain of (using indicative). Contrast: 'Dudo que...' vs 'Creo que...', 'No es cierto que...' vs 'Es cierto que...'. Include vocabulary about doubt, skepticism, and uncertainty."
        }
      ]
    }
  ]
};

// Vocabulary tracking with spaced repetition
const INITIAL_VOCAB_STATE = {
  // Each word gets: { lastReviewed: timestamp, interval: days, easeFactor: 2.5, repetitions: 0 }
};

// SM-2 Spaced Repetition Algorithm (simplified)
function calculateNextReview(quality, vocabItem) {
  // quality: 0-5 (0-2 = fail, 3 = hard, 4 = good, 5 = easy)
  let { interval = 1, easeFactor = 2.5, repetitions = 0 } = vocabItem;

  if (quality < 3) {
    // Failed - reset
    repetitions = 0;
    interval = 1;
  } else {
    // Passed
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions++;

    // Adjust ease factor
    easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    if (easeFactor < 1.3) easeFactor = 1.3;
  }

  return {
    interval,
    easeFactor,
    repetitions,
    lastReviewed: Date.now(),
    nextReview: Date.now() + (interval * 24 * 60 * 60 * 1000)
  };
}

// Export for use in main app
if (typeof module !== 'undefined') {
  module.exports = { CURRICULUM, calculateNextReview, INITIAL_VOCAB_STATE };
}
