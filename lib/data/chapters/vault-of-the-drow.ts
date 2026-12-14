import type { TemplateChapter } from "../../types";

/**
 * Full 4-chapter DM guide structure for Vault of the Drow (D3).
 * Preserves exact canonical order (1-4), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function d3Chapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — The Vault Approaches (Levels 10-11)
    // =========================================================================
    {
      title: "The Vault Approaches",
      order: 1,
      levelRange: "10-11",
      location: "Underdark",
      description:
        "Descending miles beneath the surface, the party reaches the fortified borderlands guarding the Vault of the Drow. Heroes must outmaneuver lizard-mounted drow patrols, bargain with wary svirfneblin scouts, and either bluff past the obsidian Toll-Gate watch-fortress or brave a perilous smuggler's rift to enter the dark elves' subterranean domain undetected.",
      sections: [
        {
          id: "d3-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Threshold of the Deep Border",
          text: "The damp basalt tunnel widens abruptly into a vaulted chasm cooled by a slow, fungal-scented draft. Ahead, two towering pillars of carved obsidian frame a fortified archway perched atop a natural stone mesa, its arrow slits glinting in faint violet light. Far beyond the arch, the cavern ceiling vanishes into an impossible purple twilight, while the sharp clack of giant lizard claws echoes down the slick causeway toward you.",
        },
        {
          id: "d3-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Drow Doctrine & Milestones",
          text: "Starting Level: 10. The party arrives at the outer threshold of the Vault of the Drow after surviving the upper Underdark caverns. Direct frontal assault against the full border garrison is punishing; reward reconnaissance, disguises, and clever use of terrain.\n\nDrow Combat & Gear Notes:\n- Light Sensitivity & Tactics: Drow sentries operate effortlessly in dim violet light, opening ambushes with *Faerie Fire* to negate stealth and *Darkness* globes to isolate spellcasters.\n- Sleep Poison: Hand crossbow bolts are coated in potent drow venom (Con save DC 13 or Poisoned for 1 hour; failing by 5 or more renders the target Unconscious until shaken awake or damaged).\n- Adamantite-Alloy Gear: Drow blades and chainmail carry remarkable Underdark enchantments (+1 to +2 equivalents), but lose their magic if exposed to direct surface sunlight.\n\nMilestone: Advance the party to level 11 once they breach or bypass the Toll-Gate and establish a foothold inside the Vault proper.",
        },
        {
          id: "d3-ch1-s3",
          kind: "dm-notes",
          title: "Outer Approaches & Drow Border Patrols (Areas A1–A3)",
          text: "Three miles of jagged basalt galleries funnel travelers toward the Vault's main gate:\n- Area A1 (Svirfneblin Scout Alcove): Concealed behind a false scree wall (Investigation or Perception DC 15) hides Garl Stonehand, a deep gnome lookout tracking drow troop movements. If offered healing, rations, or news of the upper tunnels (Persuasion DC 14), Garl shares his *Vault Crossing Notes* (see Handout) and points out the smuggler's cleft at Area A7.\n- Area A2 (Basalt Sluice & Ambush Ledges): A 30-ft.-wide natural stone bridge bordered by 40-ft. walls. A border patrol—1 drow sergeant, 1 junior mage, 4 drow warriors on giant riding lizards, plus 4 bugbear trackers—sweeps through every 2 hours. Spider-silk tripwires (Perception DC 16) strung across side niches release silent glow-powder onto trespassers.\n- Area A3 (Listening Chimney & Signal Gong): A vertical shaft linking the approach ledges to the watchtower parapet. Two troglodyte lookouts man a resonant crystal gong. Silencing them in one round or wedging the striker (Thieves' Tools DC 15) prevents the Toll-Gate from raising its iron portcullis.",
        },
        {
          id: "d3-ch1-s4",
          kind: "dm-notes",
          title: "Watch-Fortress & Toll-Gate of the Vault (Areas A4–A6)",
          text: "Built into the neck of the cavern atop a sheer mesa, the Toll-Gate controls all legitimate trade into the Vault:\n- Area A4 (Mesa Watchtower): A three-story obsidian bastion flanking the archway with arrow slits, murder-holes, and two heavy ballistae trained on the causeway. Garrisoned by 8 drow warriors, 2 elite marksmen, and a 7th-level drow wizard overseeing border scrying.\n- Area A5 (Toll-Gate Arch & Inspection Yard): A 60-ft. vaulted archway sealed by an iron portcullis. House Tormtor customs officers inspect every caravan, collecting a 10 gp head-tax and enforcing mandatory dull gray or dark green guest cloaks plus stamped black-metal spider medallions for all non-drow. Passing as Underdark merchants or mercenaries requires forged manifests or strong cover stories (Deception DC 16–18, Advantage if carrying trade goods or speaking Undercommon).\n- Area A6 (Auxiliary Barracks & Slave Pen): Carved into the eastern cliff wall below the tower, housing 6 bugbear heavies, 8 troglodyte scouts, and 4 chained surface/gnome captives. The auxiliaries resent their drow masters' brutality; freeing the captives or sabotaging the barracks door sparks chaos that draws half the watchtower defenders away from the gate.",
        },
        {
          id: "d3-ch1-s5",
          kind: "dm-notes",
          title: "Smuggler's Rift & Border Hazards (Areas A7–A8)",
          text: "Parties unwilling to bluff the Toll-Gate can attempt the perilous side-passages marked by the svirfneblin:\n- Area A7 (Chasm of Whispering Spores): A narrow, slick ledge winding 80 feet above a bottomless fissure. Crossing requires Athletics or Acrobatics DC 15 (rope/pitons grant Advantage). Halfway across, patches of pale yellow mold erupt if disturbed (Con save DC 14 or take 4d10 poison damage and become Poisoned for 1 minute; Perception DC 15 to spot and skirt around).\n- Area A8 (Sunken Cistern & Roper Lair): Beyond the rift, an ancient drainage culvert drops into a flooded chamber choked with stalagmites. A territorial roper and 4 piercers cling to the ceiling and rock pillars, ambushing noisy climbers. Defeating or distracting the roper with fresh meat opens a dry, spider-webbed bolt-hole emerging directly onto the northern rim of the Fungi Forest.",
        },
        {
          id: "d3-ch1-s6",
          kind: "dm-notes",
          title: "Border Alert Track, Tactics & Rewards",
          text: "Track garrison readiness across three stages:\n- Stage 1 (Routine Watch): Standard patrols every 2 hours; customs officers accept bribes (50 gp+) to overlook irregular paperwork.\n- Stage 2 (Patrol Sweep): Triggered by a missing squad or heard skirmish. Portcullis drops halfway; giant lizard patrols double and carry *Driftglobes* set to dim violet light.\n- Stage 3 (Horned Lockdown): Triggered by the crystal gong (Area A3) or open battle at Area A5. Portcullis seals, ballistae fire on sight, and a messenger dispatches riding lizards toward Erelhei-Cinlu within 10 minutes.\n\nKey Rewards & Clues: House Tormtor transit medallions, 6 vials of drow sleep poison, a customs ledger listing caravan deliveries to the Ghetto of Foreigners, and an intercepted dispatch mentioning growing friction between House Eilservs and the Fane of Lolth.",
        },
        {
          id: "d3-ch1-s7",
          kind: "handout",
          title: "Handout: Svirfneblin Vault Crossing Notes",
          text: "SCRIBBLED IN CHARCOAL ON PALE FUNGUS-PARCHMENT:\n- Never walk the Vault naked of gray or moss-green cloaks; bright cloth screams 'surface meat.'\n- At the Obsidian Arch, Tormtor clerks sell iron spider-discs for 10 gold a head. Keep your hood low, speak Undercommon if you can, and name 'Teeson's House in the Ghetto' as your lodging.\n- Watch shifts change at the third chime of the bronze water-clock. That is when the troglodytes get lazy at the gong.\n- If the gate is barred, take the wet crack behind the west scree—watch the yellow puff-moss on the narrow ledge, and toss raw meat into the cistern before you climb down.",
        },
        {
          id: "d3-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — The Vault Approaches & Toll-Gate",
          text: [
            "        N        THE VAULT APPROACHES (Underdark)       # = Gate/Door",
            "        ^                                               = = Causeway",
            "                 (To Vault Rim & Fungi Forest)          ~ = Chasm/Water",
            "                       |               |",
            "             +---------+-------#-------+---------+",
            "             | A4 Mesa |  A5 Toll-Gate | A6 Aux  |",
            "   +-------+ | Watch   #  Arch & Yard  # Bks/Pen |",
            "   | A8 ~~ | | Tower   | (Portcullis)  | (Bugb.) |",
            "   |Cistern| +---------+-------#-------+---------+",
            "   | Roper |                   ||",
            "   +---#---+                   ||  (Mesa Cliff)",
            "       |  ~~~~~~~        +-----==-----+    +---------+",
            "   +---+--~ A7  ~        | A2 Basalt  |    | A3 Gong |",
            "   |Smuggl~Spore~        | Sluice &   #====# Chimney |",
            "   | Rift ~Chasm~        | Ambush Brg |    | (Trogs) |",
            "   +------+~~~~~~        +-----==-----+    +---------+",
            "       |                       ||",
            "   +---+-------+               ||",
            "   | A1 Deep   +---------------+   (From Upper Underdark)",
            "   | Gnome Post|               ||",
            "   +-----------+               ||",
            "Legend: A1 Svirfneblin Scout | A2 Patrol Bridge | A3 Signal Gong",
            " A4 Watchtower | A5 Toll-Gate | A6 Barracks | A7 Rift | A8 Cistern",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Fungi Forest (Levels 11-12)
    // =========================================================================
    {
      title: "The Fungi Forest",
      order: 2,
      levelRange: "11-12",
      location: "Vault of the Drow",
      description:
        "Beyond the Toll-Gate opens the breathtaking six-mile cavern of the Vault of the Drow, lit by an eerie ceiling of luminescent minerals. Navigating misty forests of giant mushrooms, spore hazards, and lizard-riding patrols, the heroes uncover the bitter civil war brewing among the drow Noble Houses perched on the upper plateau—House Eilservs' heretical devotion to the Elder Elemental Eye versus the Lolthite orthodoxy of House Despana and its rivals.",
      sections: [
        {
          id: "d3-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Beneath the Luminescent Rock-Sky",
          text: "The border tunnel ends and the world opens into an abyss of violet majesty. Hundreds of feet overhead, jagged veins of glowing mineral lace the vaulted stone like a bruised moon and pale alien constellations. Across the six-mile basin stretches a rolling canopy of forty-foot toadstools, phosphorescent shelf-fungi, and mist-veiled black rivers. High on the flanking rock terraces loom spired estates of carved obsidian, while far to the south glow the clustered lanterns of Erelhei-Cinlu.",
        },
        {
          id: "d3-ch2-s2",
          kind: "dm-notes",
          title: "Vault Ecology, Rock-Sky Rules & The Drow Schism",
          text: "The Vault of the Drow is roughly 6 miles long by 5 miles wide, bathed in permanent dim purple-silver light from embedded tumkeoite veins in the ceiling.\n\nEnvironmental Rules:\n- Illumination: Treat open areas as Dim Light. Casting bright white light (*Daylight*, torches) stands out for miles and draws a lizard-riding patrol within 1d4 x 10 minutes.\n- Navigation: Off the raised stone roads, dense fungal groves count as difficult terrain and impose Disadvantage on Survival checks to track unless familiar with Underdark flora (Survival DC 15).\n\nThe Central Political Fracture:\n- Lolth Loyalists: Led by High Priestess Charinida at the Fane and backed by House Despana, fiercely defending the Spider Queen's supremacy.\n- Elder Elemental Eye Apostates: Spearheaded by the ambitious Eclavdra of House Eilservs, who secretly abandoned Lolth to court an ancient elemental horror—the very conspiracy behind the surface giant raids.\n\nMilestone: Advance the party to level 12 upon gathering intelligence on the Noble Houses, crossing the Fungi Forest, and reaching the gates of Erelhei-Cinlu.",
        },
        {
          id: "d3-ch2-s3",
          kind: "dm-notes",
          title: "The Fungi Forest — Groves, Spores & River Ferry (Areas F1–F4)",
          text: "The sprawling fungal wilderness between the northern rim and the city teems with both natural hazards and patrol routes:\n- Area F1 (Zurkhwood & Violet Fungus Canopy): Forty-foot stalked mushrooms shelter clusters of shriekers and violet fungi. Triggering a shrieker (Stealth DC 15 to slip past) alerts a roving squad of 4 drow scouts on giant lizards within 3 rounds.\n- Area F2 (Gas-Spore & Basidirond Hollow): A sunken glade drifting with luminescent pollen. Three basidironds and several gas spores drift among the stalks; inhaling hallucinogenic clouds forces a Con save DC 15 or imposes confusion/hallucinations for 1 minute.\n- Area F3 (Auxiliary Hunting Camp): A ring of bone-and-hide tents occupied by 6 bugbears, 6 troglodytes, and a cruel drow whip-master tracking escaped slaves. Ambushed captives here know patrol passwords and safe paths to the river.\n- Area F4 (Black-Water Ferry): A dark subterranean river bisects the Vault floor. A mute, hooded ferryman (an ancient ghoul or exiled duergar) poles a flat basalt barge across for 5 gp per traveler. Disturbing the water without paying rouses a water weird or lurking mind flayer scavenger.",
        },
        {
          id: "d3-ch2-s4",
          kind: "dm-notes",
          title: "Noble House Estates of the Upper Plateau (Areas N1–N4)",
          text: "Carved into terraced cliffs overlooking the forest stand the fortified villas of the ruling matriarchs. Direct siege is suicidal, but stealthy infiltration or covert parley pays huge dividends:\n- Area N1 (House Eilservs Compound): Draped in violet-black standards trimmed with a subtle three-spoked eye motif (Religion DC 16). Guarded by elite warriors, a bound shadow demon, and Eclavdra's loyal lieutenants. Infiltrating the undercroft uncovers coded dispatches linking Eilservs' surface raids to rituals of the Elder Elemental Eye.\n- Area N2 (House Despana Estate): A severe, spider-spired citadel loyal to Lolth. Matron agents here fiercely suspect House Eilservs of heresy; if the party discreetly delivers proof of Eilservs' apostasy (Persuasion DC 16), Despana grants safe-conduct tokens and turns a blind eye to the party's movements.\n- Area N3 (House Tormtor Manor): Administrators of the Toll-Gate and the Ghetto of Foreigners. Corrupt and mercantile—Tormtor factors gladly trade city passes or Fane gossip for rare surface jewels, magic items, or dirt on House Kilsek.\n- Area N4 (House Kilsek Villa): A martial estate housing dueling arenas and monster kennels. Kilsek outriders patrol the eastern forest rim; brawling with them earns lasting enmity, while respecting their martial code can buy a tense truce.",
        },
        {
          id: "d3-ch2-s5",
          kind: "dm-notes",
          title: "Slave Plantations & The Heretical Way-Shrine (Areas F5–F6)",
          text: "Two tucked-away sites in the southern groves reward thorough exploration before entering the metropolis:\n- Area F5 (Glow-Moss Plantations & Slave Pens): Terraced fungal farms tended by 30+ chained human, dwarven, and svirfneblin laborers under 4 drow taskmasters and 2 quaggoth overseers. Quietly freeing a senior captive named Brinna (a surface scout captured months ago) yields the *Ghetto Safe-House Cypher* and the layout of Erelhei-Cinlu's foreigner ward.\n- Area F6 (Hidden Way-Shrine of the Elder Eye): Tucked inside a hollow giant-fungus root sits a triangular slab of purple basalt etched with an asymmetrical rune. Two Eilservs acolytes and a summoned xorn or earth elemental guard a hidden cache containing a silver-inlaid ritual key, 600 gp in dark-minted platinum, and an encrypted letter signed 'E.' promising that 'the Egg shall crack when the Eye opens.'",
        },
        {
          id: "d3-ch2-s6",
          kind: "dm-notes",
          title: "Faction Intrigue, Encounters & Forest Rewards",
          text: "Encourage the party to play the Noble Houses against one another rather than fighting the entire Vault:\n- Playing Despana vs. Eilservs: Planting Eilservs' heretical relics near a Despana patrol sparks an immediate house skirmish in the forest, cutting city gate security in half for 24 hours.\n- Forest Random Encounters (roll 1d6 every 4 hours): (1) Drow lizard-patrol, (2) Troglodyte foraging pack, (3) Wandering umber hulk, (4) Noble hunting retinue with captive beasts, (5) Escaped svirfneblin fleeing hounds, (6) Silent merchant caravan heading to Erelhei-Cinlu.\n\nTreasure & Leverage: House Despana signet token, *Piwafwi* (drow cloak of elvenkind), Eilservs cipher-letter, and rare luminous mushroom spores prized by Ghetto apothecaries (worth 400 gp).",
        },
        {
          id: "d3-ch2-s7",
          kind: "handout",
          title: "Handout: Erelhei-Cinlu Noble House Heraldry & Rivalries",
          text: "FIELD GUIDE TO THE GREAT HOUSES OF THE VAULT:\n1. HOUSE EILSERVS — Crest: Silver crescent over violet-black spiderweb. Rumored to have grown cold toward the Fane of Lolth; whispers speak of a triangular purple emblem and secret pacts with surface giants. Led by the formidable Eclavdra.\n2. HOUSE DESPANA — Crest: Crimson widow on black obsidian. Staunch Lolthite traditionalists and bitter rivals of Eilservs. They reward proof of heresy with quiet favors.\n3. HOUSE TORMTOR — Crest: Iron key crossed with a barbed whip. Controls the Toll-Gate and the Ghetto of Foreigners. Greedy, pragmatic, and always open to profitable bribes.\n4. HOUSE KILSEK — Crest: Twin curved daggers over a lizard skull. Martial duelists who guard the eastern rim and despise Tormtor's soft coin-counting.\n5. MERCHANT CLANS — Wear bronze-trimmed sashes; constantly feuding in Erelhei-Cinlu's alleys and willing to hire disposable outsiders.",
        },
        {
          id: "d3-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — The Vault Cavern, Fungi Forest & Estates",
          text: [
            "        N        VAULT OF THE DROW (6-Mile Cavern)     ~ = Dark River",
            "        ^           (Luminescent Rock-Sky Above)       = = Stone Road",
            "                          (From Toll-Gate)",
            "                                 ||",
            "   +------------+      +---------==---------+      +------------+",
            "   | N1 House   |      | F1 Zurkhwood &     |      | N2 House   |",
            "   | Eilservs   |      | Violet Fungi Grove |      | Despana    |",
            "   | (Eye Cult) |      +---------==---------+      | (Lolthite) |",
            "   +------------+        /                \\        +------------+",
            "   (West Plateau)   +---+----+        +----+---+   (East Plateau)",
            "                    | F2 Gas |        | F3 Aux |",
            "                    | Spore  |        | Camp   |",
            "   +------------+   +--------+        +--------+   +------------+",
            "   | N3 House   |~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~| N4 House   |",
            "   | Tormtor    |~~~~~~~[F4 Black-Water Ferry]~~~~~| Kilsek     |",
            "   | (Ghetto)   |~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~| (Duelists) |",
            "   +------------+        |                |        +------------+",
            "                    +----+---+        +---+----+",
            "                    | F5 Moss|        | F6 Eye |",
            "                    | Slave  |        | Shrine |",
            "                    | Terrac.|        | (Key)  |",
            "                    +----+---+        +---+----+",
            "                         \\       ||       /",
            "                          ===[Erelhei-Cinlu]===",
            "Legend: F1-F6 Forest Sites | N1-N4 Upper Plateau Noble House Estates",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Erelhei-Cinlu (Levels 12-13)
    // =========================================================================
    {
      title: "Erelhei-Cinlu",
      order: 3,
      levelRange: "12-13",
      location: "Erelhei-Cinlu",
      description:
        "The decadent drow metropolis of Erelhei-Cinlu rises from the cavern floor in a tangle of windowless basalt towers, glowing alleyways, and treacherous alleys. Restricted to the Ghetto of Foreigners, the heroes must navigate strict disguise laws, seedy alehouses, merchant-clan feuds, and sunken slave pens to uncover the secret rhythms of the Fane of Lolth—all while surviving a dangerous street-level test orchestrated by Eclavdra's agents.",
      sections: [
        {
          id: "d3-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Streets of the Obsidian Metropolis",
          text: "Behind jagged black ramparts, Erelhei-Cinlu twists upward in crooked lanes and bulbous, windowless towers built for nobles who levitate to their upper balconies. Dim violet glass lanterns cast long shadows over crowded cobbles where hooded foreign factors, scarred mercenaries, and silent drow patrols brush past one another. From a sunken taproom drifts the sour tang of mushroom ale, hushed dice, and the unmistakable tension of a city poised on the edge of civil war.",
        },
        {
          id: "d3-ch3-s2",
          kind: "dm-notes",
          title: "City Law, Disguise Rules & The 4-Tier Alert Clock",
          text: "Erelhei-Cinlu is a living urban sandbox where open warfare quickly overwhelms even high-level heroes. Enforce strict social rules:\n\nForeigner Regulations:\n- Mandatory Attire: Non-drow must wear dull gray/green guest cloaks and display House Tormtor black-metal spider medallions. Entering the inner noble/merchant wards without a drow escort invites immediate arrest.\n- Disguise & Bluffing: Passing as Underdark mercenaries, illithid thralls, or hooded trade factors requires Deception or Disguise Kit DC 16–18 (DC 19 near elite patrols).\n\nCity Alert Clock (0 to 3):\n- Tier 0 (Routine Scrutiny): Patrols check medallions and demand small bribes (10–25 gp).\n- Tier 1 (Heightened Watch): Triggered by a loud brawl or dead patrol. House Tormtor doubles Ghetto checkpoints; Insight/Perception of guards rises by +2.\n- Tier 2 (Ward Lockdown): Triggered by arson, slave-pen riots, or public magic. Ghetto gates seal; 2 drow assassin teams and giant spiders stalk rooftops.\n- Tier 3 (House Strike Force): Triggered by slaying a noble or open siege. Combined House forces and drider trackers sweep the alleys; the party must flee via the sewers or straight toward the Fane.\n\nMilestone: Advance to level 13 once the heroes secure the Fane's ritual calendar/approach route and survive Eclavdra's city intrigue.",
        },
        {
          id: "d3-ch3-s3",
          kind: "dm-notes",
          title: "The Ghetto of Foreigners & Street of Lies (Areas E1–E3)",
          text: "Administered by House Tormtor, the outer western quarter houses visiting merchants, surface outcasts, and Underdark diplomats:\n- Area E1 (Gate of the Outlanders): Heavy basalt gate flanked by watch-niches. Tormtor clerks record arrivals, verify spider medallions, and confiscate obvious surface holy symbols unless hidden (Sleight of Hand DC 15) or bribed past (50–100 gp).\n- Area E2 (The Street of Lies): A bizarre, lantern-lit avenue where drow pragmatism permits cramped shrines to foreign and dark deities (Nerull, Incabulos, Vecna, and a heavily veiled chapel of the Elder Elemental Eye). Observing the Eye chapel (Perception DC 16) reveals Eilservs couriers slipping coded scrolls beneath a loose flagstone.\n- Area E3 (Teeson's Rooming House & Safe-House Cellars): A cramped, soot-stained boarding house run by Teeson, a cynical surface expatriate who asks no questions for 5 gp/night. Flashing the *Ghetto Safe-House Cypher* earns access to his cellar tunnel—a damp drainage passage (Investigation DC 15) bypassing the Ghetto inner wall into the Merchant Quarter.",
        },
        {
          id: "d3-ch3-s4",
          kind: "dm-notes",
          title: "Taverns, Vice Dens & Underworld Contacts (Areas E4–E5)",
          text: "Information in Erelhei-Cinlu flows through smoke-choked drinking pits and gambling halls:\n- Area E4 (The Black Widow): The Ghetto's most infamous inn, brothel, and gambling den. Beneath velvet hangings, rogue merchants, human spies, and slumming drow duelists wager platinum on spider-fights. Key NPC: Vexil, a disgraced House Despana informant nursing a grudge—over high-stakes dice or a Persuasion DC 16 check, he sells the Fane's guard rotations and warns that High Priestess Charinida suspects a coup.\n- Area E5 (The Bleak Alehouse & Poisoner's Alley): A subterranean drinking pit lit by sickly amber globes. Behind the bar, a scarred alchemist sells drow sleep-poison antitoxins (75 gp), forged Tormtor inner-ward writs (200 gp), and whispers about a midnight planar ceremony inside Lolth's Egg. Watch for pickpockets and listening spies (Passive Perception 16).",
        },
        {
          id: "d3-ch3-s5",
          kind: "dm-notes",
          title: "Merchant Quarter, Clan Halls & Slave Pens (Areas E6–E8)",
          text: "Venturing past the Ghetto wall unlocks high-stakes trade, covert allies, and dangerous drow politics:\n- Area E6 (Grand Bazaar & Merchant Clan Houses): A sprawling terraced market where rival drow merchant clans hawk cavern silks, adamantite blades, riding lizards, and exotic poisons. Clan feuds erupt nightly into brief street skirmishes—clever parties can use a staged clan clash as distraction to slip past inner checkpoints.\n- Area E7 (The Sunken Slave Pens): Deep basalt pits beneath iron grates holding 40+ surface captives, dwarven smiths, and svirfneblin scouts, watched by 6 drow taskmasters and 3 quaggoth brutes. Freeing key prisoners (Lockpicking DC 17) earns guides who know the hidden approach to the Fane—and can spark a citywide diversion if timed with the party's exit.\n- Area E8 (Fighter Guildhouse & Levitation Spires): The inner ring of aristocratic towers lacking ground-floor doors. Non-drow caught here without a noble's writ trigger an immediate Tier 2 alert.",
        },
        {
          id: "d3-ch3-s6",
          kind: "dm-notes",
          title: "Eclavdra's City Test & Clues to the Fane",
          text: "Before the heroes leave Erelhei-Cinlu, House Eilservs makes its move:\n- The Alley Ambush / Parley: In a mist-shrouded cul-de-sac near the Street of Lies or Bazaar, Eclavdra (or her senior envoy backed by 4 drow warriors and 2 driders) intercepts the party. Rather than fighting to the death, Eclavdra tests their strength for 2–3 rounds—using *Darkness*, *Insect Plague*, and her tentacle rod—before calling a brief parley.\n- The Poisoned Offer: Eclavdra coolly reveals that High Priestess Charinida guards an active Abyssal portal inside the Fane of Lolth. She offers the party the *Fane of Lolth Ritual Calendar* (or looks the other way while her spies slip it to them), hoping the surface heroes will slaughter Charinida and clear the way for House Eilservs to claim the temple.\n- Tactical Note: If the party presses the attack, Eclavdra retreats via *Dimension Door* or *Word of Recall*, saving her true showdown for Chapter 4.",
        },
        {
          id: "d3-ch3-s7",
          kind: "handout",
          title: "Handout: Ghetto Safe-House Cypher",
          text: "UNDERWORLD SIGNS & PHRASES OF THE FOREIGNER QUARTER:\n- Chalk Spiral on a Doorframe: Safe cellar below; knock twice, pause, knock once.\n- Broken Spider Chalked in Red: House Tormtor raid expected tonight—clear out.\n- Tavern Code at Teeson's: Ask for 'grey-cap broth with salt' to request sewer passage to the Merchant Quarter.\n- Sewer Grate Marks: Three horizontal scratches point toward the Sunken Slave Pens; a downward arrow marks the southern drainage culvert leading out toward Lolth's Egg.\n- Warning: Never speak the name 'Eclavdra' aloud in The Black Widow—both Despana and Eilservs pay for ears.",
        },
        {
          id: "d3-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Erelhei-Cinlu (Ghetto, Bazaar & Spires)",
          text: [
            "        N         ERELHEI-CINLU (Drow Metropolis)       # = Gate/Door",
            "        ^                                               = = Avenue",
            "                (North Road from Fungi Forest)          : = Sewer Link",
            "                              ||",
            "  +---------------------------##---------------------------+",
            "  |   GHETTO OF FOREIGNERS    ||     MERCHANT QUARTER      |",
            "  |  +--------+  +--------+   ||   +------------------+    |",
            "  |  | E1 Gate|==| E2 St. |   ||   | E6 Grand Bazaar  |    |",
            "  |  |Outland.|  |of Lies |   ||   | & Merchant Clans |    |",
            "  |  +--------+  +---+----+   ||   +--------+---------+    |",
            "  |                  |        ||            |              |",
            "  |  +--------+  +---+----+   ##   +--------+---------+    |",
            "  |  | E3 Tee-|::| E4 Blk |===++===| E7 Sunken Slave  |    |",
            "  |  |son's   |  | Widow  |   ||   | Pens (Basalt Pit)|    |",
            "  |  +---+----+  +---+----+   ||   +--------+---------+    |",
            "  |      :           |        ||            |              |",
            "  |      :       +---+----+   ||   +--------+---------+    |",
            "  |      :.......| E5 Ale |   ||   | E8 Inner Spires  |    |",
            "  |              | House  |   ||   | & Fighter Guild  |    |",
            "  +--------------+---#----+---++---+------------------+----+",
            "                     :        ||",
            "              (Sewer Culvert) ||  (South Road to Lolth's Egg)",
            "Legend: E1-E5 Ghetto & Taverns | E6-E8 Bazaar, Slave Pens & Spires",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — The Fane of Lolth (Levels 13-14)
    // =========================================================================
    {
      title: "The Fane of Lolth",
      order: 4,
      levelRange: "13-14",
      location: "Temple of Lolth",
      description:
        "Inside a shadowed secondary cavern rises Lolth's Egg—a massive glossy-black stone mound crowned by the tiered, spider-carved Great Fane of Lolth. The heroes must storm or infiltrate the heavily warded pagoda-temple, navigate priestess cloisters and trapped treasury pits, and confront High Priestess Charinida—and Eclavdra's treacherous gambit—before the Abyssal Mirror-Portal binding the Vault to the Demonweb Pits.",
      sections: [
        {
          id: "d3-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Beneath the Shadow of Lolth's Egg",
          text: "Through a natural basalt arch beyond Erelhei-Cinlu lies a hushed, vaulted grotto dominated by a colossal mound of smooth, obsidian-black rock known as Lolth's Egg. Crowning its summit rises the Great Fane—a tiered, pagoda-like temple of polished black stone and silver filigree whose sweeping eaves curve like eight-legged arches. Crimson braziers gutter along the grand balustraded stair, and from the highest spire hums a cold, metallic resonance that makes the hairs on your arms stand on end.",
        },
        {
          id: "d3-ch4-s2",
          kind: "dm-notes",
          title: "Temple Architecture, Planar Wards & Climax Pacing",
          text: "The Great Fane is a three-tiered fortress-temple reserved for high-born drow priestesses and noble devotees.\n\nTemple Defenses & Wards:\n- Anti-Teleportation Field: Standard *Teleport*, *Dimension Door*, and *Etherealness* cannot breach the Fane's outer walls from outside unless the caster holds a High Priestess's spider-key (Arcana DC 18 to detect before wasting a slot).\n- Vertical Design: Wide spider-carved stairs and central levitation shafts connect the Lower Sanctuary, Middle Cloister, and Upper Sanctum. Blocking or contesting the shafts prevents reinforcements from converging all at once.\n- Ritual Timing: Using the *Fane of Lolth Ritual Calendar* (see Handout), the party can strike during the third-bell shift change or the midnight planar attunement when outer patrols thin.\n\nMilestone: Advance the party to level 14 upon defeating High Priestess Charinida (and Eclavdra, if present) and either shattering the Abyssal Mirror-Portal or stepping through to carry the war into the Demonweb Pits.",
        },
        {
          id: "d3-ch4-s3",
          kind: "dm-notes",
          title: "Lower Tier — Lolth's Egg Approach & Outer Sanctuary (Areas T1–T3)",
          text: "Climbing the glossy black mound leads to the public—yet deadly—entry level of the temple:\n- Area T1 (Spider-Balustrade Steps): Sweeping obsidian stairs lined with silver-veined railings. Guarded by 6 elite drow temple guards and 2 phase spiders lurking on the Ethereal Plane. Stealthy climbers can scale the Egg's rear basalt buttresses (Athletics DC 17) to reach a middle-tier vent.\n- Area T2 (Outer Sanctuary & Web-Vaulted Nave): A grand eight-pillared hall dominated by a 25-ft. black-marble spider idol. Shimmering curtains of illusory webbing (Investigation DC 16) conceal murder-holes and 4 junior priestesses ready to cast *Web* and *Silence*. Silver offering bowls hold 1,200 gp in mixed coin and bloodstones.\n- Area T3 (Guard Barracks & Drider Kennels): Flanking chambers housing temple wardens and 3 starved driders bound by silver collars. A taut brass alarm-wire runs behind the altar; plucking it releases the driders into Area T2 within 1 round (Perception DC 16 to spot and sever).",
        },
        {
          id: "d3-ch4-s4",
          kind: "dm-notes",
          title: "Middle Tier — Priestess Quarters, Cells & Treasury Pits (Areas T4–T6)",
          text: "The second level holds the temple's living cloisters, interrogation vaults, and hidden reliquaries:\n- Area T4 (Cloister of the Spider-Acolytes): Lavish black-silk chambers, vestry lockers (black-and-crimson priestess robes grant Advantage on Deception DC 17 checks to bluff past lower guards), and ritual ledgers recording tribute from Houses Despana, Tormtor, and Kilsek.\n- Area T5 (Chamber of Penance & Captive Cells): An iron-barred torture vault watched by a drow inquisitor and 2 giant spiders. Holds two valuable prisoners: a captured surface knight (or svirfneblin elder) and a beaten House Eilservs spy who knows the passphrase ('Arachne's Thread') to bypass the glyph-warded stair to Area T7.\n- Area T6 (Trapped Treasury Pits): Concealed beneath rotating basalt flagstones (Investigation DC 17) protected by poison-needle and *Glyph of Warding* traps (Thieves' Tools or Dispel Magic DC 18). Inside lie 4,500 gp in gems, scrolls of *Greater Restoration* and *True Seeing*, and four enigmatic geometric relics—an iron pyramid, a silver sphere, a bronze star, and a crystal cube—hinting at deeper elemental and planar plots.",
        },
        {
          id: "d3-ch4-s5",
          kind: "dm-notes",
          title: "Upper Sanctum — Charinida's Hall & Abyssal Mirror-Portal (Areas T7–T8)",
          text: "The pagoda's highest spire houses the heart of Lolth's power in the Vault:\n- Area T7 (High Priestess Charinida's Audience Hall): A circular obsidian chamber draped in luminous spider-silk tapestries, centered on a raised eight-legged dais. High Priestess Charinida (CR 14 drow matriarch cleric wearing an *amulet of proof against detection and location* and carrying a *Staff of the Python* or spider-staff) presides alongside 2 elite priestess handmaidens and a yochlol disguised as a pale handmaiden.\n- Area T8 (The Abyssal Mirror-Portal): Behind Charinida's dais stands a 15-ft. arch of twisted black iron framing a liquid-silver mirror laced with glowing web-filaments. This is an active planar gate to Lolth's Demonweb Pits.\n  * Destroying the Portal: Requires shattering its three obsidian anchor-runes (AC 17, 45 HP each, immune to poison/psychic) or succeeding on three DC 19 Arcana/*Dispel Magic* checks across consecutive rounds while fending off Abyssal spiders emerging from the glass.\n  * Crossing the Portal: Stepping through while the gate is active transports the party directly into the Demonweb Pits (ideal segue into Q1).",
        },
        {
          id: "d3-ch4-s6",
          kind: "dm-notes",
          title: "Climax Tactics — Charinida & Eclavdra's Treacherous Gambit",
          text: "Run the finale as a memorable, dynamic high-level encounter:\n- Phase 1 (Charinida's Wrath): Charinida opens from the dais with *Insect Plague* or *Blade Barrier* to split the party, while her yochlol shifts into mist form to flank spellcasters and summon giant spiders. Her handmaidens cast *Hold Person* and *Spirit Guardians* to screen the stairs.\n- Phase 2 (Eclavdra's Gambit): If Eclavdra survived Chapter 3, she springs her trap once Charinida drops below half HP (or immediately after Charinida falls). Emerging from the levitation shaft with 2 Eilservs guards and her Greater Tentacle Rod, Eclavdra attempts to slay the weakened High Priestess and seize the Mirror-Portal for the Elder Elemental Eye—turning the sanctum into a tense three-way melee or forcing the party to stop her before she corrupts the gate.\n\nCampaign Epilogue:\n- Portal Shattered: The shockwave cracks Lolth's Egg, plunging Erelhei-Cinlu into chaotic civil war and breaking the drow threat to the surface realms for a generation.\n- Portal Crossed: With the Fane broken behind them, the heroes step into the shifting webs of the Abyss to confront the Spider Queen herself.",
        },
        {
          id: "d3-ch4-s7",
          kind: "handout",
          title: "Handout: Fane of Lolth Ritual Calendar",
          text: "STOLEN TEMPLE SCHEDULE (MARKED IN SILVER INK):\n- First Bell (Dim-Cycle): Outer Sanctuary cleansed; drider kennels fed and locked.\n- Third Bell (Shift Change): Spider-Balustrade guard rotates; 10-minute gap while the incoming captain reports to the Middle Cloister.\n- Sixth Bell (High Mass): Matrons of Houses Despana and Kilsek attend Area T2; Upper Sanctum lightly guarded.\n- Ninth Bell (Midnight Attunement): High Priestess Charinida opens the Abyssal Mirror-Portal in Area T8 to receive Lolth's decrees. Planar wards peak, and the gate stands wide for one full hour.\n- Margin Note in Pencil: 'Avoid the north flagstone in the Treasury—the needle-glyph resets every dawn.'",
        },
        {
          id: "d3-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — The Fane of Lolth (Lolth's Egg)",
          text: [
            "        N         THE FANE OF LOLTH (3 Tiers)           # = Door/Gate",
            "        ^           (Atop Obsidian Mound)               = = Stairs",
            "                                                        * = Portal",
            "   UPPER SANCTUM (Tier 3)         MIDDLE CLOISTER (Tier 2)",
            "  +----------------------+       +--------------------------+",
            "  |      [T8 Mirror*]    |       | T5 Captive  | T6 Trapped |",
            "  |    (Abyssal Portal)  |       | Cells &     # Treasury   |",
            "  |          ||          |       | Penance     | Pits (4x)  |",
            "  |  +-------##-------+  |       +------#------+-----#------+",
            "  |  | T7 Charinida's |  |       |   T4 Priestess Cloister  |",
            "  |  | Audience Hall  |  |       |   (Robes & Ledgers)  [=] |",
            "  |  | (Dais/Yochlol) |  |       +------------#-------------+",
            "  |  +-------==-------+  |                    ||",
            "  +----------------------+                    || (Up to Tier 3)",
            "",
            "              LOWER SANCTUARY (Tier 1 — Summit of Egg)",
            "        +------------+--------------------+------------+",
            "        | T3 Guard   #  T2 Outer Nave &   # T3 Drider  |",
            "        | Barracks   |  25-ft Spider Idol | Kennels    |",
            "        +------------+---------##---------+------------+",
            "                               ||",
            "                      [T1 Spider-Balustrade]",
            "                      === (To Erelhei-Cinlu)",
            "Legend: T1 Steps | T2 Nave | T3 Guards/Driders | T4-T6 Mid | T7-T8 Boss",
          ].join("\n"),
        },
      ],
    },
  ];
}
