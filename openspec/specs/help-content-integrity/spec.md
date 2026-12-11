# help-content-integrity Specification

## Purpose

Defines the automated Jest checks that keep help content under content/help consistent with the schema, cross-links, real app routes and brand voice.

## Requirements

### Requirement: Validate frontmatter against the schema

The system SHALL fail the integrity suite when any file under `content/help/**/*.md` has frontmatter that does not pass `HelpArticleMetaSchema`, naming the file and the failing field.

#### Scenario: Valid article passes

- **Given** an article with complete valid frontmatter
- **When** the frontmatter rule runs
- **Then** it reports zero violations

#### Scenario: Invalid frontmatter fails

- **Given** an article missing `summary`
- **When** the frontmatter rule runs
- **Then** a violation names the file and `summary`

### Requirement: Resolve related slugs and internal help links

The system SHALL fail when a `related` slug or an internal `/help/<slug>` or `/help/<slug>#<anchor>` link in an article body does not resolve to an existing article and, when given, an anchor that is a rendered heading id or a frontmatter `anchors` key of that article.

#### Scenario: Broken related slug fails

- **Given** an article whose `related` lists `dm/missing`
- **When** the related rule runs
- **Then** a violation names the article and `dm/missing`

#### Scenario: Broken anchor fails

- **Given** a body link `/help/dm/quickstart#nope` where the article has no such anchor
- **When** the link rule runs
- **Then** a violation names the link

#### Scenario: Frontmatter anchor key resolves

- **Given** a link to `#hp-shortcuts` where the article has that `anchors` key but no such heading
- **When** the link rule runs
- **Then** it reports zero violations

#### Scenario: Valid link passes

- **Given** a body link to an existing slug and existing heading anchor
- **When** the link rule runs
- **Then** it reports zero violations

### Requirement: Map route patterns to real app routes

The system SHALL fail when an article `routes` entry does not equal a route template enumerated from `app/**/page.tsx`, where `[param]` is normalized to `*`, `(group)` segments are dropped and catch-alls become `**`.

#### Scenario: Unknown route pattern fails

- **Given** an article route `/campaigns/*/nonexistent`
- **When** the route rule runs
- **Then** a violation names the pattern

#### Scenario: Unsupported app directory fails loudly

- **Given** an `app/@slot` parallel-route directory exists
- **When** route enumeration runs
- **Then** it throws naming the directory

#### Scenario: Real route passes

- **Given** an article route `/campaigns/*/combat`
- **When** the route rule runs
- **Then** it reports zero violations

### Requirement: Enforce brand voice

The system SHALL fail when an article title, summary, anchor tip or body contains an emoji (`\p{Extended_Pictographic}`) or an exclamation mark, per `docs/design-system/README.md`.

#### Scenario: Emoji fails

- **Given** an article body containing a rocket emoji
- **When** the voice rule runs
- **Then** a violation names the file

#### Scenario: Exclamation mark fails

- **Given** a summary ending in `!`
- **When** the voice rule runs
- **Then** a violation names the file

### Requirement: Enforce unique slugs and orders

The system SHALL fail when two articles share a slug, or share an `order` value within the same category (the first slug segment).

#### Scenario: Duplicate slug fails

- **Given** two articles with slug `dm/quickstart`
- **When** the uniqueness rule runs
- **Then** a violation names both files

#### Scenario: Duplicate order in category fails

- **Given** two `dm/` articles with `order` 1
- **When** the uniqueness rule runs
- **Then** a violation names both articles

#### Scenario: Same order in different categories passes

- **Given** a `dm/` article and a `player/` article both with `order` 1
- **When** the uniqueness rule runs
- **Then** it reports zero violations

### Requirement: Run in the unit suite on real content

The system SHALL execute all rules against the real `content/help` articles inside `npm run test:unit`, passing when the directory is empty and proving each rule with failing fixtures.

#### Scenario: Suite runs in unit pattern

- **Given** the repository with the suite at `tests/unit/help/contentIntegrity.test.ts`
- **When** `npm run test:unit` runs
- **Then** the suite executes and each rule has at least one failing-fixture case

### Requirement: Actionable failure output

The system SHALL report the file path and offending value for every violation, so authors fix it without debugging. Functional scenarios above already name the file; this adds the value.

#### Scenario: Message includes path and value

- **Given** any rule violation
- **When** the suite fails
- **Then** the message includes the file path and the offending value so authors can fix it without debugging

### Requirement: Traceability

Each requirement SHALL map to scenarios, tasks and test cases in `openspec/changes/archive/2026-12-11-help-route-context-integrity/tasks.md` and `tests.md`.

#### Scenario: Traceability map

- **Given** the proposal, design and this spec
- **When** a reviewer traces coverage
- **Then** every row below resolves to existing scenario names, task ids and test ids
- **And** Validate frontmatter -> task 4, T13-T14
- **And** Resolve related slugs and internal help links -> task 4, T15-T17, T29
- **And** Map route patterns to real app routes -> task 5, T18-T19, T30
- **And** Enforce brand voice -> task 6, T20-T21
- **And** Enforce unique slugs and orders -> task 6, T22-T24
- **And** Run in the unit suite on real content -> task 7, T25
- **And** Actionable failure output -> task 7, T26
