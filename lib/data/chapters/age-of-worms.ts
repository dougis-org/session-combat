import type { TemplateChapter } from "../../types";

/**
 * Full 12-chapter DM guide structure for Age of Worms (AoW).
 * Preserves exact canonical order (1-12), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function aowChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — The Whispering Cairn (Levels 1-3)
    // =========================================================================
    {
      title: "The Whispering Cairn",
      order: 1,
      levelRange: "1-3",
      location: "Diamond Lake",
      description:
        "Fortune-hunters in the grim mining town of Diamond Lake delve into the wind-haunted Whispering Cairn, an ancient tomb of the Wind Dukes of Aaqa. Solving its chromatic lantern puzzle and laying a restless boy's ghost to rest leads to the town's abandoned Observatory, where the necromancer Filge experiments with a terrifying green worm of Kyuss.",
      sections: [
        {
          id: "aow-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Voices on the Cairn Wind",
          text: "Rain-slicked slate roofs huddle beneath the soot of Diamond Lake's smelters as you hike past abandoned mine shafts into the Cairn Hills. Where an overgrown hillside splits open, weathered basalt pillars frame a dark portal. A steady draft sighs out of the stone throat, bending the dry grass and carrying a faint, musical whisper that sounds almost like someone speaking your names.",
        },
        {
          id: "aow-ch1-s2",
          kind: "dm-notes",
          title: "Diamond Lake Hub & Cairn Entry (Areas W1–W5)",
          text: "Starting Level: 1. Establish Diamond Lake as a desperate, corrupt mining boomtown dominated by unscrupulous mine managers like Balabar Smenk and Ragnolin Dourstone. The local sage-wizard Allustan Neules serves as the party's reliable mentor and early lore source.\n- W1 (Entrance Alcove & Whispering Gallery): A 60-foot-tall hall lined with tattered tapestries and recessed bas-reliefs of tall, androgenous elemental lords (Wind Dukes of Aaqa; History DC 15). Stirges and a wolf pack den near the entry.\n- W2 (Collapsed Alcove & Webbed Passage): A narrow side tunnel choked with giant spider webs conceals a fallen explorer's pack and a rusty iron lantern.\n- W3–W4 (Central Lantern Chamber): Seven colored alcoves (red, orange, yellow, green, blue, indigo, violet) ring a stone dais bearing a rotatable sarcophagus etched with a Wind Duke bearing a rod. Several chain-hung lanterns are missing or shattered.\n- W5 (Sarcophagus Lift): Aligning the sarcophagus toward a lit alcove activates a hidden bronze elevator—or drops unwary explorers into a crushing trap (Investigation DC 14 to notice wear grooves on the floor).",
        },
        {
          id: "aow-ch1-s3",
          kind: "dm-notes",
          title: "Lower Vaults, Alastor's Ghost & The Wind Duke's Tomb (Areas W6–W12)",
          text: "Completing the chromatic lantern circuit opens the true descent into the burial complex of Nadroc (a minor Wind Duke) and reveals the tragedy of a local boy.\n- W6–W7 (Flooded Tunnel & Lurking Gricks): Waist-deep subterranean water hides rubble and a nest of gricks; keep torches dry or rely on darkvision.\n- W8 (The Mad Slasher & Acid Beetle Pit): A narrow ledge overlooks an ancient ventilation shaft. A mechanical blade trap (Perception DC 13, Thieves' Tools DC 13) guards the bronze door to the boy's remains.\n- W9 (Ghost of Alastor Land): Alastor, a boy who died trapped in the cairn years ago, blocks the final Wind Duke portal until his bones are returned to his family's homestead plot. Investigating the Land farmstead reveals the family graves were recently robbed—pointing directly to Diamond Lake's old Observatory.\n- W10–W12 (True Tomb & Air Elemental Guardian): Beyond Alastor's seal lies a hovering stone chamber guarded by an ancient wind-spirit (Air Elemental/Mephit analog) and a pristine Wind Duke sarcophagus containing a talisman of the Vaati and clues to a greater tomb.",
        },
        {
          id: "aow-ch1-s4",
          kind: "dm-notes",
          title: "The Old Observatory — Filge's Lair, Tactics & Milestones",
          text: "Tracing the Land family's stolen corpses leads to the hilltop Observatory leased by Balabar Smenk to Filge, a vain, theatrical necromancer.\n- Ground Floor (Dining Macabre): Filge posed the Land family's animated skeletons around a banquet table as a grotesque joke. Clearing them alerts the upper floors unless the party moves quietly (Stealth DC 13).\n- Upper Gallery (Filge's Lab): Filge fights from behind zombie brutes and fog/necrotic spells, retreating to the dome balcony if pressed. Persuasion or Intimidation (DC 14) on a defeated Filge breaks his nerve.\n- Clues & Treasure: On Filge's workbench sits a sealed glass jar holding a writhing, emerald-green worm—given to him by Balabar Smenk after Smenk's miners pulled it from Dourstone Mine. Filge's journal also mentions Smenk's secret dealings with masked cultists.\n- Milestones: Advance to level 2 after solving the Lantern Chamber and meeting Alastor; advance to level 3 after defeating Filge and consulting Allustan about the green worm.",
        },
        {
          id: "aow-ch1-s5",
          kind: "handout",
          title: "Handout: Allustan's Letter & Filge's Bench Note",
          text: "Note from Allustan Neules:\n'My friends, if the whispers in that cairn truly belong to the Vaati—the Wind Dukes of old—tread lightly. Their tombs were built to outlast empires. Bring me any glyphs you copy, and watch your backs around Smenk's hired thugs.'\n\nScrap found beside Filge's specimen jar:\n'F—Keep the green grub alive and out of sight. The robed lunatics beneath Dourstone's shaft swear it heralds an Age of Worms. Tell me what it is before they decide I know too much. —B.S.'",
        },
        {
          id: "aow-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — The Whispering Cairn (Main & Lower Levels)",
          text: [
            "        N         THE WHISPERING CAIRN                  # = Door",
            "        ^                                               = = Lift/Stairs",
            "   +---------+                                          ~ = Flooded",
            "   | W12     |  (True Wind Duke Tomb)                   ! = Trap",
            "   | Vault & |",
            "   | Vaati   |",
            "   +----#----+",
            "        |            +-----------+        +-------------+",
            "   +----+----+       | W8 Blade  |        | W2 Webbed   |",
            "   | W9      #=======# Hall !    |        | Side Tunnel |",
            "   | Alastor |       +-----+-----+        +------+------+",
            "   | Shrine  |             |                     |",
            "   +---------+       +-----+-----+        +------+------+",
            "                     | W6-W7 ~~~ #========# W3-W4       |",
            "                     | Flooded   |  Lift  | 7-Lantern   |",
            "                     | Gricks    |  (W5)  | Dais        |",
            "                     +-----------+        +------+------+",
            "                                                 |",
            "                                          +------+------+",
            "                                          | W1 Entry &  |",
            "                                          | Whispering  |",
            "                                          | Gallery     |",
            "                                          +------#------+",
            "  Legend: W3-W4 Lantern Puzzle | W5 Lift | W9 Alastor | W12 Tomb",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Three Faces of Evil (Levels 3-4)
    // =========================================================================
    {
      title: "The Three Faces of Evil",
      order: 2,
      levelRange: "3-4",
      location: "Whispering Cairn Region",
      description:
        "Pressing Balabar Smenk exposes a subterranean cult complex beneath Dourstone Mine where the Ebon Triad—an unholy alliance of Hextor, Erythnul, and Vecna worshipers—labors to fuse their gods into an Overgod and awaken the Age of Worms. The heroes must breach three rival temple wings and destroy the monstrous Ebon Aspect born in the Black Cathedral.",
      sections: [
        {
          id: "aow-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Descent into Dourstone's Shaft",
          text: "The iron cage groans as the winch lowers you past silver-veined rock into stagnant darkness. Far below the miners' lanterns, a bricked-over gallery opens onto a vast basalt dome carved with three leering visages—a gaunt six-armed warlord, a slavering beast, and a hollow-eyed skull. Incense thick with copper and rot drifts from three arched passages.",
        },
        {
          id: "aow-ch2-s2",
          kind: "dm-notes",
          title: "Dourstone Mine Infiltration & The Temple of Hextor (Areas E1–E6)",
          text: "Balabar Smenk nervously begs the party to purge the cultists beneath Dourstone Mine before they silence him. Sneaking past Ragnolin Dourstone's dwarven guards (Stealth DC 13 or bribery/bluff DC 14) grants access to the concealed shaft.\n- E1 (The Black Cathedral): A circular hub chamber ringed by a black pool and three locked iron gates leading to the rival wings. Each sect distrusts the others—smart parties can exploit this rivalry.\n- E2–E3 (Hextorite Barracks & Battle Arena): Disciplined iron-armored guards, tiefling skirmishers, and war hounds patrol here. A raised pulpit overlooks a blood-stained sparring floor.\n- E4–E6 (High Priest Theldrick's Sanctum): Theldrick, a fanatic cleric of Hextor, commands the martial wing with tactical buffs, shield walls, and undead skeletons. His strongbox holds a map of the complex and correspondence mentioning an emissary bound for the Free City.",
        },
        {
          id: "aow-ch2-s3",
          kind: "dm-notes",
          title: "The Caverns of Erythnul & The Labyrinth of Vecna (Areas E7–E14)",
          text: "- E7–E10 (Temple of Erythnul — The Caverns of Slaughter): Rough-hewn tunnels echoing with feral drums. Grimlock cultists and kenku scouts ambush from elevated ledges (Perception DC 14). Grallak Kur, a blind grimlock oracle driven mad by prophetic visions of green worms, guards the blood-slicked shrine; if captured or overheard, he babbles a crucial prophecy about the Ebon Triad's doom.\n- E11–E14 (Temple of Vecna — The Faceless One's Labyrinth): A silent, puzzle-locked wing filled with illusory walls (Investigation DC 15), poisoned dart traps (Perception DC 14, Thieves' Tools DC 14), and whisper-cursed scriptoriums.\n- The Faceless One (Area E14): A masked arcane priest who fights with illusions, scorching rays, and mirror images from behind cult acolytes. His desk contains coded dispatches tying the Triad to Blackwall Keep and a cult cell in the Free City.",
        },
        {
          id: "aow-ch2-s4",
          kind: "dm-notes",
          title: "The Ebon Aspect Climax, Treasure & Milestones",
          text: "Once two or more high priests fall (or the party disturbs the central altar), the black pool in Area E1 boils as the cult's blood-sacrifice coalesces into the Ebon Aspect—a towering, multi-armed shadow-flesh abomination.\n- Boss Tactics: The Ebon Aspect opens with an area frightful roar and sweeps melee attackers with multi-attack claws, retreating into the black pool for cover. Radiant damage and disrupting the three wall braziers (Athletics or Arcana DC 13) weaken its regeneration.\n- Clues & Fallout: Returning to Diamond Lake reveals Ragnolin Dourstone's complicity; Allustan deciphers the Faceless One's papers and urges the party to travel to Blackwall Keep in the Mistmarsh, where Allustan's colleague Marzena is stationed.\n- Milestone: Advance to level 4 upon destroying the Ebon Aspect and securing the Triad's papers.",
        },
        {
          id: "aow-ch2-s5",
          kind: "handout",
          title: "Handout: Grallak Kur's Prophecy & Triad Dispatch",
          text: "Scrawled on tanned hide in Grallak Kur's cavern:\n'Three faces become one shadow, yet the Worm devours even the shadow. In the marsh where the black tower stands, the green eggs wake. Beneath the arena of cheering fools, the Apostate feeds the beast.'\n\nSealed wax letter from the Faceless One's desk:\n'Thelia's cell in the Free City awaits the next shipment. Do not let the lizard-shamans of the Mistmarsh squander the specimen we gifted them—Blackwall Keep must fall before the sage Marzena sends word to Greyhawk.'",
        },
        {
          id: "aow-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — The Dark Cathedral (Ebon Triad Complex)",
          text: [
            "        N       EBON TRIAD TEMPLE COMPLEX               # = Iron Gate",
            "        ^                                               = = Mine Lift",
            "                  +---------------+                     ~ = Black Pool",
            "                  | E14 Faceless  |                     ! = Trap",
            "                  | One Sanctum   |",
            "                  +-------#-------+",
            "                  | E11-E13 Vecna |",
            "                  | Labyrinth !   |",
            "                  +-------#-------+",
            "  +-----------+           |           +-------------+",
            "  | E4-E6     |     +-----+-----+     | E7-E9       |",
            "  | Theldrick #-----# E1 Black  #-----# Erythnul    |",
            "  | Hextor    |     | Cathedral |     | Grimlock    |",
            "  | Sanctum   |     |  (~~~)    |     | Caverns     |",
            "  +-----+-----+     +-----+-----+     +------+------+",
            "        |                 =                  |",
            "  +-----+-----+     (Dourstone        +------+------+",
            "  | E2-E3     |      Mine Lift)       | E10 Grallak |",
            "  | Barracks  |                       | Kur Shrine  |",
            "  +-----------+                       +-------------+",
            "  Legend: E1 Ebon Aspect Pool | E6 Theldrick | E10 Oracle | E14 Mage",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Encounter at Cromm's Hold (Levels 5-6)
    // =========================================================================
    {
      title: "Encounter at Cromm's Hold",
      order: 3,
      levelRange: "5-6",
      location: "Greyhawk Surrounds",
      description:
        "Dispatched by Allustan to check on the border garrison at Blackwall Keep (Cromm's Hold) on the Mistmarsh frontier, the party arrives amid a fierce lizardfolk siege. Beneath the stone tower, a green worm infestation turns fallen soldiers into Spawn of Kyuss, forcing the heroes to break the siege and raid the Twisted Branch lizardfolk lair in the swamp to rescue the captured wizard Marzena.",
      sections: [
        {
          id: "aow-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Siege at the Edge of the Mistmarsh",
          text: "Sulfurous swamp fog rolls across the reed beds as a squat stone watchtower looms ahead through the drizzle. Flaming arrows arc against its timber palisade while scaled silhouettes splash through the ditch below, hissing war-cries. From the upper parapet, a battered militia banner snaps in the wind beside a desperate signal flare.",
        },
        {
          id: "aow-ch3-s2",
          kind: "dm-notes",
          title: "Breaking the Siege & The Keep Garrison (Areas B1–B5)",
          text: "Note for DM: In the Age of Worms path, this chapter covers the Blackwall Keep border-fort siege on the edge of the Mistmarsh (Cromm's Hold in local frontier parlance).\n- B1 (Palisade & Gatehouse): Lizardfolk skirmishers and a giant crocodile batter the south gate. Arriving heroes can flank the raiders to relieve Sergeant/Captain Soranna and the surviving Free City militia.\n- B2–B3 (Courtyard, Barracks & Command Room): Morale is collapsing. Soranna reports that the lizardfolk abducted the fort's resident mage, Marzena, along with several soldiers two nights ago—and worse, a wounded soldier locked in the cellar has started screaming about things crawling under his skin.\n- B4–B5 (Keep Cellar & Cistern): The infected militiaman has turned into a Spawn of Kyuss (with lesser worm-ridden zombies nearby). Emphasize body horror: green worms leap from its wounds (Dex save DC 13 or burrowing worm hazard; cured by fire, radiant, or Medicine DC 14).",
        },
        {
          id: "aow-ch3-s3",
          kind: "dm-notes",
          title: "Into the Mistmarsh — Twisted Branch Lair (Areas M1–M8)",
          text: "Tracking the lizardfolk warband (Survival DC 13) leads half a day into the Mistmarsh—waist-deep bog, biting swarms, and sunken sinkholes (Dex save DC 13).\n- M1–M2 (Mound Entrance & Guard Post): A sprawling, half-submerged earthen mound built around ancient stone ruins. Lizardfolk sentries and monitor lizards watch the boardwalks.\n- M3–M4 (Hatchery & Diplomacy Option): The elder shaman Hishka tends the tribe's clutch of eggs. A sharp Persuasion or Insight check (DC 14) reveals a schism: Hishka fears the tribe's new chieftain, Shukak, who made a dark pact with a black dragon (Ilthane) and accepted strange green eggs.\n- M5–M6 (Prisoner Pit & Worm-Touched Vat): Marzena and two surviving soldiers are bound in a damp side cavern beside a pulsing cluster of Kyuss worm-eggs.\n- M7–M8 (Chieftain's Hall): Shukak, a brutal lizardfolk king, and his elite rend-claw guards defend the central chamber alongside a Spawn of Kyuss.",
        },
        {
          id: "aow-ch3-s4",
          kind: "dm-notes",
          title: "Ilthane's Omen, Marzena's Lore & Milestones",
          text: "- Tactical Notes: In M7–M8, Shukak uses the flooded trenches for half-cover and tries to shove armored PCs into deep mud. Destroying the corrupted egg cluster in M6 prevents fresh worm swarms from reinforcing the fight. If Hishka survives and Shukak falls, the Twisted Branch agrees to a truce.\n- Foreshadowing Ilthane: As the party exits the mound, a distant shadow of an adult black dragon (Ilthane) glides over the marsh—she does not engage yet, establishing her as a looming nemesis for Chapter 6.\n- Marzena's Revelation: Rescued and returned to the keep, Marzena confirms the worms are Spawn of Kyuss and urges the party to carry her sealed report to the sage Eligos in the Free City of Greyhawk.\n- Milestones: Advance to level 5 upon clearing the keep's cellar outbreak and breaking the siege; advance to level 6 upon rescuing Marzena and escaping the Mistmarsh.",
        },
        {
          id: "aow-ch3-s5",
          kind: "handout",
          title: "Handout: Marzena's Sealed Dispatch to Eligos",
          text: "Written in hurried, blotched ink on damp parchment:\n'Eligos—The green worms from Diamond Lake are no isolated plague. A black wyrm calling herself Ilthane delivered tainted relics to the Mistmarsh tribes, and the Ebon Triad's hand is everywhere. Trust the bearers of this seal. Tell them what you know of Kyuss, and watch the Free City's shadows—someone in Greyhawk is funding all of this. —Marzena'",
        },
        {
          id: "aow-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Blackwall Keep & Twisted Branch Mound",
          text: [
            "        N       BLACKWALL KEEP (Left) & LIZARDFOLK MOUND (Right)",
            "        ^                                               # = Gate/Door",
            "   +-----------+                +------------+          = = Stairs",
            "   | B2 Tower  |                | M7-M8      |          ~ = Swamp/Bog",
            "   | Command   |                | Shukak's   |          ! = Worm Eggs",
            "   +-----#-----+                | Hall       |",
            "   | B3 Barrack|                +-----#------+",
            "   |  (= B4-B5 |                      |",
            "   |   Cellar) |          +-------+---+----+-------+",
            "   +-----#-----+          | M5-M6 # M3-M4  # M1-M2 |",
            "   | B1 Gate & |          | Cage  | Hishka | Entry |",
            "   | Palisade  |          | & !   | Eggs   | Mound |",
            "   +-----#-----+          +-------+--------+---#---+",
            "  ~~~~~~~~~~~~~~~~~~~~ Mistmarsh Trail ~~~~~~~~|~~~~",
            "  Legend: B4-B5 Kyuss Spawn Cellar | M4 Hishka | M6 Marzena | M8 Boss",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — The Hall of Harsh Reflections (Levels 7-8)
    // =========================================================================
    {
      title: "The Hall of Harsh Reflections",
      order: 4,
      levelRange: "7-8",
      location: "Free City of Greyhawk",
      description:
        "Arriving in the bustling Free City of Greyhawk to consult the sage Eligos, the heroes are framed for a string of gruesome murders by a cabal of doppelgangers serving a mind flayer mastermind named Zyrxog. Pursuing the shapeshifters from the Crooked House inn into the mirrored Sodden Hold beneath the city, the party uncovers a conspiracy tied to the upcoming Champion's Games.",
      sections: [
        {
          id: "aow-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Rain on the Free City Cobbles",
          text: "Towers of pale limestone and gilded domes rise above the noisy markets of the Free City of Greyhawk. Yet even amid the crowds of merchants and city watchmen, an uneasy prickle crawls down your spine. Across the rain-slicked plaza, a hooded bystander turns to look straight at you—wearing your own face for a heartbeat before vanishing into the alley mist.",
        },
        {
          id: "aow-ch4-s2",
          kind: "dm-notes",
          title: "Eligos's Estate, The Frame-Up & Crooked House (Areas G1–G4)",
          text: "Play this chapter as a tense urban noir thriller where nobody can be trusted at face value.\n- G1 (Eligos's Study — High Quarter): The elderly sage Eligos welcomes the party and explains the ancient legend of Kyuss, a mortal priest who ascended to undeath in the jungles of Kuluth-Mar. He needs a few days to cross-reference his library and warns the PCs to keep a low profile.\n- G2 (The Frame-Up): Doppelganger assassins impersonating the PCs commit a brutal murder in the Clerksburg district, putting the City Watch on their heels. Insight (DC 14) or Investigation (DC 15) at the crime scene reveals the victim was a contact of Eligos and leaves a trail to the Crooked House tavern.\n- G3–G4 (The Crooked House & Sewer Entry): A leaning, creaking tavern in the River Quarter run by a suspicious innkeeper. In the cellar, a concealed masonry slab (Investigation DC 14) opens into the flooded under-streets leading to the Sodden Hold.",
        },
        {
          id: "aow-ch4-s3",
          kind: "dm-notes",
          title: "The Sodden Hold — Hall of Mirrors & Doppelganger Cabal (Areas H1–H8)",
          text: "The Sodden Hold is a half-flooded subterranean safehouse rigged to confuse intruders and split the party.\n- H1–H2 (Sluice Gate & Flooded Cistern): Waist-deep sewer water hides an otyugh and tripwire alarm bells (Perception DC 15).\n- H3–H4 (The Hall of Harsh Reflections): Floor-to-ceiling silvered mirrors line a twisting hexagonal gallery. Greater doppelgangers ambush here wearing the exact forms of the PCs, using *mirror image* and flanking tactics to force players to track who is real (Perception or Insight DC 15 to spot micro-hesitations).\n- H5–H6 (Imposter Workshop & Holding Cells): Disguise kits, wax face-casts, and drugged captives—including an innocent noble and a courier carrying arena passes.\n- H7–H8 (Telakin's War Room): The doppelganger cell leader coordinates assassinations from a trapped balcony overlooking a sunken cistern (Thieves' Tools DC 15 to disarm the poison-needle door lock).",
        },
        {
          id: "aow-ch4-s4",
          kind: "dm-notes",
          title: "Zyrxog's Sanctum, Tactics & Milestones",
          text: "Beneath the Sodden Hold lies the subterranean lair of Zyrxog, an exiled mind flayer who brokered the alliance between the doppelgangers and a wealthy Greyhawk patron.\n- Boss Tactics (Zyrxog): Zyrxog hovers near the ceiling via *levitate*, opening with *Mind Blast* (Int save DC 15) to stun clustered heroes while octopin thralls and charmed cultists hold the choke point. If cornered, he uses *plane shift* or *dimension door* only as a last resort—give PCs a fair shot to cut him down.\n- Clues & Treasure: Zyrxog's ledgers reveal that Loris Raknian, director of the Free City Arena, purchased a mysterious 'Apostolic Scroll' and plans an apocalyptic spectacle during the Champion's Games. Worse, returning to Eligos's estate reveals doppelgangers struck while the party was underground—Eligos is mortally wounded or slain, leaving his final notes pointing to the Arena and the archmage Manzorian.\n- Milestones: Advance to level 7 after clearing the Hall of Harsh Reflections; advance to level 8 upon defeating Zyrxog.",
        },
        {
          id: "aow-ch4-s5",
          kind: "handout",
          title: "Handout: Zyrxog's Ledger & Eligos's Final Note",
          text: "Decoded from Zyrxog's silver-bound ledger:\n'Contract fulfilled for L. Raknian: silence the sage Eligos and eliminate the Diamond Lake meddlers before the Champion's Games open. Delivery of the worm-coffer beneath the Arena sands is complete.'\n\nBlood-smudged note pressed into a PC's hand by Eligos:\n'Raknian means to wake a terror under the Colosseum... Find the archmage Manzorian at the Fortress of Unknown Depths once the Games are broken. Do not let the crowd die...'",
        },
        {
          id: "aow-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — The Sodden Hold & Zyrxog's Sanctum",
          text: [
            "        N         THE SODDEN HOLD (Under-Greyhawk)      # = Door",
            "        ^                                               = = Stairs",
            "   +-------------+                                      ~ = Sewer",
            "   | Zyrxog's    |   (Lower Mind Flayer Sanctum)        ! = Trap",
            "   | Sanctum     |",
            "   | (Illithid)  |",
            "   +------#------+",
            "          = (Deep Shaft)",
            "   +------+------+-------------+-------------+",
            "   | H7-H8       # H5-H6 Cells # H3-H4 Hall  |",
            "   | Telakin     | & Disguise  | of Harsh    |",
            "   | War Room !  | Workshop    | Reflections |",
            "   +-------------+-------------+------+------+",
            "                                      #",
            "                               +------+------+",
            "                               | H1-H2 ~~~   |===(Crooked House",
            "                               | Sluice/Oty. |    Cellar Entry)",
            "                               +-------------+",
            "  Legend: H3-H4 Mirror Ambush | H7-H8 Telakin | Lower: Zyrxog Boss",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — The Champion's Belt (Levels 9-10)
    // =========================================================================
    {
      title: "The Champion's Belt",
      order: 5,
      levelRange: "9-10",
      location: "Free City of Greyhawk",
      description:
        "To expose Arena Director Loris Raknian and stop a mass sacrifice in the Free City Colosseum, the heroes register as gladiators in the prestigious Champion's Games. Balancing brutal daytime bouts against rival teams with nightly covert raids into the subterranean under-arena, the party confronts the Ebon Triad priest Bozal Zahol and a colossal, corpse-devouring ulgurstasta awakened beneath the sands.",
      sections: [
        {
          id: "aow-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Roar of the Free City Arena",
          text: "Forty thousand voices crash like surf as the iron portcullis grinds upward. Blinding afternoon sunlight floods the blood-darkened sand, glinting off gilded banners strung from the upper tiers. High in the director's marble box, Loris Raknian raises a jeweled goblet to the crowd, his smile cold and hungry as the trumpets sound the opening bout.",
        },
        {
          id: "aow-ch5-s2",
          kind: "dm-notes",
          title: "The Coenoby Barracks & Gladiator Brackets (Areas A1–A5)",
          text: "Structure the chapter on a strict 3-day tournament clock: daytime bouts in the sun-baked Arena, nighttime investigation beneath the stands.\n- A1–A2 (Gladiator Barracks — The Coenoby): Each competing team has a private cell block and handler. Rival teams include the honorable yet proud Auric's Warband (who can become reluctant allies via Persuasion DC 15) and the vicious Arcane Brotherhood / Badlands raiders.\n- A3 (The Arena Floor): Run three escalating tournament matches—(1) a beast-pit opener (owlbears/boars with shifting sand pillars), (2) a tactical rival-team melee against dirty fighters, and (3) a rigged exhibition match where Raknian secretly unleashes worm-tainted monsters.\n- A4–A5 (Director's Box & Stables): Heavy security watches the VIP gallery. A sympathetic stablemaster or rescued gladiator tips the party off to strange chanting coming from behind a sealed masonry wall in the beast pens.",
        },
        {
          id: "aow-ch5-s3",
          kind: "dm-notes",
          title: "The Under-Arena Catacombs & Bozal Zahol's Shrine (Areas U1–U7)",
          text: "Breaching the beast-pen seal (Investigation DC 14, Athletics DC 15) leads into forgotten foundation vaults beneath the stadium floor.\n- U1–U2 (Corpse Chute & Bone-Choked Halls): Fallen gladiators are dumped here instead of receiving burial rites. Spawn of Kyuss and ghouls patrol the reeking corridors.\n- U3–U4 (The Apostate's Reliquary): Ward-trapped stone doors (Arcana or Thieves' Tools DC 16) protect Ebon Triad ritual supplies and a ledger documenting how many deaths are needed to power the 'Apostolic Scrolls.'\n- U5–U6 (Bozal Zahol's Sanctum): Bozal Zahol, a fanatical cleric of Kyuss working with Raknian, oversees the ritual feeding of the beast below. He fights with *blade barrier*, necrotic spells, and undead bodyguards.\n- U7 (The Feeding Pit): A cavernous subterranean pit directly beneath the Arena's central trapdoor, where a gargantuan undead worm-horror—the Apostle of Kyuss (Ulgurstasta)—slumbers amid piles of bones.",
        },
        {
          id: "aow-ch5-s4",
          kind: "dm-notes",
          title: "The Ulgurstasta Awakening, Raknian's Fall & Milestones",
          text: "Even if Bozal Zahol falls, Raknian triggers the final failsafe during the Championship match: the Arena floor collapses into U7, and the colossal Ulgurstasta erupts onto the sands to slaughter the spectators and raise an undead army!\n- Boss Tactics (Ulgurstasta): It sweeps the field with its necrotic breath weapon (Con save DC 16; slain victims rise as skeletons) and attempts to swallow frontline fighters whole. Auric's Warband can help evacuate the panicked stands while the PCs focus fire on the monstrosity.\n- Confronting Loris Raknian: With his plot exposed, Raknian either flees into his fortified suite or attacks in desperation using a *Champion's Belt* magic item.\n- Clues & Hook: Securing the Apostolic Scrolls and surviving the Games brings an urgent summons from Allustan—or a courier from Diamond Lake—warning that a black dragon has attacked their home town. Meanwhile, the archmage Manzorian requests an audience.\n- Milestones: Advance to level 9 after winning the semi-finals and infiltrating the Under-Arena; advance to level 10 upon slaying the Ulgurstasta.",
        },
        {
          id: "aow-ch5-s5",
          kind: "handout",
          title: "Handout: Champion's Games Roster & Apostolic Scroll Fragment",
          text: "Posted on the Coenoby Iron Board:\n'CHAMPION'S GAMES — OFFICIAL BRACKET:\n1. Auric's Warband (Defending Favorites)\n2. The Pitch Blade Marauders\n3. The Iron-Bound Company\n4. The Diamond Lake Challengers (Sponsor: Ekaym Smallcask)\nNote: Lethal force permitted in finals. Director Raknian's rulings are absolute.'\n\nExcerpt from the Apostolic Scroll recovered in U5:\n'When the Great Maw breaks the ring of cheering blood, the Apostle rises—and the first seal of the Age of Worms splits wide.'",
        },
        {
          id: "aow-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Free City Arena & Under-Arena Vaults",
          text: [
            "        N       FREE CITY ARENA & UNDER-ARENA           # = Portcullis",
            "        ^                                               = = Stairs",
            "         +---------------------+                        ! = Trap/Ward",
            "         |  A4 Director's Box  |",
            "     +---+----------+----------+---+",
            "     |  A1 Coenoby  |   A3 ARENA   |   (Upper Stadium Level)",
            "     |  Barracks    #   SAND FLOOR #---+[A5 Beast Pens]",
            "     +--------------+------+-------+          |",
            "                           | (Collapse)       = (Secret Breach)",
            "                     +-----+-------+    +-----+-----+",
            "                     | U7 Feeding  |    | U1-U2     |",
            "                     | Pit         #----# Corpse    |",
            "                     |(Ulgurstasta)|    | Chute     |",
            "                     +------+------+    +-----+-----+",
            "                            #                 #",
            "                     +------+------+    +-----+-----+",
            "                     | U5-U6 Bozal #----# U3-U4     |",
            "                     | Zahol Altar |    | Reliquary!|",
            "                     +-------------+    +-----------+",
            "  Legend: A3 Arena Floor | U5 Bozal Zahol | U7 Ulgurstasta Lair",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — A Gathering of Winds (Levels 11-12)
    // =========================================================================
    {
      title: "A Gathering of Winds",
      order: 6,
      levelRange: "11-12",
      location: "Mage's Tomb",
      description:
        "Returning to Diamond Lake after the archmage Manzorian deciphers the Apostolic Scrolls, the heroes find their starting town ravaged by the black dragon Ilthane and Allustan missing. Re-entering the Whispering Cairn through a newly unsealed portal, the party explores the ancient Tomb of the Wind Dukes (Icosiol and Zosiel), battles elemental guardians and Ilthane herself, and recovers a relic vital to opposing Kyuss.",
      sections: [
        {
          id: "aow-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Ashes over Diamond Lake",
          text: "Black smoke smears the gray horizon long before you crest the final ridge above Diamond Lake. The familiar timber roofs of the mining town lie scarred by pools of smoking acid, and the shattered stone spire of Allustan's cottage stands dark and empty. In the distance, a piercing shriek echoes from the Cairn Hills as leathery black wings wheel above the Whispering Cairn.",
        },
        {
          id: "aow-ch6-s2",
          kind: "dm-notes",
          title: "Manzorian's Briefing & Return to Diamond Lake (Areas D1–D3)",
          text: "- D1 (Fortress of Unknown Depths): Before heading home, the party meets the archmage Manzorian (Tenser's circle), who examines the Apostolic Scrolls and warns that Kyuss's return is tied to the ancient Wind Dukes' war against chaos. He asks them to investigate the deeper Wind Duke tomb beneath the Whispering Cairn.\n- D2 (Ravaged Diamond Lake): Ilthane, the adult black dragon from Chapter 3, retaliated against Diamond Lake for the Mistmarsh raid. Townsfolk huddle in the Garrison; surviving miners report that Allustan fled toward the Whispering Cairn with his apprentices to seal something inside.\n- D3 (The Unsealed Black Portal): Deep inside the Whispering Cairn (past Chapter 1's Area W12), a previously impassable elemental barrier has been shattered, revealing a shimmering portal of swirling wind leading into the true Tomb of the Wind Dukes (also called the Mage's Tomb by locals).",
        },
        {
          id: "aow-ch6-s3",
          kind: "dm-notes",
          title: "The Tomb of Icosiol — Wind Duke Trials (Areas T1–T8)",
          text: "This high-level dungeon is a majestic, alien citadel of floating stone slabs, roaring wind-tunnels, and elemental law.\n- T1–T2 (Hall of Screaming Winds): Fierce gale currents push creatures backward (Str save DC 16) while invisible stalkers and air elementals ambush from ceiling vents.\n- T3–T4 (Chamber of the Broken Rod): Bas-reliefs recount the Wind Dukes' battle at Pesh against the Queen of Chaos and the shattering of the Rod of Seven Parts. Solving the directional wind-chime puzzle (Investigation or Arcana DC 16) deactivates the lightning wards guarding the inner bridge.\n- T5–T6 (Allustan's Camp & Trapped Gallery): The party finds Allustan battered and cornered behind a *wall of force*, besieged by undead cultists and a shadow-tainted sentinel. Rescuing him restores their mentor and reveals that Ilthane followed him inside.\n- T7–T8 (Sanctum of Zosiel & Icosiol's Vault): Guarded by a towering elemental construct (Iron/Wind Golem analog) and the spectral echo of Wind Duke Icosiol, who tests the party's resolve before granting them a *Talisman of the Sphere* or Wind Duke blade (*Staff/Blade of Aaqa*).",
        },
        {
          id: "aow-ch6-s4",
          kind: "dm-notes",
          title: "Showdown with Ilthane, Lore Rewards & Milestones",
          text: "Whether on the crumbling bridge outside the tomb or inside the flooded outer basin of the Cairn, Ilthane springs her vengeance ambush.\n- Boss Tactics (Ilthane, Adult Black Dragon): Ilthane fights ruthlessly from acidic pools and upper ledges, using *Acid Breath* (Dex save DC 18) on cramped formations and *Frightful Presence* to scatter melee PCs. She also carries worm-tainted magic granted by Kyuss's priests—if she drops below 30% HP, green worms burst from her scales as a hazardous aura.\n- Clues & Next Arc: In Ilthane's hoard (or etched in Icosiol's final prophecy), the party learns that Kyuss's ancient power base lies in the ruined jungle city of Kuluth-Mar—specifically the Spire of Long Shadows—and that a legendary hero named Balakarde vanished there years ago.\n- Milestones: Advance to level 11 after rescuing Allustan and clearing the outer Wind Duke trials; advance to level 12 upon slaying Ilthane and claiming Icosiol's relic.",
        },
        {
          id: "aow-ch6-s5",
          kind: "handout",
          title: "Handout: Wind Duke Prophecy of the Worm",
          text: "Translated by Allustan from the Vaati glyphs in Area T8:\n'When the Seven Shards sleep and the Worm wakes in the drowned jungle of Kuluth-Mar, seek the Spire where shadows stretch at noon. There the broken prophet waits in chains of green fire, and only the blade of the Wind may sever the Worm's first herald.'",
        },
        {
          id: "aow-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Tomb of the Wind Dukes (Icosiol's Vault)",
          text: [
            "        N       TOMB OF THE WIND DUKES                  # = Seal/Door",
            "        ^                                               ~ = Wind/Chasm",
            "   +---------------+                                    ! = Lightning",
            "   | T8 Icosiol's  |  (Wind Duke Relic Vault)",
            "   | Sarcophagus   |",
            "   +-------#-------+",
            "           |",
            "   +-------+-------+         +---------------+",
            "   | T7 Guardian   |         | T5-T6         |",
            "   | Construct     #~~~~~~~~~# Allustan's    |",
            "   +-------+-------+ (Bridge)| Refuge        |",
            "           |                 +-------+-------+",
            "   +-------+-------+                 #",
            "   | T3-T4 Broken  #-----------------+-------+",
            "   | Rod Puzzle !  |                         |",
            "   +-------+-------+                 +-------+-------+",
            "           #                         | T1-T2 Wind    |",
            "   +-------+-------+                 | Tunnel &      |<==(Whispering",
            "   | Ilthane's     |~~~~~~~~~~~~~~~~~| Stalkers      |    Cairn W12)",
            "   | Acid Basin    |                 +---------------+",
            "   +---------------+  Legend: T4 Puzzle | T6 Allustan | T8 Relic Vault",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — The Spire of Long Shadows (Levels 13-15)
    // =========================================================================
    {
      title: "The Spire of Long Shadows",
      order: 7,
      levelRange: "13-15",
      location: "Spire of Long Shadows",
      description:
        "Teleported to the fever-haunted jungle ruins of Kuluth-Mar—the cursed metropolis where the mortal Kyuss first ascended—the heroes ascend the alien, reality-warping Spire of Long Shadows. Fighting through Worm That Walks spellcasters, Kyuss knights, and the undead Beholder/spellweaver Harbinger, the party frees the shattered spirit of the legendary prophet Balakarde and learns the terrible truth about Dragotha's phylactery.",
      sections: [
        {
          id: "aow-ch7-s1",
          kind: "read-aloud",
          title: "Scene: The Black Obelisk of Kuluth-Mar",
          text: "Suffocating jungle heat rises off vine-choked pyramids of mossy obsidian. At the center of the dead city thrusts a needle-thin spire of slick black stone whose shadow stretches impossibly far across the courtyard—even beneath the high noon sun. Green phosphorescent worms glisten along its carved tiers, and a cold psychic hum vibrates behind your eyes.",
        },
        {
          id: "aow-ch7-s2",
          kind: "dm-notes",
          title: "Ruins of Kuluth-Mar & Lower Spire Tiers (Areas S1–S5)",
          text: "Manzorian teleports the party to the outskirts of Kuluth-Mar to locate the lost explorer Balakarde (Manzorian's former ally) and uncover how Kyuss's ascension works.\n- S1–S2 (Jungle Approach & Sunken Plaza): Patrolled by undead packs (Deathwolves / Kyuss-spawn hounds) and overgrown worm-mounds. Environmental hazard: green spore clouds force Con saves (DC 15) against exhaustion/poison.\n- S3 (The Spire's Base — Alien Geometry): Inside the Spire, gravity and perspective subtly warp (non-Euclidean halls). Run the lower tiers as a vertical gauntlet.\n- S4–S5 (Hall of Broken Echoes & Worm-Priest Cells): Occupied by Kyuss-spawn knights and a Worm That Walks sorcerer who splits into crawling vermin when struck. Scattered carvings show Kyuss gifting his dark spark to an ancient red dragon named Dragotha.",
        },
        {
          id: "aow-ch7-s3",
          kind: "dm-notes",
          title: "Mid-Spire Guardians, Balakarde's Fragment & Traps (Areas S6–S9)",
          text: "- S6 (The Eye of the Spire): A corrupted Beholder-kin (or Eye Tyrant) floats inside a cylindrical vertical shaft, using its anti-magic cone to ground flying PCs and knock them down onto spiked ledges below.\n- S7 (Necrotic Pendulum & Glyph Gallery): High-level *symbols of pain* and necrotic beam traps (Investigation DC 17, Dispel Magic or Thieves' Tools DC 17) defend the upper spiral stair.\n- S8–S9 (Balakarde's Prison): The party encounters a fractured ghostly projection of Balakarde, driven half-mad by centuries of psychic torment. Calming or healing his spirit (Religion, Arcana, or Persuasion DC 16, or *greater restoration*) unlocks vital memories: Balakarde discovered that Dragotha—now an ancient dracolich—is the linchpin of Kyuss's return, and that Dragotha's phylactery was stolen and hidden long ago.",
        },
        {
          id: "aow-ch7-s4",
          kind: "dm-notes",
          title: "The Harbinger of Worms, Boss Tactics & Milestones",
          text: "At the Spire's summit (Area S10) waits the Harbinger of Worms—an ancient spellweaver lich (or undying worm-archmage) who aided Kyuss's original apotheosis.\n- Boss Tactics (Harbinger): Protected by twin pillars of green necrotic fire that heal it for 20 HP per round until shattered (AC 16, 40 HP each). It opens with *circle of death* and *finger of death*, while Spawn of Kyuss guards block melee access. Heavy radiant damage and counterspelling its high-tier necromancy are key.\n- Clues & Next Lead: Defeating the Harbinger stabilizes Balakarde's vision long enough to reveal their next destination: the enigmatic court of Prince Zeech (the tyrant of Redhand/Alhaster—or the iron-fisted coastal court in Mintarn/Alhaster) where a mysterious benefactor named Lashonna holds the key to locating the Library of Last Resort.\n- Milestones: Advance to level 14 after breaching the mid-Spire and speaking with Balakarde; advance to level 15 upon destroying the Harbinger.",
        },
        {
          id: "aow-ch7-s5",
          kind: "handout",
          title: "Handout: Balakarde's Shattered Journal Page",
          text: "Recovered from a corroded bronze scroll-case in Area S8:\n'Kyuss cannot rise alone—his undead general Dragotha must open the gate from the Wormcrawl Fissure. Yet Dragotha is bound by a weakness: his phylactery was lost in ages past. Seek the sage-noble Lashonna at the tyrant's court; she knows the way to the Library of Last Resort where the phylactery's secret sleeps.'",
        },
        {
          id: "aow-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — The Spire of Long Shadows (Vertical Tiers)",
          text: [
            "        N       SPIRE OF LONG SHADOWS (Tiered)          # = Portal/Door",
            "        ^                                               = = Spiral Stair",
            "              +-------------------+                     ! = Glyph Trap",
            "              | S10 Summit Altar  | (Harbinger Boss)",
            "              | [Pillar] [Pillar] |",
            "              +---------=---------+",
            "              | S8-S9 Balakarde's |",
            "              | Spirit Prison     |",
            "              +---------=---------+",
            "       +------+------+--+--+------+------+",
            "       | S7 Glyph    # S6 Eye Shaft      |",
            "       | Gallery !   | (Beholder Lair)   |",
            "       +-------------+--+--+-------------+",
            "                        =",
            "       +-------------+--+--+-------------+",
            "       | S4-S5 Worm  # S3 Alien Entry    |<--[S1-S2 Kuluth-Mar",
            "       | That Walks  | & Warp Hall       |    Jungle Plaza]",
            "       +-------------+-------------------+    (Deathwolves)",
            "  Legend: S6 Beholder | S8-S9 Balakarde | S10 Harbinger & Pillars",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 8 — The Tyrant of Mintarn (Levels 15-16)
    // =========================================================================
    {
      title: "The Tyrant of Mintarn",
      order: 8,
      levelRange: "15-16",
      location: "Mintarn",
      description:
        "Shifting from dungeon delves to razor-edged court intrigue, the heroes attend a lavish, terrifying state banquet hosted by the tyrannical fallen-paladin Prince Zeech (the iron-fisted ruler of Alhaster/Redhand, or his Mintarn court counterpart). Navigating deadly etiquette, jealous nobles, and a masquerade ambush by an Apostle of Kyuss, the party earns an audience with the enigmatic elf patron Lashonna and uncovers a sunken ziggurat beneath the palace.",
      sections: [
        {
          id: "aow-ch8-s1",
          kind: "read-aloud",
          title: "Scene: Banquet of the Iron Tyrant",
          text: "Perfumed brazier smoke drifts beneath gilded arches where armored guards stand motionless beside weeping-willow tapestries. At the head of a marble banquet table sits Prince Zeech in crimson velvet and polished plate, swirling spiced wine while nervous courtiers laugh a beat too loudly at every cruel jest. Across the gallery, a silver-haired noblewoman watches you with cool, calculating eyes.",
        },
        {
          id: "aow-ch8-s2",
          kind: "dm-notes",
          title: "Arriving at Court & Navigating Prince Zeech's Gala (Areas P1–P4)",
          text: "Note for DM: In Age of Worms, this intrigue chapter (*The Prince of Redhand*, titled *The Tyrant of Mintarn* in this template) centers on Prince Zeech's decadent court and Lashonna's manipulation. Use Zeech's iron-fisted coastal/palace court seamlessly.\n- P1 (Outer Promenade & Harbor/City Gate): Public gibbets, obsequious tax collectors, and whispered rumors of the Prince's paranoia set the tone.\n- P2 (The Grand Banquet Hall): Run the feast as a 3-round social encounter! Track 'Zeech's Favor' (starts at 0; +3 earns private privileges, -3 triggers arrest/execution). PCs must survive poisoned-word toasts (Insight DC 16), flatter Zeech's vanity without compromising their morals (Persuasion/Deception DC 16), and catch subtle signals from Lashonna.\n- P3–P4 (Trophy Gallery & Private Parlor): Lashonna (secretly an ancient silver-dragon vampire manipulating both Zeech and the heroes) meets the party privately. She presents herself as a refined ally eager to stop Kyuss—and directs them to investigate the cursed Ziggurat/vaults and then sail to Tilagos Island (the Library of Last Resort).",
        },
        {
          id: "aow-ch8-s3",
          kind: "dm-notes",
          title: "Palace Infiltration, The Masquerade & Hidden Vaults (Areas P5–P8)",
          text: "While attending the gala, the PCs discover that Kyuss's agents have infiltrated Zeech's own household—and that Zeech's obsession with perfection hides a secret basement shrine.\n- P5 (The Masquerade Courtyard): Masked assassins and a high-ranking Apostle of Kyuss strike during the midnight dance, attempting to eliminate the heroes and frame them for regicide.\n- P6–P7 (Zeech's Restricted Wing & Torture Chambers): Slipping past elite hellknight/palace guards (Stealth DC 17) reveals captured dissidents and the Ominous Fabler—a half-mad prophet who warns the party not to trust 'the silver lady who casts no shadow' (a major clue about Lashonna!).\n- P8 (The Sunken Ziggurat / Sub-Palace Vault): Beneath the palace lies an ancient, sealed monolith chamber humming with dormant green energy—foreshadowing the massive Kyuss monolith that will erupt in Chapter 12.",
        },
        {
          id: "aow-ch8-s4",
          kind: "dm-notes",
          title: "Apostle Ambush, Lashonna's Deal & Milestones",
          text: "- Boss Tactics (Apostle of Kyuss & Necromancer Retinue): During the masquerade ambush (or inside P8), the Apostle opens with *harm* and worm-swarm auras while cult necromancers use *counterspell* and *wall of force* to isolate healers. Winning the fight in front of court witnesses cements the party's immunity from Zeech's guards.\n- Playing Lashonna: Never tip her villainy too early! Play her as gracious, genuinely helpful against Dragotha (whom she wants eliminated as a rival), and generous with travel supplies—she provides the sea charts and planar keys needed to reach Tilagos Island in Chapter 9.\n- Milestone: Advance to level 16 upon surviving Zeech's court, defeating the Apostle's ambush, and securing Lashonna's charts to the Library of Last Resort.",
        },
        {
          id: "aow-ch8-s5",
          kind: "handout",
          title: "Handout: Prince Zeech's Invitation & The Fabler's Warning",
          text: "Embossed in gold leaf on black vellum:\n'His Radiance Prince Zeech commands your presence at the Palace Banquet upon the Eve of the Red Moon. Leave crude armor at the gate; wear finery worthy of the court. Offend the Prince's eye, and your heads shall adorn the harbor spikes.'\n\nSlip of paper pressed into a PC's sleeve by the Ominous Fabler:\n'She gives you maps to slay her rival, yet her eyes are cold as winter silver. Ask why the lady of the court never touches sunlight—and why the stones beneath the palace hum with worms.'",
        },
        {
          id: "aow-ch8-map",
          kind: "dm-notes",
          title: "ASCII Map — Prince Zeech's Palace & Sub-Palace Vault",
          text: [
            "        N         PALACE OF THE TYRANT                  # = Guarded Door",
            "        ^                                               = = Secret Stair",
            "   +---------------+---------------+                    ! = Ward/Trap",
            "   | P6-P7 Private | P4 Lashonna's |",
            "   | Wing & Cells  # Parlor        |",
            "   +-------+-------+-------+-------+",
            "           #               #",
            "   +-------+---------------+-------+",
            "   | P2 Grand Banquet Hall         |   (Main Court Level)",
            "   | [Zeech's Dais]   [Long Tables]|",
            "   +-------+---------------+-------+",
            "           #               #",
            "   +-------+-------+ +-----+-------+",
            "   | P5 Masquerade | | P3 Trophy   |===(Down to P8 Sunken",
            "   | Courtyard     | | Gallery !   |    Ziggurat Monolith)",
            "   +-------+-------+ +-------------+",
            "           #",
            "   +-------+-------+  Legend: P2 Social Gala | P4 Lashonna's Charts",
            "   | P1 Palace Gate|  P5 Apostle Ambush | P7 Fabler | P8 Vault",
            "   +---------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 9 — The Library of Last Resort (Levels 16-18)
    // =========================================================================
    {
      title: "The Library of Last Resort",
      order: 9,
      levelRange: "16-18",
      location: "Dragotha's Lair",
      description:
        "Racing a ruthless Vecna strike team led by the arch-cleric Darl Quethos, the heroes sail to mist-shrouded Tilagos Island to unlock the Library of Last Resort—a hidden druidic archive forged fifteen centuries ago by the order that first opposed Kyuss. Surviving island monstrosities, hallucinogenic spore vaults, and Darl Quethos's ambush reveals the location of Dragotha's stolen phylactery in the Rift Canyon.",
      sections: [
        {
          id: "aow-ch9-s1",
          kind: "read-aloud",
          title: "Scene: Shores of Tilagos Island",
          text: "Lightning forks across a bruised purple sky as your hull scrapes black volcanic shingle. Towering cypress trees twist out of mist-choked cliffs, their bark etched with weathered druidic runes that glow faintly pale blue. Further up the beach, the smoldering embers of a rival camp—and the unmistakable jagged bootprints of armored cultists—lead straight into the overgrown interior.",
        },
        {
          id: "aow-ch9-s2",
          kind: "dm-notes",
          title: "Tilagos Island Wilderness & The Three Standing Stones (Areas L1–L4)",
          text: "The Library of Last Resort is sealed inside a pocket demiplane beneath Tilagos Island; to open it, the PCs must attune three ancient druidic shrines across the island before Darl Quethos's Vecna cultists claim them.\n- L1 (Storm-Wracked Beach): Signs of Darl Quethos's landing party (Survival DC 15). Ambient planar storms impose disadvantage on ranged weapon attacks outdoors unless sheltered.\n- L2 (The Petrified Grove): Guarded by monstrous ropers and corrupted shambling mounds. A stone altar asks a riddle of nature's cycle (Nature DC 16) to yield the First Key-Sigil.\n- L3 (Sunken Caldera & Spore Caverns): Choking violet fungal clouds force Con saves (DC 17) or inflict confusion/Wisdom drain. An ancient druidic spirit tests the party's intentions.\n- L4 (The Standing Circle): Activating all three sigils parts the mist and reveals the bronze-ribbed archway into the Library itself.",
        },
        {
          id: "aow-ch9-s3",
          kind: "dm-notes",
          title: "Inside the Library of Last Resort (Areas L5–L9)",
          text: "The Library is a breathtaking cathedral of living stone and crystalline memory-spheres guarded by immortal druidic echoes.\n- L5 (Hall of Carvings): Lifelike stone reliefs dynamically reshape to mirror the PCs' greatest fears and secrets (Wis save DC 17 against psychic dread). Passing without striking the mirrors earns the guardians' respect.\n- L6–L7 (The Whispering Stacks & Anti-Magic Wards): Shifting bookshelves and localized anti-magic fields force martial prowess and clever positioning.\n- L8 (The Memory Font): By submerging a hand in the silver basin (or consulting the Librarian Echo), the heroes witness three crucial visions: (1) Kyuss's pact with Dragotha, (2) the betrayal that hid Dragotha's phylactery inside the giant stronghold of Kongen-Thulnir in the Rift Canyon, and (3) a warning that a 'traitor in silver' still guides Kyuss's hand.",
        },
        {
          id: "aow-ch9-s4",
          kind: "dm-notes",
          title: "Darl Quethos's Ambush, Tactics & Milestones",
          text: "Just as the party extracts the phylactery lore in Area L8–L9, Darl Quethos—a fanatical high priest of Vecna accompanied by a night hag, a Worm That Walks, and elite cultists—springs his trap to steal the archive's secrets.\n- Boss Tactics (Darl Quethos): Darl fights like a chess master: his cultists deploy *silence* and *counterspell* against PC casters while the night hag harries from the Ethereal Plane and Darl unleashes *flame strike*, *harm*, and *blade barrier*. Use the Library's narrow gallery balconies for vertical combat.\n- Treasure & Lore: Defeating Darl yields high-tier clerical gear and Vecna's dossiers confirming that Dragotha's phylactery lies in the Rift Canyon—currently a warzone between storm/stone giants and chromatic dragons.\n- Milestones: Advance to level 17 after unlocking the Library of Last Resort; advance to level 18 upon defeating Darl Quethos and escaping Tilagos Island.",
        },
        {
          id: "aow-ch9-s5",
          kind: "handout",
          title: "Handout: The Druidic Archive's Revelation",
          text: "Spoken in chorus by the crystalline echoes of the Memory Font:\n'Know the chain that binds the Undying Wyrm: Dragotha's soul-vessel was wrested from his hoard and carried to the sky-fortress of Kongen-Thulnir above the Rift Canyon. Break the phylactery—or wield it as leverage against the Dracolich—before the Wormcrawl Fissure opens. Beware the silver serpent who smiles behind the tyrant's throne.'",
        },
        {
          id: "aow-ch9-map",
          kind: "dm-notes",
          title: "ASCII Map — Tilagos Island & Library of Last Resort",
          text: [
            "        N      LIBRARY OF LAST RESORT (Tilagos)         # = Arch/Door",
            "        ^                                               * = Demiplane",
            "   +---------------+---------------+                    ! = Spore/Ward",
            "   | L8-L9 Memory  # L6-L7 Stacks  |",
            "   | Font (Darl    | (Anti-Magic !)|",
            "   |  Ambush)      |               |",
            "   +---------------+-------+-------+",
            "                           #",
            "                   +-------+-------+",
            "                   | L5 Hall of    |",
            "                   | Carvings      |",
            "                   +-------*-------+",
            "                           | (Standing Circle L4)",
            "       +-------------+-----+-----+-------------+",
            "       | L2 Petrified|           | L3 Caldera  |",
            "       | Grove       +-----+-----+ Spore Cave! |",
            "       +-------------+     |     +-------------+",
            "                     +-----+-----+",
            "                     | L1 Beach  |  Legend: L2-L4 Sigil Shrines",
            "                     +-----------+  L5 Carvings | L8 Font & Darl",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 10 — Kings of the Rift (Levels 18-19)
    // =========================================================================
    {
      title: "Kings of the Rift",
      order: 10,
      levelRange: "18-19",
      location: "The Rift",
      description:
        "Traveling to the titanic Rift Canyon to seize Dragotha's phylactery, the heroes walk into an apocalyptic war: an army of chromatic dragons led by the ancient red wyrm Brazzemal is laying siege to Kongen-Thulnir, the cliffside citadel of the storm giant king. Fighting through shattered battlements, dragon-riders, and the giant vaults, the party claims Dragotha's phylactery and opens the road to the Wormcrawl Fissure.",
      sections: [
        {
          id: "aow-ch10-s1",
          kind: "read-aloud",
          title: "Scene: Fire over the Rift Canyon",
          text: "A chasm three miles wide splits the earth beneath bruised storm clouds. Carved directly into the sheer eastern cliff face, the cyclopean towers of Kongen-Thulnir burn with rivers of molten gold and dragonfire. Enormous storm giants hurl boulders from cracked battlements as a flight of red and blue dragons banks through the smoke-choked abyss.",
        },
        {
          id: "aow-ch10-s2",
          kind: "dm-notes",
          title: "The Siege of Rift Canyon & Outer Enclave (Areas R1–R4)",
          text: "This is epic tier-4 warfare: everything is giant-sized (40-foot ceilings, 15-foot steps, massive siege weaponry).\n- R1 (Canyon Rim & Dragon Patrols): Flying or teleporting into the canyon draws patrols of adult red/blue dragons and worm-tainted wyverns. Stealth, *pass without trace*, or aiding a beleaguered giant squad lets the PCs reach the citadel gates.\n- R2–R3 (Shattered Gatehouse & Siege Ramparts): Frost and stone giant defenders clash with cultist siege engineers and an Apostle of Kyuss directing undead shock troops. Saving the giant captain earns temporary safe passage.\n- R4 (Hall of the Storm King): King Kongen-Thulnir's throne room is a ruin of scorched marble. The giant king (or his surviving warlord) can be persuaded (DC 18) to grant access to the inner treasury if the PCs help break the dragon siege—otherwise the party must infiltrate past paranoid giant guards.",
        },
        {
          id: "aow-ch10-s3",
          kind: "dm-notes",
          title: "The Giant Citadel & Vault of the Phylactery (Areas R5–R8)",
          text: "- R5–R6 (Armory of Titans & Sky-Bridge): Exposed stone spans over the mile-deep Rift. High winds and strafing dragons threaten to knock careless heroes into the abyss (Dex save DC 18).\n- R7 (The Chained Vault): Deep beneath the throne hall lies the ancestral vault where the giants locked away Dragotha's phylactery—a pulsing, rune-etched iron-and-ruby reliquary suspended in a warded cage. Disarming the giant-forged arcane locks requires Arcana or Thieves' Tools (DC 19) or the King's sigil.\n- R8 (Brazzemal's Roost / Breach): The ancient red dragon Brazzemal—dispatched to recover or destroy the phylactery before the PCs can claim it—smashes through the vault ceiling as soon as the reliquary is touched.",
        },
        {
          id: "aow-ch10-s4",
          kind: "dm-notes",
          title: "Brazzemal Showdown, Phylactery Choice & Milestones",
          text: "- Boss Tactics (Brazzemal, Ancient Red Dragon): Brazzemal uses the cavernous vault and canyon drop-off to stay airborne, unleashing *Fire Breath* (Dex save DC 24) and *Wing Attack* legendary actions to hurl PCs off ledges. Fire resistance, *heroes' feast*, and grounding effects (*earthbind* / grapple / stun) turn the tide.\n- Strategic Choice — Dragotha's Phylactery: Once secured, the party faces a thrilling high-level choice: (A) Destroy the phylactery immediately (requiring a specialized ritual or artifact-level force), ensuring Dragotha dies permanently in Chapter 11; OR (B) Carry it intact into the Wormcrawl Fissure to blackmail Dragotha and turn the bitter dracolich against Lashonna and Kyuss!\n- Milestone: Advance to level 19 upon claiming Dragotha's phylactery and breaking the siege of Kongen-Thulnir.",
        },
        {
          id: "aow-ch10-s5",
          kind: "handout",
          title: "Handout: Kongen-Thulnir's Vault Charter",
          text: "Etched on a brass tablet bolted to the phylactery cage:\n'Here lies the Soul-Stone of Dragotha the Undying, wrested from the Worm's servitor in blood and thunder. Let no giant break its seal, lest the Red Lich track its scent to our halls. Should the Wormcrawl Fissure open, carry this vessel to the abyss—for only its ruin can end the Dracolich's reign.'",
        },
        {
          id: "aow-ch10-map",
          kind: "dm-notes",
          title: "ASCII Map — Kongen-Thulnir & Rift Canyon Siege",
          text: [
            "        N       KONGEN-THULNIR (Cliff Citadel)          # = Giant Gate",
            "        ^                                               = = Broad Stair",
            "  ~~~~~~~~~~~  (Mile-Deep Rift Canyon Drop)  ~~~~~~~~~  ~ = Abyss",
            "       |                                          |",
            "   +---+-----------+    +-----------------+   +---+-----------+",
            "   | R1 Rim Watch  |====| R5-R6 Sky-Bridge|===| R2-R3 Gate &  |",
            "   | (Dragon Air)  |    | (Strafing Zone) |   | Siege Rampart |",
            "   +---------------+    +--------+--------+   +-------+-------+",
            "                                 #                    #",
            "                        +--------+--------------------+-------+",
            "                        | R4 Throne Hall of Kongen-Thulnir    |",
            "                        +------------------+------------------+",
            "                                           = (Vault Descent)",
            "                        +------------------+------------------+",
            "                        | R7 Chained Vault # R8 Brazzemal     |",
            "                        | (Phylactery!)    | Ceiling Breach   |",
            "                        +------------------+------------------+",
            "  Legend: R2-R3 Siege | R4 Giant King | R7 Phylactery | R8 Red Dragon",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 11 — Into the Wormcrawl Fissure (Levels 19-20)
    // =========================================================================
    {
      title: "Into the Wormcrawl Fissure",
      order: 11,
      levelRange: "19-20",
      location: "Wormcrawl Fissure",
      description:
        "Descending into the abyssal Wormcrawl Fissure—the blighted rift where Kyuss's ancient monolith and Dragotha's necropolis fester—the heroes battle purple worms, undead liches, and worm-mutated horrors. Restoring the final fragment of Balakarde's spirit inside the Tabernacle of Worms, the party confronts the ancient dracolich Dragotha himself, either slaying him forever or leveraging his phylactery to fracture Kyuss's alliance before the final awakening.",
      sections: [
        {
          id: "aow-ch11-s1",
          kind: "read-aloud",
          title: "Scene: Descent into the Living Abyss",
          text: "A jagged wound ten miles long yawns across the blasted badlands, exhaling warm, sickly-sweet steam that smells of grave soil and ozone. Miles below, emerald light pulses along cyclopean bone bridges spanning rivers of writhing green worms. Somewhere in those echoing depths, the ragged roar of an undead dragon shakes loose a shower of blackened stone.",
        },
        {
          id: "aow-ch11-s2",
          kind: "dm-notes",
          title: "The Upper Fissure & Chittering Gate (Areas F1–F4)",
          text: "Environmental Hazard — Ambient Necrosis: The Fissure radiates Kyuss's divine blight; healing magic requires a quick check or reduced efficiency inside unhallowed zones unless shielded by *hallow* or radiant relics.\n- F1–F2 (The Descent Ledges & Purple Worm Tunnels): Gigantic Kyuss-tainted purple worms burst from the canyon walls, swallowing careless travelers and spraying necrotic bile.\n- F3 (The Chittering Gate): A fortified bone-and-obsidian bastion manned by Spawn of Kyuss elites, Kyuss chimeras, and high-level *glyphs of warding* (Investigation DC 19).\n- F4 (Necropolis of the Worm-Priests): A ruined subterranean town of silent obelisks where the lich archivist N'Vesh-N'Kar guards vaults of legendary spellbooks and relics harvested over centuries.",
        },
        {
          id: "aow-ch11-s3",
          kind: "dm-notes",
          title: "The Tabernacle of Worms & Balakarde's Restoration (Areas F5–F7)",
          text: "- F5 (Bridge of Screaming Marrow): A narrow calcified span over a boiling pit of emerald worms; undead flyers and necromancers attempt to shove or *telekinesis* PCs into the trench.\n- F6 (The Tabernacle of Worms): A grotesque cathedral where Kyuss's Apostles channel energy toward Alhaster's hidden monolith. Here, the last trapped shard of Balakarde's spirit is bound inside an obsidian cage.\n- F7 (Restoring Balakarde): Breaking the cage and uniting Balakarde's spirit grants the party a potent blessing (*Heroic Resistance* / advantage vs. Kyuss's worm-auras) and reveals Lashonna's full betrayal: Lashonna is a silver-dragon vampire who orchestrated Dragotha's downfall so *she* could rule beside Kyuss in Alhaster!",
        },
        {
          id: "aow-ch11-s4",
          kind: "dm-notes",
          title: "Dragotha's Lair — Combat or Parley & Milestones",
          text: "At the heart of the Fissure (Area F8) rests the cavernous ossuary of Dragotha, the Undying King—an ancient red/blue dracolich draped in green worm-fire.\n- Option A — Parley with the Phylactery: If the party still holds Dragotha's phylactery intact and reveals Lashonna's betrayal (Persuasion or Intimidation DC 19), Dragotha's fury briefly eclipses his loyalty to Kyuss! He may stand down—or even vow to tear Lashonna apart in Alhaster—buying the heroes crucial breathing room.\n- Option B — Epic Boss Fight (Dragotha): If the phylactery was destroyed or talks fail, Dragotha unleashes necrotic breath, *Frightful Presence*, high-tier spells, and Spawn of Kyuss minions from atop bone spires. Shattering his hoard's soul-anchors stops his lair-action healing.\n- Climax Transition: As Dragotha falls (or departs), the entire Fissure violently quakes—Kyuss's monolith has erupted in Alhaster, tearing open the sky!\n- Milestone: Advance to level 20 upon resolving Dragotha's Lair and teleporting to Alhaster.",
        },
        {
          id: "aow-ch11-s5",
          kind: "handout",
          title: "Handout: Balakarde's Final Blessing",
          text: "Spoken as Balakarde's restored spirit dissolves into silver light:\n'You have done what I could not—the Fissure is broken, and Dragotha's shadow no longer shields the Worm. Take my light to Alhaster. Lashonna's spire rises even now; strike down the vampire dragon, shatter the monolith's anchors, and cast Kyuss back into the dark before the Age of Worms consumes Oerth!'",
        },
        {
          id: "aow-ch11-map",
          kind: "dm-notes",
          title: "ASCII Map — The Wormcrawl Fissure & Dragotha's Lair",
          text: [
            "        N       THE WORMCRAWL FISSURE                   # = Bone Gate",
            "        ^                                               = = Bridge",
            "   +-----------------------+                            ~ = Worm Pit",
            "   | F8 Dragotha's Lair    | (Ancient Dracolich)        ! = Glyph Trap",
            "   | [Bone Spire]  [Hoard] |",
            "   +-----------#-----------+",
            "               |",
            "   +-----------+-----------+      +---------------+",
            "   | F6-F7 Tabernacle of   |      | F4 Lich Vault |",
            "   | Worms (Balakarde)     #======# N'Vesh-N'Kar  |",
            "   +-----------+-----------+      +-------+-------+",
            "               = (F5 Marrow Bridge ~~~)   #",
            "   +-----------+-----------+--------------+-------+",
            "   | F3 Chittering Gate !  # F1-F2 Worm Tunnels   |<==(Surface",
            "   | (Kyuss Chimeras)      | (Purple Worms)       |    Descent)",
            "   +-----------------------+----------------------+",
            "  Legend: F4 Lich | F5 Bridge | F6-F7 Balakarde | F8 Dragotha Boss",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 12 — Dawn of a New Age (Levels 20+)
    // =========================================================================
    {
      title: "Dawn of a New Age",
      order: 12,
      levelRange: "20+",
      location: "Alhaster",
      description:
        "The apocalyptic finale of the Age of Worms. As a colossal emerald monolith erupts from beneath Alhaster and rains green worms across the sky, the level-20 heroes race through a dying city to confront the treacherous silver-dragon vampire Lashonna, break the Ebon Triad's final Apostles, and ascend the Spire of Ascension to slay the emerging Worm-God Kyuss before his apotheosis consumes the world.",
      sections: [
        {
          id: "aow-ch12-s1",
          kind: "read-aloud",
          title: "Scene: The Sky Turns Emerald",
          text: "Alhaster burns beneath a boiling green eclipse. From the shattered heart of Prince Zeech's palace rises a mile-high monolith of writhing obsidian, pulsing like a diseased heart as torrents of emerald worms rain onto the screaming streets. High above the spire's jagged crown, a titanic silhouette of tangled worms and rotting divinity begins to pull itself free of the heavens.",
        },
        {
          id: "aow-ch12-s2",
          kind: "dm-notes",
          title: "Apocalypse in Alhaster & The Spire Approaches (Areas K1–K3)",
          text: "Give the players a grand sense of payoff—allies they saved across 20 levels (Allustan, Manzorian, Auric's Warband, Hishka's scouts, or even a vengeful Dragotha) hold off the outer undead hordes so the PCs can spearhead the assault on the Monolith!\n- K1 (Shattered Plaza & Prince Zeech's Fate): Alhaster's streets swarm with Spawn of Kyuss and worm-torn citizens. A broken, terrified Prince Zeech can be found amidst the rubble of his palace, cursing Lashonna's treachery.\n- K2 (Outer Ritual Ring — The Last Apostles): Two surviving Apostles of Kyuss and a Worm That Walks maintain three glowing soul-pylons feeding the Monolith. Destroying the pylons (AC 18, 80 HP each) strips away Kyuss's outer divine barrier.\n- K3 (The Rising Causeway): A floating staircase of jagged basalt spirals up the Monolith's exterior into the storm clouds.",
        },
        {
          id: "aow-ch12-s3",
          kind: "dm-notes",
          title: "Lashonna's Betrayal & The Arena of Ascension (Areas K4–K5)",
          text: "- K4 (The Silver Spire — Lashonna's Ambush): Halfway up the Monolith, Lashonna drops her elven guise and reveals her true, terrifying form: an ancient silver-dragon vampire archmage. She fights with cold breath, necrotic vampiric drain, and high-tier counterspells—unless Dragotha was turned against her in Chapter 11, in which case the two undead dragons clash in midair, letting the PCs finish the wounded victor!\n- K5 (The Crown of the Monolith — Arena of Ascension): A 120-foot-wide circular platform ringed by four planar rifts and pools of writhing green worms. Here, Kyuss—the Worm That Walks Divine—manifests in physical avatar form.",
        },
        {
          id: "aow-ch12-s4",
          kind: "dm-notes",
          title: "Final Boss: Kyuss, The Worm-God & Epilogue",
          text: "- Boss Tactics (Kyuss Avatar — CR 22+): Run Kyuss as a multi-phase mythic finale!\n  * Phase 1 (Divine Emergence): Kyuss commands devastating necrotic gazes, *worm-tide* area blasts (Con save DC 22), and legendary actions that summon Spawn of Kyuss from the four planar rifts. Closing the rifts (Arcana/Religion DC 20 or Wind Duke relic strike) cuts off his regeneration and weakens his divine armor.\n  * Phase 2 (The Unmaking): Below half HP, Kyuss's form splits into a towering cyclone of divine worms, attempting to drag the entire platform into the Negative Energy Plane. Unleash the full power of Balakarde's blessing, Icosiol's Wind Duke relic, and every 9th-level spell the party saved.\n- Victory & Epilogue: Shattering Kyuss's avatar implodes the Monolith in blinding silver-gold light, incinerating the worm-plague across Oerth. Reward the heroes with legendary epilogues: Diamond Lake rebuilt, the Free City saved, and their names carved alongside the Wind Dukes of Aaqa as the saviors who ended the Age of Worms.",
        },
        {
          id: "aow-ch12-s5",
          kind: "handout",
          title: "Handout: Inscription on the Kyuss Monolith",
          text: "Blazing in three-foot-tall emerald runes around the Arena of Ascension:\n'FOUR GATES FEED THE WORM: FLESH, FEAR, FAITH, AND FATE. SEVER THE FOUR RIFTS WITH WIND AND LIGHT, LEST THE UNDYING GOD STEP FREE OF STONE AND CROWN THE WORLD IN ETERNAL ROT.'",
        },
        {
          id: "aow-ch12-map",
          kind: "dm-notes",
          title: "ASCII Map — Alhaster Monolith & Arena of Ascension",
          text: [
            "        N       ALHASTER MONOLITH (Final Arena)         * = Planar Rift",
            "        ^                                               = = Causeway",
            "              +-------*-------+                         ~ = Worm Pool",
            "           +--|  (North Rift) |--+",
            "          /   |   ~~~   ~~~   |   \\   (K5 Arena of Ascension)",
            "         *    |   [ KYUSS ]   |    *  (West & East Rifts)",
            "          \\   |   ~~~   ~~~   |   /",
            "           +--|  (South Rift) |--+",
            "              +-------=-------+       (Spire Ascent)",
            "                      =",
            "              +-------+-------+       +---------------+",
            "              | K4 Lashonna's |       | K1 Alhaster   |",
            "              | Spire Ledge   |       | Ruins & Zeech |",
            "              +-------=-------+       +-------+-------+",
            "                      = (K3 Causeway)         |",
            "              +-------+-----------------------+-------+",
            "              | K2 Outer Ritual Ring (3 Soul-Pylons)  |",
            "              +---------------------------------------+",
            "  Legend: K2 Apostles/Pylons | K4 Lashonna | K5 Kyuss & 4 Rifts",
          ].join("\n"),
        },
      ],
    },
  ];
}
