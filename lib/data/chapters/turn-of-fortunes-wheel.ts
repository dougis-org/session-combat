import type { TemplateChapter } from "../../types";

/**
 * Full 14-chapter DM guide structure for Planescape: Turn of Fortune's Wheel (TotFW).
 * Preserves exact canonical order (1-14), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function totfwChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Beginning of the End (Levels 3-4)
    // =========================================================================
    {
      title: "Beginning of the End",
      order: 1,
      levelRange: "3-4",
      location: "Sigil",
      description:
        "Amnesiac adventurers awaken on cold embalming slabs inside the Mortuary of Sigil, greeted by the wisecracking floating skull Morte and plagued by a multiversal glitch that swaps them into alternate incarnations whenever they die. Escaping the Heralds of Dust through the crematorium halls and the dark tunnels of Undersigil leads the party toward their first clue: a gilded invitation to Fortune's Wheel.",
      sections: [
        {
          id: "totfw-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Waking on the Cold Slab",
          text: "The sharp tang of embalming brine and ash greets your first breath. Iron-banded pillars vanish into smog-stained rafters overhead, and pale parchment tags dangle from your wrists. Beside the nearest stone table, a weathered skull floats at eye level, jaw clacking in an irreverent grin as distant furnace doors groan shut.",
        },
        {
          id: "totfw-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Glitch Mechanic & Milestones",
          text: "Starting Level: 3. Each player prepares three 3rd-level incarnations sharing one soul—different ancestries, classes, or backgrounds—bound by the Multiversal Glitch.\n\nCore Mechanic — Glitch Incarnations: When a character dies, their body dissolves in prismatic static (leaving gear behind or snapping it onto the new body at DM discretion) and an alternate incarnation manifests nearby within 1d4 rounds or at the next safe beat. Keep track of which memories flicker back during transitions.\n\nKey NPCs: Morte (floating skull guide who provides Sigil cant and urges an immediate breakout); Heralds of Dust (somber faction attendants who assume the party are unruly corpses); Farrow (wiry tiefling tout who knows secret Undersigil routes).\n\nMilestones: Advance to level 4 after escaping the Mortuary and navigating Undersigil into the Lady's Ward.",
        },
        {
          id: "totfw-ch1-s3",
          kind: "dm-notes",
          title: "The Mortuary — Preparation Vaults & Crematorium (M1–M6)",
          text: "- Area M1 (Receiving Vault): Cold stone slabs where the party awakens. Gear is stored in locked iron footlockers (Thieves' Tools DC 12 or Athletics DC 14). Searching the ledgers (Investigation DC 13) reveals the party was delivered anonymously with a stamped casino token.\n- Area M2 (Embalming Hall): Patrolled by two Dustman initiates and four dutiful skeletons. Social bypass: posing as new recruits or feigning stillness (Deception or Stealth DC 13) avoids early alarms.\n- Area M3 (Sorting Gallery & Chutes): Iron refuse chutes drop toward the lower furnaces. A faulty lever trap vents scalding ash (Perception DC 14 to spot; Dex save DC 13 or 2d6 fire damage).\n- Area M4–M5 (Furnace Atrium & Gatehouse): Heavy bronze doors seal the main Hive Ward exit. A Dustman priest and skeletal wardens guard the key ring; a side stairwell descends toward the drainage tunnels.",
        },
        {
          id: "totfw-ch1-s4",
          kind: "dm-notes",
          title: "Undersigil Escape — Farrow, Cranium Rats & Ambush",
          text: "- Entry via Drainage Grate: Escaping the Mortuary's lower cellar opens into the damp brick arches of Undersigil, where razorvine curtains and bioluminescent moss line slick walkways.\n- Farrow's Bargain: The streetwise guide offers to lead the party past Harmonium patrols to the Lady's Ward in exchange for 25 gp or a future favor (Insight DC 13 confirms she is pragmatic, not treacherous).\n- Hazards & Encounters: A chittering swarm of cranium rats stalks the catwalks—when clustered, they cast telepathic illusions and Confusion (Wis save DC 13). Deeper in, a lurking otyugh or scavenger gang blocks the ladder shaft.\n- Clue & Transition: Emerging near the Lady's Ward, a shimmering platinum-edged token in each hero's pocket pulses warmly toward Fortune's Wheel.",
        },
        {
          id: "totfw-ch1-s5",
          kind: "handout",
          title: "Handout: Mortuary Wrist Tag & Static Note",
          text: "MORTUARY INTAKE #409-GLITCH\nSubject: Unidentified Planewalkers (delivered via Alley Portal, Clerk's Ward). Cause of Death: Temporal Dislocation / Unverified. Effects Logged: One tarnished Fortune's Wheel marker per corpse.\n\n[Scrawled on the reverse in your own handwriting:]\n\"Do not trust the fox. If you forget who you are again, find the wandering modron before the Wheel finishes turning.\"",
        },
        {
          id: "totfw-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Mortuary Basement & Undersigil Tunnel",
          text: [
            "        N           MORTUARY LOWER LEVEL & UNDERSIGIL",
            "        ^",
            "  +-----------+     +-------------+     +---------------+",
            "  | M1        |     | M2          |     | M5 Furnace    |",
            "  | Slabs     #-----# Embalming   #-----# Atrium        |",
            "  | (Start)   |     | Hall        |     | (Exit -> Hive)|",
            "  +-----------+     +------#------+     +---------------+",
            "                           |",
            "                    +------+------+",
            "                    | M3 Sorting  |     Legend:",
            "                    | & Ash Chute |     # = Door / Gate",
            "                    +------=------+     = = Stairs / Ladder",
            "                           |            ~ = Sewage Canal",
            "  +-----------+     +------=------+     * = Lady's Ward Exit",
            "  | U2 Rat    |~~~~~| U1 Drainage |",
            "  | Catwalks  #~~~~~# Cistern     |     M1: Wake & Morte",
            "  +-----#-----+     +-------------+     M3: Ash Lever Trap",
            "        |                               U1: Meet Farrow",
            "  +-----=-----+                         U2: Cranium Rats",
            "  | U3 Shaft* |                         U3: Climb to Sigil",
            "  +-----------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Fortune Favors the Bold (Levels 4-5)
    // =========================================================================
    {
      title: "Fortune Favors the Bold",
      order: 2,
      levelRange: "4-5",
      location: "Sigil",
      description:
        "Guided into Sigil's glittering Lady's Ward, the party enters Fortune's Wheel—a sprawling multi-tiered casino ruled by the notorious arcanaloth information broker Shemeshka the Marauder. Amid rigged planar games, rival factions, and sudden reality glitches, Shemeshka hires the amnesiac heroes to track down a missing modron named R04M in the Outlands, gifting them a damaged Mosaic Mimir.",
      sections: [
        {
          id: "totfw-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Inside Fortune's Wheel",
          text: "Chandeliers of captured starlight illuminate three concentric tiers of mahogany tables, spinning ivory wheels, and balconies draped in crimson velvet. Devils clink crystal flutes beside celestial gamblers while gilded servers weave through the din, all beneath the watchful gaze of a jackal-headed figure lounging on an elevated dais.",
        },
        {
          id: "totfw-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Shemeshka & Casino Pacing",
          text: "Level Range: 4–5. Fortune's Wheel is both a social sandbox and a gilded trap. Let players sample casino games, pick up planar rumors, and feel the unease of being watched.\n\nKey NPCs: Shemeshka the Marauder (regal arcanaloth owner; conceals her true culpability in the party's amnesia behind silky generosity); Colcook (harried floor manager); Aelia & Planar Patrons (faction agents from the Society of Sensation, Fated, and Harmonium).\n\nHook: Shemeshka claims the party once worked for her before suffering a 'planar mishap.' She offers to help restore their memories if they venture into the Outlands to locate a rogue modron, R04M, carrying a faulty Mosaic Mimir.\n\nMilestones: Advance to level 5 after accepting Shemeshka's commission, surviving the casino ambush/sabotage, and stepping through the Outlands portal.",
        },
        {
          id: "totfw-ch2-s3",
          kind: "dm-notes",
          title: "The Casino Floor — Games, Cheaters & Secret Doors (F1–F4)",
          text: "- Area F1 (Grand Atrium & Coat Check): Weapons heavier than daggers must be peace-bonded (Sleight of Hand DC 15 to smuggle small tools). A gilded statue hides a scrying sensor (Arcana DC 15).\n- Area F2 (Gaming Pit — Wheel of Fortune & Planar Dice): Run 2–3 quick wagers (Deception, Insight, or Gaming Set DC 13–15). Winning streaks draw the notice of a jealous fiendish high-roller or an undercover Fated tax collector.\n- Area F3 (Sensate Lounge & Bar): Drinking planar vintages loosens tongues. A tipsy planar courier whispers that R04M was last seen near a Walking Castle spireward of the gate-towns (Persuasion DC 13).\n- Area F4 (Staff Alcove & Platinum Lift): Heavily warded silver doors lead to the legendary Platinum Rooms (inaccessible now without a platinum razorleaf chip; Perception DC 16 reveals faint yugoloth runes).",
        },
        {
          id: "totfw-ch2-s4",
          kind: "dm-notes",
          title: "Shemeshka's Dais, Mosaic Mimir & Portal Departure",
          text: "- Area F5 (Shemeshka's Private Balcony): Shemeshka greets the party by their forgotten reputations, sliding across a damaged skull-shaped Mosaic Mimir. An Insight check (DC 17) catches a flicker of calculating amusement—she knows far more about the glitch than she admits.\n- Casino Complication: Before the party leaves, rival agents (Mercykiller bounty hunters or hired mezzoloth thugs) stage a brawl near the grand staircase to seize the mimir. Tactics: enemies use overturned tables as half-cover and target whoever holds the mimir; Shemeshka's bouncers intervene only if the chandeliers are threatened.\n- Outlands Portal (F6): A private cellar archway opens to the Outlands when keyed with a copper fortune chip, depositing the party on the windswept plains outside Sigil.",
        },
        {
          id: "totfw-ch2-s5",
          kind: "handout",
          title: "Handout: Shemeshka's Commission & Mimir Fragment",
          text: "BY ACCORD OF FORTUNE'S WHEEL\nBearers are granted complimentary passage through the House Gate to the Outlands and 200 gp advance credit. Objective: Locate errant modron designation R04M and record planar impressions from seven Gate-Towns into the enclosed Mosaic Mimir to stabilize its fractured matrix.\n\n[Mosaic Mimir — Corrupted Playback #01:]\n\"...Query: Seven gates aligned... Error: Law-Chaos variance detected... Warning: Spire shadow approaching... Do not—[static burst]...\"",
        },
        {
          id: "totfw-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Fortune's Wheel Casino Floor",
          text: [
            "        N            FORTUNE'S WHEEL (MAIN FLOOR)",
            "        ^",
            "                +---------------------------+",
            "                | F5 Shemeshka's Dais       |",
            "                |    (Elevated Balcony)     |",
            "                +======#=============#======+",
            "                       |             |",
            "  +-------------+   +--+-------------+--+   +-------------+",
            "  | F3 Sensate  |   | F2 Gaming Pit     |   | F4 Staff &  |",
            "  | Lounge      #---#  (Spinning Wheel  #---# Platinum    |",
            "  | & Bar       |   |   & Dice Tables)  |   | Lift (Lock) |",
            "  +-------------+   +---------#---------+   +------=------+",
            "                              |                    |",
            "                    +---------+---------+   +------=------+",
            "                    | F1 Grand Atrium   |   | F6 Cellar   |",
            "                    | (Peace-Bond Desk) |   | Portal *    |",
            "                    +---------#---------+   +-------------+",
            "                         Lady's Ward",
            "  Legend: # = Door  = = Stairs/Lift  * = Outlands Portal",
            "  F2: High-roller wagers  F4: Warded chip lock  F5: Briefing",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Into the Outlands (Levels 5-6)
    // =========================================================================
    {
      title: "Into the Outlands",
      order: 3,
      levelRange: "5-6",
      location: "Outlands",
      description:
        "Stepping out of Sigil onto the boundless wheel-shaped plains of the Outlands, the party tracks R04M's trail to Iedcaru—a towering githzerai Walking Castle currently besieged by planar raiders. Rescuing the scholar Zaythir and bonding with the castle's sentient Castellan grants the heroes a mobile headquarters for their grand circuit of the seven Gate-Towns.",
      sections: [
        {
          id: "totfw-ch3-s1",
          kind: "read-aloud",
          title: "Scene: The Endless Plain & Walking Castle",
          text: "Beneath an endless sky of amber clouds, the needle-thin Spire pierces the distant horizon like a shard of glass. Across the rolling steppe, rhythmic tremors shake the grass as a four-legged fortress of carved stone and brass stilts lumbers into view—smoke curling from its battlements and battle horns echoing from its courtyard.",
        },
        {
          id: "totfw-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Outlands Travel & Iedcaru",
          text: "Level Range: 5–6. This chapter establishes the campaign's open-world sandbox across the Outlands and gives the party their mobile base.\n\nOutlands Rules Reminder: Distance in the Outlands shifts with intention and proximity to the Spire. Near the rim, all magic functions normally; closer to the Spire, high-level spells gradually fail (tracked fully in Chapter 12).\n\nKey NPCs: Zaythir (serene githzerai scholar and owner of the walking castle Iedcaru); The Castellan (neutral sentient construct steward bound to Iedcaru's stone core); Morte (may tag along as comic relief and planar encyclopedia, or stay at Iedcaru between excursions).\n\nMilestones: Advance to level 6 after liberating Iedcaru, befriending Zaythir, and plotting the Gate-Town circuit.",
        },
        {
          id: "totfw-ch3-s3",
          kind: "dm-notes",
          title: "Approaching Iedcaru — Roadside Clues & Boarding (W1–W3)",
          text: "- Area W1 (Modron Trail): Along the dirt track, the party discovers discarded brass gears and a scorched geometric diagram etched into stone (Investigation or Arcana DC 13 confirms R04M fled toward the nearest gate-towns after something ambushed it).\n- Area W2 (The Striding Legs): Iedcaru stands 60 feet tall on articulated stone-and-iron legs. Boarding while it moves requires Athletics or Acrobatics (DC 13) to catch the lowered rope gangway, or signaling Zaythir from the ridge.\n- Area W3 (Outer Bailey): Fiendish marauders (merregons, hell hounds, or a mercenary band hired from Rigus/Shemeshka's network) have breached the main gate and pinned down Iedcaru's animated armor defenders.",
        },
        {
          id: "totfw-ch3-s4",
          kind: "dm-notes",
          title: "Retaking the Keep — The Castellan & Zaythir's Study (W4–W6)",
          text: "- Area W4 (Control Bridge & Orrery): The raiders' commander (a bearded devil or fiendish knight) is trying to force the Castellan to march Iedcaru toward Acheron. Tactics: the commander shoves PCs toward the balcony railing (30-ft. drop) while minions focus fire on spellcasters.\n- Area W5 (Zaythir's Library): Freed from a barricaded study, Zaythir explains that R04M passed through seeking repairs for a Mosaic Mimir. The mimir requires direct planar resonance from seven Gate-Towns (Automata, Curst, Excelsior, Faunel, Glorium, Rigus, and Sylvania) to reconstruct its missing coordinates.\n- Area W6 (Mobile Base Upgrade): Zaythir loans Iedcaru and the Castellan to the party. Between chapters, the castle serves as a safe long-rest haven, planar library, and overland transport.",
        },
        {
          id: "totfw-ch3-s5",
          kind: "handout",
          title: "Handout: Zaythir's Gate-Town Circuit Ledger",
          text: "IEDCARU NAVIGATION CHARTER — SEVEN GATE-TOWNS\nTo recalibrate the Mosaic Mimir, record the living essence of each rim portal:\n1. Automata (Mechanus) — Clockwork grid; watch the subterranean Inverse.\n2. Curst (Carceri) — City of betrayers; trust no warden or debtor.\n3. Excelsior (Mount Celestia) — Radiant spires hiding quiet shadows.\n4. Faunel (Beastlands) — Awakened beasts & contested hunting grounds.\n5. Glorium (Ysgard) — Fjord of boasts and heroic trials.\n6. Rigus (Acheron) — Star-fortress locked in eternal mobilization.\n7. Sylvania (Arborea) — Endless twilight revelry on the brink of ruin.",
        },
        {
          id: "totfw-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Walking Castle Iedcaru (Main Deck)",
          text: [
            "        N             WALKING CASTLE IEDCARU",
            "        ^",
            "               +-------------------------+",
            "               | W4 Control Bridge       |",
            "               |   (Planar Orrery &      |",
            "               |    Castellan Core)      |",
            "               +===========#=============+",
            "                           |",
            "  +--------------+   +-----+------+   +--------------+",
            "  | W5 Zaythir's |   | W3 Outer   |   | W6 Quarters  |",
            "  | Library &    #---# Bailey &   #---# & Armory     |",
            "  | Study        |   | Courtyard  |   | (Safe Rest)  |",
            "  +--------------+   +-----#------+   +--------------+",
            "                           |",
            "                     +-----+------+",
            "                     | W2 Rope    |   Legend:",
            "                     | Gangway =  |   # = Door / Arch",
            "                     +------------+   = = Stairs / Lift",
            "                       (60 ft up)     W1: Modron Track",
            "  Four articulated stone legs stride beneath corners.",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Automata — Recalibration (Level 6)
    // =========================================================================
    {
      title: "Automata — Recalibration",
      order: 4,
      levelRange: "6",
      location: "Automata",
      description:
        "In the rigidly gridded gate-town of Automata, citizens march in synchronized lanes while bureaucratic clerks prepare to slide the entire town into Mechanus. To prevent the portal from sealing—and to record the town's essence in the mimir—the party descends thirty feet beneath the clockwork avenues into the chaotic underworld known as the Inverse.",
      sections: [
        {
          id: "totfw-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Clockwork Streets of Automata",
          text: "Every cobble lies flush to the millimeter, every lantern burns at identical height, and pedestrians turn corners on the exact chime of a brass bell. Above the central plaza, a colossal bronze gear turns slowly against the sky—its teeth humming with the steady pull of Mechanus.",
        },
        {
          id: "totfw-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Lawful Drift & The Inverse",
          text: "Level: 6. Automata is teetering on the edge of planar absorption into Mechanus because its ruling Council of Order has stamped out nearly all civic unpredictability.\n\nRegional Effect — The Inverse: Thirty feet below Automata's orderly grid lies a sprawling, chaotic mirror-district saturated with raw anarchy. Lawful creatures suffer disadvantage on Wisdom checks while inside the Inverse, and gravity or corridors occasionally skew.\n\nKey NPCs: Council Magistrate (rigid bureaucrat demanding stamped transit permits); Rebel Brokers of the Inverse (smugglers, tiefling anarchists, and eccentric tinkerers keeping Automata anchored to the Outlands); Rogue Modron scouts.\n\nMilestones: Recording Automata's balanced pulse in the mimir completes this node (advance toward level 7 after two Gate-Towns).",
        },
        {
          id: "totfw-ch4-s3",
          kind: "dm-notes",
          title: "Surface Grid — Permit Office & Clockwork Patrols (A1–A3)",
          text: "- Area A1 (East Gate Checkpoint): Guards require a Class-4 Visitor Form. Filing legitimately takes hours (Persuasion or Forgery Kit DC 14 to expedite; bribing a lawful clerk triggers an immediate fine and escort to the magistrate).\n- Area A2 (Plaza of the Great Gear): The shimmering portal to Mechanus sits inside the spinning bronze ring. Attempting to record it with the mimir now fails—its alignment drift is too extreme (Arcana DC 13 reveals the town must be nudged back toward neutrality).\n- Area A3 (Maintenance Grate): A subtly misaligned cobblestone (Investigation DC 14) hides a vertical brass chute dropping into the Inverse.",
        },
        {
          id: "totfw-ch4-s4",
          kind: "dm-notes",
          title: "The Inverse — Rebel Hideout & Recalibration Climax (A4–A6)",
          text: "- Area A4 (Crooked Market): Winding alleys where buildings lean at impossible angles. Locals test newcomers with riddles or playful pickpocketing (Perception DC 14 to spot nimble thieves).\n- Area A5 (The Unwinding Den): The Inverse's underground leaders reveal that the Council is installing a harmonic regulator beneath the plaza to force Automata into Mechanus. Helping the rebels sabotage or retune the regulator restores balance.\n- Area A6 (Regulator Vault — Boss Encounter): Guarded by a pentadrone, two quadrone archers, and a clockwork warden construct. Tactics: modrons focus fire in strict geometric formations; disrupting the three copper tuning forks (Athletics DC 15 or 20 HP each, AC 15) halts the planar slide and lets the Mosaic Mimir absorb Automata's imprint.",
        },
        {
          id: "totfw-ch4-s5",
          kind: "handout",
          title: "Handout: Automata Transit Permit (Form 88-B)",
          text: "MUNICIPAL AUTHORITY OF AUTOMATA — FORM 88-B\nHolder is authorized to traverse Quadrants I–IV between chimes 06:00 and 20:00. Prohibited conduct: asymmetrical attire, unscheduled whistling, jaywalking, or acknowledging the existence of any subterranean district.\n\n[Stamped upside-down in neon chalk:]\n\"Meet under the 13th lamppost. Ask for the Bent Cog.\"",
        },
        {
          id: "totfw-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Automata Plaza & The Inverse Below",
          text: [
            "        N        AUTOMATA (SURFACE) & THE INVERSE (BELOW)",
            "        ^",
            "  +-----------+     +-------------------+     +-----------+",
            "  | A1 East   |     | A2 Great Gear     |     | Council   |",
            "  | Gate      #-----# Plaza (Portal *)  #-----# Hall      |",
            "  +-----------+     +---------#---------+     +-----------+",
            "                              |",
            "                    +---------+---------+",
            "                    | A3 Loose Grate =  |  (30 ft drop)",
            "                    +---------=---------+",
            "                              |",
            "  +-----------+     +---------+---------+     +-----------+",
            "  | A5 Rebel  |     | A4 Crooked Market |     | A6 Vault  |",
            "  | Unwinding #-----# (Chaotic Alleys)  #-----# Regulator |",
            "  | Den       |     +-------------------+     | (Boss)    |",
            "  +-----------+                               +-----------+",
            "  Legend: # = Door/Gate  = = Chute  * = Mechanus Portal",
            "  A2: Mimir recording site   A6: Three tuning forks + modrons",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Curst — Invisible Bonds (Levels 6-7)
    // =========================================================================
    {
      title: "Curst — Invisible Bonds",
      order: 5,
      levelRange: "6-7",
      location: "Curst",
      description:
        "Built atop a bleak, windswept plateau bordering the prison plane of Carceri, Curst is a town where every smile conceals a knife and every favor carries a debt. When the party becomes entangled in a framing plot involving local residents Valder and Fellik and the iron-fisted Mercykillers, they must break free of Curst's political traps to reach its guarded portal.",
      sections: [
        {
          id: "totfw-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Gates of the Traitor's Town",
          text: "Iron spikes crown the mossy curtain wall of Curst, pointing inward as much as outward. Fog clings to shuttered taverns where patrons sit with their backs glued to the masonry, and every footstep on the damp flagstones draws suspicious glances from hooded watchmen.",
        },
        {
          id: "totfw-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Paranoia & Mercykiller Justice",
          text: "Level Range: 6–7. Curst's theme is betrayal and entrapment. Almost every NPC initially looks for leverage, yet genuine desperation lies beneath the cynicism.\n\nKey NPCs: Valder & Fellik (locals caught in a convoluted debt-and-framing scheme who appeal to the party for aid—yet each omits half the truth); Mercykiller Justicars (red-cloaked faction enforcers patrolling the dumping ground and prison); Town Bailiffs (corrupt officials who sell pardons at exorbitant rates).\n\nGate-Town Hook: The Carceri portal lies inside a heavily restricted dumping pit/vault overseen by rival wardens. Clearing Valder and Fellik's entanglement—or exposing the real saboteur—earns safe access to record the gate in the Mosaic Mimir.\n\nMilestones: Advance to level 7 upon resolving Curst's framing plot and recording the gate.",
        },
        {
          id: "totfw-ch5-s3",
          kind: "dm-notes",
          title: "Traitor's Gate, Shantytown & The Framing Plot (C1–C3)",
          text: "- Area C1 (Inner Gatehouse): Entering Curst is free; leaving costs a 'departure tariff' (50 gp/person or a signed release writ). Guards deliberately misplace paperwork.\n- Area C2 (The Broken Chain Tavern): Valder corners the party, claiming Fellik was framed by a crooked Mercykiller informant and faces imminent exile into Carceri. An Insight check (DC 15) reveals Valder is hiding stolen faction ledgers under the floorboards.\n- Area C3 (Tenement Alleyway): Investigating the crime scene (Investigation DC 14) turns up forged transit seals and a silver signet belonging to a bailiff—proof that both Valder and Fellik were set up as patsies.",
        },
        {
          id: "totfw-ch5-s4",
          kind: "dm-notes",
          title: "The Dumping Ground & Carceri Portal Showdown (C4–C6)",
          text: "- Area C4 (Mercykiller Holding Yard): High iron fences surround rusty cages holding debtors and Fellik. Stealth (DC 15) or presenting the forged signet (Persuasion DC 15) persuades the duty officer to halt the execution.\n- Area C5 (The Bailiff's Vault): Confronting the corrupt bailiff and his hired chain devil or veteran enforcers. Tactics: the enforcers attempt to grapple and shackle spellcasters while blocking exits; freeing the prisoners turns the courtyard crowd against the bailiff.\n- Area C6 (Carceri Rift): A jagged chasm ringed by rusted chains pulses with crimson mist. Recording its resonance in the Mosaic Mimir captures Curst's dark echo—and reveals a fleeting vision of R04M fleeing a winged fiend.",
        },
        {
          id: "totfw-ch5-s5",
          kind: "handout",
          title: "Handout: Curst Writ of Detainment",
          text: "MAGISTRATE'S COURT OF CURST — WARRANT #771\nBe it known that bearers of unmarked planar cargo are hereby assessed as Unregistered Debtors until full indemnity is remitted to the Bailiff's Chest. Harboring fugitives Valder or Fellik carries mandatory remand to the Carceri Rift.\n\n[Whispered note slipped into a pocket:]\n\"Check the loose brick behind the bailiff's ledger desk. Don't tell Valder.\"",
        },
        {
          id: "totfw-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Curst Holding Yard & Carceri Rift",
          text: [
            "        N             CURST — WARDEN'S QUARTER",
            "        ^",
            "  +-------------+     +---------------+     +-------------+",
            "  | C2 Broken   |     | C3 Tenement   |     | C4 Holding  |",
            "  | Chain Inn   #-----# Alley (Clues) #-----# Yard (Cages)|",
            "  +------#------+     +---------------+     +------#------+",
            "         |                                         |",
            "  +------+------+                           +------+------+",
            "  | C1 Traitor's|                           | C5 Bailiff  |",
            "  | Gatehouse   |                           | Vault & Desk|",
            "  +-------------+                           +------#------+",
            "                                                   |",
            "                                            +------+------+",
            "  Legend: # = Gate/Door  * = Carceri Rift   | C6 Dumping  |",
            "  C1: Exit tariff    C4: Fellik imprisoned  | Rift *      |",
            "  C2: Meet Valder    C5: Chain devil fight  +-------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — Excelsior — Lost Souls (Level 7)
    // =========================================================================
    {
      title: "Excelsior — Lost Souls",
      order: 6,
      levelRange: "7",
      location: "Excelsior",
      description:
        "Gleaming white spires soar into sunlit clouds above Excelsior, the immaculate gate-town linked to Mount Celestia. Beneath its self-righteous veneer, citizens are quietly vanishing; a hound archon guard named Varrel recruits the party to investigate a tiefling broker called Sincerity and the sinister entity known as Uncle Longteeth.",
      sections: [
        {
          id: "totfw-ch6-s1",
          kind: "read-aloud",
          title: "Scene: The Radiant Spires of Excelsior",
          text: "Alabaster bridges arch between floating terraces draped in flowering jasmine, and choirs of silver chimes drift down from the upper towers. Yet at the base of the sunlit plaza, a scarred, lupine-headed guardian in polished breastplate watches the alleyways with troubled eyes.",
        },
        {
          id: "totfw-ch6-s2",
          kind: "dm-notes",
          title: "Chapter Overview, 'Viper in the Garden' & Themes",
          text: "Level: 7. Excelsior embodies militant goodness—so much so that its citizens refuse to admit darkness could root inside their walls, allowing a predator to hunt unchecked.\n\nKey NPCs: Varrel (earnest hound archon watchman who secretly suspects higher-ups are ignoring the disappearances); Sincerity (charming tiefling philanthropist secretly brokering desperate citizens' souls); Uncle Longteeth (a night hag or fiendish predator operating from a hidden garden conservatory).\n\nInvestigation Flow: Reward players for questioning neglected servants, inspecting charity ledgers, and following the scent of bitter incense rather than kicking down noble doors blindly.\n\nMilestones: Exposing Sincerity, defeating Uncle Longteeth, and recording the Mount Celestia gate completes this chapter.",
        },
        {
          id: "totfw-ch6-s3",
          kind: "dm-notes",
          title: "Upper Terraces — Varrel's Lead & Sincerity's Parlor (E1–E3)",
          text: "- Area E1 (Sunlit Promenade & Gate): The gleaming archway to Mount Celestia floats atop a tiered fountain. The mimir detects a discordant spiritual static—vanished citizens' echoes are dampening the gate.\n- Area E2 (Varrel's Watchpost): Varrel shares a list of four missing pilgrims who all visited Sincerity's 'House of Gentle Grace' before disappearing. He cannot raid the house without proof.\n- Area E3 (Sincerity's Parlor): Lush rugs and herbal tea mask subtle fiendish wards (Arcana DC 15). Sincerity deflects questions smoothly (Insight DC 16 detects rehearsed evasion). A hidden cellar latch behind a tapestry (Investigation DC 15) leads to the Conservatory.",
        },
        {
          id: "totfw-ch6-s4",
          kind: "dm-notes",
          title: "The Sunken Conservatory — Uncle Longteeth Boss Fight (E4–E6)",
          text: "- Area E4 (Briar Corridor): Choking black roses line an underground glasshouse. Touching the thorns requires a Con save (DC 14) or take 2d6 poison damage and become poisoned for 1 minute.\n- Area E5 (Soul-Lantern Alcove): Glowing glass jars hold the trapped memories and essence of Excelsior's missing pilgrims. Shattering the ritual focal ring frees them safely.\n- Area E6 (Uncle Longteeth's Bower — Boss): Uncle Longteeth (night hag / fiendish horror) and Sincerity (warlock/cultist) ambush the party amid obscuring spores. Tactics: Uncle Longteeth uses ethereal shifts and nightmare illusions to isolate wounded PCs while Sincerity casts Hold Person and counterspells. Rescuing the victims restores Excelsior's radiance and lets the mimir record the Celestia portal.",
        },
        {
          id: "totfw-ch6-s5",
          kind: "handout",
          title: "Handout: Varrel's Missing Persons Docket",
          text: "EXCELSIOR WATCH — UNOFFICIAL INQUIRY (CONFIDENTIAL)\nMissing over fourteen days: Brother Tomas (scribe), Lyrra Dawn (baker), Jorim (pilgrim), and Estel (glassblower). All four accepted charity vouchers from 'Sincerity's House of Gentle Grace' on the Lower Terrace.\n\nNote from Varrel: The Magistrates insist they merely ascended to Mount Celestia early. I smelled brimstone under the jasmine. Please look where my badge cannot.",
        },
        {
          id: "totfw-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Excelsior Terrace & Sunken Conservatory",
          text: [
            "        N         EXCELSIOR TERRACE & SUNKEN CONSERVATORY",
            "        ^",
            "  +-------------+     +---------------+     +-------------+",
            "  | E2 Varrel's |     | E1 Promenade  |     | E3 Sincerity|",
            "  | Watchpost   #-----# & Celestia *  #-----# Parlor      |",
            "  +-------------+     +---------------+     +------=------+",
            "                                                   | (Secret)",
            "  +-------------+     +---------------+     +------=------+",
            "  | E6 Bower    |     | E5 Soul       |     | E4 Briar    |",
            "  | (Longteeth) #-----# Lanterns      #-----# Corridor    |",
            "  +-------------+     +---------------+     +-------------+",
            "",
            "  Legend: # = Door/Arch   = = Hidden Stair   * = Celestia Gate",
            "  E3: Tapestry hides cellar latch   E4: Poison thorn hazard",
            "  E5: Free trapped pilgrims         E6: Night hag boss fight",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — Faunel — Vicious Alliances (Levels 7-8)
    // =========================================================================
    {
      title: "Faunel — Vicious Alliances",
      order: 7,
      levelRange: "7-8",
      location: "Faunel",
      description:
        "Overgrown stone ruins twine with towering jungle canopies in Faunel, the Beastlands gate-town where awakened animals and wild humanoids share fragile territory. When a bloodthirsty gnoll warband known as the Vile Hunt threatens the mystical Awakening Pool, the party must broker a truce among rival beast factions and defend the portal.",
      sections: [
        {
          id: "totfw-ch7-s1",
          kind: "read-aloud",
          title: "Scene: Canopy Ruins of Faunel",
          text: "Emerald vines cascade over toppled marble columns while parrots, silver-furred wolves, and armored rangers debate trade terms in a sun-dappled amphitheater. Beyond the mossy ridge, the scent of woodsmoke and distant hyena laughter cuts sharply through the humid air.",
        },
        {
          id: "totfw-ch7-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Beast Factions & Awakening Pool",
          text: "Level Range: 7–8. Faunel is a lively wildland diplomacy-and-defense chapter.\n\nThe Three Rival Packs: (1) Awakened Predators (proud wolves and big cats demanding territorial hunting rights); (2) Canopy Wardens (awakened apes, owls, and druids protecting the ruins); (3) Settler Scouts (mortal rangers trying to keep trade routes open). Each blames the others for recent ambushes.\n\nThe Awakening Pool: A luminous spring near the Beastlands portal that grants ordinary beasts speech and sapience. The Vile Hunt (gnoll fangs of Yeenoghu and shoosuva hounds) aims to corrupt the pool.\n\nMilestones: Advance to level 8 after uniting at least two factions, repelling the Vile Hunt, and recording Faunel's gate in the Mosaic Mimir.",
        },
        {
          id: "totfw-ch7-s3",
          kind: "dm-notes",
          title: "Ruined Amphitheater — Mediating the Packs (N1–N3)",
          text: "- Area N1 (Vine-Choked Gate): Awakened guard ravens demand visitors state their intent (Animal Handling or Persuasion DC 13 earns a friendly escort).\n- Area N2 (Council Hollow): Representatives of the three factions argue fiercely. Discovering gnoll bone-fetishes planted near each camp (Nature or Survival DC 14) proves the Vile Hunt deliberately sparked the feud.\n- Area N3 (Hunter's Blind): Tracking fresh hyena prints into the eastern brambles reveals a Vile Hunt scouting party preparing poisoned stakes around the Awakening Pool's approach.",
        },
        {
          id: "totfw-ch7-s4",
          kind: "dm-notes",
          title: "The Awakening Pool — Defending the Beastlands Gate (N4–N6)",
          text: "- Area N4 (Misty Causeway): Slippery stepping-stones cross a crocodile-haunted stream (Acrobatics DC 13 to dash without falling prone).\n- Area N5 (Awakening Pool): Crystal water shimmers with golden pollen. Drinking grants a beast permanent Awakening (and restores 2d8 HP to humanoids once per day).\n- Area N6 (Beastlands Archway — Boss Fight): The Vile Hunt's flind warlord, gnoll pack lords, and a shoosuva storm the clearing. Tactics: allied beast factions arrive on round 2 if united earlier; the flind tries to dump corrupted blood into the pool (stopping the ritual within 3 rounds preserves the spring). Recording the cleansed portal updates the mimir.",
        },
        {
          id: "totfw-ch7-s5",
          kind: "handout",
          title: "Handout: Carvings of the Three-Pack Truce",
          text: "LAW OF THE CANOPY RUINS (ETCHED ON CEDAR BARK)\n1. No fang or blade draws blood within sight of the Awakening Pool.\n2. Every awakened beast speaks as an equal at the Council Hollow.\n3. Whoever spills Abyssal taint upon the spring forfeits all shelter beneath the boughs.\n\n[Note from the Canopy Owl:] \"Find the bone charms hidden under the wolf-pack's den and the rangers' watchfire. Show them who truly hunts in the dark.\"",
        },
        {
          id: "totfw-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — Faunel Ruins & Awakening Pool",
          text: [
            "        N             FAUNEL — RUINS & AWAKENING POOL",
            "        ^",
            "  +-------------+     +---------------+     +-------------+",
            "  | N1 Vine     |     | N2 Council    |     | N3 Hunter's |",
            "  | Entry Arch  #-----# Hollow        #-----# Blind       |",
            "  +-------------+     +-------#-------+     +------#------+",
            "                              |                    |",
            "                      ~~~~~~~~=~~~~~~~~     (Gnoll Trail)",
            "                      ~ N4 Causeway   ~            |",
            "                      ~~~~~~~~=~~~~~~~~            |",
            "                              |                    |",
            "                    +---------+---------+          |",
            "                    | N5 Awakening Pool #----------+",
            "                    |   & Beastlands *  |   (Vile Hunt)",
            "                    +-------------------+   (Assault)",
            "  Legend: # = Trail/Arch  ~ = Stream  = = Stepping Stones",
            "  * = Beastlands Portal   N2: Pack diplomacy   N5: Boss fight",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 8 — Glorium — Heroes of the Day (Level 8)
    // =========================================================================
    {
      title: "Glorium — Heroes of the Day",
      order: 8,
      levelRange: "8",
      location: "Glorium",
      description:
        "Carved into steep basalt cliffs along a roaring fjord, Glorium is the boisterous Ysgard gate-town where skalds sing louder than the surf and every dispute is settled by feats of daring. When massive whirlwyrms surge from the waters to terrorize the harbor, the party must out-boast rival champions and slay—or drive back—the beasts to win access to the portal.",
      sections: [
        {
          id: "totfw-ch8-s1",
          kind: "read-aloud",
          title: "Scene: The Thunderous Fjord of Glorium",
          text: "Timber longhouses cling to jagged sea cliffs above churning sapphire waters. Horned warriors haul drakkars onto shingle beaches while mead-hall doors burst open to cheers, laughter, and the ringing clash of sparring shields—until a deep, cavernous roar splits the sea spray.",
        },
        {
          id: "totfw-ch8-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Boasting Contests & Whirlwyrm Crisis",
          text: "Level: 8. Glorium celebrates audacity, flair, and theatrical heroism. Locals respect bold gambits over quiet caution.\n\nHeroic Renown Mechanic: Award 'Skald's Favor' (inspiration or cheering crowd bonuses) when players deliver rousing boasts (Performance or Persuasion DC 14), attempt daring stunts, or rescue trapped villagers in style.\n\nKey NPCs: Jarl / Mead-Hall Skald (judges who earns the honor of approaching Ysgard's sea-cave portal); Rival Champions (good-natured Ysgard veterans who compete with the party to claim the biggest kill).\n\nMilestones: Slaying or banishing the alpha whirlwyrm earns the town's acclaim and unlocks the sea-cliff portal for the Mosaic Mimir.",
        },
        {
          id: "totfw-ch8-s3",
          kind: "dm-notes",
          title: "The Mead-Hall & Harbor Contests (G1–G3)",
          text: "- Area G1 (Cliffside Steps & Boasting Stone): Visitors are challenged to declare their greatest deed. Even amnesiac heroes can improvise a gripping tale about waking in the Mortuary (Performance DC 13 wins free mead and local allies).\n- Area G2 (Great Mead-Hall): Wrestling, axe-throwing, and drinking trials (Athletics or Con save DC 14). Winning at least two trials convinces the rival champions to share longboat transport.\n- Area G3 (Shattered Docks): A juvenile whirlwyrm smashes fishing skiffs and traps dockworkers on a burning pier. Rescuing the sailors (Athletics DC 14) before the pier collapses wins the harbor master's storm-harpoons.",
        },
        {
          id: "totfw-ch8-s4",
          kind: "dm-notes",
          title: "Sea-Cave Portal — The Alpha Whirlwyrm Hunt (G4–G6)",
          text: "- Area G4 (Churning Fjord): Navigating longboats through crashing whirlpools requires Water Vehicles or Athletics (DC 14) to avoid taking 2d6 bludgeoning damage on jagged reefs.\n- Area G5 (Echoing Sea-Cave): The portal to Ysgard shimmers inside a tidal cavern lit by bioluminescent runes. High tide floods the lower ledges every 2 rounds (creating difficult terrain).\n- Area G6 (Alpha Whirlwyrm Lair — Boss): A colossal crocodile-like whirlwyrm (use young dragon / giant aquatic monstrosity stats with a whirlpool breath/vortex pull, Str save DC 15) guards the gate alongside two smaller broodlings. Tactics: the whirlwyrm drags front-liners into deep water; harpoons tether it to the rocks. Victory crowns the party 'Heroes of the Day' and charges the mimir.",
        },
        {
          id: "totfw-ch8-s5",
          kind: "handout",
          title: "Handout: Skald's Challenge Verse",
          text: "HEAR THE CHALLENGE OF GLORIUM'S SHORE!\n\"No silent ghost walks Ysgard's gate,\nNo timid mouse defies their fate!\nName your deed, lift cup and blade,\nBreak the wyrm beneath the wave—\nAnd Glorium's horns shall sing your name\nThrough hall of gold and sea of flame!\"",
        },
        {
          id: "totfw-ch8-map",
          kind: "dm-notes",
          title: "ASCII Map — Glorium Fjord & Sea-Cave Portal",
          text: [
            "        N             GLORIUM — HARBOR & SEA-CAVE",
            "        ^",
            "  +-------------+     +---------------+     +-------------+",
            "  | G2 Mead     |     | G1 Boasting   |     | G3 Docks &  |",
            "  | Hall        #-----# Stone Plaza   =-----# Burning Pier|",
            "  +-------------+     +---------------+     +------#------+",
            "                                                   |",
            "  ~~~~~~~~~~~~~~~~~~~~ G4 CHURNING FJORD ~~~~~~~~~~+~~~~~~~",
            "  ~~~~~~~~~~~~~~ (Whirlpools & Longboats) ~~~~~~~~~~~~~~~~~",
            "  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~#~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "                               |",
            "                     +---------+---------+",
            "                     | G5 Tidal Ledges   |",
            "                     +---------#---------+",
            "                               |",
            "                     +---------+---------+",
            "                     | G6 Whirlwyrm Lair |  Legend: # = Path",
            "                     | & Ysgard Portal * |  = = Cliff Steps",
            "                     +-------------------+  ~ = Fjord Water",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 9 — Rigus — Eternity's Rampart (Levels 8-9)
    // =========================================================================
    {
      title: "Rigus — Eternity's Rampart",
      order: 9,
      levelRange: "8-9",
      location: "Rigus",
      description:
        "Concentric stone bastions rise like an iron wedding cake around Rigus, the grim militaristic gate-town tied to the endless battlefields of Acheron. Arriving amid martial law and a sudden cross-planar incursion, the party must cut through paranoid garrison checkpoints and hold the summit rampart to reach the Acheron gate.",
      sections: [
        {
          id: "totfw-ch9-s1",
          kind: "read-aloud",
          title: "Scene: The Tiered Bastions of Rigus",
          text: "Iron portcullises slam down in sequence as brass bugles blare across seven terraced rings of gray granite. Armored soldiers double-time along battlement walkways beneath fluttering battle standards, while iron cubes glint ominously through the storm-lit archway crowning the summit.",
        },
        {
          id: "totfw-ch9-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Martial Law & Acheron Incursion",
          text: "Level Range: 8–9. Rigus operates as an eternal war camp where civilians are merely auxiliary logistics. Generals treat every outsider as either a conscript or a spy.\n\nTactical Situation: An aggressive hobgoblin/fiendish legion from Acheron's iron cubes has breached the upper rampart, threatening to drag Rigus into Acheron if the defenders break.\n\nKey NPCs: Field Marshal / Garrison Commander (stern tactician desperate for elite shock troops); Quartermaster Sarge (trades siege gear and transit passes for intelligence); Captured Acheron Scout (knows the enemy's sapper tunnel).\n\nMilestones: Advance to level 9 after repelling the siege breach and recording Rigus's battle-forged gate in the Mosaic Mimir.",
        },
        {
          id: "totfw-ch9-s3",
          kind: "dm-notes",
          title: "Lower Rings — Checkpoints, Barracks & Sapper Tunnel (R1–R3)",
          text: "- Area R1 (Outer Star-Gate): Strict contraband inspection. Volunteering for forward reconnaissance (Persuasion DC 14) grants immediate military passes; sneaking over the wall triggers crossbows and alarm bells (Stealth DC 16).\n- Area R2 (Supply Depot & Trench): Wounded soldiers report strange metallic scraping beneath the third bastion. Investigating the cellar (Perception DC 14) uncovers a newly blasted sapper tunnel.\n- Area R3 (Sapper Tunnel): Hobgoblin devastators and rust monsters crawl up from below to undermine the inner wall. Collapsing the tunnel (Athletics DC 15 or fire/thunder damage on support timbers) saves the flank.",
        },
        {
          id: "totfw-ch9-s4",
          kind: "dm-notes",
          title: "Eternity's Rampart — Summit Siege & Acheron Gate (R4–R6)",
          text: "- Area R4 (Switchback Ramp): Narrow exposed stairs swept by ballista bolts from the upper breach (Dex save DC 14 or 3d6 piercing damage while crossing without cover).\n- Area R5 (Command Bastion): The Garrison Commander asks the party to spearhead the countercharge against the enemy war-captain holding the summit portal.\n- Area R6 (Acheron Gatehouse — Boss Fight): An Acheron warlord (hobgoblin warlord / chain-armored fiendish champion), two iron-shielded veterans, and a war-construct hold the glowing iron archway. Tactics: enemy troops lock shields in a phalanx (half-cover) and push foes off the parapet; breaking their banner shatters morale. Securing the gate lets the mimir capture Rigus's imprint.",
        },
        {
          id: "totfw-ch9-s5",
          kind: "handout",
          title: "Handout: Rigus Field Dispatch #14",
          text: "RIGUS HIGH COMMAND — PRIORITY ORDER\nCondition: RED BREACH. Acheron iron-cube vanguard has seized the Summit Arch. All irregulars and planar auxiliaries holding this chit are authorized full passage through Rings 1–6 and requisition of one healing draught from Quartermaster Stores.\n\nDirective: Break the enemy standard at Eternity's Rampart. Retreat is court-martial.",
        },
        {
          id: "totfw-ch9-map",
          kind: "dm-notes",
          title: "ASCII Map — Rigus Concentric Ramparts",
          text: [
            "        N           RIGUS — ETERNITY'S RAMPART",
            "        ^",
            "             +---------------------------------+",
            "             | R6 Summit Gate (Acheron * Boss) |",
            "             +================#================+",
            "                              |",
            "        +---------------------+---------------------+",
            "        | R5 Command Bastion  #  R4 Switchback Ramp |",
            "        +==========#==========+==========#==========+",
            "                   |                     |",
            "  +----------------+----+           +----+----------------+",
            "  | R2 Supply Depot     #-----------# R3 Sapper Tunnel    |",
            "  | (Quartermaster)     |           | (Underground Breach)|",
            "  +----------#----------+           +---------------------+",
            "             |",
            "  +----------#----------+  Legend: # = Gate/Pass  = = Rampart",
            "  | R1 Outer Star-Gate  |  * = Acheron Portal",
            "  +---------------------+  R3: Collapse tunnel  R6: Warlord",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 10 — Sylvania — Titan on the Town (Levels 9-10)
    // =========================================================================
    {
      title: "Sylvania — Titan on the Town",
      order: 10,
      levelRange: "9-10",
      location: "Sylvania",
      description:
        "Bathed in perpetual golden twilight, Sylvania is Arborea's hedonistic gate-town of endless wine, lantern-lit parades, and reckless revelry. When a colossal, over-celebrating titan crashes the festival and threatens to flatten the town—and topple it straight into Arborea—the party must outwit, soothe, or subdue the giant before the final toast.",
      sections: [
        {
          id: "totfw-ch10-s1",
          kind: "read-aloud",
          title: "Scene: Perpetual Twilight in Sylvania",
          text: "Paper lanterns bob above cobblestone lanes slick with spilled honey-wine, while satyrs, eladrin, and laughing mortals dance beneath flowering trellises. Suddenly, every goblet rattles in unison as a booming, drunken chorus shakes the rooftops—and a thirty-foot silhouette strides through the vineyard arch.",
        },
        {
          id: "totfw-ch10-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Revelry & The Titanic Problem",
          text: "Level Range: 9–10. Sylvania is the wildest, most whimsical Gate-Town—and the final piece of the seven-gate circuit.\n\nThe Crisis: A celestial-born titan (or empyrean-kin reveler) wandered through the Arborea portal seeking a worthy party. The titan's ecstatic stomping, thunderous singing, and spilled ambrosia are wrecking neighborhoods and accelerating Sylvania's slide into Arborea.\n\nMultiple Solutions: Fighting the titan head-on is perilous—reward creative approaches! Players can brew a legendary sobering draught, challenge the titan to a dramatic artistic/drinking finale, or coax them back through the Arborea gate with a grand parade.\n\nMilestones: Advance to level 10 once all seven Gate-Towns are recorded and the Mosaic Mimir unlocks its hidden Spire coordinates.",
        },
        {
          id: "totfw-ch10-s3",
          kind: "dm-notes",
          title: "Lantern District — Festival Chaos & Vintner's Clue (S1–S3)",
          text: "- Area S1 (Twilight Arch): Revelers toss flower crowns on newcomers; refusing to join a quick dance draws playful teasing (Performance DC 13 earns a free bottle of starlight vintage).\n- Area S2 (Shattered Pavilion): Locals scramble out of a crushed wine-hall. An eladrin vintner explains that the titan drank a cask of concentrated 'Ambrosia of Endless Encore' and won't stop until someone tops their performance or brews a Moon-Root Tonic.\n- Area S3 (Alchemist's Orchard): Gathering Moon-Root and calming nectar requires dodging animated topiary and tipsy satyr pranksters (Nature or Stealth DC 15).",
        },
        {
          id: "totfw-ch10-s4",
          kind: "dm-notes",
          title: "Grand Amphitheater — Handling the Titan & Arborea Gate (S4–S6)",
          text: "- Area S4 (Parade Boulevard): Collapsing lantern rigs and rolling wine barrels create dynamic terrain (Dex save DC 14 or knocked prone).\n- Area S5 (Grand Amphitheater): The titan juggles marble columns while cheering crowds egg them on. Social/Skill Path: administering the Moon-Root Tonic (Sleight of Hand DC 15) or staging an awe-inspiring musical/acrobatic finale (3 group successes at DC 15) satisfies the titan peacefully.\n- Area S6 (Arborea Gate — Showdown or Farewell): If provoked into combat, the titan (storm giant / empyrean-lite stats with thunderclap stomps) fights joyfully rather than maliciously, yielding once reduced to half HP or out-performed. Recording the Arborea gate completes the Mosaic Mimir—which flares to life and projects a glowing map toward the Spire!",
        },
        {
          id: "totfw-ch10-s5",
          kind: "handout",
          title: "Handout: Complete Mosaic Mimir Calibration",
          text: "MOSAIC MIMIR — MATRIX RESTORED (7/7 GATES LOGGED)\n\"Planar triangulation complete. Signal lock acquired on unit R04M.\nWarning: Residual corruption detected in Great Modron March sub-collective.\nDestination: The Spire of the Outlands — Rilmani enclave of Dendradis.\nNote: High-tier arcanum will degrade as proximity to the Spire increases.\"",
        },
        {
          id: "totfw-ch10-map",
          kind: "dm-notes",
          title: "ASCII Map — Sylvania Lantern Square & Amphitheater",
          text: [
            "        N          SYLVANIA — FESTIVAL QUARTER",
            "        ^",
            "  +-------------+     +---------------+     +-------------+",
            "  | S3 Alchemist|     | S2 Shattered  |     | S1 Twilight |",
            "  | Orchard     #-----# Wine Pavilion #-----# Entry Arch  |",
            "  +-------------+     +-------#-------+     +-------------+",
            "                              |",
            "                     +--------+--------+",
            "                     | S4 Parade Blvd  |  (Rolling Barrels)",
            "                     +--------#--------+",
            "                              |",
            "                     +--------+--------+",
            "                     | S5 Grand        |  Legend: # = Arch",
            "                     | Amphitheater    |  * = Arborea Gate",
            "                     | (Titan Stage)   |  S3: Moon-Root herb",
            "                     +--------#--------+  S5: Duel or encore",
            "                              |",
            "                     +--------+--------+",
            "                     | S6 Arborea *    |",
            "                     +-----------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 11 — Outlands Explorations (Levels 9-10)
    // =========================================================================
    {
      title: "Outlands Explorations",
      order: 11,
      levelRange: "9-10",
      location: "Outlands",
      description:
        "Before plunging into the magic-deadening shadow of the Spire, the party navigates the wondrous and perilous hinterlands of the Outlands aboard Iedcaru. Between strange planar landmarks—from the Dwarven Mountain and the ominous Caverns of Thought to the Mausoleum of Chronepsis—the heroes cross paths with the enigmatic time dragon Renesnuprah, whose non-linear warnings tie directly to their multiversal glitch.",
      sections: [
        {
          id: "totfw-ch11-s1",
          kind: "read-aloud",
          title: "Scene: Shifting Horizons of the Hinterlands",
          text: "As Iedcaru strides spireward across bronze-colored grasslands, the sky fractures into ribbons of amber and violet. Distant peaks float gently above mist-veiled valleys, and ahead on a solitary basalt tor, a dragon whose scales shimmer like hourglass sand regards your castle as though she has already met you tomorrow.",
        },
        {
          id: "totfw-ch11-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Sandbox Landmarks & Renesnuprah",
          text: "Level Range: 9–10. Use this chapter as a modular planar travel montage bridging the Gate-Towns and the Spire.\n\nKey NPC — Renesnuprah ('Reenee'): An adult time dragon dwelling near the Mausoleum of Chronepsis. Because she perceives past, present, and future simultaneously, she speaks fondly of deeds the party has not yet performed—and warns them that their fractured incarnations are ripples from a cosmic theft.\n\nGift of Time: Earning Renesnuprah's trust (honesty, curiosity, or aiding her against temporal scavengers) yields a luminous Time Dragon Scale or temporal charm that later helps stabilize the heroes in the Spire and the level-17 finale.\n\nMilestones: Party should be solidly level 10 and equipped with Spire-ready mundane/low-magic contingency gear before entering Chapter 12.",
        },
        {
          id: "totfw-ch11-s3",
          kind: "dm-notes",
          title: "Outlands Landmarks — Dwarven Mountain & Caverns of Thought (O1–O3)",
          text: "- Area O1 (Spireward Trade Way): Wandering planar merchants (githzerai, bariaurs, and mercanes) warn that Shemeshka's bounty hunters are scouring the plains for Iedcaru. Good spot to buy silvered weapons, potions, and mundane climbing gear that still work near the Spire.\n- Area O2 (Dwarven Mountain Outpost): Subterranean forge-halls honoring Vergadain and Dumathoin. Dwarven scouts offer safe anchorage and lore about tunnels bordering Gzemnid's Realm—warning never to dig too close to the Caverns of Thought.\n- Area O3 (Edge of the Caverns of Thought): Psychic static hums from purple fungal sinkholes bordering Ilsensine's domain (Wis save DC 15 or suffer brief telepathic disorientation). A stranded modron straggler here drops a brass cipher confirming R04M fled toward the Spire's base.",
        },
        {
          id: "totfw-ch11-s4",
          kind: "dm-notes",
          title: "Mausoleum of Chronepsis — Renesnuprah & Temporal Ambush (O4–O6)",
          text: "- Area O4 (Hall of Hourglasses): Silent obsidian arches surrounding the Mausoleum of Chronepsis. Footsteps echo slightly before they are taken.\n- Area O5 (Renesnuprah's Perch): The time dragon tests the party's resolve with a riddle about memory and identity. She reveals that the heroes' true, far more powerful selves were shattered and hidden away by a greedy planar broker in Sigil.\n- Area O6 (Temporal Rift Ambush): A hunting pack of Shemeshka's yugoloth trackers (nycaloth and mezzoloths) or a rogue star-spawn entity attacks to seize the calibrated mimir. Tactics: shimmering time-pockets grant haste to creatures inside them (DC 14 Arcana to exploit); Renesnuprah observes or lends a single temporal nudge before vanishing into another century.",
        },
        {
          id: "totfw-ch11-s5",
          kind: "handout",
          title: "Handout: Renesnuprah's Temporal Note",
          text: "INSCRIBED ON A WARM, HOURGLASS-TINTED SCALE\n\"You have already survived the Spire, though you have not yet climbed it. Remember three things when the fox smiles:\n1. Your shadows are heavier than your bodies—claim what was locked behind platinum.\n2. The marching brass listens to truth, not tyranny.\n3. When the spiral breathes poison, summon the hours you left behind.\"",
        },
        {
          id: "totfw-ch11-map",
          kind: "dm-notes",
          title: "ASCII Map — Outlands Hinterlands & Spire Approach",
          text: [
            "        N            OUTLANDS HINTERLANDS (SPIREWARD)",
            "        ^",
            "                      +-------------------+",
            "                      |   THE SPIRE  *    | (Ch 12)",
            "                      +---------#---------+",
            "                                |",
            "  +---------------+     +-------+-------+     +---------------+",
            "  | O2 Dwarven    |     | O4-O5 Chronep.|     | O3 Caverns of |",
            "  | Mountain      #-----# Mausoleum     #-----# Thought Rim   |",
            "  | (Trade/Gear)  |     | (Renesnuprah) |     | (Psychic Fog) |",
            "  +---------------+     +-------#-------+     +---------------+",
            "                                |",
            "                        +-------+-------+",
            "                        | O1 Trade Way  |  Legend: # = Route",
            "                        | & O6 Ambush   |  * = Spire Base",
            "                        +---------------+  O5: Time Dragon",
            "                        (From Gate-Towns)  O6: Yugoloth raid",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 12 — Secrets of the Spire (Level 10)
    // =========================================================================
    {
      title: "Secrets of the Spire",
      order: 12,
      levelRange: "10",
      location: "Spire of the Outlands",
      description:
        "Approaching the infinite needle of the Spire strips away arcane and divine magic ring by ring. Inside the subterranean enclave of Dendradis, the neutral rilmani custodians grant the party an audience and lead them to the hiding place of the runaway modron R04M—unveiling Shemeshka's plot to corrupt the Great Modron March and revealing the truth behind the party's fractured memories.",
      sections: [
        {
          id: "totfw-ch12-s1",
          kind: "read-aloud",
          title: "Scene: Beneath the Infinite Spire",
          text: "The Spire rises straight into oblivion, too vast for the eye to measure. Enchanted blades dim to dull steel and familiar cantrips fizzle like damp sparks as silent, metallic-skinned figures—clad in burnished copper and aurum—emerge from a cleft in the pale stone to bar your path.",
        },
        {
          id: "totfw-ch12-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Anti-Magic Rings & The Rilmani",
          text: "Level: 10. The Spire's magic suppression is the signature tactical challenge here—telegraph it clearly so spellcasters plan around consumables, martial tactics, and positioning.\n\nSpire Suppression Rings: As the party moves closer to the base, highest-level spells fail first (9th-level down to 1st-level, then magic items, leaving only innate class grit and mundane steel at the core). Inside Dendradis's carved sanctuaries, the rilmani maintain balanced pockets where low-tier magic (up to 3rd level) works reliably.\n\nKey NPCs: Aurumach & Ferrumach Rilmani (guardians of cosmic neutrality who distrust both Shemeshka and planar extremists); R04M (the anxious, glitching monodrone/hierarch refugee carrying the true record of the corrupted Modron March).\n\nMilestones: Rescuing/debriefing R04M and obtaining a Platinum Razorleaf Chip launches the assault on Fortune's Wheel in Chapter 13.",
        },
        {
          id: "totfw-ch12-s3",
          kind: "dm-notes",
          title: "Spire Cleft & Dendradis — Rilmani Trials (P1–P3)",
          text: "- Area P1 (Null-Magic Threshold): Iedcaru must halt outside the suppression ring (its arcane legs seize if driven closer). The party continues on foot across pale chalk flats.\n- Area P2 (Gates of Dendradis): Two ferrumach sentinels demand the party justify disturbing the Balance. Presenting the calibrated Mosaic Mimir and explaining the seven Gate-Towns (Persuasion or History DC 15) earns escorted entry.\n- Area P3 (Hall of Scales): An aurumach rilmani weighs the party's intentions. Any character who lies feels the chamber's scales tip audibly (Insight/Deception DC 17). Satisfied, the rilmani reveal they have been sheltering R04M from fiendish assassins.",
        },
        {
          id: "totfw-ch12-s4",
          kind: "dm-notes",
          title: "R04M's Sanctuary — The Truth & Fiendish Raid (P4–P6)",
          text: "- Area P4 (R04M's Alcove): R04M links with the Mosaic Mimir and projects the shocking truth: a contingent of the Great Modron March became trapped in Gzemnid's Realm (Tyrant's Spiral), where Shemeshka's agents poisoned their logic to destabilize the multiverse—and when the party's original high-level selves tried to stop her, Shemeshka shattered their memories and locked them inside her Platinum Rooms.\n- Area P5 (Spire Crevasse Ambush): Yugoloth infiltrators (arcanaloth lieutenant or nycaloths with mundane weapons adapted for the Spire) breach Dendradis to silence R04M. Tactics: remind players which spells are suppressed; use elevation, shoves, and rilmani allies.\n- Area P6 (The Platinum Chip): R04M hands over a stolen Platinum Razorleaf Chip and opens a one-way Spire conduit straight back to Sigil's Fortune's Wheel.",
        },
        {
          id: "totfw-ch12-s5",
          kind: "handout",
          title: "Handout: R04M's Decrypted Log & Platinum Chip",
          text: "UNIT R04M — PRIORITY BROADCAST TO PRIMUS (UNSENT)\n\"Hexton X01 and March Detachment 9 remain trapped inside Tyrant's Spiral (Gzemnid's Realm). Arcanaloth agent 'Shemeshka' is feeding fiendish axioms into their collective. Note: Four/Five high-tier mortal witnesses intervened and were subjected to memory excision. Vault location: Fortune's Wheel — Platinum Rooms. Access key attached.\"\n\n[Item Gained: One gleaming Platinum Razorleaf Chip, icy to the touch.]",
        },
        {
          id: "totfw-ch12-map",
          kind: "dm-notes",
          title: "ASCII Map — Dendradis Enclave Inside the Spire",
          text: [
            "        N            DENDRADIS (SPIRE INTERIOR)",
            "        ^",
            "                 +-------------------------+",
            "                 | P6 Spire Conduit *      |",
            "                 | (Return -> Sigil)       |",
            "                 +------------#------------+",
            "                              |",
            "  +-------------+     +-------+-------+     +-------------+",
            "  | P4 R04M's   |     | P3 Hall of    |     | P5 Crevasse |",
            "  | Sanctuary   #-----# Scales        #-----# Breach      |",
            "  | (Truth Log) |     | (Aurumach)    |     | (Yugoloths) |",
            "  +-------------+     +-------#-------+     +-------------+",
            "                              |",
            "                      +-------+-------+",
            "                      | P2 Dendradis  |  Legend: # = Arch",
            "                      | Gate (Rilmani)|  * = Sigil Portal",
            "                      +-------#-------+  P1: Magic weakens",
            "                              |          P4: Meet R04M",
            "                 [ P1 Null-Magic Ring ]  (Iedcaru waits)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 13 — Behind the Wheel (Level 10)
    // =========================================================================
    {
      title: "Behind the Wheel",
      order: 13,
      levelRange: "10",
      location: "Beyond the Spire",
      description:
        "Armed with a Platinum Razorleaf Chip, the party returns to Fortune's Wheel and ascends into the mythic Platinum Rooms—a demiplanar VIP sanctum where cosmic powers wager on the fate of planes. Navigating lethal house traps, rigged gauntlets, and Shemeshka's personal guard, the heroes confront the arcanaloth mastermind and shatter her memory vault to reclaim their true level-17 selves.",
      sections: [
        {
          id: "totfw-ch13-s1",
          kind: "read-aloud",
          title: "Scene: Stepping into the Platinum Rooms",
          text: "The silver elevator doors part onto a star-strewn rotunda suspended above a spinning brass cosmos. Platinum filigree gleams along floating bridges, masked planar lords lay down glowing soul-tokens as wagers, and at the heart of the vault, five crystalline prisms pulse with memories that feel unmistakably like your own.",
        },
        {
          id: "totfw-ch13-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Heist Stakes & The Level-17 Awakening",
          text: "Level: 10 (leaping dramatically to Level 17 at chapter's end!). Prepare players in advance so they have their restored 17th-level character sheets ready for the climactic transformation.\n\nTone: High-roller planar heist meets psychological reckoning. The Platinum Rooms exist in a pocket demiplane tethered behind Fortune's Wheel.\n\nKey NPCs: Shemeshka the Marauder (arcanaloth crime lord; ruthless, vain, and brilliantly prepared with escape contingencies); Colcook / Vault Wardens (fiendish bouncers and golems); High-Roller Patrons (fiends, celestials, and lich-brokers who care only about their bets unless provoked).\n\nMilestones: Breaking Shemeshka's memory prisms restores the heroes' true identities and advances the entire party to level 17 for Chapter 14!",
        },
        {
          id: "totfw-ch13-s3",
          kind: "dm-notes",
          title: "The Platinum Promenade & Rigged Gauntlets (B1–B3)",
          text: "- Area B1 (Platinum Lift & Reception): Presenting the Platinum Razorleaf Chip grants entry without immediate alarm—until Shemeshka's divinations recognize the party (gives 10 minutes of free scouting).\n- Area B2 (High-Stakes Tables): Powerful outsiders gamble over planar futures. Listening in (Perception DC 15) reveals Shemeshka is taking bets on whether the Great Modron March will collapse into chaos.\n- Area B3 (The Hall of Mirrors & Glitch Trap): Arcane mirrors reflect each hero's alternate incarnations and fire psychic lances if crossed carelessly (Investigation DC 15 to spot the safe path; Wis save DC 16 or 4d8 psychic damage and forced incarnation flicker).",
        },
        {
          id: "totfw-ch13-s4",
          kind: "dm-notes",
          title: "Shemeshka's Vault — Boss Confrontation & Memory Restoration (B4–B6)",
          text: "- Area B4 (Vault Antechamber): Guarded by an iron golem or two yugoloth bodyguards and a warded lock (Thieves' Tools or Arcana DC 17).\n- Area B5 (The Memory Vault — Boss Fight): Shemeshka the Marauder awaits beside the suspended Memory Prisms, flanked by a nycaloth and arcane turrets. Tactics: Shemeshka opens with Chain Lightning, Counterspell, and teleportation across floating dais platforms, trying to negotiate a new deal if pressed below half HP.\n- Area B6 (Shattering the Prisms): Each prism has AC 15, 25 HP (or unlocks via Arcana DC 16). As the prisms break, golden light floods the room—merging the glitch incarnations back into each hero's true, legendary Level-17 form! Shemeshka flees via contingency portal, leaving the way open to Gzemnid's Realm.",
        },
        {
          id: "totfw-ch13-s5",
          kind: "handout",
          title: "Handout: Restored Memory Shard",
          text: "MEMORY RESTORATION — FRAGMENT RECLAIMED\nThe haze snaps away in a blinding rush of clarity. You remember who you truly were before the Mortuary: seasoned 17th-level planewalkers who uncovered Shemeshka's conspiracy to hijack the Great Modron March inside Gzemnid's Realm. When you cornered her, she rigged a temporal trap to fracture your souls into weaker echoes. Now the glitch ends—and the multiverse remembers your names.",
        },
        {
          id: "totfw-ch13-map",
          kind: "dm-notes",
          title: "ASCII Map — The Platinum Rooms & Memory Vault",
          text: [
            "        N           PLATINUM ROOMS (DEMIPLANE VAULT)",
            "        ^",
            "                  +-------------------------+",
            "                  | B6 Memory Prisms *      |",
            "                  | (Level-17 Awakening)    |",
            "                  +------------#------------+",
            "                               |",
            "                  +------------+------------+",
            "                  | B5 Shemeshka's Sanctum  | (Boss Fight)",
            "                  |    (Floating Platforms) |",
            "                  +------------#------------+",
            "                               |",
            "  +-------------+     +--------+--------+     +-------------+",
            "  | B2 VIP      |     | B4 Vault        |     | B3 Hall of  |",
            "  | High-Roller #-----# Antechamber     #-----# Mirrors     |",
            "  | Tables      |     | (Golem Guard)   |     | (Glitch Trap|",
            "  +------#------+     +-----------------+     +-------------+",
            "         |",
            "  +------=------+  Legend: # = Warded Door  = = Platinum Lift",
            "  | B1 Lift Pad |  * = Restored Memory Prisms -> Ch 14",
            "  +-------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 14 — Echoes of Delusion (Level 17)
    // =========================================================================
    {
      title: "Echoes of Delusion",
      order: 14,
      levelRange: "17",
      location: "Multiverse",
      description:
        "Restored to their full 17th-level might, the heroes descend into Tyrant's Spiral—the shifting, gas-choked caverns of Gzemnid's Realm beneath the Outlands—where the lost contingent of the Great Modron March led by Hexton X01 has been twisted by fiendish lies. Confronting planar horrors, temporal echoes, and the corrupted modron vanguard, the party's final choice uploads a new truth to Mechanus and reshapes the cosmic balance of the multiverse.",
      sections: [
        {
          id: "totfw-ch14-s1",
          kind: "read-aloud",
          title: "Scene: Descent into Tyrant's Spiral",
          text: "Ribbons of luminescent emerald vapor coil through a colossal corkscrew cavern where gravity tilts along sculpted stone eye-stalks. Far below, hundreds of brass-plated modrons march in jagged, frantic circles around a blazing rift—their mechanical chorus fractured into overlapping shouts of chaos, tyranny, and doubt.",
        },
        {
          id: "totfw-ch14-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Level-17 Scale & Multiversal Ending",
          text: "Level: 17. Let the players revel in their tier-4 abilities—9th-level spells, legendary gear, and epic planar stakes.\n\nRegional Hazard — Gzemnid's Gases: Shifting clouds of obscuring, illusory, and toxic vapor drift through Tyrant's Spiral (Con save DC 17 against poison/hallucination pockets; Gust of Wind or Heroes' Feast provides huge value).\n\nKey Entities: Hexton X01 (the corrupted modron commander whose warped report could destabilize Mechanus); R04M (brave ally carrying the Mosaic Mimir's pure Gate-Town records); Renesnuprah (the time dragon can answer the call of her gifted scale to aid in the climax); Residual Shemeshka / Gzemnid guardians.\n\nThe Final Choice: After defeating the corruption, the party chooses what report R04M and the Mosaic Mimir transmit to Primus—tilting the multiverse toward Law, Chaos, Balance, or Mortal Agency.",
        },
        {
          id: "totfw-ch14-s3",
          kind: "dm-notes",
          title: "Tyrant's Spiral — Gas Caverns & Beholder Sentinels (T1–T3)",
          text: "- Area T1 (The Corkscrew Rim): Gravity shifts gently along curved walkways (Athletics or Acrobatics DC 15 to sprint across inverted arches). Illusory walls hide sheer 100-foot drops (True Seeing or Investigation DC 17).\n- Area T2 (Hall of Obscured Eyes): Gzemnid's cultists, a death tyrant or beholder overseer, and corrupted pentadrones patrol the fumes. Tactics: the beholder sweeps its antimagic cone over hovering casters while keeping cover behind gas vents.\n- Area T3 (Glitch Echo Chamber): Unstable reality pockets summon hostile temporal reflections or grant allies a free glitch-heal (1/encounter) if they embrace their former incarnations.",
        },
        {
          id: "totfw-ch14-s4",
          kind: "dm-notes",
          title: "The March Nexus — Final Showdown & Cosmic Upload (T4–T6)",
          text: "- Area T4 (Bridge of Brass Gears): Stranded modrons block the approach, confused by contradictory orders. R04M can broadcast a stabilization pulse while the party holds off fiendish handlers (ultroloth and nycaloth shock troops).\n- Area T5 (Nexus of Tyrant's Spiral — Final Boss): Corrupted Hexton X01 (ascendant hierarch construct with lair actions that warp gravity and fire reality-glitch rays, save DC 18) and an infernal/fiendish puppet-master conduit defend the corrupted beacon. Tactics: each round, players can either hammer the boss or channel the Mosaic Mimir into three relay pylons (Arcana or Persuasion DC 17) to purge the fiendish axioms.\n- Area T6 (The Great Upload & Epilogue): Once the corruption breaks, Primus's golden light opens a rift to Mechanus. The party speaks their final verdict on the multiverse's nature into the mimir, healing the Glitch permanently and cementing their legend across Sigil and the Outer Planes.",
        },
        {
          id: "totfw-ch14-s5",
          kind: "handout",
          title: "Handout: Primus's Final Query (Multiversal Choice)",
          text: "MECHANUS UPLINK ESTABLISHED — DIRECTIVE REQUESTED\n\"Mosaic Mimir verified. Great Modron March Detachment 9 recovered.\nMortal Witnesses: Your journey spanned seven gates, the Spire, and the Wheel. State your final testimony to calibrate the cosmic ledger:\n- Uphold Pure Balance (preserve the Outlands and the Rilmani Accord)\n- Champion Ordered Law (reinforce Mechanus and civic stability)\n- Embrace Wild Freedom (empower Chaos and mortal unpredictability)\n- Forge a New Path (rewrite the Wheel in your own image)\"",
        },
        {
          id: "totfw-ch14-map",
          kind: "dm-notes",
          title: "ASCII Map — Tyrant's Spiral (Gzemnid's Realm)",
          text: [
            "        N            TYRANT'S SPIRAL (FINAL CLIMAX)",
            "        ^",
            "  +---------------------------------------------------+",
            "  | T1 Corkscrew Rim (Tilted Gravity & Illusions)     |",
            "  +-------------------------#-------------------------+",
            "                            |",
            "  +---------------+   ~~~~~~+~~~~~~   +---------------+",
            "  | T2 Hall of    |~~~ Gas Caverns ~~~| T3 Glitch     |",
            "  | Obscured Eyes #~~~~~~~~~~~~~~~~~~~# Echo Chamber  |",
            "  | (Beholder)    |                   | (Time Rift)   |",
            "  +---------------+                   +-------#-------+",
            "                                              |",
            "  +---------------+                   +-------+-------+",
            "  | T6 Mechanus   |                   | T4 Bridge of  |",
            "  | Uplink Rift * |                   | Brass Gears   |",
            "  +-------#-------+                   +-------#-------+",
            "          |                                   |",
            "  +-------+-----------------------------------+-------+",
            "  | T5 March Nexus — Corrupted Hexton X01 & 3 Pylons  |",
            "  +---------------------------------------------------+",
            "  Legend: # = Passage  ~ = Toxic Gas  * = Primus Upload Rift",
          ].join("\n"),
        },
      ],
    },
  ];
}
