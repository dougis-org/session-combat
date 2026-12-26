# email-generation Specification

## Purpose

Standardize collision-safe integration test email generation via `createTestEmail` in `tests/integration/auth.test.helpers.ts` and prevent timestamp-only email patterns.

## Requirements

### Requirement: `createTestEmail` in `auth.test.helpers.ts` is the preferred email generator

The system SHOULD generate all test email addresses via `createTestEmail` from `tests/integration/auth.test.helpers.ts`. No file in `tests/integration/` SHALL construct emails using `Date.now()` alone without a random component (collision-unsafe).

#### Scenario: Collision-safe email in parallel workers

- **Given** two Jest workers run simultaneously with the same `prefix`
- **When** each calls `createTestEmail(prefix)`
- **Then** the probability of collision is negligible (timestamp ms + 9-char base-36 random suffix)

#### Scenario: `register.test.ts` special-email test uses safe generation

- **Given** `register.test.ts` tests special-character email formats
- **When** the test constructs emails for `.co.uk`, hyphen, and underscore variants
- **Then** each email includes a timestamp and random component, not `Date.now()` alone

### Requirement: Reliability of integration test email uniqueness

The system SHALL prevent collision-unsafe `Date.now()`-only email address patterns across `tests/integration/`.

#### Scenario: grep confirms no collision-unsafe email patterns remain

- **Given** the integration test suite in `tests/integration/`
- **When** `grep -r "Date\.now()[^)]*@" tests/integration --include="*.ts"` is run
- **Then** zero matches are found
