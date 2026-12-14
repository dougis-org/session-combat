import type { TemplateChapter } from "../../types";

/**
 * Full 4-chapter DM guide structure for Lost Mine of Phandelver (LMoP).
 * Preserves exact canonical order (1-4), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function lmopChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Goblin Arrows (Levels 1-2)
    // =========================================================================
    {
      title: "Goblin Arrows",
      order: 1,
      levelRange: "1-2",
      location: "Triboar Trail",
      description:
        "Hired by dwarf patron Gundren Rockseeker to haul mining supplies from Neverwinter to Phandalin, the party discovers Gundren and his escort Sildar Hallwinter ambushed on the Triboar Trail. Tracking the raiders to Cragmaw Hideout pits the heroes against flood traps, scheming goblin sub-chief Yeemik, and bugbear boss Klarg.",
      sections: [
        {
          id: "lmop-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Dead Horses on the Triboar Trail",
          text: "Half a day's ride east of the High Road, the rutted track of the Triboar Trail bends between steep, bramble-choked embankments. Ahead, two saddled horses lie sprawled across the dirt, bristling with black-fletched arrows. Empty leather map cases and spilled saddlebags litter the grass while the surrounding woods fall unnaturally quiet.",
        },
        {
          id: "lmop-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Starting Hook & Milestones",
          text: "Starting Level: 1. In Neverwinter, dwarf prospector Gundren Rockseeker hired the party (10 gp each on delivery) to escort an ox-drawn wagon of mining supplies to Barthen's Provisions in Phandalin. Gundren rode a day ahead with warrior Sildar Hallwinter to handle 'business' in town.\n\nPacing Note for Level 1: Goblin ambushes and bugbear crits are notoriously lethal at level 1. Allow tactical terrain, telegraph Klarg's heavy footsteps, and encourage capturing a goblin or bargaining with Yeemik.\n\nMilestone: Advance the party to level 2 after rescuing Sildar Hallwinter and clearing (or surviving) Cragmaw Hideout, or upon arriving in Phandalin.",
        },
        {
          id: "lmop-ch1-s3",
          kind: "handout",
          title: "Handout: Gundren's Supply Manifest",
          text: "Consigned to Barthen's Provisions, Phandalin — Paid on Safe Delivery (10 gp per escort):\n- 12 sacks of flour, 4 casks of salted pork, 2 kegs of strong ale\n- 24 picks, shovels, crowbars, and miner's lanterns\n- Note from Gundren: 'Meet me and Sildar at Barthen's. Big news waiting once we settle the paperwork — my brothers and I found something worth more than a vein of silver!'",
        },
        {
          id: "lmop-ch1-s4",
          kind: "dm-notes",
          title: "Goblin Ambush & Following the Cragmaw Trail",
          text: "- The Ambush Site: Investigating the horses (Investigation or Medicine DC 10) confirms they belonged to Gundren and Sildar, slain within the last day, and two bodies were dragged north into the woods. Four goblins hide in the brush (two archers, two melee rushers). If the last goblin is cornered, it flees north toward the hideout.\n- Interrogating a Captive: A captured goblin (Intimidation or Persuasion DC 10) admits the Cragmaw tribe operates from a nearby cave under bugbear chief Klarg, who acted on orders from 'the Black Spider' to seize Gundren and his map and send the dwarf on to King Grol at Cragmaw Castle.\n- The Forest Trail (5 miles): Tracking requires Survival DC 10. Two traps guard the path:\n  1. Snare Trap: Perception DC 12 to spot; triggers a Dex save DC 10 or the victim is hoisted upside down (restrained; AC 10, 1 HP rope).\n  2. Camouflaged Pit: Perception DC 15 to spot; 10 ft. deep, Dex save DC 10 or fall for 1d6 bludgeoning damage.",
        },
        {
          id: "lmop-ch1-s5",
          kind: "dm-notes",
          title: "Cragmaw Hideout — Outer Caves & Traps (Areas 1–5)",
          text: "A shallow, cold stream flows out of a 20-ft.-high hillside cave mouth (Area 1); a dry path skirts its east bank.\n- Area 2 (Goblin Blind): Thick briars east of the stream conceal 2 goblin lookouts who watch the entrance (and alert Area 7 if spotted). Clearing them quietly prevents early alarm.\n- Area 3 (Kennel): Three starved wolves chained to an iron rod snap at intruders. Calming them requires Animal Handling DC 15 (DC 10 with food); if provoked, they strain the rod (DC 10/15 Str checks over two rounds to yank it loose). A 30-ft. natural chimney at the back climbs straight into Klarg's Cave (Area 8; Athletics DC 10, 1d6 fall damage per 10 ft. on failure).\n- Area 4 (Steep Passage): Slippery rubble-strewn incline leading west to Area 6. Careless footing triggers loose scree (Dex save DC 10 or 1d6–2d6 bludgeoning and loud noise).\n- Area 5 (Overpass): A rickety wooden bridge spans 20 ft. above the main stream tunnel. One goblin sentry watches the stream below; if alerted, it signals Area 7 to unleash the flood.",
        },
        {
          id: "lmop-ch1-s6",
          kind: "dm-notes",
          title: "Cragmaw Hideout — Yeemik's Den & Twin Pools (Areas 6–7)",
          text: "- Area 6 (Goblin Den): Smoky common cavern split into a lower floor and a 10-ft.-high ledge. Six goblins and ambitious sub-chief Yeemik (12 HP) hold a badly beaten Sildar Hallwinter (1 HP, bound) on the upper ledge.\n- Hostage Negotiation: When the fight turns against him, Yeemik drags Sildar to the cliff edge and threatens to drop him (the 10-ft. fall deals 1d6 damage, instantly dropping Sildar to 0 HP). Yeemik offers a deal: bring him Klarg's head so he can seize leadership, and he releases Sildar. Note: Yeemik is treacherous and may demand extra ransom unless intimidated (DC 12).\n- Area 7 (Twin Pools Cave): Three goblins tend two rock-dammed pools feeding the main stream. If alerted by Area 2 or 5, they knock down one dam (and a second next round) to send a roaring flood surge down the stream tunnel toward Area 1: creatures in the tunnel must make a Dex save DC 10 to grab a ledge (or Str save DC 15 to hold on) or be swept to Area 1 taking 1d6 bludgeoning damage and landing prone.",
        },
        {
          id: "lmop-ch1-s7",
          kind: "read-aloud",
          title: "Scene: Klarg's Firelit Cavern (Area 8)",
          text: "Woodsmoke hangs thick beneath the vaulted ceiling of this elevated chamber. Stacks of stolen crates stamped with a blue lion emblem ring a roaring fire pit, beside which a hulking, mangy bugbear hefts a spiked morningstar while a snarling wolf paces at his heels.",
        },
        {
          id: "lmop-ch1-s8",
          kind: "dm-notes",
          title: "Boss Encounter & Rewards — Klarg the Bugbear (Area 8)",
          text: "- Encounter: Klarg (bugbear, 27 HP), his pet wolf Ripper, and 2 goblins. Climbing the chimney from Area 3 lets the party surprise Klarg before he can set up; approaching loudly from Area 7 lets him hide behind stalagmites for a brutal Surprise Attack (+2d6 damage).\n- Tactics: Klarg fights arrogantly until Ripper dies or he drops below 10 HP, at which point he tries to escape down the Area 3 chimney.\n- Treasure: Stolen Lionshield Coster crates (worth a 50 gp reward from Linene Graywind in Phandalin), plus Klarg's chest containing 600 cp, 110 sp, 2 potions of healing, and a jade frog statuette (40 gp).\n- Rescuing Sildar: Once stabilized, Sildar (Lords' Alliance agent) reveals Gundren and his brothers Tharden and Nundro located the lost Wave Echo Cave, that Gundren was hauled off to Cragmaw Castle, and that Sildar came to Phandalin to find missing wizard Iarno Albrek. Sildar offers 50 gp for escorting him safely to town.",
        },
        {
          id: "lmop-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Cragmaw Hideout (Areas 1–8)",
          text: [
            "      N          CRAGMAW HIDEOUT (Areas 1-8)          ~ = Stream/Pool",
            "      ^                                               = = Bridge/Stairs",
            "  +---------------+     +-------------+               ^ = Chimney (30ft)",
            "  | 6 Goblin Den  |     | 7 Twin Pools|               # = Rock Dam",
            "  | (Yeemik +     |     |  ~~~ # ~~~  +-------+",
            "  |  Sildar on    |     | (Flood Trap)|       |",
            "  |  10ft ledge)  |     +-----+~------+  +----+--------+",
            "  +---+-------+---+           |~         | 8 Klarg's   |",
            "      |       |         +-----+~------+  | Cave        |",
            "      |   +---+----+    | 5 Overpass  |  | (Klarg +    |",
            "      |   |4 Steep |====|  (Bridge)   |  |  Ripper +   |",
            "      |   |Passage |    +-----+~------+  |  Crates)    |",
            "      |   +---+----+          |~         +------+------+",
            "      |       |               |~                | (Chimney",
            "      +-------+---------------+~          +-----+^-----+",
            "                              |~          | 3 Kennel   |",
            "                        +-----+~---+------+ (3 Wolves) |",
            "                        | 1 Cave   | 2    +------------+",
            "                        | Mouth  ~ | Blind",
            "                        +----~-----+ (2 Goblins)",
            "                             v  Trail to Triboar Road",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Phandalin (Levels 2-3)
    // =========================================================================
    {
      title: "Phandalin",
      order: 2,
      levelRange: "2-3",
      location: "Phandalin",
      description:
        "The frontier mining town of Phandalin serves as the campaign's hub, where local merchants, faction agents, and fearful townsfolk offer rumors and side quests. Beneath the ruined Tresendar Manor, the Redbrand ruffians terrorize the settlement under the secretive wizard Glasstaff—secretly missing Lords' Alliance agent Iarno Albrek.",
      sections: [
        {
          id: "lmop-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Arrival in the Frontier Town of Phandalin",
          text: "Rough-hewn timber buildings and stone foundations rise along a single muddy thoroughfare nestled beneath the foothills of the Sword Mountains. Smoke curls from the Stonehill Inn, yet shutters stand half-drawn and locals quicken their pace as red-cloaked ruffians lounge outside a dilapidated tap house on the eastern ridge.",
        },
        {
          id: "lmop-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Town Rhythm & Milestones",
          text: "Starting Level: 2. Phandalin is an open town hub—let players deliver the wagon, shop, gather rumors, and decide when to confront the Redbrands.\n\nEscalation: Once the party asks questions about the Redbrands or visits the Sleeping Giant, 4 Redbrand ruffians ambush them in the street ('Redbrand Ruffians' encounter). After that, townsfolk point the party toward Tresendar Manor (or Carp Alderleaf's secret tunnel).\n\nMilestone: Advance the party to level 3 upon clearing the Redbrand Hideout and confronting or driving off Glasstaff.",
        },
        {
          id: "lmop-ch2-s3",
          kind: "dm-notes",
          title: "Phandalin Locations & Key NPCs (Commerce & Rumors)",
          text: "- Barthen's Provisions (Elmar Barthen): Pays the 10 gp/head wagon fee, sells standard gear (up to 25 gp), and worries about Gundren's brothers Tharden and Nundro camping outside town.\n- Lionshield Coster (Linene Graywind): Sells weapons and armor. Returning her stolen crates from Cragmaw Hideout earns 50 gp and a lasting ally.\n- Stonehill Inn (Toblen Stonehill, wife Trilena, son Pip): Clean rooms (5 sp/night) and the best rumor hub. Patrons mention Thel Dendrar's murder by Redbrands, his vanished family, orc raids near Wyvern Tor, and undead near Old Owl Well.\n- Alderleaf Farm (Qelline & Carp Alderleaf): Welcoming halfling farmer who knows druid Reidoth in Thundertree (who can locate Cragmaw Castle). Her 10-year-old son Carp discovered a secret tunnel in the woods south of Tresendar Manor leading straight into the Redbrands' crevasse (Area 8).",
        },
        {
          id: "lmop-ch2-s4",
          kind: "dm-notes",
          title: "Phandalin Factions, Leadership & Quest Givers",
          text: "- Shrine of Luck (Sister Garaele — Harpers): Elf cleric of Tymora. Gives the party a jeweled silver comb (100 gp) to gift to banshee Agatha in Conyberry and ask the whereabouts of Bowgentle's spellbook (reward: 3 potions of healing).\n- Edermath Orchard (Daran Edermath — Order of the Gauntlet): Retired half-elf adventurer who asks the party to investigate undead spotted around Old Owl Well.\n- Miner's Exchange (Halia Thornton — Zhentarim): Ambitious guildmaster who wants Glasstaff eliminated and his correspondence brought to her (100 gp reward) so she can quietly take over Phandalin's underworld.\n- Townmaster's Hall (Harbin Wester & Sildar Hallwinter — Lords' Alliance): Cowardly Townmaster Wester downplays the Redbrands but posts a 100 gp bounty on the Wyvern Tor orcs. Sildar sets up a desk here, offering 200 gp to find missing agent Iarno Albrek and 500 gp to locate Cragmaw Castle and rescue Gundren.\n- Sleeping Giant Tap House (Grista): Grimy dwarf-run dive frequented by Redbrand thugs.",
        },
        {
          id: "lmop-ch2-s5",
          kind: "handout",
          title: "Handout: Phandalin Townmaster's Notice Board",
          text: "BY ORDER OF TOWNMASTER HARBIN WESTER:\n1. BOUNTY — ORCS AT WYVERN TOR: 100 gp paid upon verified dispersal of orc raiders troubling travelers east along the Triboar Trail.\n2. NOTICE — REDBRANDS: Citizens are reminded not to provoke the Redbrand mercenaries; disputes should be reported peacefully to the Townmaster's Hall.\n3. INQUIRY (SILDAR HALLWINTER): Seeking any information regarding the whereabouts of Iarno Albrek, wizard of the Lords' Alliance, missing two months (200 gp reward).",
        },
        {
          id: "lmop-ch2-s6",
          kind: "dm-notes",
          title: "Redbrand Hideout — Approaches & General DCs",
          text: "Two ways into the dungeon beneath ruined Tresendar Manor:\n1. Main Cellar Entrance (Area 1): Stone stairs descending from the collapsed manor kitchen.\n2. Secret Forest Tunnel (Area 8): Shown by Carp Alderleaf; bypasses the front traps and drops the party straight into the Nothic's crevasse.\n\nDungeon DCs: Standard doors are unlocked; locked doors (Areas 5, 11, 12) require Thieves' Tools DC 10 or Strength DC 20 (keys held by Mosk in Area 9 and Glasstaff in Area 12). Secret doors (Areas 1, 6, 7, 8, 12) require Perception DC 15 to spot.",
        },
        {
          id: "lmop-ch2-s7",
          kind: "dm-notes",
          title: "Redbrand Hideout — Cellar, Crypts & Pens (Areas 1–7)",
          text: "- Area 1 (Cellar): Provisions, wine casks, and a sunken water cistern. Perception DC 15 spots a waterproof satchel submerged on a rope (potion of healing, 50 gp, clean travel clothes—Glasstaff's emergency bug-out bag). Secret door east leads to Area 7.\n- Area 2 (Barracks): Three Redbrand ruffians guard bunks and footlockers (small coin stash, scarlet cloaks).\n- Area 3 (Trapped Hall): Concealed 20-ft.-deep pit trap spans the center (Perception DC 15 to spot; triggers under 100+ lbs; Dex save DC 15 to catch edge or 2d6 bludgeoning). Narrow 2-ft. ledges along the walls can be crossed with Acrobatics DC 10.\n- Area 4 (Tresendar Crypts): Three skeletons rise from stone sarcophagi if intruders enter without wearing Redbrand scarlet cloaks or speaking the password. One wears a platinum signet ring (50 gp).\n- Area 5 (Slave Pens): Two Redbrands guard locked cells holding woodcarver Thel Dendrar's widow Mirna and her children Nars and Nilsa. Rescued, Mirna tells the party about an emerald necklace hidden in her family's ruined herbalist shop in Thundertree.\n- Areas 6–7 (Armory & Storeroom): Spare spears, swords, and crossbows (Area 6); beaver pelts and stolen trade goods (Area 7). Secret doors link Areas 7, 8, and 12.",
        },
        {
          id: "lmop-ch2-s8",
          kind: "dm-notes",
          title: "Redbrand Hideout — The Nothic, Bugbears & Glasstaff (Areas 8–12)",
          text: "- Area 8 (Crevasse): A 20-ft.-deep cold chasm splits the cavern, crossed by two wooden bridges (the southern bridge is rigged to collapse under 50+ lbs; Perception DC 15). A telepathic Nothic lurks in the shadows, whispering party secrets via Weird Insight. It can be bribed with fresh meat (dead Redbrands) to betray Glasstaff. Hidden in the chasm floor: a wooden chest with coins, gems, potion of healing, scroll of augury, and Talon (+1 longsword, hawk-hilted).\n- Area 9 (Guard Barracks): Three bugbears (led by Mosk, wearing a 50 gp jeweled eyepatch) bully a terrified goblin servant named Droop. If rescued, Droop can guide the party or share Cragmaw Castle lore.\n- Area 10 (Common Room): Four drunk Redbrands gamble at knucklebones (poisoned condition if surprised early; gold earrings and coin pile on the table).\n- Area 11 (Wizard's Workshop): Alchemical apparatus attempting (unsuccessfully) to brew potions of invisibility (Arcana DC 12). Glasstaff's rat familiar hides here and telepathically alerts its master if the party enters from Area 10—giving Glasstaff time to flee!\n- Area 12 (Glasstaff's Quarters): Iarno 'Glasstaff' Albrek (evil mage, AC 12 / 15 with mage armor, carries a Staff of Defense granting +1 AC and shield/mage armor charges). If alerted by his familiar, he grabs his potion of invisibility and slips out the secret door toward Area 7/1. If cornered, he surrenders quickly rather than dying. Loot: Black Spider's letter, spell scrolls (charm person, fireball), and coin chest.",
        },
        {
          id: "lmop-ch2-s9",
          kind: "handout",
          title: "Handout: The Black Spider's Letter to Glasstaff (Area 12)",
          text: "Found on Iarno's desk, signed with a stylized spider emblem:\nLord Albrek — My spies in Neverwinter report that strangers are traveling to Phandalin. They may already know too much about the dwarf's map. Capture them if possible, kill them if necessary, and keep the town quiet until my forces finish securing the mine. Do not disappoint me. — The Black Spider",
        },
        {
          id: "lmop-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Redbrand Hideout (Areas 1–12)",
          text: [
            "    N         REDBRAND HIDEOUT (Tresendar Cellar)     # = Door",
            "    ^                                                 S = Secret Door",
            "  +---------+  +------------+                         = = Stairs/Bridge",
            "  |12 Glass-|S-| 7 Store-   |                         X = Pit Trap",
            "  | staff   |  | room       |                         ~ = Crevasse",
            "  +----#----+  +-S--------+S+",
            "  |11 Lab   |    |        | |   +--------------+      +-----------+",
            "  |(Rat Fam)|  +-+------+ | +---+ 4 Crypts     |      | 5 Slave   |",
            "  +----#----+  | 1Cellar|=+     | (3 Skeletons)#======# Pens      |",
            "       |       |(Cistern)|      +------#-------+      | (Dendrars)|",
            "  +----#----+  +----#---+              |              +-----------+",
            "  |10 Common|       |           +------#-------+             |",
            "  | Room    |  +----#---+       | 3 Trapped    |             |",
            "  |(4 Thugs)|  | 2 Barr-|       | Hall   [X]   |      +------#----+",
            "  +----#----+  | acks   |       +------#-------+      | 6 Armory  |",
            "       |       +--------+              |              +---S-------+",
            "       +---------[===]-----------------+                  |",
            "                 ~ 8 ~   [ 8 Crevasse — Nothic Lair ]     |",
            "                 ~   ~=======[===]================+-------+",
            "                 ~   ~      (Rigged Bridge)       |",
            "                 ~   ~                      +-----#-----+",
            "    Forest  <====~   ~                      | 9 Bugbear |",
            "    Tunnel (Carp)                           | Barracks  |",
            "                                            | (Mosk &   |",
            "                                            |  Droop)   |",
            "                                            +-----------+",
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
      location: "Sword Coast Frontier",
      description:
        "An open wilderness sandbox across the Sword Coast frontier. Pursuing leads from Phandalin takes the heroes to Conyberry's banshee, a Thayvian necromancer at Old Owl Well, orc raiders at Wyvern Tor, and the dragon-haunted ruins of Thundertree before storming Cragmaw Castle to rescue Gundren Rockseeker.",
      sections: [
        {
          id: "lmop-ch3-s1",
          kind: "read-aloud",
          title: "Scene: The Wilds Beyond the Triboar Trail",
          text: "Beyond Phandalin's low timber roofs, wind-scoured moors roll north toward the dark eaves of Neverwinter Wood and east into the jagged crags of the Sword Mountains. Ruined watchtowers, ash-choked villages, and goblin hunting trails wait beneath a wide northern sky.",
        },
        {
          id: "lmop-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Sandbox Flow & Milestones",
          text: "Starting Level: 3. Part 3 is a classic open sandbox. The party needs to find the hidden location of Cragmaw Castle—obtainable from Reidoth the druid in Thundertree, Agatha the banshee in Conyberry, captured Cragmaw raiders, or Droop the goblin.\n\nWilderness Travel: Roll random encounters once per day and once per night (17–20 on d20: stirges, ghouls, ogre, goblins, hobgoblins, orcs, wolves, or owlbear).\n\nMilestone: Advance the party to level 4 upon clearing Cragmaw Castle, rescuing Gundren Rockseeker, and recovering his map to Wave Echo Cave.",
        },
        {
          id: "lmop-ch3-s3",
          kind: "dm-notes",
          title: "Frontier Side Quests — Conyberry, Old Owl Well & Wyvern Tor",
          text: "- Conyberry & Agatha's Lair: Ruins of a sacked village on the Triboar Trail. Northwest in the woods stands a woven-branch dome haunted by Agatha the Banshee. This is a social encounter—fighting a banshee at level 3 risks a TPK via Wail. Offering Sister Garaele's jeweled silver comb with polite flattery (Persuasion DC 10) earns one truthful answer: either Bowgentle's spellbook (traded a century ago to a necromancer named Tsernoth in Iriaebor), the location of Cragmaw Castle, or the name of the wizard who built Old Owl Well (Arthindol).\n- Old Owl Well: Crumbled watchtower and well occupied by Hamun Kost (Red Wizard of Thay, evil mage) and 12 zombies. Kost is not immediately hostile; he trades information (or asks the party to clear the Wyvern Tor orcs or ask Agatha who built the tower). Defeating him yields a ring of protection, scrolls of darkness/misty step, and 35 gp.\n- Wyvern Tor: Craggy hill hiding a cave camp of 7 orcs led by Brughor Axe-Biter (30 HP) plus Gog the ogre. One orc keeps watch outside. Clearing them earns Harbin Wester's 100 gp bounty and a small treasure chest.",
        },
        {
          id: "lmop-ch3-s4",
          kind: "dm-notes",
          title: "Ruins of Thundertree — Reidoth, Cultists & Venomfang",
          text: "An ash-choked village ruined thirty years ago by Mount Hotenow's eruption, now overrun by twig blights, ash zombies (puff ash cloud on hit: Con save DC 10 or disadvantage on attacks/saves for 1 round), and giant spiders.\n- Reidoth the Druid (Area 4): Emerald Enclave member camping in a cottage. Knows the exact route to Cragmaw Castle and Wave Echo Cave, but urges the party to drive off the green dragon first.\n- Herbalist's Shop (Area 10): Mirna Dendrar's family heirloom—a gold-and-emerald necklace (200 gp)—lies hidden beneath a storage shelf.\n- Dragon Cultists (Area 13): Six cultists led by Favric seek to recruit Venomfang into the Cult of the Dragon. They pose as travelers and may try to lure the party to the tower as 'tribute' for the dragon.\n- Venomfang's Tower (Area 7): Venomfang is a Young Green Dragon (CR 8, 136 HP, Poison Breath 12d6 Con DC 14). Telegraph extreme danger! Play Venomfang as vain and manipulative—it enjoys flattery and flees through the ruined tower roof once reduced to half HP (68 HP). Hoard: coins, goblets, Hew (+1 battleaxe dealing max damage vs plants/wood), scrolls (misty step, lightning bolt).",
        },
        {
          id: "lmop-ch3-s5",
          kind: "dm-notes",
          title: "Cragmaw Castle — Outer Defenses & Halls (Areas 1–7)",
          text: "Hidden deep in Neverwinter Wood, this ruined seven-towered fortress houses King Grol's Cragmaw warband.\n- Area 1 (Castle Entrance): Collapsed barbican flanked by arrow slits from Area 3.\n- Area 2 (Trapped Hall): Concealed tripwire (Perception DC 10; Thieves' Tools DC 10) drops a heavy copper-and-stone canopy (Dex save DC 10 or 3d6 bludgeoning + loud crash alerting Areas 3 and 4).\n- Area 3 (Archer Posts): Two goblins per side shoot through arrow slits (three-quarters cover).\n- Area 4 (Ruined Barracks): Three goblins sleep or dice among broken cots.\n- Area 5 (Storeroom): Supplies, dwarven brandy casks, and Sildar Hallwinter's recovered chain mail and longsword.\n- Area 6 (Hobgoblin Barracks): Four disciplined hobgoblins (Martial Advantage +2d6) guard weapons racks.\n- Area 7 (Banquet Hall): Seven goblins and stout cook Yegg bicker over a roasting fire; killing Yegg breaks goblin morale.",
        },
        {
          id: "lmop-ch3-s6",
          kind: "dm-notes",
          title: "Cragmaw Castle — Inner Halls, Owlbear & Flank Routes (Areas 8–13)",
          text: "- Area 8 (Dark Hall): Ancient shrine of Oghma now haunted by a Grick clinging to the shadowed ceiling (drops on the rear rank).\n- Area 9 (Goblin Shrine): Defaced chapel dedicated to Maglubiyet. Goblin priest Lhupo (12 HP, casts bless/thaumaturgy) and 2 acolyte goblins conduct rites; a tarnished silver chalice and censer sit on the altar (150 gp total).\n- Area 10 (Postern Gate): Locked side door hidden behind rubble on the south exterior (Perception DC 15 to spot from outside; Thieves' Tools DC 15). Best stealth approach!\n- Area 11 (Ruined Tower): Collapsed northern wall covered by a painted canvas curtain (Perception DC 15)—another quiet entry point.\n- Area 12 (Guard Barracks): Two hobgoblins watch the corridor outside the king's quarters.\n- Area 13 (Owlbear Tower): A starved, enraged Owlbear is locked inside. Clever players who unbar the door and retreat can loose the owlbear on the hobgoblins! A hidden loft holds a chest with coins, potion of healing, and scroll of silence/revivify.",
        },
        {
          id: "lmop-ch3-s7",
          kind: "read-aloud",
          title: "Scene: The King's Quarters (Area 14)",
          text: "Thick wolf pelts drape the cracked stone walls of this circular tower chamber, lit by a smoky brazier. A towering, grizzled bugbear argues in guttural Common with a sleek dark-haired drow over a crumpled parchment, while a bound, bruised dwarf lies unconscious in the corner beneath the watchful glare of a snarling wolf.",
        },
        {
          id: "lmop-ch3-s8",
          kind: "dm-notes",
          title: "Boss Encounter — King Grol, Doppelganger & Rescuing Gundren (Area 14)",
          text: "- Encounter: King Grol (bugbear boss, 45 HP), his wolf Snarl, and Vyerith (a Doppelganger disguised as a female drow envoy of the Black Spider). Gundren Rockseeker lies bound at 1 HP in the corner.\n- Tactics: Grol demands payment before handing over Gundren's map (hidden under his stitched mattress). If the party bursts in, Vyerith tries to grab the map and execute Gundren (or flee if outmatched), while Grol threatens to kill Gundren unless the party drops weapons. Healing word or immediate focus fire saves Gundren.\n- Returning War Band: As the party exits the castle, a patrol of 3 hobgoblins led by Targor Bloodsword and 2 wolves returns from hunting—giving a tense finale or stealth getaway.\n- Reward: Gundren's map reveals the exact canyon entrance to Wave Echo Cave! Advance to level 4.",
        },
        {
          id: "lmop-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Cragmaw Castle (Areas 1–14)",
          text: [
            "      N          CRAGMAW CASTLE (Areas 1-14)          # = Door",
            "      ^                                               S = Canvas/Hidden",
            "                 +-----------+                        X = Tripwire Trap",
            "                 |11 Ruined  |  (Canvas S Entry)      ! = Boss / Owlbear",
            "       +---------+ Tower [S] +---------+--------------+",
            "       | 6 Hob-  |           | 8 Dark  | 14 King's !  |",
            "       | goblin  #----+------+ Hall    # Quarters     |",
            "       | Barracks|    |      |(Grick)  | (Grol, Wolf, |",
            "  +----+----+----+ +--+----+ +----+----+  Doppelganger|",
            "  | 3 Arch  |      | 7 Ban-|      |    |  & Gundren)  |",
            "  +----#----+      | quet  #------+    +------#-------+",
            "  | 1  | 2  |      | Hall  |      |           |",
            "==#Entr#Trap#======#(Yegg) |   +--+----+  +---#-------+",
            "  |    |[X] |      +---+---+   | 9 Gob |  | 12 Guard  |",
            "  +----#----+          |       | Shrine|  | Barracks  |",
            "  | 3 Arch  |  +-------+---+   |(Lhupo)|  +---#-------+",
            "  +----+----+  | 5 Store-  |   +-------+      |",
            "       | 4     | room      |              +---#-------+",
            "       |Ruined |(Sildar's  |              | 13 Owlbear|",
            "       |Brrcks | Gear)     |   [10 Postern| Tower [!] |",
            "       +-------+-----------+===# Gate]    +-----------+",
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
        "Deep within the Sword Mountains lies the legendary mine of Phandelver's Pact, where rhythmic underground surf booms through dark galleries haunted by undead from an ancient siege. The heroes must brave fungi hazards, a lethal flameskull, a spectator guarding the Forge of Spells, and defeat Nezznar the Black Spider to save Nundro Rockseeker.",
      sections: [
        {
          id: "lmop-ch4-s1",
          kind: "read-aloud",
          title: "Scene: The Booming Breath of Wave Echo Cave",
          text: "A narrow fissure in the canyon wall opens onto a cool, echoing gallery where lantern light catches old dwarven chisel marks. Every two minutes, a deep, rhythmic boom rolls up from the dark shafts below like surf crashing against unseen cliffs, stirring a chill breeze that smells of wet stone and centuries-old dust.",
        },
        {
          id: "lmop-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Dungeon Ecology & Milestones",
          text: "Starting Level: 4. Wave Echo Cave is a sprawling 20-area dungeon with two competing factions: Nezznar's drow/bugbear/doppelganger expedition (holding Areas 11, 18, 19, 20) and the ancient undead/construct remnants of the mine's fall (Areas 4, 6, 9, 12, 14, 15).\n\nDungeon Pace & Resting: Check for wandering monsters (17–20 on d20 per hour: stirges, ghouls, gricks, bugbears, skeletons, or ochre jelly). Area 7 (Ruined Storeroom) can be barricaded for a relatively safe short or long rest.\n\nMilestone: Advance to level 5 upon defeating Nezznar, rescuing Nundro Rockseeker, and securing the Forge of Spells.",
        },
        {
          id: "lmop-ch4-s3",
          kind: "dm-notes",
          title: "Outer Workings & Undead Tunnels (Areas 1–7)",
          text: "- Area 1 (Cave Entrance): The Rockseeker brothers' ransacked camp sits beside a 20-ft.-deep pit with a knotted rope tied to a stalagmite. Tharden Rockseeker lies dead here (murdered by Nezznar); he wears Boots of Striding and Springing.\n- Area 2 (Mine Tunnels): Twisting ore-bearing shafts stalked by a silent Ochre Jelly (splits if hit by lightning or slashing damage—warn observant players via dissolved acid trails).\n- Area 3 (Old Entrance): Ancient collapsed tunnel; 10 Stirges cling to the ceiling.\n- Area 4 (Old Guardroom): Floor strewn with ancient dwarf and orc bones; 9 Skeletons animate when intruders cross the room.\n- Area 5 (Assayers' Office): Dust-covered scales and ore samples. A locked iron box (Thieves' Tools DC 15) holds 600 cp, 180 sp, 90 ep, and 60 gp.\n- Area 6 (South Barracks): Three Ghouls lurk among rotting bunks.\n- Area 7 (Ruined Storeroom): Empty casks and dry rations—a secure room with one heavy door ideal for resting.",
        },
        {
          id: "lmop-ch4-s4",
          kind: "dm-notes",
          title: "Fungi Cavern, Great Cavern & Dark Pool (Areas 8–11)",
          text: "- Area 8 (Fungi Cavern): Carpeted in luminescent violet fungi. Moving through without protective measures or clearing a path stirs toxic spore clouds (Con save DC 11 or 3d6 poison damage and poisoned for 10 minutes; repeats each round until clear). Walking carefully along the far northern wall or burning/clearing spores mitigates the hazard.\n- Area 9 (Great Cavern): Vast natural vault split by a 20-ft. escarpment. Seven Ghouls scavenge among old battle debris; they swarm if alerted by bright light or loud combat.\n- Area 10 (Dark Pool): Cold underground pool 20 ft. deep. Perception DC 12 spots a sunken dwarven wizard skeleton clutching a Wand of Magic Missiles and wearing two platinum rings (75 gp each).\n- Area 11 (North Barracks): Five Bugbears loyal to the Black Spider camp here. They can be ambushed from the western doors or tricked if a party member poses as a drow envoy.",
        },
        {
          id: "lmop-ch4-s5",
          kind: "dm-notes",
          title: "Smelter Cavern, Flameskull & Mormesk (Areas 12–14)",
          text: "- Area 12 (Smelter Cavern): Monumental dwarven blast furnace, ore carts, and a dry waterwheel channel. Guarded by 8 Zombies and a Flameskull (CR 4 — major TPK threat!). The flameskull opens with Fireball (8d6 fire, Dex DC 13) from the upper ledges and uses Blur/Shield. Rejuvenation Warning: Unless sprinkled with holy water or targeted by dispel magic or remove curse, the flameskull reforms 1 hour later!\n- Area 13 (Starry Cavern): Glittering mineral flecks in the high ceiling resemble a night sky; ancient skeletal remains of both sides of the siege litter the floor.\n- Area 14 (Wizards' Quarters): Scorched study haunted by Mormesk the Wraith (CR 5), the bitter undead remnant of a fallen wizard. Mormesk guards a treasure chest (1,100 cp, 160 sp, 50 ep, jeweled wooden pipe worth 150 gp) and hates the Spectator in Area 15. Rather than fighting to the death, Mormesk can bargain: destroy the spectator so he can claim the Forge, and he lets the party pass (though he remains treacherous).",
        },
        {
          id: "lmop-ch4-s6",
          kind: "dm-notes",
          title: "The Forge of Spells, Booming Cavern & Excavation (Areas 15–18)",
          text: "- Area 15 (Forge of Spells): A stone brazier burns with cold green arcane flame. Bathing a nonmagical weapon or suit of armor in the flame grants it a +1 magical bonus for 1d12 hours (the magic has faded over centuries, though restoring it is a great campaign epilogue hook). Guarded by a Spectator—an eccentric, lonely aberration bound 500 years ago. It can be fought or persuaded/deceived (Deception or Persuasion DC 15) that its masters' contract has ended. Treasure on the worktable: Lightbringer (+1 mace, glows on command, +1d6 radiant vs. undead) and Dragonguard (+1 breastplate, advantage on saves vs. dragon breath).\n- Areas 16–17 (Booming Cavern & Old Streambed): Area 16 contains the sea-linked fissure producing the dungeon's namesake booming wave echo every two minutes; Area 17 is the dry channel leading back to Area 12's waterwheel.\n- Area 18 (Collapsed Cavern): Three Bugbears overseen by a Doppelganger (disguised as a female drow) excavate rubble blocking the northern passage toward Area 15. If combat starts, the doppelganger attempts to warn Nezznar in Area 19.",
        },
        {
          id: "lmop-ch4-s7",
          kind: "read-aloud",
          title: "Scene: The Temple of Dumathoin (Area 19)",
          text: "Cracked marble pillars flank a solemn dwarven sanctuary dominated by a nine-foot stone statue of a bearded king enthroned with a warhammer across his knees—its eyes gleaming with fist-sized green emeralds. Shadows detach from the ceiling webs as a slender drow in obsidian robes raises a spider-carved staff and smiles coldly.",
        },
        {
          id: "lmop-ch4-s8",
          kind: "dm-notes",
          title: "Finale — Nezznar the Black Spider & Nundro's Rescue (Areas 19–20)",
          text: "- Area 19 (Temple of Dumathoin): Nezznar the Black Spider (drow mage, 27 HP — consider bumping HP to 45–55 for optimized level 4–5 parties) waits with 4 Giant Spiders (plus the Area 18 doppelganger if it fled). Nezznar casts Invisibility before combat or opens with Web/Darkness, retreating behind his spiders and using his Spider Staff (10 charges: spider climb, web; +1d6 poison on melee hit).\n- Statue Trap: The statue's 'emeralds' are clever glass fakes (Investigation DC 15). Prying one loose triggers a ceiling collapse across the room (Dex save DC 15 or 4d10 bludgeoning damage; half on success).\n- Area 20 (Priests' Quarters): Locked door (Thieves' Tools DC 15 or iron key on Nezznar's belt). Inside lies Nundro Rockseeker, bruised and bound but alive!\n- Campaign Epilogue: With Nezznar defeated and the mine cleared, Gundren and Nundro honor their promise—granting the heroes a 10% share of the reopened Wave Echo Cave profits and acclaim across Phandalin and the Sword Coast. Advance to level 5.",
        },
        {
          id: "lmop-ch4-s9",
          kind: "handout",
          title: "Handout: Phandelver's Pact — Charter & Share Deed",
          text: "HISTORICAL SUMMARY (PIECED TOGETHER FROM PHANDALIN & WAVE ECHO CAVE):\nFive hundred years ago, clans of dwarves and gnomes joined human wizards to harness the magical wellspring of Wave Echo Cave, forging enchanted arms and bringing prosperity to Phandalin. Orc raiders and mercenary mages shattered the Pact in a cataclysmic battle that buried the entrance.\n\nROCKSEEKER PARTNERSHIP DEED: In recognition of valor in recovering Wave Echo Cave and rescuing its rightful claimants, Gundren and Nundro Rockseeker pledge a permanent ten-percent share of all ore and arcane revenues to the heroes of Phandalin.",
        },
        {
          id: "lmop-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Wave Echo Cave (Areas 1–20)",
          text: [
            "    N           WAVE ECHO CAVE (Areas 1-20)            # = Door",
            "    ^                                                  ~ = Water/Pool",
            "    +------------+      +-------------+    +-------+   * = Forge/Boss",
            "    |19 Temple ! |======#20 Priests'  |    |16 Boom|   ! = Major Hazard",
            "    | Dumathoin  |      | Quarters    |    | Cavern|",
            "    |(Nezznar +  |      | (Nundro)    |    |  ~~~  |",
            "    | 4 Spiders) |      +-------------+    +---+---+   +-------------+",
            "    +-----#------+                             |       |15 Forge of* |",
            "          |             +-------------+        |       | Spells      |",
            "    +-----+------+      |18 Collapsed |        |       | (Spectator) |",
            "    |10 Dark Pool|      | Cavern      |        |       +------#------+",
            "    |  ~~~ (Wand)|      |(Doppelgngr) |        |              |",
            "    +-----+------+      +------+------+    +---+-------+------#------+",
            "          |                    |           |12 Smelter!|14 Wizards'  |",
            "    +-----+------+      +------+------+    |(Flameskull| Quarters    |",
            "    | 9 Great    +------+11 North     +----+ & Zombies)|(Mormesk)    |",
            "    | Cavern     |      | Barracks    |    +-----+-----+------+------+",
            "    | (7 Ghouls) |      |(5 Bugbears) |          |            |",
            "    +-----+------+      +-------------+    +-----+-----+------#------+",
            "          |                                |17 Dry Bed |13 Starry    |",
            "    +-----+------+   +--------+  +------+  +-----+-----+ Cavern      |",
            "    | 8 Fungi !  +---+ 6 South|  | 5 As-|        |     +-------------+",
            "    | (Spores)   |   | Brrcks |  |sayers|        |",
            "    +-----+------+   +---+----+  +--+---+        |",
            "          |              |          |            |",
            "    +-----+--------------+----------+------------+-----+",
            "    | 2 Mine Tunnels (Ochre Jelly)  # 4 Guardrm  #7Str |",
            "    +-----+-------------------------+------------+-+---+",
            "          |                         |",
            "    +-----+------+            +-----+------+",
            "    | 1 Cave Entr|            | 3 Old Entr |  (10 Stirges)",
            "    | (Tharden)  |            +------------+",
            "    +------------+",
          ].join("\n"),
        },
      ],
    },
  ];
}
