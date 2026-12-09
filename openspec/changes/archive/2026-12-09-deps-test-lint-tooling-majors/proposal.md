## GitHub Issues

#876

## Why

- Problem statement: Three independent dev-tooling dependencies lag a major version behind: `@testing-library/jest-dom` 7.0.1, `eslint-import-resolver-typescript` 3.10.1 (pinned), `globals` 16.4.0 (pinned).
- Why now / impact: Staying current avoids stacking breaking changes, keeps Dependabot/Renovate noise down, and picks up upstream fixes. No runtime/production code is affected.
- Current vs desired behavior: Today lint, typecheck and unit tests pass on the old majors. Desired: identical behavior (same rules firing, same path aliases resolved, same matchers/typings) on the new majors.
- Constraints, assumptions, edge cases:
  - `jest-dom` 8 requires Node >=22; repo `engines` is `>=24` and `.nvmrc` is 24, so satisfied.
  - `jest-dom` 8 peers `@testing-library/dom` 10, already satisfied via RTL 16.3.3; vitest peer is optional and unused (repo uses Jest).
  - `jest.setup.ts` imports `@testing-library/jest-dom` and `@testing-library/jest-dom/jest-globals`; assumed these entry points still exist in v8 (to verify).
  - `eslint-import-resolver-typescript` 4 has peers `*`; `eslint.config.mjs` configures it via `import/resolver.typescript.alwaysTryTypes`. Assumed option shape is unchanged (to verify).
  - `globals` 17 may remove/rename environments; `eslint.config.mjs` uses `globals.browser` and `globals.node` (to verify both still exist).
  - Assumption: the three upgrades are independent; separate commits are acceptable.

## Scope

### In Scope

- Bump `@testing-library/jest-dom` to 8.0.0 and adjust `jest.setup.ts` imports/typings only if required.
- Bump `eslint-import-resolver-typescript` to 4.4.6 (keep pinned style) and verify `import/*` rules resolve `@/` path aliases.
- Bump `globals` to 17.15.0 (keep pinned style) and adjust `eslint.config.mjs` only if environments were removed/renamed.
- Run `npm run lint`, `npm run typecheck` (tsc) and unit tests after each bump; one commit per package.
- Rebase on `origin/main` and regenerate `package-lock.json` before opening the PR, since sibling dependency-upgrade changes touch the same files.

### Out of Scope (non-goals)

- Other dependency majors (handled by parallel changes).
- New lint rules, config refactors, or test rewrites unrelated to the upgrades.
- Runtime/production dependency changes.

## What Changes

- `package.json` / `package-lock.json`: three version bumps.
- `jest.setup.ts` and `eslint.config.mjs`: only minimal compatibility edits if verification shows breakage.
- Specs: add requirements asserting alias resolution by import rules and jest-dom matcher availability.

### Capabilities

#### New Capabilities

- None.

#### Modified Capabilities

- `lint-config`: add requirements that `import/*` rules resolve TypeScript path aliases and that configured `globals` environments load without error.
- `test-environment-setup`: add requirement that jest-dom matchers and typings are available to unit tests via `jest.setup.ts`.

## Risks

- Risk: jest-dom 8 changes entry points or matcher typings, breaking `tsc` or tests. Impact: red typecheck/tests. Mitigation: run typecheck and unit tests after bump; adjust `jest.setup.ts` imports.
- Risk: resolver 4 silently stops resolving aliases, hiding `import/*` violations. Impact: lint gives false passes. Mitigation: verify with a deliberately unresolvable import (expect `import/no-unresolved`-style failure) and an alias import (expect pass), if those rules are enabled; otherwise confirm resolver loads without error.
- Risk: `globals` 17 drops an environment, causing `no-undef`-style failures. Mitigation: run lint; fix config.
- Risk: lockfile conflicts with parallel dependency PRs. Mitigation: rebase on `origin/main` and regenerate `package-lock.json` with npm, never hand-merge.

## Open Questions

- No unresolved ambiguity exists; verification items above are resolved during apply.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
