---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs.

## Test Cases

- [x] T1 (task 1, scenario: Timestamps are repo-owned): first `saveCampaignGuide` sets `createdAt === updatedAt` from injected `nowProvider`
- [x] T2 (task 1, scenario: Timestamps are repo-owned): second save bumps `updatedAt`, keeps `createdAt`
- [x] T3 (task 1, scenario: Timestamps are repo-owned): caller `createdAt`/`updatedAt`/`_id` ignored
- [x] T4 (task 2, scenario: Clear and repeat): `clearGuideChapter` pulls chapter, bumps `updatedAt`, leaves others
- [x] T5 (task 2, scenario: No guide doc): `clearGuideChapter` without a doc is a no-op and creates nothing
- [x] T6 (task 3, scenario: Round trip, creation and replacement): replace path overwrites existing chapter sections in order
- [x] T7 (task 3, scenario: Round trip, creation and replacement): append and create-doc paths (`createdAt === updatedAt`)
- [x] T8 (task 3, scenario: Clear and repeat): empty array delegates to `clearGuideChapter`
- [x] T9 (task 3, scenario: Duplicate-key retry): E11000 then success; 3 failures throw
- [x] T10 (task 4, scenario: Role matrix): non-DM roles get 404 `Campaign not found`, body never read, nothing written
- [x] T11 (task 4, scenario: Unauthenticated): 401 for PUT and DELETE
- [x] T12 (task 4, scenario: Unknown chapter): PUT 404 `Chapter not found`
- [x] T13 (task 4, scenario: Validation failures and boundaries): 400 variants carry first-issue message; non-object body message
- [x] T14 (task 4, scenario: Body bound and malformed JSON): 413 and 400 `Invalid JSON`
- [x] T15 (task 4, scenario: Storage failure): 500 messages for PUT and DELETE
- [x] T16 (task 4, scenario: Clear and repeat): DELETE idempotent 200 `{ chapterId, sections: [] }`
- [x] T17 (task 4, scenario: Orphan lifecycle): DELETE of non-campaign chapter succeeds
- [x] T18 (task 4, scenario: Clear and repeat): PUT `sections: []` behaves as DELETE
- [x] T19 (task 4, scenario: Validation failures and boundaries): 60 max-size sections returns 200
- [x] T20 (task 5, scenario: Role matrix): integration role matrix for PUT and DELETE
- [x] T21 (task 5, scenario: Round trip, creation and replacement): create, GET round trip, replacement order
- [x] T22 (task 5, scenario: Parallel saves of two chapters): parallel two-chapter saves repeated N times, one doc
- [x] T23 (task 5, scenario: Parallel writes remain valid): same-chapter parallel saves leave valid state
- [x] T24 (task 5, scenario: Clear and repeat / No guide doc): clearing, repeat, no doc created
- [x] T25 (task 5, scenario: Orphan lifecycle): orphan flow through PATCH
- [x] T26 (task 5, scenario: No guide content in non-DM or other routes): no-leak regression on GET campaign, list, SSE; PATCH leaves guide untouched
- [x] T27 (task 5, scenario: Timestamps are repo-owned): timestamps read directly from the in-memory db
- [x] T28 (task 5, scenario: Round trip, creation and replacement): copy-route-created guide editable afterwards
