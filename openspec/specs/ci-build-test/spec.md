# ci-build-test Specification

## Purpose

Defines the `Build & Test` GitHub Actions workflow (`.github/workflows/build-test.yml`), including unit test execution and coverage scripts, Chromium Playwright regression performance settings and browser coverage collection, coverage auditability, and Node.js runtime version alignment with `package.json` engines.

## Requirements

### Requirement: Workflow renamed to build-test
The CI workflow file SHALL be named `build-test.yml` and the workflow display name SHALL be "Build & Test". The old `integration-tests.yml` file SHALL be deleted.

#### Scenario: Workflow runs on push to main
- **WHEN** a commit is pushed to the `main` branch
- **THEN** the `Build & Test` workflow triggers and all jobs execute

#### Scenario: Workflow runs on pull request targeting main
- **WHEN** a pull request is opened or updated targeting `main`
- **THEN** the `Build & Test` workflow triggers and all jobs execute

### Requirement: Unit tests run in CI with coverage
The CI workflow SHALL include a `unit-tests` job that runs all Jest unit tests using the default `jest.config.js` and produces an LCOV coverage report at `coverage/lcov.info`.

#### Scenario: Unit tests pass
- **WHEN** the `unit-tests` job executes
- **THEN** Jest runs all test files matched by `jest.config.js` (excluding e2e) and exits 0 on success

#### Scenario: Unit test coverage output produced
- **WHEN** the `unit-tests` job completes successfully
- **THEN** the file `coverage/lcov.info` exists in the workspace

### Requirement: npm script for unit tests exists
The `package.json` SHALL include a `test:unit` script that runs Jest with coverage using the default configuration.

#### Scenario: Unit tests runnable locally
- **WHEN** a developer runs `npm run test:unit`
- **THEN** Jest executes all unit tests and outputs a coverage report

### Requirement: Regression CI job uses explicit performance execution settings
The `regression-tests` job in `.github/workflows/build-test.yml` SHALL run Playwright with an explicit, documented worker strategy and a Chromium-specific browser scope rather than relying on implicit defaults.

#### Scenario: Worker strategy is explicit in CI
- **WHEN** the regression CI job starts
- **THEN** it sets the worker-count input used by Playwright explicitly through environment or command configuration
- **AND** the selected worker count is consistent with the documented regression performance strategy

#### Scenario: Browser scope is explicit in CI
- **WHEN** the regression CI job starts
- **THEN** the browser selection used for runtime budgeting is Chromium and that choice is stated in job configuration or logs
- **AND** the job does not silently fall back to the current WebKit-only override without updating the documented strategy

### Requirement: Regression CI job reports performance evidence
The `regression-tests` job SHALL emit enough evidence for reviewers to evaluate whether a performance optimization actually improved the Playwright feedback loop.

#### Scenario: Performance evidence is available on success
- **WHEN** the regression CI job succeeds
- **THEN** the CI job logs include the measured regression duration and execution settings used for the run

#### Scenario: Performance evidence is available on failure
- **WHEN** the regression CI job fails after starting Playwright
- **THEN** the CI job logs still preserve any available timing and execution details needed to diagnose the failure and compare runtime behavior

### Requirement: Coverage reporting inputs are reproducible
The `Build & Test` capability SHALL document which test jobs produce LCOV input
for Codacy and SHALL preserve a reproducible method for comparing local and CI
coverage totals.

#### Scenario: Maintainer reproduces Codacy input locally
- **WHEN** a maintainer audits a Codacy coverage report
- **THEN** the repository provides a documented way to run the same coverage-
  producing test suites locally
- **AND** the resulting local coverage artifacts can be compared directly to the
  CI job outputs used for Codacy uploads

### Requirement: Non-instrumented suites are not implied to contribute coverage
The `Build & Test` capability SHALL distinguish between suites that validate behavior and suites that contribute LCOV coverage totals. With E2E instrumentation active, the `regression-tests` job contributes coverage by uploading `coverage-e2e/lcov.info` as an artifact for `upload-and-finalize-coverage`, and missing coverage artifacts SHALL be ignored without failing coverage finalization.

#### Scenario: E2E coverage file present
- **WHEN** the `regression-tests` job completes and `coverage-e2e/lcov.info` exists
- **THEN** the `e2e-lcov` artifact is uploaded and `upload-and-finalize-coverage` submits it to Codacy

#### Scenario: E2E coverage file absent
- **WHEN** `coverage-e2e/lcov.info` does not exist after the regression job completes
- **THEN** the artifact upload ignores the missing file and exits without error
- **AND** does not block the `upload-and-finalize-coverage` job

### Requirement: Playwright browser coverage is collected in a separate Chromium-only job
The `Build & Test` capability SHALL collect Playwright browser coverage in the Chromium-only `regression-tests` job using the `.next/` artifact built by the standalone `build` job with `GENERATE_SOURCE_MAPS` enabled for non-docs runs.

#### Scenario: Chromium-only browser coverage job runs
- **WHEN** a non-docs workflow runs `build` followed by `regression-tests`
- **THEN** the `build` job compiles the app with `GENERATE_SOURCE_MAPS=true` and uploads the `next-build` artifact
- **AND** `regression-tests` downloads `next-build` and collects V8 browser coverage via Chromium
- **AND** `coverage-e2e/lcov.info` is produced at the end of the test run

#### Scenario: Browser coverage is merged without claiming server execution
- **WHEN** the `upload-and-finalize-coverage` job uploads the E2E coverage report
- **THEN** only source-mapped client-side files are credited from that report
- **AND** maintainers do not treat the Playwright browser coverage artifact as evidence that `app/api/**` or other server-only modules were exercised

### Requirement: Coverage denominator changes are auditable
The `Build & Test` capability SHALL require any change to coverage collection or
upload inputs to be documented with before-and-after impact.

#### Scenario: Jest coverage scope is changed
- **WHEN** a change modifies `collectCoverageFrom` or any uploaded LCOV source
- **THEN** the change records which files entered or left the denominator
- **AND** reviewers can distinguish metric movement caused by new tests from
  movement caused by scope changes

### Requirement: Runtime Node major matches engines

CI jobs and the production Docker image SHALL run the Node major version declared in `package.json` `engines.node` (24), and `@types/node` SHALL stay on that same major.

#### Scenario: CI jobs use the engines Node major

- **Given** `package.json` declares `engines.node` `>=24.0.0`
- **When** `.github/workflows/build-test.yml` is inspected
- **Then** every `node-version` value is the same Node 24.x version and no Node 22 pin remains

#### Scenario: Docker image uses the engines Node major

- **Given** the `Dockerfile` base image `node:${NODE_VERSION}-slim`
- **When** the image is built and `npm ci` (including `patch-package`) runs
- **Then** `NODE_VERSION` is a Node 24.x patch, the build exits 0, and `node --version` in the image reports v24

#### Scenario: Type definitions match runtime major

- **Given** `@types/node` in `package.json`
- **When** `npm ls @types/node` runs
- **Then** the installed version is 24.19.4 or later 24.x, never 26.x
