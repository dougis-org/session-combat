import type { TemplateChapter } from "../../types";

/**
 * Full 13-chapter DM guide structure for Keys from the Golden Vault (KftGV).
 * Preserves exact canonical order (1-13), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function goldenVaultChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — The Murkmire Malevolence (Level 1)
    // =========================================================================
    {
      title: "The Murkmire Malevolence",
      order: 1,
      levelRange: "1",
      location: "Murkveil Museum",
      description:
        "Disgraced scholar Dr. Cassee Dannell warns the Golden Vault that the prized 'Murkmire Stone'—slated for unveiling at the Murkveil Museum's midnight gala—is actually a dormant eldritch egg about to hatch. The crew must case the exhibits by day, slip through evening gala security, bypass alarms and patrolling museum guards, and extract the egg before its midnight awakening.",
      sections: [
        {
          id: "kftgv-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Midnight Gala at Murkveil Museum",
          text: "Gaslamps flicker against the carved limestone colonnade of the Murkveil Museum as carriages disgorge velvet-clad patrons onto rain-slick marble steps. Inside the soaring rotunda, string music drifts past fossilized ribcages and glass vitrines. Somewhere on the upper floor, beneath a velvet shroud, a fist-sized emerald-veined stone pulses with a slow, wet heartbeat no curator cares to hear.",
        },
        {
          id: "kftgv-ch1-s2",
          kind: "dm-notes",
          title: "Golden Vault Brief, Casing & Infiltration Routes",
          text: "Starting Level: 1. Golden Vault Delivery: A brass music box plays a three-note chime when unlocked with a golden key, projecting Dr. Cassee Dannell's urgent plea. She explains the Murkmire Stone is an eldritch egg that will hatch at midnight, unleashing a lethal predator into the crowded gala.\n\nDaytime Casing (Hours Before Gala): Encourage players to tour the public wings before sunset. Perception DC 12 spots skylight latches above the Gem Hall (M6) and a ground-floor coal chute behind the Courtyard (M1). Investigation DC 13 at the ticket desk reveals guard shift rotations happen on the half-hour.\n\nKey NPCs:\n- Dr. Cassee Dannell: Anxious academic waiting in a nearby teahouse with a lead-lined satchel to safely dampen the egg's psychic tremors.\n- Curator Alda Arnn: Pompous museum director obsessed with gala prestige; dismisses safety warnings unless confronted with overwhelming proof (Persuasion DC 18).\n- Infiltration Options: (1) Forged gala invitations (Deception DC 13) through the Grand Rotunda (M2); (2) Bribed catering staff (25 gp or Persuasion DC 12) via the Service Alley (M4); (3) Rooftop skylight entry (Athletics DC 12, Thieves' Tools DC 13) directly above the Upper Gallery (M6).",
        },
        {
          id: "kftgv-ch1-s3",
          kind: "handout",
          title: "Handout: Golden Vault Briefing & Museum Shift Note",
          text: "GOLDEN VAULT DISPATCH — KEY #01\nTarget: The 'Murkmire Stone' (Emerald-veined ovoid, ~8 lbs, warm to the touch).\nDeadline: Extraction before the stroke of midnight.\n\nCasing Notes from Inside Contact:\n- Front Rotunda guards rotate every 30 minutes (2 guards on floor, 2 in Security Office M5).\n- The Attic Skylight above the Gem Hall is latched from inside—a thin wire or mage hand slips it cleanly.\n- Do NOT shatter the Murkmire vitrine without disabling the copper wire under the plinth; it triggers a brass bell in M5.\n- Deliver the egg intact to Dr. Dannell at the Lantern & Leaf Teahouse.",
        },
        {
          id: "kftgv-ch1-s4",
          kind: "dm-notes",
          title: "Ground Floor & Security — Rotunda, Fossil Hall & Office (M1–M5)",
          text: "- Area M1 (Courtyard & Coal Chute): Wrought-iron fence (Athletics DC 11 to scale). Two museum guards patrol clockwise every 10 minutes. A rusted coal grate (Thieves' Tools DC 12) drops quietly into the basement boiler corridor leading to M4.\n- Area M2 (Grand Rotunda): Bustling gala crowd of 30+ nobles and servers. Disguised PCs blend in easily (Deception or Performance DC 11). Creating a social distraction (spilled wine, minor illusion, or loud art critique) draws 1–2 guards away from the grand staircase for 5 minutes.\n- Area M3 (Fossil Hall): Dimly lit wing with towering skeletons providing half-cover for Stealth (DC 12 against roving guards). A loose floorboard near the mammoth display squeaks loudly unless spotted (Perception DC 13).\n- Area M4 (Service Kitchen & Dumbwaiter): Harried caterers pay little mind to anyone wearing an apron. A creaky dumbwaiter shaft (Athletics DC 12 or Stealth DC 13) connects directly to the upper-floor restoration closet beside M6.\n- Area M5 (Security Office): Houses the shift roster, master brass keyring (unlocks all display cases and attic doors), and the alarm bell wire terminus. Two off-duty guards play cards here; disabling the bell wire takes Thieves' Tools DC 12.",
        },
        {
          id: "kftgv-ch1-s5",
          kind: "dm-notes",
          title: "Upper Gallery, Murkmire Stone, Complications & Escape (M6–M8)",
          text: "- Area M6 (Gem & Relic Gallery): Velvet ropes surround the central Murkmire plinth. An arcane glyph / copper alarm wire rings M5 if the glass lid is lifted without disarming it (Investigation DC 12 to spot, Thieves' Tools or Arcana DC 13 to bypass). Swapping in a painted river stone buys 20 minutes before Curator Arnn notices.\n- Area M7 (Curator's Study): Locked oak door (Thieves' Tools DC 14). Holds Dr. Dannell's confiscated field notes confirming the egg's midnight hatch window, plus a small petty-cash strongbox (75 gp and a potion of healing).\n- Area M8 (Attic & Skylights): Dusty rafters overlooking M6 (20 ft. drop; rope makes descent automatic). A dormant Murkmire Relic Guardian (animated stone sentinel bound to the exhibit) stirs if an alarm sounds or the stone is lifted recklessly.\n- Complication — Midnight Tremors: At 11:45 PM, the stone emits a 15-ft. psychic pulse (WIS save DC 11 or frightened 1 round). If the alarm trips, 4 museum guards converge while the Relic Guardian blocks the stairs.\n- Escape & Rewards: Delivering the egg to Dr. Dannell before midnight lets her seal it in stasis. Rewards: 150 gp from the Golden Vault, a spell scroll of silence or disguise self, and advancement to level 2.",
        },
        {
          id: "kftgv-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Murkveil Museum (Ground & Upper)",
          text: [
            "       N        MURKVEIL MUSEUM (Ground & Upper)        # = Door",
            "       ^                                                = = Stairs",
            "  GROUND FLOOR                   UPPER FLOOR            * = Target",
            "  +-------+-------+-------+      +-------+-------+------+",
            "  | M3    # M2    # M5    |      | M7    # M6 *  # M8   |",
            "  |Fossil | Grand |Secur. |      |Curator|  Gem  |Attic |",
            "  | Hall  |Rotunda|Office |      | Study |Gallery|Sky-  |",
            "  +---#---+  ===  +---#---+      +-------+  ===  |light |",
            "  | M4    #       # M1    |              | Landing      |",
            "  |Service| Entry |Court- |              +--------------+",
            "  |Kitchen| Steps | yard  |",
            "  +-------+---#---+-------+   Legend: M1 = Coal Chute / Fence",
            "                               M4 = Dumbwaiter to M6   M5 = Alarm Bell",
            "                               M6 * = Murkmire Stone Plinth & Guardian",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Stygian Gambit (Level 2)
    // =========================================================================
    {
      title: "The Stygian Gambit",
      order: 2,
      levelRange: "2",
      location: "Nine Hells Casino",
      description:
        "Swindled co-founder Verity Kye hires the Golden Vault to rob the lavish, infernal-themed Nine Hells Casino carved into a river cavern by her treacherous former partner, Quentin Togglepocket. The crew must infiltrate the high-stakes floor during a major tournament, exploit back-of-house staff weaknesses, crack the subterranean river vault, and steal the prized trophy statuette to ruin Quentin's reputation.",
      sections: [
        {
          id: "kftgv-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Velvet and Brimstone on the Gaming Floor",
          text: "Crimson velvet drapes hang from jagged stalactites above the subterranean river, framing tiered balconies carved to mimic the Nine Hells. Brass braziers perfume the cavern with cinnamon and sulfur while red-coated imp dealers snap bone cards across obsidian tables. Behind one-way obsidian mirrors, unseen eyes track every gold chip that hits the felt.",
        },
        {
          id: "kftgv-ch2-s2",
          kind: "dm-notes",
          title: "Golden Vault Brief, Casino Layout & Key NPCs",
          text: "Starting Level: 2. Client: Verity Kye, who designed the Nine Hells Casino's vault before tiefling impresario Quentin Togglepocket forged her out of the deed. She wants the obsidian-and-gold Stygian Trophy stolen from the Vault (C6) during tonight's Three-Dragon Ante championship—humiliating Quentin and triggering a default clause in his backers' loan.\n\nKey NPCs:\n- Quentin Togglepocket: Flashy tiefling owner who circles the Avernus Lounge (C1) glad-handing high rollers. Carries a silver signet key to his Office (C5) and a coded ledger.\n- Caress (Head Bartender / Disgruntled Staff): Overworked and underpaid; Persuasion DC 12 plus 30 gp convinces her to leave the Laundry/Spa service door (C3) propped open and reveal that guards drink spiked cider at 11 PM.\n- Imp Dealers & Stygian Croupier: Three invisible-capable imp dealers watch the tables for cheaters (Passive Perception 13) and summon two casino guards if a brawl starts.\n\nInfiltration Angles: (1) Buy into the tournament (50 gp stake) to win VIP access to the upper balcony; (2) Pose as laundry/spa contractors via the river dock (C3); (3) Swim or boat through the subterranean spillway gate (Athletics DC 13, Thieves' Tools DC 14) directly below the Vault (C6).",
        },
        {
          id: "kftgv-ch2-s3",
          kind: "handout",
          title: "Handout: Verity Kye's Vault Notes & Floor Rumors",
          text: "VERITY'S SCRIBBLED NAPKIN (Sealed Inside Golden Vault Envelope)\n1. Quentin's vanity is his weak spot—if a player hits a hot streak at the VIP table, he leaves his office to gloat personally.\n2. The obsidian wall mirrors in the Avernus Lounge are ONE-WAY glass backing onto the Security Corridor (C4).\n3. Vault (C6) lock requires BOTH a physical brass cylinder key (kept in Quentin's office desk or on his hip) AND the spoken passphrase—he always uses his favorite horse or his own middle name.\n4. Do not trust the imp dealers; they smell forged chips from ten feet away.",
        },
        {
          id: "kftgv-ch2-s4",
          kind: "dm-notes",
          title: "Public Floor & Back-of-House — Lounge, Spa & Mirrors (C1–C4)",
          text: "- Area C1 (Avernus Gaming Floor): Packed with gamblers, cocktail servers, and rigged dice tables (Insight or Perception DC 13 detects loaded brass dice). Winning two consecutive rounds (Gaming Set or Sleight of Hand DC 13) draws Quentin out of C5 for 15 minutes.\n- Area C2 (VIP Styx Balcony): Guarded by two bouncers checking golden chips. Overlooks the main cavern and connects via a staff curtain to the Security Corridor (C4).\n- Area C3 (Brimstone Spa & Laundry): Steam-filled back-of-house rooms. Spare red-and-black staff uniforms hang in unlocked lockers (grants advantage on Deception checks in corridors). A narrow drainage grate opens onto the underground river ledge.\n- Area C4 (One-Way Mirror Corridor): A 5-foot-wide observation hall running behind C1. One bored guard monitors the floor; a brass speaking tube links to Quentin's Office (C5). Sneaking through requires Stealth DC 12.",
        },
        {
          id: "kftgv-ch2-s5",
          kind: "dm-notes",
          title: "Quentin's Office, River Vault, Boss Fight & Escape (C5–C6)",
          text: "- Area C5 (Quentin's Office): Locked door (Thieves' Tools DC 13) with a poisoned needle trap on the desk drawer (Investigation DC 13, disarm DC 13; 2d4 poison damage, CON save DC 12 half). Inside: the Vault cylinder key, a ledger proving Quentin rigged the tournament, and a framed portrait hiding the passphrase ('ASMODEUS WEPT').\n- Area C6 (The Stygian Vault): Reinforced iron door (cylinder key + passphrase, or Thieves' Tools DC 17 + Arcana DC 14 to suppress the alarm glyph). Inside sits the Stygian Trophy (15 lbs) on a pressure-sensitive velvet cushion (Sleight of Hand DC 13 to swap weights), plus 400 gp in stacked casino chips.\n- Complication — Rigged Floor Lockdown: If the alarm rings, the Stygian Croupier seals the cavern lifts and unleashes 3 imp dealers and 2 casino guards. Imps turn invisible to ambush lone scouts; focus fire breaks their morale quickly.\n- Escape & Rewards: Fleeing via the underground river skiff moored behind C3 bypasses the front lifts entirely. Rewards: 250 gp from Verity Kye, a deck of marked lucky cards (grants +1 to one Gaming Set check/day), and advancement to level 3.",
        },
        {
          id: "kftgv-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Nine Hells Casino (Cavern Complex)",
          text: [
            "       N         NINE HELLS CASINO (Subterranean)       # = Door",
            "       ^                                                = = Stairs",
            "  ~~~~~~~~~~~~~ UNDERGROUND RIVER ~~~~~~~~~~~~~         ~ = Water",
            "         | (Skiff Dock)           | (Spillway)          * = Target",
            "  +------+------+         +-------+-------+",
            "  | C3          |         | C6 *          |",
            "  | Spa &       #=========+ Stygian Vault |",
            "  | Laundry     |         | (Pressure Pad)|",
            "  +------#------+         +-------#-------+",
            "         |                        |",
            "  +------+------------------------#-------+",
            "  | C4  One-Way Mirror Security Corridor  |",
            "  +------#------------------------#-------+",
            "  | C1            # C2            | C5    |  Legend:",
            "  | Avernus Floor | VIP Balcony   |Quentin|  C1 = Gaming Tables",
            "  | (Imp Dealers) |   ===         |Office |  C3 = Staff Uniforms",
            "  +-------#-------+---------------+-------+  C6 * = Trophy Statuette",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Reach for the Stars (Level 3)
    // =========================================================================
    {
      title: "Reach for the Stars",
      order: 3,
      levelRange: "3",
      location: "Observatory",
      description:
        "Astronomer Markos Delphi has fallen under the psychic thrall of the Far Realm entity Krokulmar and is using a forbidden grimoire—the Celestial Codex—alongside a star-metal meteorite to open a rift atop his secluded observatory estate. A prior Golden Vault crew vanished inside; the party must brave the reality-warped manor, recover the Codex and meteorite, and survive the star spawn stirring in the dome.",
      sections: [
        {
          id: "kftgv-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Constellations Bleeding Through the Dome",
          text: "Jagged lightning forks across a violet sky that has no business hanging over this quiet wooded ridge. The brass dome of Delphi Observatory groans as its shutter grinds open toward an unfamiliar cluster of green stars. Every window in the manor glows with shifting indigo light, and the gravel drive hums beneath your boots like a plucked harp string.",
        },
        {
          id: "kftgv-ch3-s2",
          kind: "dm-notes",
          title: "Golden Vault Brief, Far Realm Warping & Missing Crew",
          text: "Starting Level: 3. Objective: Recover the Celestial Codex (a black-iron-bound star atlas) and sever the ritual anchored to the star-metal meteorite in the Observatory Dome (O6) before Krokulmar's rift widens at the eclipse's peak.\n\nRegional Effect — Far Realm Distortion: Inside the estate, gravity occasionally tugs sideways, mirrors show starfields instead of reflections, and whispered equations echo in every hallway. Keep pacing tense: every hour wasted advances the eclipse clock (after 3 hours, star spawn reinforcements emerge).\n\nKey NPCs & Clues:\n- Markos Delphi: Exhausted, trembling scholar chained by psychic compulsion to the telescope podium in O6. He is a victim, not a villain—breaking his concentration or destroying the ritual chalk circle (Arcana DC 13) snaps him out of Krokulmar's grip.\n- Previous Crew's Remains: In the Conservatory (O2), the party finds a petrified/warped scout from the prior Golden Vault team clutching a brass locket and a note warning: 'Do not look into the telescope lens—the eye looks back.'\n- Infiltration: Front portico (O1) is unguarded but magically warded; the ivy-choked conservatory glass (O2) offers silent entry (Thieves' Tools DC 12); a spiral exterior iron stair climbs to the Observatory catwalk (O6) for bold climbers (Athletics DC 14).",
        },
        {
          id: "kftgv-ch3-s3",
          kind: "handout",
          title: "Handout: Torn Field Log from the Missing Scout",
          text: "FOUND IN THE CONSERVATORY (Smudged with Violet Ink)\n'We got inside through the glasshouse fine, but the clockwork sentinels on the stair ignore illusions—only dim light or shutting off the brass mains in the Basement Boiler (O4) stops them. Markos isn't himself. He keeps chanting about Krokulmar and feeding starlight into the black meteorite. If anyone from the Vault finds this: grab the Celestial Codex from his Study (O5) FIRST, or the dome doors won't unseal.'",
        },
        {
          id: "kftgv-ch3-s4",
          kind: "dm-notes",
          title: "Ground Floor & Basement — Foyer, Conservatory & Mains (O1–O4)",
          text: "- Area O1 (Warped Foyer): Checkered tiles ripple like water. Crossing without stepping on the glowing violet squares requires Acrobatics DC 12 or Perception DC 13; missteps trigger a psychic whisper (1d6 psychic damage, WIS save DC 12 negates).\n- Area O2 (Overgrown Conservatory): Mutated orchids drip luminous sap. Holds the prior scout's satchel (2 potions of healing, thieves' tools, and the Field Log handout). Two mutated plant tendrils or gibbering hazards lunge if the flowers are brushed carelessly.\n- Area O3 (Clockwork Stair & Gallery): Two Clockwork Sentinels patrol the landing on a rigid 60-second loop. Stealth DC 13 slips past between sweeps, or PCs can lure them toward the gallery chimes.\n- Area O4 (Basement Astrolabe Boiler): Brass gears power the dome shutter and the clockwork sentinels' charging coils. Throwing the pressure release valve (Investigation DC 12, Strength DC 13) slows all sentinels (half speed, no reactions) and dims the dome's arcane barrier.",
        },
        {
          id: "kftgv-ch3-s5",
          kind: "dm-notes",
          title: "Upper Study, Observatory Dome, Boss Tactics & Escape (O5–O6)",
          text: "- Area O5 (Markos's Study): Floating inkwells orbit a mahogany lectern holding the Celestial Codex. A warded brass clasp protects the book (Arcana or Thieves' Tools DC 14; failure deals 2d6 force damage and alerts O6). Searching the desk yields Markos's star-key, which opens the dome's inner iris door silently.\n- Area O6 (Observatory Dome): Massive brass telescope aimed at the green stars, with a levitating star-metal meteorite pulsing above a chalk star-circle. Two Observatory Star Spawn lurk in the shadows of the dome rafters while two Clockwork Sentinels guard the stairwell.\n- Boss Tactics: Star spawn prioritize dragging the Codex carrier back into the chalk circle while Markos chants helplessly. Disrupting the meteorite's three brass clamps (Action + Athletics or Thieves' Tools DC 13 each) collapses the rift instantly and banishes lingering Far Realm fog.\n- Escape & Rewards: Escorting freed Markos out before the dome's cracked lenses shatter earns full Golden Vault praise. Rewards: 350 gp, a spyglass of night vision (60 ft. darkvision through the lens), and advancement to level 4.",
        },
        {
          id: "kftgv-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Delphi Observatory Estate",
          text: [
            "       N        DELPHI OBSERVATORY (Lower & Upper)      # = Door",
            "       ^                                                = = Stairs",
            "  GROUND / BASEMENT              UPPER / DOME           * = Target",
            "  +-------+-------+              +-------+-------+",
            "  | O2    # O3    |              | O5 *  # O6 *  |",
            "  |Conser-|Clock- |              | Study |  Dome |",
            "  |vatory |work   |              |(Codex)|Tele-  |",
            "  |       |Stair  |              |       |scope &|",
            "  +-------+  ===  +-------+      +-------+Meteor |",
            "  | O1    #       # O4    |              |  ===  |",
            "  |Warped | Entry |Boiler |              +-------+",
            "  | Foyer | Hall  | Mains |",
            "  +---#---+-------+-------+   Legend: O2 = Missing Scout's Log",
            "                               O4 = Sentinel Power Shutoff",
            "                               O5 * = Celestial Codex  O6 * = Rift",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Prisoner 13 (Level 4)
    // =========================================================================
    {
      title: "Prisoner 13",
      order: 4,
      levelRange: "4",
      location: "Revel's End, Icewind Dale",
      description:
        "Locked inside Revel's End—an inescapable panopticon fortress perched on the frozen cliffs of Icewind Dale—is dwarven mastermind Prisoner 13, whose arcane keystone tattoo unlocks a clan vault brimming with stolen wealth. The Golden Vault dispatches the crew to infiltrate the prison, negotiate with Prisoner 13 (who demands leverage stolen from Warden Marta Vael's office rather than a breakout), and escape before a blizzard seals the harbor.",
      sections: [
        {
          id: "kftgv-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Cliffs of Revel's End",
          text: "Salt spray freezes midair against the black basalt ramparts of Revel's End. Beneath a leaden arctic sky, iron lanterns sway along the cliffside dock where supply sleds creak toward the portcullis. High above the ice floes, the circular central tower rises like a watching eye—and somewhere behind its frost-rimmed bars waits the inmate known only as Thirteen.",
        },
        {
          id: "kftgv-ch4-s2",
          kind: "dm-notes",
          title: "Golden Vault Brief, Cover Identities & Key NPCs",
          text: "Starting Level: 4. Objective: Reach Prisoner 13 inside Revel's End and acquire the exact ink-rubbing or passphrase linked to her dwarven vault keystone tattoo. Note the twist: Prisoner 13 does NOT want to escape—she is safer inside Revel's End from rival clan assassins than outside. She will only hand over the vault key if the party steals a sealed extradition ledger from Warden Vael's Office (P5).\n\nCover & Entry Options:\n- Supply Ship Contractors: Golden Vault provides forged Lords' Alliance manifest papers (Deception DC 13 at the Dock Gate P1) letting the party enter as cooks, masons, or inspectors.\n- Visiting Counsel: One PC poses as a magistrate reviewing inmate appeals while others act as clerks (Persuasion or Deception DC 14).\n- Voluntary Incarceration / Smuggling: Slipping inside cargo crates (Stealth DC 14) bypasses the gatehouse logbook entirely.\n\nKey NPCs:\n- Prisoner 13 (Naroth Axebreaker): Shrewd, gravel-voiced dwarf inmate (and spectral-cursed brawler if provoked) who commands respect across the mess hall. Demands the extradition order from P5 before surrendering the vault cipher.\n- Warden Marta Vael: Ice-cold perfectionist who inspects the Panopticon Hub (P4) twice daily. Suspicious of unscheduled visitors (Passive Insight 15).",
        },
        {
          id: "kftgv-ch4-s3",
          kind: "handout",
          title: "Handout: Lords' Alliance Dock Manifest & Routine",
          text: "REVEL'S END SUPPLY MANIFEST — WINTER RUN #19\nVessel: Icebreaker 'Grey Tern' (Departs at Dusk — 6 Hours on Dock)\nAuthorized Cargo: Salted cod, coal sacks, lamp oil, 2 crates ledger parchment.\n\nPrison Schedule (Posted in Mess Hall P2):\n- 06:00: Cell sweep & frost-chipping detail.\n- 12:00: Mess Hall lunch (Prisoner 13 sits at Table 4; guards rotate shifts).\n- 15:00: Warden Vael conducts Tower Inspection (Office P5 empty for 40 min).\n- 18:00: Lockdown bell; harbor chain raised.",
        },
        {
          id: "kftgv-ch4-s4",
          kind: "dm-notes",
          title: "Outer Prison — Dock Gate, Mess Hall & Guardhouse (P1–P3)",
          text: "- Area P1 (Cliffside Dock & Gatehouse): Heavy iron portcullis watched by 4 armored guards. Weapons are normally peace-bonded or checked at the gate—PCs smuggling lockpicks or daggers need Sleight of Hand DC 13.\n- Area P2 (Mess Hall & Kitchens): Bustling hub where inmates mingle under watchtower crossbows. Passing a coded note to Prisoner 13 during lunch requires Sleight of Hand DC 12 or posing as kitchen servers. A brawl can be staged (Persuasion or Intimidation DC 13 with a rival inmate) to pull 2 guards off the Panopticon lift.\n- Area P3 (Guard Barracks & Armory): Unlocked footlockers contain spare gray prison guard tabards, ring-keys for exterior doors, and cold-weather cloaks. A guard sergeant naps in the side bunk (Stealth DC 13).",
        },
        {
          id: "kftgv-ch4-s5",
          kind: "dm-notes",
          title: "Panopticon Core, Warden's Office, Alarm & Escape (P4–P6)",
          text: "- Area P4 (Panopticon Central Tower): Concentric circular tiers of anti-magic-dampened cells surrounding a central watch spire. A rotating brazier sweeps light across the balconies—moving between blind spots takes Stealth DC 14.\n- Area P5 (Warden Vael's Office): Located atop the central spire. Locked iron door (Thieves' Tools DC 15) with a frost-rune trap on the filing cabinet (Investigation DC 14, disarm DC 14; 3d6 cold damage, CON save DC 13 half). Inside: Prisoner 13's sealed extradition ledger and a map of the cliffside ice-chute.\n- Area P6 (Cell Block 13): Delivering the ledger to Prisoner 13 earns her respect and the wax impression of her keystone tattoo (plus the spoken dwarven vault cipher). If the party betrays her or trips the prison alarm, Prisoner 13's ghostly wrath erupts—she hunts the corridors alongside 4 Revel's End guards.\n- Escape & Rewards: Boarding the 'Grey Tern' before the dusk harbor chain rises—or rappelling the frozen trash chute to a smuggler's rowboat (Athletics DC 13)—completes the heist. Rewards: 500 gp from the Golden Vault, boots of the winterlands (or a cloak of protection), and advancement to level 5.",
        },
        {
          id: "kftgv-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Revel's End Panopticon Prison",
          text: [
            "       N         REVEL'S END (Icewind Dale)             # = Door",
            "       ^                                                = = Stairs",
            "  ~~~~~~~~~~~~~ FROZEN SEA / ICE FLOES ~~~~~~~~~~       ~ = Water",
            "                      | (Grey Tern Dock)                * = Target",
            "               +------+------+",
            "               | P1 Gatehouse|",
            "               +------#------+",
            "          +-----------+-----------+",
            "          | P2 Mess   # P3 Guard  |",
            "          | & Kitchen | Barracks  |",
            "          +-----#-----+-----#-----+",
            "                |           |",
            "          +-----+-----------+-----+",
            "          | P4  PANOPTICON RING   |",
            "          |   +---------------+   |   Legend:",
            "          |   | P5 * Warden   |   |   P1 = Portcullis / Cargo Entry",
            "          |   | Office (===)  |   |   P4 = Circular Cell Tiers",
            "          |   +---------------+   |   P5 * = Extradition Ledger",
            "          |   [ P6 * Cell 13 ]    |   P6 * = Prisoner 13 & Tattoo",
            "          +-----------------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Masterpiece Imbroglio (Level 5)
    // =========================================================================
    {
      title: "Masterpiece Imbroglio",
      order: 5,
      levelRange: "5",
      location: "Art Museum",
      description:
        "A priceless, faintly sentient portrait—said to depict the most captivating mortal ever painted—has been spirited away by the Agile Hands thieves' guild and stashed inside a heavily warded private Art Museum wing. The Golden Vault hires the crew to outsmart the rival guild's lookouts, evade animated frame mimics and clockwork sentinels, and swap the masterpiece before its black-market unveiling.",
      sections: [
        {
          id: "kftgv-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Shadows Behind Gilded Frames",
          text: "Moonlight spills through arched clerestory windows onto parquet floors polished to a mirror sheen. Rows of oil portraits stare down from crimson damask walls, their painted eyes seeming to follow every hushed footstep. From the inner gallery drifts the soft, rhythmic ticking of brass clockwork—and a faint, aristocratic sigh from a canvas that should not be able to breathe.",
        },
        {
          id: "kftgv-ch5-s2",
          kind: "dm-notes",
          title: "Golden Vault Brief, Rival Guild & Infiltration Angles",
          text: "Starting Level: 5. Objective: Recover the enchanted portrait ('The Sovereign Smile', 4 ft. x 3 ft., magically whispers flattery to viewers) from the Private Art Museum Gallery (A5) before Agile Hands fence-masters ship it overseas at dawn.\n\nThe Rival Threat — Agile Hands: A rival urban thieves' guild currently occupies the museum after hours under the guise of 'private restoration contractors.' If the party triggers a loud fight, guild lookouts try to slash the canvas or bolt out the rear carriage bay with it.\n\nKey NPCs:\n- Crazy Ool: Twitchy, brilliant getaway wagon driver hired by the Golden Vault; waits two blocks south and knows the museum's roof drainpipe layout.\n- The Portrait Itself: Sentient, vain, and talkative! If spoken to politely (Persuasion DC 13), it stays quiet and warns the party which adjacent frames are mimics; if insulted or stuffed roughly into a sack, it loudly criticizes the thief's fashion sense (disadvantage on Stealth).\n\nInfiltration Routes: (1) Roof skylight above the Restoration Loft (A4) via drainpipes (Athletics DC 13, Thieves' Tools DC 14); (2) Pose as late-night art couriers at the Carriage Courtyard (A1, Deception DC 14); (3) Bribe or distract the night watchman at the Sculpture Garden (A2).",
        },
        {
          id: "kftgv-ch5-s3",
          kind: "handout",
          title: "Handout: Crazy Ool's Casing Sketch & Mimic Warning",
          text: "SCRATCHED ON A CARRIAGE RECEIPT BY CRAZY OOL\n- Two Agile Hands lookouts smoke by the Courtyard Arch (A1) until 2:00 AM.\n- Watch the gilded frames in the Prize Gallery (A5)! Last thief who touched the twin landscapes on the north wall lost his glove—and two fingers—to teeth.\n- Three brass Clockwork Sentinels walk a figure-eight between the Sculpture Hall (A2) and Vault Alcove (A6). They reset for 12 seconds when the grandfather clock chimes the hour.\n- Bring a rolled fake canvas! If the alarm plate under the painting stays weighted, the iron shutters stay open.",
        },
        {
          id: "kftgv-ch5-s4",
          kind: "dm-notes",
          title: "Outer Wings — Courtyard, Sculpture Hall & Restoration Loft (A1–A4)",
          text: "- Area A1 (Carriage Courtyard): Cobblestone yard with an Agile Hands cargo wagon already hitched. Two guild spies keep watch behind a fountain (Perception DC 13 to spot; Stealth DC 14 to slip past).\n- Area A2 (Sculpture Hall): Marble statues provide ample cover while 3 Clockwork Sentinels march a predictable patrol. Timing movement to the grandfather clock chime grants advantage on Stealth.\n- Area A3 (Curator's Archive & Control Niche): Hidden behind a revolving bookcase (Investigation DC 14). Contains a brass lever that disables the pressure-sensitive shutters in A5, plus authentication papers worth 150 gp to collectors.\n- Area A4 (Restoration Loft): Smells of linseed oil and turpentine. Contains blank canvases, gold leaf, and a forged decoy portrait—if a PC spends 10 minutes with Painter's Supplies or Forgery Kit (DC 13), they can craft a convincing swap.",
        },
        {
          id: "kftgv-ch5-s5",
          kind: "dm-notes",
          title: "Prize Gallery, Frame Mimics, Guild Boss & Escape (A5–A6)",
          text: "- Area A5 (Prize Gallery): Crimson-draped chamber where 'The Sovereign Smile' hangs on the central easel behind an arcane tripwire (Arcana or Investigation DC 14 to detect; disarm DC 14). Flanking it on the north and south walls are 2 Masterpiece Mimics disguised as ornate gilded portraits—they ambush anyone who steps within 5 ft. without speaking the guild counter-sign ('gilded hand').\n- Area A6 (Guild Vault Alcove): Agile Hands lieutenant and 2 cutthroats inventory stolen miniatures (300 gp in gems and silver) here. If combat erupts in A5, they rush in on round 2 to snatch the portrait and flee toward A1.\n- Tactics: Masterpiece Mimics grapple the portrait carrier while Clockwork Sentinels form a wall at the doorway. Using the decoy canvas or flattering the sentient portrait avoids combat entirely.\n- Escape & Rewards: Reaching Crazy Ool's waiting wagon triggers a brisk rooftop-or-alley chase if pursued (2 successes on group Athletics/Stealth/Vehicle checks DC 14). Rewards: 600 gp from the Golden Vault, a folding velvet carrying-tube (bag of holding variant for flat items), and advancement to level 6 (or milestone ready for Ch 6).",
        },
        {
          id: "kftgv-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Private Art Museum Wing",
          text: [
            "       N         ART MUSEUM (Private Gallery)           # = Door",
            "       ^                                                = = Stairs",
            "  +-------+---------------+-------+                     * = Target",
            "  | A4    # A5 *          # A6    |",
            "  |Restor.| Prize Gallery | Guild |",
            "  | Loft  | [Mimic][Mimic]| Vault |",
            "  | (===) |  (Portrait *) |Alcove |",
            "  +---#---+-------#-------+---#---+",
            "  | A3    # A2            #       |",
            "  |Archive| Sculpture Hall| Staff |",
            "  |Control| (3 Sentinels) | Hall  |",
            "  +-------+-------#-------+---#---+",
            "          | A1 Courtyard  #       |  Legend: A3 = Shutter Lever",
            "          | (Guild Wagon) | Gate  |  A4 = Skylight & Decoy Canvas",
            "          +-------#-------+-------+  A5 * = Sovereign Smile & Mimics",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — Affair on the Concordant Express (Level 5)
    // =========================================================================
    {
      title: "Affair on the Concordant Express",
      order: 6,
      levelRange: "5",
      location: "Astral Sea",
      description:
        "Hurtling along shimmering silver rails across the Astral Sea toward Mechanus, the interplanar Concordant Express carries a notorious outlaw known only as 'The Stranger' in its high-security jail car. The Golden Vault needs the infernal true names locked in the Stranger's memory—forcing the crew to board the moving train, solve a mid-voyage murder alongside an eccentric mind flayer detective, fend off astral marauders, and broker a daring mid-transit extraction.",
      sections: [
        {
          id: "kftgv-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Silver Rails Across the Astral Sea",
          text: "Brass pistons hiss clouds of luminescent starlight as the Concordant Express glides across a ribbon of silvery mist suspended in the Astral Sea. Through mahogany-framed observation windows, distant color pools drift like lanterns in an endless twilight. Somewhere up the swaying corridor, a chime rings for dinner—followed seconds later by a sharp scream from the parlor car.",
        },
        {
          id: "kftgv-ch6-s2",
          kind: "dm-notes",
          title: "Golden Vault Brief, Train Rules & Key NPCs",
          text: "Starting Level: 5. Objective: Obtain the written or spoken true names of three dangerous fiends from 'The Stranger,' currently locked inside the Modron Jail Car (E5), before the train docks at Mechanus in 4 hours.\n\nBoarding & Train Rules: The Golden Vault supplies valid passenger tickets. Modron conductors enforce absolute order: drawing weapons in passenger cars triggers immediate planar-stasis warnings unless deputized or acting in self-defense.\n\nKey NPCs:\n- Ignatius Inkblot: Dapper, pipe-smoking mind flayer detective traveling in the Parlor Car (E2). Non-hostile and deeply eccentric—he loves witty banter and immediately recruits clever PCs to help solve the murder of a wealthy planar courier in E2. Helping him earns temporary investigative access through locked car doors!\n- The Stranger: Charming, chain-bound outlaw in E5. Refuses to give up the fiendish true names unless the crew either breaks them free before Mechanus or hands them a forged pardon stamped by the Conductor in the Engine Car (E6).\n- Astral Express Marauders: Five ruthless raiders (the Stranger's treacherous former gang) who grapple onto the roof midway through the voyage to silence the Stranger and loot the passenger cars.",
        },
        {
          id: "kftgv-ch6-s3",
          kind: "handout",
          title: "Handout: Concordant Express Passenger Timetable",
          text: "CONCORDANT EXPRESS — LINE 7 (SIGIL TO MECHANUS)\nConsist Order (Rear to Front):\n  Car 1 (E1): Caboose & Baggage Vault (Modron luggage lock)\n  Car 2 (E2): Grand Parlor & Sleeper Berths (Murder scene)\n  Car 3 (E3): Dining & Bar Car (Planar delicacies; waiter staff)\n  Car 4 (E4): Abacus & Puzzle Car (Planar logic security lock)\n  Car 5 (E5): High-Security Jail Car (Inmate #009 — 'The Stranger')\n  Car 6 (E6): Clockwork Engine & Conductor's Cab\n\nNotice: Stepping off a moving car into the Astral Sea voids your ticket.",
        },
        {
          id: "kftgv-ch6-s4",
          kind: "dm-notes",
          title: "Passenger & Puzzle Cars — Parlor Murder & Abacus Lock (E1–E4)",
          text: "- Area E1 (Baggage Car): Holds passenger trunks and a hidden smuggler's crate containing climbing gear and a spare modron keycard (Investigation DC 14).\n- Area E2 (Grand Parlor Car): A planar courier lies poisoned in Berth 4. Investigating with Ignatius Inkblot (Medicine DC 13, Investigation DC 14) reveals the killer used a hollow signet ring and fled forward toward E4—it's an undercover marauder scout signaling the boarding party! Solving the murder earns Ignatius's brass passkey.\n- Area E3 (Dining Car): Bustling with planar travelers (githzerai merchants, tiefling diplomats). Great spot to gather rumors (Persuasion DC 12) or intercept the marauder spy before they jam the coupling brakes.\n- Area E4 (Abacus Security Car): A surreal Mechanus buffer car filled with floating brass beads. Passing through to E5 requires aligning three counterweight abacus columns to equal '12' (Intelligence/Investigation DC 14 or Thieves' Tools DC 15); failure summons a defensive clockwork barrier for 1 minute.",
        },
        {
          id: "kftgv-ch6-s5",
          kind: "dm-notes",
          title: "Jail Car, Marauder Boarding, Boss Tactics & Escape (E5–E6)",
          text: "- Area E5 (High-Security Jail Car): Reinforced planar-glass cell holding The Stranger, watched by a strict quadrone conductor. PCs can (a) unlock the cell using the Engine Car override / Thieves' Tools DC 16, (b) negotiate a forged pardon from E6, or (c) trade a distraction during the marauder raid for the true-name cipher.\n- Complication — Marauder Boarding: Halfway through E4–E5, 5 Astral Express Marauders breach the roof hatches and smash windows across E3–E5! Their leader tries to uncouple E5 so the jail car drifts into the Astral Sea where they can murder the Stranger.\n- Area E6 (Clockwork Engine Car): Contains the train's planar throttle, the Conductor's official pardon stamp, and emergency astral skiff pods for clean disembarkation.\n- Escape & Rewards: Securing the fiendish true names (and either freeing the Stranger via astral skiff or riding lawfully into Mechanus with Ignatius's commendation) completes the job. Rewards: 750 gp, a brass pocket watch of feather fall (1/day), and advancement to level 6.",
        },
        {
          id: "kftgv-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — The Concordant Express (Astral Train)",
          text: [
            "       N        CONCORDANT EXPRESS (Moving East ->)     # = Car Door",
            "       ^                                                = = Roof Hatch",
            "  ~~~~~~~~~~ ASTRAL SEA / SILVER RAILS ~~~~~~~~~~       * = Target",
            "",
            "  +-------+ +-------+ +-------+ +-------+ +-------+ +-------+",
            "  | E1    # # E2    # # E3    # # E4    # # E5 *  # # E6    |",
            "  |Baggage| |Parlor | |Dining | |Abacus | | Jail  | |Engine |",
            "  | Vault | |(Murder| | Car   | |Puzzle | | Car * | | & Cab |",
            "  |       | | Clue) | |  ===  | | Lock  | |  ===  | |(Skiff)|",
            "  +-------+ +-------+ +-------+ +-------+ +-------+ +-------+",
            "     Rear     (Inkblot)  (Marauder Roof Breach)       Front",
            "",
            "  Legend: E2 = Murder Scene & Inkblot   E4 = Abacus Logic Gate",
            "          E5 * = The Stranger's Cell    E6 = Pardon Stamp & Pods",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — The Murkmire Malevolence Act II (Level 6)
    // =========================================================================
    {
      title: "The Murkmire Malevolence Act II",
      order: 7,
      levelRange: "6",
      location: "Urban",
      description:
        "Months after the Murkveil Museum heist, a turncoat Golden Vault inside agent steals the Murkmire containment ledger and stasis-key—threatening to auction the dormant eldritch specimen to an urban crime syndicate. Operating under strict deniability in the shadowed upper district, the crew must infiltrate the mole's fortified townhouse safehouse, outmaneuver hired mercenaries, and reclaim the stasis-key before the auction gavel falls.",
      sections: [
        {
          id: "kftgv-ch7-s1",
          kind: "read-aloud",
          title: "Scene: Rain on the Auction Townhouse",
          text: "Fog curls down the narrow cobblestones of the Candlewick Quarter, softening the iron-barred windows of a three-story merchant townhouse. Behind heavy burgundy curtains, silhouette lanterns bob as hooded buyers file through a side carriage arch. In your pocket, the Golden Vault's brass key feels unusually cold—this time, the target is one of their own.",
        },
        {
          id: "kftgv-ch7-s2",
          kind: "dm-notes",
          title: "Golden Vault Brief, The Mole & Urban Casing",
          text: "Starting Level: 6. Twist: The Golden Vault's own liaison, Vespera Thorne (a Golden Vault Inside Agent), intercepted Dr. Dannell's Murkmire stasis-key and containment notes during transit. Tonight at 10 PM, she is hosting a silent black-market auction in a fortified urban townhouse (The Bellwether House) to sell the eldritch research to rival bidders.\n\nCasing the Neighborhood: Rooftop sightlines from the neighboring bell tower (Perception DC 13) reveal hired guards watching the front portico (U1) and alley carriage door (U3), plus an unlocked third-floor chimney flue leading into the Study (U5).\n\nKey NPCs:\n- Vespera Thorne (Inside Agent): Sharp, paranoid rogue-mage who knows standard Golden Vault tricks. She keeps a decoy ledger in her parlor safe and wears the real Murkmire stasis-key on a platinum chain—or locks it inside the Basement Vault (U6) during the auction.\n- Syndicate Bidders (3 Wealthy Buyers): Nervous criminal brokers in the Salon (U2); they flee immediately if exposed to city watch whistles or if they realize the stasis-key is missing.\n- Infiltration Options: (1) Forge a bidder's black wax invitation (Forgery Kit or Deception DC 15); (2) Bribe the wine merchant delivering crates to the Alley Dock (U3, 50 gp); (3) Rooftop skylight/chimney drop into U5 (Acrobatics DC 14, Stealth DC 14).",
        },
        {
          id: "kftgv-ch7-s3",
          kind: "handout",
          title: "Handout: Intercepted Black-Market Auction Ledger",
          text: "SILENT BIDDER INVITATION — BELLWETHER HOUSE (10:00 PM SHARP)\nLot #1: Stasis-Key & Eldritch Containment Dossier ('Project Murkmire')\nMinimum Bid: 5,000 gp (Gold bars or planar promissory notes only).\n\nHouse Security Notice (Pinned Inside Back Cover):\n- All guests surrender wands and blades at the Foyer Cloakroom (U1).\n- Watchword at the Cellar Grate (U6): 'Silence buys gold.'\n- Five contracted guards patrol the stairwells; do not enter the Third-Floor Study (U5) unescorted.",
        },
        {
          id: "kftgv-ch7-s4",
          kind: "dm-notes",
          title: "Ground & Second Floor — Foyer, Salon & Alley Entry (U1–U4)",
          text: "- Area U1 (Foyer & Cloakroom): Guarded by 2 hired guards checking invitations and peace-bonding weapons. Sleight of Hand DC 14 conceals small tools or daggers.\n- Area U2 (Auction Salon): Silk-draped reception hall where hooded buyers sip spiced wine. Mingling PCs can eavesdrop (Perception DC 13) to learn Vespera moved the real stasis-key downstairs to U6 ten minutes ago, or plant a rumor that the City Watch is raiding the block (Deception DC 15) to scatter the buyers.\n- Area U3 (Alley Carriage Bay & Pantry): Delivery entrance watched by 1 guard and a trip-bell wire across the threshold (Perception DC 13, disarm DC 13). Leads cleanly to the servant stair.\n- Area U4 (Guard Lounge & Watch-Post): Second-floor landing with 2 off-duty hired guards and a speaking tube connected to U5 and U6. Blocking the speaking tube with wax prevents Vespera from calling reinforcements cleanly.",
        },
        {
          id: "kftgv-ch7-s5",
          kind: "dm-notes",
          title: "Study, Cellar Vault, Mole Showdown & Escape (U5–U6)",
          text: "- Area U5 (Vespera's Study): Trapped writing desk (poisoned dart latch, Investigation DC 14, disarm DC 14; 3d6 poison damage, CON save DC 13 half). Holds Vespera's cipher book proving she sold out two other Golden Vault cells, plus the decoy Murkmire ledger (Arcana or Investigation DC 14 spots the forged seal).\n- Area U6 (Reinforced Cellar Vault): Heavy iron grate guarded by a glyph of warding (Arcana DC 15 to spot/dispel, or speak 'Silence buys gold'). Inside sits the real Murkmire stasis-key inside a lead-lined coffer alongside 600 gp in auction deposits.\n- Complication — The Double-Cross: As soon as the stasis-key is lifted, Vespera Thorne (Golden Vault Inside Agent) doubles back with up to 5 hired guards to seal the stairwell! She fights smart—using smoke bombs, cunning disengage, and targeting whoever holds the coffer.\n- Escape & Rewards: Escaping across the rooftops or out the Alley Carriage Bay (U3) while leaving Vespera exposed to her angry bidders or the Watch completes the mission. Rewards: 900 gp, a cloak of elvenkind (or +1 studded leather), and advancement to level 7.",
        },
        {
          id: "kftgv-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — Bellwether Townhouse Safehouse",
          text: [
            "       N        BELLWETHER HOUSE (Urban Safehouse)      # = Door",
            "       ^                                                = = Stairs",
            "  GROUND FLOOR                   UPPER / CELLAR         * = Target",
            "  +-------+-------+              +-------+-------+",
            "  | U2    # U3    |              | U5    # U4    |",
            "  |Auction| Alley |              |Vespera| Guard |",
            "  | Salon | Bay   |              | Study | Post  |",
            "  +---#---+---#---+              +-------+  ===  +",
            "  | U1    # Stair |                      |       |",
            "  | Foyer |  ===  |              +-------#-------+",
            "  |Checkpt|       |              | U6 *  Cellar  |",
            "  +---#---+-------+              | Stasis Vault  |",
            "                                 +---------------+",
            "  Legend: U1 = Cloakroom Check   U3 = Delivery Entry",
            "          U5 = Decoy & Cipher    U6 * = Real Murkmire Stasis-Key",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 8 — Vidorant's Vault (Level 7)
    // =========================================================================
    {
      title: "Vidorant's Vault",
      order: 8,
      levelRange: "7",
      location: "Thief's Vault",
      description:
        "Legendary retired burglar Lady Vidorant has locked a stolen star-sapphire diadem inside her own trap-riddled subterranean vault hidden beneath an unassuming riverside warehouse. The Golden Vault hires the party to beat the master thief at her own game—only for a rival Golden Vault mastermind and a hulking Vault Golem to converge on the prize on the very same night.",
      sections: [
        {
          id: "kftgv-ch8-s1",
          kind: "read-aloud",
          title: "Scene: The Warehouse That Hides a Fortress",
          text: "On the outside, Vidorant's Salt & Twine Warehouse looks like every other weathered timber depot along the docks—peeling paint, gull droppings, and a rusted padlock. Yet the moment the false crate wall slides aside, polished black marble gleams under cool blue mage-light, revealing a labyrinth of glass display corridors humming with silent arcane wards.",
        },
        {
          id: "kftgv-ch8-s2",
          kind: "dm-notes",
          title: "Golden Vault Brief, Rival Crew & Vault Security",
          text: "Starting Level: 7. Objective: Steal the Diadem of the Dawn (a platinum-and-star-sapphire crown) from Lady Vidorant's Inner Vault (V6) without triggering the catastrophic structural lockdown.\n\nThe Rival Twist: Unbeknownst to the party, an arrogant rival Golden Vault Mastermind (a rogue contractor operating off-book) is hitting Vidorant's Vault tonight! Evidence of their presence appears early—cut tripwires in V2, a chalk arrow in V3—turning the finale into a tense three-way standoff between the party, the Rival Mastermind, and the Vault Golem.\n\nKey NPCs:\n- Lady Vidorant (Off-site / Projected Voice): Her illusionary voice taunts intruders over brass intercoms whenever a trap triggers, applauding clever bypasses.\n- Rival Mastermind: Cunning, theatrical burglar who prefers letting the party spring the Vault Golem first before swooping in with invisibility or grappling hooks to snatch the Diadem. Can be outwitted, fought, or temporarily allied with (Persuasion DC 16) to survive the Golem.\n- Infiltration: Front warehouse loading door (V1, Thieves' Tools DC 14); river-level drainage tunnel beneath the wharf (Athletics DC 14) emerging in the Maintenance Duct (V4).",
        },
        {
          id: "kftgv-ch8-s3",
          kind: "handout",
          title: "Handout: Blueprint Fragment of Vidorant's Gauntlet",
          text: "PARTIAL BLUEPRINT — RECOVERED FROM A FORMER MASON\n- False Wall in Warehouse (V1): Push the third iron barrel hoop clockwise.\n- Hall of Glass (V3): Only ONE of the four glowing floor paths is safe; Vidorant's motto is 'Follow the Thief's Shadow' (step only on unlit black tiles).\n- Observation Booth (V4): Houses the master arcane lever that suppresses the Inner Vault's lightning curtain for 2 minutes.\n- Warning: The central Vault Golem wakes instantly if glass breaks in V6 or if two different creatures touch the Diadem plinth at once.",
        },
        {
          id: "kftgv-ch8-s4",
          kind: "dm-notes",
          title: "Outer Complex — Warehouse, Trap Gauntlet & Booth (V1–V4)",
          text: "- Area V1 (Disguised Warehouse): Stacked salt crates conceal a counterweighted marble staircase downward (Investigation DC 13). Already-snapped cobwebs hint someone entered 15 minutes ago.\n- Area V2 (Pendulum & Laser-Beam Vestibule): Sweeping arcane light beams cross a 30-ft. hall. Crossing cleanly requires Acrobatics DC 15 or disabling the wall prisms (Arcana or Thieves' Tools DC 15); tripping a beam deals 3d8 force damage (DEX save DC 14 half) and chimes V4.\n- Area V3 (Hall of Glass Displays): Museum-grade glass cases display decoy crowns and historical loot. Stepping on illuminated tiles releases sleeping gas (CON save DC 14 or poisoned/drowsy); walking strictly on the dark obsidian tiles bypasses it safely.\n- Area V4 (Security Observation Booth): Overlooks V5 and V6 through armored crystal. Contains the lightning-curtain shutoff wheel and a logbook revealing Vidorant's fallback escape hatch (a greased chute to the river pier).",
        },
        {
          id: "kftgv-ch8-s5",
          kind: "dm-notes",
          title: "Inner Vault, Vault Golem, Rival Mastermind & Escape (V5–V6)",
          text: "- Area V5 (Antechamber & Rotating Dial): Three concentric stone rings must be aligned to form a crescent key (Investigation or Thieves' Tools DC 16). The Rival Mastermind has already solved two rings and lurks invisibly in the rafters waiting for the party to open V6.\n- Area V6 (Vidorant's Inner Vault): Octagonal marble sanctum containing the Diadem of the Dawn beneath an arcane bell jar, watched over by a dormant Vault Golem. The moment the bell jar lifts—or the Rival Mastermind leaps down to grab the prize—the Vault Golem activates!\n- Boss Tactics: The Vault Golem pounds intruders with heavy slam attacks and tries to pin thieves inside the vault as the iron blast doors begin closing (5-round countdown). The Rival Mastermind darts between cover, attempting Sleight of Hand or ranged harrying to steal the Diadem once the Golem is distracted.\n- Escape & Rewards: Grabbing the Diadem and sliding out via the V4 river chute—or blasting past the closing V5 door—secures the win. Rewards: 1,200 gp from the Golden Vault, a ring of jumping or chime of opening, and advancement to level 8.",
        },
        {
          id: "kftgv-ch8-map",
          kind: "dm-notes",
          title: "ASCII Map — Vidorant's Subterranean Vault",
          text: [
            "       N         VIDORANT'S VAULT (Below Warehouse)     # = Door",
            "       ^                                                = = Stairs",
            "  +-------+-------+-------+                             * = Target",
            "  | V1    | V2    # V3    |",
            "  |Ware-  #Beam   |Hall of|",
            "  |house  |Vestib.| Glass |",
            "  | (===) |       |       |",
            "  +-------+-------+---#---+",
            "                  |       |",
            "  +-------+-------#-------+-------+",
            "  | V4    # V5            # V6 *  |",
            "  |Observ.| Antechamber   | Inner |  Legend:",
            "  | Booth | (Dial Lock &  | Vault |  V1 = False Crate Wall",
            "  |(Chute)|  Rival Crew)  |(Golem)|  V4 = Curtain Shutoff & Chute",
            "  +-------+---------------+-------+  V6 * = Diadem of the Dawn",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 9 — Tockworth's Clockworks (Level 8)
    // =========================================================================
    {
      title: "Tockworth's Clockworks",
      order: 9,
      levelRange: "8",
      location: "Gnomish Workshop",
      description:
        "Brilliant deep-gnome artificer Tixie Tockworth has sealed her cavernous clockwork foundry and unleashed waves of autonomous sentinels against her neighboring settlement. Tasked by the Golden Vault to halt the mechanical rampage without leveling the town, the crew must infiltrate the humming workshop, bypass steam traps and conveyor hazards, steal the master Failsafe Key from Tixie's safe, and pull the central shutdown core.",
      sections: [
        {
          id: "kftgv-ch9-s1",
          kind: "read-aloud",
          title: "Scene: Brass Gears and Hissing Steam",
          text: "A deafening chorus of synchronized ticking vibrates through the basalt tunnel leading to Tockworth's Clockworks. Massive brass flywheels churn behind iron latticework, showering sparks across elevated catwalks. Below, conveyor belts carry freshly welded sentinel chassis toward glowing assembly presses—and every mechanical lens in the room swivels in unison toward the slightest squeak.",
        },
        {
          id: "kftgv-ch9-s2",
          kind: "dm-notes",
          title: "Golden Vault Brief, Tixie's Paranoia & Entry Paths",
          text: "Starting Level: 8. Objective: Retrieve the Master Failsafe Key from Tixie Tockworth's locked workshop safe (T4) and insert it into the Failsafe Control Core (T6) to shut down all active clockwork sentinels across the foundry and surrounding tunnels.\n\nKey NPCs:\n- Tixie Tockworth: Brilliant, sleep-deprived deep-gnome artificer convinced local councilors (including Waltabeth Brambleroot) conspired to steal her patents. She monitors the foundry from her elevated glass office (T4). Can be reasoned with (Persuasion DC 17) if the party presents proof of a fair buyout or exposes a corrupt councilor, though she refuses to surrender the key easily.\n- Waltabeth Brambleroot: Deep-gnome council contact outside the perimeter who provides an acoustic dampener (reduces gear noise once) and warns that brute-forcing the front gate triggers a six-sentinel swarm.\n\nInfiltration Routes: (1) Main Iron Gate (T1) via spoofed maintenance punch-card (Investigation DC 14); (2) Overhead Exhaust Flue (Athletics DC 15) dropping onto the Assembly Catwalks (T3); (3) Sub-floor Oil Sump Tunnel (Stealth DC 14) leading beneath the Automaton Barracks (T2).",
        },
        {
          id: "kftgv-ch9-s3",
          kind: "handout",
          title: "Handout: Tockworth Foundry Maintenance Punch-Card",
          text: "TOCKWORTH CLOCKWORKS — SHIFT PROTOCOL #88\n- Steam Purge Cycle: Every 10 minutes, valves in the Assembly Floor (T3) vent scalding mist for 12 seconds—vision drops to 5 ft. (ideal cover from optical sensors).\n- Sentinel Recharge Bays (T2): Units dock in pairs; pulling the red copper breaker on the north wall drops their shields.\n- Master Safe (T4): Dial code is based on Tixie's three favorite gear ratios (written on her chalkboard in chalk-dust cipher).\n- Emergency Core (T6): Requires Failsafe Key + two simultaneous lever pulls.",
        },
        {
          id: "kftgv-ch9-s4",
          kind: "dm-notes",
          title: "Outer Foundry — Gate, Barracks & Assembly Floor (T1–T3)",
          text: "- Area T1 (Outer Gate & Pressure Plates): Checkerboard brass tiles conceal weight sensors (Perception DC 15, disarm DC 15). Tripping a plate blasts a steam jet (3d6 fire damage, DEX save DC 14 half) and alerts T2.\n- Area T2 (Automaton Barracks): Six charging alcoves line the walls, holding 2 active and 4 dormant Clockwork Sentinels. Throwing the north copper breaker (Thieves' Tools or Arcana DC 15) keeps the dormant units offline for 10 minutes.\n- Area T3 (Main Assembly Floor & Catwalks): Sweeping crane arms and moving conveyor belts create dynamic terrain (Acrobatics DC 14 to ride a belt silently). Half-built constructs twitch on every bench; timing crossings with the 10-minute steam purge grants advantage on Stealth.",
        },
        {
          id: "kftgv-ch9-s5",
          kind: "dm-notes",
          title: "Tixie's Office, Control Core, Sentinel Swarm & Rewards (T4–T6)",
          text: "- Area T4 (Tixie's Elevated Office & Safe): Glass-walled mezzanine overlooking T3. Tixie's brass wall safe holds the Master Failsafe Key (Thieves' Tools DC 17, or deduce the gear-ratio code from her chalkboard with Investigation DC 14). Also holds 400 gp in uncut subterranean gems and a blueprint for clockwork wings.\n- Area T5 (Gear-Shaft Lift): Descends 40 feet to the subterranean Failsafe Control Core (T6). Sabotaging the counterweight or cutting the alarm wire (Thieves' Tools DC 14) prevents the lift bell from ringing.\n- Area T6 (Failsafe Control Core): Cavernous dynamo chamber humming with lightning coils. Inserting the Master Failsafe Key and pulling the dual brass levers takes two characters' actions (or one character over 2 rounds).\n- Complication — Hostile Workshop: If an alarm trips before shutdown, up to 6 Clockwork Sentinels pour off the assembly benches in waves of two, attempting to box the crew away from T6. Destroying the two auxiliary capacitors (AC 14, 30 HP each) stuns nearby sentinels for 1 round.\n- Escape & Rewards: Pulling the core shuts down every sentinel instantly; Tixie surrenders or flees down an escape chute. Rewards: 1,400 gp, a pair of goggles of minute seeing (or +1 shield of deflecting), and advancement to level 9 (or milestone ready for Ch 10).",
        },
        {
          id: "kftgv-ch9-map",
          kind: "dm-notes",
          title: "ASCII Map — Tockworth's Clockwork Foundry",
          text: [
            "       N        TOCKWORTH'S CLOCKWORKS (Foundry)        # = Door",
            "       ^                                                = = Lift/Stair",
            "  +-------+---------------+-------+                     * = Target",
            "  | T1    # T2            # T3    |",
            "  | Outer | Automaton     |Assem- |",
            "  | Gate  | Barracks      | bly   |",
            "  |(Trap) | (Breaker)     | Floor |",
            "  +-------+---------------+---#---+",
            "                          |       |",
            "                  +-------+-------+-------+",
            "                  | T4 *  # T5    # T6 *  |  Legend:",
            "                  |Tixie's| Gear  |Control|  T2 = Sentinel Recharge",
            "                  | Safe  | Lift  | Core  |  T3 = Steam Purge Cycle",
            "                  | (Key) | (===) |(Shut- |  T4 * = Failsafe Key",
            "                  +-------+-------+ down) |  T6 * = Dual Levers",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 10 — Shard of the Accursed (Level 8)
    // =========================================================================
    {
      title: "Shard of the Accursed",
      order: 10,
      levelRange: "8",
      location: "Arena",
      description:
        "A predatory syndicate has built a sunken stone arena atop an ancient giant's tomb, displaying a cursed obsidian splinter—the Shard of the Accursed—as a spectacle trophy while seismic tremors threaten to level the surrounding town. In this tense reverse-heist, the Golden Vault tasks the crew with stealing the cursed shard from its arena showcase and returning it to the petrified giant's heart-pedestal deep beneath the sands before the curse erupts.",
      sections: [
        {
          id: "kftgv-ch10-s1",
          kind: "read-aloud",
          title: "Scene: Tremors Beneath the Sunken Arena",
          text: "Roaring spectators pack the terraced sandstone tiers of the Sunken Arena as dust cascades from fresh cracks in the masonry. At the center of the blood-stained pit, encased in a warded iron reliquary, a jagged sliver of obsidian pulses with angry crimson veins. Beneath your soles, the bedrock shudders with a deep, mournful groan—like a sleeping colossus straining against broken ribs.",
        },
        {
          id: "kftgv-ch10-s2",
          kind: "dm-notes",
          title: "Golden Vault Brief, The Reverse-Heist & Curse Rules",
          text: "Starting Level: 8. Objective: Pull off a two-stage reverse-heist—first extract the Shard of the Accursed from the Syndicate's Arena Reliquary (S2) during a high-profile exhibition, then infiltrate the guarded subterranean Tomb of Xeluan (S5–S6) beneath the arena floor and seat the shard back into the giant's petrified heart.\n\nThe Shard's Curse: Any creature touching the bare obsidian shard must succeed on a DC 15 WIS save or suffer rolling misfortune (disadvantage on death saves and eerie whispers urging greed) until the shard is returned or Remove Curse is cast. Using lead-lined tongs or the Golden Vault's velvet reliquary box avoids direct contact.\n\nKey NPCs:\n- Rilago (Tethered Spirit): The regretful ghost of the prospector who first pried the shard loose. Appears only to whoever carries the shard; offers crucial directions to the hidden Crypt of the Watched (S6) and warns about the arena's trapdoors.\n- Syndicate Overseer Aminta: Ruthless arena boss who profits from illegal tomb-mining. Watches from the VIP Balcony (S1) and refuses to halt exhibitions despite the earthquakes.\n- Entry Options: (1) Enter as exhibition gladiators to get close to the central reliquary (S2); (2) Infiltrate the Under-Arena Mining Tunnels (S4) via worker tents; (3) Slip into Aminta's VIP Box (S1) during the intermission.",
        },
        {
          id: "kftgv-ch10-s3",
          kind: "handout",
          title: "Handout: Rilago's Etched Tomb Warning",
          text: "SCRATCHED ON A MINING TAG (Found in the Worker Tent)\n'Do not sell the black glass! Every chip they hammer off the giant's ribs makes the mountain shake harder. The Syndicate moved the main Shard up into the Arena Pit (S2) for tonight's gala fight. If you've got the nerve to put it back: drop through the Beast Grate (S3), slip past the arrow-slit corridor (S4), and seat the Shard into the heart-socket in the Crypt of the Watched (S6). Beware—the Shard hates being caged.'",
        },
        {
          id: "kftgv-ch10-s4",
          kind: "dm-notes",
          title: "Arena Floor & Upper Tomb — Pit, Beast Grate & Galleries (S1–S4)",
          text: "- Area S1 (VIP Balcony & Treasury): Guarded by 2 syndicate veterans. Aminta's iron strongbox (Thieves' Tools DC 15) holds 450 gp in gate receipts and the brass key to the Arena Reliquary (S2).\n- Area S2 (Sunken Arena Floor & Reliquary): Open sand pit ringed by 15-ft. walls. The Shard sits inside an iron-and-crystal showcase watched by 2 Clockwork Sentinels. Lifting the reliquary during an intermission distraction (Performance or Deception DC 15) or swapping in a black quartz decoy avoids immediate riot.\n- Area S3 (Beast Grate & Worker Pens): Heavy iron floor grate beneath the south sand leads into the subterranean excavation. Lifting it quietly requires Athletics DC 14 or grease from the harness racks.\n- Area S4 (Arrow-Slit Corridor & Mining Camp): Syndicate diggers and overseers haul obsidian rubble along timber scaffolding. Stealth DC 14 slips through the shadowed alcoves; Perception DC 14 spots a loose ceiling beam that can be dropped to block pursuit.",
        },
        {
          id: "kftgv-ch10-s5",
          kind: "dm-notes",
          title: "Crypt of the Watched, Shard Elemental, Tactics & Rewards (S5–S6)",
          text: "- Area S5 (Forgotten Shrine & History Hall): Ancient giant-carved murals depict Xeluan's sacrifice to calm the fault line. Solving the twin stone counterweight doors (Athletics DC 15 or Investigation DC 14) opens the inner crypt silently.\n- Area S6 (Crypt of the Watched): Cavernous vaulted tomb dominated by the colossal petrified torso of the giant, a jagged cavity glowing faintly in its chest. Two Clockwork Sentinels patrol the dais.\n- Boss Complication — The Shard Awakens: If the Shard is mishandled, struck, or carried into S6 while alarms are sounding, it floats free of its case—filling the chamber with blinding curse-light and coalescing into an Accursed Shard Elemental! The elemental hurls jagged obsidian shards and pulses necrotic shockwaves.\n- Resolution & Rewards: Defeating or suppressing the elemental (or succeeding on 2 Athletics/Arcana DC 16 checks to force the shard directly into the giant's chest socket mid-fight) banishes the curse and stills the earthquakes permanently! Rewards: 1,500 gp from grateful town elders and the Golden Vault, a periapt of proof against poison (or +1 weapon), and advancement to level 9.",
        },
        {
          id: "kftgv-ch10-map",
          kind: "dm-notes",
          title: "ASCII Map — Sunken Arena & Xeluan's Tomb",
          text: [
            "       N        SUNKEN ARENA & XELUAN'S TOMB            # = Door/Grate",
            "       ^                                                = = Stairs",
            "  ARENA LEVEL                    SUBTERRANEAN TOMB      * = Target",
            "  +---------------+              +-------+-------+",
            "  | S1 VIP Box    |              | S4    # S5    |",
            "  +-------#-------+              |Mining |History|",
            "  |   S2 *        |              |Tunnel | Hall  |",
            "  |  Arena Pit    |              | (===) |       |",
            "  | (Reliquary *) |              +-------+---#---+",
            "  |    [S3 #]     |                      |       |",
            "  +---------------+              +-------#-------+",
            "                                 | S6 *  Crypt   |",
            "  Legend: S2 * = Shard Showcase  | Giant's Heart |",
            "          S3 # = Beast Grate     +---------------+",
            "          S6 * = Heart Socket & Shard Elemental",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 11 — Heart of Ashes (Level 9)
    // =========================================================================
    {
      title: "Heart of Ashes",
      order: 11,
      levelRange: "9",
      location: "Cult Temple",
      description:
        "A catastrophic ritual is draining the life from an entire realm, turning fertile valleys into choking gray ash while tearing the royal sanctuary upward into a volcanic cult temple. The Golden Vault dispatches the crew into the cinder-choked shrine to bypass fanatical zealots and elemental guardians, steal back the king's magically excised Heart of Ashes, and break the ritual before the land crumbles into the rift.",
      sections: [
        {
          id: "kftgv-ch11-s1",
          kind: "read-aloud",
          title: "Scene: Ash Falling Like Snow",
          text: "Warm gray cinders drift lazily from a bruised orange sky as you climb the fractured basalt steps of the Cinder Temple. Great iron braziers hiss with white-hot embers along the colonnade, illuminating robed acolytes chanting in ragged unison. Deep inside the volcanic nave, a pulsing ruby-and-ash glow beats like a dying furnace—drawing the warmth out of the air with every throb.",
        },
        {
          id: "kftgv-ch11-s2",
          kind: "dm-notes",
          title: "Golden Vault Brief, Volcanic Hazards & Infiltration",
          text: "Starting Level: 9. Objective: Infiltrate the Cinder Cult Temple perched over the volcanic rift, extract the living Heart of Ashes from the Ritual Sanctum (H6) without extinguishing its fragile flame, and deliver it to the royal healers waiting at the valley overlook.\n\nEnvironmental Hazard — Ash & Rift Quakes: Thick ash lightly obscures outer courtyards (Perception checks rely on sound or dim light). Every 30 minutes, a rift pulse drops loose masonry (DEX save DC 14 or 2d6 bludgeoning damage) and shifts floating stone bridges.\n\nKey NPCs:\n- High Ritualist Vaelen (or Cinder High Priest): Ruthless cult mastermind overseeing the life-siphoning rite in H6; believes burning the old realm will forge an immortal ash-kingdom.\n- Reluctant Acolyte Mirra: A terrified novice sweeping the Cloister (H2) who realizes the ritual is killing her own family in the valley. Persuasion DC 14 convinces her to hand over a spare cult censor (grants advantage on Deception disguises) and reveal the secret ash-flue into H5.\n- Infiltration Angles: (1) Disguised as ash-pilgrims joining the evening procession through the Colonnade (H1, Deception DC 15); (2) Scaling the fractured cliff buttress to the Bell Spire (H4, Athletics DC 15); (3) Navigating the cooling lava tube beneath the Ossuary (H3).",
        },
        {
          id: "kftgv-ch11-s3",
          kind: "handout",
          title: "Handout: Cult Liturgy & Brazier Sequence",
          text: "CHARRED PARCHMENT RECOVERED FROM A DEFEATED COURIER\n'To cross the Ember Bridge (H5) unburned, recite the Three Cinders while carrying a lit temple censer:\n  1. First, the Spark (Brazier of Dawn — West).\n  2. Second, the Flame (Brazier of Noon — Center).\n  3. Third, the Ash (Brazier of Dusk — East).\nWarning: The bound Salamander sleeps coiled around the central altar pit. Strike metal loudly or spill water on the lava trough, and it wakes instantly.'",
        },
        {
          id: "kftgv-ch11-s4",
          kind: "dm-notes",
          title: "Outer Temple — Colonnade, Cloister, Ossuary & Spire (H1–H4)",
          text: "- Area H1 (Ash Colonnade): Guarded by 2 Heart of Ashes Cultists checking pilgrims' forehead ash-marks. Wearing stolen robes and carrying a censer lets the party walk straight past (Deception DC 14).\n- Area H2 (Soot Cloister): Living quarters and scriptorium where Novice Mirra works. Contains spare crimson-and-gray cult robes, 2 potions of fire resistance hidden in the infirmary chest (Investigation DC 14), and a narrow ash-flue bypassing H3.\n- Area H3 (Lava-Tube Ossuary): Dimly lit catacomb lined with charred relics and bubbling magma vents (stepping into vents deals 3d6 fire damage). A patrolling cultist and flickering heat-haze require Stealth DC 14.\n- Area H4 (Shattered Bell Spire): Overlooks the Ember Bridge (H5). Ringing the cracked iron bell creates a temple-wide distraction that pulls 2 cultists away from H6 for 3 minutes, or lets sniper/caster PCs cover the bridge.",
        },
        {
          id: "kftgv-ch11-s5",
          kind: "dm-notes",
          title: "Ember Bridge, Ritual Sanctum, Boss Fight & Escape (H5–H6)",
          text: "- Area H5 (The Ember Bridge): Narrow basalt arch spanning a 40-ft. magma fissure. Enchanted braziers flare with 20-ft. flame walls unless silenced in West-Center-East order (Arcana DC 15 or following the liturgy handout).\n- Area H6 (Ritual Sanctum): Vaulted volcanic nave where 5 Heart of Ashes Cultists chant around a levitating glass urn containing the glowing Heart of Ashes, guarded by a coiled Fire and Darkness Salamander beside the magma trough.\n- Boss Tactics: Cultists use fire-bolt volleys and try to push intruders toward the lava channels while the Salamander grapples melee fighters with its heated tail. Lifting the Heart urn requires an Action + Arcana or Sleight of Hand DC 15 to sever the tether cleanly (failure deals 3d6 necrotic/fire backlash, CON save DC 15 half).\n- Escape & Rewards: Once the Heart is taken, the temple begins collapsing into the rift—run a thrilling 3-round dash back across H5 and out H1! Rewards: 1,800 gp, a ring of fire resistance (or flame tongue dagger), and advancement to level 10.",
        },
        {
          id: "kftgv-ch11-map",
          kind: "dm-notes",
          title: "ASCII Map — Cinder Cult Temple Over the Rift",
          text: [
            "       N         CINDER CULT TEMPLE (Volcanic Rift)     # = Door",
            "       ^                                                = = Bridge/Stair",
            "  +---------------+     ~~~~~~~~~~~~~~~~~~~             ~ = Magma Rift",
            "  | H4 Bell Spire |     ~   MAGMA RIFT    ~             * = Target",
            "  +-------#-------+     ~~~~~~~~~~~~~~~~~~~",
            "  | H2    # H1    |             ||",
            "  |Cloist.#Colon- |       +-----==-----+",
            "  |(Mirra)| nade  |       | H5  Ember  |",
            "  +---#---+---#---+       |   Bridge   |",
            "  | H3    # Entry |       +-----==-----+",
            "  |Ossuary| Steps |             ||",
            "  +-------+-------+     +-------##-------+",
            "                        | H6 *  Ritual   |  Legend: H2 = Cult Robes",
            "  H5 = W-C-E Braziers   |    Sanctum     |  H4 = Distraction Bell",
            "  H6 * = Heart Urn      | (Salamander)   |  H6 = 5 Cultists + Urn",
            "                        +----------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 12 — The Stygian Gambit Act II (Level 10)
    // =========================================================================
    {
      title: "The Stygian Gambit Act II",
      order: 12,
      levelRange: "10",
      location: "Infernal",
      description:
        "After the humiliation of the Nine Hells Casino heist, Quentin Togglepocket's infernal backers have called in their markers—hosting an invitation-only planar masquerade inside an obsidian Infernal Embassy to auction off seized Golden Vault soul-contracts and the Stygian Master Chip. The crew must crash the infernal gala in high-society disguise, outwit the rigged croupier, bypass imp dealers and salamander enforcers, and cash out the soul-ledgers before the planar doors seal.",
      sections: [
        {
          id: "kftgv-ch12-s1",
          kind: "read-aloud",
          title: "Scene: Masquerade in the Obsidian Embassy",
          text: "Chandeliers of hovering soul-fire cast amber light across the grand ballroom of the Infernal Embassy, where masked planar aristocrats waltz to a string quartet of brass automatons. Beyond velvet-roped arches, high-roller baccarat tables gleam with red-gold chips etched with mortal names. At the head table, a razor-smiled croupier taps a silver cane—waiting for someone bold enough to bet everything.",
        },
        {
          id: "kftgv-ch12-s2",
          kind: "dm-notes",
          title: "Golden Vault Brief, Masquerade Cover & Infernal Rules",
          text: "Starting Level: 10. Objective: Infiltrate the Infernal Embassy Masquerade, steal the Soul-Ledger Case and Stygian Master Chip from the Planar Counting Vault (I6), and void the Golden Vault's compromised contracts before midnight when the planar archway snaps shut.\n\nInfernal Gala Etiquette: Every guest must wear a horned or gilded mask and check overt armor at the vestibule—though enchanted glamoured attire and concealed foci pass easily (Deception or Performance DC 15). Breaking planar hospitality openly alerts the entire floor; winning social leverage or striking cleanly behind locked doors is rewarded.\n\nKey NPCs:\n- The Stygian Croupier: Suave, ruthless infernal host running the High-Roller Salon (I2). Carries one half of the brass Vault Seal; loves ego-driven wagers and will bet his signet ring on a high-stakes hand if baited (Persuasion or Deception DC 16).\n- Quentin Togglepocket (Demoted Concierge): Reduced to serving sulfur-champagne after Chapter 2! Bitter toward his infernal overlords—if the party promises him a clean slate and 300 gp (Persuasion DC 15), he quietly slips them the staff key to the Brimstone Gallery (I4) and warns where the salamander enforcers wait.",
        },
        {
          id: "kftgv-ch12-s3",
          kind: "handout",
          title: "Handout: Infernal Gala Mask Card & Vault Protocol",
          text: "OBSIDIAN EMBASSY — INVITATION FOR BEARER & RETINUE\nDress Code: Formal Masquerade. Blades longer than a palm are strictly forbidden on the ballroom floor.\n\nWhispered Tip from Golden Vault Inside Contact:\n- The Counting Vault (I6) opens only when BOTH halves of the Infernal Seal are pressed to the door (one held by the Croupier in I2, one locked in the Contract Archive I5) OR bypassed with Arcana DC 18 + Thieves' Tools DC 17.\n- When the croupier realizes he's been had, he rings a brass bell under the felt—summoning two Imp Dealers and two Salamander Enforcers from the Hearth Alcove (I4).",
        },
        {
          id: "kftgv-ch12-s4",
          kind: "dm-notes",
          title: "Public Gala & Back-Rooms — Ballroom, Salon & Hearth (I1–I4)",
          text: "- Area I1 (Planar Vestibule & Portal Arch): Shimmering brimstone doorway linking back to the Material Plane. Two barbed/armored doorwardens inspect invitations (Deception DC 15 for forged cards).\n- Area I2 (Masquerade Ballroom & High-Roller Salon): Crowded with planar nobles, 2 Imp Dealers watching the felt, and the Stygian Croupier. A PC can pickpocket the Croupier's seal-half (Sleight of Hand DC 17) during a toast, win it at cards (Gaming Set DC 16), or distract him with a staged duel.\n- Area I3 (Sulfur Cellar & Service Corridor): Dim backstage hall where Quentin Togglepocket sulks beside champagne racks. Secret peepholes overlook I2 and I5 (Investigation DC 14).\n- Area I4 (Hearth Alcove): Blazing magma fireplace where 2 Fire and Darkness Salamander enforcers lounge on iron chains until the Croupier's bell rings. Jamming the bell wire in I3 (Thieves' Tools DC 15) delays their arrival by 2 full rounds!",
        },
        {
          id: "kftgv-ch12-s5",
          kind: "dm-notes",
          title: "Contract Archive, Counting Vault, Cash-Out Fight & Escape (I5–I6)",
          text: "- Area I5 (Contract Archive): Shelved with scrolling infernal deeds. An arcane warded lectern (Arcana DC 16 to disarm; failure deals 4d8 fire damage, DEX save DC 16 half) holds the second half of the Infernal Seal plus blackmail leverage on a corrupt Material Plane duke.\n- Area I6 (Planar Counting Vault): Sealed obsidian chamber containing the Soul-Ledger Case, the glowing Stygian Master Chip, and 2,000 gp in infernal platinum trade bars. Lifting the ledger without swapping an inked blank triggers a silent ward notifying the Croupier.\n- Boss Complication — Cashing Out: As the crew heads back toward the Portal Arch (I1), the Croupier calls in infernal muscle—2 Imp Dealers harass casters from invisibility while 2 Salamander Enforcers block the ballroom archway with sweeping spears and fire auras.\n- Escape & Rewards: Burning the compromised soul-contracts in the Hearth or diving through the Portal Arch (I1) before the midnight chime completes the heist. Rewards: 2,200 gp, a mantle of spell resistance (or +2 weapon/focus), and advancement to level 11.",
        },
        {
          id: "kftgv-ch12-map",
          kind: "dm-notes",
          title: "ASCII Map — Obsidian Infernal Embassy",
          text: [
            "       N        OBSIDIAN EMBASSY (Infernal Gala)        # = Door",
            "       ^                                                * = Target",
            "  +-------+---------------+-------+                     @ = Portal",
            "  | I5    # I6 *          # I4    |",
            "  |Archive| Counting Vault|Hearth |",
            "  |(Seal) | (Soul-Ledger) |(Sala- |",
            "  +---#---+-------#-------+manders|",
            "  | I3    # I2            #       |",
            "  |Service|  Masquerade   |       |",
            "  |(Quent.|  Ballroom &   | High- |",
            "  |  in)  |  Salon (Imps) |Roller |",
            "  +-------+-------#-------+-------+",
            "          | I1 @  Vestibule       |  Legend: I1 @ = Planar Exit Arch",
            "          | (Portal to Material)  |  I2 = Croupier (Seal Half #1)",
            "          +-----------------------+  I5 = Seal Half #2  I6 * = Ledger",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 13 — Fire and Darkness (Level 11)
    // =========================================================================
    {
      title: "Fire and Darkness",
      order: 13,
      levelRange: "11",
      location: "Efreeti Fortress",
      description:
        "For the ultimate Golden Vault commission, the party travels to the Elemental Plane of Fire to breach Brimstone Hold—the magma-ringed brass fortress of Efreeti Lord Klax. Locked inside the innermost treasury lies the corrupting Book of Vile Darkness, and the crew must ride iron-hulled barge cranes past planar sentries, disable arcane brass wards, evade or defeat the Efreeti Fortress Warden and salamander guards, and escape with the dread artifact before Klax unlocks its power.",
      sections: [
        {
          id: "kftgv-ch13-s1",
          kind: "read-aloud",
          title: "Scene: Brass Battlements Over the Sea of Fire",
          text: "Waves of molten gold lap against the obsidian pier of Brimstone Hold as an iron-plated dragon-turtle barge grinds into the harbor crane. Overhead, brass turrets shimmer in a heat haze fierce enough to blister unwarded skin. Somewhere deep within those towering bronze walls, chained inside a vault of cold iron and shadow, rests the Book of Vile Darkness—and the entire fortress is awake.",
        },
        {
          id: "kftgv-ch13-s2",
          kind: "dm-notes",
          title: "Golden Vault Brief, Planar Prep & Infiltration Routes",
          text: "Starting Level: 11. Objective: Breaching Brimstone Hold on the Elemental Plane of Fire to steal the Book of Vile Darkness from Efreeti Lord Klax's Inner Brass Archive (F6) and seal it inside the Golden Vault's lead-and-silver containment chest without succumbing to its corruption.\n\nPlanar Survival: Extreme heat forces CON saves unless characters have fire resistance, magical cooling, or Golden Vault-supplied ice-amulets (valid for 12 hours). Emphasize preparation before boarding the trader barge.\n\nKey NPCs:\n- Efreeti Lord Klax / Efreeti Fortress Warden: Towering, arrogant fire-genie commander who prides himself on Brimstone Hold's 'impenetrable' brass vault. Spends the evening hosting an arms inspection in the Courtyard (F2) before retiring to the Inner Sanctum (F5).\n- Captain Vexra (Iron Barge Pilot): Mercenary fire-genasi smuggler hired by the Golden Vault to dock at the Harbor Quay (F1) and hold her crane-barge ready for exactly 3 hours—if the fortress horn sounds, she gives the crew 5 minutes before cutting lines.\n- Infiltration Options: (1) Stow away inside iron cargo crates hoisted by the Harbor Crane (F1, Stealth DC 15); (2) Pose as planar arms appraisers invited to inspect Klax's forge (Deception DC 16); (3) Fly or spider-climb the magma-vent chimney into the Upper Guardwalk (F4, Athletics DC 16).",
        },
        {
          id: "kftgv-ch13-s3",
          kind: "handout",
          title: "Handout: Golden Vault Final Dispatch — Key #13",
          text: "GOLDEN VAULT FINAL COMMISSION — EYES ONLY\nTarget: The Book of Vile Darkness (Bound in blackened hide, chained with cold iron).\nCRITICAL WARNING: Do NOT open, read, or attune to the tome. Place it directly into the supplied silver-lined stasis box using iron gauntlets.\n\nIntelligence from Brimstone Hold:\n- Iron-hulled trader barges unload at the Quay (F1) via overhead crane every three hours.\n- Three Salamander Guards patrol the Magma Foundry (F3) and Barracks.\n- The Inner Brass Vault (F6) is sealed by a planar flame-curtain linked to two rune-braziers in the Warden's Hall (F5).\n- Extraction: Signal Captain Vexra with the blue flare-crystal from the Quay.",
        },
        {
          id: "kftgv-ch13-s4",
          kind: "dm-notes",
          title: "Outer Fortress — Harbor Quay, Courtyard & Foundry (F1–F4)",
          text: "- Area F1 (Harbor Quay & Crane): Lava-proof iron piers where cargo nets swing up 40 ft. into the loading yard. Two salamander dock-inspectors check manifests (Deception DC 15 or Stealth DC 16 inside crates).\n- Area F2 (Brimstone Courtyard): Open basalt plaza crisscrossed by sunken magma channels (10 ft. wide, 4d10 fire damage if fallen into). Creating a forge-pipe blowout in F3 draws guards here, clearing the upper stair.\n- Area F3 (Magma Foundry & Barracks): Roaring furnaces where 3 Fire and Darkness Salamanders temper brass weapons. Sabotaging the coolant valve (Investigation DC 15, Athletics DC 15) blankets F2–F3 in blinding steam for 2 minutes.\n- Area F4 (Upper Guardwalk & Alarm Horn): Catwalk ringing the inner keep. Disabling the massive brass alarm horn (Thieves' Tools DC 16 or Silence spell) prevents fortress-wide lockdown if combat breaks out in F5.",
        },
        {
          id: "kftgv-ch13-s5",
          kind: "dm-notes",
          title: "Warden's Hall, Brass Vault, Finale Tactics & Escape (F5–F6)",
          text: "- Area F5 (Warden's Hall & Rune-Braziers): Opulent brass throne hall where the Efreeti Fortress Warden holds court alongside salamander bodyguards. Extinguishing or reversing the two obsidian rune-braziers (Arcana DC 16 or Dispel Magic) drops the planar flame-curtain sealing F6.\n- Area F6 (Inner Brass Archive): Spherical vault of cold iron and etched brass housing the chained Book of Vile Darkness on a floating basalt altar, plus 3,000 gp in planar gems and a carpet of flying (or cloak of displacement). Breaking the cold-iron chain takes Thieves' Tools DC 17 or Athletics DC 18.\n- Boss Finale — Fire and Darkness: If alerted, the Efreeti Fortress Warden conjures walls of fire to split the party while 3 Salamander Guards close in to grapple the carrier of the stasis box. Smart crews use cold/force damage, banish or restrain the Warden, and race for the crane-barge.\n- Escape & Campaign Finale: Firing the blue flare-crystal brings Captain Vexra's iron barge gliding through the magma spray as brass catapults rain fire behind the crew! Delivering the sealed Book of Vile Darkness to the Golden Vault earns legendary status, 5,000 gp, a legendary boon or very rare magic item per hero, and advancement to level 12.",
        },
        {
          id: "kftgv-ch13-map",
          kind: "dm-notes",
          title: "ASCII Map — Brimstone Hold (Efreeti Fortress)",
          text: [
            "       N        BRIMSTONE HOLD (Plane of Fire)          # = Door",
            "       ^                                                = = Crane/Stair",
            "  ~~~~~~~~~~~~~~ SEA OF MOLTEN FIRE ~~~~~~~~~~~~~~      ~ = Magma",
            "                    | (Iron Barge)                      * = Target",
            "             +------+------+",
            "             | F1   Quay   |",
            "             |  & Crane == |",
            "             +------#------+",
            "      +-------------+-------------+",
            "      | F3 Foundry  # F2 Brimstone|",
            "      | (3 Salam.)  |  Courtyard  |",
            "      +------#------+------#------+",
            "             |             |",
            "      +------+-------------+------+",
            "      | F4  Upper Guardwalk (Horn)|   Legend: F1 = Extraction Barge",
            "      +-------------#-------------+   F3 = Steam Sabotage Valve",
            "      | F5 Warden's Hall (Braziers|   F5 = Efreeti Fortress Warden",
            "      +-------------#-------------+   F6 * = Book of Vile Darkness",
            "      | F6 * Inner Brass Archive  |",
            "      +---------------------------+",
          ].join("\n"),
        },
      ],
    },
  ];
}
