// The screens. Each function draws one and returns nothing.
const pantalla = document.getElementById("pantalla");
let estado = cargarEstado();
let hoy = numeroDeDia(new Date());
const POR_ID = Object.fromEntries(TEMAS.map((t) => [t.id, t]));

// ---------- small helpers ----------
function escapar(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function enLinea(s) { return s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>"); }
// Tiny markdown: paragraphs, - lists, | tables |, **bold**, *italic*
function formato(md) {
  return escapar(md.trim()).split(/\n\s*\n/).flatMap((b) => {
    const partes = [];
    b.split("\n").forEach((l) => {
      const tipo = l.startsWith("- ") ? "ul" : l.startsWith("|") ? "table" : "p";
      if (!partes.length || partes[partes.length - 1].tipo !== tipo) partes.push({ tipo, l: [] });
      partes[partes.length - 1].l.push(l);
    });
    return partes;
  }).map(({ tipo, l }) => {
    if (tipo === "ul") return "<ul>" + l.map((x) => `<li>${enLinea(x.slice(2))}</li>`).join("") + "</ul>";
    if (tipo === "p") return `<p>${enLinea(l.join("<br>"))}</p>`;
    const filas = l.filter((x) => !/^[|\s:-]+$/.test(x)).map((x) => x.trim().slice(1, -1).split("|").map((c) => enLinea(c.trim())));
    return `<div class="tabla"><table><tr>${filas[0].map((c) => `<th>${c}</th>`).join("")}</tr>` +
      filas.slice(1).map((f) => `<tr>${f.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("") + "</table></div>";
  }).join("");
}
function fecha(dia) {
  return new Date(dia * 864e5).toLocaleDateString("es-MX", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" });
}
function pintar(html, clase) {
  pantalla.className = clase || "";
  pantalla.innerHTML = html;
  window.scrollTo(0, 0);
}
function guardar() {
  if (!guardarEstado(estado)) alert("No pude guardar tu progreso en este navegador. Descarga una copia desde el Cuaderno.");
}
function capitulosAbiertos() { return Math.min(SERIAL.capitulos.length, 1 + Math.floor(estado.dias.length / 2)); }
function plural(n, uno, varios) { return `${n} ${n === 1 ? uno : varios}`; }

const NOMBRE = { desafio: "Desafío", tablas: "Tablas" };

// ---------- Hoy ----------
function verHoy() {
  hoy = numeroDeDia(new Date());
  if (estado.sesion && estado.sesion.dia !== hoy) { rescatar(TEMAS, estado, estado.sesion); guardar(); }
  const hechos = diasEstaSemana(estado, hoy);
  const lunes = lunesDe(hoy);
  const semana = ["L", "M", "M", "J", "V", "S", "D"].map((l, i) =>
    `<li class="${hechos.includes(lunes + i) ? "hecho" : ""} ${lunes + i === hoy ? "hoy" : ""}">${l}</li>`).join("");
  const aparte = estado.sesion && estado.sesion.tipo !== "diaria"; // a challenge or a drill left half done
  const terminado = estado.dias.includes(hoy) && !estado.sesion;
  const n = capitulosAbiertos();
  const falta = estado.dias.length % 2 ? "Se abre otro capítulo después de tu próxima sesión." : "Se abre otro capítulo dentro de dos sesiones.";

  let centro;
  if (aparte) {
    centro = `<h1>${NOMBRE[estado.sesion.tipo]} a medias</h1><p>Termina eso y sigue la sesión de hoy.</p>
      <button class="principal" id="empezar">Continuar</button> <button id="dejar">Dejarlo</button>`;
  } else if (terminado) {
    centro = `<h1>Listo por hoy.</h1><p>Lo que falta se aprende mejor mañana que ahora.</p>`;
  } else {
    const s = estado.sesion || armarSesion(TEMAS, estado, hoy, Math.random, { sinVoz: !vozEspanola() });
    const tema = s.nuevo && POR_ID[s.nuevo];
    centro = `<h1>${tema ? escapar(tema.titulo) : "Día de práctica"}</h1>
      <p>${tema ? escapar(tema.en) + ". " : ""}${plural(s.repaso.length + s.tablas.length + s.leccion.length, "pregunta", "preguntas")} y un párrafo. Unos quince minutos.</p>
      <button class="principal" id="empezar">${estado.sesion ? "Continuar" : "Empezar"}</button>`;
  }
  pintar(`<section class="hoy">${centro}
      <div class="semana"><ol aria-label="Esta semana">${semana}</ol>
      <p>${hechos.length} de ${REGLAS.metaSemanal} días esta semana</p></div>
    </section>
    <section class="avance"><h2>${escapar(SERIAL.titulo)}</h2>
      <p>Capítulo ${n}: <a href="#serial/${n}">${escapar(SERIAL.capitulos[n - 1].titulo)}</a></p>
      ${n < SERIAL.capitulos.length ? `<p class="nota">${falta}</p>` : ""}</section>`);
  const dejar = document.getElementById("dejar");
  if (dejar) dejar.onclick = () => { rescatar(TEMAS, estado, estado.sesion); guardar(); verHoy(); };
  const b = document.getElementById("empezar");
  if (b) b.onclick = () => {
    if (!estado.sesion) empezarSesion(armarSesion(TEMAS, estado, hoy, Math.random, { sinVoz: !vozEspanola() }));
    seguirSesion();
  };
}

// ---------- a session ----------
// estado.sesion is saved after every answer, so closing the browser loses nothing.
function empezarSesion(s) {
  estado.sesion = { dia: s.dia, tipo: s.tipo, unidad: s.unidad, nuevo: s.nuevo, repaso: s.repaso, tablas: s.tablas, leccion: s.leccion,
    cola: [...s.repaso, ...s.tablas, ...(s.nuevo ? [{ explica: s.nuevo }] : []), ...s.leccion], hechas: 0, resultados: [], borrador: "" };
  guardar();
}
function seguirSesion() {
  const s = estado.sesion;
  if (!s) return verHoy();
  // Content can change between visits: skip anything that no longer exists.
  const existe = (x) => x.explica ? POR_ID[x.explica] : x.forma ? VERBOS[x.forma[0]] : POR_ID[x.tema] && POR_ID[x.tema].preguntas[x.i];
  s.cola = s.cola.filter(existe);
  const x = s.cola[0];
  if (x && x.explica) return verExplicacion(x.explica);
  if (x) return verPregunta(x);
  if (s.tipo !== "diaria") return cerrarSesion();
  return verParrafo();
}
function avance() {
  const s = estado.sesion, total = s.hechas + s.cola.filter((x) => !x.explica).length;
  return `<div class="progreso" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${s.hechas}"><span style="width:${total ? (100 * s.hechas) / total : 0}%"></span></div>`;
}
function verExplicacion(id) {
  const t = POR_ID[id];
  pintar(`${avance()}<article class="explica"><h1>${escapar(t.titulo)}</h1><p class="ingles">${escapar(t.en)}</p>${formato(t.explica)}
    <button class="principal" id="sigue">Entendido, a practicar</button></article>`);
  document.getElementById("sigue").onclick = () => { estado.sesion.cola.shift(); guardar(); seguirSesion(); };
}

const INSTRUCCION = { completa: "Completa la frase", elige: "Elige", dictado: "Escucha y escribe", arregla: "Escribe la frase corregida", tabla: "Conjuga" };

function verPregunta(x) {
  const p = x.forma ? preguntaDeForma(x.forma) : POR_ID[x.tema].preguntas[x.i];
  const tema = x.tema ? POR_ID[x.tema] : null;
  const buena = respuestas(p)[0];
  const texto = p.tipo === "dictado" ? "" : `<p class="frase ${p.tipo}">${escapar(p.q).replace(/_{3}/g, '<span class="hueco"></span>')}</p>`;
  const larga = p.tipo === "arregla" || p.tipo === "dictado";
  pintar(`${avance()}<form class="pregunta" autocomplete="off">
      <p class="instruccion">${INSTRUCCION[p.tipo]}</p>${texto}
      ${p.tipo === "dictado" ? `<p class="audio"><button type="button" id="oir" class="principal">Escuchar</button> <button type="button" id="lento">Más lento</button></p>` : ""}
      ${p.tipo === "elige"
        ? `<div class="opciones">${barajar(p.opciones, Math.random).map((o) => `<button type="button" data-o="${escapar(o)}">${escapar(o)}</button>`).join("")}</div>`
        : `<input id="r" type="text" lang="es" aria-label="Tu respuesta" class="${larga ? "larga" : ""}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false">
           <div class="letras">${"áéíóúüñ".split("").map((l) => `<button type="button" data-l="${l}" aria-label="Escribir ${l}">${l}</button>`).join("")}</div>
           <button class="principal" id="revisar">Revisar</button>`}
      <div id="pluma" aria-live="polite"></div></form>`);

  const form = pantalla.querySelector("form"), r = document.getElementById("r"), pluma = document.getElementById("pluma");
  let fase = "primera"; // primera -> copiar (after a miss) -> lista
  if (r) {
    r.focus();
    form.querySelectorAll("[data-l]").forEach((b) => { b.onclick = () => { r.setRangeText(b.dataset.l, r.selectionStart, r.selectionEnd, "end"); r.focus(); }; });
  }
  if (p.tipo === "dictado") {
    document.getElementById("oir").onclick = () => { decir(buena); r.focus(); };
    document.getElementById("lento").onclick = () => { decir(buena, true); r.focus(); };
    decir(buena);
  }

  function anotar(acierto) { // only the first try counts
    const s = estado.sesion;
    s.cola.shift(); s.hechas += 1;
    if (!x.otraVez) s.resultados.push({ tema: x.tema, i: x.i, forma: x.forma, origen: x.origen, acierto });
    if (!acierto && !x.otraVez && s.tipo !== "desafio") { // see it again today, a few questions later but before the explanation
      const tope = s.cola.findIndex((y) => y.explica);
      s.cola.splice(Math.min(4, tope < 0 ? s.cola.length : tope), 0, { ...x, otraVez: true });
    }
    guardar();
  }
  function lista(html) {
    fase = "lista";
    pluma.innerHTML = html + `<button class="principal" id="sigue">Siguiente</button>`;
    if (r) { r.readOnly = true; document.getElementById("revisar").hidden = true; }
    const b = document.getElementById("sigue");
    b.onclick = (e) => { e.preventDefault(); seguirSesion(); };
    b.focus();
  }
  const nota = p.nota ? `<p class="porque">${escapar(p.nota)}</p>` : "";

  function responder(dado) {
    const res = corregir(p, dado);
    const acierto = tema ? cuentaComoAcierto(res, tema) : res === "bien";
    if (fase === "primera") {
      if (!limpiar(dado)) return;
      anotar(acierto);
      if (res === "bien") return lista(`<p class="bien">Bien.</p>${nota}`);
      fase = "copiar";
      const aviso = res === "tilde" ? "Casi: revisa la tilde." : "No.";
      pluma.innerHTML = `<p class="mal">${aviso} <strong>${escapar(buena)}</strong></p>${nota}<p class="nota">${r ? "Escríbelo bien para seguir." : "Elige la correcta para seguir."}</p>`;
      if (r) { r.classList.add("tachado"); r.select(); r.addEventListener("input", () => r.classList.remove("tachado"), { once: true }); }
    } else if (fase === "copiar" && res === "bien") {
      lista(`<p class="bien">Eso.</p>${nota}`);
    } else if (fase === "copiar" && r) {
      pluma.querySelector(".nota").textContent = "Todavía no. Cópialo letra por letra.";
      r.select();
    }
  }
  form.onsubmit = (e) => { e.preventDefault(); if (r && fase !== "lista") responder(r.value); };
  form.querySelectorAll("[data-o]").forEach((b) => {
    b.onclick = () => {
      if (fase === "lista") return;
      b.classList.add(corregir(p, b.dataset.o) === "bien" ? "si" : "no");
      responder(b.dataset.o);
    };
  });
}

function verParrafo() {
  const s = estado.sesion;
  // On practice days: the last skill learned whose prompt she hasn't written on yet.
  const usados = estado.cuaderno.map((c) => c.tema);
  const conocidos = TEMAS.filter((t) => progreso(estado, t.id).nivel >= 1);
  const t = POR_ID[s.nuevo] || conocidos.reverse().find((k) => !usados.includes(k.id)) || null;
  const libre = "Sigue la historia: ¿qué crees que va a pasar en el próximo capítulo? O cuenta algo tuyo que nadie más sepa contar.";
  pintar(`${avance()}<section class="parrafo"><h1>Ahora tú</h1><p class="frase">${escapar(t ? t.escribe : libre)}</p>
    <textarea id="t" lang="es" rows="9" aria-label="Tu párrafo" spellcheck="false" autocorrect="off">${escapar(s.borrador)}</textarea>
    <p class="nota" id="cuenta"></p><button class="principal" id="sigue">Ya lo escribí</button></section>`);
  const area = document.getElementById("t"), boton = document.getElementById("sigue"), cuenta = document.getElementById("cuenta");
  const contar = () => {
    const n = area.value.trim().split(/\s+/).filter(Boolean).length;
    cuenta.textContent = n < REGLAS.minPalabras ? `${plural(n, "palabra", "palabras")}. Mínimo ${REGLAS.minPalabras}.` : plural(n, "palabra", "palabras") + ".";
    boton.disabled = n < REGLAS.minPalabras;
  };
  area.oninput = () => { s.borrador = area.value; guardar(); contar(); };
  contar(); area.focus();
  boton.onclick = () => {
    const revisa = t ? t.revisa : ["Léelo en voz alta. ¿Dónde te trabas?", "Busca tres tildes que falten."];
    pintar(`<section class="parrafo"><h1>Léelo con pluma roja</h1>
      <textarea id="t" lang="es" rows="9" aria-label="Tu párrafo" spellcheck="false" autocorrect="off">${escapar(s.borrador)}</textarea>
      <ul class="revisa">${revisa.map((x) => `<li><label><input type="checkbox"> ${escapar(x)}</label></li>`).join("")}</ul>
      <button class="principal" id="fin">Guardar en el cuaderno</button></section>`);
    const a2 = document.getElementById("t");
    a2.oninput = () => { s.borrador = a2.value; guardar(); };
    document.getElementById("fin").onclick = () => {
      estado.cuaderno.push({ dia: hoy, tema: t && t.id, texto: a2.value.trim() });
      cerrarSesion();
    };
  };
}

function cerrarSesion() {
  const s = estado.sesion, antes = capitulosAbiertos(), descanso = estado.descanso;
  const cambios = registrar(TEMAS, estado, s.resultados.filter((r) => r.forma || POR_ID[r.tema]), s.dia);
  if (s.tipo === "diaria") terminarDia(estado, s.dia); else estado.descanso = descanso;
  estado.sesion = null;
  guardar();
  const bien = s.resultados.filter((r) => r.acierto).length;
  const despues = capitulosAbiertos();
  const filas = cambios.map((c) => {
    const signo = c.despues > c.antes ? "sube" : c.despues < c.antes ? "baja" : "igual";
    return `<li class="${signo}"><span>${escapar(POR_ID[c.tema].titulo)}</span> <span>${c.bien}/${c.total}</span> <span>${NIVELES[c.despues]}</span></li>`;
  }).join("");
  pintar(`<section class="fin"><h1>${NOMBRE[s.tipo] || "Listo por hoy."}</h1>
    <p>${bien} de ${s.resultados.length} a la primera.</p><ul class="cambios">${filas}</ul>
    ${despues > antes ? `<p class="capitulo"><a class="principal" href="#serial/${despues}">Capítulo ${despues}: ${escapar(SERIAL.capitulos[despues - 1].titulo)}</a></p>` : ""}
    <p><a href="${{ desafio: "#mapa", tablas: "#tablas" }[s.tipo] || "#hoy"}">Volver</a></p></section>`);
}

// ---------- Mapa ----------
function verMapa() {
  const unidades = UNIDADES.map((u) => {
    const temas = TEMAS.filter((t) => t.unidad === u.n);
    const faltan = temas.some((t) => progreso(estado, t.id).nivel < 3);
    return `<section class="unidad"><h2>${u.n}. ${escapar(u.titulo)}</h2><p class="ingles">${escapar(u.resumen)}</p><ul>${temas.map((t) => {
      const n = progreso(estado, t.id).nivel;
      return `<li><a href="#tema/${t.id}">${escapar(t.titulo)}</a><span class="nivel n${n}">${NIVELES[n]}</span></li>`;
    }).join("")}</ul>${faltan ? `<button data-u="${u.n}">Desafío: ya me lo sé</button>` : ""}</section>`;
  }).join("");
  pintar(`<h1>Mapa</h1><p>El desafío hace tres preguntas por tema. Con tres de tres te lo saltas.</p>${unidades}`, "mapa");
  pantalla.querySelectorAll("[data-u]").forEach((b) => {
    b.onclick = () => {
      if (ocupada()) return;
      empezarSesion(armarDesafio(TEMAS, estado, Number(b.dataset.u), hoy, Math.random, { sinVoz: !vozEspanola() }));
      seguirSesion();
    };
  });
}
function ocupada() {
  const a = estado.sesion && estado.sesion.dia === hoy && estado.sesion.resultados.length > 0;
  if (a) alert("Tienes algo a medias. Termínalo primero, desde Hoy.");
  return a;
}

// ---------- Tablas: verb drill, as much as she wants ----------
const PRUEBA = ["hablar", "comer", "vivir", "tener", "decir", "ir"];
function verTablas(tiempo) {
  if (!TIEMPOS[tiempo] || tiempo === "part") tiempo = "pres";
  const tiempos = Object.keys(TIEMPOS).filter((t) => t !== "part");
  pintar(`<h1>Tablas</h1><p>Pura repetición, veinte a la vez. Las que fallas regresan más seguido.</p>
    <p class="tiempos">${tiempos.map((t) => `<a href="#tablas/${t}" ${t === tiempo ? 'aria-current="page"' : ""}>${escapar(TIEMPOS[t])}</a>`).join("")}</p>
    <div class="tabla"><table><tr><th></th>${PRUEBA.map((v) => `<th>${v}</th>`).join("")}</tr>${ORDEN.map((p) =>
      `<tr><th>${escapar(PERSONAS[p])}</th>${PRUEBA.map((v) => `<td>${escapar([].concat(conjugar(v, tiempo, p))[0])}</td>`).join("")}</tr>`).join("")}</table></div>
    <button class="principal" id="veinte">Veinte sin mirar</button>`);
  document.getElementById("veinte").onclick = () => {
    if (ocupada()) return;
    empezarSesion({ dia: hoy, tipo: "tablas", nuevo: null, repaso: [], leccion: [], tablas: elegirFormas(TEMAS, estado, 20, Math.random, tiempo) });
    seguirSesion();
  };
}
function verTema(id) {
  const t = POR_ID[id];
  if (!t) return verMapa();
  pintar(`<article class="explica"><h1>${escapar(t.titulo)}</h1><p class="ingles">${escapar(t.en)} · ${NIVELES[progreso(estado, id).nivel]}</p>${formato(t.explica)}<p><a href="#mapa">Volver al mapa</a></p></article>`);
}

// ---------- Serial ----------
function verSerial(n) {
  const abiertos = capitulosAbiertos();
  if (!n || n > abiertos || n < 1) {
    pintar(`<h1>${escapar(SERIAL.titulo)}</h1><ol class="indice">${SERIAL.capitulos.slice(0, abiertos).map((c, i) =>
      `<li><a href="#serial/${i + 1}">${escapar(c.titulo)}</a></li>`).join("")}</ol>
      <p class="nota">${abiertos < SERIAL.capitulos.length ? `${abiertos} de ${SERIAL.capitulos.length} capítulos. Se abre uno cada dos sesiones.` : escapar(SERIAL.final)}</p>`);
    return;
  }
  const c = SERIAL.capitulos[n - 1];
  pintar(`<article class="capitulo-texto"><p class="nota">Capítulo ${n}</p><h1>${escapar(c.titulo)}</h1>${formato(c.texto)}
    ${n === SERIAL.capitulos.length ? `<p class="nota">${escapar(SERIAL.final)}</p>` : ""}
    <p class="pasos">${n > 1 ? `<a href="#serial/${n - 1}">Anterior</a>` : ""} ${n < abiertos ? `<a href="#serial/${n + 1}">Siguiente</a>` : ""} <a href="#serial">Índice</a>
    ${vozEspanola() ? `<button id="leer">Leer en voz alta</button>` : ""}</p></article>`);
  const b = document.getElementById("leer");
  if (b) b.onclick = () => decir(c.texto);
}

// ---------- Cuaderno ----------
function verCuaderno() {
  const paginas = estado.cuaderno.slice().reverse().map((p) =>
    `<article class="pagina"><h2>${fecha(p.dia)}</h2>${p.tema && POR_ID[p.tema] ? `<p class="nota">${escapar(POR_ID[p.tema].titulo)}</p>` : ""}<p class="escrito">${escapar(p.texto)}</p></article>`).join("");
  pintar(`<h1>Cuaderno</h1><p>Todo lo que has escrito. Dale una página a alguien que hable español y una pluma roja.</p>
    ${paginas || `<p class="nota">Todavía está vacío. Tu primer párrafo llega al final de la sesión de hoy.</p>`}
    <section class="copia"><h2>Copia de seguridad</h2><p>Tu progreso vive solo en este navegador. Guarda una copia de vez en cuando.</p>
    <button id="bajar">Descargar copia</button> <label class="boton">Recuperar copia<input type="file" id="subir" accept=".json,application/json"></label></section>`);
  document.getElementById("bajar").onclick = () => descargarCopia(estado);
  document.getElementById("subir").onchange = async (e) => {
    try {
      const nuevo = leerCopia(await e.target.files[0].text());
      if (confirm("Esto reemplaza el progreso de este navegador por el de la copia. ¿Seguimos?")) { estado = nuevo; guardar(); verCuaderno(); }
    } catch (err) { alert("No pude leer ese archivo: " + err.message); }
  };
}

// ---------- moving between screens ----------
function ir() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  const [ruta, dato] = (location.hash.slice(1) || "hoy").split("/");
  document.querySelectorAll("#menu a").forEach((a) => {
    if (a.getAttribute("href") === "#" + (ruta === "tema" ? "mapa" : ruta)) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  ({ hoy: verHoy, mapa: verMapa, tablas: () => verTablas(dato), tema: () => verTema(dato), serial: () => verSerial(Number(dato)), cuaderno: verCuaderno }[ruta] || verHoy)();
}
window.addEventListener("hashchange", ir);
ir();
