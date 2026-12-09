## Context

- Touches `package.json`, `package-lock.json`; Next.js app (`next`, `@next/eslint-plugin-next`), request validation via `zod`. CI runs typecheck, unit, integration, e2e.

## Goals / Non-Goals

- Goal: smallest set of version changes that clears critical/high in `npm audit --omit=dev`. Non-goals: see proposal.

## Decisions

### Decision 1: Direct bumps first

- Chosen: set `next` to 16.5.1, `@next/eslint-plugin-next` to exactly 16.5.1 (stays pinned, matching next), `zod` to 4.6.7. Alternative: leave to `npm audit fix` — rejected, direct pins/ranges need explicit control.
- Proposal element addressed: next/zod bumps.
- Requirements/testability: spec "Direct dependencies at patched versions"; verified by `npm ls next zod`.

### Decision 2: Transitives via `npm audit fix`, overrides as fallback

- Chosen: run `npm audit fix` (no `--force`); add `overrides` only for packages whose parent cannot move, each with a justification note in the PR. Alternative: blanket overrides — rejected (masks incompatibility).
- Proposal element addressed: transitive findings.
- Requirements/testability: spec "No critical or high findings"; verified by `npm audit --omit=dev`.

### Decision 3: Lockfile regenerated after rebase

- Chosen: rebase on `origin/main`, on conflict discard lockfile conflict and regenerate with `npm install`; never hand-merge. Rationale: parallel dependency changes.
- Proposal element addressed: parallel-change risk.
- Testability: spec "Lockfile consistent"; `npm ci` succeeds.

## Risks / Trade-offs

- See proposal. Regeneration may pick up newer in-range versions; acceptable, re-run full validation after.

## Rollback / Mitigation

- Trigger: failing e2e/prod regression. Steps: revert the PR commit (no data migration). Verify `npm ci` and test suites on the revert.

## Operational Blocking Policy

- CI/quality gates/coverage fail: fix in code or dependency selection; never waive or lower gates.
- Security checks fail: do not merge; pin/override or escalate.
- Reviews blocked/stale: resolve every thread; ping reviewer.
- Escalation: after two fix iterations, escalate to the user.

## Open Questions

- None.
