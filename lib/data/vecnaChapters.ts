import type { TemplateChapter } from "../types";

/**
 * Full 11-chapter DM guide structure for Vecna: Eve of Ruin.
 * Preserves exact canonical order (1-11) and titles so existing campaigns
 * match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function vecnaChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Return from Neverdeath Graveyard (Levels 10-12)
    // =========================================================================
    {
      title: "Return from Neverdeath Graveyard",
      order: 1,
      levelRange: "10-12",
      location: "Neverwinter, Evernight",
      description:
        "Lord Neverember hires the party to investigate kidnapped nobles beneath Neverdeath Graveyard. Exploring the Halex Mausoleum catacombs and interrupting a Vecna cult ritual shunts the heroes into Evernight (Neverwinter's Shadowfell mirror), where they navigate the Corpse Market and Dolindar Tomb to return home and forge Vecna's Link.",
      sections: [
        {
          id: "veor-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Neverdeath Under Fog",
          text: "Cold coastal mist coils around the weathered mausoleums of Neverdeath Graveyard. Beneath the carved lintel of the Halex vault, rhythmic chanting vibrates through the flagstones while sickly green light spills up from a freshly unsealed stairwell.",
        },
        {
          id: "veor-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Milestones & Power of Secrets",
          text: "Starting Level: 10. Patron: Lord Dagult Neverember commissions the party to rescue four missing nobles last traced to Neverdeath Graveyard (including elven scholar Eldon Keyward, Indrina Lamsensettle, Sarcelle Malinosh, and Umberto Noblin).\n\nCore Mechanic — Power of Secrets: Introduce Secrets in this chapter. Each major truth uncovered can either be spent later for temporary party-wide advantage on d20 rolls or hoarded until Chapter 11 to weaken Vecna's unrealities and empower the final showdown.\n\nMilestones: Advance to level 11 upon escaping the Dolindar Tomb back to Neverwinter, and to level 12 when summoned to Sigil at the start of Chapter 2.",
        },
        {
          id: "veor-ch1-s3",
          kind: "handout",
          title: "Handout: Neverember's Commission",
          text: "Four prominent citizens of Neverwinter have vanished over three nights, each last seen near Neverdeath Graveyard. Watch patrols heard hooded figures whispering forgotten names inside the older vaults. Recover the captives alive, discover who commands these abductors, and keep the matter quiet from the streets.",
        },
        {
          id: "veor-ch1-s4",
          kind: "dm-notes",
          title: "Chapter 1 Secrets Tracker (3 Secrets)",
          text: "1. Indrina's Secret (Area C20): Indrina Lamsensettle hired genealogists who uncovered proof that Lord Dagult Neverember's claim to Neverwinter's throne is illegitimate—he is not descended from Lord Nasher Alagondar.\n2. Sarcelle's Secret (Area C5): Sarcelle Malinosh witnessed a terrifying vision of a desiccated, levitating figure gathering glowing wisps of dark magic before screaming and unleashing a cataclysmic blast.\n3. Umberto's Secret: Umberto Noblin is a clandestine historian who has been secretly tracking the movements and resurgence of the Cult of Vecna.",
        },
        {
          id: "veor-ch1-s5",
          kind: "dm-notes",
          title: "Halex Mausoleum & Catacombs — Entry & Traps (C1–C5)",
          text: "- Area C1 (Halex Mausoleum): Ground-level stone crypt concealing the descent into the cult-occupied catacombs. Tracks in the dust confirm multiple captives were dragged down recently.\n- Area C4 (Trapped Grate): Cult security checkpoint. Spotting the trigger mechanism requires Perception or Investigation (DC 15–18); disarming the physical/toxic trap with Thieves' Tools requires DC 15–18.\n- Area C5 (Sarcelle's Cell): Holding cell where Sarcelle Malinosh is confined. Freeing and calming her yields Sarcelle's Secret and warns the party that the cultists are performing a ritual deeper in the crypt.",
        },
        {
          id: "veor-ch1-s6",
          kind: "dm-notes",
          title: "Catacombs — Pressure Rooms, Workshop & Library (C8–C20)",
          text: "- Areas C8 & C12 (East & West Pressure Rooms): Feature weight-sensitive floor mechanisms with minimum and maximum pressure thresholds; balancing weight opens sealed passages, while tripping the bounds unleashes environmental hazards.\n- Area C10 (Improvised Workshop) & Area C17 (Cult Library): Cluttered with secret-harvesting paraphernalia and coded journals (Arcana or History DC 15–18 to decipher cult rituals and learn they serve the Whispered One).\n- Area C20 (Indrina's Cell): Guarded detention room holding Indrina Lamsensettle (yields Indrina's Secret). Watch for cult fanatics, nothics, and bound wights patrolling the adjoining halls.",
        },
        {
          id: "veor-ch1-s7",
          kind: "dm-notes",
          title: "The Cult Ritual & Shift to Evernight",
          text: "In the deepest ritual chamber, Vecna cultists and nothics siphon secrets from the captives (including Eldon Keyward) to feed Vecna's Link. Tactical note: cultists focus on completing the chant even under fire. Disrupting the circle or defeating the lead fanatic ruptures the ritual's planar anchor, hurling the party and rescued captives into Evernight—Neverwinter's grim Shadowfell reflection—and branding the heroes with Vecna's Link.",
        },
        {
          id: "veor-ch1-s8",
          kind: "read-aloud",
          title: "Scene: Evernight's Corpse Market",
          text: "The crypt walls dissolve in a flash of violet static. You stumble onto slick black cobblestones beneath a starless ash-gray sky. Skeletal lanterns illuminate crooked stalls where pale merchants weigh jars of mist, bones, and whispered memories.",
        },
        {
          id: "veor-ch1-s9",
          kind: "dm-notes",
          title: "Evernight Hub — Corpse Market & Sangora the Vampire",
          text: "Evernight is ruled by undead factions (Nosferatu, Jiangshi, ghouls, and vampires). Encourage stealth, disguises, or sharp negotiation (Deception, Intimidation, or Stealth DC 15–17) rather than fighting an entire undead city.\n\nKey NPC: Sangora, an aristocratic vampire who is non-hostile if treated with courtesy. In exchange for news from the Material Plane or a modest favor, she directs the party to the Dolindar Tomb in Evernight's graveyard, which conceals a stable Shadow Crossing (Crevice of Dusk) back to Neverwinter.",
        },
        {
          id: "veor-ch1-s10",
          kind: "dm-notes",
          title: "Dolindar Tomb — Isolation Curse & Niches (B1–B3)",
          text: "Regional Curse — Unending Isolation: Inside the Dolindar Tomb and its portico, crushing family grief prevents any creature from taking the Help action. Rooms are pitch black with 10-foot ceilings and loud scraping stone doors.\n- Portico & Stair: A 20x20 ft. stone mausoleum marked 'DOLINDAR' hides a 20 ft. spiral stair downward.\n- Areas B1–B2 (Main Hall & Ten Niches): Nine sealed burial niches and one empty tenth niche inhabited by Numei, a ghostly caretaker. An Insight or History check (DC 15) appeases Numei and yields clues about the family's obsession with solitude.\n- Area B3 (Sibling Coffins): Holds the coffins of Evisha (Aisha) and Nolan Dolindar. Disturbing them triggers a dangerous Lost Sorrowsworn and wight encounter.",
        },
        {
          id: "veor-ch1-s11",
          kind: "dm-notes",
          title: "Dolindar Vault, 'ALONE' Door & Return Portal (B4–B6)",
          text: "- Area B4 (Family Vault & Greed Trap): Six stone pedestals display family valuables protected by magical greed wards. Bypassing or disarming the wards requires Arcana or Sleight of Hand (DC 17–20); grabbing treasure carelessly triggers necrotic/physical traps.\n- Area B5 (The 'ALONE' Word Puzzle Door): A sealed stone barrier etched with clues about the Dolindar matriarch's bitter isolation. Speaking or inputting the keyword 'ALONE' opens it cleanly (or allow clever high-level magic / Arcana/History deduction).\n- Area B6 (Matriarch's Chamber & Crevice of Dusk): Final undead custodian encounter guarding the Crevice of Dusk portal. Stepping through deposits the party in Neverwinter's Pauper's Graveyard. Advance to level 11.",
        },
        {
          id: "veor-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Dolindar Tomb & Neverdeath Catacombs",
          text: [
            "        N           DOLINDAR TOMB (Evernight)           # = Door",
            "        ^                                               = = Stairs",
            "    +--------+      +--------------+                    * = Portal",
            "    | B3     |      | C1 Halex     |  (Neverdeath)",
            "    |Sibling |      | Mausoleum    |===+[C4 Grate]+--+[C5 Sarcelle]",
            "    |Coffins |      +--------------+         |",
            "    +---#----+                         +-----+-----+",
            "        |                              | C8/C12    |  [C10/C17]",
            "+-------+-------+-------+              | Pressure  #  Workshop/Lib",
            "| B5    # B1-B2 #Portico|              +-----#-----+",
            "| ALONE |  10   | 20x20 |=== (Evernight)     |",
            "| Door  |Niches | Stair |              +-----+-----+",
            "+---#---+---#---+-------+              | C20 Cell  |-->[Ritual*]",
            "    |       |                          +-----------+",
            "+---+---+ +-+------+",
            "| B6 *  | | B4     |  B1-B2: Numei Ghost   B4: Greed Vault",
            "|Portal | | Vault  |  B3: Sorrowsworn      B5: 'ALONE' Door",
            "+-------+ +--------+  B6: Crevice of Dusk -> Neverwinter",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Wizards Three (Levels 12-13)
    // =========================================================================
    {
      title: "The Wizards Three",
      order: 2,
      levelRange: "12-13",
      location: "Sigil",
      description:
        "A desperate Wish pulls the heroes into Alustriel's Sanctum in Sigil, where Alustriel Silverhand, Tasha, and 'Mordenkainen' reveal Vecna's Ritual of Remaking and send the party through the Underdark to Web's Edge—a Lolth-sworn drow stronghold—to claim the first piece of the Rod of Seven Parts.",
      sections: [
        {
          id: "veor-ch2-s1",
          kind: "read-aloud",
          title: "Scene: The Sanctum in the City of Doors",
          text: "Reality snaps inward like a closing book. When your vision clears, you stand inside a sunlit library suspended above an impossible ring-shaped city. Three legendary archmages turn from a flickering planar map, their faces etched with urgent relief.",
        },
        {
          id: "veor-ch2-s2",
          kind: "dm-notes",
          title: "Sigil Sanctum — Roleplaying the Wizards Three",
          text: "After an interlude following Chapter 1 (party is now level 12), Alustriel Silverhand, Tasha (Iggwilv), and 'Mordenkainen' summon the party via Wish because Vecna's Link marks them as uniquely able to disrupt his Ritual of Remaking.\n- Alustriel: Warm, empathetic, manages the Sanctum's portal network.\n- Tasha: Sharp-tongued, pragmatic, fascinated by the heroes' Link.\n- 'Mordenkainen' (DM Secret): Actually Kas the Betrayer wearing the Crown of Lies. Play him as brisk, impatient with sentimentality, and intensely focused on assembling all seven pieces of the Rod as fast as possible—plant subtle clues without spoiling Chapter 9.",
        },
        {
          id: "veor-ch2-s3",
          kind: "handout",
          title: "Handout: The Rod of Seven Parts — Primer",
          text: "Forged long ago by the Wind Dukes of Aaqa to imprison the forces of Chaos, the Rod shattered into seven segments scattered across the multiverse. Each recovered piece resonates with the next, guiding its bearer through planar portals toward the remaining fragments. Piece 1 lies somewhere beneath the Sword Coast in a stronghold called Web's Edge.",
        },
        {
          id: "veor-ch2-s4",
          kind: "dm-notes",
          title: "Underdark Approach — Fungal Ravine & Illithid Ruins",
          text: "Alustriel opens a portal to a Fungal Ravine in the Underdark near Web's Edge.\n- Abandoned Mind Flayer Colony: Crumbling alien architecture prowled by phase spiders or lingering psychic echoes.\n- Cavern Encounters: Optional duergar hunting party pursuing a flail snail (can trade directions or warn of drow patrols) and booby-trapped cult markers along narrow ledges.",
        },
        {
          id: "veor-ch2-s5",
          kind: "dm-notes",
          title: "Web's Edge — False Entrance, Shrine & Summoning (W1–W3)",
          text: "- Area W1 (False Entrance & Lightning Trap): Heavily webbed decoy entry concealing the true passage. Bait discolored rubies are rigged to a Lightning Trap (Investigation DC 16 to spot; Thieves' Tools or Dispel Magic to neutralize).\n- Area W2 (Shrine to Lolth): Central spider-themed sanctuary patrolled by drow elite warriors and mages. Rewards stealth, drow disguises, or creating a diversion.\n- Area W3 (The Summoning Chamber): Drow arcanists bind planar reinforcements here—specifically a Glabrezu demon restrained within a glowing pentagram. Breaking the circle during combat can turn the demon loose on both sides.",
        },
        {
          id: "veor-ch2-s6",
          kind: "dm-notes",
          title: "Web's Edge — Web Corridors & Holding Cells (W4–W6)",
          text: "- Area W4 (Interstitial Web-Corridors): Sticky spider-silk passages connecting the outer compound; difficult terrain for non-spiders and patrolled by driders.\n- Areas W5–W6 (Holding Cells & Prisoner Quarters): Guarded by fiendish sentries (such as Hezrou demons) and drow jailers. Holds captives including caravan survivor Gertrude. Rescuing the prisoners uncovers Web's Edge patrol schedules, confirms Lolth's alliance with Vecna's agents, and grants a campaign Secret.",
        },
        {
          id: "veor-ch2-s7",
          kind: "dm-notes",
          title: "Web's Edge — Command Post, Barracks & Stables (W7–W11)",
          text: "- Area W7 (Meeting Room / Command Post): Tactical chamber for drow officers and priestesses; contains correspondence and maps detailing raids.\n- Area W8 (Mission Hall / Guard Barracks): Staging room for outpost soldiers—avoid raising a general alarm here.\n- Area W9 (Giant Lizard Stables): Subterranean riding lizards penned along slick ledges; releasing them causes chaos in adjacent halls.\n- Area W10 (Trapped Barracks / Storage): Secondary quarters rigged with alarm snares and poison needle locks.\n- Area W11 (Lower Webway Passages): Deep chasm walkways suspended over spider-filled drops leading to the inner sanctum.",
        },
        {
          id: "veor-ch2-s8",
          kind: "read-aloud",
          title: "Scene: The Sacred Web Hall (W12)",
          text: "The cavern opens into a cathedral of glistening silver silk stretched over a bottomless fissure. Coiled along the upper strands, eight glowing eyes fix upon you as a scaled, multi-legged monstrosity unfolds leathery wings dripping with venom.",
        },
        {
          id: "veor-ch2-s9",
          kind: "dm-notes",
          title: "Boss Fight — Kar'r'ak the Spider-Dragon (W12)",
          text: "Climax of Chapter 2: Kar'r'ak the Spider-Dragon defends the altar holding Piece 1, supported by drow elite defenders and optional Yochlol reinforcements.\n- Tactics: Use vertical web strands for 3D mobility, web-restraint zones to split the party, and venom breath down choke points.\n- Reward: Piece 1 of the Rod of Seven Parts (grants Commune 1/day) resonates toward the Astral Sea. Return to Sigil and advance to level 13.",
        },
        {
          id: "veor-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Web's Edge (Underdark Stronghold)",
          text: [
            "      N          WEB'S EDGE (W1-W12)             # = Door / Web Gate",
            "      ^                                          ! = Trap",
            "  [Fungal Ravine]",
            "        |",
            "  +-----+------+       +------------+       +------------+",
            "  | W1 ! False |       | W3 Summon  |       | W5-W6      |",
            "  | Entrance   #-------# (Glabrezu) |       | Holding    |",
            "  | (Ruby Trap)|       +-----+------+       | Cells      |",
            "  +-----+------+             |              +-----#------+",
            "        #                    #                    |",
            "  +-----+------+       +-----+------+-------+-----+",
            "  | W2 Shrine  #-------# W4 Web     # W7 Command  |",
            "  |  to Lolth  |       | Corridors  |   Post      |",
            "  +------------+       +-----+------+-----+-------+",
            "                             |            #",
            "  +------------+       +-----+------+ +---+-------+",
            "  | W9 Lizard  #-------# W8 Mission # # W10 Trap  |",
            "  |  Stables   |       |   Hall     | | Barracks  |",
            "  +------------+       +-----+------+ +-----------+",
            "                             |",
            "                     [W11 Webway Chasm]",
            "                             |",
            "                   +---------+---------+",
            "                   | W12 Sacred Web    |  BOSS: Kar'r'ak",
            "                   |   Hall (Piece 1)  |  Spider-Dragon",
            "                   +-------------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — The Lambent Zenith's Last Voyage (Levels 13-14)
    // =========================================================================
    {
      title: "The Lambent Zenith's Last Voyage",
      order: 3,
      levelRange: "13-14",
      location: "Astral Sea, Spelljammer",
      description:
        "Following the Rod's pull into the Astral Sea, the party boards the shattered spelljamming galleon Lambent Zenith—split into three wrecks embedded in the petrified dead god Havock—to uncover a Death Slaad infiltration, aid Captain Inda, and claim Piece 2 from Havock's heart.",
      sections: [
        {
          id: "veor-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Drifting Inside a Dead God",
          text: "Through the shimmering portal, silver mist stretches across an endless starlit void. Ahead looms the colossal petrified ribcage of a forgotten deity, with the splintered hull of a gilded spelljamming galleon wedged across its hollow chest.",
        },
        {
          id: "veor-ch3-s2",
          kind: "dm-notes",
          title: "Astral Sea Rules & Three-Section Ship Overview",
          text: "Astral Physics: Creatures move by thought (flying speed = 3 x Intelligence score), do not age or require food/water, and experience local gravity planes along the ship's deck plates.\n\nWreck Layout: The Lambent Zenith fractured into three zones across the corpse of the dead god Havock: the Stern (hip bones, Z1–Z9), the Starboard section (glowing ribcage, Z10–Z13), and the Prow (impaled into Havock's heart, Z14–Z19). Objective: recover Piece 2 (grants Arcane Gate 1/day).",
        },
        {
          id: "veor-ch3-s3",
          kind: "dm-notes",
          title: "Stern Deck & Crew Quarters (Z1–Z4)",
          text: "- Area Z1 (Stern Deck): Ruined masts and torn golden sails patrolled by opportunistic Githyanki knights (led by Ilren) scavenging the wreck. Can be fought or parleyed with.\n- Area Z2 (Upper Crew Quarters): Bunks and personal lockers holding minor spelljamming gear and crew diaries.\n- Area Z3 (The Galley): Contains subtle clues and crew notes pointing toward the safe room wards.\n- Area Z4 (Mess Hall): Stranded survivors—including Kaisera and Davus the druid—pass timeless Astral days playing cards. Friendly roleplay earns trust, layout info, and rumors of strange behavior among the officers.",
        },
        {
          id: "veor-ch3-s4",
          kind: "dm-notes",
          title: "Stateroom & Brig — The Slaad Infiltration (Z5–Z9)",
          text: "- Areas Z5–Z8 (Officer Staterooms): First Mate Figro is deeply paranoid and suspicious of newcomers—with good reason, because a shapechanged Death Slaad has infiltrated the ship and is picking off or manipulating survivors.\n- Area Z9 (The Brig): Prisoner Serit is locked inside alongside physical evidence exposing the Slaad's deception. Use Insight (DC 15–17) and investigation to unmask the Death Slaad before Figro escalates violently; resolving this cleanly earns crew allies and a campaign Secret.",
        },
        {
          id: "veor-ch3-s5",
          kind: "dm-notes",
          title: "Starboard Section & Captain's Study (Z10–Z13)",
          text: "Wedged inside Havock's glowing crystalline ribcage.\n- Areas Z10–Z12 (Starboard Deck & Quarters): Shelters unexpected lifeboat survivors—including Redbud the Treant and a loyal blink dog—amid unstable Astral debris and Star Angler hunting grounds.\n- Area Z13 (Captain's Study): Houses the Captain's Journal containing passphrases and security cues required to bypass the prow safe-room wards safely.",
        },
        {
          id: "veor-ch3-s6",
          kind: "handout",
          title: "Handout: Excerpt from Captain Inda's Log",
          text: "Day unknown—time means nothing in the Silver Void. Havock's gravity well tore the Zenith into three pieces when we tried to skirt its ribcage. Something from the ship's hold wears a familiar face, and the glow from the god's chest pulls at our compass needles like lodestone. If anyone finds this study, head forward to the prow—the warded locker answers only to the captain's star-name.",
        },
        {
          id: "veor-ch3-s7",
          kind: "dm-notes",
          title: "The Prow & Captain Inda (Z14–Z16)",
          text: "The shattered bow is driven directly into Havock's chest cavity. Here the party meets Captain Inda, a stranded deva whose mechanical/prosthetic wing was damaged during the crash. Assisting with repairs (Smith's/Tinker's Tools, Mending, or Arcana DC 15) restores her mobility and earns her healing support, ward passphrases, and tactical intelligence on Havock's heart.",
        },
        {
          id: "veor-ch3-s8",
          kind: "dm-notes",
          title: "Havock's Heart & Ventricle Finale (Z18–Z19)",
          text: "Biological nightmare chambers pulsing with residual divine energy, toxic gas pockets (Constitution saves or poisoned/acid damage), and erratic gravity surges. Star Anglers ambush from luminous vents while the chamber's eldritch guardian (the Hurda / Astral horror) defends the core ventricle.\n- Reward: Recover Piece 2 of the Rod of Seven Parts (grants Arcane Gate 1/day). Return to Sigil and advance to level 14.",
        },
        {
          id: "veor-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — The Lambent Zenith Across Havock",
          text: [
            "       ASTRAL SEA — DEAD GOD HAVOCK (3 WRECK SEGMENTS)",
            "   (Astral Flight between Stern -> Starboard -> Prow)",
            "",
            "  [HIP BONES: STERN]        [RIBCAGE: STARBOARD]      [CHEST: PROW & HEART]",
            "  +----------------+        +------------------+      +--------------------+",
            "  | Z1 Stern Deck  |        | Z10-Z12 Deck     |      | Z14-Z16 Prow       |",
            "  |  (Githyanki)   |  ~~~>  | (Redbud Treant)  | ~~~> | (Capt. Inda Wing)  |",
            "  +---#--------#---+        +--------#---------+      +---------#----------+",
            "  |Z2 Crew|Z3 Galley|       | Z13 Captain's    |                |",
            "  +---#---+----#---+        | Study (Journal)  |      +---------#----------+",
            "  | Z4 Mess Hall   |        +------------------+      | Z18-Z19 Havock's   |",
            "  +---#--------#---+                                  | Heart / Ventricle  |",
            "  |Z5-Z8 Figro|Z9  |  Figro: Death Slaad paranoia     | (Gas / Hurda Boss) |",
            "  |Stateroom |Brig |  Z13: Safe-room passphrases      |    [PIECE 2]       |",
            "  +----------+-----+                                  +--------------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — The Ruined Colossus (Levels 14-15)
    // =========================================================================
    {
      title: "The Ruined Colossus",
      order: 4,
      levelRange: "14-15",
      location: "Mount Ironrot, Eberron",
      description:
        "In Eberron's mist-choked Mournland near Mount Ironrot, the party navigates competing warforged factions, secures a docent, bypasses an arcane force field, and ascends through the fallen warforged colossus Landro (L1–L28) to claim Piece 3 before its self-destruct triggers.",
      sections: [
        {
          id: "veor-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Silhouette in the Dead-Gray Mist",
          text: "A choking wall of silver-gray fog parts to reveal glassed earth littered with rusted war machines. Rising like a broken mountain against the ash-stained sky stands Landro—a kneeling warforged colossus whose cracked chest plates still hum with faint arcane lightning.",
        },
        {
          id: "veor-ch4-s2",
          kind: "dm-notes",
          title: "Mournland Factions, Docent Hunt & Barrier",
          text: "Key Factions & NPCs:\n- Mercy & the Warforged Pilgrims: Peaceful warforged who revere Landro; willing to share lore and help if the party respects the colossus.\n- The Turquoise Spear: Cyran veterans scavenging the Mournland.\n- Lord of Blades' Agents: Hostile Blade Scouts led by the ruthless warforged commander Glaive.\n\nDocent & Approach: Acquiring a sentient docent early helps the party translate Landro's internal systems and locate weak points. A magical force field seals the upper exterior slopes (climbing outside risks an aerial Roc attack); lower mountain caves offer the safest route in.",
        },
        {
          id: "veor-ch4-s3",
          kind: "dm-notes",
          title: "Lower Caverns & Mechanical Graveyard (L1–L5)",
          text: "- Areas L1–L4: Winding subterranean caverns choked with shattered constructs and rusted Last War wreckage. The party can track down missing scout Filch here for a map of Blade Scout patrols and a campaign Secret.\n- Area L5: Ground-level breach leading directly into Landro's lower frame beneath the exterior force field.",
        },
        {
          id: "veor-ch4-s4",
          kind: "dm-notes",
          title: "Leg Hydraulics, Armories & Spinal Gravity Well (L6–L9)",
          text: "- Areas L6–L8: Vertical climbs through colossal piston shafts and Cyran weapon lockers patrolled by Warforged Blade Scouts using hit-and-run crossbow fire.\n- Area L9 (Spinal Gravity Well): Disorienting ancient warforged elevator shaft with altered gravity. Characters can leap rapidly upward between levels, but forced movement or failed Athletics/Acrobatics checks risk long falls.",
        },
        {
          id: "veor-ch4-s5",
          kind: "dm-notes",
          title: "Artificer Quarters, Workshops & Dragonshard Pool (L10–L16)",
          text: "- Areas L10–L11 (Artificer Quarters & Workshop): Haunted by spectral echoes of Cyran engineers. Searching yields maintenance tools, repair paste, and technical logs.\n- Areas L12–L15 (Lost Soldier Loop & Dragonshard Pool): Arcane energy puzzles and volatile elemental pools prowled by Mournland-mutated beasts (such as a Blaze Bear).\n- Area L16: Alternate upper-elevation cavern entry overlooking Mount Ironrot's misty cliffs.",
        },
        {
          id: "veor-ch4-s6",
          kind: "dm-notes",
          title: "Upper Decks, Bridge & Pilot Chamber (L17–L25)",
          text: "The colossus's command hub features elevated pilot chairs, flickering tactical consoles, and narrow catwalks. Aberrant Eye Mongers use False Appearance among metallic gear housings and Antimagic Gaze cones to disrupt spellcasters, while ledge-mimic traps guard the upper stairwell.",
        },
        {
          id: "veor-ch4-s7",
          kind: "dm-notes",
          title: "The Throat — Glaive's Ambush (L26–L27)",
          text: "A tight structural choke point connecting the torso to the head. Rival warforged commander Glaive and elite Blade Scouts launch a coordinated ambush using cover, vertical elevation, and skirmisher mobility. Defeating or driving off Glaive clears the final approach to Landro's brain.",
        },
        {
          id: "veor-ch4-s8",
          kind: "dm-notes",
          title: "Gray-Matter Engine & Self-Destruct Escape (L28)",
          text: "Landro's brain chamber houses the glowing Gray-Matter Engine and Piece 3 of the Rod of Seven Parts (grants Reverse Gravity 1/day, DC 18). Extracting the Rod piece destabilizes the engine and triggers a timed self-destruct sequence: run a high-energy escape challenge as bulkheads rupture, gravity flickers, and arcane fire chases the party out of the colossus. Return to Sigil and advance to level 15.",
        },
        {
          id: "veor-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Landro, The Ruined Colossus (Cross-Section)",
          text: [
            "              LANDRO COLOSSUS — VERTICAL CROSS-SECTION",
            "                     +-----------------------+",
            "          HEAD       | L28 Gray-Matter Brain |  [PIECE 3 -> SELF-DESTRUCT!]",
            "                     +-----------#-----------+",
            "         THROAT            | L26-L27   |        Glaive's Ambush",
            "                     +-----#-----------#-----+",
            "       UPPER DECK    | L17-L25 Bridge &      |  Eye Mongers &",
            "                     |   Pilot Chamber       |  Ledge Mimics",
            "                     +-----------#-----------+-----[L16 High Cavern/Roc]",
            "       MID TORSO     | L10-L11   # L12-L15   |",
            "                     | Workshops # Dragon-   |  Blaze Bear /",
            "                     | (Ghosts)  # shard Pool|  Lost Soldier",
            "                     +-----+-----+-----+-----+",
            "         SPINE             | L9 Gravity|        Altered Gravity Shaft",
            "                     +-----+---#---+---#-----+",
            "          LEGS       | L6-L8 Hydraulics &    |  Blade Scouts",
            "                     |      Armories         |",
            "                     +-----------#-----------+",
            "        CAVERNS      | L5 Entry  # L1-L4     |  Scout Filch",
            "                     +-----------+-----------+",
            "              [Mournland: Mercy / Turquoise Spear / Force Field]",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Death House (Levels 15-16)
    // =========================================================================
    {
      title: "Death House",
      order: 5,
      levelRange: "15-16",
      location: "Barovia, Ravenloft",
      description:
        "The portal drops the heroes into Barovia's mists outside a warped, Tier 3–4 incarnation of Death House (D1–D38), where Ulmist Inquisitor Sarusanda Alis, Priests of Osybus, shifting Haunted Zones, and Count Strahd von Zarovich stand between the party and Piece 4.",
      sections: [
        {
          id: "veor-ch5-s1",
          kind: "read-aloud",
          title: "Scene: The Narrow Townhouse in the Mists",
          text: "Heavy gray mist swallows the cobbled Barovian lane until only a tall, shuttered townhouse remains visible. Pale lantern light flickers behind soot-streaked panes, and the faint sound of a weeping child drifts down from the attic eaves.",
        },
        {
          id: "veor-ch5-s2",
          kind: "dm-notes",
          title: "Barovian Rules, Sarusanda's Arc & Roving Hazards",
          text: "Planar Lock: Ravenloft's mists prevent standard teleportation or planar escape until the chapter's finale.\n\nKey NPC — Sarusanda (Sarasa Alis): An Ulmist Inquisitor who crosses paths with the party across three dramatic beats: (1) Wounded Pride, (2) Séance, and (3) Crisis of Faith. Earning her trust provides a capable ally against the Priests of Osybus and unlocks a campaign Secret.\n\nRoving House Encounters: Roll or trigger atmospheric threats while exploring—a whirling chandelier flanked by invisible stalkers, animated helmed horrors, vampire spawn, and prowling Priests of Osybus.",
        },
        {
          id: "veor-ch5-s3",
          kind: "dm-notes",
          title: "Upper Floors — Portico, Parlor & Bedrooms (D1–D15)",
          text: "A memory-warped, high-tier reflection of the classic Barovian manor: Portico (D1), Entry Foyer, Wolf-Mounted Hunting Den, Conservatory, Kitchen, Library, and Master Suites. Subtle clues in the library and family portraits confirm that Strahd-venerating Priests of Osybus have co-opted the house's lingering dread to shelter a planar artifact.",
        },
        {
          id: "veor-ch5-s4",
          kind: "dm-notes",
          title: "The Attic & Ghostly Children (D16–D21)",
          text: "Dust-choked attic bedrooms featuring a detailed dollhouse replica of Death House (revealing the hidden spiral stairwell down to the dungeon) and the tragic spectral echoes of Rose and Thorn. Treating the children kindly avoids unnecessary possession fights and yields safe-route clues.",
        },
        {
          id: "veor-ch5-s5",
          kind: "dm-notes",
          title: "Basement Dungeon & Cult Crypts (D22–D34)",
          text: "Beneath the floorboards sprawl damp flagstone corridors, iron holding cells, torture chambers, guardrooms, and burial niches used by the Priests of Osybus. Expect ambushes in narrow hallways using necrotic spells, specters, and undead minions; Sarusanda may be cornered by cultists here if the party delayed.",
        },
        {
          id: "veor-ch5-s6",
          kind: "dm-notes",
          title: "The Ritual Chamber (D38)",
          text: "A flooded subterranean dais ringed by chanting Priests of Osybus and a lethal Relentless Impaler guarding Piece 4 of the Rod of Seven Parts (grants Regenerate 1/day). Tactical note: use the flooded terrain and pillars for line-of-sight control. Seizing Piece 4 triggers the house's violent reality shift into Haunted Zones.",
        },
        {
          id: "veor-ch5-s7",
          kind: "read-aloud",
          title: "Scene: The Darklord Arrives",
          text: "The cellar walls groan and twist like wet parchment as crimson mist seeps through the mortar. At the top of the stone steps stands a tall, pale nobleman in velvet and crimson, clapping slowly as his shadow stretches across the water.",
        },
        {
          id: "veor-ch5-s8",
          kind: "dm-notes",
          title: "Haunted Zones & Strahd von Zarovich Showdown",
          text: "With Piece 4 in hand, the house warps into shifting Haunted Zones (mind-bending combat/puzzle rooms testing saves against fear and illusion) before Count Strahd von Zarovich confronts the party directly. Play Strahd as aristocratic, tactical, and ruthless—phasing through walls, charming isolated PCs, and testing whether the heroes are worthy foes. Overcoming or driving off Strahd breaks the house's hold, reveals lore tying into the Sword of Kas, and opens the exit portal back to Sigil.",
        },
        {
          id: "veor-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Death House Cross-Section (D1–D38)",
          text: [
            "                DEATH HOUSE — BAROVIA (VERTICAL MAP)",
            "                      /\\",
            "                     /  \\   +--------------------------+",
            "      ATTIC         /D16-\\  | Dollhouse + Rose & Thorn |",
            "                   / D21  \\ | [Secret Spiral Stair ===]|",
            "                  +--------+--------------------------+|",
            "    3RD & 2ND FL  | D6-D15 Library, Den, Master Suites||",
            "                  +--------+--------------------------+|",
            "    GROUND FLOOR  | D1 Portico # D2-D5 Foyer & Parlor ||",
            "==================+===================================+|==== GROUND",
            "    DUNGEON LVL 1 | D22-D28 Cult Quarters, Cells &    ||",
            "                  |   Torture Rooms (Priests/Sarusanda)|",
            "                  +----------------+------------------++",
            "                                   # (Stairs Down)",
            "    DUNGEON LVL 2 +----------------+------------------+",
            "                  | D29-D34 Crypts # D38 Flooded      |",
            "                  |  & Reliquary   # Ritual Chamber   |",
            "                  |                | (Impaler+Piece 4)|",
            "                  +----------------+------------------+",
            "        EXIT: Piece 4 -> Haunted Zones -> Strahd Showdown",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — Night of Blue Fire (Levels 15-16)
    // =========================================================================
    {
      title: "Night of Blue Fire",
      order: 6,
      levelRange: "15-16",
      location: "Krynn, Dragonlance",
      description:
        "On Krynn, the party crosses Bittergrass Fen, allies with the benevolent Blue Fire Wardens, and infiltrates the Three Moons Vault (V1–V29)—solving the Lunar Mirror and Orrery puzzle under a Red Moonlight Shroud to disrupt Teremini Nightsedge's ritual and claim Piece 5.",
      sections: [
        {
          id: "veor-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Three Moons Over Bittergrass",
          text: "Pale silver, crimson, and shadowed moons hang above wind-whipped marshes. Ahead, azure flames lick along the battlements of a triple-towered fortress where armored riders bearing the black rose patrol the sunken causeway.",
        },
        {
          id: "veor-ch6-s2",
          kind: "dm-notes",
          title: "Bittergrass Fen, Wardens & Red Moonlight Shroud",
          text: "Overland Approach: Crossing Bittergrass Fen introduces local resistance contact Argentia Skywright, the Peylon Tree guarded by neutral-evil treant Rosintar, and the Blue Fire Wardens—a coalition of benevolent werewolves opposing Vecna's and Lord Soth's agents.\n\nCore Mechanic — Red Moonlight Shroud & Lunar Mirrors: The Three Moons Vault is cloaked in crimson moonlight and sealed by hardened moonlight barriers. To drop the barriers and disrupt Teremini Nightsedge's ritual, the party must recover three Lunar Mirrors (Black, Red, and White) from the three towers and align them in opposing towers using the Orrery (Area V29).",
        },
        {
          id: "veor-ch6-s3",
          kind: "dm-notes",
          title: "Vault Basement, Secret Tunnel & Valendar's Rescue (V1)",
          text: "Three infiltration routes: a concealed underground drainage tunnel, disguised entry, or frontal assault. The secret basement antechamber is guarded by Moonlight Guardians and wraiths. Nearby detention cells hold Valendar, leader of the Blue Fire Wardens—rescuing him yields critical intel on the Lunar Mirrors, guard rotations, and a campaign Secret.",
        },
        {
          id: "veor-ch6-s4",
          kind: "dm-notes",
          title: "Courtyard, Garrison & 100-Foot Vertical Sightlines",
          text: "The outer courtyard features mud pits, fortified gates, and barracks/armories that deploy minion waves if an alarm is raised.\n\nTactical DM Note: The courtyard looks straight up 100 feet to the floating moonlight bridges and upper Moon Disc. High-level parties using Arcane Gate, Dimension Door, or flight may bypass lower checkpoints to strike the upper platform directly—be ready to converge tower defenders if they do!",
        },
        {
          id: "veor-ch6-s5",
          kind: "dm-notes",
          title: "The Three Towers, Orrery Puzzle & Teremini's Quarters",
          text: "The White, Red, and Black Towers contain security checkpoints, lunar shrines, a Beholder Zombie, and guardian naga Cifus. The lower Orrery / Lunarium (Area V29) maps out the opposing-tower alignment needed to shatter the moonlight barriers. Searching Teremini's quarters reveals logbooks detailing the next Rod piece's planar trail.",
        },
        {
          id: "veor-ch6-s6",
          kind: "dm-notes",
          title: "Muster Yard & Circle of Undeath",
          text: "Heavy combat staging ground held by Lord Soth's Black Rose commanders, Sword Wraith Commanders, and elite undead champions (including Akazi). Emphasize disciplined military formations, fear auras, and necrotic focus fire.",
        },
        {
          id: "veor-ch6-s7",
          kind: "dm-notes",
          title: "The Moon Disc Finale — Teremini's Ritual",
          text: "At the apex of the vault, solid moonlight bridges form a suspended disc 100 feet above the courtyard where evil archmage Teremini Nightsedge conducts a ritual harnessing Piece 5 (grants Find the Path 1/day).\n- Hazard: Breaking Teremini's concentration destabilizes the moonlight platform, threatening 100-foot falls to the courtyard while drawing aerial chaos (bone rocs, elementals, or a moon dragon).\n- Reward: Claim Piece 5 and advance to level 16.",
        },
        {
          id: "veor-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Three Moons Vault (Krynn)",
          text: [
            "         N             THREE MOONS VAULT (V1-V29)",
            "         ^          (+100 ft: Floating Moon Disc!)",
            "                      +-----------------------+",
            "    [White Tower]     |   FLOATING MOON DISC  |     [Black Tower]",
            "   +-------------+    |  (Teremini + Piece 5) |    +-------------+",
            "   | White Mirror|====|========(^100ft)=======|====| Black Mirror|",
            "   | (Cifus Naga)|    +-----------------------+    | (Beholder Z)|",
            "   +------#------+                |                +------#------+",
            "          |            +----------+----------+            |",
            "          +------------+  COURTYARD & MUD    +------------+",
            "                       |  Muster Yard/Akazi  |",
            "                       +----#-----------+----+",
            "                            |           |",
            "      +---------------------+           +-------------------+",
            "      | V1 Secret Basement  |           | Red Tower & V29   |",
            "      | Tunnel -> Valendar  |           | Orrery Puzzle     |",
            "      +---------------------+           | (Red Mirror)      |",
            "                 ^                      +-------------------+",
            "         [Bittergrass Fen / Peylon Tree (Rosintar)]",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — Tomb of Wayward Souls (Levels 16-17)
    // =========================================================================
    {
      title: "Tomb of Wayward Souls",
      order: 7,
      levelRange: "16-17",
      location: "Oerth, Greyhawk",
      description:
        "On Oerth's Isle of Serpents, the heroes rescue archaeologists from a coastal kraken attack and brave Acererak's lethal 26-room puzzle-tomb (T1–T26)—overcoming classic death traps, celestial riddles, illusory mirages, and the false lich Rerak—to secure Piece 6.",
      sections: [
        {
          id: "veor-ch7-s1",
          kind: "read-aloud",
          title: "Scene: The Serpent-Carved Entrance",
          text: "Salt spray lashes the basalt cliffs of the Isle of Serpents. Carved into the sheer rock face is a grinning stone visage whose open jaws form a dark archway lined with warnings chiseled in archaic Oeridian script.",
        },
        {
          id: "veor-ch7-s2",
          kind: "dm-notes",
          title: "Isle of Serpents & Archaeologist Camp",
          text: "Opening Encounter (Level 16): Surface archaeologists led by Laza Melin are besieged by a kraken along the rocky shore. Rescuing them establishes a safe camp, provides early tomb survey notes, and offers an optional side quest to recover ancestral relics from inside the crypt. Goal: survive Acererak's devious dungeon and claim Piece 6 (grants Mirage Arcane 1/day).",
        },
        {
          id: "veor-ch7-s3",
          kind: "handout",
          title: "Handout: Laza Melin's Expedition Field Notes",
          text: "Three survey teams entered the serpent archway; only two scouts returned. Beware mirrored statues that track lantern light, test every flagstone twice, and never trust a sarcophagus that opens without resistance. If you find the Seven Casks, look to the stars before you drink. The final doors answer only to draconic truth.",
        },
        {
          id: "veor-ch7-s4",
          kind: "dm-notes",
          title: "False Entrances & Classic Death Traps (T1–T4)",
          text: "- Areas T1–T2 (False Entrances): Decoy passages rigged to punish rushed entry and drain resources early.\n- Areas T3–T4 (Spike Pit & Face of the Great Blue Devil): Classic Greyhawk death-trap homage. Telegraph danger with scorch marks, snapped 10-foot poles, and ominous drafts so careful players can disarm or bypass them.",
        },
        {
          id: "veor-ch7-s5",
          kind: "dm-notes",
          title: "Seven Casks, Gem Halls & Myriad Archways (T5–T8)",
          text: "- Area T5 (Cave of Seven Casks): Logic puzzle featuring seven casks of liquid and a celestial riddle. Choosing the correct cask opens safe progress; wrong choices inflict curses or poison.\n- Areas T6–T7 (Hall of Gemstones & Skeleton Closet): Bait treasure rooms wired with pressure traps and skeletal ambushes.\n- Area T8 (Room of Myriad Archways): Spatial navigation puzzle where archways loop or advance depending on sequence and orientation.",
        },
        {
          id: "veor-ch7-s6",
          kind: "dm-notes",
          title: "Mirages, Crushing Room & Juggernaut Arena (T9–T15)",
          text: "- Area T9 (Forest of Spirits Mirage): Expansive optical illusion disguising the room as a haunted woodland with a corrupted treant.\n- Areas T10–T11 (Crushing Room & Strange Altar): Closing stone walls paired with altar skill checks to halt the mechanism.\n- Area T12 (Room of Respite): Genuine brief breather chamber—let paranoid players enjoy the contrast.\n- Area T13 (Celestial Sky Mirage): Perspective-warping starfield illusion.\n- Areas T14–T15 (Juggernaut Arena & Control Room): Heavy rolling mechanical guardian that can be outmaneuvered or shut down via the adjacent control chamber.",
        },
        {
          id: "veor-ch7-s7",
          kind: "dm-notes",
          title: "Acid Pit, Jade Serpents & Library (T16–T19)",
          text: "- Area T16 (Acid Pit Crossing): Hazardous vaulting/bridging obstacle.\n- Areas T17–T18 (Jade Serpent Guardians & Hall of Discordance): Animated Stone Golem constructs and disorienting acoustic/psychic hazards.\n- Area T19 (The Library): Lore-rich archive holding clues to Rerak's true nature and easily missed secret doors—reward thorough Investigation and high passive Perception.",
        },
        {
          id: "veor-ch7-s8",
          kind: "dm-notes",
          title: "Void Closets, Vortex Bridge & Draconic Doors (T20a–T25)",
          text: "- Areas T20a–T24 (Void Closets, Vortex Bridge, Arcane Laboratory & Underwater Trench Mirage): High-magic transition wing combining extradimensional voids, unstable bridge crossings, alchemical notes, and deep-sea illusions.\n- Area T25 (Crypt Doors Draconic Puzzle): Heavily warded final threshold requiring draconic lore or logical deduction to unlock without triggering necrotic backlash.",
        },
        {
          id: "veor-ch7-s9",
          kind: "dm-notes",
          title: "Inner Crypt — Rerak the False Lich (T26)",
          text: "Dungeon Climax: The party confronts Rerak (Rarick), an empowered simulacrum of Acererak who genuinely believes himself to be the true archlich.\n- Roleplay Hook: Exposing Rerak's true nature as a disposable decoy can rattle his confidence or turn the encounter's momentum.\n- Combat: Pair Rerak with tomb wraiths and a Relentless Impaler (or escalate with Acererak's full projection for Tier 4 groups). Claim Piece 6 (Mirage Arcane 1/day) and advance to level 17.",
        },
        {
          id: "veor-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — Tomb of Wayward Souls (T1–T26)",
          text: [
            "   [Isle of Serpents Shore / Kraken / Laza Melin Camp]",
            "                         |",
            "   +----------+----------+----------+  T1-T2: False Entries",
            "   | T1 False | T3 Spike # T4 Blue  |  T5: Seven Casks Riddle",
            "   | T2 False |   Pit    #  Devil   |  T8: Myriad Archways",
            "   +----------+----------+----#-----+  T14-T15: Juggernaut",
            "                              |",
            "   +----------+----------+----#-----+  +-------------------+",
            "   | T8 Myriad# T6-T7 Gem# T5 Seven |  | T16 Acid Pit      |",
            "   | Archways #  & Skel. #  Casks   |  | T17 Jade Serpents |",
            "   +----#-----+----------+----------+  +---------#---------+",
            "        |                                        |",
            "   +----#-----+----------+----------+  +---------#---------+",
            "   | T9 Forest# T10-T11  # T12      |  | T18 Discordance & |",
            "   | Mirage   # Crushing # Respite  #--# T19 Library (Sec) |",
            "   +----------+----------+----#-----+  +---------#---------+",
            "                              |                  |",
            "   +----------+----------+----#-----+  +---------#---------+",
            "   | T14-T15  # T13 Sky  |             | T20a-T24 Voids,   |",
            "   |Juggernaut# Mirage   |             | Vortex & Lab      |",
            "   +----------+----------+             +---------#---------+",
            "                                                 | [T25 Draconic]",
            "                                       +---------#---------+",
            "                                       | T26 INNER CRYPT   |",
            "                                       | Rerak + [PIECE 6] |",
            "                                       +-------------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 8 — The Dragon Queen's Pride (Levels 17-18)
    // =========================================================================
    {
      title: "The Dragon Queen's Pride",
      order: 8,
      levelRange: "17-18",
      location: "Avernus, Nine Hells",
      description:
        "Aboard an infernal war machine in Avernus, the heroes infiltrate the Red Belvedere—an opulent casino dedicated to Tiamat and managed by the bard Windfall—wagering Talons across five Pit Master gaming rings to reach The Dragon's Pride VIP Lounge and claim Piece 7.",
      sections: [
        {
          id: "veor-ch8-s1",
          kind: "read-aloud",
          title: "Scene: Neon Brass on the River Styx",
          text: "Sulfurous ash drifts past gilded spires lit by captive hellfire. Music, clinking soul coins, and booming laughter spill from the Red Belvedere—an opulent palace of chance perched above the blistered plains of Avernus.",
        },
        {
          id: "veor-ch8-s2",
          kind: "dm-notes",
          title: "Casino Rules, Talons Currency & Security",
          text: "Arrival (Level 17): Reach the Red Belvedere by infernal war machine. Proprietor: Windfall, a charismatic bard and champion of Tiamat.\n\nCasino Mechanics:\n- Currency: Talons (casino chips) and Soul Coins.\n- Security: Pit Fiend bouncers, White Abishai enforcers, and Erinyes pit bosses enforce order. Cheating triggers severe infernal retaliation, though hefty bribes (250+ Talons) can persuade certain Pit Fiend doorkeepers.\n- Hazard: Watch for Avernus Exhaustion Curses draining reckless gamblers.\n- Objective: Earn sponsorships from Pit Masters (or infiltrate via heist) to access The Dragon's Pride VIP Lounge and Windfall's Office for Piece 7 (grants Simulacrum 1/day).",
        },
        {
          id: "veor-ch8-s3",
          kind: "handout",
          title: "Handout: House Rules of the Red Belvedere",
          text: "Welcome to the Dragon Queen's Pride. All wagers are settled in Talons or Soul Coins. Drawing steel on the gaming floor forfeits your stake—and your soul. Only guests bearing the favor of the Five Pit Masters may ascend to The Dragon's Pride VIP Lounge.",
        },
        {
          id: "veor-ch8-s4",
          kind: "dm-notes",
          title: "Gaming Rings 1–2 — Alabaster Racetrack & Cerulean Hall",
          text: "- Room 1 (The Alabaster Racetrack — Pit Master Uvar): Exotic fiendish creature racing where shifting odds, sabotage, and sudden betrayals can swing fortunes rapidly.\n- Room 2 (The Cerulean Hall — Pit Master Nissa Elion): Classic high-stakes dice and card tables rewarding Insight, Deception, Sleight of Hand, and nerve.",
        },
        {
          id: "veor-ch8-s5",
          kind: "dm-notes",
          title: "Gaming Rings 3–5 — Coliseum, Stygian Maze & Viridian Den",
          text: "- Room 3 (The Scarlet Coliseum — Pit Master Kai Kiro): Blood-sport arena brackets where PCs can wager on combatants or step into the sand themselves.\n- Room 4 (The Stygian Maze — Pit Master Kaylan Renaudon / Kin Rena): Risk-and-reward spatial labyrinth wagering Soul Coins.\n- Room 5 (The Viridian Den — Pit Master Drake): High-roller auction house and extreme wagers featuring triple-hydra spectacles and rare planar commodities.",
        },
        {
          id: "veor-ch8-s6",
          kind: "dm-notes",
          title: "VIP Lounge — 'The Dragon's Pride' (N1–N3)",
          text: "- Area N1 (Wormsong's Cantina): Bar tended by a frost devil serving enchanted infernal cocktails that grant potent temporary buffs or bizarre drawbacks.\n- Area N2 (Enchanting Arcana): Luxury magic item boutique run by a shrewd rakshasa—great place to spend accumulated Talons or gold before the endgame.\n- Area N3 (Virtuous Vices Spa): High-end recovery sanctuary offering high-level rest benefits and cleansing Avernus exhaustion curses.",
        },
        {
          id: "veor-ch8-s7",
          kind: "dm-notes",
          title: "Windfall's Office & Vault Finale (N4)",
          text: "Guarded by Pit Fiends holding the vault keys, White Abishai enforcers, and Erinyes security. Support stealth vault-cracking, social leverage over Windfall, or an all-out clash with Tiamat's draconic champion.\n- Reward: Claiming Piece 7 (Simulacrum 1/day) completes the Rod of Seven Parts! Advance the party to level 18 and return to Sigil for Chapter 9's devastating twist.",
        },
        {
          id: "veor-ch8-map",
          kind: "dm-notes",
          title: "ASCII Map — The Red Belvedere Casino (Avernus)",
          text: [
            "         N           THE RED BELVEDERE CASINO",
            "         ^             +------------------+",
            "                       | N4 Windfall's    |  Vault + [PIECE 7]",
            "                       | Office & Vault   |  (Abishai / Tiamat)",
            "                       +--------#---------+",
            "       VIP LOUNGE  +------------+------------+------------+",
            "       ('Dragon's  | N1 Wormsong# N2 Arcana  # N3 Virtuous|",
            "         Pride')   |   Cantina  # (Rakshasa) # Vices Spa  |",
            "                   +------------+-----#------+------------+",
            "                                      | (5 Pit Master Sponsors)",
            "   +---------------+------------------+------------------+---------------+",
            "   | 1. Alabaster  #  2. Cerulean     #  3. Scarlet      # 4. Stygian    |",
            "   | Racetrack     #     Hall         #    Coliseum      #    Maze       |",
            "   | (Uvar)        #  (Nissa Elion)   #   (Kai Kiro)     # (K. Renaudon) |",
            "   +-------+-------+--------+---------+--------+---------+-------+-------+",
            "           |                |                  |                 |",
            "           +----------------+------#-----------+-----------------+",
            "                                   |         +-------------------+",
            "                        +----------+---------+ 5. Viridian Den   |",
            "                        |  MAIN LOBBY        #  (Drake Auction)  |",
            "                        | (Pit Fiend Guard)  +-------------------+",
            "                        +----------#---------+",
            "                          [Avernus War Machine]",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 9 — The Betrayer Revealed (Levels 17-18)
    // =========================================================================
    {
      title: "The Betrayer Revealed",
      order: 9,
      levelRange: "17-18",
      location: "Pandesmos, Abyss",
      description:
        "Returning to Sigil with the completed Rod triggers the campaign's turning point: 'Mordenkainen' sheds the Crown of Lies, unmasks as Kas the Betrayer, wounds Alustriel and Tasha, steals the Rod, and flees to Pandesmos in Pandemonium.",
      sections: [
        {
          id: "veor-ch9-s1",
          kind: "read-aloud",
          title: "Scene: The Crown of Lies Shatters",
          text: "As the seventh segment clicks into place with a resonant chime, Mordenkainen's poised smile twists into a feral sneer. Illusion peels away like burning parchment, revealing pale vampiric features and a crimson-stained warlord seizing the completed Rod.",
        },
        {
          id: "veor-ch9-s2",
          kind: "dm-notes",
          title: "The Sanctum Betrayal (All Is Lost Turning Point)",
          text: "Level 18 Climax Beat: Kas drops the Crown of Lies disguise, activates pre-laid contingency wards to gravely wound Alustriel and Tasha, steals the assembled Rod of Seven Parts, and tears open a portal to Pandesmos (first layer of Pandemonium). Let the party exchange dramatic blows with Kas's vampiric form or vanguard before he escapes—his goal is to free Miska the Wolf-Spider and hijack Vecna's Ritual of Remaking.",
        },
        {
          id: "veor-ch9-s3",
          kind: "dm-notes",
          title: "Emergency Recovery & The Chime of Exile",
          text: "Alustriel and Tasha survive severely weakened. They reveal Kas's history as Vecna's former lieutenant, entrust the party with the Chime of Exile (required to banish Kas or Vecna once weakened), and open a stabilizing conduit to Pandesmos so the heroes can pursue Kas before he frees Miska.",
        },
        {
          id: "veor-ch9-s4",
          kind: "dm-notes",
          title: "Pandesmos Outlook & Boiling Chaos Geysers",
          text: "Planar Hazard — Pandemonium Winds: Howling winds scream through every cavern, extinguishing open flames, drowning out normal speech beyond 10 feet, and imposing disadvantage on hearing-based Perception checks.\n- Northern Approach (Chaos Geysers): Volatile geysers erupt with boiling water infused with raw planar madness (Constitution saves against scalding damage and Wisdom saves against brief confusion). Reward clever wind-shielding, telepathy, or flight.",
        },
        {
          id: "veor-ch9-s5",
          kind: "dm-notes",
          title: "Carapace Ridge Overlook & Level 19 Milestone",
          text: "Descending past the geysers to the cliffside dip of Carapace Ridge reveals a vast subterranean war zone below: Kas's demonic raiders colliding with Lolth's spider-legions across the cavern floor. Navigating Pandesmos Outlook and reaching Carapace Ridge advances the party to level 19 for Chapter 10.",
        },
        {
          id: "veor-ch9-map",
          kind: "dm-notes",
          title: "ASCII Map — Sanctum Betrayal & Pandesmos Outlook",
          text: [
            "     SIGIL SANCTUM                    PANDESMOS (PANDEMONIUM)",
            "  +------------------+             +----------------------------+",
            "  | Alustriel/Tasha  |             |  ~~~~ Chaos Geysers ~~~~   | (North)",
            "  |  (Wounded)       |             |  (Boiling Madness Hazard)  |",
            "  +--------#---------+             +-------------#--------------+",
            "  |  Rod Assembled   |   Planar                  |",
            "  |  Kas Drops Crown |===(Rift)===>+-------------#--------------+",
            "  |  & Steals Rod!   |             |  Pandesmos Outlook         |",
            "  +------------------+             |  (Howling Winds: -Percept) |",
            "                                   +-------------#--------------+",
            "                                                 |",
            "                                   +-------------#--------------+",
            "                                   |  Carapace Ridge Overlook   |",
            "                                   |  (Level 19 -> War Below)   |",
            "                                   +----------------------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 10 — The War of Pandesmos (Levels 18-19)
    // =========================================================================
    {
      title: "The War of Pandesmos",
      order: 10,
      levelRange: "18-19",
      location: "Pandesmos, Abyss",
      description:
        "Across the wind-scoured tunnels of Pandesmos, Kas's forces clash with Lolth's spider-legions while Miska the Wolf-Spider strains against his prison in the Ruinous Citadel. The party navigates the Ruinous Citadel, Hurricane Tower, and Kas's Cliffside Redoubt to reclaim the Rod and learn Vecna's hiding place.",
      sections: [
        {
          id: "veor-ch10-s1",
          kind: "read-aloud",
          title: "Scene: Howling Caverns of War",
          text: "Gale-force winds scream through miles-wide stone tunnels, carrying sparks of purple lightning and the clash of steel. Below Carapace Ridge, banners of the Bloody Hand collide with chittering tides of abyssal spiders.",
        },
        {
          id: "veor-ch10-s2",
          kind: "dm-notes",
          title: "Proxy War Factions & Key NPC Vaeve",
          text: "Level 19 Battlefield: Kas's demonic raiders are attempting to shatter Miska's prison while Lolth's drow and spider-fiend legions (allied with Vecna) fight to stop him.\n\nKey NPC — Vaeve: A neutral drow mage unaffiliated with either faction who offers battlefield intelligence, safe cavern routes, and lore about the Ruinous Citadel in exchange for aid or mutual survival.",
        },
        {
          id: "veor-ch10-s3",
          kind: "dm-notes",
          title: "The Ruinous Citadel & Vault (Area Y4)",
          text: "An ancient windswept fortress anchoring Miska's ancient prison. Navigating its trapped corridors and warring patrols leads to Area Y4 (The Vault), which holds high-tier treasure and Naxa's Secret (concerning a rival drow mage and a key ritual cloak).",
        },
        {
          id: "veor-ch10-s4",
          kind: "dm-notes",
          title: "Miska's Prison Breakout (Area Y7)",
          text: "At Area Y7, the ancient Law-forged wards holding Miska the Wolf-Spider fracture. Wolf-headed Spyder-Fiends and Spiderdragons pour into the chamber as Miska himself surges free. Tactical note: allow players to engage Miska directly or exploit the three-way chaos between Kas's forces, Lolth's troops, and Miska's breakout.",
        },
        {
          id: "veor-ch10-s5",
          kind: "dm-notes",
          title: "Hurricane Tower — Lolth's Staging Ground",
          text: "A crumbling vertical stone tower anchored against Pandemonium's gale by colossal spider webs, serving as the command post for Lolth's elite drow and commander Camlash. Infiltrating or sabotaging Hurricane Tower disrupts enemy aerial and planar control across the ridge.",
        },
        {
          id: "veor-ch10-s6",
          kind: "dm-notes",
          title: "Cliffside Redoubt — Confronting Kas & Kas's Secret",
          text: "The heroes corner Kas the Betrayer at his Cliffside Redoubt.\n- Combat: High-level tactical battle against Kas (vampiric abilities, Crown of Lies, legendary resistances, Sword of Kas).\n- Climax: Weaken Kas enough to trigger the Chime of Exile (or force his surrender), recover the Rod of Seven Parts, and extract Kas's Secret: Vecna is weaving his Ritual of Remaking deep underground in the Cave of Shattered Reflection. Advance the party to level 20!",
        },
        {
          id: "veor-ch10-map",
          kind: "dm-notes",
          title: "ASCII Map — The War of Pandesmos Battlefield",
          text: [
            "         N             PANDESMOS WAR ZONE",
            "         ^",
            "   +------------------+               +----------------------+",
            "   | HURRICANE TOWER  |               |   RUINOUS CITADEL    |",
            "   | (Web-Anchored)   |               | +------------------+ |",
            "   | Lolth / Camlash  |               | | Y4 Vault (Naxa)  | |",
            "   +--------+---------+               | +--------#---------+ |",
            "            |                         | | Y7 Miska Prison! | |",
            "            |    ~~~ RUINOUS SEA ~~~  | +------------------+ |",
            "            |                         +----------+-----------+",
            "            +----------------+-------------------+-----------+",
            "                             |                               |",
            "                   +---------+---------+        +------------+---------+",
            "                   | Battlefield Rim   |        | CLIFFSIDE REDOUBT    |",
            "                   | (Vaeve Drow Ally) |------->| Kas Boss Fight       |",
            "                   +---------+---------+        | (Chime + Kas Secret) |",
            "                             ^                  +----------------------+",
            "                     [Carapace Ridge]",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 11 — Eve of Ruin (Levels 19-20)
    // =========================================================================
    {
      title: "Eve of Ruin",
      order: 11,
      levelRange: "19-20",
      location: "Vecna's Domain, multiverse",
      description:
        "At level 20, the heroes rest in Sigil's Time-Compression Chamber, dismantle three demiplanar unrealities forged by Vecna, navigate the mirror portals of the Cave of Shattered Reflection, and confront the Whispered One to shatter the Ritual of Remaking.",
      sections: [
        {
          id: "veor-ch11-s1",
          kind: "read-aloud",
          title: "Scene: The Cave of Shattered Reflection",
          text: "Beyond the final rift, fractured mirrors hang suspended in an ink-black void, each reflecting a different world on the brink of unraveling. At the center of the swirling glass, a gaunt figure wreathed in violet necrotic fire weaves strands of dying starlight.",
        },
        {
          id: "veor-ch11-s2",
          kind: "dm-notes",
          title: "Final Prep — Sigil & Time-Compression Chamber",
          text: "Level 20 Preparation: Before plunging into Vecna's Grasp, the party makes one brief stop in Sigil's Time-Compression Chamber to take a full long rest, attune final magic items, and tally every Secret collected across Chapters 1–10.\n\nRemind players of their two endgame tools: (1) accumulated Secrets can dismantle unrealities or grant critical boons, and (2) the Chime of Exile banishes Vecna back to Oerth once his HP drops low enough.",
        },
        {
          id: "veor-ch11-s3",
          kind: "handout",
          title: "Handout: The Chime of Exile",
          text: "Strike this silver chime when Vecna's physical vessel is weakened and his concentration on the Ritual of Remaking falters. Its pure harmonic note severs the archlich's anchor to the Cave of Shattered Reflection and casts him back to Oerth, collapsing his remade multiverse.",
        },
        {
          id: "veor-ch11-s4",
          kind: "dm-notes",
          title: "The Three Demiplanar Unrealities",
          text: "Before reaching the inner ritual grotto, the party must break three pocket unrealities representing Vecna's warped vision of existence:\n1. Neverwinter's New King: A tyrannical, rewritten Sword Coast.\n2. Dead Gods: A bleak cosmic expanse prowled by an Astral Dreadnought.\n3. Torment of Kas: A nightmare castle echoing Kas's betrayal.\n\nDismantling Mechanic: To shatter each unreality, players expend a 7th-level or higher spell slot, a charge from the Rod of Seven Parts, or an accumulated campaign Secret while overcoming its guardians.",
        },
        {
          id: "veor-ch11-s5",
          kind: "dm-notes",
          title: "Cave of Shattered Reflection — Mirror Tunnels & DM Map Tip",
          text: "A labyrinth of mirror-slick grottoes, shimmering teleportation portals, residual mirror shades, Deathwolves, Relentless Impalers, and an elite Death Knight.\n\nDM Map Errata Tip (Rooms E1 & E2): In the published gemstone-door layout, certain color-keyed portal pairs between E1 and E2 can accidentally isolate side rooms; double-check your portal pairing map before the session so every gemstone threshold leads to a reachable chamber.",
        },
        {
          id: "veor-ch11-s6",
          kind: "dm-notes",
          title: "The Ritual Chamber — Final Battle Against Vecna",
          text: "Vecna stands mid-ritual surrounded by unstable mirror wards. Because he is actively channeling the Ritual of Remaking, he is exposed—but devastatingly lethal.\n- Tactics: Track his three reactions per round (Dread Counterspell, Fell Rebuke), use Dread Teleport to escape grapples and melee surrounds, and leverage spatial mirror hazards.\n- Victory Condition: Once Vecna is weakened below the threshold, striking the Chime of Exile (or reducing him to 0 HP) shatters the Ritual of Remaking and blasts Vecna back to Oerth.",
        },
        {
          id: "veor-ch11-s7",
          kind: "dm-notes",
          title: "Epilogue — Rewriting & Saving the Multiverse",
          text: "As the Cave of Shattered Reflection dissolves into calm astral light, the party returns to Sigil to a grateful Alustriel and Tasha. Resolve the fate of the reassembled Rod of Seven Parts, revisit the consequences of any secrets the party shared or kept (such as Neverember's lineage), and let each level-20 player narrate their hero's multiversal legacy.",
        },
        {
          id: "veor-ch11-map",
          kind: "dm-notes",
          title: "ASCII Map — Cave of Shattered Reflection & Unrealities",
          text: [
            "                EVE OF RUIN — VECNA'S GRASP (LEVEL 20)",
            "                   [Sigil Time-Compression Chamber]",
            "                                 |",
            "     +-------------------+-------+-------+-------------------+",
            "     | UNREALITY 1       | UNREALITY 2   | UNREALITY 3       |",
            "     | Neverwinter King  | Dead Gods     | Torment of Kas    |",
            "     | (7th+ / Rod / Sec)| (Dreadnought) | (Nightmare Keep)  |",
            "     +---------+---------+-------+-------+---------+---------+",
            "               +-----------------+-----------------+",
            "                                 |",
            "                  +--------------+--------------+",
            "                  | CAVE OF SHATTERED REFLECTION|",
            "                  | [E1] <==Mirror Portals==> [E2]  (Verify Gem Pairs!)",
            "                  |  Inner Guard & Death Knight |",
            "                  +--------------#--------------+",
            "                                 |",
            "                  +--------------#--------------+",
            "                  |    THE RITUAL CHAMBER       |",
            "                  |   VECNA, THE WHISPERED ONE  |",
            "                  |  (Chime of Exile -> Oerth)  |",
            "                  +-----------------------------+",
          ].join("\n"),
        },
      ],
    },
  ];
}
