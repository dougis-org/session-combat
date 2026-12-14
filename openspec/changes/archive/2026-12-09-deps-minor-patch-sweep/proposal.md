## GitHub Issues

#872

## Why

- Problem statement: Many runtime and dev dependencies are behind their latest in-range (minor/patch) releases, accumulating drift and missing upstream fixes (e.g. `jsonwebtoken` 9.0.3, `mongodb` 7.x driver fixes, React 19.3.x).
- Why now / impact: Batching safe, non-major bumps into one PR keeps the upgrade surface small and avoids many tiny PRs. `next`/`zod` are handled by a separate security issue and are excluded.
- Current vs desired behavior: Current `package.json`/`package-lock.json` pin older versions. Desired: all listed packages at the target versions with lint, typecheck, unit, integration and e2e all green and no behavior change.
- Constraints, assumptions, edge cases:
  - No major version bumps.
  - `react`, `react-dom`, `@types/react`, `@types/react-dom` must stay aligned.
  - Exact-pinned packages (`radix-ui`, `@swc/helpers`, `eslint-plugin-react-hooks`, `typescript-eslint`) stay exact-pinned at the new version.
  - `patches/@drdreo+dice-box-threejs+1.1.0.patch` (applied by `patch-package` on postinstall) must still apply; `@drdreo/dice-box-threejs` itself is not changed.
  - Other dependency-upgrade changes run in parallel and also touch `package.json`/`package-lock.json`; the lockfile must be regenerated, never hand-merged.
  - Assumption: the versions listed in the issue exist on the registry and satisfy their current semver ranges (the `mongodb`, `lucide-react` jumps are in-range minors per the issue). Gap: issue lists `@types/jsonwebtoken`, `autoprefixer`, `pg`, `postcss`, `ts-jest` without exact targets for some; resolve to latest in-range at implementation time.

## Scope

### In Scope

- Runtime: `@opentelemetry/api` 1.10.0, `jsonwebtoken` 9.0.3, `lucide-react` 1.89, `mongodb` 7.10, `radix-ui` 1.8.4 (pinned), `react`/`react-dom` 19.3.1.
- Dev: `@playwright/test` 1.65.2, `@swc/helpers` 0.5.24 (pinned), `@tailwindcss/postcss` + `tailwindcss` 4.3.5, `@testcontainers/mongodb` + `@testcontainers/postgresql` 12.2.2, `@testing-library/user-event` 14.6.14, `@types/jsonwebtoken`, `@types/react` 19.3.3, `@types/react-dom` 19.3.0, `autoprefixer` 10.7.1, `eslint-plugin-react-hooks` 7.1.1 (pinned), `pg` 8.23.1 (and `@types/pg` if needed), `postcss` 8.5.34, `ts-jest` 29.4.15, `typescript-eslint` 8.75 (pinned).
- Fixing any lint/type/test breakage directly caused by these bumps.
- Verifying the dice-box patch still applies.

### Out of Scope (non-goals)

- Major version upgrades.
- `next` and `zod` (security issue).
- Feature or behavior changes, refactors unrelated to a bump-caused break.

## What Changes

- Update `package.json` version specifiers and regenerate `package-lock.json`.
- Minimal source/config fixes only if a bump breaks lint, typecheck or tests.
- No requirement-level behavior changes.

### Capabilities

#### New Capabilities

None.

#### Modified Capabilities

None. Tooling/dependency change; `skip_specs: true` set in `.openspec.yaml`.

## Risks

- Risk: `eslint-plugin-react-hooks` 7.1 or `typescript-eslint` 8.75 introduce new lint findings. Impact: lint fails. Mitigation: fix findings (or pin back with a documented reason).
- Risk: React 19.3 / `@types/react` 19.3 type changes break typecheck. Mitigation: bump together, fix types.
- Risk: `mongodb` 7.10 or `testcontainers` 12.2 alter integration behavior. Mitigation: run integration suite.
- Risk: dice-box patch no longer applies. Mitigation: verify `npm ci` postinstall; regenerate patch if needed.
- Risk: lockfile conflicts with parallel dependency PRs. Mitigation: rebase on `origin/main` and regenerate the lockfile before opening the PR.

## Open Questions

- No unresolved ambiguity exists; exact targets for packages listed without versions resolve to latest in-range at implementation time (blocker for apply: no).

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
