# neo-ui

Több React projektben újrahasznosítható, egyedi komponensek. Nem teljes UI-készlet: csak az kerül be, ami a
MUI-ból hiányzik. MUI mellett beleolvadnak az appba, de MUI nélkül is működnek.

**[Demó](https://harold4.github.io/neo-ui/)**: a komponensek kipróbálható példákkal, a legutóbb kiadott verzióval.

- `packages/react-ui` (`@harold4/react-ui`): a komponensek, Base UI-ra építve, kész CSS-sel.
- `docs`: komponensenként egy leírás.
- `apps/storybook`: demóoldal (Storybook), a leírásokkal és kipróbálható példákkal.

## Követelmények

Node 24+, npm 11+. A fogyasztó projektben React 19.

## Használat

```sh
npm install @harold4/react-ui
```

A stíluslapot egyszer kell betölteni, az app belépési pontján: `import '@harold4/react-ui/styles.css'`

## Parancsok

A repó gyökeréből:

| Parancs             | Mit csinál                                                                              |
|---------------------|-----------------------------------------------------------------------------------------|
| `npm install`       | telepíti a függőségeket                                                                 |
| `npm run dev`       | Storybook a <http://127.0.0.1:6040> címen; a könyvtár forrását használja, HMR-rel (leállítás: Ctrl+C) |
| `npm run build`     | a könyvtár (`packages/react-ui/dist`) és a statikus Storybook (`apps/storybook/dist`) buildje |
| `npm run typecheck` | típusellenőrzés mindkét csomagban                                                       |
| `npm test`          | a könyvtár egységtesztjei                                                               |

Más porton: `npm run dev -w @harold4/storybook -- --port 61271`.

## Komponensek

| Komponens                                    | Mire való                                                            |
|----------------------------------------------|----------------------------------------------------------------------|
| [ModifierTooltip](docs/ModifierTooltip.md)   | tooltip olyan gombhoz, amelynek a kattintása a Ctrl/Shift/Alt billentyűktől függ |

A kinézetük a MUI-é, MUI-val és anélkül is: [Témázás](docs/Theming.md).

## Kiadás

`pwsh scripts/release.ps1`: verziót emel, pushol, és GitHub release-en keresztül publikál az npm-re. Kapcsolók és
beállítás: [docs/releasing.md](docs/releasing.md).

## Licenc

MIT
