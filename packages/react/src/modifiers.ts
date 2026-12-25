// The modifier keys held right now, and actions that depend on them.

import { useEffect, useSyncExternalStore } from 'react'

/** Ctrl and Cmd are the same modifier here: on a Mac Ctrl+click opens the context menu. */
export type Modifier = 'Ctrl' | 'Alt' | 'Shift'

interface KeyState {
  ctrlKey: boolean
  metaKey: boolean
  altKey: boolean
  shiftKey: boolean
}

const BIT: Record<Modifier, number> = { Ctrl: 1, Alt: 2, Shift: 4 }

/** A set of modifiers as bits, so that equal sets are equal values. */
const maskOf = (keys: readonly Modifier[]) => keys.reduce((m, k) => m | BIT[k], 0)

/** The modifiers of a mouse, pointer or keyboard event, as bits for `pickAction`. */
export const heldIn = (e: KeyState): number =>
  (e.ctrlKey || e.metaKey ? BIT.Ctrl : 0) | (e.altKey ? BIT.Alt : 0) | (e.shiftKey ? BIT.Shift : 0)

let held = 0
const listeners = new Set<() => void>()

function set(next: number) {
  if (next === held) return
  held = next
  listeners.forEach((l) => l())
}
const onEvent = (e: KeyboardEvent | PointerEvent) => set(heldIn(e))
/** Keys released in another window are never reported. */
const onBlur = () => set(0)
// pointer events tell about keys pressed while another window had the focus
const EVENTS = ['keydown', 'keyup', 'pointermove', 'pointerdown'] as const

function subscribe(listener: () => void) {
  if (!listeners.size) {
    for (const t of EVENTS) window.addEventListener(t, onEvent, true)
    window.addEventListener('blur', onBlur)
  }
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size) return
    for (const t of EVENTS) window.removeEventListener(t, onEvent, true)
    window.removeEventListener('blur', onBlur)
    held = 0
  }
}

/**
 * Keeps following the keys without re-rendering when they change, so that a
 * component that starts to use `useHeldModifiers` later is right at once.
 */
export const useModifierTracking = () => useEffect(() => subscribe(() => {}), [])

/** The modifiers held down, as bits for `pickAction`; re-renders when they change. */
export const useHeldModifiers = (): number => useSyncExternalStore(subscribe, () => held, () => 0)

/**
 * The action for the modifiers held: the one that needs the most of them.
 * A modifier no action knows is ignored, so a click always does something
 * and the tooltip can always tell what. One action must have no keys.
 */
export function pickAction<T extends { keys?: readonly Modifier[] }>(actions: readonly T[], mods: number): T {
  let best: T | undefined
  for (const a of actions) {
    const need = maskOf(a.keys ?? [])
    if ((need & mods) === need && (!best || (a.keys?.length ?? 0) > (best.keys?.length ?? 0))) best = a
  }
  return best ?? actions[0]
}
