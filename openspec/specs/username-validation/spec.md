# username-validation Specification

## Purpose

Provide the pure `validateUsername` validation module (`lib/validation/username.ts`) that enforces username type, length (4 to 20 characters), allowed character set, and case-insensitive reserved-word restrictions.

## Requirements

### Requirement: Username validation module

The system SHALL provide a `validateUsername(value: unknown): ValidationResult` function in `lib/validation/username.ts` that enforces length, charset, and reserved word rules.

#### Scenario: Valid username passes validation

- **Given** a string `"doug_42"` (7 characters, letters/digits/underscore)
- **When** `validateUsername("doug_42")` is called
- **Then** it returns `{ valid: true, errors: [] }`

#### Scenario: Username shorter than 4 characters is rejected

- **Given** a string `"abc"` (3 characters)
- **When** `validateUsername("abc")` is called
- **Then** it returns `{ valid: false, errors: [{ field: "username", message: "..." }] }` with a message indicating minimum length

#### Scenario: Username of exactly 4 characters is accepted

- **Given** a string `"abcd"` (4 characters)
- **When** `validateUsername("abcd")` is called
- **Then** it returns `{ valid: true, errors: [] }`

#### Scenario: Username of exactly 20 characters is accepted

- **Given** a string of 20 alphanumeric characters
- **When** `validateUsername` is called with it
- **Then** it returns `{ valid: true, errors: [] }`

#### Scenario: Username longer than 20 characters is rejected

- **Given** a string of 21 characters
- **When** `validateUsername` is called with it
- **Then** it returns `{ valid: false, errors: [{ field: "username", message: "..." }] }` with a message indicating maximum length

#### Scenario: Username with disallowed characters is rejected

- **Given** a string `"doug smith"` (contains a space)
- **When** `validateUsername("doug smith")` is called
- **Then** it returns `{ valid: false, errors: [{ field: "username", message: "..." }] }` with a message indicating allowed characters

#### Scenario: Username with `@` symbol is rejected

- **Given** a string `"doug@site"` (contains `@`)
- **When** `validateUsername("doug@site")` is called
- **Then** it returns `{ valid: false, errors: [{ field: "username", message: "..." }] }`

#### Scenario: Username with hyphen and underscore is accepted

- **Given** a string `"doug-is_cool"` (contains `-` and `_`)
- **When** `validateUsername("doug-is_cool")` is called
- **Then** it returns `{ valid: true, errors: [] }`

#### Scenario: Reserved word `admin` (lowercase) is rejected

- **Given** a string `"admin"`
- **When** `validateUsername("admin")` is called
- **Then** it returns `{ valid: false, errors: [{ field: "username", message: "..." }] }` with a message indicating the username is reserved

#### Scenario: Reserved word `Admin` (mixed case) is rejected

- **Given** a string `"Admin"`
- **When** `validateUsername("Admin")` is called
- **Then** it returns `{ valid: false, errors: [{ field: "username", message: "..." }] }`

#### Scenario: Reserved word `ADMIN` (all caps) is rejected

- **Given** a string `"ADMIN"`
- **When** `validateUsername("ADMIN")` is called
- **Then** it returns `{ valid: false, errors: [{ field: "username", message: "..." }] }`

#### Scenario: All reserved words are rejected regardless of casing

- **Given** each of: `root`, `system`, `support`, `moderator`, `api`, `null`, `undefined`
- **When** `validateUsername` is called with each (and mixed-case variants)
- **Then** each call returns `{ valid: false, ... }`

#### Scenario: Non-string input is rejected

- **Given** a value of `null`, `undefined`, `42`, or `{}`
- **When** `validateUsername` is called with it
- **Then** it returns `{ valid: false, errors: [{ field: "username", message: "..." }] }` with a message indicating the username must be a string

### Requirement: Reliability

The system SHALL implement `validateUsername` as a pure, deterministic function with no side effects.

#### Scenario: Validation is a pure function with no side effects

- **Given** `validateUsername` is imported
- **When** it is called multiple times with the same input
- **Then** it always returns the same result and does not mutate any external state
