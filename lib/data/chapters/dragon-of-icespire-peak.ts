import type { TemplateChapter } from "../../types";

/**
 * Full 4-chapter DM guide structure for Dragon of Icespire Peak (DIP).
 * Preserves exact canonical order (1-4), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function dipChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Phandalin Job Board (Tier 1) (Levels 1-2)
    // =========================================================================
    {
      title: "Phandalin Job Board (Tier 1)",
      order: 1,
      levelRange: "1-2",
      location: "Phandalin",
      description:
        "A young white dragon named Cryovain has claimed the high peaks of the Sword Mountains, driving displaced monsters and raiders down toward the frontier town of Phandalin. From the townmaster's posted job board, fledgling adventurers tackle three opening contracts—Umbrage Hill, the Dwarven Excavation, and Gnomengarde—while learning to survive under the shadow of a roving wyrm.",
      sections: [
        {
          id: "dip-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Frost on the Phandalin Job Board",
          text: "A biting wind sweeps off the snow-dusted ridges of the Sword Mountains, rattling the timber shutters along Phandalin's muddy main lane. Outside the stout stone Townmaster's Hall, fresh parchment notices flutter from iron tacks. Across the square, nervous miners glance upward whenever a cloud shadow glides over the rooftops—whispering of white wings glimpsed above the treeline.",
        },
        {
          id: "dip-ch1-s2",
          kind: "dm-notes",
          title: "Phandalin Hub, Key NPCs & Cryovain's 1d20 Roving Table",
          text: "Starting Level: 1. Phandalin is the party's sandbox base of operations. Introduce the town quickly and point players toward the Job Board outside Townmaster's Hall.\n\nKey Locations & NPCs:\n- Townmaster's Hall: Townmaster Harbin Wester is terrified of the white dragon and refuses to open his locked door. He converses only through the wooden door and slides quest rewards beneath the sill once jobs are verified.\n- Stonehill Inn: Run by friendly innkeeper Toblen Stonehill; best place for frontier rumors (orc sightings, Adabra's stubbornness, gnomes in the foothills) and safe lodging (5 sp/night).\n- Barthen's Provisions: General supply depot run by Elmar Barthen (standard adventuring gear up to 25 gp; later hires the party for the Loggers' Camp delivery).\n- Lionshield Coster: Weapons and armor trading post managed by sharp-tongued Linene Graywind.\n- Phandalin Miner's Exchange: Assay office overseen by ambitious Halia Thornton, who quietly tracks frontier power shifts.\n\nCryovain's 1d20 Roving Table: Whenever the party arrives at or departs a wilderness location, roll 1d20 to determine where Cryovain is hunting (1–2 Axeholm, 3–4 Butterskull Ranch, 5–6 Conyberry/Shrine of Savras, 7–8 Dragon Barrow, 9–10 Dwarven Excavation, 11–12 Falcon's Lodge, 13–14 Gnomengarde, 15–16 Icespire Hold, 17–18 Loggers' Camp/Mountain's Toe, 19–20 Phandalin/Umbrage Hill). If Cryovain appears at the party's location in Tier 1, play him as a terrifying aerial predator seeking easy livestock—he breaks off and flies away once he suffers 10 or more damage.\n\nMilestones: Advance to level 2 after completing any 1 starter quest; advance to level 3 after completing all 3 starter quests.",
        },
        {
          id: "dip-ch1-s3",
          kind: "handout",
          title: "Handout: Harbin Wester's Tier 1 Job Board Postings",
          text: "POSTED BY ORDER OF TOWNMASTER HARBIN WESTER:\n1. DWARVEN EXCAVATION (50 gp): Prospectors Dazlyn and Norbus are digging in a canyon southwest of town. Warn them of the white dragon and urge them to shelter in Phandalin. Return with their signed confirmation.\n2. GNOMENGARDE (50 gp): Travel to the rock gnome settlement southeast of Phandalin. Negotiate for any magical device or invention capable of defending our town from the wyrm.\n3. UMBRAGE HILL (25 gp): Midwife and apothecary Adabra Gwynn lives alone in the old stone windmill south of town. Convince her to relocate to Phandalin before the dragon finds her.",
        },
        {
          id: "dip-ch1-s4",
          kind: "dm-notes",
          title: "Starter Quest 1 — Umbrage Hill (Adabra Gwynn & the Manticore)",
          text: "Location: A low rocky knoll a few miles south of Phandalin topped by an aging three-story stone windmill surrounded by weathered cairns.\n- The Crisis: A ravenous manticore displaced from the high peaks is scratching at the windmill's barred door and circling the upper windows while Adabra Gwynn (devotee of Chauntea) shouts from inside.\n- Tactical Warning (Level 1): A manticore's multiattack (three tail spikes or bite + two claws) can drop level 1 characters immediately. Telegraph its hunger and desperation—it speaks Common and prefers an easy meal over a lethal brawl.\n- Resolution Paths:\n  1. Negotiation: Offering fresh meat (several pounds of rations) or 25+ gp in treasure with Persuasion or Intimidation (DC 10–12) convinces the manticore to fly off without bloodshed.\n  2. Combat: Use the windmill's doorway, stone walls, and cairns for cover; if reduced below half HP, the manticore retreats skyward.\n- Persuading Adabra: Adabra is stubbornly loyal to her work and resists leaving (Persuasion DC 12). Even if she refuses to evacuate, she signs a note confirming the warning so the party still collects Harbin's 25 gp, and she gifts the heroes a free potion of healing (and sells extras at 50 gp each).",
        },
        {
          id: "dip-ch1-s5",
          kind: "dm-notes",
          title: "Starter Quest 2 — Dwarven Excavation (Temple of Abbathor)",
          text: "Location: A sheer-walled canyon southwest of Phandalin concealing the excavated facade of an ancient temple to Abbathor, the dwarven god of greed.\n- Outer Camp: Shield dwarves Dazlyn Grayshield and Norbus Ironrune camp outside the stone courtyard. They refuse to abandon their dig, but offer a pair of sending stones if the party clears the slimes lurking inside.\n- Temple Interior:\n  * Courtyard & Main Hall: Two ochre jellies (use one for a small level 1 party) cling to the rubble-choked masonry. Warning: slashing or lightning damage splits an ochre jelly into two smaller jellies—telegraph this after the first cut.\n  * Secret Doors & Quarters: Searching the side walls (Perception or Investigation DC 12–15) reveals dust-choked priests' cells and collapsed dwarven skeletons clutching small gems.\n  * The Greed Trap (Inner Sanctum): A crumbling statue of Abbathor clutches a gleaming fist-sized jewel. Investigating it (Investigation DC 14) reveals it is a trapped glass bauble rigged to shatter the statue. Prying it loose triggers an explosive collapse (Dex save DC 15, 4d10 piercing damage, half on success).\n- Exit Ambush: As the party leaves the canyon, a scouting band of displaced orcs arrives looking for shelter. Fighting or driving them off foreshadows the wider orc migration caused by Cryovain.",
        },
        {
          id: "dip-ch1-s6",
          kind: "dm-notes",
          title: "Starter Quest 3 — Gnomengarde (Paranoid Kings & the Mimic)",
          text: "Location: A mist-drenched waterfall cavern southeast of Phandalin housing an eccentric clan of rock gnomes.\n- Regional Effect — Wild Magic: Residual faerie magic saturates the caves. Whenever a spell of 1st level or higher is cast inside Gnomengarde, roll a d20 on a whimsical wild magic surge effect (harmless glows, floating hair, temporary color shifts, or brief levitation).\n- Key Cavern Areas:\n  * Guard Post (G6): Eccentric inventor Facktoré sits inside a rotating four-crossbow barrel-crab contraption, firing nervously at unannounced visitors (Persuasion DC 10 or calling out peacefully stops her).\n  * Kitchen & Spinning Blades (G8–G9): Waterwheel-powered rotating blades guard the bridge into the wine cellar; timing a dash or pulling the wall lever (Investigation DC 12) halts them safely.\n  * Wine Cellar / Barrel Room (G11): A shapeshifting mimic has already devoured two gnomes and currently masquerades as a mushroom-wine barrel. Investigation DC 12 spots faint residue or an extra barrel out of alignment. Beware its adhesive pseudopod.\n  * Workshop (G13): Inventors Fibblestib and Dubblebub eagerly explain that King Korboz has gone paranoid and locked himself and his husband King Gnerkli in the royal bedroom (G14).\n- Resolution & Rewards: Once the mimic is slain, Persuasion or Intimidation (DC 12) coaxes Kings Korboz and Gnerkli out of hiding. Grateful, they grant Harbin's request—offering a hat of wizardry, a pole of collapsing, a clockwork amulet, and a wand of pyrotechnics (plus a wizard's spellbook in the treasury).",
        },
        {
          id: "dip-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Phandalin Hub & Gnomengarde Caverns",
          text: [
            "     N        PHANDALIN (Tier 1 Hub)          GNOMENGARDE (Caverns)",
            "     ^                                        +---------+   +-------+",
            " +--------+  +----------+  +----------+       | G14     |   | G13   |",
            " |Barthen |  |Stonehill |  |Shrine of |       | Royal   #===# Work- |",
            " |Provis. |  |Inn       |  |Luck      |       | Bedroom |   | shop  |",
            " +---#----+  +----#-----+  +----#-----+       +---------+   +---#---+",
            " ===== Main Dirt Lane (Triboar) ======                          |",
            " +---#----+  +----#-----+  +----#-----+       +---------+   +---#---+",
            " |Lionshld|  |Townmaster|  |Miner's   |       | G11     |   | G8-G9 |",
            " |Coster  |  |Hall (Job |  |Exchange  |       | Barrel  #===#Kitchen|",
            " +--------+  |Board)    |  +----------+       | (Mimic!)| ~ |Blades |",
            "             +----------+                     +---------+ ~ +---#---+",
            "                                                          ~     |",
            " Legend:  # = Door   = = Road/Bridge          +---------+~~~+---#---+",
            "          ~ = Waterfall/Stream                | G6 Crab | ~ | Entry |",
            "          G6: Facktore Turret  G11: Mimic     | Turret  #===# Pool  |",
            "          G14: Kings Korboz & Gnerkli         +---------+~~~+-------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Mid-Range Quests (Levels 3-4)
    // =========================================================================
    {
      title: "Mid-Range Quests",
      order: 2,
      levelRange: "3-4",
      location: "Sword Coast Frontier",
      description:
        "As Cryovain's hunting range expands, displaced orc warbands, burrowing ankhegs, and opportunistic wererats destabilize the Sword Coast frontier. Harbin Wester posts higher-stakes contracts across Butterskull Ranch, the Loggers' Camp, and Mountain's Toe Gold Mine, while rumors of the Shrine of Savras and Lady Alagondar's Dragon Barrow point the heroes toward both the dragon's lair and the blade forged to slay it.",
      sections: [
        {
          id: "dip-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Smoke Along the Frontier",
          text: "Columns of greasy gray smoke curl above the rolling pastures east of Phandalin, while the ancient canopy of Neverwinter Wood broods in unnatural silence to the north. Every traveler arriving at the Stonehill Inn carries fresh tales of raided ranches, vanished timber crews, and strange lightning flickering over distant hilltops.",
        },
        {
          id: "dip-ch2-s2",
          kind: "dm-notes",
          title: "Mid-Range Quest 1 — Butterskull Ranch (Big Al & the Orcs)",
          text: "Hook: Harbin posts a 100 gp bounty after smoke is spotted rising from Butterskull Ranch along the Triboar Trail, owned by retired Triboar sheriff Alfonse 'Big Al' Kalazorn.\n- Grounds & Approaches: The barn and smithy have been burned to charred frames; Big Al's prize milk cow, Petunia, wanders loose in the western pasture (Animal Handling DC 10 to calm and herd).\n- The Farmhouse: A warband of orcs (scale to roughly 2 orcs per PC, led by a scarred brute) feasts in the kitchen and parlor, tossing butter skulls and looting supplies. Stealthy scouts can peer through shattered windows to map their positions.\n- Cellar Rescue: Big Al is bound, gagged, and badly bruised in the root cellar beneath a trapdoor. Stabilizing or tending his wounds (Medicine DC 10 or healing magic) lets him arm himself and explain that the orcs fled down from the Sword Mountains after the white dragon took their peak.\n- Rewards: Harbin pays 100 gp on proof of the ranch's clearance; Big Al gratefully gifts his prized mithral chain mail (or a riding horse if Petunia is returned safely).",
        },
        {
          id: "dip-ch2-s3",
          kind: "dm-notes",
          title: "Mid-Range Quest 2 — Loggers' Camp (Tibor Wester & Ankhegs)",
          text: "Hook: Harbin pays 100 gp to haul a wagon of provisions from Barthen's Provisions north along the river into Neverwinter Wood to his half-brother Tibor Wester's logging camp.\n- The Ruined Camp: The timber palisade stands silent and battered, with collapsed cabins, overturned wheelbarrows, and fresh 5-foot earthen sinkholes.\n- Ankheg Ambushes: Three to four ankhegs lurk beneath the soft dirt around the central clearing and ruined bunkhouses. Spotting disturbed earth before stepping over a burrow requires Survival or Perception (DC 13). Ankhegs erupt using Acid Spray (Dex save DC 13) and grapple isolated scouts.\n- Tibor's Hideout: Tibor Wester has barricaded himself inside the sturdy office cabin, refusing to come out until convinced the bugs are dead (Persuasion DC 10).\n- Cultist Clue: Digging beneath the camp's central totem pole or investigating the collapsed dining hall (Investigation or Religion DC 12) uncovers a crude bundle of lightning-branded boar tusks—a Talos cult fetish planted by Anchorites of Talos to draw the ankhegs and drive settlers out of Neverwinter Wood.",
        },
        {
          id: "dip-ch2-s4",
          kind: "dm-notes",
          title: "Mid-Range Quest 3 — Mountain's Toe Gold Mine (Wererats)",
          text: "Hook: Harbin hires the party (100 gp) to escort loud, overconfident mining overseer Don-Jon Raskin to Mountain's Toe Gold Mine northeast of Phandalin.\n- The Complication: A band of lycanthropes calling themselves the Whiskered Gang—led by sharp-witted wererat alpha Zeleen Varnaster—has seized the mine after an orc horde drove them out of their former lair at the Shrine of Savras.\n- Lycanthropy & Immunity Warning: Wererats are immune to bludgeoning, piercing, and slashing damage from nonmagical, non-silvered weapons. Warn observant players (Insight or Nature DC 12) before a melee-heavy party charges into an unwinnable brawl.\n- Social Resolution (Recommended): Zeleen prefers survival over bloodshed. Persuasion or Deception (DC 12–15) can broker a deal: if the party clears the orcs out of the Shrine of Savras, the Whiskered Gang will vacate Mountain's Toe peacefully and leave Don-Jon in charge.\n- Mine Hazards: The flooded eastern drifts hide a hungry carrion crawler and a small cache of silvered mining tools and raw gold ore (useful if negotiations break down).",
        },
        {
          id: "dip-ch2-s5",
          kind: "dm-notes",
          title: "Mid-Range Quest 4 — Shrine of Savras (Orcs & Prophetic Vision)",
          text: "Location: A crumbling stone abbey dedicated to Savras, god of divination, standing south of Conyberry. Currently occupied by an orc warband and two ogres.\n- Layout & Patrols: Low broken courtyard walls, a crumbling gatehouse, and a 30-foot belfry holding a tarnished bell (secretly solid gold beneath grime, Investigation DC 15, worth 2,500 gp if hauled down). An orc lookout in the tower rings the bell if intruders approach openly.\n- The Sanctuary Altar: Inside the ruined chapel stands a massive stone altar etched with all-seeing eyes. Pushing the altar aside requires Strength (Athletics DC 15) and reveals a recessed coffer containing a mystery key and coins.\n- The Prophetic Vision: Any creature that touches the altar directly—or succeeds on an Arcana/Religion check (DC 12) while studying its carvings—falls into a brief waking trance, receiving a crystal-clear vision of Cryovain roosting atop the frozen battlements of Icespire Hold high in the Sword Mountains.",
        },
        {
          id: "dip-ch2-s6",
          kind: "dm-notes",
          title: "Mid-Range Quest 5 — Dragon Barrow (Lady Alagondar's Blade)",
          text: "Hook: Rumors in Phandalin (or a job posting after Tier 1) tell of an ancient mound shaped like a resting dragon, where Neverwinter paladin Lady Tanamere Alagondar was buried after slaying the green dragon Azdraka.\n- Exterior: The earthen tumulus rises above the rolling moors; a hidden stone entrance at the 'tail' end requires Investigation or Survival (DC 12) to clear.\n- Barrow Defenses:\n  * Narrow Corridors & Pit Traps: Three camouflaged 10-ft. pit traps line the main spine (Perception DC 13 to spot; Dex save DC 12 or fall for 2d6 piercing damage onto rusted spikes).\n  * Spectral Guardians: Two will-o'-wisps lure greedy explorers toward the traps, while an invisible stalker bound to the burial vault attacks anyone who disturbs the paladin's sarcophagus.\n  * Skeletal Steed: The articulated bones of Lady Alagondar's warhorse animate if the party takes the sword without showing respect (Religion DC 12 to offer a respectful salute calms it).\n- Key Reward: Embedded in Azdraka's bleached skull lies the Dragonslayer longsword (+1 longsword, deals an extra 3d6 damage to dragons)—the single most valuable asset for Chapter 4.\n\nMilestones: Advance to level 4 after completing 2 mid-range quests; advance to level 5 after completing 4 mid-range quests (or recovering the Dragonslayer).",
        },
        {
          id: "dip-ch2-s7",
          kind: "handout",
          title: "Handout: Shrine of Savras Vision Fragment",
          text: "As your palm meets the cold stone of Savras's altar, the ruined chapel dissolves into whipping snow. You soar above jagged, ice-sheathed peaks until a shattered mountain fortress looms ahead—a squat gatehouse joined by a narrow stone bridge to a jagged main keep. Coiled atop the wind-scoured rooftop battlements, a pale white wyrm spreads frost-rimmed wings and roars into the gale, its amber eyes locking onto yours for a heartbeat before the vision snaps shut.",
        },
        {
          id: "dip-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Shrine of Savras & Dragon Barrow",
          text: [
            "     N         SHRINE OF SAVRAS                DRAGON BARROW (Subterranean)",
            "     ^                                               +-----------+",
            " +--------+------------------------+                 | Vault     |",
            " | Belfry |   Ruined Courtyard     |                 | Azdraka's |",
            " | (Gold  |   (Orcs & Ogres)       |                 | Skull +   |",
            " |  Bell) #                        |                 | Blade (*) |",
            " +--------+        +-------+-------+                 +-----#-----+",
            " | Guard  |        | Sanct.| Altar |                       |",
            " | Room   #        # (Eye  | Vision|                 +-----+-----+",
            " +--------+        | Floor)| (*)   |                 | Sarcoph.  |",
            " | Gate   #========+-------+-------+                 | (Stalker) |",
            " +---#----+                                          +-----#-----+",
            "     |  South Trail to Phandalin                           | [Pit]",
            "                                                     +-----+-----+",
            " Legend:  # = Door/Gate   = = Flagstones             | Hall of   |",
            "          (*) = Key Objective (Altar / Blade)        | Wisps     |",
            "          [Pit] = 10ft Spiked Pit (DC 13)            +-----#-----+",
            "                                                           v Entry",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Advanced Quests (Levels 4-5)
    // =========================================================================
    {
      title: "Advanced Quests",
      order: 3,
      levelRange: "4-5",
      location: "Sword Mountains",
      description:
        "With Cryovain growing bolder and the Anchorites of Talos whipping Neverwinter Wood and the Sword Coast into storm-wracked chaos, the party must secure an evacuation refuge for Phandalin at haunted Axeholm and dismantle the Talos cult's operations across Woodland Manse, the Circle of Thunder, and the Tower of Storms before ascending Icespire Peak.",
      sections: [
        {
          id: "dip-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Thunder Over Neverwinter Wood",
          text: "Bruised storm clouds boil inland from the Trackless Sea, spitting jagged violet lightning onto the treetops of Neverwinter Wood. To the south, the weathered iron gates of an ancient dwarven mountain fastness yawn dark against the cliff face—Phandalin's last hope for shelter if the white dragon descends on the town.",
        },
        {
          id: "dip-ch3-s2",
          kind: "dm-notes",
          title: "Advanced Quest 1 — Axeholm (Fortress Refuge & Banshee Vyldara)",
          text: "Hook: Harbin Wester offers 250 gp to clear Axeholm, a carved dwarven stronghold 15 miles south of Phandalin, so the townsfolk can evacuate there if Cryovain attacks.\n- Entry & Gauntlet: The massive iron portcullis is lowered. Parties can force it (Strength DC 20), slip through arrow slits, or scale a 30-foot stone chimney to the upper barracks (Athletics DC 15) to reach the winch room.\n- Lower Level Threats: Packs of ghouls prowl the main hall, dining room, and forge, while stirges cling to the vaulted ceilings. Heavy barred doors require Athletics (DC 15) to pry open.\n- Upper Level & Vyldara: Years ago, moon-elf envoy Vyldara tried to incite rebellion and was executed in the fortress; her vengeful banshee spirit drove the dwarves out. She haunts the upper hall near the throne and barracks.\n  * Social vs. Combat: Vyldara is bitter and volatile; a thoughtful appeal or respectful promise to lay her remains to rest (Persuasion or Intimidation DC 15) can avoid immediate violence, though she attacks if insulted. Warn players about her Wail (Con save DC 13 or drop to 0 HP) and encourage spreading out.\n- Reward: Clearing Axeholm secures Phandalin's refuge, earns Harbin's 250 gp, and yields a dread helm, dwarven smithing tools, and a sealed vault chest.",
        },
        {
          id: "dip-ch3-s3",
          kind: "dm-notes",
          title: "Advanced Quest 2 — Falcon's Hunting Lodge & Woodland Manse",
          text: "Falcon's Hunting Lodge: A palisaded sanctuary deep in Neverwinter Wood owned by Falcon the Hunter (proud veteran tracker), served by elderly cook Corwin and stablehand Pell. Falcon offers free shelter in exchange for a bottle of fine wine (or news of the orc hordes) and tasks the party with rooting out the half-orc cultists at Woodland Manse (rewarding a pair of boots of elvenkind or his lasting alliance).\n\nWoodland Manse: A vine-choked stone manor formerly owned by an elven wizard, now the headquarters of half-orc Anchorite of Talos Grannoc.\n- Outer Courtyard & Gulthias Tree: A corrupted well-courtyard houses a pulsing Gulthias tree surrounded by needle, vine, and twig blights. Destroying the tree prevents new blights from spawning.\n- Manor Rooms: Orc warriors guard the shattered ground floor while wild boars (some secretly shapechanged anchorites) root in the courtyard. Upstairs, Grannoc conducts storm-prayers in the library/study.\n- Clues & Counterattack: Grannoc's notes reveal a map to the Circle of Thunder and plans to summon Gorthok the Thunder Boar. If the party alerts the cultists and retreats to Falcon's Lodge, the orcs and Gorthok may stage a dramatic nighttime siege against Falcon's palisade!",
        },
        {
          id: "dip-ch3-s4",
          kind: "dm-notes",
          title: "Advanced Quest 3 — Circle of Thunder (Storm Ritual & Gorthok)",
          text: "Location: A bleak, wind-scoured hilltop deep in Neverwinter Wood ringed by weathered standing stones carved with lightning bolts.\n- The Ritual: Three Anchorites of Talos chant inside the stone circle beneath a howling tempest, channeling divine storm energy to summon Gorthok the Thunder Boar. An Arcana or Survival check (DC 14) reveals that breaking two anchorites' concentration or toppling the blood-soaked central altar disrupts the summoning.\n- Gorthok the Thunder Boar: If the ritual completes (or triggers when the party attacks), Gorthok manifests in a clap of thunder. Tactics: Gorthok charges aggressively with Tusks and Lightning Hooves, relying on its Relentless trait (drops to 1 HP instead of 0 once) to stay standing for a final gore.\n- Hilltop Caves: Beneath the southern slope, tunnels shelter orc guards led by Yargath and store cult offerings—including a necklace of fireballs (or storm-blessed potion cache) and silvered daggers.",
        },
        {
          id: "dip-ch3-s5",
          kind: "dm-notes",
          title: "Advanced Quest 4 — Tower of Storms (Moesko & the Lighthouse)",
          text: "Location: A jagged coastal promontory along the High Road where a ruined lighthouse shines an eerie green-white beam, luring merchant vessels onto the shoals.\n- Causeway & Sea Stacks: A narrow rocky causeway (slippery in storm spray, Athletics/Acrobatics DC 12) leads to the cliff. Harpies perch on the upper sea stacks, attempting to lure climbers into the surf with Luring Song (Wis save DC 11).\n- Moesko's Sanctum: Inside the lighthouse tower, half-orc anchorite Moesko commands the storm shrine and guards the beacon room. Moesko wields thunderwave, lightning bolt, and clawed melee strikes.\n- The Beating Heart Puzzle: Moesko's still-beating heart is pinned beneath the lightning-charged beacon apparatus at the top of the tower. If Moesko is slain without destroying his heart, he reforms within 24 hours. Safely dismantling the charged rig or piercing the heart requires Arcana or Sleight of Hand (DC 15; failure deals 2d8 lightning damage).\n- Shipwreck Salvage: Extinguishing the cursed beacon lets divers salvage nearby wrecks for a +1 weapon, chests of trade coin, and a charm of the storm.\n\nMilestone: Advance to level 6 after securing Axeholm and breaking the Talos cult's hold on the frontier.",
        },
        {
          id: "dip-ch3-s6",
          kind: "handout",
          title: "Handout: Falcon's Sword Mountains Briefing",
          text: "Rough charcoal notes handed over by Falcon the Hunter:\n- 'The half-orc storm priests drove the surviving mountain orcs into the woods after the white dragon claimed Icespire Peak. Cut off their ritual stones at the Circle of Thunder and their lighthouse on the coast, or they will burn Phandalin before the wyrm gets the chance.'\n- 'When you are ready for the dragon, follow the old warlord's mule track up the south face of Icespire Peak. Bring heavy furs, climbing rope, and whatever dragon-killing steel you found in the barrow.'",
        },
        {
          id: "dip-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Axeholm Fortress (Lower & Upper Levels)",
          text: [
            "     N         AXEHOLM — LOWER LEVEL             AXEHOLM — UPPER LEVEL",
            "     ^                                           +-------------------+",
            " +--------+--------+--------+                    | U4 Throne & Crypt |",
            " | L5     | L6     | L7     |                    | (Vyldara Banshee) |",
            " | Forge  # Great  # Dining |                    +---------#---------+",
            " |        | Hall   | Hall   |                              |",
            " +--------+---#----+--------+                    +---------#---------+",
            " | L3     | L4     | L8     |                    | U2 Upper Hallway  |",
            " | Guard  # Inner  # Storage|                    | (Spiders/Webs)    |",
            " | Rooms  | Entry  | (Vault)|                    +---#-----+-----#---+",
            " +--------+---#----+--------+                        |     |     |",
            "          | L2     |                             +---#-+ +-+---+ +-#-+",
            "          |Gauntlet|=== Portcullis               | U1  | | U3  | | = |",
            "          +---#----+    (Winch at U1)            |Winch| |Barr.| |Chm|",
            "              v  Mountain Trail                  +-----+ +-----+ +---+",
            " Legend: # = Door/Gate   = = Chimney/Stairs   U1: Portcullis Winch",
            "         L6: Ghoul Pack  U4: Banshee Vyldara  Chm: 30ft Climb (DC 15)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Icespire Hold (Levels 6-7)
    // =========================================================================
    {
      title: "Icespire Hold",
      order: 4,
      levelRange: "6-7",
      location: "Icespire Hold",
      description:
        "High atop a 2,500-foot ridge in the Sword Mountains stands Icespire Hold, the ruined stone stronghold of long-dead warlord Delsendra Amzarr—now claimed as the frozen lair of Cryovain the Young White Dragon. To end the wyrm's reign of terror, the heroes must brave the freezing ascent, outmaneuver a rival band of mercenaries called the Stone-Cold Reavers, and survive an aerial showdown on the ice-sheathed battlements.",
      sections: [
        {
          id: "dip-ch4-s1",
          kind: "read-aloud",
          title: "Scene: The Frozen Battlements of Icespire Peak",
          text: "Thin mountain air burns your lungs as the switchback trail crests a knife-edge ridge 2,500 feet above the valley floor. Clinging to the crag ahead sits Icespire Hold: a jagged squat gatehouse linked by a narrow, rime-crusted stone bridge to a towering fortress of wind-blasted granite. High above the broken parapets, frost-rimed wings snap open against the leaden sky, and a bone-rattling roar rolls down the mountainside.",
        },
        {
          id: "dip-ch4-s2",
          kind: "dm-notes",
          title: "Frozen Ascent & The Gatehouse (Areas H1–H7)",
          text: "Approach & Weather: Extreme cold grips Icespire Peak (characters without cold-weather gear make Constitution saves DC 10 per hour or gain exhaustion). Icy ledges along the final climb require Athletics or Acrobatics (DC 13) to avoid slipping.\n- Gatehouse Exterior & Stables (H1–H3): Frozen stables hold dead mules and battered supplies. Arrow slits along the gatehouse walls grant three-quarters cover to defenders inside.\n- Gatehouse Barracks (H4) & Guardrooms (H5–H6): Occupied by the rival Stone-Cold Reavers (see next section). Archways stand 15 feet high with flaking mortar and drifting snow.\n- The Stone Bridge & Iron Bell (H7): A narrow, railing-free stone span bridges a sheer 100-foot chasm between the gatehouse and the main keep. An iron warning bell hangs beside the eastern arch. Ringing the bell—or fighting loudly on the bridge—immediately alerts Cryovain on the roof (H20) and any Reavers inside H4.",
        },
        {
          id: "dip-ch4-s3",
          kind: "dm-notes",
          title: "The Stone-Cold Reavers & Undercroft Bypass (Area H4 & H21–H23)",
          text: "Rival Mercenaries: Four ruthless sellswords—Syleen Wintermoon, Runa Vokdottir, Brakkis Elspaar, and Jabarl the Orc-Biter (veteran stat blocks; consider varying one as a scout or berserker for tactical variety)—are holed up in the gatehouse barracks (H4). They wrongly believe Cryovain has amassed a giant hoard inside the keep and are waiting for the dragon to fly out hunting so they can plunder it.\n- Three-Way Dynamic:\n  1. Parley / Bluff: Persuasion or Deception (DC 14) can convince them there is no hoard, buy a temporary truce to slay the dragon together (expect betrayal once Cryovain falls), or trick them into drawing the wyrm's breath.\n  2. Ambush / Combat: Fighting four veterans in cramped corridors is brutal—and loud combat risks pulling Cryovain straight down onto the bridge.\n- The Undercroft Secret Route (H21–H23): A narrow ice-slick ledge below the outer cliffs (Survival or Perception DC 14 to spot) leads into the fortress crypts and undercroft. Clearing the frost-rimed tombs lets stealthy parties ascend a hidden spiral stair straight into the main fortress, bypassing both the Stone-Cold Reavers and the exposed stone bridge.",
        },
        {
          id: "dip-ch4-s4",
          kind: "dm-notes",
          title: "Main Fortress, Orc Remnants & Roof Access (Areas H8–H19)",
          text: "Inside the shattered granite keep of warlord Delsendra Amzarr, freezing drafts howl through broken lancet windows and icicles hang like spears.\n- Audience Chamber (H12) & Dining Hall (H13): Tattered banners, splintered trestle tables, and frozen orc corpses mark the slaughter Cryovain inflicted when seizing the keep. Rummaging through the debris yields intact climbing gear and cold-iron weaponry.\n- Warlord's Quarters & Orc Chief's Lair (H18–H19): The frozen body of the displaced orc war chief lies slumped beside shattered chests. Searching the room uncovers warlord Delsendra's surviving valuables (coins, gems, potions of cold resistance if the DM wants to reward thorough exploration) and a notched dwarven-forged +1 battleaxe (or Hew, dealing maximum damage to plant creatures).\n- Rooftop Stairwells: Two narrow stone staircases climb toward the open-air roof battlements (H20). Characters listening at the top (Perception DC 12) hear slow, rasping breaths and claws scraping across sheet ice.",
        },
        {
          id: "dip-ch4-s5",
          kind: "dm-notes",
          title: "Climax — Cryovain the Young White Dragon & Epilogue (Area H20)",
          text: "The Arena (Area H20): An exposed, snow-drifted rooftop surrounded by crumbling 3-foot crenellations with a 2,500-foot sheer drop beyond. Patches of black ice treat dashing creatures to Acrobatics (DC 12) or fall prone.\n- Cryovain (Young White Dragon, CR 6): Animalistic, cruel, and fiercely territorial. For a well-equipped level 6–7 party carrying the Dragonslayer longsword, maximize Cryovain's HP (around 170–190 HP) or add a freezing mountain gale (initiative count 20: DC 13 Str save or pushed 10 ft. toward the edge).\n- Tactical Playbook:\n  1. Cold Breath Economy: Open with Cold Breath (DC 15 Con save, 10d8 cold) targeting characters bottlenecked in the stairwell exits; prioritize recharging (5–6) while airborne.\n  2. Aerial Hit-and-Run: Use Cryovain's 80-ft. fly speed to swoop down, bite/claw, and wheel out over the chasm out of melee reach, forcing ranged fire, readied actions, or grappling tactics.\n  3. Target Priority: Cryovain instinctively focuses on spellcasters dealing fire damage and whoever swings the gleaming Dragonslayer blade.\n- Epilogue: Slaying Cryovain sends word racing across the Sword Coast. Townmaster Harbin Wester finally unlocks his door to host a roaring victory feast at the Stonehill Inn, Phandalin's evacuated citizens return from Axeholm, and the heroes earn lasting renown—opening natural hooks into the Leilon rebuild (Storm Lord's Wrath).",
        },
        {
          id: "dip-ch4-s6",
          kind: "handout",
          title: "Handout: Dragonslayer & Icespire Hold Approach Notes",
          text: "Scouting Notes Compiled Before the Ascent:\n- Cold Immunity: White dragons shrug off freezing magic and exhale blasts of lethal frost. Spread out at stair exits and anchor yourselves against the mountain wind.\n- Lady Alagondar's Blade: Keep the Dragonslayer longsword ready for when the wyrm lands—its edge bites deep through draconic scales.\n- Back-Door Rumor: Old dwarven miners claim Delsendra Amzarr carved a secret crypt exit below the southern cliff face, bypassing the narrow stone bridge entirely.",
        },
        {
          id: "dip-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Icespire Hold (Gatehouse, Keep & Roof)",
          text: [
            "     N        ICESPIRE HOLD (2,500 ft Peak)       ROOFTOP LAIR (H20)",
            "     ^                                            +------------------+",
            " +---------+             +----------------+       |  ~ ~  Ice  ~ ~   |",
            " | H1-H3   |             | H12 Audience   |       |    CRYOVAIN      |",
            " | Stables |             | Hall & H13     |       |  (Young White    |",
            " +----#----+   H7 Stone  | Dining         |       |   Dragon Roost)  |",
            " | H4      |    Bridge   +---#--------#---+       |   [=]      [=]   |",
            " | Barracks#=====*=======# H8 Entry   |H18|       +----^--------^----+",
            " |(Reavers)|  (Bell *)   | Hall       #H19|         Sheer 2,500ft Drop",
            " +----#----+             +-----#------+---+",
            " | H5-H6   |                   |                  Legend:",
            " | Guards  |             +-----+----------+       # = Door/Arch",
            " +---------+             | H21-H23 Secret |       = = Bridge / Stairs",
            "     ^                   | Undercroft [=] |       * = Iron Alarm Bell",
            "  Switchback             +----------------+       ~ = Slick Ice (DC 12)",
            "  Trail Up                 ^ Cliff Ledge Entry    [=] = Roof Stairs",
          ].join("\n"),
        },
      ],
    },
  ];
}
