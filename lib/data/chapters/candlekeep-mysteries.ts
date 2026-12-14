import type { TemplateChapter } from "../../types";

/**
 * Full 17-chapter DM guide structure for Candlekeep Mysteries (CM).
 * Preserves exact canonical order (1-17), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function candlekeepChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — The Joy of Extradimensional Spaces (Level 1)
    // =========================================================================
    {
      title: "The Joy of Extradimensional Spaces",
      order: 1,
      levelRange: "1",
      location: "Candlekeep",
      description:
        "Investigating the disappearance of sage Matreous leads the party to an annotated treatise by Mordenkainen that opens a portal into archmage Fistandia's permanent extradimensional mansion. When Matreous accidentally collapses the exit behind him, the heroes must explore the construct-staffed estate, survive animated hazards, and gather seven gilded letter-books spelling 'LIBERTY' to escape.",
      sections: [
        {
          id: "cm-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Fistandia's Quiet Study",
          text: "Tall leaded windows filter late-afternoon coastal light across a private study chamber in Candlekeep's inner ward. A heavy, gold-tooled volume lies spread open on a walnut lectern, its margins crowded with crabbed, violet-ink annotations. Half-drunk tea cools beside an abandoned satchel, and the faint scent of ozone and cinnamon hangs over the empty carpet.",
        },
        {
          id: "cm-ch1-s2",
          kind: "dm-notes",
          title: "Book Hook, NPCs & Escape Puzzle Overview",
          text: "Starting Level: 1. Hook: Avowed scholars ask the party to check on Matreous, a human sage who requested The Joy of Extradimensional Spaces to research an agricultural crisis and never returned from his private reading room.\n\nEntering the Mansion: Inspecting the margin notes (Investigation or Arcana DC 10) reveals Fistandia's entry command word: 'SCEPTER'. Speaking it while holding or reading the open book conjures a shimmering doorway into Fistandia's permanent Mordenkainen's Magnificent Mansion.\n\nThe Trap: Matreous is inside the foyer (Area M1) and excitedly steps back through the portal to fetch his field notes—accidentally breaking the link from Candlekeep's side (an imp in the foyer may also spook him). The doorway vanishes, stranding the party until they assemble the seven-letter exit command word hidden across the mansion: L-I-B-E-R-T-Y.\n\nKey NPCs: Matreous (absent-minded sage; waits outside once he escapes or can be rescued if imp-ambushed), Cumin & Coriander (friendly homunculi chefs in the kitchen who serve soup, remember Fistandia and her partner Freyot fondly, and hint that the archmage hid her exit password on gilded book spines).",
        },
        {
          id: "cm-ch1-s3",
          kind: "handout",
          title: "Handout: Margin Notes in Fistandia's Treatise",
          text: "Scrawled in fading violet ink across the title page:\n'Mordenkainen's formulas are elegant, yet needlessly impermanent. With a fixed anchor in this study, the sanctuary endures indefinitely. Speak the symbol of royal authority — SCEPTER — to cross the threshold. Should the archway close behind a guest, fear not: seven volumes bear my gilded sigils across the estate. Arrange their spines to claim your freedom.'",
        },
        {
          id: "cm-ch1-s4",
          kind: "dm-notes",
          title: "Ground Floor — Foyer, Dining, Kitchen & Library (M1–M8)",
          text: "- Area M1 (Foyer): Grand checkered hall with a curving staircase. A tiny quasit or imp left over from Fistandia's old experiments lurks invisibly near the chandelier and tries to steal shiny trinkets.\n- Area M2 (Exercise Room): Contains animated training gear; two animated brooms of animated attack spring to life if disturbed (AC 15, 17 HP—dangerous for level 1 PCs; telegraph them twitching).\n- Area M3 (Study / Patio): Overlooks an endless starry void. A swarm of animated books flutters around the shelves; one gilded volume bears a puzzle letter.\n- Area M4 (Dining Room & Mimic): Long mahogany banquet table. One ornate chair is a juvenile mimic (rebalance to ~25–35 HP for level 1) that latches onto anyone who sits.\n- Area M5 (Kitchen): Cumin and Coriander (two cheerful homunculi) simmer vegetable broth. Treating them kindly earns a safe short rest, hot soup, and clues pointing toward the library, laboratory, and observatory.\n- Area M6–M8 (Library, Trophy Room & Pantry): The chained library holds arcane treatises and a gilded letter-book. The Trophy Room features mounted monster heads and a secret panic niche behind an illusory fireplace (Investigation DC 13) hiding Fistandia's spare spellbook and a letter-book.",
        },
        {
          id: "cm-ch1-s5",
          kind: "dm-notes",
          title: "Upper Floor — Laboratory, Observatory & Escape (M9–M14)",
          text: "- Area M9–M10 (Alchemical Laboratory & Preserved Menagerie): Glass specimen jars line the walls. Two animated crawling claws and a preserved feline skeleton (treat as a friendly or skittish skeletal cat) roam the benches. Check glassware carefully (Investigation DC 12) for a potion of healing and a gilded letter-book.\n- Area M11 (Summoning Room): Chalk pentagrams score the floor. Stepping inside the circle without erasing a ward (Arcana DC 12) awakens a hostile quasit or animated armor guardian.\n- Area M12 (Planetarium / Observatory): A brass orrery spins beneath a domed illusion of the night sky. Aligning the constellations or searching the astronomer's desk yields the final gilded letter-book.\n- Area M13–M14 (Master Bedrooms): Fistandia and Freyot's quarters contain enchanted wardrobes (animated flying sword if rifled carelessly) and personal journals explaining the mages vanished on a planar expedition decades ago.\n- Escape & Rewards: Speaking 'LIBERTY' in the foyer reopens the portal to Candlekeep. Advance the party to level 2. Rewards: 50 gp stipend from the Avowed, Fistandia's spare spellbook (1st-level wizard spells), and a potion of healing.",
        },
        {
          id: "cm-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Fistandia's Extradimensional Mansion",
          text: [
            "       N        FISTANDIA'S MANSION (Ground & Upper)      # = Door",
            "       ^                                                  = = Stairs",
            "  GROUND FLOOR                    UPPER FLOOR             * = Portal",
            "  +-------+-------+-------+       +-------+-------+-------+",
            "  | M6    # M7    | M8    |       | M9    # M10   | M12   |",
            "  |Library|Trophy |Pantry |       |Alchem |Menag. |Planet-|",
            "  |       |(Secr.)#       |       | Lab   |       |arium  |",
            "  +---#---+---#---+-------+       +---#---+---#---+---#---+",
            "  | M3    # M1 *  # M4    |       | M11   # Upper # M13-14|",
            "  |Study/ | Foyer |Dining |       |Summon | Hall  |Master |",
            "  |Patio  |  ===  |(Mimic)|       | Room  |  ===  |Suites |",
            "  +-------+---#---+---#---+       +-------+-------+-------+",
            "          | M2    | M5    |",
            "          |Exerc. #Kitchen|  Legend: M1 = Entry/Exit ('LIBERTY')",
            "          +-------+-------+  M5 = Cumin & Coriander  M7 = Secret Fire",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Mazfroth's Mighty Digressions (Level 2)
    // =========================================================================
    {
      title: "Mazfroth's Mighty Digressions",
      order: 2,
      levelRange: "2",
      location: "Candlekeep",
      description:
        "A freshly donated essay collection suddenly unravels into a hostile gingwatzim inside Candlekeep's stacks. Tracing the counterfeit volumes leads the party north along the Coast Way to Baldur's Gate, where a desperate pack of jackalweres running Amberdune Books is peddling shapeshifted books to raise funds to cure or revive their dying lamia matriarch.",
      sections: [
        {
          id: "cm-ch2-s1",
          kind: "read-aloud",
          title: "Scene: The Book That Bites Back",
          text: "The leather binding of Mazfroth's Mighty Digressions shudders under your fingertips. Its gilded title melts into oily mist, pages rippling like pale wings before snapping outward into a translucent, luminous sphere of swirling ectoplasm that hisses across the reading table.",
        },
        {
          id: "cm-ch2-s2",
          kind: "dm-notes",
          title: "Book Hook, Investigation & Road to Baldur's Gate",
          text: "Starting Level: 2. Hook: While consulting Mazfroth's Mighty Digressions in Candlekeep, the book transforms into a gingwatzim (CR 2 aberration/construct-like spirit—use flying vaporous orb tactics with life-draining touch and blinding flash). Defeating it leaves behind nothing but a scrap of a receipt stamped 'Amberdune Books — Wide Market, Baldur's Gate.'\n\nCandlekeep Clues: Avowed registrar confirms two other recent entrance-gift donations came from the same merchant stall (Investigation DC 12 uncovers a second dormant gingwatzim before it wakes, preventing a library panic).\n\nRoad to Baldur's Gate (5 days north): Feature one lively Coast Way encounter—Mushika, a smooth-talking traveling wererat peddler hawking 'genuine' secondhand grimoires from a mule cart. Insight DC 13 spots Mushika's nervous glances at his crates; he unknowingly bought a forged tome from Amberdune Books and can point the party directly to the stall in the Wide.",
        },
        {
          id: "cm-ch2-s3",
          kind: "handout",
          title: "Handout: Stamped Bookseller's Slip",
          text: "AMBERDUNE BOOKS — Stall 14, The Wide, Baldur's Gate\n'Rare Treatises, Esoteric Histories & Entrance Gifts for Discerning Scholars!'\nHandwritten margin note in red charcoal:\n'Batch #3 delivered to Coast Way buyers. Remind Korvala: do NOT let the buyers read past Chapter Four until the coin is weighed. — Y.'",
        },
        {
          id: "cm-ch2-s4",
          kind: "dm-notes",
          title: "Baldur's Gate — The Wide & Amberdune Books",
          text: "- The Wide (Upper City Market): Amberdune Books is a brightly draped awning stall tended by two polite, sun-browned merchants (actually jackalweres in human guise: Yalerion and Korvala). Passive Insight 14 or Investigation DC 12 notices the books on display are suspiciously warm and weigh almost nothing.\n- Surveillance or Questioning: Confronting the stall openly causes Yalerion to stall for time while signaling a runner back to their safehouse in the Outer City (Amberdune Hideout). Following the runner requires Stealth DC 13.\n- Moral Dilemma: The jackalweres are not wanton killers—they are terrified refugees whose matriarch, a lamia named Nidalia, is dying of a wasting curse (or recently slain/petrified depending on tone) and requires expensive diamond dust and restorative magic. They summoned gingwatzims bound into book form to scam wealthy scholars for gold.",
        },
        {
          id: "cm-ch2-s5",
          kind: "dm-notes",
          title: "Amberdune Hideout — Confrontation, Negotiation & Rewards",
          text: "- The Hideout (Outer City Ruined Granary): Three rooms—an outer loading bay with 2 jackalwere lookouts (note: nonmagical bludgeoning/piercing/slashing immunity! Ensure the party has silvered weapons, spells, or torches, or allow diplomacy), a summoning cellar where gingwatzims are shaped, and an upper loft where Korvala tends the weakened lamia Nidalia.\n- Boss Tactics: If combat breaks out, Korvala uses Sleep Gaze on spellcasters while a summoned gingwatzim flanks from the rafters. Nidalia is too frail to fight at full strength (half HP, no high-level spells) and begs the party to spare her pack.\n- Resolution & Rewards: Persuasion DC 14 lets the party broker a truce—the jackalweres recall the counterfeit books and pledge honest trade in exchange for healing Nidalia or turning over the real stolen manuscripts. Advance to level 3. Rewards: 150 gp from Candlekeep, a silvered dagger, and a genuine rare copy of Mazfroth's essays (worth 100 gp).",
        },
        {
          id: "cm-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Amberdune Books & Outer City Hideout",
          text: [
            "       N        AMBERDUNE HIDEOUT (Outer City)           # = Door",
            "       ^                                                 = = Stairs",
            "  +------------+    +--------------------+               ~ = Alley",
            "  | Stall #14  |    | 2. Summoning Cellar|   (Below)",
            "  | (The Wide) |    |  [Chalk Circle]    |===+",
            "  | Display    |    |  2 Gingwatzims     |   |",
            "  +------------+    +---------#----------+   |",
            "        |                     |              |",
            "   (Follow Runner)  +---------+----------+---+--------+",
            "        v           | 1. Loading Bay     # 3. Loft    |",
            "  ~~~~~~~~~~~~~~~~~~# (Crates & Wagons)  | (Korvala & |",
            "  Outer City Alley  | 2 Jackalweres      |  Nidalia)  |",
            "  ~~~~~~~~~~~~~~~~~~+--------------------+------------+",
            "  Legend: Stall #14 = Market front   1 = Guarded bay",
            "          2 = Gingwatzim ritual pit  3 = Dying lamia's loft",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Book of the Raven (Levels 2-3)
    // =========================================================================
    {
      title: "Book of the Raven",
      order: 3,
      levelRange: "2-3",
      location: "Shadowfell",
      description:
        "A bold raven drops a Vistani travelogue containing a charcoal map to Chalet Brantifax, a decaying hilltop manor in the Cloakwood. Exploring the estate introduces the Scarlet Sash—a secretive kindness of good-aligned wereravens safeguarding cursed relics—and opens a grave-bound Shadow Crossing into the Shadowfell to confront an undead baron's mausoleum.",
      sections: [
        {
          id: "cm-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Wings at the Reading Table",
          text: "A glossy black raven hops boldly onto the stone parapet outside Candlekeep's cloister, drops a weather-stained folio tied with red twine, and tilts its head as if waiting for your answer. Tucked between the pages lies a charcoal sketch of a crooked manor crowned by dead pines, with a single word scratched beneath: 'Beware.'",
        },
        {
          id: "cm-ch3-s2",
          kind: "dm-notes",
          title: "Book Hook, Travel & The Scarlet Sash",
          text: "Starting Level: 2–3. Hook: The raven-delivered Book of the Raven recounts Vistani lore on raven spirits and contains a map leading east into the foothills toward Chalet Brantifax (an abandoned noble lodge).\n\nFaction — The Scarlet Sash: A clandestine circle of lawful good wereravens (led by Vinique and her kin) uses the crumbling manor as a vault to hide evil artifacts away from mortal hands. They watch the party from the eaves in raven form before revealing themselves.\n\nSocial Pillar: Treat the Scarlet Sash as wary guardians rather than villains. Demonstrating respect for the dead or promising not to loot cursed items (Persuasion DC 13) wins their trust; they then reveal that two reckless treasure hunters (Terence Wallaby and Uris Stonebeck) recently slipped through the estate's Shadow Crossing and never returned.",
        },
        {
          id: "cm-ch3-s3",
          kind: "handout",
          title: "Handout: Folded Map & Vistani Proverb",
          text: "Written across the back of the charcoal manor sketch:\n'When the fog drinks the hilltop and the iron gate creaks without wind, count seven tombstones from the weeping yew. Speak no boast over the nameless grave, lest the dark mirror swallow your footsteps whole. The red-sashed birds keep what mortals must not touch.'",
        },
        {
          id: "cm-ch3-s4",
          kind: "dm-notes",
          title: "Chalet Brantifax — Manor Grounds & Haunted Rooms (C1–C12)",
          text: "- Grounds & Yard: Overgrown rose hedges, a weathered stable, and a small family cemetery where the seventh grave bears a hollow stone lid leading to the Shadow Crossing (Arcana or Religion DC 13 detects planar bleed).\n- First Floor (Parlor, Dining Hall & Kitchen): Cobwebbed portraits of the late Brantifax family. A friendly ghost or spectral echo of young Helutha Brantifax can be calmed (Insight DC 12) to point out a hidden wall safe containing a silvered rapier and family signet.\n- Second & Third Floors (Bedrooms & Attic): The Scarlet Sash roosts in the attic rafters, guarding a locked iron coffer of minor cursed curios. A pair of animated gargoyles perches on the parapet and attacks only if intruders break into the attic vault by force.\n- Cellar: Damp wine racks hiding a secret tunnel that exits near the graveyard—useful for flanking or retreating.",
        },
        {
          id: "cm-ch3-s5",
          kind: "dm-notes",
          title: "Shadowfell Crossing — Harn Mausoleum & Climax",
          text: "- Crossing Over: Stepping into the foggy grave at twilight shifts the party into a desaturated Shadowfell reflection of the hilltop, where a ruined stone mausoleum (Harn Mausoleum) rises from black mud.\n- Encounters: Two ghouls and a skeletal warhorse patrol the ash-strewn courtyard, while a wight (Baron Sylvar) or shadow-bound guardian defends the inner crypt alongside a trapped gargoyle. The remains of treasure hunter Terence Wallaby clutch a journal warning about the baron's cursed saddle.\n- Boss Tactics: Keep the crypt dim and claustrophobic; the wight focuses on draining strength/life from frontline fighters while ghouls flank from alcoves. Destroying the wight and sealing its sarcophagus stabilizes the crossing.\n- Rewards: The Scarlet Sash gifts the party a brooch of shielding (or cloak of protection), 200 gp in salvaged coinage, and safe passage back to the Material Plane. Advance to level 4.",
        },
        {
          id: "cm-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Chalet Brantifax & Shadowfell Mausoleum",
          text: [
            "       N      CHALET BRANTIFAX & SHADOW CROSSING         # = Door",
            "       ^                                                 = = Stairs",
            "  MATERIAL PLANE (Chalet)            SHADOWFELL          * = Crossing",
            "  +---------+---------+              +---------------+",
            "  | Dining  # Parlor  |              | Harn          |",
            "  | Hall    | (Ghost) |=== [Attic:   | Mausoleum     |",
            "  +----#----+----#----+     Scarlet  | (Wight Boss)  |",
            "  | Kitchen | Entry   |     Sash]    +-------#-------+",
            "  +---------+----#----+                      |",
            "                 |                   +-------+-------+",
            "  +--------------+--------+          | Ash Courtyard |",
            "  | Overgrown Yard        |          | (Ghouls &     |",
            "  | [Yew Tree]   [Grave *]|--Portal->|  Skel. Horse) |",
            "  +-----------------------+          +---------------+",
            "  Legend: * = Seventh grave Shadow Crossing   # = Iron gate/door",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — A Deep and Creeping Darkness (Level 4)
    // =========================================================================
    {
      title: "A Deep and Creeping Darkness",
      order: 4,
      levelRange: "4",
      location: "Mines of Dhol Kuldhir",
      description:
        "A mining chronicle in Candlekeep recounts the sudden abandonment of Vermeillon, a mountain platinum-mining town struck by a fatal cave-in and eerie disappearances. Investigating the fog-choked ghost town and its subterranean shafts pits the party against a nest of fear-forged meenlocks warping the miners' terror into psychic nightmares.",
      sections: [
        {
          id: "cm-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Fog Over Vermeillon",
          text: "Cold mountain mist clings to the crooked timber eaves of Vermeillon, muffling every bootstep on the muddy lane. Shutters hang unlatched, laundry rots on sagging lines, and from the black timbered mouth of the platinum mine above town drifts a faint, rhythmic scratching—like fingernails dragging across wet slate.",
        },
        {
          id: "cm-ch4-s2",
          kind: "dm-notes",
          title: "Book Hook, Maerin Witnesses & Psychological Horror",
          text: "Starting Level: 4. Hook: A dwarven/merchant mining consortium hires the party after finding A Deep and Creeping Darkness in Candlekeep, offering 400 gp to survey Vermeillon's abandoned platinum shafts and determine why the town emptied overnight.\n\nTown of Maerin (Stopover): Before climbing the mountain pass, the party meets two Vermeillon survivors in Maerin:\n- Lukas Grosvenor (elderly innkeeper): Survived the original cave-in; insists 'the dark itself started whispering' three nights afterward.\n- Astra Vorn (half-elf florist): Fled as a child; remembers neighbors staring blankly at shadows before vanishing into the mine.\n\nHorror Atmosphere: As the party enters Vermeillon, apply creeping dread—shadows stretch toward torches, distant pickaxes echo, and PCs hear whispered doubts. Avoid revealing the meenlocks openly until the mine.",
        },
        {
          id: "cm-ch4-s3",
          kind: "handout",
          title: "Handout: Mayor's Final Ledger Entry",
          text: "Found pinned beneath an overturned inkwell in Vermeillon's Mayor's House:\n'Day 11 since the collapse. Twelve miners still unaccounted for, yet their lanterns burn inside Shaft 3. Old Bram swore he saw his brother crouching in the soot—too small, too bent, with eyes like wet coals. We barred the doors, but the whispering comes up through the floorboards. If anyone finds this: seal the adit with powder and do not look into the dark.'",
        },
        {
          id: "cm-ch4-s4",
          kind: "dm-notes",
          title: "Ghost Town of Vermeillon & Outer Mine Shafts (M1–M5)",
          text: "- Vermeillon Streets: Desolate cottages, rusted ore carts, and the Mayor's House (Investigation DC 12 finds the mayor's ledger and a map of the platinum veins showing a blasting-powder locker in Shaft 2).\n- Area M1 (Mine Entrance & Timbered Adit): Rotted support beams; Perception DC 13 spots clawed tracks mixed with dragged bootprints leading inward.\n- Area M2 (Flooded Gallery & Ore Carts): Knee-deep freezing water (difficult terrain). Two meenlocks ambush from shadow-teleport alcoves, using Fear Aura (Wis save DC 11) and paralyzing claws (Con save DC 11).\n- Area M3 (Blasting-Powder Locker): Contains 4 intact kegs of dry mining powder and fuses—crucial tactical leverage for collapsing the inner nest if the party thinks creatively.",
        },
        {
          id: "cm-ch4-s5",
          kind: "dm-notes",
          title: "The Meenlock Nest, Psychic Torment & Climax (M6–M8)",
          text: "- Area M6 (The Whispering Cavern): Moss-slick chamber where a surviving lost prospector (or hallucination-stricken explorer) is being psychically tormented by 3 meenlocks in a dark ritual to transform him into another meenlock.\n- Area M7 (Collapse Chamber — Climax): The heart of the nest—a 40-ft. vaulted platinum vein choked with black moss and 4 meenlocks (including an alpha/elder meenlock with +15 HP). Tactics: Meenlocks use Shadow Teleport between dim alcoves, focusing on isolated PCs and trying to extinguish torches/lanterns.\n- Bright Light Counterplay: Keeping strong light sources (Daylight, torches, Moonbeam) shuts down Shadow Teleport and turns the tide. Rigging the powder kegs collapses the nest cleanly.\n- Rewards: 400 gp consortium bounty, 150 gp in raw platinum nuggets, and a driftglobe found on a fallen foreman. Advance to level 5.",
        },
        {
          id: "cm-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Vermeillon Platinum Mine",
          text: [
            "       N          VERMEILLON PLATINUM MINE               # = Timber Door",
            "       ^                                                 ~ = Flooded Floor",
            "                +-------------------+                    * = Powder Kegs",
            "                | M7 Collapse Vault |",
            "                | (Meenlock Nest &  |",
            "                |  Platinum Vein)   |",
            "                +---------#---------+",
            "                          |",
            "  +---------------+-------+---------+---------------+",
            "  | M3 Powder     # M6 Whispering   # M2 Flooded    |",
            "  | Locker (*)    | Cavern (Ritual) | Gallery (~~~) |",
            "  +---------------+-----------------+-------#-------+",
            "                                            |",
            "                 [Vermeillon Town] ===> [M1 Adit]",
            "  Legend: M1 = Mine mouth   M2 = Ambush   M3 = Explosives   M7 = Boss",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Shemshime's Bedtime Rhyme (Level 4)
    // =========================================================================
    {
      title: "Shemshime's Bedtime Rhyme",
      order: 5,
      levelRange: "4",
      location: "Candlekeep",
      description:
        "Quarantined inside Candlekeep's subterranean Firefly Cellar after a broken book-shaped music box unleashes a contagious nursery rhyme, the party and five eccentric scholars succumb to escalating paranoia. To end the curse and destroy the shadow-fiend Shemshime, the heroes must uncover the rhyme's hidden verses and crush the entity beneath a 1,000-pound hanging book sculpture.",
      sections: [
        {
          id: "cm-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Lockdown in the Firefly Cellar",
          text: "Heavy iron bolts slam home atop the spiral stairwell, sealing the Firefly Cellar from the rest of Candlekeep. Down in the lamp-lit stacks, a cracked brass-and-wood music box ticks once on a reading desk—and without realizing it, everyone in the room begins humming the exact same haunting four-note lullaby.",
        },
        {
          id: "cm-ch5-s2",
          kind: "dm-notes",
          title: "Quarantine Setup, NPCs & Escalation Clock",
          text: "Starting Level: 4. Hook: Because Candlekeep's guesthouse is full, the party lodges overnight in the Firefly Cellar alongside five Avowed and visitors. A damaged pop-up book music box (Shemshime's Bedtime Rhyme) infects everyone with a psychic earworm; Avowed wardens seal the cellar door from outside until the curse is broken.\n\nTrapped NPCs:\n- Varnyr (dwarf senior scribe): Calm, protective of the library, tries to enforce order.\n- Ebder (nervous human caretaker): Easily spooked; first to snap under the rhyme's paranoia.\n- K'Tulah (dragonborn researcher): Analytical; helps piece together the music box's history.\n- Gailby (young apprentice) & Crinkle (elderly kenku archivist): Crinkle mimics fragments of the rhyme involuntarily.\n\nEscalation Events: Run 3–4 escalating beats as the melody spreads—(1) uncontrollable humming and whispered accusations, (2) animated shadows/flying books attacking during a blackout, (3) a possessed NPC trying to sabotage the cellar lamps, (4) Shemshime manifesting fully.",
        },
        {
          id: "cm-ch5-s3",
          kind: "handout",
          title: "Handout: Torn Pop-Up Verses from the Music Box",
          text: "Painted beneath delicate paper cut-outs inside the music box:\n'Verse I: Hush now, child, the candle dies, / Shadows creep behind your eyes.\nVerse II: Whisper soft and lock the door, / Scratching footsteps cross the floor.\nVerse III: Blade and flame will pass right through— / Only heavy stone holds true.\nVerse IV: Beneath the weight of wisdom's tome, / Send the singing shadow home.'",
        },
        {
          id: "cm-ch5-s4",
          kind: "dm-notes",
          title: "Firefly Cellar — Lower Stacks, Living Niches & Clues",
          text: "- Lower Level (Stacks & Reading Alcoves): Packed bookshelves, study tables, and the sleeping quarters. Searching the stacks (Investigation DC 13) recovers missing pages of the pop-up book detailing how an ancient village trapped Shemshime by dropping a millstone on it.\n- The Music Box (Arcana or Sleight of Hand DC 14): Inspecting the brass gears shows a missing pinion hidden in Crinkle's workshop; repairing or playing the box backward briefly forces Shemshime into visible form.\n- Upper Balcony (Mezzanine): Rings the central atrium 20 ft. above the main reading floor. Suspended by heavy iron chains over the atrium hangs a massive 1,200-lb. carved stone open-book sculpture inscribed 'BE CURIOUS'.",
        },
        {
          id: "cm-ch5-s5",
          kind: "dm-notes",
          title: "Boss Fight — Shemshime & The Crushing End",
          text: "- Shemshime (Shadow-Fiend / Spirit, ~85 HP, AC 14): Attacks with Maddening Tune (psychic damage + Wis save DC 14 or forced to attack nearest ally) and Shadow Claws. Key Trait — Crushing End: Conventional weapons and spells can reduce Shemshime to 0 HP, but it merely reforms 1 round later unless crushed by an object weighing at least 1,000 pounds!\n- Environmental Kill: The party must lure or grapple/push Shemshime into the central atrium beneath the hanging stone book sculpture, then sever the rusted hoist chains (AC 15, 20 HP, or Athletics DC 15 to release the counterweight winch on the mezzanine).\n- Resolution & Rewards: Crushing Shemshime shatters the curse instantly; the Avowed unseal the cellar and award the party 300 gp, a singing stone (or wand of secrets), and permanent free lodging at Candlekeep.",
        },
        {
          id: "cm-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — The Firefly Cellar (Two Levels)",
          text: [
            "       N          THE FIREFLY CELLAR (Candlekeep)        # = Locked Door",
            "       ^                                                 = = Spiral Stair",
            "  +------------+------------------------+------------+   * = Book Statue",
            "  | Guest      #  Upper Mezzanine       # Winch &    |       (1,200 lb)",
            "  | Bunks      |  (20ft Overlook)       | Hoist Chain|",
            "  +------------+-----------+------------+------------+",
            "  | Stacks     |   ATRIUM  |  [ * ]     | Crinkle's  |",
            "  | (Clues &   #   Main    | Hanging    # Workshop   |",
            "  |  Alcoves)  |   Floor   | Sculpture  | (Gear)     |",
            "  +------------+-----------+------------+------------+",
            "  | Varnyr's   #  Reading Tables        # Entry ===  |",
            "  | Office     |  (Music Box Desk)      # (Sealed)   |",
            "  +------------+------------------------+------------+",
            "  Legend: * = Drop statue onto Shemshime to trigger Crushing End",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — The Price of Beauty (Level 5)
    // =========================================================================
    {
      title: "The Price of Beauty",
      order: 6,
      levelRange: "5",
      location: "Temple of the All-Seeing Mirror",
      description:
        "Searching for vanished dwarf scholar Falthrax Loderr, the party steps through a magical mirror-book into the Temple of the Restful Lily—an idyllic forest spa run by three graceful elves who are secretly a coven of green hags. Using vanity-stealing portraits and a bitter captive medusa, the coven traps wealthy patrons until the heroes expose the glamour and break their contracts.",
      sections: [
        {
          id: "cm-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Threshold of the Restful Lily",
          text: "Stepping through the silver-edged reflection in the book deposits you onto a sunlit flagstone terrace scented with jasmine and warm mineral steam. Marble columns frame tranquil lily ponds, while three serene elven hosts glide forward in flowing ivory robes, offering chilled herbal tea and silk slippers.",
        },
        {
          id: "cm-ch6-s2",
          kind: "dm-notes",
          title: "Book Hook, Spa Facade & Key NPCs",
          text: "Starting Level: 5. Hook: Friends of dwarf scholar Falthrax Loderr hire the party after he vanished while reading The Price of Beauty. Opening the gilded mirror on the book's inside cover transports the party to the Temple of the Restful Lily in the High Forest.\n\nThe Hag Coven (Disguised as Elves):\n- Saeth (Night/Green Hag illusionist): Warm receptionist who collects guests' weapons 'for total serenity.'\n- Morganna (Green Hag alchemist): Runs the treatment baths and brews glamour-laced tonics.\n- Greensong (Green Hag artist): Paints enchanted portraits that grant temporary beauty while siphoning youth and binding guests into cruel contracts.\n\nOther Key NPCs:\n- Falthrax Loderr: Transformed/cursed into a grotesque, weeping form and hidden in the upper guest wing.\n- Azirssa: A bitter medusa living in the steamy grotto baths—she despises the hags for tricking her and can be persuaded (Persuasion DC 15) to ally against them or stay out of the fight.\n- Cyrena (a disguised cambion or vanity-cursed noble guest) and gargoyle 'statues' watching the courtyard.",
        },
        {
          id: "cm-ch6-s3",
          kind: "handout",
          title: "Handout: Spa Guest Agreement (Fine Print)",
          text: "WELCOME TO THE TEMPLE OF THE RESTFUL LILY\n'By accepting our complimentary Lily Elixir and sitting for a Commemorative Portrait, the Guest affirms their desire for Outer Perfection. Should the Guest ever break a mirror, speak ill of their reflection, or depart before seven sunsets, the Temple retains perpetual ownership of the Guest's true visage and voice.'",
        },
        {
          id: "cm-ch6-s4",
          kind: "dm-notes",
          title: "Grounds, Baths & Treatment Wing (T1–T8)",
          text: "- Area T1–T2 (Reception & Courtyard Gardens): Guests are gently urged to check weapons in the cloakroom. Passive Perception 14 notes the marble 'garden statues' are remarkably lifelike (victims of Azirssa or disguised gargoyles).\n- Area T3–T4 (Mineral Baths & Steam Grotto): Warm misty pools. Azirssa the medusa lounges behind silk curtains; she warns visitors to keep their eyes lowered. Promising to destroy the hags' contract ledger wins her cautious neutrality.\n- Area T5–T6 (Treatment Rooms & Apothecary Kitchen): Investigation DC 14 reveals rotten herbs, toad-bile jars, and illusion-masking dust beneath the sweet perfumes.\n- Area T7–T8 (Upper Guest Suites): Locked suite holds Falthrax Loderr, who begs the party to burn his enchanted portrait in the lower shrine so his curse breaks.",
        },
        {
          id: "cm-ch6-s5",
          kind: "dm-notes",
          title: "Corrupted Shrine of Sune, Coven Battle & Rewards",
          text: "- Area T9–T10 (Hidden Shrine & Portrait Gallery): Beneath the spa lies a desecrated shrine to Sune, goddess of beauty. Framed portraits of cursed guests line the walls; slashing or burning a portrait immediately reverses that victim's disfigurement.\n- Boss Fight — The Green Hag Coven: Fighting all three hags together activates Coven Spellcasting (Lightning Bolt, Counterspell, Polymorph, Hold Person). Tactics: Hags drop their elven disguises, use invisible passage/illusions, and summon 2 gargoyles from the courtyard. Focusing fire to down one hag immediately breaks the coven's shared spell slots!\n- Purification & Rewards: Cleansing Sune's basin restores the temple's true blessing (grants each PC a temporary Charm of Restoration). Falthrax pays 350 gp; loot includes a necklace of fireballs (3 beads) and a potion of greater healing. Advance to level 6.",
        },
        {
          id: "cm-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Temple of the Restful Lily",
          text: [
            "       N        TEMPLE OF THE RESTFUL LILY               # = Door",
            "       ^                                                 ~ = Hot Spring",
            "  +-------------+-------------------+-------------+      = = Stairs",
            "  | T3-T4 Steam | T9-T10 Shrine &   | T5-T6 Labs  |      * = Mirror Gate",
            "  | Grotto (~~~)| Portrait Gallery  | & Kitchen   |",
            "  | (Azirssa)   | (Below / Hag Lair)| (Poisons)   |",
            "  +------#------+---------#---------+------#------+",
            "  | Cloister    # T2 Lily Courtyard # T7-T8 Guest |",
            "  | Walk        | (Gargoyle Statues)| Suites ===  |",
            "  +-------------+---------#---------+-------------+",
            "                | T1 Reception (*)  |",
            "                | (Mirror Portal)   |",
            "                +-------------------+",
            "  Legend: T1 = Entry   T4 = Medusa bath   T10 = Burn portraits here",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — Book of Cylinders (Level 6)
    // =========================================================================
    {
      title: "Book of Cylinders",
      order: 7,
      levelRange: "6",
      location: "Candlekeep",
      description:
        "Nested wooden cylinders rolled across wet clay reveal a desperate warning from the Grippli/Bullywug fishing village that supplies Candlekeep. Traveling to the coastal marsh, the party discovers yuan-ti fanatics have usurped the settlement's ancient temple and enslaved the frogfolk, forcing a swamp-maze assault to liberate the Pond Mother and break the serpent cult.",
      sections: [
        {
          id: "cm-ch7-s1",
          kind: "read-aloud",
          title: "Scene: Prophecy in Wet Clay",
          text: "As the Avowed archivist rolls the carved teak cylinder across a slab of damp grey clay, crisp pictograms press into the surface: reed huts burning beneath a crescent moon, frog-like villagers driven into cages, and a towering hooded serpent coiled around a sunken stone altar.",
        },
        {
          id: "cm-ch7-s2",
          kind: "dm-notes",
          title: "Book Hook, Swamp Travel & Marsh Factions",
          text: "Starting Level: 6. Hook: Candlekeep's kitchen-masters realize their regular shipment of smoked crabs and marsh fish from a friendly coastal grippli/bullywug community is overdue. Rolling the community's chronicle—the Book of Cylinders—reveals a prophetic warning of a yuan-ti raid.\n\nMarsh Approach (2 days south of Candlekeep): Guide the party through tidal reed-beds and sunken boardwalks. Survival DC 13 avoids quicksand pockets and spots giant crab lairs.\n\nKey NPCs:\n- Pond Mother (Elder Frogfolk Shaman): Wise leader currently hiding with a handful of young warriors at the edge of the Crab Maze; begs the party to rescue the eggs in the Brood Pools before the yuan-ti sacrifice them.\n- Sszalith (Yuan-ti Malison Priestess): Ambitious serpent fanatic using the village's old stone shrine to hatch a corrupted brood and expand yuan-ti influence along the Sword Coast.",
        },
        {
          id: "cm-ch7-s3",
          kind: "handout",
          title: "Handout: Deciphered Clay Cylinder Sequence",
          text: "Translated pictograms from the four nested cylinders:\n1. 'The Reed-Folk keep the tide-pools and trade peaceably with the Tower of Books.'\n2. 'Out of the sunken stones slither the Fork-Tongues, bearing green fire and iron chains.'\n3. 'When the Brood Pools darken, the Pond Mother calls upon dry-skin friends from the north.'\n4. 'Break the bronze brazier before the third high tide, or the marsh belongs to the serpent.'",
        },
        {
          id: "cm-ch7-s4",
          kind: "dm-notes",
          title: "The Crab Maze & Occupied Village (B1–B5)",
          text: "- Area B1 (The Crab Maze): Interlocking tidal channels choked with wicker traps and giant crabs. Frogfolk scouts can lead the party safely along hidden plankways if they show Candlekeep's seal.\n- Area B2 (Pond Mother's Refuge): Hidden stilt-hut on a cypress island. The Pond Mother briefs the party on yuan-ti patrol schedules and gifts 2 vials of antitoxin.\n- Area B3 (Occupied Reed Village): Six yuan-ti purebloods and two giant poisonous snakes patrol the boardwalks, herding captive villagers. Stealth DC 14 lets the party slip past to free captives first.\n- Area B4 (Brood Pools): Shallow warm lagoons where frogfolk eggs are guarded by a yuan-ti malison (type 1) and enslaved bullywug/grippli thralls under Suggestion. Breaking the malison's concentration frees the thralls immediately.",
        },
        {
          id: "cm-ch7-s5",
          kind: "dm-notes",
          title: "Sunken Temple Climax & Rewards (B6)",
          text: "- Area B6 (The Sunken Temple): Half-submerged stepped pyramid of mossy limestone. Sszalith (Yuan-ti Malison Priestess, augmented with 2nd/3rd-level cleric spells like Hold Person and Spirit Guardians) conducts a ritual beside a bronze serpent brazier, flanked by a yuan-ti abomination (or 2 malisons + 2 broodguards for a level 6 party).\n- Tactics: Yuan-ti leverage Suggestion on low-Wisdom fighters and fight from elevated dry ledges while forcing PCs through waist-deep marsh water (difficult terrain). Toppling the bronze brazier (Athletics DC 15) disrupts the ritual and deals 3d6 fire/steam damage in a 10-ft. radius.\n- Rewards: The grateful Pond Mother restores trade with Candlekeep and awards a cloak of the manta ray (or ring of swimming), 400 gp in pearls and amber, and Candlekeep's enduring favor. Advance to level 7.",
        },
        {
          id: "cm-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — Marsh Village & Sunken Temple",
          text: [
            "       N        MARSH VILLAGE & SUNKEN TEMPLE            ~ = Tidal Marsh",
            "       ^                                                 = = Boardwalk",
            "  ~~~~~~~~~~~~~~~~~~~~+-------------------+~~~~~~~~~~~~  # = Temple Gate",
            "  ~                   | B6 Sunken Temple  |           ~",
            "  ~   +-----------+   | (Sszalith &       |           ~",
            "  ~   | B4 Brood  |===#  Bronze Brazier)  |           ~",
            "  ~   | Pools     |   +-------------------+           ~",
            "  ~   +-----=-----+             |                     ~",
            "  ~         =         +---------+---------+           ~",
            "  ~   +-----+-----+   | B3 Occupied Reed  |           ~",
            "  ~   | B2 Pond   |===| Village (Patrols) |           ~",
            "  ~   | Mother's  |   +---------=---------+           ~",
            "  ~   | Refuge    |             =                     ~",
            "  ~~~~~~~~~~~~~~~~~~~~~~~~~[B1 Crab Maze]~~~~~~~~~~~~~~",
            "  Legend: B1 = Approach   B2 = Ally camp   B4 = Eggs   B6 = Boss",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 8 — Sarah of Yellowcrest Manor (Level 7)
    // =========================================================================
    {
      title: "Sarah of Yellowcrest Manor",
      order: 8,
      levelRange: "7",
      location: "Yellowcrest Manor",
      description:
        "A haunted diary in Candlekeep summons the voiceless ghost of Sarah, a murdered housemaid from Waterdeep's Yellowcrest Manor. Following her silent clues through Waterdeep's North Ward and the rural village of Greenfast exposes Lord Viallis Yellowcrest as the mastermind who slaughtered his own family to serve an eldritch Great Old One cult.",
      sections: [
        {
          id: "cm-ch8-s1",
          kind: "read-aloud",
          title: "Scene: The Voiceless Apparition",
          text: "A chill drafts across the reading desk as the leather-bound diary falls open to a blood-darkened page. Above the ink rises the translucent figure of a young woman in a torn servant's apron; her lips part in a silent plea, one trembling hand pressed to her throat while the other points urgently toward a sketch of a grand Waterdhavian townhouse.",
        },
        {
          id: "cm-ch8-s2",
          kind: "dm-notes",
          title: "Book Hook, Waterdeep Investigation & Key NPCs",
          text: "Starting Level: 7. Hook: Opening Sarah's Diary in Candlekeep manifests Sarah's ghost. Because her tongue was cut out before she was slain, she communicates only through gestures, facial expressions, and pointing to entries in her journal—pleading for justice for herself and the murdered Yellowcrest household.\n\nWaterdeep (North Ward — Yellowcrest Manor): Four years ago, Lady Maria Yellowcrest, her three children, and several servants were brutally killed while Lord Viallis Yellowcrest was conveniently 'away on business.' City Watch records (Persuasion or Investigation DC 13) confirm the case went cold and Viallis relocated to a quiet estate near the village of Greenfast.\n\nKey NPCs:\n- Sir Vecken: A former squire who secretly loved Sarah; now a grieving watchman/knight in Waterdeep who confirms Sarah suspected Lord Viallis was hosting masked midnight gatherings.\n- Lord Viallis Yellowcrest: Appears as a mourning, pious widower in Greenfast, but is actually a fanatic cult leader devoted to Gaernoo (a Great Old One entity).",
        },
        {
          id: "cm-ch8-s3",
          kind: "handout",
          title: "Handout: Final Pages of Sarah's Diary",
          text: "'Mirtul 14 — Master Viallis returned from the cellar smelling of brine and copper. He brought six hooded guests into the parlor after midnight. I heard them chant a name that made my teeth ache: Gaernoo.\nMirtul 16 — He caught me listening by the pantry stairs. Lady Maria does not believe me. If anything happens to us, tell Vecken to look beneath the ruined tower outside Greenfast. Do not let him bury the truth.'",
        },
        {
          id: "cm-ch8-s4",
          kind: "dm-notes",
          title: "Yellowcrest Manor & Village of Greenfast",
          text: "- Yellowcrest Manor (Waterdeep): Boarded-up noble house. Breaking in or obtaining a Watch permit lets the party search the parlor and cellar (Investigation DC 14 uncovers a hidden brick alcove holding a tarnished silver cult medallion and a shipping receipt for ritual incense sent to Greenfast).\n- Greenfast Village: Three days from Waterdeep. Locals speak politely of Lord Viallis's charity, but Insight DC 14 reveals townsfolk are terrified of nighttime disappearances near the old ruined watchtower on the ridge.\n- Viallis's Country Estate: Guarded by loyal cultists disguised as household retainers. Confronting Viallis directly causes him to flee via a cellar tunnel toward the Ruined Tower to complete his summoning.",
        },
        {
          id: "cm-ch8-s5",
          kind: "dm-notes",
          title: "The Crumbling Tower Dungeon & Boss Fight (T1–T6)",
          text: "- Area T1–T3 (Tower Entry, Trap Stair & Cult Barracks): Collapsed stone spire hiding a subterranean temple. A glyph of warding (Investigation DC 15; 5d8 necrotic/psychic) guards the descent; 4 cult fanatics and 2 gargoyles/spies defend the barracks.\n- Area T4 (Torture & Holding Cells): Two kidnapped Greenfast villagers wait for sacrifice; rescuing them provides witnesses to exonerate Sarah and condemn Viallis.\n- Area T5–T6 (Sanctum of Gaernoo — Climax): Flooded circular chamber with eldritch runes. Lord Viallis Yellowcrest (use Mage/Warlock of the Great Old One stats, ~95 HP, Evard's Black Tentacles, Counterspell, Psychic Lance) is aided by 2 cult fanatics and a summoned gibbering mouther or star spawn mangler.\n- Resolution & Rewards: Defeating Viallis lets Sarah's ghost smile peacefully and pass on. Waterdeep's Lords/Watch award 600 gp, a mantle of spell resistance (or ring of mind shielding), and Vecken's lifelong gratitude.",
        },
        {
          id: "cm-ch8-map",
          kind: "dm-notes",
          title: "ASCII Map — Cult Sanctum Beneath the Ruined Tower",
          text: [
            "       N       CULT SANCTUM (Greenfast Ruined Tower)     # = Door",
            "       ^                                                 = = Stairs",
            "                    +---------------------+              ! = Glyph Trap",
            "                    | T6 Sanctum of       |              ~ = Brine Pool",
            "                    | Gaernoo (~~~)       |",
            "                    | Lord Viallis (Boss) |",
            "                    +----------#----------+",
            "                               |",
            "  +---------------+------------+------------+---------------+",
            "  | T4 Holding    # T3 Cult Barracks        # T5 Ritual     |",
            "  | Cells         | (4 Fanatics + Guards)   | Reliquary     |",
            "  | (2 Captives)  +------------#------------+ (Loot)        |",
            "  +---------------+            !            +---------------+",
            "                         [T1-T2 Stair ===> Surface Tower]",
            "  Legend: ! = Glyph of Warding (DC 15)   T6 = Viallis & eldritch pool",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 9 — Lore of Lurue (Level 7)
    // =========================================================================
    {
      title: "Lore of Lurue",
      order: 9,
      levelRange: "7",
      location: "Ilinvur",
      description:
        "Opening the illuminated storybook Lore of Lurue pulls the party into a living fey demiplane re-enacting an ancient clash between Lurue, the Unicorn Queen, and the brutal followers of Malar. Navigating a forest trail bounded by storybook wards, the heroes aid whimsical fey, outwit a night hag's menagerie, and cleanse the corrupted Pool of Eternal Spring.",
      sections: [
        {
          id: "cm-ch9-s1",
          kind: "read-aloud",
          title: "Scene: Into the Silverwood Storybook",
          text: "Silver ink lifts off the parchment in swirling ribbons of moonlight. When the brilliance fades, Candlekeep's stone walls are gone—replaced by towering silver-barked oaks, dappled emerald moss, and a winding forest track where a distant horn echoes like crystal chimes.",
        },
        {
          id: "cm-ch9-s2",
          kind: "dm-notes",
          title: "Book Hook, Demiplane Rules & Key Factions",
          text: "Starting Level: 7–8. Hook: Reading Lore of Lurue transports the party physically into a fairy-tale demiplane recounting the legend of Lurue (goddess of talking beasts and unicorns) and the founding of Silverymoon.\n\nDemiplane Rules: An invisible wall of shimmering mist borders the forest path, nudging the party forward from scene to scene until the tale concludes. Characters who die inside are ejected back to Candlekeep at 1 HP once the adventure ends (or keep real stakes for tension).\n\nKey NPCs & Factions:\n- Lurue's Avatar / Unicorn Messengers: Noble silver-horned spirits guiding heroes toward the Pool of Eternal Spring.\n- Dewlight Fey (Satyrs, Sprites & Dryads): Playful forest dwellers whose joyful glade is shadowed by Malar's hunters.\n- Lanedrie Staggersoul: A sly night hag hoarding stolen fey tokens in her briar hovel.\n- Malarite Hunters: Werewolves and beast-cultists trying to corrupt Lurue's sacred spring.",
        },
        {
          id: "cm-ch9-s3",
          kind: "handout",
          title: "Handout: Illuminated Epigraph of Lurue",
          text: "Inscribed in silver leaf on the opening folio:\n'Where moonlight kisses the silver spring, no fang of Malar shall endure. Walk the winding way with open heart: answer the dryad's riddle, free the caged songbird from the witch's briar, and wash the crimson taint from the water—so shall the Unicorn Queen crown the worthy.'",
        },
        {
          id: "cm-ch9-s4",
          kind: "dm-notes",
          title: "Forest Path, Polvarth Plateau & Hag's Hovel (L1–L4)",
          text: "- Area L1 (Forest Edge & Ambush): Two displaced beasts or Malarite wolves stalk the trail; rescuing a cornered talking stag earns a silver acorn (casts Bless once).\n- Area L2 (Polvarth Plateau & Dewlight Village): A sunlit meadow beneath a colossal ancient oak. Fey hosts challenge the party to a spirited riddle/performance contest (Performance or Persuasion DC 14); winning grants a Charm of Heroism and directions to the hag's hut.\n- Area L3–L4 (Lanedrie's Briar Hovel & Menagerie): A crooked cottage ringed by iron cages holding talking animals and a trapped sprite. Lanedrie Staggersoul (night hag + 2 scarecrows or will-o'-wisps) bargains for a memory or attacks if her cages are unlocked. Freeing the beasts earns a moon-touched silver weapon crucial for fighting werewolves ahead.",
        },
        {
          id: "cm-ch9-s5",
          kind: "dm-notes",
          title: "Pool of Eternal Spring — Malarite Climax & Rewards (L5)",
          text: "- Area L5 (Pool of Eternal Spring): A ruined marble basin choked with thorny black vines and crimson mist. A corrupted unicorn (or avatar-aspect under Malar's hex) is pinned by 3 Malarite werewolves and a ferocious Beast-Lord Shaman (use Druid/Berserker hybrid, ~90 HP, Call Lightning).\n- Tactics & Cleansing: Killing the shaman and breaking the two blood-totems beside the pool (AC 14, 25 HP each) snaps the corruption on the unicorn, which immediately turns to heal and aid the party with Healing Touch and shimmering shield aura.\n- Resolution & Rewards: Once the pool clears, Lurue appears in radiant splendor, returning the party to Candlekeep with a Blessing of Lurue (or staff of the woodlands / periapt of proof against poison) and 500 gp worth of moonstones.",
        },
        {
          id: "cm-ch9-map",
          kind: "dm-notes",
          title: "ASCII Map — The Silverwood Storybook Realm",
          text: [
            "       N         SILVERWOOD STORYBOOK DEMIPLANE          ~ = Sacred Pool",
            "       ^                                                 : = Mist Wall",
            "  :::::::::::::::::::::::::::::::::::::::::::::::::::::: # = Briar Gate",
            "  :                      +-------------------------+   :",
            "  :                      | L5 Pool of Eternal      |   :",
            "  :                      | Spring (~~~)            |   :",
            "  :                      | (Malarites & Unicorn)   |   :",
            "  :                      +------------#------------+   :",
            "  :                                   |                :",
            "  :   +------------------+------------+------------+   :",
            "  :   | L3-L4 Hag Hovel  # Trail Fork              |   :",
            "  :   | (Lanedrie &      |                         |   :",
            "  :   |  Caged Beasts)   |   +-----------------+   |   :",
            "  :   +------------------+   | L2 Polvarth /   |   |   :",
            "  :                          | Dewlight Village|===+   :",
            "  :                          +--------#--------+       :",
            "  :                                   |                :",
            "  :                          [L1 Forest Entry]         :",
            "  ::::::::::::::::::::::::::::::::::::::::::::::::::::::",
            "  Legend: : = Storybook mist boundary   L5 = Final cleansing battle",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 10 — Kandlekeep Dekonstruktion (Level 8)
    // =========================================================================
    {
      title: "Kandlekeep Dekonstruktion",
      order: 10,
      levelRange: "8",
      location: "Candlekeep",
      description:
        "A tremor shakes Candlekeep as an eccentric gnome cult—the Livestock, led by Stonky Noptopper—secretly activates the Barn Door tower's true ancient form: a colossal clockwork rocket ship built to blast off into Wildspace. Racing against a ticking launch countdown, the party fights skitterwidgets and haywire constructs across six vertical decks to abort the launch.",
      sections: [
        {
          id: "cm-ch10-s1",
          kind: "read-aloud",
          title: "Scene: Tremors Beneath the Barn Door",
          text: "A deep metallic groan shudders through Candlekeep's cobblestones, rattling inkpots off desks. Down by the northern parapet, the squat stone spire known as the Barn Door vents twin plumes of pale steam from its foundation cracks—and a brass loudspeaker crackles overhead with a cheerful, echoing voice announcing 'T-minus sixty minutes to barn-raising!'",
        },
        {
          id: "cm-ch10-s2",
          kind: "dm-notes",
          title: "Book Hook, Countdown Clock & Key NPCs",
          text: "Starting Level: 8–9. Hook: Investigating a stolen ledger titled Kandlekeep Dekonstruktion leads the party to the Barn Door tower just as hidden hydraulic pistons lock its doors and initiate a 60-minute launch countdown.\n\nTone & Pacing: Play this chapter with brisk, whimsical sci-fantasy energy. Track real or narrative minutes loudly as the tower rumbles, klaxons chime, and mechanical hatches seal.\n\nKey NPCs:\n- Stonky Noptopper: Manic rock gnome artificer and cult founder who genuinely believes he is saving Candlekeep's books by launching the Barn Door into the cosmos.\n- The Livestock: Cultists wearing rustic farm overalls who staff the decks and worship Stonky's 'Great Barn-Raising.'\n- Skitterwidgets & Kittiewidgets: Clacking, four-legged brass utility constructs (lightning-discharge bite; kittiewidgets are tiny repair-bots that mend damaged machines).",
        },
        {
          id: "cm-ch10-s3",
          kind: "handout",
          title: "Handout: Stonky's Launch Checklist",
          text: "Pinned to a clipboard dropped by a panicked cultist:\n'OPERATION BARN-RAISING — FINAL COUNTDOWN\n1. Seal Ground Hatch & Engage Fuel Thrusters (Deck 1).\n2. Feed Skitterwidgets & Lock Cargo Bookshelves (Deck 2–3).\n3. Spin Up Lightning Turbines — DO NOT TOUCH RED LEVER (Deck 4).\n4. Strap In on Flight Bridge & Ignite Main Thruster (Deck 5–6). Note: Emergency Abort Key sits in Stonky's waistcoat pocket!'",
        },
        {
          id: "cm-ch10-s4",
          kind: "dm-notes",
          title: "Lower & Mid Decks — Cargo, Nests & Turbines (Decks 1–4)",
          text: "- Deck 1 (Entry & Thruster Plinth): Iron blast doors (Thieves' Tools DC 15 or Athletics DC 18 to pry open) lead to a vibrating spiral stair. Steam vents flare on initiative count 20 (Dex save DC 14 or 3d6 fire).\n- Deck 2 (Book Cargo Hold): Floor-to-ceiling crates of pilfered Candlekeep tomes. Three Livestock cultists (use Spy/Bandit Captain stats) and 2 skitterwidgets ambush from behind book-stacks.\n- Deck 3 (Skitterwidget Nest & Crew Bunks): Cluttered workshop crawling with 3 skitterwidgets and a swarm of kittiewidgets. Arcana or Investigation DC 14 spots a manual fuel-cutoff valve that buys the party an extra 15 minutes on the countdown.\n- Deck 4 (Lightning Turbine Core): Crackling arcane coils power the engines. A malfunctioning shield guardian or flesh/lightning golem guards the central catwalk; luring it into an overloaded capacitor (Arcana DC 15) stuns it for 1 round.",
        },
        {
          id: "cm-ch10-s5",
          kind: "dm-notes",
          title: "Flight Bridge Climax — Stonky Noptopper & Abort (Decks 5–6)",
          text: "- Deck 5–6 (The Flight Bridge): Domed glass cockpit ringed with blinking brass dials and a giant glowing LAUNCH lever. Stonky Noptopper (use Mage/Artificer stats, ~85 HP, wears Stonky's Ring—controls nearby skitterwidgets) is flanked by 2 skitterwidgets and 2 zealous cult fanatics.\n- Tactics & Abort Puzzle: Stonky prefers flashy thunder/lightning spells and tries to trigger early liftoff rather than fighting to the death. To abort the launch cleanly, a character must either snatch Stonky's Abort Key (Sleight of Hand DC 15 or defeat him) and turn it on the console, or make two successful Arcana/Thieves' Tools DC 16 checks to hotwire the thruster relay.\n- Rewards: Candlekeep's Great Readers reward the party with 750 gp, Stonky's Ring (lets the wearer cast Telekinesis or command minor constructs), and a pair of boots of levitation. Advance to level 10 (or 9 if running linearly).",
        },
        {
          id: "cm-ch10-map",
          kind: "dm-notes",
          title: "ASCII Map — The Barn Door Rocket Tower (Vertical Cutaway)",
          text: [
            "       ^          THE BARN DOOR TOWER (Cutaway)          # = Blast Door",
            "      UP                                                 = = Lift/Stair",
            "                  /-------------------\\                  * = Abort Key",
            "                 /  DECK 5-6: BRIDGE   \\                 ~ = Steam Vent",
            "                |   (Stonky * & Lever)  |",
            "                +-----------=-----------+",
            "                | DECK 4: TURBINE CORE  |",
            "                | (Lightning Golem)     |",
            "                +-----------=-----------+",
            "                | DECK 3: WIDGET NEST   |",
            "                | (Fuel Cutoff Valve)   |",
            "                +-----------=-----------+",
            "                | DECK 2: BOOK CARGO    |",
            "                +-----------=-----------+",
            "             ~~~| DECK 1: THRUSTER BAY  #===> Candlekeep Courtyard",
            "                +-----------------------+",
            "  Legend: Vertical 6-deck ascent; abort countdown on Deck 5-6 Bridge",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 11 — Zikran's Zephyrean Tome (Level 10)
    // =========================================================================
    {
      title: "Zikran's Zephyrean Tome",
      order: 11,
      levelRange: "10",
      location: "Zikran's Realm",
      description:
        "Opening Zikran's Zephyrean Tome introduces Gazre-Azam, a genial djinni imprisoned inside the pages by the arrogant water-genasi wizard Zikran. Promising a single casting of Wish in return for his freedom, the djinni sends the party first to Zikran's abandoned coastal laboratory—now claimed by a bronze dragon—and then to Zikran's storm-wreathed mountain stronghold.",
      sections: [
        {
          id: "cm-ch11-s1",
          kind: "read-aloud",
          title: "Scene: The Face in the Wind-Swept Pages",
          text: "As you part the sapphire-bound covers of Zikran's Zephyrean Tome, a cool gust smelling of rain and cardamom curls out of the parchment. Swirling calligraphy rearranges itself into the smiling, bearded face of a cerulean-skinned djinni who bows courteously and speaks in a booming, hopeful whisper: 'At last—readers with spine! Free me from my captor's ink, and I shall grant you a Wish.'",
        },
        {
          id: "cm-ch11-s2",
          kind: "dm-notes",
          title: "Book Hook, The Djinni's Bargain & Travel",
          text: "Starting Level: 10. Hook: The djinni Gazre-Azam explains that the jealous wizard Zikran trapped him inside the tome to siphon elemental air magic. Destroying the book kills the djinni; only slaying Zikran (or forcing Zikran to speak the release command) frees him safely. In return, Gazre-Azam pledges one honest Wish (within standard spell bounds).\n\nTwo-Stage Quest:\n1. Zikran's Old Coastal Laboratory: Built into sea cliffs south of Baldur's Gate. Zikran vacated it recently, leaving behind notes pointing to his new mountain fortress—and a young bronze dragon (or elemental squatters) moved into the sea caves.\n2. Zikran's Cloud-Peak Stronghold: A hidden citadel perched atop a storm-lashed spire in the Orsraun/Cloud Peaks, powered by bound elementals and cloud-giant relics.",
        },
        {
          id: "cm-ch11-s3",
          kind: "handout",
          title: "Handout: Zikran's Abandoned Lab Ledger",
          text: "Recovered from a salt-crusted desk in the coastal sea caves:\n'The sea-spray corrodes my brass condensers. I have relocated the primary elemental matrix to the Cloud-Peak Keep. Note to self: recalibrate the teleporter sigils in the Entry Hall (Air, Water, Lightning—never Fire) and reinforce the elemental shackles before Gazre-Azam's allies come knocking.'",
        },
        {
          id: "cm-ch11-s4",
          kind: "dm-notes",
          title: "Coastal Lab & Stronghold Entry Wards (Z1–Z5)",
          text: "- Coastal Laboratory (Sea Cave): Flooded grotto guarded by a curious young bronze dragon (Lhammaruntosz's kin or local dragon). Diplomacy (Persuasion DC 14 + a small gift or promise not to loot its hoard) avoids an unnecessary fight and yields Zikran's ledger revealing the mountain stronghold's location.\n- Area Z1–Z2 (Stronghold Courtyard & Teleporter Wards): High-altitude gusts impose disadvantage on ranged weapon attacks outdoors. Inside the foyer, four elemental runes act as a filter puzzle—stepping on Air, Water, or Lightning opens the inner gate; touching Fire triggers a Wall of Fire trap (Dex save DC 16, 5d8 fire).\n- Area Z3–Z4 (Elemental Capacitors): Two air elementals and a water elemental are shackled to brass conduits. Shattering their binding rings (Arcana DC 15 or AC 16, 30 HP) frees the elementals, who gratefully depart rather than fighting the party.",
        },
        {
          id: "cm-ch11-s5",
          kind: "dm-notes",
          title: "Zikran's Sanctum — Boss Tactics & The Wish (Z6)",
          text: "- Area Z6 (Zikran's Sky Sanctum): A cantilevered glass-and-marble observatory overlooking sheer storm clouds. Zikran (use Archmage-lite/Water Genasi Mage stats, ~130 HP, AC 15 with Mage Armor, Cone of Cold, Chain Lightning, Counterspell, Misty Step) fights alongside a cloud-forged air elemental myrmidon and 2 animated storm-gargoyles.\n- Tactics: Zikran opens with Cone of Cold or Sleet Storm to break formation, uses Misty Step to stay atop the central dais, and attempts to knock melee PCs off the narrow skywalk (Strength save DC 15 or pushed 10 ft.).\n- Resolution & Rewards: Upon Zikran's defeat, Gazre-Azam bursts free in a swirl of azure smoke and honors his Wish! Also loot Zikran's spellbook, a staff of frost (or ring of resistance: lightning), and 1,000 gp in sapphires. Advance to level 11.",
        },
        {
          id: "cm-ch11-map",
          kind: "dm-notes",
          title: "ASCII Map — Zikran's Cloud-Peak Stronghold",
          text: [
            "       N        ZIKRAN'S CLOUD-PEAK STRONGHOLD           # = Ward Door",
            "       ^                                                 * = Rune Pad",
            "               +-------------------------+               ~ = Storm Drop",
            "          ~~~~~| Z6 Sky Sanctum          |~~~~~",
            "          ~~~~~| (Zikran & Myrmidon)     |~~~~~",
            "               +------------#------------+",
            "                            |",
            "  +---------------+---------+---------+---------------+",
            "  | Z3 Air        # Z5 Central Bridge # Z4 Water      |",
            "  | Capacitor     | (Narrow Skywalk)  | Capacitor     |",
            "  +---------------+---------#---------+---------------+",
            "                            |",
            "                  +---------+---------+",
            "                  | Z1-Z2 Entry Hall  |",
            "                  | [Air*][Wat*][Lgt*]|<=== Mountain Path",
            "                  +-------------------+",
            "  Legend: ~ = 500ft cliff drop   Z3/Z4 = Free elementals to weaken Zikran",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 12 — The Curious Tale of Wisteria Vale (Level 11)
    // =========================================================================
    {
      title: "The Curious Tale of Wisteria Vale",
      order: 12,
      levelRange: "11",
      location: "Wisteria Vale",
      description:
        "Hired by the Harpers to deliver a cure to their cursed bard-agent Arrant Quill, the party steps through a play-script book into Wisteria Vale—an idyllic demiplane village built as a gentle sanctuary-prison. Inside, they discover the townsfolk are glitching constructs and a scheming beholder named Renekor has infiltrated the manor, trapping the real Quill inside a magic painting.",
      sections: [
        {
          id: "cm-ch12-s1",
          kind: "read-aloud",
          title: "Scene: Afternoon in the Painted Village",
          text: "Stepping through the inked stage directions drops you onto a sun-dappled cobblestone lane draped in cascading purple wisteria. A cheerful baker waves from his doorway—then blinks, resets his smile, and repeats the exact same greeting word for word while the garden fountain behind him briefly flows upward.",
        },
        {
          id: "cm-ch12-s2",
          kind: "dm-notes",
          title: "Book Hook, Harper Mission & The Demiplane Glitch",
          text: "Starting Level: 11. Hook: Harper liaison Rishaal hands the party a vial of restorative elixir and a play-script titled The Curious Tale of Wisteria Vale. Years ago, brilliant Harper bard Arrant Quill contracted an incurable abyssal madness; the Harpers sealed him inside this peaceful demiplane until a cure could be crafted. Now the cure is ready.\n\nThe Twist: Every villager in Wisteria Vale is a magical construct running on a polite daily loop. Recently, a rogue beholder (Renekor, who despises the Harpers) breached the demiplane, trapped Quill inside an enchanted ballroom painting, and impersonated/warped the estate's reality—causing the village loops to stutter and bleed nightmares.\n\nKey NPCs:\n- Arrant Quill: Charming but weary bard trapped inside the 'Garden of Thorns' painting in the manor ballroom.\n- Renekor: Paranoid, theatrical beholder hiding in the manor's upper sanctum, watching the party through painted eyes.",
        },
        {
          id: "cm-ch12-s3",
          kind: "handout",
          title: "Handout: Harper Playbill & Cure Instructions",
          text: "Tucked inside the velvet ribbon of the play-script:\n'ACT I: Enter Wisteria Vale and proceed directly to the Manor.\nACT II: Administer the Silver Phial to Arrant Quill—his mind should clear within one minute.\nACT III: Speak the curtain-call phrase \"EXEUNT OMNES\" to return to Candlekeep.\nWARNING: Do not linger if the villagers repeat their lines; a looping cast means the stage has been tampered with.'",
        },
        {
          id: "cm-ch12-s4",
          kind: "dm-notes",
          title: "Wisteria Village & Manor Ground Floor (W1–W6)",
          text: "- Area W1 (Wisteria Village Square): Quaint shops and tavern. Insight or Investigation DC 14 reveals townsfolk have hollow eyes and cannot answer questions outside their scripted small talk. Asking about 'the guest upstairs' makes them freeze and whisper 'Don't look at the eyes.'\n- Area W2–W3 (Manor Foyer & Kitchen): Poltergeist-like glitching furniture; animated suits of armor or charmed household constructs attack if the party tries to force the upper stairs.\n- Area W4 (The Ballroom of Four Paintings): Four massive gilt-framed paintings hang on the walls, acting as demiplane pocket-portals (Arcana DC 15 to identify). Three lead to surreal mini-hazards (a stormy sea room, a mirror maze, a dining feast of mimics); the fourth—a melancholic wisteria garden—holds Arrant Quill!",
        },
        {
          id: "cm-ch12-s5",
          kind: "dm-notes",
          title: "Freeing Quill, Beholder Climax & Rewards (W7–W8)",
          text: "- Rescuing Quill: Entering the fourth painting and administering the Harper elixir cures Quill's madness. He warns the party that Renekor is hovering in the chandeliered Upper Gallery (Area W7) trying to hijack the demiplane's anchor.\n- Boss Fight — Renekor the Beholder (Area W7–W8): High-ceilinged 40-ft. gallery with balconies and magical tapestries. Renekor uses its Antimagic Cone to shut down spellcasters while sweeping Eye Rays (Telekinetic, Disintegration, Petrification, Sleep) across the floor. Quill supports the party with Bardic Inspiration and Countercharm.\n- Tactics & Counterplay: Encourage PCs to use pillars for full cover, cast Darkness/Fog Cloud outside the antimagic cone to blind the beholder's eye rays, and coordinate flanking.\n- Rewards: Returning to Candlekeep with Quill earns 1,200 gp from the Harpers, a cloak of displacement (or instrument of the bards), and Harper faction renown. Advance to level 12.",
        },
        {
          id: "cm-ch12-map",
          kind: "dm-notes",
          title: "ASCII Map — Wisteria Vale Manor",
          text: [
            "       N          WISTERIA VALE MANOR                    # = Door",
            "       ^                                                 = = Stairs",
            "  +---------------+-------------------+---------------+  * = Painting",
            "  | W3 Kitchen    # W4 Ballroom       # W5 Study      |      Portal",
            "  | (Looping      | [*1] [*2]         | (Harper Lore) |",
            "  |  Servants)    | [*3] [*4: Quill]  |               |",
            "  +-------#-------+---------#---------+-------#-------+",
            "  | W2 Foyer      # Grand Stair ===> [W7 Upper Gallery:",
            "  | (Constructs)  |                   Renekor Beholder]",
            "  +-------#-------+-----------------------------------+",
            "          |",
            "  [W1 Wisteria Village Square] <=== Play-Script Entry",
            "  Legend: *4 = Garden painting holding Quill   W7 = 40ft ceiling boss",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 13 — The Canopic Being (Level 12)
    // =========================================================================
    {
      title: "The Canopic Being",
      order: 13,
      levelRange: "12",
      location: "Candlekeep",
      description:
        "A clinical treatise in Candlekeep details a horrific necromantic ritual in which a mummy lord transplants its organs into living vessels—and shockingly lists the party's own names as the final intended hosts. Traveling to Tashluta in Chult, the heroes infiltrate high oracle Valin Sarnaster's subterranean Temple of Savras, navigate divination traps, and confront her in a zero-gravity sanctum.",
      sections: [
        {
          id: "cm-ch13-s1",
          kind: "read-aloud",
          title: "Scene: Your Names in Wet Crimson Ink",
          text: "The parchment of The Canopic Being smells faintly of natron and myrrh. Turning to the final anatomical diagram, your stomach drops: inked neatly beside sketches of alabaster jars and arcane sutures are your own names, complete with accurate dates of birth and a chilling note—'Vessels Prepared; Harvest Imminent.'",
        },
        {
          id: "cm-ch13-s2",
          kind: "dm-notes",
          title: "Book Hook, Tashluta & Key NPCs",
          text: "Starting Level: 12–13. Hook: Discovering their names inscribed in The Canopic Being (a prophetic/necromantic grimoire), the party traces its provenance to the volcanic coastal city of Tashluta and the subterranean Temple of Savras.\n\nAccessibility & Dungeon Design Note: The Temple of Savras is thoughtfully designed with smooth stone ramps and wide corridors throughout, making it fully wheelchair-accessible and easy to navigate for all creatures.\n\nKey NPCs:\n- Valin Sarnaster (Mummy Lord): Revered public oracle of Savras in Tashluta who secretly achieved undeath by transplanting her organs into living 'canopic' vessels (including unwitting acolytes and a canopic golem).\n- Alessia Baseer: Valin's kind-hearted assistant and ward—she unknowingly carries Valin's living heart transplanted inside her chest, creating a tense moral dilemma during the climax (can be resolved safely with Greater Restoration / Wish / careful ritual reversal rather than harming her!).",
        },
        {
          id: "cm-ch13-s3",
          kind: "handout",
          title: "Handout: Excerpt from The Canopic Being",
          text: "Anatomical notes written in crisp, clinical script:\n'A foolish lich hides its soul in brittle metal. Better to house the four sacred organs within living, breathing vessels—shielded by mortal warmth and prophetic wardings. Once the final vessels are claimed, the Oracle of Savras shall endure beyond the turning of stars. Note: The Heart rests safely with the devoted ward; do not let her wander near the Observatory.'",
        },
        {
          id: "cm-ch13-s4",
          kind: "dm-notes",
          title: "Temple of Savras — Mirror Hall, Sarcophagi & Observatory (S1–S6)",
          text: "- Area S1–S2 (Temple Nave & Entrance Vault): Above-ground shrine appears serene; a secret ramp behind Savras's crystal orb (Investigation DC 15) descends into the hidden subterranean complex.\n- Area S3 (Hall of Mirrors & Trick Sarcophagi): Divination-warded chamber where reflections lag behind movement. Two false sarcophagi trigger a necrotic sand-blast trap (Con save DC 16, 6d8 necrotic) if opened carelessly; Perception DC 16 spots the true pressure-release latch.\n- Area S4 (Canopic Laboratory): Houses a terrifying Canopic Golem (CR 13 construct stitched with arcane organ-jars—absorbs magic energy and heals from necrotic/force if unprepared) guarding surgical records.\n- Area S5 (Observatory of Fate): Scrying chamber lined with crystal spheres where Valin monitors her future vessels; smashing the spheres blinds her divination warnings.",
        },
        {
          id: "cm-ch13-s5",
          kind: "dm-notes",
          title: "Zero-Gravity Sanctum — Mummy Lord Climax & Rewards (S7)",
          text: "- Area S7 (The Zero-Gravity Demesne): A vast spherical chamber where gravity vanishes—creatures float and push off obsidian pillars (Athletics DC 13 to maneuver cleanly without flying speeds). Valin Sarnaster (Mummy Lord, vulnerable to fire, Legendary Actions, Harm, Insect Plague, Blinding Dust) hovers at the center with 2 mummy guards.\n- Tactics & The Heart Dilemma: Valin uses zero-gravity cover to cast Harm and Whirlwind of Sand while keeping distance from fire-wielding melee fighters. Destroying Valin's body ends her immediate threat; using Remove Curse + Greater Restoration (or an Arcana/Medicine DC 16 ritual in Area S4) safely extracts and destroys the necrotic taint from Alessia's heart without killing the innocent ward.\n- Rewards: Tashluta's grateful elders and Savras's faithful award 1,500 gp, a crystal ball (or robe of eyes), and a manual of bodily health (or spellguard shield).",
        },
        {
          id: "cm-ch13-map",
          kind: "dm-notes",
          title: "ASCII Map — Subterranean Temple of Savras",
          text: [
            "       N       TEMPLE OF SAVRAS (Subterranean Complex)   # = Door",
            "       ^                                                 / = Wide Ramp",
            "                   +-------------------------+           * = Zero-G Orb",
            "                   | S7 Zero-G Demesne (*)   |",
            "                   | (Valin Sarnaster —      |",
            "                   |  Mummy Lord Boss)       |",
            "                   +------------#------------+",
            "                                |",
            "  +----------------+------------+------------+----------------+",
            "  | S4 Canopic Lab # S3 Hall of Mirrors &    # S5 Observatory |",
            "  | (Canopic Golem)| Trick Sarcophagi        | of Fate        |",
            "  +----------------+------------#------------+----------------+",
            "                                /",
            "                   [S1-S2 Secret Ramp <=== Surface Shrine]",
            "  Legend: / = Accessible stone ramps throughout   S7 = Zero-gravity boss",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 14 — The Book of Inner Alchemy (Level 13)
    // =========================================================================
    {
      title: "The Book of Inner Alchemy",
      order: 14,
      levelRange: "13",
      location: "Candlekeep",
      description:
        "After two Avowed scholars are found slain in Candlekeep with pages torn from The Book of Inner Alchemy, the party tracks the ruthless Order of the Immortal Lotus into the Cloakwood. Infiltrating their lotus-shaped stone monastery, the heroes face lethal martial artists, black-pudding disposal pits, and grandmaster Bak Mei as he attempts to forge the legendary Gloves of Soul Catching.",
      sections: [
        {
          id: "cm-ch14-s1",
          kind: "read-aloud",
          title: "Scene: Torn Silk and Shattered Ki",
          text: "Inside the hushed eastern annex of Candlekeep, two Avowed monks lie lifeless beside a splintered reading lectern. No blade marked their robes—only bruised, blackened palm prints over their hearts. Beside them, The Book of Inner Alchemy lies gutted, its final chapter sliced cleanly from the spine.",
        },
        {
          id: "cm-ch14-s2",
          kind: "dm-notes",
          title: "Book Hook, Crime Scene & The Order of the Immortal Lotus",
          text: "Starting Level: 12–13. Hook: Candlekeep's First Reader begs the party to recover the stolen final chapter of The Book of Inner Alchemy—which describes forbidden ki-alchemy capable of forging Gloves of Soul Catching—before the killers can complete their ritual.\n\nCrime Scene Clues: Medicine DC 14 confirms the Avowed died from lethal ki-strikes (Quivering Palm / necrotic palm technique). Investigation DC 14 discovers a dropped jade lotus bead and mud unique to the deep Cloakwood.\n\nKey NPCs & Faction:\n- Bak Mei: Ruthless, aging grandmaster of the Order of the Immortal Lotus who fears his own mortality and will sacrifice souls to achieve immortality.\n- Immortal Lotus Monks: Disciplined martial artists (use Martial Arts Adept / Assassin-Monk stats with Stunning Strike and Deflect Missiles).\n- Steel Crane / Captive Defector: A disillusioned novice held prisoner in the monastery who can reveal the secret side path into the Jagged Sanctum.",
        },
        {
          id: "cm-ch14-s3",
          kind: "handout",
          title: "Handout: Remaining Preface of Inner Alchemy",
          text: "Translated from the intact opening scroll of The Book of Inner Alchemy:\n'True immortality is born of balance, patience, and compassion. Yet beware the shadow path described in the final leaves: he who binds stolen breath into silken gauntlets commands tremendous vigor, yet poisons the lotus at its root. Never let the Jagged Sanctum's furnace be lit.'",
        },
        {
          id: "cm-ch14-s4",
          kind: "dm-notes",
          title: "Cloakwood Monastery — Stele Forest, Grounds & Quarters (K1–K5)",
          text: "- Area K1 (The Stele Forest): Misty clearing of inscribed stone pillars guarding the monastery approach. Two Immortal Lotus sentries keep watch atop the steles (Perception DC 16 to spot); nearby lies a hidden disposal pit teeming with 2 black puddings used to dissolve failed rivals.\n- Area K2 (Outer Courtyard & Training Grounds): Open flagstones where 4 Immortal Lotus disciples spar under a senior master. Stealth DC 16 lets the party skirt the perimeter roof eaves.\n- Area K3–K4 (Hall of Knowledge & Dormitories): Contains stolen Candlekeep scrolls, medicinal teas (2 potions of superior healing), and a locked cell holding a captive dissident monk who warns that Bak Mei's furnace ritual is nearly complete.\n- Area K5 (Lotus Bridge): Ornate stone walkway spanning a deep ravine leading into the central lotus-petal edifice; pressure-plate dart traps (Perception DC 15, Dex save DC 15 or 4d6 poison).",
        },
        {
          id: "cm-ch14-s5",
          kind: "dm-notes",
          title: "The Jagged Sanctum — Bak Mei Boss Fight & Rewards (K6)",
          text: "- Area K6 (The Jagged Sanctum): A circular stone chamber shaped like an opening lotus blossom, lit by an alchemical jade furnace. Grandmaster Bak Mei (CR 13–14 martial master, ~175 HP, AC 18, Multiattack with stunning/necrotic ki strikes, Evasion, high mobility, Legendary Actions) wears the newly forged Gloves of Soul Catching alongside 2 elite Lotus Disciples.\n- Tactics: Bak Mei darts across the room using Step of the Wind, targeting concentrating spellcasters with Stunning Strike and healing himself via the gloves' soul-draining strikes. Disrupting the jade furnace (Arcana DC 16 or 40 damage) strips Bak Mei's regeneration aura.\n- Rewards: Returning the stolen pages to Candlekeep earns 1,500 gp, a manual of quickness of action (or dragonhide belt), and—if the DM allows a legendary trophy—the Gloves of Soul Catching (or a cleansed, balanced version thereof). Advance to level 14.",
        },
        {
          id: "cm-ch14-map",
          kind: "dm-notes",
          title: "ASCII Map — Temple of the Immortal Lotus (Cloakwood)",
          text: [
            "       N        TEMPLE OF THE IMMORTAL LOTUS             # = Gate/Door",
            "       ^                                                 ~ = Ravine",
            "                   /-----------------\\                   ! = Dart Trap",
            "                  | K6 Jagged Sanctum |",
            "                  | (Bak Mei & Jade   |",
            "                  |  Furnace — Boss)  |",
            "                   \\--------#--------/",
            "                  ~~~~~~~~~~!~~~~~~~~~~  (K5 Lotus Bridge)",
            "  +---------------+---------+---------+---------------+",
            "  | K3 Hall of    # K2 Training       # K4 Dorms &    |",
            "  | Knowledge     | Courtyard         | Captive Cell  |",
            "  +---------------+---------#---------+---------------+",
            "                            |",
            "  [Black Pudding Pit] === [K1 Stele Forest] <=== Cloakwood Trail",
            "  Legend: K1 = Ambush pillars   K5 = Trapped bridge   K6 = Lotus Boss",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 15 — The Scrivener's Tale (Level 14)
    // =========================================================================
    {
      title: "The Scrivener's Tale",
      order: 15,
      levelRange: "14",
      location: "Candlekeep",
      description:
        "Reading the cursed manuscript The Scrivener's Tale brands the party's skin with creeping, unremovable Elvish script—the Scrivener's Mark of the imprisoned archfey known as the Princess of the Shadow Glass. Racing against the curse's escalating stages, the heroes investigate Baldur's Gate's Rillyn House and delve into the subterranean Haven of the Red Quill to break her hold.",
      sections: [
        {
          id: "cm-ch15-s1",
          kind: "read-aloud",
          title: "Scene: Ink Across Living Skin",
          text: "As your eyes trace the final stanza of The Scrivener's Tale, cold fire prickles along your forearm. Beneath your sleeve, razor-fine lines of shimmering black Elvish calligraphy bloom directly out of your skin—and a silky, amused voice purrs inside your mind: 'At last, new pages to write my freedom upon.'",
        },
        {
          id: "cm-ch15-s2",
          kind: "dm-notes",
          title: "Book Hook, The Scrivener's Mark & Baldur's Gate",
          text: "Starting Level: 14. Hook: Anyone reading or handling The Scrivener's Tale contracts the Scrivener's Mark—an expanding tattoo of Elvish verse that cannot be dispelled by Remove Curse. Over several days, it escalates through stages: whispered telepathic temptations from the Princess of the Shadow Glass, vulnerability to charm/fey magic, and eventually total mental takeover.\n\nInvestigation in Baldur's Gate: Historical records link the manuscript's author, Zyrian the Scrivener, to the noble Rillyn family in Baldur's Gate. Visiting Rillyn House introduces matriarch Yvandre Rillyn (Persuasion or Insight DC 15 overcomes her guarded suspicion); she reveals her ancestors helped Zyrian seal the treacherous archfey inside the subterranean Haven of the Red Quill beneath the city's outskirts.",
        },
        {
          id: "cm-ch15-s3",
          kind: "handout",
          title: "Handout: Stanza of the Scrivener's Mark",
          text: "Words that slowly creep across the cursed characters' wrists:\n'Bound in leather, stitched in ink, / Beneath the Red Quill's marble brink. / Speak my name and crack the glass, / Or wear my verses while seasons pass. / Four seals hold the shadow throne— / Break them all, or turn to stone.'",
        },
        {
          id: "cm-ch15-s4",
          kind: "dm-notes",
          title: "Haven of the Red Quill — Wards, Library & Caged Dragon (H1–H6)",
          text: "- Area H1–H2 (Sunken Scriptorium & Ward Gallery): Ancient buried archive guarded by 2 stone golems (or animated ink-constructs) that stand down if a PC shows the Rillyn signet or speaks Zyrian's motto (History DC 15).\n- Area H3 (The Mirror Stacks): Labyrinthine glass-walled shelves where reflections whisper false directions. Navigation requires Investigation or Survival DC 16; failure triggers an ambush by 2 shadow-fey assassins (use Gloom Weaver / Assassin stats).\n- Area H4–H5 (The Bound Vault): Contains a trapped, furious young/adult dragon (or chained fey beast) bound by Zyrian's old wards; freeing it with a truce (Persuasion DC 16) turns it into a fierce distraction against the archfey's minions, while provoking it adds a brutal fight.",
        },
        {
          id: "cm-ch15-s5",
          kind: "dm-notes",
          title: "Hall of Shadow Glass — Archfey Boss Fight & Rewards (H7)",
          text: "- Area H7 (The Hall of Shadow Glass): A dazzling cathedral of black mirrors where the Princess of the Shadow Glass manifests through a towering cracked mirror-tome. Stats: CR 15–16 Archfey (use Archfey / Warlock-Sorcerer boss ~210 HP, AC 17, Teleport through mirrors as a bonus action, Dominate Person, Crown of Stars, Psychic Scream, Legendary Resistances) aided by 2 shadow-glass doppelgangers.\n- Tactics & Breaking the Mark: The Princess tries to tempt one marked PC into shattering the central mirror to free her completely; doing so unleashes her full fury. Destroying her manifestation AND burning the anchor-quill on Zyrian's pedestal (Arcana DC 16) permanently erases the Scrivener's Mark from every PC.\n- Rewards: Yvandre Rillyn and Candlekeep award 2,500 gp, a tome of clear thought (or spellguard shield), and a ring of free action. Advance to level 15.",
        },
        {
          id: "cm-ch15-map",
          kind: "dm-notes",
          title: "ASCII Map — The Haven of the Red Quill",
          text: [
            "       N         HAVEN OF THE RED QUILL                  # = Seal Door",
            "       ^                                                 * = Glass Mirror",
            "                  +-------------------------+            = = Stairs",
            "                  | H7 Hall of Shadow Glass |",
            "                  | [* Princess Archfey *]  |",
            "                  | (Zyrian's Anchor Quill) |",
            "                  +------------#------------+",
            "                               |",
            "  +---------------+------------+------------+---------------+",
            "  | H4-H5 Bound   # H3 Mirror Stacks        # H6 Zyrian's   |",
            "  | Vault         | (Glass Labyrinth &      | Study (Lore   |",
            "  | (Caged Dragon)|  Shadow Assassins)      |  & Treasure)  |",
            "  +---------------+------------#------------+---------------+",
            "                               |",
            "                  [H1-H2 Scriptorium ===> Surface Ruins]",
            "  Legend: * = Archfey teleports between mirrors   H7 = Burn anchor quill",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 16 — Alkazaar's Appendix (Level 15)
    // =========================================================================
    {
      title: "Alkazaar's Appendix",
      order: 16,
      levelRange: "15",
      location: "Calimshan",
      description:
        "A slim addendum to legendary explorer Alkazaar's memoirs magically transports the party into the scorching Anauroch Desert to finish his last quest: escorting an ancient stone golem—the Sapphire Sentinel—across nomad-patrolled dunes to a buried Netherese necropolis, deciphering six historical murals, and defeating the trapped dracolich Zikzokrishka to recover a lost Nether Scroll.",
      sections: [
        {
          id: "cm-ch16-s1",
          kind: "read-aloud",
          title: "Scene: Wind Over Endless Dunes",
          text: "The last page of Alkazaar's Appendix flares with golden desert light. In a heartbeat, Candlekeep's cool masonry vanishes beneath blinding blue skies and howling orange sand—and twenty paces down the dune stands a towering, sapphire-inlaid stone golem, silently gesturing for you to follow toward a jagged mesa on the horizon.",
        },
        {
          id: "cm-ch16-s2",
          kind: "dm-notes",
          title: "Book Hook, Desert Trek & Key NPCs",
          text: "Starting Level: 15. Hook: Reading Alkazaar's unfinished final chapter teleports the party directly into the deep desert (Anauroch / southern wastes depending on campaign placement) beside his loyal automaton companion.\n\nKey NPCs:\n- The Sapphire Sentinel (Birtram): An ancient, sapient stone golem that cannot speak aloud and communicates through expressive hand gestures and sand-drawings (Insight DC 12 to follow complex ideas). It protects the party fiercely and knows the route to the buried Netherese necropolis.\n- Qalandar & Bedine Nomads: Desert scouts camped at an oasis; treating them with hospitality (Persuasion DC 14) earns water supplies, desert-hazard warnings, and directions around a purple worm's hunting ground.\n- Zikzokrishka: A cunning adult/ancient blue dracolich imprisoned within the necropolis crypt, obsessing over the lost Nether Scroll.",
        },
        {
          id: "cm-ch16-s3",
          kind: "handout",
          title: "Handout: Final Entry of Alkazaar's Appendix",
          text: "'My knees can no longer carry me across the sea of dunes, yet the Sapphire Sentinel waits patiently by the buried gate. Six murals inside the Mastaba tell how a Netherese prince bound a wyrm of lightning to guard the Scroll of the Sun. Whoever reads these lines with courage in their heart—walk beside the Sentinel and finish what I could not.'",
        },
        {
          id: "cm-ch16-s4",
          kind: "dm-notes",
          title: "Desert Hazards, Mastaba Entry & Mural Chamber (A1–A4)",
          text: "- Desert Crossing: Run 1–2 atmospheric desert encounters—a sudden arcane sandstorm (Con save DC 15 vs exhaustion) and an ambush by giant scorpions or a roaming purple worm (or blue dragon-cult scavengers).\n- Area A1–A2 (Buried Mastaba & Excavated Tunnel): Half-submerged sandstone pyramid. Clearing the collapsed lintel requires the Sapphire Sentinel's massive strength (or Athletics DC 20 / Disintegrate).\n- Area A3 (The Mural Chamber): Six towering relief panels depict the rise and fall of the ancient Netherese oasis, the creation of the Sapphire Sentinel, and the imprisonment of Zikzokrishka. History or Arcana DC 15 reveals a hidden sun-key recess that weakens the dracolich's necrotic wards in the crypt ahead.\n- Area A4 (Guardian Antechamber): Two mummy guardians and a trapped lightning-arc floor (Perception DC 16, Dex save DC 17 or 6d8 lightning) protect the inner vault doors.",
        },
        {
          id: "cm-ch16-s5",
          kind: "dm-notes",
          title: "Inner Crypt — Dracolich Boss Fight & Rewards (A5)",
          text: "- Area A5 (The Inner Crypt — Climax): A vaulted, pillar-lined subterranean tomb (note: cramped for a huge dragon, giving melee PCs strong positioning while making breath-weapon lines deadly!). Zikzokrishka (Adult/Ancient Blue Dracolich, Lightning Breath 12d10+ Dex save DC 19, Frightful Presence, Magic Resistance, Legendary Actions) lurks atop a mound of Netherese gold.\n- Tactics: Zikzokrishka lines up Lightning Breath down the central aisle and uses Wing Attack to scatter clustered heroes. The Sapphire Sentinel absorbs frontline blows and helps grapple/pin the dracolich if ordered. Shattering the glowing ruby phylactery tucked behind the central sarcophagus (AC 17, 50 HP) prevents Zikzokrishka from possessing another corpse.\n- Rewards: Recovering the Nether Scroll of Azumar (or planar return portal key) returns the party to Candlekeep with 4,000 gp in ancient bullion, a belt of giant strength (or cloak of arachnida), and legendary acclaim. Advance to level 16.",
        },
        {
          id: "cm-ch16-map",
          kind: "dm-notes",
          title: "ASCII Map — The Buried Netherese Mastaba",
          text: [
            "       N         BURIED NETHERESE MASTABA                # = Stone Gate",
            "       ^                                                 ! = Bolt Trap",
            "                 +---------------------------+           * = Phylactery",
            "                 | A5 Inner Crypt            |",
            "                 |   (Zikzokrishka Dracolich)|",
            "                 |   [Sarcophagus & *]       |",
            "                 +-------------#-------------+",
            "                               |",
            "                 +-------------+-------------+",
            "                 | A4 Guardian Antechamber ! |",
            "                 | (Mummies & Lightning Floor|",
            "                 +-------------#-------------+",
            "                               |",
            "                 +-------------+-------------+",
            "                 | A3 Six-Mural Chamber      |",
            "                 +-------------#-------------+",
            "                               |",
            "         [Anauroch Dunes] ===> [A1-A2 Excavated Tunnel]",
            "  Legend: * = Shatter dracolich phylactery   A3 = Sun-key mural clue",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 17 — Xanthoria (Level 16)
    // =========================================================================
    {
      title: "Xanthoria",
      order: 17,
      levelRange: "16",
      location: "Candlekeep",
      description:
        "A catastrophic fungal blight—the saprophytic plague—sweeps across the Sword Coast, leaving victims whispering the name 'Xanthoria.' Consulting a spore-crusted grimoire in Candlekeep leads the party into the subterranean Lykortha Expanse to confront Xanthoria, a tragic druid turned Lichen Lich under Zuggtmoy's sway, and face a heartbreaking choice involving her living sprite phylactery, Thunderwing.",
      sections: [
        {
          id: "cm-ch17-s1",
          kind: "read-aloud",
          title: "Scene: The Spore-Stained Grimoire",
          text: "Even behind thick glass in Candlekeep's quarantine vault, the grimoire titled Xanthoria pulses with pale, bioluminescent moss. Outside the fortress walls, bells toll for a third village stricken by the saprophytic plague—every feverish survivor muttering the same crooked syllabic name before pale mushrooms bloom along their ribs.",
        },
        {
          id: "cm-ch17-s2",
          kind: "dm-notes",
          title: "Book Hook, The Lichen Lich & Thunderwing's Tragedy",
          text: "Starting Level: 16. Hook: Candlekeep's Archmages summon the party as the Sword Coast faces an existential fungal apocalypse. Researching Xanthoria reveals she was once a compassionate archdruid whose grief and obsession drew the attention of Zuggtmoy, Demon Queen of Fungi, twisting her into an immortal Lichen Lich.\n\nThe Living Phylactery — Thunderwing: To avoid traditional necromancy, Xanthoria bound her soul into a living vessel: her own beloved sprite companion, Thunderwing. Now trapped inside the Lykortha Expanse, Thunderwing suffers immense guilt and agony—Xanthoria cannot be permanently slain until Thunderwing dies (or willingly surrenders their life-spark to shatter the bond). Play this moral climax with genuine empathy; allow heroic PCs to persuade Thunderwing gently or search for a high-level Wish/True Resurrection aftermath.",
        },
        {
          id: "cm-ch17-s3",
          kind: "handout",
          title: "Handout: Margin Confessions of Archdruid Xanthoria",
          text: "Scrawled in green-black spore ink across the grimoire's back endpaper:\n'Flesh rots; stone crumbles; only the mycelium endures forever. The Lady of Decay showed me how to shed mortality without cold bone or iron box. My dearest Thunderwing carries my spark safely within living wings. Let the cities choke on their own arrogance—the Expanse shall bloom over their ashes.'",
        },
        {
          id: "cm-ch17-s4",
          kind: "dm-notes",
          title: "Lykortha Expanse — Spore Caves, Lab & Charnel Pit (X1–X8)",
          text: "- Area X1–X3 (Outer Spore Tunnels): Damp caverns choked with glowing shelves of shelf-fungi. Stepping on bloated puffball colonies triggers toxic bursts (Con save DC 17 or 6d6 poison + poisoned condition). Patrolled by fungal-infected undead (use Beholder Zombie or Spore Servants + Shambling Mounds).\n- Area X4–X6 (Mycelial Crossroads & Charnel Pit): A reeking disposal chasm swarming with rotting hulks and myconid thralls. Stealth or flight bypasses the pit; searching the rim yields a trapped explorer's amulet of health.\n- Area X7 (Room of Experimentation): Xanthoria's horrific botanical laboratory. Investigation DC 16 uncovers notes confirming Thunderwing is the living phylactery and reveals a vial of purified antitoxin that grants advantage on saves against Xanthoria's spore aura for 1 hour.\n- Area X8 (Thunderwing's Bower): A tiny, weeping crystal-fern alcove where the corrupted sprite hides, begging the heroes to end Xanthoria's madness—even at the cost of Thunderwing's own life.",
        },
        {
          id: "cm-ch17-s5",
          kind: "dm-notes",
          title: "Grove of Horrors — Lichen Lich Climax & Epilogue (X9)",
          text: "- Area X9 (The Grove of Horrors — Final Boss): A colossal cavern dominated by towering luminous toadstools and pulsing mycelial roots. Xanthoria the Lichen Lich (CR 18–20 undead archdruid, ~240 HP, AC 17, 9th-level druid/necromancy spells including Foresight, Horrid Wilting, Blight, Wall of Thorns, Spore Cloud Aura, Legendary Actions & Resistances) fights alongside 2 fungal treants (or a beholder zombie + myconid sovereign).\n- Boss Tactics: Xanthoria uses Wall of Thorns to split the party, batters grouped heroes with Abi-Dalzim's Horrid Wilting, and regenerates rapidly via the grove's mycelial heart unless struck by radiant or fire damage.\n- Ending the Plague: Destroying Xanthoria's physical form AND severing the phylactery link through Thunderwing's sacrifice instantly withers the saprophytic plague across the Sword Coast. Epilogue Rewards: The gratitude of Candlekeep and the entire Sword Coast, a legendary boon (e.g., Staff of the Woodlands / Robe of the Archmagi), and 10,000 gp in arcane treasures.",
        },
        {
          id: "cm-ch17-map",
          kind: "dm-notes",
          title: "ASCII Map — The Lykortha Expanse",
          text: [
            "       N          THE LYKORTHA EXPANSE                   # = Spore Arch",
            "       ^                                                 ~ = Charnel Pit",
            "                  +---------------------------+          * = Phylactery",
            "                  | X9 Grove of Horrors       |",
            "                  | (Xanthoria — Lichen Lich  |",
            "                  |  & Fungal Guardians)      |",
            "                  +-------------#-------------+",
            "                                |",
            "  +---------------+-------------+-------------+---------------+",
            "  | X7 Experiment # X4-X6 Mycelial Crossroads # X8 Thunder-   |",
            "  | Lab (Notes &  |       [ ~~~ Pit ~~~ ]     | wing's Bower  |",
            "  |  Antitoxin)   +-------------#-------------+ (* Sprite)    |",
            "  +---------------+             |             +---------------+",
            "                  +-------------+-------------+",
            "                  | X1-X3 Outer Spore Tunnels |<=== Cave Mouth",
            "                  +---------------------------+",
            "  Legend: X7 = Phylactery clue   X8 = Thunderwing (*)   X9 = Final Boss",
          ].join("\n"),
        },
      ],
    },
  ];
}
