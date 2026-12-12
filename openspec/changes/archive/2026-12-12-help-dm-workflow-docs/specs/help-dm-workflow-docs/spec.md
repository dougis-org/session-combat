## Purpose

Defines the six non-combat Dungeon Master workflow guides under `content/help/dm/`, their contextual route mappings, inline anchor tips, DM-clipboard brand voice compliance, and synchronized help topic registry.

## ADDED Requirements

### Requirement: Deliver the six DM workflow guides

The system SHALL provide six Markdown help articles under `content/help/dm/`: `quickstart.md`, `campaigns-and-parties.md`, `inviting-players.md`, `monsters-and-encounters.md`, `prompts-library-and-guide.md`, and `running-live-sessions.md`, each passing `HelpArticleMetaSchema` with `kind: workflow` and `dm` included in `roles`.

#### Scenario: All six DM workflow articles load with valid metadata

- **Given** the six DM workflow Markdown files exist under `content/help/dm/`
- **When** `getAllArticles()` loads `content/help/`
- **Then** all six slugs (`dm/quickstart`, `dm/campaigns-and-parties`, `dm/inviting-players`, `dm/monsters-and-encounters`, `dm/prompts-library-and-guide`, `dm/running-live-sessions`) are returned with `kind` equal to `workflow`, `roles` containing `dm`, and rendered non-empty HTML

### Requirement: Maintain sequential DM workflow navigation

The system SHALL assign unique sequential `order` values `1` through `6` across the six `content/help/dm/` guides so `getWorkflowNeighbors()` chains them from `dm/quickstart` through `dm/running-live-sessions` and leaves `order` values `7` and above available for combat guides.

#### Scenario: DM workflow stepper links articles in order 1 through 6

- **Given** the six `dm/*` articles are loaded via `getAllArticles()`
- **When** `getWorkflowNeighbors()` is evaluated for each of the six slugs
- **Then** `dm/quickstart` has no `prev` and `next` equal to `dm/campaigns-and-parties`, each middle guide links to its immediate numeric neighbors, and `dm/running-live-sessions` has `prev` equal to `dm/prompts-library-and-guide` and no `next`

### Requirement: Resolve contextual DM help on non-combat routes

The system SHALL map each non-combat DM route pattern (`/`, `/campaigns`, `/parties`, `/campaigns/*`, `/monsters`, `/monsters/import`, `/spells/import`, `/encounters`, `/campaigns/*/encounters`, `/campaigns/*/prompts`, `/campaigns/*/library`, `/campaigns/*/guide`, `/campaigns/*/sessions`) to its owning DM workflow guide.

#### Scenario: DM routes resolve to the expected primary workflow guide

- **Given** a viewer with `{ isDM: true, isAdmin: false }`
- **When** `resolveContextualHelp()` runs for `/campaigns`, `/parties`, `/campaigns/c1`, `/monsters`, `/encounters`, `/campaigns/c1/encounters`, `/campaigns/c1/prompts`, `/campaigns/c1/library`, `/campaigns/c1/guide`, and `/campaigns/c1/sessions`
- **Then** `/campaigns` returns `dm/quickstart` as `primary` and `dm/campaigns-and-parties` in `secondary`, `/parties` returns `dm/campaigns-and-parties`, `/campaigns/c1` returns `dm/inviting-players`, monster and encounter routes return `dm/monsters-and-encounters`, prompts/library/guide routes return `dm/prompts-library-and-guide`, and `/campaigns/c1/sessions` returns `dm/running-live-sessions`

#### Scenario: Admin import routes resolve for admins

- **Given** a viewer with `{ isDM: false, isAdmin: true }`
- **When** `resolveContextualHelp()` runs for `/monsters/import` and `/spells/import`
- **Then** `dm/monsters-and-encounters` is returned as `primary` because `roles` includes `admin`

### Requirement: Expose inline anchor tips for Phase 3c

The system SHALL declare frontmatter `anchors` with terse tips (260 characters or fewer) on the DM workflow guides, including `force-end` on `dm/running-live-sessions`, so inline `HelpTip` wiring can reference them without editing content.

#### Scenario: Force-end anchor tip is exported in topics

- **Given** `content/help/dm/running-live-sessions.md` declares frontmatter anchor `force-end`
- **When** `lib/help/topics.ts` is imported
- **Then** `HELP_TIPS["dm/running-live-sessions"].anchors["force-end"]` exists with a non-empty `title` and a `tip` of 260 characters or fewer explaining recovery for a stuck active session

### Requirement: Document Phase 5 fixed DM behaviors accurately

The system SHALL document the post-Phase-5 (`#909`–`#911`) application behavior across the DM guides: `Spells` link in `NavBar`, `Guide` shortcut on active DM campaign cards, single `SessionControl` in `CampaignLayout`, persistent Campaign Chat `Whisper` recipient selection, and DM-only `Prompts` tab and DM `notes` visibility.

#### Scenario: DM guides reflect fixed Phase 5 behaviors

- **Given** the six rendered DM workflow articles from `getAllArticles()`
- **When** their Markdown bodies are inspected
- **Then** `dm/campaigns-and-parties` documents DM-only DM Notes, `dm/prompts-library-and-guide` documents the DM-only `Prompts` tab and the `Guide` shortcut on active DM campaign cards, and `dm/running-live-sessions` documents the single header `SessionControl`, `Force end (recovery)`, and persistent `Whisper` recipient selection

### Requirement: Synchronize generated help topic registry

The system SHALL keep `lib/help/topics.ts` generated by `node scripts/generate-help-topics.js` in exact parity with `content/help/**/*.md` so `HELP_TOPIC_IDS` and `HELP_TIPS` include all six DM workflow guides with zero drift.

#### Scenario: Generated topics match articles on disk

- **Given** the six DM workflow guides are authored under `content/help/dm/`
- **When** `tests/unit/help/topics.test.ts` runs
- **Then** `findTopicDrift(HELP_TOPIC_IDS, onDisk)` returns `{ missing: [], extra: [] }` and `HELP_TIPS` matches every article's title, summary, and anchors

### Requirement: Pass content integrity and brand-voice rules independently

The system SHALL pass all rules in `tests/unit/help/contentIntegrity.test.ts` without depending on unauthored peer guides (`#904`, `#906`, `#907`): valid frontmatter, zero broken `related` or `/help/...` links, valid `app/` route patterns, zero emoji, zero exclamation marks outside callout markers, and unique slugs and per-category orders.

#### Scenario: Integrity suite passes with zero violations

- **Given** the repository contains `shared/help-system-overview.md` and the six `content/help/dm/*.md` guides
- **When** `tests/unit/help/contentIntegrity.test.ts` runs
- **Then** `formatViolations(violations)` returns an empty string across frontmatter, related, internal link, route, voice, and uniqueness checks

### Requirement: Search index discoverability

The system SHALL index all six DM workflow guides in `getSearchIndex()` so DMs searching for core keywords (such as `quickstart`, `invite`, `monster json`, `chapter guide`, or `force end`) locate the matching guide.

#### Scenario: DM guides are discoverable via help search

- **Given** the search index built by `getSearchIndex()`
- **When** `createHelpSearch()` is queried with DM role for `quickstart`, `invite`, `monster json`, `chapter guide`, and `force end`
- **Then** each query returns the corresponding `dm/*` workflow slug in its results
