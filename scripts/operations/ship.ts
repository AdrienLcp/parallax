import { setTimeout as wait } from 'node:timers/promises'

import { HOSTING } from './hosting.ts'
import {
  exitOnHelp,
  exitWithError,
  printStep,
  readCommand,
  runCommand
} from './shell.ts'

exitOnHelp(`pnpm ship — pushes main; the CI workflow validates and deploys it, and
this command follows that run to its end. Nothing is built or deployed from
this machine. Run it to deploy, once the work is committed on main.

Usage: pnpm ship [-h, --help]

Needs main checked out, everything committed, origin/main pulled; gh logged
in to follow the run (without it, the push is done and the Actions page printed).
Exits 0 once deployed (or pushed without gh), 1 when a check refuses, the push
fails or the CI run fails. docs/operations/deploying.md`)

const SCOPE = 'ship'
const CI_WORKFLOW = 'ci.yml'
const RUN_LOOKUP_ATTEMPTS = 15
const RUN_LOOKUP_INTERVAL_MS = 2000
const ACTIONS_URL = `https://github.com/${HOSTING.githubRepository}/actions`

const read = (command: string) => readCommand(command).stdout

if (read('git branch --show-current') !== 'main') {
  exitWithError(SCOPE, 'only main deploys: switch to main first')
}
if (read('git status --porcelain')) {
  exitWithError(
    SCOPE,
    'the working tree has uncommitted changes: commit or stash them first'
  )
}
if (!runCommand('git fetch --quiet origin main')) {
  exitWithError(SCOPE, 'could not reach origin')
}
if (read('git rev-list --count HEAD..origin/main') !== '0') {
  exitWithError(
    SCOPE,
    'origin/main has commits this checkout lacks: run `git pull --rebase` first'
  )
}
if (read('git rev-list --count origin/main..HEAD') === '0') {
  exitWithError(SCOPE, 'nothing to ship: origin/main already has every commit')
}

const commit = read('git rev-parse HEAD')
if (!runCommand('git push origin main')) {
  exitWithError(SCOPE, 'git push failed, nothing deployed')
}

const findRun = async (attemptsLeft: number): Promise<string> => {
  const { stdout } = readCommand(
    `gh run list -R ${HOSTING.githubRepository} --workflow ${CI_WORKFLOW} --commit ${commit} --json databaseId -q ".[0].databaseId"`
  )
  if (stdout || attemptsLeft <= 1) return stdout
  await wait(RUN_LOOKUP_INTERVAL_MS)

  return findRun(attemptsLeft - 1)
}

const runId = await findRun(RUN_LOOKUP_ATTEMPTS)
if (!runId) {
  printStep(SCOPE, `pushed; follow the deploy on ${ACTIONS_URL}`)
  process.exit(0)
}

printStep(SCOPE, `pushed; watching CI run ${runId}`)
if (
  !runCommand(
    `gh run watch ${runId} -R ${HOSTING.githubRepository} --exit-status`
  )
) {
  exitWithError(
    SCOPE,
    `the CI run failed: ${ACTIONS_URL}/runs/${runId} — see docs/operations/troubleshooting.md`
  )
}

printStep(SCOPE, `deployed to https://${HOSTING.publicDomain}`)
