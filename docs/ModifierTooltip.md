# ModifierTooltip

Olyan vezérlő tooltipje, amelynek a kattintása a módosító billentyűktől függ. Alapból minden változatot felsorol,
lenyomott módosítónál csak azt, amit a kattintás most csinálna.

Ha a kattintás mindig ugyanazt csinálja, elég egy sima tooltip.

## Használat

```tsx
import '@harold4/react-ui/styles.css' // egyszer, az app belépési pontján
import { heldIn, ModifierTooltip, pickAction, type ModifierHint } from '@harold4/react-ui'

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

## Melyik változat fut le

- A legtöbb lenyomott billentyűt igénylő változat nyer, egyenlőségnél a listában előbb álló.
- Az a módosító, amelyhez nincs változat, nem számít: a fenti példában a Shift+kattintás a sima kattintás.
- Pontosan egy elemnek ne legyen `keys`-e, ez a sima kattintás.
- A Cmd ugyanaz, mint a Ctrl.

## Propok

| Prop        | Alapérték  | Jelentés                                                  |
|-------------|------------|-----------------------------------------------------------|
| `hints`     | kötelező   | `{ keys?, text }` lista; a `keys` elemei: `Ctrl`, `Shift`, `Alt` |
| `children`  | kötelező   | a vezérlő, egyetlen React-elem                            |
| `side`      | `'bottom'` | `top`, `right`, `bottom`, `left`                          |
| `align`     | `'center'` | `start`, `center`, `end`                                  |
| `delay`     | `100`      | nyitási késleltetés ezredmásodpercben                     |
| `className` | nincs      | a tooltip saját osztálya, például egyedi témához          |

## A vezérlő

- Saját komponens is lehet, ha a `ref`-et és a kapott propokat továbbadja a DOM-elemnek. A MUI gombjai ilyenek.
- Letiltott gomb nem kap egéreseményt, ezért csomagold `<span>`-be:

```tsx
<ModifierTooltip hints={[{ text: 'fix the code first' }]}>
  <span>
    <button disabled>Format</button>
  </span>
</ModifierTooltip>
```

## Témázás

Kinézete, animációja és távolsága a MUI `Tooltip`-jéé. A közös színekről és a MUI-ról a „Témázás” leírás
(`docs/Theming.md`) szól; az alábbi változók csak a tooltipre hatnak.

| Változó                     | Alapérték                                 |
|-----------------------------|-------------------------------------------|
| `--neo-tooltip-bg`          | `--neo-color-tooltip-bg`                  |
| `--neo-tooltip-fg`          | `--neo-color-tooltip-fg`                  |
| `--neo-tooltip-radius`      | `--neo-radius`                            |
| `--neo-tooltip-font-size`   | `0.6875rem`                               |
| `--neo-tooltip-font-weight` | `500`                                     |
| `--neo-tooltip-padding`     | `4px 8px`                                 |
| `--neo-tooltip-max-width`   | `300px`                                   |
| `--neo-tooltip-z-index`     | a MUI theme-é, anélkül `1500`             |

A `:root`-on megadott érték minden tooltipre érvényes, a `className` osztályán megadott csak arra az egyre (a z-index
csak a `:root`-on adható meg). A tooltip a `body` végére kerül, ezért a vezérlő körüli elemen megadott változó nem hat
rá.

```css
.danger-tooltip {
  --neo-tooltip-bg: #b71c1c;
}
```
