const KIELI_PUUTTUVAT = [
  { sana: "SAUNA", i: 2, vaarat: ["O", "I", "E"] },
  { sana: "KAHVI", i: 3, vaarat: ["W", "F", "P"] },
  { sana: "LEHMÄ", i: 3, vaarat: ["N", "K", "T"] },
  { sana: "METSÄ", i: 2, vaarat: ["K", "P", "L"] },
  { sana: "JÄRVI", i: 3, vaarat: ["W", "F", "K"] },
  { sana: "TALVI", i: 3, vaarat: ["K", "P", "M"] },
  { sana: "LEIPÄ", i: 2, vaarat: ["U", "A", "O"] },
  { sana: "MAITO", i: 2, vaarat: ["K", "N", "L"] },
  { sana: "KUUSI", i: 1, vaarat: ["O", "A", "I"] },
  { sana: "KOIVU", i: 2, vaarat: ["E", "A", "Y"] },
  { sana: "PELTO", i: 2, vaarat: ["K", "N", "R"] },
  { sana: "NAVETTA", i: 2, vaarat: ["K", "P", "M"] },
  { sana: "HEVONEN", i: 2, vaarat: ["K", "P", "T"] },
  { sana: "PERUNA", i: 2, vaarat: ["K", "T", "L"] },
  { sana: "AURINKO", i: 3, vaarat: ["A", "E", "O"] },
  { sana: "TRAKTORI", i: 4, vaarat: ["D", "P", "G"] }
];

const KIELI_ANAGRAMMIT = [
  { sana: "SAUNA", vaarat: ["NAULA", "SANA", "AURA"] },
  { sana: "KAHVI", vaarat: ["KIVI", "HAKA", "VAHI"] },
  { sana: "METSÄ", vaarat: ["MÄTÄS", "SETÄ", "TEMSÄ"] },
  { sana: "KOIRA", vaarat: ["KORJA", "RAKKI", "AIRO"] },
  { sana: "KISSA", vaarat: ["KASSI", "SAKSI", "ISÄ"] },
  { sana: "MAITO", vaarat: ["TAIMI", "MOITA", "AITO"] },
  { sana: "LEIPÄ", vaarat: ["PILEÄ", "PELÄ", "ELI"] },
  { sana: "KUUSI", vaarat: ["SUKU", "UISKU", "KISU"] },
  { sana: "LUMI", vaarat: ["ILMU", "MULI", "UIMA"] },
  { sana: "PELTO", vaarat: ["LOPET", "TELPO", "POLE"] },
  { sana: "JÄRVI", vaarat: ["VÄRJÄ", "RIVI", "JÄVI"] },
  { sana: "TALVI", vaarat: ["VILTA", "LAVI", "VALTI"] },
  { sana: "OMENA", vaarat: ["NOMEA", "EMONA", "MANO"] },
  { sana: "SUOMI", vaarat: ["MUOSI", "SOIMU", "IUMO"] }
];

const KIELI_VASTAKOHDAT = [
  { sana: "iso", oikea: "pieni", vaarat: ["suuri", "leveä", "paksu"] },
  { sana: "kuuma", oikea: "kylmä", vaarat: ["lämmin", "tulinen", "kirkas"] },
  { sana: "pitkä", oikea: "lyhyt", vaarat: ["kapea", "ohut", "matala"] },
  { sana: "vanha", oikea: "nuori", vaarat: ["uusi", "ikivanha", "harmaa"] },
  { sana: "nopea", oikea: "hidas", vaarat: ["vikkelä", "kiireinen", "tarkka"] },
  { sana: "märkä", oikea: "kuiva", vaarat: ["kostea", "sateinen", "lämmin"] },
  { sana: "kova", oikea: "pehmeä", vaarat: ["jyrkkä", "vahva", "tiukka"] },
  { sana: "raskas", oikea: "kevyt", vaarat: ["iso", "paksu", "tiivis"] },
  { sana: "täysi", oikea: "tyhjä", vaarat: ["runsas", "ahdas", "valmis"] },
  { sana: "aamu", oikea: "ilta", vaarat: ["päivä", "yö", "keskipäivä"] },
  { sana: "kesä", oikea: "talvi", vaarat: ["kevät", "syksy", "helle"] },
  { sana: "päivä", oikea: "yö", vaarat: ["aamu", "ilta", "viikko"] },
  { sana: "iloinen", oikea: "surullinen", vaarat: ["väsynyt", "rauhallinen", "hiljainen"] },
  { sana: "lähellä", oikea: "kaukana", vaarat: ["vieressä", "sisällä", "alhaalla"] },
  { sana: "alku", oikea: "loppu", vaarat: ["keski", "reuna", "pohja"] }
];

const KIELI_SYNONYYMIT = [
  { sana: "iso", oikea: "suuri", vaarat: ["pieni", "kapea", "ohut"] },
  { sana: "kaunis", oikea: "nätti", vaarat: ["ruma", "harmaa", "tylsä"] },
  { sana: "väsynyt", oikea: "uupunut", vaarat: ["virkeä", "nälkäinen", "kiireinen"] },
  { sana: "vihainen", oikea: "suuttunut", vaarat: ["iloinen", "rauhallinen", "ujostunut"] },
  { sana: "lapsi", oikea: "tenava", vaarat: ["aikuinen", "vanhus", "eläin"] },
  { sana: "talo", oikea: "rakennus", vaarat: ["tie", "metsä", "pelto"] }
];

const KIELI_SANANLASKUT = [
  { alku: "Parempi pyy pivossa kuin", oikea: "kymmenen oksalla", vaarat: ["kaksi metsässä", "sata navetassa", "yksi lautasella"] },
  { alku: "Ei se pelaa joka", oikea: "pelkää", vaarat: ["nauraa", "nukkuu", "laulaa"] },
  { alku: "Oma koti kullan", oikea: "kallis", vaarat: ["kiiltävä", "kevyt", "kapea"] },
  { alku: "Parempi myöhään kuin", oikea: "ei milloinkaan", vaarat: ["liian aikaisin", "huomenna", "kiireessä"] },
  { alku: "Ei savua ilman", oikea: "tulta", vaarat: ["piippua", "saunaa", "tuulta"] },
  { alku: "Joka kuuseen kurkottaa, se", oikea: "katajaan kapsahtaa", vaarat: ["mäntyyn putoaa", "koivuun kiipeää", "kotiin kävelee"] },
  { alku: "Niin metsä vastaa kuin", oikea: "sinne huudetaan", vaarat: ["sieltä tuulee", "puut kasvavat", "lintu laulaa"] },
  { alku: "Hätä ei lue", oikea: "lakia", vaarat: ["lehteä", "karttaa", "kelloa"] },
  { alku: "Ei kahta ilman", oikea: "kolmatta", vaarat: ["neljättä", "ensimmäistä", "viidettä"] },
  { alku: "Hiljaa hyvä", oikea: "tulee", vaarat: ["menee", "nukkuu", "odottaa"] },
  { alku: "Aika parantaa", oikea: "haavat", vaarat: ["sään", "koneen", "tien"] },
  { alku: "Ei kannettu vesi kaivossa", oikea: "pysy", vaarat: ["kiehu", "jäädy", "maistu"] },
  { alku: "Tyvestä puuhun", oikea: "noustaan", vaarat: ["kaadutaan", "nukutaan", "nauretaan"] },
  { alku: "Sitä niittää mitä", oikea: "kylvää", vaarat: ["leikkaa", "syö", "ostaa"] },
  { alku: "Ei kaikki ole kultaa mikä", oikea: "kiiltää", vaarat: ["painaa", "lämpenee", "helisee"] },
  { alku: "Valheella on lyhyet", oikea: "jäljet", vaarat: ["jalat", "hiukset", "päivät"] },
  { alku: "Rehellisyys maan", oikea: "perii", vaarat: ["myy", "unohtaa", "pelkää"] },
  { alku: "Niin makaa kuin", oikea: "petaa", vaarat: ["syö", "laulaa", "sanoo"] }
];

const KIELI_OIKEINKIRJOITUS = [
  { oikea: "kahvi", vaarat: ["kahwi", "kaffi", "kahfii"] },
  { oikea: "sauna", vaarat: ["saouna", "savna", "sawna"] },
  { oikea: "Helsinki", vaarat: ["Helsincki", "Helsingi", "Helsinky"] },
  { oikea: "peruna", vaarat: ["perunna", "beruna", "perunaa"] },
  { oikea: "järvi", vaarat: ["järwi", "jarvi", "järvii"] },
  { oikea: "traktori", vaarat: ["tractori", "traktorii", "traktory"] },
  { oikea: "navetta", vaarat: ["nawetta", "naveta", "navettai"] },
  { oikea: "lehmä", vaarat: ["lechmä", "lehma", "lehmi"] },
  { oikea: "omena", vaarat: ["omenna", "omema", "omena."] },
  { oikea: "koivu", vaarat: ["koewu", "koiwu", "koifuu"] },
  { oikea: "pulla", vaarat: ["bulla", "pullaa", "pula"] },
  { oikea: "maito", vaarat: ["maitto", "maitoo", "maido"] }
];

function teeKieli(maara) {
  const n = maara || TEHTAVIA.kieli;
  const tekijat = [
    tehtavaPuuttuvaKirjain,
    tehtavaAnagrammi,
    tehtavaVastakohta,
    tehtavaSynonyymi,
    tehtavaSananlasku,
    tehtavaOikeinkirjoitus
  ];
  const kaytetyt = new Set();
  const ulos = [];
  let i = 0;
  let suoj = 0;
  while (ulos.length < n && suoj++ < 80) {
    const t = tekijat[i % tekijat.length](kaytetyt);
    i++;
    if (t) {
      t.laji = "kieli";
      t.tyyppi = "valinta";
      ulos.push(t);
    }
  }
  return ulos.slice(0, n);
}

function tehtavaPuuttuvaKirjain(kaytetyt) {
  const vapaat = KIELI_PUUTTUVAT.filter(function (x) { return !kaytetyt.has("pk-" + x.sana); });
  const x = poimi(vapaat.length ? vapaat : KIELI_PUUTTUVAT);
  kaytetyt.add("pk-" + x.sana);
  const kirjaimet = x.sana.split("");
  const oikea = kirjaimet[x.i];
  kirjaimet[x.i] = "_";
  const v = neljaTekstia(oikea, x.vaarat);
  return {
    avain: "pk-" + x.sana,
    kysymys: "Mikä kirjain puuttuu?",
    esikatselu: laattaRivi(kirjaimet, x.i),
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function sekoitaKirjaimet(sana) {
  let s = sana;
  for (let i = 0; i < 12; i++) {
    const x = sekoita(s.split("")).join("");
    if (x !== sana) return x;
  }
  return sana.split("").reverse().join("");
}

function tehtavaAnagrammi(kaytetyt) {
  const vapaat = KIELI_ANAGRAMMIT.filter(function (x) { return !kaytetyt.has("ana-" + x.sana); });
  const x = poimi(vapaat.length ? vapaat : KIELI_ANAGRAMMIT);
  kaytetyt.add("ana-" + x.sana);
  const seko = sekoitaKirjaimet(x.sana);
  const v = neljaTekstia(x.sana, x.vaarat);
  return {
    kysymys: "Mikä suomalainen sana syntyy näistä kirjaimista?",
    esikatselu: laattaRivi(seko.split(""), -1),
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaVastakohta(kaytetyt) {
  const vapaat = KIELI_VASTAKOHDAT.filter(function (x) { return !kaytetyt.has("va-" + x.sana); });
  const x = poimi(vapaat.length ? vapaat : KIELI_VASTAKOHDAT);
  kaytetyt.add("va-" + x.sana);
  const v = neljaTekstia(x.oikea, x.vaarat);
  return {
    kysymys: "Mikä on vastakohta sanalle «" + x.sana + "»?",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaSynonyymi(kaytetyt) {
  const vapaat = KIELI_SYNONYYMIT.filter(function (x) { return !kaytetyt.has("sy-" + x.sana); });
  const x = poimi(vapaat.length ? vapaat : KIELI_SYNONYYMIT);
  kaytetyt.add("sy-" + x.sana);
  const v = neljaTekstia(x.oikea, x.vaarat);
  return {
    kysymys: "Mikä on lähes sama kuin «" + x.sana + "»?",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaSananlasku(kaytetyt) {
  const vapaat = KIELI_SANANLASKUT.filter(function (x) { return !kaytetyt.has("sl-" + x.alku); });
  const x = poimi(vapaat.length ? vapaat : KIELI_SANANLASKUT);
  kaytetyt.add("sl-" + x.alku);
  const v = neljaTekstia(x.oikea, x.vaarat);
  return {
    kysymys: "Miten sananlasku jatkuu?",
    esikatselu: '<p class="ohje-pieni">«' + escapeHtml(x.alku) + " …»</p>",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaOikeinkirjoitus(kaytetyt) {
  const vapaat = KIELI_OIKEINKIRJOITUS.filter(function (x) { return !kaytetyt.has("ok-" + x.oikea); });
  const x = poimi(vapaat.length ? vapaat : KIELI_OIKEINKIRJOITUS);
  kaytetyt.add("ok-" + x.oikea);
  const vaarat = x.vaarat.filter(function (s) { return s !== x.oikea; });
  /* jos vaaroissa on vahingossa sama, täytä */
  const v = neljaTekstia(x.oikea, vaarat.concat(["xyz", "qwe"]));
  return {
    kysymys: "Mikä sanoista on kirjoitettu oikein?",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}
