# Chapter Guide Backport Runbook

Owner runbook for `npm run backport:guides` (`lib/scripts/backportChapterGuides.ts`), which creates missing `campaignGuides` documents for existing template-based campaigns whose chapters still match their global template by `(order, title)`.

> **Public repository hygiene:** Never commit `MONGODB_URI`, `MONGODB_DB`, credentials, campaign names, user data, or database backups. CLI output prints IDs, counts, reason codes, and error messages only.

## 1. Prerequisites

- At least one global `campaignTemplates` document has chapter `sections` populated (e.g., via `npm run seed:force` for updated base templates or `npm run import:adventure -- <bundle> --apply`).
- Chapter Guide read/write support is deployed.
- Export explicit target database variables in your shell (no defaults are used):

```bash
export MONGODB_URI="mongodb+srv://<user>:<password>@<host>/<db>"
export MONGODB_DB="<database-name>"
# Optional if SRV resolution requires custom resolvers:
# export DNS_SERVERS="1.1.1.1,8.8.8.8"
```

## 2. Dry Run (Default)

```bash
npm run backport:guides
# Or scope to a single campaign:
npm run backport:guides -- --campaign <campaignId>
# Or emit machine-readable JSON (ids only; Target is printed to stderr):
npm run backport:guides -- --json > /tmp/backport-dry-run.json
```

Review the `Target:` line, summary counts, and any `FAILED` entries before proceeding. Nothing is written in dry-run mode.

## 3. Export Backup Before Apply

Keep backups outside the repository:

```bash
mongoexport --uri "$MONGODB_URI" --db "$MONGODB_DB" \
  --collection campaignGuides --out /tmp/campaignGuides.backup.json
```

## 4. Apply

```bash
npm run backport:guides -- --apply
```

Save the stdout summary outside the repository. To also backfill any newly added encounters from an updated base template into existing campaigns, run `npm run migrate:encounters` separately.

## 5. Verify

1. Re-run the dry run: `npm run backport:guides` — every previously backported campaign should now report `guide-exists`, with zero new `backport` lines.
2. Sign in as the active DM of a backported campaign and open `/campaigns/<campaignId>/guide` to confirm the chapter sections render and `Push to players` works.

## 6. Rollback (Only If Needed)

Backported guides use deterministic IDs (`guide-backport-<campaignId>`) and repo-owned timestamps where `createdAt === updatedAt` until a DM edits them. Run this in `mongosh` against the same database to remove **only unedited** backport guides (preserving any DM-edited guides):

```js
db.campaignGuides.deleteMany({
  id: /^guide-backport-/,
  $expr: { $eq: ["$createdAt", "$updatedAt"] }
})
```

Then re-run `npm run backport:guides` (dry run) to confirm rolled-back campaigns appear as `backport` candidates again.

## 7. Environment Order

Run against **dev** first, verify, then run against **production**. Run once per environment; re-running later is idempotent and only picks up newly eligible campaigns.

## 8. Skip Reason Troubleshooting

| Reason | Meaning | Owner Action |
|---|---|---|
| `no-template` | Campaign has no `templateId` (with `--campaign`). | None — custom campaign. |
| `template-not-found` | Template was deleted or is user-owned (non-global). | None — only global templates are backported. |
| `template-no-sections` | Global template has no chapter `sections` yet. | Populate template sections first, then re-run. |
| `guide-exists` | Campaign already has a `campaignGuides` doc (or one was created concurrently). | None — existing guides are never overwritten. |
| `count-differs` | Campaign chapter count differs from template (chapters added/removed). | Leave skipped; DM can author via Chapter Guide editor. |
| `no-match` | Chapters were renamed, reordered, or case-changed. | Leave skipped; DM can author via Chapter Guide editor. |
| `duplicate-key` | Template or campaign has duplicate `(order, normalizedTitle)` chapters. | Fix duplicate chapter keys if template-side; otherwise leave skipped. |
| `invalid-sections` | Template sections failed `validateGuideChapters`. | Fix template sections and re-seed/re-import, then re-run. |
| `campaign-not-found` | `--campaign <id>` did not match any campaign document (exits 1). | Verify the campaign ID and target database. |
