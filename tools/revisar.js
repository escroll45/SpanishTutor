// Checks every content file. Errors stop the tests; avisos are only opinions.
const { TEMAS, UNIDADES } = require("../content/cargar.js");
const { conjugar } = require("../js/conjugador.js");
const { corregir, limpiar } = require("../js/motor.js");

// Phrasebook and office Spanish. This program is not for tourists or for memos.
const TURISTA = /\b(hotel|aeropuerto|mesero|camarero|turistas?|pasaporte|equipaje|propina|la cuenta, por favor|dónde está el baño|cuánto cuesta)\b/i;
const OFICINA = /\b(proyecto|metas|objetivos?|informe|propuesta|estrategias?|eficiente|habilidades|recursos|trabajo en equipo|información relevante)\b/i;

function revisar(temas = TEMAS) {
  const errores = [], avisos = [], ids = new Set(), vistas = new Map();
  for (const t of temas) {
    const mal = (m) => errores.push(`${t.id}: ${m}`);
    if (ids.has(t.id)) mal("este id ya existe");
    for (const n of t.necesita) if (!ids.has(n)) mal(`necesita "${n}", que no existe o viene después`);
    ids.add(t.id);
    for (const c of ["titulo", "en", "explica", "escribe", "revisa"]) if (!t[c]) mal(`falta "${c}"`);
    if (t.preguntas.length < 12) mal(`solo tiene ${t.preguntas.length} preguntas; mínimo 12`);
    if (t.preguntas.filter((p) => p.tipo === "completa" || p.tipo === "arregla").length < 5) mal("necesita 5 preguntas de escribir (completa o arregla)");

    t.preguntas.forEach((p, i) => {
      const donde = `pregunta ${i + 1} («${p.tipo === "dictado" ? p.a : p.q}»)`;
      const a = [].concat(p.a);
      if (!a[0]) return mal(`${donde}: falta la respuesta`);
      const firma = p.tipo + limpiar(p.tipo === "dictado" ? a[0] : p.q);
      if (vistas.has(firma)) mal(`${donde}: repetida, también en ${vistas.get(firma)}`);
      vistas.set(firma, t.id);
      if ((p.tipo === "completa" || p.tipo === "elige") && !p.q.includes("___") && !p.q.startsWith("¿Cuál")) mal(`${donde}: falta el hueco ___`);
      if (p.tipo === "elige") {
        if (!p.opciones.includes(p.a)) mal(`${donde}: la respuesta no está entre las opciones`);
        if (new Set(p.opciones).size !== p.opciones.length) mal(`${donde}: opciones repetidas`);
      }
      if (p.tipo === "arregla" && corregir({ a: p.a }, p.q) === "bien") mal(`${donde}: la frase ya estaba bien`);
      if (p.forma) {
        const verbo = (p.q.match(/\(([a-záéíóúñ]*(?:ar|er|ir|ír))[,)]/) || [])[1];
        const [tiempo, persona] = p.forma.split(" ");
        try {
          const debe = conjugar(verbo, tiempo, persona || "1s");
          if (debe !== a[0].toLowerCase()) mal(`${donde}: dice "${a[0]}" y el conjugador dice "${debe}"`);
        } catch (e) { mal(`${donde}: ${e.message}`); }
      }
      const texto = p.q + " " + a.join(" ");
      if (TURISTA.test(texto)) avisos.push(`${t.id}: ${donde} suena a libro para turistas`);
      if (OFICINA.test(texto)) avisos.push(`${t.id}: ${donde} suena a oficina`);
    });
  }
  return { errores, avisos };
}

if (require.main === module) {
  const { errores, avisos } = revisar();
  const preguntas = TEMAS.reduce((n, t) => n + t.preguntas.length, 0);
  console.log(`${UNIDADES.length} unidades, ${TEMAS.length} temas, ${preguntas} preguntas`);
  avisos.forEach((a) => console.log("aviso  " + a));
  errores.forEach((e) => console.log("ERROR  " + e));
  console.log(errores.length ? `${errores.length} errores` : "Todo bien.");
  process.exit(errores.length ? 1 : 0);
}
module.exports = { revisar };
