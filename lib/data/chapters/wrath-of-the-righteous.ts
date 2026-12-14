import type { TemplateChapter } from "../../types";

/**
 * Full 6-chapter DM guide structure for Wrath of the Righteous (WotR).
 * Preserves exact canonical order (1-6), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function wotrChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — The Worldwound Incursion (Levels 1-4)
    // =========================================================================
    {
      title: "The Worldwound Incursion",
      order: 1,
      levelRange: "1-4",
      location: "Kenabres, Worldwound",
      description:
        "During the Armasse festival in the border city of Kenabres, Deskari shatters the Kite's Wardstone and strikes down the silver dragon Terendelev, plunging the heroes into the caverns beneath the city. Rallying the subterranean Mongrelmen of Neathholm, returning to a burning Kenabres, and uniting survivors at Defender's Heart, the party storms the corrupted Gray Garrison to disrupt a demonic ritual and awaken their first Mythic Tier.",
      sections: [
        {
          id: "wotr-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Armasse Shattered",
          text: "Pennants of gold and crimson snap above Clydwell Plaza as crusaders and citizens cheer the opening horns of Armasse. Then the sky splits open in a jagged wound of violet fire. A towering locust-winged fiend erupts through the flagstones, his scythe cleaving the silver dragon Terendelev from the clouds. As the plaza collapses beneath your boots, a single luminous dragon scale drifts into your palm and slows your plunge into the dark.",
        },
        {
          id: "wotr-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Key NPCs & Mythic Tier 1 Milestone",
          text: "Starting Level: 1. Tone: desperate urban survival transitioning into heroic counterattack.\n- Irabeth Tirabade: Half-orc paladin of Iomedae and commander of the Kenabres resistance at Defender's Heart; steady, duty-bound, quietly carrying self-doubt.\n- Anevia Tirabade: Irabeth's wife, a sharp-eyed rogue and scout trapped underground with a broken leg at the start; becomes the party's spymaster.\n- Horgus Gwerm & Aravashnial: A wealthy, abrasive noble and a blinded Riftwarden scholar rescued in the caverns—keeping them alive yields gold, lore, and civic support.\n- Chief Sull, Lann & Wenduag: Leaders and scouts of the subterranean Mongrelmen in Neathholm; earning their trust turns a hidden tribe into fierce allies.\n\nMilestones: Level 2 upon reaching Neathholm; Level 3 upon reaching Defender's Heart and completing city rescues; Level 4 & Mythic Tier 1 upon resolving the Wardstone climax in the Gray Garrison.",
        },
        {
          id: "wotr-ch1-s3",
          kind: "handout",
          title: "Handout: Terendelev's Scale & Wardstone Fragment Notes",
          text: "TERENDELEV'S SILVER SCALE (Relic): Warm to the touch and faintly humming with draconic abjuration. Once per day, the bearer may invoke the scale to cast Feather Fall or grant +2 to a saving throw against a fiend's spell or fear aura.\n\nRECOVERED RIFTWARDEN NOTE: 'The Kenabres Wardstone does not stand alone—it is one link in a psychic chain stretching across Mendev's border. If cultists corrupt this stone instead of merely shattering it, the taint could cascade down the entire frontier.'",
        },
        {
          id: "wotr-ch1-s4",
          kind: "dm-notes",
          title: "Underground Caverns, Neathholm & The Shield Maze (U1–U8)",
          text: "The heroes wake in rubble-strewn limestone vaults beneath Clydwell Plaza.\n- U1–U3 (Collapsed Cisterns): Aid injured Anevia (Medicine DC 12), calm Horgus Gwerm (Persuasion DC 13), and guide blinded Aravashnial past giant flies and collapsing masonry (Dexterity save DC 12).\n- U4–U5 (Neathholm): Subterranean village of Mongrelmen descended from First Crusade survivors. Chief Sull asks the party to expose a Baphomet cult cell corrupting the tribe's youth in the nearby Shield Maze.\n- U6–U8 (Shield Maze): Ancient crusader bunker now held by cultist Hosilla, corrupted mongrels, and a bound water elemental. Watch for a pressure-plate dart trap in the corridor (Perception DC 13, Thieves' Tools DC 13). Defeating Hosilla yields cult orders pointing to the Gray Garrison and opens the exit shaft back to Kenabres.",
        },
        {
          id: "wotr-ch1-s5",
          kind: "dm-notes",
          title: "Burning Kenabres & Defender's Heart (K1–K6)",
          text: "Kenabres lies fractured by abyssal fissures and prowling dretches, schirs, and Deskari cultists.\n- K1 (Defender's Heart Tavern): Fortified resistance hub led by Irabeth Tirabade. Reunited Anevia provides intel on three urgent rescue sites across the city.\n- K2–K4 (City Rescue Missions): (1) Blackwing Library—rescue the Storyteller and Riftwarden apprentices from cultists preparing a pyre; (2) Tower of Estrod—ambush cult supply runners and weaken the Gray Garrison's reserves; (3) Market Square—aid Desnan priests and Tiefling scouts trapped by a babau patrol.\n- K5–K6 (Tavern Siege): After 2–3 in-game days, Minagho's cultists and a minotaur siege-breaker assault Defender's Heart. Holding the courtyard gates with Irabeth's militia prevents heavy losses and prepares the counterstrike on the Gray Garrison.",
        },
        {
          id: "wotr-ch1-s6",
          kind: "dm-notes",
          title: "The Gray Garrison — Ground & Upper Halls (G1–G8)",
          text: "Once a proud crusader fortress, now draped in insectile banners and warded by cult alchemists.\n- G1–G2 (Courtyard & Entry Hall): Breaching the barred gate (Athletics DC 15) or slipping through a breach opened by Tiefling allies bypasses the outer crossbow kill-zone.\n- G3–G4 (Barracks & Alchemy Lab): Cult alchemist Othirubo brews mutagen flasks; knocking over his unstable racks triggers an acid splash hazard (Dexterity save DC 13, 2d6 acid).\n- G5–G6 (Hall of Fallen Heroes): A statue puzzle honoring Iomedae's saints conceals a cache of cold-iron weapons and holy water (Religion or Investigation DC 14).\n- G7–G8 (Chapel & Stairwell): Deskari priestess Jeslyn and babau guards defend the upper stairs. Clear the upper balcony archers early to avoid crossfire.",
        },
        {
          id: "wotr-ch1-s7",
          kind: "dm-notes",
          title: "Wardstone Chamber & Mythic Ascension (G9)",
          text: "In the top-floor sanctum (G9), the lilitu commander Minagho and fallen paladin Staunton Vhane oversee a ritual to invert the fractured Wardstone and detonate the border network.\n- Boss Tactics: Staunton fights aggressively in heavy plate, channeling profane smites while cultists shield the ritual circle. Minagho mocks the party, unleashes charm/confusion effects, and retreats through a planar rift once reduced below half HP or when the ritual collapses.\n- Climax — Mythic Tier 1: As the Wardstone destabilizes, the party chooses to shatter it or channel its angelic energy to purge the taint. Either act unleashes a blinding golden shockwave that banishes demons across Kenabres and infuses the heroes with their first Mythic Tier (granting a Mythic Surge pool and epic boon).",
        },
        {
          id: "wotr-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — The Gray Garrison (Kenabres)",
          text: [
            "        N        THE GRAY GARRISON (Ground & Sanctum)   # = Door",
            "        ^                                               = = Stairs",
            "   +----------+----------+----------+                   ! = Trap",
            "   | G5 Hall  # G7 Chapel| G8 Upper |===+               * = Relic",
            "   | of Heroes| (Jeslyn) | Landing  |   |",
            "   +----+-----+----+-----+----------+   |  +------------------+",
            "        #          #                    +==| G9 Wardstone     |",
            "   +----+-----+----+-----+----------+      | Sanctum          |",
            "   | G4 Lab   # G3 Guard | G6 Vault |      |  * Wardstone     |",
            "   | (Acid!)  | Barracks |  (Loot)  |      | (Minagho/Staunton|",
            "   +----------+----+-----+----------+      +------------------+",
            "                   #",
            "             +-----+-----+",
            "             | G2 Entry  |   Legend: G1 Gate Breach | G4 Othirubo",
            "             |   Hall    |   G5 Statue Puzzle | G7 Jeslyn",
            "             +-----#-----+   G9 Mythic Ascension & Boss Fight",
            "             | G1 Outer  |",
            "             | Courtyard |",
            "             +-----------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Sword of Valor (Levels 4-8)
    // =========================================================================
    {
      title: "Sword of Valor",
      order: 2,
      levelRange: "4-8",
      location: "Drezen",
      description:
        "Named commanders of the Fifth Crusade by Queen Galfrey, the heroes lead an army north into the Worldwound to recapture the fallen fortress-city of Drezen and recover the Sword of Valor—an angelic banner that bars demonic teleportation. Surviving vescavor swarms, a traitor in their ranks, and a midnight gargoyle raid at the Lost Chapel, the party storms Citadel Drezen to confront Staunton Vhane and unfurl the sacred banner.",
      sections: [
        {
          id: "wotr-ch2-s1",
          kind: "read-aloud",
          title: "Scene: The Queen's Commission",
          text: "Outside Kenabres's rebuilt north gate, hundreds of tents ripple beneath a bruised gray sky. Inside the royal war pavilion, Queen Galfrey rests a gauntleted hand on a map pinned with iron daggers pointing straight toward Drezen. 'Seventy years ago, betrayal cost us that citadel and the Sword of Valor,' she says quietly. 'Today, I place the Fifth Crusade in your hands. Take it back.'",
        },
        {
          id: "wotr-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Key NPCs & Crusade Morale",
          text: "Starting Level: 4 (Mythic Tier 1). Track Crusade Morale (starts at 0, ranges -3 to +3); victories and clever scouting raise it, while supply losses or cruelty lower it.\n- Queen Galfrey: Ageless monarch of Mendev; noble, burdened by a century of war, and privately uneasy about the party's rapid mythic rise.\n- Sosiel Vaenic: Compassionate cleric of Shelyn serving as camp healer and artist, searching for his missing brother Trever.\n- Nurah Delyni: Cheerful halfling bard and crusade historian assigned as advisor. DM Secret: She is a bitter former slave secretly feeding intel to Baphomet's forces—seed clues via odd perfume, alchemical fire vials, and suspicious absences (Perception/Insight DC 15).\n- Irabeth & Anevia: Serve as military executive officer and chief scout throughout the march.\n\nMilestones: Level 5 after Leper's Smile; Level 6 & Mythic Tier 2 after clearing the Lost Chapel; Level 7 upon breaching Drezen's outer walls; Level 8 & Mythic Tier 3 upon unfurling the Sword of Valor.",
        },
        {
          id: "wotr-ch2-s3",
          kind: "handout",
          title: "Handout: Crusade Orders of March & Drezen Dossier",
          text: "FIFTH CRUSADE FIELD ORDERS — OBJECTIVE: CITADEL DREZEN\n1. Advance north via Vilareth Ford and Keeper's Canyon to clear demonic outposts.\n2. Maintain supply lines; watch for subterranean vermin in the Leper's Smile gorge.\n3. Primary Relic: The Sword of Valor (sacred banner of Iomedae). Once raised over Citadel Drezen, its aura suppresses all demonic teleportation within a mile.\n4. Intelligence Warning: Intercepted cult chatter mentions an informant inside the crusader vanguard—verify all scouts' credentials.",
        },
        {
          id: "wotr-ch2-s4",
          kind: "dm-notes",
          title: "The Crusade March — Vilareth Ford & Leper's Smile (M1–M5)",
          text: "Run the northward march as a series of tactical vanguard strikes ahead of the main army.\n- M1–M2 (Vilareth Ford & Keeper's Canyon): Tiefling skirmishers and brimoraks attempt to collapse the river bridge. Quick intervention saves two supply wagons (+1 Morale).\n- M3–M4 (Leper's Smile Gorge): Nurah subtly releases a pheromone vial to draw abyssal vescavor swarms onto the column. Navigating the canyon requires Wisdom saves (DC 14) against the swarms' gibbering confusion; diving into the cavern below to slay the Vescavor Queen ends the infestation.\n- M5 (Exposing the Traitor): Searching Nurah's tent after the gorge ambush (Investigation DC 15) reveals alchemist's fire and a coded mirror used to signal Drezen. Confronting her lets the party arrest her, execute her, or trick her into feeding false orders.",
        },
        {
          id: "wotr-ch2-s5",
          kind: "dm-notes",
          title: "Lost Chapel & Gargoyle Raid (L1–L6)",
          text: "One night's march from Drezen, hundreds of abyssal gargoyles descend on the camp and abduct scouts and officers to a ruined cliffside shrine.\n- L1–L2 (Shattered Approach): Ascend switchback stairs littered with ghouls and swooping gargoyles; rescue pinned-down crusaders along the ledges.\n- L3–L4 (Desna's Ruined Nave): A hidden shrine of Desna can be restored with a chime puzzle (Religion or Performance DC 14), granting a radiant blessing and a prophetic glimpse of Arueshalae.\n- L5–L6 (Bell Tower & Chapel Summit): The nabassu lieutenant Nulkineth conducts a soul-harvesting rite over captured Irabeth and other prisoners. Defeating Nulkineth triggers a surge of divine resonance that awakens Mythic Tier 2 and rallies the shattered army for the siege.",
        },
        {
          id: "wotr-ch2-s6",
          kind: "dm-notes",
          title: "Siege of Drezen — Outer Baileys & Gates (D1–D6)",
          text: "Drezen's layered stone walls bristle with brimorak artillery, vrock patrols, and corrupted mercenaries.\n- D1–D2 (Gatehouse & Battering Ram): Choose an approach—escort the heavy ram through the main boulevard under fire, or infiltrate the subterranean aqueducts (Stealth DC 14) to open the portcullis from behind.\n- D3–D4 (Brimorak Batteries & Temple Square): Silencing the fiery siege-mages atop the western wall stops 4d6 fire salvos from hammering the crusaders. Optional ally: Arueshalae's spectral projection leaves coded clues near the ruined prison.\n- D5–D6 (Giants' Gate & Inner Bailey): A marilith-led vanguard or corrupted black dragon / shadow-demon pack guards the final ramp into Citadel Drezen. Breaking them forces the inner keep gates open.",
        },
        {
          id: "wotr-ch2-s7",
          kind: "dm-notes",
          title: "Citadel Drezen & The Sword of Valor (D7–D12)",
          text: "Inside the fortified keep, the heroes descend into the vaulted strongrooms where the Sword of Valor is imprisoned.\n- D7–D9 (War Room, Traps & Cells): Disarm scythe-blade corridors (Perception DC 16, Thieves' Tools DC 15) and free captive crusaders. A secret wall in the shrine conceals lore on Staunton's tragic fall.\n- D10–D11 (The Banner Vault): Staunton Vhane (mythic fallen paladin) and Minagho guard the chained Sword of Valor. Staunton fights to the death seeking vindication for seventy years of scorn; Minagho unleashes lightning and illusions before fleeing again if cornered.\n- D12 (Unfurling the Banner): Hanging the Sword of Valor from Drezen's battlements triggers a mile-wide golden dome, banishes the demonic garrison, establishes Drezen as the crusade's permanent stronghold, and elevates the party to Mythic Tier 3.",
        },
        {
          id: "wotr-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Citadel Drezen (Keep & Banner Vault)",
          text: [
            "        N        CITADEL DREZEN (Siege & Vault)         # = Door",
            "        ^                                               = = Stairs",
            "   +-----------+-----------+-----------+                ! = Trap",
            "   | D10 Cell  # D11 Banner| D12 Spire |                * = Banner",
            "   |   Block   | Vault  *  | Battlement|===(Unfurl)",
            "   +-----------+-----+-----+-----------+",
            "                     #",
            "   +-----------+-----+-----+-----------+",
            "   | D8 Shrine # D7 Inner  # D9 War    |",
            "   | (Secret)  | Keep Hall!|  Room     |",
            "   +-----------+-----+-----+-----------+",
            "                     = (Inner Gate)",
            "   +-----------+-----+-----+-----------+",
            "   | D3 Wall   | D5 Bailey | D4 Temple |",
            "   | Artillery | Courtyard |  Square   |",
            "   +-----------+-----+-----+-----------+",
            "                     # D1 Main Gate",
            "   Legend: D3 Brimoraks | D7 Scythe Traps! | D11 Staunton & Minagho",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Demon's Heresy (Levels 8-11)
    // =========================================================================
    {
      title: "Demon's Heresy",
      order: 3,
      levelRange: "8-11",
      location: "Midnight Isles Approach",
      description:
        "Operating from their reclaimed seat in Drezen, the heroes confront a sinister surge of mythic demons infused with crystalline Abyssal blood. Investigating corrupted frontier settlements at Wintersun and Molten Scar, befriending the redeeming succubus Arueshalae, and storming Baphomet's Ivory Sanctum to slay Xanthir Vang, the party uncovers the hidden Midnight Fane beneath Drezen and marches into the Abyss itself.",
      sections: [
        {
          id: "wotr-ch3-s1",
          kind: "read-aloud",
          title: "Scene: The Whispering Frontier",
          text: "From Citadel Drezen's highest parapet, the Worldwound stretches like an ocean of cracked obsidian under pulsing crimson clouds. At your elbow stands a winged angel wreathed in white fire—the Hand of the Inheritor—his gaze fixed on a distant pillar of black smoke. 'The enemy no longer sends common fiends,' the Herald warns. 'They are forging mythic monsters in the dark, and the source lies beneath our very feet.'",
        },
        {
          id: "wotr-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Key NPCs & Mythic Tier 4 Milestone",
          text: "Starting Level: 8 (Mythic Tier 3). Sandbox structure: the party chooses the order of frontier expeditions from Drezen while tracking the source of mythic demon blood.\n- Arueshalae: A succubus blessed by Desna with a dream of redemption. Found scouting near Drezen or Wintersun; she offers invaluable intelligence on demon politics and struggles genuinely against her fiendish nature.\n- Hand of the Inheritor: Iomedae's golden-winged Herald who arrives to advise the crusade—earnest, radiant, and utterly devoted to honor.\n- Xanthir Vang: Brilliant, fanatical mythic archmage-turned-swarm-lich leading Baphomet's Templars of the Ivory Labyrinth in creating Nahyndrian elixirs.\n- Queen Galfrey: Arrives late in the chapter to inspect the Midnight Fane breach, torn between admiration and dread.\n\nMilestones: Level 9 after Wintersun & Molten Scar; Level 10 after Areelu's Laboratory and the Ivory Sanctum; Level 11 & Mythic Tier 4 upon clearing the Midnight Fane and entering the Abyssal rift.",
        },
        {
          id: "wotr-ch3-s3",
          kind: "handout",
          title: "Handout: Templars of the Ivory Labyrinth Cipher",
          text: "DECODED CULT DISPATCH (Recovered from Tainted Crusaders):\n'To Brother Vang at the Ivory Sanctum — Three crates of refined Nahyndrian crystal have cleared the Midnight Fane gate. The Molten Scar forges are running day and night, and Jerribeth's veil over Wintersun holds the Kellid clans docile. Seal the lower sanctum with the Three Keys of Baphomet, Deskari, and the Shadow Queen until the next shipment arrives.'",
        },
        {
          id: "wotr-ch3-s4",
          kind: "dm-notes",
          title: "Wintersun & Molten Scar (W1–W5)",
          text: "Two critical frontier flashpoints that choke Drezen's western flank.\n- W1–W3 (Wintersun Village): Appears at first as a lush, untouched Kellid settlement, but Investigation or Truesight (DC 16) pierces the illusion woven by the marilith-blooded demoness Jerribeth. Chief Marhevok has bound his warriors to demonic blood-oaths. Breaking the standing-stone wards and defeating Marhevok frees the surviving villagers.\n- W4–W5 (Molten Scar): A volcanic canyon where Deskari's smiths torture captured crusaders and forge tainted cold-iron armor. Navigating lava walkways (Dexterity save DC 15) leads to the cavern forge held by a vrolikai assassin and tainted paladins; rescuing the captives bolsters Drezen's garrison.",
        },
        {
          id: "wotr-ch3-s5",
          kind: "dm-notes",
          title: "Areelu's Laboratory & Arueshalae's Dream (A1–A4)",
          text: "Following clues from the Storyteller or Arueshalae leads to a hidden mountain ruin where Areelu Vorlesh researched mythic ascension.\n- A1–A2 (Warded Vestibule): Planar mirrors show distorted echoes of each hero's deepest ambition (Wisdom save DC 16 or suffer disadvantage for 1 minute).\n- A3 (Crystal Distillation Vault): Notes reveal that Areelu grafted refined Nahyndrian crystal—crystallized blood of slain demon lords—into mortal souls to create mythic champions.\n- A4 (The Projection): An arcane echo of Areelu observes the party with eerie pride, hinting that the heroes' own mythic power shares this forbidden origin before vanishing and leaving a lexicon fragment behind.",
        },
        {
          id: "wotr-ch3-s6",
          kind: "dm-notes",
          title: "The Ivory Sanctum — Templars' Stronghold (S1–S8)",
          text: "Carved into a jagged ravine, this labyrinthine fortress serves as the headquarters of Baphomet's Templars.\n- S1–S3 (Outer Gates & Rotating Halls): Stone corridors shift via bull-headed levers; mapping the rune sequence (Arcana or Investigation DC 17) prevents ambushes by minotaur templars and shadow demons.\n- S4–S5 (Jerribeth's Salon & Torture Cells): Jerribeth offers a treacherous bargain—she will surrender the key to the inner sanctum if spared to watch Xanthir fail.\n- S6–S8 (Xanthir Vang's Sanctum): Xanthir Vang (mythic lich-demon / worm-that-walks archmage) fights alongside nabassu and tainted crusaders. Tactics: he opens with Blade Barrier and Cone of Cold while splitting into locust swarms on hit; area-of-effect radiant or fire damage disrupts his regeneration. His journals reveal the exact entrance to the Midnight Fane beneath Drezen.",
        },
        {
          id: "wotr-ch3-s7",
          kind: "dm-notes",
          title: "The Midnight Fane — Beneath Drezen (F1–F7)",
          text: "A concealed planar cathedral beneath Drezen's dungeons where three demon lords' factions once collaborated.\n- F1–F3 (The Three-Key Antechamber): To unlock the Abyssal rift, the party must claim three faction sigils from separate wings—Deskari's vermin shrine (F2), Baphomet's horned altar (F3), and Nocticula's shadowed alcove (F4).\n- F5–F6 (Abyssal Barracks & Optional Superboss): Rescue crusader scouts and optionally challenge a shadowy mythic stalker guarding high-tier relics.\n- F7 (The Rift Gate): Darrazand (a raging balor vanguard) and minotaur guards try to collapse the gate as Queen Galfrey's forces hold the upper stairs. Defeating Darrazand stabilizes the portal; the party and the Hand of the Inheritor plunge into the Abyss to sever the Nahyndrian supply line at its root (Mythic Tier 4).",
        },
        {
          id: "wotr-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Ivory Sanctum & Midnight Fane Rift",
          text: [
            "        N        IVORY SANCTUM & MIDNIGHT FANE          # = Door",
            "        ^                                               = = Stairs",
            "   +-----------+-----------+      +-----------+         * = Rift",
            "   | S6 Xanthir# S4 Jerri- |      | F2 Deskari|         ! = Trap",
            "   |   Sanctum | beth Wing |      |   Altar   |",
            "   +-----+-----+-----+-----+      +-----+-----+",
            "         |           #                  #",
            "   +-----+-----+-----+-----+      +-----+-----+-----------+",
            "   | S3 Shift  # S2 Maze!  |      | F1 Main   # F7 Abyss  |",
            "   | Corridor  | Junction  |      |   Nave    | Rift *    |",
            "   +-----------+-----+-----+      +-----+-----+ (Darrazand|",
            "                     #                  #     +-----------+",
            "               +-----+-----+      +-----+-----+",
            "               | S1 Ravine |      | F3/F4     | (Baphomet &",
            "               |   Gate    |      | Key Wings |  Nocticula)",
            "               +-----------+      +-----------+",
            "   Legend: S2 Rotating Walls | S6 Xanthir Vang | F7 Portal to Abyss",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — The Midnight Isles (Levels 11-14)
    // =========================================================================
    {
      title: "The Midnight Isles",
      order: 4,
      levelRange: "11-14",
      location: "Midnight Isles, Abyss",
      description:
        "Stepping through the Midnight Fane lands the heroes in the Abyssal realm of Nocticula, Lady in Shadow. Navigating the shifting three-tiered metropolis of Alushinyrra, the party builds deadly renown in the Battlebliss Arena and the Fleshmarkets to win an audience at Nocticula's Palace, uncovering Baphomet's illicit Nahyndrian crystal mines on Colyphyr Island—where a catastrophic ambush costs them the Hand of the Inheritor.",
      sections: [
        {
          id: "wotr-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Arrival in the Midnight City",
          text: "Warm, perfumed air carries the scent of jasmine, ozone, and spilled copper. Before you, basalt bridges twist and realign with a slow grinding rumble, linking three vertical tiers of obsidian spires suspended over a black, luminous sea. Winged silhouettes glide between crimson lanterns, and every whisper in the alleyways carries the weight of a drawn blade.",
        },
        {
          id: "wotr-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Reputation System & Mythic Milestones",
          text: "Starting Level: 11 (Mythic Tier 4). Alushinyrra rewards cunning, spectacle, and nerve as much as raw steel.\n- Renown Mechanic: Track Party Notoriety (0 to 10). Winning arena bouts, defying slavers, or outmaneuvering demon aristocrats raises Notoriety; reaching 6+ draws invitations to the Upper City and Nocticula's court.\n- Nocticula, the Redeemer Queen: Demon lord of shadows and assassins, quietly plotting her own ascension away from Abyssal chaos. Pragmatic, razor-sharp, and intrigued by mortals who defy Deskari and Baphomet.\n- Shamira (The Ardent Dream): Nocticula's ambitious lieutenant ruling the Ten Thousand Delights; seeks leverage against her mistress.\n- Vellexia & Chivarro: Upper- and Middle-City social predators who test the party's composure.\n\nMilestones: Level 12 after establishing the Nexus camp and surviving the Fleshmarkets; Level 13 & Mythic Tier 5 after conquering Battlebliss Arena and meeting Nocticula; Level 14 & Mythic Tier 6 after raiding the Colyphyr Mines.",
        },
        {
          id: "wotr-ch4-s3",
          kind: "handout",
          title: "Handout: Alushinyrra Reputation Ledger & City Laws",
          text: "UNSPOKEN LAWS OF ALUSHINYRRA (Compiled by the Hand of the Inheritor):\n- Lower City: Slavers, mercenaries, and the Fleshmarkets. Bloodshed is ignored unless it disrupts trade.\n- Middle City: Battlebliss Arena and Ten Thousand Delights. Fame is currency; cowardice invites assassination.\n- Upper City: Noble estates and the House of Silken Shadows. Enter only by invitation or extreme notoriety.\n- First Rule of the Shadow Queen: Never strike inside Nocticula's Palace unless you intend to die.",
        },
        {
          id: "wotr-ch4-s4",
          kind: "dm-notes",
          title: "Lower City — The Nexus, Bad Luck Tavern & Fleshmarkets (C1–C5)",
          text: "Establish a defensible base before plunging into demonic urban politics.\n- C1 (The Nexus): Hidden cave-camp outside the city walls where the Hand of the Inheritor shelters rescued crusaders and heals the party.\n- C2–C3 (Bad Luck Tavern & Rapture of Rupture): Information hubs where tiefling brokers and cambion spies sell rumors of Nahyndrian smuggling (Persuasion or Intimidation DC 17, or 500 gp bribes).\n- C4–C5 (The Fleshmarkets): A sprawling slave bazaar overseen by meat-golem guards, a marilith broker, and Sarzaksys. Buying captives quietly avoids war, while liberating them by force triggers a dramatic city-block brawl (+3 Notoriety and rescues key crusader allies).",
        },
        {
          id: "wotr-ch4-s5",
          kind: "dm-notes",
          title: "Middle City — Battlebliss Arena & Ten Thousand Delights (C6–C9)",
          text: "The fastest route to Nocticula's attention is triumphing in Alushinyrra's blood-soaked arena.\n- C6–C7 (Battlebliss Arena): Arena master Irmangaleth and champion Zeklex rig matches against mortal challengers. Run a 3-round tournament gauntlet (1: Vrock & Incubus skirmishers; 2: Demodand & Glabrezu bruisers; 3: Champion Gelderfang + shifting floor-spike hazards, Dexterity save DC 17). Victory grants +4 Notoriety and the crowd's roaring favor.\n- C8–C9 (Ten Thousand Delights): Shamira's velvet-draped court. Insight (DC 18) reveals she is secretly hoarding crystal samples and probing whether the heroes can be turned against Nocticula. Navigating her palace without signing a soul-pact earns safe passage to the Upper City.",
        },
        {
          id: "wotr-ch4-s6",
          kind: "dm-notes",
          title: "Upper City — Vellexia's Salon & Nocticula's Palace (C10–C12)",
          text: "Floating marble islands connected by shifting shadow-bridges.\n- C10 (Vellexia's Rapture): The vampiric succubus hosts a lethal dinner party. Passing three social/grace tests (Persuasion, Deception, or Performance DC 18) earns a rare amulet and her grudging respect; failing provokes an ambush by her enchanted guards.\n- C11–C12 (House of Silken Shadows): Nocticula grants an audience in a throne room of living twilight. She reveals that Baphomet's daughter Hepzamirah is secretly mining raw Nahyndrian crystals on Colyphyr Island—stealing power from slain demon lords in Nocticula's own backyard. Nocticula opens a hidden maritime route to the mines in exchange for crushing Baphomet's operation (Mythic Tier 5).",
        },
        {
          id: "wotr-ch4-s7",
          kind: "dm-notes",
          title: "Colyphyr Mines & The Herald's Abduction (N1–N6)",
          text: "A sulfurous volcanic isle honeycombed with glowing violet crystal veins.\n- N1–N3 (Dockside Fort & Crystal Galleries): Sabotage the alchemical smelters tended by Mutasafen (a slippery mythic alchemist who teleports away if pressed) and free enslaved miners.\n- N4–N5 (The Heart Cavern): Hepzamirah (Baphomet's half-fiend high priestess) fights with a massive glaive and unholy smites, summoning babau and minotaur reinforcements from the crystal seams.\n- N6 (Baphomet's Wrath): Upon Hepzamirah's defeat, Baphomet himself manifests in a storm of ivory lightning! Nocticula briefly intervenes to keep the heroes alive and open a portal home, but in the chaos Baphomet's hunters drag the wounded Hand of the Inheritor into the Ivory Labyrinth. Return to Golarion at Mythic Tier 6.",
        },
        {
          id: "wotr-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Alushinyrra Tiers & Colyphyr Mines",
          text: [
            "        N        ALUSHINYRRA & COLYPHYR MINES           # = Door",
            "        ^                                               = = Bridge",
            "   +---------------+        (Upper City)                ~ = Sea",
            "   | C11 Nocticula |======+                             * = Crystal",
            "   |    Palace     |      |   +-----------------+",
            "   +-------+-------+      +===| C10 Vellexia    |",
            "           =                  |     Salon       |",
            "   +-------+-------+          +-----------------+",
            "   | C6 Battlebliss# C8 Ten Thousand Delights   |  (Middle City)",
            "   |    Arena      | (Shamira's Court)          |",
            "   +-------+-------+----------------------------+",
            "           =                  ~~~~~~~~~~~~~~~ (Abyssal Strait)",
            "   +-------+-------+------+   +-------------+-----------+",
            "   | C1 Nexus Camp # C4   |~~~| N1 Colyphyr # N4 Heart  |",
            "   | (Safe Haven)  |Market|   |  Mine Dock  | Cavern *  |",
            "   +---------------+------+   +-------------+ (Hepzamir)|",
            "   Legend: C4 Fleshmarkets | C6 Arena | N4 Baphomet Ambush",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Herald of the Ivory Labyrinth (Levels 14-17)
    // =========================================================================
    {
      title: "Herald of the Ivory Labyrinth",
      order: 5,
      levelRange: "14-17",
      location: "Abyss",
      description:
        "Returning to Golarion to find Drezen under renewed siege, the heroes rally the Fifth Crusade before plunging back into the Abyss—this time into Baphomet's infinite Ivory Labyrinth. Navigating shifting bone-stone corridors and infiltrating the gravity-warped Ineluctable Prison, the party outwits ancient captive Runelords, recovers the Hand of the Inheritor's stolen heart, and faces Baphomet's wrath to free Iomedae's champion.",
      sections: [
        {
          id: "wotr-ch5-s1",
          kind: "read-aloud",
          title: "Scene: The Endless Bone Maze",
          text: "The planar rift seals behind you with a sound like cracking ribs. Towering walls of pale, polished ivory rise into a starless haze, etched with weeping minotaur reliefs that seem to shift whenever you blink. Far off in the labyrinth's depths, a single muffled chime—unmistakably the golden voice of Iomedae's Herald—rings out before being drowned by the rattle of iron chains.",
        },
        {
          id: "wotr-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Planar Navigation & Mythic Milestones",
          text: "Starting Level: 14 (Mythic Tier 6). High-tier planar dungeon crawl blending exploration, moral dilemmas, and mythic boss fights.\n- Return to Drezen Prelude: Before entering the Labyrinth, resolve a brief defense of Drezen's courtyard (Irabeth and Anevia report Queen Galfrey has marched north toward Iz, leaving the heroes to rescue the Herald first).\n- Shifting Labyrinth Mechanic: Reaching the Ineluctable Prison requires 3 successful group navigation checks (Survival, Arcana, or Investigation DC 19) before 2 failures. Failures trigger ambushes by Baphomet's mythic minotaurs, glabrezus, or a thunderous behir pack.\n- Key NPCs: Hand of the Inheritor (tortured and stripped of his golden heart), Alderpash (ancient skeletal Runelord of Wrath imprisoned for millennia), and Warden-General Svanhildr/demon jailers.\n\nMilestones: Level 15 upon breaching the Ineluctable Prison; Level 16 & Mythic Tier 7 upon recovering the Herald's Heart; Level 17 & Mythic Tier 8 upon escaping the Ivory Labyrinth.",
        },
        {
          id: "wotr-ch5-s3",
          kind: "handout",
          title: "Handout: Ineluctable Prison Warden's Manifest",
          text: "INSCRIBED BRONZE TABLET (Looted from a Labyrinth Tracker):\n- Vault I (Outer Ring): Runelord Alderpash — bound by four wrath-sigils; do not converse with him without warding glyphs.\n- Vault II (Trophy Reliquary): The Golden Heart of the Inheritor's Herald — sealed behind the Mirror of Doubt.\n- Vault III (Sanctum of Chains): The Angelic Captive — currently undergoing corruption into Baphomet's Fallen Champion.\n- Warden's Decree: Should the four keystone seals break, summon the Horned Lord's Avatar to purge the cells.",
        },
        {
          id: "wotr-ch5-s4",
          kind: "dm-notes",
          title: "The Shifting Ivory Labyrinth (I1–I5)",
          text: "Baphomet's Abyssal layer actively resists straight-line travel and divination magic.\n- I1–I2 (Entry Gate & Minotaur Hunt): A hunting pack of abyssal minotaurs led by a glabrezu tracker and a lightning-breathing behir stalks the party through narrow 15-foot corridors. Use wall-of-force or flight cautiously—the sky overhead is choked with razor-dust winds (Constitution save DC 18).\n- I3–I4 (The Maze of Echoes): Illusory reflections of past foes (Staunton, Minagho, Xanthir) taunt the party from mirrored alcoves. Piercing the glamour (Wisdom save DC 18) reveals the true path.\n- I5 (Gate of the Ineluctable Prison): A colossal wrought-iron portal suspended over a bottomless chasm. Solving the horn-and-chain counterweight puzzle (Athletics or Arcana DC 18) lowers the bone drawbridge.",
        },
        {
          id: "wotr-ch5-s5",
          kind: "dm-notes",
          title: "Ineluctable Prison — Outer Rings & Runelord Alderpash (P1–P6)",
          text: "A labyrinthine penitentiary where Baphomet hoards legendary foes across the planes.\n- P1–P2 (Cell Blocks & Soul-Forges): Pit fiend defectors, bone devil mercenaries, and demodand wardens patrol overlapping walkways. Destroying the two necrotic soul-forges weakens the prison's anti-teleportation wards.\n- P3–P4 (Alderpash's Cage): The ancient, skeletal Runelord of Wrath hangs in glowing chains. He offers the secret weakness of the Mirror of Doubt and Baphomet's keystone locks in exchange for freedom (or his phylactery). Insight (DC 19) warns he is utterly ruthless, though he keeps the letter of his bargain—refusing him triggers a fierce archmage-lich duel.\n- P5–P6 (The Trophy Reliquary): Guarded by a fallen angel construct and blade-barrier traps (Perception DC 19, Thieves' Tools DC 19). Shattering the Mirror of Doubt yields the Hand of the Inheritor's radiant Golden Heart (Mythic Tier 7).",
        },
        {
          id: "wotr-ch5-s6",
          kind: "dm-notes",
          title: "Sanctum of Chains — Rescuing the Hand of the Inheritor (P7–P10)",
          text: "In the prison's echoing heart, the Hand of the Inheritor hangs bound by four titanic rune-chains, his wings scorched black by Abyssal torture.\n- P7–P8 (Breaking the Seals): Four arcane pylons feed despair into the Herald; disabling each requires an Arcana or Religion check (DC 20) or 60 radiant/force damage while fending off bone devils and vrolikai jailers.\n- P9–P10 (The Corrupted Herald): When freed without his heart, the grief-maddened Herald attacks blindly, convinced Iomedae abandoned him. Tactics: holding his Golden Heart aloft and succeeding on three cumulative Persuasion or Religion checks (DC 20) across combat rounds restores his sanity and divine fire. If purified, he joins the party for the escape and vows to stand with them at Iz; if slain, his dying blessing still empowers their return.",
        },
        {
          id: "wotr-ch5-s7",
          kind: "dm-notes",
          title: "Baphomet's Avatar & Escape to Golarion (P11)",
          text: "Breaking the Ineluctable Prison's heart summons Baphomet's towering mythic avatar (CR 19) through the shattering floor.\n- Boss Tactics: Baphomet opens with Maze on the party's primary tank, followed by devastating glaive cleaves and a mythic roar that forces Wisdom saves (DC 20) against frightened/stunned conditions. His horn-sigil grants resistance to non-mythic damage.\n- Victory & Escape: Rather than an impossible solo duel against a full demon lord on his home plane, the party must break his manifestation's tether (reduce the Avatar to 0 HP or survive 5 rounds while the rescued Herald tears open a golden planar gate). Escaping back to Mendev grants Mythic Tier 8 and sets the stage for the final assault on Iz.",
        },
        {
          id: "wotr-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — The Ineluctable Prison (Ivory Labyrinth)",
          text: [
            "        N        THE INELUCTABLE PRISON (Abyss)         # = Door",
            "        ^                                               = = Bridge",
            "   +------------+------------+------------+             ! = Trap",
            "   | P3 Alder-  # P5 Trophy  # P6 Mirror  |             * = Heart",
            "   | pash Cage  | Reliquary! | of Doubt * |",
            "   +------------+-----+------+------------+",
            "                      #",
            "   +------------+-----+------+------------+",
            "   | P2 Soul-   # P7 Sanctum # P8 Seal    |",
            "   |   Forges   | of Chains  |  Pylons    |",
            "   +-----+------+-----+------+------------+",
            "         |            # (Herald & P11 Baphomet Avatar)",
            "   +-----+------+-----+------+",
            "   | P1 Outer   # I5 Iron    |=== (From Shifting Maze I1-I4)",
            "   | Cell Block |   Gate     |",
            "   +------------+------------+",
            "   Legend: P3 Runelord | P6 Herald's Heart* | P7-P11 Boss Climax",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — City of Locusts (Levels 17-20)
    // =========================================================================
    {
      title: "City of Locusts",
      order: 6,
      levelRange: "17-20",
      location: "Iz, Worldwound",
      description:
        "In the climactic push of the Fifth Crusade, the heroes march into the shattered Sarkorian capital of Iz to rescue Queen Galfrey, recover Areelu Vorlesh's final secrets, and storm Threshold—the glowing planar citadel at the heart of the Worldwound. Facing Khorramzadeh's vanguard, Deskari's two-phase mythic fury, and Areelu Vorlesh herself, the party decides the fate of Golarion and closes the Worldwound forever.",
      sections: [
        {
          id: "wotr-ch6-s1",
          kind: "read-aloud",
          title: "Scene: The Locust Sky Over Iz",
          text: "A deafening hum vibrates in your teeth as the ruined spires of Iz loom through swirling black locust clouds. At the city's shattered center, the ancient fortress of Threshold hovers half-submerged in a vertical ocean of violet lightning—the living throat of the Worldwound. Behind you, the horns of the Fifth Crusade sound one final charge.",
        },
        {
          id: "wotr-ch6-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Endgame Stakes & Mythic Tier 9–10",
          text: "Starting Level: 17 (Mythic Tier 8). This is an epic, high-lethality finale where past alliances pay off directly.\n- Returning Allies: Surviving NPCs (Queen Galfrey, Irabeth, Anevia, Arueshalae, Sosiel, rescued Hand of the Inheritor, Storyteller) hold the perimeter at Threshold and provide battlefield buffs.\n- Lexicon of Paradox Track: If the party assembled both halves of Areelu's Lexicon and recovered the Glass Key & Key Crystal in Iz, they unlock the secret philosophical/ascension resolution in addition to standard Worldwound closure.\n- Pacing: Run Iz as a tense race against time, followed by a brief war-council rest before the nonstop ascent through Threshold.\n\nMilestones: Level 18 upon securing Iz; Level 19 & Mythic Tier 9 upon breaking Khorramzadeh's outer bastion at Threshold; Level 20 & Mythic Tier 10 upon slaying Deskari before facing Areelu Vorlesh.",
        },
        {
          id: "wotr-ch6-s3",
          kind: "handout",
          title: "Handout: Areelu Vorlesh's Lexicon of Paradox (Combined)",
          text: "EXCERPT FROM THE LEXICON OF PARADOX:\n'The Worldwound is not merely a tear in space—it is a stitch binding two realms through a single living anchor: my own soul, mirrored now in the mythic spark carried by the crusaders' champion. To close the rift forever, one of two anchors must be cast into the breach. Yet if the stitch is pulled taut at the exact convergence of the Rasping Rifts and the Midnight Isles, mortal blood need not merely mend the wound—it may claim the divine throne beyond it.'",
        },
        {
          id: "wotr-ch6-s4",
          kind: "dm-notes",
          title: "The Ruined City of Iz — Three Urgent Objectives (Z1–Z5)",
          text: "Iz is crumbling under Deskari's assault. Present three simultaneous crises; the party can save at most two cleanly unless they earlier gave Galfrey the Lexicon or secured the Sword of Valor properly.\n- Z1–Z2 (Temple of Stone Manuscripts): Queen Galfrey and Irabeth are cornered by undead Terendelev (dracolich/ravener silver dragon) and Deskari's cultists. Rushing here first saves the Queen and earns her mythic blessing.\n- Z3 (Forward Crusade Camp): Abyssal vanguards attempt to steal the Sword of Valor banner; defending it preserves army-wide immunity to demonic teleportation during Threshold.\n- Z4–Z5 (Ruined Archives & Anemora): Defeating the mythic bug-priestess Anemora yields the Glass Key and Key Crystal from Areelu's hidden vault—essential clues proving Areelu's true tragic motive.",
        },
        {
          id: "wotr-ch6-s5",
          kind: "dm-notes",
          title: "Threshold Outer Bastion & Khorramzadeh (T1–T5)",
          text: "The Fifth Crusade establishes a forward siege line outside Threshold's obsidian walls.\n- T1–T2 (Camp Defense Set-Piece): While the heroes breach the main gate, demonic strike teams hit the allied camp. Let the players direct Irabeth, Arueshalae, Sosiel, and Galfrey in a quick tactical defense scene (or play a rapid round of allied heroics).\n- T3–T4 (Storm Ramparts): Ascend lightning-lashed stairs defended by pit fiend mercenaries, vrolikais, and abyssal siege wards (Dexterity save DC 20 against chain-lightning arcs).\n- T5 (Khorramzadeh the Storm King): A mythic balor warlord wielding a thunder-charged greatsword and whip. Tactics: he opens with Chain Lightning and teleports between pillars to isolate spellcasters; his death throes trigger a 30-foot fiery blast (Dexterity save DC 20, 12d6 fire). Defeating him breaches the inner sanctum (Mythic Tier 9).",
        },
        {
          id: "wotr-ch6-s6",
          kind: "dm-notes",
          title: "Threshold Sanctum — Deskari, Lord of the Locust Host (T6–T8)",
          text: "Inside Threshold, gravity bends toward the screaming violet rift at the citadel's core.\n- T6 (Rift-Warped Antechamber): Planar despair aura (Wisdom save DC 20 at start of traverse or suffer 1 level of exhaustion) and a final encounter with Echo of Deskari / succubus-balor honor guard.\n- T7–T8 (Deskari Two-Phase Boss Fight): Deskari (CR 22) steps out of the Rasping Rifts wielding Riftcarver.\n  * Phase 1 (Scythe & Swarm): High mobility, sweeping melee reach, and a 30-foot locust aura dealing ongoing piercing/acid damage and obscuring sight.\n  * Phase 2 (Mythic Resurgence): At 0 HP, Deskari erupts in Abyssal fire, restores half HP, cracks the arena floor into floating basalt shards, and unleashes mythic Rift-Cleaves that tear open minor demon portals. Slaying him here—where the Worldwound overlaps his Abyssal realm—destroys him permanently and elevates the party to Level 20 & Mythic Tier 10.",
        },
        {
          id: "wotr-ch6-s7",
          kind: "dm-notes",
          title: "Areelu Vorlesh & Closing the Worldwound (T9)",
          text: "At the edge of the pulsing Worldwound stands Areelu Vorlesh (CR 18 mythic half-demon archmage), waiting with calm, sorrowful precision.\n- Confrontation & Dialogue: Before initiative, allow a tense exchange. Using clues from Areelu's Lab, Iz, and the Lexicon (Persuasion/Insight DC 20) exposes her grief over her lost child and reveals that she engineered the heroes' mythic spark.\n- Boss Tactics: If fought, Areelu casts Time Stop, Meteor Swarm, and summons rift-echoes of earlier bosses while shifting across the rift's edge via legendary actions.\n- Three Campaign Endings: (1) Cast defeated Areelu into the breach to seal the Worldwound permanently; (2) A mythic hero sacrifices themselves to close the rift cleanly; or (3) With the combined Lexicon and Key Crystal, shatter the rift's rules to close the Worldwound while ascending to nascent demigodhood.",
        },
        {
          id: "wotr-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Iz & Threshold (The Worldwound Rift)",
          text: [
            "        N        IZ & THRESHOLD (Final Assault)         # = Door",
            "        ^                                               = = Stairs",
            "   +-----------+      +----------------------------+    ~ = Rift",
            "   | Z1 Temple |      | T9 Worldwound Core  ~~~~~~ |    ! = Hazard",
            "   | (Galfrey) |      | (Areelu Vorlesh & Breach)  |",
            "   +-----+-----+      +-------------+--------------+",
            "         |                          #",
            "   +-----+-----+      +-------------+--------------+",
            "   | Z3 Camp & #======| T7-T8 Deskari Throne Hall! |",
            "   | Z4 Vault  |      | (Two-Phase Mythic Arena)   |",
            "   +-----------+      +-------------+--------------+",
            "   (Ruined Iz)                      =",
            "                      +-------------+--------------+",
            "                      | T5 Ramparts # T1-T2 Allied |",
            "                      | Khorramzadeh| Siege Line   |",
            "                      +-------------+--------------+",
            "   Legend: Z1 Terendelev | T5 Balor Boss | T7 Deskari | T9 Climax",
          ].join("\n"),
        },
      ],
    },
  ];
}
