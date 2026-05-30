# Fredrik Batteritest

En statisk webbapp för test och bedömning av använda lastbilsbatterier.

Appen sammanväger:

- visuell kontroll
- vilospänning
- uppmätt CCA jämfört med märkvärdet
- spänningsfall under belastningsprov
- återhämtning efter belastning
- batteriets ålder

Resultatet blir en hälsopoäng, delresultat och en praktisk rekommendation:
godkänn, ladda och testa om, bevaka eller byt batteri.

## Kör lokalt

Appen använder JavaScript-moduler och ska därför köras via en enkel lokal
webbserver:

```bash
python3 -m http.server 8000
```

Öppna sedan `http://localhost:8000`.

## Struktur

- `index.html` innehåller sidans semantiska struktur och är redo för GitHub Pages.
- `src/batteryPhysics.js` innehåller all testlogik och är fri från DOM-kod.
- `src/ui.js` läser formuläret, renderar resultat och hanterar historik.
- `src/i18n.js` applicerar översättningar.
- `locales/sv.js` och `locales/en.js` innehåller all användartext.
- `tests/physics.test.js` testar beräkningslogiken.

## Test

Om Node.js finns installerat:

```bash
npm test
```

## Publicera på GitHub Pages

1. Pusha repo:t till GitHub.
2. Öppna **Settings** > **Pages**.
3. Välj **Deploy from a branch**.
4. Välj `main` och `/ (root)`.
5. Spara. GitHub Pages publicerar `index.html` från repo-roten.

## Viktigt

Detta är ett beslutsstöd och ersätter inte batteritillverkarens instruktioner,
verkstadens säkerhetsrutiner eller professionell felsökning. I ett 24 V-system
bör varje 12 V-batteri testas separat.
