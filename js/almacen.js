// Saving. Everything stays in this browser; nothing is sent anywhere.
const LLAVE = "tutor-v2";

function cargarEstado() {
  try {
    const guardado = JSON.parse(localStorage.getItem(LLAVE));
    if (guardado && guardado.v === 2) return { ...estadoNuevo(), ...guardado };
  } catch (e) { console.warn("No pude leer el progreso guardado", e); }
  const estado = estadoNuevo();
  try { // bring over anything written in the first version of the program
    const viejo = JSON.parse(localStorage.getItem("spanishTutorState"));
    (viejo && viejo.writingEntries || []).forEach((w) =>
      estado.cuaderno.push({ dia: numeroDeDia(new Date(w.date)), tema: null, texto: w.text }));
  } catch (e) { /* there was no old version here */ }
  return estado;
}

function guardarEstado(estado) {
  try { localStorage.setItem(LLAVE, JSON.stringify(estado)); return true; }
  catch (e) { return false; }
}

function descargarCopia(estado) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(estado, null, 1)], { type: "application/json" }));
  a.download = "tutor-copia-" + new Date().toISOString().slice(0, 10) + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function leerCopia(texto) {
  const e = JSON.parse(texto);
  if (!e || e.v !== 2 || !e.temas || !Array.isArray(e.dias) || !Array.isArray(e.cuaderno)) throw new Error("no es una copia de este programa");
  return { ...estadoNuevo(), ...e };
}
