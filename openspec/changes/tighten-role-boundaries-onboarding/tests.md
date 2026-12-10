---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs.

## Test Cases

- [x] T1 (task 1, Player GET omits notes): `tests/unit/api/campaigns/` GET as player → no `notes` key
- [x] T2 (task 1, DM GET includes notes): GET as DM → `notes` present
- [x] T1b (task 1, Campaign list omits notes for non-DM campaigns): `GET /api/campaigns` strips `notes` where `memberRole !== 'dm'`
- [x] T3 (task 2, Prompts tab hidden for player): `tests/unit/components/campaignLayoutNav.test.tsx` player → no Prompts link
- [x] T4 (task 2, DM sees Prompts): DM → Prompts link present
- [x] T5 (task 2, Prompts page blocks player): prompts page as player → DM-only notice, no builder, no context fetch; DM → builder renders
- [x] T6 (task 3, Invitations accept shows link): accept → "Open Campaign →" href `/campaigns/<id>`
- [x] T7 (task 3, Campaigns accept shows link): accept on card → "Open Campaign →" link
- [x] T8 (task 4, Empty panel links to characters): no characters → heading + `/characters` link
- [x] T9 (task 4, Characters unavailable): unavailable → error text, no link
- [x] T10 (task 5, Active player card links): Members and Session Log hrefs
- [x] T11 (task 6, Pure player campaigns page): player-only user → no "Active Campaigns" empty CTA
- [x] T12 (task 6, Pure player campaigns page): DM with no active campaigns still sees CTA
- [x] T13 (task 6, Player sessions empty): player → no "Add your first session above."
- [x] T14 (task 6, DM sessions empty): DM → copy shown
- [x] T15 (task 6, Player encounters empty): player → no "Link an existing encounter" copy; DM still sees it
- [x] T16 (task 7, Register shows username rules): rules text present
- [x] T17 (task 7, Reset shows checklist updating live): items satisfied after typing
- [x] T18 (task 7, Register shows username rules): existing register `req-*` testids unchanged after extraction
