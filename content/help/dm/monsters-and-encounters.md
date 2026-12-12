---
slug: dm/monsters-and-encounters
title: Monsters and Encounters
summary: Build the monster library, import monster JSON and link encounters to campaigns.
roles: [dm, admin]
kind: workflow
order: 4
keywords: [monsters, monster json, import, encounters, stat blocks, legendary actions, lair actions, open5e, global library]
routes: ["/monsters", "/monsters/import", "/spells/import", "/encounters", "/campaigns/*/encounters"]
related:
  - dm/inviting-players
  - dm/prompts-library-and-guide
  - dm/running-live-sessions
anchors:
  monster-json:
    title: Monster JSON import
    tip: Bulk import accepts a JSON file up to 5 MB. Download the template first and keep its field names.
---

## Personal and Global libraries

- **Personal** holds your own monsters.
- **Global** holds the shared library. You cannot edit a global monster; press **Copy** to customize it into your Personal library.

## Custom stat blocks

Create a monster from the library page. Fill in abilities, actions, and any Legendary or Lair actions.

## Monster JSON import

1. Open **Import** on the monsters page.
2. Download the template and fill it in.
3. Upload the file. The limit is 5 MB.
4. Review the result. Rows that fail validation are listed with the reason.

Legendary and Lair actions import with the monster.

## Spell import

Open `/spells/import` for the same flow with spells.

## Admin sync

Admins can sync the Global library from Open5e. DMs only read it.

## Encounters

An encounter is **Standalone** or **Campaign-linked**.

- Standalone encounters live on the Encounters page.
- On a campaign's Encounters page, **Link** attaches a standalone encounter, **Unlink** detaches it without deleting it, and **Delete** removes it.
