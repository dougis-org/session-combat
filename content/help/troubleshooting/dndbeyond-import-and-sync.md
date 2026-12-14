---
slug: troubleshooting/dndbeyond-import-and-sync
title: Troubleshoot D&D Beyond import and sync
summary: Fix failed D&D Beyond imports, read normalization warnings, resolve duplicate names, and re-sync safely.
roles: [player, shared]
kind: troubleshooting
order: 11
keywords: [dnd beyond, import, private, warning, duplicate, overwrite, sync, hp]
routes: ["/characters", "/characters/*"]
related:
  - player/characters-and-dndbeyond
anchors:
  private-sheet-fails-to-import:
    title: Private sheet fails to import
    tip: Set the D&D Beyond character privacy to Public, then paste the character URL again.
  normalization-warnings:
    title: Normalization warnings
    tip: Warnings list values that were adjusted to fit this app. Review them and fix anything that looks wrong on the character.
  duplicate-name-conflict:
    title: Duplicate name conflict
    tip: A character with the same name already exists. Choose Abort to keep it, or Overwrite Existing Character to replace it.
  re-sync-resets-hp-and-edits:
    title: Re-sync resets HP and edits
    tip: Sync from D&D Beyond replaces the whole character. Current and temporary HP and local edits are lost.
---

## Private sheet fails to import

**Symptom:** the import fails or returns no character.

**Cause:** D&D Beyond only shares sheets whose privacy is **Public**. A private sheet cannot be read.

**Fix:**

1. On D&D Beyond, set the character privacy to **Public**.
2. Copy the URL, which looks like `https://www.dndbeyond.com/characters/<id>`.
3. On **Characters**, press **Import from D&D Beyond**, paste the URL, and run the import again.

## Normalization warnings

**Symptom:** the import succeeds but lists one or more warning lines.

**Cause:** some D&D Beyond values do not map cleanly onto this app, so they are adjusted during import. Each warning names a value that was changed.

**Fix:** open the character and check the listed fields. Correct them by hand if the adjusted value is wrong.

## Duplicate name conflict

**Symptom:** you see **Character already exists**.

**Cause:** a character with the same name is already on your roster. This is a duplicate, not a failure.

**Fix:** choose **Abort** to keep the existing character, or **Overwrite Existing Character** to replace it with the imported one.

## Re-sync resets HP and edits

**Symptom:** after **Sync from D&D Beyond**, current HP is back to full and your notes are gone.

**Cause:** a re-sync is a full replacement. It does not merge.

> [!WARNING]
> A re-sync resets current and temporary HP, discards local edits to stats, abilities and notes, and removes active conditions.

**Fix:** re-sync between sessions, not during combat. If you want to keep local changes, note them down first and reapply them afterwards.

See [Characters and D&D Beyond](/help/player/characters-and-dndbeyond#dndbeyond-import) for the full walkthrough.
