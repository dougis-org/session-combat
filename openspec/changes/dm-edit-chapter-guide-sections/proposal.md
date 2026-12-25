## GitHub Issues

#956

## Why

- Problem statement: A DM can only view chapter guide content that was preloaded (seeded from a template). A campaign created without a template, or a chapter with no seeded sections, shows an empty guide and the DM has no way to add notes, read-aloud text, or handouts. Seeded content also cannot be corrected or extended.
- Why now / impact: The guide write API (#853/#857) and the DM-only guide UI already exist, so the only missing piece is the editing UI. Without it, the guide is unusable for custom campaigns, which blocks the "save notes and information to share with players" use case.
- Current vs desired behavior:
  - Current: `ChapterGuide` renders sections read-only. The only write is map upload, which appends one `dm-notes` section via `PUT /api/campaigns/:id/guide/:chapterId`.
  - Desired: the DM can add, edit, delete and reorder sections in any chapter, including empty ones, and pushed read-aloud/handout text reflects the edits.
- Constraints, assumptions, edge cases:
  - The API replaces a chapter's whole `sections` array per PUT. The UI must send the full updated array.
  - Server validation (`chapterSectionSchema`): section `id` non-empty and unique per chapter, `text` non-empty after trim and at most 5000 characters, `title` at most 200, at most 60 sections per chapter, `imageUrl` safe relative or https.
  - GET and PUT/DELETE are DM-only; non-DMs get 404. No player-facing editing.
  - Sections with an `imageUrl` (uploaded maps) must keep their image; only title and text are editable.
  - Seeded sections carry slug-like ids; new sections need generated unique ids.
  - Deleting a section must not strand a chapter in an inconsistent state: an empty `sections` array is valid.

## Scope

### In Scope

- "Add section" control in each chapter's guide view, visible to the DM even when the chapter has no sections.
- Inline edit of an existing section: kind, title, text, with Save and Cancel.
- Delete a section, with a confirm step.
- Reorder sections with move up / move down controls.
- Client-side enforcement of existing limits with inline error messages; server 400 messages surfaced as a backstop.
- Saving through the existing `PUT /api/campaigns/:id/guide/:chapterId` with the full updated array.
- Unit/component tests for the new UI and its save behavior.

### Out of Scope (non-goals)

- Markdown or rich-text rendering/editing; text stays plain.
- Raising the 5000-character text cap or other limits.
- Concurrency control (optimistic locking, merge) for multi-tab or co-DM edits; last write wins.
- Promoting a campaign's edited guide back to a reusable template.
- Drag-and-drop reordering.
- Chapter-level changes (add, remove, rename, reorder chapters) or cleanup of orphaned guide entries.
- Changing a map section's image, or any API or storage schema change.

## What Changes

- `lib/components/ChapterGuide/ChapterGuide.tsx`: add the Add-section entry point, own the section-array save helper (shared with map upload), and wire edit/delete/move handlers to local `guideMap` state after a successful PUT.
- `lib/components/ChapterGuide/GuideSectionBlock.tsx`: add Edit, Delete and move controls for the DM, and swap to the editor when editing.
- New `lib/components/ChapterGuide/SectionEditor.tsx`: form for kind, title and text with limit-aware validation, used for both add and edit.
- Section ids for new sections are generated client-side (`crypto.randomUUID()`-based) and checked for uniqueness within the chapter.
- No API, storage or type changes.

### Capabilities

#### New Capabilities

- None.

#### Modified Capabilities

- `chapter-guide` (`openspec/specs/chapter-guide`): adds requirements for DM authoring (add, edit, delete, reorder sections) and its validation and error behavior.

## Risks

- Last-write-wins overwrite: two tabs can clobber each other's edits because PUT replaces the chapter array. Impact: lost notes. Mitigation: accepted for a single-DM beta (documented non-goal); UI saves from the latest local state and shows errors on failure.
- Failed save leaves UI out of sync: Impact: DM sees unsaved edits as saved. Mitigation: update local state only after a successful PUT; keep the editor open with the error on failure.
- Map upload and editor race on the same array: both read `sections` from state. Mitigation: route both through one save helper and disable controls while a save is in flight.
- Pushed-message behavior: push may read the section text at click time. Mitigation: verify during design that edits are what gets pushed, with a test.
- Large payloads: 60 sections at 5000 characters stays under the 2 MiB body cap already sized for this.

## Open Questions

- None blocking. Assumed: plain-text only, inline per-section edit, up/down reorder, and existing limits are acceptable. Confirm no objection to sections with `imageUrl` being title/text-editable only (needed from: user, blocker for apply: no).

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
