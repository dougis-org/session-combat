---
slug: dm/combat-hp-damage-and-concentration
title: HP, Damage and Concentration
summary: Apply damage, healing and temporary HP, resolve typed damage, add damage effects, and track concentration.
roles: [dm]
kind: workflow
order: 8
keywords: [hp, damage, heal, temp hp, resistance, immunity, vulnerability, concentration, con save, undo, rage]
routes: ["/combat", "/campaigns/*/combat"]
related:
  - dm/combat-setup-and-initiative
  - dm/combat-conditions-deathsaves-lair
  - reference/keyboard-shortcuts
  - shared/help-system-overview
anchors:
  hp-shortcuts:
    title: HP shortcuts
    tip: Type an amount, then press Enter to deal damage or Shift+Enter to heal. With the Temp box ticked, Shift+Enter sets temporary HP. Undo HP reverses the last change.
  damage-effects:
    title: Damage effects
    tip: Add Effect applies temporary resistance, immunity or vulnerability such as Rage or Warding Bond. For a custom effect, pick a damage type in the HP dropdown first.
  concentration:
    title: Concentration
    tip: Set a spell in the Detail Panel. Damage while concentrating shows a CON Save DC of 10 or half the damage, whichever is higher. Dropping to 0 HP ends concentration.
---

## Overview

Every combatant card has the same HP controls. This guide covers them, typed damage, temporary damage effects and concentration. For setup and turn order see [Combat setup and initiative](/help/dm/combat-setup-and-initiative). For dying characters see [Conditions, death saves and lair](/help/dm/combat-conditions-deathsaves-lair#death-saves).

## HP Shortcuts

Each card has an amount box, a damage type dropdown and four buttons.

| Control | What it does |
| ------- | ------------ |
| Amount box | A whole number from 1 to 1,000,000 |
| <kbd>Enter</kbd> in the box | Same as **Damage** |
| <kbd>Shift</kbd> + <kbd>Enter</kbd> in the box | Same as **Heal**, or **Set Temp** when the Temp box is ticked |
| **Damage** | Subtracts the amount. Temp HP is used up first, and HP stops at 0 |
| **Heal** | Adds the amount, up to maximum HP. Healing never changes temp HP |
| **Temp** box | Turns the Heal button into **Set Temp** |
| **Undo HP** | Reverses the most recent HP change on that combatant |

Temp HP follows the 5e rule that it does not stack. **Set Temp** keeps the higher of the current value and the new one, so a lower number is ignored.

**Undo HP** remembers the last 10 changes for each combatant. The history is kept in your browser, so it is not shared with another device and is cleared when combat ends.

A character at 0 HP who is healed back to 1 HP or more leaves the dying state. See [Death saves](/help/dm/combat-conditions-deathsaves-lair#death-saves).

## Typed Damage

Choose a damage type in the dropdown before you press **Damage** and the card applies the combatant's defenses. The defenses come from its stat block and from any active damage effects, combined. They are checked in this order:

1. **Immunity.** The damage is 0.
2. **Resistance and vulnerability cancel.** If the combatant has both for that type, the full amount is applied.
3. **Resistance.** The amount is halved and rounded down.
4. **Vulnerability.** The amount is doubled.

Untyped damage skips all of these and always applies in full. Leave the dropdown on **Type** when the damage is untyped, or when you want to ignore defenses on purpose.

The dropdown lists the 13 damage types in four groups: Physical, Elemental, Energy and Planar, and Other.

## Damage Effects

Chips under the health bar show defenses. IMM, RES and VULN chips come from the stat block. A chip with an asterisk is a temporary effect you added, and its small x button removes it.

Press **+ Add effect** to open the panel. Seven presets are built in:

| Preset | Effect |
| ------ | ------ |
| Rage | Resistance to bludgeoning, piercing and slashing |
| Stoneskin | Resistance to bludgeoning, piercing and slashing |
| Protection from Energy | Resistance to one of acid, cold, fire, lightning or thunder, which you choose |
| Fire Shield (Warm) | Resistance to cold |
| Fire Shield (Chill) | Resistance to fire |
| Absorb Elements | Resistance to any one damage type, which you choose |
| Warding Bond | Resistance to every damage type |

A preset marked with an arrow asks you to pick a damage type next, then applies the effect.

For a **Custom** effect, select a damage type in the card's HP dropdown first. The panel then offers resistance, immunity and vulnerability buttons for that type. Without a selected type, the panel only shows a reminder to select one.

Adding effects follows these rules:

- Immunity to a type replaces every other effect for that type.
- Resistance or vulnerability is not added to a type the combatant is already immune to.
- Adding the same kind for the same type again replaces the old one.
- Resistance and vulnerability to one type can coexist. They cancel out when damage is applied.

## Concentration

Concentration is tracked in the Detail Panel. Open it with the information button on the combatant's card.

1. In the **Concentration** section, type the spell name in **Concentrating on spell** and press <kbd>Enter</kbd> or click away. A badge with the spell name appears on the card.
2. When a concentrating combatant takes damage, a **CON Save DC** banner appears on the card. The DC is the higher of 10 and half the damage, rounded down: `max(10, floor(damage / 2))`.
3. Roll the save at the table. Dismiss the banner with its x button, or ignore it until the next hit replaces it.
4. **End Concentration** in the Detail Panel clears the badge and the banner.

The damage used for the DC is the damage that actually reduced the combatant's HP and temp HP. For typed damage it is the amount after resistance or vulnerability, and an immune hit produces no banner. When damage brings the combatant to 0 HP, concentration ends on its own and no DC is shown.

Damage you apply to a target from another combatant's card gets the same concentration and death-save handling. See [Targeting](/help/dm/combat-conditions-deathsaves-lair#targeting).
