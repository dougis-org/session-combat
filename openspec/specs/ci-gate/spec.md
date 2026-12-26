# ci-gate Specification

## Purpose

Defines the `ci-gate` umbrella job in `.github/workflows/build-test.yml`, its role as the required branch-protection check for the workflow, and its evaluation reliability and latency budget.

## Requirements

### Requirement: ci-gate umbrella job

The system SHALL expose a single `ci-gate` job that succeeds when all upstream jobs either passed or were skipped, and fails if any upstream job concluded with `failure` or `cancelled`.

#### Scenario: All upstream jobs pass — gate succeeds

- **Given** a non-docs pull request where all upstream jobs (`lint`, `build`, `unit-tests`, `integration-tests`, `regression-tests`, `upload-and-finalize-coverage`, `check-codacy-coverage`) complete with `success`
- **When** the `ci-gate` job evaluates upstream results
- **Then** `ci-gate` completes with `success`

#### Scenario: Docs-only PR — skipped jobs do not block gate

- **Given** a docs-only pull request where test jobs, coverage upload, and Codacy polling jobs are all `skipped` and `lint` + `build` pass
- **When** the `ci-gate` job evaluates upstream results
- **Then** `ci-gate` completes with `success`

#### Scenario: Any upstream job fails — gate fails

- **Given** any pull request where at least one upstream job concludes with `failure` or `cancelled`
- **When** the `ci-gate` job evaluates upstream results using `contains(needs.*.result, 'failure') || contains(needs.*.result, 'cancelled')`
- **Then** `ci-gate` fails, blocking merge

#### Scenario: ci-gate is the only required branch-protection check for this workflow

- **Given** branch protection rules for `main` after this change is deployed
- **When** a pull request targets `main`
- **Then** only `ci-gate` (from the `Build & Test` workflow) appears as a required check; individual job names (`lint`, `unit-tests`, etc.) are not required checks; Codacy Quality remains a separate required check

### Requirement: Branch protection required checks

Branch protection for `main` SHALL require `ci-gate` instead of individual workflow job names and instead of Codacy Diff Coverage and Codacy Coverage Variation as separate checks.

#### Scenario: ci-gate required check blocks merge on failure

- **Given** a pull request where `ci-gate` has failed
- **When** a contributor attempts to merge
- **Then** GitHub blocks the merge and displays `ci-gate` as a failing required check

#### Scenario: Codacy Quality remains independently required

- **Given** a pull request where `ci-gate` passes but Codacy Quality reports a failure
- **When** a contributor attempts to merge
- **Then** GitHub blocks the merge due to the Codacy Quality required check

### Requirement: ci-gate evaluation reliability

The `ci-gate` job SHALL evaluate upstream pass/fail status via the conditional shell expression `contains(needs.*.result, 'failure') || contains(needs.*.result, 'cancelled')` and skip PR comment management gracefully if `./lib/github-comments.js` is absent on the base ref.

#### Scenario: ci-gate shell evaluation determines gate outcome reliably

- **Given** any workflow run after upstream jobs finish
- **When** the `ci-gate` job executes
- **Then** missing `./lib/github-comments.js` on the base ref is skipped without error, and the final pass/fail verdict is decided by the shell conditional `contains(needs.*.result, 'failure') || contains(needs.*.result, 'cancelled')`

### Requirement: ci-gate execution performance

The `ci-gate` job SHALL complete within 30 seconds after upstream jobs finish without running dependency installs or builds.

#### Scenario: ci-gate adds no meaningful latency

- **Given** all upstream jobs have completed
- **When** the `ci-gate` job runs
- **Then** the job completes within 30 seconds (no dependency installs or builds)
