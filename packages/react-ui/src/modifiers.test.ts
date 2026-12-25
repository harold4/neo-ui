import assert from 'node:assert/strict'
import { test } from 'node:test'
import { heldIn, pickAction, type Modifier } from './modifiers.ts'

const none = { ctrlKey: false, metaKey: false, altKey: false, shiftKey: false }
const action = (name: string, ...keys: Modifier[]) => ({ name, keys })
const ACTIONS = [action('plain'), action('ctrl', 'Ctrl'), action('ctrl+shift', 'Ctrl', 'Shift'), action('alt', 'Alt')]
const pick = (e: Partial<typeof none>, actions = ACTIONS) => pickAction(actions, heldIn({ ...none, ...e })).name

test('picks the action whose keys are held', () => {
  assert.equal(pick({}), 'plain')
  assert.equal(pick({ ctrlKey: true }), 'ctrl')
  assert.equal(pick({ altKey: true }), 'alt')
  assert.equal(pick({ ctrlKey: true, shiftKey: true }), 'ctrl+shift')
})

test('Cmd counts as Ctrl', () => {
  assert.equal(pick({ metaKey: true }), 'ctrl')
})

test('ignores a modifier no action knows', () => {
  assert.equal(pick({ shiftKey: true }), 'plain')
  assert.equal(pick({ altKey: true, shiftKey: true }), 'alt')
  assert.equal(pick({ ctrlKey: true }, [action('plain'), action('alt', 'Alt')]), 'plain')
})

test('the earlier action wins when both need as many keys', () => {
  assert.equal(pick({ ctrlKey: true, altKey: true }), 'ctrl')
})

test('the order of the list does not matter otherwise', () => {
  assert.equal(pick({ ctrlKey: true, shiftKey: true }, [...ACTIONS].reverse()), 'ctrl+shift')
})
