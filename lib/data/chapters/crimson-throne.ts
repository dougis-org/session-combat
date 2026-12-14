import type { TemplateChapter } from "../../types";

/**
 * Full 6-chapter DM guide structure for Curse of the Crimson Throne (CotCT).
 * Preserves exact canonical order (1-6), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function cotctChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Edge of Anarchy (Levels 1-3)
    // =========================================================================
    {
      title: "Edge of Anarchy",
      order: 1,
      levelRange: "1-3",
      location: "Korvosa",
      description:
        "Drawn together by a murdered Varisian fortune-teller's Harrow reading, the heroes hunt the cruel crimelord Gaedren Lamm inside his riverside Fishery just as King Eodred II dies and Korvosa erupts into riots. Recruited by Field Marshal Cressida Kroft to steady the fracturing city, the party confronts deserter guards, the Spider King of Eel's End, and a royal frame-up targeting the innocent painter Trinia Sabor.",
      sections: [
        {
          id: "cotct-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Zellara's Parlor & The Harrow Reading",
          text: "Rain taps against the leaded shutters of a narrow townhouse in Midland as incense smoke curls around a candlelit table. A silver-haired Varisian woman lays painted Harrow cards face-down across frayed velvet, her dark eyes glimmering with grief and resolve. 'You do not know one another yet,' she murmurs, turning the first card, 'but one old rat has chewed through all of your lives. Tonight, the cards point to the river.'",
        },
        {
          id: "cotct-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Korvosan Factions & Milestones",
          text: "Starting Level: 1. Anchor each PC with a personal grievance against Gaedren Lamm so the opening hook lands immediately.\n- Zellara Esmeranda: The fortune-teller who summons the PCs is actually an illusion/ghostly projection—Lamm already murdered her, and her spirit now lingers in her Harrow deck to guide the party.\n- Field Marshal Cressida Kroft: Overburdened commander of the Korvosan Guard at Citadel Volshyenek; becomes the party's steadfast civic patron.\n- Queen Ileosa Arabasti & Sabina Merrin: Play Ileosa early as a grieving, seemingly fragile young widow who rewards the party's honesty, hiding her growing obsession with the Crown of Fangs.\n- Vencarlo Orisini: Charismatic fencing master in Old Korvosa and mentor figure (secretly the aging vigilante Blackjack).\n\nMilestones: Level 2 after clearing the Old Fishery and surviving the opening riots; Level 3 after resolving All the World's Meat, Eel's End, and the Trinia Sabor rooftop chase.",
        },
        {
          id: "cotct-ch1-s3",
          kind: "handout",
          title: "Handout: Zellara's Harrow Card & Royal Mourning Notice",
          text: "Tucked beneath a Harrow card delivered to each hero:\n'I know what Gaedren Lamm stole from you. Meet at 3 Lancet Street at sunset if you want justice—and the location of his hidden Fishery.'\n\nPosted on Korvosan plaza boards the following morning:\n'BY ORDER OF THE CRIMSON THRONE: His Majesty King Eodred Arabasti II has passed into Pharasma's care. Queen Ileosa assumes stewardship of Korvosa. Citizens are commanded to keep curfew; rioters and traitors will face the Korvosan Guard.'",
        },
        {
          id: "cotct-ch1-s4",
          kind: "dm-notes",
          title: "The Old Fishery — Gaedren Lamm's Lair (Areas A1–A12)",
          text: "A rotting timber warehouse perched on pilings over the Jeggare River where Lamm exploits kidnapped street urchins ('Little Lamms').\n- A1–A4 (Loading Bay & Watchpost): Front doors are barred (Strength DC 14 or Thieves' Tools DC 13); a side catwalk lets stealthy PCs slip into the upper rafters (Stealth DC 12).\n- A5 (Workfloor): Ten terrified orphans sort chum under the lash of Hookshanks Gruller (gnome overseer) and Giggles (half-orc bruiser). Freeing the children earns their loyalty and tips about Lamm's traps.\n- A6–A7 (Yargin Balko's Office & Vats): Lamm's alchemist lieutenant hurls acid flasks from behind upturned crates; a rickety chute drops directly into the river beneath the floor.\n- A10–A12 (Under-Pier & Lamm's Sanctum): Accessible via a trapdoor (Perception DC 13) or low-tide rowboat. Lamm's pet giant crocodile Gobblegut lurks in the murky pilings. Lamm fights dirty with his crossbow and smoke bombs. Inside his strongbox lie Zellara's severed head (re-uniting her deck) and a stolen silver-and-ruby brooch belonging to Queen Ileosa.",
        },
        {
          id: "cotct-ch1-s5",
          kind: "dm-notes",
          title: "Riots in Korvosa & Citadel Volshyenek",
          text: "As the party exits the Fishery, temple bells toll the King's death and mobs flood the avenues.\n- Street Riot Set-Pieces: Run two snappy urban encounters—looters torching an apothecary while Korvosan Guards hold a barricade, and a terrified mob cornering a Chelish noblewoman. Reward non-lethal crowd control (Intimidation or Persuasion DC 13).\n- Audience at Castle Korvosa: Returning the stolen brooch earns a personal thank-you from Queen Ileosa and Sabina Merrin, plus a gold reward—establishing a personal bond that makes Ileosa's later tyranny sting.\n- Citadel Volshyenek: Field Marshal Cressida Kroft hires the heroes as unofficial troubleshooters, paying them to stabilize flashpoints the stretched Guard cannot reach.",
        },
        {
          id: "cotct-ch1-s6",
          kind: "dm-notes",
          title: "All the World's Meat & Eel's End",
          text: "- All the World's Meat (Northgate): Deserter guard Verik Vancaskerkin and four rogue guardsmen seized an abandoned butcher shop, handing out free meat to starving locals. Investigation (Medicine or Investigation DC 14) reveals the back-room butchers are secretly mixing in murdered citizens' flesh without Verik's full knowledge. Persuasion (DC 15) can convince Verik to surrender alive.\n- Eel's End (Old Dock): Five lashed-together hulks serving as a floating vice den ruled by Devargo Barvasi, the 'King of Spiders.' Cressida needs incriminating letters from Chelish Ambassador Darvayne Gios Amprei that Devargo holds.\n- Navigating Devargo: On the flagship *Eel's End*, Devargo sits beneath cages of venomous dream spiders. PCs can win his favor through the brutal tavern game Knivesies (Dexterity/Sleight of Hand DC 14), steep bribes, or a sharp fight against his thugs and spiders.",
        },
        {
          id: "cotct-ch1-s7",
          kind: "dm-notes",
          title: "The Shingles Chase & The Execution of Trinia Sabor",
          text: "Queen Ileosa publicly accuses young portrait painter Trinia Sabor of poisoning the late king, and Cressida asks the PCs to bring her in alive before lynch mobs tear her apart.\n- Midland Apartment & Shingles Chase: Spotting the party, Trinia bolts onto Korvosa's interconnected rooftops ('the Shingles'). Run a 4-stage skill chase (Acrobatics/Athletics DC 12–14 to leap alleys, dodge clothesline hazards, and corner her without hurting her). Insight (DC 13) confirms she is genuinely innocent.\n- The Royal Execution: If Trinia is turned in to the Guard, Ileosa rushes a public beheading on the Castle Korvosa steps. Mid-ceremony, the masked vigilante Blackjack swings down on a grapple line, duels the Grey Maiden guards, and tosses Trinia toward the heroes (or escapes with their cover fire). Vencarlo Orisini helps smuggle Trinia out of Korvosa to Harse.",
        },
        {
          id: "cotct-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — The Old Fishery (Jeggare River Pier)",
          text: [
            "        N        THE OLD FISHERY (Pier & Under-Pier)    # = Door",
            "        ^                                               = = Stairs",
            "   +---------+-----------+-----------+                  ~ = River",
            "   | A1      # A5        # A6 Yargin |                  ! = Trap",
            "   | Loading | Workfloor |  Office   |",
            "   |  Bay    | (Orphans) |           |   (Main Deck)",
            "   +----+----+-----+-----+-----+-----+",
            "        |          |           #",
            "   +----+----+ +---+-----+ +---+-----+",
            "   | A3 Pier | | A7 Vats | | A8 Loft |===(Down to Under-Pier)",
            "   | Catwalk | |  Chute! | | Storage |",
            "   +---------+ +----+----+ +---+-----+",
            "  ~~~~~~~~~~~~~~~~~~|~~~~~~~~~~|~~~~~~~~~~~~~~~~~~ (Jeggare River)",
            "               +----+----+ +---+-----------+",
            "               | A10     | | A12 Lamm's    |",
            "               | Gobble- # | Sanctum       |",
            "               | gut Den | | (Strongbox)   |",
            "               +---------+ +---------------+",
            "  Legend: A5 Hookshanks/Giggles | A7 Chute to A10 | A12 Gaedren Lamm",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Seven Days to the Grave (Levels 3-6)
    // =========================================================================
    {
      title: "Seven Days to the Grave",
      order: 2,
      levelRange: "3-6",
      location: "Korvosa",
      description:
        "A virulent, weeping plague called Blood Veil sweeps across Korvosa after a ghost ship wrecks in Conqueror's Bay. As Queen Ileosa deploys masked 'Queen's Physicians' and the iron-armored Grey Maidens to tighten martial law, the heroes trace the contagion through a macabre noble masquerade and the necromantic Dead Warrens to a hidden Temple of Urgathoa beneath the Hospice of the Blessed Maiden.",
      sections: [
        {
          id: "cotct-ch2-s1",
          kind: "read-aloud",
          title: "Scene: The Fever Ship & The Blood Veil",
          text: "A thick crimson haze hangs over Conqueror's Bay as a listing caravel grinds onto the shoals below the cliffs. By dusk, coughing crowds pack the steps of the Bank of Abadar, crimson rashes blooming across their cheeks. Through the smoke stride tall figures in waxed coats and brass plague-doctor beaks, flanked by silent women in burnished scarlet-and-steel plate.",
        },
        {
          id: "cotct-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Blood Veil Mechanics & Milestones",
          text: "Starting Level: 3. Build creeping dread over seven in-game days as wards lock down, pyres burn in the Gray District, and neighbors vanish.\n- Blood Veil Contagion: Airborne/contact disease (Constitution save DC 14 upon heavy exposure). Failed saves inflict escalating exhaustion and necrotic rash symptoms; Lesser Restoration cures a single victim, but the city needs a true alchemical/divine panacea.\n- Key Allies: Ishani Dhatri (earnest Abadaran healer who begs the PCs to investigate why official physicians refuse clerical help) and Field Marshal Cressida Kroft (increasingly sidelined by the Queen's new Grey Maidens).\n- Key Villains: Doctor Reiner Davaulus (charismatic head of the Queen's Physicians, secretly a Red Mantis agent), Rolth Lamm (Gaedren's necromancer son), and Lady Andaisin (Urgathoan high priestess).\n\nMilestones: Level 4 after Carowyn Manor and the *Direption*; Level 5 after clearing the Dead Warrens; Level 6 upon defeating Lady Andaisin and synthesizing the cure.",
        },
        {
          id: "cotct-ch2-s3",
          kind: "handout",
          title: "Handout: Royal Quarantine Decree & Plague Ward Notice",
          text: "PROCLAMATION OF THE CRIMSON THRONE:\n1. All citizens exhibiting fever, bruising, or weeping sores must report immediately to the Hospice of the Blessed Maiden.\n2. Only licensed Queen's Physicians may treat Blood Veil; unauthorized temple healing is suspended to prevent crowding.\n3. The Order of the Grey Maidens holds full authority to enforce quarantine barriers and seize infected estates.",
        },
        {
          id: "cotct-ch2-s4",
          kind: "dm-notes",
          title: "Early Leads — Ruan Mirukova, Carowyn Manor & The Direption",
          text: "- The Wreck of the *Direption*: Investigating the grounded ship in Conqueror's Bay (Athletics DC 13 to board amid surf) uncovers plague-dusted silver coins and blood-stained shipping manifests linking the outbreak to an intentional release, guarded by reefclaws or plague-bloated drowned undead.\n- Ruan Mirukova & Carowyn Manor: Young Varisian violinist Ruan vanished after being hired to play a private party at Carowyn Manor. Inside the shuttered estate, the deranged elf rogue Jolistina Susperio has poisoned the guests with Blood Veil and reanimated them as costumed zombies shuffling to Ruan's terrified music.\n- Rescuing Ruan: Defeating Jolistina and her undead revelers frees Ruan, who carries a mysterious immunity to Blood Veil—vital later for developing the city's cure—and reveals Jolistina's lover Rolth Lamm operates beneath the Gray District.",
        },
        {
          id: "cotct-ch2-s5",
          kind: "dm-notes",
          title: "The Gray District & The Dead Warrens",
          text: "A collapsed mausoleum in Korvosa's sprawling cemetery opens into the Dead Warrens, a labyrinth of bone-lined tunnels carved by pale derro and claimed by Rolth Lamm.\n- Upper Catacombs: Patrolled by derro skirmishers using poisoned bolts and darkness spells; spiked bone pits require Perception DC 15 to spot.\n- Fleshcrafting Chambers: Rolth's grisly workshop holds a patched-together carrion golem (weak to fire) and oozing blood-veil specimen jars.\n- Rolth Lamm's Escape or Stand: Rolth taunts the party over his father Gaedren's death, using necromancy and undead minions as shields. Search his desk (Investigation DC 14) to find delivery ledgers naming Doctor Davaulus and the Hospice of the Blessed Maiden as his plague buyers.",
        },
        {
          id: "cotct-ch2-s6",
          kind: "dm-notes",
          title: "Hospice of the Blessed Maiden — Upper Wards",
          text: "A converted waterfront warehouse in East Shore serving as the headquarters of the Queen's Physicians.\n- Reception & Sick Wards (Areas B1–B5): Packed cots of dying Korvosans tended by callous masked doctors who secretly lace tonics with fresh contagion. Stealth, physician disguises (Deception DC 15), or bold frontal assault all work.\n- Doctor Reiner Davaulus's Office (Area B6): Guarded by two elite Grey Maidens. Davaulus fights with poisoned surgical blades and blinding alchemical bombs, trying to sound an alarm bell if pressed.\n- Hidden Descent (Area B8): Behind a locked morgue chute (Thieves' Tools DC 16 or Davaulus's key), a creaking wooden lift descends into an ancient subterranean vault reeking of rot and incense.",
        },
        {
          id: "cotct-ch2-s7",
          kind: "dm-notes",
          title: "Temple of Urgathoa & Lady Andaisin",
          text: "Beneath the Hospice lies a vaulted shrine to Urgathoa, goddess of disease and undeath, where Blood Veil is brewed in industrial quantities.\n- C1–C4 (Breeding Vats & Guarded Nave): Cultists, plague zombies, and a summoned leukodaemon (or fiendish pestilence spirit) guard bubbling cauldrons of crimson slime. Destroying the vats halts fresh plague shipments.\n- C6 (Sanctum of the Pallid Princess): High Priestess Lady Andaisin directs the final ritual beside an altar of bone. She opens with necrotic area spells and scythe strikes.\n- Second Phase — Daughter of Urgathoa: When Andaisin hits 0 HP, her torso bursts open in a wave of flies and shadow as Urgathoa's blessing resurrects her into a horrific skeletal-winged undead monstrosity (CR 7–8 equivalent). Destroying her yields the ritual formula; paired with Ruan Mirukova's blood or Abadaran magic, Ishani Dhatri can cure Korvosa.",
        },
        {
          id: "cotct-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Hospice & Subterranean Temple of Urgathoa",
          text: [
            "        N       HOSPICE (Upper) & TEMPLE (Lower)        # = Door",
            "        ^                                               = = Lift",
            "   +---------+-----------+---------+                    ~ = Vats",
            "   | B1      # B2-B4     # B6 Dr.  |  (Warehouse Level)",
            "   | Entry & | Sick      | Davaulus|",
            "   | Guards  | Wards     | Office  |",
            "   +---------+-----+-----+----+----+",
            "                   #          #",
            "             +-----+-----+----+----+",
            "             | B8 Morgue & Lift  = |===(Down to Temple)",
            "             +---------------------+        |",
            "                                            v",
            "   +-----------+---------+-----------+------=------+",
            "   | C6 Bone   # C4 Nave # C2 Plague | C1 Arrival  |",
            "   | Sanctum   | (Altar) |  Vats ~~~ |  Vestibule  |",
            "   | Andaisin  |         |  ~~~  ~~~ |  (Cultists) |",
            "   +-----------+---------+-----------+-------------+",
            "  Legend: B6 Davaulus | C2 Plague Vats | C6 Lady Andaisin Boss",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Escape from Old Korvosa (Levels 6-9)
    // =========================================================================
    {
      title: "Escape from Old Korvosa",
      order: 3,
      levelRange: "6-9",
      location: "Old Korvosa",
      description:
        "Even as Blood Veil fades, Queen Ileosa seals off the entire island district of Old Korvosa under a brutal Grey Maiden blockade. Slipping into the lawless quarantine to find the missing Seneschal Neolandus Kalepolis and their mentor Vencarlo Orisini, the heroes navigate gang turf wars, topple a deranged self-styled 'Emperor,' and brave the shifting Vivified Labyrinth beneath the rakshasa-ruled Arkona Palace.",
      sections: [
        {
          id: "cotct-ch3-s1",
          kind: "read-aloud",
          title: "Scene: The Sealed Bridge to Old Korvosa",
          text: "Iron portcullises and sharpened wooden palisades choke the arched span of the Narrows Bridge. Beyond the Grey Maiden banners, dark plumes of smoke twist upward from Old Korvosa's tightly packed gables, and the distant clang of improvised alarm bells drifts across the choppy waters of the Jeggare.",
        },
        {
          id: "cotct-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Quarantine Politics & Milestones",
          text: "Starting Level: 6. Old Korvosa has devolved into a walled-off dystopia cut off from food and law.\n- Vencarlo's Academy Burned: Visiting Vencarlo Orisini's fencing school reveals it was torched by Grey Maidens. Searching the cellar (Investigation DC 15) uncovers Blackjack's hidden costume stash and a note confirming Vencarlo went into Old Korvosa to find missing Castle Seneschal Neolandus Kalepolis.\n- Three Power Blocs: The starving commoners huddled around the Docks, the sadistic street gang of 'Emperor' Pilts Swastel in Bridgefront, and the polished, enigmatic House Arkona on Endrin Isle.\n- Laori Vaus Cameo: Introduce eccentric Kuthite elf Laori Vaus briefly tracking clues about Salvator Scream—she returns as a major ally in Chapters 4 and 5.\n\nMilestones: Level 7 after crossing into Old Korvosa and finding Salvator Scream; Level 8 after toppling Emperor Pilts Swastel; Level 9 upon escaping the Vivified Labyrinth with Vencarlo and Neolandus.",
        },
        {
          id: "cotct-ch3-s3",
          kind: "handout",
          title: "Handout: Salvator Scream's Sketch & Vencarlo's Coded Note",
          text: "Scrawled on the back of a charcoal sketch of a horned, fanged crown dripping blood:\n'He whispers through the stone. The Queen wears his teeth. The tiger-lord in the palace smiles while the Seneschal rots in the turning dark.'\n\nFound hidden in Vencarlo's scorched cellar:\n'If you read this, the Maidens came for me. Find the painter Salvator in Old Korvosa—he hid Neolandus before the Arkonas snatched him. Trust no velvet smile on Endrin Isle.'",
        },
        {
          id: "cotct-ch3-s4",
          kind: "dm-notes",
          title: "Crossing the Quarantine & Salvator Scream's Studio",
          text: "- Breaching the Blockade: The Narrows Bridge is heavily fortified by Grey Maidens and ballistae. Smarter routes include hiring Varisian smugglers across the Jeggare River at night (Stealth DC 14) or diving through flooded sewer sluices.\n- Street Encounters: Starving rioters, rooftop ambushers, and Emperor's Thugs shaking down locals for 'imperial taxes.'\n- Salvator's Tenement (Old Dock): The eccentric painter's studio is plastered with disturbing visions of a blue dragon warlord and a fanged crown. Two Red Mantis scouts or thugs are ransacking the flat—interrogating them or searching his journals (Investigation DC 14) reveals that Emperor Pilts Swastel dragged Salvator off to his 'palace' in Bridgefront.",
        },
        {
          id: "cotct-ch3-s5",
          kind: "dm-notes",
          title: "The Emperor of Old Korvosa — Pilts Swastel's Domain",
          text: "Former theater owner Pilts Swastel now rules Bridgefront as a bloodthirsty carnival monarch from a barricaded townhouse compound.\n- The Courtyard & Blood Pig Arena: Pilts forces captives to play 'Blood Pig'—a lethal rugby-like spectacle using a greased pig and live wolverines/boars in a mud pit while his mob cheers. PCs can infiltrate as contestants, incite a crowd revolt (Persuasion/Intimidation DC 16), or storm the gates.\n- The Throne Room: Pilts Swastel (bard/rogue tyrant with a magic scepter) fights alongside his towering mute executioner Jabbyr and trained thugs.\n- Rescuing Salvator Scream: Freed from a hanging cage, Salvator confesses he sheltered Seneschal Neolandus Kalepolis until House Arkona's guards 'offered protection' and locked Neolandus beneath Arkona Palace.",
        },
        {
          id: "cotct-ch3-s6",
          kind: "dm-notes",
          title: "Arkona Palace — Glorio Arkona & Rakshasa Intrigue",
          text: "On Endrin Isle stands the opulent Vudrani-styled estate of House Arkona, untouched by the surrounding squalor.\n- Lord Glorio Arkona (DM Secret — Rakshasa): Presents himself as a cultured, sympathetic nobleman disgusted by Queen Ileosa. He invites the PCs to dine and claims his sister Meliya (actually his rival rakshasa Vimanda) imprisoned Neolandus without his consent in the palace's lower dungeon.\n- Roleplay Tension: Insight (DC 17) detects subtle predatory amusement behind Glorio's hospitality; his servants have strangely backwards-bending fingers if observed closely (Perception DC 18). Glorio happily lets the party enter the Vivified Labyrinth—hoping they kill his rival Vimanda and die inside.",
        },
        {
          id: "cotct-ch3-s7",
          kind: "dm-notes",
          title: "The Vivified Labyrinth & Rescuing the Seneschal",
          text: "A fiendish subterranean dungeon built around four massive concentric rotating stone chambers.\n- Shifting Maze Mechanic: Pull-levers in carved elephant-headed alcoves rotate entire dungeon rings 90 degrees (Arcana or Investigation DC 15 to map the gear logic), opening previously blocked corridors while exposing traps (poison darts, fire jets, Dex save DC 15).\n- Guardians: Rakshasa-spawn, a chained manticore, shadow-bound assassins, and Vimanda Arkona in the central sanctum.\n- Captives Freed: Deep in the eastern cells, the party rescues battered Vencarlo Orisini and feverish Seneschal Neolandus Kalepolis. Once safe outside Korvosa (typically at a rebel safehouse in Harse), Neolandus reveals the truth: Ileosa's Crown of Fangs is a relic of the ancient dragon tyrant Kazavon, and only the Shoanti tribes of the Cinderlands remember how to destroy it.",
        },
        {
          id: "cotct-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Arkona Palace & The Vivified Labyrinth",
          text: [
            "        N       ARKONA PALACE & VIVIFIED LABYRINTH      # = Door",
            "        ^                                               = = Stairs",
            "   +------------+---------------+------------+          @ = Lever",
            "   | Palace     # Grand Foyer   # Glorio's   |  (Surface Estate)",
            "   | Gardens    | (Vudrani Hall)| Dining Rm  |",
            "   +------------+-------+-------+------------+===(Down to Maze)",
            "                        |                           |",
            "   +----------+---------+---------+----------+      v",
            "   | NW Ring  #  North Corridor   # NE Ring  |  +-------+",
            "   | Lever @  |  (Dart Traps !)   | Cells:   #==| Entry |",
            "   +----#-----+---------+---------+----#-----+  | Shaft |",
            "        |               #              |        +-------+",
            "   +----+-----+ +-------+-------+ +----+-----+",
            "   | SW Ring  # | Central Hub   # | SE Ring  |",
            "   | Manticore| | Vimanda Lair  | | Lever @  |",
            "   +----------+ +---------------+ +----------+",
            "  Legend: NE Cells = Vencarlo & Neolandus | @ = Rotate Ring 90 deg",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — A History of Ashes (Levels 9-11)
    // =========================================================================
    {
      title: "A History of Ashes",
      order: 4,
      levelRange: "9-11",
      location: "Cinderlands",
      description:
        "Fleeing Korvosa's tyranny, the heroes climb the Storval Plateau into the volcanic ash-plains of the Cinderlands to seek Shoanti lore about Kazavon. To earn the fiercely proud Sklar-Quah Sun Clan's trust, the party must survive tribal trials, brave the legendary fiendish purple worm Cindermaw, explore the Thassilonian Acropolis of the Thrallkeepers, and repel a ruthless Red Mantis assassination strike.",
      sections: [
        {
          id: "cotct-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Across the Storval Rise into the Cinderlands",
          text: "Hot wind scours the basalt cliffs of the Storval Stairs, carrying fine gray soot that tastes of sulfur and iron. Below the ridge stretches an endless sea of charred scrub, red sandstone spires, and drifting ash-clouds. On a distant mesa, a line of mounted warriors—their skin painted with crimson flame-glyphs—watches your approach in stony silence.",
        },
        {
          id: "cotct-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Cinderlands Survival & Milestones",
          text: "Starting Level: 9. Shift tone from urban claustrophobia to harsh mythic wilderness.\n- Environmental Hazards: Extreme dry heat (Constitution save DC 13 every 4 hours without water/shade or suffer exhaustion) and sudden emberstorms (visibility reduced to 20 ft., Survival DC 15 to shelter).\n- Key Shoanti NPCs: Thousand Bones (wise Skoan-Quah elder who vouches for the PCs if they helped him in Korvosa), Sun Shaman (stern Sklar-Quah mystic guarding Flameford), and Krojun Eats-What-He-Kills (boastful champion who respects only martial courage).\n- Respect Points Mechanic: Track a simple party Respect score (0–10) earned through tribal trials, honest conduct, and combat bravery; at 6+ Respect, the Sun Shaman grants the party adoption into the Sklar-Quah and shares the Skoan-Quah's secret.\n\nMilestones: Level 10 after completing the Sklar-Quah trials and Cindermaw; Level 11 after clearing the Acropolis of the Thrallkeepers and defeating the Red Mantis raid.",
        },
        {
          id: "cotct-ch4-s3",
          kind: "handout",
          title: "Handout: The Sun Shaman's Rites of Respect",
          text: "Spoken at the council fire of Flameford:\n'Outsiders who walk on ash without earning the sun's mark are prey. Prove your worth in three ways:\n1. Stand the Trial of the Totem and speak without flinching before the spirits of flame.\n2. Survive the belly of Cindermaw, the worm that drinks fire, and bring back a trophy of its hide.\n3. Enter the cursed Thrallkeepers' stone and return with the bone-sign untouched by fear.'",
        },
        {
          id: "cotct-ch4-s4",
          kind: "dm-notes",
          title: "Flameford Camp & The Sklar-Quah Trials",
          text: "Flameford is a fortified seasonal camp of the Sklar-Quah beside a sluggish volcanic river.\n- First Impressions: Krojun challenges the party's strongest warrior to an unarmed or blunt-weapon duel (no lethal magic). Fighting honorably—win or lose—earns +2 Respect; cheating loses Respect immediately.\n- Trial of the Totem: A nocturnal vision-quest on a jagged spire where fire elementals and ancestral spirits test the heroes' resolve (Wisdom save DC 16 against fear/illusions).\n- Trial of Sreh (The Bolas Hunt): Riding Shoanti plains-ponies to bring down an aurochs or cinder-drake without killing it prematurely (Animal Handling/Survival DC 15). Completing these wins grudging hospitality.",
        },
        {
          id: "cotct-ch4-s5",
          kind: "dm-notes",
          title: "Hunting Cindermaw — The Fiendish Purple Worm",
          text: "South of Flameford lies the Ashpit, hunting ground of Cindermaw—a colossal, flame-scarred purple worm revered as a living trial by the Sun Clan.\n- Luring the Beast: Thumping rhythmic drums on the scorched flats draws Cindermaw from beneath the crust in 1d4 rounds (tremorsense 60 ft.).\n- Tactical Set-Piece: To earn the legendary 'Belly of the Beast' honor, at least one hero must intentionally allow themselves to be swallowed, survive the acidic/fiery gullet (Constitution save DC 16, heavy acid/fire damage each round), and cut their way out from within—or the party can slay the beast outright for slightly fewer Respect points.\n- Reward: Returning with Cindermaw's fang or seared scale wins thunderous approval from Krojun and unlocks the Sun Shaman's deepest counsel.",
        },
        {
          id: "cotct-ch4-s6",
          kind: "dm-notes",
          title: "Acropolis of the Thrallkeepers & Kallow Mounds",
          text: "- Acropolis of the Thrallkeepers (Areas D1–D8): A sunken Thassilonian pyramid etched with the seven-pointed Sihedron rune, haunted by ash-cloaked undead, fiery stone guardians, and a trapped puzzle chamber where matching elemental braziers (Arcana DC 16) opens the inner reliquary.\n- Kallow Mounds (Skoan-Quah Necropolis): Once adopted by the Sun Clan, the party journeys to the sacred bone-mounds of the Skull Clan. The Skoan-Quah elders commune with ancient spirits and reveal Kazavon's full history: centuries ago, the paladin Mandraivus slew the blue dragon Kazavon at Castle Scarwall using the holy blade *Serithtial*, shattering Kazavon's body into seven relics—one of which became Queen Ileosa's Crown of Fangs.\n- The Quest Ahead: Only *Serithtial*, still lost inside haunted Castle Scarwall in the Hold of Belkzen, can permanently shatter the Crown.",
        },
        {
          id: "cotct-ch4-s7",
          kind: "dm-notes",
          title: "Red Mantis Ambush at Cindercone",
          text: "Queen Ileosa's hired Red Mantis assassins—led by the lethal saboteur Cinnabar—track the party across the plateau and launch a dusk assault on the Shoanti camp or Cindercone ridge.\n- Ambush Tactics: Mantis assassins open from invisibility with sawtooth sabres, prayer-attack paralysis (Wisdom save DC 16), and flaming oil aimed at Shoanti tents to split the party's attention.\n- Protecting Allies: Saving wounded Shoanti elders during the raid cements an unbreakable alliance (the Sklar-Quah pledge warriors to aid Korvosa's eventual liberation in Chapter 6).\n- Clues & Departure: Cinnabar carries crimson-waxed orders confirming Ileosa knows the heroes are hunting *Serithtial*. At dawn, Kuthite ally Laori Vaus arrives at the ridge offering safe passage toward Castle Scarwall.",
        },
        {
          id: "cotct-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Cinderlands & Acropolis of the Thrallkeepers",
          text: [
            "        N       CINDERLANDS & ACROPOLIS RUINS           # = Door",
            "        ^                                               = = Stairs",
            "   +--------------+           +------------------+      ~ = River",
            "   | Kallow       |           | Flameford Camp   |      ! = Trap",
            "   | Mounds       |           | (Sklar-Quah)     |",
            "   | (Skoan-Quah) |           +--------+---------+~~~~~~ (Volcanic",
            "   +------+-------+                    |                  River)",
            "          |                            |",
            "     (Ash Trails)              [Cindercone Ridge]",
            "          |                    (Red Mantis Raid)",
            "          v                            |",
            "   +------+--------+          +--------+---------+",
            "   | Cindermaw     |          | D1 Acropolis     |",
            "   | Ashpit Flats  |          | Sihedron Entry   |",
            "   +---------------+          +--------=---------+",
            "                                       |",
            "                        +-------+------+-------+-------+",
            "                        | D4    # D5 Brazier ! # D8    |",
            "                        | Crypt | Puzzle Room  | Vault |",
            "                        +-------+--------------+-------+",
            "  Legend: D5 Elemental Braziers | D8 Thassilonian Reliquary",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Skeletons of Scarwall (Levels 11-14)
    // =========================================================================
    {
      title: "Skeletons of Scarwall",
      order: 5,
      levelRange: "11-14",
      location: "Scarwall Castle",
      description:
        "Journeying into the orc-haunted Hold of Belkzen with dubious Kuthite companions, the heroes lay siege to Castle Scarwall—the cursed fortress where the blue dragon Kazavon once ruled. To claim the legendary holy sword Serithtial from the Star Tower, the party must survive a mega-dungeon of undead horrors, destroy four Spirit Anchors sustaining the castle's dread curse, and banish the Chained Spirit Mithrodar.",
      sections: [
        {
          id: "cotct-ch5-s1",
          kind: "read-aloud",
          title: "Scene: The Iron Gates of Castle Scarwall",
          text: "Black clouds hang motionless above a jagged fortress of iron-bound basalt perched on a lake of dark, mirror-still water. Rusted chains groan in the wind from the high battlements, and a bone-deep chill seeps through steel armor the moment you cross the causeway. Behind the spiked portcullis, dozens of hollow eye sockets flare with pale blue fire.",
        },
        {
          id: "cotct-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Curse of Scarwall & Spirit Anchors",
          text: "Starting Level: 11. Castle Scarwall is a classic gothic mega-dungeon; encourage tactical retreats to a safe basecamp outside the causeway.\n- The Curse of Scarwall: Inside the castle, all living creatures suffer a subtle dread aura (disadvantage on death saves or -2 to saves vs. fear, and healing spells require a DC 12 spellcasting check unless consecrated). Teleportation into or out of the keep fails until the Spirit Anchors fall.\n- The Four Spirit Anchors: Castellan Mithrodar (the Chained Spirit) cannot be permanently destroyed while his four anchors live—each anchor destroyed strips one of his major defensive buffs (fast healing, radiant resistance, AC bonus, and lair curse):\n  1. Zev Ravenka & the Danse Macabre (Chapel/Ballroom)\n  2. Kleestad (Tower Vault Guardian)\n  3. Nihil (Upper Keep Shadow Spirit)\n  4. Belshallam (Umbral Dragon in the Deep Caverns)\n- Companions: Laori Vaus (cheerful, genuinely helpful Kuthite elf) and Sial (ambitious rival cleric who secretly plans to steal *Serithtial* or claim Kazavon's power).\n\nMilestones: Level 12 after securing the first floor and breaking 1 anchor; Level 13 after breaking 3 anchors; Level 14 upon defeating Mithrodar and claiming *Serithtial*.",
        },
        {
          id: "cotct-ch5-s3",
          kind: "handout",
          title: "Handout: Mandraivus's Final Chronicle",
          text: "Recovered from a rusted scroll-case in the ruined barbican:\n'We slew the scaled tyrant, yet his castellan Mithrodar bound his own soul to these stones before dying. Four foul lieutenants—in the chapel, the bell-tower, the shadow-spire, and the cavern below—feed the chains that keep him whole. Break the four anchors first, or my blade Serithtial shall never leave the Star Tower.'",
        },
        {
          id: "cotct-ch5-s4",
          kind: "dm-notes",
          title: "Outer Curtain Wall, Barbican & First Floor Halls",
          text: "- Approach & Orc Patrols: The Bloodsworn Orcs camp around Lake Scarwall but refuse to cross the cursed causeway; Diplomacy/Intimidation (DC 16) or stealth avoids needless attrition before entering.\n- Courtyard & Barbican (Areas E1–E6): Guarded by animated skeletal knights and haunted murder-holes raining ghostly arrows (Dex save DC 15).\n- Great Hall & Chapel (Areas E7–E14): A spectral banquet replays Kazavon's atrocities (Wisdom save DC 16 or frightened). In the desecrated ballroom/chapel lurks Spirit Anchor #1: the fallen seneschal-wight Zev Ravenka and the Danse Macabre (an undead swarm-overseer that animates nearby bones every round). Destroying Zev weakens Scarwall's healing-suppression curse.",
        },
        {
          id: "cotct-ch5-s5",
          kind: "dm-notes",
          title: "Upper Keep Towers, Belfry & Shadow Spire",
          text: "- The Belfry & Tower Vaults (Areas F1–F6): Rusted chains swing violently through narrow spiral stairwells (Acrobatics DC 15). At the vault summit waits Spirit Anchor #2: Kleestad, a chained skeletal warlord/fiendish bone guardian who uses reach weapons and grappling chains to drag spellcasters off ledges.\n- The Shadow Spire (Areas F7–F12): Pitch-black corridors soaked in magical darkness (Darkvision impaired; Daylight dispels temporarily). Spirit Anchor #3: Nihil, a twisted incorporeal spirit/shadow-lich that phases through walls to ambush isolated heroes with necrotic drain. Using radiant damage and ready actions prevents Nihil from kiting endlessly.",
        },
        {
          id: "cotct-ch5-s6",
          kind: "dm-notes",
          title: "Deep Dungeons & Belshallam's Lair",
          text: "Descending beneath the keep leads to flooded torture cells, collapsed dwarven foundations, and a cavernous sinkhole opening onto the subterranean lake.\n- Dungeon Warrens (Areas G1–G5): Home to ravenous gugs, bone golems, and cursed iron maidens (Investigation DC 16 spots hidden escape levers).\n- Belshallam's Cavern (Area G8): Spirit Anchor #4 is Belshallam, an adult umbral dragon who claimed Scarwall's underworld decades ago. Belshallam uses shadow breath (Constitution save DC 18, necrotic damage + strength drain), darkness clouds, and hit-and-run flights across the cavern pillars. Slaying the dragon shatters the final chain binding Scarwall's teleportation ward.",
        },
        {
          id: "cotct-ch5-s7",
          kind: "dm-notes",
          title: "The Star Tower — Mithrodar & Claiming Serithtial",
          text: "- The Chained Spirit (Area H1 — Star Tower Summit): With all four Spirit Anchors destroyed, Castellan Mithrodar loses his immortality and curse-buffs. He remains a terrifying CR 12–14 boss wielding spectral chains, necrotic shockwaves, and lair actions that animate iron links across the tower floor.\n- Claiming *Serithtial*: Resting in the skeletal hands of the fallen paladin Mandraivus is *Serithtial*, an intelligent holy greatsword/longsword forged to slay Kazavon's line. Only a worthy champion (good-aligned or pure of purpose) can draw it without suffering radiant backlash.\n- Sial's Betrayal: As the curse lifts, Sial moves to seize the blade for the Brotherhood of the Bones. Laori Vaus sides with the heroes if treated fairly throughout Chapters 4–5, helping them defeat Sial and teleport back toward Korvosa.",
        },
        {
          id: "cotct-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Castle Scarwall (Keep, Towers & Deep Vaults)",
          text: [
            "        N        CASTLE SCARWALL (Keep & Deep Vaults)   # = Door",
            "        ^                                               = = Stairs",
            "  ~~~~~~~~~~~~~~~   (Lake Scarwall)   ~~~~~~~~~~~~~~~~  ~ = Lake",
            "       +----------+          +----------+               * = Anchor",
            "       | F4 Belfry|          | H1 Star  |",
            "       | Kleestad*|          | Tower    | (Mithrodar + Serithtial)",
            "       +----=-----+          +----=-----+",
            "            |                     |",
            "   +--------+--------+---+--------+--------+",
            "   | E7 Great Hall   # E1| F10 Shadow Spire|",
            "   | & E12 Chapel    |   # Nihil *         |",
            "   | (Zev Ravenka *) |   |                 |",
            "   +--------+--------+---+--------+--------+",
            "            |  Courtyard          = (Down to Deep Dungeons)",
            "       +----+----#-------+        |",
            "       | E2 Barbican     |   +----=-----+------------+",
            "       +--------+--------+   | G3 Gug   # G8 Cavern  |",
            "                |            | Warrens  | Belshallam*|",
            "           (Causeway)        +----------+------------+",
            "  Legend: * = 4 Spirit Anchors (Break all 4 before H1 Boss)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — Crown of Fangs (Levels 14-17)
    // =========================================================================
    {
      title: "Crown of Fangs",
      order: 6,
      levelRange: "14-17",
      location: "Castle Korvosa",
      description:
        "Returning to a Korvosa choked by martial law and crimson banners, the heroes rally Field Marshal Cressida Kroft, Blackjack, and the Shoanti to ignite a citywide uprising. Storming Castle Korvosa only to discover a simulacrum on the Crimson Throne, the party races to the ancient Thassilonian pyramid of the Sunken Queen in the Mushfens to interrupt Queen Ileosa's blood-ritual at the Everdawn Pool and shatter Kazavon's Crown of Fangs forever.",
      sections: [
        {
          id: "cotct-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Korvosa Under the Crimson Banner",
          text: "Blood-red pennants whip from every spire of Castle Korvosa as thunder rolls across the harbor. Down in the shadowed alleys of Midland, rebel lanterns blink twice in unison—the signal for the city to rise. Above the towering Thassilonian pyramid supporting the palace, a sickly crimson aurora pulses in rhythm with a heartbeat that echoes through the cobblestones.",
        },
        {
          id: "cotct-ch6-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Rebel Uprising & Milestones",
          text: "Starting Level: 14. Reward every alliance the party forged across Chapters 1–5.\n- The Rebel Council: Meeting in secret beneath the city, Cressida Kroft, Vencarlo Orisini (Blackjack), Marcus Endrin's Sable Company hippogriff riders, and Krojun's Sklar-Quah warriors coordinate a diversionary assault on Korvosa's gates so the heroes can strike straight into Castle Korvosa.\n- Citywide Stakes: Ileosa has been draining Korvosan citizens' vitality through subtle blood-wards to fuel an immortality ritual modeled on Runelord Sorshen's magic. Every day of delay costs hundreds of lives.\n- Final Arc Structure: Part 1 — Storming Castle Korvosa & the Simulacrum Trap; Part 2 — Infiltrating the Sunken Queen in the Mushfens; Part 3 — Final Battle at the Everdawn Pool.\n\nMilestones: Level 15 after clearing Castle Korvosa and exposing the simulacrum; Level 16 after breaching the Sunken Queen's outer vaults; Level 17 upon destroying the Crown of Fangs and liberating Korvosa.",
        },
        {
          id: "cotct-ch6-s3",
          kind: "handout",
          title: "Handout: Rebel Battle Plan & Notes on the Everdawn Ritual",
          text: "Briefing notes from Cressida Kroft & Neolandus Kalepolis:\n1. Sable Company riders will draw the castle's outer ballistae while Sklar-Quah braves breach the Grand Plaza.\n2. Strike through the Grand Stair or the hidden servants' aqueduct into the Crimson Throne Room.\n3. Warning from Zellara's final Harrow reading: 'The Queen on the throne is glass and frost. Follow the blood-current west into the drowned pyramid before the Everdawn Pool brims.'",
        },
        {
          id: "cotct-ch6-s4",
          kind: "dm-notes",
          title: "Storming Castle Korvosa — Outer Courts & Sabina Merrin",
          text: "Castle Korvosa rises atop an ancient Thassilonian pyramid overlooking the entire city.\n- Outer Ramparts & Grand Hall (Areas J1–J6): Defended by veteran Grey Maiden phalanxes, Red Mantis assassins, and infernal Chelish allies (horned devils/erinyes).\n- Sabina Merrin's Stand (Area J7 — Royal Antechamber): Ileosa's loyal bodyguard, lover, and commander of the Grey Maidens bars the doors to the Throne Room, mounted or backed by elite Maidens.\n- Redeeming Sabina: Sabina is deeply torn by what the Crown has turned Ileosa into. If the PCs invoke their earlier honesty (Chapter 1's brooch) and succeed on Persuasion (DC 20) mid-duel, Sabina stands down, orders her Maidens to lay down arms, and reveals the secret of the Sunken Queen—turning a tragic boss fight into a powerful emotional climax.",
        },
        {
          id: "cotct-ch6-s5",
          kind: "dm-notes",
          title: "The Crimson Throne Room & The Simulacrum Trap",
          text: "- Area J10 (The Crimson Throne): Atop the dais sits 'Queen Ileosa' flanked by erinyes advisors and pit-fiend/devil bodyguards. She monologues haughtily and opens with high-level enchantment and evocation spells.\n- The Twist: When dropped to 0 HP, 'Ileosa' shatters into bloody ice and snow—a high-level *Simulacrum* left behind to bleed the heroes dry while the true Queen completes her ritual miles away.\n- The Blood-Portal Clue: Searching the throne's hidden dais (Investigation DC 16) or interrogating a surviving devil reveals a permanent teleportation circle attuned to the Sunken Queen, a submerged Thassilonian pyramid in the Mushfens west of Korvosa.",
        },
        {
          id: "cotct-ch6-s6",
          kind: "dm-notes",
          title: "The Sunken Queen — Thassilonian Pyramid in the Mushfens",
          text: "Emerging from misty swamp waters, this ancient blood-red pyramid was once a sanctum of Runelord Sorshen, now repurposed by Ileosa.\n- K1–K3 (Flooded Entry & Blood-Warded Halls): Guarded by greater doppelgangers disguised as Korvosan allies (Insight DC 18 to pierce their pleas) and blood-golems animated from crimson fountains.\n- K4–K5 (Hall of Mirrors & Sorshen's Traps): Enchanted mirrors spawn hostile reflections of the PCs unless shattered or bypassed via Arcana (DC 18); sonic/psychic wards force Wisdom saves (DC 18) against charm/confusion.\n- K6 (The Blood Siphon): Massive runic conduits channel crimson mist from Korvosa into the central chamber. Sabotaging the conduits (Arcana/Athletics DC 18) weakens Ileosa's regeneration in the final fight.",
        },
        {
          id: "cotct-ch6-s7",
          kind: "dm-notes",
          title: "The Everdawn Pool — Queen Ileosa & Kazavon's Crown",
          text: "- Area K8 (The Everdawn Pool): A vast domed chamber centered on a glowing basin of liquid vitality. The real Queen Ileosa hovers above the pool wearing the blazing Crown of Fangs, flanked by two loyal simulacra and devilish guardians.\n- Phase 1 (The Tyrant Queen): Ileosa fights as a CR 15+ bard/sorcerer-monarch with legendary actions, sonic screams, frightful presence, and blood-pool healing (heals 20 HP/round while touching the pool unless the conduits in K6 were broken).\n- Phase 2 (Kazavon's Manifestation): When Ileosa falls or drops below 25% HP, the Crown of Fangs erupts into a colossal spectral manifestation of Kazavon the Blue Dragon Tyrant (CR 18 equivalent with lightning/sonic breath and legendary resistances).\n- Shattering the Crown: Striking the Crown directly with *Serithtial* (or landing the killing blow with the holy blade) shatters Kazavon's relic in a blinding explosion, freeing Korvosa and ending the Curse of the Crimson Throne.",
        },
        {
          id: "cotct-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Castle Korvosa & The Sunken Queen",
          text: [
            "        N       CASTLE KORVOSA & SUNKEN QUEEN           # = Door",
            "        ^                                               = = Stairs",
            "   +------------+------------+  +-----------+-------+   * = Portal",
            "   | J10 Throne # J7 Sabina  |  | K8 Ever-  # K6    |   ~ = Swamp",
            "   | Simulacrum | Antechamber|  | dawn Pool | Blood |",
            "   |  (Portal*) |            |  | (Ileosa/  | Siphon|",
            "   +-----+------+-----+------+  |  Kazavon) |       |",
            "         |            #         +-----+-----+---+---+",
            "   +-----+------------+------+        #         #",
            "   | J4 Grand Hall & Maidens |  +-----+---+ +---+---+",
            "   +------------+------------+  | K4 Hall | | K3    |",
            "                #               | Mirrors # | Blood |",
            "   +------------+------------+  +---------+ | Halls |",
            "   | J1 Ramparts & Plaza     |              +---#---+",
            "   +-------------------------+        ~~~~~~| K1    |~~~~~~",
            "     (Castle Korvosa)                 ~~~~~~+-------+~~~~~~",
            "  Legend: J10 Portal* -> K1 Sunken Queen | K6 Weakens K8 Boss",
          ].join("\n"),
        },
      ],
    },
  ];
}
