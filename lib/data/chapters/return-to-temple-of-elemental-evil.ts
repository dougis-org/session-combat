import type { TemplateChapter } from "../../types";

/**
 * Full 4-chapter DM guide structure for Return to the Temple of Elemental Evil (RttToEE).
 * Preserves exact canonical order (1-4), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function rttoeeChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Hommlet and Surrounds (Levels 4-6)
    // =========================================================================
    {
      title: "Hommlet and Surrounds",
      order: 1,
      levelRange: "4-6",
      location: "Hommlet",
      description:
        "Twelve years after the Battle of Emridy Meadows broke the original Temple of Elemental Evil, adventurers gather in a prosperous yet uneasy Hommlet. Covert cult spies at the mill and inn, a petulant young blue dragon squatting atop the re-excavated Moathouse, and fresh ochre-robed tracks around the ruined surface Temple point toward a far darker power rising to the west.",
      sections: [
        {
          id: "rttoee-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Hommlet Twelve Years Later",
          text: "Crisp autumn air carries woodsmoke and roasted barley across the crossroads of Hommlet. On the eastern ridge, the finished curtain walls of Burne and Rufus's stone castle catch the last copper light of dusk. Inside the Inn of the Welcome Wench, lanterns glow warmly over crowded tables—yet conversations dip to hushed murmurs whenever travelers mention the empty Nulb road, the strange lights hovering near the old Moathouse, or the strangers in travel-stained cloaks who have been paying in ancient silver.",
        },
        {
          id: "rttoee-ch1-s2",
          kind: "dm-notes",
          title: "Hommlet Ten Years On, Welcome Wench & Covert Spies",
          text: "Starting Level: 4. Over a decade of peace has turned Hommlet from a frontier hamlet into a bustling crossroads town, but complacency has allowed agents of the Elder Elemental Eye to slip inside.\n\nVillage Pillars & Allies:\n- Inn of the Welcome Wench: Still run by genial Ostler Gundigoot. A prime hub for rumors, hiring guides, and spotting suspicious patrons.\n- Elmo (Captain of the Militia): Older, sharper, and far less given to his old country-bumpkin act. He worries about missing scouts along the eastern marsh road.\n- Burne & Rufus (Castle on the East Rise): Their keep is complete and garrisoned by disciplined Badgers. They offer modest stipends (200-400 gp) and spell identification for concrete proof of organized cult activity.\n- Canoness Y'dey & Curate Calmert (Church of St. Cuthbert): Y'dey has returned to lead the parish; she senses a growing spiritual taint creeping from the old Temple grounds.\n- Jaroo Ashstaff (Druid's Grove): Reports beasts fleeing the Moathouse bog and unnatural tremors beneath the soil.\n\nHidden Cult Infiltrators:\n- Chatrilon Unosh: A smooth, cold-eyed traveler lodging at the Welcome Wench. Outwardly a freelance scout, he is a ruthless assassin with dark ties who watches capable adventurers closely (Insight DC 15 to notice his rehearsed cover).\n- Maridosen: A sharp-tongued inn worker who listens at keyholes and relays party plans to cult couriers after midnight (Perception or Stealth DC 14 to catch her passing notes).\n- Master Dunrat (The Flour Mill): A scheming priest masquerading as a local tradesman; beneath sacks of grain (Investigation DC 15) lie ochre-dyed cloaks, coded supply tallies, and bugbear muscle on standby if cornered.\n\nMilestones: Advance to level 5 upon clearing the Moathouse dungeon and recovering Geynor Ton's journal; advance to level 6 after scouting the ruined Temple surface and following the Ochre Robe trail west.",
        },
        {
          id: "rttoee-ch1-s3",
          kind: "dm-notes",
          title: "Moathouse Upper Ruins & Utreshimon the Blue Dragon (M1-M4)",
          text: "A few miles east of Hommlet, the sunken causeway leads through choking reeds to the crumbling Moathouse—now claimed on the surface by an unexpected predator.\n\n- Area M1 (Sunken Causeway & Shattered Bridge): Moss-slick stones require careful footing during skirmishes (Acrobatics DC 12 when dashing or shoved). Stagnant moat water hides stirred-up silt and debris.\n- Area M2 (Courtyard & Upper Keep — Utreshimon's Roost): Utreshimon, a cruel and petulant young blue dragon, recently claimed the ruined parapet as his lair. Tactical Warning: A direct slugfest at level 4 can easily wipe an unprepared party through strafing flight and his lightning line breath (Dex DC 14).\n- Playing Utreshimon: He is deeply amused that his arrival accidentally trapped a band of subterranean cultists below the courtyard stairs. Smart parties have multiple angles: wait until dusk when he flies out to hunt cattle (Survival DC 13 to read his habits), flatter his ego and negotiate a truce to clear the 'vermin' from his cellar (Persuasion DC 16), or lure him into tight interior rubble where flight is restricted.\n- Area M3 (Collapsed Watchtower): Holds scattered coins, scorched gnoll bones, and a narrow rubble breach overlooking the courtyard.\n- Area M4 (Overgrown Well Shaft): An alternate vertical entry (Athletics DC 13 with rope) dropping directly into the dungeon cistern, bypassing the main stairwell and Utreshimon's sightlines.",
        },
        {
          id: "rttoee-ch1-s4",
          kind: "dm-notes",
          title: "Moathouse Dungeon — Cultist Revival & Geynor Ton (M5-M10)",
          text: "Trapped beneath the dragon's roost, a desperate expedition of Elder Elemental Eye cultists, mercenaries, and undead is excavating the old dungeon levels.\n\n- Area M5 (Entry Stairs & Mud-Slick Landing): Barricaded from below with timber beams to keep the dragon out. Spotting a crude bell-wire alarm requires Perception DC 14.\n- Area M6 (Gnoll Barracks): Half-starved gnolls and bugbear guards resent the priests for getting them stranded. Offering safe passage past the dragon or rations can turn them against the cultists (Persuasion or Intimidation DC 14).\n- Area M7 (Old Crypts & Torture Cells): Restless ghouls and undead lurk behind rusted iron grates, released by the cult as a rear guard.\n- Area M8 (Newly Excavated Shaft): Earth cult acolytes and a bound earth elemental haul broken masonry out of a fresh side tunnel, searching for relics tied to the original Temple.\n- Area M9 (Geynor Ton's Sanctum): The expedition's crafty cult priest keeps his quarters behind a barred door. His locked iron chest is protected by a Glyph of Warding (Investigation DC 16 to spot; Thieves' Tools DC 15 or Dispel Magic to bypass; Dex DC 15 for 4d8 lightning/thunder if triggered). Inside lie Geynor Ton's journal, ochre robes, and 450 gp in trade bars.\n- Area M10 (Lareth's Old Quarters): The infamous shrine of the original Moathouse stands newly desecrated. Fresh chisel marks and residual necromantic ash (Arcana or Religion DC 15) reveal that cultists recently performed a dark exhumation and resurrection ritual here.",
        },
        {
          id: "rttoee-ch1-s5",
          kind: "dm-notes",
          title: "Nulb, Ruined Temple Surface & Ochre Robe Clues",
          text: "Geynor Ton's journal mentions regular supply drops moving north through Nulb toward the blasted ruins of the original Temple of Elemental Evil.\n\n- Nulb (Rotting River Hamlet): Mostly abandoned since the old war, Nulb's sagging docks and tavern ruins now shelter desperate scavengers and cult lookouts. A DC 14 Survival check spots fresh wagon ruts heading straight for the Temple road.\n- Ruined Temple Surface (T1-T4): The jagged obsidian shell of the old Temple still looms over scorched earth. Outer bronze doors lie cracked ajar; inside the collapsed nave, a scouting detachment of Ochre Robe cultists and bugbear enforcers is prying loose elemental ward-stones from the sealed basement stairs.\n- Key Discovery: Defeating or capturing the Ochre Robe officer yields a wax-sealed dispatch confirming that the old Temple is merely a quarry for now—the cult's real fortress and excavation operate out of the Crater Ridge Mines near the frontier town of Rastor, eight days west in the Lortmil foothills.",
        },
        {
          id: "rttoee-ch1-s6",
          kind: "dm-notes",
          title: "Chapter 1 Clues, Treasure & Road to Rastor",
          text: "Essential Clues Before Leaving Hommlet:\n1. The resurgent cult wears ochre and black vestments bearing a jagged spiral-and-eye motif—distinct from the old four-element banners.\n2. Someone resurrected or reclaimed the remains of Lareth the Beautiful from the Moathouse.\n3. Supply caravans and conscripted miners are being funneled west to Rastor and the Crater Ridge Mines.\n\nNotable Rewards: Geynor Ton's journal, Ochre Robe pass-medallions (useful for infiltration in Chapter 2), a +1 mace or wand of magic missiles from the Moathouse vault, and 600-900 gp in mixed coin and bounties from Burne and Rufus.\n\nOverland Hook: Canoness Y'dey or Burne supplies horses, travel rations, and a regional map marking the eight-day ride west along the Kron Hills toward Rastor.",
        },
        {
          id: "rttoee-ch1-s7",
          kind: "handout",
          title: "Handout: Chatrilon Unosh's Hommlet Rumor Sheet",
          text: "WHISPERS OVERHEAD AT THE WELCOME WENCH (Roll 1d6 or share selectively):\n1. 'A winged blue terror dropped out of the clouds onto the old Moathouse last fortnight—scared the livestock half to death.' (True — Utreshimon)\n2. 'Master Dunrat at the mill takes wagonloads of iron picks and lamp oil after dark, yet never mills a bushel of extra grain.' (True — Cult supply leak)\n3. 'Watch your tongue around the barmaid Maridosen; she remembers every face and repeats what she hears to riders on the east road.' (True)\n4. 'Fishermen near Nulb saw pale figures in ochre robes carrying lanterns across the ruined Temple courtyard.' (True)\n5. 'Burne and Rufus secretly struck a bargain with the old Temple priests to keep Hommlet rich.' (False)\n6. 'A merchant from the Lortmil foothills swears men are vanishing near a mining town called Rastor, eight days west.' (True)",
        },
        {
          id: "rttoee-ch1-s8",
          kind: "handout",
          title: "Handout: Intercepted Ochre Robe Dispatch",
          text: "SEALED IN BLACK WAX — RECOVERED FROM THE RUINED TEMPLE:\n'Brother Geynor — Cease waiting for the dragon to depart the Moathouse. Salvage the ward-stones from the old surface nave and withdraw west to Rastor at once. The Champion has risen and now inspects the Crater Ridge works personally. The four sectors are nearly dug to the Fane, and the Elder Elemental Eye demands every shovel and blade before the next dark moon. Burn this parchment upon reading.'",
        },
        {
          id: "rttoee-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Moathouse Upper Ruins & Dungeon Excavation",
          text: [
            "       N        MOATHOUSE UPPER RUINS           DUNGEON LEVEL",
            "       ^        ~~~~~~~~~~~~~~~~~~~~~           (Below Courtyard)",
            "                ~ +------+  +-----+ ~",
            "                ~ | M3   |  | M4  | ~        +--------+  +--------+",
            "                ~ |Tower |  |Well | ~        | M10    #  | M9     |",
            "                ~ +---#--+  +--=--+ ~        |Exhumed |  |Geynor's|",
            "                ~     |             ~        |Shrine  |  |Sanctum |",
            "   +------+     ~ +---+-----------+ ~        +----#---+  +---#----+",
            "   | M1   |=====# | M2 Courtyard  | ~             |          |",
            "   |Cause-|     ~ |  Utreshimon   = ~        +----+----------+----+",
            "   | way  |     ~ |  Dragon Roost | ~        | M7 Ghoul Crypts    |",
            "   +------+     ~ +---------------+ ~        +----#----------+----+",
            "                ~~~~~~~~~~~~~~~~~~~~~             |          |",
            "                                             +----+---+  +---+----+",
            "   Legend: ~ = Moat   # = Door/Gate          | M6     #  | M5     |",
            "           = = Bridge / Stairs / Shaft       | Gnoll  |==| Entry  |",
            "           M4 Well drops near M8 Shaft       |Barracks|  | Stairs |",
            "           M8 Earth Shaft branches east      +--------+  +---#----+",
            "              off M7 toward cult dig                         | [M8]",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Rastor and the Crater Ridge Mines (Levels 6-9)
    // =========================================================================
    {
      title: "Rastor and the Crater Ridge Mines",
      order: 2,
      levelRange: "6-9",
      location: "Crater Ridge Mines",
      description:
        "Eight days west of Hommlet in the rugged Lortmil foothills sits Rastor, a grim frontier mining settlement quietly throttled by cult enforcers and rumors of Lareth the Beautiful's return. Beyond the ash-choked rim yawns the Crater Ridge Mines—a colossal subterranean mega-dungeon split into four warring elemental sectors (Air, Earth, Water, and Fire) guarding the descent to the Temple of All-Consumption.",
      sections: [
        {
          id: "rttoee-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Rim of the Crater",
          text: "Cold mountain wind scours the jagged volcanic lip above Rastor, carrying the tang of sulfur and coal smoke. Below, crooked timber roofs huddle around muddy mine tracks while armored watchmen linger beside every tavern door. Across the wide black bowl of the crater, a dozen torchlit mine adits gape along the inner cliff wall, echoing with the distant clatter of ore carts and the dull rhythm of iron picks.",
        },
        {
          id: "rttoee-ch2-s2",
          kind: "dm-notes",
          title: "Rastor Frontier Town & Lareth's Return",
          text: "Starting Level: 6. Rastor is a lawless, paranoid boomtown serving as the cult's surface supply depot. Locals avoid eye contact with armed strangers, fearing retaliation from mine overseers.\n\nKey Locations & Hooks:\n- The Crooked Lantern Tavern: Miners drink heavily and whisper about vanished crews and hooded priests paying in stamped obsidian tokens (Persuasion or Intimidation DC 14 to learn shift change times and which adits are lightly watched).\n- Assay House & Smithy: Overcharged supplies, though a sympathetic dwarven smith quietly repairs gear and warns that kinsmen have been press-ganged into the Earth dig.\n- Sightings of Lareth: Witnesses describe a hauntingly handsome figure in black-and-ochre armor escorted by fanatical guards—Lareth the Beautiful, resurrected as the cult's field champion. He passes through Rastor to inspect ore shipments before retreating deep into the Temple.\n- Infiltration Angle: Wearing recovered Ochre Robes or bearing pass-tokens lets the party bluff past outer mine checkpoints (Deception DC 15) to reconnoiter the rail hub before open fighting erupts.",
        },
        {
          id: "rttoee-ch2-s3",
          kind: "dm-notes",
          title: "Crater Ridge Mines — Alert Dynamics & Central Hub (C1-C4)",
          text: "Run Crater Ridge Mines as a living garrison rather than isolated rooms. Track a Dungeon Alert Level (0 to 3):\n- Alert 0 (Routine): Standard guards, open rail switches, unready spellcasters.\n- Alert 1 (Suspicious): Missing patrols noticed; double sentries at C1 and C2, horn-bearers ready.\n- Alert 2 (Lockdown): Iron portcullises dropped between sectors; bugbear/gnoll response squads arrive in 1d4+1 rounds when combat breaks out.\n- Alert 3 (Full Mobilization): Rival priests temporarily halt squabbling to hunt intruders; party must retreat to Rastor or hidden crater caves to let heat cool.\n\nCentral Mine Areas:\n- Area C1 (South Crater Adit & Guardhouse): Fortified tunnel mouth with murder holes, a light ballista, and tripwire bells (Perception DC 15 to spot; Thieves' Tools DC 14 to disarm).\n- Area C2 (Central Rail Turntable): Massive iron track hub linking all four elemental wings. Loaded ore carts can be shoved down sloped rails as improvised battering rams (Dex DC 15 or 4d6 bludgeoning + prone).\n- Area C3 (Conscript Barracks & Slave Pens): Houses captive prospectors and dwarven miners under earth-acolyte whips. Freeing them yields accurate sketches of the Earth and Water corridors—or sparks a riot that drops Alert Level by 1 elsewhere.\n- Area C4 (Mine Overseer's Office): Contains shift rosters, elemental faction tallies, and an iron pass-ring stamped with the Elder Eye.",
        },
        {
          id: "rttoee-ch2-s4",
          kind: "dm-notes",
          title: "Air Sector (A1-A3) & Earth Sector (E1-E3)",
          text: "Air Sector (Southern Upper Galleries — Chasms & Wind):\n- Area A1 (Howling Span): Narrow stone catwalks crossing an 80-foot subterranean gorge. Sudden cyclonic gusts force Strength saves (DC 14) or shove combatants 10 feet toward the drop.\n- Area A2 (Aeromancer Roost): Patrolled by invisible stalkers, winged scouts, and Air Temple fanatics casting thunderwave, gust of wind, and lightning bolt along the bridges.\n- Area A3 (Shrine of the Screaming Gale): Holds wind-carved chime idols and a locked coffer of lightning javelins and silvered scrolls.\n\nEarth Sector (Western Deep Workings — Stone & Attrition):\n- Area E1 (Braced Tunnel & Deadfall Trap): Heavily timbered gallery rigged with a collapsing ceiling trigger (Investigation DC 15 to detect; Dex DC 15 for 5d6 bludgeoning and restrained).\n- Area E2 (Basilisk Quarry): Earth cult acolytes, troglodyte laborers, and domesticated basilisks chisel raw obsidian; bound earth elementals emerge from the walls to flank casters.\n- Area E3 (Ochre Vault & Earth Altar): Commanded by stubborn, defensive Earth priests who bitterly resent the Fire Temple's aggressive land-grabs. Clever heroes can pose as messengers or forge a temporary truce (Deception/Persuasion DC 16) to pit Earth against Fire.",
        },
        {
          id: "rttoee-ch2-s5",
          kind: "dm-notes",
          title: "Water Sector (W1-W3) & Fire Sector (F1-F3)",
          text: "Water Sector (Northern Flooded Sumps — Aquatic Ambush):\n- Area W1 (Sluice Gate & Flood Trap): Subterranean canal with a hidden winch (Perception DC 15) that floods the entry corridor with freezing surge water (Str DC 15 or swept back 30 feet).\n- Area W2 (Submerged Docks): Waist-deep dark water (difficult terrain) prowled by kuo-toa skirmishers and scrags (aquatic trolls) that drag wounded targets beneath the surface.\n- Area W3 (Tidal Font & Mercenary Hall): Water priests scheme against the Fire faction; their hired troll and bugbear chieftains are mercenary-minded and can be bribed or provoked into defecting (Persuasion DC 15 + 300 gp or proof of Fire treachery).\n\nFire Sector (Eastern Magma Forges — Dominant Military Wing):\n- Area F1 (Cinder Gates): Soot-blackened iron doors guarded by fire-resistant zealots and salamander spearmen.\n- Area F2 (Pyrohydra Pit & Magma Trench): A multi-headed pyrohydra lurks beside a glowing lava channel (3d6 fire damage on contact; cold damage suppresses head regrowth). Narrow walkways reward ranged focus and forced movement.\n- Area F3 (Forge of the Cinder Priests): High-ranking Fire Doomdreamers oversee weapon forging and guard the obsidian key-sigil that unlocks the deep spiral descent into the Outer Fane.",
        },
        {
          id: "rttoee-ch2-s6",
          kind: "dm-notes",
          title: "Faction Politics, Rest Tactics & Chapter 2 Milestones",
          text: "Surviving the Mega-Dungeon:\n- Encourage hit-and-run delves: clearing one wing, looting its pass-tokens, and falling back to a concealed crater hollow or sympathetic Rastor cellar prevents total attrition.\n- Cold War Leverage: Fire is actively encroaching on Earth and bullying Water. Planting a Fire Temple banner at an Earth ambush site or leaking patrol schedules triggers genuine skirmishes that thin cult numbers by 25-30%.\n\nMilestones:\n- Level 7: After breaking the central mine garrison (C1-C4) or neutralizing two elemental sectors.\n- Level 8: After defeating the Pyrohydra and Fire Forge leadership or dismantling all four sector shrines.\n- Level 9: Upon unlocking the sealed obsidian descent beneath the central mine hub and crossing into the Temple of All-Consumption.",
        },
        {
          id: "rttoee-ch2-s7",
          kind: "handout",
          title: "Handout: Crater Ridge Mine Shift Ledger",
          text: "OVERSEER'S SHIFT LOG — CRATER RIDGE EXCAVATION:\n- First Bell: Conscript crews report to Earth Gallery (West); double chains on the dwarves after last week's tunnel collapse.\n- Second Bell: Water Sumps (North) report kuo-toa patrols restless; tell the Fire priests to stop dumping slag into the northern drainage.\n- Third Bell: Air Chasm bridges (South) cleared for courier flight; signal twice with a blue lantern before crossing.\n- Midnight Bell: Sealed obsidian crates from Fire Forge (East) roll through Central Turntable straight to the Deep Stair. Do NOT inspect crates bearing the Jagged Spiral—Doomdreamers' orders.",
        },
        {
          id: "rttoee-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Crater Ridge Mines & Four Elemental Sectors",
          text: [
            "        N           CRATER RIDGE MINES (Mega-Dungeon)",
            "        ^                  +------------------+",
            "                           | W1-W3 WATER      |  ~~~ Flooded",
            "                           | Sumps & Docks    |  ~~~ Sluices",
            "                           +--------#---------+",
            "                                    |",
            "   +----------------+      +--------+---------+      +----------------+",
            "   | E1-E3 EARTH    |      | C2 Central Rail  |      | F1-F3 FIRE     |",
            "   | Basilisk Quarry#======#  Turntable Hub   #======# Magma Forges   |",
            "   | & Ochre Vault  |      |   (C3 Pens/C4)   |      | & Pyrohydra    |",
            "   +----------------+      +---#----+----#----+      +----------------+",
            "                               |         |",
            "                          +----+---+ +---+----+",
            "                          | C1     | | Deep   |==> (To Outer Fane)",
            "   (From Rastor Rim) ====># Adit   | | Stair  |    (Ch. 3 Descent)",
            "                          +--------+ +---+----+",
            "                                         |",
            "                           +-------------#----+",
            "                           | A1-A3 AIR SECTOR |  Chasms & Bridges",
            "                           +------------------+",
            "   Legend: # = Gate/Portcullis  = = Mine Rail / Stairs  ~ = Water",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — The Inner Temple (Levels 9-11)
    // =========================================================================
    {
      title: "The Inner Temple",
      order: 3,
      levelRange: "9-11",
      location: "Temple of All-Consumption",
      description:
        "Deep beneath the Crater Ridge Mines rises the Temple of All-Consumption—a monolithic black-basalt cathedral coiled around an impossible obsidian spire called the Black Spike. Across the fortified Outer Fane, the nightmare-warped Inner Fane, and the light-devouring Black Cyst, the heroes unmask the Elder Elemental Eye as Tharizdun the Chained God and confront his Doomdreamers, the resurrected Lareth, and High Priest Hedrack.",
      sections: [
        {
          id: "rttoee-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Threshold of All-Consumption",
          text: "The rough mine timbers end abruptly at a towering archway of polished black basalt that drinks your torchlight. A low, sub-audible thrumming vibrates in your teeth and armor plates. Beyond the threshold opens a vaulted cathedral of jagged pillars etched with broken spirals, while at the heart of the darkness a needle-like obsidian tower—the Black Spike—pierces straight into the cavern ceiling like a splinter driven into the world's bone.",
        },
        {
          id: "rttoee-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, The Tharizdun Reveal & Madness Hazards",
          text: "Starting Level: 9. Here the elemental disguise falls away completely: the four elemental cults were merely recruiting fronts manipulated by the Doomdreamers, mad clerics of Tharizdun (the Chained God of entropy and cosmic unmaking).\n\nRegional Hazard — Whispers of the Chained God:\n- Attempting a long rest inside the Outer or Inner Fane without magical warding (such as Leomund's Tiny Hut, Hallow, or consecrated ground) triggers invasive dreams of void and chains. Each resting character must succeed on a DC 15 Wisdom save or awaken with 1 level of exhaustion and a roll on the Short-Term Madness table.\n- Arcane casters notice divination spells aimed at the Black Cyst return distorted static unless cast at 5th level or higher.\n\nMilestones: Advance to level 10 upon breaching the Inner Fane and defeating Lareth or the Outer Fane lieutenant; advance to level 11 upon breaking the Black Cyst's defenses and activating the obsidian rift into the Fire Node.",
        },
        {
          id: "rttoee-ch3-s3",
          kind: "dm-notes",
          title: "The Outer Fane — Perimeter Courts & Barracks (O1-O5)",
          text: "The Outer Fane is a hardened military buffer separating the Crater Ridge labor force from the Doomdreamers' true rituals.\n\n- Area O1 (Hall of the Jagged Eye): Wide basilica entry flanked by arrow slits and a floor-etched Entropy Glyph (Investigation DC 16 to spot; Con save DC 16 or take 5d8 necrotic damage and suffer disadvantage on attacks for 1 minute).\n- Area O2 (Barracks of the Zealous): Discipline-hardened bugbear veterans, gnoll pack lords, and earth acolytes commanded by a Tharizdun Cult Lieutenant. They fight in tight shield-walls while clerics layer Spirit Guardians and Hold Person.\n- Area O3 (Interrogation Cells & Deserter Cage): Holds a bruised elemental priest who finally realized the Doomdreamers intend to annihilate reality—including their own followers. Freeing him earns Inner Fane patrol passwords and a warning about the bound beholder in the central nave.\n- Area O4 (Reliquary & Vestment Vault): Stores ceremonial censers, spiral keys, and scrolls of Greater Restoration and Protection from Energy.\n- Area O5 (Bronze Double Gates): Massive warded doors leading into the Inner Fane. Unlocked cleanly with a Triad pass-sigil, or forced via coordinated Thieves' Tools (DC 18) while defenders fire from upper galleries.",
        },
        {
          id: "rttoee-ch3-s4",
          kind: "dm-notes",
          title: "The Inner Fane & The Black Spike (I1-I5)",
          text: "Inside the Inner Fane, geometry feels faintly wrong—floors tilt subtly toward the central Black Spike, and shadows stretch away from light sources.\n\n- Area I1 (Nave of Entropy): Cavernous inner sanctum patrolled by a bound beholder floating 30 feet aloft, sweeping its central antimagic cone across spellcasters while summoned gricks and earth elementals pin melee heroes behind obsidian pillars.\n- Area I2 (Lareth's Sanctum): Lareth the Beautiful—resurrected as the Champion of Elemental Evil—holds court amid black velvet banners. Colder and scarred by necrotic rebirth, he opens with enchantment/necrotic control spells while fanatic bodyguards flank. He recognizes Hommlet's banners and mocks the heroes' nostalgia.\n- Area I3 (Scriptorium of the Doomdreamers): Shelves of mad, spiral-bound liturgies. An Arcana or Religion check (DC 16) deciphers the grand scheme: the cult is channeling elemental energy into the Fire Node to shatter the prison of Imix and crack Tharizdun's cosmic chains.\n- Area I4 (Chambers of Hedrack & The Triad): High Priest Hedrack (veteran survivor of the original Temple) and senior Doomdreamer clerics oversee node alignment. Hedrack fights with ruthless efficiency—casting Blade Barrier, Flame Strike, and Banishment—and attempts to flee toward the Black Cyst or Fire Node if dropped below 30% HP.\n- Area I5 (The Spiral Ascent): Narrow, unrailed obsidian stair coiling around the Black Spike toward the freezing core of the temple.",
        },
        {
          id: "rttoee-ch3-s5",
          kind: "dm-notes",
          title: "The Black Cyst & Rift to the Fire Node (I6-I8)",
          text: "Nested inside the heart of the Black Spike lies the Black Cyst—a light-devouring pocket of bitter cold and negative energy.\n\n- Area I6 (Antechamber of Stillness): Non-magical flames shrink to dim pinpricks; unnatural cold forces a DC 15 Constitution save every 10 minutes without cold protection (3d6 cold damage on failure). Wraiths and entropic shadows drift through the obsidian walls to ambush stragglers.\n- Area I7 (Altar of the Unbound Eye): Three black crystal resonance pillars feed siphoned elemental fury into a hovering orb of void. Destroying the pillars (AC 16, 45 HP each, vulnerable to thunder/force) or inverting their runes (Arcana DC 17) disrupts the cult's power surge and strips Imix's defenders of reinforcements in Chapter 4.\n- Area I8 (Rift to the Fire Node): A jagged tear of roaring orange flame framed by smoking obsidian chains. Passing through hurls the party directly into the extradimensional Fire Node demiplane.",
        },
        {
          id: "rttoee-ch3-s6",
          kind: "dm-notes",
          title: "Boss Tactics, Counterplay & Preparation for the Fire Node",
          text: "Running the Marquee Threats:\n- Bound Beholder (I1): Keep it moving between pillars and force the party to choose between scattering (avoiding clustered eye rays) or ducking inside the antimagic cone to neutralize magical hazards.\n- Lareth the Beautiful (I2): Play him as theatrical yet lethal—he targets lightly armored casters first and uses terrain bottlenecks to split the group.\n- High Priest Hedrack (I4): Never fights alone; pair him with two Doomdreamer acolytes running Counterspell/Dispel Magic and melee escorts. If he escapes into Chapter 4, let him reappear guarding the West Planar Anchor (N4).\n\nEssential Loot & Prep: Seed 3-4 Potions of Fire Resistance, a Ring of Fire Resistance or Mantle of Spell Resistance, and scrolls of Banishment or Protection from Energy inside Hedrack's vault (I4) and the Scriptorium (I3) so the party has fair tools for the blistering Fire Node ahead.",
        },
        {
          id: "rttoee-ch3-s7",
          kind: "handout",
          title: "Handout: Doomdreamer Liturgy of the Elder Elemental Eye",
          text: "TRANSLATED FROM OBSIDIAN TABLETS IN THE INNER FANE:\n'Air, Earth, Water, Fire—four blind hounds pulling on one leash. Let the lesser zealots quarrel over their petty shrines while their fury feeds the Black Spike. When the Fire Node swells and the Prince of Cinder breaks his cage, the world's skin shall split from crater to sea. Through that burning wound, the Chained One shall wake, and all creation shall be unmade in silence. Glory to the Elder Elemental Eye; glory to Tharizdun.'",
        },
        {
          id: "rttoee-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Outer Fane, Inner Fane & Black Cyst",
          text: [
            "        N         TEMPLE OF ALL-CONSUMPTION",
            "        ^          +-----------------------+",
            "                   | I6-I8 BLACK CYST      |  * = Fire Node Rift",
            "                   | [I6 Cold]->[I7 Altar] |",
            "                   |            [I8 Rift* ]|",
            "                   +-----------=-----------+",
            "                               | (I5 Spiral)",
            "   +------------+  +-----------+-----------+  +------------+",
            "   | I2 Lareth's#  | I1 INNER FANE NAVE    #  | I4 Hedrack |",
            "   |  Sanctum   |  |  [Black Spike Core]   |  | & Triad    |",
            "   +------------+  |   (Bound Beholder)    |  +-----#------+",
            "                   +-----------#-----------+        |",
            "                               | (O5 Gates)   +-----+------+",
            "   +------------+  +-----------+-----------+  | I3 Doom-   |",
            "   | O3 Cells & #  | O1-O2 OUTER FANE      #  | dreamers   |",
            "   | O4 Vault   |  |  Courts & Barracks    |  | Scriptorium|",
            "   +------------+  +-----------=-----------+  +------------+",
            "                               ^ (From Crater Ridge Mines)",
            "   Legend: # = Barred Door  = = Spiral/Entry Stair  * = Planar Rift",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — The Fire Node (Levels 11-14)
    // =========================================================================
    {
      title: "The Fire Node",
      order: 4,
      levelRange: "11-14",
      location: "Fire Node",
      description:
        "Stepping through the obsidian rift, the heroes enter the Fire Node—a blistering extradimensional cavern adrift in elemental flame where chained basalt bridges span rivers of white-hot magma. As Doomdreamer arch-priests channel the Unbinding ritual to shatter Imix's prison and trigger a four-prince convergence over the restored surface Temple, the party must break the planar anchors, confront the Prince of Evil Fire, and seal Tharizdun's breach before reality burns.",
      sections: [
        {
          id: "rttoee-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Heart of the Fire Node",
          text: "A furnace gust hammers your faces as the obsidian rift snaps shut behind you. Jagged islands of black basalt float above a churning ocean of incandescent magma, linked by sagging iron-chain bridges that groan under their own heat. Across the ember-choked caldera, a colossal pillar of living flame thrashes inside four smoking black chains while robed Doomdreamers chant in a rising chorus that shakes the stone beneath your boots.",
        },
        {
          id: "rttoee-ch4-s2",
          kind: "dm-notes",
          title: "Planar Hazards, Survival Rules & Unbinding Countdown",
          text: "Starting Level: 11. Advance to level 12 after neutralizing the outer anchors, level 13 before the final convergence, and level 14 upon sealing the breach.\n\nFire Node Environmental Rules:\n- Blistering Heat: Creatures lacking fire resistance or magical cooling must make a Constitution save (DC 13, increasing by +1 per hour) or suffer 1 level of exhaustion.\n- Magma Sea & Lava Vents: Falling into magma deals 6d10 fire damage immediately and at the start of each turn. Unstable basalt ledges erupt with geysers on initiative count 20 (Dex DC 15 for 3d6 fire damage).\n- Ash Haze: Drifting cinder clouds lightly obscure vision beyond 60 feet.\n\nUnbinding Ritual Clock (6 Segments):\n- Start the clock at 1/6 when the party arrives. Taking a short rest inside the Node advances the clock by 1; destroying each Planar Anchor (N4 and N5) reverses the clock by 1 and weakens Imix's final encounter.\n- If the clock reaches 6/6 before the party storms the Crucible (N6), Imix breaks free at full power and pulls echoes of the other elemental princes toward the surface breach.",
        },
        {
          id: "rttoee-ch4-s3",
          kind: "dm-notes",
          title: "Entry Crag, Chain Bridge & Cinder Bastion (N1-N3)",
          text: "- Area N1 (Entry Crag & Return Rune): Scorched basalt spur bearing the glowing return circle back to the Black Cyst. Guarded by two fire elemental myrmidons and an efreeti or elite salamander warden ordered to slaughter anyone emerging from the rift.\n- Area N2 (Shattered Chain Bridge): A 10-foot-wide suspended iron walkway spanning a 60-foot magma drop. Mid-crossing, fire-cult evokers and flying elementals harass the party, attempting to shove combatants over the edge (Athletics/Acrobatics DC 16) or sever support shackles (AC 17, 30 HP).\n- Area N3 (Cinder Bastion): Forward ritual redoubt manned by Doomdreamer war-clerics and bound earth/fire elementals. Defeating them secures a stone table engraved with a planar diagram showing how the West Ashen Spire (N4) and East Slag Cistern (N5) stabilize Imix's Crucible.",
        },
        {
          id: "rttoee-ch4-s4",
          kind: "dm-notes",
          title: "The Two Planar Anchors — Ashen Spire & Slag Cistern (N4-N5)",
          text: "Breaking these twin anchors is optional if the party rushes straight to the Crucible, but heavily rewards tactical thoroughness:\n\n- Area N4 (Ashen Spire — West Anchor): A 40-foot obsidian needle channeling raw elemental fire into Tharizdun's Unbinding weave. Defended by High Priest Hedrack (if he escaped Chapter 3) or a senior Doomdreamer Lieutenant alongside salamander honor guards. Shattering the focus crystal (AC 17, 80 HP, immune to fire) or succeeding on three DC 17 Arcana/Religion checks snaps the western chain—stripping Imix of 1 Legendary Resistance and silencing his lair magma surge.\n- Area N5 (Slag Cistern — East Anchor): A bubbling basalt basin where earth acolytes channel Ogrémoch's weight to keep the planar rift open. Guarded by two earth elementals and a cult geomancer. Collapsing the basin's rune-ring (Athletics DC 17 or Dispel Magic DC 17) severs the earth tether and prevents Ogrémoch's aspect from manifesting inside the Crucible.",
        },
        {
          id: "rttoee-ch4-s5",
          kind: "dm-notes",
          title: "Imix's Prison & The Unbinding Crucible (N6-N7)",
          text: "- Area N6 (The Crucible of Chains): A vast hexagonal basalt arena ringed by lava falls. Four towering bronze-and-obsidian braziers anchor smoking chains around the central fire-pillar holding Imix, Prince of Evil Fire.\n- Area N7 (The Unbinding Climax): As the party charges across the bridge, the remaining Doomdreamer arch-priests sacrifice themselves to shatter the final shackle. Imix erupts into the arena—joined by earth acolytes and, if the East Anchor (N5) still stands, an earthen manifestation of Ogrémoch or a half-dragged fungal echo of Zuggtmoy tearing through the strained planar membrane.\n- Boss Tactics & Alternate Victory: Imix fights aggressively—sweeping the arena with searing flame waves, teleporting between magma pools, and summoning fire elementals to punish clustered casters. Emphasize the Crucible's mechanical win condition: heroes do not have to grind an archomental purely to 0 HP. Overloading or smashing all four ritual braziers (AC 18, 60 HP each, immune to fire; or Arcana/Religion DC 18 as an action to invert a brazier's polarity) collapses the planar tether, violently banishing Imix back to the Elemental Plane of Fire and snapping Tharizdun's Unbinding ritual shut.",
        },
        {
          id: "rttoee-ch4-s6",
          kind: "dm-notes",
          title: "Archomental Convergence Finale & Campaign Epilogue",
          text: "Optional Mythic Wave — The Restored Surface Temple:\n- If the DM runs the full convergence climax (matching the final encounter template), collapsing the Fire Node hurls the party back through the imploding rift onto the ruined nave of the original Temple of Elemental Evil. For one desperate, cinematic clash, manifestations of Olhydra, Yan-C-Bin, and a half-formed aspect of Zuggtmoy converge over the dying breach—giving the heroes a legendary final stand to slam the planar lock closed forever.\n\nEpilogue & Rewards:\n- With the Fire Node shattered and the Black Spike crumbling into inert ash, Tharizdun's cosmic prison holds fast for another age.\n- Hommlet, Verbobonc, and the lords of the Flanaess celebrate the party with titles, land grants, and relics rescued from the vault. End on a quiet, classic Greyhawk note: deep beneath the collapsed Crater Ridge rubble, a single obsidian sliver still hums faintly in the dark.",
        },
        {
          id: "rttoee-ch4-s7",
          kind: "handout",
          title: "Handout: Planar Anchor & Unbinding Ritual Codex",
          text: "FIELD NOTES DECIPHERED FROM THE INNER FANE SCRIPTORIUM:\n1. The Fire Node floats upon living magma; do not cross without fire-warding magic or cooling draughts.\n2. Two outlying anchors—the West Ashen Spire and East Slag Cistern—feed Imix's prison and stabilize the breach. Break them first to weaken the Prince of Fire and bar his elemental kin from the Crucible.\n3. In the Crucible itself, four obsidian braziers bind the summoning weave. Invert their runes or shatter all four pylons to snap the rift shut and hurl Imix back to his native plane before Tharizdun's chains crack.",
        },
        {
          id: "rttoee-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — The Fire Node & Imix's Crucible",
          text: [
            "        N            THE FIRE NODE (Magma Demiplane)",
            "        ^            ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "                     ~   +---------------------+   ~",
            "                     ~   | N6-N7 CRUCIBLE OF   |   ~",
            "                     ~   | CHAINS (Imix Prison)|   ~",
            "                     ~   | [B1]  *IMIX*  [B2]  |   ~",
            "                     ~   | [B3]  Altar   [B4]  |   ~",
            "                     ~   +----------=----------+   ~",
            "   +-------------+   ~              |              ~   +-------------+",
            "   | N4 ASHEN    |===#======+-------+-------+======#===| N5 SLAG     |",
            "   | SPIRE       |   ~      | N3 Cinder     |      ~   | CISTERN     |",
            "   | (West Anchor|   ~      |   Bastion     |      ~   | (East Anchor|",
            "   +-------------+   ~      +-------=-------+      ~   +-------------+",
            "                     ~              | (N2 Chain Bridge)",
            "                     ~      +-------=-------+      ~",
            "                     ~      | N1 Entry Crag |      ~",
            "                     ~      |  *Return Rift |      ~",
            "                     ~      +---------------+      ~",
            "                     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "   Legend: ~ = Magma Sea  = = Chain Bridge  [B1-B4] = Ritual Braziers",
          ].join("\n"),
        },
      ],
    },
  ];
}
