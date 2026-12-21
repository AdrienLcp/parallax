# When a step breaks

Find the step, read its log, apply the fix. The pages of each action carry
their own table of errors; this one covers what lies between them.

## Read the failure

The CI run of the last commit, or of `<sha>`:

```powershell
pnpm ci:watch
```

Expected: one `ok` or `FAIL` line per job, then, on a red run, the end of
each failing job's log up to its first error, and the command that re-runs the
failed jobs once the cause is fixed — or straight away for a network hiccup.
`pnpm ci:watch --help` gives its options.

## By step

| Step              | Symptom                                                 | Fix                                                                                                                         |
| ----------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| CI `pnpm install` | `ERR_PNPM_OUTDATED_LOCKFILE`                            | `pnpm install` here, commit `pnpm-lock.yaml`, ship.                                                                         |
| CI lint           | `biome ci` errors                                       | `pnpm lint` here, commit, ship.                                                                                             |
| CI spelling       | `Unknown word`                                          | Fix the typo, or add a real word to `cspell.json` → `words`.                                                                |
| CI build or tests | A failing test or type error                            | Reproduce with `pnpm validate` here; fix; ship.                                                                             |
| CI deploy         | Step _skipped_                                          | The repository lacks `CLOUDFLARE_API_TOKEN`: `pnpm secrets:sync` ([secrets.md](secrets.md)), then `gh run rerun <id>`.      |
| CI deploy         | `Authentication error [code: 10000]`                    | The Cloudflare token expired or lost a permission: renew it ([secrets.md](secrets.md)).                                     |
| CI deploy         | `No access to the specified resource` after `Uploaded`  | The token lacks _Zone · Workers Routes · Edit_ on `adrienlcp.com`, needed for the custom domain ([secrets.md](secrets.md)). |
| CI build          | `wrangler types --check` says the types are out of date | `wrangler.jsonc` or Wrangler changed without its types: `pnpm --filter @parallax/server cf-typegen`, commit, ship.          |
| Site              | Old version still showing                               | Hard-reload. Check the CI run deployed the commit you expect.                                                               |
| Site              | Blank page, console errors                              | Undo the deploy ([deploying.md](deploying.md)), then reproduce locally.                                                     |
| Any script        | A `Bitwarden …` message                                 | [secrets.md](secrets.md), _Common errors_.                                                                                  |
| Any script        | `pnpm: command not found` or a wrong pnpm version       | `corepack enable`, open a new terminal.                                                                                     |

## Still stuck

- Cloudflare status: https://www.cloudflarestatus.com — GitHub:
  https://www.githubstatus.com
- Deploy by hand, from a clean clone of `main`, with the token read from
  Bitwarden: [hosting.md](hosting.md), _Deploy by hand_.
