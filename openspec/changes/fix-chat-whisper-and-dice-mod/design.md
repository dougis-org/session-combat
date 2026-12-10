## Context

- `useComposer` (state: text, visibility, mentionQuery), `Composer.tsx` (`ChatComposer`, `MentionDropdown`), `useChatFeed` (SSE dedupe via `seenIds`), `useDockState` (document-level Escape listener), `GlobalDiceFab.tsx`.
- `POST /api/campaigns/[id]/messages` returns the persisted message (201) and emits the same message over SSE.

## Goals / Non-Goals

- Goals: see proposal. Keep hook/component public props backward compatible where possible.
- Non-goals: see proposal.

## Decisions

### Decision 1: Recipient is explicit state, not derived from text

- Chosen: `handleTextChange` never touches `visibility`; only `handleVisibilityChange`, `handleMentionSelect`, and a new `clearRecipient` change it. Alternatives: re-parse `@name` tokens on every keystroke (fragile with spaces/edits). Composer shows a recipient chip (`→ @name`, with a clear button) and, when scope is `direct` with no recipient, a recipient `<select>` picker of active members.
- Proposal element: whisper reset bug.
- Requirements: whisper stays `direct` after space/edits; send is blocked until a recipient is chosen. Spec: campaign-chat-wire "Whisper recipient persists".

### Decision 2: MentionDropdown keyboard navigation

- Chosen: `activeIndex` state in `useComposer`; ArrowDown/ArrowUp move (wrapping), Enter/Tab select the active item instead of sending, Escape closes. Dropdown is `role="listbox"` with `role="option"` and `aria-selected`; the textarea gets `aria-activedescendant`. Enter sends only when the dropdown is closed.
- Spec: "Mention dropdown keyboard navigation".

### Decision 3: Replace pending by POST response id

- Chosen: on 2xx, parse the returned message; swap the `pending-*` item for it (and add its id to `seenIds`) so a later SSE echo is deduped. If the SSE echo arrives first, `onStreamEvent` finds no `seenIds` entry and appends; the POST handler then drops the pending item and does not add the returned message again. Implemented via a `reconcileSent(pendingId, message)` helper that removes the pending item and appends only if the id is not already in the feed.
- Alternative: match by content — rejected (identical consecutive messages).
- On non-2xx or throw: remove the pending item and its `seenIds` entry, keep composer text/visibility, set `sendError`, render an inline error with a Retry button (calls `handleSend` again).
- Spec: "Sent messages render once", "Send failure rolls back".

### Decision 4: Escape scoping via handled-event flag

- Chosen: textarea `onKeyDown` with the dropdown open calls `e.preventDefault()` and closes it. `useDockState` document handler returns early if `e.defaultPrevented`. React's synthetic handler runs before the document listener (React attaches at the root, below `document`), so ordering is deterministic. Alternative: shared popover stack context — rejected as over-engineered for one popover.
- Spec: campaign-chat-dock "Escape closes dropdown only".

### Decision 5: Mod label

- Chosen: visible `<label>` text `Mod` wrapping/adjacent to the input plus `placeholder="+0"`; keep `aria-label="Modifier"` so existing tests keep working.
- Spec: dice FAB covered by test scenarios in tests.md (no durable-capability spec change).

## Risks / Trade-offs

- Risk: Enter/Tab interception when dropdown open changes send behavior; mitigated by only intercepting while results are visible.

## Rollback / Mitigation

- Revert the PR; no data migration or API change.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: fix on the branch; no waivers without human acceptance.
- If security checks fail: fix; never bypass hooks.
- If required reviews are blocked/stale: ping reviewers; resolve every thread.
- Escalation path and timeout: report to the requesting user via `hc send` if stuck.

## Open Questions

- None.
