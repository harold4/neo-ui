// The recipe of docs/ModifierTooltip.md: keep the two the same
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
