# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Doug Hubbard (AI-assisted) | Reviewer(s): Doug Hubbard | Required approvals: 1

## Preparation

- [x] Enter the change's worktree `.worktrees/campaign-chapter-guide` (ensure `npm install` is run so `patch-package` applies) and confirm branch `campaign-chapter-guide` is pushed to remote; bring in `docs/superpowers/specs/2026-11-22-adventure-import-and-chapter-guide-design.md`, `docs/superpowers/plans/2026-11-22-adventure-import-and-chapter-guide.md`, and `docs/superpowers/plans/2026-11-22-adventure-import-handoff.md` from `origin/docs/adventure-import-plan` if not yet on `main`

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

One item per task: state how completion is verified and which `openspec/changes/campaign-chapter-guide/tests.md` cases it satisfies. Write the failing test first (strict BDD/TDD). Read relevant `node_modules/next/dist/docs/` guides before editing route handlers or App Router pages.

- [x] Mark issue `#846` in-progress (apply skill, "Issue lifecycle")
- [x] E1. Add guide types (`CHAPTER_SECTION_KINDS`, `ChapterSectionKind`, `ChapterSection`, `TemplateChapter`, `CampaignGuide`, updating `CampaignTemplate.chapters` only) in `lib/types.ts`, export shared limits and backend validation in `lib/utils/campaignGuide.ts`, create `lib/storage/campaignGuideRepo.ts` (`loadCampaignGuide`, `saveCampaignGuide` via `runStorageOp` with backend validation), add unique `{ campaignId: 1 }` index on `campaignGuides` in `lib/db.ts`, and add `campaignGuides` to `deleteCampaign` cascade in `lib/storage/campaignRepo.ts` — verify: failing tests first, then `npm run test:unit -- tests/unit/utils/campaignGuide tests/unit/lib/storage/campaignRepo` and `npm run test:integration -- tests/integration/campaignGuides` and `npm run typecheck` pass; tests: T1.1, T1.2, T1.3, T1.4, T1.5, T1.6, T1.7
- [x] E2. Split list-all vs get-one in `lib/storage/campaignTemplateRepo.ts` (project `{ "chapters.sections": 0 }` in `loadGlobalCampaignTemplates()`, keep full chapters in `loadGlobalCampaignTemplateById()`) and update `app/api/campaigns/global/[id]/copy/route.ts` to destructure `sections` off copied `CampaignChapter`s and write one `campaignGuides` doc keyed by new chapter UUIDs inside the existing rollback `try` block (skipping when no chapter has non-empty sections) — verify: failing tests first, then `npm run test:unit -- tests/unit/lib/storage/campaignTemplateRepo tests/unit/api/campaigns/global.id.copy.route` and `npm run typecheck` pass; tests: T2.1, T2.2, T2.3, T2.4, T2.5, T2.6, T2.7, T2.8
- [x] E3. Create DM-only `GET /api/campaigns/[id]/guide` (`app/api/campaigns/[id]/guide/route.ts`) using `withAuthAndParams` + `assertCampaignAccess` + `role !== 'dm'` `404 { error: 'Campaign not found' }` with orphan chapter filtering and `{ chapters: [] }` fallback, plus shared integration helper `tests/integration/helpers/campaigns.ts` — verify: failing tests first, then `npm run test:integration -- tests/integration/campaigns/guide` and `npm run typecheck` pass; tests: T3.1, T3.2, T3.3, T3.4, T3.5, T3.6
- [x] E4. Extract `postSceneMessage` from `lib/components/SceneComposer.tsx` into `lib/utils/sceneMessages.ts` and add `whitespace-pre-wrap` to the scene caption `<p>` in `lib/components/SceneFeedItem.tsx` — verify: failing tests first, then `npm run test:unit -- tests/unit/utils/sceneMessages tests/unit/components/SceneFeedItem tests/unit/components/SceneComposer` and `npm run typecheck` pass; tests: T4.1, T4.2, T4.3, T4.4
- [x] E5. Lift `useIsDM` cleanly via `CampaignRoleContext`/`CampaignRoleProvider` in `lib/hooks/useIsDM.ts` (preserving standalone fallback), wrap `app/campaigns/[id]/layout.tsx` and render the DM-only `Guide` tab (`/campaigns/[id]/guide`), and create `app/campaigns/[id]/guide/page.tsx`, `lib/components/ChapterGuide/ChapterGuide.tsx`, and `lib/components/ChapterGuide/GuideSectionBlock.tsx` (all-chapters Option A navigation, Prev/Next + `<select>`, `Make current chapter` PATCH, `read-aloud` + `handout` push state machine `Push to players` -> `Sending…` -> `Sent ✓` cooldown -> `Resend` / `Retry`, `dm-notes` DM-only panel, empty chapter state, and non-DM/`404` redirect to `/campaigns/[id]`) — verify: failing tests first, then `npm run test:unit -- tests/unit/hooks/useIsDM tests/unit/campaignLayoutNav tests/unit/components/CampaignLayout tests/unit/components/ChapterGuide` and `npm run typecheck` and `npm run lint` pass; tests: T5.1, T5.2, T5.3, T5.4, T5.5, T5.6, T5.7, T5.8, T5.9, T5.10, T5.11, T5.12, T5.13, T5.14, T5.15, T5.16

Reuse existing project code before writing new logic.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Run the repo's local equivalents of its CI checks: tests, build, lint/static analysis/type checks, security checks, and coverage requirements, plus `openspec validate campaign-chapter-guide --strict`. Use commands from `README.md`, `CLAUDE.md`, `AGENTS.md`, and CI config. All must pass before any push.
- [x] All tasks above marked complete

## PR and Merge

- [x] Commit, push, open PR to `main`; body includes `Closes #846`, change summary, rationale, by-construction no-leak property, and test evidence (no adventure prose)
- [x] Mark issue `#846` in-review
- [x] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [x] Enable auto-merge (`gh pr merge <PR-URL> --auto --merge`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [x] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [x] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
