## Context

- Relevant architecture / dependencies / interfaces touched:
  - Content files under `content/help/troubleshooting/*.md` parsed at build/test time by `lib/help/registry.ts` (`getAllArticles`, `getArticleBySlug`), validated against `HelpArticleMetaSchema` in `lib/help/schema.ts`, and rendered via `lib/help/render.ts` (`gray-matter` + `unified` + `rehype-sanitize`).
  - Route-to-help contextual ranking in `lib/help/routeContext.ts` (`resolveContextualHelp`), which matches frontmatter `routes` templates (normalized with `*` per dynamic segment) against App Router pathnames and viewer roles (`isDM`, `isAdmin`).
  - Topic registry generator `scripts/generate-help-topics.js`, which writes `lib/help/topics.ts` (`HELP_TOPIC_IDS`, `HELP_TIPS`) from `content/help/**/*.md` and is verified by `tests/unit/help/topics.test.ts`.
  - Automated content integrity suite `tests/unit/help/contentIntegrity.test.ts` and `tests/unit/help/integrityRules.ts` checking frontmatter, `related` slugs, `/help/...` links and anchors, real `app/` routes (`tests/unit/help/appRoutes.ts`), brand voice (no emoji, no `!` outside `[!CALLOUT]` markers), and slug/`category:order` uniqueness.

## Goals / Non-Goals

- Technical goals and non-goals beyond the proposal: see proposal. Additionally, structure every article with scannable symptom-cause-fix sections, deterministic frontmatter `anchors` (reusable by future inline `HelpTip` wiring), and zero runtime code modifications outside `lib/help/topics.ts`.

## Decisions

### Decision 1: Article Taxonomy, Slugs, Ordering, and Route Mapping

- Chosen / alternatives considered / rationale and trade-offs:
  - Create four articles under `content/help/troubleshooting/` with `kind: troubleshooting` and unique `order` values (`1`–`4`):
    1. `troubleshooting/dndbeyond-import-and-sync` (`order: 1`, `roles: [player, shared]`, `routes: ["/characters", "/characters/*"]`)
    2. `troubleshooting/dice-and-session-chat` (`order: 2`, `roles: [shared]`, `routes: ["/campaigns/*", "/campaigns/*/sessions", "/campaigns/*/combat", "/profile"]`)
    3. `troubleshooting/multiplayer-and-permissions` (`order: 3`, `roles: [shared]`, `routes: ["/campaigns", "/campaigns/*", "/campaigns/*/combat", "/campaigns/*/sessions", "/invitations"]`)
    4. `troubleshooting/monsters-and-spells` (`order: 4`, `roles: [dm, shared]`, `routes: ["/monsters", "/monsters/import", "/spells", "/spells/import"]`)
  - Alternatives considered: placing all FAQ items into a single monolithic troubleshooting page (rejected: hurts route-contextual precision in `HelpDrawer` and violates the four-file scope of `#907`); marking `monsters-and-spells` as `admin` role (rejected: `isPublic` in `lib/help/navigation.ts` hides `admin`-only articles, whereas DMs and players need monster copy-first and JSON import guidance).
  - Trade-off: `monsters-and-spells` documents the Admin-only Open5e sync boundary inside a public `[dm, shared]` article rather than an admin-only article.
- Proposal element addressed: Four troubleshooting articles in `content/help/troubleshooting/` mapped to live app routes and roles.
- Requirements and testability (functional / non-functional), with spec scenario reference:
  - Functional: Each article covers its enumerated failure modes and resolves via `resolveContextualHelp` on its target routes. Spec scenarios: `D&D Beyond troubleshooting article documents all four failure modes`, `D&D Beyond troubleshooting article resolves on character routes`, `Dice and chat troubleshooting article documents all six system boundaries`, `Dice and chat troubleshooting article resolves on session and profile routes`, `Multiplayer troubleshooting article documents combat, party, recovery, and network boundaries`, `Multiplayer troubleshooting article resolves on campaign and invitation routes`, `Monsters and spells troubleshooting article documents copy-first, JSON import, boss actions, and Open5e sync`, `Monsters and spells troubleshooting article resolves on monster and spell routes`.
  - Non-functional: Safe sanitized HTML rendering via `lib/help/render.ts`. Spec scenario: `Rendered troubleshooting HTML strips raw unsafe markup`.

### Decision 2: Independent Cross-Linking and Brand-Voice Compliance

- Chosen / alternatives considered / rationale and trade-offs:
  - Populate `related` and Markdown `/help/...` links exclusively with slugs present on disk at apply time (the four `troubleshooting/*` articles, `shared/help-system-overview`, plus any `#903`/`#904`/`#906` workflow/reference articles already merged to `main` when apply executes). Never link to unmerged slugs.
  - Use symptom-based `##` headings and explicit frontmatter `anchors` (`tip` <= 260 chars), avoiding all emoji and exclamation marks outside GitHub callout markers (`[!NOTE]`, `[!TIP]`, `[!WARNING]`).
  - Alternatives considered: pre-linking to planned `#903`/`#904`/`#906` slugs and suppressing `contentIntegrity.test.ts` (rejected: violates independent CI validation and `AGENTS.md` never-skip policy).
  - Trade-off: Cross-links to sibling workflow docs not yet on `main` at apply time are deferred to follow-up doc PRs (or `#908`).
- Proposal element addressed: Passing `tests/unit/help/contentIntegrity.test.ts` independently with clean cross-links and voice compliance.
- Requirements and testability (functional / non-functional), with spec scenario reference:
  - Functional: Zero violations from `checkFrontmatter`, `checkRelated`, `checkInternalLinks`, `checkRoutes`, `checkVoice`, and `checkUniqueness`. Spec scenarios: `All troubleshooting articles pass contentIntegrity.test.ts independently`, `All troubleshooting articles satisfy brand voice and schema limits`.
  - Non-functional: Sanitized output without unsafe raw HTML. Spec scenario: `Rendered troubleshooting HTML strips raw unsafe markup`.

### Decision 3: Deterministic Topic Regeneration and Dedicated Coverage Tests

- Chosen / alternatives considered / rationale and trade-offs:
  - Run `node scripts/generate-help-topics.js` to regenerate `lib/help/topics.ts` after authoring all four articles rather than hand-editing `lib/help/topics.ts`.
  - Add `tests/unit/help/troubleshootingDocs.test.ts` to assert that all four slugs load from `getAllArticles()`, resolve on their target routes/roles via `resolveContextualHelp`, include expected frontmatter anchors and failure-mode coverage, and render sanitized HTML cleanly.
  - Alternatives considered: relying solely on `contentIntegrity.test.ts` (rejected: `contentIntegrity.test.ts` validates structural rules on whatever files exist, even zero files, and would not catch a missing article, missing failure-mode section, or broken route resolution for `#907`).
- Proposal element addressed: Regenerating `lib/help/topics.ts` and verifying full troubleshooting coverage via automated unit tests.
- Requirements and testability (functional / non-functional), with spec scenario reference:
  - Functional: `HELP_TOPIC_IDS` and `HELP_TIPS` match disk with zero drift. Spec scenario: `Regenerated lib/help/topics.ts matches disk slugs and frontmatter tips`.
  - Non-functional: Deterministic, idempotent generation. Spec scenario: `Topic generation is deterministic and idempotent`.

## Risks / Trade-offs

- See proposal for cross-link, `lib/help/topics.ts` merge-conflict, voice-rule, and UI-drift risks.
- Additional technical trade-off: Sharing `/campaigns/*` and `/campaigns/*/combat` across `dice-and-session-chat` (`order: 2`) and `multiplayer-and-permissions` (`order: 3`) means both appear in `resolveContextualHelp` results (primary/secondary) until higher-priority role-specific workflow docs (`#903`, `#906`) land; `order` values keep ranking deterministic.

## Rollback / Mitigation

- Trigger and steps: If any troubleshooting article causes broken links, build failures, or inaccurate guidance after merge, revert the merge commit on `main` (which removes `content/help/troubleshooting/*.md`, `tests/unit/help/troubleshootingDocs.test.ts`, and restores `lib/help/topics.ts`).
- Data migration: None (static Markdown and build-time generated TypeScript module only; zero database changes).
- Verification after rollback: Run `npm run test:unit`, `npm run typecheck`, `npm run lint`, and `npm run build` to confirm `contentIntegrity.test.ts` and `topics.test.ts` pass cleanly.

## Operational Blocking Policy

- If CI checks (including quality gates and coverage) fail: Treat as blocking; diagnose and fix in the change branch, re-run `npm run lint`, `npm run typecheck`, `npm run test:unit`, and `npm run build` locally, push, and re-verify. Never waive, skip, or lower checks.
- If security checks fail: Treat as blocking (including Codacy, semgrep, or HTML sanitization regressions); fix the underlying Markdown/test issue and re-verify before merge.
- If required reviews are blocked/stale: Address all actionable reviewer comments and resolve threads before enabling auto-merge; if a review check is stale or external dependency blocks progress, report status clearly and wait for resolution.
- Escalation path and timeout: At most two automated fix iterations for CI/review/security failures during apply; if unresolved after two iterations, halt and escalate to the user with exact failing check logs.

## Open Questions

- See proposal (no unresolved technical ambiguity).

## Traceability

Single home for Requirement -> Scenario -> Task -> Test mapping (`openspec validate --strict` rejects non-delta sections inside `spec.md`). Test IDs are defined in `openspec/changes/help-troubleshooting-faq-docs/tests.md` and tasks in `openspec/changes/help-troubleshooting-faq-docs/tasks.md`.

### help-troubleshooting-docs

- D&D Beyond Import and Sync Troubleshooting Article (Decision 1) -> scenarios: `D&D Beyond troubleshooting article documents all four failure modes`, `D&D Beyond troubleshooting article resolves on character routes` -> task 1, task 6 -> T1, T2
- Dice and Session Chat Troubleshooting Article (Decision 1) -> scenarios: `Dice and chat troubleshooting article documents all six system boundaries`, `Dice and chat troubleshooting article resolves on session and profile routes` -> task 2, task 6 -> T3, T4
- Multiplayer and Permissions Troubleshooting Article (Decision 1) -> scenarios: `Multiplayer troubleshooting article documents combat, party, recovery, and network boundaries`, `Multiplayer troubleshooting article resolves on campaign and invitation routes` -> task 3, task 6 -> T5, T6
- Monsters and Spells Troubleshooting Article (Decision 1) -> scenarios: `Monsters and spells troubleshooting article documents copy-first, JSON import, boss actions, and Open5e sync`, `Monsters and spells troubleshooting article resolves on monster and spell routes` -> task 4, task 6 -> T7, T8
- Independent Content Integrity and Cross-Link Hygiene (Decision 2) -> scenarios: `All troubleshooting articles pass contentIntegrity.test.ts independently`, `All troubleshooting articles satisfy brand voice and schema limits` -> tasks 1–4, task 6 -> T9, T10
- Generated Help Topic Registry Synchronization (Decision 3) -> scenario: `Regenerated lib/help/topics.ts matches disk slugs and frontmatter tips` -> task 5, task 6 -> T11
- Rendered Troubleshooting HTML Security (Decisions 1–2) -> scenario: `Rendered troubleshooting HTML strips raw unsafe markup` -> task 6 -> T12
- Deterministic Topic Generation (Decision 3) -> scenario: `Topic generation is deterministic and idempotent` -> task 5 -> T13
