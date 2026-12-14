---
slug: troubleshooting/monsters-and-spells
title: Troubleshoot monsters and spells
summary: Fix read-only Global monsters, rejected JSON imports, boss actions, and Open5e sync access.
roles: [dm, admin]
kind: troubleshooting
order: 14
keywords: [monsters, spells, global, copy, json, import, legendary, lair, open5e, sync, admin]
routes: ["/monsters", "/monsters/import", "/spells", "/spells/import"]
related:
  - dm/monsters-and-encounters
anchors:
  global-monsters-are-read-only:
    title: Global monsters are read only
    tip: Global monsters cannot be edited. Press Copy to add one to your library, then edit your copy.
  json-import-is-rejected:
    title: JSON import is rejected
    tip: Use a file under 5 MB, shaped as a JSON array or an object with a monsters array. Duplicates are skipped.
  legendary-and-lair-actions:
    title: Legendary and Lair actions
    tip: Add Legendary and Lair actions to a monster through its JSON, then import the file.
  open5e-sync-is-admin-only:
    title: Open5e sync is Admin only
    tip: Only Admin accounts can run Sync from open5e. DMs should import JSON or copy Global monsters instead.
---

## Global monsters are read only

**Symptom:** you cannot edit or delete a monster in the Global list.

**Cause:** Global monsters are shared with everyone and only Admins can change them.

**Fix:** press **Copy** on the monster. The copy lands in your own library, where you can edit it freely.

## JSON import is rejected

**Symptom:** **Import Monster(s)** shows an error, or some monsters are missing afterwards.

**Cause and fix:**

- **File too large:** the limit is 5 MB. Split the file.
- **Wrong shape:** the file must be a JSON array of monsters, or an object like `{"monsters": [...]}`.
- **Missing monsters:** duplicates are skipped, and the result lists each skipped name.

## Legendary and Lair actions

**Symptom:** you cannot find a field for Legendary or Lair actions.

**Cause:** these boss actions are authored in JSON rather than in a form.

**Fix:** add `legendaryActions` and `lairActions` to the monster in your JSON file, then import it. They show up in combat on the legendary and lair panels.

## Open5e sync is Admin only

**Symptom:** **Sync from open5e** fails, or the import scope choice is missing.

**Cause:** syncing the Open5e catalog writes to the shared library, so the server requires an Admin account. The Personal or Global scope choice is also shown to Admins only.

**Fix:** ask an Admin to run the sync, or import your own JSON and copy Global monsters. Spells use the same Open5e sync on the spell import page.
