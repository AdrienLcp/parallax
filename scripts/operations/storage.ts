import { parseArgs } from 'node:util'

import { readSecret } from './bitwarden.ts'
import { HOSTING } from './hosting.ts'
import { SECRET_ENTRIES } from './secret-entries.ts'
import { exitWithError, printStep } from './shell.ts'

const SCOPE = 'storage'

const USAGE = `pnpm storage — what the Durable Objects of the Cloudflare account hold, project
by project, against the 5 GB the free plan gives the whole account: the same
answer from every repository that has it. Run it to see who fills the quota, or
before an evening that will. Fresco runs it every day and mails past the alert.

Usage: pnpm storage [--alert-at <percent>]

  --alert-at <percent>  the share of the quota that fails the run (default: 50)
  -h, --help            this help

Reads the token in CLOUDFLARE_API_TOKEN, or the Bitwarden entry
"${SECRET_ENTRIES.cloudflareToken}" once unlocked (docs/operations/secrets.md).
Reads Cloudflare only; changes nothing.
Exits 0 under the threshold, 1 from it on or when Cloudflare cannot be read, 2
on a bad option. Fresco's docs/operations/hosting.md, Storage, says what to do
then.`

/** For the whole account, in Cloudflare's gigabytes: https://developers.cloudflare.com/durable-objects/platform/limits/ */
const FREE_PLAN_BYTES = 5_000_000_000

/** Long enough to hold a figure for every project, whenever Cloudflare last took it. */
const WINDOW_DAYS = 2

const refuse = (message: string): never => {
  process.stderr.write(`${SCOPE}: ${message}\n${USAGE}\n`)
  process.exit(2)
}

const readOptions = () => {
  try {
    return parseArgs({
      options: {
        'alert-at': { default: '50', type: 'string' },
        help: { short: 'h', type: 'boolean' }
      }
    }).values
  } catch (error) {
    return refuse(error instanceof Error ? error.message : String(error))
  }
}

const options = readOptions()
if (options.help) {
  process.stdout.write(`${USAGE}\n`)
  process.exit(0)
}
const alertAt = Number(options['alert-at'])
if (!(alertAt > 0 && alertAt <= 100)) {
  refuse('--alert-at takes a percentage, above 0 and up to 100')
}

const readBitwardenToken = () => {
  const secret = readSecret(SECRET_ENTRIES.cloudflareToken)

  return secret.status === 'success'
    ? secret.data
    : exitWithError(SCOPE, secret.error)
}

const token = process.env.CLOUDFLARE_API_TOKEN || readBitwardenToken()

const askCloudflare = async (
  path: string,
  init: RequestInit = {}
): Promise<unknown> => {
  const response = await fetch(`https://api.cloudflare.com/client/v4/${path}`, {
    ...init,
    headers: { authorization: `Bearer ${token}` }
  })
  if (!response.ok) {
    exitWithError(SCOPE, `Cloudflare answered ${response.status} on ${path}`)
  }

  return response.json()
}

const account = HOSTING.cloudflareAccountId
const since = Temporal.Now.plainDateISO('UTC')
  .subtract({ days: WINDOW_DAYS })
  .toString()

type Namespace = { id: string; script: string | null }

const isNamespaceList = (body: unknown): body is { result: Namespace[] } =>
  typeof body === 'object' &&
  body !== null &&
  'result' in body &&
  Array.isArray(body.result)

type Stored = {
  dimensions: { namespaceId: string }
  max: { storedBytes: number }
}

/** GraphQL refuses with a 200 and "data": null. */
const isStorage = (
  body: unknown
): body is { data: { viewer: { accounts: { stored: Stored[] }[] } } } =>
  typeof body === 'object' &&
  body !== null &&
  'data' in body &&
  body.data !== null

const [namespaces, storage] = await Promise.all([
  askCloudflare(
    `accounts/${account}/workers/durable_objects/namespaces?per_page=1000`
  ),
  askCloudflare('graphql', {
    body: JSON.stringify({
      query: `query ($account: String!, $since: Date!) { viewer { accounts(filter: { accountTag: $account }) {
        stored: durableObjectsSqlStorageGroups(limit: 1000, filter: { date_geq: $since }) { dimensions { namespaceId } max { storedBytes } }
      } } }`,
      variables: { account, since }
    }),
    method: 'POST'
  })
])

// An empty answer is a figure that could not be read, never an empty account.
const stored = isStorage(storage)
  ? (storage.data.viewer.accounts[0]?.stored ?? [])
  : []
if (stored.length === 0) {
  exitWithError(
    SCOPE,
    `Cloudflare gave no storage figure: ${JSON.stringify(storage)}`
  )
}

const projectOf = new Map(
  isNamespaceList(namespaces)
    ? namespaces.result.map(({ id, script }) => [id, script])
    : []
)
const bytesByProject = new Map<string, number>()
for (const { dimensions, max } of stored) {
  const project = projectOf.get(dimensions.namespaceId) ?? 'unknown'
  bytesByProject.set(
    project,
    (bytesByProject.get(project) ?? 0) + max.storedBytes
  )
}

const megabytes = (bytes: number) => `${(bytes / 1_000_000).toFixed(1)} MB`

for (const [project, bytes] of [...bytesByProject].toSorted(
  ([, one], [, other]) => other - one
)) {
  printStep(SCOPE, `${megabytes(bytes).padStart(10)}  ${project}`)
}

const total = [...bytesByProject.values()].reduce(
  (sum, bytes) => sum + bytes,
  0
)
const share = (total / FREE_PLAN_BYTES) * 100
const summary = `${megabytes(total)} of ${megabytes(FREE_PLAN_BYTES)}, ${share.toFixed(1)} % of the account's quota`

if (share >= alertAt) {
  exitWithError(
    SCOPE,
    `${summary}: past the ${alertAt} % alert. Fresco's docs/operations/hosting.md, Storage`
  )
}
printStep(SCOPE, summary)
