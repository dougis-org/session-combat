# db-init-concurrency Specification

## Purpose

To be written (TOOLS-16 task 7).

## Requirements

### Requirement: connectToDatabase initialises the database exactly once per process

The system SHALL ensure that `initializeDatabase` is called at most once per process lifetime, regardless of how many concurrent calls to `connectToDatabase` are made before the first call completes.

#### Scenario: Concurrent callers share one initialisation

- **Given** the module-level `cachedClient` and `cachedDb` are both `null` (server just started)
- **When** two or more requests call `connectToDatabase` concurrently before any of them has set the cache
- **Then** `initializeDatabase` is invoked exactly once, and all callers receive the same resolved `{ client, db }` result

#### Scenario: Subsequent callers after initialisation use the cache

- **Given** `cachedClient` and `cachedDb` are already set (initialisation completed)
- **When** any subsequent call to `connectToDatabase` is made
- **Then** the cached values are returned immediately without calling `initializeDatabase` again

#### Scenario: Failed connection allows retry

- **Given** the first call to `connectToDatabase` fails (e.g., MongoDB not reachable)
- **When** a subsequent call to `connectToDatabase` is made after the failure
- **Then** a new connection attempt is made (the failed promise is not reused), and the caller can successfully connect if MongoDB has become available

### Requirement: Reliability

See functional scenario: [Failed connection allows retry]
