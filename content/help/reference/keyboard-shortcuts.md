---
slug: reference/keyboard-shortcuts
title: Keyboard Shortcuts
summary: Quick reference for combat, chat, dialog and help keyboard shortcuts.
roles: [dm, player, shared]
kind: quick-ref
order: 1
keywords: [keyboard, shortcuts, hotkeys, keys, enter, escape, tab, chat, combat, help]
routes: ["/combat", "/campaigns/*/combat", "/help"]
related:
  - dm/combat-hp-damage-and-concentration
  - dm/combat-setup-and-initiative
  - shared/help-system-overview
anchors:
  combat-shortcuts:
    title: Combat shortcuts
    tip: In the HP amount box, Enter deals damage and Shift+Enter heals, or sets temp HP when the Temp box is ticked. In lists, use the arrow keys, Home and End to move between options.
  global-and-chat-shortcuts:
    title: Global and chat shortcuts
    tip: Press ? to open help when you are not typing. In chat, Enter sends, Shift+Enter adds a new line, and Escape collapses the chat dock. Escape also closes the top dialog.
---

## Combat Shortcuts

These work on the combat screens, mainly in the fields on each combatant card.

| Keys | Where | Action |
| ---- | ----- | ------ |
| <kbd>Enter</kbd> | HP amount box | Apply damage |
| <kbd>Shift</kbd> + <kbd>Enter</kbd> | HP amount box | Heal, or set temp HP when the Temp box is ticked |
| <kbd>Enter</kbd> | Target window damage box | Apply the damage to the target |
| <kbd>Enter</kbd> | Condition name box | Add the condition |
| <kbd>Enter</kbd> | Concentrating on spell box, flat bonus box | Save the value and leave the field |
| <kbd>ArrowDown</kbd> and <kbd>ArrowUp</kbd> | Encounter list on the setup screen | Move to the next or previous encounter |
| <kbd>Home</kbd> and <kbd>End</kbd> | Encounter list on the setup screen | Jump to the first or last encounter |
| <kbd>Escape</kbd> | Set Initiative window | Close the window |
| <kbd>Escape</kbd> | Detail Panel | Close the panel |

See [HP, damage and concentration](/help/dm/combat-hp-damage-and-concentration#hp-shortcuts) for what each HP action does.

## Global and Chat Shortcuts

### Help

| Keys | Action |
| ---- | ------ |
| <kbd>?</kbd> | Open help. It is ignored while you are typing in a field, when another dialog is open, and when Ctrl, Alt or Cmd is held |
| <kbd>Escape</kbd> | Close help |

### Chat

| Keys | Action |
| ---- | ------ |
| <kbd>Enter</kbd> | Send the message |
| <kbd>Shift</kbd> + <kbd>Enter</kbd> | Start a new line |
| <kbd>Escape</kbd> | Collapse the chat dock |
| <kbd>ArrowDown</kbd> and <kbd>ArrowUp</kbd> | Move through the mention list while it is open |
| <kbd>Enter</kbd> or <kbd>Tab</kbd> | Pick the highlighted name in the mention list |
| <kbd>Escape</kbd> | Close the mention list without collapsing the dock |

### Modals

| Keys | Action |
| ---- | ------ |
| <kbd>Escape</kbd> | Close the top dialog. Among dialogs built on the shared modal, only the newest reacts. The Set Initiative window and the Detail Panel handle Escape on their own |
| <kbd>Tab</kbd> | Move to the next control. In a dialog that traps focus, it wraps from the last control to the first |
| <kbd>Shift</kbd> + <kbd>Tab</kbd> | Move to the previous control, wrapping from the first to the last in a focus-trapped dialog |
