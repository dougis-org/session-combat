## GitHub Issues

#906

## Why

- **Problem statement:** The help platform infrastructure (`lib/help/`, `lib/components/help/`, `/help`, `HelpDrawer`, and `contentIntegrity.test.ts`) is live on `main`, and the Phase 5 UX fixes (`#909`–`#911`) have landed, but `content/help/` contains only `content/help/shared/help-system-overview.md`. Players have no in-app workflow or reference guides for creating an account, building or importing a D&D Beyond character, accepting campaign invites, checking characters into a party, using campaign chat and 3D dice, or looking up spells.
- **Why now / impact:** Part of `#896` (Phase 4a). Publishing the six Player and Shared guides unblocks player self-service onboarding, populates the Player Quickstart hero card on `/help`, supplies contextual "For This Page" articles across player and shared routes, and provides the validated frontmatter anchors (`#dndbeyond-import`, `#assign-party`, `#visibility`, `#dice-fab`) consumed by downstream Phase 4c (`#908`) onboarding and inline tips.
- **Current vs desired behavior:**
  - *Current:* `content/help/` has no `player/` articles and only one `shared/` overview article. Opening `HelpDrawer` on `/register`, `/login`, `/profile`, `/characters`, `/characters/[id]`, `/invitations`, `/campaigns`, `/campaigns/[id]`, `/campaigns/[id]/sessions`, or `/spells` returns no Player or Shared workflow guides, and `/help` omits the "Player Quickstart" card.
  - *Desired:* Six Markdown articles under `content/help/player/` and `content/help/shared/` document the end-to-end Player and Shared workflows in the `docs/design-system/README.md` brand voice (terse, imperative, present-tense, second-person, zero emoji, zero exclamation marks outside callout markers), accurately reflect Phase 5 UX behavior (`#909`–`#911`), pass `tests/unit/help/contentIntegrity.test.ts` and `tests/unit/help/topics.test.ts` independently of sibling documentation PRs, and register their slugs and anchor tips in `lib/help/topics.ts`.
- **Constraints, assumptions, edge cases:**
  - Must pass `tests/unit/help/contentIntegrity.test.ts` independently: `related` arrays and internal `/help/...` Markdown links may only target articles present on disk (the six new articles plus `shared/help-system-overview`), never unmerged sibling articles (`dm/*`, `reference/*`, `troubleshooting/*`).
  - `shared/help-system-overview.md` already occupies `order: 0` in the `shared` category; the three new `shared/` articles must use distinct non-negative integers (`1`, `2`, `3`) to satisfy `checkUniqueness`.
  - Every route pattern in `routes` frontmatter must exactly match `enumerateAppRoutes(listAppEntries())` (e.g., `/campaigns/*`, `/characters/*`, `/campaigns/*/sessions`, `/campaigns/*/combat`, `/invitations`, `/campaigns`, `/register`, `/login`, `/forgot-password`, `/reset-password`, `/profile`, `/spells`).
  - `lib/help/topics.ts` must be regenerated via `node scripts/generate-help-topics.js` so `HELP_TOPIC_IDS` and `HELP_TIPS` stay in sync with disk.
  - Current product boundary must be stated accurately: `/campaigns/[id]/combat` tracks per-user combat state (not a live spectator mirror of the DM's board), and `/spells` is a standalone SRD spell reference.

## Scope

### In Scope

- Author three Player workflow/reference guides under `content/help/player/`:
  1. `content/help/player/quickstart.md` (`player/quickstart`) — End-to-end "Join & Play" checklist (Create Account -> Build or Import Character -> Accept Campaign Invite -> Assign Character to Party -> Open Chat & Roll Dice during Live Session).
  2. `content/help/player/characters-and-dndbeyond.md` (`player/characters-and-dndbeyond`) — Manual character creation (multiclass rows, stats, skills, defenses, `sense range` line format, actions), D&D Beyond Import (setting sheet to Public, URL format, normalization warnings, duplicate-name overwrite), and Re-Sync on `/characters/[id]` (explicit full-overwrite warning: current/temp HP, local edits, and active conditions reset).
  3. `content/help/player/joining-campaigns-and-parties.md` (`player/joining-campaigns-and-parties`) — Finding invites (`Invitations (N)` badge, `/invitations`, `/campaigns`), accepting invites (including the post-accept `"Open Campaign" (rendered with a trailing arrow glyph; assert the label text only)` link from `#911`), navigating to `/campaigns/[id]` (`Members` tab) to check characters into the party via `PartyMembershipPanel` (reflecting the `"Assign Your Characters to This Party"` heading and `"Create or Import Character"` `/characters` link from `#911`, plus `PlayerCampaignCard` quick links to `Members` and `Session Log`), and reading Session Journal recaps (`/campaigns/[id]/sessions`).
- Author three Shared guides under `content/help/shared/`:
  4. `content/help/shared/account-and-preferences.md` (`shared/account-and-preferences`) — Registration username rules (4–20 chars, `[a-zA-Z0-9_-]`, reserved words) and password rules (reflecting inline rules on `/register` and live password checklist (`PasswordRequirements`: 8+ chars, lowercase, uppercase, number; shared by `/register` and `/reset-password`) plus the `/register` strength meter from `#911`), password recovery (`/forgot-password`, `/reset-password`), and `/profile` settings (documented by the UI labels in `app/profile/page.tsx` — e.g. "Dice Animation", "Dice Surface", "Dice Material", foreground/background colors, send-to-chat, pinned chat, auto-scroll, inline help hints — never the dotted preference keys, and note "Dice Animation" is the inverse of the stored `dice.disableAnimation`).
  5. `content/help/shared/campaign-chat-and-dice.md` (`shared/campaign-chat-and-dice`) — Expanding, pinning, resizing, and full-height side-panel mode for `CampaignChat`; message visibility (`Group`, `DM-Only`, `Whisper` with the persistent recipient picker and `@username` flow from `#910`), viewing fullscreen scene lightboxes, and using `GlobalDiceFab` (`d4`–`d20` pool up to 20/die + flat `Mod` input from `#910` vs instant `d%`, 15-die visual cap while full total sums all dice, why `"Send to session chat"` requires an active session).
  6. `content/help/shared/spell-reference.md` (`shared/spell-reference`) — Accessing `/spells` via the top `NavBar` link (from `#909`), filtering by name, school, and Concentration (`C`) badge, and understanding current standalone reference boundaries.
- Regenerate `lib/help/topics.ts` via `node scripts/generate-help-topics.js` so `HELP_TOPIC_IDS` and `HELP_TIPS` include all six articles and their frontmatter anchors.
- Add unit tests verifying the six articles' frontmatter, anchors, contextual route resolution, voice compliance, and topic-registry sync.

### Out of Scope (non-goals)

- Authoring DM workflow/combat/quick-ref articles (`#903`, `#904`) or Troubleshooting/FAQ articles (`#907`).
- Wiring inline `HelpTip` components or onboarding checklists into UI screens (`#905`, `#908`).
- Modifying application runtime code, `lib/help/` loader/renderer/schema logic, or UI components (other than regenerating `lib/help/topics.ts`).
- Adding cross-links in `related` or Markdown bodies to unmerged articles (`dm/*`, `reference/*`, `troubleshooting/*`).

## What Changes

- Add `content/help/player/quickstart.md`
- Add `content/help/player/characters-and-dndbeyond.md`
- Add `content/help/player/joining-campaigns-and-parties.md`
- Add `content/help/shared/account-and-preferences.md`
- Add `content/help/shared/campaign-chat-and-dice.md`
- Add `content/help/shared/spell-reference.md`
- Regenerate `lib/help/topics.ts` using `scripts/generate-help-topics.js`
- Add targeted unit tests in `tests/unit/help/playerSharedDocs.test.ts` validating presence, metadata, anchors, and contextual route resolution for the six articles

### Capabilities

- **New Capabilities:** `help-player-shared-docs`
- **Modified Capabilities:** None

## Risks

- **Broken cross-links on independent merge:** Referencing unmerged sibling articles (`dm/*`, `troubleshooting/*`) would fail `checkRelated` or `checkInternalLinks` in `tests/unit/help/contentIntegrity.test.ts`. *Mitigation:* Restrict `related` and internal `/help/...` links strictly to the six articles in this change and `shared/help-system-overview`.
- **Voice rule violations in Markdown copy:** Any stray exclamation mark (including inside code samples) or emoji fails `checkVoice`. *Mitigation:* Follow `docs/design-system/README.md` strictly, use only `[!TIP]` / `[!NOTE]` / `[!WARNING]` callout markers, and verify via `tests/unit/help/contentIntegrity.test.ts`.
- **Topic registry drift:** Forgetting to regenerate `lib/help/topics.ts` after editing frontmatter or anchor tips fails `tests/unit/help/topics.test.ts`. *Mitigation:* Run `node scripts/generate-help-topics.js` after every frontmatter change and verify `topics.test.ts` passes.
- **Order collisions with sibling help PRs:** `checkUniqueness` keys on `<category>:<order>`; if sibling PRs (#903/#904/#905/#907/#908) add `player/` or `shared/` articles with orders 1–3 first, integrity fails. *Mitigation:* rebase/merge onto main and re-run `contentIntegrity.test.ts` before enabling auto-merge; renumber orders if needed.
- **Documentation drift from Phase 5 UX fixes:** Describing pre-fix behavior (broken Whisper reset, missing `/spells` NavBar link, missing post-accept `"Open Campaign" (rendered with a trailing arrow glyph; assert the label text only)` link, unlabeled dice modifier) would mislead players. *Mitigation:* Verify every documented label, route, and control against the merged code from `#909`–`#911` during apply.

## Open Questions

No unresolved ambiguity exists. All six target files, frontmatter schema rules, Phase 5 UX behaviors (`#909`–`#911`), and independent integrity constraints are confirmed against the live repository and the #896/#906 issue bodies.

## Change Control

If scope changes after approval, update `openspec/changes/help-player-shared-docs/proposal.md`, `openspec/changes/help-player-shared-docs/design.md`, `openspec/changes/help-player-shared-docs/specs/help-player-shared-docs/spec.md`, `openspec/changes/help-player-shared-docs/tasks.md`, and `openspec/changes/help-player-shared-docs/tests.md` before implementation starts.
