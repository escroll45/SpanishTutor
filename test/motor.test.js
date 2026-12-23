const { test } = require("node:test");
const assert = require("node:assert/strict");
const M = require("../js/motor.js");
const { TEMAS } = require("../content/cargar.js");

const azarFijo = (s = 5) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const tema = (id) => TEMAS.find((t) => t.id === id);
const jugar = (s, acierto) => [...s.repaso, ...s.tablas, ...s.leccion].map((x) => ({ ...x, acierto }));

test("corregir: mayúsculas y puntuación no importan, las tildes se notan, la ñ es otra letra", () => {
  assert.equal(M.corregir({ a: "Él sí sabe quién eres tú." }, "  él SÍ sabe quién eres tú "), "bien");
  assert.equal(M.corregir({ a: "escapó" }, "escapo"), "tilde");
  assert.equal(M.corregir({ a: "año" }, "ano"), "mal");
  assert.equal(M.corregir({ a: ["Como", "Ya que"] }, "ya que"), "bien");
  assert.equal(M.corregir({ a: "escapó" }, ""), "mal");
  assert.equal(M.corregir({ a: "dragón" }, "drago\u0301n"), "bien"); // some keyboards send the accent apart
});

test("una tilde cuesta un punto solo en los temas que enseñan tildes", () => {
  assert.equal(M.cuentaComoAcierto("tilde", tema("tildes")), false);
  assert.equal(M.cuentaComoAcierto("tilde", tema("gustar")), true);
});

test("el primer día trae un solo tema nuevo, y nada se aprende sin responder", () => {
  const e = M.estadoNuevo();
  const s = M.armarSesion(TEMAS, e, 100, azarFijo());
  assert.equal(s.nuevo, "silaba");
  assert.equal(s.leccion.length, 8);
  M.registrar(TEMAS, e, [], 100);
  assert.equal(M.progreso(e, "silaba").nivel, 0);
});

test("después de aprobar viene un día de práctica; después de fallar, el mismo tema", () => {
  const e = M.estadoNuevo();
  M.registrar(TEMAS, e, jugar(M.armarSesion(TEMAS, e, 100, azarFijo()), true), 100);
  assert.equal(M.progreso(e, "silaba").nivel, 2);
  const s2 = M.armarSesion(TEMAS, e, 101, azarFijo());
  assert.equal(s2.nuevo, null);
  M.registrar(TEMAS, e, jugar(s2, true), 101);
  assert.equal(M.armarSesion(TEMAS, e, 102, azarFijo()).nuevo, "tildes");

  const f = M.estadoNuevo();
  M.registrar(TEMAS, f, jugar(M.armarSesion(TEMAS, f, 100, azarFijo()), false), 100);
  assert.equal(M.progreso(f, "silaba").nivel, 1);
  assert.equal(M.armarSesion(TEMAS, f, 101, azarFijo()).nuevo, "silaba");
});

test("Dominado exige acertar en días separados, nunca en uno solo", () => {
  const e = M.estadoNuevo();
  const r = (o, n, bien) => Array.from({ length: n }, (_, i) => ({ tema: "botas", i, origen: o, acierto: i < bien }));
  M.registrar(TEMAS, e, r("leccion", 8, 8), 100);
  const dias = [];
  while (M.progreso(e, "botas").nivel < 4) {
    const d = M.progreso(e, "botas").toca;
    M.registrar(TEMAS, e, r("repaso", 3, 3), d);
    dias.push(d - 100);
  }
  assert.deepEqual(dias, [1, 4, 11]);
  M.registrar(TEMAS, e, r("repaso", 3, 0), 130); // and it can be lost again
  assert.equal(M.progreso(e, "botas").nivel, 3);
});

test("un error vuelve hasta acertarlo en dos días distintos", () => {
  const e = M.estadoNuevo();
  const r = (acierto, origen) => [{ tema: "botas", i: 3, origen, acierto }];
  M.registrar(TEMAS, e, r(false, "repaso"), 100);
  assert.equal(e.errores.length, 1);
  M.registrar(TEMAS, e, r(true, "error"), 101);
  assert.equal(e.errores.length, 1);
  M.registrar(TEMAS, e, r(true, "error"), 104);
  assert.equal(e.errores.length, 0);
});

test("el desafío solo salta con 3 de 3", () => {
  const e = M.estadoNuevo();
  const s = M.armarDesafio(TEMAS, e, 2, 100, azarFijo());
  const n = {}; s.repaso.forEach((x) => { n[x.tema] = (n[x.tema] || 0) + 1; });
  assert.ok(Object.values(n).every((c) => c === 3));
  M.registrar(TEMAS, e, s.repaso.map((x, k) => ({ ...x, acierto: !(x.tema === "gustar" && k === s.repaso.findIndex((y) => y.tema === "gustar")) })), 100);
  assert.equal(M.progreso(e, "botas").nivel, 3);
  assert.equal(M.progreso(e, "gustar").nivel, 1);
});

test("las formas que falla salen mucho más", () => {
  const e = M.estadoNuevo();
  e.formas["dormir|pret|3s"] = { bien: 0, mal: 2 };
  let veces = 0, otra = 0;
  const azar = azarFijo();
  for (let i = 0; i < 60; i++) M.elegirFormas(TEMAS, e, 10, azar, "pret").forEach((x) => {
    if (x.forma.join("|") === "dormir|pret|3s") veces++;
    if (x.forma.join("|") === "correr|pret|3s") otra++;
  });
  assert.ok(veces > 40 && veces > otra * 5, `${veces} contra ${otra}`);
});

test("el repaso mezcla los temas", () => {
  const lista = ["a", "b", "c", "d"].flatMap((t) => [0, 1, 2].map((i) => ({ tema: t, i })));
  for (let s = 1; s < 50; s++) {
    const o = M.intercalar(lista, azarFijo(s));
    assert.equal(o.length, 12);
    o.forEach((x, k) => assert.ok(!k || x.tema !== o[k - 1].tema));
  }
});

test("la semana empieza en lunes y sin voz no hay dictados", () => {
  const lunes = M.numeroDeDia(new Date(2026, 11, 28));
  assert.equal(M.lunesDe(lunes), lunes);
  assert.equal(M.lunesDe(lunes - 1), lunes - 7);
  for (let s = 1; s < 20; s++) {
    const x = M.armarSesion(TEMAS, M.estadoNuevo(), 100, azarFijo(s), { sinVoz: true });
    x.leccion.forEach((q) => assert.notEqual(tema(q.tema).preguntas[q.i].tipo, "dictado"));
  }
});

test("una sesión a medias guarda lo terminado y no cuenta como día", () => {
  const temas = [{ id: "a", necesita: [], preguntas: [] }, { id: "b", necesita: [], preguntas: [] }];
  const e = M.estadoNuevo();
  e.temas = { a: { nivel: 2, paso: 0, toca: 5 }, b: { nivel: 2, paso: 0, toca: 5 } };
  const p = (tema, i) => ({ tema, i, origen: "repaso" });
  const sesion = { dia: 5, nuevo: null, repaso: [p("a", 0), p("a", 1), p("b", 0), p("b", 1)], leccion: [], borrador: "Había una vez",
    resultados: [{ ...p("a", 0), acierto: true }, { ...p("a", 1), acierto: true }, { ...p("b", 0), acierto: true }] };
  e.sesion = sesion;
  M.rescatar(temas, e, sesion);
  assert.equal(e.temas.a.nivel, 3);
  assert.equal(e.temas.b.nivel, 2);
  assert.deepEqual(e.dias, []);
  assert.equal(e.cuaderno.length, 1);
  assert.equal(e.sesion, null);
});
