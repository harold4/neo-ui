'use client'

import { useEffect, useId, useState, type ReactElement, type ReactNode } from 'react'
import { Tooltip } from '@base-ui/react/tooltip'
import { pickAction, useHeldModifiers, useModifierTracking, type Modifier } from './modifiers.ts'

/** What a click does while `keys` are held; the one without keys is the plain click. */
export interface ModifierHint {
  keys?: readonly Modifier[]
  text: ReactNode
}

export interface ModifierTooltipProps {
  /** One of them must have no `keys`. The list given to `pickAction` in the click handler fits here too. */
  hints: readonly ModifierHint[]
  /** The control. A disabled button gets no mouse events: wrap it in a span. */
  children: ReactElement
  side?: 'top' | 'right' | 'bottom' | 'left'
  align?: 'start' | 'center' | 'end'
  /** Milliseconds of hovering before it opens. */
  delay?: number
  /** Added to the popup, next to `neo-tooltip`. */
  className?: string
}

/** The distances MUI's Tooltip keeps from the control and from the window's edge. */
const MUI_SPACING = { sideOffset: 14, collisionPadding: 2 }

/** Rendered only while open, so a modifier key re-renders no closed tooltip. */
function Hints({ hints }: { hints: readonly ModifierHint[] }) {
  const held = useHeldModifiers()
  const shown = held ? [pickAction(hints, held)] : hints
  return shown.map((h) => (
    <div key={h.keys?.join('+') ?? ''}>
      {h.keys?.length ? <b>{h.keys.join('+')}+click: </b> : null}
      {h.text}
    </div>
  ))
}

/**
 * Tooltip of a control whose click depends on the modifier keys: lists every
 * variant, and while a modifier is held only the one a click would do now.
 */
export function ModifierTooltip({
  hints,
  children,
  side = 'bottom',
  align = 'center',
  delay = 100,
  className,
}: ModifierTooltipProps) {
  const [open, setOpen] = useState(false)
  const id = useId()
  // also while closed: a key may go down during the opening delay
  useModifierTracking()

  // Alt on its own moves the focus to the browser's menu (Windows, Linux)
  useEffect(() => {
    if (!open) return
    const onAlt = (e: KeyboardEvent) => {
      if (e.key === 'Alt') e.preventDefault()
    }
    window.addEventListener('keydown', onAlt)
    window.addEventListener('keyup', onAlt)
    return () => {
      window.removeEventListener('keydown', onAlt)
      window.removeEventListener('keyup', onAlt)
    }
  }, [open])

  return (
    <Tooltip.Root open={open} onOpenChange={setOpen}>
      <Tooltip.Trigger
        render={children}
        delay={delay}
        closeOnClick={false}
        // Base UI leaves tooltips out of the accessibility tree
        aria-describedby={open ? id : undefined}
      />
      <Tooltip.Portal>
        <Tooltip.Positioner className="neo-tooltip-positioner" side={side} align={align} {...MUI_SPACING}>
          <Tooltip.Popup id={id} role="tooltip" className={className ? `neo-tooltip ${className}` : 'neo-tooltip'}>
            <Hints hints={hints} />
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}
