---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Tests live under `tests/unit/components/CampaignChat/` and `tests/unit/components/dice/`.

## Test Cases

- [ ] T1 (task 1, scenario: Recipient survives typing after mention): select `@alice`, type " hello"; visibility stays `direct` with alice's id; chip shown
- [ ] T2 (task 1, scenario: Whisper without recipient cannot send): Whisper with no recipient + Send → no fetch, picker visible
- [ ] T3 (task 1, scenario: Clearing the recipient): clear chip → recipient removed, picker shown
- [ ] T4 (task 2, scenario: Arrow and Enter select a member): ArrowDown + Enter selects second member, no POST
- [ ] T5 (task 2, scenario: Enter sends when closed): Enter with closed dropdown POSTs; listbox/option/aria-selected roles present
- [ ] T6 (task 3, scenario: SSE echo after POST response): feed has the message once, no `pending-*`
- [ ] T7 (task 3, scenario: SSE echo before POST response): feed has the message once, no `pending-*`
- [ ] T8 (task 3, scenario: POST returns 500): pending removed, text preserved, inline error with Retry
- [ ] T9 (task 3, scenario: Retry succeeds): Retry re-POSTs, error clears, message once; network error path also rolls back
- [ ] T10 (task 4, scenario: Escape with dropdown open): dropdown closes, dock still rendered
- [ ] T11 (task 4, scenario: Second Escape collapses dock): second Escape collapses dock
- [ ] T12 (task 5, scenario: n/a — visible label): `Mod` text visible and input has placeholder `+0`; `aria-label="Modifier"` retained
