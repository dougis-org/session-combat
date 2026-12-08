# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: dougis | Reviewer(s): pr-review-toolkit:review-pr, Verity | Required approvals: 0 (`ci-gate` + Codacy required checks)

## Preparation

- [x] Enter the change's worktree `.worktrees/adventure-importer-cli` (create from `origin/main` if missing) and confirm the branch is pushed to remote

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

Write the failing test first for every item. Test case ids refer to `tests.md`.

- [x] Mark issue #847 in-progress (apply skill, "Issue lifecycle")
- [x] 1. Shared CLI plumbing `lib/scripts/cliCommon.ts` (`UsageError`, `CliIo`, `defaultIo`, `redactMongoUri`, `requireMongoEnv`, `applyDnsServers`, `printTarget`, `runMain`); if #855 landed it first, import it unchanged — verify: `npx jest tests/unit/scripts/cliCommon.test.ts`; tests: CLI-1..CLI-6
- [x] 2. Bundle zod schema `lib/adventures/bundle.ts` importing `CHAPTER_SECTION_LIMITS`/`CHAPTER_SECTION_KINDS`/`rawMonsterSchema`, 5 MB cap, `path: message` error formatter — verify: unit tests in `tests/unit/lib/adventures/bundle.test.ts`; tests: BUN-1..BUN-8
- [x] 3. Planner `lib/adventures/plan.ts` (pure; library resolution, deterministic ids, embedded monsters, `validateChapterSections` guard) — verify: `tests/unit/lib/adventures/plan.test.ts`; tests: PLN-1..PLN-8
- [x] 4. Diff and apply `lib/adventures/apply.ts` (`diffPlan`, `applyPlan`, collision abort, orphan warnings, written-id tracking) — verify: `tests/unit/lib/adventures/apply.test.ts` and integration tests; tests: APL-1..APL-8
- [x] 5. CLI `lib/scripts/importAdventure.ts` + `package.json` `import:adventure`; dynamic `lib/db` import after env guard; report formatter (no section text) — verify: `tests/unit/scripts/importAdventure.test.ts`; tests: CLI-7..CLI-14
- [x] 6. Repo hygiene: `.gitignore` rules, `content/adventures/README.md` (format, checklist, run, rollback, rename/reorder caveats, "never commit a real bundle"), synthetic `content/adventures/example-adventure/adventure.json` — verify: `git check-ignore` assertions, example bundle validates via `--validate-only`; tests: HYG-1..HYG-3
- [x] 7. Integration tests (`tests/integration/`, testcontainers): dry run, idempotent apply, bystanders, collision abort, copy + guide route end to end — verify: `npm run test:integration`; tests: INT-1..INT-6
- [x] 8. Playwright spec `tests/e2e/adventure-import-guide.spec.ts` on a non-3000 port with synthetic bundle only — verify: `npm run test:e2e` (new spec); tests: E2E-1

Reuse existing project code before writing new logic (`loadGlobalMonsterTemplates`, `toEncounterMonster` shape, `backfill-usernames.test.ts` script-runner pattern).

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Run the repo's local equivalents of its CI checks: `npm run typecheck`, `npm run lint`, `npm run test:unit`, `npm run test:integration`, `npm run test:e2e`, build, security and coverage requirements per CLAUDE.md/CI config. All must pass before any push.
- [x] Review PR diff for stray bundle files, credentials or adventure prose
- [x] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open PR to `main`; body includes `Closes #847`
- [ ] Mark issue in-review
- [ ] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; resolve every review thread; at most two fix iterations, then escalate)
- [ ] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (use `--skip-specs` plus hand-merge if live specs are malformed; worktree removal needs `--force` due to submodule)

## Workflow follow-up

- Task 13 (owner-run): author first real bundle (gitignored) and run `--apply` against shared dev, then production databases.
- Follow-up client work on #855 reuses `cliCommon.ts` and `adv-<slug>-<key>` chapter ids.
