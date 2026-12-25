# neo-ui

Több React projektben újrahasznosítható, egyedi komponensek könyvtára. Teljes UI-készlet nem cél.

## Stack

npm workspaces, TypeScript, React 19, Base UI. A könyvtárat a `tsc` fordítja (nincs bundler), a demóoldal Storybook (Vite).

## Struktúra

- `packages/react-ui/src`: `index.ts` (publikus API), komponensenként egy fájl, `modifiers.ts` (módosító billentyűk
  logikája), `styles.css` (minden komponens stílusa)
- `docs/<Név>.md`: a komponens leírása; a Storybook is ezt jeleníti meg
- `apps/storybook`: `src/<Név>.stories.tsx` és `src/<Név>.mdx`; `src/ThemeFrame.tsx` a választható környezet (MUI
  nélkül vagy MUI-val, világos vagy sötét)

Parancsok: `README.md`. Dev-port: 6040. Támogatott: aktuális asztali böngészők.

## Szabályok

- A komponensek a MUI hiányzó darabjai: MUI mellett ne lehessen őket megkülönböztetni a MUI sajátjaitól (szín, betű,
  méret, távolság, animáció), de MUI nélkül is működjenek. Az értékeket a MUI forrásából vedd, és a Storybookban egy
  valódi MUI-komponens mellett mérd össze.
- Közös szín, lekerekítés, betű: a `styles.css` elején lévő közös táblából (`docs/Theming.md`), a komponensben ne legyen
  beégetett szín.
- A komponens ne igényeljen Tailwindet vagy MUI-t a fogyasztóban: sima CSS, `neo-` osztályok, a testreszabható értékek
  `var(--neo-..., alapérték)` formában.
- A `react` és a `react-dom` peerDependency.
- Relatív import kiterjesztéssel (`./modifiers.ts`): ezt futtatja a `node --test`, a build `.js`-re írja át.
- Új komponenshez story, `docs/<Név>.md` és egy sor a README táblázatában is kell.
- A MUI csak a Storybook dev-függősége. Az `apps/storybook/src/NeoMuiTheme.tsx` a `docs/Theming.md` receptjének
  másolata: együtt módosítsd őket.
- `packages/<név>` = `@harold4/<név>` npm-csomag, saját verzióval. React nélküli kód külön csomagba kerül, amely nem
  függhet a Reacttől.
- A repó és a `@harold4/react-ui` npm-csomag nyilvános: ne kerüljön bele privát adat. Kiadás: `docs/releasing.md`.
