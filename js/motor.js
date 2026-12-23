// The learning engine: what to practise today, how answers are judged, and
// when something counts as learned. No screen code in here, so it can be
// tested with `npm test` and simulated with `npm run simulate`.

if (typeof module !== "undefined") Object.assign(globalThis, require("./conjugador.js"));

// Verbs that sound odd in most persons ("yo gusto", "nosotros dolemos"), so drills skip them.
const NO_PREGUNTAR = ["gustar", "faltar", "importar", "encantar", "doler", "haber"];

const NIVELES = ["Sin empezar", "Intentado", "Conocido", "Competente", "Dominado"];

const REGLAS = {
  intervalos: [1, 3, 7, 16, 35, 70], // days until the next review, one step per success
  preguntasLeccion: 8,               // questions when a skill is new...
  aciertosLeccion: 7,                // ...and how many must be right first time
  preguntasRepaso: 3,                // questions per skill when it comes back
  maxRepasos: 4,                     // skills reviewed per session
  maxErrores: 4,                     // old mistakes brought back per session
  frenoNuevo: 6,                     // no new skill while more reviews than this are waiting
  minPreguntas: 18,                  // a day is never smaller than this; verb drills fill the gap
  minPalabras: 15,                   // for the paragraph at the end
  metaSemanal: 5                     // days per week; two days off are part of the plan
};

// ---------- days ----------
// A "day" is a whole number, so 23:59 and 00:01 are different days wherever you live.
function numeroDeDia(fecha) {
  return Math.floor(Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate()) / 864e5);
}
function lunesDe(dia) { return dia - ((dia + 3) % 7); } // day 0 (1 Jan 1970) was a Thursday

function estadoNuevo() {
  return { v: 2, temas: {}, vistos: {}, errores: [], dias: [], cuaderno: [], formas: {}, descanso: false, sesion: null };
}

// ---------- judging an answer ----------
function limpiar(texto) {
  return String(texto).normalize("NFC").toLowerCase()
    .replace(/[¡!¿?.,;:"'“”‘’«»()—–-]/g, " ").replace(/\s+/g, " ").trim();
}
function sinTildes(texto) { // keeps ñ: año and ano are not the same word
  return texto.replace(/[áéíóúü]/g, (l) => "aeiouu"["áéíóúü".indexOf(l)]);
}
function respuestas(pregunta) { return [].concat(pregunta.a); }

// "bien" | "tilde" (right word, wrong accent) | "mal"
function corregir(pregunta, escrito) {
  const dado = limpiar(escrito);
  const buenas = respuestas(pregunta).map(limpiar);
  if (buenas.includes(dado)) return "bien";
  if (buenas.map(sinTildes).includes(sinTildes(dado))) return "tilde";
  return "mal";
}
// Accents always get corrected, but only cost a point in the skills that teach them.
function cuentaComoAcierto(resultado, tema) {
  return resultado === "bien" || (resultado === "tilde" && !tema.tildeCuenta);
}

// ---------- choosing questions ----------
function barajar(lista, azar) {
  const l = lista.slice();
  for (let i = l.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [l[i], l[j]] = [l[j], l[i]];
  }
  return l;
}
function clave(temaId, i) { return temaId + "#" + i; }

// Least-seen questions first, so she doesn't just memorise a favourite few.
function elegirPreguntas(tema, estado, cuantas, azar, filtro) {
  const indices = tema.preguntas.map((_, i) => i).filter((i) => !filtro || filtro(tema.preguntas[i]));
  return barajar(indices, azar)
    .sort((a, b) => (estado.vistos[clave(tema.id, a)] || 0) - (estado.vistos[clave(tema.id, b)] || 0))
    .slice(0, cuantas)
    .map((i) => ({ tema: tema.id, i }));
}

// Mix the skills together: no two questions running from the same skill if we can help it.
function intercalar(items, azar) {
  const resto = barajar(items, azar);
  const orden = [];
  while (resto.length) {
    const anterior = orden.length ? orden[orden.length - 1].tema : null;
    const cuenta = {};
    resto.forEach((x) => { cuenta[x.tema] = (cuenta[x.tema] || 0) + 1; });
    let mejor = -1;
    resto.forEach((x, k) => {
      if (x.tema === anterior) return;
      if (mejor < 0 || cuenta[x.tema] > cuenta[resto[mejor].tema]) mejor = k;
    });
    orden.push(resto.splice(mejor < 0 ? 0 : mejor, 1)[0]);
  }
  return orden;
}

function progreso(estado, id) {
  return estado.temas[id] || { nivel: 0, paso: 0, toca: 0 };
}
function temasPendientes(temas, estado, hoy) {
  return temas.filter((t) => progreso(estado, t.id).nivel >= 2 && progreso(estado, t.id).toca <= hoy)
    .sort((a, b) => progreso(estado, a.id).toca - progreso(estado, b.id).toca);
}
// After a lesson that went well comes a practice day (estado.descanso), then the next lesson.
function siguienteTema(temas, estado, hoy) {
  return temas.find((t) => {
    const p = progreso(estado, t.id);
    return p.nivel < 2 && p.toca <= hoy && t.necesita.every((n) => progreso(estado, n).nivel >= 2);
  }) || null;
}

// One day's work: old mistakes + reviews (mixed), then one new skill, then a paragraph.
function armarSesion(temas, estado, hoy, azar, opciones) {
  const filtro = opciones && opciones.sinVoz ? (p) => p.tipo !== "dictado" : null;
  const porId = Object.fromEntries(temas.map((t) => [t.id, t]));
  const pendientes = temasPendientes(temas, estado, hoy);

  const errores = estado.errores
    .filter((e) => e.toca <= hoy && porId[e.tema] && porId[e.tema].preguntas[e.i] &&
      (!filtro || filtro(porId[e.tema].preguntas[e.i])))
    .slice(0, REGLAS.maxErrores).map((e) => ({ tema: e.tema, i: e.i, origen: "error" }));
  const yaEsta = (x) => errores.some((e) => e.tema === x.tema && e.i === x.i);

  const repaso = pendientes.slice(0, REGLAS.maxRepasos).flatMap((t) =>
    elegirPreguntas(t, estado, t.preguntas.length, azar, filtro).filter((x) => !yaEsta(x))
      .slice(0, REGLAS.preguntasRepaso).map((x) => ({ ...x, origen: "repaso" })));

  const nuevo = estado.descanso || pendientes.length > REGLAS.frenoNuevo ? null : siguienteTema(temas, estado, hoy);
  const leccion = nuevo
    ? elegirPreguntas(nuevo, estado, REGLAS.preguntasLeccion, azar, filtro).map((x) => ({ ...x, origen: "leccion" }))
    : [];

  const hueco = REGLAS.minPreguntas - errores.length - repaso.length - leccion.length;
  const tablas = hueco > 0 ? elegirFormas(temas, estado, hueco, azar) : [];
  return { dia: hoy, tipo: "diaria", nuevo: nuevo && nuevo.id, repaso: intercalar([...errores, ...repaso], azar), tablas, leccion };
}

// ---------- verb drills ----------
// Plain rote, in the tenses she has already met. Forms she misses come up much more often.
function tiemposAbiertos(temas, estado) {
  const ganados = temas.filter((t) => t.tabla && progreso(estado, t.id).nivel >= 2).map((t) => t.tabla);
  return [...new Set(["pres", ...ganados])]; // the present is open from day one: she already speaks it
}
function elegirFormas(temas, estado, cuantas, azar, soloTiempo) {
  const abiertos = soloTiempo ? [soloTiempo] : tiemposAbiertos(temas, estado);
  if (!abiertos.length) return [];
  const todas = [];
  Object.keys(VERBOS).forEach((v) => {
    if (NO_PREGUNTAR.includes(v)) return;
    abiertos.forEach((t) => ORDEN.forEach((p) => {
      const f = estado.formas[v + "|" + t + "|" + p] || { bien: 0, mal: 0 };
      const peso = 1 + 60 * Math.max(0, f.mal * 2 - f.bien) - (f.bien > 1 ? 0.7 : 0);
      todas.push({ forma: [v, t, p], orden: Math.pow(azar(), 1 / Math.max(0.2, peso)) }); // weighted draw
    }));
  });
  const usados = new Set();
  return todas.sort((a, b) => b.orden - a.orden)
    .filter((x) => !usados.has(x.forma[0]) && usados.add(x.forma[0])) // each verb once per session
    .slice(0, cuantas).map((x) => ({ forma: x.forma, origen: "tabla" }));
}
function preguntaDeForma([verbo, tiempo, persona]) {
  return { tipo: "tabla", q: `${PERSONAS[persona]} · ${verbo} · ${TIEMPOS[tiempo]}`, a: conjugar(verbo, tiempo, persona) };
}

// "I already know this": three typed questions per skill, no hints, all three right to skip ahead.
function armarDesafio(temas, estado, unidad, hoy, azar, opciones) {
  const sinVoz = opciones && opciones.sinVoz;
  const items = temas.filter((t) => t.unidad === unidad && progreso(estado, t.id).nivel < 3).flatMap((t) =>
    elegirPreguntas(t, estado, 3, azar, (p) => (t.soloOpciones || p.tipo !== "elige") && !(sinVoz && p.tipo === "dictado"))
      .map((x) => ({ ...x, origen: "desafio" })));
  return { dia: hoy, tipo: "desafio", unidad, nuevo: null, repaso: intercalar(items, azar), tablas: [], leccion: [] };
}

// ---------- recording what happened ----------
// `resultados` holds FIRST tries only: [{tema, i, origen, acierto}]
function registrar(temas, estado, resultados, hoy) {
  const cambios = [];
  const grupos = {};
  let hubo = false; // did she pass a lesson today?
  resultados.forEach((r) => {
    if (r.origen === "tabla") {
      const f = estado.formas[r.forma.join("|")] = estado.formas[r.forma.join("|")] || { bien: 0, mal: 0 };
      f[r.acierto ? "bien" : "mal"] += 1;
      return;
    }
    const k = clave(r.tema, r.i);
    estado.vistos[k] = (estado.vistos[k] || 0) + 1;
    anotarError(estado, r, hoy);
    if (r.origen !== "error") (grupos[r.origen + "|" + r.tema] = grupos[r.origen + "|" + r.tema] || []).push(r);
  });
  Object.keys(grupos).forEach((g) => {
    const [origen, id] = g.split("|");
    const bien = grupos[g].filter((r) => r.acierto).length;
    const total = grupos[g].length;
    const antes = progreso(estado, id);
    const despues = { leccion: trasLeccion, repaso: trasRepaso, desafio: trasDesafio }[origen](antes, bien, total, hoy);
    estado.temas[id] = despues;
    if (origen === "leccion") hubo = despues.nivel === 2;
    cambios.push({ tema: id, antes: antes.nivel, despues: despues.nivel, bien, total });
  });
  if (!resultados.some((r) => r.origen === "desafio")) estado.descanso = hubo;
  return cambios;
}

function trasLeccion(p, bien, total, hoy) {
  const pasa = bien >= Math.ceil(total * REGLAS.aciertosLeccion / REGLAS.preguntasLeccion);
  return { nivel: pasa ? 2 : 1, paso: 0, toca: hoy + 1 };
}
function trasRepaso(p, bien, total, hoy) {
  const espera = (paso) => REGLAS.intervalos[Math.min(paso, REGLAS.intervalos.length - 1)];
  if (bien === total) {
    const paso = p.paso + 1;
    return { nivel: paso >= 3 ? 4 : 3, paso, toca: hoy + espera(paso) };
  }
  if (total - bien === 1) { // one slip: same step, sooner
    return { nivel: Math.min(p.nivel, 3), paso: p.paso, toca: hoy + Math.max(1, Math.floor(espera(p.paso) / 2)) };
  }
  return { nivel: p.nivel > 2 ? p.nivel - 1 : 1, paso: Math.max(0, p.paso - 2), toca: hoy + 1 };
}
function trasDesafio(p, bien, total, hoy) {
  if (bien === total && total >= 3) return { nivel: 3, paso: 2, toca: hoy + REGLAS.intervalos[2] };
  return { nivel: Math.max(p.nivel, 1), paso: p.paso, toca: Math.max(p.toca, hoy) };
}

// A missed question comes back until it's right on two different days.
function anotarError(estado, r, hoy) {
  const e = estado.errores.find((x) => x.tema === r.tema && x.i === r.i);
  if (!r.acierto) {
    if (e) { e.bien = 0; e.toca = hoy + 1; } else estado.errores.push({ tema: r.tema, i: r.i, bien: 0, toca: hoy + 1 });
  } else if (e) {
    e.bien += 1; e.toca = hoy + 3;
    if (e.bien >= 2) estado.errores.splice(estado.errores.indexOf(e), 1);
  }
}

// A session left half done: keep what was finished, forget the rest. A skill only
// counts if all its questions were answered. The day itself doesn't count.
function rescatar(temas, estado, sesion) {
  const descanso = estado.descanso;
  const planeadas = [...sesion.repaso, ...sesion.leccion];
  const cuantas = (lista, r) => lista.filter((x) => x.tema === r.tema && x.origen === r.origen).length;
  const completos = sesion.resultados.filter((r) => r.origen === "tabla" ||
    (temas.some((t) => t.id === r.tema) && (r.origen === "error" || cuantas(sesion.resultados, r) >= cuantas(planeadas, r))));
  registrar(temas, estado, completos, sesion.dia);
  if (!completos.some((r) => r.origen === "leccion")) estado.descanso = descanso;
  if (sesion.borrador && sesion.borrador.trim()) estado.cuaderno.push({ dia: sesion.dia, tema: sesion.nuevo, texto: sesion.borrador.trim() });
  estado.sesion = null;
}

function terminarDia(estado, hoy) { if (!estado.dias.includes(hoy)) estado.dias.push(hoy); }
function diasEstaSemana(estado, hoy) {
  const lunes = lunesDe(hoy);
  return estado.dias.filter((d) => d >= lunes && d <= hoy);
}

if (typeof module !== "undefined") {
  module.exports = {
    NIVELES, REGLAS, numeroDeDia, lunesDe, estadoNuevo, corregir, cuentaComoAcierto, limpiar, respuestas,
    armarSesion, armarDesafio, registrar, rescatar, terminarDia, diasEstaSemana, progreso, temasPendientes,
    siguienteTema, intercalar, elegirPreguntas, elegirFormas, preguntaDeForma, tiemposAbiertos
  };
}
