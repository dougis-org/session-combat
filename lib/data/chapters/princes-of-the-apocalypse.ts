import type { TemplateChapter } from "../../types";

/**
 * Full 5-chapter DM guide structure for Princes of the Apocalypse (PotA).
 * Preserves exact canonical order (1-5), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function potaChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Rise of Elemental Evil (Levels 3-5)
    // =========================================================================
    {
      title: "Rise of Elemental Evil",
      order: 1,
      levelRange: "3-5",
      location: "Red Larch, Dessarin Valley",
      description:
        "Freak storms, unseasonal heatwaves, and earth tremors unsettle the Dessarin Valley just as a diplomatic delegation from Mirabar vanishes along the Long Road. Based in the quarry town of Red Larch, the party uncovers a secret council of town elders manipulated by a Black Earth priest beneath a collapsed sinkhole, then follows early elemental leads into the surrounding hills.",
      sections: [
        {
          id: "pota-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Unnatural Weather Over Red Larch",
          text: "Dry gale-force gusts whip red quarry dust down the Long Road as you crest the rise into Red Larch. Overhead, bruised thunderheads boil in a motionless ring despite the scorching midday air, while townsfolk hurry indoors and whisper about a missing caravan from Mirabar and fresh cracks splitting the flagstones by the town square.",
        },
        {
          id: "pota-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Campaign Hooks & Milestones",
          text: "Starting Level: 3 (if starting at level 1, run local Red Larch side-treks like Lance Rock or Bear & Bows before the sinkhole opens). Core Hook: A diplomatic delegation from Mirabar traveling south toward Waterdeep vanished between Beliard and Red Larch. Faction patrons (Harpers, Order of the Gauntlet, Emerald Enclave, Lords' Alliance, or Zhentarim) each want different delegates or cargo recovered:\n- Bruldenthar (shield dwarf sage carrying fifty ancient dwarven histories)\n- Teresiel (moon elf druid carrying magical seeds for Goldenfields)\n- Deseyna Norvael (Waterdhavian noblewoman with political dispatches)\n- Rhundorth (Mirabar envoy carrying coded elemental lore)\n\nWeather Omens: Telegraphed elemental anomalies (sudden hail, ash rain, tremors, stifling heat) build dread before the cults reveal themselves.\n\nMilestones: Advance to level 4 upon clearing the Tomb of Moving Stones and resolving the Believers crisis; advance to level 5 after investigating the shallow graves and securing solid leads to the first Haunted Keep.",
        },
        {
          id: "pota-ch1-s3",
          kind: "handout",
          title: "Handout: Missing Mirabar Delegation Notice",
          text: "POSTED BY ORDER OF THE LORDS' ALLIANCE & HARPER AGENTS\n\nOverdue: The Mirabar Diplomatic Caravan (four envoys, twelve guards, two heavy wagons). Last confirmed sighting: departing Beliard southbound on the Dessarin Road twelve days past.\n\nWanted: Reliable scouts to trace the caravan's route through the Sumber Hills. Report any recovered dwarven ledgers, Emerald Enclave seed satchels, or black-stone cult carvings to Constable Harburk Tuthmarillar in Red Larch or Lady Ushien Stormbanner at Summit Hall.",
        },
        {
          id: "pota-ch1-s4",
          kind: "dm-notes",
          title: "Red Larch Town Hub — Key Locations & NPCs",
          text: "Red Larch is a bustling quarrying and caravan crossroads that serves as the party's primary home base:\n- The Swinging Sword Inn: Run by sharp-eyed widow Kaylessa Irkell; best hub for rumors about strange robed strangers buying black stone and missing travelers.\n- The Helm at Highsun: Rowdy tavern run by Garlen Harlathurl; caravan drovers here saw robed monks near the Sumber Hills and river pirates near Womford.\n- Constable Harburk Tuthmarillar: Honest butcher and town constable who suspects the town elders are hiding something but lacks proof.\n- Allfaiths Shrine: Tended by Imdarr Relvaunder (priest of Tempus and Order of the Gauntlet contact) who can heal the party and identify elemental symbols (Religion DC 12).\n- Local Businesses: Waelvur's Wagonworks (Ilmeth Waelvur), Dornen Finestone Quarry (Marlandro Dornen), Mellikho Stoneworks (Albaeri Mellikho), and Gaelkur's Barber & Toolshop.",
        },
        {
          id: "pota-ch1-s5",
          kind: "dm-notes",
          title: "The Believers Conspiracy & The Sinkhole Incident",
          text: "Secret Faction — The Believers: For generations, Red Larch's prominent elders (Albaeri Mellikho, Ilmeth Waelvur, Marlandro Dornen, Rotharr Hatherhand, and elderly carpenter Baragustas Harbuckler) have secretly revered ancient levitating stones in caves beneath town, believing buried 'Delvers' grant Red Larch prosperity. Recently, Black Earth priest Larrakh infiltrated the caves and used earth magic to fake prophecies, coercing the Believers into covering up cult murders and smuggling supplies.\n\nInciting Event: A wagon collapses into a sudden 20-foot-deep sinkhole in the middle of town, swallowing bystanders and exposing a rough-hewn tunnel. Elders Albaeri and Ilmeth aggressively try to seal the pit immediately (Insight DC 13 reveals panic and guilt), creating urgency for the party to descend before they bury the evidence.",
        },
        {
          id: "pota-ch1-s6",
          kind: "dm-notes",
          title: "Tomb of Moving Stones — Entry & Moving Stones (T1–T5)",
          text: "- Area T1 (Sinkhole & Collapsed Passage): Climbing down requires Athletics DC 10 or rope. Rescuing trapped town youths earns Constable Harburk's immediate trust.\n- Area T2 (Elder's Vigil): Baragustas Harbuckler sits on a wooden stool guarding the tunnel mouth with a lantern. He is not violent; Persuasion or Intimidation (DC 12) makes him confess that the elders meet below to read the 'signs of the Delvers,' though he genuinely fears angering the stones.\n- Area T3–T4 (Chamber of Moving Stones & Delver Alcoves): A wide cavern holding stone biers with ancient dwarven skeletons and heavy boulders that subtly drift and scrape across the floor. Investigation or Arcana (DC 14) reveals faint elemental earth transmutation residue rather than ancestral ghosts—and drag marks showing recent manipulation.\n- Area T5 (Bringers of Woe Barracks): Three thugs wearing crude stone masks (the Believers' hired muscle, nicknamed the Bringers of Woe) guard the inner passage; they fight recklessly unless offered a chance to flee.",
        },
        {
          id: "pota-ch1-s7",
          kind: "dm-notes",
          title: "Tomb of Moving Stones — Larrakh's Sanctum & Aftermath (T6–T9)",
          text: "- Area T6 (Rotating Stone Pillars): A narrow chamber with tall stone monoliths that grind shut if a concealed floor pressure plate is tripped (Perception DC 14 to spot; Thieves' Tools DC 14 to jam; Dex save DC 13 or 2d6 bludgeoning).\n- Area T7–T8 (Larrakh's Sanctum & Shrine): Larrakh, a zealous Black Earth priest clad in slate-gray robes and stone armor, presides over a crude triangle-and-line earth altar alongside two stone-masked cultists. Tactics: Larrakh opens with *Shatter* to drop stalactites and uses *Mold Earth* / stone cover to split melee fighters. On his body: a black-stone amulet and coded instructions ordering him to watch Red Larch for interference with the Sacred Stone Monastery.\n- Area T9 (Secret Exit to Mellikho Quarry): Connects directly to Albaeri Mellikho's stone yard—irrefutable proof of elder complicity.\n- Political Fallout: Exposing the Believers to Constable Harburk triggers a tense town tribunal. Sparing repentant elders like Baragustas while arresting ringleaders keeps Red Larch stable and cements the town as a loyal base.",
        },
        {
          id: "pota-ch1-s8",
          kind: "dm-notes",
          title: "Early Valley Leads — Shallow Graves & Lance Rock",
          text: "Once Larrakh is defeated, point the party toward the wider Sumber Hills:\n- The Shallow Graves (North of Red Larch): Four freshly dug graves beside the road hold slain cultists—one each in air, earth, fire, and water regalia—plus a dead Mirabar guard. Medicine or Investigation (DC 13) shows the four cults fought over the Mirabar captives before splitting them up. Tracks lead east toward Feathergale Spire and northeast toward Beliard and Rivergard Keep.\n- Optional Side Trek — Lance Rock: A quirky necromancer named Oreioth lurks in a cave near a tall stone monolith, raising zombies to test a dark 'Eye' emblem he found. Clearing it grants an early clue to the Elder Elemental Eye without derailing the main plot.",
        },
        {
          id: "pota-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Red Larch & Tomb of Moving Stones",
          text: [
            "        N           RED LARCH (Surface)             # = Door / Arch",
            "        ^                                           = = Stairs / Climb",
            "   +----------+   +--------------+   +----------+   O = Sinkhole",
            "   | Swinging |   |  Town Square |   | Allfaiths|   * = Earth Altar",
            "   | Sword Inn|---|  [O] Sinkhole|---|  Shrine  |",
            "   +----------+   +------+-------+   +----------+   Mellikho Quarry",
            "                         | (20ft down)                    |",
            "   ======================+================================+===",
            "                 TOMB OF MOVING STONES (Subterranean)     =",
            "                                                     +----+----+",
            "   +------------+     +---------------+     +--------+ T9 Exit |",
            "   | T1 Entry   |     | T3-T4 Moving  |     | T6     # Quarry  |",
            "   | (Sinkhole) #-----# Stones Cavern #-----# Pillar +---------+",
            "   +-----+------+     | (Delver Biers)|     | Trap   |",
            "         |            +-------+-------+     +---#----+",
            "   +-----+------+             |                 |",
            "   | T2 Elder's |     +-------+-------+     +---+--------+",
            "   | Vigil      |     | T5 Bringers   |     | T7-T8      |",
            "   |(Baragustas)|     | of Woe Guards #-----# Larrakh's  |",
            "   +------------+     +---------------+     | Sanctum [*] |",
            "                                            +------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Dessarin Valley (Levels 5-7)
    // =========================================================================
    {
      title: "The Dessarin Valley",
      order: 2,
      levelRange: "5-7",
      location: "Dessarin Valley",
      description:
        "Following the Mirabar Delegation's cold trail across Beliard, Womford, and Summit Hall, the heroes confront the first two surface outposts of Elemental Evil: the aristocratic aerial knights of Feathergale Spire and the river-raiding mercenaries of Rivergard Keep.",
      sections: [
        {
          id: "pota-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Across the Storm-Tossed Sumber Hills",
          text: "Beyond Red Larch, the Dessarin Valley opens into windswept ridges, winding riverbanks, and fog-choked canyons. Far to the east, a slender white spire pierces the low clouds above a howling gorge, while along the muddy riverfront a squat stone castle flies unfamiliar teal-and-black banners above moored raiding keelboats.",
        },
        {
          id: "pota-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Sandbox Pacing & Milestones",
          text: "Sandbox Design: Chapter 2 opens the Dessarin Valley. The party can investigate settlements in any order and tackle Feathergale Spire (Air, recommended first) and Rivergard Keep (Water) in either sequence. Both outposts maintain plausible surface covers—wealthy sky-hunters and river-toll mercenaries—rewarding social infiltration before blades are drawn.\n\nConnecting the Clues: Every settlement and keep drops breadcrumbs pointing both sideways (to the other three Haunted Keeps) and downward (to the subterranean temples beneath Tyar-Besil).\n\nMilestones: Advance to level 6 after uncovering and clearing the first Haunted Keep (Feathergale Spire or Rivergard Keep); advance to level 7 after clearing the second keep and discovering the subterranean passage beneath it.",
        },
        {
          id: "pota-ch2-s3",
          kind: "handout",
          title: "Handout: Regional Leads & Delegation Trail",
          text: "Compiled Field Notes from the Dessarin Road:\n1. Beliard: Cattle drovers at the Watchful Knight saw the Mirabar wagons turn south toward the Sumber Hills—shadowed by hooded riders on horseback and strange vultures overhead.\n2. Womford: River traders report black-armored keelboats demanding 'river tolls' from Rivergard Keep. A local bookseller recently bought three rare dwarven histories from a blue-skinned river captain.\n3. Summit Hall: The Knights of Samular recovered the body of a Mirabar guard bearing scorched wounds and a torn banner of a red flame—buried near the hills east of the river.",
        },
        {
          id: "pota-ch2-s4",
          kind: "dm-notes",
          title: "Dessarin Valley Settlements — Beliard, Womford & Summit Hall",
          text: "- Beliard: Bustling livestock town governed by Townmaster Halrud Ponden. At the Watchful Knight inn, stablehands confirm the Mirabar delegation stayed here before heading south, and warn of increased cult patrols near the Sumber Hills.\n- Womford: Small river-crossing village on the Dessarin. Local smiths and bargemen live in fear of raiders from Rivergard Keep. If the party visits the docks, they may spot Shoalar Quanderil (a jovial water genasi sorcerer and Crushing Wave officer) unloading stolen Mirabar books; confronting or trailing him leads straight to Rivergard Keep.\n- Summit Hall: Fortified chapterhouse of the Knights of Samular (paladins of Tyr) led by Lady Ushien Stormbanner. She shares intelligence on the missing delegation, offers sanctuary/healing, and warns that her scouts spotted giant vultures circling Feathergale Spire and unnatural smoke rising from Scarlet Moon Hall.",
        },
        {
          id: "pota-ch2-s5",
          kind: "dm-notes",
          title: "Feathergale Spire — Approach, Feast & Manticore Hunt (FS1–FS4)",
          text: "Cover Story: The Cult of the Howling Hatred poses as the 'Feathergale Society,' an exclusive Waterdhavian flying-mount hunting club.\n- FS1 (Drawbridge & Gatehouse): Guarded by Savra Belabranta, a sincere, idealistic young knight who genuinely believes in the Society's camaraderie. Good roleplay or Persuasion (DC 14) later can sway Savra to question Thurl Merosska and even defect.\n- FS2 (Ground Stables & Storage): Houses giant vultures and hippogriffs tended by mute initiates.\n- FS3–FS4 (Great Hall & Banquet): Commander Thurl Merosska—a charismatic, disgraced Waterdhavian noble secretly devoted to Air Prophet Aerisi Kalinoth—invites the party to a lavish feast. During dinner, a lookout shouts that a manticore has been spotted over the Sighing Valley! Thurl offers hippogriffs to join the hunt.\n- Social Clues: Insight (DC 15) during the feast reveals the knights' disturbing contempt for 'ground-dwellers' and hints of a hidden 'goddess of the sky' below the gorge.",
        },
        {
          id: "pota-ch2-s6",
          kind: "dm-notes",
          title: "Feathergale Spire — Upper Floors, Aviary & Pinnacle (FS5–FS9)",
          text: "- FS5–FS6 (Living Quarters & Kitchens): Searching Thurl's desk (Investigation DC 14) uncovers correspondence from 'Aerisi' ordering him to watch for Waterdhavian spies and send promising recruits down into the Sighing Valley.\n- FS7 (Trophy Room): Displays manticore hides, silvered lances, and a spyglass trained on the knolls and nearby keeps.\n- FS8 (The Aviary): Open-air upper deck where six Feathergale Knights can mount giant vultures in 1 round if an alarm sounds.\n- FS9 (Sky Pinnacle): Exposed stone terrace 100 ft. above the canyon floor. Tactics: Thurl Merosska and his hurricane monks fight on the narrow parapet, using *Gust of Wind* and shove attacks to hurl foes off the cliff. Keep fall-rescue options (hippogriff grabs, ledges, *Feather Fall*) in mind.\n- Descent Clue: From the pinnacle, the party spots the Knifepoint Gully cave mouth at the bottom of the Sighing Valley—the hidden entrance to the Temple of the Howling Hatred.",
        },
        {
          id: "pota-ch2-s7",
          kind: "dm-notes",
          title: "Rivergard Keep — Outer Ward, Great Hall & Barracks (R1–R15)",
          text: "Cover Story: The Cult of the Crushing Wave operates Rivergard Keep as a frontier mercenary garrison collecting 'protection tolls' along the Dessarin River.\n- R1–R5 (Gatehouse, Curtain Wall & Courtyard): Guarded by reavers in shark-hide armor and crossbows. Visitors claiming to seek mercenary work can bluff their way inside (Deception DC 14).\n- R6–R10 (Keep Ground Floor & Great Hall): Rowdy mercenaries, bandits, and fathomers (serpent-form water cultists) carouse around long tables. Listening in (Perception DC 13) reveals talk of 'Gar's rising tide' and captives hauled through the water gate.\n- R11–R15 (Upper Barracks, Armory & Chapel): The chapel's shattered altar has been flooded and dedicated to Olhydra; a secret hatch behind the cistern (Investigation DC 15) drops toward the water tunnels. Shoalar Quanderil quarters nearby if not already defeated in Womford.",
        },
        {
          id: "pota-ch2-s8",
          kind: "dm-notes",
          title: "Rivergard Keep — Jolliver Grimjaw & Hidden Water Docks (R16–R22)",
          text: "- R16–R18 (Castellan's Hall & Private Quarters): Castellan Jolliver Grimjaw—a burly, scarred mercenary leader who is secretly a **wereboar**—commands the keep from a raised dais flanked by two fathomers and bugbear enforcers. Tactics: Grimjaw fights in human form until bloodied, then shifts into hybrid wereboar form to charge and knock heroes prone (remember his nonmagical weapon immunity—reward silvered weapons, spells, or tactical grapples).\n- R19–R20 (Dungeons & Plunder Vault): Holds stolen Mirabar cargo, river trade chests, and a terrified barge captain who confirms cultists row chained prisoners underground at night.\n- R21–R22 (Hidden Water Docks): A portcullis-gated sea cave beneath the keep where two cult keelboats sit moored beside a dark subterranean stream. Rowing east along the underground river leads directly into the Temple of the Crushing Wave (Chapter 4).",
        },
        {
          id: "pota-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Dessarin Valley, Feathergale Spire & Rivergard Keep",
          text: [
            "        N           FEATHERGALE SPIRE (Vertical)       # = Door/Gate",
            "        ^           +------------------+               = = Stairs",
            "  DESSARIN VALLEY   | FS9 Sky Pinnacle |               ~ = River/Water",
            "  [Beliard]         +========+=========+               * = Descent",
            "      |             | FS8 Aviary (Roof)|",
            "  [Red Larch]---+   +========+=========+    RIVERGARD KEEP (Plan)",
            "      |         |   | FS5-7 Quarters   |   +-----+-----+~~~~~+",
            "  [Womford]~~[Rivergard]     & Trophy  |   |R1-5 |R6-10|~~~~~|",
            "      |       Keep  +========+=========+   |Gate #Great|~~~~~|",
            "  [Summit Hall]     | FS3-4 Great Hall |   |Yard |Hall |~~~~~|",
            "                    +========+=========+   +--#--+--#--+~~~~~|",
            "     East ->        | FS1-2 Bridge &   |   |R11-15  |R16-18  |",
            "  [Feathergale]     | Stables (Savra)  |   |Barracks#Grimjaw |",
            "   Spire [*]        +------------------+   +--------+---#----+",
            "   (Knifepoint Gully -> Air Temple)        |R19-20  |R21-22 *|",
            "                                           |Cells   #Water   |",
            "  * = Subterranean route to Tyar-Besil     +--------+Docks ~~+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Secret of the Sumber Hills (Levels 7-10)
    // =========================================================================
    {
      title: "Secret of the Sumber Hills",
      order: 3,
      levelRange: "7-10",
      location: "Sacred Stone Monastery, Haunted Keep",
      description:
        "Deep in the rugged Sumber Hills, the heroes infiltrate the two deadlier surface strongholds: the austere Black Earth compound of Sacred Stone Monastery and the smoke-shrouded Eternal Flame festival at Scarlet Moon Hall. Rescuing Mirabar scholar Bruldenthar unveils the lost dwarven city of Tyar-Besil waiting beneath all four keeps.",
      sections: [
        {
          id: "pota-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Ash and Stone in the Sumber Hills",
          text: "Craggy ridges close around the narrow canyon trails of the Sumber Hills. To the north, a windowless basalt monastery clings to a sheer cliffside in eerie silence; miles to the south, a pillar of greasy black smoke curls above a hilltop ring of standing stones where dozens of tents encircle a towering wooden effigy.",
        },
        {
          id: "pota-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Escalation & Milestones",
          text: "Rising Stakes: By Chapter 3, the cults know meddlers are disrupting their operations. Sacred Stone Monastery (Earth) and Scarlet Moon Hall (Fire) are far better defended and more overtly sinister than the first two keeps. Encourage scouting, disguises (stolen cult robes/masks), and exploiting the bitter rivalry between the Earth and Fire cults.\n\nKey Plot Reveal: Rescuing shield dwarf scholar Bruldenthar from Sacred Stone Monastery reveals that all four Haunted Keeps sit atop the buried ancient dwarven city of **Tyar-Besil**, where the four elemental prophets have built interconnected temples.\n\nMilestones: Advance to level 8 after clearing Sacred Stone Monastery and rescuing Bruldenthar; advance to level 9 after disrupting the Rite of the Wicker Giant at Scarlet Moon Hall; advance to level 10 upon entering Tyar-Besil.",
        },
        {
          id: "pota-ch3-s3",
          kind: "dm-notes",
          title: "Sacred Stone Monastery — Courtyard, Cloisters & Dojo (M1–M12)",
          text: "Cover Story: The Cult of the Black Earth poses as the reclusive 'Sacred Stone Order,' bronze-masked ascetic monks who take vows of silence.\n- M1–M4 (Entry Gate & Stone Gardens): Four gargoyles perch motionless on the roofline (Perception DC 16 to distinguish from statues). A bronze-masked monk answers the gate and politely refuses entry unless the party claims to seek enlightenment or carries Larrakh's earth token.\n- M5–M8 (Cloisters, Kitchens & Distillery): Monks brew bitter lichen spirits and train in silent corridors. Stepping off the flagstones in the meditation garden disturbs buried duergar scouts or earth-cult sentries.\n- M9–M12 (Great Dojo & Hellenrae's Quarters): **Abbess Hellenrae**—a blind, ruthlessly disciplined Black Earth monk—drills six initiates in the central stone dojo. Tactics: Hellenrae uses blindsight, Stunning Strike, and deflects missiles while her monks flank and grapple spellcasters. She refuses to surrender, fighting to prove the supremacy of stone.",
        },
        {
          id: "pota-ch3-s4",
          kind: "dm-notes",
          title: "Sacred Stone Monastery — Qarbo, Renwick & Mines (M13–M28)",
          text: "- M13–M16 (Inner Shrine & Qarbo's Study): **Qarbo**, a ruthless Black Earth priest, oversees interrogations and correspondence with Prophet Marlos Urnrayle. He carries keys to the prison cells and a ledger listing the other Mirabar delegates sent deeper below.\n- M17–M20 (Prison Block & Bruldenthar): **Bruldenthar** (shield dwarf sage from Mirabar) is locked in cell M19 alongside battered caravan guards. Freeing him yields vital lore on Tyar-Besil and the elemental weapons.\n- M21–M24 (Eastern Catacombs & Renwick Caradoon): Behind a sealed stone door lurks **Renwick Caradoon**, an ancient, eccentric **lich** who was once a hero of the Knights of Samular. He despises the earth cultists for disturbing his solitude! If approached respectfully (Persuasion DC 14 or invoking Samular), Renwick provides intelligence on the lower mines, refuses to fight the party, and may gift a potent magic item (like an amulet of health or protective scroll).\n- M25–M28 (Subterranean Mines & Umber Hulk Pit): Captive laborers hack black stone under duergar and cult overseers; a chained **umber hulk** guards the deep shaft descending directly into the Temple of the Black Earth.",
        },
        {
          id: "pota-ch3-s5",
          kind: "dm-notes",
          title: "Scarlet Moon Hall — Druidic Festival & Outer Camp (S1–S2)",
          text: "Cover Story: The Cult of the Eternal Flame masquerades as the 'Circle of the Scarlet Moon,' hosting a grand seasonal festival promising to heal the Dessarin Valley's erratic weather through the 'Rite of the Wicker Giant.'\n- S1 (Hillside Encampment): Dozens of tents hold genuine, gullible druids and idealistic wanderers mixed with disguised Eternal Flame cultists, mercenaries, and disguised hell hounds. Nature or Religion (DC 14) reveals that the runes painted around the camp are corrupted Ignan summoning sigils—not true druidic magic.\n- Investigating the Fraud: Talking to suspicious pilgrims (Insight DC 13) uncovers that anyone who questioned the inner circle vanished into the central tower. Warning the honest druids before the ritual turns them into allies who evacuate civilians when the trap springs.",
        },
        {
          id: "pota-ch3-s6",
          kind: "dm-notes",
          title: "Scarlet Moon Hall — The Wicker Giant & Tower Sanctum (S3–S6)",
          text: "- S2 (The Wicker Giant Courtyard): A 40-foot-tall wooden effigy stuffed with pitch and sacrificial captives dominates the hilltop. When the 'Rite' begins, Eternal Flame priests ignite the effigy—not to heal the land, but to sacrifice the naive druids and summon a raging **fire elemental** and magmin swarm.\n- S3–S5 (Scarlet Moon Tower — Lower to Upper Floors): A crumbling stone watchtower reinforced with iron scaffolding, guarded by eternal flame priests, flamewrath spellcasters, and red-armored guards. Sooty stairs spiral past an alchemical forge crafting incendiary flasks.\n- S6 (Tower Roof — Elizar Dryflagon): **Elizar Dryflagon**, a gnarled, smiling ex-druid corrupted by Imix, directs the ritual from the tower summit with his enchanted pipe (which summons **smoke mephits** as a bonus action) and a guard of fire-cult fanatics. Tactics: Elizar stays behind stone battlements, obscuring sightlines with smoke while casting *Wall of Fire* and *Heat Metal*.\n- Hidden Descent: Beneath the tower's charred cellar floor, a heat-warped iron trapdoor opens onto a winding volcanic stair descending into the Temple of the Eternal Flame.",
        },
        {
          id: "pota-ch3-s7",
          kind: "handout",
          title: "Handout: Bruldenthar's Recovered Notes on Tyar-Besil",
          text: "Dictated by Bruldenthar of Mirabar upon rescue:\n\n'The four keeps above are merely chimneys over a single buried kingdom—Tyar-Besil, citadel of ancient Besilmer! Before the cults took me, my ledgers mapped four great halls beneath the Sumber Hills. Each cult prophet has claimed a quadrant and wields a forged elemental weapon—Windvane, Drown, Ironfang, and Tinderstrike—drawn from an older, darker drow sanctum deeper still. Do not let them complete their summoning!'",
        },
        {
          id: "pota-ch3-s8",
          kind: "dm-notes",
          title: "Cult Rivalries & Entering Tyar-Besil",
          text: "Faction Dynamics: The four elemental cults are NOT a unified army:\n- Eternal Flame (Fire) and Crushing Wave (Water) despise each other and actively raid each other's patrols.\n- Howling Hatred (Air) and Black Earth (Earth) view each other with icy contempt.\n\nTactical Advantage: Parties wearing captured robes/insignia from one cult can bluff past outer pickets or even provoke skirmishes between rival border patrols inside Tyar-Besil. Every Haunted Keep now provides a confirmed descent point—let the players choose which subterranean temple quadrant to strike first.",
        },
        {
          id: "pota-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Sacred Stone Monastery & Scarlet Moon Hall",
          text: [
            "        N         SACRED STONE MONASTERY             # = Door / Gate",
            "        ^       +----------+----------+--------+     = = Stairs / Shaft",
            "                | M17-20   | M13-16   | M21-24 |     * = Descent",
            "                | Cells    # Qarbo's  # Renwick|     ^ = Wicker Giant",
            "                |(Bruldn.) | Sanctum  | (Lich) |",
            "                +----#-----+----#-----+--------+     SCARLET MOON HALL",
            "                | M5-8     | M9-12    | M25-28 |       . . S1 Tents . .",
            "                | Cloister # Dojo     # Mines  |     .   +----------+   .",
            "                | Kitchen  |(Hellenr.)|UmbrHlk |     .   | S2 [^]   |   .",
            "                +----+-----+----#-----+---*----+     .   | Wicker   |   .",
            "                     |     | M1-4     |  (To Earth   .   | Giant    |   .",
            "                     +-----# Gate &   |   Temple)    .   +----#-----+   .",
            "                           | Garden   |              .   | S3-S6    |   .",
            "                           +----#-----+              .   | Tower *  |   .",
            "                              Entry                  .   |(Elizar)  |   .",
            "                                                     .   +----------+   .",
            "  * = Subterranean stairs down to Tyar-Besil            (To Fire Temple)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Alarums and Excursions (Levels 10-13)
    // =========================================================================
    {
      title: "Alarums and Excursions",
      order: 4,
      levelRange: "10-13",
      location: "Temple of the Elder Eye",
      description:
        "Descending into the ancient dwarven megacity of Tyar-Besil, the heroes wage a four-front subterranean war across the interconnected elemental temples while racing to stop Cult Reprisals and Devastation Orbs unleashed against the towns of the Dessarin Valley above.",
      sections: [
        {
          id: "pota-ch4-s1",
          kind: "read-aloud",
          title: "Scene: The Sunken Halls of Tyar-Besil",
          text: "Colossal dwarven pillars carved with forgotten runes rise into a vaulted cavern ceiling eighty feet overhead. Four grand thoroughfares branch from the ruined plaza: from the west howls a freezing gale, from the north surges the roar of black water, from the east grinds the dust of shifting stone, and from the south rolls a blistering furnace wind.",
        },
        {
          id: "pota-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Cult Reprisals & Devastation Orbs",
          text: "Dual-Front Campaign: As the party dismantles the first one or two temples in Tyar-Besil, the surviving cults stop playing defense and launch **Cult Reprisals** on the surface using **Devastation Orbs**—volatile elemental spheres that unleash 1-mile-wide catastrophes:\n- Air Orb: Catastrophic hurricane winds and lightning.\n- Earth Orb: Localized *Earthquake* leveling stone walls and homes.\n- Fire Orb: Searing heatwave and *Incendiary Cloud* wildfires.\n- Water Orb: Torrential flash-floods drowning river towns.\n\nRunning Reprisals: Hit Womford first (off-screen or as a rescue scene) to prove the orbs are real, then have cult agents smuggle an orb into Red Larch or Beliard so the heroes can intercept it (Investigation/Perception DC 15 to locate the hidden orb before detonation; Arcana DC 18 or immersing/burying in opposing element to defuse).\n\nMilestones: Advance one level (10 -> 11 -> 12 -> 13) for each elemental temple cleared or prophet defeated.",
        },
        {
          id: "pota-ch4-s3",
          kind: "handout",
          title: "Handout: Urgent Dispatch from Summit Hall",
          text: "TO THE HEROES OF RED LARCH — RIDE WITH ALL HASTE\n\nWomford has been half-leveled by a freak cyclone that struck out of a clear sky—survivors saw robed strangers leave a glowing crystal sphere at the mill before fleeing. Our scouts intercepted a second cult courier bearing a pulsing stone orb bound for Red Larch. Intercept the cell before they plant it in the town square!\n\n— Lady Ushien Stormbanner, Knights of Samular",
        },
        {
          id: "pota-ch4-s4",
          kind: "dm-notes",
          title: "Temple of the Howling Hatred — Air Quadrant & Aerisi Kalinoth",
          text: "Layout & Hazards: Soaring vaulted galleries, narrow stone walkways spanning 60-foot chasms, acoustic echo chambers, and wind tunnels that impose disadvantage on ranged attacks.\n- Key Rooms: Sky-bridge checkpoints guarded by kenku scouts, wyvern riders, and air elementals; torture/holding cells containing Mirabar delegate **Deseyna Norvael**; a bound djinni or storm-touched guardian who can be bargained with if freed from cult bindings.\n- Prophet's Sanctum — **Aerisi Kalinoth**: A vain, deluded moon elf wizard who fancies herself an air queen, seated on an alabaster throne surrounded by illusions of courtiers, invisible stalkers, and fanatical hurricane monks. Wields ***Windvane*** (legendary spear of air). Tactics: Aerisi opens with *Chain Lightning* or *Gaseous Form* / *Greater Invisibility*, keeping mobile across the upper balconies while minions push heroes into the chasm. If reduced below half HP and cornered, she flees down the wind shaft toward the Fane of the Eye.",
        },
        {
          id: "pota-ch4-s5",
          kind: "dm-notes",
          title: "Temple of the Crushing Wave — Water Quadrant & Gar Shatterkeel",
          text: "Layout & Hazards: Half-flooded dwarven streets, sunken canal docks, slippery moss-coated flagstones, and dark pools concealing aquatic predators.\n- Key Rooms: Subterranean barge docks connecting up to Rivergard Keep; flooded barracks of sahuagin, lizardfolk, and water cultists; an eerie sacrificial shrine watched by an aboleth or monstrous aquatic guardian; treasure vaults stacked with salvaged river-ship chests.\n- Prophet's Sanctum — **Gar Shatterkeel**: A bitter, storm-scarred human prophet with a massive fused crab-claw arm, wielding ***Drown*** (legendary trident of water). Tactics: Gar fights from a central stone island surrounded by 20-foot-deep freezing water, backed by water elementals and fathomers. He uses *Watery Sphere*, *Tidal Wave*, and his claw grapple to drag armored heroes underwater. If his temple collapses, he dives through the deep drainage sluice toward the Fane of the Eye.",
        },
        {
          id: "pota-ch4-s6",
          kind: "dm-notes",
          title: "Temple of the Black Earth — Earth Quadrant & Marlos Urnrayle",
          text: "Layout & Hazards: Massive hewn basalt pillars, grinding stone portcullises, unstable mud pits, and a towering 40-foot stone idol of Ogrémoch dominating the central nave.\n- Key Rooms: Slave pens holding Mirabar envoy **Rhundorth** and surviving dwarven miners; beast dens housing bulettes and galeb duhr; an armory of black-stone plate; and a gallery of lifelike stone statues—previous intruders petrified by Marlos.\n- Prophet's Sanctum — **Marlos Urnrayle**: A vain, cruel **medusa** transformed by Ogrémoch's blessing, wielding ***Ironfang*** (legendary war pick of earth). Tactics: Marlos uses mirrored pillars and *Earth Tremor* / *Shatter* to control sightlines, forcing Constitution saves against his Petrifying Gaze while earth elementals and Black Earth guards pin characters in place. Keep *Greater Restoration* scrolls or basilisk-oil clues accessible so petrification feels dramatic rather than unfair.",
        },
        {
          id: "pota-ch4-s7",
          kind: "dm-notes",
          title: "Temple of the Eternal Flame — Fire Quadrant & Vanifer",
          text: "Layout & Hazards: Blistering volcanic fissures, lava channels spanned by narrow iron bridges, roaring salamander forges, and choking sulfurous smoke.\n- Key Rooms: Iron-gated prison cells holding Emerald Enclave druid **Teresiel** (and her stolen Goldenfields seeds); industrial weaponsmithies run by azers, salamanders, and fire giants; an efreeti emissary chamber where shrewd diplomacy (Persuasion DC 16) can convince the efreeti to abandon Vanifer rather than die for mortals.\n- Prophet's Sanctum — **Vanifer**: A fiercely ambitious tiefling sorceress and self-styled leader of the prophets, wielding ***Tinderstrike*** (legendary dagger of fire). Tactics: Vanifer fights atop an obsidian dais ringed by lava channels, pairing *Fireball*, *Wall of Fire*, and quickened spells with fire elementals and flamewrath bodyguards. If her forces break, she retreats through the magma-lit descent into the Fane of the Eye.",
        },
        {
          id: "pota-ch4-s8",
          kind: "dm-notes",
          title: "Prophet Flight & Inter-Temple Tunnels",
          text: "Dynamic Dungeon Flow: Tyar-Besil is a true four-quadrant megadungeon linked by ancient dwarven thoroughfares. Cult border checkpoints fortify the tunnels between rival temples—parties can sneak between quadrants or bait rival patrols into fighting each other.\n\nThe Domino Effect: Once the heroes slay one or two prophets in their temples and seize their elemental weapons, the remaining prophets panic and abandon Tyar-Besil entirely, retreating downward into the **Fane of the Eye** and their **Elemental Nodes** to rush the final Archomental summoning rituals. Track which weapons the party already holds—they will need them in Chapter 5!",
        },
        {
          id: "pota-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Tyar-Besil Four-Quadrant Temple Complex",
          text: [
            "        N         TYAR-BESIL (Under Sumber Hills)      # = Gate/Choke",
            "        ^                                              = = Descent",
            "  +-------------------+          +-------------------+ ~ = Water/Lava",
            "  |  HOWLING HATRED   |          |   CRUSHING WAVE   | * = Prophet",
            "  |   (Air Temple)    |          |  (Water Temple)   |",
            "  | [Deseyna] [*Aerisi#==========#~~~Docks~~ [*Gar]  |",
            "  |  Chasms & Bridges |          | Flooded Halls ~~~ |",
            "  +--------+----------+          +----------+--------+",
            "           |                                |",
            "           #      +------------------+      #",
            "           +------#  CENTRAL PLAZA   #------+",
            "                  |  & DWARVEN HUB   |",
            "                  |  [=== To Fane]   |",
            "           +------#   of the Eye     #------+",
            "           #      +------------------+      #",
            "           |                                |",
            "  +--------+----------+          +----------+--------+",
            "  |    BLACK EARTH    |          |   ETERNAL FLAME   |",
            "  |  (Earth Temple)   |          |   (Fire Temple)   |",
            "  | [Rhundorth]       #==========# [Teresiel] Forges |",
            "  | Idol  [*Marlos]   |          | Lava ~~~[*Vanifer]|",
            "  +-------------------+          +-------------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — The Elder Elemental Eye (Levels 13-15)
    // =========================================================================
    {
      title: "The Elder Elemental Eye",
      order: 5,
      levelRange: "13-15",
      location: "Elemental Nodes",
      description:
        "Beneath Tyar-Besil lies the Fane of the Eye—an ancient drow shrine where the four cults maintain an uneasy truce over the gateways to four surreal Elemental Nodes. Armed with the prophets' elemental weapons, the heroes must invade each Node, confront the emerging Princes of Elemental Evil, and shatter the planar portals before the Dessarin Valley is unmade.",
      sections: [
        {
          id: "pota-ch5-s1",
          kind: "read-aloud",
          title: "Scene: The Black Altar of the Fane",
          text: "Stepping off the last dwarven stair, you enter a vast obsidian cavern carved with spindly, spider-like drow arches. At its center ripples a bottomless pool of ink-black water reflecting a pale, unblinking eye of swirling mist. Four jagged rifts ring the outer wall—one roaring with cyclone winds, one foaming with freezing brine, one bristling with crystal monoliths, and one bleeding rivers of molten gold.",
        },
        {
          id: "pota-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Elemental Weapons & Portal Closure Rules",
          text: "The Final Objective: Deep inside each of the four Elemental Nodes stands an active planar portal anchored to an Inner Plane. Simply killing the prophets is NOT enough—the portals will continue bleeding elemental chaos and eventually allow the Archomentals to cross over permanently.\n\nClosing a Portal (Critical Mechanic): A character carrying the matching legendary elemental weapon (*Windvane* for Air, *Drown* for Water, *Ironfang* for Earth, *Tinderstrike* for Fire) must plunge or hurl the weapon directly into the matching portal's core as an action. Doing so violently implodes the rift, banishes the associated Elemental Prince back to its home plane, and destroys the weapon in a blinding elemental backlash.\n\nMilestones: Advance to level 14 after securing the Fane of the Eye and collapsing the first two Nodes; advance to level 15 before the final Node showdown.",
        },
        {
          id: "pota-ch5-s3",
          kind: "dm-notes",
          title: "Fane of the Eye — Ancient Drow Ruins & Neutral Hub (F1–F14)",
          text: "Atmosphere: Built millennia ago by renegade drow worshippers of the Elder Elemental Eye (linked to Tharizdun), the Fane serves as a tense neutral ground between all four cults.\n- F1–F4 (Four Entry Antechambers): Each temple descends into a guarded checkpoint patrolled by elite cultists and elementals.\n- F5–F8 (Central Pool & Altar of the Eye): A 60-foot-wide dark basin with a submerged obsidian altar where the four elemental weapons were originally forged. Examining the altar (Arcana or Religion DC 16) reveals how the weapons resonate with the four rifts.\n- F9–F12 (Drow Remnants & Shrine Cells): Shadow demons, yochlol emissaries, or lingering drow guardians lurk in the collapsed side wings; a shattered drow tablet in F11 holds the Prophecy of the Four Keys.\n- F13–F14 (Node Gateways): Four fortified tunnels radiating outward into the Howling Caves (NW), Plunging Torrents (NE), Black Geode (SW), and Weeping Colossus (SE).",
        },
        {
          id: "pota-ch5-s4",
          kind: "dm-notes",
          title: "The Howling Caves (Air Node) & Yan-C-Bin",
          text: "Environment: Gravity-warped floating stone islands suspended over a bottomless misty abyss, swept by gale-force updrafts (granting limited gliding/flight boosts if harnessed, or Athletics/Acrobatics DC 15 to avoid being blown off).\n- Guardians: Invisible stalkers, storm-elemental myrmidons, wyvern riders, and a surviving Aerisi Kalinoth (if she escaped Chapter 4).\n- Boss — **Yan-C-Bin, Prince of Evil Air**: Emerges from the roaring vortex at the node's apex as a towering figure of condensed storm clouds and lightning. Tactics: Yan-C-Bin stays airborne, using *Thundercrack*, whirlwind suffocation, and invisibility to isolate casters. Driving *Windvane* into the cyclone core collapses the Air Node and banishes Yan-C-Bin.",
        },
        {
          id: "pota-ch5-s5",
          kind: "dm-notes",
          title: "The Plunging Torrents (Water Node) & Olhydra",
          text: "Environment: Thundering subterranean waterfalls, flooded crystal grottos, and ice-cold pressurized currents. Water-breathing magic or cold resistance is vital.\n- Guardians: Water elemental myrmidons, an aboleth brood, dragon turtle or kraken-spawn, and a surviving Gar Shatterkeel (if he fled Chapter 4).\n- Boss — **Olhydra, Princess of Evil Water**: Manifests as a colossal serpentine wave of crushing dark brine studded with drowned shipwrecks and icy shards. Tactics: Olhydra uses *Freezing Sphere*, *Wall of Ice*, and crushing grapple-drown attacks to drag heroes beneath the surface. Plunging *Drown* into the whirlpool portal shatters the Water Node and expels Olhydra.",
        },
        {
          id: "pota-ch5-s6",
          kind: "dm-notes",
          title: "The Black Geode (Earth Node) & Ogrémoch",
          text: "Environment: A breathtaking megacavern lined with towering obsidian crystals and levitating basalt obelisks where gravity pulls strangely toward the walls.\n- Guardians: Earth elemental myrmidons, dao mercenaries, a burrowing purple worm, galeb duhr, and a surviving Marlos Urnrayle (if he escaped Chapter 4).\n- Boss — **Ogrémoch, Prince of Evil Earth**: A mountainous titan of jagged black rock and glowing veins of magma who rises from the geode's heart. Tactics: Ogrémoch reshapes the battlefield with *Earthquake*, hurls massive boulders, and summons gargoyle swarms to tie down mobile ranged attackers. Shattering the crystal portal with *Ironfang* collapses the Earth Node and banishes Ogrémoch.",
        },
        {
          id: "pota-ch5-s7",
          kind: "dm-notes",
          title: "The Weeping Colossus (Fire Node) & Imix",
          text: "Environment: A vast volcanic caldera centered on a 100-foot-tall iron-and-obsidian statue weeping rivers of molten lava into a burning lake. Extreme heat imposes Con saves (DC 13) every hour without fire protection.\n- Guardians: Fire elemental myrmidons, efreeti champions, salamanders, and a surviving Vanifer (if she escaped Chapter 4).\n- Boss — **Imix, Prince of Evil Fire**: An incandescent humanoid of living solar flame crowned with cinders who erupts from the Colossus's molten heart. Tactics: Imix unleashes *Flame Wave*, legendary fireballs, and blinds melee foes with searing radiance. Casting *Tinderstrike* into the lava rift seals the Fire Node and hurls Imix back to the Plane of Fire.",
        },
        {
          id: "pota-ch5-s8",
          kind: "handout",
          title: "Handout: Prophecy of the Four Keys",
          text: "Translated from the shattered obsidian tablet in the Fane of the Eye:\n\n'Four blades were tempered in the Black Pool to split the sky, drown the valley, crack the stone, and burn the roots. Yet what opens a gate may also break its hinge: thrust Windvane into the Gale, Drown into the Maw, Ironfang into the Heart of Stone, and Tinderstrike into the Weeping Flame. The keys shall perish, and the Princes shall fall back into the dark.'",
        },
        {
          id: "pota-ch5-s9",
          kind: "dm-notes",
          title: "Finale Options, The Elder Elemental Eye & Epilogue",
          text: "Pacing the Climax: Running all four full Archomental boss fights back-to-back can fatigue a table. In the published structure, typically **only the final surviving prophet** succeeds in summoning their Elemental Prince at full strength—while the first three Nodes can be collapsed by defeating their prophets/guardians before the summoning completes (or run all four Princes if your players crave an epic high-level gauntlet!).\n\nOptional Ultimate Boss: For a level 15+ capstone, closing the fourth portal briefly manifests an aspect of the **Elder Elemental Eye** itself in the Fane's Black Pool for one final multi-elemental showdown.\n\nEpilogue: As the final portal implodes, the heroes race out of the collapsing tunnels back to the Sumber Hills. Returning surviving Mirabar delegates (Bruldenthar, Teresiel, Deseyna, Rhundorth) earns formal honors from the Lords' Alliance, Harpers, Emerald Enclave, and Knights of Samular, and the unnatural storms over Red Larch finally clear.",
        },
        {
          id: "pota-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Fane of the Eye & Four Elemental Nodes",
          text: [
            "        N           ELEMENTAL NODES & FANE OF THE EYE     # = Gate",
            "        ^                                                 * = Portal",
            "  +-----------------+                  +-----------------+ ~ = Hazard",
            "  |  HOWLING CAVES  |                  | PLUNGING TORR.  | = = Stairs",
            "  |   (Air Node)    |                  |  (Water Node)   |",
            "  | [* Yan-C-Bin]   |                  | ~~~ [* Olhydra] |",
            "  +--------+--------+                  +--------+--------+",
            "           \\                                    /",
            "            #   +--------------------------+   #",
            "             \\  |      FANE OF THE EYE     |  /",
            "              +-# F1-F4 Entries (From      #-+",
            "                |   Tyar-Besil) [===]      |",
            "                |   F5-F8 Black Pool (O)   |",
            "                |   F9-F12 Drow Ruins      |",
            "              +-#   (Prophecy Tablet)      #-+",
            "             /  +--------------------------+  \\",
            "            #                                  #",
            "           /                                    \\",
            "  +--------+--------+                  +--------+--------+",
            "  |   BLACK GEODE   |                  | WEEPING COLOSS. |",
            "  |  (Earth Node)   |                  |   (Fire Node)   |",
            "  | [* Ogremoch]    |                  | ~~~ [* Imix]    |",
            "  +-----------------+                  +-----------------+",
          ].join("\n"),
        },
      ],
    },
  ];
}
