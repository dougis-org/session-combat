## GitHub Issues

#873

## Why

- Problem statement: `package.json` declares `engines.node >=24.0.0` and `.nvmrc` is `24`, but `Dockerfile` (`ARG NODE_VERSION=22.21.1`) and all five jobs in `.github/workflows/build-test.yml` (`node-version: '22.19.0'`) run Node 22. Production and CI therefore run a major version the project says it does not support.
- Why now / impact: Tests and deploys run on a runtime different from local dev (`.nvmrc`), so Node 24-only behavior (or breakage) is not caught before or after deploy. `@types/node` is already on 24.x but should track the runtime major.
- Current vs desired behavior: Current = Dockerfile/CI on Node 22, engines/.nvmrc on 24. Desired = Dockerfile, CI, `.nvmrc` and engines all on Node 24 (current LTS patch); `@types/node` on latest 24.x (24.19.4).
- Constraints, assumptions, edge cases:
  - `@types/node` must stay on 24.x; do NOT take 26.x (tracked in the blocked-upgrades issue).
  - `npm ci` must still run `patch-package` successfully on the Node 24 image (postinstall patches).
  - The Fly deploy build (Depot, `deploy.yml`) uses the Dockerfile; it must still build.
  - Assumption: a Node 24 LTS patch tag exists for `node:<ver>-slim` on Docker Hub; the exact patch is confirmed at implementation time.
  - Other dependency-upgrade changes run in parallel and also touch `package.json`/`package-lock.json`; lockfile conflicts are expected.

## Scope

### In Scope

- Update `Dockerfile` `NODE_VERSION` to the current Node 24 LTS patch.
- Update all `node-version` entries in `.github/workflows/build-test.yml` to Node 24 (single consistent value).
- Bump `@types/node` to latest 24.x (24.19.4) in `package.json`/`package-lock.json`.
- Verify `npm ci` (incl. `patch-package`), build, unit/integration tests, and Docker image build on Node 24.
- Before opening the PR: rebase on `origin/main` and regenerate `package-lock.json` (not hand-merge).

### Out of Scope (non-goals)

- Node 26 / `@types/node` 26 (tracked in the blocked-upgrades issue).
- Other dependency upgrades (handled by parallel changes).
- Application code changes unrelated to Node 24 compatibility.

## What Changes

- `Dockerfile`: `ARG NODE_VERSION=22.21.1` -> Node 24 LTS patch.
- `.github/workflows/build-test.yml`: five `node-version: '22.19.0'` -> Node 24 LTS patch.
- `package.json` / `package-lock.json`: `@types/node` -> `^24.19.4`.
- Any Node 24 incompatibility surfaced by CI fixed minimally.

### Capabilities

#### New Capabilities

- None.

#### Modified Capabilities

- `ci-build-test`: add a requirement that CI jobs and the production Docker image run the Node major declared in `package.json` `engines` (24).

## Risks

- Risk: Node 24 runtime behavior differences break tests or the app. Impact: CI/deploy failure. Mitigation: run full unit/integration/regression suites and Docker build on Node 24 before PR; fix minimally.
- Risk: `patch-package` patches fail to apply on dependencies under Node 24. Impact: `npm ci` fails. Mitigation: verify `npm ci` in the new image locally/CI.
- Risk: `package-lock.json` conflicts with parallel dependency-upgrade changes. Impact: merge friction/incorrect lock. Mitigation: rebase on `origin/main` and regenerate the lockfile with npm before opening the PR.
- Risk: Fly deploy build regression. Impact: failed deploy. Mitigation: build the Docker image locally and rely on the Depot build in `deploy.yml`.

## Open Questions

- No unresolved ambiguity exists. The exact Node 24 LTS patch is chosen at implementation time from the current release (blocker for apply: no).

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
