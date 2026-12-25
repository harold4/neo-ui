import type { Preview } from '@storybook/react-vite'
import '@harold4/react-ui/styles.css'
import './preview.css'
import { ThemeFrame, type ThemeName } from '../src/ThemeFrame.tsx'

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Környezet',
      toolbar: {
        icon: 'paintbrush',
        dynamicTitle: true,
        items: [
          { value: 'plain', title: 'MUI nélkül, világos' },
          { value: 'plain-dark', title: 'MUI nélkül, sötét' },
          { value: 'mui-light', title: 'MUI világos' },
          { value: 'mui-dark', title: 'MUI sötét' },
          { value: 'mui-vars-dark', title: 'MUI sötét, cssVariables' },
        ],
      },
    },
  },
  initialGlobals: { theme: 'plain' },
  decorators: [
    (Story, { globals, viewMode }) => (
      <ThemeFrame name={globals.theme as ThemeName} fullPage={viewMode === 'story'}>
        <Story />
      </ThemeFrame>
    ),
  ],
  parameters: { layout: 'fullscreen' },
}
export default preview
