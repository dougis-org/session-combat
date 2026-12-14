import type { TemplateChapter } from "../../types";

/**
 * Full 3-chapter DM guide structure for Points of Light (PoL — the classic
 * Nentir Vale H1–H3 heroic-tier trilogy).
 * Preserves exact canonical order (1-3), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function polChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Keep on the Shadowfell (Levels 1-3)
    // =========================================================================
    {
      title: "Keep on the Shadowfell",
      order: 1,
      levelRange: "1-3",
      location: "Winterhaven, Shadowfell Keep",
      description:
        "Arriving along the Old King's Road in the frontier village of Winterhaven, the heroes confront escalating kobold raids, unmask a cult spy in town, and rescue a missing Fallcrest explorer from an ancient dragon burial mound. Following the raiders' trail to a ruined Nerathi fortress perched above a mist-choked rift, the party delves through goblinoid guards, undead vaults, and a tragic ghostly knight's crypt to stop the Orcus priest Kalarel from tearing open a permanent gateway to the Shadowfell.",
      sections: [
        {
          id: "pol-ch1-s1",
          kind: "read-aloud",
          title: "Scene: The Old King's Road to Winterhaven",
          text: "Low autumn fog hugs the heather along the Old King's Road as the timber palisade of Winterhaven rises ahead on a gentle crest. Smoke curls lazily from the thatched roofs of the frontier village, a lone point of warmth against the dark pine ridges of the Cairngorm Peaks. Farther north, barely visible through the gray haze, the jagged silhouette of a ruined stone keep broods over a sunken cleft—and from the roadside scrub just ahead comes the dry clatter of sling-stones and low, yapping laughter.",
        },
        {
          id: "pol-ch1-s2",
          kind: "dm-notes",
          title: "Winterhaven Hub — Lord Padraig, Valthrun & Ninaran the Spy",
          text: "Starting Level: 1. Open with a roadside kobold ambush (skirmishers and slingers using brush for cover) to establish the frontier threat before the party enters Winterhaven.\n\nKey Town Locations & NPCs:\n- Lord Ernest Padraig (Manor House): Pragmatic village lord struggling to protect farmers with a tiny regular guard. He hires the party (100 gp plus local hospitality) to end the kobold raids and track down missing Fallcrest scholar Douven Staul.\n- Valthrun the Prescient (Five-Story Stone Tower): Eccentric eladrin sage and historian. He knows the ruined keep north of town was built by the fallen Empire of Nerath to watch over a planar tear to the Shadowfell, and recognizes the ram-headed skull sigil of Orcus if shown cult evidence (Arcana/History DC 12).\n- Wrafton's Inn (Salvana Wrafton): Social hub for rumors about cattle thefts, strange lights in the cemetery, and Douven Staul's last departure toward the southern bluffs.\n- Ninaran (Edge-of-Town Cottage): Aloof elven hunter who claims to distrust outsiders. Secretly, she is Kalarel's informant in Winterhaven. An Insight check (DC 14) detects her nervous deflection when the ruined keep is mentioned; trailing her at dusk (Stealth/Survival DC 13) catches her slipping into the Winterhaven Graveyard to raise skeletal distractions or pass intelligence northward.\n\nMilestones: Advance to level 2 after clearing the Kobold Lair and Dragon Burial Site; advance to level 3 upon securing the Shadowfell Keep upper level and resolving Sir Keegan's crypt.",
        },
        {
          id: "pol-ch1-s3",
          kind: "dm-notes",
          title: "Wilderness Sites — Kobold Lair (Irontooth) & Dragon Burial Site",
          text: "Two wilderness expeditions bridge Winterhaven and the ruined fortress:\n- Kobold Lair (Waterfall Hideout): Following tracks from the road ambush (Survival DC 12) leads to a wooded ravine where a creek tumbles across a shallow cave mouth. Outer pickets blow bone horns if not silenced quickly. Inside, damp stone ledges create choke points for kobold slingers and dragonshields. The lair's commander is Irontooth, a ferocious goblin boss bearing a fresh ram-headed Orcus brand. When bloodied, Irontooth fights with reckless fury; defeating him yields a crude missive from 'Kalarel' ordering more captives and confirming a spy inside Winterhaven.\n- Dragon Burial Site: Located in the low hills southwest of town. A sunken quarry exposes the fossilized ribs of an ancient dragon, now ringed by kobold diggers, a wyrmpriest, and guard drakes. Tied near the excavation pit is Douven Staul, who was ambushed while hunting a Nerathi relic. Freeing Douven earns his gratitude, an ornate silvered mirror amulet (useful for spotting hidden undead or worth 150 gp), and confirmation that cultists have claimed the old keep to the north.",
        },
        {
          id: "pol-ch1-s4",
          kind: "dm-notes",
          title: "Shadowfell Keep Upper Level — Balgron, Goblinoids & Excavation (K1–K8)",
          text: "The surface keep is little more than tumbled curtain walls around a descending stone stair into the intact undercroft:\n- Area K1 (Entry Guardroom): Goblin sharpshooters lurk behind overturned stone tables (half cover) and try to retreat to Area K3 to sound the alarm.\n- Area K2 (Interrogation Chamber): Rusty iron cages and a recessed floor pit (Perception DC 13 to spot; Dexterity DC 13 or 1d6 piercing). A battered goblin prisoner or scavenged ledger reveals the password to bypass the lower alarm bell.\n- Areas K3–K5 (Barracks & Balgron the Fat's Lair): Goblin warriors guard a grease-slicked dining hall leading to the quarters of Balgron the Fat, a shrewd, cowardly goblin boss. Balgron fights from behind a wooden barricade while his pet wolves flank. If reduced below half HP, he ducks through a secret rear passage (Perception DC 14) toward the excavation halls—or bargains information about Kalarel's undead guardians in exchange for his life.\n- Area K6 (Statue Hall & Dart Traps): Four weathered Nerathi knight statues conceal pressure-plate dart galleries (Investigation DC 14; Thieves' Tools DC 13 to jam).\n- Areas K7–K8 (Excavation Site & Kruthik Tunnels): Hobgoblin soldiers oversee digging into a collapsed wing where chittering subterranean kruthiks have broken through. Clearing the hobgoblin warcaster opens the broad stone staircase descending to Level 2.",
        },
        {
          id: "pol-ch1-s5",
          kind: "dm-notes",
          title: "Shadowfell Keep Lower Level — Sir Keegan's Crypt & Undead Halls (L1–L5)",
          text: "The lower level reeks of ozone and grave-mold, bathed in faint violet luminescence leaking from the Shadow Rift:\n- Areas L1–L2 (Crypt of Sir Keegan): Sealed by heavy bronze doors carved with a shattered shield. Inside waits the spectral armor of Sir Keegan, last commander of the Nerathi garrison, who succumbed to Shadowfell madness centuries ago and slew his own household. Do not force combat immediately: through a structured parley (3 successes before 3 failures on Persuasion, Religion, or History DC 13–15), heroes who vow to seal the rift appease Keegan's guilt. He bestows his ancestral +1 longsword *Aecris* (radiant bonus vs. undead) and explains the weak points of Kalarel's ritual.\n- Area L3 (Slime Corridor): A suspiciously spotless 10-foot-wide masonry corridor houses a translucent gelatinous cube (Perception DC 15 to spot suspended coins and bones before walking into it). A side alcove hides a fallen explorer's pack with 2 potions of healing.\n- Area L4 (Ghoul Ossuary): Packed bone niches conceal pack-hunting ghouls and a skeletal tomb guardian that punish parties who split up.\n- Area L5 (Cult Antechamber): Two black-iron braziers flank a cursed glyph (Arcana/Religion DC 14 to dispel) guarding the double doors into Kalarel's Cathedral of Shadow.",
        },
        {
          id: "pol-ch1-s6",
          kind: "dm-notes",
          title: "Finale: Kalarel's Shadow Rift Cathedral (L6)",
          text: "Area L6 is a multi-tiered sunken temple dominated by a churning vortex of black-violet energy hovering over a blood-slick altar.\n\nBoss Encounter — Kalarel (Priest of Orcus): Kalarel begins atop the upper dais flanked by skeletal archers, a wight enforcer, and tendrils of a nascent shadow-thing clawing through the rift. Every second round, the open rift pulses with necrotic energy (Constitution DC 13 within 20 ft. or 2d6 necrotic) unless disrupted.\n\nTactics & Closing the Rift:\n- Kalarel prioritizes keeping his ritual intact, using necrotic bolts, forced movement toward the rift's edge, and dark healing on his wight bodyguard.\n- Heroes can weaken or invert the ritual by toppling the two ritual braziers (Athletics DC 14), shattering the focusing runes on the altar (Arcana/Religion DC 14), or seizing Kalarel's skull-topped rod.\n- Once Kalarel falls (or is shoved into his own destabilized portal), the rift collapses in a silent implosion, sealing the planar breach and restoring daylight warmth to Winterhaven. Among Kalarel's effects, the party finds correspondence mentioning slave shipments funneling toward Thunderspire Mountain—the hook for Chapter 2.",
        },
        {
          id: "pol-ch1-s7",
          kind: "handout",
          title: "Handout: Douven Staul's Expedition Map Note",
          text: "FIELD NOTE — DOUVEN STAUL (FOUND AT WRAFTON'S INN / BURIAL SITE):\n'To whoever reads this should I fail to return by the new moon: the old Nerathi surveys were right. A dragon's bones lie half-buried in the chalk bluffs two hours southwest of Winterhaven, and the kobolds have been digging there under orders from something far smarter than a tribal chief.\n\nTwice I saw hooded figures heading north toward the ruined hill-keep, carrying iron chains and bearing a brand shaped like a ram's skull. Tell Valthrun the ward-stones are cracked—and watch who listens in the tavern. Someone in Winterhaven is counting every traveler who rides down the Old King's Road.'",
        },
        {
          id: "pol-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Shadowfell Keep & Undercroft",
          text: [
            "        N       SHADOWFELL KEEP (UPPER & LOWER)         # = Door",
            "        ^                                               = = Stairs",
            "   UPPER LEVEL (Goblinoids)          LOWER LEVEL (Undead & Rift)",
            "   +--------+   +--------+           +--------+   +------------+",
            "   | K2     #   | K5     |           | L1-L2  |   | L6 Shadow  |",
            "   | Pit &  |   |Balgron |           | Sir    |   | Cathedral  |",
            "   | Cages  |   | Lair   |           | Keegan |   | (Kalarel)  |",
            "   +---#----+   +---#----+           | Crypt  |   |   [RIFT*]  |",
            "       |            |                +---#----+   +-----#------+",
            "   +---+----+---+---+-+                  |              |",
            "   | K1 Entry   # K3-4|              +---+----+   +-----+------+",
            "   | Guardroom  | Brks|              | L3     #---# L5 Cult    |",
            "   +---=----+---+--#--+              | Slime  |   | Antechamber|",
            "    (Surface)      |                 | Hall ~ |   +-----#------+",
            "               +---#----+            +---#----+         |",
            "               | K6     |                |        +-----+------+",
            "               | Statues|            +---+--------+ L4 Ghoul   |",
            "               +---#----+            | = From K8  # Ossuary    |",
            "                   |                 +------------+------------+",
            "               +---#----+            Legend: K1-K8=Upper Keep",
            "               | K7-K8  |=== Down    L1-L2=Keegan  L3=Gel.Cube ~",
            "               | Dig/Krk|  (To Lvl2) L4=Ghouls L5=Ward L6=Rift*",
            "               +--------+            * = Shadowfell Portal",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Thunderspire Labyrinth (Levels 4-6)
    // =========================================================================
    {
      title: "Thunderspire Labyrinth",
      order: 2,
      levelRange: "4-6",
      location: "Thunderspire Mountain",
      description:
        "Tracking kidnapped Nentir Vale villagers into the subterranean minotaur ruins beneath Thunderspire Mountain, the party arrives at the Seven-Pillared Hall—a tense underdark marketplace policed by the masked Mages of Saruun. Navigating treacherous factions, the heroes assault the Bloodreaver slavers in the Chamber of Eyes, storm the duergar fortress of Horned Hold, brave the demon-haunted trials of the Well of Demons, and confront the renegade wizard Paldemar atop the Tower of Mysteries.",
      sections: [
        {
          id: "pol-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Threshold of the Seven-Pillared Hall",
          text: "The rough mountain tunnel opens abruptly into a vast vaulted cavern held aloft by seven monumental basalt pillars, each carved with weathered reliefs of bull-headed kings. Amber lanterns hang from iron chains strung between crooked stone shops, casting warm pools across bustling stalls where dwarves, tieflings, and pale subterranean traders haggle in hushed voices. High upon a gallery balcony, two motionless bronze constructs stand beside a hooded figure in a featureless ivory mask, watching every blade that crosses the threshold.",
        },
        {
          id: "pol-ch2-s2",
          kind: "dm-notes",
          title: "Seven-Pillared Hall Hub — Mages of Saruun, Brugg, Charr & Rendil",
          text: "Starting Level: 4. The Seven-Pillared Hall is the neutral trade crossroads of the ancient minotaur city of Saruun Khel, governed by the enigmatic Mages of Saruun (Orontor, Kazyn, and Sarabra). Open violence inside the Hall triggers swift intervention by bronze warders and steep fines or banishment.\n\nKey Hub NPCs & Leads:\n- Rendil Halfmoon (Halfmoon Inn): Cheerful halfling innkeeper and reliable ally. He offers fair lodging and tells the party that Bloodreaver goblinoids recently marched bound surface captives through the Labyrinth toward the Chamber of Eyes.\n- Brugg (Ogre Customs Enforcer): Massive ogre lounging near the main entry gate with a heavy club. He attempts to extort an inflated 'road tax' from newcomers (Persuasion/Intimidation DC 14 or a modest bribe settles him without breaking the Mages' peace).\n- Charr (Goblin Informant & Fence): Nervous goblin broker hanging around the market stalls who trades Labyrinth shortcut rumors and slaver schedules for silver or protection (Insight DC 13 to verify his truthfulness).\n- Orontor (Spokesman of the Mages): Initially aloof, he grows alarmed once the party uncovers proof that former colleague Paldemar is arming gnolls and plotting to seize the Hall.\n\nLabyrinth Travel & Milestones: Navigating the winding corridors between sub-dungeons requires Survival DC 13 (failure adds a wandering patrol of grimlocks, stirges, or Bloodreaver scouts). Advance to level 5 after clearing Chamber of Eyes and Horned Hold; advance to level 6 after the Well of Demons.",
        },
        {
          id: "pol-ch2-s3",
          kind: "dm-notes",
          title: "Chamber of Eyes — Bloodreaver Slavers & Krand (E1–E6)",
          text: "A crumbling shrine once dedicated to Torog, now converted into the Bloodreavers' staging fort:\n- Areas E1–E2 (Watchpost & Kennels): Goblin archers fire from narrow arrow slits while handlers loose hungry dire wolves down the entry hall. Stealthy parties (Stealth DC 14) can slip through a collapsed ventilation duct on the west wall.\n- Areas E3–E4 (Nave of Torog & Empty Pens): Iron manacles and scratched tally marks confirm surface captives were held here—until two days ago. A bruised goblin turnkey or a locked desk ledger (Thieves' Tools DC 13) reveals the prisoners were sold to Clan Grimmerzhul duergar in the Horned Hold.\n- Areas E5–E6 (Krand's War Hall): Bloodreaver chieftain Krand (hobgoblin warlord) commands a raised dais backed by goblin hexers and a bugbear strangler. Krand uses tactical positioning to pin spellcasters; defeating or capturing him yields a stamped duergar trade writ and a rough map to the Horned Hold.",
        },
        {
          id: "pol-ch2-s4",
          kind: "dm-notes",
          title: "Horned Hold — Duergar of Clan Grimmerzhul (H1–H6)",
          text: "Carved into a sheer subterranean cliff above a bottomless chasm, this former minotaur barracks is held by gray dwarves:\n- Areas H1–H2 (Chasm Bridge & Pillboxes): A 60-foot stone span crosses a roaring abyss (Athletics DC 14 to climb the underside; Perception DC 15 spots crossbow slits flanking the far gatehouse). Duergar guards rely on invisibility and shove tactics near the unfenced bridge edges.\n- Areas H3–H4 (Iron Forge & Slave Pens): Glowing braziers illuminate iron cages holding the missing Nentir Vale villagers (including a Fallcrest merchant and farmhands). Freeing them requires keys from the forge master or Thieves' Tools DC 15; escorted captives slow movement unless guided back to the Seven-Pillared Hall.\n- Areas H5–H6 (Murkelmor Grimmerzhul's Sanctum): Clan commander Murkelmor Grimmerzhul fights alongside duergar shock troops and an enslaved hell hound or fire-forged construct. He enlarges to dominate the throne room's choke point and retreats to a rune-trapped vault if cornered. His strongbox holds 400 gp in trade bars and sealed instructions showing he traded several remaining captives to Blackfang gnolls at the Well of Demons on behalf of a wizard called Paldemar.",
        },
        {
          id: "pol-ch2-s5",
          kind: "dm-notes",
          title: "Well of Demons — Baphomet Temple & Maldrick Scarmaker (W1–W6)",
          text: "Deep in the southern Labyrinth lies a ruined minotaur monastery of Baphomet, now overrun by Blackfang gnolls striving to rededicate its dark power to Yeenoghu:\n- Area W1 (Cloister of the Horned King): Weathered bull-headed statues weep black ichor; gnoll pack-hunters ambush from upper balconies.\n- Areas W2–W5 (The Four Proving Trials): To unseal the inner iron doors, the party must recover four blood-keys or complete ancient Baphomet trials:\n  1. Pillar of Blood (W2): Blood-soaked obelisk animated by demonic taint (Religion/Arcana DC 14 to quell the necrotic pulse).\n  2. Hall of Howling Pillars (W3): Gusting abyssal winds shove intruders toward spiked pits (Strength/Acrobatics DC 14).\n  3. The Proving Pit (W4): Sunken arena where gnolls pit bound beasts and undead minotaurs against challengers.\n  4. Mirror Maze (W5): Distorted brass mirrors spawn shadow reflections when shattered recklessly (Investigation DC 15 finds the true exit).\n- Area W6 (Inner Well Sanctum): Blackfang adept Maldrick Scarmaker leads a blood-frenzied pack of gnolls and hyena-fiends around a gaping abyssal shaft. Maldrick uses necrotic curses and pack-rallying cries; slaying him rescues the final surviving captives and uncovers the arcane pass-sigil needed to locate Paldemar's Tower of Mysteries.",
        },
        {
          id: "pol-ch2-s6",
          kind: "dm-notes",
          title: "Finale: Tower of Mysteries — Paldemar's Ritual (T1–T4)",
          text: "Hidden behind an illusionary cavern wall (pierced by Maldrick's sigil or Arcana DC 16), Paldemar's black stone spire rises from a glowing subterranean rift.\n\nKeyed Spire Ascent:\n- Area T1 (Warded Courtyard): Arcane runes flare underfoot (Investigation DC 15 to trace safe flagstones) while gnoll sentries rain arrows from the battlements.\n- Area T2 (Conjuration Gallery): Tapestries of Saruun Khel mask summoning circles that release imps and animated weapons if disturbed.\n- Area T3 (Construct Foundry): Two bronze warders—stolen from the Mages of Saruun—guard the spiral stair to the summit.\n- Area T4 (Ritual Apex — Boss: Paldemar): The renegade wizard channels a ley-line siphon surrounded by three pulsing focusing crystals, supported by a stone golem-warden and gnoll cultists. Tactics: Paldemar teleports between crystals to stay out of melee while firing arcane blasts. Shattering each crystal (AC 14, 30 HP, or Arcana DC 15 to invert) disrupts his shield and deals feedback damage. Defeating Paldemar earns the Mages of Saruun's permanent gratitude, a rich arcane cache, and a mysterious black obsidian map shard pointing toward the wandering Pyramid of Shadows (Chapter 3).",
        },
        {
          id: "pol-ch2-s7",
          kind: "handout",
          title: "Handout: Mages of Saruun Charter of the Seven-Pillared Hall",
          text: "PROCLAMATION OF THE MAGES OF SARUUN (CARVED UPON THE FIRST PILLAR):\n1. The Seven-Pillared Hall is sanctuary for lawful commerce beneath Thunderspire Mountain. Draw neither steel nor spell in anger within sight of the Pillars.\n2. All inbound caravans and armed companies shall remit customary passage dues at the Western Gate.\n3. Disputes between factions of the Labyrinth shall be settled beyond the lantern-line, never upon the flagstones of the Hall.\n4. Any mage, mercenary, or merchant caught trafficking in stolen Saruun arcana or aiding renegade conjurations forfeits protection of the Charter—and answers directly to the Bronze Warders.",
        },
        {
          id: "pol-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Thunderspire Labyrinth & Sub-Dungeons",
          text: [
            "        N       THUNDERSPIRE LABYRINTH (SARUUN KHEL)    # = Gate",
            "        ^                                               ~ = Chasm",
            "                         +------------------+           = = Stairs",
            "                         | HORNED HOLD      |",
            "                         | (Duergar H1-H6)  |",
            "                         | Murkelmor Sanctum|",
            "                         +--------#---------+",
            "                               ~ | ~ (Bridge H1)",
            "   +------------------+          |          +------------------+",
            "   | CHAMBER OF EYES  |    +-----+-----+    | TOWER OF         |",
            "   | (Bloodreavers)   #----#  SEVEN-   #----# MYSTERIES        |",
            "   | Krand War Hall   |    | PILLARED  |    | (Paldemar T1-T4) |",
            "   | (E1-E6)          |    | HALL (Hub)|    | [Illusion Seal*] |",
            "   +------------------+    | (Mages /  |    +------------------+",
            "                           |  Rendil)  |",
            "        (Mountain Entry)===#-----+-----+",
            "                           (Brugg) |",
            "                         +---------#--------+",
            "                         | WELL OF DEMONS   |",
            "                         | (Baphomet W1-W6) |",
            "                         | 4 Trials/Maldrick|",
            "                         +------------------+",
            "   Legend: Hub=Seven-Pillared Hall  E1-E6=Chamber of Eyes",
            "   H1-H6=Horned Hold  W1-W6=Well of Demons  T1-T4=Paldemar Spire",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Pyramid of Shadows (Levels 7-10)
    // =========================================================================
    {
      title: "Pyramid of Shadows",
      order: 3,
      levelRange: "7-10",
      location: "Pyramid of Shadows",
      description:
        "Drawn into a shifting extradimensional prison constructed by ancient powers to contain the mad tiefling archmage Karavakos, the heroes find themselves trapped with warring factions inside an impossible black pyramid. Guided by the disembodied Head of Vyrellis, the party navigates surreal biomes—from the subterranean jungle of Arboria to the Flooded Hall and Endless Library—hunting down Karavakos's four fractured splinters before braving the Sanctuary of Light and defeating the re-merged archmage in the Shadow Sanctum to win their freedom.",
      sections: [
        {
          id: "pol-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Swallowed by the Black Obelisk",
          text: "The Nentir Vale sky folds inward like scorched parchment. Before a single word of warning can be spoken, the hillside vanishes beneath slick obsidian flagstones, and towering pyramidal walls slam shut overhead without a seam. Pale violet light bleeds from nowhere and everywhere at once. Ahead, resting atop a velvet-draped alabaster plinth inside an arched alcove, the pale, exquisitely sculpted head of an eladrin woman opens luminous eyes and whispers directly into your thoughts: 'More prisoners—or perhaps, at last, my deliverance.'",
        },
        {
          id: "pol-ch3-s2",
          kind: "dm-notes",
          title: "Planar Prison Mechanics & The Head of Vyrellis",
          text: "Starting Level: 7. The Pyramid of Shadows is a self-contained demiplane prison designed to lock away the power-crazed tiefling wizard Karavakos.\n\nCore Prison Rules:\n- No Easy Exit: Teleportation or planar travel spells cannot cross the pyramid's outer shell. Short rests are generally safe in cleared faction rooms, while long rests carry a 1-in-6 chance of roaming shadow-beasts or rival scouts unless warded.\n- Shifting Corridors: Certain bronze doors connect non-Euclidean wings; keep tension high by describing subtle changes in gravity, ambient temperature, or distant chanting.\n- The Head of Vyrellis: Vyrellis was Karavakos's eladrin lover whom he murdered during his descent into tyranny. Her immortal severed head acts as the party's guide, offering maps, faction tips, and lore. She asks two things: destroy Karavakos's four autonomous splinters and recover the three glowing gemstones holding fragments of her own shattered spirit.\n- The Central Twist: Karavakos's prison split his essence into four splinters to weaken him. Destroying them actually feeds their power back into the main Karavakos at the apex—a trap he hopes will free him. Yet breaking the re-merged archmage in the Shadow Sanctum is the sole way to shatter the prison's lock.\n\nMilestones: Advance to level 8 after defeating two splinters; advance to level 9 after clearing all four splinters and securing the path to the apex; advance to level 10 upon escaping the Pyramid.",
        },
        {
          id: "pol-ch3-s3",
          kind: "dm-notes",
          title: "Lower Wings — Arboria, The Arbans & The Flooded Hall (P1–P4)",
          text: "The pyramid's base houses fractured biomes where trapped factions cling to territory:\n- Area P1 (Entry Atrium & Shifting Gallery): Where the party meets the Head of Vyrellis and faces initial shadow-hound guardians. Four sealed corridors radiate outward.\n- Area P2 (Arboria — The Arbans): A humid, bioluminescent jungle thriving beneath a false emerald ceiling. It is home to the Arbans, a clan of fey-touched tribal warriors trapped for generations. They initially treat intruders as Karavakos's spies; a respectful parley (Persuasion or Nature DC 15) or clearing a rampaging carrion beast earns their alliance, safe rest, and hidden canopy shortcuts bypassing ambushes.\n- Area P3 (The Flooded Hall): Waist-deep black water laps around sunken marble colonnades. Slippery submerged causeways require Athletics or Acrobatics DC 14 during combat against aquatic predators and shadow-lurkers. A submerged reliquary beneath a toppled statue (Perception DC 16) holds the first of Vyrellis's crystal soul-shards.\n- Area P4 (Carrion Crypts): Bone-lined catacombs patrolled by undead servitors loyal to the Pyramid's Necromancer faction, linking the lower halls to the middle tier.",
        },
        {
          id: "pol-ch3-s4",
          kind: "dm-notes",
          title: "Middle Wings — The Library, Necromancer & Tiefling Factions (P5–P8)",
          text: "Politics and lore dominate the middle level—encourage the party to play factions against one another rather than fighting everyone:\n- Area P5 (The Endless Library): Soaring iron bookshelves packed with Karavakos's stolen grimoires, guarded by animated tomes and a cabal of trapped Necromancers. Investigating the restricted stacks (Arcana/Investigation DC 16) uncovers Karavakos's research notes—foreshadowing that slaying his splinters re-merges his power at the apex.\n- Area P6 (Tiefling Enclave): Descendants and former apprentices of Karavakos's court occupy a red-lit hall of tapestries. One faction still worships the archmage; a pragmatic splinter led by a scarred warlock will trade safe passage and the second Vyrellis soul-shard if the party eliminates a rival necromancer commander.\n- Area P7 (Vyrellis's Rivals & Crystal Vault): Hostile prison denizens and corrupted jailers guard the third Vyrellis soul-shard behind a warded lattice (Thieves' Tools or Arcana DC 16). Returning all three shards to Vyrellis restores her radiant clarity for the climax.\n- Area P8 (Hall of Mirrors & Ward Gate): A geometric puzzle chamber where aligning three prism pedestals (Investigation DC 15) opens the radiant staircase to the Sanctuary of Light.",
        },
        {
          id: "pol-ch3-s5",
          kind: "dm-notes",
          title: "Hunting Karavakos's Four Splinters (S1–S4)",
          text: "Four lesser manifestations of Karavakos prowl separate vaults across the lower and middle tiers. Each holds a planar key-rune required to unseal the pyramid's apex:\n1. Splinter of Death (S1 — Crypt Annex): Commands skeletal knights and necrotic aura zones; vulnerable to radiant bursts and disrupted by destroying its bone phylactery brazier.\n2. Splinter of Deceit (S2 — Shadow Maze): Uses mirror duplicates, magical darkness, and hit-and-run teleports; faerie fire, blindsight, or Perception DC 16 exposes the real caster.\n3. Splinter of Wrath (S3 — Library Vault): Unleashes fire-and-force evocations flanked by animated armor constructs; rewards spreading out to avoid area blasts.\n4. Splinter of Madness (S4 — Iron Cells): Masquerades as a weeping, chained prisoner begging for release (Insight DC 16 reveals the ruse) before erupting with psychic screams and fear effects.\n\nEach time a splinter falls, a beam of crimson-violet light shoots upward through the ceiling, audibly rattling the prison as Karavakos's true form grows stronger at the summit.",
        },
        {
          id: "pol-ch3-s6",
          kind: "dm-notes",
          title: "Climax: Sanctuary of Light, Shadow Sanctum & Escape (P9–P10)",
          text: "Ascending the grand stair brings the heroes to the pyramid's twin apex chambers:\n- Area P9 (Sanctuary of Light): A serene, sun-bright rotunda built by the prison's creators as a final counterweight to Karavakos's darkness. If the party restored Vyrellis's three soul-shards, her radiant spirit manifests here to bestow a lasting boon (resistance to necrotic damage and advantage on saves against Karavakos's fear/charm effects for the final fight) and warns them of his re-merged strength.\n- Area P10 (The Shadow Sanctum — Boss: Karavakos): At the pinnacle stands the restored tiefling archmage amidst four obsidian resonance obelisks overlooking a swirling void. Tactics: Karavakos opens with battlefield-splitting shadow walls, teleports between obelisks as a bonus action, and summons shadow-echo minions. Each obelisk grants him temporary shielding until shattered (AC 15, 35 HP, or Arcana DC 16 to sever).\n\nEscape & Heroic Tier Resolution: When Karavakos is slain, the Pyramid of Shadows fractures into drifting motes of twilight. The heroes—along with Vyrellis's freed spirit and any allied Arbans or prisoners—are ejected safely back onto the hills of the Nentir Vale, celebrating level 10 as true champions of the Points of Light.",
        },
        {
          id: "pol-ch3-s7",
          kind: "handout",
          title: "Handout: Vyrellis's Whispered Pact",
          text: "ETCHED UPON A SILVERED CRYSTAL SHARD (VYRELLIS'S PSYCHIC OATH):\n'Four faces wear the tyrant's crown within these walls—Death, Deceit, Wrath, and Madness. Strike down each splinter to unbar the stair of light, yet steel your hearts: every fallen echo wakes the whole beast at the summit.\n\nSeek also the three radiant shards of my own stolen soul—one drowned beneath the Flooded Hall, one bartered among the Tieflings, and one locked behind the jealous wards of my rivals. Return them to me before you step into the Shadow Sanctum, and I shall lend you the last light of my people to break Karavakos forever.'",
        },
        {
          id: "pol-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Pyramid of Shadows (Tiers & Faction Wings)",
          text: [
            "        N       PYRAMID OF SHADOWS (CROSS-SECTION)      # = Door",
            "        ^                                               = = Stairs",
            "                          /\\                            ~ = Flooded",
            "                         /  \\                           * = Beacon",
            "                        /P10*\\  Shadow Sanctum (Karavakos)",
            "                       +---#--+                         ",
            "                      /  P9    \\ Sanctuary of Light     ",
            "                     +-----=----+                       ",
            "               +-----+----------+-----+                 ",
            "               | P5  #  P8 Ward # P6  |  MIDDLE TIER    ",
            "               | Lib |  Mirrors |Tief.|  (S2 Deceit /   ",
            "               | [S3]#          # [S4]|   S3 Wrath /    ",
            "               +--#--+-----+----+--#--+   S4 Madness)   ",
            "                  |        |       |                    ",
            "         +--------+--+  +--+--+ +--+--------+           ",
            "         | P2 Arboria#--# P1  #-# P3 Flood  |  LOWER    ",
            "         | (Arbans)  |  |Atrm | | Hall ~ ~  |  TIER     ",
            "         |           |  |Vyrl | | (Shard 1) |  (S1 in   ",
            "         +-----------+  +--#--+ +-----+-----+   Crypts) ",
            "                           |          |                 ",
            "                      +----+----------+----+            ",
            "                      | P4 Carrion Crypts  |  [S1 Death]",
            "                      +--------------------+  [P7 Vault]",
            "   Legend: P1=Vyrellis Atrium  P2=Arboria  P3=Flooded Hall ~",
            "   P4=Crypts  P5=Library  P6=Tieflings  P7=Rivals  P8=Mirrors",
            "   P9=Sanctuary of Light  P10*=Karavakos  S1-S4=4 Splinters",
          ].join("\n"),
        },
      ],
    },
  ];
}
