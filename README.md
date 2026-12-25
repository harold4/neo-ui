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

## ModifierTooltip

Olyan gomb tooltipje, amelynek a kattintása a módosító billentyűktől függ. Alapból minden változatot felsorol,
lenyomott módosítónál csak azt, amit a kattintás most csinálna.

```tsx
import '@harold4/react/styles.css' // egyszer, az app belépési pontján
import { heldIn, ModifierTooltip, pickAction, type ModifierHint } from '@harold4/react'

const actions: (ModifierHint & { run: () => void })[] = [
  { text: 'format the document', run: format },
  { keys: ['Ctrl'], text: 'minify the document', run: minify },
  { keys: ['Ctrl', 'Shift'], text: 'minify and copy', run: minifyAndCopy },
]

<ModifierTooltip hints={actions}>
  <button onClick={(e) => pickAction(actions, heldIn(e)).run()}>Format</button>
</ModifierTooltip>
```

A tooltip és a kattintás ugyanazt a listát és ugyanazt a `pickAction`-t használja, így nem csúszhat szét.

| Prop        | Alapérték  | Jelentés                                                         |
|-------------|------------|------------------------------------------------------------------|
| `hints`     | kötelező   | `{ keys?, text }` lista; egy elemnek ne legyen `keys`-e          |
| `children`  | kötelező   | a vezérlő; letiltott gombot csomagolj `<span>`-be                |
| `side`      | `'bottom'` | `top`, `right`, `bottom`, `left`                                 |
| `align`     | `'center'` | `start`, `center`, `end`                                         |
| `delay`     | `100`      | nyitási késleltetés ezredmásodpercben                            |
| `className` | nincs      | a tooltip saját osztálya, például egyedi témához                 |

Szabályok: a legtöbb lenyomott billentyűt igénylő változat nyer, egyenlőségnél a listában előbb álló. Az ismeretlen
módosító nem számít. A Cmd ugyanaz, mint a Ctrl.

### Témázás

A `:root`-on minden tooltipre, `className`-mel egyre érvényes. A tooltip a `body` végére kerül, ezért a gomb körüli
elemen megadott változó nem hat rá.

`--neo-tooltip-bg`, `--neo-tooltip-fg`, `--neo-tooltip-font`, `--neo-tooltip-padding`, `--neo-tooltip-radius`,
`--neo-tooltip-max-width`, `--neo-tooltip-z-index`

```css
:root {
  --neo-tooltip-bg: #1b3a57;
  --neo-tooltip-radius: 4px;
}
```
