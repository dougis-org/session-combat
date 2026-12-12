---
slug: troubleshooting/dice-and-session-chat
title: Troubleshoot dice and session chat
summary: Fix dice rolls that do not post, animations that do not play, and chat that keeps reconnecting.
roles: [shared]
kind: troubleshooting
order: 12
keywords: [dice, fab, chat, session, d%, webgl, animation, reconnecting, visibility]
routes: ["/campaigns/*/sessions", "/campaigns/*/combat", "/profile"]
related:
  - shared/campaign-chat-and-dice
  - shared/account-and-preferences
anchors:
  send-to-session-chat-does-nothing:
    title: Send to session chat does nothing
    tip: Send to session chat needs an active session. Ask the DM to start one, then roll again.
  percentile-dice-roll-instantly:
    title: Percentile dice roll instantly
    tip: d% rolls as soon as you press it and ignores the Mod field. Add any modifier yourself.
  only-15-dice-are-drawn:
    title: Only 15 dice are drawn
    tip: Pools above 15 dice show the first 15 plus a +N more label. The total still counts every die.
  dice-animation-does-not-play:
    title: Dice animation does not play
    tip: Without WebGL, or with animation disabled on your profile, the result appears instantly with no tumble.
  chat-shows-reconnecting:
    title: Chat shows reconnecting
    tip: Reconnecting means the live stream dropped. Wait for it to recover, or refresh the page if it stays.
  who-sees-a-dice-roll:
    title: Who sees a dice roll
    tip: Rolls from the dice button post with the pool visibility, which defaults to group.
---

## Send to session chat does nothing

**Symptom:** you tick **Send to session chat** and roll, but nothing appears in chat.

**Cause:** sharing needs an active session. Before the DM starts one, the roll stays on your screen only.

**Fix:** ask the DM to start the session, then roll again.

## Percentile dice roll instantly

**Symptom:** **d%** rolls the moment you press it, and the **Mod** value is ignored.

**Cause:** percentile is a one-press roll. It does not wait for the pool or apply a flat modifier.

**Fix:** add the modifier to the result yourself, or roll a normal pool with **Mod** set.

## Only 15 dice are drawn

**Symptom:** you rolled more than 15 dice but only 15 appear, with a `+{N} more` label.

**Cause:** the tumble draws at most 15 dice to stay readable and fast.

**Fix:** none needed. The remaining dice are rolled and the total is exact. Trust the total, not the picture.

## Dice animation does not play

**Symptom:** the result appears at once with no tumbling dice.

**Cause:** the browser has no WebGL, the 3D engine failed to load, or animation is turned off in your preferences. In each case the app falls back to an instant result.

**Fix:**

1. Open **Profile** and check **Dice Animation**. **System Default** follows your reduced-motion setting.
2. Choose **Enabled** if you want the tumble.
3. If it still fails, enable hardware acceleration in your browser.

## Chat shows reconnecting

**Symptom:** the chat panel shows **Reconnecting…** and the message box is disabled.

**Cause:** the live stream to the server dropped, often after a network change or a sleeping device.

**Fix:** wait a few seconds for it to recover. If it stays, refresh the page.

## Who sees a dice roll

**Symptom:** you are not sure whether others saw your roll.

**Cause:** a roll from the dice button posts with the pool visibility. The default is group, so everyone in the campaign sees it.

**Fix:** switch the visibility to DM-only before rolling if you want only the DM to see it.
