# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Stage 2 apply agent | Reviewer(s): Independent PR reviewer & repo maintainer | Required approvals: 1 review approval + all required CI checks green

## Preparation

- [x] Enter the change's worktree `.worktrees/help-onboarding-checklists` (create from `origin/main` if missing) and confirm the branch is pushed to remote
- [x] Confirm prerequisite help content PRs (`#906`, `#907`, `#903`) are merged on `origin/main` and inspect `lib/help/topics.ts` for exact topic and anchor IDs before implementing

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

Test locations: extend existing files where they exist (`tests/unit/components/CampaignsPage.test.tsx`, `InvitationsPage.test.tsx`, `PartiesPage.test.tsx`, `PartyMembershipPanel.test.tsx`, `tests/unit/components/CampaignChat/CampaignChat.*.test.tsx`); create `tests/unit/help/OnboardingChecklist.test.tsx` and, only where no page test exists, new files beside them under `tests/unit/components/`.

One item per task: state how completion is verified and which `tests.md` cases it satisfies. Write the failing test first (strict BDD/TDD). Reuse existing project code (`useHelpHints`, `EmptyStateGuide`, `HelpTip`, `InlineHelpLink`) before writing new logic.

- [x] Mark issue `#908` in-progress (apply skill, "Issue lifecycle")
- [x] 3.1 Build `lib/components/help/OnboardingChecklist.tsx` (compact inline `<section>` card backed by `useHelpHints()` with step completion badges, action links/callbacks, optional guide link, `ready` hydration guard, and Dismiss button persisting `checklistId` via `dismissTip`) — verify: unit test suite passes for `tests/unit/help/OnboardingChecklist.test.tsx`; tests: TC-01, TC-02, TC-03, TC-04, TC-05
- [x] 3.2 Wire DM First-Session Checklist (`onboarding:dm-first-session`) and Player Join & Play Checklist (`onboarding:player-join-play`) into `app/campaigns/page.tsx` using live state (`dmCampaigns`, `playerCampaigns`, `invitedCampaigns`, `parties`, `characters`, `sessionsByCampaign`) with zero extra fetches — verify: unit test suite passes for `tests/unit/components/CampaignsPage.test.tsx`; tests: TC-06, TC-07, TC-08
- [x] 3.3 Wire Player Join & Play Checklist (`onboarding:player-join-play`) and `EmptyStateGuide` into `app/invitations/page.tsx` (sharing dismissal with `/campaigns`, zero extra fetches) — verify: unit test suite passes for `tests/unit/components/InvitationsPage.test.tsx`; tests: TC-09, TC-10, TC-13
- [x] 3.4 Upgrade empty states with `EmptyStateGuide` in `app/characters/page.tsx` (manual vs D&D Beyond import) and `app/parties/page.tsx` (Combat Setup filtering + campaign linking) — verify: unit test suites pass for `tests/unit/components/CharactersPage.test.tsx` and `tests/unit/components/PartiesPage.test.tsx`; tests: TC-11, TC-12
- [x] 3.5 Upgrade `lib/components/PartyMembershipPanel.tsx` empty state with `EmptyStateGuide` (preserving `charactersUnavailable` error state and `/characters` link) and add `HelpTip` beside the heading (`player/joining-campaigns-and-parties#assign-party`) — verify: unit test suite passes for `tests/unit/components/PartyMembershipPanel.test.tsx`; tests: TC-14, TC-15, TC-16, TC-21
- [x] 3.6 Wire `HelpTip` popovers into `app/characters/page.tsx` (D&D Beyond Import), `app/characters/[id]/page.tsx` (D&D Beyond Re-Sync), `lib/components/GlobalDiceFab.tsx` (dice pool / `d%` / active-session chat gate, ensuring Radix popover clicks do not close the dice dialog), and `lib/components/CampaignChat/Composer.tsx` (visibility modes & `@mention` whisper guide, ensuring Escape closes popover without collapsing chat) — verify: unit test suites pass for `tests/unit/components/CharactersPage.test.tsx`, `tests/unit/components/CharacterDetailPage.test.tsx`, a new `tests/unit/components/GlobalDiceFab.test.tsx`, and `tests/unit/components/CampaignChat/CampaignChat.composer.test.tsx`; tests: TC-17, TC-18, TC-19, TC-21
- [x] 3.7 Add concise setting descriptions and `HelpTip` triggers (`shared/account-and-preferences`) across Dice, Chat, Combat, and Help & Onboarding sections in `app/profile/page.tsx` — verify: unit test suite passes for `tests/unit/components/ProfilePage.test.tsx`; tests: TC-20

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] 4.1 Run the repo's local equivalents of its CI checks: tests, build, lint/static analysis/type checks, security checks, and coverage requirements. Use commands from `README.md`, `AGENTS.md`, `WARNINGS.md`, and `.github/workflows/`. All must pass before any push.
- [x] 4.2 All tasks above marked complete

## PR and Merge

- [x] Commit, push, open PR to `main`; body includes `Closes #908` and references `#896`
- [x] Mark issue `#908` in-review
- [x] Run the apply skill's PR triage loop (review-pr sub-agent plus required CI checks watch; at most two fix iterations, then escalate)
- [x] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean and zero review threads remain unresolved, then watch until `MERGED`
- [x] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment -> fix -> validate locally -> push -> re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
