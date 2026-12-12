## GitHub Issues

- #907 (Part of #896; unblocked — #897, #898, #909, #910, and #911 are merged on `main`)

## Why

- Problem statement: Players and DMs hit recurring friction points and non-obvious system boundaries during live sessions — private D&D Beyond sheets, destructive re-syncs, missing `"Send to session chat"` toggles, instant `d%` rolls, the 15-die visual cap, per-user combat state, players not appearing in a campaign party after accepting an invite, stuck active sessions requiring `Force end (recovery)`, read-only Global monsters, JSON upload errors, and Admin-only Open5e sync — without in-app troubleshooting docs to self-unblock.
- Why now / impact: All Phase 1–2 help platform contracts (`#897`–`#902`) and Phase 5 companion UX fixes (`#909`–`#911`) are merged on `main`. Authoring the four troubleshooting & FAQ articles delivers immediate contextual recovery in `HelpDrawer` and `/help`, and unblocks Phase 4c onboarding checklists (`#908`).
- Current vs desired behavior: Currently `content/help/` contains only `content/help/shared/help-system-overview.md` and `content/help/troubleshooting/` does not exist. Desired: four validated troubleshooting articles under `content/help/troubleshooting/` with regenerated `lib/help/topics.ts` so `HelpDrawer`, `/help`, Fuse.js search, and `resolveContextualHelp` surface concrete answers on the affected routes while passing `tests/unit/help/contentIntegrity.test.ts` and `tests/unit/help/topics.test.ts` independently.
- Constraints, assumptions, edge cases:
  - Frontmatter must conform to `HelpArticleMetaSchema` (`lib/help/schema.ts`): valid `slug`, `title` (3–90 chars), `summary` (10–200 chars), `roles`, `kind: troubleshooting`, route templates matching `enumerateAppRoutes` (`tests/unit/help/appRoutes.ts`), `keywords`, `related`, optional `anchors` (`tip` <= 260 chars), and unique `order` within the `troubleshooting` category.
  - Brand voice (`tests/unit/help/integrityRules.ts`): zero emoji (`\p{Extended_Pictographic}`) and zero exclamation marks (`!`) in `title`, `summary`, `body`, or `anchors` (GitHub callout markers such as `[!TIP]`, `[!NOTE]`, and `[!WARNING]` are excluded by the checker).
  - Independent CI constraint: sibling workflow/reference doc PRs (`#903`, `#904`, `#906`) are authored in parallel. Because `checkRelated` and `checkInternalLinks` fail on any slug absent from disk, `related` and `/help/...` Markdown links MUST target only slugs present in `content/help/` at apply time (the four `troubleshooting/*` articles, `shared/help-system-overview`, and any sibling docs already merged to `main`).
  - `lib/help/topics.ts` must be regenerated via `node scripts/generate-help-topics.js` so `HELP_TOPIC_IDS` and `HELP_TIPS` match disk without drift.
  - Documented UI copy and behavior must reflect current `main` (post-`#909`/`#910`/`#911`).

## Scope

### In Scope

- `content/help/troubleshooting/dndbeyond-import-and-sync.md` — Private character sheet failures, normalization warnings, duplicate-name conflict handling, and destructive re-sync (resets current/temp HP and local edits).
- `content/help/troubleshooting/dice-and-session-chat.md` — Missing `"Send to session chat"` toggle (active session gate), instant `d%` roll without modifier, `>15` dice visual cap (`+{N} more` with exact total), WebGL fallback and animation preferences (`/profile`), SSE `"Reconnecting..."` recovery, and current FAB roll visibility (`group`).
- `content/help/troubleshooting/multiplayer-and-permissions.md` — Per-user combat state on `/campaigns/[id]/combat` vs live DM broadcast, newly accepted player missing from party (must attach character on `Members` tab via `PartyMembershipPanel`), `Force end (recovery)` for stuck sessions, and active network/offline requirements.
- `content/help/troubleshooting/monsters-and-spells.md` — Global monsters read-only (`Copy` first), JSON upload validation errors & duplicate skipping (5 MB max, `[...]` or `{"monsters":[...]}`), authoring Legendary/Lair actions via JSON, and Admin-only Open5e sync.
- Regenerated `lib/help/topics.ts` via `node scripts/generate-help-topics.js`.
- Unit tests in `tests/unit/help/troubleshootingDocs.test.ts` verifying all four articles load, resolve on their target routes, expose documented anchors, and cover every required failure mode.

### Out of Scope (non-goals)

- Modifying application runtime code for D&D Beyond import, dice rolling, campaign chat, combat tracking, session control, or monster/spell management.
- Authoring DM workflow docs (`#903`), DM combat/quick-ref docs (`#904`), Player/Shared workflow docs (`#906`), wiring inline `HelpTip` components (`#905`), or implementing onboarding checklists (`#908`).
- Emitting `/help/...` links or `related` slugs that point to unmerged sibling articles.

## What Changes

- Add four troubleshooting Markdown articles under `content/help/troubleshooting/`:
  - `content/help/troubleshooting/dndbeyond-import-and-sync.md`
  - `content/help/troubleshooting/dice-and-session-chat.md`
  - `content/help/troubleshooting/multiplayer-and-permissions.md`
  - `content/help/troubleshooting/monsters-and-spells.md`
- Regenerate `lib/help/topics.ts` from `content/help/**/*.md` using `node scripts/generate-help-topics.js`.
- Add `tests/unit/help/troubleshootingDocs.test.ts` to verify route resolution, role visibility, anchors, and integrity compliance for the four articles.

### Capabilities

#### New Capabilities

- `help-troubleshooting-docs`: In-app troubleshooting and FAQ articles under `content/help/troubleshooting/` documenting concrete failure modes and system boundaries, wired into topic generation, route resolution, and content integrity validation.

#### Modified Capabilities

- None.

## Risks

- Broken cross-links if sibling docs (`#903`, `#904`, `#906`) are not yet on `main` / medium / restrict `related` and `/help/...` links to slugs present on disk at apply time (the four `troubleshooting/*` articles, `shared/help-system-overview`, and any already-merged sibling docs); `tests/unit/help/contentIntegrity.test.ts` enforces zero broken links.
- Merge conflicts in generated `lib/help/topics.ts` when parallel doc PRs land / medium / never hand-merge `lib/help/topics.ts`; merge `origin/main` and re-run `node scripts/generate-help-topics.js`.
- Brand-voice check failure from accidental `!` (including `!=` in snippets) or emoji / low / avoid exclamation marks outside `[!TIP]`/`[!NOTE]`/`[!WARNING]` markers and verify via `tests/unit/help/contentIntegrity.test.ts`.
- Prose drifting from live UI labels or API limits / low / cross-check exact labels and limits in `app/` and `lib/` during apply before finalizing each article.

## Open Questions

- No unresolved ambiguity exists; all four article slugs, failure modes, route templates, frontmatter rules, and independent-validation constraints are specified by `#907`, `docs/help-platform-plan.md`, `lib/help/schema.ts`, and `tests/unit/help/integrityRules.ts`.

## Change Control

If scope changes after approval, update `proposal.md`, `design.md`, `specs/**/*.md`, and `tasks.md` before implementation starts.
