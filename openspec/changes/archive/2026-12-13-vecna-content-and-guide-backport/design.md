## Context

- Relevant architecture / dependencies / interfaces touched:
  - `lib/types.ts`: `TemplateChapter` already extends `CampaignChapter` with `sections?: ChapterSection[]`; `CampaignGuide` and `CampaignGuideChapter` are already defined.
  - `lib/utils/campaignGuide.ts`: `validateChapterSections`, `validateGuideChapters`, `CampaignGuideValidationError`, and `CHAPTER_SECTION_LIMITS` are already implemented.
  - `lib/storage/campaignGuideRepo.ts`: owns `campaignGuides` persistence with unique index on `campaignId` and repo-owned monotonic timestamps.
  - `lib/scripts/cliCommon.ts`: already implemented by `#847` with `UsageError`, `CliIo` (`out`/`err`), `defaultIo`, `redactMongoUri`, `requireMongoEnv`, `applyDnsServers`, `printTarget(io, uri, db)`, and `runMain(main, io)`.
  - `lib/scripts/seedCampaignTemplates.ts` & `lib/data/customMonsters.ts`: seed global campaign templates and global custom monster stat blocks (`cm-*`).
  - `lib/scripts/backfillCampaignEncounters.ts`: existing encounter backfill CLI (`npm run migrate:encounters`).

## Goals / Non-Goals

- Technical goals and non-goals beyond the proposal: see proposal.
- Reuse `lib/scripts/cliCommon.ts` directly (adapting to `CliIo.out`/`err` and `printTarget(io, uri, db)` signatures rather than duplicating).
- Ensure all Vecna chapter guide sections pass `validateChapterSections` and use deterministic section IDs (`veor-ch<n>-s<m>`).

## Decisions

### Decision 1: Enrich `Vecna: Eve of Ruin` in `seedCampaignTemplates.ts` with `TemplateChapter` sections and chapter-accurate encounters

- Chosen: Widen `makeTemplate` in `lib/scripts/seedCampaignTemplates.ts` to accept `Omit<TemplateChapter, "id">[]`. Add a `vecnaChapters()` helper providing original paraphrased `description` and `sections` (`read-aloud`, `dm-notes`, `handout`) for all 11 chapters while preserving exact `order` (1–11) and `title`. Add 6 new `cm-veor-*` monsters to `lib/data/customMonsters.ts` and upgrade `vecnaEncounters()` to pair them with existing Vecna/SRD custom monsters. Add `docs/research/vecna-eve-of-ruin.md`.
- Alternatives considered: Creating a separate gitignored bundle under `content/adventures/vecna-eve-of-ruin/` (would create a duplicate template ID `adv-vecna-eve-of-ruin` disconnected from existing `Vecna: Eve of Ruin` campaigns).
- Proposal element addressed: Vecna base campaign content updates and research documentation.
- Requirements and testability (functional / non-functional), with spec scenario reference:
  - Functional: Every Vecna chapter has non-empty `description` and valid `sections` passing `validateChapterSections`; every encounter uses valid `Monster` stat blocks with unique IDs (`campaign-templates` -> "Vecna: Eve of Ruin seeded template includes chapter guides and chapter-accurate encounters").
  - Non-functional: Original paraphrased content only (public repo safe); deterministic section IDs; chapter `order` + `title` preserved for backport compatibility.

### Decision 2: Pure strict all-or-nothing chapter matcher (`lib/utils/guideBackport.ts`)

- Chosen: Implement `normalizeTitle`, `matchChapters`, `buildBackportGuide`, and `backportGuideId` as pure functions with zero I/O. Key = `(order, normalizeTitle(title))` with strict `===` numeric `order` and NFC + whitespace-collapsed case-sensitive `title`. Any duplicate key, length mismatch, or unmatched chapter rejects the entire campaign with its `SkipReason`.
- Alternatives considered: Partial or case-insensitive fuzzy matching (rejected per `#855` — risks attaching guide sections to the wrong chapter when DMs reorganize or rename chapters).
- Proposal element addressed: Safe chapter-guide backport matching (`#855`).
- Requirements and testability (functional / non-functional), with spec scenario reference:
  - Functional: Unit tests in `tests/unit/lib/utils/guideBackport.test.ts` cover every match table row, empty lists, non-integer `order`, mixed sectioned/unsectioned chapters, and omitted timestamps (`chapter-guide` -> "Strict all-or-nothing chapter matching for guide backport").

### Decision 3: Create-only repo primitive (`createCampaignGuideIfAbsent`)

- Chosen: Add `createCampaignGuideIfAbsent(guide: Omit<CampaignGuide, "createdAt" | "updatedAt">): Promise<boolean>` in `lib/storage/campaignGuideRepo.ts`. Validates via `validateGuideChapters`, strips `_id`/`createdAt`/`updatedAt`, stamps one server-side `now` for both `createdAt` and `updatedAt`, and runs `insertOne`. Maps MongoDB E11000 duplicate-key error to `false`; rethrows other errors.
- Alternatives considered: Reusing `saveCampaignGuide` (rejected — upsert would overwrite a guide created concurrently by a DM).
- Proposal element addressed: Never overwrite existing or concurrently created guides (`#855`).
- Requirements and testability (functional / non-functional), with spec scenario reference:
  - Functional & reliability: Integration tests verify insert returns `true`, duplicate `campaignId` returns `false` without mutating the existing doc, invalid sections reject without writing, and `createdAt === updatedAt` from repo `now` (`chapter-guide` -> "Create-only guide persistence for backport").

### Decision 4: Dry-run-by-default CLI (`lib/scripts/backportChapterGuides.ts`) reusing `cliCommon.ts`

- Chosen: Implement `parseArgs`, `runBackport`, `formatReport`, and `runCli` in `lib/scripts/backportChapterGuides.ts` and register `"backport:guides"` in `package.json`. Uses `cliCommon.ts` (`UsageError`, `requireMongoEnv`, `applyDnsServers`, `printTarget`, `runMain`). Streams candidates via cursor with minimal projection, caches global templates in a `Map`, validates guide sections in both dry-run and apply modes, prints IDs-only reports, and isolates per-campaign write failures. Document operations in `docs/chapter-guide-backport.md`.
- Alternatives considered: Combining encounter backfill and guide backport into a single script (rejected — `migrate:encounters` already exists and `#855` explicitly scopes `backport:guides` to never touch `campaigns` or `encounters`).
- Proposal element addressed: Backfill process for existing campaigns (`#855`).
- Requirements and testability (functional / non-functional), with spec scenario reference:
  - Functional, security & reliability: Integration tests in `tests/integration/scripts/backportChapterGuides.integration.test.ts` cover dry-run, `--apply`, idempotency, `--campaign`, `--json`, `--help`, env guard, concurrent insert race, failure isolation, report hygiene (no names/titles/text/URIs), rollback filter, and `GET /api/campaigns/[id]/guide` readback (`chapter-guide` -> "One-time chapter guide backport CLI").

## Risks / Trade-offs

- See proposal for IP, chapter-drift, concurrency, and wrong-database risks.
- Trade-off: `seedCampaignTemplates.ts` `--force` updates the global template in place, generating new template chapter UUIDs — `backportChapterGuides` intentionally matches by `(order, normalizeTitle(title))`, not chapter UUID, so re-seeding with `--force` does not break backport matching.

## Rollback / Mitigation

- Unedited backported guides have deterministic IDs (`guide-backport-<campaignId>`) and `createdAt === updatedAt`. Rollback removes only unedited backport guides via:
  `db.campaignGuides.deleteMany({ id: /^guide-backport-/, $expr: { $eq: ["$createdAt", "$updatedAt"] } })`
- Edited guides (`updatedAt > createdAt`) are preserved. After rollback, re-running `npm run backport:guides` (dry run) confirms the rolled-back campaigns appear as candidates again.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: Block merge, diagnose root cause, fix, and re-run full lint/typecheck/unit/integration suites.
- If security checks fail: Block merge immediately; never leak connection strings, credentials, or DM guide content in logs/reports/error bodies.
- If required reviews are blocked/stale: Address all review comments before merge; escalate to repo maintainer if blocked > 48h.
- Escalation path and timeout: Repo maintainer (`dougis`) for architectural/policy waivers; never waive failing tests or security checks silently.

## Open Questions

- None.
