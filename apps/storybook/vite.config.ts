import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import singleWatcher from 'vite-plugin-single-watcher'

const lib = (path: string) => fileURLToPath(new URL(`../../packages/react-ui/src/${path}`, import.meta.url))

// The dev port is in package.json: Storybook runs its own server
export default defineConfig({
  plugins: [react(), singleWatcher()],
  resolve: {
    // the library's source, not its dist: edits show up without a build
    alias: [
      { find: '@harold4/react-ui/styles.css', replacement: lib('styles.css') },
      { find: /^@harold4\/react-ui$/, replacement: lib('index.ts') },
    ],
    dedupe: ['react', 'react-dom'],
  },
})
