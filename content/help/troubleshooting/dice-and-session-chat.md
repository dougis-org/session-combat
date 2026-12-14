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
    tip: Send to session chat only appears during an active session with chat open. Ask the DM to start one.
  percentile-dice-roll-instantly:
    title: Percentile dice roll instantly
    tip: d% rolls as soon as you press it and ignores the Mod field. Add any modifier yourself.
  only-15-dice-are-drawn:
    title: Only 15 dice are drawn
    tip: Pools above 15 dice show the first 15 plus a +N more label. The total still counts every die.
  dice-animation-does-not-play:
    title: Dice animation does not play
    tip: Without WebGL, or with animation disabled in the dice panel or on Profile, the result appears instantly.
  chat-shows-reconnecting:
    title: Chat shows reconnecting
    tip: Reconnecting means the live stream dropped. Wait for it to recover, or refresh the page if it stays.
  who-sees-a-dice-roll:
    title: Who sees a dice roll
    tip: Rolls shared from the dice button go to the whole group. The dice panel has no visibility control.
---

## Send to session chat does nothing

**Symptom:** you cannot find **Send to session chat** in the dice panel, or a roll you tried to share did not reach chat.

**Cause:** the checkbox only appears during an active session while the campaign chat is open. Outside a session it is hidden. If it is visible but the send fails, the panel shows a failure message instead of **Sent**.

**Fix:**

1. Ask the DM to start the session and open the campaign chat.
2. Tick **Send to session chat** in the dice panel, or turn on **Auto-send rolls to session chat** on **Profile**.
3. Roll again. If the send failed, check your connection and retry.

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

**Cause:** the browser has no WebGL, the 3D engine failed to load, or animation is turned off. **Disable animation** in the dice panel and **Dice Animation** on **Profile** are the same preference. In each case the app falls back to an instant result.

**Fix:**

1. Untick **Disable animation** in the dice panel.
2. Open **Profile** and check **Dice Animation**. **System Default** follows your reduced-motion setting. Choose **Enabled** for the tumble.
3. If it still fails, enable hardware acceleration in your browser.

## Chat shows reconnecting

**Symptom:** the chat panel shows **Reconnecting…** and the message box is disabled.

**Cause:** the live stream to the server dropped, often after a network change or a sleeping device.

**Fix:** wait a few seconds for it to recover. If it stays, refresh the page.

## Who sees a dice roll

**Symptom:** you are not sure whether others saw your roll.

**Cause:** rolls from the dice button are shared with the whole group. The dice panel has no visibility control.

**Fix:** if you want a private result, leave **Send to session chat** off. Use the chat **Message visibility** control for messages, not dice rolls.
