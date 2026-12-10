# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: dougis | Reviewer(s): dougis | Required approvals: 0 (ruleset; `ci-gate` + Codacy required)

## Preparation

- [ ] Enter the change's worktree `.worktrees/condition-immunity-chips` (create from `origin/main` if missing) and confirm the branch is pushed to remote

## Preflight

- [ ] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

- [ ] Mark issue #864 in-progress (apply skill, "Issue lifecycle")
- [ ] 1. Write failing unit tests in `tests/unit/components/combatant-card/DamageEffectsPanel.test.tsx` — verify: tests fail for the right reason; tests: T1, T2, T3
- [ ] 2. Add optional `conditionImmunities` prop and chip rendering (trim, drop blanks, case-insensitive dedupe, `data-testid="condition-immunity-chip"`) to `lib/components/combatant-card/DamageEffectsPanel.tsx` — verify: `npx jest tests/unit/components/combatant-card/DamageEffectsPanel.test.tsx` passes; tests: T1, T2, T3
- [ ] 3. Pass `combatant.conditionImmunities ?? []` from `lib/components/CombatantCard.tsx`; extend `tests/unit/components/combatant-card/CombatantCard.composition.test.tsx` — verify: composition test passes; tests: T4
- [ ] 4. Add e2e `tests/e2e/combat-condition-immunity.spec.ts` (monster fixture with condition immunities in `tests/e2e/helpers/monsterFixtures.ts`; use a free port, not 3000) — verify: `npx playwright test combat-condition-immunity` passes; tests: T5, T6

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [ ] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [ ] Run the repo's local equivalents of its CI checks: tests, build, lint/static analysis/type checks, security checks, and coverage requirements. Use commands from the README / CLAUDE.md / AGENTS.md and CI config. All must pass before any push.
- [ ] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open PR to `main`; body includes `Closes #864`
- [ ] Mark issue in-review
- [ ] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [ ] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
