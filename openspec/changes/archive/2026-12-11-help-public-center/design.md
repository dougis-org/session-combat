## Context

- `app/layout.tsx` wraps every page in `AppProviders`, `NavBar` and `GlobalDiceFab`; only pages that opt in use `ProtectedRoute` (e.g. `app/characters/page.tsx`). `/login` and `/register` are public by omission.
- #897 supplies the registry and client-safe search bundle; #898 is not consumed by this change (route context is for the drawer).
- `lib/components/FeedbackModal.tsx` takes `{ isOpen, onClose }`.
- Design tokens: `docs/design-system/README.md`, `docs/design-system/colors_and_type.css`.

## Goals / Non-Goals

- Goals: all pure grouping/ordering logic testable without React; server components for article content, client islands only for search/filter, TOC scroll-spy and feedback.
- Non-goals: see proposal.

## Decisions

### Decision 1: Static public routes via server components

- Chosen: `app/help/page.tsx` and `app/help/[...slug]/page.tsx` are server components with `export const dynamicParams = false`; `generateStaticParams` maps `getAllArticles()` slugs to `{ slug: string[] }`; `generateMetadata` uses article `title`/`summary`, with a fixed title for `/help`. Alternative: dynamic rendering with 404 at runtime — rejected (not static, extra latency).
- Proposal element addressed: public static routes, static params, metadata.
- Requirements and testability: functional; unit tests on `generateStaticParams`/`generateMetadata`; e2e logged-out load (scenarios "Public access without sign-in", "Static params cover all articles", "Metadata from article", "Unknown slug returns 404").

### Decision 2: `lib/help/navigation.ts` pure helper layer

- Chosen: pure functions `groupByKind`, `buildSidebar`, `getWorkflowNeighbors`, `getRelatedArticles`, `filterByRole` over the article metadata list. Prev/next: workflow-kind articles sharing the same first slug segment, sorted by `order` then slug; non-workflow articles have none. Related: resolve `related` slugs, drop unknown, preserve order. `shared` matches every role filter; `isPublic` drops articles whose roles are only `admin` from every listing and from static params (scenarios "Admin-only articles hidden", "Static params cover all articles"). Alternative: inline logic in components — rejected (hard to unit test, duplicates between landing and sidebar).
- Proposal element addressed: Diataxis browse, sidebar, steppers, related guides.
- Requirements and testability: functional; unit tests on the helper (scenarios "Browse groups by kind", "Role filter narrows articles", "Workflow stepper neighbors", "Related guides resolve").

### Decision 3: Landing client island for search and role filter

- Chosen: server page passes the client-safe search bundle to a `HelpLanding` client component holding `role` and `query` state; with a non-empty query it renders ranked results (via the #897 search helper), otherwise quickstart cards and browse sections. Role switcher is a radio-style button group with `aria-pressed`. Alternative: URL query-param state — rejected for now (extra static-rendering complexity; revisit later).
- Proposal element addressed: search, role switcher, quickstart cards.
- Requirements and testability: functional; component tests (scenarios "Search ranks results", "Role switcher filters", "Quickstart cards link", "No results message").

### Decision 4: Article page layout and TOC

- Chosen: `app/help/layout.tsx` provides a responsive shell (sidebar collapses to a `<details>` disclosure below `lg`; TOC hidden below `xl`). The article body is the sanitized HTML from the registry rendered in a `max-w-3xl` container; TOC built from registry `headings` (levels 2-3) with in-page anchors and a small client scroll-spy using `IntersectionObserver`, current item `aria-current="true"`. Alternative: parse HTML for headings at render — rejected (registry already supplies them).
- Proposal element addressed: sidebar, TOC, responsive behavior.
- Requirements and testability: functional and non-functional (responsive); scenarios "Sidebar lists categories", "TOC links to headings", "Mobile layout collapses navigation".

### Decision 5: Role badges and feedback trigger

- Chosen: `RoleBadge` maps `dm` -> yellow, `player` -> blue, `admin` -> red per design-system semantics, text labels `DM`/`Player`/`Admin`, none for `shared`. `FeedbackTrigger` is a client button that opens the existing `FeedbackModal` locally (no dependency on `HelpProvider` from #902). Alternative: link to `mailto` — rejected (bypasses #650 reporter).
- Proposal element addressed: role badges, feedback trigger.
- Requirements and testability: functional; scenarios "Role badges render", "Feedback trigger opens modal".

### Decision 6: Testing strategy

- Chosen: Jest unit/component tests under `tests/unit/help/` and `tests/unit/components/help/`; one Playwright spec `tests/e2e/help-center.spec.ts` using the per-directory port from `getDirectoryBasePort` (`tests/shared/port`) as wired in `playwright.config.ts` (never port 3000); post-build script `scripts/check-help-build.js` asserts static article routes in `.next/prerender-manifest.json` and no `unified`/`remark`/`gray-matter` in `.next/static/chunks`.
- Proposal element addressed: acceptance criteria (E2E smoke for navigation, role filtering, search; desktop and mobile).
- Requirements and testability: scenarios "Public access without sign-in", "Search ranks results", "Role switcher filters", "Articles prerendered", "No Markdown parser in the client bundle".

## Risks / Trade-offs

- Scroll-spy via `IntersectionObserver` is untestable in jsdom beyond a stub; mitigated by testing TOC links/anchors and keeping scroll-spy purely cosmetic.
- Seed-fixture-only content limits e2e breadth; mitigated by asserting behavior on whatever articles the registry returns, with fixture slugs as the minimum.

## Rollback / Mitigation

- Trigger: help routes break builds or public access regresses. Steps: revert the PR commit (routes and components are additive; no data migration). Verify `npm run build` and that `/login` still renders.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: fix in code; never waive or skip.
- If security checks fail: fix before push; escalate to user if the gate looks wrong.
- If required reviews are blocked/stale: re-request; escalate to user after the second fix iteration.
- Escalation path and timeout: report via `hc send t1z`.

## Open Questions

- Final #897 export names for headings and search (see proposal); resolved during apply by adapting call sites only.
