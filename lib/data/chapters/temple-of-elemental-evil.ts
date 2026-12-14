import type { TemplateChapter } from "../../types";

/**
 * Full 6-chapter DM guide structure for The Temple of Elemental Evil (ToEE).
 * Preserves exact canonical order (1-6), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function toeeChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — The Village of Hommlet (Levels 1-2)
    // =========================================================================
    {
      title: "The Village of Hommlet",
      order: 1,
      levelRange: "1-2",
      location: "Hommlet",
      description:
        "Adventurers arrive at the quiet crossroads village of Hommlet, ten years after the Battle of Emridy Meadows shattered the nearby Temple of Elemental Evil. Beneath the warmth of the Inn of the Welcome Wench and the bustle of Burne and Rufus's new keep, temple spies operate out of the local trading post while brigands muster at the ruined Moathouse to the east.",
      sections: [
        {
          id: "toee-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Crossroads of Hommlet",
          text: "Golden afternoon light slants across the rutted junction where the Verbobonc highway meets the Kron Hills road. Woodsmoke drifts from the broad stone chimneys of the Inn of the Welcome Wench, while steady hammer blows ring out from a half-finished stone tower rising on the eastern hill. Farmers trade quiet glances over their carts—prosperity has returned to Hommlet, yet travelers still whisper of riders slipping along the eastern marsh roads after dusk.",
        },
        {
          id: "toee-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Regional Backstory & Milestones",
          text: "Starting Level: 1. Hommlet is a classic sandbox hub designed to reward social investigation, hiring local allies, and uncovering a sleeper cell before plunging into the Moathouse.\n\nRegional Context: A decade ago, a coalition of Veluna, Furyondy, and Verbobonc crushed the armies of Elemental Evil at Emridy Meadows and sealed the Temple ruins. Now bandit raids have resumed along the eastern tracks, and suspicious strangers are passing coin in Hommlet.\n\nPacing Tips:\n- Give the party 1-2 in-game days in Hommlet to socialize at the Welcome Wench, resupply, and notice anomalies around the Trading Post.\n- Keep the village feeling alive: factions like the Church of St. Cuthbert and the Old Faith (Druid's Grove) cooperate uneasily while watching newcomers.\n\nMilestone: Advance the party to level 2 after uncovering the spy ring or securing a commission to scout the ruined Moathouse.",
        },
        {
          id: "toee-ch1-s3",
          kind: "dm-notes",
          title: "The Inn of the Welcome Wench & Tavern Patrons",
          text: "The Welcome Wench is Hommlet's social heart, run by jovial innkeeper Ostler Gundigoot, his sharp-eyed wife, and their staff. Rooms are clean, ale is cheap, and every rumor in the Viscount's lands passes through the common room.\n\nNotable Patrons & Hirelings:\n- Elmo: Appears to be a loud, tipsy local woodsman, but is actually a capable ranger-fighter and brother to Otis (of Nulb). If treated respectfully and offered fair shares, he makes an invaluable frontline guide.\n- Spugnoir: A nervous apprentice wizard who knows lore about the old Temple and wants to recover spell scrolls from the Moathouse.\n- Zert (Temple Spy): A polished mercenary fighter drinking alone who eagerly volunteers to join expeditions to the Moathouse. Insight DC 15 detects his rehearsed backstory; he intends to betray the party during a tough fight.\n- Furnok of Ferd: A sly gambler using weighted dice (Perception DC 15 to catch); he knows rumors of hidden loot in the Moathouse but avoids fair fights.\n- Kobort & Turuko: A quiet warrior and a cunning monk sitting in a corner booth; they are opportunistic fortune-hunters who may shadow the party to steal treasure if left unchecked.",
        },
        {
          id: "toee-ch1-s4",
          kind: "dm-notes",
          title: "Burne, Rufus, the Tower & Village Pillars",
          text: "Hommlet is guarded by veteran adventurers and faithful stewards who keep watch against evil's return:\n- Burne & Rufus (Burne's Tower, East Hill): Burne (a shrewd, disciplined wizard) and Rufus (a stalwart veteran fighter) retired here after winning fame at Emridy Meadows. They command a small squad of Badgers (men-at-arms) while overseeing construction of a stone keep to watch the eastern road. Demonstrating competence earns their backing, spell identification, and modest bounties (100-250 gp) for proof of organized banditry.\n- Church of St. Cuthbert (Canon Terjon & Calmert): Situated on the western rise. Terjon is a stern, principled cleric who offers healing and tasks pious heroes with rooting out resurgent cultists; his curate Calmert handles tithes and local gossip.\n- Druid's Grove (Jaroo Ashstaff): South of the village stream stands a quiet oak grove. Jaroo is a wise, cautious druid of the Old Faith who has noticed unnatural blight creeping from the east and warns the party that beasts near the Moathouse are fleeing the ruins.\n- Brother Smyth (Smithy) & Village Elder: Smyth repairs gear at fair rates and quietly tracks who buys unusual amounts of iron shackles or black lamp oil.",
        },
        {
          id: "toee-ch1-s5",
          kind: "dm-notes",
          title: "The Traders' Shop & the Temple Spy Ring",
          text: "On the village square stands the Hommlet Trading Post, run by two unpleasant partners: Rannos Davl (corpulent, tight-fisted) and Gremag (gaunt, twitchy, with darting eyes). Outwardly they sell rations, mounts, and rope; secretly they are the Temple's chief intelligence agents in Hommlet.\n\nUncovering the Treason:\n- Suspicious Behavior: They overcharge obvious do-gooders while slipping free supplies to rough riders at night (Perception or Investigation DC 14 to spot muddy boot prints and secret cellar deliveries).\n- Surveillance: Staking out the shop after midnight (Stealth DC 13) catches Gremag passing a sealed pouch to a cloaked courier or whispering with Zert behind the stables.\n- Hidden Cellar Cache: Beneath a false floorboards trapdoor (Investigation DC 15) lie ochre cult cloaks, a small stash of silver, and a coded tally of adventuring parties sent east.\n- Resolution: If confronted without proof, they play innocent and appeal to the village council. If cornered with evidence, they fight dirty (poisoned daggers, fleeing toward the Moathouse) or try to bribe the party. Turning proof over to Burne and Rufus clears the village's leak and prevents the Moathouse from receiving advance warning.",
        },
        {
          id: "toee-ch1-s6",
          kind: "dm-notes",
          title: "Village Side Hooks & Preparing for the Moathouse",
          text: "- Black Jay's Grief: A bitter herdsman on the outskirts lost his family in the old war and mistrusts strangers; showing kindness earns an heirloom +1 arrow or a warning about giant frogs in the Moathouse moat.\n- Mytch the Miller: Reports hearing strange chanting drifting down the stream from the northeast on foggy nights.\n- Expedition Prep: Encourage level 1 parties to stock torches, oil, 10-foot poles, rope, and antitoxin. If the party is small, Elmo or a couple of Burne's Badgers can bolster their numbers without stealing the spotlight.",
        },
        {
          id: "toee-ch1-s7",
          kind: "handout",
          title: "Handout: Welcome Wench Rumor Sheet & Bounty Notice",
          text: "POSTED BY ORDER OF BURNE & RUFUS:\nReward of 150 gold crowns for verified intelligence regarding armed brigands occupying the ruined Moathouse east of Hommlet. Bring prisoners or written orders to the Tower.\n\nCOMMON ROOM WHISPERS (Roll 1d6 or distribute):\n1. 'A decade ago, the knights broke the Temple at Emridy Meadows, yet the black stones still stand.' (True)\n2. 'Merchant wagons vanishing on the Nulb road never leave bodies behind—someone is taking captives.' (True)\n3. 'The Traders at the Post buy stolen silver from river folk after sundown.' (True)\n4. 'A pale knight in black armor rides the marsh causeway at midnight.' (Exaggeration of Lareth)\n5. 'Jaroo the druid secretly hoards ancient elven gold under his oaks.' (False)\n6. 'Giant beasts lurk in the stagnant moat around the old keep; one swallowed a farmer's hound whole.' (True)",
        },
        {
          id: "toee-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Village of Hommlet",
          text: [
            "        N                 VILLAGE OF HOMMLET",
            "        ^                 (Verbobonc Road North)",
            "                                 |",
            "   +------------+                |          +--------------+",
            "   | Church of  |                |          | Burne's      |",
            "   |St. Cuthbert|----+           |     +----| Tower (Keep) |",
            "   +------------+    |           |     |    +--------------+",
            "                     +-----+-----+-----+           |",
            "      (West Road)----------+  X  +-----------------+---> (To Moathouse)",
            "                     +-----+-----+-----+                 (East Marsh)",
            "   +------------+    |  +--+--+  |  +--+--------+",
            "   |  Welcome   |----+  |Trade|  |  | Brother   |",
            "   |   Wench    |       |Post |  |  | Smyth's   |",
            "   +------------+       +-----+  |  +-----------+",
            "   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~#~~~~~~~~~~~~~~~~~~ (Stream)",
            "         +------------+          |      +-----------+",
            "         |  Druid's   |----------+      | Mytch's   |",
            "         |   Grove    |                 |   Mill    |",
            "         +------------+   (Kron Hills)  +-----------+",
            "",
            "Legend: X = Crossroads  # = Bridge  ~ = Stream  Trade Post = Spy Hub",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Moathouse (Levels 2-4)
    // =========================================================================
    {
      title: "The Moathouse",
      order: 2,
      levelRange: "2-4",
      location: "Moathouse Ruins",
      description:
        "A few miles east of Hommlet, a crumbling fortified manor rises from a reed-choked bog. What looks like a bandit hideout on the surface conceals a subterranean staging ground commanded by Lareth the Beautiful, a charismatic cleric recruiting killers and monsters for the resurgent Temple of Elemental Evil.",
      sections: [
        {
          id: "toee-ch2-s1",
          kind: "read-aloud",
          title: "Scene: The Sunken Causeway",
          text: "Rank marsh mist clings to the half-submerged flagstones of the old causeway. Ahead, the shattered drawbridge of the Moathouse juts over dark, duckweed-carpeted water. Ivy strangles the cracked watchtower, and a wet, hollow croak echoes from the reeds just below the rotted timber planks.",
        },
        {
          id: "toee-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Approach & Marsh Hazards",
          text: "Starting Level: 2. The Moathouse is a two-level dungeon (surface ruins and subterranean cells) that rewards scouting, retreat-and-regroup tactics, and clever use of cult disguises.\n\nApproach Hazards:\n- Sunken Causeway: Slippery moss-slick stones require careful footing during combat (Acrobatics DC 12 when dashing or pushed).\n- Moat Ambush (Giant Frogs): Four giant frogs lurk beneath the lily pads flanking the bridge (Perception DC 13 to notice bulging eyes before they strike). They attempt to grapple and swallow small or isolated characters, dragging them into the 8-foot-deep water.\n\nMilestones: Advance to level 3 after clearing the upper ruins and initial dungeon rooms; advance to level 4 upon defeating Lareth the Beautiful and recovering his correspondence.",
        },
        {
          id: "toee-ch2-s3",
          kind: "dm-notes",
          title: "Upper Ruins — Courtyard, Tower & Bandit Watch (M1–M8)",
          text: "The ground floor is partially collapsed and home to both vermin and a band of brigands acting as Lareth's outer screen.\n- Area M1 (Gatehouse & Courtyard): Shattered portcullis and weed-choked yard. A giant spider nests in the shadowed rafters of the left guardhouse (Perception DC 14 to spot silk strands before it drops).\n- Area M2 (Collapsed Tower — Bandit Post): Six bandits and a tough brigand leader camp on the upper landing, watching the causeway through arrow slits. If alerted, they overturn tables for half cover and send a runner down to warn Lareth.\n- Area M3 (Great Hall): Ruined banquet hall with fallen beams; a giant lizard or flock of stirges roosts in the chimney flue.\n- Area M4–M5 (West Wing & Hidden Stairs): Cluttered rubble hides a heavy stone stairwell descending to the dungeon (Investigation DC 13 to spot fresh boot tracks leading behind a toppled wardrobe).\n- Area M6–M8 (Side Chambers): Ruined kitchen and storerooms holding mundane supplies, bandit silver, and discarded scraps of ochre cloth bearing a triangular flame-and-eye motif.",
        },
        {
          id: "toee-ch2-s4",
          kind: "dm-notes",
          title: "Subterranean Dungeon — Ghouls, Lubash & Bugbears (D1–D6)",
          text: "Cold, damp stone corridors stretch beneath the manor, lit only by sputtering torches in occupied guardrooms.\n- Area D1 (Entry & Torture Room): Iron racks and chains; two cult acolytes or guards interrogate a captured merchant here if the party arrives early.\n- Area D2 (Crypt of the Restless): Alcoves sealed with cracked mortar hold 4 zombies and 3 ghouls animated by Lareth's dark rites (Religion DC 13 recognizes unholy consecration). Their paralytic claws are lethal to level 2-3 characters—control chokepoints.\n- Area D3 (Flooded Cavern): A collapsed eastern chamber flooded knee-deep with black water houses a giant crayfish that ambushes anyone wading toward the gleaming coins at the back.\n- Area D4 (Lubash's Lair): A massive, dim-witted ogre named Lubash guards the central junction. He hits hard enough to drop a frontline fighter in two swings, but respects the Eye of Flame symbol—characters wearing captured cult cloaks can bluff past him (Deception DC 14) or lure him into a doorway bottleneck.\n- Area D5–D6 (Bugbear & Gnoll Guardrooms): Five gnolls and three bugbears garrison the western halls, rolling dice over stolen trade goods. Loud fighting in D4 draws them in 2 rounds.",
        },
        {
          id: "toee-ch2-s5",
          kind: "dm-notes",
          title: "Lareth the Beautiful's Sanctum & Boss Tactics (D7–D9)",
          text: "The deepest western wing is surprisingly clean, draped in black silk and perfumed with bitter incense.\n- Area D7 (Guard Barracks): Six veteran crossbowmen and a sergeant loyal to Lareth. They form a shield wall in the hall if the alarm sounds.\n- Area D8 (Antechamber): Concealed trapdoor or secret exit tunnel (Investigation DC 15) that Lareth uses if his position collapses.\n- Area D9 (Lareth's Quarters): Lareth the Beautiful is a vain, impeccably groomed evil cleric devoted to Lolth and allied with the Temple's recruiters. He wears finely worked +1 plate (or breastplate) and wields a *staff of striking*.\n\nBoss Tactics: Lareth opens with *hold person* or *command* to neutralize the party's heaviest hitter, casts *spiritual weapon*, and lets his guards absorb melee pressure while he mocks the heroes. If dropped below 25% HP, he offers a false surrender or flees via D8. Searching his desk yields his diary, coded dispatch to Nulb, a ring of protection or phylactery, and 400+ gp in gems.",
        },
        {
          id: "toee-ch2-s6",
          kind: "dm-notes",
          title: "Zert's Betrayal, Captives & Return to Hommlet",
          text: "- Zert's Treachery: If the party hired Zert in Hommlet, he waits until the party is engaged with Lubash (D4) or Lareth (D9) before striking a wounded caster from behind and shouting allegiance to the Temple.\n- Rescuing Captives: Freeing any surviving prisoners from D1 or D7 earns gratitude in Hommlet and reveals that wagons have been ferrying recruits north toward the river town of Nulb.\n- Reporting Back: Showing Lareth's dispatch to Burne, Rufus, and Canon Terjon confirms the Temple is stirring again. They reward the party, offer discounted healing/supplies, and point them toward Nulb as the next logical lead.",
        },
        {
          id: "toee-ch2-s7",
          kind: "handout",
          title: "Handout: Lareth's Coded Dispatch (Recovered from D9)",
          text: "Unsigned Letter Sealed in Black Wax:\n'The fat merchants in Hommlet report more armed meddlers poking around the Welcome Wench. Keep the road clear and send the next levy of recruits directly to Dick Rentsch at the Waterside Hostel in Nulb. Do not let Tolub's river scum skim the weapons crates again. The Four Altars beneath the Broken Tower are waking, and High Priest Romag grows impatient for tribute.'",
        },
        {
          id: "toee-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Moathouse Upper Ruins & Dungeon",
          text: [
            "        N     UPPER RUINS                  SUBTERRANEAN DUNGEON",
            "        ^                                  +--------+---------+",
            "    ~~~~~~~~~~~~~~~~~~~~~                  | D9     # D7      |",
            "    ~ +-----+---+-----+ ~                  | Lareth | Guard   |",
            "    ~ | M2  |M3 Great | ~                  |Sanctum | Barracks|",
            "    ~ |Tower|  Hall   | ~                  +---#----+----#----+",
            "    ~ +--#--+----#----+ ~                  | D8|         |",
            "    ~ | M4-5| M1      | ~                  +---+----+----#----+",
            "    ~ |Stair#Courtyard| ~                  | D5-D6  # D4      |",
            "    ~ | (=) |         | ~                  |Bugbear | Lubash  |",
            "    ~ +-----+---#-----+ ~                  |& Gnolls| (Ogre)  |",
            "    ~~~~~~~~|Bridge|~~~~~                  +--------+----#----+",
            "            |      |                       | D2     # D1 (=)  |",
            "            |Cause-|                       | Ghouls | Torture |",
            "            | way  |                       +--------+----#----+",
            "            (Frogs!)                                | D3 Flood|",
            "                                                    +---------+",
            "",
            "Legend: # = Door/Gate  ~ = Moat  (=) = Connecting Stairs  D8 = Escape",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — The Village of Nulb (Levels 4-5)
    // =========================================================================
    {
      title: "The Village of Nulb",
      order: 3,
      levelRange: "4-5",
      location: "Nulb",
      description:
        "A few leagues north of Hommlet along the muddy banks of the Imeryds Run lies Nulb—a lawless shantytown of river pirates, smugglers, and Temple collaborators. Here the party must tread carefully through hostile taverns, contend with Tolub's cutthroats and Earth Temple spies, and win the trust of disguised allies before marching on the Temple ruins.",
      sections: [
        {
          id: "toee-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Mudflats of the Imeryds Run",
          text: "Rain-slicked mud sucks at your boots as the road dips into Nulb. Crooked timber shacks lean over the sluggish brown current of the Imeryds Run on mossy pilings. Lanterns sway above flat-bottomed pirate barges tied to the wharf, and raucous shouting bursts from a listing waterside tavern while hollow-eyed locals eye your weapons from shadowed doorways.",
        },
        {
          id: "toee-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Social Navigation & Milestones",
          text: "Starting Level: 4. Unlike welcoming Hommlet, Nulb is a viper's nest where at least half the residents profit from the Temple of Elemental Evil.\n\nRunning Nulb Effectively:\n- Openly displaying symbols of St. Cuthbert or bragging about killing Lareth quickly draws nocturnal assassins or a tavern brawl with twenty hostile ruffians.\n- Reward disguise, bribery, and undercover posing as sellswords seeking work (Deception DC 13-15).\n- Track alert level: if the party burns down a tavern or murders locals openly, Temple patrols on the eastern road double.\n\nMilestone: Advance to level 5 after identifying the Temple's supply network, securing Otis's guidance, and neutralizing or bypassing Nulb's hostile factions.",
        },
        {
          id: "toee-ch3-s3",
          kind: "dm-notes",
          title: "The Waterside Hostel & Earth Temple Spies (N1–N3)",
          text: "The largest inn in Nulb, perched directly over the riverbank on stout timbers, serves as the primary recruiting house for the Earth Temple.\n- Area N1 (Common Room): Run by Dick Rentsch (a loud, burly innkeeper who secretly funnels mercenaries to High Priest Romag) and Wat (a gaunt, sly bartender who drugs unwary travelers' ale—Constitution save DC 14 or poisoned/drowsy). Eavesdropping on back booths (Perception DC 14) reveals talk of 'ochre robes' and 'the Broken Tower.'\n- Area N2 (Upstairs Rooms): Peepholes in the closet walls allow Rentsch's thugs to spy on guests (Investigation DC 14 to spot). Staying the night without posting a watch risks a midnight robbery.\n- Area N3 (Smuggler's Cellar & River Dock): A concealed trapdoor beneath the larder (Investigation DC 15) leads to a wet cellar opening onto a hidden river slip where crates of shackles and cult vestments are loaded onto carts.",
        },
        {
          id: "toee-ch3-s4",
          kind: "dm-notes",
          title: "The Boatmen's Tavern, Tolub & Mother Screng (N4–N6)",
          text: "- Area N4 (Boatmen's Tavern): Rowdy watering hole favored by river pirates. Tolub, a scarred, high-level pirate captain, holds court here with his half-orc bruiser Grank and a dozen cutthroats. Challenging Tolub to an unarmed brawl (Athletics DC 15 contested) or buying rounds wins rough respect and drunken boasts about the cargoes they haul for the Temple.\n- Area N5 (Smugglers' Wharf): Guarded at night by 4 river pirates and a lookout. Searching the tarpaulin-covered barges uncovers the River-Pirate Cargo Manifest and crates stamped with elemental runes.\n- Area N6 (Mother Screng's Herb Shop): Outwardly a cluttered apothecary run by a sharp-tongued old herbalist and her quiet daughter Hruda. In truth, Mother Screng is a covert agent of good (working with Verbobonc/Furyondy). If the party proves trustworthy (Insight or Persuasion DC 14), she sells healing potions at cost, warns them away from Wat's ale, and whispers that the local smith Otis is more than he seems.",
        },
        {
          id: "toee-ch3-s5",
          kind: "dm-notes",
          title: "Otis the Smith & Secret Allies in Nulb (N7–N9)",
          text: "- Area N7 (Otis's Smithy): Otis presents himself as a gruff, soot-stained blacksmith, but is secretly Otis of Greyhawk—a seasoned ranger and Velunan agent monitoring the Temple's resurgence (and Elmo's older brother). Mentioning Elmo or presenting Lareth's dispatch immediately wins his confidence (otherwise Persuasion DC 14).\n- Otis's Aid: He knows the layout of the Temple's outer ruins, warns the party about the four feuding elemental cults, and can supply forged Temple passes or accompany the party as a temporary guide to the Broken Tower.\n- Area N8 (The Old Mill & Haunted Ruins): A dilapidated mill outside town where a pack of ghouls or a rogue assassin lurks; cult couriers occasionally use its hollow wheel-pit as a dead drop.\n- Area N9 (Mona's Shack): An eccentric fortune-teller whose cryptic readings foreshadow the Golden Skull, the four elemental gems, and the captive prince deep beneath the stone.",
        },
        {
          id: "toee-ch3-s6",
          kind: "dm-notes",
          title: "Supply Convoys & the Road to the Temple",
          text: "The Temple of Elemental Evil lies roughly a league east of Nulb along a bleak, overgrown track.\n- Intercepting a Night Wagon: Tracking wagon ruts from N3 or N5 (Survival DC 13) lets the party ambush a midnight supply convoy escorted by 4 gnolls, 2 cult acolytes, and an Earth Temple sergeant.\n- Infiltration Opportunity: Capturing intact ochre robes, brass sigils, and the convoy's written tally lets a clever party walk past the outer Temple sentries without immediately triggering a compound-wide alarm.",
        },
        {
          id: "toee-ch3-s7",
          kind: "handout",
          title: "Handout: Nulb River-Pirate Cargo Manifest",
          text: "Salt-Stained Ledger Page (Stamped with a Crooked Anchor):\n- 6 casks black lamp oil — deliver to Broken Tower watch.\n- 14 sets heavy iron manacles — sign over to Romag's quartermaster.\n- 2 chests ochre & crimson dye-bolts — Waterside Hostel pickup.\n- 4 live 'passengers' from river barge — keep gagged until nightfall.\nNote in margin: 'Tolub takes 15% off the top. Keep clear of the smithy—that fool Otis asks too many questions.'",
        },
        {
          id: "toee-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Village of Nulb & Riverfront",
          text: [
            "        N                 VILLAGE OF NULB",
            "        ^               (Imeryds Run River)",
            "   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "   ~        [N5 Wharf]          [N3 River Slip]            ~",
            "   ~~~~~~~~~~~~~#~~~~~~~~~~~~~~~~~~~~~~#~~~~~~~~~~~~~~~~~~~~",
            "         +------+------+       +-------+-------+",
            "         | N4 Boatmen's|       | N1-N2         |",
            "         | Tavern      |       | Waterside     |",
            "         | (Tolub)     |       | Hostel (Spies)|",
            "         +------#------+       +-------#-------+",
            "                |                      |",
            "   (Hommlet)----+----------+-----------+----------+--> (To Temple)",
            "    (South)                |                      |     (1 League)",
            "                 +---------+---+        +---------+---+",
            "                 | N6 Mother   |        | N7 Otis's   |",
            "                 | Screng's    |        | Smithy      |",
            "                 +-------------+        +-------------+",
            "   +-------------+                                +--------+",
            "   | N9 Mona's   |                                | N8 Old |",
            "   | Shack       |                                | Mill   |",
            "   +-------------+                                +--------+",
            "",
            "Legend: # = Dock/Door  ~ = Imeryds Run  N1-N3 = Earth Spy Base",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — The Temple First Level (Levels 5-6)
    // =========================================================================
    {
      title: "The Temple First Level",
      order: 4,
      levelRange: "5-6",
      location: "Temple of Elemental Evil",
      description:
        "Rising from blighted heathland behind cracked defensive walls, the ruined Temple of Elemental Evil still radiates ancient malice. After breaching the surface compound and the Broken Tower, the party descends into Dungeon Level 1—the domain of gnoll patrols, trapped corridors, and High Priest Romag's Earth Temple.",
      sections: [
        {
          id: "toee-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Shadow of the Unholy Spires",
          text: "No birdsong breaks the heavy silence beyond the shattered outer wall. Jagged spires of black-veined stone claw at the bruised sky, flanked by leering gargoyles whose faces were chipped away during the old crusade. Ahead loom the towering bronze doors of the Temple nave, still scarred by siege fire and etched with fading runes of binding.",
        },
        {
          id: "toee-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Surface Compound & Entry Vectors",
          text: "Starting Level: 5. The Temple is a true megadungeon—parties should plan multiple delves, establish safe fallback camps, and exploit faction rivalries rather than fighting every room in a single push.\n\nThree Main Entry Routes:\n1. The Broken Tower (T1): Occupied by bandits and cult lookouts; hides a spiral stairwell descending straight into the eastern halls of Level 1.\n2. Side Vestries (T6): Ruined alcoves flanking the main nave contain unwarded stairs down, though patrols pass frequently.\n3. Great Bronze Doors (T2) & Throne (T5): Entering the main nave triggers atmospheric dread and leads to the secret stairwell behind the obsidian throne.\n\nMilestone: Advance to level 6 after breaking the Earth Temple, defeating or striking a deal with Romag, and securing the stairs to Level 2.",
        },
        {
          id: "toee-ch4-s3",
          kind: "dm-notes",
          title: "Surface Ruins — Broken Tower, Nave & Throne (T1–T6)",
          text: "- Area T1 (The Broken Tower): A jagged watchtower near the outer wall garrisoned by 8 brigands, a bandit captain, and a cult lookout with a brass horn. Silencing the lookout before he sounds the horn prevents reinforcements from swarming the courtyard.\n- Area T2 (Great Bronze Doors): Colossal doors sealed after Emridy Meadows and later pried ajar by the returning cult. An Arcana or Religion check (DC 15) recognizes faded dwarven and clerical binding wards meant to keep something trapped deep below.\n- Area T3–T4 (Pillared Nave): A vast echoing hall of cracked basalt columns carved with writhing elemental motifs—drowning waves, roaring magma, howling winds, and crushing stone.\n- Area T5 (Dais & Obsidian Throne): A towering black altar-throne dominates the northern apse. Inspecting the armrest (Investigation DC 15) reveals a hidden catch that slides the dais aside, exposing a wide stairwell descending into Level 1.\n- Area T6 (Ruined Vestries): Crumbling side rooms holding moldering robes, a lurking pack of ghouls or gargoyles, and narrow service stairs downward.",
        },
        {
          id: "toee-ch4-s4",
          kind: "dm-notes",
          title: "Dungeon Level 1 — Patrols, Traps & Prison Pens (L1-1 to L1-8)",
          text: "Level 1 serves as the Temple's outer bastion, patrolled by humanoid mercenaries and ochre-robed Earth cultists.\n- Area L1-1 to L1-3 (Entry Corridors & Pit Traps): Wide flagstone passages with concealed 20-foot spiked pits (Perception DC 14 to spot hairline seams; Dex save DC 14, 2d6 bludgeoning + 1d6 piercing). Watch for wandering patrols of 4 gnolls and 2 ochre acolytes.\n- Area L1-4 (Hall of Skeletons & Wights): Ancient burial gallery guarding the western flank; disturbing the bronze reliquaries awakens 6 skeletons and 2 wights.\n- Area L1-5 to L1-6 (Guardrooms & Armory): Garrisoned by bugbears and human fighters loyal to the Earth Temple; holds spare ochre vestments, shields, and mundane arms.\n- Area L1-7 to L1-8 (Prison Pens & Torture Alcove): Iron-barred cells holding captured caravan guards, a Hommlet scout, or a defector from the Water Temple who gladly shares Level 2 passwords in exchange for freedom.",
        },
        {
          id: "toee-ch4-s5",
          kind: "dm-notes",
          title: "The Earth Temple & High Priest Romag (L1-9 to L1-14)",
          text: "The northeastern quadrant of Level 1 belongs to the Earth faction—marked by brown-and-ochre tapestries, heavy stone pillars, and the smell of wet clay.\n- Area L1-9 (Earth Chapel): A cavernous chamber centered on a triangular obsidian altar flanked by iron braziers. Two gargoyles perch above the archways (Perception DC 15 to distinguish from statues) while 4 Earth cultists and an ogre guard the nave.\n- Area L1-10 to L1-11 (Troop Barracks & Otyugh Pit): A refuse chute feeds a chained otyugh that cultists use to dispose of bodies; tossing meat distracts it.\n- Area L1-12 (Romag's Sanctum): High Priest Romag is a pragmatic, armored cleric of Earth who values competence and despises his rivals—especially Water Priest Belsornig and Fire Priest Alrrem.\n\nRoleplay & Tactics: If the party infiltrates in ochre robes, Romag may actually hire them as disposable 'troubleshooters' to assassinate Belsornig's scouts on Level 2! In combat, Romag fights defensively behind *spirit guardians* and heavy plate, summoning an earth elemental or calling guards from L1-10. His locked chest (Thieves' Tools DC 15) holds 600 gp, a *periapt of proof against poison* (or +1 mace), and a map marking the stairways to Level 2.",
        },
        {
          id: "toee-ch4-s6",
          kind: "dm-notes",
          title: "Faction Rivalries & Surviving Level 1",
          text: "- Exploiting Cult Politics: None of the four elemental priests trust one another. Leaving forged Water or Fire symbols at an Earth patrol ambush can spark an internal skirmish, thinning dungeon defenses.\n- Safe Resting: The cleared Broken Tower (if barricaded) or a locked vestry with *alarm* allows short rests; long rests inside Level 1 without disguising tracks draw a roving bugbear patrol (roll 1d6; on 1-2, encounter).\n- Descending Further: Two grand staircases (central and eastern) descend to Level 2, where the Water, Fire, and Air Temples await.",
        },
        {
          id: "toee-ch4-s7",
          kind: "handout",
          title: "Handout: Earth Temple Duty Roster & Romag's Notes",
          text: "Parchment Pinned Inside the Quartermaster's Desk:\n- Current Watch Sign (Earth): Clenched right fist tapped twice over the heart; reply 'Stone endures.'\n- Patrols: Change every four hours at the Central Stair.\n- Romag's Margin Note: 'Belsornig's wet-cloaked rats were caught spying near our northern corridor again. Next Water acolyte found on Level 1 goes straight into the otyugh pit. Alrrem's fire-mad fools are no better—keep the southern iron doors bolted.'",
        },
        {
          id: "toee-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Temple Surface & Dungeon Level 1",
          text: [
            "        N     SURFACE RUINS              DUNGEON LEVEL 1 (EARTH)",
            "        ^                                +----------+----------+",
            "    +-------+-------+-------+            | L1-12    # L1-9     |",
            "    | T6    | T5    | T6    |            | Romag's  | Earth    |",
            "    |Vestry #Throne #Vestry |            | Sanctum  | Chapel   |",
            "    | (=)   | (=)   | (=)   |            +----------+----#-----+",
            "    +---#---+---#---+---#---+            | L1-7-8   | L1-10-11 |",
            "    |       T3-T4           |            | Prisons  # Barracks |",
            "    |     Great Nave        |            +----#-----+----#-----+",
            "    |   (Pillared Hall)     |            | L1-4     # L1-1-3   |",
            "    +----------+------------+            | Undead   | Patrols  |",
            "               # T2 Bronze Doors         | Gallery  | & Pits   |",
            "    +-----+    |                         +----------+----#-----+",
            "    | T1  |----+--- (Outer Wall)         | L1-5-6   # (=) To L2|",
            "    |Tower|                              | Armory   |  Stairs  |",
            "    +-----+ (Bandits)                    +----------+----------+",
            "",
            "Legend: # = Door/Gate  (=) = Stairs Up/Down  T5 = Secret Throne Stair",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — The Temple Dungeon Levels (Levels 6-9)
    // =========================================================================
    {
      title: "The Temple Dungeon Levels",
      order: 5,
      levelRange: "6-9",
      location: "Temple Dungeons",
      description:
        "Beneath the Earth Temple sprawl three deeper dungeon tiers teeming with feuding elemental cults, deadly arcanists, and ancient captives. From the rival Water, Fire, and Air Temples on Level 2, through Prince Thrommel's hidden stasis crypt on Level 3, to High Priest Hedrack's Greater Temple and Zuggtmoy's sealed throne room on Level 4, the heroes uncover the true demonic master behind Elemental Evil.",
      sections: [
        {
          id: "toee-ch5-s1",
          kind: "read-aloud",
          title: "Scene: The Four-Fold Abyss Below",
          text: "Each step down the slick basalt staircase pulls you deeper into a clash of unnatural climates. Sulfurous waves of heat roll out of a crimson-lit archway to the south, while freezing mist and the slap of dark subterranean water drift from the north. Overhead, a dry wind whispers through fluted vents, carrying the faint cadence of competing chants.",
        },
        {
          id: "toee-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Faction Warfare & Milestones",
          text: "Levels 6-9. Dungeon Levels 2, 3, and 4 form the core megadungeon climax prior to the Elemental Nodes. Direct frontal assaults against all factions simultaneously will overwhelm most parties—encourage espionage, turning priests against each other, and surgical strikes.\n\nMilestones:\n- Level 7: After dismantling or neutralizing at least two elemental temples on Level 2.\n- Level 8: After clearing Level 3's key threats (Falrinth/Smigmal) and rescuing Prince Thrommel.\n- Level 9: After defeating High Priest Hedrack in the Greater Temple on Level 4 and recovering the Golden Skull (Orb of Golden Death).",
        },
        {
          id: "toee-ch5-s3",
          kind: "dm-notes",
          title: "Dungeon Level 2 — Water, Fire & Air Temples",
          text: "Level 2 houses the three remaining elemental factions in uneasy proximity:\n- Water Temple (High Priest Belsornig): Flooded chambers draped in blue-green kelp banners, guarded by lizardfolk, trolls, and water weirds lurking in a 15-foot-deep ritual pool. Belsornig is a smooth-talking schemer eager to hire outsiders to sabotage Alrrem or Romag before betraying them.\n- Fire Temple (High Priest Alrrem): Blistering halls lit by roaring braziers, staffed by crimson-robed fanatics, hell hounds, bugbears, and a bound fire salamander. Alrrem is hot-tempered, paranoid, and attacks quickly if disrespected; his vault holds fire-resistant cloaks useful in Chapter 6.\n- Air Temple (High Priest Kelno): Vaulted, drafty galleries guarded by gargoyles, cult assassins, and an invisible stalker (Perception DC 16 to hear wind displacement). Kelno maintains close ties to the Greater Temple below and holds keys to the Level 3 descents.",
        },
        {
          id: "toee-ch5-s4",
          kind: "dm-notes",
          title: "Dungeon Level 3 — Falrinth, Smigmal & Prince Thrommel",
          text: "Level 3 holds the Temple's high-security vaults, elite specialists, and most famous prisoner.\n- Falrinth the Wizard & Smigmal Redhand: Falrinth is an arrogant high-level conjurer experimenting with fiendish summoning in the eastern wing, supported by Smigmal Redhand, a lethal half-orc assassin who strikes from stealth. Falrinth's study holds critical lore on the Golden Skull and the four Elemental Nodes.\n- Scorpp & the Brute Barracks: A massive hill giant named Scorpp and his ogre lieutenants guard the central crossroads—bribery with fine wine or trickery (Deception DC 14) can bypass a bloody slugfest.\n- Prince Thrommel's Stasis Crypt: Hidden behind secret stonework (Investigation DC 16) lies a marble sarcophagus under an illusion making its occupant appear vampiric (Arcana DC 15 to pierce). Breaking the stasis frees Prince Thrommel of Furyondy, missing since before Emridy Meadows! Returning his sentient greatsword *Fragarach* ('The Answerer') from the adjacent vault earns a stalwart paladin ally and the promise of its sister-blade *Scather* as a royal reward.",
        },
        {
          id: "toee-ch5-s5",
          kind: "dm-notes",
          title: "Dungeon Level 4 — Greater Temple, Hedrack & Iuz's Cameo",
          text: "Level 4 is the obsidian heart of the Temple complex, where all four elements bow to a darker authority.\n- Inner Ring Defenders: Senshock (master wizard of the Greater Temple) and Barkinar (commander of the elite guard) defend the grand approaches with *counterspell*, *fireball*, and disciplined heavy infantry.\n- The Greater Temple & High Priest Hedrack: A colossal black-and-violet cathedral dominated by an unholy altar. High Priest Hedrack commands ettin or troll bodyguards, cult fanatics, and potent clerical magic (*flame strike*, *harm*, *dispel magic*).\n- Iuz's Cameo & St. Cuthbert's Intervention: When Hedrack is reduced below 30% HP, he shrieks an invocation—and **Iuz the Old**, half-fiend demigod and ally of Zuggtmoy, manifests in a blinding flare of cold violet fire! Do not force a TPK: Iuz toys with the party for 1-2 rounds (frightening presence, Wis save DC 18). If a character invokes St. Cuthbert, wields a holy relic, or simply stands defiant for 2 rounds, a radiant aspect of St. Cuthbert (or an ancient Emridy Meadows ward) erupts in golden light, driving Iuz back to the north and leaving Hedrack isolated to face justice.",
        },
        {
          id: "toee-ch5-s6",
          kind: "dm-notes",
          title: "The Golden Skull & Zuggtmoy's Sealed Throne Room",
          text: "- The Golden Skull (Orb of Golden Death): Recovered from Hedrack's sanctum or the Greater Temple reliquary, this gleaming, skull-shaped golden orb has four empty sockets for the Elemental Power Gems. Attuning to it grants authority over minor cultists but whispers corrupting urges (Wis save DC 15 daily).\n- The Four Planar Portals: Four elemental mosaic archways on Level 4 lead directly into the demi-planar Elemental Nodes (Chapter 6).\n- Zuggtmoy's Sealed Throne Room: Beyond the Greater Temple stand massive warded doors imprisoning Zuggtmoy, Demon Queen of Fungi. Clues from Falrinth, Senshock, and the Prophecy warn the party that breaking the seal before gathering the four Elemental Gems and unmaking the Golden Skull will force them to fight Zuggtmoy at full demonic potency.",
        },
        {
          id: "toee-ch5-s7",
          kind: "handout",
          title: "Handout: Prophecy of the Golden Skull",
          text: "Translated from Abyssal Script in Falrinth's Study:\n'Four Gates of Air, Earth, Fire, and Water anchor the Lady of Rot beneath the black spires. Four Gems crown the Golden Skull; with them, its bearer commands the Nodes and unbars the Sealed Throne. Yet beware—should the crowned Skull be shattered upon consecrated ground or by a blade of truth, the Nodes collapse and the Fungal Queen's tether to Oerth is severed.'",
        },
        {
          id: "toee-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Temple Dungeon Levels 2–4 (Key Zones)",
          text: [
            "        N       LEVEL 2 (CULTS)           LEVEL 3 & LEVEL 4",
            "        ^       +--------+--------+       +----------+----------+",
            "                | Water  | Air    |       | L3       | L3       |",
            "                |Belsorn.| Kelno  |       |Thrommel's| Falrinth |",
            "                +---#----+---#----+       | Crypt    # & Smigmal|",
            "                | (=) Central Hub |       +----#-----+----#-----+",
            "                +---#--------+----+       | L3 Scorpp| (=) To L4|",
            "                | Fire       | (=)|       +----------+----#-----+",
            "                | Alrrem     |ToL3|       | L4 Senshock & Guard |",
            "                +------------+----+       +----------#----------+",
            "                                          | L4 Greater Temple   |",
            "        [4 Node Portals on L4:]           |  (Hedrack / Iuz)    |",
            "        *Air  *Earth  *Fire  *Water       +----------#----------+",
            "                                          | [SEALED THRONE ROOM]|",
            "                                          |     (Zuggtmoy)      |",
            "                                          +---------------------+",
            "",
            "Legend: # = Door/Gate  (=) = Grand Stairs  * = Planar Node Portals",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — The Elemental Nodes (Levels 9-11)
    // =========================================================================
    {
      title: "The Elemental Nodes",
      order: 6,
      levelRange: "9-11",
      location: "Elemental Nodes",
      description:
        "Stepping through the four planar archways on Dungeon Level 4, the heroes brave surreal demi-planes of howling Air, crushing Earth, molten Fire, and abyssal Water to claim the four Elemental Power Gems. With the Golden Skull completed—or shattered to sever her planar anchor—the party returns to the Sealed Throne Room for the final reckoning with Zuggtmoy, Demon Queen of Fungi.",
      sections: [
        {
          id: "toee-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Crossing the Planar Threshold",
          text: "The moment your boot crosses the glowing mosaic threshold, stone walls peel away like wet paper. Gravity lurches sideways, and the stale dungeon air vanishes—replaced by an impossible horizon of raw, untamed element where the laws of Oerth bend to the whims of ancient planar power.",
        },
        {
          id: "toee-ch6-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Node Mechanics & Endgame Paths",
          text: "Levels 9-11. Each Elemental Node is a self-contained planar pocket accessed from its matching portal on Level 4. Exiting requires returning to the entry beacon or using the Golden Skull once attuned.\n\nCore Objective: Claim the four Elemental Power Gems (Air, Earth, Fire, Water) from their guardians so the party can either:\n1. Complete and Destroy the Golden Skull: Collapses the Nodes, strips Zuggtmoy of her lair regeneration and planar tether, and weakens or banishes her.\n2. Wield the Completed Skull: Grants immunity to Node hazards and opens the Sealed Throne Room directly, though the Skull tempts its bearer toward tyranny.\n\nMilestones: Advance to level 10 after claiming two Elemental Power Gems; advance to level 11 upon completing the Golden Skull and preparing for the final confrontation with Zuggtmoy.",
        },
        {
          id: "toee-ch6-s3",
          kind: "dm-notes",
          title: "Air & Earth Nodes — Howling Spires & Crushing Vaults",
          text: "- The Air Node (Northwest Portal): A dizzying expanse of floating obsidian islands linked by swaying mist-bridges above a bottomless sky. Gale-force winds impose disadvantage on ranged weapon attacks and require Strength saves (DC 15) on narrow ledges to avoid being blown 20 feet.\n  * Denizens & Boss: Air elementals, gargoyles, invisible stalkers, and a tempest-bound vrock pack or young blue dragon tyrant hoarding the **Air Gem (Storm Diamond)** atop the central spire.\n\n- The Earth Node (Southwest Portal): A claustrophobic labyrinth of jagged crystal caverns, grinding stone plates, and pitch-black sinkholes. Periodic tremors force Dexterity saves (DC 15) or knock creatures prone.\n  * Denizens & Boss: Xorns, gorgons, earth elementals, and a towering stone-armored Dao or ancient crystal golem guarding the **Earth Gem (Deep Emerald)** inside a vault of petrified victims.",
        },
        {
          id: "toee-ch6-s4",
          kind: "dm-notes",
          title: "Fire & Water Nodes — Magma Wastes & Abyssal Tides",
          text: "- The Fire Node (Northeast Portal): Blistering basalt causeways spanning churning lakes of lava under a sky of drifting ash. Without fire resistance, creatures must make Constitution saves (DC 14) each hour or gain a level of exhaustion.\n  * Denizens & Boss: Magmin, salamanders, fire giants, and an efreeti warlord (or red-scaled drake) ruling a slag citadel where the **Fire Gem (Heart Ruby)** burns in an iron brazier.\n\n- The Water Node (Southeast Portal): Flooded coral vaults, rushing abyssal currents (Athletics DC 15 to swim against), and glowing air-pocket grottos. Remind players of underwater combat rules (piercing weapons unaffected; fire resistance underwater).\n  * Denizens & Boss: Water elementals, scrags (aquatic trolls), lizardfolk zealots, and a lurking hydra or aboleth overseer guarding the **Water Gem (Tide Sapphire)** in a sunken pearl shrine.",
        },
        {
          id: "toee-ch6-s5",
          kind: "dm-notes",
          title: "Unmaking the Golden Skull & Zuggtmoy's Throne Room",
          text: "- Shattering the Golden Skull: Once all four Gems are socketed, the party can destroy the Skull in the Greater Temple or at the Throne Room threshold using *Fragarach*, a high-level radiant spell, or a consecration ritual (Religion or Arcana DC 16). Destroying it triggers a violent shockwave that collapses all four Nodes and severely weakens Zuggtmoy (halve her HP or remove her lair regeneration and legendary resistance, or force her immediate banishment if the party seals the doors).\n- Zuggtmoy's Throne Room: A vast, rot-perfumed cavern choked with giant purple toadstools, weeping lichen, and glowing mycelium pillars. Four massive fungal braziers pulse with Abyssal power.\n- Boss Tactics (Zuggtmoy, Demon Queen of Fungi): She opens with *Infestation Spores* (Con save DC 17 or poisoned/charmed) and *Mind Control Spores* to turn the party's frontline against their healers, while mind-slaved myconids and summoned vrocks bog down movement. Fire and radiant damage sear her fungal tendrils; toppling the four fungal braziers (AC 15, 40 HP each) disrupts her spore cloud lair actions.",
        },
        {
          id: "toee-ch6-s6",
          kind: "dm-notes",
          title: "Temple Collapse, Rewards & Flanaess Epilogue",
          text: "- Escaping the Collapsing Temple: With Zuggtmoy slain or banished and the Nodes unmade, the ancient wards fail and the black spires begin to crumble. Run a brisk 3-round skill challenge (Athletics, Acrobatics, Survival, or Arcana DC 15) as the party races up through cracking stairs to burst out onto the heathland as the Temple implodes into a smoking crater.\n- Triumphant Return: Burne, Rufus, Canon Terjon, and Jaroo Ashstaff host a grand feast at the Inn of the Welcome Wench. Prince Thrommel (if rescued) awards royal commendations from Furyondy and Veluna, land grants near Hommlet, and the blade *Scather*.\n- Future Hooks: Iuz's brief cameo ensures the Old One remembers the heroes' names—setting up high-level northern campaigns against the Empire of Iuz.",
        },
        {
          id: "toee-ch6-s7",
          kind: "handout",
          title: "Handout: Elemental Node Key & Resonance Notes",
          text: "Compiled from Senshock's Journal & Otis's Field Lore:\n- AIR NODE (NW): Bring feather fall or flight; guard against invisible hunters. Gem: Storm Diamond.\n- FIRE NODE (NE): Prepare fire resistance before crossing; avoid the slag bridges during eruptions. Gem: Heart Ruby.\n- EARTH NODE (SW): Carry adamantine or bludgeoning arms; watch for shifting crystal walls. Gem: Deep Emerald.\n- WATER NODE (SE): Secure water breathing before entry; lightning magic spreads dangerously in tight pools. Gem: Tide Sapphire.\n- FINAL RITE: Socket all four Gems into the Golden Skull to collapse the Nodes and break Zuggtmoy's hold.",
        },
        {
          id: "toee-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — The Four Elemental Nodes & Zuggtmoy's Sanctum",
          text: [
            "        N              [ZUGGTMOY'S SEALED THRONE ROOM]",
            "        ^              +-----------------------------+",
            "                       |  (Fungal Pillars & Braziers)|",
            "                       +--------------#--------------+",
            "                                      |",
            "   +---------------+        +---------+---------+        +---------------+",
            "   | AIR NODE (NW) |        |  LEVEL 4 PORTAL   |        | FIRE NODE (NE)|",
            "   | Floating Isles|*======*|  NEXUS & GREATER  |*======*|  Magma Wastes |",
            "   | [Air Gem]     |        |      TEMPLE       |        |  [Fire Gem]   |",
            "   +---------------+        |  (Golden Skull)   |        +---------------+",
            "                            +---------+---------+",
            "   +---------------+                  |                  +---------------+",
            "   |EARTH NODE (SW)|                  |                  |WATER NODE (SE)|",
            "   |Crystal Caverns|*=================+=================*| Abyssal Tides |",
            "   | [Earth Gem]   |        (Stairs Up to L3)            |  [Water Gem]  |",
            "   +---------------+                                     +---------------+",
            "",
            "Legend: # = Sealed Doors  *===* = Planar Portal Link  [Gem] = Power Gem",
          ].join("\n"),
        },
      ],
    },
  ];
}
