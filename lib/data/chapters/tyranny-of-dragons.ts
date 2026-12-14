import type { TemplateChapter } from "../../types";

/**
 * Full 13-episode DM guide structure for Tyranny of Dragons (ToD —
 * Hoard of the Dragon Queen + The Rise of Tiamat).
 * Preserves exact canonical order (1-13), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function todChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // EPISODE 1 — Greenest in Flames (Levels 1-2)
    // =========================================================================
    {
      title: "Episode 1: Greenest in Flames",
      order: 1,
      levelRange: "1-2",
      location: "Greenest",
      description:
        "Arriving at the frontier trading town of Greenest at dusk, the heroes find it under siege by the Cult of the Dragon and the adult blue dragon Lennithon. Fighting their way to Greenest Keep, they undertake desperate night missions for Governor Nighthill before facing half-blue-dragon champion Langdedrosa Cyanwrath in an honorable duel at dawn.",
      sections: [
        {
          id: "tod-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Smoke Over the Greenfields",
          text: "Cresting the last grassy ridge above the Greenfields, you see the quiet market town of Greenest burning beneath a bruised twilight sky. Pillars of black smoke rise from thatched roofs, distant screams carry across the stream, and a colossal winged silhouette wheels above the stone keep—lightning crackling along its jaws as it dives.",
        },
        {
          id: "tod-ch1-s2",
          kind: "dm-notes",
          title: "Town Approach, Keep Defense & Night Missions",
          text: "Starting Level: 1. Pacing Warning: Greenest is a grueling single-night gauntlet; remind players that sneaking past larger raider bands is smart, and allow Short Rests inside the keep while Governor Tarbaw Nighthill and dwarf castellan Escobert the Red hand out healing potions.\n- Seek the Keep (Area G1): On the approach, the party encounters Linan Swift and her family fleeing 8 kobolds. Escorting them through the creek bed (Stealth DC 10 avoids 1d4 wandering cultist/kobold patrols) brings the party to the keep's barricaded gate.\n- The Old Tunnel (Area G2): Escobert unlocks a rusty iron grate leading from the keep cellar to the stream bank (lockpick DC 10 or Escobert's key). Two rats swarms lurk inside, and a patrol of 2 cultists and 6 kobolds passes the exit (Stealth DC 12 to wait them out).\n- Save the Mill (Area G3): Raiders feign burning the town mill to lure defenders into an ambush (1 cultist, 1 guard, 4 kobolds inside; Insight DC 12 notices the fire is damp straw). Holding the mill for 10 minutes until militia reliefs arrive saves the town's winter grain.",
        },
        {
          id: "tod-ch1-s3",
          kind: "dm-notes",
          title: "Sanctuary of Chauntea, Sally Port & Dragon Attack",
          text: "- Sanctuary (Area G4): Dozens of townsfolk are barricaded inside the stone Temple of Chauntea while raiders batter the front doors with a makeshift ram (1 dragonclaw, 2 cultists, 6 kobolds) and circle the back (Stealth DC 12 to reach the unlocked rear vestry). Priest Eadyan Falconmoon helps usher civilians out if the party creates a distraction or clears the rear patrol.\n- The Sally Port (Area G5): Raiders smash through the keep's western sally port (1 acolyte, 1 guard, 4 kobolds) while an ambush drake charges the courtyard. Escobert asks the heroes to seal the breach and hold until the gate is braced.\n- Dragon Attack (Keep Parapet): Around midnight, adult blue dragon Lennithon sweeps the battlements. He is bored and reluctant—he targets militia guards first and flees the instant he takes 24+ damage or suffers a critical hit. Never let his Lightning Breath TPK a level-1 party; telegraph his swoop so PCs can take cover behind merlons.",
        },
        {
          id: "tod-ch1-s4",
          kind: "dm-notes",
          title: "Dawn Duel with Cyanwrath & Milestones",
          text: "- Prisoner Interrogation: If the party captures a raider alive (Persuasion or Intimidation DC 12), they learn the army serves the Cult of the Dragon, led by 'Wearers of Purple' (Frulam Mondath and Rezmir), hauling loot south to a canyon camp.\n- Half-Dragon Champion (Area G6): At dawn, Langdedrosa Cyanwrath (half-blue-dragon veteran, CR 4) strides before the keep gates with Sergeant Markguth's family bound behind him and demands a single champion duel for their lives. Cyanwrath is honor-bound: if the PC champion falls, he deals one non-lethal flourish (or leaves them at 0 HP for allies to stabilize) and releases the hostages as promised.\n- Clues & Rewards: Nighthill pays 250 gp for defending the town and introduces Nesim Waladra, whose monk master Leosin Erlanthar vanished during the raid. Milestone: Advance to level 2 once dawn breaks and the raiders withdraw.",
        },
        {
          id: "tod-ch1-s5",
          kind: "handout",
          title: "Handout: Governor Nighthill's Defense Priorities",
          text: "Urgent Assignments from the Parapet of Greenest Keep:\n1. Open the Old Tunnel under the cellar to slip past the siege line.\n2. Capture a raider alive so we learn who commands this army and where they are camped.\n3. Rescue the townsfolk trapped inside the Temple of Chauntea east of the stream.\n4. Save the watermill before our winter grain stores burn.\nReward: 250 gp from the town treasury plus full supply and healing from the keep infirmary.",
        },
        {
          id: "tod-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Greenest Town & Keep (Areas G1–G6)",
          text: [
            "       N             GREENEST TOWN & KEEP               ~ = Stream",
            "       ^                                                # = Gate/Door",
            "  +---------+         ~~~ Stream ~~~         +--------+ = = Bridge",
            "  | G3 Mill |        ~              ~        | G4     |",
            "  | (Ambush)|=======~     Town       ~=======| Temple |",
            "  +---------+      ~     Square       ~      |Chauntea|",
            "                  ~                    ~     +--------+",
            "     West Road --~   +--------------+   ~-- East Road",
            "                ~    |  KEEP WALL   |    ~",
            "       [G5]     ~  +-+------#-------+-+  ~",
            "     Sally Port #==|  G1 Greenest     |  ~",
            "                ~  |     Keep         |  ~",
            "                ~  |  [G2 Tunnel]==+  |  ~",
            "                ~  +-------#-------+  |  ~",
            "                ~          |          +~~~ (Creek Exit)",
            "                ~    [G6 Dawn Duel]",
            "                ~     Open Meadow",
            "Legend: G1 Keep  G2 Old Tunnel  G3 Mill  G4 Temple  G5 Sally Port",
            "        G6 Cyanwrath's Duel Ground   South: Trail to Raiders' Camp",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // EPISODE 2 — Raiders' Camp (Levels 2-3)
    // =========================================================================
    {
      title: "Episode 2: Raiders' Camp",
      order: 2,
      levelRange: "2-3",
      location: "Cult Raider Camp",
      description:
        "Following the raiders' wagon ruts south into the hills, the party infiltrates a bustling horseshoe-canyon encampment swarming with cultists, mercenaries, and kobolds. Disguised or creeping under darkness, they gather intelligence on the Wearers of Purple and rescue Harper monk Leosin Erlanthar.",
      sections: [
        {
          id: "tod-ch2-s1",
          kind: "read-aloud",
          title: "Scene: The Horseshoe Canyon",
          text: "Past a narrow rocky defile flanked by watchtowers, the hills open into a steep-walled plateau dotted with dozens of cookfires and canvas pavilions. Kobolds haul crates past brawling mercenaries, while deeper toward a dark cave mouth in the sheer cliff face, larger tents bear banners of a five-headed dragon claw.",
        },
        {
          id: "tod-ch2-s2",
          kind: "dm-notes",
          title: "Trail Encounters — Stragglers & Rearguard Ambush",
          text: "- Following the Trail: The raiders left an obvious swathe of trampled grass and dropped loot heading south-southeast (no check needed). Governor Nighthill and Nesim Waladra ask the party to estimate the cult's strength, discover their objective, and rescue Leosin.\n- Stragglers (Area R1): Half a day out, 4 cultists and 8 kobolds bicker over a roasted hen beside a smoking campfire. Approaching quietly (Stealth DC 10) lets the party ambush them or bluff as fellow raiders (Deception DC 12) to learn the camp layout and passwords.\n- The Rearguard Ambush (Area R2): Two rocky outcrops flank a narrow pass 2 miles from the camp. Eight cultists and veteran mercenaries lurk on the ledges ready to roll boulders (Dex save DC 12 or 2d6 bludgeoning) while 2 scouts cover the road. Spotting the ambushers early requires Perception DC 13; climbing the rear slope (Athletics DC 12) turns the tables.",
        },
        {
          id: "tod-ch2-s3",
          kind: "dm-notes",
          title: "Infiltrating the Camp — Watchtowers, Tents & Cave Mouth",
          text: "Do NOT run the entire camp as a straight fight—there are over a hundred raiders here. Reward disguises (cult robes taken from stragglers, Deception DC 12), night stealth (Stealth DC 13), or creating a distraction.\n- Watchtower & Gate (Area R3): A timber tower overlooks the canyon neck. Guards challenge newcomers lazily; claiming to be latecomers from the Greenest raid works cleanly if PCs avoid kobold cliques.\n- Outer Mercenary Camp (Area R4): Divided by faction—human sellswords, kobold warrens, and cult initiates. Listening around campfires (Perception DC 12) reveals that 'Rezmir' (a towering black half-dragon) already departed north with the bulk of the gold, leaving Wearer of Purple Frulam Mondath in charge.\n- Inner Plateau & Command Tents (Area R5): Higher ground near the cliff cave. Guarded by dragonclaws and Cyanwrath's honor guard. Rezmir's and Mondath's pavilions sit here, alongside the cave entrance to Episode 3's Dragon Hatchery (heavily guarded during this episode).",
        },
        {
          id: "tod-ch2-s4",
          kind: "dm-notes",
          title: "Rescuing Leosin Erlanthar, Escape & Milestones",
          text: "- The Prisoner Stakes (Area R6): Leosin Erlanthar is lashed to a wooden X-frame near the center of the camp, battered and delirious, guarded by 4 cultists (2 awake, 2 dozing). Surprisingly, Leosin let himself be captured to study the cult from within—he insists on taking his notes before leaving.\n- Alarm & Escape: If the alarm horn blows, Frulam Mondath orders a lockdown and dispatches drakes and mounted scouts. Cutting Leosin free during a shift change or setting fire to the supply wagons lets the party slip up the rocky rim (Athletics DC 12) or back through the defile.\n- Return to Greenest: Leosin reveals the Cult of the Dragon has abandoned its old dracolich obsession under a new faction seeking to summon Tiamat herself. He rides ahead to Elturel to rally the Harpers and Order of the Gauntlet, asking the party to return to the camp once the army moves out and inspect the cliff cave. Milestone: Advance to level 3 upon returning Leosin safely to Greenest.",
        },
        {
          id: "tod-ch2-s5",
          kind: "handout",
          title: "Handout: Leosin's Scraps of Intelligence",
          text: "Smuggled notes written in Harper cipher on torn linen:\n- Cult leadership: 'Wearers of Purple' answer to five Wyrmspeakers. The black half-dragon Rezmir commands raids across the Greenfields.\n- Treasure flow: Loot is NOT spent locally—it is carted north toward Beregost and Baldur's Gate to amass a gigantic hoard.\n- Cliff Cave: Heavily restricted even to mercenaries. Kobolds whisper about 'the Queen's nursery' inside. Investigate once the main host departs!",
        },
        {
          id: "tod-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Cult Raiders' Canyon Camp (Areas R1–R6)",
          text: [
            "       N            CULT RAIDERS' CAMP                  # = Gate/Watch",
            "       ^                                                ^ = High Cliff",
            "  ^^^^^^^^^^^^^^^^^^^^^[ Cave Mouth ]^^^^^^^^^^^^^^^^^^",
            "  ^      +-----------+  (Guarded)   +-----------+     ^",
            "  ^      | R5 Frulam |              | R5 Rezmir |     ^",
            "  ^      |  Mondath  |   Upper      |  Pavilion |     ^",
            "  ^      +-----------+   Plateau    +-----------+     ^",
            "  ^              === Slope ===                        ^",
            "  ^   +----------+            +-------------------+   ^",
            "  ^   | Kobold   |   [R6]     | R4 Mercenary &    |   ^",
            "  ^   | Warrens  |  Leosin's  |  Cultist Tents    |   ^",
            "  ^   +----------+   Stakes   +-------------------+   ^",
            "  ^^^^^^^\\                   +-------+        /^^^^^^^^",
            "          \\                  |R3 Towr|       /",
            "           +------#----------+-------+------+",
            "                  |  [R2 Rearguard Ambush]  |",
            "                  |  [R1 Stragglers' Camp]  v (North to Greenest)",
            "Legend: R1 Stragglers  R2 Pass Ambush  R3 Watchtower  R4 Main Camp",
            "        R5 Command Pavilions  R6 Prisoner Stakes (Leosin)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // EPISODE 3 — Dragon Hatchery (Level 3)
    // =========================================================================
    {
      title: "Episode 3: Dragon Hatchery",
      order: 3,
      levelRange: "3",
      location: "Dreaming Cave",
      description:
        "Returning to the now-abandoned canyon camp, the heroes delve into the subterranean Dreaming Cave left behind by the departing cult host. Inside lurk kobold trappers, violet fungi, a roper, Wearer of Purple Frulam Mondath, a rematch with Langdedrosa Cyanwrath, and a clutch of three black dragon eggs.",
      sections: [
        {
          id: "tod-ch3-s1",
          kind: "read-aloud",
          title: "Scene: The Empty Camp and the Maw",
          text: "Ash-choked fire pits and trampled ruts are all that remain of the raider army—save for the black mouth of the cliff cavern, which exhales damp, sulfuric air. Faint tapping echoes from within the limestone tunnels, accompanied by the acrid tang of stagnant water and reptile musk.",
        },
        {
          id: "tod-ch3-s2",
          kind: "dm-notes",
          title: "Upper Caverns — Entry, Fungi Garden & Barracks (Areas H1–H5)",
          text: "- Area H1 (Cave Mouth & Lookout): A natural ledge 10 ft. above the entrance hides 2 kobold sentries (Perception DC 13 to spot). They drop rocks or run to warn Area H4.\n- Area H2 (Fungi Cavern): Thick clusters of edible mushrooms hide 4 violet fungi and 2 stirges clinging to the ceiling. A narrow hidden ledge on the south wall (Perception DC 12) bypasses the fungi cleanly.\n- Area H3 (Straggler Barracks & Bat Cave): Former cult sleeping quarters now occupied by 4 dragonclaws and 2 guard drakes. A steep stair leads down to the lower nursery while a side passage connects to a bat-filled cavern.\n- Area H4 (Kobold Warren & Meat Locker): Six kobolds and 2 winged kobolds defend a cramped den behind arrow slits and a spring-loaded spear trap (Perception DC 13 to spot; Dex save DC 12 or 2d6 piercing). The cold locker holds salted meat and stolen Greenest trinkets.\n- Area H5 (Trophy & Nursery Access): A carved stone corridor descends toward Mondath's quarters; a false floor pit trap (Perception DC 14, Dex save DC 12 or 2d6 fall damage) guards the bend.",
        },
        {
          id: "tod-ch3-s3",
          kind: "dm-notes",
          title: "Shrine of Tiamat, Frulam Mondath & Cyanwrath (Areas H6–H8)",
          text: "- Area H6 (Frulam Mondath's Chambers): Lavishly carpeted cave with a writing desk, silk curtains, and a chest containing cult regalia. Frulam Mondath (cult fanatic/priestess with Mass Healing Word and Spirit Guardians) fights alongside 2 guards; if reduced below half HP, she tries to retreat to Area H7 for Cyanwrath's aid. Her desk holds crucial orders naming the caravan route north to Baldur's Gate and Waterdeep.\n- Area H7 (Dragon Shrine): A vaulted temple painted with a towering mural of five-headed Tiamat. Langdedrosa Cyanwrath waits here with 2 berserkers (or guard drakes) to protect the hatchery. Tactics: Cyanwrath opens with Lightning Breath across the doorway, then duels the strongest melee hero. Defeating him settles the score from Greenest.\n- Area H8 (Hidden Treasure Vault): Behind a concealed stone panel in the shrine (Investigation DC 15) lies a chest with 120 gp, 250 sp, a pearl necklace (300 gp), and a Spell Scroll of Invisibility.",
        },
        {
          id: "tod-ch3-s4",
          kind: "dm-notes",
          title: "The Dragon Hatchery — Roper & Black Dragon Eggs (Areas H9–H10)",
          text: "- Area H9 (Roper Cavern): A stalagmite-choked grotto housing a territorial roper that the cult placates with fresh meat (tossing it rations from Area H4 or speaking Draconic lets clever PCs parley; Persuasion DC 14). Otherwise its tendrils grapple unwary explorers while it reels them toward its bite.\n- Area H10 (The Dragon Hatchery): Warmed by geothermal vents and guarded by 2 guard drakes and 4 kobold scale-tenders, three mottled black dragon eggs sit in a bed of wet peat (2 ft. tall, 150 lb each). Moral Dilemma: Destroy the eggs to deny the cult future chromatic dragons, or haul them out to sell or turn over to the Harpers/Order of the Gauntlet (remember: chromatic dragons are inherently evil, and carrying 450 lb of eggs attracts cult retribution).\n- Resolution: Armed with Mondath's ledger, the party rides to Elturel to meet Leosin Erlanthar and Ontharr Frume. Milestone: Party remains level 3 (or advances to level 4 if you prefer faster progression) as they prepare to shadow the cult caravan.",
        },
        {
          id: "tod-ch3-s5",
          kind: "handout",
          title: "Handout: Frulam Mondath's Shipping Orders",
          text: "Found on the desk in Area H6, sealed with purple wax:\n'Frulam — Move the remaining coffers to Beregost and merge with the northbound wagons bound for Baldur's Gate. Transfer cargo to the Waterdeep caravan at the Black Gate; our agents will travel disguised as merchant escorts. Guard the eggs until they hatch—Rezmir expects three new wyrmlings for the northern stronghold before winter.'",
        },
        {
          id: "tod-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Dreaming Cave / Dragon Hatchery (Areas H1–H10)",
          text: [
            "       N         DREAMING CAVE (DRAGON HATCHERY)       # = Door/Secret",
            "       ^                                               = = Stairs Down",
            "   +--------+                                          * = Trap",
            "   |H1 Cave |---->+----------+     +------------+",
            "   | Mouth  |     | H2 Fungi |=====| H3 Cult    |",
            "   +--------+     |  Cavern  |     |  Barracks  |",
            "                  +----+-----+     +-----+------+",
            "                       |                 |",
            "                 +-----+-----+     +-----+*-----+",
            "                 | H4 Kobold |     | H5 Trapped |",
            "                 |  Warrens  |     |  Corridor  |",
            "                 +-----------+     +-----+------+",
            "                                         |",
            "    +----------+   +-----------+   +-----+------+",
            "    | H8 Vault #===| H7 Shrine #===| H6 Frulam  |",
            "    | (Secret) |   | Cyanwrath |   |  Mondath   |",
            "    +----------+   +-----+-----+   +------------+",
            "                         |=========",
            "                   +-----+-----+   +------------+",
            "                   | H9 Roper  |===| H10 Egg    |",
            "                   |  Grotto   |   |  Hatchery  |",
            "                   +-----------+   +------------+",
            "Legend: H1 Entry  H2 Fungi  H3 Barracks  H4 Kobolds  H5 Pit Trap",
            "        H6 Mondath  H7 Cyanwrath  H8 Vault  H9 Roper  H10 3 Eggs",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // EPISODE 4 — On the Road (Levels 3-4)
    // =========================================================================
    {
      title: "Episode 4: On the Road",
      order: 4,
      levelRange: "3-4",
      location: "Sword Coast Road",
      description:
        "Tasked by Harper agent Leosin Erlanthar and Order of the Gauntlet paladin Ontharr Frume, the heroes go undercover as caravan guards on a two-month trek from Baldur's Gate to Waterdeep. Along the Trade Way they shadow disguised cult wagons, navigate road hazards, and cross paths with Red Wizard Azbara Jos and Zhentarim spy Jamna Gleamsilver.",
      sections: [
        {
          id: "tod-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Departure from the Black Gate",
          text: "Dawn mist clings to the wagon yards outside Baldur's Gate as teamsters bark curses and iron-rimmed wheels groan into motion. Ahead stretches sixty days of mud, dust, and bandit-haunted miles along the Trade Way—and somewhere among these twelve merchant wagons rides the stolen wealth of the Greenfields.",
        },
        {
          id: "tod-ch4-s2",
          kind: "dm-notes",
          title: "Elturel Briefing & Signing On in Baldur's Gate",
          text: "- Elturel War Council: At the Black Antlers tavern in Elturel, Leosin Erlanthar introduces paladin Ontharr Frume (Order of the Gauntlet). Both factions offer PCs membership invitations and a clear directive: do NOT seize the treasure early—follow it all the way to the cult's hidden hoard.\n- Caravan Roster (Baldur's Gate): At the Black Gate wagon yards, the party hires on as guards (10 gp/tenday) for merchant bosses such as Achgys, Beyd Mishann, or Samardag the Hoper. Three wagons in the train belong to disguised cultists (including smugglers, dragonclaws, and later Red Wizard Azbara Jos, who joins at Dragonspear Castle).\n- Pacing Tip: Do not roll random encounters for all 60 days. Run 4–6 memorable road vignettes spaced across the journey to build camaraderie with fellow travelers and ratchet up tension with the cultists.",
        },
        {
          id: "tod-ch4-s3",
          kind: "dm-notes",
          title: "Signature Road Vignettes & Jamna Gleamsilver",
          text: "- The Golden Stag: Near the Trollclaw Hills, a gleaming white-gold stag leads the party off the road to a ruined elven glade, gifting a +1 Longbow (or blessing of safe passage) and warning of 'cold shadows gathering in the north.'\n- Stranded & Fungus Hum: A broken wagon axle (Athletics/Carpenter's Tools DC 12) earns merchant gratitude, while a patch of shrieker fungi near Daggerford alerts prowling trolls or hobgoblins unless silenced.\n- Jamna Gleamsilver (Zhentarim Spy): Halfway north, a sharp-eyed gnome rogue joins the caravan and slips a bone sliver into a PC's oatmeal to grab their attention privately. She knows the cult wagons are carrying stolen gold and proposes a temporary alliance—she wants to know where the hoard goes just as much as the Harpers do.\n- Murder Most Foul: A cult guard is found murdered with a sliver of bone (Jamna's handiwork) or a cultist tries to frame a PC for tampering with a locked chest. Investigating (Investigation/Insight DC 13) prevents the caravan master from expelling the party.",
        },
        {
          id: "tod-ch4-s4",
          kind: "dm-notes",
          title: "Azbara Jos, Arrival in Waterdeep & Next Trail",
          text: "- Azbara Jos (Red Wizard): Boarding near Dragonspear Castle, this shaved-head Thayan mage keeps strictly to the cult wagons and speaks quietly with the cult wagon-masters in Infernal or Draconic. Eavesdropping (Stealth/Perception DC 14) reveals they are bound north of Waterdeep for 'the roadhouse on the High Road' where Rezmir's bearers await.\n- Waterdeep Transfer: At the southern gates of Waterdeep, the caravan disbands. The cult wagons immediately re-hire onto a northward construction-supply train headed for Carnath Roadhouse along the High Road.\n- Contact in Waterdeep: Harper contact Ardred Briferhew (or Jamna) confirms the cult crates are disguised as road-repair supplies and gets the party hired onto the northbound haul.\n- Milestone: Advance to level 4 upon reaching Waterdeep and securing passage toward Carnath Roadhouse.",
        },
        {
          id: "tod-ch4-s5",
          kind: "handout",
          title: "Handout: High Road Caravan Watch Roster",
          text: "Merchant Train — Baldur's Gate to Waterdeep (60 Days):\n- Wagon 1 (Lead): Beyd Mishann — spices & fine cloth (friendly, gossipy)\n- Wagon 4: Samardag the Hoper — porcelain & glass (nervous about bandits)\n- Wagons 6, 7 & 9 (Suspect): Heavy iron-bound crates marked 'Salt Fish & Nails'; guards refuse to let outsiders help load or unload, and keep watch through the night.\n- Passenger Note: Shaved-head wizard in crimson robes ('Azbara Jos') boarded at Dragonspear; rides exclusively beside Wagon 7.",
        },
        {
          id: "tod-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Sword Coast Caravan Route & Camp Formation",
          text: [
            "       N          SWORD COAST TRADE WAY                 = = Road",
            "       ^          & CARAVAN NIGHT LAAGER                ~ = River/Sea",
            "   ~~~|  [Waterdeep]  <-- Transfer to High Road",
            "   ~~~|       ||",
            "   ~~~|  [Daggerford]         NIGHT WAGON LAAGER",
            "   ~~~|       ||          +---[W1]---[W2]---[W3]---+",
            "   ~~~| [Dragonspear]     |                        |",
            "   ~~~|  (Azbara Jos)   [W9*]    Cookfire &      [W4]",
            "   ~~~|       ||          |      Draft Animals     |",
            "   ~~~|  [Trollclaws]   [W7*]                    [W5]",
            "   ~~~|  (Golden Stag)    |    [Jamna's Tent]      |",
            "   ~~~|       ||          +---[W6*]--[W8]---[W10]--+",
            "   ~~~| [Baldur's Gate]           ||  South Watch",
            "   ~~~|       ||",
            "   ~~~|   [Elturel] (Leosin & Ontharr Briefing)",
            "Legend: W6*, W7*, W9* = Cult Treasure Wagons   W1-W5/W8/W10 = Merchants",
            "        Route spans ~60 days north along the Trade Way to Waterdeep",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // EPISODE 5 — Construction Ahead (Level 4)
    // =========================================================================
    {
      title: "Episode 5: Construction Ahead",
      order: 5,
      levelRange: "4",
      location: "Carnath Roadhouse",
      description:
        "Escorting construction supplies up the High Road to Carnath Roadhouse on the edge of the Mere of Dead Men, the heroes investigate why locked cult crates vanish from the storeroom overnight. Bypassing surly half-orc superintendent Bog Luck uncovers a secret subterranean tunnel leading straight into the lizardfolk-haunted swamp.",
      sections: [
        {
          id: "tod-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Timber Stockade on the Swamp's Edge",
          text: "Cold salt fog drifts off the Sword Coast as the High Road skirts the black reeds of the Mere of Dead Men. Ahead stands Carnath Roadhouse—a stout, two-story timber fortress buzzing with mud-splattered road laborers, stacked lumber, and a broad-shouldered half-orc barking orders from the gatehouse.",
        },
        {
          id: "tod-ch5-s2",
          kind: "dm-notes",
          title: "Roadhouse Layout, Bog Luck & The Strongroom (Areas C1–C4)",
          text: "- Area C1 (Courtyard & Stables): Wagons unload here under the watchful eye of Bog Luck, the half-orc roadhouse superintendent (veteran, CR 3). Bog Luck is a paid cult collaborator who gruffly orders all 'sealed private crates' hauled straight into the locked Strongroom (Area C4).\n- Area C2 (Common Hall & Kitchens): Loud, muddy laborers drink cheap ale here every evening. Buying rounds (Persuasion DC 11) reveals rumors of 'marsh-dwellers creeping near the walls at night' and that Bog Luck never lets anyone inside the Strongroom after sundown.\n- Area C3 (Upper Bunks & Bog Luck's Quarters): Bog Luck sleeps upstairs with a ring of iron keys hanging from his belt (Sleight of Hand DC 14 to lift while he drinks, or pick the Strongroom lock with Thieves' Tools DC 15).\n- Area C4 (The Strongroom): Crowded with crates of nails, tools, and the cult's iron-bound treasure chests. By morning, the cult chests are gone—even though the courtyard door never opened.",
        },
        {
          id: "tod-ch5-s3",
          kind: "dm-notes",
          title: "The Secret Tunnel & Lizardfolk Bearers (Areas C5–C6)",
          text: "- Discovering the Trapdoor (Area C5): Searching the Strongroom floor (Investigation DC 13) reveals scrape marks leading beneath a heavy stack of empty barrels to a counterweighted wooden trapdoor. Opening it exposes a damp, timber-shored tunnel dug straight underneath the roadhouse palisade.\n- Midnight Stakeout: If the party hides inside the Strongroom or watches from the roof (Stealth DC 13), they witness Bog Luck unlocking the trapdoor after midnight while 6 lizardfolk slip inside, shoulder the cult chests, and vanish back down the tunnel.\n- Area C6 (Tunnel Exit & Swamp Trail): The tunnel runs 200 yards east, emerging among thick cypress roots inside the Mere of Dead Men. Fresh webbed footprints and drag marks lead east along a half-submerged causeway deeper into the marsh.",
        },
        {
          id: "tod-ch5-s4",
          kind: "dm-notes",
          title: "Complications, Ambush & Into the Mere",
          text: "- Jamna's Warning: If Jamna Gleamsilver traveled this far, she warns the party that Azbara Jos already left into the swamp with an escort and suggests tracking the lizardfolk rather than burning down the roadhouse.\n- Confronting Bog Luck: If caught snooping, Bog Luck blows a brass whistle to summon 4 cultist guards (disguised as teamsters) and 2 veteran road-foremen. Defeating or intimidating him (Intimidation DC 14) forces him to admit the lizardfolk haul the treasure to an old ruined castle deep in the Mere.\n- Swamp Approach: Following the lizardfolk trail (Survival DC 11) takes half a day through waist-deep black water; consider one light swamp hazard (2 giant frogs or 3 bullywug scouts) to set the tone for Episode 6.\n- Milestone: Keep the party at level 4 as they enter the Mere of Dead Men toward Castle Naerytar.",
        },
        {
          id: "tod-ch5-s5",
          kind: "handout",
          title: "Handout: Roadhouse Freight Notice",
          text: "Pinned beside the Carnath Roadhouse gatehouse in Bog Luck's blunt handwriting:\n'ALL TEAMSTERS & ESCORTS: Unload timber and gravel in the yard. Private sealed chests from Waterdeep go straight to Strongroom C4—DO NOT OPEN OR INSPECT. Curfew at dusk; anyone caught wandering the yard or strongroom corridor after dark forfeits pay and answers to me. — B. Luck, Superintendent'",
        },
        {
          id: "tod-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Carnath Roadhouse & Secret Tunnel (Areas C1–C6)",
          text: [
            "       N            CARNATH ROADHOUSE                   # = Door/Gate",
            "       ^                                                ~ = Mere Swamp",
            "  +------------------+------------------+     ~~~~~~~~~~~~~~~",
            "  | C2 Common Hall   # C4 Strongroom    |     ~~ Mere of ~~~~",
            "  |   & Kitchens     |  [C5 Trapdoor]===+=====+ [C6 Tunnel  ~",
            "  +--------#---------+------------------+     |  Exit Roots]~",
            "  |                  | (2nd Floor: C3   |     |             ~",
            "  |   C1 Courtyard   |  Bunks & Bog     |     +---> Trail to",
            "  #   & Wagons       |  Luck's Office)  |       Castle Naerytar",
            "  |                  +------------------+",
            "  |  [Stables]       |  Gatehouse       |",
            "  +------------------#------------------+",
            "                     |  High Road (South to Waterdeep)",
            "Legend: C1 Courtyard  C2 Common Hall  C3 Upper Quarters  C4 Strongroom",
            "        C5 Secret Trapdoor  C6 Swamp Tunnel Exit (200 yds east)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // EPISODE 6 — Castle Naerytar (Levels 4-5)
    // =========================================================================
    {
      title: "Episode 6: Castle Naerytar",
      order: 6,
      levelRange: "4-5",
      location: "Castle Naerytar",
      description:
        "Deep within the Mere of Dead Men stands Castle Naerytar, a half-sunken stone keep used by half-black-dragon Wyrmspeaker Rezmir as a secret sorting hub. Caught between arrogant bullywugs, resentful lizardfolk, and fanatic cultists, the heroes can spark a lizardfolk revolt, battle Dralmorrer Borngray and Pharblex Spattergoo, and chase Rezmir through a hidden teleportation circle.",
      sections: [
        {
          id: "tod-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Towers Rising from Black Water",
          text: "Through curtains of hanging moss, three jagged black-stone towers jut above the stagnant waters of the Mere like broken teeth. Torchlight flickers along the crumbling curtain wall where croaking bullywugs jeer down at mud-caked lizardfolk hauling iron-bound coffers across a slick stone causeway.",
        },
        {
          id: "tod-ch6-s2",
          kind: "dm-notes",
          title: "Swamp Politics — Snapjaw's Revolt & Outer Yard (Areas N1–N3)",
          text: "- Faction Powder Keg: Castle Naerytar is held by three uneasy groups: (1) Cultists led by elf eldritch knight Dralmorrer Borngray and Red Wizard Azbara Jos under Wyrmspeaker Rezmir; (2) Spoiled bullywugs led by toad-shaman Pharblex Spattergoo; (3) Mistreated lizardfolk forced to do all the heavy labor.\n- Area N1 (Lizardfolk Longhouses & Snapjaw): Outside the barbican, lizardfolk hunter Snapjaw quietly despises the bullywugs and suspects the cult will never deliver the promised weapons. Offering to arm the lizardfolk or slay Pharblex (Persuasion DC 12) wins Snapjaw as a guide who smuggles PCs inside and triggers a full lizardfolk uprising.\n- Area N2 (Barbican & Courtyard): Patrolled by 6 bullywugs and 2 giant frogs. Starting a lizardfolk revolt turns the courtyard into chaotic pitched battle, letting the party slip straight into the keep.\n- Area N3 (Lower Keep — Armory, Forge & Barracks): Holds spare spears (delivering them to Snapjaw cements the revolt) and Dralmorrer Borngray's command post (eldritch knight, CR 5, plus 4 dragonclaws).",
        },
        {
          id: "tod-ch6-s3",
          kind: "dm-notes",
          title: "Upper Keep — Library, Observatory & Rezmir's Suite (Areas N4–N6)",
          text: "- Area N4 (Cultist Quarters & Azbara Jos): Second-floor chambers where cult initiates catalog Greenfields loot. Azbara Jos stays in a guest study; if confronted, he prefers invisibility or misty step to escape rather than die for Rezmir.\n- Area N5 (Farseer of Illusk — North Tower): Top-floor observatory containing an ancient arcane telescope (Arcana DC 14 to operate) capable of peering miles across the Mere or even glimpsing distant strongholds.\n- Area N6 (Rezmir's Chambers): Locked iron door (Thieves' Tools DC 15) protected by an acid-spraying glyph trap (Perception DC 14, Dex save DC 14 or 4d8 acid). Inside are black dragon tapestries, a chest with a poison-needle trap (holding gold and a ledger), and Rezmir's notes naming the command word 'Draezir' for the cavern teleportation circle. If the castle falls into chaos, Rezmir flees down to Area N8 with the bulk of the treasure.",
        },
        {
          id: "tod-ch6-s4",
          kind: "dm-notes",
          title: "Flooded Dungeons, Pharblex & Teleportation Circle (Areas N7–N8)",
          text: "- Area N7 (Pharblex Spattergoo's Cavern): Below the keep lie flooded limestone tunnels stinking of swamp gas. Pharblex Spattergoo (bullywug shaman/druid, CR 4) lurks in a slime-coated grotto with 4 bullywugs and 2 giant frogs, casting Entangle and Acid Splash from knee-deep mud. Slaying him breaks bullywug morale across the entire castle.\n- Area N8 (The Teleportation Circle): A dry stone chamber behind a heavy iron gate holds a permanent glowing sigil ring carved into the floor. Speaking the command word 'Draezir' (learned from Rezmir's notes, Azbara Jos, or a captured cultist) activates the portal—whisking the party hundreds of miles east to the Greypeak Mountains (Episode 7).\n- Milestone: Advance to level 5 upon seizing Castle Naerytar or stepping through the teleportation circle in pursuit of Rezmir.",
        },
        {
          id: "tod-ch6-s5",
          kind: "handout",
          title: "Handout: Coded Slip from Rezmir's Desk",
          text: "Scrawled in Draconic on charred parchment inside Area N6:\n'Borngray — Hold the Mere until the last chests clear the circle. If the lizard-slaves grow bold, let Pharblex cull a dozen. Use the word DRAEZIR only for cleared shipments; Talis expects the final consignment at the Lodge before the cloud-fortress lifts anchor.'",
        },
        {
          id: "tod-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Castle Naerytar & Under-Caverns (Areas N1–N8)",
          text: [
            "       N            CASTLE NAERYTAR                     ~ = Mere Swamp",
            "       ^                                                # = Gate/Door",
            "  ~~~~~~~~~~~~~~+-------------+~~~~~~~~~~~~~~           = = Stairs",
            "  ~             | N5 North    |             ~           * = Portal",
            "  ~             | Observatory |             ~",
            "  ~  +----------+------#------+----------+  ~    UNDER-CAVERNS",
            "  ~  | N6 Rezmir| N4 Library  | N3 Forge |  ~   +-------------+",
            "  ~  |  Suite   #  & Study    # & Armory |  ~   | N7 Pharblex |",
            "  ~  +----------+------#------+----+-----+  ~   |  Slime Den  |",
            "  ~  |                 |           |====+   ~   +------+------+",
            "  ~  |     N2 Inner Courtyard      |    |   ~          |",
            "  ~  |   (Bullywugs vs Lizardfolk) |    +===+===+------+------+",
            "  ~  +-------------#---------------+        ~   | N8 Portal * |",
            "  ~~~~~~~[Causeway]# [N1 Lizardfolk Huts]~~~~   | ('Draezir') |",
            "                   v (Snapjaw's Camp)           +-------------+",
            "Legend: N1 Snapjaw  N2 Courtyard  N3 Borngray  N4 Azbara Jos",
            "        N5 Observatory  N6 Rezmir  N7 Pharblex  N8 Teleport Circle",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // EPISODE 7 — Hunting Lodge (Level 5)
    // =========================================================================
    {
      title: "Episode 7: Hunting Lodge",
      order: 7,
      levelRange: "5",
      location: "Hunting Lodge",
      description:
        "Emerging from the teleportation circle into a misty pine forest high in the Greypeak Mountains, the party tracks cult haulers to a lavish stone hunting lodge run by Talis the White. Bitter over being passed over as White Wyrmspeaker, Talis offers a perilous bargain—trade intelligence and safe passage onto flying Skyreach Castle in exchange for humiliating her rival Rezmir.",
      sections: [
        {
          id: "tod-ch7-s1",
          kind: "read-aloud",
          title: "Scene: Pines of the Greypeaks",
          text: "Swamp humidity vanishes in a snap of ozone, replaced by crisp alpine air and the scent of wet pine needles. You stand inside a ring of weathered standing stones beside a steep forest clearing; down the muddy track, lantern light glows in the tall leaded windows of a grand stone hunting lodge.",
        },
        {
          id: "tod-ch7-s2",
          kind: "dm-notes",
          title: "Grounds, Kennels & Trepsin the Four-Armed Troll (Areas L1–L3)",
          text: "- Area L1 (Standing Stones & Forest Trail): Muddy cart tracks lead 200 yards to the lodge. Two prowling perytons nest in the eaves (Perception DC 13) and swoop on lone scouts.\n- Area L2 (Kennels & Trepsin): Behind the lodge stands a stinking timber kennel guarded by Trepsin, a grotesque four-armed troll who worships Baphomet, alongside 3 guard drakes. Trepsin wields wicked claws and regenerates unless burned with fire or acid; sneaking past the kennels requires Stealth DC 14.\n- Area L3 (Ground Floor — Entry Hall, Kitchens & Servants): The lodge's lower floor holds mounted dragon-hunt trophies, a dining hall, and servant quarters staffed by intimidated kobolds and human grooms (including cook Craggnor). Entering through the servants' pantry avoids the front veranda guards (4 cultists and 2 veteran mercenaries).",
        },
        {
          id: "tod-ch7-s3",
          kind: "dm-notes",
          title: "Upper Floor — Tapestry Hall & Talis the White (Areas L4–L6)",
          text: "- Area L4 (Great Stair & Tapestry Gallery): Animated armor (4 suits) stands motionless beside woven tapestries depicting noble stag hunts. Speaking the cult salute or wearing purple sashes keeps them dormant; otherwise they attack intruders.\n- Area L5 (Talis the White's Suite): Talis the White (CR 4–5 priestess/warlock with winter-themed spells and Scale Mail +1) awaits in a frost-chilled drawing room with 2 veteran bodyguards and a winter wolf. Crucially, Talis does NOT immediately fight to the death—she wants to talk.\n- The Bargain: Talis reveals that Rezmir and the hoard have already moved to the nearby village of Parnast, where a flying cloud-giant fortress called Skyreach Castle is moored. Furious that dwarf rival Varram was named White Wyrmspeaker over her, Talis offers to give the party her personal Cult Banner (allowing disguised entry to Skyreach) and the castle's passphrase—if they swear to kill Rezmir and sabotage her rivals' delivery.",
        },
        {
          id: "tod-ch7-s4",
          kind: "dm-notes",
          title: "Village of Parnast & Boarding Skyreach Castle",
          text: "- Fighting vs. Dealing with Talis: If the party refuses Talis's deal and slays her, they can still loot her desk for the Parnast map, her Cult Banner, and the passphrase ('Tiamat, our Mother and Strength'). If they accept, Talis holds her truce—though she secretly hopes both Rezmir and the party destroy each other.\n- Parnast (5 Miles Away): A quiet mountain hamlet cowed by cult occupation (Captain Othelstan commands 12 guards at the Golden Tankard tavern). Wheelwright Gundalin quietly aids heroes if asked privately (Insight DC 12).\n- Boarding Skyreach: Moored in a misty ice-crater just outside Parnast, Skyreach Castle begins lifting into the clouds as the party arrives! Heroes can bluff past the gate using Talis's banner (Deception DC 13), steal wyverns from the Parnast stables (Animal Handling DC 14), or dash across the retracting ice bridge.\n- Milestone: Keep party at level 5 (or advance to level 6 right as Skyreach lifts off).",
        },
        {
          id: "tod-ch7-s5",
          kind: "handout",
          title: "Handout: Talis's Writ & Skyreach Passphrase",
          text: "A white-silk cult banner bearing a five-headed dragon sigil, accompanied by a folded note:\n'Present this banner at the lower courtyard gate of Skyreach Castle outside Parnast. Speak the current passphrase: \"Tiamat, our Mother and Strength.\" Rezmir occupies the upper inner keep; the cloud giant Blagothkus commands the steering tower from the upper courtyard. Strike hard, and leave no dragon-masked rival standing.'",
        },
        {
          id: "tod-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — Talis's Hunting Lodge & Grounds (Areas L1–L6)",
          text: [
            "       N          TALIS'S HUNTING LODGE                 # = Door",
            "       ^                                                = = Stairs",
            "  [L1 Standing Stones]  (200 yds north)                 ^ = Cliffs",
            "           |",
            "     +-----+-----+        +------------------------+",
            "     | L2 Kennel |        | L3 Kitchens & Servants |",
            "     | (Trepsin  |        +-----------#------------+",
            "     |  4-Armed  |        | L3 Trophy | L4 Grand   |",
            "     |  Troll)   |        |  Dining   #  Stair ===>+ (2nd Floor)",
            "     +-----------+        +-----#-----+------------+",
            "                                |  Veranda (Guards)",
            "  2ND FLOOR:             +------+-----+------------+",
            "                         | L4 Tapestry# L5 Talis's |",
            "                         |  (4 Armor) |   Suite    |",
            "                         +------------+------------+",
            "  South Trail (5 mi) --> [L6 Parnast Village] --> Skyreach Castle",
            "Legend: L1 Portal Stones  L2 Trepsin's Kennel  L3 Ground Floor",
            "        L4 Animated Armor  L5 Talis the White  L6 Parnast Road",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // EPISODE 8 — Castle in the Clouds (Levels 5-7)
    // =========================================================================
    {
      title: "Episode 8: Castle in the Clouds",
      order: 8,
      levelRange: "5-7",
      location: "Cloud Giant Castle",
      description:
        "Aboard the soaring cloud-giant fortress Skyreach Castle, the heroes race against time as thousands of pounds of stolen treasure fly toward the Well of Dragons. Navigating ogre patrols, Red Wizard Rath Modar, Rezmir's inner sanctum, adult white dragon Glazhael, and conflicted giant lord Blagothkus determines whether the flying citadel crashes into the Spine of the World.",
      sections: [
        {
          id: "tod-ch8-s1",
          kind: "read-aloud",
          title: "Scene: Citadel Among the Thunderheads",
          text: "Carved from gleaming white marble and blue glacial ice, Skyreach Castle climbs smoothly through shredding cloud banks while the Greypeaks shrink far below. Frost-rimed towers soar eighty feet above the courtyard, giant-sized banners snap in the gale, and a low, reptilian rumble vibrates up through the icy flagstones.",
        },
        {
          id: "tod-ch8-s2",
          kind: "dm-notes",
          title: "Lower Courtyard — Cult Barracks, Red Wizards & Rezmir (Areas S1–S4)",
          text: "- Scale Note: Doors and stairs are giant-sized (opening heavy doors requires Str DC 12; halflings/gnomes treat steps as difficult terrain).\n- Area S1 (Lower Courtyard & Gatehouse): Patrolled by 4 ogres and 6 cultists. Using Talis's banner lets the party walk around freely until they trigger an alarm.\n- Area S2 (Cult Barracks & Wyvern Stables): Holds 8 dragonclaws/cultists and 2 saddled wyverns (valuable escape mounts if the castle goes down).\n- Area S3 (Red Wizards' Tower): Occupied by Thayan exile Rath Modar (illusionist archmage, CR 6) and Azbara Jos. Rath Modar fights defensively using Mirror Image, Greater Invisibility, and Fly; if cornered, he leaps off the parapet with Fly/Feather Fall to survive for Rise of Tiamat. His desk holds Thayan ritual diagrams.\n- Area S4 (Rezmir's Chambers): Guarded by a trapped rug of smothering and an iron chest that teleports the Black Dragon Mask straight to the Well of Dragons if opened improperly (Investigation DC 16 to notice the arcane trigger). Rezmir (half-black-dragon Wyrmspeaker, CR 7) wields greatsword Hazirawn (+2 sentient evil blade) and uses Darkness + blindsight ruthlessly.",
        },
        {
          id: "tod-ch8-s3",
          kind: "dm-notes",
          title: "Upper Courtyard — Blagothkus & The Steering Tower (Areas S5–S6)",
          text: "- Area S5 (Upper Courtyard & Ogre Guardhouse): A steep icy stair climbs 30 ft. to the giant lord's domain, guarded by 4 ogres and a stone-giant ally.\n- Area S6 (Blagothkus's Great Hall & Steering Tower): Cloud giant lord Blagothkus (CR 9) broods beside a roaring brazier, communing with the bound spirit of his late wife Esclarotta inside the castle's steering crystal. Crucial Diplomacy: Blagothkus HATES dragons—he only allied with the cult to provoke giant-kind out of complacency into a great war against dragonkind. Persuading him (Persuasion DC 14, or proving Rezmir/Glazhael are dead) convinces Blagothkus to turn on the cult, help clear the castle, or steer Skyreach away from the Well of Dragons.\n- Steering Control: If Blagothkus falls in battle, Esclarotta's spirit attempts to crash the castle into the Spine of the World mountains unless placated (Arcana/Persuasion DC 15).",
        },
        {
          id: "tod-ch8-s4",
          kind: "dm-notes",
          title: "Ice Tunnels — Glazhael the Cloudchaser & Hoard (Area S7)",
          text: "- Area S7 (Glacial Vaults): Carved into the castle's frozen belly beneath the lower courtyard, slippery ice tunnels (Acrobatics DC 11 when dashing) lead to a vast vaulted cavern piled high with 50,000+ gp in coins, gems, and art objects.\n- Boss Encounter — Glazhael the Cloudchaser: An arrogant adult white dragon (CR 13; consider using young/weakened HP if the party is level 5–6 or give Blagothkus/allies a role). Glazhael clings to the vaulted ceiling, blasts trespassers with Cold Breath, and buries foes under falling icicles.\n- Climax of Hoard of the Dragon Queen: Crashing Skyreach Castle denies the cult a massive portion of Tiamat's hoard (earning huge favor at the Council of Waterdeep), while capturing it intact with Blagothkus grants a flying base. Loot: Hazirawn (if claimed from Rezmir), Red Wizard notes, and recovered Greenfields wealth. Milestone: Advance to level 7–8 as The Rise of Tiamat begins.",
        },
        {
          id: "tod-ch8-s5",
          kind: "handout",
          title: "Handout: Rath Modar's Ritual Correspondence",
          text: "Recovered from the Red Wizards' tower in Area S3:\n'Severin — The final Skyreach cargo will complete the treasure tithe required for the Temple of Tiamat at the Well of Dragons. My loyalists are prepared to channel the summoning circle once all five Dragon Masks are united. Beware Szass Tam's agents in Thay—they have caught scent of our breakaway sect and may reach out to the Sword Coast lords.'",
        },
        {
          id: "tod-ch8-map",
          kind: "dm-notes",
          title: "ASCII Map — Skyreach Castle (Areas S1–S7)",
          text: [
            "       N            SKYREACH CASTLE (FLYING)            # = Giant Door",
            "       ^                                                = = Ice Stairs",
            "           +-------------------+                        * = Steering",
            "           | S6 Steering Tower |                            Crystal",
            "           |  (Blagothkus *)   |",
            "      +----+---------#---------+----+",
            "      | S5 Upper Courtyard (Ogres)  |",
            "      +--------------=--------------+",
            "                     = (30ft Ice Stair)",
            "  +--------+   +-----+-----+   +---------+",
            "  | S3 Red |   | S1 Lower  |   | S4      |",
            "  | Wizard #===| Courtyard #===| Rezmir's|",
            "  | Tower  |   |   [===]   |   | Sanctum |",
            "  +--------+   +-----#-----+   +---------+",
            "               | S2 Stables|     || (Ice Tunnel Down)",
            "               | (Wyverns) |   +-++----------------+",
            "               +-----------+   | S7 Glacial Vault  |",
            "                               | Glazhael + Hoard  |",
            "                               +-------------------+",
            "Legend: S1 Gate/Yard  S2 Wyverns  S3 Rath Modar  S4 Rezmir",
            "        S5 Upper Yard  S6 Blagothkus  S7 White Dragon Vault",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // EPISODE 9 — Mission to Thay (Levels 8-9)
    // =========================================================================
    {
      title: "Episode 9: Mission to Thay",
      order: 9,
      levelRange: "8-9",
      location: "Thay",
      description:
        "An envoy from the dreaded Red Wizards of Thay arrives at Waterdeep offering an unthinkable alliance against Rath Modar's rogue exiles. Teleporting to the volcanic Plateau of Thay, the party endures a surreal nightmare-interrogation engineered by Lich-Lord Szass Tam's servants to test their truthfulness, resolve, and worthiness as temporary allies.",
      sections: [
        {
          id: "tod-ch9-s1",
          kind: "read-aloud",
          title: "Scene: Arrival on the Ashen Plateau",
          text: "Crimson teleportation fire fades to reveal a stark black-stone courtyard ringed by skull-topped braziers and silent, gray-skinned wights in lacquered armor. Overhead, a bruised orange sky smolders above jagged volcanic ridges, and a bald wizard in blood-red silk inclines her head with a chill smile.",
        },
        {
          id: "tod-ch9-s2",
          kind: "dm-notes",
          title: "Nyh Ilmichh's Embassy & Arrival in Nethentir (Areas T1–T2)",
          text: "- The Thayan Envoy: Red Wizard Nyh Ilmichh (representing Tharchion Eseldra Yeth and ultimately Szass Tam) requests a small delegation from the Council of Waterdeep to travel to Thay. Her pitch: Szass Tam wants Rath Modar's splinter sect crushed and Tiamat kept out of Faerûn, because a dragon goddess threatens Thayan hegemony.\n- Area T1 (Arrival Keep & Guarded Hospitality): Upon arriving via Teleportation Circle, the heroes are escorted to luxurious guest chambers at the Thayan keep of Nethentir. Hostess Syranna (a wary Red Wizard evoker) warns them subtly (Insight DC 13) to mind their tongues—every wall has scrying sensors and undead attendants.\n- Area T2 (Banquet of the Tharchion): Tharchion Eseldra Yeth hosts a tense diplomatic dinner. Polite deference and sharp honesty (Persuasion or Deception DC 15) earn respect, while boasting or threatening undead servants raises Thayan hostility.",
        },
        {
          id: "tod-ch9-s3",
          kind: "dm-notes",
          title: "The Nightmare Interrogation — Dream Torture (Areas T3–T5)",
          text: "That night, while the party sleeps, Thayan enchanters cast an elaborate shared dream-interrogation ritual to probe their minds for spies and test their mettle—without permanently killing them (unless they truly botch diplomacy).\n- Area T3 (Hall of Ash & Chains): PCs awaken stripped of gear in a shifting obsidian prison while shadowy Red Wizards question them about Waterdeep's military strength, the Dragon Masks, and Rath Modar's allies. Wisdom saves (DC 15) resist psychic probing; resisting reveals the dream's seams (Investigation DC 14).\n- Area T4 (Trial of Combat): Dream-constructs—wights, a nycaloth, and illusory chromatic wyrmlings—attack to gauge the party's fighting prowess. Taking 0 HP in the dream inflicts 1 level of exhaustion upon waking rather than real death.\n- Area T5 (The Lich's Gaze): A towering projection of Szass Tam demands to know what the heroes will sacrifice to stop Tiamat. Standing firm without groveling or betraying Sword Coast secrets earns the Lich-Lord's cold approval.",
        },
        {
          id: "tod-ch9-s4",
          kind: "dm-notes",
          title: "Aftermath, Thayan Alliance & Council Impact",
          text: "- Waking in Nethentir: The party wakes in their guest beds drenched in sweat, greeted calmly by Nyh Ilmichh and Syranna as if nothing happened.\n- Outcomes:\n  * Success (Resisted betrayal, proved strong): Szass Tam pledges a contingent of Red Wizards to counter-spell Rath Modar's ritual at the Well of Dragons (huge weakening advantage in Episode 13) and shares intel on Rath Modar's summoning geometry.\n  * Failure (Antagonized the Tharchion or revealed critical weaknesses): Thay declines formal alliance—or worse, sends assassins—and the heroes must fight their way out of the keep (4 Red Wizard mages, 4 wights, 1 nycaloth) to seize the return teleportation circle.\n- Council Scorecard Note: Even allying with Thay upsets the Order of the Gauntlet and Emerald Enclave, creating great political friction in Episode 12. Milestone: Advance to level 9 upon returning to Waterdeep.",
        },
        {
          id: "tod-ch9-s5",
          kind: "handout",
          title: "Handout: Thayan Writ of Safe Conduct",
          text: "Inscribed on bone-white vellum stamped with the crimson sigil of Tharchion Eseldra Yeth:\n'By decree of the Zulkirs of Thay, the bearers of this seal travel under diplomatic immunity within the walls of Nethentir for three nights. Hostile spellcasting, unauthorized divination, or intrusion into restricted vaults voids all protection. Honor the laws of Thay, and the enemies of Rath Modar shall find common cause.'",
        },
        {
          id: "tod-ch9-map",
          kind: "dm-notes",
          title: "ASCII Map — Keep of Nethentir & Dream Sanctum (Areas T1–T5)",
          text: [
            "       N        NETHENIR KEEP & DREAM SANCTUM           # = Door",
            "       ^                                                * = Portal",
            "   +------------+     +---------------+     +------------+",
            "   | T1 Arrival #=====| T2 Banquet    #=====| Guest      |",
            "   |  Portal *  |     |  Hall (Yeth)  |     | Quarters   |",
            "   +------------+     +-------+-------+     +-----+------+",
            "                              |                   : (Sleep/",
            "                      +-------+-------+           :  Dream",
            "                      | Wight Guard   |           :  Ritual)",
            "                      |  Courtyard    |           v",
            "                      +---------------+   +-------+------+",
            "                                          | T3 Hall of   |",
            "   +------------+     +---------------+   | Ash & Chains |",
            "   | T5 Szass   #=====| T4 Combat     #===| (Interrog.)  |",
            "   | Tam Vision |     | Trial Arena   |   +--------------+",
            "   +------------+     +---------------+",
            "Legend: T1 Teleport Keep  T2 Tharchion Banquet  T3 Dream Prison",
            "        T4 Nycaloth/Wight Trial  T5 Szass Tam's Audience",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // EPISODE 10 — The Sea of Moving Ice (Levels 9-10)
    // =========================================================================
    {
      title: "Episode 10: The Sea of Moving Ice",
      order: 10,
      levelRange: "9-10",
      location: "Sea of Moving Ice",
      description:
        "Sailing north into the lethal pack-ice aboard Captain Lerustah Half-Face's longship Frostskimmr, the heroes hunt for tiefling arcanist Maccath the Crimson and clues to the dreaded Draakhorn. Their search leads to Oyaviggaton—a drifting iceberg ruled by Icehunter tribes and hollowed out as the frozen lair of ancient white dragon Arauthator, Old White Death.",
      sections: [
        {
          id: "tod-ch10-s1",
          kind: "read-aloud",
          title: "Scene: The Floating Mountain of Ice",
          text: "Through howling spindrift, the longship Frostskimmr scrapes past jagged blue floes toward a monolithic iceberg towering two hundred feet above the black sea. Huddled atop its flat shelf stand hide-draped huts emitting thin curls of whale-oil smoke, while deep beneath the glacial cliffs echoes a low, bone-rattling horn blast.",
        },
        {
          id: "tod-ch10-s2",
          kind: "dm-notes",
          title: "Voyage, Icehunter Village & Bonecarver (Areas I1–I3)",
          text: "- Navigating the Pack Ice: Captain Lerustah Half-Face sails the party north from Luskan or Waterdeep. Surviving freezing squalls and ice-bergs requires Survival or Water Vehicles (DC 13); optional sea encounter with 2 scrags (aquatic trolls) or merrow raiders.\n- Area I1 (Icehunter Village — Barking Seal): Atop Oyaviggaton lives a tribe of Icehunter humans terrified of their dragon overlord. Chief Barking Seal is wary of outsiders, while tribe shaman Bonecarver secretly hates the dragon's tyranny and can reveal the hidden ice-stair descending into the lair (Persuasion DC 13, or after proving strength by defeating a polar bear / trial).\n- Area I2 (The Frozen Sinkhole): A slick spiral stair cut straight into the iceberg drops 80 ft. into pale blue tunnels (Acrobatics DC 12 if moving at full speed).\n- Area I3 (Ice Toad Scribes & Scrags): In the upper caverns, intelligent ice toads catalog ancient Hosttower scrolls for Arauthator, while 3 scrags guard a flooded seawater pool.",
        },
        {
          id: "tod-ch10-s3",
          kind: "dm-notes",
          title: "Trophy Caves, Maccath the Crimson & The Draakhorn (Areas I4–I5)",
          text: "- Area I4 (Gallery of Frozen Trophies): Arauthator preserves slain heroes, frost giants, and monsters inside translucent ice walls—a chilling warning of his power. A hidden niche (Perception DC 14) holds magic gear frozen in thin rime (a +1 Frost Brand or Ring of Cold Resistance).\n- Area I5 (Maccath's Study): Tiefling wizard Maccath the Crimson (Arcane Brotherhood) is NOT in chains—Arauthator spared her to translate stolen arcane tomes and organize his hoard. She eagerly allies with the party to escape, revealing that the Cult of the Dragon ALREADY took the Draakhorn from Oyaviggaton and that its haunting blasts summon chromatic dragons across the North to the Well of Dragons.\n- Kobold Servants: A score of frostbitten kobolds tend braziers and warn Arauthator if the party causes a commotion.",
        },
        {
          id: "tod-ch10-s4",
          kind: "dm-notes",
          title: "Boss Fight — Arauthator, Old White Death (Area I6)",
          text: "- Area I6 (The Glacial Vault): A cathedral-sized cavern split by a 40-ft. ice ledge, jagged stalactites, and an underwater escape tunnel opening into the Sea of Moving Ice.\n- Tactics — Arauthator (Adult White Dragon, CR 13, with Innate Spellcasting: Fog Cloud, Sleet Storm, Wall of Ice): Arauthator is cunning for a white dragon. He uses Lair Actions (freezing fog, falling icicles, ice walls) to split the party, dives into the freezing pool to recharge his Cold Breath, and targets spellcasters first. If reduced below 70 HP, he flees through the underwater tunnel rather than die—allowing him to menace the heroes later.\n- Rewards & Council Standing: Rescuing Maccath the Crimson earns Arcane Brotherhood support at the Council of Waterdeep, plus Arauthator's hoard (10,000+ gp, Arcane Brotherhood lore on the Draakhorn, and a set of Spell Scrolls). Milestone: Advance to level 10 upon escaping Oyaviggaton.",
        },
        {
          id: "tod-ch10-s5",
          kind: "handout",
          title: "Handout: Maccath's Notes on the Draakhorn",
          text: "Hurriedly copied from Maccath's frost-stained journal:\n'The Draakhorn is a massive red-dragon horn banded in bronze, once kept by Arauthator until Cult emissaries claimed it. Its low thrumming carries hundreds of miles—barely audible to mortals, yet an irresistible rallying call to every chromatic dragon in the North. Its blasts are drawing wyrms straight toward the Sunset Mountains and the Well of Dragons.'",
        },
        {
          id: "tod-ch10-map",
          kind: "dm-notes",
          title: "ASCII Map — Oyaviggaton Iceberg & Dragon Lair (Areas I1–I6)",
          text: [
            "       N          OYAVIGGATON ICEBERG LAIR              ~ = Frigid Sea",
            "       ^                                                = = Ice Stairs",
            "  ~~~~~~~~~~~~~+------------------------+~~~~~~~~~~~~   # = Ice Door",
            "  ~ [Longship] | I1 Icehunter Village   |           ~",
            "  ~ Frostskimmr| (Barking Seal / Shaman)|           ~",
            "  ~~~~~~~~~~~~~+-----------+------------+~~~~~~~~~~~~",
            "                           = [I2 Sinkhole 80ft Down]",
            "           +---------------+---------------+",
            "           | I3 Ice Toad Library & Scrags  |",
            "           +-------+---------------+-------+",
            "                   |               |",
            "           +-------+------+ +------+-------+",
            "           | I4 Frozen    | | I5 Maccath's |",
            "           |  Trophies    | |    Study     |",
            "           +-------+------+ +------+-------+",
            "                   |               |",
            "           +-------+---------------+-------+",
            "           |   I6 Arauthator's Vault       |",
            "           |  [40ft Ledge]   ~~~ Sea Pool  +---> Escape to Sea",
            "           +-------------------------------+",
            "Legend: I1 Village  I2 Sinkhole  I3 Ice Toads  I4 Frozen Trophies",
            "        I5 Maccath the Crimson  I6 Old White Death's Cavern",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // EPISODE 11 — Xonthal's Tower (Levels 10-11)
    // =========================================================================
    {
      title: "Episode 11: Xonthal's Tower",
      order: 11,
      levelRange: "10-11",
      location: "Xonthal's Tower",
      description:
        "A repentant cult mage named Iskander sends word to Waterdeep offering to defect and hand over the Blue Dragon Mask from Xonthal's Tower near Mount Hlim. Navigating a looping magical hedge maze anchored by a cryptic sundial, the heroes enter the elemental-warped wizard's spire only to spring a deadly trap—and face returning blue dragon Lennithon outside.",
      sections: [
        {
          id: "tod-ch11-s1",
          kind: "read-aloud",
          title: "Scene: The Spiral Hedge and Sapphire Spire",
          text: "Rising above a quiet farming village beneath Mount Hlim stands a slender, windowless tower of pale stone encircled by twenty-foot hedges thick with crimson roses. From a high balcony, a bruised figure in torn purple robes waves frantically before a flash of lightning cracks behind him and drags him back inside.",
        },
        {
          id: "tod-ch11-s2",
          kind: "dm-notes",
          title: "The Hedge Maze & Sundial Puzzle (Areas X1–X4)",
          text: "- Approach: Iskander managed to drop a note and a bronze key near the maze gate before loyal cultists caught him. Flying over the hedges is blocked by an invisible prismatic dome that teleports flyers back outside.\n- Area X1 (The Central Sundial): Every path in the looping maze eventually leads back to a stone plaza with a giant brass sundial surrounded by 8 paths. Puzzle Mechanic: To advance toward the tower, the party must match the shadow's direction—or collect elemental gems from the maze's pocket encounters to unlock the true central path. Taking wrong exits loops back to Area X1.\n- Area X2 (Gorgon Pasture & Rose Garden): A bronze-plated gorgon charges intruders down a narrow hedge lane, while animated rose-thorn vines restrain stragglers (Str save DC 14).\n- Area X3 (Elemental Fountains & Cyclops): A bewildered cyclops guards a marble basin (can be tricked with Illusion/Deception DC 14) while a flesh golem or chuul lurks in an adjacent koi pond.\n- Area X4 (True Gate): Solving the sundial alignment (Arcana/Investigation DC 14, or walking the shadow's exact sequence) parts the hedges to reveal the tower's sealed brass door.",
        },
        {
          id: "tod-ch11-s3",
          kind: "dm-notes",
          title: "Inside Xonthal's Tower — Elemental Rooms & Hourglass (Areas X5–X7)",
          text: "- Area X5 (The Hourglass Teleport Shaft): The tower has no normal stairs—a shimmering column of falling blue sand transports creatures between floors when they speak a floor's elemental name or hold an elemental gem.\n- Area X6 (Elemental Experiment Chambers): Four stacked vaults reflect archmage Xonthal's planar research:\n  * Earth Vault: Collapsing flagstones and 2 earth elementals.\n  * Fire Vault: Efreeti-bound brazier and 2 fire elementals (can bargain with the bound efreeti for freedom in exchange for safe passage).\n  * Air/Water Vaults: Swirls of lightning mist and drowned library shelves holding spellbooks and cult correspondence.\n- Area X7 (The Dungeon & Iskander's Fate): In the subterranean prison, cult mage Jorgen Pawl and 4 cult fanatics/dragonwings have tortured Iskander to death (or leave him clinging to life at 1 HP if the party was fast). A trapped iron vault holds a glittering Blue Dragon Mask.",
        },
        {
          id: "tod-ch11-s4",
          kind: "dm-notes",
          title: "The Counterfeit Mask & Lennithon's Ambush (Area X8)",
          text: "- The Twist (Counterfeit Mask): Arcana (DC 16) or Identify reveals the Blue Dragon Mask in Area X7 is a clever forgery planted by Wyrmspeaker Galvan the Blue—the real mask was already smuggled to the Well of Dragons! Even so, surviving the trap and seizing Jorgen Pawl's ledger yields exact troop counts and secret tunnels into the Well of Dragons.\n- Area X8 (Courtyard Ambush — Lennithon Returns): Exiting the tower triggers a thunderous roar: adult blue dragon Lennithon (from Episode 1!) swoops down over the village accompanied by 4 cultists on wyverns, demanding the 'stolen' mask. Tactics: Lennithon blasts the maze plaza with Lightning Breath from altitude; fighting him among the village cottages forces heroes to protect civilians while grounding the dragon.\n- Rewards: Elemental gems, Xonthal's spellbook, and Well of Dragons tactical maps. Milestone: Advance to level 11 upon defeating or driving off Lennithon.",
        },
        {
          id: "tod-ch11-s5",
          kind: "handout",
          title: "Handout: Iskander's Dropped Note",
          text: "Wrapped around a tarnished brass key tossed from the tower balcony:\n'Do not trust the straight paths—the maze bends back on itself unless you follow the sundial's shadow across the stone ring. Jorgen suspects me. The Blue Mask is locked in the lower vault past the elemental sand-shaft. Hurry—if Galvan's dragon returns before I get out, none of us leave alive! — Iskander'",
        },
        {
          id: "tod-ch11-map",
          kind: "dm-notes",
          title: "ASCII Map — Xonthal's Hedge Maze & Tower (Areas X1–X8)",
          text: [
            "       N         XONTHAL'S MAZE & TOWER                 # = Arch/Door",
            "       ^                                                * = Sand-Lift",
            "  +----#----+----#----+----#----+       TOWER CROSS-SECTION",
            "  | X2      | X4 True | X3 Koi  |        +---------------+",
            "  | Gorgon  #  Tower  # Pond &  |        | Balcony (X8   |",
            "  | Lane    |  Gate   | Cyclops |        |  Lennithon)   |",
            "  +----#----+----#----+----#----+        +-------*-------+",
            "  | Rose    | X1      | Thorn   |        | X6 Elemental  |",
            "  | Hedges  # Sundial # Hedges  |        |  Vaults (E/F/ |",
            "  |         |  Plaza  |         |        |   A/W)        |",
            "  +----+----+----#----+----+----+        +-------*-------+",
            "       |   Outer Hedge     |             | X5 Entry Hall |",
            "       +---------#---------+             +-------*-------+",
            "                 | Village               | X7 Dungeon &  |",
            "          (Mount Hlim Road)              |  Fake Mask    |",
            "                                         +---------------+",
            "Legend: X1 Sundial  X2 Gorgon  X3 Cyclops  X4 Gate  X5 Sand-Lift",
            "        X6 Elemental Rooms  X7 Vault/Iskander  X8 Lennithon",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // EPISODE 12 — The Factions Unite (Levels 11-13)
    // =========================================================================
    {
      title: "Episode 12: The Factions Unite",
      order: 12,
      levelRange: "11-13",
      location: "Waterdeep",
      description:
        "In the grand halls of Waterdeep, the party faces the Council of Waterdeep to unite the bickering Sword Coast powers—Lords' Alliance, Harpers, Order of the Gauntlet, Emerald Enclave, and Zhentarim—behind a single war plan. Invited by silver dragon envoy Otaaryliakkarnos (Elia), they then fly to the Nether Mountains to sway the ancient Metallic Dragon Council led by gold wyrm Protanther.",
      sections: [
        {
          id: "tod-ch12-s1",
          kind: "read-aloud",
          title: "Scene: Lords of Waterdeep and Wings of Silver",
          text: "Inside the vaulted council chamber of Piergeiron's Palace, armored knights, hooded spymasters, and robed archmages argue fiercely over a map of the Sunset Mountains. Silence falls as a silver-haired woman steps forward, her eyes flashing metallic sheen: 'The mortal kingdoms cannot win this war alone. My elders await your plea in the Nether Mountains.'",
        },
        {
          id: "tod-ch12-s2",
          kind: "dm-notes",
          title: "The Council of Waterdeep — Factions & Scorecard (Areas W1–W2)",
          text: "- Area W1 (Piergeiron's Palace — Council Chamber): Run the climactic war council with representatives of all five major factions:\n  1. Lords' Alliance: Open Lord Dagult Neverember (or Laeral Silverhand), Sir Isteval, King Melandrach (Misty Forest), Ambassador Connerad Brawnanvil (Mithral Hall).\n  2. Harpers: Remallia Haventree & Leosin Erlanthar (value secrecy, mercy, and stopping Tiamat cleanly).\n  3. Order of the Gauntlet: Ontharr Frume (demands honor, rejects shady deals with Thay or Zhentarim).\n  4. Emerald Enclave: Delaan Winterhound (opposes dragon-egg destruction or collateral harm to nature).\n  5. Zhentarim: Rian Nightshade (pragmatic; favors bold strikes and capturing wealth/power).\n- Area W2 (Backroom Diplomacy): Between formal debates, PCs can lobby wavering delegates privately (Persuasion/Insight DC 15) to trade concessions, repair bruised egos, and lock in armies for the Well of Dragons.",
        },
        {
          id: "tod-ch12-s3",
          kind: "dm-notes",
          title: "Metallic Dragons Arise — Council in the Nether Mountains (Areas W3–W4)",
          text: "- Area W3 (Flight with Otaaryliakkarnos): Silver dragon Otaaryliakkarnos (in human guise as 'Elia') escorts the heroes to a high volcanic caldera in the Nether Mountains where five ancient metallic dragons sit in judgment:\n  * Protanther (Ancient Gold — proud, deeply suspicious of mortals; requires genuine humility and an apology for the ancient Dracorage mythal).\n  * Ileuthra (Ancient Brass — curious, enjoys clever stories and wit).\n  * Tazmikella (Ancient Copper — friendly toward Waterdeep, easily swayed).\n  * Nymmurh (Ancient Bronze — pragmatic strategist who respects martial readiness).\n  * Otaaryliakkarnos (Ancient Silver — the party's advocate).\n- Area W4 (The Dragon Tribunal): Track attitude shifts cleanly. Winning over the council requires addressing Protanther's grievances (Persuasion/History DC 15) and negotiating concessions—such as returning stolen dragon-slaying relics, ceding a share of Tiamat's hoard, or promising future consultation. Avoid insulting their pride (instant penalty!).",
        },
        {
          id: "tod-ch12-s4",
          kind: "dm-notes",
          title: "Cult Assassination Strike & Final War Readiness",
          text: "- Cult Strikes Back (Waterdeep Ambush): Before the armies march, the Cult of the Dragon launches a desperate assassination attempt in Waterdeep's streets or at the heroes' inn—1 young red/black dragon (or half-dragon assassin), 2 dragonfangs, 2 dragonsouls, and 4 cult fanatics. Defeating the strike in public rallies the city's morale.\n- Tallying the Coalition: Each faction with positive Scorecard standing commits a distinct force to Episode 13 (e.g., Dwarven heavy infantry, Harper arcane saboteurs, Metallic Dragon air-wing, Thayan counter-mages, Arcane Brotherhood spellcasters). Strong coalition support ensures the armies pin down the chromatic wyrms outside the caldera so the heroes can breach Tiamat's temple.\n- Milestone: Advance to level 13 as the combined host marches southeast toward the Well of Dragons.",
        },
        {
          id: "tod-ch12-s5",
          kind: "handout",
          title: "Handout: Council of Waterdeep Faction Scorecard",
          text: "Track each faction's readiness (-2 Hostile to +2 Committed Allied Force):\n- Lords' Alliance: +1 Skyreach crashed/taken, +1 Xonthal intel, -1 Dragon concessions.\n- Harpers: +1 Leosin/Maccath rescued, +1 minimal civilian loss, -1 cruel tactics.\n- Order of the Gauntlet: +1 honorable duels/rescues, -1 allying with Thay/Zhentarim.\n- Emerald Enclave: +1 protecting villages/nature, -1 reckless collateral damage.\n- Zhentarim: +1 Jamna cooperation & bold raids, -1 turning over all loot.\n- Metallic Dragons: Committed if Protanther & 3+ wyrms are swayed at the Nether Mountains.",
        },
        {
          id: "tod-ch12-map",
          kind: "dm-notes",
          title: "ASCII Map — Waterdeep Council & Dragon Tribunal (Areas W1–W4)",
          text: [
            "       N         WATERDEEP COUNCIL & DRAGON PEAK        # = Arch/Door",
            "       ^                                                ^ = Mountains",
            "  PIERGEIRON'S PALACE                NETHER MOUNTAINS CALDERA",
            "  +-------------------------+        ^^^^^^^^^^^^^^^^^^^^^^^^^",
            "  |    W1 Council Table     |        ^     [Protanther]      ^",
            "  | [Lords] [Harp] [Gaunt]  |        ^    (Ancient Gold)     ^",
            "  |   [Enclave]   [Zhent]   |        ^ [Ileuthra]  [Nymmurh] ^",
            "  +-----#-------------#-----+        ^                       ^",
            "        |             |              ^    W4 Dragon Ring     ^",
            "  +-----+----+   +----+-----+        ^    (Heroes Plead)     ^",
            "  | W2 Envoy |   | W2 War   |        ^ [Tazmikella] [Elia]   ^",
            "  | Gallery  |   | Map Room |        ^^^^^^^\\    W3   /^^^^^^^",
            "  +----------+   +----------+                (Flight Landing)",
            "  Street Outside: Cult Assassination Ambush before the March",
            "Legend: W1 Council Chamber  W2 Lobbying Rooms  W3 Silver Flight",
            "        W4 Ancient Metallic Dragon Tribunal",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // EPISODE 13 — The Well of Dragons (Levels 13-15)
    // =========================================================================
    {
      title: "Episode 13: The Well of Dragons",
      order: 13,
      levelRange: "13-15",
      location: "Well of Dragons",
      description:
        "Inside a vast volcanic caldera in the Sunset Mountains, the united armies of the Sword Coast clash with chromatic dragons and cult legions while the heroes infiltrate the subterranean Temple of Tiamat. Facing Severin Silrajin, Rath Modar's Red Wizard ritualists, and hundreds of doomed captives, they must disrupt the summoning—or battle the five-headed Dragon Queen herself.",
      sections: [
        {
          id: "tod-ch13-s1",
          kind: "read-aloud",
          title: "Scene: The Caldera of Fire and Wings",
          text: "The sky above the volcanic rim churns with lightning, flame, and frost as metallic and chromatic dragons collide in thunderous arcs. Below, inside the jagged obsidian caldera, a cathedral of five towering spires erupts from the ash—its central dome pulsing with a blinding five-colored rift tearing open into the Nine Hells.",
        },
        {
          id: "tod-ch13-s2",
          kind: "dm-notes",
          title: "Outer Battle, Secret Tunnels & Captive Pens (Areas D1–D3)",
          text: "- Area D1 (Caldera Rim & Mass Battle): Do not roll initiative for thousands of soldiers. Narrate cinematic clashes driven by the Episode 12 Scorecard: Dwarves smash cult infantry, Metallic Dragons intercept chromatic wyrms, and Thayan/Arcane Brotherhood mages duel cult spellcasters so the party can slip inside.\n- Area D2 (Lava Tubes & Hidden Entrance): Using maps from Xonthal's Tower or Harper scouts, the heroes enter through rear volcanic vents (Stealth DC 13) to bypass the main army—encountering a vanguard of 2 dragonfangs, 2 dragonsouls, and 1 abishai (or guard drakes).\n- Area D3 (Sacrificial Pens): Hundreds of Sword Coast prisoners are chained in iron cages awaiting ritual slaughter. Freeing them (or signaling Harper/Order strike teams to evacuate them) denies the ritual its blood-fuel catalyst (Weakening Condition #4).",
        },
        {
          id: "tod-ch13-s3",
          kind: "dm-notes",
          title: "The Temple of Tiamat — Five Spires & Ritual Circle (Areas D4–D5)",
          text: "- Area D4 (The Five-Spired Cathedral): A massive vaulted temple with 100-ft.-high ceilings, five chromatic apses (red, blue, green, black, white), and a glowing central summoning dais floating 15 ft. above the floor.\n- Area D5 (The Ritual — 10-Round Countdown): Ten Red Wizards (led by Rath Modar) channel the summoning from the five apses while Severin Silrajin (CR 11+, wearing the Mask of the Dragon Queen) stands at the center. At least 5 wizards must use their action each round to maintain the chant:\n  * Disrupting the Ritual: Killing, incapacitating, or breaking concentration on enough Red Wizards so fewer than 5 maintain the chant for 2 consecutive rounds shatters the summoning—forcing Tiamat through severely weakened (or slamming the portal shut completely if Severin also falls!).\n  * Severin's Tactics: Uses legendary actions, Fiery/Chromatic attacks, and Mask powers (elemental immunity/absorption). Rath Modar casts Wall of Force, Counterspell, and Greater Invisibility to shield the chanters.",
        },
        {
          id: "tod-ch13-s4",
          kind: "dm-notes",
          title: "Boss Finale — Tiamat Weakening Conditions & Epilogue",
          text: "If Tiamat emerges from the Avernus rift, she rises one chromatic head per round (White, Black, Green, Blue, Red). Apply every earned Weakening Condition cumulatively to turn a CR 30 deity into a legendary, beatable climax:\n1. Red Wizard Disruption: Fewer than 5 chanters hold the ritual -> -75 HP, -2 to attack/save DCs.\n2. Dragon Masks Denied: Party kept/destroyed 1+ real masks -> loses Regeneration (30 HP/round) and 2 Legendary Resistances.\n3. Thayan / Arcane Sabotage: Allied wizards counter-weave the portal -> loses Limited Magic Immunity (now affected by spells of 6th level or lower, or advantage on saves instead of immunity).\n4. Sacrifices Rescued: Captives saved before slaughter -> -75 HP and Breath Weapons deal half damage.\n5. Temple Damaged: Collapsing spires or disrupting the dais -> -75 HP and loses immunity to nonmagical bludgeoning/piercing/slashing.\n- Victory & Epilogue: Banishing Tiamat back to Avernus collapses the caldera rift, shatters the Cult of the Dragon's grip on the Sword Coast, and cements the heroes as legends of Faerûn (level 15).",
        },
        {
          id: "tod-ch13-s5",
          kind: "handout",
          title: "Handout: Well of Dragons Ritual Disruption Brief",
          text: "Compiled by Harper, Arcane Brotherhood, and Thayan advisors before the assault:\n1. Priority One — Break the Chant: At least five Red Wizards must sustain the summoning circle uninterrupted. Slay or stun the apse casters!\n2. Priority Two — Severin & the Mask: Severin Silrajin anchors the portal at the central dais; wresting the Mask or felling him destabilizes the rift.\n3. Priority Three — Free the Captives: Rescuing prisoners from the side pens starves the ritual of blood power.\n4. Remember: Every disruption strips power from the Dragon Queen if she breaches the plane!",
        },
        {
          id: "tod-ch13-map",
          kind: "dm-notes",
          title: "ASCII Map — Well of Dragons & Temple of Tiamat (Areas D1–D5)",
          text: [
            "       N        WELL OF DRAGONS — TEMPLE OF TIAMAT      # = Tunnel",
            "       ^                                                * = Avernus",
            "  ^^^^^^^^^^^^^^^^^^[ D1 Caldera Rim ]^^^^^^^^^^^^^^^^^     Rift",
            "  ^  (Coalition Armies & Metallic vs Chromatic Wyrms) ^",
            "  ^                                                   ^",
            "  ^              +-------+ Red Apse +-------+         ^",
            "  ^              |  [RW] |  (2 RW)  |  [RW] |         ^",
            "  ^     +--------+-------+----------+-------+--------+^",
            "  ^     | Black  |   D4 Cathedral Vault     |  Blue  |^",
            "  ^ [D2]# Apse   |       +----------+       |  Apse  |^",
            "  ^ Vent| (2 RW) |       | D5 Dais  |       | (2 RW) |^",
            "  ^     |        |       | Severin  |       |        |^",
            "  ^     +--------+       |  Rift *  |       +--------+^",
            "  ^     | Green  |       +----------+       | White  |^",
            "  ^     | Apse   |  (Rath Modar)            | Apse   |^",
            "  ^     +--------+-----------+--------------+--------+^",
            "  ^                          # [D3 Captive Pens]      ^",
            "  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^",
            "Legend: D1 Mass Battle  D2 Rear Vent  D3 Prisoners  D4 5-Spire Hall",
            "        D5 Severin + Tiamat Rift  RW = Red Wizard Ritualist",
          ].join("\n"),
        },
      ],
    },
  ];
}
