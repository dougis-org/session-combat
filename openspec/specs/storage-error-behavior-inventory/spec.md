# storage-error-behavior-inventory Specification

## Purpose

Defines the characterization tests that pin how `loadSpellById`, `getMember` and `loadCharacters` behave when the database fails, finds nothing, or needs a fallback query.

## Requirements

### Requirement: Characterization tests pin current error-handling behavior

The system SHALL include automated tests that pin the observable error-handling
behavior of `storage.loadSpellById`, `storage.getMember`, and
`storage.loadCharacters`. Tests SHALL mock the underlying database layer to force
each method's error path(s) and assert against the method's actual output,
including the difference between a database error and a legitimate not-found
result.

#### Scenario: Database error is distinguishable from a real not-found
- **WHEN** `storage.loadSpellById` is called once with a mocked DB error and
  once with a mocked genuine not-found result
- **THEN** the first call rejects with `StorageError`, the second resolves to
  `null`, and a malformed id resolves to `null` without a database call

#### Scenario: Database error propagates to the caller
- **WHEN** `storage.getMember` is called with a mocked DB error
- **THEN** the returned promise rejects with a `StorageError` whose `cause` is
  that error, and a test asserts the rejection (not a swallowed `null` return)

#### Scenario: Fallback path is proven to actually run, not merely assumed
- **WHEN** `storage.loadCharacters` is called with the `characters_active`
  view query mocked to reject and the `characters` collection query mocked
  to resolve with distinct, identifiable data
- **THEN** a test asserts the returned data matches the `characters`
  collection's mock specifically (not the view's), proving the fallback
  path executed rather than the test passing vacuously

#### Scenario: Double failure rejects
- **WHEN** `storage.loadCharacters` is called with both the view query and
  the fallback query mocked to reject
- **THEN** the method rejects with a `StorageError` rather than resolving to
  `[]`, and a test asserts this rejection
