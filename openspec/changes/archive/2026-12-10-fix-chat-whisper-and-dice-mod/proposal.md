## GitHub Issues

- #910 (part of #896)

## Why

- Problem statement: Campaign Chat whispers silently revert to group, sent messages can render twice, Escape in the mention dropdown collapses the whole chat drawer, and the dice FAB modifier input has no visible label.
- Why now / impact: Phase 5 companion UX fixes (#896). Whisper reverting to `group` leaks private messages to the whole group — a privacy bug, not just friction.
- Current vs desired behavior:
  - Whisper: after picking `@user`, typing a space makes `/@(\w*)$/` fail and `useComposer.handleTextChange` resets `visibility` to `group`. Desired: recipient is explicit state (chip/picker) independent of text parsing.
  - Optimistic send: `handleSend` appends a `pending-*` item, then the SSE echo (real id) appends another; the pending item is never reconciled or removed, and POST failure shows nothing. Desired: one rendered message; rollback + inline error + retry on failure.
  - Escape: `useDockState` listens on `document` and collapses the dock on every Escape, including when `MentionDropdown` is open. Desired: Escape closes only the topmost popover.
  - Dice FAB: modifier `<input>` has only an `aria-label`. Desired: visible `Mod` label and `+0` placeholder.
- Constraints, assumptions, edge cases:
  - Message POST response is assumed to return the created message (id) — verify in design.
  - SSE echo may arrive before or after the POST response; reconciliation must handle both.
  - Keyboard nav (ArrowUp/Down, Enter/Tab, Escape) must not break Enter-to-send when the dropdown is closed.

## Scope

### In Scope

- Whisper recipient persistence, visible recipient chip/picker, keyboard navigation in `MentionDropdown`.
- Optimistic message reconciliation with SSE echoes; rollback, inline error and retry on POST failure.
- Escape scoping: dropdown closes before the dock collapses.
- `Mod` label/placeholder on `GlobalDiceFab` modifier input.
- Unit tests for all four fixes.

### Out of Scope (non-goals)

- Changes to the messages API or SSE protocol.
- Dice notation parsing in the modifier field.
- Other #896 phases.

## What Changes

- `lib/components/CampaignChat/useComposer.ts`: explicit recipient state; no reset on text change; pending-message reconciliation, rollback, error state.
- `lib/components/CampaignChat/Composer.tsx`: recipient chip/picker; `MentionDropdown` active-index keyboard navigation and listbox ARIA; inline error + retry.
- `lib/components/CampaignChat/useChatFeed.ts` / `useDockState.ts`: reconcile echoes; Escape handler skips when the event was already handled by a popover.
- `lib/components/GlobalDiceFab.tsx`: visible `Mod` label and `+0` placeholder.

### Capabilities

#### New Capabilities

- None.

#### Modified Capabilities

- `campaign-chat-dock`: Escape scoping requirement.
- `campaign-chat-wire`: whisper recipient persistence, optimistic reconciliation and send-failure requirements.

## Risks

- Risk: Reconciliation drops a legitimate message (e.g. two identical sends). Impact: lost message. Mitigation: match by sender + text + pending status, remove only one pending per echo; prefer POST-response id when available.
- Risk: Escape handling order depends on listener order. Impact: dock still collapses. Mitigation: dropdown handler calls `stopPropagation`/marks the event handled, and dock handler checks `defaultPrevented`; covered by tests.
- Risk: Live specs are malformed (see repo notes) and `openspec validate` may fail on them. Mitigation: write deltas only; use `--skip-specs` on archive if needed.

## Open Questions

- No unresolved ambiguity. The messages POST route returns the persisted message (HTTP 201 with `id`), so a pending item can be replaced by id.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
