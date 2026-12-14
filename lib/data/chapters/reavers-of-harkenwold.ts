import type { TemplateChapter } from "../../types";

/**
 * Full 5-chapter DM guide structure for Reavers of Harkenwold (RoH).
 * Preserves exact canonical order (1-5), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function rohChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — Road to Adventure (Level 2)
    // =========================================================================
    {
      title: "Road to Adventure",
      order: 1,
      levelRange: "2",
      location: "Harkenwold Road",
      description:
        "Arriving in the pastoral river valley of Harkenwold, the heroes collide immediately with the Iron Circle's brutal occupation. After breaking a roadside shakedown along the Harkenwold Road, investigating the burned-out ruins of Marl, and reaching the fortified manor of Tor's Hold, the party uncovers the resistance network led by Dar Gremath in Albridge.",
      sections: [
        {
          id: "roh-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Smoke Over the Harkenwold Road",
          text: "Warm autumn wind sweeps across the White River valley, carrying the scent of woodsmoke instead of harvest grain. Freshly hammered iron posts line the crossroads ahead, hung with black-and-crimson banners stamped with a jagged iron ring. Down the rutted lane, iron-armored brigands surround an overturned farm cart while dark smoke curls from a ruined hamlet on the eastern rise.",
        },
        {
          id: "roh-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Occupation Hook & Pacing",
          text: "Starting Level: 2. Harkenwold—a prosperous farming barony in the southern Nentir Vale—was seized weeks ago by the Iron Circle, a ruthless mercenary host led by warlord Nazin Redthorn. Redthorn imprisoned the rightful ruler, Baron Jonn Stockmer, inside Iron Keep, razed the village of Marl to break local spirit, and imposed crushing grain and silver levies across the valley's five settlements (Tor's Hold, Marl, Dardun, Albridge, and Harken).\n\nCampaign Hooks:\n- Escort & Courier: The party escorts a merchant wagon or carries a sealed letter from Fallcrest to Elder Tor at Tor's Hold.\n- Local Ties: A PC has kin in Albridge or Dardun whose letters abruptly ceased.\n- Mercenary Rumors: Tales of red-cloaked reavers seizing river tolls draw the heroes south.\n\nPacing & Tone: Play Chapter 1 as a brisk, tense introduction to guerrilla warfare. Locals are terrified of reprisals, so deeds speak louder than speeches. Keep the heroes at level 2 through this opening leg; completing the road rescue, Marl investigation, and Tor's Hold briefing sets up the transition to Albridge in Chapter 2.",
        },
        {
          id: "roh-ch1-s3",
          kind: "dm-notes",
          title: "Areas R1–R2 — Harkenwold Road Ambush & Iron Circle Patrol",
          text: "Where the Harkenwold Road crosses a low stone culvert (R1), an Iron Circle patrol has cornered farmer Erik and his teen daughter beside their grain cart (R2).\n- Forces: 1 Iron Circle Corporal (use Bandit Captain or Hobgoblin stats), 1 Iron Circle Dark Adept (Cult Fanatic or Acolyte with necrotic/fear cantrips), and 3–4 Iron Circle Brigands (Guards/Bandits).\n- Hidden Flankers: Two brigands crouch behind the thick northern hedgerow (Perception DC 13 spots gleaming spear tips before initiative). The culvert stream is 10 feet wide and waist-deep (difficult terrain); the overturned cart grants half cover.\n- Tactics: The corporal orders the brigands to form a shield line across the road while the dark adept stays behind the culvert wall, using frightening curses to keep melee heroes back. If reduced to a single survivor, the last soldier drops his weapon and begs for quarter.\n- Interrogation & Loot: Persuasion or Intimidation (DC 12) extracts that Redthorn rules from Iron Keep near Harken, a tax detachment holds Dardun, and patrols shoot anyone carrying steel without a pass. Loot: 35 gp in seized coppers, Iron Circle dispatch orders signed by Captain Redthorn, and Erik's heartfelt thanks—he urges the heroes to speak with Elder Tor at Tor's Hold.",
        },
        {
          id: "roh-ch1-s4",
          kind: "dm-notes",
          title: "Area R3 — The Ashes of Marl & Rebel Dead-Drop",
          text: "Half a mile off the main road lie the blackened foundations of Marl, burned by the Iron Circle to make an example of defiant villagers.\n- Encounter: A scavenging pair of Iron Circle outriders with two trained mastiffs (or carrion crawlers/stirges if you prefer a monster break) pick through the collapsed granary.\n- Investigation & Hazards: Charred rafters threaten to collapse if disturbed carelessly (Dex save DC 12 or 1d6 bludgeoning). Searching the granary cellar stone by stone (Investigation DC 13) uncovers a loose flagstone hiding a waterproofed rebel dead-drop left before the burning.\n- Clues & Treasure: The cache holds 2 potions of healing, 10 silvered arrows, a charcoal map marking safe river fords toward Albridge, and a carved pine-branch token—the recognition sign used by Dar Gremath's underground.",
        },
        {
          id: "roh-ch1-s5",
          kind: "dm-notes",
          title: "Area R4 — Tor's Hold & Contacting Dar Gremath's Network",
          text: "Perched on a low western ridge, Tor's Hold is a timber-palisaded manor housing two dozen stubborn farming families under Elder Tor and a handful of bruised militia.\n- Arrival: Gate guards with hunting bows challenge strangers from the watchtower. Showing Erik's voucher, the Iron Circle dispatch, or passing Persuasion (DC 13) convinces Elder Tor to unbar the gate.\n- Briefing & Wounded Scout: Inside the hall, wounded rebel scout Bram rests by the hearth. He explains that Tor's Hold cannot march openly while bullywugs raid from the western fens and Iron Circle patrols sweep the roads. However, retired adventurer Dar Gremath is organizing a true resistance cell in Albridge to the east.\n- Rewards & Next Step: Elder Tor offers shelter, a long rest, fresh rations, and a sealed note introducing the party to Dar Gremath. Bram warns that an Iron Circle tax squad is currently extorting Dardun on the way toward Albridge.",
        },
        {
          id: "roh-ch1-s6",
          kind: "handout",
          title: "Handout: Iron Circle Occupation Edict",
          text: "BY ORDER OF NAZIN REDTHORN, COMMANDER OF THE IRON CIRCLE IN HARKENWOLD:\n\n1. CURFEW: All subjects of Harkenwold shall remain indoors from dusk until first light. Violators will be treated as rebels.\n2. DISARMAMENT: All steel blades, bows, spears, and riding horses must be surrendered to Iron Circle patrols immediately.\n3. TITHE: Every farmstead and village owes double grain and silver tribute, delivered monthly to Iron Keep.\n4. TREASON: Harboring Baron Stockmer's former guards, Woodsinger spies, or armed vagrants carries summary execution and the burning of the offending hamlet—remember Marl.\n\n— Sealed with the Jagged Ring, Iron Keep",
        },
        {
          id: "roh-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Harkenwold Road Ambush & Tor's Hold",
          text: [
            "        N         HARKENWOLD ROAD & TOR'S HOLD          # = Gate/Door",
            "        ^                                               ~ = Stream",
            "  +--------------+                                      T = Hedgerow",
            "  | R4 Tor's Hold|      T T T T (Flankers)              = = Bridge",
            "  |  [Manor Hall]|     +-------------------+   +-------------+",
            "  |  [Courtyard] #=====+ R2 Overturned Cart+===+ R1 Culvert  |",
            "  +--------------+     +-------------------+   |   Bridge    |",
            "     (West Ridge)            |                 +------~------+",
            "                             | [Harkenwold Rd]        ~",
            "                             |                        ~  +---------+",
            "                         [To Albridge]                ~  | R3 Marl |",
            "                         (East Valley)                ~  | (Ruins) |",
            "                                                      ~  | [Cellar]|",
            "                                                      ~  +---------+",
            "Legend: R1=Culvert Bridge | R2=Cart Ambush | R3=Burned Marl Dead-Drop",
            " R4=Tor's Hold (Elder Tor & Scout Bram) | ~ = White River Tributary",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Opening Salvos (Levels 2-3)
    // =========================================================================
    {
      title: "Opening Salvos",
      order: 2,
      levelRange: "2-3",
      location: "Harkenwold",
      description:
        "Reaching the river town of Albridge, the heroes link up with Dar Gremath's underground resistance and launch their first guerrilla strikes. By breaking the Iron Circle's extortion garrison in Dardun, ambushing an armored supply convoy, and neutralizing a local informant, the party sparks open defiance across Harkenwold.",
      sections: [
        {
          id: "roh-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Lanterns Over Albridge",
          text: "Dusk settles over the broad stone span of Albridge as mist curls off the White River. Inside the shuttered common room of the riverside tavern, farmers and blacksmiths nurse quiet mugs while a broad-shouldered veteran with a scarred chin studies a hand-drawn valley map by tallow candlelight. When the door latch clicks, every hand in the room drifts toward a hidden club or belt knife.",
        },
        {
          id: "roh-ch2-s2",
          kind: "dm-notes",
          title: "Areas A1–A2 — Albridge Tavern & Meeting Dar Gremath",
          text: "Albridge is Harkenwold's second-largest town and the beating heart of the resistance.\n- Area A1 (Tavern Common Room): Run by a sharp-eyed innkeeper who screens newcomers carefully. Presenting Elder Tor's note or the pine-branch token from Marl—or passing Persuasion (DC 12)—earns an invitation down to the back cellar (A2).\n- Area A2 (Rebel Cellar & Dar Gremath): Dar Gremath, a retired adventurer turned militia commander, leads the underground. Also present or reachable via courier is Reithann's apprentice from the Druid's Grove, who brings herbal poultices and forest reports. Insight (DC 13) reveals Dar is worried the town lacks trained fighters to survive a full Iron Circle retaliation.\n- Opening Missions: Dar asks the party to strike two high-value targets immediately: (1) liberate the nearby farming village of Dardun from its brutal tax garrison, and (2) hit an Iron Circle weapons convoy rolling north toward Harken to seize steel and intelligence.",
        },
        {
          id: "roh-ch2-s3",
          kind: "dm-notes",
          title: "Areas D1–D3 — Freeing Dardun & Breaking the Tax Garrison",
          text: "Dardun sits south of Albridge along the river road. An Iron Circle tax detachment has barricaded the village square and taken over the town hall.\n- Area D1 (Garrison Hall): Occupied by Sergeant Halvrek (Veteran or Hobgoblin Captain) and 3 Iron Circle soldiers counting confiscated grain and silver. Barricaded doors require Athletics (DC 14) to force or Thieves' Tools (DC 13) to unlatch quietly.\n- Area D2 (Smithy & Hayloft): Two Iron Circle crossbowmen watch the square from the elevated hayloft (+2 cover), while a handler keeps two fierce warhounds tethered beside the forge. Approaching through the orchard (Stealth DC 13) lets the party neutralize the loft sentries before the alarm horn sounds.\n- Area D3 (Lockup Shed): Three defiant villagers—including the village smith—are bound inside. Unlocking the padlock (Thieves' Tools DC 13 or key on Halvrek) rallies four armed farmhands to help finish the fight.\n- Rewards: Rescuing Dardun wins village-wide loyalty, recovers a tax strongbox (120 gp, silver signet, and patrol schedules), and arms local militia from the reclaimed smithy.",
        },
        {
          id: "roh-ch2-s4",
          kind: "dm-notes",
          title: "Areas S1–S2 — Ambushing the Iron Circle Supply Convoy",
          text: "Acting on Dardun's patrol schedule, the party intercepts a reinforced Iron Circle supply wain hauling spears, chain shirts, and sealed dispatches along the wooded track north of Albridge.\n- Area S1 (Sunken Road & Embankment): Steep 10-foot wooded banks flank a narrow bend. Setting an ambush takes a group Stealth check (DC 13). Heroes can pre-cut a leaning pine tree (Athletics DC 14) to drop across the lane, halting the wagon and forcing the escort to fight in cramped quarters.\n- Area S2 (The Armored Wain): Escorted by 1 Iron Circle Enforcer (Thug/Berserker), 1 Dark Adept, and 4 soldiers. The driver tries to whip the draft horses through the gap unless blocked or knocked out.\n- Critical Intelligence: Inside the driver's ironbound satchel lies a sealed dispatch from Nazin Redthorn ordering a full punitive column to march on Albridge within days to crush Dar Gremath's rebels once and for all. Loot: 12 spears, 6 shields, 3 chain shirts (for Albridge militia), 85 gp, and a potion of healing.",
        },
        {
          id: "roh-ch2-s5",
          kind: "dm-notes",
          title: "Area A3 — Exposing the Informant & Escalation",
          text: "Returning to Albridge with the captured weapons, the heroes notice a subtle leak: Iron Circle scouts already know Dar Gremath's name and the tavern's back alley.\n- Investigation: Checking the river wharf and stable lane (Investigation DC 14 or Insight DC 13 on nervous townsfolk) exposes a frightened local carter coerced into leaving chalk marks on the bridge parapet because the Iron Circle holds his brother in Harken.\n- Resolution: Players can feed false troop counts through the carter (Deception DC 13, buying an extra day to gather allies in Chapter 3), lock him up safely, or promise to free his brother when they storm Iron Keep.\n- Milestone: Advance the party to level 3 once Dardun is freed and the convoy's warning about the coming assault on Albridge is delivered to Dar Gremath.",
        },
        {
          id: "roh-ch2-s6",
          kind: "handout",
          title: "Handout: Dar Gremath's Rebel Roster & Map Notes",
          text: "DAR GREMATH'S FIELD LEDGER — ALLIES & THREATS IN HARKENWOLD:\n\n[ ] TOR'S HOLD MILITIA: Ready to march once the western swamp raiders are silenced.\n[ ] TOADWALLOW CAVERNS (West Fen): Bullywug Mud-Lords trading stolen cattle to the Iron Circle. Clear them out to secure our flank.\n[ ] DRUID'S GROVE (NW of Albridge): Old Druid Reithann knows every trail and ward in the valley. Ask for her healing and forest lore.\n[ ] WOODSINGER ELVES (Harken Forest): Proud bowmen led by Eris. They distrust human quarrels, but something dark in Dal Nystiere troubles them.\n[ ] BARON'S LOYALISTS: Scattered knights from Iron Keep hiding in the north hills. Bring them proof the rebellion is real.",
        },
        {
          id: "roh-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Dardun Village Square & Garrison Hall",
          text: [
            "        N            DARDUN OCCUPIED SQUARE             # = Door",
            "        ^                                               X = Barricade",
            "    [Orchard Approach]          [North Rd to Albridge]  O = Well",
            "      T   T   T                        ||",
            "   +-------------+                     XX              +-------------+",
            "   | D2 Smithy   |                     ||              | D1 Garrison |",
            "   | & Hayloft   #=======+             ||        +=====#   Hall      |",
            "   | (Loft +2CV) |       |             ||        |     | (Sgt Halvrek|",
            "   +-------------+       |    +--------+--------+      |  & Strongbx)|",
            "                         |    |   Village       |      +-------------+",
            "   +-------------+       +====+   Square   (O)  |",
            "   | D3 Lockup   #============+                 |",
            "   | (Captives)  |            +--------+--------+",
            "   +-------------+                     ||",
            "                                       XX [South Rd]",
            "Legend: D1=Garrison Hall | D2=Smithy/Hayloft & Hounds | D3=Captives",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Gathering Allies (Level 3)
    // =========================================================================
    {
      title: "Gathering Allies",
      order: 3,
      levelRange: "3",
      location: "Harkenwold",
      description:
        "Racing against Nazin Redthorn's mobilization, the heroes roam Harkenwold as a true regional sandbox to assemble a coalition capable of surviving the Battle of Albridge. They delve into Toadwallow Caverns to crush the bullywug Mud-Lords, aid Druid Reithann and Baron Stockmer's loyalists, and cleanse the haunted eladrin ruins of Dal Nystiere to win the Woodsinger Elves' pact.",
      sections: [
        {
          id: "roh-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Mist in the Harken Forest",
          text: "Beyond the plowed riverlands, Harken Forest rises in a cathedral of moss-draped oaks and whispering ferns. To the west, stagnant bog mist seeps from the sunken limestone mouths of Toadwallow, carrying the booming croak of frog-folk drums. Deeper beneath the canopy, silver-fletched arrows glint silently among the branches as unseen elven watchers weigh whether outsiders bring salvation or ruin.",
        },
        {
          id: "roh-ch3-s2",
          kind: "dm-notes",
          title: "Resistance Strength Tracker & Sandbox Structure",
          text: "Chapter 3 is a non-linear coalition sandbox. Let the players choose the order in which they pursue leads, while ticking a gentle 3–4 day countdown toward the Iron Circle's march on Albridge.\n\nResistance Strength Tracker (0 to 4 Points):\n1. Toadwallow Caverns Cleared (+1 Strength): Defeating Chief Gloorpk frees Tor's Hold militia to march east and secures the western flank.\n2. Druid Reithann Aided (+1 Strength): Driving Iron Circle scouts from the Druid's Grove earns healing draughts and battlefield briar-wards.\n3. Woodsinger Elves Allied (+1 Strength): Cleansing Dal Nystiere wins Eris's elven archers for the Battle of Albridge.\n4. Baron's Loyalists Rallied (+1 Strength): Recruiting Stockmer's surviving men-at-arms provides armored shield-bearers for the bridge.\n\nPayoff: Each point of Resistance Strength unlocks a concrete tactical asset players can deploy during Chapter 4's Battle of Albridge, and having 3+ Strength forces Redthorn's army onto the back foot.",
        },
        {
          id: "roh-ch3-s3",
          kind: "dm-notes",
          title: "Areas T1–T4 — Toadwallow Caverns & Bullywug Mud-Lords",
          text: "A flooded limestone cavern complex in the western fen, home to a bullywug tribe trading plunder with the Iron Circle.\n- Area T1 (Sunken Entry & Croaker Ledge): Mossy rock ledges overlook a 4-foot-deep water channel (Acrobatics DC 12 to cross wet stone at full speed). Two bullywug sentries blow reed horns if spotted.\n- Area T2 (The Ooze Pool): A stagnant side chamber where a Gray Ooze lurks beneath floating algae (Perception DC 14 to spot). Contains a drowned Iron Circle courier's waterproof pouch (45 gp and a trade tally).\n- Area T3 (Mud-Lord Shrine & Stepping Stones): Narrow stone islands cross murky pools patrolled by 3 Bullywugs and 2 Giant Frogs that attempt to grapple and drag heroes into the water.\n- Area T4 (Throne of Chief Gloorpk): Boss cavern with slick mud chutes (difficult terrain; Dex save DC 12 or fall prone when dashing). Chief Gloorpk (Bullywug Royal/Hobgoblin stats with leap & croak) fights alongside Champion Uggloor (Ogre-sized brute or Bugbear Chief) and 2 croakers. Defeating Gloorpk breaks the tribe's Iron Circle pact; loot includes a *+1 shield*, 110 gp, and stolen Tor's Hold livestock.",
        },
        {
          id: "roh-ch3-s4",
          kind: "dm-notes",
          title: "Areas G1–G2 — Druid Reithann's Grove & Baron's Loyalists",
          text: "Two vital human allies await northwest of Albridge.\n- Area G1 (Druid's Grove): Old human druid Reithann dwells in a moss-roofed lodge ringed by standing stones. When the party arrives, an Iron Circle hunting pack—a dark adept, 3 scouts, and 2 corrupted dire wolves—is probing the grove's perimeter to burn her herbs. Helping Reithann repel the intruders earns her warm gratitude: she brews 3 potions of healing, shares a *Scroll of Entangle*, and pledges her apprentices to defend Albridge's flanks.\n- Area G2 (Loyalist Watchtower Ruins): Half a day north of the grove, Sergeant-at-Arms Kael and six armored veterans loyal to Baron Stockmer lie low in a collapsed watchtower. Exhausted and hunted, they suspect a trap at first. Showing Dar Gremath's ledger or Baron Stockmer's banneret—and passing Persuasion (DC 13)—rallies them to march to Albridge immediately. They also share rough structural notes about Iron Keep's outer gatehouse and dungeon entrance.",
        },
        {
          id: "roh-ch3-s5",
          kind: "dm-notes",
          title: "Areas N1–N3 — Woodsinger Camp & Ruins of Dal Nystiere",
          text: "Deep in Harken Forest, Woodsinger leader Eris (Eriyelle) intercepts the party with a dozen concealed archers. Eris refuses to risk elven lives for a human war unless the heroes prove their worth by cleansing Dal Nystiere, an ancient eladrin ruin festering with undead.\n- Area N1 (Witchlight Courtyard): Dancing pale orbs (Will-o'-Wisp or illusory lures; Investigation DC 14) draw intruders toward unstable crumbling arches (Dex save DC 13 or 2d6 bludgeoning).\n- Area N2 (Overgrown Hall): Vine-choked flagstones guarded by 4 Skeletons and 2 Shadow Hounds (or Ghouls) emerging from shattered alcoves.\n- Area N3 (The Shattered Spire): The skeletal eladrin wizard Yisarn (Wight or Skeleton Mage with *Ray of Frost*, *Misty Step*, and a necrotic brazier) commands two skeletal bodyguards. Toppling the corrupted brazier (Athletics DC 14 or Arcana DC 13) strips Yisarn of his necrotic shield.\n- Reward: Returning Yisarn's cleansed silver circlet to Eris secures the Woodsinger Pact (+1 Resistance Strength), a *+1 longbow* (or elven cloak), and Woodsinger scouts who immediately warn that Redthorn's army has crossed the eastern ridge toward Albridge.",
        },
        {
          id: "roh-ch3-s6",
          kind: "handout",
          title: "Handout: Woodsinger Pact Token & Coalition Ledger",
          text: "WOODSINGER PACT TOKEN:\nA white-fletched arrow bound in silver wire, etched in Elvish: 'Where Harken's roots hold firm, the bowstring sings as one.'\n\nCOALITION STRENGTH LEDGER (Check Off Recruited Forces):\n[ ] TOADWALLOW CLEARED — Tor's Hold militia marches east.\n[ ] DRUID REITHANN'S GROVE — Healing salves & living briar-wards.\n[ ] WOODSINGER ELVES — Flank archers under Eris.\n[ ] BARON'S LOYALISTS — Shield-wall veterans for Albridge Bridge.\n\nTOTAL RESISTANCE STRENGTH: ___ / 4  (3+ breaks the Iron Circle's momentum!)",
        },
        {
          id: "roh-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Toadwallow Caverns (Areas T1–T4)",
          text: [
            "        N           TOADWALLOW CAVERNS (WEST FEN)       ~ = Deep Pool",
            "        ^                                               = = Ledge",
            "   +------------+         +------------------+",
            "   | T2 Ooze    |         | T4 Chief Gloorpk |",
            "   |   Pool ~~~ +---------+   & Uggloor      |",
            "   | (Gray Ooze)|  ~ ~ ~  | [Mud Chutes /    |",
            "   +-----+------+         |  Stolen Chests]  |",
            "         |                +--------+---------+",
            "         |                         |",
            "   +-----+-------------------------+---------+",
            "   | T3 Mud-Lord Shrine & Stepping Stones    |",
            "   |    ~~~  [Stone]  ~~~  [Altar]  ~~~      |",
            "   +-------------------+---------------------+",
            "                       |",
            "                +------+------+",
            "                | T1 Sunken   |=== [Fen Entrance]",
            "                | Entry Ledge |",
            "                +-------------+",
            "Legend: T1=Entry Sentries | T2=Gray Ooze | T3=Frogs | T4=Gloorpk Boss",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Battle of Albridge (Levels 3-4)
    // =========================================================================
    {
      title: "Battle of Albridge",
      order: 4,
      levelRange: "3-4",
      location: "Albridge",
      description:
        "Nazin Redthorn sends a full Iron Circle punitive column to burn Albridge and extinguish the rebellion. Across four escalating battlefield set pieces—holding the timber barricades, defending the White River bridge, smashing infernal shock troops in the town square, and breaking the Iron Circle's field commander—the party and their coalition fight to shatter the occupation's grip.",
      sections: [
        {
          id: "roh-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Horns on the Eastern Ridge",
          text: "Dawn breaks blood-red over the White River as iron-helmed ranks crest the eastern rise, their war-horns rolling like thunder across the valley floor. Along Albridge's hasty timber barricades, Dar Gremath's militia grips freshly forged spears while green-cloaked Woodsinger archers slip into the treetops and Druid Reithann whispers to the roots beneath the cobbles. The Iron Circle has come to end the rebellion—today, Harkenwold answers back.",
        },
        {
          id: "roh-ch4-s2",
          kind: "dm-notes",
          title: "Battlefield Prep, Ally Deployment & Mass-Battle Rules",
          text: "Give the players 10 minutes of war-council prep with Dar Gremath to assign their recruited factions from Chapter 3 across Albridge's four sectors (B1 Barricades, B2 River Bridge, B3 Town Square, B4 Crossroads).\n\nCoalition Tactical Boons (Each usable once per battle stage where assigned, or once across the battle as a free party command):\n- Woodsinger Elves: Arrow Volley—20-ft radius takes 2d6 piercing (Dex save DC 13 for half) and loses reaction.\n- Druid Reithann: Living Briars—creates a 20-ft square of thorny difficult terrain (Str save DC 13 or Restrained).\n- Baron's Loyalists: Shield Wall—absorbs incoming reinforcements or grants all allies in a 15-ft line +2 AC for 2 rounds.\n- Tor's Hold Militia: Bucket & Pike Brigade—extinguishes square fires and repairs breached barricades.\n\nBattle Momentum: Track victories across the 4 stages (B1–B4). Winning 3+ stages turns the final clash into a decisive rout, forcing the Iron Circle back to Iron Keep with depleted morale. Allow a Short Rest between Stages 2 and 3 if the party held the bridge cleanly.",
        },
        {
          id: "roh-ch4-s3",
          kind: "dm-notes",
          title: "Areas B1–B2 — Stages 1 & 2: Timber Barricades & White River Bridge",
          text: "Stage 1 — Area B1 (East Road Timber Barricades): The Iron Circle vanguard (4 Iron Circle Soldiers, 2 Crossbowmen, and 2 Fire-Pot Throwers) rushes the eastern palisade under smoke cover. Fire-pots ignite timber spikes (1d6 fire to adjacent creatures; Athletics DC 13 to smother or kick clear). Holding the wall for 4 rounds or routing the vanguard wins Stage 1.\n\nStage 2 — Area B2 (The White River Bridge): While smoke obscures the east road, a flanking force—1 Iron Circle Dark Adept, 2 Armored Reavers (Thugs/Veterans), and 3 Brigands—charges the 15-foot-wide stone span to split Albridge in half. Tactical Terrain: Low stone parapets provide half cover; shoving foes over the 15-foot drop plunges them into the swift White River (Athletics DC 14 to reach shore, removing them for 2 rounds). If the Baron's Loyalists guard the bridge, they lock down the flankers while the heroes eliminate the dark adept.",
        },
        {
          id: "roh-ch4-s4",
          kind: "dm-notes",
          title: "Area B3 — Stage 3: Crisis in the Town Square & Diabolic Shock Troops",
          text: "Just as the bridge stabilizes, an explosion rocks the southern lane: Iron Circle sappers and infernal shock troops burst through a collapsed barn wall into Albridge Town Square, aiming to torch the tavern and kill Dar Gremath.\n- Forces: 2 Tar Devils or Imp/Bearded Devil shock troopers (scale to party HP—e.g., 1 Bearded Devil + 2 Imps or 2 Spined Devils) backed by 2 Iron Circle Sappers carrying pitch kegs.\n- Secondary Objective: Two wounded militia and the tavern keeper are pinned behind burning wagon wreckage. Freeing them takes an action and Athletics or Medicine (DC 12). Each round the sappers aren't stopped, flames spread 10 feet toward the tavern.\n- Tactics: The infernal troops target Dar Gremath and spellcasters; saving Dar preserves rebel command and grants every hero temporary inspiration for the final stage.",
        },
        {
          id: "roh-ch4-s5",
          kind: "dm-notes",
          title: "Area B4 — Stage 4: Breaking the Iron Circle Field Commander",
          text: "Seeing his flanks falter, the Iron Circle's field commander—Commander Krell (or Nazin Redthorn's senior field captain; use Knight/Gladiator-lite stats)—leads his personal banner guard directly into the Central Crossroads to break the rebel line.\n- Forces: Field Commander, 1 Horn-Bearer (uses bonus action to grant allies +1d4 on attacks until silenced), 1 Dark Adept, and 2 Shield-Bearers.\n- Tactics: The commander duels the toughest melee hero while his shield-bearers protect the horn-bearer. Dropping the horn-bearer or bringing the commander to 0 HP shatters enemy discipline: surviving Iron Circle troops throw down their shields and flee north toward Harken and Iron Keep.\n- Loot & Clues: Commander's steel signet, an official Iron Keep gate-pass, 160 gp, and a bloodstained courtyard sketch of Iron Keep. Milestone: Advance the party to level 4 as Albridge erupts in cheers and Dar Gremath declares the march on Iron Keep!",
        },
        {
          id: "roh-ch4-s6",
          kind: "handout",
          title: "Handout: Albridge Defense Order & Signal Flags",
          text: "DAR GREMATH'S BATTLE ORDERS — DEFENSE OF ALBRIDGE:\n\nSECTOR B1 (EAST BARRICADE): Hold the palisade; smother pitch fires fast.\nSECTOR B2 (WHITE RIVER BRIDGE): Do not let the Iron Circle split the town.\nSECTOR B3 (TOWN SQUARE): Protect the tavern, wounded, and reserve supplies.\nSECTOR B4 (CROSSROADS): Rally here to smash the enemy banner guard.\n\nSIGNAL FLAGS & HORNS:\n- GREEN FLAG / TWO SHORT BLASTS: Woodsinger arrow volley on marked sector.\n- BROWN FLAG / LONG HORN: Druid Reithann raises briar-wards.\n- RED FLAG / RAPID BELLS: Fire or breakthrough in Town Square—converge!",
        },
        {
          id: "roh-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Battle of Albridge (Sectors B1–B4)",
          text: [
            "        N             BATTLE OF ALBRIDGE                ~ = White River",
            "        ^          [North Woods: Woodsingers]           X = Barricade",
            "         ~             T    T    T    T                 = = Stone Bridge",
            "         ~     +--------------+                         # = Door",
            "         ~     | Tavern / HQ  |       +-----------+",
            "         ~     | (B3 Square)  #=======+ B4 Central|     [East Ridge]",
            "   +-----+=====+              |       | Crossroads+==XX (B1 Barricade)",
            "   |West = B2  =  [Barn Wall] |       +-----+-----+  XX [Iron Circle]",
            "   |Bank =Brdg =  (Sapper     |             |           [Advance ->]",
            "   +-----+=====+   Breach!)   +-------------+",
            "         ~     +--------------+",
            "         ~  [South Farms & River Bank]",
            "Legend: B1=East Barricades | B2=White River Bridge | B3=Town Square",
            " B4=Central Crossroads (Field Commander) | T=Woodsinger Ambush Line",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Iron Keep (Level 4)
    // =========================================================================
    {
      title: "Iron Keep",
      order: 5,
      levelRange: "4",
      location: "Iron Keep",
      description:
        "With the Iron Circle's field army broken at Albridge, Dar Gremath's coalition pins down the garrison in Harken while the heroes infiltrate Iron Keep. Slipping past the outer defenses to rescue imprisoned Baron Jonn Stockmer from the dungeons, the party storms the great hall for a decisive showdown against Nazin Redthorn and his diabolic Iron Circle lieutenant.",
      sections: [
        {
          id: "roh-ch5-s1",
          kind: "read-aloud",
          title: "Scene: Beneath the Iron Banners",
          text: "Iron Keep squats atop a jagged limestone bluff overlooking the roofs of Harken, its curtain walls bristling with halberds and torn black-and-crimson standards. Down in the town streets, rebel horns blare and torches flare—Dar Gremath's diversion is underway. Above the shouting, the castle's iron portcullis grinds shut, leaving a narrow window to slip inside, free Baron Stockmer, and cut the head off the Iron Circle.",
        },
        {
          id: "roh-ch5-s2",
          kind: "dm-notes",
          title: "Infiltration Routes, Alert Level & Areas K1–K2 (Outer Ward & Gatehouse)",
          text: "Three infiltration routes let players approach Iron Keep on their own terms:\n- Route A (Gatehouse Ruse): Present the captured gate-pass and passphrase from Chapter 4 (Deception DC 14) to enter K1 disguised as returning couriers.\n- Route B (Western Postern Cliff): Scale the rocky bluff during the 10-minute shift change (Athletics DC 14, Stealth DC 13) to enter near K4 Kitchen.\n- Route C (Drainage Culvert): Locate the iron-grated culvert beneath the south wall (Investigation DC 13, Athletics DC 13 to pry) leading straight toward K5 Dungeons.\n\nKeep Alert Level (0–3): Silent takedowns keep Alert at 0. Loud fireballs or escaped sentries raise Alert (+1 each), drawing reinforcements from K2/K3.\n- Area K1 (Outer Courtyard & Stables): Patrolled by 3 Iron Circle Guards and 2 Warhounds; arrow slits from K2 overlook the yard.\n- Area K2 (Gatehouse Winch Room): Held by 2 Crossbowmen and a Corporal. Pulling the iron lever raises the portcullis, allowing Dar Gremath's rebels to storm the courtyard and pin down all remaining outer guards.",
        },
        {
          id: "roh-ch5-s3",
          kind: "dm-notes",
          title: "Areas K3–K4 — Barracks, Armory & Kitchen Passage",
          text: "The keep's inner service ring offers vital intelligence, supplies, and a flanking bypass.\n- Area K3 (Barracks & Armory): Four off-duty soldiers dice beside weapon racks (surprised if Alert is 0–1). Contains spare shields, 20 arrows, a locked captain's chest (Thieves' Tools DC 14: 150 gp, 2 potions of healing, and a schematic of the dungeon cells), and a staircase up toward the battlements.\n- Area K4 (Kitchen & Service Stairs): Three frightened Harkenwold locals forced to cook for the occupiers scrub cauldrons under the eye of a single lazy brigand. Neutralizing the guard quietly and passing Persuasion (DC 12) wins the head cook's help: she unlocks the narrow servant's stair descending to K5 Dungeons and reveals a concealed serving passage opening onto the K6 balcony above the Great Hall.",
        },
        {
          id: "roh-ch5-s4",
          kind: "dm-notes",
          title: "Area K5 — The Dungeons & Rescuing Baron Jonn Stockmer",
          text: "A damp, torchlit cellar beneath the keep's central tower holds Harkenwold's captive ruler.\n- Hazard: A tripwire-linked iron bell spans the entry stair (Perception DC 14 to spot; Thieves' Tools DC 13 to cut without raising Alert).\n- Garrison: The Iron Circle Jailer (Thug/Cult Fanatic with keys) and 2 Armored Wardens guard four barred cells.\n- Rescuing Baron Stockmer: Battered yet unbroken, Baron Jonn Stockmer sits chained in the deepest cell. Freeing him fulfills a major liberation objective! The Baron immediately reveals a hidden masonry niche behind his cell bench (no check needed once he points it out) containing his family's *+1 longsword* (or warhammer) and 2 potions of greater healing. He offers to rally liberated guards at the gatehouse—or fight beside the heroes if they lend him armor.",
        },
        {
          id: "roh-ch5-s5",
          kind: "dm-notes",
          title: "Areas K6–K7 — War Room & Final Showdown with Nazin Redthorn",
          text: "Area K6 (Upper Gallery & War Room): Overlooks the Great Hall through arched wooden shutters. Redthorn's desk holds sealed dispatches proving the Iron Circle answers to larger diabolic warlords beyond the Nentir Vale (a ready hook for a continuing level 5+ campaign), plus a ruby-pommeled dagger (100 gp).\n\nArea K7 (The Great Hall — Final Boss Encounter): Tall pillars flank a 10-foot elevated stone dais where Nazin Redthorn waits beside his diabolic Iron Circle lieutenant.\n- Forces: Nazin Redthorn (use Hobgoblin Warlord/Knight-Captain stats: AC 18, ~75–85 HP, multiattack + Tactical Command granting an ally a reaction strike), his Diabolic Lieutenant (Tiefling or Infernal Warlock/Dark Adept with *Hellish Rebuke*, *Darkness* or *Scorching Ray*, and a fiery aura), 1 Bearded/Tar Devil bodyguard, and 2 Iron Circle Elite Guards.\n- Tactics: Redthorn holds the dais steps to funnel melee fighters while his diabolic lieutenant blasts clustered heroes and uses pillars for cover. If the party unlocked K6's upper gallery, ranged heroes gain high ground and surprise.\n- Aftermath & Victory: With Redthorn slain (or captured in chains) and Baron Stockmer freed, the remaining Iron Circle troops surrender or flee Harkenwold. Baron Stockmer honors the heroes as Protectors of the Vale, Dar Gremath takes command of the rebuilt barony guard, and the party advances to level 5.",
        },
        {
          id: "roh-ch5-s6",
          kind: "handout",
          title: "Handout: Iron Keep Guard Shift Schedule",
          text: "IRON KEEP WATCH ROTATION (Captured Officer's Slip):\n\n- GATEHOUSE (K2): 2 Crossbowmen, 1 Corporal. Winch lever locked on upper landing.\n- COURTYARD (K1): 3 Patrol Guards + 2 Hounds. Sweeps clockwise every 15 minutes.\n- WESTERN POSTERN (Near K4): Unwatched for 10 minutes at the turn of each bell while sentries change shifts.\n- DUNGEONS (K5): Bell-wire across lower stair! Step over third flagstone.\n- GREAT HALL (K7): Commander Redthorn & the Infernal Lieutenant never leave the dais unguarded.\n\nNIGHT PASSPHRASE: 'Iron endures, Harken kneels.'",
        },
        {
          id: "roh-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Iron Keep (Areas K1–K7)",
          text: [
            "        N                 IRON KEEP                     # = Door/Gate",
            "        ^            [Western Postern Cliff]            = = Stairs",
            "                       (Route B)                        * = Dais/Throne",
            "                   +---------------+---------------+",
            "                   | K4 Kitchen    # K6 War Room   |",
            "                   | & Serv.Stair= | (Upper Balc.) |",
            "                   +-------#-------+-------#-------+",
            "                           |               |",
            "   +---------------+-------+-------+-------+-------+",
            "   | K3 Barracks   #   K1 Outer    #  K7 Great Hall|",
            "   |  & Armory     |   Courtyard   |  [Pillars]  * |",
            "   +---------------+   & Stables   |  (Redthorn &  |",
            "                   +-------#-------+   Lieutenant) |",
            "   [Sublevel =K5]          |       +---------------+",
            "   +---------------+   +---#---+   [Culvert Route C]",
            "   | K5 Dungeons   |   | K2    |         ~~~",
            "   | [Stockmer]    |   |Gatehse|   (To Harken Town)",
            "   +---------------+   +---#---+",
            "Legend: K1=Courtyard | K2=Gatehouse Winch | K3=Barracks | K4=Kitchen",
            " K5=Dungeons (Baron Stockmer) | K6=War Room | K7=Great Hall (Boss)",
          ].join("\n"),
        },
      ],
    },
  ];
}
