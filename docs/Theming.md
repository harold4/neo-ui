# Témázás

A komponensek a MUI kinézetét követik: MUI mellett ne lehessen őket megkülönböztetni, MUI nélkül is ugyanígy nézzenek
ki. A könyvtár közben nem függ a MUI-tól.

## Honnan jön egy érték

Az első megadott nyer:

1. a komponens saját változója, például `--neo-tooltip-bg`
2. a közös változó, például `--neo-color-tooltip-bg`
3. a MUI theme CSS-változója, például `--mui-palette-Tooltip-bg`
4. a MUI alapértéke

## Közös változók

| Változó                  | MUI-változó                | Alapérték                |
|--------------------------|----------------------------|--------------------------|
| `--neo-color-tooltip-bg` | `--mui-palette-Tooltip-bg` | `rgba(97, 97, 97, 0.92)` |
| `--neo-color-tooltip-fg` | `--mui-palette-common-white` | `#fff`                 |
| `--neo-radius`           | `--mui-shape-borderRadius` | `4px`                    |
| `--neo-font`             | `--mui-font-body2`         | `1rem Roboto, Helvetica, Arial, sans-serif` |

A `--neo-font` egy teljes CSS `font` érték (`1rem Inter, sans-serif`), de csak a betűcsalád számít belőle. Ha az
appod más betűt használ, add meg: a komponensek az oldal betűtípusát nem öröklik, ahogy a MUI-éi sem. A tooltip
színe a MUI-ban világos és sötét módban ugyanaz.

Felülírás az egész appra:

```css
:root {
  --neo-color-tooltip-bg: #1b3a57;
  --neo-radius: 8px;
}
```

A komponensek saját változói a saját leírásukban vannak.

## MUI nélkül

Nincs teendő: a `styles.css` minden értéket tartalmaz, a komponensek a MUI alapkinézetével jelennek meg.

## MUI, CSS-változókkal

```tsx
const theme = createTheme({ cssVariables: true })
```

Nincs más teendő, a komponensek a theme színeit használják, a világos/sötét váltást is követve. Feltétele, hogy a
változók az alapértelmezett `mui` előtaggal, a `:root`-on legyenek.

## MUI, CSS-változók nélkül

A sima `createTheme()` nem tesz ki CSS-változókat, ezért a theme értékeit egyszer át kell adni. Tedd ezt a
`ThemeProvider` alá:

```tsx
import GlobalStyles from '@mui/material/GlobalStyles'

export function NeoMuiTheme() {
  return (
    <GlobalStyles
      styles={(theme) => {
        const { palette, shape, typography, zIndex } = theme
        const radius = shape.borderRadius
        return {
          ':root': {
            '--neo-color-tooltip-bg': theme.alpha(palette.grey[700], 0.92),
            '--neo-color-tooltip-fg': palette.common.white,
            '--neo-radius': typeof radius === 'number' ? `${radius}px` : radius,
            '--neo-font': `1rem ${typography.fontFamily}`,
            '--neo-tooltip-font-size': typography.pxToRem(11),
            '--neo-tooltip-font-weight': String(typography.fontWeightMedium),
            '--neo-tooltip-z-index': String(zIndex.tooltip),
          },
        }
      }}
    />
  )
}
```

## Eltérések a MUI-tól

- A theme `components` beállításai (például a `MuiTooltip` `styleOverrides`-a és `defaultProps`-a) csak a MUI saját
  komponenseire hatnak. Ha ilyet használsz, ugyanazt a `--neo-*` változókkal add meg.
- Ha a felhasználó a rendszerben csökkentett mozgást kért, a komponensek nem animálnak. A MUI ezt alapból nem veszi
  figyelembe.
