import type { Meta, StoryObj } from '@storybook/react-vite'

/** A background of the shared table, with the text color that goes on it. */
const SWATCHES = [{ bg: '--neo-color-tooltip-bg', fg: '--neo-color-tooltip-fg' }]

const meta = { title: 'Témázás', id: 'theming' } satisfies Meta
export default meta

export const Colors: StoryObj<typeof meta> = {
  name: 'Színek',
  render: () => (
    <div className="demo-row">
      {SWATCHES.map(({ bg, fg }) => (
        <div key={bg} className="demo-swatch" style={{ background: `var(${bg})`, color: `var(${fg})` }}>
          <div>{bg}</div>
          <div>{fg}</div>
        </div>
      ))}
    </div>
  ),
}
