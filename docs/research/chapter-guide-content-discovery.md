# Chapter Guide Content Discovery (Research)

> **Status:** Updated per maintainer directives (`2026-12-08`): single-user beta — Stage 1 data ingestion proceeds without blocking on the Stage 2 allow-copy gate (tracked as a follow-up issue before multi-user launch); awaiting PR approval for remaining `NM-01` and `NM-06`–`NM-12` items.
> **Issue:** `#856` (refs `#846`, PR `#851`, `#847`, `#853`, `#854`, `#855`).
> **Disclaimer:** This document records sourced license terms, ingestion/parsing feasibility, structural shape estimates, and legal risk levels for engineering planning; it is not formal legal advice. No adventure prose, boxed text, screenshots, or bundle payloads were downloaded, scraped, quoted, or committed.

---

## 1. Summary and Recommendation

### Two-Stage Content Strategy (Maintainer Policy, `2026-12-08`)

Per maintainer direction (`2026-12-08`), Chapter Guide population is split into two explicit stages:

1. **Stage 1 — Ingest all parseable sources (`#847` owner-run CLI, current priority):** Parse every available, legally obtained local source (owner-supplied Markdown, HTML, text-layer PDF, or OCR'd scan PDF) into local, gitignored bundles under `content/adventures/*` and load them into `campaignTemplates` (`chapters.sections`). Never commit copyrighted source files or bundle JSON to git, and never bypass logins, paywalls, or ToS-forbidden scraping blocks.
2. **Stage 2 — Control licensing at the Allow-Copy stage (follow-up before multi-user launch, `NM-00`):** Enforce license and entitlement rules when a user copies a global template via `POST /api/campaigns/global/[id]/copy`. Each template carries a primary-source license classification and an **Allow-Copy Gate Tier** so the follow-up gate has exact metadata ready when multi-user access opens:
   - `open-copy`: Freely licensed (`cc-by`, `public-domain`, `publisher-granted` open text) — any authenticated user may copy `chapters.sections` (with attribution notice where required).
   - `gated-copy`: Commercial or mixed-rights (`proprietary`, `unclear` — **all 49 existing catalog modules**) — gated at copy time in the Stage 2 follow-up before opening the app beyond the current single-user beta.

> **Single-user beta scope (`2026-12-08`):** Because this app is currently a single-user beta, the Stage 2 allow-copy gate (`NM-00`) is **not** a blocker for Stage 1 data ingestion and is deferred to a follow-up issue before multi-user access opens. All 49 modules keep their primary-source `gated-copy` classification here so the follow-up gate can enforce them cleanly.

### Catalog Ingestion Readiness (49 Modules in `docs/research/*.md`)

- **0 of 49** catalog modules qualify as `open-copy` (23 verified commercial WotC `proprietary`; 26 `unclear` due to mixed OGL/ORC + Product Identity, edition/reprint splits, metadata errors, or legacy scan-only distribution).
- **34 of 49** catalog modules are recommended as `global-template` (`gated-copy` — ingest via `#847` from legally owned local sources now for single-user beta; Stage 2 copy gate follows before multi-user launch): **22** 5e-compatible modules with strong structural fit (ranks 1–6 and 8–23) plus **12** parseable mega-dungeon/3e/3.5e/PF1e/OSR/5e-remaster modules requiring heavier splitting or edition conversion (ranks 24–35).
- **2 of 49** catalog modules (`dragon-of-icespire-peak` as our active `#853`/`#854` BYO pilot, plus `turn-of-fortunes-wheel` pending its `docs/research/` metadata fix) are recommended as `byo-only` initially (both can graduate to `gated-copy` ingestion later).
- **13 of 49** catalog modules are recommended as `skip` for initial ingestion (10 scan-only/out-of-print 1e/2e/4e/*Dungeon* magazine sources with high OCR + conversion cost, 1 broken-attribution entry `empire-of-the-ghouls`, 1 non-module setting philosophy `points-of-light`, and 1 low-confidence reprint `courts-of-the-shadow-fey` until metadata is fixed).

### Recommended Pilot List (5 Pilots — Stop Condition Reached)

| # | Pilot Candidate | Source Origin | License Category | Allow-Copy Tier | Recommendation | Exercises |
|---|---|---|---|---|---|---|
| 1 | **SRD 5.1/5.2 + Lazy GM CC-BY Starter Adventure** *(owner-authored on CC BY 4.0 base)* | External free-license source | `cc-by` (CC BY 4.0) | `open-copy` | `global-template` | `#847` Task 13 first open-license bundle, `#846`/`#851` split-on-copy, `#855` backport |
| 2 | **BF1: Morgansfort (*The Western Lands Campaign*)** (`basicfantasy.org`) | External free-license source | `cc-by` (CC BY-SA 4.0; see `NM-01`) | `open-copy` *(after `NM-01`)* | `skip` *(default until `NM-01`; `global-template` if approved)* | `#847` external text-layer PDF/ODT parser pipeline + attribution notice |
| 3 | **Lost Mine of Phandelver** (`lost-mine-of-phandelver`) | Existing catalog (`docs/research/`) | `proprietary` | `gated-copy` *(follow-up `NM-00`)* | `global-template` | `#847` commercial 5e local-source ingest, 1:1 4-part fit, Part 3 sandbox splitting |
| 4 | **Dungeons of Drakkenheim** (`drakkenheim`) | Existing catalog (`docs/research/`) | `unclear` (`NM-04`) | `gated-copy` *(follow-up `NM-00`)* | `global-template` | `#847` third-party 5e text-layer PDF parser pipeline |
| 5 | **Dragon of Icespire Peak** (`dragon-of-icespire-peak`) | Existing catalog (`docs/research/`) | `proprietary` | `gated-copy` | `byo-only` *(pilot role; eligible for `gated-copy` ingest too)* | `#853`/`#854` per-DM manual entry of original `handout` quest cards + `read-aloud` push-to-players |

---

## 2. Method and Rules Followed

- **Date range of checks:** `2026-12-07` (all primary-source license/policy lookups completed `2026-12-07`; strategy updated `2026-12-08` per maintainer copy-stage gating decision).
- **Fixed runtime contracts respected (unchanged in this PR):** `lib/utils/campaignGuide.ts` (`CHAPTER_SECTION_LIMITS`: `kind` in `read-aloud | dm-notes | handout`, `title <= 200` chars, `text <= 5000` chars, `<= 60` sections/chapter, plain text); `#847` owner-only CLI importer writing global templates from gitignored `content/adventures/*`; `#853`/`#854` per-DM manual entry (no per-DM bundle import). Implementing the Stage 2 allow-copy gate on `POST /api/campaigns/global/[id]/copy` is out of scope here and proposed in [Section 8](#8-next-step-proposals-candidate-follow-up-issues--not-created-here).
- **Five-step method:**
  1. **Local inventory (no web):** Parsed all 49 files in `docs/research/*.md` locally to extract slug, title, stated publisher/edition (`unknown` when omitted), chapter count/titles, stated page counts, encounter counts, and level ranges. Treated `docs/research/*.md` strictly as structure data, never license evidence.
  2. **License classification (web, policy/terms only):** Grouped modules by publisher/ruleset family and checked primary-source license terms, usage policies, and publisher statements once per family plus candidate free-license ecosystems (WotC SRD 5.1/5.2 CC BY 4.0, OGL 1.0a, Paizo CUP/ORC, Kobold Press BFRD, Ghostfire Gaming, Swordfish Islands, Sly Flourish CC BY 4.0, Basic Fantasy CC BY-SA 4.0, Cairn CC BY-SA 4.0). Commercial modules defaulted to `proprietary`. Every license category maps cleanly to an allow-copy tier (`open-copy` vs `gated-copy`).
  3. **Shape estimation (no prose):** Estimated sections per chapter and flagged `needs splitting` against `5000` chars/section and `60` sections/chapter solely from `docs/research/*.md` structure and publicly stated page counts.
  4. **Ingestion format & parser effort:** Recorded public source format availability (`HTML/Markdown`, `text-layer PDF`, `print / owner digital`, `scan PDF (OCR)`, `out-of-print print`) from public publisher pages and scored local-source parsing effort (`low` / `medium` / `high`).
  5. **Ranking, pilot selection, and escalation:** Ranked all 49 modules by ingestion feasibility + chapter-model fit + split/conversion effort, assigned one recommendation (`global-template`, `byo-only`, or `skip`) plus allow-copy tier, stopped at 5 pilots, and recorded every gate/blocker in [Section 6](#6-needs-maintainer).
- **Web-lookup rules enforced:**
  - Allowed domains only: `wizards.com` (including `company.wizards.com`), `media.wizards.com`, `dndbeyond.com` (SRD and legal/fan-content pages only), `creativecommons.org`, `paizo.com` (Community Use / ORC / Licenses pages), `opengamingfoundation.org`, `orclicense.com`, `web.archive.org` (none needed), and official publisher/author policy/licensing/FAQ sites (`koboldpress.com`, `ghostfiregaming.com`, `swordfishislands.com`, `slyflourish.com`, `basicfantasy.org`, `cairnrpg.com`).
  - Zero adventure text fetched, downloaded, mirrored, screenshotted, or quoted — including freely-licensed adventures.
  - Zero publisher emails or contact attempts; zero fan wikis cited; zero paywalls/logins bypassed.
- **Stop conditions applied:** Stopped immediately on unclear license/metadata/format triggers (logging `unclear` and Section 6 entries); stopped pilot expansion at 5 qualifying pilots within the ~4h timebox; no lookup returned copyrighted adventure prose.

---

## 3. License-Source Register

Every license/policy claim cited in this report maps to an entry below (one-line paraphrases only; no verbatim legal prose). This register drives Stage 2 **Allow-Copy Gate Tier** assignment.

| ID | Publisher / Ruleset | Policy / License & Version | Primary Source URL | Date Checked | Allow-Copy Tier | One-Line Paraphrase |
|---|---|---|---|---|---|---|
| `L-CCBY4` | Creative Commons | Creative Commons Attribution 4.0 International (CC BY 4.0) | https://creativecommons.org/licenses/by/4.0/ | 2026-12-07 | `open-copy` | Permits copying, redistribution, and adaptation for any purpose (including commercial) with required attribution and no extra legal/DRM restrictions. |
| `L-CCBYSA4` | Creative Commons | Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0) | https://creativecommons.org/licenses/by-sa/4.0/ | 2026-12-07 | `open-copy` *(ShareAlike: `NM-01`)* | Same share/adapt freedoms as CC BY 4.0, plus ShareAlike condition requiring adapted derivatives to be distributed under CC BY-SA 4.0. |
| `L-WOTC-SRD` | Wizards of the Coast (D&D 5e / 2024) | Systems Reference Document 5.1 & 5.2 / 5.2.1 under CC BY 4.0 | https://www.dndbeyond.com/srd | 2026-12-07 | `open-copy` | Irrevocably licenses core 5e (2014) and 5.2 (2024) rules/monsters under CC BY 4.0 with required WotC attribution; excludes commercial adventure books. |
| `L-WOTC-FCP` | Wizards of the Coast (D&D / TSR IP) | Wizards of the Coast Fan Content Policy | https://company.wizards.com/en/legal/fancontentpolicy | 2026-12-07 | `gated-copy` | Permits free, non-paywalled unofficial fan works with mandatory disclaimer; forbids copying sourcebooks or redistributing commercial adventure text. |
| `L-OGL10A` | Open Gaming Foundation / WotC | Open Game License Version 1.0a (OGL 1.0a) | http://opengamingfoundation.org/ogl.html | 2026-12-07 | `gated-copy` *(per-work OGC check)* | Grants perpetual reuse only of material designated Open Game Content by each specific work; excludes designated Product Identity (commercial publishers typically designate plots, characters, dialogue, and locations as Product Identity, requiring per-work verification). |
| `L-PAIZO-CUP` | Paizo Inc. (Pathfinder / Golarion) | Paizo Community Use Policy (CUP) | https://paizo.com/communityuse | 2026-12-07 | `gated-copy` | Allows strictly free, non-commercial fan sites and homebrew using specific Paizo lore/assets with notice; does not authorize redistributing published adventure text. |
| `L-PAIZO-ORC` | Paizo Inc. / Azora Law | Open RPG Creative License (ORC) & Paizo Licenses Hub | https://paizo.com/licenses | 2026-12-07 | `gated-copy` *(prose excluded)* | Perpetual, irrevocable open license covering designated rules mechanics ("Licensed Material") while reserving publisher setting lore, trademarks, and adventure prose. |
| `L-PAIZO-ORCTXT` | Paizo Inc. / Azora Law | ORC License Information Page | https://paizo.com/orclicense | 2026-12-07 | `gated-copy` *(prose excluded)* | Official Paizo host for ORC License text, AxE FAQ, and attribution guidance; confirms rules-only scope distinct from Reserved Material. |
| `L-KP-BFRD` | Kobold Press (5e / Black Flag / ToV) | Black Flag Reference Document (BFRD) & Publisher Portal | https://koboldpress.com | 2026-12-07 | `gated-copy` *(adventure books)* | Licenses Black Flag core rules via ORC and CC BY 4.0 for compatible creation; commercial Kobold Press adventure books retain proprietary prose/Midgard IP. |
| `L-GFG` | Ghostfire Gaming (5e / Drakkenheim) | Ghostfire Gaming Official Site / Commercial Distribution | https://ghostfiregaming.com | 2026-12-07 | `gated-copy` | Commercial third-party 5e publisher using OGL for mechanics while retaining copyright and Product Identity over setting lore and adventure text; no blanket redistribution policy found. |
| `L-SWORDFISH` | Swordfish Islands LLC | Official Publisher Copyright Notice (Hot Springs Island) | https://www.swordfishislands.com | 2026-12-07 | `gated-copy` | Confirms *The Dark of Hot Springs Island* is published and copyrighted by Swordfish Islands LLC (all rights reserved; no open license published). |
| `L-SLY-CCBY` | Michael E. Shea (Sly Flourish) | The Lazy GM's Resource Document under CC BY 4.0 | https://slyflourish.com/lazy_gm_resource_document.html | 2026-12-07 | `open-copy` | Releases GM prep tools, procedures, and generators in HTML under CC BY 4.0 (commercial use allowed with Michael E. Shea / Sly Flourish attribution). |
| `L-BFRPG-CCBYSA` | Basic Fantasy Project (Chris Gonnerman) | Basic Fantasy RPG 4th Edition Downloads & CC BY-SA 4.0 | https://www.basicfantasy.org/downloads | 2026-12-07 | `open-copy` *(ShareAlike: `NM-01`)* | Releases 4th Edition core rules, supplements, and adventure text/maps under CC BY-SA 4.0 (interior artwork owned by individual artists and excluded). |
| `L-CAIRN-CCBYSA` | Cairn RPG (Yochai Gal) | Cairn RPG Official Licensing (CC BY-SA 4.0) | https://cairnrpg.com | 2026-12-07 | `open-copy` *(ShareAlike: `NM-01`)* | Releases Cairn core text and official reference material under CC BY-SA 4.0 allowing redistribution and adaptation with attribution and ShareAlike. |

---

## 4. Ranked Table of All 49 Catalog Modules

Ranked by **ingestion feasibility and chapter-guide fit** (easiest, cleanest 5e sources to parse from legally obtained local copies first; scan-only, out-of-print, and broken-metadata sources last). Every row corresponds 1:1 to a file in `docs/research/*.md` (49 modules total).

- **License Category & Allow-Copy Tier:** All 49 catalog modules are `gated-copy` (`proprietary` verified commercial WotC modules referencing `L-WOTC-FCP` / `NM-02`, or `unclear` modules referencing `NM-03`–`NM-12`). **None of the 49 catalog modules may be marked `open-copy`.** Full escalation details live only in [Section 6](#6-needs-maintainer).
- **Shape column:** `Ch` = catalog chapter count from `docs/research/*.md`; `est./ch` = structural estimate of sections per chapter (`read-aloud` + `dm-notes` + `handout`); `needs splitting` = chapters likely to approach/exceed `5000` chars/section or `60` sections/chapter.
- **Format / Parser column:** Publicly known distribution formats and the local parsing path required when an owner provides a legally obtained copy (never scraped from paywalled web portals).
- **Effort column:** Estimated local-source parsing & section-splitting effort (`low` / `medium` / `high`).
- **Legal risk (all rows):** `High` if exposed to multiple users without the Stage 2 allow-copy gate (`NM-00` follow-up required before multi-user launch); `Low` for single-user beta local ingestion from legally owned copies or original DM-authored session notes/summaries via `#853`/`#854` (reproducing or pushing verbatim publisher prose/handouts to other players carries separate copyright risk and is tracked in `NM-00`).

| Rank | Adventure (`slug`) | Publisher / Edition | License Category / Tier (Ref) | Shape (Ch, est./ch, Split Flags) | Format / Parser | Effort | Recommendation |
|---|---|---|---|---|---|---|---|
| 1 | Lost Mine of Phandelver (`lost-mine-of-phandelver`) | WotC / D&D 5e (2014, 64 pp) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 4 ch; 12–40/ch; Ch 3 `needs splitting` watch (6 sandbox sites) | Owner print/PDF → text parser | low | `global-template` |
| 2 | Dungeons of Drakkenheim (`drakkenheim`) | Ghostfire Gaming / Dungeon Dudes / 5e | `unclear` / `gated-copy` (`NM-04`) | 7 ch; 20–45/ch; Ch 2, 4, 7 `needs splitting` watch (faction city) | Official text-layer PDF → text parser | low | `global-template` |
| 3 | Scarlet Citadel (`scarlet-citadel`) | Kobold Press / 5e & ToV | `unclear` / `gated-copy` (`NM-05`) | 8 ch; 20–50/ch; Ch 3–7 `needs splitting` watch (mega-dungeon) | Official text-layer PDF → text parser | low | `global-template` |
| 4 | Keys from the Golden Vault (`golden-vault`) | WotC / D&D 5e (2023) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 13 ch; 12–25/ch; fits limits cleanly (short heist anthology) | Owner print/digital → structured parser | medium | `global-template` |
| 5 | Candlekeep Mysteries (`candlekeep-mysteries`) | WotC / D&D 5e (2021) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 17 ch; 10–22/ch; fits limits cleanly (1–2 session anthology) | Owner print/digital → structured parser | medium | `global-template` |
| 6 | Journeys Through the Radiant Citadel (`radiant-citadel`) | WotC / D&D 5e (2022) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 13 ch; 12–25/ch; fits limits cleanly (anthology + short gazetteers) | Owner print/digital → structured parser | medium | `global-template` |
| 7 | Dragon of Icespire Peak (`dragon-of-icespire-peak`) | WotC / D&D 5e (2019 Essentials Kit) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 4 ch; 15–35/ch; Ch 3 `needs splitting` watch (6 quests + handouts) | Owner print/digital (BYO pilot first) | low | `byo-only` |
| 8 | Ghosts of Saltmarsh (`ghosts-of-saltmarsh`) | WotC / D&D 5e (2019) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 7 ch; 15–35/ch; Ch 5 `needs splitting` watch (anthology) | Owner print/digital → structured parser | medium | `global-template` |
| 9 | Waterdeep: Dragon Heist (`waterdeep-dragon-heist`) | WotC / D&D 5e (2018) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 9 ch; 15–40/ch; Ch 2, 4, 9 `needs splitting` (gazetteer + 10-link chain) | Owner print/digital → structured parser | medium | `global-template` |
| 10 | The Wild Beyond the Witchlight (`wild-beyond-witchlight`) | WotC / D&D 5e (2021, 256 pp) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 5 ch; 25–55/ch; Ch 1–5 `needs splitting` (256 pp across 5 ch) | Owner print/digital → structured parser | medium | `global-template` |
| 11 | Phandelver and Below: The Shattered Obelisk (`shattered-obelisk`) | WotC / D&D 5e (2023) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 8 ch; 15–45/ch; Ch 3, 6, 8 `needs splitting` watch | Owner print/digital → structured parser | medium | `global-template` |
| 12 | Curse of Strahd (`curse-of-strahd`) | WotC / D&D 5e (2016 / 2020) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 13 ch; 15–60+/ch; Ch 4, 12, 13 `needs splitting` (Castle Ravenloft) | Owner print/digital → structured parser | medium | `global-template` |
| 13 | Dragonlance: Shadow of the Dragon Queen (`dragonlance-shadow-of-the-dragon-queen`) | WotC / D&D 5e (2022) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 7 ch; 20–40/ch; Ch 4, 6 `needs splitting` watch | Owner print/digital → structured parser | medium | `global-template` |
| 14 | Spelljammer: Light of Xaryxis (`spelljammer-light-of-xaryxis`) | WotC / D&D 5e (2022) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 4 ch (12 short book episodes condensed); 15–30/ch; fits limits | Owner print/digital → structured parser | medium | `global-template` |
| 15 | Tales from the Yawning Portal (`yawning-portal`) | WotC / D&D 5e (2017) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 7 ch; 20–65/ch; Ch 5, 6 `needs splitting` (Dead in Thay mega-dungeon) | Owner print/digital → structured parser | medium | `global-template` |
| 16 | Baldur's Gate: Descent into Avernus (`descent-into-avernus`) | WotC / D&D 5e (2019, 256 pp) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 5 ch; 25–60/ch; Ch 1, 3 `needs splitting` (~20 Avernus sites) | Owner print/digital → structured parser | high | `global-template` |
| 17 | Tomb of Annihilation (`tomb-of-annihilation`) | WotC / D&D 5e (2017, 256 pp) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 5 ch; 30–65/ch; Ch 2, 3, 5 `needs splitting` (hexcrawl + 6-level tomb) | Owner print/digital → structured parser | high | `global-template` |
| 18 | Icewind Dale: Rime of the Frostmaiden (`rime-of-the-frostmaiden`) | WotC / D&D 5e (2020, 320 pp) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 7 ch; 25–65/ch; Ch 1, 2, 7 `needs splitting` (320 pp; 10 towns) | Owner print/digital → structured parser | high | `global-template` |
| 19 | Princes of the Apocalypse (`princes-of-the-apocalypse`) | WotC / D&D 5e (2015) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 5 ch; 35–70/ch; Ch 3, 4, 5 `needs splitting` (4 cults + 4 nodes) | Owner print/digital → structured parser | high | `global-template` |
| 20 | Storm King's Thunder (`storm-kings-thunder`) | WotC / D&D 5e (2016) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 10 ch (12 book ch condensed); 20–65/ch; Ch 3 `needs splitting` (frontier sandbox) | Owner print/digital → structured parser | high | `global-template` |
| 21 | Out of the Abyss (`out-of-the-abyss`) | WotC / Green Ronin / D&D 5e (2015) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 17 ch; 15–45/ch; Ch 2, 4, 15 `needs splitting` watch | Owner print/digital → structured parser | high | `global-template` |
| 22 | Tyranny of Dragons (`tyranny-of-dragons`) | WotC / Kobold Press / D&D 5e (2014/2019) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 13 ch (17 book ch condensed); 15–40/ch; Ch 4, 12, 13 `needs splitting` watch | Owner print/digital → structured parser | high | `global-template` |
| 23 | Kingmaker (`kingmaker`) | Paizo / PF1e (2010) & 5e HC (2022) | `unclear` / `gated-copy` (`NM-03`) | 6 ch; 35–75/ch; Ch 1–6 `needs splitting` (6-book AP + kingdom rules) | Official text-layer PDF (5e HC) → text parser | medium | `global-template` |
| 24 | Rise of the Runelords (`rise-of-the-runelords`) | Paizo / PF1e (2007 / 2012 Anniv.) | `unclear` / `gated-copy` (`NM-03`) | 6 ch; 30–65/ch; Ch 1–6 `needs splitting` (6-book AP; 5e conversion) | Official text-layer PDF → text parser + 5e map | high | `global-template` |
| 25 | Curse of the Crimson Throne (`crimson-throne`) | Paizo / D&D 3.5e (2008) & PF1e HC (2016) | `unclear` / `gated-copy` (`NM-03`) | 6 ch; 30–65/ch; Ch 1–6 `needs splitting` (6-book AP) | Official text-layer PDF → text parser + 5e map | high | `global-template` |
| 26 | Hell's Rebels (`hells-rebels`) | Paizo / PF1e (2015–2016) | `unclear` / `gated-copy` (`NM-03`) | 6 ch; 30–65/ch; Ch 1–6 `needs splitting` (6-book AP) | Official text-layer PDF → text parser + 5e map | high | `global-template` |
| 27 | Wrath of the Righteous (`wrath-of-the-righteous`) | Paizo / PF1e Mythic (2013–2014) | `unclear` / `gated-copy` (`NM-03`) | 6 ch; 35–70/ch; Ch 1–6 `needs splitting` (Mythic subsystem) | Official text-layer PDF → text parser + 5e map | high | `global-template` |
| 28 | Red Hand of Doom (`red-hand-of-doom`) | WotC / D&D 3.5e (2006, 128 pp) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 5 ch; 20–40/ch; Ch 2, 4 `needs splitting` watch (3.5e conversion) | Text-layer/OCR PDF → parser + 5e map | high | `global-template` |
| 29 | Waterdeep: Dungeon of the Mad Mage (`mad-mage`) | WotC / D&D 5e (2018) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 13 ch (23 dungeon levels grouped); 35–80/ch; most ch `needs splitting` | Owner print/digital → heavy split parser | high | `global-template` |
| 30 | Return to the Temple of Elemental Evil (`return-to-temple-of-elemental-evil`) | WotC / D&D 3e (2001, 192 pp) | `proprietary` / `gated-copy` (`L-WOTC-FCP`; `NM-02`) | 5 grouped ch (8 book ch); 30–70/ch; Ch 2–5 `needs splitting` (mega-dungeon) | Text-layer/OCR PDF → heavy split parser | high | `global-template` |
| 31 | The Dark of Hot Springs Island (`hot-springs-island`) | Swordfish Islands LLC / OSR (doc misstates Sine Nomine) | `unclear` / `gated-copy` (`NM-08`) | 4 ch; 25–55/ch; Ch 1–4 `needs splitting` (hex sandbox) | Official text-layer PDF → text parser (fix doc first) | medium | `global-template` |
| 32 | The Keep on the Borderlands (`keep-on-the-borderlands`) | TSR B2 (1979 Basic); Goodman OAR #1 / 2024 WotC | `unclear` / `gated-copy` (`NM-09`) | 3 ch; 15–45/ch; Ch 2 `needs splitting` watch (24 caves) | 5e reprint PDF/print or OCR scan → parser | medium | `global-template` |
| 33 | The Lost City (`lost-city`) | TSR B4 (1982 Basic); Goodman OAR #4 / 2024 WotC | `unclear` / `gated-copy` (`NM-09`) | 4 ch; 15–35/ch; fits limits (partially keyed pyramid) | 5e reprint PDF/print or OCR scan → parser | medium | `global-template` |
| 34 | Expedition to the Barrier Peaks (`expedition-to-the-barrier-peaks`) | TSR S3 (1980 1e); Goodman OAR #3 / 2024 WotC | `unclear` / `gated-copy` (`NM-09`) | 6 ch; 15–40/ch; Ch 1–5 `needs splitting` watch | 5e reprint PDF/print or OCR scan → parser | medium | `global-template` |
| 35 | The Temple of Elemental Evil (`temple-of-elemental-evil`) | TSR T1–4 (1985 1e); Goodman OAR #6 | `unclear` / `gated-copy` (`NM-09`) | 6 ch; 30–75/ch; Ch 3–6 `needs splitting` (mega-dungeon) | 5e reprint PDF/print or OCR scan → heavy split | high | `global-template` |
| 36 | Planescape: Turn of Fortune's Wheel (`turn-of-fortunes-wheel`) | unknown in doc (doc misstates *Golden Vault*; see `NM-06`) | `unclear` / `gated-copy` (`NM-06`) | 14 ch in doc (3 named + 11 grouped); needs structure re-check | Owner print/digital (fix `docs/research/` first) | medium | `byo-only` |
| 37 | Courts of the Shadow Fey (`courts-of-the-shadow-fey`) | Kobold Press / 5e (orig. PF; doc misstates Frog God Games) | `unclear` / `gated-copy` (`NM-05`) | 4 ch; 25–50/ch; Ch 2–4 `needs splitting` watch | Official text-layer PDF (fix low-confidence doc first) | medium | `skip` |
| 38 | Against the Cult of the Reptile God (`against-the-cult-of-the-reptile-god`) | TSR N1 (1982 1e AD&D) | `unclear` / `gated-copy` (`NM-10`) | 3 ch; 12–30/ch; fits limits cleanly (short novice module) | Scan PDF → OCR + 1e-to-5e map | high | `skip` |
| 39 | Reavers of Harkenwold (`reavers-of-harkenwold`) | WotC / D&D 4e (2010; publisher omitted in doc) | `unclear` / `gated-copy` (`NM-10`) | 5 ch; 12–25/ch; fits limits (4e-to-5e stat conversion required) | Print / legacy PDF → parser + 4e-to-5e map | high | `skip` |
| 40 | Desert of Desolation (`desert-of-desolation`) | TSR I3–5 (1982–1987 1e; publisher omitted in doc) | `unclear` / `gated-copy` (`NM-10`) | 3 ch; 25–55/ch; Ch 1–3 `needs splitting` (3 modules compiled) | Scan PDF → OCR + heavy split | high | `skip` |
| 41 | Vault of the Drow (`vault-of-the-drow`) | TSR D1–3 (1978/1981 1e; publisher omitted in doc) | `unclear` / `gated-copy` (`NM-10`) | 4 ch; 25–55/ch; Ch 1–3 `needs splitting` (3 modules compiled) | Scan PDF → OCR + heavy split | high | `skip` |
| 42 | Queen of the Spiders (`queen-of-the-spiders`) | TSR GDQ1–7 (1986 1e; publisher omitted in doc) | `unclear` / `gated-copy` (`NM-10`) | 4 sampled ch (7 modules); 35–80/ch; Ch 1–4 `needs splitting` | Scan PDF → OCR + heavy split | high | `skip` |
| 43 | Night Below (`night-below`) | TSR (1995 2e boxed set; publisher omitted in doc) | `unclear` / `gated-copy` (`NM-10`) | 3 books; 40–90/ch; Books 1–3 `needs splitting` (3-book campaign) | Scan PDF → OCR + heavy split | high | `skip` |
| 44 | Return to the Tomb of Horrors (`return-to-the-tomb-of-horrors`) | TSR / WotC (1998 2e boxed set; publisher omitted in doc) | `unclear` / `gated-copy` (`NM-10`) | 3 ch; 25–55/ch; Ch 1–3 `needs splitting` (boxed set) | Scan PDF → OCR + heavy split | high | `skip` |
| 45 | Shackled City (`shackled-city`) | Paizo / *Dungeon* Mag #97–116 (2003–2007, WotC-licensed 3.5e) | `unclear` / `gated-copy` (`NM-11`) | 12/13 ch; 25–50/ch; Ch 1–12 `needs splitting` watch | Out-of-print mag / HC → OCR + 3.5e map | high | `skip` |
| 46 | Age of Worms (`age-of-worms`) | Paizo / *Dungeon* Mag #124–135 (2005–2006, WotC-licensed 3.5e) | `unclear` / `gated-copy` (`NM-11`) | 12 ch; 25–50/ch; Ch 1–12 `needs splitting` watch | Out-of-print mag → OCR + 3.5e map | high | `skip` |
| 47 | Savage Tide (`savage-tide`) | Paizo / *Dungeon* Mag #139–150 (2006–2007, WotC-licensed 3.5e) | `unclear` / `gated-copy` (`NM-11`) | 12 ch; 25–50/ch; Ch 1–12 `needs splitting` watch | Out-of-print mag → OCR + 3.5e map | high | `skip` |
| 48 | Empire of the Ghouls (`empire-of-the-ghouls`) | Kobold Press / 5e Midgard (doc misstates WotC *Radiant Citadel*) | `unclear` / `gated-copy` (`NM-07`) | 6 ch in doc (inferred from wrong product); structure invalid | Official text-layer PDF (blocked on doc rewrite) | high | `skip` |
| 49 | Points of Light (`points-of-light`) | WotC / D&D 4e setting philosophy (2008–2011; not a single module) | `unclear` / `gated-copy` (`NM-12`) | 3 generic sampled ch; no canonical adventure structure | Multiple 4e books (no single source) | high | `skip` |

---

## 5. Pilot Candidates (5 Pilots)

These 5 pilots cover all three ingestion/authoring paths under the two-stage strategy (with Stage 1 data ingestion unblocked for the single-user beta and Stage 2 allow-copy gating deferred to follow-up `NM-00`):
- **1 active `open-copy` `global-template` pilot** (`CC BY 4.0` baseline for `#847` Task 13);
- **1 conditional `open-copy` third-party PDF parser pilot** (*BF1: Morgansfort*, `skip` default until `NM-01` ShareAlike attribution is decided);
- **2 `gated-copy` `global-template` ingestion pilots** (1 WotC 5e + 1 third-party 5e text-layer PDF — unblocked for single-user beta Stage 1 ingestion; Stage 2 copy gate follows in `NM-00` before multi-user launch);
- **1 `byo-only` pilot** exercising `#853`/`#854` manual DM entry.

### Pilot 1 — Original 5e Starter Adventure on SRD 5.1/5.2 + Lazy GM Resource Document (`global-template`, `open-copy`)
- **License category & evidence:** `cc-by` (**CC BY 4.0**, non-ShareAlike; `open-copy`).
  - Wizards of the Coast, *Systems Reference Document 5.1 & 5.2 / 5.2.1*: https://www.dndbeyond.com/srd (checked `2026-12-07`), licensed under https://creativecommons.org/licenses/by/4.0/ (`L-WOTC-SRD`, `L-CCBY4`).
  - Michael E. Shea (Sly Flourish), *The Lazy GM's Resource Document*: https://slyflourish.com/lazy_gm_resource_document.html (checked `2026-12-07`), licensed under CC BY 4.0 (`L-SLY-CCBY`).
- **Why chosen:** Clean `open-copy` 5e-native baseline for `#847` Task 13; zero ShareAlike complexity, only requires an attribution notice, and remains freely copyable even after the Stage 2 allow-copy follow-up (`NM-00`) ships.
- **Shape & split plan:** Target 3–4 chapters (levels 1–3), 8–14 sections per chapter (`read-aloud`, `dm-notes`, `handout`), 400–1,800 chars/section — comfortably within `CHAPTER_SECTION_LIMITS` (`title <= 200`, `text <= 5000`, `<= 60` sections/chapter).
- **Conversion path & effort:** Owner authors structured Markdown/JSON directly into gitignored `content/adventures/<slug>/` (`low` effort).
- **Exercises covered:** `#847` CLI bundle importer (Task 13), `#846`/`#851` template copy split & DM-only guide UI, `#855` backport, and `open-copy` path verification.

### Pilot 2 — BF1: Morgansfort (*The Western Lands Campaign*) (`skip` default; `global-template` / `open-copy` if `NM-01` approved)
- **License category & evidence:** `cc-by` (**CC BY-SA 4.0** on current 2nd Edition / 4e-era releases; earlier legacy releases used OGL 1.0a; `open-copy` once `NM-01` attribution/ShareAlike handling is decided).
  - Basic Fantasy Project (Chris Gonnerman), *BF1: Morgansfort (The Western Lands Campaign)* listed on https://www.basicfantasy.org/downloads (checked `2026-12-07` / `2026-12-08`), distributed under https://creativecommons.org/licenses/by-sa/4.0/ (`L-BFRPG-CCBYSA`, `L-CCBYSA4`). Interior artist artwork is excluded from CC BY-SA 4.0 (irrelevant for plain-text Chapter Guides); importer must verify the CC BY-SA 4.0 license header on the downloaded release file before import.
- **Why chosen:** Names a concrete, pre-written starter campaign module distributed in clean text-layer PDF/ODT formats to validate an automated document-to-section-JSON parser for `open-copy` content (pending `NM-01` attribution decision). *(Note: Cairn's core rules text at https://cairnrpg.com is also CC BY-SA 4.0, `L-CAIRN-CCBYSA`, but any third-party or standalone Cairn adventure requires its own per-module license verification and is not selected here.)*
- **Shape & split plan:** Compact borderland keep + starter dungeon module (~30–40 pages; exact page/section counts verified at import time) maps cleanly to 3–4 chapters (base keep/rumors + 2–3 dungeon/wilderness areas) at an estimated 15–30 sections/chapter. Any room key >3,500 chars splits into separate `read-aloud` and tactical `dm-notes` blocks so every section stays under `5000` chars and `60` sections/chapter.
- **Conversion path & effort:** Parse owner-downloaded text-layer PDF/ODT of *BF1: Morgansfort* locally (confirming CC BY-SA 4.0 header and stripping artwork), map SRD 5e monster IDs, emit gitignored `#847` JSON bundle (`medium` effort).
- **Exercises covered:** `#847` automated PDF/ODT-to-bundle parser, attribution notice rendering, `#855` backport.

### Pilot 3 — Lost Mine of Phandelver (`lost-mine-of-phandelver`, `global-template` / `gated-copy`)
- **License category & evidence:** `proprietary` (Wizards of the Coast, *D&D 5e Starter Set*, 2014; `gated-copy`). WotC Fan Content Policy (https://company.wizards.com/en/legal/fancontentpolicy, checked `2026-12-07`, `L-WOTC-FCP`) forbids open redistribution; copy access will be enforced by the Stage 2 allow-copy gate follow-up (`NM-00`) before multi-user launch.
- **Why chosen:** Cleanest commercial WotC 5e module in the 49-module catalog: 64 pages, exact 1:1 4-part chapter match with `seedCampaignTemplates.ts`, levels 1–5, and 100% SRD inline monsters. Ideal first commercial 5e Stage 1 ingestion pilot.
- **Shape & split plan:** 4 chapters (`Part 1: Goblin Arrows` through `Part 4: Wave Echo Cave`). Parts 1, 2, and 4 estimate 12–25 sections/chapter. **Part 3: The Spider's Web** covers 6 frontier side-locations (`needs splitting` watch): split per site (1 `read-aloud` arrival + 2–4 `dm-notes` encounter/NPC cards = ~25–35 sections total, safely under `60`).
- **Conversion path & effort:** Parse owner-supplied local source into gitignored `content/adventures/lost-mine-of-phandelver/` JSON bundle (`low` effort for 64 pp), import via `#847` for single-user beta, and tag `gated-copy` for the Stage 2 allow-copy follow-up (`NM-00`).
- **Exercises covered:** `#847` commercial bundle ingest, `#855` backport to existing template-based campaigns, sandbox `needs splitting` parser rules.

### Pilot 4 — Dungeons of Drakkenheim (`drakkenheim`, `global-template` / `gated-copy`)
- **License category & evidence:** `unclear` / `gated-copy` (`NM-04`; Ghostfire Gaming / Dungeon Dudes, commercial 5e book using OGL mechanics with proprietary setting/prose; https://ghostfiregaming.com and http://opengamingfoundation.org/ogl.html, checked `2026-12-07`).
- **Why chosen:** Represents the large tier of modern third-party 5e campaigns distributed as official **text-layer PDFs** (alongside Kobold Press's `scarlet-citadel` and Paizo's `kingmaker` 5e HC). Proves the reusable PDF-to-section-JSON parser works cleanly across commercial third-party layouts.
- **Shape & split plan:** 7 chapters (`Arrival in Drakkenheim` through `The Hollow Sovereign`), 20–45 est. sections/chapter; Ch 2 (`The City Streets`), Ch 4 (`The Factions War`), and Ch 7 (`The Hollow Sovereign`) are `needs splitting` watches — group city sites and faction hooks into concise `dm-notes` + `read-aloud` blocks to stay under `60` sections/chapter and `5000` chars/section.
- **Conversion path & effort:** Run local text-layer PDF parser on owner's purchased PDF into gitignored `content/adventures/drakkenheim/` (`low` effort), import via `#847` for single-user beta, and tag `gated-copy` for the Stage 2 follow-up (`NM-00`).
- **Exercises covered:** Reusable local text-layer PDF parser, multi-chapter faction campaign splitting, `#847` ingestion of third-party 5e campaigns.

### Pilot 5 — Dragon of Icespire Peak (`dragon-of-icespire-peak`, `byo-only` pilot role; eligible for `gated-copy` later)
- **License category & evidence:** `proprietary` (Wizards of the Coast, *D&D 5e Essentials Kit*, 2019; https://company.wizards.com/en/legal/fancontentpolicy, checked `2026-12-07`, `L-WOTC-FCP`).
- **Why chosen:** Exercises `#853`/`#854` per-DM manual authoring of **original DM-written** quest summaries, session notes, and custom player handouts — specifically validating the un-entitled DM experience when a `gated-copy` template copies chapter headers without sections — across 15 modular job-board quests in 4 clean tier chapters.
- **Shape & split plan:** 4 chapters (`Phandalin Job Board`, `Mid-Range Quests`, `Advanced Quests`, `Icespire Hold`), ~15–35 sections/chapter (1 original `handout` summary + 1 `read-aloud` intro + 2–3 `dm-notes` per quest). `Ch 3: Advanced Quests` (6 quests) is a `needs splitting` watch if keyed room-by-room.
- **Conversion path & effort:** Per-DM authoring of original notes/summaries via `#853`/`#854` (`low` effort per quest; reproducing or pushing verbatim publisher text/handouts to players is tracked in `NM-00` and is not claimed risk-free); can also be ingested as a `gated-copy` bundle for single-user beta.
- **Exercises covered:** `#853` guide write API, `#854` DM editing UI, `handout` Push-to-Players scene workflow (with original DM text), and BYO fallback UX for gated templates.

---

## 6. Needs Maintainer

Ordered by impact (Stage 2 allow-copy gate blocker first, then attribution, catalog policy records, metadata bugs, and legacy OCR scope). Every entry includes all six required fields `(a)`–`(f)` plus `Decision:`.

### NM-00 — Allow-Copy License Gate & Publisher-Text Sharing Policy (Follow-Up Before Multi-User Launch)
- **(a) Item:** All 49 catalog modules (`gated-copy` tier, including Pilots 3 & 4), `POST /api/campaigns/global/[id]/copy`, and `Push to players` sharing of publisher-sourced text/handouts — **Triggers #1, #6, #10** (legal/access-control boundary at copy time and player distribution).
- **(b) What is unclear:** Currently `POST /api/campaigns/global/[id]/copy` (`openspec/specs/chapter-guide/spec.md`) copies `chapters.sections` into `campaignGuides` for *any authenticated user* with no license/entitlement check, and pushing verbatim commercial publisher prose/handouts to other players is legally distinct from original private DM notes. This is acceptable during single-user beta ingestion, but must be resolved via a follow-up allow-copy gate before opening the app to additional users.
- **(c) Evidence:** `openspec/specs/chapter-guide/spec.md` (template copy requirement); https://company.wizards.com/en/legal/fancontentpolicy , https://paizo.com/communityuse , http://opengamingfoundation.org/ogl.html (checked `2026-12-07`).
- **(d) Options:**
  1. **Owner/admin-only sections on copy (strictest):** `CampaignTemplate` stores `guideCopyPolicy: 'open' | 'owner-only' | 'allowlist'`; un-entitled users still copy chapter metadata (`title`, `order`, `description`, `levelRange`, `location`) but `sections` are omitted so they use `#853`/`#854` BYO entry.
  2. **Per-user entitlement allowlist:** Owner grants specific user IDs/roles copy access to a `gated-copy` template's sections (plus Option 1 fallback for everyone else).
  3. **Single-tenant / private-instance mode:** Keep app access restricted to the owner during beta and gate `gated-copy` templates via an environment flag (`ALLOW_GATED_GUIDE_COPY=false` by default) when expanding.
- **(e) Recommended default:** Defer implementation to a follow-up issue before multi-user launch (recommended design for that follow-up: `guideCopyPolicy: 'open' | 'owner-only' | 'allowlist'`, defaulting non-open templates to `'owner-only'`, stripping `sections` on copy for un-entitled callers — never defaulting `proprietary`/`unclear` templates to `'open'`).
- **(f) Maintainer action:** No further action required for this research PR; open the follow-up allow-copy gate issue before enabling multi-user access.
- **Decision:** Deferred to follow-up work; not part of `#856` or Stage 1 ingestion because this is currently a single-user beta (`2026-12-08`).

### NM-01 — ShareAlike (`CC BY-SA 4.0`) Attribution & Notice Handling for Pilot 2 (*BF1: Morgansfort*)
- **(a) Item:** *BF1: Morgansfort (The Western Lands Campaign)* (`basicfantasy.org`, current CC BY-SA 4.0 release) — **Trigger #6** (legal judgment call: ShareAlike attribution/notice display on adapted guide data).
- **(b) What is unclear:** *BF1: Morgansfort* allows free redistribution and adaptation under CC BY-SA 4.0 (excluding third-party interior artwork), but adapted text must carry attribution and a CC BY-SA 4.0 notice. `CampaignTemplate` does not yet have a `licenseAttribution` metadata field rendered in the UI.
- **(c) Evidence:** https://creativecommons.org/licenses/by-sa/4.0/ and https://www.basicfantasy.org/downloads (checked `2026-12-07` / `2026-12-08`).
- **(d) Options:** (1) Approve CC BY-SA 4.0 pilots with explicit per-template attribution + CC BY-SA 4.0 notice; (2) Restrict `open-copy` templates strictly to non-ShareAlike `CC BY 4.0` (Pilot 1 only); (3) Defer CC BY-SA 4.0 pilots until `licenseAttribution` is added to `CampaignTemplate`.
- **(e) Recommended default:** Option (3) / `skip` for initial `#847` Task 13 (ship Pilot 1 under `CC BY 4.0` first, then enable Pilot 2 once `licenseAttribution` exists).
- **(f) Maintainer action:** Reply on PR `#858`: `"approve NM-01 option 1"`, `"approve NM-01 option 2"`, or `"approve NM-01 default"`.
- **Decision:** *(pending maintainer reply)*

### NM-02 — Commercial WotC 5e & 3e/3.5e Catalog Modules (23 modules) — Ingest Under `gated-copy`
- **(a) Item:** 23 verified commercial Wizards of the Coast modules (`lost-mine-of-phandelver`, `dragon-of-icespire-peak`, `wild-beyond-witchlight`, `waterdeep-dragon-heist`, `curse-of-strahd`, `tomb-of-annihilation`, `descent-into-avernus`, `rime-of-the-frostmaiden`, `shattered-obelisk`, `ghosts-of-saltmarsh`, `yawning-portal`, `golden-vault`, `candlekeep-mysteries`, `radiant-citadel`, `dragonlance-shadow-of-the-dragon-queen`, `spelljammer-light-of-xaryxis`, `princes-of-the-apocalypse`, `storm-kings-thunder`, `out-of-the-abyss`, `tyranny-of-dragons`, `mad-mage`, `red-hand-of-doom`, `return-to-temple-of-elemental-evil`) — **Triggers #3, #10** (purchased/paywalled commercial sources; copy-stage gating required).
- **(b) What is unclear:** Commercial WotC modules cannot be `open-copy` and require legally owned local sources (no D&D Beyond automated scraping or login bypasses). Under the 2026-12-08 policy, they target `global-template` ingestion now for the single-user beta (tagged `gated-copy` for the `NM-00` follow-up, with `dragon-of-icespire-peak` held as the `#853`/`#854` BYO pilot first).
- **(c) Evidence:** https://company.wizards.com/en/legal/fancontentpolicy and https://www.dndbeyond.com/srd (checked `2026-12-07`).
- **(d) Options:** (1) Ingest from owner-supplied local sources for single-user beta and tag `gated-copy` for follow-up `NM-00` (22 `global-template` + 1 `byo-only` pilot); (2) Keep all 23 `byo-only` without `#847` ingestion.
- **(e) Recommended default:** Option (1) — ingest for single-user beta and tag `gated-copy` (never `open-copy`; source files remain local & gitignored).
- **(f) Maintainer action:** Resolved by 2026-12-08 directive; no further action needed for this PR.
- **Decision:** Ingest all parseable sources into templates for single-user beta; Stage 2 allow-copy gate deferred to follow-up before multi-user launch (`2026-12-08`).

### NM-03 — Paizo Pathfinder Adventure Paths (5 modules) — Mixed OGL/ORC vs Product Identity
- **(a) Item:** `kingmaker`, `rise-of-the-runelords`, `crimson-throne`, `hells-rebels`, `wrath-of-the-righteous` — **Triggers #2, #6, #9, #10** (edition splits on `kingmaker` PF1e/5e and `crimson-throne` 3.5e/PF1e; mixed OGL 1.0a mechanics + Paizo Product Identity prose; CUP non-commercial limits).
- **(b) What is unclear:** Each Paizo AP's OGL 1.0a / ORC declaration designates specific Open Game Content while reserving adventure prose and Golarion lore as Product Identity / Reserved Material (per-book OGC declarations are inside paywalled volumes and not inspected here); official Paizo PDFs have clean text layers suitable for local parsing for single-user beta (`kingmaker` 2022 5e HC requires no rules conversion; the other 4 require PF1e-to-5e mapping), tagged `gated-copy` for the `NM-00` follow-up.
- **(c) Evidence:** https://paizo.com/communityuse , https://paizo.com/licenses , https://paizo.com/orclicense , http://opengamingfoundation.org/ogl.html (checked `2026-12-07`).
- **(d) Options:** (1) Ingest from owner-purchased Paizo text-layer PDFs for single-user beta tagged `gated-copy` (prioritizing `kingmaker` 5e HC first); (2) Keep `byo-only` or `skip`.
- **(e) Recommended default:** Option (1) — ingest for single-user beta tagged `gated-copy` (never `open-copy`).
- **(f) Maintainer action:** Resolved by 2026-12-08 directive; no further action needed for this PR.
- **Decision:** Ingest all parseable sources into templates for single-user beta; Stage 2 allow-copy gate deferred to follow-up before multi-user launch (`2026-12-08`).

### NM-04 — Ghostfire Gaming / Dungeon Dudes (*Dungeons of Drakkenheim*) — No Blanket Redistribution Policy
- **(a) Item:** `drakkenheim` — **Triggers #3, #5, #9, #10** (commercial paywalled 5e book; OGL mechanics mixed with proprietary Drakkenheim setting/prose; no public blanket redistribution policy found).
- **(b) What is unclear:** Commercial 5e PDF with clean text layer; cannot be `open-copy` without written permission from Ghostfire Gaming, so it is tagged `gated-copy` for the `NM-00` follow-up while unblocked for single-user beta ingestion.
- **(c) Evidence:** https://ghostfiregaming.com and http://opengamingfoundation.org/ogl.html (checked `2026-12-07`).
- **(d) Options:** (1) Ingest owner's purchased PDF as Pilot 4 for single-user beta tagged `gated-copy`; (2) Keep `byo-only`; (3) Maintainer contacts Ghostfire Gaming for written grant (researcher will not).
- **(e) Recommended default:** Option (1) — ingest as Pilot 4 tagged `gated-copy` (never `open-copy`).
- **(f) Maintainer action:** Resolved by 2026-12-08 directive; no further action needed for this PR.
- **Decision:** Ingest all parseable sources into templates for single-user beta; Stage 2 allow-copy gate deferred to follow-up before multi-user launch (`2026-12-08`).

### NM-05 — Kobold Press Commercial 5e Adventures (`scarlet-citadel`, `courts-of-the-shadow-fey`)
- **(a) Item:** `scarlet-citadel`, `courts-of-the-shadow-fey` — **Triggers #2, #3, #9, #11** (5e vs Pathfinder / Tales of the Valiant edition differences; OGL/BFRD rules vs proprietary adventure text; `docs/research/courts-of-the-shadow-fey.md` also misattributes the original Pathfinder release to Frog God Games and has low-confidence reconstructed chapters).
- **(b) What is unclear:** Commercial Kobold Press adventure books are copyrighted Product Identity behind paywalls (requiring `gated-copy` via `NM-00`), and `courts-of-the-shadow-fey.md` needs its chapter outline verified before ingestion.
- **(c) Evidence:** https://koboldpress.com and http://opengamingfoundation.org/ogl.html (checked `2026-12-07`).
- **(d) Options:** (1) Ingest `scarlet-citadel` from owner's text-layer PDF for single-user beta tagged `gated-copy`; hold `courts-of-the-shadow-fey` as `skip` until its `docs/research/` chapter outline is corrected; (2) Ingest both after fixing `courts-of-the-shadow-fey.md`.
- **(e) Recommended default:** Option (1) — `global-template` (`gated-copy`) for `scarlet-citadel`, `skip` for `courts-of-the-shadow-fey` until metadata fix.
- **(f) Maintainer action:** Reply `"approve NM-05 default"` on PR `#858` (and confirm follow-up metadata cleanup for `courts-of-the-shadow-fey.md`).
- **Decision:** Ingest policy decided (`2026-12-08`, allow-copy gate deferred to follow-up `NM-00`); `courts-of-the-shadow-fey.md` metadata cleanup pending maintainer reply.

### NM-06 — `turn-of-fortunes-wheel` Metadata Conflict in `docs/research/`
- **(a) Item:** `turn-of-fortunes-wheel` — **Triggers #3, #7, #11** (metadata discrepancy in `docs/research/turn-of-fortunes-wheel.md`).
- **(b) What is unclear:** `docs/research/turn-of-fortunes-wheel.md` omits the publisher and claims the adventure is included in *Keys from the Golden Vault* (2022) with 14 chapters (`Hirelings & Heroes`, `Keys to the Vault`, etc.), conflicting with `docs/research/golden-vault.md`. Commercial product verification sits behind purchase/paywall and outside `#856`'s `dndbeyond.com` SRD/legal-only lookup scope.
- **(c) Evidence:** https://company.wizards.com/en/legal/fancontentpolicy (checked `2026-12-07`; WotC commercial baseline); internal discrepancy between `docs/research/turn-of-fortunes-wheel.md` and `docs/research/golden-vault.md`.
- **(d) Options:** (1) Keep `byo-only` (`gated-copy`) until `docs/research/turn-of-fortunes-wheel.md` and its catalog chapters are fixed, then ingest; (2) `skip` until corrected.
- **(e) Recommended default:** `byo-only` until `docs/research/turn-of-fortunes-wheel.md` is fixed (then eligible for `gated-copy` ingestion).
- **(f) Maintainer action:** Reply `"approve NM-06 default"`, confirm the canonical source product (*Planescape: Adventures in the Multiverse*), and confirm opening a cleanup issue for `docs/research/turn-of-fortunes-wheel.md`.
- **Decision:** *(pending maintainer reply)*

### NM-07 — `empire-of-the-ghouls` Wrong Publisher & Product Attribution in `docs/research/`
- **(a) Item:** `empire-of-the-ghouls` — **Triggers #3, #7, #9, #11** (wrong publisher/product in `docs/research/empire-of-the-ghouls.md`).
- **(b) What is unclear:** `docs/research/empire-of-the-ghouls.md` erroneously describes this as a 2022 WotC adventure inside *Journeys Through the Radiant Citadel* with inferred Radiant Citadel chapters, whereas *Empire of the Ghouls* is a commercial Kobold Press 5e Midgard campaign (levels 1–13). Ingesting against the current catalog chapter skeleton would map the wrong book to the wrong chapters.
- **(c) Evidence:** https://koboldpress.com (checked `2026-12-07`); `docs/research/empire-of-the-ghouls.md`.
- **(d) Options:** (1) `skip` ingestion until the catalog template and `docs/research/empire-of-the-ghouls.md` are rewritten for Kobold Press's actual chapters, then ingest via text-layer PDF under `gated-copy`; (2) Drop from catalog.
- **(e) Recommended default:** `skip` until rewritten (then `gated-copy` ingestion).
- **(f) Maintainer action:** Reply `"approve NM-07 default"` and confirm filing a cleanup issue to rewrite `docs/research/empire-of-the-ghouls.md`.
- **Decision:** *(pending maintainer reply)*

### NM-08 — `hot-springs-island` Wrong Publisher Attribution in `docs/research/`
- **(a) Item:** `hot-springs-island` — **Triggers #3, #7, #11** (wrong publisher/author in `docs/research/hot-springs-island.md`).
- **(b) What is unclear:** `docs/research/hot-springs-island.md` attributes *The Dark of Hot Springs Island* to Sine Nomine Publishing / Kevin Crawford (2015), whereas `swordfishislands.com` confirms it is published and copyrighted by Swordfish Islands LLC (Jacob Hurst, Evan Peterson, Donnie Garcia). Official PDF has a clean text layer suitable for `gated-copy` ingestion once attribution is corrected.
- **(c) Evidence:** https://www.swordfishislands.com (checked `2026-12-07`); `docs/research/hot-springs-island.md`.
- **(d) Options:** (1) Fix attribution in `docs/research/hot-springs-island.md` and ingest from owner's text-layer PDF tagged `gated-copy`; (2) `skip`.
- **(e) Recommended default:** Option (1) — `global-template` (`gated-copy` after attribution fix).
- **(f) Maintainer action:** Reply `"approve NM-08 default"` or `"approve NM-08 skip"` on PR `#858`.
- **Decision:** *(pending maintainer reply)*

### NM-09 — Classic TSR Modules with Multi-Publisher / Multi-Edition 5e Remasters (4 modules)
- **(a) Item:** `keep-on-the-borderlands` (B2), `lost-city` (B4), `expedition-to-the-barrier-peaks` (S3), `temple-of-elemental-evil` (T1–4) — **Triggers #2, #7, #8** (multiple editions across TSR 1e/Basic scan PDFs, Goodman Games *Original Adventures Reincarnated* 5e reprints, and WotC 2024 *Quests from the Infinite Staircase* / *Heroes of the Borderlands*; original publisher omitted in some docs).
- **(b) What is unclear:** Which edition should be the canonical ingestion source: the modern 5e text-layer/print remasters (far easier to parse and already 5e) or OCR of the original 1979–1985 TSR booklets.
- **(c) Evidence:** https://company.wizards.com/en/legal/fancontentpolicy (checked `2026-12-07`; all editions are commercial/`gated-copy`).
- **(d) Options:** (1) Target the modern 5e remaster editions tagged `gated-copy` (avoiding OCR + 1e conversion); (2) OCR original TSR scans; (3) `skip` all four.
- **(e) Recommended default:** Option (1) — `global-template` (`gated-copy`) targeting 5e remaster sources.
- **(f) Maintainer action:** Reply `"approve NM-09 option 1 (5e remasters)"`, `"option 2 (OCR originals)"`, or `"skip all four"` on PR `#858`.
- **Decision:** *(pending maintainer reply)*

### NM-10 — Legacy TSR 1e/2e & WotC 4e Scan-Only Modules (7 modules)
- **(a) Item:** `against-the-cult-of-the-reptile-god` (N1), `desert-of-desolation` (I3–5), `vault-of-the-drow` (D1–3), `queen-of-the-spiders` (GDQ1–7), `night-below` (2e), `return-to-the-tomb-of-horrors` (2e), `reavers-of-harkenwold` (4e) — **Triggers #3, #7, #8** (paywalled legacy editions; publisher omitted in `docs/research/*.md` for 6 of 7; legacy TSR PDFs are primarily image scans requiring OCR + 1e/2e/4e-to-5e conversion).
- **(b) What is unclear:** Whether investing in an OCR + cross-edition conversion pipeline for image-only TSR/4e scans is worth the high effort compared to ingesting the 34 clean text-layer / 5e modules first.
- **(c) Evidence:** https://company.wizards.com/en/legal/fancontentpolicy (checked `2026-12-07`; all are commercial/`gated-copy`).
- **(d) Options:** (1) `skip` in Wave 1 (revisit only if an OCR parser is built later); (2) Build an OCR pipeline and ingest all 7 tagged `gated-copy`.
- **(e) Recommended default:** `skip` for Wave 1 (defer behind the 34 clean text-layer modules).
- **(f) Maintainer action:** Reply `"approve NM-10 skip Wave 1"` or `"include OCR Wave 2"` on PR `#858`.
- **Decision:** *(pending maintainer reply)*

### NM-11 — *Dungeon* Magazine Adventure Paths (3 modules) — Split Publisher Rights & Out-of-Print Format
- **(a) Item:** `shackled-city`, `age-of-worms`, `savage-tide` — **Triggers #2, #6, #7, #8** (published by Paizo in *Dungeon* magazine #97–150 under a time-limited 3.5e license from WotC; out-of-print magazine issues + 2007 HC for *Shackled City*).
- **(b) What is unclear:** Rights are split between WotC and Paizo, no official 5e or clean digital text edition exists, and ingesting 12-issue magazine runs requires heavy OCR + 3.5e-to-5e conversion.
- **(c) Evidence:** https://company.wizards.com/en/legal/fancontentpolicy and https://paizo.com/licenses (checked `2026-12-07`).
- **(d) Options:** (1) `skip` all three for Wave 1; (2) Queue behind an OCR + 3.5e converter tagged `gated-copy`.
- **(e) Recommended default:** `skip` all three for Wave 1.
- **(f) Maintainer action:** Reply `"approve NM-11 skip Wave 1"` on PR `#858`.
- **Decision:** *(pending maintainer reply)*

### NM-12 — `points-of-light` Is a 4e Setting Concept, Not a Single Adventure
- **(a) Item:** `points-of-light` — **Triggers #7, #11** (publisher omitted in doc; not an individual published adventure module).
- **(b) What is unclear:** `docs/research/points-of-light.md` describes the 4e Nentir Vale campaign philosophy across multiple 2008–2011 sourcebooks with two different placeholder 3-chapter tables rather than a parseable adventure source.
- **(c) Evidence:** None found for a single module titled *Points of Light* on `wizards.com` / `dndbeyond.com` (checked `2026-12-07`); `docs/research/points-of-light.md`.
- **(d) Options:** (1) `skip` for ingestion; (2) Repurpose as an owner-authored CC BY 4.0 starter template later.
- **(e) Recommended default:** `skip`.
- **(f) Maintainer action:** Reply `"approve NM-12 skip"` on PR `#858`.
- **Decision:** *(pending maintainer reply)*

---

## 7. Risks and Remaining Open Questions

### Risks
- **Ungated copy leakage if opened to multiple users before `NM-00` follow-up ships:** `POST /api/campaigns/global/[id]/copy` currently copies `chapters.sections` for any authenticated user without checking template licensing (`openspec/specs/chapter-guide/spec.md`). Safe during single-user beta, but exposing a database containing `gated-copy` bundles to additional users before shipping the Stage 2 allow-copy follow-up would expose copyrighted adventure text. **Mitigation:** Keep the app single-user during Stage 1 ingestion and ship the `NM-00` allow-copy gate follow-up before multi-user launch.
- **Unlawful or ToS-violating source acquisition:** "Load all content possible" must still rely strictly on legally owned local sources (owner's purchased PDFs, print-to-text, or open-license files) kept gitignored under `content/adventures/*` — never automated paywall/login scraping, DRM circumvention, pirated mirrors, or committing copyrighted prose to git.
- **ShareAlike (`CC BY-SA 4.0`) attribution discipline:** Pilot 2 (*BF1: Morgansfort*) requires verifying the CC BY-SA 4.0 release header and carrying attribution and a CC BY-SA 4.0 notice on adapted guide data (`NM-01`).
- **Catalog metadata drift in `docs/research/*.md`:** Four existing research files (`empire-of-the-ghouls.md`, `hot-springs-island.md`, `turn-of-fortunes-wheel.md`, `courts-of-the-shadow-fey.md`) have wrong publisher or source-book metadata; running a parser against their current chapter skeletons will misalign chapters until corrected.
- **Chapter section cap pressure (`60` sections / `5000` chars) and OCR error rates:** 256–320+ page 5-chapter books (`tomb-of-annihilation`, `descent-into-avernus`, `wild-beyond-witchlight`, `princes-of-the-apocalypse`) and mega-dungeons (`mad-mage`, `temple-of-elemental-evil`, `night-below`) require deterministic chunking/consolidation in the parser so generated bundles pass `CHAPTER_SECTION_LIMITS`; image-only TSR scans and out-of-print magazine runs (ranks 38–47) carry high OCR cleanup cost.

### Remaining Open Questions
- **Exact Stage 2 allow-copy enforcement rule (`NM-00`):** Should un-entitled users copying a `gated-copy` template receive the campaign chapters *without* `sections` (falling back cleanly to `#853`/`#854` manual BYO entry), or be blocked from copying the template altogether? (Recommended: strip `sections` on copy and show a subtle UI note that guide sections require entitlement/manual entry.)
- **Template-level `licenseAttribution` metadata (`NM-01`):** Should `CampaignTemplate` carry `{ licenseCategory, guideCopyPolicy, attributionText, sourceUrl }` in the same schema update as `NM-00`? (Recommended: yes — one clean schema addition covers both Stage 2 copy gating and CC BY / CC BY-SA attribution.)
- **Wave 2 OCR priority (`NM-10`, `NM-11`):** After the 34 clean text-layer/5e modules, is building an OCR pipeline for the 10 scan-only/magazine modules desired, or should they remain `skip`?

---

## 8. Next-Step Proposals (Candidate Follow-Up Issues — Not Created Here)

1. **Build local source-to-bundle parser CLI (Markdown / HTML / text-layer PDF → `#847` JSON):** Accept legally owned local files in gitignored `content/adventures/<slug>/raw/`, classify blocks into `read-aloud` / `dm-notes` / `handout`, enforce `CHAPTER_SECTION_LIMITS` (`title <= 200`, `text <= 5000`, `<= 60` sections/chapter) with deterministic splitting, and emit validated `#847` bundle JSON — validated on Pilots 3 (`lost-mine-of-phandelver`) and 4 (`drakkenheim`), plus Pilot 2 (*BF1: Morgansfort* PDF/ODT) once `NM-01` is confirmed.
2. **Author and import Pilot 1 (`#847` Task 13 open-license bundle):** Create a 3–4 chapter `CC BY 4.0` (`open-copy`) starter adventure bundle built on WotC SRD 5.1/5.2 + *Lazy GM's Resource Document* in gitignored `content/adventures/`, import via `#847`, and verify `#855` backport.
3. **Exercise `#853`/`#854` BYO manual entry with Pilot 5 (`dragon-of-icespire-peak`):** Validate DM manual authoring of original `handout` quest cards + `read-aloud` blocks.
4. **Fix publisher/product metadata errors in 4 existing `docs/research/*.md` files:** Correct `empire-of-the-ghouls.md` (Kobold Press Midgard, not WotC *Radiant Citadel*), `hot-springs-island.md` (Swordfish Islands LLC, not Sine Nomine), `turn-of-fortunes-wheel.md` (WotC *Planescape*, not *Golden Vault*), and `courts-of-the-shadow-fey.md` (Kobold Press / Open Design, not Frog God Games) before ingesting those 4 modules.
5. **[Follow-up before multi-user launch] Implement Stage 2 Allow-Copy License Gate & Template Attribution (`NM-00` + `NM-01`):** Add `guideCopyPolicy` (`'open' | 'owner-only' | 'allowlist'`), `licenseCategory`, and optional `licenseAttribution` metadata to `CampaignTemplate`; update `POST /api/campaigns/global/[id]/copy` (and `#855` backport) to enforce `guideCopyPolicy` before opening the app beyond single-user beta.
