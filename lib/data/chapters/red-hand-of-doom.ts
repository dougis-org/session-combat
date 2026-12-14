import type { TemplateChapter } from "../../types";

/**
 * Full 5-chapter DM guide structure for Red Hand of Doom (RHoD).
 * Preserves exact canonical order (1-5), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function rhodChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — The Witchwood (Levels 5-6)
    // =========================================================================
    {
      title: "The Witchwood",
      order: 1,
      levelRange: "5-6",
      location: "Elsir Vale, Witchwood",
      description:
        "Arriving at the frontier river town of Drellin's Ferry, the party survives a disciplined hobgoblin road ambush and pushes into the mist-shrouded Witchwood. With help from local ranger Jorr Natherson, the heroes assault the ruined fortress of Vraath Keep, uncover Wyrmlord Koth's invasion timetable, and race to demolish Skull Gorge Bridge before the Red Hand horde pours into Elsir Vale.",
      sections: [
        {
          id: "rhod-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Ambush on the Dawn Way",
          text: "Late-afternoon heat shimmers above the rutted cobbles of the Dawn Way as the wooded ridges of the Witchwood close in to either side. Ahead, a charred wagon lies overturned across the road beside two slain draft horses. Before the breeze even shifts, a sharp horn blast splits the treeline—crimson-cloaked hobgoblins rise behind fallen logs while heavy baying erupts from the brush.",
        },
        {
          id: "rhod-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Horde Timeline & Delay Mechanics",
          text: "Starting Level: 5. Red Hand of Doom runs on a living strategic clock. Track every in-game day from Day 1 (the Marauder Attack outside Drellin's Ferry) so the party feels the relentless pressure of an advancing army.\n\nBaseline Invasion Schedule (Before Delays):\n- Day 1: Party reaches Drellin's Ferry after the Dawn Way ambush.\n- Day 7: The Red Hand horde breaks camp at Cinder Hill and marches east.\n- Day 8: Vanguard reaches Skull Gorge Bridge.\n- Day 11: Main column secures Vraath Keep.\n- Day 12: The horde arrives at Drellin's Ferry and burns the town.\n\nKey Delays Earned in Chapter 1:\n- Slaying or capturing Wyrmlord Koth at Vraath Keep: Delays the horde by 1 day and awards Victory Points.\n- Destroying Skull Gorge Bridge: Forces the army to ford the gorge or rebuild, delaying the horde by 3 days.\n- Evacuating Drellin's Ferry safely: Preserves militia and refugees for Brindol's defense.\n\nMilestone: Advance the party to level 6 after assaulting Vraath Keep and resolving Skull Gorge Bridge.",
        },
        {
          id: "rhod-ch1-s3",
          kind: "dm-notes",
          title: "Drellin's Ferry — Marauder Attack & Town Hub",
          text: "- Marauder Attack (Dawn Way): 6 hobgoblin regulars, 2 hell hounds, a hobgoblin bladebearer, and a cleric of Tiamat (or Skalmad's forward scouts) stage a disciplined roadblock. Interrogation (Intimidation or Persuasion DC 13) reveals a massive goblinoid host gathering beyond the Witchwood under the banner of a five-headed dragon.\n- Town Leadership: Speaker Norro Wiston (pragmatic town head) and Captain Soranna Anitah (capable militia commander) initially suspect banditry until shown Red Hand banners or prisoners. They offer 500 gp to scout the Witchwood and locate the raiders' staging post.\n- Useful Town Contacts:\n  * Sertieren the Wise: Halfling wizard in the hilltop manor; sells scrolls/potions and identifies magic items.\n  * Morlin Coalhewer: Dwarf smith who crafts and repairs arms and armor.\n  * Brother Derny & Avarthel: Priest of Pelor and local druid; provide healing and warn of unnatural forest stirrings.\n  * Delora Zann & Kellin Shadowbanks: Stables master and innkeeper at the Old Bridge Inn; provide rumors about Jorr Natherson and Vraath Keep.",
        },
        {
          id: "rhod-ch1-s4",
          kind: "dm-notes",
          title: "Into the Witchwood — Jorr's Cabin, Hydra & Old Warklegnaw",
          text: "The Witchwood is humid, overgrown, and crisscrossed by sunken timber roads (Navigation without a guide requires Survival DC 15).\n- Jorr's Cabin: Gruff woodsman Jorr Natherson lives with three hunting hounds along a side trail. Mentioning goblinoids wins his immediate interest (Persuasion DC 12, advantage if offering coin or mentioning the road raid); he serves as a loyal tracker who knows both Vraath Keep and Skull Gorge.\n- Sunken Causeway (Hydra Ambush): A flooded stretch of the Dawn Way conceals a five-headed hydra beneath dark bog water (Perception DC 15 to spot ripples before it lunges). Fire damage suppresses head regrowth; luring it onto dry timber planks limits its underwater cover.\n- Old Warklegnaw: Deep in the western groves dwells an ancient, weary forest giant whose clan once fought the Vraath family. Approaching peacefully (Persuasion DC 14; offering respect or returning Vraath's old giant-slaying trophy later) turns him into a potent ally who harasses Red Hand scouts behind the lines.",
        },
        {
          id: "rhod-ch1-s5",
          kind: "dm-notes",
          title: "Vraath Keep — Keyed Assault & Wyrmlord Koth",
          text: "This ivy-choked stone keep sits on a rocky knoll overlooking the Dawn Way. A breached curtain wall on the south side allows sneaky entry (Stealth DC 13).\n- Area V1 (Gatehouse & Courtyard): Patrolled by 4 hobgoblin veterans and 2 worg riders; a manticore (or bugbear lookout) perches atop the cracked watchtower and rains spines on anyone crossing the open yard.\n- Area V2 (Barracks & Mess): Quartered hobgoblin regulars and bugbear shock troops. If the alarm horn blows, they rally in 2 rounds.\n- Area V3 (Stables & Kennel): Houses worgs and gear for Koth's outriders; freeing or calming the beasts prevents flanking.\n- Area V4 (Keep Hall & Karkilan): Guarded by Karkilan, a hulking minotaur berserker loyal to Koth. Tight doorways prevent him from charging cleanly.\n- Area V5 (Upper Tower — Wyrmlord Koth): Bugbear sorcerer Wyrmlord Koth fights with lightning bolts, fly, and mirror image, retreating through a window if dropped below 25% HP. His desk holds the invasion map and orders.\n- Area V6 (Hidden Vault): Beneath the collapsed floor of the keep (Investigation DC 15 to locate the trapdoor) lies the skeleton of Amerah Vraath alongside ancient gold, a deed to the keep, and a +1 giant-bane weapon or shield.",
        },
        {
          id: "rhod-ch1-s6",
          kind: "handout",
          title: "Handout: Wyrmlord Koth's Invasion Map & Marching Orders",
          text: "Decoded from Goblinoid War-Cant (Found in Vraath Keep):\n- Muster at Cinder Hill: Complete by Day 7. Five tribes united under High Wyrmlord Azarr Kul.\n- Day 8: Vanguard secures Skull Gorge Bridge; Ozyrrandion holds the span.\n- Day 12: Burn Drellin's Ferry; secure the river crossing for siege engines.\n- Parallel Missions: Wyrmlord Saarvith breeds shock-beasts at Rhest; Wyrmlord Ulwai brings the Ghostlord's dead from the Thornwaste.\n- Final Objective: General Hravek Kharn crushes Brindol by Day 38. Leave no banner standing in Elsir Vale.",
        },
        {
          id: "rhod-ch1-s7",
          kind: "dm-notes",
          title: "Skull Gorge Bridge — Ozyrrandion & Drellin's Ferry Evacuation",
          text: "A 150-ft. dwarven stone bridge spans a sheer 120-ft. gorge choked with rushing rapids. Four 40-ft. watchtowers anchor the corners.\n- Garrison: 8 hobgoblin archers in the towers, 2 hell hounds at the northern camp, a sergeant/warpriest, and young green dragon Ozyrrandion perched on the northwest tower.\n- Dragon Tactics: Ozyrrandion opens with a poison breath sweep down the narrow bridge deck, then stays airborne above the gorge to pick off isolated casters. If reduced below 30% HP, he flees north to warn the horde.\n- Collapsing the Span: An Engineering/History or Investigation check (DC 14) identifies the cracked central keystone arch. Dealing 60+ structural damage (bludgeoning, thunder, shatter, or fire-cracked stone) to the weak pier collapses the center span into the gorge, delaying the Red Hand by 3 full days.\n- Returning to Drellin's Ferry: Presenting Koth's map convinces Speaker Wiston and Captain Soranna to order an immediate evacuation east toward Brindol before the horde's vanguard arrives.",
        },
        {
          id: "rhod-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Vraath Keep & Skull Gorge Bridge",
          text: [
            "        N        VRAATH KEEP                     SKULL GORGE BRIDGE",
            "        ^                                          (Camp / North)",
            "   +----+----+------+                            +---+      +---+",
            "   | V5      | V2   |                            |NW |      |NE |",
            "   | Koth's  # Bar- |                            |Twr|      |Twr|",
            "   | Tower   | racks|                            +-#-+------+---+",
            "   +----#----+--#---+                          ~~~~|  Stone  |~~~~",
            "   | V4 Hall |      |                          ~~~~|  Bridge |~~~~",
            "   |Karkilan #  V1  |  (V6 Vault below V4)     ~~~~| [Keyst] |~~~~",
            "   +---------+Court-|                          ~~~~|  150ft  |~~~~",
            "   | V3      # yard |                            +-#-+------+---+",
            "   | Stables |      |                            |SW |      |SE |",
            "   +----+----+--#---+                            |Twr|      |Twr|",
            "        |Breach |Gate                            +---+      +---+",
            "        +-------+                                 (Dawn Way South)",
            "",
            "Legend: # = Door/Gate  ~ = 120ft Gorge/River  [Keyst] = Weak Arch",
            "        V1-V6 = Vraath Keep Areas   NW Twr = Ozyrrandion's Perch",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Horde Grows (Levels 6-7)
    // =========================================================================
    {
      title: "The Horde Grows",
      order: 2,
      levelRange: "6-7",
      location: "Elsir Vale",
      description:
        "As refugees stream east along the Dawn Way ahead of the burning frontier, the party warns the lords of Brindol and rides north into the flooded Blackfens. After earning the trust of the owl-riding Tiri Kitor elves at Starsong Hill, the heroes infiltrate the sunken Ruins of Rhest to shatter Wyrmlord Saarvith's hatchery and slay the black dragon Regiarix.",
      sections: [
        {
          id: "rhod-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Smoke Over the Elsir Vale",
          text: "From the crest of the eastern hills, a bruised column of smoke smudges the western horizon where Drellin's Ferry once stood. Below on the Dawn Way, creaking farm carts and soot-streaked families trudge toward Brindol's walls, while dark shapes wheel lazily above the misty northern marshes of the Blackfens.",
        },
        {
          id: "rhod-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Road Skirmishes & Warning Brindol",
          text: "Starting Level: 6. Between Drellin's Ferry and Brindol, the horde's forward scouts raid outlying hamlets (Terrelton, Nimon Gap, Talar) to sow panic.\n- Road Encounter — Red Hand Outriders & Kulk'zor: A fast-moving raiding pack (6 hobgoblins on worgs, a hobgoblin captain, and dragon-priest Kulk'zor the Wyrmspeaker) torches a granary to draw defenders out. Stopping them saves local militia and reinforces Brindol's morale.\n- First Audience in Brindol: Lord Kerden Jarmaath and Captain Lars Ulverth accept Koth's map as credible intelligence. While Jarmaath mobilizes the valley's levies, he asks the party to ride north to the Blackfens, verify the threat at the Ruins of Rhest, and seek an alliance with the reclusive Tiri Kitor elves.\n\nMilestone: Advance the party to level 7 upon clearing the Ruins of Rhest and securing the Tiri Kitor alliance.",
        },
        {
          id: "rhod-ch2-s3",
          kind: "dm-notes",
          title: "The Blackfens & Tiri Kitor Elves (Starsong Hill)",
          text: "The Blackfens are a drowned wilderness of cypress islets and treacherous sinkholes (Survival DC 14 to stay on solid causeways).\n- First Contact: Giant-owl-mounted Tiri Kitor scouts intercept the party. Attacking ruins diplomacy; lowering weapons and presenting proof of the Red Hand invasion earns an escort to Starsong Hill.\n- Key Elven NPCs:\n  * Speaker Sellyria Starsinger: Cautious elder reluctant to spend elven blood in human wars.\n  * Trellara Nightshadow: Passionate bard whose brother Lanikar vanished scouting Rhest.\n  * Killiar Arrowswift: Pragmatic hunt-leader who respects martial prowess.\n  * Illian Snowmantle: Healer and lorekeeper tending the village's wounded.\n- Winning the Alliance (Attitude Tracker): Earn the Tiri Kitor's full military pledge (and Victory Points) by recovering Lanikar's body from Rhest, attending his funeral respectfully, healing wounded scouts, and destroying the Rhest dragon hatchery. Once allied, the elves supply boats, guides, and later owl-rider air support at Brindol.",
        },
        {
          id: "rhod-ch2-s4",
          kind: "dm-notes",
          title: "Ruins of Rhest — Lake Approach & The Bell Tower",
          text: "Centuries ago, the proud city of Rhest sank beneath a shallow, murky lake. Only stone upper stories, broken piers, and two major structures protrude above the dark water: the Bell Tower and the sunken Town Hall.\n- Stealth Approach: Approaching by elf-skiff at dusk or under fog grants advantage on Stealth checks (DC 13) against lookouts. Rowing noisily in daylight triggers the alarm.\n- Area R1 (The Bell Tower): A listing 40-ft. stone belfry perched on a submerged foundation, linked to the Town Hall by a rickety boardwalk and water channels. Four hobgoblin veterans, a bladebearer, and an ogre guard the lower landing while two sentries man the brass bell above.\n- Tactical Priority: Silencing the bell sentries before they ring the alarm is critical. If the bell tolls for 2 rounds, lizardfolk canoes from surrounding reed-huts converge on the lake and Regiarix takes to the air immediately.",
        },
        {
          id: "rhod-ch2-s5",
          kind: "dm-notes",
          title: "Ruins of Rhest — Sunken Town Hall & Hatchery",
          text: "The flooded Town Hall rises two stories above Lake Rhest, its lower floor submerged in 4–8 feet of brackish water (difficult terrain; swimming required in deeper chambers).\n- Area R2 (Entry Portico & Guard Room): Guarded by a pair of ogres (or an ettin) and 4 hobgoblin soldiers watching the wooden boat-dock.\n- Area R3 (Flooded Council Chamber): Half-submerged pillars provide cover for blackscale lizardfolk warriors who grapple intruders and pull them beneath the surface.\n- Area R4 (Upper Offices & Saarvith's Quarters): Dry second-floor chambers containing war correspondence, the Ghostlord phylactery dispatch, and treasure chests.\n- Area R5 (Submerged Hatchery Vault): Beneath the waterlogged cellar lies a magically warmed chamber containing corrupted black dragonspawn eggs and a lethal razorfiend (or juvenile dragonspawn guardian). Smashing the eggs permanently denies the Red Hand its shock-monster breeding program and earns major Victory Points.",
        },
        {
          id: "rhod-ch2-s6",
          kind: "dm-notes",
          title: "Boss Encounter — Wyrmlord Saarvith & Regiarix",
          text: "- The Pair: Wyrmlord Saarvith (cunning goblin ranger/sniper with a magical longbow and poisoned arrows) fights in seamless tandem with Regiarix (young black dragon lairing inside the drowned Town Hall).\n- Battlefield Tactics: Regiarix bursts through the ruined roof or surfaces from the flooded cellar, using his Acid Breath down boardwalks and corridors before diving back into murky water for total cover while recharging. Saarvith perches on broken rafters or rides Regiarix's saddle, targeting concentration casters and healers.\n- Counterplay: Readied actions when Regiarix surfaces, water-breathing or lighting effects, and collapsing the Town Hall rafters force the dragon into close quarters.\n- Treasure & Clues: Regiarix's submerged hoard (Area R6) holds thousands of coins, gems, a magical blade or staff, and the waterproof scroll-case containing Ulwai Stormcaller's dispatch regarding the Ghostlord's phylactery.",
        },
        {
          id: "rhod-ch2-s7",
          kind: "handout",
          title: "Handout: Intercepted Dispatch from Ulwai Stormcaller",
          text: "Sealed with Wax Bearing a Five-Headed Dragon (Recovered in Saarvith's Quarters):\n'Saarvith — Stop whining about the swamp elves and finish hatching the spawn. High Wyrmlord Azarr Kul has already secured the bigger prize: we hold the Ghostlord's phylactery in the Thornwaste. I ride to the Stone Lion with my honor guard to ensure the ancient lich obeys and marches his ghost-lions against Brindol. Keep your dragon fed and your lake quiet until Kharn gives the word. — Ulwai Stormcaller'",
        },
        {
          id: "rhod-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Ruins of Rhest (Bell Tower & Sunken Town Hall)",
          text: [
            "        N            LAKE RHEST (Blackfens Marsh)",
            "        ^       ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "               ~~~+--------+            +-----------+~~~",
            "  [Lizardfolk] ~~~| R1     |  Boardwalk | R4 Upper  |~~~",
            "  Reed Huts    ~~~| Bell   #============# Saarvith  |~~~",
            "   (West)      ~~~| Tower  |            | Quarters  |~~~",
            "               ~~~+--------+            +-----#-----+~~~",
            "               ~~~~~~~~~~~~~            | R2  | R3  |~~~",
            "               ~~~[Boat]~~~~            |Dock #Flood|~~~",
            "               ~~~[Dock]~~~~            |Ogre |Hall |~~~",
            "               ~~~~~~~~~~~~~            +--#--+--=--+~~~",
            "               ~~~~~~~~~~~~~            | R6  | R5  |~~~",
            "               ~~~~~~~~~~~~~            |Hoard#Hatch|~~~",
            "               ~~~~~~~~~~~~~            +-----------+~~~",
            "                ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "",
            "Legend: ~ = Deep Lake Water   # = Door/Breach   = = Flooded Stairs",
            "        R1 = Bell Tower   R2-R6 = Sunken Town Hall & Regiarix's Lair",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Forging an Army (Levels 7-8)
    // =========================================================================
    {
      title: "Forging an Army",
      order: 3,
      levelRange: "7-8",
      location: "Elsir Vale",
      description:
        "With the Red Hand rolling steadily toward Brindol, the heroes must rally reluctant regional allies and trek into the blistering Thornwaste to confront an existential threat: the ancient druid-lich known as the Ghostlord. Inside his colossal Stone Lion lair, the party faces Wyrmlord Ulwai Stormcaller and must decide whether to return the lich's stolen phylactery or attempt to destroy him outright.",
      sections: [
        {
          id: "rhod-ch3-s1",
          kind: "read-aloud",
          title: "Scene: The Bleached Bones of the Thornwaste",
          text: "Past the red-clay ridges south of the Elsir River, green pasture gives way to jagged brambles, alkali dust, and wind-scoured mesas. Ahead, carved directly into a stark sandstone cliff, crouches a titanic stone lion fifty feet tall—its hollow jaws gaping wide into pitch darkness while dry thunder rolls across a cloudless sky.",
        },
        {
          id: "rhod-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Vale Diplomacy & Brindol War Council",
          text: "Starting Level: 7. Before or right after the Thornwaste expedition, the party participates in forging Elsir Vale's coalition.\n- Hammerfist Holds (Dwarves): Sending envoys or traveling to the Wyvernwatch foothills (Persuasion DC 15, or presenting proof of the horde's siege giants) secures a contingent of disciplined dwarven shield-breakers for Brindol.\n- Shining Axes & Valley Levies: Recruiting mercenary companies and coordinating evacuations from Rethmar and Talar bolsters city manpower.\n- Brindol War Council: Lord Kerden Jarmaath convenes Captain Lars Ulverth (Lion Guard), Immerstal the Red (arcane adviser), Lady Kaal (scheming noble/merchant), and High Priestess Tredora Goldenbrow (Cathedral of Pelor). Key strategic decision: advise Jarmaath to fight behind Brindol's walls rather than meeting the horde on the open field (Persuasion DC 14; succeeding grants major Victory Points).\n\nMilestone: Advance the party to level 8 after resolving the Ghostlord crisis and returning to Brindol for the siege.",
        },
        {
          id: "rhod-ch3-s3",
          kind: "handout",
          title: "Handout: Brindol War Council Briefing & Alliance Ledger",
          text: "Prepared by Captain Lars Ulverth for the Council of Brindol:\n- Brindol Lion Guard & Militia: ~600 seasoned troops; walls hold if siege towers and dragons are countered.\n- Tiri Kitor Owl-Riders: Pending confirmation from Starsong Hill.\n- Hammerfist Holds Dwarves: 200 heavy infantry promised if emissaries reach them in time.\n- Critical Intelligence Gap: Scouts report undead lions prowling the southern Thornwaste. If the Ghostlord joins General Kharn's assault, our outer walls will fall within hours.",
        },
        {
          id: "rhod-ch3-s4",
          kind: "dm-notes",
          title: "Crossing the Thornwaste — Hazards & Approach",
          text: "The Thornwaste lies southwest of Brindol across arid badlands choked with iron-hard brambles and dust devils (3–4 days hard ride).\n- Environmental Hazards: Extreme dry heat demands double water rations (Con save DC 12 each afternoon without shade/water or gain 1 level of exhaustion). Dense thorn-brakes count as difficult terrain and deal 1d4 piercing damage per 10 ft. moved without heavy armor or cutting paths.\n- Wilderness Encounters: A territorial behir (or pair of manticores) hunts the canyon rims, and Red Hand outriders patrol the approaches to the Stone Lion.\n- Reaching the Stone Lion: A narrow dry wash leads straight to the carved lion's mouth (Area G1). Stealthy scouts (Perception DC 14) spot hobgoblin sentries hidden behind the stone fangs and hear faint crackling storm-magic echoing from within.",
        },
        {
          id: "rhod-ch3-s5",
          kind: "dm-notes",
          title: "Ghostlord's Lair — Outer Maw & Ulwai Stormcaller",
          text: "The upper chambers inside the Stone Lion house Wyrmlord Ulwai Stormcaller's diplomatic garrison, walled off from the lich's deeper sanctum.\n- Area G1 (The Lion's Maw): 4 hobgoblin veterans and 2 minotaur bodyguards defend the shadowed entry cavern behind arrow slits.\n- Area G2 (Hall of the Bone-Lions): Patrols of spectral ghost-lions and bonedrinker undead stalk the dusty colonnade; they ignore Red Hand banners unless provoked.\n- Area G3 (Ulwai's Audience Chamber): Wyrmlord Ulwai Stormcaller (hobgoblin bard/storm-mage) commands the Red Hand delegation alongside elite hobgoblin monks/guards and a bound chain devil or storm elemental.\n- Ulwai's Tactics: Ulwai uses thunderwave, call lightning, and bardic inspiration to control bottlenecks. She is pragmatic rather than suicidal—if her guards fall, she attempts to escape via dimension door or bargain with information about Azarr Kul's ritual.\n- The Phylactery: Hidden inside Ulwai's warded iron coffer (Thieves' Tools DC 17 or key on Ulwai) is a carved emerald-and-bone lion amulet—the Ghostlord's phylactery.",
        },
        {
          id: "rhod-ch3-s6",
          kind: "dm-notes",
          title: "Ghostlord's Lair — Pool of Rebirth & The Druid-Lich",
          text: "A wide spiral stair descends beneath the Stone Lion into cold, root-choked crypts reeking of dry rot and ozone.\n- Area G4 (Blighted Antechamber): Trapped floor tiles release necrotic spores (Perception DC 15; Con save DC 15 or 4d8 necrotic damage and poisoned for 1 minute).\n- Area G5 (Pool of Rebirth & Lich Sanctum): The Ghostlord—an ancient, half-mad human druid-lich surrounded by ghost-lions and a swirling emerald pool—waits beside his bone throne.\n- Two Resolution Paths:\n  1. Return the Phylactery (Recommended): Presenting the intact phylactery immediately halts hostilities. A Persuasion or Intimidation check (DC 15, advantage if Ulwai is dead) convinces the Ghostlord to withdraw all undead from the Red Hand and even turn his wrath on any hobgoblins still in the Thornwaste.\n  2. Destroy the Ghostlord: Fighting a full druid-lich in his lair at level 7–8 is brutally lethal (blight, insect plague, wall of thorns, ghost-lion swarm). If the party smashes the phylactery and slays him, they earn maximum Victory Points and claim his staff and relics.",
        },
        {
          id: "rhod-ch3-s7",
          kind: "handout",
          title: "Handout: Torn Notes on the Ghostlord's Phylactery",
          text: "Recovered from an Old Sage's Satchel near the Thornwaste Border:\n'Do not mistake the Ghostlord for a petty necromancer. Centuries ago he bound his soul to the dying land itself, crafting a phylactery shaped like a crouching emerald lion. Whoever holds it holds a leash on his rage—yet he loathes anyone who dares touch it. Return it unbroken, and he may spare your valley just to punish the thieves who stole it.'",
        },
        {
          id: "rhod-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Ghostlord's Lair (The Stone Lion)",
          text: [
            "        N           THE STONE LION (Thornwaste Cliff)",
            "        ^",
            "   (Upper Level — Red Hand)          (Lower Level — Crypts)",
            "       +-------------+                   +-------------+",
            "       | G3 Ulwai's  |                   | G5 Ghostlord|",
            "       |  Audience   |                   |   Sanctum   |",
            "       |  [Coffer*]  |                   |  (~Pool~)   |",
            "       +------#------+                   +------#------+",
            "       | G2 Hall of  |                   | G4 Blighted |",
            "       | Bone-Lions  |=== (Stairs) ===>  | Antechamber |",
            "       +------#------+                   | [Spore Trap]|",
            "       | G1 Lion's   |                   +-------------+",
            "       |   Maw       |",
            "       +---#-----#---+  (Cliff Face / Dry Wash South)",
            "",
            "Legend: # = Door/Arch   = = Spiral Stair Down   ~ = Pool of Rebirth",
            "        [Coffer*] = Phylactery Chest   G1-G5 = Keyed Lair Areas",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — The Battle of Brindol (Levels 8-9)
    // =========================================================================
    {
      title: "The Battle of Brindol",
      order: 4,
      levelRange: "8-9",
      location: "Brindol",
      description:
        "The Red Hand horde arrives at the walls of Brindol under General Hravek Kharn, launching a furious multi-stage siege. Acting as the city's elite strike team, the heroes race across burning wards to smash giant boulder batteries, bring down the red dragon Abithriax, hunt the assassin Skather, hold the barricades in the Streets of Blood, and break Kharn's vanguard before the Cathedral of Pelor.",
      sections: [
        {
          id: "rhod-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Banners of the Red Hand on the Horizon",
          text: "Dawn breaks blood-red over the Elsir Valley. Stretching mile upon mile across the western fields stands a bristling forest of black spears, timber siege towers, and crimson standards bearing the five-headed dragon. A thousand war-horns answer in unison, rattling the shutters of Brindol as the first hill-giant boulders arc toward the northern ramparts.",
        },
        {
          id: "rhod-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview & Campaign Victory Points Tracker",
          text: "Starting Level: 8. Brindol's fate is decided by the party's cumulative Victory Points (VP) earned across Chapters 1–4. Track this running tally openly or behind the screen:\n\nPrior Campaign Actions:\n- Destroyed Skull Gorge Bridge (+2 VP); Slain Wyrmlord Koth (+2 VP); Evacuated Drellin's Ferry (+2 VP).\n- Cleared Rhest Hatchery (+4 VP); Slain Saarvith & Regiarix (+4 VP); Allied Tiri Kitor Elves (+4 VP).\n- Neutralized the Ghostlord (+6 VP); Allied Hammerfist Dwarves (+2 VP); Advised wall defense at War Council (+2 VP).\n\nSiege Set-Pieces (Chapter 4):\n- Save the Walls (+3 VP); Slay Abithriax (+4 VP); Stop Sniper Skather (+3 VP); Hold Streets of Blood (+4 VP); Defeat General Hravek Kharn (+6 VP).\n\nOutcome Thresholds: 40+ VP = Decisive Victory (horde shatters, Brindol stands strong); 30–39 VP = Costly Victory (walls breached but horde broken); <30 VP = Brindol falls or evacuates under fire.\n\nMilestone: Advance the party to level 9 upon breaking the siege and routing the Red Hand.",
        },
        {
          id: "rhod-ch4-s3",
          kind: "handout",
          title: "Handout: Siege Watch Orders — Brindol City Defense",
          text: "By Order of Lord Kerden Jarmaath & Captain Lars Ulverth:\n'The Lion Guard will hold the Dawn Way Gate and curtain walls. You are designated Brindol's Mobile Strike Reserve. Signal flares from the watchtowers will summon you to critical breaches:\n- RED FLARE: Siege engine or giant battery threatening the walls.\n- GOLD FLARE: Dragon sighting over the city wards.\n- BLUE FLARE: Infiltrators inside the keep or Cathedral.\nRest whenever the horns fall silent—this night will decide the Vale.'",
        },
        {
          id: "rhod-ch4-s4",
          kind: "dm-notes",
          title: "Set-Pieces 1 & 2 — Save the Walls & Abithriax's Rampage",
          text: "- Set-Piece 1: Save the Walls (Dusk, Dawn Way Gate): Two hill giants (or a pair of siege-ogre crews) hurl massive boulders at the northern gatehouse while 10 hobgoblin archers and a warpriest screen them from a ruined orchard. Heroes must sally forth or strike from the ramparts within 6 rounds before the gate cracks.\n- Short Rest Window: Allow 1 hour (short rest) while Brindol healers patch wounds and signal torches burn along the battlements.\n- Set-Piece 2: Abithriax's Rampage (Midnight, Merchant Ward): Adult red dragon Abithriax swoops low over the timber roofs, unleashing sweeping cones of fire that ignite the Coffin Market and threaten the Cathedral of Pelor.\n- Dragon Tactics: Abithriax stays aloft, using Frightful Presence and Fire Breath on clusters of militia and heroes. If Tiri Kitor owl-riders allied in Chapter 2, they harry the dragon from above, forcing him to land on a burning square where melee fighters can engage.",
        },
        {
          id: "rhod-ch4-s5",
          kind: "dm-notes",
          title: "Set-Pieces 3 & 4 — Sniper Attack & Streets of Blood",
          text: "- Set-Piece 3: Sniper Attack (Pre-Dawn, Brindol Keep / Cathedral Alley): While smoke blankets the city, elite razorfiend/hobgoblin assassin Skather and 4 shadow-skirmishers infiltrate the inner ward to murder Lord Jarmaath and High Priestess Tredora. Perception DC 16 spots Skather's poisoned bolts from a bell-gable roof before he drops a key NPC. Stopping him saves Brindol's command structure.\n- Set-Piece 4: Streets of Blood (Dawn, Market Square Barricades): The outer wall finally buckles along the eastern curve. Waves of Red Hand shock troops—hobgoblin captains, ogre battering-ram crews, hell hounds, and a manticore or dragonspawn—surge into the barricaded street toward Cathedral Square.\n- Tactical Terrain: Wagon barricades grant half-cover; burning alleys deal 2d6 fire damage to creatures pushed inside. Holding the choke point for 5–6 rounds (or routing the vanguard captain) allows Captain Ulverth's cavalry to slam their flank.",
        },
        {
          id: "rhod-ch4-s6",
          kind: "dm-notes",
          title: "Set-Piece 5 — Cathedral Plaza & Wyrmlord Hravek Kharn",
          text: "- The Final Push: Seeing his assault stalling, General Hravek Kharn (or Harnoth Bloodwatcher)—a towering, dragon-blessed hobgoblin warlord wielding a greatsword and clerical/draconic buffs—leads his personal honor guard into the Cathedral of Pelor plaza.\n- Encounter Roster: Wyrmlord Kharn, 4 elite hobgoblin bladebearers, 2 Doom Hand clerics (or an erinyes herald of Tiamat), and 1–2 surviving ogre shock-brutes.\n- Tactics: Kharn opens with a thunderous challenge and targets the party's strongest front-liner while his clerics dispel buffs and cast flame strike on grouped defenders. Keep the plaza steps and stone fountain active as cover.\n- Breaking the Horde: When Kharn falls, the Red Hand's discipline collapses; surviving tribes rout westward into the hills. On Kharn's body, the heroes find final sealed orders from High Wyrmlord Azarr Kul confirming that the siege was also a blood-sacrifice to power an apocalyptic portal ritual inside the Fane of Tiamat in the Wyrmsmoke Mountains.",
        },
        {
          id: "rhod-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Brindol Siege Sectors & Cathedral Plaza",
          text: [
            "        N            NORTH WALL (Red Hand Siege Line)",
            "        ^       [Hill Giants / Boulders]   [Siege Towers]",
            "   +------------+----------#----------+-----------------+",
            "   | Watchtower |    Dawn Way Gate    |   East Wall     |",
            "   |            |     (Set-Piece 1)   |    (Breach)     |",
            "   +------------+----------+----------+--------+--------+",
            "   | Brindol    |  Merchant Quarter   | Market |        |",
            "   | Keep       #  (Set-Piece 2:      # Square |Streets |",
            "   | (Jarmaath) |   Abithriax Fire)   |Barricad|of Blood|",
            "   +-----#------+----------+----------+---#----+--(SP4)-+",
            "   | Alley Roofs|                     |        |        |",
            "   | (SP3:      #   Cathedral Plaza   #        |        |",
            "   |  Skather)  |   (SP5: Wyrmlord    |        |        |",
            "   +------------+    Hravek Kharn)    |        |        |",
            "                |  [Cathedral Pelor]  |        |        |",
            "                +---------------------+--------+--------+",
            "",
            "Legend: # = Gate/Street Choke   SP1-SP5 = Siege Set-Pieces",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Fane of Tiamat (Levels 9-10)
    // =========================================================================
    {
      title: "Fane of Tiamat",
      order: 5,
      levelRange: "9-10",
      location: "Fane of Tiamat",
      description:
        "Following the broken trail of the horde into the jagged Wyrmsmoke Mountains, the party confronts the guardian dragon Tyrgarun at the cliffside threshold of the Fane of Tiamat. Fighting through fanatical Doom Hand priests, dragonspawn, and infernal emissaries across the upper and lower sanctums, the heroes race into the egg-carved Inner Sanctum to slay High Wyrmlord Azarr Kul and shatter the Aspect of Tiamat before a permanent gate to Avernus tears open.",
      sections: [
        {
          id: "rhod-ch5-s1",
          kind: "read-aloud",
          title: "Scene: The Dragon-Carved Precipice of the Wyrmsmokes",
          text: "Jagged red-stone spires claw at a bruised, lightning-veined sky high in the Wyrmsmoke Mountains. Carved straight out of the sheer cliff ahead looms a colossal five-headed dragon bas-relief, its central maw yawning wide into torchlit darkness. From a frost-rimed ledge above the narrow bridge, immense wings unfurl with a thunderous crack.",
        },
        {
          id: "rhod-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Wyrmsmoke Approach & Tyrgarun",
          text: "Starting Level: 9. Even with Brindol saved, Azarr Kul's month-long summoning ritual inside the Fane of Tiamat nears completion. A 4–5 day march into the Wyrmsmoke canyons brings the party to the Fane's isolated ravine.\n- Outer Patrols: Two wyverns and 6 fanatical hobgoblin sentries watch the switchback trail. Silencing them prevents early warning.\n- Cliff Guardian — Tyrgarun: A cunning adult blue or white dragon (traditionally Tyrgarun, the Fane's outer sentinel) roosts on a high overhang above the narrow approach ledge.\n- Tactical Notes: Tyrgarun uses the canyon walls and gusts of mountain wind to strafe with breath weapons and wing attacks, attempting to knock armored heroes off the 60-ft. precipice (Dex save DC 15 to catch the ledge). A hidden chimney fissure on the east cliff (Perception DC 16, Athletics DC 15) offers a tight bypass into the Upper Fane's ventilation halls.",
        },
        {
          id: "rhod-ch5-s3",
          kind: "dm-notes",
          title: "Upper Fane — Entry Hall, Barracks & War Rooms (F1–F4)",
          text: "The Upper Fane is carved from black volcanic stone inlaid with brass dragon motifs. Ceilings are 20 ft. high unless noted.\n- Area F1 (Great Doors & Entry Foyer): Massive iron doors sculpted with five chromatic heads are warded by a chromatic breath trap (Investigation DC 16 to spot recessed vents; Thieves' Tools DC 17 or dispel magic; triggering unleashes a 30-ft. cone of mixed acid/fire, Dex save DC 16 for half of 6d6 damage).\n- Area F2 (Zealot Barracks & Kennel): Houses 8 hobgoblin fanatics, a hobgoblin war-captain, and 2 blackspawn stalkers or hell hounds. Sliding portcullises can trap intruders in the hall.\n- Area F3 (War Council & Trophy Chamber): Maps of Elsir Vale, shattered banners, and Azarr Kul's tactical correspondence. Guarded by a Doom Hand warpriest and devil liaison (erinyes or barbed devil).\n- Area F4 (Torture Cells & Torturer's Alcove): Holds 2–3 surviving captives (e.g., a captured Tiri Kitor scout or Brindol paladin like Kerrick Erindar) who can share layout warnings about the Lower Temple once freed.",
        },
        {
          id: "rhod-ch5-s4",
          kind: "dm-notes",
          title: "Lower Fane — Great Temple & Elemental Wards (F5–F7)",
          text: "A broad grand staircase descends 40 feet into the roaring acoustic heart of the mountain.\n- Area F5 (The Great Temple): A cavernous vaulted hall illuminated by thousands of red, blue, green, black, and white candles. Hanging leather cords strung with dragon claws rattle in drafts. Defended by Wyrm-Speaker Zanthrus (high-level Tiamat cleric), 4 cult fanatics, and 2 blue abishai (plus any surviving dragon lieutenant from earlier chapters, if appropriate).\n- Area F6 (Five-Chromatic Ward Hall): Five alcoves displaying chromatic dragon heads seal the heavy portal to the Inner Sanctum. Passing safely requires either speaking Tiamat's Draconic litany (Religion or Arcana DC 16, or clue from Zanthrus's lectern), disabling the wards (Arcana DC 17), or forcing the gate while enduring a chromatic lightning/fire surge.\n- Area F7 (Vestibule of Avernus): The air grows blisteringly hot and smells of sulfur. Through the tall iron doors echoes Azarr Kul's booming chant—give the party one last brief breath to cast buffs before breaching the Inner Sanctum.",
        },
        {
          id: "rhod-ch5-s5",
          kind: "handout",
          title: "Handout: Azarr Kul's Ritual Scroll — The Opening of the Maw",
          text: "Translated from Draconic & Infernal (Found on Zanthrus's Lectern in Area F5):\n'Five tongues of chromatic flame must feed the vaulted dome without pause. Red for fury, blue for storm, green for guile, black for ruin, white for winter's fang. When the High Wyrmlord sheds his own blood or falls upon the central dais while all five conduits burn, the Maw of Avernus rips wide and the Dragon Queen's Aspect steps into the mortal world. Sever the conduits, and the gate starves!'",
        },
        {
          id: "rhod-ch5-s6",
          kind: "dm-notes",
          title: "Final Boss — Inner Sanctum, Azarr Kul & Aspect of Tiamat",
          text: "- Arena (Area F8 — The Inner Sanctum): A vast oval chamber carved like the interior of a gargantuan dragon egg, ringed by a 20-ft.-high stone balcony. At the center rises a terraced dais where five carved dragon heads spout geysers of crackling chromatic energy into a swirling planar pool overhead.\n- Phase 1 — High Wyrmlord Azarr Kul: The half-blue-dragon hobgoblin warlord and cleric of Tiamat fights atop the central dais backed by 2 blue abishai and 2 Doom Hand guards. He opens with lightning breath, flame strike, and heavy greatsword smites while using legendary actions to reposition or command his devils.\n- Phase 2 — The Aspect of Tiamat: Upon Azarr Kul's death (or after 4 rounds if the conduits remain intact), the ceiling pool ruptures and manifests the towering, five-headed Aspect of Tiamat! Each chromatic conduit still active empowers one of her heads; destroying a conduit (AC 16, 40 HP, immune to its own element) weakens her breath weapons and hastens the portal's collapse.\n- Epilogue & Rewards: Slaying the Aspect collapses the Avernus gate in a blinding implosion. Elsir Vale is saved; surviving lords of Brindol hail the heroes as saviors of the realm, awarding titles, estates, and artifacts recovered from the Fane's vault. Advance to level 10.",
        },
        {
          id: "rhod-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Fane of Tiamat (Upper & Inner Sanctum)",
          text: [
            "        N           FANE OF TIAMAT (Wyrmsmoke Mountains)",
            "        ^",
            "   (Upper Fane)                           (Lower Fane)",
            "  +-----+-----+                          +-------------+",
            "  | F3  | F4  |                          |  F8 Inner   |",
            "  | War |Cells|                          |   Sanctum   |",
            "  |Room |     |                          | (5 Conduits)|",
            "  +--#--+--#--+                          | [Azarr Kul] |",
            "  | F2 Barracks|=== (Grand Stairs) ===>  +------#------+",
            "  | & Portcull |                         | F7 Vestibule|",
            "  +-----#------+                         +------#------+",
            "  | F1 Entry   |                         | F6 5-Ward   |",
            "  | [Trap Door]|                         +------#------+",
            "  +-----#------+                         | F5 Great    |",
            "   [Tyrgarun]                            |   Temple    |",
            "  ~~~Ledge~~~                            +-------------+",
            "",
            "Legend: # = Iron/Warded Door   = = Grand Stairs   ~ = 60ft Precipice",
            "        F1-F4 = Upper Fane     F5-F8 = Lower Fane & Inner Sanctum",
          ].join("\n"),
        },
      ],
    },
  ];
}
