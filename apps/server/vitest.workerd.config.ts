import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

import { cloudflareTest } from '@cloudflare/vitest-plugin'
import { defineConfig } from 'vitest/config'

const webRoot = resolve(import.meta.dirname, '../game')
const webBuild = resolve(webRoot, 'dist')

// The Worker serves the built app: without a build its source page stands in, and a real build is never overwritten.
if (!existsSync(resolve(webBuild, 'index.html'))) {
  mkdirSync(webBuild, { recursive: true })
  copyFileSync(resolve(webRoot, 'index.html'), resolve(webBuild, 'index.html'))
}

/** The tests of the whole Worker, run inside workerd over the Durable Objects and assets `cloudflare.config.ts` declares. */
export default defineConfig({
  plugins: [
    cloudflareTest({
      config: true,
      miniflare: {
        assets: { directory: webBuild }
      }
    })
  ],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, './src')
    }
  },
  test: {
    include: ['src/**/*.workerd.test.ts'],
    name: 'worker-api'
  }
})
