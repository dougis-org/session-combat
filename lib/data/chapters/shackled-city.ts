import type { TemplateChapter } from "../../types";

/**
 * Full 12-chapter DM guide structure for The Shackled City (SCAP).
 * Preserves exact canonical order (1-12), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function scapChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Life's Bazaar (Levels 1-3)
    // =========================================================================
    {
      title: "Life's Bazaar",
      order: 1,
      levelRange: "1-3",
      location: "Cauldron",
      description:
        "A string of nighttime abductions strikes the volcanic crater-city of Cauldron, culminating in four children vanishing from the Lantern Street Orphanage. Tracing strange lockpicking clues to gnome locksmith Keygan Ghelve sends the heroes beneath the city into the plague-cursed gnome enclave of Jzadirune and the subterranean dwarven Malachite Fortress, where the half-minotaur slaver Kazmojen auctions captives to Underdark buyers.",
      sections: [
        {
          id: "scap-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Rain on the Obsidian Streets",
          text: "Warm tropical rain sheets down the concentric basalt terraces of Cauldron, funneling into steaming gutters that tumble toward the dark crater lake below. Torchlight flickers through the arched doorway of the Church of St. Cuthbert, where a worried crowd murmurs over freshly posted missing-person bills. High above, thunder rolls across the volcanic rim as another bell tolls the night watch.",
        },
        {
          id: "scap-ch1-s2",
          kind: "dm-notes",
          title: "Cauldron Hub, Orphanage & Ghelve's Locks",
          text: "Starting Level: 1. Open with a street mugging by painted-face Last Laugh thugs against Ruphus Laro (an acolyte of St. Cuthbert) to draw the party into the church's trust.\n- Church of St. Cuthbert: Priestess Jenya Urikas uses the sacred Star of Justice mace to divine a cryptic rhyme pointing to locks and an ancient subterranean enclave.\n- Lantern Street Orphanage: Headmistress Gretchen Tashykk reports four missing youths—including Terrem Kharatys, a quiet boy bearing a peculiar spiral birthmark (the first subtle hint of the Shackleborn). Investigation (DC 12) at the dorm windows reveals clean, unforced locks.\n- Ghelve's Locks: Nervous gnome locksmith Keygan Ghelve admits under Persuasion or Insight (DC 13) that skulks kidnapped his rat familiar, Starbrow, blackmailing him into cutting skeleton keys and letting raiders use the hidden basement passage beneath his shop.",
        },
        {
          id: "scap-ch1-s3",
          kind: "dm-notes",
          title: "Jzadirune — The Vanished Gnome Enclave (Areas J1–J12)",
          text: "Jzadirune is a sprawling gnome workshop-city abandoned decades ago after a magical wasting curse known as the Vanishing.\n- Gear-Shaped Doors: Nearly every chamber is sealed by heavy round stone doors etched with gnome runes. Many hide needle, dart, or scythe traps (Perception DC 13–15, Thieves' Tools DC 13–15 to disarm).\n- J1–J5 (Entry Halls & Workshops): Patrolled by stealthy skulks and dark creepers who extinguish torches and ambush from recessed alcoves. Recovering Starbrow's cage in the western storage wing wins Keygan's lasting gratitude.\n- J6–J9 (Tinker's Gallery & Clockwork Forge): Abandoned illusion-projectors and malfunctioning mechanical sentries guard dusty caches of masterwork tools and alchemical vials.\n- J10–J12 (The Masking Hall & Elevator Shaft): A skulk cell and a lurking grell guard the rusted iron chain-lift descending into the deeper volcanic strata.",
        },
        {
          id: "scap-ch1-s4",
          kind: "dm-notes",
          title: "Malachite Fortress — Kazmojen, Tactics & Milestones",
          text: "Descending the chain-lift brings the party into an ancient dwarven outpost repurposed as a subterranean slave depot.\n- M1–M3 (Guardroom & Kennels): Hobgoblin mercenaries and a shrieking howler hound (Prickles) patrol the malachite-veined corridors. Alerted guards blow bone horns to summon reinforcements from the auction hall.\n- M4–M5 (Holding Pens & Dark Creeper Cells): Iron cages hold the missing orphans (including Terrem) alongside Cauldron merchants. Keys hang on the belt of Kazmojen's lieutenant.\n- M6 (Auction Chamber & Boss Fight): Kazmojen, a brutal half-minotaur slaver armed with an urgrosh, negotiates with cloaked Underdark buyers. He fights aggressively from the raised dais while hobgoblins flank the doorways. Defeating him yields a coded bill of sale noting a special bounty for 'marked youths.'\n- Milestones: Advance to level 2 upon clearing Jzadirune's gear-door wing and locating the lift; advance to level 3 after defeating Kazmojen and returning the orphans to Cauldron.",
        },
        {
          id: "scap-ch1-s5",
          kind: "handout",
          title: "Handout: Lantern Street Missing-Children Roster",
          text: "LANTERN STREET ORPHANAGE — URGENT WATCH NOTICE\nMissing since the night of the new moon (no forced entry):\n- Terrem Kharatys (age 9, quiet, small spiral birthmark on left shoulder)\n- Deakon Stormshield (age 11, stout, red-haired)\n- Evelyn (age 8, missing front tooth, wore blue ribbon)\n- Lucinda (age 10, tall for her age, scar on chin)\n\nDivination verse recorded by Jenya Urikas:\n'The locks are key to finding them. Look beyond the curtain of gears, where vanished folk once hammered stone, and descend the iron chain to the green-veined hall.'",
        },
        {
          id: "scap-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Jzadirune & Malachite Fortress",
          text: [
            "        N       JZADIRUNE & MALACHITE FORTRESS          # = Gear Door",
            "        ^                                               = = Chain Lift",
            "  +-----------+    +------------+                       ! = Trap",
            "  | J2 Skulk  #----# J1 Entry   |=== (Ghelve's Basement)",
            "  | Barracks  |    | Gallery !  |",
            "  +-----+-----+    +-----+------+",
            "        |                |",
            "  +-----+-----+    +-----+------+    +------------+",
            "  | J6 Tinker #----# J9 Forges  #----# J12 Lift   |",
            "  | Vault !   |    | & Grell    |    | Shaft ===  |",
            "  +-----------+    +------------+    +------+-----+",
            "                                            | (Down 120 ft.)",
            "  +-----------+    +------------+    +------+-----+",
            "  | M6 Auction#----# M4-M5      #----# M1-M3      |",
            "  | Kazmojen  |    | Slave Pens |    | Guard/Hound|",
            "  +-----------+    +------------+    +------------+",
            "  Legend: J1-J12 Gnome Ruins | M4-M5 Captives | M6 Kazmojen Boss",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Drakthar's Way (Levels 3-4)
    // =========================================================================
    {
      title: "Drakthar's Way",
      order: 2,
      levelRange: "3-4",
      location: "Cauldron Undercity",
      description:
        "Bold goblin raiders erupt from Cauldron's drainage tunnels, vandalizing warehouses and terrorizing merchant quarters while city watch patrols fail to contain them. Following fresh tracks into the steam-choked lava tubes beneath the city leads to the warrens of Drakthar, a cunning vampiric bugbear quietly financed by a mysterious noble patron.",
      sections: [
        {
          id: "scap-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Red Paint and Sewer Steam",
          text: "Morning fog hangs thick over Magma Avenue as watchmen hold back a furious crowd outside Maavu's spice warehouse. Jagged goblin runes smear the shutters in crimson paint, and an iron storm grate ten paces down the alley lies wrenched off its hinges. From the dark shaft rises the sour tang of sulfur, wet fur, and distant cackling.",
        },
        {
          id: "scap-ch2-s2",
          kind: "dm-notes",
          title: "City Investigation & Entering the Undercity (Areas D1–D3)",
          text: "Starting Level: 3. Cauldron's merchant guilds—especially Maavu Arlintal—and Captain Terseon Skellerang of the Town Guard offer a bounty to end the goblin raids before trade collapses.\n- Street Clues: Survival (DC 13) traces muddy clawed prints and spilled lamp oil from the vandalized warehouses straight to the Lava Tube cisterns beneath the southern rim. Local informants mention a rival gang, the Alleybashers, suspiciously avoiding the raided blocks.\n- D1 (Flooded Cistern & Grate): Waist-deep runoff conceals rusty caltrops (Perception DC 13). Goblin lookouts fire shortbows from a raised stonework ledge before retreating behind an iron portcullis.\n- D2–D3 (Shrieker Cavern & Oil Chute): Cultivated violet shriekers alert deeper guards if triggered (Nature DC 12 to identify and bypass quietly). A sloped basalt passage hides a tripwire-rigged grease-and-fire barrel trap (Perception DC 14, Dex save DC 13).",
        },
        {
          id: "scap-ch2-s3",
          kind: "dm-notes",
          title: "Goblin Warrens, Worg Kennels & Captives (Areas D4–D7)",
          text: "Beyond the cisterns, natural volcanic lava tubes widen into crude goblin barracks fortified with stolen crates.\n- D4 (Worg Pits): Two hungry worgs and their goblin handlers guard the fork between the living quarters and the deeper crypts. Tossing fresh meat or using Animal Handling (DC 14) can distract the beasts briefly.\n- D5 (Goblin Commons & Armory): Half a dozen goblins and a bugbear sergeant bicker over stolen silks and silver goblets. Their leader knows only that 'the pale boss' pays them in gold to make Cauldron's merchants panic.\n- D6–D7 (Holding Alcove & Bone Shrine): Two kidnapped warehouse clerks are bound near a makeshift shrine to goblinoid gods. Rescuing them reveals that a cloaked human courier met Drakthar at the eastern drain two nights ago.",
        },
        {
          id: "scap-ch2-s4",
          kind: "dm-notes",
          title: "Drakthar's Sanctum — Vampire Bugbear Tactics & Milestones",
          text: "The deepest volcanic blister is cold, dry, and draped in moldering tapestries stolen from noble cellars.\n- D8 (Crypt of the Pale Chief): Drakthar, a vampiric bugbear (vampire spawn chassis with brute strength and stealth), clings to the shadowed ceiling while goblin archers distract from the doorway.\n- Boss Tactics: Drakthar uses hit-and-run Spider Climb strikes, targeting isolated spellcasters with his life-draining bite and retreating into mist or side fissures when wounded. Sunlight-mimicking spells, radiant damage, or wooden stakes disable his regeneration.\n- D9 (Coffin Alcove & Clues): Breaking open Drakthar's earth-filled coffin reveals a velvet purse stamped with an unfamiliar noble crest and a coded note instructing him to 'stoke unrest against the Lord Mayor's watch'—early evidence of Lord Vhalantru's shadow manipulation.\n- Milestones: Advance to level 4 upon destroying Drakthar and delivering proof of the raids' end to Cauldron's council.",
        },
        {
          id: "scap-ch2-s5",
          kind: "handout",
          title: "Handout: Watch Bounty & Smudged Courier Note",
          text: "BY ORDER OF THE CAULDRON TOWN GUARD\nA bounty of 500 gold pieces is offered for the head of the goblin chieftain directing the Magma Avenue raids, plus 100 gp for each live captive returned.\n\nScorched parchment found inside Drakthar's coffin:\n'D—Keep the merchants bleeding and the Watch stretched thin. Do not touch the Lakeside estates or the Cathedral steps. Your next shipment of coin arrives when the Flood Festival begins. —O.V.'",
        },
        {
          id: "scap-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Drakthar's Goblin Warrens",
          text: [
            "        N        DRAKTHAR'S WAY (LAVA TUBES)            # = Door/Grate",
            "        ^                                               ~ = Runoff",
            "                 +-------------+    +------------+      ! = Trap",
            "                 | D9 Coffin   #----# D8 Crypt   |",
            "                 | Alcove      |    | Drakthar   |",
            "                 +-------------+    +-----+------+",
            "                                          |",
            "  +------------+    +------------+  +-----+------+",
            "  | D6-D7      #----# D5 Goblin  #--# D4 Worg    |",
            "  | Captives   |    | Commons    |  | Kennels    |",
            "  +------------+    +------------+  +-----+------+",
            "                                          |",
            "                    +------------+  +-----+------+",
            "  (Sewer Shaft) ====# D1 Cistern #--# D2-D3 Oil  |",
            "                    | ~~~ Grate  |  | Chute !    |",
            "                    +------------+  +------------+",
            "  Legend: D1 Entry | D2-D3 Shriekers/Trap | D8-D9 Drakthar Lair",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Flood Season (Levels 4-6)
    // =========================================================================
    {
      title: "Flood Season",
      order: 3,
      levelRange: "4-6",
      location: "Cauldron",
      description:
        "Torrential monsoon rains swell Cauldron's crater lake just as the city's Flood Festival begins, but the sacred wands of control water used to keep the lower districts dry have been stolen. Investigating the theft leads to a violent ambush at the Lucky Monkey roadhouse and down into the sunken Kopru Ruins, where fallen paladin Triel Eldurast and her Hextorite cult plot to drown the city.",
      sections: [
        {
          id: "scap-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Lanterns Over Rising Waters",
          text: "Colored paper lanterns bob along flooded avenues as revelers splash through ankle-deep rainwater during the opening night of Cauldron's Flood Festival. Beneath the music of street drummers, however, an uneasy murmur spreads near the lakeside docks: the dark crater lake has already swallowed the lower stone piers, and the priests who usually push back the tide are nowhere to be seen.",
        },
        {
          id: "scap-ch3-s2",
          kind: "dm-notes",
          title: "Stolen Wands & The Lucky Monkey Ambush (Areas L1–L5)",
          text: "Starting Level: 4. Jenya Urikas urgently summons the party: raiders broke into the Church of St. Cuthbert and stole the eight wands of control water needed to prevent catastrophic flooding.\n- Tracking the Culprits: Witnesses spotted mercenaries wearing jagged iron symbols fleeing down the jungle road toward The Lucky Monkey, a fortified coaching inn run by the retired adventurer Shensen.\n- L1–L3 (Courtyard, Taproom & Stables): By the time the party arrives, a strike force of Hextor cultists, hired thugs, and trained dire baboons led by the brutish mercenary Tongueeater has seized the inn and barricaded the gates.\n- L4–L5 (Upper Balconies & Cellar): Rescuing Shensen and surviving patrons requires breaking the siege without letting Tongueeater torch the stables. Interrogation (Intimidation DC 14) or looted orders reveal the wands were carried south to the submerged Kopru Ruins.",
        },
        {
          id: "scap-ch3-s3",
          kind: "dm-notes",
          title: "The Kopru Ruins — Flooded Halls & Traps (Areas K1–K8)",
          text: "Hidden beneath a vine-choked waterfall lies a pre-human temple built by aquatic kopru sorcerers, now partially flooded and occupied by Triel Eldurast's cult.\n- K1–K3 (Waterfall Entry & Sluice Gallery): Slick mossy stairs drop into knee-deep water. Skum raiders and grimlock sentries use submerged archways for cover. A pressure-plate sluice trap (Perception DC 15, Thieves' Tools DC 15) floods the corridor with a rushing torrent (Str save DC 14 or swept 30 ft. back).\n- K4–K6 (Idol Chamber & Gargoyle Alcoves): Carvings depict serpentine-tailed kopru enslaving humans. Two stone gargoyles animate if intruders touch the silver offering basin.\n- K7–K8 (Barracks & Torture Cell): Cult adepts and a captive Strider of Fharlanghn scout (Fario or Fellian) can be freed here; the scout warns that Triel is preparing a ritual to drain the wands' charges permanently.",
        },
        {
          id: "scap-ch3-s4",
          kind: "dm-notes",
          title: "Triel Eldurast — Sunken Sanctum, Tactics & Milestones",
          text: "The deepest chamber is a half-submerged amphitheater centered on a bone-inlaid altar where the stolen wands glow inside an iron brazier.\n- K9 (Sanctum of the Drowned Tyrant): Triel Eldurast—once a respected Watch captain, now a bitter cleric of Hextor—stands flanked by a pair of skum guards and a bound water elemental (or giant octopus in the surrounding moat).\n- Boss Tactics: Triel opens with Spiritual Weapon and Hold Person on armored front-liners, using the central altar for half cover while her guards shove PCs into the deep pool. If reduced below 25% HP, she attempts to snap a wand unless stopped.\n- Clues & Treasure: Recovering the wands saves Cauldron's lower districts. Triel's iron strongbox holds a wax-sealed letter signed 'T.R.' (Thifirane Rhiavadi) promising Triel a seat among 'the Cagewrights' once Cauldron's faith in the churches is broken.\n- Milestones: Advance to level 5 after liberating the Lucky Monkey; advance to level 6 after defeating Triel and restoring the wands to Cauldron.",
        },
        {
          id: "scap-ch3-s5",
          kind: "handout",
          title: "Handout: Flood Festival Proclamation & Cult Dispatch",
          text: "PROCLAMATION OF THE LORD MAYOR\nCitizens of Cauldron! Rejoice in the Flood Festival, yet keep clear of the Lakeside piers until the Church of St. Cuthbert completes the annual lowering of the waters. Report any tampering with sluice gates immediately.\n\nWater-stained note from Triel Eldurast's chest:\n'Triel—Keep the wands hidden until the lake crests Obsidian Avenue. Panic softens the herd for our patrons' next decree. Destroy this parchment once the waters rise. —T.R.'",
        },
        {
          id: "scap-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — The Kopru Ruins (Sunken Temple)",
          text: [
            "        N           THE KOPRU RUINS                     # = Door",
            "        ^                                               ~ = Deep Water",
            "  +-------------+     +--------------+                  ! = Sluice Trap",
            "  | K9 Sanctum  #-----# K7-K8 Cult   |",
            "  | ~~~ Triel   |     | Barracks &   |",
            "  | Altar/Wands |     | Scout Cell   |",
            "  +------+------+     +------+-------+",
            "         |                   |",
            "  +------+------+     +------+-------+",
            "  | K4-K6 Idol  #-----# K3 Sluice    |",
            "  | & Gargoyles |     | Hall ! ~~~   |",
            "  +-------------+     +------+-------+",
            "                             |",
            "                      +------+-------+",
            "                      | K1-K2 Entry  |=== (Waterfall Ledge)",
            "                      | Skum Watch ~ |",
            "                      +--------------+",
            "  Legend: K1-K2 Entry | K3 Sluice Trap | K9 Triel Boss & Wands",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — The Demonskar Legacy (Levels 6-8)
    // =========================================================================
    {
      title: "The Demonskar Legacy",
      order: 4,
      levelRange: "6-8",
      location: "Cauldron Surrounds",
      description:
        "Political unrest boils over when heavy taxes spark a standoff between Cauldron's authorities and the mining village of Redgorge, while the beloved paladin Alek Tercival rides alone into the blighted Demonskar crater. Tracking Alek through the giant-held caverns of Vaprak's Voice and beyond an ancient mirror portal pits the heroes against the exiled demon Nabthatoron and unveils the Prophecy of the Smoking Eye.",
      sections: [
        {
          id: "scap-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Ash Winds Over Redgorge",
          text: "Blackened basalt cliffs tower above the frontier village of Redgorge, where armed miners huddle behind timber barricades eyeing mercenary banners on the ridge. Beyond the town's northern pass, the sky bruises a permanent ember-red over the Demonskar—a jagged volcanic wound where dead trees twist like charred fingers and distant thunder rumbles from empty clouds.",
        },
        {
          id: "scap-ch4-s2",
          kind: "dm-notes",
          title: "Redgorge Unrest & The Missing Paladin (Areas R1–R3)",
          text: "Starting Level: 6. Cauldron's council imposes punitive new taxes championed by Lord Vhalantru, sparking riots led by merchant Maavu Arlintal and forcing him to flee to Redgorge.\n- R1 (Redgorge Barricades): The party can defuse an imminent clash between Cauldron's hired mercenaries and Redgorge's militia (Persuasion DC 15) or expose a hired agitator trying to provoke bloodshed.\n- R2 (The Chisel's Hall): Village elders explain Redgorge's origin as a bastion built by the ancient order of the Chisel to watch the Demonskar. They report that paladin Alek Tercival—stricken by visions of a burning eye—rode into the blighted crater days ago.\n- R3 (Demonskar Trail): Navigating the sulfur-choked wasteland requires Survival (DC 14) to avoid pyroclastic vents and ambush packs of fiendish hell hounds, leading to a colossal skull-shaped cliff known as Vaprak's Voice.",
        },
        {
          id: "scap-ch4-s3",
          kind: "dm-notes",
          title: "Vaprak's Voice — Giant Caverns & Mirror Puzzle (Areas V1–V6)",
          text: "Vaprak's Voice is a soot-stained cavern complex ruled by hill giants and ogre mercenaries who worship an abyssal presence deeper inside.\n- V1–V2 (Boulder Watch & Giant Hall): Hill giant sentries hurl boulders down the switchback ramp (Dex save DC 14). Stealth (DC 14) or climbing a side chimney bypasses the main chokepoint.\n- V3–V4 (Ogre Pens & Chieftain's Lair): Ogre brutes guard Alek Tercival's wounded warhorse and a terrified scout who confirms Alek pressed deeper into the 'shimmering wall.'\n- V5–V6 (Hall of the Demonskar Mirror): A towering obsidian-framed mirror hums with planar heat. Four carved basalt pedestals around the room depict demonic, angelic, dwarven, and human figures. Aligning the mirror's runes (Arcana or History DC 15, or referencing the Chisel's verse) activates the portal into Nabthatoron's pocket sanctum.",
        },
        {
          id: "scap-ch4-s4",
          kind: "dm-notes",
          title: "Nabthatoron's Sanctum — Boss Tactics, Clues & Milestones",
          text: "Beyond the mirror lies a scorched obsidian shrine where the exiled demon Nabthatoron plots vengeance against Cauldron alongside a Cagewright liaison.\n- V7 (The Corrupted Duel): Alek Tercival stands enthralled by demonic magic, forced to challenge intruders in a tragic duel. Restraining Alek or dispelling the enchantment (Dispel Magic DC 15 or knocking him unconscious) saves his life; killing him weighs heavily on Cauldron's morale.\n- V8 (Nabthatoron's Dais): Nabthatoron (an abyssal fiend lieutenant with fire resistance, Darkness, and summoning powers) fights alongside a bound fire elemental and a Cagewright mage channeling planar tethers.\n- Boss Tactics: Nabthatoron drops Darkness on ranged attackers and teleports behind the party's healer, while the Cagewright mage focuses on buffing and escaping if Nabthatoron falls.\n- Treasure & Lore: Recovering Alek's journal and Nabthatoron's planar shard reveals the 'Sign of the Smoking Eye'—an Abyssal trial on Occipitus tied directly to Cauldron's fate.\n- Milestones: Advance to level 7 upon clearing Vaprak's Voice; advance to level 8 after defeating Nabthatoron and decoding the Smoking Eye prophecy.",
        },
        {
          id: "scap-ch4-s5",
          kind: "handout",
          title: "Handout: Alek Tercival's Final Letter",
          text: "To Jenya Urikas, or whoever finds this journal:\nMy dreams burn with a single smoking eye hovering over Cauldron's lake. The elders of Redgorge swear the ancient fiend bound beneath the Demonskar stirs again, fed by traitors inside our own city walls. I ride to Vaprak's Voice to sever the tether at its root. If I do not return, seek the obsidian mirror and carry the Chisel's lantern into the flame.\n—Sir Alek Tercival",
        },
        {
          id: "scap-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Vaprak's Voice & Nabthatoron's Sanctum",
          text: [
            "        N         VAPRAK'S VOICE & DEMONSKEAR           # = Door",
            "        ^                                               * = Mirror Gate",
            "  +-------------+     +--------------+                  ! = Rockfall",
            "  | V8 Fiend    #-----# V7 Corrupted |",
            "  | Nabthatoron |     | Alek Arena   |",
            "  +-------------+     +------+-------+",
            "                             * (Obsidian Mirror)",
            "  +-------------+     +------+-------+     +------------+",
            "  | V3-V4 Ogre  #-----# V5-V6 Mirror #-----# V2 Giant   |",
            "  | Pens/Horse  |     | Puzzle Hall  |     | Great Hall |",
            "  +-------------+     +--------------+     +------+-----+",
            "                                                  |",
            "                                           +------+-----+",
            "                                           | V1 Cliff   |=== (Demonskar",
            "                                           | Ramp !     |     Trail)",
            "                                           +------------+",
            "  Legend: V1 Entry | V5-V6 Mirror Puzzle | V7 Alek | V8 Nabthatoron",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Test of the Smoking Eye (Levels 8-9)
    // =========================================================================
    {
      title: "Test of the Smoking Eye",
      order: 5,
      levelRange: "8-9",
      location: "Abyss",
      description:
        "Drawn through a planar breach to Occipitus—the 507th layer of the Abyss, a fallen shard of Celestia shaped like a colossal bleeding corpse—the heroes must survive the Test of the Smoking Eye to claim dominion over the plane and reopen a way home. Guided by the smooth-talking half-fiend sorcerer Kaurophon, they endure three brutal planar trials inside Adimarchus's Skull before facing their guide's inevitable betrayal.",
      sections: [
        {
          id: "scap-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Beneath a Weeping Copper Sky",
          text: "The air snaps with ozone and ash as the portal deposits you onto cracked crimson stone. Overhead, a bruised copper sky bleeds warm, metallic rain across plains of bleached bone and jagged basalt. Half a mile distant, a titanic stone skull—half angel, half fiend—rises from the ridge like a ruined cathedral, smoke curling steadily from its hollow left eye socket.",
        },
        {
          id: "scap-ch5-s2",
          kind: "dm-notes",
          title: "Occipitus Wasteland & Kaurophon's Bargain (Areas O1–O3)",
          text: "Starting Level: 8. Occipitus was once ruled by Adimarchus, Demon Prince of Madness, before his mysterious imprisonment left the layer leaderless and unstable.\n- Planar Hazards: Acidic rain showers deal 1d6 acid damage per 10 minutes without shelter (Survival DC 13 to find bone overhangs). Necrotic ash winds impose disadvantage on long-range Perception.\n- O1 (Bone Plains & Vrock Scavengers): A patrol of vrocks and skeletal husks tests the party immediately upon arrival.\n- O2 (Kaurophon's Camp): The suave half-fiend sorcerer Kaurophon rescues or greets the party, offering a truce: he knows the lore of the Test of the Smoking Eye and claims only a newly crowned planar ruler can open the return portal to Cauldron. Insight (DC 17) hints he is hiding his true ambition to claim the throne himself.\n- O3 (Cathedral of Feathers): A ruined celestial basilica draped in charred angel wings; exploring it reveals frescoes depicting Adimarchus's fall from grace and his betrayal into Carceri.",
        },
        {
          id: "scap-ch5-s3",
          kind: "dm-notes",
          title: "The Three Trials of the Smoking Eye (Areas O4–O7)",
          text: "Entering the colossal stone skull initiates the ancient planar succession test. Each trial tests a facet of Abyssal-Celestial rulership.\n- O4 (Trial of Sacrifice — The Bleeding Altar): A locked planar gate demands a genuine sacrifice of vitality or cherished power (a PC permanently or temporarily sheds hit dice/HP or sacrifices a magic item; clever persuasion/Arcana DC 16 identifies the exact blood-price required to satisfy the rune without fatal loss).\n- O5 (Trial of Dominion — The Pillar of Eyes): Fiendish guardians (fire elementals and undead knights) surge from bone alcoves while a rotating pillar fires scorching rays at anyone who hesitates to seize the central command plinth.\n- O6–O7 (Trial of Survival — The Shifting Vault): Gravity inverts every other round (Dex save DC 14 to grab anchor chains) as abyssal shadows hunt the party across floating stone slabs toward the crown chamber.",
        },
        {
          id: "scap-ch5-s4",
          kind: "dm-notes",
          title: "Adimarchus's Skull — Kaurophon's Betrayal & Milestones",
          text: "At the pinnacle of the skull's left eye socket floats a swirling column of pale flame—the Smoking Eye mantle.\n- O8 (The Eye Socket Sanctum): Just as the final guardian falls, Kaurophon drops his charming facade, unleashing Fireball or Wall of Fire to divide the party while summoning demonic allies to buy himself two rounds to step into the flame.\n- Boss Tactics: Kaurophon uses Dimension Door and Greater Invisibility to stay mobile across the circular rim, trying to shove weakened PCs off the 60-foot drop into the skull's jaw.\n- Claiming the Mantle: Once Kaurophon is defeated, one hero steps into the pillar of smoke, gaining the Mark of the Smoking Eye (a minor planar boon granting fire resistance, planar sense, and authority to open Occipitus's return gate to Cauldron—vital later in Chapters 11–12).\n- Milestones: Advance to level 9 upon completing the Three Trials, defeating Kaurophon, and returning through the planar beacon to Cauldron.",
        },
        {
          id: "scap-ch5-s5",
          kind: "handout",
          title: "Handout: Inscriptions of the Smoking Eye",
          text: "Carved into the lintel of the Cathedral of Feathers in Celestial and Abyssal:\n'Three gates guard the Empty Throne of Occipitus:\nFirst, shed what you cherish upon the iron stone.\nSecond, break the wardens and seize the burning plinth.\nThird, endure the falling sky without bending knee.\nWhoso wears the Smoking Eye commands the threshold—yet beware the Prince who waits in chains.'",
        },
        {
          id: "scap-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Occipitus & Adimarchus's Skull",
          text: [
            "        N        ADIMARCHUS'S SKULL (OCCIPITUS)         # = Planar Gate",
            "        ^                                               = = Bone Stairs",
            "                 +--------------+                       * = Smoking Eye",
            "                 | O8 Left Eye  |  (Kaurophon Betrayal)",
            "                 | Sanctum *    |",
            "                 +------+-------+",
            "                        =",
            "  +------------+  +-----+-------+  +------------+",
            "  | O4 Trial:  #--# O6-O7 Vault #--# O5 Trial:  |",
            "  | Sacrifice  |  | Gravity !   |  | Dominion   |",
            "  +-----+------+  +-------------+  +-----+------+",
            "        |                                |",
            "        +---------------+----------------+",
            "                        |",
            "                 +------+-------+",
            "                 | O3 Cathedral |=== (O1-O2 Bone Plains",
            "                 | of Feathers  |     & Kaurophon Camp)",
            "                 +--------------+",
            "  Legend: O3 Entry | O4-O7 Three Trials | O8 Smoking Eye & Boss",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — Secrets of the Soul Pillars (Levels 9-11)
    // =========================================================================
    {
      title: "Secrets of the Soul Pillars",
      order: 6,
      levelRange: "9-11",
      location: "Cauldron",
      description:
        "Returning from the Abyss, the heroes find Cauldron sliding toward authoritarian rule under heavy taxation and the rising influence of the Cathedral of Wee Jas. Guided by the Striders of Fharlanghn, the party infiltrates the ruby-lit temple crypts and breaches a frozen Spellweaver complex beneath the city to consult the crystalline Soul Pillars—battling shadowdancer assassins and priest Ike Iverson to uncover the Cagewrights' grand prophecy.",
      sections: [
        {
          id: "scap-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Ruby Glass and Cold Stone",
          text: "Cauldron feels smaller and colder than the city you left behind. Armored mercenaries patrol the market terraces, and crimson banners hang from the towering spires of the Cathedral of Wee Jas. Beneath the church's shadowed bell tower, a hooded Strider slips a brass key into your palm and whispers of frozen vaults humming with dead voices far below the crypts.",
        },
        {
          id: "scap-ch6-s2",
          kind: "dm-notes",
          title: "Cauldron Politics & Cathedral Infiltration (Areas S1–S4)",
          text: "Starting Level: 9. Meerthan Eliothas of the Striders of Fharlanghn briefs the party: High Priestess Embril Aloustinai has vanished into closed-door council meetings with Lord Vhalantru, leaving her fanatic lieutenant Ike Iverson in charge of the Cathedral of Wee Jas.\n- S1 (Nave & Ruby Cloister): Infiltrating after dusk (Stealth DC 15) or posing as mourners (Deception DC 15) avoids alerting the entire clergy.\n- S2–S3 (Cathedral Crypts & Guarded Ossuary): Patrolled by undead skeletons, a lurking Clay Golem guardian, and Wee Jas temple-trained shadowdancer assassins who teleport between torch shadows.\n- S4 (Hidden Descent): Behind a skull-mosaic reliquary (Investigation DC 16) lies a frost-rimmed spiral stair plunging into an ancient, pre-human hexagonal complex.",
        },
        {
          id: "scap-ch6-s3",
          kind: "dm-notes",
          title: "Frozen Spellweaver Complex — Traps & Guardians (Areas S5–S8)",
          text: "Built millennia ago by six-armed Spellweavers, these hexagonal chambers are encased in unnatural planar rime.\n- S5 (Hexagonal Foyer & Frost Ward): Translucent ice coats the floor (difficult terrain; Dex save DC 14 if dashing). A glyph-warded archway triggers a Cone of Cold trap unless disarmed (Arcana or Thieves' Tools DC 16).\n- S6 (Chamber of Frozen Disks): Floating metallic Spellweaver chromatic disks orbit a shattered conduit. Matching the six-point star pattern (Arcana DC 15) unlocks the inner vault and yields a rare arcane focus.\n- S7–S8 (Assassin Ambush & Bone Vault): Two Soul Pillar Assassins (shadowdancers with sneak attack and silence darts) ambush from recessed balconies alongside armored wights to prevent anyone from reaching the oracle.",
        },
        {
          id: "scap-ch6-s4",
          kind: "dm-notes",
          title: "The Soul Pillars — Ike Iverson, Revelations & Milestones",
          text: "The heart of the complex houses three towering columns of swirling violet crystal trapping ancient spirits capable of answering lore questions.\n- S9 (Hall of the Soul Pillars): Ike Iverson (high-level cleric of Wee Jas) arrives with undead bodyguards and a temple assassin to purge the intruders.\n- Boss Tactics: Ike uses Harm, Flame Strike, and Banishment from behind the pillars for three-quarters cover while his shadowdancer flanks spellcasters. Shattering his unholy focus disrupts his undead control.\n- Consulting the Pillars: Speaking to the bound spirits reveals the Cagewrights' endgame: thirteen conspirators plan to sacrifice thirteen 'Shackleborn' youths (children touched by Carceri's planar resonance, including Terrem from Chapter 1) upon the Tree of Shackled Souls beneath Cauldron to rip open a permanent gate to Carceri and free Adimarchus.\n- Milestones: Advance to level 10 upon breaching the Spellweaver vaults; advance to level 11 after defeating Ike Iverson and learning the Cagewright conspiracy.",
        },
        {
          id: "scap-ch6-s5",
          kind: "handout",
          title: "Handout: Soul Pillar Prophecy — Tree of Shackled Souls",
          text: "Transcript of the whispers spoken by the Crystalline Soul Pillars:\n'Thirteen wrights of iron and blood sit within the crater's shadow. Thirteen marked souls—born when the Red Prison brushed the mountain—must hang upon the Tree of Shackled Souls. When the caldera bleeds fire, the lock of Carceri breaks, and the Mad Prince walks free. Seek first the Eye that wears a noble's mask.'",
        },
        {
          id: "scap-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Cathedral Crypts & Spellweaver Complex",
          text: [
            "        N       WEE JAS CRYPTS & SOUL PILLARS           # = Door",
            "        ^                                               = = Frost Stair",
            "  +-------------+     +--------------+                  ! = Frost Trap",
            "  | S9 Soul     #-----# S7-S8 Ambush |                  * = Soul Pillar",
            "  | Pillars *   |     | Shadowdancer |",
            "  | Ike Iverson |     +------+-------+",
            "  +-------------+            |",
            "                      +------+-------+     +------------+",
            "                      | S6 Chromatic #-----# S5 Frost   |",
            "                      | Disks Vault  |     | Foyer !    |",
            "                      +--------------+     +------+-----+",
            "                                                  =",
            "  +-------------+     +--------------+     +------+-----+",
            "  | S1 Nave &   #-----# S2-S3 Crypts #-----# S4 Secret  |",
            "  | Cloister    |     | Clay Golem   |     | Reliquary  |",
            "  +-------------+     +--------------+     +------------+",
            "  Legend: S1-S4 Cathedral | S5-S8 Frozen Vaults | S9 Soul Pillars",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — Lords of Oblivion (Levels 11-13)
    // =========================================================================
    {
      title: "Lords of Oblivion",
      order: 7,
      levelRange: "11-13",
      location: "Cauldron",
      description:
        "Armed with the Soul Pillars' warning, the heroes strike back against Cauldron's shadow rulers. Infiltrating Lady Thifirane Rhiavadi's noble salon exposes the Last Laugh guild's complicity and points straight to Lord Orbius Vhalantru's lakeside estate—where the city's wealthiest philanthropist is unmasked as a ruthless beholder crime-lord orchestrating the Cagewrights' political coup.",
      sections: [
        {
          id: "scap-ch7-s1",
          kind: "read-aloud",
          title: "Scene: Masks on Lakeside Terrace",
          text: "Crystal chandeliers blaze behind the iron gates of Cauldron's wealthiest lakeside mansions, casting golden ribbons across the dark caldera water. Inside, silk-clad nobles toast the city's prosperity while whispered rumors circulate that Lord Mayor Navalant has not been seen in weeks. Across the courtyard, lifelike marble statues of vanished rivals stare silently toward Vhalantru's domed tower.",
        },
        {
          id: "scap-ch7-s2",
          kind: "dm-notes",
          title: "Rhiavadi's Salon & Unmasking the Conspiracy (Areas M1–M3)",
          text: "Starting Level: 11. The party must gather hard proof before moving openly against a powerful noble house.\n- M1 (Rhiavadi Estate Gala): Entering via forged invitations (Deception DC 16) or rooftop infiltration (Stealth DC 16) lets the heroes slip past Last Laugh bodyguards and charmed servants.\n- M2 (Thifirane's Study): Breaking into Lady Rhiavadi's locked cipher desk (Thieves' Tools DC 17) uncovers the Cagewright guest ledger, correspondence with Embril Aloustinai, and proof that Lord Mayor Severen Navalant was secretly abducted and replaced by a double or silenced.\n- M3 (Last Laugh Counter-Strike): Jil or a squad of elite Last Laugh rogues ambushes the party on the way out; capturing a lieutenant confirms that Lord Vhalantru rarely walks his own upper halls—and keeps a gallery of stone statues in his cellar.",
        },
        {
          id: "scap-ch7-s3",
          kind: "dm-notes",
          title: "Vhalantru's Manor — Statue Gallery & Vertical Shafts (Areas V1–V5)",
          text: "Vhalantru's sprawling estate is subtly engineered for a floating mastermind disguised by a powerful illusion/polymorph charm.\n- V1–V2 (Grand Foyer & Guard Quarters): Elite mercenary guards and a pair of gargoyle sentries patrol the ground floor. Magical alarm glyphs guard the inner stair (Arcana DC 16).\n- V3 (The Gallery of Rivals): A chilling hall lined with hyper-realistic stone statues—former councilors, merchants, and Striders petrified by a beholder's eye ray (Medicine or Investigation DC 14 notices frightened expressions and dust-free clothing folds).\n- V4–V5 (Vertical Shafts & Prison Cell): Smooth, ladderless 60-foot vertical chimneys connect the cellar to the domed upper sanctum. In a warded cell off the cellar, the heroes can rescue the real Lord Mayor Severen Navalant (or recover his signet and confession).",
        },
        {
          id: "scap-ch7-s4",
          kind: "dm-notes",
          title: "The Beholder Crime-Lord — Tactics, Fallout & Milestones",
          text: "The circular domed sanctum at the manor's peak features floating platforms, velvet drapes, and murder-holes leading to side chutes.\n- V6 (Orbius Vhalantru's Domed Sanctum): Stripping away his human guise, Lord Vhalantru hovers as a massive, scarred beholder flanked by two beholder zombie thralls (or charmed noble guards).\n- Boss Tactics: Vhalantru stays 30–40 feet aloft, sweeping his central Antimagic Cone over spellcasters while firing Disintegration, Telekinetic, and Petrification rays from oblique angles. He ducks into side shafts to break line of sight between turns.\n- Clues & Fallout: Slaying Vhalantru shatters the Cagewrights' political grip on Cauldron, restores Navalant's authority, and yields Vhalantru's planar scrying notes—warning that the surviving Cagewrights have accelerated their timetable and are already priming the magma chamber below the city.\n- Milestones: Advance to level 12 after exposing Rhiavadi's salon; advance to level 13 upon defeating Vhalantru and freeing the Lord Mayor.",
        },
        {
          id: "scap-ch7-s5",
          kind: "handout",
          title: "Handout: Rhiavadi's Coded Ledger & Vhalantru's Note",
          text: "Excerpt decoded from Lady Rhiavadi's velvet-bound ledger:\n- 'Thirteen vessels secured; the orphan Terrem remains watched.'\n- 'Navalant neutralized and stored beneath the Lakeside estate.'\n- 'O.V. advises accelerating the Undercauldron ignition if the St. Cuthbert meddlers survive the Soul Pillars.'\n\nScrap pinned beside Vhalantru's scrying basin:\n'Embril—If my estate falls, pull the magma plugs immediately. Let the city burn while we complete the Tree.'",
        },
        {
          id: "scap-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — Vhalantru's Manor & Beholder Sanctum",
          text: [
            "        N         VHALANTRU'S MANOR (CAULDRON)          # = Door",
            "        ^                                               = = Vertical",
            "                 +--------------+                           Shaft",
            "                 | V6 Domed     |  (Beholder Boss)",
            "                 | Sanctum      |  (40 ft. Ceiling)",
            "                 +------+-------+",
            "                        = (60 ft. Smooth Chimney)",
            "  +------------+  +-----+-------+  +------------+",
            "  | V5 Mayor's #--# V4 Cellar   #--# V3 Statue  |",
            "  | Cell       |  | Hub & Wards |  | Gallery    |",
            "  +------------+  +-----+-------+  +-----+------+",
            "                        |                |",
            "                  +-----+----------------+------+",
            "                  | V1-V2 Grand Foyer & Guards  |",
            "                  +-------------#---------------+",
            "                                | (Lakeside Gate)",
            "  Legend: V1-V2 Entry | V3 Petrified Rivals | V5 Mayor | V6 Boss",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 8 — Foundations of Flame (Levels 13-14)
    // =========================================================================
    {
      title: "Foundations of Flame",
      order: 8,
      levelRange: "13-14",
      location: "Undercauldron",
      description:
        "With Vhalantru dead, the surviving Cagewrights detonate arcane wards inside Cauldron's dormant magma chamber to mask their final ritual. As pyroclastic ash, lava fissures, and invading fire elementals tear the caldera city apart, the heroes race through collapsing districts to coordinate evacuations, fend off a swooping red dragon, and descend into the superheated Undercauldron vents.",
      sections: [
        {
          id: "scap-ch8-s1",
          kind: "read-aloud",
          title: "Scene: The Caldera Wakes",
          text: "A deep, bone-rattling roar splits the morning sky as Cauldron's placid crater lake boils over in a towering pillar of scalding steam. Cobblestones buckle along Obsidian Avenue, belching orange light from jagged fissures while glowing cinders rain onto thatch and slate. Bells clang wildly from every steeple as thousands of terrified citizens surge toward the city gates.",
        },
        {
          id: "scap-ch8-s2",
          kind: "dm-notes",
          title: "Disaster Triage — Evacuation of Cauldron (Areas E1–E4)",
          text: "Starting Level: 13. Run the first half as a high-tempo disaster-movie rescue sequence where every choice saves lives and builds alliances.\n- Environmental Hazards: Falling lava bombs (Dex save DC 15, 4d6 fire + 2d6 bludgeoning), choking ash clouds (Con save DC 13 or poisoned for 1 round), and collapsing terraces.\n- E1 (Lantern Street Orphanage Collapse): The orphanage roof caves in as fire elementals erupt from a cracked cistern. Clearing debris (Athletics DC 15) and shielding Gretchen and the children buys time for evacuation.\n- E2 (Lakeside Docks & Steam Surge): Boiling geysers trap refugees on the stone quays; creative magic (Wall of Force, Control Water, Fly) ferries dozens to safety.\n- E3–E4 (West Gate Bottleneck & Looters): Panicked crowds jam the narrow caldera exit while mercenary looters and Alleybasher thugs rob fleeing carts. Inspiring leadership (Persuasion or Intimidation DC 16) restores order.",
        },
        {
          id: "scap-ch8-s3",
          kind: "dm-notes",
          title: "Skies of Ash — Red Dragon & Fiendish Raiders (Areas E5–E6)",
          text: "As the eruption peaks, predators drawn by the volcanic heat descend on the smoking crater.\n- E5 (Church of St. Cuthbert Stand): Jenya Urikas holds a healing triage line while magma paraelementals and fiendish hell hounds pour from cracked sewer grates. Defending the square preserves Cauldron's surviving leadership.\n- E6 (Brood of Hookface): Drawn by the awakening volcano, a young-to-adult red dragon (offspring of the legendary wyrm Hookface) swoops through the ash plumes to strafe the refugee column and plunder the noble treasury.\n- Aerial Tactics: The dragon uses thick smoke for cover between breath weapon recharges. Driving it off (reducing it below 40% HP) or slaying it rallies the city's defenders and clears the road to Redgorge.",
        },
        {
          id: "scap-ch8-s4",
          kind: "dm-notes",
          title: "Undercauldron Magma Vents — Sealing the Breach & Milestones",
          text: "To stop the entire crater floor from collapsing before the evacuation finishes, the party descends into the glowing lava tubes beneath the lake.\n- U1–U2 (Superheated Tunnels): Extreme heat requires fire resistance or Con saves (DC 14) every 10 minutes. Narrow basalt bridges span bubbling magma rivers.\n- U3 (The Ignition Conduit): A Cagewright pyromancer and two fire elementals channel energy into a cracked Spellweaver siphon keeping the eruption active.\n- Boss Tactics: The pyromancer uses Wall of Fire to trap melee heroes on the bridge while elementals attempt to shove foes into the lava (6d10 fire damage). Destroying the siphon crystals stabilizes the caldera long enough for Cauldron's survivors to escape—and a dying Cagewright herald lets slip the entrance to the Thirteen Cages beneath the volcanic heart.\n- Milestones: Advance to level 14 upon completing the city evacuation, repelling the dragon, and sealing the Undercauldron conduit.",
        },
        {
          id: "scap-ch8-s5",
          kind: "handout",
          title: "Handout: Lord Mayor's Eruption Evacuation Order",
          text: "EMERGENCY DECREE — CITY OF CAULDRON\n1. All districts below Obsidian Avenue are to evacuate immediately toward the West Gate and Redgorge Road.\n2. The Church of St. Cuthbert serves as primary triage for the wounded.\n3. Able-bodied defenders are directed to clear the West Gate switchback and hold back elemental incursions.\n4. To the Heroes of Cauldron: Find whatever is feeding the caldera beneath the lake and shut it down before the rim collapses.\n—Severen Navalant, Lord Mayor",
        },
        {
          id: "scap-ch8-map",
          kind: "dm-notes",
          title: "ASCII Map — Cauldron Evacuation & Undercauldron Vents",
          text: [
            "        N       CAULDRON ERUPTION & UNDERCAULDRON       # = Gate/Breach",
            "        ^                                               ~ = Lava/Steam",
            "  +-------------+     +--------------+                  ! = Ash Fall",
            "  | E1 Orphanage#-----# E5 St.Cuth.  |  (E6 Dragon Overhead)",
            "  | Collapse !  |     | Triage Sq.   |",
            "  +------+------+     +------+-------+",
            "         |                   |",
            "  +------+------+     +------+-------+     +------------+",
            "  | E3-E4 West  #-----# E2 Boiling   #=====# U1-U2 Lava |",
            "  | Gate Escape |     | Lake Docks ~ |     | Bridges ~  |",
            "  +-------------+     +--------------+     +------+-----+",
            "                                                  |",
            "                                           +------+-----+",
            "                                           | U3 Magma   |",
            "                                           | Conduit !  |",
            "                                           +------------+",
            "  Legend: E1-E5 City Rescue | E6 Dragon | U1-U3 Undercauldron",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 9 — Thirteen Cages (Levels 14-16)
    // =========================================================================
    {
      title: "Thirteen Cages",
      order: 9,
      levelRange: "14-16",
      location: "Plague Lands",
      description:
        "Following the Cagewrights' trail into the volcanic heart and blighted Plague Lands rift beneath the caldera, the heroes storm the cult's inner sanctum where the ancient Spellweaver artifact known as the Tree of Shackled Souls hangs over a planar abyss. Battling demodands and the surviving Cagewright masters, the party must free the thirteen captive Shackleborn—including Terrem—before the Carceri gateway rips wide open.",
      sections: [
        {
          id: "scap-ch9-s1",
          kind: "read-aloud",
          title: "Scene: Chains Above the Abyssal Rift",
          text: "Beyond the cracked obsidian threshold, the tunnel opens into a breathtaking volcanic cathedral miles beneath the earth. Thirteen iron cages hang like grotesque fruit from the metallic branches of a colossal, inverted black tree suspended over a swirling crimson whirlpool. Armored fiends pace the catwalks below as robed cultists chant in unison, their voices vibrating through the iron chains.",
        },
        {
          id: "scap-ch9-s2",
          kind: "dm-notes",
          title: "Approaching the Rift & Demodand Barracks (Areas C1–C4)",
          text: "Starting Level: 14. The volcanic fissures bleed directly into a blighted planar borderland tainted by Carceri's rotting aura.\n- C1 (Obsidian Watchpost): Kelubar and farastu demodands (use armanite/star spawn/barlgura analogs with acidic slime and grappling chains) guard the bridge spanning a magma gorge.\n- C2–C3 (Demodand Barracks & Ward Engine): Disabling the planar anchor crystals here (Arcana DC 17 or 60 damage per crystal) weakens the teleportation wards across the chamber, allowing the party to use Dimension Door freely.\n- C4 (Cagewright Preparation Vault): Holds ritual robes, spell scrolls, and the full manifest of the thirteen Shackleborn—confirming that Terrem Kharatys and twelve other Cauldron citizens are suspended alive in the main hall.",
        },
        {
          id: "scap-ch9-s3",
          kind: "dm-notes",
          title: "The Tree of Shackled Souls — Rescuing the Thirteen (Areas C5–C7)",
          text: "The central cavern is a three-dimensional battlefield of iron catwalks, dangling cages, and pulsing arcane ley lines.\n- C5 (Catwalk Ring): Narrow 10-foot iron walkways ring the abyssal chasm. High winds and telekinetic blasts threaten to hurl combatants into the crimson rift below (Dex save DC 16 to catch the railing).\n- C6 (The Thirteen Cages): Each cage is locked by both an iron padlock (Thieves' Tools DC 17) and a soul-siphon tether (Dispel Magic DC 16 or severing the chain). Every two rounds the ritual continues, the rift widens and summons another fiend.\n- C7 (Ritual Siphon Dais): Three Cagewright mages maintain the core chant. Breaking their concentration halts the soul drain and saves the remaining captives.",
        },
        {
          id: "scap-ch9-s4",
          kind: "dm-notes",
          title: "The Cagewright Masters — Boss Tactics & Milestones",
          text: "High Priestess Embril Aloustinai, the demon-blooded warlord Dyr'ryd, and a shator demodand commander defend the Tree's trunk.\n- C8 (Heart of the Tree): Embril casts high-level necromancy and defensive barriers from the upper boughs while Dyr'ryd and the shator demodand pin down melee heroes on the central platform.\n- Boss Tactics: Prioritize silencing or counterspelling Embril before she unleashes Destruction or Mass Inflict Wounds. Freeing Terrem and disrupting at least seven cages overloads the Tree of Shackled Souls, triggering a violent planar backlash that shatters the ritual.\n- Aftermath & Clue: As the Tree fractures, a surviving Cagewright lieutenant escapes through a jungle-scented teleportation circle—leaving behind a bronze tuning key stamped with a coiled serpent pointing to Shatterhorn.\n- Milestones: Advance to level 15 upon breaching the outer demodand defenses; advance to level 16 after shattering the Tree of Shackled Souls and rescuing the Shackleborn.",
        },
        {
          id: "scap-ch9-s5",
          kind: "handout",
          title: "Handout: The Thirteen Shackleborn Manifest",
          text: "CAGEWRIGHT RITUAL LEDGER — FINAL CONVERGENCE\n'Thirteen souls marked by the Red Prison's shadow, bound to the Spellweaver Tree:\n1. Terrem Kharatys (Orphanage, primary conduit)\n2–13. Twelve Cauldron-born citizens harvested during the Flood and Eruption.\nContingency: Should the Tree suffer interruption, High Commander retreats to Shatterhorn Citadel with the Carceri Tuning Key to force a secondary breach.'",
        },
        {
          id: "scap-ch9-map",
          kind: "dm-notes",
          title: "ASCII Map — The Thirteen Cages & Tree of Shackled Souls",
          text: [
            "        N        THE THIRTEEN CAGES (VOLCANO HEART)     # = Iron Gate",
            "        ^                                               ~ = Rift Chasm",
            "                 +--------------+                       * = Cage/Tree",
            "                 | C8 Tree Core |  (Embril & Dyr'ryd)",
            "                 | ~~~ * ~~~    |",
            "                 +------+-------+",
            "                        |",
            "  +------------+  +-----+-------+  +------------+",
            "  | C6 West    #--# C7 Siphon   #--# C6 East    |",
            "  | Cages *    |  | Ritual Dais |  | Cages *    |",
            "  +-----+------+  +-----+-------+  +-----+------+",
            "        |               |                |",
            "  +-----+------+  +-----+-------+  +-----+------+",
            "  | C4 Vault   #--# C5 Catwalk  #--# C2-C3 Ward |",
            "  | Manifest   |  | Bridge ~    |  | Engine     |",
            "  +------------+  +-----+-------+  +------------+",
            "                        #",
            "                 [C1 Demodand Watch]",
            "  Legend: C1-C3 Outer | C6 Shackleborn Cages | C8 Cagewright Bosses",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 10 — Strike on Shatterhorn (Levels 16-17)
    // =========================================================================
    {
      title: "Strike on Shatterhorn",
      order: 10,
      levelRange: "16-17",
      location: "Shatterhorn",
      description:
        "Pursuing the fleeing Cagewright leadership into the steaming jungle south of Cauldron, the heroes assault Shatterhorn—an ancient, half-sunken yuan-ti ziggurat fortress repurposed as the cult's hidden staging citadel. Fighting through venomous jungle ambushes, serpent-folk defenders, and trapped temple tiers, the party storms the inner war-room to crush the last Cagewright commanders and seize the Carceri planar key.",
      sections: [
        {
          id: "scap-ch10-s1",
          kind: "read-aloud",
          title: "Scene: Serpents in the Canopy",
          text: "Humid jungle mist clings to moss-draped obsidian terraces where a shattered stone spire thrusts above the emerald canopy like a broken fang. Coiled serpent reliefs leer from every crumbling staircase, and the air smells of wet copper, incense, and venom. High atop the ziggurat's cracked crown, a bruised purple beacon pulses in rhythm with a distant planar heartbeat.",
        },
        {
          id: "scap-ch10-s2",
          kind: "dm-notes",
          title: "Jungle Approaches & Outer Ziggurat (Areas H1–H4)",
          text: "Starting Level: 16. Shatterhorn sits deep in a flooded jungle sinkhole ringed by watchtowers and snake-infested moats.\n- H1 (Sunken Causeway): Narrow stepping-stones cross dark water prowled by giant constrictor snakes and submerged yuan-ti malison archers. Poisoned arrow volleys target anyone caught without cover.\n- H2 (Gate of Fangs): Heavy bronze doors carved with twin vipers hide a deadly cloudkill/poison-gas nozzle (Perception DC 18, Thieves' Tools DC 18; Con save DC 17 for 8d8 poison damage).\n- H3–H4 (Outer Barracks & Venom Pools): Yuan-ti purebloods, malisons, and captive jungle mercenaries garrison the lower tier. Freeing a captured Strider spy provides a rough sketch of the upper sanctum's guard rotation.",
        },
        {
          id: "scap-ch10-s3",
          kind: "dm-notes",
          title: "Inner Temple Tiers & Cagewright Vaults (Areas H5–H7)",
          text: "The ziggurat's middle levels blend ancient yuan-ti stonework with iron Cagewright reinforcement plates.\n- H5 (Hall of Coiled Mirrors): Illusionary reflections confuse ranged attacks (Investigation DC 17 to discern true targets) while a yuan-ti anathema/abomination warlord ambushes from above.\n- H6 (Arcane Foundry): Surviving Cagewright artificers maintain planar resonators and iron golems. Sabotaging the resonators weakens the protective ward around the summit war-room.\n- H7 (Reliquary of the Broken Horn): Holds ancient yuan-ti artifacts, antitoxins, and a bound planar map showing how the destabilized Tree of Shackled Souls ripped an emergency rift through the Underdark kuo-toa temple of Bhal-Hamatugn directly into Occipitus.",
        },
        {
          id: "scap-ch10-s4",
          kind: "dm-notes",
          title: "Summit War-Room — Boss Tactics, Tuning Key & Milestones",
          text: "At Shatterhorn's cracked pinnacle, the remaining Cagewright high commanders prepare their final desperate jump to Carceri.\n- H8 (The Shattered Spire): A yuan-ti abomination high priestess, the last Cagewright archmage, and two armored fiendish bodyguards defend a swirling planar brazier.\n- Boss Tactics: The archmage opens with Time Stop or Prismatic Spray while the abomination uses Suggestion, darkness, and constriction to lock down martial heroes. Knocking the archmage off the broken parapet or breaking the planar brazier turns the tide.\n- Reward & Hook: Claiming the Carceri Tuning Key and decoded war-room dispatches reveals that a splinter Cagewright vanguard—guided by the mad dwarven prophet Zenith Splintershield—is already forcing open a planar breach through the sunken kuo-toa temple of Bhal-Hamatugn on the border of Occipitus.\n- Milestones: Advance to level 17 upon conquering Shatterhorn and securing the Carceri Tuning Key.",
        },
        {
          id: "scap-ch10-s5",
          kind: "handout",
          title: "Handout: Captured Cagewright Dispatch from Shatterhorn",
          text: "BLOOD-SEALED DISPATCH — SHATTERHORN COMMAND\n'Cauldron is lost, and the Tree lies in splinters, yet the Prince's awakening cannot be halted. Our vanguard has harnessed the kuo-toa god-engines at Bhal-Hamatugn to tear a direct rift into Occipitus. The mad dwarf Zenith Splintershield sings the chains loose as we speak. Hold Shatterhorn until the Tuning Key is delivered, then burn the fortress behind us.'",
        },
        {
          id: "scap-ch10-map",
          kind: "dm-notes",
          title: "ASCII Map — Shatterhorn Jungle Citadel",
          text: [
            "        N         SHATTERHORN JUNGLE CITADEL            # = Bronze Door",
            "        ^                                               ~ = Snake Moat",
            "                 +--------------+                       ! = Poison Trap",
            "                 | H8 Summit    |  (Cagewright &",
            "                 | Spire & Key  |   Yuan-ti Boss)",
            "                 +------+-------+",
            "                        =",
            "  +------------+  +-----+-------+  +------------+",
            "  | H7 Planar  #--# H5 Mirror   #--# H6 Arcane  |",
            "  | Reliquary  |  | Hall        |  | Foundry    |",
            "  +------------+  +-----+-------+  +------------+",
            "                        |",
            "  +------------+  +-----+-------+  +------------+",
            "  | H3 Barracks#--# H2 Fang     #--# H4 Venom   |",
            "  | & Spy Cell |  | Gate !      |  | Pools ~    |",
            "  +------------+  +-----+-------+  +------------+",
            "                        | ~~~ [H1 Sunken Causeway]",
            "  Legend: H1-H2 Entry | H5-H7 Inner Tiers | H8 Summit Boss & Key",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 11 — Zenith Trajectory (Levels 17-19)
    // =========================================================================
    {
      title: "Zenith Trajectory",
      order: 11,
      levelRange: "17-19",
      location: "Occipitus, Abyss",
      description:
        "Racing to intercept the final Cagewright vanguard, the heroes plunge into Bhal-Hamatugn—an ancient Underdark kuo-toa temple torn halfway into the Abyssal layer of Occipitus by the destabilized planar rift. Amidst eldritch brine pools and fanatical fish-folk, they confront the deranged dwarven prophet Zenith Splintershield and harness the Smoking Eye mantle to pry open the final threshold to Carceri's Skullrot Asylum.",
      sections: [
        {
          id: "scap-ch11-s1",
          kind: "read-aloud",
          title: "Scene: Brine and Brimstone",
          text: "Where subterranean limestone meets the weeping copper sky of Occipitus, gravity twists sideways. Cascading waterfalls of luminescent Underdark brine plunge upward into red Abyssal clouds around the barnacle-crusted spires of Bhal-Hamatugn. Hundreds of glassy-eyed kuo-toa chant from slick basalt ledges as a crazed dwarven voice echoes across the rift, hailing the coming of the Shackled Prince.",
        },
        {
          id: "scap-ch11-s2",
          kind: "dm-notes",
          title: "Bhal-Hamatugn Planar Fringe & Kuo-Toa Defenses (Areas Z1–Z4)",
          text: "Starting Level: 17. The ancient kuo-toa temple of Bhal-Hamatugn has been half-swallowed by Occipitus, fusing Underdark flood-tunnels with Abyssal bone-reefs.\n- Planar Anomaly: Spells that summon water or lightning deal +1d8 extra damage, while uncontrolled teleportation risks a 10-foot drift toward the brine chasm (Arcana DC 16 to stabilize).\n- Z1–Z2 (Floating Spires & Brine Locks): Kuo-toa archpriests, monitors, and abyssal-touched whips use sticky shields and lightning-charged harpoons to drag heroes into boiling pools.\n- Z3–Z4 (Shrine of the Drowned Eye & Abyssal Leviathan): A massive fiendish aboleth or abyssal leviathan lurks beneath the flooded nave, telepathically probing the party's fears while Cagewright warlocks reinforce the rift.",
        },
        {
          id: "scap-ch11-s3",
          kind: "dm-notes",
          title: "Zenith Splintershield — The Mad Prophet (Areas Z5–Z6)",
          text: "Deep inside the temple's upside-down dome sits Zenith Splintershield—a legendary dwarven scion driven mad by years of isolation and Shackleborn whispers, now revered by the kuo-toa as a living oracle.\n- Z5 (Antechamber of Whispering Shells): Acoustic illusions replay the heroes' past failures (Wis save DC 17 or frightened for 1 round). Rescuing a wounded dwarven kinsman (Daled or a Splintershield scout) reveals Zenith's true name and tragic history.\n- Z6 (The Prophet's Dais): Zenith fights like a berserk dwarven warlord empowered by Abyssal lightning and surrounded by fanatical kuo-toa guards and summoned fiends.\n- Resolution Options: Subduing Zenith non-lethally or piercing his madness with Greater Restoration + Persuasion (DC 18) restores his sanity briefly; in gratitude, he hands over his dwarven runestone and reveals the exact harmonic alignment needed to breach Skullrot without alerting Adimarchus's outer wardens.",
        },
        {
          id: "scap-ch11-s4",
          kind: "dm-notes",
          title: "Stabilizing the Carceri Breach — Tactics & Milestones",
          text: "With Zenith subdued or defeated, the heroes must survive a final Abyssal counter-surge while aligning the Shatterhorn Tuning Key and the Smoking Eye mantle.\n- Z7 (The Occipitus Threshold): A shator demodand herald and two marilith/balor-tier abyssal enforcers emerge from the rift to seal the passage behind the Cagewrights.\n- Boss Tactics: One hero bearing the Mark of the Smoking Eye must spend two actions at the rift plinth (Arcana or Concentration DC 17) while the rest of the party holds off the fiendish vanguard on the slick stone causeway.\n- Opening the Final Door: Once stabilized, the crimson whirlpool clears into a stark, iron-ringed archway overlooking a sky of red orbs—Carceri, and the looming silhouette of Skullrot Asylum.\n- Milestones: Advance to level 18 after clearing Bhal-Hamatugn's outer shrines; advance to level 19 upon resolving Zenith Splintershield and opening the breach to Carceri.",
        },
        {
          id: "scap-ch11-s5",
          kind: "handout",
          title: "Handout: Zenith Splintershield's Mad Prophecies",
          text: "Chalked in frantic dwarven runes across the brine-slick walls of Bhal-Hamatugn:\n'The fish-folk sing, the mountain bleeds, the Eye looks down through smoke and bone! Thirteen chains snapped in the dark, yet one iron ward still holds the Angel of Madness in Skullrot's pit. Bring the Eye of Occipitus and the Horn's Key, lest the Red Prison swallow Cauldron whole!'",
        },
        {
          id: "scap-ch11-map",
          kind: "dm-notes",
          title: "ASCII Map — Bhal-Hamatugn Abyssal Rift",
          text: [
            "        N       BHAL-HAMATUGN (OCCIPITUS RIFT)          # = Water Lock",
            "        ^                                               ~ = Brine Chasm",
            "                 +--------------+                       * = Carceri Gate",
            "                 | Z7 Occipitus |===> (To Skullrot)",
            "                 | Threshold *  |",
            "                 +------+-------+",
            "                        |",
            "  +------------+  +-----+-------+  +------------+",
            "  | Z5 Shell   #--# Z6 Prophet  #--# Z4 Abyssal |",
            "  | Antechamb. |  | Zenith Dais |  | Leviathan ~|",
            "  +------------+  +-----+-------+  +-----+------+",
            "                        |                |",
            "                  +-----+----------------+------+",
            "                  | Z3 Nave of the Drowned Eye  |",
            "                  +-------------+---------------+",
            "                                # (Z1-Z2 Floating Spires ~)",
            "  Legend: Z1-Z4 Kuo-Toa Temple | Z6 Zenith | Z7 Carceri Breach",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 12 — Asylum (Levels 19-20)
    // =========================================================================
    {
      title: "Asylum",
      order: 12,
      levelRange: "19-20",
      location: "Cauldron",
      description:
        "As Carceri's planar overlap bleeds directly into the skies above ruined Cauldron, the heroes step through the breach into Skullrot—the horrific iron-and-bone asylum where Adimarchus, Demon Prince of Madness, has been chained for centuries. Navigating deranged wards, demodand jailers, and bone-devil wardens, the party confronts the Demon Prince in a mythic two-phase battle to sever Cauldron's planar shackle forever.",
      sections: [
        {
          id: "scap-ch12-s1",
          kind: "read-aloud",
          title: "Scene: The Red Orbs Above Cauldron",
          text: "Through the torn sky above Cauldron's smoking caldera, a string of glowing crimson moons hangs impossibly close—Carceri bleeding straight into the Material Plane. Stepping across the iron threshold lands you on the jagged courtyard of Skullrot Asylum, a sprawling fortress of rusted bars, weeping stone, and echoing laughter where broken chains rattle against the wind.",
        },
        {
          id: "scap-ch12-s2",
          kind: "dm-notes",
          title: "Skullrot Courtyard & Outer Wards (Areas A1–A4)",
          text: "Starting Level: 19. Skullrot is a living monument to Carceri's cruelty—a prison-asylum built to break immortals.\n- Planar Madness Aura: Any creature failing a Wisdom save (DC 17) when entering a major ward suffers fleeting hallucinations (disadvantage on next initiative or Wisdom check; calmed by Calm Emotions or Greater Restoration).\n- A1 (The Iron Courtyard): Swarms of lemures, manes, and cackling inmates surge around barbed barricades while demodand snipers fire from guard towers.\n- A2–A3 (Cellblock of Broken Wings & Warden's Gallery): A chain-wrapped bone devil warden and shator demodands oversee torture engines. Freeing a lucid celestial prisoner grants a one-time blessing (restores one 6th-level or lower spell slot or grants immunity to frightened/charmed for 1 hour).\n- A4 (Hall of Shattered Mirrors): Displays fleeting visions of Adimarchus's past—once a radiant fallen angel who conquered Occipitus before Graz'zt's treachery trapped him in Carceri.",
        },
        {
          id: "scap-ch12-s3",
          kind: "dm-notes",
          title: "The Inner Oubliette & Breaking the Shackle (Areas A5–A6)",
          text: "The deepest wing of Skullrot aligns directly with Cauldron's volcanic heart; ghostly images of Cauldron's streets shimmer through the iron floor grates.\n- A5 (The Restraint Engine): Three massive planar chain-winches anchor Skullrot to Cauldron. Surviving Cagewright fanatics and an iron golem warden guard the levers. Shattering the winches prevents Adimarchus from pulling Cauldron into Carceri even if the battle drags on.\n- A6 (Threshold of the Mad Prince): A 30-foot iron cell door hangs half-melted off its hinges, inscribed with warning sigils in Abyssal and Celestial. Resting here is impossible—the heartbeat of the Demon Prince shakes dust from the ceiling.",
        },
        {
          id: "scap-ch12-s4",
          kind: "dm-notes",
          title: "Adimarchus, Demon Prince of Madness — Finale & Epilogue",
          text: "Inside the colossal domed oubliette floats Adimarchus, shackled by smoking iron tethers that snap one by one as the heroes enter.\n- A7 (Adimarchus's Oubliette — Phase 1, Demon Form): Towering, winged, and wreathed in abyssal fire, Adimarchus fights with brutal multiattacks, Maddening Scream (Wis save DC 20), and Lair Actions that invert gravity or summon swarms of manes/lemures.\n- Phase 2 (Angelic-Madness Form): When reduced to 0 HP in Demon Form, Adimarchus sheds his monstrous husk in a blinding flash, reforming as a terrifying, razor-winged fallen angel radiating psychic dissonance (auras of confusion, teleporting blade strikes, and telekinetic chain lashes). The bearer of the Smoking Eye has advantage on saves against his madness aura and can anchor him against teleportation.\n- Victory & Epilogue: Slaying Adimarchus permanently shatters the Carceri tether. Skullrot recedes into the crimson void, the volcanic ash over Cauldron clears under cool rain, and the heroes—now level 20 legends—return to rebuild the free city of Cauldron.",
        },
        {
          id: "scap-ch12-s5",
          kind: "handout",
          title: "Handout: Carceri Asylum Dossier — Subject: Adimarchus",
          text: "SKULLROT WARDEN'S LOG — CELL 000 (HIGHEST CONTAINMENT)\nSubject: Adimarchus, Former Lord of Occipitus (Fallen Celestial / Demon Prince)\nCondition: Fractured dual psyche. Alternates between Abyssal wrath-form and lucid angelic terror-form when critically wounded.\nWarning: Subject's followers on the Material Plane ('Cagewrights') have tethered this oubliette to a volcanic caldera. If the chains break before the subject is destroyed, the entire mortal city will be dragged into Carceri.",
        },
        {
          id: "scap-ch12-map",
          kind: "dm-notes",
          title: "ASCII Map — Skullrot Asylum & Adimarchus's Oubliette",
          text: [
            "        N        SKULLROT ASYLUM (CARCERI FINALE)       # = Iron Gate",
            "        ^                                               ! = Madness Aura",
            "                 +--------------+                       * = Chain Winch",
            "                 | A7 Oubliette |  (Adimarchus Boss:",
            "                 | Demon/Angel  |   2-Phase Finale)",
            "                 +------+-------+",
            "                        # (A6 Melted Cell Door)",
            "  +------------+  +-----+-------+  +------------+",
            "  | A5 Winch * #--# A4 Hall of  #--# A5 Winch * |",
            "  | West Chain |  | Mirrors !   |  | East Chain |",
            "  +------------+  +-----+-------+  +------------+",
            "                        |",
            "  +------------+  +-----+-------+  +------------+",
            "  | A2 Cell    #--# A3 Warden   #--# A1 Iron    |",
            "  | Celestial  |  | Bone Devil  |  | Courtyard  |",
            "  +------------+  +-------------+  +-----+------+",
            "                                         # (Cauldron Breach)",
            "  Legend: A1-A3 Wards | A5 Chain Winches | A7 Adimarchus Finale",
          ].join("\n"),
        },
      ],
    },
  ];
}
