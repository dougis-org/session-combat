## GitHub Issues

- #871

## Why

- Problem statement: `npm audit` reports 43 vulnerabilities (3 critical, 8 high, 32 moderate). Direct deps `next` (critical: RCE in `next/og` ImageResponse / `use cache` fill) and `zod` (high: memory exhaustion on oversized constrained collections) are affected, plus transitive `cross-spawn`, `handlebars`, `follow-redirects`, `undici`, `ws`, `sharp`, `source-map-js`, `brace-expansion`, `@grpc/grpc-js`.
- Why now / impact: critical RCE in the web framework of a deployed app; `zod` validates request bodies, so the DoS vector is reachable from user input.
- Current vs desired behavior: `next` 16.3.3, `@next/eslint-plugin-next` pinned 16.3.3, `zod` ^4.5.4, `overrides` only `qs`. Desired: `next` 16.5.1 (plugin pinned to match), `zod` 4.6.7, transitive findings resolved, `npm audit --omit=dev` shows no critical/high.
- Constraints, assumptions, edge cases: other dependency-upgrade changes are proposed in parallel and also touch `package.json` / `package-lock.json`; lockfile conflicts are expected. Assumes 16.3.3 → 16.5.1 and zod 4.5 → 4.6 contain no breaking API changes affecting this repo (to be verified by the full test suites). Dev-only findings that cannot be fixed without breaking changes are acceptable if documented.

## Scope

### In Scope

- Bump `next` to 16.5.1 and `@next/eslint-plugin-next` (pinned) to match.
- Bump `zod` to 4.6.7.
- Resolve transitive critical/high findings via `npm audit fix`; add `overrides` only where a parent cannot move.
- Fix any code/type/lint breakage caused by the bumps.

### Out of Scope (non-goals)

- Moderate-severity findings with no non-breaking fix; `npm audit fix --force` major bumps.
- Unrelated dependency upgrades (handled by parallel changes).
- Feature or behavior changes in the app.

## What Changes

- `package.json` / `package-lock.json`: version bumps and, if needed, `overrides` entries.
- Minimal source fixes if the upgrades require them.
- New capability documenting the audit baseline requirement.

### Capabilities

#### New Capabilities

- `dependency-security-baseline`: production dependency tree has no critical/high `npm audit` findings.

#### Modified Capabilities

- None.

## Risks

- Risk: Next minor bump changes behavior (build, routing, caching) → impact: regressions → mitigation: typecheck, unit, integration, e2e must pass.
- Risk: lockfile conflicts with parallel dependency PRs → impact: merge friction → mitigation: rebase on `origin/main` and regenerate `package-lock.json` (never hand-merge) before opening the PR.
- Risk: `overrides` mask incompatible transitive versions → mitigation: use only when a parent cannot move; document each.

## Open Questions

- No unresolved ambiguity. Remaining dev-only findings after fix are to be recorded in the PR description (blocker for apply: no).

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
