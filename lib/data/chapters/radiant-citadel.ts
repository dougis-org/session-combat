import type { TemplateChapter } from "../../types";

/**
 * Full 13-chapter DM guide structure for Journeys Through the Radiant Citadel (JttRC).
 * Preserves exact canonical order (1-13), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function radiantCitadelChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Salted Legacy (Level 1)
    // =========================================================================
    {
      title: "Salted Legacy",
      order: 1,
      levelRange: "1",
      location: "Kuwayba",
      description:
        "Arriving via Concord Jewel at a lantern-lit night market in the Kuwayba–Siabsungkoh trading quarter, the party is drawn into a bitter feud between two rival food-vendor dynasties. Investigating sabotaged stalls, winning lively market games, and chasing mischievous wynlings exposes opportunistic cutthroats stoking the rivalry for profit.",
      sections: [
        {
          id: "jttrc-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Lanterns Over the Night Market",
          text: "Warm evening air carries the sharp perfume of toasted chilies, charred lemongrass, and briny fermented shrimp across a labyrinth of canvas awnings. Hundreds of paper lanterns sway on braided twine above crowded flagstones, while shouts erupt from two opposing stalls where overturned clay crocks spill dark paste into the gutter.",
        },
        {
          id: "jttrc-ch1-s2",
          kind: "dm-notes",
          title: "Concord Jewel Arrival, Cultural Setting & Key NPCs",
          text: "Starting Level: 1. Concord Jewel Hook: The party travels from the Radiant Citadel's Trade Discal aboard a faceted quartz Concord Jewel bound for the bustling coastal night bazaar (Dyn Singh Night Market on the Kuwayba–Siabsungkoh trade circuit). Locals prize hospitality, sharp bargaining, and culinary pride.\n\nThe Feud: Two respected families—the Xungoon clan (shrimp-paste brewers led by matriarch Lamai and hot-headed son Kasem) and the Tyee clan (pepper farmers led by matriarch Chann and earnest daughter Tyra)—accuse each other of vandalizing stalls and poisoning stocks.\n\nKey NPCs: Madam Kulp (beloved elder vendor who hires the party as neutral investigators for 25 gp each plus free supper), Kasem Xungoon & Tyra Tyee (secretly hoping to end the feud), and a gang of night-market cutthroats exploiting mischievous sprite-like wynlings to sow chaos while robbing distracted booths.\n\nMilestone: Advance to level 2 or award a Downtime Favor upon exposing the saboteurs and reconciling the families.",
        },
        {
          id: "jttrc-ch1-s3",
          kind: "handout",
          title: "Handout: Night Market Festival Broadsheet",
          text: "WELCOME TO THE DYN SINGH NIGHT MARKET!\nThree Evening Contests — Open to All Travelers:\n1. The Blistering Pepper Trial (Central Stage): Endure three escalating chili bowls without flinching to claim the Gilded Spoon.\n2. The Lantern Riddle Walk (East Arch): Solve three vendor riddles to earn a silver market token.\n3. The Brine-Crock Catch (Canal Pier): Wrestle a greased clay amphora from the shallow basin before the gong strikes.\nNotice from Market Elders: Report any missing spice crates, slashed awnings, or strange whistling shadows to Madam Kulp at Stall 4.",
        },
        {
          id: "jttrc-ch1-s4",
          kind: "dm-notes",
          title: "Market Plaza, Rival Stalls & Festival Games (M1–M4)",
          text: "- Area M1 (Lantern Gate & Madam Kulp's Stall): Arrival hub. Madam Kulp briefs the party and offers spicy skewers. Insight DC 11 reveals she suspects outside agitators rather than either family.\n- Area M2 (Xungoon & Tyee Stalls): Inspecting the smashed brine crocks and scorched pepper sacks (Investigation DC 12) uncovers jagged tin caltrops, tiny clawed footprints (Nature DC 12 identifies mischievous wynlings), and a torn black-dyed scarf dropped by a human thief.\n- Area M3 (Contest Stage): Running the Pepper Trial requires three Constitution saves (DC 10, 12, 14) for a 15 gp purse and instant local goodwill; winning unlocks gossip from stagehands who saw hooded figures slipping behind the smokehouse.\n- Area M4 (Spice Arcade): Vendors whisper that a masked broker has been buying up defaulted stall leases cheaply whenever a family suffers ruin.",
        },
        {
          id: "jttrc-ch1-s5",
          kind: "dm-notes",
          title: "Back-Alley Smokehouse, Cutthroat Ambush & Resolution (M5–M6)",
          text: "- Area M5 (Smokehouse Alley): Narrow service lane choked with woodsmoke (lightly obscured). Spotting a tripwire bell across the doorway requires Perception DC 13 (Sleight of Hand DC 12 to disarm).\n- Area M6 (Back-Alley Smokehouse & Wynling Roost): Five night-market thieves (use bandits/night-market thieves) huddle around stolen spice ledgers while bribing two wynlings with candied tamarind. Tactics: Thieves kick over hot braziers (Dex save DC 11 or 1d4 fire damage) and try to flee out the canal door. Persuasion or Animal Handling DC 12 convinces the wynlings to switch sides and dump pepper dust in the thieves' eyes.\n- Resolution & Rewards: Presenting the stolen ledgers and forged sabotage notes to both matriarchs ends the feud with a celebratory feast. Rewards: 50 gp combined stipend, a jar of Savory Revitalizing Paste (acts as a potion of healing), and lifelong vendor discounts.",
        },
        {
          id: "jttrc-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Dyn Singh Night Market & Smokehouse",
          text: [
            "       N         DYN SINGH NIGHT MARKET (Kuwayba)         # = Door",
            "       ^                                                  ~ = Canal",
            "  +---------+---------+---------+                         * = Stage",
            "  | M2-A    | M3  *   | M2-B    |   +-------------------+ ~~~~~~~~~",
            "  | Xungoon | Contest | Tyee    |   | M6 Smokehouse     # ~ Canal ~",
            "  | Stall   | Stage   | Stall   |   | (Thieves & Roost) | ~ Dock  ~",
            "  +---   ---+---   ---+---   ---+   +---------#---------+ ~~~~~~~~~",
            "  |          Lantern Plaza          |         | M5 Alley (Tripwire)",
            "  +---   ---+---------+---   -------+---------+---------+",
            "  | M1      |         | M4 Spice Arcade                 |",
            "  | Kulp's  # Gate    | (Vendor Stalls & Lease Gossip)  |",
            "  +---------+---------+---------------------------------+",
            "  Legend: M1 = Madam Kulp  M2 = Rival Stalls  M3 = Pepper Trial",
            "          M5 = Smoke Alley  M6 = Cutthroat Hideout & Wynlings",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Written in Blood (Level 3)
    // =========================================================================
    {
      title: "Written in Blood",
      order: 2,
      levelRange: "3",
      location: "Atagua",
      description:
        "During the joyous Awakening Festival in red-earth farmlands linked to Atagua and Godsbreath, a farmer's daughter begs for help after crimson dust begins weeping from her ancestral farmhouse. Beneath the festival's music and harvest contests, a grief-bound curse and nocturnal werebeasts threaten to consume the homestead unless the family's buried tragedy is laid to rest.",
      sections: [
        {
          id: "jttrc-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Red Dust on the Porch",
          text: "Fiddle music and laughter drift from bonfire-lit meadows down the lane, yet the clapboard farmhouse ahead sits wrapped in breathless silence. Fine crimson soil coats the porch steps like dried rust, and a slow, rhythmic creak echoes from an upstairs rocker though every shutter stands bolted shut.",
        },
        {
          id: "jttrc-ch2-s2",
          kind: "dm-notes",
          title: "Concord Jewel Arrival, Awakening Festival & Key NPCs",
          text: "Starting Level: 3. Concord Jewel Hook: The party arrives during the Awakening Festival—a jubilant annual celebration honoring the land's renewal with ribbons, music, and friendly contests of grit.\n\nCultural Tone: Blend warm community fellowship (southern-gothic hospitality, potluck tables, folk ballads) with creeping domestic dread once the party leaves the bonfires for the isolated ridge farm.\n\nKey NPCs: Kianna (young farmer desperate to rescue her brother/kin trapped at the old Rattle Homestead), Elder Orel (festival keeper who remembers a decades-old harvest tragedy and a broken oath beneath the moon), and the Awakening Proving Grounds stewards.\n\nThreat: At dusk, moon-cursed werebeasts (Moonrise Lycanthropes) and restless bandits/cultists stalk the cane rows, drawn by a spectral Soul-Shaker resonance pulsing from the farmhouse cellar.",
        },
        {
          id: "jttrc-ch2-s3",
          kind: "handout",
          title: "Handout: Torn Page from the Rattle Family Bible",
          text: "Written in shaking charcoal along the inside cover:\n'Three harvests failed before the red clay drank our tears. We swore beneath the rising moon never to abandon the orchard, yet we sealed the cellar door when the fever took Aunt Clara and left her keepsake locket in the dark. Every Awakening night the red dust climbs the stairs again. Return the silver locket to the hearthstone, or the blood-song will call the beasts from the cane.'",
        },
        {
          id: "jttrc-ch2-s4",
          kind: "dm-notes",
          title: "Festival Grounds, Cane Fields & Farmhouse Ground Floor (F1–F4)",
          text: "- Area F1 (Awakening Meadow & Proving Grounds): Party can join a ribbon-pull or log-heave contest (Athletics DC 13) to win a blessed Silver Ribbon (grants advantage on one saving throw vs. fear or curses). Kianna approaches here in tears.\n- Area F2 (Red-Clay Cane Road): Half-mile lane lined with tall cane. Perception DC 14 spots lupine tracks and silvered claw marks on fence posts; ambushing night-stalkers harry stragglers before retreating toward the barn.\n- Area F3 (Farmhouse Parlor & Kitchen): Doors swell shut with wet red mud (Athletics DC 13 to force). A rocking chair moves on its own; Religion or Arcana DC 13 confirms the spirit is grieving rather than purely malicious, pointing toward the cellar hatch.\n- Area F4 (Upstairs Bedroom): Holds Kianna's terrified kin barricaded behind a wardrobe, plus the tarnished family ledger revealing where Aunt Clara's locket was hidden.",
        },
        {
          id: "jttrc-ch2-s5",
          kind: "dm-notes",
          title: "Root Cellar, Moonrise Ambush & Laying the Spirit to Rest (F5–F6)",
          text: "- Area F5 (Barn & Orchard Yard): As night deepens, two Moonrise Lycanthropes and two corrupted marauders close in on the house. Tactics: Use the porch steps as a chokepoint; silvered weapons, fire, or the blessed Silver Ribbon disrupt their feral howl.\n- Area F6 (Root Cellar & Hearthstone): Cold earthen vault ankle-deep in crimson silt. A restless spirit manifestation (use shadow/specter or Soul-Shaker hazard: Wis save DC 13 or frightened 1 round) lashes out until the party retrieves Aunt Clara's silver locket from the collapsed preserve shelf (Investigation DC 13) and places it upon the parlor hearthstone while speaking a sincere farewell (Persuasion or Religion DC 12).\n- Resolution & Rewards: The crimson dust dissolves into fertile loam. Kianna awards an heirloom silvered dagger, 120 gp pooled by grateful neighbors, and a warm Awakening Ribbon keepsake.",
        },
        {
          id: "jttrc-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Rattle Homestead & Root Cellar",
          text: [
            "       N         RATTLE HOMESTEAD (Atagua Frontier)       # = Door",
            "       ^                                                  = = Stairs",
            "  GROUND FLOOR                    ROOT CELLAR (Below)     * = Hearth",
            "  +-------+-------+               +-------+-------+",
            "  | F3-B  # F3-A  |               | F6-A  | F6-B  |",
            "  |Kitchen|Parlor |               |Silt   #Shelf  |",
            "  |  ===  |   *   |               |Vault  |(Lockt)|",
            "  +-------+---#---+               +---=---+-------+",
            "  |   Front Porch |  [F2 Cane Road -> F1 Festival]",
            "  +---------------+               +---------------+",
            "  | F4 (Upstairs) |               | F5 Barn &     |",
            "  | Kin Barricade |               # Orchard Yard  |",
            "  +---------------+               +---------------+",
            "  Legend: F3 = Parlor (*Hearth)  F5 = Lycanthrope Ambush",
            "          F6 = Cellar Vault (Aunt Clara's Silver Locket)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — The Fiend of Hollow Mine (Level 4)
    // =========================================================================
    {
      title: "The Fiend of Hollow Mine",
      order: 3,
      levelRange: "4",
      location: "Tletepec",
      description:
        "During the marigold-lit Night of the Remembered in the desert mining frontier near Tletepec and San Citlán, a wasting curse afflicts local youth. Following clues from a grieving mother and a sharp-tongued outlaw leader leads into the abandoned Hollow Mine, where coil-warlock cultists chant to raise a bound fiend beneath the earth.",
      sections: [
        {
          id: "jttrc-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Marigolds in the Desert Dusk",
          text: "Orange marigold petals carpet the dusty plaza of Milpazul, guiding candlelight from painted ofrendas toward the desert horizon. Above the joyous brass guitars, a dry cough rattles from a shuttered adobe cottage while sulfurous heat shimmers off the jagged mesa where the abandoned mine mouth yawns like a blackened jaw.",
        },
        {
          id: "jttrc-ch3-s2",
          kind: "dm-notes",
          title: "Concord Jewel Arrival, Night of the Remembered & Key NPCs",
          text: "Starting Level: 4. Concord Jewel Hook: The party steps out of the Concord Jewel into the festive desert province on the eve of the Night of the Remembered—a sacred vigil honoring departed ancestors with food, music, and remembrance.\n\nThe Crisis: Miners' children—including young Serapio—have fallen into a feverish trance, whispering in Infernal about 'the iron pit.' Local magistrates dismiss it as bad well water.\n\nKey NPCs: Doña Rosa (Serapio's fiercely devoted mother who begs the heroes to save him), Paloma (charismatic revolutionary outlaw who knows the trails around Hollow Mine and hates corrupt mine barons), and Itzmin del Prado (elder historian who knows a fiend was bound inside Hollow Mine generations ago to guarantee silver yields).\n\nFactions: Corrupt mine overseers turned a blind eye while Tletepec coil-warlocks crept back into the shafts to break the ancient seal.",
        },
        {
          id: "jttrc-ch3-s3",
          kind: "handout",
          title: "Handout: Old Miner's Warning Carved on Tin",
          text: "Found tucked behind Itzmin del Prado's ancestral altar:\n'Three iron spikes hold the Horned Debt beneath Shaft Four. When the silver ran thin, the owners poured blood into the sluice instead of water. Do not let the red candles burn by the ore-wheel on the Night of the Remembered, or the Fiend of Hollow Mine will climb out wearing the breath of our children.'",
        },
        {
          id: "jttrc-ch3-s4",
          kind: "dm-notes",
          title: "Milpazul Plaza, Outlaw Camp & Upper Mine Shafts (H1–H4)",
          text: "- Area H1 (Milpazul Plaza & Doña Rosa's Cottage): Medicine or Arcana DC 13 on Serapio reveals a necrotic/fiendish siphon tethering his vitality to a ritual site to the east. Respecting the ofrendas earns an ancestor's minor blessing (+1d4 to one save).\n- Area H2 (Paloma's Canyon Watch): Paloma's scouts challenge the party on the mesa trail. Persuasion DC 13 (or promising to protect the town) wins Paloma as a guide who points out a hidden ventilation adit bypassing the cult's main snare.\n- Area H3 (Collapsed Adit & Ore Lift): Rusted rails descend into sulfurous gloom. A rigged dynamite-spark trap spans the lift pulley (Perception DC 14, Thieves' Tools DC 13; triggers a 15-ft. rockfall, Dex save DC 13 for 3d6 bludgeoning).\n- Area H4 (Flooded Sluiceway): Stagnant, copper-tainted water hides restless skeletal miners and a cult lookout post; stealth (DC 13) lets the party silence the bell before alerting the ritual chamber.",
        },
        {
          id: "jttrc-ch3-s5",
          kind: "dm-notes",
          title: "The Fiend's Shrine, Boss Tactics & Rewards (H5–H6)",
          text: "- Area H5 (Shrine of the Three Spikes): Vast cavern lit by red tallow candles around a glowing fissure. Three Tletepec Warlocks channel Eldritch energy into three loosened iron binding spikes while the Hollow Mine Fiend hauls itself upward.\n- Boss Tactics: Each warlock maintains concentration on a spike; breaking their concentration or driving an iron spike back down (Athletics DC 15 or strike AC 14, 15 HP) weakens the Fiend, removing its damage resistance or stripping 15 temporary HP. The Fiend targets spellcasters with burning chains and fear glares.\n- Area H6 (Sealed Silver Vault): Behind the shrine lies an old strongbox holding 350 gp in stamped bullion, a +1 silvered weapon, and the original mine contract proving the barons' guilt.\n- Resolution: Destroying or rebinding the Fiend immediately breaks Serapio's fever. Milpazul celebrates the heroes with a midnight parade.",
        },
        {
          id: "jttrc-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Hollow Mine Tunnels & Fiend's Shrine",
          text: [
            "       N          HOLLOW MINE (Tletepec Mesa)             # = Gate",
            "       ^                                                  = = Lift",
            "  [H2 Canyon Trail]                                       ~ = Sluice",
            "          |                                               * = Spikes",
            "  +-------+-------+       +---------------+               ! = Trap",
            "  | H3 Adit       |       | H6 Silver     |",
            "  | & Ore Lift !  |=======| Vault (Loot)  |",
            "  +-------+-------+       +-------#-------+",
            "          |                       |",
            "  +-------+-------+       +-------+-------+",
            "  | H4 Flooded    #~~~~~~~# H5 Fiend's    |",
            "  | Sluiceway     |       | Shrine  * * * |",
            "  | (Lookouts)    |       | (Warlocks)    |",
            "  +---------------+       +---------------+",
            "  Legend: H3 = Rigged Lift  H4 = Flooded Tunnel  H5 = Ritual Fissure",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Wages of Vice (Level 5)
    // =========================================================================
    {
      title: "Wages of Vice",
      order: 4,
      levelRange: "5",
      location: "Zinda",
      description:
        "During Zinda's exuberant March of Vice festival, someone is assassinating the heirs of the merchant syndicate known as the Kings of Coin. Navigating masked parades, canal-side apothecaries, and a gilded pleasure-house puts the party squarely between a vengeful alchemist and a ruthless Vice-Lord collecting debts at swordpoint.",
      sections: [
        {
          id: "jttrc-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Masks Along the Brass Canal",
          text: "Brass horns and snare drums thunder down Zinda's rain-slick boulevards as sequined floats drift past wrought-iron balconies. Confetti clings to the cobblestones where a gilded masquerade mask lies cracked beside an overturned carriage—and a faint, sweet odor of crushed oleander hangs beneath the perfume of spiced rum.",
        },
        {
          id: "jttrc-ch4-s2",
          kind: "dm-notes",
          title: "Concord Jewel Arrival, March of Vice & Key NPCs",
          text: "Starting Level: 5. Concord Jewel Hook: The heroes arrive in Zinda—a vibrant canal metropolis famed for jazz-like street bands, ornate masques, and ruthless merchant politics—just as the March of Vice carnival reaches fever pitch.\n\nThe Mystery: Two scions of the ruling Kings of Coin have been struck down by an exotic, fast-acting alchemical toxin. Inspector Jean-Marc of the Civic Watch quietly hires the party (100 gp retainer) because the Kings of Coin do not trust their own guards.\n\nKey NPCs: Inspector Jean-Marc (weary, honest detective), Madame Samira (shrewd matriarch of the Kings of Coin hiding past labor abuses), Proud Edun (brilliant outcast alchemist whose family was ruined by the syndicate and who brewed the floral toxin), and the Vice-Lord of Zinda (syndicate enforcer using the chaos to seize rival parlors and settle debts by blade).",
        },
        {
          id: "jttrc-ch4-s3",
          kind: "handout",
          title: "Handout: Gilded Masquerade Ledger Slip",
          text: "Recovered from the victim's velvet cloak pocket:\n'TO THE HEIRS OF COIN — THE WAGES ARE DUE.\nThree petals for three stolen ships:\n1. The Brass Wharf (Paid at Dusk)\n2. The Indigo Apothecary (Paid at Midnight)\n3. The Velvet Parlor (Final Reckoning at the Bell of Two)\nWear your brightest mask; gold buys silence, never forgiveness.'",
        },
        {
          id: "jttrc-ch4-s4",
          kind: "dm-notes",
          title: "Parade Route, Canal Apothecary & Clues (Z1–Z3)",
          text: "- Area Z1 (Brass Wharf Crime Scene): Examining the carriage (Investigation or Medicine DC 14) identifies rare night-blooming oleander distilled with canal-eel venom—a signature of the flooded Indigo Quarter.\n- Area Z2 (March of Vice Parade): Navigating the densely packed crowd requires Acrobatics or Persuasion DC 13 (failure costs precious minutes and risks a pickpocket ambush by hired thugs). Street musicians recognize Proud Edun's crest if tipped 10 gp.\n- Area Z3 (Indigo Apothecary): Waterlogged canal workshop smelling of vinegar and crushed petals. Inside, Proud Edun's journal reveals the Kings of Coin stole her family's shipping charter years ago. A rigged acid-vial lock on her cabinet (Perception DC 15, Thieves' Tools DC 14; 3d6 acid on fail) guards an antidote recipe and a guest pass to the Velvet Parlor.",
        },
        {
          id: "jttrc-ch4-s5",
          kind: "dm-notes",
          title: "The Velvet Parlor Showdown, Tactics & Outcomes (Z4–Z5)",
          text: "- Area Z4 (Velvet Parlor Ballroom): Chandelier-lit pleasure-house overlooking the grand canal. The Vice-Lord of Zinda has locked the doors, demanding the remaining heirs sign over their deeds while four night-market cutthroats guard the balconies.\n- Area Z5 (Balcony & Vaulted Office): Proud Edun arrives disguised as a masked server to deliver the final dose—unless the party intercepts her first (Insight DC 15 spots her stained gloves). Diplomacy (Persuasion DC 16) can convince Edun to spare the innocent heir if the party exposes the Kings of Coin's forged charter.\n- Boss Tactics: The Vice-Lord fights dirty—using smoke bombs, chandelier swings, and coordinated sneak attacks with his four guards. Defeating him and brokering justice earns 400 gp, a Cloak of Elvenkind (or Masquerade Mask granting advantage on Deception once/day), and Inspector Jean-Marc's lasting favor.",
        },
        {
          id: "jttrc-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Zinda Canal Quarter & Velvet Parlor",
          text: [
            "       N          VELVET PARLOR & CANAL (Zinda)           # = Door",
            "       ^                                                  = = Stairs",
            "  ~~~~~~~~~~~~~~~~~~~~ GRAND CANAL ~~~~~~~~~~~~~~~~~~~~   ~ = Water",
            "  +---------------+               +-------------------+",
            "  | Z3 Indigo     |   (Gondola    | Z4 Velvet Parlor  |",
            "  | Apothecary    #=== Crossing ==# Grand Ballroom    |",
            "  | (Edun's Lab)  |               | (Vice-Lord Duel)  |",
            "  +---------------+               +----=---------#----+",
            "                                       |         |",
            "  +-------------------+           +----+----+----+----+",
            "  | Z1 Brass Wharf    |---[Z2]--->| Z5 Upper Balcony  |",
            "  | (Crime Scene)     |  Parade   | & Syndicate Vault |",
            "  +-------------------+           +-------------------+",
            "  Legend: Z1 = Carriage  Z2 = March of Vice  Z3 = Apothecary",
            "          Z4 = Ballroom Ambush  Z5 = Vault & Charter Proof",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Sins of Our Elders (Level 6)
    // =========================================================================
    {
      title: "Sins of Our Elders",
      order: 5,
      levelRange: "6",
      location: "Siabsungkoh",
      description:
        "A freezing silver fog rolls over a quiet mountain province tied to Siabsungkoh and Yeonido, bringing vengeful ancestral spirits and root-bound elders out of the hillside shrines. To lift the mist, the heroes must confront a proud magistrate's buried wartime betrayal and appease—or battle—the ancient guardians enforcing a forgotten debt.",
      sections: [
        {
          id: "jttrc-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Frost Beneath the Bell Tower",
          text: "Thick pearl-gray mist coils between upturned tile eaves, muffling footsteps until the mountain town feels adrift in a cloud sea. At the courtyard well, pale roots crack the frost-rimed flagstones while a sorrowful chime rings once from an ancestral bell tower that has stood silent for fifty years.",
        },
        {
          id: "jttrc-ch5-s2",
          kind: "dm-notes",
          title: "Concord Jewel Arrival, Ancestral Mystery & Key NPCs",
          text: "Starting Level: 6. Concord Jewel Hook: Summoned by frantic letters reaching the Radiant Citadel, the party arrives in a mist-choked hillside town where citizens suffer nightmares of drowning roots and accusing voices.\n\nThe Secret History: Half a century ago, the town's respected elders broke a sacred mutual-defense pact with a neighboring clan during a border crisis, erasing the clan's name from the public annals to hide their shame. Now the aggrieved spirits (gwishin) and three root-bound Elders of Siabsungkoh have woken to collect the ancestral debt.\n\nKey NPCs: Magistrate Dae Won-Ha (stern official desperate to preserve civic honor, initially defensive), Archivist Min-Seo (quiet scholar who suspects the chronicles were doctored), and the Spirit of the Unremembered Banner (a sorrowful apparition seeking public acknowledgment rather than massacre).",
        },
        {
          id: "jttrc-ch5-s3",
          kind: "handout",
          title: "Handout: Burned Edge of the True Chronicle",
          text: "Recovered from beneath a loose floorboard in the Magistrate's Archive:\n'...and on the seventh night of autumn frost, the Council sealed the mountain gate rather than shelter the Silver-Orchid Clan. By unanimous seal, their names were struck from the stone tablets. May the roots beneath the shrine never forget what the ink erased.'",
        },
        {
          id: "jttrc-ch5-s4",
          kind: "dm-notes",
          title: "Misty Courtyard, Tea Pavilion & Magistrate's Hall (S1–S3)",
          text: "- Area S1 (Bell Courtyard): Visibility is reduced to 30 ft. by chill fog. Listening to the spectral bell (Religion or Insight DC 14) reveals it tolls only when someone speaks a lie near the courtyard.\n- Area S2 (Shrouded Tea Pavilion): Archivist Min-Seo meets the party privately and shares rumors of a sealed chronicle chamber. A spectral patrol (shadows or restless spirits) tests the party's resolve if they disrespect the pavilion's ancestor tablets.\n- Area S3 (Magistrate's Archive): Guarded by locked cedar doors (Thieves' Tools DC 15) and an arcane chime ward (Arcana DC 15 to suppress). Finding the charred chronicle (Investigation DC 14) gives the party leverage to confront Magistrate Dae Won-Ha (Persuasion DC 15 convinces him to sign a formal apology scroll to lay at the shrine).",
        },
        {
          id: "jttrc-ch5-s5",
          kind: "dm-notes",
          title: "Ancestral Root Shrine, Boss Tactics & Resolution (S4–S5)",
          text: "- Area S4 (Hillside Root-Steps): Stone stairs choked with grasping ghost-vines (Dex save DC 14 or restrained; Athletics DC 14 to break free).\n- Area S5 (Ancestral Root Shrine): A sunken stone sanctuary centered on a luminous, corrupted Invisible Mountain Orchid tended by three Elders of Siabsungkoh. If the party brings the Magistrate's signed confession and restores the erased names to the shrine's stele (Religion DC 14), one Elder stands down and the orchid's aura weakens.\n- Boss Tactics: The Elders use restraining root-strikes to pin front-liners while the corrupted orchid unleashes psychic pollen cones (Wis save DC 15). Fire and radiant damage scorch the vines efficiently.\n- Resolution & Rewards: Cleansing the shrine lifts the fog. Rewards: 500 gp from the grateful council, a Periapt of Wound Closure (or ancestral jade talisman), and a formal Citadel commendation.",
        },
        {
          id: "jttrc-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Misty Town & Ancestral Root Shrine",
          text: [
            "       N        MISTY PAVILION & ROOT SHRINE              # = Door",
            "       ^                                                  = = Steps",
            "                +-------------------+                     * = Stele",
            "                | S5 Ancestral Root |",
            "                | Shrine (Elders &  |",
            "                |  Orchid)    *     |",
            "                +---------=---------+",
            "                          | S4 Root-Steps (Vines)",
            "  +---------------+-------+-------+---------------+",
            "  | S2 Tea        # S1 Bell       # S3 Magistrate |",
            "  | Pavilion      | Courtyard     | Archive       |",
            "  | (Min-Seo)     | (Chill Fog)   | (Chronicle)   |",
            "  +---------------+---------------+---------------+",
            "  Legend: S1 = Truth Bell  S2 = Archivist  S3 = Burned Chronicle",
            "          S4 = Grasping Vines  S5 = Elders & Corrupted Orchid",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — Gold for Fools and Princes (Level 7)
    // =========================================================================
    {
      title: "Gold for Fools and Princes",
      order: 6,
      levelRange: "7",
      location: "Iber",
      description:
        "In a sun-drenched highland empire famed for its vast goldworks (Iber and the Sensa mines), a royal succession rivalry turns deadly when sabotage collapses a lucrative vein. Descending into the subterranean bullion halls, the party must survive ravenous gold-eating beasts, unmask a scheming prince's agent, and face a waking gilded construct.",
      sections: [
        {
          id: "jttrc-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Sunlight on the Gilded Mesas",
          text: "Burnished sandstone towers crown the plateau above terraced smelting yards where molten gold streams like liquid sun into clay molds. Yet today the great ore-wheels stand still; soot-stained miners crowd the palace stairs shouting of cave-ins, vanished foremen, and a metallic roar echoing up from the deep vault.",
        },
        {
          id: "jttrc-ch6-s2",
          kind: "dm-notes",
          title: "Concord Jewel Arrival, Royal Rivalry & Key NPCs",
          text: "Starting Level: 7. Concord Jewel Hook: The party arrives via Concord Jewel to escort a Radiant Citadel trade delegation—only to find the royal goldworks shuttered by a sudden subterranean collapse.\n\nPolitical Backdrop: Two royal siblings vie for the throne's favor: Prince Kirina (disciplined, popular with miners, currently blamed for the mine disaster) and Prince Pawan / Overseer Simbon (ambitious court faction secretly funding sabotage to discredit Kirina before the succession council).\n\nKey NPCs: Prince Kirina (hires the party to rescue trapped miners and prove sabotage), Foreman Osei (injured survivor who saw someone pour alchemical solvent onto the vault's containment seals), and Overseer Simbon (silky-tongued administrator who tries to bribe or delay the party with bureaucratic red tape).",
        },
        {
          id: "jttrc-ch6-s3",
          kind: "handout",
          title: "Handout: Smelter's Assay & Sabotage Note",
          text: "Stamped with a smudged royal signet found near Shaft Three:\n'By order of the Treasury Steward: Divert two casks of aqua regia to the Lower Bullion Gate during the shift change. Leave the inner iron grate unbolted. When the golden eaters and the Vault Warden wake, let Kirina answer to the council for the losses.'",
        },
        {
          id: "jttrc-ch6-s4",
          kind: "dm-notes",
          title: "Smelting Yard, Mine Cart Shaft & Collapsed Gallery (G1–G3)",
          text: "- Area G1 (Smelting Hall): Blistering heat (Con save DC 12 if lingering near open crucibles). Questioning Foreman Osei (Medicine DC 12 to treat his burns grants advantage on Persuasion) yields the shaft map and warns of burrowing aurumvoraxes attracted to pure gold.\n- Area G2 (Mine Cart Descent): Steep iron tracks plunge 200 ft. down. Saboteurs greased the brake levers (Investigation DC 14 to spot; Athletics or Sleight of Hand DC 14 to brake safely, else the cart derails for 3d6 bludgeoning, Dex save DC 14 half).\n- Area G3 (Collapsed Vein & Trapped Miners): Six miners shelter behind timber props while two ravenous aurumvoraxes (use high-AC burrowing beasts with lockjaw grapples) gnaw through an ore cart. Rescuing the miners earns their loyalty and a secret key to the vault's maintenance hatch.",
        },
        {
          id: "jttrc-ch6-s5",
          kind: "dm-notes",
          title: "The Bullion Vault, Gold Guardian & Royal Reckoning (G4–G5)",
          text: "- Area G4 (Aqua Regia Sluice): Acid-etched hallway where Overseer Simbon's hired mercenaries ambush the party from behind stacked bullion bars (half cover). Capturing a mercenary yields the signed sabotage writ.\n- Area G5 (The Bullion Vault): Colossal octagonal treasury housing the awakened Gold Guardian (Gilded Guardian of Fools and Princes)—a towering molten-gold construct whose sealing runes were corroded by sabotage.\n- Boss Tactics: The Gold Guardian hits like a siege engine and reflects glancing blows in blinding flashes (Con save DC 15 or blinded 1 round). Cold damage slows its molten joints (-10 ft. speed for 1 round), and restoring two intact containment runes on the vault pillars (Arcana DC 15) halts its regeneration.\n- Rewards: Presenting the sabotage writ clears Prince Kirina's name. Rewards: 750 gp in imperial bullion, a +1 shield or weapon forged in sun-gold, and royal trade privileges.",
        },
        {
          id: "jttrc-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Royal Goldworks & Bullion Vault",
          text: [
            "       N          ROYAL GOLDWORKS (Iber Plateau)          # = Gate",
            "       ^                                                  = = Track",
            "  +---------------+       +-------------------+           ! = Trap",
            "  | G1 Smelting   |       | G3 Collapsed Vein |",
            "  | Hall (Osei)   |=======| (Trapped Miners & |",
            "  +---------------+  G2 ! |  Aurumvoraxes)    |",
            "                    Cart  +---------#---------+",
            "                    Shaft           |",
            "  +-------------------+   +---------+---------+",
            "  | G5 Bullion Vault  #===# G4 Acid Sluice    |",
            "  | (Gold Guardian &  |   | (Simbon's Mercs & |",
            "  |  Rune Pillars)    |   |  Sabotage Writ)   |",
            "  +-------------------+   +-------------------+",
            "  Legend: G1 = Smelter  G2 = Greased Cart  G3 = Miners",
            "          G4 = Mercenary Ambush  G5 = Gold Guardian Vault",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — Between Tangled Roots (Level 8)
    // =========================================================================
    {
      title: "Between Tangled Roots",
      order: 7,
      levelRange: "8",
      location: "Murann",
      description:
        "Across mangrove islands and tidal roots connecting Murann and Dayawlongon, a revered lunar dragon and the guardian naga of the flooded crossing have turned wrathful after ruthless trophy hunters scarred the sacred Great Tree. The party must outrace rival hunters, navigate the spirit-haunted Underforest, and heal the corrupted roots.",
      sections: [
        {
          id: "jttrc-ch7-s1",
          kind: "read-aloud",
          title: "Scene: Shadows Beneath the Great Canopy",
          text: "Emerald surf laps against stilt-houses woven from bamboo and palm thatch, while inland a colossal banyan tree rises like a living mountain into the storm clouds. Across the flooded estuary, bioluminescent blossoms flicker red instead of blue, and the tide trembles with the distant coil of something vast beneath the roots.",
        },
        {
          id: "jttrc-ch7-s2",
          kind: "dm-notes",
          title: "Concord Jewel Arrival, Archipelago Lore & Key NPCs",
          text: "Starting Level: 8. Concord Jewel Hook: The heroes arrive at the coastal trading town to find fishing boats smashed and tides surging unnaturally high—signs that the guardian spirits of the Great Tree (Bathalang Puno) are in agony.\n\nThe Conflict: Mercenary dragon-hunters led by a boastful trophy seeker slipped into the Underforest and drove iron harpoons coated in necrotic venom into the tree's spirit-heart, driving the local lunar dragon (bakunawa) and the Naga of the Tangled Waters into a defensive frenzy.\n\nKey NPCs: Captain Atoy (steady coastal navigator who ferries the party to the estuary), Lungtian & Nimuel (local spirit-tenders who explain how to soothe rather than slay the guardians), and Paolo Maykapal (rival hunter captain eager to claim scales and glory before the party can heal the grove).",
        },
        {
          id: "jttrc-ch7-s3",
          kind: "handout",
          title: "Handout: Spirit-Tender's Song of the Three Roots",
          text: "Chanted by Lungtian as the party boards Captain Atoy's outrigger:\n'When the tide turns red beneath the Great Canopy:\nOffer clear rainwater to the East Root to calm the Flooded Crossing.\nBurn fragrant resin at the West Blister to wake the sleeping ancestors.\nDraw the cold iron from the Heart-Knot before the moon climbs high, lest the serpent swallow the bay.'",
        },
        {
          id: "jttrc-ch7-s4",
          kind: "dm-notes",
          title: "Coastal Pier, Flooded Crossing & Hunter Camp (R1–R3)",
          text: "- Area R1 (Stilt-Town Pier): Captain Atoy briefs the party on the tidal currents. Survival or Nature DC 14 predicts the two-hour low-tide window that exposes the Underforest root-arch.\n- Area R2 (Hunter Base Camp): Hidden on a mossy sandbar. Paolo Maykapal's scouts guard crates of iron harpoons and necrotic sap-vials. Persuasion DC 16 or Intimidation DC 15 forces them to surrender their remaining venom vials; otherwise a sharp skirmish ensues.\n- Area R3 (The Flooded Crossing): Waist-deep tidal marsh tangled with mangrove arches. The Naga of the Tangled Waters rises alongside two root-bound Elders to test trespassers. Tactics: The naga uses lightning/water spells from submerged cover while elders grapple intruders. Showing Lungtian's offering (Nature or Religion DC 15) lets the party parley after demonstrating strength, or defeat the naga non-lethally to break its rage.",
        },
        {
          id: "jttrc-ch7-s5",
          kind: "dm-notes",
          title: "Underforest Heart-Knot, Cleansing Ritual & Rewards (R4–R5)",
          text: "- Area R4 (Cavern of Tangled Roots): Luminescent root tunnels pulsing with bruised violet sap. Corrupted spirit-blisters burst when disturbed (Dex save DC 15 or 3d8 poison damage; Medicine or Nature DC 14 spots safe stepping roots).\n- Area R5 (The Heart-Knot): Vast cathedral of braided timber where three poisoned iron harpoons pierce the glowing heartwood. Pulling each harpoon requires Athletics DC 16 (or dispel magic) while fending off corrupted root-tendrils and Paolo's final ambush.\n- Resolution & Rewards: Removing the third harpoon washes the cavern in silver-blue light; the bakunawa's roar turns to a grateful chime and the tides subside. Rewards: 900 gp in pearl trade goods, a Staff of the Woodlands (or +1 Mariner's Armor), and a living blossom charm granting water breathing once per day.",
        },
        {
          id: "jttrc-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — Flooded Crossing & Underforest Roots",
          text: [
            "       N        UNDERFOREST OF THE GREAT TREE             # = Arch",
            "       ^                                                  ~ = Tide",
            "  +-------------------+   ~~~~~~~~~~~~~~~~~~~~~           * = Heart",
            "  | R5 Heart-Knot *   |   ~ R1 Stilt-Town     ~",
            "  | (3 Iron Harpoons  |   ~ Pier (Capt. Atoy) ~",
            "  |  & Final Ambush)  |   ~~~~~~~~~~#~~~~~~~~~~",
            "  +---------#---------+             |",
            "            |             +---------+---------+",
            "  +---------+---------+   | R2 Sandbar Camp   |",
            "  | R4 Root Caverns   #~~~# (Hunter Scouts)   |",
            "  | (Spirit-Blisters) |   +---------+---------+",
            "  +-------------------+             |",
            "                          +---------+---------+",
            "                          | R3 Flooded Cross. |",
            "                          | (Naga & Elders)   |",
            "                          +-------------------+",
            "  Legend: R2 = Hunters  R3 = Naga Test  R5 = Great Tree Heart",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 8 — Shadow of the Sun (Level 9)
    // =========================================================================
    {
      title: "Shadow of the Sun",
      order: 8,
      levelRange: "9",
      location: "Akharin Sangar",
      description:
        "In the gleaming desert city-state of Akharin Sangar, an immortal angelic ruler enforces immaculate order through gilded Brightguard patrols while disenfranchised citizens whisper rebellion in the shaded alleys below. Caught between the Sun-Spire court and the underground Ashen Riders, the party must uncover a covert frame-up, survive an honor duel, and shape the city's future.",
      sections: [
        {
          id: "jttrc-ch8-s1",
          kind: "read-aloud",
          title: "Scene: Gold Above, Ash Below",
          text: "Polished brass mirrors crown the terraced spires of Akharin Sangar, bouncing noon sunlight down onto spotless marble avenues where white-cloaked guards march in silent cadence. Yet just three steps beneath the aqueduct arches, the light dies abruptly—leaving crowded spice alleys awash in cool blue shadow and hurried, whispered glances.",
        },
        {
          id: "jttrc-ch8-s2",
          kind: "dm-notes",
          title: "Concord Jewel Arrival, Factional Intrigue & Key NPCs",
          text: "Starting Level: 9. Concord Jewel Hook: The party arrives as neutral envoys from the Radiant Citadel on the eve of the Sun-Tribute assembly—only for a brazen theft of a sacred Solar Lens to push Akharin Sangar to the brink of civil war.\n\nThe Factions:\n1. The Sun-Spire & Brightguard (led by angelic ruler Atash and high archon Atla Zaheer): Obsessed with absolute order and radiant purity; blind to the suffocating hardship in the lower terraces.\n2. The Ashen Riders (underground dissidents led by Yury and Pari): Demand fair representation and relief from harsh tithes; framed for stealing the Solar Lens by a hardliner inside the Brightguard who wants martial law.\n\nRoleplay Focus: Reward investigation, disguise, and diplomacy. Neither faction is cartoon evil; players decide whether to expose the hardliner to reform Atash's rule or ally with the Ashen Riders to force a new charter.",
        },
        {
          id: "jttrc-ch8-s3",
          kind: "handout",
          title: "Handout: Ciphered Ashen Rider Broadsheet",
          text: "Slipped beneath the party's inn door on charcoal-smudged vellum:\n'Travelers of the Jewel — Do not trust the gilded scales. The Solar Lens was never carried below the arches. Watch the western mirror-tower at dusk: the Brightguard captain who cries treason holds the key to the Shaded Cistern. Meet beneath the third pomegranate tree if you value truth over blind light.'",
        },
        {
          id: "jttrc-ch8-s4",
          kind: "dm-notes",
          title: "Lower Terraces, Shaded Cistern & Sun-Spire Archive (A1–A3)",
          text: "- Area A1 (Pomegranate Courtyard): Neutral meeting ground in the low district. Insight DC 15 confirms Yury is telling the truth about being framed; Persuasion DC 15 wins an Ashen Rider guide to the cistern passages.\n- Area A2 (Shaded Cistern): Subterranean aqueducts running beneath the palace. Patrolled by silent clockwork/radiant sentries (Stealth DC 16) and a trapped sluice-gate (Perception DC 16, Thieves' Tools DC 15). Deep inside lies the hidden crate containing the stolen Solar Lens—wrapped in a Brightguard officer's cloak.\n- Area A3 (Sun-Spire Archive): Infiltrating the upper clerks' hall (Deception or Stealth DC 16) uncovers falsified tax ledgers proving hardline Brightguard commanders fabricated rebellion reports to justify seizing lower-district guilds.",
        },
        {
          id: "jttrc-ch8-s5",
          kind: "dm-notes",
          title: "The Sun-Spire Duel, Boss Tactics & Political Climax (A4–A5)",
          text: "- Area A4 (Mirror Courtyard — Honor Duel): Before the party can reach Atash's audience chamber, two honor-bound Champions of Akharin Sangar and a radiant Spirit of the Sun Trials bar the marble bridge, challenging the heroes to prove their claim in open combat.\n- Boss Tactics: The Champions coordinate flanking strikes with radiant smites while the Sun-Trial Spirit projects blinding mirror-beams (Con save DC 16 or blinded). Fighting honorably (no poison, sparing yielded foes) impresses Atash and grants advantage on the final diplomatic appeal.\n- Area A5 (Audience of the Sun): Presenting the recovered Solar Lens and falsified ledgers forces a reckoning. Persuasion DC 17 persuades Atash to curb the Brightguard and grant the lower terraces a council seat. Rewards: 1,200 gp diplomatic purse, a Sun Blade (or Mantle of Spell Resistance), and Akharin Sangar's alliance.",
        },
        {
          id: "jttrc-ch8-map",
          kind: "dm-notes",
          title: "ASCII Map — Akharin Sangar Spire & Shaded Cistern",
          text: [
            "       N        AKHARIN SANGAR (Upper & Lower)            # = Gate",
            "       ^                                                  = = Stairs",
            "  +-------------------+       +-------------------+       ~ = Water",
            "  | A5 Audience of    #=======# A4 Mirror Court   |",
            "  | the Sun (Atash)   |       | (Champions Duel)  |",
            "  +---------#---------+       +---------=---------+",
            "            |                           |",
            "  +---------+---------+       +---------+---------+",
            "  | A3 Sun-Spire      |       | A1 Pomegranate    |",
            "  | Archive (Ledgers) |       | Courtyard (Yury)  |",
            "  +---------#---------+       +---------#---------+",
            "            |                           |",
            "  +---------+---------------------------+---------+",
            "  | A2 Shaded Cistern ~~~~~ (Hidden Solar Lens)   |",
            "  +-----------------------------------------------+",
            "  Legend: A1 = Rebels  A2 = Stolen Lens  A4 = Honor Duel",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 9 — The Sun Trials (Level 10)
    // =========================================================================
    {
      title: "The Sun Trials",
      order: 9,
      levelRange: "10",
      location: "Atagua",
      description:
        "High atop the sun-baked terraced mesas of Atagua, an ancient celestial sanctuary opens only during the Solstice Crucible. Tasked with retrieving a fractured Solar Seal to stabilize a flickering Concord Jewel, the party must pass three mythic tests of reflection, endurance, and valor against the blinding Sun-Trial Wardens.",
      sections: [
        {
          id: "jttrc-ch9-s1",
          kind: "read-aloud",
          title: "Scene: Terraces of the Solstice Mesa",
          text: "Stepped obsidian terraces climb into a cloudless cobalt sky where bronze sun-disks hum with focused heat. At the summit archway, twin pillars of golden light bend inward without casting a shadow, and a resonant chime echoes across the canyon: 'Step into the noon, travelers, and let nothing false survive the glare.'",
        },
        {
          id: "jttrc-ch9-s2",
          kind: "dm-notes",
          title: "Concord Jewel Arrival, Solstice Hook & Sanctuary Lore",
          text: "Starting Level: 10. Concord Jewel Hook: A Dawn Incarnate keeper at the Radiant Citadel sends the party to Atagua's high mesa sanctuary to recover a resonant Solar Seal needed to mend a hairline crack in one of the Citadel's Concord Jewels.\n\nCultural Context: Ataguan pilgrims revere the Solstice Crucible not as a death trap, but as a sacred forge of character—testing truthfulness, collective burden-sharing, and courage under blinding clarity.\n\nKey NPCs: Sol-Keeper Araceli (elder astronomer tending the base camp who warns that the sanctuary's guardian spirits have grown harsher since planar tremors rattled the mesa) and the Radiant Herald (an incorporeal voice announcing each trial's riddle).",
        },
        {
          id: "jttrc-ch9-s3",
          kind: "handout",
          title: "Handout: Inscription of the Three Solar Vows",
          text: "Engraved in hammered gold across the Sanctuary Arch:\n'FIRST, THE MIRROR: Face the reflection that speaks your hidden doubt, and shatter only the lie.\nSECOND, THE WEIGHT: Carry the sun-stone together across the burning tiles; no hero walks alone.\nTHIRD, THE ZENITH: Stand before the Wardens of Noon when shadows vanish, and prove your flame warms rather than consumes.'",
        },
        {
          id: "jttrc-ch9-s4",
          kind: "dm-notes",
          title: "First & Second Trials — Mirrors & Solar Weight (T1–T3)",
          text: "- Area T1 (Astronomer's Terrace): Sol-Keeper Araceli provides smoked-quartz goggles (granting advantage on the first save against blindness) and explains the solstice countdown.\n- Area T2 (Trial I — Hall of Mirrors): Octagonal labyrinth of polished bronze mirrors. Illusory doubles of the party step out and voice each hero's deepest regret. Attacking blindly shatters mirrors into radiant shards (Dex save DC 16, 3d8 radiant). Identifying the true reflection via Insight or Investigation DC 16—or speaking an honest truth aloud—dissolves the maze cleanly.\n- Area T3 (Trial II — Crucible of Solar Weight): A 60-ft. bridge of incandescent stone tiles over a canyon drop. Carrying the heavy golden Sun-Sphere across requires teamwork (two characters sharing the load reduce the Athletics DC from 18 to 13 and halve the 2d6 radiant heat per round). Stepping off the lit glyph path triggers a solar gust (Str save DC 16 or pushed 15 ft.).",
        },
        {
          id: "jttrc-ch9-s5",
          kind: "dm-notes",
          title: "Third Trial — Zenith Arena, Boss Tactics & Rewards (T4–T5)",
          text: "- Area T4 (The Zenith Arena): Open-air circular amphitheater where noon sunlight eliminates all dim light and shadow. Two Spirits of the Sun Trials descend from rotating brass rings to judge the party in combat.\n- Boss Tactics: The Wardens fly 20–30 ft. aloft, crisscrossing the arena with searing solar lances and overlapping blinding flares (Con save DC 16). Every two rounds, the brass rings rotate, creating a 10-ft. ring of safe shade along one quadrant (Perception DC 14 to anticipate) where radiant damage is halved. Defeating or subduing both Wardens unlocks the inner pedestal.\n- Area T5 (Pedestal of the Solar Seal): Holds the intact Solar Seal plus a cache of ancient pilgrim offerings: 1,500 gp in gold sun-discs, a Ring of Fire Resistance (or +2 focus), and the Wardens' solar blessing (+10 temp HP at dawn for 7 days).",
        },
        {
          id: "jttrc-ch9-map",
          kind: "dm-notes",
          title: "ASCII Map — Solstice Crucible of Atagua",
          text: [
            "       N        SOLSTICE CRUCIBLE (Atagua Mesa)           # = Arch",
            "       ^                                                  = = Steps",
            "                +-------------------+                     * = Seal",
            "                | T5 Pedestal  *    |",
            "                | (Solar Seal)      |",
            "                +---------#---------+",
            "                | T4 Zenith Arena   |",
            "                | (2 Sun-Trial      |",
            "                |  Wardens & Rings) |",
            "                +---------#---------+",
            "                | T3 Solar Bridge   |  (Hot Tiles / Sun-Sphere)",
            "                +---------#---------+",
            "  +-------------+ T2 Mirror Hall    +-------------+",
            "  | T1 Camp     # (Illusion Maze)   | Canyon Drop |",
            "  +-------------+-------------------+-------------+",
            "  Legend: T1 = Araceli  T2 = Mirrors  T3 = Weight  T4 = Wardens",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 10 — Buried Dynasty (Level 11)
    // =========================================================================
    {
      title: "Buried Dynasty",
      order: 10,
      levelRange: "11",
      location: "Yeonido",
      description:
        "Beneath the gilded opera houses and terraced palaces of Yeonido and the ancient imperial capital, whispers of an undying emperor lead the party into a sunken dynastic vault. Solving heraldic jade-warrior puzzles and confronting sworn revenants exposes a court conspiracy hoarding forbidden soul-jade at the expense of the living.",
      sections: [
        {
          id: "jttrc-ch10-s1",
          kind: "read-aloud",
          title: "Scene: Beneath the Lacquered Stage",
          text: "Silk banners ripple in the draft of the Grand Opera House as musicians pack away their gongs for the night. Beneath the trapdoor behind the painted dragon screen, damp stone stairs spiral downward into cold incense-heavy air—revealing a subterranean courtyard of moss-veined jade statues staring silently toward a sealed bronze gate.",
        },
        {
          id: "jttrc-ch10-s2",
          kind: "dm-notes",
          title: "Concord Jewel Arrival, Court Conspiracy & Key NPCs",
          text: "Starting Level: 11. Concord Jewel Hook: The party is discreetly hired by a reformist court scholar who discovered that imperial tax coffers and missing citizens' vitality are being funneled beneath the capital to sustain an ancient, hidden dynasty.\n\nThe Plot: For centuries, a secret cabal of court ministers has tapped a subterranean necromantic jade-vein—the Buried Dynasty's tomb—to extend the ruling line's lifespans. Now the tomb's ancient guardians have grown unstable, threatening to rupture the city above.\n\nKey NPCs: Scholar Song-Hwa (whistleblower providing opera-house backstage passes), Opera Master Wei (eccentric stage director who knows the secret trapdoor and speaks in theatrical riddles), and General-Revenant Baek (honorable undead commander bound by oath to test anyone who enters the imperial sarcophagus).",
        },
        {
          id: "jttrc-ch10-s3",
          kind: "handout",
          title: "Handout: Libretto of the Four Jade Beasts",
          text: "Copied from an antique silk program in Opera Master Wei's dressing room:\n'When the Bronze Gate sleeps beneath the stage, bow to the Four Wardens in order of the Seasons:\nEast wakes first with the Azure Dragon's spring.\nSouth burns bright with the Vermilion Bird's summer.\nWest harvests steel with the White Tiger's autumn.\nNorth seals the dark with the Black Tortoise's winter.\nTurn the jade shields out of season, and the warriors march.'",
        },
        {
          id: "jttrc-ch10-s4",
          kind: "dm-notes",
          title: "Opera Backstage, Secret Grotto & Jade Warrior Puzzle (B1–B3)",
          text: "- Area B1 (Opera Backstage & Trapdoor): Navigating backstage requires Deception or Stealth DC 16 to slip past court censors. Opera Master Wei shares the libretto clue if treated with artistic respect.\n- Area B2 (Secret Grotto of the Four Beasts): Flooded jade hall with four alcoves housing towering animated Jade Warriors bearing seasonal heraldry. Rotating their shield-dials in seasonal order (East → South → West → North, History or Investigation DC 15) unlocks the Bronze Gate peacefully. Any wrong turn animates two Jade Warriors (use stone/clay golem stats scaled to CR 8).\n- Area B3 (Hall of Siphoned Lamps): Hundreds of green-flaming oil lamps drain life force from the surface. Inspecting the conduits (Arcana DC 16) reveals a master valve that safely extinguishes the siphon without collapsing the ceiling.",
        },
        {
          id: "jttrc-ch10-s5",
          kind: "dm-notes",
          title: "Imperial Sarcophagus, Revenant Battle & Resolution (B4–B5)",
          text: "- Area B4 (Bell-Chime Antechamber): Pressure-plate floor tiles ring dissonant chimes if stepped on carelessly (Perception DC 17, Thieves' Tools DC 16 to wedge silent; failure triggers a thunderwave pulse, Con save DC 16, 4d8 thunder).\n- Area B5 (Imperial Sarcophagus): Vaulted domed tomb where four Revenants of the Buried Dynasty—led by General-Revenant Baek—guard the cracked Soul-Jade Pillar.\n- Boss Tactics: The Revenants use disciplined phalanx formations, focus-firing whoever holds radiant magic or attempts to shatter the Soul-Jade Pillar (AC 17, 80 HP, vulnerable to thunder/bludgeoning). Persuasion DC 18 during combat—showing proof that the living cabal dishonored the dynasty's oath—convinces General Baek to stand down and smash the pillar himself.\n- Rewards: 2,000 gp in antique jade seals, a +2 weapon (Imperial Jian) or Ioun Stone of Protection, and the gratitude of Yeonido's reformers.",
        },
        {
          id: "jttrc-ch10-map",
          kind: "dm-notes",
          title: "ASCII Map — Secret Grotto & Sunken Imperial Vault",
          text: [
            "       N        SUNKEN IMPERIAL VAULT (Yeonido)           # = Gate",
            "       ^                                                  = = Stairs",
            "  +-------------------+       +-------------------+       * = Pillar",
            "  | B1 Opera Stage    |       | B5 Imperial       |",
            "  | & Trapdoor  ===   |       | Sarcophagus  *    |",
            "  +---------=---------+       | (4 Revenants)     |",
            "            |                 +---------#---------+",
            "  +---------+---------+                 |",
            "  | B2 Secret Grotto  |       +---------+---------+",
            "  | [E] [S] [W] [N]   #=======# B4 Bell-Chime     |",
            "  | (Jade Warriors)   |       | Antechamber (!)   |",
            "  +---------#---------+       +---------#---------+",
            "            |                           |",
            "  +---------+---------------------------+---------+",
            "  | B3 Hall of Siphoned Lamps (Master Valve)      |",
            "  +-----------------------------------------------+",
            "  Legend: B2 = 4-Season Puzzle  B3 = Life Siphon  B5 = Revenants",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 11 — Song of Moonrise (Level 12)
    // =========================================================================
    {
      title: "Song of Moonrise",
      order: 11,
      levelRange: "12",
      location: "Atagua",
      description:
        "On the eve of a rare silver-crimson eclipse over Atagua's misty highlands, an ancient lunar ballad that once soothed the region's cursed lycanthropes has been shattered into three lost stanzas. Racing across the Echoing Gorge and Silver Observatory, the party must recover the melody and survive the Howling Amphitheater before the eclipse locks the packs in permanent frenzy.",
      sections: [
        {
          id: "jttrc-ch11-s1",
          kind: "read-aloud",
          title: "Scene: Silver Mist Over the Highland Ridge",
          text: "A bloated, copper-rimmed moon climbs above Atagua's cloud-forest peaks, turning the highland waterfalls into ribbons of tarnished silver. Across the deep gorge, dozens of overlapping howls rise in discordant chorus—drowning out the solitary, trembling flute note drifting from the ruined stone observatory on the crag.",
        },
        {
          id: "jttrc-ch11-s2",
          kind: "dm-notes",
          title: "Concord Jewel Arrival, Eclipse Stakes & Key NPCs",
          text: "Starting Level: 12. Concord Jewel Hook: Returning to Atagua via Concord Jewel, the party is met by terrified highland singers who report that the ancient Song of Moonrise—a ritual lullaby binding the region's lycanthropic curse—was sabotaged by a rival blood-moon cultist.\n\nThe Race Against the Eclipse: The eclipse peaks in six hours. Three carved silver tuning-plates bearing the missing stanzas were scattered across the ridge: one in the Echoing Gorge, one in the Silver Observatory, and the last carried by the Alpha of the Moonrise Pack.\n\nKey NPCs: Cantora Valeria (elder moon-singer who knows the base harmony and accompanies the party to the amphitheater rim), Pack-Exile Tomas (a lucid werewolf resisting the eclipse who offers shortcuts in exchange for sparing his kin), and the Moonrise Alpha (a towering cursed lycanthrope driven mad by the discordant eclipse).",
        },
        {
          id: "jttrc-ch11-s3",
          kind: "handout",
          title: "Handout: Cantora Valeria's Notation of Moonrise",
          text: "Sketched in silver ink on moon-bleached parchment:\n'Stanza I (The Gorge): Strikes low like river stone — calms the blood.\nStanza II (The Lens): Rings clear like frost on glass — clears the eye.\nStanza III (The Crown): Holds steady at the eclipse's zenith — binds the claw.\nSound all three silver plates inside the Amphitheater's resonance ring, and the beast remembers its human name.'",
        },
        {
          id: "jttrc-ch11-s4",
          kind: "dm-notes",
          title: "Echoing Gorge & Silver Observatory (L1–L3)",
          text: "- Area L1 (Cantora's Watch & Ridge Trail): Valeria hands the party silvered chimes and warns that sound carries unpredictably in the gorge. Pack-Exile Tomas approaches from the treeline (Insight DC 15 confirms he is sincere).\n- Area L2 (Echoing Gorge Bridge): Narrow suspension span where sonic wind-shears amplify loud spells (+1d8 thunder, but alert prowling packs). Stanza Plate I rests on a waterfall ledge below (Athletics or Acrobatics DC 16 to retrieve while fending off two ambushing Moonrise Lycanthropes).\n- Area L3 (Silver Observatory): Ruined dome housing a celestial mirror-array. Aligning three tarnished moon-lenses (Investigation or Arcana DC 16) reveals a concealed compartment holding Stanza Plate II and a lunar cultist's journal naming the saboteur waiting at the amphitheater.",
        },
        {
          id: "jttrc-ch11-s5",
          kind: "dm-notes",
          title: "Howling Amphitheater, Boss Tactics & Eclipse Climax (L4–L5)",
          text: "- Area L4 (Resonance Rim): Three empty stone plinths surround the sunken bowl of the Howling Amphitheater. Slotting each recovered Stanza Plate requires an action and triggers a harmonic pulse (restores clarity to nearby cursed beasts).\n- Area L5 (The Howling Amphitheater): Under the crimson-rimmed moon, the Moonrise Alpha and three Moonrise Lycanthropes circle a frantic blood-moon saboteur who wears Stanza Plate III around his neck.\n- Boss Tactics: The pack uses pack-tactics hit-and-run leaps across tiered seating while the Alpha unleashes a Moon-Frenzy Howl (Wis save DC 17 or frightened/incited to reckless attacks). Wrestling or blasting Plate III off the saboteur and completing the Song (Performance or Arcana DC 16) ends the frenzy immediately without slaughtering the transformed villagers.\n- Rewards: 2,500 gp in highland silver, a +2 silvered weapon or Instrument of the Bards (or Amulet of Health), and peace across Atagua's highlands.",
        },
        {
          id: "jttrc-ch11-map",
          kind: "dm-notes",
          title: "ASCII Map — Moonrise Ridge & Howling Amphitheater",
          text: [
            "       N        MOONRISE RIDGE (Atagua Highlands)         # = Gate",
            "       ^                                                  ~ = Falls",
            "  +-------------------+       +-------------------+       * = Plinth",
            "  | L3 Silver         |       | L5 Howling        |",
            "  | Observatory       #=======# Amphitheater  * * |",
            "  | (Plate II & Lens) |       | (Alpha & Pack)  * |",
            "  +---------#---------+       +---------#---------+",
            "            |                           | L4 Rim",
            "  +---------+---------+       +---------+---------+",
            "  | L2 Echoing Gorge  |~~~~~~~| L1 Cantora's      |",
            "  | (Bridge & Plate I)| Falls | Watch (Valeria)   |",
            "  +-------------------+       +-------------------+",
            "  Legend: L1 = Trailhead  L2 = Gorge Plate  L3 = Lens Puzzle",
            "          L4 = Plinths  L5 = Eclipse Showdown",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 12 — In the Mists of Manivarsha (Level 13)
    // =========================================================================
    {
      title: "In the Mists of Manivarsha",
      order: 12,
      levelRange: "13",
      location: "Manivarsha",
      description:
        "In the monsoon-drenched river kingdom of Manivarsha, an unnatural tidal surge and choking silver mist shatter the celebrated Shankha Trials boat race. Journeying upriver alongside rival racers to consult the River God's Sanctuary, the party uncovers a dark pact twisting the waters and confronts a mighty Manivarsha Naga in its mist-shrouded basin.",
      sections: [
        {
          id: "jttrc-ch12-s1",
          kind: "read-aloud",
          title: "Scene: Surge at the Shankha Pier",
          text: "Conch horns blare over the wide, saffron-bannered river as sleek painted longboats crowd the starting buoys beneath heavy monsoon clouds. Without warning, the current reverses—rearing into a glassy green wall of water wrapped in shimmering silver mist that smells of ozone, sunken lotus, and ancient wrath.",
        },
        {
          id: "jttrc-ch12-s2",
          kind: "dm-notes",
          title: "Concord Jewel Arrival, Shankha Trials & Key NPCs",
          text: "Starting Level: 13. Concord Jewel Hook: Arriving in Manivarsha's river capital during the Shankha Trials—a prestigious regatta honoring the river spirits—the party helps rescue capsized spectators when a freak tidal bore strikes the harbor.\n\nThe Mystery: A desperate competitor struck a forbidden bargain with an otherworldly mist-entity to sabotage rival boats and guarantee victory, accidentally unbalancing the sacred river's spirit guardians and summoning choking silver fog down from the highlands.\n\nKey NPCs: Adirohit (principled champion rower who volunteers his swift longboat for the upriver expedition), Dukha (dramatic, fiercely competitive rival whose eccentric flair makes him an early suspect—though Insight DC 16 reveals he is innocent and eager to help), and the Ascetic of the Lotus Shrine (river-god devotee who pinpoints the corrupted basin).",
        },
        {
          id: "jttrc-ch12-s3",
          kind: "handout",
          title: "Handout: Waterlogged Conch-Shell Charter",
          text: "Pulled from the wreckage of the sabotage buoy at the Race Pier:\n'To win the Shankha Crown, cast three blackened river-pearls into the confluence where the twin banyans meet. The Mist-Binder shall hold back the rivals' oars and veil the shoals—yet remember the river's toll: whatever steals the current must feed the depths.'",
        },
        {
          id: "jttrc-ch12-s4",
          kind: "dm-notes",
          title: "Capital Pier, Upriver Voyage & River God's Sanctuary (V1–V3)",
          text: "- Area V1 (Shankha Race Pier): Rescuing stranded boaters (Athletics or Survival DC 15) earns Adirohit's trust and uncovers the sabotaged buoy bearing blackened river-pearls (Arcana DC 16 traces their magic upriver).\n- Area V2 (The Mist-Choked River): Two-day boat voyage acting as a gauntlet of aquatic encounters. Shifting silver fog imposes heavy obscurement beyond 20 ft.; navigating submerged rapids requires Water Vehicles or Survival DC 16 while mist-wraiths and river-fiends board the longboat.\n- Area V3 (Sanctuary of the River God): Tiered stone ghats rising from a calm lotus eddy. The Ascetic tests the party's intentions (Religion or Persuasion DC 16) before granting a Blessing of Clear Sight (see through magical mist out to 60 ft. for 24 hours) and directing them to the Sunken Mist Grotto.",
        },
        {
          id: "jttrc-ch12-s5",
          kind: "dm-notes",
          title: "Sunken Mist Grotto, Boss Tactics & Resolution (V4–V5)",
          text: "- Area V4 (Confluence of Twin Banyans): Flooded archway where the panicked pact-maker tries to flee in a skiff, realizing the bargain has spiraled out of control. Capturing them yields the third blackened pearl needed to reverse the ward.\n- Area V5 (The Mist Grotto): Vast cavern swirling with silver vapor and rushing eddies, dominated by a wrathful Manivarsha Naga (empowered by the pact's aberrant mist) and two corrupted water elementals.\n- Boss Tactics: The Naga weaves high-level spells (chain lightning, wall of water, hold monster) from submerged ledges while lair eddies pull PCs off footing (Str save DC 17 or swept 20 ft.). Crushing the three blackened pearls on the grotto's lotus altar (or defeating the Naga) breaks the pact and clears the monsoon skies.\n- Rewards: 3,000 gp in river-pearls, a Cloak of the Manta Ray or Staff of Frost, and honorary Shankha Champion laurels.",
        },
        {
          id: "jttrc-ch12-map",
          kind: "dm-notes",
          title: "ASCII Map — Manivarsha River Basin & Mist Grotto",
          text: [
            "       N        MANIVARSHA RIVER EXPEDITION               # = Arch",
            "       ^                                                  ~ = River",
            "  +-------------------+       +-------------------+       * = Altar",
            "  | V5 Mist Grotto *  #~~~~~~~# V4 Twin Banyans   |",
            "  | (Manivarsha Naga  |       | (Pact-Maker Skiff)|",
            "  |  & Lotus Altar)   |       +---------~---------+",
            "  +-------------------+                 ~ V2 Mist-Choked",
            "                                        ~ River Rapids",
            "  +-------------------+       +---------~---------+",
            "  | V3 River God's    #~~~~~~~# V1 Shankha Pier   |",
            "  | Sanctuary (Ghats) |       | (Adirohit & Dukha)|",
            "  +-------------------+       +-------------------+",
            "  Legend: V1 = Race Chaos  V2 = River Gauntlet  V3 = Blessing",
            "          V4 = Confluence  V5 = Naga Boss & Pearl Altar",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 13 — Orchids of the Invisible Mountain (Level 14)
    // =========================================================================
    {
      title: "Orchids of the Invisible Mountain",
      order: 13,
      levelRange: "14",
      location: "Djaynai",
      description:
        "In the grand high-tier finale bridging Djaynai and Atagua's sun-baked plains, reality frays around a towering, cloud-hidden tepui where the Feywild bleeds into the Far Realm. Tracing sinkholes, whistling mounds, and an ancient highland monastery, the heroes ascend into a zero-gravity cosmic rift to confront a Storm Herald and an aberrant orchid entity before the planar tear devours the world.",
      sections: [
        {
          id: "jttrc-ch13-s1",
          kind: "read-aloud",
          title: "Scene: Where the Horizon Bends",
          text: "Across the golden savanna, the air shimmers like heat over glass—yet instead of distant peaks, a ghostly silhouette of a flat-topped mountain flickers in and out of sight between thunderheads. Pale, translucent orchids bloom overnight along the edges of a fresh sinkhole, their petals humming a low, impossible chord that makes your compass needles spin.",
        },
        {
          id: "jttrc-ch13-s2",
          kind: "dm-notes",
          title: "Concord Jewel Arrival, Planar Crisis & Key NPCs",
          text: "Starting Level: 14. Concord Jewel Hook: Planar tremors shake the Radiant Citadel itself. Tracing the distortion through the Djaynai–Atagua Concord Jewel deposits the party at Port Panela, where sinkholes swallow sugar mills and ghostly flora sprout overnight.\n\nThe Cosmic Threat: The legendary Ghost Orchid Tepui—a hidden table-mountain straddling the Material Plane and the Feywild—has been punctured by a Far Realm incursion. Aberrant energies are twisting the mountain's guardian spirit into a ravenous cosmic horror.\n\nKey NPCs: Yarana (scholar-guide who tracked the sinkholes and knows the savanna trails), the Sugar Man (sorrowful miller near the first sinkhole whose vanished son wandered toward the whistling mounds), and the Dawn Mother (a luminous celestial-fey guide atop the Silver Tapir Monastery who reveals how to seal the rift using living ghost orchids).",
        },
        {
          id: "jttrc-ch13-s3",
          kind: "handout",
          title: "Handout: Yarana's Field Sketch of the Tepui",
          text: "Annotated in urgent red charcoal on a folded savanna map:\n'1. Port Panela Sinkhole — Fey pollen leaking upward; gravity weakens inside.\n2. The Grassroads & Whistling Mounds — Do not answer the mimic-whistles at twilight.\n3. Silver Tapir Monastery — Seek the Dawn Mother's lantern to cross the cloud-veil.\n4. The Invisible Summit — Where stars bloom inside orchid petals, cut the Far Realm root before the two skies swap places.'",
        },
        {
          id: "jttrc-ch13-s4",
          kind: "dm-notes",
          title: "Sinkhole, Whistling Mounds & Silver Tapir Monastery (O1–O3)",
          text: "- Area O1 (Port Panela & Sugar Mill Sinkhole): Descending the collapsed mill shaft (Athletics DC 15) reveals luminous crystal roots and the Sugar Man's missing son trapped in a crystalline stasis bubble (Arcana DC 16 to free safely; earns the miller's gratitude and a cache of restorative honey-elixirs).\n- Area O2 (Grassroads & Whistling Mounds): Tall termite spires echo with eerie mimic-voices. Whistlers (aberrant stalkers using psychic lure, Wis save DC 17) ambush travelers who stray from Yarana's chalk-marked trail.\n- Area O3 (Silver Tapir Monastery): Perched on the sheer cliff-face where the Material Plane dissolves into Feywild crystal caves. The Dawn Mother gifts the party three Living Ghost Orchids—planar anchors needed to close the Far Realm tear—and warns that gravity fails beyond the summit gate.",
        },
        {
          id: "jttrc-ch13-s5",
          kind: "dm-notes",
          title: "The Far Realm Rift, Final Boss Tactics & Campaign Climax (O4–O5)",
          text: "- Area O4 (Crystal Ascent & Cloud-Veil): Floating rock islets drifting in violet mist. Crossing requires flight, teleportation, or leap checks (Acrobatics DC 16) while dodging psychic lightning arcs (Dex save DC 17, 4d10 psychic).\n- Area O5 (Pocket of the Invisible Mountain): Surreal zero-gravity void ringed by gigantic crystalline petals. Here the Djaynai Storm Herald and the colossal Invisible Mountain Orchid (aberrant cosmic horror) widen the rift.\n- Boss Tactics: The Storm Herald commands howling thunder-zones that shove PCs across the void while the Invisible Mountain Orchid fires psychic eye-beams, teleports between petals, and summons star-spawn tendrils. Planting the three Living Ghost Orchids at the rift's focal nodes (Action + Arcana or Nature DC 17) strips the Orchid's legendary resistances and collapses the Far Realm tear upon its defeat.\n- Finale & Rewards: Reality snaps back into harmony; the Radiant Citadel's Concord Jewels flare with renewed brilliance. Rewards: 5,000 gp planar bounty, a legendary-tier boon or Vestige-grade magic item, and lasting renown as Champions of the Radiant Citadel.",
        },
        {
          id: "jttrc-ch13-map",
          kind: "dm-notes",
          title: "ASCII Map — Ghost Orchid Tepui & Far Realm Rift",
          text: [
            "       N        GHOST ORCHID TEPUI (Djaynai/Atagua)       # = Gate",
            "       ^                                                  = = Climb",
            "  +-------------------+       +-------------------+       * = Rift",
            "  | O5 Far Realm Rift |       | O4 Crystal Islets |",
            "  | * (Storm Herald & #=======# (Zero-G Ascent &  |",
            "  |  Mountain Orchid) |       |  Psychic Storms)  |",
            "  +-------------------+       +---------=---------+",
            "                                        |",
            "  +-------------------+       +---------+---------+",
            "  | O1 Port Panela    |       | O3 Silver Tapir   |",
            "  | & Mill Sinkhole   |       | Monastery         |",
            "  +---------+---------+       | (Dawn Mother)     |",
            "            |                 +---------#---------+",
            "  +---------+---------------------------+---------+",
            "  | O2 Grassroads & Whistling Mounds (Yarana)     |",
            "  +-----------------------------------------------+",
            "  Legend: O1 = Sinkhole  O2 = Whistlers  O3 = Orchids  O5 = Boss",
          ].join("\n"),
        },
      ],
    },
  ];
}
