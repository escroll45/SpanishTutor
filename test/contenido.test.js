const { test } = require("node:test");
const assert = require("node:assert/strict");
const { conjugar, VERBOS, ORDEN, TIEMPOS } = require("../js/conjugador.js");
const { TEMAS } = require("../content/cargar.js");
const { SERIAL } = require("../content/serial.js");
const { revisar } = require("../tools/revisar.js");
const { simular } = require("../tools/simular.js");

test("el contenido no tiene errores", () => assert.deepEqual(revisar().errores, []));

test("el revisor atrapa los errores típicos", () => {
  const malo = (p) => revisar([{ ...TEMAS[0], preguntas: [...TEMAS[0].preguntas, p] }]).errores.length;
  assert.ok(malo({ tipo: "completa", q: "Ayer yo ___ (volver).", a: "volvi", forma: "pret 1s" }));
  assert.ok(malo({ tipo: "completa", q: "Sin hueco.", a: "x" }));
  assert.ok(malo({ tipo: "elige", q: "___", opciones: ["a", "b"], a: "c" }));
  assert.ok(malo({ tipo: "arregla", q: "Ya está bien.", a: "Ya está bien" }));
  assert.ok(malo(TEMAS[0].preguntas[0]));
});

test("el conjugador: formas difíciles", () => {
  const casos = `seguir pres 1s sigo|seguir subj 1p sigamos|huir pret 3p huyeron|huir pret 1s hui|oír pres 1p oímos|leer pret 2s leíste
dormir subj 1p durmamos|averiguar pret 1s averigüé|traer pret 3p trajeron|hacer pret 3s hizo|jugar pres 1s juego|colgar subj 3s cuelgue
tener impsubj 1p tuviéramos|proteger pres 1s protejo|ver impf 3s veía|decir fut 1s diré|empezar subj 1p empecemos|reconocer subj 2s reconozcas
dar subj 3s dé|ir impsubj 3p fueran|caer part 1s caído|morir part 1s muerto|sentir pret 3s sintió|volver pret 3s volvió`;
  casos.split(/[|\n]/).forEach((c) => {
    const [v, t, p, debe] = c.split(" ");
    assert.equal(conjugar(v, t, p), debe, c);
  });
  Object.keys(VERBOS).forEach((v) => Object.keys(TIEMPOS).forEach((t) => ORDEN.forEach((p) =>
    assert.match(conjugar(v, t, p), /^[a-záéíóúüñ]+$/, `${v} ${t} ${p}`))));
});

test("el serial está completo", () => {
  assert.equal(SERIAL.capitulos.length, 24);
  SERIAL.capitulos.forEach((c) => {
    const n = c.texto.split(/\s+/).length;
    assert.ok(c.titulo && n >= 50 && n <= 230, `${c.titulo}: ${n} palabras`);
  });
});

test("el curso termina, y los días tienen un tamaño humano", () => {
  for (const acierto of [0.8, 0.95]) for (let s = 1; s <= 8; s++) {
    const r = simular({ acierto, diasPorSemana: 5, semanas: 40, semilla: s * 131 });
    assert.ok(r.todosConocidos && r.todosConocidos <= 110, `todo visto en ${r.todosConocidos} sesiones`);
    assert.ok(Math.max(...r.sesiones.map((x) => x.n)) <= 24);
    assert.ok(r.sesiones.slice(5).every((x) => x.n >= 12));
  }
});

test("tres semanas de vacaciones no hunden a nadie", () => {
  const r = simular({ acierto: 0.88, diasPorSemana: 7, semanas: 30, vacaciones: [60, 81] });
  const vuelta = r.sesiones.filter((x) => x.dia >= 81);
  assert.ok(Math.max(...vuelta.map((x) => x.n)) <= 24);
  assert.ok(vuelta.findIndex((x) => x.pendientes <= 4) <= 14, "se pone al día en dos semanas");
});
