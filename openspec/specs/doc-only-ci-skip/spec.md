# doc-only-ci-skip Specification

## Purpose

Detect Markdown-only changes in `.github/workflows/build-test.yml` so lint and build always run while test suites and Codacy coverage upload are skipped on docs-only PRs and pushes.

## Requirements

### Requirement: Docs-only change detection

The system SHALL detect when all changed files in a push or pull-request match `**/*.md` and expose a `docs_only` output for downstream job conditions.

#### Scenario: All changed files are markdown

- **Given** a pull request or push to `main` where every changed file has a `.md` extension
- **When** the `check-changes` job runs
- **Then** the job outputs `docs_only=true`

#### Scenario: At least one non-markdown file changed

- **Given** a pull request or push to `main` where at least one changed file does not have a `.md` extension
- **When** the `check-changes` job runs
- **Then** the job outputs `docs_only=false`

#### Scenario: Mixed PR (markdown + code files)

- **Given** a pull request containing both `.md` files and `.ts`/`.tsx`/`.js` source files
- **When** the `check-changes` job runs
- **Then** the job outputs `docs_only=false` and the full test suite runs

### Requirement: Lint and build always run

The system SHALL run the `lint` and `build` jobs on every trigger, regardless of `docs_only` value.

#### Scenario: Docs-only PR runs lint and build

- **Given** a pull request where `docs_only=true`
- **When** the workflow executes
- **Then** the `lint` job completes successfully and the `build` job completes successfully

#### Scenario: Build failure caught on docs-only PR

- **Given** a pull request where `docs_only=true` and `next build` fails (e.g., broken import in a non-test file)
- **When** the `build` job runs
- **Then** the `build` job fails and `ci-gate` reports failure, blocking merge

### Requirement: Test jobs skip on docs-only changes

The system SHALL skip `unit-tests`, `integration-tests`, and `regression-tests` when `docs_only=true`.

#### Scenario: All test jobs skipped on docs-only PR

- **Given** a pull request where `docs_only=true`
- **When** the workflow executes
- **Then** `unit-tests`, `integration-tests`, and `regression-tests` all report status `skipped` in the GitHub Actions UI and no runner minutes are consumed by those jobs

#### Scenario: All test jobs run on code-change PR

- **Given** a pull request where `docs_only=false`
- **When** the workflow executes
- **Then** `unit-tests`, `integration-tests`, and `regression-tests` all execute normally

### Requirement: Coverage upload and finalize skip on docs-only changes

The system SHALL skip the `upload-and-finalize-coverage` job when `docs_only=true`.

#### Scenario: Coverage upload skipped on docs-only PR

- **Given** a pull request where `docs_only=true`
- **When** the workflow executes
- **Then** the `upload-and-finalize-coverage` job reports status `skipped` and no coverage data is sent to Codacy

#### Scenario: Coverage uploaded and finalized on code-change PR

- **Given** a pull request where `docs_only=false` and all test jobs complete (success or failure)
- **When** the `upload-and-finalize-coverage` job runs
- **Then** all three partial coverage reports are uploaded to Codacy and `final` is called exactly once

### Requirement: Build job is standalone

The system SHALL run `npm run build` as a dedicated `build` job and share the `.next/` output with downstream test jobs via a `next-build` artifact.

#### Scenario: Build runs once per workflow trigger

- **Given** any push or pull request triggering the workflow
- **When** the workflow executes
- **Then** `npm run build` is executed exactly once in the standalone `build` job, not duplicated inside test jobs; the `build` job uploads the `.next/` output as a `next-build` artifact (via `actions/upload-artifact`), and `integration-tests` and `regression-tests` download it (via `actions/download-artifact`) before running

### Requirement: Performance of docs-only CI runs

The system SHALL complete docs-only CI workflow runs (`lint`, `build`, and `ci-gate`) in under 5 minutes.

#### Scenario: Docs-only PR CI wall-clock time

- **Given** a pull request where `docs_only=true`
- **When** the workflow completes (lint + build + ci-gate)
- **Then** the total wall-clock time from trigger to `ci-gate` success is under 5 minutes

### Requirement: Reliability of docs-only path classification

The system SHALL classify any change containing at least one non-markdown file as `docs_only=false` so test jobs are never skipped on code changes.

#### Scenario: False-positive classification never skips tests on code change

- **Given** any pull request containing at least one non-markdown file
- **When** the `check-changes` job runs using `dorny/paths-filter`
- **Then** `docs_only=false` and all test jobs execute — no code change is ever treated as docs-only
