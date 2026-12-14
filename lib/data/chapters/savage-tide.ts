import type { TemplateChapter } from "../../types";

/**
 * Full 12-chapter DM guide structure for Savage Tide (ST).
 * Preserves exact canonical order (1-12), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function stChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — There Is No Honor (Levels 1-3)
    // =========================================================================
    {
      title: "There Is No Honor",
      order: 1,
      levelRange: "1-3",
      location: "Sasserine",
      description:
        "In the sweltering port city of Sasserine, young noblewoman Lavinia Vanderboren hires the heroes to recover her family's impounded ship and unlock her late parents' flooded vault. Investigating her prodigal brother Vanthus uncovers a murderous betrayal, a deathtrap on Parrot Island, and a subterranean thieves' guild—the Lotus Dragons—plotting to seize Sasserine's sea trade.",
      sections: [
        {
          id: "st-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Dinner at Vanderboren Manor",
          text: "Warm harbor air drifts through louvered mahogany shutters, carrying the scent of salt, roasted spice, and rain-dampened stone. Across a long dining table of polished teak, Lavinia Vanderboren folds her hands beside a silver signet ring. Outside, the canals of Sasserine shimmer under lantern light, but inside the manor a quiet desperation hangs over the estate.",
        },
        {
          id: "st-ch1-s2",
          kind: "dm-notes",
          title: "Vanderboren Manor, The Blue Nixie & Family Vault (Areas A1–A6)",
          text: "Starting Level: 1. Lavinia Vanderboren summons the party through her loyal gnome housekeeper Kora Whistlestreet. Rival adventurers—the arrogant Jade Ravens—also vie for Lavinia's favor; play up their rivalry without forcing combat.\n- A1 (Vanderboren Manor): Lavinia explains her parents died in a suspicious ship fire, her brother Vanthus vanished, and harbor bully Soller Vark seized her family caravel, the Blue Nixie, over fabricated docking fees.\n- A2 (The Blue Nixie): Anchored in Merchant District harbor. Soller Vark (bandit captain/thug analog) and four cutthroats guard the deck while two caged wild beasts (baboons or mastiffs) prowl the hold. Boarding at night (Stealth DC 12) or bluffing as harbor inspectors (Deception DC 13) grants surprise. Recovering Lavinia's signet ring from Vark's cabin proves he was paid by a mysterious broker.\n- A3–A6 (Vanderboren Vault beneath Castle Teraknian): Using the signet opens the flooded noble vault. A recessed pressure plate triggers a dart trap (Perception DC 13, Thieves' Tools DC 13), and an iron construct guardian (animated armor/cobra analog) defends the inner ledger chest. Inside, Lavinia discovers her parents' coffers are nearly empty—drained by Vanthus—and finds a letter hinting at his hideout.",
        },
        {
          id: "st-ch1-s3",
          kind: "dm-notes",
          title: "Parrot Island Betrayal & The Taxidermist's Guild (Areas B1–B7)",
          text: "Tracing Vanthus leads to a dockside tavern where his bruised former associate Shefton Rosk (Persuasion or Intimidation DC 13) admits Vanthus ferried contraband to Parrot Island in the harbor.\n- B1–B3 (Parrot Island Smuggler Tunnels): Vanthus lures the party down a vertical rope shaft into a sealed tidal cavern, cuts the rope, and laughs from above as he leaves them to die. Inside, undead smugglers (zombies and a huecuva/ghoul leader) claw out of salt-crusted alcoves.\n- Clues in the Pit: Searching the corpse of Penkus—a Lotus Dragon thief Vanthus previously betrayed—yields a scribbled note naming the Taxidermist's Guild in the Shadowshore district as the secret entrance to the Lotus Dragon Guildhall. Escaping requires climbing the slick shaft (Athletics DC 14) or breaking through a sea-cove drainage grate at low tide.\n- B4–B7 (Taxidermist's Guild): Run by the eccentric Nemien Roblach. The showroom is packed with stuffed crocodiles, apes, and sharks—two of which are living/animated ambush predators (Perception DC 14 to spot breathing or glass-eye glints). A concealed trapdoor beneath the back worktable (Investigation DC 14) drops into the subterranean guildhall.",
        },
        {
          id: "st-ch1-s4",
          kind: "dm-notes",
          title: "Lotus Dragon Guildhall, Rowyn Kellani & Milestones (Areas C1–C8)",
          text: "The Lotus Dragons occupy a labyrinth of bricked-over cisterns beneath Shadowshore.\n- C1–C4 (Guardrooms, Training Hall & Kennels): Patrols of Lotus Dragon rogues, poisoned caltrop corridors (Perception DC 13), and Gut Tugger—a vicious trained crocodile or hound in the flooded sump.\n- C5–C6 (Guild Vault & Meeting Hall): Ledgers detail bribes to Sasserine dockmasters and a deal between Vanthus and the Crimson Fleet pirates. Disarming the vault's poison-needle lock requires Thieves' Tools DC 15.\n- C7–C8 (Rowyn Kellani's Sanctum): Guildmistress Rowyn Kellani, a cunning noblewoman-turned-crime-lord, fights with rapier, poisoned daggers, and smoke bombs while her pet leopard/panther flanks. If reduced below a quarter HP, she attempts to flee via a secret canal boat (keep her alive as a recurring stowaway villain in Chapter 3 if she escapes!).\n- Treasure & Clues: Rowyn's desk holds a love-and-business letter from Vanthus revealing he murdered his own parents for inheritance and sailed east to Kraken's Cove.\n- Milestones: Advance to level 2 after escaping Parrot Island; advance to level 3 after defeating the Lotus Dragons and reporting to Lavinia.",
        },
        {
          id: "st-ch1-s5",
          kind: "handout",
          title: "Handout: Lavinia's Commission & Penkus's Dying Note",
          text: "Lavinia's Letter (Wax-Sealed in Blue):\n'My estate stands on a knife's edge. Soller Vark holds my vessel, the Blue Nixie, on trumped-up harbor debts, and without access to my parents' vault I cannot pay our creditors. Reclaim the ship cleanly, keep the Watch out of our affairs, and I will pay 200 gold each plus my lasting patronage. —Lavinia Vanderboren'\n\nBloodstained Scrap Found on Penkus (Parrot Island):\n'Vanthus locked me down here with the walking dead. If you find this, tell Rowyn at the Taxidermist's Guild in Shadowshore—the bastard is double-crossing the Lotus Dragons for those Crimson Fleet pirates out east.'",
        },
        {
          id: "st-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Taxidermist's Guild & Lotus Dragon Guildhall",
          text: [
            "       N        LOTUS DRAGON GUILDHALL (Below)        # = Door",
            "       ^                                              = = Trapdoor",
            "  +----------+      +------------+     +-----------+  ~ = Canal/Sump",
            "  | B4-B5    |      | C7 Rowyn's |     | C8 Secret |  ! = Trap",
            "  |Taxidermy |      | Sanctum    #-----# Escape    |",
            "  |Showroom  |      +-----#------+     | Dock ~~~  |",
            "  +----#-----+            |            +-----------+",
            "       |            +-----+------+     +-----------+",
            "  +----+-----+      | C5-C6      #-----# C3-C4     |",
            "  | B7 Back  |======| Vault ! &  |     | Barracks  |",
            "  | Workroom |      | Map Hall   |     | & Rogues  |",
            "  +----------+      +-----#------+     +-----+-----+",
            "                          |                  |",
            "                    +-----+------+     +-----+-----+",
            "                    | C1 Entry   #-----# C2 Sump   |",
            "                    | Checkpoint |     | Croc ~~~  |",
            "                    +------------+     +-----------+",
            "  Legend: B4-B7 Taxidermist's Guild | C1-C6 Guildhall | C7-C8 Rowyn",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Bullywug Gambit (Levels 3-5)
    // =========================================================================
    {
      title: "The Bullywug Gambit",
      order: 2,
      levelRange: "3-5",
      location: "Sasserine",
      description:
        "Tracking Vanthus east along the wild coast to Kraken's Cove, the heroes arrive just after he unleashes a monstrous abyssal plague—the Savage Tide—by shattering a mysterious black pearl among his pirate allies. After surviving mutated buccaneers and savage bullywugs in the sea-caves, the party races back to Sasserine to defend Vanderboren Manor from a midnight amphibian assault.",
      sections: [
        {
          id: "st-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Blood Bay & The Screaming Cove",
          text: "Your skiff rounds a jagged basalt headland where jungle canopy spills over sea-carved cliffs. Ahead, a crescent bay glitters red under the late sun, its beach littered with shattered rum casks and splintered oars. From the yawning sea-cave mouth beyond the surf drifts a chorus of wet croaks, maniacal laughter, and the screech of enraged beasts.",
        },
        {
          id: "st-ch2-s2",
          kind: "dm-notes",
          title: "Blood Bay Approach & Outer Kraken's Cove (Areas K1–K5)",
          text: "Starting Level: 3. Lavinia outfits the party to pursue Vanthus to Kraken's Cove, a notorious Crimson Fleet smuggler anchorage.\n- K1 (The Wrecked Beach & Ship Hulls): Two beached smuggler sloops list in the surf; a third vessel, the sleek caravel Sea Wyvern, rides at anchor outside the cave—damaged but salvageable. Scavenging savage apes and mutated giant crabs attack anyone inspecting the shoreline debris.\n- K2 (Tidal Sea-Cave Entry): Waist-deep surf surges through the cavern mouth (Athletics DC 12 against the undertow during high tide). Hanging rope bridges connect slippery ledges 20 feet above the water.\n- K3–K5 (Smuggler Docks & Infected Quarters): Vanthus recently triggered a Shadow Pearl here on behalf of his fiendish masters, transforming most of the Crimson Fleet crew into frothing, mutated 'savage' humanoids (use berserker/ghoul-flavored thugs with reckless frenzy and disease-tainted claws; Constitution DC 13 or suffer temporary rage/poisoned condition). A terrified surviving pirate hiding in a barrel (Persuasion DC 12) confirms Vanthus fled back toward Sasserine with a war-band of bullywugs.",
        },
        {
          id: "st-ch2-s3",
          kind: "dm-notes",
          title: "Inner Cove, Savage Menagerie & Bullywug Shrine (Areas K6–K10)",
          text: "- K6 (The Smuggler's Armory & Alchemist's Nook): Shattered vials of green mist coat the floor (Constitution DC 13 vs. nausea). Among the wreckage sits the cracked black shell of an expended Shadow Pearl (Arcana DC 15 detects lingering Abyssal transmutation and chaotic evil aura).\n- K7–K8 (The Drowned Cistern & Mutated Beasts): Savage dire boars, monitor lizards, and a ferocious two-headed hound prowl the upper galleries. Watch for tripwire net traps strung by bullywug scouts (Perception DC 14).\n- K9–K10 (Drevoraz's Roost & Shrine of the Tide): Drevoraz—a towering, savage-warped half-orc brute or bullywug war-chief—commands a clutch of bullywug tide-priests who worship the surging Abyssal energy. Drevoraz fights relentlessly in melee while tide-priests lob fog clouds and necrotic/acid bursts from elevated rock shelves.\n- Salvage & Clues: Drevoraz's chest holds Crimson Fleet dispatches naming the Isle of Dread colony of Farshore and mentioning a massive pirate armada gathering at Scuttlecove.",
        },
        {
          id: "st-ch2-s4",
          kind: "dm-notes",
          title: "Siege of Vanderboren Manor, Vanthus's Escape & Milestones",
          text: "Returning to Sasserine, the party finds Vanderboren Manor under night attack by a second bullywug war-band and savage mercenaries hired by Vanthus to assassinate Lavinia and steal her family charts.\n- Manor Defense: Run the assault as a tense multi-front defense across the courtyard, ground-floor parlor, and second-story gallery. Bullywugs scale the garden walls and smash windows while Kora Whistlestreet barricades the servants in the cellar.\n- Boss Tactics (Bullywug King & Tide-Priests): The amphibian warlord leaps across balconies using standing leaps to isolate spellcasters, while Vanthus watches briefly from the street or rooftops—taunting Lavinia before vanishing into the harbor fog aboard a Crimson Fleet cutter.\n- Aftermath & Hook: Shaken but resolute, Lavinia reveals her parents invested heavily in a remote colony called Farshore on the legendary Isle of Dread. She asks the party to escort her expedition aboard the salvaged Sea Wyvern and Blue Nixie.\n- Milestones: Advance to level 4 upon clearing Kraken's Cove; advance to level 5 after repelling the assault on Vanderboren Manor.",
        },
        {
          id: "st-ch2-s5",
          kind: "handout",
          title: "Handout: Vanthus's Cove Ledger & Crimson Fleet Dispatch",
          text: "Water-Stained Ledger Entry (Found in Kraken's Cove):\n'The black pearl worked better than Harliss promised. Half the dockhands tore each other apart inside ten minutes; the rest turned into slavering monsters. Drevoraz can hold the cove with his frog-men until the tide fades. I have one last debt to settle with dear sister before I sail south. —V.'\n\nCrimson Fleet Signal Slip:\n'All captains report to Scuttlecove by next quarter-moon. Farshore burns first; the pearls are already ripening beneath the Isle.'",
        },
        {
          id: "st-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Kraken's Cove Sea-Caves",
          text: [
            "       N            KRAKEN'S COVE SEA-CAVES           # = Door/Gate",
            "       ^                                              = = Rope Bridge",
            "  +-----------+      +------------+     +----------+  ~ = Deep Surf",
            "  | K9-K10    |      | K7-K8      |     | K6       |  ! = Net Trap",
            "  |Drevoraz & #======# Mutated    #-----# Pearl    |",
            "  |Tide Shrine|      | Menagerie !|     | Lab      |",
            "  +-----+-----+      +-----+------+     +----+-----+",
            "        |                  |                 |",
            "  +-----+------------------+-----------------+-----+",
            "  | K3-K5 Smuggler Docks & Infected Quarters       |",
            "  |    ~~~~~~~ Tidal Channel ~~~~~~~               |",
            "  +-----------------------+------------------------+",
            "                          | ~~~~",
            "                    +-----+-----+     +------------+",
            "                    | K2 Cave   |     | K1 Blood   |",
            "                    | Mouth ~~~ +-----+ Bay Beach  |",
            "                    +-----------+     | (Wyvern)   |",
            "                                      +------------+",
            "  Legend: K1 Beach/Ships | K3-K5 Docks | K6 Pearl Shell | K9-K10 Boss",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — The Sea Wyvern's Wake (Levels 5-7)
    // =========================================================================
    {
      title: "The Sea Wyvern's Wake",
      order: 3,
      levelRange: "5-7",
      location: "Trackless Sea",
      description:
        "Aboard the caravel Sea Wyvern, the heroes embark on a perilous three-month, 3,000-mile voyage south toward the Isle of Dread. Managing a fractious crew and eccentric passengers, they must unmask a saboteur, brave ancient coastal ruins near Tamoachan, and hack their way free of a miles-wide living Sargasso graveyard of sunken ships.",
      sections: [
        {
          id: "st-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Sails Full on the Trackless Sea",
          text: "Sasserine's limestone towers shrink to pale teeth on the northern horizon as the Sea Wyvern heels into the southern trades. Canvas cracks overhead, salt spray stings your cheeks, and on the quarterdeck Captain Amella Venkalli squints at a brass sextant while a gnome naturalist furiously sketches flying fish from the bowsprit.",
        },
        {
          id: "st-ch3-s2",
          kind: "dm-notes",
          title: "The Sea Wyvern, Crew & Shipboard Intrigue (Areas S1–S5)",
          text: "Starting Level: 5. Lavinia sails ahead on the faster Blue Nixie with the bulk of the colonists, while the party sails the Sea Wyvern with key specialists.\n- Key NPCs: Captain Amella Venkalli (sharp, pragmatic skipper), Urol Forol (enthusiastic gnome naturalist obsessed with the Isle of Dread), Father Feres (stern cleric harboring secret guilt), Skald (quiet fey-touched ranger), and deckhands including young cabin boy Tavey Nesk, Lirith Veldirose, and Jakob Weathersby.\n- S1–S5 (Ship Layout): Quarterdeck/helm (S1), Captain's Cabin (S2), Main Deck & Rigging (S3), Crew/Passenger Berths (S4), and Cargo Hold & Bilge (S5).\n- The Saboteur Subplot: Strange mishaps plague the ship—fouled water casks, cut halyards, poisoned stew. Investigation (DC 14) or nocturnal watches (Perception DC 15) expose either a surviving Rowyn Kellani stowed away in the bilge or a bribed crewman working for Vanthus. Resolve this before the Sargasso or they sabotage the rudder at the worst moment.",
        },
        {
          id: "st-ch3-s3",
          kind: "dm-notes",
          title: "Open-Ocean Perils & The Ruins of Tamoachan (Areas T1–T5)",
          text: "Break up the long voyage with memorable nautical encounters and a resupply landfall along the southern jungle coast.\n- Open Sea Encounters: An undead pirate boarding raid on a fog-shrouded night (pirate zombie captain and skeletal deckhands clambering up the anchor chains), a pod of territorial dragonne/sea-drake hunters, and a raging equatorial squall (group skill challenge: Water Vehicles, Athletics, Survival DC 14).\n- T1–T5 (Coastal Landfall near Tamoachan): Stopping for fresh water near drowned Olman step-pyramids, the party explores an overgrown ruin choked with poison-thorn vines and flooded murals depicting a two-headed serpent-ape god (Religion or History DC 15 identifies Demogorgon). Guardians include giant constrictors, stone-carved trap corridors (Perception DC 14), and a mad Tamoachan cult survivor protecting an ancient jade map-tablet showing safe currents toward the Isle of Dread.",
        },
        {
          id: "st-ch3-s4",
          kind: "dm-notes",
          title: "The Living Sargasso, Mother of All & Milestones (Areas G1–G6)",
          text: "Two months out, the Sea Wyvern sails into a glassy dead calm and becomes ensnared in a sprawling, rotting continent of floating kelp and derelict hulls.\n- G1–G3 (The Weed-Choked Derelicts): Scores of ancient ships lie fused in thick mats of crimson-veined seaweed. Scavenging vine horrors, drowned zombies, and a pack of kelp-camouflaged assassins ambush boarding parties crossing the slick hulls (Acrobatics DC 13).\n- G4–G6 (Heart of the Sargasso): At the center of the wreck-field pulses a colossal psychic plant-aberration (the Mother of All Sargassos—use a buffed shambling mound/aboleth-telepathy hybrid) that draws ships in with siren-like mental lures (Wisdom DC 15) and feeds on stranded crews.\n- Boss Tactics: The Mother lashes out with crushing kelp tendrils and summons vine blights while projecting telepathic despair. Fire and slashing damage sever its anchor roots; destroying its glowing core releases the weed-grip and frees the Sea Wyvern.\n- Climax & Transition: Days after escaping the Sargasso, a monstrous tropical hurricane batters the ship, driving the Sea Wyvern onto the reef-ringed northern shore of the Isle of Dread.\n- Milestones: Advance to level 6 after surviving the coastal ruins/saboteur; advance to level 7 upon destroying the Sargasso heart and sighting the Isle of Dread.",
        },
        {
          id: "st-ch3-s5",
          kind: "handout",
          title: "Handout: Sea Wyvern Ship's Log — Captain Amella Venkalli",
          text: "Day 42: 'Fresh water fouled in the forward casks. Either we have rats with sharp knives or a traitor belowdecks. Keep the passengers away from the helm.'\n\nDay 58: 'No wind for three days. The kelp has thickened around our rudder like iron chains. Urol swears he saw mast-tops of galleons two centuries old sticking out of the weed ahead. Tonight, the crew swears they hear singing from the fog. Prepare axes and lamp oil.'",
        },
        {
          id: "st-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Sea Wyvern & The Sargasso Wreck-Field",
          text: [
            "       N       THE SARGASSO & SEA WYVERN              # = Door/Hatch",
            "       ^                                              ~ = Thick Kelp",
            "    ~~~~~~~~~~+-----------+~~~~~~~~~~                 * = Core/Heart",
            "    ~~~       | G4-G6 *   |       ~~~  SEA WYVERN DECK",
            "    ~~~  +----+ Mother of +----+  ~~~  +----------------+",
            "    ~~~  | G2 | Sargasso  | G3 |  ~~~  | S2 Cabin | S1  |",
            "    ~~~  |Hull| (Kelp Pit)|Hull|  ~~~  +----#-----+Helm |",
            "    ~~~  +--+-+-----+-----+----+  ~~~  | S3 Main Deck   |",
            "    ~~~     |       |             ~~~  |  [Mast]  [#S4] |",
            "    ~~~  +--+-------+--+          ~~~  |   Bow ->  S5   |",
            "    ~~~  | G1 Derelict |          ~~~  +----------------+",
            "    ~~~  | Boarding    |          ~~~",
            "    ~~~  +------+------+          ~~~",
            "    ~~~         |  (Planks)       ~~~",
            "    ~~~  [Sea Wyvern Trapped]     ~~~",
            "    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "  Legend: G1-G3 Wrecks | G4-G6 Sargasso Heart | S1-S5 Ship Decks",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Here There Be Monsters (Levels 7-9)
    // =========================================================================
    {
      title: "Here There Be Monsters",
      order: 4,
      levelRange: "7-9",
      location: "Isle of Dread",
      description:
        "Shipwrecked on the savage northern coast of the Isle of Dread, the heroes must salvage supplies and shepherd their surviving crew and passengers across 150 miles of dinosaur-infested jungle. Navigating phanaton canopies, prehistoric apex predators, and the massive Great Wall of the Olman tribes, they fight to reach the struggling southern colony of Farshore.",
      sections: [
        {
          id: "st-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Black Sand & Prehistoric Roars",
          text: "Dawn breaks blood-orange over a crescent beach of volcanic black sand. Behind you, the Sea Wyvern lies heeled on a jagged coral reef, waves booming through her splintered ribs. Ahead rises a wall of emerald jungle steamed in tropical mist—and from somewhere beyond the towering ferns erupts an earth-shaking roar that sends flocks of bright-plumed birds exploding into the sky.",
        },
        {
          id: "st-ch4-s2",
          kind: "dm-notes",
          title: "Wreck Beach, Castaway Camp & Northern Jungle (Areas D1–D5)",
          text: "Starting Level: 7. The party must keep their surviving NPCs (Amella, Urol, Skald, Tavey, and others) alive while forging south.\n- D1 (Wreck Beach & Reef): Salvaging food, weapons, and Urol's notes from the listing Sea Wyvern requires Athletics DC 13 against crashing surf while reef sharks or a pack of savage bullywug scavengers close in.\n- D2 (Castaway Camp): Establish camp morale and rations. Urol Forol confirms they are on the northern peninsula—roughly 150 miles from Farshore on the southern tip.\n- D3–D5 (The Dinosaur Jungle & Terror Bird Nest): Travel through dense rainforest imposes Survival DC 14 navigation checks. Encounters include a pack of pack-hunting deinonychus/raptors, a territorial tyrannosaurus rex chasing prey across a muddy ravine (encourage stealth, distraction, or terrain traps rather than brute-forcing every beast), and venomous jungle flora (Constitution DC 14 vs. paralytic pollen).",
        },
        {
          id: "st-ch4-s3",
          kind: "dm-notes",
          title: "Phanaton Tree-Villages, Fog Mire & The Great Wall (Areas D6–D10)",
          text: "- D6 (Canopy Village of the Phanatons): Gliding raccoon-monkey folk dwell high in the banyan canopy. Showing respect (Persuasion DC 14) or rescuing a trapped phanaton scout from giant spiders earns safe passage, healing herbs, and a shortcut across the swamp.\n- D7–D8 (The Fog Mire & Ruined Watchtower): A sulfurous marsh haunted by giant crocodiles and an ambush by demonic-tainted stalkers (shadow demons or fiendish jungle cats sent to track survivors).\n- D9–D10 (The Great Wall of Tanaroa): A colossal 50-foot stone barricade spanning the peninsula's narrow waist, manned by proud Olman warriors keeping the northern monsters out of their seven southern villages. Gaining entry requires diplomacy with the matriarchs of Tanaroa (Persuasion or Performance DC 15) or proving valor by driving off a rampaging ankylosaurus/gargantuan beast threatening the gate.",
        },
        {
          id: "st-ch4-s4",
          kind: "dm-notes",
          title: "Southern Trail, Fiendish Stalker & Reaching Farshore",
          text: "South of the Great Wall, the jungle gives way to terraced Olman farmlands and coastal trails leading to Farshore, but danger follows the party's heels.\n- The Hunter in the Palms: A relentless fiendish assassin (barlgura/babau or Crimson Fleet bounty hunter aided by demonic hounds) tracks the castaways through the night, targeting vulnerable NPCs like Urol or Amella to break the party's resolve.\n- Boss Tactics: The stalker uses darkness, tree-cover, and hit-and-run ambushes; bright light, alarm wards, and holding high ground neutralize its stealth advantage.\n- Arrival at Farshore: Emerging from the southern palms, the party spies Farshore's wooden palisade just as a Crimson Fleet scouting party probes the harbor—allowing a dramatic rescue and reunion with Lavinia Vanderboren.\n- Milestones: Advance to level 8 upon crossing the Great Wall of Tanaroa; advance to level 9 upon defeating the stalker and reaching Farshore.",
        },
        {
          id: "st-ch4-s5",
          kind: "handout",
          title: "Handout: Urol Forol's Isle of Dread Field Notes",
          text: "Excerpt from Urol's Salt-Stained Sketchbook:\n'1. Do not camp near dry riverbeds—flash floods and hunting raptors use them as roads.\n2. The Great Wall bisects the peninsula. Beyond it live the Olman clans of Tanaroa—proud, cautious of outsiders, and fierce enemies of the island's taboo center.\n3. Avoid the central plateau at all costs. Even the Olman elders refuse to speak the name of the ruined city inside the volcano.'",
        },
        {
          id: "st-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Isle of Dread Overland Trek (North to South)",
          text: [
            "       N        ISLE OF DREAD — TREK TO FARSHORE      # = Gate",
            "       ^                                              ~ = Ocean/Mire",
            "   ~~~~~~~~~~~~~~~~~[D1 Wreck Beach]~~~~~~~~~~~~~~~~~ = = Wall",
            "                 +---------+---------+",
            "                 | D2 Castaway Camp  |",
            "                 +---------+---------+",
            "                           | (Jungle Trail)",
            "        +------------+-----+-------+------------+",
            "        | D6 Phanaton| D3-D5 Dino  | D7-D8 Fog  |",
            "        | Canopy     | Hunting Grd | Mire ~~~   |",
            "        +------------+-----+-------+------------+",
            "                           |",
            "   ==============[D9-D10 GREAT WALL #]===============",
            "                           |",
            "                 +---------+---------+",
            "                 | Tanaroa Village   | (Olman Allies)",
            "                 +---------+---------+",
            "                           |",
            "   ~~~~~~~~~~~~~~[FARSHORE COLONY]~~~~~~~~~~~~~~~~~~~",
            "  Legend: D1 Wreck | D3-D5 Dinos | D6 Phanatons | D9-D10 Wall",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Tides of Dread (Levels 9-11)
    // =========================================================================
    {
      title: "Tides of Dread",
      order: 5,
      levelRange: "9-11",
      location: "Isle of Dread",
      description:
        "Reunited with Lavinia Vanderboren at the beleaguered colony of Farshore, the heroes learn that the Crimson Fleet armada will arrive in weeks to raze the settlement. In a tense preparation sandbox, the party forges alliances with Olman tribes, fortifies the palisade, roots out traitors, and leads Farshore's desperate defense against the pirate siege.",
      sections: [
        {
          id: "st-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Council in the Governor's Hall",
          text: "Torchlight flickers over a hand-drawn map of Farshore pinned to a driftwood table. Lavinia stands beside veteran militia captains as rain drums on the palm-thatch roof. Out in the cove, the burned timbers of a pirate scout-boat still smolder at the waterline—a grim promise that the full Crimson Fleet will soon darken the horizon.",
        },
        {
          id: "st-ch5-s2",
          kind: "dm-notes",
          title: "Farshore Sandbox & Victory Points System (Areas F1–F6)",
          text: "Starting Level: 9. Track the colony's readiness using a simple Victory Points (VP) tally (target 12+ VP for a decisive defense; each completed mission awards 2–3 VP).\n- F1 (Farshore Palisade & Watchtowers): Repairing the timber wall, clearing firing lanes, and training militia (Athletics/Persuasion DC 15).\n- F2 (Harbor & Dockyard): Salvaging cannons from wrecked ships, raising chain booms across the bay, and refitting the Blue Nixie.\n- F3 (Governor's Hall & Chapel): Political tension simmers between Lavinia and rival councilor Manthalay Meravanchi, who secretly undermines defenses (Insight DC 15 uncovers his sabotage or covert messages to pirates).\n- F4–F6 (Colony Missions): Clear the haunted Tar Pits to harvest pitch for fire-arrows, broker a mutual-defense pact with the Olman chiefs of Tanaroa (requires honoring their customs or slaying a local terror-beast), and investigate a flooded Kopru shrine on a nearby islet where cultists stockpile Shadow Pearls.",
        },
        {
          id: "st-ch5-s3",
          kind: "dm-notes",
          title: "The Crimson Fleet Siege — Waves & Street Fighting",
          text: "When the countdown expires, a fleet of crimson-sailed galleons anchors outside the bay and launches landing barges under cannon fire and tropical storm squalls.\n- Wave 1 (Harbor Breach): Pirate skirmishers, bullywug tide-priests, and boarding brutes storm the docks while fire-ships drift toward the anchored colony vessels. Heroes who built the harbor chain boom slow the landing by 2 rounds.\n- Wave 2 (Palisade Assault): Siege ladders, black-powder sappers, and savage-mutated berserkers hammer the north gate. Olman allies (if recruited) flank the pirates from the tree line, turning the tide.\n- Wave 3 (The Shadow Pearl Threat): Pirate saboteurs attempt to detonate a live Shadow Pearl inside the town square to turn Farshore's colonists into frothing monsters—stopping the carrier before the pearl shatters is the top priority (Perception DC 15 to spot the glowing black orb).",
        },
        {
          id: "st-ch5-s4",
          kind: "dm-notes",
          title: "Vanthus's Return, Boss Tactics & Milestones",
          text: "At the climax of the siege, Vanthus Vanderboren—now warped by Abyssal patronage into a winged, half-fiend horror—leads the Crimson Fleet flagship assault directly onto Farshore's waterfront alongside elite pirate officers.\n- Boss Tactics: Vanthus combines aerial mobility, poisoned/fiendish rapier multiattacks, and darkness/unholy blight spells, focusing on Lavinia if she is exposed. He gloats about his demonic masters and fights viciously, teleporting or fleeing only if outmatched (or dying dramatically if pinned down—leaving his demonic soul to reform later in the Abyss).\n- Clues & Hook: Captured Crimson Fleet logs and a surviving officer's interrogation reveal that the Shadow Pearls are being harvested miles beneath the Isle of Dread, accessible via volcanic sea-caves guarded by a legendary dragon turtle.\n- Milestones: Advance to level 10 after completing the majority of Farshore's defense preparations; advance to level 11 upon breaking the Crimson Fleet siege.",
        },
        {
          id: "st-ch5-s5",
          kind: "handout",
          title: "Handout: Farshore Defense Ledger & Captured Signal Flag",
          text: "Lavinia's Readiness Checklist:\n- Timber Palisade & Watchtowers: Needs pitch from the Tar Pits and trained archers.\n- Harbor Defenses: Raise the iron anchor-chain across the cove mouth.\n- Olman Alliance: Send envoys to Tanaroa—their warriors know the jungle flanks.\n- Internal Security: Watch Councilor Meravanchi; someone has been signaling offshore ships at night.\n\nCaptured Pirate Captain's Orders:\n'Break Farshore before the moon wanes. Deliver any intact black pearls to the northern sea-caves—Emraag takes his tribute before the tunnel opens.'",
        },
        {
          id: "st-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Farshore Colony & Harbor Defenses",
          text: [
            "       N          FARSHORE COLONY DEFENSES            # = Gate",
            "       ^                                              = = Palisade",
            "   ===================[North Gate #]==================~ = Bay Water",
            "   =  +-----------+    +------------+   +----------+  = ! = Pitch Trap",
            "   =  | F1 Watch  |    | F3 Gov.    |   | Chapel & |  =",
            "   =  | Tower !   |    | Hall       |   | Armory   |  =",
            "   =  +-----------+    +-----+------+   +----------+  =",
            "   =                         |                        =",
            "   =           [Town Square — Pearl Ambush]           =",
            "   =                         |                        =",
            "   =================[Harbor Gate #]====================",
            "              +--------------+--------------+",
            "              | F2 Docks & Salvaged Cannons |",
            "              +------+---------------+------+",
            "   ~~~~~~~~~~~[Chain Boom]~~~~~~~~~~~[Blue Nixie]~~~~~~",
            "   ~~~~~~~~~~~~~ CRIMSON FLEET ARMADA ~~~~~~~~~~~~~~~~~",
            "  Legend: F1 Towers | F2 Docks/Boom | F3 Gov. Hall | Square Climax",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — The Lightless Depths (Levels 11-13)
    // =========================================================================
    {
      title: "The Lightless Depths",
      order: 6,
      levelRange: "11-13",
      location: "Isle of Dread Underdark",
      description:
        "Tracing the Shadow Pearls to their subterranean source, the heroes brave the northern sea-caves of Emraag the Glutton and plunge five miles beneath the Isle of Dread. In the lightless Underdark lies Golismorga—a cyclopean, drained aboleth city now occupied by Demogorgon's kopru servants who steep black pearls in pools of abyssal bile.",
      sections: [
        {
          id: "st-ch6-s1",
          kind: "read-aloud",
          title: "Scene: The Boiling Sea-Cave & The Sunken City",
          text: "Steam curls from a volcanic fissure where ocean surf vanishes into the island's roots. Miles below the jungle canopy, the lava tube widens into a cavern so vast your lights fail to touch the ceiling. Across a dry basin of salt-crusted stone rises a forest of crooked obsidian obelisks and petrified coral spires—the dead, dreaming metropolis of Golismorga.",
        },
        {
          id: "st-ch6-s2",
          kind: "dm-notes",
          title: "Emraag's Grotto & Descent into the Underdark (Areas U1–U4)",
          text: "Starting Level: 11. The only charted passage to the underworld runs through the volcanic sea-caves on the island's northern rim.\n- U1–U2 (Emraag's Lair): Home to Emraag the Glutton, an ancient, gargantuan dragon turtle whose shell is encrusted with shipwreck bronze. Smart parties can negotiate passage with lavish treasure, fresh meat, or flattery (Persuasion DC 17), whereas combat in his flooded grotto is brutal due to scalding steam breath and submerged terrain.\n- U3–U4 (The Lava Tubes & Troglodyte/Aberrant Galleries): Five miles of descending basalt tunnels heated by magma vents. Hazards include poisonous sulfur pockets (Constitution DC 15), collapsing bridges over thermal chasms, and ambushes by savage troglodytes, cloakers, and skum scouts patrolling the outer approaches to Golismorga.",
        },
        {
          id: "st-ch6-s3",
          kind: "dm-notes",
          title: "Golismorga — The Petrified Aboleth City (Areas M1–M6)",
          text: "Centuries ago, a primordial catastrophe drained Golismorga's subterranean sea, forcing its ancient aboleth rulers into calcified, statue-like hibernation while kopru cultists moved in.\n- M1–M2 (The Dry Docks & Petrified Towers): Eerie calcified barges and mucus-glazed causeways. Skum overseers and shambling fungal guardians patrol the plazas.\n- M3–M4 (The Slumbering Savant's Vault): One ancient Savant Aboleth remains half-awake in a hidden brine cistern, guarding luminous Star Gems and ancient lore. It despises the kopru squatters and may trade vital intelligence about the pearl-vats—or attempt to enslave the party (Wisdom DC 16) if it senses weakness.\n- M5–M6 (Kopru Nurseries & Black-Bile Cisterns): Amphibious, mind-dominating kopru priests and towering kopru behemoths tend bubbling vats of abyssal ichor where hundreds of immature Shadow Pearls mature.",
        },
        {
          id: "st-ch6-s4",
          kind: "dm-notes",
          title: "The Pearl Sanctum, Kopru Overlords & Milestones (Areas M7–M8)",
          text: "- M7–M8 (The Abyssal Conduit & High Priest's Ziggurat): At the heart of Golismorga stands a slick black pyramid built around a weeping planar crack bleeding raw Gaping Maw essence. A council of kopru high priests, skum bodyguards, and bound hezrou demons defends the vat-controls.\n- Boss Tactics: Kopru leaders prioritize mental domination (Wisdom DC 16–17) to turn heavy martial heroes against their allies while behemoths grapple and drag targets into the necrotic bile vats (acid/necrotic damage each round). Disrupting the four containment obelisks (Arcana DC 16 or structural damage) collapses the conduit and ruins the pearl batch.\n- Clues & Hook: Translating the kopru high priest's obsidian tablets reveals that Golismorga is only a nursery—the true activation foundry lies directly above on the Isle of Dread's taboo central plateau, in the ruined city of Thanaclan.\n- Milestones: Advance to level 12 upon bypassing Emraag and entering Golismorga; advance to level 13 upon destroying the black-bile pearl vats.",
        },
        {
          id: "st-ch6-s5",
          kind: "handout",
          title: "Handout: Translated Kopru Tablet — Shadow Pearl Dossier",
          text: "Etched on Polished Basalt (Deciphered from Abyssal/Undercommon):\n'The sleepers of Golismorga dream in stone while we harvest the brine of the Two-Headed Prince. Each pearl drinks the black bile for seven moons, then ascends to Thanaclan on the high plateau where Khala wakes the tide. When the Crimson Fleet carries a hundred pearls to the mainland ports, the world will drown in madness.'",
        },
        {
          id: "st-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Golismorga (Drained Aboleth City)",
          text: [
            "       N            GOLISMORGA UNDERDARK              # = Gate/Arch",
            "       ^                                              = = Causeway",
            "  +-----------+      +------------+     +----------+  ~ = Black Bile",
            "  | U1-U2     |      | M7-M8      |     | M3-M4    |  * = Rift/Vat",
            "  | Emraag's  |      | Pearl      |     | Savant   |",
            "  | Sea-Cave  |      | Ziggurat * |     | Aboleth  |",
            "  +-----+-----+      +-----#------+     +----+-----+",
            "        | (5 mi.)          |                 |",
            "  +-----+-----+      +-----+------+     +----+-----+",
            "  | U3-U4     #======# M5-M6 ~~~~ #=====# M1-M2    |",
            "  | Lava Tubes|      | Bile Vats  |     | Petrified|",
            "  | & Vents   |      | & Kopru    |     | Plazas   |",
            "  +-----------+      +------------+     +----------+",
            "  Legend: U1-U4 Descent | M1-M4 Aboleth Ruins | M5-M8 Kopru/Vats",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — City of Broken Idols (Levels 13-15)
    // =========================================================================
    {
      title: "City of Broken Idols",
      order: 7,
      levelRange: "13-15",
      location: "Thanaclan",
      description:
        "Ascending to the forbidden central plateau of the Isle of Dread, the heroes cross a steaming volcanic lake to Taboo Island and the ruined Olman metropolis of Thanaclan—ground zero of the original Savage Tide. Navigating cursed temples and shattered idols, they descend beneath the city to confront Khala the Two-Headed, an avatar of Demogorgon.",
      sections: [
        {
          id: "st-ch7-s1",
          kind: "read-aloud",
          title: "Scene: The Crater Lake & Taboo Island",
          text: "Through a rent in the volcanic caldera clouds, you look down upon a mirror-black crater lake steaming with sulfur. At its center rises Taboo Island, crowned by jagged stepped pyramids draped in scarlet creepers. Gigantic stone idols—their faces split into twin leering visages—lie toppled across flooded avenues where pale, weeping ghosts drift between the palms.",
        },
        {
          id: "st-ch7-s2",
          kind: "dm-notes",
          title: "Plateau Ascent, Taboo Lake & Outer Thanaclan (Areas C1–C5)",
          text: "Starting Level: 13. Olman guides refuse to step foot on the central plateau; the party must scale the basalt cliffs or fly across the rim.\n- C1–C2 (Crater Rim & Boiling Lake): Crossing to Taboo Island by raft or flight invites attacks from fiery/aquatic predators (dragon-turtles, giant plesiosaurs, or fiendish water elementals).\n- C3 (The Avenue of Broken Idols): Shattered colossi line the flooded causeway. History or Religion (DC 15) reveals how ancient Olman priests once accepted a 'gift' from the kopru—the first massive Shadow Pearl—which turned the entire city mad overnight.\n- C4–C5 (Drowned Plazas & Cursed Guardians): Haunted by undead Olman jaguar-warriors, demonic-warped gargoyles, and savage shadow-wraiths. A surviving spirit of an ancient Olman high priestess (Persuasion or Religion DC 16) begs the heroes to shatter the corrupted altar beneath the central pyramid and grants a blessing against Demogorgon's madness.",
        },
        {
          id: "st-ch7-s3",
          kind: "dm-notes",
          title: "The Sunken Ziggurat & Temple Traps (Areas Z1–Z6)",
          text: "The central pyramid sinks half-submerged into the caldera floor, descending into obsidian halls lit by sickly green flames.\n- Z1–Z2 (Hall of Twin Serpents): Twin-headed bronze doors require simultaneous activation of two opposing levers (Investigation DC 16 to notice the pressure-linked flame jets; Thieves' Tools DC 16 to disarm).\n- Z3–Z4 (The Gallery of Madness): Murals depict Demogorgon's two heads tearing apart the heavens. Staring directly at the pulsing glyph-stones forces a Wisdom save (DC 16) against brief confusion.\n- Z5–Z6 (Cult Barracks & Pearl Foundry): Demon-tainted Olman cultists, glabrezu overseers, and kopru attendants load finished Shadow Pearls into lead-lined shipping crates bound for Scuttlecove. Interrogation or ledgers confirm Admiral Harliss Javell's Crimson Fleet is already shipping pearls to the mainland—and that Lavinia Vanderboren has been targeted or abducted by Scuttlecove's agents.",
        },
        {
          id: "st-ch7-s4",
          kind: "dm-notes",
          title: "Khala the Two-Headed, Boss Tactics & Milestones (Area Z7)",
          text: "- Z7 (The Sanctum of the Broken Idol): A vast subterranean amphitheater ringed by lava channels and dominated by a towering, jagged obsidian altar. Here lurks Khala the Two-Headed—a terrifying multi-headed fiendish avatar/aspect of Demogorgon (use a legendary demon/hydra-hybrid with dual spellcasting/gaze actions and tentacle reach).\n- Boss Tactics: Khala splits its attention between two distinct personalities: one head unleashes hypnotic/insanity gazes (Wisdom DC 17) while the other hurls abyssal lightning and rends melee foes with necrotic tentacles. Minion cultists attempt to channel energy into the central pearl-cradle; breaking the cradle halts Khala's regeneration.\n- Aftermath & Hook: With Khala destroyed, the Isle of Dread's pearl foundry collapses into the magma. Returning to Farshore, the party learns the Crimson Fleet's main stockpile—and vital clues to Demogorgon's planar gate—lie in the depraved pirate city of Scuttlecove.\n- Milestones: Advance to level 14 upon breaching the Sunken Ziggurat; advance to level 15 upon slaying Khala and collapsing Thanaclan's foundry.",
        },
        {
          id: "st-ch7-s5",
          kind: "handout",
          title: "Handout: Translated Olman Stele — The Fall of Thanaclan",
          text: "Carved in Weathered Basalt at the Avenue of Broken Idols:\n'We raised golden towers to the sky and thought ourselves untouchable. From the dark waters beneath our roots came the finned ones bearing a pearl of midnight. When our kings broke its shell in the plaza, brothers devoured brothers and the lake boiled red. Seal the plateau. Speak not the name of the Two-Headed One, lest the tide rise again.'",
        },
        {
          id: "st-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — Thanaclan Ruins & Ziggurat of Khala",
          text: [
            "       N          THANACLAN & SUNKEN ZIGGURAT         # = Door",
            "       ^                                              = = Stairs",
            "  ~~~~~~~~~~~~~~~[C1-C2 Crater Lake]~~~~~~~~~~~~~~~~~ ~ = Lava/Water",
            "                 +---------+---------+",
            "                 | C3 Avenue of      |",
            "                 | Broken Idols      |",
            "                 +---------+---------+",
            "                           |",
            "        +------------+-----+-------+------------+",
            "        | C4 Drowned | Z1-Z2 Twin  | C5 Olman   |",
            "        | Plaza      # Serpent Gate# Spirit     |",
            "        +------------+-----+-------+------------+",
            "                           | (Descend =)",
            "        +------------+-----+-------+------------+",
            "        | Z3-Z4 Hall | Z5-Z6 Pearl | ~~~ Lava   |",
            "        | of Madness # Foundry     | ~~~ Trench |",
            "        +------------+-----+-------+------------+",
            "                           |",
            "                 +---------+---------+",
            "                 | Z7 Sanctum of     |",
            "                 | Khala (Boss) ~~~  |",
            "                 +-------------------+",
            "  Legend: C1-C5 Surface Ruins | Z1-Z6 Ziggurat | Z7 Khala Sanctum",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 8 — Serpents of Scuttlecove (Levels 15-16)
    // =========================================================================
    {
      title: "Serpents of Scuttlecove",
      order: 8,
      levelRange: "15-16",
      location: "Scuttlecove",
      description:
        "Sailing the Sea Wyvern directly into the notorious pirate metropolis of Scuttlecove, the heroes infiltrate a lawless hive of slavers, cannibals, yuan-ti syndicates, and demon-worshipers. Pitting rival pirate lords against one another, they strike at the Crimson Fleet's flagship Harbinger and uncover the planar route into Demogorgon's Abyssal realm.",
      sections: [
        {
          id: "st-ch8-s1",
          kind: "read-aloud",
          title: "Scene: Entering the Harbor of Skulls",
          text: "Lanterns of green whale-oil sway from gibbets lining the jagged sea-stacks of Scuttlecove. Beneath a choking haze of cookfire smoke and harbor rot, rickety wooden tenements cling to black cliffs like barnacles. Down in the crowded anchorage, scores of crimson-sailed warships bob beside slaver hulks, dominated by a massive, iron-prowed flagship draped in chains.",
        },
        {
          id: "st-ch8-s2",
          kind: "dm-notes",
          title: "Scuttlecove Underbelly, Factions & Infiltration (Areas P1–P5)",
          text: "Starting Level: 15. Open warfare against an entire pirate city is suicidal; reward disguises, bribery, and playing factions against each other (Deception, Stealth, or Persuasion DC 16–18).\n- P1 (The Blood Docks): Controlled by rival press-gangs and Crimson Fleet lookouts. Docking the Sea Wyvern under false colors requires a convincing cover story or a hefty bribe to the harbormaster.\n- P2 (The Fleshmarkets & Tavern Quarter): A wretched bazaar where information flows as freely as cheap rum. Potential uneasy allies include disgruntled pirate captains who resent Admiral Harliss Javell's growing obsession with demons and Shadow Pearls.\n- P3–P5 (The Serpent Quarter & Undercity): Ruled by a cabal of yuan-ti abominations, sea hags, and cannibal cultists who broker slaves and abyssal relics. Raiding their subterranean vaults or cutting a ruthless deal reveals the location of the Crimson Fleet's pearl warehouse and the secret entrance to the Temple of Demogorgon.",
        },
        {
          id: "st-ch8-s3",
          kind: "dm-notes",
          title: "The Flagship Harbinger & The Crimson Fleet Citadel (Areas P6–P8)",
          text: "- P6 (The Harbinger): A colossal, battle-scarred warship moored in the inner cove, crewed by elite pirate veterans, tiefling swashbucklers, and bound vrock/hezrou demons. Aboard her lower decks, the party can sabotage the Shadow Pearl cargo before it sails for the civilized ports and rescue any captives (including Lavinia's captured scouts or hostages).\n- P7–P8 (The Temple of the Twin Serpents): Carved into the sea-cliff overlooking the harbor, this hidden fane serves as Scuttlecove's nerve center for the Savage Tide. Trapped walkways over shark-infested sea-wells (Perception DC 16, Thieves' Tools DC 17) lead to a glowing blood-brine portal linked directly to the River Styx.",
        },
        {
          id: "st-ch8-s4",
          kind: "dm-notes",
          title: "Admiral Harliss Javell, Boss Tactics & Milestones",
          text: "Whether cornered aboard the Harbinger or inside the cliffside Temple, Admiral Harliss Javell (a ruthless pirate queen/half-fiend commander—or aided by her demonic patron's marilith emissary) fights to preserve her fleet.\n- Boss Tactics: Harliss is a lethal dual-wielding duelist who uses ship rigging, powder-keg hazards, and demonic allies to divide the party. If outmatched and convinced that Demogorgon's Savage Tide will destroy even Scuttlecove, she may surprisingly bargain for her life—handing over the planar navigation chart and the key to sailing the River Styx.\n- Clues & Hook: The temple's Abyssal charts confirm that Demogorgon himself is preparing a cosmic convergence in his home layer, the Gaping Maw, to flood the Material Plane with a single apocalyptic Savage Tide. The only way to stop it is to sail directly into the Abyss.\n- Milestones: Advance to level 16 upon crippling the Crimson Fleet in Scuttlecove and securing the planar passage into the Abyss.",
        },
        {
          id: "st-ch8-s5",
          kind: "handout",
          title: "Handout: Crimson Fleet Admiralty Orders & Styx Chart",
          text: "Sealed Orders Found in Harliss Javell's Cabin:\n'Hold the remaining pearls aboard the Harbinger until the Abyssal alignment peaks. The emissaries from Abysm promise us empires of ash once the civilized ports fall—yet their eyes burn with the same madness that ruined Kraken's Cove. Keep the planar rudder-rune locked in my strongbox; if the Prince of Demons turns on us, we run.'",
        },
        {
          id: "st-ch8-map",
          kind: "dm-notes",
          title: "ASCII Map — Scuttlecove Harbor, Harbinger & Cliff Temple",
          text: [
            "       N          SCUTTLECOVE HARBOR & TEMPLE         # = Gate/Door",
            "       ^                                              = = Cliff Stair",
            "  +-----------+      +------------+     +----------+  ~ = Harbor Sea",
            "  | P7-P8     |      | P3-P5      |     | P2 Flesh |  * = Styx Rift",
            "  | Demogorgon#======# Serpent    #-----# Markets  |",
            "  | Temple *  |      | Undercity  |     | & Taverns|",
            "  +-----+-----+      +------------+     +----+-----+",
            "        | (Sea-Cliff)                        |",
            "  ~~~~~~~~~~~~~~~~~~~~+------------+---------+-----+",
            "  ~~~~+-----------+~~~| P1 Blood   |  [Sea Wyvern] |",
            "  ~~~~| P6        |~~~| Docks      |  (Disguised)  |",
            "  ~~~~| HARBINGER |~~~+------------+---------------+",
            "  ~~~~| (Flagship)|~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "  ~~~~+-----------+~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "  Legend: P1-P5 City Wards | P6 Harbinger | P7-P8 Temple & Rift *",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 9 — Into the Maw (Levels 16-17)
    // =========================================================================
    {
      title: "Into the Maw",
      order: 9,
      levelRange: "16-17",
      location: "Abyss",
      description:
        "Sailing the pitch-black currents of the River Styx into the 88th layer of the Abyss—the Gaping Maw—the heroes enter Demogorgon's brine-choked domain. Navigating warring fiendish factions with the aid of a disguised succubus spy, they infiltrate an iron Abyssal prison-fortress to sabotage the Savage Tide's logistics and learn the secret of Demogorgon's estranged consort.",
      sections: [
        {
          id: "st-ch9-s1",
          kind: "read-aloud",
          title: "Scene: Landfall on the Brine-Choked Abyss",
          text: "The sky splits into bruised violet clouds streaked with green lightning as your vessel slides off the memory-stealing waters of the River Styx into a boiling, salt-crusted sea. Jagged spires of weeping iron jut from black tidal flats, and in the distance two impossibly tall, serpentine towers coil skyward like twin fangs—the distant silhouette of Abysm.",
        },
        {
          id: "st-ch9-s2",
          kind: "dm-notes",
          title: "Styx Landing, Faction Politics & Lynnara (Areas M1–M4)",
          text: "Starting Level: 16. Remind players of the River Styx hazard: direct contact with Styx water forces an Intelligence save (DC 18) or inflicts severe amnesia (feeblemind-like memory loss).\n- M1–M2 (The Salt-Flat Anchorage & Demon-Port): A chaotic shore market where yugoloth ferrymen, hezrou raiders, and marilith slavers trade souls and weapons. Direct combat draws overwhelming hordes; disguises, illusions, and planar bravado (Deception or Intimidation DC 17) keep the party moving.\n- Key NPC — Lynnara: A sharp-tongued succubus spy posing as a mortal/tiefling merchant (secretly serving rival demon lord Malcanthet). She approaches the party with a pragmatic bargain: Demogorgon's own minions are split into two jealous camps—those loyal to his left head (Aameul) and those loyal to his right (Hethradiah). Exploiting that schism is the key to infiltrating the nearby prison-fortress.",
        },
        {
          id: "st-ch9-s3",
          kind: "dm-notes",
          title: "The Maw of Malice — Abyssal Prison-Fortress (Areas M5–M9)",
          text: "Rising from a reef of fused bones, the Maw of Malice processes souls and Shadow Pearl reagents for Demogorgon's grand ritual.\n- M5–M6 (Outer Iron Curtain & Torture Galleries): Guarded by nalfeshnee inquisitors, glabrezu wardens, and iron-chained barlguras. Clever heroes can provoke a bloody brawl between Aameul's and Hethradiah's guards using forged orders or Lynnara's rumors (Deception DC 18).\n- M7–M8 (The Soul-Siphon Foundry & Prisoner Cells): Destroying the abyssal soul-furnaces disrupts Demogorgon's pearl supply and frees several planar captives—including an imprisoned celestial or archmage who provides crucial planar transit aid.\n- M9 (The Warden's Spire): Houses the fortress commander, a ruthless marilith general (or balor-lieutenant) who guards the fortress's Abyssal intelligence archive.",
        },
        {
          id: "st-ch9-s4",
          kind: "dm-notes",
          title: "Fortress Climax, Boss Tactics & Milestones",
          text: "- Boss Tactics (The Marilith Warden & Glabrezu Guard): The warden uses six-blade multiattacks, reactive parries, and teleportation to pin down arcane casters while her glabrezu guards cast darkness and power word stun. Triggering the faction riot beforehand strips away her reinforcements.\n- Crucial Lore Discovery: In the warden's archive—and confirmed by Lynnara—the party learns that Demogorgon's greatest weakness is known to only one being: Shami-Amourae, his former consort and the Lady of Delights, whom Demogorgon stripped of power and sealed inside the inescapable 73rd layer of the Abyss—the Wells of Darkness.\n- Milestones: Advance to level 17 upon sabotaging the Maw of Malice and securing the planar coordinates to the Wells of Darkness.",
        },
        {
          id: "st-ch9-s5",
          kind: "handout",
          title: "Handout: Lynnara's Coded Styx Note & Faction Dossier",
          text: "Written in Disappearing Brimstone Ink:\n'Remember two rules in the Gaping Maw: never touch the Styx, and never assume Demogorgon's left hand agrees with his right. Aameul craves cunning dominion; Hethradiah craves raw ruin. Whisper that one faction is hoarding pearls from the other, and the fortress will tear itself apart for you. When you finish, find the key to the 73rd layer—the Lady in the Well knows how to break the Prince.'",
        },
        {
          id: "st-ch9-map",
          kind: "dm-notes",
          title: "ASCII Map — Gaping Maw & Prison-Fortress (Maw of Malice)",
          text: [
            "       N        MAW OF MALICE (GAPING MAW)            # = Iron Gate",
            "       ^                                              = = Bridge",
            "  +-----------+      +------------+     +----------+  ~ = Styx/Brine",
            "  | M9 Warden |      | M7-M8 Soul |     | Captive  |  ! = Ward",
            "  | Spire     #======# Foundry !  #-----# Cells    |",
            "  | (Marilith)|      +-----+------+     +----------+",
            "  +-----------+            |",
            "                     +-----+------+     +----------+",
            "                     | M5-M6 Iron #-----# Guard    |",
            "                     | Curtain    |     | Barracks |",
            "                     +-----+------+     +----------+",
            "                           | === (Bone Causeway)",
            "  ~~~~~~~~~~~~~~~~~~~+-----+------+~~~~~~~~~~~~~~~~~~",
            "  ~~~ River Styx ~~~~| M1-M2 Port |   [Lynnara's]   ~",
            "  ~~~~~~~~~~~~~~~~~~~| Anchorage  |   [Safehouse]   ~",
            "                     +------------+~~~~~~~~~~~~~~~~~~",
            "  Legend: M1-M2 Styx Port | M5-M8 Fortress | M9 Warden & Archive",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 10 — Wells of Darkness (Levels 18-19)
    // =========================================================================
    {
      title: "Wells of Darkness",
      order: 10,
      levelRange: "18-19",
      location: "Wells of Darkness, Abyss",
      description:
        "Venturing to the 73rd layer of the Abyss—the inescapable Wells of Darkness—the heroes traverse a howling plain of obsidian oubliettes where fallen demon lords and ancient horrors languish in eternal bondage. Outwitting monstrous wardens and resisting whispered temptations, they breach the sealed pit of Shami-Amourae to bargain for the secret of Demogorgon's twin minds.",
      sections: [
        {
          id: "st-ch10-s1",
          kind: "read-aloud",
          title: "Scene: The Plain of Endless Oubliettes",
          text: "A windless twilight hangs over a cracked expanse of black glass stretching to the horizon. Dotted across the basalt plain yawn hundreds of circular wells, each rimmed with weeping iron chains and sealed by trembling curtains of violet mist. From the depths rises a chorus of ancient voices—begging, cursing, and promising kingdoms to anyone foolish enough to cut a lock.",
        },
        {
          id: "st-ch10-s2",
          kind: "dm-notes",
          title: "The Obsidian Plain, Soul-Mists & Other Prisoners (Areas W1–W4)",
          text: "Starting Level: 18. The Wells of Darkness are a legendary Abyssal prison overseen by shadowy jailers and the lingering planar will of the vanished demon lord Ahazu the Seizer.\n- Regional Hazard (Imprisonment Aura): Teleportation magic into or out of individual wells fails unless the well's specific anchor-sigils are disrupted (Arcana DC 19).\n- W1–W2 (The Gate of Chains & Patrols): Fiendish wardens (balors, mariliths, and soul-draining shadow fiends) sweep the plain. Stealth or planar disguise (DC 18) avoids draining attrition fights.\n- W3–W4 (The Whispering Wells): Passing near other pits exposes the party to desperate bargains from trapped entities—ancient obyriths, fallen angels, and forgotten demon princes. Each offers potent boons or shortcuts in exchange for loosening their seals (Insight DC 18 reveals catastrophic strings attached).",
        },
        {
          id: "st-ch10-s3",
          kind: "dm-notes",
          title: "The Oubliette of Shami-Amourae & Warden Gauntlet (Areas W5–W8)",
          text: "Shami-Amourae's prison is one of the deepest, most heavily warded wells on the layer—a vertical shaft descending through inverted marble palaces into a shimmering cage of obsidian mirrors.\n- W5–W6 (The Mirror Galleries & Jailer's Bastion): Guarded by a coalition of Demogorgon's spies (who monitor the well to ensure she never escapes) and the layer's neutral wardens (nycaloths, ultroloths, and iron golems). Navigating the mirror maze requires Investigation DC 18 to avoid illusory abyssal drops.\n- W7 (The Three Anchor-Locks): Three massive planar chain-engines bind Shami-Amourae's cell. Breaking or disabling each lock requires a mix of high-level abjuration (Dispel Magic/Arcana DC 19) and defeating its bound fiendish guardian.\n- W8 (The Inner Cage): Shami-Amourae—the radiant, terrifying Lady of Delights—lounges atop a throne of shattered mirrors, weakened yet brimming with abyssal cunning.",
        },
        {
          id: "st-ch10-s4",
          kind: "dm-notes",
          title: "Freeing Shami-Amourae, Boss Tactics & Milestones",
          text: "Releasing Shami-Amourae triggers an immediate containment alarm, summoning the Chief Warden (an empowered balor or ancient fiendish jailer) and Demogorgon's ambush squad to reseal the well.\n- Boss Tactics: Fight a desperate defense inside the mirror chamber while Shami-Amourae regains her strength. The Chief Warden tries to banish or grapple heroes into adjacent empty wells while blasting the room with necrotic fire; Shami-Amourae aids the party with enchantment/charm disruptions once freed.\n- The Secret of the Two Heads: In gratitude (and burning for vengeance against Demogorgon), Shami-Amourae reveals that Demogorgon's Savage Tide ritual requires both heads—Aameul and Hethradiah—to achieve temporary harmonic fusion. By invoking their secret true-names and wielding a ritual counter-strike during the climax, the heroes can shatter that unity and turn the Prince of Demons against himself. She also warns that mortals alone cannot breach the Gaping Maw's armies: they must forge an Abyssal Coalition.\n- Milestones: Advance to level 19 upon freeing Shami-Amourae and escaping the Wells of Darkness.",
        },
        {
          id: "st-ch10-s5",
          kind: "handout",
          title: "Handout: Shami-Amourae's Secret & The Price of Vengeance",
          text: "Whispered Covenant of the Lady of Delights:\n'Demogorgon's strength is his curse: two minds locked in one flesh, each loathing the other. His Savage Tide is not merely a plague for your world—it is a crucible meant to burn away his division and ascend him to true godhood. Strike his rift with the words I give you, and Aameul will choke Hethradiah even as your blades fall. Now go to Malcanthet, Orcus, Graz'zt, and the Witch-Queen—none of them can afford to let him win.'",
        },
        {
          id: "st-ch10-map",
          kind: "dm-notes",
          title: "ASCII Map — The Wells of Darkness (Shami-Amourae's Pit)",
          text: [
            "       N        WELLS OF DARKNESS — OUBLIETTE         # = Seal/Gate",
            "       ^                                              = = Chain Lift",
            "  +-----------+      +------------+     +----------+  ! = Planar Ward",
            "  | W1 Gate   |      | W3-W4      |     | Empty    |  * = Lock Engine",
            "  | of Chains +------+ Whispering +-----+ Wells    |",
            "  +-----------+      | Wells !    |     +----------+",
            "                     +-----+------+",
            "                           | (Descend =)",
            "  +-----------+      +-----+------+     +----------+",
            "  | W7 Lock * #------# W5-W6      #-----# W7 Lock *|",
            "  | (West)    |      | Mirror     |     | (East)   |",
            "  +-----------+      | Galleries  |     +----------+",
            "                     +-----+------+",
            "                           |",
            "                     +-----+------+",
            "                     | W8 Inner   | (Shami-Amourae",
            "                     | Cage *     |  & Warden Boss)",
            "                     +------------+",
            "  Legend: W1-W4 Plain | W5-W6 Mirrors | W7 Locks | W8 Inner Cage",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 11 — Enemies of My Enemy (Levels 19-20)
    // =========================================================================
    {
      title: "Enemies of My Enemy",
      order: 11,
      levelRange: "19-20",
      location: "Abyss",
      description:
        "Armed with Shami-Amourae's secret, the heroes embark on a desperate planar diplomacy tour across the Abyss, Hades, and Arborea to assemble an unthinkable coalition. Bargaining with Malcanthet, Orcus, Graz'zt, Iggwilv, and celestial champions, they must survive deadly tests, double-crosses, and Demogorgon's retaliatory assassins to muster an army.",
      sections: [
        {
          id: "st-ch11-s1",
          kind: "read-aloud",
          title: "Scene: Summons to the Courts of Ruin",
          text: "A silver tuning fork vibrates in your palm as planar light tears open the sky. Before you lie roads no mortal hero was ever meant to walk: the perfumed ivory spires of Shendilavri, the bone-choked glaciers of Thanatos, the obsidian palaces of Azzagrat, and the storm-wreathed tower of the Witch-Queen. To stop the Prince of Demons, you must make common cause with his deadliest rivals.",
        },
        {
          id: "st-ch11-s2",
          kind: "dm-notes",
          title: "Courting the Demon Lords — Malcanthet, Orcus & Graz'zt (Areas E1–E3)",
          text: "Starting Level: 19. Run this chapter as a high-stakes planar diplomacy and mini-quest hub. Each ally secured adds decisive military weight to the Chapter 12 assault.\n- E1 (Shendilavri — Malcanthet, Queen of Succubi): Already backed the heroes indirectly via Lynnara. She pledges her demonic legions and spy network if the party eliminates a traitorous marilith rival or swears not to interfere with her post-war claim to Shami-Amourae's legacy (Persuasion or Insight DC 19).\n- E2 (Thanatos — Orcus, Prince of Undeath): Demands blood and dominance. To win his undead fleets, the heroes must prove their strength in his frozen coliseum against a dracolich/death knight champion or recover a stolen bone-relic from Demogorgon's border raiders.\n- E3 (Azzagrat — Graz'zt, the Dark Prince): Urbane, treacherous, and obsessed with elegance. He agrees to commit his triple-realm armies only if the party brokers a tense truce with his estranged former lover Iggwilv—or survives a lethal banquet-hall assassination attempt staged to test their worth.",
        },
        {
          id: "st-ch11-s3",
          kind: "dm-notes",
          title: "Iggwilv, Celestial Allies & The Staging Reach (Areas E4–E6)",
          text: "- E4 (Iggwilv, the Witch-Queen): Dwelling in a hidden planar demesne, the legendary archmage possesses the deepest arcane dossier on Demogorgon's true nature. Winning her backing (Arcana or Persuasion DC 19, plus trading a rare abyssal tome or planar favor) yields her tactical grimoire and planar warding spells for the final battle.\n- E5 (Arborea & Hades — Eladrin & Yugoloth Mercenaries): Good-aligned parties can also recruit celestial eladrin sky-ships from Arborea (who agree to strike the Gaping Maw to protect the Material Plane) or buy off Charon's Styx ferrymen in Hades so the coalition fleet crosses unhindered.\n- E6 (The Coalition War-Camp): At a neutral planar staging ground, the heroes must keep these mutually loathing factions from slaughtering each other before the portals open (group Persuasion/Intimidation DC 19).",
        },
        {
          id: "st-ch11-s4",
          kind: "dm-notes",
          title: "Demogorgon's Retaliation, Vanthus's Final Stand & Milestones",
          text: "Before the coalition launches, Demogorgon strikes back—sending an elite Abyssal kill-team into the war-camp led by a fully transformed, demonic Vanthus Vanderboren (now a towering death-knight/balor-touched warlord burning with hatred for the party and Lavinia).\n- Boss Tactics: Vanthus targets the party's spellcasters while shadow demons and goristro brutes try to assassinate key coalition envoys (like Lynnara or an eladrin commander). Defeating Vanthus once and for all in the Abyss permanently destroys his fiendish essence, closing his personal arc from Chapter 1.\n- Final Preparations: With the assassination foiled, the coalition war-horns sound and planar rifts tear open directly over the Gaping Maw.\n- Milestone: Advance to level 20 as the Abyssal Coalition launches its grand invasion of Demogorgon's realm.",
        },
        {
          id: "st-ch11-s5",
          kind: "handout",
          title: "Handout: The Abyssal Coalition Accord",
          text: "Inscribed on Unburnable Vellum (Signed in Ichor, Frost, and Starlight):\n'1. The signatories pledge fleets and champions to break the Savage Tide and overthrow Demogorgon in the Gaping Maw.\n2. No signatory shall strike another's forces until the Twin Towers of Abysm fall.\n3. The mortal champions who forged this pact shall hold the vanguard into Wat Dagon.\n—Witnessed by Malcanthet, Orcus, Graz'zt, Iggwilv, and the Court of Arborea.'",
        },
        {
          id: "st-ch11-map",
          kind: "dm-notes",
          title: "ASCII Map — Coalition Staging Reach & Planar Portals",
          text: [
            "       N        COALITION STAGING REACH               # = Ward Gate",
            "       ^                                              * = Planar Rift",
            "  +-----------+      +------------+     +----------+  ! = Ambush",
            "  | E1 Portal |      | E5 Arborea |     | E2 Portal|",
            "  |Shendilavri|      | Eladrin *  |     | Thanatos |",
            "  | (Malcan.)*|      +-----+------+     | (Orcus) *|",
            "  +-----+-----+            |            +----+-----+",
            "        |            +-----+------+          |",
            "        +------------# E6 War-Camp#----------+",
            "                     | Command !  |",
            "                     | (Vanthus)  |",
            "        +------------#-----+------#----------+",
            "        |                  |                 |",
            "  +-----+-----+      +-----+------+     +----+-----+",
            "  | E3 Portal |      | GRAND RIFT |     | E4 Portal|",
            "  | Azzagrat *|      | TO GAPING  |     | Iggwilv *|",
            "  | (Graz'zt) |      | MAW ***    |     | Demesne  |",
            "  +-----------+      +------------+     +----------+",
            "  Legend: E1-E5 Ally Portals | E6 War-Camp Ambush | South -> Maw",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 12 — Prince of Demons (Level 20)
    // =========================================================================
    {
      title: "Prince of Demons",
      order: 12,
      levelRange: "20",
      location: "Gaping Maw, Abyss",
      description:
        "At the climax of the campaign, the Abyssal Coalition storms the Gaping Maw in a cataclysmic clash of planar armies. While demon lords and celestials lock horns with Demogorgon's hordes across the boiling brine, the heroes breach the sunken obyrith citadel of Wat Dagon and the twin towers of Abysm to shatter the Savage Tide and slay the Prince of Demons.",
      sections: [
        {
          id: "st-ch12-s1",
          kind: "read-aloud",
          title: "Scene: War Over the Gaping Maw",
          text: "The violet heavens tear open as bone-galleons, eladrin sky-barges, and legions of winged fiends plunge toward the boiling sea below. Thunder rolls off the twin spiraling spires of Abysm, where a colossal storm of black pearl-light swirls around the sunken obsidian terraces of Wat Dagon. At the eye of the tempest, two monstrous simian heads roar in unison—shaking the very bedrock of the Abyss.",
        },
        {
          id: "st-ch12-s2",
          kind: "dm-notes",
          title: "The Outer Assault & Breaching Wat Dagon (Areas D1–D4)",
          text: "Starting Level: 20. Let the players feel the payoff of every alliance forged in Chapter 11—coalition armies absorb the bulk of Demogorgon's outer legions, opening a narrow spearhead directly to the citadel.\n- D1 (The Boiling Causeway): Navigating through falling debris, abyssal lightning, and desperate waves of hezrou and marilith defenders while coalition champions clear the flanks.\n- D2–D3 (Wat Dagon — The Sunken Obyrith Temple): An ancient aquatic cathedral built in pact with Dagon, Prince of the Dark Depths. Flooded corridors, crushing pressure wards (Constitution DC 19), and Dagon's aquatic aberrations (kraken-spawn and elder aboleth-thralls) guard the outer conduit feeding the Savage Tide.\n- D4 (The Master Pearl Array): A glowing ring of giant Shadow Pearls channels abyssal madness toward the Material Plane. Shattering the focal crystals (Arcana DC 20 or sustained radiant/force damage) stops the planar flood and forces Demogorgon to confront the heroes personally.",
        },
        {
          id: "st-ch12-s3",
          kind: "dm-notes",
          title: "The Twin Towers of Abysm & Inner Guard (Areas D5–D7)",
          text: "Ascending from Wat Dagon into Demogorgon's iconic twin serpentine towers—one ruled by Aameul's cold cunning, the other by Hethradiah's feral wrath.\n- D5 (Tower of Aameul — Left Spire): Filled with illusory labyrinths, psychic traps (Intelligence DC 19), and scheming spellcaster fiends.\n- D6 (Tower of Hethradiah — Right Spire): Slick with blood, iron spikes, and berserk goristros.\n- D7 (The Bridge of Twins & Ibieahl): Connecting the upper spires hangs a bridge of fused spine-bone guarded by Demogorgon's desperate demonic daughter, Ibieahl (an empowered marilith/cambion archfiend seeking her father's approval), and a balor bodyguard. Defeating or bypassing her opens the grand sanctum crown.",
        },
        {
          id: "st-ch12-s4",
          kind: "dm-notes",
          title: "Demogorgon, Prince of Demons — Final Boss Tactics & Epilogue",
          text: "Atop the storm-lashed Crown of Abysm stands Demogorgon, Prince of Demons (CR 26+ legendary fiend).\n- Phase 1 (United Fury): Demogorgon opens with devastating gaze attacks (Beguiling/Hypnotic Gaze, Insanity Gaze; Wisdom DC 21–23), tentacle multiattacks that drain max HP, and Abyssal lair actions (erupting brine geysers, psychic shockwaves, summoning lesser demons).\n- Phase 2 (Exploiting Shami-Amourae's Secret): When a hero invokes Shami-Amourae's true-name counter-ritual (Action + Arcana/Religion DC 19 or using Iggwilv's grimoire), the fragile harmony between Aameul and Hethradiah fractures! For 2–3 rounds (or whenever he fails a Wisdom save), the two heads snarl and snap at each other, denying his lair actions or imposing disadvantage on his attacks and saves.\n- Phase 3 (Death Throes & Victory): Slaying Demogorgon in his own layer permanently destroys him (at least for an age), shattering the Savage Tide forever. As Abysm collapses and rival demon lords scramble to claim the throne, coalition portals whisk the victorious heroes back to Farshore and Sasserine as legends of the multiverse.",
        },
        {
          id: "st-ch12-s5",
          kind: "handout",
          title: "Handout: Iggwilv's Tactical Grimoire — Slaying the Prince",
          text: "Final Page of Iggwilv's Iron-Bound Folio:\n'1. Break the Master Pearl Array in Wat Dagon first—if the Tide crests, his regeneration becomes unstoppable.\n2. Shield your minds before ascending the Twin Towers; his gazes turn the bravest paladin into a gibbering thrall.\n3. Speak Shami-Amourae's twin-names when he is bloodied. Remind Aameul that Hethradiah drags him to ruin, and strike while the Prince fights himself.'",
        },
        {
          id: "st-ch12-map",
          kind: "dm-notes",
          title: "ASCII Map — Wat Dagon & The Twin Towers of Abysm",
          text: [
            "       N         WAT DAGON & ABYSM SANCTUM            # = Gate",
            "       ^                                              = = Bridge",
            "                 +-------------------+                ~ = Brine Sea",
            "                 | CROWN OF ABYSM    |                * = Pearl Array",
            "                 | DEMOGORGON (BOSS) |",
            "                 +---+-----------+---+",
            "                     |           |",
            "  +-----------+  +---+----+ +----+---+  +-----------+",
            "  | D5 Tower  |  | D7 Bridge of Twins|  | D6 Tower  |",
            "  | of Aameul +--+ (Ibieahl Guard)   +--+Hethradiah |",
            "  +-----+-----+  +-------------------+  +-----+-----+",
            "        |                                     |",
            "        +------------+-----------+------------+",
            "                     | (Ascend =)|",
            "              +------+-----------+------+",
            "              | D4 Master Pearl Array * |",
            "              +------------+------------+",
            "                           |",
            "  ~~~~~~~~~~~~+------------+------------+~~~~~~~~~~~~",
            "  ~~~ Brine ~~| D2-D3 Wat Dagon Temple  |~~ Brine ~~~",
            "  ~~~~~~~~~~~~+------------+------------+~~~~~~~~~~~~",
            "                           | === [D1 Coalition Breach]",
            "  Legend: D1-D4 Wat Dagon | D5-D7 Twin Towers | Crown = Demogorgon",
          ].join("\n"),
        },
      ],
    },
  ];
}
