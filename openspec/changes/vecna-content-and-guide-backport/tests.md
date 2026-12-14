---
name: tests
description: Tests for Vecna: Eve of Ruin content updates and Chapter Guide backport CLI (#855)
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs.

## Test Cases

- [x] TC-1 (task 2.1, scenario: New Vecna custom monsters conform to global monster invariants): Assert all 6 `cm-veor-*` monsters exist in `CUSTOM_MONSTERS`, have `userId: "GLOBAL"`, `isGlobal: true`, string `senses["passive Perception"]`, and canonical `DamageType` values only.
- [x] TC-2 (task 3.1, scenario: Seeded Vecna template carries valid chapter guides and preserved chapter keys): Assert `Vecna: Eve of Ruin` has all 11 chapters with exact canonical `order` (1–11) and `title`, non-empty `description`, and non-empty `sections` passing `validateChapterSections`.
- [x] TC-3 (task 3.2, scenario: Seeded Vecna template carries valid chapter guides and preserved chapter keys): Assert `Vecna: Eve of Ruin` encounters cover all 11 chapters with chapter-accurate custom monsters and unique monster instance IDs.
- [x] TC-4 (task 4.1, scenario: Exact and whitespace-normalized chapters match; Mismatched, reordered, renamed, case-changed, or duplicate chapters are rejected): Unit tests in `tests/unit/lib/utils/guideBackport.test.ts` for `normalizeTitle` and `matchChapters` covering exact, whitespace/NFC, reordered, renamed, deleted, extra, duplicate-key, case-change, empty lists, and non-integer `order`.
- [x] TC-5 (task 4.1, scenario: Building a backport guide mirrors copy semantics without timestamps): Unit tests for `backportGuideId` and `buildBackportGuide` verifying deterministic ID, campaign chapter ID mapping, template ordering, skipping unsectioned chapters, and absence of `createdAt`/`updatedAt`.
- [x] TC-6 (task 4.2, scenario: Insert when absent and no-op when already present; Invalid guide sections are rejected without writing): Integration tests for `createCampaignGuideIfAbsent` verifying insert returns `true`, duplicate `campaignId` returns `false` without mutating existing doc, invalid sections reject without writing, and `createdAt === updatedAt` from repo `now` ignoring caller timestamps.
- [x] TC-7 (task 4.3, scenario: Dry run writes nothing and apply is idempotent): Integration tests for `backportChapterGuides` verifying dry-run writes nothing, `--apply` creates guides only for exact-match campaigns, second `--apply` is a no-op with `guide-exists`, pre-existing guides and `campaigns` docs are byte-for-byte unchanged, concurrent insert race does not overwrite, and `GET /api/campaigns/[id]/guide` returns backported sections.
- [x] TC-8 (task 4.3, scenario: Env guard, scoping, failure isolation, and report hygiene; No credentials or content leak in CLI output): Integration tests for `parseArgs` and `runCli` verifying missing `MONGODB_URI`/`MONGODB_DB` exits `1` before connecting, `--help` exits `0` without env, `--campaign <id>` scopes to one campaign (unknown exits `1`), `--json` outputs valid JSON, failure isolation continues remaining campaigns and exits `1`, and output contains no names, titles, section text, or credentials.
- [x] TC-9 (task 4.3, scenario: Rollback filter removes only unedited backport guides): Integration test running the runbook rollback filter `{ id: /^guide-backport-/, $expr: { $eq: ["$createdAt", "$updatedAt"] } }` and asserting unedited backport guides are removed while edited guides remain.
