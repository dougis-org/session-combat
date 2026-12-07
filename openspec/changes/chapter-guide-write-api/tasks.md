# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Claude (apply agent) | Reviewer(s): dougis | Required approvals: 0 (`ci-gate` + Codacy required checks)

## Preparation

- [ ] Enter the change's worktree `.worktrees/chapter-guide-write-api` (create from `origin/main` if missing) and confirm the branch is pushed to remote

## Preflight

- [ ] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

One item per task: state how completion is verified and which `tests.md` cases it satisfies. Write the failing test first.

- [ ] Mark issue #853 in-progress (apply skill, "Issue lifecycle")
- [ ] 1. Repo timestamps: add module-internal `nowProvider`; make `saveCampaignGuide` strip `createdAt`/`updatedAt`/`_id`, `$set` updatedAt, `$setOnInsert` createdAt in `lib/storage/campaignGuideRepo.ts`; update existing tests that asserted caller timestamps — verify: `npx jest tests/unit/lib/storage/campaignGuideRepo.test.ts`; tests: T1, T2, T3
- [ ] 2. Add `clearGuideChapter` ($pull, no upsert, bump updatedAt) — verify: repo unit tests; tests: T4, T5
- [ ] 3. Add `saveGuideChapter` (empty delegates to clear; replace; guarded upsert append; E11000 retry max 3) — verify: repo unit tests; tests: T6, T7, T8, T9
- [ ] 4. Add `app/api/campaigns/[id]/guide/[chapterId]/route.ts` PUT/DELETE with `GUIDE_BODY_MAX_BYTES`, check ordering and error mapping — verify: `npx jest tests/unit/api/campaigns/id.guide.chapter.route.test.ts`; tests: T10–T19
- [ ] 5. Integration tests `tests/integration/campaigns/guideWrite.integration.test.ts` (role matrix, round trip, parallel saves, clearing, orphans, limits, no-leak, copy-route guide editable, timestamps) — verify: integration command from CLAUDE.md/CI config with a free port (not 3000); tests: T20–T28
- [ ] 6. Sync `openspec/specs/chapter-guide/spec.md` delta is accurate vs implementation — verify: `openspec validate chapter-guide-write-api --strict`; tests: all

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [ ] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [ ] Run the repo's local equivalents of its CI checks: tests, build, lint/static analysis/type checks, security checks, and coverage requirements. Use commands from the README / CLAUDE.md / AGENTS.md and CI config. All must pass before any push.
- [ ] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open PR to `main`; body includes `Closes #853`
- [ ] Mark issue in-review
- [ ] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [ ] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
