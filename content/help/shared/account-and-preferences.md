---
slug: shared/account-and-preferences
title: Account and Preferences
summary: Username and password rules, account recovery, and the settings on your profile page.
roles: [shared]
kind: reference
order: 1
keywords: [account, register, login, username, password, recovery, profile, preferences, dice]
routes: ["/register", "/login", "/forgot-password", "/reset-password", "/profile"]
related:
  - player/quickstart
  - shared/campaign-chat-and-dice
anchors:
  username-rules:
    title: Username and password rules
    tip: Usernames are 4 to 20 characters from letters, numbers, underscore and hyphen. Passwords need 8 characters, upper and lower case, and a number.
  profile-settings:
    title: Profile settings
    tip: Open Profile from the user menu to change dice look and behavior, pin chat by default, auto-scroll combat and show inline help hints.
---

## Username rules

On `/register`, the form checks your username as you type.

- 4 to 20 characters.
- Letters, numbers, underscore and hyphen only (`[a-zA-Z0-9_-]`).
- Reserved words such as `admin`, `root`, `system`, `support` and `moderator` are not allowed.

## Password rules

A live checklist shows which rules you meet. The same checklist appears on `/reset-password`.

- At least 8 characters
- Lowercase letter (a-z)
- Uppercase letter (A-Z)
- Number (0-9)

`/register` also shows a strength meter while you type.

## Recovery

Forgot your password? Open `/forgot-password` from the login page and enter your email address. Follow the reset link you are emailed to `/reset-password` and choose a new password that meets the checklist.

## Profile settings

Open `/profile` from the user menu. Settings are grouped by section.

- **Dice Settings**: Dice Animation, foreground and background colors, Dice Surface, Dice Material, and Auto-send rolls to session chat.
- **Chat Settings**: Pin chat by default.
- **Combat Settings**: Auto-scroll to next combatant.
- **Help & Onboarding**: Show inline help hints.

> [!NOTE]
> Dice Animation is an on switch. Turning it off disables the dice roll animation, which is the inverse of the stored setting.
