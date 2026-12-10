## GitHub Issues

- #898 (Part of #896; blocked by #897)

## Why

- Problem statement: The help platform (#896) needs a deterministic way to map a live App Router pathname and the viewer's role to the most relevant help articles, and a CI guard so `content/help/**/*.md` cannot drift from the app (broken links, bad frontmatter, stale route patterns, off-brand copy).
- Why now / impact: P2 surfaces (HelpDrawer #902, Help Center #899) and all authoring phases (#903-#908) consume the resolver and rely on the integrity suite to stay correct. Landing both right after the #897 contracts keeps every later content PR self-validating.
- Current vs desired behavior: Today no `lib/help/` exists and nothing validates help content. Desired: `resolveContextualHelp(pathname, { isDM, isAdmin })` returns a stable primary plus secondary articles for every app route, and `npm run test:unit` fails on any integrity violation.
- Constraints, assumptions, edge cases:
  - Assumes #897 merged first and exports `HelpArticleMetaSchema`/`HelpArticleMeta` (`lib/help/schema.ts`) and a registry exposing the parsed articles and their heading anchors (`lib/help/registry.ts`). Apply is blocked until then.
  - `routes` patterns use `*` for one dynamic segment (plan section 3.3, e.g. `/campaigns/*/combat`).
  - Pathnames may carry trailing slashes, query strings or hashes; `/` redirects to `/campaigns`.
  - `content/help/` may hold zero articles when this lands; the suite must pass vacuously while rule logic is still proven by negative fixtures.
  - Output must be deterministic regardless of article load order.

## Scope

### In Scope

- `lib/help/routeContext.ts`: pure pathname + role resolver with pattern matching, exactness and role ranking.
- `tests/unit/help/contentIntegrity.test.ts` (plus a rules helper under `tests/unit/help/`): Zod frontmatter, `related` slugs, internal `/help/...` links and anchors, `routes` versus real `app/` routes, no emoji, no exclamation marks, unique slugs and unique `order` per category.
- Unit tests for the resolver, including a sweep over every `app/**/page.tsx` route.

### Out of Scope (non-goals)

- Schema, Markdown loader, Fuse.js index (#897).
- Any UI: HelpDrawer, Help Center, NavBar, HelpTip (#899-#902).
- Authoring help articles (#903-#908) and wiring `useIsDM` into callers.
- Returning a matched anchor from the resolver (plan sequence diagram); #902 can add it later.
- Catch-all (`[...slug]`) pattern matching in the resolver; catch-all routes are only recognized by the integrity route check.

## What Changes

- Add `lib/help/routeContext.ts` exporting `resolveContextualHelp` and its result type.
- Add `tests/unit/help/contentIntegrity.test.ts` and `tests/unit/help/integrityRules.ts`.
- Add `tests/unit/help/routeContext.test.ts`.

### Capabilities

#### New Capabilities

- `help-route-context`: pathname + role to ranked help articles.
- `help-content-integrity`: automated validation of help content against schema, links, app routes and brand voice.

#### Modified Capabilities

- None.

## Risks

- Dependency drift from #897 (export names, anchor generation) / medium / consume only the documented plan contracts and adapt names at apply; heading-anchor slugging must reuse the #897 renderer helper, never reimplement it.
- Route enumeration from `app/` misses unusual layouts (route groups, parallel routes) / low / the repo uses plain `page.tsx` files; the walker ignores `(group)` segments and fails loudly on unsupported `@slot` directories.
- Emoji regex false positives on symbols used in prose (arrows) / low / use `\p{Extended_Pictographic}` and allow-list nothing; fix copy instead.

## Open Questions

- Does #897 export a heading-anchor slug helper the link check can reuse? (needed from #897 author, blocker for apply: yes, confirm at apply start; fallback is reading anchors from rendered heading ids via the registry).
- No other unresolved ambiguity; category for "unique order" is defined as the first slug segment (directory under `content/help/`).

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
