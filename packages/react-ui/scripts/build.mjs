// Compiles src to dist (JS, type declarations, source maps) and copies the stylesheet.
import { execSync } from 'node:child_process'
import { copyFileSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
rmSync('dist', { recursive: true, force: true })
execSync('npx tsc -p tsconfig.build.json', { stdio: 'inherit' })
copyFileSync('src/styles.css', 'dist/styles.css')
