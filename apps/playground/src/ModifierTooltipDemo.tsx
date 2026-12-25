import { useState } from 'react'
import { heldIn, ModifierTooltip, pickAction, type ModifierHint } from '@harold4/react'

interface Action extends ModifierHint {
  name: string
}

const FORMAT: Action[] = [
  { name: 'format', text: 'format the document' },
  { name: 'minify', keys: ['Ctrl'], text: 'minify the document' },
  { name: 'minify + copy', keys: ['Ctrl', 'Shift'], text: 'minify the document and copy it' },
  { name: 'format element', keys: ['Alt'], text: 'format only the current element' },
]
const DELETE: Action[] = [
  { name: 'delete', text: 'delete, after a confirmation' },
  { name: 'delete now', keys: ['Shift'], text: 'delete at once' },
]

export function ModifierTooltipDemo() {
  const [log, setLog] = useState<string[]>([])
  const button = (label: string, actions: Action[]) => (
    <button
      type="button"
      onClick={(e) => {
        const { name } = pickAction(actions, heldIn(e))
        setLog((l) => [name, ...l].slice(0, 5))
      }}
    >
      {label}
    </button>
  )
  return (
    <section>
      <h2>ModifierTooltip</h2>
      <p>
        Vidd az egeret egy gombra, majd nyomd le a Ctrl, Shift vagy Alt billentyűt. A tooltip mindig azt írja, amit a
        kattintás most csinálna.
      </p>
      <div className="row">
        <ModifierTooltip hints={FORMAT}>{button('Format', FORMAT)}</ModifierTooltip>
        <ModifierTooltip hints={DELETE} side="right">
          {button('Delete', DELETE)}
        </ModifierTooltip>
        <ModifierTooltip hints={[{ text: 'format (fix the code first)' }]}>
          <span>
            <button type="button" disabled>
              Disabled
            </button>
          </span>
        </ModifierTooltip>
        <ModifierTooltip hints={FORMAT} side="top" className="demo-themed">
          {button('Themed', FORMAT)}
        </ModifierTooltip>
      </div>
      <p>Lefutott műveletek (a legújabb elöl):</p>
      <output>{log.length ? log.join(', ') : 'még nincs'}</output>
    </section>
  )
}
