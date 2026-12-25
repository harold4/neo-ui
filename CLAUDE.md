# neo-ui

Több React projektben újrahasznosítható, egyedi komponensek könyvtára. Teljes UI-készlet nem cél.

## Stack

npm workspaces, TypeScript, React 19, Base UI. A könyvtárat a `tsc` fordítja (nincs bundler), a playground Vite.

## Struktúra

- `packages/react/src`: `index.ts` (publikus API), komponensenként egy fájl, `modifiers.ts` (módosító billentyűk
  logikája), `styles.css` (minden komponens stílusa)
- `apps/playground/src`: komponensenként egy `<Név>Demo.tsx`

Parancsok és API: `README.md`. Dev-port: 6040. Támogatott: aktuális asztali böngészők.

## Szabályok

- A komponens ne igényeljen Tailwindet vagy MUI-t a fogyasztóban: sima CSS, `neo-` osztályok, a testreszabható értékek
  `var(--neo-..., alapérték)` formában.
- A `react` és a `react-dom` peerDependency.
- Relatív import kiterjesztéssel (`./modifiers.ts`): ezt futtatja a `node --test`, a build `.js`-re írja át.
- Új komponenshez demó és README-szakasz is kell.
- A csomag `private`, amíg nincs eldöntve a terjesztés (nyilvános npm vagy GitHub Packages).
