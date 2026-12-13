import type { TemplateChapter } from "../../types";

/**
 * Full 8-chapter DM guide structure for Ghosts of Saltmarsh (GoS).
 * Preserves exact canonical order (1-8), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function gosChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Saltmarsh (Level 1)
    // =========================================================================
    {
      title: "Saltmarsh",
      order: 1,
      levelRange: "1",
      location: "Saltmarsh",
      description:
        "A windswept fishing and smuggling port on the Azure Sea caught between Keoland's royal expansion and fierce local independence. The town serves as the campaign's home base, political powder keg, and staging harbor for maritime expeditions.",
      sections: [
        {
          id: "gos-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Salt Spray and Harbor Bells",
          text: "Gulls wheel over weathered timber piers as the morning tide rolls up the Kingfisher River. Tar-caulked fishing smacks bob beside a royal Keoish cutter flying crimson pennants, while salt-stained dockhands haul herring crates past chalk-marked stone taverns and the booming hammer of a dwarven smithy.",
        },
        {
          id: "gos-ch1-s2",
          kind: "dm-notes",
          title: "Campaign Hub, Factions & Political Balance",
          text: "Saltmarsh (population ~5,000) is split into three competing political currents that drive downtime intrigue between seafaring chapters:\n- Traditionalists: Locals who rely on fishing, salvage, and quiet smuggling. They resent Keoish taxes, military patrols, and the new dwarven mine.\n- Loyalists: Crown-backed newcomers and veterans who want Saltmarsh fortified as a legitimate royal port capable of resisting the Sea Princes and coastal monsters.\n- Scarlet Brotherhood (Hidden): A ruthless, xenophobic cabal infiltrating Saltmarsh from within, working to inflame tensions between Loyalists and Traditionalists until both collapse.\n\nDM Tip: Track which councilors the party impresses after each adventure; council favors grant ship upgrades, legal salvage letters, or black-market access.",
        },
        {
          id: "gos-ch1-s3",
          kind: "dm-notes",
          title: "The Saltmarsh Town Council & Hidden Agents",
          text: "- Eda Oweland (Traditionalist, Senior Councilor): Gruff fishing-fleet matriarch who distrusts royal overseers and dwarven miners alike. Honest, fiercely protective of local sailors.\n- Gellan Primewater (Traditionalist, Secret Smuggler Lord): Flamboyant, generous merchant magnate who throws lavish feasts while secretly bankrolling local smuggling rings to dodge Crown tariffs.\n- Eliander Fireborn (Loyalist, Guard Captain): Retired Keoish veteran and scholar with an extensive library. Commands the town guard and pushes for strict law and coastal defense.\n- Manistrad Copperlocks (Loyalist, Mining Chief): Pragmatic dwarven administrator of the Crown-chartered silver mine east of town; clashes regularly with Eda Oweland.\n- Anders Solmor (Swing Vote): Idealistic young heir to a major trading house who hates slavers and pirates. Unbeknownst to him, his trusted elven butler Skerrin Wavechaser is a lethal Scarlet Brotherhood assassin steering Anders's votes from the shadows.",
        },
        {
          id: "gos-ch1-s4",
          kind: "handout",
          title: "Handout: Saltmarsh Dockside Rumors & Notices",
          text: "Posted on the Mariner's Guildhall Board:\n1. Haunted House Bounty: The old alchemist's cliffside manor four miles east of town shows eerie lights at night. Council inquiry open to bold investigators.\n2. Royal Mine Hiring: Manistrad Copperlocks seeks escorts for supply wagons traveling the eastern road.\n3. Missing Fishing Boats: Two skiffs failed to return from the Hool Marshes edge; sailors mutter about lizardfolk raiders.\n4. Magic Trade: Captain Xendros at the Faithful Quartermasters of Iuz buys rare salvage and orders custom magic items (for a steep commission).",
        },
        {
          id: "gos-ch1-s5",
          kind: "dm-notes",
          title: "Key Town Locations — West & Harbor District",
          text: "- Sharkfin Bridge: Steep stone span crossing the Kingfisher River; lined with crooked stalls and a favorite choke point for dockside ambushes.\n- The Wicker Goat: Two-story tavern favored by dwarven miners and off-duty town guards; run by retired officer Lankus Kurrid.\n- The Snapping Line: Rough-and-tumble sailors' tavern built from salvaged ship hulls; best place for coastal gossip (Persuasion or Investigation DC 12).\n- The Empty Net: Dockside taproom on stilts over the water; unofficial hangout for smugglers, fences, and Gellan Primewater's informants.\n- Barracks & Jail: Hilltop stone garrison overseen by Eliander Fireborn; holds coastal maps and wanted ledgers.\n- Council Hall: Timber-and-stone meeting hall where the five councilors issue official commissions and arbitrate salvage claims.",
        },
        {
          id: "gos-ch1-s6",
          kind: "dm-notes",
          title: "Key Town Locations — East, Magic & Outskirts",
          text: "- Primewater Mansion, Oweland House & Solmor House: Wealthy estates on the town's upper terraces; each hosts faction dinners and intrigue.\n- Dwarven Anvil: Town smithy operated by Mafera and her son Jasker; crafts maritime hardware, boarding axes, and armor repairs.\n- Faithful Quartermasters of Iuz: Trade outpost run by tiefling priestess Captain Xendros, who buys/sells magic items (using an Apparatus of Kwalish or dark broker network) while secretly hunting for an artifact.\n- Keledek's Tower: Home to the secretive wizard Keledek the Unspoken (secretly allied with Gellan Primewater's smuggling network).\n- Temple of Procan: Storm-weathered shrine to the sea god led by Wellgar Brinehanded; offers divine healing, sea blessings, and local reef charts.\n- Crabber's Cove: Tide-choked ruins east of the harbor rumored to hide a vampire in a sealed cellar beneath the abandoned crab shacks.",
        },
        {
          id: "gos-ch1-s7",
          kind: "dm-notes",
          title: "Maritime Rules Quick Reference (Ships & Sea Travel)",
          text: "Use these core naval mechanics throughout Chapters 2–8:\n- Ship Roles: Assign PCs as Captain (command checks), First Mate (morale/intimidation), Bosun (hull repairs, Carpenter's Tools DC 12–15), Quartermaster (navigation, Navigator's Tools DC 12–15), Surgeon (Medicine), and Cook.\n- Ship Combat: Vessels act on initiative using officer actions (Move, Aim/Fire siege weapons like ballistae or mangonels, Full Speed Ahead, Take Aim). Track Hull HP, Sail HP (reduced speed if destroyed), and Crew Quality Score (-10 to +10; mutiny risk below 0).\n- Hazards at Sea: Storms (Water Vehicles DC 15 to avoid taking on water or losing sails), reefs/shoals (Perception DC 14 to spot), and fog banks (heavily obscured beyond 30 ft.).",
        },
        {
          id: "gos-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Town of Saltmarsh & Harbor",
          text: [
            "        N         SALTMARSH & HARBOR               ~ = Water / Sea",
            "        ^                                          = = Bridge / Road",
            "  +-----------+   +-----------+   +-----------+",
            "  | Barracks  |   | Oweland   |   | Primewater|",
            "  |  & Jail   |   |  House    |   |  Mansion  |",
            "  +-----+-----+   +-----+-----+   +-----+-----+",
            "        |               |               |       +-----------+",
            "  +-----+-----+   +-----+-----+   +-----+-----+ | Keledek's |",
            "  |  Council  |===|  Market   |===|  Solmor   | |   Tower   |",
            "  |   Hall    |   |  Square   |   |   House   | +-----------+",
            "  +-----+-----+   +-----+-----+   +-----+-----+",
            "        |               |               |       +-----------+",
            "  +-----+-----+   ~~~~~~=~~~~~~   +-----+-----+ | Temple of |",
            "  |  Wicker   |   ~ Sharkfin  ~   |  Dwarven  | |  Procan   |",
            "  |   Goat    |   ~  Bridge   ~   |   Anvil   | +-----------+",
            "  +-----+-----+   ~~~~~~|~~~~~~   +-----+-----+",
            "        |         ~ Kingfisher~         |       +-----------+",
            "  +-----+-----+   ~   River   ~   +-----+-----+ | Crabber's |",
            "  | Snapping  |   ~           ~   | Empty Net | |   Cove    |",
            "  |   Line    |===+==[DOCKS]==+===| & Iuz QMs | +-----------+",
            "  +-----------+   ~~~~~~~~~~~~~   +-----------+",
            "  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ AZURE SEA ~",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Sinister Secret of Saltmarsh (Levels 1-3)
    // =========================================================================
    {
      title: "The Sinister Secret of Saltmarsh",
      order: 2,
      levelRange: "1-3",
      location: "Haunted House, Saltmarsh",
      description:
        "Investigating an allegedly haunted cliffside manor outside Saltmarsh, the party unmasks a smuggling ring led by the illusionist Sanbalet, survives real undead in the alchemist's sealed cellar, and boards the smuggling vessel Sea Ghost to uncover a clandestine weapons trade with the lizardfolk.",
      sections: [
        {
          id: "gos-ch2-s1",
          kind: "read-aloud",
          title: "Scene: The Cliffside Manor at Dusk",
          text: "Four miles east of Saltmarsh, a listing two-story manor clings to a bramble-choked bluff above the surf. Broken shutters rattle in the salt wind, weeds split the cracked flagstones of the front porch, and from somewhere behind the upper dormer windows, a faint green glow flickers twice and vanishes.",
        },
        {
          id: "gos-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Hooks & Milestones",
          text: "Starting Level: 1. Two-part adventure: Part 1 covers the Haunted House and sea-cave cellar (advance to level 2 upon clearing Sanbalet's smuggling base); Part 2 covers signaling and boarding the smuggling ship Sea Ghost (advance to level 3 upon capturing the ship or reporting back to the Saltmarsh Council).\n\nCore Twist: The 'haunting' is mostly theatrical Magic Mouth spells and noises staged by Sanbalet's smugglers to keep curious locals away—except for a genuinely sealed wing of the cellar where the late alchemist still lingers as an undead horror.",
        },
        {
          id: "gos-ch2-s3",
          kind: "handout",
          title: "Handout: Smuggler Signal Code (Area 14)",
          text: "Recovered lantern-code scrap from the upper seaward window:\n- From House to Ship (Bullseye Lantern): Two short flashes, pause, one long flash = 'Coast clear, send the jolly boat.'\n- From Ship to House: One long flash, two short flashes = 'Boat launching now.'\n- Emergency Signal: Rapid continuous flashing = 'Compromised—abort landing!'",
        },
        {
          id: "gos-ch2-s4",
          kind: "dm-notes",
          title: "Haunted House — Ground & Upper Floors (Areas 1–16)",
          text: "Ground Floor (Areas 1–8): Dust-choked foyer, parlor, dining room, kitchen, and scullery. Watch for giant weasels in the overgrown garden well, giant centipedes in the kitchen hearth, and a Magic Mouth in the entrance hall (Investigation DC 12 reveals fresh boot prints bypassing the dust toward the cellar stair).\n- Area 14 (Signaling Bedroom): Seaward windows with hooded bullseye lantern and signal notes for contacting the Sea Ghost.\n- Area 15 (Ned Shakeshaft's Trap): A bound, lightly bruised man claiming to be a merchant traveler mugged by thugs. Reality: Ned Shakeshaft is a spy hired by a rival merchant/smuggler ally to sabotage the party from within. He tries to steer them away from the cellar, makes noise to alert smugglers, or backstabs a vulnerable caster during combat (Insight DC 14 spots his too-clean clothes and rehearsed story).\n- Area 16 (Attic): Stirge nest in the rafters.",
        },
        {
          id: "gos-ch2-s5",
          kind: "dm-notes",
          title: "Cellar, Rot Grubs & The Skeletal Alchemist (Areas 17–24)",
          text: "- Area 17–19 (Wine Cellar & Corpse): Contains smuggled silks and brandy casks behind a secret door (Perception DC 13) plus a dead bandit corpse infested with a Swarm of Rot Grubs. Warning: Rot grubs are lethal at level 1–2—telegraph writhing maggots in the corpse and remind players that fire destroys burrowing grubs on the first round.\n- Secret Alchemist Wing (Areas 20–21): Behind a separate locked stone door lies the actual original owner's workshop. The Skeletal Alchemist (undead spellcaster/acid thrower) and 4–6 skeletons animate if disturbed. Loot includes the alchemist's journal, Philosopher's Stone rumors, and a Luckstone or silvered alchemical gear.\n- Areas 22–24 (Smuggler Barracks & Sea Caves): Guarded by hobgoblins, scouts, and bandits protecting the subterranean cove dock and rowboat.",
        },
        {
          id: "gos-ch2-s6",
          kind: "dm-notes",
          title: "Boss Fight — Sanbalet the Illusionist (Caves)",
          text: "- Encounter: Sanbalet (arrogant human wizard who speaks of himself in the third person) backed by 2 hobgoblins and 2–3 bandits.\n- Tactics: Sanbalet uses Minor Illusion / Silent Image to fake reinforcements or conceal pitfalls, opens with Sleep or Color Spray on clustered level-1 PCs, and hides behind hobgoblin shields. If reduced below half HP, he retreats toward the sea-cave jolly boat.\n- Clues: Sanbalet's desk holds coastal tide tables, a Goblin-to-Common phrasebook, and manifest notes confirming the Sea Ghost returns on the next new moon to deliver contraband.",
        },
        {
          id: "gos-ch2-s7",
          kind: "read-aloud",
          title: "Scene: Boarding the Sea Ghost",
          text: "Lantern light glints across black swells as your rowboat glides under the tarred hull of a sleek, two-masted sailing ship. Silhouettes pace the quarterdeck above, voices muttering over a creaking winch while cold sea spray washes across the gunwales.",
        },
        {
          id: "gos-ch2-s8",
          kind: "dm-notes",
          title: "Part 2 — Infiltrating the Sea Ghost & Oceanus",
          text: "The Saltmarsh Council commissions the party to capture the Sea Ghost and uncover who is buying the smuggled weapons.\n- Main & Poop Deck: Captain Sigurd 'Snake Eyes' (bandit captain), First Mate Bloodjaw, and deck wizard Punketah (with a caged pseudodragon) command ~10 pirates. Using the correct lantern signal from Area 14 lets the party row right up under guise of Sanbalet's crew (Deception DC 13).\n- Lower Deck & Bosun's Cabin: Bosun Foul Frithoff's cabin conceals a secret bilge cell (Investigation DC 14) holding Oceanus, a captured sea elf scout. Freeing Oceanus wins a loyal guide who reveals the ship's cargo of spears, shields, and morningstars is bound for a lizardfolk colony at Dunwater.\n- Cargo Hold: Holds three lizardfolk buyers waiting to inspect the weapons. They are non-hostile unless attacked first and prefer parley if the pirates fall. Capturing the Sea Ghost grants the party a potential vessel of their own (with Council approval) and advances them to level 3.",
        },
        {
          id: "gos-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Haunted House Cellar & Sea Ghost",
          text: [
            "      N        CELLAR & SEA CAVES (Left)         SEA GHOST (Right)",
            "      ^                                          # = Door / Hatch",
            "  +-----------+   +-----------+                  = = Stairs / Ladder",
            "  | Alchemist |   | Cellar    |                  S = Secret Door",
            "  | Secret Lab#   | (Rot Grubs|                  ~ = Sea / Surf",
            "  | (Undead)  |   |  & Wine)  |",
            "  +-----------+   +-----+-----+        +--------[Poop Deck]--------+",
            "                        S              | Capt. Sigurd & Punketah   |",
            "                  +-----+-----+        +---#-------------------#---+",
            "                  | Guard Post|        |         Main Deck         |",
            "                  | & Barracks|        |      (Crew & Winch)       |",
            "                  +-----+-----+        +------------=--------------+",
            "                        #              | Lower Deck: Bosun Cabin   |",
            "  +-----------+   +-----+-----+        |  [S -> Oceanus Cell]      |",
            "  | Sanbalet's#---# Sea Cave  |        +------------=--------------+",
            "  | Quarters  |   |   Wharf   |        | Hold: Smuggled Weapons &  |",
            "  +-----------+   |  ~ Boat ~ |        |   3 Lizardfolk Buyers     |",
            "                  +~~~~~|~~~~~+        +---------------------------+",
            "                  ~~~~ AZURE SEA ~~~~",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Danger at Dunwater (Levels 3-5)
    // =========================================================================
    {
      title: "Danger at Dunwater",
      order: 3,
      levelRange: "3-5",
      location: "Dunwater River",
      description:
        "Dispatched by the Saltmarsh Council to determine whether the armed lizardfolk of the Dunwater River threaten the town, the heroes navigate delicate tribal diplomacy inside the lizardfolk promontory lair, expose sahuagin aggression, and hunt the monstrous crocodile Thousand Teeth to seal a coastal alliance.",
      sections: [
        {
          id: "gos-ch3-s1",
          kind: "read-aloud",
          title: "Scene: The Promontory on the Dunwater",
          text: "Brackish mist curls over the reed-choked mouth of the Dunwater River. Rising from the marsh ahead stands a moss-draped rocky promontory carved with narrow cave mouths. Armed lizardfolk sentries watch silently from the ledges, steel-tipped spears gleaming—weapons unmistakably forged in human smithies.",
        },
        {
          id: "gos-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Tone Shift & Milestones",
          text: "Starting Level: 3. CRITICAL DM NOTE: Despite its huge 50+ room dungeon map, Danger at Dunwater is a diplomatic investigation, NOT a hack-and-slash dungeon crawl. Fighting the entire lair triggers overwhelming numbers (60+ lizardfolk).\n- The Truth: The lizardfolk bought weapons from the Sea Ghost because a massive sahuagin army seized their ancestral fortress down the coast. Queen Othokent is assembling an aquatic coalition (lizardfolk, merfolk, locathah, and koalinth) and wants Saltmarsh as an ally.\n- Milestones: Advance to level 4 upon forging the alliance with Queen Othokent and slaying Thousand Teeth.",
        },
        {
          id: "gos-ch3-s3",
          kind: "dm-notes",
          title: "Approaching the Lair & Bullywug Ambush",
          text: "- Swamp Approach: The party travels ~10 miles southwest along the coast or upriver by boat (accompanied by Oceanus if rescued in Chapter 2, who grants advantage on initial diplomatic impressions).\n- Bullywug Skirmish: Near the marsh entrance, a raucous band of bullywugs riding giant frogs ambushes travelers—and has recently stolen a ceremonial helm from the lizardfolk. Defeating the bullywugs and returning the helm gives an immediate +10 trust bonus with the tribe.\n- Entrance Sentries: Lizardfolk guards challenge intruders in Draconic. Lowering weapons and requesting audience with the Queen (Persuasion DC 12, or automatically granted if the Sea Ghost lizardfolk survived and vouch for the party) secures an armed escort to the audience chamber.",
        },
        {
          id: "gos-ch3-s4",
          kind: "dm-notes",
          title: "Diplomacy System — Winning Over the Lizardfolk Court",
          text: "Track the party's Standing (0 to 50 points; 40+ secures a full military alliance without further trials):\n- Queen Othokent (Audience Hall): Shrewd, pragmatic monarch who speaks Common. Starts cautious; respects directness, honesty about the Sea Ghost, and tactical competence.\n- Minister Sauriv: Elderly advisor who supports the Saltmarsh alliance and coaches the PCs on tribal etiquette.\n- Subchief Irhtos & Military Officers: Suspicious of warm-bloods; impressed by martial demonstrations, weapon appraisals, or sparring (Athletics/Persuasion DC 14).\n- Shaman Traditionalists: Distrust outsiders and urge isolation; appeased by respecting sacred hatcheries and avoiding desecration.\n- Allied Envoys: Merfolk, locathah, and surly koalinth (aquatic hobgoblin) ambassadors occupy guest chambers. Convincing each delegation (Persuasion/Insight DC 13–15) earns +5 standing apiece and builds the coalition for Chapter 6.",
        },
        {
          id: "gos-ch3-s5",
          kind: "handout",
          title: "Handout: Queen Othokent's Terms of Alliance",
          text: "Spoken in the Audience Hall of Dunwater:\n'Our ancestral home was drowned and stolen by the sea devils—the sahuagin. We bought steel not to burn Saltmarsh, but to survive. If your town seeks peace and shared war against the sharks of the deep, prove your strength: walk our halls in honor, win the respect of our allies, and slay the rogue devourer Thousand Teeth, whose blood our own laws forbid us to spill.'",
        },
        {
          id: "gos-ch3-s6",
          kind: "dm-notes",
          title: "Lizardfolk Lair — Key Areas & Domestic Encounters",
          text: "Allow the party to tour the promontory under escort between council sessions:\n- Upper Dry Level (Areas 1–30): Guardrooms, armory (stacked with Sea Ghost weapons), common dining hall, hatcheries (strictly taboo to enter armed), and the Queen's Audience Hall.\n- Lower Flooded Level (Areas 31–56): Water-filled passages housing the merfolk, locathah, and koalinth envoys, plus a subterranean dock.\n- Side Problems to Solve for Trust: Treating wounded scouts (Medicine DC 12), helping clear giant lizards or a lurking swamp ooze from the larder, or exposing a subtle sahuagin malenti spy (looks like a sea elf; Insight/Perception DC 16) trying to poison negotiations.",
        },
        {
          id: "gos-ch3-s7",
          kind: "read-aloud",
          title: "Scene: The Fetid Pool of Thousand Teeth",
          text: "Twelve miles upriver, the cypress canopy closes over a stagnant black lagoon choked with cypress knees and sun-bleached bones. A ripple splits the green scum, and a ridge of scarred, barnacle-crusted hide rises from the muck—a colossal crocodile with jagged rows of ivory fangs.",
        },
        {
          id: "gos-ch3-s8",
          kind: "dm-notes",
          title: "Boss Hunt — Thousand Teeth the Devourer",
          text: "Because crocodiles are sacred to the tribe, Queen Othokent asks the PCs to exploit a taboo loophole and slay the rogue apex predator.\n- Encounter: Thousand Teeth (legendary giant crocodile with Legendary Actions: Tail Sweep, Bite, and Swim) plus 2 giant constrictor snakes lurking in the hanging vines.\n- Terrain Hazards: Slick mudbanks (difficult terrain; Dex save DC 12 when dashing or fall prone) and murky waist-deep water concealing submerged roots.\n- Tactics: Thousand Teeth drags grappled targets underwater to separate healers from front-liners. Use its Legendary Tail Sweep to knock clustered melee PCs prone.\n- Treasure & Reward: Sunken skeleton in the muck holds a battered helm with 100+ pp and a magic ring or potion. Returning Thousand Teeth's head seals the Saltmarsh-Dunwater alliance and sets up Chapter 6 (The Final Enemy).",
        },
        {
          id: "gos-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Lizardfolk Promontory Lair & Fetid Pool",
          text: [
            "       N        DUNWATER LAIR (Promontory)         ~ = River / Marsh",
            "       ^                                           # = Tunnel / Gate",
            "  ~~~~~~~~~~~~~ DUNWATER RIVER ~~~~~~~~~~~~~       = = Slope / Ramp",
            "        |                                          ! = Boss Lair",
            "  +-----+------+       +---------------+    (12 mi Upriver)",
            "  | Main Gate  #-------# Guardroom &   |    +------------------+",
            "  | & Sentries |       | Weapon Armory |    | ! FETID POOL     |",
            "  +-----+------+       +-------+-------+    |  ~ Thousand ~    |",
            "        |                      #            |  ~  Teeth   ~    |",
            "  +-----+------+       +-------+-------+    | (Mud & Vines)    |",
            "  | Common Hall#-------# Queen Othokent|    +------------------+",
            "  | & Hatchery |       | Audience Hall |",
            "  +-----+------+       +-------+-------+",
            "        =                      =",
            "  +-----+----------------------+-------+",
            "  | LOWER FLOODED LEVEL (Envoys)       |",
            "  | [Merfolk] ~ [Locathah] ~ [Koalinth]|",
            "  +------------------------------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Salvage Operation (Levels 4-6)
    // =========================================================================
    {
      title: "Salvage Operation",
      order: 4,
      levelRange: "4-6",
      location: "Emperor of the Waves",
      description:
        "Ruined merchant prince Aubreck Drallion hires the party to recover a heavy strongbox of property deeds from his long-lost ship, the Emperor of the Waves. Boarding the drifting, web-choked hulk pits the heroes against mad half-orc druid Krell Grohlg, spider horrors, and a frantic sinking-ship escape from a colossal elder octopus.",
      sections: [
        {
          id: "gos-ch4-s1",
          kind: "read-aloud",
          title: "Scene: The Drifting Derelict",
          text: "Through banks of gray sea fog, a listing three-masted caravel pitches silently across the swells. Shredded sails hang like burial shrouds from cracked spars, thick gray webbing curtains the companionways, and the sour stench of rot and brine rolls off the deck with every sluggish heave.",
        },
        {
          id: "gos-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Patron & Milestones",
          text: "Starting Level: 4. Self-contained maritime horror-crawl and high-stakes escape.\n- Patron: Aubreck Drallion (once-wealthy merchant now living in faded lodgings) hires the party via his half-orc butler Vertheg. Seven years ago, his flagship Emperor of the Waves vanished with a 100-lb. iron box containing promissory notes worth 100,000 gp. Aubreck provides a chartered ship (the Soul of Winter, Captain Wolgar Windrune) and promises 10,000 gp (10% value) upon safe delivery of the sealed box.\n- Milestone: Advance to level 5 upon escaping the sinking ship with Aubreck's strongbox.",
        },
        {
          id: "gos-ch4-s3",
          kind: "handout",
          title: "Handout: Aubreck's Salvage Contract & Captain's Log",
          text: "Salvage Writ: 'Deliver intact the ironbound coffer bearing the Drallion seal from the lower cargo hold of the Emperor of the Waves. Upon verified return to Saltmarsh, bearer receives 10,000 gp in coin and credit.'\n\nRecovered Captain's Log Excerpt (Area 4): 'Grounded on a nameless reef. Half the crew dragged into the jungle by pale spider-beasts and a crazed half-orc priest. We spiked the galley doors and hid Aubreck's box in the bilge hold. Something colossal with tentacles is circling the hull...'",
        },
        {
          id: "gos-ch4-s4",
          kind: "dm-notes",
          title: "Main Deck & Upperworks (Areas 1–5)",
          text: "Environmental Rule: Thick, damp spiderwebs choke most interior decks (difficult terrain; ranged attacks beyond 15 ft. have disadvantage; fire clears a 10-ft. square in 1 round and deals 2d4 fire damage to creatures inside—careful not to torch the whole ship early!).\n- Area 1 (Main Deck): Slick, rotting planks; 2–3 ettercaps or giant wolf spiders lurk in the rigging above.\n- Area 2–3 (Forecastle & Crew Cabins): Collapsed hammocks, bloated corpses, and swarms of insects.\n- Area 4 (Captain's Cabin): Locked door (Thieves' Tools DC 13). Contains the Captain's Log (revealing Krell's takeover and the strongbox location) and a hidden compartment (Investigation DC 14) with 150 gp and a scroll of Water Breathing.",
        },
        {
          id: "gos-ch4-s5",
          kind: "dm-notes",
          title: "Lower Deck — Webbed Cabins & Spiked Galley (Areas 6–10)",
          text: "- Area 6 (Lower Companionway): Choked with cocooned bodies; 2 giant spiders drop from the ceiling beams (Perception DC 14 to avoid surprise).\n- Area 7 (Barricaded Galley): Spiked shut from the inside by desperate sailors who starved and rose as 2 ghasts and 3–4 zombies. Breaking the spikes draws immediate attention.\n- Area 8–9 (Passenger Suites & Shrine of Lolth): Krell Grohlg has hung webbing tapestries and spider fetishes here. A trapped chest (Perception DC 13, poison needle Con save DC 13 for 2d6 poison) holds minor salvage.\n- Area 10 (Cargo Hatch): Heavy timber grate leading down into the flooded lower cargo hold.",
        },
        {
          id: "gos-ch4-s6",
          kind: "dm-notes",
          title: "Cargo Hold & Boss — Krell Grohlg (Areas 11–13)",
          text: "- Encounter: Krell Grohlg (mad half-orc Druid of Lolth) accompanied by 2 phase spiders or giant spiders and 2–3 maw demons/ettercaps.\n- Tactics: Krell casts Call Lightning (if near an open hatch), Spike Growth, or Entangle across the narrow hold planks, then Wild Shapes into a giant spider or dire beast to harass casters. He rants that the 'Great One below' will claim them all.\n- Aubreck's Box (Area 13): Bolted inside a flooded bilge locker (Athletics DC 15 or crowbar to pry loose). Weighs 100 lbs. (requires two characters to haul at normal speed or one strong character at half speed).",
        },
        {
          id: "gos-ch4-s7",
          kind: "read-aloud",
          title: "Scene: Tentacles From the Abyss",
          text: "A deafening crack splits the keel! The deck pitches violently thirty degrees to port as an ink-black tentacle thick as a mainmast punches straight through the hull planks. Freezing seawater floods the hold while Captain Windrune's distant horn blasts a frantic warning from the Soul of Winter.",
        },
        {
          id: "gos-ch4-s8",
          kind: "dm-notes",
          title: "The Climax — Elder Octopus Attack & 10-Round Escape",
          text: "Trigger: The moment Krell falls or the strongbox is pried free, a colossal Elder Octopus attacks the Emperor of the Waves. Do NOT run the octopus as a killable boss—it is a ticking environmental disaster.\n- Countdown (10 Rounds): Track hull integrity each round:\n  * Rounds 1–3: Lower hold floods (difficult terrain, swimming required); hull groans; Dex save DC 12 each round when moving fast or fall prone.\n  * Rounds 4–6: Tentacles smash through bulkheads (Dex save DC 14 or 2d8 bludgeoning + grappled; dealing 15 damage to a tentacle forces it to release). Remaining spiders flee upward in panic.\n  * Rounds 7–9: Lower deck fully submerged; main deck tilts sharply. The Soul of Winter launches a rowboat 60 ft. off the stern.\n  * Round 10: The Emperor snaps in half and plunges into the abyss.\n- Escaping with the 100-lb. box tests teamwork (passing the box up hatches, cutting grapples, casting Water Walk or Levitate). Delivering the box to Aubreck pays the full 10,000 gp reward.",
        },
        {
          id: "gos-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Emperor of the Waves (3 Decks)",
          text: [
            "       N        EMPEROR OF THE WAVES               = = Hatch / Stairs",
            "       ^                                           # = Spiked Door",
            "  [MAIN DECK]                                      ~ = Flooding / Sea",
            "   /<---------(Bow)---------(Mid)---------(Stern)-----\\",
            "  |  1 Forecastle |  Main Deck (Webs)  | 4 Capt Cabin |",
            "   \\--------------+---------=----------+--------------/",
            "                            |",
            "  [LOWER DECK]              v",
            "   /+-------------+---------+----------+--------------\\",
            "  | 7 Galley #    | 6 Webbed Hallway   | 8-9 Lolth    |",
            "  | (Ghasts)      | (Giant Spiders)    |   Shrine     |",
            "   \\+-------------+---------=----------+--------------/",
            "                            |",
            "  [CARGO HOLD]              v      ~~~ ELDER OCTOPUS ~~~",
            "   /+-------------+---------+----------+--------------\\",
            "  | 11 Bilge      | 12 Krell Grohlg    | 13 Aubreck's |",
            "  |  ~~~ Water ~~~|  (Spider Shrine)   | Iron Box     |",
            "   \\--------------+--------------------+--------------/",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Isle of the Abbey (Levels 5-7)
    // =========================================================================
    {
      title: "Isle of the Abbey",
      order: 5,
      levelRange: "5-7",
      location: "Abyss Isle",
      description:
        "Hired by the Mariner's Guild to clear a cursed island for a new coastal lighthouse, the heroes brave the skeleton-choked Skull Dunes, exploit bitter rivalries among surviving evil cultists in the burned abbey cellars, and survive the deadly trap-gauntlet of the Winding Way.",
      sections: [
        {
          id: "gos-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Landing on the Skull Dunes",
          text: "Your longboat scrapes onto a crescent beach of bleached white sand ringed by jagged limestone dunes. Half-buried ribs and grinning skulls poke through the drifts, and atop the windswept ridge loom the fire-blackened walls of a ruined stone abbey.",
        },
        {
          id: "gos-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Contract & Milestones",
          text: "Starting Level: 5. Hook: The Saltmarsh Mariner's Guild offers 2,000 gp (plus future harbor perks) to clear Abbey Isle so masons can erect a lighthouse.\n- Backstory: Evil clerics used the abbey to fence pirate plunder until cheated pirates burned the monastery down. The Mariner's Guild sank the pirates, leaving a handful of paranoid cult survivors trapped in the cellars above a lethal undead-guarded vault called the Winding Way.\n- Milestone: Advance to level 6 upon clearing the Winding Way and securing the island.",
        },
        {
          id: "gos-ch5-s3",
          kind: "dm-notes",
          title: "The Skull Dunes & Burned Abbey Ruins",
          text: "- Skull Dunes: Hundreds of dormant skeletons lie buried under the beach sand, animated by a necromantic ward inside the abbey. Crossing the dunes without caution triggers waves of skeletons and skeletal juggernauts emerging from underfoot (Perception DC 14 spots safer rocky ridges; Turn Undead or flying/shore-hugging boats help bypass the worst).\n- Optional NPC Guide: Introduce Knife-Catcher Skeen, a ragged pirate survivor hiding in the rocks who warns the party about the bone-beach and the cultists' paranoia in exchange for passage off the island.\n- Ruined Abbey Courtyard: Scorched stone walls, collapsed bell tower, and a concealed cellar staircase under charred rubble (Investigation DC 12).",
        },
        {
          id: "gos-ch5-s4",
          kind: "dm-notes",
          title: "Abbey Cellars — Cultist Faction Intrigue",
          text: "Rather than an automatic brawl, play the four surviving cultists as desperate, mutually suspicious rivals:\n- Ozymandias (Human Priest): Self-appointed leader wearing a stolen Gold Medallion of authority. Pompous, paranoid, and terrified of the Winding Way below.\n- Bayleaf (Martial Veteran/Guard): Ozymandias's stoic enforcer who suspects the medallion was looted from the dead high priest.\n- Odium (Cult Fanatic): Visiting emissary who despises Ozymandias and desperately wants off the island. If approached privately (Persuasion DC 13 or promise of safe transport), Odium draws a rough map of the cellar, warns about the Winding Way's false treasure room, and betrays Ozymandias.\n- Ogmund (Thug/Guard): Surly muscle guarding the larder and main cellar barricade.\n- Key Item: Ozymandias's Gold Medallion suppresses specific undead hostility triggers inside the Winding Way if displayed openly (until the bearer attacks).",
        },
        {
          id: "gos-ch5-s5",
          kind: "handout",
          title: "Handout: Odium's Hurried Note",
          text: "Scrawled on torn parchment:\n'Ozymandias stole the abbot's gold medallion and thinks it makes him king of the ashes. Get me a boat back to the mainland and I will tell you this much: the glitter in the first vault below is bait. Check the north wall behind the alcoves, watch every flagstone in the Winding Way, and never meet the hooded thing's eyes.'",
        },
        {
          id: "gos-ch5-s6",
          kind: "dm-notes",
          title: "The Winding Way — Traps & False Treasure Vault",
          text: "A claustrophobic, lethal subterranean gauntlet protecting the cult's true treasury:\n- Entrance Corridor Traps: Concealed 20-ft. pit traps (Perception DC 15, Dex save DC 14 for 2d6 bludgeoning), pressure-plate poison dart walls (Investigation DC 15, Thieves' Tools DC 14, +6 to hit, 1d4 piercing + 2d6 poison), and false doors rigged to drop stone blocks (Dex save DC 14 for 3d6 bludgeoning).\n- False Treasure Room: Displays glittering brass goblets and illusion-gilded chests in alcoves. Stepping inside without disarming triggers locking portcullises and poison gas or skeletal guardians. A secret door in the north wall (Investigation DC 15) bypasses into the deeper maze.",
        },
        {
          id: "gos-ch5-s7",
          kind: "dm-notes",
          title: "Inner Vaults — Undead Guardians & Boss Encounters",
          text: "Pacing Warning: The Winding Way's encounters can quickly overwhelm a level-5 party if chained together. Allow short rests in secured rooms.\n- Specter Kiting Halls: 2–3 specters phase through walls to draw PCs deeper into traps and toward heavier guardians.\n- Minotaur Skeleton & Wight Crypt: Narrow 10-ft. corridors where a Minotaur Skeleton charges down straightaways supported by crossbow-wielding wights.\n- The Bodak Sanctum (Climax): A terrifying Bodak (Aura of Annihilation + Withering Gaze; Con save DC 13 or drop to 0 HP on fail by 5+) guards the true abbey reliquary alongside vampire spawn or skeletal champions. Remind players they can avert their eyes to avoid the gaze.\n- True Vault Loot: 3,000+ gp in pirate bullion, jeweled chalices, +1 maritime weapon or Wand of Magic Missiles, and the necromantic idol controlling the Skull Dunes (shattering it permanently puts the beach skeletons to rest).",
        },
        {
          id: "gos-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Abbey Isle, Cellars & Winding Way",
          text: [
            "       N         ISLE OF THE ABBEY                 ~ = Surf / Sand",
            "       ^                                           ! = Trap",
            "  ~~~~~~~~~~~~~ SKULL DUNES (Skeletons) ~~~~~      # = Door",
            "                      |                            S = Secret Door",
            "               +------+------+",
            "               | Burned Abbey|",
            "               |   Ruins     |",
            "               +------+------+",
            "                      = (Cellar Stair)",
            "  +-----------+-------+-------+-----------+",
            "  | Odium's   # Main Cellar   # Ozymandias|",
            "  | Quarters  | & Bayleaf     | (Medallion|",
            "  +-----------+-------+-------+-----------+",
            "                      = (To Winding Way)",
            "  +-----------+-------+-------+-----------+",
            "  | ! False   # ! Trapped     # Specter   |",
            "  |  Vault    |   Corridors   |  Halls    |",
            "  +-----S-----+---------------+-----+-----+",
            "        |                           #",
            "  +-----+---------+           +-----+-----+",
            "  | True Vault &  #-----------# Bodak &   |",
            "  | Dune Idol     |           | Minotaur  |",
            "  +---------------+           +-----------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — The Final Enemy (Levels 7-9)
    // =========================================================================
    {
      title: "The Final Enemy",
      order: 6,
      levelRange: "7-9",
      location: "Sahuagin Fortress",
      description:
        "Backed by the Saltmarsh-Dunwater coalition, the heroes undertake a high-stakes covert reconnaissance—and optional decapitation strike—inside a massive three-level, partially submerged sahuagin fortress ruled by Baron Kepmak, High Priestess Thadrah, and the monstrous Maw of Sekolah.",
      sections: [
        {
          id: "gos-ch6-s1",
          kind: "read-aloud",
          title: "Scene: The Drowned Citadel at High Tide",
          text: "Black granite walls jut like broken teeth from the churning surf at the mouth of the Javan River. Once a proud lizardfolk bastion, the fortress now sits half-submerged beneath dark swells, its watchtowers patrolled by web-clawed sahuagin while dorsal fins slice circles around the flooded lower gates.",
        },
        {
          id: "gos-ch6-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Recon Mission & Milestones",
          text: "Starting Level: 7. CRITICAL DM FRAMING: The Saltmarsh-Dunwater war council sends the party primarily as a RECONNAISSANCE team, NOT a frontal assault squad. There are over 150 sahuagin inside; a loud full-scale brawl is a guaranteed TPK.\n- Recon Objectives (award alliance points for each): (1) Map all three levels, (2) Estimate garrison size and shark pens, (3) Identify leadership (Baron Kepmak, High Priestess Thadrah, Blademaster Makaht), (4) Discover the sunken lower temple and the Maw of Sekolah, (5) Rescue any allied prisoners.\n- Decapitation Option: Clever parties may assassinate Kepmak, Thadrah, and destroy the Maw of Sekolah, shattering sahuagin morale before the main coalition fleet even arrives.\n- Milestones: Advance to level 8 upon completing recon (or decapitation strike), and level 9 after the coalition assault breaks the sahuagin threat.",
        },
        {
          id: "gos-ch6-s3",
          kind: "handout",
          title: "Handout: War Council Reconnaissance Brief",
          text: "Signed by Eliander Fireborn & Queen Othokent:\n'Strike silently. Avoid prolonged alarms. Our fleet launches in four days. Bring us intelligence on:\n- Entry routes (dry upper ledges vs. underwater grates)\n- Troop barracks and shark-pen locations\n- Command quarters of the Baron and High Priestess\n- What dark weapon or sea-god avatar they are preparing in the flooded depths.'",
        },
        {
          id: "gos-ch6-s4",
          kind: "dm-notes",
          title: "Level 1 — Upper Dry & Semi-Flooded Level",
          text: "Mostly dry stone corridors with slick floors and iron portcullises; patrolled by groups of 4–6 sahuagin and coral smashers.\n- Main Entry & Watchtowers: Heavily guarded; sneaking in via narrow upper arrow slits (Athletics DC 14) or the underwater grate on Level 2 avoids the front choke point.\n- Torture Chamber & Holding Cells: Holds a captured locathah scout and a battered lizardfolk spy (Shern). Rescuing them yields patrol schedules and directions to the Baron's suites.\n- Guard Barracks & Armory: Dozens of sleeping sahuagin off-shift—ideal to scout quietly and mark on the map rather than provoke.",
        },
        {
          id: "gos-ch6-s5",
          kind: "dm-notes",
          title: "Level 2 — Middle Flooded Barracks & Command Suites",
          text: "Partially to fully submerged (requires Water Breathing, Swim speeds, or careful air-pocket management). Underwater combat rules apply (disadvantage on non-piercing melee weapons without swim speed; ranged attacks beyond normal range auto-miss).\n- Training Halls & Blademaster Makaht: Elite four-armed sahuagin champions drill here. Makaht secretly resents Baron Kepmak's caution—eavesdropping (Perception DC 14) reveals political friction.\n- Shark Pens: Iron-gated sea caves holding hunter sharks and giant sharks trained for war. Opening the outer gates causes chaos.\n- Executive Suites (Area 42): Opulent coral-and-pearl chambers of Baron Kepmak (Sahuagin Baron, four-armed warlord) and High Priestess Thadrah. Guarded by 2–4 elite champions and wave shapers.",
        },
        {
          id: "gos-ch6-s6",
          kind: "dm-notes",
          title: "Level 3 — The Sunken Temple & Arena",
          text: "Completely submerged, lit by bioluminescent kelp and pulsing crimson coral.\n- Temple of Sekolah: Cavernous cathedral where High Priestess Thadrah performed the ritual that sank the seabed and summoned an avatar of the shark god.\n- Arena & Sacrificial Pit: Bleachers surround a blood-stained water amphitheater where captives are fed to the Maw of Sekolah during roaring tribal rallies.\n- Treasure Vault: Guarded by a shell-armored giant octopus or stone-warded door (Thieves' Tools DC 16); holds plundered merchant bullion, +1 trident, Cloak of the Manta Ray, and pearls worth 4,000+ gp.",
        },
        {
          id: "gos-ch6-s7",
          kind: "read-aloud",
          title: "Scene: The Maw of Sekolah",
          text: "Chanting vibrates through the dark water like a distant heartbeat. Around a sunken bone altar, crimson-robed priestesses raise jagged shark-tooth staves as a two-headed spectral monstrosity of shadow and ivory fangs surges out of the abyssal pit.",
        },
        {
          id: "gos-ch6-s8",
          kind: "dm-notes",
          title: "Boss Tactics — Baron Kepmak, Thadrah & Maw of Sekolah",
          text: "- Baron Kepmak: Uses Blood Frenzy (advantage against any damaged target) and multiattack trident strikes to focus down wounded PCs. Fights defensively in doorways with champions flanking.\n- High Priestess Thadrah: Casts Spiritual Weapon, Hold Person, Spirit Guardians, and Mass Healing Word. Prioritizes keeping the Maw of Sekolah's summoning ritual intact.\n- Maw of Sekolah (Avatar): Huge shark-fiend monstrosity with Legendary Actions (Feed, Spectral Jaws) and devastating bite-and-swallow attacks. If the party slays the Maw in view of the arena or eliminates both Kepmak and Thadrah, sahuagin morale shatters and the surviving host flees into the deep sea.",
        },
        {
          id: "gos-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Sahuagin Fortress (3 Vertical Levels)",
          text: [
            "      N       SAHUAGIN FORTRESS (Cross-Section)    ~ = Submerged",
            "      ^                                            = = Flooded Stair",
            "  [LEVEL 1 — UPPER / DRY]                          # = Iron Gate",
            "  +-------------+-------------+-------------+",
            "  | Watchtowers # Main Gate   # Guard       |",
            "  | & Entry     | & Barracks  | Quarters    |",
            "  +------+------+------+------+------+------+",
            "         |             =             |",
            "  +------+------+------+------+------+------+",
            "  | Holding     # Torture Rm  | Storage     |",
            "  | Cells(Shern)|             |             |",
            "  +-------------+------+------+-------------+",
            "                       = (Waterline ~~~~~~~)",
            "  [LEVEL 2 — MIDDLE / FLOODED ~~~~~~~~~~~~~~]",
            "  +-------------+------+------+-------------+",
            "  | Shark Pens  # Makaht's    # Area 42:    |",
            "  | ~ Sharks ~  | Training    | Baron Kepmak|",
            "  +-------------+------+------+-------------+",
            "                       = (Deep Water ~~~~~~)",
            "  [LEVEL 3 — LOWER / TEMPLE OF SEKOLAH ~~~~~]",
            "  +-------------+------+------+-------------+",
            "  | Vault       # Grand Arena # Sanctum:    |",
            "  | (Treasure)  | (Maw of     | High Priest |",
            "  |             |  Sekolah!)  | Thadrah     |",
            "  +-------------+-------------+-------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — Tammeraut's Fate (Levels 9-11)
    // =========================================================================
    {
      title: "Tammeraut's Fate",
      order: 7,
      levelRange: "9-11",
      location: "Firewatch Island",
      description:
        "Investigating an ominous silence from the fortified hermitage on Firewatch Island, the heroes rescue battered survivors, endure a terrifying night-long siege against relentless waves of aquatic undead Drowned Ones, and dive to the sunken wreck of the Tammeraut to seal the abyssal Pit of Hatred.",
      sections: [
        {
          id: "gos-ch7-s1",
          kind: "read-aloud",
          title: "Scene: Silence on Firewatch Island",
          text: "Cold spray lashes the basalt cliffs of Firewatch Island as your boat nears its splintered jetty. Above the rocky ridge, the stone bell-tower of the hermitage stands dark and silent—its heavy oak doors hanging off shattered hinges while scavenging harpies circle the blood-streaked courtyard.",
        },
        {
          id: "gos-ch7-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Horror Pacing & Milestones",
          text: "Starting Level: 9. Survival-horror base-defense followed by a deep-sea dungeon climax.\n- Hook: Residents of the nearby fishing village of Uskarn (or Saltmarsh councilors) notice Firewatch Island's warning beacon has gone dark and its supply boat failed to arrive.\n- DM Anti-Escape Tip: If the party tries to simply grab the survivors and sail away before dusk, have a sudden unnatural storm squall and creeping sea-fog trap their vessel at the cove—forcing them to fortify the hermitage for the night.\n- Milestones: Advance to level 10 upon surviving the Night Siege, and level 11 after sealing the Pit of Hatred.",
        },
        {
          id: "gos-ch7-s3",
          kind: "dm-notes",
          title: "Daytime Exploration — Hermitage & Hidden Survivors",
          text: "Clear the island scavengers (3–4 harpies and 2 perytons) and explore the two-story stone hermitage before sunset:\n- Courtyard & Stables: Shattered barricades, brine-soaked footprints, and bloated corpses dragged toward the sea.\n- Chapel & Library: Ransacked desks holding torn logbooks. Do NOT gate clues behind a single DC—scatter readable journal scraps confirming a sunken warship (the Tammeraut) and an underwater fissure called the Pit of Hatred.\n- Hidden Bolt-Hole (Cellar Trapdoor, Investigation DC 12 or automatic upon hearing muffled sobbing): Conceals 3–4 terrified survivors (including elderly keeper/monk Vaelish or Brother Anton), who warn that the 'Drowned Ones' emerged from the surf last night and will return at sundown to finish the slaughter.",
        },
        {
          id: "gos-ch7-s4",
          kind: "handout",
          title: "Handout: Abbot's Final Ledger Entry",
          text: "Blotted with seawater and blood:\n'They came out of the fog at midnight—bloated things wrapped in kelp and barnacles, radiating a grave-chill that stops the heart. Old charts speak of Syrgaul Tammeraut, a cursed warlord of Orcus whose ship went down off the southern reef. Something has cracked open on the seabed where his hull rests. If we do not last till dawn, tell Uskarn to burn the beacon and seal the Pit!'",
        },
        {
          id: "gos-ch7-s5",
          kind: "dm-notes",
          title: "Fortifying the Hermitage & The Night Siege Waves",
          text: "Give the party 2–3 hours of daylight to barricade doors, rig oil flasks, set alarm bells, and position archers on the upper parapet. At nightfall, launch 3–4 escalating waves of Drowned Ones (waterlogged undead mutants with Bluerot disease—Con save DC 12 or hideous boils/exhaustion—and Necrotic Aura):\n- Wave 1 (Testing the Gates): 6–8 Drowned Blades and 2 Drowned Ascetics scaling the courtyard walls and battering the main doors.\n- Wave 2 (Flanking Breach): 2 Drowned Assassins (stiletto poison + invisibility in dim fog) infiltrate through upper windows or cellar drains while Drowned Blades press the front.\n- Wave 3 (The Commander): A Drowned Master (CR 9 terrifying tentacled undead commander with Life-Draining Tentacles and Necrotic Aura) leads a final breach backed by Drowned Ascetics.\n- Tactics: Reward creative fortification use (burning oil at choke points, collapsing ladders, casting Spirit Guardians or Wall of Fire at doorways). Dawn forces remaining undead back into the surf.",
        },
        {
          id: "gos-ch7-s6",
          kind: "read-aloud",
          title: "Scene: The Wreck of the Tammeraut & Pit of Hatred",
          text: "Ninety feet beneath the churning waves, the broken ribs of a massive black-timbered warship straddle a jagged volcanic fissure. Violet abyssal light pulses from the rift below, belching streams of icy bubbles as ghostly chains rattle across the sunken deck.",
        },
        {
          id: "gos-ch7-s7",
          kind: "dm-notes",
          title: "Underwater Climax — Sealing the Pit of Hatred",
          text: "Using Water Breathing (provide scrolls/potions in the hermitage chapel if the party lacks spells), the heroes dive to the sunken Tammeraut.\n- Wreck Hazards: Cold deep-sea currents (Athletics DC 13), crumbling hull decks, and patrolling Drowned Blades/Assassins.\n- Boss Encounter: Syrgaul Tammeraut (empowered Drowned Master / undead warlord of Orcus) guards the Pit of Hatred alongside 2 Drowned Ascetics and a ghastly sea-spawn/wraith escort.\n- Sealing the Rift: The Pit of Hatred is an abyssal tear leaking Orcus's necromantic taint. Closing it requires either (a) shattering the cursed anchor-altar and performing a 3-round ritual (Arcana or Religion DC 15 per round while defending the caster), or (b) driving a consecrated relic from the hermitage chapel directly into the rift core. Once sealed, the curse breaks permanently.",
        },
        {
          id: "gos-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — Firewatch Hermitage & Sunken Pit",
          text: [
            "       N       FIREWATCH HERMITAGE (Left)        PIT OF HATRED (Right)",
            "       ^                                         # = Barricaded Door",
            "  +---------+---------+---------+                = = Stairs / Ladder",
            "  | Chapel  # Library # Bell    |                ~ = Surf / Deep Sea",
            "  | (Relic) | (Logs)  | Tower = |",
            "  +----+----+----+----+----+----+        ~~~~~~~ 90 ft. DEPTH ~~~~~~~",
            "       #         #         #             +--------------------------+",
            "  +----+---------+---------+----+        |  Sunken Hull: TAMMERAUT  |",
            "  |   Central Courtyard (Wave   |        |   (Drowned Blades &      |",
            "  |    Defense & Barricades)    |        |    Assassins Patrol)     |",
            "  +----+---------+---------+----+        +------------+-------------+",
            "       |         #         |                          |",
            "  +----+----+    |    +----+----+        +------------+-------------+",
            "  | Cellar  |  [Main  | Stables |        |  * PIT OF HATRED *       |",
            "  |Bolt-Hole|   Gate] | & Oil   |        |  Syrgaul Tammeraut &     |",
            "  |(Survive)|    |    +---------+        |  Abyssal Rift Core       |",
            "  +---------+ ~~~|~~~ COVE ~~~~~         +--------------------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 8 — The Styes (Levels 11-12)
    // =========================================================================
    {
      title: "The Styes",
      order: 8,
      levelRange: "11-12",
      location: "The Styes",
      description:
        "In the rotting, stilt-built port district known as the Styes, a spate of horrific 'Lantern Ghost' murders masks a cosmic conspiracy. Aided by kindly alchemist Master Refrum, the heroes unmask corrupt councilor Mr. Dory, raid his warehouse, and plunge into the sunken Temple of Tharizdun at Landgrave's Folly to confront the mad aboleth Sgothgah and a growing juvenile kraken.",
      sections: [
        {
          id: "gos-ch8-s1",
          kind: "read-aloud",
          title: "Scene: Fog Over the Sinking Wharves",
          text: "Rotting boardwalks groan over oil-slick harbor water choked with alchemical runoff and dead gulls. Crooked tenements lean together above narrow canals, their shuttered windows smeared with chalk wards against the Lantern Ghost—a killer who struck again last night despite hanging on the gallows a week ago.",
        },
        {
          id: "gos-ch8-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Cosmic Horror & Conspiracy",
          text: "Starting Level: 11. Noir mystery meets Lovecraftian dungeon finale.\n- The Hidden Plot: Centuries ago, the aboleth Sgothgah consumed a cult of Tharizdun in the Endless Nadir and went fanatically mad. Discovering a scarred juvenile kraken, Sgothgah adopted it as a herald of the Chained God and enlisted corrupt Styes councilor Mr. Dory to feed the beast's rapid maturation using fear-harvesting murders ('the Lantern Ghost') and human sacrifices.\n- Key Ally: Master Refrum (kindly elderly alchemist/cleric) shelters the party, supplies local leads, and begs them to clear the name of hanged fisherman Jarme Loveage—who was mind-controlled by Sgothgah—before the real killers strike again.",
        },
        {
          id: "gos-ch8-s3",
          kind: "handout",
          title: "Handout: Master Refrum's Case Notes",
          text: "Jotted in shaky ink beside a sketch of a spiral sigil:\n1. Jarme Loveage confessed to the Lantern Ghost killings in a trance and was hanged—yet two more corpses turned up last night bearing the same glowing spiral mark.\n2. Witnesses saw a pale, wet-skinned figure slipping from the murder alley toward Councilor Mr. Dory's waterfront warehouse.\n3. Sailors swear strange violet lights glow beneath the jagged ruins of Landgrave's Folly out in the bay.",
        },
        {
          id: "gos-ch8-s4",
          kind: "dm-notes",
          title: "Investigating the Styes — Alleys, Frother's & Dory's Warehouse",
          text: "- Crime Scenes & Frother's Tavern: Examining victims (Medicine or Arcana DC 15) reveals mucus-like psychic residue and Tharizdun spiral carvings. Questioning dockside drunks at Frother's (Persuasion or Intimidation DC 14) links Mr. Dory's private barge to midnight deliveries out to Landgrave's Folly.\n- Mr. Dory's Warehouse (Mid-Chapter Dungeon): Guarded by thug-cultists, chuuls, and skum (sea spawn). Inside, Mr. Dory (secretly a mutated, translucent-skinned undead/aberrant servant of the aboleth) operates a hidden winch-lift down to a flooded canal dock.\n- Confronting Mr. Dory: Dory fights fiercely with psychic/necrotic strikes and cult fanatics, attempting to drop into the canal to warn Sgothgah. His office ledger confirms regular blood-tribute shipments to the 'Whisperer' inside Landgrave's Folly.",
        },
        {
          id: "gos-ch8-s5",
          kind: "dm-notes",
          title: "Landgrave's Folly — The Sunken Temple of Tharizdun",
          text: "A crumbling, tide-lashed spire jutting from the outer harbor concealing a flooded catacomb dedicated to the Chained God.\n- Upper Ruined Tower: Crumbling walkways watched by cult fanatics, kraken priests, and cloakers/aberrant sentries. A spiral ramp descends beneath the waterline.\n- Flooded Nave & Whispering Galleries: Murky water filled with psychic static (Wis save DC 14 on entering or suffer brief hallucinations). Guarded by 2–3 chuuls and 4–6 skum/sea spawn loyal to Sgothgah.\n- Sacrificial Holding Pens: Captive Styes citizens awaiting feeding to the kraken; rescuing them weakens Sgothgah's fear-harvesting ritual.",
        },
        {
          id: "gos-ch8-s6",
          kind: "read-aloud",
          title: "Scene: The Abyssal Cradle",
          text: "The drowned cathedral opens into a vast, pillared cistern glowing with sickly violet kelp. Gliding through the dark water, three crimson eyes stacked vertically lock onto your minds as a sleek, tentacled aboleth drifts above a chained pit—from which a colossal, scarred juvenile kraken surges upward in a storm of ink and lightning.",
        },
        {
          id: "gos-ch8-s7",
          kind: "dm-notes",
          title: "Final Boss — Sgothgah the Aboleth & The Juvenile Kraken",
          text: "Climax of Ghosts of Saltmarsh (Level 11–12):\n- Sgothgah (Aboleth, CR 10, enhanced with Tharizdun cultist support / Kraken Priest): Opens from underwater cover using Enslave (Wis save DC 14) on low-Wisdom martial PCs, Lair Actions (grasping tide, psychic phantasms), and Mucous Cloud to force afflicted heroes to stay underwater. Always fights from 3D aquatic angles.\n- The Juvenile Kraken (CR 14): Initially restrained by cult chains in the central pit; Sgothgah or a Kraken Priest uses an action to snap the chains if losing. Uses Fling, Tentacle grapples, Ink Cloud (heavily obscured), and Lightning Storm.\n- Tactical Tip: Give players clear ways to win smartly—e.g., collapsing the temple pillars onto the kraken pit, disrupting the altar's spiral wards to banish the kraken back to the deep, or focus-firing Sgothgah so the unguided juvenile kraken retreats to the open ocean.\n- Epilogue: Defeating Sgothgah ends the Lantern Ghost curse, clears Jarme's name, and crowns the heroes as legendary saviors of the Azure Sea (advance to level 12).",
        },
        {
          id: "gos-ch8-map",
          kind: "dm-notes",
          title: "ASCII Map — The Styes & Landgrave's Folly",
          text: [
            "       N        THE STYES (Left)             LANDGRAVE'S FOLLY (Right)",
            "       ^                                     ~ = Polluted Harbor / Sea",
            "  +------------+   +------------+            # = Door / Gate",
            "  | Master     |===| Frother's  |            = = Submerged Ramp",
            "  | Refrum's   |   |  Tavern    |",
            "  +-----+------+   +-----+------+        +----------------------------+",
            "        |                |               | Upper Spire (Kraken Priests|",
            "  +-----+----------------+------+        |  & Cult Fanatics)          |",
            "  | Murder Alleys (Spiral Marks)|        +--------------+-------------+",
            "  +--------------+--------------+                       = (Waterline)",
            "                 |                       +--------------+-------------+",
            "  +--------------+--------------+        | Flooded Nave (Chuuls &     |",
            "  | Mr. Dory's Warehouse        |        |  Skum)  + [Captive Pens]   |",
            "  | [Winch Lift -> Canal Barge] |        +--------------+-------------+",
            "  +~~~~~~~~~~~~~~|~~~~~~~~~~~~~~+                       #",
            "  ~~~~~~~~~~~~~~~+~~~~~~~~~~~~~~~~~~~>   +--------------+-------------+",
            "              HARBOR BAY                 | * ABYSSAL CRADLE *         |",
            "                                         | Sgothgah (Aboleth) &       |",
            "                                         | Juvenile Kraken Pit        |",
            "                                         +----------------------------+",
          ].join("\n"),
        },
      ],
    },
  ];
}
