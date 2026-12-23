// Reading aloud, with whatever Spanish voice the device has. Mexican first.
function vozEspanola() {
  if (!("speechSynthesis" in window)) return null;
  const voces = speechSynthesis.getVoices().filter((v) => /^es/i.test(v.lang));
  const de = (r) => voces.find((v) => r.test(v.lang));
  return de(/^es[-_]MX/i) || de(/^es[-_](US|419)/i) || voces[0] || null;
}
function decir(texto, lento) {
  const voz = vozEspanola();
  if (!voz) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(texto);
  u.voice = voz; u.lang = voz.lang; u.rate = lento ? 0.6 : 0.92;
  speechSynthesis.speak(u);
}
if ("speechSynthesis" in window) speechSynthesis.getVoices(); // some browsers load voices late
