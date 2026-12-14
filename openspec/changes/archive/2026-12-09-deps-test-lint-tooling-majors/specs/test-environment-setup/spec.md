## ADDED Requirements

This document details *changes* to requirements and is additive to the [`design.md`](../../design.md) document, not a replacement.

### Requirement: ADDED jest-dom matchers and typings available to unit tests

The system SHALL expose `@testing-library/jest-dom` matchers and their TypeScript typings to Jest tests through `jest.setup.ts`, on the installed jest-dom major version.

#### Scenario: Matchers work at runtime

- **Given** `jest.setup.ts` imports jest-dom
- **When** a component unit test asserts `toBeInTheDocument()`
- **Then** the matcher is available and `npm run test:unit` passes

#### Scenario: Typings compile

- **Given** tests using jest-dom matchers
- **When** `npm run typecheck` runs
- **Then** `tsc --noEmit` exits 0 with no missing-matcher type errors

## Traceability

- Proposal (jest-dom 8 bump) -> jest-dom matchers and typings available
- Design Decision 1 -> jest-dom matchers and typings available
- Requirements -> Task(s): tasks 1-2 (jest-dom)
