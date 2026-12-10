Only record what the proposal does not already say.

## Context

- Depends on #897 contracts: `lib/help/schema.ts` (`HelpArticleMeta`, `HelpArticleMetaSchema`) and `lib/help/registry.ts` (parsed articles with body and heading anchors).
- Resolver is a pure module with no React, no `next/navigation` import; callers (HelpDrawer, #902) pass `usePathname()` and `useIsDM`/auth results.
- Integrity suite runs under the existing `npm run test:unit` (`tests/unit` pattern); no new tooling or dependencies.
- Route source of truth is the filesystem under `app/**/page.tsx`.

## Goals / Non-Goals

- Goals: resolver and rules are pure functions testable with in-memory fixtures; real-content test is a thin wrapper over the same rules.
- Non-goals: see proposal.

## Decisions

### Decision 1: Pure resolver with injectable article list

- Chosen: `resolveContextualHelp(pathname, { isDM, isAdmin }, articles = registry articles)` returns `{ primary: HelpArticleMeta | null, secondary: HelpArticleMeta[] }` (secondary capped at 2, so the drawer shows at most 3). Alternative: reading the registry inside the function only; rejected because tests would need module mocking.
- Proposal element addressed: resolver module.
- Requirements and testability: deterministic, side-effect free. Functional: spec "help-route-context" requirement "Resolve contextual help"; NFR: no I/O at call time. Scenarios: "Dynamic segment matches wildcard", "Unmatched route returns empty result".

### Decision 2: Pattern syntax and normalization

- Chosen: strip query/hash and trailing slash, split on `/`; a pattern matches when segment counts are equal and each segment is a literal match or `*` (matches any one non-empty segment). Alternative: regexes or `path-to-regexp`; rejected as extra surface for a single wildcard form.
- Proposal element addressed: matching of dynamic segments.
- Requirements and testability: `/campaigns/abc123/combat` matches `/campaigns/*/combat` and not `/campaigns/*`. Scenarios: "Dynamic segment matches wildcard", "Query string and trailing slash ignored".

### Decision 3: Ranking and role filtering

- Chosen: sort key, in order: exactness (more literal segments first, so `/campaigns/*/combat` outranks `/campaigns/*/*`), role priority (active role dm or player, then shared, then admin), `order` ascending, `slug` ascending. Active role is `dm` when `isDM`, else `player`. An article is eligible only if one of its `roles` is the active role, `shared`, or `admin` with `isAdmin`. Slug as final tiebreak makes output independent of input order.
- Proposal element addressed: role-prioritized primary and secondary.
- Requirements and testability: Scenarios: "DM outranks player article on same route", "Admin article hidden from non-admin", "Result independent of input order".

### Decision 4: Rule functions in a helper, wrapper test over real content

- Chosen: `tests/unit/help/integrityRules.ts` exports pure checks (`checkFrontmatter`, `checkRelated`, `checkInternalLinks`, `checkRoutes`, `checkVoice`, `checkUniqueness`) returning violation lists. `contentIntegrity.test.ts` runs them on real articles and on bad fixtures proving each rule fails. Alternative: assert only on real content; rejected because zero articles would test nothing.
- Proposal element addressed: integrity suite.
- Requirements and testability: Scenarios in `help-content-integrity`, one per rule, each with a failing fixture.

### Decision 5: Route enumeration from app/

- Chosen: walk `app/**/page.tsx`, drop `(group)` segments, convert `[x]` to `*`; `[...x]` and `[[...x]]` become `**` and only match a pattern spelled identically. An article route is valid when it equals an enumerated template. Alternative: hardcoded route list; rejected as it recreates drift.
- Proposal element addressed: routes correspond to real routes.
- Requirements and testability: Scenarios: "Unknown route pattern fails", "Every app route resolves without error".

## Risks / Trade-offs

- See proposal. Walking the filesystem in a unit test adds a few ms; acceptable.

## Rollback / Mitigation

- Trigger: integrity test blocks unrelated PRs with a false positive. Steps: revert the change (additive files only, no data migration). Verify `npm run test:unit` passes after revert.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: fix in code, never waive or lower thresholds; re-run locally then push.
- If security checks fail: stop and fix; no waivers without explicit human sign-off.
- If required reviews are blocked/stale: re-request review; escalate to the user after one working day.
- Escalation path and timeout: after two fix iterations, escalate to the user.

## Open Questions

- Heading-anchor helper export from #897 (see proposal).

## Traceability

Single home for requirement -> scenario -> task -> test mapping (validation rejects a Traceability section inside spec.md deltas). Scenario and test IDs are in `tests.md`.

### help-route-context
- Proposal element (resolver matching dynamic segments) -> Requirement: Match pathnames to article route patterns
- Proposal element (role-prioritized primary/secondary) -> Requirement: Rank results by exactness and active role
- Proposal element (deterministic for every app route) -> Requirement: Resolve deterministically for every app route
- Design Decisions 1, 2 -> Match requirement; Decision 3 -> Rank requirement; Decisions 1, 5 -> Deterministic requirement
- Requirement -> Task(s): Match -> 1; Rank -> 2; Deterministic -> 3

### help-content-integrity
- Proposal element (Zod frontmatter) -> Requirement: Validate frontmatter against the schema
- Proposal element (related/internal links) -> Requirement: Resolve related slugs and internal help links
- Proposal element (real app routes) -> Requirement: Map route patterns to real app routes
- Proposal element (brand voice, uniqueness) -> Requirements: Enforce brand voice; Enforce unique slugs and orders
- Design Decisions 4, 5 -> all requirements
- Requirement -> Task(s): Frontmatter -> 4; Links -> 4; Routes -> 5; Voice -> 6; Uniqueness -> 6; Unit suite -> 7
