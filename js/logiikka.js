function teeLogiikka(maara) {
  const n = maara || TEHTAVIA.logiikka;
  const tekijat = [
    tehtavaOutoLuku,
    tehtavaOutoSana,
    tehtavaKuvioJono,
    tehtavaJosNiin,
    tehtavaVariJono,
    tehtavaLukuJonoLogiikka
  ];
  const kaytetyt = new Set();
  const ulos = [];
  let i = 0;
  let suoj = 0;
  while (ulos.length < n && suoj++ < 80) {
    const t = tekijat[i % tekijat.length](kaytetyt);
    i++;
    if (t) {
      t.laji = "logiikka";
      t.tyyppi = t.tyyppi || "valinta";
      ulos.push(t);
    }
  }
  return ulos.slice(0, n);
}

function tehtavaOutoLuku(kaytetyt) {
  const mallit = [
    { joukko: ["2", "4", "6", "9"], oikea: "9", selite: "9 on pariton, muut parillisia." },
    { joukko: ["3", "6", "9", "10"], oikea: "10", selite: "10 ei ole kolmella jaollinen." },
    { joukko: ["11", "13", "17", "15"], oikea: "15", selite: "15 ei ole alkuluku." },
    { joukko: ["10", "20", "30", "35"], oikea: "35", selite: "35 ei ole kymmenen monikerta." },
    { joukko: ["1", "4", "9", "12"], oikea: "12", selite: "12 ei ole neliöluku." },
    { joukko: ["5", "10", "15", "18"], oikea: "18", selite: "18 ei ole viidellä jaollinen." },
    { joukko: ["2", "3", "5", "8"], oikea: "8", selite: "8 ei ole alkuluku." },
    { joukko: ["7", "14", "21", "25"], oikea: "25", selite: "25 ei ole seitsemällä jaollinen." }
  ];
  const vapaat = mallit.filter(function (m) { return !kaytetyt.has("ol-" + m.oikea + m.joukko.join()); });
  const m = poimi(vapaat.length ? vapaat : mallit);
  kaytetyt.add("ol-" + m.oikea + m.joukko.join());
  const seko = sekoita(m.joukko);
  return {
    kysymys: "Mikä luku ei kuulu joukkoon?",
    esikatselu: laattaRivi(seko, -1),
    vaihtoehdot: seko,
    oikea: seko.indexOf(m.oikea),
    selite: m.selite
  };
}

function tehtavaOutoSana(kaytetyt) {
  const mallit = [
    { joukko: ["koira", "kissa", "hevonen", "traktori"], oikea: "traktori", selite: "Traktori ei ole eläin." },
    { joukko: ["omena", "päärynä", "banaani", "porkkana"], oikea: "porkkana", selite: "Porkkana on juures, muut hedelmiä." },
    { joukko: ["maito", "voi", "juusto", "leipä"], oikea: "leipä", selite: "Leipä ei ole maitotuote." },
    { joukko: ["kesä", "talvi", "kevät", "maanantai"], oikea: "maanantai", selite: "Maanantai on viikonpäivä, muut vuodenaikoja." },
    { joukko: ["punainen", "sininen", "vihreä", "ympyrä"], oikea: "ympyrä", selite: "Ympyrä on muoto, muut värejä." },
    { joukko: ["saha", "vasara", "naula", "kahvi"], oikea: "kahvi", selite: "Kahvi ei ole työkalu tai tarvike." },
    { joukko: ["koivu", "kuusi", "mänty", "lammas"], oikea: "lammas", selite: "Lammas ei ole puu." },
    { joukko: ["sauna", "lauta", "kiuas", "lehmä"], oikea: "lehmä", selite: "Lehmä ei kuulu saunaan." },
    { joukko: ["haarukka", "veitsi", "lusikka", "lapio"], oikea: "lapio", selite: "Lapio ei ole ruokailuväline." },
    { joukko: ["auto", "pyörä", "traktori", "tuoli"], oikea: "tuoli", selite: "Tuoli ei ole kulkuneuvo." }
  ];
  const vapaat = mallit.filter(function (m) { return !kaytetyt.has("os-" + m.oikea); });
  const m = poimi(vapaat.length ? vapaat : mallit);
  kaytetyt.add("os-" + m.oikea);
  const seko = sekoita(m.joukko);
  return {
    kysymys: "Mikä ei kuulu joukkoon?",
    vaihtoehdot: seko,
    oikea: seko.indexOf(m.oikea),
    selite: m.selite
  };
}

function tehtavaKuvioJono(kaytetyt) {
  const mallit = [
    { jono: ["■", "▲", "■", "▲"], seuraava: "■", vaarat: ["▲", "●", "◆"] },
    { jono: ["●", "●", "○", "●"], seuraava: "●", vaarat: ["○", "■", "▲"] },
    { jono: ["▲", "▲", "■", "▲"], seuraava: "▲", vaarat: ["■", "●", "◆"] },
    { jono: ["◆", "■", "◆", "■"], seuraava: "◆", vaarat: ["■", "▲", "●"] },
    { jono: ["■", "■", "▲", "■"], seuraava: "■", vaarat: ["▲", "●", "◆"] },
    { jono: ["○", "●", "○", "●"], seuraava: "○", vaarat: ["●", "■", "▲"] },
    { jono: ["▲", "●", "▲", "●"], seuraava: "▲", vaarat: ["●", "■", "◆"] },
    { jono: ["■", "▲", "●", "■"], seuraava: "▲", vaarat: ["●", "■", "◆"] }
  ];
  const vapaat = mallit.filter(function (m) { return !kaytetyt.has("kj-" + m.jono.join()); });
  const m = poimi(vapaat.length ? vapaat : mallit);
  kaytetyt.add("kj-" + m.jono.join());
  const v = neljaTekstia(m.seuraava, m.vaarat);
  return {
    kysymys: "Mikä kuvio jatkaa jonoa?",
    esikatselu: '<div class="jono-merkit">' + m.jono.map(function (x) {
      return '<span class="jono-merkki">' + x + "</span>";
    }).join("") + '<span class="jono-merkki">?</span></div>',
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea,
    kuvioTeksti: true
  };
}

function tehtavaJosNiin(kaytetyt) {
  const mallit = [
    {
      kysymys: "Jos kaikki kissat ovat eläimiä ja Misu on kissa, niin…",
      oikea: "Misu on eläin",
      vaarat: ["Misu on koira", "Kaikki eläimet ovat kissoja", "Misu ei ole eläin"]
    },
    {
      kysymys: "Jos sataa, maa kastuu. Nyt sataa. Mitä tästä seuraa?",
      oikea: "Maa kastuu",
      vaarat: ["Maa kuivuu", "Aurinko paistaa", "Sade loppuu"]
    },
    {
      kysymys: "Kaikki lehmät syövät heinää. Mansikki on lehmä. Mitä tästä seuraa?",
      oikea: "Mansikki syö heinää",
      vaarat: ["Mansikki on hevonen", "Heinä on lehmä", "Mansikki ei syö"]
    },
    {
      kysymys: "Jos traktori on navetan edessä ja äijä istuu traktorissa, niin…",
      oikea: "Äijä on navetan edessä",
      vaarat: ["Traktori on navetassa", "Äijä on pellolla", "Navetta on traktorissa"]
    },
    {
      kysymys: "Jokainen neliö on nelikulmio. Tämä kuvio on neliö. Siis…",
      oikea: "Kuvio on nelikulmio",
      vaarat: ["Kuvio on ympyrä", "Kaikki nelikulmiot ovat neliöitä", "Kuvio on kolmio"]
    },
    {
      kysymys: "Jos kahvi on kuumaa, sitä ei juoda heti. Kahvi on kuumaa. Siis…",
      oikea: "Sitä ei juoda heti",
      vaarat: ["Kahvi on kylmää", "Sitä juodaan heti", "Kuppi on tyhjä"]
    },
    {
      kysymys: "Kaikki koivut ovat puita. Pihamme kasvi on koivu. Siis…",
      oikea: "Pihamme kasvi on puu",
      vaarat: ["Pihamme kasvi on kuusi", "Kaikki puut ovat koivuja", "Pihalla ei ole puita"]
    },
    {
      kysymys: "Jos lamppu palaa, huoneessa on valoa. Lamppu palaa. Siis…",
      oikea: "Huoneessa on valoa",
      vaarat: ["Huone on pimeä", "Lamppu on rikki", "Ikkuna on auki"]
    }
  ];
  const vapaat = mallit.filter(function (m) { return !kaytetyt.has("jn-" + m.kysymys); });
  const m = poimi(vapaat.length ? vapaat : mallit);
  kaytetyt.add("jn-" + m.kysymys);
  const v = neljaTekstia(m.oikea, m.vaarat);
  return {
    kysymys: m.kysymys,
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaVariJono(kaytetyt) {
  const mallit = [
    { jono: ["teal", "kulta", "teal", "kulta"], seuraava: "teal", vaarat: ["kulta", "tiili", "metsa"] },
    { jono: ["tiili", "tiili", "teal", "tiili"], seuraava: "tiili", vaarat: ["teal", "kulta", "kerma"] },
    { jono: ["kulta", "teal", "metsa", "kulta"], seuraava: "teal", vaarat: ["kulta", "tiili", "kerma"] },
    { jono: ["metsa", "kulta", "metsa", "kulta"], seuraava: "metsa", vaarat: ["kulta", "teal", "tiili"] }
  ];
  const vapaat = mallit.filter(function (m) { return !kaytetyt.has("vj-" + m.jono.join()); });
  const m = poimi(vapaat.length ? vapaat : mallit);
  kaytetyt.add("vj-" + m.jono.join());
  function pallo(luokka) {
    return '<span class="vari-pallo ' + luokka + '"></span>';
  }
  const nimet = { teal: "vihreä", kulta: "keltainen", tiili: "punainen", metsa: "tummanvihreä", kerma: "vaalea" };
  const v = neljaTekstia(m.seuraava, m.vaarat);
  return {
    kysymys: "Mikä väri jatkaa jonoa?",
    esikatselu: '<div class="jono-merkit">' + m.jono.map(function (c) {
      return '<span class="jono-merkki">' + pallo(c) + "</span>";
    }).join("") + '<span class="jono-merkki">?</span></div>',
    vaihtoehdot: v.vaihtoehdot.map(function (k) { return nimet[k] || k; }),
    oikea: v.oikea,
    visuaalisetVaihtoehdot: v.vaihtoehdot.map(function (k) {
      return '<span class="logiikka-vaihtoehto">' + pallo(k) + "</span>";
    }),
    kuvio: true
  };
}

function tehtavaLukuJonoLogiikka(kaytetyt) {
  const mallit = [
    { jono: [2, 4, 6, 8], seuraava: 10 },
    { jono: [3, 6, 9, 12], seuraava: 15 },
    { jono: [10, 9, 8, 7], seuraava: 6 },
    { jono: [1, 2, 4, 8], seuraava: 16 },
    { jono: [5, 10, 15, 20], seuraava: 25 },
    { jono: [1, 1, 2, 3], seuraava: 5 },
    { jono: [4, 8, 12, 16], seuraava: 20 },
    { jono: [9, 7, 5, 3], seuraava: 1 }
  ];
  const vapaat = mallit.filter(function (m) { return !kaytetyt.has("lj-" + m.jono.join()); });
  const m = poimi(vapaat.length ? vapaat : mallit);
  kaytetyt.add("lj-" + m.jono.join());
  const v = neljaLukua(m.seuraava);
  return {
    kysymys: "Mikä luku jatkaa jonoa?",
    esikatselu: laattaRivi(m.jono.map(String).concat(["?"]), m.jono.length),
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}
