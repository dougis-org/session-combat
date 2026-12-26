# lint-config Specification

## Purpose
Define the ESLint 9 flat-config requirements so local lint runs work
reliably and ignore generated artifacts.

## Requirements

### Requirement: Lint script runs cleanly with ESLint 9 flat config
The system SHALL execute `npm run lint` from the repo root without error when
no lint violations exist in the codebase.

#### Scenario: Clean run on a violation-free codebase
- **Given** `npm ci` has been run and `eslint.config.mjs` is the sole ESLint
  config file
- **When** a developer runs `npm run lint`
- **Then** ESLint exits 0 with no configuration errors or deprecation warnings
  about unsupported flags

#### Scenario: ESLint flat config is loaded instead of legacy config
- **Given** `.eslintrc.json` has been deleted and `eslint.config.mjs` is present
- **When** `npm run lint` is executed
- **Then** ESLint uses the flat config and does not emit a warning about legacy
  config files being ignored

### Requirement: Lint covers source and test files and excludes generated output
The system SHALL lint all `.js`, `.jsx`, `.ts`, and `.tsx` files in the
project source and test directories, and SHALL NOT lint files in
`node_modules/`, `.next/`, `coverage/`, `coverage-e2e/`, or
`playwright-report/`.

#### Scenario: Test files are included in lint scope
- **Given** a lint violation is introduced into a file under `tests/`
- **When** `npm run lint` is executed
- **Then** ESLint reports the violation in that test file

#### Scenario: Build output is excluded from lint scope
- **Given** the `.next/` directory exists from a prior build
- **When** `npm run lint` is executed
- **Then** ESLint does not report errors for files under `.next/`
- **And** it does not attempt to parse generated output

### Requirement: Lint completes in a reasonable time
The system SHALL complete a full lint run in under 60 seconds on a standard
developer machine.

#### Scenario: Lint performance on clean checkout
- **Given** `npm ci` has been run and all source files are present
- **When** `npm run lint` is executed
- **Then** the process exits within 60 seconds

### Requirement: The lint script does not pass deprecated flags
The `lint` npm script SHALL invoke `eslint .` without the `--ext` flag.

#### Scenario: Lint script does not pass deprecated flags
- **Given** the `package.json` lint script reads `eslint .`
- **When** `npm run lint` is executed
- **Then** ESLint does not emit an error or warning about an unrecognized
  `--ext` option

### Requirement: No legacy eslint config file remains
The `.eslintrc.json` file SHALL NOT exist in the repository.

#### Scenario: Legacy config file is absent
- **Given** the repository root is inspected
- **When** `.eslintrc.json` is checked
- **Then** the file does not exist

### Requirement: Import rules resolve TypeScript path aliases

The system SHALL resolve `@/` TypeScript path aliases in `import/*` ESLint rules via `eslint-import-resolver-typescript`, and SHALL load the resolver without configuration errors.

#### Scenario: Alias import resolves

- **Given** a source file importing a module through a `tsconfig.json` path alias and an `import/*` unresolved-import rule (for example `import/no-unresolved`) enabled for that file
- **When** `npm run lint` runs
- **Then** no unresolved-import error is reported for that import and ESLint exits without a config-load error

#### Scenario: Unresolvable import is still flagged

- **Given** a scratch file importing a nonexistent module path (not committed)
- **When** ESLint runs with an `import/*` unresolved-import rule (for example `import/no-unresolved`) explicitly enabled for that file
- **Then** the import is reported as unresolved

Note: the repository's current config enables no unresolved-import rule, so the resolver is only verified to load without a config error and to leave lint output identical to `main`; the two scenarios above apply once such a rule is enabled.

### Requirement: Configured globals environments exist

The system SHALL source `languageOptions.globals` in `eslint.config.mjs` from `globals` environments that exist in the installed `globals` version.

#### Scenario: Globals load

- **Given** the installed `globals` major version
- **When** `eslint.config.mjs` is loaded
- **Then** `globals.browser` and `globals.node` are defined and `npm run lint` produces no new `no-undef` findings versus `main`

### Requirement: Reliability

The system SHALL produce deterministic lint output and exit codes across consecutive runs when no source files have changed.

#### Scenario: Lint is deterministic across runs

- **Given** no source files have changed
- **When** `npm run lint` is run twice consecutively
- **Then** both runs produce identical output and exit with the same code
