import { renderHelpMarkdown } from "@/lib/help/render";
import { HelpArticleMetaSchema, type HelpArticleMeta } from "@/lib/help/schema";

export interface RawArticle {
  file: string;
  data: unknown;
  body: string;
}

export interface ParsedArticle {
  file: string;
  meta: HelpArticleMeta;
  body: string;
  headingIds: string[];
}

export interface Violation {
  rule: string;
  file: string;
  value: string;
  message: string;
}

function violation(rule: string, file: string, value: string, detail: string): Violation {
  return { rule, file, value, message: `[${rule}] ${file}: ${detail} (${value})` };
}

export function formatViolations(violations: Violation[]): string {
  return violations.map((v) => v.message).join("\n");
}

/** Articles that pass the schema, with rendered heading ids. */
export function toParsed(articles: RawArticle[]): ParsedArticle[] {
  const out: ParsedArticle[] = [];
  for (const a of articles) {
    const res = HelpArticleMetaSchema.safeParse(a.data);
    if (!res.success) continue;
    out.push({
      file: a.file,
      meta: res.data,
      body: a.body,
      headingIds: renderHelpMarkdown(a.body).headings.map((h) => h.id),
    });
  }
  return out;
}

export function checkFrontmatter(articles: RawArticle[]): Violation[] {
  return articles.flatMap((a) => {
    const res = HelpArticleMetaSchema.safeParse(a.data);
    if (res.success) return [];
    return res.error.issues.map((i) => {
      const field = i.path.join(".") || "(root)";
      return violation("frontmatter", a.file, field, `${field}: ${i.message}`);
    });
  });
}

export function checkRelated(articles: ParsedArticle[]): Violation[] {
  const slugs = new Set(articles.map((a) => a.meta.slug));
  return articles.flatMap((a) =>
    a.meta.related
      .filter((r) => !slugs.has(r))
      .map((r) => violation("related", a.file, r, `related slug does not exist`)),
  );
}

/** Markdown link destinations only (`](/help/...)`), so external URLs and prose are ignored. */
const HELP_LINK = /\]\(\/help\/([a-z0-9-]+(?:\/[a-z0-9-]+)*)(?:#([A-Za-z0-9_-]+))?\)/g;

export function checkInternalLinks(articles: ParsedArticle[]): Violation[] {
  const bySlug = new Map(articles.map((a) => [a.meta.slug, a]));
  const out: Violation[] = [];
  for (const a of articles) {
    for (const m of a.body.matchAll(HELP_LINK)) {
      const [, slug, anchor] = m;
      const link = `/help/${slug}${anchor ? `#${anchor}` : ""}`;
      const target = bySlug.get(slug);
      if (!target) {
        out.push(violation("link", a.file, link, "link targets an unknown help article"));
        continue;
      }
      if (
        anchor &&
        !target.headingIds.includes(anchor) &&
        !Object.prototype.hasOwnProperty.call(target.meta.anchors ?? {}, anchor)
      ) {
        out.push(violation("link", a.file, link, "link anchor does not exist in target article"));
      }
    }
  }
  return out;
}

export function checkRoutes(articles: ParsedArticle[], appRoutes: string[]): Violation[] {
  const known = new Set(appRoutes);
  return articles.flatMap((a) =>
    a.meta.routes
      .filter((r) => !known.has(r))
      .map((r) => violation("route", a.file, r, "route pattern matches no app/ route")),
  );
}

/** GitHub-style callout markers such as `[!TIP]` are syntax, not prose. */
const CALLOUT_MARKER = /\[![A-Z]+\]/g;
const EMOJI = /\p{Extended_Pictographic}/u;

export function checkVoice(articles: ParsedArticle[]): Violation[] {
  const out: Violation[] = [];
  for (const a of articles) {
    const fields: [string, string][] = [
      ["title", a.meta.title],
      ["summary", a.meta.summary],
      ["body", a.body],
    ];
    for (const [k, v] of Object.entries(a.meta.anchors ?? {})) {
      fields.push([`anchors.${k}.title`, v.title], [`anchors.${k}.tip`, v.tip]);
    }
    for (const [name, text] of fields) {
      const emoji = text.match(EMOJI);
      if (emoji) out.push(violation("voice", a.file, emoji[0], `emoji in ${name}`));
      if (text.replace(CALLOUT_MARKER, "").includes("!")) {
        out.push(violation("voice", a.file, "!", `exclamation mark in ${name}`));
      }
    }
  }
  return out;
}

export function checkUniqueness(articles: ParsedArticle[]): Violation[] {
  const out: Violation[] = [];
  const slugs = new Map<string, ParsedArticle>();
  const orders = new Map<string, ParsedArticle>();
  for (const a of articles) {
    const prior = slugs.get(a.meta.slug);
    if (prior) {
      out.push(
        violation("uniqueness", a.file, a.meta.slug, `duplicate slug also in ${prior.file}`),
      );
    } else {
      slugs.set(a.meta.slug, a);
    }
    const key = `${a.meta.slug.split("/")[0]}:${a.meta.order}`;
    const first = orders.get(key);
    if (first && first.meta.slug !== a.meta.slug) {
      out.push(
        violation(
          "uniqueness",
          a.file,
          String(a.meta.order),
          `order shared by ${first.meta.slug} and ${a.meta.slug} in the same category`,
        ),
      );
    } else if (!first) {
      orders.set(key, a);
    }
  }
  return out;
}
