import type { TemplateChapter } from "../../types";

/**
 * Full 6-chapter DM guide structure for Rise of the Runelords (RotR).
 * Preserves exact canonical order (1-6), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function rotrChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Burnt Offerings (Levels 1-4)
    // =========================================================================
    {
      title: "Burnt Offerings",
      order: 1,
      levelRange: "1-4",
      location: "Sandpoint, Thistletop",
      description:
        "A joyful autumn consecration in the frontier town of Sandpoint turns bloody when shrieking goblin raiders storm the square. Following the trail through the Sandpoint Glassworks, an ancient Thassilonian runewell beneath the town, and the coastal briar-fortress of Thistletop, the heroes confront the fallen aasimar Nualia Tobyn before she can unleash a demon-blessed second raid.",
      sections: [
        {
          id: "rotr-ch1-s1",
          kind: "read-aloud",
          title: "Scene: The Swallowtail Festival Interrupted",
          text: "Lanterns sway above the cobbled square outside Sandpoint's newly rebuilt cathedral as thousands of pale swallowtail butterflies lift into the crisp autumn air. Before Father Zantus can finish his blessing, a ragged shriek splits the applause. A wagon erupts in alchemical flame, and wild-eyed goblins spill from beneath the festival booths, singing gleeful murder-chants as they hack at ropes, tents, and fleeing townsfolk.",
        },
        {
          id: "rotr-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Sandpoint NPCs & Milestones",
          text: "Starting Level: 1. Anchor the heroes emotionally to Sandpoint early—this town is their home base for the entire campaign.\n- Mayor Kendra Deverin: Pragmatic, warm, and beloved; coordinates town relief and hires the party for civic trouble.\n- Sheriff Belor Hemlock: Stoic Shoanti lawman who respects competence and leaves to request Magnimar reinforcements mid-chapter, trusting the party to watch Sandpoint.\n- Ameiko Kaijitsu: Spirited owner of the Rusty Dragon Inn and estranged sister of Tsuto; offers free lodging and acts as a loyal ally.\n- Aldern Foxglove: Flamboyant noble rescued during the raid. Have him invite the party on a boar hunt and fixate subtly on one PC—this seeds Chapter 2's Skinsaw Murders.\n- Brodert Quink: Eccentric local sage obsessed with Thassilonian ruins (especially the Old Light).\n\nMilestones: Level 2 after the Swallowtail Raid and Sandpoint investigations; Level 3 after clearing the Glassworks and Catacombs of Wrath; Level 4 upon defeating Nualia at Thistletop.",
        },
        {
          id: "rotr-ch1-s3",
          kind: "dm-notes",
          title: "Swallowtail Festival Raid & Sandpoint Investigations",
          text: "- Festival Combat Waves: Run three escalating skirmishes—first a chaotic mob at the cathedral square, second a goblin warchanter and pyros near the White Deer Inn, and third a goblin commando mounted on a goblin dog cornering Aldern Foxglove near the North Gate.\n- The Stolen Remains: The next morning, Father Zantus discovers the crypt of the late Father Tobyn (Nualia's adoptive father) was pried open during the chaos and his bones stolen (Survival DC 13 spots medium-sized booted prints alongside goblin tracks).\n- Local Side Hooks: Run the Goblin in the Closet encounter (Barrett family), the boar hunt with Aldern, and a briefing with elven ranger Shalelu Andosana, who identifies the five local goblin tribes (Birdcruncher, Licktoad, Seven Tooth, Mosswood, and Thistletop) and warns that someone is uniting them.",
        },
        {
          id: "rotr-ch1-s4",
          kind: "handout",
          title: "Handout: Excerpts from Tsuto's Journal",
          text: "Found on Tsuto Kaijitsu or in his Glassworks quarters:\n- 'The old man will not listen, so the goblins may have his furnace. Ameiko is stubborn too, though Nualia says she may still be useful if broken.'\n- 'The smuggler's tunnel under the foundry opens into older stone—she calls it a shrine of wrath. The tiny winged fiend down there feeds her dark visions.'\n- 'Once the Thistletop tribes gather behind Chief Ripnugget and the mercenaries hold the lower vault, Sandpoint will burn as Nualia commands.'",
        },
        {
          id: "rotr-ch1-s5",
          kind: "dm-notes",
          title: "Sandpoint Glassworks & Smuggler's Tunnel",
          text: "When Ameiko vanishes after receiving a note from her estranged half-elf brother Tsuto, the party tracks her to the eerily quiet Kaijitsu Glassworks.\n- Furnace Floor: Eight goblins gleefully vandalize the workshop while Lonjiku Kaijitsu's glass-encased body sits propped in a chair (Perception DC 12 spots goblin laughter before opening the doors).\n- Basement & Tsuto's Ambush: Tsuto Kaijitsu (monk/rogue skirmisher) guards the locked storeroom holding a bound and bruised Ameiko. If cornered, he tries to flee via the smuggler's tunnel toward the beach.\n- Hidden Tunnel: Beyond the smugglers' wine crates, a freshly broken brick wall (Investigation DC 12) opens into ancient carved stonework descending beneath Sandpoint.",
        },
        {
          id: "rotr-ch1-s6",
          kind: "dm-notes",
          title: "Catacombs of Wrath — Sinspawn & Runewell",
          text: "An ancient Thassilonian complex dedicated to Alaznist, Runelord of Wrath, now claimed by Nualia's demonic advisor.\n- Entrance Tunnels & Shrine of Lamashtu: Patrolled by two ferocious Sinspawn (wrath-born aberrations with splitting jaws; Lore/Arcana DC 15 identifies Thassilonian runic carvings).\n- Ancient Prison & Torture Cells: Contains mutated goblin remains and a trapped skeletal warden; a secret door (Perception DC 16) hides a cache of minor Thassilonian silver and scrolls.\n- The Minor Runewell of Wrath: A glowing orange pool of liquid wrath guarded by Erylium, a flying quasit cleric of Lamashtu. Erylium uses invisibility, altitude, and her returning dagger while summoning fresh sinspawn from the pool whenever she spills a drop of blood. Draining the pool's wrath energy (by slaying spawned creatures or using holy magic/Dispel) renders it dormant.",
        },
        {
          id: "rotr-ch1-s7",
          kind: "dm-notes",
          title: "Thistletop — Briar Approach & Goblin Stockade",
          text: "Following Tsuto's map along the Nettlewood coast leads to Thistletop, a sea-carved headland crowned by a ramshackle goblin fort.\n- Briar Tunnels: Tight, thorny passages sized for goblins (medium PCs squeeze unless cutting through) patrolled by goblin dogs and ranger ambushes. Druid/Ranger checks (Survival DC 14) find safer game trails.\n- Rope Bridge Trap: A 80-foot suspension bridge over crashing surf is rigged to snap under heavy weight (Perception DC 15 to spot frayed anchor posts; Dex save DC 14 to grab the ropes if severed).\n- Surface Stockade (Areas C1–C20): Features twin watchtowers, a kennel, a trophy hall, and Area C18 where the terrified warhorse Shadowmist is penned (Animal Handling DC 15 calms him).\n- Throne Room (Area C19): Warchief Ripnugget rides his giant gecko Stickfoot, backed by goblin commandos and a warchanter. Clearing the fort uncovers stairs descending into the ancient stone beneath.",
        },
        {
          id: "rotr-ch1-s8",
          kind: "dm-notes",
          title: "Thistletop Dungeon — Level 1 & Level 2 Bosses",
          text: "- Dungeon Level 1 (D-Areas): Carved into a colossal sunken Thassilonian statue head. Houses Nualia's mercenaries: Bruthazmus the bugbear ranger (hates elves, camps with goblin concubines in D2), Orik Vancaskerkin (reluctant human fighter—can be convinced to surrender or walk away with Persuasion DC 15 if outmatched), and Lyrie Akenja (ambitious wizard with her cat familiar, tracks arcane clues in the library).\n- Dungeon Level 2 (E-Areas): Ancient trapped halls featuring a swinging-blade/stone-pillar trap (Perception DC 16) and undead shadows in the crypts.\n- Inner Sanctum (Lamashtu Shrine): Boss fight against Nualia Tobyn (fallen aasimar paladin/cleric with a demonic clawed arm) and two Yeth Hounds (terrifying baying howl—Wis save DC 13 or frightened). Nualia fights fanatically to complete her transformation into a demon.\n- Optional Vault (Area E10 — Malfeshnekor's Prison): A sealed chamber behind secret doors (Investigation DC 18) holds Malfeshnekor, a greater barghest bound for millennia. Warn the party through eerie scratches—he is a deadly optional fight.",
        },
        {
          id: "rotr-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Thistletop Stockade & Dungeon",
          text: [
            "        N        THISTLETOP (Surface & Lower Vaults)    # = Door",
            "        ^                                               = = Stairs",
            "  ~~~~~~~~~~~~~~~  (Sea Cliffs / Surf)  ~~~~~~~~~~~~~~  ~ = Ocean",
            "       +---------+---------+---------+                  ! = Trap",
            "       | Watch   | C18     | C19     |",
            "       | Tower   # Shadow- # Throne  |  (Surface Stockade)",
            "       | (West)  | mist    | Ripnugget",
            "       +----+----+---------+----+----+  ===[Descent to L1]",
            "            |  Courtyard        |",
            "       +----+----#---!---#------+      [D2 Bruthazmus]",
            "           (Trapped Rope Bridge)             |",
            "                 |                     +-----#-----+",
            "         [Nettlewood Briars]           | L1 Halls  # [Orik /",
            "                                       |  & Crypts |  Lyrie]",
            "       +-------------+                 +-----=-----+",
            "       | E10 Prison  # (Secret)              |",
            "       | Malfeshnekor|         +-------------+-------------+",
            "       +-------------+         | L2 Lamashtu Sanctum       |",
            "                               | Nualia Tobyn + Yeth Hounds|",
            "                               +---------------------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Skinsaw Murders (Levels 5-7)
    // =========================================================================
    {
      title: "The Skinsaw Murders",
      order: 2,
      levelRange: "5-7",
      location: "Sandpoint, Foxglove Manor, Magnimar",
      description:
        "A grisly string of ritual murders bearing the seven-pointed Sihedron Rune terrorizes Sandpoint, echoing an old serial killer's spree. Tracking the obsessed ghast Aldern Foxglove to his haunted ancestral estate—the Misgivings—uncovers a deeper conspiracy: the Skinsaw Cult of Magnimar, secretly steered by Justice Ironbriar and the lamia matriarch Xanesha atop the Shadow Clock.",
      sections: [
        {
          id: "rotr-ch2-s1",
          kind: "read-aloud",
          title: "Scene: The Lumber Mill Crime Scene",
          text: "Rain drums steadily against the waterwheel of the Sandpoint Lumber Mill as Sheriff Hemlock holds a shuttered lantern over the sawdust floor. Two bodies lie twisted amid crimson-splattered timber, their faces frozen in terror and their chests carved deeply with a seven-pointed star. Pinned to a support beam by a tarnished dagger hangs a folded sheet of parchment—addressed by name to one of you.",
        },
        {
          id: "rotr-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Obsession & Milestones",
          text: "Starting Level: 5. Sheriff Hemlock recruits the heroes quietly to prevent panic reminiscent of the 'Chopper' murders five years ago.\n- The Obsession Hook: Choose the PC Aldern Foxglove fixated on in Chapter 1 (or the most charismatic/heroic PC). Aldern leaves increasingly unhinged letters at each crime scene, believing his murders are gifts of devotion.\n- Habe's Sanatorium: Investigating the sole survivor of an earlier attack leads to Grayst Sevilla, a raving, ghoul-fever-infected patient locked in Erin Habe's shady asylum outside Sandpoint. Grayst rambles about 'His Lordship' and 'the Misgivings' before turning feral.\n\nMilestones: Level 6 upon surviving Foxglove Manor and defeating Aldern; Level 7 after confronting Justice Ironbriar and Xanesha in Magnimar.",
        },
        {
          id: "rotr-ch2-s3",
          kind: "handout",
          title: "Handout: The Skinsaw Note",
          text: "Written in shaking, aristocratic ink stained with dried blood:\n'You have always seen what the common herd cannot. I have carved the star upon the unworthy so that you might follow the scent home. Come to the cliffs where the sea swallows our family's sins. Leave the rabble behind—we have much to celebrate. — Your Lordship'",
        },
        {
          id: "rotr-ch2-s4",
          kind: "dm-notes",
          title: "The Farmlands & Scarecrow Fields",
          text: "Following reports of missing farmhands south of Sandpoint brings the party to the Hambley Farm at dusk.\n- The Scarecrow Fields: A dozen burlap-stuffed scarecrows hang from wooden crosses across the misty cornfields. Half are mundane; the rest are living ghouls bound to the posts, waiting until the party passes to tear free and ambush from behind (Perception DC 15 notices faint breathing or twitching fingers).\n- Hambley Farmhouse: Inside lies a fresh Sihedron victim and tracks leading directly south along the Lost Coast cliffs toward Foxglove Manor. Watch for Ghoul Fever infection (Con save DC 13) to build dread before the manor.",
        },
        {
          id: "rotr-ch2-s5",
          kind: "dm-notes",
          title: "Foxglove Manor ('The Misgivings') — Haunts & Floors",
          text: "Perched on a crumbling sea cliff, Foxglove Manor is a living haunted house acting as the accidental phylactery of Vorel Foxglove. Run Haunts as sudden psychological/spectral traps (Perception DC 15–18 to sense chills/whispers before trigger; Wis or Con saves DC 14–16).\n- Ground Floor: Entry hall with manticore trophy, dining hall, and Traver Foxglove's parlor haunt (compels a PC to relive his murderous breakdown). A stained-glass gallery depicts Vorel's botched lichdom.\n- Upper Floor: Cyralie's bedroom haunt (phantom fire), the children's nursery, and the master suite. Disturbing the portraits reveals family history (History or Investigation DC 14).\n- Attic & Iesha Foxglove: Behind a boarded-up door in the attic weeps Iesha Foxglove, Aldern's murdered wife risen as a revenant. If the party shows her mercy or lets her loose without attacking, she shrieks Aldern's name and charges straight down to the cellar to tear him apart—a dramatic ally in the boss fight.",
        },
        {
          id: "rotr-ch2-s6",
          kind: "dm-notes",
          title: "Foxglove Cellar & Sea Caves — Vorel's Legacy & Aldern",
          text: "- Basement & Moldy Workshop: Thick greenish-black mold coats the walls—Vorel's Phage, the necrotic fungal anchor keeping the house haunted. Burning or destroying the core fungal growth in the cavern weakens the manor's curse.\n- Sea Caves & Aldern's Lair: A natural limestone cavern battered by surf holds Aldern Foxglove (now the Skinsaw Man, a cunning ghast wearing a razor-edged war razor and a Sihedron Medallion). He switches rapidly between aristocratic charm and feral shrieking.\n- Clues Found: Aldern's desk holds a deed to the Foxglove Townhouse in Magnimar and letters from 'X' demanding he deliver more Sihedron-marked souls to the Brothers of the Seven.",
        },
        {
          id: "rotr-ch2-s7",
          kind: "dm-notes",
          title: "Magnimar — Foxglove Townhouse & Seven's Sawmill",
          text: "Traveling to the grand city of Magnimar shifts the chapter into an urban conspiracy thriller.\n- Foxglove Townhouse: Occupied by two Faceless Stalkers impersonating Aldern and Iesha to keep up appearances. Defeating them reveals ledgers tying Aldern's payments to the Brothers of the Seven at Seven's Sawmill.\n- Seven's Sawmill (Underbridge District): A noisy, multi-story water-powered lumber mill staffed by masked Skinsaw Cultists (rogues/fanatics wielding war razors). The roaring saws drown out combat noise on lower floors, allowing stealthy floor-by-floor clears.\n- Top Floor — Justice Ironbriar: High-ranking Magnimar magistrate and secret cult leader. Fights with stealth, spells, and poison while his cultists flank. His coded journal (Investigation DC 16 or Comprehend Languages) reveals he is utterly enthralled by 'Xanesha' at the Shadow Clock.",
        },
        {
          id: "rotr-ch2-s8",
          kind: "dm-notes",
          title: "The Shadow Clock — Ascent & Xanesha",
          text: "A leaning, 180-foot dilapidated clocktower beneath the giant stone span of the Irespan.\n- Ground Floor: Guarded by 'Scarecrow,' a hulking, stitched flesh golem with a pumpkin-like hood guarding the stairwell.\n- The Rickety Climb: Narrow, rotting wooden stairs wind up the hollow shaft (Dex save DC 14 on damaged landings). Halfway up, cultists or Xanesha sever the ropes holding a massive rusted bronze bell, sending it plummeting down the center shaft (Dex save DC 15, heavy bludgeoning damage).\n- Belfry Climax — Xanesha: A deadly Lamia Matriarch (serpentine lower body, clerical/arcane spells, Impaler of Thorns spear, Medusa Mask). She uses invisibility, Mirror Image, and vertical perches to ambush spellcasters. Reward: Xanesha's Sihedron Medallion and a letter from her sister Lucrecia in Turtleback Ferry mentioning Fort Rannick.",
        },
        {
          id: "rotr-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Foxglove Manor & Sea Caves",
          text: [
            "        N       FOXGLOVE MANOR ('The Misgivings')       # = Door",
            "        ^                                               = = Stairs",
            "  ~~~~~~~~~~~~~  (Sheer Cliff & Ocean Below)  ~~~~~~~~~ ~ = Sea",
            "  +-----------+-----------+-----------+                 ! = Haunt",
            "  | Stained   | Master    | Attic     |  (Upper/Attic)",
            "  | Glass !   # Suite !   # Iesha's   |",
            "  | Gallery   | (Cyralie) | Locked Rm |",
            "  +-----+-----+-----=-----+-----------+",
            "        |           |",
            "  +-----#-----+-----=-----+-----------+  (Ground Floor)",
            "  | Dining    # Main Hall # Entry     #==[Cliff Road]",
            "  | Parlor !  | (Traver!) | Manticore |",
            "  +-----------+-----=-----+-----------+",
            "                    |",
            "              +-----=-----+-----------+  (Cellar / Sea Caves)",
            "              | Vorel's   # Fungal    |",
            "              | Alchemy   | Core ~    |  [Aldern / Skinsaw Man",
            "              | Lab       | (Phage)   #=== Lair in Sea Cave ~]",
            "              +-----------+-----------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — The Hook Mountain Massacre (Levels 8-10)
    // =========================================================================
    {
      title: "The Hook Mountain Massacre",
      order: 3,
      levelRange: "8-10",
      location: "Fort Rannick, Hook Mountain",
      description:
        "Dispatched by Magnimar's Lord-Mayor to investigate radio silence from the Black Arrows rangers at Fort Rannick, the heroes uncover a gruesome ogre takeover orchestrated by Lucrecia and the stone giant necromancer Barl Breakbones. After liberating the fort, preventing a catastrophic flood at Skull's Crossing, and surviving the wrath of Black Magga, the party storms Hook Mountain itself.",
      sections: [
        {
          id: "rotr-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Rain Over Turtleback Ferry",
          text: "Sheets of cold gray rain hammer the shingle roofs of Turtleback Ferry as swollen muddy water laps angrily at the docks of Claybottom Lake. Townsfolk huddle beneath tavern eaves, whispering about the sunken pleasure barge Paradise, the endless unnatural downpour, and the ominous fact that not a single Black Arrow ranger has ridden down from Fort Rannick in three weeks.",
        },
        {
          id: "rotr-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview & Turtleback Ferry Investigation",
          text: "Starting Level: 8. Lord-Mayor Grobaras sends the party northeast to Turtleback Ferry to restore contact with Fort Rannick.\n- The Sinking of Paradise: Locals explain that a lavish gambling barge run by the mysterious 'Lady Lucrecia' recently sank with most patrons aboard—many of whom sported strange seven-pointed star tattoos (Sihedron Runes harvesting souls for Karzoug).\n- Trail to the Grauls: A ranger patrol dog or tracks near the Kreegwood lead the party to a horrific ogrekin farmstead before they reach Fort Rannick.\n\nMilestones: Level 9 after retaking Fort Rannick; Level 10 upon stabilizing Skull's Crossing and defeating Barl Breakbones inside Hook Mountain.",
        },
        {
          id: "rotr-ch3-s3",
          kind: "dm-notes",
          title: "The Graul Homestead — Ogrekin & Surviving Rangers",
          text: "A grim, backwoods horror set-piece in the Kreegwood forest.\n- Cornfield & Barn: Littered with concealed bear traps and snare pits (Perception DC 16, Dex save DC 15). Crowfood Graul and his monstrous tenderloin hounds patrol the barn, where three surviving Black Arrow rangers—Jakardros Sovark, Vale Temros, and Kaven Windstrike—are held captive.\n- Farmhouse & Mammy Graul: Inside the rotting house, inbred ogrekin defend Mammy Graul, a bloated necromancer-sorcerer wielding undead minions and spider swarms.\n- Kaven's Secret: Kaven Windstrike secretly betrayed Fort Rannick to Lucrecia after falling into debt aboard Paradise (Insight DC 16 notices his nerves; he bears a hidden Sihedron tattoo). Confronting him reveals how the ogres breached the fort.",
        },
        {
          id: "rotr-ch3-s4",
          kind: "dm-notes",
          title: "Fort Rannick — Secret Approach & Reconquest",
          text: "Over forty Kreeg ogres have slaughtered the garrison and turned Fort Rannick into a drunken abattoir. A frontal assault is suicide; Jakardros knows a secret tunnel behind the waterfall feeding the fort's moat.\n- Waterfall Tunnel & Shocker Lizards: Bypass the outer curtain wall through damp caves (Stealth DC 13) into the fort's basement cistern.\n- Keep & Courtyard: Divide and conquer—ogres are rowdy and poorly disciplined. Key threats include Jaagrath Kreeg (massive ogre barbarian patriarch), Hookmaw, and his ogrekin sons in the Great Hall.\n- Chapel / Barracks Ambush — Lucrecia: Xanesha's sister, a Lamia Matriarch, lingers in the fort's upper quarters. She uses Suggestion, invisibility, and her keen daggers; if badly wounded, she attempts to flee toward Hook Mountain to warn Barl Breakbones.",
        },
        {
          id: "rotr-ch3-s5",
          kind: "handout",
          title: "Handout: Commander Lamatar Bayden's Journal",
          text: "Recovered from the commander's ransacked quarters in Fort Rannick:\n- 'The Kreegs grow bolder every week, led by something smarter than any ogre. Scouts report stone giants on Hook Mountain's upper slopes.'\n- 'The rain has not stopped since the Shimmerglens went quiet. I fear for Myriana—I must ride to her glade tonight, even if it breaks my oath to the Arrows.'\n- 'If the Storval Deep rises much higher, the ancient dam at Skull's Crossing will burst and drown every soul in Turtleback Ferry.'",
        },
        {
          id: "rotr-ch3-s6",
          kind: "dm-notes",
          title: "Shimmerglens, Black Magga & Skull's Crossing",
          text: "Even after retaking Fort Rannick, catastrophic rains swell Claybottom Lake.\n- Flood & Black Magga: While passing through Turtleback Ferry during a flash flood, the ancient primordial aquatic horror Black Magga surges out of the lake, smashing buildings and unleashing confusing breath. She retreats once reduced to half HP—this is a frantic rescue-and-survive set-piece.\n- Shimmerglens: An enchanted swamp blighted by grief. Commander Lamatar's lover, the nymph Myriana, is now a mournful ghost. Promising to recover Lamatar's body from Hook Mountain earns her blessing and lifts the storm.\n- Skull's Crossing: A colossal Thassilonian dam carved with giant stone skulls. Floodgates are jammed while a tribe of scrag/trolls under Wet Papa Grazuul lurks inside. Deep in the control chamber, two ancient magic circles once bound pit fiends to power the sluices—one is dead, the other nearly drained. Heroes must either fuel the circle with arcane/divine energy (Arcana DC 17) or manually crank the rusted gears under pressure to relieve the reservoir.",
        },
        {
          id: "rotr-ch3-s7",
          kind: "dm-notes",
          title: "Hook Mountain Clanhold — Kreeg Caverns & Barl Breakbones",
          text: "Scaling the blizzard-lashed cliffs of Hook Mountain leads to the Kreeg ogre clanhold.\n- Outer Caverns: Guarded by Kreeg ogre sentries and massive snow-slick ledges (Athletics DC 14).\n- Hag Coven Lair: A coven of Annis Hags allied with Barl brews curses in a side grotto; breaking their coven quickly stops devastating shared spells.\n- Barl Breakbones' Sanctum: The stone giant necromancer rules from a bone-strewn throne room, flanked by Kreeg bodyguards and the reanimated undead corpse of Commander Lamatar Bayden (returning Lamatar's remains to Myriana fulfills her quest).\n- Boss Tactics: Barl fights from behind undead shields, tossing boulders and necrotic rays. Defeating him uncovers a crystal scrying basin showing a massive stone giant army mustering at Jorgenfist under Mokmurian—and marching toward Sandpoint!",
        },
        {
          id: "rotr-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Fort Rannick & Secret Waterfall Approach",
          text: [
            "        N           FORT RANNICK (Kreeg-Occupied)       # = Door",
            "        ^                                               = = Stairs",
            "    ~~~~~~~~~~ (Waterfall / Cliff) ~~~~~~~~~~           ~ = Water",
            "         |  [Secret Cave Tunnel]",
            "         v",
            "    +----+----+-----------+-----------+     (Upper Keep)",
            "    | Cistern | Barracks  | Chapel    |",
            "    | Entry   # (Ogres)   # Lucrecia  |",
            "    +----+----+-----#-----+-----+-----+",
            "         |          |           |",
            "    +----#----------+-----#-----+-----+     (Main Level)",
            "    | Great Hall    # Courtyard       |",
            "    | Jaagrath Kreeg| (Ogre Patrols)  |",
            "    +---------------+--------+--------+",
            "                             |",
            "                     +-------#-------+",
            "                     | Gatehouse     |===[Road to Turtleback",
            "                     +---------------+    Ferry & Grauls]",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Fortress of the Stone Giants (Levels 11-13)
    // =========================================================================
    {
      title: "Fortress of the Stone Giants",
      order: 4,
      levelRange: "11-13",
      location: "Sandpoint, Jorgenfist",
      description:
        "A warband of stone giants and a red dragon descend upon Sandpoint in a thunderous raid, forcing the heroes to defend their home before tracking the army across the Storval Plateau to Jorgenfist. Infiltrating the sprawling giant encampment and forging an alliance with the dissident elder Conna the Wise, the party descends into an ancient Thassilonian library beneath the Black Tower to confront Mokmurian.",
      sections: [
        {
          id: "rotr-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Boulders Over Sandpoint",
          text: "The cathedral bell clangs wildly as the ground shudders beneath Sandpoint's cobblestones. Massive granite boulders arc over the northern palisade, shattering rooftops in clouds of splinters and dust. Above the smoke wheels a crimson dragon, its roaring breath igniting the garrison stables while towering stone giants stride through the North Gate swinging iron-banded clubs.",
        },
        {
          id: "rotr-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Sandpoint Raid & Storval Trail",
          text: "Starting Level: 11. This chapter opens with an unforgettable defense of the town the heroes have protected since Level 1.\n- Sandpoint Raid: Stone giant raiders under Teraktinus strike multiple districts simultaneously (North Gate, Old Light, Cathedral Square) while Longtooth the Adult Red Dragon strafes the town from above. Track town damage—if the party intercepts Teraktinus quickly and bloodies Longtooth, the dragon flees back to Jorgenfist.\n- The Storval Plateau: Interrogating a captured giant or following their trail leads up the colossal Storval Stairs onto the arid plateau. Optional wilderness encounters include a giant scouting party and Shoanti tribe diplomacy (the Sklar-Quah or Skoan-Quah can offer intel on Jorgenfist's defenses).\n\nMilestones: Level 12 upon infiltrating Jorgenfist's lower caverns; Level 13 after defeating Mokmurian and uncovering the truth about Runeforge.",
        },
        {
          id: "rotr-ch4-s3",
          kind: "dm-notes",
          title: "Jorgenfist Exterior — Giant Camp & Black Tower",
          text: "Built atop a rocky promontory overlooking a deep river gorge, Jorgenfist is surrounded by a massive encampment of allied giant tribes.\n- Valley of Camps: Dozens of hill, stone, and taiga giants camp in tents outside the fortress walls, along with dire bears and mammoths. Make clear that charging the entire army head-on is lethal; reward invisibility, flight, disguises, or scaling the rear gorge cliffs (Athletics DC 16 or Stealth DC 15).\n- The Black Tower: A seamless, 100-foot spire of ancient Thassilonian obsidian rising from the inner courtyard. Harpies nest in its upper battlements, and stone giant sentries patrol the curtain wall.",
        },
        {
          id: "rotr-ch4-s4",
          kind: "dm-notes",
          title: "Jorgenfist Keep & Upper Caverns",
          text: "- Curtain Wall & Gatehouse: Guarded by elite stone giant rock-throwers who trigger an iron gong if alerted.\n- Longtooth's Roost: If the red dragon survived the Sandpoint raid, he broods atop a ruined watchtower or cavern shelf overlooking the courtyard, nursing a grudge and hoarding plundered Varisian gold.\n- Upper Barracks & Shrine: Patrols led by Galenmir (a loyal stone giant elder) and a pair of lamia harridans serving as Mokmurian's arcane advisors. A hidden shaft in the valley floor (Survival DC 16) drops into the rear caves, bypassing the main garrison.",
        },
        {
          id: "rotr-ch4-s5",
          kind: "dm-notes",
          title: "Lower Caverns — Conna the Wise & Giant Factions",
          text: "Beneath Jorgenfist's courtyard lies a vast network of giant-carved caverns.\n- Conna the Wise: An ancient, silver-haired stone giant elder confined to a quiet side cavern after speaking out against Mokmurian's alliance with lamias and Thassilonian necromancy. If approached respectfully (Persuasion DC 14), she reveals that Mokmurian murdered her husband, points out the secret sealed entrance to the Ancient Library, and promises to rally traditionalist stone giants to disperse the army once Mokmurian falls.\n- Cavern Hazards: Watch for giant-sized pit traps, a fierce troll/redcap pack in the refuse caves, and lamia patrols guarding the spiral descent into the obsidian library.",
        },
        {
          id: "rotr-ch4-s6",
          kind: "dm-notes",
          title: "The Ancient Thassilonian Library & Mokmurian",
          text: "A ten-thousand-year-old vault of brass shelves, glowing crystal globes, and preserved runic scrolls.\n- Automated Defenses: Clockwork librarians and stone golems attack intruders lacking a Sihedron token. Hallways contain magical disintegration/transmutation glyph traps (Investigation DC 17 to spot; Dispel Magic or Thieves' Tools DC 18).\n- Boss Fight — Mokmurian: A brilliant, corrupted stone giant transmutation wizard. He pre-buffs with Stoneskin, Fly, and Fog Cloud/Cloudkill, using his massive reach and Fog-Cutting Lenses to strike while obscured and throwing high-level transmutation spells (Disintegrate, Flesh to Stone).\n- Karzoug's Warning: As Mokmurian dies, golden light flares in his eyes—Karzoug briefly speaks through his corpse, mocking the heroes as insignificant thieves before the giant collapses. Searching the library reveals Runeforge's legend and clues pointing back to a hidden vault beneath Sandpoint.",
        },
        {
          id: "rotr-ch4-s7",
          kind: "handout",
          title: "Handout: Library Scrolls — The Secret of Runeforge",
          text: "Translated from ancient Thassilonian tablets in Mokmurian's study:\n'Before Earthfall broke the sky, the seven Runelords built Runeforge deep beneath the Kodar peaks—a hidden sanctuary where wizards of every sin forged weapons of pure runic power. Only weapons tempered in the Runeforge Pool with the opposing schools of Abjuration and Evocation can shatter the Transmutation wards of the Runelord of Greed. The key to Runeforge's gate was last recorded by a mad scribe beneath the coast of Shalast's southern rim.'",
        },
        {
          id: "rotr-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Jorgenfist Courtyard & Lower Library",
          text: [
            "        N        JORGENFIST & ANCIENT LIBRARY           # = Door",
            "        ^                                               = = Stairs",
            "  +-----+-----+     (Giant Valley Camps)     +----+     ~ = Gorge",
            "  | Gatehouse |==============================|    | [Longtooth's",
            "  +-----#-----+                              |    |  Roost]",
            "        |            Courtyard               +----+",
            "  +-----+-----+     +---------+     +---------+",
            "  | Barracks  #     | Black   |     | Harpy   |",
            "  | (Galenmir)|     | Tower   |     | Spire   |",
            "  +-----------+     +----=----+     +---------+",
            "                         |  (Descent to Lower Caverns)",
            "        +-----------+----=----+-----------+",
            "        | Conna the # Giant   # Lamia     |  ~~~~~ (River Gorge",
            "        | Wise      | Caves   | Quarters  |  ~~~~~  Secret Shaft)",
            "        +-----+-----+---------+-----------+",
            "              | (Secret Library Door)",
            "        +-----#-----+---------+-----------+",
            "        | Clockwork # Ancient # Mokmurian |",
            "        | Hall  !   | Stacks  | Sanctum   |",
            "        +-----------+---------+-----------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Sins of the Saviors (Levels 13-15)
    // =========================================================================
    {
      title: "Sins of the Saviors",
      order: 5,
      levelRange: "13-15",
      location: "Runeforge",
      description:
        "A mysterious sinkhole beneath Sandpoint leads the heroes to the rhyming prophecies of the Scribbler, revealing the hidden mountain gate of Runeforge. After braving the ancient white dragon Arkrhyst at Rimeskull, the party enters a millennia-old extradimensional wizard complex divided into seven sin-themed wings to gather arcane reagents and temper Dominant weapons capable of opposing Karzoug.",
      sections: [
        {
          id: "rotr-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Beneath the Sandpoint Sinkhole",
          text: "Rope lanterns swing downward into the damp chasm that opened beneath Sandpoint's garrison yard. At the bottom, ancient red-stone arches frame a forgotten shrine where every inch of the walls is covered in frantic, spiraling Thassilonian verse—scratched into the rock by claws and stained with dried soot. From the shadows echoes a dry, giggling whisper that finishes its rhyme as steel scrapes stone.",
        },
        {
          id: "rotr-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, The Scribbler & Rimeskull",
          text: "Starting Level: 13. Returning to Sandpoint, the party investigates a collapsed sinkhole revealing a deeper chamber of the Catacombs of Wrath.\n- The Scribbler's Lair: Haunted by the Scribbler (an undead Lamashtu-blessed scholar/assassin who uses invisibility, poisoned blades, and terrifying illusions) alongside hounds of Tindalos or fiendish guardians. Reading the wall rhymes (Linguistics/Arcana DC 16) reveals the location of Rimeskull in the Kodar Mountains and the ritual to open Runeforge.\n- Rimeskull & Arkrhyst: Seven colossal stone Runelord heads jut from a frozen crater. The ancient white dragon Arkrhyst claims the site as his hoard. Defeating or outmaneuvering him lets the party perform the seven-school spell/item activation at the statues to open the permanent portal into Runeforge.\n\nMilestones: Level 14 after clearing three Runeforge wings; Level 15 upon forging Dominant weapons and escaping Runeforge.",
        },
        {
          id: "rotr-ch5-s3",
          kind: "handout",
          title: "Handout: The Scribbler's Prophecy of Runeforge",
          text: "Paraphrased from the frantic rhymes carved beneath Sandpoint:\n'Seven heads beneath the snow guard the forge where runelords grow.\nGreed is gold and flesh remade—oppose it with the ward and blade:\nTake the fire of Wrath's fierce heart, and Envy's shield that tears apart;\nDip thy steel where seven meet, to lay the Claimer at thy feet.'",
        },
        {
          id: "rotr-ch5-s4",
          kind: "dm-notes",
          title: "Runeforge Hub & Forging Dominant Weapons",
          text: "Runeforge exists in a timeless demiplane where descendants and immortal masters of the seven sin-schools have schemed for ten thousand years. Note: Teleportation out of Runeforge fails until the party finishes their work or destroys the central ward.\n- The Runeforge Pool: A glowing seven-pointed cauldron in the central hub. To forge Dominant weapons (which counter Karzoug's Transmutation magic, grant bonuses on saves vs. Transmutation, and deal bonus bane damage to Transmutation-attuned foes), the party must gather runic reagents from the two schools opposing Transmutation: Evocation (Halls of Wrath) and Abjuration (Abjurant Halls of Envy).\n- Faction Play: The wing masters hate one another! Clever parties can play Delvahine, Vraxeris, Azaven, and Ordikon against each other to gain intelligence, rest safely, or reduce enemy numbers.",
        },
        {
          id: "rotr-ch5-s5",
          kind: "dm-notes",
          title: "Core Wings — Halls of Wrath & Abjurant Halls of Envy",
          text: "These two wings are essential for forging Dominant weapons.\n- Halls of Wrath (Evocation): A scorching iron-and-basalt training complex ruled by Highlady Athroxis and her fanatic Warrior-Women of Wrath. Expect fireballs, lightning bolts, and fierce melee duels in the summoning arena. The molten Wrath core yields the Evocation reagent.\n- Abjurant Halls of Envy (Abjuration): Shattered and eerie—its original Abjurer masters were wiped out centuries ago by rival wings, leaving behind malfunctioning antimagic fields, dispel traps (Arcana DC 18), and relentless guardian constructs (iron golems / living wards). Recovering the Abjuration crystals here completes the Dominant formula.",
        },
        {
          id: "rotr-ch5-s6",
          kind: "dm-notes",
          title: "Wings of Lust, Pride & Gluttony",
          text: "Exploring additional wings yields treasure, lore on Xin-Shalast, and potent magical gear.\n- Iron Cages of Lust (Enchantment): Velvet-draped halls ruled by Mistress Delvahine, a cunning succubus enchantress attended by charmed warriors and alu-demons. She prefers seduction and bargains over direct combat—she may trade info on Karzoug's spies for eliminating rivals.\n- Shimmering Veils of Pride (Illusion): A dizzying hall of mirrors overseen by Vraxeris, an obsessive illusionist who relies on simulacra, mirage terrain, and prismatic walls. Shattering his mirror-clones exposes his true sanctum.\n- Ravenous Crypts of Gluttony (Necromancy): Cold catacombs commanded by Azaven, an ancient lich obsessed with consuming souls. Filled with mummies, devourers, and negative-energy traps (Con save DC 17).",
        },
        {
          id: "rotr-ch5-s7",
          kind: "dm-notes",
          title: "Wings of Sloth & Greed — Path to Xin-Shalast",
          text: "- Festering Maze of Sloth (Conjuration): A boggy, vermin-choked labyrinth presided over by Jordimandus, a bloated conjurer who summons oozes, demons, and toxic clouds rather than lifting a finger himself.\n- Vault of Greed (Transmutation): Gilded galleries guarded by Ordikon the Mithral Mage (a transmutation wizard who turns his own flesh to living mithral) and iron/stone constructs. Ordikon's vaults contain a crucial map and astronomical bearings pinpointing the hidden mountain passes to Xin-Shalast on the Mhar Massif.\n- Departure: Once Dominant weapons are forged in the Runeforge Pool, the central portal reactivates, returning the heroes to Rimeskull ready for the final ascent.",
        },
        {
          id: "rotr-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Runeforge Hub & Seven Wings",
          text: [
            "        N           RUNEFORGE (Demiplane Hub)           # = Portal",
            "        ^                                               * = Pool",
            "                   +---------------+                    ! = Trap",
            "                   | Halls of      |",
            "                   | Wrath (Evoc.) |  [Athroxis]",
            "                   +-------#-------+",
            "     +------------+        |        +------------+",
            "     | Shimmering |        |        | Abjurant   | [Envy /",
            "     | Veils      #---+    |    +---# Halls  !   |  Antimagic]",
            "     | (Pride)    |   |    |    |   | (Abjur.)   |",
            "     +------------+   +----+----+   +------------+",
            "                      |RUNEFORGE|",
            "     +------------+   |  POOL * |   +------------+",
            "     | Iron Cages #---+ (Center)+---# Vault of   | [Ordikon]",
            "     | (Lust)     |   +----+----+   | Greed      |",
            "     +------------+   |    |    |   +------------+",
            "                      |    |    |",
            "        +-------------#    |    #-------------+",
            "        | Ravenous Crypts  |    Festering     |",
            "        | (Gluttony/Lich)  |    Maze (Sloth)  |",
            "        +------------------+------------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — The Spires of Xin-Shalast (Levels 15-17)
    // =========================================================================
    {
      title: "The Spires of Xin-Shalast",
      order: 6,
      levelRange: "15-17",
      location: "Xin-Shalast, Pinnacle of Avarice",
      description:
        "Ascending the deadly, cloud-piercing slopes of the Mhar Massif, the heroes discover the gold-paved ruins of Xin-Shalast. After liberating the underground skulk tribe known as the Spared, braving rune giants, ancient dragons, and Karzoug's elite champions inside the Pinnacle of Avarice, the party steps into the Eye of Avarice for the legendary final showdown against Runelord Karzoug the Claimer.",
      sections: [
        {
          id: "rotr-ch6-s1",
          kind: "read-aloud",
          title: "Scene: The Golden Road into the Clouds",
          text: "The blizzard parts with breathtaking suddenness. Beneath your boots stretches a broad avenue paved in weathered, glittering gold, flanked by towering jade-and-marble statues whose stern faces gaze upward toward a jagged, impossible peak. Far above the frozen mist, the Pinnacle of Avarice gleams like a dagger of burnished amber against the violet sky—and at its apex pulses a blinding emerald eye.",
        },
        {
          id: "rotr-ch6-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Altitude Hazards & Mhar Massif",
          text: "Starting Level: 15. Reaching Xin-Shalast is a high-altitude expedition through the Kodar Mountains.\n- Environmental Pressures: Above 15,000 feet, thin air and biting cold impose exhaustion risks (Con save DC 14/hour without cold/altitude magic). Additionally, Karzoug's Occlusion Field drains warmth and blocks long-range teleportation into the upper city until the party wears Sihedron Rings/Medallions or breaches the Pinnacle.\n- Mountain Approach: Encounters along the frozen passes include yeti packs, a terrifying Wendigo stalking the camp at night (Wis save DC 17 against its howl), and the remains of prior Pathfinder expeditions sent by Sheila Heidmarch.\n\nMilestones: Level 16 upon entering the Pinnacle of Avarice; Level 17 prior to entering the Eye of Avarice (or upon victory as campaign capstone).",
        },
        {
          id: "rotr-ch6-s3",
          kind: "dm-notes",
          title: "Lower Xin-Shalast — The Spared & The Hidden Beast",
          text: "The vast ruined metropolis is patrolled by cloud giants, lamia harridans, and frost-bound monsters, making stealth and local allies invaluable.\n- The Spared: Deep in the ruined Slave District live the Spared, a tribe of chameleon-skinned skulks descended from ancient Thassilonian laborers. They hold prophecies of outsiders who will break their chains.\n- The Hidden Beast: The Spared are currently terrorized by the Hidden Beast, a vampiric ten-tentacled decapus lurking in a sunken cistern. Slaying it wins the Spared's fierce loyalty—they provide safe rest shelters, warn of giant patrols, and guide the party through hidden service tunnels up the mountain.",
        },
        {
          id: "rotr-ch6-s4",
          kind: "dm-notes",
          title: "Upper City Strongholds — Dragons, Giants & Leng Devices",
          text: "As the heroes climb the Avenue of Faces toward the golden spires, Karzoug's inner defenses tighten.\n- Ghlorofaex: An ancient dragon lairing near the upper treasury towers who enforces Karzoug's aerial perimeter. Can be fought or bypassed with clever stealth/illusions.\n- Rune Giants & Lamia Commanders: Massive obsidian-skinned Rune Giants command squads of storm and cloud giants, using arcane rune-sparks and dominating shouts (Wis save DC 18).\n- Leng Devices: Strange alien spires humming with planar static from the Plateau of Leng feed energy into the Occlusion Field. Sabotaging a Leng Device (Arcana DC 18 or heavy structural damage) weakens planar interference and disrupts Karzoug's scrying.",
        },
        {
          id: "rotr-ch6-s5",
          kind: "handout",
          title: "Handout: Final Briefing — Breaching the Pinnacle",
          text: "Compiled from Heidmarch expedition notes and Runeforge lore:\n- 'The Pinnacle of Avarice is sealed by golden wards; bearing a Sihedron Medallion or Ring eases passage through the Occlusion Field.'\n- 'Karzoug is a supreme master of Transmutation. Expect Time Stop, Disintegrate, Flesh to Stone, and Wish-level contingencies. Keep Dominant weapons drawn and spread out to deny area spells.'\n- 'The Runewell of Greed inside the Eye of Avarice fuels his return—shatter his focus or slay him before he can step permanently onto Golarion.'",
        },
        {
          id: "rotr-ch6-s6",
          kind: "dm-notes",
          title: "The Pinnacle of Avarice — Outer Halls & Champions",
          text: "Karzoug's towering golden palace clings to the sheer face of the Mhar Massif.\n- Wardens of Wind & Thunder: Giant elemental/storm-giant guardians defend the grand entrance colonnade and windswept bridge.\n- Viorian Dekanti: Karzoug's ruthless Champion of Greed, a heavily armored warrior wielding Chellan, the Sword of Greed (a sentient weapon that turns victims to crystal). She fights honorably but brutally in the Hall of Trophies.\n- Khalib & Apprentice Conclave: Karzoug's chief mortal archmage and his transmutation apprentices defend the upper arcane chambers alongside a Rune Giant bodyguard. Defeating them grants access to the golden teleportation circle leading directly into the Eye of Avarice.",
        },
        {
          id: "rotr-ch6-s7",
          kind: "dm-notes",
          title: "Finale — The Eye of Avarice & Karzoug the Claimer",
          text: "Stepping through the apex locus transports the heroes into a dazzling, gold-and-emerald pocket dimension hovering over the Runewell of Greed.\n- Enemy Forces: Runelord Karzoug the Claimer sits upon his floating throne wielding his Burning Glaive, flanked by a storm giant bodyguard, a Rune Giant lieutenant, and an ancient blue dragon ally (scale allies to party strength).\n- Karzoug's Tactics: Opens with Time Stop or high-level defensive buffs (Mind Blank, Spell Turning, Prismatic Wall) to split the party, then unleashes Disintegrate, Meteor Swarm, and Quickened transmutations while hovering above the Runewell. Dominant weapons pierce his transmutation wards and grant crucial saving throw resilience.\n- Resolution: When Karzoug falls, his soul implodes into the Runewell, shattering the Eye of Avarice and forcing a dramatic escape back to the Pinnacle as the golden spire trembles. Varisia is saved—and Sandpoint's heroes enter legend forever.",
        },
        {
          id: "rotr-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Xin-Shalast & Pinnacle of Avarice",
          text: [
            "        N         XIN-SHALAST & PINNACLE OF AVARICE     # = Gate",
            "        ^                                               * = Locus",
            "                 +-------------------------+            ! = Ward",
            "                 |   EYE OF AVARICE (*)    | (Demiplane)",
            "                 | Karzoug + Runewell      |",
            "                 +------------*------------+",
            "                              ^  (Apex Teleport)",
            "                 +------------+------------+",
            "                 | Pinnacle: Khalib &      | (Mhar Massif",
            "                 | Rune Giant Sanctum  !   |  Summit)",
            "                 +------------#------------+",
            "                 | Hall of Trophies        |",
            "                 | Viorian Dekanti         |",
            "                 +------------#------------+",
            "                              | (Warden Bridge)",
            "        +------------+--------+--------+------------+",
            "        | Leng       # Upper Spires    # Ghlorofaex |",
            "        | Device !   | (Rune Giants)   | Lair       |",
            "        +------------+--------+--------+------------+",
            "                              | (Avenue of Faces)",
            "        +------------+--------+--------+",
            "        | The Spared # Lower Ruins     |===[Kodar Mountain",
            "        | & Beast    | (Slave District)|    Trail]",
            "        +------------+-----------------+",
          ].join("\n"),
        },
      ],
    },
  ];
}
