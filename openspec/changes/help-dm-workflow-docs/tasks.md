# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Apply agent | Reviewer(s): Independent reviewer, human | Required approvals: 0 (ruleset), required CI checks

## Preparation

- [ ] Enter the change's worktree `.worktrees/help-dm-workflow-docs` (create from `origin/main` if missing) and confirm the branch is pushed to remote
- [ ] Confirm Phase 1 (`#897`, `#898`), Phase 2 (`#899`–`#902`), and Phase 5 (`#909`–`#911`) are merged on `main` and `node_modules` is installed (`npm ci` if missing)

## Preflight

- [ ] Verify review tooling is available for pre-commit and PR review; if missing, halt and inform the user

## Execution

One item per task: state how completion is verified and which `tests.md` cases it satisfies. Write the failing test first (`tests/unit/help/dmWorkflowDocs.test.ts`). The test file is parametrized per article so each task's verify command passes once its article exists; cross-article cases (T2 full stepper chain, T5, T9) are added in tasks 6–7. Each article task regenerates `lib/help/topics.ts` (`node scripts/generate-help-topics.js`) so `topics.test.ts` stays green. Every article's frontmatter MUST include `keywords` and headings matching the T9 search terms (e.g. `monster json`, `chapter guide`, `force end`, `invite`).

- [ ] Mark issue `#903` in-progress (apply skill, "Issue lifecycle")
- [ ] 1. Write failing per-article-parametrized `tests/unit/help/dmWorkflowDocs.test.ts` (T1, T3, T8 per article; cross-article T2/T5/T9 deferred to tasks 6–7), then author `content/help/dm/quickstart.md` (`order: 1`, routes `/`, `/campaigns`, DM-clipboard voice) — verify: `npx jest tests/unit/help/contentIntegrity.test.ts tests/unit/help/topics.test.ts tests/unit/help/dmWorkflowDocs.test.ts -t <article slug>`; tests: T1, T3, T8
- [ ] 2. Author `content/help/dm/campaigns-and-parties.md` (`order: 2`, routes `/campaigns`, `/parties`, the campaign catalog copy flow (confirm exact UI label in `app/campaigns/page.tsx` during apply), automatic Main Party, chapters/active chapter, status lifecycle, DM-only DM Notes, `/parties` vs `/campaigns/[id]`) — verify: `npx jest tests/unit/help/contentIntegrity.test.ts tests/unit/help/topics.test.ts tests/unit/help/dmWorkflowDocs.test.ts -t <article slug>`; tests: T1, T3, T6, T8
- [ ] 3. Author `content/help/dm/inviting-players.md` (`order: 3`, route `/campaigns/*`, T3 also asserts `/` and import routes for a DM viewer, username search on Members tab, invite states `Invited`/`Active`/`Declined`/`Removed`, `PartyMembershipPanel`, PCs vs Travelling NPCs and Companions) — verify: `npx jest tests/unit/help/contentIntegrity.test.ts tests/unit/help/topics.test.ts tests/unit/help/dmWorkflowDocs.test.ts -t <article slug>`; tests: T1, T3, T8
- [ ] 4. Author `content/help/dm/monsters-and-encounters.md` (`order: 4`, roles `dm` and `admin`, routes `/monsters`, `/monsters/import`, `/spells/import`, `/encounters`, `/campaigns/*/encounters`, Personal vs Global library Copy-to-customize, custom stat blocks, 5 MB bulk JSON import with template and Legendary/Lair actions, Admin Open5e sync, Standalone vs Campaign-linked Link/Unlink/Delete) — verify: `npx jest tests/unit/help/contentIntegrity.test.ts tests/unit/help/topics.test.ts tests/unit/help/dmWorkflowDocs.test.ts -t <article slug>`; tests: T1, T3, T4, T8
- [ ] 5. Author `content/help/dm/prompts-library-and-guide.md` (`order: 5`, routes `/campaigns/*/prompts`, `/campaigns/*/library`, `/campaigns/*/guide`, DM-only Prompt Builder with party/session/chapter/DM-notes context, Content Library external AI paste workflow, Chapter Guide and `Guide` card shortcut with `Read aloud`/`Handout`/`DM only`, advancing `Current chapter`, one-click `Push to players`) — verify: `npx jest tests/unit/help/contentIntegrity.test.ts tests/unit/help/topics.test.ts tests/unit/help/dmWorkflowDocs.test.ts -t <article slug>`; tests: T1, T3, T6, T8
- [ ] 6. Author `content/help/dm/running-live-sessions.md` (`order: 6`, route `/campaigns/*/sessions`, single header `SessionControl` start/end, active session unlocking `GlobalDiceFab` chat send, `SceneComposer` 5 MB JPEG/PNG/WebP/GIF push, Campaign Chat `Group`/`DM-Only`/persistent `Whisper`, `Force end (recovery)` with `force-end` frontmatter anchor, session logging with auto combat/NPC events and Milestone level-ups) — verify: `npx jest tests/unit/help/contentIntegrity.test.ts tests/unit/help/topics.test.ts tests/unit/help/dmWorkflowDocs.test.ts -t <article slug>`; tests: T1, T2, T3, T5, T6, T8 (T2 full 1..6 stepper chain now satisfiable)
- [ ] 7. Regenerate `lib/help/topics.ts` via `node scripts/generate-help-topics.js` and verify `topics.test.ts`, `contentIntegrity.test.ts`, and `dmWorkflowDocs.test.ts` all pass — verify: `npx jest tests/unit/help/topics.test.ts tests/unit/help/contentIntegrity.test.ts tests/unit/help/dmWorkflowDocs.test.ts`; tests: T5, T7, T8, T9

Reuse existing project code (`scripts/generate-help-topics.js`, `lib/help/*`, `tests/unit/help/contentIntegrity.test.ts`) before writing new logic.

## Pre-Commit Code Review

- [ ] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [ ] Run the repo's local equivalents of its CI checks (`npm run lint`, `npm run typecheck`, `npm run test:unit`, `npm run build`, moving `.antigravitycli` aside with an EXIT trap per `WARNINGS.md`). All must pass before any push.
- [ ] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open PR to `main`; body includes `Closes #903` and `Part of #896`
- [ ] Mark issue `#903` in-review (swap label from in-progress)
- [ ] Run the apply skill's PR triage loop (independent reviewer plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [ ] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code or content; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment -> fix -> validate locally -> push -> re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
