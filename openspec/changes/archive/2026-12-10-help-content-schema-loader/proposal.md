## GitHub Issues

- #897
- Part of #896 (Phase 1 — Content Architecture & Validation Pipeline)

## Why

- Problem statement: Session Combat has no in-app help content layer. There is no validated, typed, code-adjacent source of documentation that later help surfaces (drawer, `/help` pages, inline tips) can read.
- Why now / impact: #897 is the foundational Phase 1 issue and unblocks Phases 2, 3 and 4 of the help platform plan (`docs/help-platform-plan.md` on `origin/docs/help-platform-plan`). Nothing else in the help roadmap can start without it.
- Current vs desired behavior: Today `content/` holds only `content/adventures/`; no `content/help/`, `lib/help/`, or Markdown pipeline exists. Desired: Markdown articles under `content/help/**/*.md` with Zod-validated frontmatter are loaded at build/server time, rendered to sanitized HTML, exposed through typed lookup helpers, and summarized in a client-safe Fuse.js search index.
- Constraints, assumptions, edge cases:
  - `zod` (^4.6.7) and `fuse.js` (^7.5.0) are already dependencies; `gray-matter`, `unified`, `remark-parse`, `remark-gfm`, `remark-rehype`, `rehype-sanitize` and `rehype-stringify` are new and confirmed in the plan.
  - Raw Markdown parsers must never be bundled into client code.
  - Invalid frontmatter, duplicate slugs and unresolved `related` slugs must fail loudly at load/test time, not render silently.
  - Raw HTML in Markdown must not reach output unsanitized.
  - The issue lists `headings` and `keywords` in the search index; `keywords` is a frontmatter field defined in the plan's schema (default `[]`).

## Scope

### In Scope

- `HelpArticleMeta` and `HelpAnchor` Zod schemas in `lib/help/schema.ts`.
- Typed Markdown loader in `lib/help/registry.ts` with `getArticleBySlug`, `getAllArticles`, `getArticlesByRole`, `getAnchorSummary`.
- Sanitized Markdown-to-HTML rendering with heading anchors, GFM tables, `<kbd>`/code, callouts and internal `/help/...` links.
- Compile-time `HelpTopicId` safety for known article slugs.
- Client-safe search index payload plus a Fuse.js search helper with role filter (`all | dm | player`).
- Starter fixture article(s) under `content/help/` and unit tests.

### Out of Scope (non-goals)

- `/help` pages, `HelpDrawer`, `HelpTip`, onboarding checklist (later phases).
- Route-context matching (`lib/help/routeContext.ts`) and cross-article integrity/CI tests (#898).
- Authoring the full article set from the plan.
- Any changes to `FeedbackModal` or NavBar.

## What Changes

- Add `lib/help/schema.ts`, `lib/help/registry.ts`, a client-safe search module under `lib/help/`, and `content/help/` fixture article(s).
- Add runtime dependencies `gray-matter`, `unified`, `remark-parse`, `remark-gfm`, `remark-rehype`, `rehype-sanitize`, `rehype-stringify`.
- Add unit tests under `tests/unit/help/`.

### Capabilities

#### New Capabilities

- `help-content-pipeline`: validated Markdown help content, sanitized rendering, typed lookup, and client-safe Fuse.js search with role filtering.

#### Modified Capabilities

- None. (`feedback-help-menu` covers the existing `?` feedback trigger and is unaffected.)

## Risks

- Risk: ESM-only unified packages break under Jest/CommonJS config. Impact: tests fail to import the loader. Mitigation: verify early with a failing-first test; add `transformIgnorePatterns`/ESM handling in Jest config only if required.
- Risk: server-only code (fs, gray-matter, unified) leaks into the client bundle. Impact: bundle bloat or build failure. Mitigation: split server registry from client-safe search module; mark registry `server-only`-style and assert no parser imports in the client module.
- Risk: sanitizer schema too strict strips needed `kbd`, callout or anchor markup. Impact: broken rendering. Mitigation: explicit extended `rehype-sanitize` schema with scenario tests.
- Risk: compile-time `HelpTopicId` goes stale vs files. Impact: invalid ids compile. Mitigation: a generated/verified union checked by a unit test against the content directory.

## Open Questions

- No unresolved ambiguity blocks apply. The `HelpTopicId` mechanism (generated constant verified by test) and callout syntax (GFM blockquote `> [!NOTE]`-style) are decided in `design.md`; (needed from: reviewer, blocker for apply: no).

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
