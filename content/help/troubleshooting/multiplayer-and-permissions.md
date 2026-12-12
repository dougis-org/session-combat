---
slug: troubleshooting/multiplayer-and-permissions
title: Troubleshoot multiplayer and permissions
summary: Fix missing party members, a combat page that does not mirror the DM, stuck sessions, and connection problems.
roles: [shared]
kind: troubleshooting
order: 13
keywords: [multiplayer, combat, party, members, session, force end, online, network, permissions]
routes: ["/campaigns", "/campaigns/*", "/campaigns/*/combat", "/invitations"]
related:
  - player/joining-campaigns-and-parties
  - shared/campaign-chat-and-dice
anchors:
  combat-is-per-user:
    title: Combat is per user
    tip: The combat page shows your own combat state. It is not a live mirror of the DM board.
  attach-a-character-to-the-party:
    title: Attach a character to the party
    tip: After accepting an invite, open the Members tab and assign a character before you appear in the party.
  force-end-a-stuck-session:
    title: Force end a stuck session
    tip: If a session will not end, the DM can use Force end (recovery) in the session header.
  you-need-to-be-online:
    title: You need to be online
    tip: Campaigns, chat and sessions need an online connection. Reconnect and refresh if pages stop updating.
---

## Combat is per user

**Symptom:** the DM moved a combatant, but your combat page did not change.

**Cause:** `/campaigns/[id]/combat` shows combat state for you only. It is per user and is not a live broadcast of the DM board.

**Fix:** ask the DM to share the result in chat, or refresh your own combat page.

## Attach a character to the party

**Symptom:** you accepted an invite but your character is not in the party.

**Cause:** accepting an invite adds you to the campaign. It does not add a character.

**Fix:**

1. Open the campaign and go to the **Members** tab.
2. Under **Assign Your Characters to This Party**, pick your characters.
3. If none are listed, create or import one first.

## Force end a stuck session

**Symptom:** a session shows as active and will not end normally.

**Cause:** the session record is stuck, for example after a crash or lost connection.

**Fix:** the DM opens the session header and uses **Force end (recovery)**. Use it only for a stuck session, because it closes the active session immediately.

## You need to be online

**Symptom:** pages stop updating, saves fail, or chat will not send.

**Cause:** multiplayer features need an active online connection. There is no offline mode for campaigns, sessions or chat.

**Fix:** check your network, then refresh. See [Troubleshoot dice and session chat](/help/troubleshooting/dice-and-session-chat#chat-shows-reconnecting) for the chat banner.
