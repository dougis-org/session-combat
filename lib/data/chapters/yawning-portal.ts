import type { TemplateChapter } from "../../types";

/**
 * Full 7-chapter DM guide structure for Tales from the Yawning Portal (TftYP).
 * Preserves exact canonical order (1-7), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function yawningPortalChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — The Sunless Citadel (Levels 1-3)
    // =========================================================================
    {
      title: "The Sunless Citadel",
      order: 1,
      levelRange: "1-3",
      location: "Sunless Citadel",
      description:
        "A sunken stone fortress beneath a grassy ravine hosts a bitter turf war between dragon-revering kobolds and goblin raiders who trade a mysterious healing apple each solstice. Hired to find missing adventurers from Oakhurst, the party navigates traps, dragon diplomacy, and a subterranean grove corrupted by the druid Belak and the vampiric Gulthias Tree.",
      sections: [
        {
          id: "tftyp-ch1-s1",
          kind: "read-aloud",
          title: "Scene: The Ravine of the Sunken Keep",
          text: "A ragged fissure splits the rolling hills north of Oakhurst, dropping fifty feet into cool shadow. Knotted rope dangles from a weathered stone pillar above a crumbled courtyard where half-buried battlements jut from the earth. From the dark stairwell beyond a ruined tower, faint echoes of chittering voices and metallic clangs drift upward on damp air.",
        },
        {
          id: "tftyp-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Oakhurst Hooks & Milestones",
          text: "Starting Level: 1. Frame the adventure either as a tale told over ale in Waterdeep's Yawning Portal tavern or directly in the frontier village of Oakhurst.\n\nPrimary Hook: Merchant matriarch Kerowyn Hucrele offers 125 gp per signet ring (doubled if returned alive) for news of her missing children, Talgen and Sharwyn, who delved into the sunken citadel alongside paladin Sir Braford and ranger Karakas a month ago. Local lore also whispers of the goblin tribe selling a single ruby-red healing apple at midsummer—and an ash-pale poisonous twin at midwinter.\n\nMilestones: Advance to level 2 after resolving the kobold-goblin conflict on the Fortress Level (or rescuing Calcryx / Erky Timbers), and to level 3 upon defeating Belak and destroying the Gulthias Tree.",
        },
        {
          id: "tftyp-ch1-s3",
          kind: "handout",
          title: "Handout: Yawning Portal Rumor & Hucrele Notice",
          text: "Posted beside the hearth at the Ol' Boar Inn (and repeated by Durnan's regulars):\n- Reward: 125 gp each for the golden signet rings of Talgen and Sharwyn Hucrele; 250 gp each if brought home breathing. Speak with Kerowyn Hucrele.\n- Tavern Whisper: 'Every midsummer those ravine goblins hawk one flawless red apple that cures any sickness. Folks who plant the seeds only grow twisted thorns that vanish in the night.'\n- Old Road Note: 'The ravine sits seven miles north along the Old Road. Bring rope, torches, and something sharp—the last party never climbed back out.'",
        },
        {
          id: "tftyp-ch1-s4",
          kind: "dm-notes",
          title: "Fortress Level — Entry, Traps & Dragon Tomb (Areas 1–12)",
          text: "- Descent & Crumbled Courtyard (Areas 1–3): A knotted rope leads down the 50-ft. ravine ledge (Athletics DC 10 without rope). Area 3 hides a counterweighted pit trap (Perception DC 15 to spot; Dex save DC 15 or fall 10 ft. into a pit with a dead goblin and a giant rat).\n- Tower Shell & Dragon Door (Areas 4–6): Area 4 contains a hidden needle trap on a wall alcove (Investigation DC 15; Dex save DC 15) and Draconic script praising the ancient dragon Ashardalon. Area 6 features a massive dragon-carved stone door locked tightly (Thieves' Tools DC 25 or Str DC 30), opened cleanly with the Dragon Key found later or negotiated from Yusdrayl.\n- Gallery & Dragonpriest Tomb (Areas 7–12): Area 7 holds a musical charm globe (Wis save DC 15 or flee back toward Area 3). Area 8 hides a pressure-plate arrow trap (Investigation DC 15). Area 12 seals a regenerating troll (weakened/trapped in stasis) beneath a heavy sarcophagus lid (latches Investigation DC 15; combined leverage required) alongside ancient dragon-cult treasure.",
        },
        {
          id: "tftyp-ch1-s5",
          kind: "dm-notes",
          title: "Fortress Level — Kobolds, Meepo & Yusdrayl (Areas 13–24)",
          text: "- Area 15 (Dragon Cell): Home to Meepo, the tearful kobold keeper of the tribe's stolen white dragon wyrmling, Calcryx. Meepo is cowardly (CR 1/8) but eagerly guides non-hostile adventurers to his leader if they promise to help recover the wyrmling.\n- Area 14 & 16 (Water Cache & Guardroom): Area 14's locked door (Thieves' Tools DC 20) guards a magical water keg, sapphires, and steam/ice mephits. Area 16 features an offal-jug door trap (Con save DC 10 vs. poison/nausea).\n- Area 21 (Dragon Throne): Kobold spellcaster Yusdrayl rules from a makeshift altar-throne. Diplomacy (Persuasion DC 12) secures safe passage through kobold territory, information about the goblin warrens and the missing humans, and a choice of two items from her altar hoard (including the Dragon Key for Area 6) if the party returns Calcryx.",
        },
        {
          id: "tftyp-ch1-s6",
          kind: "dm-notes",
          title: "Fortress Level — Goblinville, Calcryx & Erky (Areas 25–41)",
          text: "- Approach & Caltrop Defenses: Goblins fortify corridors with caltrops, wall arrow slits (three-quarters cover), and ambush choke points. Hunting leader Balsag patrols the northern rat-warrens with two giant rats.\n- Area 31–34 (Trophy Room & Captives): Calcryx, the spoiled white dragon wyrmling, has broken free inside the goblin trophy hall and refuses to return meekly to Meepo. Fighting her in tight quarters is deadly for level 1–2 PCs (Cold Breath Con save DC 11); clever parties bribe her with shiny loot or parley in Draconic.\n- Area 34/36 (Prison & Goblinville): Gnome acolyte Erky Timbers is locked in a cell (Thieves' Tools or Str DC 15) and gladly lends healing spells if freed; he warns that the Hucreles were sent 'below to the Outcast.'\n- Area 40–41 (Goblin Hall): Hobgoblin chieftain Durnn (wearing Talgen's signet ring and plate armor) and goblin shaman Grenl command the warband beside a deep pit-shaft leading down to the Grove Level.",
        },
        {
          id: "tftyp-ch1-s7",
          kind: "dm-notes",
          title: "Grove Level — Belak & The Gulthias Tree (Areas 42–56)",
          text: "- Descent & Fungal Gardens (Areas 42–52): Descending the vine-choked shaft drops the party into subterranean caverns lit by phosphorescent fungi. Goblin gardeners tend twig blights, bugbear thralls guard Belak's alchemy lab (note journals explaining how the Gulthias Tree grew from a vampire's wooden stake), and shadow-stalking blights ambush careless scouts.\n- Area 55–56 (The Twilight Grove): Corrupted human druid Belak the Outcast stands before the colossal, blackened Gulthias Tree, flanked by a giant frog (Kulket), twig blights, and the bark-skinned thralls of Sir Braford (wielding the magical longsword Shatterspike) and Sharwyn Hucrele.\n- Tactics & Resolution: Belak uses entangling terrain and healing spells while ordering Braford and Sharwyn forward. An Insight, Arcana, or Nature check (DC 15) reveals the thralls are bound to the tree's life force: hacking down or burning the Gulthias Tree (AC 10, 35 HP) shatters its hold, killing the blights and freeing surviving thralls from Belak's command. Recovering Shatterspike and the Hucrele signets completes the contract.",
        },
        {
          id: "tftyp-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Sunless Citadel (Fortress & Grove Overview)",
          text: [
            "      N          SUNLESS CITADEL (Overview)             # = Door",
            "      ^                                                 = = Stairs/Shaft",
            "  +-------------+     +--------------+     +------------+ * = Gulthias",
            "  | 40-41       #=====# 31-34        #-----# 21 Dragon  |     Tree",
            "  | Goblin Hall |     | Trophy Hall  |     | Throne     |",
            "  | (Durnn +    |     | (Calcryx +   |     | (Yusdrayl) |",
            "  |  Pit Shaft) |     |  Erky Cell)  |     +-----#------+",
            "  +------=------+     +--------------+           |",
            "         | (Vine Shaft to Grove)           +-----#------+",
            "         v                                 | 15 Dragon  |",
            "  +-------------+     +--------------+     | Cell(Meepo)|",
            "  | 42-52       #-----# 6 Dragon Door#-----#-----+------+",
            "  | Fungal Labs |     | (Key Lock)   |           |",
            "  +------#------+     +------#-------+     +-----#------+",
            "         |                   |             | 3-4 Tower  |",
            "  +------+------+     +------+-------+     | Courtyard  |",
            "  | 55-56 Grove |     | 12 Tomb of   |     | (Pit Trap) |",
            "  | Belak + *   |     | Dragonpriest |     +=====^======+",
            "  +-------------+     +--------------+       Ravine Rope",
            "Legend: 3-4 Entry, 6 Dragon Door, 12 Troll Tomb, 15 Meepo, 21 Yusdrayl,",
            "31-34 Calcryx/Erky, 40-41 Durnn/Shaft, 42-52 Grove Labs, 55-56 Belak.",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Forge of Fury (Levels 3-5)
    // =========================================================================
    {
      title: "The Forge of Fury",
      order: 2,
      levelRange: "3-5",
      location: "Stone Tooth Mountain",
      description:
        "Deep within Stone Tooth Mountain lies Khundrukar, the lost stronghold of master dwarven smith Durgeddin the Black. Descending five vertical tiers—from orc-held ramparts and troglodyte caves to a roper-guarded sinkhole, a duergar foundry, and a subterranean black lake—the party seeks Durgeddin's legendary blades while facing the young black dragon Nightscale.",
      sections: [
        {
          id: "tftyp-ch2-s1",
          kind: "read-aloud",
          title: "Scene: The Trail Up Stone Tooth",
          text: "A narrow, switchback goat-track climbs the jagged granite flank of Stone Tooth Mountain, vanishing into pine mist. Above the treeline, a sheer rock face opens into a recessed stone porch flanked by arrow slits. A faint smudge of woodsmoke curls from a fissure higher up the crag, carrying the tang of roasting meat and iron.",
        },
        {
          id: "tftyp-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Hooks & Five-Tier Structure",
          text: "Starting Level: 3. Local merchant Baron Althon (or a dwarven clan patron) hires the party to recover blades stamped with the smith-mark of Durgeddin the Black—offering 200 gp per authentic masterwork weapon—or to stop orc raids launching from Stone Tooth Mountain.\n\nDungeon Structure: Khundrukar spans five stacked levels connected by stairs, chasms, and subterranean streams: (1) Mountain Door (orcs), (2) Glitterhame (troglodytes), (3) Sinkhole (roper), (4) Foundry (duergar, undead, succubus), and (5) Black Lake (Nightscale).\n\nMilestones: Advance to level 4 after clearing the Mountain Door and Glitterhame, and to level 5 upon defeating the Foundry threats and claiming Nightscale's hoard.",
        },
        {
          id: "tftyp-ch2-s3",
          kind: "handout",
          title: "Handout: Charter of Baron Althon & Durgeddin's Mark",
          text: "To Any Capable Band of Explorers:\n- Bounty: 200 gp paid in silver or gold for each genuine blade bearing the rune-mark of Durgeddin the Black (an anvil split by a jagged hammer-stroke).\n- Warning: Scouts report orc warbands fortifying the old Mountain Door of Stone Tooth, and rumors speak of a thin chimney-vent higher on the ridge that bypasses the front bridge.\n- Lore: Durgeddin's clan fell two centuries ago, yet no plunderer ever hauled out his finest steel from the lower foundry.",
        },
        {
          id: "tftyp-ch2-s4",
          kind: "dm-notes",
          title: "Tier 1 — The Mountain Door (Orc Stronghold)",
          text: "- Approach & Rope Bridge (Areas 1–4): Orc sentries fire through arrow slits (three-quarters cover) at intruders crossing the 30-ft.-deep chasm's rickety rope bridge. Cutting the bridge ropes drops crossing PCs into the chasm (3d6 bludgeoning) unless they catch a ledge (Dex save DC 12).\n- Alternate Entry (Chimney): Climbing the crag (Athletics DC 13) reaches a smoky vent descending into the orc kitchen/barracks, bypassing the kill-zone bridge.\n- Great Ulfe & The Warband (Areas 5–14): Ogre chief Great Ulfe, two dire wolves, and orc shaman Burdug hold the inner hall. Alerted orcs rally aggressively—reward stealth or hit-and-run raids. Stairs in the back barracks descend into the Glitterhame; a barred well-shaft also drops toward the lower river.",
        },
        {
          id: "tftyp-ch2-s5",
          kind: "dm-notes",
          title: "Tier 2 & 3 — The Glitterhame & The Sinkhole",
          text: "- The Glitterhame (Areas 15–26): Water-carved limestone caverns sparkling with mica and quartz. Stirges nest near the ceiling, while a hostile tribe of troglodytes (led by a shaman and accompanied by a subterranean lizard) occupies the western grottoes. Their Stench aura (Con save DC 12) punishes clustered melee formations.\n- Dwarven Ruins & Secret Doors: Hidden dwarven portals (Perception/Investigation DC 15) connect the Glitterhame to the locked Hall of Durgeddin.\n- The Sinkhole (Areas 27–31): An underground river plunges into a misty drainage cavern dominated by a massive Roper disguised as a stalagmite (Perception DC 16). Its 50-ft. tendrils reel PCs into its bite; however, it is slow (10 ft. speed) and can be bypassed with stealth, ranged kiting, or by tossing fresh carcasses as bait. A submerged corpse holds a key and minor magic items.",
        },
        {
          id: "tftyp-ch2-s6",
          kind: "dm-notes",
          title: "Tier 4 — The Foundry (Duergar, Undead & Idalla)",
          text: "- The Dwarven Halls (Areas 32–42): Grand stonework scarred by ancient siege warfare. Watch for an Animated Table/Rug ambush in the library, restless dwarven skeletons/wights in the barracks, and a trapped iron door (Investigation DC 15; poison needle Con save DC 14).\n- Duergar Smiths (Areas 43–49): Clan leader Nimira and smith Ghared lead a small band of duergar attempting to relight Durgeddin's forge. They turn Invisible and Enlarge in tight choke points. Importantly, they are pragmatic: PCs who negotiate (Persuasion DC 14) can trade information or promise to eliminate Nightscale in exchange for safe passage and forge lore.\n- Idalla the Succubus (Area 39): Posing as a captive elven noble in a sealed library chamber, Idalla attempts to Charm a party member into attacking allies or freeing her. Insight DC 15 notices inconsistencies in her story.",
        },
        {
          id: "tftyp-ch2-s7",
          kind: "dm-notes",
          title: "Tier 5 — The Black Lake & Nightscale's Lair",
          text: "- The Cavern (Areas 50–55): A frigid subterranean lake fed by the surface Dark Mere. Stone ledges and narrow islands offer limited dry footing; swimming in heavy armor risks drowning.\n- Boss Encounter — Nightscale (Young Black Dragon, CR 7): Nightscale lurks submerged beneath the dark water, emerging only to unleash her Acid Breath (30-ft. line, Dex save DC 14, 11d8 acid) before diving back into total cover. She avoids prolonged melee on dry ledges unless cornered.\n- Tactics & Hoard: Encourage players to ready ranged attacks/spells for when she surfaces, illuminate the cavern, or bait her near her treasure island. Defeating Nightscale yields Durgeddin's finest surviving steel (+1/+2 weapons bearing his mark), thousands of coins, gems, and a Wand of Magic Missiles or Shield +1.",
        },
        {
          id: "tftyp-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Khundrukar Five-Tier Cross-Section",
          text: [
            "      N          KHUNDRUKAR (Stone Tooth Mountain)      # = Door",
            "      ^                                                 = = Stairs",
            "  [Surface Trail]---(Rope Bridge)---+                   ~ = Water/Lake",
            "                                    |                   * = Boss/Hoard",
            "  +---------------------------------#---------------+",
            "  | TIER 1: MOUNTAIN DOOR (Orcs, Great Ulfe, Wolves)|",
            "  +-----------------------=-------------------------+",
            "                          | (Stairs Down)",
            "  +-----------------------=-------+-----------------+",
            "  | TIER 2: GLITTERHAME           | TIER 3: SINKHOLE|",
            "  | (Troglodytes, Stirges, Stream)# (~~~ Roper ~~~) |",
            "  +-----------------------=-------+--------~--------+",
            "                          |                |",
            "  +-----------------------=-------+        |",
            "  | TIER 4: THE FOUNDRY           |        |",
            "  | (Duergar Forge, Undead,       |        |",
            "  |  Idalla Succubus Library)     |        |",
            "  +-----------------------=-------+        |",
            "                          |                v",
            "  +-----------------------=----------------~--------+",
            "  | TIER 5: THE BLACK LAKE  ~~~ [Hoard *] ~~~       |",
            "  |         (Nightscale — Young Black Dragon)       |",
            "  +-------------------------------------------------+",
            "Legend: Vertical shaft/stairs link Tiers 1->2->4->5; River links 2->3->5.",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — The Hidden Shrine of Tamoachan (Levels 5-8)
    // =========================================================================
    {
      title: "The Hidden Shrine of Tamoachan",
      order: 3,
      levelRange: "5-8",
      location: "Tamoachan",
      description:
        "After a sudden jungle sinkhole drops the party into the lower vaults of a ruined Olman step-pyramid, they must fight upward toward daylight while breathing thick, toxic yellow-green fumes. Packed with Mesoamerican-inspired traps, an ancient Olman vampire, and rival underworld cults of Zotzilaha, Tamoachan turns every hour of delay into a race against attrition.",
      sections: [
        {
          id: "tftyp-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Beneath the Collapsed Floor",
          text: "Earth and mossy flagstones give way without warning, tumbling you thirty feet into a vaulted limestone chamber choked with pale yellow-green haze. The air stings your lungs like bitter copper. Carved jaguar-headed reliefs stare from damp walls, and a single sealed corridor stretches north beneath a ceiling of ancient plaster.",
        },
        {
          id: "tftyp-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Poison Gas Clock & Milestones",
          text: "Starting Level: 5. The party begins trapped at the bottom (Area 1) after a sinkhole collapse—there is no easy climb back up (30 ft. of crumbling loose earth). Their goal is simple: ascend through the pyramid and reach open air.\n\nSignature Mechanic — Poison Gas (Areas 1–38): Heavy toxic vapors blanket the lower and middle tiers. Everything inside is lightly obscured, and every breathing creature takes 1d6 poison damage per hour. Attempting an 8-hour long rest deals 8d6 poison damage and prevents recovery; short rests cost extra Hit Dice just to stay even. Track time rigorously!\n\nMilestones: Advance to level 6 after escaping the Lower Vaults (past Area 19), level 7 upon clearing the gas-filled Middle Tier (Area 38), and level 8 upon exiting the sun-temple summit.",
        },
        {
          id: "tftyp-ch3-s3",
          kind: "handout",
          title: "Handout: Olman Glyph Rubbings",
          text: "Translated fragments from a previous expedition's damp field journal:\n- Sun Disc with Serpents: 'Pelota and the Sky-Lords—honor the sun to walk unharmed.'\n- Bat-Wings Over a Black Pool: 'Zotzilaha, Lord of the Underworld. Do not drink, do not linger, and beware the water-maiden's kiss.'\n- Sealed Amber Jar Symbol: 'Breath of Five Thousand Years—break not the glass, lest the sleeper never wake.'\n- Rising Steps Glyph: 'Only the high altar breathes clean wind.'",
        },
        {
          id: "tftyp-ch3-s4",
          kind: "dm-notes",
          title: "Lower Vaults — Sepulcher & Sleep Gas (Areas 1–19)",
          text: "- Areas 1–6 (Entry & Sun-Door Traps): Mechanical dart traps, false doors, and fire-spewing reliefs (Perception/Investigation DC 13–15; Dex saves DC 13–14). Area 4 hides a crawling claw or giant crab ambush in brackish water.\n- Area 7 (Sepulcher of Tloques-Popolocas): An ornate stone sarcophagus holds an ancient Olman vampire warrior (Vampire Spawn variant, CR 5, armed with a berserker axe/jade weapons). Disturbing his tomb awakens him slowly—he begins desiccated and vulnerable on Round 1, then reconstitutes rapidly. If the party flees, Tloques becomes a relentless stalker hunting them through the gas-filled corridors.\n- Area 10–15 (Trick Vaults & 5,000-Year Sleep Vial): Watch for the infamous fragile glass vial of sleep gas (Con save DC 10 or fall unconscious and poisoned for 5,000 years, requiring 7th-level dispel magic or greater restoration). Warn cautious players with Olman skull/hourglass warnings on the seal.",
        },
        {
          id: "tftyp-ch3-s5",
          kind: "dm-notes",
          title: "Middle Tier — Waterworks & Cult of Zotzilaha (Areas 20–38)",
          text: "- Areas 20–27 (Flooded Chambers & Wet-Stone Traps): Waist-deep subterranean pools house giant crayfish, kelpie-like weeds, and disguised mimic/ooze hazards (green slime on ceilings, Perception DC 14).\n- Area 28–32 (The Child of Zotzilaha): A shimmering cavern pool inhabited by a seductive Nereid (or fey water-spirit) bound to the bat-god Zotzilaha. Her Blinding Spittle and Drowning Kiss can drop isolated PCs quickly; stealing her shawl forces compliance or grants safe passage.\n- Areas 33–38 (Pelota Court & Shapeshifter Halls): An eerie subterranean ballcourt with animated stone-guardian hazards and a cunning doppelganger/mummy-style trickster posing as a trapped explorer. Ascending the grand stair past Area 38 finally rises above the heavy poison gas layer—allowing the party's first safe rest.",
        },
        {
          id: "tftyp-ch3-s6",
          kind: "dm-notes",
          title: "Upper Tier — The Sun-Temple & Summit Exit (Areas 39–54)",
          text: "- Clean Air & Rising Stakes (Areas 39–46): Free of the toxic haze, the upper temple features radiant mosaic floors, rotating stone doors, and jaguar-statue traps (Dex save DC 15 vs. slashing blades or falling blocks).\n- Area 47–50 (Sanctum of the Couatl): A celestial Couatl guards ancient Olman relics and tests the party's intent. Diplomatic or honorable heroes (Persuasion DC 13) earn healing, poison cleansing, and directions to the safest exit; greedy looters provoke its wrath.\n- Area 51–54 (The Shrine Guardian & Daylight): The final inner sanctum is protected by an undead Olman high-priest (Mummy Lord variant / Shrine Guardian) and animated stone defenders guarding jade masks, gold armbands, and the sun-dial mechanism that rolls back the pyramid's capstones onto the jungle canopy.",
        },
        {
          id: "tftyp-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Hidden Shrine of Tamoachan (3 Tiers)",
          text: [
            "      N        HIDDEN SHRINE OF TAMOACHAN               # = Door",
            "      ^                                                 = = Stairs Up",
            "  +-----------------------------------------------+     ~ = Flooded",
            "  | UPPER TIER (Areas 39-54 — CLEAN AIR)          |     ! = Poison Gas",
            "  | [Couatl Sanctum]---#---[Shrine Guardian]===OUT| (Jungle Summit)",
            "  +-----------------------=-----------------------+",
            "                          | (Grand Stair Out of Gas)",
            "  +-----------------------=-----------------------+",
            "  | MIDDLE TIER (Areas 20-38 — POISON GAS !)      |",
            "  | [Pelota Court]---#---[Zotzilaha Pool ~~~]     |",
            "  |       #                      #                |",
            "  | [Slime/Traps]----#---[Waterworks ~~~]         |",
            "  +-----------------------=-----------------------+",
            "                          | (Hidden Ascent)",
            "  +-----------------------=-----------------------+",
            "  | LOWER VAULTS (Areas 1-19 — POISON GAS !)      |",
            "  | [7 Tloques Tomb]--#--[Sleep-Vial Vault]       |",
            "  |       #                      #                |",
            "  | [1 Sinkhole Entry]--#--[4-6 Sun Traps]        |",
            "  +-----------------------------------------------+",
            "Legend: 1 Sinkhole Drop, 7 Tloques-Popolocas, 1-38 Poison Gas (1d6/hr),",
            "39-54 Clean Air & Pyramid Exit.",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — White Plume Mountain (Levels 8-9)
    // =========================================================================
    {
      title: "White Plume Mountain",
      order: 4,
      levelRange: "8-9",
      location: "White Plume Mountain",
      description:
        "The mad archmage Keraptis has stolen three legendary sentient weapons—Wave, Whelm, and Blackrazor—and taunted their former owners to reclaim them from his geothermal funhouse beneath White Plume Mountain. Splitting into three deadly wings of boiling mud, spinning cylinders, frictionless floors, and aquatic domes, the dungeon rewards lateral thinking over brute force.",
      sections: [
        {
          id: "tftyp-ch4-s1",
          kind: "read-aloud",
          title: "Scene: The Steam-Wreathed Cavern",
          text: "A perpetual plume of white geothermal steam vents from the volcanic cone above you. Inside the entry tunnel, ankle-deep lukewarm water and slick mineral mud squelch underfoot. Ahead, a heavy circular stone turnstile divides the passage into three glowing corridors, while a crisp parchment note pinned to the archway flutters in the humid draft.",
        },
        {
          id: "tftyp-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Dungeon Rules & Sentient Weapons",
          text: "Starting Level: 8. Wealthy patrons offer a king's ransom (plus magic items or titles) for the return of three stolen sentient artifacts: Whelm (+3 dwarven warhammer, LN), Wave (+3 sea-trident, CN), and Blackrazor (+3 soul-drinking greatsword, NE).\n\nEnvironmental Rules: Unless noted otherwise, corridors hold 6 inches of scummy water and mud, reducing walking speed by one-third and imposing disadvantage on Stealth checks. Embrace the classic 'funhouse' tone—reward clever spell use, rope rigs, and lateral bypasses!\n\nMilestone: Advance to level 9 after recovering all three weapons and surviving the exit ambush.",
        },
        {
          id: "tftyp-ch4-s3",
          kind: "handout",
          title: "Handout: Keraptis's Taunting Riddle Note",
          text: "Search no longer for your prized steel—I have claimed Wave, Whelm, and Blackrazor for my gallery beneath the White Plume. Should you dare retrieve them, bring sharp wits rather than blunt courage: some floors refuse all grip, some currents boil bone, and my guardians love a fair riddle. — K.\n\n[Gynosphinx Riddle at Area 2: 'Round she is, yet flat as a board; altar of the lupine lords; jewel on black velvet, pearl in the sea; unchanged but e'erchanging, eternally.' Answer: The Moon.]",
        },
        {
          id: "tftyp-ch4-s4",
          kind: "dm-notes",
          title: "Central Hub & Western Wing — Path to Whelm (Areas 1–10)",
          text: "- Central Hub (Areas 1–6): Area 2 houses a Gynosphinx who lets parties pass if they solve her moon riddle. Area 4 features floating glass globes (one holds the key; breaking wrong ones unleashes monsters or toxic gas). Area 6's one-way turnstile forces parties to pick a branch.\n- Area 7 (Geysers & Chains): Suspended metal disks hang over boiling mud while periodic geysers erupt. On eruption, PCs on disks/chains make a Strength save or plunge into scalding mud: adjacent DC 14 (27 / 5d10 fire), 1 disk away DC 13 (22 / 4d10), 2 disks away DC 12 (16 / 3d10), 3 disks away DC 11 (11 / 2d10).\n- Areas 8–10 (Darkness, Kelpies & Whelm): Magical darkness blinds darkvision; water-dwelling kelpies charm and drag PCs underwater to drown. Beyond lies the vampire Ctenmiir (or Cinder) guarding Whelm inside a sealed dwarven crypt.",
        },
        {
          id: "tftyp-ch4-s5",
          kind: "dm-notes",
          title: "Eastern Wing — Path to Wave (Areas 11–18)",
          text: "- Area 11 (The Spinning Cylinder): A 40-ft. rotating oil-slicked drum corridor (Acrobatics DC 15 to cross without tumbling) lined with firing slits where Burket (a veteran) and Snarla (a werewolf mage) ambush intruders with arrows and spells.\n- Area 12–16 (Flesh Golems & Boiling Lake): A numbered-golem logic puzzle (five flesh golems bearing numbers; asking the right deduction prevents combat) leads toward a vast geothermal cavern filled with a boiling subterranean lake.\n- Area 17–18 (The Boiling Bubble): A transparent hemispherical dome of magical force sits submerged in the boiling lake, housing a monstrous Giant Crab (huge crustacean) guarding Wave. Warning: shattering the dome floods the chamber with boiling water (10d10 fire per round)—parties must enter carefully via the pressure-lock air pocket.",
        },
        {
          id: "tftyp-ch4-s6",
          kind: "dm-notes",
          title: "Northern Wing — Path to Blackrazor & Exit Ambush (Areas 19–27)",
          text: "- Area 19 (Metal-Heating Corridor): A seemingly empty hallway that superheats all metal armor and weapons (as Heat Metal, 2d8 fire/round, Con save DC 14 to hold gear) while invisible stalkers or archers harass the party.\n- Area 22 (The Frictionless Room): Floor, walls, and ceiling are coated in frictionless silver—any momentum slides PCs straight into open pits lined with super-tetanus rusty razor spikes (Dex save DC 15; poisoned/diseased on hit). Ropes anchored outside or flight spells are lifesavers.\n- Area 26–27 (Terraced Aquarium & Blackrazor): A three-tiered open-water aquarium (track 3D elevation: sea lions, giant crayfish, manticores/scorpions separated by force walls) leads to the inverted ziggurat where ogre mage (Oni) Qesnef guards Blackrazor.\n- Exit Ambush: As the party leaves with the three weapons, efreeti/keraptis-thralls (or a simulacrum of Keraptis) demand surrender of the blades. Roleplay Blackrazor eagerly urging its wielder to slaughter every foe to feed its soul-hunger.",
        },
        {
          id: "tftyp-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — White Plume Mountain (Three-Wing Layout)",
          text: [
            "      N         WHITE PLUME MOUNTAIN (3 Wings)          # = Door",
            "      ^                                                 ~ = Boiling/Water",
            "                        +---------------+",
            "                        | 27 Blackrazor | (Qesnef Oni)",
            "                        +-------#-------+",
            "                        | 26 Aquarium   | (3-Tier Water)",
            "                        +-------#-------+",
            "                        | 22 Friction-  | (Razor Pits)",
            "                        |    less Room  |",
            "                        +-------#-------+",
            "                        | 19 Heat Hall  |",
            "  +-------------+       +-------#-------+       +---------------+",
            "  | 10 Whelm    |               |               | 17-18 Wave    |",
            "  | (Vampire)   |               |               | (Giant Crab + |",
            "  +------#------+               |               |  Bubble ~~~)  |",
            "  | 8-9 Kelpies |       +-------#-------+       +-------#-------+",
            "  | (Darkness)  |       | 6 Turnstile   |       | 11 Spinning   |",
            "  +------#------+       | 4 Glass Globes#-------#    Cylinder   |",
            "  | 7 Geysers   #-------# 2 Sphinx      |       +---------------+",
            "  |  & Chains ~ |       +-------#-------+",
            "  +-------------+               | 1 Entry (Mud/Steam)",
            "Legend: West -> Whelm (7-10), North -> Blackrazor (19-27), East -> Wave.",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Dead in Thay (Levels 9-11)
    // =========================================================================
    {
      title: "Dead in Thay",
      order: 5,
      levelRange: "9-11",
      location: "Doomvault, Thay",
      description:
        "After a catastrophic assault on the Bloodgate shunts the heroes beneath the Thaymount, they partner with rebel Red Wizard Syranna to infiltrate Szass Tam's colossal underground laboratory—the Doomvault. Navigating nine glyph-locked sectors and disrupting Black Gates opens the multi-gravity Phylactery Vault, where the party must shatter the phylacteries of Thay's elite liches and survive demilich Kazit Gul.",
      sections: [
        {
          id: "tftyp-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Shattered Bloodgate, Silent Vault",
          text: "Crimson lightning tears across the sky as the Bloodgate explodes in a gale of necrotic ash. When the blinding flash fades, you sprawl across cold black flagstones inside an octagonal stone chamber ringed with pale glowing runes. A hooded woman in crimson robes steps forward, holding up a faceted crystal pendant: 'Quickly—Szass Tam's wardens already know the gate fell.'",
        },
        {
          id: "tftyp-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Gatehouse Hub & Key Mechanics",
          text: "Starting Level: 9. Backed by paladin Isteval and rebel Red Wizard Syranna, the party operates out of the Gatehouse—a magically shielded safehouse where Syranna issues crystal Glyph Keys and communicates via Contact Stones.\n\nCore Mechanics:\n- White Gates: Sealed portals between the Doomvault's 9 sectors; require a properly attuned Glyph Key (gained by exploring zones or looting Red Wizard wardens).\n- Black Gates: Necromantic teleportation anchors powering the Phylactery Vault's wards. Disrupting a critical mass of Black Gates (typically 3–5 for a single-party campaign) weakens the vault's defenses and unlocks the final descent.\n- Alert Level: Leaving witnesses or triggering alarms raises zone alerts, drawing roaming Dread Warriors and Thayan Apprentices.\n\nMilestones: Advance to level 10 after disrupting 2–3 Black Gates across multiple sectors, and to level 11 before entering the Phylactery Vault.",
        },
        {
          id: "tftyp-ch5-s3",
          kind: "handout",
          title: "Handout: Syranna's Gatehouse Briefing",
          text: "Operational Notes from Syranna of the Thayan Resurrection:\n1. Your crystal Glyph Key opens White Gates matching its etched sigils; attune it at zone control runes to expand your clearance.\n2. Every Black Gate you shatter weakens the wards shielding Szass Tam's Phylactery Vault—and disrupts his lich-captains' tether.\n3. Beware Tarul Var: the lich fell during the Bloodgate assault, which means his soul is already reforming inside the Doomvault.\n4. Touch any silver Contact Stone to reach me in the Gatehouse if you need extraction or intelligence.",
        },
        {
          id: "tftyp-ch5-s4",
          kind: "dm-notes",
          title: "Outer Sectors — Prisons, Ooze Grottos & Forest of Slaughter",
          text: "Run the Doomvault as a modular megadungeon: let the party pick sectors based on Syranna's intel rather than clearing every single room.\n- Abyssal Prisons: Caged demons (vrocks, hezrous) bound by necrotic chains; releasing them causes chaos that distracts Thayan guards.\n- Ooze Grottos: Corrosive slimes, black puddings, and acidic sluiceways guarding an early Black Gate (Arcana DC 16 or heavy radiant/force damage to disrupt).\n- Forest of Slaughter & Predator Pools: Artificial subterranean ecosystems where Red Wizards breed owlbears, trolls, and aquatic horrors for Szass Tam's armies. Great opportunities to turn caged monsters against their handlers.",
        },
        {
          id: "tftyp-ch5-s5",
          kind: "dm-notes",
          title: "Inner Sectors — Golem Labs, Temples & Tarul Var",
          text: "- Golem Laboratories & Masters' Domain: Flesh and clay golems patrol alchemical vats supervised by Red Wizard Necromancers and Thayan Warriors. Stealing a Master's Glyph Key unlocks high-security White Gates.\n- Temples of Extraction & Far Realm Cysts: Sinister soul-harvesting chambers and reality-warping cysts inhabited by mind-bending aberrations and star-spawned horrors. High-risk, high-reward magic caches.\n- Roaming Nemesis — Tarul Var: The reforming Thayan lich tracks the party across sectors, possessing Dread Warriors to ambush them during rests. Confronting him before smashing his phylactery only delays him temporarily—use him to keep tension razor-sharp.",
        },
        {
          id: "tftyp-ch5-s6",
          kind: "dm-notes",
          title: "Climax — The Phylactery Vault & Kazit Gul",
          text: "- Entry & Tetrahedral Gravity: Once enough Black Gates are broken, the party teleports into the Phylactery Vault—a bizarre four-sided pyramid pocket dimension where each triangular face has its own localized downward gravity. Moving across edges shifts 'down' (Acrobatics DC 13 to land gracefully).\n- The Objective: Armored display alcoves hold dozens of lich phylacteries (including Tarul Var's). Each phylactery has high AC/HP or requires magical disruption (Arcana DC 16 or radiant/force strikes).\n- Boss Fight — Kazit Gul (Demilich, CR 18) & Tarul Var: The ancient architect of the Doomvault awakens to defend his domain, unleashing Howl (Con save DC 15 or drop to 0 HP) and Life Drain while Tarul Var (if still active) casts counterspells and necrotic blasts. Destroying the vault's phylacteries deals a crippling blow to Szass Tam's rule and triggers a collapsing escape back to Syranna's Gatehouse.",
        },
        {
          id: "tftyp-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — The Doomvault Sector Ring & Phylactery Vault",
          text: [
            "      N          THE DOOMVAULT (9 Sectors)              # = White Gate",
            "      ^                                                 @ = Black Gate",
            "          +-------------+---+-------------+",
            "          | Abyssal     # @ # Ooze        |",
            "          | Prisons     |   | Grottos     |",
            "  +-------#-------------+---+-------------#-------+",
            "  | Far Realm   # +-------------------+ # Forest  |",
            "  | Cysts       | |  GATEHOUSE HUB    | | of      |",
            "  +-------#-----+ |  (Syranna Safe    | +----#----+",
            "  | Golem       # |   Zone & Portal)  # | Predator|",
            "  | Labs    @   | +---------*---------+ | Pools @ |",
            "  +-------#-----+           |           +----#----+",
            "          | Masters'    #   v   # Temples of      |",
            "          | Domain  @   | [VAULT] Extraction  @   |",
            "          +-------------+-+---+-+-----------------+",
            "                          | * |  PHYLACTERY VAULT",
            "                          +---+  (Kazit Gul + Tarul Var)",
            "Legend: Attune Glyph Keys at White Gates (#); break Black Gates (@)",
            "to unlock the central Phylactery Vault (*).",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — Against the Giants (Levels 11-13)
    // =========================================================================
    {
      title: "Against the Giants",
      order: 6,
      levelRange: "11-13",
      location: "Giant Strongholds",
      description:
        "Coordinated giant raids are devastating the borderlands, forcing local rulers to dispatch the heroes on a three-stage strike deep into enemy territory. From Chief Nosnra's timber hill-giant steading to Jarl Grugnur's glacial frost-giant rift and King Snurre's volcanic fire-giant hall, the party unravels a sinister drow conspiracy pulling the giants' strings from the Underdark.",
      sections: [
        {
          id: "tftyp-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Smoke Over the Borderlands",
          text: "From the crest of the pine ridge, you look down upon a monstrous timber palisade built from whole stripped fir trunks. Heavy iron-bound gates stand thirty feet tall, and thick greasy smoke pours from a central lodge where raucous, booming laughter shakes the evening air. Beyond the courtyard, chained dire wolves snarl at the scent of approaching strangers.",
        },
        {
          id: "tftyp-ch6-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Three-Part Arc & Milestones",
          text: "Starting Level: 11. This chapter combines three iconic giant-slaying strongholds into one escalating military campaign:\n1. Steading of the Hill Giant Chief (Chief Nosnra) — Level 11.\n2. Glacial Rift of the Frost Giant Jarl (Jarl Grugnur) — Level 12.\n3. Hall of the Fire Giant King (King Snurre Iron Belly) — Level 13.\n\nTactical Theme: Giants hit like siege engines in open brawls. Reward reconnaissance, disguises, nighttime infiltration, freeing enslaved prisoners to spark revolts, and isolating giant leaders before the whole stronghold rallies.\n\nMilestones: Advance to level 12 after conquering the Steading and discovering the Glacial Rift map, and to level 13 upon clearing the Glacial Rift.",
        },
        {
          id: "tftyp-ch6-s3",
          kind: "handout",
          title: "Handout: Royal Dispatch & Intercepted War-Runes",
          text: "By Order of the Border Council:\n- Intelligence confirms hill, frost, and fire giants are striking in coordinated waves—an alliance unheard of in living memory.\n- Mission: Infiltrate Chief Nosnra's hill-giant steading, break the warband's command, and seize any correspondence or maps revealing who united the tribes.\n- Recovered Clue (Giant-Script): 'Send half the iron plunder north to the Jarl's Rift. The dark-skinned envoys from below promise new blades before the snow melts.'",
        },
        {
          id: "tftyp-ch6-s4",
          kind: "dm-notes",
          title: "Part 1 — Steading of the Hill Giant Chief (Nosnra)",
          text: "- Upper Level (Areas 1–20): A sprawling log fortress swarming with hill giants, ogres, orc servants, and dire wolves. The Great Hall (Area 7) hosts a drunken feast where Chief Nosnra, his wife, and a visiting cloud/stone giant envoy carouse—charging straight in triggers a lethal 15+ giant melee; poisoning the ale casks or striking from the rafters turns the tide.\n- Dungeon Sublevel (Areas 1–16 below): Holds abused human/dwarven captives, torturers, a carrion crawler pit, and a hidden shrine.\n- Key Clues: Chief Nosnra's locked chest (Thieves' Tools DC 18) holds an iron chain-map showing the location of the Glacial Rift and obsidian drow tokens pointing toward an unseen sponsor.",
        },
        {
          id: "tftyp-ch6-s5",
          kind: "dm-notes",
          title: "Part 2 — Glacial Rift of the Frost Giant Jarl (Grugnur)",
          text: "- Upper Ice Canyon (Areas 1–12): A sheer, wind-whipped glacial crevasse spanned by treacherous ice bridges (Acrobatics DC 14 or slip into 60-ft. chasms). Frost giant sentries hurl boulders from upper ledges while winter wolves and yetis prowl the snow-drifts.\n- Lower Caverns (Areas 13–24): Ice-walled barracks, a remorhaz lair, and a captured white dragon kept as a brutal guard beast. Jarl Grugnur commands his huscarls from a frosted throne hall draped in mammoth pelts.\n- Tactics & Clues: Fire spells excel here, though loud explosions can trigger ice avalanches (Dex save DC 15, 6d6 bludgeoning). Searching Grugnur's war-chest uncovers obsidian-sealed orders from King Snurre Iron Belly and a teleportation-circle/mountain pass route to the volcanic Hall of the Fire Giant King.",
        },
        {
          id: "tftyp-ch6-s6",
          kind: "dm-notes",
          title: "Part 3 — Hall of the Fire Giant King (Snurre) & Drow Plot",
          text: "- Level 1 (Entrance & Great Hall): Carved into an active volcano, guarded by hell hounds, iron-armored fire giants, and a chimera. King Snurre Iron Belly sits upon an iron throne beside his queen Frupy and loyal war-captains, wielding a flaming greatsword.\n- Level 2 & 3 (Forges, Lava Halls & Drow Sanctum): Magma channels, enslaved dwarven smiths (who gladly sabotage the forges if freed), salamanders, and mind flayer/troll mercenaries guard the deepest vaults.\n- The Drow Conspiracy: In the lowest temple (dedicated to Lolth and the Elder Elemental Eye), drow priestess Eclavdra and her dark-elf retinue (drow mages and elite warriors) direct the entire giant alliance. Defeating Eclavdra and Snurre shatters the borderland threat and reveals a dark stair descending straight into the Underdark.",
        },
        {
          id: "tftyp-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Giant Strongholds Campaign Progression",
          text: [
            "      N        AGAINST THE GIANTS (3 Strongholds)       # = Gate/Door",
            "      ^                                                 = = Stairs Down",
            "  +---------------------+    +-----------------------+",
            "  | 1. HILL STEADING    |    | 2. GLACIAL RIFT       |",
            "  | [Palisade Gate #]   |    | [Ice Bridges / Ledges]|",
            "  | [Great Hall: Nosnra]|--->| [Remorhaz & Yeti Den] |",
            "  | [Sublevel Prisons =]|    | [Jarl Grugnur Throne] |",
            "  +---------------------+    +-----------+-----------+",
            "                                         | (Volcanic Pass)",
            "                                         v",
            "  +--------------------------------------+--------------+",
            "  | 3. HALL OF THE FIRE GIANT KING (Volcanic Fortress)  |",
            "  | +-------------------+     +-----------------------+ |",
            "  | | Lvl 1: Great Hall #-----# Lvl 2: Lava Forges &  | |",
            "  | | (King Snurre +    |     |  Dwarven Captives     | |",
            "  | |  Hell Hounds)     |     +-----------=-----------+ |",
            "  | +-------------------+                 |             |",
            "  |                           +-----------=-----------+ |",
            "  |                           | Lvl 3: Drow Sanctum   | |",
            "  |                           | (Eclavdra -> Underdark| |",
            "  |                           +-----------------------+ |",
            "  +-----------------------------------------------------+",
            "Legend: Nosnra -> Grugnur -> Snurre -> Eclavdra's Drow Conspiracy.",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — Tomb of Horrors (Levels 13+)
    // =========================================================================
    {
      title: "Tomb of Horrors",
      order: 7,
      levelRange: "13+",
      location: "Tomb of Horrors",
      description:
        "Built by the sadistic archlich Acererak to harvest the souls of greedy heroes, the Tomb of Horrors is the ultimate test of player caution, lateral deduction, and nerve. Behind false collapsing entrances, a soul-erasing devil's mouth, trick portals, and a decoy lich throne waits Acererak's true mithral crypt—where a single jeweled skull can annihilate an unprepared high-level party.",
      sections: [
        {
          id: "tftyp-ch7-s1",
          kind: "read-aloud",
          title: "Scene: The Skull-Shaped Hill",
          text: "A desolate mound of bleached sand and black scrub rises from a stagnant bog, its eroded cliff face forming the unmistakable outline of a grinning human skull. Dark cavities yawn like hollow eye sockets beneath the brow, while an unnatural stillness smothers even the croaking of marsh frogs. Every step toward the hillside feels watched.",
        },
        {
          id: "tftyp-ch7-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Expectations & Survival Rules",
          text: "Starting Level: 13+ (designed as a deadly high-level climax or tournament one-shot). Set expectations openly with players before starting: the Tomb of Horrors is an intentionally cruel puzzle-and-trap gauntlet where rushing forward or touching shiny objects kills characters outright.\n\nDM Pacing Tips:\n- Reward 10-foot poles, summoned scouts, careful inspection, and paranoid probing—never punish players for being methodical.\n- Keep the iconic poetic inscription (Handout) visible so players can cross-reference clues against each chamber.\n- Allow clever spellcasters to bypass physical traps using high-level magic, while respecting the tomb's anti-teleportation and lead-lined divination wards.",
        },
        {
          id: "tftyp-ch7-s3",
          kind: "handout",
          title: "Handout: Acererak's Poetic Warning",
          text: "Carved in inlaid stone along the Grand Entry Corridor (paraphrased riddle-guide):\n'Go back, bold fools, ere stone and shadow claim your breath.\nSeek not the gilded arch where mist strips flesh from gear,\nNor reach into the grinning green devourer's throat.\nShun the false king's iron crown and scepter's double edge;\nTwo keys of different hue unlock the silent vault below,\nWhere gems sleep cold beside the dust that drinks the soul.'",
        },
        {
          id: "tftyp-ch7-s4",
          kind: "dm-notes",
          title: "The Hill & Hall of Tricks (Areas 1–10)",
          text: "- False Entrances (Areas 1 & 2): Two obvious, finely worked tunnels in the cliff face are lethal decoys. Triggering their stone doors collapses the ceiling (Dex save DC 15, 10d10 bludgeoning) or seals intruders inside with poison darts.\n- True Entrance (Area 3): Buried under sand and rubble higher up the slope—requires probing or digging to uncover. Inside, the grand mosaic corridor hides five covered 10-ft. spiked pit traps (Perception DC 15 to spot; Dex save DC 15; poisoned spikes).\n- Area 5 (Arch of Mist): A glowing mist-filled archway. Walking blindly through teleports PCs either back outside completely stripped of gear or into a trapped cell unless the stones around the arch are pressed in the right color sequence.\n- Area 6 (Face of the Great Green Devil): A massive carved devil face with a pitch-black open mouth concealing a Sphere of Annihilation (Arcana DC 20 to identify). Anything pushed inside is instantly and permanently erased—no save.\n- Area 8 (Gargoyle Lair): A four-armed gargoyle (enhanced HP/attacks) ambushes careless explorers searching the secret-door maze.",
        },
        {
          id: "tftyp-ch7-s5",
          kind: "dm-notes",
          title: "The Chapel, False Crypt & Shifting Vaults (Areas 11–30)",
          text: "- Areas 11–18 (Secret Doors, Siren & Chapel of Evil): Secret doors require careful inspection (Investigation DC 15–18) and often hide downward chutes or gas traps. The Chapel of Evil (Area 14) features pews hiding treasure, an electrified altar (lightning damage on touch), and a glowing archway leading deeper.\n- Area 23–25 (False Crypt & Throne Puzzle): A grand pillared hall holds an obsidian throne and a jewelled crown and scepter. Touching the wrong end of the scepter to the crown triggers instant disintegration; matching the right end opens the hidden exit. The 'False Lich' chamber (Area 18/25) stages a dramatic fight against an animated corpse-decoy—victorious parties who celebrate too soon miss the true vault entirely.\n- Areas 26–30 (Adamantine Doors & Hall of Spheres): Crushing wall corridors, a mist-filled gallery of colored spheres (only specific spheres hide secret levers; others trigger traps), and a massive adamantine vault door opened only by inserting the correct keys/swords.",
        },
        {
          id: "tftyp-ch7-s6",
          kind: "dm-notes",
          title: "Climax — Acererak's True Crypt (Areas 31–33)",
          text: "- Area 31–32 (Mithral Doors & Keyholes): Reaching the true crypt requires spotting a submerged/hidden keyhole and inserting the golden and silver keys recovered earlier (forcing the doors triggers a lethal poison-gas flood, Con save DC 18).\n- Area 33 (Crypt of Acererak the Demilich): Inside the modest, dust-choked burial vault lies an astonishing hoard of gems, magic items, and a single jeweled skull resting on a bier.\n- Boss Tactics — Acererak (Demilich, CR 18): If the treasure or skull is disturbed, Acererak rises into the air. He opens with Howl (30-ft. radius, Con save DC 15 or drop to 0 HP; 3d6 psychic on success), follows with Life Drain (regaining HP equal to necrotic damage dealt), and uses Legendary Actions (Cloud of Dust, Energy Drain, Vile Curse) to dismantle spellcasters. He is immune to nonmagical weapons and resistant to many damage types—radiant damage, force spells, and holy weapons are crucial. Shattering the skull ends the Tomb of Horrors and cements the party's legend.",
        },
        {
          id: "tftyp-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — Tomb of Horrors (Key Chambers Overview)",
          text: [
            "      N           TOMB OF HORRORS (Overview)            # = Secret/Door",
            "      ^                                                 * = Sphere/Trap",
            "  +--------------+     +---------------+     +----------+",
            "  | 33 ACERERAK  #=====# 31-32 Mithral |     | 25 False |",
            "  | DEMILICH     |     | Vault Doors   |     | Crypt &  |",
            "  | (True Crypt) |     +-------#-------+     | Throne   |",
            "  +--------------+             |             +-----#----+",
            "                       +-------#-------+           |",
            "                       | 26-30 Hall of #-----------+",
            "                       | Spheres & Gas |",
            "                       +-------#-------+",
            "                               |",
            "  +--------------+     +-------#-------+     +----------+",
            "  | 6 Green Devil|     | 14 Chapel of  |     | 8 Gargoyle",
            "  | Mouth (*)    #-----# Evil & Arch   #-----# Lair     |",
            "  +--------------+     +-------#-------+     +----------+",
            "                               |",
            "  [1 False]   [2 False]   +----#----+ (5 Arch of Mist)",
            "  (Collapse)  (Darts)     | 3 True  |",
            "  ========================+ Entry   +====================",
            "             Skull-Shaped Hill (Surface Approach)",
            "Legend: 1-2 False Entries, 3 True Corridor (Pits), 5 Mist Arch, 6 Devil",
            "Mouth (*), 14 Chapel, 25 False Crypt, 33 Acererak's True Crypt.",
          ].join("\n"),
        },
      ],
    },
  ];
}
