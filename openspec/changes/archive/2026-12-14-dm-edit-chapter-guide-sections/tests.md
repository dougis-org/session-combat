---
name: tests
description: Tests for dm-edit-chapter-guide-sections
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs.

## Test Cases

- [x] T1 (task 1, scenario: Add section on an empty chapter): `addSection` appends and returns a new array without mutating the input
- [x] T2 (task 1, scenario: Add section on an empty chapter): `generateSectionId` returns non-empty ids unique against existing ids, including on forced collision
- [x] T3 (task 1, scenario: Edit text and save): `updateSection` changes only the target and preserves `id` and `imageUrl`
- [x] T4 (task 1, scenario: Confirm delete): `removeSection` drops only the target; removing the last yields `[]`
- [x] T5 (task 1, scenario: Move a section up): `moveSection` swaps with the adjacent text section, leaves map sections in place, and is a no-op at boundaries
- [x] T6 (task 2, scenario: Failed saves do not desync): `saveSections` PUTs the full array to `/api/campaigns/:id/guide/:chapterId`
- [x] T7 (task 2, scenario: Server rejects the save): non-2xx leaves `guideMap` unchanged and returns the server error text
- [x] T8 (task 2, scenario: Map sections keep their image): map upload still appends one `dm-notes` map section via the shared helper
- [x] T9 (task 3, scenario: Blank text is rejected client-side): whitespace-only text shows an alert and does not call save
- [x] T10 (task 3, scenario: Over-length title or text is rejected client-side): 201-char title blocked
- [x] T11 (task 3, scenario: Over-length title or text is rejected client-side): 5001-char text blocked; 5000 accepted
- [x] T12 (task 3, scenario: Cancel discards changes): Cancel calls `onCancel` and never `onSave`
- [x] T13 (task 3, scenario: Edit text and save): Save passes kind/title/text through `onSave`
- [x] T14 (task 4, scenario: Add section on an empty chapter): empty chapter shows Add section; completing the form sends one PUT with the new section
- [x] T15 (task 4, scenario: Add section on an empty chapter): new section renders after a 2xx
- [x] T16 (task 4, scenario: Add is blocked at the section cap): button disabled with hint at 60 sections
- [x] T17 (task 5, scenario: Edit text and save): Edit shows prefilled editor; saving updates the block text
- [x] T18 (task 5, scenario: Edit text and save): after editing, "Push to players" posts the new text
- [x] T19 (task 5, scenario: Cancel discards changes): Cancel restores the original block with no request
- [x] T20 (task 5, scenario: Map sections keep their image): editing a map section title keeps `imageUrl` in the PUT body and hides the kind select
- [x] T21 (task 6, scenario: Confirm delete): Delete then Confirm sends PUT without that section
- [x] T22 (task 6, scenario: Declining delete): Delete then Cancel sends nothing
- [x] T23 (task 6, scenario: Confirm delete): deleting the only section shows the empty state with Add section still present
- [x] T24 (task 7, scenario: Move a section up): Move up on the third section PUTs order a, c, b
- [x] T25 (task 7, scenario: Boundary controls are disabled): first Up and last Down are disabled
- [x] T26 (task 7, scenario: Move a section up): map sections are unaffected by reordering text sections
- [x] T27 (task 8, scenario: Server rejects the save): a 400 shows the server message and keeps the editor open
- [x] T28 (task 8, scenario: Controls disabled during save): with a pending PUT, Add/Edit/Delete/move controls are disabled
