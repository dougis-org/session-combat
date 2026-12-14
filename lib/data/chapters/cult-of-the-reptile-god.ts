import type { TemplateChapter } from "../../types";

/**
 * Full 3-chapter DM guide structure for Against the Cult of the Reptile God (N1).
 * Preserves exact canonical order (1-3), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function n1Chapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Orlane Village Investigation (Levels 1-2)
    // =========================================================================
    {
      title: "Orlane Village Investigation",
      order: 1,
      levelRange: "1-2",
      location: "Orlane",
      description:
        "Adventurers arrive in the once-prosperous farming village of Orlane, now gripped by eerie silence, shuttered windows, and unexplained disappearances. Navigating between the treacherous Golden Grain Inn and the safe Slumbering Serpent, the party must untangle which villagers have been mentally enthralled, expose the corrupted Temple of Merikka, and earn the trust of the eccentric hermit Ramne to trace the cult into the Rushmoors.",
      sections: [
        {
          id: "n1-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Arrival in Quiet Orlane",
          text: "Evening mist settles over Orlane's golden wheat fields as you cross the timber bridge into the village. Shutters stand latched well before nightfall, and the few farmers still in the lanes avert their eyes, hurrying indoors without a word of welcome. Ahead, two tavern lanterns glow through the haze—one beneath a carved sheaf of grain, the other beneath a coiled green serpent—while a windowless block of gray granite looms silently beside the village green.",
        },
        {
          id: "n1-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Investigation Pacing & Charmed Villager Tracker",
          text: "Starting Level: 1. Play Orlane as a slow-burn rural thriller. Roughly half the townsfolk have been abducted to the swamp and mentally enthralled by the spirit naga Explicita Defilus; the rest are frightened, suspicious, and unsure whom they can trust.\n\nDetecting the Charm:\n- Behavioral Tells: Charmed locals speak in flat, rehearsed phrases when asked about missing neighbors, deflect criticism of the Temple of Merikka, and grow subtly hostile if outsiders linger after dusk (Insight DC 13–14 notices the glassy evasiveness).\n- Magical Clues: *Detect Magic* reveals a faint lingering aura of enchantment on charmed citizens; *Protection from Evil and Good* or *Dispel Magic* temporarily breaks their compliance.\n\nQuick Roster — Charmed / Cult vs. Uncharmed / Allies:\n- CULT / CHARMED: Bertram Beswill (Golden Grain innkeeper), Snigrot Dogroot (Golden Grain cook/poisoner), Constable Grover Ruskadal (corrupt watchman), High Priestess Misha Devi & Abramo (Temple of Merikka), Derek Desleigh (cult enforcer at the inn), plus several farmhands.\n- UNCHARMED / POTENTIAL ALLIES: Ollwin Cralloon (Slumbering Serpent innkeeper), Mayor Zakarias Ormond (anxious village leader), Alan Clayborn (retired ranger living south of the green), Ramne & Whiskers (hermit wizard on the east woodline), Dorian & Llywillan (visiting elven scouts).\n\nMilestone: Advance the party to level 2 once they survive an ambush in Orlane, uncover hard proof at the Temple or Golden Grain, and obtain directions toward the Rushmoors.",
        },
        {
          id: "n1-ch1-s3",
          kind: "dm-notes",
          title: "The Two Inns — Golden Grain Ambush vs. Slumbering Serpent Haven",
          text: "Where the party chooses to lodge sets the tempo of Chapter 1:\n- The Golden Grain Inn (Cult Trap): A bright, two-story timber inn trimmed with wheat carvings. Innkeeper Bertram Beswill greets newcomers with overly warm hospitality and offers complimentary spiced wine. His cook, Snigrot Dogroot, laces the evening vintage with a paralytic draught (Perception or Medicine DC 14 spots bitter dregs; Con save DC 13 or Poisoned for 1 hour and Unconscious if failed by 5+). If the party sleeps upstairs, Derek Desleigh, Snigrot, and 3–4 charmed thugs unlock the doors at midnight to subdue and bind them in the cellar for swamp transport. Searching Bertram's back ledger (Investigation DC 13) lists recent 'shipments' matching the dates of missing villagers.\n- Inn of the Slumbering Serpent (Safe Haven): Run by the gruff, iron-nerved Ollwin Cralloon, whose ironic tavern sign makes paranoid outsiders wary—yet he is completely uncharmed. Ollwin keeps heavy oak bars on his doors after dark. Buying a meal and passing Persuasion DC 12 (or showing distrust of the Golden Grain) convinces him to whisper which families vanished, warn against the constable, and point the party toward Alan Clayborn or the recluse Ramne.",
        },
        {
          id: "n1-ch1-s4",
          kind: "dm-notes",
          title: "Village Authority — Constable Grover & Mayor Zakarias Ormond",
          text: "Orlane's two officials represent the split fracturing the village:\n- Constable Grover Ruskadal (Compromised): Patrols the green with two nervous deputies. Already enthralled, Grover politely asks adventurers their business, advises them to stay at the Golden Grain, and quietly reports suspicious heroes to Misha Devi. If the party breaks into a building or causes a public brawl, Grover arrives quickly to clap them in the village lockup—from which cultists quietly extract prisoners before dawn.\n- Mayor Zakarias Ormond (Uncharmed & Cornered): Governs from a modest timber manor north of the green. Zakarias has avoided abduction only by keeping loyal farmhands around his home, yet he has no proof of who is behind the vanishings. Play him as exhausted and desperate. Presenting physical evidence—drugged wine, Bertram's ledger, or cult notes from the Temple—or succeeding on Persuasion DC 14 wins his full backing. He offers 100 gp for rescuing the missing citizens, supplies horses or rations for the wilderness trek, and rallies uncharmed villagers to watch the town while the party hunts the cult.",
        },
        {
          id: "n1-ch1-s5",
          kind: "dm-notes",
          title: "The Temple of Merikka — Misha Devi, Abramo & Hidden Cellar",
          text: "This windowless, solid-granite sanctuary once honored Merikka, goddess of harvests, before Explicita Defilus ensnared its clergy.\n- Upper Sanctuary: High Priestess Misha Devi receives visitors with serene smiles beside dusty grain altars, claiming the missing locals 'traveled south for seasonal work' (Insight DC 14 catches her rehearsed tone; Religion DC 13 notes the harvest bowls are dry and neglected). Her fanatical junior cleric, Abramo, lingers nervously near the vestry door and snaps if anyone pokes behind the curtains.\n- Secret Descent: Behind the vestry vestments, a stone catch (Investigation DC 14) swings open a narrow stair descending into a damp holding cellar.\n- Underground Shrine & Cells: Beneath the temple sit three iron-barred holding pens (often containing 1–2 recently abducted villagers awaiting night transport) and a crude serpentine idol smeared with swamp mud. Confronting Misha and Abramo triggers a fierce fight—Misha uses *Command*, *Hold Person*, and *Sacred Flame* while Abramo blocks the stair with mace and shield. Loot & Clues: Mud-caked marsh boots, a carved jade serpent token, and a damp timetable noting flat-bottomed supply barges leaving the western river bend at dusk.",
        },
        {
          id: "n1-ch1-s6",
          kind: "dm-notes",
          title: "Ramne the Hermit & Whiskers — Gaining a Crucial Ally",
          text: "In a cluttered, ivy-choked cottage on Orlane's eastern timberline lives Ramne, an aging, eccentric enchanter who escaped the cult's notice by avoiding town gatherings.\n- First Contact: His intelligent weasel familiar, Whiskers, often spies on newcomers from fence posts or tavern rafters (Perception DC 15 to notice the unusually attentive weasel). If the party acts heroically or investigates the inns, Whiskers leads them to Ramne's door—or Ramne steps out when they knock.\n- Winning His Trust: Ramne initially grumbles about meddling youths, but Persuasion DC 12 or sharing any cult clue causes him to bolt the shutters and speak plainly. He has scried enough to know the true mastermind is an ancient, spellcasting reptile lurking deep in the Rushmoors—not merely rogue priests.\n- Support & Supplies: Ramne gifts the party a scroll of *Protection from Evil and Good*, two vials of antitoxin, and hand-drawn landmarks into the Dim Forest and Rushmoors. Crucially, if the party respects his counsel, he promises to follow at a discreet distance (or travel with them) to counter the Reptile God's deadliest magic during the Chapter 3 finale.",
        },
        {
          id: "n1-ch1-s7",
          kind: "handout",
          title: "Handout: Orlane Village Rumor & Suspect Checklist",
          text: "WHISPERS HEARD AROUND ORLANE (Track Clues & Suspects):\n[ ] 'Two nights ago, miller's boy vanished from his barn—not a drop of blood, just muddy bootprints heading west.'\n[ ] 'Stay at the Golden Grain if you want free wine, stay at the Slumbering Serpent if you want to wake up in your own bed.'\n[ ] 'Nobody sees smoke from the Temple of Merikka's hearth anymore, yet hooded carts roll up to its back lane after midnight.'\n[ ] 'Constable Grover used to drink with Alan Clayborn every Friday; now Grover won't even look the old ranger in the eye.'\n[ ] 'Mayor Ormond barred his shutters and hired three extra watchdogs—he knows something's rotten here.'\n[ ] 'Old Ramne on the east edge of the woods talks to his weasel, sure, but he's the only one who hasn't changed.'\n\nSUSPECT LOG: [ ] Bertram Beswill  [ ] Snigrot  [ ] Ollwin Cralloon  [ ] Constable Grover  [ ] Misha Devi  [ ] Abramo  [ ] Mayor Ormond",
        },
        {
          id: "n1-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Village of Orlane",
          text: [
            "        N             VILLAGE OF ORLANE               # = Door/Gate",
            "        ^           (To Dim Forest & NW)              ~ = Stream",
            "   [West Trail]              ||                       = = Bridge",
            "        \\                    ||  +--------------+     T = Trees",
            "         \\   +------------+  ||  | Mayor Ormond |  T  T  T  T",
            "  ~~~~~~~~===| Constable  |  ||  |    Manor     |  T  +--------+ T",
            "  ~Stream ~  |  Lockup    #==++==#--------------+  T  | Ramne's| T",
            "  ~~~~~~~~~  +------------+  ||                    T  #Cottage | T",
            "      ~                      ||  +--------------+  T  +--------+ T",
            "      ~  +---------------+   ||  |  Temple of   |  T  (East Woods)",
            "      ~  | Golden Grain  #===++==#   Merikka    |",
            "      ~  | Inn (Cult!)   |   ||  | (Granite)    |",
            "      ~  +---------------+   ||  +--------------+",
            "      ~                      ||",
            "      ~     [Village Green]  ||  +---------------+",
            "      ~                      ||  | Slumbering    |",
            "      ~  +---------------+   ++==# Serpent Inn   |",
            "      ~  | Alan Clayborn #===||  | (Safe Haven)  |",
            "      ~  | (Ranger Cabin)|   ||  +---------------+",
            "      ~  +---------------+   ||",
            "                         [South Road]",
            "Legend: Golden Grain = Cult Trap | Slumbering Serpent = Safe Haven",
            " Temple of Merikka = Secret Cellar | Ramne's Cottage = Ally Wizard",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Trail to the Lair (Levels 2-3)
    // =========================================================================
    {
      title: "Trail to the Lair",
      order: 2,
      levelRange: "2-3",
      location: "Wilderness",
      description:
        "Following Ramne's landmarks or stolen cult timetables, the party leaves Orlane behind to cross the brooding Dim Forest and plunge into the flooded Rushmoors. Along the two-to-three-day trek, heroes brave troglodyte pickets, blood-draining stirges, lurking marsh crocodiles, and treacherous sinkholes—culminating in an opportunity to ambush a cult supply barge, free bound captives, and uncover the sunken mud-mound concealing the Reptile God's Lair.",
      sections: [
        {
          id: "n1-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Into the Dim Forest & Rushmoors",
          text: "The sunny fields of Orlane vanish behind a wall of ancient oaks draped in curtains of gray moss. Beneath the Dim Forest's tangled canopy, noon feels like twilight. By the second day, solid ground yields to black peat and knee-deep channels of stagnant water. Sulfur-scented fog clings to twisted cypress roots while unseen creatures slip silently beneath the reeds.",
        },
        {
          id: "n1-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Navigation & Marsh Attrition",
          text: "Recommended Level: 2 (advancing to 3 upon reaching the mud-mound). The wilderness leg is designed to build isolation and tax resources without feeling arbitrary.\n\nTravel & Navigation:\n- Route: Travelers head northwest from Orlane through the fringes of the Dim Forest to skirt impassable bogs, then turn south-southwest into the Rushmoors along half-submerged game trails (2–3 days total).\n- Checks: Call for one group Survival check per half-day: DC 13 in the Dim Forest, DC 15 in the Rushmoors. Grant advantage if the party follows Ramne's written landmarks, has Alan Clayborn's map notes, or freed a villager who remembers the barge channel. Failed checks add 4 hours of slogging and trigger a marsh hazard or wandering encounter.\n- Logistics: Horses and carts cannot enter the deep Rushmoors; the party must picket mounts at a dry forest clearing (or leave them with a trusted hireling). Damp wood makes campfires smoky—unshielded flames risk drawing troglodyte scouts at night.\n\nMilestone: Grant level 3 once the party reaches and secures the perimeter of the Sunken Mud-Mound.",
        },
        {
          id: "n1-ch2-s3",
          kind: "dm-notes",
          title: "Dim Forest Fringes — Troglodyte Scouts & Canopy Hazards",
          text: "The brooding woodland border serves as the cult's outer screening zone:\n- Serpent-Blazed Trail: Alert trackers (Investigation or Nature DC 12) spot fresh bootprints mixed with three-toed clawed tracks and subtle coiled-snake marks notched into oak bark to guide cult couriers.\n- Troglodyte Patrol: A scouting pack of 3–4 troglodytes lurks behind mossy deadfalls along a narrow ridge. They open with a volley of javelins from half-cover before closing in, forcing melee combatants to contend with their nauseating stench (Con save DC 12 or Poisoned until start of next turn).\n- Stirge Hollow: A rotting oak beside a mossy creek shelters a cluster of 4–6 stirges (Perception DC 13 hears papery wings before they swoop). They target unarmored casters or camp sentries at dusk.\n- Abandoned Hunter's Blind: A weathered tree-platform overlooking the swamp edge offers a safe dry watchpoint and yields a discarded cult pouch containing 15 sp, dried rations, and a crude sketch of the river barge landing.",
        },
        {
          id: "n1-ch2-s4",
          kind: "dm-notes",
          title: "Deep Rushmoors — Sinkholes, Crocodiles & Swamp Perils",
          text: "Once the trees thin into flooded cypress flats, the terrain itself becomes an adversary:\n- Peat Sinkholes: Patches of bright green moss mask bottomless mud pockets (Survival or Perception DC 14 to spot). A creature stepping in sinks to the waist (Restrained; Str DC 13 to pull free, or allies can toss a rope for advantage).\n- Crocodile Channel: A 30-foot-wide blackwater slough must be forded or crossed via a slick fallen cypress (Acrobatics DC 12). Two crocodiles (or one giant crocodile for tougher parties) drift disguised as dead logs (Stealth vs. Passive Perception) and lunge at trailing characters to grapple and drag them under.\n- Swamp Verms & Gas: Disturbing stagnant reed beds risks biting insect swarms or pockets of flammable marsh gas (Nature DC 13 recognizes the rotten-egg smell; open torches ignite a 10-foot flash for 2d6 fire damage, Dex save DC 12 for half).",
        },
        {
          id: "n1-ch2-s5",
          kind: "dm-notes",
          title: "Cult Supply Barges & Captive Rescue",
          text: "Near a sluggish river bend where the Dim Forest meets the Rushmoors, the cult operates flat-bottomed pole-barges hauling grain sacks and bound Orlane villagers toward the lair.\n- The Scene: At dusk or early morning, a barge glides through the fog manned by 2 armed cult scouts and 2 glassy-eyed charmed rowers, with 2–3 gagged captives lashed beneath burlap tarps.\n- Tactical Options: Parties hiding in the cypress reeds (Stealth DC 13) can snipe the scouts, capsize the barge in waist-deep water, or hail it using a jade serpent token seized from the Temple of Merikka (Deception DC 13) to draw close before striking.\n- Payoff: Freeing the captives deals a morale blow to the cult and yields vital intelligence—one prisoner heard the scouts joking about 'bone-chimes past the mud-door' and can point directly toward the weeping willow mound a mile further south. Charmed rowers refuse to fight once their handlers fall and can be escorted back to dry ground or left bound until the naga dies.",
        },
        {
          id: "n1-ch2-s6",
          kind: "dm-notes",
          title: "The Sunken Mud-Mound — Locating the Lair Entrance",
          text: "Deep in the mire rises a broad, half-drowned earthen barrow crowned with dead weeping willows and slick mud-slides—the camouflaged entrance to the Reptile God's Lair.\n- Spotting the Entry: Heavy woven reed mats smeared with peat conceal a timber-shored tunnel mouth on the mound's southern flank (Perception or Investigation DC 14 without a guide; automatic if following barge tracks).\n- Perimeter Pickets: Two troglodytes crouch in a muddy blind 40 feet from the entrance; if they spot intruders without being silenced, one blows a hollowed horn to alert Level 1's upper guardroom.\n- Alternate Ingress: Circling the northern slope (Investigation DC 15) uncovers a narrow mud-choked drainage vent dropping 15 feet into the upper refuse cavern (Athletics DC 14 to descend quietly). Scouting and clearing the mound's exterior grants a brief breather—and level 3—before plunging underground.",
        },
        {
          id: "n1-ch2-s7",
          kind: "handout",
          title: "Handout: Ramne's Swamp Directions & Charm Warning",
          text: "RAMNE'S FIELD NOTES (Scrawled on Oilskin Parchment):\n1. Take the northwest timber track out of Orlane until the oaks blot out the sun. Keep the mossy ridge on your right.\n2. At the three-forked dead cypress, turn due south into the Rushmoors. Leave horses on high ground—the peat will swallow them.\n3. Watch for flat barges along the blackwater bend; the cult ferries poor souls by pole-boat at twilight.\n4. Seek a broad mud-mound crowned with drowned willows. The mouth hides behind reed mats.\n\nHEED THIS WARNING: The Reptile God is no mere beast—she is an ancient serpent-mage whose very voice bends mortal wills. Do not cluster in straight lines before her, shield your minds with prayer or wards, and strike swiftly before she slips beneath her dark pool.",
        },
        {
          id: "n1-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Dim Forest & Rushmoors Trail",
          text: [
            "        N          DIM FOREST & RUSHMOORS TRAIL       ~ = Deep Marsh",
            "        ^                                             T = Dim Forest",
            "  T  T  T  T  T  T  T  T  T  T  T  T  T  T  T  T  T   * = Landmark",
            "  T [3-Forked*]=======+====[Troglodyte Ridge]===+  T  = = Dry Trail",
            "  T  Cypress  |  T    |  T     (Javelin Ambush) |  T",
            "  T           |  T    v                         |  T  [From Orlane]",
            "  T  [Hunter  |  T  (Stirge)                    +============",
            "  T   Blind]  |  T  (Hollow)                       T",
            "  ~~~~~~+-----+~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~      T",
            "  ~     |    ~    RUSHMOORS MARSH           ~",
            "  ~  +--+---------+     ~~~~~~~~~           ~",
            "  ~  | Cult Barge |~~~~~| Croc  |~~~~~~~~~~~+~~~",
            "  ~  |  Landing   |     |Channel|  [Sinkholes] ~",
            "  ~  +-----+------+     ~~~~~~~~~              ~",
            "  ~        |  (Pole-Boat Channel)              ~",
            "  ~        v                                   ~",
            "  ~   +----------+   [Drainage Vent (N)]       ~",
            "  ~   |  SUNKEN  |   /                         ~",
            "  ~   | MUD-MOUND#--+  (Reed-Mat Tunnel Mouth) ~",
            "  ~   +----------+                             ~",
            "  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "Legend: 3-Forked Cypress = Ramne's Turnoff | Barge Landing = Rescue",
            " Croc Channel = Log Ford | Sunken Mud-Mound = Ch 3 Lair Entrance",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Lair of the Reptile God (Level 3)
    // =========================================================================
    {
      title: "Lair of the Reptile God",
      order: 3,
      levelRange: "3",
      location: "Dungeon Lair",
      description:
        "Beneath the weeping mud-mound lies a two-tiered subterranean stronghold. On the upper level, parties must outsmart bone-chime alarms, troglodyte warrens, shriekers, a treacherous harpy, and the fanatic lieutenant Garath. Descending into the flooded lower caverns brings the heroes past iron-barred prisoner pens and scaly guardians to the Sacred Pool—where Explicita Defilus, the Spirit Naga behind Orlane's torment, awaits the final battle.",
      sections: [
        {
          id: "n1-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Beneath the Weeping Mound",
          text: "Pushing aside the mire-caked reed mats reveals a timber-braced tunnel sloping down into chilly limestone darkness. The air reeks of wet musk, rotting reeds, and tallow smoke. Ahead, faint mineral drips echo off slick walls, interrupted by the dry clatter of small bones strung across a distant arch and a low, rhythmic hiss rising from flooded caverns far below.",
        },
        {
          id: "n1-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Dungeon Ecology & Alert Mechanics",
          text: "Recommended Level: 3. The lair splits cleanly into two contrasting environments:\n- Level 1 (Upper Warrens, U1–U9): Damp, hewn-stone corridors and earth-walled rooms garrisoned by troglodytes, Garath's human fanatics, and opportunistic cave predators.\n- Level 2 (Flooded Caverns, L1–L5): Natural limestone caves filled with 1–3 feet of murky marsh water (difficult terrain off the stone ledges), housing prisoner cells, serpentine guardians, and Explicita Defilus's Sacred Pool.\n\nAlarm & Rest Pressure:\n- Bone-Chime Alarms: Suspended across key junctions (U2, U6). Tripping them alerts adjacent rooms within 2 rounds, allowing troglodytes or Garath's fanatics to set up crossfire.\n- Short Rests: Possible in cleared dead-end alcoves (such as U5 or U8 after barricading the door), though wandering troglodyte scavengers patrol every 2 hours.\n- Ramne's Backup: If the party allied with Ramne in Chapter 1, decide whether he enters with them or catches up via the upper stair just before Area L5 to help absorb or counter the naga's opening spell.",
        },
        {
          id: "n1-ch3-s3",
          kind: "dm-notes",
          title: "Upper Level (U1–U5) — Entry, Bone-Chime Alarms & Troglodyte Warrens",
          text: "The upper tier tests stealth and tight-quarters tactics:\n- U1 (Mud-Shored Entry & Guard Alcove): Sloping passage ending in a rough guard nook manned by 2 troglodytes watching the tunnel mouth.\n- U2 (Bone-Chime Corridor): Low copper wires strung at ankle height connect to clusters of hollow bird bones overhead (Perception DC 14 to spot; Thieves' Tools or Sleight of Hand DC 13 to silence). Tripping the chime draws U3's warriors.\n- U3 (Troglodyte Barracks & Hatchery): Reeking earth-walled chamber with crude hides, bone totems, and 4–5 troglodytes led by a scarred chief (use tough troglodyte with +10 hp and battleaxe). Fight smart: they throw javelins through the doorway and use their stench aura in the chokepoint.\n- U4 (Refuse Pit & Vermin): Foul sump beneath the northern drainage vent (alternate entrance from Ch 2), patrolled by 4 giant rats or a giant lizard scavenging cult scraps.\n- U5 (Hidden Smuggler's Cache): Behind a loose timber brace off U2 (Investigation DC 14) sits a waterproof waxed chest holding 2 *Potions of Healing*, a silvered dagger, 65 gp, and spare oil flasks.",
        },
        {
          id: "n1-ch3-s4",
          kind: "dm-notes",
          title: "Upper Level (U6–U9) — Shriekers, Harpy Roost & Garath's Sanctum",
          text: "Deeper into Level 1, cave hazards guard the cult's inner command:\n- U6 (Shrieker & Skeleton Gallery): A damp limestone hall dotted with violet shrieker fungi. Bright light or movement within 30 feet triggers a piercing wail (audible across the level), rousing 4 animated skeletons from wall niches. Stealthy parties using dim light and skirting the far wall (Stealth DC 14) can slip past silently.\n- U7 (Harpy's Ledge Cavern): A vaulted fissure splits this cave; a mercenary harpy perches on a 15-foot slick ledge above muddy water, using her Luring Song (Wis save DC 11) to draw foes toward the drop. Her nest holds 80 sp, a moonstone (50 gp), and a *Scroll of Lesser Restoration*.\n- U8 (Garath's Sanctum & Cult Barracks): Tapestry-hung chamber serving as headquarters for Garath, the cult's fanatical human priest, alongside 2–3 armed cultists. Garath opens with *Hold Person* or *Command* while his guards hold the door. Loot: Iron cell keys for Level 2, a *Pearl of Power* (or *+1 Mace*), and coded notes confirming Mayor Ormond was next on the abduction list.\n- U9 (Wet Stairwell): Slick, moss-coated stone steps descending 30 feet into the echoing, flooded gloom of Level 2.",
        },
        {
          id: "n1-ch3-s5",
          kind: "dm-notes",
          title: "Lower Flooded Level (L1–L4) — Captives, Guardians & Causeway",
          text: "Murky water coats the floor (1–2 feet deep), imposing difficult terrain unless characters stick to narrow natural ledges.\n- L1 (Flooded Antechamber): Echoing cavern patrolled by 2 giant poisonous snakes (or yuan-ti servitors) coiled around dripping stalagmites. They strike from partial concealment in the water.\n- L2 (Prisoner Holding Cells): Three damp alcoves sealed by rusted iron grates (Lock DC 14, Str DC 16, or opened cleanly with Garath's iron keys). Inside huddle 4–6 terrified Orlane villagers—some newly captured and uncharmed, others dazed from partial enthrallment. Freeing them prevents Explicita from using them as hostages and earns lasting gratitude in Orlane.\n- L3 (Idol Causeway & Submerged Pit): A narrow stone walkway crosses a deeper sump toward a carved stone serpent head. A 10-foot section of walkway conceals a flooded drop-pit lined with sharpened stakes (Perception DC 14 notices the water current pulling beneath the slabs; Dex save DC 13 or 2d6 piercing damage).\n- L4 (Twin Archway): Torch-sconces flicker beside two rough-hewn passages curving into the grand Sacred Pool—giving clever parties a flanking approach.",
        },
        {
          id: "n1-ch3-s6",
          kind: "dm-notes",
          title: "Boss Battle — Explicita Defilus in the Sacred Pool (L5) & Resolution",
          text: "Area L5 (The Sacred Pool): A 50-foot subterranean lagoon ringed by slick ledges and stalagmites, centered on a mossy stone dais piled with tribute gold, silk, and jeweled chalices. Coiled here—or emerging silently from the dark water—is Explicita Defilus, an enormous emerald-scaled Spirit Naga.\n\nScaling & Tactics for Level 3:\n- Action Economy & Threat: A full MM Spirit Naga can one-shot level 3 characters with *Lightning Bolt*. Telegraph her coiling and crackling jaws a round early, spread stalagmite cover around the pool, or adjust her highest slot to a 4d6–5d6 lightning arc so the fight stays deadly yet winnable.\n- Naga Playbook: Explicita tries to *Charm Person* the toughest martial hero first, uses 2 charmed cultists as screening shields, and slips underwater between turns for three-quarters cover. She hisses taunts promising wealth and peace if the party kneels.\n- Ramne's Support: If Ramne accompanies or reinforces the party, have him burn his reaction to *Counterspell* her deadliest spell or cast *Web* to pin her on the dais—letting the players land the decisive blows.\n\nVictory & Aftermath:\n- Slaying Explicita shatters her enchantment across Orlane; charmed villagers collapse in tearful confusion and slowly recover. Treasure on the dais totals ~450 gp in mixed coin, gems, a *Ring of Protection*, and a *Wand of Magic Missiles* (or *Cloak of Elvenkind*).\n- Campaign Hook: Spirit nagas rejuvenate after 1d6 days unless their remains are sanctified or a *Wish* is cast—Ramne warns the heroes to salt, burn, and bless the pool with Merikka's rites (or leave a lingering sequel seed). Advance the party to level 4 upon returning to Orlane in triumph.",
        },
        {
          id: "n1-ch3-s7",
          kind: "handout",
          title: "Handout: Cult of the Reptile God Induction Scrap",
          text: "DAMP VELLUM FRAGMENT (Found on Garath's Desk or a Cult Scout):\n'Bring the strong-willed bound and gagged to the lower grates; the Mistress tastes fear best when the mind still fights. Strike the third bone-chime twice when returning from the barges, lest the scaly ones loose their spears. Never step past the serpent idol without bearing her jade sign, and keep torches low near the purple caps—the dead in the niches wake easily. Once Ormond kneels before the Sacred Pool, all of Orlane will sing with one forked tongue.'",
        },
        {
          id: "n1-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Lair of the Reptile God (Levels 1 & 2)",
          text: [
            "        N       LAIR OF THE REPTILE GOD (L1 & L2)     # = Door/Grate",
            "        ^                                             = = Stairs",
            "  === LEVEL 1 (UPPER WARRENS) ===   === LEVEL 2 (FLOODED CAVES) ===",
            "  [Drainage Vent]->+-------+        +-----------+  +-------------+",
            "                   | U4    |        | L2 Cells  #==| L1 Flooded  |",
            "  [Mud Entry]      |Refuse |        |(Captives) |  | Antechamber |",
            "       |           +---#---+        +-----------+  +------#------+",
            "  +----+----+          |                                  |  (U9=)",
            "  | U1 Entry|     +----+----+       +---------------------+------+",
            "  |  Guard  |     | U3 Trog |       |  L3 Idol Causeway (~Pit~)  |",
            "  +----#----+     | Warrens |       +-------------+--------------+",
            "       |          +----#----+                     |",
            "  +----+----+          |                  +-------+-------+",
            "  | U2 Bone #----------+                  | L4 Twin Arch  |",
            "  | Chimes  #-[U5 Cache]                  +---#-------#---+",
            "  +----#----+                                 |       |",
            "       |          +---------+       +---------+-------+---------+",
            "  +----+----+     | U7 Harpy|       | ~~~~ L5 SACRED POOL ~~~~~ |",
            "  | U6 Shrk #=====#  Ledge  |       | ~  [EXPLICITA DEFILUS]  ~ |",
            "  | & Skels |     +---------+       | ~   (Dais & Treasure)   ~ |",
            "  +----#----+                       +---------------------------+",
            "       |      +-----------+===[U9 Stairs Down to L1]",
            "       +------# U8 Garath |",
            "              +-----------+",
            "Legend: U2 Chimes = Alarm | U3 Trogs | U6 Shriekers | U8 Garath",
            " L2 Cells = Orlane Captives | L3 Submerged Pit | L5 Naga Boss",
          ].join("\n"),
        },
      ],
    },
  ];
}
