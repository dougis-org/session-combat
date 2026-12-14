Only what the proposal does not already say; see `openspec/changes/help-content-schema-loader/proposal.md` for goals, non-goals, risks.

## Context

- New modules: `lib/help/schema.ts`, `lib/help/registry.ts` (server-only), `lib/help/search.ts` (client-safe), `lib/help/topics.ts` (generated id union); content in `content/help/`.
- Existing deps reused: `zod` ^4, `fuse.js` ^7. New: `gray-matter`, `unified` pipeline packages.
- Jest config: `jest.config.js` (unit). Tests live in `tests/unit/help/`.

## Goals / Non-Goals

- Goals: one parse path for content; no parser code in client bundle; deterministic, fail-fast validation.
- Non-Goals: see proposal.

## Decisions

### Decision 1: Zod schema as the contract

- Chosen: `HelpArticleMetaSchema` slug `/^[a-z0-9-]+(\/[a-z0-9-]+)*$/`; title string 3-90; summary string 10-200; roles array min 1 of `dm|player|shared|admin`; kind `workflow|reference|quick-ref|troubleshooting`; `routes`, `keywords`, `related` string arrays default `[]`; optional `anchors` record keyed by anchor id of `{title: string, tip: string max 260}`; `order` non-negative int; optional `lastVerifiedAgainst` string; `HelpAnchorSchema` exported; inferred types exported. Alternative: hand-written TS types, rejected (no runtime check).
- Proposal element addressed: Zod schema, clear errors.
- Requirements and testability: errors name file path and field. Functional. Scenarios: "Valid frontmatter parses", "Invalid frontmatter fails loudly". The registry wraps schema errors with the file path.

### Decision 2: Server-only registry with eager load and cache

- Chosen: `registry.ts` reads `content/help/**/*.md` via `fs`, parses with gray-matter, validates, renders via unified (remark-parse, remark-gfm, remark-rehype, rehype-sanitize with extended schema, rehype-stringify), caches in module scope. Helpers: `getArticleBySlug`, `getAllArticles` (sorted by `order`, then slug), `getArticlesByRole` (role match or `shared`), `getAnchorSummary`. Duplicate slugs and unknown `related` slugs throw. Slug must match the path relative to `content/help/` minus `.md`. Alternative: lazy per-article load, rejected (cross-article checks need the full set).
- Proposal element addressed: typed loader, lookup helpers.
- Requirements and testability: loader takes a root directory parameter for fixtures in tests. Scenarios: "Valid frontmatter parses", "Role filtering", "Registry load is cached", "Slug mismatch rejected", "Duplicate slug rejected", "Unknown related slug rejected".

### Decision 3: Sanitized rendering with heading anchors and callouts

- Chosen: heading ids via a small rehype step (slugified, de-duplicated) collected as `headings`; raw HTML is not enabled (no `allowDangerousHtml`), and sanitize allows only `kbd`, `code`, table elements, `id` on headings, and `class` on callout wrappers; `javascript:` and external-unsafe URL protocols are stripped. Callouts use GFM blockquote with a `[!NOTE]`/`[!WARNING]`/`[!TIP]` first line, transformed to `<aside class="help-callout help-callout-<type>">`. Allowed hrefs: `/help/...`, `#anchor`, `https:` and `mailto:`; other hrefs (including other internal paths and `javascript:`/`data:`) have the `href` removed and link text kept. Alternative: MDX, rejected (executes code, heavier).
- Proposal element addressed: safe rendering.
- Requirements and testability: Scenarios: "Unsafe content stripped", "Non-help internal link and unsafe protocol handling", "Supported constructs render", "Sanitization policy".

### Decision 4: Compile-time `HelpTopicId`

- Chosen: `lib/help/topics.ts` exports a `HELP_TOPIC_IDS` const tuple and `HelpTopicId` union, updated by `scripts/` generator and verified by a unit test comparing it to the content directory. Typed helpers accept `HelpTopicId`; a string variant exists for untrusted input. Alternative: template-literal types from glob, rejected (not possible without codegen).
- Proposal element addressed: compile-time topic id safety.
- Requirements and testability: Scenario: "Topic id drift detected"; type-level check via `tsc` in the build.

### Decision 5: Client-safe search payload

- Chosen: `getSearchIndex()` on the server returns `{slug,title,summary,headings,keywords,roles,routes}[]` (no body, no HTML). `lib/help/search.ts` imports only `fuse.js` and types; `createHelpSearch(index)` returns `search(query, role)` with weighted keys (title 0.4, headings 0.25, keywords 0.2, summary 0.15), `threshold` 0.35, role filter `all|dm|player` where `shared` articles match every role. Alternative: ship Markdown to client, rejected by issue.
- Proposal element addressed: client-safe index and Fuse helper.
- Requirements and testability: Scenarios: "Index excludes bodies", "Client module import boundary", "Ranking", "Role filter in search", "Index payload size".

## Risks / Trade-offs

- See proposal. Extra: eager cache means content edits need a dev-server restart in dev; acceptable for Phase 1.

## Rollback / Mitigation

- Trigger: build or test regressions after merge. Steps: revert the PR; change is additive (new files and deps only), no data migration. Verify: `npm run build` and unit suite pass on revert.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: fix in code, never lower or skip gates; re-run locally before push.
- If security checks fail: treat sanitizer or dependency findings as blocking; resolve before merge.
- If required reviews are blocked/stale: re-request review; unresolved threads block auto-merge.
- Escalation path and timeout: after two fix iterations, escalate to the user (dougis).

## Open Questions

- None.
