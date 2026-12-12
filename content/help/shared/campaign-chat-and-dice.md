---
slug: shared/campaign-chat-and-dice
title: Campaign Chat and Dice
summary: Use campaign chat visibility and whispers, and roll 3D dice from anywhere.
roles: [shared]
kind: reference
order: 2
keywords: [chat, whisper, dm-only, dice, roll, modifier, scene, combat]
routes: ["/campaigns/*", "/campaigns/*/sessions", "/campaigns/*/combat"]
related:
  - player/quickstart
  - player/joining-campaigns-and-parties
  - shared/account-and-preferences
anchors:
  visibility:
    title: Message visibility
    tip: Pick Group for everyone, DM-only for the DM, or Whisper to send to one person chosen in the recipient picker.
  dice-fab:
    title: Dice button
    tip: The dice button rolls d4 to d20 pools with a Mod modifier. Tick Send to session chat to share, which needs an active session.
---

## Campaign chat

Chat lives in a panel on campaign pages.

- **Expand** to full height, or collapse back to the compact view.
- **Pin** it open so it stays visible as you move around.
- **Resize** by dragging the handle.
- Scenes the DM shares can be opened in a fullscreen lightbox.

## Visibility

The **Message visibility** control sits beside the message box.

- **Group**: everyone in the campaign.
- **DM-only**: only the DM.
- **Whisper**: one person. Pick them in the **Whisper recipient** picker. The recipient stays selected until you clear it. Typing `@` in the message box suggests members to mention.

## Dice FAB

The dice button floats at the corner of the screen.

- Add dice from d4 to d20, up to 20 of each die.
- **Mod** adds a flat modifier to the roll.
- **d%** rolls percentile instantly.
- Only 15 dice are drawn on screen, but every die is still counted in the total.
- **Send to session chat** shares the result. It needs an active session, so it has no effect before the DM starts one.

## Combat page

`/campaigns/[id]/combat` shows combat state for you only. It is per-user and is not a live mirror of the DM board.
