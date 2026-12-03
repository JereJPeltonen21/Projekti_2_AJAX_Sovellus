# JunaAikataulu

**Tekijä(t):** Jere Peltonen

## Projektisuunnitelma

### Projektin idea

Sivulla pystyy katsomaan junian aikataulua neljältä asemalta.

### Suunnitellut toiminnot

- Hakee tietoa fintraffic sivulta API avulla
- Lisää tiedot taulukkoon
- Tarkat aikataulut ja viivästykset asemilta

## Verkkolinkit

- **Julkaistu sovellus:** [JunaAikataulu](https://jerejpeltonen21.github.io/Projekti_2_AJAX_Sovellus/)
- **GitHub-repositorio:** [Projekti_2_AJAX_Sovellus](https://github.com/JereJPeltonen21/Projekti_2_AJAX_Sovellus)
- **Projektin videoesittely:** [Projekti 2 video](https://youtu.be/wFT5pM5UfTI)

## Tietoja sovelluksesta

**[JunaAikataulu]** on verkkosovellus, joka näyttää tarkat aikataulut ja tiedot neljältä eri asemalta (Helsinki, Pasila, Tampare ja Turku)

## Teknologiat

- HTML – sivun rakenne
- Tailwind – ulkoasu ja asettelu
- JavaScript – toiminnallisuus, DOM-skriptaus ja lomakkeiden validointi
- AJAX - hakea tietoa valitusta API:sta
- JSON

## Tietolähde / API

Tässä projektissa käytetään Fintraffic Digitraffic -API Suomen rautatieliikennettä koskevien reaaliaikaisten tietojen hakemiseen.

APIn kautta haetaan seuraavia tietoja:

- Juna-aikataulut

- Junien numerot ja tyypit

- Asematiedot

- Suunnitellut ja toteutuneet saapumis- ja lähtöajat

- Laituri- ja raidetiedot

- Junien myöhästymiset (jos saatavilla)

## Sovelluksen käyttö

Valitse asema dropdown menusta aseman, sitten sivu Digitraffic sivulta tulevien/menevien junien aikataulut asemalla.

## Sovelluksen käynnistäminen paikallisesti

1. Kloonaa tai lataa tämä repositorio omalle koneellesi.
2. Avaa projektikansio.
3. Avaa `index.html` selaimessa.

## Kuvakaappaukset

![Kuvakaappaus sovelluksesta](JunaAikatauluSIvu.png)

## Tunnetut virheet / puutteet

**Ei tunnettuja virheitä.**

## Työn jakautuminen

- Jere Peltonen

## Oma arvio ja oppimisen reflektointi

- Missä onnistuin?
    - Sain tehtyä lyhyessä ajassa koska pysyvä deadline on liian lävellä.
- Mikä oli haastavaa?
    - Isoin haaste johon törmäsin projektin aikana oli löytyy api joka toimii tai on ilmainen käyttää.
- Mitä parantaisin, jos aikaa olisi enemmän?
    - Lisäisen enemmän ominaisuuksia esimerkiksi käyttäjä pystyisi hakea hakupalkista kirjoittamalla ja ei ole rajoitettua vain neljän eri aseman aitauluista.
- Mitä opin HTML:stä, CSS:stä, JavaScriptistä ja DOM-skriptauksesta?
    - Tän projektin aikana tuli opittua miten käyttää Tailwindiä ja pääsin lisää tutustumaan miten API toimii ja miten siitä saa hankittua tietoa.
- Mikä jäi epäselväksi tai mistä haluaisin oppia lisää?
    - Tailwind on vielä haastava mutta kiinnostaisi opetalla sitä kunnolla.
- Oma arvio projektista: **8/10 pistettä**
    - koska tulee myöhässä niin tulee realistinen 8/10

## Lähteet ja kiitokset

- API: Digitraffix
- API:n dokumentaatio: https://www.digitraffic.fi/rautatieliikenne/
- [Flowbite](https://flowbite.com/)
    - https://flowbite.com/docs/forms/select/
    - https://flowbite.com/docs/typography/headings/
    - https://flowbite.com/docs/components/buttons/
- [tailwindcss](https://v3.tailwindcss.com/)
    - https://v3.tailwindcss.com/docs/text-align
- Käytetty tekoälytyökalu: ChatGPT
  - Miten työkalua käytettiin: Projektissa käytin ChatGPT scriptien kanssa, virheiden korjaamiseen ja miten tailwind toimii.

  ## Lisenssi

API tiedot tarjoaa Fintraffic, ja ne on lisensoitu Creative Commons Attribution 4.0 International (CC BY 4.0) -lisenssillä.

Tämä projekti on lisensoitu MIT-lisenssillä.