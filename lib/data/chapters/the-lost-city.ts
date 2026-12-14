import type { TemplateChapter } from "../../types";

/**
 * Full 4-chapter DM guide structure for The Lost City (B4).
 * Preserves exact canonical order (1-4), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function b4Chapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — The Desert Journey (Level 1)
    // =========================================================================
    {
      title: "The Desert Journey",
      order: 1,
      levelRange: "1",
      location: "Desert",
      description:
        "A violent desert sandstorm shatters the merchant caravan the party is escorting, stranding survivors deep in an uncharted sea of dunes. Managing dwindling water, blistering heat, shifting sink-sand, and nocturnal desert predators, the heroes follow ancient Cynidicean waystones until the weathered stone summit of a buried step-pyramid rises above the sands.",
      sections: [
        {
          id: "b4-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Swallowed by the Howling Dunes",
          text: "A wall of ochre grit erases the noon sun, turning the caravan trail into a screaming twilight. Pack camels bellow and bolt into the haze as canvas awnings tear free from their poles. When the wind finally slackens hours later, only half-buried wagon wheels and a bleached expanse of untracked dunes remain—save for a lone, jagged triangle of ancient masonry piercing the northern horizon.",
        },
        {
          id: "b4-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Sandstorm & Water Rationing",
          text: "Starting Level: 1. The opening desert sequence establishes desperation and resource scarcity so entering the mysterious pyramid feels like a necessity rather than mere curiosity.\n\nDesert Survival Rules:\n- Water Rationing: Each character requires 1 gallon of water per day (2 gallons in scorching midday heat). Going without triggers a Constitution saving throw (DC 10, increasing by +1 each consecutive dry day) or 1 level of exhaustion.\n- Heat & Heavy Armor: Marching through midday sun in medium or heavy armor imposes disadvantage on heat saves (CON DC 11) unless the party travels at dusk and dawn.\n- Navigation: Without a working compass or clear landmarks, holding course requires a Wisdom (Survival) DC 13 check per half-day; failure adds 1d4 hours of wandering and consumes extra water.\n\nPacing & Hook: Give the party just enough salvaged water for 2–3 days of march—far too little to backtrack to the last trade oasis, making the distant buried pyramid their only realistic shelter and hope for an underground spring.",
        },
        {
          id: "b4-ch1-s3",
          kind: "dm-notes",
          title: "Area A1 — The Scattered Caravan Wreckage",
          text: "The storm leaves three overturned wagons and scattered cargo half-submerged in fresh drifts:\n- Caravan Master Harim: Found pinned beneath a splintered axle (Strength DC 11 to lift). Harim suffers a broken leg and heatstroke; stabilizing him (Medicine DC 10) earns his gratitude and his Desert Log (see Handout). He confirms the main caravan is scattered or dead and urges the party to scout the stone ruin to the north for water.\n- Salvage Check: Spending 30 minutes digging through the wreckage (Investigation DC 12) uncovers 4 intact waterskins, 2 weeks of dry trail rations, 50 feet of hemp rope, 6 flasks of lamp oil, a prybar, and a bundle of 10 torches—vital dungeon-delving gear for level 1 characters.\n- Threat: A pack of 3–4 starved desert jackals or 2 giant fire beetles skulk around the dead pack mules at twilight, testing the party's combat cohesion before they march.",
        },
        {
          id: "b4-ch1-s4",
          kind: "dm-notes",
          title: "Area A2 — Shifting Dunes & Sink-Sand Hollows",
          text: "Between the wreck and the ancient road lies a mile-wide basin of loose wind-blown sand:\n- Sink-Sand Pocket: A deceptive depression of powdery silt (Passive Perception 13 or Survival DC 12 to spot). Any creature stepping in sinks waist-deep and is restrained; escaping requires a Strength (Athletics) DC 12 check or a thrown rope from allies.\n- Singing Dunes & Mirage: Heat shimmer creates the illusion of shimmering pools 300 feet off-course (Investigation DC 12 to see through). Veering toward the mirage wastes an hour and draws the party across a nest of 3 giant centipedes sheltering beneath sun-baked scrub.\n- Mysterious Watcher: On a distant ridge, sharp-eyed characters (Perception DC 14) glimpse a slender figure in bright tattered silks wearing a painted golden mask, watching silently before slipping behind a dune. Searching the crest reveals faint sandal prints heading north toward the pyramid.",
        },
        {
          id: "b4-ch1-s5",
          kind: "dm-notes",
          title: "Area A3 — The Dry Oasis & Ancient Cynidicean Waystones",
          text: "A sunken ring of dead date palms marks a long-dried cistern along an obliterated imperial highway:\n- Buried Cistern: The stone basin is choked with dry alkali crust. Digging 4 feet down (1 hour, Athletics DC 12) reveals damp mud yielding 1d4 pints of brackish water—enough to stave off collapse for one night, though foul-tasting.\n- Cynidicean Waystones: Three tilted limestone obelisks bear faded reliefs of masked dancers, a crowned king and queen, and three robed deities (History or Religion DC 13 identifies the forgotten desert empire of Cynidicea, famed for wealth and sudden disappearance centuries ago).\n- Dusk Ambush: A giant lizard or 2 giant poisonous snakes den inside the cracked cistern masonry and strike when characters lower lanterns or dig for water. Inside their burrow lies a tarnished silver bracelet (15 gp) stamped with a horned sun.",
        },
        {
          id: "b4-ch1-s6",
          kind: "dm-notes",
          title: "Area A4 — First Sighting of the Buried Step-Pyramid",
          text: "At dawn on the second day, the wind clears and reveals the upper terraces of a colossal sandstone step-pyramid emerging like a rocky island from the dunes:\n- Approach: Only the top two stepped tiers protrude above the sand sea; the lower terraces and original grand gates lie buried tens of feet below.\n- Tracks in the Grit: A Survival DC 11 check spots two distinct sets of tracks near the base—booted hobgoblin prints circling the western steps, and soft sandaled footprints climbing toward the shadowed capstone.\n- Transition: Reaching the pyramid's cool lee grants relief from midday heat and transitions directly into Chapter 2. Award milestone progress (or full survival XP) as the party prepares to ascend the capstone.",
        },
        {
          id: "b4-ch1-s7",
          kind: "handout",
          title: "Handout: Caravan Master Harim's Desert Log",
          text: "EXCERPT FROM HARIM'S SAND-SCARRED LEDGER:\n- Day 9: Compass needle spun wild past the Salt Ridge. Wells at Khesh were bone dry. Guides whisper we drifted too far west into the Dead Basin.\n- Day 11: Spotted a stranger standing atop a ridge at sunset—clad in festival silks and wearing a smiling painted mask, miles from any town. Gone when riders crested the dune.\n- Day 12: Old tales speak of Cynidicea, a golden city swallowed by wind and madness. If the sky turns copper before noon, lash the water casks double—no living soul survives a storm out here without stone overhead.",
        },
        {
          id: "b4-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Desert Route to the Buried Pyramid",
          text: [
            "        N           THE DEAD BASIN (DESERT APPROACH)      ^ = Dunes",
            "        ^                                                 * = Waystone",
            "  +------------------------------------------------------------------+",
            "  |  ^ ^ ^    +----------------+    ^ ^ ^ ^     [Watcher's Ridge]    |",
            "  |   ^ ^     | A4  PYRAMID    |      ^ ^        (Masked Scout)      |",
            "  |           |   CAPSTONE     |        ^                            |",
            "  |  ^ ^      +-------#--------+     ^ ^ ^                           |",
            "  |                  | |                                             |",
            "  |            * [Ancient Road] *      ^ ^ ^                         |",
            "  |                  | |                                             |",
            "  |  ^ ^      +------+------+        ~ ~ ~ ~                         |",
            "  |           | A3 Dry Oasis|       ~Mirage ~   (Centipede Scrub)    |",
            "  |           |  & Cistern  |        ~ ~ ~ ~                         |",
            "  |  ^ ^      +------+------+                                        |",
            "  |                  | |       +------------------+                  |",
            "  |  ^ ^ ^    +------+------+  | A2 Sink-Sand     |    ^ ^ ^         |",
            "  |           | A1 Caravan  |--|   Hollow Basin   |      ^ ^         |",
            "  |           |  Wreckage   |  +------------------+                  |",
            "  +------------------------------------------------------------------+",
            "Legend: A1 Overturned Wagons & Harim | A2 Sink-Sand & Mirage",
            " A3 Dry Cistern & Waystones | A4 Exposed Pyramid Capstone (# Entry)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Pyramid Exterior (Levels 1-2)
    // =========================================================================
    {
      title: "The Pyramid Exterior",
      order: 2,
      levelRange: "1-2",
      location: "Lost City Pyramid",
      description:
        "Climbing the sun-baked ledges of the buried step-pyramid, the heroes locate a concealed capstone entrance and descend through hollow bronze shafts into the dusty upper vaults. Amid ancient storage chambers, outer crypt guardians, and weathered reliefs, they make first contact with the bizarre, lotus-dazed masked citizens of fallen Cynidicea.",
      sections: [
        {
          id: "b4-ch2-s1",
          kind: "read-aloud",
          title: "Scene: The Capstone Above the Sands",
          text: "Warm wind whistles across broad terraces of pale limestone half-drowned in golden drift. Chiseled friezes of crowned monarchs and dancing celebrants peer through wind-scoured mortar. Near the flat summit, a dark seam cuts between two cyclopean blocks, exhaling a cool draft perfumed with old dust and faintly sweet, unfamiliar smoke.",
        },
        {
          id: "b4-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Pyramid Architecture & Masked Lotus-Eaters",
          text: "Levels: 1–2. Only Tiers 1 and 2 of the five-tier step-pyramid stand above the shifting sands. Use this chapter to introduce the eerie contrast of Cynidicea: decayed imperial grandeur paired with surreal, dream-addled survivors.\n\nThe Cynidiceans Today:\n- Centuries after Zargon's rise and the great sandstorm buried their metropolis, surviving Cynidiceans dwell below in twilight, pale-skinned and addicted to soothing lotus-blossom extracts.\n- They wear vibrant archaic robes and stylized painted masks (smiling, weeping, animal-visaged, or blank) to project moods they can scarcely muster beneath the drug's lethargy.\n- Non-aligned wanderers are rarely hostile unless provoked; they speak in hazy riddles about 'the bright days of Alexander,' 'the three old temples,' and 'the hungry god beneath the stone.'\n\nMilestone: Advance the party to level 2 once they secure the Tier 1–2 entry chambers, survive their first encounter with tomb undead or cult scouts, and learn of the rival factions deeper inside.",
        },
        {
          id: "b4-ch2-s3",
          kind: "dm-notes",
          title: "Exterior Stepped Ledges & Sand-Choked Alcoves",
          text: "Before entering the summit, cautious parties often circle the exposed exterior terraces:\n- North Relief Wall: Carved limestone panels depict three distinct deities—a bearded storm-warrior (Gorm), a swift hooded scholar (Usamigaras), and a spear-bearing harvest maiden (Madarua)—flanking a royal couple (Religion or History DC 12).\n- West Crevice & Giant Spiders: A shadowed fissure between settled masonry blocks houses 2 giant wolf spiders (or 1 giant spider) guarding the desiccated corpse of a desert prospector clutching a silver dagger, 28 gp, and a cracked spyglass.\n- South Sand-Choked Air Shaft: A bronze grate (Strength DC 14 to pry open) drops 25 feet into a dusty Tier 2 storeroom (Room 2), offering an alternate stealth entry if the party brings rope.\n- Summit Slab (Hidden Entrance): Near the top terrace lies a dead hobgoblin scout pinned by a heavy stone-mounted crossbow bolt (Investigation DC 11 reveals the sprung trigger wire; resetting or bypassing it requires Thieves' Tools DC 12). Beyond the sliding stone slab waits Tier 1.",
        },
        {
          id: "b4-ch2-s4",
          kind: "dm-notes",
          title: "Tier 1 — Hall of the Bronze Cylinders (Room 1)",
          text: "Tier 1 consists of a single 40-foot-square chamber capped by a mosaic ceiling of faded turquoise tiles:\n- Three Hollow Bronze Cylinders: Rising from floor to ceiling like massive ritual columns, each tarnished cylinder hides an inset bronze door (Perception DC 11 to spot the hairline seam). Inside each shaft runs an iron-rung ladder descending straight down into Tier 2 (Room 6).\n- Hinged Drop-Floor Trap: The flagstone directly before the central false door pivots downward under more than 60 pounds of weight (Perception DC 13 to spot scraped mortar; DEX save DC 12 to catch the lip). Failing drops the character 15 feet down a chute into Room 6 for 1d6 bludgeoning damage.\n- Tactical Note: Dropping or climbing down splits the party if they descend carelessly—reward groups who test flagstones with poles and lower a rope before committing.",
        },
        {
          id: "b4-ch2-s5",
          kind: "dm-notes",
          title: "Tier 2 — Upper Vaults & Junction Chambers (Rooms 2–6)",
          text: "The upper interior level smells of dry cedar, bat guano, and faint floral smoke:\n- Room 6 (Ladder Junction): Central stone hall where all three Tier 1 bronze ladders and the drop-chute terminate. Four arched doors lead out to the surrounding rooms. Faded frescoes show masked nobles carrying tribute down stairwells.\n- Room 2 (Rotting Storeroom): Stacked with crumbling bales of dyed silk, dried amphorae, and worm-eaten crates. Searching (Investigation DC 12) uncovers 3 sealed jars of preserved spiced wine (10 gp each) and a nest of 4 giant rats.\n- Rooms 3–4 (Abandoned Attendant Quarters): Collapsed wooden cots, shattered alabaster lamps, and a swarm of aggressive giant bees (or stirges) clinging to a cracked ceiling vent.\n- Room 5 (Outer Burial Alcove): A sealed stone sarcophagus bearing a minor Cynidicean priest. Disturbing the gilded bronze collar (40 gp) animates 2 skeletons and a lesser tomb guardian (use a weakened mummy or zombie with rotting linen wrap; vulnerable to fire). A descending stairwell on the east wall leads down toward Tier 3.",
        },
        {
          id: "b4-ch2-s6",
          kind: "dm-notes",
          title: "First Contact — Masked Cynidiceans & Cult Scouts",
          text: "As the party explores Tier 2, stage two contrasting social/combat encounters to foreshadow the pyramid's politics:\n- The Wandering Lotus-Eaters: Three Cynidiceans in moth-eaten festival robes wearing smiling porcelain masks drift down the hall carrying a smoking brass censer. They greet the PCs in archaic accents as 'newly arrived guests of the court.' A Persuasion or Insight DC 12 check draws out vital clues: fresh water lies far below in the underground lake, three masked orders shelter on the next tier down, and black-robed priests hunt stragglers for 'the One-Eyed Lord.'\n- Cult of Zargon Patrol: Shortly after, 2 hooded Zargon cultists and a masked cult rogue (or acolyte) arrive to herd the lotus-eaters back below. Intervening wins the terrified wanderers' gratitude—one slips the party a tarnished brass token bearing an owl sigil (useful with the Magi of Usamigaras in Chapter 3)—and alerts the heroes that an organized evil rules the depths.",
        },
        {
          id: "b4-ch2-s7",
          kind: "handout",
          title: "Handout: Inscription on the Pyramid Capstone",
          text: "TRANSLATED FRIEZE ABOVE THE SUMMIT SLAB:\n'Under the watchful spears of Gorm, the clever lantern of Usamigaras, and the green sheaf of Madarua, King Alexander and Queen Zenobia raised this crown of stone above golden Cynidicea. Let the righteous ascend in peace; let the profane—'\n[Here the ancient chiseling is brutally defaced with iron picks. Scratched deeply over the shattered names is a crude, single-eyed skull crowned by one jagged black horn.]",
        },
        {
          id: "b4-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Pyramid Capstone & Upper Entry (Tiers 1–2)",
          text: [
            "        N           PYRAMID CAPSTONE & TIER 2              # = Door",
            "        ^           (Cross-Section / Split Plan)           O = Shaft",
            "  +-------------------------+       +-------------------------------+",
            "  | TIER 1 (Capstone Roof)  |       | TIER 2 (Upper Vaults)         |",
            "  |  [Dead Hobgoblin/Trap]  |       | +-------+ +-------+ +-------+ |",
            "  |          |              |       | | R2    # | R3    | | R4    | |",
            "  |   +------#------+       |       | |Store  | |Quarter# |Bees   | |",
            "  |   | R1 Bronze   |       |       | +---#---+ +---#---+ +-------+ |",
            "  |   |  (O) (O) (O)|=================> (O) R6 Ladder Junction      |",
            "  |   | [Drop Trap] |       |       | +---#---+ +-------#---------+ |",
            "  |   +-------------+       |       | | R5    | | [E] East Stairs | |",
            "  |  [W] Spider Crevice     |       | |Crypt  | |  === Down to T3 | |",
            "  |  [S] Sand Air-Shaft ----+-------+>+-------+ +-----------------+ |",
            "  +-------------------------+       +-------------------------------+",
            "Legend: R1 Bronze Cylinders (O) -> R6 Junction | R2 Storeroom (Air Shaft)",
            " R3-R4 Quarters/Hazards | R5 Outer Crypt | === Stairs to Tier 3",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — The Upper Pyramid Levels (Levels 2-3)
    // =========================================================================
    {
      title: "The Upper Pyramid Levels",
      order: 3,
      levelRange: "2-3",
      location: "Pyramid Interior",
      description:
        "Descending into Tiers 3 through 5, the party enters a living dungeon caught in a cold war. Beyond the mechanical Revolving Passage lie the hidden enclaves of three rival masked orders—the Brotherhood of Gorm, the Magi of Usamigaras, and the Warrior Maidens of Madarua—the haunted royal tombs of King Alexander and Queen Zenobia, and the Cult of Zargon's fortified outposts guarding the secret descent to the subterranean city.",
      sections: [
        {
          id: "b4-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Masks in the Torchlight",
          text: "The air turns cool and still, heavy with candle wax, wet mortar, and a faint metallic tang. Ahead, a circular stone corridor shudders with the deep rumble of hidden counterweights turning behind the walls. From a carved archway, two figures step into view—cloaked in crimson and steel, their faces hidden behind stern, bearded masks of hammered gold.",
        },
        {
          id: "b4-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Faction Cold War & Sandbox Hub",
          text: "Levels: 2–3. Tiers 3–5 form the heart of the classic sandbox. Rather than clearing every room by brute force, encourage the party to negotiate with the three Old God resistance factions while probing the royal crypts and undermining Zargon's priesthood.\n\nCore Dynamic:\n- All three resistance orders want to overthrow the Cult of Zargon and cure Cynidicea's lotus stupor, yet centuries of mistrust keep them divided.\n- The Cult of Zargon actively sows discord among them using spies, bribed hobgoblin mercenaries, and mind-clouding narcotics.\n- Safe Havens: Earning the trust of any faction grants safe long rests, clean water, torch resupply, and local lore—critical for a level 2–3 party cut off from civilization.",
        },
        {
          id: "b4-ch3-s3",
          kind: "dm-notes",
          title: "Tier 3 — The Revolving Passage & Faction Enclaves (Rooms 13–24)",
          text: "Tier 3 is built around an ingenious mechanical hub separating the three surviving orders:\n- The Revolving Passage (Center Hub): A 40-foot corridor mounted on a stone turntable driven by hidden water-and-lead counterweights. Both ends hold a panel of 8 numbered bronze buttons matching wall plaques in the eight spoke corridors. Pressing a button rotates the passage clockwise to align with that numbered corridor (Investigation DC 13 reveals the pattern; jamming it takes a crowbar and Athletics DC 15).\n- Brotherhood of Gorm (Rooms 14–16, East Enclave): Militant, lawful warriors wearing stern bearded gold masks. Led by a resolute commander who respects martial courage (Persuasion DC 12 for fighters/paladins). They favor direct assault on the Cult and distrust the Magi's secrecy.\n- Magi of Usamigaras (Rooms 18–20, North Enclave): Arcane scholars, thieves, and healers wearing smooth, expressionless mosaic masks. Pragmatic and lore-hungry; they trade healing potions, identify scrolls, and share historical records of Zargon's horn if the party brings them relics from Tier 4.\n- Warrior Maidens of Madarua (Rooms 21–24, West Enclave): Disciplined female fighters and clerics wearing polished silver-bronze masks. Strategic and fiercely independent; they clash with Gorm's rigidity but respect clever scouts who weaken cult patrols without wasting lives.",
        },
        {
          id: "b4-ch3-s4",
          kind: "dm-notes",
          title: "Tier 4 — Royal Tombs of King Alexander & Queen Zenobia (Rooms 25–40)",
          text: "Tier 4 houses the funerary chambers of Cynidicea's golden-age court, guarded by ancient wards and restless dead:\n- Room 25 (Nobleman's Burial Chamber): Lavish frescoed crypt with gilded urns. Disturbing the sealed chest without disarming the poisoned needle latch (Investigation DC 13, Thieves' Tools DC 13) triggers a CON save DC 12 (2d4 poison damage).\n- Room 25a (Apparitions of Alexander & Zenobia): Pale, regal ghosts of the ancient monarchs manifest amid phantom court music. They do not attack unless their resting place is desecrated; instead, they lament Cynidicea's fall, warn that 'the horned eater below cannot die by blade alone,' and point devout or respectful heroes toward the hidden royal vault.\n- Royal Crypts & Guardians (Rooms 28–38): Winding funerary halls patrolled by 3–4 ghouls, animated armor, and a Pyramid Mummy guarding the ceremonial Crown of Cynidicea and a silvered *+1 shortsword* (or *+1 mace*). Fire vulnerability and narrow crypt doors reward smart choke-point tactics.\n- Secret Passage (Room 40): Behind a relief of a weeping sun (Perception DC 14) lies a narrow spiral stair bypassing Tier 5's main guard post.",
        },
        {
          id: "b4-ch3-s5",
          kind: "dm-notes",
          title: "Tier 5 — Buried Grand Entrance, Gambling Den & Cult Outposts (Rooms 41–58)",
          text: "The lowest tier inside the pyramid marks the frontier between the resistance and Zargon's domain:\n- Room 41 (Buried Main Entrance): Colossal bronze double doors completely sealed from outside by tons of desert sand. Peeking through mortar cracks confirms no exit back to the surface lies here.\n- Room 48 (The Gambling Room): A raucous chamber lit by smoking oil lamps where 5–6 hobgoblin mercenaries and off-duty cult toughs throw knucklebones for stolen coins. Clever parties can disguise themselves or gamble (Deception or Gaming Set DC 13), but winning more than 50 gp provokes the resident Zargon priest, **Darius**, who claims the pot as 'tithe for the Returner' and signals reinforcements.\n- Rooms 51–56 (Cult Outpost & Shrine): Guarded by Zargon Cult Fanatics and a Masked Cult Priest conducting blood-lotus rites. Freeing 2–3 bound Cynidicean prisoners held here wins immediate favor with all three Tier 3 factions.\n- Room 50 (Secret Descent to Kato Cynidicea): Concealed behind a pivoting stone altar carved with tentacles (Investigation DC 13, or revealed by any allied faction). A broad, torch-bracketed stairway plunges deep beneath the pyramid's foundation into the Underground City.",
        },
        {
          id: "b4-ch3-s6",
          kind: "dm-notes",
          title: "Faction Diplomacy, Alliances & Milestone Progression",
          text: "Uniting the Factions:\n- Each enclave offers a concrete test of loyalty: Gorm asks the party to clear the undead from a Tier 4 crypt; Usamigaras seeks an obsidian lore tablet from the royal library alcove; Madarua requests proof of the Cult's supply line in Tier 5.\n- Completing at least one favor secures an allied escort of 2–4 faction fighters or a healer for the descent into Chapter 4. Brokering a truce between two rival orders (Persuasion DC 15, lowered to DC 12 with proof of Cult sabotage) triggers a coordinated diversion against the Temple of Zargon later.\n- Milestone: Advance the party to level 3 once they uncover the secret descent in Room 50 and either forge a faction alliance or defeat the Tier 5 cult outpost.",
        },
        {
          id: "b4-ch3-s7",
          kind: "handout",
          title: "Handout: Cynidicean Masked Faction Primer",
          text: "SCRIBE'S FIELD GUIDE TO THE PYRAMID ORDERS:\n1. BROTHERHOOD OF GORM — Gold bearded masks, crimson cloaks. Storm & justice warriors. Respect boldness and direct oaths; suspicious of trickery.\n2. MAGI OF USAMIGARAS — Smooth mosaic masks, indigo robes. Scholars, healers, and scouts. Value ancient relics, scrolls, and quiet bargains.\n3. WARRIOR MAIDENS OF MADARUA — Silver-bronze masks, emerald trim. Disciplined spearmen and clerics. Respect tactical skill and hatred of Zargon.\n4. CULT OF ZARGON — Hooded black vestments, single-horned pendants. Fanatics who drug the populace and drag captives down to the Temple below.",
        },
        {
          id: "b4-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Upper Pyramid Interior (Tiers 3–5)",
          text: [
            "        N           UPPER PYRAMID (TIERS 3–5)              # = Door",
            "        ^                                                  = = Stairs",
            "  +---------------------------+     +------------------------------+",
            "  | TIER 3 (Faction Enclaves) |     | TIER 4 (Royal Tombs 25–40)   |",
            "  |       +-----------+       |     | +----------+    +----------+ |",
            "  |       | [U] Magi  |       |     | | 25 Noble #====# 25a King | |",
            "  |       |Usamigaras |       |     | | Crypt    |    | & Queen  | |",
            "  |       +-----#-----+       |     | +----#-----+    +----#-----+ |",
            "  | +-----+  +-----+  +-----+ |     | +----------+    +----------+ |",
            "  | |[M]  #==| RP  |==# [G] | |     | | 28-38    #----# 40 Secret| |",
            "  | |Maid |  |Revol|  |Gorm | |     | | Mummy    |    | == Down  | |",
            "  | +-----+  +-----+  +-----+ |     | +----------+    +----------+ |",
            "  +------------===------------+     +------------------------------+",
            "  +----------------------------------------------------------------+",
            "  | TIER 5: [41 Sand-Blocked Gate]--#[48 Gambling Den]--#[51 Cult] |",
            "  |                                          |                     |",
            "  |                           [50 Secret Altar ===> LOWER CITY]    |",
            "  +----------------------------------------------------------------+",
            "Legend: RP Revolving Passage | [G]/[U]/[M] Faction Enclaves",
            " 25a Royal Ghosts | 48 Gambling Room (Darius) | 50 Descent to City",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — The Lower City of Cynidicea (Level 3)
    // =========================================================================
    {
      title: "The Lower City of Cynidicea",
      order: 4,
      levelRange: "3",
      location: "Cynidicea",
      description:
        "Beyond Room 50 lies Kato Cynidicea—the vast subterranean cavern holding the surviving masked populace, an underground lake, bioluminescent fungal farms, and narcotic lotus gardens. Rallying faction allies to breach the black-stone Temple of Zargon, the heroes confront the immortal, one-eyed horror Zargon the Returner and must sever and destroy its regenerating horn in the burning Eye of Zargon.",
      sections: [
        {
          id: "b4-ch4-s1",
          kind: "read-aloud",
          title: "Scene: The Lantern-Lit Cavern of Cynidicea",
          text: "The descending stair opens onto a breathtaking subterranean vault. Pale blue luminescence from giant mushroom groves paints crumbling marble colonnades and silent terraced plazas. Beyond a still black lake, slow ritual drums echo from a towering ziggurat of obsidian stone, while sweet purple smoke drifts through avenues thronged with brightly masked, sleepwalking figures.",
        },
        {
          id: "b4-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Subterranean Sandbox & Endgame Scaling",
          text: "Level: 3 (expandable for higher-level campaigns). Kato Cynidicea is a living underground ruin where stealth, disguise, and allied distraction are far deadlier than kicking down the Temple's front doors.\n\nScaling Zargon for Level 3 vs. Higher-Level Parties:\n- Classic B4 Intention: Zargon is an ancient, near-mythic aberration. A level 3 party should NOT trade blows with a full-power CR 10+ titan in a straight slugfest. Give them tactical leverage: allied faction archers pinning cultists, collapsing temple pillars, sacred Old God blessings (+1d4 radiant damage or advantage vs. fear), and the Horn-Severing mechanic (see Boss Tactics).\n- Higher-Level Play: If continuing into levels 5–9, run Zargon at full aberrant might with legendary tentacle sweeps and high-level Zargon Cult Priests.",
        },
        {
          id: "b4-ch4-s3",
          kind: "dm-notes",
          title: "City Districts — Lake, Lotus Gardens & Fungal Caverns (Areas A–G)",
          text: "The subterranean city stretches around a central freshwater basin fed by deep aquifer channels:\n- Area A (Underground Lake & Stone Docks): Clear, icy water teeming with blind cave fish—the city's sole water supply. Rotted skiffs can ferry a stealth team across to the Temple's rear steps (Stealth DC 12).\n- Area C (Alexander Way & Zenobia Street): Crumbling marble villas occupied by pale, masked Cynidiceans drifting in lotus-induced revelry. Blending in requires wearing spare masks and robes (Deception DC 11); starting open brawls draws cult enforcers within 1d4 rounds.\n- Area F (Lotus Gardens & Fungal Caverns): Terraced caverns lit by phosphorescent fungi where slave-laborers harvest edible mushrooms and narcotic purple lotus pods. Hazards: 2 shriekers alert nearby patrols if approached carelessly, and a patch of violet fungi plus drifting spore clouds (CON save DC 12 or poisoned and slowed for 1 minute).\n- Area G (Goblin Raider Caves): Damp side-tunnels along the eastern shore housing 6–8 goblins allied with the Cult, who snatch stray citizens and guard a stash of stolen caravan goods (65 gp, 2 potions of healing).",
        },
        {
          id: "b4-ch4-s4",
          kind: "dm-notes",
          title: "The Temple of Zargon & Sacrificial Cells (Area K / Room 58)",
          text: "Dominating the southern cavern stands a stepped black-stone ziggurat stained with soot and old incense:\n- Outer Colonnade: Patrolled by 4 Zargon Cult Fanatics. If the party brokered a faction truce in Chapter 3, warriors of Gorm and Madarua stage a loud feint at the grand steps, drawing half the guards away.\n- Barred Sacrificial Cells: Iron-grated pits along the western nave hold 6 terrified Cynidicean captives (including a missing Magus of Usamigaras). Picking the corroded locks (Thieves' Tools DC 13) frees grateful allies who know the secret rear stair into Zargon's lair.\n- Inner Sanctum & High Priest Darius: Before the cavernous descent to the monster's pit, High Priest Darius (or a Masked Cult Priest) and 2 acolytes chant beside a bronze brazier of burning lotus. Disrupting the chant before round 3 prevents Darius from summoning a slime-coated cult guardian or bolstering Zargon with dark vitality.",
        },
        {
          id: "b4-ch4-s5",
          kind: "dm-notes",
          title: "Zargon's Lair & Boss Tactics — The Regenerative Horn",
          text: "Beneath the Temple altar lies a cavernous, slime-slick pit reeking of ozone and decay—the lair of **Zargon the Returner** (a 35-foot cyclopean, reptilian horror crowned by a single jagged black horn, with tentacle-tipped limbs and a trail of corrosive gray slime):\n- Environmental Hazards: Gray slime trails count as difficult terrain (DEX save DC 12 or prone and 1d4 acid damage). Collapsed marble columns offer partial cover against tentacle sweeps.\n- Combat Behavior: Zargon lashes with 2–3 writhing tentacles (grapple DC 13), bites grappled foes, and focuses its glowing single eye on spellcasters. At the start of each round, Zargon regenerates HP relentlessly—even dropping it to 0 HP only forces it into a brief dormant stupor while its flesh knits back together.\n- Winning Condition — The Horn: Characters who read the Hieroglyphic Warning (or succeed on Arcana/Nature DC 14) realize the black forehead horn is the anchor of its immortality. Once Zargon is staggered (below half HP or knocked prone/restrained), targeted strikes against the horn (AC +2, or Athletics/Sleight of Hand DC 14 with a magical or silvered blade/axe) can sever it after dealing 25–35 cumulative damage to the horn.\n- The Eye of Zargon (Area E): Beyond a glowing fissure behind the lair yawns a caustic volcanic vent—the Eye of Zargon. Casting the severed black horn into the searing magma permanently incinerates Zargon's essence, causing the titan's body to dissolve into harmless gray ash.",
        },
        {
          id: "b4-ch4-s6",
          kind: "dm-notes",
          title: "Treasure Hoard, Epilogue & Campaign Outcomes",
          text: "Victory & Aftermath:\n- Zargon's Hoard: Amid ancient tribute piled in the lair rest 2,400 gp in antique Cynidicean coinage, jeweled ceremonial masks (450 gp total), a *+1/+2 enchanted spear* (scale to party tier), gleaming *+1/+2 chain mail*, and a **Cursed Scroll of the Returner** (Arcana DC 14 warns that reading it aloud transforms the reader into a miniature Zargon—hand to the Magi for safe sealing).\n- Rebuilding Cynidicea: With Zargon destroyed and the lotus braziers extinguished, the haze lifts over the coming weeks. The surviving orders (Gorm, Usamigaras, and Madarua) form a fragile council to restore the city—or crown an adventurer who recovered King Alexander's regalia.\n- Return to the Surface: Beyond the northern aquifer cavern lies a dry, ancient caravan tunnel climbing to a canyon pass twenty miles from the nearest desert trade road, concluding the campaign with fresh supplies and lasting renown.",
        },
        {
          id: "b4-ch4-s7",
          kind: "handout",
          title: "Handout: Hieroglyphic Warning of Zargon's Horn",
          text: "CHARCOAL RUBBING FROM AN OBSIDIAN TABLET (MAGI ARCHIVE):\n'Hear the last testament of the High Chronicler before the sands close over us. Three times the champions of Alexander slew the One-Eyed Eater, and three times its ruined flesh crawled whole from the pit. Its immortal heart beats not in its chest, but in the single black horn crowning its brow. Strike the horn free when the beast staggers, and cast that cursed spire into the burning volcanic Eye behind its lair—only fire from the earth's core ends Zargon forever.'",
        },
        {
          id: "b4-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Lower Underground City & Temple of Zargon",
          text: [
            "        N         KATO CYNIDICEA (UNDERGROUND CITY)        ~ = Lake",
            "        ^                                                  # = Gate",
            "  +------------------------------------------------------------------+",
            "  |  [50 Stairs from Pyramid]       +-------------------+            |",
            "  |            ===                  | F Fungal Caverns  |            |",
            "  |             |                   |  & Lotus Gardens  |            |",
            "  |   +---------+---------+         +---------#---------+            |",
            "  |   | C Masked Quarters |                   |                      |",
            "  |   | (Alexander Way)   |    ~~~~~~~~~~~~~  |   +-------------+    |",
            "  |   +---------#---------+   ~~ A Lake    ~~ |   | G Goblin    |    |",
            "  |             |             ~~  & Docks  ~~-+---#  Raider     |    |",
            "  |             |              ~~~~~~~~~~~~~      |  Caves      |    |",
            "  |             |                    |            +-------------+    |",
            "  |   +---------+--------------------+------+                        |",
            "  |   | K  TEMPLE OF ZARGON (Cells & Altar) |                        |",
            "  |   +-----------------#-------------------+                        |",
            "  |                     |                                            |",
            "  |         +-----------+-----------+       +-------------------+    |",
            "  |         | Z  ZARGON'S LAIR      #=======# E Eye of Zargon   |    |",
            "  |         |   (Slime & Hoard)     |       |   (Volcanic Pit)  |    |",
            "  |         +-----------------------+       +-------------------+    |",
            "  +------------------------------------------------------------------+",
            "Legend: 50 Entry Stairs | A Lake | C Masked City | F Lotus/Fungi",
            " G Goblins | K Temple of Zargon | Z Zargon's Lair | E Volcanic Eye",
          ].join("\n"),
        },
      ],
    },
  ];
}
