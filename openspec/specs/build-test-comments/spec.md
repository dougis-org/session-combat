# build-test-comments Specification

## Purpose

Defines GitHub PR build-failure comment management in `lib/github-comments.js` and its execution in the `ci-gate` job of `.github/workflows/build-test.yml`.

## Requirements

### Requirement: Pull Request Build Failure Comments

The system SHALL post/update a summary comment listing failed jobs on a Pull Request when the `build-test` workflow fails or is cancelled, and delete it when the workflow passes. A cancelled job is treated identically to a failed job for comment management purposes.

#### Scenario: Post new comment on first failure

- **Given** a pull request with no existing build failure comment.
- **When** a workflow run of `build-test.yml` fails.
- **Then** a new PR comment is created containing the list of failed jobs, run number, and run link, along with the identifier marker.

#### Scenario: Post new comment when a job is cancelled

- **Given** a pull request with no existing build failure comment.
- **When** a workflow run of `build-test.yml` has a job with result `cancelled`.
- **Then** a new PR comment is created listing that job as failed, identical to the failure-path scenario above.

#### Scenario: Update existing comment on subsequent failure

- **Given** a pull request with an existing build failure comment containing the identifier marker.
- **When** a subsequent workflow run of `build-test.yml` fails.
- **Then** the existing comment is updated to prepend the latest run's failure details above the previous run details, separated by a horizontal rule (`---`).

#### Scenario: Delete comment on recovery/success

- **Given** a pull request with an existing build failure comment containing the identifier marker.
- **When** a subsequent workflow run of `build-test.yml` succeeds.
- **Then** the existing comment is deleted.

### Requirement: central CI gate checks

The `ci-gate` job in the `build-test.yml` workflow SHALL perform the PR comment management and then verify that all upstream jobs passed.

#### Scenario: Central CI gate failure triggers comment management first

- **Given** a pull request workflow run where some tests fail.
- **When** the `ci-gate` job executes.
- **Then** the comment management step runs first, managing the PR comment based on the failures, and then the check step runs to fail the workflow.

### Requirement: Performance

PR comment listing, creation, updating, and deletion operations SHALL complete within 15 seconds.

#### Scenario: Latency budget

- **Given** a successful or failed workflow run.
- **When** the comment management step executes.
- **Then** all comment listing, creation, updating, or deleting operations complete within 15 seconds.

### Requirement: Security

The comment management step SHALL NOT log or leak `GITHUB_TOKEN` credentials in workflow output and SHALL execute the comment script from the base ref rather than untrusted PR code.

#### Scenario: Credentials are never logged

- **Given** the `ci-gate` job runs `lib/github-comments.js` on a pull request
- **When** comment operations succeed or fail
- **Then** `GITHUB_TOKEN` is never printed to workflow logs and the script is loaded from the base ref

### Requirement: Reliability

The comment management step SHALL catch API permission errors (such as on fork PRs with read-only tokens), log a warning, and exit successfully without blocking the PR build.

#### Scenario: Recovery behavior (Fork PR tolerance)

- **Given** a workflow run triggered by a fork PR with a read-only token.
- **When** the comment management step executes and hits a `Resource not accessible` API error.
- **Then** the error is caught, a warning is logged, and the step completes with a successful status code to prevent blocking the PR build.
