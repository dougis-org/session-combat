# Chapter Guide Content Discovery (Research)

> **Status:** Research complete; awaiting maintainer sign-off via PR approval before any `#847` bundle import or `#853`/`#854` authoring starts.
> **Issue:** `#856` (refs `#846`, PR `#851`, `#847`, `#853`, `#854`, `#855`).
> **Disclaimer:** This document records sourced license terms, structural shape estimates, and legal risk levels for engineering planning; it is not formal legal advice. No adventure prose, boxed text, screenshots, or bundle payloads were downloaded, quoted, or committed.

---

## 1. Summary and Recommendation

### Key Finding

**None of the 49 commercial modules cataloged in `docs/research/*.md` may be shipped as a copyright-clean global template.** Every module in the existing catalog is either commercial all-rights-reserved (`proprietary` — 23 verified Wizards of the Coast titles) or blocked by mixed open/proprietary licensing, edition/reprint splits, unverified/conflicting publisher metadata, scan-only legacy distribution, or missing redistribution grants (`unclear` — 26 titles, all escalated in [Section 6](#6-needs-maintainer)). Even where a commercial publisher uses OGL 1.0a or ORC for mechanical stat blocks, adventure prose, boxed read-aloud text, storyline, and setting lore remain proprietary Product Identity or Reserved Material.

Therefore:
- **Global templates (`#847` owner-run gitignored bundles):** Must use **freely-licensed external sources** (CC-BY-4.0 / CC-BY-SA-4.0 / public domain / explicit publisher grants) rather than the 49 commercial catalog modules.
- **Per-DM manual entry (`#853` write API / `#854` editing UI):** Commercial catalog modules are **BYO-only** (a DM types or pastes their own session notes/read-aloud snippets from copies they legally own) or **skip** (for mega-dungeons, non-adventure settings, or poorly matched multi-edition legacy paths).

### Recommended Pilot List (5 Pilots — Stop Condition Reached)

| # | Pilot Candidate | Source Origin | License Category | Recommendation | Exercises |
|---|---|---|---|---|---|
| 1 | **SRD 5.1/5.2 + Lazy GM CC-BY Starter Adventure** *(owner-authored on CC-BY-4.0 base)* | External free-license source | `cc-by` (CC-BY-4.0) | `global-template` | `#847` Task 13 first real bundle, `#846`/`#851` split-on-copy & DM guide UI, `#855` backport |
| 2 | **Basic Fantasy RPG 4th Edition Starter Module** (`basicfantasy.org`) | External free-license source | `cc-by` (CC-BY-SA-4.0; ShareAlike review in `NM-01`) | `skip` *(default until `NM-01`; `global-template` if approved)* | `#847` third-party open-license PDF-to-JSON conversion, attribution notice, `#855` backport |
| 3 | **Cairn Official / SRD-Compatible Starter Module** (`cairnrpg.com`) | External free-license source | `cc-by` (CC-BY-SA-4.0; ShareAlike review in `NM-01`) | `skip` *(default until `NM-01`; `global-template` if approved)* | `#847` low-effort Markdown-to-JSON conversion pipeline |
| 4 | **Lost Mine of Phandelver** (`lost-mine-of-phandelver`) | Existing catalog (`docs/research/`) | `proprietary` | `byo-only` | `#853`/`#854` manual DM entry, 1:1 4-part template fit, sandbox `needs splitting` handling (Part 3) |
| 5 | **Dragon of Icespire Peak** (`dragon-of-icespire-peak`) | Existing catalog (`docs/research/`) | `proprietary` | `byo-only` | `#853`/`#854` manual authoring of `handout` quest cards + `read-aloud` push-to-players workflow |

---

## 2. Method and Rules Followed

- **Date range of checks:** `2026-12-07` (all primary-source license/policy lookups completed on `2026-12-07`).
- **Fixed runtime contracts respected (unchanged):** `lib/utils/campaignGuide.ts` (`CHAPTER_SECTION_LIMITS`: `kind` in `read-aloud | dm-notes | handout`, `title <= 200` chars, `text <= 5000` chars, `<= 60` sections/chapter, plain text); `#847` owner-only CLI importer writing global templates from gitignored `content/adventures/*`; `#853`/`#854` per-DM manual entry (no per-DM bundle import).
- **Five-step method:**
  1. **Local inventory (no web):** Parsed all 49 files in `docs/research/*.md` locally to extract slug, title, stated publisher/edition (`unknown` when omitted), chapter count/titles, stated page counts, encounter counts, and level ranges. Treated `docs/research/*.md` strictly as structure data, never license evidence.
  2. **License classification (web, policy/terms only):** Grouped modules by publisher/ruleset family and checked primary-source license terms, usage policies, and publisher statements once per family plus candidate free-license ecosystems (WotC SRD 5.1/5.2 CC-BY-4.0, OGL 1.0a, Paizo CUP/ORC, Kobold Press BFRD, Ghostfire Gaming, Swordfish Islands, Sly Flourish CC-BY-4.0, Basic Fantasy CC-BY-SA-4.0, Cairn CC-BY-SA-4.0). Commercial modules defaulted to `proprietary`.
  3. **Shape estimation (no prose):** Estimated sections per chapter and flagged `needs splitting` against `5000` chars/section and `60` sections/chapter solely from `docs/research/*.md` structure (chapter counts, sandbox/mega-dungeon scope, encounter counts) and publicly stated page counts.
  4. **Format & effort estimation:** Recorded public format availability (`structured/markdown`, `PDF w/ text`, `VTT/web paywall`, `print/scan PDF`) from public publisher product/policy pages and scored conversion effort (`low` / `medium` / `high`).
  5. **Ranking, pilot selection, and escalation:** Applied the 5-factor rubric (`License` [gating], `Shape`, `Format/effort`, `Fit`, `Risk`) to assign exactly one recommendation (`global-template`, `byo-only`, or `skip`) per module, stopped at 5 pilots, and logged every blocked/unclear source in [Section 6](#6-needs-maintainer).
- **Web-lookup rules enforced:**
  - Allowed domains only: `wizards.com` (including `company.wizards.com`), `media.wizards.com`, `dndbeyond.com` (SRD and legal/fan-content pages only), `creativecommons.org`, `paizo.com` (Community Use / ORC / Licenses pages), `opengamingfoundation.org`, `orclicense.com`, `web.archive.org` (none needed), and official publisher/author policy/licensing/FAQ sites (`koboldpress.com`, `ghostfiregaming.com`, `swordfishislands.com`, `slyflourish.com`, `basicfantasy.org`, `cairnrpg.com`).
  - Zero adventure text fetched, downloaded, mirrored, screenshotted, or quoted — including freely-licensed adventures.
  - Zero publisher emails or contact attempts; zero fan wikis cited; zero paywalls/logins bypassed.
- **Stop conditions applied:** Stopped immediately on any of the 11 **Needs maintainer** triggers (recording `unclear`, safe default `byo-only` or `skip`, and a 6-field entry); stopped pilot expansion at 5 qualifying pilots within the ~4h timebox; no lookup returned copyrighted adventure prose.

---

## 3. License-Source Register

Every license/policy claim cited in this report maps to an entry below (one-line paraphrases only; no verbatim legal prose).

| ID | Publisher / Ruleset | Policy / License & Version | Primary Source URL | Date Checked | One-Line Paraphrase |
|---|---|---|---|---|---|
| `L-CCBY4` | Creative Commons | Creative Commons Attribution 4.0 International (CC BY 4.0) | https://creativecommons.org/licenses/by/4.0/ | 2026-12-07 | Permits copying, redistribution, and adaptation for any purpose (including commercial) with required attribution and no extra legal/DRM restrictions. |
| `L-CCBYSA4` | Creative Commons | Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0) | https://creativecommons.org/licenses/by-sa/4.0/ | 2026-12-07 | Same share/adapt freedoms as CC BY 4.0, plus ShareAlike condition requiring adapted derivatives to be distributed under CC BY-SA 4.0. |
| `L-WOTC-SRD` | Wizards of the Coast (D&D 5e / 2024) | Systems Reference Document 5.1 & 5.2 / 5.2.1 under CC BY 4.0 | https://www.dndbeyond.com/srd | 2026-12-07 | Irrevocably licenses core 5e (2014) and 5.2 (2024) rules/monsters under CC BY 4.0 with required WotC attribution; excludes commercial adventure books. |
| `L-WOTC-FCP` | Wizards of the Coast (D&D / TSR IP) | Wizards of the Coast Fan Content Policy | https://company.wizards.com/en/legal/fancontentpolicy | 2026-12-07 | Permits free, non-paywalled unofficial fan works with mandatory disclaimer; forbids copying sourcebooks or redistributing commercial adventure text. |
| `L-OGL10A` | Open Gaming Foundation / WotC | Open Game License Version 1.0a (OGL 1.0a) | http://opengamingfoundation.org/ogl.html | 2026-12-07 | Grants perpetual reuse only of designated Open Game Content (mechanics); explicitly excludes Product Identity (plots, characters, dialogue, locations, prose). |
| `L-PAIZO-CUP` | Paizo Inc. (Pathfinder / Golarion) | Paizo Community Use Policy (CUP) | https://paizo.com/communityuse | 2026-12-07 | Allows strictly free, non-commercial fan sites and homebrew using specific Paizo lore/assets with notice; does not authorize redistributing published adventure text. |
| `L-PAIZO-ORC` | Paizo Inc. / Azora Law | Open RPG Creative License (ORC) & Paizo Licenses Hub | https://paizo.com/licenses | 2026-12-07 | Perpetual, irrevocable open license covering designated rules mechanics ("Licensed Material") while reserving publisher setting lore, trademarks, and adventure prose. |
| `L-PAIZO-ORCTXT` | Paizo Inc. / Azora Law | ORC License Information Page | https://paizo.com/orclicense | 2026-12-07 | Official Paizo host for ORC License text, AxE FAQ, and attribution guidance; confirms rules-only scope distinct from Reserved Material. |
| `L-KP-BFRD` | Kobold Press (5e / Black Flag / ToV) | Black Flag Reference Document (BFRD) & Publisher Portal | https://koboldpress.com | 2026-12-07 | Licenses Black Flag core rules via ORC and CC BY 4.0 for compatible creation; commercial Kobold Press adventure books retain proprietary prose/Midgard IP. |
| `L-GFG` | Ghostfire Gaming (5e / Drakkenheim) | Ghostfire Gaming Official Site / Commercial Distribution | https://ghostfiregaming.com | 2026-12-07 | Commercial third-party 5e publisher using OGL for mechanics while retaining copyright and Product Identity over setting lore and adventure text; no blanket redistribution policy found. |
| `L-SWORDFISH` | Swordfish Islands LLC | Official Publisher Copyright Notice (Hot Springs Island) | https://www.swordfishislands.com | 2026-12-07 | Confirms *The Dark of Hot Springs Island* is published and copyrighted by Swordfish Islands LLC (all rights reserved; no open license published). |
| `L-SLY-CCBY` | Michael E. Shea (Sly Flourish) | The Lazy GM's Resource Document under CC BY 4.0 | https://slyflourish.com/lazy_gm_resource_document.html | 2026-12-07 | Releases GM prep tools, procedures, and generators in HTML under CC BY 4.0 (commercial use allowed with Michael E. Shea / Sly Flourish attribution). |
| `L-BFRPG-CCBYSA` | Basic Fantasy Project (Chris Gonnerman) | Basic Fantasy RPG 4th Edition Downloads & CC BY-SA 4.0 | https://www.basicfantasy.org/downloads | 2026-12-07 | Releases 4th Edition core rules, supplements, and adventure text/maps under CC BY-SA 4.0 (interior artwork owned by individual artists and excluded). |
| `L-CAIRN-CCBYSA` | Cairn RPG (Yochai Gal) | Cairn RPG Official Licensing (CC BY-SA 4.0) | https://cairnrpg.com | 2026-12-07 | Releases Cairn core text and official reference material under CC BY-SA 4.0 allowing redistribution and adaptation with attribution and ShareAlike. |

---

## 4. Ranked Table of All 49 Catalog Modules

Ranked from highest practical utility for Chapter Guides (best BYO-only fit first) down to lowest (`skip` / blocked). Every row corresponds 1:1 to a file in `docs/research/*.md` (49 modules total).

- **License categories:** `proprietary` (verified commercial all-rights-reserved modules; escalated in `NM-02` strictly for BYO-only policy confirmation; never `global-template`), `unclear` (unresolved license, edition, publisher, mixed-content, or format triggers detailed in `NM-03`–`NM-12`; never `global-template`). Full trigger details live only in [Section 6](#6-needs-maintainer). None of the 49 catalog modules qualifies as `cc-by`, `ogl` (open prose), `orc`/`community-use` (redistributable prose), `publisher-granted`, or `public-domain`.
- **Shape column:** `Ch` = catalog chapter count from `docs/research/*.md`; `est./ch` = structural estimate of sections per chapter (`read-aloud` + `dm-notes` + `handout`); `needs splitting` = chapters likely to approach/exceed `5000` chars/section or `60` sections/chapter.
- **Effort column:** Estimated conversion/entry effort (`low` / `medium` / `high`) for a DM or converter working from legally owned source material.
- **Legal risk (all rows):** `High` if redistributed globally (all 49 proprietary/unclear titles); `Low` for per-DM manual BYO entry of own session notes.

| Rank | Adventure (`slug`) | Publisher / Edition | License Category (Ref / Escalation) | Shape (Ch, est./ch, Split Flags) | Format | Effort | Recommendation |
|---|---|---|---|---|---|---|---|
| 1 | Lost Mine of Phandelver (`lost-mine-of-phandelver`) | WotC / D&D 5e (2014, 64 pp) | `proprietary` (`L-WOTC-FCP`; NM-02) | 4 ch; 12–40/ch; Ch 3 `needs splitting` watch (6 sandbox sites) | Print / DDB paywall | medium | `byo-only` |
| 2 | Dragon of Icespire Peak (`dragon-of-icespire-peak`) | WotC / D&D 5e (2019 Essentials Kit) | `proprietary` (`L-WOTC-FCP`; NM-02) | 4 ch; 15–35/ch; Ch 3 `needs splitting` watch (6 quests + handouts) | Print / DDB paywall | low | `byo-only` |
| 3 | The Wild Beyond the Witchlight (`wild-beyond-witchlight`) | WotC / D&D 5e (2021, 256 pp) | `proprietary` (`L-WOTC-FCP`; NM-02) | 5 ch; 25–55/ch; Ch 1–5 `needs splitting` (256 pp across 5 ch) | Print / DDB paywall | medium | `byo-only` |
| 4 | Waterdeep: Dragon Heist (`waterdeep-dragon-heist`) | WotC / D&D 5e (2018) | `proprietary` (`L-WOTC-FCP`; NM-02) | 9 ch; 15–40/ch; Ch 2, 4, 9 `needs splitting` (gazetteer + 10-link chain) | Print / DDB paywall | medium | `byo-only` |
| 5 | Curse of Strahd (`curse-of-strahd`) | WotC / D&D 5e (2016 / 2020) | `proprietary` (`L-WOTC-FCP`; NM-02) | 13 ch; 15–60+/ch; Ch 4, 12, 13 `needs splitting` (Castle Ravenloft) | Print / DDB paywall | medium | `byo-only` |
| 6 | Tomb of Annihilation (`tomb-of-annihilation`) | WotC / D&D 5e (2017, 256 pp) | `proprietary` (`L-WOTC-FCP`; NM-02) | 5 ch; 30–65/ch; Ch 2, 3, 5 `needs splitting` (hexcrawl + 6-level tomb) | Print / DDB paywall | high | `byo-only` |
| 7 | Baldur's Gate: Descent into Avernus (`descent-into-avernus`) | WotC / D&D 5e (2019, 256 pp) | `proprietary` (`L-WOTC-FCP`; NM-02) | 5 ch; 25–60/ch; Ch 1, 3 `needs splitting` (~20 Avernus sites) | Print / DDB paywall | high | `byo-only` |
| 8 | Icewind Dale: Rime of the Frostmaiden (`rime-of-the-frostmaiden`) | WotC / D&D 5e (2020, 320 pp) | `proprietary` (`L-WOTC-FCP`; NM-02) | 7 ch; 25–65/ch; Ch 1, 2, 7 `needs splitting` (320 pp; 10 towns) | Print / DDB paywall | high | `byo-only` |
| 9 | Phandelver and Below: The Shattered Obelisk (`shattered-obelisk`) | WotC / D&D 5e (2023) | `proprietary` (`L-WOTC-FCP`; NM-02) | 8 ch; 15–45/ch; Ch 3, 6, 8 `needs splitting` watch | Print / DDB paywall | medium | `byo-only` |
| 10 | Ghosts of Saltmarsh (`ghosts-of-saltmarsh`) | WotC / D&D 5e (2019) | `proprietary` (`L-WOTC-FCP`; NM-02) | 7 ch; 15–35/ch; Ch 5 `needs splitting` watch (anthology) | Print / DDB paywall | medium | `byo-only` |
| 11 | Tales from the Yawning Portal (`yawning-portal`) | WotC / D&D 5e (2017) | `proprietary` (`L-WOTC-FCP`; NM-02) | 7 ch; 20–65/ch; Ch 5, 6 `needs splitting` (Dead in Thay mega-dungeon) | Print / DDB paywall | medium | `byo-only` |
| 12 | Keys from the Golden Vault (`golden-vault`) | WotC / D&D 5e (2023) | `proprietary` (`L-WOTC-FCP`; NM-02) | 13 ch; 12–25/ch; fits limits cleanly (short heist anthology) | Print / DDB paywall | medium | `byo-only` |
| 13 | Candlekeep Mysteries (`candlekeep-mysteries`) | WotC / D&D 5e (2021) | `proprietary` (`L-WOTC-FCP`; NM-02) | 17 ch; 10–22/ch; fits limits cleanly (1–2 session anthology) | Print / DDB paywall | medium | `byo-only` |
| 14 | Journeys Through the Radiant Citadel (`radiant-citadel`) | WotC / D&D 5e (2022) | `proprietary` (`L-WOTC-FCP`; NM-02) | 13 ch; 12–25/ch; fits limits cleanly (anthology + short gazetteers) | Print / DDB paywall | medium | `byo-only` |
| 15 | Dragonlance: Shadow of the Dragon Queen (`dragonlance-shadow-of-the-dragon-queen`) | WotC / D&D 5e (2022) | `proprietary` (`L-WOTC-FCP`; NM-02) | 7 ch; 20–40/ch; Ch 4, 6 `needs splitting` watch | Print / DDB paywall | medium | `byo-only` |
| 16 | Spelljammer: Light of Xaryxis (`spelljammer-light-of-xaryxis`) | WotC / D&D 5e (2022) | `proprietary` (`L-WOTC-FCP`; NM-02) | 4 ch (12 short book episodes condensed); 15–30/ch; fits limits | Print / DDB paywall | medium | `byo-only` |
| 17 | Princes of the Apocalypse (`princes-of-the-apocalypse`) | WotC / D&D 5e (2015) | `proprietary` (`L-WOTC-FCP`; NM-02) | 5 ch; 35–70/ch; Ch 3, 4, 5 `needs splitting` (4 cults + 4 nodes) | Print / DDB paywall | high | `byo-only` |
| 18 | Storm King's Thunder (`storm-kings-thunder`) | WotC / D&D 5e (2016) | `proprietary` (`L-WOTC-FCP`; NM-02) | 10 ch (12 book ch condensed); 20–65/ch; Ch 3 `needs splitting` (frontier sandbox) | Print / DDB paywall | high | `byo-only` |
| 19 | Out of the Abyss (`out-of-the-abyss`) | WotC / Green Ronin / D&D 5e (2015) | `proprietary` (`L-WOTC-FCP`; NM-02) | 17 ch; 15–45/ch; Ch 2, 4, 15 `needs splitting` watch | Print / DDB paywall | high | `byo-only` |
| 20 | Tyranny of Dragons (`tyranny-of-dragons`) | WotC / Kobold Press / D&D 5e (2014/2019) | `proprietary` (`L-WOTC-FCP`; NM-02) | 13 ch (17 book ch condensed); 15–40/ch; Ch 4, 12, 13 `needs splitting` watch | Print / DDB paywall | high | `byo-only` |
| 21 | Waterdeep: Dungeon of the Mad Mage (`mad-mage`) | WotC / D&D 5e (2018) | `proprietary` (`L-WOTC-FCP`; NM-02) | 13 ch (23 dungeon levels grouped); 35–80/ch; most ch `needs splitting` | Print / DDB paywall | high | `skip` |
| 22 | Red Hand of Doom (`red-hand-of-doom`) | WotC / D&D 3.5e (2006, 128 pp) | `proprietary` (`L-WOTC-FCP`; NM-02) | 5 ch; 20–40/ch; Ch 2, 4 `needs splitting` watch (3.5e conversion) | Print / PDF (paywall) | high | `byo-only` |
| 23 | Return to the Temple of Elemental Evil (`return-to-temple-of-elemental-evil`) | WotC / D&D 3e (2001, 192 pp) | `proprietary` (`L-WOTC-FCP`; NM-02) | 5 grouped ch (8 book ch); 30–70/ch; Ch 2–5 `needs splitting` (mega-dungeon) | Print / PDF (paywall) | high | `skip` |
| 24 | Kingmaker (`kingmaker`) | Paizo / PF1e (2010) & 5e HC (2022) | `unclear` (`NM-03`) | 6 ch; 35–75/ch; Ch 1–6 `needs splitting` (6-book AP + kingdom rules) | Print / PDF (paywall) | high | `byo-only` |
| 25 | Rise of the Runelords (`rise-of-the-runelords`) | Paizo / PF1e (2007 / 2012 Anniv.) | `unclear` (`NM-03`) | 6 ch; 30–65/ch; Ch 1–6 `needs splitting` (6-book AP; 5e conversion) | Print / PDF (paywall) | high | `byo-only` |
| 26 | Curse of the Crimson Throne (`crimson-throne`) | Paizo / D&D 3.5e (2008) & PF1e HC (2016) | `unclear` (`NM-03`) | 6 ch; 30–65/ch; Ch 1–6 `needs splitting` (6-book AP) | Print / PDF (paywall) | high | `skip` |
| 27 | Hell's Rebels (`hells-rebels`) | Paizo / PF1e (2015–2016) | `unclear` (`NM-03`) | 6 ch; 30–65/ch; Ch 1–6 `needs splitting` (6-book AP) | Print / PDF (paywall) | high | `skip` |
| 28 | Wrath of the Righteous (`wrath-of-the-righteous`) | Paizo / PF1e Mythic (2013–2014) | `unclear` (`NM-03`) | 6 ch; 35–70/ch; Ch 1–6 `needs splitting` (Mythic subsystem) | Print / PDF (paywall) | high | `skip` |
| 29 | Dungeons of Drakkenheim (`drakkenheim`) | Ghostfire Gaming / Dungeon Dudes / 5e | `unclear` (`NM-04`) | 7 ch; 20–45/ch; Ch 2, 4, 7 `needs splitting` watch (faction city) | Print / PDF / VTT (paywall) | medium | `byo-only` |
| 30 | Scarlet Citadel (`scarlet-citadel`) | Kobold Press / 5e & ToV | `unclear` (`NM-05`) | 8 ch; 20–50/ch; Ch 3–7 `needs splitting` watch (mega-dungeon) | Print / PDF (paywall) | medium | `byo-only` |
| 31 | Courts of the Shadow Fey (`courts-of-the-shadow-fey`) | Kobold Press / 5e (orig. PF; doc misstates Frog God Games) | `unclear` (`NM-05`) | 4 ch; 25–50/ch; Ch 2–4 `needs splitting` watch | Print / PDF (paywall) | medium | `skip` |
| 32 | Planescape: Turn of Fortune's Wheel (`turn-of-fortunes-wheel`) | unknown in doc (doc misstates *Golden Vault*; see `NM-06`) | `unclear` (`NM-06`) | 14 ch in doc (3 named + 11 grouped); needs structure re-check | Print / DDB paywall | medium | `byo-only` |
| 33 | Empire of the Ghouls (`empire-of-the-ghouls`) | Kobold Press / 5e Midgard (doc misstates WotC *Radiant Citadel*) | `unclear` (`NM-07`) | 6 ch in doc (inferred from wrong product); structure invalid | Print / PDF (paywall) | high | `skip` |
| 34 | The Dark of Hot Springs Island (`hot-springs-island`) | Swordfish Islands LLC / OSR (doc misstates Sine Nomine) | `unclear` (`NM-08`) | 4 ch; 25–55/ch; Ch 1–4 `needs splitting` (hex sandbox) | Print / PDF (paywall) | high | `skip` |
| 35 | The Keep on the Borderlands (`keep-on-the-borderlands`) | TSR B2 (1979 Basic); Goodman OAR #1 / 2024 WotC | `unclear` (`NM-09`) | 3 ch; 15–45/ch; Ch 2 `needs splitting` watch (24 caves) | Print / scan PDF (paywall) | high | `byo-only` |
| 36 | The Lost City (`lost-city`) | TSR B4 (1982 Basic); Goodman OAR #4 / 2024 WotC | `unclear` (`NM-09`) | 4 ch; 15–35/ch; fits limits (partially keyed pyramid) | Print / scan PDF (paywall) | high | `skip` |
| 37 | Expedition to the Barrier Peaks (`expedition-to-the-barrier-peaks`) | TSR S3 (1980 1e); Goodman OAR #3 / 2024 WotC | `unclear` (`NM-09`) | 6 ch; 15–40/ch; Ch 1–5 `needs splitting` watch | Print / scan PDF (paywall) | high | `skip` |
| 38 | The Temple of Elemental Evil (`temple-of-elemental-evil`) | TSR T1–4 (1985 1e); Goodman OAR #6 | `unclear` (`NM-09`) | 6 ch; 30–75/ch; Ch 3–6 `needs splitting` (mega-dungeon) | Print / scan PDF (paywall) | high | `skip` |
| 39 | Against the Cult of the Reptile God (`against-the-cult-of-the-reptile-god`) | TSR N1 (1982 1e AD&D) | `unclear` (`NM-10`) | 3 ch; 12–30/ch; fits limits cleanly (short novice module) | Scan PDF (paywall) | high | `skip` |
| 40 | Desert of Desolation (`desert-of-desolation`) | TSR I3–5 (1982–1987 1e; publisher omitted in doc) | `unclear` (`NM-10`) | 3 ch; 25–55/ch; Ch 1–3 `needs splitting` (3 modules compiled) | Scan PDF (paywall) | high | `skip` |
| 41 | Vault of the Drow (`vault-of-the-drow`) | TSR D1–3 (1978/1981 1e; publisher omitted in doc) | `unclear` (`NM-10`) | 4 ch; 25–55/ch; Ch 1–3 `needs splitting` (3 modules compiled) | Scan PDF (paywall) | high | `skip` |
| 42 | Queen of the Spiders (`queen-of-the-spiders`) | TSR GDQ1–7 (1986 1e; publisher omitted in doc) | `unclear` (`NM-10`) | 4 sampled ch (7 modules); 35–80/ch; Ch 1–4 `needs splitting` | Scan PDF (paywall) | high | `skip` |
| 43 | Night Below (`night-below`) | TSR (1995 2e boxed set; publisher omitted in doc) | `unclear` (`NM-10`) | 3 books; 40–90/ch; Books 1–3 `needs splitting` (3-book campaign) | Scan PDF (paywall) | high | `skip` |
| 44 | Return to the Tomb of Horrors (`return-to-the-tomb-of-horrors`) | TSR / WotC (1998 2e boxed set; publisher omitted in doc) | `unclear` (`NM-10`) | 3 ch; 25–55/ch; Ch 1–3 `needs splitting` (boxed set) | Scan PDF (paywall) | high | `skip` |
| 45 | Reavers of Harkenwold (`reavers-of-harkenwold`) | WotC / D&D 4e (2010; publisher omitted in doc) | `unclear` (`NM-10`) | 5 ch; 12–25/ch; fits limits (4e-to-5e stat conversion required) | Print / PDF (paywall) | high | `skip` |
| 46 | Shackled City (`shackled-city`) | Paizo / *Dungeon* Mag #97–116 (2003–2007, WotC-licensed 3.5e) | `unclear` (`NM-11`) | 12/13 ch; 25–50/ch; Ch 1–12 `needs splitting` watch | Out-of-print mag / HC | high | `skip` |
| 47 | Age of Worms (`age-of-worms`) | Paizo / *Dungeon* Mag #124–135 (2005–2006, WotC-licensed 3.5e) | `unclear` (`NM-11`) | 12 ch; 25–50/ch; Ch 1–12 `needs splitting` watch | Out-of-print mag | high | `skip` |
| 48 | Savage Tide (`savage-tide`) | Paizo / *Dungeon* Mag #139–150 (2006–2007, WotC-licensed 3.5e) | `unclear` (`NM-11`) | 12 ch; 25–50/ch; Ch 1–12 `needs splitting` watch | Out-of-print mag | high | `skip` |
| 49 | Points of Light (`points-of-light`) | WotC / D&D 4e setting philosophy (2008–2011; not a single module) | `unclear` (`NM-12`) | 3 generic sampled ch; no canonical adventure structure | Multiple 4e books | high | `skip` |

---

## 5. Pilot Candidates (5 Pilots)

These 5 pilots satisfy `#856` criteria: one active `cc-by` (CC BY 4.0) `global-template` pilot, two active `byo-only` commercial catalog examples, plus two conditional `cc-by` (CC BY-SA 4.0) candidates carrying safe default `skip` until the maintainer decides `NM-01` (`global-template` if approved).

### Pilot 1 — Original 5e Starter Adventure on SRD 5.1/5.2 + Lazy GM Resource Document (`global-template`)
- **License category & evidence:** `cc-by` (**CC BY 4.0**, non-ShareAlike).
  - Wizards of the Coast, *Systems Reference Document 5.1 & 5.2 / 5.2.1*: https://www.dndbeyond.com/srd (checked `2026-12-07`), licensed under https://creativecommons.org/licenses/by/4.0/ (`L-WOTC-SRD`, `L-CCBY4`).
  - Michael E. Shea (Sly Flourish), *The Lazy GM's Resource Document*: https://slyflourish.com/lazy_gm_resource_document.html (checked `2026-12-07`), licensed under CC BY 4.0 (`L-SLY-CCBY`).
- **Why chosen:** Zero copyright or ShareAlike ambiguity; 100% 5e-native; ships immediately as the first real owner-run bundle for `#847` Task 13 while only requiring an attribution notice in the app/template.
- **Shape & split plan:** Target 3–4 chapters (levels 1–3), 8–14 sections per chapter (`read-aloud` scene intros, `dm-notes` room/encounter tactics, `handout` clues/rumors), each section 400–1,800 chars — comfortably within `CHAPTER_SECTION_LIMITS` (`title <= 200`, `text <= 5000`, `<= 60` sections/chapter) with no splitting issues.
- **Conversion path & effort:** Owner authors structured Markdown/JSON directly into gitignored `content/adventures/<slug>/` (`low` effort).
- **Exercises covered:** `#847` CLI bundle importer (Task 13), `#846`/`#851` template copy split & DM-only guide page, `#855` backport to existing campaigns.

### Pilot 2 — Basic Fantasy RPG 4th Edition Starter Module (`skip` default; `global-template` if `NM-01` approved)
- **License category & evidence:** `cc-by` (**CC BY-SA 4.0**).
  - Basic Fantasy Project (Chris Gonnerman), *Basic Fantasy RPG 4th Edition* rules and adventures: https://www.basicfantasy.org/downloads (checked `2026-12-07`), licensed under https://creativecommons.org/licenses/by-sa/4.0/ (`L-BFRPG-CCBYSA`, `L-CCBYSA4`). Interior artist artwork is excluded from CC BY-SA 4.0, which poses no issue because Chapter Guides are plain text only.
- **Why chosen:** Provides a complete, pre-written classic dungeon/borderland adventure whose prose and room keys are legally redistributable under CC BY-SA 4.0, proving that `#847` can ingest real external open-licensed adventures (not just custom-written text).
- **Shape & split plan:** Typical 24–40 page module maps cleanly to 3–4 chapters at 15–30 sections/chapter (1 `read-aloud` + 1 `dm-notes` per keyed encounter area, plus `handout` rumor tables). Any room key exceeding 3,500 chars is split into separate `read-aloud` and tactical `dm-notes` sections so every block stays well below `5000` chars and `60` sections/chapter.
- **Conversion path & effort:** Download text-layer PDF/ODT in a future import issue (never here), extract plain text (dropping all artwork), map SRD 5e monster IDs, emit `#847` JSON bundle (`medium` effort). Requires maintainer decision on CC BY-SA 4.0 ShareAlike notice (`NM-01`).
- **Exercises covered:** `#847` external open-license conversion pipeline, attribution/license footer handling, `#855` backport.

### Pilot 3 — Cairn Official / SRD-Compatible Adventure (`skip` default; `global-template` if `NM-01` approved)
- **License category & evidence:** `cc-by` (**CC BY-SA 4.0**).
  - Cairn RPG official licensing: https://cairnrpg.com (checked `2026-12-07`), licensed under https://creativecommons.org/licenses/by-sa/4.0/ (`L-CAIRN-CCBYSA`, `L-CCBYSA4`).
- **Why chosen:** Cairn's text is maintained in clean web/Markdown formats and is intentionally terse, making it the lowest-effort open-licensed source for testing an automated Markdown-to-section-JSON converter.
- **Shape & split plan:** Compact 1–3 chapter modules (~8–20 sections/chapter, 200–1,200 chars/section); zero risk of exceeding `5000` chars or `60` sections/chapter. Requires light 5e stat substitution (using existing SRD 5.1/5.2 monsters) and CC BY-SA 4.0 ShareAlike confirmation (`NM-01`).
- **Conversion path & effort:** Parse Markdown headings into `read-aloud` / `dm-notes` / `handout` JSON (`low` effort).
- **Exercises covered:** `#847` automated Markdown-to-bundle ingestion, verifying short-form terse guide readability in `#851` UI.

### Pilot 4 — Lost Mine of Phandelver (`lost-mine-of-phandelver`, `byo-only`)
- **License category & evidence:** `proprietary` (Wizards of the Coast, *D&D 5e Starter Set*, 2014). WotC Fan Content Policy (https://company.wizards.com/en/legal/fancontentpolicy, checked `2026-12-07`, `L-WOTC-FCP`) forbids copying/redistributing published sourcebooks.
- **Why chosen:** Cleanest commercial template in the existing 49-module catalog: 64 pages, exact 1:1 4-part chapter match with `seedCampaignTemplates.ts`, levels 1–5, and 100% SRD inline monsters.
- **Shape & split plan:** 4 chapters (`Part 1: Goblin Arrows` through `Part 4: Wave Echo Cave`). Parts 1, 2, and 4 estimate 12–25 sections/chapter (well within limits). **Part 3: The Spider's Web** covers 6 frontier side-locations (`needs splitting` watch): recommend splitting per site (1 `read-aloud` arrival + 2–4 `dm-notes` encounter/NPC cards = ~25–35 sections total, safely under `60`).
- **Conversion path & effort:** Per-DM manual entry via `#853`/`#854` from the DM's own legally owned book/D&D Beyond copy (`medium` effort).
- **Exercises covered:** `#853` guide write API, `#854` DM editing UI, multi-location chapter organization under the 60-section cap.

### Pilot 5 — Dragon of Icespire Peak (`dragon-of-icespire-peak`, `byo-only`)
- **License category & evidence:** `proprietary` (Wizards of the Coast, *D&D 5e Essentials Kit*, 2019). Same WotC Fan Content Policy baseline (https://company.wizards.com/en/legal/fancontentpolicy, checked `2026-12-07`, `L-WOTC-FCP`).
- **Why chosen:** Complements Pilot 4 by exercising a **quest-board / handout-centric** campaign structure across 4 clean tier chapters (15 modular quests), directly stressing the `handout` section kind and Push-to-Players scene workflow.
- **Shape & split plan:** 4 chapters (`Phandalin Job Board`, `Mid-Range Quests`, `Advanced Quests`, `Icespire Hold`), ~15–35 sections/chapter (1 `handout` quest card + 1 `read-aloud` + 2–3 `dm-notes` per quest). `Ch 3: Advanced Quests` (6 quests) is a `needs splitting` watch if a DM keys every room individually — keep to 1–2 `dm-notes` per quest to stay under `60` sections.
- **Conversion path & effort:** Per-DM manual entry via `#853`/`#854` from owned print/digital copy (`low` effort per quest).
- **Exercises covered:** `#853`/`#854` authoring of `handout` blocks and `#851` Push-to-Players delivery for quest-board handouts.

---

## 6. Needs Maintainer

Ordered by impact (pilot-affecting decisions first, then catalog policy and metadata blockers). Every entry includes all six required fields `(a)`–`(f)` and a `Decision:` line to record sign-off before finalizing the pilot list.

### NM-01 — ShareAlike (`CC BY-SA 4.0`) license obligation for Pilots 2 & 3
- **(a) Item:** Basic Fantasy RPG 4th Edition (`basicfantasy.org`) and Cairn (`cairnrpg.com`) — **Trigger #6** (legal judgment call: ShareAlike boundary on adapted bundle data).
- **(b) What is unclear:** Both ecosystems allow free commercial redistribution and adaptation under CC BY-SA 4.0, but the ShareAlike clause requires adapted text derived from them to remain licensed under CC BY-SA 4.0 with visible attribution. The app does not yet specify where global-template license/attribution notices are displayed or confirm that keeping bundles gitignored under `content/adventures/*` satisfies ShareAlike distribution terms.
- **(c) Evidence:** https://creativecommons.org/licenses/by-sa/4.0/ , https://www.basicfantasy.org/downloads , https://cairnrpg.com (all checked `2026-12-07`).
- **(d) Options:** (1) Approve CC BY-SA 4.0 pilots with explicit per-template attribution + CC BY-SA 4.0 notice in UI/docs; (2) Restrict global templates strictly to non-ShareAlike `CC BY 4.0` / `public-domain` (Pilot 1 only); (3) Defer Pilots 2 & 3 until an attribution field is added to `CampaignTemplate`.
- **(e) Recommended default:** Option (3) / `skip` for initial `#847` Task 13 (ship Pilot 1 under `CC BY 4.0` first, and only import CC BY-SA 4.0 pilots after adding template attribution support).
- **(f) Maintainer action:** Reply on the PR: `"approve NM-01 option 1 (use CC BY-SA 4.0 with notice)"`, `"approve NM-01 option 2 (CC BY 4.0 only)"`, or `"approve NM-01 default (defer until attribution field exists)"`.
- **Decision:** *(pending maintainer reply)*

### NM-02 — Commercial WotC 5e & 3e/3.5e Catalog Modules (23 modules) — BYO-only Policy Confirmation
- **(a) Item:** 23 verified commercial Wizards of the Coast modules (`lost-mine-of-phandelver`, `dragon-of-icespire-peak`, `wild-beyond-witchlight`, `waterdeep-dragon-heist`, `curse-of-strahd`, `tomb-of-annihilation`, `descent-into-avernus`, `rime-of-the-frostmaiden`, `shattered-obelisk`, `ghosts-of-saltmarsh`, `yawning-portal`, `golden-vault`, `candlekeep-mysteries`, `radiant-citadel`, `dragonlance-shadow-of-the-dragon-queen`, `spelljammer-light-of-xaryxis`, `princes-of-the-apocalypse`, `storm-kings-thunder`, `out-of-the-abyss`, `tyranny-of-dragons`, `mad-mage`, `red-hand-of-doom`, `return-to-temple-of-elemental-evil`) — **Triggers #3, #10** (paywalled/purchased products; BYO manual entry is the only option).
- **(b) What is unclear:** Commercial WotC modules cannot be shipped as global templates; `#853`/`#854` manual entry is the only legal path. Maintainer must confirm supporting a BYO-only workflow (including Pilots 4 & 5) without seeking a WotC commercial license.
- **(c) Evidence:** https://company.wizards.com/en/legal/fancontentpolicy and https://www.dndbeyond.com/srd (checked `2026-12-07`).
- **(d) Options:** (1) Approve `byo-only` for the 21 practical modules and `skip` for the 2 mega-dungeons (`mad-mage`, `return-to-temple-of-elemental-evil`); (2) Mark all commercial WotC modules `skip` for chapter guide docs; (3) Maintainer independently seeks commercial license from WotC (researcher will not contact publisher).
- **(e) Recommended default:** `byo-only` (21 modules, incl. Pilots 4 & 5) / `skip` (2 mega-dungeons).
- **(f) Maintainer action:** Reply `"approve NM-02 default (byo-only for WotC catalog)"` on the PR.
- **Decision:** *(pending maintainer reply)*

### NM-03 — Paizo Pathfinder Adventure Paths (5 modules) — Mixed OGL/ORC vs Product Identity & Community Use Policy
- **(a) Item:** `kingmaker`, `rise-of-the-runelords`, `crimson-throne`, `hells-rebels`, `wrath-of-the-righteous` — **Triggers #2, #6, #9, #10** (edition splits on `kingmaker` PF1e/5e and `crimson-throne` 3.5e/PF1e; mixed OGL 1.0a mechanics + Paizo Product Identity prose; CUP non-commercial limits).
- **(b) What is unclear:** Paizo's OGL 1.0a / ORC grants cover game mechanics only, not adventure prose or Golarion lore; Paizo's Community Use Policy permits non-commercial fan sites/homebrew but does not clearly authorize redistributing commercial AP boxed text or chapter summaries in an app template.
- **(c) Evidence:** https://paizo.com/communityuse , https://paizo.com/licenses , https://paizo.com/orclicense , http://opengamingfoundation.org/ogl.html (checked `2026-12-07`).
- **(d) Options:** (1) Keep `byo-only` for `kingmaker` and `rise-of-the-runelords` and `skip` the other three; (2) Mark all 5 `skip`; (3) Maintainer contacts Paizo licensing directly for written permission (researcher will not).
- **(e) Recommended default:** `byo-only` (`kingmaker`, `rise-of-the-runelords`) / `skip` (`crimson-throne`, `hells-rebels`, `wrath-of-the-righteous`).
- **(f) Maintainer action:** Reply `"approve NM-03 default"` or `"mark all Paizo APs skip"` on the PR.
- **Decision:** *(pending maintainer reply)*

### NM-04 — Ghostfire Gaming / Dungeon Dudes (*Dungeons of Drakkenheim*) — No Blanket Redistribution Policy
- **(a) Item:** `drakkenheim` — **Triggers #3, #5, #9, #10** (commercial paywalled 5e book; OGL mechanics mixed with proprietary Drakkenheim setting/prose; no public blanket redistribution/fan-guide policy found).
- **(b) What is unclear:** Public Ghostfire Gaming pages confirm commercial distribution (print, PDF, Roll20/Foundry VTT EULAs) and OGL usage for 5e mechanics, but publish no open license covering adventure text redistribution; shipping a global template would require written publisher permission.
- **(c) Evidence:** https://ghostfiregaming.com and http://opengamingfoundation.org/ogl.html (checked `2026-12-07`).
- **(d) Options:** (1) `byo-only`; (2) `skip`; (3) Maintainer contacts Ghostfire Gaming / Dungeon Dudes for written grant (researcher will not).
- **(e) Recommended default:** `byo-only`.
- **(f) Maintainer action:** Reply `"approve NM-04 byo-only"` (or email Ghostfire Gaming yourself if you want a `publisher-granted` license).
- **Decision:** *(pending maintainer reply)*

### NM-05 — Kobold Press Commercial 5e Adventures (`scarlet-citadel`, `courts-of-the-shadow-fey`)
- **(a) Item:** `scarlet-citadel`, `courts-of-the-shadow-fey` — **Triggers #2, #3, #9, #11** (5e vs Pathfinder / Tales of the Valiant edition differences; OGL/BFRD rules vs proprietary adventure text; `docs/research/courts-of-the-shadow-fey.md` also incorrectly attributes the original Pathfinder release to Frog God Games).
- **(b) What is unclear:** While Kobold Press licenses the *Black Flag Reference Document* (BFRD) rules under ORC / CC BY 4.0, its commercial adventure books remain copyrighted Product Identity behind purchase paywalls, and `courts-of-the-shadow-fey.md` has low-confidence reconstructed chapters.
- **(c) Evidence:** https://koboldpress.com and http://opengamingfoundation.org/ogl.html (checked `2026-12-07`).
- **(d) Options:** (1) `byo-only` for `scarlet-citadel` and `skip` for `courts-of-the-shadow-fey`; (2) `skip` both; (3) Maintainer contacts Kobold Press for a written grant (researcher will not).
- **(e) Recommended default:** `byo-only` (`scarlet-citadel`) / `skip` (`courts-of-the-shadow-fey`).
- **(f) Maintainer action:** Reply `"approve NM-05 default"` on the PR (and confirm whether to open a follow-up cleanup issue for `courts-of-the-shadow-fey.md` metadata).
- **Decision:** *(pending maintainer reply)*

### NM-06 — `turn-of-fortunes-wheel` Metadata Conflict in `docs/research/`
- **(a) Item:** `turn-of-fortunes-wheel` — **Triggers #3, #7, #11** (metadata discrepancy in `docs/research/turn-of-fortunes-wheel.md`).
- **(b) What is unclear:** `docs/research/turn-of-fortunes-wheel.md` omits the publisher and claims the adventure is included in *Keys from the Golden Vault* (2022) with 14 chapters (`Hirelings & Heroes`, `Keys to the Vault`, etc.), which conflicts with the canonical *Keys from the Golden Vault* 13-heist table of contents in `docs/research/golden-vault.md`. Commercial source confirmation sits behind purchase/paywall and outside `#856`'s `dndbeyond.com` SRD/legal-only lookup scope.
- **(c) Evidence:** https://company.wizards.com/en/legal/fancontentpolicy (checked `2026-12-07`; WotC commercial baseline); internal discrepancy between `docs/research/turn-of-fortunes-wheel.md` and `docs/research/golden-vault.md`.
- **(d) Options:** (1) Keep `byo-only` (commercial WotC) and fix `docs/research/turn-of-fortunes-wheel.md` in a follow-up PR; (2) `skip` until the research doc is corrected.
- **(e) Recommended default:** `byo-only` (treated as commercial WotC once catalog chapters are corrected).
- **(f) Maintainer action:** Reply `"approve NM-06 byo-only"` or `"approve NM-06 skip"`, confirm the canonical source product (*Planescape: Adventures in the Multiverse*), and note whether to file a cleanup issue for `docs/research/turn-of-fortunes-wheel.md`.
- **Decision:** *(pending maintainer reply)*

### NM-07 — `empire-of-the-ghouls` Wrong Publisher & Product Attribution in `docs/research/`
- **(a) Item:** `empire-of-the-ghouls` — **Triggers #3, #7, #9, #11** (wrong publisher/product in `docs/research/empire-of-the-ghouls.md`).
- **(b) What is unclear:** `docs/research/empire-of-the-ghouls.md` erroneously describes this as a 2022 WotC adventure inside *Journeys Through the Radiant Citadel* with inferred Radiant Citadel chapters, whereas *Empire of the Ghouls* is actually a commercial Kobold Press 5e Midgard campaign (levels 1–13). Both its license and its chapter structure in the catalog are currently mismatched.
- **(c) Evidence:** https://koboldpress.com (checked `2026-12-07`); `docs/research/empire-of-the-ghouls.md`.
- **(d) Options:** (1) `skip` until the catalog template and `docs/research/empire-of-the-ghouls.md` are corrected to Kobold Press's actual chapters; (2) Re-classify as `byo-only` after fixing the doc.
- **(e) Recommended default:** `skip`.
- **(f) Maintainer action:** Reply `"approve NM-07 skip"` and confirm whether to open a follow-up issue to fix `docs/research/empire-of-the-ghouls.md`.
- **Decision:** *(pending maintainer reply)*

### NM-08 — `hot-springs-island` Wrong Publisher Attribution in `docs/research/`
- **(a) Item:** `hot-springs-island` — **Triggers #3, #7, #11** (wrong publisher/author in `docs/research/hot-springs-island.md`).
- **(b) What is unclear:** `docs/research/hot-springs-island.md` attributes *The Dark of Hot Springs Island* to Sine Nomine Publishing / Kevin Crawford (2015), whereas `swordfishislands.com` confirms it is published and copyrighted by Swordfish Islands LLC (Jacob Hurst, Evan Peterson, Donnie Garcia) with no open redistribution license.
- **(c) Evidence:** https://www.swordfishislands.com (checked `2026-12-07`); `docs/research/hot-springs-island.md`.
- **(d) Options:** (1) `skip`; (2) `byo-only` after correcting the attribution in `docs/research/hot-springs-island.md`.
- **(e) Recommended default:** `skip`.
- **(f) Maintainer action:** Reply `"approve NM-08 skip"` on the PR.
- **Decision:** *(pending maintainer reply)*

### NM-09 — Classic TSR Modules with Multi-Publisher / Multi-Edition 5e Remasters (4 modules)
- **(a) Item:** `keep-on-the-borderlands` (B2), `lost-city` (B4), `expedition-to-the-barrier-peaks` (S3), `temple-of-elemental-evil` (T1–4) — **Triggers #2, #7, #8** (edition/publisher differences across TSR 1e/Basic, Goodman Games *Original Adventures Reincarnated* 5e licensed reprints, and WotC 2024 *Quests from the Infinite Staircase* / *Heroes of the Borderlands*; original publisher omitted in some docs; legacy TSR editions are scan-only PDFs).
- **(b) What is unclear:** Multiple commercial editions exist across different publishers and rulesets (Basic/1e, 2014 5e Goodman Games, 2024 5e WotC), all commercial/proprietary; older TSR digital editions lack reliable text layers.
- **(c) Evidence:** https://company.wizards.com/en/legal/fancontentpolicy (checked `2026-12-07`; no open license for classic TSR or Goodman Games OAR reprints).
- **(d) Options:** (1) `byo-only` for `keep-on-the-borderlands` (concise 3-chapter starter) and `skip` the other three; (2) `skip` all four.
- **(e) Recommended default:** `byo-only` (`keep-on-the-borderlands`) / `skip` (`lost-city`, `expedition-to-the-barrier-peaks`, `temple-of-elemental-evil`).
- **(f) Maintainer action:** Reply `"approve NM-09 default"` or `"skip all four"` on the PR.
- **Decision:** *(pending maintainer reply)*

### NM-10 — Legacy TSR 1e/2e & WotC 4e Modules with Omitted Publisher / Scan-Only Distribution (7 modules)
- **(a) Item:** `against-the-cult-of-the-reptile-god` (N1), `desert-of-desolation` (I3–5), `vault-of-the-drow` (D1–3), `queen-of-the-spiders` (GDQ1–7), `night-below` (2e), `return-to-the-tomb-of-horrors` (2e), `reavers-of-harkenwold` (4e) — **Triggers #3, #7, #8** (paywalled legacy editions; publisher omitted in `docs/research/*.md` for 6 of 7; legacy TSR PDFs are primarily scan-based and require cross-edition 5e conversion).
- **(b) What is unclear:** All are legacy commercial TSR/WotC products (none in the public domain; all post-1978), with poor digital format quality and high 1e/2e/4e-to-5e conversion effort.
- **(c) Evidence:** https://company.wizards.com/en/legal/fancontentpolicy (checked `2026-12-07`; no open-content release exists for TSR/4e adventures).
- **(d) Options:** (1) `skip` all seven for chapter guide work; (2) Mark `against-the-cult-of-the-reptile-god` or `reavers-of-harkenwold` `byo-only`.
- **(e) Recommended default:** `skip` all seven.
- **(f) Maintainer action:** Reply `"approve NM-10 skip all"` on the PR.
- **Decision:** *(pending maintainer reply)*

### NM-11 — *Dungeon* Magazine Adventure Paths (3 modules) — Split Publisher / Licensed-IP Rights
- **(a) Item:** `shackled-city`, `age-of-worms`, `savage-tide` — **Triggers #2, #6, #7, #8** (published by Paizo in *Dungeon* magazine #97–150 under a time-limited 3.5e license from WotC; out-of-print magazine issues + 2007 HC for *Shackled City*).
- **(b) What is unclear:** Rights are split between WotC (Greyhawk / *Dungeon* magazine / D&D IP) and Paizo (editorial compilation), no official 5e digital edition exists, and none of the text is openly licensed.
- **(c) Evidence:** https://company.wizards.com/en/legal/fancontentpolicy and https://paizo.com/licenses (checked `2026-12-07`; neither policy grants redistribution rights for *Dungeon* magazine APs).
- **(d) Options:** (1) `skip` all three; (2) `byo-only` for DMs who own back issues.
- **(e) Recommended default:** `skip` all three.
- **(f) Maintainer action:** Reply `"approve NM-11 skip all"` on the PR.
- **Decision:** *(pending maintainer reply)*

### NM-12 — `points-of-light` Is a 4e Setting Concept, Not a Single Adventure
- **(a) Item:** `points-of-light` — **Triggers #7, #11** (publisher omitted in doc; not an individual published adventure module).
- **(b) What is unclear:** `docs/research/points-of-light.md` describes the 4e Nentir Vale campaign philosophy across multiple 2008–2011 sourcebooks with two different placeholder 3-chapter tables rather than a specific adventure product.
- **(c) Evidence:** None found for a single module titled *Points of Light* on `wizards.com` / `dndbeyond.com` (checked `2026-12-07`); `docs/research/points-of-light.md`.
- **(d) Options:** (1) `skip` for Chapter Guides; (2) Repurpose as a homebrew/CC-BY starter template later.
- **(e) Recommended default:** `skip`.
- **(f) Maintainer action:** Reply `"approve NM-12 skip"` on the PR.
- **Decision:** *(pending maintainer reply)*

---

## 7. Risks and Remaining Open Questions

### Risks
- **Zero freely-licensed modules in the existing 49-module catalog:** Shipping any of the 49 existing commercial templates with bundled adventure text would create direct copyright infringement risk. Relying on external `CC BY 4.0` / `CC BY-SA 4.0` pilots for `#847` eliminates that risk.
- **ShareAlike (`CC BY-SA 4.0`) attribution/copyleft discipline:** Pilots 2 and 3 require carrying attribution and CC BY-SA 4.0 notice on any adapted guide data (see `NM-01`). Mislabeling or stripping the notice would breach the license.
- **Catalog metadata drift in `docs/research/*.md`:** Four existing research files (`empire-of-the-ghouls.md`, `hot-springs-island.md`, `turn-of-fortunes-wheel.md`, `courts-of-the-shadow-fey.md`) contain inaccurate publisher or source-book attributions discovered during verification; using them blindly for BYO chapter headers will confuse DMs.
- **Chapter section cap pressure on large sandboxes & mega-dungeons:** 5-chapter 256+ page books (`tomb-of-annihilation`, `descent-into-avernus`, `wild-beyond-witchlight`, `princes-of-the-apocalypse`) and mega-dungeons (`mad-mage`, `temple-of-elemental-evil`, `night-below`) can easily exceed `60` sections/chapter unless DMs consolidate rooms or split by sub-location.

### Remaining Open Questions
- **Template-level license & attribution metadata:** Does `CampaignTemplate` (and `/campaigns/[id]/guide`) need an optional `licenseAttribution` field before importing CC-BY-4.0 / CC-BY-SA-4.0 global templates in `#847`? (Tracked for maintainer decision in `NM-01` and proposed below.)
- **5e conversion depth for OSR CC-BY-SA pilots:** If `NM-01` approves Pilots 2 or 3, should `#847` bundles map encounters strictly to existing SRD 5.1/5.2 monsters or also bundle custom SRD-derived stat blocks?
- **Public-domain fantasy literature adaptations:** No public-domain tabletop RPG adventure module was needed to reach the 5-pilot cap; if the owner later wants zero-attribution `public-domain` templates, classic pre-1930 public-domain folklore/myth scenarios could be authored from scratch in a future effort.

---

## 8. Next-Step Proposals (Candidate Follow-Up Issues — Not Created Here)

1. **Author and import Pilot 1 (`#847` Task 13 first real bundle):** Create a 3–4 chapter CC-BY-4.0 starter adventure bundle built on WotC SRD 5.1/5.2 + *Lazy GM's Resource Document* in gitignored `content/adventures/`, include the required CC-BY-4.0 attribution notice, import via `#847`, and verify `#855` backport.
2. **Add optional `licenseAttribution` metadata to global `CampaignTemplate` & Guide UI:** Display license name, source URL, and attribution text on global templates so `CC BY 4.0` and (if `NM-01` approved) `CC BY-SA 4.0` templates comply cleanly with license terms.
3. **Exercise `#853`/`#854` BYO manual entry with Pilots 4 & 5 (`lost-mine-of-phandelver` and `dragon-of-icespire-peak`):** Validate DM authoring ergonomics for `read-aloud`, `dm-notes`, and `handout` sections, including the 60-section / 5000-char limit UX on Part 3 of *Lost Mine of Phandelver*.
4. **Fix publisher/product metadata errors in 4 existing `docs/research/*.md` files:** Correct `empire-of-the-ghouls.md` (Kobold Press Midgard, not WotC *Radiant Citadel*), `hot-springs-island.md` (Swordfish Islands LLC, not Sine Nomine), `turn-of-fortunes-wheel.md` (WotC *Planescape*, not *Golden Vault*), and `courts-of-the-shadow-fey.md` (Kobold Press / Open Design, not Frog God Games).
5. **(Conditional on `NM-01` approval) Build an open-license Markdown/text converter for Pilots 2 & 3:** Convert one Basic Fantasy RPG 4e or Cairn CC-BY-SA-4.0 module into `#847` section JSON with automated limit checks (`title <= 200`, `text <= 5000`, `<= 60` sections/chapter) and stripped third-party artwork.
