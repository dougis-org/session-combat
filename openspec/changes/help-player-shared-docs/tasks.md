# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: Stage 2 apply agent (`apply-906`) | Reviewer(s): Independent reviewer sub-agent + repo human/automated reviewers | Required approvals: Zero unresolved review threads and all required CI checks passing

## Preparation

- [x] Enter the change's worktree `.worktrees/help-player-shared-docs` (create from `origin/main` if missing) and confirm the branch is pushed to remote

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

One item per task: state how completion is verified and which `openspec/changes/help-player-shared-docs/tests.md` cases it satisfies. Write the failing test first.

- [x] Mark `#906` in-progress (apply skill, "Issue lifecycle")
- [x] T1. Write failing unit tests in `tests/unit/help/playerSharedDocs.test.ts` asserting presence, frontmatter contracts, Phase 5 UX accuracy, contextual route resolution, workflow stepper chaining, anchor tip bounds, and sanitized HTML rendering for all six Player and Shared articles — verify: `npm run test:unit -- tests/unit/help/playerSharedDocs.test.ts` fails before articles exist (red phase); tests: `TC-01`, `TC-02`, `TC-03`, `TC-04`, `TC-05`, `TC-06`, `TC-07`, `TC-08`, `TC-09`, `TC-12`
- [x] T2. Author `content/help/player/quickstart.md` (`slug: player/quickstart`, `roles: [player]`, `kind: workflow`, `order: 1`, `routes: ["/campaigns"]`, anchor `join-and-play`) covering the 5-step Join & Play checklist in `docs/design-system/README.md` brand voice — verify: `TC-01` passes in `tests/unit/help/playerSharedDocs.test.ts`; tests: `TC-01`, `TC-08`, `TC-11`, `TC-12`
- [x] T3. Author `content/help/player/characters-and-dndbeyond.md` (`slug: player/characters-and-dndbeyond`, `roles: [player]`, `kind: workflow`, `order: 2`, `routes: ["/characters", "/characters/*"]`, anchors `dndbeyond-import`, `resync-overwrite`) covering manual creation, D&D Beyond Import, and `/characters/[id]` Re-Sync full-overwrite warning — verify: `TC-02` passes in `tests/unit/help/playerSharedDocs.test.ts`; tests: `TC-02`, `TC-08`, `TC-11`, `TC-12`
- [x] T4. Author `content/help/player/joining-campaigns-and-parties.md` (`slug: player/joining-campaigns-and-parties`, `roles: [player]`, `kind: workflow`, `order: 3`, `routes: ["/invitations", "/campaigns", "/campaigns/*", "/campaigns/*/sessions"]`, anchor `assign-party`) reflecting `#911` post-accept `"Open Campaign" (rendered with a trailing arrow glyph; assert the label text only)` link, `PartyMembershipPanel` heading and `/characters` link, `PlayerCampaignCard` links, and Session Journal recaps — verify: `TC-03` and `TC-09` pass in `tests/unit/help/playerSharedDocs.test.ts`; tests: `TC-03`, `TC-08`, `TC-09`, `TC-11`, `TC-12`
- [x] T5. Author `content/help/shared/account-and-preferences.md` (`slug: shared/account-and-preferences`, `roles: [shared]`, `kind: reference`, `order: 1`, `routes: ["/register", "/login", "/forgot-password", "/reset-password", "/profile"]`, anchors `username-rules`, `profile-settings`) reflecting `#911` inline username/password rules, recovery, and `/profile` settings — verify: `TC-04` passes in `tests/unit/help/playerSharedDocs.test.ts`; tests: `TC-04`, `TC-08`, `TC-11`, `TC-12`
- [x] T6. Author `content/help/shared/campaign-chat-and-dice.md` (`slug: shared/campaign-chat-and-dice`, `roles: [shared]`, `kind: reference`, `order: 2`, `routes: ["/campaigns/*", "/campaigns/*/sessions", "/campaigns/*/combat"]`, anchors `visibility`, `dice-fab`) reflecting `#910` Whisper picker and `GlobalDiceFab` `Mod` label, 15-die visual cap, active-session chat toggle, scene lightbox, and `/campaigns/[id]/combat` per-user boundary — verify: `TC-05` passes in `tests/unit/help/playerSharedDocs.test.ts`; tests: `TC-05`, `TC-08`, `TC-11`, `TC-12`
- [x] T7. Author `content/help/shared/spell-reference.md` (`slug: shared/spell-reference`, `roles: [shared]`, `kind: reference`, `order: 3`, `routes: ["/spells"]`, anchor `spell-filters`) reflecting `#909` `/spells` `NavBar` link, name/school/Concentration (`C`) filters, and standalone reference boundaries — verify: `TC-06` and `TC-07` pass in `tests/unit/help/playerSharedDocs.test.ts`; tests: `TC-06`, `TC-07`, `TC-08`, `TC-11`, `TC-12`
- [x] T8. Regenerate `lib/help/topics.ts` by running `node scripts/generate-help-topics.js` and confirm zero drift and zero integrity violations — verify: `npm run test:unit -- tests/unit/help/contentIntegrity.test.ts tests/unit/help/topics.test.ts tests/unit/help/playerSharedDocs.test.ts` passes with zero failures; tests: `TC-10`, `TC-11`, `TC-12`; before enabling auto-merge, merge latest main and re-run `contentIntegrity.test.ts`, renumbering `order` on any `player:`/`shared:` collision; TC-07 is verified here (all six articles present)

Reuse existing project code (`lib/help/registry.ts`, `lib/help/routeContext.ts`, `lib/help/navigation.ts`, `lib/help/render.ts`, `scripts/generate-help-topics.js`) before writing new logic.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Run the repo's local equivalents of its CI checks: tests, build, lint/static analysis/type checks, security checks, and coverage requirements. Use commands from `README.md`, `AGENTS.md`, `WARNINGS.md`, and CI config. All must pass before any push.
- [x] All tasks above marked complete

## PR and Merge

- [ ] Commit, push, open PR to `main`; body includes `Closes #906`
- [ ] Mark `#906` in-review
- [ ] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [ ] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [ ] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment -> fix -> validate locally -> push -> re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
