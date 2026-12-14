# help-route-context Specification

## Purpose

Defines how a live App Router pathname and the viewer's role resolve to ranked help articles for contextual surfaces such as the help drawer.

## Requirements

### Requirement: Match pathnames to article route patterns

The system SHALL match a live pathname against each article `routes` pattern segment by segment, where `*` matches exactly one non-empty segment, after removing any query string, hash and trailing slash.

#### Scenario: Dynamic segment matches wildcard

- **Given** an article with route `/campaigns/*/combat`
- **When** `resolveContextualHelp("/campaigns/abc123/combat", { isDM: true, isAdmin: false })` is called
- **Then** the article is the primary result

#### Scenario: Query string and trailing slash ignored

- **Given** an article with route `/characters/*`
- **When** the pathname is `/characters/xyz/?tab=sheet#top`
- **Then** the article matches

#### Scenario: Segment count mismatch does not match

- **Given** an article with route `/campaigns/*`
- **When** the pathname is `/campaigns/abc123/combat`
- **Then** the article is not returned

#### Scenario: Root path matches literally

- **Given** articles for `/` and `/campaigns`
- **When** the pathname is `/`
- **Then** only the `/` article matches and no redirect to `/campaigns` is followed

#### Scenario: Unmatched route returns empty result

- **Given** no article route matches `/unknown`
- **When** the resolver is called
- **Then** `primary` is `null` and `secondary` is an empty array

### Requirement: Rank results by exactness and active role

The system SHALL score each article by its most specific matching route, order by literal-segment count descending, then role priority (active role, shared, admin), then `order`, then `slug` ascending, and return the first as `primary` and at most two more as `secondary`.

#### Scenario: More specific pattern wins

- **Given** articles for `/campaigns/*/combat` and `/campaigns/*/*`
- **When** the pathname is `/campaigns/a/combat`
- **Then** the `/campaigns/*/combat` article is primary

#### Scenario: DM outranks player article on same route

- **Given** a `dm` article and a `player` article on `/combat` with equal specificity
- **When** called with `isDM: true`
- **Then** the `dm` article is primary, and with `isDM: false` the `player` article is primary

#### Scenario: Equal rank ties break by order then slug

- **Given** two eligible articles with equal specificity and role priority, `order` 2 and 1
- **When** the resolver is called
- **Then** the `order` 1 article is primary; with equal `order`, the lower `slug` is primary

#### Scenario: Other-role article hidden

- **Given** a `dm`-only article and a `player`-only article matching the route
- **When** called with `isDM: false` and then `isDM: true`
- **Then** the `dm` article appears only for DM and the `player` article only for non-DM

#### Scenario: Admin article hidden from non-admin

- **Given** an article with roles `["admin"]` matching the route
- **When** called with `isAdmin: false`
- **Then** it is absent from `primary` and `secondary`; with `isAdmin: true` it is eligible

#### Scenario: Secondary is capped

- **Given** five eligible matching articles
- **When** the resolver is called
- **Then** `secondary` contains exactly two articles

### Requirement: Resolve deterministically for every app route

The system SHALL return identical output for identical inputs regardless of article input order, and SHALL NOT throw for any route template found under `app/`.

#### Scenario: Result independent of input order

- **Given** the same articles supplied in two different orders
- **When** the resolver is called with the same pathname and role
- **Then** `primary` and `secondary` are identical

#### Scenario: Every app route resolves without error

- **Given** each route template enumerated from `app/**/page.tsx` with dynamic segments filled by a sample value
- **When** the resolver is called for DM and non-DM roles
- **Then** it returns a result object without throwing

### Requirement: Resolver performance budget

The system SHALL resolve help for one pathname in under 1 ms on average.

#### Scenario: Latency budget

- **Given** 100 articles with 3 route patterns each
- **When** the resolver runs 1000 times in a unit test
- **Then** the mean call time is under 1 ms

### Requirement: Traceability

Each requirement SHALL map to scenarios, tasks and test cases in `openspec/changes/archive/2026-12-11-help-route-context-integrity/tasks.md` and `tests.md`.

#### Scenario: Traceability map

- **Given** the proposal, design and this spec
- **When** a reviewer traces coverage
- **Then** every row below resolves to existing scenario names, task ids and test ids
- **And** Match pathnames to article route patterns -> task 1, T1-T4, T27
- **And** Rank results by exactness and active role -> task 2, T5-T9, T28
- **And** Resolve deterministically for every app route -> task 3, T10, T11
- **And** Resolver performance budget -> task 3, T12
