import type { TemplateChapter } from "../../types";

/**
 * Full 10-chapter DM guide structure for Storm King's Thunder (SKT).
 * Preserves exact canonical order (1-10), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function sktChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — A Great Upheaval (Levels 1-5)
    // =========================================================================
    {
      title: "A Great Upheaval",
      order: 1,
      levelRange: "1-5",
      location: "Nightstone, Sword Coast Frontier",
      description:
        "Arriving at the palisaded village of Nightstone, the party finds it shattered by a cloud giant bombardment that uprooted the settlement's namesake obsidian monolith. Clearing opportunistic goblins, navigating a Zhentarim power play, rescuing surviving villagers from the Dripping Caves, and boarding the floating tower of eccentric cloud giant wizard Zephyros launches the heroes into the giant crisis.",
      sections: [
        {
          id: "skt-ch1-s1",
          kind: "read-aloud",
          title: "Scene: The Cratered Square of Nightstone",
          text: "The wooden drawbridge hangs lowered over a silent moat, its timbers splintered by fresh impacts. Beyond the palisade, thatched roofs sag around massive boulders wedged into the mud. In the center of the village square gapes an empty, freshly torn crater where Nightstone's ancient black obelisk once stood—and from the bell tower overhead, high-pitched giggling rings out between frantic clangs of the bronze bell.",
        },
        {
          id: "skt-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, The Shattered Ordning & Rapid Milestones",
          text: "Starting Level: 1 (fast-tracks to level 5 by chapter's end). The Storm Giant King Hekaton has vanished, and Annam the All-Father has shattered the Ordning—the rigid caste hierarchy governing all giantkind. Every giant lord now scrambles to prove superiority over the others, plunging the Sword Coast North into chaos.\n\nCloud Giant Prelude: Hours before the party arrives, a floating cloud giant castle bombarded Nightstone and winched away its magical obsidian obelisk (the Nightstone), mistaking it for an ancient Ostorian artifact. Lady Velrosa Nandar was killed in the barrage, and the townsfolk fled north to the Dripping Caves.\n\nRapid Milestones:\n- Level 2: After clearing Nightstone's goblins and dealing with Kella Darkhope / the Seven Snakes.\n- Level 3: After entering and surviving the Dripping Caves.\n- Level 4: After rescuing the Nightstone villagers and resolving the orc raid.\n- Level 5: After traveling aboard Zephyros's floating tower and arriving at the Chapter 2 frontier town.",
        },
        {
          id: "skt-ch1-s3",
          kind: "handout",
          title: "Handout: Nightstone's Missing Obelisk & Village Notices",
          text: "Pinned to the splintered notice board outside the Nightstone Inn:\n- 'By decree of Lady Velrosa Nandar: Timber patrols into the Ardeep Forest remain suspended until the elven border dispute is settled.'\n- 'Wanted: Escorts for supply wagons bound for Waterdeep, Goldenfields, or Triboar. Speak with Innkeeper Morak Ur'gray.'\n- Scrawled hastily in charcoal beneath the board: 'Stone gone. Sky-castle took it. Fled north to the caves. Send help.'",
        },
        {
          id: "skt-ch1-s4",
          kind: "dm-notes",
          title: "Nightstone Exploration — Square, Temple, Inn & Keep (Areas 1–13)",
          text: "Nightstone sits on a small moated mound connected by a bridge to Nandar Keep to the south.\n- Area 1–2 (Drawbridge & Square): Two worgs prowl the square chewing on debris; goblins loot surrounding cottages. Perception DC 12 spots fresh giant boulder craters and dragged footprints heading north.\n- Area 4 (Temple of Mielikki & Silvanus): Two goblins swing gleefully on the bell rope, ringing the alarm. Stopping them quietly avoids drawing every goblin in town at once.\n- Area 8 (Nightstone Inn): Barricaded inside is Kella Darkhope, a human Zhentarim spy posing as a traveling monk, accompanied by her flying snake messenger. Insight DC 14 reveals her story about being 'trapped by goblins' has glaring holes.\n- Area 13 (Nandar Keep): Accessible across a narrow stone bridge. Four surviving guards hold the damaged keep alongside Lady Nandar's body. Persuasion DC 12 earns their trust; they confirm innkeeper Morak Ur'gray led the surviving townsfolk north to the Dripping Caves.",
        },
        {
          id: "skt-ch1-s5",
          kind: "dm-notes",
          title: "Faction Complications — The Seven Snakes & Ear Seekers",
          text: "- The Seven Snakes (Zhentarim): Shortly after the goblins are cleared, seven mounted Zhentarim mercenaries led by Xolkin Alassandar ride to the drawbridge calling for Kella Darkhope. They intend to 'protect' and annex Nightstone for the Black Network. Fighting all seven at level 2 is lethal; encourage parley, bluffing (Deception DC 14), or stalling them until the Ear Seekers arrive.\n- Ear Seekers Orc Raid: A warband of orcs fleeing Ardeep Forest elves slams into Nightstone's palisade. If the Seven Snakes are still present, they temporarily fight alongside the party to defend the gate. Elves of the Ardeep Forest arrive late to drive off stragglers if the party is overwhelmed.",
        },
        {
          id: "skt-ch1-s6",
          kind: "dm-notes",
          title: "The Dripping Caves — Goblin Politics & Hostage Rescue (Areas 1–11)",
          text: "Located a few miles north of Nightstone, these limestone caverns are home to Boss Hark's goblin tribe and two allied ogres.\n- Area 1–3 (Cave Mouth & Bat Cavern): A shallow stream flows out; guard goblins and a darkmantle/piercer ceiling ambush (Perception DC 14 to spot stalactite hazards) protect the entry.\n- Area 5 (Snigbat's Chamber): Disgruntled goblin lieutenant Snigbat despises Boss Hark and the bullying ogres. Persuasion or Intimidation DC 12 convinces Snigbat to trade the villagers' location and create a distraction in exchange for Hark's defeat.\n- Area 7 (Ogre Cavern): Two ogres (including a brute with a giant sack) guard the central chamber. Luring them into the narrow tunnels negates their reach.\n- Area 9–10 (Boss Hark's Den & Hostage Pen): Boss Hark holds Morak Ur'gray and the surviving townsfolk captive, alongside a black pudding lurking in a side fissure (Area 8; avoid slashing/lightning damage). Rescuing Morak earns hooks to Bryn Shander, Goldenfields, or Triboar.",
        },
        {
          id: "skt-ch1-s7",
          kind: "read-aloud",
          title: "Scene: The Floating Tower of Zephyros",
          text: "A shadow eclipses the muddy trail as a colossal spire of pale stone drifts down out of the overcast sky, buoyed by swirling wisps of solid cloud. A massive wooden stair unfurls from its base. At the threshold stands a twenty-four-foot cloud giant wearing star-patterned robes and a crooked pointed hat, peering down with wide, mildly bewildered eyes.",
        },
        {
          id: "skt-ch1-s8",
          kind: "dm-notes",
          title: "Tower of Zephyros — Cloud Giant Wizard & Sky Encounters",
          text: "Zephyros is a Neutral Good cloud giant wizard (CR 13, 12th-level wizard, Spell Save DC 17) whose repeated castings of Contact Other Plane left him eccentric and rambling—but genuinely eager to help small folk restore the Ordning.\n- Tower Layout: Three giant-sized circular levels linked by 20-ft. vertical ceiling openings (no stairs inside; PCs must climb, use ropes, or accept Zephyros's Levitate).\n  * Floor 1 (Sitting Room): Oversized furniture and glowing floating orbs.\n  * Floor 2 (Bedchamber & Navigation Orb): Houses the Navigation Orb (Arcana DC 15 to understand or steer). Zephyros flies the party directly to their chosen Chapter 2 town.\n  * Floor 3 (Open-Air Aerie): Rooftop nest for Zephyros's trained griffons.\n- Mid-Flight Encounters: Run one or both during the multi-day voyage:\n  1. Cult of the Dragon Raid: Cultists riding giant vultures or accompanied by manticores arrive seeking an alliance with the cloud giant, turning violent when refused.\n  2. Lords' Alliance Sky-Strike: Dwarven strike-team scouts (or Kraken Society sky-agents) attempt to sabotage the Navigation Orb, assuming all giants are hostile. Defending Zephyros cements him as a recurring ally and advances the party to level 5.",
        },
        {
          id: "skt-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Nightstone, Dripping Caves & Zephyros's Tower",
          text: [
            "        N            NIGHTSTONE & DRIPPING CAVES           # = Gate/Door",
            "        ^                                                  ~ = Moat/Stream",
            "  +----(North Trail to Caves)----+       DRIPPING CAVES    O = Crater",
            "  |                              |       +------+------+",
            "  |  +--------+    +----------+  |       | A5   # A7   |  ZEPHYROS TOWER",
            "  |  |Temple  |    |Nightstone|  |       |Snigbt|Ogres |   +---------+",
            "  |  |Bell Twr|    |Inn (A8)  |  |       +--#---+--#---+   |F3 Aerie |",
            "  |  +---#----+    +----#-----+  |          |      |       +---( )---+",
            "  |         [ O ] Crater         |       +--#---+--#---+   |F2 Orb   |",
            "  |  +---#----+    +----#-----+  |       | A9   | A10  |   +---( )---+",
            "  |  |Cottages|    |Windmill  |  |       |Hark  |Prison|   |F1 Salon |",
            "  |  +--------+    +----------+  |       +------+--#---+   +----#----+",
            "  +~~~~~~~~~~~#~~~~~~~~~~~#~~~~~~+                 ~",
            "              |           |               A1 Cave Mouth (~)",
            "       [Drawbridge]  [Stone Brdg]",
            "              |           |",
            "         (South Rd) +-----+------+",
            "                    | Nandar Keep|  A8: Kella Darkhope (Zhentarim)",
            "                    |   (A13)    |  A9-A10: Boss Hark & Villagers",
            "                    +------------+  ( ): 20-ft vertical shaft",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Rumblings (Levels 5-6)
    // =========================================================================
    {
      title: "Rumblings",
      order: 2,
      levelRange: "5-6",
      location: "Sword Coast Frontier",
      description:
        "Zephyros delivers the heroes to one of three threatened frontier settlements—Bryn Shander, Goldenfields, or Triboar—just as giant raiders strike. Controlling heroic local NPCs alongside their own characters, the party defends the town and earns faction quests that open the vast sandbox of the North.",
      sections: [
        {
          id: "skt-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Thunder on the Frontier Horizon",
          text: "Alarm horns split the crisp northern air as watchmen point toward the distant treeline. Massive silhouettes stride through the mist—shoulders wider than wagon-beds, fists gripping uprooted boulders and iron-shod greataxes. Townsfolk scatter behind palisades and stone walls while the ground shudders beneath approaching giant footfalls.",
        },
        {
          id: "skt-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Special NPC Mechanics & Choosing Your Siege",
          text: "Pick ONE of the three frontier towns (or let the party choose based on Chapter 1 hooks from Nightstone):\n- Bryn Shander (Icewind Dale): Bleak arctic siege by Frost Giants hunting the Ring of Winter.\n- Goldenfields (Dessarin Valley): Sprawling walled agricultural abbey raided by Hill Giants for food.\n- Triboar (Triboar Trail): Frontier crossroads attacked by Fire Giants excavating a buried piece of the Vonindod.\n\nSpecial NPC Mechanic: Before combat starts, hand each player a stat card for one local Special NPC to run alongside their PC. Warn players that if a Special NPC dies during the battle, their post-battle quest and faction reward are lost.\n\nMilestone: Advance the party to level 6 after repelling the giant attack and gathering their initial Chapter 3 leads.",
        },
        {
          id: "skt-ch2-s3",
          kind: "dm-notes",
          title: "Option A: Bryn Shander — Frost Giant Siege & NPC Quests",
          text: "The Attack: Frost giant reaver Drufi leads a band of frost giants, winter wolves, and a mammoth to the Southwest Gate, demanding the townsfolk surrender 'Artus Cimber and the Ring of Winter' (which the town does not have). If refused, giants hurl boulders from 120 ft. while wolves leap the snowy ramparts.\n\nSurviving Special NPCs & Quests:\n- Duvessa Shane (Town Speaker): Sends the party to Waterdeep or Luskan to secure trade aid and investigate northern shipping disruptions.\n- Markham Southwell (Sheriff): Asks the party to report frost giant sightings to Sir Baric Nylef (Order of the Gauntlet) in Fireshear or hunt stragglers across Icewind Dale.\n- Augrek Brighthelm (Shield Dwarf Guard): Requests delivery of word to her kin in Citadel Felbarr or Ironmaster.\n- Sirac of Suzail (Acolyte of Torm): Secretly Artus Cimber's son; begs the party to keep his lineage quiet and check on his father's old allies in Waterdeep.",
        },
        {
          id: "skt-ch2-s4",
          kind: "dm-notes",
          title: "Option B: Goldenfields — Hill Giant Food Raid & NPC Quests",
          text: "The Attack: Two hill giants (Lob and Ogg), supported by ogres, bugbears, and goblins riding giant rats or carrying sacks, breach the 60-ft.-high outer wall's southern gatehouse to plunder the abbey's granaries for Chief Guh.\n\nSurviving Special NPCs & Quests:\n- Zi Liang (Monk / Lords' Alliance): Asks the party to warn Waterdeep's Lords' Alliance about escalating hill giant raids.\n- Lifferlas (Awakened Tree): Requests aid for the Emerald Enclave druids in Shadowtop Cathedral.\n- Miros Xelbrin (Innkeeper, Northfurrow's End): Offers a reward to trace missing caravans along the Dessarin Valley.\n- Shalvus Martholio (Zhentarim Agent): Secretly recruits the party to deliver intelligence to Bargewright Inn.\n- Naxene Drathkala (Harper Mage): Sends the party to Waterdeep or Everlund to access the Harper Teleportation Network.\n- Oren Yogilvy (Halfling Bard): Directs heroes toward Daggerford or Waterdeep with ballads of their victory.",
        },
        {
          id: "skt-ch2-s5",
          kind: "dm-notes",
          title: "Option C: Triboar — Fire Giant Excavation & NPC Quests",
          text: "The Attack: Two fire giants (Okssort and Ildmane), accompanied by mounted orogs, axebeaks, and magmin arsonists, storm straight into the town square. Their true goal is NOT conquest—they dig furiously in the center of town (using a rod of Vonindod) to unearth a massive adamantine fragment of the ancient Vonindod colossus, then retreat north with it.\n\nSurviving Special NPCs & Quests:\n- Darathra Shendrel (Lord Protector / Harper): Grants a Harper badge and directs the party to Danivarr's House in Everlund (unlocking the Harper teleportation circles).\n- Ghelryn Foehammer (Dwarf Smith): Urges the heroes to warn King Morinn and Queen Tithmel at Citadel Felbarr about the fire giants.\n- Narth Tezrin (Lionshield Coster): Asks the party to check on his sister Alaestra in Noanar's Hold or Yartar.\n- Urgala Meltimer (Innkeeper): Offers a lead on a giant-slayer weapon hidden near Xantharl's Keep.\n- Othovir (Harness-Maker): Points the party toward noble intrigue in Silverymoon.",
        },
        {
          id: "skt-ch2-s6",
          kind: "handout",
          title: "Handout: Frontier Dispatches & Patron Letters",
          text: "Recovered from the town hall after the siege:\n1. 'To the Harpers of Moongleam Tower, Everlund — The giant raids are no longer isolated skirmishes. Present this silver pin to Krowen Valharrow for immediate passage across the North.'\n2. 'To Citadel Felbarr — Fire giants have been sighted hauling ancient adamantine relics toward the Ice Spires. Double the watch on the Runehammer Gate.'\n3. 'Bounty Notice — Reports of a lone frost giant wearing a dragon-skull helm aiding travelers near the Spine of the World. Approach with caution.'",
        },
        {
          id: "skt-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Frontier Town Siege Defense (Triboar / Bryn Shander)",
          text: [
            "        N         FRONTIER TOWN SIEGE LAYOUT               # = Gate/Door",
            "        ^                                                  * = Excavation",
            "   ~~~~~~~~~~~~~~~~~~ (Northern Approach) ~~~~~~~~~~~~~~~~~~   / Objective",
            "        |                                          |",
            "   +----#------------------------------------------#----+",
            "   | [Watchtower]      +------------+        [Barracks] |",
            "   |                   | Town Hall  |                   |",
            "   |  +---------+      +-----#------+     +----------+  |",
            "   |  | Smithy  |                         | Tavern / |  |",
            "   |  +----#----+     +--------------+    | Inn      |  |",
            "   |                  | Market Sq.   |    +----#-----+  |",
            "   |  +---------+     |   [ * ]      |                  |",
            "   |  | Stables |     |  (Vonindod   |    +----------+  |",
            "   |  +----#----+     |   Dig Site)  |    | Granary/ |  |",
            "   |                  +--------------+    | Temple   |  |",
            "   +-------------------#====#-------------+----#-----+--+",
            "                       |    |  <-- Main Gatehouse",
            "                  [Giants / Raiders]",
            "                  (120 ft. Boulder Range)",
            "   Note: Adapt square for Bryn Shander SW Gate or Goldenfields Abbey.",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — The Savage Frontier (Levels 6-7)
    // =========================================================================
    {
      title: "The Savage Frontier",
      order: 3,
      levelRange: "6-7",
      location: "Sword Coast North",
      description:
        "The campaign opens into a sweeping sandbox across the Sword Coast North. Following Chapter 2 quest hooks, the heroes unlock Harper teleportation circles, witness rival giant factions pillaging the frontier, clash with Uthgardt tribes over sacred spirit mounds, and eventually meet Harshnag—a noble frost giant hero who agrees to guide them to the Eye of the All-Father.",
      sections: [
        {
          id: "skt-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Across the Giant-Haunted North",
          text: "From the mist-shrouded peaks of the Spine of the World to the golden wheat fields of the Dessarin Valley, the Sword Coast North lies under an ominous shadow. Smoke curls from plundered farmsteads, colossal footprints indent the muddy trade roads, and frantic messengers gallop between walled cities bearing tales of hill, stone, frost, fire, and cloud giants on the march.",
        },
        {
          id: "skt-ch3-s2",
          kind: "dm-notes",
          title: "Running the Sandbox — Pacing, Travel & Harper Teleportation",
          text: "Chapter 3 is intentionally open-ended. Do NOT try to run all 100+ gazetteer locations—focus on 3–5 memorable stops tied to the party's Chapter 2 quests, foreshadowing the giant lords and the Kraken Society.\n- Harper Teleportation Network: Visiting Krowen Valharrow at Moongleam Tower in Everlund unlocks permanent teleportation circles linking Everlund, Loudwater, Mirabar, Neverwinter, Waterdeep, and Yartar—dramatically cutting tedious travel.\n- Foreshadowing Checklist: Before introducing Harshnag, plant at least three clues:\n  1. A hill or stone giant raid showing giants competing against one another.\n  2. A visit to Yartar's riverboat casino, the Grand Dame (seeding the Golden Goose chip for Chapter 8).\n  3. Rumors of Uthgardt barbarians hoarding ancient giant relics at their spirit mounds.\n\nMilestone: Advance the party to level 7 once they have completed 2–3 regional quests and joined forces with Harshnag.",
        },
        {
          id: "skt-ch3-s3",
          kind: "dm-notes",
          title: "Key Frontier Hubs — Everlund, Yartar, Old Tower & Calling Horns",
          text: "- Everlund (Moongleam Tower): Harper stronghold run by Krowen Valharrow. Grants access to the teleportation circle network and arcane lore about the shattered Ordning.\n- Yartar & The Grand Dame: Bustling river port ruled by Waterbaron Nestra Ruthiol. The opulent riverboat casino *The Grand Dame* (owned by Lord Drylund, a secret Kraken Society operative) uses distinctive wooden Golden Goose gambling tokens—introducing it here makes Chapter 8's mystery click instantly.\n- Old Tower (Dessarin Valley): A ruined watchtower occupied by Moog, a weeping hill giant whose husband Hruk was taken by Chief Guh's raiders to Grudd Haug. Moog can be reasoned with (Persuasion DC 12) and offers to guide the party straight to Grudd Haug.\n- Calling Horns: A frontier inn plagued by trolls from the Evermoors; innkeeper Tamalin Zoar offers rumors of fire giant squads digging up iron-and-adamantine shards nearby.",
        },
        {
          id: "skt-ch3-s4",
          kind: "dm-notes",
          title: "Giant Incursions & Optional Stronghold Previews",
          text: "Use roadside encounters to showcase all five hostile giant types:\n- Hill Giants: Roving bands stuffing wagons with livestock and grain for Chief Guh.\n- Stone Giants (Deadstone Cleft Preview): Under Thane Kayalithica, stone giants treat the surface world as a 'dream' to be purged, flattening settlements like Loudwater or Mornbryn's Shield with boulders and stone-shaping magic.\n- Frost Giants: Longship raiders striking coastal ports from Luskan to Waterdeep, searching for the Ring of Winter.\n- Fire Giants: Armored squads with hell hounds using divining rods to unearth Vonindod fragments.\n- Cloud Giants (Lyn Armaal Preview): Floating castles drifting overhead; Countess Sansuri's agents scour ancient ruins for Ostorian dragon-magic relics (including Nightstone's obelisk).",
        },
        {
          id: "skt-ch3-s5",
          kind: "dm-notes",
          title: "Uthgardt Tribes & Spirit Mounds — Ancient Giant Relics",
          text: "Eleven nomadic Uthgardt barbarian tribes guard sacred burial mounds across the North—many of which secretly hold buried Ostorian giant relics needed in Chapter 4:\n- Great Worm Cavern (Spine of the World): Guarded by the Great Worm tribe and their chieftain Wormblessed.\n- Grandfather Tree (High Forest): Sacred to the Tree Ghost tribe; an ancient giant horn or crystal rests among its roots.\n- Shining White (Surbrin Valley) & Morgur's Mound: Contested sites patrolled by Uthgardt shamans (CR 5) and berserkers.\n- Roleplay Tip: Let PCs earn relics through diplomacy, ritual duels, or stealth (Stealth DC 15) rather than forcing wholesale slaughter of indigenous tribes.",
        },
        {
          id: "skt-ch3-s6",
          kind: "dm-notes",
          title: "Meeting Harshnag — The Frost Giant Hero",
          text: "When the party is ready to advance the main plot (around level 6–7), introduce Harshnag the Grim—a legendary frost giant wearing a white dragon-skull helm and wielding *Gurt's Greataxe*, longtime member of Waterdeep's Force Grey.\n- Entrance: Have Harshnag burst in to rescue the party from an overwhelming giant patrol, or meet him at a snowy ridge camp surrounded by slain orogs.\n- His Mission: Harshnag confirms that King Hekaton's disappearance broke the Ordning. He knows the location of the **Eye of the All-Father**, an ancient hidden oracle temple in the Spine of the World, and needs clever small-folk allies to help him consult Annam's oracle and learn how to reach the storm giant court.",
        },
        {
          id: "skt-ch3-s7",
          kind: "handout",
          title: "Handout: Harper Teleportation Sigils & Frontier Rumors",
          text: "Authorized Harper Circle Destinations (Everlund Network):\n- Waterdeep (House of the Moon) · Neverwinter (Harper Safehouse)\n- Yartar (Watchtower Vault) · Mirabar (Undercity Shrine) · Loudwater\n\nCollected Tavern Rumors:\n- 'A cloud castle drifted over the High Moor three nights ago—folks say Countess Sansuri is hunting dragon magic.'\n- 'The dwarves of Citadel Felbarr are fortifying their gates against fire giants marching out of the Ice Spires.'\n- 'High rollers on Yartar's riverboat The Grand Dame play with stamped wooden goose coins.'",
        },
        {
          id: "skt-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — The Savage Frontier (Sword Coast North)",
          text: [
            "        N            SWORD COAST NORTH (SANDBOX)           * = Major Hub",
            "        ^                                                  ^ = Mountains",
            "   [Bryn Shander]^^^^^SPINE OF THE WORLD^^^^^[Eye of All-Father]",
            "     (Icewind)        ^^^^^^^^^^^^^^^^^^        (Ch. 4)",
            "        |                                           |",
            "   (Sea of Moving Ice)     [Mirabar]          [Citadel Felbarr]",
            "     [Svardborg]              |                (Ch. 9)  [Ironslag]",
            "      (Ch. 6)        +--------+--------+                 (Ch. 7)",
            "                     |                 |",
            "   [Neverwinter]--[Triboar]--[Yartar]--[Everlund]--[Silverymoon]",
            "        |            |        (Grand     (Harper       |",
            "        |            |         Dame)     Circles)   (High Forest)",
            "   (Trackless)   [Goldenfields]  |                  [Deadstone",
            "      Sea)           |       [Grudd Haug]            Cleft]",
            "   [Maelstrom]   [Waterdeep]   (Ch. 5)",
            "    (Ch. 8/10)       |                       (East -> Anauroch)",
            "                 [Nightstone]                  [Iymrith's Lair]",
            "                   (Ch. 1)                        (Ch. 10)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — The Herald of Doom (Levels 7-8)
    // =========================================================================
    {
      title: "The Herald of Doom",
      order: 4,
      levelRange: "7-8",
      location: "Blistercoil",
      description:
        "Guided by Harshnag through the frozen Spine of the World and the volcanic-scarred approaches of Blistercoil, the party reaches the buried temple known as the Eye of the All-Father. Solving the six-rune archway puzzle unlocks Annam's Oracle, revealing the giant lords' schemes and the path to Maelstrom—before the ancient blue dragon Iymrith arrives in force, forcing Harshnag into a heroic last stand.",
      sections: [
        {
          id: "skt-ch4-s1",
          kind: "read-aloud",
          title: "Scene: The Ice-Carved Portal of the All-Father",
          text: "At the end of a wind-scoured canyon, a hundred-foot archway of pale stone rises from the glacier like the ribcage of a buried god. Icicles the size of lances hang from its carved brow, framing a dark tunnel wide enough for three storm giants to march abreast. Harshnag rests his massive greataxe against his shoulder and murmurs, 'Stay sharp, little friends. Annam's eye sees all—and forgives little.'",
        },
        {
          id: "skt-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview — Spine of the World, Blistercoil & Milestones",
          text: "Harshnag guides the heroes north past the Blistercoil glacial ridge into the Spine of the World toward the ancient giant temple called the Eye of the All-Father.\n- Approach Hazards: Extreme cold (Con save DC 10 per hour without cold-weather gear), icy cliffs, and an optional ambush by either a sea-serpent/sahuagin coastal detachment (if arriving by ship along the Sea of Moving Ice) or frost-rimmed remorhazes and Uthgardt scouts.\n- Secret Foreshadowing: On the approach or inside the temple, you may briefly introduce a mysterious hooded 'traveler' (Iymrith in polymorphed human guise) observing the party's progress before she drops her disguise in the climax.\n\nMilestone: Advance the party to level 8 after consulting the Oracle, surviving Iymrith's assault, and boarding the Cult of the Dragon's airship.",
        },
        {
          id: "skt-ch4-s3",
          kind: "dm-notes",
          title: "Eye of the All-Father — Outer Entry, Levers & Barbarians (Areas 1–5)",
          text: "Everything in the temple is built to giant scale (40-ft. ceilings, 30-ft. doors).\n- Area 1 (Canyon & Entrance): Fresh tracks in the snow (Survival DC 15) belong to Uthgardt barbarians of the Frost Worm / Elk tribes who recently entered seeking shelter.\n- Area 2 (Feast Hall & Frozen Lever): A massive wall lever is encased in solid ice. Pulling it requires Str (Athletics) DC 24 (disadvantage for Medium or smaller creatures without leverage); thawing it with flame for 1 minute lowers the DC to 20. Opens the inner portcullis.\n- Area 3 (Barbarian Camp): A band of Uthgardt warriors and a shaman (CR 5) camp among broken stone benches. Persuasion DC 15 (or Harshnag's intimidating presence) avoids bloodshed and lets the party learn where local spirit mounds lie.\n- Area 4–5 (Remorhaz Pit & Side Lever): A tunneling remorhaz ambushes noisy explorers crossing the cracked ice floor (Perception DC 15 spots vibrations). A second frozen lever controls the sanctum doors.",
        },
        {
          id: "skt-ch4-s4",
          kind: "dm-notes",
          title: "Temple Interior — Hall of Statues & The Six-Rune Archway (Areas 6–10)",
          text: "- Area 6 (Hall of the All-Father): Six towering 40-ft. statues of the giant races (Hill, Stone, Frost, Fire, Cloud, Storm) flank a grand chamber leading to a sealed mithral-inlaid archway.\n- The Six-Rune Archway Puzzle (Area 7): Six glowing giant runes representing each giant type ring the arch. Identifying each rune requires speaking Giant or History/Arcana DC 15. To open the archway cleanly, characters must touch a matching giant weapon or elemental effect to the correct rune (e.g., Harshnag's frost giant greataxe activates the Frost rune; fire magic/weapon activates Fire; stone/bludgeoning for Stone; wind/lightning for Cloud/Storm). Touching the wrong rune triggers a 4d10 lightning/force ward (Dex save DC 15 half) and summons a spectral guardian.\n- Area 8 (The Oracle's Chamber): A cavernous domed hall centered on a glowing crystalline dais where the disembodied voice of the All-Father's Oracle answers questions.",
        },
        {
          id: "skt-ch4-s5",
          kind: "dm-notes",
          title: "Consulting the Oracle — Giant Relics & The Six Questions",
          text: "When first consulted, the Oracle tests the party's worthiness (if they have not yet recovered an ancient giant relic from an Uthgardt spirit mound, it names the nearest mound; if you want brisker pacing, allow Harshnag's own ancestral relic or a relic already found in Chapter 3 to satisfy the offering immediately).\n\nKey Revelations from the Oracle (up to 6 questions):\n1. Why the Ordning broke: Annam shattered it to rouse giants from complacency because storm giant King Hekaton was abducted and Queen Neri was murdered.\n2. How to reach Maelstrom: Obtain a *Conch of Teleportation* from any of the five scheming giant lords (Chief Guh at Grudd Haug, Thane Kayalithica at Deadstone Cleft, Jarl Storvald at Svardborg, Duke Zalto at Ironslag, or Countess Sansuri at Lyn Armaal).\n3. Who conspired against Hekaton: Evil forces within the storm giant court allied with a great blue wyrm (Iymrith) and a maritime secret society (the Kraken Society).",
        },
        {
          id: "skt-ch4-s6",
          kind: "dm-notes",
          title: "Iymrith's Arrival, Harshnag's Stand & The Dragon Cult Airship",
          text: "- Iymrith Strikes: As the party exits the Oracle's chamber (Area 6), a massive ancient blue dragon—Iymrith, the Doom of the Desert—crashes into the temple hall, roaring that small folk have no right to Annam's secrets.\n- Harshnag's Sacrifice: Realizing the level 7–8 party cannot survive an ancient blue dragon in close quarters, Harshnag urges the heroes to flee while he charges Iymrith and brings down the unstable ceiling pillars on top of both of them. Let the party witness his heroic stand (leave his fate ambiguous if you wish to reward a later rescue).\n- Escape & The Airship: Outside the collapsing temple, a Cult of the Dragon airship (crewed by cultists and dragon-allied sky-sailors—or intercepted Kraken Society priests if running the cult-ship variant) descends. Klauth, an ancient red dragon rival of Iymrith, has secretly loaned the airship to the party so they can hunt down the giant lords and disrupt Iymrith's plans.",
        },
        {
          id: "skt-ch4-s7",
          kind: "handout",
          title: "Handout: The Six Ordning Runes & Oracle's Prophecy",
          text: "Inscribed around the Mithral Archway (from lowest to highest in the ancient Ordning):\n1. Haug (Hill) — Earth & Hunger\n2. Stein (Stone) — Mountain & Dream\n3. Ise (Frost) — Glacier & Blood\n4. Ild (Fire) — Forge & Ash\n5. Skye (Cloud) — Wind & Crown\n6. Uvar (Storm) — Tempest & Throne\n\nOracle's Charge: 'Seek a Conch of Teleportation in the hold of a giant lord. Blow its spiral shell to stand before the Wyrmskull Throne beneath the sea.'",
        },
        {
          id: "skt-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Eye of the All-Father Temple",
          text: [
            "        N          EYE OF THE ALL-FATHER TEMPLE            # = Giant Door",
            "        ^                                                  * = Oracle Dais",
            "                 +-------------------------+               % = Rune Arch",
            "                 |  A8  ORACLE CHAMBER     |",
            "                 |          ( * )          |",
            "                 |    [Crystalline Dais]   |",
            "                 +-----------%-------------+",
            "                             |",
            "        +---------+  +-------+-------+  +---------+",
            "        | A4 Ice  |  | A6 Hall of    |  | A5 Side |",
            "        | Pit     #  | Six Statues   #  | Lever   |",
            "        |(Remrhz) |  | [H][St][Fr]   |  | (DC 24) |",
            "        +---------+  | [Fi][Cl][Sm]  |  +---------+",
            "                     +-------#-------+",
            "                             |",
            "        +---------+  +-------+-------+",
            "        | A3 Camp #  | A2 Feast Hall |  A2: Frozen Lever (DC 20 thawed)",
            "        |(Uthgrdt)|  | [Lever]       |  A6: Iymrith Ambush / Harshnag",
            "        +---------+  +-------#-------+  A8: Annam's Oracle",
            "                             |",
            "                     [ A1 Glacier Arch ] -> (Blistercoil / Airship)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Den of the Hill Giants (Levels 8-9)
    // =========================================================================
    {
      title: "Den of the Hill Giants",
      order: 5,
      levelRange: "8-9",
      location: "Grudd Haug",
      description:
        "Built atop an ancient timber-and-stone dam spanning a river in the Dessarin Valley, Grudd Haug is the squalid fortress of Chief Guh. Convinced that growing larger than any other giant will place hill giants atop the Ordning, Guh commands her mates, ogres, and goblin lackeys to pillage the countryside—while sitting directly atop the Conch of Teleportation.",
      sections: [
        {
          id: "skt-ch5-s1",
          kind: "read-aloud",
          title: "Scene: The Timber Dam of Grudd Haug",
          text: "A muddy river churns against a colossal dam of felled oaks, mortared boulders, and rusting wagon wheels. Perched atop the barrier squats a sprawling log longhouse belching greasy smoke from a dozen chimney-holes. The stench of roasting pork, sour ale, and unwashed giant wafts downstream as goblin sentries jeer from rickety watch-platforms.",
        },
        {
          id: "skt-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview — Chief Guh's Scheme & Approaches",
          text: "Goal: Steal or claim Chief Guh's *Conch of Teleportation* and break the hill giant raids plaguing the Dessarin Valley.\n- Chief Guh's Obsession: Guh has grown so enormously wide that she can no longer walk; four stout timber wheels and iron braces turn her throne into a reinforced wagon-cart pushed by slaves and ogres. Her treasure chest—and the Conch—are wedged directly beneath her wagon-throne.\n- Approaches:\n  1. Causeway Assault (Area 1): Loud and direct; alerts the entire upper floor within 2–3 rounds.\n  2. Chimney / Roof Infiltration: Climbing the timber walls (Athletics DC 14) or using the airship lets stealthy parties drop into the upper rafters.\n  3. River Tunnel (Lower Level): Swimming or boating through the dam's sluice arches leads into the mud-slop cavern (Area 14) and prisoner pens, allowing the party to free captives before hitting the Great Hall.\n\nMilestone: Advance to level 9 upon claiming the Conch of Teleportation or defeating Chief Guh.",
        },
        {
          id: "skt-ch5-s3",
          kind: "dm-notes",
          title: "Upper Level — Causeway, Main Hall & Guh's Wagon-Throne (Areas 1–6)",
          text: "- Area 1 (Main Gate & Causeway): Guarded by hill giant lookout Hruk (if Moog from Chapter 3 is with the party, Hruk can be persuaded to abandon Guh!) and 4 goblin archers behind wooden palisades.\n- Area 2 (The Great Feasting Hall): A 120-ft.-long timber hall reeking of spoiled meat. Chief Guh sits at the eastern end atop her reinforced wagon-throne, flanked by 2 hill giant mates, 2 ogres, an ettin bodyguard, and goblin servers tossing scraps.\n- The Wagon-Throne Gimmick: Guh's Conch and chest are trapped beneath her immense bulk. Characters must either defeat her, break the wagon's rear axle (AC 15, 30 HP; tipping her sideways), or use telekinesis/levitation to haul the Conch free.\n- Area 4–6 (Trophy Rooms & Larder): Overflowing with stolen Goldenfields grain sacks, crushed carts, and barrels of ale (flammable hazard if ignited!).",
        },
        {
          id: "skt-ch5-s4",
          kind: "dm-notes",
          title: "Upper Level — Wolf Pens, Goblin Kitchens & Barracks (Areas 7–13)",
          text: "- Area 7 (Wolf & Boar Pens): Six starving wolves and giant boars penned behind heavy timber slats (Animal Handling DC 14 to calm, or release them into the hall as a chaotic distraction).\n- Area 8–9 (Goblin Kitchens & Pantry): Twelve goblin cooks and a terrified halfling captive (or local farmer) forced to roast endless livestock. Goblins surrender immediately if their hill giant overseer falls.\n- Area 10–12 (Hill Giant & Ogre Barracks): Sleeping quarters piled with furs and stolen tapestries. During the day, 1–2 hill giants snore heavily here (Stealth DC 12 to slip past; loud combat in Area 2 wakes them in 2 rounds).\n- Area 13 (Watchloft): Raised wooden catwalk overlooking the Great Hall—ideal sniper perch for ranged PCs.",
        },
        {
          id: "skt-ch5-s5",
          kind: "dm-notes",
          title: "Lower Level — River Cavern, Slop Pens & Prisoners (Areas 14–21)",
          text: "Beneath the floorboards, the dam's stone arches channel the river through damp, garbage-choked chambers.\n- Area 14–15 (Sluice Gate & Mud-Slop Pit): Chained giant boars and an otyugh wallow in kitchen refuse dumped through floor grates from Area 8.\n- Area 17 (Pig-Butcher's Den): Oversized brute Slob and two hobgoblin/bugbear handlers process livestock; keys to the prisoner cages hang on a meat hook.\n- Area 19–20 (Prisoner Pens): Holds captured farmers, a Zhentarim scout, and a wounded Lords' Alliance ranger. Freeing them provides guides out through the downstream river culvert (Area 21) and valuable faction goodwill.",
        },
        {
          id: "skt-ch5-s6",
          kind: "dm-notes",
          title: "Boss Tactics — Tipping Chief Guh & Managing Reinforcements",
          text: "- Chief Guh (CR 7+): High HP, devastating rock/greatclub swings, and a 'Belly Flop / Wagon Ram' if her throne is tipped or pushed. Because she cannot pursue fleeing characters quickly, she bellows orders for her hill giant mates and ettin to block the doors.\n- Escalation Clock: Every 2 rounds of loud combat in Area 2, roll or bring in 1d2 reinforcements from the barracks or lower level—rewarding parties who sabotage the doors, set the ale barrels alight, or assassinate Guh swiftly and grab the Conch.\n- Ransom Variant: If the party is defeated, Guh does not immediately kill them—she tosses them into Area 19 to fatten up or ransom to Waterdeep, giving them a thrilling prison-break chance.",
        },
        {
          id: "skt-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Grudd Haug (Hill Giant Dam)",
          text: [
            "        N            GRUDD HAUG (UPPER & LOWER)            # = Heavy Door",
            "        ^                                                  ~ = River/Dam",
            "  ~~~~~~~~~~~~~~~ (Upstream Reservoir) ~~~~~~~~~~~~~~~~~   * = Guh Throne",
            "  +----------------------------------------------------+       & Conch",
            "  |  +--------+  +--------------------+  +----------+  |",
            "  |  |A7 Wolf |  | A8-9 Goblin        |  | A10-12   |  |",
            "  |  |& Boars |  | Kitchens (Grate)   |  | Giant    |  |",
            "  |  +---#----+  +---------#----------+  | Barracks |  |",
            "  |      |                 |             +----#-----+  |",
            "  |  +---#----+  +---------#------------------#-----+  |",
            "  #==| A1 Gate|==#      A2 GREAT FEASTING HALL      |  |",
            "  |  | (Hruk) |  |                      [ * Guh ]   |  |",
            "  |  +--------+  +---------#------------------------+  |",
            "  |  +--------+  +---------#----------+  +----------+  |",
            "  |  |A4-6    |  | A13 Watchloft      |  | (Stairs) |  |",
            "  |  |Larder  |  | (Overlooks Hall)   |  |==Lower===|  |",
            "  +~~+--------+~~+--------------------+~~+----------+~~+",
            "  ~~~~~~~[A14 Sluice]~~~~[A17 Slob]~~~~[A19 Prisoners]~~",
            "  ~~~~~~~~~~~~~~~ (Downstream River) ~~~~~~~~~~~~~~~~~~~",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — Glacial Rift of the Frost Giants (Level 9)
    // =========================================================================
    {
      title: "Glacial Rift of the Frost Giants",
      order: 6,
      levelRange: "9",
      location: "Ice Road",
      description:
        "Traversing the treacherous Ice Road into the Sea of Moving Ice, the heroes reach Svardborg—a towering iceberg fortress carved into a frozen fjord by Jarl Storvald. Obsessed with finding the Ring of Winter to usher in an endless age of ice, Storvald commands frost giant reavers, winter wolves, and two enslaved adult white dragons guarding his throne and Conch of Teleportation.",
      sections: [
        {
          id: "skt-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Svardborg in the Sea of Moving Ice",
          text: "Through howling spindrift, a mountain of blue-white glacial ice looms out of the black Arctic sea. Massive longships with dragon-carved prows lie moored inside a hollowed frozen cove, while jagged towers of ice-rimed timber crown the berg's summit. Atop the central ridge, a colossal frost-encrusted lodge glows faintly with hearthfire against the aurora-streaked sky.",
        },
        {
          id: "skt-ch6-s2",
          kind: "dm-notes",
          title: "Chapter Overview — Jarl Storvald, Extreme Cold & Giant Doors",
          text: "Goal: Claim Jarl Storvald's *Conch of Teleportation* (resting openly on his throne in Area 1G) and disrupt his hunt for the Ring of Winter.\n- Environmental Rules:\n  * Extreme Cold: Con save DC 10 every hour without cold-weather gear or cold resistance (exhaustion on failure).\n  * Frigid Water: Falling into the Sea of Moving Ice triggers Con save DC 10 each minute (exhaustion).\n  * Giant-Sized Doors: Svardborg's 25-ft. timber doors have handles 11 ft. off the ground and require Str (Athletics) DC 20 to push open quietly (or coordinated effort by multiple PCs).\n- Timing Advantage: When the party first arrives, Jarl Storvald is out raiding aboard his flagship *Krigvind*—returning 1d4+1 hours later (or as soon as an alarm/Sending is triggered), creating a tense heist-vs-showdown clock.",
        },
        {
          id: "skt-ch6-s3",
          kind: "dm-notes",
          title: "The Great Lodge — Feasting Hall, Steward & Throne Room (Areas 1A–1G)",
          text: "- Area 1A–1C (Entry & Feasting Hall): Long frozen tables littered with whalebone platters, mead casks, and frost giant trophy shields. Two frost giants and four winter wolves guard the hall, alongside ice mephits flitting through the rafters.\n- Area 1D–1E (Steward's Office & Armory): Occupied by Jarl Storvald's frost giant steward (or allied arcane caster) equipped with a *wand of fireballs* and a *scroll of sending*—if not stopped within 2 rounds, they cast Sending to recall Storvald's flagship *Krigvind* immediately.\n- Area 1G (Jarl Storvald's Throne Room): Dominated by a jagged ice throne draped in a saber-toothed tiger pelt and an ivory drinking horn on the high table. The **Conch of Teleportation** sits directly on the throne seat! Guarding the chamber are 2 frost giant honor guards, winter wolves, and a clutch of **seven 4-ft.-tall white dragon eggs** kept as leverage over the enslaved dragons.",
        },
        {
          id: "skt-ch6-s4",
          kind: "dm-notes",
          title: "Drydock Cavern, Longships & Enslaved White Dragons (Areas 2–4E)",
          text: "- Area 2 (Watchtowers & Ice Bridges): Narrow slippery ice ledges (Acrobatics DC 12 when dashing) connect the outer palisades to the drydock. Giant horn-blowers alert the entire berg if spotted.\n- Area 3 (Wet Docks / Drydock Lodge): A vast sea-level ice cavern open to the sky where colossal frost giant longships are repaired by enslaved humanoid shipwrights (including Northlander captives who can be freed).\n- Area 4E (The Chained White Dragons): Storvald has enslaved a mated pair of adult white dragons—**Isendraug** (chained to the stern of a longship) and **Cryovain's kin / mate**—by holding their seven eggs hostage in Area 1G. Clever parties who free or return the eggs (Persuasion DC 15) can turn the furious dragons loose on Storvald's frost giants!",
        },
        {
          id: "skt-ch6-s5",
          kind: "dm-notes",
          title: "Ice Road & Glacial Rift Approaches — Patrols & Hazards",
          text: "Getting to Svardborg along the frozen Ice Road or by airship/longship presents deadly wilderness encounters:\n- Glacial Crevasses: Snow-bridged rifts (Perception DC 15 to spot; Dex save DC 14 or plummet 40 ft. into jagged ice).\n- Yeti & Remorhaz Ambush: A pack of yetis led by an abominable yeti stalks travelers in whiteout blizzards, while a burrowing remorhaz erupts from the snowpack beneath warm campfires.\n- Surviving Captives: Rescuing frostbitten sailors from a wrecked Luskan ship on the Ice Road yields a map of Svardborg's blind-spot sea cave entrance.",
        },
        {
          id: "skt-ch6-s6",
          kind: "dm-notes",
          title: "Boss Tactics — Jarl Storvald, Krigvind Return & Claiming the Conch",
          text: "- Jarl Storvald (CR 9+): Wields a massive frost-forged greataxe, wears white-dragon-scale pauldrons, and commands winter wolves and frost giant reavers. He fights with ruthless discipline—focusing on spellcasters first and hurling boulders at flying heroes.\n- Dynamic Climax: If the party steals the Conch stealthily, have *Krigvind* glide into the Drydock just as they sprint for their escape vessel or airship—forcing a running battle across the ice bridges. If they freed the white dragons, the skies erupt into dragon-versus-giant carnage, giving the heroes a thrilling window to blow the Conch or finish Storvald.",
        },
        {
          id: "skt-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Svardborg Iceberg Fortress",
          text: [
            "        N          SVARDBORG (ICEBERG FORTRESS)            # = 25ft Door",
            "        ^                                                  ~ = Arctic Sea",
            "   ~~~~~~~~~~~~~~~~~~ (Sea of Moving Ice) ~~~~~~~~~~~~~~~~~~ * = Conch",
            "          /^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\\",
            "         /  +----------+       +----------------+   \\",
            "        |   | A1D-1E   #=======#  A1G THRONE    |    |",
            "        |   | Steward  |       |  [ * Conch ]   |    |",
            "        |   | (Sending)|       | [7 Dragon Eggs]|    |",
            "        |   +----#-----+       +-------#--------+    |",
            "        |        |                     |             |",
            "        |   +----#---------------------#--------+    |",
            "        |   |    A1A-1C GREAT FEASTING HALL     |    |",
            "        |   +------------------#----------------+    |",
            "        |                      | (Ice Bridge)        |",
            "        |   +----------+   +---#------------+        |",
            "        |   | A2 Watch |===| A3 WET DOCKS   |        |",
            "        |   | Towers   |   | [Longships] ~~~~~~~~~~~~+",
            "        |   +----------+   | [A4E Chained   |  (Krigvind",
            "         \\                 |  White Dragons]|   Approach)",
            "          \\^^^^^^^^^^^^^^^^+~~~~~~~~~~~~~~~~+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — Forge of the Fire Giants (Levels 9-10)
    // =========================================================================
    {
      title: "Forge of the Fire Giants",
      order: 7,
      levelRange: "9-10",
      location: "Ironslag",
      description:
        "Deep beneath Mount Hamarhaast lies Ironslag, the volcanic industrial foundry of Duke Zalto. Allied with drow house agents who stole the fire primordial Maegera the Dawn Titan from Gauntlgrym, Zalto is reforging the ancient, dragon-slaying colossus known as the Vonindod. Navigating the deceptive Yakfolk village above and the slave-worked smelters below, the heroes must halt the forge and claim Zalto's Conch.",
      sections: [
        {
          id: "skt-ch7-s1",
          kind: "read-aloud",
          title: "Scene: The Smoke-Choked Chimneys of Mount Hamarhaast",
          text: "Plumes of sulfurous black smoke vomit from iron-lined vents carved into the jagged flanks of Mount Hamarhaast. Fifty-foot adamantine doors—red-hot along their seams—seal the mountain's base, while a winding switchback trail climbs through ash-dusted pines toward a terraced village of carved stone lodges perched high above the furnace.",
        },
        {
          id: "skt-ch7-s2",
          kind: "dm-notes",
          title: "Chapter Overview — Duke Zalto, Vonindod & Maegera the Dawn Titan",
          text: "Goal: Seize Duke Zalto's *Conch of Teleportation*, sabotage the reconstruction of the **Vonindod** (a colossal adamantine construct built to annihilate dragons), and ideally recover the *Iron Flask* containing **Maegera the Dawn Titan** (which can be returned to King Bruenor in Gauntlgrym for massive rewards).\n- Two Entrances:\n  1. The Yakfolk Village (Top): Easier to reach, but deceptive and perilous.\n  2. The Adamantine Front Gates (Bottom): Magically sealed and guarded by fire giant sentries and hell hounds; opening them from outside requires Str DC 30, Knock, or hijacking the interior winch.\n\nMilestone: Advance to level 10 after defeating or outsmarting Duke Zalto and securing the Conch.",
        },
        {
          id: "skt-ch7-s3",
          kind: "dm-notes",
          title: "The Yakfolk Village — Deceptive Hospitality & Yikaria",
          text: "Perched in a valley above Ironslag, the Yakfolk (ox-headed humanoids) serve Duke Zalto by supplying enslaved miners.\n- The Trap: Chief Kartha-Kaya and yakfolk priest/mage **Yikaria** (CR 8) greet travelers with lavish tea, spiced meats, and polite hospitality—secretly drugging the feast (Con save DC 15 or fall unconscious for 1 hour) so they can enslave the party or possess a PC using their horrifying *Possession* trait.\n- Spotting the Ruse: Insight DC 15 notices nervous human/dwarf slaves flinching when yakfolk pass; Medicine or Nature DC 14 detects sleep-herb residue in the wine.\n- The Lift Shaft: A massive chain-driven wooden elevator descends 400 ft. straight from the yakfolk watch-station into Ironslag's Upper Mines (Area 1).",
        },
        {
          id: "skt-ch7-s4",
          kind: "dm-notes",
          title: "Upper Mines & Slave Pens — Patrols & Rebellion (Areas 1–12)",
          text: "- Area 1–3 (Lift Landing & Ore Tunnels): Chained dwarves, humans, and gnomes haul iron ore under the whips of hobgoblin taskmasters and fire giant overseers. Stealth DC 14 allows sneaking along the upper catwalks.\n- Area 6–8 (Slave Pens & Guardhouse): Over thirty captives are caged here, including dwarves from Citadel Felbarr and Gauntlgrym. Freeing and arming them triggers a diversionary riot that draws fire giant guards away from the Great Foundry.\n- Area 10–12 (Living Quarters): Houses Zalto's cruel wife, **Duchess Brimskarda**, and their two pampered fire giant children (Cinderhild and Zaltember), guarded by a pack of hell hounds and a captive dwarf-crafted clockwork toy.",
        },
        {
          id: "skt-ch7-s5",
          kind: "dm-notes",
          title: "The Great Foundry — Vonindod Frame, Iron Flask & Drow (Areas 13–24)",
          text: "- Area 14 (The Assembly Hall / Great Foundry): A cavernous, blistering-hot forge illuminated by rivers of molten iron (10d10 fire damage on immersion). Suspended in heavy adamantine chains hangs the massive half-built torso and head of the **Vonindod**.\n- Area 16 (The Smelting Vat & Iron Flask): An enchanted adamantine cage suspends the *Iron Flask* holding **Maegera the Dawn Titan** over the central furnace, siphoning primordial heat to power the forge. Releasing Maegera inside Ironslag destroys the foundry instantly—and nearly kills everyone inside—so stealing the sealed flask intact is far wiser.\n- Area 19 (Drow Guests): House Xorlarrin drow mages and elite warriors (who stole Maegera from Gauntlgrym) negotiate with Zalto. They have zero loyalty to the giants and flee via teleportation if the battle turns sour.\n- Area 22 (Duke Zalto's War Room): Contains giant-sized maps of the North marking buried Vonindod fragments, Zalto's treasure chest, and the **Conch of Teleportation**.",
        },
        {
          id: "skt-ch7-s6",
          kind: "dm-notes",
          title: "Boss Tactics — Duke Zalto, Magmin & Foundry Hazards",
          text: "- Duke Zalto (CR 11+): Wields a heavy iron maul and a molten-hot fire-giant greatsword/tongs, wearing blackened plate armor. He fights alongside 2 fire giant smiths, swarming magmin (which explode in fiery bursts on death), and smoke mephits obscuring sightlines.\n- Environmental Tactics: Zalto tries to shove PCs toward the molten iron channels (Str save DC 16) or drop overhead slag buckets. PCs can turn the tables by cutting the Vonindod's crane chains (AC 18, 40 HP) to crash giant adamantine plates onto Zalto's squad, or shattering the cooling water cisterns to flood the floor with blinding steam.",
        },
        {
          id: "skt-ch7-s7",
          kind: "handout",
          title: "Handout: Drow Pact & Vonindod Blueprint Fragment",
          text: "Recovered from Duke Zalto's war table (written in Dethek/Giant runes and Undercommon):\n- 'Delivered per House Xorlarrin agreement: One Iron Flask containing the Dawn Titan of Gauntlgrym. Payment due: 100,000 gp in forged adamantine ingots upon completion of the Vonindod.'\n- 'Remaining Vonindod shards pinpointed near Triboar, Calling Horns, and the Moonwood. Once lit by primordial fire, no dragon in the North shall survive.'",
        },
        {
          id: "skt-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — Ironslag Foundry & Yakfolk Shaft",
          text: [
            "        N           IRONSLAG (FIRE GIANT FORGE)            # = Iron Door",
            "        ^                                                  ~ = Molten Iron",
            "   [Yakfolk Village Above]                                 * = Conch / Flask",
            "             || (400-ft Lift Shaft)",
            "       +-----++-----+       +---------------+       +--------------+",
            "       | A1-3 Upper |=======# A6-8 Slave    |       | A10-12 Royal |",
            "       | Ore Mines  |       | Pens (Riots)  |       | Quarters     |",
            "       +-----#------+       +-------#-------+       | (Brimskarda) |",
            "             |                      |               +------#-------+",
            "       +-----#----------------------#----------------------#-------+",
            "       |                 A14 GREAT FOUNDRY                         |",
            "       |   ~~~~~~~~~~~~ [VONINDOD FRAME] ~~~~~~~~~~~~              |",
            "       |   ~   [A16 Iron Flask / Maegera *]         ~   +-------+  |",
            "       |   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~   | A19   |  |",
            "       |                 [Duke Zalto]                   | Drow  |  |",
            "       +------------#-----------------------#-----------+---#---+--+",
            "                    |                       |               |",
            "           +--------#-------+       +-------#-------+       |",
            "           | Adamantine     |       | A22 War Room  |-------+",
            "           | Front Gates    |       | [* Conch]     |",
            "           +----------------+       +---------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 8 — Maelstrom (Levels 10-11)
    // =========================================================================
    {
      title: "Maelstrom",
      order: 8,
      levelRange: "10-11",
      location: "Maelstrom, Trackless Sea",
      description:
        "Blowing a captured Conch of Teleportation transports the heroes three thousand feet beneath the Trackless Sea to Maelstrom, the sunken citadel of the Storm Giant Court. Navigating treacherous royal intrigue between Princess Serissa, her scheming sisters Mirran and Nym, skeptical Uncle Uthor, and a disguised Iymrith, the party uncovers the Golden Goose coin—leading them to Yartar and aboard the Kraken Society's floating prison ship, the Morkoth, in Slarkrethel's shadow.",
      sections: [
        {
          id: "skt-ch8-s1",
          kind: "read-aloud",
          title: "Scene: Three Thousand Feet Beneath the Trackless Sea",
          text: "The conch's resonant blast folds space around you. Instantly, the roar of an abyssal whirlpool vibrates through towering walls of pale green coral and polished obsidian. Bioluminescent jellyfish drift past colossal arched windows that hold back the crushing black weight of the Trackless Sea. Somewhere deeper in the palace, a haunting melody echoes from a giant harp.",
        },
        {
          id: "skt-ch8-s2",
          kind: "dm-notes",
          title: "Chapter Overview — Deep-Sea Pressure & Court Intrigue",
          text: "Arrival: Blowing a *Conch of Teleportation* delivers the party (and up to 8 willing creatures) into Maelstrom's Portal Chamber (Area 2). Combat here is a LAST resort—fighting a court of storm giants is suicidal. Frame Maelstrom as a high-stakes diplomatic thriller.\n- Water Pressure Rule: Flooded exterior passages and submerged rooms inflict 7 (2d6) bludgeoning damage per minute to unadapted creatures without water-breathing/pressure protection.\n- The Mystery: Queen Neri was murdered on a coastal beach, and King Hekaton vanished while investigating her killers. Youngest daughter **Princess Serissa** now sits on the Wyrmskull Throne, advised by her stern uncle **Uthor** and a cold storm-giant 'counselor' named **Iymrith** (actually the ancient blue dragon in polymorphed disguise!).\n\nMilestone: Advance to level 11 after uncovering the Kraken Society's plot and locating (or rescuing) King Hekaton aboard the *Morkoth*.",
        },
        {
          id: "skt-ch8-s3",
          kind: "dm-notes",
          title: "Upper Level — Portal Room, Guards & Mirran and Nym's Concert (Areas 1–9)",
          text: "- Area 2 (Teleportation Portal Room): Massive glowing rune floor. Loud noise draws two storm giant royal guards from Area 4.\n- Area 5–6 (The Grand Hall / Concert Stage): Serissa's bitter elder sisters, **Princess Mirran** and **Princess Nym**, host a lavish musical recital for visiting giant ambassadors (representing Hill, Stone, Frost, Fire, and Cloud giants). They secretly conspired with Iymrith to remove their parents and resent Serissa's rule.\n- Swaying the Giant Ambassadors: PCs can earn allies or create chaos among the delegates (Persuasion/Deception DC 15):\n  * Fire Giant Delegate: Despises dragons—hinting at a dragon infiltrator makes them furious.\n  * Cloud Giant Delegate: Vain and status-obsessed—flattery or rare magic gifts win favor.\n  * Frost Giant Delegate: Respects martial bravado and trophies.\n  * Stone Giant Delegate: Values prophetic omens and Annam's Oracle.\n- Area 8 (Guard Barracks & Shark Pool): Flooded lower pen patrolled by giant sharks and storm giant sentries.",
        },
        {
          id: "skt-ch8-s4",
          kind: "dm-notes",
          title: "Throne Room — Princess Serissa, Uncle Uthor & Disguised Iymrith (Areas 10–15)",
          text: "- Area 11 (The Wyrmskull Throne Room): Princess Serissa sits atop the ancient Wyrmskull Throne (which requires the *Korolnor Scepter* to activate). **Uncle Uthor** (wielding a *trident of fish command*) stands guard, deeply suspicious of 'small folk,' while **Iymrith** (in storm giant guise) whispers poison into Serissa's ear.\n- Winning Serissa's Trust: If PCs blurt out accusations against Iymrith without hard proof, Iymrith smoothly turns the court against them, citing any giant lords the party slew as evidence of 'small-folk aggression.' Instead, speaking respectfully of Queen Neri's love for small folk and citing Annam's Oracle (Persuasion DC 15) persuades Serissa to dismiss the court and meet privately.\n- The Crucial Clue: In private, Serissa shows the party a **wooden gambling coin stamped with a golden goose** found near Queen Neri's body—and begs them to find her missing father, King Hekaton.",
        },
        {
          id: "skt-ch8-s5",
          kind: "dm-notes",
          title: "The Golden Goose Trail — Yartar & The Kraken Society",
          text: "Identifying the wooden chip (History/Investigation DC 12, or asking any northern merchant) points straight to **The Grand Dame**, an opulent riverboat casino docked in **Yartar**.\n- Aboard The Grand Dame: Owned by **Lord Khaspere Drylund**, a Waterbaron advisor and secret Kraken Society cultist. Observing high-stakes tables (Insight/Perception DC 15) or tailing Drylund's crew reveals he receives coded dispatches from a sea-going vessel called the **Morkoth**.\n- Interrogating Drylund: Cornered in his private cabin (Intimidation/Persuasion DC 15), Drylund breaks—confessing that the Kraken Society serves the ancient kraken **Slarkrethel**, who holds King Hekaton chained aboard the *Morkoth* in the Purple Rocks. WARNING: If Drylund speaks Slarkrethel's name or betrays the ship's location too openly, Slarkrethel's telepathic wrath instantly kills him via psychic stroke!",
        },
        {
          id: "skt-ch8-s6",
          kind: "dm-notes",
          title: "Caught in the Tentacles — Boarding the Morkoth & Slarkrethel",
          text: "Sailing to the Purple Rocks (or flying in via airship), the party intercepts the **Morkoth**—a heavily modified golden-prowed sailing ship crewed by Kraken Society cultists, archmage **Tholtz Daggerdark**, sea hags/sahuagin allies, and merrow escorts.\n- Ship Layout:\n  * Main Deck: Ballistae, Kraken Priests (CR 5), and a raging squall whipped up by cult magic.\n  * Below Deck / Cargo Hold: **King Hekaton** lies bound in glowing runic adamantine chains (Thieves' Tools DC 20 or shattering the anchor runes with 40 damage each), kept comatose by psychic wards.\n- The Kraken Cometh: Once combat erupts on deck, the dark waters boil as **Slarkrethel** (CR 23 ancient kraken) rises from the abyssal trench! Do NOT expect a level 10 party to kill Slarkrethel in open water—the encounter is a desperate race to shatter Hekaton's chains, wake the Storm King, and escape (either via airship, teleportation, or Hekaton's own storm-calling power) before Slarkrethel drags the *Morkoth* under.",
        },
        {
          id: "skt-ch8-s7",
          kind: "handout",
          title: "Handout: The Wooden Golden Goose Coin",
          text: "Pressed into your palm by Princess Serissa:\n- A palm-sized disk of varnished oak, inlaid on one face with a crude gilt silhouette of a flying goose and on the reverse with a tiny river-wave mark.\n- Serissa's Whisper: 'Small folk found this clutched near my mother's body on the coast. My sisters say humans murdered her. I believe someone wants a war between our peoples. Find my father, and I will swear Maelstrom's aid.'",
        },
        {
          id: "skt-ch8-map",
          kind: "dm-notes",
          title: "ASCII Map — Maelstrom Palace & The Morkoth",
          text: [
            "        N           MAELSTROM & THE MORKOTH                # = Giant Door",
            "        ^                                                  ~ = Deep Ocean",
            "   ~~~~~~~~~~~~~~~~~~ (Trackless Sea, -3000 ft) ~~~~~~~~~~ * = Throne/King",
            "   +-------------------+       +------------------------+",
            "   | A2 Portal Room    #=======# A5-6 Grand Hall        |",
            "   | [Conch Arrival]   |       | (Mirran & Nym Concert) |",
            "   +---------#---------+       | [Giant Ambassadors]    |",
            "             |                 +-----------#------------+",
            "   +---------#---------+                   |",
            "   | A8 Guards &       |       +-----------#------------+",
            "   | Shark Pool (~)    #=======# A11 THRONE ROOM        |",
            "   +-------------------+       | [ * Wyrmskull Throne ] |",
            "                               | Serissa / Uthor /      |",
            "   THE MORKOTH (Purple Rocks)  | Disguised Iymrith      |",
            "       /\\                      +------------------------+",
            "      /  \\  [Foredeck: Kraken Priests]",
            "     |====| [Main Deck: Tholtz Daggerdark]",
            "     | ** | [Hold: Chained King Hekaton *]",
            "      \\__/  ~~~~~~ [SLARKRETHEL RISES!] ~~~~~~",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 9 — Citadel Felbarr (Levels 10-11)
    // =========================================================================
    {
      title: "Citadel Felbarr",
      order: 9,
      levelRange: "10-11",
      location: "Citadel Felbarr",
      description:
        "Before the final strike against Iymrith, the broken Ordning erupts into open war at the gates of Citadel Felbarr. Responding to distress horns from shield dwarf monarchs King Morinn and Queen Tithmel, the party helps defend the mountain fortress against a coordinated assault of hill giants, stone giants, ogres, and Uthgardt shamans—while optionally striking the remaining giant strongholds of Deadstone Cleft or Lyn Armaal to shatter enemy reinforcements.",
      sections: [
        {
          id: "skt-ch9-s1",
          kind: "read-aloud",
          title: "Scene: War Horns Before the Runehammer Gates",
          text: "Deep brass war horns boom from the iron-bound bastions of Citadel Felbarr, rolling like thunder across the Rauvin Mountains. Below the twin stone watchtowers of the Runehammer Gate, boulders smash against the outer barbican as stone giants, bellowing hill giants, and chanting Uthgardt war-shamans surge up the switchback road under tattered storm-banners.",
        },
        {
          id: "skt-ch9-s2",
          kind: "dm-notes",
          title: "Chapter Overview — Morinn & Tithmel and the Giant Coalition",
          text: "Citadel Felbarr is one of the mightiest shield dwarf strongholds of the Silver Marches, jointly ruled by **King Morinn** and **Queen Tithmel**. In the late campaign, it serves two vital roles:\n1. High-Stakes Siege Set-Piece: Giant raiders and Uthgardt zealots (spurred by Iymrith's whispers and the chaos of the broken Ordning) strike the fortress to seize its armories and avenge dwarven strikes against Ironslag.\n2. Coalition Rally Point: Defending the Citadel secures dwarven siege engineers, adamantine weapons, and northern faction backing before the final showdown in Chapter 10.\n\nOptional Side-Incursions: If the party wants to neutralize the remaining giant lords before Chapter 10, King Morinn's scouts provide exact coordinates for **Deadstone Cleft** (Stone Giants) and **Lyn Armaal** (Cloud Giants).",
        },
        {
          id: "skt-ch9-s3",
          kind: "dm-notes",
          title: "Outer Approaches & Runehammer Gate — Siege Defense (Areas F1–F4)",
          text: "- Area F1 (The Switchback Causeway): Steep mountain road bordered by 60-ft. sheer drops. Dwarven defenders man heavy ballistae and murder-holes overlooking the approach.\n- Area F2 (Twin Watchtowers & Barbican): Stone giants hurl boulders to crack the gatehouse parapet while an **Ogre Chain Brute** and ogre sappers drag a timber battering ram toward the portcullis.\n- Area F3 (Uthgardt Ritual Ridge): Four **Uthgardt Shamans** (CR 5) perched on an overlooking crag channel wind-and-earth magic to shield the advancing giants and summon elemental spirits. Disrupting their concentration (via ranged fire, stealth climb, or airship strafing) breaks the attackers' momentum.\n- Area F4 (The Runehammer Gate): Massive 30-ft. iron-plated doors. If breached, combat spills into the narrow kill-box courtyard where dwarven shield-walls hold the line.",
        },
        {
          id: "skt-ch9-s4",
          kind: "dm-notes",
          title: "Inner Citadel — Great Hall, Barracks & Forge Vaults (Areas F5–F8)",
          text: "- Area F5 (Inner Courtyard & Garrison): Staging ground for dwarven veterans and clerics of Moradin who can patch up wounded heroes between siege waves.\n- Area F6 (Great Hall of Morinn & Tithmel): Carved stone throne hall lined with ancestral statues. King Morinn and Queen Tithmel coordinate the defense and hold a war council once the assault is broken.\n- Area F7 (The Forge Vaults): If giants or sappers tunnel through an old mine shaft into the lower vaults, the party must intercept a hill giant brute and stone giant earth-shaper before they sabotage the citadel's main furnace.\n- Area F8 (Northern Sky-Dock): High mountain landing shelf where the party's airship (or allied griffon riders) can refuel and repair.",
        },
        {
          id: "skt-ch9-s5",
          kind: "dm-notes",
          title: "Optional Strongholds — Deadstone Cleft & Lyn Armaal",
          text: "Include either of these iconic SKT strongholds if your table wants extra giant-lord action before Chapter 10:\n- Deadstone Cleft (Stone Giants): A mist-filled canyon beneath the Graypeak Mountains ruled by zealous **Thane Kayalithica**, who believes the surface world is a corrupted dream to be erased. Features petrified statues, a roaring waterfall cavern, earth elementals, and Kayalithica's petrified-dream shrine.\n- Lyn Armaal (Cloud Giants): The opulent floating castle of **Countess Sansuri**, drifting miles above the Evermoors. Features giant-sized courtyards, invisible stalkers, griffon stables, a captive bronze dragon (**Felgolos**) tortured for secrets of Ostorian dragon-magic, and Nightstone's stolen obsidian obelisk.",
        },
        {
          id: "skt-ch9-s6",
          kind: "dm-notes",
          title: "Defense Tactics, War Council & Rewards for the Final March",
          text: "- Wave Structure: Run the Battle of Citadel Felbarr in three escalating waves: (1) Ogre sappers & Uthgardt shamans at the outer switchback; (2) Hill & Stone Giants assaulting the Runehammer Gate; (3) A desperate breach attempt at the Forge Vaults or parapet.\n- Rewards from Morinn & Tithmel: In gratitude, the monarchs gift the party masterwork anti-dragon / anti-giant gear (such as a *Giant Slayer* weapon, *Boots of Elvenkind* or *Adamantine Armor*, and 5,000 gp in mithral trade bars) and pledge Silver Marches support once King Hekaton is restored.",
        },
        {
          id: "skt-ch9-map",
          kind: "dm-notes",
          title: "ASCII Map — Citadel Felbarr Defenses",
          text: [
            "        N           CITADEL FELBARR (SIEGE MAP)            # = Iron Gate",
            "        ^                                                  = = Switchback",
            "                 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^       * = Objective",
            "                 ^   +-------------------------+   ^",
            "                 ^   | F8 Sky-Dock (Airship)   |   ^",
            "                 ^   +-----------#-------------+   ^",
            "                 ^   | F6 Great Hall           |   ^",
            "                 ^   | [Morinn & Tithmel]      |   ^",
            "                 ^   +-----#------------#------+   ^",
            "                 ^   | F5 Barracks | F7 Forge  |   ^",
            "                 ^   | & Courtyard | Vaults *  |   ^",
            "                 ^   +------#------+-----------+   ^",
            "                 ^^^^^^^^^^^|^^^^^^^^^^^^^^^^^^^^^^^",
            "                     +------+------+",
            "                     | F4 Runehmmr | <-- Twin Watchtowers (F2)",
            "                     |   Gate #    |",
            "                     +======#======+",
            "                            || (F1 Switchback Causeway)",
            "          [F3 Ridge]        ||        [Hill & Stone Giants]",
            "       (Uthgardt Shamans)   ||        [Ogre Chain Brute]",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 10 — Hold of the Storm Giant King (Level 11)
    // =========================================================================
    {
      title: "Hold of the Storm Giant King",
      order: 10,
      levelRange: "11",
      location: "Maelstrom",
      description:
        "Returning to Maelstrom with the rescued King Hekaton, the party confronts the traitors in the royal court—unmasking Iymrith as the ancient blue dragon behind Queen Neri's murder and the shattered Ordning. Armed with Potions of Giant Size and accompanied by Hekaton's storm giant host, the heroes march into the Anauroch desert to storm Iymrith's ruined amphitheater lair and end the Doom of the Desert forever.",
      sections: [
        {
          id: "skt-ch10-s1",
          kind: "read-aloud",
          title: "Scene: Return to Maelstrom & The Dragon Unmasked",
          text: "King Hekaton's thunderous stride shakes the coral flagstones of Maelstrom as he enters the throne room, lightning crackling across his bronze breastplate. Beside the Wyrmskull Throne, the pale counselor Iymrith stiffens—and then her storm-giant form fractures into blinding sapphire arcs. Scales like cut sapphires erupt across her back, vast leathery wings shatter the coral pillars, and an ancient blue dragon roars in fury as she snatches the Korolnor Scepter and vanishes in a teleportation flash.",
        },
        {
          id: "skt-ch10-s2",
          kind: "dm-notes",
          title: "Chapter Overview — Restoring Hekaton & Potions of Giant Size",
          text: "This climactic chapter plays out in two acts:\n- Act I (Maelstrom Court Climax): Restoring King Hekaton, confronting Mirran and Nym, unmasking Iymrith, and preparing for war.\n- Act II (Doom of the Desert — Iymrith's Lair): Assaulting Iymrith's half-buried Netherese/dwarven amphitheater lair in the Anauroch desert alongside King Hekaton and four storm giant warriors.\n\nPotions of Giant Size: Before departing Maelstrom, King Hekaton and Princess Serissa gift EVERY party member a **Potion of Giant Size** (lasts 24 hours: turns the drinker Huge, sets Strength to 25, doubles max HP, and triples weapon damage dice!). Remind players to drink them just before the desert assault so they feel like mythic demigods trading blows with an ancient wyrm.",
        },
        {
          id: "skt-ch10-s3",
          kind: "dm-notes",
          title: "Maelstrom Court Climax — The Wyrmskull Throne & Korolnor Scepter",
          text: "- Unmasking the Conspiracy: When King Hekaton returns to Maelstrom, Princesses Mirran and Nym attempt to bluff or flee (Insight DC 14 exposes their panic). Iymrith immediately drops her storm-giant disguise, seizing the **Korolnor Scepter** (the key to the Wyrmskull Throne) and teleporting back to her desert lair in Anauroch.\n- Court Justice: Hekaton strips Mirran and Nym of their royal status (exiling or imprisoning them), names Serissa his true heir, and swears a blood oath to hunt down Iymrith. Uncle Uthor apologizes gruffly to the 'small folk' and opens Maelstrom's armory.\n- Optional Underwater Ambush: If the party dives into Maelstrom's lower trenches to retrieve a lost storm giant relic or chase fleeing Kraken agents before leaving, a final Kraken or storm-twisted sea beast tests their mettle.",
        },
        {
          id: "skt-ch10-s4",
          kind: "read-aloud",
          title: "Scene: Lightning Over the Anauroch Amphitheater",
          text: "Beneath a bruised violet sky splitting with dry desert lightning, the wind-scoured ruins of an ancient stone amphitheater jut from the dunes of Anauroch. Broken tiers of sandstone ring a gaping, pitch-black sinkhole plummeting into the earth. Perched motionless atop every shattered pillar sit dozens of horned stone gargoyles—and as King Hekaton raises his greatsword, their eyes flare electric blue.",
        },
        {
          id: "skt-ch10-s5",
          kind: "dm-notes",
          title: "Iymrith's Lair (Surface) — Amphitheater, Gargoyles & Sinkhole (Areas L1–L4)",
          text: "- Regional Effects: Within 6 miles of the lair, sudden sandstorms obscure vision, dust devils buffet flyers, and localized lightning strikes metallic gear.\n- Area L1 (Approach & Statues): Dozens of petrified/statue-like **gargoyles** blend into the crumbling stonework (Perception DC 16 to spot before they animate). They swarm the storm giant allies and dive onto back-line spellcasters.\n- Area L2 (Amphitheater Tiers): Stepped sandstone ledges providing cover and elevation. Lacking natural boulders in the desert, King Hekaton and the storm giants wrench huge masonry blocks straight out of the amphitheater walls to hurl at Iymrith.\n- Area L3 (The Central Sinkhole): A colossal 1,000-ft. vertical shaft plunged through the ruins into Iymrith's underground sanctum. She uses it to dive out of sight and ambush pursuers.\n- Area L4 (Collapsed Trebuchet & Yuan-ti / Cult Sentries): Cult fanatics and desert scavengers loyal to the Doom of the Desert snipe from concealed sand-pits.",
        },
        {
          id: "skt-ch10-s6",
          kind: "dm-notes",
          title: "Iymrith's Lair (Underground) — Tunnels, Crypts & Hoard (Areas L5–L10)",
          text: "When reduced to 240 HP or fewer on the surface, Iymrith dives down the central sinkhole (Area L3) into her subterranean dungeon.\n- Area L5–L6 (Burrowed Sandstone Tunnels): Jagged passages carved by Iymrith's burrow speed. Watch for sand-collapse lair actions (Dex save DC 15 or buried/restrained).\n- Area L7 (Ancient Netherese Crypts): Toppled sarcophagi housing restless mummies and trap-warded statues.\n- Area L8 (Elemental Vortex): Swirling air elementals whipped into golden sand-tornadoes guard the vault approach.\n- Area L9–L10 (Iymrith's Hoard & Optional Titan Chamber): Houses over 10,000 gp in ancient coins, the stolen **Korolnor Scepter**, *Armor of Lightning Resistance*, rare Ostorian relics, and (if using the apocalyptic variant from campaign prep) a bound conduit siphoning power from **Maegera the Dawn Titan**.",
        },
        {
          id: "skt-ch10-s7",
          kind: "dm-notes",
          title: "Final Boss Tactics — Iymrith, Storm Giant Allies & Campaign Epilogue",
          text: "- Crucial Tactical Twist (Lightning Immunity): Storm giants normally rely on lightning strikes, but **Iymrith is an Ancient Blue Dragon (CR 22+) completely immune to lightning**! King Hekaton and his warriors must brawl with greatswords and hurled sandstone blocks—and tie down the swarming gargoyles so the Giant-Sized PCs can take center stage.\n- Iymrith's Arsenal: Combines Frightful Presence, 120-ft. Lightning Breath (Dex save DC 23), Legendary Wing Attacks, burrowing hit-and-run ambushes in the tunnels, and innate spells (*Counterspell*, *Hold Monster*, *Confusion*, *Teleport*).\n- Lair Actions (Initiative 20): Collapsing ceiling sand (DC 15 Dex), blinding sand clouds, or arcing lightning between stone walls.\n- Campaign Epilogue: With Iymrith slain and the Korolnor Scepter returned, King Hekaton reclaims the Wyrmskull Throne. Annam restores the Ordning—or, at the DM's discretion, Hekaton ushers in a new era where giants and small folk stand as allies. The surviving giant lords retreat to their holds, and the heroes are celebrated as legends across the Sword Coast North.",
        },
        {
          id: "skt-ch10-s8",
          kind: "handout",
          title: "Handout: Potion of Giant Size & Hekaton's War Pact",
          text: "Potion of Giant Size (Legendary, 24-Hour Duration):\n- Your size becomes Huge (if smaller), and everything you wear/carry grows with you.\n- Your Strength score becomes 25 (+7), and your current & maximum HP double.\n- Your melee weapon attacks deal TRIPLE the weapon's normal damage dice!\n\nHekaton's Oath: 'Drink deep, small folk. Today you walk as giants beside the Storm King—and together we tear the Doom of the Desert from the sky.'",
        },
        {
          id: "skt-ch10-map",
          kind: "dm-notes",
          title: "ASCII Map — Iymrith's Anauroch Amphitheater & Underground Lair",
          text: [
            "        N         IYMRITH'S LAIR (ANAUROCH DESERT)         # = Tunnel/Door",
            "        ^                                                  O = 1000ft Pit",
            "     SURFACE AMPHITHEATER                 UNDERGROUND LAIR * = Hoard/Scepter",
            "         .-------------.                 +--------+  +----------+",
            "       .'  [Gargoyles]  '.               | L7     #==# L8 Air   |",
            "      /  +-------------+  \\              | Mummy  |  | Vortex   |",
            "     |   | L2 Tiers    |   |             | Crypts |  +----#-----+",
            "     |   |   +-----+   |   |             +---#----+       |",
            "     | [L1]  | (O) |  [L4] |                 |            |",
            "     |       | L3  | Cult  |             +---#----+  +----#-----+",
            "     |       +-----+       |             | L5-L6  #==# L9-L10   |",
            "      \\  (Hekaton & PCs)  /              |Burrow  |  | IYMRITH  |",
            "       '.   Approach    .'               |Tunnels |  | HOARD *  |",
            "         '-------------'                 +---#----+  +----------+",
            "                                             |",
            "     L3 (O): 1000-ft Vertical Shaft -----> (O) Drop-In",
            "     Note: At <=240 HP, Iymrith retreats down L3 into L5-L10.",
          ].join("\n"),
        },
      ],
    },
  ];
}
