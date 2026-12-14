## ADDED Requirements

This document details *changes* to requirements and is additive to the [`design.md`](../../design.md) document, not a replacement.

### Requirement: ADDED Import rules resolve TypeScript path aliases

The system SHALL resolve `@/` TypeScript path aliases in `import/*` ESLint rules via `eslint-import-resolver-typescript`, and SHALL load the resolver without configuration errors.

#### Scenario: Alias import resolves

- **Given** a source file importing a module through a `tsconfig.json` path alias
- **When** `npm run lint` runs
- **Then** no unresolved-import error is reported for that import and ESLint exits without a config-load error

#### Scenario: Unresolvable import is still flagged

- **Given** a scratch file importing a nonexistent module path (not committed)
- **When** ESLint runs with an `import/*` resolution rule enabled
- **Then** the import is reported as unresolved (if no enabled rule can report it, the resolver loads and lint output matches `main`)

### Requirement: ADDED Configured globals environments exist

The system SHALL source `languageOptions.globals` in `eslint.config.mjs` from `globals` environments that exist in the installed `globals` version.

#### Scenario: Globals load

- **Given** the installed `globals` major version
- **When** `eslint.config.mjs` is loaded
- **Then** `globals.browser` and `globals.node` are defined and `npm run lint` produces no new `no-undef` findings versus `main`

## Traceability

- Proposal (resolver verification) -> Import rules resolve TypeScript path aliases
- Proposal (globals check) -> Configured globals environments exist
- Design Decision 3 -> Import rules resolve TypeScript path aliases
- Requirements -> Task(s): tasks 3-4 (resolver, globals)
