## Purpose

Keep the production dependency tree free of known critical and high severity vulnerabilities so the deployed app is not exposed through its packages.

## ADDED Requirements

This document details *changes* to requirements and is additive to the [`design.md`](../../changes/archive/2026-12-09-deps-security-audit-fixes/design.md) document, not a replacement.

### Requirement: Direct dependencies at patched versions

The project SHALL depend on `next` 16.5.1 or later, a matching pinned `@next/eslint-plugin-next`, and `zod` 4.6.7 or later.

#### Scenario: Patched direct versions installed

- **Given** a clean install from `package-lock.json`
- **When** `npm ls next @next/eslint-plugin-next zod` runs
- **Then** next and the eslint plugin resolve to 16.5.1 and zod to 4.6.7 or later

### Requirement: No critical or high production findings

The production dependency tree SHALL have zero critical and zero high findings in `npm audit`.

#### Scenario: Audit clean of critical/high

- **Given** the updated lockfile
- **When** `npm audit --omit=dev` runs
- **Then** it reports 0 critical and 0 high vulnerabilities

#### Scenario: Overrides justified

- **Given** an `overrides` entry was added
- **When** the PR is reviewed
- **Then** the entry names the parent that cannot move and the PR description records why

### Requirement: Application behavior unchanged

The application SHALL pass typecheck, unit, integration and e2e suites after the upgrades.

#### Scenario: Full suites pass

- **Given** the upgraded dependencies
- **When** typecheck, unit, integration and e2e run
- **Then** all pass with no check waived

### Requirement: Lockfile consistent

`package-lock.json` SHALL be regenerated, not hand-merged, when rebasing over other dependency changes.

#### Scenario: Lockfile installs cleanly

- **Given** the branch rebased on `origin/main`
- **When** `npm ci` runs
- **Then** it succeeds with no lockfile drift

## Traceability

- Proposal (next/zod bumps) -> Direct dependencies at patched versions -> Task 1
- Proposal (transitives) / Decision 2 -> No critical or high production findings -> Task 2
- Proposal (no regressions) -> Application behavior unchanged -> Tasks 3, 5
- Decision 3 -> Lockfile consistent -> Task 4

## Non-Functional Acceptance Criteria

### Requirement: Security

#### Scenario: Audit gate

- See functional scenario: Audit clean of critical/high
