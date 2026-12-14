import type { TemplateChapter } from "../../types";

/**
 * Full 3-chapter DM guide structure for Desert of Desolation (I3-5:
 * Pharaoh, Oasis of the White Palm, and Lost Tomb of Martek).
 * Preserves exact canonical order (1-3), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function i35Chapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Pharaoh (Levels 5-7)
    // =========================================================================
    {
      title: "Pharaoh",
      order: 1,
      levelRange: "5-7",
      location: "Desert of Desolation",
      description:
        "Stranded across the blistering Desert of Desolation, the party discovers the half-buried Sunken City of Pazar and encounters the restless apparition of Pharaoh Amun-Re. Cursed by the gods for his mortal vanity, Amun-Re cannot pass into the afterlife until adventurers break into his own theft-proof Great Pyramid, brave the Maze of Mirrors, Pit of Spikes, Gallery of Statues, and Star Chamber, and steal both the Staff of Ruling and the first Star Gem of Martek.",
      sections: [
        {
          id: "i35-ch1-s1",
          kind: "read-aloud",
          title: "Scene: The Apparition Above the Sunken Ruins",
          text: "Crimson twilight bleeds across an endless sea of wind-scoured dunes. Half-submerged limestone obelisks jut like broken teeth from the drifting sand, marking the ruined avenues of Pazar. As the desert wind drops to a sudden hush, shimmering golden dust coils above a cracked plaza and takes the tall, regal shape of a crowned pharaoh. His hollow eyes burn with ancient grief as his outstretched hand points toward a distant pyramid piercing the horizon.",
        },
        {
          id: "i35-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Amun-Re's Curse & Desert Survival",
          text: "Starting Level: 5. Milestones: Advance to level 6 after bypassing the False Tomb and surviving the lower trap galleries; advance to level 7 upon escaping the Great Pyramid with the Staff of Ruling and the first Star Gem.\n\nThe Ironic Curse of Amun-Re:\n- In life, Pharaoh Amun-Re bankrupted his realm to construct an impregnable pyramid and hoarded two sacred artifacts—the Staff of Ruling and the Star Gem of Mo-Pelar (one of Martek's Star Gems). As punishment for his pride, the gods bound his spirit to wander the burning sands until mortals successfully rob his tomb and carry both relics beyond its threshold.\n- Amun-Re wants the heroes to succeed, yet the ancient wards he commissioned compel his pyramid's traps, undead guardians, and even his bound tomb-aspect to resist intruders.\n\nDesert Survival & Travel:\n- Heat & Water: Each traveler needs 2 gallons of water per day in scorching heat (CON DC 12 at dusk or 1 level of exhaustion; disadvantage in medium or heavy armor unless marching at night).\n- Navigation & Hazards: Wisdom (Survival) DC 13 keeps the party on bearing; failure adds 1d4 hours of wandering and risks a stinging sandstorm or an ambush by 2 giant scorpions.\n- Faction Hook — The Thunes Dervishes: Nomadic guardians who revere the desert ruins. Their tribal elder vanished inside the pyramid weeks ago; offering to find him turns wary nomads into vital guides.",
        },
        {
          id: "i35-ch1-s3",
          kind: "dm-notes",
          title: "Sunken City of Pazar & Amun-Re's Apparition (Areas P1–P3)",
          text: "The ruined city serves as both a warning and the campaign's inciting mystery:\n- Area P1 (Half-Buried Colonnade): Weathered hieroglyphs depict a thriving river valley turned to dust after a great magical catastrophe (History or Religion DC 13 identifies the ancient kingdom and mentions the legendary archmage Martek).\n- Area P2 (Shattered Plaza of the Vision): At dusk or dawn, Pharaoh Amun-Re's translucent apparition manifests above the central plinth. He speaks in echoing riddles (see Handout), pleading with the party to breach his pyramid and claim his royal regalia. A Wisdom (Insight) DC 13 check confirms his torment is genuine, though his regal pride prevents him from simply handing over the tomb's blueprints.\n- Area P3 (Thunes Dervish Encampment): Sheltered behind a windbreak of fallen masonry, a band of Thunes nomads watches travelers closely. A Charisma (Persuasion) DC 14 check—or swearing an oath to rescue their missing elder inside the pyramid—earns 4 extra waterskins, camel rations, and a crucial tip: the pyramid's uppermost burial chamber is a deliberate decoy meant to fool tomb-robbers.",
        },
        {
          id: "i35-ch1-s4",
          kind: "dm-notes",
          title: "Great Pyramid Entry, False Tomb & Pit of Spikes (Areas G1–G4)",
          text: "The Great Pyramid rises four hundred feet above the dunes, its casing stones slick with blown grit:\n- Area G1 (Sphinx Portico & Sealed Ramp): A sand-choked ramp leads to a monolithic sandstone slab. Investigation DC 14 spots recessed counterweight channels; Athletics DC 15 or applying leverage to the hidden release pins slides the door inward.\n- Area G2 (The False Plundered Tomb): Strewn with shattered alabaster jars, gnawed bones, and an overturned gilded sarcophagus to convince intruders the tomb was already looted. Investigation DC 15 uncovers a concealed bronze latch inside the jaw of a carved jackal relief, opening a steep stairwell down to the true corridors.\n- Area G3 (Pit of Spikes & Pendulum Hall): A 40-foot hallway lined with muraled walls concealing counterweighted flagstones (Perception DC 15 to spot mortar seams; Thieves' Tools DC 15 to wedge the mechanism). Stepping on the center tiles drops victims 20 feet onto poisoned bronze spikes (DEX DC 15 save or 4d6 piercing plus 2d6 poison damage) while a swinging crescent blade sweeps the lip.\n- Area G4 (Guardroom of Bound Servants): Four skeletal warriors and 3 tomb mummies march an endless figure-eight patrol around sandstone braziers. Stealth DC 14 lets the party slip past between circuits; combat draws noise checks from adjacent corridors.",
        },
        {
          id: "i35-ch1-s5",
          kind: "dm-notes",
          title: "Maze of Mirrors & Gallery of Statues (Areas G5–G8)",
          text: "Beyond the guardroom, Amun-Re's architects layered illusion and protocol to break intruders:\n- Area G5 (The Maze of Mirrors): Interlocking corridors paneled in polished bronze and obsidian glass create infinite reflections and shimmering heat-mists. Navigating without losing direction requires Survival or Investigation DC 15 per intersection (chalk marks or knotted rope grant advantage). Shattering a mirror releases a harsh chime and summons a spectral wraith-guardian; spotting the single dull, non-reflective panel (Perception DC 16) reveals the exit.\n- Area G6 (Gallery of Statues): Twelve towering sandstone statues depict Amun-Re's courtiers flanking a radiant sun-disk altar. History or Religion DC 14 recalls old royal etiquette: mortals must bow before the sun-disk rather than the pharaoh's effigy. Bowing to the pharaoh or marching through unbowed triggers wall dart-slits (DEX DC 14 or 3d6 piercing) and animates two sandstone guardians.\n- Area G7 (Sunken Cistern & Scorpion Den): A cracked reservoir holding brackish water and the missing Thunes dervish elder perched atop a broken pillar above 3 giant scorpions. Rescuing him earns a Thunes signet ring (grants immediate favor with desert tribes in Chapter 2).\n- Area G8 (Vertical Shaft of Weights): A 60-foot bronze sand-clock lift connects the lower galleries to the upper sanctum. Balancing the sand counterweights (Investigation DC 14) raises the platform smoothly.",
        },
        {
          id: "i35-ch1-s6",
          kind: "dm-notes",
          title: "The Star Chamber & Amun-Re's Inner Sanctum (Areas G9–G10)",
          text: "The pyramid's heart rewards observation before brute force:\n- Area G9 (The Star Chamber): A vaulted chamber inlaid with lapis lazuli and gold stars mirroring the desert heavens. A rotating brass sun-pointer sits on a central dais. Arcana or Investigation DC 15 aligns the pointer with the northern star-cluster shown in Amun-Re's vision, unsealing the inner vault cleanly. Forcing the lock triggers a sweeping radiant beam (CON DC 15 or 5d8 radiant damage, half on success).\n- Area G10 (Royal Burial Vault & Ghost Pharaoh): Beneath a canopy of faded silk rests Amun-Re's true sarcophagus, holding the Staff of Ruling (a golden scepter granting authority over lesser desert undead) and the Star Gem of Mo-Pelar (first of Martek's Star Gems, glowing faintly toward the oasis).\n- Boss Tactics: Touching either relic awakens Amun-Re's bound Ghost Pharaoh aspect alongside 2 tomb mummies. Play this as a tragic duel—his bound form fights fiercely with necrotic chill, fear gaze, and mummy rot, while his echoing voice urges the heroes not to falter. Once defeated or once both relics cross the vault threshold, the curse shatters in a cascade of golden light. Amun-Re's freed spirit thanks the party, reveals the desert's deeper blight, and points them toward the Oasis of the White Palm.",
        },
        {
          id: "i35-ch1-s7",
          kind: "handout",
          title: "Handout: Pharaoh Amun-Re's Prophetic Vision",
          text: "INSCRIPTION FROM THE SHATTERED PLAZA OF PAZAR:\n\"I built a mountain of stone to defy time, and locked the sun's scepter and a fallen star within my breast. For my vanity, the heavens chained me to the burning wind.\n\nSeekers of mercy: scorn the broken tomb that greets the greedy eye. Walk past iron teeth and silver reflections, bow not to the king of dust but to the burning disk above him, and turn the brass needle toward the northern crown of stars. Lift the Staff of Ruling and the Star Gem from my cold hands, and carry their light to the Oasis of the White Palm—only then shall a proud king know rest.\"",
        },
        {
          id: "i35-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Great Pyramid of Amun-Re",
          text: [
            "        N         GREAT PYRAMID OF AMUN-RE (I3)          # = Door",
            "        ^                                                = = Stairs/Lift",
            "                  +-------------------+                  * = Trap/Hazard",
            "                  | G10 ROYAL VAULT   |  (Staff of Ruling",
            "                  |   (Ghost Pharaoh) |   & Star Gem #1)",
            "                  +---------#---------+",
            "                            |",
            "                  +---------+---------+",
            "                  | G9 STAR CHAMBER * |  (Lapis Dome & Brass Pointer)",
            "                  +---------=---------+",
            "                            | (Sand-Clock Lift G8)",
            "  +---------------+---------+---------+---------------+",
            "  | G7 Sunken     # G6 GALLERY OF     # G5 MAZE OF    |",
            "  | Cistern ~ ~   |    STATUES *      |   MIRRORS *   |",
            "  | (Elder/Scorp) | (Sun-Disk Altar)  | (False Panels)|",
            "  +---------------+-------------------+-------#-------+",
            "                                              |",
            "  +---------------+-------------------+-------+-------+",
            "  | G1 Sphinx     # G2 FALSE TOMB     # G3 PIT OF   * |",
            "  | Entry Ramp    | (Decoy & Latch)   | SPIKES & BLADE|",
            "  +---------------+-------------------+-------#-------+",
            "                                              |",
            "                                      +-------+-------+",
            "                                      | G4 GUARDROOM  |",
            "                                      | (Mummies/Skel)|",
            "                                      +---------------+",
            "Legend: P1-P3 Sunken City of Pazar (South Approach) | ~ = Water/Cistern",
            " G1-G4 Outer & False Tomb | G5-G8 Mid Galleries | G9-G10 Inner Sanctum",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Oasis of the White Palm (Levels 7-9)
    // =========================================================================
    {
      title: "Oasis of the White Palm",
      order: 2,
      levelRange: "7-9",
      location: "Desert Oasis",
      description:
        "Guided by the first Star Gem to the verdant Oasis of the White Palm, the party arrives amid the wedding celebrations of Sheikh Khalith's household—only for the bride, Princess Shadalah, to be abducted in the night. Unraveling treacherous tribal politics between Dervish nomads and Efreeti-backed conspirators, the heroes infiltrate the subterranean Temple of Set, cross the Sunken City of Phoenix, and delve into the Tomb of the First Sheikhs to rescue Shadalah and claim the second Star Gem.",
      sections: [
        {
          id: "i35-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Silk Pavilions and a Stolen Bride",
          text: "Beneath a canopy of pale-barked date palms, turquoise springwater mirrors hundreds of brass lanterns strung across embroidered wedding tents. Lutes and tambourines pulse through the warm evening air—until a sudden, dry gust extinguishes half the torches. From the bridal pavilion erupts a chorus of panicked shouts, and in the flickering dark a guard holds up a torn strip of crimson veil smelling faintly of myrrh and serpent musk.",
        },
        {
          id: "i35-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Tribal Politics & Desert Factions",
          text: "Starting Level: 7. Milestones: Advance to level 8 after clearing the Temple of Set and uncovering the Efreeti-cult alliance; advance to level 9 upon rescuing Shadalah and recovering the second Star Gem from the Tomb of the First Sheikhs.\n\nKey Factions & Intrigue:\n- Sheikh Khalith & Prince Hassan: Proud rulers of the Oasis of the White Palm. Hassan's marriage to Princess Shadalah of the Dupari nomads was meant to unite the desert tribes. If Shadalah is not found swiftly, the Dupari will accuse Khalith of treachery and ignite a tribal war.\n- The Dupari & Thunes Dervishes: Suspicious of oasis courts. If the party rescued the Thunes elder in Chapter 1 (or presents his signet), Dervish scouts immediately trust the heroes and share desert intelligence.\n- The Secret Cult of Set: Led by a treacherous oasis vizier and the High Priest of Set, operating from a buried basalt temple beneath a nearby monolith. They abducted Shadalah both to shatter the tribal truce and to use her bloodline to unlock the ancient Crypt of Badr al-Mosak.\n- Efreeti Pasha's Agents: Fire-born emissaries supplying the Set cult with gold and elemental wards to keep the Desert of Desolation divided and cursed.",
        },
        {
          id: "i35-ch2-s3",
          kind: "dm-notes",
          title: "Oasis Investigation & Ambush at the Wells (Areas O1–O4)",
          text: "Reward social investigation and stealth before plunging into combat:\n- Area O1 (Grand Pavilion of Sheikh Khalith): Khalith receives the party privately (Persuasion DC 14 earns a royal writ granting unrestricted access to the oasis and 500 gp advance). Watch the vizier standing silently behind the dais—Insight DC 15 catches a flicker of satisfaction when Khalith mentions the Dupari threat.\n- Area O2 (Shadalah's Bridal Tent): Investigation DC 14 discovers a dropped brass serpent-clasp beneath a fallen cushion and a hidden sand-scratched note left by Shadalah warning of \"the black stone south of the wells.\" Survival DC 15 tracks jackal prints shifting cleanly into booted footprints heading toward the outer cisterns.\n- Area O3 (Spice Bazaar & Informants): Questioning merchants (Persuasion or Intimidation DC 14) identifies a nervous spice-broker paid to smuggle lamp oil and caged vipers out to the southern dunes.\n- Area O4 (Ambush at the Outer Wells): At midnight, 5 jackalwere raiders disguised as camel-drovers surround the party near the water troughs. Tactics: they use *Sleep Gaze* on low-Wisdom targets before shifting into hybrid forms. Interrogating a surviving raider (Intimidation DC 14) reveals the secret door on the basalt monolith leading into the Temple of Set.",
        },
        {
          id: "i35-ch2-s4",
          kind: "dm-notes",
          title: "The Temple of Set Beneath the Monolith (Areas S1–S5)",
          text: "Half a mile south of the palms, a charred black obelisk conceals a subterranean death-cult complex:\n- Area S1 (Monolith Descent): Investigation DC 14 locates a recessed serpent-eye stone; pressing it slides open a spiral stair reeking of incense.\n- Area S2 (Hall of Coiled Columns): Twin rows of viper-carved pillars hide pressure-triggered poison needle tubes in the bronze offering bowls (Perception DC 15 to spot; Thieves' Tools DC 15 to disarm; failure deals 4d6 poison damage, CON DC 14 for half).\n- Area S3 (Pit of the Sacred Constrictors): A sunken stone amphitheater patrolled by 2 giant constrictor snakes and 4 fanatical cultists who try to shove intruders into the pit.\n- Area S4 (Vizier's Study & Cipher Desk): Locked cedar chest (Thieves' Tools DC 15) holds coded dispatches sealed with an Efreeti flame-glyph. Deciphering them (Investigation or Arcana DC 14) exposes the oasis vizier as a traitor and reveals Shadalah was just transported west across the Sunken City of Phoenix to the Tomb of the First Sheikhs.\n- Area S5 (Serpent Sanctum): The High Priest of Set (CR 8 cleric) and 3 jackalwere bodyguards defend an obsidian altar wreathed in choking green smoke. Tactics: the High Priest opens with *Spirit Guardians* and *Hold Person*, using the altar for half cover. Shattering the obsidian basin ends the temple's desecration aura and weakens the Curse of the Desert.",
        },
        {
          id: "i35-ch2-s5",
          kind: "dm-notes",
          title: "Sunken City of Phoenix & Desert Crossing (Areas F1–F3)",
          text: "Following the cult's trail west brings the party to the wind-blasted ruins of an older desert metropolis:\n- Area F1 (Buried Avenues of Phoenix): Domed roofs and collapsed aqueducts protrude from copper-colored dunes. Halfway through the ruins, an Efreeti scout patrol (4 dust mephits and 2 fire-infused cult trackers) ambushes from rooftops, attempting to bury the party's trail in blinding grit.\n- Area F2 (Broken Sun-Gate & Dupari Outpost): A band of Dupari dervish outriders holds the western arch, believing Khalith's guards stole Shadalah. Presenting the brass serpent-clasp, the vizier's dispatches, or the Thunes signet (Persuasion DC 14) wins them over completely—they agree to guard the canyon rim and prevent Set reinforcements from trapping the party underground.\n- Area F3 (Basalt Causeway): A narrow, wind-scoured stone bridge spans a 100-foot ash chasm to the cliffside gates of the Tomb of the First Sheikhs. Sudden hot gusts demand Strength (Athletics) DC 14 checks for anyone crossing without a safety line.",
        },
        {
          id: "i35-ch2-s6",
          kind: "dm-notes",
          title: "Tomb of the First Sheikhs / Crypt of Badr al-Mosak (Areas B1–B5)",
          text: "Carved into the cliffside, the ancestral tomb of Badr al-Mosak guards both the captive bride and the second Star Gem:\n- Area B1 (Antechamber of the Banners): Faded tribal pennants hang over stone biers. History DC 14 identifies Badr al-Mosak as an ancient desert king who aided the archmage Martek against the Efreeti invasion.\n- Area B2 (Shifting Sand-Chute Corridor): Concealed ceiling louvers dump tons of loose sand when the far iron portcullis is lifted (Perception DC 15 to spot the chains; Thieves' Tools DC 15 to pin the louvers; failure requires DEX DC 15 or creatures are restrained in rising sand).\n- Area B3 (Holding Vault of Shadalah): A bound Efreeti lieutenant and 2 jackalwere wardens hold Princess Shadalah chained beside an iron brazier. Tactics: the Efreeti tries to bargain for the first Star Gem in exchange for Shadalah's life, then relies on *Wall of Fire* to split the party. Rescuing Shadalah yields a vital clue—she overheard the cultists say Badr al-Mosak's inner reliquary opens only to a rightful heir of the tribes.\n- Area B4 (Hall of the Honored Dead): Spectral sheikhs rise in silent judgment. If Shadalah speaks the ancient oath of peace (or the party refrains from looting the ancestral biers), the spirits bow and part; looting animates 3 tomb mummies.\n- Area B5 (Reliquary of the Second Star): Yields the **Star Gem of Aga-Pelar** (second Star Gem of Martek) and an engraved bronze astrolabe chart pointing toward the Sea of Glass. Returning Shadalah to the oasis unites the tribes, unmasks the vizier, and breaks the localized drought-curse over the White Palm.",
        },
        {
          id: "i35-ch2-s7",
          kind: "handout",
          title: "Handout: Oasis Wedding Proclamation & Missing Bride Notice",
          text: "SEALED DECREE OF SHEIKH KHALITH — OASIS OF THE WHITE PALM:\n\"By the waters of the White Palm, let all tribes witness the betrothal of Prince Hassan and Princess Shadalah of the Dupari, that peace may endure across the dunes.\"\n\nPRIVATE POSTSCRIPT (PRESSED INTO THE PARTY'S HAND AT DUSK):\n\"Strangers from the eastern sands—my son's bride has been stolen from beneath my own banners. Do not trust every whisper in my court. Search the bridal tent before dawn, trace the serpent-mark found near the outer wells, and bring Shadalah home before the Dupari draw steel. Gold, water, and the safe-conduct of every desert tribe shall be yours.\"",
        },
        {
          id: "i35-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Oasis, Temple of Set & Crypt of Badr al-Mosak",
          text: [
            "        N      OASIS OF THE WHITE PALM & SUB-DUNGEONS     # = Door",
            "        ^                                                 ~ = Oasis Pool",
            "  +-----------------------+     +----------------------------+",
            "  | B5 RELIQUARY (Gem #2) |     | O1 SHEIKH'S   ~ ~ ~ ~ ~    |",
            "  +-----------#-----------+     |   PAVILION    ~ White ~    |",
            "              |                 |               ~ Palm  ~ O2 |",
            "  +-----------+-----------+     | O3 Bazaar     ~ Pool  ~Tent|",
            "  | B4 HALL OF SHEIKHS    |     +-------------+--------------+ ",
            "  +-----------#-----------+                   | (Outer Wells O4)",
            "              |                         +-----+------+",
            "  +-----------+-----------+             | S1 MONOLITH|",
            "  | B3 SHADALAH'S VAULT   |             +-----=------+",
            "  +-----------#-----------+                   |",
            "              |                         +-----+--------------+ ",
            "  +-----------+-----------+             | S2 Coiled Hall *   |",
            "  | B2 Sand-Chute Trap *  |             +-----+-------+------+",
            "  +-----------#-----------+                   |       |",
            "              |                         +-----+---+ +-+------+",
            "  +-----------+-----------+             | S3 Pit  | | S4 Viz.|",
            "  | B1 Banners / F3 Bridge|=== [F1-F2]  | (Snakes)| | Study  |",
            "  +-----------------------+    Phoenix  +-----+---+ +-+------+",
            "                                              |",
            "                                        +-----+--------------+",
            "                                        | S5 SERPENT SANCTUM |",
            "                                        | (High Priest Set)  |",
            "                                        +--------------------+",
            "Legend: O1-O4 Oasis Hub | S1-S5 Temple of Set | F1-F3 Sunken Phoenix",
            " B1-B5 Tomb of the First Sheikhs (Crypt of Badr al-Mosak) | * = Trap",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Lost Tomb of Martek (Levels 9-10)
    // =========================================================================
    {
      title: "Lost Tomb of Martek",
      order: 3,
      levelRange: "9-10",
      location: "Tomb of Martek",
      description:
        "Guided by the recovered Star Gems, the heroes board a magical skyship-cloudskate to cross the vitrified Sea of Glass toward the Crystal Spire and Citadel of Martek. Mastering the gravity-twisting Mobius Tower and overcoming Martek's three-sphere tomb puzzles—the Sphinx Riddles, Elemental Trials, and Hall of Stars—they assemble the Sphere of Power to awaken the ancient archmage and confront Khalitharius the Blue Dragon and the Efreeti Pasha to restore the verdant lands of Raurin.",
      sections: [
        {
          id: "i35-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Sailing the Sea of Glass",
          text: "No dunes break the western horizon—only a blinding expanse of fused turquoise glass stretching as far as the eye can bear. Your diamond-keeled skyship hums softly as desert wind fills its iridescent sails, carving twin ribbons of frost-white spray across the vitrified plain. Dead ahead, refracted into seven shimmering rainbows, a colossal Crystal Spire pierces the cloudless sky like a beacon forged by forgotten gods.",
        },
        {
          id: "i35-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Sea of Glass & the Skyship of the Stars (Areas M1–M2)",
          text: "Starting Level: 9. Milestone: Advance to level 10 upon unlocking the Prism Gate and entering the Citadel of Martek.\n\nThe Sea of Glass (Area M1):\n- Centuries ago, the cataclysm that birthed the Desert of Desolation fused a vast plain of sand into razor-sharp volcanic glass. Marching on foot halves travel speed and ruins ordinary footwear; blinding glare imposes disadvantage on sight-based Perception checks without tinted lenses or shade.\n\nThe Skyship of the Stars / Cloudskate (Area M2):\n- Moored at an ancient sandstone pier along the glass shoreline rests Martek's enchanted cloudskate—a sleek desert skiff fitted with a diamond-edged rudder and silk sails attuned to starlight. Placing the recovered Star Gems into the helm socket activates its guidance compass (Arcana or Vehicles/Water DC 14 to tack cleanly through glass-squalls).\n- Mid-Voyage Encounter: Halfway across the glass sea, the party sights a half-shattered sister skate-ship drifting in a thermal eddy. Boarding reveals 3 tomb mummies and 2 jackalwere scavengers picking over a lost expedition, along with a third dormant Star-Fragment and Martek's Riddle Tablet (see Handout). Watch the skies: distant blue lightning flickers on the horizon, foreshadowing Khalitharius.",
        },
        {
          id: "i35-ch3-s3",
          kind: "dm-notes",
          title: "The Crystal Spire & Mobius Tower (Areas M3–M5)",
          text: "The cloudskate docks against a crystalline jetty at the foot of Martek's outer bastion:\n- Area M3 (Base of the Crystal Spire): Towering hexagonal quartz pillars split sunlight into blinding prismatic arcs. Perception DC 15 spots hairline crystal faults bridging a 40-foot fissure (stepping on a weak shelf forces DEX DC 15 or 4d6 slashing damage).\n- Area M4 (The Mobius Tower): A surreal, non-Euclidean stairwell twisted into a continuous loop where gravity shifts seamlessly along the floor, walls, and ceiling. Characters walking straight ahead loop endlessly until an Arcana or Investigation DC 15 check deduces the geometry—dropping a lit torch or tying a rope reveals the inverted archway directly \"overhead.\"\n- Degenerate Guardians: Patrols within the tower include Guilder (a dimwitted, inbred mutant paladin still clinging to garbled chivalric vows) and Maddog (a twitchy mutant rogue lurking in crystal shadows). Both descend from Martek's ancient retainers; Persuasion or Deception DC 14 can convince Guilder the party are \"inspection knights,\" avoiding an unnecessary fight.\n- Area M5 (The Prism Gate): A crystalline iris sealed with five star-shaped sockets. Inserting the party's Star Gems projects a luminous bridge into the suspended Citadel of Martek.",
        },
        {
          id: "i35-ch3-s4",
          kind: "dm-notes",
          title: "Martek's Three-Sphere Tomb — Sphinx Riddles & Elemental Trials (Areas T1–T3)",
          text: "Inside the Citadel, Martek's tomb tests wisdom, adaptability, and arcane insight rather than mere slaughter:\n- Area T1 (Rotunda of the Three Spheres): A domed hub with three glowing archways—Mind (Sphinx), Element (Fourfold Crucible), and Cosmos (Hall of Stars). Each trial yields one crystalline Key-Shard needed to unlock Martek's inner sanctum.\n- Area T2 (Chamber of the Sphinx): A regal gynosphinx (or arcane stone sphinx) guards the First Key-Shard and poses three riddles concerning time's erosion, water beneath sand, and stars unseen at noon (Intelligence or Investigation DC 15 grants a clue on each riddle). Answering all three earns the shard and a *Bless* effect; failing twice triggers a thunderous roar (CON DC 15 or deafened and 4d8 thunder) and a non-lethal combat trial to prove mettle.\n- Area T3 (The Elemental Trials): Four adjoining chambers linked in a ring:\n  * Earth: Grinding sandstone pillars—Athletics DC 15 or stone-shaping magic to wedge the keystone.\n  * Air: Bottomless updraft shaft—Acrobatics DC 15 or flight to ring the suspended wind-chime.\n  * Fire: Braziers blocking a magma grate—cold magic or CON DC 15 dash to pull the bronze lever.\n  * Water: Submerged vault lock—holding breath and Thieves' Tools or Arcana DC 15 to align the current valves.\n  Completing all four pacifies the bound elemental wardens and lowers the Second Key-Shard.",
        },
        {
          id: "i35-ch3-s5",
          kind: "dm-notes",
          title: "The Hall of Stars & Assembling the Sphere of Power (Areas T4–T5)",
          text: "The final puzzle wing leads directly to the millennium-dead archmage:\n- Area T4 (The Hall of Stars): A vast, gravity-free observatory dome mirroring the night sky of ancient Raurin. Characters drift between floating crystal astrolabes (Acrobatics DC 14 to push off accurately). Consulting Martek's Riddle Tablet (or succeeding on Arcana/History DC 16) aligns the five Star-Gem constellations—Mo-Pelar, Aga-Pelar, Khan-Pelar, Shah-Pelar, and Melos-Pelar—unlocking the Third Key-Shard. Misaligning an astrolabe fires a prismatic ray (DEX DC 16 or 6d8 force/radiant damage).\n- Area T5 (Sanctum of Martek & the Sphere of Power): In the quiet inner vault lies Martek's preserved form upon a levitating crystal bier. Setting the Star Gems and three Key-Shards into the pedestal coalesces the **Sphere of Power**, a radiant orb of celestial magic. Martek awakens in a blaze of starlight—initially disoriented after a millennium of sleep (a brief tense standoff or Persuasion DC 14 affirms the party came to heal the desert, not plunder his power). Recognizing the imminent breach above, Martek begins channeling the Sphere's restoration weave to unmake the desert's curse, entrusting his defense to the heroes as the citadel dome shatters.",
        },
        {
          id: "i35-ch3-s6",
          kind: "dm-notes",
          title: "Climax — Khalitharius the Blue Dragon & the Efreeti Pasha (Area T6)",
          text: "Thunder splits the crystal roof as the true architects of the desert's prolonged torment strike:\n- Area T6 (Shattered Apex Terrace): **Khalitharius**, a towering Adult Blue Dragon wreathed in crackling sand-lightning, descends alongside the **Efreeti Pasha** and 2 bound tomb-guardian mummies to seize the Sphere of Power before Martek finishes the ritual.\n- Boss Tactics:\n  * Khalitharius opens from altitude with a 90-foot *Lightning Breath* across the broken pillars, strafing with flyby wing attacks and using Legendary Actions (Tail, Wing Attack) to scatter clustered healers.\n  * The Efreeti Pasha anchors the center terrace with *Wall of Fire* to cut off melee fighters from Martek's ritual circle, hurling twin *Hurl Flame* blasts at concentrating casters.\n  * Ritual Boon Mechanic: Martek must maintain concentration on the Sphere for 5 rounds (or until both bosses fall). Any PC within 15 feet of the Sphere can use an Action and an Arcana DC 15 check to channel a Star Gem, granting the party either resistance to lightning/fire until their next turn or +2d8 radiant damage on weapon and spell attacks.\n- Resolution & Epilogue: Slaying or routing Khalitharius and the Efreeti Pasha allows Martek to unleash the Sphere of Power. Rolling thunderclouds gather over the Sea of Glass, gentle rain falls across the Desert of Desolation for the first time in centuries, and green shoots break through the ancient soil of Raurin. Martek grants the heroes his blessing and enduring renown across every oasis and nomad tribe.",
        },
        {
          id: "i35-ch3-s7",
          kind: "handout",
          title: "Handout: Martek's Star-Gem Riddle Tablet",
          text: "ETCHED CRYSTAL TABLET RECOVERED ON THE SEA OF GLASS:\n\"To those who sail the glass beneath my stars—hear the threefold key to my sleep:\n\n1. Answer the Winged Watcher with truth, for brute steel cannot bend the first lock.\n2. Humble Stone, Wind, Flame, and Tide in turn, for the desert remembers all four.\n3. In the weightless dome, set the five Stars of Pelar in their ancient ring—Crown, Flame, Sword, Cup, and Spire—that the Sphere of Power may wake before the Blue Storm and the Fire Lord claim the sky.\"",
        },
        {
          id: "i35-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Crystal Spire, Mobius Tower & Citadel of Martek",
          text: [
            "        N       CITADEL OF MARTEK & CRYSTAL SPIRE (I5)    # = Door",
            "        ^                                                 = = Bridge/Lift",
            "                  +-------------------------+             * = Puzzle/Trap",
            "                  | T6 SHATTERED APEX       |",
            "                  | (Khalitharius & Pasha)  |",
            "                  +------------=------------+",
            "                               |",
            "                  +------------+------------+",
            "                  | T5 MARTEK'S SANCTUM     | (Sphere of Power)",
            "                  +------------#------------+",
            "                               |",
            "  +---------------+------------+------------+---------------+",
            "  | T2 SPHINX     # T1 THREE-SPHERE ROTUNDA # T4 HALL OF    |",
            "  |   CHAMBER *   |   (Key-Shard Pedestal)  |   STARS *     |",
            "  +---------------+------------#------------+---------------+",
            "                               |               (Zero-G Dome)",
            "                  +------------+------------+",
            "                  | T3 ELEMENTAL TRIALS *   |",
            "                  | (Earth/Air/Fire/Water)  |",
            "                  +------------+------------+",
            "                               = (Luminous Bridge M5)",
            "  +---------------+------------+------------+---------------+",
            "  | M1 SEA OF     | M2 Skyship | M3 Crystal | M4 MOBIUS     |",
            "  |  GLASS ~ ~ ~  |  Dock      #  Spire *   #  TOWER *      |",
            "  +---------------+------------+------------+---------------+",
            "Legend: M1-M2 Skysea & Cloudskate | M3-M5 Spire, Mobius Loop & Prism Gate",
            " T1-T4 Three-Sphere Trials | T5 Martek's Sanctum | T6 Dragon/Efreet Boss",
          ].join("\n"),
        },
      ],
    },
  ];
}
