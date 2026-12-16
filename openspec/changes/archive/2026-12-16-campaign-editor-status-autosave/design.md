## Context

- Relevant architecture / dependencies / interfaces touched:
  - `app/campaigns/CampaignEditor.tsx`: owns form state for creating and editing campaigns (`name`, `moduleName`, `status`, `notes`, `chapters`, `currentChapterId`). Currently wraps all modes in `EditorShell` (`lib/components/ui.tsx`) and only calls `onSave` when the user clicks `Save Campaign`.
  - `app/campaigns/page.tsx`: renders `CampaignEditor` when `editingCampaign` is non-null, passing `onSave={saveCampaign}`, `onCancel={cancelEdit}`, and `isNew={isAdding}`. Currently `saveCampaign` calls `loadAll()` and closes the editor (`setEditingCampaign(null)`) for both `POST` and `PATCH`.
  - `lib/components/CampaignCardHeader.tsx`: exports `statusLabel` and `statusBadgeClass` for `CAMPAIGN_STATUSES` (`lib/types.ts`).
  - `app/api/campaigns/[id]/route.ts`: existing `PATCH` endpoint that validates and persists campaign fields and returns the updated `Campaign` JSON (no changes needed).

## Goals / Non-Goals

- Technical goals and non-goals beyond the proposal:
  - Keep `EditorShell` (`lib/components/ui.tsx`) unchanged so other editors are unaffected.
  - Reuse `CAMPAIGN_STATUSES`, `statusLabel`, and `statusBadgeClass` as the single source of truth for status labels and colours.
  - Ensure `CampaignEditor` auto-save is deterministic and easy to unit-test with Jest fake timers and RTL `userEvent`.
  - Non-goal: see proposal.

## Decisions

### Decision 1: Toggleable status pill selector placed above Chapters

- **Chosen:** Render a `role="group"` (`aria-label="Campaign status"`) of 4 `<button type="button">` pills iterating over `CAMPAIGN_STATUSES` (`planning`, `active`, `on-hold`, `completed`), placed directly below the `Campaign Name` / `Module / Adventure` grid and above the Chapters accordion. Each button sets `aria-pressed={status === option}` and `data-testid={`status-option-${option}`}`. The active pill uses `statusBadgeClass(option)` with white text; inactive pills use `bg-gray-900 border border-gray-700 text-gray-300 hover:bg-gray-700`.
- **Alternatives considered:**
  - Inline inside the Chapters accordion header bar: rejected because the accordion header is a `<button>` and placing interactive status controls inside or next to it couples campaign status to chapter expansion and wraps awkwardly on narrow viewports.
  - Native `<input type="radio">` group: heavier styling for identical semantics; `role="group"` + `aria-pressed` matches the codebase's established pattern (`lib/components/help/HelpLanding.tsx`).
- **Proposal element addressed:** Status selector replacement and placement at the top of `CampaignEditor`.
- **Requirements and testability:** Functional: all 4 statuses selectable with one click, visually reflecting active selection, positioned before the Chapters accordion in DOM order. Non-functional: accessible `aria-pressed` state and keyboard-focusable buttons. Spec reference: `campaign-model` — *Campaign form — status selector*.

### Decision 2: Edit-mode auto-save coordinator and shell split

- **Chosen:**
  - **Shell split:** When `isNew === true`, keep `EditorShell` with `Create Campaign` and `Cancel`. When `isNew === false`, render the matching card container (`bg-gray-800 rounded-lg p-6 mb-6 border-2 border-blue-500`) with a header containing the `Edit Campaign` heading, a compact live save-status indicator (`role="status"` showing `Saving…` / `Saved` / error + `Retry` button), and a `Done` button.
  - **Save coordinator (Edit mode only):**
    - A pure helper builds the validated payload snapshot (`name.trim()`, `moduleName.trim()`, `status`, `notes`, `chapters`, sanitized `currentChapterId`).
    - If `name.trim()` is empty, auto-save is skipped and `validationError` is set to `'Campaign name is required'` (no `PATCH` sent).
    - **Discrete actions** (status pill click, add/remove/reorder chapter, set/clear active chapter) cancel any pending debounce timer and call `enqueueSave(snapshot)` immediately.
    - **Text inputs** (`name`, `moduleName`, chapter titles, `notes`) schedule `enqueueSave(snapshot)` via a `500ms` debounce timer, and flush immediately on `onBlur` if dirty.
    - **Serialized latest-wins queue:** `enqueueSave` stores the latest snapshot in a ref (`pendingRef`). If no request is in flight, it runs `onSave(snapshot)` in a loop until `pendingRef` is drained. This guarantees at most one concurrent `PATCH`, preserves the newest state if edits occur mid-request, and never drops the final keystroke.
    - **Done button:** cancels any pending debounce timer; if dirty and invalid, keeps the editor open showing `validationError`; if dirty and valid, awaits flushing the queue before calling `onCancel()` (close); if an error occurs during flush, keeps the editor open and surfaces the error.
    - **Unmounting:** clears any active debounce timer to prevent state updates after unmount.
- **Alternatives considered:**
  - Debouncing all fields uniformly (including status clicks): adds unnecessary 500ms lag when clicking `Active`.
  - Firing parallel `PATCH` requests with `AbortController`: requires changing `onSave` prop signature to accept `AbortSignal` and can still leave server writes racing if aborted after reaching MongoDB. Serialized latest-wins queue is simpler, race-free, and keeps `onSave: (campaign: Campaign) => Promise<void> | void` clean.
- **Proposal element addressed:** Edit-mode auto-save on change, removal of Save/Cancel in Edit mode, Create-mode preservation.
- **Requirements and testability:** Functional: discrete edits trigger immediate `onSave`; text edits debounce and flush on blur/`Done`; invalid empty name blocks `onSave`; failed saves display error and `Retry`. Non-functional: serialized queue prevents out-of-order overwrites; no timer leaks on unmount. Spec reference: `campaign-model` — *Campaign edit form — auto-save*.

### Decision 3: In-place campaign list update in `app/campaigns/page.tsx`

- **Chosen:** In `app/campaigns/page.tsx`, update `saveCampaign`:
  - When `isAdding === true`: keep `POST /api/campaigns`, `await loadAll()`, `setIsAdding(false)`, `setEditingCampaign(null)`.
  - When `isAdding === false`: `PATCH /api/campaigns/${campaign.id}`, read the returned `Campaign` JSON, and update `campaigns` state in place (`setCampaigns(prev => prev.map(c => c.id === updated.id ? { ...c, ...updated } : c))`) while keeping `editingCampaign` open. On non-OK response or network error, throw the error so `CampaignEditor` displays its inline error + `Retry` control.
- **Alternatives considered:**
  - Calling `loadAll()` on every auto-save: causes extra network requests (parties, templates, sessions, characters) and UI flicker on every keystroke/status click.
- **Proposal element addressed:** Live dashboard/list updates without closing the editor on auto-save.
- **Requirements and testability:** Functional: toggling status to `active` in Edit mode immediately moves the campaign into the `Active Campaigns` section while keeping the editor open; failed `PATCH` leaves the editor open with an error message. Spec reference: `campaign-model` — *Campaign edit form — auto-save*.

## Risks / Trade-offs

- See proposal for race-condition, flush-on-close, and error-visibility risks.
- **Trade-off:** Updating `campaigns` in place on `PATCH` assumes the `PATCH` response contains all fields displayed on campaign cards (verified: `PATCH /api/campaigns/[id]` returns the full `Campaign` document, while preserving `memberRole` via `{ ...c, ...updated }`).

## Rollback / Mitigation

- **Trigger:** Regression in campaign editing, lost edits, or broken Create flow in production.
- **Steps:** Revert the PR commit(s) touching `app/campaigns/CampaignEditor.tsx`, `app/campaigns/page.tsx`, and their unit tests. No database migration or API contract rollback is required.
- **Verification after rollback:** Run `npm test -- tests/unit/components/CampaignEditor.test.tsx tests/unit/components/CampaignsPage.test.tsx` and verify manual Create/Edit/Save flow on `/campaigns`.

## Operational Blocking Policy

- **If CI checks (including quality gates and coverage) fail:** Block merge until all unit/integration/lint/typecheck/build checks and coverage gates pass; fix root causes rather than waiving or skipping tests.
- **If security checks fail:** Block merge immediately until the security finding is remediated and re-verified clean.
- **If required reviews are blocked/stale:** Follow up on open review threads, resolve every comment explicitly, and do not merge until required approvals and checks are green.
- **Escalation path and timeout:** If a blocker (flaky unrelated CI check or stalled review) persists beyond 24 hours, document the failure evidence on the PR and escalate to the repository owner.

## Open Questions

- None.
