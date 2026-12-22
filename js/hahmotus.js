function matCopy(m) {
  return m.map(function (r) { return r.slice(); });
}

function kaanna90(mat) {
  const r = mat.length;
  const s = mat[0].length;
  const u = [];
  for (let x = 0; x < s; x++) {
    u[x] = [];
    for (let y = r - 1; y >= 0; y--) u[x].push(mat[y][x]);
  }
  return u;
}

function peilaa(mat) {
  return mat.map(function (rivi) { return rivi.slice().reverse(); });
}

function kaannaN(mat, n) {
  let m = matCopy(mat);
  for (let i = 0; i < n; i++) m = kaanna90(m);
  return m;
}

function muotoHtml(mat, koko) {
  const rivit = mat.length;
  const sarak = mat[0].length;
  const px = koko || 120;
  let html = '<div class="muoto-ruudukko" style="width:' + px + "px;height:" + px + "px;grid-template-columns:repeat(" + sarak + ',1fr)">';
  for (let y = 0; y < rivit; y++) {
    for (let x = 0; x < sarak; x++) {
      html += '<div class="muoto-solu ' + (mat[y][x] ? "taynna" : "tyhja") + '"></div>';
    }
  }
  html += "</div>";
  return html;
}

const HAHMO_MUODOT = [
  [
    [1, 0, 0],
    [1, 0, 0],
    [1, 1, 0]
  ],
  [
    [1, 1, 1],
    [0, 1, 0],
    [0, 1, 0]
  ],
  [
    [0, 1, 0],
    [0, 1, 0],
    [1, 1, 1]
  ],
  [
    [1, 1, 0],
    [0, 1, 0],
    [0, 1, 1]
  ],
  [
    [1, 1, 1],
    [1, 0, 0],
    [1, 0, 0]
  ],
  [
    [1, 0, 1],
    [1, 1, 1],
    [0, 0, 0]
  ],
  [
    [1, 1, 0],
    [1, 1, 0],
    [0, 1, 0]
  ],
  [
    [0, 1, 1],
    [0, 1, 0],
    [1, 1, 0]
  ]
];

function muodotSamanlaiset(a, b) {
  if (a.length !== b.length || a[0].length !== b[0].length) return false;
  for (let y = 0; y < a.length; y++) {
    for (let x = 0; x < a[0].length; x++) {
      if (a[y][x] !== b[y][x]) return false;
    }
  }
  return true;
}

function teeHahmotus(maara) {
  const n = maara || TEHTAVIA.hahmotus;
  const tekijat = [
    tehtavaKierto,
    tehtavaNeliot,
    tehtavaTaydennys,
    tehtavaPeili,
    tehtavaKierto
  ];
  const ulos = [];
  let i = 0;
  let suoj = 0;
  while (ulos.length < n && suoj++ < 40) {
    const t = tekijat[i % tekijat.length](ulos.length);
    i++;
    if (t) {
      t.laji = "hahmotus";
      t.tyyppi = t.tyyppi || "valinta";
      ulos.push(t);
    }
  }
  return ulos.slice(0, n);
}

function tehtavaKierto() {
  const pohja = poimi(HAHMO_MUODOT);
  const kierto = satunnais(1, 3);
  const oikea = kaannaN(pohja, kierto);
  const peili = peilaa(pohja);
  let vieras = poimi(HAHMO_MUODOT);
  let suoj = 0;
  while (muodotSamanlaiset(vieras, pohja) && suoj++ < 10) vieras = poimi(HAHMO_MUODOT);
  const vaaraKierto = kaannaN(vieras, satunnais(0, 3));
  const vajaa = matCopy(oikea);
  /* poista yksi täysi solu */
  ulko:
  for (let y = 0; y < vajaa.length; y++) {
    for (let x = 0; x < vajaa[0].length; x++) {
      if (vajaa[y][x]) {
        vajaa[y][x] = 0;
        break ulko;
      }
    }
  }
  const ehdokkaat = [oikea, peili, vaaraKierto, vajaa];
  const vaihtoehdotMat = [];
  ehdokkaat.forEach(function (m) {
    const sama = vaihtoehdotMat.some(function (x) { return muodotSamanlaiset(x, m); });
    if (!sama) vaihtoehdotMat.push(m);
  });
  while (vaihtoehdotMat.length < 4) {
    const extra = kaannaN(poimi(HAHMO_MUODOT), satunnais(0, 3));
    if (!vaihtoehdotMat.some(function (x) { return muodotSamanlaiset(x, extra); })) {
      vaihtoehdotMat.push(extra);
    }
  }
  const seko = sekoita(vaihtoehdotMat.slice(0, 4));
  let oikeaI = 0;
  seko.forEach(function (m, i) {
    if (muodotSamanlaiset(m, oikea)) oikeaI = i;
  });
  const vaihtoehdotMatFinal = seko;
  return {
    kysymys: "Mikä kuvio on sama, vain käännettynä?",
    esikatselu: '<div class="hahmo-kehys">' + muotoHtml(pohja, 140) + "</div>",
    vaihtoehdot: ["A", "B", "C", "D"],
    visuaalisetVaihtoehdot: vaihtoehdotMatFinal.map(function (m) { return muotoHtml(m, 110); }),
    oikea: oikeaI,
    kuvio: true
  };
}

function tehtavaNeliot() {
  const mallit = [
    { rivit: 2, sarak: 2, vastaus: 5, selite: "Neljä pientä ja yksi iso." },
    { rivit: 1, sarak: 1, vastaus: 1, selite: "Yksi neliö." },
    { rivit: 3, sarak: 3, vastaus: 14, selite: "Yhdeksän pientä, neljä 2×2 ja yksi iso." },
    { rivit: 2, sarak: 3, vastaus: 8, selite: "Kuusi pientä ja kaksi 2×2-neliötä." },
    { rivit: 1, sarak: 3, vastaus: 3, selite: "Kolme pientä neliötä vierekkäin." }
  ];
  const m = poimi(mallit);
  let ruudukko = '<div class="neliolasku" style="grid-template-columns:repeat(' + m.sarak + ',auto)">';
  for (let i = 0; i < m.rivit * m.sarak; i++) ruudukko += '<div class="ns"></div>';
  ruudukko += "</div>";
  const v = neljaLukua(m.vastaus);
  return {
    kysymys: "Kuinka monta neliötä näet?",
    esikatselu: '<div class="hahmo-kehys">' + ruudukko + "</div>",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea,
    selite: m.selite
  };
}

function kuvioSolu(sisalto, kysymys, vari) {
  if (kysymys) return '<div class="kuvio-solu kysymys">?</div>';
  if (vari || (sisalto && (sisalto.charAt(0) === "#" || sisalto.indexOf("var(") === 0))) {
    return '<div class="kuvio-solu" style="background:' + sisalto + '"></div>';
  }
  return '<div class="kuvio-solu">' + sisalto + "</div>";
}

function tehtavaTaydennys() {
  const mallit = [
    {
      ruutu: ["■", "●", "■", null],
      oikea: "●",
      vaarat: ["■", "▲", "◆"]
    },
    {
      ruutu: ["▲", "▲", "●", null],
      oikea: "●",
      vaarat: ["▲", "■", "◆"]
    },
    {
      ruutu: ["●", "■", "■", null],
      oikea: "●",
      vaarat: ["■", "▲", "◆"]
    },
    {
      ruutu: ["◆", "◆", "▲", null],
      oikea: "▲",
      vaarat: ["◆", "■", "●"]
    },
    {
      ruutu: ["teal", "kulta", "kulta", null],
      oikea: "teal",
      vaarat: ["kulta", "tiili", "metsa"],
      vari: true
    },
    {
      ruutu: ["tiili", "tiili", "teal", null],
      oikea: "teal",
      vaarat: ["tiili", "kulta", "kerma"],
      vari: true
    }
  ];
  const m = poimi(mallit);
  const varit = { teal: "var(--accent)", kulta: "var(--gold)", tiili: "var(--no)", metsa: "#1a7a45", kerma: "var(--paper)" };
  function solu(arvo, kys) {
    if (kys) return kuvioSolu("", true);
    if (m.vari) return kuvioSolu(varit[arvo] || "#ccc", false, true);
    return kuvioSolu(arvo, false);
  }
  const ruutuHtml = '<div class="kuvio-2x2">' +
    solu(m.ruutu[0], false) + solu(m.ruutu[1], false) +
    solu(m.ruutu[2], false) + solu(null, true) +
    "</div>";
  const v = neljaTekstia(m.oikea, m.vaarat);
  const vis = v.vaihtoehdot.map(function (k) {
    if (m.vari) return '<div class="kuvio-solu" style="background:' + (varit[k] || "#ccc") + ';width:64px;height:64px;margin:0 auto"></div>';
    return '<div style="font-size:2em">' + k + "</div>";
  });
  return {
    kysymys: "Mikä pala täydentää kuvion?",
    esikatselu: ruutuHtml,
    vaihtoehdot: m.vari ? ["A", "B", "C", "D"] : v.vaihtoehdot,
    visuaalisetVaihtoehdot: vis,
    oikea: v.oikea,
    kuvio: true
  };
}

function tehtavaPeili() {
  let pohja = poimi(HAHMO_MUODOT);
  let suojP = 0;
  while (muodotSamanlaiset(pohja, peilaa(pohja)) && suojP++ < 20) {
    pohja = poimi(HAHMO_MUODOT);
  }
  const oikea = peilaa(pohja);
  const kierto = kaannaN(pohja, satunnais(1, 3));
  let vieras = poimi(HAHMO_MUODOT);
  let suoj = 0;
  while ((muodotSamanlaiset(vieras, pohja) || muodotSamanlaiset(peilaa(vieras), oikea)) && suoj++ < 12) {
    vieras = poimi(HAHMO_MUODOT);
  }
  const toinen = peilaa(vieras);
  const sama = matCopy(pohja);
  const raaka = [oikea, kierto, toinen, sama];
  const vaihtoehdotMat = [];
  raaka.forEach(function (m) {
    if (!vaihtoehdotMat.some(function (x) { return muodotSamanlaiset(x, m); })) {
      vaihtoehdotMat.push(m);
    }
  });
  while (vaihtoehdotMat.length < 4) {
    const extra = kaannaN(poimi(HAHMO_MUODOT), satunnais(0, 3));
    if (!vaihtoehdotMat.some(function (x) { return muodotSamanlaiset(x, extra); })) {
      vaihtoehdotMat.push(extra);
    }
  }
  const seko = sekoita(vaihtoehdotMat.slice(0, 4));
  let oikeaI = 0;
  seko.forEach(function (m, i) {
    if (muodotSamanlaiset(m, oikea)) oikeaI = i;
  });
  const vaihtoehdotMat2 = seko;
  return {
    kysymys: "Mikä on peilikuva (vasen–oikea)?",
    esikatselu: '<div class="hahmo-kehys">' + muotoHtml(pohja, 140) + "</div>",
    vaihtoehdot: ["A", "B", "C", "D"],
    visuaalisetVaihtoehdot: vaihtoehdotMat2.map(function (m) { return muotoHtml(m, 110); }),
    oikea: oikeaI,
    kuvio: true
  };
}
