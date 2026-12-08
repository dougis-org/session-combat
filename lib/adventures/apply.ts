import type { Db } from "mongodb";
import { GLOBAL_USER_ID } from "@/lib/constants";
import type { AdventurePlan } from "./plan";

export type DocAction = "create" | "update" | "unchanged";

export interface DiffEntry {
  collection: "monsterTemplates" | "campaignTemplates";
  id: string;
  name: string;
  action: DocAction;
  /** Top-level field names that differ (never values). */
  fields?: string[];
}

export interface PlanDiff {
  entries: DiffEntry[];
  collisions: { id: string; name: string }[];
  /** Planned monster ids already stored by a different adventure (or not by this importer). */
  foreignMonsters: string[];
  orphans: string[];
}

export class CollisionError extends Error {
  constructor(
    public collisions: { id: string; name: string }[],
    public foreignMonsters: string[] = [],
  ) {
    const parts = [
      ...(collisions.length
        ? [`Template name collides with existing global template(s) under another id: ${collisions.map((c) => `${c.id} ("${c.name}")`).join(", ")}`]
        : []),
      ...(foreignMonsters.length
        ? [`Monster id(s) already owned by another adventure: ${foreignMonsters.join(", ")}`]
        : []),
    ];
    super(`${parts.join("; ")}. Nothing was written.`);
    this.name = "CollisionError";
  }
}

export class ApplyError extends Error {
  constructor(
    cause: unknown,
    public written: string[],
  ) {
    super(`Apply failed: ${cause instanceof Error ? cause.message : String(cause)}`);
    this.name = "ApplyError";
  }
}

const IGNORED = new Set(["_id", "createdAt", "updatedAt"]);

function normalize(doc: object): Record<string, unknown> {
  const plain = JSON.parse(JSON.stringify(doc)) as Record<string, unknown>;
  for (const k of IGNORED) delete plain[k];
  return plain;
}

function canonical(value: unknown): string {
  return JSON.stringify(value, (_k, v) =>
    v && typeof v === "object" && !Array.isArray(v)
      ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)))
      : v,
  );
}

function compare(planned: object, stored: object | null): { action: DocAction; fields?: string[] } {
  if (!stored) return { action: "create" };
  const p = normalize(planned);
  const s = normalize(stored);
  const fields = [...new Set([...Object.keys(p), ...Object.keys(s)])]
    .filter((k) => canonical(p[k]) !== canonical(s[k]))
    .sort();
  return fields.length === 0 ? { action: "unchanged" } : { action: "update", fields };
}

export async function diffPlan(plan: AdventurePlan, db: Db): Promise<PlanDiff> {
  const monstersCol = db.collection<any>("monsterTemplates");
  const templatesCol = db.collection<any>("campaignTemplates");
  const entries: DiffEntry[] = [];

  const monsterIds = plan.monsters.map((m) => m.id);
  const storedMonsters = monsterIds.length
    ? await monstersCol.find({ userId: GLOBAL_USER_ID, id: { $in: monsterIds } }).toArray()
    : [];
  const foreignMonsters: string[] = [];
  for (const m of plan.monsters) {
    const stored = storedMonsters.find((s: any) => s.id === m.id) ?? null;
    if (stored && stored.importedFrom !== (m as any).importedFrom) foreignMonsters.push(m.id);
    entries.push({ collection: "monsterTemplates", id: m.id, name: m.name, ...compare(m, stored) });
  }

  const { template } = plan;
  const globals = await templatesCol.find({ userId: GLOBAL_USER_ID }).toArray();
  const storedTemplate = globals.find((t: any) => t.id === template.id) ?? null;
  entries.push({
    collection: "campaignTemplates",
    id: template.id,
    name: template.name,
    ...compare(template, storedTemplate),
  });
  const wanted = template.name.trim().toLowerCase();
  const collisions = globals
    .filter((t: any) => t.id !== template.id && String(t.name).trim().toLowerCase() === wanted)
    .map((t: any) => ({ id: t.id as string, name: t.name as string }));

  const prefix = template.id.replace(/^adv-/, "cm-") + "-";
  const prefixed = await monstersCol
    .find({ userId: GLOBAL_USER_ID, id: { $gte: prefix, $lt: `${prefix}\uffff` } })
    .toArray();
  const planned = new Set(monsterIds);
  const orphans = prefixed.map((m: any) => m.id as string).filter((id: string) => !planned.has(id));

  return { entries, collisions, foreignMonsters, orphans };
}

export async function applyPlan(
  plan: AdventurePlan,
  db: Db,
  diff: PlanDiff,
  now: Date,
): Promise<{ written: string[] }> {
  if (diff.collisions.length > 0 || diff.foreignMonsters.length > 0) {
    throw new CollisionError(diff.collisions, diff.foreignMonsters);
  }

  const written: string[] = [];
  const docs: Array<{ collection: DiffEntry["collection"]; id: string; doc: object }> = [
    ...plan.monsters.map((m) => ({ collection: "monsterTemplates" as const, id: m.id, doc: m })),
    { collection: "campaignTemplates" as const, id: plan.template.id, doc: plan.template },
  ];

  try {
    for (const { collection, id, doc } of docs) {
      const entry = diff.entries.find((e) => e.collection === collection && e.id === id);
      if (!entry || entry.action === "unchanged") continue;
      // JSON-clean payload: the driver would store `undefined` as null, which
      // would then never compare equal to the plan on the next run.
      const rest = normalize(doc);
      const unset = (entry.fields ?? []).filter((f) => !(f in rest));
      await db.collection<any>(collection).updateOne(
        { id, userId: GLOBAL_USER_ID },
        {
          $set: { ...rest, updatedAt: now },
          $setOnInsert: { createdAt: now },
          ...(unset.length > 0 && { $unset: Object.fromEntries(unset.map((f) => [f, ""])) }),
        },
        { upsert: true },
      );
      written.push(`${collection}:${id}`);
    }
  } catch (error) {
    throw new ApplyError(error, written);
  }
  return { written };
}
