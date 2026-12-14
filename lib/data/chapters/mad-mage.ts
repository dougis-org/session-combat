import type { TemplateChapter } from "../../types";

/**
 * Full 13-chapter DM guide structure for Waterdeep: Dungeon of the Mad Mage (WDMM).
 * Preserves exact canonical order (1-13), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * Covers all 23 Undermountain levels plus Skullport and Stardock across the 13 arcs.
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function wdmmChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Dungeon Level (Levels 5-6)
    // =========================================================================
    {
      title: "Dungeon Level",
      order: 1,
      levelRange: "5-6",
      location: "Undermountain Level 1",
      description:
        "Descending the Yawning Portal's forty-foot entry well plunges the party into Halaster Blackcloak's upper halls. Heroes navigate classic stone corridors plagued by the Undertakers bandit gang, Xanathar Guild watchposts, manticore lairs, and the eerie Hall of Mirrors while learning the harsh magical laws of Undermountain.",
      sections: [
        {
          id: "wdmm-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Down the Yawning Portal Well",
          text: "Durnan's iron winch groans as the bucket drops out of the warm tavern lamplight into cool, echoing darkness. Forty feet down, your boots touch a sandy circular floor littered with rusted shield rims and half-burned torches. Beyond a stone archway carved with weeping masks, damp masonry stretches into absolute silence—until a distant giggle drifts down the hall.",
        },
        {
          id: "wdmm-ch1-s2",
          kind: "dm-notes",
          title: "Undermountain Rules — Magic Restrictions, Gates & Elder Runes",
          text: "Introduce Undermountain's core rules right at Level 1:\n- Alterations to Magic: No spell other than Wish can enter or leave Undermountain via teleportation or planar travel (Teleport, Plane Shift, Word of Recall, Banishment, Gate, etc. fail to cross the dungeon boundary). Spells that reshape permanent dungeon stonework (Passwall, Stone Shape, Move Earth, Disintegrate on walls) cannot create permanent exits to the surface; Halaster's wards mend breached walls within minutes. Summoned creatures cannot be dismissed back to their home planes early, and extradimensional spaces (Rope Trick, Magnificent Mansion) work normally inside.\n- Gates & Level Locks: Arch, Mirror, and Standing Gates link distant levels instantly once their activation trigger is met (e.g., tapping with an iron key or speaking a command word). If a party's average level is below a gate's minimum, Jhesiyra Kestellharp (a living spell trapped in Undermountain) telepathically warns them and seals the gate until they are strong enough.\n- Elder Runes: Opening any gate manifests a glowing Elder Rune (drawn randomly from the 9-rune deck, e.g., Anarath, Halaster, Korombos, Laeral, Nchasme, Savras, Ullathar). The first creature through triggers a bane (heavy necrotic/force damage, madness, or wealth-stripping, DC 17–20) or rare boon. Halaster resets triggered runes every 24 hours.\n- Starting Hooks (Level 5): Durnan charges 1 gp down and 1 gp back up. Optional patrons at the tavern include Volo (researching Halaster), Obaya Uday (buying magic items), and Lady Esvele Rosznar (searching for her missing brother Kressando).",
        },
        {
          id: "wdmm-ch1-s3",
          kind: "dm-notes",
          title: "Entry Hall, Undertakers Territory & Hall of Mirrors (Areas 1–21)",
          text: "- Area 1 (Entry Well): 40-ft shaft beneath the Yawning Portal. Sand floor hides old bones and chalk trail marks left by doomed delves.\n- Areas 2–8 (Northern Halls & Undertakers): The Undertakers are a gang of bandits and doppelganger/vampire-cosplaying thugs led by Harria Valashtar and Uktarl Krannoc. They wear fake fangs and theatrical cloaks to extort 'blood tolls' from rookies. A sharp Insight check (DC 13) exposes the ruse; a show of real force sends them bargaining or fleeing.\n- Area 10 (Hall of Many Pillars) & Area 11 (Goblin/Kenku Scavengers): Crumbling colonnades where Undermountain goblins and kenku pick over fallen adventurers and spring crossfire ambushes.\n- Area 21 (Hall of Mirrors): Long gallery lined with floor-to-ceiling mirrors and shelves of Halaster's whimsical masks. One mirror conceals a secret door (Investigation DC 15); smashing mirrors alerts nearby Xanathar patrols or releases a trapped spectator/invisible stalker.",
        },
        {
          id: "wdmm-ch1-s4",
          kind: "dm-notes",
          title: "Xanathar Outposts, Manticore Den & Descent (Areas 22–41)",
          text: "- Areas 25–28 (Xanathar Watchposts): Bugbear brutes, goblin archers, and intellect-devourer hosts hold fortified choke points guarding the eastern approaches to Level 2. Interrogating a prisoner reveals the guild is feuding with the Undertakers and funneling contraband down toward Skullport.\n- Area 33 (Manticore Den): Two hungry manticores roost in a collapsed chamber near the western ruins; they can be bribed with fresh meat (Persuasion DC 14) or fought from cover against their tail-spike volleys.\n- Areas 37–41 (Old Crypts, Mimic Vault & Descent): Watch for a treasure mimic and gray ooze lurking in a false vault, a hoarding nothic skulking in rubble, and a flameskull sentry illuminating the grand stone stairs down to Level 2 (Arcane Chambers). Milestone: Advance to level 6 upon reaching Level 2.",
        },
        {
          id: "wdmm-ch1-s5",
          kind: "handout",
          title: "Handout: Durnan's Chalkboard Warnings",
          text: "1. One gold down, one gold up. Pull the rope three times when you want the bucket.\n2. Never trust a glowing archway—Halaster's gates bite first and ask questions never.\n3. Teleport spells won't haul you back to my barroom; if you run out of torches, you walk.\n4. The 'vampires' on the first floor bleed red like anyone else, but the eye-tyrant's bugbears down east are the real thing.",
        },
        {
          id: "wdmm-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Dungeon Level (Undermountain Level 1)",
          text: [
            "        N           DUNGEON LEVEL (LEVEL 1)             # = Door",
            "        ^                                               = = Stairs",
            "  +-----------+     +-------------+     +-----------+   * = Gate",
            "  | Undertaker|     | Hall of     |     | Xanathar  |   O = Well",
            "  | Barracks  #-----# Many Pillars#-----# Watchpost |",
            "  | (Areas2-8)|     |  (Area 10)  |     |(Areas25-28)",
            "  +-----#-----+     +------#------+     +-----#-----+",
            "        |                  |                  |",
            "  +-----+-----+     +------+------+     +-----+-----+",
            "  | Manticore |     |  Entry Well |     |  False    |",
            "  |    Den    |     |   (Area 1)  |     |  Vault    |",
            "  | (Area 33) |     |      O      |     | (Mimic)   |",
            "  +-----#-----+     +------#------+     +-----#-----+",
            "        |                  |                  |",
            "  +-----+-----+     +------+------+     +-----+-----+",
            "  |  Hall of  #-----#  Old Crypts #-----# Flameskull|",
            "  |  Mirrors  |     |  & Nothic   |     | Stair === |",
            "  | (Area 21) |     | (Areas37-39)|     | -> Level 2|",
            "  +-----------+     +------*------+     +-----------+",
            "  O: Yawning Portal Shaft (40 ft)   *: Mirror Gate (locked)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Arcane Chambers (Levels 6-7)
    // =========================================================================
    {
      title: "Arcane Chambers",
      order: 2,
      levelRange: "6-7",
      location: "Undermountain Level 2",
      description:
        "Once the bustling workshops of Halaster's apprentices, the Arcane Chambers now host the noisy Goblin Bazaar of Yek the Tall, rival Xanathar and Zhentarim outposts, rogue constructs, and the electrified laboratory of the mad flameskull Trenzia.",
      sections: [
        {
          id: "wdmm-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Lanterns of the Goblin Bazaar",
          text: "The stairs open onto scorched mosaic hallways smelling of ozone, tallow, and roasting cave-mushroom. Ahead, a vaulted market hall clatters with barter: dozens of goblins hawk rusted blades, cracked potion vials, and dwarven trinkets beneath swaying oil lamps, while a strangely rigid, nine-foot-tall human merchant in a tarnished circlet bellows prices from a wooden podium.",
        },
        {
          id: "wdmm-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Factions & Key NPCs",
          text: "Level 2 is a classic faction-play dungeon level with multiple safe-ish negotiation hubs:\n- Goblin Bazaar (Rustbone Tribe): Run by Yek the Tall—actually a clever goblin wearing a Circlet of Human Perfection (making him appear as a handsome human) who buys and sells dungeon salvage. Neutral unless robbed; can sell mundane gear, rations, and rumors about Level 3.\n- Xanathar Guild Outpost: Commanded by Shunn Shurreth, a drow lieutenant cursed by a Lolth priestess with eight red spider-eyes and venomous fangs. He guards the southern trade approach to Sargauth Level with bugbears and intellect devourers.\n- Zhentarim / House Auvryndar Spy: Rizzeryl, a suave drow mage accompanied by wererat mercenaries, publicly claims Zhentarim affiliation while secretly scouting for House Auvryndar on Level 3. He hires parties to sabotage Shunn Shurreth.\n- Fine Fellows of Daggerford: A rival adventuring band (including Nadia the Unbent and Kalabash, who is afflicted by a madness/intellect threat) exploring the western halls—great for social friction or rescue hooks.",
        },
        {
          id: "wdmm-ch2-s3",
          kind: "dm-notes",
          title: "Goblin Bazaar, Rizzeryl's Den & Construct Labs (Areas 1–16)",
          text: "- Areas 1–3 (Goblin Bazaar): 20+ goblins and bugbear bouncers maintain strict market peace. Investigation (DC 15) notices Yek's circlet glinting abnormally; stealing it breaks his disguise and collapses his authority.\n- Area 7 (Rizzeryl's Camp): Fortified chamber with three wererat guards. Rizzeryl offers 50 gp per Xanathar officer eliminated and shares a rough sketch of the stair to Level 3.\n- Areas 10–13 (Abandoned Workshops & Golem Ward): Dusty apprentice studios patrolled by a stone golem enforcing absolute silence and Maddgoth-built nimblewrights walking fixed security loops. Speaking loudly or breaking glassware triggers the golem.\n- Area 15 (Cistern & Specimen Jars): Flooded alcove hiding gray ooze crawlers dripping from corroded copper pipes and cracked specimen jars holding loose intellect devourers.",
        },
        {
          id: "wdmm-ch2-s4",
          kind: "dm-notes",
          title: "Trenzia's Electrified Lab, Shunn's Post & Descent (Areas 17–26)",
          text: "- Area 18 (Trenzia's Laboratory): Trenzia, a mad apprentice who turned herself into a lightning-charged flameskull, conducts necromantic experiments alongside a flesh golem. Copper-plated floor tiles conduct electricity (Dex save DC 14, 3d6 lightning when she blasts the plates); destroying the copper grounding rods (AC 14, 15 HP) disables the hazard.\n- Areas 21–23 (Xanathar Checkpoints & Shunn Shurreth): Shunn fights from elevated cover using Faerie Fire and poisoned bolts while bugbears and cranium rat swarms lock down the corridor. Defeating him breaks Xanathar's grip on Level 2.\n- Areas 24–26 (Shield Guardian Vault & Descent): Halaster's shield guardian stands sentinel before an amulet-locked chamber; nearby stairs descend into the damp, river-cut tunnels of Level 3 (Sargauth Level). Milestone: Advance to level 7.",
        },
        {
          id: "wdmm-ch2-s5",
          kind: "handout",
          title: "Handout: Yek's Market Broadsheet",
          text: "WELCOME TO YEK'S BAZAAR — FAIR COIN, NO BLOOD!\n- Torches (bundle of 10): 2 gp | Rations (5 days): 5 gp | Healing Draught: 75 gp.\n- Bounty: 40 gp for the skull of the lightning-head witch in the east labs.\n- Warning: Do NOT cross the spider-eyed drow in the south halls without iron and fire.",
        },
        {
          id: "wdmm-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Arcane Chambers (Undermountain Level 2)",
          text: [
            "        N           ARCANE CHAMBERS (LEVEL 2)           # = Door",
            "        ^                                               = = Stairs",
            "  +-----------+     +-------------+     +-----------+   ~ = Cistern",
            "  | Stairs Up |     |   Goblin    |     | Apprentice|",
            "  | === Lvl 1 #-----#   Bazaar    #-----# Workshops |",
            "  +-----+-----+     | (Yek, A1-3) |     | (Golem)   |",
            "        |           +------#------+     +-----#-----+",
            "  +-----+-----+            |                  |",
            "  | Rizzeryl's|     +------+------+     +-----+-----+",
            "  |  Hideout  #-----#   Flooded   #-----# Trenzia's |",
            "  | (Area 7)  |     | Cistern ~~~ |     |  Lab (A18)|",
            "  +-----+-----+     +------#------+     +-----+-----+",
            "        |                  |                  |",
            "  +-----+-----+     +------+------+     +-----+-----+",
            "  |  Shield   |     |  Xanathar   #-----#   Stairs  |",
            "  | Guardian  #-----# Outpost     |     |  === Down |",
            "  |  Vault    |     | (Shunn, A22)|     | -> Level 3|",
            "  +-----------+     +-------------+     +-----------+",
            "  A1-3: Neutral Market   A18: Copper-plate Lightning Hazard",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Sargauth Level (Levels 7-8)
    // =========================================================================
    {
      title: "Sargauth Level",
      order: 3,
      levelRange: "7-8",
      location: "Undermountain Level 3",
      description:
        "Cut through by the dark River Sargauth and the ancient ruins of Stromkuhldur, Level 3 is a raging war zone between House Auvryndar's drow invaders and the disciplined goblinoids of the Legion of Azrok, with river tunnels leading straight to Skullport.",
      sections: [
        {
          id: "wdmm-ch3-s1",
          kind: "read-aloud",
          title: "Scene: The Ruined Bridges of Stromkuhldur",
          text: "The roar of rushing water greets you long before the cavern opens. Far below a broken stone span, the black River Sargauth surges through jagged pillars of drowned dwarven masonry. On the northern shore, violet faerie-fire flickers across spider-silk banners; on the southern cliffs, iron braziers burn behind a timber palisade manned by disciplined hobgoblin sentries.",
        },
        {
          id: "wdmm-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Two-Front War & Key NPCs",
          text: "Level 3 lets the party pick a side—or play both against each other:\n- House Auvryndar (North Bank): Led by T'rissa Auvryndar, a fanatical drow priestess of Lolth. She uses giant spiders, quaggoth slaves, and drow elite warriors to capture prisoners for spider-egg incubation and push south across the river.\n- Legion of Azrok (South Bank — Azrok's Hold): A lawful, surprisingly honorable hobgoblin army commanded by Warlord Azrok and his sharp-witted wife Lurkana. Secret: Azrok is blind and relies on a stolen Dagger of Blindsight (currently in Xanathar hands in Skullport or stolen by a spy). Restoring the dagger wins the Legion's lasting alliance and safe passage.\n- Xanathar Outpost & Flumphs: A mind flayer arcanist and intellect devourers covertly infiltrate Azrok's ranks, while terrified flumph scouts beg the party for protection in the side caverns.",
        },
        {
          id: "wdmm-ch3-s3",
          kind: "dm-notes",
          title: "Drow Enclave, Spider Caverns & River Bridges (Areas 1–16)",
          text: "- Areas 1–5 (Drow Checkpoints): House Auvryndar guards hold the ruined bridges and arrow-slit towers north of the Sargauth. Drow mages cast Darkness and Cloudkill to pin intruders on the narrow spans.\n- Areas 8–12 (T'rissa's Temple & Egg Chambers): Web-draped shrines where T'rissa keeps captured adventurers (a great rescue hook for Kressando Rosznar or a party ally). Burning the webs creates thick smoke (heavily obscured for 2 rounds) and alerts the quaggoth pens.\n- River Sargauth Hazard: Swift, freezing current (Athletics DC 15 to swim; failing sweeps a creature 60 ft downstream toward Skullport's docks or submerged debris).",
        },
        {
          id: "wdmm-ch3-s4",
          kind: "dm-notes",
          title: "Azrok's Hold, Drowned Enclave & Path to Skullport (Areas 17–24)",
          text: "- Areas 17–21 (Azrok's Hold): Fortified dwarven hall with a goblin market, barracks, and Azrok's audience chamber. Lurkana quietly approaches trustworthy heroes to recover Azrok's Dagger of Blindsight before his lieutenants realize he is blind and mutiny.\n- Area 22 (The Drowned Enclave & Wraith): Flooded Netherese ruins haunted by a wraith and lurking grell hunters descending from vertical ceiling shafts.\n- Exit Routes: Taking a river barge or following the western riverside towpath leads directly into Skullport (Chapter 4). Alternatively, deep stairs south of Azrok's Hold descend toward the Twisted Caverns (Level 4). Milestone: Advance to level 8 upon breaking the standoff or reaching Skullport.",
        },
        {
          id: "wdmm-ch3-s5",
          kind: "handout",
          title: "Handout: Lurkana's Sealed Parley Note",
          text: "To the surface-walkers: My husband Azrok holds the southern hall against the spider-worshipers, yet a shadow creeps inside our own camp. A prized blade—silver-hilted, etched with an unblinking eye—was stolen from his belt three nights past. Return it quietly, and the Legion's gates and river barges are yours to command.",
        },
        {
          id: "wdmm-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Sargauth Level (Undermountain Level 3)",
          text: [
            "        N           SARGAUTH LEVEL (LEVEL 3)            # = Door",
            "        ^                                               = = Stairs",
            "  +-----------+     +-------------+     +-----------+   ~ = River",
            "  | Stairs Up |     |  T'rissa's  |     | Quaggoth  |   : = Bridge",
            "  | === Lvl 2 #-----# Drow Temple #-----#  Warren   |",
            "  +-----+-----+     | (Auvryndar) |     +-----+-----+",
            "        |           +------#------+           |",
            "  ~~~~~~+~~~~~~~~~~~~~~~~~~:~~~~~~~~~~~~~~~~~~+~~~~~~",
            "  ~~~~  R I V E R   S A R G A U T H  (to Skullport) ~",
            "  ~~~~~~+~~~~~~~~~~~~~~~~~~:~~~~~~~~~~~~~~~~~~+~~~~~~",
            "        |                  |                  |",
            "  +-----+-----+     +------+------+     +-----+-----+",
            "  |  Towpath  |     |   Azrok's   |     |  Drowned  |",
            "  | to        #-----#    Hold     #-----#  Enclave  |",
            "  | Skullport |     | (Hobgoblins)|     |  (Wraith) |",
            "  +-----------+     +------#------+     +-----#-----+",
            "                           |                  |",
            "                    +------+------+     +-----+-----+",
            "                    | Flumph Cave |     | Stairs ===|",
            "                    | & Illithid  |     | -> Lvl 4  |",
            "                    +-------------+     +-----------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Skullport (Levels 8-9)
    // =========================================================================
    {
      title: "Skullport",
      order: 4,
      levelRange: "8-9",
      location: "Skullport",
      description:
        "Hanging inside a colossal subterranean sea-cavern, the lawless pirate haven of Skullport languishes under the Xanathar Guild's iron curfew. Heroes navigate the Port of Shadow's three tiers, confront wererat gangs and slavers, awaken the mad Thirteen Skulls, and brave the adjacent Twisted Caverns of Illuun the aboleth.",
      sections: [
        {
          id: "wdmm-ch4-s1",
          kind: "read-aloud",
          title: "Scene: The Port of Shadow",
          text: "Your barge glides beneath a jagged stone arch into a cavern so vast its ceiling vanishes in smoky gloom. Three rickety tiers of timber-and-stone buildings cling to the cavern walls above black harbor water, linked by swaying rope bridges. Floating lazily between lantern-lit docks, a charred human skull drifts past, muttering half-remembered trade laws before vanishing into the mist.",
        },
        {
          id: "wdmm-ch4-s2",
          kind: "dm-notes",
          title: "Skullport Overview, Xanathar Occupation & Key NPCs",
          text: "Skullport is a three-tier underground town (Lower, Middle, and Upper Trade Lanes) currently choked by Xanathar Guild enforcers:\n- Sundeth (Half-Ogre Warlord): Xanathar's brutal garrison commander on Skull Island, backed by bugbears, gaze-warded sentries, and a captive wyvern.\n- The Thirteen Skulls: Ancient, mad flameskull-like rulers of Skullport who once enforced neutral trade. Restoring their sanity (via Greater Restoration or a Harper ritual at the Poisoned Quill) breaks Xanathar's stranglehold and turns Skullport into a permanent safe haven.\n- Tasselgryn Velldarn (Harper Agent): Runs a covert teleportation/smuggling safehouse; pays well for intelligence on Xanathar's fortress.\n- Felrax & The Underworld: Wererat skulks, kenku fences, neogi slavers, and rival Zhentarim/Sorlyn fanatics clash in the alleys after curfew.",
        },
        {
          id: "wdmm-ch4-s3",
          kind: "dm-notes",
          title: "Three Tiers of Skullport & Skull Island Fortress",
          text: "- Lower Trade Lane (Docks & Black Tankard): Wet planks, smuggler skiffs, and the Black Tankard tavern (run by a nervous tiefling). Great place to hire guides, buy black-market poison, or get jumped by wererat extortionists.\n- Middle & Upper Trade Lanes (Poisoned Quill & Flesh Market): Home to Tasselgryn's bookshop, kenku fencing dens, and neogi slaver pens. A cranium rat broker trades secrets about deeper Undermountain gates for magic items or favors.\n- Skull Island Fortress: Connected by a guarded drawbridge over the Sargauth harbor. Sundeth patrols the courtyard with Xanathar thugs and a chained wyvern; infiltrating at night via the sea-caves (Stealth DC 15) bypasses the ballistae on the gatehouse.\n- Hoisting Locks: Massive sea-locks lead out to the Sword Coast—currently sealed by Xanathar agents.",
        },
        {
          id: "wdmm-ch4-s4",
          kind: "dm-notes",
          title: "Side Delve — Level 4: Twisted Caverns (Illuun the Aboleth)",
          text: "Leaving Skullport deeper into Undermountain passes through Level 4 (Twisted Caverns), a damp fungal cavern network on the road to Wyllowwood:\n- Kuo-Toa Shrine: Driven mad by psychic whispers, a kuo-toa archpriest and monitors worship a monstrous 'Lover in the Dark' in a subterranean grotto.\n- Illuun the Aboleth: Lurks in the deepest flooded pool. Tactics: Illuun opens with Enslave (Wis DC 14) on low-Wisdom frontliners and uses Phantasmal Force / lair currents to drag heroes underwater. Breaking its mucus-slime thrall requires Lesser Restoration or killing the aboleth.\n- Drow Scouts & Exit: House Auvryndar scouts clash with the kuo-toa along the southern tunnels leading down to Level 5 (Wyllowwood). Milestone: Advance to level 9.",
        },
        {
          id: "wdmm-ch4-s5",
          kind: "handout",
          title: "Handout: Skullport Smuggler's Ledger",
          text: "Xanathar Garrison — Skull Island: 12 bugbears, 1 half-ogre captain (Sundeth), 1 wing-clipped wyvern on the tower roof.\nHarbor Curfew: Two bells past dusk. Skulls ignore bloodshed unless the Island's magic is broken.\nNote: Avoid the south river-tunnels past the mushroom grotto—fish-folk chant to something huge beneath the black water.",
        },
        {
          id: "wdmm-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Skullport Harbor & Twisted Caverns Approach",
          text: [
            "        N           SKULLPORT (PORT OF SHADOW)          # = Gate",
            "        ^                                               : = Bridge",
            "  +-----------+     +-------------+     +-----------+   ~ = Water",
            "  |  Upper    |     |  Poisoned   |     |  Flesh    |   = = Stairs",
            "  |  Trade    #-----#   Quill     #-----#  Market   |",
            "  |  Lane     |     |  (Harpers)  |     | (Neogi)   |",
            "  +-----#-----+     +------#------+     +-----#-----+",
            "        |                  |                  |",
            "  +-----+-----+     +------+------+     +-----+-----+",
            "  |  Black    #-----# Lower Docks #-----#  Wererat  |",
            "  | Tankard   |     |  & Barges   |     |   Nest    |",
            "  +-----------+     +------:------+     +-----------+",
            "  ~~~~~~~~~~~~~~~~~~~~~~~~~:~~~~~~~~~~~~~~~~~~~~~~~~~",
            "  ~~~ Sea Locks ~~~ +------+------+ ~~~ River to ~~~~",
            "  ~~~ (Sealed)  ~~~ | Skull Island| ~~~ Twisted  ~~~~",
            "  ~~~~~~~~~~~~~~~~~ |  (Sundeth)  | ~~~ Caverns  ~~~~",
            "  ~~~~~~~~~~~~~~~~~ +-------------+ ~~~ (Illuun) ~~~~",
            "  Upper/Mid/Lower Tiers stacked along cliff; Skull Island center",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Wyllowwood (Levels 9-10)
    // =========================================================================
    {
      title: "Wyllowwood",
      order: 5,
      levelRange: "9-10",
      location: "Undermountain Level 5",
      description:
        "Beneath miles of solid rock stretches an impossible sunlit forest created by Halaster and ruled by the stern moon-elf archdruid Wyllow. Heroes must obey her strict woodland laws, navigate a colony of goblin werebats, and decide the fate of Tearulai—a young green dragon transformed by a sentient emerald sword lodged in its skull.",
      sections: [
        {
          id: "wdmm-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Sunlight Beneath the Stone",
          text: "Stepping out of the dripping tunnel, you blink against warm golden light filtering through towering oak and pine canopies. A crisp breeze carries the scent of damp moss and wildflowers across a sparkling woodland river. Far above the treetops, a painted sky of glowing clouds hides the cavern roof—and carved into a mossy standing stone beside the trail are three stark warnings in Common and Elvish.",
        },
        {
          id: "wdmm-ch5-s2",
          kind: "dm-notes",
          title: "Wyllow's Laws, Weather & Key NPCs",
          text: "Wyllowwood operates as a living wilderness dungeon governed by Wyllow's mood:\n- Wyllow (Moon Elf Archdruid): Ancient, fiercely territorial, and emotionally brittle after centuries of solitude. If the party obeys her three laws (no open fires, no felling trees, no slaying beasts without cause), she allows passage and may even offer a quest. If they break her laws, she shifts the forest's weather from spring sunshine to freezing winter storms and unleashes wood woads, awakened trees, and her own CR 12+ druid magic.\n- Tearulai (Young Green Dragon): Impaled in the skull by an emerald sentient longsword that overwrote his evil draconic nature with noble, poetic curiosity. Removing the sword frees a priceless magic weapon—but immediately restores Tearulai's ruthless chromatic personality!\n- Mobar & the Cloakers/Werebats: Goblin werebats roosting in the northern caves who worship Wyllow and spy on intruders.",
        },
        {
          id: "wdmm-ch5-s3",
          kind: "dm-notes",
          title: "Forest Trails, Werebat Caves & Ruined Village (Areas 1–12)",
          text: "- Area 1 (River of the Depths & Standing Stone): Entry point featuring Wyllow's carved laws. Wood woad wardens silently shadow newcomers from the treeline (Perception DC 16 to spot).\n- Areas 4–6 (Werebat Nursery & Caves): Northern cliff caves inhabited by goblin werebats led by Mobar. They are terrified of Wyllow's wrath and can be persuaded (DC 14) to reveal safe paths around the rotting carrion-crawler groves.\n- Area 9 (Ruined Village & Compost Sink): Overgrown cottages haunted by wraiths among the roots and an otyugh wallowing in Wyllow's compost pit. Searching the ruins yields clues about an adventuring company Wyllow once befriended—and later executed after they betrayed her trust.",
        },
        {
          id: "wdmm-ch5-s4",
          kind: "dm-notes",
          title: "Wyllow's Tower, Tearulai's Roost & Descent (Areas 13–19)",
          text: "- Area 14 (Wyllow's Tower): A stone spire grown over with living ivy and guarded by awakened trees and wood woads. Wyllow receives respectful guests on the upper terrace; she asks them to drive out Malarite/cult trespassers or report on drow incursions from Level 4.\n- Area 17 (Dragon's Platform): Tearulai lounges atop a mossy stone ruin, reciting poetry and playing riddles with visitors. If combat erupts (either after sword removal or hostility), he uses the tree canopy for total cover and strafes with Poison Breath.\n- Area 19 (Exit Cavern): Southern passage guarded by a flameskull beacon and thick brambles leading down into the dwarven vaults of Level 6 (Lost Level). Milestone: Advance to level 10.",
        },
        {
          id: "wdmm-ch5-s5",
          kind: "handout",
          title: "Handout: The Standing Stone of Wyllowwood",
          text: "WALK IN PEACE, MORTAL, AND OBEY THE THREE LAWS OF THE WOOD:\nI. Kindle no flame beneath my boughs.\nII. Strike no living tree with axe or spell.\nIII. Spill no beast's blood save in true self-defense.\nBreak my covenant, and the forest itself shall claim your bones. — Wyllow",
        },
        {
          id: "wdmm-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Wyllowwood (Undermountain Level 5)",
          text: [
            "        N            WYLLOWWOOD (LEVEL 5)               ~ = River",
            "        ^                                               T = Forest",
            "  +-----------+     +-------------+     +-----------+   = = Stairs",
            "  | Stairs Up |     |  Werebat    |     |  Carrion  |   * = Gate",
            "  | === Lvl 4 #-----#   Caves     |     |  Crawler  |",
            "  +-----+-----+     |  (Mobar)    |     |   Grove   |",
            "        |           +------+------+     +-----+-----+",
            "  ~~~~~~+~~~~~~~~~~~~~~~~~~+~~~~~~~~~~~~~~~~~~+~~~~~~",
            "  ~~~ River of the Depths ~~~  T T T T T T  ~~~~~~~~~",
            "  ~~~~~~+~~~~~~~~~~~~~~~~~~+~~~~~~~~~~~~~~~~~~+~~~~~~",
            "        |                  |                  |",
            "  +-----+-----+     +------+------+     +-----+-----+",
            "  |  Ruined   |     |  Wyllow's   |     | Tearulai's|",
            "  |  Village  #-----#    Tower    #-----#   Roost   |",
            "  | (Wraiths) |     | (Archdruid) |     | (Dragon)  |",
            "  +-----+-----+     +------+------+     +-----+-----+",
            "        |                  |                  |",
            "        +------------T T---+---T T------------+",
            "                           |",
            "                    +------+------+  T = Awakened Trees /",
            "                    | Exit === L6 |      Wood Woad Patrols",
            "                    +-------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — Lost Level (Levels 10-11)
    // =========================================================================
    {
      title: "Lost Level",
      order: 6,
      levelRange: "10-11",
      location: "Undermountain Level 6",
      description:
        "The forgotten dwarven halls of Clan Melairkyn lie buried beneath dust and silence. Plundering Clan Ironeye duergar, ancient dwarven traps, flameskull sentinels, and the sacred Heart of the Mountain inside the Temple of Dumathoin await bold explorers.",
      sections: [
        {
          id: "wdmm-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Halls of Fallen Melairkyn",
          text: "Carved dwarven reliefs of pickaxes, mithral veins, and faceted gemstones line a cavernous hall whose ceiling disappears into darkness. Heavy stone dust blankets the floor—broken only by fresh hobnailed bootprints and the drag marks of iron sledges. Somewhere ahead, the rhythmic clink of mining hammers echoes against an ancient, resonant hum.",
        },
        {
          id: "wdmm-ch6-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Dwarven Lore & Factions",
          text: "Level 6 is a classic old-school trap-and-crypt dungeon crawl:\n- Clan Ironeye (Duergar Raiders): Led by Skella Ironeye, a band of gray dwarves excavating the Melairkyn tombs for mithral and the legendary Heart of the Mountain. They use Enlarge and Invisibility to set brutal corridor ambushes.\n- Guardians of Dumathoin: Flameskulls, stone golems, wraiths, and dwarven construct traps still defend the sealed crypts and the central Temple of Dumathoin.\n- Heart of the Mountain: A massive gemstone altar inside the Temple that grants a powerful blessing (or unleashes a devastating curse if pried loose violently). Heroes who honor Dumathoin's rites earn a permanent boon or secret gate activation.",
        },
        {
          id: "wdmm-ch6-s3",
          kind: "dm-notes",
          title: "Duergar Camps, Tombs & Stasis Vaults (Areas 1–24)",
          text: "- Areas 1–9 (Northern Galleries & Duergar Outpost): Skella Ironeye's camp sits near collapsed mine shafts. Parties can parley (Persuasion DC 15, offering to clear undead from the tombs in exchange for safe passage) or break their camp.\n- Areas 12–18 (Melairkyn Tombs & False Crypts): Dozens of sealed stone sarcophagi. Half contain treasure and ancient dwarven weapons; the rest trigger poison-dart traps (Perception DC 16, Con save DC 15), wraith guardians, or gray ooze floods from breached ceilings.\n- Area 21 (Broken Stasis Vault): Cracked arcane canisters spill intellect devourers and reactive nimblewrights guarding a pre-Netheril spell cache.",
        },
        {
          id: "wdmm-ch6-s4",
          kind: "dm-notes",
          title: "Temple of Dumathoin, King Melair's Crypt & Descent (Areas 25–42)",
          text: "- Area 28 (Temple of Dumathoin): Pillared basilica defended by four flameskulls and a stone golem archive warden. Inspecting the faceted gemstone altar (Religion DC 15) reveals the dwarven rite of silence; performing it safely opens the hidden treasury without waking the stone golem.\n- Area 35 (King Melair's Tomb): Ancient royal vault sealed behind a rune-warded slab (Investigation DC 17 to bypass the crushing-ceiling counterweight trap). Houses royal regalia and lore linking Undermountain's oldest foundations to Halaster's arrival.\n- Area 42 (Descent to Level 7): A spiral shaft drops into the dizzying, perspective-warping cavern of Maddgoth's Castle. Milestone: Advance to level 11.",
        },
        {
          id: "wdmm-ch6-s5",
          kind: "handout",
          title: "Handout: Melairkyn Stone Tablet",
          text: "Here sleeps the Delve of Melairkyn, blessed by Dumathoin, Keeper of Secrets Under the Mountain. Speak no boast within the Silent Vault, nor lift hammer against the Heart of Stone, lest the dead kings rise in fire and the ceiling fall upon the greedy.",
        },
        {
          id: "wdmm-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — The Lost Level (Undermountain Level 6)",
          text: [
            "        N            THE LOST LEVEL (LEVEL 6)           # = Door",
            "        ^                                               = = Stairs",
            "  +-----------+     +-------------+     +-----------+   * = Gate",
            "  | Stairs Up |     |  Duergar    |     |  Stasis   |",
            "  | === Lvl 5 #-----#  Outpost    #-----#  Vault    |",
            "  +-----+-----+     | (Ironeye)   |     |(Devourers)|",
            "        |           +------#------+     +-----+-----+",
            "  +-----+-----+            |                  |",
            "  | Melairkyn |     +------+------+     +-----+-----+",
            "  |  Tombs    #-----#  Temple of  #-----#  Archive  |",
            "  | (Wraiths) |     |  Dumathoin  |     |  (Stone   |",
            "  +-----+-----+     | (Flameskull)|     |   Golem)  |",
            "        |           +------#------+     +-----+-----+",
            "        |                  |                  |",
            "  +-----+-----+     +------+------+     +-----+-----+",
            "  |  King     #-----#   Hidden    #-----#  Stairs   |",
            "  | Melair's  |     |  Treasury   |     | === Down  |",
            "  |  Crypt    |     |   (Traps)   |     | -> Lvl 7  |",
            "  +-----------+     +------*------+     +-----------+",
            "  Temple Center: Perform Silent Rite (DC 15) to avoid Golem",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — Maddgoth's Castle (Levels 11-12)
    // =========================================================================
    {
      title: "Maddgoth's Castle",
      order: 7,
      levelRange: "11-12",
      location: "Undermountain Level 7",
      description:
        "A colossal cavern houses a bizarre, magically shrunken stone castle perched above a subterranean gorge. Amnesiac stone giants wander the outer galleries, a sarcastic faerie dragon named Otto offers treacherous help, and the castle's homunculus servants and nimblewrights guard the deadly sanctum of the serial-killer archmage Maddgoth.",
      sections: [
        {
          id: "wdmm-ch7-s1",
          kind: "read-aloud",
          title: "Scene: The Miniature Fortress",
          text: "Your cavern trail opens onto a dizzying ledge overlooking a misty abyss. Floating impossibly across the chasm stands a complete medieval castle—towers, crenellations, and iron drawbridge—yet the entire fortress is no larger than a merchant's carriage! A shimmering violet aura wraps the stone battlements, and a tiny, iridescent dragon flutters near your shoulder, chuckling softly.",
        },
        {
          id: "wdmm-ch7-s2",
          kind: "dm-notes",
          title: "Shrinking Magic, Amnesiac Giants & Key NPCs",
          text: "Level 7 plays with scale, paranoia, and murder-house suspense:\n- Shrinking Aura: Any creature crossing the invisible boundary onto Maddgoth's Castle shrinks to Tiny size (relative to the cavern), making the castle feel normal-sized inside. Equipment shrinks proportionally; leaving the castle restores normal size.\n- Otto the Faerie Dragon: Lives near the castle and loves chaotic pranks. He genuinely wants Maddgoth's tyrannical homunculus butler (and Maddgoth himself, if present) ousted, and will reveal secret balconies and trap triggers in exchange for shiny trinkets or a good laugh.\n- Amnesiac Stone Giants: A family of stone giants in the outer caverns suffers from Halaster's memory-wiping curse. They wander confusedly, sculpting half-remembered faces into the cavern walls. Treating them kindly (Persuasion DC 14) earns peaceful passage and colossal muscle if needed.\n- Maddgoth's Legacy: Maddgoth is a wizard-slaying serial killer who lures spellcasters here to harvest their spellbooks. Run him either as an absentee threat (leaving his homunculus, nimblewrights, shield guardian, and mimics) or have him return mid-explore for a dramatic Tier 3 boss fight!",
        },
        {
          id: "wdmm-ch7-s3",
          kind: "dm-notes",
          title: "Outer Caverns, Stone Cathedral & Castle Gate (Areas 1–14)",
          text: "- Areas 1–6 (Silt Pits & Giant Galleries): Outer tunnels occupied by the stone giants and roaming nothics. Giant-sized rubble offers cover and overlooks the castle chasm.\n- Area 10 (Castle Courtyard & Gray Slime Moat): Crossing the bridge shrinks the party. Four nimblewrights form a whirling-rapier honor guard at the portcullis while gray ooze crawlers fill the inner moat.\n- Areas 11–14 (Great Hall & Dining Room): Vaulted miniature halls patrolled by three flameskulls in the rafters. The banquet table is actually a pair of mimics waiting for hungry explorers to sit down.",
        },
        {
          id: "wdmm-ch7-s4",
          kind: "dm-notes",
          title: "Torturer's Lab, Maddgoth's Sanctum & Descent (Areas 15–28)",
          text: "- Area 18 (Maddgoth's Workshop & Torture Lab): Cluttered with wizard skulls, empty spellbook bindings, and a roaming carrion crawler and nothics. Contains a Helm of Maddgoth (grants immunity to all damage inside the castle—a huge tactical prize if the party claims it before facing Maddgoth or his constructs!).\n- Area 23 (Inner Sanctum & Throne Room): Protected by a shield guardian and Maddgoth's arcane glyphs (Investigation DC 17 to spot). If Maddgoth returns here, he fights dirty with Greater Invisibility, Counterspell, and Cone of Cold, relying on his constructs to block melee.\n- Area 28 (Cavern Exit): A damp tunnel beneath the chasm descends into the stinking marshes of Level 8 (Slitherswamp). Milestone: Advance to level 12.",
        },
        {
          id: "wdmm-ch7-s5",
          kind: "handout",
          title: "Handout: Otto's Whispered Tips",
          text: "Listen up, big folk! Don't eat the roast in the dining hall—the chairs bite back. The metal dancers at the gate hate thunder, and if you find an ugly horned helm in the upstairs study, put it on fast: whoever wears Maddgoth's crown can't be scratched inside his walls!",
        },
        {
          id: "wdmm-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — Maddgoth's Castle (Undermountain Level 7)",
          text: [
            "        N          MADDGOTH'S CASTLE (LEVEL 7)          # = Gate",
            "        ^                                               : = Bridge",
            "  +-----------+     +-------------+     +-----------+   ~ = Moat",
            "  | Stairs Up |     |   Stone     |     |  Otto's   |   = = Stairs",
            "  | === Lvl 6 #-----#   Giant     #-----#  Perch    |",
            "  +-----+-----+     |  Galleries  |     +-----+-----+",
            "        |           +------+------+           |",
            "        |                  : (Shrink Field)   |",
            "  ~~~~~~+~~~~~~~~~~~~~~~~~~:~~~~~~~~~~~~~~~~~~+~~~~~~",
            "  ~~~ +--------------------+--------------------+ ~~~",
            "  ~~~ | Courtyard (Nimble) # Great Hall (Mimics)| ~~~",
            "  ~~~ +---------#----------+----------#---------+ ~~~",
            "  ~~~ | Torture Lab (Helm) # Inner Sanctum (Boss) ~~~",
            "  ~~~ +--------------------+--------------------+ ~~~",
            "  ~~~~~~+~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~+~~~~~~",
            "        |                                     |",
            "  +-----+-----+                         +-----+-----+",
            "  | Silt Pits |                         | Stairs ===|",
            "  | & Nothics |                         | -> Lvl 8  |",
            "  +-----------+                         +-----------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 8 — Slitherswamp (Levels 12-13)
    // =========================================================================
    {
      title: "Slitherswamp",
      order: 8,
      levelRange: "12-13",
      location: "Undermountain Level 8",
      description:
        "Stagnant black water, giant glowing reeds, and crumbling yuan-ti ziggurats define the subterranean marsh of Slitherswamp. Two bitter factions—the mucus-coated Blacktongue bullywugs under a death slaad tyrant and the scheming spirit nagas of the Ssethian Scourges—wage a guerrilla war across the muck.",
      sections: [
        {
          id: "wdmm-ch8-s1",
          kind: "read-aloud",
          title: "Scene: Muck and Croaking Darkness",
          text: "Hot, sulfurous humidity hits you like a wet blanket as the stone stairs sink into knee-deep black water. Pale luminescent reeds tower twelve feet high on either side of a sunken stone causeway. Half-submerged serpent statues leer from the murk, and a chorus of deep, rattling croaks ripples across the cavern—followed by the wet slide of something massive slipping beneath the surface.",
        },
        {
          id: "wdmm-ch8-s2",
          kind: "dm-notes",
          title: "Swamp Hazards, Factions & Key NPCs",
          text: "Environmental Hazard: Off the sunken stone causeways, the mire is difficult terrain (3–6 ft deep) hiding leeches, quicksand pockets (Str DC 14 to escape), and troglodyte/carrion crawler ambushes.\n- The Blacktongue Bullywugs: Coated in paralytic carrion crawler mucus and ruled by Yurk Y'blorkflug, a brutal death slaad posing as a frog-god. They control the western ruins and enslave troglodytes alongside flind taskmasters.\n- The Ssethian Scourges: Led by twin immortal spirit nagas, Excrutha and Serakath, who inhabit the ruined Temple of the Great Snake in the east. They despise Yurk and offer to guide the party safely to Level 9 (Dweomercore) if the heroes kill the death slaad—though nagas always keep a treacherous contingency.",
        },
        {
          id: "wdmm-ch8-s3",
          kind: "dm-notes",
          title: "Causeways, Troglodyte Marshes & Otyugh Sink (Areas 1–14)",
          text: "- Areas 1–4 (Reed Causeways): Narrow, moss-slick walkways ambushed by carrion crawlers hiding in the reeds and troglodytes rising from the bog (Stench aura, Con save DC 12).\n- Area 7 (Flind Work-Camp): Flind slavers drive troglodyte gangs dredging ancient yuan-ti bronze from the mud. Freeing the slaves creates a chaotic distraction.\n- Area 11 (Magma Vent & Otyugh Bog): A steaming volcanic vent bridges two mud islands—guarded by four lava children who melt metal armor on touch—while otyughs and grell mud-fishers hunt the adjacent sinkhole.",
        },
        {
          id: "wdmm-ch8-s4",
          kind: "dm-notes",
          title: "Slaad Throne, Serpent Temple & Descent (Areas 15–24)",
          text: "- Area 16 (Yurk's Sunken Shrine): Yurk Y'blorkflug (Death Slaad) lounges atop a moss-covered dais surrounded by bullywug guards. Tactics: Yurk opens with Cloudkill or Fireball from invisibility, then closes with his greatsword and Magic Resistance. Destroying his control gem (if located in his shrine) turns him instantly subservient.\n- Area 20 (Temple of the Great Snake): Crumbling yuan-ti ziggurat where Excrutha and Serakath hold court. Remember that spirit nagas rejuvenate in 1d6 days unless prevented by Wish—so diplomacy often beats a temporary kill.\n- Area 24 (Gate & Descent): A grand stone staircase flanked by arcane lanterns descends into the cutthroat wizard academy of Level 9 (Dweomercore). Milestone: Advance to level 13.",
        },
        {
          id: "wdmm-ch8-s5",
          kind: "handout",
          title: "Handout: Naga Bargain — Carved Jade Scale",
          text: "Surface-blades: The frog-king in the western mire is no amphibian, but a chaos-spawn wearing swamp-flesh. Bring us his blackened heart before the next bell, and the Ssethian Scourges shall part the venom-wards blocking the academy stair. Cross us, and our coils will find you in your sleep.",
        },
        {
          id: "wdmm-ch8-map",
          kind: "dm-notes",
          title: "ASCII Map — Slitherswamp (Undermountain Level 8)",
          text: [
            "        N            SLITHERSWAMP (LEVEL 8)             ~ = Swamp",
            "        ^                                               : = Causeway",
            "  +-----------+     +-------------+     +-----------+   # = Door",
            "  | Stairs Up |     |   Flind     |     |  Otyugh   |   = = Stairs",
            "  | === Lvl 7 :-----:  Slaver     :-----:  & Grell  |",
            "  +-----+-----+     |   Camp      |     |   Sink    |",
            "  ~~~~~~:~~~~~~~~~~~+------:------+~~~~~+-----:~~~~~+",
            "  ~~~ Reed Marsh ~~~~~~~~~~:~~~~~~~~~~~~~~~~~~:~~~~~~",
            "  +-----+-----+     +------+------+     +-----+-----+",
            "  |  Yurk's   |     |  Lava Vent  |     | Temple of |",
            "  |  Sunken   :-----:  Crossing   :-----: the Great |",
            "  |  Shrine   |     |(Lava Child) |     |   Snake   |",
            "  |(D. Slaad) |     +------+------+     |  (Nagas)  |",
            "  +-----------+            :            +-----+-----+",
            "  ~~~~~~~~~~~~~~~~~~~~~~~~~:~~~~~~~~~~~~~~~~~~:~~~~~~",
            "                    +------+------+     +-----+-----+",
            "                    | Troglodyte  :-----: Stairs ===|",
            "                    |   Ambush    |     | -> Lvl 9  |",
            "                    +-------------+     +-----------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 9 — Dweomercore (Levels 13-14)
    // =========================================================================
    {
      title: "Dweomercore",
      order: 9,
      levelRange: "13-14",
      location: "Undermountain Level 9",
      description:
        "Halaster's sinister academy of magic—an underground 'Evil Hogwarts'—pits ruthless apprentice cliques against one another under the watchful eye of an arcanaloth headmaster posing as Halaster, a night hag instructor, a mind flayer scholar, and deadly construct proving grounds.",
      sections: [
        {
          id: "wdmm-ch9-s1",
          kind: "read-aloud",
          title: "Scene: The Academy of Forbidden Arts",
          text: "Polished black marble replaces rough dungeon stone as bronze doors swing open onto a grand semicircular foyer. Brass pneumatic tubes hiss along the vaulted ceiling, carrying scrolled memos between lecture halls. A towering illusory portrait of Halaster Blackcloak winks down from above the mantle, and a crisp voice chimes through the air: 'Late for orientation, applicants? Mind the stone golems—they grade on a curve.'",
        },
        {
          id: "wdmm-ch9-s2",
          kind: "dm-notes",
          title: "Academy Rules, Faculty & Rival Student Cliques",
          text: "Dweomercore rewards social cunning, espionage, and spell-dueling:\n- Headmaster 'Halaster' (Arcanaloth in Disguise): Actually an arcanaloth named Nylas Jowd impersonating the Mad Mage via illusion and magic items. Truesight or Investigation (DC 18) pierces his guise; he runs the school with sadistic bureaucracy.\n- Faculty: Wormriddle (a night hag overseeing dormitories and punishments) and Cephalossk (a scholarly mind flayer professor fascinated by psionic-arcane synthesis).\n- Student Cliques: Ambitious apprentices (such as Spite Harrowdale, Skrianna Shadowdusk, and Tiefling/Zhentarim-backed mages) constantly sabotage one another's spellbooks and summonings. At least one clique will recruit the party to frame or eliminate a rival.\n- House Rule: Open bloodshed in the Common Hall draws stone golem proctors immediately; covert 'accidents' in the labs or Refuse Pit are ignored.",
        },
        {
          id: "wdmm-ch9-s3",
          kind: "dm-notes",
          title: "Entrance Exam, Lecture Halls & Library (Areas 1–18)",
          text: "- Areas 1–4 (Entry Hall & Entrance Exam): Trapped reception corridors (Arcana DC 16 to disable glyph-wards) where senior apprentices stage an ambush 'placement test' on newcomers.\n- Areas 8–12 (Lecture Halls & Summoning Seminar): A botched student conjuration fills a tiered amphitheater with loose grells and flameskulls—saving the panicking students earns favors or spell scrolls.\n- Area 15 (Cranium Rat Study Hall): Silent vaulted library infested by scheming cranium rat swarms reading over scholars' shoulders. Pneumatic message tubes here can be intercepted (Sleight of Hand DC 15) to uncover faculty secrets.",
        },
        {
          id: "wdmm-ch9-s4",
          kind: "dm-notes",
          title: "Apprentice Labs, Golem Proving Ground & Descent (Areas 19–38)",
          text: "- Areas 20–24 (Muiral's & Trobriand's Old Workshops): Legacy laboratories showcasing Halaster's infamous former pupils—booby-trapped flesh-sculpting vats and a construct foundry guarded by nimblewrights and a stone golem.\n- Area 29 (Golem Proving Ground): Arena floor where apprentices drill combat spells against stone golems; interrupting the drill or challenging the Headmaster turns the arena into a high-stakes magical duel.\n- Area 35 (The Refuse Pit & Descent): Chute for failed experiments and discarded constructs leading down toward Level 10 (Muiral's Gauntlet / Muirwoods arc). Milestone: Advance to level 14.",
        },
        {
          id: "wdmm-ch9-s5",
          kind: "handout",
          title: "Handout: Dweomercore Student Syllabus",
          text: "1. Attendance at the Headmaster's Friday Assembly is mandatory; absences are deducted in blood.\n2. No dueling in the Dining Hall or Library (Golem Proctors enforce permanent detention).\n3. All failed conjurations must be swept into the Refuse Pit before curfew.\n4. Rumor scribbled in margin: 'The Headmaster's shadow has jackal ears—check the east office mirror!'",
        },
        {
          id: "wdmm-ch9-map",
          kind: "dm-notes",
          title: "ASCII Map — Dweomercore Academy (Undermountain Level 9)",
          text: [
            "        N            DWEOMERCORE (LEVEL 9)              # = Door",
            "        ^                                               = = Stairs",
            "  +-----------+     +-------------+     +-----------+   * = Gate",
            "  | Stairs Up |     |  Entrance   |     |  Cranium  |",
            "  | === Lvl 8 #-----#    Hall     #-----#  Rat      |",
            "  +-----------+     | (Exam Trap) |     |  Library  |",
            "                    +------#------+     +-----+-----+",
            "                           |                  |",
            "  +-----------+     +------+------+     +-----+-----+",
            "  |  Student  |     |   Lecture   |     | Headmaster|",
            "  |   Dorms   #-----#    Halls    #-----#  Office   |",
            "  |(Wormriddle)     | (Summoning) |     |(Arcanaloth)",
            "  +-----+-----+     +------#------+     +-----+-----+",
            "        |                  |                  |",
            "  +-----+-----+     +------+------+     +-----+-----+",
            "  |  Legacy   |     |    Golem    |     |  Refuse   |",
            "  | Workshops #-----#   Proving   #-----#  Pit &    |",
            "  | (Foundry) |     |   Ground    |     | === Lvl 10|",
            "  +-----------+     +-------------+     +-----------+",
            "  Pneumatic tubes connect Library, Dorms & Headmaster Office",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 10 — Muirwoods (Levels 14-15)
    // =========================================================================
    {
      title: "Muirwoods",
      order: 10,
      levelRange: "14-15",
      location: "Undermountain Level 10-12",
      description:
        "Spanning Undermountain Levels 10 through 12—Muiral's Gauntlet, the Troglodyte Warrens, and the Maze Level—this brutal three-floor arc pits the heroes against Muiral the Misshapen, a full-scale drow civil war between House Auvryndar and House Freth, blighted underground woods ruled by a death tyrant, and minotaur-haunted labyrinths.",
      sections: [
        {
          id: "wdmm-ch10-s1",
          kind: "read-aloud",
          title: "Scene: The Spider-Mage's Gauntlet",
          text: "Beyond the academy's lower stairs, the corridors twist into jagged bone-strewn passages choked with dead, blackened brambles and necrotic mist. Shattered drow shields bearing two rival house crests litter the flagstones. Out of the gloom skitters a chilling silhouette—the armored torso of a bearded warrior grafted seamlessly onto the clicking, colossal abdomen of a monstrous scorpion.",
        },
        {
          id: "wdmm-ch10-s2",
          kind: "dm-notes",
          title: "Three-Level Arc Overview & Major Factions (Levels 10–12)",
          text: "This chapter combines three deeply linked Undermountain tiers:\n- Level 10 — Muiral's Gauntlet & Blighted Grove: Ruled by Muiral the Misshapen (former bodyguard and apprentice of Halaster transformed into a half-man, half-scorpion necromancer). Also features a blighted underground wood (the Muirwood) where a floating death tyrant raises the fallen as zombies while the last wood woads fight a losing stand.\n- Level 11 — Troglodyte Warrens: Stinking stalagmite caverns contested by behir predators, troglodyte tribes, and forward scouts of both drow houses.\n- Level 12 — Maze Level: A sprawling minotaur-patrolled labyrinth where House Freth (led by Matron Drivvin Freth) wages brutal war against House Auvryndar (led by Matron Vlonwelv Auvryndar on Level 10).",
        },
        {
          id: "wdmm-ch10-s3",
          kind: "dm-notes",
          title: "Level 10 — Muiral's Gauntlet, Death Tyrant's Grove & House Auvryndar",
          text: "- House Auvryndar Stronghold (North L10): Vlonwelv Auvryndar commands drow priestesses, mages, and spider-riders from fortified halls. She will hire the party to assassinate Muiral or strike House Freth on Level 12—naturally planning a double-cross afterward.\n- Blighted Muirwood & Death Tyrant: Dead bramble thornwalls haunted by wraiths, gauth scavengers, and a death tyrant hovering over a negative-energy grove (antimagic/negative-energy cone prevents healing inside its gaze—force players to flank and break line of sight!).\n- Muiral's Hunting Grounds: Muiral stalks the party like a horror-movie killer, using Animate Dead, Polymorph, Greater Invisibility, and his scorpion tail's poison sting before retreating through secret stone doors (Perception DC 17).",
        },
        {
          id: "wdmm-ch10-s4",
          kind: "dm-notes",
          title: "Levels 11–12 — Troglodyte Warrens, House Freth & Maze Descent",
          text: "- Level 11 (Troglodyte Warrens): Three rival troglodyte clans and a lurking behir turn the stalagmite tunnels into a three-way ambush zone. Stealth or diplomacy with the drow scouts saves massive resources.\n- Level 12 (Maze Level): Shifting labyrinth halls patrolled by goristro/minotaur brutes and House Freth's heavily armed stronghold. Helping House Freth cripple Auvryndar (or triggering a three-way brawl with the Maze's minotaurs) clears the road to the southern stairs.\n- Descent: Heavy iron-bound doors stamped with gear-runes lead down into Level 13 (Trobriand's Graveyard / Wraith Haunts arc). Milestone: Advance to level 15.",
        },
        {
          id: "wdmm-ch10-s5",
          kind: "handout",
          title: "Handout: Intercepted Drow War Dispatch",
          text: "To Commander of the South Watch: House Freth pushes up from the Maze with minotaur shock-beasts. Hold the Troglodyte Warrens at all costs, and avoid the western bramble-wood—the undead eye-tyrant there turns our dead against us within heartbeats. Do NOT engage Muiral alone; wait for Matron Vlonwelv's priestesses.",
        },
        {
          id: "wdmm-ch10-map",
          kind: "dm-notes",
          title: "ASCII Map — Muiral's Gauntlet, Warrens & Maze (Levels 10–12)",
          text: [
            "        N          MUIRWOODS & MAZE (LEVELS 10-12)      # = Door",
            "        ^                                               = = Stairs",
            "  +-----------+     +-------------+     +-----------+   * = Gate",
            "  | Stairs Up |     |   House     |     |  Blighted |",
            "  | === Lvl 9 #-----#  Auvryndar  #-----#  Muirwood |",
            "  +-----+-----+     | (Vlonwelv)  |     |(D. Tyrant)|",
            "        |           +------#------+     +-----+-----+",
            "  +-----+-----+            |                  |",
            "  |  Muiral's |     +------+------+     +-----+-----+",
            "  |  Gauntlet #-----# Troglodyte  #-----#  Behir    |",
            "  |  (L10)    |     |  Warrens    |     |  Caverns  |",
            "  +-----------+     |   (L11)     |     +-----------+",
            "                    +------#------+",
            "                           | === (to L12 Maze)",
            "  +-----------+     +------+------+     +-----------+",
            "  |   House   |     |  Minotaur   |     |  Iron     |",
            "  |   Freth   #-----#  Labyrinth  #-----#  Stairs   |",
            "  | Stronghold|     |   (L12)     |     | === Lvl 13|",
            "  +-----------+     +-------------+     +-----------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 11 — Wraith Haunts (Levels 15-16)
    // =========================================================================
    {
      title: "Wraith Haunts",
      order: 11,
      levelRange: "15-16",
      location: "Undermountain Level 13-16",
      description:
        "Across four iconic deep-dungeon levels—Trobriand's Graveyard, Arcturiadoom, the Obstacle Course, and the Crystal Labyrinth linked to the asteroid fortress of Stardock—the party braves construct junkyards, spectral crypts, deadly game-show traps, and githyanki knights warring against mind flayers.",
      sections: [
        {
          id: "wdmm-ch11-s1",
          kind: "read-aloud",
          title: "Scene: Iron Graveyards and Astral Crystals",
          text: "The air turns metallic and frigid as you descend past bone-lined ossuaries and humming iron scrap-heaps. Ahead, the dungeon fractures into impossible contrasts: oil-slick construct graveyards vibrate beneath the rumble of a colossal tunneling worm, spectral choirs wail from sealed noble crypts, and farther down, razor-sharp crystal halls hum with a silver portal opening straight onto a starlit asteroid floating in Wildspace.",
        },
        {
          id: "wdmm-ch11-s2",
          kind: "dm-notes",
          title: "Four-Level Arc Overview & Key NPCs (Levels 13–16)",
          text: "This Tier 3–4 showcase spans Undermountain's wildest set-pieces:\n- Level 13 — Trobriand's Graveyard: A subterranean scrapyard of rogue constructs (scaladars, hobgoblin scavengers, and a colossal mechanical Bore Worm) created by Halaster's metal-mage apprentice Trobriand. Controlling the Ring of the Scaladar lets heroes turn the scrapyard's constructs to their side.\n- Level 14 — Arcturiadoom: Domain of Arcturia, Halaster's flesh-warping lich apprentice, currently occupied by hobgoblin warbands and haunted crypts (vampire spawn, wraith choirs, flameskull ossuaries, and a ticking Doomvault magic-bomb).\n- Level 15 — Obstacle Course: Halaster's sadistic game-show gauntlet featuring teleport-traps, lava-filled rooms, a death tyrant (Netherskull), and the floating undead wizard Nester.\n- Level 16 — Crystal Labyrinth & Stardock: Crystal caverns holding a two-way portal to Stardock—an asteroid base orbiting Toril where Githyanki warriors led by Al'chaia train young red dragons to raid the mind flayers on Level 17.",
        },
        {
          id: "wdmm-ch11-s3",
          kind: "dm-notes",
          title: "Trobriand's Graveyard (L13) & Arcturiadoom / Wraith Crypts (L14)",
          text: "- Bore Worm Ambush (L13): The giant mechanical Bore Worm bursts through cavern walls every 1d4 rounds if loud noise continues—treat it as a moving environmental hazard (Dex DC 17 or 6d10 bludgeoning) unless the party disables its arcane power core.\n- Wraith Haunts & Ossuaries (L14): Sealed noble crypts house vampire spawn warrens, wraith choirs, and gauth grave-robbers. Breaking the seals without dispelling the necrotic wards (Arcana DC 17) triggers waves of undead.\n- Arcturia's Phylactery Trap: A glowing sphere in Arcturiadoom's heart threatens to obliterate the level if tampered with carelessly (Arcana DC 18 to defuse safely).",
        },
        {
          id: "wdmm-ch11-s4",
          kind: "dm-notes",
          title: "Obstacle Course (L15), Crystal Labyrinth & Stardock (L16)",
          text: "- Obstacle Course Traps (L15): Teleportation traps scatter party members into separate cells! Keep a fast round-robin initiative so split heroes reunite before Netherskull or lava-vent traps overwhelm them. Githzerai monks hiding on L15 offer healing and intel on the githyanki below.\n- Crystal Labyrinth & Stardock (L16): Crystal walls reflect light and spell beams. Stepping through the Crystal Portal deposits the party on Stardock—an asteroid crèche in Realmspace! Negotiating with Githyanki Commander Al'chaia (or allying with her against Level 17's mind flayers) yields silver swords, astral lore, and safe passage to the Seadeeps.\n- Descent: Crystal stairs descend into the psychic gloom of Level 17 (Seadeeps). Milestone: Advance to level 16.",
        },
        {
          id: "wdmm-ch11-s5",
          kind: "handout",
          title: "Handout: Githzerai Reconnaissance Slate",
          text: "Watch the crystal gate on Level 16: it opens onto Stardock, a crèche of our githyanki kin orbiting above Toril. They mass red dragons and silver blades to purge the illithid colony on Level 17. Use their hatred of the mind flayers to your advantage—or strike their portal-anchor if they turn on you.",
        },
        {
          id: "wdmm-ch11-map",
          kind: "dm-notes",
          title: "ASCII Map — Deep Vaults, Obstacle Course & Stardock (Levels 13–16)",
          text: [
            "        N         WRAITH HAUNTS & STARDOCK (L13-16)     # = Door",
            "        ^                                               = = Stairs",
            "  +-----------+     +-------------+     +-----------+   * = Portal",
            "  | Stairs Up |     | Trobriand's |     | Bore Worm |",
            "  | === Lvl 12#-----#  Graveyard  #-----#  Tunnels  |",
            "  +-----------+     |   (L13)     |     +-----+-----+",
            "                    +------#------+           |",
            "                           | === (to L14)     |",
            "  +-----------+     +------+------+     +-----+-----+",
            "  |  Wraith   |     |Arcturiadoom |     | Obstacle  |",
            "  | Ossuaries #-----#  (Doomvault)#-----#  Course   |",
            "  | (Vampires)|     |   (L14)     |     | (L15 Trap)|",
            "  +-----------+     +-------------+     +-----+-----+",
            "                                              | === (to L16)",
            "  +-----------+     +-------------+     +-----+-----+",
            "  | STARDOCK  |     |  Crystal    |     |  Stairs   |",
            "  | (Asteroid *-----*  Labyrinth  #-----# === Down  |",
            "  |Githyanki) |     |   (L16)     |     | -> Lvl 17 |",
            "  +-----------+     +-------------+     +-----------+",
            "  * Portal links Crystal Labyrinth directly to Stardock in Wildspace",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 12 — The Terminus Level (Levels 16-18)
    // =========================================================================
    {
      title: "The Terminus Level",
      order: 12,
      levelRange: "16-18",
      location: "Undermountain Level 17-20",
      description:
        "Descending into Undermountain's deepest tiers (Levels 17–20 and the Terminus threshold), the party confronts Extremiton's mind flayer colony and its simulated Waterdeep (Alterdeep), the Shar-corrupted shadow dragon Umbraxakar in Vanrakdoom, the genie-cursed Caverns of Ooze, Ezzat the lich in the Runestone Caverns, and the twisted trials of the Terminus Level.",
      sections: [
        {
          id: "wdmm-ch12-s1",
          kind: "read-aloud",
          title: "Scene: Threshold of the Deepest Dark",
          text: "Reality itself feels bruised this far beneath Waterdeep. Psychic static hums behind your eyes as you pass alien purple stonework, then gives way to ink-black shadow temples where torchlight shrinks to a frightened ember. At the bottom of a rune-carved amphitheater, an alabaster statue of a weeping angel stands cracked down the center—and beyond it, the stone floor glows with antimagic wards.",
        },
        {
          id: "wdmm-ch12-s2",
          kind: "dm-notes",
          title: "Deep-Dungeon Arc Overview & Key NPCs (Levels 17–20 + Terminus)",
          text: "Four high-tier realms lead to the Terminus threshold:\n- Level 17 — Seadeeps & Alterdeep: Ruled by Extremiton, an ulitharid mind flayer running 'Alterdeep'—a psionic dream-simulation of Waterdeep inside psipods to study surface heroes. (Great twist: if the party falls unconscious, wake them up in a suspiciously clean Yawning Portal inside Alterdeep!)\n- Level 18 — Vanrakdoom: A temple of Shar ruled by the fallen noble Vanrak Moonstar and his companion Umbraxakar (formerly the noble bronze dragon Glyster, now an adult shadow dragon). Redeeming Umbraxakar instead of slaying him earns a legendary ally!\n- Level 19 — Caverns of Ooze & Level 20 — Runestone Caverns: Acidic slime caverns ruled by a trapped marid/genie court, followed by the obsidian vaults of Ezzat—a polite, calculating lich who hates Halaster and offers intelligence on the Mad Mage's weaknesses in exchange for destroying Halaster's spies.\n- Terminus Threshold (Arcturia & Fazrian): Features Arcturia's Flesh Gardens (aberrant hulks and flesh-warping horrors), a wild-magic Chaos Simulacrum of Halaster, and the approach to Level 21's corrupted planetar Fazrian.",
        },
        {
          id: "wdmm-ch12-s3",
          kind: "dm-notes",
          title: "Seadeeps (L17), Vanrakdoom (L18) & Runestone Caverns (L19–20)",
          text: "- Seadeeps (L17): Mind flayers and intellect devourers patrol wet tunnels beneath Stardock's raids. Destroying the psipod nexus frees dozens of Waterdhavian captives and breaks Extremiton's hive mind.\n- Vanrakdoom (L18): All bright light is reduced to dim light by Shar's shadow aura. Umbraxakar's shadow breath creates undead shadows on kills; however, showing him his true bronze-dragon name (Glyster) or casting Greater Restoration / Heal while speaking of his past (Persuasion DC 18) can shatter Shar's corruption.\n- Runestone Caverns (L20): Ezzat the Lich sits in a warded tower surrounded by stone golems and runestones. He knows Halaster's Robe of Eyes and Horned Ring properties and gladly shares them to see his rival humbled.",
        },
        {
          id: "wdmm-ch12-s4",
          kind: "dm-notes",
          title: "Terminus Gauntlet — Flesh Gardens, Simulacrum & Shield Guardians",
          text: "- Arcturia's Flesh Gardens: Arcturia (lich-variant transmutation archmage) fights alongside Shadowdusk aberrant hulks. Tactics: She opens with Polymorph/True Polymorph or Flesh to Stone on martials while her hulks soak hits; Counterspell her high-slot transmutations immediately.\n- Antimagic Corridor & Gauth Overseers: Three gauths patrol a hallway studded with pulsing antimagic tiles—lure them off the tiles before unleashing spells.\n- Chaos Simulacrum & Terminus Stair: A snow-bodied simulacrum of Halaster tests the party with wild-magic surges and two shield guardians blocking the final stair down into Level 21–22 (Shadowdusk Hold). Milestone: Advance to level 18.",
        },
        {
          id: "wdmm-ch12-s5",
          kind: "handout",
          title: "Handout: Ezzat's Runestone Dossier on Halaster",
          text: "Three truths to keep you breathing in the deepest halls:\n1. Halaster's Robe of Eyes sees invisibility and every angle—never rely on stealth or illusion against him.\n2. His Horned Ring lets him ignore Undermountain's teleport bans; expect him to blink across the room the instant steel gets close.\n3. His Blast Scepter feeds him endless thunderwaves and shields him from fire and lightning—bring cold, force, or radiant wrath.",
        },
        {
          id: "wdmm-ch12-map",
          kind: "dm-notes",
          title: "ASCII Map — Seadeeps, Vanrakdoom & Terminus Approach (L17–20)",
          text: [
            "        N         DEEP REALMS & TERMINUS (L17-20)       # = Door",
            "        ^                                               = = Stairs",
            "  +-----------+     +-------------+     +-----------+   * = Portal",
            "  | Stairs Up |     |  Seadeeps   |     | Alterdeep |",
            "  | === Lvl 16#-----# (Extremiton)#-----#  Psipods  |",
            "  +-----------+     |   (L17)     |     +-----+-----+",
            "                    +------#------+           |",
            "                           | === (to L18)     |",
            "  +-----------+     +------+------+     +-----+-----+",
            "  |Umbraxakar |     | Vanrakdoom  |     |  Caverns  |",
            "  | Shadow    #-----# (Shar Cult) #-----#  of Ooze  |",
            "  |  Dragon   |     |   (L18)     |     |   (L19)   |",
            "  +-----------+     +-------------+     +-----+-----+",
            "                                              | === (to L20)",
            "  +-----------+     +-------------+     +-----+-----+",
            "  |  Ezzat's  |     |  Arcturia's |     |  Terminus |",
            "  | Runestone #-----#Flesh Gardens#-----#  Stair ===|",
            "  |  (L20)    |     | (Simulacrum)|     | -> Lvl 21 |",
            "  +-----------+     +-------------+     +-----------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 13 — Shadowdusk Hold (Levels 18-20)
    // =========================================================================
    {
      title: "Shadowdusk Hold",
      order: 13,
      levelRange: "18-20",
      location: "Undermountain Level 21-23",
      description:
        "The grand Tier 4 climax of Undermountain! After passing the fallen planetar Fazrian's Terminus prison (Level 21) and storming the Far Realm-warped fortress of the mad Shadowdusk noble clan (Level 22), the heroes ascend into Level 23—the Mad Wizard's Lair—for an earth-shaking final showdown with Halaster Blackcloak himself.",
      sections: [
        {
          id: "wdmm-ch13-s1",
          kind: "read-aloud",
          title: "Scene: The Far Realm Fortress and the Mad Wizard's Sanctum",
          text: "Gravity tilts sideways as you cross the threshold of Shadowdusk Hold. Violet eyes blink open inside the mortar between obsidian blocks, and distant chanting echoes from a warped great hall lit by floating Far Realm rifts. Beyond the noble clan's deepest vault rises an impossible crystalline spire—the Tower of the Mad Mage—where thunder cracks across an indoor sky and Halaster Blackcloak applauds your arrival.",
        },
        {
          id: "wdmm-ch13-s2",
          kind: "dm-notes",
          title: "Final Arc Overview — Levels 21, 22 & 23",
          text: "Three monumental gauntlets cap the 5–20 campaign:\n- Level 21 — Terminus Level (Fazrian): A stark prison complex overseen by Fazrian, a fallen planetar driven fanatical by isolation, who puts intruders on 'trial' for mortal sins. Defeating or redeeming him opens the sealed descent to Level 22.\n- Level 22 — Shadowdusk Hold: The ancestral fortress of Waterdeep's banished Shadowdusk family, who opened a rift to the Far Realm. Expect reality-warping rooms (reverse gravity, whispered madness), Shadowdusk cultists, aberrant hulks, death knights/archmages of the clan, and a possible last-ditch alliance with Arcturia.\n- Level 23 — Mad Wizard's Lair: Halaster's personal extradimensional palace, featuring puzzle portals, the captive empyrean Nalkara (daughter of Auril and Thrym, who can be freed or fought), a shield guardian, a simulacrum, and Halaster's grand throne tower.",
        },
        {
          id: "wdmm-ch13-s3",
          kind: "dm-notes",
          title: "Shadowdusk Hold — Outer Ward, Great Hall & Elder Rune Chamber (L22)",
          text: "- Outer Ward & Great Hall: Shadowdusk cultists and aberrant hulks defend a hall where Far Realm haze imposes Wis saves (DC 16) against brief confusion. Destroying the two pulsing rift-anchors (AC 16, 40 HP each) clears the haze.\n- Clan Vaults & Arcturia's Return: The Shadowdusk elders (archmages/warlords tainted by star-spawn) guard a chamber housing a massive Elder Rune Halaster seeks to harvest. Arcturia may intervene here if she escaped Chapter 12.\n- Halaster's Teaser Intervention: Consider having Halaster blink in mid-battle via his Horned Ring, toss a whimsical or chaotic spell (like Reverse Gravity or Maze) that disrupts BOTH sides, cackle, and invite the heroes downstairs to Level 23.",
        },
        {
          id: "wdmm-ch13-s4",
          kind: "dm-notes",
          title: "Boss Tactics — Halaster Blackcloak, the Mad Mage (Level 23)",
          text: "Run Halaster (CR 23) as an unforgettable Tier 4 archmage—never let him stand still and trade melee hits:\n- Always-On Defenses: Robe of Eyes (360° vision out to 120 ft, sees invisibility and into the Ethereal Plane—surprise is nearly impossible), Mage Armor, Mind Blank, and 3/day Legendary Resistances (save strictly for Feeblemind, Hold Monster, or Polymorph).\n- Round 1 (Control & Split): Open with Maze, Prismatic Wall, or Forcecage to remove the party's deadliest martial striker, then blink to an elevated balcony via Dimension Door or Horned Ring teleportation.\n- Lair Actions (Initiative 20): Reshape Level 23's stone walls to split healers from tanks, trigger gravity flips, or erupt localized arcane anomalies to break concentration.\n- Rounds 2–4 (Blaster & Action Economy): Unleash Chain Lightning, Disintegrate, or Finger of Death on backline casters; bait enemy Counterspells with mid-level threats before dropping 8th/9th-level slots. If melee closes in, push them back with the Blast Scepter's free 4th-level Thunderwave (DC 16, fire/lightning resistance).\n- Final Act & Aftermath: Backed by his shield guardian and a simulacrum (and optionally the freed empyrean Nalkara turning the tide), Halaster fights until cornered—where he may unleash Wish for a dramatic twist. Slaying Halaster shatters Undermountain's magic bans, though rumors whisper the dungeon itself will reform him in 1d10 days unless a hero claims the Knot in the Weave. Milestone: Level 20 & Campaign Victory!",
        },
        {
          id: "wdmm-ch13-s5",
          kind: "handout",
          title: "Handout: Halaster's Gilded Invitation",
          text: "BRAVO! BRAVO! Twenty-two floors of teeth, traps, drow, dragons, and bad poetry, and still you march downward! Wipe the Shadowdusk ichor from your boots and step into my parlor on the twenty-third stair. Tea is cold, the simulacrum is restless, and I do so hate to keep my favorite guests waiting. — H.B.",
        },
        {
          id: "wdmm-ch13-map",
          kind: "dm-notes",
          title: "ASCII Map — Shadowdusk Hold & Mad Wizard's Lair (Levels 21–23)",
          text: [
            "        N        SHADOWDUSK & HALASTER'S LAIR (L21-23)  # = Door",
            "        ^                                               = = Stairs",
            "  +-----------+     +-------------+     +-----------+   * = Portal",
            "  | Terminus  |     | Shadowdusk  |     |  Elder    |",
            "  | (Fazrian) #-----#  Great Hall #-----#   Rune    |",
            "  |   (L21)   |     | (Far Realm) |     |  Chamber  |",
            "  +-----------+     +------#------+     +-----+-----+",
            "                           | === (to L23)     |",
            "  +-----------+     +------+------+     +-----+-----+",
            "  | Nalkara's |     |  Halaster's |     |  Arcane   |",
            "  |  Prison   #-----#  Grand Hall #-----# Simulacrum|",
            "  |(Empyrean) |     |  (Lair)     |     |   Vault   |",
            "  +-----------+     +------*------+     +-----------+",
            "                           |",
            "                    +------+------+",
            "                    |  MAD MAGE'S |  Halaster's Tower:",
            "                    |   THRONE    |  Balconies, Lair Walls,",
            "                    |  (HALASTER) |  Shield Guardian & Gate",
            "                    +-------------+",
          ].join("\n"),
        },
      ],
    },
  ];
}
