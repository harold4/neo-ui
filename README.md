# neo-ui

Több React projektben újrahasznosítható, egyedi komponensek. Nem teljes UI-készlet: csak az kerül be, amit a kész
könyvtárak nem adnak.

- `packages/react` (`@harold4/react`): a komponensek, Base UI-ra építve, kész CSS-sel.
- `apps/playground`: demóoldal a kézi próbához.

## Követelmények

Node 24+, npm 11+. A fogyasztó projektben React 19.

## Parancsok

A repó gyökeréből:

| Parancs             | Mit csinál                                                                              |
|---------------------|-----------------------------------------------------------------------------------------|
| `npm install`       | telepíti a függőségeket                                                                 |
| `npm run dev`       | playground a <http://127.0.0.1:6040> címen; a könyvtár forrását használja, HMR-rel (leállítás: Ctrl+C) |
| `npm run build`     | a könyvtár (`packages/react/dist`) és a playground buildje                              |
| `npm run typecheck` | típusellenőrzés mindkét csomagban                                                       |
| `npm test`          | a könyvtár egységtesztjei                                                               |

Más porton: `npm run dev -w playground -- --port 61271`.

## Komponensek

| Komponens                                    | Mire való                                                            |
|----------------------------------------------|----------------------------------------------------------------------|
| [ModifierTooltip](docs/ModifierTooltip.md)   | tooltip olyan gombhoz, amelynek a kattintása a Ctrl/Shift/Alt billentyűktől függ |

A stíluslapot egyszer kell betölteni, az app belépési pontján: `import '@harold4/react/styles.css'`
