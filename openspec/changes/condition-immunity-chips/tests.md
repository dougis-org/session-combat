---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs.

## Test Cases

- [x] T1 (tasks 1-2, scenario: Immunities render as chips): `DamageEffectsPanel` with `conditionImmunities=["poisoned","charmed"]` renders two `condition-immunity-chip` elements with that text (`tests/unit/components/combatant-card/DamageEffectsPanel.test.tsx`)
- [x] T2 (tasks 1-2, scenario: No immunities renders nothing): undefined and `[]` render zero chips; existing damage chips unaffected
- [x] T3 (tasks 1-2, scenario: Duplicates and blanks are collapsed): `["Poisoned","poisoned"," ",""]` renders one chip "Poisoned"
- [x] T4 (task 3, scenario: Immunities render as chips): `CombatantCard` with a combatant having `conditionImmunities` shows the chips (`CombatantCard.composition.test.tsx`)
- [x] T5 (task 4, scenario: Immunities render as chips): e2e — monster with condition immunities added to combat shows matching chips on its card
- [x] T6 (task 4, scenario: Adding an immune condition is unaffected): e2e — adding an immune condition via the modal succeeds with no warning
