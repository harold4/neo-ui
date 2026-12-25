import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import type { StorybookConfig } from '@storybook/react-vite'

const { version } = JSON.parse(
  readFileSync(new URL('../../../packages/react-ui/package.json', import.meta.url), 'utf8'),
) as { version: string }

function gitHash(): string {
  try {
    return execSync('git rev-parse --short=7 HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
  } catch {
    return 'dev'
  }
}

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.mdx', '../src/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs'],
  core: {
    disableTelemetry: true,
    disableWhatsNewNotifications: true,
    // Collecting project.json counts files with git, and that call sometimes never returns when Storybook's cache
    // is empty: the build then never exits (Storybook 11.1.0)
    disableProjectJson: true,
  },
  features: { sidebarOnboardingChecklist: false },
  // read by manager.ts
  env: (env) => ({ ...env, STORYBOOK_LIB_VERSION: `${version} (${gitHash()})` }),
}
export default config
