/**
 * Jumppatuokio – tiedostotason oletukset.
 * Asetukset-näkymä ja etusivun aikavalinta tallentuvat selaimeen.
 *
 * timePerQuestionSec: 0 = ei aikarajaa (suositus, etusivun oletus).
 */
const JUMPPA_OLETUKSET = {
  timePerQuestionSec: 0,
  lastTimedSeconds: 20,
  fontScale: "suuri",
  sound: true,
  endOnMiss: false,
  playerName: ""
};

const VARASTO = {
  asetukset: "jumppatuokio_asetukset",
  ennatykset: "jumppatuokio_ennatykset",
  nimet: "jumppatuokio_nimet"
};

const AIKA_VAIHTOEHDOT = [15, 20, 30, 45, 60];

const NIMI_MAX = 12;
const NIMET_MAX = 5;

const LAJIT = [
  { id: "viisiottelu", nimi: "Viisiottelu", selite: "Pieni setti kaikista viidestä", ikoni: "★" },
  { id: "matematiikka", nimi: "Matematiikka", selite: "Laskut ja lukujonot", ikoni: "∑" },
  { id: "muisti", nimi: "Muisti", selite: "Numerot, sanat ja jonot", ikoni: "◉" },
  { id: "kieli", nimi: "Kieli", selite: "Sanat ja sananlaskut", ikoni: "A" },
  { id: "logiikka", nimi: "Logiikka", selite: "Päättely ja kuviot", ikoni: "◇" },
  { id: "hahmotus", nimi: "Hahmotus", selite: "Muodot, kierto ja peili", ikoni: "△" }
];

const LAJI_NIMET = {
  viisiottelu: "Viisiottelu",
  matematiikka: "Matematiikka",
  muisti: "Muisti",
  kieli: "Kieli",
  logiikka: "Logiikka",
  hahmotus: "Hahmotus"
};

const TEHTAVIA = {
  matematiikka: 10,
  muisti: 9,
  kieli: 10,
  logiikka: 10,
  hahmotus: 8,
  viisiotteluPer: 2
};

const PISTE_ILMAN = 100;
const PISTE_AJALLA_MIN = 70;
const PISTE_AJALLA_MAX = 100;
