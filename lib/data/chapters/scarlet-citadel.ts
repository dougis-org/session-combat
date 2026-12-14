import type { TemplateChapter } from "../../types";

/**
 * Full 8-chapter DM guide structure for Scarlet Citadel (SC, Kobold Press Midgard 5e).
 * Preserves exact canonical order (1-8), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function scChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — The Ruined Keep (Levels 1-2)
    // =========================================================================
    {
      title: "The Ruined Keep",
      order: 1,
      levelRange: "1-2",
      location: "Redtower, Scarlet Citadel",
      description:
        "From the frontier logging village of Redtower, the party ventures to the shattered surface ruins of the Scarlet Citadel—once Redstone Castle, raised centuries ago by House Holzanger atop converging ley lines. Clearing the overgrown bailey, harpy-nested belltower, and crumbling gatehouse uncovers the unsealed descending stair into the vast subterranean complex below.",
      sections: [
        {
          id: "sc-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Red Stone Against the Grey Woods",
          text: "Morning mist clings to the timber roofs of Redtower as you follow the rutted quarry track north into the pines. Ahead, jagged teeth of rust-red masonry jut above the treeline like a broken crown. Cold air exhales from a collapsed archway beneath the old gatehouse, carrying the tang of wet iron, woodsmoke, and something older humming faintly through the soles of your boots.",
        },
        {
          id: "sc-ch1-s2",
          kind: "dm-notes",
          title: "Redtower Base Village, Ecology & Milestones",
          text: "Starting Level: 1. Tone: Classic old-school mega-dungeon crawl with resource management, retreat-and-resupply loops, and reactive dungeon ecology.\n\nRedtower Hub (Safe Haven & Staging Ground):\n- The Cage Tavern & Inn: Named for its dramatic curved roof-ribs resembling a giant beast's ribcage. Run by sturdy frontier folk who trade hot stew, local rumors, and rumors of vanished treasure-hunters.\n- Konrad the Retired Battlemage: Eccentric local arcanist who sells questionable curios alongside genuine spell scrolls, identifies odd relics for a fee, and knows fragments of House Holzanger's history.\n- Town Watch & Woodcutters: Report strange lights rising from the ruins at dusk and small, hooded scavengers raiding outlying smokehouses.\n\nMega-Dungeon Ecology Rule (Restocking): Every time the party retreats to Redtower for a long rest, track elapsed days. Leaving the ruins unguarded for 2+ days allows Upper Dungeon patrols (goblinoid scouts or cult lookouts) to re-barricade the gatehouse, reset simple snare traps, or post watchers at the stairwell.\n\nMilestones: Advance to level 2 after securing the surface courtyard, defeating or driving off the belltower threat, and opening the sealed descent into the Upper Dungeons.",
        },
        {
          id: "sc-ch1-s3",
          kind: "dm-notes",
          title: "Surface Ruins — Gatehouse, Bailey & Belltower (Areas R1–R4)",
          text: "- Area R1 (Shattered Gatehouse): Fallen red-sandstone lintels create narrow chokepoints. A tripwire bell strung by goblinoid scouts spans the inner arch (Perception DC 12; Thieves' Tools DC 12 to disarm). Alerting it draws 2 goblin lookouts firing from arrow slits with three-quarters cover.\n- Area R2 (Overgrown Outer Bailey): Knee-high brambles (difficult terrain) conceal an uncovered 20-foot well shaft (Perception DC 13; Dex save DC 12 or fall for 2d6 bludgeoning). Fresh drag marks lead from the well toward the ruined chapel.\n- Area R3 (Belltower Perch): Three stories of cracked stone stairs spiral up to a rusted bronze bell. Two harpies (or 1 harpy and 2 blood hawks for a level-1 party) nest in the rafters, using luring song to draw climbers onto a rotten landing (Dex save DC 12 or drop 15 ft.). Their nest holds 45 gp, a silver Holzanger signet ring, and a potion of healing.\n- Area R4 (Collapsed Stables & Cistern): Rainwater pools around rusted iron troughs. Two giant centipedes and a stirge cluster hide in the rafters; inspecting the cistern grate (Investigation DC 14) reveals a narrow drainage culvert that bypasses the main crypt door into Area R6.",
        },
        {
          id: "sc-ch1-s4",
          kind: "dm-notes",
          title: "Ruined Chapel, Crypt Threshold & Boss Tactics (Areas R5–R6)",
          text: "- Area R5 (Desecrated Chapel of House Holzanger): Toppled pews surround a cracked basalt altar bearing a faded crimson sunburst. A Religion or History check (DC 13) recalls that Baron Gerhardt Holzanger built this keep over a ley-line nexus before the family's dark sorceries drew ruin upon them.\n- Area R6 (The Sealed Descent): Heavy bronze doors inlaid with oxidized ley-line glyphs bar the wide stair down. Opening them requires either pressing the Holzanger signet ring from R3 into the recess, solving the triad latch (Investigation DC 14), or forcing the corroded bolts (Athletics DC 16, loud enough to alert guards below).\n- Climax Encounter: A goblin boss (skirmisher with scimitar and shortbow), 3 goblin raiders, and a chained shadow mastiff pup (reskinned wolf with darkvision) stage a defensive ambush behind overturned stone slabs when the doors groan open.\n- Tactics & Loot: The goblins focus fire on torchbearers and retreat down the stair if reduced to half numbers, warning the Upper Dungeons. Defeating them secures the upper staging room and yields 75 gp, a map scrap sketching the first corridor of Level 1, and two vials of alchemist's fire.",
        },
        {
          id: "sc-ch1-s5",
          kind: "handout",
          title: "Handout: Rumors Chalked at The Cage Tavern",
          text: "OVERHEARD BY THE HEARTH IN REDTOWER:\n1. 'Old Baron Holzanger didn't build Redstone Castle to guard the road—he built it to cork whatever hums beneath the hill.'\n2. 'Three Zobeck sellswords went past the gatehouse last tenday. Only their pack mule came back, trembling and smelling of vinegar and ozone.'\n3. 'Watch the belltower at twilight. Something with a sweet voice and sharp talons drops stones on anyone carrying a bright lantern.'\n4. 'Konrad swears a silver signet from the ruins still opens the bronze cellar doors—if you don't mind what waits on the other side.'",
        },
        {
          id: "sc-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — The Ruined Keep (Surface Level)",
          text: [
            "        N           SCARLET CITADEL — SURFACE RUINS",
            "        ^",
            "                  +------------+        +------------+",
            "                  | R3 Bell-   |        | R5 Chapel  |",
            "                  |   tower    |        | (Altar)    |",
            "                  | (Harpies)  |        +-----#------+",
            "                  +-----#------+              |",
            "                        |               +-----+------+",
            "    +------------+------+-------+-------+ R6 Sealed  |",
            "    | R4 Stables |  R2 Outer    |       | Descent (=)|",
            "    | & Cistern  #   Bailey     #-------+  (To Lv 1) |",
            "    |  (~~Well)  |  [Brambles]  |       +------------+",
            "    +------------+------#-------+",
            "                        |",
            "                 +------+------+",
            "                 | R1 Gatehouse|  (Tripwire & Slits)",
            "                 +------#------+",
            "                        |",
            "               (Track to Redtower)",
            "",
            "Legend: # = Door/Arch   = = Stairs Down   ~~ = Water/Cistern",
            "        R1-R6 = Surface Ruin Areas",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Upper Dungeons (Levels 2-4)
    // =========================================================================
    {
      title: "The Upper Dungeons",
      order: 2,
      levelRange: "2-4",
      location: "Scarlet Citadel",
      description:
        "Beneath the ruined keep lie the sprawling Upper Dungeons—ancient crypts, holding cells, and alchemical containment halls now contested by Void cultists bearing the legacy of Zobeck's fallen House Stross, opportunistic goblinoid scavengers, restless undead, and predatory gelatinous oozes loosed from cracked incubator vats.",
      sections: [
        {
          id: "sc-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Damp Flagstones and Sour Stone",
          text: "The broad stone stairs end in a vaulted vestibule where moisture beads along crimson-veined marble. To the east, faint scratching and muffled whispers echo behind rusted cell bars. Ahead, a wide corridor gleams unnaturally clean—not a speck of dust, bone, or cobweb clings to the flagstones, and the air carries a sharp, vinegary sting.",
        },
        {
          id: "sc-ch2-s2",
          kind: "dm-notes",
          title: "Faction Dynamics, Restocking & Milestones",
          text: "Recommended Levels: 2–4. Tone: Classic dungeon exploration with competing factions, deadly oozes, and tactical chokepoints.\n\nCompeting Factions:\n- Stross Void Cultists: Fanatics aligned with the banished House Stross of Zobeck, serving the citadel's deeper masters. Led on this level by Lieutenant Cagoth-ze, an early-warning coordinator who dispatches messengers downward if intruders prove formidable.\n- Goblinoid Scavengers: Driven into the western crypts by the cultists; willing to barter safe passage or trap locations if bribed with food, steel, or promises to clear out the cultists (Persuasion DC 13).\n- Unaligned Hazards: Animated torture implements in the Gaoler's Annex, wandering shadows in the Holzanger family niches, and escaped oozes patrolling the central corridors.\n\nDynamic Shifts Between Visits: If the party clears the goblinoids but leaves the cultists intact, Cagoth-ze fortifies the Entry Hall (U1) with wooden pavises and oil flasks on the next visit. Conversely, defeating Cagoth-ze emboldens the oozes to expand into the cultists' barracks.\n\nMilestones: Advance to level 3 after surviving the Ooze Incubator wing and breaking the crypt undead; advance to level 4 after defeating or routing Cagoth-ze and unlocking the descent to the Arcane Scriptorium.",
        },
        {
          id: "sc-ch2-s3",
          kind: "dm-notes",
          title: "Entry Crypts, Gaoler's Annex & Ooze Halls (Areas U1–U4)",
          text: "- Area U1 (Vestibule & Guard Post): Two Stross cultists crouch behind a low rubble barricade with hooded lanterns. If combat goes poorly, one bolts east to warn Area U5.\n- Area U2 (Holzanger Family Crypts): Twelve limestone alcoves line the hall. Disturbing the gilded ossuaries without speaking a ward of respect awakens 3 shadows that slip out of the stonework to target characters carrying light sources. A hidden catch behind the seventh niche (Investigation DC 14) reveals a +1 silvered shortsword and 60 gp.\n- Area U3 (Upper Gaoler's Annex): A grim chamber of iron racks, hanging cages, and rusted shackles. Two animated iron pincers (reskinned flying swords dealing piercing/grapple) and a skeleton warden animate if anyone crosses the central grate. One cage holds a surviving Redtower trapper (Maren) who knows the safe path around the slime corridor.\n- Area U4 (Ooze Incubator Corridor): Cracked glass vats leak pale digestive slime. A gelatinous cube silently fills the 10-foot-wide northern passage (Perception DC 15 to spot suspended coins and a brass key floating in mid-air). Two gray oozes lurk near a corroded iron chest holding a Potion of Gelatinous Form (lets the drinker squeeze through 1-inch gaps for 10 minutes).",
        },
        {
          id: "sc-ch2-s4",
          kind: "dm-notes",
          title: "Cult Barracks, Cagoth-ze's Sanctum & Tactics (Areas U5–U6)",
          text: "- Area U5 (Stross Cult Watchroom): Cot rows, Void-rune banners, and a brazier burning bitter black incense. Four cultists and 1 cult acolyte drill here; a locked footlocker (Thieves' Tools DC 14) holds ciphered dispatches and 110 gp.\n- Area U6 (Cagoth-ze's Command Chamber): A vaulted audience room guarding the spiral stair down to the Arcane Scriptorium. Cagoth-ze (cult fanatic with misty step and a wicked bronze dagger) is flanked by 2 cultist bodyguards and a bound steam mephit trapped in a brass censer.\n- Tactics: Cagoth-ze shatters the censer on round 1 to create a steam cloud (heavily obscured), then uses misty step to stay behind stone pillars while casting hold person and inflict wounds. If dropped below 12 HP, Cagoth-ze attempts to ring an iron alarm-chain leading down to Level 2 (Athletics DC 13 or severing the chain stops the signal).\n- Treasure & Clues: Cagoth-ze carries the Scriptorium pass-token (an octagonal copper disk), a scroll of lesser restoration, and a sealed wax order referencing 'the living ink of the lower shelves' and 'tribute for the Ironcrag dead.'",
        },
        {
          id: "sc-ch2-s5",
          kind: "handout",
          title: "Handout: Intercepted Stross Cult Dispatch",
          text: "TO BROTHER CAGOTH-ZE — UPPER WATCH:\nKeep the surface stairs quiet. Redtower woodcutters have been poking near the chapel again. Feed any strays to the vats in Corridor Four—the cube has grown sluggish since the goblins stopped wandering east.\nDo NOT enter the Scriptorium without the copper octagon; the clockwork wardens shredded two initiates last week for shelving a ledger out of order.\n— Seal of the Hollow Star",
        },
        {
          id: "sc-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — The Upper Dungeons (Level 1)",
          text: [
            "        N           UPPER DUNGEONS — CRYPTS & VATS",
            "        ^",
            "    +------------+      +----------------+      +------------+",
            "    | U2 Family  |      | U4 Ooze        |      | U6 Cagoth- |",
            "    |  Crypts    #------+  Incubators    #------+  ze's Hall |",
            "    | (Shadows)  |      | [~~Gel. Cube~~]|      |  (= Down)  |",
            "    +-----#------+      +-------#--------+      +-----#------+",
            "          |                     |                     |",
            "    +-----+------+      +-------+--------+      +-----+------+",
            "    | U3 Gaoler  |      | U1 Vestibule   |      | U5 Cult    |",
            "    |   Annex    #------+  (= From Keep) #------+  Barracks  |",
            "    | (Captive)  |      |  [Barricade]   |      |  (Stross)  |",
            "    +------------+      +----------------+      +------------+",
            "",
            "Legend: # = Door/Grate   = = Stairs   ~~ = Ooze/Acid Hazard",
            "        U1-U6 = Upper Dungeon Areas",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — The Arcane Scriptorium (Levels 4-5)
    // =========================================================================
    {
      title: "The Arcane Scriptorium",
      order: 3,
      levelRange: "4-5",
      location: "Scarlet Citadel",
      description:
        "Descending past the copper-warded doors reveals House Holzanger's subterranean Arcane Scriptorium and Alchemist's Furnace. Centuries of unchecked ley-line bleed have awakened rogue living spells, warped reading alcoves, and left tireless clockwork librarians enforcing lethal silence over priceless arcane ledgers.",
      sections: [
        {
          id: "sc-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Whispering Stacks and Ticking Brass",
          text: "Warm, dry air scented with scorched vellum and copper oil greets you at the foot of the stairs. Towering oak shelves march away into vaulted darkness, their brass plaques glinting under pale blue magelight. Somewhere between the stacks, iron gears click in steady cadence, followed by a soft, papery hiss—like flames flickering across invisible pages.",
        },
        {
          id: "sc-ch3-s2",
          kind: "dm-notes",
          title: "Scriptorium Rules, Ecology & Milestones",
          text: "Recommended Levels: 4–5. Tone: Magical mystery, hazard-rich library crawl, and arcane puzzle-solving.\n\nThe Law of the Stacks:\n- Clockwork Librarians (reskinned animated armor/helmed horror frames with brass quill-arms) ignore creatures carrying a valid copper pass-token who keep noise below a shout and never tear or burn books. Shouting, casting thunder/fire spells, or damaging shelves triggers an immediate Construct response across adjacent rooms.\n- Living Spells: Loose magical constructs born from spilled ley-ink—specifically a Living Burning Hands (hovering ribbon of ember-script) and a Living Cloud of Daggers (whirling tornado of brass bookmarks).\n\nFaction Shifts Between Visits: If the party shuts down the Alchemist's Furnace (A4), the Scriptorium cools and dormant clockwork units power down, but derro scavengers from Level 3 slip up through the ventilation shaft to loot unguarded shelves on the next delve.\n\nMilestones: Advance to level 5 after stabilizing or defeating the Archive Guardian, recovering the Holzanger Ley-Line Ledger, and unlocking the armored elevator down to the Dwarf Barracks.",
        },
        {
          id: "sc-ch3-s3",
          kind: "dm-notes",
          title: "Reading Rotunda, Whispering Stacks & Furnace (Areas A1–A4)",
          text: "- Area A1 (Index Rotunda): A circular reception chamber with a brass card-catalogue pedestal. Presenting the copper octagon from Chapter 2 calms the 2 clockwork librarians on duty. Inspecting the catalogue (Arcana DC 14) reveals the shelf coordinates for the Holzanger Ley-Line Ledger and the Barracks lift key.\n- Area A2 (The Whispering Stacks): Narrow aisles of chained grimoires. A Living Cloud of Daggers drifts along the central lane, attacking anything that knocks a tome off its chain. A secret alcove behind the 'Astral Cartography' shelf (Investigation DC 15) holds a wand of magic detection and 3 spell scrolls (comprehend languages, dispel magic, misty step).\n- Area A3 (Ink-Vat Copying Room): Stone desks stained with luminous indigo ink. Two ink-stained homunculi and a Living Burning Hands erupt from a cracked alembic if the desk drawers are forced without using the copper key (Thieves' Tools DC 14).\n- Area A4 (Alchemist's Furnace & Valve Hall): A roaring elemental hearth heats pipes feeding the entire level. Balancing three brass pressure valves (Arcana or Investigation DC 14; failure blasts 3d6 fire in a 15-ft. cone, Dex save DC 14 for half) vents excess ley-heat and opens the shuttered vault door to Area A5.",
        },
        {
          id: "sc-ch3-s4",
          kind: "dm-notes",
          title: "Restricted Archive, Index Puzzle & Climax (Areas A5–A6)",
          text: "- Area A5 (Restricted Folio Vault): Three lectern pedestals display stone plaques labeled 'EARTH', 'SKY', and 'VOID'. Placing the matching weighted brass folios from A1–A3 onto the correct lecterns (Arcana or History DC 14) disarms the glyph of warding (4d8 lightning, Dex save DC 15) sealing the Master Archivist's desk.\n- Area A6 (Master Archivist's Chamber & Lift): Guarded by the Chief Clockwork Archivist (reskinned flesh golem / clockwork guardian with spell-dampening plating and a sweeping halberd-pendulum) plus 2 flying animated grimoires that cast minor illusion and blindness/deafness.\n- Tactics: The Archivist defends the central dais and prioritizes anyone holding fire or open flames. Turning off the ley-conduit lever on the north wall (Athletics DC 14) strips its lightning-absorption trait and slows it for 1 round.\n- Treasure & Clues: Defeating or deactivating the Archivist grants access to the Holzanger Ley-Line Ledger, a cloak of protection, 240 gp in stamped Magdar gold, and the heavy iron crank needed to lower the freight lift into the Dwarf Barracks.",
        },
        {
          id: "sc-ch3-s5",
          kind: "handout",
          title: "Handout: Scorched Margin Note from the Holzanger Ledger",
          text: "ENTRY 412 — MASTER SCRIBE VELDEN:\nThe ley-current surged again at midnight. Two fire-cantrips crawled off the drying racks and singed the clerk's sleeves before the brass wardens pinned them under lead sheets.\nBaron Gellert refuses to halt the deeper excavations. The Ironcrag dwarves below are threatening to break contract unless their blood-oath stipend is paid in full before the solstice. Seal the lift shaft if they march up.",
        },
        {
          id: "sc-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — The Arcane Scriptorium (Level 2)",
          text: [
            "        N           ARCANE SCRIPTORIUM & FURNACE",
            "        ^",
            "    +------------+      +----------------+      +------------+",
            "    | A3 Copying |      | A5 Restricted  |      | A6 Master  |",
            "    |  Room      #------+  Folio Vault   #------+  Archivist |",
            "    | (Liv.Spell)|      | [3 Lecterns]   |      |  (= Lift)  |",
            "    +-----#------+      +-------#--------+      +------------+",
            "          |                     |",
            "    +-----+------+      +-------+--------+      +------------+",
            "    | A2 Whisper |      | A1 Index       |      | A4 Furnace |",
            "    |   Stacks   #------+   Rotunda      #------+  & Valves  |",
            "    | [Daggers]  |      | (= From Lv 1)  |      | (~~Heat~~) |",
            "    +------------+      +----------------+      +------------+",
            "",
            "Legend: # = Door/Arch   = = Stairs/Lift   ~~ = Steam/Heat",
            "        A1-A6 = Arcane Scriptorium Areas",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — The Dwarf Barracks (Levels 5-6)
    // =========================================================================
    {
      title: "The Dwarf Barracks",
      order: 4,
      levelRange: "5-6",
      location: "Scarlet Citadel",
      description:
        "Built to quarter Ironcrag dwarven mercenaries and their war-bred owlbears, the Dwarf Barracks is now a three-way battleground. Oath-bound Ironcrag ghosts haunt the collapsed mess hall, while militant trollkin shock-troops and skittering derro scavengers clash over dwarven armories and the breach leading into the Middle Depths.",
      sections: [
        {
          id: "sc-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Iron Bunkframes and Clacking Stone",
          text: "The freight lift grinds to a halt inside a low-ceilinged hall cut from dark granite. Broad pillars carved with bearded helms bear fresh axe scars and dried splatters of green ichor. From the western kennels drifts a hollow, rhythmic hooting mixed with guttural laughter, while pale blue lantern-glow flickers silently inside the sealed barracks to the east.",
        },
        {
          id: "sc-ch4-s2",
          kind: "dm-notes",
          title: "Three-Way Faction War, Ecology & Milestones",
          text: "Recommended Levels: 5–6. Tone: Gritty subterranean warzone with faction negotiation, ghostly honor-debts, and brutal melee skirmishes.\n\nActive Factions:\n- Ironcrag Mercenary Ghosts: Led by the spectral Quartermaster Halgrimm. Bound to the barracks because House Holzanger murdered them rather than paying their final blood-debt. Non-hostile if approached respectfully (Persuasion or History DC 14); if the party returns Halgrimm's stolen muster-hammer from the Trollkin Captain, the ghosts swear a one-battle truce and reveal a hidden forge-cache.\n- Trollkin Warband: Brutish, regenerating mercenaries serving Imortra the Debased from deeper down. They occupy the drill hall and owlbear kennels, raiding derro tunnels for food and steel.\n- Derro Scavengers: Paranoid subterranean tinkers brewing mind-bending fungal extracts. Willing to trade dungeon maps or alchemical flasks for trollkin scalps or quiet passage past the ghosts.\n\nDynamic Shifts: Wiping out the trollkin without neutralizing the derro allows the derro to booby-trap the drill hall with spore mines on subsequent visits.\n\nMilestones: Advance to level 6 after resolving the Ironcrag oath, breaking the Trollkin Captain's hold on the barracks, and breaching the shaft into the Middle Depths.",
        },
        {
          id: "sc-ch4-s3",
          kind: "dm-notes",
          title: "Lift Landing, Ghost Mess Hall & Kennels (Areas D1–D4)",
          text: "- Area D1 (Armored Lift Landing): Stacked dwarven supply crates provide half cover. Two trollkin scouts (veteran/berserker-lite with 5 HP regeneration unless hit by fire or acid) guard the iron portcullis; a brass horn hangs beside the gate to summon reinforcements from D4.\n- Area D2 (Haunted Mess Hall): Long stone tables set with tarnished tin trenchers. Quartermaster Halgrimm (ghost) and 3 dwarven specters materialize when living creatures cross the threshold. Combat can be avoided by offering a dwarven oath of witness (Persuasion DC 14) and agreeing to reclaim Halgrimm's rune-etched muster-hammer from Area D5.\n- Area D3 (War-Owlbear Kennels): Broken iron cages stink of wet feathers and musk. A scarred, iron-collared war-owlbear (owlbear with AC 15 barding) prowls the central pen alongside 2 giant centipede swarms nesting in the straw. An Animal Handling check (DC 15) with fresh rations calms the beast long enough to slip past or unlatch its cage toward the trollkin.\n- Area D4 (Derro Fungal Alcove): Three derro scavengers (reskinned goblins/cultists with poison darts and madness-inducing spores) camp behind a collapsed masonry wall. They hold 2 vials of shimmering fungal extract that reveal illusory walls in the Middle Depths.",
        },
        {
          id: "sc-ch4-s4",
          kind: "dm-notes",
          title: "Drill Hall Climax, Armory Vault & Tactics (Areas D5–D6)",
          text: "- Area D5 (The Great Drill Hall): Wide octagonal arena ringed by weapon racks. Trollkin Captain Vrag (troll stats with chain shirt AC 16 and a greataxe, wielding Halgrimm's +1 warhammer on his belt) commands 3 trollkin raiders and a captive derro sapper forced to hurl alchemical flash-pots.\n- Tactics: Vrag uses the stone columns to block ranged fire and targets casters first, relying on regeneration to outlast brawlers. Fire or acid shuts down his recovery; if the Ironcrag ghosts were appeased, Halgrimm manifests for 3 rounds to frighten the raiders (Wis save DC 13) and grant one hero temporary immunity to fear.\n- Area D6 (Collapsed Forge & Armory): Behind a jammed steel blast-door (Athletics DC 16 or Halgrimm's pass-phrase) lies the intact Ironcrag pay-chest: 380 gp, a +1 battleaxe, a suit of mithral chain shirt, and a reinforced spiral stair plunging into the cold mist of the Middle Depths.",
        },
        {
          id: "sc-ch4-s5",
          kind: "handout",
          title: "Handout: Ironcrag Mercenary Watch Log",
          text: "MUSTERING ROLL — IRONCRAG COMPANY (FINAL ENTRY):\nQuartermaster Halgrimm reporting. Baron Gellert sealed the upper lift three days past and refused our silver tally. Strange blue mist is seeping up from the lower river-shaft—the owlbears won't stop shrieking at the floor grates.\nIf any honest dwarf or surface-walker reads this: my muster-hammer rests in the Drill Hall. Lay it on the mess-hall hearthstone so my lads can finally stand down.",
        },
        {
          id: "sc-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — The Dwarf Barracks (Level 3)",
          text: [
            "        N            DWARF BARRACKS & KENNELS",
            "        ^",
            "    +------------+      +----------------+      +------------+",
            "    | D3 Owlbear |      | D5 Great Drill |      | D6 Armory  |",
            "    |  Kennels   #------+   Hall (Boss)  #------+  & Forge   |",
            "    | (Cages)    |      | [Vrag/Trollkin]|      | (= To Lv 4)|",
            "    +-----#------+      +-------#--------+      +------------+",
            "          |                     |",
            "    +-----+------+      +-------+--------+      +------------+",
            "    | D4 Derro   |      | D1 Lift Landing|      | D2 Ghost   |",
            "    |  Alcove    #------+  (= From Lv 2) #------+  Mess Hall |",
            "    | (Spores)   |      |  [Portcullis]  |      | (Halgrimm) |",
            "    +------------+      +----------------+      +------------+",
            "",
            "Legend: # = Door/Gate   = = Lift/Stairs Down",
            "        D1-D6 = Dwarf Barracks Areas",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — The Middle Depths (Levels 6-7)
    // =========================================================================
    {
      title: "The Middle Depths",
      order: 5,
      levelRange: "6-7",
      location: "Scarlet Citadel",
      description:
        "The masonry of House Holzanger gives way to natural caverns split by the subterranean Black River, a fractured Shadow Road, and a shimmering chronological rift known as the Time Stream. Shadow-fey courtiers, Darakhul ghoul scouts, and Camazotz bat-cultists vie for control of the river crossings in a tense borderland where parley is as vital as steel.",
      sections: [
        {
          id: "sc-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Lanterns Over the Black River",
          text: "Cold spray drifts up from a wide underground river sliding silently between basalt piers. Across the dark water, silver-masked figures in moth-wing cloaks stand beneath a glowing archway of twisted birch roots, while bone-pale sentries watch from a ruined stone dock to the south. Between the two banks, a ribbon of pale gold mist cuts across the broken bridge—where falling water droplets hang frozen in mid-air.",
        },
        {
          id: "sc-ch5-s2",
          kind: "dm-notes",
          title: "Borderland Politics, Time Stream & Milestones",
          text: "Recommended Levels: 6–7. Tone: Surreal Midgard underworld diplomacy, planar hazards, and river-crossing tactics.\n\nBorderland Factions:\n- Shadow-Fey Envoys (Court of the Moonlit King): Camped around a frayed Shadow Road arch (M2). Led by Lady Vespera (shadow-fey duelist/enchanter). They despise the Darakhul and trade passage, magic trinkets, or ley-line lore in exchange for courtly favors, true names, or sabotage of the ghoul outpost.\n- Darakhul Outpost (Ghoul Imperium Scouts): Armored, intelligent ghouls (ghasts with military gear) patrolling the southern stone dock (M4). They seek to claim the Black River landing for the Underworld and will bargain coldly if the party offers fresh intelligence on Imortra's forces below.\n- Cult of Camazotz Vanguard: Fanatical bat-worshipers roosting in the high cavern ceiling, swooping down to abduct isolated travelers.\n\nThe Time Stream Hazard (Area M3): A shimmering 10-foot-wide temporal current bisects the central bridge. Crossing without an anchor rope or magical timing requires a Con save (DC 15): on a failure, the creature suffers 3d8 force damage and rolls a d4 (1–2: slowed as the slow spell for 1 minute; 3–4: aged 1d10 years cosmetically and suffers 1 level of exhaustion).\n\nMilestones: Advance to level 7 after securing a river crossing (by diplomacy, stealth, or force) and descending the waterfall stair into the Deep Dungeons.",
        },
        {
          id: "sc-ch5-s3",
          kind: "dm-notes",
          title: "Northern Pier, Shadow Road & Time Bridge (Areas M1–M3)",
          text: "- Area M1 (Northern Boat Landing): Two chained flat-bottom skiffs rest beside damp stone steps. Searching the pilings (Perception DC 14) spots a hidden Camazotz ambush—2 giant bats and 2 bat-cultists clinging upside-down 30 feet overhead.\n- Area M2 (Fringed Shadow Road Pavilion): Silver braziers burn cold violet flame around a cracked planar gate. Lady Vespera and 3 shadow-fey guards welcome polite visitors. A successful Persuasion or Performance check (DC 15) wins a silver ferry-token that prevents Time Stream displacement for one crossing, provided the party retrieves a stolen star-glass mirror from the Darakhul commander in M4.\n- Area M3 (The Fractured Time Bridge): A ruined stone span over the Black River (20 ft. deep, swift current, Athletics DC 14 to swim). Crossing the central temporal ribbon triggers the Time Stream save unless bypassed by boat, flight, or Lady Vespera's token. Halfway across, a phase spider or flickering temporal wraith ambushes stragglers.",
        },
        {
          id: "sc-ch5-s4",
          kind: "dm-notes",
          title: "Darakhul Outpost, River Shrine & Climax (Areas M4–M6)",
          text: "- Area M4 (Darakhul Dockhouse): Fortified stone pier manned by Commander Korvak (darakhul captain: wight/ghast hybrid with plate armor AC 18, multiattack, and paralyzing bite) and 4 armored ghouls. They hold Lady Vespera's star-glass mirror in an iron strongbox (Thieves' Tools DC 15).\n- Area M5 (Sunken River Shrine): Accessible by skiff along a side cavern. A mossy statue of an ancient river-spirit holds a basin of clear water; leaving a silver coin grants each hero advantage on their next saving throw against necrotic or temporal effects.\n- Area M6 (The Cascading Descent): Behind a roaring subterranean curtain of water lies the dry stone stair into the Deep Dungeons. Guarded by a Camazotz Blood-Priest (priest/warlock with darkness and vampiric touch) and 3 bat-cultists who try to shove heroes into the churning pool (Athletics DC 15).\n- Tactics & Loot: Fighting on slick rock (difficult terrain) rewards ranged control and daylight/radiant spells. Defeating the Blood-Priest or Korvak yields 420 gp, a ring of water walking, a +1 rapier of shadow-steel, and a carved obsidian bat-idol that grants safe passage past outer sentries on Level 5.",
        },
        {
          id: "sc-ch5-s5",
          kind: "handout",
          title: "Handout: Shadow-Fey & Darakhul Truce Tablet",
          text: "INSCRIBED IN SILVER AND BONE-INK ON SLATE:\nBy Pact of the Black Water, neither Moonlit Blade nor Pale Fang shall strike upon the Northern Pier while the Time Stream runs gold.\nTrespassers bearing the mark of Holzanger or Imortra forfeit sanctuary.\n— Witnessed by Lady Vespera of the Shadow Road & Captain Korvak of the Bone-Dock",
        },
        {
          id: "sc-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — The Middle Depths & Black River",
          text: [
            "        N           MIDDLE DEPTHS — BLACK RIVER BORDER",
            "        ^",
            "    +------------+      +----------------+      +------------+",
            "    | M2 Shadow  |      | M1 North Pier  |      | M5 River   |",
            "    |  Road Gate #------+ (= From Lv 3)  #------+  Shrine    |",
            "    | (Vespera)  |      |   [Skiffs]     |      | (Sanctuary)|",
            "    +------------+      +-------#--------+      +------------+",
            "    ~~~~~~~~~~~~~~~~~~~~+-------+--------+~~~~~~~~~~~~~~~~~~~~",
            "    ~~~ BLACK RIVER ~~~~| M3 Time Bridge |~~~~ BLACK RIVER ~~~",
            "    ~~~~~~~~~~~~~~~~~~~~| [*Time Stream*]|~~~~~~~~~~~~~~~~~~~~",
            "    ~~~~~~~~~~~~~~~~~~~~+-------#--------+~~~~~~~~~~~~~~~~~~~~",
            "                                |",
            "    +------------+      +-------+--------+      +------------+",
            "    | M4 Darakhul|      | South Landing  |      | M6 Cascade |",
            "    |  Outpost   #------+  (Skirmish)    #------+  Stair     |",
            "    | (Korvak)   |      |                |      | (= To Lv 5)|",
            "    +------------+      +----------------+      +------------+",
            "",
            "Legend: # = Arch/Path   = = Stairs   ~~ = Black River   * = Rift",
            "        M1-M6 = Middle Depths Areas",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — The Deep Dungeons (Levels 7-8)
    // =========================================================================
    {
      title: "The Deep Dungeons",
      order: 6,
      levelRange: "7-8",
      location: "Scarlet Citadel",
      description:
        "Deep beneath the Black River, raw ley-line energy crackles across quartz pillars and diabolic laboratories. Here Imortra the Debased—Gellert's ruthless elven lieutenant—commands summoned devils, manipulated derro pariahs, and the inner temple of the Bat-Cult of Camazotz to harvest arcane power for the vaults below.",
      sections: [
        {
          id: "sc-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Singing Quartz and Brimstone",
          text: "Every hair on your arms lifts as you step onto the polished obsidian gallery. Thick veins of luminous violet quartz pulse along the cavern walls like arteries, humming a low chord that vibrates in your teeth. To the left, bat-winged shadows wheel above a jagged crystal amphitheater; ahead, iron double doors etched with infernal geometry radiate dry, sulfurous heat.",
        },
        {
          id: "sc-ch6-s2",
          kind: "dm-notes",
          title: "Ley-Line Mechanics, Factions & Milestones",
          text: "Recommended Levels: 7–8. Tone: High-magic subterranean delve with volatile ley-line terrain and diabolic boss intrigue.\n\nLey-Line Conduit Rule: Three crystal conduit chambers on this level channel raw Midgard ley energy. Any spellcaster standing within 10 feet of an active quartz pillar may choose to tap the line as a bonus action, adding +2 to spell save DC or +1d8 force damage to one spell—but must roll a d20; on a 1–5, a ley-backlash deals 2d8 force damage to all creatures within 10 feet.\n\nFaction Tensions:\n- Imortra the Debased: Elven diabolist and Gellert's chief enforcer. She plays the derro pariahs and Camazotz cultists against one another so neither threatens her laboratory.\n- Derro Pariah Enclave: Outcast derro chemists who secretly resent Imortra's devil-guards. Offering to break their summoning collars (Arcana DC 15) turns them into informants who reveal the bypass valve for Imortra's warded sanctum.\n\nDynamic Shifts: If the party retreats after alerting Imortra, she binds an extra barbed devil at the Nexus Antechamber (L5) and drains one quartz conduit to empower her wards.\n\nMilestones: Advance to level 8 after defeating or routing Imortra the Debased and unlocking the reinforced arcane shaft down to the Prison Warrens.",
        },
        {
          id: "sc-ch6-s3",
          kind: "dm-notes",
          title: "Quartz Gallery, Camazotz Temple & Derro Lab (Areas L1–L4)",
          text: "- Area L1 (Singing Quartz Gallery): Six glowing ley-line pillars line the hall. A patrolling bearded devil and 2 hell hounds sweep the corridor; grounding a pillar with an iron weapon (Arcana DC 14) discharges a 20-foot lightning arc (4d6 lightning, Dex save DC 15).\n- Area L2 (Crystal Cavern of Camazotz): Tiered quartz platforms suspended over a 40-foot chasm. High Priestess Sura (warlock/priest with spirit guardians reflavored as shrieking bats) and 4 cult fanatics conduct a blood-rite. Showing the obsidian bat-idol from Chapter 5 buys a tense 1-minute parley before Sura demands a sacrifice.\n- Area L3 (Derro Pariah Workshop): Bubbling glass retorts and glowing mushroom racks. Four derro pariahs work under a single imp overseer. Killing the imp quietly lets the party negotiate for 2 potions of greater healing and the disarm sequence for Imortra's doorway sigils.\n- Area L4 (Ley-Line Capacitor Chamber): A rotating bronze astrolabe suspended over a glowing fissure. Aligning the three rings to match the Resonance Chart (Arcana or Investigation DC 15) cuts power to Imortra's defensive shield in Area L6.",
        },
        {
          id: "sc-ch6-s4",
          kind: "dm-notes",
          title: "Diabolic Sanctum & Imortra Boss Tactics (Areas L5–L6)",
          text: "- Area L5 (Infernal Antechamber): Warded floor mosaic depicting a bound star. Crossing without the derro sequence or dispel magic triggers a wall of fire ring (5d8 fire, Dex save DC 15) while 2 spined devils dive from the vaulted ceiling.\n- Area L6 (Imortra's Sanctum): Imortra the Debased (elven arch-diabolist: mage/evoker with AC 16 mage armor, 110 HP, cone of cold, fireball, counterspell, and dimension door) fights alongside a barbed devil bodyguard and an active ley-line crystal.\n- Tactics: Imortra opens by tapping the ley-crystal to empower a battlefield control spell (wall of force or slow) while the barbed devil locks down melee fighters. Shattering her ley-crystal (AC 14, 30 HP, immune to psychic/poison) triggers a 3d6 force shockwave that staggers Imortra for 1 round. If reduced below 25 HP, she bargains for her life by revealing the ward-word to the Prison Warrens.\n- Treasure & Clues: Imortra's desk holds a staff of power (or staff of defense / +2 arcane focus for balanced parties), 600 gp in blood-rubies, a spellbook containing Midgard ley-line rituals, and the iron warden-key to Chapter 7.",
        },
        {
          id: "sc-ch6-s5",
          kind: "handout",
          title: "Handout: Ley-Line Resonance Chart",
          text: "HOLZANGER ASTROLABE CALIBRATION — DEEP CONDUIT:\n- Outer Ring (Earth): Align to Third Notch (North-East)\n- Middle Ring (Shadow): Align to Sixth Notch (Due West)\n- Inner Ring (Void): Lock at Zero — NEVER align to Zenith while the lower vaults are flooded, or the backlash will shatter every crystal in the gallery.\nNOTE: Disengaging the Middle Ring starves the diabolic wards in Sanctum Six.",
        },
        {
          id: "sc-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — The Deep Dungeons & Ley Chambers",
          text: [
            "        N            DEEP DUNGEONS — LEY CONDUITS",
            "        ^",
            "    +------------+      +----------------+      +------------+",
            "    | L2 Camazotz|      | L4 Astrolabe   |      | L6 Imortra |",
            "    |  Crystal   #------+  Capacitor (*) #------+  Sanctum   |",
            "    |  Cavern    |      | [3 Brass Rings]|      | (= To Lv 6)|",
            "    +-----#------+      +-------#--------+      +-----#------+",
            "          |                     |                     |",
            "    +-----+------+      +-------+--------+      +-----+------+",
            "    | L3 Derro   |      | L1 Quartz      |      | L5 Infernal|",
            "    |  Workshop  #------+   Gallery (*)  #------+  Antechmbr |",
            "    | (Pariahs)  |      | (= From Lv 4)  |      | [Fire Ward]|",
            "    +------------+      +----------------+      +------------+",
            "",
            "Legend: # = Door/Arch   = = Stairs   * = Active Ley-Line Node",
            "        L1-L6 = Deep Dungeon Areas",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — The Prison Warrens (Levels 8-9)
    // =========================================================================
    {
      title: "The Prison Warrens",
      order: 7,
      levelRange: "8-9",
      location: "Scarlet Citadel",
      description:
        "Carved into living basalt just above the citadel's flooded foundations, the Prison Warrens hold Gellert's most dangerous trophies: planar captives, bound elementals, and forgotten Holzanger rivals. Patrolled by the undead High Gaoler, chain devils, and rune-etched ward golems, every cellblock offers perilous bargains that can tilt the final confrontation.",
      sections: [
        {
          id: "sc-ch7-s1",
          kind: "read-aloud",
          title: "Scene: Chains That Sing in the Dark",
          text: "Heavy iron links clink softly in the freezing draft at the bottom of the stairwell. Rows of hexagonal basalt cells stretch into the gloom, each sealed behind shimmering amber force-bars that hum with imprisoned power. From one cell drifts the crackle of trapped lightning; from another, a calm, aristocratic voice calls out: 'Wait—you don't walk like the Gaoler's dead.'",
        },
        {
          id: "sc-ch7-s2",
          kind: "dm-notes",
          title: "Cellblock Ecology, Captive Bargains & Milestones",
          text: "Recommended Levels: 8–9. Tone: High-stakes prison heist, moral dilemmas, and relentless undead/fiendish wardens.\n\nKey Planar & Arcane Captives (Potential Allies or Threats):\n- Zephyrus of the Brass Gale (Bound Djinni Envoy, Area P3): Trapped by Gellert to siphon elemental wind into the Sunken Vaults. Breaking his binding circle (Arcana DC 16 or smashing the anchor sconce) earns his gratitude: he grants the party wind-walk/water-breathing boons and reveals the safe approach into Chapter 8.\n- Sir Caelen of the Moonlit Court (Disgraced Shadow-Fey Knight, Area P4): Offers to fight beside the party against the High Gaoler if returned his silvered greatsword from the Armory Lockup (P2).\n- Alaric Holzanger (Mad Undead Scion, Area P5): Gellert's own older brother, preserved in stasis. Releasing him is risky—he is violently unstable—but he knows Gellert's true weakness: the three obsidian anchor-pylons feeding the Void Sphere below.\n\nDynamic Shifts: Sounding the cellblock alarm locks down the amber force-bars for 10 minutes and summons the High Gaoler's chain-devil patrol to intercept intruders at the central hub.\n\nMilestones: Advance to level 9 after defeating the High Gaoler, resolving the captive bargains, and unsealing the pressure-bulkhead into the Sunken Vaults.",
        },
        {
          id: "sc-ch7-s3",
          kind: "dm-notes",
          title: "Warden Checkpoint, Lockup & Elemental Cells (Areas P1–P4)",
          text: "- Area P1 (Hexagonal Guard Hub): A raised iron pulpit overlooks four radial cell corridors. Two chain devils (kytons) animate iron chains hanging from the ceiling, attempting to restrain and separate spellcasters. Pulling the brass lever inside the pulpit (Athletics DC 14) drops all amber force-bars on one chosen wing.\n- Area P2 (Evidence & Relic Lockup): Protected by a stone ward-golem (clay/stone golem) programmed to ignore holders of Imortra's warden-key. Inside rest Sir Caelen's +2 silvered greatsword, a necklace of fireballs (4 beads), and 500 gp in planar coinage.\n- Area P3 (Elemental Prison — Wind & Fire): Twin containment rings hold Zephyrus (djinni) and a feral fire elemental. Disarming Zephyrus's ring cleanly (Arcana DC 16) frees him without releasing the fire elemental; botching the check by 5+ drops both rings simultaneously.\n- Area P4 (Shadow-Fey Isolation Cell): Holds Sir Caelen, weakened by cold iron manacles (Thieves' Tools DC 15 or Athletics DC 17 to break). Once armed, he fights loyally until the High Gaoler falls.",
        },
        {
          id: "sc-ch7-s4",
          kind: "dm-notes",
          title: "Stasis Oubliette & High Gaoler Climax (Areas P5–P6)",
          text: "- Area P5 (Holzanger Stasis Oubliette): A frost-rimmed chamber where Alaric Holzanger sits chained to an obsidian throne. Even without freeing him, conversing through the frost-glass (Persuasion or Insight DC 15) extracts the critical secret of Gellert's three ley-pylons in Chapter 8.\n- Area P6 (The High Gaoler's Rotunda & Bulkhead): Guards the massive bronze flood-door descending into the Sunken Vaults. The High Gaoler (death knight-lite / undead iron warden: AC 19, 165 HP, greatsword + necrotic chain lash, aura of dread DC 16) commands 2 wraiths and an animated iron maiden trap.\n- Tactics: The High Gaoler drags high-AC targets into the iron maiden's reach while wraiths phase through the basalt pillars to drain front-liners. Radiant damage suppresses the Gaoler's necrotic lash for 1 round. Destroying the Gaoler causes the bulkhead's three arcane locks to hiss open.\n- Treasure & Clues: The High Gaoler carries the Sunken Vaults seal-key, a +2 shield of spell-warding, and the iron manifest listing every soul sacrificed to Gellert's nexus.",
        },
        {
          id: "sc-ch7-s5",
          kind: "handout",
          title: "Handout: The High Gaoler's Cellblock Manifest",
          text: "WARDEN REGISTRY — DEEP WARRENS:\n- CELL 03 (Elemental Ring): Air-Noble 'Zephyrus' — Siphon steady. Do NOT drop containment during ley-surge.\n- CELL 04 (Cold-Iron Hold): Shadow-Knight Caelen — Blade confiscated to Lockup Two. Interrogation pending.\n- CELL 05 (Stasis Vault): Subject 'A. Holzanger' — Master Gellert's orders: keep frozen, never permit speech with outsiders.\n- BULKHEAD SEAL: Opens only upon presentation of the Warden's Key or cessation of the Gaoler's vigil.",
        },
        {
          id: "sc-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — The Prison Warrens (Level 6)",
          text: [
            "        N            PRISON WARRENS — OUBLIETTES",
            "        ^",
            "    +------------+      +----------------+      +------------+",
            "    | P3 Elem.   |      | P5 Holzanger   |      | P6 High    |",
            "    |  Prison    #------+  Stasis Vault  #------+  Gaoler    |",
            "    | (Zephyrus) |      |  (Alaric)      |      | (= Bulkhd) |",
            "    +-----#------+      +-------#--------+      +-----#------+",
            "          |                     |                     |",
            "    +-----+------+      +-------+--------+      +-----+------+",
            "    | P2 Relic   |      | P1 Guard Hub   |      | P4 Shadow  |",
            "    |  Lockup    #------+ (= From Lv 5)  #------+  Fey Cell  |",
            "    | (Golem)    |      | [Chain Devils] |      | (Caelen)   |",
            "    +------------+      +----------------+      +------------+",
            "",
            "Legend: # = Force-Bar/Door   = = Stairs/Bulkhead Down",
            "        P1-P6 = Prison Warrens Areas",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 8 — The Sunken Vaults (Levels 9-10)
    // =========================================================================
    {
      title: "The Sunken Vaults",
      order: 8,
      levelRange: "9-10",
      location: "Scarlet Citadel",
      description:
        "At the absolute bottom of the Scarlet Citadel lie the Sunken Vaults and Howling Halls—flooded, wind-scoured chambers where titanic Midgard ley lines intersect beneath a roaring Void anomaly. Here Gellert the Red, last archmage of House Holzanger, prepares to unbind his arcane nexus unless the heroes shatter his pylons and defeat his final guardian.",
      sections: [
        {
          id: "sc-ch8-s1",
          kind: "read-aloud",
          title: "Scene: The Howling Nexus Below the World",
          text: "Warm, roaring wind blasts through the bronze bulkhead as it grinds open. Before you yawns a cyclopean cavern half-drowned in glowing, knee-deep indigo water. Three towering obsidian pylons arc crackling ribbons of crimson and violet lightning toward a floating black void suspended above a circular dais. Standing at the center, robes whipping in the arcane gale, a gaunt archmage turns burning eyes toward the causeway.",
        },
        {
          id: "sc-ch8-s2",
          kind: "dm-notes",
          title: "Final Confrontation Structure, Lair Actions & Ending",
          text: "Recommended Levels: 9–10. Tone: Epic mega-dungeon finale with multi-stage environmental hazards, boss tactics, and triumphant escape.\n\nHowling Halls Environmental Hazards:\n- Knee-Deep Ley-Water: Covers the lower floor outside the raised stone causeways (difficult terrain; creatures knocked prone must make a DC 14 Con save or take 2d6 lightning damage from submerged current).\n- Titanic Ley-Line Gale: Ranged weapon attacks across more than 60 feet have disadvantage unless shielded behind a pylon.\n\nLair Actions (Initiative 20, losing ties):\n1. Ley-Arc Surge: One intact obsidian pylon blasts a 5-foot-wide, 60-foot line of crimson lightning (4d8 lightning, Dex save DC 16 for half).\n2. Void Pull: The suspended Sphere of Annihilation pulses, pulling all creatures within 30 feet of the central dais 10 feet closer (Str save DC 16 negates).\n3. Howling Maelstrom: Swirling arcane wind imposes disadvantage on concentration checks until the next initiative 20.\n\nMilestones & Resolution: Advance to level 10 upon shattering Gellert's ritual and defeating the archmage and his guardian. Destroying all three pylons collapses the Void Sphere harmlessly into the ley-current, stabilizing the hill beneath Redtower and securing the Scarlet Citadel's legendary vaults.",
        },
        {
          id: "sc-ch8-s3",
          kind: "dm-notes",
          title: "Flooded Causeway, Treasury & Pylon Chambers (Areas V1–V4)",
          text: "- Area V1 (Flooded Approach Causeway): A narrow 15-foot-wide basalt bridge crosses the glowing lagoon. Two water elementals infused with ley-lightning (deal +1d6 lightning on slam) surge from the depths to drag armored heroes off the walkway.\n- Area V2 (Sunken Holzanger Treasury): Submerged behind a cracked bronze grate (Athletics DC 16). Holds the ancient wealth of House Holzanger: 2,500 gp, a jeweled crown of red gold (750 gp), a manual of quickness of action (or tome of clear thought), and a potion of supreme healing.\n- Area V3 (West & East Conduit Pylons): Two of the three obsidian pylons feeding Gellert's central ritual. Each pylon has AC 15, 45 HP, resistance to nonmagical bludgeoning/piercing/slashing, and can also be disrupted with two successful Arcana checks (DC 17). Shattering a pylon removes one of Gellert's legendary resistances and weakens his Void shield.\n- Area V4 (The Shadow-Road Exit Arch): A dormant stone arch on the northern ledge. Once Gellert's nexus is destabilized, this arch flares open as a one-way emergency portal directly back to the surface ruins near Redtower.",
        },
        {
          id: "sc-ch8-s4",
          kind: "dm-notes",
          title: "Climax: Gellert the Red & The Final Guardian (Areas V5–V6)",
          text: "- Area V5 (The Central Nexus Dais): A 40-foot-diameter stone platform ringed by glowing runes beneath the suspended Void Sphere (touching the sphere deals 4d10 force damage, Dex save DC 16 to leap clear).\n- Area V6 (The Final Boss Encounter): Gellert the Red (also whispered of as Gellert the Gruesome—Midgard void-archmage: AC 17, 175 HP, 3 legendary resistances, 3 legendary actions: Cantrip/Void Bolt, Misty Step, or Command Guardian; spells include chain lightning, disintegrate, cone of cold, globe of invulnerability, counterspell) fights beside his Final Guardian: a Ley-Forged Iron Golem (or Void-infused Shield Guardian/Elemental Myrmidon scaled to party strength) defending the third North Pylon.\n- Boss Tactics: Phase 1 — Gellert stays behind his Guardian and casts globe of invulnerability while forcing heroes to deal with the pylons and lair actions. Phase 2 — Once two pylons fall or Gellert drops below half HP, he drops concentration to unleash chain lightning and void pulses while teleporting between the dais and causeways. Reward creative use of Zephyrus's wind boon, Alaric's pylon lore, or dispelling the nexus.\n- Campaign Epilogue: With Gellert vanquished and the Void Sphere collapsed, the party claims the Sunken Vaults' relics, escapes via Area V4 as the lower halls settle, and returns to Redtower as legends of the Magdar borderlands.",
        },
        {
          id: "sc-ch8-s5",
          kind: "handout",
          title: "Handout: Gellert's Final Codex Fragment",
          text: "CODEX OF THE RED NEXUS — FINAL PAGE:\nThree obsidian anchors hold the Void Sphere taut against the ley-tide. While all three stand, no mortal blade can pierce my ward-mantle.\nWhen the final convergence peaks, the hill will split, Redtower will burn to ash, and House Holzanger shall rise as masters of the Shadow Roads!\n— Gellert of the Scarlet Citadel",
        },
        {
          id: "sc-ch8-map",
          kind: "dm-notes",
          title: "ASCII Map — The Sunken Vaults & Ley Nexus",
          text: [
            "        N           SUNKEN VAULTS — HOWLING NEXUS",
            "        ^",
            "                     +--------------------+",
            "                     | V4 Exit Arch (*)   |",
            "                     |  (To Surface Keep) |",
            "                     +---------#----------+",
            "    ~~~~~~~~~~~~~~~~~~~~~~~~~~~|~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "    ~~ +----------+   +--------+--------+   +----------+ ~~",
            "    ~~ | V3 West  |   |  V5/V6 Central  |   | V3 East  | ~~",
            "    ~~ |  Pylon   #===#  Nexus Dais (*) #===#  Pylon   | ~~",
            "    ~~ |  [Node]  |   | [Gellert/Golem] |   |  [Node]  | ~~",
            "    ~~ +----------+   +--------+--------+   +----------+ ~~",
            "    ~~~~~~~~~~~~~~~~~~~~~~~~~~~|~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "    ~~ +----------+   +--------+--------+   ~~~~~~~~~~~~~~~",
            "    ~~ | V2 Sunken|   | V1 Flooded      |   ~ LEY-WATER ~~~",
            "    ~~ | Treasury #===#   Causeway      |   ~ (Knee-Deep) ~",
            "    ~~ | [Grate]  |   | (= From Lv 6)   |   ~~~~~~~~~~~~~~~",
            "    ~~ +----------+   +-----------------+   ~~~~~~~~~~~~~~~",
            "",
            "Legend: # = Arch/Grate   === = Raised Causeway   ~~ = Ley-Water",
            "        * = Void Sphere / Exit Portal   V1-V6 = Vault Areas",
          ].join("\n"),
        },
      ],
    },
  ];
}
