import type { TemplateChapter } from "../../types";

/**
 * Full 4-chapter DM guide structure for Spelljammer: Light of Xaryxis (LoX).
 * Preserves exact canonical order (1-4), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function loxChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Part 1: Wildspace (Levels 5-6)
    // =========================================================================
    {
      title: "Part 1: Wildspace",
      order: 1,
      levelRange: "5-6",
      location: "Wildspace",
      description:
        "Colossal crystalline vines erupt from falling astral seeds across the heroes' homeworld, draining warmth and life into the sky. Rescued by privateer Captain Elaina Sartell aboard the spelljamming ship Moondancer, the party escapes into Wildspace, survives a Xaryxian star moth pursuit and a haunted space-wreck salvage, and reaches the bustling asteroid city known as the Rock of Bral to seek out Commodore Krux.",
      sections: [
        {
          id: "lox-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Glass Roots Beneath a Bleeding Sky",
          text: "Three violet meteors streak across the midday heavens and slam into the horizon without a sound. Seconds later, tremors split the cobblestones as towering spires of translucent amber vine punch upward through roofs and plazas, drinking the color from every leaf and banner within sight. Down at the harbor, a sleek crescent-winged sailing vessel hovers ten feet above the churning tide, its captain shouting from the rail as glowing spores drift like snow.",
        },
        {
          id: "lox-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Wildspace Rules & Milestones",
          text: "Starting Level: 5. Tone: Swashbuckling pulp space-fantasy with urgent cliffhanger beats (Episodes 1–3).\n\nQuick Spelljammer Rules Reference:\n- Air Envelopes: Every ship and large asteroid holds breathable air for roughly 120 days divided by crew size. If a creature is knocked overboard into vacuum, it has an emergency 1-minute personal air pocket before suffocation begins.\n- Gravity Planes: Ships generate a flat gravity deck plane; falling off the side sends a creature bobbing harmlessly beneath the keel unless another gravity body captures it.\n- Spelljamming Helm: Any spellcaster attuned to the helm pilots the vessel at tactical or cruising speeds.\n\nMilestones: Advance the party to level 6 upon surviving the derelict wreck salvage and docking safely at the Rock of Bral.",
        },
        {
          id: "lox-ch1-s3",
          kind: "dm-notes",
          title: "Episode 1 — Astral Seeds & Escape on the Moondancer (W1–W3)",
          text: "- Area W1 (Shattered Quay & Crystalline Vines): Massive amber tendrils erupt from buried astral seeds, creating difficult terrain and pulsing with radiant-necrotic energy (Dex save DC 14 or 3d6 radiant damage when ending a turn adjacent to a pulsing node). Astral blights (reskinned vine/needle blights with radiant thorns) ambush fleeing citizens.\n- Area W2 (Evacuation Gangplank): Captain Elaina Sartell (human privateer) and her crew aboard the living-wood spelljammer Moondancer are boarding refugees. Persuasion or Athletics (DC 13) speeds up loading panicked townsfolk while the party holds off two waves of vine horrors and a scouting starlight construct.\n- Area W3 (Ascent into Wildspace): Once the mooring lines are cut (AC 12, 15 HP each), the Moondancer climbs through the upper atmosphere. Show the players their homeworld wrapped in a glowing crystalline web shrinking behind them—establishing the campaign's ticking clock.",
        },
        {
          id: "lox-ch1-s4",
          kind: "dm-notes",
          title: "Episode 2 — Star Moth Pursuit & Derelict Wreck Salvage (D1–D5)",
          text: "En route across Wildspace, a sleek Xaryxian star moth intercepts the Moondancer, crippling its rigging before breaking off near a debris field to avoid an approaching asteroid squall.\n- Area D1 (Drifting Hull — The Lucidity / Last Breath Wreck): To patch the Moondancer's helm-coupling, Sartell docks beside a listing, half-shattered galleon drifting in a hazy nebula.\n- Area D2 (Main Deck & Rigging): Gravity flickers along the cracked keel (Acrobatics DC 13 to cross without slipping). Scattered logbooks hint the crew fell to an eccentric boarding raid.\n- Area D3 (Cargo Hold — Space Clowns or Vampirate Scavengers): Run either a troupe of chaotic space clowns wielding ray-pistols and explosive confetti (Wis save DC 13 vs. hideous laughter) or ravenous vampirate scavengers lurking in the shadows. Tactics: enemies use crates for half-cover and try to isolate whoever carries light.\n- Area D4–D5 (Helm Chamber & Spare Coupling): Removing the intact brass helm-regulator requires Arcana or Thieves' Tools (DC 14). A trapped chest holds 300 gp, a Driftglobe, and an imperial star-chart shard marking Xaryxispace.",
        },
        {
          id: "lox-ch1-s5",
          kind: "dm-notes",
          title: "Episode 3 — Arrival at the Rock of Bral & Happy Beholder (B1–B4)",
          text: "With repairs complete, Sartell brings the Moondancer into the bustling asteroid metropolis of the Rock of Bral and declares her refugee contract fulfilled.\n- Area B1 (The Docks & Low City): A gravity-split asteroid bustling with plasmoids, hadozee riggers, giff mercenaries, and autognomes. Dockmasters charge 10 gp docking fees unless talked down (Persuasion DC 13).\n- Area B2 (The Happy Beholder Tavern): Run by Large Luigi, an unusually genial beholder bartender who trades planar gossip for polite conversation (never threaten patrons inside; Luigi's antimagic eye shuts down brawls instantly).\n- Area B3 (Commodore Krux's Booth): Sartell directs the heroes to Commodore Krux, a weathered, monocle-wearing giff veteran nursing an amber cordial. Krux lost his old flotilla to Xaryxian raiders and eagerly agrees to help—provided the party assists him in reclaiming his impounded ship, the Second Wind.\n- Area B4 (Alleyway Complication): Xaryxian informants or local thugs shadow the party outside the tavern (Perception DC 14 to spot), triggering a brisk dockside skirmish that confirms the Empire is already hunting survivors.",
        },
        {
          id: "lox-ch1-s6",
          kind: "handout",
          title: "Handout: Captain Sartell's Wildspace Flight Manifest",
          text: "VESSEL: Moondancer (Living-Wood Caravel)\nCAPTAIN: Elaina Sartell — Free Charter, Rock of Bral Registry\n\nLOG ENTRY 44-B:\nExtracted 38 survivors from surface before crystalline tendrils sealed the upper cloud deck. Hull took starboard scorch marks from an Astral Elf Star Moth bearing a twin-sun pennant.\n\nSALVAGE NOTE:\nEmergency helm-coupling pulled from drifting wreck near the Shard Belt. Recommend reporting immediately to Commodore Krux at the Happy Beholder (Low City, Tier 2). Ask Large Luigi for the corner booth—and keep your blades sheathed in his taproom.",
        },
        {
          id: "lox-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Derelict Salvage Wreck & Moondancer Boarding",
          text: [
            "        N           DERELICT WRECK (D1-D5) & MOONDANCER",
            "        ^",
            "  +-----------+           +-------------+-----------+",
            "  | MOONDANCER|  Plank    | D2 Upper    | D4 Helm   |",
            "  | (Sartell) #===========# Main Deck   # Chamber   |",
            "  | Stern Rail|           | (Flicker G) | (Coupling)|",
            "  +-----------+           +------=------+-----#-----+",
            "                                 |            |",
            "                          +------+------------+-----+",
            "                          | D3 Cargo Hold           |",
            "                          | (Space Clowns / Vamps)  |",
            "                          +------#------------------+",
            "                                 |",
            "  Legend:                 +------+------+",
            "  # = Door / Hatch        | D5 Captain  |   D1: Nebula Approach",
            "  = = Gangplank / Stairs  | Cabin Vault |   D2: Unstable Gravity",
            "  G = Gravity Shear       +-------------+   D4: Salvage Goal",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Part 2: The Astral Sea (Level 6)
    // =========================================================================
    {
      title: "Part 2: The Astral Sea",
      order: 2,
      levelRange: "6",
      location: "Astral Sea",
      description:
        "Launching from the Rock of Bral aboard Commodore Krux's reclaimed vessel, the Second Wind, the heroes sail into the silvery expanse of the Astral Sea. Along the way they weather an ambush by Grimzod Gargenhale's undead ship, consult the eccentric mage Topolah at her floating tower, rescue rebel Princess Xedalli from Astral Elf scouts, and plunge into Doomspace to seek coalition backing at Vocath's mercane bazaar and Arena of Blood.",
      sections: [
        {
          id: "lox-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Crossing Into the Silvery Void",
          text: "The inky blackness of Wildspace peels back like a curtain of velvet, giving way to an endless ocean of luminous silver mist threaded with ribbons of sapphire and gold. Ahead, the Second Wind's sails billow without wind as distant islands of petrified bone drift past the bow. On the quarterdeck, Commodore Krux adjusts his brass spyglass and mutters as a sleek, shadowy silhouette glides out of a purple cloudbank.",
        },
        {
          id: "lox-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Astral Navigation & Faction Stakes",
          text: "Level: 6 (Episodes 4–6). This chapter shifts from survival horror to swashbuckling alliance-building across the Astral Sea and the outer rim of Doomspace.\n\nAstral Sea Mechanics:\n- Weightless Drift: Outside a ship's gravity plane, creatures move by force of thought (fly speed equal to 3 x Intelligence score in feet).\n- Timeless Currents: Food, water, and aging pause in the Astral Sea, allowing long voyages between Wildspace systems without starvation.\n- Coalition Tracker: Track goodwill with Commodore Krux, Grimzod Gargenhale, Topolah, Princess Xedalli, and Vocath. High standing yields extra escort ships in Parts 3 and 4.",
        },
        {
          id: "lox-ch2-s3",
          kind: "dm-notes",
          title: "Episode 4 — Launching the Second Wind & Nightspider Ambush (A1–A3)",
          text: "- Area A1 (Bral Impound Berth): Before departure, rival tiefling privateer Fel Ardra disputes ownership of the Second Wind. Resolving the standoff through a tense duel, a wager, or Persuasion/Intimidation (DC 15) wins Krux's crew (including reliable mates and gunners) without alienating Bral's harbor watch.\n- Area A2 (Silver Mist Crossing): Three days into the Astral Sea, a dark, spider-limbed vessel—the undead Nightspider (or Gargenhale's vampirate flagship Last Breath)—drops from an upper cloudbank to grapple the Second Wind.\n- Area A3 (Boarding Deck Skirmish): Grimzod Gargenhale's vampirates are fractured by an internal mutiny led by a bloodthirsty quartermaster. If the party defeats the mutineers (or exposes their plot with Insight DC 14), Gargenhale calls a parley, respects the heroes' mettle, and reveals that Xaryxian patrols recently chased a royal shuttle toward Topolah's Tower.",
        },
        {
          id: "lox-ch2-s4",
          kind: "dm-notes",
          title: "Episode 5 — Topolah's Tower & Recruiting Princess Xedalli (T1–T4)",
          text: "- Area T1 (Floating Asteroid Spire): A crooked wizard's tower perched on a tiny garden-covered rock. Outside, giant cosmic predators (two void scavvers or kindori-stalkers) harass a damaged golden escape pod.\n- Area T2 (Topolah's Observatory): Topolah, a cheerful yet scatterbrained human archmage, welcomes guests with tea and clockwork familiars. She shares crucial lore: the Xaryxian Empire harvests living planets to refuel its dying star, Xaryxis.\n- Area T3 (The Hidden Guest — Princess Xedalli): Inside the upper solar, the party meets Princess Xedalli, twin sister to the ruthless Prince Xeleth. She fled Xaryxispace after her brother hijacked the succession and accelerated the planetary harvest. Insight (DC 15) confirms she genuinely wants to stop Xeleth, though she remains fiercely proud of her imperial birthright.\n- Area T4 (Astral Elf Scout Raid): A squad of Astral Elf warriors and a starlight mage teleport onto the tower's balcony to capture Xedalli. Defeating them secures Xedalli's alliance and yields a ciphered imperial beacon pointing toward Doomspace.",
        },
        {
          id: "lox-ch2-s5",
          kind: "dm-notes",
          title: "Episode 6 — Doomspace, Vocath's Bazaar & Arena of Blood (V1–V4)",
          text: "Following Xedalli's lead, the Second Wind enters Doomspace—a grim Wildspace system orbiting a collapsed black sun—to recruit mercenaries from the influential blue-skinned mercane broker Vocath.\n- Area V1 (Vocath's Base & Mercane Bazaar): A fortified trading outpost carved into a scarred moonlet. Traders sell spelljamming munitions, healing potions, and star-charts at steep markups (Persuasion DC 15 for fair prices).\n- Area V2 (Vocath's Audience Hall): Vocath refuses to commit ships on promises alone. To earn his fleet's backing and win the respect of rival captains in the gallery, the party must survive a headline bout in his Arena of Blood.\n- Area V3 (The Arena of Blood): A sunken colosseum ringed with hovering spectator barges. Run a two-stage gauntlet: first, a pack of jagged-hided cosmic beasts (bulettes or aartuk stalkers) emerging from shifting sand pits; second, a towering monstrosity (such as a lunar horror or armored construct) while Vocath triggers rotating pillar hazards (Dex save DC 14 or 2d8 bludgeoning).\n- Area V4 (Victory & Xeleth's Taunt): As the crowd roars, an illusory projection—or brief ship flyby—of Prince Xeleth mocks Xedalli and vows to crown himself Emperor. Vocath, impressed by the spectacle, pledges his mercenary vessels and points the coalition toward the border of Xaryxispace.",
        },
        {
          id: "lox-ch2-s6",
          kind: "handout",
          title: "Handout: Rock of Bral Bounty & Commodore Krux's Brief",
          text: "NOTICE OF CHARTER — COMMODORE KRUX (RET.)\nVessel: Second Wind (Space Galleon, 2 Ballistae, 1 Mangonel)\n\nPRIORITY OBJECTIVES:\n1. Clear harbor lien on Second Wind (watch for Fel Ardra's ruffians).\n2. Intercept Grimzod Gargenhale's undead cruiser; secure truce or intel.\n3. Consult Archmage Topolah on Xaryxian star-seed trajectories.\n4. Parley with Mercane Broker Vocath in Doomspace for armed escorts.\n\nWARNING: Astral Elf Star Moths carry a standing bounty of 2,000 gp on any surviving witnesses from the harvested world. Trust no gilded banner without a countersign.",
        },
        {
          id: "lox-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Vocath's Bazaar & Arena of Blood",
          text: [
            "        N           VOCATH'S OUTPOST & ARENA OF BLOOD",
            "        ^",
            "  +-----------+     +---------------------+     +-----------+",
            "  | V1 Docks  |     | V2 Vocath's Viewing |     | V1 Mercane|",
            "  | & Berth   #-----# Pavilion & Throne   #-----# Bazaar    |",
            "  +-----------+     +----------#----------+     +-----------+",
            "                               |",
            "                +--------------+--------------+",
            "                |   +-----+         +-----+   |",
            "                |   | Pit |   V3    | Pit |   |   Legend:",
            "  +-----------+ |   +-----+  ARENA  +-----+   |   # = Gate / Arch",
            "  | Fighter   #=#             OF              |   = = Portcullis",
            "  | Ready Rm  | |           BLOOD             |   P = Hazard Pillar",
            "  +-----------+ |    [P]             [P]      |",
            "                +--------------=--------------+",
            "                               |",
            "                      +--------+--------+     V3: 2-Wave Gauntlet",
            "                      | V4 Beast Pens   |     V4: Xeleth Flyby",
            "                      +-----------------+     Exit -> Xaryxispace",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Part 3: The Xaryxian Empire (Levels 6-7)
    // =========================================================================
    {
      title: "Part 3: The Xaryxian Empire",
      order: 3,
      levelRange: "6-7",
      location: "Xaryxian Empire",
      description:
        "Crossing the radiant boundary of Xaryxispace, the heroes run a gauntlet of Star Moth patrols and asteroid citadels to infiltrate the heart of the Astral Elf Empire. Amid the boiling succession crisis between Prince Xeleth and Princess Xedalli, the party navigates imperial court intrigue, raids an Imperial Flagship to free captured allies and sabotage star-seed stockpiles, and rallies the fractured Rebel Fleet for the decisive strike on Xaryxis.",
      sections: [
        {
          id: "lox-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Beneath the Dying Gold of Xaryxis",
          text: "A blazing ring of golden dust marks the border of Xaryxispace. At the center of the system swells Xaryxis itself—an immense, pulsating amber sun crowned with braided ribbons of emerald fire drawn from distant worlds. Orbiting its fiery corona hang terraced asteroid citadels draped in white marble and translucent crystal sails, while winged Star Moths sweep past in razor-tight patrol formations.",
        },
        {
          id: "lox-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Imperial Intrigue & Milestones",
          text: "Level Range: 6–7 (Episodes 7–9). Shift the pacing toward espionage, high-stakes heist tactics, and coalition diplomacy.\n\nCore Conflict — The Twin Succession: Emperor Xavan has passed, leaving Xaryxispace split between Prince Xeleth (hardline expansionist who insists draining inhabited worlds is the only way to sustain Xaryxis) and Princess Xedalli (who seeks the throne with the party's backing and promises to halt the harvest—though savvy players who pass Insight DC 16 sense she is withholding a vital secret about how the star is actually linked to the royal line).\n\nMilestones: Advance the party to level 7 after completing the Imperial Flagship raid and forging the Rebel Fleet coalition.",
        },
        {
          id: "lox-ch3-s3",
          kind: "dm-notes",
          title: "Episode 7 — Crossing Into Xaryxispace & Outer Patrols (X1–X3)",
          text: "- Area X1 (The Solar Flare Corridor): Entering Xaryxispace without imperial transponders draws Star Moth interceptors. Navigating through a swirling field of crystal asteroids requires a group skill challenge (3 successes before 3 failures: Survival, Arcana, or Water/Space Vehicles DC 14). Failure costs hull damage and alerts the outer picket.\n- Area X2 (Outer Asteroid Citadel Checkpoint): A marble-and-glass bastion floating along the approach lane. Using Xedalli's royal signet or forged manifests (Deception DC 15) lets the Second Wind slip past as a tribute barge; failing triggers a deck-to-deck clash with Astral Elf honor guards and a pair of starlight ballistae.\n- Area X3 (Docking Cloister): Hidden beneath the citadel's shadow-side, sympathetic dissidents maintain a concealed berth where the party can stash their ship and acquire ceremonial robes for court infiltration.",
        },
        {
          id: "lox-ch3-s4",
          kind: "dm-notes",
          title: "Episode 8 — Imperial Court Intrigue & Succession Crisis (C1–C4)",
          text: "- Area C1 (Grand Gallery of Radiance): Floating marble walkways connect noble pavilions above the asteroid core. Courtiers whisper that the Festival of the New Star—the coronation ceremony—has been moved up by three days.\n- Area C2 (House Envoy Parlors): The party can lobby wavering Astral Elf nobles (Persuasion or History DC 15) to expose Xeleth's reckless over-harvesting. Success convinces two noble houses to stand down their Star Moths during the coming battle.\n- Area C3 (The Star-Seed Archives): Guarded by silent animated armor and glyph wards (Investigation DC 15 to spot; Dispel Magic or Arcana DC 16 to bypass). Scrolls reveal that the crystalline vines feeding Xaryxis cannot simply be severed from the ground—they are anchored by a resonance ritual tied to the royal twin rings.\n- Area C4 (Xeleth's Spy Trap): Imperial inquisitors attempt to corner the party in a mirrored conservatory. Escaping without sounding the full citadel alarm preserves the element of surprise for the flagship raid.",
        },
        {
          id: "lox-ch3-s5",
          kind: "dm-notes",
          title: "Episode 9 — Raiding the Imperial Flagship & Rebel Fleet (F1–F4)",
          text: "Intelligence reveals that Prince Xeleth's flagship, anchored at the Citadel's high spire, holds captured coalition scouts (including a friendly captain or crewman from Bral) alongside fresh astral seeds.\n- Area F1 (Upper Flight Deck): Patrolled by Astral Elf warriors and a solar-lance sentinel. Boarding from the blind spot beneath the crystal wings grants surprise (Stealth DC 14).\n- Area F2 (Brig & Prisoner Cells): Picking the arcane manacles (Thieves' Tools DC 15) frees the captives, who reveal the exact guard rotation inside the Temple of Light.\n- Area F3 (Seed Magazine & Helm Sabotage): Shattering the crystal containment tanks (AC 14, 40 HP; releases a blinding flash, Con save DC 14 or blinded 1 round) destroys the next wave of world-killing seeds and cripples the flagship's engines.\n- Area F4 (Rendezvous at the Shadow Rim): Returning to the outer asteroid belt, the party chairs a war council uniting Commodore Krux's giff gunners, Grimzod Gargenhale's vampirate fleet, Vocath's Doomspace mercenaries, and Astral Elf dissidents. Every alliance earned earlier grants a tangible tactical boon (extra boarding support, artillery barrage, or distraction wing) in Chapter 4.",
        },
        {
          id: "lox-ch3-s6",
          kind: "handout",
          title: "Handout: Princess Xedalli's Succession Charter",
          text: "BY SEAL OF THE TWIN SUNS — IMPERIAL SUCCESSION CHARTER\n\nI, Princess Xedalli of the House of Xaryxis, hereby affirm that my brother Xeleth has violated the Concord of Light by accelerating the Astral Seed harvest without the full assent of the High Conclave.\n\nTo all free captains, giff commodores, and allied vessels who aid my restoration at the Festival of the New Star: I pledge immediate cessation of the crystalline drain upon the frontier world, full amnesty in Xaryxispace, and open trade lanes from the Rock of Bral to Doomspace.\n\n[Small footnote added in ciphered elvish ink:]\n\"Guard the Ring of Shooting Stars above all else. He who wears the twin band commands the fire of the star itself.\"",
        },
        {
          id: "lox-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Asteroid Citadel & Imperial Flagship Berth",
          text: [
            "        N           ASTEROID CITADEL & IMPERIAL FLAGSHIP",
            "        ^",
            "  +---------------+     +--------------------+     +------------+",
            "  | C3 Star-Seed  |     | C1 Grand Gallery   |     | C2 Noble   |",
            "  | Archives      #-----# of Radiance        #-----# Parlors    |",
            "  +---------------+     +---------#----------+     +------------+",
            "                                  |",
            "                        +---------+---------+",
            "                        | C4 Mirrored       |      Legend:",
            "                        | Conservatory      |      # = Door / Arch",
            "                        +---------=---------+      = = Skybridge",
            "                                  |                * = Sabotage Goal",
            "  +---------------+     +---------+---------+      ~ = Void Drop",
            "  | F2 Brig &     |     | F1 Flagship Upper |",
            "  | Captive Cells #-----# Flight Deck       |      F1: Boarding Deck",
            "  +---------------+     +---------#---------+      F2: Free Allies",
            "                                  |                F3: Destroy Seeds*",
            "                        +---------+---------+      X3: Hidden Escape",
            "                        | F3 Seed Magazine* |~~~~~~[X3 Cloister]",
            "                        +-------------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Part 4: The Light of Xaryxis (Levels 7-8)
    // =========================================================================
    {
      title: "Part 4: The Light of Xaryxis",
      order: 4,
      levelRange: "7-8",
      location: "Xaryxis",
      description:
        "The Rebel Fleet launches an all-out assault across the burning corona of Xaryxis while the heroes breach the towering Temple of Light. Battling Astral Blights and a fearsome Solar Dragon, the party disrupts the royal coronation where Prince Xeleth and Princess Xedalli duel for the Ring of Shooting Stars—culminating in a fateful choice over the ring and the dying star that will decide the survival of their homeworld.",
      sections: [
        {
          id: "lox-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Armada Against the Dying Sun",
          text: "Dozens of allied hulls—giff bombardiers, bone-prowed vampirate frigates, and gleaming mercenary cutters—burst from the golden dust cloud as emerald-winged Star Moths wheel to meet them. Broadsides bloom in silent flashes of crimson and violet across the void. Ahead, anchored directly over the boiling photosphere of Xaryxis, rises the Temple of Light: a cathedral of white spire-glass bathed in blinding amber fire.",
        },
        {
          id: "lox-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Fleet Battle Clock & Finale Stakes",
          text: "Level Range: 7–8 (Episodes 10–12). Advance the party to level 8 once they breach the Temple of Light and prepare for the final throne room showdown.\n\nFleet Battle Momentum Clock: Run the space battle as a dynamic backdrop rather than bogging down in full fleet math. Start a 6-segment clock for Rebel Fleet survival; each allied faction recruited in Chapters 2–3 grants one automatic narrative save (e.g., Krux's broadside clears a Star Moth wing, Gargenhale's vampirates board an enemy cruiser, Vocath's gunships cover the party's landing shuttle).\n\nDramatic Core: Ensure the final climax centers on the players' agency—not an NPC stealing the spotlight.",
        },
        {
          id: "lox-ch4-s3",
          kind: "dm-notes",
          title: "Episode 10 — Fleet Battle Over Xaryxis & Landing Breach (L1–L3)",
          text: "- Area L1 (The Corona Run): Piloting the Second Wind through crossfire toward the Temple of Light requires two helm/gunnery rounds. Enemy Star Moths fire radiant lances (Dex save DC 15 for ship evasion or 4d10 radiant hull damage). Players manning ballistae or casting long-range spells can disable enemy helmsmen to clear a corridor.\n- Area L2 (Outer Landing Plaza): Crashing or skimming onto the marble apron of the Temple of Light triggers a swift clash with Imperial Star-Guard and Astral Blight constructs sprouting from ornamental seed planters.\n- Area L3 (Radiant Portals): Massive crystal doors seal the inner nave. Opening them requires smashing two flanking sun-crystal pylons (AC 15, 35 HP each) or deciphering the solar lock (Arcana or Thieves' Tools DC 16) while radiant flares sweep the steps every second round (Dex save DC 14 or 2d8 radiant damage).",
        },
        {
          id: "lox-ch4-s4",
          kind: "dm-notes",
          title: "Episode 11 — Temple of Light: Astral Blight & Solar Dragon (S1–S4)",
          text: "- Area S1 (Nave of Siphoned Worlds): Glass pillars channel golden streams of life-force from harvested planets upward into the dome. Touching a pillar deals 3d8 radiant damage, but shattering a stabilizer ring weakens the Temple's ambient defenses.\n- Area S2 (Garden of Astral Blights): Overgrown crystalline vines animate as hardened Astral Blights and imperial priests. Tactics: priests buff blights with radiant shields and try to pin spellcasters inside thorny zones.\n- Area S3 (The Solar Crucible — Solar Dragon Lair): Guarding the grand stair to the Coronation Spire is a fierce young Solar Dragon hatched in Xaryxis's corona. Tactics: the dragon uses its blinding photosphere breath along the central bridge, strafes above the 40-foot vaulted nave, and retreats to high perches when bloodied. Clever parties can use shattered glass pillars for total cover or lure it under a destabilized light conduit.\n- Area S4 (Ascent to the Spire): A floating golden lift carries the heroes directly into the open-air Coronation Amphitheater hovering above the star's surface.",
        },
        {
          id: "lox-ch4-s5",
          kind: "dm-notes",
          title: "Episode 12 — Royal Duel, Zodar Intervention & Final Choice (E1–E3)",
          text: "- Area E1 (Coronation Amphitheater): Amid cheering nobles and roaring solar wind, Prince Xeleth and Princess Xedalli face off in a tense duel for the crown and the twin Ring of Shooting Stars. Whether the party backs Xedalli or challenges both royals, the victorious monarch reveals a brutal truth: even Xedalli intends to keep draining the party's homeworld to preserve Xaryxispace, ordering the heroes seized or executed.\n- Area E2 (The Zodar's Intervention): As the new ruler's honor guard closes in, an ancient, obsidian-armored Zodar—bound by cosmic law to check imperial hubris—steps from behind the throne. Speaking its single mythic word, it casts Wish to restore the party to full health and spell vitality (or break their restraints) and reveals the hidden secret: the spire's crystal engine is a decoy. The true anchor sustaining the Astral Seeds is the Ring of Shooting Stars worn by the royal twins.\n- Area E3 (The Ring & The Star — Climax): The party must seize the Ring of Shooting Stars from Xeleth or Xedalli (combat, Disarm/Athletics DC 16, or dramatic persuasion) and reach the open edge of the Solar Balcony.\n  * Choice A (Cast the Ring into Xaryxis): Hurling the Ring into the dying star shatters the resonance link. Xaryxis goes supernova, vaporizing the Temple of Light and instantly withering every crystalline vine on the heroes' homeworld—saving their planet as the Rebel Fleet races to extract them.\n  * Choice B (Refuse or Negotiate): Attempting to spare Xaryxispace by keeping the Ring intact condemns the homeworld unless the party crafts an extraordinary planar bargain or evacuation miracle.\n  * Epilogue: Award final milestone (level 8+), celebrate surviving allies, and leave the Astral Sea open for future Spelljammer voyages.",
        },
        {
          id: "lox-ch4-s6",
          kind: "handout",
          title: "Handout: Temple of Light Star-Seed Schematic",
          text: "CONFIDENTIAL — HIGH CONCLAVE ENGINEERING RECORD\nSubject: Solar Resonance Conduit & Royal Anchor\n\n1. SURFACE HARVEST: Astral Seeds draw planar vitality from target worlds through crystalline tendrils, funneling energy across Wildspace into Xaryxis's corona.\n2. PRIMARY DECOY: The Grand Crystal Spire atop the Temple of Light distributes ambient light only; destroying it will NOT sever the planetary drain.\n3. TRUE ANCHOR: The resonance lock is bound directly to the twin Rings of Shooting Stars forged for the Imperial Heirs. Immersion of an attuned royal ring into the photosphere of Xaryxis will trigger immediate resonance collapse—severing all active Astral Seeds and igniting a terminal stellar detonation.",
        },
        {
          id: "lox-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Temple of Light & Solar Crucible",
          text: [
            "        N           TEMPLE OF LIGHT & CORONATION SPIRE",
            "        ^",
            "                  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "                  ~   XARYXIS PHOTOSPHERE (STAR)  ~",
            "                  ~~~~~~~~~~~~~~~+===+~~~~~~~~~~~~~",
            "                                 |E3 | Solar Balcony",
            "                       +---------+---+---------+",
            "                       | E1 Coronation Arena   |",
            "                       | (Xeleth vs. Xedalli)  |",
            "                       |    [E2 Zodar Dais]    |",
            "                       +-----------=-----------+",
            "                                   | (Golden Lift)",
            "  +-------------+      +-----------+-----------+      +-------------+",
            "  | S2 Astral   |      | S3 Solar Crucible     |      | S1 Siphoned |",
            "  | Blight      #------# (Solar Dragon Vault)  #------# World       |",
            "  | Garden      |      +-----------#-----------+      | Pillars     |",
            "  +-------------+                  |                  +-------------+",
            "                       +-----------+-----------+",
            "  Legend:              | L3 Radiant Portals    |      L2: Ship Crash",
            "  # = Crystal Door     +-----------#-----------+      S3: Dragon Lair",
            "  = = Lift / Bridge    | L2 Landing Plaza      |      E3: Cast Ring",
            "  ~ = Burning Star     +-----------------------+          into Star",
          ].join("\n"),
        },
      ],
    },
  ];
}
