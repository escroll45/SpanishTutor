// Pretend students, to see how long the course takes and how big a day gets.
// It tests the SCHEDULE, not whether anyone learns: the forgetting is made up.
const { TEMAS } = require("../content/cargar.js");
const M = require("../js/motor.js");

function azarFijo(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }

// acierto: chance of a right answer on fresh material. It grows with practice, fades with time.
function simular({ acierto, diasPorSemana, semanas = 60, semilla = 7, vacaciones }) {
  const azar = azarFijo(semilla), estado = M.estadoNuevo(), mente = {}, sesiones = [];
  let todosConocidos = null, todosDominados = null;
  for (let dia = 4; dia < 4 + semanas * 7; dia++) { // day 4 is a Monday
    if ((dia - 4) % 7 >= diasPorSemana) continue;
    if (vacaciones && dia >= vacaciones[0] && dia < vacaciones[1]) continue;
    const s = M.armarSesion(TEMAS, estado, dia, azar);
    const items = [...s.repaso, ...s.tablas, ...s.leccion];
    M.registrar(TEMAS, estado, items.map((x) => {
      const id = x.tema || x.forma.slice(0, 2).join();
      const m = mente[id] || { veces: 0, ultimo: dia };
      const fuerza = Math.min(0.97, acierto + m.veces * 0.01);
      const p = fuerza * (0.75 + 0.25 * Math.exp(-(dia - m.ultimo) / (4 + m.veces * 2)));
      mente[id] = { veces: m.veces + 1, ultimo: dia };
      return { ...x, acierto: azar() < p };
    }), dia);
    M.terminarDia(estado, dia);
    sesiones.push({ dia, n: items.length, nuevo: !!s.nuevo, pendientes: M.temasPendientes(TEMAS, estado, dia).length });
    const niveles = TEMAS.map((t) => M.progreso(estado, t.id).nivel);
    if (todosConocidos === null && niveles.every((n) => n >= 2)) todosConocidos = sesiones.length;
    if (todosDominados === null && niveles.filter((n) => n === 4).length >= TEMAS.length * 0.9) todosDominados = sesiones.length;
  }
  return { sesiones, todosConocidos, todosDominados, estado };
}

if (require.main === module) {
  const media = (l) => (l.length ? Math.round(l.reduce((a, b) => a + b, 0) / l.length) : 0);
  console.log("alumno            días/sem | todo visto (sesiones, semanas) | 90% dominado (semanas) | preguntas/día: curso, después");
  for (const [nombre, acierto] of [["le cuesta", 0.8], ["normal", 0.88], ["va rápido", 0.95]])
    for (const d of [5, 7]) {
      const rs = Array.from({ length: 15 }, (_, i) => simular({ acierto, diasPorSemana: d, semilla: 11 + i * 97 }));
      const med = (f) => { const l = rs.map(f).map((x) => (x === null ? 9999 : x)).sort((a, b) => a - b); return l[7]; };
      const c = med((r) => r.todosConocidos), m = med((r) => r.todosDominados);
      const cap = (x) => (x === 9999 ? ">60" : Math.ceil(x / d));
      console.log(nombre.padEnd(18), String(d).padEnd(8), "|", String(c).padStart(4), String(cap(c)).padStart(5), "sem".padEnd(18), "|", String(cap(m)).padStart(8), "sem".padEnd(12), "|",
        media(rs.flatMap((r) => r.sesiones.slice(0, c).map((s) => s.n))), ",", media(rs.flatMap((r) => r.sesiones.slice(c + 30, c + 90).map((s) => s.n))));
    }
}
module.exports = { simular };
