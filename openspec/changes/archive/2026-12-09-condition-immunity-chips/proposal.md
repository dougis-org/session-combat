## GitHub Issues

- #864
- Follow-up (out of scope): #894

## Why

- Problem statement: A DM cannot see at a glance which conditions a combatant is immune to. `CombatantState.conditionImmunities` is already copied from the source creature (`lib/utils/combat.ts`) but never displayed on the combat card.
- Why now / impact: Issue #864 ("I want to see all condition immunities for a combatant so I can easily tell if they can be affected"). Damage immunities already render as chips; condition immunities are the missing counterpart.
- Current vs desired behavior: Today only damage immunity/resistance/vulnerability chips show in `DamageEffectsPanel`. Desired: each condition immunity appears as a chip in the always-visible card header, next to the damage-immunity chips.
- Constraints, assumptions, edge cases: `conditionImmunities` is optional free-form `string[]` (monster/D&D Beyond imports; mixed case possible). Empty/undefined renders nothing. Duplicates (case-insensitive) should render once. Display only.

## Scope

### In Scope

- Render condition-immunity chips (e.g. `COND IMM: poisoned`) in `lib/components/combatant-card/DamageEffectsPanel.tsx`, fed from `CombatantCard.tsx`.
- Unit test for the chips and an e2e test in a combat flow.

### Out of Scope (non-goals)

- Any schema, type, or API change.
- Warning or blocking in `ConditionFormModal` (tracked in #894).
- Editing condition immunities during combat.
- Temporary/active condition-immunity effects.

## What Changes

- `DamageEffectsPanel` accepts a new optional `conditionImmunities` prop and renders one chip per distinct immunity.
- `CombatantCard` passes `combatant.conditionImmunities ?? []`.
- Tests: unit test for panel; e2e test with a monster that has condition immunities.

### Capabilities

#### New Capabilities

- `combatant-condition-immunity-chips`: combat card shows a combatant's condition immunities as chips.

#### Modified Capabilities

- None.

## Risks

- Risk / impact / mitigation: Header clutter for creatures with many immunities (e.g. 5 on undead) / minor / chips wrap (`flex-wrap`) and use small styling consistent with existing chips. Mixed-case or duplicate strings / minor / dedupe case-insensitively for display.

## Open Questions

- No unresolved ambiguity exists. Placement (always-visible header, beside damage-immunity chips) and display-only scope were decided by the requester.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
