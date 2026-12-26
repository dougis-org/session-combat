# userevent-setup Specification

## Purpose

Standardize React Testing Library unit tests on `@testing-library/user-event` v14 instance calls obtained via `userEvent.setup()` instead of the deprecated static `userEvent` API.

## Requirements

### Requirement: Use `userEvent.setup()` instance for all interactions

All RTL test files SHALL obtain a `userEvent` instance via `userEvent.setup()` before calling any interaction methods. No static calls to `userEvent.click()`, `userEvent.type()`, or `userEvent.selectOptions()` shall remain.

#### Scenario: Single-interaction test uses inline const

- **Given** a test file where only one test function calls `userEvent` methods
- **When** the test is written
- **Then** it declares `const user = userEvent.setup()` inside that test function and calls methods on `user`

#### Scenario: Multi-interaction tests use beforeEach

- **Given** a describe block where multiple test functions each call `userEvent` methods
- **When** the tests are written
- **Then** a `let user: ReturnType<typeof userEvent.setup>` is declared at describe scope and assigned in `beforeEach(() => { user = userEvent.setup(); })`

#### Scenario: No static calls remain

- **Given** the full `tests/` directory
- **When** `grep -r "userEvent\.\(click\|type\|selectOptions\)" tests/` is run
- **Then** the command returns no matches
