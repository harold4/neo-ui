import { useState, type ReactNode } from 'react'
import MuiTooltip from '@mui/material/Tooltip'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { heldIn, ModifierTooltip, pickAction, type ModifierHint, type ModifierTooltipProps } from '@harold4/react-ui'
import { DemoButton } from './ThemeFrame.tsx'

const FORMAT: ModifierHint[] = [
  { text: 'format the document' },
  { keys: ['Ctrl'], text: 'minify the document' },
  { keys: ['Ctrl', 'Shift'], text: 'minify the document and copy it' },
  { keys: ['Alt'], text: 'format only the current element' },
]

/** A button that shows what its last click did. */
function Demo(props: Omit<ModifierTooltipProps, 'children'>) {
  const [last, setLast] = useState<ReactNode>('még nincs')
  return (
    <div className="demo-row">
      <ModifierTooltip {...props}>
        <DemoButton onClick={(e) => setLast(pickAction(props.hints, heldIn(e)).text)}>Format</DemoButton>
      </ModifierTooltip>
      <span>
        Utolsó művelet: <output>{last}</output>
      </span>
    </div>
  )
}

const meta = {
  title: 'ModifierTooltip',
  component: ModifierTooltip,
  args: { hints: FORMAT, children: <button type="button">Format</button> },
  argTypes: { children: { control: false } },
  render: ({ children: _, ...props }) => <Demo {...props} />,
} satisfies Meta<typeof ModifierTooltip>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Alap' }

export const Disabled: Story = {
  name: 'Letiltott gomb',
  args: { hints: [{ text: 'fix the code first' }] },
  render: ({ children: _, ...props }) => (
    <ModifierTooltip {...props}>
      <span>
        <DemoButton disabled>Format</DemoButton>
      </span>
    </ModifierTooltip>
  ),
}

export const Themed: Story = { name: 'Egyedi téma', args: { className: 'demo-themed' } }

export const BesideMui: Story = {
  name: 'MUI tooltip mellett',
  args: { hints: [{ text: 'format the document' }] },
  render: ({ children: _, ...props }) => (
    <div className="demo-row">
      <ModifierTooltip {...props}>
        <DemoButton>ModifierTooltip</DemoButton>
      </ModifierTooltip>
      <MuiTooltip title="format the document">
        <DemoButton>MUI Tooltip</DemoButton>
      </MuiTooltip>
    </div>
  ),
}
