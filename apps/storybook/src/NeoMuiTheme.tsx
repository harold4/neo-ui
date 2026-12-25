// The recipe of docs/Theming.md: keep the two the same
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
