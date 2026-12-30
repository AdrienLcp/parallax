import { resolve } from 'node:path'

import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'

/** The Worker, over the web app `apps/game` builds first. */
export default defineConfig(({ command, isPreview }) => ({
  plugins: [cloudflare()],
  // None in `dev`: Vite reloads on any write there, so a `vite build` run during a match would drop every room socket.
  publicDir: command === 'build' || isPreview ? '../game/dist' : false,
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, './src')
    }
  },
  server: {
    host: '127.0.0.1',
    port: 8798,
    strictPort: true
  }
}))
