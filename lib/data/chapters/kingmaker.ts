import type { TemplateChapter } from "../../types";

/**
 * Full 6-chapter DM guide structure for Kingmaker (KM).
 * Preserves exact canonical order (1-6), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function kingmakerChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Stolen Land (Levels 1-5)
    // =========================================================================
    {
      title: "Stolen Land",
      order: 1,
      levelRange: "1-5",
      location: "Stolen Lands, Brevoy",
      description:
        "Chartered by the Swordlords of Restov to tame the lawless Greenbelt, the heroes establish a base at Oleg's Trading Post, hexcrawl a perilous frontier of rival mites, Sootscale kobolds, and ancient shrines, and ultimately storm the hilltop stronghold of the ruthless bandit-king known as the Stag Lord.",
      sections: [
        {
          id: "km-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Dusk at Oleg's Trading Post",
          text: "A chill northern wind sweeps down from the Rostland plains, rattling the weathered timber palisade of Oleg's Trading Post. Above the open gate, a lone lantern swings beside a sun-bleached stag's skull nailed to the lintel as a warning. Inside the courtyard, a broad-shouldered merchant hammers splinters back into a broken cartwheel while his wife scans the southern treeline with a white-knuckled grip on a frying pan, waiting for the bandits' monthly tax collectors to ride out of the dusk.",
        },
        {
          id: "km-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Oleg's Trading Post & Hexcrawl Pacing",
          text: "Starting Level: 1. The Swordlords of Restov issue the party a charter to explore the northern Greenbelt, map the wilderness, and eradicate banditry.\n\nOleg's Trading Post (Hub & First Encounter):\n- Oleg & Svetlana Leveton: Pragmatic frontier merchants squeezed by the Stag Lord's raiders. Svetlana lost her wedding ring to bandits (a personal side quest that earns lasting loyalty).\n- Opening Ambush: Within a day of arrival, bandit lieutenant Happs Bydon arrives with three thugs to extort supplies. Letting the PCs set an ambush in the courtyard teaches tactical prep early; capturing a bandit reveals the Thorn River Camp and the Stag Lord's existence.\n- Arriving Allies: After the raid, Restov dispatches Captain Kesten Garess and four guards to garrison the post. Eccentric alchemist Bokken (potions, Fangberry quest) and grizzled Erastil cleric Jhod Kavken (seeking the lost Temple of the Elk) also visit, providing bounty-board leads.\n\nHexcrawl Pacing: Use 12-mile hexes (1 day to traverse plains, 2 days for forest/hills; 1 extra day to fully explore). Roll 1 random encounter check per day and 1 per night (1-in-6 chance). Keep travel brisk by telegraphing landmarks from ridge-lines.\n\nMilestones: Level 2 after securing Oleg's and clearing Thorn River Camp; Level 3 after resolving Old Sycamore / Sootscale Caverns; Level 4 after cleansing the Temple of the Elk and exploring the southern Greenbelt; Level 5 upon defeating the Stag Lord and receiving the barony charter.",
        },
        {
          id: "km-ch1-s3",
          kind: "handout",
          title: "Handout: Charter of the Swordlords of Restov",
          text: "BY ORDER OF THE SWORDLORDS OF RESTOV:\nBe it known that the bearers of this sealed writ are granted full authority to cross the southern frontier into the Greenbelt of the Stolen Lands.\n1. Chart the rivers, hills, and ruined holdings of the region.\n2. Suppress all banditry, extortion, and monstrous predation threatening Brevoy's border.\n3. Deliver the brigand calling himself the Stag Lord to justice—dead or alive.\nFaithful fulfillment of this mandate shall be rewarded with treasury coin and favorable consideration for noble stewardship over the pacified frontier.",
        },
        {
          id: "km-ch1-s4",
          kind: "dm-notes",
          title: "Greenbelt Hexcrawl — Key Wilderness Sites",
          text: "- Thorn River Camp: Hidden along a steep wooded bank, commanded by the twin-hatchet bandit Kressle and six highwaymen. Perched lookouts require Stealth DC 13 to surprise. Sparing Kressle if she surrenders turns her into a potential informant or ally against the Stag Lord.\n- Nettle's Crossing: A ruined toll bridge over the Shrike River haunted by the waterlogged undead spirit of Davik Nettle. He rises from the water demanding the Stag Lord's body be thrown into the river; fighting him is futile until the bandit king falls, though Diplomacy/Religion (DC 14) calms him long enough to cross safely.\n- Fangberry Thicket: Tangled briars swarming with spider swarms; harvesting ripe fangberries for Bokken requires Survival DC 12 or fire/smoke tactics.\n- Tuskgutter's Lair & Tatzlwyrm Ford: Optional bounty-board hunts—a monstrous dire boar in a muddy hollow and a pair of ambush-predator tatzlwyrms nesting by a shallow ford.\n- Temple of the Elk: An overgrown, sunken shrine of Erastil cursed by a corrupted guardian bear (mechanically an owlbear/dire bear with radiant-sensitive affliction). Defeating it breaks the curse, purifying the pool and winning Jhod Kavken's lifelong devotion.\n- Fey Pranksters: In the western woods, the faerie dragon Perlivash and grig Tyg-Titter-Tut play harmless tricks on travelers; befriending them (Performance or Persuasion DC 13) yields accurate scouting reports on bandit patrols.",
        },
        {
          id: "km-ch1-s5",
          kind: "dm-notes",
          title: "Old Sycamore & Sootscale Caverns — Mites vs. Kobolds",
          text: "A bitter subterranean turf war grips the central Greenbelt, sparked when mischievous mites stole the Sootscale Kobolds' sacred silver statue (Old Sharptooth).\n- Old Sycamore (Mite Lair): Beneath the gnarled roots of a colossal dead tree lie cramped earthen tunnels (Medium PCs squeeze in side galleries). Guarded by blue-skinned mites, giant centipedes, and a bloated giant tick pet. Chief Grabbles holds the stolen statue and a captured kobold warrior (Mikmek). Rescuing Mikmek grants immediate advantage on diplomacy with the Sootscale tribe.\n- Sootscale Caverns (Silver Mine): A narrow ravine leads into an abandoned silver mine occupied by the Sootscale Kobolds. Chief Sootscale secretly distrusts his purple-scaled shaman Tartuk, who uses the 'curse' of the missing idol to whip the tribe into suicidal raids.\n- Resolution Options: Returning the statue—or exposing Tartuk's fraud (Insight or Arcana DC 14 reveals the idol is mundane silver, and Tartuk's private chamber holds a journal proving he manipulates tribes to destroy them)—sparks a kobold mutiny against Tartuk. Sparing Chief Sootscale secures a loyal kobold vassal tribe and a valuable silver mine for Chapter 2.",
        },
        {
          id: "km-ch1-s6",
          kind: "dm-notes",
          title: "The Stag Lord's Fort — Infiltration, Lieutenants & Finale",
          text: "Built atop a grassy bluff overlooking the Tuskwater Lake, this decaying stone keep wrapped in a log palisade is the Stag Lord's stronghold.\n- Approaches & Sabotage: Zombies shamble through the fog outside the walls (unaware of living bandits who know the gate pass-phrase, e.g., 'By the bloody bones of St. Gilmorg'). PCs can bluff the watchtower (Deception DC 15), scale the breached western wall (Athletics DC 14), or poison/spike the bandits' liquor barrels to give guards the Poisoned condition.\n- Courtyard & Owlbear Pen (Areas S2–S4): Patrolled by a dozen bandits. Auchs, a dim-witted brute, tends a starved caged owlbear—unlocking the pen (Sleight of Hand DC 14) unleashes chaos across the yard.\n- Lieutenants: Dovan from Nisroch is a sadistic rogue skirmisher who flanks from cover. Akiros Ismort is a guilt-ridden fallen paladin; if spoken to before bloodshed (Persuasion DC 15), he can be convinced to turn against the Stag Lord during the final battle.\n- The Cellar (Area S7): Beneath the main hall sits a locked stone cell holding Nugrah the Decrepit—the Stag Lord's cruel, drunken druid father—whose abuse warped his son into a monster. He offers bitter lore on his son's reliance on drink and his eerie dreams of a green-haired lady.\n- Boss Fight — The Stag Lord (Area S6): Fights from the elevated parapet/hall with a deadly composite longbow, wearing his iconic Stag's Helm (grants enhanced perception/precision). He drinks heavily to dull his pain; if Akiros defects or the owlbear rampages, his forces fracture. Defeating him ends bandit rule in the Greenbelt and earns the Restov Barony Charter.",
        },
        {
          id: "km-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — The Stag Lord's Fort (Hilltop Stockade)",
          text: [
            "        N        THE STAG LORD'S FORT (Tuskwater Bluff)   # = Door/Gate",
            "        ^                                                 = = Stairs",
            "    ~~~~~~~~~~~~~  (Tuskwater Lake — Steep Cliff)  ~~~~~  ~ = Water",
            "    +-------+-------------------+-----------+-------+     ! = Breach",
            "    | NW    |   S5 Main Hall    | S6 Stag   | NE    |",
            "    | Watch |  (Bandit Mess &   # Lord's    | Watch |",
            "    | Tower |   Dovan's Post)   | Quarters  | Tower |",
            "    +---#---+--------#----------+-----=-----+---#---+",
            "    |       |                  (Down to S7 Cellar)  |",
            "    ! Breach|   S2 Courtyard    +-----------+       |",
            "    | (West |  (Bonfire &       | S4 Owlbear|       |",
            "    |  Wall)|   Patrols)        #  Pen &    |       |",
            "    +-------+                   |  Auchs    |       |",
            "    | S3    |                   +-----------+       |",
            "    |Akiros #       S1 Main                         |",
            "    | Post  |      Palisade Gate                    |",
            "    +-------+--------#---#--------------------------+",
            "             (Foggy Slope — Wandering Zombies)",
            "Legend: S1 Gatehouse | S2 Courtyard | S3 Akiros Ismort | S4 Owlbear/Auchs",
            "        S5 Main Hall | S6 Stag Lord | S7 Cellar (Nugrah the Decrepit)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Rivers Run Red (Levels 5-8)
    // =========================================================================
    {
      title: "Rivers Run Red",
      order: 2,
      levelRange: "5-8",
      location: "Stolen Lands Kingdom",
      description:
        "Rewarded with a royal charter to found a new barony, the heroes transform the Stolen Lands into a growing frontier realm while exploring the shadowy Narlmarches and Kamelands—contending with political agitators, the eldritch beacon of Candlemere, the fey Dancing Lady, and an organized troll army led by the cunning King Hargulka.",
      sections: [
        {
          id: "km-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Timber, Banners, and Blood on the Road",
          text: "Fresh pine resin perfumes the morning air as carpenters haul roof beams over your fledgling capital's new keep, and bright heraldic pennants snap above the palisade. Before the council bell finishes tolling noon, a lathered draft horse barrels through the south gate. Its rider—a logging foreman from the Narlmarches—slides from the saddle clutching a ragged shoulder, stammering that towering green-skinned brutes marched out of the fog in disciplined ranks, carrying iron shields and roaring the name of a troll king.",
        },
        {
          id: "km-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Kingdom Founding & Turn Pacing",
          text: "Starting Level: 5. Restov grants the PCs formal sovereignty over the Greenbelt along with seed treasury funds to build their capital (often on the Stag Lord's bluff or Tatzlford).\n\nKingdom Management Cadence:\n- Assign PCs and trusted NPCs (Oleg, Svetlana, Jhod, Kesten, Chief Sootscale) to council offices (Ruler, Councilor, General, Grand Diplomat, High Priest, Magister, Marshal, Royal Enforcer, Spymaster, Treasurer, Warden).\n- Run 1–2 Kingdom Turns (each representing a month of taxes, hex claims, and town buildings) between major expeditions so players feel the realm growing.\n- Domestic Crises: Introduce Grigori, a silver-tongued bard hired by rival River Kingdoms to stir public unrest in the capital's square (counter via Persuasion/Performance DC 16, bribery, or exposing his Pitaxian backing). Also telegraph Brevoy's simmering civil war between Houses Surtova and Orlovsky.\n\nMilestones: Level 6 after founding the barony and resolving two major Narlmarches/Kamelands threats; Level 7 after clearing Candlemere Tower or the Elven Keep; Level 8 upon slaying King Hargulka and breaking the Troll Kingdom.",
        },
        {
          id: "km-ch2-s3",
          kind: "handout",
          title: "Handout: Proclamation of the New Barony",
          text: "HEAR YE, CITIZENS AND SETTLERS OF THE STOLEN LANDS:\nUnder charter recognized by the Swordlords of Restov, these pacified marches are hereby declared a free and sovereign barony.\n- Homesteaders clearing farmland within protected hexes receive three seasons' tax relief.\n- Trade caravans traveling between Oleg's Post and the Tuskwater enjoy armed road-warden escort.\n- URGENT BOUNTY: 500 gold crowns for confirmed intelligence on the lair of the Narlmarches trolls, and 200 crowns for the pelt of the rogue owlbear terrorizing the southern lumber camps.",
        },
        {
          id: "km-ch2-s4",
          kind: "dm-notes",
          title: "Narlmarches & Kamelands Hexcrawl — Key Wild Sites",
          text: "- Sacred Grove (Tiressia & Falchos): A radiant dryad and her satyr consort beg the party to stop a scythe-tree blight threatening their grove. Aiding them wins fey goodwill and subtle warnings about a 'pale queen beyond the veil' manipulating local monsters.\n- Old Beldame's Hut: Deep in the eastern marsh lives a sharp-tongued swamp witch who brews rare potions. Treating her respectfully (avoiding theft or threats) earns herbalist support and lore about Candlemere's cursed lights.\n- Lizardfolk Village (Candlemere Shore): King Vesket's tribe has turned hostile, whispering prayers to a glowing 'ancestor spirit' inside a burial mound. Investigation (Arcana or Insight DC 15) reveals the spirit is actually a manipulative will-o'-wisp feeding on fear; slaying the wisp frees the tribe and turns them into peaceful marsh neighbors.\n- The Owlbear's Den & Bald Hilltop: Track the monstrous owlbear terrorizing loggers to a mossy gorge (a deadly brute ambush). Nearby, the Bald Hilltop features ancient standing stones where Reality thins—seeding periodic First World fey-bleed anomalies that escalate across the campaign.",
        },
        {
          id: "km-ch2-s5",
          kind: "dm-notes",
          title: "Candlemere Tower & The Elven Keep (Dancing Lady)",
          text: "- Candlemere Island & Black Tower: Across misty Candlemere Lake rises a crumbling obsidian tower ringed by jagged standing stones and patrolled by swarms of will-o'-wisps (immune to most magic; rely on magic missile, weapon attacks, and bright light). Ancient carvings inside depict eldritch outer-planar gates (Arcana DC 17) and a forgotten shrine once used by cultists of the Outer Rifts.\n- The Elven Keep (Lair of the Dancing Lady): An ivy-choked ruined fortress in the western Narlmarches haunted by a sinister fey—a Baobhan Sith known as the Dancing Lady—who lures lost travelers with spectral fiddle music and drains their vitality.\n- Encounters & Tactics: Approach through the moonlit courtyard guarded by quicklings or charmed brigands. Inside the collapsed ballroom, the Dancing Lady uses *Otto's Irresistible Dance* / charm effects (Wis save DC 15) and darkness to isolate martial PCs. Cold iron weapons and Protection from Evil and Good shine here. Her hidden vault holds heirloom elven gear and a cryptic fey mirror hinting at a greater manipulator in the First World.",
        },
        {
          id: "km-ch2-s6",
          kind: "dm-notes",
          title: "Hargulka's Troll Lair — Ruined Dwarven Outpost",
          text: "Hidden in the southern hills lies a sunken, moss-draped dwarven fortress repurposed as the seat of King Hargulka's burgeoning Troll Kingdom.\n- Exterior & Gatehouse (Areas T1–T3): Watch-trolls and dire trollhounds guard the broken causeway. A collapsed side aqueduct (Athletics DC 14 or Stealth DC 15) lets clever parties bypass the main kill-zone.\n- Barracks & Kennels (Areas T4–T5): Holds standard trolls, kobold/goblin slaves, and captive settlers from Tatzlford. Freeing the prisoners boosts kingdom Stability.\n- Lieutenants: Kargadd, a petrification-resistant rock troll who ambushes from ceiling ledges (Area T6), and Nagrundi, a ferocious two-headed troll champion guarding the inner hall (Area T7).\n- Boss Fight — King Hargulka (Area T8): A towering, scarred troll warlord clad in scavenged plate and wielding a massive morningstar. Unlike ordinary trolls, Hargulka is unnervingly articulate and wears an enchanted amulet/ring mitigating his vulnerability (or backed by a fire-warding shaman/Tartuk-style advisor). Tactics: Hargulka tries to shatter PC front-liners and drive them into choke points while his regeneration ticks every round—force PCs to coordinate fire and acid damage. Among his spoils lies a delicate silver-etched note from an unknown fey benefactor who urged him to crush the 'upstart human barony.'",
        },
        {
          id: "km-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Hargulka's Troll Lair (Ruined Dwarven Keep)",
          text: [
            "        N       HARGULKA'S TROLL LAIR (Dwarven Ruin)      # = Door/Gate",
            "        ^                                                 = = Stairs",
            "    +-------------------+---------------+                 ~ = Aqueduct",
            "    | T8 Throne Hall    | T7 Inner Hall |                 ! = Trap/Ledge",
            "    |  (King Hargulka   #  (Nagrundi    |",
            "    |   & Hoard Vault)  |   Two-Headed) |",
            "    +-------------------+-------#-------+-------+",
            "                                |               |",
            "    +---------------+   +-------+-------+       |",
            "    | T5 Prisoner   #   | T6 Collapsed  !       |",
            "    |    Cells      |   |  Forge        |  ~~~~~+ (Hidden",
            "    +-------#-------+   |  (Kargadd)    |  ~       Aqueduct)",
            "            |           +-------#-------+  ~",
            "    +-------+-------------------+-------+",
            "    | T4 Troll Barracks &       # T2    |",
            "    |    Trophy Mess            | Guard |",
            "    +---------------------------+ Room  |",
            "                        +-------+---#---+",
            "                        | T1 Broken Gate|  <-- Hill Trail",
            "                        +---------------+",
            "Legend: T1 Gatehouse | T2 Guard Post | T4 Barracks | T5 Captives",
            "        T6 Kargadd | T7 Nagrundi | T8 King Hargulka's Throne",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — The Varnhold Vanishing (Levels 8-10)
    // =========================================================================
    {
      title: "The Varnhold Vanishing",
      order: 3,
      levelRange: "8-10",
      location: "Varnhold",
      description:
        "When the neighboring frontier colony of Varnhold falls utterly silent, the heroes ride east to find an eerie ghost town—meals left warm on tables and every citizen gone without a struggle. Following clues through the Tors of Levenies, parleying with the proud Nomen Centaurs, and crossing the haunted Valley of the Dead leads to the cyclopean vault of Vordakai, an awakened lich hoarding the stolen souls of Varnhold.",
      sections: [
        {
          id: "km-ch3-s1",
          kind: "read-aloud",
          title: "Scene: The Silent Streets of Varnhold",
          text: "No watchman hails you from Varnhold's timber gatehouse. Inside the stockade, clean linen hangs motionless along clotheslines, and a blacksmith's tongs rest beside cold grey coals. Through the open tavern doors, pewter mugs sit half-full beside plates of moldering stew, as if the entire town stood up mid-supper and walked out into the twilight. Only a murder of fat black ravens perches along the blockhouse roof, tilting their heads in unison to watch your horses pass.",
        },
        {
          id: "km-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Mystery Structure & Milestones",
          text: "Starting Level: 8. Months after establishing cordial trade with Maegar Varn—the affable mercenary-turned-baron of eastern Varnhold—envoys from Restov report that Varnhold has missed two consecutive dispatches and trade caravans have vanished.\n\nKey Varnhold Figures (Missing):\n- Maegar Varn: Brave, loyal leader of the Varnling Host and neighbor to the PCs.\n- Willas Gunderson: Varnhold's energetic prospector/merchant who accidentally triggered the catastrophe by excavating a cyclopean jade bracelet.\n- Cephal Lorentus: Varnhold's stern wizard-counselor, whose arcane wards failed against Vordakai's ancient magic.\n- Caspar Morgarion: Local priest of Erastil whose shrine holds key last-day clues.\n\nInvestigation Pacing: Build creeping dread. Emphasize the lack of blood or battle damage in Varnhold—the citizens were magically paralyzed and marched away in silence. Let the PCs piece together the jade bracelet clue before riding east into Nomen Centaur territory.\n\nMilestones: Level 9 after clearing Varnhold's squatters and earning safe passage from the Nomen Centaurs; Level 10 upon destroying Vordakai and liberating the surviving townsfolk.",
        },
        {
          id: "km-ch3-s3",
          kind: "handout",
          title: "Handout: Final Ledger of Varnhold's Stockade",
          text: "Recovered from Maegar Varn's desk beneath a spilled inkwell:\n- '14th of Sarenith: Willas returned from the eastern hills bragging of an ancient one-eyed giant's cairn and a carved jade bracelet he pried from the stone. Cephal warned him to bury it again.'\n- '18th of Sarenith: Half the garrison woke screaming from the same dream—a towering silhouette with a single burning eye staring down from the Tors. The ravens will not leave the rooftops.'\n- '21st of Sarenith: The mist rolled in at dusk. Bells are not ringing. Someone is knocking at the stockade gate—' (The quill trails off in a long jagged blot.)",
        },
        {
          id: "km-ch3-s4",
          kind: "dm-notes",
          title: "Ghost Town Varnhold — Clues & Spriggan Squatters",
          text: "- Town Investigation: Exploring the tavern, mill, and homes (Investigation DC 14) confirms no forced entry, no corpses, and untouched coinboxes—ruling out bandits. Only the town's livestock and people are gone. A faint trail of hundreds of overlapping bootprints leads east toward the Tors of Levenies (Survival DC 15).\n- The Blockhouse (Spriggan Ambush): A band of cruel, size-shifting fey spriggans led by the cunning Agai moved into the empty fort to loot it. They pretend to be terrified human survivors from upper windows (Insight DC 15 spots the ruse) before enlarging to Large size and ambushing the party with sneak attacks and alchemical fire.\n- Willas Gunderson's Cottage & Erastil's Shrine: Searching Willas's room reveals rough rubbings of cyclopean runes matching the 'Nomen Heights' and notes mentioning a centaur tribe guarding the eastern passes. At the shrine, a scratched message beneath the altar names 'the Valley of the Dead.'",
        },
        {
          id: "km-ch3-s5",
          kind: "dm-notes",
          title: "Tors of Levenies, Nomen Centaurs & Valley of the Dead",
          text: "- Crossing the Tors: Steep alpine passes inhabited by wyverns, hill-dwellers, and prowling soul eaters sent by Vordakai to intercept snooping outsiders.\n- Nomen Centaur Camp: Proud, matriarchal plains-runners led by Priestess-Mother Aecora Silverfire and her fiery daughter Xamanthe. They blame Varnhold's settlers for disturbing the ancient taboo of the cyclops ruins. Combat is possible but costly; diplomacy (Persuasion DC 16, or returning a lost centaur heirloom / healing a wounded scout) earns an alliance, guides to the Valley of the Dead, and confirmation that a one-eyed undead tyrant has awakened.\n- Valley of the Dead: A sunken, ash-choked gorge lined with shattered cyclops monoliths and haunted by restless dread zombies. At the canyon's northern cliff stands a colossal stone portal carved like a single unblinking eye—the entrance to Vordakai's Tomb. A hidden watch-raven (Horagnamon, Vordakai's daemonic familiar) spies on the PCs' arrival and alerts its master.",
        },
        {
          id: "km-ch3-s6",
          kind: "dm-notes",
          title: "Vordakai's Tomb — Keyed Dungeon & Cyclops Lich Boss",
          text: "Built to cyclops scale (20-foot ceilings, massive stone doors requiring Athletics DC 16 to force), this two-level necropolis tests resource management and undead counters.\n- Upper Level (Areas V1–V5): Entry Hall with animated cyclops guardians; a trapped Mosaic Corridor featuring pressure-plate scythes and necrotic gas (Perception DC 16, Thieves' Tools DC 16); the Watery Chasm guarded by an undead dread cyclops; and a summoning chamber where Vordakai's Soul Eaters lurk (they lock onto a single named target—warning the party not to shout each other's true names loudly!).\n- Lower Level — Soul-Jar Gallery (Area V6): Shelves of glowing alabaster jars hold the trapped essences of Varnhold's citizens while their comatose bodies lie preserved in alcoves nearby. Shattering jars carelessly kills the captives; liberating them safely requires destroying Vordakai or reversing the central ritual plinth (Arcana DC 17).\n- Boss Fight — Vordakai the Cyclops Lich (Area V7): Perched upon a bone-inlaid throne beside his familiar Horagnamon and two dread zombie cyclopes, Vordakai wields a towering necrotic staff, *Finger of Death*, *Cloudkill*, *Paralyzing Touch*, and a Cyclopean Flash of Insight (auto-succeeding one critical attack or save per day). Note: Vordakai's phylactery is hidden in his reliquary vault (Perception DC 18 behind the throne)—destroying it prevents his reformation and frees Maegar Varn and Varnhold's survivors, who gladly pledge fealty to the PCs' kingdom.",
        },
        {
          id: "km-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Vordakai's Tomb (Cyclopean Necropolis)",
          text: [
            "        N        VORDAKAI'S TOMB (Valley of the Dead)     # = Stone Door",
            "        ^                                                 = = Stairs",
            "    +-------------------+-------------------+             ~ = Underground",
            "    | V7 Inner Sanctum  | V8 Reliquary      |                 Pool/Chasm",
            "    |  (Vordakai Lich & #  (Phylactery &    |             ! = Trap",
            "    |   Horagnamon)     |   Cyclops Hoard)  |",
            "    +---------#---------+-------------------+  (Lower Level)",
            "              |",
            "    +---------+---------+---------------+",
            "    | V6 Soul-Jar Vault # V5 Ritual     |===[Up to Upper Level]",
            "    | (Varnhold Souls & |  Summoning    |",
            "    |  Maegar Varn)     |  (Soul Eaters)|",
            "    +-------------------+---------------+   +---------------+",
            "                                            | V3 Watery     |",
            "    +---------------+   +---------------+   |  Chasm  ~~~~~ |",
            "    | V4 Cyclops    #---# V2 Mosaic     #---# (Dread Zombie)|",
            "    |  Crypts       |   |  Hall  !  !   |   +-------+-------+",
            "    +---------------+   +-------#-------+           =",
            "                                |           (Down to V5)",
            "                        +-------+-------+",
            "                        | V1 Eye Portal |  <-- Valley of the Dead",
            "                        +---------------+",
            "Legend: V1 Entry | V2 Traps | V3 Chasm | V4 Crypts | V5 Soul Eaters",
            "        V6 Captives | V7 Vordakai Boss | V8 Phylactery Vault",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Blood for Blood (Levels 10-12)
    // =========================================================================
    {
      title: "Blood for Blood",
      order: 4,
      levelRange: "10-12",
      location: "Tiger Lords Territory",
      description:
        "Betrayal strikes from the west as neighboring Baron Hannis Drelev bends the knee to Pitax and unleashes the Tiger Lords barbarian horde against the heroes' borderlands. Navigating the treacherous bogs of Hooktongue Slough, liberating Fort Drelev from Pitaxian occupation, and breaching the ancient barrow of Armag's Tomb tests the party's military and tactical resolve before the Twice-Born Warlord claims the bloodthirsty blade Ovinrbaane.",
      sections: [
        {
          id: "km-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Smoke on the Western Marches",
          text: "Columns of greasy black smoke smudge the sunset beyond the western hills. In your throne room, a breathless border scout unrolls a scorched cloak striped in tiger-pelt ochre, laying a notched Kellid war-arrow beside it. Worse still is the wax-sealed note thrust into her saddlebag by a runaway squire from Fort Drelev: Baron Hannis Drelev's watchtowers stood down to let the raiders pass—and Pitaxian banners now hang above his keep.",
        },
        {
          id: "km-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Frontier War & Key Factions",
          text: "Starting Level: 10. King Castruccio Irovetti of Pitax has coerced weak-willed Baron Hannis Drelev into a vassal pact, using Fort Drelev as a staging ground while simultaneously funding the Tiger Lords barbarians under their mythic warlord, Armag the Twice-Born.\n\nKey NPCs & Alliances:\n- Baron Hannis Drelev: Vain, cowardly noble ruled by fear of Pitax and his ambitious wife, Lady Quintessa Maray.\n- Imeckus Stroon: Drelev's calculating court wizard and Quintessa's brother; the true brains holding Fort Drelev together.\n- Terrion & Kisandra Numesti: Loyal Drelev bannermen whose family was taken hostage to force compliance; Kisandra slips out to beg the PCs for aid and can guide them through secret town alleys.\n- Armag the Twice-Born: A fanatical Kellid warrior convinced he is the reincarnated hero of old, manipulated by the Sisters of the Sepulcher (hags/cultists of Gyronna).\n\nKingdom Pacing: Run mass-combat skirmishes or kingdom defense checks as Tiger Lord raids strike western farms, pressuring the PCs to neutralize Fort Drelev first and then hunt Armag's main camp.\n\nMilestones: Level 11 after liberating Fort Drelev and clearing Hooktongue Slough; Level 12 upon defeating Armag inside Armag's Tomb and claiming Ovinrbaane.",
        },
        {
          id: "km-ch4-s3",
          kind: "handout",
          title: "Handout: Smuggled Plea from Terrion Numesti",
          text: "To the Rulers of the Eastern Barony—\nDo not trust any envoy bearing Drelev's seal. Baron Hannis sold his honor to King Irovetti of Pitax the moment the Tiger Lords crossed the Glenebon. Pitaxian mercenaries patrol our walls, my daughters are locked in the keep's tower as leverage, and a hill-giant mercenary company camps in the marsh outside town. Meet my cousin Kisandra at the Velvet Corner's back cellar at midnight. Strike the keep before Armag's horde marches east, or both our lands will burn.\n— T. Numesti",
        },
        {
          id: "km-ch4-s4",
          kind: "dm-notes",
          title: "Hooktongue Slough & Glenebon Uplands Hexcrawl",
          text: "- Hooktongue Slough: A sprawling, mist-choked swamp separating the PCs' realm from Fort Drelev. Travel is halved unless using riverboats or marsh guides (Survival DC 15).\n- Boggard Kingdom: A bloated boggard priest-king rules a stilted bog-fortress, exacting tolls from smugglers; PCs can crush them or bribe them for safe river passage.\n- Lair of Ilthuliak (Optional Deadly Threat): Rumors speak of an ancient black dragon nesting in the deepest drowned sinkhole of the Slough—foreshadow her presence as an apex hazard or late-chapter side quest.\n- Tiger Lord War-Camps: Moving north into the Glenebon Uplands, PCs encounter barbarian outriders, dire tigers, and burned watch-fires leading toward the hidden barrow valley where Armag seeks his legendary tomb.",
        },
        {
          id: "km-ch4-s5",
          kind: "dm-notes",
          title: "Fort Drelev — Infiltration & Liberation",
          text: "A walled river-town perched on the edge of Lake Hooktongue, currently under Pitaxian curfew.\n- Approach: Direct daylight assault draws hill-giant mercenaries and crossbow volleys from the palisade. Meeting Kisandra Numesti unlocks a midnight infiltration via the smuggler's dock or the Velvet Corner tavern.\n- Town Objectives: Freeing Terrion Numesti's hostages in the garrison lockup turns local Drelev guards against their Pitaxian overseers. Neutralizing the hill-giant camp (by combat, bribery, or poisoning their ale casks) prevents them from reinforcing the keep.\n- Baron's Keep (Keyed Climax): Fight past Pitaxian veteran guards and magical wards into the upper hall. Baron Hannis Drelev surrenders pathetically once cornered, blaming everyone else; Lady Quintessa tries to flee with the treasury; Imeckus Stroon fights fiercely using *Wall of Force*, *Fireball*, and invisibility. Liberating Fort Drelev uncovers dispatches proving King Irovetti's grander war plans and lets the PCs annex or appoint a loyal steward over the western barony.",
        },
        {
          id: "km-ch4-s6",
          kind: "dm-notes",
          title: "Armag's Tomb — Sisters of the Sepulcher & The Twice-Born",
          text: "Hidden in a rugged Glenebon canyon, the original Armag's burial mound has been unearthed by the Tiger Lords and hijacked by the sinister Sisters of the Sepulcher.\n- Outer Camp (Area A1): Guarded by Tiger Lord berserkers and the skeptical shaman Zorek. Defeating Armag's champion in a ritual duel (or stealthing past the ravine) lets the party breach the tomb doors without fighting the entire tribe.\n- Upper Tomb & Traps (Areas A2–A4): Narrow stone galleries lined with Kellid weapon-racks, swinging blade pendulums (Perception DC 17, Dex save DC 16), and undead barbarian guardians bound to test intruders' mettle.\n- Hall of the Sisters (Area A5): Three wicked Gyronna cultists/hag-spellcasters (led by Zorek's rival, the Black Sister) who have been whispering visions to Armag on behalf of Nyrissa/Pitax. They use *Bestow Curse*, *Hold Person*, and illusory terrain to bleed the party before the boss.\n- Inner Burial Chamber (Area A6 — Boss Fight): Armag the Twice-Born stands beside the open sarcophagus, gripping the intelligent, chaotic greatsword *Ovinrbaane* (Enemy of All Enemies). In combat, Armag rages relentlessly with reckless heavy strikes and cleave attacks while the ancient spirit of Gwart (a spectral barbarian guardian) tests whether the challengers are worthy. Defeating Armag breaks the Tiger Lords' war-effort; PCs can earn the surviving tribe's grudging respect (and future military aid against Pitax) by honoring Kellid customs and sealing or claiming *Ovinrbaane*.",
        },
        {
          id: "km-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Armag's Tomb (Glenebon Burial Barrow)",
          text: [
            "        N        ARMAG'S TOMB (Glenebon Uplands)          # = Heavy Door",
            "        ^                                                 = = Stairs",
            "    +-----------------------+                             ! = Blade Trap",
            "    | A6 Burial Sanctum     |                             * = Sarcophagus",
            "    |  (Armag Twice-Born,   |",
            "    |   Ovinrbaane & Gwart) |",
            "    +-----------#-----------+",
            "                |",
            "    +-----------+-----------+---------------+",
            "    | A5 Shrine of the      # A4 Collapsed  |",
            "    |    Sisters of the     |  Trophy Vault |",
            "    |    Sepulcher          |  (Undead)     |",
            "    +-----------#-----------+---------------+",
            "                |",
            "    +-----------+-----------+",
            "    | A3 Pendulum Gallery   |  !  !  !",
            "    +-----------#-----------+",
            "                |",
            "    +-----------+-----------+-----------+",
            "    | A2 Hall of Tested     # A1 Barrow | <-- Tiger Lord Camp",
            "    |    Warriors (Golems)  |  Entrance |     (Shaman Zorek)",
            "    +-----------------------+-----------+",
            "Legend: A1 Entry | A2 Guardians | A3 Blade Traps | A4 Trophy Vault",
            "        A5 Sisters of the Sepulcher | A6 Armag Boss & Ovinrbaane",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — War of the River Kings (Levels 12-15)
    // =========================================================================
    {
      title: "War of the River Kings",
      order: 5,
      levelRange: "12-15",
      location: "River Kingdoms",
      description:
        "Tensions with neighboring Pitax boil over at the glittering Rushlight Tournament, where King Castruccio Irovetti masks treachery behind wine and pageantry. Surviving border armies and propaganda, delving into the drowned mystery of Whiterose Abbey to uncover Nyrissa's hand behind the throne, and igniting a revolution inside Pitax culminates in a grand assault on Irovetti's Palace to seize the legendary sword Briar.",
      sections: [
        {
          id: "km-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Pavilions of the Rushlight Fields",
          text: "Silk banners in scarlet and gold ripple above the river meadow as brass fanfares greet your delegation at the Rushlight Tournament. Beneath a gilded canopy, King Castruccio Irovetti lounges beside a table piled with spiced pheasant and crystal decanters, his smile wide and predatory. When he rises to toast your kingdom's 'fragile prosperity,' the applause of his courtiers rings just a half-beat too sharp, and armored Pitaxian wardens subtly shift to block the pavilion exits.",
        },
        {
          id: "km-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Cold War to Open Conquest & Milestones",
          text: "Starting Level: 12. With Fort Drelev and the Tiger Lords defeated, Pitax's narcissistic tyrant King Castruccio Irovetti invites the PCs to the traditional Rushlight Tournament to size them up, humiliate them publicly, and trigger a pretext for war.\n\nKey NPCs & Factions:\n- King Castruccio Irovetti: Charismatic, cruel bard-monarch who found the sentient fey blade *Briar* and made a secret pact with Nyrissa to crush the PCs' realm.\n- Avinash Jurrg: Brutal, scarred Pitaxian general commanding border armies and monstrous mercenaries.\n- Gasperre Liacenza & Lady Annamede Belavarah: Disaffected Pitaxian nobles and Academy of Grand Arts leaders who despise Irovetti's tyranny and can be recruited as fifth-column allies.\n- Evindra: A grieving nereid (Nyrissa's cousin) imprisoned beneath Whiterose Abbey who holds the critical lore tying all five chapters together.\n\nPacing: Act I is social intrigue and tournament contests; Act II is border defense and the Whiterose Abbey dungeon; Act III is urban rebellion and storming Irovetti's Palace.\n\nMilestones: Level 13 after the Rushlight Tournament and surviving Irovetti's opening border offensive; Level 14 after liberating Evindra at Whiterose Abbey; Level 15 upon defeating King Irovetti and claiming *Briar*.",
        },
        {
          id: "km-ch5-s3",
          kind: "handout",
          title: "Handout: Gilded Summons to the Rushlight Tournament",
          text: "FROM THE COURT OF HIS MAGNIFICENCE, KING CASTRUCCIO IROVETTI OF PITAX:\nIn celebration of the River Freedoms and neighborly concord, the sovereigns of the Stolen Lands are cordially summoned to the Rushlight Fields.\nFeatured Contests of Noble Mettle:\n- The Grand Joust & Midnight Brawl (Martial Prowess)\n- The River-Arrow Archery Match (Keen Eye)\n- The Boasting Contest (Wit & Oratory)\n- The Rushlight Feast & Drinking Bout (Iron Constitution)\nBy ancient custom, steel remains sheathed outside the lists—yet let every ruler prove whether they truly deserve a crown.",
        },
        {
          id: "km-ch5-s4",
          kind: "dm-notes",
          title: "The Rushlight Tournament — Contests & Treachery",
          text: "Run the tournament as a lively 3-day festival mixing skill challenges, roleplay, and covert espionage.\n- The Four Contests: Archery (ranged attacks vs. escalating AC 14/17/20), Jousting/Brawl (Athletics/attack rolls against Pitax's Champion), Boasting (Performance/Deception DC 16–18 against Irovetti's court bards), and Drinking (Con saves DC 14–18). Winning events boosts kingdom Fame and humiliates Irovetti.\n- Sabotage & Allies: Perception/Investigation (DC 16) catches Pitaxian agents drugging mounts or rigging targets. Between bouts, PCs can secretly meet disgruntled Pitax merchants, thieves' guild brokers, and Academy bards to lay groundwork for a future uprising.\n- The Turning Point: On the final night, assassins strike the PCs' tent while Irovetti's herald delivers an outrageous annexation demand. Immediately afterward, Pitaxian propaganda bards and mercenary armies cross the Little Sellen River, launching the War of the River Kings.",
        },
        {
          id: "km-ch5-s5",
          kind: "dm-notes",
          title: "Border War & The Drowned Vaults of Whiterose Abbey",
          text: "- Mass-Combat Front: Irovetti deploys hill giants, river barges, and brigand regiments under General Avinash Jurrg. Resolve border clashes via kingdom army turns paired with surgical PC strike missions (destroying siege barges, assassinating enemy war-mages, or breaking the siege of a border fort).\n- Whiterose Abbey: Rumors from captured Pitaxian officers point to a ruined, half-sunken abbey on Lake Silverstep where Irovetti periodically sends arcane tributes. The flooded cloisters are guarded by undead wardens, ghostly monks, and water-bound fey.\n- Rescuing Evindra: In the submerged reliquary beneath the abbey's rose window, the PCs find Evindra, a nereid bound in a magical cage by Irovetti at Nyrissa's behest. Freeing her (Dispel Magic DC 17 or shattering the binding runes) reveals the campaign's grand secret: Nyrissa, a cursed nymph queen of the First World, orchestrated the Stag Lord, Hargulka, Vordakai, Armag, and Irovetti to harvest a thousand fallen kingdoms—and the only weapon that can pierce her immortality is *Briar*, currently locked in Irovetti's palace vault.",
        },
        {
          id: "km-ch5-s6",
          kind: "dm-notes",
          title: "Pitax Uprising & Assault on King Irovetti's Palace",
          text: "- Taking the City: Crossing into Pitax, the party can spark a popular revolt by rallying the Academy of Grand Arts, exposing Irovetti's treasonous fey pact in the Grand Square, and bribing or outmaneuvering the River Guilds—reducing palace reinforcements dramatically.\n- Palace of King Irovetti (Keyed Dungeon): A decadent marble fortress choked with gilded traps and loyalist fanatics.\n  * Courtyard & Portico (Areas P1–P2): Guarded by Pitax Royal Guard veterans and animated marble statues.\n  * Gallery of Mirrors & Traps (Area P3): Illusion-cloaked glyphs and poison dart traps (Perception DC 17, Dex save DC 17).\n  * Harem & Spymaster's Wing (Area P4): Holds Irovetti's succubus/fey advisor and secret ledgers detailing Nyrissa's coming 'Bloom.'\n  * Secret Vault (Area P5): Behind a magically warded portrait (Investigation DC 18) sits the living, thorny longsword *Briar*—once part of Nyrissa's own soul.\n- Boss Fight — King Irovetti (Area P6 Throne Room): Fights beside his Champion of Pitax and royal spellcasters, using bardic inspiration, *Dominate Person*, *Greater Invisibility*, and his enchanted rod/sword. When defeated, Irovetti laughs bitterly as he dies, warning that 'the Green Queen's garden is already blooming over your capital.'",
        },
        {
          id: "km-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Palace of King Irovetti (Pitax)",
          text: [
            "        N        PALACE OF KING IROVETTI (Pitax)          # = Door/Gate",
            "        ^                                                 = = Stairs",
            "    +-------------------+-------------------+             ! = Glyph Trap",
            "    | P5 Hidden Vault   # P6 Royal Throne   |             * = Secret Door",
            "    |   (Sword Briar)   *  Room (Irovetti   |",
            "    |   [Warded]        |   & Champion)     |",
            "    +-------------------+---------#---------+-------+",
            "                                  |                 |",
            "    +-------------------+---------+---------+       |",
            "    | P4 Advisor's Wing # P3 Gallery of     #  P7   |",
            "    |  (Succubus &      |  Mirrors  !  !    | Grand |",
            "    |   Nyrissa Notes)  |  (Illusion Traps) | Stair |",
            "    +-------------------+---------#---------+---=---+",
            "                                  |",
            "    +-------------------+---------+---------+",
            "    | P2 Guard Barracks # P1 Grand Portico  |",
            "    |  (Pitax Veterans) |  (Animated Statues|",
            "    +-------------------+---------#---------+",
            "                        (Marble Courtyard & Pitax Square)",
            "Legend: P1 Portico | P2 Barracks | P3 Mirror Gallery | P4 Advisor Wing",
            "        P5 Secret Vault (Briar) | P6 Throne Room | P7 Upper Balcony",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — Sound of a Thousand Screams (Levels 15-20)
    // =========================================================================
    {
      title: "Sound of a Thousand Screams",
      order: 6,
      levelRange: "15-20",
      location: "First World",
      description:
        "Nyrissa unleashes the Bloom—ripping open the veil between the Stolen Lands and her primeval First World domain of Thousandbreaths to claim the heroes' realm as the thousandth grain of sand in her cursed chalice. Battling through surreal fey wilds and the reality-shifting halls of the House at the Edge of Time, the party confronts Nyrissa with the sword Briar—and faces the whimsical wrath of the Eldest Lantern King himself.",
      sections: [
        {
          id: "km-ch6-s1",
          kind: "read-aloud",
          title: "Scene: The Bloom Splits the Sky",
          text: "No trumpet sounds the final war—only a sound like tearing silk across the heavens. Emerald auroras coil over your capital's towers as colossal, luminescent vines erupt straight through the cobblestones, cracking stone walls and blanketing the square in choking golden pollen. Out of the shimmering mist stride antlered hunters and impossible fey beasts, while a chorus of a thousand ghostly voices cries out in unison from the horizon—the echoes of every kingdom that fell before yours.",
        },
        {
          id: "km-ch6-s2",
          kind: "dm-notes",
          title: "Chapter Overview, The Bloom & Planar Rules",
          text: "Starting Level: 15. With Pitax fallen, Nyrissa abandons subtlety and triggers the Bloom—merging her First World realm of Thousandbreaths directly onto the Stolen Lands to collapse the PCs' kingdom into her chalice, *The Apology*.\n\nOpening Defense: Run a desperate multi-wave battle in the capital streets against First World spawn, wild hunt scouts, and a colossal fey beast (such as a Horned Hunter vanguard) while council NPCs evacuate citizens. Evindra or the Magister identifies the planar breach near the Bald Hilltop / capital tear, through which the party must cross into Thousandbreaths.\n\nFirst World Environmental Rules:\n- Morphic Terrain: Distances shift capriciously; navigating requires Survival or Arcana (DC 18) or following symbolic landmarks.\n- Wild Magic Surges: High-level conjuration/teleportation spells occasionally sprout harmless flowers or trigger minor fey ripples.\n- Stakes & Milestones: Level 16 after defending the capital and crossing into Thousandbreaths; Level 17–18 upon mastering the wilds and breaching the House at the Edge of Time; Level 19–20 for the showdown with Nyrissa and the optional true finale against the Lantern King.",
        },
        {
          id: "km-ch6-s3",
          kind: "handout",
          title: "Handout: Prophecy of the Briar and the Apology",
          text: "Translated from First World sylvan verse by Evindra of Whiterose:\n'When the Eldest punished Nyrissa's pride, they tore the love from her chest and forged it into a living thorn—Briar, the blade that remembers what she cannot.\nInto her hands they pressed the Apology, a goblet that demands a thousand shattered realms reduced to grains of sand.\nNine hundred ninety-nine kingdoms lie silent within its glass. Only the thousandth remains.\nBring Briar to the House where time folds upon itself: strike the Green Queen down to shatter the cup, or offer her back her stolen heart to turn the curse against the Laughing One who wrote it.'",
        },
        {
          id: "km-ch6-s4",
          kind: "dm-notes",
          title: "Thousandbreaths — Primeval First World Encounters",
          text: "Stepping through the planar rift deposits the party into Thousandbreaths, a twilight forest of mile-high blossoms, weeping amber trees, and razor-edged briars.\n- The Knurly Witch's Hut: An ancient fey hag who trades cryptic truths for memories or rare trophies; negotiating with her (Persuasion DC 18) reveals the secret of the House at the Edge of Time's dual-mist lanterns.\n- The Jabberwock's Glade: A terrifying apex predator of the First World stalks a shattered bridge of petrified vines. Fighting it head-on is a brutal CR 18+ test (fire-eye beam, burbling confusion aura, vorpal-weakness); clever parties can lure it away or use *Briar* and radiant/vorpal steel.\n- The Wriggling Man & Ilora Nuski: Twisted fey servitors—a swarm-bodied mage and a ghostly betrayer—guard the threshold gates, holding the symbolic keys needed to part the silver mist wall surrounding Nyrissa's palace.",
        },
        {
          id: "km-ch6-s5",
          kind: "dm-notes",
          title: "The House at the Edge of Time — Shifting Mega-Dungeon",
          text: "Nyrissa's baroque fey mansion exists simultaneously in two overlapping planar states—**Clear** (opulent, sunlit) and **Mist-Shrouded** (decayed, haunted). Stepping through specific silver mirrors or lighting enchanted Ghost-Lanterns shifts the party between states, opening sealed doors and altering hazards.\n- Grand Foyer & Conservatory (Areas H1–H2): Patrolled by Wild Hunt Monarchs, ghostly palace guards, and lethal thorny vine traps (Perception DC 18). Several beloved kingdom advisors/companions have been pulled into the House; rescuing them grants heroic boons before the climax.\n- Gallery of Fallen Kingdoms (Area H3): Displays 999 glass spheres containing miniature echoes of ruined realms—including subtle nods to ancient Golarion empires. Studying them (History/Arcana DC 18) grants advantage on saves against Nyrissa's despair auras.\n- Library of Stolen Memories (Area H4): Guarded by a swarm of quicklings and a dweomercat/fey librarian; holds the three symbolic keys (Crown, Thorn, and Mirror) required to unseal the spiral stair up to Nyrissa's inner sanctum.",
        },
        {
          id: "km-ch6-s6",
          kind: "dm-notes",
          title: "Nyrissa's Sanctum, Briar & The Lantern King Finale",
          text: "- Heart of the House (Area H5 — Nyrissa's Sanctum): A breathtaking glass-domed garden suspended over an endless starlit void, where the crystal chalice *The Apology* floats above a throne of living thorns.\n- Boss Fight — Nyrissa (CR 17–19 Fey Queen): Commands high-level enchantment/conjuration spells (*Feeblemind*, *Sunburst*, *Power Word Stun*), Blinding Beauty aura (Con save DC 19), legendary resistances, and lair actions that lash rooms with restraining briars and summon fey champions. Normally, Nyrissa regenerates from First World energy unless struck by *Briar* (which bypasses her defenses and halts regeneration).\n- The Choice of Briar (Two Endings):\n  1. **Destruction**: Slay Nyrissa with *Briar* and shatter *The Apology*, collapsing the Bloom and saving the Stolen Lands permanently.\n  2. **Redemption & True Finale**: If the party uncovers her tragedy and freely offers *Briar* back to her (Persuasion DC 20, or auto-succeed if they showed mercy to Evindra and learned the full prophecy), her capacity for love floods back. Enraged that his cruel game has been spoiled, **The Lantern King** (Eldest of the First World, CR 19–20) manifests in blazing golden light alongside his Horned Hunter avatar for a mythic final battle—with Nyrissa fighting at the heroes' side to break the curse forever.\n- Epilogue: The Bloom recedes, leaving the Stolen Lands blessed with lush harvests as the heroes' kingdom enters a golden age of legend.",
        },
        {
          id: "km-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — House at the Edge of Time (First World)",
          text: [
            "        N      HOUSE AT THE EDGE OF TIME (First World)    # = Door",
            "        ^                                                 = = Spiral Stair",
            "    +-----------------------+                             * = Mist Mirror",
            "    | H5 Nyrissa's Sanctum  |  (Glass Dome Over Void)     ! = Briar Trap",
            "    |  (Nyrissa, Apology &  |",
            "    |   Lantern King Rift)  |",
            "    +-----------=-----------+  (Requires 3 Keys)",
            "                |",
            "    +-----------+-----------+---------------+",
            "    | H3 Gallery of 999     # H4 Library of |",
            "    |  Fallen Kingdoms   *  |  Memories  *  |",
            "    +-----------#-----------+-------#-------+",
            "                |                   |",
            "    +-----------+-------+   +-------+-------+",
            "    | H2 Conservatory   |   | H6 Captive    |",
            "    |  of Thorns  !  !  #---#  Allies Wing  |",
            "    +-----------#-------+   +---------------+",
            "                |",
            "    +-----------+-----------+",
            "    | H1 Grand Foyer     *  |  <-- Thousandbreaths Mist Wall",
            "    |  (Wild Hunt Guards)   |",
            "    +-----------------------+",
            "Legend: H1 Foyer | H2 Conservatory | H3 Gallery | H4 Library",
            "        H5 Nyrissa Sanctum | H6 Allies | * = Clear/Mist Phase Shift",
          ].join("\n"),
        },
      ],
    },
  ];
}
