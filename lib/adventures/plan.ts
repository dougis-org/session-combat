import { toEncounterMonster } from "@/lib/data/customMonsters";
import { GLOBAL_USER_ID } from "@/lib/constants";
import type {
  CampaignTemplate,
  EncounterTemplate,
  Monster,
  MonsterTemplate,
  TemplateChapter,
} from "@/lib/types";
import { transformMonsterData } from "@/lib/validation/monsterUploadTransform";
import { validateChapterSections } from "@/lib/utils/campaignGuide";
import type { AdventureBundle } from "./bundle";

export interface AdventurePlan {
  template: CampaignTemplate;
  monsters: MonsterTemplate[];
}

export type PlanResult =
  | { ok: true; plan: AdventurePlan }
  | { ok: false; errors: string[] };

/** Total embedded encounter monsters per bundle. */
export const MAX_ENCOUNTER_MONSTERS = 500;
/** Well under MongoDB's 16 MB document limit. */
export const MAX_TEMPLATE_BYTES = 12 * 1024 * 1024;

const XP_BY_CR: Record<string, number> = {
  "0": 10, "0.125": 25, "0.25": 50, "0.5": 100,
  "1": 200, "2": 450, "3": 700, "4": 1100, "5": 1800, "6": 2300, "7": 2900,
  "8": 3900, "9": 5000, "10": 5900, "11": 7200, "12": 8400, "13": 10000,
  "14": 11500, "15": 13000, "16": 15000, "17": 18000, "18": 20000,
  "19": 22000, "20": 25000, "21": 33000, "22": 41000, "23": 50000,
  "24": 62000, "25": 75000, "26": 90000, "27": 105000, "28": 120000,
  "29": 135000, "30": 155000,
};

function experienceFor(cr: number): number | undefined {
  return XP_BY_CR[String(cr)];
}

/** Library entries whose ids start with `cm-` are custom; everything else is SRD. */
const isCustom = (m: MonsterTemplate) => m.id.startsWith("cm-");

function resolveLibrary(
  ref: { library: string; id?: string },
  library: MonsterTemplate[],
  at: string,
): { monster?: MonsterTemplate; error?: string } {
  if (ref.id !== undefined) {
    const byId = library.find((m) => m.id === ref.id);
    return byId
      ? { monster: byId }
      : { error: `${at}: library monster id "${ref.id}" not found` };
  }
  const wanted = ref.library.trim().toLowerCase();
  const matches = library.filter((m) => m.name.trim().toLowerCase() === wanted);
  if (matches.length === 0) {
    return { error: `${at}: no library monster named "${ref.library}"` };
  }
  const srd = matches.filter((m) => !isCustom(m));
  const pool = srd.length > 0 ? srd : matches;
  if (pool.length > 1) {
    return {
      error: `${at}: library monster "${ref.library}" is ambiguous; candidates: ${pool
        .map((m) => m.id)
        .join(", ")} (set "id" to choose)`,
    };
  }
  return { monster: pool[0] };
}

type StatBlock = Omit<MonsterTemplate, "createdAt" | "updatedAt">;
function asStatBlock(m: MonsterTemplate): StatBlock {
  const { _id: _i, createdAt: _c, updatedAt: _u, importedFrom: _f, ...rest } = m as MonsterTemplate & {
    importedFrom?: string;
  };
  return rest;
}

export function planAdventure(
  bundle: AdventureBundle,
  libraryMonsters: MonsterTemplate[],
  now: Date,
): PlanResult {
  const errors: string[] = [];
  const { slug } = bundle;

  const monsters: MonsterTemplate[] = bundle.monsters.map(({ key, ...raw }) => {
    const base = transformMonsterData(raw, { userId: GLOBAL_USER_ID, isGlobal: true });
    return {
      ...base,
      id: `cm-${slug}-${key}`,
      source: bundle.name,
      // Ownership marker: "cm-<slug>-<key>" is ambiguous across slugs ("a-b"+"c" vs "a"+"b-c").
      importedFrom: slug,
      experiencePoints: experienceFor(raw.challengeRating),
      createdAt: now,
      updatedAt: now,
    };
  });
  const newByKey = new Map(bundle.monsters.map((m, i) => [m.key, monsters[i]]));

  const chapters: TemplateChapter[] = bundle.chapters.map((c, i) => {
    const id = `adv-${slug}-${c.key}`;
    const chapter: TemplateChapter = {
      id,
      title: c.title,
      order: i + 1,
      ...(c.description !== undefined && { description: c.description }),
      ...(c.levelRange !== undefined && { levelRange: c.levelRange }),
      ...(c.location !== undefined && { location: c.location }),
      sections: c.sections.map((s, n) => ({
        id: `${id}-s${n + 1}`,
        kind: s.kind,
        ...(s.title !== undefined && { title: s.title }),
        text: s.text,
      })),
    };
    validateChapterSections(chapter.sections, `chapters[${i}]`);
    return chapter;
  });

  const totalMonsters = bundle.encounters.reduce(
    (n, enc) => n + enc.monsters.reduce((k, e) => k + e.count, 0),
    0,
  );
  if (totalMonsters > MAX_ENCOUNTER_MONSTERS) {
    return {
      ok: false,
      errors: [`encounters: ${totalMonsters} monsters in total exceeds the limit of ${MAX_ENCOUNTER_MONSTERS}`],
    };
  }

  const encounters: EncounterTemplate[] = bundle.encounters.map((enc, i) => {
    const encId = `adv-${slug}-e-${enc.key}`;
    const out: Monster[] = [];
    enc.monsters.forEach((entry, j) => {
      const at = `encounters[${i}].monsters[${j}]`;
      let source: MonsterTemplate | undefined;
      if (entry.new !== undefined) {
        source = newByKey.get(entry.new);
        if (!source) errors.push(`${at}: unknown new monster key "${entry.new}"`);
      } else {
        const r = resolveLibrary({ library: entry.library!, id: entry.id }, libraryMonsters, at);
        if (r.error) errors.push(r.error);
        source = r.monster;
      }
      if (!source) return;
      for (let n = 0; n < entry.count; n++) {
        out.push(toEncounterMonster(asStatBlock(source), `${encId}-m${out.length + 1}`)!);
      }
    });
    return { id: encId, name: enc.name, description: enc.description, monsters: out };
  });

  if (errors.length > 0) return { ok: false, errors };

  const template: CampaignTemplate & { importedFrom: string } = {
    id: `adv-${slug}`,
    importedFrom: slug,
    userId: GLOBAL_USER_ID,
    isGlobal: true,
    name: bundle.name,
    moduleName: bundle.moduleName,
    ...(bundle.description !== undefined && { description: bundle.description }),
    chapters,
    encounters,
    createdAt: now,
    updatedAt: now,
  };
  const size = Buffer.byteLength(JSON.stringify(template), "utf8");
  if (size > MAX_TEMPLATE_BYTES) {
    return { ok: false, errors: [`template is ${size} bytes, over the ${MAX_TEMPLATE_BYTES} byte limit`] };
  }
  return { ok: true, plan: { template, monsters } };
}
