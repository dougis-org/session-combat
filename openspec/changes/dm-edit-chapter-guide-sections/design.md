## Context

- `ChapterGuide.tsx` loads the campaign and guide, keeps `guideMap: Map<chapterId, ChapterSection[]>`, and renders sections in two groups: sections with `imageUrl` in the "Chapter Maps" grid, the rest as a vertical list. `handleMapUpload` already does the PUT-whole-array pattern against `PUT /api/campaigns/:id/guide/:chapterId`.
- `GuideSectionBlock.tsx` renders one section and owns push-to-players state. Push reads `section.text`/`section.title` from props, so edited content is what gets pushed once local state updates.
- Server contract is unchanged: `chapterSectionsSchema` (non-empty unique ids, non-empty text, title <= 200, text <= 5000, <= 60 sections, safe `imageUrl`). Only DMs reach the guide route; the page is already DM-gated via `useIsDM`.

## Goals / Non-Goals

- Goals: one shared client save helper; pure, unit-testable array operations; the editor reuses `CHAPTER_SECTION_LIMITS` from `lib/utils/campaignGuide.ts`.
- Non-Goals: see proposal.

## Decisions

### Decision 1: Pure section-array helpers plus one save function

- Chosen: add pure helpers (`addSection`, `updateSection`, `removeSection`, `moveSection`) in `lib/utils/guideSectionEdits.ts`, and a `saveSections(nextSections)` function in `ChapterGuide` that PUTs and, only on success, updates `guideMap`. Map upload is refactored onto the same function. Alternative: PUT inside each component; rejected because it duplicates error handling and invites races.
- Proposal element addressed: add/edit/delete/reorder; failed-save and upload-race risks.
- Requirements and testability: functional - every action sends the full updated array and local state changes only after a 2xx. Non-functional - helpers are pure and have no React dependency. Spec: "Add section", "Delete section", "Failed save keeps editor open".

### Decision 2: Inline per-section editor component

- Chosen: new `SectionEditor` (kind select, title input, text textarea, Save/Cancel) used both for a new section and in place of a block while editing. Alternative: chapter-level edit mode; rejected as more state and a larger blast radius for the same outcome.
- Proposal element addressed: inline edit, Add section on empty chapters.
- Requirements and testability: validation runs client-side against `CHAPTER_SECTION_LIMITS` (blank text, title/text length, section cap) with inline `role="alert"` errors; server 400 text is shown if the PUT fails. For sections with `imageUrl` the kind select is hidden/disabled and `imageUrl` is preserved. Textarea uses a monospace class when the section is an ASCII map so spacing stays editable. Spec: "Edit section", "Validation limits", "Map sections keep their image".

### Decision 3: Reorder acts on the visible group

- Chosen: move up/down appears on text sections only and swaps with the adjacent text section, expressed as an index swap in the full array so map sections keep their positions. Maps live in a grid panel and are not reordered. Alternative: reorder maps too; rejected as low value and awkward in a grid.
- Proposal element addressed: reorder (drag-and-drop out of scope).
- Requirements and testability: first section's Up and last section's Down are disabled; order persists after save. Spec: "Reorder sections".

### Decision 4: Section id generation

- Chosen: `section-${crypto.randomUUID()}`, regenerated on the rare collision with an existing id. The schema only requires non-empty and unique. Alternative: counter-based ids; rejected because deletion and reorder make collisions likely.
- Proposal element addressed: generated ids for new sections.
- Requirements and testability: uniqueness asserted in the helper unit test. Spec: "Add section".

### Decision 5: Empty-state and controls placement

- Chosen: the "No guide content is available" panel becomes an empty state that still shows the Add-section button, and the button also sits below the text list. It is disabled at 60 sections with an explanatory hint. Delete asks for confirmation inline (confirm/cancel buttons), not `window.confirm`, so it is testable.
- Proposal element addressed: add on empty chapters; delete with confirm.
- Requirements and testability: Spec: "Add section on an empty chapter", "Delete section".

## Risks / Trade-offs

- Single save function serializes writes poorly if two actions fire quickly: controls are disabled while a save is in flight (`saving` state), so only one PUT is outstanding.
- Browser support for `crypto.randomUUID` requires a secure context; the app is served over HTTPS and localhost. Fallback to a timestamp+random string if it is undefined.

## Rollback / Mitigation

- Trigger: editing UI regresses guide viewing or map upload. Steps: revert the PR; no data migration because no schema or API change, and saved sections remain valid under the unchanged schema. Verify after rollback: the guide page renders existing sections and map upload works.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: fix in code and re-run locally; never lower thresholds or skip checks.
- If security checks fail: fix the finding (including semgrep `nosemgrep` annotations only where the existing fetch pattern already justifies it); do not waive without explicit user approval.
- If required reviews are blocked/stale: re-request review; ping the user after one iteration.
- Escalation path and timeout: after two fix iterations in the PR triage loop, stop and escalate to the user.

## Open Questions

- None. Whether the Verity gate wants a waiver is not expected; no waivers are planned.

## Traceability (spec requirements to tasks)

- Add on empty chapter / cap -> "DM can add a guide section to any chapter" -> tasks 2, 3, 5
- Inline edit, map image preserved -> "DM can edit a guide section" -> tasks 2, 4, 5
- Limits, inline errors -> "Editor enforces section limits before saving" -> task 4
- Delete with confirm -> "DM can delete a guide section with confirmation" -> tasks 2, 6
- Reorder -> "DM can reorder text sections" -> tasks 2, 7
- Save failure behavior (design decision 1) -> "Failed saves do not desync the UI" -> task 3
- Task-to-test mapping is in `tests.md`.

No non-functional categories are affected: no new endpoint or role, so existing DM-only access control on the guide route is unchanged.
