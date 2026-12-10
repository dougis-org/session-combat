---
name: tests
description: Tests for the help-route-context-integrity change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs.

## Test Cases

- [ ] T1 (task 1, scenario: Dynamic segment matches wildcard): `/campaigns/abc123/combat` matches `/campaigns/*/combat`
- [ ] T2 (task 1, scenario: Query string and trailing slash ignored): `/characters/xyz/?tab=sheet#top` matches `/characters/*`
- [ ] T3 (task 1, scenario: Segment count mismatch does not match): `/campaigns/*` does not match `/campaigns/abc123/combat`
- [ ] T4 (task 1, scenario: Unmatched route returns empty result): `/unknown` gives `primary` null and empty `secondary`
- [ ] T5 (task 2, scenario: More specific pattern wins): `/campaigns/*/combat` outranks `/campaigns/*/*`
- [ ] T6 (task 2, scenario: DM outranks player article on same route): `isDM` true picks the dm article, false picks the player article
- [ ] T7 (task 2, scenario: Admin article hidden from non-admin): admin article excluded unless `isAdmin`
- [ ] T8 (task 2, scenario: Secondary is capped): five matches yield one primary and two secondary
- [ ] T9 (task 2, scenario: Equal rank ties break by order then slug): equal specificity and role tie breaks by `order` then `slug`
- [ ] T10 (task 3, scenario: Result independent of input order): shuffled article input gives identical output
- [ ] T11 (task 3, scenario: Every app route resolves without error): every enumerated `app/` route, DM and non-DM, returns a result object
- [ ] T12 (task 3, scenario: Latency budget): mean call time under 1 ms for 100 articles over 1000 calls
- [ ] T13 (task 4, scenario: Valid article passes): valid frontmatter yields zero violations
- [ ] T14 (task 4, scenario: Invalid frontmatter fails): missing `summary` names file and field
- [ ] T15 (task 4, scenario: Broken related slug fails): `related` of `dm/missing` is reported
- [ ] T16 (task 4, scenario: Broken anchor fails): `/help/dm/quickstart#nope` is reported
- [ ] T17 (task 4, scenario: Valid link passes): existing slug and anchor produce zero violations
- [ ] T18 (task 5, scenario: Unknown route pattern fails): `/campaigns/*/nonexistent` is reported
- [ ] T19 (task 5, scenario: Real route passes): `/campaigns/*/combat` produces zero violations
- [ ] T20 (task 6, scenario: Emoji fails): emoji in body is reported
- [ ] T21 (task 6, scenario: Exclamation mark fails): summary ending in `!` is reported
- [ ] T22 (task 6, scenario: Duplicate slug fails): two `dm/quickstart` articles are reported
- [ ] T23 (task 6, scenario: Duplicate order in category fails): same `order` in `dm/` is reported
- [ ] T24 (task 6, scenario: Same order in different categories passes): same `order` in different categories passes
- [ ] T25 (task 7, scenario: Suite runs in unit pattern): `npm run test:unit` executes the suite and every rule has a failing-fixture case
- [ ] T26 (task 7, scenario: Message includes path and value): violation messages include file path and offending value
- [ ] T27 (task 1, scenario: Root path matches literally): `/` matches only the `/` pattern, no redirect followed
- [ ] T28 (task 2, scenario: Other-role article hidden): dm-only hidden for non-DM, player-only hidden for DM
- [ ] T29 (task 4, scenario: Frontmatter anchor key resolves): link to an `anchors` key with no heading passes
- [ ] T30 (task 5, scenario: Unsupported app directory fails loudly): `app/@slot` throws naming the directory
