## Purpose

Defines the in-app help content layer: Zod-validated Markdown articles under `content/help/`, a server-side typed loader with sanitized rendering, compile-time topic ids, and a client-safe Fuse.js search index with role filtering.

This document details *changes* to requirements and is additive to the [`design.md`](../../design.md) document, not a replacement.

## ADDED Requirements

### Requirement: Frontmatter validation

The system SHALL validate every help article's frontmatter with `HelpArticleMetaSchema` and SHALL throw an error naming the file path and offending field when validation fails.

#### Scenario: Valid frontmatter parses

- **Given** a fixture article with all required fields
- **When** the registry loads `content/help/`
- **Then** `getArticleBySlug` returns the article with defaults `routes=[]`, `keywords=[]`, `related=[]` applied

#### Scenario: Invalid frontmatter fails loudly

- **Given** an article whose `roles` is empty and `kind` is `bogus`
- **When** the registry loads it
- **Then** loading throws an error containing the file path, `roles` and `kind`

### Requirement: Slug integrity

The system SHALL require each article slug to equal its path relative to `content/help/` without `.md`, SHALL reject duplicate slugs, and SHALL reject `related` entries that resolve to no article.

#### Scenario: Slug mismatch rejected

- **Given** `content/help/dm/quickstart.md` declaring slug `player/quickstart`
- **When** the registry loads
- **Then** loading throws naming both values

#### Scenario: Duplicate slug rejected

- **Given** two files that both declare slug `dm/quickstart`
- **When** the registry loads
- **Then** loading throws naming both file paths and the slug

#### Scenario: Unknown related slug rejected

- **Given** an article with `related: ["dm/missing"]`
- **When** the registry loads
- **Then** loading throws naming the article and `dm/missing`

### Requirement: Lookup helpers

The system SHALL export `getArticleBySlug`, `getAllArticles`, `getArticlesByRole` and `getAnchorSummary`; `getAllArticles` SHALL sort by `order` then slug, and `getArticlesByRole` SHALL include articles with the requested role or `shared`.

#### Scenario: Role filtering

- **Given** articles with roles `dm`, `player` and `shared`
- **When** `getArticlesByRole('player')` is called
- **Then** the result contains the `player` and `shared` articles and not the `dm` article

#### Scenario: Registry load is cached

- **Given** a loaded registry
- **When** `getAllArticles()` is called twice
- **Then** the content directory is read once and both calls return the same array contents

#### Scenario: Anchor summary

- **Given** an article with `anchors.concentration.tip`
- **When** `getAnchorSummary(slug, 'concentration')` is called
- **Then** it returns that title and tip, and `undefined` for an unknown anchor

### Requirement: Safe Markdown rendering

The system SHALL render article bodies to sanitized HTML via unified (remark-parse, remark-gfm, remark-rehype, rehype-sanitize, rehype-stringify) with heading ids, GFM tables, `kbd`/code, callouts and internal `/help/` links, and SHALL NOT emit raw HTML, scripts, or hrefs other than `/help/...`, `#anchor`, `https:` and `mailto:`.

#### Scenario: Unsafe content stripped

- **Given** a body containing `<script>alert(1)</script>` and `[x](javascript:alert(1))`
- **When** the article is rendered
- **Then** the HTML contains no `<script>` element and no `javascript:` href

#### Scenario: Non-help internal link and unsafe protocol handling

- **Given** a body with `[x](/campaigns)`, `[y](data:text/html,x)` and `[z](https://example.com)`
- **When** the article is rendered
- **Then** the `/campaigns` and `data:` hrefs are removed (link text kept) and the `https:` href is kept

#### Scenario: Supported constructs render

- **Given** a body with a heading, a GFM table, `<kbd>Enter</kbd>` text, a `> [!WARNING]` blockquote and `[Combat](/help/dm/combat)`
- **When** the article is rendered
- **Then** the HTML has a heading with an `id`, a `<table>`, a `<kbd>`, an element with class `help-callout-warning`, and the `/help/dm/combat` link intact

### Requirement: Compile-time topic ids

The system SHALL export `HelpTopicId` as a union of known article slugs generated from `content/help/`, and a unit test SHALL fail when the list differs from the files on disk.

#### Scenario: Topic id drift detected

- **Given** a content file not present in `HELP_TOPIC_IDS`
- **When** the topic-id unit test runs
- **Then** the test fails naming the missing slug

### Requirement: Client-safe search index

The system SHALL expose a search index containing only `slug`, `title`, `summary`, `headings`, `keywords`, `roles` and `routes`, and the client search module SHALL import no Markdown or filesystem packages.

#### Scenario: Index excludes bodies

- **Given** loaded articles
- **When** `getSearchIndex()` is serialized
- **Then** entries have exactly the seven fields and no body or HTML

#### Scenario: Client module import boundary

- **Given** `lib/help/search.ts`
- **When** its imports are inspected by test
- **Then** only `fuse.js` and local types are imported (no `fs`, `gray-matter`, `unified`, `remark-*`, `rehype-*`)

### Requirement: Ranked, role-filtered search

The system SHALL provide a Fuse.js helper weighting title, headings, keywords then summary, and SHALL filter by role `all | dm | player`, where `shared` articles match every role.

#### Scenario: Ranking

- **Given** one article titled "Concentration" and another mentioning concentration only in its summary
- **When** searching `concentration`
- **Then** the title match ranks first

#### Scenario: Role filter in search

- **Given** matching `dm` and `player` articles
- **When** searching with role `player`
- **Then** only `player` and `shared` matches return; role `all` returns both

### Requirement: Sanitizer policy is restrictive

The exported sanitizer schema SHALL be an allowlist that excludes `script`, `style`, `iframe` and `on*` attributes, so a future markup change cannot widen it unnoticed.

#### Scenario: Sanitization policy

- **Given** the exported sanitizer schema object
- **When** a snapshot test inspects its tag and attribute allowlists
- **Then** the allowlists match the committed snapshot; rendered behavior is covered by functional scenario: Unsafe content stripped

### Requirement: Index payload is small

The search index for the starter content SHALL serialize under 50 KB.

#### Scenario: Index payload size

- **Given** the starter fixture set
- **When** the search index is serialized
- **Then** it is under 50 KB

### Requirement: Traceability

Each requirement SHALL map to scenarios, tasks and test cases in `openspec/changes/help-content-schema-loader/tasks.md` and `tests.md`.

#### Scenario: Traceability map

- **Given** the proposal, design (D1-D5) and this spec
- **When** a reviewer traces coverage
- **Then** every row below resolves to existing scenario names, task ids and test ids
- **And** Frontmatter validation: Valid frontmatter parses, Invalid frontmatter fails loudly -> task 1, T1-T3 (D1)
- **And** Slug integrity: Slug mismatch rejected, Duplicate slug rejected, Unknown related slug rejected -> task 2, T5-T6 (D2)
- **And** Lookup helpers: Role filtering, Registry load is cached, Anchor summary -> task 2, T4, T7, T8, T19 (D2)
- **And** Safe Markdown rendering: Unsafe content stripped, Non-help internal link and unsafe protocol handling, Supported constructs render -> task 3, T9, T10, T20 (D3)
- **And** Sanitizer policy is restrictive: Sanitization policy -> task 3, T11 (D3)
- **And** Compile-time topic ids: Topic id drift detected -> task 4, T12 (D4)
- **And** Client-safe search index: Index excludes bodies, Client module import boundary -> task 5, T13-T14 (D5)
- **And** Ranked search: Ranking, Role filter in search -> task 5, T15-T16 (D5)
- **And** Index payload is small: Index payload size -> task 5, T17 (D5)
- **And** Starter fixture end to end (proposal in-scope fixture) -> task 6, T18
