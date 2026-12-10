---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs.

## Test Cases

- [ ] T1 (task 1, scenario: Defaults resolve): extends `tests/unit/lib/preferences/schema.test.ts`: `resolvePreferences({})` gives `help.showInlineHints` true, `dismissedTips` `[]`
- [ ] T2 (task 1, scenario: Corrupt help values fall back per key): bad `showInlineHints` defaults, valid `dismissedTips` kept
- [ ] T3 (task 1, scenario: Valid help patch accepted): `validatePreferencePatch` ok with both keys
- [ ] T4 (task 1, scenario: Oversized or malformed tips rejected): parameterized — 51 items, duplicate, empty string, non-string, 81-char id, bad charset — all rejected naming `help.dismissedTips`
- [ ] T5 (task 1, scenario: Default help values unset): `partitionPreferenceDelta` routes defaults to `unset`, `set` empty
- [ ] T6 (task 2, scenario: Help keys round-trip through setPreference): extends `tests/unit/lib/preferences/usePreferences.test.tsx`; — `setPreference('help.dismissedTips', ["a"])` appears in debounced PATCH body
- [ ] T7 (task 2, scenario: Stored help values hydrate): `help.showInlineHints` false and stored `dismissedTips` survive hydration from server-stored values
- [ ] T8 (task 3, scenario: Dismiss at cap evicts oldest): 50 ids, dismiss new → 50 entries, oldest gone, new last
- [ ] T9 (task 3, scenario: Duplicate dismissal is ignored): existing id → no `setPreference` call
- [ ] T10 (task 4, scenario: Tip shows frontmatter copy): `tests/unit/components/help/HelpTip.test.tsx` popover body equals anchor `tip`; no anchor → article summary
- [ ] T11 (task 4, scenario: Unknown topic fails type check): `// @ts-expect-error` on an unknown `topicId` and unknown `anchor`, checked by `npm run typecheck`
- [ ] T12 (task 5, scenario: Keyboard opens and closes tip): Tab to trigger, Enter opens, Escape closes, focus returns to trigger
- [ ] T13 (task 5, scenario: Read more opens drawer at anchor): open-help mock called once with topic and anchor; popover closes
- [ ] T14 (task 6, scenario: Hints off hides tip): `showInlineHints` false → no trigger in DOM
- [ ] T15 (task 6, scenario: Empty state with hints on): CTA shown; "How this works" calls open-help with configured topic
- [ ] T16 (task 6, scenario: Empty state keeps CTA when hints off): title, body, CTA present; no "How this works"
- [ ] T17 (task 4, scenario: No fetch on open): `fetch` mock not called when popover opens
- [ ] T18 (task 6, scenario: Link opens drawer): `InlineHelpLink` activation calls open-help with topic
- [ ] T19 (task 7, scenario: Toggle inline hints): `tests/unit/app/profile/page.test.tsx`: checkbox calls `setPreference('help.showInlineHints', false)`
- [ ] T20 (task 7, scenario: Reset dismissed tips): button calls `setPreference('help.dismissedTips', [])` and status text appears
- [ ] T21 (task 7, scenario: Reset disabled when nothing dismissed): empty list → button disabled
- [ ] T22 (task 2, scenario: Help keys round-trip through setPreference): PATCH body for `showInlineHints: false` contains the key
- [ ] T23 (task 3, scenario: Invalid id is ignored): `dismissTip("bad id!")` and `dismissTip("")` → no `setPreference` call
- [ ] T24 (task 3, scenario: Rapid dismissals both persist): two `dismissTip` calls in one act() before re-render → final value holds both ids; dismissed list is never mutated in place (frozen default)
- [ ] T25 (task 4, scenario: Dismissed tip is not rendered): `tipId` in dismissed list → no trigger
- [ ] T26 (task 4, scenario: Dismiss action hides tip): "Dismiss tip" calls `dismissTip(tipId)` and closes popover
- [ ] T27 (task 4, scenario: No tip before preferences ready): `ready` false → no trigger; true with hints on → trigger

## Traceability

Requirement -> scenario -> task -> test (scenario names as in `specs/**/spec.md`):

| Requirement | Scenarios | Task | Tests |
|---|---|---|---|
| Help preference domain defaults | Defaults resolve; Corrupt help values fall back per key | 1 | T1, T2 |
| Help preferences are strictly validated | Valid help patch accepted; Oversized or malformed tips rejected | 1 | T3, T4 |
| Help preferences persist as sparse deltas | Default help values unset; Help keys round-trip through setPreference; Stored help values hydrate | 1, 2 | T5, T6, T7, T22 |
| Dismissed tips are tracked with bounded eviction | Dismiss at cap evicts oldest; Duplicate dismissal is ignored; Invalid id is ignored; Rapid dismissals both persist | 3 | T8, T9, T23, T24 |
| HelpTip can be dismissed by id | Dismissed tip is not rendered; Dismiss action hides tip | 4 | T25, T26 |
| HelpTip shows frontmatter copy for a typed topic | Tip shows frontmatter copy; Unknown topic fails type check | 4 | T10, T11 |
| Tip copy resolves without network access | No fetch on open | 4 | T17 |
| HelpTip is keyboard accessible | Keyboard opens and closes tip | 5 | T12 |
| Read more opens the Help drawer at the anchor | Read more opens drawer at anchor | 5 | T13 |
| Inline hints preference gates hint surfaces | Hints off hides tip; No tip before preferences ready; Empty state keeps CTA when hints off | 4, 6 | T14, T16, T27 |
| EmptyStateGuide pairs a CTA with a drawer trigger | Empty state with hints on | 6 | T15 |
| InlineHelpLink opens a typed topic | Link opens drawer | 6 | T18 |
| Help & Onboarding settings section | Toggle inline hints; Reset dismissed tips; Reset disabled when nothing dismissed | 7 | T19, T20, T21 |
