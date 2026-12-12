---
name: tests
description: Tests for the help-dm-workflow-docs change
---

# Tests

Strict TDD per task: failing test first, minimal content/regeneration to pass, refactor. Map each case to a task in `tasks.md` and a scenario in `specs/help-dm-workflow-docs/spec.md`.

## Test Cases

- [ ] T1 (tasks 1–6, scenario: All six DM workflow articles load with valid metadata): `getAllArticles()` returns `dm/quickstart`, `dm/campaigns-and-parties`, `dm/inviting-players`, `dm/monsters-and-encounters`, `dm/prompts-library-and-guide`, and `dm/running-live-sessions`, each with `kind: "workflow"`, `roles` containing `"dm"`, and non-empty rendered `html`
- [ ] T2 (tasks 1–6, scenario: DM workflow stepper links articles in order 1 through 6): `getWorkflowNeighbors()` chains the six `dm/*` articles in `order` 1..6 (`dm/quickstart` has no `prev` and `next: dm/campaigns-and-parties`; `dm/running-live-sessions` has `prev: dm/prompts-library-and-guide` and no `next`)
- [ ] T3 (tasks 1–6, scenario: DM routes resolve to the expected primary workflow guide): `resolveContextualHelp(pathname, { isDM: true, isAdmin: false })` maps `/campaigns` -> `dm/quickstart` (with `dm/campaigns-and-parties` in `secondary`), `/parties` -> `dm/campaigns-and-parties`, `/campaigns/c1` -> `dm/inviting-players`, `/monsters` & `/encounters` & `/campaigns/c1/encounters` -> `dm/monsters-and-encounters`, `/campaigns/c1/prompts` & `/campaigns/c1/library` & `/campaigns/c1/guide` -> `dm/prompts-library-and-guide`, and `/campaigns/c1/sessions` -> `dm/running-live-sessions`
- [ ] T4 (task 4, scenario: Admin import routes resolve for admins): `resolveContextualHelp(pathname, { isDM: false, isAdmin: true })` resolves `/monsters/import` and `/spells/import` to `dm/monsters-and-encounters` as `primary`
- [ ] T5 (tasks 6–7, scenario: Force-end anchor tip is exported in topics): `HELP_TIPS["dm/running-live-sessions"].anchors["force-end"]` exists with a non-empty `title` and `tip` <= 260 characters explaining stuck-session recovery
- [ ] T6 (tasks 2, 5, 6, scenario: DM guides reflect fixed Phase 5 behaviors): rendered/source bodies of `dm/campaigns-and-parties`, `dm/prompts-library-and-guide`, and `dm/running-live-sessions` document DM-only DM Notes, DM-only `Prompts` tab, `Guide` card shortcut, single header `SessionControl`, `Force end (recovery)`, and persistent `Whisper` recipient selection
- [ ] T7 (task 7, scenario: Generated topics match articles on disk): `tests/unit/help/topics.test.ts` passes with `findTopicDrift(HELP_TOPIC_IDS, onDisk)` returning `{ missing: [], extra: [] }` and `HELP_TIPS` matching frontmatter on disk
- [ ] T8 (tasks 1–7, scenario: Integrity suite passes with zero violations): `tests/unit/help/contentIntegrity.test.ts` passes against real `content/help/` with zero frontmatter, related, internal link, route, voice, or uniqueness violations
- [ ] T9 (task 7, scenario: DM guides are discoverable via help search): `createHelpSearch(getSearchIndex())` queried with `"dm"` role for `quickstart`, `invite`, `monster json`, `chapter guide`, and `force end` returns the matching `dm/*` guide slug
