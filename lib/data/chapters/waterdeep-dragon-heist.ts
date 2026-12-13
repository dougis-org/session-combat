import type { TemplateChapter } from "../../types";

/**
 * Full 9-chapter DM guide structure for Waterdeep: Dragon Heist (WDH).
 * Preserves exact canonical order (1-9), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function wdhChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — A Friend in Need (Levels 1-2)
    // =========================================================================
    {
      title: "A Friend in Need",
      order: 1,
      levelRange: "1-2",
      location: "Yawning Portal, Waterdeep",
      description:
        "A rowdy evening at the Yawning Portal erupts into a Zhentarim-Xanathar brawl and a monster climb from Undermountain before famed chronicler Volothamp Geddarm hires the party to find his missing friend Floon Blagmaar. Tracing Floon through the Dock Ward leads to a kenku-infested Zhentarim warehouse, the rescue of Renaer Neverember, and a desperate plunge into a Xanathar Guild sewer outpost overseen by a mind flayer.",
      sections: [
        {
          id: "wdh-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Evening at the Yawning Portal",
          text: "Warm lantern light and the smell of roasted garlic fill the vaulted taproom of the Yawning Portal. At the center of the tavern floor yawns a forty-foot stone well dropping straight into the blackness of Undermountain, its winch ropes creaking over empty air. Behind the bar, the scarred innkeeper Durnan wipes a tankard as shouts suddenly flare near a corner table—and something wet and heavy begins scraping up the stones of the well.",
        },
        {
          id: "wdh-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Friendly Faces & Milestones",
          text: "Starting Level: 1. Let each player pick one 'Friendly Face' regular at the Yawning Portal to ground them in Waterdeep:\n- Durnan (proprietor, retired adventurer wielding the greatsword Grimvault), Bonnie (doppelganger barmaid secretly leading a peaceful doppleganger circle), Mattrim 'Threestrings' Mereg (Harper bard), Yagra Stonefist (half-orc Zhentarim mercenary), Meloon Wardragon (Force Grey veteran—secretly controlled by an intellect devourer), Jalester Silvermane (Lords' Alliance agent), and Obaya Uday (Chultan priestess of Waukeen buying magic items).\n\nCore Mystery: Gang warfare between the Xanathar Guild and the Zhentarim has spilled into the streets because both factions hunt the Stone of Golorr—an artifact linked to 500,000 embezzled gold dragons hidden by former Open Lord Dagult Neverember.\n\nMilestone: Advance the party to level 2 once they rescue Floon Blagmaar from the Xanathar sewer hideout and report back to Volo.",
        },
        {
          id: "wdh-ch1-s3",
          kind: "dm-notes",
          title: "Tavern Brawl, Troll Emergence & Volo's Commission",
          text: "- The Dip & Brawl: Krentz and four Xanathar Guild thugs (bandits) jump Yagra Stonefist over a turf slight. Intervening earns Yagra's respect (and a Doom Raider Zhentarim contact). Durnan stays out of simple fistfights.\n- Monster from the Well: Moments later, a troll covered in three stirges hauls itself over the well rim. Durnan vaults the bar and engages the troll directly—let the level 1 PCs handle the stirges and toss burning oil or fire cantrips to stop the troll's regeneration while Durnan absorbs the heavy blows.\n- Volo's Offer: Impressed by the party's courage, Volothamp Geddarm offers 10 gp per character upfront and 100 gp each upon returning his friend Floon Blagmaar alive (Persuasion DC 14 bumps the promise slightly, though Volo is secretly broke and intends to pay with the deed to Trollskull Manor instead).",
        },
        {
          id: "wdh-ch1-s4",
          kind: "handout",
          title: "Handout: Volo's Notes on Floon Blagmaar",
          text: "Missing Person: Floon Blagmaar, a handsome, broad-shouldered human in his early thirties with wavy red-gold hair and green-and-gold finery. Last seen two nights ago drinking at the Skewered Dragon tavern in the Dock Ward alongside Lord Renaer Neverember (estranged son of former Open Lord Dagult Neverember). Volo parted ways with them around midnight; Floon never returned to his lodgings.",
        },
        {
          id: "wdh-ch1-s5",
          kind: "dm-notes",
          title: "Dock Ward Investigation — Old Xoblob Shop & Skewered Dragon",
          text: "- Blood in the Streets: En route to the Dock Ward, the party passes a cordoned street where City Watch officers stand over slain Xanathar and Zhentarim toughs (foreshadowing the gang war).\n- Old Xoblob Shop: A cramped purple-painted curio shop run by Xoblob, a deep gnome wearing violet robes. A stuffed beholder hangs in the window—DM secret: Xanathar can see through its eyes! With a small purchase or Persuasion DC 12, Xoblob recalls seeing men in black-snake tattoos drag a well-dressed redhead toward Candle Lane.\n- The Skewered Dragon: A ramshackle, leaky dockside dive. Buying a round (5 sp) or succeeding on Persuasion/Intimidation (DC 12) gets patrons talking: Floon and Renaer played dice until five men wearing black-winged snake symbols followed them outside. A regular points the party down Candle Lane to a warehouse bearing a winged-snake emblem.",
        },
        {
          id: "wdh-ch1-s6",
          kind: "dm-notes",
          title: "Zhentarim Warehouse on Candle Lane (Areas Z1–Z5)",
          text: "- Area Z1 (Main Warehouse Floor): Smells of blood and spilled tar. A dozen dead Zhentarim and Xanathar thugs litter the crates from a recent raid. Four kenku hired by the Zhentarim lurk in the shadows, using mimicry (sound of clashing steel or Floon's voice) to lure PCs into an ambush.\n- Area Z2 (Storage Closet): Searching the office closet uncovers Renaer Neverember, bound and bruised but alive. He explains that Zhentarim thugs snatched both him and Floon, then Xanathar raiders stormed the warehouse and mistook Floon for Renaer—dragging Floon into the sewers!\n- Area Z3–Z5 (Upper Loft & Office): Contains four silvered trade bars (worth 100 gp total) and rolled paintings (Investigation DC 12; Zhentarim contraband). Taking them openly draws scrutiny if the Watch inspects.\n- City Watch Arrival: Captain Hyustus Staget and a squad of Watch veterans arrive shortly after combat. Renaer vouches for the party if treated well, sparing them arrest; Staget warns them to leave gang business to the Watch (which they will promptly ignore to save Floon).",
        },
        {
          id: "wdh-ch1-s7",
          kind: "read-aloud",
          title: "Scene: Into the Dock Ward Sewers",
          text: "Cold runoff splashes around your boots as you follow the foul brick tunnel beneath Candle Lane. Every hundred paces, a fresh smear of yellow chalk marks the damp mortar—a crude circle with ten radiating spokes pointing deeper into the dark. Ahead, a stone arch opens onto a wide circular intersection where faint goblin laughter echoes behind narrow slits in the masonry.",
        },
        {
          id: "wdh-ch1-s8",
          kind: "dm-notes",
          title: "Xanathar Sewer Hideout — Entry, Watch Posts & Quarters (Areas Q1–Q6, Q8–Q12)",
          text: "- Approach & Gazer Sentry: Tracking the yellow Xanathar symbols (Survival DC 10) leads past a lone gazer patrolling the drainage junction.\n- Area Q1 (Central Hub) & Q2a/Q2b (Twin Watch Posts): Circular sewer chamber with narrow arrow slits flanking the tunnel. Two bored goblins man the posts (one is often asleep; Stealth DC 11 slips past). Secret doors (Perception DC 15) bypass the slits.\n- Areas Q3–Q6 (Barracks, Privy & Krentz's Room): Bunkrooms for low-ranking guild toughs; Krentz (if he survived the Yawning Portal) may be licking his wounds in Q6.\n- Areas Q8–Q10 (Duergar Quarters & Armory): Zemk (a grumpy duergar) and a fellow guard rest in Q10; they value their own hides and can be bribed or locked inside.\n- Area Q11 (Flooded Passage): Conceals a gray ooze clinging to the stonework—warn PCs about corroded iron weapons.\n- Area Q12 (Cellar Backdoor): Connects up to a dilapidated Dock Ward hostel cellar, offering an alternate exit after the rescue.",
        },
        {
          id: "wdh-ch1-s9",
          kind: "dm-notes",
          title: "Boss Climax — Interrogation Room (Area Q7) & Reward",
          text: "- Area Q7 (Boss Chamber): A raised stone dais holds a beaten Floon Blagmaar tied to a chair. Grum'shar, a half-orc apprentice wizard, is torturing him under the cold gaze of Nihiloor, a mind flayer holding a writhing intellect devourer.\n- Crucial Level 1 Tactics: Nihiloor considers the PCs beneath notice; on round 1, he sets the intellect devourer on the floor and calmly walks through a shimmering stone doorway (one-way portal to Xanathar's Lair) that seals behind him. Grum'shar fights fiercely with Burning Hands and Fire Bolt to impress his vanished master. Warning: An intellect devourer's Devour Intellect can instantly incapacitate a level 1 character—have Renaer Neverember accompany the party to soak hits or draw its focus, and keep Grum'shar's HP modest.\n- Resolution: Returning Floon to Volo reveals Volo's cash shortage; instead, he signs over the deed to Trollskull Manor in the North Ward (worth far more than 500 gp once restored). Advance to level 2.",
        },
        {
          id: "wdh-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Xanathar Guild Sewer Hideout (Areas Q1–Q12)",
          text: [
            "        N       XANATHAR SEWER HIDEOUT (Q1-Q12)        # = Door",
            "        ^                                              S = Secret Door",
            "              +----------+   +-----------+             ~ = Sewer Water",
            "              | Q7 Boss  |   | Q12 Hostel|             * = Portal",
            "              | Nihiloor*#===# Cellar    |             : = Arrow Slits",
            "              | Grum'shar|   | (Backdoor)|",
            "              +----#-----+   +-----------+",
            "                   |",
            "   +-------+  +----+-----+  +-----------+",
            "   | Q8-Q9 |  | Q10 Zemk |  | Q11 Ooze  |",
            "   | Cells #==# Duergar  #~~# Flooded   |",
            "   +-------+  +----+-----+  +-----------+",
            "                   |",
            "   +-------+  +----+-----+  +-----------+",
            "   | Q2a   :  | Q1 Hub   :  | Q2b       |",
            "   |Goblin S==# ~~~ ~~~~ S==# Goblin    |",
            "   +-------+  +----+-----+  +-----------+",
            "                   | (From Dock Ward Sewers)",
            "              +----+-----+",
            "              | Q3-Q6    |  Q1: Central Hub   Q7: Floon & Nihiloor",
            "              | Barracks |  Q2: Arrow Slits   Q10: Duergar Guard",
            "              +----------+  Q11: Gray Ooze    Q12: Street Exit",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Trollskull Alley (Levels 2-3)
    // =========================================================================
    {
      title: "Trollskull Alley",
      order: 2,
      levelRange: "2-3",
      location: "North Ward, Waterdeep",
      description:
        "Now proud owners of the dilapidated four-story Trollskull Manor in the North Ward, the party settles into Trollskull Alley. Between appeasing a spectral bartender, meeting eccentric neighbors, fending off a jealous rival tavern-keeper, and paying guild fees to renovate their new home, the heroes are courted by Waterdeep's major factions for city-wide missions.",
      sections: [
        {
          id: "wdh-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Welcome to Trollskull Alley",
          text: "Stepping off Saerdoun Street into Trollskull Alley, the clamor of North Ward carriages softens to the ring of a smith's hammer and the scent of fresh-sawn cedar. At the alley's bend rises a tall, gabled four-story manor crowned by a crooked turret. Ivy chokes its shuttered windows, and a weathered tavern sign creaks overhead—yet even through the dust, it feels unmistakably yours.",
        },
        {
          id: "wdh-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Sandbox Pacing & Renovation Costs",
          text: "Chapter 2 is a flexible urban sandbox designed to build the party's emotional investment in Trollskull Alley before the Chapter 3 Fireball shatters their peace.\n- Transferring the Deed: Magistrate Kylynne Silmerhelve at the North Ward Courthouse handles the deed transfer (25 gp fee, which Volo covers).\n- Renovation & Licensing: Restoring Trollskull Manor to a working tavern costs 1,000 gp in repairs plus 250 gp in guild licenses and contracts, taking 12 days. If the party lacks gold, Mirt (Harpers), Istrid Horn (Zhentarim loan shark), or the Cassalanters (introducing them early!) will gladly offer a loan with strings attached.\n- Running the Business: Once open, roll weekly on the DMG Running a Business table (adding +10 if Lif the ghost is helping behind the bar).\n- Milestone: Advance to level 3 after completing two to three faction missions and opening (or nearly finishing) the tavern.",
        },
        {
          id: "wdh-ch2-s3",
          kind: "dm-notes",
          title: "Trollskull Manor — Room Breakdown, Lif & Emmek Frewn",
          text: "- Ground Floor: Spacious taproom with a long oak bar, stone hearth, kitchen, and pantry. Cellar below holds empty casks and a trapdoor to the alley.\n- Second & Third Floors: Parlor, library, master bedroom, guest suites, and washrooms.\n- Fourth Floor & Attic Turret: Steep-eaved loft and circular turret room with views across the North Ward.\n- Lif the Poltergeist: The manor's murdered former barkeep haunts the taproom—shattering glasses, scrawling 'CLOSING TIME' on chalkboards, and slamming shutters. Rather than exorcising him, PCs who respect the tavern, clean the bar, or name a drink in his honor win Lif over; he becomes a loyal spectral bartender who locks doors and warns against intruders.\n- Rival Scheme (Emmek Frewn): Emmek Frewn, embittered owner of Frewn's Brews down the lane, wanted Trollskull Manor himself. He hires the Shard Shunners (a halfling wererat gang) to plant rats in the pantry and ruin the party's health inspection unless confronted or exposed.",
        },
        {
          id: "wdh-ch2-s4",
          kind: "dm-notes",
          title: "Neighbors of Trollskull Alley (Areas T1–T7)",
          text: "- T1 (The Bent Nail): Woodshop run by Tally Fellbranch, a gentle half-elf carpenter who crafts fine furniture and discounts repairs for friendly neighbors.\n- T2 (Steam and Steel): Forge owned by married genasi smiths Embric (fire genasi armorer) and Avi (water genasi weaponsmith); reliable source of silvered weapons.\n- T3 (Corellon's Crown): Three-story apothecary greenhouse run by Fala Lefaliir, an outgoing wood elf herbalist who sells healing potions (50 gp) and witnesses the Chapter 3 Fireball.\n- T4 (Tiger's Eye): Private detective agency run by impeccably dressed Vincent Trench—DM secret: he is Valantajar, a rakshasa who genuinely enjoys solving mortal mysteries and charges fair rates for discreet intel.\n- T5 (Book Wyrm's Treasure): Cozy bookshop run by Rishaal, a gold dragonborn mage who sells spell scrolls and lets wizards copy spells for a fee.\n- Street Urchins: Three resourceful kids—Nat (deaf human leader), Jenks (plump tiefling aspiring wizard), and Squiddly (tiefling archer)—who adopt the manor's porch and trade street rumors for warm meals.",
        },
        {
          id: "wdh-ch2-s5",
          kind: "handout",
          title: "Handout: Guild Charter & Renovation Estimate",
          text: "Waterdeep Guild Assessment — Trollskull Manor:\n1. Carpenters', Roofers', & Plaisterers' Guild: 450 gp (structural timber, roof slate, shutters)\n2. Cellarers' & Plumbers' Guild: 250 gp (drains, hearth flues, cellar seepage)\n3. Guild of Chandlers & Lamplighters: 150 gp (oil lamps, sconces, alley brazier)\n4. Vintners', Distillers', & Brewers' Guild (Broxley Fairkettle, rep.): 250 gp (taproom charter & initial ale casks)\n5. Fellowship of Innkeepers & Guild of Butchers: 150 gp (kitchen refit & operating signet)\nTotal: 1,250 gp. Operating without guild seals violates Waterdeep Guild Law.",
        },
        {
          id: "wdh-ch2-s6",
          kind: "dm-notes",
          title: "Civic & Good Faction Missions (Harpers, Force Grey, Enclave, Gauntlet, Alliance)",
          text: "- Harpers (Contact: Mirt the Moneylender / Renaer): Meet Mirt at the Lightsinger Theater. Level 2 mission: Track down Maxeene, a talking mare pulling a dray, to learn the identities of Zhentarim agents she overheard.\n- Force Grey / Gray Hands (Contact: Vajra Safahr, the Blackstaff): Level 2 mission: Climb Mount Waterdeep to consult the eccentric monk Hlam (Insight/Persuasion DC 14) who delivers a cryptic warning about the campaign's primary villain. Level 3 mission: Investigate Zelifarn, a curious young bronze dragon inspecting sunken wrecks in Deepwater Harbor (and accidentally spotting Jarlaxle's submarine!).\n- Emerald Enclave (Contact: Jeryth Phaulkon via whispering voice in Phaulkonmere): Level 2 mission: Destroy animated scarecrows terrorizing farms in Undercliff. Level 3 mission: Put down skeletons stirred up in the City of the Dead.\n- Order of the Gauntlet (Contact: Savra Belabranta at the Halls of Justice): Level 2 mission: Clear a gang of bugbears intimidating Dock Ward merchants.\n- Lords' Alliance (Contact: Jalester Silvermane): Level 2 mission: Guard a crew of dungsweepers in the Trades Ward during a turf intimidation attempt.",
        },
        {
          id: "wdh-ch2-s7",
          kind: "dm-notes",
          title: "Underworld Faction Missions (Doom Raiders & Bregan D'aerthe)",
          text: "- Zhentarim — Doom Raiders (Contacts: Davil Starsong, Yagra, Istrid Horn, Skeemo Weirdbottle, Tashlyn Yafeera): Crucial distinction: the Doom Raiders are pragmatic local Zhentarim at war with Manshoon's splinter faction! Level 2 mission: Hunt down a serial killer murdering elves and half-elves in the Dock Ward at night—the culprit is Soluun Xibrindas, a rogue drow gunslinger of Bregan D'aerthe (CR 4; tough for level 2, encourage ambushing him with Watch support or numbers). Level 3 mission: Deliver potions from Skeemo Weirdbottle (secretly a traitor working for Manshoon!).\n- Bregan D'aerthe (Contact: J.B. Nevercott, haberdasher—secretly Jarlaxle in disguise): Recruits drow PCs (or impressively clever outsiders) for covert deliveries and intelligence gathering against the Xanathar Guild.",
        },
        {
          id: "wdh-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Trollskull Alley & Manor Ground Floor",
          text: [
            "        N        TROLLSKULL ALLEY (North Ward)         # = Door",
            "        ^                                              = = Stairs",
            "  +-------------+   +-----------+   +-------------+",
            "  | T5 Book Wyrm|   | T3 Corellon|  | T1 Bent Nail|",
            "  |  (Rishaal)  |   |   Crown   |   |   (Tally)   |",
            "  +------#------+   +-----#-----+   +------#------+",
            "         |                |                |",
            "=========+================+================+=========== (To Saerdoun St)",
            "   (Cobblestone Alley — Ch.3 Fireball Crater Here)",
            "=========+================+================+===========",
            "         |                |                |",
            "  +------#------+   +-----#-----+   +------#------+",
            "  | T4 Tiger's  |   | T2 Steam  |   | TROLLSKULL  |",
            "  | Eye (Trench)|   | & Steel   |   |   MANOR     |",
            "  +-------------+   +-----------+   | +---------+ |",
            "                                    | | Taproom | |",
            "  T1: Carpenter   T4: Rakshasa PI   | |  [Bar]  = | (Up to Fl.2-4)",
            "  T2: Smiths      T5: Spellbooks    | +----#----+ |",
            "  T3: Apothecary  T6: Frewn's Brews | | Kitchen | |",
            "                                    +-------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Fireball (Levels 3-4)
    // =========================================================================
    {
      title: "Fireball",
      order: 3,
      levelRange: "3-4",
      location: "Trollskull Alley",
      description:
        "A devastating fireball blast tears through Trollskull Alley right outside the party's tavern, killing eleven people—including Dalakhar, a gnome spy carrying the Stone of Golorr toward the heroes. Following witness accounts and borrowing a magical nimblewright detector from the Temple of Gond leads the party to Gralhund Villa, where a bloody three-way battle between House Gralhund and Urstul Floxin's Zhentarim is already underway.",
      sections: [
        {
          id: "wdh-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Thunder in Trollskull Alley",
          text: "A deafening concussion slams against the front of Trollskull Manor, blowing in the taproom shutters in a shower of splintered wood and glass. Outside, black smoke billows over a scorched crater in the cobblestones. Neighbors scream through the haze as charred bodies lie motionless in the street—and near the center of the blast rests a blackened gnome clutching a melted leather satchel.",
        },
        {
          id: "wdh-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Blast Clues & Watch Investigation",
          text: "- What Really Happened: Dalakhar (a rock gnome spy loyal to Dagult Neverember) stole the Stone of Golorr from Xanathar and was racing to hand it to the PCs for safekeeping. Urstul Floxin's Zhentarim ambushed him in the alley, while a nimblewright construct sent by Lady Yalah Gralhund hurled beads from a necklace of fireballs from a rooftop, killing Dalakhar and ten bystanders, then snatched the Stone from Dalakhar's body and fled.\n- Investigating the Crater: Investigation DC 12 identifies Dalakhar's pouch (containing 55 gp and a tiny burned scrap of parchment). Medicine DC 12 notes two corpses wear Zhentarim tattoos. Perception DC 15 uncovers two unspent beads from a necklace of fireballs (or charred brass filigree from a nimblewright).\n- City Watch Investigators: Inspector Barnibus Blastwind (sharp-eyed mage) and Sergeant Saeth Cromley arrive within minutes. They question the party firmly but appreciate genuine leads—warn players that interfering with Watch evidence violates the Code Legal.\n- Milestone: Advance to level 4 upon completing the Gralhund Villa infiltration and learning where the nimblewright took the Stone.",
        },
        {
          id: "wdh-ch3-s3",
          kind: "handout",
          title: "Handout: Trollskull Alley Eyewitness Accounts",
          text: "- Fala Lefaliir (Corellon's Crown): 'I was watering the upper greenhouse when I saw a tall, cloaked figure move with stiff, puppet-like grace along the opposite roof. It flicked glowing beads down at a running gnome, then dropped into the smoke and rifled his pockets before vaulting the garden wall.'\n- Jezrynne Hornraven (local noblewoman): 'A scarred man in a burnt leather coat limped out of the alley clutching his ribs and cursing someone named Gralhund before disappearing into the crowd.'\n- Renaer Neverember (when consulted): Recognizes Dalakhar's description as his father's former agent—and realizes Dalakhar was carrying the Stone of Golorr!",
        },
        {
          id: "wdh-ch3-s4",
          kind: "dm-notes",
          title: "House of Inspired Hands & The Nimblewright Detector",
          text: "- Following the Construct Lead: Asking Rishaal, Vincent Trench, or Watchful Order mages about a 'wooden-and-brass puppet-man' points directly to the House of Inspired Hands (Sea Ward temple of Gond).\n- Meeting Valetta: The dragonborn High Artificer proudly introduces her temple's nimblewright, Nim, and insists Nim never leaves. Investigation/Perception DC 14 in the attic workshop reveals Nim secretly built a second nimblewright that escaped weeks ago and was bought by a noble house (or Jarlaxle's Faire—which sold one to House Gralhund).\n- The Nimblewright Detector: Valetta lends the party a brass-and-crystal umbrella-like device that spins and pings whenever a nimblewright is within 500 feet. Sweeping the North Ward leads straight to the high stone walls of Gralhund Villa (near the corner of Delzorin Street and Shield Street).",
        },
        {
          id: "wdh-ch3-s5",
          kind: "dm-notes",
          title: "Gralhund Villa — Grounds & Ground Floor (Areas G1–G11)",
          text: "When the party arrives, Urstul Floxin and his Zhentarim thugs have ALREADY breached the villa to take the Stone by force—creating a chaotic three-way battlefield.\n- Perimeter & Area G1 (Courtyard): 12-ft. stone wall topped with iron spikes (Athletics DC 15 to climb; front gate locked, Thieves' Tools DC 15). Four dead Zhentarim thugs and a dead mastiff sprawl across the gravel; four shadows lurk near the garden statues (G3–G4) if the party lingers at night.\n- Areas G5–G6 (Great Hall & Main Stair): Smoke and blood stain the marble floor; Gralhund guards (veterans) lie dead beside Zhentarim corpses. Shouts and clashing steel echo from upstairs.\n- Areas G7–G11 (Kitchen, Pantry, Parlor, Library & Stables): Terrified servants hide in the kitchen (G7) and can tell the party that 'the black-snake men' cornered Lady Yalah upstairs while Lord Orond locked himself in his room. G10 (Trophy Room) hides a secret stair (Perception DC 15) bypassing the main landing.",
        },
        {
          id: "wdh-ch3-s6",
          kind: "dm-notes",
          title: "Gralhund Villa — Upper Floor & Climax (Areas G12–G22)",
          text: "- Areas G12–G15 (Upper Landing, Guest Suites & Balcony): Urstul Floxin (CR 8 assassin, already wounded to half HP from the fireball and guards) and 4 Zhentarim thugs are hacking through the barricaded oak doors to the Master Suite (G22), while Hrabbaz (Lady Yalah's fiercely loyal half-orc bodyguard, veteran/gladiator) holds the landing.\n- Areas G20–G21 (Lord Orond's Room): Lord Orond Gralhund cowers inside, oblivious to the full scope of his wife's scheming; he begs the PCs to stop the intruders and summon the Watch.\n- Area G22 (Master Suite): Lady Yalah Gralhund stands behind a writing desk beside her nimblewright. As soon as the doors crack or the PCs burst in, Yalah slips the Stone of Golorr and a coded delivery map into the nimblewright's pouch and commands it to leap out the second-story balcony window and sprint toward the seasonal villain's drop point!",
        },
        {
          id: "wdh-ch3-s7",
          kind: "dm-notes",
          title: "Tactics, Watch Arrival & Launching Chapter 4",
          text: "- Urstul Floxin Tactics: Wounded and desperate, Urstul targets anyone holding the Stone or blocking the stairs; if reduced below 25 HP, he dives out a window to escape and report to Manshoon.\n- Lady Yalah's Political Bluff: Yalah is calm, aristocratic, and ruthless. When the City Watch arrives minutes later, she claims her estate was invaded by Zhentarim—and will happily accuse the PCs of breaking and entering unless they saved Orond, cooperated with her, or slipped out the back before Barnibus Blastwind enters.\n- Securing the Lead: The party discovers the nimblewright's destination either by (1) grabbing Yalah's map/notes on the G22 desk, (2) following the nimblewright detector's fading pings out the back gate, (3) interrogating a captured Zhentarim, or (4) receiving a tip from Barnibus Blastwind if they turned Yalah in. Advance to level 4.",
        },
        {
          id: "wdh-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Gralhund Villa (Areas G1–G22)",
          text: [
            "        N          GRALHUND VILLA (North Ward)         # = Door",
            "        ^                                              = = Stairs",
            "  [GROUND FLOOR]                   [SECOND FLOOR]      S = Secret",
            "  +------+------+------+           +------+------+------+",
            "  | G7   # G8   | G10  |           | G20  | G22 Master  |",
            "  |Kitch |Pantry|Trophy|S===+      |Orond # Yalah+Nimb! |",
            "  +--#---+------+--#---+    |      +--#---+---#---------+",
            "  | G9   # G5 Great=   |    |      | G15  # G12 Landing |",
            "  |Parlor|  Hall   =   |    +======#Guest | (Urstul/    |",
            "  +------+----#----+---+           +------+  Hrabbaz)   |",
            "  | G11  | G1 Courtyard|           | G16 Balcony (Jump!)|",
            "  |Stable| (Dead Thugs)|           +--------------------+",
            "  +------+------#------+",
            "          [Main Gate]    G1: Courtyard      G12: Zhent Siege",
            "                         G5: Bloodbath Hall G20: Lord Orond",
            "                         G10: Secret Stair  G22: Stone Handoff",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Dragon Season (Levels 4-5)
    // =========================================================================
    {
      title: "Dragon Season",
      order: 4,
      levelRange: "4-5",
      location: "Waterdeep",
      description:
        "The hunt for the Stone of Golorr explodes into a frantic city-wide chase across ten iconic Waterdavian set pieces—from fog-shrouded Mistshore docks and crumbling mausoleums to rooftop pursuits and converted windmills. Once the party claims the sentient Stone and gathers three eccentric Vault Keys, they descend beneath the City of the Dead into the Vault of Dragons, where an adult gold dragon named Aurinax guards 500,000 gold pieces—and the campaign's villain springs a final ambush.",
      sections: [
        {
          id: "wdh-ch4-s1",
          kind: "read-aloud",
          title: "Scene: The Chase Across the City of Splendors",
          text: "Rain lashes the slate rooftops of Waterdeep as shouting voices echo through the narrow alleys below. Ahead, a cloaked courier vaults a chimney stack clutching a fist-sized, glossy gray stone that pulses with three faintly glowing indentations. Bells toll across the wards, hooves clatter on wet cobbles, and every shadow seems to hide rival eyes fixed on the same prize.",
        },
        {
          id: "wdh-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Seasonal Encounter Chains & Chase Rules",
          text: "Chapter 4 links 6–8 of ten modular locations into a relentless urban heist chain determined by your chosen villain/season:\n- Spring (Xanathar): Alley -> Cellar Complex -> Rooftop Chase -> Theater -> Mistshore -> Street Chase -> Converted Windmill.\n- Summer (Cassalanters): Mausoleum -> Converted Windmill -> Rooftop Chase -> Street Chase -> Alley -> Old Tower -> Courthouse.\n- Autumn (Jarlaxle): Theater -> Alley -> Rooftop Chase -> Street Chase -> Converted Windmill -> Cellar Complex -> Mistshore.\n- Winter (Manshoon): Alley -> Street Chase -> Old Tower -> Rooftop Chase -> Converted Windmill -> Cellar Complex -> Courthouse.\n\nDM Tip: Keep momentum high using DMG urban chase complications (overturned fruit carts, City Watch roadblocks, sudden fog). If the villain's agents escape with the Stone at the end of the chain, run a heist into that villain's lair (Chapters 5–8) to steal it back! Milestone: Advance to level 5 once the party secures the Stone and uncovers the Vault's location.",
        },
        {
          id: "wdh-ch4-s3",
          kind: "dm-notes",
          title: "Signature Chase Set Pieces — Mistshore, Rooftops, Theater & Cellars",
          text: "- The Alley & Street Chase: The nimblewright hands off the Stone to a villain courier (or hides it in a dead drop) while thugs/spined devils/drow gunslingers block the lane.\n- Mistshore (Dock Ward): Fog-choked shantytown built atop rotting ship hulks; cultists or Xanathar enforcers guard a half-sunken galley while a fog cloud/water hazard turns the rotten planks treacherous (Acrobatics DC 12).\n- Rooftop Chase: 10-ft. gaps between steep slate roofs (Athletics DC 12 to leap; Acrobatics DC 12 to keep footing on slick tiles) while gazers, imps, or drow snipers harry the runners.\n- Seven Masks Theater: Multi-tiered playhouse with catwalks, trapdoors, and dressing rooms; ideal for disguises or a dramatic chandelier drop during a villain handoff.\n- Mausoleum & Converted Windmill: Undead crypt traps (skeletons, wights, will-o'-wisp) in the City of the Dead; a four-story tenement windmill in the Southern Ward where panicked squatters complicate stealth.\n- Old Tower & Cellar Complex: Collapsed wizard spire with illusory stairs; Zhentarim/Xanathar cellar tunnels beneath the Trades Ward leading to a sewer escape.",
        },
        {
          id: "wdh-ch4-s4",
          kind: "dm-notes",
          title: "The Stone of Golorr & Hunting the Three Vault Keys",
          text: "- Sentient Artifact: The Stone of Golorr is actually an ancient aboleth transformed into a glossy gray stone (Int 16, Wis 15, Cha 16; telepathy 30 ft.). While attuned, a character can cast Legend Lore 3/day and gains immunity to being charmed or frightened—but Golorr is arrogant, hungry for secrets, and erases the bearer's memory of it if attunement ends.\n- Revealing the Vault: Asking Golorr reveals that Dagult Neverember's Vault of Dragons lies concealed beneath the Brandath Crypt in the City of the Dead (or another thematic ward) and requires THREE Vault Keys to unseal.\n- Picking Fun Vault Keys: Choose three keys from the module's table that spark creative mini-quests around Waterdeep—for example: (1) a bronze dragon scale (Zelifarn in the harbor), (2) a gift from a queen (or a severed drow hand / painted portrait of a dwarf), and (3) sunlight, a unicorn (or a stuffed unicorn from a toyshop!), or a bard's performance of 'Your Beardy Face.'",
        },
        {
          id: "wdh-ch4-s5",
          kind: "handout",
          title: "Handout: Golorr's Whispered Vision",
          text: "A cold, resonant voice unfurls behind your eyes: 'Beneath the quiet stones of the City of the Dead sleeps a dwarven hall Older than Waterdeep itself. Its adamantine doors open only when three offerings are presented together before the threshold. Beyond waits half a million golden dragons—and a scaled warden who believes his watch is righteous.'",
        },
        {
          id: "wdh-ch4-s6",
          kind: "dm-notes",
          title: "The Vault of Dragons — Entry, Chasm & Halls (Areas V1–V8)",
          text: "- Area V1 (Brandath Crypt & Sealed Doors): Presenting the three Vault Keys causes the stone floor to slide away, exposing a dwarven stair down to massive adamantine doors.\n- Area V2 (Hall of Pillars): Ancient temple of Dumathoin (History DC 13). Frescoes depict dwarves mining mithral; a concealed alcove holds weathered guardian statues.\n- Area V3 (Broken Stone Bridge): Spans a 60-ft. deep subterranean chasm. The center 15-ft. section has collapsed (Athletics DC 14 to leap, or anchor a rope across).\n- Areas V4–V6 (Dwarven Reliquary & Trapped Galleries): Animated armor, rugs of smothering, or a dormant stone/clay construct activate if the dwarven shrines are vandalized (Investigation DC 14 spots pressure plates).\n- Areas V7–V8 (Vault Antechamber): An elderly, friendly dwarf leaning on a gnarled wooden staff greets the party as 'Barok Clanghammer.' Insight DC 16 notices his eyes gleam like molten gold—he is actually Aurinax, an adult gold dragon polymorphed into dwarven form, carrying the Dragonstaff of Ahghairon!",
        },
        {
          id: "wdh-ch4-s7",
          kind: "dm-notes",
          title: "Climax — Aurinax & The Villain's Ambush (Areas V9–V12)",
          text: "- Negotiating with Aurinax (Areas V9–V12): Beyond the final arch glitters a mountain of 500,000 gold dragons. Aurinax genuinely believes Dagult Neverember left the hoard in his trust for Waterdeep's good. Combat Warning: An Adult Gold Dragon (CR 17) will effortlessly TPK a level 5 party! Reward roleplay: Persuasion DC 18 (or presenting proof of Neverember's embezzlement, bringing Renaer Neverember, or letting Aurinax keep the Dragonstaff of Ahghairon) convinces him to surrender the gold peacefully.\n- The Villain Strikes: Just as the party exits the Vault, the chosen villain's strike team arrives—Manshoon's simulacrum & Zhentarim veterans, Xanathar's hit squad (Noska Ur'gray & bugbears), Cassalanter cult fanatics & bearded devils, or Jarlaxle Baenre & drow gunslingers.\n- Resolution & Rewards: Returning the 500,000 gp to Open Lord Laeral Silverhand earns the party a 10% finder's fee (50,000 gp—or 5,000–10,000 gp if split with allies), civic acclaim, and a booming Trollskull Manor. Alternatively, a daring party can cut a deal with Jarlaxle or attempt to smuggle out a fortune themselves!",
        },
        {
          id: "wdh-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — The Vault of Dragons (Areas V1–V12)",
          text: [
            "        N           THE VAULT OF DRAGONS (V1-V12)      # = Adamantine Door",
            "        ^                                              = = Stairs",
            "                 +--------------------+                ~ = 60ft Chasm",
            "                 | V10-V12 Hoard Hall |                * = Aurinax",
            "                 |  500,000 Dragons   |",
            "                 |        [*]         |",
            "                 +---------#----------+",
            "                           |",
            "       +---------+  +------+------+  +---------+",
            "       | V6 West |  | V7-V8 Dwarf |  | V5 East |",
            "       | Shrine  #==# Antechamber #==# Gallery |",
            "       +---------+  +------+------+  +---------+",
            "                           |",
            "                 ~~~~~~+---+---+~~~~~~ (V3 Broken Bridge)",
            "                       |  Gap  |",
            "                 ~~~~~~+---+---+~~~~~~",
            "                           |",
            "                 +---------+----------+",
            "                 | V2 Hall of Pillars |  V1: 3-Key Door (Crypt)",
            "                 +---------#----------+  V3: 15ft Collapsed Bridge",
            "                           =             V7: 'Barok' (Aurinax)",
            "                 [V1 Secret Crypt Entry] V10: Gold Dragon Hoard",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Spring: The Zhentarim Villain (Levels 4-5)
    // =========================================================================
    {
      title: "Spring: The Zhentarim Villain",
      order: 5,
      levelRange: "4-5",
      location: "Waterdeep",
      description:
        "Manshoon—a ruthless, one-armed clone of the Zhentarim's founder—operates from an alabaster extradimensional citadel anchored inside the dilapidated Kolat Towers in the Southern Ward. To steal back the Stone of Golorr or expose Manshoon's blackmail network to the Open Lord, the party must breach the towers' crackling force field, survive arcane guardians, and slip through a hidden teleportation circle into the archmage's sanctum.",
      sections: [
        {
          id: "wdh-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Beneath the Crackle of Kolat Towers",
          text: "Twin soot-stained wizard towers lean precariously over a weed-choked yard in the Southern Ward, connected high above by a sagging stone bridge. A faint ozone tang prickles your skin as invisible magic hums across the perimeter wall. Perched on a broken gargoyle, a black-winged snake flicks its forked tongue before darting through an upper arrow slit.",
        },
        {
          id: "wdh-ch5-s2",
          kind: "dm-notes",
          title: "Villain Profile — Manshoon & Seasonal Mapping Note",
          text: "Seasonal Note: In the published sourcebook, Manshoon is Chapter 8 (Winter Wizardry) while Spring is Xanathar; this guide details Manshoon's full Zhentarim stronghold to match this chapter's title.\n\n- Manshoon's Goal: This surviving clone lost his left arm battling Halaster Blackcloak and now wears a gleaming metallic prosthetic. He wants the 500,000 gp to bribe Masked Lords, crush the rival Doom Raider Zhentarim, and seize Waterdeep's throne.\n- Key Lieutenants: Manshoon's Simulacrum (handles outside meetings), Urstul Floxin (assassin), Vevette Blackwater (swashbuckler), Agorn Fuoco (bard), Sidra Romeiter (veteran), Havia Quickknife (martial arts adept), and Kaevja Cynavern (apprentice wizard).\n- Heist Hook: Players rarely need to kill Manshoon—stealing his blackmail ledger (Area E12), recovering the Stone of Golorr (Area E16), or handing proof of his identity to Laeral Silverhand or Vajra Safahr brings Force Grey crashing down on him.",
        },
        {
          id: "wdh-ch5-s3",
          kind: "dm-notes",
          title: "Kolat Towers — Force Field & Main Tower (Areas K1–K14)",
          text: "- The Force Field: An invisible Wall of Force surrounds the courtyard and towers. Entry requires (1) a Zhentarim pass-amulet taken from a lieutenant, (2) Misty Step/Dimension Door, or (3) disabling the power crystal in the Outer Tower (Area K19). Flying snakes carry dispatches through tiny roof gaps.\n- Areas K1–K4 (Ground Floor): Dusty parlor, kitchen, and guard quarters manned by Zhentarim thugs and Havia Quickknife. A secret door in K1 (Investigation DC 14) hides a stair.\n- Areas K5–K8 (Library & Flameskull): A cackling flameskull—the animated remains of Duhlark Kolat—patrols the arcane study and blasts trespassers unless pacified with a Zhentarim passphrase.\n- Areas K9–K14 (Upper Main Tower & Bridge): Apprentice bunks, trapped storeroom (glyph of warding, Investigation DC 16), and the enclosed stone bridge crossing to the Outer Tower while gargoyles watch from the eaves.",
        },
        {
          id: "wdh-ch5-s4",
          kind: "dm-notes",
          title: "Kolat Towers — Outer Tower & Sanctum Portal (Areas K15–K23)",
          text: "- Areas K15–K18 (Outer Tower Defenses): Guarded by Zhentarim veterans and Lady Gondafrey—a noblewoman polymorphed into a gargoyle who despises the Zhentarim. Persuasion DC 13 convinces her to reveal the trap locations and the teleportation circle upstairs.\n- Area K19 (Force Field Generator): A crackling crystal lattice powers the exterior barrier; shattering it (AC 15, 25 HP) drops the force field and alerts the upper tower.\n- Areas K20–K23 (Teleportation Circle Chamber): At the pinnacle of the Outer Tower, a permanent silver-inlaid teleportation circle pulses on the floor. Stepping onto it while wearing a Black Network signet ring (or succeeding on Arcana DC 18 to attune to its frequency) whisks the party into Manshoon's Extradimensional Sanctum (Area E1).",
        },
        {
          id: "wdh-ch5-s5",
          kind: "handout",
          title: "Handout: Manshoon's Blackmail Ledger (Area E12)",
          text: "Bound in black calfskin and stamped with a winged serpent: columns of ciphered accounts naming three Waterdavian nobles indebted to the Black Network, a list of City Watch captains on the Zhentarim payroll, and a private memorandum detailing plans to assassinate Open Lord Laeral Silverhand once the Neverember hoard is secured.",
        },
        {
          id: "wdh-ch5-s6",
          kind: "dm-notes",
          title: "Manshoon's Extradimensional Sanctum (Areas E1–E17)",
          text: "A stark, silent fortress of white marble suspended inside a starless void.\n- Areas E1–E4 (Arrival Hall, Watch Post & Dining Room): Guarded by two Zhentarim veterans and a mage (or apprentice Kaevja Cynavern) monitoring the arrival circle. Disguising in Zhentarim cloaks (Deception DC 14) buys precious minutes.\n- Areas E5–E8 (Barracks, Armory & Interrogation Cell): Holds spare signet rings, blackmail prisoners, and Zhentarim reserves.\n- Areas E9–E12 (Simulacrum's Study & Library): Contains Manshoon's backup spellbook (trapped with a glyph of warding, Arcana/Investigation DC 16) and the Blackmail Ledger.\n- Areas E13–E17 (Audience Hall & Inner Vault): Manshoon's throne chamber, private quarters, and warded vault holding the Stone of Golorr (if captured), a robe of the archmagi/magic items, and a secondary escape portal leading out to Yellowspire in the Castle Ward.",
        },
        {
          id: "wdh-ch5-s7",
          kind: "dm-notes",
          title: "Boss Tactics — Manshoon & His Simulacrum",
          text: "- Statblock Reality Check: Manshoon (CR 13 archmage wielding a Staff of Power) can wipe a level 5 party in two rounds with Power Word Kill, Finger of Death, or Wall of Force. Telegraph his terrifying power!\n- Winnable Approaches:\n  1. Catch Manshoon away (leaving only his half-HP Simulacrum, which cannot regain spell slots and melts to snow when reduced to 0 HP).\n  2. Infiltrate disguised as Zhentarim recruits, snatch the Stone and Blackmail Ledger, and flee through the E17 Yellowspire exit.\n  3. Ally with the Doom Raiders (Davil Starsong) or Vajra Safahr so high-level NPCs occupy Manshoon while the PCs fight Urstul Floxin and his lieutenants.",
        },
        {
          id: "wdh-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Kolat Towers & Extradimensional Sanctum",
          text: [
            "        N       KOLAT TOWERS & SANCTUM (K1-K23, E1-E17)   # = Door",
            "        ^                                                 = = Stairs",
            "  [KOLAT TOWERS (Force Field)]     [EXTRADIMENSIONAL]     * = Portal",
            "  +-----------+   +-----------+    +--------+--------+    ! = Boss",
            "  | Main Twr  |   | Outer Twr |    | E16-17 | E13-15 |",
            "  | K9-14     #===# K20-23 *  |--->| Vault  # Throne |",
            "  | (Bridge)  |   | (Circle)  |    | (Stone)|Manshoon!",
            "  +-----=-----+   +-----=-----+    +---#----+---#----+",
            "  | K5-8 Lib  |   | K15-19    |        |        |",
            "  | Flameskull|   | Generator |    +---#----+---#----+",
            "  +-----=-----+   | Gondafrey |    | E9-12  # E5-8   |",
            "  | K1-4 Entry|   +-----------+    | Ledger |Barracks|",
            "  | (Thugs)   |                    +--------+---#----+",
            "  +-----#-----+                                 |",
            "   (Force Field)                   +------------#----+",
            "                                   | E1-E4 Arrival * |",
            "  K19: Power Crystal  E1: Portal   |  & Watch Post   |",
            "  K22: Sanctum Circle E12: Ledger  +-----------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — Summer: The Xanathar Villain (Levels 4-5)
    // =========================================================================
    {
      title: "Summer: The Xanathar Villain",
      order: 6,
      levelRange: "4-5",
      location: "Waterdeep",
      description:
        "Deep beneath Skullport and Undermountain lies the labyrinthine stronghold of Xanathar—a paranoid beholder crime lord whose criminal empire runs on gladiatorial bloodsport, mind-flayer extraction, and keeping one beloved goldfish alive. To steal the Stone of Golorr or shatter the guild from within, the heroes can pose as pit fighters, conspire with a traitorous drow advisor carrying smokepowder, or hold Sylgar the goldfish for ransom.",
      sections: [
        {
          id: "wdh-ch6-s1",
          kind: "read-aloud",
          title: "Scene: Beneath the Watching Eyes",
          text: "Carved stone eyes stare from every damp arch as the secret stair drops out of Waterdeep's sewers into a sprawling subterranean complex. Pale violet fungus lights the vaulted corridors, carrying the metallic tang of sweat, brine, and lamp oil. Ahead, iron portcullises rattle to the roar of bugbears and duergar cheering around a sunken blood-stained arena.",
        },
        {
          id: "wdh-ch6-s2",
          kind: "dm-notes",
          title: "Villain Profile — Xanathar & Seasonal Mapping Note",
          text: "Seasonal Note: In the published sourcebook, Xanathar is Chapter 5 (Spring Madness) while Summer is the Cassalanters; this guide details Xanathar's full subterranean lair to match this chapter's title.\n\n- Xanathar's Obsession: The beholder is wildly paranoid, convinced every lieutenant is plotting against it—yet blindly devoted to its pet goldfish, Sylgar. Whenever Sylgar dies, terrified servants secretly swap in an identical fish before Xanathar notices.\n- Key Lieutenants: Ahmaergo (shield-dwarf majordomo obsessed with minotaurs), Nihiloor (mind flayer implanting intellect devourers in Waterdavian spies), Nar'l Xibrindas (drow wizard secretly working for Jarlaxle's Bregan D'aerthe), Ott Steeltoes (dwarf caretaker of Sylgar), and Noska Ur'gray (dwarf enforcer with a heavy crossbow grafted to his stump).",
        },
        {
          id: "wdh-ch6-s3",
          kind: "dm-notes",
          title: "Outer Lair — Secret Stair, Pit Arena & Barracks (Areas X1–X12)",
          text: "- Area X1 (Secret Sewer Stair): Connects to Waterdeep's Castle Ward sewers via a hidden door (Perception DC 15). A floating magical eye sensor sweeps the hall (Stealth DC 14 or invisibility avoids it).\n- Areas X2–X4 (Crypt & Guard Posts): Patrolled by duergar, bugbears, and gazers. Wearing guild eye-pins lets smooth-talking PCs bluff as new recruits (Deception DC 14).\n- Areas X5–X6 (The Pit Arena): A 60-ft. subterranean fighting ring with iron cages and a raised viewing gallery where Xanathar frequently floats to watch tournaments! Entering during a tournament is the easiest way to slip into the inner sanctum unopposed.\n- Areas X7–X12 (Kitchen, Slave Pens & Guild Quarters): Captive Waterdavians wait in X9–X10 (freeing them creates an instant riot distraction); goblins and thugs bunk in X11–X12.",
        },
        {
          id: "wdh-ch6-s4",
          kind: "dm-notes",
          title: "Middle Lair — Mind Flayer Lab, Ahmaergo & Nar'l's Sabotage (Areas X13–X17, X20–X28)",
          text: "- Areas X13–X15 (Nihiloor's Extraction Room & Ahmaergo's Suite): Nihiloor keeps two intellect devourers and mind-wiped captives here. Ahmaergo's quarters hold bronze minotaur trophies and a hidden lever opening a shortcut to the audience hall.\n- Areas X16–X17 (Nar'l Xibrindas's Office): Guarded by Nar'l's pet grell. Nar'l secretly hates Xanathar and has stashed smokepowder kegs in Area X25; if the PCs strike a deal (Persuasion DC 13), Nar'l gives them lair passwords and helps detonate the kegs to collapse the complex!\n- Areas X20–X28 (Scrying Hall, Smokepowder Storage, Rec Room & Skullport Tunnel): X20 houses the scrying mirror linked to Old Xoblob's stuffed beholder; X28 is a noisy duergar recreation hall; a southern tunnel exits straight into Skullport.",
        },
        {
          id: "wdh-ch6-s5",
          kind: "handout",
          title: "Handout: Ott Steeltoes's Goldfish Care Ledger",
          text: "Urgent Standing Orders (DO NOT LOSE):\n1. Feed Sylgar two pinches of brine flakes at dawn and dusk.\n2. Scrub bowl glass only while Master watches the Arena fights.\n3. EMERGENCY PROTOCOL: Should Sylgar float belly-up, immediately fetch a bright orange replacement from the Dock Ward fishmonger via the X1 stair. NEVER let Master suspect!",
        },
        {
          id: "wdh-ch6-s6",
          kind: "dm-notes",
          title: "Inner Sanctum — Audience Hall & Sylgar's Bowl (Areas X18–X19)",
          text: "- Area X18 (Audience Chamber): A grand domed hall carved with hundreds of staring eyes. Hidden floor tiles trigger sleep-gas or pit traps (Investigation DC 15).\n- Area X19 (Xanathar's Private Sanctum): Suspended stone balconies ring a 30-ft.-high vault centered on Sylgar's massive, crystal-clear glass fishbowl (magically aerated). Xanathar's treasure alcove holds the Stone of Golorr (if captured), a ring of invisibility, and spell scrolls.\n- The Goldfish Gambit: Stealing Sylgar in a water-filled flask or threatening the bowl paralyzes Xanathar with sheer panic—forcing the beholder to negotiate, drop its Antimagic Cone, or chase the thief blindly while teammates loot the vault.",
        },
        {
          id: "wdh-ch6-s7",
          kind: "dm-notes",
          title: "Boss Tactics — Surviving a CR 13 Beholder",
          text: "- Lethality Warning: Xanathar's Antimagic Cone (150-ft. cone) shuts down magic items and spells, while its Disintegration Ray (10d8 force) and Death Ray (10d10 necrotic) can instantly kill level 5 characters.\n- Smart Heist Play: Reward players for avoiding a straight fight—(1) strike while Xanathar is distracted watching the Arena (X6), (2) use Nar'l's smokepowder kegs (X25) to blow open the walls and trigger a panicked guild evacuation, or (3) hold Sylgar hostage to bargain for safe passage out the Skullport exit.",
        },
        {
          id: "wdh-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Xanathar's Lair (Areas X1–X28)",
          text: [
            "        N          XANATHAR'S LAIR (X1-X28)            # = Door",
            "        ^                                              S = Secret",
            "  [X1 Sewer Stair]                                     = = Stairs",
            "         |                                             ! = Boss/Fish",
            "  +------+------+   +-------------+   +-------------+",
            "  | X2-4 Guards #===# X5-X6 Arena #===# X7-12 Pens  |",
            "  | (Eye Sensor)|   | (Gladiator  |   | & Barracks  |",
            "  +-------------+   |     Pit)    |   +------+------+",
            "                    +------+------+          |",
            "                           |          +------+------+",
            "  +-------------+   +------+------+   | X13-15      |",
            "  | X19 Sanctum |   | X18 Audience|   | Nihiloor &  |",
            "  |  Xanathar!  #===#   Chamber   #===# Ahmaergo    |",
            "  |  [Sylgar!]  |   +------+------+   +------+------+",
            "  +-------------+          |                 |",
            "                    +------+------+   +------+------+",
            "  X1: Sewer Entry   | X20-25      |   | X16-17 Nar'l|",
            "  X6: Pit Arena     | Smokepowder #===# & X28 Rec   |",
            "  X19: Sylgar/Hoard +------+------+   +-------------+",
            "                           | (Tunnel to Skullport)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — Autumn: The Cassalanters Villain (Levels 4-5)
    // =========================================================================
    {
      title: "Autumn: The Cassalanters Villain",
      order: 7,
      levelRange: "4-5",
      location: "Waterdeep",
      description:
        "Behind the sunlit marble facade of Cassalanter Villa in the Sea Ward hides a tragic infernal conspiracy. Lord Victoro and Lady Ammalia Cassalanter traded their children's souls to Asmodeus for power; with their eldest son already transformed into a chain devil in the attic, they plan to steal 500,000 gold dragons and poison ninety-nine poor citizens at a Founders' Day banquet to buy back their nine-year-old twins.",
      sections: [
        {
          id: "wdh-ch7-s1",
          kind: "read-aloud",
          title: "Scene: Candlelight at Cassalanter Villa",
          text: "Wrought-iron gates emblazoned with golden griffons open onto the manicured lawns of Cassalanter Villa. Violin music drifts from the tall ballroom windows, and silver-liveried footmen glide between rose-lined paths. Yet up beneath the gabled eaves, iron chains scrape softly against floorboards—and from the stone mausoleum behind the butterfly garden rises a faint, unmistakable scent of brimstone.",
        },
        {
          id: "wdh-ch7-s2",
          kind: "dm-notes",
          title: "Villain Profile — Victoro & Ammalia & Seasonal Mapping Note",
          text: "Seasonal Note: In the published sourcebook, the Cassalanters are Chapter 6 (Hell of a Summer) while Autumn is Jarlaxle; this guide details Cassalanter Villa and the Temple of Asmodeus to match this chapter's title.\n\n- The Infernal Bargain: Years ago, Victoro and Ammalia pledged their children's souls to Asmodeus. On his ninth birthday, eldest son Osvaldo was twisted into a chain devil. Now their nine-year-old twins, Terenzio and Elzerina, face the same fate unless the parents deliver 999,999 gp (they already have half) AND sacrifice ninety-nine mortal souls before midnight on Founders' Day.\n- Public Mask: The Cassalanters are beloved bankers and philanthropists—making them extraordinarily dangerous to accuse without ironclad proof. Their head butler, Willifort Crowelle, is a tiefling doppelganger who coordinates house security.",
        },
        {
          id: "wdh-ch7-s3",
          kind: "dm-notes",
          title: "Cassalanter Villa — Ground & Second Floors (Areas C1–C18)",
          text: "- Areas C1–C5 (Entrance Hall, Ballroom, Dining Room & Conservatory): Patrolled by polite house guards (veterans) and invisible imps perched on chandeliers (Perception DC 16 hears soft fluttering). Social infiltration during a gala works well (Deception/Persuasion DC 14).\n- Areas C6–C9 (Kitchen, Pantry & Servants' Wing): Unwitting servants prepare banquet dishes; in the locked spice pantry (Thieves' Tools DC 14), Ammalia's trusted cult cook stores vials of midnight tears poison intended for the Founders' Day feast.\n- Areas C10–C14 (Second-Floor Hall, Guest Rooms & Twins' Nursery): Innocent twins Terenzio and Elzerina play with wooden toys, watched by a kindly nanny—meeting them sharpens the campaign's moral dilemma.\n- Areas C15–C16 (Victoro's Office & Ammalia's Study): Victoro's locked desk (Thieves' Tools DC 15) holds banking ledgers and a copy of the Asmodeus contract. Ammalia's study contains butterfly specimens, cult correspondence, and a secret hatch to the attic.",
        },
        {
          id: "wdh-ch7-s4",
          kind: "dm-notes",
          title: "Attic, Osvaldo's Prison & Grounds (Areas C19–C25)",
          text: "- Areas C19–C21 (The Attic & Osvaldo's Cell): Heavy iron chains and infernal runes seal Area C21. Inside writhes Osvaldo Cassalanter—now a CR 8 chain devil bound to the room. He weeps in a child's voice before lashing out with barbed chains. Fighting him is optional and perilous; seeing him confirms the family's monstrous pact.\n- Areas C22–C25 (Carriage House, Butterfly Garden & Family Mausoleum): Ammalia's serene glass Butterfly Garden (C25) borders the private Family Mausoleum. Inside the crypt, a concealed bronze latch inside a sarcophagus (Investigation DC 15) slides back the marble slab, revealing a spiral stair down to the Temple of Asmodeus.",
        },
        {
          id: "wdh-ch7-s5",
          kind: "handout",
          title: "Handout: Clause from the Cassalanter Contract (Area C15)",
          text: "Inscribed in dried crimson ink on vellum that stays warm to the touch: 'The souls of Terenzio and Elzerina Cassalanter shall pass to the Lord of the Ninth upon their ninth naming day, UNLESS the petitioners render unto the Altar of Ruby Flame one million gold coins save one, accompanied by one hundred lesser souls save one, freely gathered beneath their roof before the final stroke of Founders' Day.'",
        },
        {
          id: "wdh-ch7-s6",
          kind: "dm-notes",
          title: "Subterranean Temple of Asmodeus (Areas A1–A12)",
          text: "- Areas A1–A3 (Crypt Entry, Robing Room & Guard Post): Red-and-gold cult robes and horned masks hang in A2—donning them lets the party move freely among cultists (Deception DC 13). Two bearded devils guard the inner bronze doors.\n- Areas A4–A6 (Main Temple Nave): A cavernous obsidian hall dominated by a towering ruby-eyed statue of Asmodeus. Nine alcoves hold braziers; during rites, 12+ cultists and cult fanatics chant here.\n- Areas A7–A9 (Sacrifice Chambers, Cells & Reliquary): Holds captured witnesses, ritual daggers, and the cult's vault containing the Stone of Golorr (if the Cassalanters seized it) plus 500,000 gp in stacked coffers.\n- Areas A10–A12 (High Priest's Sanctum & Sewer Escape): Victoro's private vestry containing a Rod of Rulership and a secret bolt-hole connecting to the Sea Ward sewers.",
        },
        {
          id: "wdh-ch7-s7",
          kind: "dm-notes",
          title: "Boss Tactics, Founders' Day Feast & Moral Climax",
          text: "- Boss Roster: Victoro Cassalanter (CR 10 cleric with Flame Strike, Dominate Person, and Rod of Rulership), Ammalia Cassalanter (CR 5 wizard with Fireball and Counterspell), Willifort Crowelle, bearded devils, and cult fanatics.\n- The Founders' Day Heist: On Founders' Day, 99 impoverished citizens feast in the villa's courtyard tents while noble cultists toast indoors. At midnight, poisoned wine is served. Stopping the banquet—by swapping the casks, casting Purify Food and Drink, sounding the alarm to the City Watch, or exposing the Temple—turns the climax into a tense race against the clock.\n- The Tragic Fallout: If the party ruins the Cassalanters' plan, Victoro and Ammalia are arrested or forced to flee—leaving the heroes to wrestle with whether they can find a way (with temple clerics or Vajra Safahr) to spare the innocent twins.",
        },
        {
          id: "wdh-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — Cassalanter Villa & Temple of Asmodeus",
          text: [
            "        N       CASSALANTER VILLA & TEMPLE (C1-C25, A1-A12) # = Door",
            "        ^                                                   = = Stairs",
            "  [VILLA & GROUNDS]                 [TEMPLE OF ASMODEUS]    S = Secret",
            "  +---------+---------+             +---------+---------+   ! = Boss/Devil",
            "  | C25     |Mausoleum|             | A7-9    | A10-12  |",
            "  |Butterfly| [S]==== |============>| Vault & # Victoro |",
            "  | Garden  |  Down   |             | (Stone) | Sanctum |",
            "  +---------+---------+             +----#----+----#----+",
            "  | C6-9    # C15-16  |                  |         |",
            "  | Kitchen | Studies |             +----#---------#----+",
            "  | (Poison)| (Up:C21 |             | A4-A6 Main Nave   |",
            "  +----#----+ Osvaldo!|             | [Asmodeus Statue] |",
            "  | C1-5    #  Attic) |             +---------#---------+",
            "  | Foyer & |         |                       |",
            "  |Ballroom +---------+             +---------#---------+",
            "  +----#----+                       | A1-A3 Robing Room |",
            "  [Sea Ward Gate]                   |  (Bearded Devils) |",
            "                                    +-------------------+",
            "  C15: Contract  C21: Chain Devil   A2: Cult Disguises  A9: Vault",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 8 — Winter: Jarlaxle's Villain (Levels 4-5)
    // =========================================================================
    {
      title: "Winter: Jarlaxle's Villain",
      order: 8,
      levelRange: "4-5",
      location: "Waterdeep",
      description:
        "Anchored in Deepwater Harbor, the flamboyant Sea Maidens Faire carnival fleet serves as the mobile headquarters of Jarlaxle Baenre and his drow mercenary syndicate, Bregan D'aerthe. Posing as ringmaster Zardoz Zord, Jarlaxle seeks both the 500,000 gold dragons and the Dragonstaff of Ahghairon as diplomatic leverage to win Luskan a seat in the Lords' Alliance—hiding his greatest secrets aboard the flagship Eyecatcher and the brass Lantanese submarine Scarlet Marpenoth docked beneath its keel.",
      sections: [
        {
          id: "wdh-ch8-s1",
          kind: "read-aloud",
          title: "Scene: Lanterns on Deepwater Harbor",
          text: "Three scarlet-sailed caravels bob gently in Deepwater Harbor, draped in silk pennants and glowing paper lanterns. From the two docked ships spill brass music, fire-jugglers, and mechanical parade floats—while two hundred yards offshore rides the grandest vessel of all, the Eyecatcher. On its quarterdeck stands a dashing figure in a crimson coat and wide plumed hat, raising a wineglass to the city skyline.",
        },
        {
          id: "wdh-ch8-s2",
          kind: "dm-notes",
          title: "Villain Profile — Jarlaxle Baenre & Seasonal Mapping Note",
          text: "Seasonal Note: In the published sourcebook, Jarlaxle is Chapter 7 (Maestro's Fall) while Winter is Manshoon; this guide details the Sea Maidens Faire fleet and Scarlet Marpenoth to match this chapter's title.\n\n- Jarlaxle's Agenda: Unlike the other villains, Jarlaxle is not cruel or murderous—he is a dazzling opportunist. He wants to return the 500,000 gp to Waterdeep himself (while keeping the Dragonstaff of Ahghairon as leverage) to compel Open Lord Laeral Silverhand to admit Luskan into the Lords' Alliance.\n- Disguised Crew: Nearly all sailors aboard the Faire ships are male drow wearing hats of disguise or illusion medallions to appear human (Investigation or Insight DC 15 catches uncanny grace, hushed Undercommon, or squinting in bright noon sun).\n- Key Lieutenants: Soluun Xibrindas (ruthless drow gunslinger), Fel'rekt Lafeen (honorable drow gunslinger who dislikes cruelty), and Krebbyg Masq'il'yr (pragmatic quartermaster).",
        },
        {
          id: "wdh-ch8-s3",
          kind: "dm-notes",
          title: "The Carnival Ships — Hellraiser & Heartbreaker (Dock Ward)",
          text: "- Docked Cover Vessels: The Hellraiser and Heartbreaker moor openly along the Dock Ward piers. Their holds house mechanical parade floats, caged exotic beasts, costumes, and nimblewrights.\n- Gathering Intel & Boarding Options: Players can (1) attend a carnival show and slip belowdecks, (2) accept an invitation to dinner aboard the Eyecatcher from 'Zardoz Zord' (Jarlaxle loves entertaining clever rivals!), (3) row out under fog or nightfall, or (4) swim beneath the hull—where a successful Perception DC 14 reveals the riveted brass silhouette of the Scarlet Marpenoth submarine clamped under the keel!",
        },
        {
          id: "wdh-ch8-s4",
          kind: "dm-notes",
          title: "Flagship Eyecatcher — Decks, Cabins & Training Room (Areas J1–J31)",
          text: "- Areas J1–J6 (Main Deck, Forecastle & Quarterdeck): Patrolled by four disguised drow gunslingers (armed with smokepowder pistols) and a nimblewright perched in the rigging. Fog or carnival fireworks provide Stealth advantage.\n- Areas J7–J18 (Crew Deck, Galley, Gun Deck & Cargo Hold): Hammocks for 20+ drow sailors, smokepowder kegs (volatile if ignited—6d6 fire in a 20-ft. radius!), and carnival crates.\n- Areas J19–J25 (Officers' Cabins, Armory & Brig): Holds spare pistols, silvered rapiers, and captured spies.\n- Area J30 (Jarlaxle's Captain's Cabin): Sumptuously furnished with Luskan tapestries, a crystal ball used to scry through every nimblewright Jarlaxle sold in Waterdeep, and a concealed brass hatch beneath the rug (Investigation DC 15) leading straight down into the Scarlet Marpenoth (Area U1).\n- Area J31 (Upper Training Room): Filled with weapon racks, hanging ropes, and sparring dummies where Jarlaxle practices acrobatics.",
        },
        {
          id: "wdh-ch8-s5",
          kind: "handout",
          title: "Handout: Sea Maidens Faire Handbill & Harbor Note",
          text: "Printed in scarlet ink: 'BEHOLD THE MARVELS OF ZARDOZ ZORD'S SEA MAIDENS FAIRE! Parades nightly through the Dock Ward! Mechanical wonders of Lantan!'\nScribbled on the reverse by a Dock Ward harbormaster: 'Strange—the flagship Eyecatcher sits two feet lower in the water than her manifest claims, and midnight skiffs haul heavy brass pipes out to her keel.'",
        },
        {
          id: "wdh-ch8-s6",
          kind: "dm-notes",
          title: "The Scarlet Marpenoth Submarine (Areas U1–U8)",
          text: "A wondrous, manta-ray-shaped Lantanese brass submersible bolted to the underside of the Eyecatcher.\n- Area U1 (Pressurized Entrance Hatch): Connects to Jarlaxle's cabin (J30); airtight bronze wheel seals out harbor water.\n- Areas U2–U4 (Central Corridor, Soluun's Cabin & Dive Locker): U3 belongs to Soluun Xibrindas (holds his spare pistols and drow insignia); U4 stores diving bells and air bladders.\n- Areas U5–U6 (Fel'rekt & Krebbyg's Staterooms): Fel'rekt (U5) can actually be persuaded to look the other way if the party exposes Soluun's dockside murders (Persuasion DC 14).\n- Area U7 (Control & Helm Chamber): Curved crystal viewport looking into Deepwater Harbor; brass levers control ballast and clockwork paddles (Arcana or Tinker's Tools DC 15 to pilot—stealing the submarine is a legendary heist climax!). Holds the Stone of Golorr if Jarlaxle captured it.\n- Area U8 (Engineers' Staterooms): Home to four rock gnome engineers hired from Lantan—non-hostile if not threatened, terrified of damaging their beloved machine.",
        },
        {
          id: "wdh-ch8-s7",
          kind: "dm-notes",
          title: "Boss Tactics — Outwitting Jarlaxle Baenre",
          text: "- Statblock & Style: Jarlaxle (CR 15) boasts Evasion, Sneak Attack, Swashbuckler mobility, *hat of disguise*, *bracers of flying daggers*, *knave's eye patch*, *wand of webs*, and a *portable hole*. He will easily outmatch a level 5 party in lethal combat.\n- Playing Jarlaxle Right: Jarlaxle NEVER fights to the death and genuinely admires bold, witty heroes. If caught stealing from him, he applauds, tips his plumed hat, uses *wand of webs* or smoke to disarm the brawl, and offers an audacious counter-deal: let him help the party beat the other villains to the Vault, split the glory, and everyone walks away rich and famous!",
        },
        {
          id: "wdh-ch8-map",
          kind: "dm-notes",
          title: "ASCII Map — The Eyecatcher & Scarlet Marpenoth",
          text: [
            "        N      EYECATCHER (J1-J31) & SUBMARINE (U1-U8)   # = Door",
            "        ^                                                = = Ladder",
            "  [EYECATCHER FLAGSHIP]                                  H = Sub Hatch",
            "      /-------------\\                                    ~ = Harbor",
            "     / J1 Forecastle \\   J1-J6: Main Deck (Gunslingers)",
            "    |   (Lookouts)    |  J14: Smokepowder & Gun Deck",
            "    |  +-----------+  |  J30: Jarlaxle's Cabin + Hatch",
            "    |  | J7-18 Gun |  |  J31: Training Room",
            "    |  | & Crew =  |  |",
            "    |  +-----#-----+  |      [SCARLET MARPENOTH (Below Keel)]",
            "    |  | J30 Cabin |  |         /-------\\  (Crystal Bow)",
            "    |  | [H] Scry  |==+=======>| U7 Helm | (Control Room)",
            "    |  +-----#-----+  |        | (Stone) |",
            "    |  | J31 Train |  |      +-+----#----+-+",
            "     \\ +-----------+ /       |U3   U1[H] U5| U3: Soluun",
            "      \\-------------/        |     #     # | U5/U6: Lieutenants",
            "    ~~~~~~~~~~~~~~~~~~~      |U8 Eng.    U6| U8: Gnome Engineers",
            "     (Deepwater Harbor)      +-------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 9 — Volo's Waterdeep Enchiridion (Level 5)
    // =========================================================================
    {
      title: "Volo's Waterdeep Enchiridion",
      order: 9,
      levelRange: "5",
      location: "Waterdeep",
      description:
        "Volothamp Geddarm's indispensable city gazetteer for running adventures across the City of Splendors. This reference chapter equips the DM with ward-by-ward atmosphere and landmarks, the four-tier Code Legal, Waterdavian coinage, guild regulations, the dormant Walking Statues, Ahghairon's Dragonward, and the festive calendar of holidays.",
      sections: [
        {
          id: "wdh-ch9-s1",
          kind: "read-aloud",
          title: "Scene: Overlooking the City of Splendors",
          text: "From the windy terraces of Mount Waterdeep, the greatest metropolis of the North unrolls like a living tapestry: marble temples gleaming in the Sea Ward, bustling drays clattering down the High Road, green groves ringing the City of the Dead, and a forest of ship masts crowding Deepwater Harbor—all beneath the silent gaze of towering stone colossi frozen mid-stride.",
        },
        {
          id: "wdh-ch9-s2",
          kind: "dm-notes",
          title: "The Eight Wards of Waterdeep — Quick DM Reference",
          text: "- Castle Ward: Political heart housing Piergeiron's Palace, Blackstaff Tower, the Yawning Portal, and Mount Waterdeep. Heavy Watch presence (response in 1–2 minutes).\n- Sea Ward: Wealthiest district of noble villas (Cassalanter Villa), grand temples (House of Inspired Hands), and the Field of Triumph arena.\n- North Ward: Respectable, tree-lined residential quarter home to Trollskull Alley, Gralhund Villa, and quiet inns.\n- Trades Ward: Never-sleeping commercial hub of markets, guildhalls, warehouses, and moneychangers.\n- Southern Ward: Working-class caravan district of stables, carters, tanners, and Kolat Towers.\n- Dock Ward: Steep, fog-wrapped, labyrinthine waterfront of taverns (Skewered Dragon), warehouses, and gang turf wars. Slow Watch response (5–10 minutes).\n- City of the Dead: Walled central necropolis—peaceful sunlit park by day, strictly closed and patrolled by night (hides the Vault of Dragons).\n- Field Ward: Unwalled northern shantytown outside the inner gate—no Watch patrols, cheap black markets, and desperate refugees.",
        },
        {
          id: "wdh-ch9-s3",
          kind: "dm-notes",
          title: "Government, Law Enforcement & The Code Legal",
          text: "- Leadership: Open Lord Laeral Silverhand rules publicly alongside secret Masked Lords, supported by Archmage Vajra Safahr (the Blackstaff) and Force Grey.\n- Forces: The City Watch polices streets (never call them 'guards'); the City Guard mans walls and gates; the elite Griffon Cavalry patrols the skies from Mount Waterdeep; black-robed Magisters dispense swift street-side justice.\n- Code Legal — Four Crime Tiers:\n  1. Against Lords, Officials, or Citizens of Note: Treason/assaulting a Lord = Death; impersonating a Lord or Watch officer = Flogging, imprisonment, and heavy fine (500+ gp).\n  2. Against the City: Arson = Death or hard labor + damages; forgery/bribery/smuggling = Fine (100–500 gp) or exile; fencing stolen goods = Fine equal to value.\n  3. Against the Gods: Grave robbing or temple desecration = Imprisonment (tenday) + damages.\n  4. Against Citizens: Murder = Death or hard labor; assault/brandishing weapons = Imprisonment + 10–100 gp fine; theft = Flogging + restitution; magical charming/coercion without consent = Up to 1,000 gp fine and exile!",
        },
        {
          id: "wdh-ch9-s4",
          kind: "handout",
          title: "Handout: Visitor's Pocket Guide to Waterdeep Coin & Law",
          text: "Waterdavian Coinage:\n- Nib = 1 cp (copper) | Shard = 1 sp (silver) | Taol = 2 gp (square brass coin)\n- Dragon = 1 gp (gold, stamped with a dragon) | Sun = 1 pp (platinum)\n- Harbor Moon = 50 gp (crescent platinum inset with electrum; widely honored in the city)\n\nEssential Laws to Keep Your Freedom:\n- Never draw steel or cast enchantments on citizens in public.\n- Yield immediately when a City Watch horn blows.\n- Never conduct a trade or open a shop without paying the relevant Guild seal.\n- Leave the City of the Dead before sunset bells ring.",
        },
        {
          id: "wdh-ch9-s5",
          kind: "dm-notes",
          title: "Guilds, Urban Transit & Practical City Services",
          text: "- Guild Power: Over forty trade guilds control Waterdeep's economy. Wizards living in the city are expected to register with the Watchful Order of Magists and Protectors (and help fight city fires or arcane emergencies when summoned). Violating guild monopolies brings boycotts, fines, or thugs.\n- Getting Around: Public drays (double-decker horse-drawn omnibuses) run along the High Road and Way of the Dragon for 1 nib (1 cp). Private sedan chairs and hansoms charge 2–5 shards per ward.\n- Street Safety & Lighting: Continual-flame streetlamps line wealthier wards; in the Dock and Southern Wards, hiring lantern-bearing linkboys (1 cp/hour) prevents getting lost in night fog.",
        },
        {
          id: "wdh-ch9-s6",
          kind: "dm-notes",
          title: "Walking Statues, Ahghairon's Dragonward & City Holidays",
          text: "- The Walking Statues: Eight colossal 90-ft. stone constructs stand dormant around Waterdeep (including the God Catcher in the Castle Ward—now converted into a tenement!—the Sahuagin Humbled, the Griffon, the Honorable Knight, and the Swordmaiden). Only the Open Lord or Blackstaff can awaken them against city-ending threats.\n- Ahghairon's Dragonward: An ancient enchantment bars all dragons from entering Waterdeep's limits unless physically touched by the Dragonstaff of Ahghairon (explaining why Aurinax needs the staff to remain in the Vault).\n- Key Festivals for Pacing: Grand Revel (winter romance), Fleetswake (10-day maritime festival), Trolltide (Kythorn 1—children wear troll masks begging for sweets), Guildhall Day (Kythorn 14), Founders' Day (Flamerule 1—the Cassalanters' deadline!), Lliira's Night (fireworks), and Ahghairon's Day (Eleasis 1).",
        },
        {
          id: "wdh-ch9-map",
          kind: "dm-notes",
          title: "ASCII Map — Wards & Landmarks of Waterdeep",
          text: [
            "        N        WATERDEEP — CITY OF SPLENDORS         ^ = Mountain",
            "        ^                                              ~ = Harbor/Sea",
            "                   [Field Ward (Unwalled)]",
            "              +---------------+---------------+",
            "    ~~~~~     |   SEA WARD    |  NORTH WARD   |",
            "    ~~~~~     | [Cassalanter] | [Trollskull]  |",
            "    ~~~~~     | [Gond Temple] | [Gralhund]    |",
            "    ~~~~~     +-------+-------+-------+-------+",
            "    ~~~~~     |  ^^^  | CASTLE WARD   | CITY  |",
            "    ~~~~~     | ^MNT^ | [Palace]      | OF THE|",
            "    ~~~~~     | ^WTR^ | [Yawning Prtl]| DEAD  |",
            "    ~~~~~     +-------+-------+-------+ (Vault)",
            "    ~~~~~     |  DEEPWATER    | TRADES WARD   |",
            "    ~~~~~     |    HARBOR     +-------+-------+",
            "    ~~~~~     | [Eyecatcher]  | DOCK  | SOUTH |",
            "    ~~~~~     | [Submarine]   | WARD  | WARD  |",
            "    ~~~~~     +---------------+ [Z1]  |[Kolat]|",
            "                              +-------+-------+",
            "  Wards: Sea, North, Castle, Trades, Dock, South, Dead, Field",
          ].join("\n"),
        },
      ],
    },
  ];
}
