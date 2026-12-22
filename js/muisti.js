const MUISTI_SANAT = [
  "lehmä", "hevonen", "lammas", "kana", "koira", "kissa",
  "traktori", "navetta", "pelto", "aitta", "lato",
  "sauna", "kahvi", "pulla", "maito", "leipä", "voi",
  "järvi", "metsä", "koivu", "kuusi", "sade", "lumi",
  "aurinko", "omena", "peruna", "porkkana", "marja"
];

function teeMuisti(maara) {
  const n = maara || TEHTAVIA.muisti;
  const tekijat = sekoita([
    tehtavaFlashLuvut,
    tehtavaFlashSanat,
    tehtavaFlashJarjestys,
    tehtavaSimon,
    tehtavaParit
  ]);
  const ulos = [];
  let i = 0;
  let suoj = 0;
  while (ulos.length < n && suoj++ < 40) {
    const t = tekijat[i % tekijat.length](ulos.length);
    i++;
    if (t) {
      t.laji = "muisti";
      ulos.push(t);
    }
  }
  return ulos.slice(0, n);
}

function tehtavaFlashLuvut() {
  const maara = satunnais(4, 6);
  const luvut = [];
  while (luvut.length < maara) {
    const x = satunnais(1, 30);
    if (luvut.indexOf(x) === -1) luvut.push(x);
  }
  const oikea = poimi(luvut);
  const vaarat = [];
  while (vaarat.length < 5) {
    const x = satunnais(1, 35);
    if (luvut.indexOf(x) === -1 && vaarat.indexOf(x) === -1) vaarat.push(x);
  }
  const v = neljaTekstia(String(oikea), vaarat.map(String));
  return {
    tyyppi: "flash",
    kysymys: "Mikä näistä luvuista näkyi?",
    naytto: luvut.map(String),
    kesto: 3200,
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaFlashSanat() {
  const maara = satunnais(4, 5);
  const sanat = poimiMonta(MUISTI_SANAT, maara);
  const oikea = poimi(sanat);
  const vaarat = MUISTI_SANAT.filter(function (s) { return sanat.indexOf(s) === -1; });
  const v = neljaTekstia(oikea, poimiMonta(vaarat, 6));
  return {
    tyyppi: "flash",
    kysymys: "Mikä näistä sanoista näkyi?",
    naytto: sanat,
    kesto: 3400,
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaFlashJarjestys() {
  const maara = 4;
  const luvut = [];
  while (luvut.length < maara) {
    const x = satunnais(10, 49);
    if (luvut.indexOf(x) === -1) luvut.push(x);
  }
  const kohta = satunnais(0, 3);
  const sanat = ["ensimmäisenä", "toisena", "kolmantena", "viimeisenä"];
  const oikea = luvut[kohta];
  const vaarat = luvut.filter(function (_, i) { return i !== kohta; });
  while (vaarat.length < 3) {
    const x = satunnais(10, 49);
    if (luvut.indexOf(x) === -1 && vaarat.indexOf(x) === -1) vaarat.push(x);
  }
  const v = neljaTekstia(String(oikea), vaarat.map(String));
  return {
    tyyppi: "flash",
    kysymys: "Mikä luku oli " + sanat[kohta] + "?",
    naytto: luvut.map(String),
    kesto: 3500,
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaSimon(indeksi) {
  const pituus = 3 + Math.min(2, indeksi % 3);
  const jono = [];
  for (let i = 0; i < pituus; i++) jono.push(satunnais(0, 8));
  return {
    tyyppi: "simon",
    kysymys: "Toista valoisa jono.",
    jono: jono,
    oikeaTeksti: "Jono oli " + jono.map(function (n) { return n + 1; }).join("–") + " (ruudut 1–9)."
  };
}

function tehtavaParit() {
  const merkit = sekoita(["★", "●", "▲", "■", "◆", "♥"]).slice(0, 3);
  const kortit = sekoita(merkit.concat(merkit));
  return {
    tyyppi: "parit",
    kysymys: "Etsi kolme paria.",
    kortit: kortit,
    virheRaja: 3
  };
}
