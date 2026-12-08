import type { AdventureBundleInput } from "@/lib/adventures/bundle";

type RawChapter = AdventureBundleInput["chapters"][number];
type Chapter = Omit<RawChapter, "sections"> & { sections: NonNullable<RawChapter["sections"]> };
/** Fixture shape with the defaulted collections guaranteed present. */
export type FixtureBundle = Omit<AdventureBundleInput, "chapters" | "monsters" | "encounters" | "notes"> & {
  notes: string[];
  chapters: Chapter[];
  monsters: NonNullable<AdventureBundleInput["monsters"]>;
  encounters: NonNullable<AdventureBundleInput["encounters"]>;
};

/** Synthetic fixture only — never real adventure prose. */
export function makeBundle(): FixtureBundle {
  return {
    schemaVersion: 1,
    slug: "example-adventure",
    name: "Example Adventure",
    moduleName: "Synthetic Module",
    description: "A synthetic bundle used only in tests.",
    notes: ["authoring note"],
    chapters: [
      {
        key: "start",
        title: "The Beginning",
        levelRange: "1-2",
        location: "Testville",
        sections: [
          { kind: "read-aloud", title: "Opening", text: "Synthetic read-aloud text." },
          { kind: "dm-notes", text: "Synthetic DM notes." },
        ],
      },
      {
        key: "finale",
        title: "The End",
        sections: [{ kind: "handout", title: "Letter", text: "Synthetic handout." }],
      },
    ],
    monsters: [
      {
        key: "test-ogre",
        name: "Test Ogre",
        size: "large",
        type: "giant",
        ac: 11,
        hp: 59,
        maxHp: 59,
        speed: "40 ft.",
        abilityScores: {
          strength: 19,
          dexterity: 8,
          constitution: 16,
          intelligence: 5,
          wisdom: 7,
          charisma: 7,
        },
        senses: { darkvision: "60 ft.", "passive Perception": "8" },
        challengeRating: 2,
      },
    ],
    encounters: [
      {
        key: "ambush",
        name: "Ogre Ambush",
        description: "Synthetic encounter.",
        monsters: [
          { new: "test-ogre", count: 1 },
          { library: "Goblin", count: 3 },
        ],
      },
    ],
  };
}
