Only record what the proposal does not already say; "see proposal" for goals, non-goals, risks, questions.

## Context

- `Dockerfile` (`ARG NODE_VERSION`, base `node:${NODE_VERSION}-slim`) feeds the Fly/Depot deploy build; `.github/workflows/build-test.yml` has five `actions/setup-node` steps with a hardcoded `node-version`; `.nvmrc` = `24`; `package.json` `engines.node` = `>=24.0.0`.

## Goals / Non-Goals

- Goals: see proposal. Additionally keep one Node version value consistent across Dockerfile and all workflow jobs.
- Non-goals: see proposal.

## Decisions

### Decision 1: Pin Dockerfile and CI to the same exact Node 24 LTS patch

- Chosen: set Dockerfile `NODE_VERSION` and every workflow `node-version` to the same exact current 24.x LTS patch. Alternatives: `node-version-file: .nvmrc` (major only, floats patches, less reproducible); `'24'` (floats). Rationale: matches existing exact-pin convention and reproducibility; the patch is chosen at implementation from the latest LTS release.
- Proposal element addressed: Dockerfile and CI move to Node 24.
- Requirements and testability: functional — `grep` shows no `22.` Node pin remains; CI and `docker build` succeed. Spec scenarios: "CI jobs use the engines Node major", "Docker image uses the engines Node major".

### Decision 2: `@types/node` stays on 24.x (^24.19.4)

- Chosen: bump within 24.x via `npm install -D @types/node@^24.19.4`; alternatives: 26.x (rejected, types must match runtime major). Rationale: type definitions track the runtime major.
- Proposal element addressed: `@types/node` bump.
- Requirements and testability: `npm ls @types/node` reports 24.19.x or later 24.x; `tsc`/build passes. Scenario: "Type definitions match runtime major".

### Decision 3: Lockfile regenerated after rebase, never hand-merged

- Chosen: rebase on `origin/main`, resolve `package.json` only, then regenerate `package-lock.json` with npm (`git checkout origin/main -- package-lock.json && npm install`). Alternative: hand-merge lock conflicts (rejected: error-prone with parallel dependency PRs).
- Proposal element addressed: parallel-change lockfile conflicts.
- Requirements and testability: `npm ci` succeeds on the regenerated lock; CI green. Scenario: "Docker image uses the engines Node major" (npm ci in image).

## Risks / Trade-offs

- See proposal. Exact pinning means patch bumps need manual updates (accepted, existing convention).

## Rollback / Mitigation

- Trigger: failing deploy or CI regression attributable to Node 24. Steps: revert the PR (restores Node 22 pins and previous `@types/node`); redeploy. No data migration. Verify: CI green and Fly health check passes after rollback.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: fix in code; never waive, lower or skip a check.
- If security checks fail: fix before merge; escalate to the user if a finding looks wrong.
- If required reviews are blocked/stale: re-request review; ask the user after 24h.
- Escalation path and timeout: after two fix iterations, escalate to the user.

## Open Questions

- None.

## Traceability

- Proposal element (Dockerfile/CI to Node 24) -> Requirement: Runtime Node major matches engines
- Proposal element (@types/node 24.x) -> Requirement: Runtime Node major matches engines
- Design Decision 1 -> scenarios "CI jobs use..." and "Docker image uses..."
- Design Decision 2 -> scenario "Type definitions match runtime major"
- Requirement -> Tasks 1-4 in tasks.md
