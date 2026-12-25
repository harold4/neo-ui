import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import singleWatcher from 'vite-plugin-single-watcher'

const lib = (path: string) => fileURLToPath(new URL(`../../packages/react/${path}`, import.meta.url))
const { version } = JSON.parse(readFileSync(lib('package.json'), 'utf8')) as { version: string }

function gitHash(): string {
  try {
    return execSync('git rev-parse --short=7 HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
  } catch {
    return 'dev'
  }
}

export default defineConfig({
  plugins: [react(), singleWatcher()],
  resolve: {
    // the library's source, not its dist: edits show up without a build
    alias: [
      { find: '@harold4/react/styles.css', replacement: lib('src/styles.css') },
      { find: /^@harold4\/react$/, replacement: lib('src/index.ts') },
    ],
    dedupe: ['react', 'react-dom'],
  },
  server: { host: '127.0.0.1', port: 6040, strictPort: true },
  define: { __LIB_VERSION__: JSON.stringify(`${version} (${gitHash()})`) },
})
