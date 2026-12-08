import path from "node:path";
import { promises as fs } from "node:fs";
import type { Db } from "mongodb";
import {
  UsageError,
  applyDnsServers,
  defaultIo,
  printTarget,
  requireMongoEnv,
  runMain,
  type CliIo,
} from "./cliCommon";
import { readBundleFile, type AdventureBundle } from "../adventures/bundle";
import { planAdventure } from "../adventures/plan";
import { ApplyError, CollisionError, applyPlan, diffPlan, type PlanDiff } from "../adventures/apply";

const USAGE = `Usage: npm run import:adventure -- <bundle.json | bundle-dir> [--apply | --validate-only]
       npm run import:adventure -- --help`;

const HELP = `${USAGE}

Validates an adventure bundle and upserts a GLOBAL campaign template plus its
new monsters. Default is a dry run; nothing is written without --apply.

  --apply          write the changes (idempotent; unchanged documents are skipped)
  --validate-only  validate the bundle only; needs no database and no env
  --help           show this help

Requires MONGODB_URI and MONGODB_DB (no defaults). Optional DNS_SERVERS.

Copy semantics: users who copy the template get chapters and encounters at copy
time; the section text becomes a per-campaign guide readable only by the DM.
Re-importing updates the template only, never existing campaigns or guides.`;

interface Args {
  path?: string;
  apply: boolean;
  validateOnly: boolean;
  help: boolean;
}

function parseArgs(argv: string[]): Args {
  const args: Args = { apply: false, validateOnly: false, help: false };
  for (const a of argv) {
    if (a === "--apply") args.apply = true;
    else if (a === "--validate-only") args.validateOnly = true;
    else if (a === "--help" || a === "-h") args.help = true;
    else if (a.startsWith("-")) throw new UsageError(`Unknown option: ${a}`);
    else if (args.path === undefined) args.path = a;
    else throw new UsageError(`Unexpected extra argument: ${a}`);
  }
  if (args.help) return args;
  if (args.apply && args.validateOnly) {
    throw new UsageError("--apply and --validate-only cannot be combined");
  }
  if (args.path === undefined) throw new UsageError("Missing bundle path");
  return args;
}

async function resolveBundlePath(p: string): Promise<string> {
  try {
    if ((await fs.stat(p)).isDirectory()) return path.join(p, "adventure.json");
  } catch {
    /* fall through; readBundleFile reports the unreadable file */
  }
  return p;
}

function summarize(bundle: AdventureBundle, io: CliIo): void {
  const sections = bundle.chapters.reduce((n, c) => n + c.sections.length, 0);
  io.out(
    `Bundle "${bundle.name}" (${bundle.slug}): ${bundle.chapters.length} chapter(s), ${sections} section(s), ${bundle.monsters.length} new monster(s), ${bundle.encounters.length} encounter(s)`,
  );
}

function report(diff: PlanDiff, io: CliIo): void {
  for (const e of diff.entries) {
    const fields = e.fields?.length ? ` (fields: ${e.fields.join(", ")})` : "";
    io.out(`  ${e.action.padEnd(9)} ${e.collection}:${e.id} "${e.name}"${fields}`);
  }
  for (const id of diff.orphans) {
    io.out(`  warning   monsterTemplates:${id} is an orphan from an earlier import (kept, not deleted)`);
  }
}

export async function runCli(
  argv: string[],
  env: Record<string, string | undefined>,
  io: CliIo = defaultIo,
): Promise<number> {
  let args: Args;
  try {
    args = parseArgs(argv);
  } catch (error) {
    if (!(error instanceof UsageError)) throw error;
    io.err(`${error.message}\n${USAGE}`);
    return 1;
  }
  if (args.help) {
    io.out(HELP);
    return 0;
  }

  const loaded = await readBundleFile(await resolveBundlePath(args.path!));
  if (!loaded.ok) {
    io.err(["Bundle is invalid:", ...loaded.errors.map((e) => `  ${e}`)].join("\n"));
    return 1;
  }
  const { bundle } = loaded;
  if (args.validateOnly) {
    summarize(bundle, io);
    io.out("Bundle is valid. Library monster references were left unresolved (no database used).");
    return 0;
  }

  let mongo: { uri: string; db: string };
  try {
    mongo = requireMongoEnv(env);
    applyDnsServers(env);
  } catch (error) {
    if (!(error instanceof UsageError)) throw error;
    io.err(`${error.message}\n${USAGE}`);
    return 1;
  }
  printTarget(io, mongo.uri, mongo.db);

  // lib/db reads these at import time; make the validated values the ones it sees.
  process.env.MONGODB_URI = mongo.uri;
  process.env.MONGODB_DB = mongo.db;
  const { getDatabase } = await import("../db");
  const { loadGlobalMonsterTemplates } = await import("../storage/monsterTemplateRepo");
  const db = (await getDatabase()) as Db;
  const now = new Date();

  const planned = planAdventure(bundle, await loadGlobalMonsterTemplates(), now);
  if (!planned.ok) {
    io.err(["Cannot plan adventure:", ...planned.errors.map((e) => `  ${e}`)].join("\n"));
    return 1;
  }
  summarize(bundle, io);
  const diff = await diffPlan(planned.plan, db);
  report(diff, io);

  if (diff.collisions.length > 0 || diff.foreignMonsters.length > 0) {
    io.err(new CollisionError(diff.collisions, diff.foreignMonsters).message);
    return 1;
  }
  if (!args.apply) {
    io.out("Dry run: Nothing written. Re-run with --apply to write.");
    return 0;
  }

  try {
    const { written } = await applyPlan(planned.plan, db, diff, now);
    io.out(written.length ? `Wrote: ${written.join(", ")}` : "Nothing to write; everything is unchanged.");
    return 0;
  } catch (error) {
    if (error instanceof ApplyError) {
      io.err(
        `${error.message}\nAlready written: ${error.written.length ? error.written.join(", ") : "(none)"}\nRe-running --apply is safe.`,
      );
      return 1;
    }
    throw error;
  }
}

/* istanbul ignore next */
if (require.main === module) {
  runMain(() => runCli(process.argv.slice(2), process.env)).then((code) => {
    process.exit(code);
  });
}
