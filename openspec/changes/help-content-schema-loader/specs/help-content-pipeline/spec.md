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

- **Given** an article whose `roles` is empty and `kind` is `guide`
- **When** the registry loads it
- **Then** loading throws an error containing the file path, `roles` and `kind`

### Requirement: Slug integrity

The system SHALL require each article slug to equal its path relative to `content/help/` without `.md`, SHALL reject duplicate slugs, and SHALL reject `related` entries that resolve to no article.

#### Scenario: Slug mismatch rejected

- **Given** `content/help/dm/quickstart.md` declaring slug `player/quickstart`
- **When** the registry loads
- **Then** loading throws naming both values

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

#### Scenario: Anchor summary

- **Given** an article with `anchors.concentration.tip`
- **When** `getAnchorSummary(slug, 'concentration')` is called
- **Then** it returns that title and tip, and `undefined` for an unknown anchor

### Requirement: Safe Markdown rendering

The system SHALL render article bodies to sanitized HTML via unified (remark-parse, remark-gfm, remark-rehype, rehype-sanitize, rehype-stringify) with heading ids, GFM tables, `kbd`/code, callouts and internal `/help/` links, and SHALL NOT emit raw HTML, scripts or unsafe URL protocols.

#### Scenario: Unsafe content stripped

- **Given** a body containing `<script>alert(1)</script>` and `[x](javascript:alert(1))`
- **When** the article is rendered
- **Then** the HTML contains no `<script>` element and no `javascript:` href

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

The sanitizer schema SHALL disallow `script`, `style`, `iframe` elements and event-handler attributes.

#### Scenario: Sanitization policy

- **Given** the sanitizer schema
- **When** it is inspected by test
- **Then** it permits no `script`, `style`, `iframe` or event-handler attributes; see functional scenario: Unsafe content stripped for behavior

### Requirement: Index payload is small and cached

The search index for the starter content SHALL serialize under 50 KB and registry loading SHALL be cached after the first call.

#### Scenario: Index payload size

- **Given** the starter fixture set
- **When** the search index is serialized
- **Then** it is under 50 KB and loading is cached after the first call

### Requirement: Traceability

Each proposal element, design decision and requirement SHALL map to tasks in `openspec/changes/help-content-schema-loader/tasks.md`.

#### Scenario: Traceability map

- **Given** the proposal, design and this spec
- **When** a reviewer traces coverage
- **Then** proposal Zod schema maps to Frontmatter validation and Slug integrity (D1, D2; tasks 1, 2); typed loader to Lookup helpers (D2; task 2); safe rendering to Safe Markdown rendering (D3; task 3); HelpTopicId to Compile-time topic ids (D4; task 4); search payload to Client-safe search index and Ranked search (D5; task 5); starter fixture to task 6
