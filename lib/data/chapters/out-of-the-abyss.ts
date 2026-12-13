import type { TemplateChapter } from "../../types";

/**
 * Full 17-chapter DM guide structure for Out of the Abyss (OotA).
 * Preserves exact canonical order (1-17), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function ootaChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Prisoner of the Drow (Levels 1-2)
    // =========================================================================
    {
      title: "Prisoner of the Drow",
      order: 1,
      levelRange: "1-2",
      location: "Velkenvelve",
      description:
        "Stripped of gear and shackled in the hanging drow outpost of Velkynvelve, the party shares a slave pen with ten eccentric Underdark captives. Under the cruel gaze of Priestess Ilvara Mizzrym, the heroes must scavenge tools, exploit drow rivalries, and seize the chaos of a demon raid to escape into the tunnels below.",
      sections: [
        {
          id: "oota-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Awakening in the Slave Pen",
          text: "Cold iron chafes your wrists as you stir on damp, uneven stone. Thick spiderwebs shroud the cavern ceiling a hundred feet above a black subterranean pool, and rope bridges sway between hollowed stalactite towers glowing with dim violet faerie fire. Through the barred iron gate, hushed voices in ten different tongues mutter in the gloom—fellow captives waiting for the drow slavers to return.",
        },
        {
          id: "oota-ch1-s2",
          kind: "dm-notes",
          title: "The Ten Fellow Prisoners & Roleplay Hooks",
          text: "Track these NPCs lightly—let players adopt favorites and kill or scatter extras during the breakout:\n- Jimjar (svirfneblin spy): Compulsive gambler; offers wagers and knows Underdark trade routes to Blingdenstone.\n- Stool (myconid sprout): Telepathic rapport spores (30 ft.) bridge language barriers; longs to return to Neverlight Grove.\n- Sarith Kzekarit (drow): Brooding accused murderer suffering memory lapses (secretly infected by Zuggtmoy's spores).\n- Prince Derendil (quaggoth): Insists he is a polymorphed elven prince of Nelrindenvane; noble until combat frenzy triggers.\n- Eldeth Feldrun (shield dwarf scout): Honorable Gauntlgrym scout; natural rival to Ront, fierce ally to good PCs.\n- Buppido (derro): Cheerful, helpful guide who is secretly a delusional serial killer believing himself an avatar of Diinkarazan.\n- Ront (orc): Bully who respects only strength; despises Eldeth.\n- Shuushar the Awakened (kuo-toa): Pacifist mystic offering calm guidance toward Sloobludop and the Darklake.\n- Topsy & Turvy (svirfneblin twins): Secretive wererats terrified of exposing their curse; loyal only to each other.",
        },
        {
          id: "oota-ch1-s3",
          kind: "dm-notes",
          title: "Velkynvelve Areas (1–14) & Key Drow NPCs",
          text: "Velkynvelve hangs 100 ft. above a cavern floor and pool (Area 14), linked by narrow rope bridges (Acrobatics DC 10 in combat or when swaying).\n- Areas 1 & 13 (South & North Watch Posts): Drow sentries with hand crossbows (drow poison, Con DC 13 or unconscious).\n- Areas 2–4 (Barracks, Main Hall, Elite Barracks): Common drow warriors and elite drow guards; confiscated PC gear is stored in Area 7 or 10.\n- Area 5 (The Lift): Mechanical winch platform descending 100 ft. to the cavern floor; loud when operated (Perception DC 12).\n- Area 6 (Shrine to Lolth): Web-draped altar and obsidian spider statue; defiling it draws Ilvara's fanatical wrath.\n- Areas 7–8 (Ilvara's & Shoor's Quarters): Priestess Ilvara Mizzrym (wields a tentacle rod) and her arrogant consort Shoor Vandree (carries a wand of viscid globs). Stolen PC gear chest sits in Area 10 (Guard Tower) or Ilvara's tower (Lock DC 15).\n- Area 9 (Waterfall) & Area 14 (Pool): Plunging 100 ft. into the pool avoids most fall damage (Acrobatics DC 12; gray ooze lurks near the shore).\n- Areas 11–12 (Slave Pen & Quaggoth Den): Pen gate lock (DC 20 Thieves' Tools, or stolen key); anti-magic ward suppresses casting inside the cell.",
        },
        {
          id: "oota-ch1-s4",
          kind: "dm-notes",
          title: "Escape Catalysts, Jorlan's Gambit & Drow Tactics",
          text: "Do not drag imprisonment past one session. Give PCs daily chores (hauling water, emptying chamber pots, scrubbing the hall) to scout the layout and palm makeshift tools (Sleight of Hand DC 12–14).\n- Jorlan Duskryn's Offer: Ilvara's scarred, demoted former consort resents Shoor. He secretly offers to leave the Slave Pen unlocked and delay the guard shift if the prisoners swear to humiliate Shoor during their breakout.\n- The Demon Distraction: At the climax of the escape attempt, a swarm of chasmes and vrocks tears into the cavern, attacking drow sentries and cutting bridges. Use this chaos so low-level PCs can grab their gear from Area 10, drop via the Lift (Area 5) or Waterfall (Area 9), and flee into the northern or southern tunnels.\n- Milestone: Advance to level 2 upon escaping Velkynvelve and shaking the immediate patrol.",
        },
        {
          id: "oota-ch1-s5",
          kind: "handout",
          title: "Handout: Scrap of Chalk Notes in the Slave Pen",
          text: "Scratched behind a loose stone near the iron gate:\n'North tunnel winds toward the Darklake (8 days). South drops toward Gracklstugh (more than two weeks). Never trust the lift winch—it shrieks loud enough to wake the spiders. The scarred drow hates the new favorite; watch his eyes when the priestess walks past.'",
        },
        {
          id: "oota-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Velkynvelve Hanging Outpost",
          text: [
            "        N           VELKYNVELVE (100 ft. above floor)    # = Door/Gate",
            "        ^                                                ~ = Water/Pool",
            "   [13 North Watch]                                      = = Rope Bridge",
            "          |                                              * = Lift/Drop",
            "   +------+------+          +---------------+            W = Webs",
            "   | 12 Quaggoth |====+     | 6 Lolth Shrine|",
            "   |    Den      |    |     | 7 Ilvara's Qtr|",
            "   +-------------+    |     | 8 Shoor's Qtr |",
            "                      |     +-------#-------+",
            "   +-------------+    |             |",
            "   | 11 Slave Pen#====+====+========+====+--------------+",
            "   | (PCs + NPCs)|         | 10 Guard    | 3 Main Hall  |",
            "   +-------------+    +----+  Tower      # 2/4 Barracks |",
            "                      |    +-------------+--------------+",
            "   ~~~~~~~~~~~~~~~~   |           |",
            "   ~ 9 Waterfall  ~   |    +------*------+   [1 South Watch]",
            "   ~ 14 Pool(base)~   +====| 5 Lift      |---------+",
            "   ~~~~~~~~~~~~~~~~        +-------------+         v (Underdark)",
            "   W = Giant spider webs span below bridges (catch falling PCs)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Into Darkness (Levels 2-3)
    // =========================================================================
    {
      title: "Into Darkness",
      order: 2,
      levelRange: "2-3",
      location: "Underdark",
      description:
        "Fleeing into the lightless labyrinth of the Underdark with Ilvara's hunting party on their heels, the heroes must forage fungi, navigate faerzress-warped caverns, resist creeping Abyssal madness, and survive four iconic set-piece locations on the road to civilization.",
      sections: [
        {
          id: "oota-ch2-s1",
          kind: "read-aloud",
          title: "Scene: The Endless Dark",
          text: "The last shouts of Velkynvelve fade behind curving basalt walls. Ahead, the passage narrows into a humid throat of weeping limestone lit only by pale violet fungi and the eerie, skin-prickling luminescence of faerzress. Somewhere far behind, a hunting horn echoes softly through the stone.",
        },
        {
          id: "oota-ch2-s2",
          kind: "dm-notes",
          title: "Travel, Foraging, Faerzress & Madness Rules",
          text: "Keep travel brisk—use montage pacing between set pieces rather than grinding every single day.\n- Pace & Pursuit: Track Drow Pursuit Level (starts at 2). Slow pace (+5 Stealth/foraging) increases pursuit by 1; Fast pace (-5 Perception) reduces pursuit by 1. At Pursuit 4, Ilvara's scouts strike.\n- Foraging (Survival DC 15, DC 10 with Underdark guide): Yields edible Zurkhwood, Barrelstalk (water), Bluecap (flour), or Trillimac. Watch for hazards: Timmask (confusion spores, Con DC 14) and Nightlight.\n- Faerzress Zones: Dim magical radiation grants advantage on saves vs. divination, causes Wild Magic surges on spellcasting, and induces madness checks (Wis DC 10–13) when demonic corruption spikes.\n- Madness Levels (1 = Short-Term, 2 = Long-Term, 3 = Indefinite): Escalate gradually as demon lords warp the depths; Greater Restoration or Calm Emotions helps manage symptoms.",
        },
        {
          id: "oota-ch2-s3",
          kind: "dm-notes",
          title: "Set Pieces: Silken Paths & Lost Tomb of Khaem",
          text: "Drop these locations along the party's chosen route:\n- The Silken Paths: A 500-ft.-deep chasm choked with miles of colossal spiderwebs. Two quirky goblin web-runners (Yuk Yuk and Spiderbait) offer safe passage for coin or food. Giant spiders and mimics lurk off-path; halfling explorer Fargas Rumblefoot hangs cocooned in the lower webs and knows the way to the Lost Tomb.\n- Lost Tomb of Khaem: A sunken Netherese crypt buried in a cavern wall. Entry corridor features a dusty mosaic and specter/wight guardians (turn undead or silvered/magic weapons excel). The inner burial chamber holds Brysis of Khaem (wight) and Dawnbringer—a sentient, sun-blade longsword afraid of the dark that becomes a priceless asset against drow and demons.",
        },
        {
          id: "oota-ch2-s4",
          kind: "dm-notes",
          title: "Set Pieces: The Oozing Temple & Hook Horror Hunt",
          text: "- The Oozing Temple: A collapsing, waterlogged shrine dedicated to Juiblex (foreshadowing Chapter 6). Rising floodwaters force the party across submerged chambers inhabited by gray oozes, black puddings, and Glabbagool—an unusually polite, telepathic gelatinous cube awakened by faerzress who eagerly joins the party if treated kindly.\n- Hook Horror Hunt: A cavern echoing with rhythmic metallic clicking. A mated pair of hook horrors defends a clutch of eggs while a band of gnoll scavengers (or drow scouts) stalks them—foreshadowing Yeenoghu's savage influence. PCs can sneak past, rescue an egg, or let the predators collide.\n- Milestone: Advance to level 3 after completing two set pieces or reaching the shores of the Darklake.",
        },
        {
          id: "oota-ch2-s5",
          kind: "handout",
          title: "Handout: Underdark Travel Distances from Velkynvelve",
          text: "Rough marching times at normal pace (estimated by Sarith, Jimjar, and Shuushar):\n- Sloobludop (Darklake shore): ~8 days\n- Gracklstugh (across Darklake / tunnels): ~20–28 days\n- Neverlight Grove (myconid sanctuary): ~28–36 days\n- Blingdenstone (svirfneblin ruins): ~30+ days\nWarning: Water is heavier than gold down here; never pass a Barrelstalk cluster without refilling skins.",
        },
        {
          id: "oota-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Chapter 2 Set-Piece Crawl (Oozing Temple & Tomb)",
          text: [
            "        N        OOZING TEMPLE               LOST TOMB OF KHAEM",
            "        ^                                                        # = Door",
            "   +---------+   +-----------+               +----------------+  ~ = Flood",
            "   | Flooded |~~~| Submerged |               | Burial Chamber |  * = Loot",
            "   | Entry   |   | Nave      |               | (Brysis Wight  |",
            "   +----#----+   | (Oozes)   |               |  + Dawnbringer*|)",
            "        |        +-----#-----+               +-------#--------+",
            "   +----+----+         |                             |",
            "   | Side    |   +-----+-----+               +-------+--------+",
            "   | Shrine  #===# Glabbagool|               | Hall of Mosaics|",
            "   | (Trap)  |   | (Friendly |               | (Specter/Traps)|",
            "   +---------+   |  Gel.Cube)|               +-------#--------+",
            "                 +-----#-----+                       |",
            "                       v (Exit Tunnel)       [Collapsed Entry]",
            "   Silken Paths: [Ledge]===W===W===W===[Fargas]===W===[Far Ledge]",
            "   ~ = Rising water (1 ft/round on collapse)   W = Giant Webs",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — The Darklake (Levels 3-4)
    // =========================================================================
    {
      title: "The Darklake",
      order: 3,
      levelRange: "3-4",
      location: "Darklake",
      description:
        "Reaching the subterranean sea of the Darklake, the party enters the rickety kuo-toa village of Sloobludop—only to be caught in a bloody religious schism between the Sea Mother's archpriest and his daughter's terrifying new patron, culminating in the apocalyptic emergence of Demogorgon.",
      sections: [
        {
          id: "oota-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Arrival at Sloobludop",
          text: "A cold, briny breeze carries the stench of rotting fish and wet limestone across a vast subterranean shore. Jutting over ink-black water stands a ramshackle labyrinth of stilts, woven reeds, and bioluminescent fungal lanterns. Bulbous-eyed kuo-toa chant in discordant chorus from two opposing altars while flat-bottomed skiffs rock gently against slick wooden piers.",
        },
        {
          id: "oota-ch3-s2",
          kind: "dm-notes",
          title: "Darklake Navigation & Sloobludop Layout",
          text: "The Darklake is an interconnected maze of flooded caverns, swift currents, and low ceilings.\n- Boating Rules: Keelboats and zurkhwood rafts move 1–1.5 miles/hour. Navigating safely requires Water Vehicles or Survival (DC 13); failure risks rapids, ixitxachitl schools, or water trolls.\n- Sloobludop Districts:\n  1. North Quarter & Shrine of the Sea Mother (Blibdoolpoolp): Ruled by Archpriest Ploopploopeen; features a crude lobster-headed statue.\n  2. South Quarter & Shrine of the Deep Father ('Leemooggoogoon'): Controlled by Ploopploopeen's rebellious daughter, Whip Bloppblippodd; adorned with a monstrous two-headed, tentacled effigy made of manta rays and octopus limbs.\n  3. The Docks: Best escape route—boats are moored here with oars and provisions.",
        },
        {
          id: "oota-ch3-s3",
          kind: "dm-notes",
          title: "The Religious Schism & Ploopploopeen's Scheme",
          text: "If Shuushar accompanies the party, he warns them that Sloobludop's minds are fraying—kuo-toa belief literally shapes reality, and something far older than their usual madness is answering.\n- The Offer: Ploopploopeen approaches the PCs (capturing or inviting them depending on stealth) and proposes a ruse: let him parade the heroes as 'sacrifices' to Bloppblippodd's Deep Father altar so they can ambush her faction together and restore the Sea Mother.\n- Investigation (Insight DC 13 / Religion DC 14): Reveals Bloppblippodd's followers are genuinely unhinged, sacrificing captives to an entity whose garbled name—Leemooggoogoon—echoes the Prince of Demons.\n- Combat Setup: When the ritual begins, kuo-toa whips, monitors, and warriors clash across the rickety boardwalks while prisoners are dragged toward the water's edge.",
        },
        {
          id: "oota-ch3-s4",
          kind: "dm-notes",
          title: "The Rise of Demogorgon & Flight Across the Lake",
          text: "Whether the party disrupts the ritual or lets it proceed, the blood spilled on the shore pierces the veil. The Darklake boils, and **Demogorgon, Prince of Demons**, rises 30 feet tall from the black water—two baboon heads screaming in dissonant harmony, twin tentacles smashing the stilt-town to splinters.\n- Running the Set Piece: DO NOT run Demogorgon as a winnable level-3 fight! Treat him as a living natural disaster. Anyone who meets his gaze must make a Wis save (DC 15, scaled from full CR 26 for level 3 drama, or roll on Madness table) or suffer short-term madness.\n- Escape Skill Challenge: PCs must sprint across collapsing piers (Acrobatics DC 12), cut loose a zurkhwood skiff (Athletics DC 12), and paddle out through churning waves while Demogorgon obliterates Sloobludop behind them.\n- Milestone: Advance to level 4 upon escaping Sloobludop and setting course across the Darklake.",
        },
        {
          id: "oota-ch3-s5",
          kind: "read-aloud",
          title: "Scene: The Prince of Demons Emerges",
          text: "The black lake splits with a thunderous roar. Towering above the collapsing reed roofs, a colossal fiend heaves itself from the foam—two snarling mandrill heads crowned with dripping algae, reptilian torso glistening, and massive tentacle arms sweeping entire piers into the abyss. Every kuo-toa on the shore drops to its knees, weeping in ecstatic terror.",
        },
        {
          id: "oota-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Sloobludop Waterfront & Altars",
          text: [
            "        N           SLOOBLUDOP (Darklake Shore)          ~ = Darklake",
            "        ^                                                = = Boardwalk",
            "   +----------------+       +-------------------+        * = Altar",
            "   | North Quarter  |       | Shrine of the Sea |        B = Boats",
            "   | (Ploopploopeen)|=======| Mother *          |",
            "   +-------+--------+       +---------+---------+",
            "           |                          |",
            "   [Cavern Trail]====[Central Plaza]==+===[B Docks B]~~~~~~~",
            "           |                          |              ~~~~~~~",
            "   +-------+--------+       +---------+---------+    ~ DEMOGORGON",
            "   | South Quarter  |       | Altar of the Deep |====~   RISES",
            "   | (Bloppblippodd)|=======| Father *          |    ~  HERE!",
            "   +----------------+       +-------------------+    ~~~~~~~",
            "   Escape Path: Cut moorings at Docks [B] and row west into fog",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Gracklstugh (Levels 4-5)
    // =========================================================================
    {
      title: "Gracklstugh",
      order: 4,
      levelRange: "4-5",
      location: "Gracklstugh",
      description:
        "Arriving at the soot-choked duergar metropolis of Gracklstugh, the party is drawn into a razor-edged conspiracy between Deepking Horgar Steelshadow V, the Keepers of the Flame, and the bloated red dragon Themberchaud—all converging on a mad derro courier named Droki and the Whorlstone Tunnels beneath the city.",
      sections: [
        {
          id: "oota-ch4-s1",
          kind: "read-aloud",
          title: "Scene: The City of Blades",
          text: "Accompanied by the rhythmic boom of titanic steam hammers, the cavern opens onto a glowing industrial hellscape. Hundreds of iron foundries belch orange sparks and sulfurous soot against the stalactite ceiling, reflecting off the oily waters of the Darklake. Grim, gray-skinned duergar patrols eye every boat from fortified docks while stone giants haul ore carts through the smog.",
        },
        {
          id: "oota-ch4-s2",
          kind: "dm-notes",
          title: "City Districts & Faction Web",
          text: "Gracklstugh is a pressure-cooker sandbox. Anchor the party quickly via an early incident (e.g., a rampaging two-headed stone giant at the Darklake Docks):\n- Darklake District & Blade Bazaar: Foreigners are restricted here unless escorted. Hemeth (duergar arms smuggler, if rescued earlier) grants entry and shelter.\n- Laduguer's Furrow: Segregated derro slum seething with Savant plots and Abyssal madness.\n- Overlake Hold: Seat of Deepking Horgar Steelshadow V (secretly influenced by a succubus consort, Shal) and Captain Errde Blackskull of the Stone Guard.\n- Hall of Sacred Scrolls & Foundry: Controlled by the Keepers of the Flame (Gartokkar Hammerstone), who tend the city's furnaces and plot to hatch a stolen red dragon egg to replace Themberchaud.\n- Themberchaud's Lair: The pampered, paranoid adult red dragon Wyrmsmith secretly hires the PCs to uncover the Keepers' betrayal and bring him the stolen egg.",
        },
        {
          id: "oota-ch4-s3",
          kind: "dm-notes",
          title: "Chasing Droki & The Whorlstone Tunnels",
          text: "Every faction's quest points to **Droki**, a frantic derro courier wearing boots of speed. Spotting him in the Blade Bazaar triggers a breathless urban chase (Athletics/Acrobatics DC 14) ending at a hidden crack in Laduguer's Furrow leading into the **Whorlstone Tunnels**.\n- Key Tunnel Areas:\n  * Fungal Crossroads & Obelisk Cavern: Saturated with faerzress and guarded by derro cultists.\n  * Gray Ghosts Hideout: Criminal duergar/derro syndicate holding the stolen red dragon egg and smuggling supplies for a mind flayer client.\n  * Buppido's Lair (if Buppido escaped earlier): A macabre shrine of bones where he ambushes stragglers.\n  * Demogorgon Shrine & Two-Headed Ettin/Cultists: Reveals demonic corruption spreading right under the Deepking's nose.\n  * Stonespeaker Hgraam's Cavern (Cairn of Stones): Wise stone giant elder who gifts a Stonespeaker Crystal and points the party toward Blingdenstone or Neverlight Grove.",
        },
        {
          id: "oota-ch4-s4",
          kind: "dm-notes",
          title: "The Red Dragon Egg Choice & Chapter Fallout",
          text: "Returning from the Whorlstone Tunnels forces a memorable moral and political choice:\n- Give the Egg to Themberchaud: The dragon rewards the party with magic items/safe passage, then erupts in fury against the Keepers of the Flame, throwing Gracklstugh into fiery chaos.\n- Give the Egg to the Keepers: Gartokkar pays handsomely and grants official leave, but Themberchaud grows suspicious and hunts the PCs.\n- Give the Egg to Errde Blackskull / Deepking: Earns royal pardon and Stone Guard escort out of the city.\n- Keep the Egg: All three factions mark the party as enemies—forcing a daring dockside breakout.\n- Milestone: Advance to level 5 upon resolving the Whorlstone Tunnels and departing Gracklstugh.",
        },
        {
          id: "oota-ch4-s5",
          kind: "handout",
          title: "Handout: Errde Blackskull's Writ of Inquiry",
          text: "Stamped with the iron anvil of the Stone Guard:\n'Bearers are granted temporary movement beyond the Darklake District for the sole purpose of locating the derro courier known as Droki and reporting signs of Savant sedition or Abyssal taint. Interfering with the Keepers of the Flame or approaching the Wyrmsmith's cavern without leave is punishable by immediate execution.'",
        },
        {
          id: "oota-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Gracklstugh & Whorlstone Tunnels",
          text: [
            "        N         GRACKLSTUGH & WHORLSTONE TUNNELS       ~ = Darklake",
            "        ^                                                # = Gate/Door",
            "   ~~~~~~~~~~~~~+----------------+                       = = Passage",
            "   ~ Darklake  ~| Darklake Docks |   +----------------+",
            "   ~           ~| & Blade Bazaar #===| Laduguer's     |",
            "   ~~~~~~~~~~~~~+-------+--------+   | Furrow (Derro) |",
            "                        |            +-------#--------+",
            "   +--------------------+----+               | (Hidden Crack)",
            "   | Overlake Hold (Deepking)|       +-------v--------+",
            "   | & Keepers' Foundry      |       | WHORLSTONE     |",
            "   +------------+------------+       |  TUNNELS       |",
            "                |                    | [Gray Ghosts* ]|",
            "   +------------+------------+       | [Obelisk/Cult ]|",
            "   | Themberchaud's Cavern   |       | [Hgraam Cairn ]|",
            "   | (Adult Red Dragon Lair) |       +----------------+",
            "   +-------------------------+       * = Stolen Dragon Egg",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Neverlight Grove (Levels 4-5)
    // =========================================================================
    {
      title: "Neverlight Grove",
      order: 5,
      levelRange: "4-5",
      location: "Neverlight Grove",
      description:
        "Guided home by the myconid sprout Stool, the party discovers that the peaceful fungal sanctuary of Neverlight Grove is split in two: Sovereign Basidia desperately resists a creeping rot while Sovereign Phylo prepares the terrifying fungal spire of Yggmorgus for the arrival of Zuggtmoy, Demon Queen of Fungi.",
      sections: [
        {
          id: "oota-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Beneath the Bioluminescent Canopy",
          text: "Warm, sweet-smelling air washes over you as the tunnel opens into a terraced cathedral of giant mushrooms glowing in soft turquoise, amber, and violet. Graceful fungal spires tower sixty feet overhead, and gentle myconids tend terraced gardens—yet from the highest plateau drifts a cloying, rotten perfume and a faint, dissonant humming that makes your teeth ache.",
        },
        {
          id: "oota-ch5-s2",
          kind: "dm-notes",
          title: "The Terraced Grove & The Two Sovereigns",
          text: "Neverlight Grove rises in stepped fungal terraces from the entrance up to the Garden of Welcome:\n- Lower Terraces (Circles of Builders, Explorers, & Hunters): Home to Sovereign **Basidia**, who welcomes Stool warmly and shares telepathic rapport. Basidia confides that half the colony has stopped joining the communal meld, obsessed with a 'Great Seeding' and a mysterious 'Lady.'\n- Upper Terraces: Controlled by Sovereign **Phylo** and his corrupted Circle of Masters. Myconids here move in jerky trance-like rhythms, their caps streaked with unnatural crimson and violet veins.\n- Sarith's Tragedy (if Sarith is present): Exposure to Neverlight Grove's spores triggers the fungal infection inside Sarith's skull—his head ruptures into a burst of Zuggtmoy's spores unless magically cured (Lesser Restoration before entering the upper terrace).",
        },
        {
          id: "oota-ch5-s3",
          kind: "dm-notes",
          title: "The Garden of Welcome & Yggmorgus",
          text: "Basidia asks the party to investigate the forbidden plateau above the grove:\n- Garden of Welcome: A grotesque nursery where captured drow, duergar, and surface travelers have been half-rooted into living mulch, slowly converted into **spore servants** (including quaggoth and drow spore servants). Freeing survivors triggers ambush by corrupted myconids and gas spores.\n- Yggmorgus: At the summit looms a 100-foot fungal citadel grown from fused zurkhwood and demonic rot. Inside, **Zuggtmoy's** bridesmaids and chamberlains (including the horrific fungal heralds) rehearse a surreal 'wedding' ceremony.\n- Zuggtmoy's Appearance: The Demon Queen of Fungi manifests in a towering veil of pale mycelia and rotting blossoms. Like Demogorgon in Chapter 3, she is far too strong for a level 5 party—run her as a horrifying revelation (Wis save DC 15 vs. madness / infection spores) that forces a tense retreat.",
        },
        {
          id: "oota-ch5-s4",
          kind: "dm-notes",
          title: "Evacuation & Basidia's Refuge",
          text: "Once the party witnesses Yggmorgus and reports back, Basidia realizes Neverlight Grove is lost for now. The sovereign rallies the uncorrupted myconids (and Stool) to abandon the grove and flee into the Underdark.\n- Tactical Choice: PCs can cover the myconids' retreat against a rear-guard wave of Phylo's spore servants and a corrupted shambling mound, earning Basidia's undying loyalty for the Chapter 16 climax.\n- Rewards: Myconid healing spores (functions as Potions of Healing), knowledge of the demon queen's plan to wed Araumycos, and directions toward Blingdenstone.\n- Milestone: Advance to level 5 (if not already) upon surviving Neverlight Grove.",
        },
        {
          id: "oota-ch5-s5",
          kind: "handout",
          title: "Handout: Rapport Meld Vision from Basidia",
          text: "Through Stool's rapport spores, a silent symphony of scent and memory floods your minds:\n'Once the Grove sang in one voice. Now a sweeter, hungrier melody crawls up from the deep roots. Phylo calls her the Lady of Decay. She does not wish to kill us—she wishes to marry the whole Underdark until every lung breathes her spores.'",
        },
        {
          id: "oota-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Neverlight Grove Terraces & Yggmorgus",
          text: [
            "        N         NEVERLIGHT GROVE (Rising Terraces)     = = Ramp/Slope",
            "        ^                                                * = Boss/Foci",
            "                  +------------------------+",
            "                  |   YGGMORGUS SPIRE *    | (Summit: Zuggtmoy",
            "                  | (Fungal Cathedral)     |  & Bridal Court)",
            "                  +-----------#------------+",
            "                              =",
            "                  +-----------+------------+",
            "                  |  Garden of Welcome     | (Spore Servants &",
            "                  |  (Captives & Mulch)    |  Corrupted Pods)",
            "                  +-----------+------------+",
            "                              =",
            "        +---------------------+---------------------+",
            "        | Upper Terraces (Sovereign Phylo's Circle) |",
            "        +---------------------+---------------------+",
            "                              =",
            "        +---------------------+---------------------+",
            "        | Lower Terraces (Sovereign Basidia's Camp) |",
            "        +---------------------+---------------------+",
            "                              |",
            "                     [Cavern Entrance]",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6 — Blingdenstone (Levels 5-6)
    // =========================================================================
    {
      title: "Blingdenstone",
      order: 6,
      levelRange: "5-6",
      location: "Blingdenstone",
      description:
        "The reclaimed deep gnome settlement of Blingdenstone offers the party's best route to the surface—but the svirfneblin are besieged on three sides by wererats, the earth-corrupting entity Ogremoch's Bane in Rockblight, and a lunatic ooze sovereign called the Pudding King.",
      sections: [
        {
          id: "oota-ch6-s1",
          kind: "read-aloud",
          title: "Scene: The Gates of the Deep Gnomes",
          text: "Twin iron-bound stone doors carved with geometric crystal motifs seal a narrow gorge. From concealed arrow slits above, hooded svirfneblin sentries level heavy crossbows while earth-elemental wardens rumble softly behind the barricade. Beyond the threshold lies a half-rebuilt cavern city of glittering crystal lanterns, bustling workshops, and dark, walled-off ruins.",
        },
        {
          id: "oota-ch6-s2",
          kind: "dm-notes",
          title: "Blingdenstone Hubs & Leadership",
          text: "Burrow Warden **Dorbo Diggermattock** and his wife **Senni** govern Blingdenstone cautiously. They welcome Jimjar (and Topsy/Turvy if alive) and promise to guide the PCs to a surface tunnel if the party helps stabilize the city's crises.\n- Foaming Mug Tavern & Trader's Grotto: Safe rest, gear resupply (including silvered weapons and diamond dust), and rumors about the missing patrols.\n- Speaking Stones & Entemoch's Boon: Sacred svirfneblin earth-shrine; praying here with Earth-priest **Kazook Pickshine** can bless the party against petrification and corrupted elementals.\n- Goldwhisker Warrens: Home to Chipgrin and a clan of deep gnome wererats (connected to Topsy & Turvy). Diplomacy (Persuasion DC 14) wins their aid for the final battle instead of a bloody purge.",
        },
        {
          id: "oota-ch6-s3",
          kind: "dm-notes",
          title: "Rockblight & Ogremoch's Bane",
          text: "The eastern ruins of Blingdenstone—**Rockblight**—are sealed off because a demonic/elemental blight called **Ogremoch's Bane** (an incorporeal cloud of black crystalline dust) possesses earth elementals, gargoyles, and xorns, turning the city's ancient stone protectors into berserkers.\n- Area Breakdown:\n  * Collapsed Watchtower: Patrolled by corrupted gargoyles and a berserk earth elemental.\n  * Temple of Callarduran Smoothhands: Contains a trapped svirfneblin ghost (**Jadger**) who reveals that awakening the **Medusa** (Neheedra) or consecrating the shrine's ruby altar can weaken the Bane.\n  * Banishing the Bane: Using the consecrated shrine or destroying its possessed hosts while casting Dispel Evil and Good / radiant magic drives Ogremoch's Bane out of Rockblight, restoring Blingdenstone's earth elementals as allies.",
        },
        {
          id: "oota-ch6-s4",
          kind: "dm-notes",
          title: "The Pudding Court & Battle for Blingdenstone",
          text: "In the dark western caverns lurks **the Pudding King**—a mad deep gnome illusionist/transmuter blessed by Juiblex who commands an army of oozes from a throne of calcified slime.\n- The Pudding Court: Filled with gray oozes, ochre jellies, black puddings, and two gelatinous cube attendants ('Prince Livid' and 'Princess Ebon'). The Pudding King uses Greater Invisibility, Blink, and Change Shape (into an ooze) to skirmish while his slimes engulf melee fighters.\n- The Battle for Blingdenstone: If the party rallied the wererats and cleansed Rockblight, svirfneblin defenders and earth elementals crush the outer ooze wave while the PCs storm the Pudding Court directly.\n- Milestone: Advance to level 6 upon defeating the Pudding King and earning the svirfneblin's map to the surface.",
        },
        {
          id: "oota-ch6-s5",
          kind: "handout",
          title: "Handout: Dorbo Diggermattock's Crisis Ledger",
          text: "Three urgent threats block the surface road:\n1. Goldwhisker Warrens (North): Wererats steal supplies—negotiate a truce or clear them out.\n2. Rockblight (East): Earth elementals have gone mad; investigate the old temple of Smoothhands.\n3. The Pudding Court (West): A lunatic gnome commands waves of acid slimes—cut off the head before the walls dissolve.",
        },
        {
          id: "oota-ch6-map",
          kind: "dm-notes",
          title: "ASCII Map — Blingdenstone & Surrounding Ruins",
          text: [
            "        N           BLINGDENSTONE CAVERN                 # = Barricade",
            "        ^                                                ~ = Ooze Mire",
            "                 +--------------------+                  * = Boss/Shrine",
            "                 | Goldwhisker Warrens|",
            "                 | (Wererat Clan)     |",
            "                 +---------#----------+",
            "                           |",
            "+---------------+   +------+-----------+   +------------------+",
            "| Pudding Court |~~~| Center City      #===# Rockblight Ruins |",
            "| (Pudding King*|   | (Diggermattock,  |   | (Ogremoch's Bane |",
            "|  & Slimes)    |   |  Bazaar, Inn)    |   |  & Temple *)     |",
            "+---------------+   +------+-----------+   +------------------+",
            "                           |",
            "                    [South Gate]====> (Road to the Surface)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7 — Escape from the Underdark (Levels 6-7)
    // =========================================================================
    {
      title: "Escape from the Underdark",
      order: 7,
      levelRange: "6-7",
      location: "Underdark",
      description:
        "With Blingdenstone's directions to the upper tunnels, the party makes a final dash for daylight—only for Priestess Ilvara Mizzrym's relentless drow hunting party to spring a climactic ambush in a chasm just miles below the surface.",
      sections: [
        {
          id: "oota-ch7-s1",
          kind: "read-aloud",
          title: "Scene: The Scent of Pine and Rain",
          text: "For the first time in months, a cool draft carries the unmistakable perfume of wet pine needles and open air down the ascending shaft. Pale gray daylight glimmers far up the winding switchback—then a sharp whistling bolt buries itself in the stone beside your boot, followed by a familiar, venomous laugh echoing from the ledges above.",
        },
        {
          id: "oota-ch7-s2",
          kind: "dm-notes",
          title: "Ilvara's Final Pursuit & Ambush Roster",
          text: "Ilvara Mizzrym has been driven half-mad by humiliation and demonic faerzress during her months-long chase. This is the payoff to Chapter 1's captivity.\n- Enemy Force: **Ilvara Mizzrym** (drow priestess of Lolth with tentacle rod), **Shoor Vandree** (drow elite warrior with wand of viscid globs, if still alive), **Asha Vandree** (junior priestess), 3–4 drow elite warriors, a drow mage, and 1 **Yochlol** (summoned via Ilvara's Summon Demon action or lurking in mist form as a spider-goddess emissary).\n- Terrain Setup: A 40-ft.-wide ascending gorge crossed by two natural stone arches (20 ft. high) with side ledges providing three-quarters cover for drow crossbowmen.",
        },
        {
          id: "oota-ch7-s3",
          kind: "dm-notes",
          title: "Boss Tactics & Environmental Counters",
          text: "- Opening Volley: Drow cast Darkness and Faerie Fire from the upper arches while Shoor tries to glue frontliners with his wand of viscid globs.\n- Ilvara's Tactics: Opens with Insect Plague or Spirit Guardians, summons her Yochlol if brought below half HP, and focuses viciously on whichever PC humiliated her most in Velkynvelve.\n- Party Advantages: If the party recovered Dawnbringer (Ch. 2), its sunlight imposes Sunlight Sensitivity disadvantage on every drow in range! Knocking drow off the 20-ft. arches or collapsing a stalactite onto the bridge (Athletics DC 15) swings action economy decisively.",
        },
        {
          id: "oota-ch7-s4",
          kind: "dm-notes",
          title: "Breaking Daylight & Downtime Transition",
          text: "With Ilvara defeated (or forced to flee in total disgrace), the heroes climb the final switchback into the crisp northern air of the Sword Coast foothills.\n- Epilogue of Part One: Give the party 2–3 months of surface downtime to recover from madness, reunite Eldeth with Gauntlgrym, spend treasure, and enjoy the sun—making King Bruenor's urgent summons in Chapter 8 hit with maximum dramatic weight.\n- Milestone: Advance to level 7 upon escaping the Underdark and reaching the surface.",
        },
        {
          id: "oota-ch7-map",
          kind: "dm-notes",
          title: "ASCII Map — The Ascending Gorge (Ilvara's Ambush)",
          text: [
            "        N         ASCENDING GORGE (Road to Surface)      = = Stone Arch",
            "        ^                                                * = Boss",
            "                      [DAYLIGHT EXIT]",
            "                            |",
            "   +------------+    +------+------+    +------------+",
            "   | West Ledge |====| Upper Arch  |====| East Ledge |",
            "   | (Drow Mage)|    | (Ilvara *   |    | (Shoor &   |",
            "   +------------+    |  + Yochlol) |    |  Crossbows)|",
            "                     +------+------+    +------------+",
            "                            |",
            "   +------------+    +------+------+    +------------+",
            "   | Boulders   |    | Lower Arch  |    | Stalagmite |",
            "   | (Cover)    |====| (Chokepoint)|====|  Cluster   |",
            "   +------------+    +------+------+    +------------+",
            "                            ^",
            "                     [Party Approach]",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 8 — Audience in Gauntlgrym (Levels 7-8)
    // =========================================================================
    {
      title: "Audience in Gauntlgrym",
      order: 8,
      levelRange: "7-8",
      location: "Gauntlgrym",
      description:
        "Summoned to the grand subterranean fortress of Gauntlgrym by King Bruenor Battlehammer, the heroes testify before representatives of the five major Sword Coast factions, assemble an expeditionary war band, and accept a mission back into the Underdark to uncover how the demon lords were unleashed.",
      sections: [
        {
          id: "oota-ch8-s1",
          kind: "read-aloud",
          title: "Scene: The Great Forge of Gauntlgrym",
          text: "Colossal bronze doors part onto a vaulted hall of polished granite lit by rivers of molten iron far below. Banners of five surface factions hang beside the foaming mug crest of Clan Battlehammer. At the center of a crescent council table sits a red-bearded dwarven king in scarred plate, his keen eyes locking onto yours as the chamber falls silent.",
        },
        {
          id: "oota-ch8-s2",
          kind: "dm-notes",
          title: "King Bruenor & The Five Surface Factions",
          text: "If Eldeth Feldrun survived Part One, she warmly vouches for the party's credibility. King **Bruenor Battlehammer** knows the surface cannot survive if the Underdark falls to Abyssal lords.\n- Harpers (Zelraun Roaringhorn / Remallia Haventree): Offer intelligence, magic scrolls, and spellcaster scouts; prioritize uncovering the root cause.\n- Order of the Gauntlet (Sir Lanniver Strayl): Eager to send stalwart shield dwarves and paladin-knights; demand honorable conduct.\n- Emerald Enclave (Meriadar / druidic envoy): Horrified by Zuggtmoy's fungal rot; provide guides, rations, and antitoxins.\n- Lords' Alliance (Lord Eravien Haund / city envoys): Pragmatic; offer seasoned veterans, pack lizards, and gold if trade routes are protected.\n- Zhentarim (Davno / Black Network envoy): Suspicious of others, but hold the key intelligence: a rogue drow spy in **Mantol-Derith** claims to know who summoned the demon lords.",
        },
        {
          id: "oota-ch8-s3",
          kind: "dm-notes",
          title: "Council Negotiation & Expedition Roster",
          text: "Run the council as an interactive social encounter rather than a monologue:\n- Persuasion / History / Intimidation (DC 14–16): Each faction the party convinces commits concrete resources to the expedition—shields, scouts, mules/lizards, healing potions, and 1–2 specialist NPCs (such as a dwarven shield-breaker squad or Harper mage).\n- Optional Drow Spy Complication: A disguised House Baenre assassin (or mind-controlled messenger) attempts to poison a council delegate or steal the Zhentarim dossier on Mantol-Derith, giving combat-focused players a sharp encounter inside the guest wing.\n- Objective: March back into the Underdark to the neutral trading cavern of **Mantol-Derith** (Chapter 9), meet Zhentarim contact Ghazrim DuLoc, and follow the trail to the stone giant library of **Gravenhollow**.",
        },
        {
          id: "oota-ch8-s4",
          kind: "handout",
          title: "Handout: Bruenor's Royal Charter & Supply Tally",
          text: "By decree of King Bruenor Battlehammer, Lord of Gauntlgrym:\n'The bearers hold full command of the Gauntlgrym Underdark Expedition. All allied scouts, shield-bearers, and packmasters answer to their counsel. Proceed first to the hidden trading post of Mantol-Derith, secure the Zhentarim guide to Gravenhollow, and determine how the Abyssal tide may be turned back.'\nStarting Supply Pool: 12–20 allied troops, pack lizards, 60 days of rations, 1,000 gp credit for gear.",
        },
        {
          id: "oota-ch8-map",
          kind: "dm-notes",
          title: "ASCII Map — Gauntlgrym Great Hall & Council Wing",
          text: [
            "        N         GAUNTLGRYM COUNCIL COMPLEX             # = Door",
            "        ^                                                * = Throne",
            "               +-------------------------+",
            "               |   Throne of Bruenor *   |",
            "               | (Five Faction Banners)  |",
            "               +----#---------------#----+",
            "                    |               |",
            "   +----------------+--+         +--+----------------+",
            "   | Guest Quarters    |         | Armory & Outfitter|",
            "   | (Optional Spy     #=========| (Expedition Gear  |",
            "   |  Ambush Site)     |         |  & Pack Lizards)  |",
            "   +-------------------+         +---------+---------+",
            "                                           |",
            "                         [Ironbound Gates]===>(Underdark Tunnel)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 9 — Mantol-Derith (Levels 8-9)
    // =========================================================================
    {
      title: "Mantol-Derith",
      order: 9,
      levelRange: "8-9",
      location: "Mantol-Derith",
      description:
        "The centuries-old neutral trading cavern of Mantol-Derith has erupted into paranoid bloodshed because a black gemstone housing the trapped essence of Fraz-Urb'luu, Demon Prince of Deception, is passing from hand to hand. The party must survive the factional crossfire, locate Zhentarim broker Ghazrim DuLoc, and secure the ring that guides them to Gravenhollow.",
      sections: [
        {
          id: "oota-ch9-s1",
          kind: "read-aloud",
          title: "Scene: Shattered Neutrality",
          text: "Through the illusory rock curtain, the famed bazaar of Mantol-Derith lies in smoking ruin. Splintered market stalls litter the terraced cavern around a dark subterranean lake, and the sharp crack of crossbows echoes between four fortified enclaves. Smoke curls from the svirfneblin warehouse while frantic voices scream accusations of betrayal in four languages.",
        },
        {
          id: "oota-ch9-s2",
          kind: "dm-notes",
          title: "The Four Enclaves & Fraz-Urb'luu's Gem",
          text: "Mantol-Derith's ancient truce forbids open violence—yet **Fraz-Urb'luu's black gemstone** has infected whoever holds it with vivid, paranoid hallucinations:\n- Deep Gnome Enclave (Yantha Coaxrock): Yantha recently acquired the gem and grew convinced her neighbors were plotting to murder her; she fled or passed it on.\n- Duergar Enclave (Krimgol Muzgardt): Enraged over stolen goods and slain kin; duergar warriors and a battered shield guardian hold barricades.\n- Drow Enclave (Kinyel Druu'giir): Drow assassins and elite warriors hunt the gem and stalk the bazaar from high ledges.\n- Zhentarim Enclave (Ghazrim DuLoc & Lorthuun): Ghazrim hides in a fortified stone vault guarded by Zhent thugs and **Lorthuun**, a maimed beholder missing several eye stalks who serves the Black Network for magical payment.\n- Handling the Gem: Anyone touching the black gem must succeed on a Cha save (DC 18) or gain a delusional flaw planted by Fraz-Urb'luu. Destroying the gem (AC 20, 40 HP, magic weapons/force) frees Fraz-Urb'luu's spirit back to the Abyss—ending his influence in Mantol-Derith.",
        },
        {
          id: "oota-ch9-s3",
          kind: "dm-notes",
          title: "Tracking Ghazrim DuLoc & The Ring of Gravenhollow",
          text: "The party's primary goal is reaching **Ghazrim DuLoc**, who possesses a **ring of mind shielding** (or compass ring) attuned to the lost library of Gravenhollow—alongside a captured deep gnome guide or stone giant scholar's map.\n- Confrontation Options:\n  * Negotiation: Offer to end the gem's madness and escort Zhentarim survivors out; Ghazrim trades the Gravenhollow ring and intel on the drow archmage Gromph Baenre.\n  * Assault / Heist: Storming the Zhentarim warehouse pits the party against Ghazrim (assassin/veteran stats), Zhent spies, and Lorthuun the beholder (reduce active eye rays by 3 to reflect its missing stalks).\n- Bonus Encounter: A gargantuan gargoyle or rogue mind flayer opportunist stalks the lake pier, feeding on panicked merchants.",
        },
        {
          id: "oota-ch9-s4",
          kind: "dm-notes",
          title: "Resolution & Milestone",
          text: "Once the party claims the ring/compass to Gravenhollow and either destroys or seals away Fraz-Urb'luu's gem, surviving factions begrudgingly withdraw to nurse their wounds.\n- Clues Uncovered: A drow ledger or Ghazrim's debrief confirms that a catastrophic summoning ritual occurred in **Menzoberranzan**, and only the ancient archives of **Gravenhollow** hold the full record of what happened.\n- Milestone: Advance to level 9 upon resolving Mantol-Derith and departing for Gravenhollow.",
        },
        {
          id: "oota-ch9-s5",
          kind: "handout",
          title: "Handout: Rules of Mantol-Derith (Defaced Placard)",
          text: "Chiseled into basalt at the entrance tunnel, now splattered with fresh blood:\n'1. No steel drawn in the bazaar. 2. No spell cast upon a rival house. 3. No outsider enters unescorted. Break the peace, and all four houses unite to end you.'\nScrawled beneath in shaky chalk: 'THE BLACK STONE LIES. DO NOT LOOK INTO IT.'",
        },
        {
          id: "oota-ch9-map",
          kind: "dm-notes",
          title: "ASCII Map — Mantol-Derith Trading Cavern",
          text: [
            "        N           MANTOL-DERITH BAZAAR                 ~ = Subt. Lake",
            "        ^                                                # = Barricade",
            "   +---------------+              +-----------------+",
            "   | Drow Enclave  |              | Duergar Enclave |",
            "   | (High Ledges) |              | (Krimgol)       |",
            "   +-------#-------+              +--------#--------+",
            "           |                               |",
            "   [Entry]===+====[Central Bazaar]=========+=====[~~~~~~~~~~~]",
            "             |    (Burning Stalls)         |     [~ Lake    ~]",
            "   +---------#-----+              +--------#-----+~ Pier    ~]",
            "   | Svirfneblin   |              | Zhentarim    |[~~~~~~~~~~]",
            "   | Enclave       |              | Vault (Ghazrim*",
            "   | (Yantha)      |              |  & Lorthuun) |",
            "   +---------------+              +--------------+",
            "   * = Gravenhollow Guide Ring inside Zhentarim Vault",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 10 — Descent into the Depths (Levels 9-10)
    // =========================================================================
    {
      title: "Descent into the Depths",
      order: 10,
      levelRange: "9-10",
      location: "Underdark",
      description:
        "Leading their Gauntlgrym expeditionary company deeper into the worsening chaos of the Lowerdark, the heroes must manage morale, rations, and attrition across demon-haunted tunnels while surviving ambushes from gnoll packs, rogue drow, and reality-twisting faerzress storms.",
      sections: [
        {
          id: "oota-ch10-s1",
          kind: "read-aloud",
          title: "Scene: Marching Into the Lowerdark",
          text: "The ring of Gravenhollow hums faintly against your palm, pulling like a lodestone down a vast, sloping shaft where the air grows hot and metallic. Behind you, shield dwarves adjust their packs and lizard-handlers hush nervous mounts. Ahead, violet lightning crackles silently across the cavern roof—faerzress storming as the Abyss bleeds closer to the world.",
        },
        {
          id: "oota-ch10-s2",
          kind: "dm-notes",
          title: "Managing the War Band & Logistics",
          text: "Do not roll individual attacks for 15+ allied NPCs in combat. Abstract the expedition:\n- Company Strength & Morale: Track Allied Troops (e.g., 12–20) and Supplies (Days of Rations). During major fights, assign the war band to hold the perimeter or fight off-screen skirmishes while the PCs engage the primary threat.\n- Camp Encounters: Use downtime watches to highlight faction friction—Zhentarim scouts clashing with Order of the Gauntlet knights, or dwarves showing early signs of Abyssal madness (Wis DC 13).\n- Pacing Tip: Run 2–3 memorable set-piece road encounters rather than rolling random tables every day, letting the party feel the escalating demon lord war.",
        },
        {
          id: "oota-ch10-s3",
          kind: "dm-notes",
          title: "Escalating Demonic Encounters",
          text: "Showcase the demon lords tearing the Underdark apart:\n- Gnoll Hunting Pack (Yeenoghu's Trail): 4–6 Gnoll Fangs of Yeenoghu, a Pack Lord, and hyena-spawned shoosuva or cult fanatics ambushing the baggage train from a high gallery. Leaves mutilated demon-touched tracks heading toward the Labyrinth.\n- Drow Scouting Party: House Baenre patrols (4 drow elite warriors, 1 drow mage, riding giant lizards) sweeping the Lowerdark to silence witnesses of Gromph's failed ritual.\n- Faerzress Rift Storm: A chamber pulsing with raw Abyssal energy spawns shadow demons or barlguras; casting spells here triggers Wild Magic surges and forces Wis DC 14 saves against short-term madness.",
        },
        {
          id: "oota-ch10-s4",
          kind: "dm-notes",
          title: "Approaching Gravenhollow & Milestone",
          text: "The Gravenhollow compass ring only leads travelers who genuinely seek knowledge—the final miles bend space subtly so hostile pursuing armies lose the trail.\n- The Living Threshold: As the party nears the library, the jagged basalt walls smooth into ancient carved pillars etched with stone giant runes of memory.\n- Milestone: Advance to level 10 upon guiding the expedition safely through the Lowerdark to the doors of Gravenhollow.",
        },
        {
          id: "oota-ch10-map",
          kind: "dm-notes",
          title: "ASCII Map — Lowerdark Chasm & Ambush Crossing",
          text: [
            "        N         LOWERDARK CHASM CROSSING               ~ = Abyssal Rift",
            "        ^                                                = = Stone Span",
            "                     [Road to Gravenhollow]",
            "                              |",
            "   +------------+    +--------+--------+    +------------+",
            "   | North Cliff|    | Narrow Archway  |    | Snipers'   |",
            "   | (Drow/Gnoll|    | (Baggage Train  |    | Gallery    |",
            "   |  Ambush)   |    |  Chokepoint)    |    | (Cover)    |",
            "   +------------+    +--------+--------+    +------------+",
            "   ~~~~~~~~~~~~~~~~~~         =         ~~~~~~~~~~~~~~~~~~",
            "   ~ Faerzress Rift ~=========+=========~ 200 ft. Drop   ~",
            "   ~~~~~~~~~~~~~~~~~~         =         ~~~~~~~~~~~~~~~~~~",
            "                     +--------+--------+",
            "                     | South Camp Ledge| (Expedition Rear)",
            "                     +-----------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 11 — Gravenhollow (Levels 10-11)
    // =========================================================================
    {
      title: "Gravenhollow",
      order: 11,
      levelRange: "10-11",
      location: "Gravenhollow",
      description:
        "Inside the colossal subterranean library of Gravenhollow, maintained by three ancient stone giant librarians, time itself ripples with living echoes of past, present, and future. Here the heroes uncover the truth of Gromph Baenre's catastrophic summoning—and meet the echo of exiled drow archmage Vizeran DeVir.",
      sections: [
        {
          id: "oota-ch11-s1",
          kind: "read-aloud",
          title: "Scene: The Hall of Living Stone",
          text: "Thirty-foot basilica doors swing inward without a sound, revealing a breathtaking vaulted archive carved from veined marble and gleaming basalt. Towering stone bookshelves vanish into serene blue twilight, and translucent figures—drow, illithids, dwarves, and forgotten heroes—drift silently between the aisles like reflections on still water.",
        },
        {
          id: "oota-ch11-s2",
          kind: "dm-notes",
          title: "The Three Stone Giant Keepers & Library Rules",
          text: "Gravenhollow is strictly non-violent; creatures attempting to harm another within its halls risk banishment by the library's ancient wards.\n- The Keepers: **Urmas** (Keeper of the Past), **Ustova** (Keeper of the Present), and **Ulthar** (Keeper of the Future). Each is an ancient, serene stone giant scholar who grants the party a **Stonespeaker Crystal** (allowing them to commune with engraved stone cylinders and visions).\n- The Three Wings:\n  1. Hall of the Past: Reveals ancient Underdark history and the creation of the faerzress.\n  2. Hall of the Present: Shows the current rampage of the demon lords across the Underdark—and the exact moment **Gromph Baenre** botched his Abyssal summoning in Menzoberranzan (manipulated by Lolth).\n  3. Hall of the Future: Offers eerie, shifting glimpses of a ruined Underdark—and the party standing beside a tall, scarred drow wizard around a blazing dark talisman.",
        },
        {
          id: "oota-ch11-s3",
          kind: "dm-notes",
          title: "Echoes & Meeting Vizeran DeVir",
          text: "Gravenhollow's signature feature is **Echoes**—spectral projections of visitors across time. PCs can converse with echoes of historical figures or even future versions of themselves.\n- Key Encounter — Echo of Vizeran DeVir: In the Hall of the Present, the party meets the crisp, intensely real echo of **Vizeran DeVir**, an exiled archmage of fallen House DeVir. Because Vizeran is actively researching the library right now, he perceives the heroes in real time and recognizes them as the instruments he needs.\n- The Invitation: Vizeran's echo explains that mortal armies cannot slay eight demon lords one by one, but a counter-ritual can draw them together to destroy each other. He invites the party to his hidden tower, **Araj** (the Tower of Vengeance), and sends his apprentice **Grin Ousstyl** (or leaves a teleportation/directional stone) to guide them.\n- Optional Tension: An echo or rival visitor (such as a mind flayer scholar or hostile drow agent) contests a key stone cylinder outside the library's peace-warded doors.",
        },
        {
          id: "oota-ch11-s4",
          kind: "handout",
          title: "Handout: Vision of Gromph's Summoning",
          text: "Pressing the Stonespeaker Crystal to the warm basalt tablet floods your mind with a blinding vision:\n'Inside a spider-carved spire of Menzoberranzan, an archmage in crimson robes chants over a shimmering pool of faerzress. Eight terrible shadows tear through the rift—not servants, but Demon Princes. Above the collapsing circle, a colossal obsidian spider laughs silently in the dark.'",
        },
        {
          id: "oota-ch11-map",
          kind: "dm-notes",
          title: "ASCII Map — Gravenhollow Library",
          text: [
            "        N           GRAVENHOLLOW ARCHIVES                # = Archway",
            "        ^                                                * = Keeper/Echo",
            "                  +------------------------+",
            "                  |   Hall of the Future   |",
            "                  |     (Ulthar *)         |",
            "                  +-----------#------------+",
            "                              |",
            "+------------------+    +-----+-----+    +------------------+",
            "| Hall of the Past #====#  Central  #====# Hall of Present  |",
            "| (Urmas *)        |    |  Rotunda  |    | (Ustova * &      |",
            "| (Ancient Lore)   |    | (Echoes)  |    |  Vizeran's Echo) |",
            "+------------------+    +-----+-----+    +------------------+",
            "                              #",
            "                     [Basalt Entry Doors]",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 12 — The Tower of Vengeance (Levels 11-12)
    // =========================================================================
    {
      title: "The Tower of Vengeance",
      order: 12,
      levelRange: "11-12",
      location: "Underdark",
      description:
        "Guided to Araj, the hidden basalt spire of exiled drow archmage Vizeran DeVir, the party learns his audacious—and morally treacherous—plan to forge the Dark Heart talisman, lure every demon lord to Menzoberranzan, and force them into a mutual slaughter.",
      sections: [
        {
          id: "oota-ch12-s1",
          kind: "read-aloud",
          title: "Scene: The Spire of Araj",
          text: "Rising from an island of jagged obsidian amid a silent subterranean cavern stands a slender, five-tiered wizard's tower banded with silver runes. Lanterns of cold emerald fire burn along its balconies, and a towering flesh golem stands motionless beside the arched bronze door as the drow apprentice beckons you across the narrow causeway.",
        },
        {
          id: "oota-ch12-s2",
          kind: "dm-notes",
          title: "Tower Layout & Vizeran's Servants",
          text: "Araj serves as the party's primary base of operations for Act III:\n- Ground Floor (Entry & Guardroom): Patrolled by Vizeran's loyal constructs (shield guardian / flesh golem) and his wary drow apprentice **Grin Ousstyl**.\n- Level 2 (Guest & Strategy Hall): Comfortable quarters where the party can safely leave their Gauntlgrym war band camped outside in the hidden cavern.\n- Level 3 (Library & Alchemical Workshop): Shelves of forbidden Abyssal treatises, faerzress containment jars, and divination mirrors.\n- Level 4 (Ritual Sanctum): A circular chamber ringed with adamantine conduits where Vizeran will forge the **Dark Heart**.\n- Optional Defense Encounter: If House Baenre or abyssal scouts tracked the party, a squad of fiends (e.g., erinyes/barlguras or slaadi/drow assassins) assaults the causeway while Vizeran prepares his wards.",
        },
        {
          id: "oota-ch12-s3",
          kind: "dm-notes",
          title: "Vizeran's Plan & The Dark Heart Shopping List",
          text: "Vizeran DeVir (drow archmage) is brilliant, icy, and consumed by ancient hatred for House Baenre (who annihilated House DeVir centuries ago). Insight DC 16 reveals he is hiding a personal vendetta beneath his pragmatic logic.\n- The Strategy: Craft the **Dark Heart**, a potent faerzress beacon, and plant it in **Menzoberranzan** to draw all rampaging demon lords into a single catastrophic battle royale, then finish the weakened survivor.\n- Required Components (Chapters 13–16):\n  1. **Unhatched Purple Worm Egg** (The Wormwrithings, Ch. 13)\n  2. **Central Eye of a Beholder** — Karazikar (Vast Oblivium, Ch. 13)\n  3. **Heart / Blood of a Goristro or Abyssal Fiend & Angel Feathers** (The Labyrinth, Ch. 14)\n  4. **Gromph Baenre's Grimoire** (Sorcere in Menzoberranzan, Ch. 15)\n  5. **Timmask Spores / Demon Lord Ichor** (Araumycos / Fetid Wedding, Ch. 16)\n- Milestone: Advance to level 12 after accepting Vizeran's commission and departing for the Wormwrithings.",
        },
        {
          id: "oota-ch12-s4",
          kind: "handout",
          title: "Handout: Vizeran DeVir's Ritual Ledger",
          text: "Written in neat, silver-inked Elvish on black vellum:\n'To forge the Dark Heart and bind the faerzress to our will, bring me intact:\n- One unhatched egg of a Purple Worm (seek the Wormwrithings)\n- The central antimagic eye of the beholder Karazikar (Vast Oblivium)\n- Feathers of a celestial and the heart of a mighty demon (the Labyrinth)\n- The grimoire of Archmage Gromph Baenre (Sorcere, Menzoberranzan)\n- Fresh fungal spores and ichor from the Demon Queen's wedding (Araumycos)'",
        },
        {
          id: "oota-ch12-map",
          kind: "dm-notes",
          title: "ASCII Map — Araj (The Tower of Vengeance)",
          text: [
            "        N         ARAJ — VIZERAN'S TOWER (Cross-Section) # = Door",
            "        ^                                                = = Spiral Stair",
            "                    +-------------------+",
            "                    | L4 Ritual Sanctum | (Dark Heart Forge *)",
            "                    +---------=---------+",
            "                    | L3 Study & Lab    | (Vizeran DeVir)",
            "                    +---------=---------+",
            "                    | L2 Strategy Hall  | (Party Quarters)",
            "                    +---------=---------+",
            "   [Cavern Camp]====# L1 Guardroom      | (Grin & Golem)",
            "   (Causeway)       +-------------------+",
            "   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "   ~        Subterranean Chasm Surrounding Spire        ~",
            "   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 13 — The Wormwrithings (Levels 12-13)
    // =========================================================================
    {
      title: "The Wormwrithings",
      order: 13,
      levelRange: "12-13",
      location: "The Wormwrithings",
      description:
        "Venturing into the colossal, honeycombed boreholes of the Wormwrithings, the party must infiltrate a purple worm nursery guarded by troglodytes and a fomorian to steal an intact egg—then descend into the vertical abyss of Vast Oblivium to slay the paranoid beholder Karazikar for his central eye.",
      sections: [
        {
          id: "oota-ch13-s1",
          kind: "read-aloud",
          title: "Scene: Tunnels of the Great Worms",
          text: "The passage opens into a dizzying honeycomb of smooth, twenty-foot-wide cylinders bored straight through solid granite in every direction. Dust cascades from the ceiling as a low, sub-audible rumble vibrates through your boots—something titanic is burrowing through the rock nearby, and the acrid stench of troglodytes drifts from the lower shafts.",
        },
        {
          id: "oota-ch13-s2",
          kind: "dm-notes",
          title: "The Worm Tunnels & Purple Worm Nursery",
          text: "Navigating the Wormwrithings requires Survival (DC 15) and Stealth (DC 14) to avoid attracting adult purple worms via heavy vibration.\n- Troglodyte Lair: A fanatical tribe led by a Troglodyte Champion worships the worms, using subterranean Dark Hunters and stench-filled chokepoints to ambush intruders.\n- The Purple Worm Nursery: A warm, humid cavern containing 3–4 silvery, 3-ft.-wide purple worm eggs (each weighs ~150 lbs; AC 15, 25 HP—handle carefully!). Guarded by a deformed fomorian caretaker (**Stronk**) and patrolled by a massive **Purple Worm** (or Elder Purple Worm) that emerges if loud combat erupts.\n- Tactical Tip: Reward clever stealth, Pass without Trace, or Tenser's Floating Disk / Portable Hole for extracting an egg without waking the entire nest.",
        },
        {
          id: "oota-ch13-s3",
          kind: "dm-notes",
          title: "Vast Oblivium & Karazikar's Maw",
          text: "Deep beyond the nursery yawns **Vast Oblivium**, a colossal vertical shaft hundreds of feet across, honeycombed with disintegrated tunnels and swaying rope bridges.\n- Karazikar's Minions: Cultists, enslaved duergar, and **Shedrak of the Eyes** (a scarred drow overseer) patrol the upper bridges and warn the beholder.\n- Karazikar the Beholder: Hovering in the central shaft (Karazikar's Maw), Karazikar uses verticality ruthlessly—floating 60 ft. above bridges, projecting his 150-ft. Antimagic Cone onto casters while firing Telekinetic, Disintegration, and Petrification rays at bridge-crossers.\n- Boss Counters: Encourage PCs to split up across multiple tunnel exits so the Antimagic Cone cannot cover everyone, use Fog Cloud/Darkness to break line of sight (eye rays require sight!), and harvest the central eye intact (Medicine or Arcana DC 13) upon victory.",
        },
        {
          id: "oota-ch13-s4",
          kind: "dm-notes",
          title: "Rewards & Milestone",
          text: "Loot in Karazikar's hoard includes gems, arcane scrolls, and a potent Underdark magic item (such as a Gem of Seeing or Ring of Free Action) to reward surviving the beholder's vertical lair.\n- Milestone: Advance to level 13 upon securing both the Purple Worm Egg and Karazikar's Central Eye.",
        },
        {
          id: "oota-ch13-map",
          kind: "dm-notes",
          title: "ASCII Map — Worm Nursery & Vast Oblivium",
          text: [
            "        N        WORM NURSERY             VAST OBLIVIUM (Vertical)",
            "        ^                                                        = = Bridge",
            "   +---------------+                      +------------------+",
            "   | Troglodyte    |                      | Upper Ledge      |",
            "   | Lair & Guards |                      | (Shedrak Patrol) |",
            "   +-------#-------+                      +--------+---------+",
            "           |                                       |",
            "   +-------+-------+                      +--------=---------+",
            "   | Worm Nursery  |   (Deep Tunnel)      | KARAZIKAR'S MAW *|",
            "   | (Eggs * +     #======================# (Beholder Hovers |",
            "   |  Stronk +     |                      |  in 200ft Shaft) |",
            "   |  Purple Worm) |                      +--------=---------+",
            "   +---------------+                               |",
            "   * = Egg / Beholder Eye                 [Treasure Alcove]",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 14 — The Labyrinth (Levels 13-14)
    // =========================================================================
    {
      title: "The Labyrinth",
      order: 14,
      levelRange: "13-14",
      location: "The Labyrinth",
      description:
        "Entering the twisting, mile-wide maze of the Labyrinth, the heroes step directly into a brutal turf war between Baphomet's minotaurs and Yeenoghu's gnoll hordes. Along the way they encounter the ruined Filthriddens, the eerie Gallery of Angels, and the reality-warping clockwork artifact known as the Maze Engine.",
      sections: [
        {
          id: "oota-ch14-s1",
          kind: "read-aloud",
          title: "Scene: Echoes of Horns and Howls",
          text: "The cavern walls rise sheer and parallel, branching into a dizzying network of hundred-foot corridors choked with rubble and cracked bones. From the left echoes the guttural cackle of a hundred hyenas; from the right rolls the bellow of a bronze hunting horn. The stone itself feels subtly wrong, as though the passages quietly rearrange behind your back.",
        },
        {
          id: "oota-ch14-s2",
          kind: "dm-notes",
          title: "Key Locations: The Filthriddens & Gallery of Angels",
          text: "Navigation requires Survival (DC 16); failure adds travel time and triggers gnoll/minotaur patrols.\n- The Filthriddens: A wretched refugee shantytown recently butchered by Yeenoghu's gnolls (Flind, Fangs of Yeenoghu, and a Balor vanguard). Survivors hide in collapsed cellars and warn that two horned/hyena Demon Lords are hunting each other nearby.\n- Gallery of Angels: A breathtaking, silent vault containing dozens of life-sized stone statues of weeping celestials—actually petrified angels trapped long ago. Harvesting genuine **angel feathers** (for Vizeran's ritual) requires either breaking a statue (risking a curse/madness save, Wis DC 16) or casting Greater Restoration on one to earn a grateful feather freely.\n- Spiral of the Horned King: Baphomet's minotaur cultists and a goristro stalk this sector—providing the Abyssal heart/blood component if the party ambushes a lone goristro.",
        },
        {
          id: "oota-ch14-s3",
          kind: "dm-notes",
          title: "Yeenoghu's Hunt & Baphomet's Collision",
          text: "At level 13–14, the party should feel the sheer terror of **Yeenoghu** (CR 24) and **Baphomet** (CR 23) stalking the same maze.\n- Running the Clash: Stage a dramatic encounter where Yeenoghu's gnoll horde corners the party near a crossroads—only for Baphomet's minotaurs (or the Horned King himself) to burst through a stone wall, locking the two Demon Lords in a titanic duel while the heroes slip away through the rubble.\n- Optional Modron Patrol: A squad of lost Modrons (monodrones, duodrones, tridrones, quadrone) marches stubbornly through the chaos toward the Maze Engine, offering cryptic warnings about planar order.",
        },
        {
          id: "oota-ch14-s4",
          kind: "dm-notes",
          title: "The Maze Engine Set Piece",
          text: "Suspended over a deep magma chasm by rusted chains hangs the **Maze Engine**—a colossal, ticking dodecahedron of Mechanus clockwork fallen into the Underdark.\n- Activating the Engine: If the party climbs aboard (Acrobatics DC 14) and activates it (Arcana/Investigation DC 15), the Engine begins a 12-round startup sequence while hostile **mephits, modrons, and a rogue goristro or demons** attack the platform, and the chains slowly snap!\n- Reality-Warping Effects: Each round roll/choose a wild effect (restoring spell slots, reversing time 1 round, or banishing nearby demons). At Round 12, the Engine plunges into the magma—or completes a pulse that banishes all demons within miles back to the Abyss (except demon lords unless DM allows a dramatic setback).\n- Milestone: Advance to level 14 upon surviving the Maze Engine and exiting the Labyrinth.",
        },
        {
          id: "oota-ch14-map",
          kind: "dm-notes",
          title: "ASCII Map — The Labyrinth & Maze Engine Chasm",
          text: [
            "        N         THE LABYRINTH & MAZE ENGINE            ~ = Magma Pit",
            "        ^                                                = = Chain/Walk",
            "   +----------------+       +--------------------+       * = Objective",
            "   | The Filthridden|=======| Crossroads of War  |",
            "   | (Gnoll Ruins)  |       | (Yeenoghu vs.      |",
            "   +----------------+       |  Baphomet Clash)   |",
            "                            +---------+----------+",
            "                                      |",
            "   +----------------+       +---------+----------+",
            "   | Gallery of     #=======# Magma Chasm Ledge  |",
            "   | Angels *       |       +---------+----------+",
            "   | (Feathers)     |       ~~~~~~~~~~=~~~~~~~~~~~",
            "   +----------------+       ~   +-----+-----+    ~",
            "                            ~   |MAZE ENGINE|    ~",
            "                            ~   | (Clockwork|    ~",
            "                            ~   |  Platform)|    ~",
            "                            ~   +-----------+    ~",
            "                            ~~~~~~~~~~~~~~~~~~~~~~",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 15 — The City of Spiders (Level 14)
    // =========================================================================
    {
      title: "The City of Spiders",
      order: 15,
      levelRange: "14",
      location: "Menzoberranzan",
      description:
        "To finish the Dark Heart ritual, the heroes must infiltrate Menzoberranzan—the legendary, treacherous City of Spiders—navigate drow house intrigue involving Matron Quenthel Baenre and Jarlaxle's Bregan D'aerthe, and break into Archmage Gromph Baenre's sealed sanctum atop Sorcere to steal his grimoire.",
      sections: [
        {
          id: "oota-ch15-s1",
          kind: "read-aloud",
          title: "Scene: Menzoberranzan Aglow",
          text: "Beyond the hidden watch-caverns, a staggering two-mile cavern blazes with violet, indigo, and emerald faerie fire. Delicate spires of sculpted stalagmite rise like jagged crowns around the glowing pillar of Narbondel. Yet even from afar, the City of Spiders is on edge—drow patrol flyers wheel beneath the ceiling, and a shimmering arcane barrier seals the black tower of Sorcere.",
        },
        {
          id: "oota-ch15-s2",
          kind: "dm-notes",
          title: "Infiltration, Factions & City Districts",
          text: "Open warfare in Menzoberranzan is suicide. Reward disguises (Seeming, Polymorph, drow cloaks), stealth, and factional leverage:\n- Bazaar & Mantol-Derith Gate: Best entry points; heavy House patrols (6 drow elite warriors, 1 drow mage, 1 drider).\n- Bregan D'aerthe (Jarlaxle Baenre / Kimmuriel Oblodra): The suave mercenary band secretly monitors the party. Jarlaxle is pragmatic and fears the demon lords—he offers safe houses, forged passes, and intel on Sorcere's defenses in exchange for a favor or assurance that Menzoberranzan won't be needlessly razed (creating delicious tension with Vizeran's vengeance plot!).\n- House Baenre & Matron Quenthel: Quenthel has locked down Sorcere to hide her brother Gromph's catastrophic mistake. If captured or exposed, PCs may even be dragged before Quenthel, who might secretly allow them to fix the mess rather than admit House Baenre's fault.",
        },
        {
          id: "oota-ch15-s3",
          kind: "dm-notes",
          title: "Heist in Sorcere — Gromph's Sanctum",
          text: "Sorcere is the conical stalagmite academy of drow wizardry inside Tier Breche:\n- Outer Approach: Patrolled by drow mages, shadow demons leaking from the rift, and gargoyle sentinels.\n- Lower Tower Levels: Arcane traps (Glyph of Warding, DC 17 Investigation; Dispel Magic DC 17) and a guardian **Yochlol** or **Iron Golem** stationed by House Baenre.\n- Gromph's Inner Sanctum (Top Level): Shattered glass, scorched summoning circles, and lingering Abyssal rifts. Defended by bound fiends (e.g., a glabrezu or two vrocks + rogue drow mage rival). **Gromph's Grimoire** sits locked inside a warded obsidian lectern (Arcana or Thieves' Tools DC 18; failure triggers a Chain Lightning trap, Dex DC 17).\n- Placing the Dark Heart (Preview): Note this exact sanctum—it is the prime epicenter of Gromph's original spell if the party later follows Vizeran's plan in Chapter 17.",
        },
        {
          id: "oota-ch15-s4",
          kind: "handout",
          title: "Handout: Torn Page from Gromph's Notes",
          text: "Singed at the edges and written in frantic drow shorthand:\n'The weave bent beneath my fingers—someone whispered through the faerzress and widened the aperture a hundredfold! Lolth herself smiled as the Prince of Demons stepped through. No single banishment will hold them; only an inverted resonance of the same nexus can pull the threads back together.'",
        },
        {
          id: "oota-ch15-map",
          kind: "dm-notes",
          title: "ASCII Map — Menzoberranzan & Tier Breche (Sorcere)",
          text: [
            "        N        MENZOBERRANZAN (City of Spiders)        # = Ward/Gate",
            "        ^                                                * = Objective",
            "                  +------------------------+",
            "                  |   TIER BRECHE (North)  |",
            "                  |  [Arach-Tinilith]      |",
            "                  |  [Sorcere / Gromph's *]|",
            "                  +-----------#------------+",
            "                              |",
            "   +---------------+    +-----+-----+    +---------------+",
            "   | House Baenre  |    | Narbondel |    | Bregan D'aerthe",
            "   | (Quenthel)    +----+ (Clock    +----+ (Jarlaxle's   |",
            "   +---------------+    |  Pillar)  |    |  Safe House)  |",
            "                        +-----+-----+    +---------------+",
            "                              |",
            "                     [Bazaar & West Gate]",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 16 — The Fetid Wedding (Levels 14-15)
    // =========================================================================
    {
      title: "The Fetid Wedding",
      order: 16,
      levelRange: "14-15",
      location: "Sloobludop",
      description:
        "Racing to stop Zuggtmoy from completing her unholy marriage to Araumycos—the continent-spanning fungal intelligence beneath the Underdark—the heroes rally Sovereign Basidia's myconids, crash the surreal bridal procession, and survive the chaotic collision of Zuggtmoy and Juiblex, the Faceless Lord.",
      sections: [
        {
          id: "oota-ch16-s1",
          kind: "read-aloud",
          title: "Scene: The Bridal Procession of Rot",
          text: "Beneath a cathedral of weeping mycelia, a glowing carpet of pale, pulsing fungus stretches toward the immense, breathing heart of Araumycos. Hundreds of entranced myconids and spore-choked captives sway in silent rapture as towering fungal heralds scatter iridescent spores—while from a fissure in the cavern wall, a glistening black tide of corrosive ooze begins to pour.",
        },
        {
          id: "oota-ch16-s2",
          kind: "dm-notes",
          title: "Myconid March & The Fungal Nexus",
          text: "Note for DM: The canonical chapter location tag references Sloobludop's Darklake basin, while the wedding itself unfolds in the deep mycelial caverns of **Araumycos** (reachable via the fungal roots beneath Neverlight Grove or flooded tunnels from the Darklake).\n- Allied Vanguard: Sovereign **Basidia** (and Stool, now grown!) marches with loyal myconid adults to hold off the outer ring of corrupted spore servants and Spore Servant Brutes.\n- The Bridal Court: **Chamberlain of Zuggtmoy** and **Bridesmaids of Zuggtmoy** weave mind-control spores (Con DC 17 or poisoned/charmed) around the central altar where **Zuggtmoy** prepares to fuse her Abyssal essence with the sleeping mind of Araumycos.",
        },
        {
          id: "oota-ch16-s3",
          kind: "dm-notes",
          title: "Waking Araumycos & Juiblex Crashes the Wedding",
          text: "If Zuggtmoy merges with Araumycos, her fungal dominion will swallow the entire Underdark. The party must break the ritual before Round 6:\n- Psychic Intervention: Entering the psychic astral/spore-meld of Araumycos (or blasting the corrupted mycelial nodes, AC 16, 60 HP each) awakens the ancient fungal intelligence, which violently rejects Zuggtmoy.\n- Enter Juiblex (The Faceless Lord, CR 23): Drawn by hatred of his Abyssal rival, **Juiblex** surges out of the eastern slime fissures accompanied by black puddings and alkiliths, smashing straight into Zuggtmoy's bridal court!\n- Boss Tactics: Let Zuggtmoy and Juiblex trade devastating blows in the center while the party battles their lieutenants, disrupts the final spore conduits, harvests fresh demon ichor/timmask spores for Vizeran's Dark Heart, and retreats as Araumycos's psychic shockwave scatters both Demon Lords.\n- Milestone: Advance to level 15 upon disrupting the Fetid Wedding and returning to Araj with all ritual components.",
        },
        {
          id: "oota-ch16-s4",
          kind: "handout",
          title: "Handout: Sovereign Basidia's Battle Plan",
          text: "Shared via rapport spores before the charge:\n'Our circle will draw the spore-slaves at the outer rim. Strike straight for the three pulsing mycelial hearts binding Araumycos's mind! Do not breathe the golden wedding haze—and if the Faceless Slime arrives as the echoes foretold, let the two horrors tear at each other while you shatter the altar.'",
        },
        {
          id: "oota-ch16-map",
          kind: "dm-notes",
          title: "ASCII Map — Araumycos Fungal Sanctum (Fetid Wedding)",
          text: [
            "        N         ARAUMYCOS MYCELIAL SANCTUM             ~ = Acid Ooze",
            "        ^                                                * = Mycelial Node",
            "                  +------------------------+",
            "                  |  HEART OF ARAUMYCOS *  |",
            "                  | (Zuggtmoy's Altar)     |",
            "                  +----#--------------#----+",
            "                       |              |",
            "   +------------+  +---+--------------+---+  +------------+",
            "   | West Node *|==|   Bridal Procession  |~~| Slime Rift |",
            "   | (Spore Pod)|  |   (Juiblex Crashes!) |~~| (Juiblex's |",
            "   +------------+  +----------+-----------+~~|  Vanguard) |",
            "                              |              +------------+",
            "                   +----------+-----------+",
            "                   | Outer Rim (Basidia & |",
            "                   |  Myconid Allies)     |",
            "                   +----------------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 17 — Against the Demon Lords (Level 15)
    // =========================================================================
    {
      title: "Against the Demon Lords",
      order: 17,
      levelRange: "15",
      location: "Underdark",
      description:
        "With the Dark Heart forged at Araj, the heroes choose where to plant the Abyssal beacon—Menzoberranzan or a remote faerzress vault—and trigger Vizeran's grand summoning. Every surviving Demon Lord converges in an apocalyptic battle royale, leaving the bruised, furious Prince of Demons for the party to banish once and for all.",
      sections: [
        {
          id: "oota-ch17-s1",
          kind: "read-aloud",
          title: "Scene: The Heart Ignites",
          text: "The Dark Heart pulses once—then erupts with a pillar of shrieking violet lightning that splits the cavern ceiling. Reality tears open in six places at once. The air reeks of ozone, rot, blood, and brimstone as towering silhouettes step through the faerzress—Demon Princes glaring at one another with ancient, murderous loathing as the stone floor fractures beneath their feet.",
        },
        {
          id: "oota-ch17-s2",
          kind: "dm-notes",
          title: "Placing the Dark Heart & Vizeran's Endgame",
          text: "Before the finale, the party faces their final moral decision:\n- Plant the Dark Heart in Menzoberranzan (Sorcere): Fulfils Vizeran's vengeance; maximizes faerzress resonance so every Demon Lord is pulled in, but unleashes catastrophic collateral destruction across the drow city (angering Jarlaxle and innocent bystanders).\n- Plant the Dark Heart in a Remote Faerzress Cavern: Requires a grueling ritual defense while Vizeran channels extra power (Arcana DC 17 checks + defending Vizeran against waves of balors, mariliths, and cultists for 4 rounds), sparing Menzoberranzan.\n- Watch Vizeran: Once the ritual peaks, Vizeran may attempt to claim dominion over the weakened survivors or flee—let PCs confront or outsmart him if he betrays the alliance.",
        },
        {
          id: "oota-ch17-s3",
          kind: "dm-notes",
          title: "The Demon Lord Battle Royale (Player-Controlled Option)",
          text: "This is the iconic set piece of Out of the Abyss. The surviving Demon Lords—**Demogorgon**, **Orcus**, **Graz'zt**, **Baphomet**, **Yeenoghu**, **Zuggtmoy**, **Juiblex**, and **Fraz-Urb'luu** (omit any already banished)—immediately attack one another in a colossal kaiju clash.\n- Pro DM Technique: Hand the stat blocks of the competing Demon Lords to your players for 3–5 rounds of glorious PvP mayhem while their own characters take cover or snipe targets of opportunity! Track damage so the last Demon Lord standing (traditionally **Demogorgon, Prince of Demons**) emerges heavily wounded (~150–250 HP remaining, Legendary Resistances partially spent, spell slots depleted).\n- If you prefer narrative pacing: Describe the titanic duel cinematically over 3 rounds while the party fights off stray balors/chasmes and shields allied NPCs (Bruenor's dwarves, Basidia, surviving prisoners).",
        },
        {
          id: "oota-ch17-s4",
          kind: "dm-notes",
          title: "Final Boss: Wounded Demogorgon & Campaign Epilogue",
          text: "As the last rival Demon Lord dissolves into Abyssal ichor, the battered **Demogorgon** turns his twin mandrill heads toward the mortal heroes who dared trap him.\n- Demogorgon Tactics (Wounded State): Uses **Gaze** (Beguiling/Hypnotic/Insanity, Wis DC 23) to split the party, **Tentacle** slams (reducing max HP), and **Maddening Gaze** legendary actions. Keep him terrifying but beatable for a level-15 party—emphasize crumbling terrain, falling spires, and heroic teamwork (Dawnbringer, allied buffs, Stonespeaker magic).\n- Victory & Epilogue: Slaying Demogorgon's physical form violently hurls his essence back to the 88th layer of the Abyss and seals Gromph's planar wound. Resolve the fates of the surviving Velkynvelve prisoners, Blingdenstone, Neverlight Grove, Gracklstugh, and Gauntlgrym—the heroes are celebrated across the Underdark and Sword Coast as the Saviors of the Depths.",
        },
        {
          id: "oota-ch17-s5",
          kind: "handout",
          title: "Handout: Demon Lord Battle Royale Roster",
          text: "Titans converging on the Dark Heart:\n- Demogorgon (Prince of Demons) — Twin heads, madness gazes, tentacle slams.\n- Orcus (Prince of Undeath) — Wand of Orcus, necrotic blasts, undead legion.\n- Graz'zt (Dark Prince) — Acid greatsword, charm mastery, shadow cunning.\n- Baphomet (Horned King) — Heartcleaver glaive, charging gore, maze magic.\n- Yeenoghu (Beast of Butchery) — Triple-headed flail, paralytic rampage.\n- Zuggtmoy & Juiblex — Spore clouds vs. acidic slime waves.",
        },
        {
          id: "oota-ch17-map",
          kind: "dm-notes",
          title: "ASCII Map — The Shattered Nexus (Final Showdown)",
          text: [
            "        N         SHATTERED NEXUS (Final Battle)         * = Dark Heart",
            "        ^                                                ~ = Faerzress Rift",
            "   +---------------+    [North Balcony]    +---------------+",
            "   | Orcus /       |    (Party Cover /     | Baphomet /    |",
            "   | Graz'zt Entry |     Vizeran Ritual)   | Yeenoghu Entry|",
            "   +-------+-------+           |           +-------+-------+",
            "           |         +---------+---------+         |",
            "           +========>|  COLLAPSED PLAZA  |<========+",
            "                     |   (DARK HEART *)  |",
            "   ~~~~~~~~~~~~~~~~~~|   DEMOGORGON'S    |~~~~~~~~~~~~~~~~~~",
            "   ~ Abyssal Chasm  ~|   FINAL STAND     |~ Faerzress Fire ~",
            "   ~~~~~~~~~~~~~~~~~~+---------+---------+~~~~~~~~~~~~~~~~~~",
            "                               |",
            "                     [Allied Escape Tunnel]",
          ].join("\n"),
        },
      ],
    },
  ];
}
