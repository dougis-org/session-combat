# Vecna: Eve of Ruin — Research

**Slug:** vecna-eve-of-ruin
**Group:** 50th Anniversary Multiversal Campaign (Tier 3–4)
**Level range:** 10–20
**Setting:** Multiverse (Forgotten Realms, Planescape/Sigil, Spelljammer/Astral Sea, Eberron, Ravenloft, Dragonlance, Greyhawk, Nine Hells/Avernus, Pandemonium/Pandesmos, Vecna's Domain)
**Author (book):** Amanda Hamon, Ron Lundeen, Patrick Renie, et al. (Wizards of the Coast, 2024)
**Source product:** Wizards of the Coast 5e hardcover (*Vecna: Eve of Ruin*, 256 pp)

---

## Adventure Structure

The book is organised into an Introduction, 11 chapters, and 3 appendices (Appendix A: Bestiary, Appendix B: Character Dossiers, Appendix C: Secrets Tracker). The catalog in `lib/scripts/seedCampaignTemplates.ts` maps 1:1 to all 11 chapters.

| Order | Catalog entry | Book chapter | Level | Location | Rod Piece |
|---|---|---|---|---|---|
| 1 | Return from Neverdeath Graveyard | Ch 1 | 10–12 | Neverwinter, Evernight | — (Vecna's Link) |
| 2 | The Wizards Three | Ch 2 | 12–13 | Sigil, Web's Edge (Underdark) | Piece 1 (*Commune*) |
| 3 | The Lambent Zenith's Last Voyage | Ch 3 | 13–14 | Astral Sea, Dead God Havock | Piece 2 (*Arcane Gate*) |
| 4 | The Ruined Colossus | Ch 4 | 14–15 | Mount Ironrot / Landro, Eberron | Piece 3 (*Reverse Gravity*) |
| 5 | Death House | Ch 5 | 15–16 | Barovia, Ravenloft | Piece 4 (*Regenerate*) |
| 6 | Night of Blue Fire | Ch 6 | 15–16 | Krynn, Dragonlance | Piece 5 (*Find the Path*) |
| 7 | Tomb of Wayward Souls | Ch 7 | 16–17 | Isle of Serpents, Oerth (Greyhawk) | Piece 6 (*Mirage Arcane*) |
| 8 | The Dragon Queen's Pride | Ch 8 | 17–18 | The Red Belvedere, Avernus (Nine Hells) | Piece 7 (*Simulacrum*) |
| 9 | The Betrayer Revealed | Ch 9 | 17–18 | Sigil -> Pandesmos (Pandemonium) | Rod stolen by Kas |
| 10 | The War of Pandesmos | Ch 10 | 18–19 | Pandesmos, Ruinous Citadel | Rod recovered |
| 11 | Eve of Ruin | Ch 11 | 19–20 | Cave of Shattered Reflection, Vecna's Domain | Final confrontation |

---

## Encounter Plan

All 11 chapters have dedicated set-piece encounters using chapter-accurate monsters from `lib/data/customMonsters.ts`:

- **Ch 1 (Return from Neverdeath Graveyard):** *Cultists of the Whispered One* (Neverdeath mausoleum ritual with cultists, nothic, wights) and *Evernight Shadowfell Escape* (Lost Sorrowsworn and undead in the Dolindar Tomb).
- **Ch 2 (The Wizards Three):** *Web's Edge Drow Stronghold* (drow elite warriors, drow mage, drider, spiderdragon defending the first Rod piece) and *Kas's Shadow Escort* (Sigil planar skirmish).
- **Ch 3 (The Lambent Zenith's Last Voyage):** *Wreck of the Lambent Zenith* (Star Anglers and Death Slaad stalking the dead god Havock).
- **Ch 4 (The Ruined Colossus):** *Blades of Eberron at Ironrot* (Warforged Blade Scouts loyal to the Lord of Blades) and *Eye Monger Patrol* (aberrant Eye Mongers inside Landro).
- **Ch 5 (Death House):** *Death House Lurching Halls* (Priests of Osybus and Relentless Impaler) and *Strahd's Barovian Interception* (Strahd von Zarovich testing the party).
- **Ch 6 (Night of Blue Fire):** *Lord Soth's Vanguard* (Lord Soth and Sword Wraith Commanders backed by Black Rose forces).
- **Ch 7 (Tomb of Wayward Souls):** *Rerak, Acererak's False Lich* (False Lich, wraiths, and Relentless Impaler) and *Acererak, the Archlich* (optional high-tier archlich showdown).
- **Ch 8 (The Dragon Queen's Pride):** *Abishai Court at the Red Belvedere* (White Abishai and Erinyes casino security) and *Tiamat's Material Aspect* (Aspect of Tiamat's champion/servant).
- **Ch 9 (The Betrayer Revealed):** *Kas Reveals True Form* (Kas dropping the Mordenkainen disguise and fleeing to Pandesmos).
- **Ch 10 (The War of Pandesmos):** *Spyder-Fiend Vanguard* (Spyder-Fiends and Spiderdragons in the planar war) and *Miska, the Wolf-Spider* (demon lord breakout at the Ruinous Citadel).
- **Ch 11 (Eve of Ruin):** *Vecna's Inner Guard* (Deathwolves and Relentless Impalers), *Kas, the Bloody-Handed* (final clash with Kas), and *Vecna, the Whispered One* (Ritual of Remaking climax).

---

## New Monsters Needed

| cm- ID | Name | CR | Source / role |
|---|---|---|---|
| `cm-veor-lost-sorrowsworn` | Lost Sorrowsworn | 7 | VEoR Ch 1 — Shadowfell predator in Evernight |
| `cm-veor-star-angler` | Star Angler | 8 | VEoR Ch 3 — Astral Sea ambush aberration around the *Lambent Zenith* |
| `cm-veor-blade-scout` | Warforged Blade Scout | 6 | VEoR Ch 4 — Lord of Blades skirmisher in the Mournland |
| `cm-veor-eye-monger` | Eye Monger | 10 | VEoR Ch 4 — aberrant hovering eye-maw inside Landro |
| `cm-veor-false-lich` | Rerak, False Lich | 15 | VEoR Ch 7 — Acererak's simulacrum guardian in Tomb of Wayward Souls |
| `cm-veor-spyder-fiend` | Spyder-Fiend (Kakkuu) | 11 | VEoR Ch 10 — wolf-headed abyssal arachnid loyal to Miska |

---

## Cross-Campaign Reuse

Reuses existing custom monsters from `lib/data/customMonsters.ts`:
- `cm-vecna`, `cm-vecna-cultist`, `cm-kas-vampire`, `cm-kas-death-knight`, `cm-acererak`, `cm-miska`, `cm-lord-soth`, `cm-tiamat-servant`, `cm-necromancer-wizard`, `cm-relentless-impaler`, `cm-spiderdragon`, `cm-deathwolf`, `cm-priest-of-osybus`, `cm-strahd-master-of-death-house`, `cm-nothic`, `cm-wight`, `cm-wraith`, `cm-drow-elite-warrior`, `cm-drow-mage`, `cm-drider`, `cm-death-slaad`, `cm-sword-wraith-commander`, `cm-white-abishai`, `cm-erinyes`.

---

## Sources

1. **D&D Beyond — *Vecna: Eve of Ruin* product & chapter index** — https://www.dndbeyond.com/sources/dnd/veor — confirms 11 chapters, level 10–20 progression, and 3 appendices.
2. **D&D Wikidot / Public Campaign Reviews** — confirms Rod of Seven Parts locations, associated spells, key NPCs (Wizards Three, Kas, Strahd, Lord Soth, Rerak, Miska), and chapter structure.

---

## Confidence Notes

- **High confidence** on the 11-chapter structure, level progression (10–20), planar settings, Rod of Seven Parts order, and major antagonists.
- **Medium confidence** on exact CRs and stat details for `cm-veor-*` creatures — authored as original 5e-compatible Tier 3–4 stat blocks tailored to their chapter encounter tiers without copying proprietary book text.
- All chapter descriptions and guide sections in `lib/scripts/seedCampaignTemplates.ts` are original paraphrased DM prep notes safe for a public repository.
