import type { TemplateChapter } from "../../types";

/**
 * Full 4-chapter DM guide structure for The Dark of Hot Springs Island (HotSI).
 * Preserves exact canonical order (1-4), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function hotsiChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Arrival at Hot Springs Island (Levels 4-5)
    // =========================================================================
    {
      title: "Arrival at Hot Springs Island",
      order: 1,
      levelRange: "4-5",
      location: "Hot Springs Island Coast",
      description:
        "Contracted by the Martel Company and its sharp-tongued port factor Jeremy Rand, the party makes landfall on the steaming black-sand beaches of Hot Springs Island. Navigating coastal shipwrecks, tidal fumaroles, and the overgrown outskirts of Hot Springs City, the adventurers learn the watch-turn hexcrawl rhythm, harvest volatile botanicals and red crystal, and catch their first glimpse of the island's ruthless faction war.",
      sections: [
        {
          id: "hotsi-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Landfall on the Black-Sand Shore",
          text: "Warm surf hisses across wet volcanic grit as the Martel Company longboat backs away toward the waiting brigantine beyond the reef. Towering above the emerald canopy, a jagged caldera vents ribbons of pale sulfur smoke into a cloudless sky. Half-buried marble columns lean out of the jungle vines just past the tideline, and somewhere inland a rhythmic drumbeat answers the distant roar of a geyser.",
        },
        {
          id: "hotsi-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Martel Company Charter & Watch-Turn Hexcrawl",
          text: "Starting Level: 4. The Martel Company—represented at Swordfish Bay by ex-pirate factor Jeremy Rand—runs an exploitative Adventurer's Guild that drops crews onto Hot Springs Island with a salvage charter, levies a steep cut (30–50%) on recovered relics, and refuses early extraction unless a crew burns a company signal flare at the landing cairn.\n\nWatch-Turn Hexcrawl Loop:\n- Time is tracked in 4-hour Watches (6 Watches per day). Crossing into an adjacent hex, thoroughly exploring a point of interest, or making camp consumes 1 Watch.\n- Every Watch, roll 1d6 for encounters (1–2 in contested zones, 1 in quiet coves) and check geothermal/weather shifts (scalding rain squalls, sulfur mist, or tidal surges).\n- Combat on Hot Springs Island is asymmetric and lethal; reward scouting, parley, misdirection, and environmental tactics over stand-up brawls.\n\nMilestones: Advance to level 5 once the party establishes a defensible coastal camp, survives two inland or reef expeditions, and secures actionable faction intelligence or notable salvage.",
        },
        {
          id: "hotsi-ch1-s3",
          kind: "dm-notes",
          title: "Coastal Landing Zones — Bay, Shipwrecks & City Outskirts (C1–C4)",
          text: "Use these four keyed coastal sites to anchor the party's first 2–3 days ashore:\n- Area C1 (Martel Landing & Signal Cairn): Sheltered black-sand cove marked by an iron beacon brazier. Searching the driftwood berm (Investigation DC 13) uncovers a buried waterproof crate left by a previous crew containing 3 days of rations, 2 signal flares, and a charcoal-sketched warning about salamander tax patrols.\n- Area C2 (Shipwreck Shoals): Three splintered hulls—a merchant brig, a gilded elven pleasure barge, and a smuggler sloop—wedged into jagged volcanic coral. Swimming or wading hazards require Dexterity DC 13 (or 2d6 slashing from razor coral). Territorial reef predators prowl at high tide. Inside the elven barge's flooded cabin, a barnacle-sealed strongbox (Thieves' Tools DC 14) holds 140 gp in tarnished silver, two intact alabaster bath-tokens, and a brass diving bell.\n- Area C3 (Tidal Fumaroles & Salt Caves): Steaming littoral caverns that flood completely every two Watches (Survival DC 13 to read the tide lines). Mischievous steam imps hoard shiny trinkets in the upper crevices, while a wounded Night Axe ogre scout named Krell hides in a dry alcove and will trade inland trail intel for healing.\n- Area C4 (Hot Springs City Outskirts): The seaward fringe of the ruined elven resort. Shattered rose-marble colonnades and vine-choked pavilions conceal giant web-spinning predators (Perception DC 15 to spot translucent strands; Strength DC 14 to break free) and easy-to-grab marble statuettes worth 50–100 gp each.",
        },
        {
          id: "hotsi-ch1-s4",
          kind: "dm-notes",
          title: "Jungle Botanicals, Foraging & The Red Crystal Economy",
          text: "The island's flora and minerals are active tools and hazards rather than scenery:\n- Red Crystal: Translucent crimson mineral flickering with trapped firelight. It holds enchantments remarkably well and fuels the island's economy. Ground into powder and inhaled, a dose grants temporary etherealness (1 minute), but cumulative exposure constricts the lungs (Constitution DC 14 per dose; 72 cumulative hours of exposure is fatal). Svarku's Fuegonauts violently guard the inland veins, while Martel smugglers pay 150–250 gp per pound.\n- Ambermoss (Nature DC 13 to harvest): Golden lichen growing near warm springs; brewed into tea, it restores 1d6 HP and soothes sulfur-burn.\n- Quickweed: Whip-like jungle tendrils that lash out at motion (Dexterity DC 13 or restrained; fire or slashing clears it).\n- Sleeping Ivy: Pale violet blossoms releasing drowsy pollen when disturbed (Constitution DC 14 or fall unconscious for 10 minutes).\n- Shadow Lilies: Bioluminescent night-blooming petals prized by mainland alchemists (25 gp per intact flower; wilts in direct sunlight).\n- Navigation: Dense steam-jungle imposes Survival DC 13 to hold a compass bearing; failure drifts the party 1 hex off-course and burns an extra Watch.",
        },
        {
          id: "hotsi-ch1-s5",
          kind: "dm-notes",
          title: "Coastal NPCs, Reaction Rolls & Smuggler Hooks",
          text: "Whenever the party meets island inhabitants, roll 2d6 for initial disposition (2–3 immediate hostility, 4–6 wary/demanding toll, 7–9 cautious parley, 10–11 open to trade or gossip, 12 eager alliance) and adjust for faction reputation.\n\nKey Coastal Figures:\n- Jeremy Rand (Martel Company Factor): Smooth-talking former buccaneer anchored offshore in Swordfish Bay. He undervalues elven antiques (Insight DC 14 to catch his lowballing) and sells fresh water, healing salves, and climbing gear at triple mainland rates.\n- Captain Vess (Rogue Smuggler): Anchors a dark-sailed cutter near Area C3 on moonless nights, buying raw red crystal off the Martel books and offering discrete passage for a hefty bribe (300 gp or a rare relic).\n- Krell (Wounded Night Axe Scout): Trapped in the Salt Caves after a salamander ambush. Patching him up earns a carved bone talisman granting advantage on initial reaction checks with Glavrok's ogres in Chapter 2.",
        },
        {
          id: "hotsi-ch1-s6",
          kind: "handout",
          title: "Handout: Martel Salvage Charter & Field Guide Botanical Note",
          text: "MARTEL COMPANY SALVAGE CHARTER (SWORDFISH BAY):\n1. All bearers are licensed to recover abandoned elven antiquities and botanical specimens from Hot Springs Island.\n2. Forty percent (40%) of appraised value is remitted to Factor Jeremy Rand upon extraction.\n3. Unauthorized possession or off-book sale of Red Crystal voids extraction privileges.\n4. Extraction boats answer ONLY Martel emerald flares lit at the Landing Cairn at dawn or dusk.\n\n--- TORN FIELD GUIDE MARGIN NOTE (MATTHIAS'S JOURNAL) ---\n'Do NOT crush the violet ivy without a damp cloth over your mouth—Harrow slept two watches while crabs ate his boots. Scrape Ambermoss from the cooler stones for fever tea. And if you find crimson crystal glowing like a coal inside glass, wrap it in oilskin and tell NO ONE until you are clear of the salamander patrols.'",
        },
        {
          id: "hotsi-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Hot Springs Island Coast & Landing Hexes",
          text: [
            "        N         HOT SPRINGS ISLAND COAST              ~ = Surf/Reef",
            "        ^         (Watch-Turn Landing Zone)             # = Cave/Gate",
            "   ~~~~~~~~~~~~~~~~~~~~~~~~  SWORDFISH BAY  ~~~~~~~~~~~~~~~~~~~~~~~~",
            "   ~~~~  +------------+  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "   ~~~~  | C2 Shoals  |  ~~~ (Martel Brigantine Offshore) ~~~~~~~~~~",
            "   ~~~~  | 3 Wrecks   |  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "   ~~~~  +-----+------+                                             ",
            "   ======......|.........BLACK-SAND BEACH...........................+",
            "   |     +-----+------+                  +------------+             |",
            "   |     | C1 Martel  |---(Coastal)------| C3 Tidal   # Salt Caves  |",
            "   |     | Landing &  |     Trail        | Fumaroles  | (Krell/Imps)|",
            "   |     | Cairn      |                  +-----+------+             |",
            "   |     +-----+------+                        |                    |",
            "   |           | (Jungle Trail: 1 Watch)       | (Smuggler Path)    |",
            "   |     +-----+---------------+         +-----+---------------+    |",
            "   |     | C4 Hot Springs City |---------| Inland Steam-Jungle |    |",
            "   |     | Outskirts (Ruins)   |         | (Toward Ch. 2 Hexes)|    |",
            "   +-----+---------------------+---------+---------------------+----+",
            "   Legend: C1=Landing Cairn  C2=Shipwreck Shoals  C3=Tidal Fumaroles",
            "           C4=City Outskirts (Webs & Marble Pavilions)  --- = Trails",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Elemental Factions (Levels 4-6)
    // =========================================================================
    {
      title: "The Elemental Factions",
      order: 2,
      levelRange: "4-6",
      location: "Hot Springs Island",
      description:
        "Venturing into the steaming interior, the party discovers that Hot Springs Island is a powder keg of competing factions locked in a bitter war of attrition. Svarku's Fuegonauts, Glavrok's Night Axe ogres, Meltalia's trapped Nereids, territorial lizardfolk, mischievous steam imps, and Martel Company smugglers all vie for territory, freedom, and red crystal—and every alliance the heroes strike reshapes the island.",
      sections: [
        {
          id: "hotsi-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Smoke Over the Emerald Canopy",
          text: "From a jagged basalt ridge, the whole island spreads below like a boiling cauldron. To the north, orange plumes curl above the central caldera where bronze banners catch the sun. Along the western jungle spurs, bone-hung palisades echo with ogre war-horns, while to the south a shimmering turquoise haze drifts over flooded ruins and sulfur marshes. Even the air tastes of ash, ozone, and impending war.",
        },
        {
          id: "hotsi-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview & Dynamic Faction Web",
          text: "Levels 4–6. Hot Springs Island is a living sandbox where no faction is purely heroic. Maintain a Faction Disposition track (-3 Hostile to +3 Allied) for each power bloc:\n- Fuegonauts (Svarku): Control the volcano and red crystal mines; resent Night Axe raids and dread Ash Baron debt collectors.\n- Night Axe Ogres (Glavrok / Srok): Hold the western ridges; desperate for steel weapons, medicine, and allies to break Svarku's grip.\n- Nereids (Meltalia): Fifty water spirits bound across the island; seek liberation and vengeance against both elven wards and fire-elemental usurpers.\n- Lizardfolk Clans: Guard the southern sulfur marshes; fiercely territorial but willing to trade guides for iron tools or respect.\n- Steam Imps & Martel Smugglers: Opportunistic brokers profiting from chaos.\n\nConsequences: Helping one faction visibly triggers retaliation or overtures from another within 2–3 Watches. Milestones: Advance to level 6 after tipping the regional balance—by forging a major pact, breaking a faction blockade, or uncovering the path to the ancient ruins.",
        },
        {
          id: "hotsi-ch2-s3",
          kind: "dm-notes",
          title: "Svarku's Fuegonauts & The Night Axe Ogres",
          text: "These two militarized powers drive the island's open warfare:\n- Svarku's Fuegonauts: Led by Svarku, a vain, stressed efreet middle-manager buried in debt to the extraplanar Ash Barons. His forces include salamander tax-collectors, azer smiths, fire elementals, and towering obsidian guardians. Salamander patrols demand 'crystal tolls' (50 gp or salvage) from travelers; paying or offering rare elven entertainment buys a wax-sealed safe-conduct pass (Persuasion DC 14).\n- Night Axe Ogres: Former slave-soldiers who revolted against Svarku's cruelty. Their warchief, Glavrok ('Glav'), is a scarred pragmatist who keeps his warbands disciplined and welcomes mortal mercenaries offering steel, healing, or Fuegonaut patrol schedules (Persuasion DC 13; advantage with Krell's bone talisman).\n- Internal Schism: Glavrok's radical lieutenant, Srok, argues that all non-ogres should be driven into the sea. If Glavrok is killed or undermined, Srok seizes command and turns the Night Axe relentlessly hostile toward the party and Martel landing parties alike.",
        },
        {
          id: "hotsi-ch2-s4",
          kind: "dm-notes",
          title: "Meltalia's Nereids, Lizardfolk Tribes & Red-Cap Raiders",
          text: "Beyond the volcano-ridge war, three other forces control vital hexes:\n- Meltalia & The Nereids: Scattered across springs, grottos, and ruined fountains are fifty bound water-spirits tethered to ancient elven wards. Their queen, the marid Meltalia, lies trapped beneath the Bathhouse (Chapter 3). Breaking a Nereid's local anchor (Arcana DC 14) wins her gratitude, safe passage across boiling rivers, and whispered clues about the Bathhouse time-loop.\n- Lizardfolk Marsh Clans: Stoic hunters patrolling the southern sulfur fens. Intruding without an offering provokes poisoned dart ambushes (Perception DC 15). Offering forged iron blades or aiding them against a feral volcano predator (Survival/Persuasion DC 14) earns a guide who knows dry causeways bypassing Fuegonaut checkpoints.\n- Red-Cap & Hex-Scarred Raiders: Cruel fey-touched scavengers and castaway brigands haunting the disputed borderlands. They shadow wounded parties, steal unguarded packs at night, and fence looted relics to steam imps or smugglers.",
        },
        {
          id: "hotsi-ch2-s5",
          kind: "dm-notes",
          title: "Steam Imp Markets, Martel Intrigue & Key Crossroads Encounters",
          text: "Use these two interactive hubs to let players play factions against one another:\n- The Sulfur Crossroads (Contested Hex): A ruined elven stone bridge spanning a boiling gorge where a salamander crystal convoy (1 salamander captain, 3 fire-touched guards) is about to walk into a Night Axe ambush (4 ogre skirmishers). The party can warn either side, ambush the survivors, or broker a tense ceasefire to snatch a sealed courier satchel.\n- The Imp Cistern Den: Beneath a collapsed aqueduct, a dozen steam imps run a raucous gambling den and rumor exchange. They accept liquor, shiny elven trinkets, or embarrassing favors (Deception/Persuasion DC 13) in exchange for accurate hex coordinates, the location of a bound Nereid, or a stolen bronze key to the Bathhouse maintenance tunnels.\n- Martel Company Covert Camp: Hidden in an eastern gully, two Martel agents secretly buy crystal from rogue salamanders while planting forged evidence to keep the Night Axe and Fuegonauts bleeding each other dry.",
        },
        {
          id: "hotsi-ch2-s6",
          kind: "handout",
          title: "Handout: Surveyor's Faction Dossier & Parley Warnings",
          text: "RECOVERED FROM SURVEYOR HARKEN'S SATCHEL (DO NOT SHOW RAND):\n- FUEGONAUTS (North Volcano): Salamanders respect gold, flattery, and papers bearing Svarku's wax seal. Never mention the 'Ash Barons' unless you want a spear in your ribs.\n- NIGHT AXE (West Ridges): Ask for Glavrok by name. Bring iron, bandages, or patrol maps. Avoid his lieutenant Srok—he prefers skulls to treaties.\n- NEREIDS (Springs & Ruins): Weeping women in the pools are NOT sirens—they are prisoners. Help them and the hot rivers will let you pass.\n- LIZARDFOLK (South Fen): Show open palms and offer good steel; step off their reed-markers and you will not hear the blowguns.\n- STEAM IMPS (Aqueduct Cistern): Cheat at dice, lie about treasure, never turn your back—yet they know every secret door on the island.",
        },
        {
          id: "hotsi-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Hot Springs Island Faction Territories",
          text: [
            "        N         HOT SPRINGS ISLAND FACTIONS           ^ = Volcano",
            "        ^         (Interior Power Blocs)                ~ = Fen/Water",
            "                  +-------------------------+                       ",
            "                  |  SULFUR CALDERA (Ch.4)  |                       ",
            "                  |  ^^^ Svarku & ^^^       |                       ",
            "                  |  Fuegonaut Mines        |                       ",
            "   +--------------+-----------+-------------+--------------+        ",
            "   | WESTERN RIDGES           |                            |        ",
            "   | Night Axe Ogres          # Sulfur Crossroads          | EAST   ",
            "   | (Glavrok & Srok)         | (Salamander/Ogre Flashpt)  | COVES  ",
            "   +--------------+-----------+-------------+--------------+ (Martel",
            "                  |                         |              |  Base) ",
            "          +-------+-------+         +-------+-------+      |        ",
            "          | IMP CISTERN   |---------| SHASARAZADE   |------+        ",
            "          | (Gambling &   | Aqueduct| RUINS (Ch.3)  |               ",
            "          |  Rumors)      |         | (Nereid Pool) |               ",
            "          +-------+-------+         +-------+-------+               ",
            "                  |                         |                       ",
            "          ~~~~~~~~+-------------------------+~~~~~~~~               ",
            "          ~~~~ SOUTHERN SULFUR FEN (Lizardfolk) ~~~~~               ",
            "   Legend: #=Contested Bridge  ---=Jungle/Aqueduct Paths  ~=Marsh",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — The Ancient Ruins (Levels 5-7)
    // =========================================================================
    {
      title: "The Ancient Ruins",
      order: 3,
      levelRange: "5-7",
      location: "Shasarazade Ruins",
      description:
        "Deep within the overgrown elven resort of Hot Springs City and the Shasarazade Ruins, the party explores sunken marble plazas, the slime-slicked Lapis Observatory annex, and the multi-level Bathhouse where the marid Meltalia lies bound. Surviving a deadly two-hour temporal loop ('The Trap'), navigating the scalding geothermal machinery ('The Plant'), and unlocking the Vault of the Golden Mask reveal the island's ancient history and the leverage needed to confront Svarku.",
      sections: [
        {
          id: "hotsi-ch3-s1",
          kind: "read-aloud",
          title: "Scene: The Overgrown Pleasure-City",
          text: "Strangler figs split pale rose-marble colonnades where warm mineral water still spills from tarnished bronze spouts into cracked mosaic basins. Above the sunken plaza rises the terraced dome of the Bathhouse, its crystal skylights humming with trapped azure light. Just inside the grand archway, amid centuries of fallen leaves and creeping moss, a single marble staircase gleams utterly spotless—not a speck of dust dares rest upon its steps.",
        },
        {
          id: "hotsi-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Sunken City & Lapis Observatory Annex (R1–R2)",
          text: "Levels 5–7. The Shasarazade Ruins (part of ancient Hot Springs City) were built by a hedonistic elven empire that bound elementals to power luxury spas until a planar cataclysm shattered their homeland.\n- Area R1 (Sunken Promenade & Mosaic Plaza): Knee-deep thermal water floods the avenues. Giant astral-webbing spiders nest in the upper arches (Perception DC 15 to avoid ambush). Intact relief murals (History or Arcana DC 14) depict elven archmages chaining the marid Meltalia beneath the Bathhouse and hiding their ceremonial treasury behind solstice mirrors.\n- Area R2 (Lapis Observatory Annex): A leaning, slime-coated arcane spire overlooking the plaza. Inside, ruptured botanical vats have bred aggressive ooze-plants and mutated guardians. Reaching the upper lens room (Investigation DC 14) yields elven star-charts, 2 potions of fire resistance, and a crystal lens that reveals invisible wards.\n\nMilestones: Advance to level 7 upon breaking Meltalia's time-loop, resolving the marid's imprisonment, or claiming the relics inside the Vault of the Golden Mask.",
        },
        {
          id: "hotsi-ch3-s3",
          kind: "dm-notes",
          title: "The Bathhouse — Upper Galleries & 'The Trap' (B1–B4)",
          text: "The Bathhouse blends decadent elven luxury with a lethal arcane anomaly:\n- Area B1 (Grand Atrium & Thermal Pools): Four mineral basins emit healing steam (a short rest here restores an extra 1d6 HP), but echoes carry down into the lower tunnels.\n- Area B2 (The Pristine Staircase — 'The Trap'): Stepping onto the dust-free stairs connecting the first and second floors yanks the party into Meltalia's pocket dimension—an endlessly repeating two-hour recreation of the Bathhouse's final moments before her ancient capture. Spectral elven nobles laugh and panic on a fixed timeline; exits seal in shimmering mist.\n- Escaping the Loop: Observing the phantom mages (Investigation or Arcana DC 15) reveals three crystalline tuning pillars in Areas B1, B3, and B4. Reversing their elemental resonance in order (Water, Steam, Frost) before the two-hour chime resets shatters the pocket loop and drops the party safely onto the real second floor.\n- Areas B3–B4 (Luxury Suites & Vapor Chambers): Pillaged private baths hiding wall safes (Investigation DC 15: 220 gp in elven jewelry and rare perfumes) and a trapped steam sauna (Constitution DC 14 or 1 level of exhaustion).",
        },
        {
          id: "hotsi-ch3-s4",
          kind: "dm-notes",
          title: "Bathhouse Sub-Levels — 'The Plant' & Meltalia's Prison (B5–B7)",
          text: "Beneath the marble facade lies the industrial heart of the elven spa:\n- Area B5 ('The Plant' — Geothermal Boilerworks): A roaring labyrinth of copper siphons, pressure valves, and volcanic water conduits. Unstable pipes vent scalding jets on a predictable rhythm (Dexterity DC 14 or 3d6 fire damage; Intelligence or Tinker's Tools DC 14 to bleed pressure safely and open the lower sluice).\n- Area B6 (Sunken Cistern & Nereid Alcoves): Flooded maintenance vault where echoes of Meltalia's captive Nereids warn the party about a Fuegonaut spy lurking near the drain grates.\n- Area B7 (Meltalia's Binding Dome): A submerged crystal sanctum where the marid Meltalia floats in chains anchored to four runic pylons. Disabling each pylon (Arcana DC 16 or Athletics DC 18) triggers a defensive water-elemental surge. Freeing Meltalia wins a formidable ally who knows the exact locations of all 50 Nereids and pledges to flood Svarku's lower tunnels during Chapter 4. Alternatively, bargaining before breaking the final chain lets the party extract secret blueprints of Sulfur Springs Fortress.",
        },
        {
          id: "hotsi-ch3-s5",
          kind: "dm-notes",
          title: "Vault of the Golden Mask & Ancient Elven Lore (V1–V3)",
          text: "Accessible through a submerged archway beneath the Sunken Promenade (Area R1):\n- Area V1 (Sun-Dial Antechamber): A circular stone vault sealed by three tarnished brass mirrors. Aligning them to match the solstice mural from Area R1 (Investigation or History DC 15) or neutralizing the arcane lock (Arcana DC 16) parts the bronze doors without triggering the poison-vapor jets (Constitution DC 15, 3d8 poison).\n- Area V2 (Hall of Guardians): Two brass-and-lapis elven constructs animate if intruders lack an alabaster bath-token from Chapter 1 or step off the central lapis runner. Tactical tip: opening the floor sluice floods the room, halving the constructs' speed.\n- Area V3 (Vault of the Golden Mask): Holds the Golden Mask of Shasarazade (grants advantage on Charisma checks with elementals and allows *See Invisibility* once per day), 800 gp in elven electrum ingots, and a waterproof scroll case containing a copy of Svarku's original debt contract with the Ash Barons—explosive political leverage for Chapter 4.",
        },
        {
          id: "hotsi-ch3-s6",
          kind: "handout",
          title: "Handout: Elven Bathhouse Inscription & Tuning-Pillar Verse",
          text: "CARVED IN FADING GOLD LEAF ABOVE THE BATHHOUSE ARCH:\n'Three chimes before the sea-queen's chain,\nThe spotless stair repeats the hour.\nFirst quell the tide in atrium rain,\nThen mute the mist in gilded bower,\nLast freeze the frost-gate's crystal vein—\nElse walk forever in her tower.'\n\n--- MARGIN SCRATCH ON THE SOLSTICE MURAL (AREA R1) ---\n'Left mirror to the rising sun, center to the zenith crown, right to the sunken moon. Carry a pale bath-token when crossing the lapis tiles, or the brass wardens will crush your bones.'",
        },
        {
          id: "hotsi-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Shasarazade Ruins & Bathhouse Complex",
          text: [
            "        N        SHASARAZADE RUINS & BATHHOUSE          # = Door/Gate",
            "        ^        (Hot Springs City District)            = = Stairs",
            "   +-----------------+                    +-----------------+       ",
            "   | R2 Lapis        |                    | B3-B4 Luxury    |       ",
            "   | Observatory     |                    | Suites & Vapor  |       ",
            "   | (Slime/Charts)  |                    | (2nd Floor)     |       ",
            "   +--------+--------+                    +--------+--------+       ",
            "            |                                      = (B2 Pristine   ",
            "   +--------+--------+      +-----------------+    =  Stair: TRAP)  ",
            "   | R1 Sunken       #------# B1 Grand Atrium +----+                ",
            "   | Promenade       |      | & Thermal Pools |                     ",
            "   | (Murals & Webs) |      +--------+--------+                     ",
            "   +--------+--------+               = (Sub-Level Descent)          ",
            "            # (Flooded Arch)         |                              ",
            "   +--------+--------+      +--------+--------+   +-------------+   ",
            "   | V1-V2 Sun-Dial  |      | B5 'The Plant'  #---# B6 Cistern  |   ",
            "   | & Brass Guards  |      | (Boilerworks)   |   | (Nereids)   |   ",
            "   +--------+--------+      +-----------------+   +------+------+   ",
            "            #                                            #          ",
            "   +--------+--------+                            +------+------+   ",
            "   | V3 Vault of the |                            | B7 Meltalia |   ",
            "   | Golden Mask     |                            | Binding Dome|   ",
            "   +-----------------+                            +-------------+   ",
            "   Legend: B2=2-Hour Time Loop  B5=Steam Boilers  V3=Mask & Ledger",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — The Efreeti Stronghold (Levels 6-8)
    // =========================================================================
    {
      title: "The Efreeti Stronghold",
      order: 4,
      levelRange: "6-8",
      location: "Sulfur Springs Fortress",
      description:
        "Inside the island's smoking central caldera lies Sulfur Springs Fortress—the volcanic stronghold of Svarku the efreet. Whether infiltrating through the Crystalflow boiler tunnels, bluffing their way into a New Moon banquet, or coordinating a full-scale assault with the Night Axe and freed Nereids, the party must navigate Wish-binding politics, confront Svarku on his obsidian throne, plunder his vault, and escape Hot Springs Island before the volcano—or the Martel Company—claims them.",
      sections: [
        {
          id: "hotsi-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Gates of the Sulfur Springs Fortress",
          text: "Carved basalt switchbacks climb the steaming interior of the caldera toward towering bronze gates flanked by blackened obsidian statues. Through shimmering waves of furnace heat, salamander guards haul iron-bound crates of glowing red crystal along cliffside galleries. From deep inside the mountain drift brass horns, laughter, and the crackle of roaring braziers—Svarku is holding court.",
        },
        {
          id: "hotsi-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Assault Routes & Endgame Leverage",
          text: "Levels 6–8. Sulfur Springs Fortress is a heavily garrisoned volcanic complex. A blind frontal charge against the full Fuegonaut host is suicidal; highlight three viable approaches based on the party's earlier choices:\n- Route A (Diplomatic Bluff / New Moon Banquet): Arrive as emissaries, entertainers, or crystal brokers bearing the Golden Mask of Shasarazade or Martel credentials to enter Area S4 peacefully.\n- Route B (Crystalflow & Boiler Sluices): Sneak through the geothermal exhaust tunnels into Area S2. If Meltalia was freed in Chapter 3, her Nereids cool the scalding vents and extinguish the outer perimeter alarms.\n- Route C (Night Axe Diversion): Coordinate with Glavrok's ogres to hit the Grand Gate (Area S1), pulling half the salamander garrison away from Svarku's throne room.\n\nMilestones: Advance to level 8 upon defeating, binding, or outnegotiating Svarku and escaping the island.",
        },
        {
          id: "hotsi-ch4-s3",
          kind: "dm-notes",
          title: "Outer Stronghold — Gate, Crystalflow & Banquet Terrace (S1–S4)",
          text: "Key areas of the fortress perimeter and industrial wings:\n- Area S1 (Grand Basalt Gate): Guarded by 4 salamanders and an obsidian-armored captain. Two bronze alarm gongs sit beside the portcullis; unless sabotaged or silenced (Stealth DC 15), ringing them summons reinforcements from Area S3 in 2 rounds.\n- Area S2 (Crystalflow Refinery): Volcanic fissures weeping raw red crystal, worked by captive laborers under azer overseers. Airborne crystal dust forces Constitution DC 13 saves each round without wet cloths or masks. Overloading the refinery pressure valves (Tinker's Tools or Arcana DC 15) triggers a blinding crystal detonation (4d6 fire in a 20-ft radius) that throws the fortress into chaos.\n- Area S3 (Molotek Shrines & Barracks): Braziers of roaring elemental flame line the Fuegonaut quarters. Investigating the altar masonry (Investigation DC 14) exposes a narrow ash-chute bypassing the main throne doors.\n- Area S4 (New Moon Banquet Terrace): An open-air caldera balcony where Svarku entertains planar merchants and sycophants. Characters mingling here (Deception, Performance, or Persuasion DC 15) learn that Svarku is days away from defaulting on his Ash Baron debt.",
        },
        {
          id: "hotsi-ch4-s4",
          kind: "dm-notes",
          title: "Inner Sanctum — Obsidian Throne, Vault & Wish-Binding (S5–S7)",
          text: "The heart of Svarku's domain mixes high-stakes negotiation with deadly hazards:\n- Area S5 (Audience Hall of the Obsidian Throne): A vast basalt dome ringed by 10-foot-wide magma channels (4d6 fire damage on contact; Athletics DC 13 to leap). Svarku lounges upon a gilded divan guarded by two fire elementals and his shrewd azer quartermaster.\n- Wish-Binding Politics: Svarku is vain, desperate, and terrified of the Ash Barons. Presenting the Ash Baron debt ledger from Chapter 3, threatening to destroy the Crystalflow refinery, or offering a face-saving Martel trade pact (Persuasion or Intimidation DC 16; advantage with the Golden Mask) can force Svarku to cede control of the island, free his remaining captives, or grant a carefully negotiated *Wish*. Play Svarku as a clever legalist—he honors the exact letter of any bargain while twisting sloppy phrasing.\n- Area S6 (Svarku's Private Vault): Protected by a heat-tempered bronze door (Thieves' Tools DC 17 or Svarku's signet) and a fiery *Glyph of Warding* (Arcana DC 16, 5d8 fire). Contains 2,500 gp in planar bullion, three coffers of refined red crystal (1,500 gp value), a *Ring of Fire Resistance*, and a wax-sealed Martel Company island deed.\n- Area S7 (Caldera Escape Shaft): A rear volcanic chute descending to a subterranean thermal river that empties directly into the eastern sea caves.",
        },
        {
          id: "hotsi-ch4-s5",
          kind: "dm-notes",
          title: "Boss Tactics (Svarku) & Escape from Hot Springs Island",
          text: "If diplomacy collapses, run Svarku as an intelligent, self-preserving efreeti commander:\n- Combat Tactics: Round 1, Svarku drops *Wall of Fire* to divide the party from the exits and takes flight above the magma channels, pelting ranged attackers with flame while his fire elementals shove melee fighters toward the lava. Round 2, he blows a brass whistle to summon 2 salamanders from Area S3 unless the garrison is tied up by allies. Below 30% HP, Svarku refuses to die for a bad investment—he bargains furiously with a *Wish* or escapes into the magma vents via *Gaseous Form*.\n- Caldera Collapse Clock: If the Crystalflow siphon blows or Meltalia's waters flood the magma chambers, initiate a 3-round escape sequence down Area S7 (Athletics or Acrobatics DC 14 each round to dodge falling basalt and steam blasts, 2d6 bludgeoning/fire on failure).\n- Extraction & Epilogue: Returning to Swordfish Bay triggers a final confrontation with Jeremy Rand aboard the Martel brigantine—honor the salvage charter, bluff him with Svarku's deed, hijack the vessel, or slip away with Captain Vess while the victorious island faction claims the smoking shore behind you.",
        },
        {
          id: "hotsi-ch4-s6",
          kind: "handout",
          title: "Handout: Svarku's Treaty Terms & Ash Baron Debt Notice",
          text: "BRASS-ETCHED DECREE OF LORD SVARKU:\n'To all mortal trespassers: Render fifty percent of all recovered elven gold and every shard of Red Crystal to the Grand Gate by the New Moon. In return, the Fuegonauts grant safe passage and hospitality. Defy this decree and feed the Crystalflow furnaces.'\n\n--- INTERCEPTED ASH BARON COLLECTION WRIT (CHARRED PARCHMENT) ---\n'Final Notice to Factor Svarku: Three consecutive crystal quotas remain in arrears. Should full shipment fail to arrive at the City of Brass before the next solstice, your volcanic franchise is forfeit and bounty-hunters will seize your assets—and your hide.'",
        },
        {
          id: "hotsi-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Sulfur Springs Fortress (Svarku's Volcano Lair)",
          text: [
            "        N        SULFUR SPRINGS FORTRESS                ~ = Magma",
            "        ^        (Svarku's Caldera Stronghold)          # = Gate/Door",
            "                   +-------------------------+                      ",
            "                   | S7 Caldera Escape Shaft |====> (To Sea Caves)  ",
            "                   +------------+------------+                      ",
            "                                #                                   ",
            "   +--------------+  ~~~~~~~~~~~+~~~~~~~~~~~  +---------------+     ",
            "   | S6 Svarku's  |  ~ S5 AUDIENCE HALL    ~  | S4 New Moon   |     ",
            "   | Private Vault#==~ [Obsidian Throne]   ~==# Banquet       |     ",
            "   | (Glyph Trap) |  ~ (Magma Channels)    ~  | Terrace       |     ",
            "   +--------------+  ~~~~~~~~~~~#~~~~~~~~~~~  +-------+-------+     ",
            "                                |                     |             ",
            "   +------------------+---------+---------+-----------+-------+     ",
            "   | S2 Crystalflow   #  Main Basalt      # S3 Molotek Shrines|     ",
            "   | Refinery & Mines |  Gallery          | & Guard Barracks  |     ",
            "   | (Boiler Tunnels) |  (Ash-Chute -> S5)| (Alarm Patrols)   |     ",
            "   +------------------+---------+---------+-------------------+     ",
            "                                #                                   ",
            "                      +---------+---------+                         ",
            "                      | S1 Grand Basalt   |                         ",
            "                      | Gate & Gongs      |                         ",
            "                      +---------+---------+                         ",
            "                                = (Caldera Switchback Trail)        ",
            "   Legend: ~=Magma (4d6 fire)  #=Door/Gate  ==Bridge/Stairs",
          ].join("\n"),
        },
      ],
    },
  ];
}
