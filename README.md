# Operatie Patiënt Zero

Creatieve versie van mijn X-Talent-portfolio (Toegepaste Informatica, PXL, 2026–2027).

Een gehackte cloudserver ligt op de operatietafel. Als security-chirurg haal je mijn activiteiten één voor één uit de server, zonder de koperen rand te raken. Elk gered onderdeel opent een stuk van mijn portfolio, met een korte labotest.

**Waarom een operatie?** Mijn familie zag me graag dokter worden. Ik koos voor IT, maar helemaal ontsnappen aan de operatiekamer lukte niet: nu opereer ik servers.

▶ **Spelen:** https://kalenavandyckpxl.github.io/xtalent-portfolio/

## Features

- **Operatie met pincet:** sleep onderdelen door een kronkelende gleuf; je pincet bibbert, en hoe langer je vasthoudt, hoe erger.
- **Hartmonitor:** een live ECG die versnelt naarmate je dichter bij de rand komt.
- **Incidenten:** raak je de rand, dan gaat het alarm af en verschijnt een van mijn werkpunten.
- **Labotests:** negen minitests die aansluiten bij mijn activiteiten (een Fibonacci-cipher, phishing herkennen, least privilege, een mini-CIS-audit, …).
- **Röntgenmodus:** verborgen easter eggs.
- **Certificaten en score,** met een ontslagbrief als eindscherm.
- **Dossiermodus:** alle inhoud lezen zonder te spelen.
- Werkt met muis en touch, op desktop en gsm.

## Projectstructuur

```
index.html        pagina en schermen
css/style.css     opmaak
js/content.js     inhoud: activiteiten, werkpunten, eindreflectie
js/labs.js        labotests, easter eggs en certificaten
js/game.js        spelmotor: canvas, pincet, botsingsdetectie, geluid
js/features.js    hartmonitor, röntgen, labotests, certificaten, ontslagbrief
```

## Lokaal draaien

Open `index.html` in je browser. Een server of installatie is niet nodig.

## Online zetten

GitHub Pages: **Settings → Pages → Deploy from a branch → main / (root)**.

## Inhoud aanpassen

Alle teksten staan in `js/content.js` en `js/labs.js`. De spelmotor hoef je niet aan te raken.
