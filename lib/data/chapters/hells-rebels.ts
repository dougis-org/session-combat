import type { TemplateChapter } from "../../types";

/**
 * Full 6-chapter DM guide structure for Hell's Rebels (HR).
 * Preserves exact canonical order (1-6), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function hrChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — In Hell's Bright Shadow (Levels 1-3)
    // =========================================================================
    {
      title: "In Hell's Bright Shadow",
      order: 1,
      levelRange: "1-3",
      location: "Kintargo",
      description:
        "When Chelish inquisitor Paracount Barzillai Thrune seizes the Silver City of Kintargo and imposes tyrannical martial law, a protest in Aria Park erupts into a bloody crackdown. Banding together with noble survivor Rexus Victocora and underground contact Laria Longroad, the heroes revive the legendary Silver Ravens, carve out a hidden headquarters beneath Long Roads Coffeehouse, raid Thrune loyalist outposts, and uncover the fate of the Sacred Order of Archivists.",
      sections: [
        {
          id: "hr-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Aria Park Under Martial Law",
          text: "Silver pennants hang limp beneath a leaden coastal sky as hundreds of Kintargans pack the flagstones of Aria Park, their voices rising in an angry chorus toward the marble steps of the Opera House. Fresh parchment edicts nailed to every lamppost curl in the damp sea breeze. Suddenly, the Opera House doors slam open and black-armored dottari march down the steps in lockstep, halberds lowered, while crimson-clad toughs slip into the crowd with clubs drawn and infernal hounds strain at iron chains.",
        },
        {
          id: "hr-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Rebellion System & Key NPCs",
          text: "Starting Level: 1. Hell's Rebels is an urban rebellion campaign—ground the party in Kintargo's neighborhoods (Greens, Old Kintargo, Redroof, Temple Hill, Devil's Nursery) and let them feel the weight of Barzillai's tyranny.\n\nRebellion Mechanics (5e Adaptation): Track three simple rebel scores—Supporters (recruited citizens/teams), Secrecy (how well hidden the cell remains), and Notoriety (House Thrune's awareness). Between adventures, grant one downtime action per week (Recruit, Gather Intel, Sabotage, Lay Low) resolved with DC 12–15 group checks.\n\nKey Allies:\n- Rexus Victocora: Soft-spoken noble scholar who survived the Night of Ashes when his family manor burned. Carries encoded Silver Ravens archives and needs protectors.\n- Laria Longroad: Halfling/half-elf proprietor of Long Roads Coffeehouse in Jarvis End; former Bellflower Network agent who offers the Wasp's Nest basement as the party's first safehouse.\n- Setrona Sabinus: Owner of the Tooth and Nail tavern and cousin to Order of the Torrent Lictor Octavio Sabinus; valuable source of street rumors.\n- Strea Vestori: Outspoken tiefling leader of the Cloven Hoof Society in the Devil's Nursery; guards marginalized citizens.\n\nMilestones: Level 2 after surviving Aria Park and securing the Wasp's Nest; Level 3 after clearing Fair Fortune Livery and the Many-Steps Monastery.",
        },
        {
          id: "hr-ch1-s3",
          kind: "handout",
          title: "Handout: Barzillai Thrune's Opening Proclamations",
          text: "Posted across Kintargo's plazas under the wax seal of Paracount Barzillai Thrune, Lord-Mayor:\n1. Curfew of the Silver City: All citizens must remain indoors from dusk until dawn; violators face summary arrest and asset forfeiture.\n2. Ban on Unlicensed Assemblies: Public gatherings of three or more persons without a signed dottari writ are declared seditious riots.\n3. Tax on Foreign & Unsanctioned Arts: All music, theater, and printed broadsheets must pass the Lord-Mayor's censor.\n4. Confiscation of Contraband Silver & Weapons: Unregistered blades and arcane implements must be surrendered to Castle Kintargo.\n5. Prohibition of Mint & Spice Hoarding: Bizarrely specific levies on mint, perfume, and fine tea—designed to needle Kintargo's proud merchants.\n6. Dissolution of Independent Watch Orders: Civic militias and the Order of the Torrent are suspended pending loyalty review.\n7. Bounty on Treasonous Birds: Any display of raven imagery or the defunct 'Silver Ravens' crest carries a charge of high treason.",
        },
        {
          id: "hr-ch1-s4",
          kind: "dm-notes",
          title: "Aria Park Riot & Meeting the Founders",
          text: "Opening Set-Piece: Run the Aria Park protest as a three-beat escalating encounter rather than a static brawl.\n- Beat 1 (The Crowd Swells): Give PCs a round to spot agitators (Perception DC 12 notices Chelish Citizens' Group thugs planting firebombs and dottari flanking the exits) or rally nervous bystanders (Persuasion DC 13).\n- Beat 2 (The Crackdown): Barzillai Thrune briefly appears on the Opera House balcony to sneer before retreating inside. Dottari guards (use Guard stats), a veteran protest enforcer, and trained attack hounds surge into the plaza. Encourage heroic rescues—saving a trapped halfling merchant or shielding fleeing youths wins early Supporters.\n- Beat 3 (The Escape): A hooded courier slips a silver-stamped token into a PC's hand, directing them to Long Roads Coffeehouse after dark. Following the lead introduces Rexus Victocora and Laria Longroad, who reveal the secret trapdoor to the Wasp's Nest.",
        },
        {
          id: "hr-ch1-s5",
          kind: "dm-notes",
          title: "The Wasp's Nest — First Silver Ravens Hideout",
          text: "Located beneath Long Roads Coffeehouse, the Wasp's Nest is a cramped network of brick smuggling cellars once used to shelter runaway halflings.\n- Area W1 (Hidden Entry & Pantry Trap): Accessed through a false floor in Laria's cellar (Investigation DC 14 to spot from outside). A rusted bell-wire alarm still hangs inside (Perception DC 12 to notice).\n- Area W2 (Old Dormitory & Cistern): Damp bunks and a brackish cistern infested with giant rats and a territorial impaler shrike that nested through a collapsed sewer grate.\n- Area W3 (Smuggler's Vault): Locked iron door (Thieves' Tools DC 14) concealing emergency rations, silvered daggers, disguises, and a bricked-up tunnel leading to the Kintargo sewers.\n- Area W4 (War Room): Once cleared, this stone cellar becomes the Silver Ravens' first command table. Rexus uses this room to begin decoding his mother's Victocora papers.",
        },
        {
          id: "hr-ch1-s6",
          kind: "dm-notes",
          title: "Fair Fortune Livery & Street Investigations",
          text: "While Rexus decodes the Silver Ravens cache, the party investigates two early flashpoints in Redroof and the Devil's Nursery.\n- Devil's Nursery Patrols: Impaler shrikes and Chelish Citizens' Group thugs terrorize tiefling tenements. Intervening earns Strea Vestori's gratitude and lowers Notoriety in the slums.\n- Fair Fortune Livery (Redroof): A dilapidated carriage house taken over by Thrune-backed toughs and gremlin-like vermin.\n  * Courtyard & Stables: Patrolled by 4 thugs and guard dogs; a creaking hayloft offers elevated sniper cover (Stealth DC 13 to climb unseen).\n  * Manager's Office: Contains a locked strongbox (Thieves' Tools DC 15) with payroll ledgers linking Thrune's thugs to raids on noble estates during the Night of Ashes.\n  * Cellar Shrine: Houses a cruel taskmaster and a scrivenite or gambling devil scout (CR 3–4) spying for Barzillai's inner circle. Defeating them yields a key clue pointing to Hocum's Fantasmagorium.",
        },
        {
          id: "hr-ch1-s7",
          kind: "handout",
          title: "Handout: The Silver Ravens Cipher & Victocora Note",
          text: "Decoded by Rexus Victocora from a fire-singed ledger rescued on the Night of Ashes:\n- 'The Ravens never truly died; their feathers wait beneath the Old City where silver dice once rolled.'\n- 'If House Thrune strikes the noble houses, gather the Archivists at the museum of oddities in Redroof—the step beyond the curtain leads down.'\n- 'Watch the inquisitor's red-armored lieutenant, Nox. She carries an infernal glaive and answers only to Barzillai.'\n- Passphrase for old allies: 'When the silver bell tolls twice, the raven flies at dusk.'",
        },
        {
          id: "hr-ch1-s8",
          kind: "dm-notes",
          title: "Hocum's Fantasmagorium & Many-Steps Monastery",
          text: "Rexus discovers his parents belonged to the Sacred Order of Archivists, whose hidden sanctuary lies beneath the abandoned curiosity museum Hocum's Fantasmagorium in Redroof.\n- Museum Gallery (Areas M1–M4): Dusty waxworks, distorted mirrors, and eccentric mechanical exhibits. A pressure-plate alarm in the Hall of Curios (Perception DC 14, Thieves' Tools DC 14) activates an animated guardian construct (animated armor or book golem equivalent) unless bypassed with the Archivist chime.\n- The Hidden Curtain (Area M5): Behind a painted backdrop of Kintargo Harbor, a secret stone stair (Investigation DC 15) spirals down into the Many-Steps Monastery.\n- Monastery Vaults (Areas M6–M9): Ransacked by Barzillai's agents. Expect cult fanatics, hellknight scouts, and traps left behind to finish off stragglers (poison dart lock on the scriptorium door, DC 15).\n- Boss Encounter — Nox's Vanguard: In the central archive hall, Barzillai's ruthless lieutenant Nox (or her elite captain if saving Nox for a recurring rivalry) oversees the burning of historical treaties alongside a minor devil ally. Rescuing surviving notes reveals the location of the historic Silver Ravens base: the Lucky Bones. Advance to level 3.",
        },
        {
          id: "hr-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Aria Park & The Wasp's Nest",
          text: [
            "        N       ARIA PARK (Surface) & WASP'S NEST (Cellar)    # = Door",
            "        ^                                                     = = Stairs",
            "  +------------------------------------+                      ! = Trap",
            "  |        KINTARGO OPERA HOUSE        |  (Barzillai Balcony) ~ = Cistern",
            "  +---------------###------------------+                      * = Secret",
            "        |     Marble Steps      |",
            "  +-----+-----------------------+------+     WASP'S NEST (Beneath Coffee)",
            "  | Lamp|   ARIA PARK PLAZA     |Crowd |     +----------+----------+",
            "  |Post |   (Protest & Riot)    |Brawl |     | W1 Entry # W2 Bunks |",
            "  |     |   [Dottari Cordons]   |      |     |   = !    |  ~~~~    |",
            "  +--+--+----------+------------+---+--+     +----#-----+----#-----+",
            "     |  Alley Exit | Main Street    |        | W3 Vault * W4 War   |",
            "     v (To Coffee) v                v        | (Locked) |  Room    |",
            "                                             +----------+----------+",
            "  Legend: W1=Pantry Trapdoor  W2=Cistern/Shrike  W3=Smuggler Vault",
            "          W4=Rebel Command Table  ###=Opera House Grand Doors",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Turn of the Torrent (Levels 3-6)
    // =========================================================================
    {
      title: "Turn of the Torrent",
      order: 2,
      levelRange: "3-6",
      location: "Kintargo",
      description:
        "Outgrowing the cramped Wasp's Nest, the Silver Ravens expand across Old Kintargo. The party stages a covert rescue at the Sallix Salt Works, braves undead and flooded aquatic vaults to reclaim the burned-out Lucky Bones gambling hall as their permanent headquarters, confronts the unhinged Red Jills street gang, and tracks down the outlawed Order of the Torrent Hellknights to recruit Lictor Octavio Sabinus.",
      sections: [
        {
          id: "hr-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Storm Over Old Kintargo",
          text: "Sheets of cold rain lash the slate roofs of Old Kintargo as thunder rolls across the Yolubilis River. Beneath a broken wrought-iron sign depicting a pair of cracked ivory dice, the charred timber shell of the Lucky Bones groans in the gale. Through the shattered cellar grates, the rhythmic thump of rusted water pumps echoes faintly—punctuated by the wet scrape of claws against flooded stone.",
        },
        {
          id: "hr-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Rebellion Growth & Faction Allies",
          text: "Level Range: 3–6. Chapter 2 shifts from survival to institution-building. The Silver Ravens need a fortified base, trained fighters, and legitimate civic allies.\n\nKey Factions & NPCs:\n- Order of the Torrent: An honorable Hellknight order dedicated to rescuing missing persons. Barzillai outlawed them and imprisoned their armigers. Recruiting Lictor Octavio Sabinus provides elite martial backing and legitimacy.\n- Secret Cult of Milani: Underground worshippers of the Everbloom (goddess of hope and uprising) operating beneath a rose-marked shrine; a Milani priest (Mage stats) and acolytes offer healing and safehouse networks once the party proves they protect innocents.\n- The Red Jills: An all-female street gang in Redroof turning increasingly brutal under martial law. The party can break their corrupted leadership or broker a truce (Persuasion/Intimidation DC 15) to reduce street violence.\n\nMilestones: Level 4 after liberating Sallix Salt Works; Level 5 after clearing and claiming the Lucky Bones; Level 6 after rescuing Octavio Sabinus and defeating Barzillai's diabolic enforcers.",
        },
        {
          id: "hr-ch2-s3",
          kind: "handout",
          title: "Handout: Order of the Torrent Outlawry Writ",
          text: "Official Decree of the Lord-Mayor's Office (intercepted from a dottari courier):\n- 'By order of Paracount Barzillai Thrune, the Order of the Torrent is hereby stripped of charter and armory. Citadel Vaull is closed.'\n- 'Captured armigers are remanded to labor detail at Sallix Salt Works pending transfer to Egorian.'\n- 'Lictor Octavio Sabinus remains at large—last sighted near the marsh fringes outside Bleakbridge. A bounty of 2,000 gold pieces is offered for his armored head; double if delivered alive for public trial.'",
        },
        {
          id: "hr-ch2-s4",
          kind: "dm-notes",
          title: "Sallix Salt Works — Prisoners of Salt",
          text: "Located in Old Kintargo (Location O3), the Sallix Salt Works has been commandeered as an illegal detention and forced-labor camp for dissidents and captured Torrent armigers.\n- Approach & Intel: Laria's contacts note that the corrupt foreman runs illicit black-market salt carts after midnight. PCs can bluff past the gate as smugglers (Deception DC 14) or slip in via the river loading dock (Stealth DC 13).\n- Area S1 (Brine Vats & Packing Floor): Slippery salt-crusted walkways (Dex save DC 12 when dashing or fall prone into stinging brine, 1d4 acid/salt sting). Patrolled by 6 dottari guards and overseer thugs.\n- Area S2 (Foreman's Loft): Overlooks the floor; holds cell keys, prisoner manifests, and a small stash of silver bullion.\n- Area S3 (Slave Barracks): Houses 10 exhausted prisoners, including two Order of the Torrent armigers who reveal where Lictor Sabinus went into hiding. Keep the alarm from reaching the street bells (Perception DC 13 spots the bell rope) to avoid city-wide reinforcements.",
        },
        {
          id: "hr-ch2-s5",
          kind: "dm-notes",
          title: "The Lucky Bones — Upper Ruins & Opium Den (Level 1)",
          text: "This burned-out casino in Old Kintargo (Location O7) was the historic lair of the original Silver Ravens. Claiming it unlocks major rebellion capacity.\n- Area L1 (Charred Gaming Floor): Collapsed rafters and ash piles conceal a trapdoor beneath the central roulette pedestal (Investigation DC 14).\n- Area L2 (Old Opium Den & Guardroom): Haunted by lingering wights (former guild enforcers who died in the fire) and a lurking otyugh in the refuse chute. Dim light and choking soot impose disadvantage on Perception checks relying on sight.\n- Area L3 (Trapped Vault Corridor): Scything-blade wall trap triggered by stepping on unmarked tiles (Perception DC 15 to spot seams; Thieves' Tools DC 15 to jam; Dex save DC 14 for 3d6 slashing).\n- Area L4 (Pump Machinery Room): Houses antique dwarven-made bilge pumps. Repairing the jammed gears (Sleight of Hand or Arcana/Tools DC 15) lowers the water level in Level 2 by half, making the flooded vaults far easier to explore.",
        },
        {
          id: "hr-ch2-s6",
          kind: "dm-notes",
          title: "The Lucky Bones — Flooded Vaults & Silver Ravens HQ (Level 2)",
          text: "Even after pumping, the lower cellars remain waist-deep in cold brackish river water (difficult terrain; deep channels require swimming).\n- Area L5 (Submerged Cistern): Patrolled by skum infiltrators (use Merrow/Sahuagin stats) working for a subterranean aquatic conspiracy watching Kintargo's sewers.\n- Area L6 (Original Ravens Shrine & Armory): Dry raised dais behind a watertight bronze bulkhead (Strength DC 15 or lever puzzle). Contains vintage Silver Ravens cloaks, a silvered longsword +1, and an ironbound map of Kintargo's secret sewer junctions.\n- Area L7 (Sewer Sluice & Escape Lock): Connects directly to the Yolubilis River and Old Kintargo drains, letting rebels enter and exit unseen.\n- Securing the Base: Once cleared, moving HQ from the Wasp's Nest to the Lucky Bones grants a permanent bonus to Secrecy and allows housing up to 6 rebel teams safely.",
        },
        {
          id: "hr-ch2-s7",
          kind: "dm-notes",
          title: "The Red Jills, Milani Shrine & Recruiting Octavio Sabinus",
          text: "With a proper base secured, the party tackles Kintargo's mid-chapter power plays:\n- Pacifying the Red Jills: Corner the gang's fierce leader in their Redroof brewery hideout. Defeating her in a duel or exposing the Thrune agent manipulating her gang flips the Red Jills into uneasy street informants.\n- The Secret Milani Shrine: Beneath a florist's cellar, a cell of Milani cultists and their priest-mage are cornered by a Hellknight purge squad. Rescuing them earns free restoration magic and popular street sermons.\n- Rescuing Lictor Octavio Sabinus: Tracked to a half-sunken watchtower beyond Bleakbridge where he is pinned down by Thrune loyalists, rogue Hellknights, and a terrifying infernal liaison (scale as a horned devil / weakened pit fiend emissary appropriate for level 5–6). Tactical note: use the crumbling tower walls for cover and focus down the devil's summoner/commanders first. Octavio pledges the Order of the Torrent to the Silver Ravens. Advance to level 6.",
        },
        {
          id: "hr-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — The Lucky Bones (Upper & Flooded Levels)",
          text: [
            "        N         THE LUCKY BONES (Old Kintargo HQ)          # = Door",
            "        ^                                                    = = Stairs",
            "  +--------------------+        +--------------------+       ! = Trap",
            "  | L1 Charred Casino  |        | L5 Submerged       |       ~ = Flooded",
            "  | (Trapdoor under    |        |    Cistern  ~~~~~  |",
            "  |  Roulette Table) = |        |  (Skum Patrols)    |",
            "  +---------#----------+        +---------#----------+  (Level 2 Below)",
            "            |                             |",
            "  +---------+----------+        +---------+----------+",
            "  | L2 Opium Den       |        | L6 Original Ravens |",
            "  | (Wights / Otyugh)  #==!===# | Shrine & Armory    |",
            "  +---------+----------+  L3    +---------+----------+",
            "            |          Trapped            |",
            "  +---------+----------+ Hall   +---------+----------+",
            "  | L4 Bilge Pumps     |        | L7 Sewer Sluice ~~~|--> River Exit",
            "  +--------------------+        +--------------------+",
            "  Legend: L1-L4=Upper Cellar  L5-L7=Flooded Vaults  !=Scything Blades",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Dance of the Damned (Levels 6-9)
    // =========================================================================
    {
      title: "Dance of the Damned",
      order: 3,
      levelRange: "6-9",
      location: "Kintargo",
      description:
        "Before the Silver Ravens can openly liberate Kintargo, they must cut off Cheliax's naval and overland reinforcement routes. The heroes forge a sea pact with the aquatic elves of Acisazi, navigate the masked vice courts of the Free City of Vyre, and storm Menador Keep to seal the mountain pass—only to race home when Barzillai Thrune springs a deadly social trap at the Kintargo Opera House: the Ruby Masquerade.",
      sections: [
        {
          id: "hr-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Masks of Scarlet and Gold",
          text: "Crystal chandeliers blaze above the grand foyer of the Kintargo Opera House, reflecting off silk dominoes, gilded horns, and crimson velvet gowns. Violins swell into a feverish waltz as nobles raise silver flutes of Chelish wine, unaware that the velvet curtains hide armed dottari—and that beneath the floorboards, iron grates groan as fiendish assassins await the final chime of midnight.",
        },
        {
          id: "hr-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Strategic Isolation & Key NPCs",
          text: "Level Range: 6–9. This chapter blends regional diplomacy, a fortress assault, and a high-tension urban heist/masquerade.\n\nStrategic Goal: Isolate Barzillai Thrune completely so Egorian cannot send reinforcements when the rebellion goes loud:\n1. Seal the Sea: Ally with the Acisazi aquatic elves off the Ravounel coast.\n2. Secure the Underworld & Neutral Ports: Win the Vyre Accord in the City of Masks.\n3. Seal the Land: Capture or neutralize Menador Keep guarding the Menador Gap.\n\nKey NPCs:\n- Tayacet Tiora: Sharp-eyed private investigator initially hired by Barzillai to hunt the Silver Ravens. Horrified by his planned massacre at the Ruby Masquerade, she defects and warns the party.\n- The Queen of Delights: Enigmatic masked ruler of Vyre's pleasure courts (tied to Mahathallah); values audacity, secrets, and mutual profit.\n- Shensen (Foreshadowing): Kintargo's beloved diva and Sarenrae devotee vanishes after speaking out; clues at the Opera House confirm Barzillai holds her.\n\nMilestones: Level 7 after securing Acisazi & Vyre; Level 8 after capturing Menador Keep; Level 9 after surviving and exposing the Ruby Masquerade.",
        },
        {
          id: "hr-ch3-s3",
          kind: "handout",
          title: "Handout: Ruby Masquerade Invite & Tayacet's Warning",
          text: "Embossed Crimson Card (stolen from Sarini Estate):\n- 'Paracount Barzillai Thrune cordially invites House Sarini to the Ruby Masquerade at the Kintargo Opera House—an evening of reconciliation, music, and the Dance of the Damned. Masks required; weapons surrendered at the foyer.'\n\nSlip of paper tucked beneath the Lucky Bones door by Tayacet Tiora:\n- 'It is a slaughterhouse. Barzillai has disguised devils and assassins in the understage to butcher the moderate nobles at midnight and blame the Silver Ravens. Split your strike: keep eyes on the ballroom, and break the trap beneath the stage before the twelfth bell.'",
        },
        {
          id: "hr-ch3-s4",
          kind: "dm-notes",
          title: "Acisazi Aquatic Elves — Locking the Sea Route",
          text: "Following up on rescued scouts, the party sails to Sheltered Cove and dives to the sunken elven enclave of Acisazi near the Drowned Eye.\n- Prep Note: Ensure the party has Water Breathing, swim aids, or magic items (seed a Wand of Water Breathing or Potions of Aquatic Adaptation via Laria before departure).\n- The Drowned Eye Encounter: Before the Acisazi elders grant an audience, the heroes must clear a predatory deep-sea guardian (juvenile kraken or aboleth-tainted sea monster flanked by merrow raiders) threatening the coral reefs.\n- Diplomatic Negotiation: Acisazi leaders distrust surface Chelish politics. Persuasion or History (DC 15) backed by proof of Cheliax's naval exploitation convinces them to pledge their wave-riders to harass any Chelish armada approaching Kintargo.",
        },
        {
          id: "hr-ch3-s5",
          kind: "dm-notes",
          title: "The Free City of Vyre — Securing the Vyre Accord",
          text: "A short voyage across the bay brings the party to Vyre, the decadent 'City of Masks' where Chelish nobles indulge every vice.\n- Navigating the Vice Courts: Wearing masks is mandatory in public halls. Run 2–3 brisk social vignettes—high-stakes gambling against a sharp-tongued broker (Deception/Insight DC 15), thwarting a Thrune envoy's poison plot (Medicine/Perception DC 15), and earning a private audience with the Queen of Delights.\n- The Queen's Price: The Queen of Delights agrees to sign the Vyre Accord (denying Thrune naval resupply and smuggling weapons to Kintargo) if the party either eliminates a rival Thrune spy cell in Vyre or delivers a humiliating blackmail ledger on a Chelish admiral.\n- Reward: Securing the Vyre Accord boosts rebellion treasury and gives the party rare magic items and disguises for the Opera House.",
        },
        {
          id: "hr-ch3-s6",
          kind: "dm-notes",
          title: "Menador Keep — Breaking the Mountain Pass",
          text: "Perched astride the narrow Menador Gap, Menador Keep is the sole overland artery between mainland Cheliax and Ravounel.\n- Area K1 (Gatehouse & Murder Holes): Heavy iron portcullis guarded by 6 Hellknight/veteran defenders and crossbow slits (half cover). Scaling the sheer cliffside to the rear postern requires Athletics DC 16.\n- Area K2 (Inner Bailey & Barracks): Houses the garrison and war hounds. Setting fire to the stables or blocking the barracks doors prevents the whole fort from converging at once.\n- Area K3 (Signal Brazier Tower): Critical tactical objective—if a guard lights the beacon, Chelish scouts learn the pass has fallen immediately. Ambushing the tower watch first (Stealth DC 15) buys weeks of secrecy.\n- Area K4 (Commander's Keep): The zealous Hellknight commander and his bound devil lieutenant fight to the death. Capturing the keep and collapsing or garrisoning the bridge cuts Barzillai off completely.",
        },
        {
          id: "hr-ch3-s7",
          kind: "dm-notes",
          title: "The Ruby Masquerade — Kintargo Opera House",
          text: "Returning to Kintargo, the party steals invitations from the loyalist Sarini Estate (Stealth/Thieves' Tools DC 15) and infiltrates the Opera House.\n- Upstairs — The Grand Ballroom (Areas O1–O3): Social tension runs sky-high. PCs mingle with disguised nobles, participate in the theatrical 'Dance of the Damned' (Performance/Acrobatics DC 15 to dazzle the court and distract Barzillai), and warn sympathetic aristocrats (Persuasion DC 16) without tipping off Thrune's spies.\n- Downstairs — The Understage & Trap Mechanism (Areas O4–O6): Accessed via backstage dressing rooms (Perception DC 15 spots the hidden service stair). Four elite assassins and Barzillai's cunning rakshasa advisor (master of illusions and spell immunity) prepare to drop iron portcullises over the ballroom doors and flood the hall with poison gas.\n- Climax: Disrupting the understage winch (Strength DC 16 or Thieves' Tools DC 16) and defeating the rakshasa forces Barzillai to flee to the Temple of Asmodeus, shattering his public credibility. Advance to level 9.",
        },
        {
          id: "hr-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Menador Keep & Kintargo Opera House",
          text: [
            "        N      MENADOR KEEP (Pass)        KINTARGO OPERA HOUSE  # = Door",
            "        ^                                                       = = Stairs",
            "   ^^^ Cliff ^^^  +-----------+          +-------------------+  ! = Trap",
            "  +------+------+ | K3 Signal |          | O1 Grand Ballroom |  ^ = Cliff",
            "  | K4 Command  # |  Tower    |          | (Dance of Damned) |",
            "  |  Keep       | +-----#-----+          +----###-----=------+ (Stage)",
            "  +------#------+       |                | O2 Foyer | O3 Back|",
            "         |        +-----+-----+          | (Guards) # Stage  |",
            "  +------+--------+ K2 Bailey |          +----------+---=----+",
            "  | K1 Gatehouse  # & Barracks|                         |",
            "  | (Portcullis!) +-----------+          +--------------+----+",
            "  +------###------+                      | O4 Understage !   |",
            "         ||  Menador Gap Road            | (Winches & Gas)   |",
            "         vv                              +--------#----------+",
            "                                         | O5-O6 Assassins & |",
            "  Legend: K1-K4=Mountain Fort            |  Rakshasa Ambush  |",
            "          O1-O3=Surface Opera  O4-O6=Sub +-------------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — A Song of Silver (Levels 9-12)
    // =========================================================================
    {
      title: "A Song of Silver",
      order: 4,
      levelRange: "9-12",
      location: "Kintargo",
      description:
        "Open revolution sweeps the Silver City! Leading the Silver Ravens and their newfound allies, the heroes liberate Kintargo district by district, rescue the captured diva Shensen, and perform the ancient Song of Silver to weaken infernal wards across the skyline. With the city behind them, the party storms the heavily trapped Temple of Asmodeus for a decisive showdown against Lord-Mayor Barzillai Thrune.",
      sections: [
        {
          id: "hr-ch4-s1",
          kind: "read-aloud",
          title: "Scene: The Silver Chord Rings Out",
          text: "From the bell towers of Old Kintargo to the rooftops of Redroof, a single crystalline melody rises above the clash of steel. As the Song of Silver swells across the harbor, shimmering waves of argent light wash over the cobblestone streets—shattering Thrune banners into ash and making the iron spires of the Temple of Asmodeus shriek like struck glass.",
        },
        {
          id: "hr-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, District Liberation & The Song of Silver",
          text: "Level Range: 9–12. This milestone chapter is the explosive liberation of Kintargo.\n\nAct 1 — Reclaiming the Districts: Run a fast-paced montage of 2–3 tactical street strikes (seizing Castle Kintargo's outer gates, freeing prisoners from the Holding House, and rescuing diva Shensen from her brutal imprisonment beneath the Silver Star or temple annexes). Let allied factions—Order of the Torrent, Acisazi elves, Milani faithful, and Vyre smugglers—visibly hold the streets so the players feel the payoff of Chapters 1–3.\n\nThe Song of Silver Mechanic: Recovering the lost verses from the archives and performing the Song (requires Shensen or a skilled bard/caster succeeding on 3 Performance/Arcana DC 16 checks while defended) bathes Kintargo in a 24-hour anti-diabolic aura:\n- Devils within the city suffer disadvantage on saving throws against spells and cannot use teleportation.\n- Silvered weapons and radiant attacks deal +1d6 bonus damage against fiends.\n\nMilestones: Level 10 after liberating the districts and performing the Song of Silver; Level 11 after breaching the Temple's upper courts; Level 12 upon defeating Barzillai Thrune.",
        },
        {
          id: "hr-ch4-s3",
          kind: "handout",
          title: "Handout: Stanzas of the Song of Silver",
          text: "Reconstructed from the Many-Steps Monastery fragments and Shensen's private score:\n- 'Strike the bell of silver bright, / Break the chains of crimson night;'\n- 'Where the river meets the foam, / No horned tyrant claims our home.'\n- 'By the chord of dawn unbound, / Cast the iron crown to ground;'\n- 'While the silver voices ring, / Hell's own ward shall lose its sting.'\n\nPerformance Note: The song must be sung at high tide from an unobstructed elevation overlooking the Yolubilis River while a silver tuning chime is struck.",
        },
        {
          id: "hr-ch4-s4",
          kind: "dm-notes",
          title: "Temple of Asmodeus — Wards & Outer Courts (T1–T4)",
          text: "Barzillai retreats into Kintargo's grand Temple of Asmodeus on Temple Hill, fortified by ancient abjuration magic.\n- Exterior Defenses: The walls and roof are reinforced against stone-shaping and teleportation (Arcana DC 16 identifies the abjuration lattice).\n- Area T1 (The Pentagram Doors — Deadly Trap): Heavy bronze portals inscribed with infernal runes. Warning to DM: In the original module, failing to disarm this trap triggers a planar banishment toward Hell! Telegraph the danger clearly (Arcana/Perception DC 18 spots the pulsing sigil; Dispel Magic DC 18 or Thieves' Tools DC 19 disables it; Charisma save DC 18 if triggered, banishing the target to a pocket prison of Hell for 1 minute and dealing 6d10 fire/psychic damage).\n- Area T2 (Grand Nave of the Star): Vast tiered cathedral lit by sulfur braziers. Four erinyes snipers perch on the 30-foot balconies while a phalanx of 6 lemures and diabolic cultists hold the central aisle.\n- Area T3 (Hall of Contracts) & T4 (Vestry): Houses infernal scribes and a trapped reliquary (poison needle, DC 17) containing scrolls of Dispel Evil and Good and Greater Restoration.",
        },
        {
          id: "hr-ch4-s5",
          kind: "dm-notes",
          title: "Temple of Asmodeus — Inquisitorial Vaults & High Priest (T5–T7)",
          text: "Descending beneath the main altar leads into the temple's grim inquisitorial dungeons.\n- Area T5 (Torture & Interrogation Cells): Several captured Silver Ravens informants hang in iron cages; freeing them while under fire tests the party's speed and mercy.\n- Area T6 (Vault of the Crimson Seal): Guarded by a deadly rotating flame-jet trap (Perception DC 17, Dex save DC 17 for 6d6 fire) and an infernal high priest (scale as a Pit Fiend emissary weakened by the Song of Silver, or an arch-devil-blessed horned devil with cleric spells). Tactical note: the high priest opens with Wall of Fire to split the party before engaging the frontline.\n- Area T7 (The Secret Archive): Behind a sliding basalt slab (Investigation DC 17) sits an obsidian coffer holding the original **Kintargo Contract**—a massive, glowing infernal document signed at Kintargo's founding. Leave a clear clue here that Cheliax's legal hold over Ravounel is tied to this scroll.",
        },
        {
          id: "hr-ch4-s6",
          kind: "dm-notes",
          title: "Inner Sanctum (T8) — Showdown with Barzillai Thrune",
          text: "At the pinnacle of the temple's inner sanctum, Paracount Barzillai Thrune awaits beside a blood-iron altar, clad in gilded hell-forged armor.\n- Boss Profile: Barzillai Thrune (mortal form, CR 12 inquisitor/paladin-cleric of Asmodeus) backed by 2 erinyes bodyguards and a bound hellhound pack.\n- Lair & Tactics: The circular sanctum features raised braziers (half cover) and an unholy pentagram in the center that grants Barzillai +2 AC and advantage on concentration checks while he stands inside it—pushing or luring him off the star is a smart tactical play. He opens with Hold Person / Banishment or Flame Strike, uses his infernal glaive for devastating smites, and mocks the party's ideals.\n- Dying Curse: When reduced to 0 HP, Barzillai laughs through bloody teeth, his eyes flaring with cold white fire as his soul is violently yanked downward into Hell—foreshadowing his sinister contingency in Chapters 5 and 6. Kintargo is free! Advance to level 12.",
        },
        {
          id: "hr-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Temple of Asmodeus (Main & Sanctum Levels)",
          text: [
            "        N        TEMPLE OF ASMODEUS (Temple Hill)             # = Door",
            "        ^                                                     = = Stairs",
            "                   +-------------------+                      ! = Trap",
            "                   | T8 Inner Sanctum  |  (Upper Pinnacle)    * = Secret",
            "                   | Barzillai Thrune  |",
            "                   +---------=---------+",
            "                             | (Grand Spiral)",
            "  +-------------+  +---------+---------+  +-------------+",
            "  | T3 Hall of  #  | T2 Grand Nave     #  | T4 Vestry & |",
            "  | Contracts   |  | (Erinyes Balc. /  |  | Reliquary ! |",
            "  +-------------+  |  Lemure Phalanx)  |  +-------------+",
            "                   +---=-----!-----###-+",
            "                       |     T1 Pentagram Doors (Banish Trap!)",
            "        +--------------+--------------+",
            "        | T5 Cells  # T6 Vault / Pit  * T7 Secret Archive",
            "        | (Captives)| Fiend Priest !  | (Kintargo Contract)",
            "        +-----------+-----------------+--------------------+",
            "  Legend: T1-T4=Main Cathedral  T5-T7=Under-Vaults  T8=Boss Sanctum",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — A Hell of a Time (Levels 12-15)
    // =========================================================================
    {
      title: "A Hell of a Time",
      order: 5,
      levelRange: "12-15",
      location: "Hell",
      description:
        "Liberating Kintargo is only half the battle: House Thrune prepares a crushing imperial invasion unless the Silver Ravens invoke the ancient loopholes hidden inside the Kintargo Contract. Unraveling infernal legalese drags the heroes through Nidalese shadow conspiracies, a vampiric plot against former Lord-Mayor Jilia Bainilus, ancient Ravounel guardians, and direct brinkmanship with Mephistopheles's contract devils in Hell's shadow.",
      sections: [
        {
          id: "hr-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Ink of Brimstone, Chains of Law",
          text: "Unrolled across the council table, the Kintargo Contract stretches twelve feet long—its calfskin parchment warm to the touch, pulsing with hairline veins of molten gold. Every clause shifts subtly when read by candlelight, and as the final wax seal cracks, a smell of frost and ash fills the hall while distant iron chains rattle from somewhere far beneath the floorboards of the world.",
        },
        {
          id: "hr-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, The Kintargo Contract & Planar Stakes",
          text: "Level Range: 12–15. With Barzillai dead, Queen Abrogail II of Cheliax threatens total war. The party discovers that Kintargo's founding treaty—the **Kintargo Contract**, countersigned by Mephistopheles's proxies—contains a binding secession clause. If the heroes satisfy three ancient legal riders and defeat the shadow-powers trying to void the treaty, Cheliax is magically and politically barred from invading Ravounel.\n\nKey NPCs & Factions:\n- Chelish Legation: Imperial envoys backed by 4 veteran legate guards and a ruthless Chelish archmage arrive under flag of truce, trying to legally nullify the contract or assassinate key witnesses.\n- Aluceda Zhol: High-ranking elven vampire priestess of Zon-Kuthon from Shadowsquare and agent of Nidal's Umbral Court. She secretly abducted and enthralled Kintargo's rightful former Lord-Mayor, **Jilia Bainilus**.\n- Strea Vestori & Civic Council: Uniting Kintargo's factions (tieflings, merchants, Torrent Hellknights) is mandatory to satisfy the Contract's 'unified populace' clause.\n\nMilestones: Level 13 after rescuing Jilia Bainilus and exposing Aluceda Zhol; Level 14 after clearing the Terapasillion and Urchin's Maw; Level 15 after defeating the ancient guardian at Mangvhune's Heart and ratifying the Contract.",
        },
        {
          id: "hr-ch5-s3",
          kind: "handout",
          title: "Handout: Excerpts from the Kintargo Contract",
          text: "Translated from Infernal legal script (Arcana or History DC 17):\n- Clause IV (Right of Ravounel Autonomy): 'Should the Sovereign of Cheliax break the silver oath of non-interference, the Free Province of Ravounel may petition for lawful severance.'\n- Rider VII (The Living Witness): 'The duly chosen Lord-Mayor of Kintargo must affix blood and seal—else the petition is void.' (Points to rescuing Jilia Bainilus!)\n- Rider XII (The Bound Beast): 'The ancient ward-spirit beneath the north plains must be appeased or slain so no shadow-claim lingers.'\n- Rider XIX (Infernal Witness): 'A licensed contract devil of Caina must countersign the severance—or be bested in the Court of Clauses.'",
        },
        {
          id: "hr-ch5-s4",
          kind: "dm-notes",
          title: "Odexidie's Offices & Shadowsquare — Rescuing Jilia Bainilus",
          text: "To satisfy Rider VII, the party tracks down the missing former Lord-Mayor Jilia Bainilus.\n- Odexidie's Offices & Slavers' Warehouse: Investigative raid against Chelish legal fixers and their archmage advisor. Uncovers coded correspondence showing Barzillai handed Jilia over to Shadowsquare's Kuthite vampires.\n- Shadowsquare (Temple Hill, Location T1): A grim cathedral of Zon-Kuthon draped in spiked chains and magical darkness.\n  * Outer Nave: Guarded by Kuthite cultists and chain-wielding undead; daylight spells strip their stealth advantage.\n  * Vampiric Crypt: Boss encounter against **Aluceda Zhol** (vampire spellcaster) and her thralls. Jilia Bainilus is trapped in a silver-warded sarcophagus, partially turned into a vampire spawn. Defeating Aluceda and administering Greater Restoration / Wish-level cleansing (or a Milani ritual) restores Jilia to testify and sign the Contract.",
        },
        {
          id: "hr-ch5-s5",
          kind: "dm-notes",
          title: "The Terapasillion & Urchin's Maw — Planar Bleed",
          text: "Tracking the Contract's ancient territorial wards leads north of Kintargo to two eerie, planar-tainted dungeons.\n- The Terapasillion: A towering Nidalese shadow-spire where the barrier between the Material Plane, the Shadowfell, and Hell's eighth circle (Caina) runs paper-thin.\n  * Hall of Mirrors & Chains: Patrolled by **nightprowlers** (CR 9 shadow predators that ambush from dim light) and infernal auditors sent to burn the Contract.\n  * Legal Vault: Features a riddle-lock based on the three founding oaths of Ravounel (Investigation/History DC 17 to open without triggering a 8d6 necrotic glyph).\n- Urchin's Maw: A coastal sea-cavern flooded with necrotic tides where Chelish saboteurs attempt to drown an ancient boundary stone. Clearing the ambush stabilizes the northern border ward.",
        },
        {
          id: "hr-ch5-s6",
          kind: "dm-notes",
          title: "Mangvhune's Heart & Mephistopheles's Contract Court",
          text: "The final clause drags the heroes into a pocket planar courtroom linked to Hell's bureaucracy—and face-to-face with the 'monster of Kintargo's own making'.\n- Mangvhune's Heart: An ancient subterranean chamber bleeding shadow and brimstone, lair of a deadly **Shadow Dragon** (CR 13) bound centuries ago as the Contract's monstrous enforcer. Tactical note: the dragon exploits darkness and its necrotic breath weapon (Con save DC 18); radiant light and spreading out prevent a party wipe.\n- Ratifying the Secession: With the dragon slain and all riders met, a high-ranking contract devil serving Mephistopheles manifests to audit the severance. Run a tense legal/roleplay climax (Persuasion, Insight, or Arcana DC 18—or combat if the devil tries a last-second loophole). Once countersigned, Ravounel's independence is magically locked in law—yet the devil smirks and warns that Barzillai's soul never stayed dead in Caina. Advance to level 15.",
        },
        {
          id: "hr-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — The Terapasillion & Contract Vaults",
          text: [
            "        N       THE TERAPASILLION & CONTRACT VAULTS          # = Door",
            "        ^                                                    = = Stairs",
            "   +--------------------+        +---------------------+     ! = Glyph",
            "   | Shadowsquare Crypt |        | Urchin's Maw        |     ~ = Tide",
            "   | Aluceda Zhol &     |        | Boundary Stone ~~~~ |     * = Portal",
            "   | Jilia's Sarcophagus|        +----------#----------+ (North Coast)",
            "   +--------------------+                   |",
            "                                 +----------+----------+",
            "   TERAPASILLION SPIRE           | T1 Mirror & Chain   |",
            "   +--------------------+        | Hall (Nightprowlers)|",
            "   | T3 Mangvhune's     |        +----#-----------+----+",
            "   | Heart (Shadow      #===*====# T2 Legal Vault !    |",
            "   | Dragon & Court)    | Planar | (Contract Riders)   |",
            "   +--------------------+ Bridge +---------------------+",
            "  Legend: T1=Shadow Ambush  T2=Oath Riddle Lock  T3=Dragon & Devil",
            "          *=Planar Rift to Caina's Contract Court",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — Breaking the Bones of Hell (Levels 15-17)
    // =========================================================================
    {
      title: "Breaking the Bones of Hell",
      order: 6,
      levelRange: "15-17",
      location: "Kintargo, Hell",
      description:
        "Independence is threatened by a final, horrific contingency: from the frozen, ash-swept vaults of Caina—the Eighth Circle of Hell—Barzillai Thrune is undergoing an infernal apotheosis to become the immortal genius loci of Ravounel itself. Racing a deadly Soul Point clock, the Silver Ravens quell infernal hauntings in Kintargo, recover Barzillai's extracted heart from the Soulbound Fane, cross into Hell, and storm Bone Keep to shatter the tyrant forever.",
      sections: [
        {
          id: "hr-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Ash Winds of the Eighth Pit",
          text: "The planar rift tears open with the sound of snapping iron, spilling you onto jagged obsidian cliffs above the howling abyss of Caina. Razor-sharp sleet and burning ash whip across colossal chains that suspend weeping iron cages over a bottomless gulf. Rising from the frozen crags ahead looms a cathedral-sized spire fused entirely from bleached, interlocking bones—Bone Keep, where a dead tyrant's stolen heartbeat echoes like thunder.",
        },
        {
          id: "hr-ch6-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Genius Loci Clock & Planar Bridge",
          text: "Level Range: 15–17. The grand finale begins in liberated Kintargo and rockets directly into Caina, the domain of Archdevil Mephistopheles.\n\nThe Genius Loci Countdown (Soul Points): Barzillai's soul migrated to Caina, where he is forging a Soul Anchor to fuse his essence with Ravounel itself—turning him into an omnipresent, immortal genius loci of the entire province. Track a simple 10-point tension clock:\n- Every long rest taken inside Caina or ignored haunting in Kintargo advances the clock by 1.\n- Destroying sub-anchors in Bone Keep or rescuing bound Ravounel souls reduces the clock by 1–2.\n- If the clock hits 10, Barzillai's transformation nears completion, granting him extra legendary actions in the final battle.\n\nMephistopheles's Shadow: Mephistopheles himself (CR 30 cosmic tier) does not fight the party directly—he watches with amused detachment, bound by infernal law to let mortals contest Barzillai's claim on his own merits.\n\nMilestones: Level 16 after clearing the Soulbound Fane and crossing into Caina; Level 17 before ascending to the Apex of Bone.",
        },
        {
          id: "hr-ch6-s3",
          kind: "handout",
          title: "Handout: Ledger of the Soul Anchor",
          text: "Recovered from the Soulbound Fane's altar before stepping through the rift:\n- 'To become the land, the vessel must shed its mortal core. Barzillai's heart is locked within the Soul Anchor; his hollow bone-frame awaits atop the Apex of Bone.'\n- 'Warning: Striking his diabolic shell without bringing the heart to the Apex merely reforms him within three days.'\n- 'Pass through the Hall of Penitents, break the wardens of Fangrane's Reliquary, and reunite heart with bone—only then can the Silver Ravens sever his claim on Ravounel forever.'",
        },
        {
          id: "hr-ch6-s4",
          kind: "dm-notes",
          title: "Kintargo Hauntings & The Soulbound Fane (Areas B1–B6)",
          text: "Before entering Hell, the party traces terrifying infernal hauntings erupting across Kintargo (6 lemures, 2 erinyes, and spectral echoes of Barzillai's proclamations) to the Oakrib Inn and a hidden cult nexus: **The Soulbound Fane**.\n- Areas B1–B3 (Outer Fane & Haunt Galleries): Filled with psychic traps that replay Kintargo's darkest nights (Wisdom save DC 17 or frightened/stunned for 1 round).\n- Areas B4–B5 (The Chain Sanctum): Guarded by a **nightprowler** and elite Asmodean zealots feeding stolen civic memories into a glowing iron gate.\n- Area B6 (The Soul Anchor Pedestal): The party pries loose the crystalline cage holding Barzillai's still-beating **Extracted Heart** (Arcana DC 18 or Strength DC 20 to shatter the binding wards) and stabilizes the one-way planar bridge into Caina. Advance to level 16.",
        },
        {
          id: "hr-ch6-s5",
          kind: "dm-notes",
          title: "Bone Keep — Lower Spire of Caina (Areas C1–C5)",
          text: "Caina Environmental Hazard: Freezing ash winds impose disadvantage on ranged weapon attacks outdoors and deal 2d6 cold damage per hour without planar cold protection.\n- Area C1 (Hall of Penitents): A 100-foot cathedral whose walls are fused from countless skeletons. Guarded by 4 **Forsaken Legion** infernal soldiers (CR 6) who fight in disciplined shield-walls.\n- Area C2 (The Noxious Garden): Twisted iron flora leaking toxic vapor (Con save DC 17 or poisoned, 4d6 poison damage). Conceals a hidden shortcut stair (Perception DC 18).\n- Area C3 (Bloodwall Bastion): Fortified chokepoint commanded by a **Cruciarus** greater devil (CR 11) wielding torment chains; uses forced movement to drag casters into melee.\n- Area C4 (The Bathhouse) & Area C5 (The Cantonment): Infernal barracks and boiling ichor pools. PCs can sabotage the weapon racks or impersonate Caina inspectors (Deception DC 19) to thin out patrols.",
        },
        {
          id: "hr-ch6-s6",
          kind: "dm-notes",
          title: "Bone Keep — Reliquary & Upper Spire (Areas C6–C8)",
          text: "Ascending the spiral bone-ribs brings the heroes into Barzillai's inner vaults.\n- Area C6 (Fangrane's Reliquary, C6a–C6e): Five vault alcoves storing Barzillai's stolen Ravounel relics, cursed magic items, and captured Kintargan souls. Guarded by a **Shadow Golem** (CR 10, immune to most non-radiant/force magic) and 2 **Shadow Demons**.\n- Area C7 (The Bower of the Torn Wing, C7a): A haunting iron conservatory where a fallen celestial prisoner is bound in chains. Freeing the angel (Thieves' Tools DC 19 or Dispel Evil and Good) grants the party a full short-rest blessing and radiant weapon empowerment for the final ascent.\n- Area C8 (The Solitary Thousands): A vertiginous gallery of a thousand hanging soul-cages guarded by Barzillai's personal **Pit Fiend** chamberlain. Defeating or bypassing the pit fiend opens the towering bone staircase to Area C9. Advance to level 17.",
        },
        {
          id: "hr-ch6-s7",
          kind: "dm-notes",
          title: "The Apex of Bone (Area C9) — Final Showdown with Barzillai",
          text: "At the open-air pinnacle of Bone Keep, howling Caina winds whip around a colossal bone throne where **Barzillai Thrune (Archdevil / Transitioning Bone-Devil Form, CR 17)** hovers above a glowing map of Ravounel.\n- Boss Mechanics & The Heart: Barzillai is heartless and draws regeneration (20 HP/turn) from the Soul Anchor lattice until a PC either destroys the three bone-pylons around the arena (AC 18, 60 HP each) or thrusts the **Extracted Heart** into his chest/throne nexus (Action + Athletics or Attack DC 18), stripping his regeneration and rendering him permanently mortal.\n- Multi-Phase Tactics:\n  * Phase 1 (Infernal Tyrant): Commands the arena with telekinetic chains, necrotic bone-storms, and legendary actions while summoning forsaken legion reinforcements.\n  * Phase 2 (Below 50% HP — Genius Loci Surge): The floor cracks with illusions of burning Kintargo; Barzillai unleashes desperate high-level divine/infernal spells and attempts to hurl PCs off the spire edge (Dex save DC 18 to grab the bone parapet).\n- Epilogue: Shattering Barzillai's archdevil form collapses Bone Keep into the chasm as the Soulbound Fane portal pulls the heroes home to Kintargo. Ravounel stands free forever, and the Silver Ravens enter legend.",
        },
        {
          id: "hr-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Bone Keep (Caina, Eighth Circle of Hell)",
          text: [
            "        N       BONE KEEP (Caina — 8th Circle of Hell)       # = Door",
            "        ^                                                    = = Stairs",
            "                   +---------------------+                   ! = Hazard",
            "                   | C9 APEX OF BONE     | (Spire Top)       * = Portal",
            "                   | Archdevil Barzillai |",
            "                   +----------=----------+",
            "                              |",
            "  +-------------+  +----------+----------+  +-------------+",
            "  | C7 Bower of #  | C8 Solitary         #  | C6 Fangrane |",
            "  | Torn Wing   |  | Thousands (PitFiend)|  | Reliquary   |",
            "  +-------------+  +----------=----------+  | (Shadow Gol)|",
            "                              |             +-------------+",
            "  +-------------+  +----------+----------+  +-------------+",
            "  | C2 Noxious  #  | C3 Bloodwall        #  | C4 Bathhouse|",
            "  | Garden !    |  | Bastion (Cruciarus) #  | C5 Barracks |",
            "  +-------------+  +----------#----------+  +-------------+",
            "                              |",
            "                   +----------+----------+",
            "                   | C1 Hall of Penitents| <-- * From Soulbound Fane",
            "                   +---------------------+",
            "  Legend: C1-C5=Lower Spire  C6-C8=Upper Vaults  C9=Final Boss Arena",
          ].join("\n"),
        },
      ],
    },
  ];
}
