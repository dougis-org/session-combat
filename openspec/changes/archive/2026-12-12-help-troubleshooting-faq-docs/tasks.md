# Tasks

Process details (worktree, issue lifecycle, review, PR triage loop, archive) are defined in `skills/openspec-apply-change` and `skills/openspec-archive-change`. Follow them; do not restate them here.

Ownership: Implementer: apply agent | Reviewer(s): pr-review-toolkit:review-pr, human | Required approvals: 0 (ruleset), required CI & quality gates

## Preparation

- [x] Enter the change's worktree `.worktrees/help-troubleshooting-faq-docs` (create from `origin/main` if missing) and confirm the branch is pushed to remote
- [x] Confirm `lib/help/schema.ts`, `lib/help/registry.ts`, `lib/help/routeContext.ts`, `scripts/generate-help-topics.js`, and `tests/unit/help/contentIntegrity.test.ts` exist on `main` (and run `npm ci` if `node_modules` is missing)

## Preflight

- [x] Verify `pr-review-toolkit:review-pr` is available; if not, halt, tell the user the plugin is required with install guidance, and wait for confirmation

## Execution

One item per task: state how completion is verified and which `tests.md` cases it satisfies. Write the failing test first.

- [x] Mark issue `#907` in-progress (apply skill, "Issue lifecycle")
- [x] 1. Write failing tests T1–T2 in `tests/unit/help/troubleshootingDocs.test.ts`, cross-check live D&D Beyond import/re-sync copy in `app/characters/` and `lib/`, then author `content/help/troubleshooting/dndbeyond-import-and-sync.md` (`order: 1`, `roles: [player, shared]`, `routes: ["/characters", "/characters/*"]`) — verify: `npx jest tests/unit/help/troubleshootingDocs.test.ts tests/unit/help/contentIntegrity.test.ts`; tests: T1, T2, T9, T10
- [x] 2. Write failing tests T3–T4 in `tests/unit/help/troubleshootingDocs.test.ts`, cross-check live `GlobalDiceFab`, `CampaignChat`, SSE, and `/profile` copy, then author `content/help/troubleshooting/dice-and-session-chat.md` (`order: 2`, `roles: [shared]`, `routes: ["/campaigns/*", "/campaigns/*/sessions", "/campaigns/*/combat", "/profile"]`) — verify: `npx jest tests/unit/help/troubleshootingDocs.test.ts tests/unit/help/contentIntegrity.test.ts`; tests: T3, T4, T9, T10
- [x] 3. Write failing tests T5–T6 in `tests/unit/help/troubleshootingDocs.test.ts`, cross-check live `PartyMembershipPanel`, `SessionControl`, and `/campaigns/[id]/combat` behavior, then author `content/help/troubleshooting/multiplayer-and-permissions.md` (`order: 3`, `roles: [shared]`, `routes: ["/campaigns", "/campaigns/*", "/campaigns/*/combat", "/campaigns/*/sessions", "/invitations"]`) — verify: `npx jest tests/unit/help/troubleshootingDocs.test.ts tests/unit/help/contentIntegrity.test.ts`; tests: T5, T6, T9, T10
- [x] 4. Write failing tests T7–T8 in `tests/unit/help/troubleshootingDocs.test.ts`, cross-check live `ImportMonstersModal`, Global monster copy-first, Legendary/Lair JSON schema, and Admin Open5e sync copy, then author `content/help/troubleshooting/monsters-and-spells.md` (`order: 4`, `roles: [dm, shared]`, `routes: ["/monsters", "/monsters/import", "/spells", "/spells/import"]`) — verify: `npx jest tests/unit/help/troubleshootingDocs.test.ts tests/unit/help/contentIntegrity.test.ts`; tests: T7, T8, T9, T10
- [x] 5. (Commit tasks 1–5 together, or run the generator after each article task, so the `topics.test.ts` drift check never fails on an intermediate commit.) Regenerate `lib/help/topics.ts` with `node scripts/generate-help-topics.js`, re-run it to confirm idempotency (checksum of `lib/help/topics.ts` is unchanged between the first and second run), and verify `HELP_TOPIC_IDS` and `HELP_TIPS` match disk — verify: `npx jest tests/unit/help/topics.test.ts`; tests: T11, T13
- [x] 6. Complete `tests/unit/help/troubleshootingDocs.test.ts` (including brand-voice, schema limits, and sanitized HTML assertions) and run the full help unit test suite — verify: `npx jest tests/unit/help/`; tests: T1–T12

Reuse existing project code before writing new logic.

Apply-time deviations (to keep existing `dmWorkflowDocs`/`playerSharedDocs` route ranking green): troubleshooting `order` is 11-14 (not 1-4); `monsters-and-spells` roles are `[dm, admin]` (not `[dm, shared]`); `dice-and-session-chat` omits `/campaigns/*` and `multiplayer-and-permissions` omits `/campaigns/*/sessions` so both fit the three-article contextual cap.

## Pre-Commit Code Review

- [x] Before every commit, run the `openspec-review-code` sub-agent and silently apply all clearly-correct findings, then re-run tests (first review covers the branch; later ones only changes since the last reviewed commit)

## Validation

- [x] Run the repo's local equivalents of its CI checks (`npm run lint`, `npm run typecheck`, `npm run test:unit`, `npm run build` — moving `.antigravitycli` aside with an EXIT trap per `WARNINGS.md`). All must pass before any push.
- [x] All tasks above marked complete

## PR and Merge

- [x] Commit, push, open PR to `main`; body includes `Closes #907` and `Part of #896`
- [x] Mark issue `#907` in-review (swap label from `in-progress`)
- [x] Run the apply skill's PR triage loop (review-pr sub-agent plus `gh pr checks --required --watch --fail-fast`; at most two fix iterations, then escalate)
- [x] Enable auto-merge (`gh pr merge <PR-URL> --auto --squash`, never `--admin`) only after the triage loop is clean, then watch until `MERGED`
- [x] Apply is complete only when the PR is merged with every required CI check and quality gate passing. Fix failures in code; never waive, lower, skip, or disable a check.

Blocking: CI failure, security finding, or unresolved review comment → fix → validate locally → push → re-check.

## Post-Merge

- [ ] Run `/opsx:archive` (spec sync, single-commit archive via doc-branch PR with auto-merge, worktree removal, branch prune)
