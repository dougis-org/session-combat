---
slug: dm/combat-conditions-deathsaves-lair
title: Conditions, Death Saves and Lair Actions
summary: Track conditions and their durations, target other combatants, run death saves, and use lair and legendary actions.
roles: [dm]
kind: workflow
order: 9
keywords: [conditions, duration, banished, targeting, death saves, dying, lair actions, legendary actions, end combat, restart round]
routes: ["/combat", "/campaigns/*/combat"]
related:
  - dm/combat-setup-and-initiative
  - dm/combat-hp-damage-and-concentration
  - reference/keyboard-shortcuts
  - shared/help-system-overview
anchors:
  condition-expiry:
    title: Condition expiry
    tip: A condition with a duration loses one round each time the turn order wraps to the top. At 0 it is removed and an alert lists it. A condition with no duration stays until you remove it.
  death-saves:
    title: Death saves
    tip: A player at 0 HP starts dying. Roll death save applies a natural 20, a natural 1, or a normal result. Three successes stabilize and three failures kill. Damage equal to max HP is instant death.
  lair-and-legendary:
    title: Lair and legendary actions
    tip: A lair slot acts at initiative 20 and offers Use, charges and Skip. A legendary pool is spent in the Detail Panel and refills automatically at the start of that creature's own turn.
---

## Overview

This guide covers the tactical tools on the live combat screen. For setup and turn order see [Combat setup and initiative](/help/dm/combat-setup-and-initiative). For HP and damage see [HP, damage and concentration](/help/dm/combat-hp-damage-and-concentration).

## Condition Expiry

Press **Add Condition** on a card to open the condition window.

- Pick a condition from the catalog, or choose **Custom** and type a name of up to 100 characters. If the catalog cannot load, only custom entry is offered.
- **Duration in rounds** is optional. Enter a whole number from 1 to 10,000.
- Catalog conditions show their description in the window.

Durations count down by round, not by turn:

1. A duration drops by 1 each time the turn order wraps from the last combatant back to the first. At that moment the round number goes up.
2. A condition whose duration reaches 0 is removed.
3. An alert lists every condition that expired, with the combatant name.
4. A condition with no duration never counts down. Use **Remove** on the condition to clear it.

**Restart Round** only moves the turn pointer to the first combatant. It does not count as a wrap, so durations are not reduced.

### Banished

Some catalog conditions, such as Banished, mark a combatant as removed from play. While one is active the combatant:

- is greyed out on its card,
- is skipped by **Next Turn**,
- cannot be picked as a target, and its existing target chips are hidden,
- is left out of **Roll d20 for all unrolled Monsters**.

Removing the condition, or letting it expire, brings the combatant back into the order.

## Targeting

Press **Add Target(s)** on a card to choose who that combatant is acting on. The panel has an Enemies column and a Party column. You cannot target yourself, a lair slot, or a banished combatant.

Selected targets appear as chips next to **Targets:**. Hover over a chip for a summary. Click a chip to open the target window, which has three buttons:

| Button | What it does |
| ------ | ------------ |
| **Apply Damage** | Takes an amount and an optional damage type. Press <kbd>Enter</kbd> or **Apply** |
| **Add Condition** | Opens the same condition window used on the card |
| **Cancel** | Closes the window |

Damage applied this way uses the same rules as the HP controls on the target's own card. Resistance, immunity, concentration and death saves all apply, and the change can be reversed with that target's **Undo HP**.

## Death Saves

Only player combatants make death saves. A monster at 0 HP is simply defeated and is skipped in the turn order.

When a player drops to 0 HP, a **Death Saves** tracker appears on the card with three success slots and three failure slots. The card is marked Dying.

**Roll death save** rolls a d20 and applies the result:

| Roll | Result |
| ---- | ------ |
| Natural 20 | The character revives at 1 HP and the tracker clears |
| 10 to 19 | One success |
| 2 to 9 | One failure |
| Natural 1 | Two failures |

Three successes mark the character Stable. Three failures mark the character Dead. You can also click any slot to set it by hand, which is how you record rolls made at the table.

Damage taken while at 0 HP adds one failure. If the damage is equal to or greater than the character's maximum HP, the character dies at once. A Stable character who takes damage becomes Dying again. A mitigated hit, such as one blocked by immunity, adds nothing.

The damage box has no critical hit option. For a melee critical hit on a downed character, apply the damage and then click a second failure slot yourself.

Healing a character to 1 HP or more clears the tracker.

## Lair and Legendary

### Lair Actions

A lair slot is a pseudo-combatant with fixed initiative 20. Add one with **+ Add Lair**, give it a name, and optionally copy the lair actions from a monster already in the fight. On a tie at 20, the lair acts before every player and monster.

On its turn the slot shows each lair action with a description and these controls:

- **Use** spends one charge. It is disabled when the action has no charges left.
- The minus and plus buttons adjust the remaining charges. They appear only for actions that have a limited number of uses.
- **Restore All** refills every limited action.
- **Skip** ends the lair turn without using anything.

When it is not the slot's turn it shows as a compact entry with its initiative and a **Remove** button.

### Legendary Actions

Creatures with legendary actions show a lightning badge on their card with the number of actions left. Click it to open the Detail Panel at the Legendary Actions section.

- **Use** on an action spends its cost from the pool and is disabled when too few actions remain.
- **Restore All** refills the pool.
- The **Pool** minus and plus buttons change the pool size for this fight.
- The pool refills automatically when the turn reaches that creature, so you do not need to restore it by hand.

## Ending Combat

**End Combat** asks you to confirm, then closes the fight and clears the Undo HP history.

The app also prompts you when a side is finished. An **End combat?** dialog appears with one of two messages:

- **All monsters are defeated** when every monster is at 0 HP. This wins if both messages would apply.
- **All players are down** when every player is marked Dead. A player who is Dying or Stable still counts as in play.

Choose **Yes** to end combat or **No** to keep going. After **No** the prompt stays quiet until the condition stops being true and later becomes true again. Lair slots count for neither side, and a fight with no monsters or no players never prompts.
