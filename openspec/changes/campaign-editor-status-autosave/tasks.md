# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Doug | Reviewer(s): Doug | Required approvals: 1

## Preparation

- [x] Enter the change's worktree `.worktrees/campaign-editor-status-autosave` (create from `origin/main` if missing) and confirm the branch is pushed to remote

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

One item per task: state how completion is verified and which `tests.md` cases it satisfies. Write the failing test first.

- [x] Mark issue #959 in-progress (apply skill, "Issue lifecycle")
- [x] 1.1 Replace the `<select>` status dropdown in `app/campaigns/CampaignEditor.tsx` with a 4-state toggleable pill group (`role="group"`, `aria-label="Campaign status"`, `aria-pressed`, `data-testid="status-option-<status>"`) reusing `CAMPAIGN_STATUSES`, `statusLabel`, and `statusBadgeClass` from `lib/components/CampaignCardHeader.tsx`, placed directly below Name / Module and above the Chapters accordion — verify: `npm test -- tests/unit/components/CampaignEditor.test.tsx`; tests: T1.1, T1.2, T1.3
- [x] 1.2 Split `app/campaigns/CampaignEditor.tsx` layout by mode: keep Create mode (`isNew === true`) on `EditorShell` with `Create Campaign` / `Cancel`, and render Edit mode (`isNew === false`) with a matching card header containing `Edit Campaign`, live save-status indicator (`role="status"`), inline error with `Retry`, and a `Done` button (no Save/Cancel footer) — verify: `npm test -- tests/unit/components/CampaignEditor.test.tsx`; tests: T2.1, T2.2
- [x] 1.3 Implement Edit-mode auto-save in `app/campaigns/CampaignEditor.tsx`: immediate save for status and chapter mutations, 500ms debounced save + flush on blur for text fields, serialized latest-wins queue, empty-name validation guard, `Done` flush-before-close, error + `Retry` handling, and timer cleanup on unmount — verify: `npm test -- tests/unit/components/CampaignEditor.test.tsx`; tests: T3.1, T3.2, T3.3, T3.4, T3.5, T3.6, T3.7
- [x] 2.1 Update `saveCampaign` in `app/campaigns/page.tsx` so Edit-mode `PATCH` updates `campaigns` state in place without closing `CampaignEditor` or calling `loadAll()`, and rethrows errors for inline display in `CampaignEditor`, while Create-mode `POST` retains `loadAll()` + close — verify: `npm test -- tests/unit/components/CampaignsPage.test.tsx`; tests: T4.1, T4.2, T4.3
- [x] 2.2 Fix pre-existing structural heading placement in `openspec/specs/campaign-model/spec.md` so all `### Requirement:` headings live under `## Requirements` and archive validation succeeds cleanly — verify: `openspec validate campaign-editor-status-autosave --strict`

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Run the repo's local equivalents of its CI checks: tests, build, lint/static analysis/type checks, security checks, and coverage requirements. Use commands from the README / CLAUDE.md / AGENTS.md and CI config. All must pass before any push.
- [x] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open PR to `main`; body includes `Closes #959`
- [ ] Mark issue #959 in-review
- [ ] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [ ] Enable auto-merge (`gh pr merge <PR-URL> --auto --merge`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
