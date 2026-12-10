# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: apply agent (`apply-897`) | Reviewer(s): separate `hc` reviewer sub-agent | Required approvals: 0 (ruleset); `ci-gate` and Codacy required checks

## Preparation

- [ ] Enter the change's worktree `.worktrees/help-content-schema-loader` (create from `origin/main` if missing) and confirm the branch is pushed to remote

## Preflight

- [ ] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

Write the failing test first for each item.

- [ ] Mark issue #897 in-progress (apply skill, "Issue lifecycle")
- [ ] 1. Add deps (`gray-matter`, `unified`, `remark-parse`, `remark-gfm`, `remark-rehype`, `rehype-sanitize`, `rehype-stringify`) and `lib/help/schema.ts` (`HelpArticleMetaSchema`, `HelpAnchorSchema`, types) — verify: `npx jest tests/unit/help/schema.test.ts`; tests: T1, T2
- [ ] 2. Implement loader core in `lib/help/registry.ts` (fs scan, gray-matter, validation, slug/duplicate/related checks, lookup helpers, cache) — verify: `npx jest tests/unit/help/registry.test.ts`; tests: T3, T4, T5, T6, T7, T8, T19
- [ ] 3. Implement sanitized unified rendering with heading anchors, callouts, kbd, tables, `/help/` links in `lib/help/render.ts` used by the registry — verify: `npx jest tests/unit/help/render.test.ts`; tests: T9, T10, T11, T20
- [ ] 4. Add `lib/help/topics.ts` (`HELP_TOPIC_IDS`, `HelpTopicId`), generator script under `scripts/`, and drift test — verify: `npx jest tests/unit/help/topics.test.ts` and `npx tsc --noEmit`; tests: T12
- [ ] 5. Add `getSearchIndex()` and client-safe `lib/help/search.ts` (Fuse.js, weights, role filter) — verify: `npx jest tests/unit/help/search.test.ts`; tests: T13, T14, T15, T16, T17
- [ ] 6. Add starter fixture article(s) under `content/help/` (e.g. `content/help/shared/help-system-overview.md`) exercising every construct, and an end-to-end loader test — verify: `npx jest tests/unit/help`; tests: T18

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [ ] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [ ] Run the repo's local equivalents of its CI checks: tests, build, lint/static analysis/type checks, security checks, and coverage requirements. Use commands from README / CLAUDE.md / AGENTS.md and CI config; follow `WARNINGS.md` for the `.antigravitycli` build workaround. All must pass before any push.
- [ ] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open PR to `main`; body includes `Closes #897`
- [ ] Mark issue in-review
- [ ] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [ ] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`; main is squash-only) only after the triage loop is clean, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
