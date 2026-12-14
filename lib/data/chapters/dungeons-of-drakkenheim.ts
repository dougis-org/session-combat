import type { TemplateChapter } from "../../types";

/**
 * Full 7-chapter DM guide structure for Dungeons of Drakkenheim (DoDrak).
 * Preserves exact canonical order (1-7), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function dodrakChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Introduction to Drakkenheim (Levels 1-2)
    // =========================================================================
    {
      title: "Introduction to Drakkenheim",
      order: 1,
      levelRange: "1-2",
      location: "Drakkenheim Outskirts",
      description:
        "Fifteen years after an eldritch meteor shattered the capital of Westemar, the party arrives in the frontier boomtown of Emberwood Village on the edge of the Haze. Learning the harsh laws of Contamination and delerium harvesting, the heroes survive an ambush along the road to Eckerman Mill before venturing into their first Outer City ruins—the vermin-choked Rats' Nest Tavern and the contested Chapel of Saint Brenna.",
      sections: [
        {
          id: "dodrak-ch1-s1",
          kind: "read-aloud",
          title: "Scene: First Sight of the Haze",
          text: "Rain beads along the mud-slick planks of Emberwood Village as lanterns flicker behind shuttered windows. Beyond the crooked palisade and the dark treeline, a wall of pearlescent violet fog blankets the broken skyline of Drakkenheim. Even from a mile away, the air tastes faintly of copper and ozone, and every cracked spire on the horizon hums with an unnatural, prismatic glow.",
        },
        {
          id: "dodrak-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, The Haze & Contamination Rules",
          text: "Starting Level: 1. Establish Drakkenheim as a lethal, resource-driven urban dungeon crawl where retreat, scouting, and faction leverage matter as much as steel.\n\nCore Mechanic — The Haze:\n- Resting: Characters cannot gain the benefits of a Short or Long Rest while inside the Haze without specialized warding magic; expeditions must return to Emberwood Village or secure a safe outpost.\n- Prolonged Exposure: After 24 consecutive hours in normal Haze, a creature suffers 1 level of Contamination and must repeat a Constitution saving throw (DC 15) each additional hour.\n- Deep Haze (Inner Crater, Ch. 5): Forces a Constitution saving throw (DC 15) every hour of exposure.\n\nContamination Scale (Levels 1–6):\n- Level 1: No immediate penalty, faint octarine veins or migraines.\n- Level 2: Hit Dice spent during rests restore only half the usual HP.\n- Level 3: Character cannot regain HP from resting (magical healing still works).\n- Level 4: Damage dealt by weapon attacks and spells is halved.\n- Level 5: Incapacitated; eldritch growths spread across the body.\n- Level 6: Monstrous Transformation—the character permanently mutates into a Haze-born abomination under DM control.\n- Symptoms & Cure: Each Contamination level gained can trigger a minor mutation (roll or select an eerie cosmetic/sensory quirk). Only Purge Contamination (3rd-level spell, costs 100 gp in alchemical salts, inflicts 1 level of Exhaustion per level purged) or rare relics remove Contamination cleanly.\n\nDelerium Economics: Chips (10 gp), Fragments (100 gp), Shards (500 gp), Crystals (1,000 gp), Geodes (5,000 gp). Handling raw delerium bare-handed for a minute risks a DC 10 Constitution save against Contamination.\n\nMilestone: Advance to level 2 after surviving the road to Eckerman Mill and completing either the Rats' Nest Tavern or the Chapel of Saint Brenna.",
        },
        {
          id: "dodrak-ch1-s3",
          kind: "dm-notes",
          title: "Emberwood Village Hub — Locations & Key NPCs",
          text: "Emberwood Village sits just south of the Haze line along the Drann River and serves as the party's recurring base camp:\n- The Watchtower & Caravan Square: Neutral muster ground watched by nervous local militia. Fairweather's caravan brings overpriced rations and gear from outside Westemar.\n- Bark & Buzzard (Inn): Rough-and-tumble tavern favored by independent scavengers and Hooded Lantern scouts (twins Petra and Ansom Lang often drink here and hire reliable newcomers).\n- The Gilded Lily (Tavern): Plush, dimly lit gambling hall run by Blackjack Mel, a smooth-talking fixer who quietly scouts talent for the Queen's Men.\n- Red Lion Hotel: Reserved almost exclusively by the Amethyst Academy; tiefling mage River buys delerium at fair market rates and offers early retrieval contracts.\n- Chapel of Saint Ardenna: Modest stone sanctuary tended by Flamekeeper Hanna. She provides healing, shelter, and casts Purge Contamination for a donation (150–250 gp, discounted for friends of the village).\n- Aldor the Immense: Jovial, heavily guarded merchant operating from an ornate steel-oxen wagon; sells rare spell components, potions, and uncommon curios.\n- Crowe & Sons Smithy: Dwarven-trained smiths who forge silvered weapons and repair armor battered by ruin expeditions.",
        },
        {
          id: "dodrak-ch1-s4",
          kind: "dm-notes",
          title: "Prologue Expedition — Road to Drakkenheim & Eckerman Mill",
          text: "Run this introductory trek as the party's first taste of the Haze before they commit to deeper urban delves:\n- Area E1 (Caravan Ambush on the Old King's Road): Two miles north of Emberwood, a stalled prospector wagon has lost a wheel near a collapsed watchpost. Haze-touched marauders and desperate highwaymen strike from the ditch (Perception DC 13 to spot the ambush). Rescuing the wagon yields 3 delerium chips and a rough map of Eckerman Mill.\n- Area E2 (Eckerman Mill Courtyard): A derelict watermill perched on a tributary of the Drann River, right where the Haze tendrils begin. The waterwheel groans erratically; glowing purple lichen clings to the stonework (Arcana or Nature DC 12 identifies delerium runoff).\n- Area E3 (Mill Floor & Grain Loft): Sheltering inside are rival scavengers or a pack of Haze-warped hounds guarding a cracked sack of delerium fragments. Floorboards above the millrace are rotten (Dexterity DC 12 or fall 10 ft. into shallow, mildly contaminated water—Constitution DC 12 or 1 Contamination).\n- Area E4 (Mill Cellar): A locked trapdoor (Thieves' Tools DC 13) hides an abandoned smuggler stash: 65 gp, two potions of healing, a sealed silver flask, and a bloodstained note pointing toward a large meteor shard beneath the Rats' Nest Tavern.",
        },
        {
          id: "dodrak-ch1-s5",
          kind: "dm-notes",
          title: "First Ruins — Rats' Nest Tavern & Chapel of Saint Brenna",
          text: "Offer both sites on the Emberwood bounty board so the players experience Drakkenheim's sandbox structure right away:\n\nRats' Nest Tavern (Outer City Fringe):\n- Area R1 (Shattered Taproom): Toppled tables and chewed floorboards; a tripwire bell (Perception DC 13) alerts the ratling lookouts.\n- Area R2 (Burrowed Cellars): Tight 5-foot tunnels dug by ratling scavengers who dart through murder-holes with slings and poisoned daggers.\n- Area R3 (The Rat Prince's Den): Beneath a collapsed brick vault, a cunning Ratling Warlock (the Rat Prince) worships a fist-sized delerium crystal embedded in the foundation. Defeating or bargaining with him yields the crystal (worth 1,000 gp or major faction standing) and frees a captured Hooded Lantern scout (Petra Lang).\n\nChapel of Saint Brenna (Contested Shrine):\n- Area B1 (Overgrown Courtyard): Crumbling cloister where skeletal defenders animate if the sacred braziers are disturbed without a Sacred Flame prayer (Religion DC 13).\n- Area B2 (Sanctuary Nave): A hidden reliquary switch behind the altar (Investigation DC 14) opens the crypt stairs.\n- Area B3 (Crypt of Saint Brenna): Guarded by restless undead and a riddle inscription honoring sacrifice. Recovering the Sceptre of Saint Brenna (a minor Sacred Flame relic) immediately triggers a tense standoff outside between a Silver Order squad and a Falling Fire missionary band—forcing the party's first real faction choice.",
        },
        {
          id: "dodrak-ch1-s6",
          kind: "dm-notes",
          title: "Delirium Hunt Loop, Random Encounters & Pacing",
          text: "Introduce the standard expedition rhythm that carries through the whole campaign:\n- Travel Time: Moving cautiously through the Outer City takes roughly 1 hour per district crossed; check for random encounters (1d20, encounter on 18+ or 16+ if moving loudly/openly).\n- Early Encounters (Levels 1–2): 1d4 Haze husks shambling through alleys; a pair of Queen's Men footpads demanding a 'salvage tax'; a Hooded Lantern patrol checking papers; a sudden pocket of shifting octarine mist (DC 12 Con save or 1 Contamination unless holding breath/retreating).\n- Faction Hooks: Whichever NPC buys the party's first delerium crystal or receives the Sceptre of Saint Brenna offers formal introductions to their faction leadership in Chapters 2 and 3.",
        },
        {
          id: "dodrak-ch1-s7",
          kind: "handout",
          title: "Handout: Emberwood Bounty Board & Contamination Pamphlet",
          text: "=== EMBERWOOD VILLAGE POSTING BOARD ===\n1. DELERIUM WANTED: Fair coin paid for intact chips, fragments, and crystals at the Red Lion Hotel. Bring lead-lined satchels.\n2. MISSING SCOUT: Last seen tracking vermin near the old Rats' Nest Tavern along the eastern road. Inquire with Ansom at the Bark & Buzzard.\n3. RELIC RECOVERY: Faithful volunteers sought to retrieve a consecrated sceptre from the ruined Chapel of Saint Brenna. Speak to Silver Order envoys or Pilgrims of the Falling Fire.\n\n=== FLAMEKEEPER HANNA'S FIELD PAMPHLET: SURVIVING THE HAZE ===\n- Never sleep inside the fog; the Haze seeps into dreaming minds.\n- Wrap raw delerium in thick leather or lead; bare skin invites the taint.\n- Watch for violet veins, ringing ears, or sudden chills—return to the Chapel of Saint Ardenna before the third stage takes hold.\n- When the fog turns thick and luminescent near the city's heart, turn back unless warded by high magic.",
        },
        {
          id: "dodrak-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Emberwood Village & Outskirts Approaches",
          text: [
            "        N         DRAKKENHEIM OUTSKIRTS                 ~ = Drann River",
            "        ^         (Emberwood to Outer Fringe)           # = Gate/Door",
            "  .............HAZE LINE (OUTER CITY NORTH).............* = Delerium",
            "  :   +-------------+         +----------------+       :",
            "  :   | Rats' Nest  |         | Chapel of      |       :",
            "  :   | Tavern *    |         | Saint Brenna   |       :",
            "  :   | (R1-R3)     |         | (B1-B3)        |       :",
            "  :   +------#------+         +-------#--------+       :",
            "  ...........|........................|.................",
            "             | (Old King's Road)      | (Pilgrim Path)",
            "      +------+------+                 |",
            "      | E1 Ambush   |~~~~+------------+~~~~~~~",
            "      | Wagon Site  |    | E2-E4 Eckerman Mill",
            "      +------+------+~~~~+------------+~~~~~~~",
            "             |                        ~",
            "    +--------+------------------------+---------+",
            "    | EMBERWOOD VILLAGE               # N. Gate |",
            "    | [Watchtower]  [Bark & Buzzard]  [Aldor]   |",
            "    | [Red Lion]    [Gilded Lily]     [Smithy]  |",
            "    | [Chapel of St. Ardenna - Hanna]           |",
            "    +-------------------------------------------+",
            "Legend: E1-E4 Mill Prologue | R1-R3 Rats' Nest | B1-B3 St. Brenna",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Outer City (Levels 2-4)
    // =========================================================================
    {
      title: "The Outer City",
      order: 2,
      levelRange: "2-4",
      location: "Outer Drakkenheim",
      description:
        "Venturing deeper into the sprawling districts outside Drakkenheim's massive inner walls, the party tackles four signature Outer City adventure sites: the necromancy-blighted Reed Manor, the outlaw slum of Buckledown Row, the time-looped Black Ivory Inn, and the meteor-scarred Smithy on the Scar. Along the way, competing faction patrols and river crossings turn every salvage run into a high-stakes tactical puzzle.",
      sections: [
        {
          id: "dodrak-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Streets of Outer Drakkenheim",
          text: "Moss-draped townhouses lean like broken teeth along the cobbles of the Outer City. Shattered carriage wheels jut from weeds glowing with pale violet spores. Somewhere down a fog-choked avenue, a tavern piano plays the same melancholy waltz over and over, cut short every few minutes by the distant crack of a crossbow and the cackle of hyena-voiced raiders.",
        },
        {
          id: "dodrak-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Outer City Structure & Milestones",
          text: "Levels 2–4. The Outer City rings the Inner Walls and is divided by the Drann River. Let players choose which sites to investigate based on faction contracts, personal quests, and rumors picked up in Emberwood Village.\n\nOuter City Hazards:\n- Street Collapses: Weathered facades can crumble during loud spells (Dexterity DC 13 or 3d6 bludgeoning).\n- Rival Salvagers: Roll 1d6 when leaving a cleared site; on a 5–6, a rival faction squad or Queen's Men gang tries to intercept the party's loot at a choke point.\n- Drann River Crossings: Bridges are ruined or fortified. Crossing requires Stick's Ferry (run by a taciturn, heavily armed river-rat charging 5 gp/head) or navigating broken piers.\n\nMilestones: Advance to level 3 after completing two Outer City sites, and to level 4 after completing a third or fourth site and establishing formal contact with at least two major factions.",
        },
        {
          id: "dodrak-ch2-s3",
          kind: "dm-notes",
          title: "Reed Manor — Oscar Yoren's Necromantic Estate (M1–M4)",
          text: "A crumbling aristocratic villa hidden behind thorny, delerium-fed hedgerows, currently occupied by renegade mage Oscar Yoren and his apprentices:\n- Area M1 (Overgrown Conservatory): Mutated eldritch lilies exhale intoxicating pollen (Constitution DC 13 or poisoned/charmed for 1 minute). Harvesting intact blossoms (Nature DC 14) is prized by the Hooded Lanterns and Amethyst Academy for brewing Aqua Expurgo (Contamination prophylaxis).\n- Area M2 (Grand Parlor & Gallery): Patrolled by stitched-together zombies and two nervous wizard apprentices who can be intimidated or bribed (Persuasion/Intimidation DC 14) into revealing Yoren's cellar traps.\n- Area M3 (Yoren's Alchemical Study): Cluttered with forbidden notes on delerium-assisted necromancy. A glyph ward on his desk (Investigation DC 15 to spot, Dispel Magic or Arcana DC 15 to disable) guards his spellbook and 3 vials of experimental Aqua Expurgo.\n- Area M4 (Cellar Laboratory): Oscar Yoren conducts grisly experiments flanked by Haze-infused undead. He prefers negotiation over a fair fight—offering to brew potions for the party in exchange for fresh delerium or protection from the Amethyst Academy, which wants him silenced.",
        },
        {
          id: "dodrak-ch2-s4",
          kind: "dm-notes",
          title: "Buckledown Row — Queen's Men Turf & Fighting Pits (K1–K4)",
          text: "A fortified shantytown of crooked tenements and rope bridges where the Queen's Men openly rule the Outer City underworld:\n- Area K1 (Barricaded Entry & Toll Gate): Cutthroats demand a tribute (10 gp or a delerium chip) or a password from Blackjack Mel. Picking a fight here draws reinforcements from the rooftops within 2 rounds.\n- Area K2 (The Black Market Alley): Fence stalls trade stolen antiques, forged Hooded Lantern writs, and contraband potions. An Insight DC 14 check spots pickpockets shadowing newcomers.\n- Area K3 (The Skull & Sword Tavern): Boisterous outlaw hub where rival gang captains boast over watered-down gin. Winning a drinking contest or dice game (Constitution or Sleight of Hand DC 13) earns respect and rumors about the Queen of Thieves' inner circle.\n- Area K4 (The Fighting Pits): A sunken courtyard arena overseen by a towering bruiser (Big Linda or a Queen's Men lieutenant). Parties can wager coin, fight a captured Haze beast for a purse of 250 gp and an audience with the Queen of Thieves' emissary, or use the crowd's roar as cover to slip into the adjacent smuggler vaults.",
        },
        {
          id: "dodrak-ch2-s5",
          kind: "dm-notes",
          title: "Black Ivory Inn — The Time-Loop Anomaly (I1–I4)",
          text: "A deceptively pristine coaching inn caught in a localized arcane time loop triggered the night the meteor fell:\n- The Loop Mechanic: Every 15–30 minutes of real exploration (or whenever a catastrophic explosion echoes overhead), time snaps back to the moment the party stepped through the front doors. Guests reset, wounds inflicted on NPCs vanish, and only the PCs retain their memories (and any Contamination gained).\n- Area I1 (The Taproom): Pianist Miss Charlotte plays an endless set while well-dressed patrons toast the royal family, blissfully unaware 15 years have passed. Conversing with guests (Persuasion/Insight DC 13) uncovers clues about smugglers hiding a crate in the cellar.\n- Area I2 (Upstairs Guest Rooms): Contains locked strongboxes and a terrified Hooded Lantern scout who stumbled into the loop hours ago and is slowly losing his grip on reality.\n- Area I3 (Smuggler's Cellar & Hidden Door): Behind a false wine rack (Investigation DC 14) lies a reinforced smuggling vault.\n- Area I4 (The Temporal Rift): A pulsing, fractured delerium cluster wedged into a broken arcane smuggling chest anchors the loop. Destroying the cluster or disrupting its containment runes (Arcana DC 15) while fending off spectral echoes shatters the anomaly—collapsing the illusion into a ruined shell and freeing any surviving trapped explorers.",
        },
        {
          id: "dodrak-ch2-s6",
          kind: "dm-notes",
          title: "Smithy on the Scar & Drann River Crossings (S1–S4)",
          text: "Where a secondary meteor fragment gouged a glowing canyon through the Outer City's artisan quarter, dwarven prospectors have fortified an old ironworks:\n- Area S1 (The Scar Rim): Jagged delerium seams jut from the ravine walls. Climbing down without ropes requires Athletics DC 13; disturbing loose crystal veins risks a shower of sharp shards (Dexterity DC 13 or 2d6 piercing plus a DC 10 Con save vs. Contamination).\n- Area S2 (Fortified Smithy Yard): Held by the Ironhelm dwarves, who mine delerium cautiously to fund their clan's survival. They distrust surface factions but respect honest craft and martial grit.\n- Area S3 (The Foundry Floor): Massive bellows and glowing forges. The dwarves are pinned down by nocturnal harpy flocks and garmyr (mutated gnoll) raiders stalking the ridge; helping repel a night raid earns discounted masterwork/silvered gear and a steady source of delerium.\n- Area S4 (Stick's Ferry & River Pier): Half a mile west, ferryman Stick poles a reinforced barge across the polluted Drann River. Avoiding the river water is vital—falling in forces a DC 12 Con save against Contamination and draws river-drakes or mutant eels.",
        },
        {
          id: "dodrak-ch2-s7",
          kind: "handout",
          title: "Handout: Outer City Scavenger's Ledger",
          text: "=== RECOVERED SCAVENGER'S NOTEBOOK (FOUND NEAR STICK'S FERRY) ===\n- REED MANOR: Stay upwind of the greenhouse lilies. The bald mage inside pays well for cadavers and hates Academy robes.\n- BUCKLEDOWN ROW: Pay the toll, keep your blades sheathed, and never cheat at the Skull & Sword unless you want to end up in the pit.\n- BLACK IVORY INN: Avoid the warm lantern light on Rose Street. I watched Harren walk in three times and heard the same piano chord reset every quarter-hour.\n- SMITHY ON THE SCAR: The dwarves have good steel and a rich crystal vein, but the winged shrieks come down from the Inner Walls after sundown.",
        },
        {
          id: "dodrak-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Outer Drakkenheim Keyed Landmarks",
          text: [
            "        N         OUTER DRAKKENHEIM                     ~ = Drann River",
            "        ^         (Rings Outside Inner Walls)           # = Gate/Entry",
            "    ==================== INNER CITY WALLS ====================",
            "         # (Shepherd's)             # (King's Gate)",
            "         |                          |",
            "   +-----+--------+          +------+---------+    +-----------+",
            "   | I1-I4 Black  |          | K1-K4 Buckledown    | S1-S3     |",
            "   | Ivory Inn    |          | Row (Queen's   |    | Smithy on |",
            "   | (Time Loop)  |          | Men & Pits)    |    | the Scar* |",
            "   +-----+--------+          +------+---------+    +-----+-----+",
            "         |                          |                    |",
            "  ~~~~~~~~~~~~~~~~~~~~[S4 Stick's Ferry]~~~~~~~~~~~~~~~~~~~~~~~",
            "         |                          |",
            "   +-----+--------+          +------+---------+",
            "   | M1-M4 Reed   |          | South Road     |",
            "   | Manor        |----------| toward         |",
            "   | (Yoren's Lab)|          | Emberwood      |",
            "   +--------------+          +----------------+",
            "Legend: M1-M4 Reed Manor | K1-K4 Buckledown | I1-I4 Black Ivory",
            "        S1-S3 Smithy on the Scar (*Delerium Vein) | S4 Ferry",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Faction Intrigue (Levels 4-6)
    // =========================================================================
    {
      title: "Faction Intrigue",
      order: 3,
      levelRange: "4-6",
      location: "Drakkenheim",
      description:
        "With their reputations growing across Emberwood and the Outer City, the heroes are drawn into the cutthroat political web of Drakkenheim's Five Factions. Balancing alliances, executing covert missions, negotiating at tense diplomatic summits, and surviving rival strike teams, the party learns the truth about the Six Seals of Drakkenheim and must decide whose vision for the ruined capital deserves to prevail.",
      sections: [
        {
          id: "dodrak-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Five Banners Over a Broken Crown",
          text: "Five wax seals sit side by side on your table at the Bark & Buzzard: a hooded lantern pressed in green, a silver flame, an amethyst hexagon, a falling star, and a grinning silver-coin skull. Every messenger who slipped them under your door promised gold, protection, and the future of Westemar—and every single one warned that trusting the others will get you killed.",
        },
        {
          id: "dodrak-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Reputation Track & Escalation Clocks",
          text: "Levels 4–6. This chapter is the political hinge of the campaign. Track the party's standing with each of the Five Factions on a four-tier scale:\n- Hostile: The faction dispatches strike teams, denies services, and sabotages the party's expeditions.\n- Wary: Demanding tolls, tailing the party, refusing sensitive intel.\n- Neutral: Willing to trade, offer standard contracts, and parley.\n- Allied: Grants stronghold sanctuary, faction boons (potions, Purge Contamination, arcane transport, safe passes), and shares endgame plans.\n\nThe Impossible Truce: By design, the factions have mutually exclusive goals regarding delerium and the throne. Helping one faction decisively almost always angers at least one rival (e.g., Silver Order vs. Amethyst Academy and Falling Fire; Hooded Lanterns vs. Queen's Men). Let players broker temporary ceasefires, play rivals off one another, or betray patrons at dramatic moments.\n\nMilestones: Advance to level 5 after completing two major faction-tier missions or surviving a rival strike team; advance to level 6 upon securing a faction stronghold alliance or recovering the first Seal of Drakkenheim.",
        },
        {
          id: "dodrak-ch3-s3",
          kind: "dm-notes",
          title: "The Hooded Lanterns & The Silver Order",
          text: "The Hooded Lanterns (Reclaim & Restore Westemar):\n- Stronghold: Drakkenheim Garrison (near Shepherd's Gate) and hidden Outer City safehouses.\n- Leaders: Lord Commander Elias Drexel (grim veteran of the old royal guard, holds the Lord Commander's Badge), Lieutenant Petra Lang, and Captain Ansom Lang.\n- Goal: Drive out monsters and outlaws, locate a legitimate heir to the von Kessel throne, and rebuild the capital.\n- Leverage: They desperately need Aqua Expurgo supplies, intelligence on the Queen's Men, and help securing the Inner City gates.\n\nThe Knights of the Silver Order (Purge & Destroy Delerium):\n- Stronghold: Camp Dawn, a gleaming fortified encampment west of the city.\n- Leaders: Knight-Captain Theodore Marshal (battle-scarred paladin commander) and Flamekeeper Ophelia Reed.\n- Goal: Eradicate delerium entirely as an unholy plague, reconsecrate the Cathedral of Saint Vitruvio, and raze the Crater if necessary.\n- Leverage: Unmatched divine healing, griffon cavalry reconnaissance, and Purge Contamination—but zero tolerance for arcane delerium hoarding or Falling Fire heresy.",
        },
        {
          id: "dodrak-ch3-s4",
          kind: "dm-notes",
          title: "The Amethyst Academy & Followers of the Falling Fire",
          text: "The Amethyst Academy (Study, Harvest & Monopolize Delerium):\n- Stronghold: Red Lion Hotel (Emberwood) and a fortified mage enclave eyeing the Inscrutable Tower.\n- Leaders: Archwizard Eldrick Runeweaver (calculating abjuration master) and field liaison River.\n- Goal: Secure the Inscrutable Tower, monopolize delerium supply for arcane innovation, and keep the Silver Order from burning the city's greatest magical resource.\n- Leverage: Magic item crafting, spell scrolls, arcane wards against the Haze, and teleportation logistics.\n\nFollowers of the Falling Fire (Embrace the Meteor's Sacrament):\n- Stronghold: Saint Selina's Monastery & the Pilgrim Camp near the Crater approach.\n- Leaders: Lucretia Mathias (serene, prophetic former high flamekeeper) and devoted champion Nathaniel Flint.\n- Goal: Guide faithful pilgrims through the Sacrament of the Falling Fire—implanting a sanctified delerium shard in the chest to achieve immunity to the Haze and spiritual transcendence.\n- Leverage: Deep knowledge of the Crater and Deep Haze, fanatical loyalty, and safe passage among pilgrim enclaves—though outsiders view their rite as terrifying heresy.",
        },
        {
          id: "dodrak-ch3-s5",
          kind: "dm-notes",
          title: "The Queen's Men, The Court of Thieves & The Six Seals",
          text: "The Queen's Men (Plunder, Subvert & Seize Shadow Power):\n- Stronghold: Buckledown Row and the secret Court of Thieves beneath the ruins.\n- Leaders: The enigmatic masked Queen of Thieves (whose true identity ties directly to the fallen royal house) and lieutenant Blackjack Mel.\n- Goal: Undermine all rival factions, corner the black-market delerium trade, and claim the Crown of Westemar on her own terms.\n- Leverage: Unrivaled espionage, smuggling tunnels bypassing Inner City walls, and willingness to deal dirty when honorable factions hesitate.\n\nThe Six Seals of Drakkenheim: Reveal to the party in this chapter that uniting Westemar—and unlocking the supreme arcane power of the Crown of Westemar—requires gathering the ancient Seals of state: the Crown of Westemar, Chancellor's Crest, Steward's Seal, Spymaster's Signet, Lord Commander's Badge, and Inscrutable Staff. Every faction wants them.",
        },
        {
          id: "dodrak-ch3-s6",
          kind: "dm-notes",
          title: "Running Strike Teams, Diplomatic Summits & Betrayal",
          text: "Keep faction tension alive on the table using three recurring set-pieces:\n- Rival Strike Teams: When a faction drops to Hostile, they send an elite 4-person squad tailored to counter the party's tactics (e.g., Silver Order paladins with radiant smites and dispels; Academy battlemages with Counterspell and Wall of Force; Queen's Men assassins using smoke bombs and poison). Strike teams aim to seize relics or force surrender rather than die pointlessly.\n- Neutral Ground Summits: Host a tense parley at the Emberwood Watchtower or a ruined plaza where two or three faction leaders demand the party hand over a contested relic or Seal. Use social skill challenges (Persuasion, Deception, Insight DC 15–17) to broker fragile concessions.\n- Sabotage & Counter-Espionage: Offer players covert heist options—stealing Academy delerium ledgers, planting forged orders at Camp Dawn, or unmasking a Queen's Men mole inside the Hooded Lanterns.",
        },
        {
          id: "dodrak-ch3-s7",
          kind: "handout",
          title: "Handout: Five Factions Dossier",
          text: "=== CONFIDENTIAL BRIEF: THE FIVE POWERS OF DRAKKENHEIM ===\n1. HOODED LANTERNS (Lord Commander Elias Drexel) — Base: Drakkenheim Garrison. Mandate: Reclaim the city and restore the royal line. Allies value discipline and loyalty.\n2. SILVER ORDER (Knight-Captain Theodore Marshal) — Base: Camp Dawn. Mandate: Purge delerium with fire and faith. Zero compromise with mages or heretics.\n3. AMETHYST ACADEMY (Archwizard Eldrick Runeweaver) — Base: Red Lion Hotel. Mandate: Harvest delerium and reclaim the Inscrutable Tower. Pays top coin for arcana.\n4. FALLING FIRE (Lucretia Mathias) — Base: Pilgrim Camp / St. Selina's. Mandate: Fulfill the meteor's prophecy via the Sacrament. Immune to the Haze.\n5. QUEEN'S MEN (The Queen of Thieves) — Base: Buckledown Row. Mandate: Control the underworld and claim the Seals by guile. Trust nothing without collateral.",
        },
        {
          id: "dodrak-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Faction Territories & Strongholds",
          text: [
            "        N         FACTION CONTROL MAP                   # = Gate/Post",
            "        ^         (Drakkenheim Region)                  * = Stronghold",
            "  +-----------------+    +-----------------+    +-----------------+",
            "  | SILVER ORDER    |    | INNER CITY      |    | FALLING FIRE    |",
            "  | * Camp Dawn     #====# (Contested)     #====# * Pilgrim Camp  |",
            "  | (West Plains)   |    | [Cathedral /    |    | & St. Selina's  |",
            "  +--------+--------+    |  Tower / Crater]|    +--------+--------+",
            "           |             +---+---------+---+             |",
            "           |                 #         #                 |",
            "  +--------+--------+   +----+----+ +--+----------+      |",
            "  | HOODED LANTERNS |   | QUEEN'S | | AMETHYST    |      |",
            "  | * Garrison      |---| MEN     | | ACADEMY     |------+",
            "  | (Shepherd's Gt) |   | * Row   | | * Red Lion  |",
            "  +--------+--------+   +----+----+ +--+----------+",
            "           |                 |         |",
            "           +--------+--------+---------+",
            "                    | (Neutral Parley Zone)",
            "             +------+------------------+",
            "             | EMBERWOOD VILLAGE       |",
            "             +-------------------------+",
            "Legend: * = Faction HQ | # = Fortified Checkpoints | === Road",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Inside the Walls (Levels 6-8)
    // =========================================================================
    {
      title: "Inside the Walls",
      order: 4,
      levelRange: "6-8",
      location: "Inner Drakkenheim",
      description:
        "Breaching Drakkenheim's towering inner fortifications, the party enters the dense, monster-haunted core of the ruined capital. Navigating the Five Gates, scaling the treacherous Cosmological Clocktower, surviving the Executioner of Slaughterstone Square, delving into the flooded Old Town Cistern, and braving the mutated horrors of Queen's Park Garden, the heroes hunt down key Seals of Drakkenheim while the faction war turns bloody.",
      sections: [
        {
          id: "dodrak-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Beyond the Five Gates",
          text: "Forty-foot curtain walls of soot-stained granite loom overhead, their battlements cracked by roots and octarine frost. Beyond the shattered portcullis, the grand boulevards of Inner Drakkenheim stretch into a thicker, shimmering violet fog. High above the rooftops, a colossal brass clockface groans against the wind while distant iron footsteps ring across flagstones stained dark with old blood.",
        },
        {
          id: "dodrak-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, The Five Gates & Inner City Pacing",
          text: "Levels 6–8. Getting inside the Inner Walls is a tactical challenge in itself:\n- Shepherd's Gate (SW): Held by the Hooded Lanterns; allies pass freely, enemies face crossbow kill-zones.\n- King's Gate (S): Crumbling choke point contested by Queen's Men scouts and roaming Haze monsters.\n- Temple Gate (E): Overrun by garmyr (mutated gnoll) warbands guarding the approach to the Cathedral.\n- Champion's Gate (W): Shattered arena district patrolled by trolls and aberrant hounds.\n- College Gate (N): Collapsed viaduct leading toward the Inscrutable Tower; laced with unstable arcane anomalies.\n- Smuggler Bypass: Queen's Men tunnels or the Old Town Cistern sewer sluices allow stealthy entry (Survival or Investigation DC 15) without alerting gate garrisons.\n\nInner City Threat: Encounter checks increase (16+ on 1d20 per hour), and monsters are deadlier—haze wights, mutated gargoyles, garmyr packs, and arcane anomalies. Milestones: Level 7 after securing two Inner City landmarks (or a Seal); Level 8 after clearing a third landmark and preparing to enter the Crater District.",
        },
        {
          id: "dodrak-ch4-s3",
          kind: "dm-notes",
          title: "The Cosmological Clocktower (C1–C4)",
          text: "A 200-foot brass-and-stone marvel overlooking the Inner City, now roosting ground for mutated harpies and their monstrous matriarch:\n- Area C1 (Base Vault & Pendulum Pit): Swinging rusted counterweights sweep the entry hall (Dexterity DC 15 or 4d6 bludgeoning and knocked prone). Investigation DC 14 spots a jammed maintenance brake.\n- Area C2 (Gearwork Ascent): Narrow spiral stairs weave through grinding cogs. Harpies use Luring Song to draw climbers off the unguarded ledges (40–80 ft. drops).\n- Area C3 (Planetary Orrery Room): Enchanted brass spheres track the moons and planes; Arcana DC 15 aligns the mechanism to reveal a secret compartment holding spell scrolls and old royal astronomical records.\n- Area C4 (The Belfry & Crimson Countess): At the summit, the Crimson Countess—a terrifying, delerium-mutated harpy matron—perches beside the cracked bell, clutching the Steward's Seal in her nest. She fights aerially, darting through broken lancet windows and calling down shrieking minions; grounding her with nets, spells, or readied attacks is the key to victory.",
        },
        {
          id: "dodrak-ch4-s4",
          kind: "dm-notes",
          title: "Slaughterstone Square & The Executioner (Q1–Q3)",
          text: "Once the proud Flagstone Square of Old Town, this vast paved plaza is now an open-air abattoir patrolled by an unstoppable clockwork terror:\n- Area Q1 (Perimeter Barricades): Shattered statues and overturned wagons offer three-quarter cover along the square's rim. Corpses of reckless scavengers still clutch pouches of gold and delerium shards.\n- Area Q2 (The Gallows Platform): In the center of the plaza sits a stone dais hiding an iron grate into the Old Town Cistern and a fallen noble courier carrying a coded letter about the Spymaster's Signet.\n- Area Q3 (The Executioner): A colossal, berserk magical construct wielding a massive executioner's axe. It automatically detects any creature stepping onto the open cobblestones and charges relentlessly, dealing devastating slashing damage and cleaving through armor. Direct combat at level 6–7 is nearly suicidal—reward clever tactics: baiting it with illusions, dashing from cover to cover while an ally draws aggro from a rooftop, or dropping into the Cistern grate before it closes.",
        },
        {
          id: "dodrak-ch4-s5",
          kind: "dm-notes",
          title: "The Old Town Cistern (U1–U4)",
          text: "A cavernous subterranean network of brick aqueducts and flooded reservoirs beneath Old Town:\n- Area U1 (Sluice Tunnels): Waist-deep, glowing contaminated water. Falling prone or submerging forces a DC 13 Constitution save against Contamination. Slimy ledges require Acrobatics DC 12 to cross at speed.\n- Area U2 (Otyugh Refuse Basins): Plague-ridden otyughs and black puddings lurk in the silt, ambushing travelers who carry bright torches.\n- Area U3 (Smuggler's Dry Vault): A hidden Queen's Men cache (Perception DC 15) containing dry rations, 300 gp, thieves' tools, and a map linking the Cistern to both Slaughterstone Square and the Castle Drakken drains.\n- Area U4 (The Duchess's Sunken Sanctum): Deep in the central reservoir dwells the Duchess—a massive, telepathic, delerium-mutated aboleth-like horror attended by enthralled fish-folk thralls. She bargains telepathically, offering safe underground passage or information on lost Seals in exchange for bringing her 'unblemished' minds or slaying rival monsters above. Fighting her requires managing underwater grappling and psychic enslavement saves (Wisdom DC 15).",
        },
        {
          id: "dodrak-ch4-s6",
          kind: "dm-notes",
          title: "Queen's Park Garden & Temple Gate Approaches (P1–P4)",
          text: "The royal family's once-glorious walled botanical sanctuary, warped into a vibrant, predatory jungle by the Haze:\n- Area P1 (Shattered Gatehouse): Petrified statues of panicked courtiers freeze the moment the meteor hit; Medusa-like or basilisk-touched stone predators prowl the hedges.\n- Area P2 (The Thorn Labyrinth): Shifting barbed briars close behind intruders (Survival DC 15 to navigate without triggering grasping vines—Strength DC 14 to escape).\n- Area P3 (The Glass Conservatory): Cracked dome housing bioluminescent carnivorous plants and mutated shambling mounds fed by glowing delerium sap. Rare botanical reagents here are worth 500+ gp to alchemists.\n- Area P4 (The Royal Grotto): Beneath a weeping willow of crystal leaves lies a hidden royal shrine containing an intact portrait and genealogy scroll of House von Kessel—vital evidence for proving or disproving a claimant's bloodline in the endgame—alongside the Chancellor's Crest or a direct clue to its vault.",
        },
        {
          id: "dodrak-ch4-s7",
          kind: "handout",
          title: "Handout: Royal Seals & Inner City Gate Brief",
          text: "=== HOODED LANTERN INTELLIGENCE SUMMARY: INNER CITY ===\nGATES: Shepherd's Gate is ours. King's Gate is Queen's Men country. Avoid Temple Gate unless armed for a warband of garmyr. College Gate is warped by wild magic.\n\nKNOWN SEAL LEADS:\n- Steward's Seal: Rumored carried off by winged horrors nesting atop the Cosmological Clocktower.\n- Lord Commander's Badge: Held securely by Elias Drexel.\n- Chancellor's Crest & Spymaster's Signet: Last traced to Old Town, Slaughterstone Square, and the Queen's Park archives.\n- Inscrutable Staff: Locked within the fractured Inscrutable Tower.\n- Crown of Westemar: Still rests within Castle Drakken—guarded by the worst the Haze has birthed.",
        },
        {
          id: "dodrak-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Inner Drakkenheim & Keyed Sites",
          text: [
            "        N         INNER DRAKKENHEIM                     # = City Gate",
            "        ^         (Inside the Curtain Walls)            = = Cistern",
            "    =============# [College Gate] =============",
            "    |            |                            |",
            "    |    +-------+--------+   +------------+  |",
            "    |    | P1-P4 Queen's  |   | Crater     |  #",
            "    #    | Park Garden    |   | Approach   |  | [Temple Gate]",
            " [Champ. +-------+--------+   | (Ch. 5)    |  |",
            "  Gate]          |            +-----+------+  |",
            "    |    +-------+--------+         |         |",
            "    |    | Q1-Q3 Slaughter|   +-----+------+  |",
            "    |    | stone Square   |---| C1-C4      |  |",
            "    |    | (Executioner)  |   | Clocktower |  |",
            "    |    +=======#========+   +-----+------+  |",
            "    |            = (U1-U4 Cistern)  |         |",
            "    ====# [Shepherd's] ======# [King's Gate] ==",
            "Legend: C1-C4 Clocktower | Q1-Q3 Slaughterstone Square",
            "        U1-U4 Old Town Cistern (Underground) | P1-P4 Queen's Park",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Heart of Chaos (Levels 8-10)
    // =========================================================================
    {
      title: "Heart of Chaos",
      order: 5,
      levelRange: "8-10",
      location: "Crater District",
      description:
        "Stepping across the glassed rim of the Crater District, the heroes brave the lethal Deep Haze at the epicenter of Drakkenheim's cataclysm. Traversing vitrified crystal ravines, descending toward the pulsing Delerium Heart, and infiltrating the octarine-lit outer bailey of Castle Drakken, the party faces extreme arcane anomalies, monstrous Haze elementals, and desperate faction strike teams racing to control or destroy the meteor's core.",
      sections: [
        {
          id: "dodrak-ch5-s1",
          kind: "read-aloud",
          title: "Scene: On the Glassed Rim of the Crater",
          text: "The cobblestones melt into slick black obsidian at your boots. Ahead, a half-mile-wide bowl of shattered stone drops into swirling, luminous violet mist so thick it crackles like static against your armor. Jagged spires of glowing delerium jut like ribs from the abyssal floor, and far above the northern cliffside, Castle Drakken hangs silhouetted against a sky fractured with pale octarine lightning.",
        },
        {
          id: "dodrak-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Deep Haze Survival & Arcane Anomalies",
          text: "Levels 8–10. The Crater District is enveloped in Deep Haze, raising survival stakes dramatically:\n- Deep Haze Save: Every hour spent inside the Deep Haze forces a DC 15 Constitution saving throw (failure = 1 level of Contamination). Without Aqua Expurgo, Falling Fire Sacrament immunity, or high-level abjuration wards (e.g., Neutralizing Field / specialized Academy charms), a party will mutate rapidly.\n- Arcane Anomalies: Whenever a spell of 1st level or higher is cast inside the Crater, roll 1d20. On a 1–3, an eldritch surge triggers (e.g., gravity reverses for 1 round, a burst of octarine lightning deals 4d6 force/necrotic in a 15-ft. radius, or an illusory double splits off from the caster).\n- Visibility & Navigation: Heavy luminous fog limits clear sight to 60 feet; compasses spin wildly (Survival DC 16 to hold a course toward the Delerium Heart).\n\nMilestones: Advance to level 9 after surviving the Crater's Edge and confronting the Delerium Heart's outer guardians; advance to level 10 after breaching Castle Drakken's bailey or resolving a major Crater crisis.",
        },
        {
          id: "dodrak-ch5-s3",
          kind: "dm-notes",
          title: "Crater's Edge & Crystal Ravines (E1–E4)",
          text: "The fractured descent from the Inner City into the blast basin:\n- Area E1 (The Vitrified Rim): Falling Fire sentinels maintain a small prayer-cairn at the safe lip of the Crater. Lucretia Mathias's followers warn travelers not to profane the 'sacred meteor' and may guide allied parties along a stable switchback.\n- Area E2 (Delerium Geode Field): Massive crystalline clusters pulse with rhythmic light. Harvesting a pristine geode (worth 5,000 gp) requires careful tools (Sleight of Hand or Arcana DC 16); failure cracks the shell, triggering an Arcane Anomaly burst (Dexterity DC 15 or 5d6 force damage plus a DC 14 Con save vs. Contamination).\n- Area E3 (Gravity Shear Ravine): Floating boulders drift lazily across a 40-foot chasm. Crossing requires Athletics or Acrobatics DC 15, flight, or tethered ropes; Haze elementals materialize from the mist mid-crossing to hurl climbers downward.\n- Area E4 (Shattered Academy Outpost): The remains of an early Amethyst Academy expedition. Searching the collapsed ward-tent (Investigation DC 15) yields 2 doses of Aqua Expurgo, a scroll of Protection from Energy, and telemetry logs mapping the unstable resonance of the Delerium Heart.",
        },
        {
          id: "dodrak-ch5-s4",
          kind: "dm-notes",
          title: "The Delerium Heart — Descent to the Epicenter (H1–H4)",
          text: "At the dead center of the Crater lies the surviving core of the meteor—a vast, beating mass of crystalline flesh and eldritch star-metal:\n- Area H1 (The Prismatic Crust): Translucent crystal shelves bridge boiling pools of liquid octarine mist. Creatures starting their turn in the mist take 3d6 necrotic damage and risk Contamination (DC 15 Con).\n- Area H2 (The Shifting Labyrinth): Reality warps; corridors twist back on themselves unless a navigator succeeds on Arcana or Survival DC 16, or follows the steady, rhythmic pulse of the Heart.\n- Area H3 (The Guardian Ring): Patrolled by Haze Elementals, mutated star-spawn, and crystallized husks of fallen paladins and mages who tried to claim the core years ago.\n- Area H4 (The Delerium Heart): A colossal, hovering crystalline organ radiating waves of mutagenic energy. Simply approaching within 60 feet imposes disadvantage on Concentration checks unless warded. The party cannot permanently destroy the Heart by mundane blades alone—discovering its planar anchor reveals that only a decisive endgame action (the Silver Order's sacred purge, the Academy's containment matrix, Falling Fire's cosmic rite, or a Wish from the Crown of Westemar) can settle its fate.",
        },
        {
          id: "dodrak-ch5-s5",
          kind: "dm-notes",
          title: "Castle Drakken — Outer Bailey & Haunted Halls (D1–D4)",
          text: "Perched on the jagged cliff overlooking the Crater, the royal fortress serves as a terrifying prelude to the campaign's final acts:\n- Area D1 (The Broken Causeway): A narrow stone bridge spanning a sheer drop into the Haze, swept by wind and guarded by gargoyle sentinels perched on ruined balustrades.\n- Area D2 (Outer Bailey & Gatehouse): Collapsed barracks littered with rusted von Kessel banners. A pack of mutated royal warhounds and undead knights patrol the courtyard.\n- Area D3 (The Shattered Great Hall): Octarine light pours through blown-out stained glass. Spectral reenactments of the royal family's final banquet play out in silence; an Insight or History DC 15 check reveals crucial lore about the night the meteor struck and where the royal seals were scattered.\n- Area D4 (The Gallery of Kings): Portraits of past monarchs bleed violet frost. Here, the party can scout the sealed doors leading deeper into the royal throne sanctum (revisited in Chapter 7) or clash with a Hollow Sovereign / mutated royal champion guarding a hidden vault containing a royal heirloom or Seal lead.",
        },
        {
          id: "dodrak-ch5-s6",
          kind: "dm-notes",
          title: "Boss Tactics — Crater Horrors & Rival Interventions",
          text: "Make Crater combat feel surreal, hazardous, and tactically unforgettable:\n- Haze Elemental & Hollow Sovereign Tactics: Pair a heavy melee anchor (the Hollow Sovereign or mutated champion) with mobile Haze Elementals that phase through crystal cover, blind targets with prismatic fog, and inflict Contamination on failed saves.\n- Lair Actions (Initiative 20): Cycle between (1) Gravity Flux (all creatures within 60 ft. make a DC 15 Strength save or float 15 ft. upward until next round), (2) Crystal Detonation (a nearby delerium shard explodes in a 15-ft. radius, DC 15 Dex or 4d6 force), and (3) Mist Surge (visibility drops to 15 ft. and unprotected creatures make a DC 14 Con save vs. Contamination).\n- Faction Interference: At the climax of the Crater delve, have a rival faction's strike team arrive—such as Silver Order inquisitors attempting to detonate a sacred ward, or Academy mages deploying a crystal siphon—forcing an urgent three-way confrontation or desperate alliance.",
        },
        {
          id: "dodrak-ch5-s7",
          kind: "handout",
          title: "Handout: Academy Arcane Survey — Crater Core Readings",
          text: "=== AMETHYST ACADEMY FIELD LOG #44 (RECOVERED AT CRATER'S EDGE) ===\nOBSERVATION 1: Normal Haze ends at the obsidian rim. Beyond this line, Deep Haze saturates lungs within the hour. Do NOT enter without Aqua Expurgo or active abjuration shielding.\nOBSERVATION 2: Spellcasting inside the basin triggers unpredictable spatial recoil. Keep teleportation and high-tier evocations to a minimum.\nOBSERVATION 3: The central crystal mass—designated the 'Delerium Heart'—is not merely a mineral deposit. It pulses with a planar heartbeat tied to a distant cosmic rift. Physical destruction without sealing the rift will only scatter the contamination wider.",
        },
        {
          id: "dodrak-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Crater District & Castle Drakken Ridge",
          text: [
            "        N         THE CRATER DISTRICT                   ~ = Deep Haze",
            "        ^         (Epicenter & Castle Ridge)            * = Geode/Core",
            "              +-------------------------------+",
            "              | CASTLE DRAKKEN (Cliff Ridge)  |",
            "              | [D2 Bailey]--[D3 Great Hall]  |",
            "              |              [D4 Gallery]     |",
            "              +---------------+---------------+",
            "                              | (D1 Causeway)",
            "      ~~~~~~~~~~~~~~~~~~~~~~~~#~~~~~~~~~~~~~~~~~~~~~~~~",
            "    ~~  +------------+   +----+-------+   +----------+ ~~",
            "   ~~   | E4 Academy |   | H3 Guard   |   | E3 Grav. |  ~~",
            "   ~~   | Outpost    |---| Ring       |---| Ravine   |  ~~",
            "   ~~   +------------+   +----+-------+   +----+-----+  ~~",
            "    ~~                        |                |       ~~",
            "     ~~            +----------+----------+     |      ~~",
            "      ~~           | H1-H2 Prism Crust   |     |     ~~",
            "       ~~          | [H4 DELERIUM HEART*]|     |    ~~",
            "        ~~         +----------+----------+     |   ~~",
            "         ~~~~~~~~~~~~~~~~~~~~~|~~~~~~~~~~~~~~~~|~~~",
            "                [E1 Vitrified Rim]----[E2 Geode Field*]",
            "Legend: E1-E4 Crater Rim | H1-H4 Delerium Heart | D1-D4 Castle",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — The Cathedral (Levels 10-11)
    // =========================================================================
    {
      title: "The Cathedral",
      order: 6,
      levelRange: "10-11",
      location: "Cathedral of Saint Vitruvio",
      description:
        "Rising above the eastern ruins of Inner Drakkenheim, the colossal Cathedral of Saint Vitruvio has been desecrated into the bone-strewn citadel of the Lord of the Feast and his mutated garmyr hordes. Leading an assault or covert infiltration through the cloisters, shattered nave, choir lofts, and consecrated undercroft crypts, the heroes must recover the sacred relics of Saint Vitruvio and slay the garmyr warlord before the rival factions tear the sanctuary apart.",
      sections: [
        {
          id: "dodrak-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Beneath the Shattered Rose Window",
          text: "Twin belltowers of blackened limestone stab into the violet fog like broken spears. Across the grand plaza of Saint Vitruvio, towering bonfires crackle around piles of gnawed armor and tattered Silver Order banners. From within the gaping archway of the cathedral nave echoes a deafening, rhythmic chant of barking laughter and iron cleavers hammered against sacred marble.",
        },
        {
          id: "dodrak-ch6-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Cathedral Siege & Faction Stakes",
          text: "Levels 10–11. The Cathedral of Saint Vitruvio is both a mega-encounter dungeon and a pivotal faction flashpoint:\n- Silver Order Objective: Knight-Captain Theodore Marshal wants the Cathedral purged, the Lord of the Feast slain, and the sacred relics secured to reconsecrate the city.\n- Falling Fire Objective: Lucretia Mathias views Saint Vitruvio's reliquary as proof of the Sacred Flame's evolution and wants the Cathedral preserved as a holy site for her pilgrims.\n- Hooded Lanterns / Queen's Men: Both want the garmyr warlord eliminated to clear Temple Gate and claim the Cathedral's vast treasury and political prestige.\n\nApproach Options: Players can (1) coordinate a joint distraction assault with an allied faction while the PCs slip into the nave, (2) infiltrate silently via the ruined belltower or undercroft drainage crypts (Stealth DC 16), or (3) fight straight through the plaza barricades in an epic siege.\n\nMilestone: Advance to level 11 upon defeating the Lord of the Feast and securing the Relics of Saint Vitruvio.",
        },
        {
          id: "dodrak-ch6-s3",
          kind: "dm-notes",
          title: "Cathedral Plaza, Cloisters & Desecrated Nave (V1–V4)",
          text: "The outer perimeter and massive central hall are swarming with garmyr (mutated gnoll) warriors, berserkers, and hellhound packs:\n- Area V1 (Bone-Strewn Plaza): Ringed by spiked palisades and watch-fires. Garmyr archers occupy the portico parapet (half cover); loud spells alert the outer pack within 1 round.\n- Area V2 (The Ruined Cloisters): Arched walkways choked with rubble and hanging iron cages holding captured scouts or pilgrims. Freeing prisoners (Thieves' Tools DC 14) wins grateful allies who know the secret stair down to the crypts.\n- Area V3 (Collapsed Belltower): A perilous vertical infiltration route (Athletics DC 15). Halfway up, a jammed bronze bell can be severed (Strength DC 16 or targeted damage) to crash onto the plaza garmyr below, dealing 6d6 bludgeoning in a 20-ft. radius and creating massive chaos.\n- Area V4 (The Grand Nave): 60-foot vaulted ceilings supported by marble pillars. Desecrated pews are heaped into makeshift barricades while garmyr priests chant over blood-filled fonts. Fighting from pillar to pillar prevents encirclement by pack-tactics bruisers.",
        },
        {
          id: "dodrak-ch6-s4",
          kind: "dm-notes",
          title: "Choir Lofts, Reliquary Vaults & Undercroft Crypts (V5–V8)",
          text: "Above and below the nave lie the Cathedral's sacred secrets:\n- Area V5 (Shattered Organ & Choir Lofts): Overlooks the High Altar from 30 feet up—an ideal vantage for archers and spellcasters. A pack of winged garmyr stalkers or mutated gargoyles guards the catwalks.\n- Area V6 (Consecrated Reliquary Chamber): Sealed behind gilded bronze doors etched with the Litany of Saint Vitruvio. Opening them without triggering the radiant flame ward (Dexterity DC 16 or 6d6 radiant/fire damage) requires reciting the correct verse from the Litany (Religion DC 15 or using the Handout) or dispelling the ward.\n- Area V7 (Undercroft Crypts): Cool, Haze-resistant catacombs where generations of Flamekeepers rest. Undead guardians rise only if the party bears unshielded delerium or profanes the tombs; respectful visitors can take a desperately needed Short Rest inside the consecrated alcove.\n- Area V8 (Saint Vitruvio's Tomb): Houses the legendary Relics of Saint Vitruvio—such as the Phylactery of Saint Vitruvio, the Sacred Sceptre, or the Flamekeeper's Mantle—which grant potent radiant power and decisive leverage over both the Silver Order and Falling Fire.",
        },
        {
          id: "dodrak-ch6-s5",
          kind: "dm-notes",
          title: "High Altar — Boss Fight: The Lord of the Feast (V9)",
          text: "At the eastern apse, atop a throne of shattered marble and gilded skulls, reigns the Lord of the Feast—a hulking, mutated garmyr warlord clad in looted silver plate and wielding a jagged sacrificial greataxe:\n- Arena Layout: A tiered marble dais flanked by burning braziers (2d6 fire if pushed in) and overlooked by the Choir Lofts (V5). Pillars offer cover from ranged attacks, while a glowing chasm cracked by the meteor splits the rear apse.\n- Boss Tactics: The Lord of the Feast thrives on momentum. He uses brutal multiattacks, a terrifying Blood-Frenzy Roar (Wisdom DC 16 or frightened; allies gain advantage on melee attacks), and legendary actions to leap across the dais or command garmyr fanatics to swarm wounded spellcasters.\n- Phase Shift: At half HP, he shatters a delerium talisman strapped to his chest—erupting in octarine flame that adds necrotic/Contamination pressure (DC 15 Con save on heavy hits) while driving him into reckless fury. Radiant damage and Sacred Flame relics disrupt his regeneration and weaken his frenzy.",
        },
        {
          id: "dodrak-ch6-s6",
          kind: "dm-notes",
          title: "Reconsecration & Endgame Faction Ultimatums",
          text: "The moment the Lord of the Feast falls, the political fallout hits immediately:\n- Claiming the Relics: Carrying the Relics of Saint Vitruvio out of the Cathedral forces a showdown at the steps if both Silver Order and Falling Fire forces are present. Allow a dramatic parley (Persuasion/Intimidation DC 17) or decisive stand.\n- Reconsecrating the Altar: Performing a cleansing ritual at the High Altar drives the Haze back from the Cathedral grounds, creating a gleaming safe haven right inside Inner Drakkenheim.\n- Setting Up the Finale: With the Cathedral secured and the heroes at level 11, the surviving factions mobilize for the final convergence—whether to storm the Inscrutable Tower, unlock the Cosmos Shrine, or claim the Throne of Westemar.",
        },
        {
          id: "dodrak-ch6-s7",
          kind: "handout",
          title: "Handout: The Litany of Saint Vitruvio & Reliquary Note",
          text: "=== EXCERPT FROM THE LITANY OF SAINT VITRUVIO ===\n'When shadow swallows the hearth, hold fast the golden spark.\nSpeak the three vows before the bronze threshold:\n  First, to burn away malice without consuming the innocent;\n  Second, to carry light into the deepest dark without fear;\n  Third, to yield the flame when another's need is greater.'\n\n--- MARGIN NOTE BY FLAMEKEEPER OPHELIA REED ---\n'The crypt beneath the High Altar resists the Haze. If you can reach Saint Vitruvio's tomb before the beasts breach the bronze seal, the Phylactery and Sceptre will turn the tide against the Lord of the Feast.'",
        },
        {
          id: "dodrak-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Cathedral of Saint Vitruvio & Crypts",
          text: [
            "        N         CATHEDRAL OF SAINT VITRUVIO           # = Bronze Door",
            "        ^         (Inner City East — Ground/Crypt)      = = Crypt Stair",
            "                  +-------------------+                 * = Reliquary",
            "                  | V2 Cloisters      |",
            "                  | (Cages/Prisoners) |",
            "                  +---------#---------+",
            "  +-----------+             |             +------------------+",
            "  | V3 Broken |   +---------+---------+   | V5 Choir Lofts   |",
            "  | Belltower |   | V4 Grand Nave     |   | (30 ft. Balcony) |",
            "  +-----+-----+   | (Pillar Cover &   |   +--------+---------+",
            "        |         |  Garmyr Packs)    |            |",
            "  +-----+-----+   +---------+---------+   +--------+---------+",
            "  | V1 Plaza  #===#  West   |  East   #===# V9 High Altar    |",
            "  | Bonfires  |   |  Arch   |  Steps  |   | (Lord of Feast)  |",
            "  +-----------+   +---------+---------+   +---+----------+---+",
            "                            =                 |          |",
            "                  +---------+---------+   +---#------+   |",
            "                  | V7 Undercroft     #===# V6 Relic |   |",
            "                  | Crypts (Safe)     |   | Vault *  |   |",
            "                  +---------+---------+   +----------+   |",
            "                            +--[V8 St. Vitruvio Tomb *]--+",
            "Legend: V1-V4 Exterior/Nave | V5 Lofts | V6-V8 Crypts | V9 Boss",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — The Cosmos Shrine (Levels 11-13)
    // =========================================================================
    {
      title: "The Cosmos Shrine",
      order: 7,
      levelRange: "11-13",
      location: "Cosmos Shrine",
      description:
        "In the shattering finale of the campaign, the heroes ascend through the fractured anti-gravity spires of the Inscrutable Tower and breach the hidden Cosmos Shrine where Drakkenheim's meteoric rift bleeds into the astral void. Gathering the final Seals of Westemar and confronting the ultimate guardian of the throne and rift, the party executes the decisive rite that seals Drakkenheim's destiny and determines which faction—or new sovereign—inherits the ashes.",
      sections: [
        {
          id: "dodrak-ch7-s1",
          kind: "read-aloud",
          title: "Scene: Where Fractured Spires Meet the Astral Rift",
          text: "Gravity loses its grip as you step onto the shattered upper terrace. Broken granite arches float in slow, silent orbit around a blinding fissure of octarine starlight. Above the drifting debris of the Inscrutable Tower opens the Cosmos Shrine—a celestial rotunda of silver constellations where the Crown of Westemar gleams beside a pulsing tear in the fabric of the planes.",
        },
        {
          id: "dodrak-ch7-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Endgame Convergence & Level 11–13 Climax",
          text: "Levels 11–13. Chapter 7 unites the campaign's three ultimate threads—the arcane mystery of the Inscrutable Tower, the planar rift at the Cosmos Shrine, and the political climax over the Throne of Westemar:\n- Prerequisites: By now the party holds (or is racing to seize) the majority of the Six Seals of Drakkenheim and has committed to an allied faction—or forged an independent coalition.\n- Endgame Pressure: Rival factions launch their final moves simultaneously. While allied troops hold the outer approaches (or clash with enemies in the streets below), the PCs must penetrate the fractured spire, solve the Cosmos Shrine's astral wards, and complete their chosen rite.\n- Milestones: Advance to level 12 after breaching the Inscrutable Tower nexus and reaching the Cosmos Shrine; award level 13 as the heroic capstone upon completing the final rite and resolving the fate of Westemar.",
        },
        {
          id: "dodrak-ch7-s3",
          kind: "dm-notes",
          title: "The Inscrutable Tower & Fractured Nexus (T1–T4)",
          text: "The 360-foot headquarters of the Amethyst Academy was sheared clean in half by the meteor, its upper tiers suspended by wild anti-gravity:\n- Area T1 (The Shattered Base & Arcane Locks): Sealed behind prismatic force-barriers. Disabling them requires an Academy signet, Dispel Magic (DC 17), or Arcana DC 17 to invert the ward runes.\n- Area T2 (The Anti-Gravity Breach): A 60-foot vertical gap filled with drifting masonry and arcane lightning arcs. Moving between floating platforms requires flight, teleportation, or Athletics/Acrobatics DC 16; falling risks being whipped into wild-magic currents (5d6 force).\n- Area T3 (The Forbidden Archives): Guarded by iron golems, shield guardians, and corrupted arcane constructs. Contains the Inscrutable Staff (one of the Six Seals) and star-charts revealing how the meteor tore open a cosmic doorway.\n- Area T4 (The Teleportation Nexus): A fractured circle of glowing runes connecting the upper tower directly to the Cosmos Shrine and the royal sanctum of Castle Drakken. Activating it safely (Arcana DC 16) avoids a hostile planar echo ambush.",
        },
        {
          id: "dodrak-ch7-s4",
          kind: "dm-notes",
          title: "The Cosmos Shrine — Celestial Orrery & Planar Threshold (A1–A4)",
          text: "An ancient, star-carved sanctuary suspended where Old Gods cosmology collides with the meteor's eldritch rift:\n- Area A1 (The Starlight Vestibule): Polished obsidian floor reflecting an alien night sky. Stepping off the silver constellation paths triggers gravitational snares (Strength DC 16 or restrained and pulled toward the void edge).\n- Area A2 (The Celestial Orrery Puzzle): Three concentric rings of floating bronze planets must be aligned to stabilize the planar rift—either to seal it, channel it, or purge it. Clues etched in the Shrine's pillars (Arcana, History, or Religion DC 16) reveal the alignment: Dawn (Purge), Zenith (Containment), or Eclipse (Transcendence). Misalignment summons star-spawn or Haze elementals.\n- Area A3 (The Astral Bridge): A narrow span of solid starlight leading to the central dais; winds of psychic static impose a DC 16 Wisdom save or 4d6 psychic damage to creatures crossing without cover or focus.\n- Area A4 (The Planar Threshold): At the shrine's core hovers the crystalline tear in reality feeding the Haze across Drakkenheim. Channeling the Six Seals or Sacred Flame relics here reshapes the fate of the entire city.",
        },
        {
          id: "dodrak-ch7-s5",
          kind: "dm-notes",
          title: "The Throne of Westemar & The Six Seals Rite (W1–W3)",
          text: "Whether integrated into the Cosmos Shrine's astral projection of the royal court or accessed via the Nexus straight into Castle Drakken's inner sanctum, the final rite centers on sovereignty and sacrifice:\n- Area W1 (The Royal Antechamber): Barred by the final rival faction leader—or a desperate coalition of whichever factions the party opposed (e.g., an opposing strike-team leader, the Queen of Thieves making her masterstroke, or Knight-Captain Marshal demanding the city be burned).\n- Area W2 (The Throne of Westemar): Placing the gathered Seals of Drakkenheim upon the dais unlocks the Crown of Westemar's legendary Wish-tier sovereignty magic. Each Seal present reduces the rite's casting time and grants the party a protective boon during the final battle.\n- Area W3 (The Final Choice): The bearer of the Crown (or ritual leader) must execute the decisive act over 3 tense rounds while defended by allies: (1) Purge the Haze and banish the meteor's taint, (2) Contain and harvest the rift for arcane mastery, (3) Complete the Falling Fire's cosmic awakening, or (4) Claim the throne and rebuild Westemar by steel and guile.",
        },
        {
          id: "dodrak-ch7-s6",
          kind: "dm-notes",
          title: "Climax Boss Tactics & Five-Faction Epilogues",
          text: "Structure the finale as a two-stage set-piece so both cosmic horror and human drama shine:\n- Stage 1 (The Rival Reckoning): A hostile faction champion or the Queen of Thieves attempts to hijack the rite mid-ceremony, using tactical spellcasting, counterspells, and terrain control.\n- Stage 2 (The Amalgam / Rift Avatar): As the Cosmos Shrine destabilizes, an eldritch avatar of the Haze—the Hollow Sovereign or a colossal Delerium Amalgam—bursts from the rift. Run it with Legendary Resistance (3/day), Legendary Actions (octarine beam, gravity slam, summon Haze sparks), and Lair Actions that shift the floating platforms.\n- Epilogues by Faction Victory:\n  * Hooded Lanterns: The Haze recedes slowly; a crowned monarch restores Westemar amid fragile peace.\n  * Silver Order: Blinding sacred fire scours the Crater clean—saving the realm at the cost of Drakkenheim's arcane heritage.\n  * Amethyst Academy: A titanic arcane dome traps the rift, turning Drakkenheim into a lucrative, perilous magical citadel.\n  * Falling Fire: The Sacrament spreads across the continent, ushering in a radiant, eerie new age of crystalline faithful.\n  * Queen's Men: A shadow monarch rules from the broken throne, controlling the world's rarest illicit resource.",
        },
        {
          id: "dodrak-ch7-s7",
          kind: "handout",
          title: "Handout: Royal Seals of Westemar — Convergence Brief",
          text: "=== ARCHIVAL PROTOCOL: THE SIX SEALS & THE COSMIC RITE ===\nWhen the Seals of Westemar are united before the Throne or the Astral Threshold, their ancient oaths resonate as one:\n1. CROWN OF WESTEMAR — Sovereignty & the Final Wish.\n2. LORD COMMANDER'S BADGE — Shield of the Realm (warding allies).\n3. CHANCELLOR'S CREST — Voice of Law (stabilizing the ritual).\n4. STEWARD'S SEAL — Warden of Stone (anchoring the floating ruin).\n5. SPYMASTER'S SIGNET — Veil of Secrets (piercing rival illusions).\n6. INSCRUTABLE STAFF — Key of the Arcana (commanding the rift).\n\nWARNING: Once the Orrery aligns and the rite begins, the Rift will fight back. Hold the dais for three turns to seal Drakkenheim's fate forever.",
        },
        {
          id: "dodrak-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — Cosmos Shrine, Fractured Tower & Throne",
          text: [
            "        N         THE COSMOS SHRINE & NEXUS             ~ = Astral Void",
            "        ^         (Endgame Convergence)                 * = Rift/Throne",
            "  ~~~~~~~~~~~~~~~~~~~~  ASTRAL RIFT  ~~~~~~~~~~~~~~~~~~~~",
            "  ~~             +-----------------------+             ~~",
            "  ~~             | A4 Planar Threshold * |             ~~",
            "  ~~             | (Final Rite & Avatar) |             ~~",
            "  ~~             +-----------+-----------+             ~~",
            "  ~~                         | (A3 Starlight Bridge)   ~~",
            "  ~~      +------------------+------------------+      ~~",
            "  ~~      | A2 Celestial Orrery (Ring Puzzle)   |      ~~",
            "  ~~      +------------------+------------------+      ~~",
            "  ~~                         |                         ~~",
            "  ~~      +------------------+------------------+      ~~",
            "  ~~      | A1 Starlight Vestibule              |      ~~",
            "  ~~~~~~~~+---------#-------------------+-------+~~~~~~~~",
            "                    | (Nexus Portal)    |",
            "  +-----------------+-----+   +---------+---------------+",
            "  | INSCRUTABLE TOWER     |   | THRONE SANCTUM (W1-W3)  |",
            "  | [T1 Lock]=[T2 Breach] |   | [W1 Antechamber]        |",
            "  | [T3 Archives]-[T4]    |   | [W2-W3 Throne & Seals*] |",
            "  +-----------------------+   +-------------------------+",
            "Legend: T1-T4 Inscrutable Tower | A1-A4 Cosmos Shrine | W1-W3 Throne",
          ].join("\n"),
        },
      ],
    },
  ];
}
