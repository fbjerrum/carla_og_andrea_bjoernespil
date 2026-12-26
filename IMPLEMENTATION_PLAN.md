# Implementeringsplan – Bjørnedalen

Udgangspunkt: Kun en README på grenen `dev`. Spillet bygges fra bunden.
Hver fase afsluttes med et byggetjek og relevante spilprøver.

1. [x] **Grundspil:** Vite, TypeScript og Phaser 3, lokal grafik, dansk hovedmenu, figurværksted, bevægelse, kamera og et hus i en grøn dal. Produktionsbyg og opstart gennem figurværkstedet afprøvet i Chromium.
2. [x] **Opgaver og økonomi:** Fund, mønter, skiftende opgaver, belønninger, butik og kort med køb og adgangskontrol. Afprøvet indsamling med E og bevægelse i Chromium. Tre regeltests og produktionsbyg bestået.
3. [x] **Kamp og bjørne:** Kaniner, vildsvin, sværd, kamp, tilfældige angreb, varsling, forsvar og gratis reparation. Testet husets skade, reparation efter forsvar og forskellige våbenstyrker. Fem tests og produktionsbyg bestået.
4. [x] **Indretning:** Husets indre, møbelbutik og lager. Indendørs køb, drejning og placering gennemført i browseren. Syv tests og produktionsbyg bestået, inklusive placering, flytning og afvisning af overlap.
5. [x] **Progression og færdiggørelse:** XP, niveauer, mad, automatisk lagring, lyd, introduktion og indstillinger er forbundet. Drift og udgivelse er beskrevet i [README](README.md).

## Tekniske valg og kontrol

- Phaser tegner verdenen og styrer kamera og spilur. HTML og CSS giver danske menuer med rigtige knapper. Grafikken tegnes lokalt med SVG.
- Spildata og regler holdes uden for scenen. Test med Nodes testløber og kontroller de sammenhængende brugerhandlinger i Chromium.
- Ét lokalt spil pr. browser. Spiltid står stille i menuer. Ingen konto, server, betalinger eller eksterne billedtjenester.
- Brug relative stier i produktionsbygget, så spillet også virker under repository-navnet på GitHub Pages. Publicér fra `main`.

## Slutkontrol

- `npm test`: 9 beståede regeltests, herunder niveau 100, mad, økonomi, forsvar og indretning.
- `npm run build`: TypeScript og produktionsbyg bestået. Vite advarer om størrelsen på den separat indlæste Phaser-fil.
- `npm run test:browser`: 3 beståede Chromium-forløb under `/carla_og_andrea_bjoernespil/`. Afprøvet blandt andet figurændring, bevægelse, møbelflytning, genindlæsning midt i et angreb, gratis reparation, køb, bekræftet nulstilling og beskyttelse af defekte gemte data.
- Pages-workflowet er kontrolleret med `actionlint`. Selve udgivelsen kræver aktivering af GitHub Pages og en kørsel på `main`.
