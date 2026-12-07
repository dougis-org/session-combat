## GitHub Issues

#847

## Why

- Problem statement: Bringing a new adventure (global campaign template, custom monsters with full stat blocks, encounters, chapter text) requires a hand-written seed script per adventure (`lib/scripts/seedCampaignTemplates.ts`, ~3500 lines). More adventures are coming, with source material in no standard format.
- Why now / impact: #846 (chapter `sections`, `campaignGuideRepo`, copy route split, guide GET) is merged and unblocks this. #855 (backport) depends on the deterministic template chapter ids defined here and shares `lib/scripts/cliCommon.ts`.
- Current vs desired behavior: Today each adventure needs bespoke TypeScript. Desired: author one JSON bundle, validate it, dry-run it, and idempotently upsert it with `npm run import:adventure`.
- Constraints, assumptions, edge cases:
  - Public repo: no adventure prose, credentials or connection strings in git, tests, fixtures, PRs or commit messages; importer output must not echo section `text`.
  - No multi-document transactions, so apply is non-atomic but built from idempotent upserts.
  - `lib/db.ts` defaults to localhost, so the CLI must require `MONGODB_URI`/`MONGODB_DB` explicitly and import `lib/db` dynamically after the check.
  - Seeded templates have random UUID ids; a name collision under a different id must abort before any write.
  - Assumption: `cliCommon.ts` does not exist yet on this branch, so this change creates it with the API specified in #847.

## Scope

### In Scope

- Bundle format (`schemaVersion: 1`) and zod schema reusing `CHAPTER_SECTION_LIMITS`, `CHAPTER_SECTION_KINDS`, `rawMonsterSchema`.
- Pure planner (`lib/adventures/plan.ts`): library ref resolution, deterministic ids, embedded encounter monsters, `validateChapterSections` guard.
- `lib/adventures/apply.ts`: read-only `diffPlan`, idempotent `applyPlan`, collision abort, orphan warnings.
- CLI `lib/scripts/importAdventure.ts` + `npm run import:adventure`; `lib/scripts/cliCommon.ts` + unit tests.
- `.gitignore` rules, `content/adventures/README.md`, synthetic `content/adventures/example-adventure/adventure.json`.
- Unit, integration and one Playwright spec (`tests/e2e/adventure-import-guide.spec.ts`).

### Out of Scope (non-goals)

- UI import, uploads, admin gating; in-app PDF parsing; maps/images.
- Markdown/rich text in sections; per-DM/private import.
- Section editing (#853/#854) and backport into existing campaigns (#855).
- Migrating the ~50 seeded templates; modifying or deleting any existing document; delete-on-reimport.
- Linking encounters to chapters in the data model.
- Task 13: authoring the first real bundle and running `--apply` against shared databases (owner-run, gitignored).

## What Changes

- New `lib/adventures/` (bundle schema, planner, apply/diff), `lib/scripts/importAdventure.ts`, `lib/scripts/cliCommon.ts`.
- `package.json`: `import:adventure` script. `.gitignore`: `content/adventures/*` with example/README exceptions.
- New docs and synthetic example bundle under `content/adventures/`.
- New tests under `tests/unit/lib/adventures/`, `tests/unit/scripts/`, `tests/integration/`, `tests/e2e/`.
- No runtime app/API change; nothing runs in deploy, `seed`, or CI.

### Capabilities

#### New Capabilities

- `adventure-import`: bundle format, validation, planning, diff/apply semantics, CLI behavior, and repo hygiene for importing global adventure templates.

#### Modified Capabilities

- None. Existing `chapter-guide` and `campaign-templates` behavior is consumed unchanged.

## Risks

- Commercial text enters public git history / impact: legal and leak / mitigation: gitignore rules, synthetic example only, PR diff review for stray bundles.
- Imported text readable by any signed-in user via by-id template read / impact: spoiler exposure / mitigation: owner decision (global templates only), spoiler rule in README (teasers in `description`/`location`, plot in `dm-notes`).
- Non-atomic apply / partial writes / mitigation: idempotent upserts, monsters before template, CLI lists written ids, re-run safe.
- Deterministic ids bind identity to `slug`/`key`; positional section ids shift on reorder / mitigation: documented in README; existing campaign guides are snapshots.
- Wrong database targeted / impact: writes to wrong env / mitigation: required explicit env vars, printed redacted target, dry-run default.
- Concurrent creation of `cliCommon.ts` by #855 / impact: merge conflict / mitigation: exact API from #847; whichever lands second adapts.

## Open Questions

- No unresolved ambiguity exists; #847 specifies format, ids, flags, exit codes and test plan. Blocker for apply: no.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
