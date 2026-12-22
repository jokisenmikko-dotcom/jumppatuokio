# Jumppatuokio

Rauhallinen suomenkielinen aivojumppa koti-iltaan.

**v0.4** – runsaasti uutta suomenkielistä sisältöä kaikkiin viiteen lajiin sekä uusi Päivän haaste -tila.

Tarkoitettu Mikko Jokisen vanhemmille. Viisi minipeliä: matematiikka, muisti, kieli, logiikka ja hahmotus – sekä Viisiottelu ja päivittäin vaihtuva Päivän haaste.

## Pelaaminen

1. Pura zip-tiedosto.
2. Avaa `index.html` selaimessa. Pelkkä tiedosto riittää, verkkoa ei tarvita.
3. Tai paikallinen http-palvelin porttiin 8081:

```bash
python3 -m http.server 8081
```

Sitten osoite selaimessa: http://localhost:8081

Etusivulla valitaan **Ilman aikarajaa** (oletus) tai **Aikaraja**. Nimimerkki ja viimeksi käytetyt nimet jäävät selaimeen.

## Docker

Samaan tapaan kuin Tietotuokio, mutta portti **8081** (Tietotuokio voi olla 8080).

```bash
docker compose up -d --build
```

Peli aukeaa osoitteessa http://localhost:8081

## Pelin kulku

- Valitse laji. **Viisiottelu** on pääpeli: kaksi tehtävää kustakin viidestä lajista.
- **Päivän haaste** arpoo saman 10 tehtävän setin koko päiväksi.
- Väärä vastaus ei oletuksena katkaise tuokiota – tämä on harjoittelua.
- Lopussa näkyvät pisteet, tarkkuus ja tasonimi. Viisiottelussa ja Päivän haasteessa myös viisi lajipalkkia.
- Ennätykset tallentuvat tälle laitteelle, lajeittain.

## v0.4

- **Kieli:** 340 käsin tarkistettua tehtävää (puuttuva kirjain, anagrammit, vastakohdat, synonyymit, sananlaskut, oikeinkirjoitus sekä uudet yhdyssanat).
- **Hahmotus:** 24 muotoa (3×3 ja 4×4), 12 neliölaskua, 24 kuviotäydennystä (2×2 ja 3×3), 16 uutta palapelikolotehtävää sekä palikoiden laskeminen.
- **Muisti:** 120 teemoitettua sanaa (6 arjen teemaa), 8 symboliteemaa (57 merkkiä), 3 ja 4 parin muistipelit sekä uudet puuttuvan sanan ja kuvamuistin kierrokset.
- **Matematiikka:** 11 tehtävätyyppiä, 18 lukujonomallia, 30 suomalaista arkielämän sanallista laskua, kaksivaiheiset päässälaskut, pienimmän etsiminen ja pyöristysarviointi.
- **Logiikka:** 214 tehtävää (oudot luvut ja sanat, kuvio- ja värijonot, jos–niin-päättelyt, lukujonot sekä uudet sanaparianalogiat ja järjestyspulmat).
- **Päivän haaste:** päivämäärään sidottu 10 tehtävän yhteissetti.

## v0.3

Kosketus ensin: isommat napit, ei iOS-zoomia kentissä, turvallinen alue (safe-area).
Tulosnäytössä «Pelaa uudestaan!» ja «Etusivulle» ovat ylhäällä ja pysyvät näkyvissä vieritettäessä.

## Tiedostot

index.html, css/tyyli.css, js/, Dockerfile, docker-compose.yml, nginx.conf.
