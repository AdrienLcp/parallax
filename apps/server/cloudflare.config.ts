import { bindings, defineConfig, exports } from 'cf/config'

import * as entrypoint from './src/index.ts' with { type: 'cf-worker' }

export default defineConfig({
  worker: {
    assets: {
      notFoundHandling: 'single-page-application',
      runWorkerFirst: ['/api/*', '/ws/*']
    },
    compatibilityDate: '2026-11-05',
    // The deploy creates the custom domain and its DNS record. No workers.dev
    // host: the subdomain is the only address anything links to.
    domains: ['parallax.adrienlcp.com'],
    entrypoint,
    env: {
      // Only a display opens rooms, a few a day: ten a minute from one address is
      // already a script. Namespaces are account-wide; melee holds the 1000s.
      ROOM_CREATION_LIMITER: bindings.rateLimit({
        namespace: '2001',
        simple: {
          limit: 10,
          period: 60
        }
      })
    },
    // The free plan only offers Durable Objects backed by SQLite.
    exports: {
      RoomObject: exports.durableObject({
        storage: 'sqlite'
      })
    },
    name: 'parallax',
    observability: {
      enabled: true
    },
    workersDev: false
  }
})
