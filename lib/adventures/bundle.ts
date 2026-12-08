import { promises as fs } from "node:fs";
import type { FileHandle } from "node:fs/promises";
import { z } from "zod";
import { CHAPTER_SECTION_LIMITS } from "@/lib/utils/campaignGuide";
import { CHAPTER_SECTION_KINDS } from "@/lib/types";
import { rawMonsterSchema } from "@/lib/validation/monsterUploadSchema";

export const BUNDLE_MAX_BYTES = 5 * 1024 * 1024;
const SIZE_MESSAGE = "bundle file exceeds the 5 MB limit";

const KEY_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const keyString = (label: string) =>
  z
    .string({ error: `${label} must be a string` })
    .max(40, `${label} must be at most 40 characters`)
    .regex(KEY_PATTERN, `${label} must be lowercase letters, digits and single hyphens`);

const sectionSchema = z.strictObject({
  kind: z.enum(CHAPTER_SECTION_KINDS, {
    error: `invalid section kind; expected one of ${CHAPTER_SECTION_KINDS.join(", ")}`,
  }),
  title: z
    .string()
    .max(
      CHAPTER_SECTION_LIMITS.titleMaxLength,
      `title exceeds maximum length of ${CHAPTER_SECTION_LIMITS.titleMaxLength} characters`,
    )
    .optional(),
  text: z
    .string({ error: "text must be a non-empty string" })
    .max(
      CHAPTER_SECTION_LIMITS.textMaxLength,
      `text exceeds maximum length of ${CHAPTER_SECTION_LIMITS.textMaxLength} characters`,
    )
    .refine((v) => v.trim().length > 0, { message: "text must be a non-empty string" }),
});

const chapterSchema = z.strictObject({
  key: keyString("key"),
  title: z.string().trim().min(1).max(200),
  description: z.string().max(5000).optional(),
  levelRange: z.string().max(50).optional(),
  location: z.string().max(200).optional(),
  sections: z
    .array(sectionSchema)
    .max(
      CHAPTER_SECTION_LIMITS.maxPerChapter,
      `at most ${CHAPTER_SECTION_LIMITS.maxPerChapter} sections are allowed`,
    )
    .default([]),
});

const hasPassivePerception = (senses: Record<string, string> | undefined) =>
  Object.keys(senses ?? {}).some((k) => k.trim().toLowerCase() === "passive perception");

const monsterSchema = z
  .object({ key: keyString("key") })
  .and(rawMonsterSchema)
  .superRefine((m, ctx) => {
    if (!hasPassivePerception(m.senses)) {
      ctx.addIssue({
        code: "custom",
        path: ["senses"],
        message: 'senses must include "passive Perception"',
      });
    }
  });

const encounterEntrySchema = z
  .strictObject({
    new: keyString("new").optional(),
    library: z.string().trim().min(1).max(200).optional(),
    id: z.string().trim().min(1).max(100).optional(),
    count: z.number().int().min(1).max(50).default(1),
  })
  .superRefine((e, ctx) => {
    if ((e.new === undefined) === (e.library === undefined)) {
      ctx.addIssue({
        code: "custom",
        message: 'entry must have exactly one of "new" or "library"',
      });
    }
    if (e.id !== undefined && e.library === undefined) {
      ctx.addIssue({ code: "custom", path: ["id"], message: '"id" is only valid with "library"' });
    }
  });

const encounterSchema = z.strictObject({
  key: keyString("key"),
  name: z.string().trim().min(1).max(200),
  description: z.string().max(5000).default(""),
  monsters: z.array(encounterEntrySchema).min(1).max(100),
});

export const bundleSchema = z
  .strictObject({
    schemaVersion: z.literal(1, { error: "schemaVersion must be 1" }),
    slug: keyString("slug"),
    name: z.string().trim().min(1).max(200),
    moduleName: z.string().trim().min(1).max(200),
    description: z.string().max(5000).optional(),
    notes: z
      .array(z.string().max(500))
      .max(100)
      .optional(),
    chapters: z.array(chapterSchema).min(1).max(200),
    monsters: z.array(monsterSchema).max(500).default([]),
    encounters: z.array(encounterSchema).max(200).default([]),
  })
  .superRefine((b, ctx) => {
    const dupes = (items: { key: string }[], field: "chapters" | "monsters" | "encounters") => {
      const seen = new Set<string>();
      items.forEach((item, i) => {
        if (seen.has(item.key)) {
          ctx.addIssue({
            code: "custom",
            path: [field, i, "key"],
            message: `duplicate key "${item.key}"`,
          });
        }
        seen.add(item.key);
      });
    };
    dupes(b.chapters, "chapters");
    dupes(b.monsters, "monsters");
    dupes(b.encounters, "encounters");
    const monsterKeys = new Set(b.monsters.map((m) => m.key));
    b.encounters.forEach((enc, i) =>
      enc.monsters.forEach((entry, j) => {
        if (entry.new !== undefined && !monsterKeys.has(entry.new)) {
          ctx.addIssue({
            code: "custom",
            path: ["encounters", i, "monsters", j],
            message: `unknown new monster key "${entry.new}"`,
          });
        }
      }),
    );
  });

export type AdventureBundle = z.output<typeof bundleSchema>;
export type AdventureBundleInput = z.input<typeof bundleSchema>;

export type BundleResult =
  | { ok: true; bundle: AdventureBundle }
  | { ok: false; errors: string[] };

function formatPath(path: PropertyKey[]): string {
  return path.reduce<string>(
    (acc, seg) =>
      typeof seg === "number" ? `${acc}[${seg}]` : acc ? `${acc}.${String(seg)}` : String(seg),
    "",
  );
}

export function formatIssues(issues: z.core.$ZodIssue[]): string[] {
  return issues.map((issue) => {
    const path = formatPath(issue.path);
    return path ? `${path}: ${issue.message}` : issue.message;
  });
}

export function parseBundle(text: string): BundleResult {
  if (Buffer.byteLength(text, "utf8") > BUNDLE_MAX_BYTES) {
    return { ok: false, errors: [SIZE_MESSAGE] };
  }
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    // Parser messages can quote an excerpt of the input, which may be adventure text.
    return { ok: false, errors: ["bundle is not valid JSON"] };
  }
  const result = bundleSchema.safeParse(json);
  if (!result.success) return { ok: false, errors: formatIssues(result.error.issues) };
  return { ok: true, bundle: result.data };
}

export async function readBundleFile(filePath: string): Promise<BundleResult> {
  let handle: FileHandle | undefined;
  try {
    handle = await fs.open(filePath, "r");
    // Bounded read on one handle: the file can grow after any size check, so
    // read at most one byte past the limit and reject if that byte arrives.
    const buffer = Buffer.alloc(BUNDLE_MAX_BYTES + 1);
    let total = 0;
    while (total < buffer.length) {
      // A single read may be short; keep going until EOF or the extra byte arrives.
      const { bytesRead } = await handle.read(buffer, total, buffer.length - total, total);
      if (bytesRead === 0) break;
      total += bytesRead;
    }
    if (total > BUNDLE_MAX_BYTES) return { ok: false, errors: [SIZE_MESSAGE] };
    return parseBundle(buffer.toString("utf8", 0, total));
  } catch {
    return { ok: false, errors: [`cannot read bundle file: ${filePath}`] };
  } finally {
    await handle?.close();
  }
}
