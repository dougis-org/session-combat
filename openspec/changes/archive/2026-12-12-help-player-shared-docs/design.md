Only record what the proposal does not already say; see `openspec/changes/help-player-shared-docs/proposal.md` for goals, non-goals, risks, and open questions already covered there.

## Context

- **Relevant architecture / dependencies / interfaces touched:**
  - `content/help/player/` (new directory) and `content/help/shared/` (existing directory containing `content/help/shared/help-system-overview.md` at `order: 0`).
  - `lib/help/schema.ts` (`HelpArticleMetaSchema`: `slug`, `title` 3–90 chars, `summary` 10–200 chars, `roles`, `kind`, `routes`, `keywords`, `related`, `anchors` with `tip` <= 260 chars, `order`).
  - `lib/help/registry.ts` and `lib/help/render.ts` (build-time Markdown parsing via `gray-matter` + `unified`/`remark-gfm`/`rehype-sanitize`, generating heading IDs and search entries).
  - `lib/help/routeContext.ts` (`resolveContextualHelp` ranking by literal route match score, role priority `player`/`dm` before `shared`, then `order` ascending).
  - `lib/help/navigation.ts` (`getWorkflowNeighbors` chains `kind: "workflow"` articles sharing top-level slug prefix by `order`).
  - `lib/components/help/HelpLanding.tsx` (automatically renders the "Player Quickstart" hero card when slug `player/quickstart` exists).
  - `scripts/generate-help-topics.js` -> regenerates `lib/help/topics.ts` (`HELP_TOPIC_IDS`, `HELP_TIPS`, `HelpAnchorId`).
  - `tests/unit/help/contentIntegrity.test.ts`, `tests/unit/help/integrityRules.ts`, and `tests/unit/help/topics.test.ts`.

## Goals / Non-Goals

- See `openspec/changes/help-player-shared-docs/proposal.md` for product goals and non-goals.
- **Technical goals beyond the proposal:**
  - Ensure `player/*` articles form an ordered `kind: "workflow"` sequence (`order: 1, 2, 3`) so `WorkflowStepper` links Quickstart -> Characters & D&D Beyond -> Joining Campaigns & Parties cleanly.
  - Ensure contextual route resolution (`resolveContextualHelp`) surfaces the most specific guide as `primary` on every targeted player and shared route without colliding with `shared/help-system-overview` (`order: 0`).
  - Preserve exact frontmatter anchor keys (`dndbeyond-import`, `assign-party`, `visibility`, `dice-fab`) expected by downstream inline `HelpTip` wiring (`#908`) and ensure matching rendered heading IDs or frontmatter anchor declarations.

## Decisions

### Decision 1: Article Taxonomy, Ordering, and Workflow Chaining

- **Chosen:** Author the three `player/*` guides with `roles: [player]`, `kind: workflow`, and `order: 1, 2, 3` (`player/quickstart`, `player/characters-and-dndbeyond`, `player/joining-campaigns-and-parties`). Author the three `shared/*` guides with `roles: [shared]`, `kind: reference`, and `order: 1, 2, 3` (`shared/account-and-preferences`, `shared/campaign-chat-and-dice`, `shared/spell-reference`), leaving `order: 0` reserved for `shared/help-system-overview`.
- **Alternatives considered:** Marking all six articles as `workflow` or using `order: 0` for `shared/account-and-preferences`. Rejected because `order: 0` collides with `shared/help-system-overview` in `checkUniqueness`, and `shared/*` guides are screen/feature references rather than a linear multi-page onboarding chain.
- **Rationale and trade-offs:** Gives players a coherent Prev/Next stepper across the three `player/*` workflow pages and activates the `HelpLanding` "Player Quickstart" card while keeping `shared/*` grouped cleanly under "Feature Reference".
- **Proposal element addressed:** Six Player and Shared articles under `content/help/player/` and `content/help/shared/`.
- **Requirements and testability:**
  - Functional: `help-player-shared-docs` Requirements "Player Workflow Guides" and "Shared Reference Guides" (Scenarios: "Player quickstart checklist and hero card eligibility", "Characters and D&D Beyond guide coverage", "Joining campaigns and parties guide coverage", "Account and preferences guide coverage", "Campaign chat and dice guide coverage", "Spell reference guide coverage").
  - Non-functional: `checkUniqueness` and `HelpArticleMetaSchema` validation pass (`Scenario: Independent content integrity validation`).

### Decision 2: Contextual Route Mapping and Anchor Contracts

- **Chosen:** Assign exact App Router patterns from `enumerateAppRoutes(listAppEntries())` to each article so `resolveContextualHelp` selects the intended primary article per screen:
  - `player/quickstart`: `["/campaigns"]` (primary on `/campaigns` for players; `order: 1`). Anchors: `join-and-play`.
  - `player/characters-and-dndbeyond`: `["/characters", "/characters/*"]`. Anchors: `dndbeyond-import`, `resync-overwrite`.
  - `player/joining-campaigns-and-parties`: `["/invitations", "/campaigns", "/campaigns/*", "/campaigns/*/sessions"]` (primary on `/invitations`, `/campaigns/*`, `/campaigns/*/sessions` for players; secondary on `/campaigns`). Anchors: `assign-party`.
  - `shared/account-and-preferences`: `["/register", "/login", "/forgot-password", "/reset-password", "/profile"]`. Anchors: `username-rules`, `profile-settings`.
  - `shared/campaign-chat-and-dice`: `["/campaigns/*", "/campaigns/*/sessions", "/campaigns/*/combat"]`. Anchors: `visibility`, `dice-fab`.
  - `shared/spell-reference`: `["/spells"]`. Anchors: `spell-filters`.
- **Alternatives considered:** Adding `/invitations` to `player/quickstart`. Rejected because `player/quickstart` (`order: 1`) would outrank `player/joining-campaigns-and-parties` (`order: 3`) on `/invitations`.
- **Rationale and trade-offs:** Players on `/invitations` immediately see the invite-and-party guide as `primary`, while players on `/campaigns` see the end-to-end Quickstart first with the invite guide as `secondary`.
- **Proposal element addressed:** Accurate `routes`, `roles`, `kind`, `anchors`, and `related` frontmatter plus downstream Phase 4c anchor contracts.
- **Requirements and testability:**
  - Functional: Requirement "Contextual Route Resolution and Anchor Contracts" (Scenarios: "Contextual primary guide resolves on player and shared routes", "Frontmatter anchors expose bounded inline tip copy").
  - Non-functional: `checkRoutes` and `checkInternalLinks` report zero violations (`Scenario: Independent content integrity validation`).

### Decision 3: Independent Cross-Link Closure and Topic Registry Sync

- **Chosen:** Restrict all `related` frontmatter entries and internal `/help/<slug>` Markdown links to slugs present on disk within this change (`player/quickstart`, `player/characters-and-dndbeyond`, `player/joining-campaigns-and-parties`, `shared/account-and-preferences`, `shared/campaign-chat-and-dice`, `shared/spell-reference`, and `shared/help-system-overview`). Regenerate `lib/help/topics.ts` by running `node scripts/generate-help-topics.js` whenever articles or frontmatter change.
- **Alternatives considered:** Adding forward `related` links to planned `dm/*` or `troubleshooting/*` articles and temporarily relaxing `contentIntegrity.test.ts`. Rejected because waiving or weakening integrity checks violates repo policy and breaks parallel PR independence.
- **Rationale and trade-offs:** Guarantees `tests/unit/help/contentIntegrity.test.ts` and `tests/unit/help/topics.test.ts` pass on `main` regardless of merge order with `#903`, `#904`, or `#907`. Cross-links to Troubleshooting/DM guides can be added later when those articles are merged.
- **Proposal element addressed:** Independent `contentIntegrity.test.ts` pass and regenerated `lib/help/topics.ts`.
- **Requirements and testability:**
  - Functional: Requirement "Generated Topic Registry Synchronization" (Scenario: "Topic IDs and tips match disk frontmatter").
  - Non-functional: Requirement "Content Integrity and Brand Voice Compliance" (Scenarios: "Independent content integrity validation", "Brand voice excludes emoji and exclamation marks").

### Decision 4: Phase 5 UX Alignment and Explicit Product Boundaries

- **Chosen:** Ground every documented UI label, workflow step, and limitation directly in the merged Phase 5 (`#909`–`#911`) code:
  - Post-accept `"Open Campaign" (rendered with a trailing arrow glyph; assert the label text only)` link on `/invitations` and `/campaigns` (`#911`).
  - `PartyMembershipPanel` heading `"Assign Your Characters to This Party"` and `"Create or Import Character"` link to `/characters`, plus `PlayerCampaignCard` `Members` and `Session Log` links (`#911`).
  - Inline username rules on `/register` and live password checklist (`PasswordRequirements`: 8+ chars, lowercase, uppercase, number; shared by `/register` and `/reset-password`) plus the `/register` strength meter (`#911`).
  - Persistent Whisper recipient picker / `@username` selection in `CampaignChat` and `Mod` label on `GlobalDiceFab` flat modifier input (`#910`).
  - Top `NavBar` `Spells` link to `/spells` (`#909`).
  - Explicit notes on current boundaries: `/campaigns/[id]/combat` tracks per-user combat state (not a live DM board mirror), and `/spells` is a standalone SRD reference.
- **Alternatives considered:** Copying pre-Phase-5 descriptions verbatim from early audit notes. Rejected because it would contradict the live UI.
- **Rationale and trade-offs:** Keeps documentation trustworthy from day one and eliminates player confusion on known boundaries.
- **Proposal element addressed:** Phase 5 UX reflection (`#909`–`#911`) across all six guides.
- **Requirements and testability:**
  - Functional: Requirements "Player Workflow Guides" and "Shared Reference Guides" (all six article coverage scenarios).
  - Non-functional: Safe HTML rendering through `renderHelpMarkdown` with zero unsafe tags (`Scenario: Rendered articles sanitize HTML and produce valid heading anchors`).

## Risks / Trade-offs

- See `openspec/changes/help-player-shared-docs/proposal.md` for project-level risks.
- **Technical trade-off:** `related` links do not yet point to `troubleshooting/*` articles until `#907` merges. This is intentional to preserve independent CI green status and can be expanded in `#907` or `#908`.

## Rollback / Mitigation

- **Trigger:** Broken build, failed content integrity test, or inaccurate user documentation discovered after merge.
- **Steps:** Revert the single squash merge commit for `#906` (`git revert <sha>`), which removes the six Markdown files, reverts `lib/help/topics.ts`, and removes `tests/unit/help/playerSharedDocs.test.ts`.
- **Data migration:** None (static build-time Markdown and generated TypeScript constants only).
- **Verification after rollback:** Run `npm run test:unit -- tests/unit/help/` and `npm run build` to confirm clean baseline.

## Operational Blocking Policy

- **If CI checks (including quality gates and coverage) fail:** Block merge immediately. Diagnose and fix failing unit tests (`contentIntegrity.test.ts`, `topics.test.ts`, `playerSharedDocs.test.ts`), lint, typecheck, or Next.js build errors before re-requesting review. Never waive, skip, or disable a check.
- **If security checks fail:** Block merge immediately. Ensure Markdown contains no raw HTML/script payloads bypassed around `rehype-sanitize` and `scripts/generate-help-topics.js` output passes static analysis.
- **If required reviews are blocked/stale:** Address all reviewer comments and re-request review. After at most two fix iterations without resolution, escalate to the user.
- **Escalation path and timeout:** If CI or review remains blocked after two fix cycles or a gate appears misconfigured, pause and report the exact failure to the user for decision.

## Open Questions

- No unresolved technical questions exist (see `openspec/changes/help-player-shared-docs/proposal.md`).

## Traceability

Single home for requirement -> scenario -> task -> test mapping (`openspec validate --strict` rejects a Traceability section inside `spec.md` deltas). Test IDs are defined in `openspec/changes/help-player-shared-docs/tests.md`.

### help-player-shared-docs

- Player Workflow Guides (Proposal: Capabilities (player guides); Design: Decisions 1, 4) -> scenarios: `Player quickstart checklist and hero card eligibility`, `Characters and D&D Beyond guide coverage`, `Joining campaigns and parties guide coverage` -> tasks: `T1`, `T2`, `T3`, `T4` -> tests: `TC-01`, `TC-02`, `TC-03`
- Shared Reference Guides (Proposal: Capabilities (shared guides); Design: Decisions 1, 4) -> scenarios: `Account and preferences guide coverage`, `Campaign chat and dice guide coverage`, `Spell reference guide coverage` -> tasks: `T1`, `T5`, `T6`, `T7` -> tests: `TC-04`, `TC-05`, `TC-06`
- Contextual Route Resolution and Anchor Contracts (Proposal: Why constraints (routes, anchors, related closure); Design: Decisions 1, 2) -> scenarios: `Contextual primary guide resolves on player and shared routes`, `Frontmatter anchors expose bounded inline tip copy`, `Player workflow articles chain cleanly in WorkflowStepper` -> tasks: `T1`, `T2`–`T7` -> tests: `TC-07`, `TC-08`, `TC-09`
- Generated Topic Registry Synchronization (Proposal: Capabilities (topics registry regeneration); Design: Decision 3) -> scenario: `Topic IDs and tips match disk frontmatter` -> task: `T8` -> test: `TC-10`
- Content Integrity and Brand Voice Compliance (Proposal: Why constraints (independent integrity pass, brand voice); Design: Decisions 1, 2, 3) -> scenarios: `Independent content integrity validation`, `Brand voice excludes emoji and exclamation marks` -> tasks: `T2`–`T8` -> test: `TC-11`
- Rendered HTML Safety (Proposal: Capabilities (rendering safety); Design: Decision 4) -> scenario: `Rendered articles sanitize HTML and produce valid heading anchors` -> tasks: `T1`, `T2`–`T8` -> test: `TC-12`
