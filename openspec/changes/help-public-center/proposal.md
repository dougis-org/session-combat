## GitHub Issues

- #899 (Part of #896, Phase 2 — Help UI Primitives & Global Shell Integration)

## Why

- Problem statement: There is no in-app documentation. Unauthenticated visitors stuck on registration, login or password reset have nowhere to read help, and signed-in users have no bookmarkable, full-page reference.
- Why now / impact: Phase 1 (#897 content loader/search index, #898 route-context resolver) provides the content contract; the public Help Center is the first user-visible surface and is the "Full Help Center" target for the drawer (#902) and NavBar upgrade (#900).
- Current vs desired behavior:
  - Current: `/help` does not exist; the NavBar `?` opens only the feedback email form.
  - Desired: statically rendered, public `/help` and `/help/[...slug]` pages with search, role filter, quickstart cards, Diataxis browse, sidebar nav, "On This Page" TOC, workflow prev/next, related guides and a feedback trigger.
- Constraints, assumptions, edge cases:
  - Blocked by #897 and #898. Assumed contract (from issues #897/#898 and the plan in PR #913, branch `docs/help-platform-plan`, `docs/help-platform-plan.md`; neither merged yet): `lib/help/registry.ts` exports `getAllArticles(): HelpArticleMeta[]`, `getArticleBySlug(slug: string)` (meta + sanitized `html` + `headings: {id, text, level}[]`), `getArticlesByRole(role)`; `HelpArticleMeta` has `slug,title,summary,roles,kind,order,related`; a client-safe search bundle plus a `fuse.js` helper filtering by `all | dm | player`. Apply must adapt to the merged signatures without changing behavior defined here.
  - Routes must NOT use `ProtectedRoute` and must not require `useAuth` to render content; the root layout's NavBar/providers still mount, as on `/login`.
  - Unknown slugs must 404 (no dynamic fallback); shell content is static at build time with no DB access.
  - Articles whose roles are only `admin` are never published on the public help routes; mixed-role articles (e.g. `dm` + `admin`) are public and show an `Admin` badge. `shared`-only articles show no role badge; `admin` articles show an `Admin` badge.
  - Quickstart cards link to slugs `dm/quickstart` and `player/quickstart`; a missing quickstart article hides that card rather than breaking the page.
  - Visual rules come from `docs/design-system/README.md`: Tailwind dark stack, IBM Plex via the existing font variables, semantic role accents, zero emoji.

## Scope

### In Scope

- `app/help/layout.tsx`, `app/help/page.tsx`, `app/help/[...slug]/page.tsx` as public routes.
- Landing: fuse.js search, role switcher (`All` | `Dungeon Master` | `Player`), DM/Player Quickstart hero cards, browse sections by Diataxis kind (Workflows, Feature Reference, Quick Reference, Troubleshooting).
- Article page: left category sidebar, `max-w-3xl` prose, sticky "On This Page" TOC, role badges, workflow prev/next, "Related Guides", "Still stuck? Send Feedback" trigger using the existing `FeedbackModal`.
- `generateStaticParams` and per-page `generateMetadata`; mobile-responsive layout.
- Unit/component tests plus one Playwright smoke spec (navigation, role filter, search) on a free port.

### Out of Scope (non-goals)

- Content schema, loader, search index, route-context resolver (#897, #898) and authoring real articles (#903-#907).
- `HelpProvider`/`HelpDrawer`, NavBar/UserMenu links, `HelpTip`, preferences (#900-#902).
- Changing `FeedbackModal` behavior or the root layout.
- Server-side search, analytics, i18n, article versioning.

## What Changes

- New route files under `app/help/` and new presentational components under `lib/components/help/` (search/role bar, quickstart cards, category browse, sidebar, TOC, stepper, related guides, role badge, feedback trigger) plus a small pure helper `lib/help/navigation.ts` (category grouping, prev/next, sidebar tree).
- No changes to existing runtime code. No new dependencies (`fuse.js` already installed).

### Capabilities

#### New Capabilities

- `help-center-landing`: public `/help` landing with search, role filter, quickstart cards and Diataxis browse.
- `help-center-article`: public `/help/[...slug]` article pages with sidebar, TOC, role badges, steppers, related guides, feedback trigger, static params and metadata.

#### Modified Capabilities

- None.

## Risks

- Risk / impact / mitigation: #897/#898 signatures differ from the assumed contract — mitigated by isolating all registry access behind `lib/help/navigation.ts` and the route files so only they change.
- Risk / impact / mitigation: Root layout NavBar renders for unauthenticated visitors and could redirect — mitigated by an e2e check that `/help` stays on `/help` when logged out.
- Risk / impact / mitigation: Shipping search index to the client grows the bundle — mitigated by passing only the client-safe metadata bundle and loading no Markdown parser in client components.
- Risk / impact / mitigation: No articles exist until #903+ — mitigated by tests using the #897 seed fixture article(s) and an empty-state for sections with no articles.

## Open Questions

- Should `shared`-role articles appear under both DM and Player filters? Assumption: yes (shared matches any role filter). Needed from: issue owner; blocker for apply: no.
- Exact `headings` and search-helper names from #897. Needed from: #897 implementation; blocker for apply: no (adapt on apply).

- Should admin-only articles be hidden from the public Help Center? Assumption: yes (excluded from landing, search, sidebar and static params, so they 404 publicly). Needed from: issue owner; blocker for apply: no.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
