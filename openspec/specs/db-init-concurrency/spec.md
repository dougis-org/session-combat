# db-init-concurrency Specification

## Purpose

Ensure `connectToDatabase` deduplicates concurrent MongoDB connection and initialization attempts per process while clearing failed connection promises so subsequent calls can retry.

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

`connectToDatabase` SHALL clear the in-flight `connectionPromise` when a connection or initialization attempt fails so subsequent callers can retry cleanly.

#### Scenario: Failed connection clears promise for retry

- **Given** an initial `connectToDatabase` call rejects because MongoDB is unavailable
- **When** `connectToDatabase` is called again after MongoDB becomes available
- **Then** the cleared promise allows a fresh connection attempt to succeed without reusing the rejected promise
