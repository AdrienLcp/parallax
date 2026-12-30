import { resolve } from 'node:path'

import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, './src')
    }
  },
  test: {
    // Those run inside workerd: vitest.workerd.config.ts.
    exclude: ['src/**/*.workerd.test.ts'],
    include: ['src/**/*.test.ts'],
    name: 'server'
  }
})
