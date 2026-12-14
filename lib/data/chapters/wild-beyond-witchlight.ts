import type { TemplateChapter } from "../../types";

/**
 * Full 5-chapter DM guide structure for The Wild Beyond the Witchlight (WBtW).
 * Preserves exact canonical order (1-5), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function wbtwChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — The Witchlight Carnival (Levels 1-2)
    // =========================================================================
    {
      title: "The Witchlight Carnival",
      order: 1,
      levelRange: "1-2",
      location: "Witchlight Carnival",
      description:
        "Once every eight years, the whimsical Witchlight Carnival materializes on the Material Plane. Whether hunting stolen childhood memories (Lost Things) or answering archfey warlock Madryck Roslof's plea (Warlock's Quest), the heroes explore fantastical attractions, foil saboteur Kettlesteam, manipulate the carnival's mood, and persuade—or outwit—owners Mister Witch and Mister Light to open the fey crossing into Prismeer.",
      sections: [
        {
          id: "wbtw-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Twilight at the Ticket Booth",
          text: "As dusk settles over the meadow, gossamer banners unfurl from towering striped pavilions and floating paper lanterns drift like embers through the twilight air. Calliope music drifts over the laughter of crowds while silver butterflies spiral around a carved wooden ticket booth draped in shimmering ivy.",
        },
        {
          id: "wbtw-ch1-s2",
          kind: "dm-notes",
          title: "Campaign Hooks, Mood Tracker & Carnival Timekeeping",
          text: "Starting Level: 1. Choose one of two classic hooks (or blend both):\n- Lost Things: Years ago as children, the characters snuck into the carnival without tickets and had precious traits, memories, or keepsakes stolen by the Hourglass Coven's thieves (Sowpig, Gleam's shadow, or a lornling). Returning triggers a tingling pull toward the fey crossing.\n- Warlock's Quest: Aged warlock Madryck Roslof hires the party to enter Prismeer via the carnival and discover why his patron, Archfey Zybilna, has fallen silent.\n\nCarnival Mood Tracker: Track mood on a scale from cheerful to gloomy (start at neutral). Delighting crowds, winning games, or helping performers raises mood; brawling, theft, or Kettlesteam's pranks lower it. High mood earns Mister Light's favor; low mood draws Mister Witch's stern attention.\n\nTimekeeping: The carnival runs for 8 hours before packing up. The Big Top Extravaganza occurs at hour 4, and the Crowning of the Witchlight Monarch takes place at hour 8.",
        },
        {
          id: "wbtw-ch1-s3",
          kind: "handout",
          title: "Handout: Witchlight Carnival Ticket & Program",
          text: "ADMIT ONE — EIGHT PUNCHES FOR EIGHT WONDERS (Butterfly Wings Included)\n- Evening Attractions: Calliope Pavilion, Carousel, Dragonfly Rides, Snail Racing, Bubble-Pop Teapot, Pixie Kingdom, Feasting Orchard, Silversong Lake, Mystery Mine, Hall of Illusions.\n- Hour 4: The Big Top Extravaganza (Do not miss Mister Light's grand spectacle!)\n- Hour 8: Crowning of the Witchlight Monarch (All guests eligible; kindness and wonder rewarded!)\n- Fine Print: Keep your ticket intact. Guests entering without a ticket forfeit the protection of the Pact of the Fey.",
        },
        {
          id: "wbtw-ch1-s4",
          kind: "dm-notes",
          title: "Ticket Booth & Entering the Fairgrounds",
          text: "- Nikolas Midnight (Goblin Ticket Taker): Sells tickets for 8 sp (or 3 sp for children) and hands out complimentary gossamer butterfly wings. He politely warns guests not to sneak under the fence.\n- Pact of the Fey: Anyone sneaking in without a valid ticket loses the carnival's ward against the Hourglass Coven's agents (the 'Thieves of the Coven'), inviting uncanny bad luck and sneaky theft.\n- Ellywick Tumblestrum (Optional Safety Net): A wandering gnome bard who already paid for the party's tickets if they are broke, hinting cryptically that destiny awaits beyond the mirrors.",
        },
        {
          id: "wbtw-ch1-s5",
          kind: "dm-notes",
          title: "Outer Attractions — Calliope, Carousel, Snail Racing & Dragonflies",
          text: "- Calliope Pavilion: Operated by Ernest the monkey; a lively Performance check (DC 12) boosts carnival mood.\n- The Carousel: Run by Diana Cloppington, a warm-hearted piebald centaur cursed by a hag deal to merge with her lost warhorse. Painting the missing names onto the wooden unicorns (Investigation or Nature DC 13) unlocks a riddle-like secret about each hag's weakness in Prismeer!\n- Snail Racing: Giant flail-less racing snails sprint around a muddy track. Animal Handling (DC 12–15) steers a mount past surprise bursts of speed; winners earn a Potion of Advantage and a mood boost.\n- Dragonfly Rides: Aerial skims over the lagoon (Acrobatics or Animal Handling DC 12) offering a bird's-eye view of the Staff Area and the shimmering Hall of Illusions.",
        },
        {
          id: "wbtw-ch1-s6",
          kind: "dm-notes",
          title: "Midground Attractions — Silversong Lake, Teapot, Pixie Kingdom & Orchard",
          text: "- Silversong Lake: Mermaid singer Palasha performs in a crystal tank while melancholy mime Candlefoot watches helplessly. Candlefoot wants to propose to Palasha, but kenku troublemaker Kettlesteam stole his voice. Restoring his voice (by confronting or bargaining with Kettlesteam) wins grateful allies and a big mood boost.\n- Bubble-Pop Teapot: Guests sip fey tea inside floating bubbles that lift them gently skyward while reciting rhymes (Performance DC 12).\n- Pixie Kingdom: Shrunk to tiny size via pixie dust, visitors play hide-and-seek among moss cottages (Stealth or Perception DC 13) and can earn a pinch of pixie dust.\n- Feasting Orchard: Custard-eating contests (Constitution saving throws DC 12+) and whispering trees that trade harmless gossip about the Staff Area.",
        },
        {
          id: "wbtw-ch1-s7",
          kind: "dm-notes",
          title: "Mystery Mine, Lost Property, Kettlesteam & Burly",
          text: "- Mystery Mine: A swan-car dark ride through illusions of guests' deepest fears (Wisdom save DC 12 or gain temporary fright). Clues inside hint at three crooked hags stealing time itself.\n- Lost Property Wagon: Tended by Dirlagraun, a gentle, speaking displacer beast who cares for lost children while mourning her own stolen cub, Star. Showing empathy earns her trust and a useful trinket.\n- Kettlesteam (Kenku Warlock): Disguised in carnival garb, she sabotages rides (freeing snails, heckling Palasha, stealing Candlefoot's voice) to force Mister Witch and Mister Light to admit their pact with the Hourglass Coven. Spot her with Perception (DC 14). Rather than fighting, players can ally with her—she also serves Zybilna and wants the crossing opened.\n- Burly (Bugbear Guard): Wears fake fairy wings and worries about his missing brother, Hurly (who slipped into Prismeer). Burly quietly suggests stealing Mister Witch's pocket watch or Mister Light's vane to gain leverage.",
        },
        {
          id: "wbtw-ch1-s8",
          kind: "dm-notes",
          title: "Big Top Extravaganza, Witchlight Monarch & Staff Area",
          text: "- Mister Witch & Mister Light: Shadar-kai co-owners bound by a secret pact with the Hourglass Coven to keep outsiders out of Prismeer in exchange for the carnival's safety. Witch carries the Witchlight Watch (tracks time and packs the carnival); Light carries the Witchlight Vane (channels carnival magic).\n- Three Ways to Win Their Cooperation:\n  1. Earn the Crown: Raise carnival mood and shine at the Big Top Extravaganza (hour 4) so one hero is crowned Witchlight Monarch (hour 8), granting a private audience in the Staff Area wagon.\n  2. The Heist: Sneak past guards in the Staff Area (Stealth DC 14) or pickpocket the Witchlight Watch/Vane (Sleight of Hand DC 16) to force a negotiation.\n  3. Expose Kettlesteam's Evidence: Confront them diplomatically (Persuasion DC 15) about the coven's broken promises and Zybilna's danger.",
        },
        {
          id: "wbtw-ch1-s9",
          kind: "dm-notes",
          title: "Hall of Illusions & Crossing into Prismeer",
          text: "Once convinced, Mister Witch and Mister Light escort the party to the Hall of Illusions (or players discover the secret mirror themselves via Investigation DC 16 and Kettlesteam's help). Inside the funhouse mirror maze, one ornate looking glass displays a misty swamp instead of reflections.\n\nOpening the Portal: Mister Light taps the glass with the Witchlight Vane (or a character recites the whispered rhyming passphrase learned from the owners/Kettlesteam) to part the silver surface like water.\n\nMilestone: Advance the party to level 2 as they step through the mirror into Hither.",
        },
        {
          id: "wbtw-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — The Witchlight Carnival Fairgrounds",
          text: [
            "        N           THE WITCHLIGHT CARNIVAL               # = Gate / Entry",
            "        ^                                                 ~ = Silversong Lake",
            "  +------------+    +--------------+    +--------------+",
            "  | Staff Area #----#   Big Top    |    |  Hall of     |",
            "  | (Witch &   |    | Extravaganza |    | Illusions [*] |",
            "  |  Light)    |    +------+-------+    +------+-------+",
            "  +-----+------+           |                   |",
            "        |          +-------+-------+    +------+-------+",
            "  +-----+------+   |  Silversong   |    |   Mystery    |",
            "  | Lost Prop. |   |  Lake ~~~~~   |    |     Mine     |",
            "  | (Dirlagr.) |   | (Palasha)     |    +------+-------+",
            "  +-----+------+   +-------+-------+           |",
            "        |                  |            +------+-------+",
            "  +-----+------+   +-------+-------+    |    Pixie     |",
            "  |  Carousel  +---+  Bubble-Pop   +----+   Kingdom    |",
            "  |  (Diana)   |   |    Teapot     |    +------+-------+",
            "  +-----+------+   +-------+-------+           |",
            "        |                  |            +------+-------+",
            "  +-----+------+   +-------+-------+    |    Snail     |",
            "  |  Calliope  +---+ Ticket Booth  +----+   Racing &   |",
            "  |  Pavilion  |   |   (Nikolas)   |    | Dragonflies  |",
            "  +------------+   +-------#-------+    +--------------+",
            "                           |",
            "                   [Material Plane]     [*] = Fey Crossing -> Hither",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Hither (Levels 2-4)
    // =========================================================================
    {
      title: "Hither",
      order: 2,
      levelRange: "2-4",
      location: "Hither, Prismeer",
      description:
        "Stepping through the mirror drops the heroes onto the fog-shrouded Queen's Way overlooking Hither—a drowned swamp of shifting tides ruled by Bavlorna Blightstraw, the eldest hag of the Hourglass Coven. Navigating harengon toll-collectors, rescuing faerie dragon knight Sir Talavar, surviving the absurd bullywug politics of Downfall, and bargaining with (or outwitting) Bavlorna in her stilt cottage unlocks the path to Thither.",
      sections: [
        {
          id: "wbtw-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Arrival on the Queen's Way",
          text: "The mirror's chill gives way to humid mist smelling of wet peat and sweet swamp blossoms. You stand atop a broken stone causeway jutting above an endless drowned marsh. Far below, silver fog coils around leaning ruins, lily pads the size of wagons, and a tattered balloon snagged on a crooked spire.",
        },
        {
          id: "wbtw-ch2-s2",
          kind: "dm-notes",
          title: "Prismeer Rules of Conduct, Shifting Tides & O'Wells",
          text: "Prismeer's Three Rules: Zybilna's ancient laws still echo through the land. Enforcing them gives the campaign its fairy-tale texture—breaking a rule invites minor fey misfortune (snagging roots, spoiled rations, disadvantage on the next Charisma check against locals) until amends are made.\n- Shifting Tides of Hither: Water levels rise and fall unpredictably every few hours, submerging low trails and forcing travelers onto stilts, rafts, or causeways.\n- O'Wells: Glowing, floating wells of pure water scattered across the bog. Drinking from one heals 1d6 HP or clears minor curses, though some are guarded by capricious swamp creatures.\n- Non-Combat Focus: Almost every encounter in Hither—including harengon brigands, bullywug nobles, and Bavlorna herself—can be resolved via wit, flattery, barter, or stealth.",
        },
        {
          id: "wbtw-ch2-s3",
          kind: "handout",
          title: "Handout: The Three Rules of Prismeer",
          text: "As spoken by the folk of Prismeer since the dawn of Zybilna's reign:\n1. Rule of Hospitality: When friend, stranger, or foe crosses your threshold, greet them with grace and shelter until they prove themselves unworthy.\n2. Rule of Ownership: Take nothing that belongs to another without leave; theft stains the soul in the eyes of the Feywild.\n3. Rule of Reciprocity: When a gift is offered, accept it graciously and repay it in kind with a gift or service of equal worth.",
        },
        {
          id: "wbtw-ch2-s4",
          kind: "dm-notes",
          title: "Queen's Way Ambush & Slanty Tower (Sir Talavar)",
          text: "- Queen's Way: Soon after arriving, a gang of harengon brigands (led by Jebbek) demands tribute or tries to snatch shiny gear. Players can bluff (Deception DC 13), pay a token trinket, or scare them off without bloodshed.\n- Slanty Tower: A precariously leaning stone watchtower rising from the mire, with a crashed swamp-gas balloon draped across its roof. Inside a locked birdcage hangs Sir Talavar, a chivalrous faerie dragon knight of the Summer Court.\n- Rescuing Sir Talavar: Picking the cage lock (Thieves' Tools DC 15) or using a key from Jingle Jangle frees him. In gratitude, Sir Talavar explains that the Hourglass Coven froze Archfey Zybilna and splintered Prismeer into Hither, Thither, and Yon, and warns that Bavlorna holds court in Downfall.",
        },
        {
          id: "wbtw-ch2-s5",
          kind: "dm-notes",
          title: "Telemy Hill & Brigands' Tollway",
          text: "- Telemy Hill: A mossy mound crowned with talking standing stones and burrows belonging to Jingle Jangle, a timid goblin truffle-hunter obsessed with collecting keys. She hides from Agdon Longscarf's bandits, who robbed her. Helping or befriending her (Persuasion DC 12) yields a key that opens Sir Talavar's cage and directions through the bog.\n- Brigands' Tollway: A raised timber-and-stone boardwalk spanning a treacherous marsh, controlled by Agdon Longscarf—a boastful harengon highwayman wearing a magical scarf that steals his targets' speed and renders him invisible to anyone he brands.\n- Tactics & Solutions: Pinning Agdon's scarf to the walkway (Athletics DC 14 or clever trap) halts his hit-and-run dashes. Alternatively, challenging his vanity, invoking the Rule of Hospitality, or trading gossip about Bavlorna lets the party cross peacefully.",
        },
        {
          id: "wbtw-ch2-s6",
          kind: "dm-notes",
          title: "Downfall & The Soggy Court (King Gullop XIX & Clapperclaw)",
          text: "Downfall is a ramshackle bullywug town built on stilts, overturned boats, and sagging boardwalks around Lake Downfall.\n- The Soggy Court: Pompous King Gullop XIX rules from a sunken gazebo, paranoid about assassins. Meanwhile, scheming Baron Illig plots a bloodless (or bloody) coup and tries to recruit the party to depose the king.\n- Key NPCs:\n  * Clapperclaw: A gloomy, well-meaning scarecrow with a stag skull head and a missing heart/head-replacement history who serves as a loyal guide to Thither once the party is ready to leave Hither.\n  * Morgort: A friendly bullywug knight who can escort the party to court or warn them of Bavlorna's moods.\n- Balloon & Boats: Swamp-gas balloons moored at Downfall's docks offer aerial scouting over Bavlorna's Cottage.",
        },
        {
          id: "wbtw-ch2-s7",
          kind: "dm-notes",
          title: "Bavlorna's Cottage — Stilts, Parlor & Taxidermy Workshop",
          text: "Built atop towering cypress stilts above Lake Downfall, Bavlorna Blightstraw's sprawling shack groans with hoarded junk and animated taxidermy.\n- Front Porch & Waiting Room: Visitors must ring a frog-shaped bell. Respecting the Rule of Hospitality buys safe passage inside; breaking in alerts her lornlings (tiny, mischievous fey couriers).\n- Taxidermy & Hoard Rooms: Packed with stuffed beasts, bottled memories, and Lost Things belonging to the party (place 1–2 characters' Lost Things in Bavlorna's hoard or locked chests—Investigation DC 14 to spot).\n- Kitchen & Larder: Contains captured creatures and a dumbwaiter shaft connecting quietly to the upper floor (Stealth DC 13 for heist-minded parties).",
        },
        {
          id: "wbtw-ch2-s8",
          kind: "dm-notes",
          title: "Bavlorna's Cottage — Upper Floor, Preservation Pool & The Hag",
          text: "- Preservation Pool: A bubbling bath of murky green brine where Bavlorna soaks to stave off rot. The drain is currently clogged by a restless gelatinous cube or swamp ooze—clearing it is one of her requested chores.\n- Study & Mirror Alcove: Holds ledgers of bargains, correspondence with her sisters Skabatha and Endelyn, and a framed portrait tied to her chores.\n- Bavlorna Blightstraw (Hag of the Present): Corpulent, impatient, and toad-like, she despises wasting effort. She can swallow small foes whole and summon lornlings, but prefers lazy extortion over a fair fight.",
        },
        {
          id: "wbtw-ch2-s9",
          kind: "dm-notes",
          title: "Bavlorna's Chores, Widdershins Weakness & Crossing to Thither",
          text: "- Bargains & Chores: Rather than fighting, Bavlorna demands the party complete three errands in exchange for returning Lost Things or granting passage: (1) unclog her preservation pool, (2) retrieve her stolen Big Book of Bad Blood from King Gullop XIX in Downfall, and (3) deliver a package or fetch a portrait from Skabatha in Thither.\n- Hag Weakness (Widdershins): Bavlorna suffers a violent allergic reaction if anyone runs counterclockwise (widdershins) around her—giving her disadvantage on attacks and checks and making her sneeze uncontrollably (a clue learned at the Carnival Carousel!).\n- Exit to Thither: With Clapperclaw as guide, follow the misty causeway or ride a swamp-gas balloon past the mirror-fog boundary into Thither.\n\nMilestone: Advance to level 3 upon reaching Downfall, and level 4 upon completing Bavlorna's Cottage and entering Thither.",
        },
        {
          id: "wbtw-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Downfall & Bavlorna's Cottage (Hither)",
          text: [
            "      N          DOWNFALL & BAVLORNA'S COTTAGE           # = Door / Bridge",
            "      ^                                                  ~ = Lake Downfall",
            "              +--------------------------------+",
            "              |       BAVLORNA'S COTTAGE       |",
            "              |  +-----------+  +-----------+  |",
            "              |  | Pres.Pool |  | Study &   |  |  (Upper Floor via",
            "              |  | (Bavlorna)#--# Hoard     |  |   Stairs = & Lift)",
            "              |  +-----+-----+  +-----+-----+  |",
            "              |        =              |        |",
            "              |  +-----+-----+  +-----+-----+  |",
            "              |  | Taxidermy #--#  Parlor   |  |",
            "              |  | Workshop  |  |  & Porch  |  |",
            "              +--+-----------+--+-----#-----+--+",
            "                                      |",
            "     ~~~~~~~~~~~~~~~~~~~~~~~  (Stilt Causeway)  ~~~~~~~~~~~~~~~~~~~~~~~",
            "     ~~~  +------------+              |              +------------+ ~~~",
            "     ~~~  |  Balloon   #--------------+--------------#  Soggy     | ~~~",
            "     ~~~  |   Docks    |   (Downfall Boardwalks)     |  Court     | ~~~",
            "     ~~~  +------------+              |              | (Gullop)   | ~~~",
            "     ~~~~~~~~~~~~~~~~~~~~~~~          #              +------------+ ~~~",
            "                               [Brigands' Tollway] -> Slanty Tower /",
            "                                                      Telemy Hill",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Thither (Levels 4-6)
    // =========================================================================
    {
      title: "Thither",
      order: 3,
      levelRange: "4-6",
      location: "Thither, Prismeer",
      description:
        "Thither is a lush, eternal-twilight woodland ruled by Skabatha Nightshade—'Granny Nightshade'—a cruel toy-making hag who enslaves kidnapped children inside her hollow-oak sweatshop, Loomlurch. Exploring Nib's Cave, the shimmering Wayward Pool, and the rebel hideout at Little Oak lets the heroes team up with Will of the Feywild's Getaway Gang to infiltrate Loomlurch, free the children, and exploit Skabatha's daily amnesia.",
      sections: [
        {
          id: "wbtw-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Twilight Beneath the Canopy of Thither",
          text: "The swamp mist parts to reveal towering ancient oaks draped in golden moss and glowing lantern-blossoms. Sunbeams slant permanently from a honey-colored afternoon sky, while distant wind chimes mingle with the faint rhythmic clatter of wooden gears echoing from deep within the woods.",
        },
        {
          id: "wbtw-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Navigating Thither & Faction Tensions",
          text: "Starting Level: 4. Thither feels like a classic storybook forest—brighter than Hither, yet shadowed by Skabatha Nightshade's tyranny.\n- Guides: Clapperclaw can lead the party to key landmarks, or they can follow painted wooden signposts and tin-soldier patrols.\n- Core Conflict: Skabatha kidnaps children from across Prismeer and the Material Plane to work in her Loomlurch toy factory. A band of runaway kids called the Getaway Gang, led by Will of the Feywild, wages guerrilla raids from Little Oak.\n- Random Encounters: Campestri singing mushrooms, giant snails, awakened trees, or tin-soldier patrols carrying wanted posters for Will.",
        },
        {
          id: "wbtw-ch3-s3",
          kind: "handout",
          title: "Handout: Wanted Poster — Will of the Feywild",
          text: "BY DECREE OF GRANNY NIGHTSHADE — REWARD OFFERED!\nWANTED: WILL OF THE FEYWILD & HIS MISCREANT GETAWAY GANG.\nCrimes: Trespassing at Loomlurch, liberating apprentice toymakers, and general insolence.\nReward: One finely crafted magical trinket or a gracious favor from Skabatha Nightshade upon delivery of the ringleader (unharmed preferred; naughty children must learn manners).",
        },
        {
          id: "wbtw-ch3-s4",
          kind: "dm-notes",
          title: "Nib's Cave & The Wayward Pool (Lamorna)",
          text: "- Nib's Cave: A cozy cavern beside a brook where an elderly weaver named Nib spins gold thread on an enchanted wheel. Secretly a reformed miser cursed to give away everything he creates, Nib gladly gifts each hero a minor magical curiosity (obeying the Rule of Reciprocity earns his heartfelt blessing) and points them toward Little Oak.\n- Wayward Pool: A serene woodland pond shrouded in silver mist that reflects cherished memories. Its guardian, Lamorna the unicorn, mourns her mate Elidon—whose severed unicorn horn is a crucial key to freeing Zybilna in Chapter 5! Proving pure intent (Persuasion DC 14 or demonstrating kindness) earns Lamorna's healing, lore about Zybilna's stasis, and a clue that the missing horn was traded away by the coven.",
        },
        {
          id: "wbtw-ch3-s5",
          kind: "dm-notes",
          title: "Little Oak & The Getaway Gang (Will of the Feywild)",
          text: "A colossal, welcoming oak tree with rope ladders and treehouse platforms serving as headquarters for the Getaway Gang—escaped children including Sloane, Zill, and their fearless leader, Will of the Feywild.\n- Will's Secret (DM Only): Will is actually a magically cursed oni whose wicked alignment was flipped to chaotic good by a fey curse; he genuinely protects the children and dreads ever reverting to his monstrous nature (Arcana or Insight DC 17 hints at his unnatural strength and lingering magic).\n- Planning the Heist: Will proposes a joint raid on Loomlurch: the Getaway Gang creates a noisy distraction outside the tree's roots while the party sneaks inside to rescue the remaining captives and recover any Lost Things.",
        },
        {
          id: "wbtw-ch3-s6",
          kind: "dm-notes",
          title: "Loomlurch Exterior — Goblin Market, Garden & Patrols",
          text: "Loomlurch is carved inside a dead giant oak whose hollowed trunk houses a sinister fairy-tale workshop.\n- Front Parlor & Goblin Market (Area L2): Skabatha's minions and visiting fey trade painted toys, clockwork curios, and stolen trinkets. Posing as customers or traveling merchants (Deception DC 14) grants entry without a fight.\n- Granny's Garden (Area L5): Overgrown with whispering nightshade, thorn bushes, and animated scarecrows. Skabatha potters here each morning after waking—an ideal spot to exploit her daily amnesia curse.\n- Tin Soldiers: Wind-up constructs marching rigid patrols around the perimeter; knocking off their wind-up keys (Sleight of Hand or Athletics DC 14) disables them silently.",
        },
        {
          id: "wbtw-ch3-s7",
          kind: "dm-notes",
          title: "Loomlurch Interior — Workshop, Dollhouse, Kitchen & Sowpig",
          text: "- Toy Workshop (Area L4): Captive children toil alongside mischievous boggles painting puppets and clockwork toys. Freeing the kids quietly requires distracting the overseeing boggles or neutralizing the tin guards.\n- Skabatha's Dollhouse: An impossibly ornate miniature manor where Skabatha shrinks herself to nap and hoard prized treasures (including characters' Lost Things—Investigation DC 14).\n- Kitchen & Cupboards: Reeks of gingerbread and burnt sugar. Here lurks Sowpig, a creepy ghoul-like child in a porcelain pig mask who lured kids away from the Witchlight Carnival years ago. She skitters between cupboards and alerts Skabatha if cornered.",
        },
        {
          id: "wbtw-ch3-s8",
          kind: "dm-notes",
          title: "Loomlurch Upper Levels — Study, Cradlefall & Rescue Routes",
          text: "- Skabatha's Study: Holds coven letters revealing Endelyn Moongrave's obsession with eclipses in Yon, plus a rocking horse and secret drawers (Investigation DC 15).\n- Cradlefall: Skabatha's spoiled green dragon wyrmling, pampered like a nursery pet and able to pop out of oversized jack-in-the-boxes scattered through the upper rooms. Flattery, shiny toys, or treats (Persuasion or Deception DC 14) can distract Cradlefall without triggering a deadly poison-breath fight.\n- Escape Routes: Hollowed root tunnels and upper canopy branches provide safe exits for the rescued children once the alarm is bypassed.",
        },
        {
          id: "wbtw-ch3-s9",
          kind: "dm-notes",
          title: "Skabatha Nightshade's Weakness & Crossing to Yon",
          text: "- Skabatha Nightshade (Hag of the Past): Wears a giant wind-up key in her back and speaks in syrupy grandmotherly threats. She commands animated toys, boggles, and tin soldiers.\n- Hag Weakness (First-Seen Amnesia): The very first creature Skabatha sees after finishing a long rest becomes completely invisible and imperceptible to her—even bypassing truesight—until her next long rest! A clever hero who wakes her first can walk right past her, unlock cages, or pilfer Lost Things while she rationalizes away the noise (as long as no ally points it out).\n- Crossing to Yon: Follow the misty mountain trail guided by Squirt the Oilcan (a sentient animated oilcan rescued at Loomlurch) or Will's directions into the stormy crags of Yon.\n\nMilestone: Advance to level 5 upon reaching Little Oak / Wayward Pool, and level 6 after resolving Loomlurch and entering Yon.",
        },
        {
          id: "wbtw-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Loomlurch (Skabatha's Hollow Oak)",
          text: [
            "        N            LOOMLURCH (THITHER)              # = Door / Arch",
            "        ^                                             = = Stairs",
            "                 +------------------------+",
            "                 |   L5 Granny's Garden   |",
            "                 |   (Scarecrows & Path)  |",
            "                 +-----------+------------+",
            "                             #",
            "         +-------------------+-------------------+",
            "         |  L4 Toy Workshop  #  Kitchen & Larder |",
            "         | (Captive Children |   (Sowpig Lurks)  |",
            "         |  & Boggles)       |                   |",
            "         +---------+---------+---------+---------+",
            "                   #                   =",
            "         +---------+---------+  +------+---------+",
            "         |  L2 Parlor &      |  | Upper Floor:   |",
            "         |  Goblin Market    |  | Study, Doll-   |",
            "         |  (Tin Soldiers)   |  | house &        |",
            "         +---------+---------+  | Cradlefall     |",
            "                   #            +----------------+",
            "             [Hollow Oak Entry]",
            "                   |",
            "         [Trail to Little Oak / Wayward Pool / Nib's Cave]",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Yon (Levels 6-7)
    // =========================================================================
    {
      title: "Yon",
      order: 4,
      levelRange: "6-7",
      location: "Yon, Prismeer",
      description:
        "Storm-wracked Yon is a realm of jagged peaks, crackling lightning, and perpetual dusk ruled by Endelyn Moongrave, the tragedy-obsessed youngest hag of the Hourglass Coven. By mediating the bitter feud between the korreds of Lockbury Henge and the subterranean brigganocks, aiding moon-twin Gleam and Amidor the Dandelion at the Fey Beacons, and staging a symbolic eclipse inside the alpine theater of Motherhorn, the heroes shatter Endelyn's grip and soar to the Palace of Heart's Desire.",
      sections: [
        {
          id: "wbtw-ch4-s1",
          kind: "read-aloud",
          title: "Scene: Lightning Over the Crags of Yon",
          text: "The warm woodland air vanishes behind a curtain of slate-gray mist. Towering basalt crags stab into a bruise-purple sky split by forks of violet lightning. High upon the sharpest peak, brass spires and glowing stage lights crown a fortress carved straight from the mountain cliff.",
        },
        {
          id: "wbtw-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Mountain Hazards & The Korred-Brigganock Feud",
          text: "Starting Level: 6. Yon is an open mountain sandbox—players can visit the Fey Beacons, Lockbury Henge, and Brigganock Mine in any order before tackling Motherhorn.\n- Environmental Hazards: Sudden squalls, scree slopes (Acrobatics DC 13), and crackling lightning rods that respond to strong emotions.\n- Central Diplomatic Arc: The earth-fey korreds (at Lockbury Henge) and tiny wish-mining brigganocks (in Brigganock Mine) are locked in a feud because each faction believes the other secretly serves Endelyn Moongrave. Proving their shared innocence unites both clans to stage a diversion or assault on Motherhorn.",
        },
        {
          id: "wbtw-ch4-s3",
          kind: "handout",
          title: "Handout: Playbill & Prophetic Rhyme of Motherhorn",
          text: "TONIGHT AT MOTHERHORN AMPHITHEATER — PRESENTED BY ENDELYN MOONGRAVE!\nFeaturing: 'The Fall of Prismeer' — A Tragedy in Three Acts (Audience Participation Mandatory).\n\nScribbled in the margin in silver ink:\n'When moon obstructs the burning sun,\nOld Creeping Lyn shall come undone.\nNo blade of steel nor bolt of flame\nCan end her play without the same.'",
        },
        {
          id: "wbtw-ch4-s4",
          kind: "dm-notes",
          title: "Fey Beacons (Gleam & Amidor) & Lockbury Henge (Korred Clan)",
          text: "- Fey Beacons: Tall, luminous stone obelisks along the ridges. Here the heroes meet Gleam (an eladrin moon-twin acrobat from the Witchlight Carnival whose twin sister Glister is held prisoner in Motherhorn) and Amidor the Dandelion (a gallant talking dandelion accompanied by Pollenella the bee). Amidor agrees to guide the party onward once Gleam and Glister are reunited.\n- Lockbury Henge: A ring of eight distinct standing stones (chalk, shale, slate, granite, etc.) where Queen Argantle leads the suspicious korred clan. Showing respect for earth magic (Nature or Persuasion DC 14) and offering to investigate the brigganocks' alleged collusion wins Argantle's truce.",
        },
        {
          id: "wbtw-ch4-s5",
          kind: "dm-notes",
          title: "Brigganock Mine (Wish Stones & Secret Route to Motherhorn)",
          text: "A glittering subterranean labyrinth where tiny, hard-working brigganocks chip crystalline 'wish stones' from glowing seams, led by earnest foreman Obud.\n- Diplomatic Resolution: Listening to Obud reveals the brigganocks despise Endelyn just as much as the korreds do—the misunderstanding was stoked by Endelyn's spies (darklings and stolen shadows). Sharing proof between Obud and Queen Argantle forges an alliance.\n- Secret Passage: Grateful brigganocks show the heroes a hidden subterranean shaft climbing directly into Motherhorn's lower backstage chambers, bypassing the guarded main cliffs.",
        },
        {
          id: "wbtw-ch4-s6",
          kind: "dm-notes",
          title: "Motherhorn Exterior, Visage Door & Backstage Traps",
          text: "Carved into Yon's highest pinnacle, Motherhorn is equal parts fortress, lightning laboratory, and gothic playhouse.\n- Main Balcony & Visage Door: A sculpted theatrical mask on the entrance door scrutinizes every visitor. It magically repels Gleam unless she wears a disguise (Deception DC 15 or illusory magic) because Endelyn fears the moon-twins' symbolism.\n- Backstage Corridors & Dressing Rooms: Patrolled by darklings, stagehand goblins, and animated props. Clever players can pose as auditioning actors (Performance DC 14) to move freely through the wings and scout Endelyn's schedule.",
        },
        {
          id: "wbtw-ch4-s7",
          kind: "dm-notes",
          title: "Motherhorn Interior — Stage, Glister's Cell & Orrery of Tragedies",
          text: "- The Grand Stage & Amphitheater: Where Endelyn forces captives and minions to rehearse doom-laden plays that foretell the future. Hidden trapdoors, rigging ropes, and spotlights offer rich tactical terrain.\n- Glister's Holding Chamber: Locked behind iron curtains backstage (Thieves' Tools DC 15). Freeing Glister and reuniting her with Gleam restores their twin bond—and provides the symbolic 'sun and moon' props needed for Endelyn's downfall!\n- The Orrery of Tragedies: A humming brass-and-copper machine powered by captured lightning that tracks prophecies and hoards characters' final Lost Things (Arcana or Investigation DC 15 to disable its spinning copper blades safely).",
        },
        {
          id: "wbtw-ch4-s8",
          kind: "dm-notes",
          title: "Endelyn Moongrave — Eclipse Weakness & Flight to the Palace",
          text: "- Endelyn Moongrave (Hag of the Future): Dramatic, spindly, and obsessed with tragic endings, she can only be permanently slain during a solar eclipse—or in the presence of a convincing theatrical/symbolic eclipse (such as staging a play on Motherhorn's stage where moon-twin Gleam steps in front of sun-twin Glister beneath the spotlights, or casting Darkness/Daylight over the Orrery).\n- Non-Combat Resolution: Players can also bargain for Lost Things by offering Endelyn a genuinely moving tragic performance (Performance DC 16) or trading a dramatic secret about her sisters.\n- Belfry & Giant Cranes: Ringing the silver bell in Motherhorn's belfry summons giant cranes that carry the party (and Amidor/Gleam/Glister) across the storm clouds to the Palace of Heart's Desire.\n\nMilestone: Advance to level 7 upon defeating or outsmarting Endelyn and departing Motherhorn.",
        },
        {
          id: "wbtw-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — Motherhorn (Endelyn's Alpine Theater)",
          text: [
            "       N            MOTHERHORN (YON)                # = Door / Curtain",
            "       ^                                            = = Stairs / Lift",
            "             +-----------------------------+",
            "             |   Belfry & Silver Bell      | -> Giant Cranes to Palace",
            "             |      (Summit Spire)         |",
            "             +--------------+--------------+",
            "                            =",
            "     +--------------+-------+-------+--------------+",
            "     |  Orrery of   #   Grand Stage #  Dressing    |",
            "     |  Tragedies   |  & Trapdoors  |  Rooms &     |",
            "     |  (Lightning) |   (Endelyn)   |  Glister's   |",
            "     +------+-------+-------+-------+  Cell        |",
            "            |               #       +------+-------+",
            "     +------+-------+-------+-------+      |",
            "     |  Backstage   #  Amphitheater |      =",
            "     |  Rigging &   |   Seating     | [Secret Shaft from",
            "     |  Prop Vault  +-------#-------+  Brigganock Mine]",
            "     +--------------+       |",
            "                     [Visage Door & Balcony]",
            "                            |",
            "             [Mountain Trail: Fey Beacons & Lockbury Henge]",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Palace of Heart's Desire (Levels 7-8)
    // =========================================================================
    {
      title: "Palace of Heart's Desire",
      order: 5,
      levelRange: "7-8",
      location: "Palace of Heart's Desire",
      description:
        "Soaring above the heart of Prismeer stands Zybilna's fairytale palace—frozen in temporal stasis by Iggwilv's Cauldron. Inside, the heroes navigate Lion and Crown puzzle locks, navigate a bitter standoff between the villainous League of Malevolence and the heroic Valor's Call, uncover Zybilna's astonishing true identity as Iggwilv/Tasha, brave the legendary Jabberwock in the Ballroom (P22), and break the stasis to restore Prismeer.",
      sections: [
        {
          id: "wbtw-ch5-s1",
          kind: "read-aloud",
          title: "Scene: The Frozen Spire of Prismeer",
          text: "Rose-quartz towers and stained-glass domes rise from a terraced garden where fountains hang mid-splash like crystal sculptures. Courtiers, musicians, and fluttering songbirds stand motionless in silver-tinged air—paused in the middle of a royal ball while a colossal winged shadow curls asleep beyond the ballroom doors.",
        },
        {
          id: "wbtw-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Temporal Stasis & The Truth About Zybilna",
          text: "Starting Level: 7. The Hourglass Coven used Iggwilv's Cauldron to freeze Zybilna and her court in time, then freed the League of Malevolence with a unicorn horn to guard the artifact.\n- The Grand Reveal: Clues in the upper studies and portraits reveal that Archfey Zybilna is actually Iggwilv the Witch Queen (also known as Tasha, adoptive daughter of Baba Yaga), who sought refuge in the Feywild to reinvent herself as a fairy godmother. Her true given name is Natasha.\n- Moral Choice: Freeing Zybilna restores Prismeer and fulfills all Lost Things/Warlock's Quest promises—even though Valor's Call is shocked to learn her past identity. Let the party decide whether to trust her redemption, strike a careful bargain, or challenge the coven directly.",
        },
        {
          id: "wbtw-ch5-s3",
          kind: "handout",
          title: "Handout: Rhyme of the Cauldron & Palace Locks",
          text: "Engraved on brass plaques inside the Palace of Heart's Desire:\n- The Crown & Lion Doors: 'A Lion bows to royal grace; a Crown unlocks the hidden place.' (Touch the corresponding gilded symbol or speak the matching royal riddle to open sealed wings.)\n- Breaking the Stasis: 'Touch the Cauldron with a Unicorn's Horn, or speak the Witch Queen's name as she was born—Natasha—and time shall flow once more.'",
        },
        {
          id: "wbtw-ch5-s4",
          kind: "dm-notes",
          title: "Palace Gardens & Outer Approach (P1–P6)",
          text: "- Area P1 (Main Gates) & Area P2 (Palace Gardens): Ornate iron gates open onto manicured hedges, frozen faerie guests, and topiary mazes. Moving carefully (Stealth DC 13) avoids alerting League scouts perched on the upper balconies.\n- Areas P3–P6 (Foyer, Coatroom & Garden Pavilions): Filled with frozen servants holding champagne flutes and clues to the palace layout. Inspecting frozen courtiers (Investigation DC 14) reveals that only the cauldron's magic keeps them paused—any creature touched with the Unicorn Horn unfreezes immediately.",
        },
        {
          id: "wbtw-ch5-s5",
          kind: "dm-notes",
          title: "Ground Floor Wings — Crown & Lion Locks, Carillon & Dining Halls",
          text: "- Crown Locks & Lion Locks: Magical golden doors seal off key suites and the Ballroom (P22). Opening them requires either finding the matching brass keys/symbols hidden in the palace towers, using Knock/Dispel Magic (DC 17), or solving the royal heraldry riddles etched on the frames.\n- Carillon Tower & Conservatory: Musical bells can be rung to lure League patrols away or soothe agitated fey creatures.\n- Dining Hall & Kitchens: Occupied by roaming League of Malevolence mercenaries and animated cutlery; ripe for social bluffing (Deception DC 15) or ambush.",
        },
        {
          id: "wbtw-ch5-s6",
          kind: "dm-notes",
          title: "Rival Factions — League of Malevolence vs. Valor's Call",
          text: "- League of Malevolence (Active Antagonists): Led by ambitious sorcerer Kelek, alongside ruthless fighter Warduke (wielding a flame tongue sword), warlock Skylla (secretly scheming against Kelek), assassin Zarak, and priest Zargash. Players can turn Skylla against Kelek (Persuasion or Insight DC 15) to fracture the League without fighting everyone at once.\n- Valor's Call (Frozen Allies): Classic heroes Strongheart (paladin), Elkhorn (dwarf fighter), Mercion (cleric), Ringlerun (wizard), and Molliver (rogue) are trapped in stasis across the palace's wings and towers. Unfreezing even two or three of them with the Unicorn Horn (or breaking the stasis) turns the tide dramatically against the League.",
        },
        {
          id: "wbtw-ch5-s7",
          kind: "dm-notes",
          title: "Upper Floors — Zybilna's Studies, Unicorn Horn & Snicker-Snack",
          text: "- Zybilna's Library & Private Study: Contains Baba Yaga's correspondence, tapestries depicting Iggwilv's youth, and journals confirming her true name, Natasha (History or Arcana DC 14).\n- The Unicorn Horn: Essential for unfreezing individual allies or breaking the cauldron's stasis. If the party didn't acquire it earlier from the hags, place it in Kelek's quarters or a locked display case in the upper gallery (Investigation DC 15).\n- Snicker-Snack (Vorpal Sword): Hidden in a sealed armory/trophy alcove guarded by a riddle or magical ward. This legendary sentient blade is uniquely devastating against the Jabberwock—reward thorough exploration with it!",
        },
        {
          id: "wbtw-ch5-s8",
          kind: "dm-notes",
          title: "Area P22 — The Ballroom, Jabberwock & Iggwilv's Cauldron",
          text: "Behind the grand Lion-Crown doors lies the vaulted Ballroom (Area P22).\n- Iggwilv's Cauldron: Sits on a central dais radiating shimmering amber stasis energy; frozen beside it stands Archfey Zybilna herself.\n- The Jabberwock: Curled asleep near the cauldron, this terrifying, burbling draconic fey wakes if loud combat erupts or the cauldron is disturbed carelessly. Tactics: Its confusing burble disorients nearby foes, and its fiery gaze sweeps choke points. Non-combat options include lulling it with magic, distracting it with shiny treasure, or sneaking past (Stealth DC 16) to touch the cauldron and end the stasis before it wakes.\n- Surviving Hags: Any Hourglass Coven sisters who escaped earlier chapters may rally here for one last desperate stand.",
        },
        {
          id: "wbtw-ch5-s9",
          kind: "dm-notes",
          title: "Breaking the Stasis, Zybilna's Gratitude & Epilogue",
          text: "Ways to Free Zybilna:\n1. Touch Iggwilv's Cauldron with a Unicorn Horn while speaking the release rhyme.\n2. Strike or tap the Cauldron with a flame-infused blade (such as Warduke's flame tongue or Snicker-Snack) while speaking Zybilna's true name, Natasha.\n3. Destroy or banish the remaining coven members and nullify the cauldron's stasis ritual (Arcana DC 18).\n\nResolution & Rewards: Time snaps back to life. Zybilna graciously honors the Rule of Reciprocity—restoring every hero's Lost Thing (with a permanent fey blessing), rewarding Madryck's quest, reuniting Prismeer's three fractured realms, and granting each character one heartfelt Wish (within reason). Advance to level 8 as the curtain falls.",
        },
        {
          id: "wbtw-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Palace of Heart's Desire (Grounds & Ballroom)",
          text: [
            "       N        PALACE OF HEART'S DESIRE             # = Door / Lock",
            "       ^                                             = = Grand Stairs",
            "                 +------------------------+          * = Cauldron",
            "                 |   Upper Floor Studies  |",
            "                 | (Natasha Clues, Horn & |",
            "                 |  Snicker-Snack Armory) |",
            "                 +-----------+------------+",
            "                             =",
            "     +---------------+-------+-------+---------------+",
            "     |  West Wing    #   Area P22    #   East Wing   |",
            "     | (Valor's Call |   BALLROOM    |  (League of   |",
            "     |  Frozen in    |  [*] Cauldron |  Malevolence  |",
            "     |  Stasis)      |  & Jabberwock |  Kelek/Skylla)|",
            "     +-------+-------+-------+-------+-------+-------+",
            "             #       (Lion/Crown Lock)       #",
            "     +-------+---------------+---------------+-------+",
            "     |  Carillon Tower &     #   P3-P6 Grand Foyer   |",
            "     |  Conservatory         |   & Frozen Courtiers  |",
            "     +-----------------------+-----------+-----------+",
            "                                         #",
            "                             +-----------+-----------+",
            "                             |   P1-P2 Palace Gates  |",
            "                             |   & Frozen Gardens    |",
            "                             +-----------------------+",
          ].join("\n"),
        },
      ],
    },
  ];
}
