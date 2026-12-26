# eslint-config Specification

## Purpose

Configure ESLint in `eslint.config.mjs` using direct plugin imports so linting loads cleanly in sandboxed environments without `eslint-config-next`, while preserving Next.js/React/TypeScript rules, ignored paths, and test import restrictions.

## Requirements

### Requirement: ESLint config loads without missing-package error

The system SHALL load `eslint.config.mjs` successfully in environments where only direct `devDependencies` are available (e.g., Codacy's sandboxed ESLint container).

#### Scenario: Config loads in sandboxed environment

- **Given** an environment with only the project's direct `devDependencies` available in `node_modules`
- **When** ESLint initialises and loads `eslint.config.mjs`
- **Then** ESLint exits with code 0 (or a lint-finding code, not a config-load error)

#### Scenario: No missing-package error in local environment

- **Given** a developer's local checkout with all deps installed
- **When** `npx eslint .` is run
- **Then** the output contains no `Cannot find package` or `MODULE_NOT_FOUND` errors

### Requirement: ESLint config resolves Next.js, React, TypeScript, ignore, and test rules

The system SHALL configure `eslint.config.mjs` with direct imports for the Next.js, React, React Hooks, TypeScript, import, and jsx-a11y rules, merged ignore patterns, and the `@jest/globals` restriction for test files.

#### Scenario: Resolved config includes Next.js, React, and TypeScript plugins for TS files

- **Given** `eslint.config.mjs` uses direct plugin imports
- **When** `npx eslint --print-config app/page.tsx` is run
- **Then** the resolved config includes the `@next/next`, `react`, `react-hooks`, `import`, `jsx-a11y`, and `@typescript-eslint` plugins and rules

#### Scenario: Ignored paths are excluded from linting

- **Given** `eslint.config.mjs` defines the merged ignores block
- **When** `npx eslint coverage/` or `npx eslint .next/` or `npx eslint docs/` is run
- **Then** ESLint reports no files matched and exits with no findings for those paths

#### Scenario: `no-restricted-imports` rule is enforced for test files

- **Given** `eslint.config.mjs` restricts `@jest/globals` in `tests/**/*.{ts,tsx,js,jsx}`
- **When** a file in `tests/` imports from `@jest/globals`
- **Then** ESLint reports an error for that import
