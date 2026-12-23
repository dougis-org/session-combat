---
slug: dm/combat-setup-and-initiative
title: Combat Setup and Initiative
summary: Build a combat from your library and Quick Entry, roll or enter initiative, and understand turn order.
roles: [dm]
kind: workflow
order: 7
keywords: [combat, initiative, setup, quick entry, encounter, party, turn order, advantage, lair]
routes: ["/combat", "/campaigns/*/combat"]
related:
  - dm/combat-hp-damage-and-concentration
  - dm/combat-conditions-deathsaves-lair
  - reference/keyboard-shortcuts
  - shared/help-system-overview
anchors:
  quick-entry-merge:
    title: Quick Entry merge
    tip: Quick Entry combatants join the party and encounter you picked when you press Start Combat. Duplicate names are numbered for you, and a party member already added by hand is not added twice.
  standalone-vs-campaign:
    title: Standalone vs campaign combat
    tip: The /combat page lists all your encounters. A campaign combat page lists only encounters linked to that campaign. Pick a party to limit which characters join.
---

## Overview

Combat starts on a setup screen, then switches to the live Initiative Order. This guide covers the setup screen and how initiative decides turn order. HP and damage are in [HP, damage and concentration](/help/dm/combat-hp-damage-and-concentration). Conditions, death saves and lair actions are in [Conditions, death saves and lair](/help/dm/combat-conditions-deathsaves-lair).

## Standalone vs Campaign

There are two entry points, and they differ in which encounters you see.

| Page | Encounters listed | Use it for |
| ---- | ----------------- | ---------- |
| `/combat` | All of your saved encounters | One-off fights outside a campaign |
| `/campaigns/[id]/combat` | Only encounters linked to that campaign | Running a session for one campaign |

If a campaign has no linked encounters, the setup screen says so and links to **Manage Campaign Encounters**. You can still use Quick Entry.

The **From Library** panel has three choices:

1. **Select Encounter (Optional).** Search by name, then pick one. The list works with the <kbd>ArrowUp</kbd>, <kbd>ArrowDown</kbd>, <kbd>Home</kbd> and <kbd>End</kbd> keys. Choose **No encounter** to start without monsters.
2. **Select Party (Optional).** With a party selected, only its current members join. Members who have left the party are skipped. With no party, every character in your library joins. On a campaign combat page, the campaign's party is selected for you when exactly one of your linked parties has characters in your library.
3. **Start Combat.** This needs at least one character in your library. Monsters from the encounter are named with a number, such as Goblin 1 and Goblin 2.

## Quick Entry Merge

Quick Entry adds combatants without saving them to your library. It suits a player character managed elsewhere, or a surprise enemy.

- **+ Add Party Member** and **+ Add Enemy** open the add-combatant window. It has Monsters and Characters tabs for picking from your library, and a Custom tab that asks for a name, Dexterity (1 to 30), HP, and an optional initiative.
- **+ Add Lair** adds a lair slot. See [Conditions, death saves and lair](/help/dm/combat-conditions-deathsaves-lair#lair-and-legendary).
- Quick Entry combatants appear in a list where you can remove any of them before you start.
- When you press the green **Start Combat** button, Quick Entry combatants are merged with the party and encounter you picked in the library panel. You do not have to choose between the two.
- A party character who is already in Quick Entry is not added a second time from the party.
- Adding a second combatant with the same name renumbers the group, so Goblin becomes Goblin 1 and Goblin 2.

If you give Quick Entry an initiative value, that combatant starts with a manual initiative and does not need a roll.

## Rolling Initiative

Each combatant without an initiative shows a Set Initiative control. The Set Initiative window has three modes:

| Mode | What you provide | Result |
| ---- | ---------------- | ------ |
| **Roll d20** | Nothing | The app rolls a d20, then adds the Dexterity modifier and any flat bonus |
| **Enter Dice Roll** | The d20 you rolled, 1 to 20 | The d20 plus the Dexterity modifier and any flat bonus |
| **Enter Total** | The finished initiative, a whole number 0 or higher | The number you typed plus any flat bonus. Dexterity is not added again |

Two settings apply to the roll:

- **Advantage** rolls two d20s and keeps the higher. The card shows the dropped die.
- **Flat bonus** adds a fixed number, positive or negative, to the total. Use the clear button to reset it to 0.

When more than one monster has no initiative, the window also offers **Roll d20 for all N unrolled Monsters**. It rolls every unrolled monster at once, using the Advantage and Flat bonus values currently set. Monsters that are banished are left out.

Press <kbd>Escape</kbd> or click outside the window to close it.

## Turn Order

The order is recomputed whenever an initiative changes. The rules, in order:

1. Combatants with no initiative roll yet come first. Among those, monsters come before players.
2. Among rolled combatants, higher initiative goes first. A lair slot counts as rolled, with a fixed 20.
3. On a tie, the order is Lair, then Player, then Monster.
4. On a further tie, higher Dexterity goes first.
5. On a final tie, names are sorted alphabetically.

A lair slot always has initiative 20, so on a tie at 20 it acts before everyone else.

**Next Turn** skips monsters at 0 HP and any combatant that is removed from play. When the order wraps, the round number increases.

## Adding Combatants Mid-Combat

The buttons at the top of the live screen add combatants during a fight:

- **+ Add Party Member** and **+ Add Enemy** open the same picker used on the setup screen.
- **+ Add Lair** adds a lair slot.

A new combatant is sorted into the order straight away, and the turn pointer stays on whoever is acting now. Names that match an existing combatant are renumbered, so adding a third Goblin renumbers the group to Goblin 1, Goblin 2 and Goblin 3. A combatant added without an initiative appears at the top until you set one.

**Restart Round** moves the turn pointer back to the first combatant without changing the round number or any initiative.
