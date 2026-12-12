# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Apply Agent (`apply-904`) | Reviewer(s): Independent Reviewer Sub-Agent & Maintainer | Required approvals: 0 (ci-gate + Codacy required; zero unresolved review threads)

## Preparation

- [x] Enter the change's worktree `.worktrees/help-dm-combat-quickref-docs` (synced to `origin/main` after Proposal PR merge) and confirm the implementation branch is pushed to remote

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

One item per task: state how completion is verified and which `openspec/changes/help-dm-combat-quickref-docs/tests.md` cases it satisfies. Write the failing test first.

- [x] Mark issue `#904` in-progress (apply skill, "Issue lifecycle")
- [x] T1. Write failing unit tests in `tests/unit/help/dmCombatQuickrefDocs.test.ts` asserting all five target articles exist with valid metadata, `#905` anchor-to-heading parity, verified key mechanic coverage, route context resolution, `HELP_TIPS` sync, and sanitized HTML output — verify: test file fails on missing articles before authoring; tests: `TC-1`, `TC-2`, `TC-3`, `TC-4`, `TC-5`, `TC-6`, `TC-7`, `TC-8`, `TC-9`, `TC-10`, `TC-11`, `TC-12`, `TC-13`, `TC-14`
- [x] T2. Author `content/help/dm/combat-setup-and-initiative.md` (`order: 7`) verified against `lib/components/CombatSetupView.tsx`, `lib/components/InitiativeEntry.tsx`, `lib/components/ActiveCombatView.tsx`, and `lib/utils/combat.ts` with `quick-entry-merge` and `standalone-vs-campaign` anchors — verify: `TC-1` and `TC-2` pass in `tests/unit/help/dmCombatQuickrefDocs.test.ts`; tests: `TC-1`, `TC-2`
- [x] T3. Author `content/help/dm/combat-hp-damage-and-concentration.md` (`order: 8`) verified against `lib/combat/applyHpChange.ts`, `lib/combat/applyTypedDamage.ts`, `lib/utils/combat.ts`, `lib/constants.ts`, `lib/components/combatant-card/HpControls.tsx`, `lib/components/combatant-card/DamageEffectsPanel.tsx`, and `lib/components/CombatantCard.tsx` with `hp-shortcuts`, `damage-effects`, and `concentration` anchors — verify: `TC-3` and `TC-4` pass in `tests/unit/help/dmCombatQuickrefDocs.test.ts`; tests: `TC-3`, `TC-4`
- [x] T4. Author `content/help/dm/combat-conditions-deathsaves-lair.md` (`order: 9`) verified against `lib/combat/conditionExpiry.ts`, `lib/combat/removedFromPlay.ts`, `lib/combat/deathSaves.ts`, `lib/combat/combatEnd.ts`, `lib/utils/combat.ts`, `lib/components/ActiveCombatView.tsx`, `lib/components/LairActionsSlot.tsx`, `lib/components/LegendaryActionsPanel.tsx`, and `lib/components/TargetActionModal.tsx` with `condition-expiry`, `death-saves`, and `lair-and-legendary` anchors — verify: `TC-5` and `TC-6` pass in `tests/unit/help/dmCombatQuickrefDocs.test.ts`; tests: `TC-5`, `TC-6`
- [x] T5. Author `content/help/reference/keyboard-shortcuts.md` (`order: 1`) verified against `lib/components/combatant-card/HpControls.tsx`, `lib/components/help/shortcuts.ts`, `lib/components/CampaignChat/`, and modal handlers with `combat-shortcuts` and `global-and-chat-shortcuts` anchors — verify: `TC-7` and `TC-8` pass in `tests/unit/help/dmCombatQuickrefDocs.test.ts`; tests: `TC-7`, `TC-8`
- [x] T6. Author `content/help/reference/monster-json-schema.md` (`order: 2`) verified against `app/api/monsters/upload/route.ts`, `lib/validation/monsterUploadSchema.ts`, `lib/validation/monsterUploadMetadata.ts`, and `lib/constants.ts` with `schema` and `legendary-and-lair` anchors — verify: `TC-9` and `TC-10` pass in `tests/unit/help/dmCombatQuickrefDocs.test.ts`; tests: `TC-9`, `TC-10`
- [x] T7. Regenerate `lib/help/topics.ts` by running `node scripts/generate-help-topics.js` so `HELP_TOPIC_IDS` and `HELP_TIPS` mirror every article discovered on disk (compared dynamically, not a fixed count) — verify: `tests/unit/help/topics.test.ts` passes with zero drift; tests: `TC-11`
- [x] T8. Verify independent content integrity, route context resolution, and sanitized HTML rendering across all authored articles — verify: `tests/unit/help/contentIntegrity.test.ts`, `tests/unit/help/topics.test.ts`, and `tests/unit/help/dmCombatQuickrefDocs.test.ts` all pass; tests: `TC-12`, `TC-13`, `TC-14`

Reuse existing project code (`lib/help/registry.ts`, `lib/help/render.ts`, `lib/help/routeContext.ts`, `scripts/generate-help-topics.js`, `tests/unit/help/integrityRules.ts`) before writing new logic.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Run the repo's local equivalents of its CI checks: tests, build, lint/static analysis/type checks, security checks, and coverage requirements. Use commands from `README.md`, `AGENTS.md`, `WARNINGS.md`, and CI config. All must pass before any push.
- [x] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open implementation PR to `main`; body includes `Closes #904`
- [ ] Mark issue `#904` in-review
- [ ] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [ ] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean and zero review threads remain unresolved, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment -> fix -> validate locally -> push -> re-check (at most two iterations before escalating).

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
