/**
 * Server-only help content registry. Do not import from client components:
 * it pulls in fs, gray-matter and the unified pipeline. Use ./search for
 * client-side search over `getSearchIndex()` output.
 */
import fs from "fs";
import matter from "gray-matter";
import path from "path";
import { renderHelpMarkdown, type HelpHeading } from "./render";
import {
  HelpArticleMetaSchema,
  type HelpAnchor,
  type HelpArticleMeta,
} from "./schema";
import type { HelpSearchEntry } from "./types";

export interface HelpArticle extends HelpArticleMeta {
  body: string;
  html: string;
  headings: HelpHeading[];
  filePath: string;
}

export const DEFAULT_HELP_ROOT = path.join(process.cwd(), "content", "help");

const cache = new Map<string, HelpArticle[]>();

export function clearHelpRegistryCache(): void {
  cache.clear();
}

/**
 * Markdown files under `root`. The root is a trusted, server-side constant (or a
 * test fixture); every match is additionally checked to resolve inside it, so a
 * symlink cannot lead the loader outside the content tree.
 */
function listMarkdown(realRoot: string): string[] {
  // nosemgrep: detect-non-literal-fs-filename -- realRoot is a trusted server-side constant (or test fixture) and each match is re-checked below
  return fs
    .globSync("**/*.md", { cwd: realRoot })
    .sort()
    // nosemgrep: detect-non-literal-fs-filename, path-join-resolve-traversal -- rel comes from globbing realRoot; the result is re-checked against realRoot below
    .map((rel) => fs.realpathSync(path.join(realRoot, rel)))
    .filter((real) => real.startsWith(realRoot + path.sep));
}

function relSlug(root: string, file: string): string {
  return path
    .relative(root, file)
    .split(path.sep)
    .join("/")
    .replace(/\.md$/, "");
}

function loadArticles(configuredRoot: string): HelpArticle[] {
  // nosemgrep: detect-non-literal-fs-filename -- configuredRoot is a trusted server-side constant or test fixture, never request input
  const root = fs.realpathSync(configuredRoot);
  const loaded: HelpArticle[] = [];
  for (const file of listMarkdown(root)) {
    // nosemgrep: detect-non-literal-fs-filename -- file was verified to resolve strictly under the content root in listMarkdown
    const parsed = matter(fs.readFileSync(file, "utf8"));
    const res = HelpArticleMetaSchema.safeParse(parsed.data);
    if (!res.success) {
      const detail = res.error.issues
        .map((i) => `${i.path.join(".") || "(root)"}: ${i.message}`)
        .join("; ");
      throw new Error(`Invalid help frontmatter in ${file}: ${detail}`);
    }
    const body = parsed.content;
    const { html, headings } = renderHelpMarkdown(body);
    loaded.push({ ...res.data, body, html, headings, filePath: file });
  }

  const seen = new Map<string, string>();
  for (const a of loaded) {
    const prior = seen.get(a.slug);
    if (prior) {
      throw new Error(
        `Duplicate help slug "${a.slug}" in ${prior} and ${a.filePath}`,
      );
    }
    seen.set(a.slug, a.filePath);
  }

  for (const a of loaded) {
    const expected = relSlug(root, a.filePath);
    if (a.slug !== expected) {
      throw new Error(
        `Help slug mismatch in ${a.filePath}: declared "${a.slug}" but path implies "${expected}"`,
      );
    }
  }

  for (const a of loaded) {
    for (const rel of a.related) {
      if (!seen.has(rel)) {
        throw new Error(
          `Help article "${a.slug}" (${a.filePath}) relates to unknown slug "${rel}"`,
        );
      }
    }
  }

  return loaded.sort(
    (x, y) => x.order - y.order || x.slug.localeCompare(y.slug),
  );
}

export function getAllArticles(root: string = DEFAULT_HELP_ROOT): HelpArticle[] {
  let articles = cache.get(root);
  if (!articles) {
    articles = loadArticles(root);
    cache.set(root, articles);
  }
  return articles;
}

export function getArticleBySlug(
  slug: string,
  root: string = DEFAULT_HELP_ROOT,
): HelpArticle | undefined {
  return getAllArticles(root).find((a) => a.slug === slug);
}

export function getArticlesByRole(
  role: HelpArticleMeta["roles"][number],
  root: string = DEFAULT_HELP_ROOT,
): HelpArticle[] {
  return getAllArticles(root).filter(
    (a) => a.roles.includes(role) || a.roles.includes("shared"),
  );
}

export function getAnchorSummary(
  slug: string,
  anchorId: string,
  root: string = DEFAULT_HELP_ROOT,
): HelpAnchor | undefined {
  const anchors = getArticleBySlug(slug, root)?.anchors;
  return anchors && Object.prototype.hasOwnProperty.call(anchors, anchorId)
    ? anchors[anchorId]
    : undefined;
}

export function getSearchIndex(
  root: string = DEFAULT_HELP_ROOT,
): HelpSearchEntry[] {
  return getAllArticles(root).map((a) => ({
    slug: a.slug,
    title: a.title,
    summary: a.summary,
    headings: a.headings.map((h) => h.text),
    keywords: a.keywords,
    roles: a.roles,
    routes: a.routes,
  }));
}
