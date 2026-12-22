function teeMatematiikka(maara) {
  const n = maara || TEHTAVIA.matematiikka;
  const tekijat = sekoita([
    tehtavaYhteen,
    tehtavaVahennys,
    tehtavaKerto,
    tehtavaJako,
    tehtavaJono,
    tehtavaPuuttuva,
    tehtavaSuurin
  ]);
  const ulos = [];
  const kaytetyt = new Set();
  let suoj = 0;
  while (ulos.length < n && suoj++ < 80) {
    const fn = tekijat[ulos.length % tekijat.length];
    const t = fn();
    if (!t) continue;
    if (kaytetyt.has(t.avain)) continue;
    kaytetyt.add(t.avain);
    t.laji = "matematiikka";
    t.tyyppi = t.tyyppi || "valinta";
    ulos.push(t);
  }
  return sekoita(ulos).slice(0, n);
}

function tehtavaYhteen() {
  const a = satunnais(6, 48);
  const b = satunnais(3, 36);
  const vastaus = a + b;
  const v = neljaLukua(vastaus);
  return {
    avain: "y+" + a + "+" + b,
    kysymys: "Paljonko on " + a + " + " + b + "?",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaVahennys() {
  const a = satunnais(18, 90);
  const b = satunnais(4, Math.min(40, a - 2));
  const vastaus = a - b;
  const v = neljaLukua(vastaus);
  return {
    avain: "y-" + a + "-" + b,
    kysymys: "Paljonko on " + a + " − " + b + "?",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaKerto() {
  const a = satunnais(2, 9);
  const b = satunnais(3, 10);
  const vastaus = a * b;
  const v = neljaLukua(vastaus);
  return {
    avain: "y*" + a + "*" + b,
    kysymys: "Paljonko on " + a + " × " + b + "?",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaJako() {
  const b = satunnais(2, 9);
  const vastaus = satunnais(2, 12);
  const a = b * vastaus;
  const v = neljaLukua(vastaus);
  return {
    avain: "y/" + a + "/" + b,
    kysymys: "Paljonko on " + a + " ÷ " + b + "?",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaJono() {
  const mallit = [
    function () {
      const alku = satunnais(1, 12);
      const askel = satunnais(2, 8);
      const jono = [alku, alku + askel, alku + 2 * askel, alku + 3 * askel];
      return { jono: jono, seuraava: alku + 4 * askel, selite: "+" + askel };
    },
    function () {
      const alku = satunnais(2, 6);
      const jono = [alku, alku * 2, alku * 4, alku * 8];
      return { jono: jono, seuraava: alku * 16, selite: "x2" };
    },
    function () {
      const alku = satunnais(20, 70);
      const askel = satunnais(3, 9);
      const jono = [alku, alku - askel, alku - 2 * askel, alku - 3 * askel];
      return { jono: jono, seuraava: alku - 4 * askel, selite: "-" + askel };
    },
    function () {
      const jono = [1, 4, 9, 16];
      return { jono: jono, seuraava: 25, selite: "nelio" };
    },
    function () {
      const jono = [2, 3, 5, 8];
      return { jono: jono, seuraava: 13, selite: "fibo" };
    },
    function () {
      const jono = [1, 3, 6, 10];
      return { jono: jono, seuraava: 15, selite: "kolmio" };
    },
    function () {
      const alku = satunnais(1, 5);
      const jono = [alku, alku + 1, alku + 3, alku + 6];
      return { jono: jono, seuraava: alku + 10, selite: "delta" };
    },
    function () {
      const jono = [5, 10, 15, 20];
      return { jono: jono, seuraava: 25, selite: "+5" };
    }
  ];
  const m = poimi(mallit)();
  const v = neljaLukua(m.seuraava);
  return {
    avain: "jono-" + m.jono.join("-") + "-" + m.selite,
    kysymys: "Mikä luku jatkaa jonoa?",
    esikatselu: laattaRivi(m.jono.map(String).concat(["?"]), m.jono.length),
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaPuuttuva() {
  const tyyppi = satunnais(0, 3);
  let vastaus, osat, tyhja, avain;
  if (tyyppi === 0) {
    const a = satunnais(8, 40);
    const c = satunnais(a + 5, a + 40);
    vastaus = c - a;
    osat = [String(a), "+", "□", "=", String(c)];
    tyhja = 2;
    avain = "puu+" + a + "+" + c;
  } else if (tyyppi === 1) {
    const b = satunnais(6, 30);
    const c = satunnais(b + 8, b + 45);
    vastaus = c - b;
    osat = ["□", "+", String(b), "=", String(c)];
    tyhja = 0;
    avain = "puu-a-" + b + "-" + c;
  } else if (tyyppi === 2) {
    const a = satunnais(20, 80);
    const b = satunnais(4, 25);
    const c = a - b;
    vastaus = b;
    osat = [String(a), "−", "□", "=", String(c)];
    tyhja = 2;
    avain = "puu-" + a + "-" + c;
  } else {
    const a = satunnais(2, 9);
    const b = satunnais(3, 9);
    const c = a * b;
    vastaus = a;
    osat = ["□", "×", String(b), "=", String(c)];
    tyhja = 0;
    avain = "puu*" + b + "*" + c;
  }
  const v = neljaLukua(vastaus);
  return {
    avain: avain,
    kysymys: "Mikä luku puuttuu?",
    esikatselu: laattaRivi(osat, tyhja),
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaSuurin() {
  const ilmaisut = [];
  function lisaa(txt, arvo) {
    ilmaisut.push({ txt: txt, arvo: arvo });
  }
  const a = satunnais(3, 9);
  const b = satunnais(4, 9);
  lisaa(a + " × " + b, a * b);
  const c = satunnais(10, 40);
  const d = satunnais(5, 30);
  lisaa(c + " + " + d, c + d);
  const e = satunnais(30, 90);
  const f = satunnais(5, 25);
  lisaa(e + " − " + f, e - f);
  const g = satunnais(4, 9);
  const h = g * satunnais(3, 8);
  lisaa(h + " ÷ " + g, h / g);
  /* varmista eri arvot */
  const uniq = [];
  const naytetyt = new Set();
  sekoita(ilmaisut).forEach(function (x) {
    if (!naytetyt.has(x.arvo) && uniq.length < 4) {
      naytetyt.add(x.arvo);
      uniq.push(x);
    }
  });
  while (uniq.length < 4) {
    const n = satunnais(8, 70);
    if (!naytetyt.has(n)) {
      naytetyt.add(n);
      uniq.push({ txt: String(n), arvo: n });
    }
  }
  const vaih = sekoita(uniq.slice(0, 4));
  let paras = 0;
  vaih.forEach(function (x, i) {
    if (x.arvo > vaih[paras].arvo) paras = i;
  });
  return {
    avain: "suur-" + vaih.map(function (x) { return x.txt; }).join("|"),
    kysymys: "Mikä näistä on suurin?",
    vaihtoehdot: vaih.map(function (x) { return x.txt; }),
    oikea: paras
  };
}
