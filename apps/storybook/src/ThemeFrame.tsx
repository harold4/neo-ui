import type { ComponentProps, ReactNode } from 'react'
import MuiButton from '@mui/material/Button'
import ScopedCssBaseline from '@mui/material/ScopedCssBaseline'
import { createTheme, ThemeProvider, useTheme } from '@mui/material/styles'
import { NeoMuiTheme } from './NeoMuiTheme.tsx'

export type ThemeName = 'plain' | 'plain-dark' | 'mui-light' | 'mui-dark' | 'mui-vars-dark'

const MUI = {
  'mui-light': createTheme({ neoDemo: true }),
  'mui-dark': createTheme({ neoDemo: true, palette: { mode: 'dark' } }),
  'mui-vars-dark': createTheme({ neoDemo: true, cssVariables: true, palette: { mode: 'dark' } }),
}

declare module '@mui/material/styles' {
  interface Theme {
    neoDemo?: boolean
  }
  interface ThemeOptions {
    neoDemo?: boolean
  }
}

/** The surroundings chosen on the toolbar: a page without MUI, or a MUI app. */
export function ThemeFrame({ name, fullPage, children }: { name: ThemeName; fullPage: boolean; children: ReactNode }) {
  const className = fullPage ? 'demo-frame demo-page' : 'demo-frame'
  if (name === 'plain') return <div className={className}>{children}</div>
  if (name === 'plain-dark') return <div className={`${className} demo-dark`}>{children}</div>
  return (
    <ThemeProvider theme={MUI[name]}>
      {/* the theme's own CSS variables are enough */}
      {name !== 'mui-vars-dark' && <NeoMuiTheme />}
      <ScopedCssBaseline className={className}>{children}</ScopedCssBaseline>
    </ThemeProvider>
  )
}

/** A native button, or MUI's in a MUI app. */
export function DemoButton(props: Pick<ComponentProps<'button'>, 'ref' | 'onClick' | 'disabled' | 'children'>) {
  return useTheme().neoDemo ? <MuiButton variant="outlined" {...props} /> : <button type="button" {...props} />
}
