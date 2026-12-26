# Bjørnedalen – Carla og Andreas bjørnespil

Et dansk 2D-eventyr til computer med tastatur og mus. Lav din figur, gå på skattejagt, indret dit hus, og forsvar det mod bjørne. Der er fire områder at udforske. Spillet kører i browseren uden konto, backend, reklamer eller køb for rigtige penge.

## Start lokalt

Brug Node.js 24 med npm (mindst Node.js 22.18).

```sh
npm install
npm run dev
```

Åbn adressen fra terminalen, normalt `http://localhost:5173/`. Tryk **Spil**, vælg udseende, og tryk **Start eventyret**. Den første lyserøde blomst er lige til venstre for dig. Tryk **E**, og gå derefter mod højre for at samle mønter.

## Sådan spiller du

| Styring | Handling |
| --- | --- |
| WASD eller piletaster | Gå rundt |
| E eller knappen over menulinjen | Saml ting, gå ind eller ud ved døren, eller reparer huset |
| Klik eller mellemrum | Sving sværdet mod det nærmeste vildsvin eller den nærmeste bjørn. Hold mellemrum nede for flere slag. |
| M | Åbn eller luk kortet. Køb et område, eller rejs gratis til et åbent område. |
| Q | Vis opgaver, mål og belønninger |
| Esc | Luk menuen, fortryd placering, eller sæt spillet på pause |

- **Indret:** Køb ting i møbelbutikken. Vælg **Mit lager → Placer**, brug **Drej**, og klik på et grønt felt. Under **Indret** kan du flytte ting eller lægge dem væk til senere. Nogle ting kan kun bruges inde.
- **Bjørne:** Klik på advarslen for at komme hjem. Hold lidt afstand, og sving sværdet. Når bjørnen er væk, er reparation gratis. Møblerne forsvinder aldrig. Fra niveau 3 får du også mad fra bjørne. Spis den i rygsækken for at få hjerter tilbage.
- **Våben:** Køb et sværd i butikken, når du har niveau og mønter nok. Tryk på dit aktive sværd for at skifte mellem dine våben.
- **Figur og lyd:** Skift udseende med trøjen, og slå lyd til eller fra med tandhjulet.

## Gem og fortsæt

Spillet bruger én lokal gemmeplads (`bjoernedalen-v1` i LocalStorage) pr. browserprofil og webadresse (origin). Det gemmer efter handlinger, hvert andet sekund under spil og når siden skjules. Tryk **Fortsæt** næste gang. Der er ingen synkronisering mellem forskellige enheder eller mellem den lokale server og GitHub Pages.

Vælg **Indstillinger → Start nyt spil**, og bekræft sletningen for at begynde forfra. Rydning af browserens webstedsdata sletter også spillet. Hvis gemte data ikke kan læses, vises en advarsel, og de overskrives ikke automatisk.

## Test og produktionsbyg

```sh
npm test
npm run build
npm run preview
```

`npm test` kører regeltests med Nodes testløber. `npm run build` typekontrollerer spil, tests og konfiguration og lægger den statiske udgave i `dist/`. Phaser indlæses separat, når man starter spillet. Vite kan advare om størrelsen på denne fil.

Browserprøver kræver et aktuelt produktionsbyg. Installer først Chromium til Playwright:

```sh
npx playwright install --only-shell chromium
npm run test:browser
```

På en Linux-maskine uden browserbiblioteker kan du bruge `npx playwright install --with-deps --only-shell chromium`. Prøverne starter selv en midlertidig server på port 4173 og tester spillet under samme undermappe som på GitHub Pages.

## Udgiv på GitHub Pages

1. Vælg **Settings → Pages → Build and deployment → Source: GitHub Actions** i GitHub-repositoriet.
2. Få ændringerne ind på `main`. [Pages-workflowet](.github/workflows/pages.yml) kører ved push til `main` og kan også startes manuelt fra **Actions**.
3. Efter installation med `npm ci`, regeltests, produktionsbyg og browserprøver udgives `dist/` fra `main`. Find adressen under **Settings → Pages** eller i den færdige kørsel.

Vite bruger relative stier, så der ikke kræves en bestemt domænerod. Andre statiske webservere kan også vise indholdet af `dist/`.

## Udvikling og spilregler

- [Konfiguration](src/config/) indeholder priser, våben, figurer, områder, dyr, opgaver og XP. Tilføj nye poster sidst i listerne, da gemte spil bruger indeks som id. Ændres eksisterende id'er, skal de gemte data migreres.
- [Spilregler](src/systems/) kan testes uden Phaser. Der er tre aktive opgaver med forskellige mål. En løst opgave udbetales straks og erstattes af en ny. Opgaver kan senere komme igen som nye runder.
- [Scener](src/scenes/) styrer kamera, bevægelse og kamp. Huset og verdenen ligger i samme Phaser-scene med forskellige kameragrænser. Spiltiden står stille i menuer og skjulte faner.
- [Grafik](src/art/) består af lokale SVG-tegninger, [menuerne](src/ui/) bruger HTML og CSS, og lydene laves med Web Audio. Skrifttyperne Baloo 2 og Nunito pakkes lokalt med spillet.
- Foreløbig balance: 30 startmønter, fem hjerter og en ny bjørn efter 55–125 sekunders aktiv spilletid. Ved nul hjerter får man et hvil ved huset. XP-kravet stiger med 12 pr. niveau uden et fast loft.

Se også [implementeringsplanen](IMPLEMENTATION_PLAN.md).