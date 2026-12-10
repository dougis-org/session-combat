# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Claude (agent) | Reviewer(s): human maintainer | Required approvals: 0 (ci-gate + Codacy required checks)

## Preparation

- [ ] Enter the change's worktree `.worktrees/fix-chat-whisper-and-dice-mod` and confirm the branch is pushed to remote

## Preflight

- [ ] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required, and wait

## Execution

Write the failing test first for every item.

- [ ] Mark issue #910 in-progress (apply skill, "Issue lifecycle")
- [ ] 1. Whisper recipient persistence: stop `handleTextChange` resetting `visibility`; add `clearRecipient`, recipient chip and picker in `lib/components/CampaignChat/useComposer.ts` and `lib/components/CampaignChat/Composer.tsx` — verify: `npx jest tests/unit/components/CampaignChat`; tests: T1–T3
- [ ] 2. MentionDropdown keyboard navigation and listbox ARIA; Enter selects when open, sends when closed — verify: unit tests; tests: T4–T5
- [ ] 3. Optimistic reconciliation (replace pending by POST id, dedupe SSE both orders) and rollback + inline error + Retry — verify: unit tests; tests: T6–T9
- [ ] 4. Escape scoping: composer handler `preventDefault`s when closing dropdown; `lib/components/CampaignChat/useDockState.ts` ignores `defaultPrevented` — verify: unit tests; tests: T10–T11
- [ ] 5. `Mod` label and `+0` placeholder in `lib/components/GlobalDiceFab.tsx` — verify: unit tests; tests: T12

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [ ] Before every commit, run the `openspec-review-code` sub-agent and apply clearly-correct findings, then re-run tests

## Validation

- [ ] Run `npm run lint`, `npm run typecheck`, `npm run test:unit`, `npm run build` (move `.antigravitycli` aside with an EXIT trap; see WARNINGS.md). All must pass before any push.
- [ ] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open PR to `main`; body includes `Closes #910` and `Part of #896`
- [ ] Mark issue #910 in-review
- [ ] Run the apply skill's PR triage loop (max two fix iterations, then escalate)
- [ ] Enable auto-merge (`--squash`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required check passing; never waive or skip a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (use `--skip-specs` and hand-merge if live specs fail validation)
