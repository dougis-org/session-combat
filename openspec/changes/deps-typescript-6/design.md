## Context

- Touches `package.json`, `package-lock.json`, `tsconfig.json` (`moduleResolution: bundler`, `target: ES2017`, `strict`, `isolatedModules`, `paths`), ts-jest config, and the Next build type-check.
- Peer ceiling: `typescript-eslint` `<6.1.0`, `ts-jest` `<7`; Next declares no TS peer.

## Goals / Non-Goals

- Goals: green `tsc --noEmit`, jest, lint, `next build` on TS 6.0.3 with minimal config/source changes.
- Non-goals: see proposal.

## Decisions

### Decision 1: Pin TypeScript to 6.0.3 within 6.0.x

- Chosen: `~6.0.3` (or repo's existing range style limited to <6.1.0); alternatives: `^6.0.3` (would allow 6.1 which breaks typescript-eslint peer), TS 7 (blocked).
- Proposal element addressed: bump `typescript` to 6.0.3.
- Requirements/testability: `npm ls typescript` shows 6.0.3 with no peer errors; spec scenarios N/A (`skip_specs`), see tests.md.

### Decision 2: Fix forward with minimal tsconfig/source edits

- Chosen: address only errors/deprecations reported by tsc/jest/next/lint; do not use `ignoreDeprecations` unless a deprecated option cannot be removed, and then record why. Alternative: blanket suppression — rejected as it defers breakage to TS 7.
- Proposal element addressed: fix new errors/deprecations.
- Requirements/testability: all four verification commands pass; no new `@ts-ignore`/`@ts-expect-error` without justification.

### Decision 3: Regenerate lockfile after rebase

- Chosen: rebase on origin/main, then `npm install` to regenerate `package-lock.json` (delete conflicting lockfile and regenerate; never hand-merge). Alternative: hand-merge — rejected as error-prone with parallel dep PRs.
- Proposal element addressed: lockfile conflict risk.
- Requirements/testability: lockfile diff contains only expected TS-related changes; `npm ci` succeeds.

## Risks / Trade-offs

- See proposal. Trade-off: tilde range means a later manual bump is needed for 6.1.

## Rollback / Mitigation

- Trigger: unresolvable build/test failure on TS 6. Steps: revert the PR (restores `typescript@^5.9.3` and prior lockfile); no data migration. Verify with `npm ci` and the four checks.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: fix on the branch; do not waive or disable gates.
- If security checks fail: fix or escalate to the user; no bypass.
- If required reviews are blocked/stale: ping the user; do not bypass branch protection.
- Escalation path and timeout: report to the user if blocked more than one CI cycle.

## Open Questions

- None.
