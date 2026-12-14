---
slug: player/characters-and-dndbeyond
title: Characters and D&D Beyond
summary: Build a character by hand, import one from D&D Beyond, and re-sync it safely.
roles: [player]
kind: workflow
order: 2
keywords: [character, dnd beyond, import, sync, multiclass, stats, skills]
routes: ["/characters", "/characters/*"]
related:
  - player/quickstart
  - player/joining-campaigns-and-parties
anchors:
  dndbeyond-import:
    title: Import from D&D Beyond
    tip: Set the D&D Beyond sheet to Public, paste its URL into Import from D&D Beyond, and review any warnings after import.
  resync-overwrite:
    title: Re-sync overwrites the character
    tip: Sync from D&D Beyond fully replaces the character. Current and temporary HP, local edits and active conditions are lost.
---

## Create a character by hand

1. Open **Characters** and press **Add New Character**.
2. Fill in the name, race and type. Add one row per class under **Classes (Multiclass)**, each with its own level.
3. Enter ability scores, skills, defenses and actions.
4. Write senses on one line in the `sense range` format, for example `darkvision 60 ft.`.
5. Save. The character appears on your roster.

## DNDBeyond import

Use this when your sheet already lives on D&D Beyond.

1. On D&D Beyond, set the character privacy to **Public**. Private sheets cannot be read.
2. On **Characters**, press **Import from D&D Beyond**.
3. Paste the URL into **Publicly Available Character URL**. It looks like `https://www.dndbeyond.com/characters/<id>`.
4. Press **Import from D&D Beyond** again to run it.
5. Read any normalization warnings. They list values that were adjusted to fit this app.

If a character with the same name already exists, you see **Character already exists**. Choose **Abort** to keep the existing one, or **Overwrite Existing Character** to replace it.

## Resync overwrite

Open a character at `/characters/[id]` and press **Sync from D&D Beyond** to pull the latest sheet.

> [!WARNING]
> Full Replacement. Current HP and temporary HP are reset, local edits to stats, abilities and notes are lost, and active conditions or damage effects are removed.

Sync between sessions, not in the middle of combat.

## Next step

Once your character is ready, accept your invite and join a party. See [Joining campaigns and parties](/help/player/joining-campaigns-and-parties#assign-party).
