---
name: tests
description: Tests for the change
---

# Tests

Strict TDD per task: failing test first, minimal code to pass, refactor. Map each case to a task in `tasks.md` and a scenario in the specs. Fixtures use only the synthetic example bundle.

## Test Cases

- [x] CLI-1 (task 1, scenario: Missing environment): `requireMongoEnv` throws `UsageError` naming every missing/blank var and never prints values
- [x] CLI-2 (task 1, scenario: No leaked secrets or text): `redactMongoUri` returns host(s) only for `mongodb://` and `mongodb+srv://`, strips user/password/query/path
- [x] CLI-3 (task 1, scenario: No leaked secrets or text): `redactMongoUri` returns `"<unparseable uri>"` for garbage
- [x] CLI-4 (task 1, scenario: Invalid DNS servers): `applyDnsServers` calls `dns.setServers` with parsed list; invalid entry throws `UsageError`; unset is a no-op
- [x] CLI-5 (task 1, scenario: No leaked secrets or text): `printTarget` prints `Target: <host>, database <db>` only
- [x] CLI-6 (task 1, scenario: Mid-apply failure): `runMain` maps unexpected throw to message-only output (no stack) and exit 1
- [x] BUN-1 (task 2, scenario: Multiple errors reported together): invalid monster + duplicate key + oversized section all reported with paths
- [x] BUN-2 (task 2, scenario: Section length boundary): text of 5000 passes, 5001 fails; blank text fails; title 201 fails; 61 sections fail
- [x] BUN-3 (task 2, scenario: Slug, key and version rules): `schemaVersion` != 1 rejected
- [x] BUN-4 (task 2, scenario: Slug, key and version rules): bad slug/key, >40 chars, duplicate chapter/monster keys rejected
- [x] BUN-5 (task 2, scenario: Multiple errors reported together): monster `hp > maxHp` errors at `monsters[i].<field>`; missing passive Perception rejected
- [x] BUN-6 (task 2, scenario: Unknown new-monster reference): unknown `new` key errors at `encounters[i].monsters[j]`; count outside 1-50 rejected
- [x] BUN-7 (task 2, scenario: Unreadable, malformed or oversized file): file >5 MB rejected before parse; invalid JSON and unreadable file give one message
- [x] BUN-8 (task 2, scenario: Multiple errors reported together): `notes` limits (100 strings, 500 chars) enforced; bad section kind rejected
- [x] PLN-1 (task 3, scenario: Deterministic ids): example bundle yields template, chapter, section, monster ids per convention; order is 1-based
- [x] PLN-2 (task 3, scenario: Library resolution): SRD preferred over custom of same name (case-insensitive)
- [x] PLN-3 (task 3, scenario: Library resolution): zero matches and true ambiguity produce errors naming ref and candidate ids
- [x] PLN-4 (task 3, scenario: Library resolution): explicit `id` overrides ambiguity
- [x] PLN-5 (task 3, scenario: Deterministic ids): embedded encounter monsters have stripped `userId/isGlobal/source`, `hp = maxHp`, `templateId`, ids `adv-<slug>-e-<encounterKey>-m<seq>` with counts expanded
- [x] PLN-6 (task 3, scenario: Deterministic ids): new monsters are GLOBAL with `source` = adventure name and calculated `experiencePoints`
- [x] PLN-7 (task 3, scenario: Derived sections pass shared validation): `validateChapterSections` accepts derived sections for every plan
- [x] PLN-8 (task 3, scenario: Deterministic ids): planner is deterministic for fixed `now` and performs no I/O
- [x] APL-1 (task 4, scenario: Second apply is a no-op): `diffPlan` ignores `_id/createdAt/updatedAt`; identical docs are `unchanged`
- [x] APL-2 (task 4, scenario: Second apply is a no-op): changed doc reported `update` with field-level diff naming fields only
- [x] APL-3 (task 4, scenario: Second apply is a no-op): `applyPlan` issues no write for unchanged docs; `updatedAt` set only on change
- [x] APL-4 (task 4, scenario: Bystanders untouched): upserts keyed by `{id, userId:"GLOBAL"}` with `$setOnInsert createdAt`; only derived ids touched
- [x] APL-5 (task 4, scenario: Name collision aborts): case-insensitive name collision under another id throws before any write
- [x] APL-6 (task 4, scenario: Orphans warned, not deleted): orphan `cm-<slug>-*` monsters produce warning and no delete
- [x] APL-7 (task 4, scenario: Mid-apply failure): DB error mid-apply reports ids already written; monsters written before template
- [x] APL-8 (task 4, scenario: Read paths): template `chapters`/`encounters` arrays replaced on update
- [x] CLI-7 (task 5, scenario: Validate-only and help need no env): `--help` returns 0 with no env and includes copy-semantics note
- [x] CLI-8 (task 5, scenario: Validate-only and help need no env): `--validate-only` returns 0 with no `MONGODB_*`, never imports `lib/db`, report says refs unresolved
- [x] CLI-9 (task 5, scenario: Usage errors): `--apply` + `--validate-only`, unknown flag, missing path → message + usage, exit 1
- [x] CLI-10 (task 5, scenario: Missing environment): env unset → exit 1 and `getDatabase` never called
- [x] CLI-11 (task 5, scenario: Dry run writes nothing): dry run prints Target first, report, "Nothing written", exit 0, zero writes
- [x] CLI-12 (task 5, scenario: No leaked secrets or text): captured output contains host/db but never credentials, full URI or section text
- [x] CLI-13 (task 5, scenario: Multiple errors reported together): invalid bundle exits 1 listing all `path: message` lines
- [x] CLI-14 (task 5, scenario: Mid-apply failure): apply failure exits 1 and lists written ids
- [x] HYG-1 (task 6, scenario: Gitignore rules): `git check-ignore` ignores `content/adventures/foo/adventure.json`
- [x] HYG-2 (task 6, scenario: Gitignore rules): README and example bundle are not ignored
- [x] HYG-3 (task 6, scenario: Deterministic ids): example bundle has 2 chapters, 1 new monster, 1 library ref, 1 encounter and validates
- [x] INT-1 (task 7, scenario: Dry run writes nothing): dry run against testcontainers Mongo changes no documents
- [x] INT-2 (task 7, scenario: Second apply is a no-op): apply twice; second reports all unchanged with unchanged `createdAt`/`updatedAt`
- [x] INT-3 (task 7, scenario: Bystanders untouched): other templates, monsters, campaigns unchanged after apply
- [x] INT-4 (task 7, scenario: Name collision aborts): seeded template with same name and other id aborts with no writes
- [x] INT-5 (task 7, scenario: Read paths): list read omits `chapters.sections`; by-id read returns them
- [x] INT-6 (task 7, scenario: Copy and guide end to end): copy route creates `campaignGuides`; DM guide GET 200 with sections; player 404; campaign GET has no `sections`
- [x] E2E-1 (task 8, scenario: Copy and guide end to end): after `runCli --apply` of the synthetic bundle, copying and opening the Guide as DM shows read-aloud, dm-notes, handout text and "DM only" marker; campaign page shows no section text; derived ids cleaned up
