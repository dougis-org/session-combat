import type { TemplateChapter } from "../../types";

/**
 * Full 3-chapter DM guide structure for The Keep on the Borderlands (B2).
 * Preserves exact canonical order (1-3), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function b2Chapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — The Keep (Level 1)
    // =========================================================================
    {
      title: "The Keep",
      order: 1,
      levelRange: "1",
      location: "Keep on the Borderlands",
      description:
        "Adventurers arrive at the stone frontier fortress perched on the edge of the untamed Borderlands. Serving as base camp, market, and garrison, the Keep offers rumors, gear, healing, and patronage from the Castellan—while concealing a treacherous Chaos Priest spying from the private apartments for the cultists in the Caves of Chaos.",
      sections: [
        {
          id: "b2-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Approach to the Frontier Fortress",
          text: "A narrow stone causeway climbs from the timbered valley toward sheer limestone crags crowned by gray battlements. Banners snap in the ridge wind above the twin flanking towers of the outer gatehouse, where iron-shod halberds glint beside a raised drawbridge. Beyond the heavy oak gates, the clang of a smith's hammer mingles with wagon wheels, barking hounds, and the low murmur of merchants trading at the edge of civilization.",
        },
        {
          id: "b2-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Garrison Law & Sandbox Pacing",
          text: "Starting Level: 1. The Keep is an active military outpost designed to protect the realm's frontier from humanoid raiders. Treat it as a safe haven that still enforces firm discipline.\n\nKeep Regulations:\n- Gate Check: Guards at Area 1–2 inspect newcomers, record names, and insist all peace-bonds be tied on hilts inside the Outer Bailey. Only the Castellan's invited guests or accredited merchants may enter the Inner Bailey (Area 18).\n- Curfew & Watch: Gates seal at dusk. Two patrols of 4 men-at-arms circulate hourly; starting brawls or stealing draws swift arrest by the Bailiff (Area 6) and fines or expulsion.\n- Hiring Retainers: Off-duty scouts, torchbearers, and men-at-arms frequent the Tavern (Area 15) and Traveler's Inn (Area 14). Expect 2–5 gp/day plus a half-share of treasure for trained fighters; Persuasion DC 12 improves loyalty.\n\nMilestones: Grant level 2 once the party either exposes the treacherous guest priest (Area 7b) or survives their first wilderness expedition and returns with actionable intelligence for the Castellan.",
        },
        {
          id: "b2-ch1-s3",
          kind: "dm-notes",
          title: "Outer Bailey — Gatehouse, Bailiff, Apartments & Shops (Areas 1–13)",
          text: "The lower courtyard handles trade, lodging, and civilian crafts under the watch of the Bailiff:\n- Areas 1–3 (Gateway, Outer Gatehouse & Entry Yard): Twin guard towers flank the portcullis and drawbridge. A sharp-eyed corporal logs arrivals, collects modest gate tolls from cargo wagons, and directs armed adventurers to the Inn or Tavern.\n- Areas 4–5 (Common Stables & Warehouse): Flat-roofed stone stables with parapet access for defenders; grooms charge 5 sp/night per mount. The padlocked warehouse stores bulk merchant cargo under watch seal.\n- Area 6 (Bailiff's Tower): Office and quarters of the Bailiff and his scribe, who adjudicate petty disputes, issue trade permits, and manage the Outer Bailey watch.\n- Area 7 (Private Apartments 7a–7e): Row of rented stone suites. Area 7a houses a shrewd Jewel Merchant and his wife (buys gems at fair value, guarded by hidden iron shutters). Area 7b lodges a jovial visiting priest (actually the Chaos spy; see spy section below). Areas 7c–7e hold traveling factors and artisans.\n- Areas 8–10 (Smithy, Provisioner & Trader): The Smithy (Area 8) repairs armor and sells standard martial gear; the Provisioner (Area 9) stocks rations, rope, oil, torches, and camp kits; the Trader (Area 10) deals in pelts, mounts, and bulk frontier supplies.\n- Area 11 (Loan Bank): Managed by a cautious banker and elderly clerk behind barred windows with an armed guard. Exchanges coinage for a 10% fee, rents secure strongboxes, and issues short-term loans against collateral.\n- Areas 12–13 (Watch Tower & Storage): The Captain of the Watch oversees outer perimeter defense from Area 12; Area 13 holds spare timber and siege repair stores.",
        },
        {
          id: "b2-ch1-s4",
          kind: "dm-notes",
          title: "Outer Bailey — Inn, Tavern, Guild House & Chapel (Areas 14–17)",
          text: "These four buildings form the social and spiritual hub for adventurers preparing to venture into the Borderlands:\n- Area 14 (Traveler's Inn): Clean two-story lodging offering common-room cots (5 sp) and private rooms (2 gp). Quiet enough for planning expeditions; the innkeeper's family knows who arrived or departed within the last week.\n- Area 15 (Tavern): An L-shaped, two-story taproom buzzing with off-duty guards, teamsters, and mercenaries. Best spot to roll on the Rumor Table (Investigation or Persuasion DC 11–13 over a round of ale) or recruit hirelings. Pickpockets occasionally work the crowd (Passive Perception 13 to spot).\n- Area 16 (Guild House): Two-story hall run by visiting merchant and craft guild factors. Collects 5% guild dues on commercial consignments and quietly tracks bandit losses along the frontier roads. Guild agents pay 25–50 gp for recovered cargo manifests.\n- Area 17 (Chapel): Heavily built stone sanctuary tended by the devout Curate and three acolytes. The reinforced doors lock with keys held only by the Curate and the Castellan. The Curate offers *Cure Wounds* or *Lesser Restoration* for modest donations (10–25 gp or service to the Keep). He privately confides (Persuasion DC 13) that the visiting priest in Area 7b avoids morning prayers and asks unsettling questions about patrol schedules.",
        },
        {
          id: "b2-ch1-s5",
          kind: "dm-notes",
          title: "Inner Bailey & Fortress Command (Areas 18–27)",
          text: "A second fortified wall separates the civilian ward from the Keep's military heart:\n- Area 18 (Inner Gatehouse): Staffed by the Captain and Sergeant of the Guard; unauthorized visitors are firmly turned away unless summoned by the Castellan.\n- Areas 19–23 (Small Tower, Well, Granary, Armory & Great Tower): The inner courtyard encloses a deep spring well (Area 20), siege granary (Area 21), garrison armory (Area 22), and flanking watch towers (Areas 19 and 23) commanding the cliff approaches.\n- Areas 24–26 (The Fortress, Corner Towers & Central Towers): The main keep houses the garrison barracks, mess hall, and cavalry stables. In the Central Towers (Area 26) reside the Castellan's closest aides: a scholarly clerical Scribe and a sharp-witted Elven Advisor versed in arcane lore.\n- Area 27 (Castellan's Chamber): High above the main roof with private battlements, the Castellan governs the Keep. Play him as a seasoned, fair, and pragmatic commander stretched thin by rising raids. If the party proves reliable—by delivering bandit proofs, exposing the spy, or mapping the ravine—he grants bounties, inner-bailey hospitality, and letters of commendation.",
        },
        {
          id: "b2-ch1-s6",
          kind: "dm-notes",
          title: "Keep Intrigue — Unmasking the Treacherous Chaos Priest (Area 7b)",
          text: "Hidden Threat: The friendly, well-dressed visiting cleric lodging in Private Apartment 7b is secretly a Chaos Priest serving the Shrine of Evil Chaos (Chapter 3, Area K). He poses as a wandering mendicant while funneling intelligence on Keep patrols and newly arrived adventuring bands to the ravine.\n\nClues & Investigation:\n- Social Tell: He buys drinks at the Tavern (Area 15) and cheerfully probes newcomers about their march order, spells, and planned departure time (Insight DC 14 reveals his questions are far too tactical).\n- Chapel Friction: The Curate (Area 17) notes he never takes communion and carries an unfamiliar tarnished medallion beneath his collar (Perception DC 15).\n- Night Drops: Watching Apartment 7b after curfew (Stealth DC 13) catches him passing a wax-sealed note to a hooded roughneck near the Common Stables (Area 4) or lowering a weighted pouch over the outer curtain wall.\n- Room Search: Inside 7b, a false bottom in his travel chest (Investigation DC 14) hides an iron Chaos symbol, crimson vestments, and a coded tally of Keep guard rotations.\n\nTactics if Cornered: Rather than surrendering, the priest whistles in 4 hired cutthroats (bandits) loitering in the alley, casts *Command* or *Hold Person* on the sturdiest warrior, and attempts to bolt out a postern or bluster to the watch that the party attacked a holy man. Presenting physical proof from his chest wins the Castellan's immediate gratitude (150 gp reward) and deprives the Caves of Chaos of advance warning.",
        },
        {
          id: "b2-ch1-s7",
          kind: "handout",
          title: "Handout: Keep Traveler's Rumor Table (1d12)",
          text: "ROLL 1d12 OR DEAL AT THE TAVERN (Area 15) & INN (Area 14):\n1. 'Tribes of goblins and orcs dwell in a jagged ravine two miles northeast, yet they fight each other almost as much as travelers.' (True)\n2. 'Stay off the mossy mound in the eastern marsh; scaly folk sleep beneath it and hunt at dusk.' (True)\n3. 'A mad hermit living in a hollow oak deep in the woods commands a mountain lion.' (True)\n4. 'A merchant who vanished on the east road was carrying a silver chalice—bandits took him alive.' (Half-true; raiders hold loot, captives are in the Caves)\n5. 'The Curate locks his chapel at night because he hoards dragon gold beneath the altar.' (False)\n6. 'Something in the upper caves turns bold warriors into cold stone with a single glance.' (True — Medusa in Area K)\n7. 'The goblins pay a hulking ogre in salted beef to guard their back tunnel.' (True — Areas D & E)\n8. 'A dark bell hangs deep in the ravine; ringing it wakes the dead.' (True — Chaos Bell in Area K)\n9. 'The Jewel Merchant in the apartments is actually a polymorphed elf prince.' (False)\n10. 'Someone inside these very walls has been tipping off raiders about departing caravans.' (True — Priest in 7b)\n11. 'An isolated cave north of the hills leads straight to an ancient king's tomb.' (Unverified — Cave of the Unknown)\n12. 'Even the hobgoblins avoid the twisting middle cavern where a horned beast bellows.' (True — Minotaur in Area I)",
        },
        {
          id: "b2-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Keep on the Borderlands",
          text: [
            "        N           KEEP ON THE BORDERLANDS            # = Gate/Door",
            "        ^           (Cliff Drop on N, E, W)            = = Causeway",
            "  +----------------------------------------------------------------+",
            "  | [25]          INNER BAILEY (Military Ward)               [25]  |",
            "  |      +------+  +------------------+  +------+                  |",
            "  | [19] |21 Grn|  | 24 THE FORTRESS  |  |22 Arm|  [23] Great Twr  |",
            "  |      +------+  | [26] Central Twr |  +------+                  |",
            "  |  (20) Well     | [27] Castellan   |                            |",
            "  |                +--------#---------+                            |",
            "  +-------------------------#--[18] Inner Gatehouse----------------+",
            "  | [12] Watch      OUTER BAILEY (Civilian Ward)        +--------+ |",
            "  |  Twr   +-----+  +------+  +------+  +------+        |17Chapel| |",
            "  | [13]   |14Inn|  |15Tav |  |16Gld |  |11Bank|        +---#----+ |",
            "  |        +-----+  +------+  +------+  +------+                   |",
            "  | +----+ +-----+  +------+  +------+  +--------------------+     |",
            "  | | 6  | |8Smth|  |9Prov |  |10Trad|  | 7a-7e Apartments   |     |",
            "  | |Bail| +-----+  +------+  +------+  | (7b: Chaos Spy!)   |     |",
            "  | +----+                              +--------------------+     |",
            "  | +-----------+   (3) Entry Yard      +--------------------+     |",
            "  | | 4 Stables |                       | 5 Common Warehouse |     |",
            "  +-------------+---------[#]-----------+--------------------------+",
            "                       [1-2] Gatehouse",
            "                            ||  = Road South to Borderlands",
            "Legend: 1-3 Gate/Yard | 4-6 Stables/Whse/Bailiff | 7 Apts (7b Spy)",
            " 8-11 Shops/Bank | 14-17 Inn/Tav/Guild/Chapel | 18-27 Inner Fortress",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The Wilderness (Levels 1-2)
    // =========================================================================
    {
      title: "The Wilderness",
      order: 2,
      levelRange: "1-2",
      location: "Borderlands",
      description:
        "Beyond the Keep's drawbridge stretch miles of dense woodland, marshy fens, and craggy hills linking civilization to the Caves of Chaos. Adventurers navigating the frontier encounter goblin trail ambushes, nocturnal lizardfolk on their swampy mound, giant spiders, an unhinged forest hermit, human raiders, and the mysterious Cave of the Unknown.",
      sections: [
        {
          id: "b2-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Into the Untamed Borderlands",
          text: "The cobbled road soon dissolves into rutted mud bordered by gnarled oaks and thorny brambles. To the southeast, low mist clings to stagnant reeds where unseen shapes slip beneath dark water; to the northeast, jagged limestone ridges rise like broken teeth above the canopy. A crow croaks once from a lightning-split pine, and the distant banners of the Keep vanish behind the trees.",
        },
        {
          id: "b2-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Travel Pacing & Wandering Encounters",
          text: "Recommended Level: 1–2. The Caves of Chaos lie roughly 1.5 to 2 miles northeast of the Keep along winding game trails and old logging tracks, while the wider Borderlands invite classic hexcrawl exploration.\n\nTravel & Navigation:\n- Visibility & Stealth: Dense underbrush limits sightlines to 60–90 feet off-road. Tracking humanoid raiders requires Survival DC 12; avoiding getting turned around in the eastern fens requires Survival DC 13.\n- Trail Ambush (Signature Encounter): Between the Keep and the ravine, a mixed scouting band (6 goblins and 3 orcs) crouches behind fallen logs on a sunken stretch of road. Passive Perception 14 spots glinting spearheads; if surprised, the goblins loose shortbows from cover while the orcs charge to cut off retreat.\n- Random Wilderness Checks: Roll 1d6 every 2 hours of travel or once per night camp (encounter on 1): (1) 2d4 wolves, (2) 1d6+2 goblin scouts, (3) 1d4+1 orc raiders, (4) 1d4 giant centipedes, (5) Keep mounted patrol (friendly, shares warnings), (6) fleeing peddler cart chased by bandits.\n\nMilestones: Advance to level 2 if not yet reached after clearing at least two wilderness sites or surviving the trail ambush and scouting the ravine rim.",
        },
        {
          id: "b2-ch2-s3",
          kind: "dm-notes",
          title: "The Marshes & Woods — Lizard Man Mound & Spider's Lair",
          text: "Two iconic natural hazards lie off the main road to the east and south:\n- Mound of the Lizard Men (Southeastern Fens): A soggy, reed-choked hummock rises above knee-deep bog water, honeycombed with muddy burrows housing a small tribe of 8–10 lizardfolk. By day they bask or sleep below and ignore travelers who keep to the dry bank; stepping onto the mound or lingering after dusk provokes a swift javelin-and-club ambush. Difficult terrain slows armored characters (Athletics DC 12 to avoid slipping in mire). Parley (Persuasion DC 14 with food or shiny metal) can buy safe passage; their central burrow holds waterlogged salvage from drowned travelers (coins, a silver dagger, and a potion of healing).\n- The Spider's Lair (Deep Scrub Woods): A shadowed hollow draped in thick gray webbing conceals 2–3 giant spiders perched in the branches above old bones and wrapped packs. Spotting the anchored trip-strands requires Perception DC 14; creatures blundering in are restrained (Strength DC 12 to tear free). Clearing the hollow yields a tangled adventurer's satchel containing 45 gp, a scroll of *Web*, and an inked sketch pointing toward the Cave of the Unknown.",
        },
        {
          id: "b2-ch2-s4",
          kind: "dm-notes",
          title: "Deep Forest & Hills — The Mad Hermit & The Raider Camp",
          text: "Humanoid loners and outlaws complicate any careless trek through the woods and uplands:\n- The Mad Hermit (Ancient Forest): Deep beneath the canopy stands an enormous hollow oak whose doorway is screened by dense briars (Perception DC 13). Inside dwells a wild-eyed recluse who fled civilization years ago, accompanied by a fierce pet mountain lion (panther/lion stats). He speaks in riddles about 'the iron men of the stone hill' and reacts violently if anyone touches his hoard or threatens his cat. Calming him (Persuasion or Animal Handling DC 15) earns genuine lore about secret paths into the ravine; fighting him is dangerous at level 1 as he uses hit-and-run dagger strikes and throws flasks of oil from tree limbs. Buried beneath his leaf bedding lie a stash of coins, a *Potion of Invisibility*, and a *Ring of Protection* (or +1 cloak for gentler 5e pacing).\n- The Raider Camp (Northern Hills): A concealed clearing framed by boulders serves as a staging camp for 8–10 human bandits and a veteran bandit captain who hit caravans bound for the Keep. Two sentries watch the ridge (Stealth DC 13 to bypass). The camp holds stolen provision crates stamped with the Keep Guild House mark, a locked strongbox (Thieves' Tools DC 14, 120 gp and silver ingots), and a scrap of parchment proving someone at the Keep tipped off their last heist.",
        },
        {
          id: "b2-ch2-s5",
          kind: "dm-notes",
          title: "The Cave of the Unknown & Scouting the Ravine Rim",
          text: "Two major destinations anchor the northern edge of the Borderlands:\n- The Cave of the Unknown (Northwestern Hills): Marked on regional charts as an isolated fissure miles from the ravine, this site is intentionally left open for the DM to tailor to the party. Three ready-to-run options:\n  1. Forgotten Borderland Barrow: A sealed stone tomb guarded by 4 skeletons holding an ancient +1 longsword and a map of the ravine's upper cliff ledges.\n  2. Displaced Monster Lair: A wounded manticore or pair of harpies driven out of the Caves of Chaos by the Minotaur—willing to trade ravine intelligence for food and peace.\n  3. Smuggler's Cache: A dry alcove used by the Raider Camp and Keep fence to stash contraband and black-market weapons.\n- Scouting the Caves of Chaos Rim: Following the northeastern ridge brings the party to the wooded bluff overlooking the horseshoe ravine. Characters who scout carefully (Stealth DC 12, Perception DC 13) spot a dead pine tree used as a lookout perch, narrow ledges linking upper and lower cave mouths, and wisps of cookfire smoke from at least four separate entrances—making it clear this is not a single tribe's lair.",
        },
        {
          id: "b2-ch2-s6",
          kind: "handout",
          title: "Handout: Castellan's Bounty Notice & Scout's Field Notes",
          text: "BY ORDER OF THE CASTELLAN OF THE KEEP:\n- 50 gold pieces for verified proof of the Raider Camp's dispersal in the northern hills.\n- 100 gold pieces for a reliable chart of the humanoid cave mouths in the northeast ravine.\n- 25 gold pieces per rescued merchant or recovered Guild House cargo seal.\n\nBORDERLAND SCOUT'S MARGIN NOTES:\n'Do not camp in the eastern reeds after sundown—the mound moves with lizard-kin. Watch the canopy along the old timber cut where webs hang thick as sails. If you hear an old man singing to a cat beneath a giant oak, back away slowly and keep your hands in sight. The ravine lies two miles past the fork; approach from the southern draw with shields up.'",
        },
        {
          id: "b2-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — The Borderlands Region",
          text: [
            "        N              THE BORDERLANDS REGION             ^ = Hills",
            "        ^              (Scale: ~1/2 Mile / Grid)          T = Woods",
            "  +----------------------------------------------------------------+",
            "  |  ^^^   [Cave of the Unknown]   ^^^   [Raider Camp]     ^^^^^^  |",
            "  | ^^^^^          |              ^^^^^       |          +------+  |",
            "  |                | (Hidden Track)           |          |CAVES |  |",
            "  |   T T T T      +---------++---------------+          |  OF  |  |",
            "  |  T T T T T               ||  (Ambush Point)          |CHAOS |  |",
            "  |  T [Mad Hermit]          ||============#=============+------+  |",
            "  |  T (Hollow Oak)         //  (Northeast Trail)           ^^^    |",
            "  |   T T T T              //                                      |",
            "  |  +--------+           //     T T T T T                         |",
            "  |  |  THE   |==========//     T [Spider's] T    ~~~  MARSHES ~~~ |",
            "  |  |  KEEP  |  (Main Road)    T   Lair     T   ~~ ~ ~ ~ ~ ~ ~ ~~ |",
            "  |  +--------+                 T T T T T       ~ [Lizard Man] ~ ~ |",
            "  |      ||                                     ~    Mound     ~ ~ |",
            "  |      || (Road to Realm)     ~~~~~~~~~~~~~~  ~~ ~ ~ ~ ~ ~ ~ ~~~ |",
            "  |      ||                    ~ River & Fen ~~~~~~~~~~~~~~~~~~~~  |",
            "  +----------------------------------------------------------------+",
            "Legend: = Main Road/Trail | T Forest | ^ Rocky Hills | ~ Swamp/Water",
            "  Key Sites: Keep (W), Caves of Chaos (NE), Mound (SE), Hermit (W),",
            "  Spider's Lair (Center-E), Raider Camp (N), Cave of the Unknown (NW)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Caves of Chaos (Levels 1-3)
    // =========================================================================
    {
      title: "Caves of Chaos",
      order: 3,
      levelRange: "1-3",
      location: "Caves of Chaos",
      description:
        "Carved into a jagged horseshoe ravine two miles northeast of the Keep, eleven interconnected cavern complexes (Areas A–K) house rival tribes of kobolds, orcs, goblins, hobgoblins, bugbears, gnolls, an ogre, an owlbear, a labyrinth-dwelling minotaur, and the sinister Shrine of Evil Chaos. Smart parties exploit tribal rivalries, scout hidden passages, and strike surgically to survive.",
      sections: [
        {
          id: "b2-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Mouth of the Horseshoe Ravine",
          text: "Steep limestone walls close in on either side as the wooded trail drops into a rocky cul-de-sac strewn with bleached bones and broken arrows. Dark cave mouths yawn from both the lower talus slopes and higher narrow ledges, stained with soot and crude ochre warnings. Somewhere inside the stone, a guttural argument breaks out, answered from deeper up the gorge by the hollow clang of a distant iron bell.",
        },
        {
          id: "b2-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Living Dungeon & Faction Rivalries",
          text: "Recommended Level: 1–3. The Caves of Chaos are an ecosystem, not static rooms. If the party retreats to the Keep for several days, surviving tribes fortify entrances, set fresh traps, or expand into newly emptied caves.\n\nTribal Politics & Parley:\n- Kobolds (A) fear everyone, especially the Goblins (D) and Orcs (B–C); they may trade tunnel intel for mercy.\n- Rival Orcs (B vs. C) despise each other and skirmish over hunting rights; planting a rival's banner or trophy sparks an all-out brawl.\n- Goblins (D) & Ogre (E): The goblins pay the ogre in food and coin to guard their rear secret door; outbidding them (Persuasion DC 14 + 30 gp or meat) neutralizes or flips the ogre.\n- Hobgoblins (F) bully the goblins and hold prisoners for ransom or tribute to the Shrine.\n- Bugbears (H) & Gnolls (J) raid independently and respect only brute strength.\n- Shunned Zones (G & I): Every tribe avoids the Owlbear cavern (G) and Minotaur maze (I).\n- Shrine of Evil Chaos (K): The Chaos Priests subtly manipulate the stronger tribes with dark blessings and coin—and know the party's tactics if the Keep spy (Ch 1, Area 7b) escaped.\n\nMilestones: Advance to level 3 once the party clears multiple lower/mid caves or breaks into the upper tier (Areas G–K).",
        },
        {
          id: "b2-ch3-s3",
          kind: "dm-notes",
          title: "Lower Ravine — Kobolds (A) & Rival Orc Tribes (B & C)",
          text: "Best entry points for level 1–2 characters learning tactical dungeon crawling:\n- Area A (Kobold Lair — Southwest Lower Slope): Narrow 5-foot tunnels sized for small creatures. Just inside the entry sits a concealed pit trap (Perception or Investigation DC 13; Dexterity save DC 12 or 1d6 piercing + prone) covered by murder-hole archers. Beyond lie guardrooms, a common hall with noncombatants, a caged pack of giant rats, and the Kobold Chieftain's chamber (guarded by elite warriors, holding copper/silver coins and a stolen Keep signet ring). Retreating kobolds throw oil flasks or collapse loose shale.\n- Area B (Orc Lair #1 — West Lower Slope): Guarded by a pair of bored sentries behind a boulder barricade (Stealth DC 12 to surprise). Inside are noisy barracks, a mess cavern with a spit-roasted boar, a torture/holding alcove containing a bound merchant from the Keep (worth 50 gp reward upon safe return), and the Orc Chieftain's den with weapons, furs, and 180 gp in mixed coinage.\n- Area C (Orc Lair #2 — West Mid Slope): Occupied by a rival orc clan sporting bone-white war paint. Features a watch post, a kennel of 2 snarling wolves, a common war-room, and a scarred leader who guards a locked iron chest (Thieves' Tools DC 13, 140 gp and a *Potion of Greater Healing*). If captured or parleyed with, an orc from C gleefully reveals the blind spot outside Area B's gate.",
        },
        {
          id: "b2-ch3-s4",
          kind: "dm-notes",
          title: "Mid-Ravine — Goblins (D), Ogre's Cave (E) & Hobgoblins (F)",
          text: "Higher-stakes interconnected caves along the north-central bend of the ravine:\n- Area D (Goblin Warren): A twisting complex with an ambush ledge overlooking the entrance, crowded sleeping alcoves, a storeroom of stolen Keep rations, and the Goblin Chieftain's hall. Crucial Feature: A concealed pivot-stone secret door (Investigation DC 14) in the back passage links directly to Area E. If hard-pressed, a goblin runner sprints through to bang on the ogre's door and promise double rations.\n- Area E (The Ogre's Cave): A wide, foul-smelling cavern littered with gnawed bones and smashed crates. The resident ogre is a hired brute rather than a zealot; he fights fiercely with his greatclub if attacked, but responds to flattery, salted meat, or gold (Persuasion DC 14). His mattress conceals a sack with 220 gp, a silver goblet, and a *Javelin of Lightning* (or +1 handaxe).\n- Area F (Hobgoblin Stronghold): Far more disciplined than the goblins. Features a fortified guardhouse with a warning gong, orderly squad barracks, a locked prisoner pen holding a captured Keep corporal and two merchants, and the Hobgoblin Warlord's command chamber. Tactical note: Hobgoblins form shield walls in doorways (using Martial Advantage) while archers volley from the rear; silencing the gong before alarm spreads is critical.",
        },
        {
          id: "b2-ch3-s5",
          kind: "dm-notes",
          title: "Upper & Shunned Caves — Owlbear (G), Bugbears (H), Minotaur (I) & Gnolls (J)",
          text: "Dangerous level 2–3 lairs ringing the upper cliffs and eastern wall:\n- Area G (The Shunned Caverns — Owlbear Den): Damp, echoing passages avoided by local tribes. Outer fissures hold a swarm of giant rats and a translucent gray ooze clinging to a wet ledge (Perception DC 14; corrodes nonmagical metal weapons). The central grotto houses a territorial Owlbear amid feathers and splintered shields—deadly in melee, though loud noises or thrown meat can distract it. A narrow rear crawlspace (Investigation DC 15) bypasses the outer ravine and connects secretly toward Area K's lower crypts.\n- Area H (Bugbear Lair — Upper East Ledge): Accessed by a steep goat track. Bugbears fight from shadows using surprise attacks, retreating behind overturned tables. Their leader's stash holds 260 gp, a *Bag of Holding* (or *Boots of Elvenkind*), and stolen Keep armor.\n- Area I (Maze of the Minotaur): A disorienting web of intersecting 10-foot corridors haunted by stirges and fire beetles. Navigating without chalk or string requires Survival DC 15 to avoid looping into a dead end. The resident Minotaur hunts by scent and sound, charging down straight hallways (Gore + Reckless attacks). Defeating it yields a richly jeweled belt and a +1 battleaxe from a fallen adventurer.\n- Area J (Gnoll Caverns — Southeast Upper Slope): Fierce hyena-headed raiders led by a Gnoll Pack Lord. Features a slaughter pen, guard chambers, and an impressive hoard of raided caravan silver plus a coded tribute tally linking them to the Shrine in Area K.",
        },
        {
          id: "b2-ch3-s6",
          kind: "dm-notes",
          title: "Area K — The Shrine of Evil Chaos & Optional Finale",
          text: "The ravine's darkest heart sits behind a grim, skull-carved cliff entrance on the upper east face:\n- Outer Hall & Acolyte Barracks: Black-and-crimson mosaics depict chaotic beasts. Fanatical cultists and acolytes patrol in shifts; rushing loudly alerts the main nave.\n- Undead Crypts: Side vaults hold 6–8 skeletons and 4 zombies bound to obey anyone wearing a Chaos Priest's medallion (clever players in disguise can bluff past with Deception DC 14).\n- The Veiled Prisoner (Medusa): Locked inside a dimly lit side cell sits a hooded woman pleading for rescue. Stone statues of earlier victims stand just outside the alcove (Investigation DC 12 notices lifelike expressions). If freed carelessly, she unveils her Petrifying Gaze (Constitution save DC 14). Warn players through environmental clues so they can avert eyes, use polished shields, or leave her barred.\n- The Evil Temple & Chaos Bell: A vaulted nave with a blood-stained black altar, flickering braziers, and a massive bronze Chaos Bell. Ringing the bell summons undead and cult reinforcements within 2 rounds. Here the High Priest of Chaos—joined by the escaped Keep spy (if still alive)—commands the cult, using *Hold Person*, *Spiritual Weapon*, and *Inflict Wounds* while undead screen the altar. Destroying the altar breaks the cult's grip on the ravine.\n- Optional Escalation (Zargon): For a climactic level 3+ boss encounter matching the campaign's inner-sanctum threat, the High Priest's dying chant unseals a pit beneath the altar, unleashing Zargon—a towering one-eyed chaos tyrant—or revealing his slumbering cult relic as a hook for further adventures.",
        },
        {
          id: "b2-ch3-s7",
          kind: "handout",
          title: "Handout: Chaos Shrine Liturgical Cipher & Tribute Tally",
          text: "RECOVERED FROM THE SHRINE ACOLYTE OR KEEP SPY:\n'Tribute Ledger — Third Moon:\n- Iron-Tusk (Orcs B): 2 crates lamp oil, 1 captive merchant (overdue).\n- Red-Shield (Hobgoblins F): 3 prisoners delivered to the lower cells.\n- Hyena-Pack (Gnolls J): 40 silver bars from the south road.\n\nLITURGICAL DIRECTIVES:\n1. Never strike the Bronze Bell save when the Temple itself is breached.\n2. Keep the Stone-Gaze Prisoner veiled behind iron bars; feed her only through the floor slot.\n3. Recite the Threefold Inversion before the Black Altar: \"Order crumbles, stone remembers, the Eye opens beneath the hill.\"\n4. Our brother inside the Keep's apartments (7b) signals at the new moon.'",
        },
        {
          id: "b2-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Caves of Chaos Ravine (Areas A–K)",
          text: [
            "        N             CAVES OF CHAOS RAVINE             # = Cave Mouth",
            "        ^             (Horseshoe Limestone Cliffs)      : = Secret Link",
            "  +----------------------------------------------------------------+",
            "  |      +--------+    +--------+    +--------+                    |",
            "  |      | [D]    |::::| [E]    |    | [F]    |   (North Cliff)    |",
            "  |      |Goblins |    | Ogre   |    |Hobgobs |                    |",
            "  |      +---#----+    +---#----+    +---#----+   +-------------+  |",
            "  |  +------+  \\           |            /         | [G] Owlbear |  |",
            "  |  |[C]   #   \\    UPPER & MID       /       #--| & Ooze      |  |",
            "  |  |Orcs2 |    \\     RAVINE         /        |  +------:------+  |",
            "  |  +------+     \\   (Steep Ledges) /         |         : (Back)  |",
            "  |  +------+      |                |          |  +------:------+  |",
            "  |  |[B]   #------+   [Dead Tree   +-----#----+  | [K] SHRINE  |  |",
            "  |  |Orcs1 |      |    Lookout]    |   +------+  |  OF EVIL    |  |",
            "  |  +------+      |                |   |[H]   |  |  CHAOS      |  |",
            "  |  +------+      |   LOWER        |   |Bugbrs|  | (Bell/Altar |  |",
            "  |  |[A]   #------+   RAVINE       +--#+------+  |  & Medusa)  |  |",
            "  |  |Kobold|      |   FLOOR        |             +-------------+  |",
            "  |  +------+      |                |   +------+  +-------------+  |",
            "  |                |                +--#|[I]   |  | [J] Gnolls  |  |",
            "  |                |     || Trail      ||Mino- |  | (Upper SE)  |  |",
            "  |                |     || South      ||taur  |  +------#------+  |",
            "  +----------------+-----||------------+-------+-------------------+",
            "Legend: A Kobolds | B-C Rival Orcs | D Goblins : E Ogre | F Hobgobs",
            "  G Owlbear : K Shrine of Evil Chaos | H Bugbears | I Minotaur | J Gnoll",
          ].join("\n"),
        },
      ],
    },
  ];
}
