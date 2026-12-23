// The verb machine. conjugar("volver", "pret", "3s") -> "volvió"
// It writes the drill questions AND checks the answers in the content files,
// so a mistyped answer in content/ gets caught by `npm test`.

const PERSONAS = { "1s": "yo", "2s": "tú", "3s": "él / ella / usted", "1p": "nosotros", "3p": "ellos / ustedes" };
const ORDEN = ["1s", "2s", "3s", "1p", "3p"];
const TIEMPOS = {
  pres: "presente", pret: "pretérito", impf: "imperfecto", fut: "futuro", cond: "condicional",
  subj: "presente de subjuntivo", impsubj: "imperfecto de subjuntivo", part: "participio"
};

// Only what is irregular is listed. {} means the verb follows every rule.
//   cambio: vowel change in the "boot"   yo: irregular yo form (present)
//   pret: strong preterite stem          fut: irregular future stem
const VERBOS = {
  gustar: {}, faltar: {}, importar: {}, encantar: {}, olvidar: {}, acabar: {}, doler: { cambio: "ue" },
  hablar: {}, gritar: {}, robar: {}, escapar: {}, inventar: {}, caminar: {}, mirar: {}, escuchar: {},
  buscar: {}, tocar: {}, sacar: {}, atacar: {}, llegar: {}, pagar: {}, apagar: {}, navegar: {}, investigar: {},
  empezar: { cambio: "ie" }, cruzar: {}, lanzar: {}, averiguar: {},
  pensar: { cambio: "ie" }, cerrar: { cambio: "ie" }, despertar: { cambio: "ie" }, contar: { cambio: "ue" },
  encontrar: { cambio: "ue" }, recordar: { cambio: "ue" }, volar: { cambio: "ue" }, jugar: { cambio: "ue" },
  soñar: { cambio: "ue" }, colgar: { cambio: "ue" },
  comer: {}, beber: {}, correr: {}, vender: {}, esconder: {}, romper: { part: "roto" },
  perder: { cambio: "ie" }, entender: { cambio: "ie" }, volver: { cambio: "ue", part: "vuelto" }, morder: { cambio: "ue" },
  vivir: {}, subir: {}, abrir: { part: "abierto" }, escribir: { part: "escrito" }, descubrir: { part: "descubierto" },
  pedir: { cambio: "i" }, seguir: { cambio: "i" }, servir: { cambio: "i" }, repetir: { cambio: "i" }, vestir: { cambio: "i" },
  sentir: { cambio: "ie" }, mentir: { cambio: "ie" }, preferir: { cambio: "ie" },
  dormir: { cambio: "ue" }, morir: { cambio: "ue", part: "muerto" },
  conocer: {}, desaparecer: {}, parecer: {}, reconocer: {}, proteger: {}, escoger: {},
  leer: {}, creer: {}, caer: { yo: "caigo" }, oír: { yo: "oigo", pres: { "2s": "oyes", "3s": "oye", "1p": "oímos", "3p": "oyen" } },
  huir: { pret1: ["hui", "huiste", "huyó", "huimos", "huyeron"] }, construir: {}, destruir: {},
  conducir: { pret: "conduj" }, traducir: { pret: "traduj" },
  tener: { yo: "tengo", cambio: "ie", pret: "tuv", fut: "tendr" },
  venir: { yo: "vengo", cambio: "ie", pret: "vin", fut: "vendr" },
  poner: { yo: "pongo", pret: "pus", fut: "pondr", part: "puesto" },
  salir: { yo: "salgo", fut: "saldr" },
  hacer: { yo: "hago", pret: "hic", fut: "har", part: "hecho" },
  decir: { yo: "digo", cambio: "i", pret: "dij", fut: "dir", part: "dicho" },
  traer: { yo: "traigo", pret: "traj" },
  poder: { cambio: "ue", pret: "pud", fut: "podr" },
  querer: { cambio: "ie", pret: "quis", fut: "querr" },
  saber: { yo: "sé", pret: "sup", fut: "sabr", subj: "sep" },
  ver: { yo: "veo", part: "visto", impf: "ve", pret1: ["vi", "viste", "vio", "vimos", "vieron"] },
  dar: { yo: "doy", pret1: ["di", "diste", "dio", "dimos", "dieron"], subjuntivo: ["dé", "des", "dé", "demos", "den"] },
  estar: { yo: "estoy", pres: { "2s": "estás", "3s": "está", "3p": "están" }, pret: "estuv", subjuntivo: ["esté", "estés", "esté", "estemos", "estén"] },
  ser: { presente: ["soy", "eres", "es", "somos", "son"], imperfecto: ["era", "eras", "era", "éramos", "eran"], pret1: ["fui", "fuiste", "fue", "fuimos", "fueron"], subj: "se" },
  ir: { presente: ["voy", "vas", "va", "vamos", "van"], imperfecto: ["iba", "ibas", "iba", "íbamos", "iban"], pret1: ["fui", "fuiste", "fue", "fuimos", "fueron"], subj: "vay" },
  haber: { presente: ["he", "has", "ha", "hemos", "han"], pret: "hub", fut: "habr", subj: "hay" }
};

const CAMBIOS = { ie: ["e", "ie"], ue: ["o", "ue"], i: ["e", "i"] };

function cambiarVocal(raiz, cambio) {
  if (!cambio) return raiz;
  if (raiz === "jug") return "jueg";
  const [de, a] = CAMBIOS[cambio];
  const i = raiz.lastIndexOf(de);
  return raiz.slice(0, i) + a + raiz.slice(i + 1);
}

// c->qu, g->gu, z->c, gu->gü keep the same SOUND in front of an e.
function antesDeE(raiz) {
  if (raiz.endsWith("gu")) return raiz.slice(0, -1) + "ü";
  if (raiz.endsWith("c")) return raiz.slice(0, -1) + "qu";
  if (raiz.endsWith("g")) return raiz + "u";
  if (raiz.endsWith("z")) return raiz.slice(0, -1) + "c";
  return raiz;
}

function conjugar(infinitivo, tiempo, persona) {
  const v = VERBOS[infinitivo];
  if (!v) throw new Error(`El verbo "${infinitivo}" no está en js/conjugador.js`);
  const n = ORDEN.indexOf(persona);
  const raiz = infinitivo.slice(0, -2);
  const tipo = infinitivo.slice(-2).replace("í", "i"); // ar, er, ir
  const esAr = tipo === "ar";
  const uir = tipo === "ir" && raiz.endsWith("u") && !raiz.endsWith("gu"); // huir yes, seguir no
  const terminaEnVocal = /[aeo]$/.test(raiz) && !esAr;

  const yoPresente = () => {
    if (v.presente) return v.presente[0];
    if (v.yo) return v.yo;
    const r = cambiarVocal(raiz, v.cambio);
    if (uir) return r + "yo";
    if (!esAr && /[aeiou]c$/.test(r)) return r.slice(0, -1) + "zco";
    if (!esAr && r.endsWith("gu")) return r.slice(0, -1) + "o";
    if (!esAr && r.endsWith("g")) return r.slice(0, -1) + "jo";
    return r + "o";
  };

  switch (tiempo) {
    case "pres": {
      if (v.presente) return v.presente[n];
      if (persona === "1s") return yoPresente();
      if (v.pres && v.pres[persona]) return v.pres[persona];
      const r = persona === "1p" ? raiz : cambiarVocal(raiz, v.cambio) + (uir ? "y" : "");
      const fin = { ar: ["", "as", "a", "amos", "an"], er: ["", "es", "e", "emos", "en"], ir: ["", "es", "e", "imos", "en"] }[tipo];
      return r + fin[n];
    }
    case "pret": {
      if (v.pret1) return v.pret1[n];
      if (v.pret) {
        if (v.pret === "hic" && persona === "3s") return "hizo";
        const ellos = v.pret.endsWith("j") ? "eron" : "ieron";
        return v.pret + ["e", "iste", "o", "imos", ellos][n];
      }
      if (esAr) return (persona === "1s" ? antesDeE(raiz) : raiz) + ["é", "aste", "ó", "amos", "aron"][n];
      if (uir) return raiz + ["í", "iste", "yó", "imos", "yeron"][n];
      if (terminaEnVocal) return raiz + ["í", "íste", "yó", "ímos", "yeron"][n];
      const tercera = persona === "3s" || persona === "3p";
      const r = tercera && tipo === "ir" ? cambioDebil(raiz, v.cambio) : raiz;
      return r + ["í", "iste", "ió", "imos", "ieron"][n];
    }
    case "impf": {
      if (v.imperfecto) return v.imperfecto[n];
      if (esAr) return raiz + ["aba", "abas", "aba", "ábamos", "aban"][n];
      return (v.impf || raiz) + ["ía", "ías", "ía", "íamos", "ían"][n];
    }
    case "fut":
      return (v.fut || infinitivo.replace("í", "i")) + ["é", "ás", "á", "emos", "án"][n];
    case "cond":
      return (v.fut || infinitivo.replace("í", "i")) + ["ía", "ías", "ía", "íamos", "ían"][n];
    case "subj": {
      if (v.subjuntivo) return v.subjuntivo[n];
      const fin = esAr ? ["e", "es", "e", "emos", "en"] : ["a", "as", "a", "amos", "an"];
      if (v.subj) return v.subj + ["a", "as", "a", "amos", "an"][n];
      let r = yoPresente().slice(0, -1);
      if (persona === "1p" && v.cambio && !v.yo) {
        r = tipo === "ir" ? cambioDebil(raiz, v.cambio) : raiz;
        if (tipo === "ir" && r.endsWith("gu")) r = r.slice(0, -1);
      }
      return (esAr ? antesDeE(r) : r) + fin[n];
    }
    case "impsubj": {
      const base = conjugar(infinitivo, "pret", "3p").slice(0, -3); // hablaron -> habla
      if (persona === "1p") return base.replace(/a$/, "á").replace(/e$/, "é") + "ramos";
      return base + ["ra", "ras", "ra", "", "ran"][n];
    }
    case "part":
      if (v.part) return v.part;
      return raiz + (esAr ? "ado" : terminaEnVocal ? "ído" : "ido");
  }
  throw new Error(`No conozco el tiempo "${tiempo}"`);
}

// pedir -> pid-, sentir -> sint-, dormir -> durm-
function cambioDebil(raiz, cambio) {
  if (!cambio) return raiz;
  const [de, a] = cambio === "ue" ? ["o", "u"] : ["e", "i"];
  const i = raiz.lastIndexOf(de);
  return raiz.slice(0, i) + a + raiz.slice(i + 1);
}

if (typeof module !== "undefined") module.exports = { conjugar, VERBOS, PERSONAS, ORDEN, TIEMPOS };
