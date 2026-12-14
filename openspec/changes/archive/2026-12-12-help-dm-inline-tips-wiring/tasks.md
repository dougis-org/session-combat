# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: apply agent | Reviewer(s): pr-review-toolkit:review-pr, human | Required approvals: 0 (ruleset), required CI and quality gates

## Preparation

- [x] Enter the change's worktree `.worktrees/help-dm-inline-tips-wiring` and confirm the branch is pushed to remote
- [x] Confirm #903 and #904 are merged and verify exact `HelpTopicId` and `HelpAnchorId<T>` exports in `lib/help/topics.ts`; halt and report if either is unmerged

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

One item per task: state how completion is verified and which `tests.md` cases it satisfies. Write the failing test first.

- [x] Mark issue #905 in-progress (apply skill, "Issue lifecycle")
- [x] 1. Add `useOptionalHelp()` to `lib/components/help/helpContext.ts` and update `lib/components/help/HelpTip.tsx` (plus `tests/unit/components/help/HelpTip.test.tsx` mock) so `HelpTip` renders `null` when mounted outside `HelpProvider` while `useHelp()` still throws — verify: `npx jest tests/unit/components/help/HelpTip.test.tsx`; tests: T1, T2 Also grep for `jest.mock(.@/lib/components/help/helpContext.` and add `useOptionalHelp` to every such mock; `useHelp()` remains the only hook used by `HelpDrawer`/`HelpProvider`.
- [x] 2. Create `lib/components/help/dmTips.ts` exporting `defineTip` and `DM_HELP_TIPS` with all 15 compile-time checked `(topicId, anchor, tipId)` bindings against `lib/help/topics.ts` and `HELP_TIP_ID_PATTERN` — verify: `npx jest tests/unit/components/help/dmTips.test.ts` and `npm run typecheck`; tests: T3
- [x] 3. Wire `combatEncounterScope` and `combatQuickEntry` `HelpTip` triggers into `lib/components/CombatSetupView.tsx` — verify: `npx jest tests/unit/components/CombatSetupView.test.tsx tests/unit/components/help/dmCombatSetupTips.test.tsx`; tests: T4, T12, T14
- [x] 4. Wire `combatHpControls` into `lib/components/combatant-card/HpControls.tsx` and `combatDamageEffects` into the expanded panel of `lib/components/combatant-card/DamageEffectsPanel.tsx` — verify: `npx jest tests/unit/components/combatant-card/HpControls.test.tsx tests/unit/components/combatant-card/DamageEffectsPanel.test.tsx tests/unit/components/help/dmActiveCombatTips.test.tsx`; tests: T5, T6, T12, T13
- [x] 5. Wire `combatDetailConcentration` beside the `i` detail toggle in `lib/components/combatant-card/CombatantCardHeader.tsx` (via `lib/components/CombatantCard.tsx`) and `combatConcentrationPanel` beside the Concentration heading in `lib/components/CombatantDetailPanel.tsx` — verify: `npx jest tests/unit/components/CombatantDetailPanel.test.tsx tests/unit/components/combatant-card/CombatantCardHeader.test.tsx tests/unit/components/help/dmActiveCombatTips.test.tsx`; tests: T7, T12, T13
- [x] 6. Wire `combatConditions`, `combatDeathSaves`, `combatLairActions`, and `combatLegendaryActions` into `lib/components/combatant-card/ConditionFormModal.tsx`, `lib/components/DeathSaveTracker.tsx`, `lib/components/LairActionsSlot.tsx`, and `lib/components/LegendaryActionsPanel.tsx` — verify: `npx jest tests/unit/components/combatant-card/ConditionFormModal.test.tsx tests/unit/components/DeathSaveTracker.test.tsx tests/unit/components/LairActionsSlot.test.tsx tests/unit/components/LegendaryActionsPanel.test.tsx tests/unit/components/help/dmActiveCombatTips.test.tsx`; tests: T8, T12
- [x] 7. Wire `campaignActiveChapter` into `app/campaigns/CampaignEditor.tsx`, `sessionForceEnd` into `lib/components/SessionControl.tsx`, and `guidePushToPlayers` once on the first pushable section in `lib/components/ChapterGuide/ChapterGuide.tsx` + `lib/components/ChapterGuide/GuideSectionBlock.tsx` — verify: `npx jest tests/unit/components/CampaignEditor.test.tsx tests/unit/components/SessionControl.test.tsx tests/unit/components/ChapterGuide.test.tsx tests/unit/components/help/dmCampaignPrepTips.test.tsx`; tests: T9, T10, T12
- [x] 8. Wire `promptsWorkflow` into `app/campaigns/[id]/prompts/page.tsx` and `monstersJsonLairLegendary` into `app/monsters/ImportMonstersModal.tsx` — verify: `npx jest tests/unit/components/ImportMonstersModal.test.tsx tests/unit/components/help/dmCampaignPrepTips.test.tsx`; tests: T11, T12 (`app/campaigns/[id]/prompts/page.tsx` has no existing suite; it is covered only by T11 in the new test file)

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Run the repo's local equivalents of its CI checks (`npm run lint`, `npm run typecheck`, `npm run test:unit`, `npm run build` — move `.antigravitycli` aside with an EXIT trap per `WARNINGS.md`). All must pass before any push.
- [x] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open PR to `main`; body includes `Closes #905` and `Part of #896`
- [ ] Mark issue #905 in-review (swap label from in-progress)
- [ ] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [ ] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
