## GitHub Issues

#855

## Why

- Problem statement: The seeded `Vecna: Eve of Ruin` base campaign template in `lib/scripts/seedCampaignTemplates.ts` currently has bare chapter headings (no `description` and no chapter guide `sections`), uses several generic stand-in monsters in `vecnaEncounters()`, and lacks a `docs/research/vecna-eve-of-ruin.md` entry. Additionally, existing campaigns copied from a global template before chapter guides existed (or before the template gained `sections`) have no `campaignGuides` document, and there is no safe CLI to backport guides into existing campaigns (`#855`).
- Why now / impact: Populating `Vecna: Eve of Ruin` with original paraphrased DM prep guides, chapter descriptions, and chapter-accurate encounters makes both newly copied campaigns and existing Vecna campaigns immediately usable with the Chapter Guide UI and combat tracker.
- Current vs desired behavior:
  - Current: `Vecna: Eve of Ruin` chapters have only `title`, `order`, `levelRange`, and `location`; `makeTemplate` only types `Omit<CampaignChapter, "id">[]`; no `backport:guides` CLI or `createCampaignGuideIfAbsent` repo function exists.
  - Desired: `Vecna: Eve of Ruin` ships with original paraphrased chapter descriptions, structured `sections` (`read-aloud`, `dm-notes`, `handout`) for all 11 chapters, chapter-accurate custom monsters and encounters, and `docs/research/vecna-eve-of-ruin.md`. Existing template-based campaigns can safely receive missing chapter guides via `npm run backport:guides` (`#855`) and missing encounters via existing `npm run migrate:encounters`.
- Constraints, assumptions, edge cases:
  - Public repository: all committed chapter descriptions, `read-aloud` prompts, `dm-notes`, and `handout` cues MUST be original paraphrased summaries — zero verbatim copyrighted adventure prose or boxed text.
  - Chapter `order` (1–11) and `title` on `Vecna: Eve of Ruin` MUST remain unchanged so existing copied Vecna campaigns match cleanly under `#855`'s strict `(order, normalizeTitle(title))` matcher.
  - `lib/scripts/cliCommon.ts` already exists from `#847` (`CliIo` uses `out`/`err`, `printTarget(io, uri, db)`, `runMain(main, io)` returning `Promise<number>`). The backport CLI MUST reuse `cliCommon.ts` directly without duplicating it.
  - Backport CLI is dry-run by default, requires explicit `MONGODB_URI` and `MONGODB_DB`, never overwrites existing guides, never mutates `campaigns` or `campaignTemplates`, and prints IDs only (no names, titles, text, or URIs).

## Scope

### In Scope

- Research doc `docs/research/vecna-eve-of-ruin.md` matching the format of the other 49 files in `docs/research/`.
- New Vecna: Eve of Ruin custom monsters in `lib/data/customMonsters.ts` (`cm-veor-*`) for chapter-accurate encounters (Lost Sorrowsworn, Star Angler, Warforged Blade Scout, Eye Monger, Rerak False Lich, Spyder-Fiend).
- Updates to `lib/scripts/seedCampaignTemplates.ts`:
  - Widen `makeTemplate` to accept `Omit<TemplateChapter, "id">[]` so seeded templates can include `sections`.
  - Add original paraphrased `description` and `sections` (`read-aloud`, `dm-notes`, `handout`) to all 11 chapters of `Vecna: Eve of Ruin` while keeping `order` and `title` intact.
  - Upgrade `vecnaEncounters()` to use chapter-accurate monsters and add key missing chapter encounters (e.g. Neverdeath/Evernight, Web's Edge, Strahd at Death House, Rerak at Tomb of Wayward Souls).
- Implement `#855` Chapter Guide backport:
  - Pure chapter-matching and guide-building module `lib/utils/guideBackport.ts`.
  - Create-only storage function `createCampaignGuideIfAbsent` in `lib/storage/campaignGuideRepo.ts`.
  - Dry-run-by-default CLI `lib/scripts/backportChapterGuides.ts` and `"backport:guides"` script in `package.json`.
  - Operational runbook `docs/chapter-guide-backport.md`.
- Unit and integration tests covering the new monsters, Vecna template sections/encounters, pure backport helpers, `createCampaignGuideIfAbsent`, and `backportChapterGuides` CLI.

### Out of Scope (non-goals)

- Partial backports, fuzzy/case-insensitive chapter matching, or modifying `campaigns` / `campaignTemplates` / `notes` during guide backport.
- Committing any verbatim WotC book prose or gitignored `content/adventures/` bundles.
- Overwriting or merging into existing `campaignGuides` documents.
- Stage 2 allow-copy gating (`NM-00`), UI/API triggers, `--rollback` flag, or deploy-time scheduling.

## What Changes

### Capabilities

- **Modified Capabilities:**
  - `chapter-guide`: Add `createCampaignGuideIfAbsent` create-only persistence and the dry-run-by-default `npm run backport:guides` CLI for safely backporting template chapter guides into existing campaigns (`#855`).
  - `campaign-templates`: Support `TemplateChapter` `sections` in `seedCampaignTemplates.ts` and populate `Vecna: Eve of Ruin` with original paraphrased chapter descriptions, chapter guide sections, and chapter-accurate custom monsters/encounters.

## Risks

- Copyright / IP exposure in public repo: Mitigated by authoring strictly original paraphrased DM prep notes, scene cues, and handouts (no verbatim sourcebook text).
- Breaking existing Vecna campaigns' chapter matching: Mitigated by preserving exact `order` (1–11) and `title` strings on all 11 Vecna chapters.
- Concurrent DM edits during guide backport: Mitigated by `createCampaignGuideIfAbsent` using `insertOne` with unique `campaignId` index (E11000 => `false`, never overwrites).
- Wrong database target when running CLI: Mitigated by `requireMongoEnv` (no defaults) and printing redacted `Target:` before any work.

## Open Questions

- None — all design decisions were confirmed by the user (seeded base template with original paraphrased content, expanded Vecna monsters/encounters, `docs/research/vecna-eve-of-ruin.md`, and `#855` `npm run backport:guides` alongside existing `npm run migrate:encounters`).

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
