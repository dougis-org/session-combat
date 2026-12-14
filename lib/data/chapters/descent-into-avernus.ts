import type { TemplateChapter } from "../../types";

/**
 * Full 5-chapter DM guide structure for Baldur's Gate: Descent into Avernus (BGDIA).
 * Preserves exact canonical order (1-5), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function bgdiaChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — A Tale of Two Cities (Levels 1-4)
    // =========================================================================
    {
      title: "A Tale of Two Cities",
      order: 1,
      levelRange: "1-4",
      location: "Baldur's Gate",
      description:
        "Refugees from the vanished holy city of Elturel flood Baldur's Gate as Flaming Fist Captain Zodge conscripts the party to root out the Cult of the Dead Three. Following clues from the Elfsong Tavern through the blood-soaked Bathhouse Dungeon, the Low Lantern barge, and Vanthampur Villa exposes Duke Thalamra Vanthampur's infernal conspiracy and sends the heroes to Candlekeep—and straight into Hell.",
      sections: [
        {
          id: "bgdia-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Chaos at the Basilisk Gate",
          text: "Shouting crowds press against the iron portcullis of the Basilisk Gate, clutching bundles of salvaged belongings and begging for word of missing kin from Elturel. Steel-armored Flaming Fist soldiers push the line back with shield walls while a scarred, one-eyed officer waves your group into the watch-post shadow, his hand resting on a heavy baton.",
        },
        {
          id: "bgdia-ch1-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Dark Secret & Milestones",
          text: "Starting Level: 1. Captain Zodge (Flaming Fist veteran) conscripts the party under threat of arrest—or leverages their shared Baldur's Gate Dark Secret—to investigate serial murders tied to the Cult of the Dead Three (Bane, Bhaal, and Myrkul). Grand Duke Ulder Ravengard was on a diplomatic visit to Elturel when it disappeared, leaving Baldur's Gate politically unstable.\n\nPacing Tip: Level 1–2 fights in the Dungeon of the Dead Three are notoriously lethal (especially Master of Souls Flennis's Fireball). Telegraph ambushes, allow short rests, or let Reya Mantlemorn join early if the party needs reinforcement.\n\nMilestones: Advance to level 2 after the Elfsong Tavern encounter; level 3 after clearing the Dungeon of the Dead Three; level 4 after defeating Duke Thalamra Vanthampur; level 5 upon completing the Candlekeep briefing and plane-shifting to Avernus.",
        },
        {
          id: "bgdia-ch1-s3",
          kind: "handout",
          title: "Handout: Captain Zodge's Conscription Writ",
          text: "By authority of the Flaming Fist: The bearers are deputized to locate and neutralize agents of the Dead Three operating in the Lower City. Report first to informant Tarina at the Elfsong Tavern (upstairs booths). Payment of 200 gp upon verified destruction of the cult's leadership. Failure to comply revokes city sanctuary and reactivates outstanding warrants.",
        },
        {
          id: "bgdia-ch1-s4",
          kind: "dm-notes",
          title: "The Elfsong Tavern — Tarina & Pirate Ambush",
          text: "A dim, rowdy Lower City tavern managed by the half-elf Alan Alyth. At a dramatic moment, the tavern's namesake ghostly voice sings a mournful lament describing a shining city dragged down into fire—foreshadowing Elturel's fate.\n- Tarina (Bandit/Spy): Waits in the upper gallery. She knows the Dead Three operate beneath a local bathhouse, but demands protection from her former pirate crew before talking.\n- Pirate Ambush: Dead-Eye (Bandit Captain) and 7 bandits storm the tavern seeking Tarina. Use tables for cover; Alan Alyth refuses to let the building burn and begs the party to keep collateral damage low. Once Dead-Eye falls or flees, Tarina reveals the bathhouse location.",
        },
        {
          id: "bgdia-ch1-s5",
          kind: "dm-notes",
          title: "Dungeon of the Dead Three — Bathhouse & Upper Crypts (D1–D19)",
          text: "Hidden behind a secret door in the massage/boiler wing of an unassuming public bathhouse (Investigation DC 12 to spot damp bootprints and a concealed latch).\n- Areas D1–D4 (Bathhouse Front & Guard Post): Staffed by unwitting attendants above; below, cult sentries watch the descent.\n- Area D8 (Myrkulite Morgue): Necromancers (Necromites of Myrkul) stitch undead servants amid reeking embalming tables.\n- Areas D13–D18 (Flooded Sewer & Explosive Gas Chambers): Knee-deep gray water and pockets of trapped sewer gas (Perception DC 13 to smell rotten eggs). Open flames or fire spells ignite the gas (Dex save DC 12, 3d6 fire damage in a 20-ft. radius). Master of Souls Flennis lurks near D16 with skeletons—warn players of her arcane sigils before she drops a Fireball.",
        },
        {
          id: "bgdia-ch1-s6",
          kind: "dm-notes",
          title: "Dungeon of the Dead Three — Inner Sanctums & Mortlock (D20–D33)",
          text: "- Areas D20–D26 (Shrines of Bane & Bhaal): Iron-fisted Banites (Fists of Bane) and blade-crazed Bhaalists (Reapers of Bhaal) guard chained captives and blood-stained altars. Watch for secret doors (Investigation DC 14) hiding looted treasure chests.\n- Area D29–D33 (Torture Room & Mortlock's Rescue): The party finds Mortlock Vanthampur—hulking, disfigured youngest son of Duke Thalamra—locked in a desperate fight with Vaaz (Death's Head of Bhaal). Helping Mortlock wins his gratitude.\n- Mortlock's Confession: His older brothers Amrik and Thurstwell hired the cult to murder him and destabilize Baldur's Gate so their mother can seize the Grand Duke's seat. He points the party to Amrik's headquarters aboard the Low Lantern.",
        },
        {
          id: "bgdia-ch1-s7",
          kind: "dm-notes",
          title: "The Low Lantern, Amrik Vanthampur & Reya Mantlemorn",
          text: "- The Low Lantern: A three-masted river barge permanently moored at the docks, converted into a smoky tavern and gambling den owned by the mage Laraelra Thundreth.\n- Amrik Vanthampur: Holds court in a private lower-deck cabin, flanked by hired thugs and an invisible spined devil bodyguard. He brokers extortionate loans to desperate Elturgard refugees. Capturing Amrik alive (or seizing his ledgers) gives the party leverage to bluff their way into Vanthampur Villa.\n- Reya Mantlemorn: A young, fiercely idealistic Hellrider squire searching for Elturel's missing High Observer, Thavius Kreeg. She can intercept the party outside the Low Lantern or Vanthampur Villa and serve as a loyal melee ally (Veteran stats) through Chapters 1 and 2.",
        },
        {
          id: "bgdia-ch1-s8",
          kind: "dm-notes",
          title: "Vanthampur Villa — Grounds, Manor & Thurstwell",
          text: "A walled stone estate in the Upper City patrolled by house guards and watched by invisible imps perched on the eaves.\n- Stables & Courtyard: Cultists and guards rotate shifts; sneaking over the wall (Athletics DC 13, Stealth DC 14) bypasses the main gate.\n- Upper Manor & Thurstwell's Tower: Eldest son Thurstwell Vanthampur—frail, paranoid, and surrounded by imp familiars—watches the city through scrying eyes. His desk holds the Infernal Puzzlebox (requires Investigation DC 30 or Sylvira Savikas in Candlekeep to open safely; tampering triggers psychic backlash, Wis save DC 18).\n- Secret Cellar Access: A concealed spiral stair behind a rotating wardrobe or cellar pantry (Investigation DC 15) descends into the spotless infernal dungeon below.",
        },
        {
          id: "bgdia-ch1-s9",
          kind: "dm-notes",
          title: "Under the Villa — Falaster Fisk, Gargauth & Duke Thalamra",
          text: "- Area V23 (Holding Cells): Holds Falaster Fisk, a battered spy working for Candlekeep archmage Sylvira Savikas. Rescuing him gives the party a direct guide to Candlekeep and warns them about the Infernal Puzzlebox.\n- Area V28 (Kreeg's Sanctuary): High Observer Thavius Kreeg hides here in luxury—he is no victim, but the traitor who signed Elturel away. His shadow detaches and betrays his fiendish corruption if inspected closely (Perception DC 14).\n- Area V34 (The Vault): Houses stolen treasure and the Shield of the Hidden Lord—a sentient +2 shield imprisoning the pit fiend Gargauth, who telepathically claims to be a trapped celestial eager to help.\n- Area V36 (Temple of Zariel — Boss Fight): Duke Thalamra Vanthampur (warlock/cult leader) defends an altar to Zariel alongside a barbed devil or merregon guards. Tactics: Thalamra uses Hellish Rebuke, Eldritch Blast, and flanking fiends. Defeating her breaks the conspiracy in Baldur's Gate.",
        },
        {
          id: "bgdia-ch1-s10",
          kind: "dm-notes",
          title: "Candlekeep — Sylvira Savikas, Lulu & Traxigor",
          text: "Escorting Falaster Fisk and the Infernal Puzzlebox south to the fortress-library of Candlekeep requires a rare book as entry fee (Sylvira's pass or a tome from Vanthampur Villa suffices).\n- Sylvira Savikas: Tiefling archmage of the Nine Hells. She opens the puzzlebox, revealing the infernal contract signed by Thavius Kreeg: Elturel was pledged to Zariel for 50 years of the Companion's light, and its citizens' souls are now bound to Avernus.\n- Lulu the Hollyphant: A golden-furred, winged miniature elephant with severe amnesia who resides with Sylvira. Lulu remembers being Zariel's war mount and volunteers to guide the party to Avernus to find Zariel's lost sword.\n- Traxigor's Tower: Sylvira's eccentric wizard friend—polymorphed into an otter—casts Plane Shift to send the party, Lulu, and Reya directly to fallen Elturel in Avernus. Advance to level 5.",
        },
        {
          id: "bgdia-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Bathhouse Dungeon & Vanthampur Cellar",
          text: [
            "    N       BATHHOUSE DUNGEON (D)         VANTHAMPUR CELLAR (V)    # = Door",
            "    ^                                                              S = Secret",
            "  +---------+-------+                     +----------+----------+  = = Stairs",
            "  | D1-D3   | D4    |                     | Upper    | V23 Fisk |  ! = Hazard",
            "  |Bathhouse# Guard |                     | Manor ===#  Cells   |",
            "  +----S----+---#---+                     +----+-----+----+-----+",
            "                |                              #          |",
            "  +---------+---+---+-----+               +----+-----+----+-----+",
            "  | D8      # D13-D18 !   |               | V28      # V30      |",
            "  | Morgue  | Gas/Sewer   |               | Kreeg's  | Torture  |",
            "  | (Myrkul)| (Flennis)   |               | Quarters | & Guards |",
            "  +---------+---+---#-----+               +----+-----+----+-----+",
            "                |   |                          |          #",
            "  +---------+---+---+-----+               +----+-----+----+-----+",
            "  | D20-D26 # D29-D33     |               | V34 Vault# V36      |",
            "  | Shrines | Mortlock &  |               | (Shield  | Temple of|",
            "  |Bane/Bhal| Vaaz Boss   |               | Gargauth)| Zariel!  |",
            "  +---------+-------------+               +----------+----------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — Elturel Has Fallen (Levels 4-6)
    // =========================================================================
    {
      title: "Elturel Has Fallen",
      order: 2,
      levelRange: "4-6",
      location: "Elturel, Avernus",
      description:
        "Traxigor's Plane Shift drops the heroes onto the shattered streets of Elturel, now suspended over the River Styx by colossal infernal chains beneath a blackened Companion. Fighting through devil patrols and desperate refugees, the party rallies survivors at the High Hall Cathedral and delves into the demon-infested Grand Cemetery to rescue Grand Duke Ulder Ravengard and learn how to save the city.",
      sections: [
        {
          id: "bgdia-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Beneath the Black Sun",
          text: "Sulfurous wind tears across cracked flagstones as Traxigor's spell deposits you on an empty square. Overhead, Elturel's sacred second sun—the Companion—hangs like a bruised orb of crackling black lightning, while eight mountain-sized iron chains bite into the cliffside plateau, hauling the entire city downward toward a boiling crimson horizon.",
        },
        {
          id: "bgdia-ch2-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Planar Hazards & City Navigation",
          text: "Starting Level: 5. Elturel sits on a jagged plateau 500 feet above the blood-stained plains of Avernus, bisected by a deep canyon where the river once flowed (crossed by Torm's Bridges). Every hour, the iron chains grind downward a few inches toward the River Styx.\n- Avernus Optional Rule (Pervasive Evil): Good-aligned creatures finishing a long rest in Avernus can be tempted by whispers of lawful evil (Wis save DC 10) unless shielded by sanctuary magic.\n- Street Encounters: Alternate between combat (bearded devils, spined devils, hell hounds, roaming narzugons) and humanitarian dilemmas (trapped families, looting cultists, terrified Hellriders).\n- Milestone: Advance to level 6 after cleansing Ulder Ravengard at the High Hall and preparing to descend the chains onto Avernus proper.",
        },
        {
          id: "bgdia-ch2-s3",
          kind: "handout",
          title: "Handout: Summary of the Pact of Elturel",
          text: "Decoded from Thavius Kreeg's Infernal Puzzlebox: Fifty years ago, to destroy a vampire lord threatening Elturel, Kreeg summoned Zariel and pledged the city and every citizen who swore the Creed Resolute. In return, Zariel placed the Companion in the sky for half a century. When the term expired, the entire city was dragged into Avernus to feed Zariel's legions in the Blood War.",
        },
        {
          id: "bgdia-ch2-s4",
          kind: "dm-notes",
          title: "Western Elturel & Crossing Torm's Bridges",
          text: "The party arrives in the western ward (The Dock & Westerly streets) and must cross one of two intact stone bridges spanning the central chasm to reach the High Hall in the eastern citadel.\n- Bridge Ambush: A devil squad (bearded devils or merregons led by an imp scout) holds the bridge tolls, executing fleeing citizens. Alternatively, collapsing masonry forces Dex saves (DC 13) to avoid sliding toward the 500-foot drop.\n- Refugee Rescue: Saving civilians earns word of High Hall's survival and reveals that Grand Duke Ulder Ravengard took a squad of Flaming Fist soldiers to the Grand Cemetery seeking divine guidance.",
        },
        {
          id: "bgdia-ch2-s5",
          kind: "dm-notes",
          title: "High Hall Cathedral — Upper Sanctuary & Devil Siege",
          text: "Elturel's grand tiered cathedral now doubles as a battered fortress.\n- Outer Steps & Nave: Shattered stained glass, overturned pews, and marauding hell hounds or bearded devils hunting stragglers. Clearing the upper nave lets the party secure the heavy bronze doors.\n- Altar of Torm: Defiled by a horned fiend or cultists; consecrating it restores morale and reveals the hidden stairs leading down into the packed catacombs.\n- Tactical Note: Keep sightlines tight around the cathedral pillars; allow clever players to drop chandeliers or barricade side doors against reinforcements.",
        },
        {
          id: "bgdia-ch2-s6",
          kind: "dm-notes",
          title: "High Hall Catacombs — Pherria Jynks & the Survivors",
          text: "Beneath the cathedral lie the Temple of the Highest, Hall of Scholars, Chamber of Torm's Council, and Tomb of the Unknown Hero.\n- Pherria Jynks (Acolyte/Priest of Torm): Leads roughly a hundred terrified citizens and wounded knights huddled in the crypts. She explains that Ulder Ravengard marched to the Grand Cemetery to recover the legendary Helm of Torm's Sight, hoping to commune with Torm for a way to break the infernal chains.\n- Reya Mantlemorn's Choice: If Reya accompanied the party, this is a natural point for her to stay behind and help Pherria organize Elturel's defense while the heroes push on into the cemetery and Avernus.",
        },
        {
          id: "bgdia-ch2-s7",
          kind: "dm-notes",
          title: "Grand Cemetery — Breached Grounds & Gideon Lightward",
          text: "Wrought-iron fences lean drunkenly around cracked mausoleums adorned with twitching undead remains. Skeletal minotaurs patrol the fog-choked paths.\n- Chapel of Lathander/Torm/Helm/Tyr: Bathed in sickly violet light, serving as the sanctum of priest Gideon Lightward.\n- Area G4 (Vestment Chamber): The party catches Gideon Lightward fighting off a sudden Abyssal incursion (dretches, mezzoloths, or a giant scorpion). Gideon is secretly broken by Avernus and now serves Zariel—his hatred of demons is genuine, so he cooperates temporarily to clear the crypts, intending to betray or trap the party once the Abyssal rift is sealed.",
        },
        {
          id: "bgdia-ch2-s8",
          kind: "dm-notes",
          title: "Grand Cemetery Ossuary (G5–G12) — Ravengard & Helm of Torm's Sight",
          text: "- Area G5 (Gideon's Quarters): Journals (Investigation DC 13) expose Gideon's secret conversion to Zariel's cause.\n- Area G6 (Undead Pit) & G7 (Workshop): Pit churning with skeletons, zombies, and shadows; fresh Flaming Fist bootprints lead deeper.\n- Areas G8–G9 (Ossuaries): Bone-lined halls haunted by the quasit Ophurkh and necrotic ward traps (Perception DC 15 to spot).\n- Areas G11–G12 (Vault of Honor & Vault of Ascendance): An Abyssal rift bleeds demons (minotaurs/vrocks) into the deepest vault. Grand Duke Ulder Ravengard kneels paralyzed, wearing the Helm of Torm's Sight while locked in a psychic duel with the demon lord Baphomet.\n- Resolution: Close the portal (destroy the corrupted focus or disrupt the ritual), escort Ravengard back to High Hall, and assist Pherria Jynks's cleansing ritual. Ravengard shares Torm's vision: Lulu's lost memories hold the key to Zariel's Sword—and Elturel's salvation. The party must descend the chains to Avernus (advance to level 6).",
        },
        {
          id: "bgdia-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Fallen Elturel & Grand Cemetery Ossuary",
          text: [
            "    N         FALLEN ELTUREL              GRAND CEMETERY OSSUARY   # = Door",
            "    ^      (500 ft. over Styx)                                     = = Stairs",
            "  +-----------+   +-----------+          +----------+----------+   * = Portal",
            "  | Western   |   | High Hall |          | Chapel   | G4 Vest- |   ~ = Chasm",
            "  | Ward      |===| Cathedral |          | Entry ===# ment Rm  |",
            "  | (Arrival) |   | (Pherria) |          +----+-----+----+-----+",
            "  +-----+-----+   +-----+-----+               #          |",
            "        ~ Torm's Bridges ~               +----+-----+----+-----+",
            "  +-----+-----+   +-----+-----+          | G5 Gideon| G6 Undead|",
            "  | Central   |   | Grand     |          | Quarters #   Pit    |",
            "  | Chasm     |   | Cemetery  |          +----------+----+-----+",
            "  | (Chains)  |   | (Chapel)  |                          #",
            "  +-----------+   +-----------+          +----------+----+-----+",
            "        |               |                | G12 Vault# G8-G9    |",
            "        v               v                | Ascend. *# Ossuary  |",
            "  [River Styx & Avernus Plains]          |Ravengard | (G11 Hnr)|",
            "                                         +----------+----------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Avernus (Levels 6-10)
    // =========================================================================
    {
      title: "Avernus",
      order: 3,
      levelRange: "6-10",
      location: "Avernus, Nine Hells",
      description:
        "Descending onto the war-torn wasteland of Avernus, the heroes acquire an Infernal War Machine at Mad Maggie's Fort Knucklebone and unlock Lulu's fragmented memories. Racing across ash plains, bone forests, and fiery chasms via the Path of Devils, the Path of Demons, or an open wasteland sandbox, they bargain with archdevils, hags, rakshasas, and Tiamat's champion to pinpoint the hidden Bleeding Citadel.",
      sections: [
        {
          id: "bgdia-ch3-s1",
          kind: "read-aloud",
          title: "Scene: The Wasteland of the Blood War",
          text: "Iron-gray ash crunches beneath your boots as Elturel's dark silhouette shrinks overhead. Across the jagged scarlet horizon, distant columns of fire mark clashing legions of devils and demons—while a deafening mechanical roar swells from the dust cloud racing straight toward you on spiked iron wheels.",
        },
        {
          id: "bgdia-ch3-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Sandbox Pacing & Diabolical Deals",
          text: "Starting Level: 6. Avernus is a warped landscape where distances shift unpredictably (navigation checks rarely yield fixed mileage; travel time is narrative). The book structures Chapter 3 into two branching questlines—Path of Devils and Path of Demons—after Fort Knucklebone, though many DMs blend both into an open Mad Max-style wasteland sandbox.\n- Diabolical Deals: Devils eagerly offer magic items, intel, or resurrections in exchange for soul contracts, favors, or corrupting acts. Always write out clear contract terms.\n- Milestones: Level 7 after Fort Knucklebone and Haruman's Hill/Hellwasp Nest; level 8 midway through the chosen path(s); level 9 after confronting Bel, Arkhan, or Kostchtchie; level 10 upon unlocking the route to the Scab and Bleeding Citadel.",
        },
        {
          id: "bgdia-ch3-s3",
          kind: "dm-notes",
          title: "Infernal War Machines & Soul Coins — Mechanics",
          text: "- Vehicle Models: Devil's Ride (fast 1-seat infernal bike, nimble scout), Tormentor (4-seat armored buggy with harpoon flinger/wrecking ball), Demon Grinder (massive 8-seat tracked behemoth with front crushing jaws), Scavenger (heavy 8-seat salvage/cargo hauler).\n- Action Stations: Helm (driver steers, dashes, rams; add land vehicle proficiency to checks/saves), Weapon Stations (harpoons, flamethrowers, chompers), Passengers (act normally or board rival vehicles).\n- Soul Coins: Each coin holds 3 charges and traps a sentient soul. Burning a coin in a war machine's soul furnace powers it for 24 hours (destroying the soul when drained—a sharp moral dilemma). Holding a coin lets PCs expend a charge to telepathically question the trapped soul or gain 1d10 temporary HP. Demon Ichor can boost speed at the risk of foul mutations.",
        },
        {
          id: "bgdia-ch3-s4",
          kind: "handout",
          title: "Handout: Avernian Wasteland Ledger & Warlord Rumors",
          text: "Scrawled on tanned devil-hide at Fort Knucklebone:\n- Raggadragga: Wereboar warlord prowling the ash flats in a Demon Grinder; hates intruders.\n- Feonor: Archmage necromancer cruising with undead crew; trades secrets for magic items.\n- Bitter Breath: Horned devil marauder hunting stray soul-coin convoys.\n- Mahadi's Wandering Emporium: Rolling market of luxury and upgrades—break the truce and you die.\n- Bel's Forge: The fallen Archduke still forges weapons of war and despises Zariel.",
        },
        {
          id: "bgdia-ch3-s5",
          kind: "dm-notes",
          title: "Fort Knucklebone & Mad Maggie",
          text: "A scrapyard fortress built around the bleached ribcage of a colossal fiend, ruled by the eccentric night hag Mad Maggie and her gang of redcaps, madcaps, and kenku mechanics (Chukka and Clonk).\n- Getting Wheels: Maggie trades a battered Tormentor or Devil's Rides for soul coins, salvage, or a favor (like fixing Barnaby the quasit's mischief or retrieving scrap).\n- The Dream Machine: Maggie hooks Lulu into a cobbled-together psychic contraption so the party can enter Lulu's memories. Inside the dream-ride, the party glimpses Zariel's angelic charge into Avernus, General Yael hiding the Sword of Zariel, and the two landmarks Lulu vaguely recalls—launching the Path of Devils or Path of Demons.",
        },
        {
          id: "bgdia-ch3-s6",
          kind: "dm-notes",
          title: "Haruman's Hill & The Hellwasp Nest",
          text: "- Haruman's Hill: A grim ridge studded with iron trees impaling the undying, screaming souls of Hellriders who fled Zariel's charge (including the vampire spawn Jander Sunstar). Freeing a victim summons Haruman—a CR 13 narzugon riding a nightmare—who relentlessly hunts oathbreakers. Tactics: Haruman charges with his hellfire lance; fleeing in a war machine is valid at level 6–7.\n- Hellwasp Nest: A towering hive of papery flesh suspended over a chasm by iron chains. If stirges or hellwasps abduct Lulu (or if the party raids the nest for supplies), they must climb or fly inside, fight CR 5 hellwasps and hellwasp swarms in vertical 3D chambers, and free captives before the larvae hatch.",
        },
        {
          id: "bgdia-ch3-s7",
          kind: "dm-notes",
          title: "Mahadi's Wandering Emporium",
          text: "A mobile bazaar of brass tents, infernal chariots, and awnings that appears wherever the DM needs a social hub or resupply stop.\n- Mahadi (Rakshasa): Impeccably polite host who runs the Infernal Rapture (gourmet restaurant and spa granting temporary buffs for soul coins) and brokers contracts with Asmodeus's backing.\n- Strict Law: 'No fighting, no spellcasting, no exceptions.' Violators face immediate intervention by Mahadi's narzugon guards, iron golems, and anti-magic wards.\n- Services: Firesnake Forge (salamanders repair/upgrade war machines), Burney the Barber (secretly a copper dragon who can cast Greater Restoration or offer counsel), and rare magic item merchants.",
        },
        {
          id: "bgdia-ch3-s8",
          kind: "dm-notes",
          title: "Path of Devils — Sibriex, Bel's Forge & Wrecked Flying Fortress",
          text: "This track leans into infernal politics and lawful bargains:\n- The Sibriex: A bloated, chained Abyssal sage oozing warp-flesh. In exchange for freeing it or bringing demon ichor, it reveals Bel's scheming and the Bleeding Citadel's nature.\n- Bel's Forge: A volcanic war factory where deposed Archduke Bel (pit fiend strategist) plots Zariel's humiliation. Bel offers to reveal the location of the Nine Adamantine Rods—needed to unlock the Companion over Elturel—if the party retrieves them from the Wrecked Flying Fortress or weakens Zariel's hold.\n- Wrecked Flying Fortress: A half-buried iron dreadnought patrolled by merregons, bulezaus, and horned devils. Infiltrating its tilted decks yields the Nine Adamantine Rods and clues to the Scab.",
        },
        {
          id: "bgdia-ch3-s9",
          kind: "dm-notes",
          title: "Path of Demons — Obelisk, Mirror, Hellrider Crypt & Kostchtchie",
          text: "This track plunges into the chaotic fallout of the Blood War in sequence:\n1. The Obelisk: A trapped barlgura disguised as the wizard 'Ubbalux' begs to be freed in exchange for directions to the Mirror of Mephistar.\n2. Mirror of Mephistar: A towering slab of Stygian ice overseen by Mephistopheles's icy herald (Rigorath). Answering its price reveals the Crypt of the Hellriders.\n3. Crypt of the Hellriders: Haunted by ghostly cavalry, wights, and sword wraith commanders. Deep inside dwells Olanthius—a tormented death knight who served Zariel before her fall. Winning his trust (Persuasion DC 16 or invoking Yael and Lulu) earns his secret support and directions to the Bleeding Citadel via the Arches of Ulloch.\n4. Kostchtchie's Maw: The frost-giant demon lord Kostchtchie lies bound in chains beneath gnoll and demon guards. Retrieving his hammer Matalotok (or bargaining around him) unlocks his lore on Zariel's hidden citadel.",
        },
        {
          id: "bgdia-ch3-s10",
          kind: "dm-notes",
          title: "Bone Brambles, Red Ruth & Arkhan's Tower",
          text: "- Bone Brambles & Red Ruth: A labyrinthine thicket of petrified demon bones housing the night hag Red Ruth. Rather than fighting her shambling bone-horrors, the party can earn her divination magic by securing her a luxury spa day at Mahadi's Infernal Rapture.\n- Arkhan's Tower & Monument to Tiamat: High atop a jagged ridge stands the fortress of Arkhan the Cruel (red dragonborn paladin/cleric of Tiamat wielding the decaying Hand of Vecna), aided by tortle death cleric Krull, minotaur bodyguard Torogar Steelfist, and white abishai. Arkhan guards the approaches to Tiamat's lair; negotiating with him (or trading a good-aligned sacrifice/relic) can yield a vial of Tiamat's blood to awaken Uldrak or even broker Tiamat's aid in Chapter 5.",
        },
        {
          id: "bgdia-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Avernus Wasteland & Branching Paths",
          text: [
            "    N           AVERNUS WASTELAND (CHAPTER 3)             ~ = River Styx",
            "    ^                                                     * = Portal/Rift",
            "  [ELTUREL ABOVE]~~~(Styx)~~~+------------------+         # = Fortress",
            "        |                    | Fort Knucklebone |",
            "        v                    |   (Mad Maggie)   |",
            "  +-----+------+             +--------+---------+",
            "  | Haruman's  |                      |",
            "  |   Hill     |---+------------------+------------------+",
            "  +-----+------+   |  [Wandering Emporium (Roams)]       |",
            "        |          |                                     |",
            "  +-----+------+   |  [PATH OF DEVILS]    [PATH OF DEMONS]",
            "  | Hellwasp   |   |  +--------------+    +--------------+",
            "  |   Nest     |   +->| Sibriex /    |    | Obelisk ->   |",
            "  +------------+      | Bel's Forge #|    | Mirror (Ice) |",
            "                      +------+-------+    +------+-------+",
            "  +------------+             |                   |",
            "  | Bone Bramb.|      +------+-------+    +------+-------+",
            "  | (Red Ruth) |      | Wrecked Fly. |    | Crypt of     |",
            "  +-----+------+      | Fortress     |    | Hellriders   |",
            "        |             +------+-------+    +------+-------+",
            "  +-----+------+             |                   |",
            "  | Arkhan's   |             +--------+   +------+-------+",
            "  | Tower #    |                      |   | Kostchtchie  |",
            "  +------------+                      v   v    Maw       |",
            "                                [THE SCAB & CITADEL] *",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Sword of Zariel (Levels 10-12)
    // =========================================================================
    {
      title: "Sword of Zariel",
      order: 4,
      levelRange: "10-12",
      location: "Avernus",
      description:
        "Having traced Lulu's memories to a monstrous hill of living Abyssal flesh called the Scab, the party tunnels past demonic guardians and the colossal horror Crokek'toeck to breach the pristine alabaster Bleeding Citadel hidden inside. Guided by the spirit of General Yael, the heroes relive Zariel's heroic defense of Idyllglen to prove themselves worthy of drawing the radiant Sword of Zariel.",
      sections: [
        {
          id: "bgdia-ch4-s1",
          kind: "read-aloud",
          title: "Scene: The Flesh-Mountain of the Scab",
          text: "Rising from a crater of boiling ichor stands a bruised mountain of pulsing crimson tissue, crusted bone plates, and weeping veins. Jutting from its summit like broken teeth are three gleaming alabaster spires—the last visible remnants of a celestial sanctuary swallowed alive by Abyssal corruption.",
        },
        {
          id: "bgdia-ch4-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Pacing & Milestones",
          text: "Starting Level: 10. This chapter pairs a visceral organic dungeon crawl (the Scab) with an emotional, high-stakes celestial trial (the Bleeding Citadel and Idyllglen). Emphasize the stark contrast between the grotesque, pulsing demon-flesh of the Scab and the immaculate, warm radiance of the citadel sealed within.\n\nMilestones: Advance to level 11 upon breaching the Bleeding Citadel's alabaster gates; advance to level 12 after completing the Idyllglen trial and claiming the Sword of Zariel.",
        },
        {
          id: "bgdia-ch4-s3",
          kind: "dm-notes",
          title: "The Scab — Upper Tunnels & Fiendish Encounters (S1–S10)",
          text: "The Scab is a multi-tiered network of narrow, slippery organic shafts (difficult terrain where ichor pools; Perception DC 14 to spot bursting acid cysts, Dex save DC 15 or 4d6 acid damage).\n- Upper Levels (S1–S5): Patrolled by vrocks, barlguras, and chasme demons drawn to the citadel's celestial scent. Tight 10-foot tunnels favor area-control spells and punish reckless charging.\n- Middle Caverns (S6–S10): Rival fiendish scouting parties—including white abishai or barbed devils sent by Zariel's rivals—clash with demonic defenders. Clever parties can trigger a three-way fight or slip past while devils and demons tear each other apart.",
        },
        {
          id: "bgdia-ch4-s4",
          kind: "dm-notes",
          title: "The Scab — Crokek'toeck's Lair & Citadel Gates (S11–S16)",
          text: "- Lower Cavern (S12–S14): Lodged inside a massive pulsing belly-cavern sleeps Crokek'toeck—Yeenoghu's colossal mudskipper-hyena demon (CR 10–14 threat) that can vomit swarms of gnolls and demons when roused. Stealth (Group Stealth DC 14) lets the party skirt the ledges; waking Crokek'toeck triggers a frantic running battle and can release the beast onto Avernus in Chapter 5.\n- Area S16 (The Alabaster Gates): Beyond the final membrane of demon-flesh stand untouched ivory doors radiating warm sunlight. Fiends cannot cross this threshold. Lulu's touch—or a non-evil creature speaking Zariel's name—parts the doors cleanly.",
        },
        {
          id: "bgdia-ch4-s5",
          kind: "dm-notes",
          title: "The Bleeding Citadel — Celestial Sanctum & General Yael",
          text: "Inside the citadel, the air smells of rain and summer grass. Celestial frescoes depict Zariel as a radiant solar leading mortal knights.\n- The Sword Chamber: At the center of a sunlit rotunda, the Sword of Zariel stands plunged into a marble dais. Beside it waits the translucent ghost of General Yael, Zariel's most loyal Hellrider lieutenant.\n- Yael's Story: Yael explains that when Zariel accepted Asmodeus's offer of archdevil power after her disastrous charge, Yael and Lulu stole her angelic blade and hid it here so Zariel's spark of goodness would never be extinguished. Yael warns that claiming the sword requires proving one's heart inside a living memory of Zariel's finest hour—and permanently transforms whoever attunes to it.",
        },
        {
          id: "bgdia-ch4-s6",
          kind: "read-aloud",
          title: "Scene: The Memory of Idyllglen",
          text: "Golden light washes over the marble chamber. The walls dissolve into rolling green hills under a clear blue sky—until black smoke coils above thatched rooftops. Hyena-faced raiders pour over the ridge howling Yeenoghu's name, and a distant horn sounds from the clouds as an angel of fire descends to meet them.",
        },
        {
          id: "bgdia-ch4-s7",
          kind: "dm-notes",
          title: "Trial of Idyllglen & Claiming the Sword of Zariel",
          text: "The party enters a vivid memory-trial of Idyllglen, the mortal village Zariel and her Hellriders defended against Yeenoghu's horde.\n- Wave 1 (Village Square): Save fleeing townsfolk from gnoll pack lords, barlguras, and hyenas while holding the chapel steps.\n- Wave 2 (Yeenoghu's Arrival): The Demon Lord of Gnolls strides through a jagged rift. The party need not slay Yeenoghu—surviving his onslaught while protecting civilians (until Zariel's angelic host arrives to drive him back) proves their heroism.\n- Claiming the Sword: Returning to the Bleeding Citadel, a worthy PC draws the Sword of Zariel (sentient legendary longsword granting Truesight, angelic wings, Charisma 20, radiant damage, and a profound shift toward selflessness). Lulu simultaneously regains all her memories and full hollyphant powers. Advance to level 12.",
        },
        {
          id: "bgdia-ch4-map",
          kind: "dm-notes",
          title: "ASCII Map — The Scab & Bleeding Citadel",
          text: [
            "    N           THE SCAB & BLEEDING CITADEL               # = Gate/Door",
            "    ^             (Vertical Cross-Section)                ~ = Ichor Pool",
            "                                                          ! = Boss/Hazard",
            "                 /\\   /\\   /\\   (Alabaster Spires)",
            "        +-------/  \\-/  \\-/  \\-------+",
            "        | S1-S5 Upper Flesh Tunnels  |  (Vrocks / Acid Cysts)",
            "        +-------------+--------------+",
            "                      |",
            "        +-------------+--------------+",
            "        | S6-S10 Middle Caverns  ~   |  (Devils vs. Demons)",
            "        +------+--------------+------+",
            "               |              |",
            "        +------+-----+  +-----+------+",
            "        | S12-S14 !  |  | S15 Narrow |",
            "        |Crokek'toeck|  | Bypass     |",
            "        +------+-----+  +-----+------+",
            "               +-------+------+",
            "                       #  (S16 Alabaster Gates)",
            "             +---------+---------+",
            "             | BLEEDING CITADEL  |  Yael's Spirit &",
            "             | [Sword of Zariel] |  Idyllglen Trial",
            "             +-------------------+",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5 — Escape from Avernus (Levels 12-13)
    // =========================================================================
    {
      title: "Escape from Avernus",
      order: 5,
      levelRange: "12-13",
      location: "Avernus",
      description:
        "Elturel hangs mere yards above the drowning waters of the River Styx as the Blood War erupts beneath its chains. Armed with the Sword of Zariel, the Nine Adamantine Rods, and whatever perilous alliances they forged in Hell, the heroes storm Zariel's flying fortress or unlock the Solar Insidiator to redeem or defeat the Archduke of Avernus and lift the holy city back to the Material Plane.",
      sections: [
        {
          id: "bgdia-ch5-s1",
          kind: "read-aloud",
          title: "Scene: The Final Descent of Elturel",
          text: "Colossal iron chains shriek under impossible tension as Elturel's lower cliffs skim the black, memory-erasing waters of the River Styx. Below, legions of devils and howling demons collide beneath a storm of fire—while high overhead, Zariel's jagged obsidian flying fortress banks through the clouds toward the burning city.",
        },
        {
          id: "bgdia-ch5-s2",
          kind: "dm-notes",
          title: "Chapter Overview, Climax Clock & Faction Convergence",
          text: "Starting Level: 12 (advance to 13 during the finale or upon saving Elturel). Chapter 5 is an open-ended climax where every earlier choice pays off.\n- Battlefield Chaos: As the party races back to Elturel, deploy cameos from earlier chapters: Mad Maggie's war-rig convoy, Olanthius's Hellrider wraiths, Bel's infernal saboteurs, Arkhan's draconic riders, or even Yeenoghu/Crokek'toeck crashing the Blood War lines.\n- Dual Objectives: To save Elturel completely, the party must BOTH break the infernal chains/contract AND resolve Zariel's threat (via redemption, combat, or a high-stakes bargain).",
        },
        {
          id: "bgdia-ch5-s3",
          kind: "dm-notes",
          title: "Freeing Elturel — The Solar Insidiator & Alternative Paths",
          text: "The blackened Companion hanging above Elturel is actually the Solar Insidiator—a 50-foot adamantine cage built by Bel imprisoning the celestial planetar Nascius.\n- Option 1 (Nine Adamantine Rods): Flying or climbing to the Companion and inserting the Nine Adamantine Rods (recovered from the Wrecked Flying Fortress) unlocks the sphere. Freed, Nascius unleashes divine power that shatters the chains and lifts Elturel home.\n- Option 2 (Redeem Zariel): A redeemed Zariel willingly voids the Pact of Elturel, breaks the chains with her restored angelic might, and releases Nascius.\n- Option 3 (Destroy the Contract / Bargain with Tiamat): Shredding the original infernal contract aboard Zariel's fortress—or calling in a deal with Arkhan/Tiamat to snap the chains—also breaks Hell's claim, though Tiamat's intervention carries terrifying future strings.",
        },
        {
          id: "bgdia-ch5-s4",
          kind: "dm-notes",
          title: "Zariel's Flying Fortress — Assault & Command Deck",
          text: "A massive obsidian-and-iron citadel hovering over the battlefield, bristling with hellfire cannons and garrisoned by merregons, horned devils, and pit fiend honor guards.\n- Approach: Players can fly in (via the Sword's wings, Lulu's mammoth form, or spells), board via harpoon-launched war machines from Elturel's cliffs, or demand parley under flag of truce.\n- Key Areas: Outer Battlements (hellfire artillery & merregon squads), War Room & Contract Vault (guarded by a pit fiend or amnizu magistrate holding the original Pact of Elturel), and the Open Command Bridge where Zariel surveys the Blood War.",
        },
        {
          id: "bgdia-ch5-s5",
          kind: "read-aloud",
          title: "Scene: Face to Face with the Archduke",
          text: "Cinders whirl around the iron bridge as a towering figure drops from the crimson sky. Scorched wings fold behind armor forged of black plate and white-hot flame; a single burning flail hangs from her scarred hand. When Zariel's gaze locks onto the radiant blade in your grasp, the roaring storm around the fortress seems to hold its breath.",
        },
        {
          id: "bgdia-ch5-s6",
          kind: "dm-notes",
          title: "Redeeming Zariel — Social Climax & Modifiers",
          text: "Presenting the Sword of Zariel to its former owner opens the campaign's signature emotional climax.\n- Resolution Mechanic: Run a dramatic roleplay exchange culminating in a Charisma (Persuasion) check (base DC 25, or a 3-success skill challenge) rather than a single dry roll.\n- Key Modifiers: Lulu present with restored memories lowers the DC by 5 (or grants advantage); Olanthius present or his vow invoked lowers the DC by 5; invoking General Yael's sacrifice or offering the sword freely without demanding combat lowers the DC further.\n- Redemption Outcome: Zariel grasps the hilt, bursts into blinding golden fire, and sheds her fiendish form to become a solar angel once more. She immediately turns to shatter Elturel's chains and shield the city's ascent back to Faerûn.",
        },
        {
          id: "bgdia-ch5-s7",
          kind: "dm-notes",
          title: "Boss Fight — Zariel, Archduke of Avernus (Combat Tactics)",
          text: "If redemption fails or the party chooses to destroy her, Zariel fights with ruthless precision (CR 26 archdevil: 150 ft. fly speed, Regeneration, Magic Resistance, Matalotok/Flail strikes, Horrid Touch, Immolating Gaze, Teleport Legendary Actions).\n- Balancing for Level 12–13: A solo CR 26 boss can overwhelm a level 12 party unless they leverage Avernus allies. Let Lulu's Aura of Invulnerability, Olanthius's knights, Nascius the freed planetar, or Bel's rival devils absorb her honor guard and distract her legendary actions.\n- Battlefield Hazards: Falling off the flying fortress drops combatants toward the Styx; radiant damage from the Sword of Zariel suppresses her regeneration and forces her to focus the wielder.",
        },
        {
          id: "bgdia-ch5-s8",
          kind: "handout",
          title: "Handout: Endgame Resolutions & Aftermath",
          text: "- Zariel Redeemed & Elturel Saved: Elturel returns to the Material Plane; Grand Duke Ulder Ravengard restores order in Baldur's Gate. Bel (or a chaotic vacuum) seizes Avernus.\n- Zariel Slain: Asmodeus appoints Bel—or an ambitious PC who strikes a dark pact—as the new Archduke of Avernus. Elturel's fate hinges on freeing Nascius or snapping the chains.\n- Tiamat's Bargain: Elturel rises free, but the Dragon Queen's chains loosen in Avernus, seeding future Sword Coast conflicts.\n- Elturel Lost: If the heroes fail, the city plunges into the River Styx, its citizens reborn as devils while survivors flee back to Baldur's Gate.",
        },
        {
          id: "bgdia-ch5-map",
          kind: "dm-notes",
          title: "ASCII Map — Elturel Climax & Zariel's Flying Fortress",
          text: [
            "    N       ELTUREL ENDGAME & FLYING FORTRESS             # = Bulkhead",
            "    ^                                                     * = Rods/Core",
            "              +----------------------+                    ~ = River Styx",
            "              |  SOLAR INSIDIATOR *  |  (Nascius Planetar",
            "              |   (The Companion)    |   9 Adamantine Rods)",
            "              +----------+-----------+           |",
            "                         | (Chains)              v",
            "  +----------------------+-----------+   +-------+------------+",
            "  |      FALLEN ELTUREL PLATEAU      |   | ZARIEL'S FLYING    |",
            "  |  [High Hall]     [Grand Cem.]    |<=>| FORTRESS           |",
            "  +--------+----------------+--------+   | +----------------+ |",
            "           | (Iron Chains)  |            | | Outer Deck     | |",
            "           v                v            | +-------#--------+ |",
            "  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~   | | War Room /     | |",
            "  ~    RIVER STYX & BLOOD WAR        ~   | | Contract Vault | |",
            "  ~  (Devils vs. Demons / Yeenoghu)  ~   | +-------#--------+ |",
            "  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~   | | Command Bridge | |",
            "                                         | | [ZARIEL BOSS]  | |",
            "                                         | +----------------+ |",
            "                                         +--------------------+",
          ].join("\n"),
        },
      ],
    },
  ];
}
