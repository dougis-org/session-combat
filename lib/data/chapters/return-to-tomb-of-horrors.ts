import type { TemplateChapter } from "../../types";

/**
 * Full 3-chapter DM guide structure for Return to the Tomb of Horrors (RttToH).
 * Preserves exact canonical order (1-3), titles, levelRange, and location so
 * existing campaigns match cleanly under the chapter-guide backport matcher (#855).
 * All prose is original paraphrased DM prep material (no verbatim source text).
 */
export function rtohChapters(): Omit<TemplateChapter, "id">[] {
  return [
    // =========================================================================
    // CHAPTER 1 — The Tomb of Horrors (Levels 13-14)
    // =========================================================================
    {
      title: "The Tomb of Horrors",
      order: 1,
      levelRange: "13-14",
      location: "Tomb of Horrors",
      description:
        "Decades after the original Tomb of Horrors was breached, a grim necromantic settlement called Skull City has sprouted around the low skull-shaped hill in the Vast Swamp. Infiltrating the fortified Black Academy and descending back through Acererak's infamous trap-laden corridors reveals the terrible truth: the original tomb was only a decoy antechamber concealing the Black Rift to something far deeper.",
      sections: [
        {
          id: "rtoh-ch1-s1",
          kind: "read-aloud",
          title: "Scene: Skull City in the Vast Swamp",
          text: "Slick black fog hangs over the sucking peat of the Vast Swamp. Ahead, crooked timber tenements and bone-trimmed shrines crowd around the foot of a low, flat-topped hill whose eroded boulders still trace the grinning silhouette of a human skull. Greenish braziers hiss along a twenty-foot wall of quarried obsidian encircling the hill's crest, where hooded figures file silently beneath a lintel carved with a devouring jaw.",
        },
        {
          id: "rtoh-ch1-s2",
          kind: "dm-notes",
          title: "Skull City, Dark Intrusion & Desatysso's Trail (S1-S4)",
          text: "Starting Level: 13. The campaign opens as the party follows clues from the abandoned mountain stronghold of the rival archmage Desatysso, who tracked Acererak's lingering influence to the Vast Swamp and vanished.\n\nRegional Hazard — The Dark Intrusion:\n- Ambient negative energy saturates Skull City and the Hill of the Tomb. Undead here have advantage on saving throws against Turn Undead, and healing spells restore 1 fewer hit point per die (minimum 1).\n- Any living humanoid slain within the city's pall rises as a hostile zombie after 1d4 hours unless blessed or burned.\n\nKey Outer Areas:\n- Area S1 (The Quaking Bog): Treacherous marsh fringes. Moving at full speed off the corduroy log roads requires a DC 14 Acrobatics or Athletics check or the character sinks waist-deep (restrained; DC 14 Athletics to escape) while packs of lacedons and ghasts strike from beneath the peat.\n- Area S2 (The Bone Market & Shantytown): Hundreds of necromancers, grave-robbers, and subservient undead trade reagents and stolen relics. Open warfare draws overwhelming reinforcements within 1d4 minutes; reward disguises (Deception DC 15), magical stealth, or forged Academy writs.\n- Area S3 (The Watch-Cairns): Undead sentinels and apprentice scouts monitor the approaches to the central hill (Passive Perception 15; Stealth DC 16 to slip past at night).\n- Area S4 (Desatysso's Safe-House): A warded cellar beneath a collapsed tannery (Investigation DC 16 to spot the disguised trapdoor) holding Desatysso's spare spell components, a potion of superior healing, and his annotated Skull City sketch warning that the Black Academy has sealed the original tomb entrances.",
        },
        {
          id: "rtoh-ch1-s3",
          kind: "dm-notes",
          title: "The Black Academy & Rival Factions (A1-A5)",
          text: "Built directly atop the Hill of the Tomb, the Black Academy is a brutalist fortress-monastery where necromancers revere Acererak as 'The Devourer' and conduct weekly soul-harvesting rites.\n\nFactions & Key Figures:\n- The Lich-Masters & High Faculty: Senior necromancers and death-priests who enforce strict secrecy around the subterranean tomb. They believe feeding worthy heroes to the Tomb hastens the Devourer's return.\n- Rival Cabals: Bitter ambition divides the Academy's instructors. A faction of disgruntled junior necromancers suspects the faculty is sacrificing apprentices to the lower vaults and can be bribed or blackmailed into leaking patrol schedules (Persuasion or Intimidation DC 16).\n- Desatysso's Echo: Notes in the Academy's interrogation cells confirm Desatysso bypassed the outer wards weeks ago and forced his way into the Tomb below.\n\nAcademy Keyed Areas:\n- Area A1 (Obsidian Perimeter Walls): 20 ft. high, 4 ft. thick stone enclosing hollow patrol galleries where dark naga sentinels coil in ambush, guarding stolen potions and scrolls.\n- Area A2 (Apprentice Dormitories & Lecture Halls): Crowded with low-level students and acolytes of Acererak. Raising an alarm here summons elite undead knights and senior necromancers in 3 rounds.\n- Area A3 (The Ritual Amphitheater): Weekly dark rites are conducted over an obsidian pit that vents freezing drafts from the tomb below (Arcana DC 15 detects planar bleed).\n- Area A4 (Faculty Archives): Locked behind an arcane ward (Thieves' Tools DC 17 or Dispel Magic DC 16). Contains maps of the original Tomb's decoy tunnels and a stolen silver pass-rod.\n- Area A5 (The Sealed Descent): A heavily guarded iron portcullis built directly over the hillside rock-face leading into the original Tomb of Horrors.",
        },
        {
          id: "rtoh-ch1-s4",
          kind: "dm-notes",
          title: "Original Tomb — False Entrances, Devil Mouth & Arch of Mist (T1-T5)",
          text: "Once past the Black Academy's vault doors, the party enters the infamous lethal corridors of the original Tomb of Horrors—mostly restored by Acererak's constructs and still brutally unforgiving.\n\n- Area T1 (West & East False Entrances): Two decoy tunnels carved into the hillside. The western passage ends in a massive collapsing roof block (Perception DC 17 to spot hair-line seams; Dex DC 16 for 8d10 bludgeoning and burial). The eastern passage triggers heavy iron doors and a sliding stone ceiling trap.\n- Area T2 (True Corridor & Mosaic Path): The central hall features brightly painted frescoes of tomb guardians and a winding red-tile path. Covered 10-foot spiked poison pits dot the floor (Investigation DC 16; Dex DC 15 or 4d6 piercing plus Con DC 15 for 6d6 poison).\n- Area T3 (The Green Devil Face): Carved at the corridor's end, a grinning demonic relief frames a pitch-black maw containing a concealed Sphere of Annihilation. Reaching blindly inside disintegrates limbs or items instantly; inspecting with magic or probing carefully (Arcana DC 17) reveals the void distortion. Unlike the 1978 decoy function, an Academy rune etched on the chin hints at a deeper planar resonance triggered only after the inner crypt falls.\n- Area T4 (The Arch of Mist): A stone archway filled with swirling gray vapor flanked by three glowing stones (olive, russet, and citron). Pressing the gems in the riddle's correct order clears the mist into the true path; stepping through blindly teleports creatures back to the entrance stripped of gear.\n- Area T5 (Prison of the Forsaken & Guardian Hall): Shadowy alcoves where guardian shadows, skeletons, and a four-armed stone gargoyle ambush intruders who linger over the frescoes.",
        },
        {
          id: "rtoh-ch1-s5",
          kind: "dm-notes",
          title: "Chapel of Evil, False Crypt & Throne Gauntlet (T6-T10)",
          text: "Pressing deeper beyond the Arch of Mist brings the heroes through the Tomb's notorious mid-dungeon puzzle chambers.\n\n- Area T6 (Chapel of Evil): Rows of carved pews face a pale blue-lit altar streaked with lightning runes. Touching the altar unleashes a crackling surge (Dex DC 16 for 6d8 lightning) unless grounded or bypassed; an archway of orange mist on the right hides a secret crawlspace (Investigation DC 17) behind a sliding pew panel.\n- Area T7 (The False Crypt): A staged burial chamber designed to fool adventurers into thinking they have conquered Acererak. A crowned skeletal decoy animated as a high-tier undead guardian rises from a gilded bier; destroying it causes the room to shudder and vent choking dust, tempting careless parties to retreat.\n- Area T8 (Pillared Throne Room): Towering basalt columns surround an obsidian dais holding a silver-and-gold scepter and a heavy crown. Touching the wrong end of the scepter to the crown's matching metal triggers a disintegrating backlash (Con DC 17 for 8d8 necrotic); matching gold-to-gold opens the concealed exit behind the throne.\n- Area T9 (Chamber of Three Chests & Agitating Floor): Gold, silver, and oak chests conceal venomous vipers, skeletal swarms, and a single key ring needed for the adamantine doors.\n- Area T10 (The Adamantine Vault Doors): Massive metallic doors with recessed key-slots that slowly close and crush anyone caught between them (Athletics DC 18 to wedge open) leading to the final inner vault.",
        },
        {
          id: "rtoh-ch1-s6",
          kind: "dm-notes",
          title: "Decoy Demilich Crypt & the Hidden Black Rift (T11-T12)",
          text: "The inner sanctum mirrors the climax of the classic module—only to shatter the illusion of victory.\n\n- Area T11 (Acererak's Decoy Crypt): Heaps of tarnished gold, cursed gems, and ancient weapons surround a velvet-draped bier resting beneath a vaulted ceiling. A jeweled jade-and-ivory skull rests amid the dust. Disturbing the treasure or touching the skull awakens Acererak's Decoy Demilich (CR 20). Tactical Note: It opens with its terrifying Howl (Con DC 16) and Life Drain while bobbing out of melee reach, supported by spectral shadows drawn from the walls.\n- The Twist — Dust as Key: When the decoy skull is shattered, it does not end Acererak. Instead, its crystalline dust swirls across the flagstones in a freezing vortex, etching a glowing sigil across the rear crypt wall that splits open into a jagged, light-drinking vertical fissure.\n- Area T12 (The Black Rift): Freezing air reeking of ozone and grave-frost pours out of the rift. Arcana DC 15 confirms this is a stable planar tear punched straight into a lightless demiplane bordering the Negative Energy Plane. Desatysso's burned cloak clasp lies on the threshold, proving he went through.\n\nMilestones & Rewards: Advance the party to level 14 upon defeating the Decoy Demilich and uncovering the Black Rift. Recoverable loot from the vault includes a +2 weapon of the DM's choice, a ring of necrotic resistance (vital for Chapters 2 and 3), 2,500 gp in uncursed gems, and scrolls of protection from energy.",
        },
        {
          id: "rtoh-ch1-s7",
          kind: "handout",
          title: "Handout: Skull City Explorer's Map & Warning",
          text: "ANNOTATED SCRAP RECOVERED FROM DESATYSSO'S SAFE-HOUSE:\n'To whoever follows my footprints into the Vast Swamp — do not waste steel fighting Skull City in the streets. The dead rise again before dawn, and the Black Academy's obsidian walls crawl with nagas in the stone hollows. Slip beneath the Amphitheater or bluff past the east gate with a faculty rod.\n\nHear this above all: the Tomb of Horrors is a husk and a trap. Its jade skull is merely a lockpick. Shatter it, brace for the frost that follows, and look behind the bier when the dust settles. The Devourer did not die here—he built a road through the dark. Bring wards against cold and soul-drain, or stay in the sun.' — D.",
        },
        {
          id: "rtoh-ch1-map",
          kind: "dm-notes",
          title: "ASCII Map — Skull City, Black Academy & Tomb of Horrors",
          text: [
            "      N          SKULL CITY & ACADEMY          ORIGINAL TOMB (BELOW)",
            "      ^          ~~~~~~~~~~~~~~~~~~~~          ~~~~~~~~~~~~~~~~~~~~~",
            "                 ~  +------------+  ~          +--------+  +--------+",
            "   +-------+     ~  | A1 Obsidian|  ~          | T12 *  |  | T11    |",
            "   | S1    |     ~  |   Walls    |  ~          | Black  #  | Decoy  |",
            "   |Quaking|     ~  +-----#------+  ~          | Rift   |  | Crypt  |",
            "   |  Bog  |     ~        |         ~          +--------+  +---#----+",
            "   +---#---+     ~  +-----+------+  ~                          |",
            "       |         ~  | A2/A3 Acad.|  ~          +--------+  +---+----+",
            "   +---+------+  ~  | Amphitheat.|  ~          | T7     #  | T8-T10 |",
            "   | S2-S4    #=====#     +      |  ~          | False  |  | Throne |",
            "   |Skull City|  ~  | A4/A5      =  ~          | Crypt  |  | Vault  |",
            "   |Safe-House|  ~  | Descent    |  ~          +--------+  +---#----+",
            "   +----------+  ~  +------------+  ~                          |",
            "                 ~~~~~~~~~~~~~~~~~~~~          +--------+  +---+----+",
            "                                               | T3/T4  #  | T5/T6  |",
            "   Legend: ~ = Swamp/Moat   # = Door/Gate      | Devil  |  | Chapel |",
            "           = = Road / Shaft * = Planar Rift    | & Arch |  |of Evil |",
            "           A5 Descent links to T1-T2 Entry     +---#----+  +--------+",
            "           T12 Black Rift -> Moil (Ch 2)           | [T1-T2 Entry]",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2 — The City That Waits (Levels 14-15)
    // =========================================================================
    {
      title: "The City That Waits",
      order: 2,
      levelRange: "14-15",
      location: "Moil, the City That Waits",
      description:
        "Stepping through the Black Rift drops the heroes into Moil, a cursed metropolis trapped in a freezing pocket dimension of eternal night at the threshold of the Negative Energy Plane. Navigating obsidian spires, lethal Bleakborn and Winter-Wight patrols, the nightmare-mist known as the Vestige, and the swaying Bone-Bridge, the party must locate the Moilian Heart and unlock the portal to Acererak's Fortress of Conclusion.",
      sections: [
        {
          id: "rtoh-ch2-s1",
          kind: "read-aloud",
          title: "Scene: Arrival in Eternal Night",
          text: "The rift snaps shut behind you, swallowing the last warmth of the Material Plane. You stand on a frost-rimed balcony jutting from a needle-thin spire of black basalt. Below and around you stretches a silent metropolis of soaring obsidian towers rising out of bottomless, starless gloom. No wind blows, yet the air bites like iron blades—and through tall arched windows across the chasm, frozen silhouettes still sit motionless at long-abandoned tables.",
        },
        {
          id: "rtoh-ch2-s2",
          kind: "dm-notes",
          title: "Demiplane of Moil & Necrotic Cold Survival Rules (M1-M2)",
          text: "Starting Level: 14. Centuries ago, the proud citizens of Moil abandoned the worship of Orcus; in vengeance, the Demon Prince cursed the entire city to eternal slumber and cast it into a lightless demiplane bordering the Negative Energy Plane. Acererak later discovered Moil and converted its frozen dead into a sprawling outer ward and soul-anchor for his Fortress.\n\nPlanar Rules — Moilian Frost & Light Suppression:\n- Necrotic Cold: Every hour spent exposed without cold or necrotic resistance (or protective magic such as a ward of warmth / protection from energy) forces a DC 15 Constitution save or inflicts 2d6 cold + 2d6 necrotic damage and 1 level of exhaustion.\n- Light Damping: Bright light radii from non-artifact sources are halved; darkvision is reduced by 30 ft. due to clinging negative-energy gloom.\n- Rest Restrictions: Long rests are impossible in the open streets unless sheltered inside a consecrated or magically sealed room (such as Leomund's Tiny Hut or a cleared spire chamber).\n\nEntry Areas:\n- Area M1 (The Rift Balcony): Where the Black Rift deposits travelers. Frost-crusted bootprints and a broken silver lantern mark Desatysso's passage toward the inner causeway (Survival DC 14).\n- Area M2 (The Watch-Spire Landing): Houses a frozen bell-tower and a discarded expedition satchel containing the Journal of the Expedition to Moil handout and two flasks of alchemist's fire.",
        },
        {
          id: "rtoh-ch2-s3",
          kind: "dm-notes",
          title: "Frozen Undead City — Outer Spires, Bleakborn & Winter-Wights (M3-M5)",
          text: "Moil's narrow aerial walkways and vaulted thoroughfares are eerily quiet, broken only by the crunch of black frost and the predatory stalk of specialized undead.\n\n- Area M3 (The Silent Plaza & Frozen Households): Citizens who perished in Orcus's curse sit preserved in rime-coated halls. Many are merely corpses, but 1 in 4 rooms harbors dormant Moilian Zombies or Cursed Moilian Wraiths (CR 9) that animate when living warmth enters within 30 feet.\n- Area M4 (The Bleakborn Galleries): Home to Bleakborn—desiccated, frost-blackened undead that radiate a 30-foot heat-draining aura. Tactical Note: Fire damage actually heals Bleakborn (or empowers their slam attacks with searing frost); characters who study their icy sheen (Arcana or Religion DC 16) learn to switch to radiant, force, or bludgeoning damage.\n- Area M5 (The Shattered Aqueduct — Winter-Wight Ambush): A frozen sky-bridge patrolled by a lethal Winter-Wight accompanied by Night Prowler shadow demons (CR 7) clinging to the underside of the arches. The Winter-Wight's Blightfire claws inflict cold and necrotic damage that temporarily reduces maximum hit points (Con DC 17 to resist). Encourage tactical positioning—knocking foes off the 15-foot-wide ice span drops them into the void below.",
        },
        {
          id: "rtoh-ch2-s4",
          kind: "dm-notes",
          title: "The Vestige of Orcus & the Moilian Heart (M6-M7)",
          text: "At the middle tier of the city sit the two defining horrors of Moil: the wandering psychic remnant of its murdered populace and the necromantic engine Acererak grafted into its core.\n\n- Area M6 (The Plaza of Slumber — The Vestige): A creeping, internally luminous bank of violet-gray fog—the Vestige—drifts along the central avenues. Born from the collective nightmares of Moil's citizens dying in their sleep, it hunts active minds. Any creature engulfed must pass a DC 17 Wisdom save or suffer 6d8 psychic damage and become stunned by waking nightmares for 1 round. Running a straight fight against the Vestige is brutal; smart parties distract it with illusions, seal stone doors, or disperse it temporarily using radiant burst effects or Turn Undead.\n- Area M7 (Cathedral of the Sleeper — The Moilian Heart): Inside Moil's desecrated central cathedral pulses the Moilian Heart, a six-foot crystalline organ suspended in black iron chains above a bloodless altar. Acererak bound this artifact to siphon ambient negative energy across the city, regenerating local undead.\n- Disrupting the Heart: Guarded by two Cursed Moilian Wraiths and a banshee choir. Shattering the three iron tether-anchors (AC 17, 45 HP each) or succeeding on three DC 17 Arcana/Religion checks disrupts the Heart's pulse. Destroying the Moilian Heart strips all remaining Moil undead of regeneration, weakens the planar wards ahead, and yields a sliver of crystallized dark-ice worth 1,500 gp (or usable as a spell focus).",
        },
        {
          id: "rtoh-ch2-s5",
          kind: "dm-notes",
          title: "The Great Tower & the Bone-Bridge (M8-M9)",
          text: "Rising higher than every other structure in Moil, the Great Tower serves as the city's vertical spine and connects via a terrifying aerial crossing to the planar gate spire.\n\n- Area M8 (The Great Tower — Scriptorium & Observatory): A five-story obsidian spire with spiral stairs etched with anti-teleportation glyphs. Floor 3 holds a frozen necromantic archive where a DC 16 Investigation or Arcana check uncovers Acererak's diagrams proving he is funneling souls from both the Tomb and Moil into a planar conduit called the Apotheosis Engine. Floor 5 contains a shattered arcane orrery guarded by Night Prowlers and a skeletal guardian.\n- Area M9 (The Bone-Bridge): Spanning a 180-foot chasm above the raw Negative Energy abyss, this narrow ten-foot-wide bridge is fused from calcified ribs and vertebrae slicked with black ice.\n- Bridge Hazards & Encounter: High winds do not blow here, yet the bridge groans and sways under weight (Acrobatics DC 14 whenever taking damage or dashing to avoid falling prone; a failed save by 5+ risks sliding off the edge—Dex DC 15 to grab a rib-strut). Halfway across, banshees and Cursed Moilian Wraiths rise from the chasm to force Wisdom saves and shove heroes into the void.",
        },
        {
          id: "rtoh-ch2-s6",
          kind: "dm-notes",
          title: "The Negative Energy Portal & Passage to the Fortress (M10)",
          text: "Beyond the far end of the Bone-Bridge stands the Gate Spire, where Moil's demiplane touches the razor edge of the Negative Energy Plane.\n\n- Area M10 (The Obsidian Gate Spire): A circular vaulted chamber dominated by a twenty-foot archway of jagged black glass swirling with motionless, light-swallowing ash. Three socketed sigils ring the frame: Skull, Ice, and Void.\n- Activating the Portal: Parties must attune or power the three sigils using clues from the Great Tower (Arcana DC 16, spending a 4th-level spell slot, or pressing the shattered sliver of the Moilian Heart into the central socket). Failing the activation triggers a necrotic feedback arc (Dex DC 16 for 6d8 necrotic).\n- Guardian Vanguard: As the portal stabilizes, a final patrol led by a Winter-Wight commander and two Night Prowlers converges on the landing to bar the heroes from reaching Acererak's sanctum.\n\nMilestones & Rewards: Advance the party to level 15 upon stabilizing the Negative Energy Portal and crossing into the Fortress of Conclusion. Before stepping through, remind players to prepare death ward, necrotic resistance, or restorative magic—the Negative Energy Plane is relentlessly lethal.",
        },
        {
          id: "rtoh-ch2-s7",
          kind: "handout",
          title: "Handout: Journal of the Expedition to Moil",
          text: "FROST-CRUSTED PAGES FOUND AT THE WATCH-SPIRE LANDING:\n'Day 2 (if days still exist here): Our torches barely reach ten paces in this black frost. Do NOT throw fire at the shriveled dead in the galleries—Marik's fireball only knitted their frozen flesh back together and made their claws burn twice as cold. Radiant light and heavy steel broke them.\n\nDay 3: We saw the glowing fog roll across the central plaza. It whispered our own dead names until Serah dropped to her knees weeping. Stay off the wide avenues when the mist glows violet.\n\nDay 4: The great black cathedral hums like a heartbeat. We are making for the tall spire and the bridge of bones beyond it. If we do not return, shatter the chained crystal heart first—it feeds everything in this damned city.'",
        },
        {
          id: "rtoh-ch2-map",
          kind: "dm-notes",
          title: "ASCII Map — Moil, the City That Waits",
          text: [
            "       N             MOIL — OBSIDIAN SPIRES & CHASM",
            "       ^             ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "                                              +-------------+",
            "   +-----------+                              | M10 Portal  |",
            "   | M1 Rift   |      ~~~~~~~~~~~~~~~~~~~~~~~ | Neg. Energy |",
            "   | Balcony * |      ~  BOTTOMLESS VOID    ~ | Gate Spire* |",
            "   +-----#-----+      ~~~~~~~~~~~~~~~~~~~~~~~ +------#------+",
            "         |                                           |",
            "   +-----+-----+      +-------------+         =======+=======",
            "   | M2 Watch  #======# M3-M4 Outer |         | M9 Bone-    |",
            "   | Spire     |      | Spires &    |         | Bridge      |",
            "   +-----------+      | Bleakborn   |         =======+=======",
            "                      +------#------+                |",
            "                             |                +------#------+",
            "                      +------+------+         | M8 Great    |",
            "   +-----------+      | M5 Aqueduct #=========# Tower &     |",
            "   | M7        #======# WinterWight |         | Scriptorium |",
            "   | Moilian   |      +------#------+         +-------------+",
            "   | Heart     |             |",
            "   +-----------+      +------+------+   Legend: # = Gate/Door",
            "                      | M6 Plaza    |           = = Sky-Bridge",
            "   ~ = Void Chasm     | The Vestige |           * = Planar Rift",
            "                      +-------------+   M10 -> Fortress (Ch 3)",
          ].join("\n"),
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Fortress of Conclusion (Levels 15-16)
    // =========================================================================
    {
      title: "Fortress of Conclusion",
      order: 3,
      levelRange: "15-16",
      location: "Fortress of Conclusion",
      description:
        "Hovering on the knife-edge of the Negative Energy Plane, Acererak's Fortress of Conclusion is the culmination of a millennia-long scheme to merge with the Void and ascend to dark divinity. Surviving the annihilating planar edge, uncovering Desatysso's tragic fate, breaching the Phylactery Vaults, and disrupting the Soul-Siphon Engine lead to the ultimate confrontation with Acererak's True Demilich form.",
      sections: [
        {
          id: "rtoh-ch3-s1",
          kind: "read-aloud",
          title: "Scene: Threshold of the Void",
          text: "The swirling ash of the portal parts to reveal a towering bastion of seamless black glass suspended in absolute nothingness. Beyond the narrow parapet, no ground, sky, or stars exist—only a hungry, silent blackness that pulls at your breath and dims the glow of your armor. Ahead, colossal obsidian doors stand half-ajar, pulsing with rhythmic violet light like the heartbeat of a dying sun.",
        },
        {
          id: "rtoh-ch3-s2",
          kind: "dm-notes",
          title: "Negative Energy Plane Rules & Outer Bastions (F1-F3)",
          text: "Starting Level: 15. The Fortress of Conclusion sits directly on the border of the Negative Energy Plane, held together by Acererak's will and five-foot-thick walls of warded obsidian.\n\nPlanar Rules — The Annihilating Edge:\n- Ambient Life-Drain: Any living creature outside a warded sanctuary without death ward or necrotic immunity must make a DC 15 Constitution save every 10 minutes of exploration or take 3d6 necrotic damage and have its hit point maximum reduced by the same amount until restored by greater restoration or leaving the plane.\n- Five Feet from Oblivion: Every outer wall of the fortress is only 5 feet thick. Using passwall, disintegrate, or burrowing through an exterior wall breaches directly into raw Negative Energy—creating a howling vacuum (Str DC 18 or be pulled into the void, taking 10d10 necrotic per round).\n\nOuter Bastion Areas:\n- Area F1 (The Arrival Parapet): A narrow stone causeway flanked by braziers burning with cold violet flame. Patrols of Acolytes of Acererak (CR 6) and a skeletal dragon sentry guard the main doors.\n- Area F2 (Hall of the Threshold): Lined with obsidian mirrors that reflect intruders as desiccated corpses. Touching a mirror or failing a DC 16 Perception check triggers necrotic beams (Dex DC 16 for 6d8 necrotic) and alerts the Nightshade warden patrolling the upper gallery.\n- Area F3 (The Black Rift Gallery): Thin planar fissures crack the floor, leaking raw negative energy. Crossing requires careful footing (Acrobatics DC 15) or flight while fending off spectral shadows.",
        },
        {
          id: "rtoh-ch3-s3",
          kind: "dm-notes",
          title: "Desatysso's Fate & Inner Trap Gauntlet (F4-F6)",
          text: "Moving past the outer bastions leads into Acererak's inner corridors—a cruel masterwork of magical engineering designed to harvest the strongest souls before they ever reach the sanctum.\n\n- Area F4 (The Chamber of Captive Echoes — Desatysso): Suspended inside a crystalline stasis pillar sits the ruined, half-wraith form of the archmage Desatysso, kept barely alive by Acererak's magic to bleed his arcane memories into the fortress. Communicating with him (Persuasion or Insight DC 14, or dispelling the outer silencing ward with DC 17 Dispel Magic) yields vital intelligence: Acererak's True Demilich skull cannot be permanently destroyed unless his hidden phylactery in the north vault is shattered, and the Soul-Siphon Engine draws power from four crystalline pylons. Freeing Desatysso grants him a peaceful death and leaves behind his staff of power (or robe of the archmagi fragment / 1d4 high-level scrolls) as a parting boon.\n- Area F5 (The Gravity Inversion Corridor): Stepping past the midpoint flips local gravity toward the ceiling, where poisoned adamantine spikes wait (Investigation DC 17 to spot the rune-line; Dex DC 17 to catch a wall-ring or take 6d6 bludgeoning + 6d6 piercing).\n- Area F6 (The Dispelling Curtain & Sphere Maze): A shimmering wall of silver energy strips active buffs (as a 6th-level Dispel Magic) right before a crossroads patrolled by a roving Sphere of Annihilation controlled by a concealed rune-dais (Arcana DC 18 to seize or pause its track).",
        },
        {
          id: "rtoh-ch3-s4",
          kind: "dm-notes",
          title: "Phylactery Vaults & Devourer Guardians (F7-F8)",
          text: "North of the inner gauntlet lies Acererak's vault wing, crammed with lethal decoys designed to waste the party's spells and trap reckless souls.\n\n- Area F7 (The Hall of False Reliquaries): Twelve obsidian pedestals display jeweled boxes, crowns, and runed skulls—every single one a decoy phylactery rigged with soul-trapping glyphs (Investigation DC 18 to identify the real arcane resonance; opening a decoy triggers a DC 17 Charisma save or 8d10 necrotic damage). Two Soul-Monger Constructs (CR 10) animate from the wall alcoves the moment any pedestal is touched.\n- Area F8 (The True Phylactery Sanctum): Concealed behind a seamless obsidian slab (Perception or Investigation DC 19, or revealed automatically using Desatysso's clue). Inside waits a Devourer—a towering skeletal horror with a trapped soul burning in its ribcage—backed by nighthuggers and a worm-that-walks servitor.\n- Destroying Acererak's Phylactery: The true phylactery is a fist-sized multifaceted black diamond suspended in a null-magic field. Conventional steel bounces off harmlessly; shattering it requires either radiant/force damage totaling 90 HP (AC 20, damage threshold 15), a disintegrate spell, or slamming it with a consecrated weapon while suppressing the ward (Arcana DC 17). Breaking the phylactery sends a violent psychic shriek through the entire fortress, stripping Acererak of his rejuvenation and forcing him to confront the heroes directly.",
        },
        {
          id: "rtoh-ch3-s5",
          kind: "dm-notes",
          title: "The Soul-Siphon & Apotheosis Engine (F9)",
          text: "At the core of the Fortress of Conclusion looms a cavernous domed chamber housing Acererak's grand obsession: the Apotheosis Engine.\n\n- Area F9 (The Apotheosis Chamber): Four towering 40-foot obsidian pylons form a square around a swirling black vortex connected directly to the Negative Energy Plane. Streams of pale, screaming hero souls—harvested over centuries from the Tomb of Horrors and Moil—spiral upward into a levitating crown of raw void-light.\n- The Ascension Countdown: Once the party enters (or once the phylactery shatters), Acererak accelerates the ritual. Run a visible 6-round clock: each round at Initiative 20, the Engine siphons energy and unleashes a Lair Action (necrotic shockwave, summoning 1d4 shadows, or draining a spell slot of 3rd level or lower on a failed DC 17 Constitution save).\n- Disabling the Engine: Each of the four Conduit Pylons has AC 18, 60 HP, immunity to necrotic/poison, and vulnerability to thunder or radiant damage (or can be overloaded with a DC 17 Arcana action). Destroying at least two pylons halts the ascension clock; destroying all four cuts Acererak's necrotic regeneration and strips one of his legendary resistances for the final battle. High-tier Acolytes of Acererak and a Soul-Monger Construct fight fiercely to defend the pylons.",
        },
        {
          id: "rtoh-ch3-s6",
          kind: "dm-notes",
          title: "Final Showdown — Acererak's True Demilich Form & Escape (F10)",
          text: "Suspended at the apex of the Apotheosis Engine floats Acererak in his True Demilich form (CR 22)—a blackened, gem-socketed skull ringed by dancing negative-energy motes, channeling the raw fury of the Void.\n\nBoss Tactics — Running Acererak:\n- Opening Volley: Acererak opens with his Dread Howl (Con DC 18) while hovering 30 feet above the dais, then uses Trap the Soul (Cha DC 19) on the party's primary healer or radiant striker.\n- Mobility & Counterplay: He uses Legendary Actions (Cloud of Dust, Energy Drain, Vile Curse) to stay out of melee clusters and punish spellcasters with Counterspell or antimagic pulses from his remaining pylons. Remind players that his gem-sockets glow brightly right before Trap the Soul—shattering a gem or blinding him imposes disadvantage on his targeting.\n- Victory Condition: If the true phylactery in Area F8 has been destroyed, reducing Acererak's True Demilich form to 0 HP shatters his skull forever, severing his bond to the Negative Energy Plane. (If the phylactery remains intact, he reforms in 1d10 days unless the party finishes the job before fleeing.)\n\nCollapse & Epilogue:\n- With Acererak undone, the Apotheosis Engine implodes, tearing open a radiant surge of freed souls that briefly stabilizes a return gateway back to the Material Plane. The party has 3 rounds to sprint through the collapsing sanctuary before the Fortress of Conclusion dissolves into the Void.\n- Milestone: Advance surviving heroes to level 16+ as legends who permanently broke the greatest lich of the multiverse.",
        },
        {
          id: "rtoh-ch3-s7",
          kind: "handout",
          title: "Handout: Acererak's Apotheosis Grimoire Excerpt",
          text: "TRANSLATED FROM AN OBSIDIAN TABLET IN THE SOUL-SIPHON GALLERY:\n'Let fools boast of slaying a skull in a muddy hill. The Tomb was merely my threshing floor, and Moil my granary. Every champion who bled in my halls fed a spark into the Void, and now the harvest is ripe.\n\nFour pillars anchor the Engine to the Negative Sea; twelve false vessels mock the thief who seeks my anchor-stone, while the true diamond sleeps behind seamless glass where the Devourer keeps watch. When the final soul crosses the threshold, I shall shed bone and name alike and become the silence between worlds.'",
        },
        {
          id: "rtoh-ch3-map",
          kind: "dm-notes",
          title: "ASCII Map — Fortress of Conclusion",
          text: [
            "       N            FORTRESS OF CONCLUSION (NEGATIVE PLANE)",
            "       ^            ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "                    ~   +------------+   +------------+   ~",
            "                    ~   | F7 False   #   | F8 True    |   ~",
            "                    ~   | Reliquary  |   | Phylactery |   ~",
            "                    ~   | (Construct)|   | (Devourer) |   ~",
            "                    ~   +-----#------+   +------------+   ~",
            "                    ~         |                           ~",
            "   +-----------+    ~   +-----+------+   +------------+   ~",
            "   | F1 Arrival#====#   | F4-F6 Inner#===# F9 Soul-   |   ~",
            "   | Parapet * |    ~   | Gauntlet & |   | Siphon     |   ~",
            "   +-----#-----+    ~   | Desatysso  |   | (4 Pylons) |   ~",
            "         |          ~   +-----#------+   +-----#------+   ~",
            "   +-----+-----+    ~         |                |          ~",
            "   | F2-F3     #====#---------+          +-----+------+   ~",
            "   | Threshold |    ~                    | F10 Apex   |   ~",
            "   | & Rift    |    ~                    | ACERERAK   |   ~",
            "   +-----------+    ~                    | DEMILICH * |   ~",
            "                    ~                    +------------+   ~",
            "                    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
            "   Legend: ~ = Raw Negative Energy Void (5 ft. beyond walls)",
            "           # = Obsidian Door / Ward   = = Bridge / Passage",
            "           * = Moil Arrival (F1) / Escape Rift (F10)",
          ].join("\n"),
        },
      ],
    },
  ];
}
