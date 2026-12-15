## GitHub Issues

#959

## Why

- **Problem statement:** When a DM copies a global campaign template, the new campaign starts with `status: 'planning'` and a populated chapter list (often 10–15+ chapters). Opening the campaign editor expands the Chapters accordion by default, pushing the `Status` `<select>` dropdown and the `Save Campaign` button off the bottom of the screen. Making a campaign active requires scrolling past all chapters, opening a dropdown, and clicking Save.
- **Why now / impact:** Activating a copied or planned campaign is one of the first actions a DM takes before running a session. Putting an immediately toggleable status selector at the top of the editor and auto-saving edits removes both scrolling and explicit Save friction.
- **Current vs desired behavior:**
  - **Current:** `CampaignEditor` renders a `<select data-testid="status-select">` below the Chapters accordion (which defaults to expanded whenever chapters exist). Both Create and Edit modes require clicking `Save Campaign`, after which `app/campaigns/page.tsx` calls `loadAll()` and closes the editor.
  - **Desired:**
    - The status control is a 4-state segmented pill button group (`Planning`, `Active`, `On Hold`, `Completed`) placed directly below the Name / Module inputs and above the Chapters accordion, styled with the existing `statusBadgeClass` / `statusLabel` mapping.
    - In **Edit mode** (`isNew === false`), there is no `Save Campaign` or `Cancel` button. Changes auto-save via `PATCH /api/campaigns/[id]` (immediately for discrete controls like status pills and chapter actions; debounced with flush-on-blur and flush-on-Done for text inputs), with a live save-status indicator (`Saving…` / `Saved` / error) and a `Done` button to close the editor. Successful auto-saves update the campaign list in place without closing the editor.
    - In **Create mode** (`isNew === true`), the editor keeps explicit `Create Campaign` / `Cancel` buttons (`POST /api/campaigns`) since the campaign does not exist in storage yet, while sharing the same top-placed status pill selector.
- **Constraints, assumptions, edge cases:**
  - No API or storage schema changes are needed; `PATCH /api/campaigns/[id]` already accepts partial or full campaign payloads and returns the updated campaign.
  - If the DM clears `Campaign Name` to blank in Edit mode, auto-save must not send an invalid `PATCH`; it must show the inline validation error (`Campaign name is required`) and resume saving once the name is non-empty.
  - Rapid sequential edits (e.g., clicking a status pill then immediately typing in Notes or clicking another pill) must not drop edits or let stale responses overwrite newer state.
  - Clicking `Done` while a debounced text edit is pending must flush the pending save before closing (or keep the editor open if validation fails).
  - Existing unit tests in `tests/unit/components/CampaignEditor.test.tsx` and `tests/unit/components/CampaignsPage.test.tsx` expect `data-testid="status-select"` and explicit Save clicks in Edit mode and will need updating.

## Scope

### In Scope

- Replace the `<select>` status dropdown in `app/campaigns/CampaignEditor.tsx` with a 4-state toggleable pill selector (`Planning`, `Active`, `On Hold`, `Completed`) reusing `statusLabel` and `statusBadgeClass` from `lib/components/CampaignCardHeader.tsx`.
- Move the status selector to the top of `CampaignEditor`, directly below the `Campaign Name` / `Module / Adventure` row and above the Chapters accordion.
- Implement auto-save in Edit mode (`isNew === false`):
  - Immediate save for discrete actions (status change, add chapter, remove chapter, reorder chapters, set/clear active chapter).
  - Debounced save (~500ms) + flush on blur + flush on `Done` for text fields (`Campaign Name`, `Module / Adventure`, chapter titles, `DM Notes`).
  - Serialized / latest-wins request handling so rapid edits cannot race or drop updates.
  - Live save-status indicator (`Saving…`, `Saved`, or error message with retry) and a `Done` button in place of `Save Campaign` / `Cancel`.
- Update `app/campaigns/page.tsx` so Edit-mode saves update the campaign in local state in place without closing `CampaignEditor` or triggering a full `loadAll()`.
- Keep Create mode (`isNew === true`) on explicit `Create Campaign` / `Cancel` (`POST /api/campaigns`) with the new status pill selector.
- Update and add unit/component tests for the new status selector, placement, and Edit-mode auto-save behavior.

### Out of Scope (non-goals)

- Adding a link/modal to edit chapter guide sections from `CampaignEditor` (tracked separately in #975).
- Changing the Chapters accordion default expanded/collapsed state.
- Changing backend API endpoints, campaign status enum values, or MongoDB schema.
- Adding undo/revert history for auto-saved edits.
- Changing `EditorShell` behavior for other editors (monsters, encounters, characters, etc.).

## What Changes

- `app/campaigns/CampaignEditor.tsx`: Move status selector above the Chapters accordion, replace `<select>` with a 4-state pill button group (`role="group"` + `aria-pressed`), and split footer/persistence behavior between Create mode (explicit `Create Campaign` / `Cancel`) and Edit mode (auto-save with debounce/flush, save-status indicator, and `Done` button).
- `app/campaigns/page.tsx`: Separate Edit-mode `PATCH` handler (updates campaign list in place, keeps editor open, returns/throws error for inline display) from Create-mode `POST` handler (creates campaign, refreshes list, closes editor).
- `tests/unit/components/CampaignEditor.test.tsx` and `tests/unit/components/CampaignsPage.test.tsx`: Update existing status/save tests and add coverage for pill selection, immediate vs. debounced auto-save, flush on blur/`Done`, validation guard, and error handling.

### Capabilities

- **New Capabilities:** none
- **Modified Capabilities:**
  - `campaign-model`: Replaces the campaign form status dropdown requirement with the top-placed toggleable status pill selector and specifies Edit-mode auto-save behavior (while preserving Create-mode explicit submit).

## Risks

- **Risk:** Race conditions or out-of-order `PATCH` responses during rapid edits (e.g., clicking status pills quickly or editing notes while a save is in flight) could revert UI state or lose the last keystroke.
  - **Impact:** Stale status or lost edits.
  - **Mitigation:** Maintain a single in-flight save queue (at most one active `PATCH`, plus one queued latest snapshot) and never overwrite local editor input state from a `PATCH` response; only update the parent list state from the latest completed response.
- **Risk:** Closing the editor via `Done` (or unmounting) while a debounced text edit is pending could silently discard the edit.
  - **Impact:** Unexpected data loss for the DM.
  - **Mitigation:** `Done` cancels any pending debounce timer and awaits flushing the latest valid snapshot before invoking `onClose`/`onCancel`.
- **Risk:** Network or server error during auto-save could go unnoticed without an explicit Save click.
  - **Impact:** DM believes changes are saved when they are not.
  - **Mitigation:** Display an explicit inline error state (`Failed to save` with a `Retry` button) in the editor header whenever a `PATCH` fails.

## Open Questions

No unresolved ambiguity exists; all layout, control style, and Create-vs-Edit auto-save decisions were confirmed during exploration.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
