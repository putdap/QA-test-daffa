# 02 — Quality System

## What it protects

The net has two layers:

1. **Workflow gate** (`scripts/workflow-gate.mjs`, PR template, CI): a pull request cannot proceed unless it links a PRD/spec, acceptance criteria or test scenarios, a solution/design plan, and a regression test.
2. **Code net** (`scripts/quality-net.mjs`, `quality.yml`): CI builds the React app and checks real regression contracts for authenticated API requests, vacancy skill removal, merge integrity, and quality documentation.

It deliberately does not claim database or live AI coverage. Those require Ruby/PostgreSQL/Redis and credentials and should be added as Rails request/model tests and browser E2E tests in later increments.

## Run locally

```powershell
cd web
npm install
npm run build
node ..\scripts\quality-net.mjs
node ..\scripts\workflow-gate.mjs
```

The workflow-gate script passes locally unless `GITHUB_EVENT_PATH` is set, because GitHub supplies PR body data only in the pull-request event.

## Extend safely

- Add one source-contract check for each recurring data seam, not broad coverage-percentage targets.
- For API behavior, add RSpec request/model specs under `api/spec` and run `bundle exec rspec` in CI.
- A check must assert persisted/API outcome, not only a rendered screen.
- Never weaken or delete a failing assertion; fix the root cause, or document an explicit P0/P1 release risk with an owner.

## Red-to-green story

### Red 1 — malformed authenticated API client

- **Red evidence:** `web/src/services/api.ts` contained `******` as the Authorization assignment and an invalid template fragment.
- **Fix:** restored `Authorization: Bearer ${token}` and corrected default API/WS ports to 3001.
- **Green:** quality-net asserts both contracts and the TypeScript/Vite build can parse the client.

### Red 2 — removed vacancy skills remained persisted

- **Red evidence:** remove controls changed only React Hook Form field state; no `_destroy` row was sent on update.
- **Fix:** track removed persisted IDs, append `_destroy: true` nested attributes, and show load failures instead of allowing a blank overwrite.
- **Green:** quality-net asserts the `_destroy` contract; the web build verifies the TypeScript data shape.

### Red 3 — repository setup corruption

- **Red evidence:** root README contained unresolved merge conflict markers.
- **Fix:** replaced it with a neutral setup/quality README.
- **Green:** quality-net rejects merge-marker patterns.

## Pull-request gate evidence

- **Blocked PR:** [#2 Demonstrate blocked workflow gate](https://github.com/putdap/QA-test-daffa/pull/2)
  - Missing PRD/spec, acceptance/test scenarios, design plan, and regression-test checkbox.
  - Red workflow run: [47497414615](https://github.com/putdap/QA-test-daffa/actions/runs/47497414615)
- **Passing PR:** [#1 Demonstrate passing workflow gate](https://github.com/putdap/QA-test-daffa/pull/1)
  - PR description links the audit, quality-system evidence, and regression quality net and checks all ready inputs.
  - Green workflow run: [47497409631](https://github.com/putdap/QA-test-daffa/actions/runs/47497409631)

The `main` branch also has a classic branch-protection rule requiring pull requests and passing status checks before merge.
