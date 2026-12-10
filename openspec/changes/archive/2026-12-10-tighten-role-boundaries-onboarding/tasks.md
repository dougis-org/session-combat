# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Claude (apply agent) | Reviewer(s): pr-review-toolkit:review-pr, human | Required approvals: 0 (ruleset), `ci-gate` + Codacy required checks

## Preparation

- [x] Enter the change's worktree `.worktrees/tighten-role-boundaries-onboarding` and confirm the branch is pushed to remote

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

Write the failing test first for each item.

- [x] Mark issue #911 in-progress (apply skill, "Issue lifecycle")
- [x] 1. Strip `notes` from `GET /api/campaigns/[id]` for non-DM — verify: `npx jest tests/unit/api/campaigns`; tests: T1, T2
- [x] 2. Hide Prompts tab for non-DM in `app/campaigns/[id]/layout.tsx`; gate `app/campaigns/[id]/prompts/page.tsx` — verify: `npx jest tests/unit/components/campaignLayoutNav.test.tsx` and new prompts page test; tests: T3, T4, T5
- [x] 3. "Open Campaign →" after accept on `app/invitations/page.tsx` and `app/campaigns/page.tsx` (surgical) — verify: component tests; tests: T6, T7
- [x] 4. `lib/components/PartyMembershipPanel.tsx` heading + `/characters` link when empty — verify: `npx jest tests/unit/components/PartyMembershipPanel.test.tsx`; tests: T8, T9
- [x] 5. `lib/components/PlayerCampaignCard.tsx` Members + Session Log links — verify: `npx jest tests/unit/components/PlayerCampaignCard.test.tsx`; tests: T10
- [x] 6. Role-aware empty states in `app/campaigns/page.tsx` (surgical), `app/campaigns/[id]/sessions/page.tsx` (surgical), `app/campaigns/[id]/encounters/page.tsx` — verify: component tests; tests: T11, T12, T13, T14, T15
- [x] 7. Username rules on `app/register/page.tsx`; extract `lib/components/PasswordRequirements.tsx` and use in `app/reset-password/ResetPasswordForm.tsx` — verify: register + reset component tests; tests: T16, T17, T18

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Run `npm run lint`, `npm run typecheck`, `npm run test:unit`, `npm run build` (move `.antigravitycli` aside with an EXIT trap; see `WARNINGS.md`). All must pass before any push.
- [x] All tasks above marked complete

## PR and Merge

- [x] Commit, push, open PR to `main`; body includes `Closes #911` and `Part of #896`
- [x] Mark issue #911 in-review (swap label from in-progress)
- [x] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [x] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [x] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
