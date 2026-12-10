---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor.

## Test Cases

- [ ] T1 (task 1, scenario: Profile renders no page-local NavBar): `NavBar` mock is not rendered by ProfilePage; wrapper lacks `h-screen`
- [ ] T2 (task 2, scenario: Sessions page renders no SessionControl): `SessionControl` mock not rendered by sessions page
- [ ] T3 (task 3, scenario: Banner renders for an active DM campaign): array response renders campaign name and `/campaigns/c1/combat` link
- [ ] T4 (task 3, scenario: Inactive and invited campaigns are excluded): archived / invited-only responses render nothing
- [ ] T5 (task 3, scenario: DM campaigns are preferred): modal lists DM campaign before player campaign
- [ ] T6 (task 4, scenario: NavBar links to spells): link "Spells" has href `/spells`
- [ ] T7 (task 4, scenario: Concentration pill has tooltip): `C` pill has `title="Concentration"`
- [ ] T8 (task 5, scenario: Guide link on DM card): "Guide" link href `/campaigns/c1/guide`
