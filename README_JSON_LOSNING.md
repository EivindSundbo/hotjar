# Food For Thought – lokal JSON-versjon

Denne mappen er ryddet slik at nettsiden bruker lokal JSON i stedet for API.

## Kjøring
Åpne prosjektmappen i VS Code og start med Live Server fra `index.html`.

## Viktig filstruktur

```text
FoodForThought_JSON_fixed/
├── index.html
├── about.html
├── contact.html
├── list.html
├── post.html
├── data/
│   └── oppskrifter.json
├── JS/
│   ├── script.js
│   ├── blog.js
│   ├── bloglist.js
│   └── contactValidation.js
├── CSS/
│   ├── styles.css
│   ├── about.css
│   ├── contact.css
│   ├── frontpage-cards.css
│   ├── list.css
│   ├── loading.css
│   ├── modal.css
│   ├── post.css
│   ├── colors.css
│   ├── headerfooter.css
│   └── typography.css
└── content/
    └── images/
```

## Endringer gjort
- JavaScript henter nå fra `data/oppskrifter.json`.
- Alle bildebaner er relative, for eksempel `content/images/logo.png`.
- Alle JS-baner er relative, for eksempel `JS/script.js`.
- `bloglist.js` brukes konsekvent med liten l.
- JSON-bildestier er rettet fra `/content/images/...` til `content/images/...`.
