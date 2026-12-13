# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: AI Agent | Reviewer(s): dougis | Required approvals: 1

## Preparation

- [ ] Enter the change's worktree `.worktrees/vecna-content-and-guide-backport` (or active working branch) and confirm clean baseline

## Preflight

- [ ] Confirm `lib/scripts/cliCommon.ts`, `lib/utils/campaignGuide.ts`, and `lib/storage/campaignGuideRepo.ts` are present and up to date

## Execution

One item per task: state how completion is verified and which `tests.md` cases it satisfies. Write the failing test first.

- [x] 1.1 Create `docs/research/vecna-eve-of-ruin.md` matching the catalog research format — verify: file covers all 11 chapters, Rod of Seven Parts, encounter plan, custom monsters, sources, and confidence notes; tests: N/A (doc)
- [x] 2.1 Add 6 `cm-veor-*` custom monsters to `lib/data/customMonsters.ts` (`cm-veor-lost-sorrowsworn`, `cm-veor-star-angler`, `cm-veor-blade-scout`, `cm-veor-eye-monger`, `cm-veor-false-lich`, `cm-veor-spyder-fiend`) — verify: `npx jest tests/unit/lib/data/customMonsters.test.ts`; tests: TC-1
- [x] 3.1 Widen `makeTemplate` in `lib/scripts/seedCampaignTemplates.ts` to accept `Omit<TemplateChapter, "id">[]` and add original paraphrased `description` and `sections` (`read-aloud`, `dm-notes`, `handout`) for all 11 chapters of `Vecna: Eve of Ruin` preserving exact `order` (1–11) and `title` — verify: `npx jest tests/unit/lib/scripts/seedCampaignTemplates.test.ts`; tests: TC-2
- [x] 3.2 Upgrade `vecnaEncounters()` in `lib/scripts/seedCampaignTemplates.ts` to use chapter-accurate monsters and add key missing chapter encounters — verify: `npx jest tests/unit/lib/scripts/seedCampaignTemplates.test.ts`; tests: TC-3
- [x] 4.1 Implement `lib/utils/guideBackport.ts` (`normalizeTitle`, `matchChapters`, `buildBackportGuide`, `backportGuideId`) and unit tests in `tests/unit/lib/utils/guideBackport.test.ts` — verify: `npx jest tests/unit/lib/utils/guideBackport.test.ts`; tests: TC-4, TC-5
- [x] 4.2 Add `createCampaignGuideIfAbsent` to `lib/storage/campaignGuideRepo.ts` — verify: integration tests in `tests/integration/scripts/backportChapterGuides.integration.test.ts`; tests: TC-6
- [x] 4.3 Implement `lib/scripts/backportChapterGuides.ts` reusing `lib/scripts/cliCommon.ts` and register `"backport:guides"` in `package.json` — verify: `npx jest --config=jest.integration.config.js tests/integration/scripts/backportChapterGuides.integration.test.ts`; tests: TC-7, TC-8, TC-9
- [x] 4.4 Add operational runbook `docs/chapter-guide-backport.md` covering prerequisites, dry run, backup, apply, verify, rollback, and skip-reason troubleshooting — verify: file exists and matches `#855` runbook steps; tests: N/A (doc)

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [ ] Review all changed files for quality, security (no credential/content leaks, no verbatim copyrighted prose), and adherence to project conventions

## Validation

- [x] Run the repo's local equivalents of its CI checks: lint, typecheck, unit tests, and integration tests. All must pass.
- [ ] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open PR to `main`; body includes `Closes #855`
- [ ] Run PR review checks and resolve all feedback until merged

Blocking: CI failure, security finding, or unresolved review comment -> fix -> validate locally -> push -> re-check.

## Post-Merge

- [ ] Run `/opsx:archive` after merge
