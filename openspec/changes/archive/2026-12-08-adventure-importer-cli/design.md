## Context

- Consumes #846 artifacts on `main`: `CHAPTER_SECTION_KINDS`, `CHAPTER_SECTION_LIMITS`, `validateChapterSections` (`lib/utils/campaignGuide.ts`), `TemplateChapter`/`ChapterSection` (`lib/types.ts`), `rawMonsterSchema` (`lib/validation/monsterUploadSchema.ts`), `loadGlobalMonsterTemplates`, `toEncounterMonster` shape (`lib/data/customMonsters.ts`), the copy route and guide GET.
- Collections written: `monsterTemplates`, `campaignTemplates` (GLOBAL). `campaignGuides` is never written.
- Shares `lib/scripts/cliCommon.ts` with #855.

## Goals / Non-Goals

- Goals: planner is pure (no I/O, no clock); all DB access isolated in apply and CLI; every message is secret-free. Non-goals: see proposal.

## Decisions

### Decision 1: Zod bundle schema in `lib/adventures/bundle.ts`

- Chosen: one zod schema collecting all issues with `path: message` formatting; section limits imported from `CHAPTER_SECTION_LIMITS`; monster `key` split off, remainder parsed with `rawMonsterSchema`; 5 MB size check before `JSON.parse`. Alternative (hand-rolled validation) rejected: duplicates limits.
- Proposal element: bundle format, validation.
- Requirements/testability: all errors reported at once; boundary 5000/5001 passes/fails. Spec: "Bundle validation" scenarios.

### Decision 2: Pure planner with injected `now`

- Chosen: `planAdventure(bundle, libraryMonsters, now) -> AdventurePlan`. Library refs: case-insensitive exact name, SRD preferred, explicit `id` overrides, zero/ambiguous = error naming ref and candidate ids. Ids: `adv-<slug>`, `adv-<slug>-<key>`, `<chapterId>-s<n>`, `cm-<slug>-<key>`, `adv-<slug>-e-<encounterKey>-m<seq>`. Encounter monsters embed full stat blocks (strip `userId/isGlobal/source`, `hp = maxHp`, `templateId`). Runs `validateChapterSections` as a final guard.
- Proposal element: planner, deterministic ids.
- Requirements/testability: unit-testable without DB; Spec: "Planning" scenarios.

### Decision 3: `diffPlan` read-only and `applyPlan` idempotent upsert

- Chosen: compare ignoring `_id/createdAt/updatedAt`; upsert by `{id, userId:"GLOBAL"}` with `$set` + `$setOnInsert{createdAt}`; skip unchanged docs entirely; `updatedAt` only on change. Monsters first, then template. Name collision (case-insensitive, different id) aborts before any write. Orphan monsters (`cm-<slug>-*` not in bundle) reported as warnings, never deleted. Alternative (transactions) rejected: not available/needed.
- Proposal element: apply, no collateral writes, non-atomic.
- Requirements/testability: integration against testcontainers Mongo; second apply issues zero writes. Spec: "Apply" scenarios.

### Decision 4: CLI ordering and `cliCommon.ts`

- Chosen: `runCli(argv, env, io)` order: parse args -> `--help`/`--validate-only` short-circuit (no env) -> `requireMongoEnv` -> `applyDnsServers` -> `printTarget` -> dynamic `import("../db")` -> plan/report/apply. `cliCommon.ts` exports the exact API listed in #847 with its own unit tests. Alternative (rely on `lib/db` defaults) rejected: risks writing to localhost/wrong DB.
- Proposal element: CLI safety, shared plumbing.
- Requirements/testability: injected env/io; assert `getDatabase` never called when env unset; output scanned for URI, credentials, section text. Spec: "CLI" scenarios.

### Decision 5: Repo hygiene and fixtures

- Chosen: gitignore `content/adventures/*` with README and `example-adventure/**` exceptions; synthetic example bundle (2 chapters, 1 new monster, 1 library ref, 1 encounter) is the only fixture. E2E calls `runCli` programmatically in setup; one Playwright spec, never port 3000.
- Proposal element: repo hygiene, tests.
- Requirements/testability: Spec: "Repository hygiene" scenarios.

## Risks / Trade-offs

- See proposal. Additionally: report output of diffs must print field names only, not values, to avoid leaking text.

## Rollback / Mitigation

- Code-only change; revert the PR. Imported data: delete derived ids (`adv-<slug>`, `cm-<slug>-*`) per README; no delete command ships. Verify with a dry run reporting `create`.

## Operational Blocking Policy

- CI (typecheck, lint, unit, integration, e2e, `ci-gate`, Codacy) failures block merge; fix, never bypass or admin-merge.
- Security findings (Verity, Codacy) are fixed, not waived without explicit human acceptance.
- Stale/blocked reviews: ping the owner; after 2 business days escalate to the repo owner. Squash-merge only.

## Open Questions

- None.
