---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor.

## Test Cases

- [x] T1 (task 1, scenario: Profile renders no page-local NavBar): `NavBar` mock is not rendered by ProfilePage; wrapper lacks `h-screen`
- [x] T2 (task 2, scenario: Sessions page renders no SessionControl): `SessionControl` mock not rendered by sessions page
- [x] T3 (task 3, scenario: Banner renders for an active DM campaign): array response renders campaign name and `/campaigns/c1/combat` link
- [x] T4 (task 3, scenario: Inactive and invited campaigns are excluded): archived / invited-only responses render nothing
- [x] T5 (task 3, scenario: DM campaigns are preferred): modal lists DM campaign before player campaign
- [x] T6 (task 4, scenario: NavBar links to spells): link "Spells" has href `/spells`
- [x] T7 (task 4, scenario: Concentration pill has tooltip): `C` pill has `title="Concentration"`
- [x] T8 (task 5, scenario: Guide link on DM card): "Guide" link href `/campaigns/c1/guide`
