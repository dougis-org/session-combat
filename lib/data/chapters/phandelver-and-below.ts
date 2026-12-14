import type { TemplateChapter } from "../../types";

/**
 * Full 8-chapter DM guide structure for Phandelver and Below: The Shattered Obelisk (PaBtSO).
 * Preserves exact canonical order (1-8), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function pabtsoChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Goblins at the Gates (Levels 1-2)
    // =========================================================================
    {
      title: "Goblins at the Gates",
      order: 1,
      levelRange: "1-2",
      location: "Goblin Ambush, Triboar Trail",
      description:
        "Hired by dwarf prospector Gundren Rockseeker to escort a mining-supply wagon from Neverwinter to Phandalin, the party discovers Gundren and his bodyguard Sildar Hallwinter ambushed along the Triboar Trail. Tracking the Cragmaw raiders to their hillside hideout pits the heroes against flood traps, scheming sub-chief Yeemik, and bugbear boss Klarg—while planting early hints of strange, psionically mutated goblins stalking the region.",
      sections: [
        {
          id: "pabtso-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Ambush on the Triboar Trail",
          text: "Half a day east of the High Road, the rutted wagon track dips between steep, bramble-tangled embankments. Ahead, two saddled riding horses lie collapsed across the dirt with black-fletched shafts protruding from their flanks, still breathing raggedly beside torn saddlebags and an empty leather map tube. The birdsong cuts off all at once as twigs snap in the brush on both sides of the road.",
        },
        {
          id: "pabtso-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Psionic Foreshadowing & Milestones",
          text: "Starting Level: 1. Dwarf entrepreneur Gundren Rockseeker hired the party in Neverwinter (10 gp each on delivery) to drive a supply wagon to Elmina Barthen at Barthen's Provisions in Phandalin. Gundren rode ahead with Lords' Alliance warrior Sildar Hallwinter to attend to a major discovery.\n\nPaBtSO Foreshadowing: Seed the later Far Realm arc early. Among Cragmaw graffiti or captive chatter, mention uncanny 'pale-eyed, long-skulled goblins' (the Sawplee tribe) spotted skulking near Phandalin with humming violet charms. You can also mention dwarf historian Gwyn Oresong traveling from Neverwinter to study strange black-stone relics in the hills.\n\nLevel-1 Survival Tip: Klarg's critical hits and surprise goblin arrows can drop 1st-level heroes instantly. Telegraph hazards clearly, allow the felled horses to be stabilized (Medicine DC 10), and reward stealth or negotiation.\n\nMilestone: Advance to level 2 upon rescuing Sildar Hallwinter and clearing (or surviving) Cragmaw Hideout.",
        },
        {
          id: "pabtso-ch1-s3",
          kind: "dm-notes",
          title: "Triboar Trail Ambush & Forest Traps",
          text: "- The Ambush: Four Cragmaw goblins hide in the thickets (two shortbow skirmishers, two scimitar rushers). Investigating the horses and drag marks (Investigation or Survival DC 10) confirms two riders were hauled north into the trees. The last surviving goblin tries to flee up the narrow trail.\n- Captive Interrogation: A captured goblin (Intimidation or Persuasion DC 10) confesses that bugbear chief Klarg ordered the ambush for 'the Spider,' that Gundren and his map were already sent to King Grol at Cragmaw Castle, and that Sildar is still held in the nearby cave. If pressed about local rumors, the goblin shudders about 'weird purple-glowing goblins' stealing shiny black rocks near town.\n- The 5-Mile Trail: Tracking requires Survival DC 10. Two traps guard the approach:\n  1. Snare Trap: Perception DC 15 to spot; triggers a Dex save DC 10 or hoists the victim upside down (restrained; rope AC 10, 1 HP).\n  2. Camouflaged Pit: Perception DC 15 to notice; 10 ft. deep, Dex save DC 10 or fall for 1d6 bludgeoning damage.",
        },
        {
          id: "pabtso-ch1-s4",
          kind: "dm-notes",
          title: "Cragmaw Hideout — Outer Caves, Kennel & Overpass (Areas 1–5)",
          text: "A cold stream issues from a 20-ft.-high hillside cave mouth (Area 1), flanked by a narrow dry bank to the east.\n- Area 2 (Goblin Blind): Dense briars across the stream conceal 2 goblin sentries watching the mouth. Neutralizing them quietly stops them from running to Area 7.\n- Area 3 (Wolf Kennel): Three hungry wolves chained to an iron stake snarl at intruders. Calming them takes Animal Handling DC 15 (DC 10 with rations); if provoked, they tug the rod loose over two rounds (Str DC 10 then DC 15). A 30-ft. natural chimney at the rear climbs directly into Klarg's Cave (Area 8; Athletics DC 10, 1d6 fall damage per 10 ft. on failure).\n- Area 4 (Steep Passage): Loose scree slopes up toward Area 6; careless movement causes a noisy rockslide (Dex save DC 10 or 1d6 bludgeoning).\n- Area 5 (Overpass): A rickety timber bridge spans 20 ft. above the main stream tunnel. One goblin sentry watches the water below and shouts to Area 7 if intruders appear.",
        },
        {
          id: "pabtso-ch1-s5",
          kind: "dm-notes",
          title: "Cragmaw Hideout — Yeemik's Den, Twin Pools & Klarg (Areas 6–8)",
          text: "- Area 6 (Goblin Den): Smoky cavern split into a lower floor and a 10-ft. ledge where 6 goblins and ambitious sub-chief Yeemik (12 HP) hold a battered Sildar Hallwinter (1 HP, bound). If losing, Yeemik drags Sildar to the cliff edge (a 10-ft. drop deals 1d6 damage, knocking Sildar to 0 HP) and offers to trade the captive for Klarg's head. Yeemik tries to extort extra coin afterward unless cowed (Intimidation DC 12).\n- Area 7 (Twin Pools Cave): Three goblins tend two rock-dammed pools feeding the stream. If warned by Area 2 or 5, they topple one dam (and the second next round), sending a roaring wave down the tunnel to Area 1 (Dex save DC 10 to grab a wall or Str save DC 15 to resist being swept to Area 1 for 1d6 bludgeoning and knocked prone).\n- Area 8 (Klarg's Cave): Firelit chamber stacked with stolen Lionshield Coster crates. Klarg (bugbear, 27 HP), his wolf Ripper, and 2 goblins hold the ledge. Climbing the Area 3 chimney grants surprise; noisy frontal entry lets Klarg ambush with Surprise Attack (+2d6 damage). Klarg flees down the chimney if Ripper falls or he drops below 10 HP. Loot: Lionshield goods (50 gp reward from Linene Graywind), 600 cp, 110 sp, 2 potions of healing, and a 40 gp jade frog.\n- Sildar's Briefing: Once healed, Sildar explains the Rockseeker brothers located the lost Wave Echo Cave, asks the party to escort him to Phandalin (50 gp), and mentions he is searching for missing Lords' Alliance wizard Iarno Albrek.",
        },
        {
          id: "pabtso-ch1-s6",
          kind: "handout",
          title: "Handout: Gundren Rockseeker's Supply Contract",
          text: "FREIGHT AGREEMENT — NEVERWINTER TO PHANDALIN\nEmployer: Gundren Rockseeker | Recipient: Elmina Barthen (Barthen's Provisions)\nCompensation: 10 gp per escort upon intact delivery of one ox-drawn wagon.\n\nManifest: 12 sacks flour, 4 casks salted pork, 2 kegs stout ale, 24 mining picks, iron crowbars, shovels, and hooded lanterns.\n\n[Scrawled across the bottom margin:]\n\"Meet me and Sildar at Elmina's shop once you roll in. My brothers and I uncovered something bigger than a silver strike—drinks are on me!\"",
        },
        {
          id: "pabtso-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Cragmaw Hideout (Areas 1–8)",
          text: [
            "     N          CRAGMAW HIDEOUT (Areas 1-8)           Legend:",
            "     ^                                                ~ = Stream/Pool",
            " +---------------+     +-------------+                = = Bridge/Climb",
            " | 6 Goblin Den  |     | 7 Twin Pools|                # = Rock Dam",
            " | (Yeemik +     |     |  ~~~ # ~~~  +------+",
            " |  Sildar on    |     | (Flood Trap)|      |",
            " |  10ft ledge)  |     +----+~-------+  +---+---------+",
            " +---+-------+---+          |~          | 8 Klarg's   |",
            "     |       |        +-----+~------+   | Cave        |",
            "     |   +---+----+   | 5 Overpass  |   | (Klarg +    |",
            "     |   |4 Steep |===|  (Bridge)   |   |  Ripper +   |",
            "     |   |Passage |   +-----+~------+   |  Crates)    |",
            "     |   +---+----+         |~          +------+------+",
            "     |       |              |~                 = (30ft Chimney)",
            "     +-------+--------------+~          +------+------+",
            "                            |~          | 3 Kennel    |",
            "                      +-----+~--+-------+ (3 Wolves)  |",
            "                      | 1 Cave  | 2     +-------------+",
            "                      | Mouth ~ | Blind",
            "                      +---~-----+ (2 Goblins)",
            "                          v  Trail from Triboar Road",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Trouble in Phandalin (Levels 2-3)
    // =========================================================================
    {
      title: "Trouble in Phandalin",
      order: 2,
      levelRange: "2-3",
      location: "Phandalin",
      description:
        "Arriving in the frontier mining town of Phandalin, the heroes discover that a scarlet-cloaked gang called the Redbrands has been extorting merchants and murdering locals under the mysterious 'Glasstaff.' Investigating town rumors leads beneath ruined Tresendar Manor, where the party rescues captives, bargains with a mind-reading nothic, and unmasks missing wizard Iarno Albrek.",
      sections: [
        {
          id: "pabtso-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Frontier Tension in Phandalin",
          text: "Timber-framed shops and dusty wagon ruts cluster at the base of the Sword Mountains, ringed by older stone ruins overgrown with weeds. Near the eastern taphouse, four swaggering ruffians in crimson cloaks lean against the porch posts, eyeing your wagon with practiced menace while townsfolk hurry indoors and pull their shutters tight.",
        },
        {
          id: "pabtso-ch2-s2",
          kind: "dm-notes",
          title: "Phandalin Hub, Key NPCs & Early Obelisk Seeds",
          text: "- Barthen's Provisions: Run by Elmina Barthen (pays the 10 gp/hero wagon fee) and clerks Ander and Thistle. Elmina frets that Gundren's brothers Tharden and Nundro have not returned from the hills.\n- Stonehill Inn: Toblen and Trilena Stonehill share rumors of the Redbrands murdering woodcarver Thel Dendrar and abducting his family.\n- Lionshield Coster: Linene Graywind pays 50 gp for recovering her crates from Cragmaw Hideout.\n- Miner's Exchange: Shrewd Zhentarim agent Halia Thornton offers 100 gp for Glasstaff's elimination and correspondence.\n- Edermath Orchard: Retired drow adventurer Daran Edermath (Order of the Gauntlet) points the party toward Old Owl Well.\n- Shrine of Luck: Elf acolyte Sister Garaele (Harpers) asks the party to question banshee Agatha about Bowgentle's spellbook.\n- Alderleaf Farm: Halfling Qelline Alderleaf knows druid Reidoth in Thundertree; her son Carp spotted a secret tunnel in the woods below Tresendar Manor.\n- PaBtSO Seed: Introduce visiting dwarf scholar Gwyn Oresong at the Stonehill Inn examining odd, glossy black-stone wedges mortared into town landmarks (Barthen's well, the Shrine arch, the Miner's Exchange floor, and the Sleeping Giant bar)—foreshadowing Chapter 5's shard heists.",
        },
        {
          id: "pabtso-ch2-s3",
          kind: "dm-notes",
          title: "Street Clash & Redbrand Hideout West Wing (Areas 1–6)",
          text: "- Redbrand Ruffians: Four thugs confront the party near the Sleeping Giant (or patrol the main road). Capturing one reveals the secret cellar entrance beneath Tresendar Manor and the name 'Glasstaff.'\n- Area 1 (Cellar): Stone cistern hides a waterproof satchel (potion of healing, 50 gp, clean travel cloak). Secret door (Perception DC 15) in the east wall leads to Area 7.\n- Area 2–3 (Barracks & Trapped Hall): Three ruffians gamble in Area 2. Area 3 conceals a 20-ft.-deep camouflaged pit trap (Perception DC 15 to spot; Dex save DC 15 or 2d6 bludgeoning) with narrow 2-ft. side ledges.\n- Area 4 (Tresendar Crypts): Three animated skeletons attack anyone not wearing a red cloak or speaking the password. Holds three dusty sarcophagi.\n- Area 5 (Slave Pens): Two Redbrand guards watch Mirna Dendrar and her two children, Nils and Nars. Rescuing Mirna prompts her to reveal a hidden emerald necklace heirloom back in Thundertree.\n- Area 6 (Armory): Racks of spears, shortbows, and spare red cloaks useful for infiltration.",
        },
        {
          id: "pabtso-ch2-s4",
          kind: "dm-notes",
          title: "Redbrand Hideout — Crevasse, Bugbears & Glasstaff (Areas 7–12)",
          text: "- Area 8 (Crevasse): A chilly 20-ft.-deep fissure spans the cavern, bridged by two timber spans (the southern bridge is rigged to collapse under >50 lbs; Perception DC 15). A telepathic nothic lurks below, hoarding a chest with +1 longsword Talon, 160 sp, 120 gp, and 5 malachite gems. PaBtSO Flavor: The nothic's Weird Insight whispers eerie visions of 'purple-eyed goblins' and 'a singing black spire under the hills.' It can be bribed with fresh meat or secrets.\n- Area 9 (Guard Barracks): Three hulking bugbears (Mosk, Gral, and an ally) bully a terrified goblin named Droop (who faints or begs to guide the party if rescued). Mosk wears an eyepatch set with a 50 gp gemstone.\n- Area 10 (Common Room): Four drunk ruffians play knucklebones; easy to surprise or bluff with red cloaks.\n- Area 11–12 (Wizard's Workshop & Glasstaff's Quarters): Area 11 holds alchemical apparatus (invisibility potion brewing) and Iarno's rat familiar, which telepathically alerts him if the party enters from Area 7/11. Iarno Albrek ('Glasstaff', evil mage with Staff of Defense and scroll of Charm Person/Fireball) flees via the secret door in Area 12 toward Area 1 if warned; if cornered, he surrenders quickly rather than dying. Loot: Staff of Defense, Glasstaff's orders from the Spider, and 180 sp/130 gp.\n- Milestone: Advance to level 3 after clearing the Redbrand Hideout.",
        },
        {
          id: "pabtso-ch2-s5",
          kind: "handout",
          title: "Handout: The Spider's Orders to Glasstaff",
          text: "[Sealed in black wax bearing an eight-legged emblem, found on Iarno's desk]\n\nLord Albrek,\nMy scouts report strangers from Neverwinter meddling in Cragmaw affairs and asking after the Rockseeker dwarf. Keep Phandalin quiet by whatever force is required. If these outsiders carry a map or claim to know the cave's location, seize them alive and send word through the usual runners. Do not fail me—the Forge is nearly ours.\n— The Spider",
        },
        {
          id: "pabtso-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Redbrand Hideout (Areas 1–12)",
          text: [
            "     N        REDBRAND HIDEOUT (Tresendar Cellar)     Legend:",
            "     ^                                                # = Door",
            " +---------+  +---------+  +-----------+              S = Secret Door",
            " |12 Glas- |  |11 Work- |  | 9 Bugbear |              = = Stairs/Bridge",
            " | staff   #--#  shop   |  | Barracks  |              ~ = 20ft Crevasse",
            " +----S----+  +----#----+  +-----#-----+              X = Pit Trap",
            "      |            |             |",
            " +----+----+  +----+-------------+-----+",
            " | 1 Cellar|S=| 8 Crevasse Cavern      |",
            " | (Entry) |  |  ~~~~~~ (Nothic) ~~~~  |====> Carp's Forest Tunnel",
            " +----#----+  +----=------------+--=---+  (South bridge rigged!)",
            "      |            |            |",
            " +----+----+  +----+----+  +----+------+",
            " | 2 Guard |  | 7 Store |  |10 Common  |",
            " | Barracks|  |  Room   |  |  Room     |",
            " +----#----+  +----+----+  +-----------+",
            "      |            |",
            " +----+--X--+ +----+----+  +-----------+",
            " | 3 Trapped#-# 4 Crypts#--# 5 Pens    |",
            " |   Hall   | +----#----+  | (Dendrars)|",
            " +----------+ | 6 Armory|  +-----------+",
            "              +---------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — The Spider's Web (Levels 3-4)
    // =========================================================================
    {
      title: "The Spider's Web",
      order: 3,
      levelRange: "3-4",
      location: "Cragmaw Castle",
      description:
        "Searching for the hidden fortress of Cragmaw Castle to rescue Gundren Rockseeker, the party explores the Sword Coast wilderness—tackling side quests at Agatha's Lair, Old Owl Well, Wyvern Tor, and the dragon-haunted ruins of Thundertree—before assaulting the seven shattered towers of King Grol's stronghold to claim the map to Wave Echo Cave.",
      sections: [
        {
          id: "pabtso-ch3-s1",
          kind: "read-aloud",
          title: "Scene: The Seven Broken Towers",
          text: "Deep beneath the tangled canopy of Neverwinter Wood, seven cracked stone towers rise above a moss-choked mound. Splintered timber barricades plug the crumbled outer walls, crude goblin totems dangle from arrow slits, and a faint curl of cooking smoke drifts lazily into the grey sky.",
        },
        {
          id: "pabtso-ch3-s2",
          kind: "dm-notes",
          title: "Regional Side Quests & Wilderness Leads",
          text: "Use any of these sites to guide the party to Cragmaw Castle's coordinates:\n- Agatha's Lair (Conyberry): Offering Sister Garaele's jeweled comb with courtesy (Persuasion DC 10) earns one truthful answer from banshee Agatha (either Bowgentle's spellbook or Cragmaw Castle's location).\n- Old Owl Well: Red Wizard necromancer Hamun Kost camps with 12 zombies while excavating Netherese watchtower ruins. He trades directions for information from Agatha or clearing the Wyvern Tor orcs.\n- Wyvern Tor: Brughor Axe-Biter's warband (6 orcs and an ogre) raids Triboar Trail travelers; Townmaster Harbin Wester pays 100 gp for clearing them.\n- Ruins of Thundertree: Overgrown volcanic ruins inhabited by twig blights, ash zombies, giant spiders, and dragon cultists trying to recruit Venomfang (young green dragon in the eastern tower). Druid Reidoth (accompanied by her fox familiar in PaBtSO) offers shelter and knows the exact location of both Cragmaw Castle and Wave Echo Cave. Venomfang flees once reduced to half HP; treasure includes a battleaxe +1 Hew and Mirna's emerald necklace in the ruined herbalist shop.\n- PaBtSO Foreshadowing: During a wilderness travel watch, the party can stumble onto a freshly slain Cragmaw scout whose skull shows eerie psionic scorch marks, clutching a broken violet-etched goblin dagger.",
        },
        {
          id: "pabtso-ch3-s3",
          kind: "dm-notes",
          title: "Cragmaw Castle — Outer Towers, Traps & Shrines (Areas 1–9)",
          text: "- Area 1–2 (Main Entrance & Trapped Hall): Flanking arrow slits let 2 goblin archers fire on frontal approaches. A copper-bell tripwire behind the northern curtain (Perception DC 15) alerts Area 3 and 6.\n- Area 3–4 (Archer Post & Storeroom): Four hobgoblin/goblin defenders guard Area 3. Area 4 holds stolen provisions and a small keg of fine dwarven brandy.\n- Area 6 (Goblin Barracks): Four hobgoblins sharpen blades here; they rush to Area 14 if loud alarms sound.\n- Area 7 (Darkened Tower): A starving, enraged owlbear is penned inside behind a barred door. Releasing it toward the courtyard creates glorious chaos for clever parties.\n- Area 8–9 (Shrine of Maglubiyet & Grick Ruin): Area 8 houses goblin acolyte Lhupo and 2 goblins tending a bloodstained altar (bloodstained silver chalice, censer, and knife worth 260 gp total). Area 9 conceals a camouflaged grick clinging to the shadowed rafters.\n- Secret Entry: A canvas-draped postern breach on the north wall (Area 11, Perception DC 15) lets stealthy heroes bypass the main gate entirely.",
        },
        {
          id: "pabtso-ch3-s4",
          kind: "dm-notes",
          title: "Cragmaw Castle — Banquet Hall & King Grol's Quarters (Areas 10–14)",
          text: "- Area 10 (Banquet Hall): Seven goblins and cook Yegg brawl over tough meat. Heavy noise draws them into the corridors.\n- Area 14 (King Grol's Chambers): Bugbear King Grol (45 HP), his ferocious wolf Snarl, and Vyerith—a doppelganger disguised as a female drow envoy of the Spider—argue over the price for Gundren Rockseeker's map. Unconscious, beaten Gundren (1 HP) lies slumped in the corner.\n- Hostage & Tactics: If the heroes burst in loudly, Grol grabs Gundren as a shield while Vyerith tries to snatch the map from beneath Grol's mattress and flee through the northern escape route. If Vyerith cannot escape with the map, it attempts to burn or shred it—warn players visually so they can intervene!\n- Returning Patrol: As the party exits the castle, Targor Bloodsword's returning hobgoblin hunting party (4 hobgoblins and 2 wolves) can intercept them if the dungeon went too easily.\n- Rewards & Milestone: Rescuing Gundren and recovering the map (plus 220 sp, 160 ep, 3 potions of healing, and a scroll of Revivify/Silence) opens Wave Echo Cave. Advance to level 4.",
        },
        {
          id: "pabtso-ch3-s5",
          kind: "handout",
          title: "Handout: Gwyn Oresong's Field Sketch — Phandalin's Black Stones",
          text: "[Shared by dwarf scholar Gwyn Oresong before the trek to Wave Echo Cave]\n\nNotes on Anomalous Masonry in Phandalin:\n1. Barthen's Provisions well-curb, Miner's Exchange floor corner, Shrine of Luck keystone, and Sleeping Giant bar all contain matching wedges of non-native, glassy black stone.\n2. Tool marks indicate these pieces were shattered from a single monumental spire—likely Netherese in origin—centuries before Phandalin was settled.\n3. Local trappers report pale, long-skulled goblins sniffing around these four spots after midnight. Watch your backs once you return from the mines!",
        },
        {
          id: "pabtso-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Cragmaw Castle (Areas 1–14)",
          text: [
            "     N             CRAGMAW CASTLE (Areas 1-14)        Legend:",
            "     ^                                                # = Door",
            "                 [11 Postern Breach (Canvas)]         S = Curtain/Trap",
            "                             |",
            "     +---------+     +-------+-------+     +----------+",
            "     | 9 Grick |     |10 Banquet Hall|     |14 King   |",
            "     |  Ruin   #-----# (7 Goblins)   #-----#  Grol's  |",
            "     +----+----+     +---+-------+---+     |  Room    |",
            "          |              |       |         | (Gundren)|",
            "     +----+----+     +---#---+ +-+------+  +----#-----+",
            "     | 8 Shrine|     | 5     | |12 Guard|       |",
            "     |(Lhupo)  #-----# Hall  #-# Room   #-------+",
            "     +----+----+     +---#---+ +---+----+  +----#-----+",
            "          |              |         |       |13 Owlbear|",
            "     +----+----+     +---S---+ +---#----+  |  Tower   |",
            "     | 6 Hob-  |     | 2 Trap| | 3 Guard|  | (Area 7) |",
            "     | goblins #-----# Hall  #-# Post   |  +----------+",
            "     +---------+     +---#---+ +--------+",
            "                     | 1 Gate|  Area 4: Storeroom (W of 2)",
            "                     +---#---+  Fleeing Vyerith -> Area 11",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Wave Echo Cave (Levels 4-5)
    // =========================================================================
    {
      title: "Wave Echo Cave",
      order: 4,
      levelRange: "4-5",
      location: "Wave Echo Cave",
      description:
        "Guided by Gundren's recovered map, the heroes descend into the legendary lost mine of the Phandelver's Pact. Navigating booming subterranean tides, lingering undead, a flameskull-guarded smelter, and the spectator-watched Forge of Spells, the party confronts Nezznar the Black Spider in the Temple of Dumathoin—unaware that their victory coincides with an ancient psychic awakening beneath Phandalin.",
      sections: [
        {
          id: "pabtso-ch4-s1",
          kind: "read-aloud",
          title: "Scene: The Booming Heart of the Lost Mine",
          text: "A deep, rhythmic thrum vibrates through your boots every two minutes—the muffled roar of underground surf crashing against distant stone. Beyond the rope-hung entry pit, lantern-lit mining tunnels branch into vast pillared caverns scarred by five-hundred-year-old blast marks and littered with the dry bones of dwarves, gnomes, and orcs.",
        },
        {
          id: "pabtso-ch4-s2",
          kind: "dm-notes",
          title: "Mine Tunnels, Fungi Cavern & Wandering Threats (Areas 1–8)",
          text: "- Area 1 (Cave Entrance): A 20-ft. pit drops into the mine. Tharden Rockseeker's corpse lies camped near the lip wearing Boots of Striding and Springing; tracks lead deeper.\n- Area 2–5 (Mine Tunnels, Old Entrance & Assay Office): An ochre jelly oozes through Area 2 (splitting on slashing/lightning). Ten stirges cling to Area 3's ceiling. Area 5 holds ancient scales and ore ledgers.\n- Area 6–7 (South Barracks & Ruined Storeroom): Skeletons and ghouls patrol the south halls; the storeroom holds a locked strongbox (Thieves' Tools DC 15) with 110 gp and a scroll of Silence.\n- Area 8 (Fungi Cavern): Luminous mushrooms and dangerous puffball fungi fill the cavern. Disturbing puffballs releases a choking poison cloud (Con save DC 15 or 3d6 poison damage and poisoned for 10 minutes). Secret western ledge bypasses the worst patches.\n- Wandering Encounters: Roll d20 on rests (17–20 triggers stirges, ghouls, bugbear scouts, or ochre jelly).",
        },
        {
          id: "pabtso-ch4-s3",
          kind: "dm-notes",
          title: "Great Cavern, Smelter & Forge of Spells (Areas 9–15)",
          text: "- Area 9–10 (Great Cavern & Dark Pool): Seven ghouls prowl the bone-strewn pillars. In Area 10's deep pool lies a drowned orc/dwarf skeleton clutching +1 wand of magic missiles and 2 rubies (50 gp each).\n- Area 12 (Smelter Cavern): A towering blast furnace and waterwheel stand cold—guarded by a cackling flameskull and 8 zombies. Tactics: The flameskull opens with Fireball from high near the ceiling rafters and rejuvenates in 1 hour unless doused with holy water or targeted by Dispel Magic/Remove Curse.\n- Area 14 (Wizard's Quarters): Mormesk the wraith haunts this ruined study, guarding a pipe, platinum-inlaid jewelry, and a spellbook. He will bargain with heroes who agree to destroy the spectator in Area 15.\n- Area 15 (Forge of Spells): A pale green brazier flickers atop a stone pedestal, watched by a neurotic spectator summoned centuries ago. Persuasion or Deception (DC 15) can convince it its watch has ended. Touching a nonmagical weapon or armor to the green flame grants a +1 bonus for 1d12 hours. Treasure: Lightbringer (+1 mace, glows on command, extra radiant vs. undead) and Dragonguard (+1 breastplate, advantage vs. dragon breath).\n- PaBtSO Seed: While standing near the Forge, characters with high passive Perception (14+) hear a discordant metallic chime beneath the surf—as if distant obsidian pylons are answering the Forge's magic.",
        },
        {
          id: "pabtso-ch4-s4",
          kind: "dm-notes",
          title: "Temple of Dumathoin & The Spider's Last Stand (Areas 16–20)",
          text: "- Area 16 (Booming Cavern): Crashing subterranean tide surges every 2 minutes, drowning out whispers and stealth noise.\n- Area 18 (Collapsed Cavern): Five bugbears and a doppelganger dig toward the Forge; clearing them isolates Nezznar.\n- Area 19 (Temple of Dumathoin): Pillared hall dominated by a massive dwarven statue with two fake emerald eyes (prying them triggers a ceiling collapse—Dex save DC 15 or 4d10 bludgeoning). Nezznar the Black Spider lurks here with 4 giant spiders (plus surviving bugbears or doppelganger if alerted).\n- Boss Tactics: Nezznar casts Darkness or Invisibility, fires Web via his Spider Staff, and relies on giant spiders to pin melee heroes while casting Suggestion or Magic Missile. Capturing him yields answers about his interest in the Forge—and he admits strange psionic goblins drove his scouts out of several nearby tunnels.\n- Area 20 (Priests' Quarters): Holds bound, weakened Nundro Rockseeker, plus Nezznar's sack (190 ep, 130 gp, 15 pp, 9 gemstones, and a potion of healing).\n- Resolution & Milestone: Returning Nundro to Gundren secures a 10% share in the reopened mine. Advance to level 5—just in time for Phandalin's crisis in Chapter 5.",
        },
        {
          id: "pabtso-ch4-s5",
          kind: "handout",
          title: "Handout: Ancient Ledger of the Phandelver's Pact",
          text: "[Recovered near the Forge of Spells, etched on thin copper-backed vellum]\n\nYear of the Pact — Record of the Forgewardens:\n\"The Forge of Spells draws upon deep ley-currents beneath the Sword Mountains. Yet our elders warn against delving southwest toward the old Netherese ruin: the great black obelisk buried there was shattered on purpose to quiet whispers from beyond the stars. Never reunite its fallen stones.\"",
        },
        {
          id: "pabtso-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Wave Echo Cave (Areas 1–20)",
          text: [
            "     N            WAVE ECHO CAVE (Areas 1-20)         Legend:",
            "     ^                                                # = Door",
            " +----------+     +------------+     +-------------+  ~ = Water/Tide",
            " |19 Temple |     |18 Bugbear  |     |16 Booming   |  * = Forge Flame",
            " | (Nezznar)#-----#  Dig Site  #-----#  Cavern ~~~ |",
            " +----#-----+     +-----+------+     +------+------+",
            "      |                 |                   |",
            " +----+-----+     +-----+------+     +------+------+",
            " |20 Nundro |     |12 Smelter  |     |15 Forge of  |",
            " |  Prison  |     |(Flameskull)#-----#  Spells *   |",
            " +----------+     +-----+------+     +------+------+",
            "                        |                   |",
            " +----------+     +-----+------+     +------+------+",
            " |10 Dark   |     | 9 Great    |     |14 Mormesk's |",
            " | Pool ~~~ #-----#  Cavern    #-----#  Quarters   |",
            " +----------+     +-----+------+     +-------------+",
            "                        |",
            " +----------+     +-----+------+     +-------------+",
            " | 8 Fungi  #-----# 2-5 Mine   #-----# 1 Entry Pit |",
            " | Cavern   |     |  Tunnels   |     | (Tharden)   |",
            " +----------+     +------------+     +-------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Paths of the Dead (Levels 5-6)
    // =========================================================================
    {
      title: "Paths of the Dead",
      order: 5,
      levelRange: "5-6",
      location: "Phandalin Surrounds",
      description:
        "Returning to Phandalin as heroes of Wave Echo Cave, the party finds the town reeling from raids by psionically mutated Sawplee goblins who pried four glassy black obelisk shards from local landmarks and abducted several townsfolk. Aided by scholar Gwyn Oresong, the heroes investigate the crime scenes and storm Zorzula's Rest—an abandoned duergar outpost ruled by Ruxithid the Chosen—to rescue the captives and uncover the mind flayer conspiracy.",
      sections: [
        {
          id: "pabtso-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Phandalin Under Psychic Siege",
          text: "Smoke curls from a collapsed archway at the Shrine of Luck, and frantic townsfolk huddle in the square clutching improvised clubs. Deep gouge marks scar the stonework where heavy black wedges were wrenched free overnight, leaving a faint metallic hum that sets your teeth on edge. Gwyn Oresong hurries toward you, her satchel bursting with charcoal rubbings, shouting that wide-eyed goblins with glowing violet blades dragged neighbors toward the eastern crags.",
        },
        {
          id: "pabtso-ch5-s2",
          kind: "dm-notes",
          title: "Phandalin Shard Heists, Gwyn Oresong & Goblin Mischief",
          text: "- The Four Crime Scenes: Sawplee goblins raided four sites to rip out hidden Netherese obelisk shards:\n  1. Barthen's Provisions: Shard pried from the stone well/drum; goblin tracks smell of ozone.\n  2. Phandalin Miner's Exchange: Floor corner blasted open by telekinetic force; Halia is furious.\n  3. Shrine of Luck: Keystone yanked out, collapsing the arch; Sister Garaele tends wounded locals.\n  4. Sleeping Giant Taphouse: Shard torn straight out of the heavy timber bar.\n- Gwyn Oresong's Briefing: Gwyn identifies the stolen wedges as fragments of a shattered Netherese Obelisk capable of bending reality—and warns that the Sawplee goblins' elongated skulls and psychic powers point to mind flayer masters.\n- Goblin Mischief Tracker: After each crime scene investigated, roll a complication (arson attempt near Alderleaf Farm, Sawplee psi brawlers harassing Stonehill Inn, or a psychic-warded goblin ambush) to keep tension high. Interrogating a captured Sawplee or combining clues (Investigation/Survival DC 13) pinpoints their mountain fortress: Zorzula's Rest.",
        },
        {
          id: "pabtso-ch5-s3",
          kind: "dm-notes",
          title: "Zorzula's Rest — Upper Duergar Outpost (Areas Z1–Z11)",
          text: "An ancient basalt duergar bastion dug into a rocky spire east of Phandalin.\n- Area Z1 (Main Gate & Parapet): Arrow slits and crenellations manned by Sawplee goblin psi brawlers (telekinetic shoves and psychic blades). Arrogant and erratic—stealth or illusion works well.\n- Area Z2–Z3 (Vestibule & Mess Hall): Cluttered with looted Phandalin trinkets and off-duty Sawplee raiders sparring with sparks of purple energy.\n- Area Z4 (Bunkrooms & Mine Shaft Lift): Filthy goblin nests surround a heavy iron winch controlling the lift to the lower mines (Athletics or Tinker's Tools DC 13 to repair/operate).\n- Area Z5–Z6 (Latrines & Hot Springs): Sulfurous steam vents deal 1d6 fire/poison hazards if lingered in; a secret stone panel (Perception DC 15) bypasses the main hall.\n- Area Z7 (Duergar Forge): Abandoned smithy with an active bucket-conveyor belt and lingering undead/ashen hazards left by the outpost's original builders.\n- Area Z8–Z9 (Kitchen & Pantry): Houses Bessie, a caged giant badger abused by the goblins. Soothing and freeing her (Animal Handling DC 14) turns her into a fierce temporary ally.\n- Area Z10–Z11 (Captain's Quarters & Secret Vault): Contains a Murmuring Jar—a pulsing psionic relay leaking telepathic orders from mind flayer overlords—plus a hidden vault (Investigation DC 15) holding maps, treasure, and records of the stolen Phandalin shards.",
        },
        {
          id: "pabtso-ch5-s4",
          kind: "dm-notes",
          title: "Zorzula's Rest — Lower Mines & Indigo Sanctum (Areas Z12–Z20)",
          text: "- Area Z12–Z13 (Mining Level & Mine Carts): Rusted iron rails wind through echoing shafts; repairing a brake lever (DC 12) lets the party ride carts quickly past patrols.\n- Area Z14–Z16 (Crystal Cave, Strip Mine & Cess Pit): Uncanny purple crystals hum with Far Realm static. Area Z16's refuse pit harbors a hungry otyugh that ambushes careless looters (can be bribed with meat or bypassed along the rim).\n- Area Z17–Z18 (Shrine to Ilvaash/Ilsensine & Drilling Augur): A blasphemous tentacle-carved shrine stands beside a massive mechanical duergar drilling augur used to bore toward the Underdark.\n- Area Z19 (Sanctum Crossing): A psychic-warded threshold (Arcana DC 15 or breaking the crystal conduits to open safely; tripping it blasts intruders with 3d6 psychic damage, Int save DC 14 half).\n- Area Z20 (Indigo Sanctum — Boss Fight): Ruxithid the Chosen (psionically empowered goblin warlord with flight, psychic blasts, and mind-shielding) commands a corrupted duergar Shield Guardian and 2 Sawplee psi brawlers. Tactics: Ruxithid stays airborne behind cover while the Shield Guardian absorbs half his damage—target the guardian's amulet or disrupt Ruxithid's concentration.\n- Aftermath & Milestone: Defeating Ruxithid shatters the psychic compulsion over surviving goblins, frees the captive Phandalin villagers held in the side cells, and reveals Underdark maps pointing toward Talhundereth. Advance to level 6.",
        },
        {
          id: "pabtso-ch5-s5",
          kind: "handout",
          title: "Handout: Sawplee Psionic Glyph Rubbing & Shard Ledger",
          text: "[Charcoal rubbing taken from the Murmuring Jar alcove in Z10]\n\nSPIRAL RUNE TRANSLATION (by Gwyn Oresong):\n\"Four small wedges taken from the surface village—delivered down the deep shaft. Three great pillars remain in the old stone: the Mountain-Heart Temple (Talhundereth), the Dead-Dwarf Vault (Crypt of the Talhund), and the Crossroads of Chains (Gibbet Crossing). Bring all seven to Illithinoch before the stars align for Ilvaash.\"",
        },
        {
          id: "pabtso-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Zorzula's Rest (Upper & Lower Levels)",
          text: [
            "     N          ZORZULA'S REST (Areas Z1-Z20)         Legend:",
            "     ^                                                # = Door / Gate",
            " [UPPER OUTPOST]                 [LOWER MINES]        = = Lift / Stairs",
            " +--------+  +--------+          +--------+  +------+ S = Secret Door",
            " |Z10 Capt|  |Z8-Z9   |          |Z20     |  |Z17-18| ~ = Hot Spring",
            " |& Jar   #--#Kitchen |          |Indigo  #--#Shrine|",
            " +---S----+  |(Bessie)|          |Sanctum |  |&Drill|",
            "     |       +---#----+          |(Ruxith)|  +--#---+",
            " +---+----+  +---+----+          +--------+     |",
            " |Z11Vault|  |Z7 Forge|          +--------+  +--#---+",
            " +--------+  +---#----+          |Z16 Cess|  |Z14-15|",
            "                 |               |(Otyugh)#--#Crystl|",
            " +--------+  +---#----+  +-----+ +--------+  +--#---+",
            " |Z6 Hot  |S-|Z4 Bunks|==|Lift |                |",
            " |Springs~#--#& Winch |  |=====+========+-------+",
            " +--------+  +---#----+                 |",
            "             +---+----+          +------+-----+",
            "             |Z2-Z3   |          |Z12-Z13     |",
            "             |MessHall|          |Mine Carts  |",
            "             +---#----+          +------------+",
            "             |Z1 Gate |",
            "             +---#----+  Mountain Trail -> Phandalin",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — The Shattered Obelisk (Levels 6-8)
    // =========================================================================
    {
      title: "The Shattered Obelisk",
      order: 6,
      levelRange: "6-8",
      location: "Talhundereth",
      description:
        "Racing against mind flayer fanatics to prevent the reassembly of the Netherese Obelisk, the party delves into three interconnected Underdark strongholds—the corrupted dwarven temple of Talhundereth, the haunted Crypt of the Talhund, and the notorious crossroads of Gibbet Crossing—to secure three 50-pound obelisk fragments before the cult claims them.",
      sections: [
        {
          id: "pabtso-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Gates of the Mountain-Heart Temple",
          text: "Twin basalt doors forty feet tall dominate the cavern wall, carved into the likeness of a jagged peak cradling a faceted stone heart. One valve hangs slightly ajar, breathing cold air laced with ozone and faint choral whispers. Across the flagstones, fresh dragged bootprints mingle with slick, three-toed tracks leading deeper into the gloom.",
        },
        {
          id: "pabtso-ch6-s2",
          kind: "dm-notes",
          title: "Chapter Overview — Racing for Three Obelisk Fragments",
          text: "Goal: Locate and secure three massive (~50 lb. each) Netherese obelisk fragments hidden across three dungeon sites:\n1. Talhundereth (Area T21 — Worship Hall)\n2. Crypt of the Talhund (Area P18 — Ore-Cart Vault)\n3. Gibbet Crossing (Area G25 — Vault behind the Mud-Slick Tower)\n\nShard Count Tracker: Keep tally of how many fragments the party successfully secures versus any seized by mind flayer agents. Every shard the fanatics obtain strengthens their ritual defenses in Chapter 8.\n\nMilestones: Advance to level 7 after completing two of the three dungeon sites, and to level 8 once all three fragments have been resolved and the route to Illithinoch is uncovered.",
        },
        {
          id: "pabtso-ch6-s3",
          kind: "dm-notes",
          title: "Talhundereth — Corrupted Temple of Dumathoin (Areas T1–T21)",
          text: "An ancient subterranean temple to Dumathoin overrun by mutated Cult of the Obelisk fanatics.\n- Areas T1–T3 (Entrance & Pillared Halls): Mountain-heart doors open into vandalized galleries patrolled by warped human cultists.\n- Areas T4–T10 (Quarters, Sparring Hall & Armory): Traps (poison needles/pressure plates DC 15), mischievous dust mephits, and forgotten dwarven gear.\n- Areas T11–T17 (Kitchens, Library & Statues): Features a defaced statue of Dumathoin (restoring or honoring it grants a subtle blessing), awakened earth elementals, and rival drow vanguard scouts poking through the ruins—social parties can ally briefly with or bluff the drow.\n- Areas T18–T20 (Procession Hall & Gemstone Puzzle Door): A concentric gemstone lock requires aligning carved mountain facets (Investigation or Religion DC 15, or matching clues from T11–T17) to avoid psychic feedback traps.\n- Area T21 (Worship Hall — Fragment #1): The Cult of the Obelisk guards the first 50-lb. fragment alongside an Encephalon Cluster (a floating mass of pulsing Far Realm tissue that spawns fleshy gemmules and blasts psychic energy). Focus fire on the Cluster before it swarms the backline.",
        },
        {
          id: "pabtso-ch6-s4",
          kind: "dm-notes",
          title: "Crypt of the Talhund — Hauntings & Rotating Sanctum (Areas P1–P18)",
          text: "Located beneath/adjacent to Talhundereth, this sacred dwarven necropolis uses a Crypt Hauntings mechanic: characters who show reverence to Dumathoin (leaving offerings, speaking prayers, leaving burials intact) gain spectral guidance; desecrating tombs triggers hostile hauntings and curses.\n- Areas P1–P4 (Landing & Ghostly Halls): Guarded by regenerating crypt undead (fire damage halts regeneration).\n- Area P5 (Watery Cavern): Flooded subterranean chamber prowled by a multi-headed hydra and a water weird lurking beneath the ripples.\n- Areas P6–P10 (Reliquaries & Tombs): Houses a stern clay golem guardian and friendly deep gnome historian Rivibiddle, who shares invaluable lore about the crypt's rotating mechanism and the obelisk's origins.\n- Areas P11–P15 (Rotating Sanctum): A mechanical lever puzzle rotates central stone segments to align passages into the General's Tomb and hidden gemstone caches.\n- Areas P16–P18 (Architect's Tomb & Fragment #2): Haunted corridors test dwarven devotion before opening into P18, where the second obelisk fragment sits concealed inside an iron mining cart protected by glyph wards (Arcana/Investigation DC 16).",
        },
        {
          id: "pabtso-ch6-s5",
          kind: "dm-notes",
          title: "Gibbet Crossing — Underdark Crossroads & Qunbraxel (Areas G1–G25)",
          text: "Once a neutral trading crossroads for duergar, deep gnomes, and drow, now seized by rogue mind flayer Qunbraxel and its grimlock thralls.\n- Areas G1–G6 (Approaches & Cage Workshop): Duergar-forged collapsible mithral cages and a chained devil named Vithar willing to trade dungeon intelligence for freedom (Insight DC 15 reveals its treacherous wording).\n- Areas G7–G12 (Depleted Mines): Stalactite-choked tunnels infested with ropers and blind grimlock patrols linking back toward Talhundereth.\n- Areas G13–G14 (Svirfneblin Quarters & Mud-Slick Tower): Deep gnome enclave blocked by the Mud-Slick Tower—a wedge-shaped magical barrier sealing the inner vaults. Shrinking it requires discovering its command word or applying special mineral gravel found in the gnome quarters.\n- Areas G15–G22 (Drow Delegation & Hazard Halls): Features House Asfadiel's shrine (and a scheming yochlol), followed by basilisk-petrified galleries and toxic subterranean molds.\n- Areas G23–G25 (Killing Hall & Vault — Fragment #3): Qunbraxel (mind flayer) and grimlock guards camp outside the vault, frustrated by the barrier. Tactics: Qunbraxel opens with Mind Blast and attempts to Levitate out of melee while grimlocks grapple stunned targets. Defeating Qunbraxel secures Fragment #3 and yields a psychic trail map straight to Illithinoch.",
        },
        {
          id: "pabtso-ch6-s6",
          kind: "handout",
          title: "Handout: Gwyn Oresong's Obelisk-Shard Dossier",
          text: "EXPEDITION BRIEF — THE SEVEN SHARDS OF PHANDELVER\nCompiled by Gwyn Oresong, Historian of Neverwinter\n\n- Origin: Ancient Netherese arcanists erected a reality-warping obelisk beneath the Sword Mountains; dwarven elders shattered it into seven pieces to prevent its misuse.\n- Surface Shards (4): Stolen from Phandalin by Sawplee raiders and funneled underground.\n- Deep Shards (3): Still resting in Talhundereth, the Crypt of the Talhund, and Gibbet Crossing.\n- Warning: Townsfolk in Phandalin are beginning to suffer vivid violet nightmares and uncanny physical changes. Retrieve the deep shards before the mind flayers complete their convergence!",
        },
        {
          id: "pabtso-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Talhundereth & Deep Shard Sites",
          text: [
            "     N       TALHUNDERETH & CONNECTED SITES           Legend:",
            "     ^                                                # = Door / Lock",
            " [TALHUNDERETH]                   [CRYPT OF TALHUND]  = = Deep Stairs",
            " +---------+  +------------+      +-----------+       * = Obelisk Shard",
            " |T21 Hall |  |T18-20 Gem  |      |P18 Vault* |       ~ = Hydra Pool",
            " |(Cluster)|#-#Puzzle Door |      |(Ore Cart) |",
            " | Shard * |  +-----+------+      +-----#-----+",
            " +---------+        |                   |",
            "              +-----+------+      +-----#-----+",
            "              |T11-17 Lib  |      |P11-15 Rot.|",
            "              |& Dumathoin |      |  Sanctum  |",
            "              +-----+------+      +-----#-----+",
            "                    |                   |",
            " +---------+  +-----+------+      +-----#-----+  +------------+",
            " |T4-T10   #--#T1-T3 Entry |======|P1-P5 Pool~#--#P6-10 Rivib.|",
            " |Quarters |  +-----+------+      +-----------+  +------------+",
            " +---------+        | (Underdark Tunnel -> Gibbet Crossing)",
            "              +-----+------+  +----------+  +-----------------+",
            "              |G1-G12 Mines#--#G13-14 Mud#--#G23-25 Qunbraxel |",
            "              |(Ropers)    |  |Slick Twr |  | & Shard Vault * |",
            "              +------------+  +----------+  +-----------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — Into the Underdark (Levels 8-10)
    // =========================================================================
    {
      title: "Into the Underdark",
      order: 7,
      levelRange: "8-10",
      location: "Underdark",
      description:
        "Returning briefly to a Phandalin visibly warping under Far Realm corruption, the party descends into the deep Underdark to assault Illithinoch—an alien mind flayer enclave whose gaze-activated doors and infected Elder Brain guard a shimmering planar rift. Striking an uneasy bargain with undead alhoon Oshundo and fighting through biological horror labs, the heroes breach the gateway into the Far Realm.",
      sections: [
        {
          id: "pabtso-ch7-s1",
          kind: "read-aloud",
          title: "Scene: Threshold of Illithinoch",
          text: "Ribbed arches of glossy violet-black stone curve fourteen feet overhead, veined with pale bioluminescent sap that pulses like a slow heartbeat. Ahead, a seamless stone slab bears no hinges or handles—yet the moment your eyes settle upon it, the door glides silently aside while an invisible clash of bronze cymbals reverberates painfully inside your skull.",
        },
        {
          id: "pabtso-ch7-s2",
          kind: "dm-notes",
          title: "Phandalin Far Realm Transformation Tracker & Descent",
          text: "- Phandalin Transformation Tracker: Before descending, show the stakes in Phandalin across three escalating stages:\n  * Stage 1 (Psychic Drift): Townsfolk share identical dreams of a violet spire; wildlife grows extra eyes or translucent scales.\n  * Stage 2 (Physical Mutation): Exposed locals develop faint luminescent veins, whispered telepathy, or involuntary tentacular spasms; several more villagers vanish overnight.\n  * Stage 3 (Convergence): Reality frays near the four former shard sites—gravity hiccups and Far Realm spores drift like snow.\n- Underdark Descent: Navigating the deep caverns toward Illithinoch takes 2–3 days of treacherous travel (Survival DC 15; hazards include psychic spore clouds, cloakers, or mind-flayer scouting parties). Gwyn Oresong provides protective psychic-dampening charms or healing supplies before the party leaves.\n- Milestones: Advance to level 9 upon infiltrating Illithinoch's inner sanctums, and to level 10 when crossing the Far Realm Gateway at chapter's end.",
        },
        {
          id: "pabtso-ch7-s3",
          kind: "dm-notes",
          title: "Illithinoch — Living Architecture & Outer Enclave (Areas X1–X8)",
          text: "- Enclave Traits: Ceilings stand 14 ft. high. Handleless stone doors open automatically when looked at, emitting a jarring mental cymbal-clash unpleasant to non-illithids. Throughout the dungeon, a Far-Realm-infected Elder Brain monitors psychic disturbances and periodically whispers temptations.\n- Area X1–X2 (Entry Gallery & Reception Hall): Guarded by fanatic minions Shalghast and Ulthundul alongside thrall sentries. They attempt to pin intruders in crossfire while alerting deeper chambers.\n- Areas X3–X6 (Thrall Pens, Scribe Vaults & Spore Corridors): Holding cells with mutated Underdark prisoners, psychic glyphs (Arcana DC 16 to disable alarm pulses), and patrolling intellect devourers.\n- Area X7 (Voalsh's Lounge — Oshundo the Alhoon): Occupied by Oshundo, an undead mind flayer wizard studying glowing memory crystals to map Underdark ley lines. Roleplay Opportunity: Oshundo despises the fanatics' reckless devotion to Ilvaash and fears the infected Elder Brain. With Persuasion or Insight (DC 15), Oshundo shares a safe route past the Elder Brain's strongest wards and reveals that the three fanatic leaders—Chishinix, Hashutu, and Voalsh—have already crossed into the Far Realm.",
        },
        {
          id: "pabtso-ch7-s4",
          kind: "dm-notes",
          title: "Illithinoch — Experimentation Labs, Feeding Pool & Rift (Areas X9–X15)",
          text: "- Area X10 (Experimentation Chamber): Overseen by mind flayer flesh-shaper Ahooshathan, surrounded by glass vats of ceremorphosis experiments and aberrant flesh-horrors. Smashing the stasis vats creates difficult terrain of caustic brine (Dex save DC 15 or 2d6 acid).\n- Area X11 (Feeding Pool): A brackish reservoir watched by aberrant zealots and human cultists tending captive creatures and terrified Phandalin abductees. Rescuing survivors here provides crucial morale and intel.\n- Area X12–X14 (Brine Pool of the Infected Elder Brain): The swollen, purple-veined Elder Brain floats in a sunken basin, lashing intruders with Psychic Link and Mind Blast while fanatic guards defend the catwalks. Parties following Oshundo's bypass can skirt the upper gallery with Stealth (DC 16) rather than fighting the Elder Brain head-on.\n- Area X15 (The Far Realm Gateway): A jagged tear in reality floats above a ritual dais, bleeding violet lightning and alien starlight. Rear-guard mind flayer fanatics and thralls fight to seal the portal behind their masters. Defeating them lets the heroes leap through into the Endless Void (Chapter 8).",
        },
        {
          id: "pabtso-ch7-s5",
          kind: "handout",
          title: "Handout: Oshundo's Memory-Crystal Transcript",
          text: "[Psychic impressions projected from a violet quartz cylinder in Area X7]\n\n\"The three Clairvoyants—Chishinix of the Whispering Head, Hashutu of the Seeking Hands, and Voalsh of the Winged Disc—have forsaken the Grand Design for the Elder Evil Ilvaash. They haul the obelisk's resonance into the Endless Void to remake Phandalin in the Far Realm's image. Cross the rift, shatter their ritual at Ilvaash's Anima, and sever the godlet's tether before the surface world dissolves.\"",
        },
        {
          id: "pabtso-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — Illithinoch Enclave (Areas X1–X15)",
          text: [
            "     N          ILLITHINOCH ENCLAVE (Areas X1-X15)    Legend:",
            "     ^                                                # = Gaze Door",
            "                                 +---------------+    ~ = Brine Pool",
            "                                 | X15 Far Realm |    * = Planar Rift",
            "                                 |  Gateway  *   |    S = Oshundo Path",
            "                                 +-------#-------+",
            "                                         |",
            " +--------------+  +-------------+  +----#----------+",
            " | X10 Flesh    |  | X11 Feeding |  | X12-14 Elder  |",
            " | Lab (Ahoo.)  #--#  Pool  ~~~  #--#  Brain ~~~~~  |",
            " +------+-------+  +------+------+  +-------S-------+",
            "        |                 |                 |",
            " +------+-------+  +------+------+  +-------+-------+",
            " | X7 Voalsh's  |  | X3-X6 Thrall|  | Upper Gallery |",
            " | Lounge       #--#  Cells &    #--+ (Bypass Path) |",
            " | (Oshundo)    |  |  Corridors  |  +---------------+",
            " +--------------+  +------+------+",
            "                          |",
            "                   +------#------+",
            "                   | X1-X2 Entry |  <-- From Deep Underdark",
            "                   | (Shalghast) |      (14ft ceilings, cymbal doors)",
            "                   +-------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 8 — The Netherese Obelisk (Levels 10-12)
    // =========================================================================
    {
      title: "The Netherese Obelisk",
      order: 8,
      levelRange: "10-12",
      location: "Illithinoch",
      description:
        "Beyond Illithinoch's planar rift lies the Endless Void—a surreal Far Realm archipelago of floating crystal domes, biological spires, and dream-warped islands. After rescuing the remaining captive townsfolk of Phandalin across the Briny Maze, the heroes storm Ilvaash's Anima to defeat the three mutated Mind Flayer Clairvoyants, break the Netherese Obelisk ritual, and survive the wrath of the Refraction of Ilvaash.",
      sections: [
        {
          id: "pabtso-ch8-s1",
          kind: "read-aloud",
          title: "Scene: Adrift in the Endless Void",
          text: "Your stomach lurches as stone gives way to a boundless expanse of violet mist and drifting bioluminescent brine. Impossible islands hang suspended in the abyss—a shattered wizard's tower, a translucent crystal dome, a colossal coiled worm of living flesh—all orbiting a distant, jagged monolith of obsidian that crackles with blinding psychic lightning.",
        },
        {
          id: "pabtso-ch8-s2",
          kind: "dm-notes",
          title: "The Briny Maze — Floating Nodules & Captive Rescues",
          text: "Navigating between floating nodules uses shimmering psychic currents (Arcana or Survival DC 15 to steer cleanly; failure triggers Far Realm Psychic Storms, Int save DC 16 or 3d8 psychic damage and temporary confusion).\n- Priority Rescues (Missing Phandalin Townsfolk):\n  1. The Crystal Dome: Holds 4 captive villagers inside prismatic cells guarded by Shield Guardians and aberrant sentries.\n  2. Toppled Statue: Holds the remaining missing Phandalin prisoners amidst gravity-tilted ruins.\n- Optional Nodules (Run 2–3 for pacing & loot):\n  * Mire of Doubt: Illusory swamp ruled by scheming spirit nagas Valsyx and Charnyz who bargain riddles for safe passage.\n  * The Nematode: Living worm-tunnel lined with acidic membranes (Con/Dex saves DC 15) hiding potent planar consumables.\n  * Occluding Miasma: Blind fog-bank requiring sound/touch navigation to locate resonance keys.\n  * Wailing Battlefield: Stranded yugoloths (Nellik the nycaloth and Frevvik the mezzoloth) willing to be bribed or tricked into attacking mind flayer patrols.\n- Milestone: Advance to level 11 after rescuing the captives and reaching Ilvaash's Anima.",
        },
        {
          id: "pabtso-ch8-s3",
          kind: "dm-notes",
          title: "Ilvaash's Anima — The Three Mind Flayer Fanatics (Areas A1–A4)",
          text: "The ritual sanctum centers on the reassembled Netherese Obelisk, humming with Far Realm radiance across four interconnected platforms (A1–A4). The ritual's strength scales with how many obelisk fragments the fanatics claimed in Chapter 6—more shards mean extra lair surges (psychic pulses or summoned aberrations on Initiative 20).\n- The Three Elite Mind Flayer Clairvoyants:\n  1. Chishinix: Prophetic seer accompanied by a floating, violet-dripping severed head (acts like an encephalon gemmule) that chants maddening scripture imposing disadvantage on mental saves.\n  2. Hashutu: Deadly close-quarters assassin with 60-ft. blindsight and elongated hand-tentacles that grapple and disrupt spellcasters.\n  3. Voalsh: Battlefield controller hovering on a floating disc with massive tentacle-wings, raining Mind Blasts and telekinetic shoves toward the void.\n- Tactical Hook — Jealous Favoritism: Ilvaash plays favorites among its three high priests. Taunting one fanatic as 'less favored' (Persuasion/Deception/Intimidation DC 16) provokes reckless solo charges, breaking their coordinated formation.",
        },
        {
          id: "pabtso-ch8-s4",
          kind: "dm-notes",
          title: "Final Boss — Refraction of Ilvaash & Campaign Finale",
          text: "- Disabling the Obelisk: Once the three Clairvoyants fall (or during the climax via Arcana/Athletics checks DC 17 to crack the four ritual pylons in A1–A4), the Netherese Obelisk fractures in a blinding shockwave.\n- Enter the Refraction of Ilvaash: Enraged, Ilvaash manifests a titanic spectral avatar at the exit pool—a floating, luminous brain wreathed in razor-sharp tentacles and rending psychic claws.\n- Boss Tactics: The Refraction uses legendary actions to lash across the platforms, unleash psychic scream waves (Int save DC 17), and pull heroes toward the void's edge. Encourage players to use obelisk debris for cover, coordinate radiant/force bursts, and maintain Bless, Aura of Protection, or Intellect Fortress.\n- Resolution & Level 12: Shattering the Refraction collapses the Endless Void tether. The party and rescued villagers ride the closing gateway back to the Material Plane. Phandalin's Far Realm mutations reverse overnight, Gwyn Oresong records the heroes' triumph, and the party reaches level 12 as saviors of the Sword Coast.",
        },
        {
          id: "pabtso-ch8-s5",
          kind: "handout",
          title: "Handout: Illithinoch Ritual Diagram & Anima Tether Key",
          text: "[Etched on flexible psychic vellum seized from Voalsh's acolytes]\n\nCONVERGENCE OF THE SHATTERED OBELISK:\n- Four Pylons (A1–A4) anchor the Netherese Obelisk to Phandalin's ley lines.\n- Disrupting any pylon weakens Ilvaash's shield; breaking all four collapses the Far Realm bridge.\n- Exit Tether: Located at the northern Brine Pool beyond A4—cross immediately once the Refraction dissolves, before the Void seals forever.",
        },
        {
          id: "pabtso-ch8-map",
          kind: "dm-notes",
          title: "ASCII Map — Endless Void & Ilvaash's Anima (A1–A4)",
          text: [
            "     N         ENDLESS VOID & ILVAASH'S ANIMA         Legend:",
            "     ^                                                = = Psychic Tether",
            "   [BRINY MAZE NODULES]           [ILVAASH'S ANIMA]   * = Obelisk / Exit",
            " +-----------+  +-----------+     +---------------+   ~ = Brine Pool",
            " | Crystal   |  | Toppled   |     | Exit Pool ~ * |",
            " | Dome      |==| Statue    |     | (Refraction   |",
            " |(4 Captiv.)|  |(Captives) |     |  of Ilvaash)  |",
            " +-----+-----+  +-----+-----+     +-------=-------+",
            "       |              |                   |",
            " +-----+-----+  +-----+-----+     +-------+-------+",
            " | Mire of   |  | Wailing   |     | A4 Inner Dais |",
            " | Doubt     |==| Battlefld |     |   (Voalsh)    |",
            " +-----------+  +-----+-----+     +---=-------=---+",
            "                      |               |       |",
            " +-----------+        |       +-------+---+ +-+-------+---+",
            " | Nematode  |========+=======| A2 West   | | A3 East     |",
            " | / Miasma  |                |(Chishinix)#*#(Hashutu)    |",
            " +-----------+                +-------+---+ +-+-------+---+",
            "                                      |       | (* Obelisk)",
            "                                  +---+-------=---+",
            "                                  | A1 Entry Arch | <-- From X15",
            "                                  +---------------+",
          ].join("\n"),
        },
      ],
    },
  ];
}
