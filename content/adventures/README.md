# Adventure bundles

Owner-run importer for adventure content. **Never commit a real bundle**:
everything under `content/adventures/` is gitignored except this README and
`example-adventure/` (synthetic placeholder text only).

## Bundle format (`adventure.json`, `schemaVersion: 1`, max 5 MB)

- `slug`, `name`, `moduleName`, optional `description`, optional `notes` (ignored; max 100 strings of 500 chars).
- `chapters[]`: `key`, `title`, optional `description` / `levelRange` / `location`, `sections[]` of `{kind: read-aloud | dm-notes | handout, title?, text}` (text 1-5000 chars, title max 200, max 60 sections).
- `monsters[]`: a `key` plus the same fields as the monster upload format; `senses` must include `passive Perception`.
- `encounters[]`: `key`, `name`, `description`, `monsters[]` entries of `{new: "<monster key>", count}` or `{library: "<name>", id?, count}` (count 1-50).
- Slugs and keys: lowercase letters, digits, single hyphens, max 40 chars; chapter and monster keys unique.

Library names resolve case-insensitively; the SRD monster wins over a custom (`cm-`) one. Use `id` to disambiguate.

## Checklist

1. Copy `example-adventure/` to `content/adventures/<your-slug>/` and edit.
2. `npm run import:adventure -- content/adventures/<your-slug> --validate-only`
3. Dry run (default): `MONGODB_URI=... MONGODB_DB=... npm run import:adventure -- content/adventures/<your-slug>`
4. Review the report, then add `--apply`.

`MONGODB_URI` and `MONGODB_DB` are required (no defaults). Output shows the host and database name only.

## Ids and re-imports

Ids are derived: template `adv-<slug>`, chapters `adv-<slug>-<key>`, sections `<chapterId>-s<n>`, monsters `cm-<slug>-<key>`, encounter monsters `adv-<slug>-e-<encounterKey>-m<n>`, encounters `adv-<slug>-e-<encounterKey>`. Re-running is idempotent; unchanged documents are not written.

Caveats: renaming a chapter `key` creates a new chapter id; reordering sections renumbers their ids. Campaigns already copied from the template are never updated (copy semantics). Monsters removed from the bundle are reported as orphans and left in place.

## Rollback

No delete command ships. Delete only documents that carry the bundle's ownership marker and the global owner, never by id prefix alone: `{ userId: "GLOBAL", importedFrom: "<slug>" }` on both `campaignTemplates` and `monsterTemplates`. Then verify with a dry run that reports `create`.

Ownership: imported documents are tagged with the bundle slug. The importer refuses (before any write) to touch a monster or template id that is already stored by another bundle or by something else.

## Visibility

Section text (read-aloud, DM notes, handouts) is stored on the GLOBAL template, which any signed-in user can read through the template API. Only the copy a user makes into a campaign is DM-only (via the per-campaign guide). Do not import anything that must stay hidden from other users.
