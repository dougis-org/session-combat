import type { TemplateChapter } from "../../types";

/**
 * Full 6-chapter DM guide structure for Expedition to the Barrier Peaks (S3).
 * Preserves exact canonical order (1-6), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function s3Chapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Outer Decks (Levels 8-9)
    // =========================================================================
    {
      title: "Outer Decks",
      order: 1,
      levelRange: "8-9",
      location: "Crashed Spaceship",
      description:
        "Commissioned by the Grand Duchy of Geoff to halt bizarre monster raids spilling out of the Barrier Peaks, the party tracks alien spoor to a snowbound cleft concealing the torn hull of a colossal crashed starship. Breaching the outer airlock introduces heroes to seamless alloy corridors, color-coded keycard security, drop chutes, and erratic futuristic technology.",
      sections: [
        {
          id: "s3-ch1-s1",
          kind: "read-aloud",
          title: "Scene: The Metal Cavern in the Ice",
          text: "Wind-scoured snow funnels into a jagged fissure high in the Barrier Peaks, but the stone walls terminate abruptly against a sheer curve of dull gray metal unmarred by chisel or rust. A recessed oval portal stands half-ajar, breathing warm, ozone-sharp air into the alpine cold. Inside, pale strips of sourceless white light flicker along a seamless corridor where strange icons glow beside metallic wall slots.",
        },
        {
          id: "s3-ch1-s2",
          kind: "dm-notes",
          title: "Grand Duchy Hook, Color-Coded Keycards & Tech Rules",
          text: "Starting Level: 8. Patron: A frontier baron acting for the Grand Duke of Geoff hires the party (5,000 gp plus salvage rights) to locate and seal the mountain cavern from which bizarre fungal creatures, metallic beasts, and mutated predators have raided border villages.\n\nColor-Coded Keycard System (Core Progression):\n- Standard doors open via touch-pads, but restricted bulkheads have colored metal trim around a card slot matching their clearance:\n  * Brown (B): Maintenance hatches and unlit 'tween-deck crawlspaces.\n  * Yellow (Y): Medical bays, quarantine wards, and clinics.\n  * Orange (O): Engineering, storage, and general security.\n  * Red (R): Ship security, police posts, and armories.\n  * Violet (V): Science labs, specimen pens, and restricted tech.\n  * Gray (G): Command officers and administrative decks.\n  * Black/Jet (J): Master override, bridge lockdown, and core vaults.\n- Bypassing Locks: Thieves' Tools (DC 18–22) or *Knock* can force a bulkhead, though forcing Red, Violet, Gray, or Black doors risks tripping a local security chime.\n\nFuturistic Tech Identification:\n- Treat alien gadgets as puzzles rather than standard magic (*Detect Magic* reveals nothing). Characters spend 10 minutes inspecting a device and roll Intelligence (Investigation) DC 14 (DC 12 if already familiar with similar ship tech). Success reveals trigger, power cell, and function; failing by 5+ triggers a mishap (wasted charge, flash-burn for 2d6 radiant/lightning, or accidental discharge).\n\nMilestone: Advance to level 9 once the party secures their first two keycards and descends via the drop chutes into Crew Quarters.",
        },
        {
          id: "s3-ch1-s3",
          kind: "dm-notes",
          title: "Hull Breach, Airlock & Reception Concourse (Areas A1–A3)",
          text: "- Area A1 (Alpine Sinkhole & Hull Breach): Snowdrifts hide a 40-ft. gouge torn into the upper hull. Survival DC 13 spots web-footed fungal prints and four-legged predator tracks leading out, plus scorched drag marks inside the breach. Two stray vegepygmy scouts lurk behind buckled hull plates to ambush careless climbers.\n- Area A2 (Outer Airlock & Decontamination Vestibule): Stepping inside closes the outer valve with a pneumatic hiss and triggers a 1-round misting cycle (harmless stinging antiseptic; Con save DC 11 or blinded until the end of next turn). Against the inner bulkhead lies a desiccated crew skeleton in a silver jumpsuit clutching a Brown keycard and a cracked datapad.\n- Area A3 (Reception Concourse & Drop Chutes): A curved white-lit gallery lined with flickering wall murals of ringed planets. A malfunctioning cleaning servo-robot trundles past, spraying foam on muddy boots and turning hostile only if struck. Three vertical drop chutes connect downward:\n  * Chute A (Anti-Grav, brightly lit): Slow, effortless float between decks.\n  * Chute G (Gravity-Active, dim): Moving handholds; Athletics DC 13 or fall 30 ft. (3d6 bludgeoning).\n  * Chute N (Dead, pitch black): Requires ropes or climbing gear.",
        },
        {
          id: "s3-ch1-s4",
          kind: "dm-notes",
          title: "Security Check-In, Armory Locker & 'Tween Decks (Areas A4–A5)",
          text: "- Area A4 (Outer Security Desk & Locker): Guarded by an Orange-trimmed door (unlocked by forcing the jammed latch with Athletics DC 16 or bypassing the cracked keypad with Thieves' Tools DC 16). Inside, a flickering monitor displays static views of lower corridors. A wall locker holds a Laser Pistol (10 charges, 3d6 radiant, 60/180 ft.), 2 Stun Grenades (Con save DC 15 or stunned 1 round in 20-ft. radius), a spare power clip, and an Orange keycard tucked inside a log binder.\n- Area A5 ('Tween-Deck Maintenance Conduit): Accessed via a low Brown-card hatch off Area A3. Completely unlit (4-ft. ceiling; Medium creatures squeeze and move at half speed). Arcing power conduits deal 3d6 lightning damage (Dex save DC 14 for half) to anyone brushing exposed coils (Perception DC 14 to spot). Navigating this crawlspace bypasses locked concourse bulkheads and drops the party near the Crew Quarters repair bay.",
        },
        {
          id: "s3-ch1-s5",
          kind: "dm-notes",
          title: "Outer Deck Hazards, Tactics & Clues",
          text: "Environmental Tone: Keep descriptions grounded in what medieval adventurers perceive—call keycards 'thin painted metal plaques,' laser pistols 'angled silver wands with crystal tips,' and flickering fluorescent strips 'cold white sky-glass.'\n- Lighting States: Main corridors burn bright white; side cabins stay dark until someone touches the glowing wall square; 'tween decks are pitch black.\n- Patrol Threat: A roving quartet of vegepygmies accompanied by a thorny russet-mold hound scouts the concourse every hour. They retreat through maintenance vents if reduced to half numbers, alerting the larger tribe in Chapter 2.\n- Key Clues: The skeleton's jumpsuit bears no wounds—only dried purple lesions around the collar, hinting at the plague that killed the crew long before the crash.",
        },
        {
          id: "s3-ch1-s6",
          kind: "handout",
          title: "Handout: Grand Duchy of Geoff Expedition Warrant",
          text: "BY SEAL OF THE BARONY OF THE HIGH MARCHES (GRAND DUCHY OF GEOFF):\n- Three highland hamlets have suffered night raids by moss-skinned dwarfs wielding bone spears, six-legged panthers, and iron golems that spit blinding fire.\n- Rangers tracked the beasts to a steaming crevasse beneath Mount Torg's northern glacier.\n- Bearers of this warrant are commissioned to enter the crevasse, destroy or seal the source of these unnatural monsters, and report all findings to the Baron's court.\n- Reward: 5,000 gold crowns upon confirmed closure of the incursion, plus full salvage rights to any non-cursed relics recovered.",
        },
        {
          id: "s3-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Outer Decks & Hull Breach",
          text: [
            "        N            OUTER DECKS (LEVEL 1)               # = Bulkhead",
            "        ^                                                = = Chute",
            "              [Alpine Glacier & Snowfield]               ~ = Arc Wire",
            "                          |  |",
            "                    +-----#--+-----+",
            "                    | A1  Hull     |",
            "                    |   Breach     |",
            "                    +-------#------+",
            "                            |",
            "                    +-------+------+",
            "                    | A2 Airlock & |  (Brown Card on Body)",
            "                    | Decon Mist   |",
            "                    +-------#------+",
            "                            |",
            "   +------------+   +-------+---------------+   +-------------+",
            "   | A4 Security#===# A3 Reception Concourse#===# A5 'Tween   |",
            "   | & Armory   |   | (Servo-Bot & Murals)  | B | Conduit ~~~ |",
            "   | (Orange)   |   +---+-------+-------+---+   +------+------+",
            "   +------------+       |       |       |              |",
            "                      [=A=]   [=G=]   [=N=]     (Crawlspace to",
            "                      Chute   Chute   Chute      Crew Quarters)",
            "Legend: A1 Breach | A2 Airlock | A3 Concourse | A4 Security | A5 Conduit",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Crew Quarters (Levels 9-10)
    // =========================================================================
    {
      title: "Crew Quarters",
      order: 2,
      levelRange: "9-10",
      location: "Spaceship Interior",
      description:
        "Below the entry decks stretch the living quarters of the starship's vanished crew—now colonized by a thriving commune of vegepygmies spawned from russet mold. Heroes navigate overgrown bunkrooms, an automated galley tended by erratic dining robots, a quarantined Medical Bay with aggressive autodoc machinery, and a Robot Repair Bay holding higher-clearance keycards.",
      sections: [
        {
          id: "s3-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Rust-Colored Spores in the Dormitory",
          text: "The lift chute opens onto a low-ceilinged corridor smelling of wet mulch and burnt copper. Soft russet fuzz blankets the walls and spills out from sliding cabin doors, muffling the faint rhythm of hollow bone drums echoing deeper down the hall. Through a cracked glass partition to your left, a polished silver arm swivels mechanically over an empty surgical table, waving a gleaming scalpel beneath a blinking amber lamp.",
        },
        {
          id: "s3-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Vegepygmy Ecology & Milestones",
          text: "Starting Level: 9. This deck blends classic dungeon faction play with malfunctioning ship automation.\n\nVegepygmy Tribes & Russet Mold:\n- Origins: Centuries ago, alien russet mold consumed the plague-dead crew and sprouted tribes of plant-flesh humanoids (vegepygmies) led by larger Chiefs and thorny mold-tenders.\n- Russet Mold Hazard: Disturbing thick rust-colored patches releases a 10-ft. spore cloud (Con save DC 14 or poisoned and taking 2d6 poison damage each round until cured with alcohol, sunlight, or *Lesser Restoration*). Fire and cold do not kill russet mold; radiant damage, sunlight, or strong alcohol dissolves it instantly.\n- Tactics: Vegepygmies regenerate (5 hp/round unless struck by fire, cold, or radiant) and drum on hollow bulkheads to rally reinforcements from adjacent cabins.\n\nMilestone: Advance to level 10 after defeating or scattering the Vegepygmy Chief, securing Yellow and Red keycards, and locating the access chutes to the Lounge and Gardens.",
        },
        {
          id: "s3-ch2-s3",
          kind: "dm-notes",
          title: "Staterooms, Vegepygmy Commune & Automated Galley (Areas B1–B3)",
          text: "- Area B1 (Crew Staterooms): Six cramped cabins with fold-down bunks, desiccated skeletons in color-trimmed uniforms, and personal lockers. Searching the officers' cabins (Investigation DC 14) yields a Yellow keycard, 2 glow-rods (permanent torchlight), and small crystal cubes that project silent 3D portraits of smiling alien families.\n- Area B2 (Overgrown Dormitory — Vegepygmy Commune): The main bunk hall has been turned into a terraced fungal village. A Vegepygmy Chief and 2 elite tribal guards (plus 4–6 lesser moldies and 2 thorny hounds) defend a central spore-mound draped in scavenged wire and shiny circuit boards. Stealth or parleying with shiny metal offerings (Persuasion DC 16, though they speak no common tongue) can buy safe passage; combat draws scouts from Area B1 within 2 rounds if the bone drums sound.\n- Area B3 (Automated Galley & Crew Mess): Banks of humming ration dispensers line the walls. Two malfunctioning Dining Servo-Robots glide among bolted tables, chirping pleasantries in an unknown language while forcefully attempting to seat intruders and serve glowing gray nutrient slop (Con save DC 13 or poisoned 1 hour from centuries-old bacterial decay). Refusing service or flipping a table causes the robots to escalate to 'unruly diner restraint' with metal tray-clamps.",
        },
        {
          id: "s3-ch2-s4",
          kind: "dm-notes",
          title: "Medical Bay & Robot Repair Workshop (Areas B4–B5)",
          text: "- Area B4 (Medical Bay & Quarantine Ward): Sealed behind a Yellow-trimmed bulkhead. Inside stand four translucent stasis pods—two cracked open, two holding preserved humanoids covered in dark violet plague blotches. A hovering Medical Robot scans any injured character and attempts to drag them onto the Autodoc table for 'emergency quarantine inoculation' (needle injection: Con save DC 15 or paralyzed 1 minute while it scans for infection). Calming or fooling it with a Yellow keycard and Medicine/Investigation DC 15 unlocks the pharmacy cabinet: 4 Healing Canisters (restore 4d8+4 hp and cure disease) and 2 Anti-Radiation Ampoules.\n- Area B5 (Robot Repair Bay & Parts Locker): Secured by an Orange door (or reachable from Chapter 1's 'tween-deck conduit). Overhead gantry arms spark wildly; a heavy Utility Repair Drone welds scrap plates onto a broken security chassis. The drone ignores anyone wearing a crew jumpsuit or flashing an Orange/Red card. A fallen security technician pinned beneath a toppled hoist carries a Red keycard, a Needler Pistol (12 darts, 2d4 piercing + Con DC 14 sleep toxin), and 3 full power cells.",
        },
        {
          id: "s3-ch2-s5",
          kind: "dm-notes",
          title: "Deck Hazards, Faction Interplay & Loot",
          text: "- Robot vs. Vegepygmy Friction: The vegepygmies fear the Medical and Repair robots because their disinfectant sprays and welding torches burn russet mold. Clever players can lure vegepygmies into the Medical Bay or open the Quarantine door to spark a three-way melee.\n- Electrical Arc Hazard: Loose cabling in Area B5 jolts anyone striking machinery with metal weapons (2d6 lightning, Dex DC 14 half).\n- Key Loot & Clues: Yellow keycard (Area B1), Red keycard (Area B5), Healing Canisters, Needler Pistol, and a medical wall chart showing silhouettes of humanoids with spreading violet nodes—proof that a lethal contagion struck the vessel mid-voyage.",
        },
        {
          id: "s3-ch2-s6",
          kind: "handout",
          title: "Handout: Keycard Colors & Tech Testing Flowchart",
          text: "FIELD GUIDE TO STARSHIP PLAQUES & STRANGE DEVICES:\n- Keycard Trim Colors (match plaque to wall slot):\n  [Brown] Crawlspaces & Vents   |  [Yellow] Clinics & Medical\n  [Orange] Repair & Storage     |  [Red] Security & Armories\n  [Violet] Labs & Specimen Pens |  [Gray] Officers & Command\n  [Black] Master Bridge Lock\n- Testing Unknown Metal Wands & Boxes:\n  1. Check for a removable cylinder (power cell) at the grip.\n  2. Look for a sliding catch (safety) before pressing studs.\n  3. Never point the crystal lens toward your face while testing.\n  4. Color-banded canisters with needles are usually medicine—unless the band is bright red-and-black (hazard/sedative).",
        },
        {
          id: "s3-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Crew Quarters & Medical Bay",
          text: [
            "        N           CREW QUARTERS (LEVEL 2)              # = Bulkhead",
            "        ^                                                = = Chute",
            "   +--------------+       [=A=] [=G=]        +-----------*--+",
            "   | B4 Medical   |         |     |          | B5 Robot     |",
            "   | Bay & Stasis #====+----+-----+----+=====# Repair Bay   |",
            "   | (Yellow Key) |  Y | Main Corridor | O   | (Red Card)   |",
            "   +--------------+    +---+-------+---+     +-------+------+",
            "                           |       |                 |",
            "   +--------------+        |       |         +-------+------+",
            "   | B1 Officer   #--------+       +---------# B3 Automated |",
            "   | Staterooms   |        |                 | Galley & Mess|",
            "   | (Yellow Key) |        |                 | (Servo-Bots) |",
            "   +--------------+   +----#----+            +--------------+",
            "                      | B2 Mold |",
            "                      |Dormitory|  (Vegepygmy Chief & Drums)",
            "                      | Commune |",
            "                      +----#----+",
            "                           |",
            "                      [=Down Chute=] --> To Lounge & Gardens",
            "Legend: B1 Cabins | B2 Vegepygmies | B3 Mess | B4 Med-Bay | B5 Repair",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — The Lounge and Gardens (Level 10)
    // =========================================================================
    {
      title: "The Lounge and Gardens",
      order: 3,
      levelRange: "10",
      location: "Spaceship Interior",
      description:
        "Beyond the Officer's Lounge stretches a massive domed hydroponic biosphere whose life-support controls locked on eternal humid twilight. Centuries of unchecked growth have turned the botanical gardens into an alien jungle prowled by carnivorous plants, a deceptive mimic-predator perched on a mossy stump, an escaped mind flayer with intellect devourers, and a colossal froghemoth ruling the flooded irrigation basin.",
      sections: [
        {
          id: "s3-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Beneath the Artificial Sun-Dome",
          text: "Warm, blossom-heavy mist rolls through the parted blast doors as steel corridors give way to a towering vaulted conservatory. Overhead, cracked luminous panels cast a bruised amber twilight across weeping neon-blue vines, waist-high crimson ferns, and shattered glass walkways. Near the center of a quiet mossy clearing, a plump white-furred creature with long floppy ears sits atop a rotting stump, twitching its nose calmly as you approach.",
        },
        {
          id: "s3-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Biosphere Hazards & Milestones",
          text: "Starting Level: 10. This chapter is the heart of S3's weird-fantasy jungle crawl—reward sharp observation and caution over rushing forward.\n\nBiosphere Environmental Rules:\n- Overgrown Terrain: Thick alien undergrowth off the stone footpaths counts as difficult terrain and grants light obscurement beyond 30 ft.\n- Malfunctioning Sprinklers: Every 20 minutes, overhead nozzles shower the dome in warm, slightly acidic nutrient mist for 2 rounds (extinguishes open torches; Advantage on Stealth due to hiss).\n- Specimen Containment Failure: Several alien creatures originally stored in the Menagerie (Chapter 4) migrated into the Gardens for food and water, creating a food chain from vegepygmies up to the froghemoth.\n\nMilestone: Securing the Violet keycard and surviving the Botanical Dome's apex threats prepares the party for the Activity Deck (retain level 10, advancing to 11 midway through Chapter 4 or after clearing the Froghemoth).",
        },
        {
          id: "s3-ch3-s3",
          kind: "dm-notes",
          title: "Officer's Lounge, Carnivorous Thicket & The Stump (Areas C1–C3)",
          text: "- Area C1 (Officer's Observation Lounge): Plush vinyl booths, a cracked panoramic screen displaying static mountain rock, and an automated bar. Two malfunctioning Dining Servo-Robots wheel between tables offering luminescent green cocktails (ingesting deals 3d6 poison damage, Con DC 14 half) and attack if patrons ignore their dress-code chime. Behind the bar counter lies a Violet keycard and a laser-etched silver flask worth 400 gp.\n- Area C2 (Botanical Dome & Carnivorous Thicket): A labyrinth of curving footpaths choked by mutant off-world flora:\n  * Tri-Flower Fronds (3): Orange-cupped blossoms that fire sleep pollen (Con DC 14), acid sap (3d6 acid), and grasping vine tendrils.\n  * Gas Spores (4): Bobbing fungal globes resembling beholders (Nature DC 15 to identify; exploding releases virulent spores, Con DC 14).\n- Area C3 (The Clearing of the Stump): One of D&D's most famous ambushes. The adorable 'bunnyoid' atop the mossy stump is merely the lure-appendage of a Wolf-in-Sheep's-Clothing—a tree-stump predator with hidden eye-stalks, a toothed trunk-maw, and subterranean root-tentacles (Perception or Nature DC 16 notices the stump's subtle breathing and lack of footprints around the bunnyoid). It waits until a hero leans in to pet the creature before grappling with three root-tendrils.",
        },
        {
          id: "s3-ch3-s4",
          kind: "dm-notes",
          title: "Sunken Conservatory & Flooded Swamp Basin (Areas C4–C5)",
          text: "- Area C4 (Sunken Conservatory Ruins): Collapsed steel trellises overlook a shattered research gazebo. An escaped Mind Flayer accompanied by 2 Intellect Devourers has claimed the upper catwalk as a hunting blind, preying on wandering vegepygmies and curious explorers. The mind flayer opens with *Mind Blast* from elevated cover while the intellect devourers leap down to target stunned spellcasters. Inside the gazebo's waterproof locker sit 2 Anti-Grav Belts (grant 30-ft. fly speed while powered) and the Botanist's Field Slate (see Handout).\n- Area C5 (Flooded Hydroponic Swamp Basin): Broken irrigation mains have drowned the eastern garden in 4 feet of murky, warm water teeming with luminescent algae. Lurking submerged is the iconic Froghemoth—a gargantuan three-eyed, four-tentacled alien amphibian. (DM Note: If you prefer saving the Froghemoth for the Chapter 6 flooded reactor-pit finale per the campaign encounter list, place its shed translucent skin, massive webbed tracks, and a pair of mutated swamp-trolls or vegepygmy hunters here to foreshadow its descent into the lower engineering sump!)",
        },
        {
          id: "s3-ch3-s5",
          kind: "dm-notes",
          title: "Apex Boss Tactics — Froghemoth & Mind Flayer",
          text: "- Froghemoth Tactics: Attacks from partial cover in deep water, using its 20-ft. tongue to yank lightly armored targets into its bite and swallow them whole. Crucially, lightning damage does NOT harm the Froghemoth—instead, electricity jolts its alien nervous system, slowing its speed by half, penalizing its AC by 2, and limiting it to a single action/bonus action on its next turn (reward Nature/Arcana DC 15 or trial-and-error discovery!).\n- Mind Flayer Tactics: Avoids fair brawls. If reduced below half HP, it uses *Plane Shift* or flees via the Maintenance Duct toward the Activity Deck Theater (Chapter 4), becoming a recurring menace.\n- Loot & Clues: Violet keycard (Area C1), 2 Anti-Grav Belts (Area C4), Laser Rifle with 12 charges (half-buried in the swamp mud beside a dead security officer in Area C5, Investigation DC 15), and logs revealing the ship carried live alien specimens for a distant research world.",
        },
        {
          id: "s3-ch3-s6",
          kind: "handout",
          title: "Handout: Chief Botanist's Damaged Field Slate",
          text: "RECOVERED GLASS SLATE (CRACKED, PARTIAL DISPLAY):\n- LOG 412: Containment power failed across Deck 4 Menagerie. Specimen #19 (mimic-stump predator) rooted itself in Central Clearing; do NOT approach the small furred decoy.\n- LOG 414: Psionic cephalopod specimen sighted near Conservatory Gazebo. Crew sent to recapture it never returned.\n- LOG 417: Irrigation pumps ruptured. The tri-ocular amphibian from Tank 9 broke free into the East Basin. Note for security teams: stun-arcs do not kill it, but electrical shocks severely impair its motor reflexes.\n- LOG 419: Quarantine seal engaged. No relief coming. Leaving my Violet clearance badge behind the Lounge bar.",
        },
        {
          id: "s3-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Officer's Lounge & Botanical Dome",
          text: [
            "        N         LOUNGE & HYDROPONIC GARDENS            # = Bulkhead",
            "        ^                                                ~ = Swamp",
            "   +-------------+      [=From Crew Quarters=]           * = Flora",
            "   | C1 Officer  |                 |",
            "   | Lounge &    #=================+===================+",
            "   | Bar (Violet)|                 |                   |",
            "   +-------------+     +-----------#-----------+       |",
            "                       | C2 Botanical Thicket  |       |",
            "                       | * Tri-Flowers & Gas * |       |",
            "                       +-----+-----------+-----+       |",
            "                             |           |             |",
            "               +-------------#---+   +---#-------------+---+",
            "               | C3 Stump        |   | C5 Flooded Swamp    |",
            "               | Clearing        #===# Basin ~ ~ ~ ~ ~ ~ ~ |",
            "               | (Bunnyoid Lure) |   | (Froghemoth Lair) ~ |",
            "               +--------+--------+   +----------+----------+",
            "                        |                       |",
            "               +--------#--------+              |",
            "               | C4 Conservatory |=== [=Down Chute to Activity Deck=]",
            "               | (Mind Flayer)   |",
            "               +-----------------+",
            "Legend: C1 Lounge | C2 Thicket | C3 Stump | C4 Gazebo | C5 Swamp Basin",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Activity Deck (Levels 10-11)
    // =========================================================================
    {
      title: "Activity Deck",
      order: 4,
      levelRange: "10-11",
      location: "Spaceship Interior",
      description:
        "Designed for crew recreation, combat training, and off-world specimen display, the Activity Deck is a chaotic showcase of broken sci-fi wonders. Heroes face patrolling Police and Medical Robots enforcing dead curfews, a Gymnasium where Boxing and Karate Robots duel endlessly, a shattered Alien Menagerie, a flickering Holographic Theater, and a variable-gravity armory annex.",
      sections: [
        {
          id: "s3-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Curfew Bells on the Promenade",
          text: "A cheerful brassy chime rings out as you step onto a wide terrazzo promenade lined with glowing marquees and shattered display windows. Down the concourse, two cylindrical steel sentinels with flashing crimson domes glide smoothly on silent treads, broadcasting crisp commands in an alien tongue. From behind double doors marked with stylized sparring silhouettes comes the rhythmic thud of metal fists slamming against padded steel.",
        },
        {
          id: "s3-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Curfew Protocol & Milestones",
          text: "Starting Level: 10. The Activity Deck is an open sandbox of five distinct wings connected by a central promenade.\n\nSecurity Curfew & Robot Roles:\n- Police Robots: Armored wheeled sentinels equipped with stun-batons (2d8 lightning + Con DC 15 stun) and paralysis gas canisters (20-ft. cone, Con DC 15). They demand Red or Gray keycards from anyone in the promenade; showing a Red card buys a 10-minute 'authorized patrol' pass (Deception or Performance DC 14).\n- Medical Robots: Non-lethal support drones that shadow Police patrols. If a hero drops to 0 HP or is paralyzed, a Medical Robot attempts to haul them to a holding cell rather than killing them—creating dramatic rescue opportunities.\n\nMilestone: Advance to level 11 after resolving the Gymnasium and Menagerie encounters and unlocking the security lift down to Lower Engineering.",
        },
        {
          id: "s3-ch4-s3",
          kind: "dm-notes",
          title: "Promenade, Automated Gymnasium & Menagerie (Areas D1–D3)",
          text: "- Area D1 (Curfew Promenade): A 30-ft.-wide central concourse with benches, dry fountains, and Red-trimmed security barriers. One Police Robot and one Medical Robot sweep the promenade every 15 minutes; hiding inside side alcoves requires Stealth DC 14.\n- Area D2 (Automated Gymnasium & Sparring Ring): A padded athletic hall housing the iconic Boxing Robot (heavy padded pistons, devastating knockback punches) and Karate Robot (articulated limbs, martial arts counter-strikes, high AC). Both machines are locked in competitive sparring protocols. Players can fight both, challenge one in single combat under ring rules, or access the wall scoreboard console (Investigation DC 15) to set them into a championship bout against EACH OTHER—leaving the battered victor easy to finish or deactivate! Winning or clearing the ring unlocks the trophy locker holding a Red security badge and 2 Stim-Injectors (+20 temp HP, advantage on Dex saves for 10 minutes).\n- Area D3 (The Alien Menagerie & Specimen Pens): Rows of transparent force-field cages, most shattered or dead. Loose beasts prowl the aisles: 2 Displacer Beasts stalking the shadows, a ferocious golden-furred Aurumvorax chewing through copper power conduits (vulnerable to grappling restraint, deadly multi-clawed burrower), and chittering bands of mutant ratoids and monkeyoids. One intact Violet-card stasis pen still holds an undamaged Blaster Rifle (10 charges, 4d8 radiant/force) and a preserved sample of alien star-metal.",
        },
        {
          id: "s3-ch4-s4",
          kind: "dm-notes",
          title: "Holographic Theater & Gravity Armory Annex (Areas D4–D5)",
          text: "- Area D4 (Grand Holographic Theater): Plush tiered seating faces a vast stage where flickering holographic projectors replay looping scenes of alien starships and theatrical duels. Dim shifting light grants concealment to any surviving Mind Flayer/Intellect Devourers from Chapter 3 or a pair of cloaked Security Drones patrolling the catwalks. Reaching the locked projection booth (Orange or Violet card, or Thieves' Tools DC 17) uncovers a Gray Command Keycard dropped by an off-duty bridge officer, plus holographic newsreels showing the outbreak of the starship plague.\n- Area D5 (Gravity Gym & Armory Annex): Secured by a Red-trimmed door. A dial near the entry adjusts room gravity between Low-G (double jump distance, ranged weapon range doubled, Strength checks at disadvantage) and High-G (speed halved, flying impossible, heavy melee slams add +1d6 bludgeoning). Manipulation during combat lets clever heroes pin heavy robots under High-G! The rear rack holds 2 Laser Pistols, 3 Fragmentation Grenades (5d6 piercing/fire, Dex DC 15 half, 20-ft. radius), and a spare power pack.",
        },
        {
          id: "s3-ch4-s5",
          kind: "dm-notes",
          title: "Deck Tactics, Creative Solutions & Rewards",
          text: "- Non-Combat Solutions: Encourage players to exploit the ship's literal-minded automation—flashing stolen keycards, wearing officer uniforms from Chapter 2, flipping the Gravity Gym dial, or pitting the Boxing and Karate robots against each other.\n- Menagerie Chaos: Opening the Aurumvorax's pen or luring Displacer Beasts into the Promenade triggers an immediate showdown between the alien beasts and the Police Robots, clearing the corridor without costing the party spell slots.\n- Key Progression Loot: Gray Command Keycard (Area D4 projection booth—essential for Lower Engineering's Powered Armor Bay and Command Bridge), Blaster Rifle (Area D3), Fragmentation Grenades (Area D5).",
        },
        {
          id: "s3-ch4-s6",
          kind: "handout",
          title: "Handout: Activity Deck Automated Security Broadcast",
          text: "LOOPING CHIME & WALL-SCREEN DISPLAY (TRANSLATED BY PICTOGRAPHS):\n- [RED ICON] CURFEW IN EFFECT — Unauthorized personnel without Red or Gray clearance will be detained by Patrol Units.\n- [GYM ICON] SPARRING RING NOTICE — Automated Combat Trainers (Boxer-IV & Martial-VII) remain active. Do not alter Match Mode while standing inside the chalk boundary.\n- [ZOO ICON] CONTAINMENT WARNING — Pens 2, 4, and 7 offline. Dangerous off-world fauna loose in Sector 4. Stasis Pen 11 remains sealed under Violet clearance.\n- [THEATER ICON] Evening projection paused at reel 4. Officer badge recovery required in Upper Booth.",
        },
        {
          id: "s3-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Activity Deck & Menagerie",
          text: [
            "        N            ACTIVITY DECK (LEVEL 4)             # = Bulkhead",
            "        ^                                                = = Chute",
            "   +----------------+       [=From Gardens=]      +--------------+",
            "   | D2 Automated   |              |              | D3 Alien     |",
            "   | Gymnasium      #======+-------+-------+======# Menagerie    |",
            "   | (Boxer/Karate) |      | D1 Promenade  |   V  | (Beasts &    |",
            "   +----------------+      | (Police Bots) |      |  Stasis Pen) |",
            "                           +---+-------+---+      +--------------+",
            "                               |       |",
            "   +----------------+          |       |          +--------------+",
            "   | D4 Holographic #----------+       +----------# D5 Gravity   |",
            "   | Theater &      |          |               R  | Gym & Armory |",
            "   | Booth (Gray)   |          |                  | (G-Dial)     |",
            "   +----------------+          |                  +--------------+",
            "                        [=Security Lift=]",
            "                      (Red/Gray -> Lower Engineering)",
            "Legend: D1 Promenade | D2 Gym | D3 Menagerie | D4 Theater | D5 Armory",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Lower Engineering (Level 11)
    // =========================================================================
    {
      title: "Lower Engineering",
      order: 5,
      levelRange: "11",
      location: "Spaceship Interior",
      description:
        "Deep in the ship's industrial belly lie the Cargo Loading Bay, Robot Barracks, and humming Power Core. Fighting past strafing Fighter-Interceptor Droids, electrified machinery, and leaking radiation conduits, the party can claim legendary suits of Powered Armor and overcome lifelike Security Androids guarding the master keycard to the Command Bridge.",
      sections: [
        {
          id: "s3-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Thunder of the Dying Reactor",
          text: "The lift doors grind apart to reveal a cavernous iron-ribbed deck vibrating with a deep, teeth-rattling hum. Overhead gantries crisscross a dimly lit cargo bay where blue sparks cascade intermittently from cracked conduits. Along the far wall, rows of armored humanoid silhouettes stand motionless in glowing charging alcoves, while a sleek wedge-shaped metal flyer hovers silently near the ceiling, its crimson optic lens sweeping across the floor.",
        },
        {
          id: "s3-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Reactor Hazards & Milestones",
          text: "Starting Level: 11. Lower Engineering raises the stakes with military-grade security and environmental dangers.\n\nEngineering Environmental Hazards:\n- Electrified Machinery Zones: Crosshatched generator banks crackle with rogue current. Any creature striking machinery with a metal weapon or ending its turn within 5 ft. of an exposed coil must make a Dexterity save (DC 16) or take 4d6 lightning damage (half on success).\n- Radiation Leak (Power Core): Spending more than 10 minutes in the unshielded reactor ring without lead aprons, Powered Armor, or Anti-Radiation Ampoules triggers a Constitution save (DC 15) or inflicts 3d8 necrotic/radiant damage and 1 level of exhaustion (curable by *Greater Restoration* or Healing Canisters).\n- Flickering Power: Every 3 rounds in Area E3, overhead lights cut out for 1 round (total darkness) before emergency red lamps kick back on.\n\nMilestone: Securing the Black/Jet Master Keycard from the Android Security Post unlocks the Command Bridge lift (Chapter 6).",
        },
        {
          id: "s3-ch5-s3",
          kind: "dm-notes",
          title: "Cargo Loading Bay & Robot Barracks (Areas E1–E2)",
          text: "- Area E1 (Loading Area & Cargo Bay): A vast vaulted hold stacked with alloy freight containers and stalled hover-sleds. A Fighter-Interceptor Droid (flying security craft with twin laser repeaters and strafing maneuverability) patrols 30 ft. up alongside 2 malfunctioning Servo-Robots. Use shipping crates for full cover; shooting out the overhead magnetic crane (AC 15, 25 HP) drops a cargo net that grounds the interceptor for 1 round. Sealed crates hold 4 spare Power Cells, 2 lead-lined radiation aprons, and rare star-metal ingots worth 3,000 gp.\n- Area E2 (Robot Barracks & Charging Alcoves): A stark hall lined with 12 vertical charging bays containing dormant Boxing, Karate, and Police Robots. Passing quietly with a Red or Gray keycard keeps them powered down. However, tripping the intruder alarm (failing to disable the bulkhead sensor with Thieves' Tools DC 18) or starting a loud battle in the adjacent hall awakens 2 Boxing Robots and 2 Karate Robots immediately, with additional units powering up every 3 rounds unless the wall breaker box (AC 14, 30 HP) is smashed.",
        },
        {
          id: "s3-ch5-s4",
          kind: "dm-notes",
          title: "Power Core, Powered Armor Bay & Android Post (Areas E3–E5)",
          text: "- Area E3 (Power Core & Reactor Conduit): A circular chamber surrounding a pulsing blue-white containment pillar behind cracked quartz shielding. Electrified coils and radiation leaks punish lingering. An engineering console (Investigation DC 16) allows the party to reroute auxiliary power—either shutting down the Robot Barracks (Area E2), restoring anti-grav to dead chutes, or weakening the Bridge turret grid in Chapter 6.\n- Area E4 (Powered Armor Maintenance Bay): Locked behind a Violet/Gray vault door. Inside stand two gleaming, articulated suits of Powered Armor mounted in hydraulic cradles (one fully charged, one at 50% power). Donning and calibrating a suit takes 10 minutes and an Intelligence (Investigation) DC 15 check:\n  * Powered Armor Stats: Grants AC 20, sets Strength to 22 (+6), seals the wearer against radiation, poison gas, and vacuum, grants 30-ft. jump-jet flight, and includes a built-in Wrist Laser (3d8 radiant, 10 charges). Runs for 24 hours per fusion cell.\n- Area E5 (Android Security Post & Bridge Lift): Guarding the heavy blast doors to the Command Bridge stand 3 Security Androids—eerily lifelike synthetic humans clad in dark gray uniforms, armed with Blaster Rifles and stun-grenades. Androids possess built-in Yellow and Violet frequency keys and fight with disciplined focus-fire, using doorways as choke points. Their squad leader carries the Jet Black Master Override Card required to summon the Bridge Lift.",
        },
        {
          id: "s3-ch5-s5",
          kind: "dm-notes",
          title: "Tactical Notes, Android Roleplay & Rewards",
          text: "- Talking to the Androids: Unlike crude robots, Security Androids speak fluently (use *Comprehend Languages* or *Tongues*). They believe the ship is still under quarantine lockdown and will hesitate for 1–2 rounds if a hero presents a Gray Command Keycard and claims to be a relief quarantine inspector (Deception DC 18). If exposed, they fight relentlessly to prevent contagion from reaching the Bridge.\n- Power Armor Balance: Powered Armor feels gloriously overpowered—let the party enjoy smashing through steel bulkheads and shrugging off radiation! Keep tension high in Chapter 6 via limited battery charges, tight corridors, and smart AI countermeasures.\n- Key Loot: 1–2 suits of Powered Armor (Area E4), Jet Black Master Keycard (Area E5), Blaster Rifles, Fusion Cells, and Reactor Schematic Logs.",
        },
        {
          id: "s3-ch5-s6",
          kind: "handout",
          title: "Handout: Engineering Hazard & Powered Armor Placard",
          text: "STAMPED METAL PLATE BOLTED BESIDE THE ARMOR CRADLE:\n- [YELLOW TRIANGLE] REACTOR SECTOR RADIATION HAZARD — Unshielded exposure exceeds safe limits within 10 minutes. Wear lead aprons or sealed environmental suits.\n- [BLUE BOLT] HIGH-VOLTAGE CONDUITS — Do not contact exposed floor coils with ferrous blades or poles.\n- [ARMOR STARTUP SEQUENCE]:\n  1. Step into rear chassis; pull shoulder latches until green lamp lights.\n  2. Seat fusion cylinder into dorsal port (twist clockwise).\n  3. Tap left wrist stud once for visor HUD; twice for thruster lift; depress right thumb-catch for forearm emitter.",
        },
        {
          id: "s3-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Lower Engineering & Power Core",
          text: [
            "        N          LOWER ENGINEERING (LEVEL 5)           # = Bulkhead",
            "        ^                                                ~ = Rad/Arc",
            "   +---------------+     [=From Activity Deck=]     +-------------+",
            "   | E2 Robot      |               |                | E4 Powered  |",
            "   | Barracks      #=======+-------+-------+========# Armor Bay   |",
            "   | (Alcoves)     |   R   | E1 Cargo Bay  |   G/V  | (2 Suits)   |",
            "   +---------------+       | (Interceptor) |        +-------------+",
            "                           +-------#-------+",
            "                                   |",
            "                           +-------+-------+",
            "                           | E3 Power Core |",
            "                           | ~~~~ [O] ~~~~ |  (Rad Leak & Console)",
            "                           +-------#-------+",
            "                                   |",
            "                           +-------+-------+",
            "                           | E5 Android    |  (3 Security Androids,",
            "                           | Security Post |   Jet Black Keycard)",
            "                           +-------#-------+",
            "                                   | J",
            "                          [=Bridge Lift=]",
            "Legend: E1 Cargo | E2 Barracks | E3 Reactor | E4 Armor | E5 Androids",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — The Bridge (Levels 11-12)
    // =========================================================================
    {
      title: "The Bridge",
      order: 6,
      levelRange: "11-12",
      location: "Spaceship Bridge",
      description:
        "Ascending the armored core lift, the party breaches the starship's Command Bridge—triggering the Final Security Lockdown. Fighting past twin Fighter-Interceptor Droids, automated turrets, and a semi-coherent Ship's AI enforcing an ancient plague quarantine, the heroes uncover the truth of the wreck, face any surviving apex horror in the flooded drainage sump, and decide the starship's ultimate fate.",
      sections: [
        {
          id: "s3-ch6-s1",
          kind: "read-aloud",
          title: "Scene: The Silent Helm of a Fallen Star",
          text: "Crimson emergency strobes bathe a sweeping semicircular command deck lined with dark crystal consoles and empty swivel chairs. Ahead, a vast curved viewport reveals only jagged slabs of Barrier Peaks granite pressed tight against cracked armored glass. At the center of the bridge, a translucent holographic sphere of unfamiliar constellations rotates slowly above a humming pedestal, and a calm, resonant voice echoes from the ceiling speakers as armored blast shutters slam shut behind you.",
        },
        {
          id: "s3-ch6-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Final Lockdown & Climax Options",
          text: "Starting Level: 11 (advancing to 12 upon concluding the expedition). The Bridge delivers both a tactical sci-fi finale and a meaningful campaign-shaping decision.\n\nFinal Security Lockdown:\n- Entering Area F1 without first routing auxiliary power in Chapter 5 activates the full Bridge defense grid: sealed blast shutters, 2 Fighter-Interceptor Droids, 1 elite Karate Robot escort, and 2 ceiling stun-turrets (AC 17, 40 HP each; fire 3d6 lightning + Con DC 15 stun).\n- If the party weakened the grid at the Power Core (Area E3), the ceiling turrets start offline and blast shutters remain cracked open.\n\nTemplate Encounter Tie-In — The Flooded Reactor Sump (Area F5):\n- If you saved the Froghemoth for the grand finale (or if a second specimen lurked deep in the ship's warm drainage reservoir), run the climactic Froghemoth + Vegepygmy Chief ambush in Area F5 when the party opens the emergency escape shaft!",
        },
        {
          id: "s3-ch6-s3",
          kind: "dm-notes",
          title: "Central Vestibule, Captain's Ready Room & Main Bridge (Areas F1–F3)",
          text: "- Area F1 (Central Command Vestibule): A circular armored ante-chamber behind Jet Black blast doors. Two Fighter-Interceptor Droids sweep down from ceiling docking bays while a Karate Robot blocks the bridge threshold. Low tactical holo-tables provide half cover; destroying the ceiling docking relay (AC 16, 35 HP) prevents droids from recharging shields.\n- Area F2 (Captain's Ready Room & Quarantine Vault): Unlocked with a Gray or Black keycard. Behind an alloy desk sits the desiccated corpse of the ship's Captain in a pristine silver-gray dress uniform, clutching a biometric Captain's Signet and a personal log-cube. Translating the log (*Comprehend Languages* or Bridge terminal) reveals the ship's tragic history: an incurable alien plague wiped out the crew, and the dying Captain deliberately crashed into a remote, uninhabited mountain range to spare populated worlds, locking all bulkheads under permanent quarantine.\n- Area F3 (Main Command Bridge & Helm): Banks of blinking telemetry screens show the ship's hull integrity (18%), remaining fusion core life (decades), and live feeds of every deck the party traversed. From the Master Console, heroes can unlock or seal any bulkhead on the ship, disable all surviving robots, or access the Ship's AI directly.",
        },
        {
          id: "s3-ch6-s4",
          kind: "dm-notes",
          title: "Ship's AI Core, Flooded Sump & Starship's Fate (Areas F4–F5)",
          text: "- Area F4 (Ship's AI & Mainframe Computer Core): A glass-walled server vault pulsing with cold blue light behind the helm. The Ship's AI ('STAR-MIND') is fractured by centuries of crash damage, oscillating between courteous command assistance and lethal quarantine extermination. Players can resolve the AI in three ways:\n  1. Command Override: Present the Captain's Signet and Jet Black Card plus Persuasion or Investigation DC 17 to prove the plague is dead and assume acting-command authority.\n  2. Logical Paradox / Reprogramming: Three successful Arcana/Investigation checks (DC 17) before two failures convince the AI that its quarantine protocol has been breached by local wildlife and must be reset.\n  3. Physical Shutdown: Smash the 3 crystalline cooling relays (AC 18, 50 HP each) while dodging automated arc-discharges (4d6 lightning, Dex DC 16 half) and a final Security Android guardian.\n- Area F5 (Flooded Sub-Bridge Drainage Sump & Escape Hatch): Beneath a floor hatch behind the Bridge lies the warm flooded sump connecting to the reactor cooling runoff and an emergency surface-escape chute. Ideal arena for the climactic Froghemoth showdown if not slain in Chapter 3, after which the escape chute shoots the heroes safely back onto the snowy slopes of the Barrier Peaks.",
        },
        {
          id: "s3-ch6-s5",
          kind: "dm-notes",
          title: "Deciding the Starship's Fate & Campaign Epilogue",
          text: "Once the AI is pacified or shut down, the Master Bridge Console offers three dramatic endings:\n1. Total Quarantine Seal: Engage permanent bulkhead lockdown and trigger controlled hull-breach charges to collapse the mountain glacier over the wreck. The Grand Duchy of Geoff is safe from alien monsters and destabilizing weapons, and the Baron pays the full 5,000 gp reward.\n2. Claim & Salvage the Wreck: Shut down hostile robots and hand the starship's location to the Grand Duke's royal wizards (or keep it as a secret fortress). Futuristic tech slowly leaks into the campaign world, sparking new arcs with rival kingdoms and planar factions.\n3. Reactor Self-Destruct: Arm a 30-minute core overload to vaporize the plague vault and every remaining alien beast. Run a breathless skill-challenge escape up the Anti-Grav Chutes and Area F5 Escape Hatch before the mountain erupts in a pillar of blue fire.\n\nFinal Rewards: Advance to level 12; surviving futuristic gear (Powered Armor, laser/blaster weapons, Anti-Grav Belts) functions until its finite power cells run dry, keeping long-term campaign balance intact.",
        },
        {
          id: "s3-ch6-s6",
          kind: "handout",
          title: "Handout: Ship's Plague Quarantine Log & Bridge Override Console",
          text: "CAPTAIN'S FINAL LOG (PLAYBACK FROM BRIDGE TERMINAL):\n- 'Day 47 of Contagion. Medical bay lost. Ninety-four percent crew mortality. Specimen decks unstable. I am setting crash-trajectory into an unpopulated alpine range on this primitive world and engaging Permanent Quarantine Lockdown. Whoever finds this vessel: do NOT release the stasis pods in Deck 2.'\n\nMASTER OVERRIDE CONSOLE — SELECT COMMAND:\n- [OPTION 1 — SEAL] Lock all decks, deactivate robots, collapse outer hull entry.\n- [OPTION 2 — STAND DOWN] Cancel quarantine, open all bulkheads, grant full salvage access.\n- [OPTION 3 — PURGE] Initiate 30-minute reactor overload; open Emergency Surface Chute (Area F5).",
        },
        {
          id: "s3-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Command Bridge & AI Core",
          text: [
            "        N           COMMAND BRIDGE (LEVEL 6)             # = Bulkhead",
            "        ^                                                ~ = Sump",
            "                [Mountain Granite Outside Viewport]",
            "               +------------------------------------+",
            "              /        F3 Main Command Bridge        \\",
            "             |    [Helm]   (Holo-Star)   [Tactical]   |",
            "   +---------+---+--------------+---------------+-----+---------+",
            "   | F2 Captain  #              |               # F4 Ship's AI  |",
            "   | Ready Room  |   [Master Override Console]  | Mainframe Core|",
            "   | (Signet/Log)|              |               | (3 Relays)    |",
            "   +-------------+------+-------+-------+-------+---------------+",
            "                        |               |",
            "                 +------#---------------#------+",
            "                 | F1 Central Command Vestibule|",
            "                 | (2 Interceptors & Turrets)  |",
            "                 +------+---------------+------+",
            "                        | J             |",
            "                 [=Bridge Lift=]  +-----#------------+",
            "                                  | F5 Flooded Sump  |",
            "                                  | ~ ~ (Escape) ~ ~ |",
            "                                  +------------------+",
            "Legend: F1 Vestibule | F2 Ready Room | F3 Bridge | F4 AI Core | F5 Sump",
          ].join("\n"),
        },
      ],
    },
  ];
}
