# rtl-setup Specification

## Purpose

Defines the React Testing Library (RTL) and Jest jsdom test infrastructure, global `jest-dom` matcher setup, and the `CombatStatsRow` RTL smoke test.

## Requirements

### Requirement: RTL packages installed

The system SHALL have `@testing-library/react`, `@testing-library/jest-dom`, and `@testing-library/user-event` listed in `devDependencies` in `package.json` and resolvable in `node_modules`.

#### Scenario: Packages present after install

- **Given** a clean checkout with `npm install` run
- **When** a test file imports `@testing-library/react`
- **Then** the import resolves without error and `render`, `screen` are available

### Requirement: jest-dom matchers globally available

The system SHALL make jest-dom custom matchers (e.g. `toBeInTheDocument`, `toHaveTextContent`) available in all unit tests without per-file imports.

#### Scenario: Matcher resolves without import

- **Given** `jest.setup.ts` imports `@testing-library/jest-dom`
- **When** a test file calls `expect(element).toBeInTheDocument()` with no local import
- **Then** the assertion passes (or fails on content mismatch) — it does not throw `toBeInTheDocument is not a function`

#### Scenario: TypeScript recognises matcher types

- **Given** the project's `tsconfig.json` picks up types from installed packages
- **When** a test file uses `toBeInTheDocument` without explicit type import
- **Then** TypeScript compiles without error

### Requirement: smoke test for CombatStatsRow using RTL

The system SHALL have a passing RTL smoke test at `tests/unit/CombatStatsRow.rtl.test.tsx` that renders `CombatStatsRow` and asserts on visible text using `screen` queries and jest-dom matchers.

#### Scenario: Smoke test passes

- **Given** RTL packages are installed and jest-dom is configured
- **When** `npm run test:unit -- --testPathPattern=CombatStatsRow.rtl` is run
- **Then** all assertions pass and the test exits 0

#### Scenario: Smoke test uses RTL APIs exclusively

- **Given** the smoke test file
- **When** it is read
- **Then** it imports from `@testing-library/react`, uses `render` and `screen`, and uses `toBeInTheDocument` or equivalent jest-dom matchers — no `createRoot`, no `container.querySelector`

### Requirement: Jest global test environment

The system SHALL use `jsdom` as the default `testEnvironment` in `jest.config.js` so component tests can use browser globals (`document`, `window`) without per-file docblock overrides.

#### Scenario: All existing tests still pass under jsdom

- **Given** `jest.config.js` with `testEnvironment: "jsdom"`
- **When** `npm run test:unit` is run (full unit suite, excluding integration)
- **Then** all previously-passing tests still pass; no new failures introduced

#### Scenario: Integration tests are unaffected

- **Given** `jest.integration.config.js` retains its own `testEnvironment: "node"`
- **When** `npm run test:integration` is run
- **Then** all integration tests pass as before

### Requirement: Operability

The system SHALL allow new component `.test.tsx` files to use `@testing-library/react` and `jest-dom` matchers without per-file jsdom docblocks or local matcher imports.

#### Scenario: New RTL test requires no extra boilerplate

- **Given** RTL installed and jsdom as global env
- **When** a contributor creates a new `.test.tsx` file and imports from `@testing-library/react`
- **Then** the test runs with `render`, `screen`, and jest-dom matchers immediately available — no docblock, no local jest-dom import needed
