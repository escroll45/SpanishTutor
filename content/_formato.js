// How to write content. Each skill ("tema") is one tema({...}) call in a unidad-N.js file.
//
//   completa("El dragón ___ (volver) al nido.", "volvió", "pret 3s")   type the missing word(s)
//   elige("Nadie ___ que mentía.", ["sabía", "supo"], "sabía", "why")   pick one
//   dictado("Ahí hay un huevo.", "why")                                listen and write
//   arregla("Yo no hacieron nada.", "Yo no hice nada.", "why")         rewrite it correctly
//
// The third part of completa ("pret 3s") is optional: it names the tense and person so
// `npm test` can check your answer with the verb machine in js/conjugador.js.

const UNIDADES = [];
const TEMAS = [];

function unidad(n, titulo, resumen) { UNIDADES.push({ n, titulo, resumen }); }
function tema(t) { TEMAS.push({ necesita: [], ...t, unidad: UNIDADES[UNIDADES.length - 1].n }); }

function completa(q, a, forma, nota) { return { tipo: "completa", q, a, forma, nota }; }
function elige(q, opciones, a, nota) { return { tipo: "elige", q, opciones, a, nota }; }
function dictado(a, nota) { return { tipo: "dictado", q: "Escucha y escribe.", a, nota }; }
function arregla(q, a, nota) { return { tipo: "arregla", q, a, nota }; }

if (typeof module !== "undefined") {
  Object.assign(globalThis, { unidad, tema, completa, elige, dictado, arregla });
  module.exports = { UNIDADES, TEMAS };
}
