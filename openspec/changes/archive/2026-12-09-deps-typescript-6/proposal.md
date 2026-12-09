## GitHub Issues

#874

## Why

- Problem statement: `typescript` is pinned at `^5.9.3`; TS 6.0 is current and the project should not fall behind.
- Why now / impact: Ceiling is set by peers. `typescript-eslint` requires `<6.1.0` and `ts-jest` requires `<7`, so TS 6.0.3 is the highest version satisfying both; TS 7.0.2 does not (tracked in the blocked-upgrades issue).
- Current vs desired behavior: Today `tsc --noEmit`, ts-jest, `next build` and lint pass on TS 5.9. Desired: same on TS 6.0.3 with any new errors/deprecations fixed.
- Constraints, assumptions, edge cases: Next 16.x declares no TS peer, so acceptance is verified empirically via `next build`. TS 6 deprecates/removes several compiler options (e.g. `moduleResolution: node10`, `baseUrl` behavior, `target: ES5`); current `tsconfig.json` uses `bundler` resolution and `ES2017`, so impact is expected to be small but unverified. `package.json`/`package-lock.json` are also touched by parallel dependency-upgrade changes, so lockfile conflicts are expected.

## Scope

### In Scope

- Bump `typescript` to `6.0.3` (exact or caret within 6.0.x per repo convention).
- Fix type errors, deprecation warnings and tsconfig option changes surfaced by `tsc --noEmit`, jest (ts-jest), `next build` and lint.
- Confirm Next 16.x builds and runs with TS 6.
- Rebase on origin/main and regenerate `package-lock.json` before PR.

### Out of Scope (non-goals)

- TypeScript 7 (blocked by peers).
- Upgrading `typescript-eslint`, `ts-jest`, Next or other dependencies.
- Behavioral/feature changes to the app.

## What Changes

- `package.json`: `typescript` → 6.0.3; `package-lock.json` regenerated.
- `tsconfig.json` (and any jest/ts-jest tsconfig): adjust options only if TS 6 requires.
- Minimal source fixes for new compile errors, if any.
- Capabilities: none new or modified (tooling-only; `skip_specs: true`).

## Risks

- Risk: New strictness/removed options break build or tests. Impact: CI red. Mitigation: run tsc, jest, lint, `next build` locally; fix minimally.
- Risk: Peer-dependency warnings from Next/ts-jest/typescript-eslint. Impact: install noise or failure. Mitigation: verify `npm ls typescript`; do not use `--force`/`--legacy-peer-deps` unless already repo convention.
- Risk: Lockfile conflicts with parallel dep PRs. Impact: merge friction. Mitigation: rebase on origin/main and regenerate lockfile, never hand-merge.

## Open Questions

- No unresolved ambiguity exists; whether TS 6.0.3 needs any tsconfig changes is determined during apply (blocker for apply: no).

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
