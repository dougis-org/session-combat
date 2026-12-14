import type { TemplateChapter } from "../../types";

/**
 * Full 6-chapter DM guide structure for Empire of the Ghouls (EotG, Kobold Press Midgard 5e).
 * Preserves exact canonical order (1-6), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function eotgChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — The Spite House (Levels 1-3)
    // =========================================================================
    {
      title: "The Spite House",
      order: 1,
      levelRange: "1-3",
      location: "Zobeck",
      description:
        "In the clockwork-driven Free City of Zobeck, a tavern brawl over a falsely accused kobold pulls the party into a string of disappearances beneath the streets. Following clues through the Cartways and forgotten catacombs, the heroes uncover a narrow, grudge-built townhouse—the Spite House—concealing a blood-cult cellar, a Red Portal breach, and the first tendrils of the subterranean Ghoul Imperium.",
      sections: [
        {
          id: "eotg-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Brass Gears and Angry Torches in Zobeck",
          text: "Steam hisses from the copper pipes along the Kobold Ghetto as dusk settles over Zobeck. Inside the Rampant Roach tavern, ale-warmed laughter snaps to silence when the street doors bang open. A soot-stained blacksmith shoves forward with half a dozen club-wielding neighbors, pointing a shaking finger at a cornered kobold tinker: 'Three folk vanished off our lane this week, and your kind's tunnels run right under their cellars!'",
        },
        {
          id: "eotg-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Zobeck Factions & Milestones",
          text: "Starting Level: 1. Tone: Gritty urban mystery turning into claustrophobic subterranean horror.\n\nCore Hook: Blacksmith Heston leads a vigilante mob against kobold trap-wright Brik at the Rampant Roach tavern. Defusing the riot (Persuasion or Intimidation DC 12) earns Brik's gratitude and a commission from Watch Sergeant Volen or the Kobold Guild to find the true abductors before street violence erupts.\n\nZobeck Factions:\n- Free City Watch: Overstretched by guild riots; offers 100 gp and writ of passage into the Cartways if the party brings proof of an organized abduction ring.\n- Kobold Ghetto Elders: Know the older sewer shafts and warn that strange, pale-skinned outsiders have been paying bribes for quiet cellar access.\n- Blood Cult of Marena & Darakhul Agents: Operating out of a neglected wedge-shaped townhouse (the Spite House) built between two feuding merchant manors, using its sub-cellars to funnel captives toward the Underworld.\n\nMilestones: Advance to level 2 after clearing the Cartways ambush and locating the Spite House; advance to level 3 after disrupting the cellar shrine and sealing the Red Portal breach.",
        },
        {
          id: "eotg-ch1-s3",
          kind: "dm-notes",
          title: "Zobeck Investigation & The Cartways (Areas Z1–Z4)",
          text: "- Area Z1 (The Rampant Roach): Starting tavern run by kobold proprietors. Talking with Brik reveals he spotted tall, cloaked figures dragging burlap sacks down a disused freight grate behind the Tanner's Row.\n- Area Z2 (Upper Cartways): Damp cobblestone haulage tunnels beneath Zobeck's gear-districts. Navigation requires Survival DC 12; chalk sigils of a stylized fang-in-crescent (Investigation DC 13) mark the abductors' route.\n- Area Z3 (Flooded Cistern Ambush): Four street thugs paid by the cult and two starved ghouls lurk behind iron sluice gates. Dim light and knee-deep runoff (difficult terrain) favor ambushers. Capturing a thug yields the street address of the Spite House and the passphrase 'Red bread for the pale.'\n- Area Z4 (Forgotten Ossuary Passage): A bricked-over catacomb wall broken open from the inside (Perception DC 13 to spot fresh mortar dust). Leads upward into the sub-cellar of the Spite House, bypassing the street-level traps.",
        },
        {
          id: "eotg-ch1-s4",
          kind: "dm-notes",
          title: "The Spite House — Upper Floors & Traps (Areas S1–S4)",
          text: "Squeezed into a 15-foot-wide lot between two wealthy townhouses, the three-story Spite House looks boarded up and abandoned.\n- Area S1 (Narrow Parlor & False Front): Dust covers broken chairs, but boot prints lead straight to a hinged wainscot panel (Investigation DC 14). A spring-loaded scythe wire spans the hall (Perception DC 13; Thieves' Tools DC 13 to disarm; 2d6 slashing on Dex save DC 13).\n- Area S2 (Second-Floor Watch Room): Two cult initiates watch the street through shutter slats while a third tends a caged murder of carrion crows. If alerted, they drop caltrops down the tight stairwell and ring a brass bell to warn the cellar.\n- Area S3 (Alchemist's Garret): Shelves of embalming salts, paralytic lotus oil, and forged Zobeck shipping bills stamped with a black rose. A locked strongbox (Thieves' Tools DC 14) holds 85 gp, two vials of antitoxin, and a coded ledger naming a contact in the Zobeck Catacombs.\n- Area S4 (Cellar Stair & Iron Grate): Heavy chains secure a descending stone stair. The air below smells of copper, incense, and grave-mold.",
        },
        {
          id: "eotg-ch1-s5",
          kind: "dm-notes",
          title: "Sub-Cellar Holding Pens & Shrine of Marena (Areas S5–S6)",
          text: "- Area S5 (Holding Pens): Three iron-barred alcoves hold four missing Zobeck citizens (including Heston's apprentice, Tomas). One captive is feverish from a ghoul scratch (Medicine DC 12 or Lesser Restoration stabilizes them before ghoul fever sets in). Freeing the prisoners requires a key on the cult overseer or Thieves' Tools DC 14.\n- Area S6 (Blood Shrine): Crimson drapes conceal rough-hewn stonework leading into the ancient Zobeck Catacombs. A bone basin holds stagnant blood used for scrying. Inspecting the altar (Religion DC 13) identifies rites of Marena the Red Goddess blended with an older, hungrier Underworld liturgy.\n- Secret Clue: Behind the altar hangs a brass-bound travel satchel containing a wax-sealed letter from a Morgau envoy discussing shipments to 'the northern fen' (Huldramose) and 'the bone-roads below.'",
        },
        {
          id: "eotg-ch1-s6",
          kind: "dm-notes",
          title: "Climax: The Red Portal Chamber (Area S7) & Tactics",
          text: "- Encounter: Cult Overseer Valka (cult fanatic reskinned with necrotic spells), 2 cultists, 2 ghouls, and a newly arrived darakhul scout (ghast stats with light armor and tactical discipline) emerging through a flickering crimson rift—the Red Portal—anchored by three chalked bone-braziers.\n- Tactics: The darakhul scout fights intelligently, using cover and targeting unarmored casters while ghouls flank to paralyze front-liners. Valka stays behind the altar casting command and inflict wounds; if two braziers are toppled (Athletics DC 13 or 10 damage each), the Red Portal destabilizes, forcing a DC 13 Con save (2d6 necrotic on fail) within 10 ft. and collapsing the rift.\n- Resolution & Rewards: Closing the Red Portal traps the ghoul vanguard on the surface and saves the remaining captives. Loot includes a +1 silvered dagger, a spell scroll of protection from evil and good, 140 gp in mixed coinage, and the Morgau correspondence pointing directly to Chapter 2.",
        },
        {
          id: "eotg-ch1-s7",
          kind: "handout",
          title: "Handout: Zobeck Watch Missing-Persons Dossier",
          text: "FREE CITY WATCH — THIRD WARD INCIDENT LEDGER\n1. Tomas Rell (Smith's Apprentice): Vanished near Tanner's Row after dusk; iron lantern found smashed beside storm grate.\n2. Mirra Vance (Midwife): Last seen carrying herbal satchel past the old Spite House on Copper Alley.\n3. Joren & Tessa Kald (Cartwrights): Cellar door forced from BELOW; scratch marks resemble claws, not pry-bars.\nNOTE: Kobold Guild denies involvement. Watch patrols report pale, hooded figures speaking a dry, clicking dialect near the sealed catacomb gates.",
        },
        {
          id: "eotg-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — The Spite House & Sub-Cellar",
          text: [
            "        N        GROUND / UPPER              SUB-CELLAR & PORTAL",
            "        ^       +--------------+            +--------------------+ ",
            "                | S3 Garret    |            | S7 Red Portal (*)  |",
            "                | (3rd Floor)  |            |  [Brazier] [Altar] |",
            "                +------=-------+            +---------#----------+",
            "                | S2 Watch Rm  |                      |",
            "                | (2nd Floor)  |            +---------+----------+",
            "                +------=-------+            | S6 Blood Shrine    |",
            "                | S1 Parlor    |            |   (Marena Rites)   |",
            "     Copper     | [Scythe Trap]|            +----#----------+----+",
            "     Alley  ====#  (1st Floor) |                 |          |",
            "                +------#-------+            +----+----+ +---+----+",
            "                       =                    | S5 Pens | | Z4     |",
            "                  (To S4 Stair)             |Captives | # Ossuary|",
            "                                            +---------+ +---+----+",
            "                                                            |",
            "                                                   (To Z2-Z3 Cartways)",
            "",
            "Legend: # = Door/Grate   = = Stairs   * = Red Portal Rift",
            "        S1-S7 = Spite House Areas     Z4 = Cartways Breach",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Cult Exposed (Levels 3-5)
    // =========================================================================
    {
      title: "The Cult Exposed",
      order: 2,
      levelRange: "3-5",
      location: "Zobeck, Huldramose",
      description:
        "Evidence from the Spite House exposes a wider alliance between Zobeck's subterranean blood cult, vampire envoys of Morgau and Doresh, and the Ghoul Imperium. After purging a hidden temple beneath Zobeck's catacombs, the party journeys north to the frost-rimed wetlands of Huldramose to warn the Huldra and Shield Maidens—arriving just as cultists attempt to poison a sacred World Tree sapling.",
      sections: [
        {
          id: "eotg-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Frost Mist Over Huldramose",
          text: "Beyond the northern trade roads, Zobeck's coal smoke gives way to bitter wind and pale birch groves rising from dark peat bogs. Half-frozen reeds rattle like dry bones around a mossy causeway. Ahead, a ring of standing stones glows faintly silver through the sleet—while black smoke curls from a tainted bonfire built too close to the roots of a towering ash tree.",
        },
        {
          id: "eotg-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Dual-Locale Structure & Milestones",
          text: "Level Range: 3–5. This chapter bridges Zobeck's urban conspiracy (Part A) with a northern wilderness diplomatic and combat mission in Huldramose (Part B).\n\nPart A (Zobeck Catacombs): Armed with the Morgau letter from Chapter 1, the party reports to Zobeck's Consular Council or Arcane Collegium, who ask them to raid the cult's deeper Midnight Temple beneath the Old Quarter before the vampires' emissaries slip away.\nPart B (Huldramose): Captured dispatches reveal the cult plans to sabotage a northern wedding-alliance and corrupt a young World Tree grove in Huldramose so the Ghoul Imperium can open a Shadow Road through the northern marshes.\n\nMilestones: Advance to level 4 upon clearing the Zobeck Midnight Temple and securing travel north; advance to level 5 after saving the World Tree grove and winning the Huldra matriarchs' pledge of aid.",
        },
        {
          id: "eotg-ch2-s3",
          kind: "dm-notes",
          title: "Zobeck Catacombs — The Midnight Temple (Areas M1–M4)",
          text: "Accessed through a flooded crypt beneath Zobeck's Clockwork District (Stealth DC 13 to avoid rooftop bat-familiars).\n- Area M1 (Sunken Vestibule): Waist-deep freezing water hides loose flagstones (Dex save DC 12 or fall prone). Two skeletal sentinels rise if any living creature crosses without speaking the Morgau countersign.\n- Area M2 (Scriptorium of Bones): Desks stacked with forged noble charters and blood-inked maps showing Shadow Road junctions from Zobeck to Huldramose and south to Siwal (Investigation DC 14 uncovers the Huldramose cipher).\n- Area M3 (Blood-Vat Reliquary): Iron basins of alchemically preserved vitae overseen by an undead vampire spawn envoy from Morgau and three cult acolytes. Smashing the vats deprives the envoy of its healing lair action (regain 10 HP at initiative 20).\n- Area M4 (Darakhul Liaison Vault): A concealed stone door (Perception DC 15) hides a darakhul messenger who flees down a collapsed shaft if outmatched, dropping a bone signet stamped with the imperial crest of Vendekhul.",
        },
        {
          id: "eotg-ch2-s4",
          kind: "dm-notes",
          title: "Road to Huldramose & Fen-Court Diplomacy (Areas H1–H2)",
          text: "Travel North: A week by river-barge and snow-track toward the borders of Huldramose. Run one overland omen encounter: a pack of frost-rimed ghouls and a winter wolf stalking a stranded merchant sleigh.\n- Area H1 (Birch-Bridge Watchpost): Guarded by Shield Maidens and Huldra scouts wary of southern outsiders. Presenting Zobeck's credentials and the intercepted Morgau cipher (Persuasion DC 13, advantage if the party saved the sleigh) grants an audience with Matriarch Ylva.\n- Area H2 (Hall of the Fen-Mothers): Longhouse built around living roots. Matriarch Ylva reveals that a visiting delegation from the Blood Kingdom proposed a 'Blood Marriage' truce—while secretly planting blight-totems near the sapling World Tree to tear open a dark planar bridge.",
        },
        {
          id: "eotg-ch2-s5",
          kind: "dm-notes",
          title: "The Bog Causeway & Blight-Totems (Areas H3–H4)",
          text: "To stop the corruption before moonrise, the party must cross the mist-choked peat fens to the sacred grove.\n- Area H3 (Sunken Causeway): Narrow timber planks span treacherous bog pools (Survival DC 13 to spot rotted pilings; falling into peat requires Athletics DC 13 to escape). Cult skirmishers and two bog-ghasts ambush from the reeds, attempting to shove armored heroes into the mire.\n- Area H4 (Outer Standing Stones): Three carved runestones have been smeared with grave-ash and bound with black iron chains. Cleansing each stone requires an action plus Arcana, Religion, or Athletics DC 14; each cleansed stone weakens the blight ritual at the sapling and restores dim silver moonlight that negates shadow-stealth.",
        },
        {
          id: "eotg-ch2-s6",
          kind: "dm-notes",
          title: "Climax: The World Tree Sapling (Area H5) & Rewards",
          text: "- Encounter: High Priestess Sorka (Morgau blood-priestess, priest/cult fanatic hybrid with necrotic spirit guardians), 1 darakhul knight-captain (wight/ghast hybrid with multiattack), 2 vampire-thrall guards, and 3 ghouls defending a pulsing bone-cauldron beneath the silver-barked sapling.\n- Hazards & Tactics: Every round the cauldron remains intact (AC 14, 45 HP, immune to poison/psychic), black roots lash out in a 15-ft. radius (Dex save DC 13 or restrained and 1d8 necrotic). Sorka focuses on keeping the cauldron active while the darakhul captain duels the party's melee fighters. Shield Maiden archers arrive on Round 4 if the party cleansed at least two standing stones in Area H4.\n- Rewards & Hook to Ch 3: Saving the sapling wins the Huldra's blessing (a silvered birch-wand acting as a +1 spellcasting focus or weapon charm, plus 2 potions of greater healing). Interrogation or looting Sorka's pouch reveals the Ghoul Imperium is excavating ancient royal corpses in the desert city of Siwal—setting up Chapter 3.",
        },
        {
          id: "eotg-ch2-s7",
          kind: "handout",
          title: "Handout: Intercepted Huldramose Cult Cipher",
          text: "DECODED FROM MORGAU BLOOD-CANT (Found in Zobeck Midnight Temple):\n- 'The pale lords below demand two keys before the great march.'\n- 'Key One: Poison the northern ash-root in Huldramose so the Fen-Mothers cannot seal the Shadow Road.'\n- 'Key Two: Secure the dry vaults of Siwal and silence the jackal-priests of Anu-Akma before their funerary wards fall into surface hands.'\n- 'Deliver all captured relics to the Pale Envoy at the desert necropolis by the waning moon.'",
        },
        {
          id: "eotg-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Huldramose Sacred Grove & Bog Causeway",
          text: [
            "        N        HULDRAMOSE SACRED GROVE               ~ = Peat Bog",
            "        ^                                              # = Gate/Arch",
            "              ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~            * = Blight Stone",
            "           ~~~   +---------------------+   ~~~",
            "         ~~      |  H5 World Tree      |      ~~",
            "        ~    (*) |    [Sapling]        | (*)    ~",
            "        ~   Stone|   [Bone Cauldron]   |Stone   ~",
            "         ~~      +----------#----------+      ~~",
            "           ~~~~             |             ~~~~",
            "               ~~~   +------+------+   ~~~",
            "                  ~~~| H4 Outer    |~~~",
            "                     | Ring  (*)   |",
            "                     +------#------+  (3rd Stone)",
            "                            |",
            "               ~~~~~~~~~~~~~|~~~~~~~~~~~~~",
            "               ~~  H3 Sunken Causeway   ~~  (Ghast Ambush)",
            "               ~~~~~~~~~~~~~|~~~~~~~~~~~~~",
            "                     +------+------+",
            "                     | H1/H2 Fen   |  (Shield Maidens &",
            "                     | Watch/Hall  |   Matriarch Ylva)",
            "                     +-------------+",
            "",
            "Legend: (*) = Corrupted Standing Stone   H1-H5 = Huldramose Areas",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Desert Bones (Levels 5-7)
    // =========================================================================
    {
      title: "Desert Bones",
      order: 3,
      levelRange: "5-7",
      location: "Siwal",
      description:
        "Traveling south to Nuria Natal and the sun-baked spice metropolis of Siwal, the heroes enter a city where the living and the honored dead coexist under strict sacred law. Beneath the Grand Necropolis, ghast devourers and cult tomb-robbers are harvesting royal corpses and desecrating the Temple of the White Goddess—forcing the party to ally with Anu-Akma's gravebinders and recover the ancient funerary wards needed to survive the Underworld.",
      sections: [
        {
          id: "eotg-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Spice Smoke and Sandstone Crypts in Siwal",
          text: "Dry desert heat rises off Siwal's ochre domes, perfumed with cardamom, myrrh, and natron salt. Beyond the crowded bazaar where sand-skiffs unload ivory and silk, a terraced ridge of alabaster tombs climbs toward the bleached sky. Beneath the jackal-headed statues of Anu-Akma, linen-wrapped priests chant softly—while distant tremors shake dust from the sealed catacomb doors below.",
        },
        {
          id: "eotg-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Siwal Laws & Milestones",
          text: "Level Range: 5–7. Tone: Sun-drenched desert intrigue giving way to ancient tomb-crawling and necromantic horror.\n\nSiwal's Civic Code: In Siwal, respected undead citizens and ancestral mummies hold legal rights under the priesthood of Anu-Akma (Judge of the Dead). Attacking lawful undead in the streets invites immediate arrest by the Necropolis Guard. Emphasize the sharp contrast between Siwal's dignified dead and the ravenous, lawless hunger of the Ghoul Imperium.\n\nCore Objectives:\n1. Meet High Gravebinder Neb-Khem at the Hall of Scales to learn about the subterranean tunnelers stealing preserved corpses.\n2. Track the smugglers from the Caravan Quarter into the Grand Necropolis and the ruined Temple of the White Goddess.\n3. Defeat the ghoul excavation commander and recover Anu-Akma's Book of the Hungering Dead—a sacred relic whose rituals disguise living heroes as citizens of the dead so they can enter the Underworld undetected.\n\nMilestones: Advance to level 6 after clearing the Grand Necropolis breach; advance to level 7 after cleansing the Temple of the White Goddess and claiming the funerary wards.",
        },
        {
          id: "eotg-ch3-s3",
          kind: "dm-notes",
          title: "Siwal Spice Bazaar & Hall of Scales (Areas D1–D2)",
          text: "- Area D1 (Spice Bazaar & Sand-Ship Quay): Bustling market where the party can buy desert gear, holy water, and silvered weapons. Investigating missing embalming supplies (Investigation or Streetwise/Persuasion DC 14) leads to caravan broker Rashida, whose ledger records suspicious midnight deliveries of lime and iron picks to the Old Quarry Gate.\n- Area D2 (Hall of Scales — Temple of Anu-Akma): Cool sandstone sanctuary staffed by jackal-masked gravebinders. High Gravebinder Neb-Khem confirms that sinkholes have opened beneath the lower tombs and that a rogue cult—calling upon both Vardesain's hunger and forgotten rites of the White Goddess—has stolen royal sarcophagi. He grants the party a bronze Ankh of Passage allowing entry into the restricted vaults.",
        },
        {
          id: "eotg-ch3-s4",
          kind: "dm-notes",
          title: "The Grand Necropolis — Breached Vaults (Areas D3–D5)",
          text: "- Area D3 (Avenue of Ushabti): Long colonnade lined with painted clay guardian figures. Because the wards are damaged, stepping off the central sandstone runner triggers two animated clay statues (animated armor / flesh golem lite or mummy guards) unless the party displays Neb-Khem's Ankh (Religion DC 13).\n- Area D4 (Sunken Excavation Pit): Darakhul sappers have tunneled straight up through the tomb floor. A 30-ft. rubble shaft drops into the lower catacombs. Patrol: 2 ghast devourers (high-HP ghasts that regain HP when biting) and 4 desert ghouls hauling linen-wrapped bodies in rope nets.\n- Area D5 (The False Sarcophagus Trap): A gilded chamber left as a snare by the cult. Opening the central stone lid without depressing the hidden jackal-tongue catch (Investigation DC 15; Thieves' Tools DC 15) vents a cloud of choking burial-spore dust (Con save DC 15, 4d6 poison and poisoned for 1 minute; half on success).",
        },
        {
          id: "eotg-ch3-s5",
          kind: "dm-notes",
          title: "Temple of the White Goddess — Puzzles & Relics (Areas D6–D7)",
          text: "Beneath the oldest strata of Siwal lies a half-buried alabaster shrine dedicated to an eldritch aspect of the White Goddess, now co-opted by ghoul necromancers.\n- Area D6 (Hall of Three Scales): Three bronze balances block the inner sanctum door. Hieroglyphs (History or Religion DC 14) instruct visitors to weigh Truth (a white feather), Silence (a sealed clay jar of sand), and Debt (a single copper obol for the ferryman). Placing gold or weapons on the pans animates two shadow-lurkers.\n- Area D7 (Scriptorium of the Dead): Shelved papyrus scrolls and obsidian tablets. Searching the inner niche (Perception DC 15) uncovers a stone map of the Shadow Road entrance leading directly from Siwal's deep cisterns into the Underworld, alongside notes from a darakhul Magister named Khepri-Voss.",
        },
        {
          id: "eotg-ch3-s6",
          kind: "dm-notes",
          title: "Climax: The Bone-Harvest Sanctum (Area D8) & Tactics",
          text: "- Encounter: Magister Khepri-Voss (darakhul necromancer — mage/wight hybrid with animate dead, blindness/deafness, and paralyzing claw), 2 ghast devourers, 1 desert mummy enforcer bound by black chains, and 4 ghouls.\n- Arena & Tactics: The vaulted chamber features four sandstone pillars and a central ritual pit filled with swirling grave-sand (difficult terrain; starting a turn inside requires Str save DC 14 or movement halved). Khepri-Voss hovers near the far dais using spells to control the choke point while ghast devourers drag paralyzed heroes toward the pit. Shattering the black iron chains binding the mummy (AC 15, 25 HP) frees it from cult control—it turns neutral or attacks the ghouls!\n- Rewards: Recovering Anu-Akma's Book of the Hungering Dead (allows the party to perform the Shroud of the Pale Citizen ritual—granting disguise and scent-masking against ordinary ghouls in the Underworld), a +1 sun-bronze khopesh (or mace), 600 gp in ancient Nurian gold, and Neb-Khem's blessing for the descent.",
        },
        {
          id: "eotg-ch3-s7",
          kind: "handout",
          title: "Handout: Siwal Caravan & Necropolis Ledger",
          text: "BROKER RASHIDA'S NIGHT-DISPATCH LOG (OLD QUARRY GATE):\n- 12th of Sun's Zenith: 6 crates mining picks, 4 casks quicklime, paid in stamped underworld silver (unknown mint, bone-crown mark).\n- 16th of Sun's Zenith: Buyers arrived veiled against the noon sun; spoke no Nurian, smelled of dry iron and cellar-stone.\n- 19th of Sun's Zenith: Night watchman heard chanting beneath Tomb Row 7. Three royal sarcophagi reported empty at dawn.\n- Marginal Note: 'If the gravebinders ask, say the carts went to the salt pans.'",
        },
        {
          id: "eotg-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Siwal Grand Necropolis & White Goddess Shrine",
          text: [
            "        N        SIWAL DEEP NECROPOLIS              # = Sealed Door",
            "        ^                                           = = Rubble Shaft",
            "             +-------------------------+            * = Sand Pit",
            "             | D8 Bone-Harvest Sanctum |",
            "             |   [Dais]     (***)      |",
            "             |  Khepri-Voss  Pit       |",
            "             +------------#------------+",
            "                          |",
            "         +----------------+----------------+",
            "         | D7 Scriptorium | D6 Hall of     |",
            "         | (Shadow Map)   #  Three Scales  |",
            "         +----------------+-------#--------+",
            "                                  |",
            "         +----------------+-------+--------+",
            "         | D5 False Tomb  # D4 Excavation  |",
            "         | [Spore Trap]   |  Pit (===)     |",
            "         +----------------+-------+--------+",
            "                                  |",
            "                          +-------+--------+",
            "                          | D3 Avenue of   |=== (To D1/D2 Siwal",
            "                          |    Ushabti     |     Surface & Temple)",
            "                          +----------------+",
            "",
            "Legend: (===) = Tunnel to Underworld   D3-D8 = Necropolis Areas",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Into the Underdark (Levels 7-9)
    // =========================================================================
    {
      title: "Into the Underdark",
      order: 4,
      levelRange: "7-9",
      location: "Underworld",
      description:
        "Cloaked in Anu-Akma's funerary wards, the heroes step off the sunlit surface into the reality-bending Shadow Roads and descend into Midgard's lightless Underworld. Traversing the oppressive Fuligin Realm, they must survive darakhul border patrols, derro raiders, and the horrific Pit of All Flesh before staging a daring raid on the Sulphur Sea Docks to seize a vessel bound for the Ghoul Imperium.",
      sections: [
        {
          id: "eotg-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Crossing Into the Fuligin Realm",
          text: "The desert heat vanishes in a single step through the Shadow Road arch. Ahead stretches an abyssal cavern so vast your lantern light dies against nothingness. Pale phosphorescent fungi cling to basalt ribs like ribs inside a leviathan, while far below a black, sulfurous sea laps against bone-white piers where armored ghouls load iron barges by the glow of green braziers.",
        },
        {
          id: "eotg-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Underworld Survival & Milestones",
          text: "Level Range: 7–9. Tone: Alien subterranean survival horror, stealth logistics, and high-stakes maritime heist underground.\n\nCore Mechanic — Shroud of the Pale Citizen: Using Anu-Akma's Book of the Hungering Dead (from Chapter 3), the party can spend 10 minutes each dawn to mask their living scent and pulse. While active, standard ghouls and casual darakhul patrols do not automatically detect them as living prey (Deception or Stealth DC 14 to pass inspection; high-ranking priests or true seeing pierce the veil).\n\nEnvironmental Hazards:\n- Fuligin Gloom: Nonmagical light radii are halved in the deepest caverns; long rests in unwarded caves risk exhaustion or nightmare visions (Wis save DC 13).\n- Sulphur Fumes: Near the Sulphur Sea, toxic pockets force Con saves (DC 13) or impose the poisoned condition until fresh air or wind magic clears the pocket.\n\nMilestones: Advance to level 8 after crossing the Shadow Road checkpoint and surviving the Pit of All Flesh; advance to level 9 after commandeering a vessel at the Sulphur Sea Docks and setting sail for Vendekhul.",
        },
        {
          id: "eotg-ch4-s3",
          kind: "dm-notes",
          title: "The Shadow Road & Darakhul Border Outpost (Areas U1–U2)",
          text: "- Area U1 (The Whispering Archway): The Shadow Road deposits the party on a narrow obsidian ledge above a bottomless chasm. A trio of shadow-fey tollkeepers or bound shadows demands a 'memory of sunlight' (flavorful roleplay sacrifice or 1 Hit Die) or attacks.\n- Area U2 (Gatehouse of the Pale Legion): A fortified bone-and-basalt customs post manned by 1 darakhul sergeant, 4 ghoul legionnaires, and 2 chained ghast hounds. Players can bluff their way through as 'Siwal tribute-bearers' (Deception DC 15 using the Shroud ritual), sneak across the upper stalactite catwalk (Stealth DC 15), or storm the post before the alarm gong is struck. Inside the barracks: shipping manifests showing prisoner barges heading across the Sulphur Sea to Vendekhul.",
        },
        {
          id: "eotg-ch4-s4",
          kind: "dm-notes",
          title: "Derro Warren & The Pit of All Flesh (Areas U3–U4)",
          text: "- Area U3 (Derro Smuggler Warren): A crooked cluster of mushroom-lit caves inhabited by eccentric, paranoid derro scavengers led by Tinker-Sage Vexil. They hate the darakhul tax collectors and will trade safe-conduct maps, climbing gear, and a sulfur-barge signal lantern in exchange for surface metal, magic trinkets, or clearing a monster from their supply tunnel (Persuasion DC 14).\n- Area U4 (The Pit of All Flesh): A nightmarish chasm where the Imperium dumps failed necromantic experiments and living refuse. A swaying rope-and-ribcage bridge spans 80 ft. across the pit. Halfway over, a bone collective (or gibbering mouther / shambling flesh horror reskin) and 3 clinging shadows erupt from the pit rim, trying to sever the anchor ropes (AC 12, 20 HP per rope). A captive surface scout—an agent of Zobeck or the Northern Kingdoms—clings to a ledge below and can be rescued (Athletics DC 14) for vital intel on Vendekhul's layout.",
        },
        {
          id: "eotg-ch4-s5",
          kind: "dm-notes",
          title: "Cavern Approaches & Harbor Reconnaissance (Area U5)",
          text: "- Area U5 (Overlook of the Sulphur Sea): A basalt gallery overlooking the subterranean port town of Ash-Quay. Below lie three iron-plated bone barges moored beside crane towers, a harbormaster's vault, and a barracks holding 12 legionnaires.\n- Reconnaissance Opportunities: Observing patrol rotations (Perception or Investigation DC 14) reveals that Barge #2 ('The Pale Oar') is scheduled to depart at the next bell with minimal crew, carrying sealed coffins and alchemy casks for Vendekhul's Docks. Sabotaging the signal brazier (Sleight of Hand or Arcana DC 15) delays harbor pursuit by 5 rounds.",
        },
        {
          id: "eotg-ch4-s6",
          kind: "dm-notes",
          title: "Climax: Heist at the Sulphur Sea Docks (Area U6) & Tactics",
          text: "- Encounter: Harbor Captain Maldris (darakhul veteran commander with greatsword, paralyzing bite, and tactical command), 2 ghast devourers, 3 shadow-skirmishers, and 4 ghoul dock-guards.\n- Set-Piece Objective: The goal is NOT to slaughter the entire garrison—it is to board 'The Pale Oar,' cut the heavy mooring chains (AC 16, 25 HP each or Thieves' Tools DC 15 to release the winch), and steer clear of the harbor chain-boom before reinforcements arrive on Round 5.\n- Tactics: Maldris attempts to pin down the helmsman while ghast devourers leap onto the deck from the crane gantries. Using thunder, fire, or pushing attacks to knock undead into the boiling sulfurous brine deals 2d6 acid damage per round. Once clear of the sea-gate, the black sails catch the subterranean draft toward Vendekhul.\n- Rewards: Command of an Imperium barge with forged transit papers, 850 gp in bone-stamped silver ingots, a cloak of the manta ray (or ring of resistance: necrotic), and safe passage into Chapter 5.",
        },
        {
          id: "eotg-ch4-s7",
          kind: "handout",
          title: "Handout: Derro Underworld Route Note",
          text: "SCRATCHED ON FUNGUS-PARCHMENT BY TINKER-SAGE VEXIL:\n1. Keep the jackal-priest's shroud lit—if you smell like warm meat, the Pale Legion's hounds will howl three caverns away.\n2. Never cross the Pit of All Flesh at the feeding bell; the meat-things climb the ropes.\n3. At Ash-Quay, watch for the barge with two green lanterns at the prow ('The Pale Oar'). Its winch-key hangs inside the crane shack.\n4. Once on the Sulphur Sea, steer toward the white glow on the horizon—that is Vendekhul, the Pure City.",
        },
        {
          id: "eotg-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Fuligin Realm & Sulphur Sea Docks",
          text: [
            "        N        FULIGIN REALM TO SULPHUR SEA        ~ = Sulphur Sea",
            "        ^                                            # = Gate/Door",
            "   +-----------+     +-----------+                   = = Bridge/Pier",
            "   | U1 Shadow |====>| U2 Pale   | (Customs Post)",
            "   |   Road    |     |  Legion   +-----+",
            "   +-----------+     +-----------+     |",
            "                                 +-----+-----+",
            "   +-------------+               | U3 Derro  |",
            "   | U4 Pit of   |<==============#  Warren   |",
            "   | All Flesh   | (80ft Bridge) +-----------+",
            "   +------+------+",
            "          |          +---------------+---------------+",
            "          +--------->| U5 Overlook   | Crane Shack   |",
            "                     +-------#-------+-------#-------+",
            "   ~~~~~~~~~~~~~~~~~~~~~~~~~~|~~~~~~~~~~~~~~~|~~~~~~~~~~~~~~~~",
            "   ~~~  SULPHUR SEA     +----+----+     +----+----+   ~~~~~~~~",
            "   ~~~  (To Vendekhul)  | U6 Pier |====>| The Pale|   ~~~~~~~~",
            "   ~~~     <============| & Winch |     |  Oar    |   ~~~~~~~~",
            "   ~~~~~~~~~~~~~~~~~~~~~+---------+~~~~~+---------+~~~~~~~~~~~",
            "",
            "Legend: U1-U6 = Underworld Areas   [The Pale Oar] = Target Barge",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — The Ghoul City (Levels 9-11)
    // =========================================================================
    {
      title: "The Ghoul City",
      order: 5,
      levelRange: "9-11",
      location: "Vendekhul",
      description:
        "Sailing out of the gloom, the party reaches Vendekhul—the gleaming, ivory-and-marble 'White City' of the pure darakhul. Behind its cultured aristocrats, senate chambers, and immaculate boulevards churns a vicious power struggle between the calculating Duke of Vendekhul and the fanatical Hunger Cult of Vardesain. The heroes must maintain their undead disguises, exploit city politics, rescue key surface prisoners, and uncover the path to Emperor Nicoforus's throne.",
      sections: [
        {
          id: "eotg-ch5-s1",
          kind: "read-aloud",
          title: "Scene: White Marble Under a Black Sky",
          text: "Pale witch-lights crown stepped towers of polished alabaster and carved bone rising from the Sulphur Sea's edge. Vendekhul looks disturbingly civilized: silk-robed darakhul nobles stroll beneath colonnades, ivory chariots clatter over spotless flagstones, and silver bells chime the Senate hour. Yet every banner bears a grinning skull, and the sweet perfume of incense barely masks the scent of iron-rich blood.",
        },
        {
          id: "eotg-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Vendekhul Politics & Milestones",
          text: "Level Range: 9–11. Tone: High-tension undercover espionage, gothic court intrigue, and surgical urban strikes inside an entirely undead metropolis.\n\nCity Alert Tracker (0–5): Track suspicion in Vendekhul. Failed disguises, overt radiant spells in public, or unhidden bodies raise Alert by 1. At Alert 3, Iron-Mask Inquisitors patrol every district; at Alert 5, the city gates seal and the party must fight or flee into the Imperial Catacombs.\n\nThree Major Factions:\n1. Duke Varnis of Vendekhul (Aristocratic Pragmatists): Wants to maintain Vendekhul's autonomy and suspects the Hunger Cult's surface war will invite catastrophic retaliation from surface archmages and dragons. Willing to strike a cold, self-interested bargain if offered proof of Hunger Cult treason.\n2. The Hunger Cult (Priests of Vardesain & Camazotz): Zealots demanding total conquest of the surface world, abducting living nobles for a mass-empowerment blood ritual.\n3. The Unbound Underground: Escaped thralls, enslaved surface artisans, and rebellious lesser undead hiding in the cisterns beneath the Ivory Quarter; desperate allies who know the palace sewer routes.\n\nMilestones: Advance to level 10 after uncovering the Hunger Cult's prisoner vault and forging (or breaking) a deal with the Duke's faction; advance to level 11 upon breaching the Cathedral of Hunger and securing the Imperial Seal needed for Chapter 6.",
        },
        {
          id: "eotg-ch5-s3",
          kind: "dm-notes",
          title: "The Bone-Harbor & Ivory Quarter (Areas V1–V2)",
          text: "- Area V1 (Harbor Customs & Quarantine Arch): Using 'The Pale Oar' manifests (Deception DC 15, advantage with Anu-Akma's Shroud), the party clears inspection. A sharp-eyed dock censor demands a 'blood-tithe' or bribe (200 gp) to overlook irregular crew papers.\n- Area V2 (The Ivory Quarter & Flesh-Markets): Opulent market plaza where darakhul elites trade surface antiquities, subterranean wines, and captive thralls. Rumors gathered here (Persuasion or Investigation DC 15) reveal that a high-ranking surface captive (such as a Zobeck magistrate or northern Archduke) is being held in the Cathedral of Hunger for the upcoming Conclave, and that Duke Varnis is hosting a masked salon at the Senate Plaza tonight.",
        },
        {
          id: "eotg-ch5-s4",
          kind: "dm-notes",
          title: "Senate Plaza & Duke Varnis's Salon (Areas V3–V4)",
          text: "- Area V3 (Darakhul Senate Rotunda): A tiered marble hall where undead senators debate surface tribute quotas. Infiltrating the gallery (Stealth or Performance DC 15) lets the party eavesdrop on a bitter clash between Duke Varnis and Arch-Deacon Korvath of the Hunger Cult.\n- Area V4 (Duke Varnis's Private Study): If the party secures an invitation or breaks in quietly (Thieves' Tools DC 16), they can confront or negotiate with Duke Varnis (darakhul noble/vampire-tier intellect). Presenting evidence that the Hunger Cult plans to purge the Senate once Emperor Nicoforus completes his surface ritual (Persuasion DC 16) convinces Varnis to look the other way during the party's raid on the Cathedral—and slip them a silver pass-key to the Imperial Processional Road.",
        },
        {
          id: "eotg-ch5-s5",
          kind: "dm-notes",
          title: "The Cistern Refuge & Prison Cells (Areas V5–V6)",
          text: "- Area V5 (Unbound Refuge): Hidden behind a dry aqueduct sluice (Survival or Investigation DC 14). Led by an escaped Nurian scholar named Tamira and a half-turned dwarven smith, this refuge offers the party's only safe long rest in Vendekhul.\n- Area V6 (Under-Cathedral Holding Vaults): Guarded by 2 bodaks and 4 ghast devourers patrolling narrow alabaster corridors. The bodaks' Aura of Annihilation and Death Gaze make tight hallways lethal—encourage averting eyes, radiant bursts, or ranged focus-fire. Freeing the surface captives (including the abducted Archduke/Magistrate) reveals the location of Emperor Nicoforus's Inner Sanctum and the nature of the Concord Blood-Engine powering the invasion.",
        },
        {
          id: "eotg-ch5-s6",
          kind: "dm-notes",
          title: "Climax: Cathedral of Hunger (Area V7) & Arch-Deacon Korvath",
          text: "- Encounter: Arch-Deacon Korvath (high priest of Vardesain — war priest/necromancer hybrid with harm, blade barrier, and paralyzing touch), 2 bodak acolytes, 2 ghast devourers, and 4 ghoul templars.\n- Arena & Tactics: A towering bone-ribbed nave lit by green witch-fire braziers, with a sunken blood-font in the center. Korvath opens with spirit guardians or blade barrier to split the party, using the sunken font as cover while bodaks pressure casters. Toppling the sacred Bone Reliquary behind the altar (Athletics DC 16 or 40 radiant/bludgeoning damage) disrupts Korvath's necrotic empowerment and grants all living allies advantage on saves against paralysis for the rest of the fight.\n- Rewards: The Imperial Signet of Passage (required to enter Emperor Nicoforus's citadel in Chapter 6), a +2 mace of disruption (or +2 silvered weapon), a manual/scroll of high-tier restoration, and 1,200 gp in ceremonial ivory and gold.",
        },
        {
          id: "eotg-ch5-s7",
          kind: "handout",
          title: "Handout: Decree of the Darakhul Senate of Vendekhul",
          text: "BY ORDER OF THE PALE SENATE & DUKE VARNIS:\n- All harbor vessels arriving from Ash-Quay shall submit cargo manifests and blood-tithes at the Quarantine Arch before unloading.\n- Living thralls outside the Flesh-Markets without a Senatorial collar are forfeit to the Hunger Cult.\n- Notice of Conclave: The Great Gate to the Imperial Palace opens at the next Eclipse Bell. Only bearers of the Imperial Signet may tread the Processional Causeway toward Emperor Nicoforus's Court.",
        },
        {
          id: "eotg-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Vendekhul, the White City",
          text: [
            "        N        VENDEKHUL (THE WHITE CITY)          # = City Gate",
            "        ^                                            ~ = Sulphur Sea",
            "                 +-------------------------+         = = Causeway",
            "                 | (To Imperial Palace ->) |",
            "                 +------------#------------+",
            "                              |",
            "         +--------------------+--------------------+",
            "         | V7 Cathedral of    | V3/V4 Senate Plaza |",
            "         |    Hunger (Boss)   #  & Duke's Study    |",
            "         | [V6 Vaults Below]  |                    |",
            "         +---------#----------+---------#----------+",
            "                   |                    |",
            "         +---------+--------------------+----------+",
            "         | V2 Ivory Quarter & Flesh-Markets        |",
            "         |         (V5 Cistern Refuge Below)       |",
            "         +--------------------#--------------------+",
            "                              |",
            "         +--------------------+--------------------+",
            "         | V1 Bone-Harbor & Quarantine Arch        |",
            "         +====================#====================+",
            "         ~~~~~~~~~~~~~~~ SULPHUR SEA ~~~~~~~~~~~~~~~",
            "",
            "Legend: V1-V7 = Vendekhul Districts & Keyed Locations",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — Heart of the Empire (Levels 11-13)
    // =========================================================================
    {
      title: "Heart of the Empire",
      order: 6,
      levelRange: "11-13",
      location: "Ghoul Imperium",
      description:
        "Marching down the Processional Causeway into the obsidian heart of the Ghoul Imperium, the heroes breach the Imperial Palace as Emperor Nicoforus the Pale prepares to open a network of permanent Red Portals beneath Zobeck, Huldramose, and Siwal. Navigating the Palace of Bone, dismantling the necrotic ley-conduits, and defeating the immortal Emperor in his throne room decides the fate of Midgard.",
      sections: [
        {
          id: "eotg-ch6-s1",
          kind: "read-aloud",
          title: "Scene: The Obsidian Citadel of Nicoforus",
          text: "A mile-long bridge of white stone spans a chasm choked with violet lightning. At its end rises the Imperial Palace—a crown of black obsidian spires ribbed with colossal dragon bones. Thousands of darakhul legionnaires stand in silent formation along the lower terraces while three crimson pillars of light roar skyward from the palace dome, hammering against the cavern roof like battering rams aimed at the sunlit world above.",
        },
        {
          id: "eotg-ch6-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Invasion Countdown & Milestones",
          text: "Level Range: 11–13. Tone: Epic dark-fantasy finale combining infiltration, dungeon-assault pacing, and a multi-phase boss showdown.\n\nInvasion Clock — The Three Surface Anchors: Emperor Nicoforus's ritual channels power through three massive crimson ley-crystals inside the palace, each linked to a surface city the party visited (Zobeck, Huldramose, and Siwal). Destroying or sabotaging these conduits before reaching the Throne Room weakens Nicoforus's lair actions and prevents legion reinforcements from pouring into the surface world.\n\nAllies Payoff: Reward earlier campaign choices!\n- If the party saved Huldramose's World Tree: Silver-leaf charms grant one free success on a death save or Con save against necrotic effects.\n- If Anu-Akma's gravebinders survived in Siwal: Their blessing grants resistance to necrotic damage for 1 hour once activated.\n- If Duke Varnis struck a deal in Vendekhul: His loyalists delay the Outer Guard, letting the party bypass the main courtyard army.\n\nMilestones: Advance to level 12 after breaching the Palace of Bone and disabling the Ley-Conduit Chambers; advance to level 13 upon defeating Emperor Nicoforus and collapsing the invasion network.",
        },
        {
          id: "eotg-ch6-s3",
          kind: "dm-notes",
          title: "The Processional Causeway & Bone Gate (Areas P1–P2)",
          text: "- Area P1 (Processional Causeway): Flanked by obsidian statues of past Imperators. Presenting the Imperial Signet (from Chapter 5) parts the outer legion ranks; otherwise, the party must fight or stealth past a blockade of 2 bone golems (or flesh/stone golem reskins) and 4 ghast devourers.\n- Area P2 (Hall of Trophies): Vaulted foyer displaying captured banners from Zobeck, Nuria Natal, and the Northlands. A spectral chamberlain (wraith/allip hybrid) guards the grand twin staircases. Answering its riddle of the Imperium's founding (History DC 16) or destroying it opens the iron portcullis to the inner palace wings.",
        },
        {
          id: "eotg-ch6-s4",
          kind: "dm-notes",
          title: "The Ley-Conduit Wings — Zobeck, Huldramose & Siwal (Areas P3–P5)",
          text: "Three side chambers feed Emperor Nicoforus's grand invasion spell. Each houses a 15-ft. crimson crystal (AC 16, 60 HP, vulnerable to radiant/thunder, immune to necrotic/poison) guarded by elite defenders:\n- Area P3 (West Wing — Zobeck Conduit): Guarded by a Morgau vampire emissary and 3 clockwork-armored ghouls. Shattering this crystal shuts down the Spite House portal line and disables Nicoforus's 'Summon Reinforcements' lair action.\n- Area P4 (East Wing — Huldramose Conduit): Guarded by 2 bodaks and a corrupted blight-horror. Shattering it stops the northern frost-fens from flooding with undead and disables Nicoforus's 'Chilling Despair' lair action.\n- Area P5 (North Vault — Siwal Conduit): Guarded by 2 ghast devourers and an iron-bound mummy lord's servitor. Shattering it preserves Siwal's Grand Necropolis and strips Nicoforus of his 'Necrotic Regeneration' lair action.",
        },
        {
          id: "eotg-ch6-s5",
          kind: "dm-notes",
          title: "The Imperial Antechamber & Relic Armory (Area P6)",
          text: "- Area P6 (Reliquary of the Pale Crown): A quiet, warded gallery just before the Throne Room doors. A trapped silver mosaic across the floor triggers a necrotic glyph (Investigation DC 16; Thieves' Tools or Dispel Magic DC 16; 6d8 necrotic on failed Dex save DC 16).\n- Last-Chance Resupply: Inside glass cases lie relics seized from fallen surface heroes—including a potion of supreme healing, a scroll of greater restoration, a sun-forged javelin of lightning (or +2 radiant blade), and a brief window for a short rest if the party barricades the doors.",
        },
        {
          id: "eotg-ch6-s6",
          kind: "dm-notes",
          title: "Climax: Throne of Bone — Emperor Nicoforus the Pale (Area P7)",
          text: "- Encounter: Emperor Nicoforus the Pale (CR 15 undead sovereign / darakhul-lich-ghoul lord with legendary actions, paralyzing sovereign claw, necrotic wave, and spellcasting), flanked by 2 Royal Bodak Guards and 2 Ghast Devourer Champions.\n- Phase 1 (Imperial Majesty): Nicoforus commands from his elevated bone throne behind a semicircle of obsidian pillars, using legendary actions to reposition, cast counterspell or circle of death, and direct his guards to isolate healers.\n- Phase 2 (Avatar of Hunger — Below 50% HP): Shedding his regal composure, Nicoforus channels the raw Hunger of Vardesain directly into his claws—gaining a 20-ft. necrotic aura (Con save DC 16 or 2d8 necrotic and cannot regain HP until next turn) and leaping aggressively into melee. Any unbroken ley-crystals from Areas P3–P5 trigger lair actions on initiative 20.\n- Resolution & Epilogue: Slaying Nicoforus shatters the Pale Crown and triggers a cascading collapse of the Red Portal network. The heroes race back across the Processional Causeway (or use a rescued Shadow Road beacon) as civil war erupts among the darakhul houses, saving Zobeck, Huldramose, and Siwal from the Ghoul Imperium's conquest.",
        },
        {
          id: "eotg-ch6-s7",
          kind: "handout",
          title: "Handout: Imperial War-Scroll of Emperor Nicoforus",
          text: "SEALED IN BLACK WAX — RECOVERED FROM THE HALL OF TROPHIES:\n- 'Phase I (Zobeck): Open the Copper Alley breach; overwhelm the Free City Watch before the clockwork guilds mobilize.'\n- 'Phase II (Huldramose): Rot the northern World Tree; march the Third Legion across the frozen fens.'\n- 'Phase III (Siwal): Break the Hall of Scales and claim the desert necropolis as our southern citadel.'\n- 'When all three crimson conduits sing in unison, the surface shall kneel to the Pale Crown forever.'",
        },
        {
          id: "eotg-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Imperial Palace of Nicoforus",
          text: [
            "        N        IMPERIAL PALACE OF BONE            # = Portcullis/Door",
            "        ^                                           * = Ley-Crystal",
            "                 +-------------------------+        = = Grand Stairs",
            "                 | P7 Throne of Bone       |",
            "                 |   [Emperor Nicoforus]   |",
            "                 |  (o)   Pillars    (o)   |",
            "                 +------------#------------+",
            "                              |",
            "                 +------------+------------+",
            "                 | P6 Imperial Antechamber |",
            "                 |  [Glyph Trap / Relics]  |",
            "                 +-----#------+------#-----+",
            "                       |      |      |",
            "        +---------+----+  +---+---+  +----+---------+",
            "        | P3 West |       | P5 N. |       | P4 East |",
            "        | Zobeck  |       | Siwal |       | Huldra- |",
            "        |  (*)    |       |  (*)  |       |mose (*) |",
            "        +---------+       +---#---+       +---------+",
            "                              =",
            "                 +------------+------------+",
            "                 | P2 Hall of Trophies     |",
            "                 +------------#------------+",
            "                              |",
            "                  === P1 Processional Causeway ===",
            "",
            "Legend: (*) = Invasion Ley-Crystal   P1-P7 = Imperial Palace Areas",
          ].join("\n"),
        },
      ],
    },
  ];
}
