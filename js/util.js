function satunnais(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function sekoita(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}

function poimi(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function poimiMonta(arr, n) {
  return sekoita(arr).slice(0, n);
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function neljaLukua(oikea) {
  const set = new Set([oikea]);
  let suoj = 0;
  const span = Math.max(3, Math.round(Math.abs(oikea) * 0.25) || 4);
  while (set.size < 4 && suoj++ < 100) {
    const d = satunnais(1, span);
    const merkki = Math.random() < 0.5 ? -1 : 1;
    const v = oikea + merkki * d;
    if (v !== oikea && v >= 0) set.add(v);
  }
  let lisa = 1;
  while (set.size < 4) {
    const v = oikea + lisa;
    if (v >= 0) set.add(v);
    lisa++;
  }
  const vaih = sekoita(Array.from(set));
  return {
    vaihtoehdot: vaih.map(String),
    oikea: vaih.indexOf(oikea)
  };
}

function neljaTekstia(oikea, vaarat) {
  const uniq = [];
  const nayt = String(oikea);
  uniq.push(nayt);
  sekoita(vaarat).forEach(function (v) {
    const s = String(v);
    if (s !== nayt && uniq.indexOf(s) === -1) uniq.push(s);
  });
  let i = 1;
  while (uniq.length < 4) {
    const s = nayt + String.fromCharCode(65 + i);
    if (uniq.indexOf(s) === -1) uniq.push(s);
    i++;
  }
  const vaih = sekoita(uniq.slice(0, 4));
  return {
    vaihtoehdot: vaih,
    oikea: vaih.indexOf(nayt)
  };
}

function laattaRivi(osat, tyhjaIndeksi) {
  return '<div class="laatta-rivi">' + osat.map(function (osa, i) {
    const luokka = i === tyhjaIndeksi ? "laatta tyhja" : "laatta";
    return '<span class="' + luokka + '">' + escapeHtml(osa) + "</span>";
  }).join("") + "</div>";
}

let _audioCtx = null;
function audioCtx() {
  if (!_audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    _audioCtx = new AC();
  }
  return _audioCtx;
}

function soitaAani(taajuus, kesto, tyyppi) {
  if (!window.jumppaAsetukset || !jumppaAsetukset.sound) return;
  try {
    const ctx = audioCtx();
    if (!ctx) return;
    if (ctx.state === "suspended") ctx.resume();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = tyyppi || "sine";
    o.frequency.value = taajuus;
    g.gain.setValueAtTime(0.07, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + kesto);
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + kesto);
  } catch (e) { /* hiljaa */ }
}

function soitaOikein() {
  soitaAani(523, 0.12);
  setTimeout(function () { soitaAani(659, 0.16); }, 90);
}

function soitaVaarin() {
  soitaAani(196, 0.22, "triangle");
}

function soitaNaps() {
  soitaAani(440, 0.08);
}

function tasoNimi(osuus) {
  if (osuus >= 0.95) return { id: "mestari", nimi: "Aivomestari" };
  if (osuus >= 0.8) return { id: "terava", nimi: "Teräväpäinen" };
  if (osuus >= 0.6) return { id: "virkea", nimi: "Virkeä mieli" };
  if (osuus >= 0.4) return { id: "vauhti", nimi: "Hyvä vauhti" };
  return { id: "alku", nimi: "Alkuverryttely" };
}

function naytaNakyma(id) {
  document.querySelectorAll(".nakyma").forEach(function (el) {
    el.classList.toggle("piilossa", el.id !== id);
  });
}

function kaytaFonttia(asteikko) {
  document.documentElement.setAttribute("data-fontti", asteikko || "suuri");
}
