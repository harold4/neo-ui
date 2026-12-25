# ModifierTooltip

Olyan vezérlő tooltipje, amelynek a kattintása a módosító billentyűktől függ. Alapból minden változatot felsorol,
lenyomott módosítónál csak azt, amit a kattintás most csinálna.

Ha a kattintás mindig ugyanazt csinálja, elég egy sima tooltip.

## Használat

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

CSS-változókkal. A `:root`-on megadott érték minden tooltipre érvényes, a `className` osztályán megadott csak arra az
egyre. A tooltip a `body` végére kerül, ezért a vezérlő körüli elemen megadott változó nem hat rá.

| Változó                   | Alapérték                              |
|---------------------------|----------------------------------------|
| `--neo-tooltip-bg`        | `#2b2f36`                              |
| `--neo-tooltip-fg`        | `#fff`                                 |
| `--neo-tooltip-font`      | `500 12px/1.4 system-ui, sans-serif`   |
| `--neo-tooltip-padding`   | `6px 10px`                             |
| `--neo-tooltip-radius`    | `6px`                                  |
| `--neo-tooltip-max-width` | `320px`                                |
| `--neo-tooltip-z-index`   | `1500`                                 |

```css
:root {
  --neo-tooltip-bg: #1b3a57;
  --neo-tooltip-radius: 4px;
}
```

A z-index alapértéke a MUI tooltipjéé, így a tooltip a MUI dialógusai fölött jelenik meg.

## MUI mellett

A komponens nem függ a MUI-tól, és a theme-jét sem olvassa. A MUI tooltipjének kinézetét a változók feltöltésével veszi
át. Tedd ezt egyszer a `ThemeProvider` alá:

```tsx
import GlobalStyles from '@mui/material/GlobalStyles'

export function NeoMuiTheme() {
  return (
    <GlobalStyles
      styles={(theme) => {
        const { typography, palette, shape, zIndex } = theme
        const radius = shape.borderRadius
        return {
          ':root': {
            '--neo-tooltip-bg': theme.alpha(palette.grey[700], 0.92),
            '--neo-tooltip-fg': palette.common.white,
            '--neo-tooltip-font': `${typography.fontWeightMedium} ${typography.pxToRem(11)}/1.5 ${typography.fontFamily}`,
            '--neo-tooltip-padding': '4px 8px',
            '--neo-tooltip-radius': typeof radius === 'number' ? `${radius}px` : radius,
            '--neo-tooltip-max-width': '300px',
            '--neo-tooltip-z-index': String(zIndex.tooltip),
          },
        }
      }}
    />
  )
}
```

Az `1.5` a `CssBaseline` sormagassága: a MUI tooltipje az oldalét örökli, ezért más értéknél ezt is írd át.

Ami ezután is eltér: a theme `MuiTooltip` beállításai (`styleOverrides`, `defaultProps`) nem hatnak rá, a nyitása csak
áttűnés, és 8px-re van a vezérlőtől (a MUI-é 14px-re).
