---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Tests live under `tests/unit/components/CampaignChat/` and `tests/unit/components/dice/`.

## Test Cases

- [x] T1 (task 1, scenario: Recipient survives typing after mention): select `@alice`, type " hello"; visibility stays `direct` with alice's id; chip shown
- [x] T2 (task 1, scenario: Whisper without recipient cannot send): Whisper with no recipient + Send → no fetch, picker visible
- [x] T3 (task 1, scenario: Clearing the recipient): clear chip → recipient removed, picker shown
- [x] T4 (task 2, scenario: Arrow and Enter select a member): ArrowDown + Enter selects second member, no POST
- [x] T5 (task 2, scenario: Enter sends when closed): Enter with closed dropdown POSTs; listbox/option/aria-selected roles present
- [x] T6 (task 3, scenario: SSE echo after POST response): feed has the message once, no `pending-*`
- [x] T7 (task 3, scenario: SSE echo before POST response): feed has the message once, no `pending-*`
- [x] T8 (task 3, scenario: POST returns 500): pending removed, text preserved, inline error with Retry
- [x] T9 (task 3, scenario: Retry succeeds): Retry re-POSTs, error clears, message once; network error path also rolls back
- [x] T10 (task 4, scenario: Escape with dropdown open): dropdown closes, dock still rendered
- [x] T11 (task 4, scenario: Second Escape collapses dock): second Escape collapses dock
- [x] T12 (task 5, scenario: n/a — visible label): `Mod` text visible and input has placeholder `+0`; `aria-label="Modifier"` retained
