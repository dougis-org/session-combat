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
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === "--apply") {
      args.apply = true;
    } else if (token === "--json") {
      args.json = true;
    } else if (token === "--help" || token === "-h") {
      args.help = true;
    } else if (token === "--campaign") {
      if (args.campaignId !== undefined) {
        throw new UsageError("--campaign may only be specified once");
      }
      const next = argv[i + 1];
      if (!next || next.startsWith("-")) {
        throw new UsageError("--campaign requires a <campaignId> value");
      }
      args.campaignId = next;
      i++;
    } else if (token.startsWith("-")) {
      throw new UsageError(`Unknown option: ${token}`);
    } else {
      throw new UsageError(`Unexpected positional argument: ${token}`);
    }
  }
  return args;
}

interface CampaignCandidate {
  id: string;
  templateId?: string;
  chapters?: ChapterKey[];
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

  const loadTemplateCached = async (
    templateId: string,
  ): Promise<CampaignTemplate | null> => {
    if (templateCache.has(templateId)) {
      return templateCache.get(templateId) ?? null;
    }
    const tpl = await loadGlobalCampaignTemplateById(templateId);
    templateCache.set(templateId, tpl);
    return tpl;
  };

  for await (const campaign of cursor) {
    report.scanned++;
    const campaignId = campaign.id;

    try {
      if (!campaign.templateId || campaign.templateId.trim() === "") {
        report.skipped.push({ campaignId, reason: "no-template" });
        continue;
      }

      const existingGuide = await loadCampaignGuide(campaignId);
      if (existingGuide !== null) {
        report.skipped.push({ campaignId, reason: "guide-exists" });
        continue;
      }

      const template = await loadTemplateCached(campaign.templateId);
      if (!template) {
        report.skipped.push({ campaignId, reason: "template-not-found" });
        continue;
      }

      const hasSections = template.chapters.some(
        (ch) => Array.isArray(ch.sections) && ch.sections.length > 0,
      );
      if (!hasSections) {
        report.skipped.push({ campaignId, reason: "template-no-sections" });
        continue;
      }

      const match = matchChapters(template.chapters, campaign.chapters ?? []);
      if (!match.ok) {
        report.skipped.push({ campaignId, reason: match.reason });
        continue;
      }

      const guide = buildBackportGuide(campaignId, template.chapters, match.pairs);
      try {
        validateGuideChapters(guide.chapters);
      } catch (err) {
        if (err instanceof CampaignGuideValidationError) {
          report.skipped.push({ campaignId, reason: "invalid-sections" });
          continue;
        }
        throw err;
      }

      if (opts.apply) {
        const created = await createCampaignGuideIfAbsent(guide);
        if (!created) {
          report.skipped.push({ campaignId, reason: "guide-exists" });
          continue;
        }
      }

      const sectionCount = guide.chapters.reduce(
        (sum, ch) => sum + ch.sections.length,
        0,
      );
      report.backported.push({
        campaignId,
        chapters: guide.chapters.length,
        sections: sectionCount,
      });
    } catch (error) {
      report.failed.push({
        campaignId,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  if (opts.campaignId && report.scanned === 0) {
    report.skipped.push({
      campaignId: opts.campaignId,
      reason: "campaign-not-found",
    });
  }

  return report;
}

export function formatReport(report: Report): string {
  const lines: string[] = [];
  if (report.mode === "dry-run") {
    lines.push("Mode: dry-run (nothing written; pass --apply to write)");
  } else {
    lines.push("Mode: apply");
  }

  const actionLabel = report.mode === "apply" ? "created " : "backport";
  for (const entry of report.backported) {
    lines.push(
      `${actionLabel} ${entry.campaignId} chapters=${entry.chapters} sections=${entry.sections}`,
    );
  }
  for (const entry of report.skipped) {
    lines.push(`skip     ${entry.campaignId} reason=${entry.reason}`);
  }
  for (const entry of report.failed) {
    lines.push(`FAILED   ${entry.campaignId} error=${entry.error}`);
  }

  const reasonCounts = new Map<SkipReason, number>();
  for (const s of report.skipped) {
    reasonCounts.set(s.reason, (reasonCounts.get(s.reason) ?? 0) + 1);
  }
  const breakdown =
    reasonCounts.size > 0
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
  try {
    args = parseArgs(argv);
  } catch (error) {
    if (error instanceof UsageError) {
      io.err(`${error.message}\n${USAGE}`);
      return 1;
    }
    throw error;
  }

  if (args.help) {
    io.out(HELP);
    return 0;
  }

  let mongoEnv: { uri: string; db: string };
  try {
    mongoEnv = requireMongoEnv(env);
    applyDnsServers(env);
  } catch (error) {
    if (error instanceof UsageError) {
      io.err(error.message);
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

  if (args.json) {
    io.out(JSON.stringify(report, null, 2));
  } else {
    io.out(formatReport(report));
  }

  const hasUnknownCampaign = report.skipped.some(
    (s) => s.reason === "campaign-not-found",
  );
  return report.failed.length > 0 || hasUnknownCampaign ? 1 : 0;
}

/* istanbul ignore next */
if (require.main === module) {
  runMain(() => runCli(process.argv.slice(2))).then((code) => process.exit(code));
}
