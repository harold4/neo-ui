import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@harold4/react/styles.css'
import './playground.css'
import { ModifierTooltipDemo } from './ModifierTooltipDemo.tsx'

declare const __LIB_VERSION__: string

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <main>
      <h1>neo-ui playground</h1>
      <ModifierTooltipDemo />
      <footer>@harold4/react {__LIB_VERSION__}</footer>
    </main>
  </StrictMode>,
)
