---
name: tests
description: Tests for the help-content-schema-loader change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `openspec/changes/help-content-schema-loader/tasks.md` and a scenario in `openspec/changes/help-content-schema-loader/specs/help-content-pipeline/spec.md`.

## Test Cases

- [x] T1 (task 1, scenario: Valid frontmatter parses): schema accepts full meta and applies `routes`/`keywords`/`related` defaults
- [x] T2 (task 1, scenario: Invalid frontmatter fails loudly): schema rejects empty roles, `kind: bogus`, bad slug, title/summary length bounds, anchor tip over 260
- [x] T3 (task 2, scenario: Invalid frontmatter fails loudly): registry error includes file path and field names
- [x] T4 (task 2, scenario: Valid frontmatter parses): loader returns `getArticleBySlug` result from a temp content root
- [x] T5 (task 2, scenario: Slug mismatch rejected): slug differing from relative path throws naming both
- [x] T6 (task 2, scenario: Unknown related slug rejected, Duplicate slug rejected): unresolved `related` throws; duplicate slugs throw naming both paths
- [x] T7 (task 2, scenario: Role filtering): `getArticlesByRole('player')` returns player and shared only; `getAllArticles` sorted by order then slug
- [x] T8 (task 2, scenario: Anchor summary): `getAnchorSummary` returns title/tip, `undefined` for unknown
- [x] T9 (task 3, scenario: Unsafe content stripped): `<script>` and `javascript:` href removed
- [x] T10 (task 3, scenario: Supported constructs render): heading id, table, kbd, `help-callout-warning`, `/help/` link preserved
- [x] T11 (task 3, scenario: Sanitization policy): sanitizer allowlist snapshot has no script/style/iframe/on* attributes
- [x] T12 (task 4, scenario: Topic id drift detected): `HELP_TOPIC_IDS` equals slugs on disk; missing slug fails with its name
- [x] T13 (task 5, scenario: Index excludes bodies): index entries have exactly seven fields, no body/HTML
- [x] T14 (task 5, scenario: Client module import boundary): `lib/help/search.ts` imports only `fuse.js` and local types
- [x] T15 (task 5, scenario: Ranking): title match outranks summary-only match
- [x] T16 (task 5, scenario: Role filter in search): role `player` returns player+shared; `all` returns both
- [x] T17 (task 5, scenario: Index payload size): serialized index under 50 KB
- [x] T18 (task 6, scenario: Supported constructs render): starter fixture under `content/help/` loads, validates, renders and is searchable end-to-end
- [x] T19 (task 2, scenario: Registry load is cached): two `getAllArticles()` calls read the content directory once
- [x] T20 (task 3, scenario: Non-help internal link and unsafe protocol handling): `/campaigns` and `data:` hrefs removed with text kept; `https:` href kept
