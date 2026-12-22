# Jumppatuokio

Rauhallinen suomenkielinen aivojumppa koti-iltaan.

**v0.3** – kosketuskäyttö, tulosnäytön napit ylhäällä, sama UI kuin Tietotuokiossa.

Tarkoitettu Mikko Jokisen vanhemmille. Viisi minipeliä: matematiikka, muisti, kieli, logiikka ja hahmotus – sekä viisiottelu, jossa jumpataan kaikkia.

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

## Proxmox

Docker Compose taustalle, portti 8081.
Nginx LXC: kopioi tiedostot verkkopalvelimen juureen.

## Pelin kulku

- Valitse laji. Viisiottelu on pääpeli: kaksi tehtävää kustakin viidestä lajista.
- Väärä vastaus ei oletuksena katkaise tuokiota – tämä on harjoittelua.
- Lopussa näkyvät pisteet, tarkkuus ja tasonimi. Viisiottelussa myös viisi lajipalkkia.
- Ennätykset tallentuvat tälle laitteelle, lajeittain.

## Asetukset

Etusivun Asetukset: tekstin koko, äänet, ajastin, ja valinnainen «päättyy väärään».


## v0.3

Kosketus ensin: isommat napit, ei iOS-zoomia kentissä, turvallinen alue (safe-area).
Tulosnäytössä «Pelaa uudestaan!» ja «Etusivulle» ovat ylhäällä ja pysyvät näkyvissä
vieritettäessä. Ulkoasu vastaa Tietotuokiota (nimisirut, aikakortit, Asetusten nimimerkit).

Nimimerkit-kohdassa voi muokata viittä nimipaikkaa (lisää, poista, järjestä).
Enintään 12 merkkiä. Tyhjä paikka on sallittu. Tallennus avaimella `jumppatuokio_nimet`.

## Tiedostot

index.html, css/tyyli.css, js/, Dockerfile, docker-compose.yml, nginx.conf.
