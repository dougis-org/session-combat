## Context

- `lib/components/CombatantCard.tsx` renders `DamageEffectsPanel` (always visible below `HealthBar`) with `statImmunities/Resistances/Vulnerabilities` props.
- `lib/utils/combat.ts` already copies `conditionImmunities` (type `string[]`, optional, `lib/types.ts`) onto `CombatantState`.
- `DamageEffectsPanel` already owns the chip row (`flex flex-wrap`), so condition chips belong there.

## Goals / Non-Goals

- Goals: render chips with no data-model change. See proposal.
- Non-Goals: see proposal.

## Decisions

### Decision 1: Extend DamageEffectsPanel instead of a new component

- Chosen: add optional prop `conditionImmunities?: string[]` to `DamageEffectsPanel`; render chips right after the damage-immunity chips, same row. Alternative: new `ConditionImmunityChips` component placed beside the panel (extra wrapper row, splits the chip line). Rationale: requester asked for placement next to damage-immunity chips; one row, minimal diff. Optional prop keeps existing tests/callers valid.
- Proposal element addressed: render chips in always-visible header.
- Requirements and testability: functional; scenarios "Immunities render as chips", "No immunities renders nothing" in `specs/combatant-condition-immunity-chips/spec.md`. Chips carry `data-testid="condition-immunity-chip"` for tests.

### Decision 2: Normalise for display only

- Chosen: trim, drop empty strings, dedupe case-insensitively (keep first spelling); label `COND IMM: <name>`, distinct style (e.g. sky/blue) from purple damage chips, `title="Condition immunity"`. Alternative: render raw array (duplicates/empty chips possible). Rationale: imports are free-form. Source data is not mutated.
- Proposal element addressed: edge cases (mixed case, duplicates, empty).
- Requirements and testability: scenario "Duplicates and blanks are collapsed" (unit-testable).

## Risks / Trade-offs

- Row clutter with many immunities: mitigated by wrapping; accepted.
- Normalisation logic is local to the panel; #894 may extract a shared helper later.

## Rollback / Mitigation

- Trigger: visual regression or crash on the card. Steps: revert the PR; no data migration. Verify: combat page renders, existing combatant-card tests pass.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: fix in code; never waive, lower or skip a gate.
- If security checks fail: fix before merge; no bypass.
- If required reviews are blocked/stale: re-request review; escalate to the repo owner.
- Escalation path and timeout: after two fix iterations in the PR triage loop, escalate to the user.

## Open Questions

- None.

## Traceability

- Proposal element (render chips) -> Requirement: Condition immunity chips on combat card
- Proposal element (display only) -> Requirement: Display only
- Design Decision 1 -> chips requirement; Decision 2 -> "Duplicates and blanks are collapsed"
- Requirement -> Task(s): chips -> tasks 1-3; display only -> task 4
