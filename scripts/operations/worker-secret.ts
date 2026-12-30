import { join } from 'node:path'
import { parseArgs } from 'node:util'

import { readSecret } from './bitwarden.ts'
import { HOSTING } from './hosting.ts'
import { SECRET_ENTRIES } from './secret-entries.ts'
import {
  exitWithError,
  printStep,
  REPOSITORY_ROOT,
  runCommand
} from './shell.ts'

const SCOPE = 'worker:secret'

const USAGE = `pnpm worker:secret — sets a secret of the Worker from its Bitwarden entry,
the value going from Bitwarden to cf without being printed or written.
Run it after adding or renewing a value the Worker reads at run time.

Usage: pnpm worker:secret <NAME> <entry> [--dry-run]

  <NAME>      the variable the Worker reads (ADMIN_KEY)
  <entry>     the personal Bitwarden entry holding it ("arbor ADMIN_KEY")
  --dry-run   read both secrets, say what would be set, set nothing
  -h, --help  this help

Needs cf and cloudflare.config.ts in HOSTING.workerDirectory (hosting.ts), the Worker
deployed once, and the Bitwarden entry "${SECRET_ENTRIES.cloudflareToken}"
(docs/operations/secrets.md).
Exits 0 once set, 1 when a secret cannot be read or cf refuses, 2 on a
bad option.`

const readOptions = () => {
  try {
    return parseArgs({
      allowPositionals: true,
      options: {
        'dry-run': { type: 'boolean' },
        help: { short: 'h', type: 'boolean' }
      }
    })
  } catch (error) {
    process.stderr.write(
      `${SCOPE}: ${error instanceof Error ? error.message : String(error)}\n${USAGE}\n`
    )
    process.exit(2)
  }
}

const { positionals, values } = readOptions()
if (values.help) {
  process.stdout.write(`${USAGE}\n`)
  process.exit(0)
}

const [name, entry] = positionals
if (
  !name ||
  !entry ||
  positionals.length > 2 ||
  !/^[A-Z][A-Z0-9_]*$/.test(name) ||
  // the entry reaches `bw get` through the shell: letters, digits, spaces, dots and dashes only
  !/^[\w .-]+$/.test(entry)
) {
  process.stderr.write(
    `${SCOPE}: give the variable in capitals, then the Bitwarden entry (letters, digits, spaces, dots, dashes)\n${USAGE}\n`
  )
  process.exit(2)
}

const unwrap = (secret: ReturnType<typeof readSecret>) =>
  secret.status === 'success' ? secret.data : exitWithError(SCOPE, secret.error)

const value = unwrap(readSecret(entry))
const cloudflareToken = unwrap(readSecret(SECRET_ENTRIES.cloudflareToken))

if (values['dry-run']) {
  printStep(
    SCOPE,
    `dry run: would set ${name} from "${entry}" with cf workers secrets update`
  )
  process.exit(0)
}

// the value reaches cf on stdin only; its own output stays on the console
const set = runCommand(
  `pnpm exec cf workers secrets update ${name} --worker ${HOSTING.workerName} --type secret_text`,
  {
    cwd: join(REPOSITORY_ROOT, HOSTING.workerDirectory),
    env: {
      ...process.env,
      CLOUDFLARE_ACCOUNT_ID: HOSTING.cloudflareAccountId,
      CLOUDFLARE_API_TOKEN: cloudflareToken
    },
    input: value
  }
)
if (!set) {
  exitWithError(SCOPE, `cf refused ${name}: see docs/operations/hosting.md`)
}

printStep(SCOPE, `${name} set from "${entry}"`)
