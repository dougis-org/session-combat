import { getDatabase } from "../db";
import { loadGlobalCampaignTemplateById } from "../storage/campaignTemplateRepo";
import {
  createCampaignGuideIfAbsent,
  loadCampaignGuide,
} from "../storage/campaignGuideRepo";
import {
  CampaignGuideValidationError,
  validateGuideChapters,
} from "../utils/campaignGuide";
import {
  buildBackportGuide,
  matchChapters,
  type ChapterKey,
  type SkipReason,
} from "../utils/guideBackport";
import type { CampaignTemplate } from "../types";
import {
  UsageError,
  applyDnsServers,
  defaultIo,
  printTarget,
  redactMongoUri,
  requireMongoEnv,
  runMain,
  type CliIo,
} from "./cliCommon";

const USAGE = `Usage: npm run backport:guides [-- [--apply] [--campaign <campaignId>] [--json]]
       npm run backport:guides -- --help`;

const HELP = `${USAGE}

Backports template chapter guides into existing template-based campaigns that
do not yet have a campaignGuides document. Default is a dry run; nothing is
written without --apply.

  --apply                 create missing campaignGuides documents (idempotent)
  --campaign <campaignId> inspect/backport a single campaign id
  --json                  print a single machine-readable JSON report to stdout
  --help                  show this help

Requires MONGODB_URI and MONGODB_DB (no defaults). Optional DNS_SERVERS.

Safety guarantees:
- Run once per environment (re-running is idempotent).
- Never overwrites an existing campaignGuides document.
- Never modifies campaigns, campaignTemplates, or any other collection.
- Output contains ids, counts, reason codes, and error messages only.`;

export interface CliArgs {
  apply: boolean;
  campaignId?: string;
  json: boolean;
  help: boolean;
}

export interface BackportedEntry {
  campaignId: string;
  chapters: number;
  sections: number;
}

export interface SkippedEntry {
  campaignId: string;
  reason: SkipReason;
}

export interface FailedEntry {
  campaignId: string;
  error: string;
}

export interface Report {
  mode: "dry-run" | "apply";
  scanned: number;
  backported: BackportedEntry[];
  skipped: SkippedEntry[];
  failed: FailedEntry[];
}

export function parseArgs(argv: string[]): CliArgs {
  const args: CliArgs = { apply: false, json: false, help: false };
  const flags: Record<string, () => void> = {
    "--apply": () => { args.apply = true; },
    "--json": () => { args.json = true; },
    "--help": () => { args.help = true; },
    "-h": () => { args.help = true; },
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (flags[arg]) {
      flags[arg]();
    } else if (arg === "--campaign") {
      const next = argv[++i];
      if (args.campaignId !== undefined) throw new UsageError("--campaign may only be specified once");
      if (!next || next.startsWith("-")) throw new UsageError("--campaign requires a <campaignId> value");
      args.campaignId = next;
    } else {
      throw new UsageError(
        arg.startsWith("-") ? `Unknown option: ${arg}` : `Unexpected positional argument: ${arg}`,
      );
    }
  }
  return args;
}

interface CampaignCandidate {
  id: string;
  templateId?: string;
  chapters?: ChapterKey[];
}

async function processCampaign(
  campaign: CampaignCandidate,
  apply: boolean,
  loadTemplate: (id: string) => Promise<CampaignTemplate | null>,
): Promise<
  | { status: "backported"; entry: BackportedEntry }
  | { status: "skipped"; reason: SkipReason }
> {
  const templateId = campaign.templateId?.trim();
  if (!templateId) return { status: "skipped", reason: "no-template" };
  if (await loadCampaignGuide(campaign.id)) return { status: "skipped", reason: "guide-exists" };

  const template = await loadTemplate(templateId);
  if (!template) return { status: "skipped", reason: "template-not-found" };
  if (!template.chapters.some((ch) => (ch.sections?.length ?? 0) > 0)) {
    return { status: "skipped", reason: "template-no-sections" };
  }

  const match = matchChapters(template.chapters, campaign.chapters ?? []);
  if (!match.ok) return { status: "skipped", reason: match.reason };

  const guide = buildBackportGuide(campaign.id, template.chapters, match.pairs);
  try {
    validateGuideChapters(guide.chapters);
  } catch (err) {
    if (err instanceof CampaignGuideValidationError) {
      return { status: "skipped", reason: "invalid-sections" };
    }
    throw err;
  }

  if (apply && !(await createCampaignGuideIfAbsent(guide))) {
    return { status: "skipped", reason: "guide-exists" };
  }

  return {
    status: "backported",
    entry: {
      campaignId: campaign.id,
      chapters: guide.chapters.length,
      sections: guide.chapters.reduce((sum, ch) => sum + ch.sections.length, 0),
    },
  };
}

export async function runBackport(opts: {
  apply: boolean;
  campaignId?: string;
}): Promise<Report> {
  const db = await getDatabase();
  const report: Report = {
    mode: opts.apply ? "apply" : "dry-run",
    scanned: 0,
    backported: [],
    skipped: [],
    failed: [],
  };

  const filter = opts.campaignId
    ? { id: opts.campaignId }
    : { templateId: { $exists: true, $ne: "" } };

  const cursor = db
    .collection<CampaignCandidate>("campaigns")
    .find(filter, {
      projection: {
        _id: 0,
        id: 1,
        templateId: 1,
        "chapters.id": 1,
        "chapters.title": 1,
        "chapters.order": 1,
      },
    })
    .sort({ id: 1 });

  const templateCache = new Map<string, CampaignTemplate | null>();
  const loadTemplate = async (id: string) => {
    if (!templateCache.has(id)) {
      templateCache.set(id, await loadGlobalCampaignTemplateById(id));
    }
    return templateCache.get(id) ?? null;
  };

  for await (const campaign of cursor) {
    report.scanned++;
    try {
      const outcome = await processCampaign(campaign, opts.apply, loadTemplate);
      if (outcome.status === "skipped") {
        report.skipped.push({ campaignId: campaign.id, reason: outcome.reason });
      } else {
        report.backported.push(outcome.entry);
      }
    } catch (error) {
      report.failed.push({
        campaignId: campaign.id,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  if (opts.campaignId && report.scanned === 0) {
    report.skipped.push({ campaignId: opts.campaignId, reason: "campaign-not-found" });
  }
  return report;
}

export function formatReport(report: Report): string {
  const modeLine =
    report.mode === "dry-run"
      ? "Mode: dry-run (nothing written; pass --apply to write)"
      : "Mode: apply";
  const label = report.mode === "apply" ? "created " : "backport";
  const lines: string[] = [
    modeLine,
    ...report.backported.map(
      (e) => `${label} ${e.campaignId} chapters=${e.chapters} sections=${e.sections}`,
    ),
    ...report.skipped.map((e) => `skip     ${e.campaignId} reason=${e.reason}`),
    ...report.failed.map((e) => `FAILED   ${e.campaignId} error=${e.error}`),
  ];

  const reasonCounts = new Map<SkipReason, number>();
  report.skipped.forEach((s) =>
    reasonCounts.set(s.reason, (reasonCounts.get(s.reason) ?? 0) + 1),
  );
  const breakdown = reasonCounts.size
    ? ` (${Array.from(reasonCounts.entries())
        .map(([r, c]) => `${r}=${c}`)
        .join(", ")})`
    : "";

  lines.push(
    `Summary: scanned=${report.scanned} backported=${report.backported.length} skipped=${report.skipped.length}${breakdown} failed=${report.failed.length}`,
  );
  return lines.join("\n");
}

export async function runCli(
  argv: string[],
  env: Record<string, string | undefined> = process.env,
  io: CliIo = defaultIo,
): Promise<number> {
  let args: CliArgs;
  let mongoEnv: { uri: string; db: string };
  try {
    args = parseArgs(argv);
    if (args.help) {
      io.out(HELP);
      return 0;
    }
    mongoEnv = requireMongoEnv(env);
    applyDnsServers(env);
  } catch (error) {
    if (error instanceof UsageError) {
      io.err(argv.length ? `${error.message}\n${USAGE}` : error.message);
      return 1;
    }
    throw error;
  }

  if (args.json) {
    io.err(`Target: ${redactMongoUri(mongoEnv.uri)}, database ${mongoEnv.db}`);
  } else {
    printTarget(io, mongoEnv.uri, mongoEnv.db);
  }

  const report = await runBackport({
    apply: args.apply,
    campaignId: args.campaignId,
  });

  io.out(args.json ? JSON.stringify(report, null, 2) : formatReport(report));
  const hasUnknown = report.skipped.some((s) => s.reason === "campaign-not-found");
  return report.failed.length > 0 || hasUnknown ? 1 : 0;
}

/* istanbul ignore next */
if (require.main === module) {
  runMain(() => runCli(process.argv.slice(2))).then((code) => process.exit(code));
}
