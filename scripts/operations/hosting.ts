/** Where this app is hosted. docs/operations/hosting.md describes each piece. */
export const HOSTING = {
  cloudflareAccountId: '431a529079f2d76802b95056e39950f0',
  /** The `adrienlcp.com` zone, home of every personal project. */
  cloudflareZoneId: '7287a21bea71667f9344cb4f80087729',
  githubRepository: 'AdrienLcp/parallax',
  publicDomain: 'parallax.adrienlcp.com',
  /** Where cf and cloudflare.config.ts live: the Worker's app in this monorepo. */
  workerDirectory: 'apps/server',
  /** `name` in `apps/server/cloudflare.config.ts`. */
  workerName: 'parallax'
} as const
