import type { TemplateChapter } from "../../types";

/**
 * Full 7-chapter DM guide structure for Dragonlance: Shadow of the Dragon Queen (DSotDQ).
 * Preserves exact canonical order (1-7), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function dsotdqChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Preludes (Level 1)
    // =========================================================================
    {
      title: "Preludes",
      order: 1,
      levelRange: "1",
      location: "Vogler",
      description:
        "Omens of returning gods and shadowy war gather across Solamnia as the heroes answer a summons to the riverside fishing village of Vogler for the funeral of their mutual friend, veteran adventurer Ispin Greenshield. Amid the cheerful Kingfisher Festival, strange wounds on Ispin's armor, arrogant noble visitors, and missing scouts hint that the Red Dragon Army is already marching toward the Vingaard River.",
      sections: [
        {
          id: "dsotdq-ch1-s1",
          kind: "read-aloud",
          title: "Scene: River Mist Over Vogler",
          text: "Blue-and-silver bunting flutters from timber eaves as the Vingaard River rolls sluggishly past Vogler's wooden wharves. The scent of smoked fish and spiced cider drifts from the Brass Crab tavern, mingling with woodsmoke from a freshly built funeral pyre on the bank. Down the cobbled lane, townsfolk laugh over festival games—unaware of the crimson dust cloud gathering far beyond the southern hills.",
        },
        {
          id: "dsotdq-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Preludes & Key Vogler NPCs",
          text: "Starting Level: 1. Run one or more short Prelude vignettes (15–20 min each) tailored to character backgrounds before everyone converges on Vogler:\n- Eye in the Sky (Arcane/Mages of High Sorcery): A dream-test of shifting constellations and a five-headed shadow warns of the Dragon Queen's return.\n- Broken Silence (Divine/Healers): A ruined wayside shrine flickers with genuine divine warmth for the first time since the Cataclysm, hinting that the true gods are returning.\n- Scales of War (Martial/Knights of Solamnia): A skirmish with strange reptilian raiders (proto-baaz scouts) on the frontier roads foreshadows the draconian threat.\n\nKey NPCs in Vogler:\n- Becklin Uth Viharin: Aging Knight of the Crown and castellan of Thornwall Keep; dignified, stern, fiercely protective of Vogler.\n- Darrett Highwater: Becklin's earnest young squire; eager to prove himself and destined to become a battlefield leader.\n- Mayor Raven Uth Vogler: Practical village leader overseeing the Kingfisher Festival and reluctant to believe war has reached Solamnia.\n- Cudgel Ironsmile: Gruff dwarf mercenary captain of the Ironclad Regiment hired to stage the festival's mock battle.\n- Bakaris the Elder & Bakaris the Younger: Arrogant Kalaman nobles visiting for the festival; openly scorn Solamnic knights and stir social friction.\n\nMilestone: Advance to level 2 at the conclusion of Chapter 1 or immediately after the funeral and festival skirmish.",
        },
        {
          id: "dsotdq-ch1-s3",
          kind: "handout",
          title: "Handout: Ispin Greenshield's Funeral Summons",
          text: "My dear friend,\n\nIf you are reading this sealed parchment, my shield has finally cracked for the last time. Do not mourn me with long speeches—come instead to Vogler on the Vingaard River for the Kingfisher Festival. Share a mug at the Brass Crab, tell one honest tale of our old roads, and see my boat pushed onto the current. Becklin holds a small keepsake I left in her care for those who still believe Krynn is worth defending.\n\n— Ispin Greenshield (transcribed by Becklin Uth Viharin, Castellan of Thornwall Keep)",
        },
        {
          id: "dsotdq-ch1-s4",
          kind: "dm-notes",
          title: "Vogler Locations — The Brass Crab, Wharf & Thornwall Keep",
          text: "- The Brass Crab Tavern (Area V1): Run by warm-hearted proprietor Yalme. Serves as the party's gathering hub. Bakaris the Younger provokes a barroom argument with Darrett Highwater (Persuasion or Intimidation DC 12 defuses it without bloodshed; winning earns Becklin's respect).\n- Ispin's Cottage & Viewing (Area V2): Ispin's battered green-enameled shield rests beside his bier. A Medicine or Investigation check (DC 12) on his breastplate reveals claw slashes meant to look like a beast attack, but the fatal wound is a clean, heavy spear-thrust punched straight through steel plate—far beyond any wild predator.\n- Thornwall Keep (Area V3): A crumbling watchtower on the eastern bluff garrisoned solely by Becklin and Darrett. Inside, Becklin privately shares Ispin's keepsake (a weathered pouch with 15 gp each or a minor trinket) and confides that two local trappers vanished south of High Hill.\n- River Wharf (Area V4): Mooring for flat-bottomed fishing barges and ferries—note their capacity now, as the party will need them during Chapter 2's evacuation.",
        },
        {
          id: "dsotdq-ch1-s5",
          kind: "dm-notes",
          title: "Kingfisher Festival Contests & Clues",
          text: "The Kingfisher Festival celebrates Solamnia's historic victory over Istarian forces at High Hill. Let the party enjoy light-hearted contests before war shatters the peace:\n- Fishing & Net-Casting Contest (Survival or Athletics DC 12): Winner receives a carved silver kingfisher pin (worth 25 gp).\n- Archery & Lance-Ring Tilt (Attack roll vs. AC 13/15): Compete against Darrett and Bakaris the Younger. Winning humiliates Bakaris and wins local cheers.\n- Festival Rumors (Insight or Investigation DC 11): Villagers gossip that Cudgel Ironsmile's Ironclad mercenaries arrived late, look unusually nervous, and brought real steel blades alongside their blunted wooden practice swords.\n- Ispin's Funeral Procession: At dusk, mourners escort Ispin's flower-draped skiff to the wharf, set it alight with pitch arrows, and share eulogies. Invite each player to recount one fond memory of Ispin (award Inspiration to heartfelt or memorable stories).",
        },
        {
          id: "dsotdq-ch1-s6",
          kind: "dm-notes",
          title: "Omen on the Road — First Draconian Skirmish",
          text: "After the funeral, a panicked scout stumbles into the village square bleeding from jagged wounds, gasping about 'scaled soldiers in red cloaks' camping beyond High Hill. Alternatively, the party investigates missing trappers along the southern tree line.\n- Encounter: 2–3 Baaz Draconian scouts (or disguised Dragon Army outriders) probing Vogler's perimeter. Keep it winnable at level 1.\n- Introducing Draconian Death Throes: When a Baaz Draconian drops to 0 HP, its body petrifies into gray stone! Any melee weapon that struck the killing blow is trapped in the statue unless the wielder succeeds on a DC 11 Dexterity save (the statue crumbles to dust after 1 minute, freeing the weapon). Play up the horror of this unnatural magic—nobody in Solamnia has ever seen creatures like this.\n- Clues & Treasure: A wax-sealed order tube on the scout bears a five-headed dragon sigil and simple marching orders: 'Seize the river crossing at dawn. Leave no knight standing.'",
        },
        {
          id: "dsotdq-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Vogler Village & Thornwall Keep",
          text: [
            "        N           VOGLER ON THE VINGAARD RIVER          ~ = River",
            "        ^                                                 # = Door/Gate",
            "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "  Vingaard River (Eastbound toward Kalaman)   [V4 River Wharf & Boats]",
            "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~===~~~~~~~~~~~~~~~~~",
            "                                                  |",
            "   +----------------+       +---------------+     |",
            "   | V1 Brass Crab  #-------+  Kingfisher   +-----+   +--------------+",
            "   |    Tavern      |       | Festival Sq.  |         | V3 Thornwall |",
            "   +----------------+       | (Games/Stalls)|=========#    Keep      |",
            "           |                +-------+-------+         | (Becklin &   |",
            "   +-------+--------+               |                 |  Darrett)    |",
            "   | V2 Ispin's     |       +-------+-------+         +--------------+",
            "   |   Cottage      |       | Mayor Raven's |",
            "   +----------------+       |   Town Hall   |",
            "                            +-------+-------+",
            "                                    |",
            "                           South Road to High Hill",
            "Legend: V1 Tavern  V2 Ispin's Bier  V3 Keep  V4 Wharf  === Stairs/Dock",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Onslaught (Levels 1-3)
    // =========================================================================
    {
      title: "Onslaught",
      order: 2,
      levelRange: "1-3",
      location: "Vogler, Solamnia",
      description:
        "The Kingfisher Festival's traditional mock Battle of High Hill turns deadly when the hired Ironclad mercenaries are ambushed—or replaced—by vanguard troops of the Red Dragon Army. Outnumbered by draconians, goblin skirmishers, and a menacing mechanical boilerdrak, the heroes must fight through the Fray, rally Vogler's defenders alongside Becklin and Darrett, and evacuate the villagers down the Vingaard River to Kalaman.",
      sections: [
        {
          id: "dsotdq-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Smoke Over High Hill",
          text: "Wooden practice shields clatter across the grassy ridge of High Hill as festival crowds cheer from the slope. Then a horn blasts—deep, brassy, and horribly real. Crimson banners crest the southern treeline, followed by rank upon rank of iron-helmets and hunched, reptilian figures drawing jagged steel. A cheer dies in a hundred throats as real arrows hiss through the morning sky.",
        },
        {
          id: "dsotdq-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, The Fray Mechanic & Milestones",
          text: "Levels: 1–3. This chapter is the campaign's first taste of full-scale war. Emphasize heroism under overwhelming odds—Vogler cannot be saved, only its people.\n\nCore Mechanic — The Fray: Surrounding each major battlefield map is a chaotic perimeter of clashing militias and Dragon Army troops called the Fray. Any creature that enters the Fray or ends its turn within it takes 1d6 slashing/piercing damage from stray blows and triggers a random Battlefield Event on Initiative Count 20 (roll 1d6):\n- 1–2: Volley of Arrows (DC 12 Dex save or 1d6 piercing).\n- 3–4: Charging Soldiers (DC 12 Str save or knocked prone and pushed 10 ft.).\n- 5: Panicked Civilians (difficult terrain in a 15-ft. radius until cleared).\n- 6: Solamnic Rally (one ally gains 1d6 temporary HP).\n\nMilestones: Advance to level 2 after surviving the Battle of High Hill and reaching Vogler's defenses; advance to level 3 once the refugee barges escape Vogler and dock at Kalaman.",
        },
        {
          id: "dsotdq-ch2-s3",
          kind: "handout",
          title: "Handout: Becklin's Evacuation Order",
          text: "To Darrett Highwater and the Defenders of Vogler:\n\nThe Red Dragon Army numbers in the hundreds. Thornwall Keep cannot hold them, and our walls will not survive their siege engines. Your duty is no longer to defend stone—it is to save lives. Assemble every villager at the North Wharf, launch the river barges, and carry word to Marshal Vendri in Kalaman. I will hold the South Gate until the last boat clears the current.\n\nEst Sularus oth Mithas — My Honor Is My Life.\n— Becklin Uth Viharin",
        },
        {
          id: "dsotdq-ch2-s4",
          kind: "dm-notes",
          title: "Battle of High Hill & The Mercenary Ambush (Areas H1–H3)",
          text: "- Area H1 (Reenactment Trenches): The party and Darrett start armed with blunted festival gear (real weapons are stacked at the supply tent 30 ft. away; grabbing them takes an Action or free interaction on arrival).\n- Area H2 (Cudgel's Stand): Red Dragon Army soldiers and 4 Baaz Draconians surge over the ridge, slaughtering or scattering the Ironclad mercenaries. Captain Cudgel Ironsmile rallies her remaining fighters if the party reaches her within 3 rounds (Athletics DC 12 to cross muddy slopes).\n- Area H3 (Southern Ridge): A Dragon Army Officer directs the advance alongside a pair of goblin scouts. Defeating or driving off the officer buys 10 precious minutes for spectators to flee back toward Vogler's gates.\n- Tactical Tip: Reward players for using wooden festival barricades as half-cover (+2 AC) and rescuing fallen villagers before retreating into town.",
        },
        {
          id: "dsotdq-ch2-s5",
          kind: "dm-notes",
          title: "Vogler Under Siege — Street Fighting & Rescues (Areas V1–V4)",
          text: "As the party falls back into Vogler, fires break out along the thatched roofs. Run a brisk 3-beat evacuation sequence across town:\n1. South Gate Barricade (Area V1): Becklin Uth Viharin orders Darrett and the heroes to escort Mayor Raven and the townsfolk to the wharf while she prepares a delaying stand. A DC 13 Persuasion check cannot sway her—her sacrifice is a defining emotional anchor.\n2. The Brass Crab Rescue (Area V2): Yalme and three elderly villagers are trapped inside the burning tavern by 3 Baaz Draconians and collapsing beams (DC 12 Athletics to force the jammed door; DC 12 Dex save vs. 1d6 fire damage from falling rafters).\n3. Bakaris's Selfishness (Area V3): At the wharf approach, Bakaris the Elder tries to commandeer the largest fishing barge solely for his household trunks. Intimidation or Persuasion (DC 13) forces him to dump his luggage so 20 extra refugees can board.",
        },
        {
          id: "dsotdq-ch2-s6",
          kind: "dm-notes",
          title: "Climax — The Boilerdrak & Escape Down the Vingaard",
          text: "Just as the final barge loads at the North Wharf (Area V4), a terrifying gnomish-built war machine—a Boilerdrak (dragon-shaped iron siege engine on wheels)—rumbles down the main lane escorted by a Dragon Army Officer and 2–3 Baaz Draconians.\n- Boilerdrak Hazard: Belches a 30-ft. cone of alchemical fire (DC 13 Dex save, 3d6 fire damage, half on success; recharges on 5–6). Its unstable pressure boiler has AC 15, 45 HP; hitting a visible valve (called shot or Investigation DC 12) causes it to vent scalding steam and stall for 1 round.\n- Resolution: Once the Boilerdrak is disabled or the mooring ropes are cut, the barges catch the Vingaard current. Looking back through the smoke, the party sees Becklin's final silhouette standing firm atop the burning gatehouse against a tide of crimson banners.\n- Rewards: Becklin's signet ring (passed to Darrett), 50 gp worth of salvaged Dragon Army gear, and the unshakable loyalty of Vogler's survivors.",
        },
        {
          id: "dsotdq-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Battle of High Hill & Vogler Evacuation",
          text: [
            "        N        VOGLER EVACUATION & HIGH HILL           ~ = River",
            "        ^        (Fray Perimeter: 1d6 dmg/turn)          # = Barricade",
            "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "  Vingaard River ===> Escape Route to Kalaman    [Barge 1] [Barge 2]",
            "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~===~~~~~~~~~~~~~~",
            "                                                     |",
            "  [FRAY]   +-------------+   +-------------+   +-----+-------+",
            "  ::::::   | V2 Brass    |   | V3 Wharf    +---+ V4 North    | [FRAY]",
            "  ::::::   | Crab (Fire) |===| Approach    |   | Wharf       | ::::::",
            "  ::::::   +------+------+   | (Bakaris)   |   +-------------+ ::::::",
            "                  |          +-------------+                          ",
            "           +------+------+   (Boilerdrak enters from South Gate)      ",
            "           | V1 South    #============================================",
            "           | Gate(Becklin)             Vogler Palisade                ",
            "           +------+------+============================================",
            "                  |   [H1 Reenactment Field & Supply Tent]",
            "           +------+------+       +----------------+",
            "           | H2 High Hill|-------+ H3 South Ridge |  <-- Red Dragon",
            "           |  (Cudgel)   |       | (DA Officer)   |      Army Advance",
            "           +-------------+       +----------------+",
            "Legend: ::: Fray  === Main Lane  # Gate/Barricade  H1-H3 Hill  V1-V4",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Destinies Entwined (Levels 3-5)
    // =========================================================================
    {
      title: "Destinies Entwined",
      order: 3,
      levelRange: "3-5",
      location: "Solamnic Plains",
      description:
        "Safely docked in the fortified port city of Kalaman, the heroes brief Marshal Nestra Vendri and Governor Calof Miat on the fall of Vogler. Commissioned as special irregulars for Kalaman's army alongside newly promoted Darrett Highwater, the party ventures onto the Solamnic Plains to investigate severed supply lines and liberate Wheelwatch Outpost from Dragon Army occupation.",
      sections: [
        {
          id: "dsotdq-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Banners Above Kalaman",
          text: "Towering limestone walls and twin harbor chains welcome the battered refugee barges into Kalaman. Bell towers ring out across busy shipyards, yet the mood in the Castle Courtyard is taut as a bowstring. Riders gallop through the eastern gates on lathered horses, shouting that the signal beacons along the Solamnic Plains have gone dark one by one.",
        },
        {
          id: "dsotdq-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Kalaman Hub & Military Commission",
          text: "Levels: 3–5. Kalaman serves as the campaign's primary home base from this point onward. Establish its key allies and political tensions clearly:\n- Marshal Nestra Vendri: Sharp, pragmatic commander of Kalaman's garrison; recruits the party as an independent reconnaissance strike team (monthly stipend 50 gp each + basic healing supplies).\n- Governor Calof Miat: Politically cautious city leader; Bakaris the Elder whispers in his ear, arguing for appeasement or hoarding defenses inside the walls.\n- Darrett Highwater: Begins formal training for knighthood; accompanies the party as a reliable sidekick/ally or coordinates Kalaman's scout patrols.\n- Meiren's Tavern & Quartermaster's Hall: Safe rest hub, rumor mill, and gear resupply (including mounts and silvered/mundane armor).\n\nMilestones: Advance to level 4 after uncovering the Dragon Army's presence on the plains and infiltrating Wheelwatch Outpost; advance to level 5 upon liberating the outpost and returning vital intelligence to Kalaman.",
        },
        {
          id: "dsotdq-ch3-s3",
          kind: "handout",
          title: "Handout: Kalaman War Council Dispatch",
          text: "BY ORDER OF MARSHAL NESTRA VENDRI — KALAMAN MILITARY COMMAND\n\nThree successive courier patrols to Wheelwatch Outpost have failed to report. Refugees from the eastern farms describe winged riders patrolling the sky at twilight and strange armored footmen poisoning roadside wells. Your unit is ordered to:\n1. Reconnoiter the Solamnic Plains road and locate any surviving scouts.\n2. Assess enemy strength at Wheelwatch Outpost.\n3. Retake the watchtower or sabotage its signal beacon before the Dragon Army uses it to coordinate a march on Kalaman.",
        },
        {
          id: "dsotdq-ch3-s4",
          kind: "dm-notes",
          title: "Solamnic Plains — Road Encounters & Poisoned Waystation",
          text: "The two-day ride east across the windswept Solamnic Plains shows the brutal footprint of the Red Dragon Army:\n- The Poisoned Well (Waystation): 3 Kapak Draconians and 3 Baaz Draconians occupy a burned coaching inn. Kapaks coat their blades in venomous saliva and dissolve into a 5-ft. pool of caustic acid upon death (DC 11 Dex save or 1d6 acid damage). Inspecting the well (Nature or Medicine DC 12) reveals kapak venom contaminating the water.\n- Sivak Imposter Ambush: Near a ruined windmill, a 'wounded Kalaman scout' begs for aid. An Insight check (DC 14) catches stilted phrasing and reptilian blinking—it is a Sivak Draconian shapeshifter wearing a slain courier's likeness, backed by 4 Baaz hidden in the tall grass.\n- Reconnaissance Clue: Capturing or looting the ambushers reveals a crude map of Wheelwatch Outpost showing guard rotations and a rear drainage culvert (DC 13 Investigation).",
        },
        {
          id: "dsotdq-ch3-s5",
          kind: "dm-notes",
          title: "Wheelwatch Outpost — Stealth Approach & Courtyard (Areas W1–W5)",
          text: "Wheelwatch Outpost is a walled stone fort atop a low grassy knoll overlooking the eastern trade road.\n- Area W1 (Palisade & Gatehouse): Heavy timber gates barred from within, watched by 2 Dragon Army soldiers on the parapet. A hidden drainage grate along the west wall (Perception DC 13; Athletics DC 12 to pry loose) lets a stealthy party bypass the gatehouse.\n- Area W2 (Courtyard & Dragonnel Roost): Two tethered Dragonnels (ferocious, draconic winged mounts) nap beside raw meat troughs. Calming them requires Animal Handling DC 15; cutting their tethers creates a massive distraction as they take flight.\n- Areas W3–W4 (Barracks & Stables): 4 Baaz Draconians and 2 Dragon Army soldiers rest off-duty. Jamming the barracks door from outside (Athletics DC 12) can trap them during an assault.\n- Area W5 (Prison Cellar): Beneath the stables, 4 captured Kalaman scouts—including Sergeant Demetria—are shackled (Thieves' Tools DC 13). Freeing them yields intel on the outpost commander.",
        },
        {
          id: "dsotdq-ch3-s6",
          kind: "dm-notes",
          title: "Climax — Watchtower Command & Red Ruin's Shadow (Areas W6–W8)",
          text: "- Area W6 (Command Quarters): Occupied by an Aurak or Sivak Draconian lieutenant (or Dragon Army Captain) reviewing troop movements from the Northern Wastes. Treasure: +1 longsword or shield, 180 gp in Dragon Army coin, and a ciphered ledger mentioning 'the Dread Knight's bargain in Kalaman' and 'excavations in the Northern Wastes.'\n- Area W7 (Signal Tower Roof): Lighting the Solamnic green-flame brazier alerts Kalaman that the road is retaken, while extinguishing the Dragon Army's red flare cancels incoming reinforcements.\n- Aerial Threat — Red Ruin Foreshadowing: Just as the outpost falls, the elite Dragon Army ace Red Ruin sweeps overhead astride her scarred dragonnel, strafing the battlements once before banking north toward the wastes—establishing her as a personal rival for later chapters.\n- Return to Kalaman: Marshal Vendri rewards the party with 200 gp each, formal commendations, and invites Darrett to take his Knight's squire oath.",
        },
        {
          id: "dsotdq-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Wheelwatch Outpost (Areas W1–W7)",
          text: [
            "        N           WHEELWATCH OUTPOST (Areas W1-W7)      # = Door/Gate",
            "        ^                                                 = = Stairs",
            "    +=======================================================+",
            "    |  +--------------+               +------------------+  |",
            "    |  | W3 Barracks  #               # W6 Command Keep  |  |",
            "    |  | (4 Baaz/2 DA)|               | (Officer/Ledger) |  |",
            "    |  +--------------+               |   === (Up to W7  |  |",
            "    |  (West Drain)                   |    Signal Roof)  |  |",
            "   [=]-----------------+              +--------+---------+  |",
            "    |                  |  W2 Courtyard         |            |",
            "    |  +------------+  |  (2 Dragonnels)       |            |",
            "    |  | W4 Stables #--+                       |            |",
            "    |  | (Down ===  |                          |            |",
            "    |  | W5 Prison) |                          |            |",
            "    |  +------------+                          |            |",
            "    +=======================###================+============+",
            "                       W1 Main Gatehouse",
            "                              |",
            "                 Solamnic Plains Road to Kalaman",
            "Legend: [=] West Drain Grate  ### Main Gate  === Stairs  W1-W7 Areas",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — In the Ruins of Kalaman (Levels 5-7)
    // =========================================================================
    {
      title: "In the Ruins of Kalaman",
      order: 4,
      levelRange: "5-7",
      location: "Kalaman",
      description:
        "While Kalaman celebrates the retaking of Wheelwatch Outpost, true horror strikes from within. Under cover of a supernatural fog, the legendary Death Knight Lord Soth infiltrates Castle Kalaman and breaches the ancient Vault of the Undying beneath its foundations to steal the Cataclysmic Fire from the tomb of Knight Sarlamir. The heroes must battle undead legions in the streets and catacombs to uncover Soth's dark purpose.",
      sections: [
        {
          id: "dsotdq-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Midnight Fog Over Castle Kalaman",
          text: "A sudden, bone-chilling mist rolls off the harbor, snuffing watch-torches down to blue embers. From the heart of Castle Kalaman rises a hollow horn blast that makes every hound in the city whimper. Through the swirling gray, mounted silhouettes in blackened Solamnic plate ride silently across the courtyard—their eyes burning like dying coals beneath rose-crested helms.",
        },
        {
          id: "dsotdq-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Lord Soth's Raid & Milestones",
          text: "Levels: 5–7. This chapter shifts the tone from conventional warfare to gothic dread. Lord Soth is far too powerful for a level 5–6 party to defeat directly—portray him as an unstoppable force of tragedy and doom who treats the party as minor obstacles while pursuing his true objective.\n\nWhy Soth Is Here: Centuries ago, the ancient Solamnic knight Sarlamir was interred in the Vault of the Undying beneath Castle Kalaman alongside a brazier of lingering Cataclysmic Fire. Soth has struck a bargain with the Red Dragon Army (Kansaldi Fire-Eyes) to claim that flame and ignite an ancient Flying Citadel hidden in the Northern Wastes.\n\nPacing & Milestones: Advance to level 6 after defending Kalaman's Castle Courtyard and breaching the Vault of the Undying; advance to level 7 upon confronting Sarlamir's undead guardians, surviving Soth's departure, and piecing together the expedition into the Northern Wastes.",
        },
        {
          id: "dsotdq-ch4-s3",
          kind: "handout",
          title: "Handout: Inscription of the Vault of the Undying",
          text: "Carved in weathered Solamnic runes above the sealed catacomb archway:\n\n'Here sleeps Sarlamir, Knight of the Rose, who stood before the falling mountain and bore a shard of heaven's wrath into the earth so Kalaman might endure. Let none wake the ember of the Cataclysm, lest the city of lost names rise once more upon wings of black fire.'",
        },
        {
          id: "dsotdq-ch4-s4",
          kind: "dm-notes",
          title: "Night Raid on Kalaman — Courtyard & Saboteurs (Areas K1–K3)",
          text: "- Area K1 (Castle Courtyard): Skeleton knights and wights spill from the mist while Kalaman guards fall back in panic. Marshal Vendri shouts for the party to secure the Keep entrance and protect Governor Miat.\n- Area K2 (Harbor Sabotage — Optional Beat): Dragon Army infiltrators (1 Sivak, 3 Kapaks) attempt to torch Kalaman's granaries during the undead distraction. Stopping them preserves city morale and earns a bonus reward from the Merchants' Guild.\n- Area K3 (Breached Crypt Stair): Beneath the Great Hall, a centuries-old floor mosaic has been shattered by necrotic fire. Frost coats the descending spiral stairs (Area V1), and the air smells of ozone and wet ash. A Religion or History check (DC 14) identifies the black rose emblem seared into the stonework as the mark of Lord Soth of Dargaard Keep.",
        },
        {
          id: "dsotdq-ch4-s5",
          kind: "dm-notes",
          title: "Vault of the Undying — Traps & Galleries (Areas V1–V5)",
          text: "- Area V2 (Hall of Banners): Tattered Solamnic standards line a 60-ft. corridor. Four skeletal knights animate when intruders pass the halfway mark. Destroying or consecrating the defiled black-rose banner (Religion DC 13) grants allies advantage on saves against fear for 1 hour.\n- Area V3 (Sunken Cloister): Ankle-deep freezing water conceals collapsed flagstones (Dex save DC 13 or fall prone and take 1d6 cold). Two wraiths or specters rise from the alcoves to drain intruders.\n- Area V4 (Knight's Reliquary): Holds rusted Solamnic arms and a sealed silver coffer (Thieves' Tools DC 15 or Strength DC 16). Inside lie 2 potions of greater healing, a +1 shield bearing the Crown emblem, and a scroll of revivify.\n- Area V5 (Whispering Gallery): Echoing voices replay Soth's ancient curse. Creatures entering must make a DC 14 Wisdom save or suffer disadvantage on their next attack roll as despair washes over them.",
        },
        {
          id: "dsotdq-ch4-s6",
          kind: "dm-notes",
          title: "Climax — Sarlamir's Tomb & The Stolen Flame (Areas V6–V8)",
          text: "- Area V6 (Brazier Antechamber): Heavy bronze doors stand warped open by unnatural cold. Soth's ghostly seneschal, Caradoc (or a skeletal lieutenant with 2 deathlock/wight guards), holds the rear while Soth completes his work inside.\n- Area V7 (Sarlamir's Tomb): Lord Soth stands beside the cracked sarcophagus, siphoning a roaring column of violet-orange Cataclysmic Fire into a blackened iron lantern. Do NOT let Soth TPK the party: he dismissively orders his undead vanguard (including a newly risen skeletal champion of Sarlamir) to finish the heroes, utters a chilling warning ('Tell your knights the sky itself will burn'), and withdraws through a collapsed tunnel breach (Area V8) onto his nightmare steed.\n- Aftermath & Clues: The fading spirit of Sarlamir (or inscriptions on his broken tomb) points the heroes north across the Dread Marsh and Northern Wastes toward the 'City of Lost Names' (Onyari), where an ancient Dragonlance may still be reforged to counter the Dragon Queen's power.",
        },
        {
          id: "dsotdq-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Vault of the Undying (Areas V1–V8)",
          text: [
            "        N        VAULT OF THE UNDYING (Castle Kalaman)    # = Door",
            "        ^                                                 = = Stairs",
            "  +-------------+     +---------------+     +-----------+ ~ = Water",
            "  | V4 Knight's #-----+ V3 Sunken     |     | V8 Breach |",
            "  | Reliquary   |     | Cloister ~~~~ |     | (Soth's   |",
            "  +-------------+     +-------+-------+     |  Escape)  |",
            "                              |             +-----#-----+",
            "  +-------------+     +-------+-------+           |",
            "  | V1 Entry    #-----+ V2 Hall of    |     +-----+-----+",
            "  | Stair (Up   |     | Banners       |     | V7 Tomb   |",
            "  | to K3 Hall) |     +-------+-------+     | of        |",
            "  +-------------+             |             | Sarlamir  |",
            "                      +-------+-------+     | (Flame*)  |",
            "                      | V5 Whispering |     +-----#-----+",
            "                      | Gallery       |           |",
            "                      +-------+-------+     +-----+-----+",
            "                              +-------------# V6 Brazier|",
            "                                            | Antechamb.|",
            "                                            +-----------+",
            "Legend: * Stolen Cataclysmic Fire  ~ Cold Water  # Bronze/Stone Door",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Seeking the Starfall (Levels 7-9)
    // =========================================================================
    {
      title: "Seeking the Starfall",
      order: 5,
      levelRange: "7-9",
      location: "Dread Marsh",
      description:
        "Dispatched by Marshal Vendri into the blasted expanse of the Northern Wastes and Dread Marsh, the heroes trace the Red Dragon Army's supply columns and Lord Soth's trail toward the legendary City of Lost Names. Along the way they brave toxic mires, infiltrate the lawless staging ground of Camp Carrionclay, explore the haunted Solamnic ruins of Sunward Fortress, and uncover ancient dwarven lore at Steel Springs.",
      sections: [
        {
          id: "dsotdq-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Beyond the Green Border",
          text: "The fertile grasslands of Solamnia die abruptly at the edge of the Dread Marsh. Ahead stretches a bruised horizon of sulfur-crusted bogs, jagged basalt ridges, and shattered watchtowers half-swallowed by ash. High overhead, tiny winged specks circle above distant plumes of campfire smoke—Dragon Army riders scouring the wastes for something buried since the Cataclysm.",
        },
        {
          id: "dsotdq-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Wastes Hex-Crawl & Travel Hazards",
          text: "Levels: 7–9. This chapter is a sandbox expedition across the Northern Wastes and Dread Marsh. Give the party agency to visit sites in any order as they piece together the exact coordinates of the City of Lost Names (Onyari).\n\nExploration & Travel Rules:\n- Navigation: 1 daily Survival check (DC 14). Failure adds 1 day of travel and triggers a Wastes hazard or patrol.\n- Optional Gnomeflinger Fast-Travel: Eccentric tinker gnomes (such as Tatina Rookledust) offer a wildly theatrical 'gnomeflinger' catapult-glider launch from Kalaman's ridge to shave days off the trek (DC 13 Acrobatics or Athletics on landing to avoid 2d6 bludgeoning damage—memorable Dragonlance comedy!).\n- Random Wastes Encounters: Kapak & Baaz foraging patrols, a Young Blue Dragon or Red Dragon scout demanding tribute, bog mummies rising from tar pits, or starving Solamnic deserters.\n\nMilestones: Advance to level 8 after clearing two major Wastes locations (e.g., Camp Carrionclay and Sunward Fortress); advance to level 9 upon unlocking the route to the City of Lost Names.",
        },
        {
          id: "dsotdq-ch5-s3",
          kind: "handout",
          title: "Handout: Solamnic Ranger's Field Sketch",
          text: "Recovered from a forward scout cache north of the Vingaard:\n\n- Camp Carrionclay (West Ridge): Lawless Dragon Army staging camp & dragonnel pens. Heavy smoke, loose discipline—good spot to steal maps or mounts.\n- Sunward Fortress (Central Wastes): Ruined Solamnic citadel perched on a sun-bleached crag. Locals swear ghostly bugles sound at dusk; rumors say an old star-chart vault survives below.\n- Steel Springs (East Ravine): Abandoned dwarven thermal forge. Red Army sappers were spotted hauling silver ingots and ancient spearheads from the slag heaps.\n- Beyond the Marsh: Three black obelisks mark the hidden approach to the City of Lost Names.",
        },
        {
          id: "dsotdq-ch5-s4",
          kind: "dm-notes",
          title: "Camp Carrionclay — Dragon Army Staging Ground (Areas C1–C4)",
          text: "A sprawling, mud-choked war camp built around clay pits and crude timber palisades.\n- Area C1 (Outcast Market): Mercenaries, goblinoid camp followers, and cynical quartermasters trade loot. Disguised heroes (Deception DC 13) can mingle, gather rumors about Highmaster Kansaldi Fire-Eyes, and spot Bakaris the Younger—who has defected or struck a cowardly bargain with the enemy.\n- Area C2 (Dragonnel Pens): Six dragonnels guarded by 4 Dragon Army soldiers and a handler. Releasing them or stealing mounts gives the party rapid aerial transport across the Dread Marsh.\n- Area C3 (Command Tent): A Sivak Draconian commander and an Aurak Draconian mage guard requisition orders detailing the excavation of 'Onyari' and shipments of silver dragonlance shafts.\n- Area C4 (Prisoner Stockade): Holds 6 captured Solamnic scouts and a kender cartographer who knows a safe causeway through the Dread Marsh's sinking bogs.",
        },
        {
          id: "dsotdq-ch5-s5",
          kind: "dm-notes",
          title: "Sunward Fortress — Haunted Solamnic Citadel (Areas S1–S6)",
          text: "Perched above a cracked canyon, Sunward Fortress fell during the Cataclysm and is now contested by spectral Solamnic knights and a Dragon Army salvage detachment.\n- Area S1 (Ruined Gatehouse) & S2 (Courtyard): Crumbling battlements patrolled by 4 Baaz and 2 Kapak Draconians trying to break into the sealed chapel.\n- Area S3 (Collapsed Barracks): Traps include a weakened floor beam (Perception DC 14; Dex save DC 14 or drop 20 ft. for 2d6 bludgeoning) hiding a cache of +1 arrows (12) and a silvered greatsword.\n- Area S4 (Sunken Chapel of Paladine): Spectral Knights of Solamnia guard the altar. Showing Becklin's signet ring or speaking the Solamnic Oath (Persuasion or Religion DC 13) pacifies them; they bless the party (equivalent to a short rest + 10 temp HP) and unlock the Beacon Tower.\n- Areas S5–S6 (Beacon Tower & Vault): Houses a tarnished bronze star-astrolabe. Aligning its rings (Investigation or Arcana DC 14) projects a beam of starlight pointing directly across the Dread Marsh toward the City of Lost Names.",
        },
        {
          id: "dsotdq-ch5-s6",
          kind: "dm-notes",
          title: "Steel Springs & Climax — Ambush in the Dread Marsh",
          text: "- Steel Springs Forge: At this steaming dwarven ruin, Red Army engineers led by a Dragon Army Officer and an Aurak Draconian are smelting salvaged star-metal. Liberating the forge yields a broken, ancient Dragonlance head (needed for reforging in Chapter 6) and a Cloak of Protection.\n- Climax — Red Ruin's Ambush: As the party crosses the narrow basalt causeway out of the Dread Marsh toward Onyari, Red Ruin dives out of the storm clouds astride her greater dragonnel, flanked by 2 dragonnel riders (or a Young Blue Dragon ally if you want a brutal level 8–9 test).\n- Tactics: Red Ruin uses hit-and-run flyby attacks and tries to shove heroes off the 20-ft.-wide causeway into acidic bog water (DC 14 Str save or fall prone into difficult terrain taking 2d6 acid damage). Defeating or driving her off clears the final miles to the City of Lost Names and yields her +1 battleaxe/lance and a Dragon Army command seal.",
        },
        {
          id: "dsotdq-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Northern Wastes & Sunward Fortress",
          text: [
            "        N       NORTHERN WASTES & SUNWARD FORTRESS        ~ = Marsh/Bog",
            "        ^                                                 # = Gate/Door",
            "  ~~~~~~~~~ [To City of Lost Names (Onyari)] ~~~~~~~~~~   = = Causeway",
            "  ~~~~~~~ DREAD MARSH (Red Ruin Ambush ===) ~~~~~~~~~~~",
            "  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "      |                     |                    |",
            "  +---+-----------+   +-----+--------------+   +-+---------------+",
            "  | Camp          |   | SUNWARD FORTRESS   |   | Steel Springs   |",
            "  | Carrionclay   |   | +------+  +------+ |   | (Dwarven Forge  |",
            "  | C1 Market     |   | |S5/S6 |  |S4    | |   |  & Broken       |",
            "  | C2 Dragonnels |   | |Tower #==#Chapel| |   |  Dragonlance)   |",
            "  | C3 Cmd Tent   |   | +------+  +--+---+ |   +-----------------+",
            "  | C4 Stockade   |   |    |         |     |",
            "  +---------------+   | +--+---+  +--+---+ |",
            "                      | |S3    |  |S2    | |",
            "                      | |Barrk.|==|Court | |",
            "                      | +------+  +--#---+ |",
            "                      |         S1 Gate    |",
            "                      +--------------------+",
            "Legend: === Causeway/Hall  # Gate  S1-S6 Fortress  C1-C4 Camp",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — Shadow of the Dragon Queen (Levels 9-10)
    // =========================================================================
    {
      title: "Shadow of the Dragon Queen",
      order: 6,
      levelRange: "9-10",
      location: "Kalaman Surrounds",
      description:
        "Within the sunken pre-Cataclysm ruins of Onyari—the City of Lost Names—the Red Dragon Army and Lord Soth are preparing to awaken an ancient Istarian Flying Citadel fueled by the stolen Cataclysmic Fire. Racing against time, the heroes infiltrate Wind's End, dismantle Dragon Army command posts, reforge a legendary Dragonlance in the flooded Temple of Paladine, and witness the terrifying liftoff of the Bastion of Takhisis as it turns toward Kalaman.",
      sections: [
        {
          id: "dsotdq-ch6-s1",
          kind: "read-aloud",
          title: "Scene: The City of Lost Names",
          text: "Crumbling white marble spires jut like broken teeth from a mist-filled crater miles wide. Canals of black, stagnant water reflect the crimson banners draped across shattered colonnades. At the city's dead center looms a titanic obsidian ziggurat—the Bastion of Takhisis—wrapped in crackling arcs of violet-orange fire as the earth itself groans beneath its foundations.",
        },
        {
          id: "dsotdq-ch6-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Race Against Liftoff & Milestones",
          text: "Levels: 9–10. Onyari is an open, multi-district ruin crawling with Dragon Army troops, draconians, and Soth's undead. Use a visible Tension Clock (e.g., 6 segments until the Flying Citadel launches) so every short rest or loud alarm heightens urgency.\n\nPrimary Objectives:\n1. Establish a foothold at Wind's End and disrupt Dragon Army spellcasters (mage Lohezet and priest Belephaion) at the Occupied Mansion.\n2. Explore Wakenreth or the Threshold of the Heavens to learn how the Cataclysmic Fire binds the citadel's flight.\n3. Reach the flooded Temple of Paladine to reforge the broken Dragonlance (essential for facing chromatic dragons in Chapter 7).\n\nMilestones: Advance to level 10 upon reforging the Dragonlance and surviving the liftoff of the Flying Citadel as the city fractures around the heroes.",
        },
        {
          id: "dsotdq-ch6-s3",
          kind: "handout",
          title: "Handout: Translation of the Three Obelisks of Onyari",
          text: "Deciphered from weathered Istarian glyphs along the outer plaza:\n\n'When the pride of Istar challenged the heavens, the Three Towers of Balance fell silent. Only beneath the flooded dome of the Platinum Dragon does the silver forge still sleep—awaiting hands untainted by tyranny to bind star-metal to oak. Beware the central Bastion: should Cataclysmic Fire touch its heart, the stone shall tear free of Krynn and rain ruin upon the plains.'",
        },
        {
          id: "dsotdq-ch6-s4",
          kind: "dm-notes",
          title: "Outer Districts — Wind's End, Occupied Mansion & Wakenreth",
          text: "- Area O1 (Wind's End Landing): High marble terrace used as a dragonnel staging ground (3 dragonnels, 4 Baaz, 1 Sivak spotter). Stealthy heroes can slip into the lower canals or sabotage the signal lanterns.\n- Area O2 (The Occupied Mansion): Former noble villa turned forward command by Black Robe mage Lohezet and Dragon Army priest Belephaion (backed by 2 Aurak Draconians). Defeating them yields a Wand of Fireballs (or Spell Scroll of Greater Restoration), 400 gp in Istarian relics, and schematics of the Flying Citadel's lower sublevels (granting advantage on stealth/navigation checks inside the citadel in Chapter 7).\n- Area O3 (Wakenreth Crypts): Shadow-choked funerary halls patrolled by Lord Soth's skeletal knights and wraiths. Investigating the inscriptions (History or Arcana DC 15) reveals that the citadel's flight helm is controlled from the upper sanctum and anchored by the Mourning Flame brazier.",
        },
        {
          id: "dsotdq-ch6-s5",
          kind: "dm-notes",
          title: "Temple of Paladine & Reforging the Dragonlance (Area O4)",
          text: "Located in the flooded western quarter, the Temple of Paladine stands half-submerged in crystal-clear spring water that repels undead.\n- Guardian Trial: A celestial guardian (or radiant animated armor of Paladine) tests the party's resolve—not to the death, but to verify their courage and mercy (DC 15 Persuasion/Religion or surviving 3 rounds of honorable combat without cruelty).\n- The Silver Forge: Placing the broken star-metal lance head from Chapter 5 (or a recovered Solamnic lance) upon the sunken anvil ignites a pillar of silver fire, reforging a true **Dragonlance** (+3 magic weapon, deals an extra 3d6 force damage to dragons, and lets an ally within 30 ft. make a reaction weapon attack when wielded against a dragon).\n- Threshold of the Heavens (Area O5): A cracked floating spire overlooking the central plaza. Climbing it (Athletics DC 14) gives a clear line of sight to the Bastion of Takhisis—and a desperate launching point when the citadel begins to rise.",
        },
        {
          id: "dsotdq-ch6-s6",
          kind: "dm-notes",
          title: "Climax — Awakening of the Flying Citadel",
          text: "When the Tension Clock fills—or as the party exits the Temple of Paladine—the ground splits open! Violet-orange Cataclysmic Fire erupts from the Bastion of Takhisis (Area O6). Lord Soth stands atop the obsidian ramparts while Highmaster Kansaldi Fire-Eyes directs a flight of red dragonnels and draconians.\n- Earthquake Escape: Falling masonry forces a DC 15 Dex save (3d6 bludgeoning, half on success) as the central citadel tears free of the crater and ascends 500 feet into the storm clouds, turning south-southwest straight toward Kalaman.\n- Rearguard Clash: A Young Red Dragon (or Death Dragon) swoops down to cover the citadel's ascent, giving the party an exhilarating first chance to test their newly reforged Dragonlance!\n- Transition to Chapter 7: Using captured dragonnels from Wind's End or racing back to Kalaman's outskirts ahead of the slow-moving fortress, the heroes prepare for the ultimate battle for Kalaman.",
        },
        {
          id: "dsotdq-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — City of Lost Names (Onyari Districts)",
          text: [
            "        N        CITY OF LOST NAMES — ONYARI              ~ = Canals",
            "        ^                                                 * = Obelisk",
            "               [O1 Wind's End Landing (Dragonnels)]",
            "                               |",
            "   +-----------------+   ~~~~~===~~~~~   +-------------------+",
            "   | O4 Flooded      |   ~           ~   | O2 Occupied       |",
            "   | Temple of       |~~~+    [*]    +~~~| Mansion           |",
            "   | Paladine        |   ~           ~   | (Lohezet &        |",
            "   | (Dragonlance!)  |   +-----+-----+   |  Belephaion)      |",
            "   +--------+--------+         |         +---------+---------+",
            "            |            +-----+-----+             |",
            "            |            | O6 BASTION|             |",
            "         [*]~            | OF        |             ~[*]",
            "            |            | TAKHISIS  |             |",
            "   +--------+--------+   | (Flying   |   +---------+---------+",
            "   | O5 Threshold    |===|  Citadel) |===| O3 Wakenreth      |",
            "   | of the Heavens  |   +-----------+   | Shadow Crypts     |",
            "   +-----------------+                   +-------------------+",
            "Legend: === Stone Bridge  ~ Flooded Canals  * Three Obelisks  O1-O6",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — Flames of War (Levels 10-11)
    // =========================================================================
    {
      title: "Flames of War",
      order: 7,
      levelRange: "10-11",
      location: "Kalaman",
      description:
        "The Flying Citadel looms over Kalaman like a falling mountain of obsidian and flame while the full might of the Red Dragon Army batters the city gates. After rallying Marshal Vendri and Darrett Highwater through the Fray on Kalaman's walls, the heroes board the airborne Bastion of Takhisis, battle through its draconian war rooms and Lord Soth's undead sanctums, extinguish the Cataclysmic Fire, and confront Dragon Highmaster Kansaldi Fire-Eyes and her red dragon Ignia in a sky-high finale.",
      sections: [
        {
          id: "dsotdq-ch7-s1",
          kind: "read-aloud",
          title: "Scene: Shadow Over the Harbor",
          text: "Noon turns to twilight as the Flying Citadel glides across Kalaman's harbor, blotting out the sun. Flaming boulders rain onto the outer walls while thousands of crimson banners surge across the plains below. Beside you on the battlements, Darrett Highwater raises his battered shield and shouts over the roar of dragon wings: 'If that fortress reaches the inner keep, Kalaman falls! Someone has to bring it down!'",
        },
        {
          id: "dsotdq-ch7-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Siege of Kalaman & Boarding the Citadel",
          text: "Levels: 10–11. The finale unfolds in two high-octane acts: defending Kalaman's walls long enough to launch a strike, and infiltrating the Flying Citadel to crash or disable it before it levels the city.\n\nAct 1 — Siege of Kalaman (Fray at the Gates):\n- Use the Fray perimeter (2d6 damage per turn at tier 3; DC 15 saves for falling siege rubble and dragon strafing runs).\n- Darrett Highwater (now a full Knight of Solamnia) and Marshal Vendri hold the breach while the party breaks an enemy siege tower led by a Sivak commander and 2 Aurak Draconians.\n- Boarding Options: Fly up on captured dragonnels from Onyari, ride Solamnic gryphon/pegasus allies if earned, or launch via Tatina Rookledust's upgraded Gnomeflinger (DC 14 Dex save to land cleanly on the lower battlements without taking 3d6 bludgeoning).\n\nMilestone: Advance to level 11 once the party secures a foothold inside the Flying Citadel's upper sublevels.",
        },
        {
          id: "dsotdq-ch7-s3",
          kind: "handout",
          title: "Handout: Flying Citadel Sabotage Brief",
          text: "Compiled from Lohezet's captured schematics and Sarlamir's warnings:\n\n1. Lower Sublevels (S10–S18): Guarded by draconian strike teams and Soth's burial vaults. Watch for the Draconian War Room (S18) overlooking the main assault.\n2. The Mourning Sanctum (S23): Houses the brazier of Cataclysmic Fire powering the citadel's lift and animating undead. Disrupting or extinguishing the flame strips the fortress of its dark aura and forces an emergency descent.\n3. The Command Center (S25): Holds the Flying Citadel Helm at the pinnacle. Seizing the helm—or slaying Highmaster Kansaldi Fire-Eyes—turns the fortress away from Kalaman and breaks the Red Dragon Army's morale.",
        },
        {
          id: "dsotdq-ch7-s4",
          kind: "dm-notes",
          title: "Flying Citadel Sublevels — War Room & Ruined Hall (Areas S1–S21)",
          text: "- Area S1 (Landing Battlements): Swept by gale-force winds (ranged weapon attacks beyond 60 ft. have disadvantage). Guarded by 4 Baaz and 2 Kapak archers.\n- Area S10 (Burial Vaults): Frost-rimmed crypt corridors patrolled by skeletal knights and a Death Dragon hatchling (or wraith pack). A hidden reliquary (Investigation DC 16) holds 2 potions of superior healing and a Scroll of Mass Cure Wounds.\n- Area S18 (Draconian War Room): A 30x40 ft. tactical hall dominated by a carved relief map of Kalaman. Two Sivak Draconians and an Aurak Draconian coordinate siege signals here. Interrupting their magical signal braziers halts artillery fire on Kalaman's harbor.\n- Area S21 (Ruined Hall): A shattered colonnade whose east wall opens onto a sheer 600-ft. drop over the burning city, leading straight into the glowing core of the Mourning Sanctum.",
        },
        {
          id: "dsotdq-ch7-s5",
          kind: "dm-notes",
          title: "Tower of Caradoc & The Mourning Sanctum (Areas S22–S23)",
          text: "- Area S22 (Tower of Caradoc): Lord Soth's ghostly seneschal, Caradoc, lurks in the upper spire, attempting to possess a weakened party member (Cha save DC 15) and hurl them from the parapet.\n- Area S23 (The Mourning Sanctum): The beating heart of the Flying Citadel. A 15-ft. brazier roars with violet-orange Cataclysmic Fire, radiating necrotic heat (creatures starting their turn within 15 ft. make a DC 15 Con save or take 2d8 necrotic/fire damage).\n- Lord Soth's Bargain Ends: Lord Soth himself appears briefly at the edge of the flame—or sends a Greater Death Dragon / undead champion—depending on whether you want a dramatic parley or pitched battle. Remember: Soth serves his own dark pride, not Takhisis. If the heroes shatter the three obsidian focus crystals around the brazier (AC 16, 40 HP each) or use dispel magic (DC 17) / divine radiant power to quench the Cataclysmic Fire, Soth coldly withdraws into the mist, leaving Kansaldi to her fate as the citadel begins to shudder and lose altitude!",
        },
        {
          id: "dsotdq-ch7-s6",
          kind: "dm-notes",
          title: "Final Boss — Kansaldi Fire-Eyes & Ignia (Area S25)",
          text: "Atop the storm-lashed pinnacle (Area S25, Command Center & Flying Citadel Helm), Dragon Highmaster **Kansaldi Fire-Eyes** stands beside the obsidian helm with her bonded Red Dragon, **Ignia** (Adult or Young-Adult Red Dragon tuned to party strength).\n- Boss Tactics:\n  * Kansaldi commands the battlefield with fiery aura strikes, tactical orders that grant nearby draconians reaction attacks, and aggressive focus on whoever wields the Dragonlance.\n  * Ignia strafes the open terrace with Fire Breath (DC 17–18 Dex save), using Wing Attack to threaten knockbacks toward the parapet edge (DC 15 Dex save to catch the ledge).\n  * Environmental Drama: Every round after the Mourning Sanctum is disrupted, the citadel tilts 10 degrees—loose debris creates shifting difficult terrain and forces dramatic footing checks.\n- Victory & Epilogue: Slaying Kansaldi and driving off or slaying Ignia lets a spellcaster attune to the Flying Citadel Helm (or lets the sabotaged fortress crash harmlessly into the sea beyond Kalaman's harbor). The Red Dragon Army's siege shatters in disarray. Kalaman stands free, Darrett raises Becklin's banner over the victorious ramparts, and the heroes are hailed as champions of the War of the Lance!",
        },
        {
          id: "dsotdq-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — The Flying Citadel (Bastion of Takhisis)",
          text: [
            "        N        THE FLYING CITADEL (Areas S1-S25)        # = Door",
            "        ^        (600 ft. Above Kalaman Harbor)           = = Stairs",
            "    +-----------------------+       +----------------------+",
            "    | S25 COMMAND CENTER    |       | S22 Tower of Caradoc |",
            "    | (Flying Citadel Helm  |=======| (Ghostly Seneschal)  |",
            "    |  Kansaldi & Ignia!)   |       +----------+-----------+",
            "    +-----------+-----------+                  |",
            "                | (Upper Ramp)                 |",
            "    +-----------+-----------+       +----------+-----------+",
            "    | S23 MOURNING SANCTUM  #=======# S21 Ruined Hall      |",
            "    |   [Cataclysmic Fire]  |       | (Open East Drop!)    |",
            "    |   (3 Focus Crystals)  |       +----------+-----------+",
            "    +-----------------------+                  |",
            "                                    +----------+-----------+",
            "    +-----------------------+       | S18 Draconian        |",
            "    | S10 Burial Vaults     #=======# War Room (Kalaman    |",
            "    | (Skeletal Knights)    |       | Relief Map)          |",
            "    +-----------+-----------+       +----------+-----------+",
            "                |                              |",
            "         +------+------------------------------+------+",
            "         | S1 Landing Battlements (High Winds / Fray) |",
            "         +--------------------------------------------+",
            "Legend: === Stairs/Bridge  # Heavy Door  S1-S25 Citadel Areas",
          ].join("\n"),
        },
      ],
    },
  ];
}
