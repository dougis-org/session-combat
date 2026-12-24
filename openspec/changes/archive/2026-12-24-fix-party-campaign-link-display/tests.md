---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor.

## Test Cases

- [x] T1 (task 1, scenario: Linked party is listed with its campaign): `campaignId` set from `partyIds`
- [x] T2 (task 1, scenario: Unmigrated campaign uses the stored value): stored value kept
- [x] T3 (task 1, scenario: Stale stored value is dropped): deleted campaign and non-member campaign both yield no `campaignId`
- [x] T4 (task 1, scenario: Several campaigns reference one party): stored value preferred, else lowest id
- [x] T5 (task 1, scenario: Many parties): query count equal for 1 and 50 parties
- [x] T6 (task 2, scenario: Linked party is listed with its campaign): list, get, create and update responses carry `campaignId`; `saveParty` receives no derived value
- [x] T7 (task 2, scenario: Rename keeps the link): integration — create linked, rename without `campaignId`, list; link intact
- [x] T8 (task 2, scenario: Selecting None unlinks): integration — `campaignId: ''` removes the link
- [x] T9 (task 3, scenario: Rename keeps the link): editor payload omits `campaignId`
- [x] T10 (task 3, scenario: Selecting None unlinks): editor payload sends `''`
- [x] T11 (task 4, scenario: One linked party): header shows "Party: Main Party"
- [x] T12 (task 4, scenario: Several linked parties): header shows "Parties: A, B"
- [x] T13 (task 4, scenario: No party, DM viewer): message and `/parties` link
- [x] T14 (task 4, scenario: No party, player viewer): no party text
- [x] T15 (task 4, scenario: Party fetch fails): name and tabs render, no party text
- [x] T16 (task 5, scenario: One linked party with characters): party preselected
- [x] T17 (task 5, scenario: Linked party is empty): no preselection
- [x] T18 (task 5, scenario: Several eligible parties): no preselection
- [x] T19 (task 5, scenario: User override): chosen option used at combat start
- [x] T20 (task 5, scenario: Campaign default restored on endCombat): default restored
- [x] T21 (task 5, scenario: Party selection cleared on endCombat): non-campaign resets to none
- [x] T22 (task 6, scenario: Report lists candidates): classification output, no write calls
- [x] T23 (task 8, scenario: Campaign migrated by another request): add, remove and lazy read never overwrite an existing list
- [x] T24 (task 9, scenario: Default-party backfill follows the live link): linked campaigns skipped, new parties linked, idempotent
