## Context

- Touched: `package.json`, `package-lock.json`, `jest.setup.ts` (imports `@testing-library/jest-dom` and `/jest-globals`), `eslint.config.mjs` (`globals.browser`/`globals.node`; `import/resolver` with `node` + `typescript { alwaysTryTypes: true }`).
- Test runner is Jest (not vitest); lint is ESLint 9 flat config; typecheck is `tsc --noEmit`.

## Goals / Non-Goals

- Goals: see proposal. Keep compatibility edits minimal and only where verification demands them.
- Non-goals: see proposal.

## Decisions

### Decision 1: Three independent bumps, one commit each

- Chosen: bump and verify each package separately (jest-dom, resolver, globals), committing after each passes lint + typecheck + unit tests. Alternative: one combined bump; rejected because a failure would be hard to attribute.
- Proposal element addressed: In Scope bullets 1-4.
- Requirements/testability: functional: gates green after each commit; non-functional: bisectable history. Spec: `test-environment-setup` "jest-dom matchers available", `lint-config` scenarios.

### Decision 2: Keep exact-pin style for pinned packages

- Chosen: `eslint-import-resolver-typescript` and `globals` remain exact-pinned (4.4.6, 17.15.0); `jest-dom` keeps its existing `^` range style (`^8.0.0`). Rationale: preserves current repo conventions.
- Proposal element addressed: What Changes (version bumps).
- Testability: `package.json` inspection.

### Decision 3: Prove alias resolution with a negative and positive check

- Chosen: after resolver bump, confirm an `@/` alias import resolves and a bogus import is flagged, using a temporary scratch file (not committed). If the `import/*` rules in use cannot flag unresolved imports, fall back to confirming ESLint loads the resolver with no error and `npm run lint` output is unchanged versus main.
- Proposal element addressed: Risk "resolver silently stops resolving aliases".
- Testability: spec scenario "Path aliases resolve in import rules".

### Decision 4: Lockfile regenerated, never hand-merged

- Chosen: before PR, rebase on `origin/main`; on `package-lock.json` conflict take main's version and run `npm install` to regenerate. Rationale: sibling dependency changes edit the same files.
- Proposal element addressed: Risk "lockfile conflicts".
- Testability: `npm ci` succeeds; lockfile diff contains only these three packages (and their transitive deps).

## Risks / Trade-offs

- See proposal. Trade-off: separate commits cost extra verification runs but give clean attribution.

## Rollback / Mitigation

- Trigger: any gate fails and cannot be fixed with a minimal config edit. Steps: revert the offending package's commit (or pin back to the prior version) and re-run `npm install` to refresh the lockfile. No data migration. Verify with lint, typecheck, unit tests.

## Operational Blocking Policy

- CI failures (including quality gates and coverage): fix in the PR; do not waive Verity findings or lower thresholds without human acceptance.
- Security checks: any new `npm audit` high/critical introduced by the bump blocks merge; resolve or hold that package back.
- Blocked/stale reviews: re-request review after 2 business days; escalate to the repo owner.
- Escalation path and timeout: repo owner (`@dougis`); if unresolved after 5 business days, drop the offending package from the PR and track it separately.

## Open Questions

- None.
