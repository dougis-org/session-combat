import { NextRequest, NextResponse } from "next/server";
import { getArticleBySlug } from "@/lib/help/registry";
import { HELP_SLUG_PATTERN } from "@/lib/help/schema";

const NOT_FOUND = { error: "Not found" };

/**
 * Read-only article content for the help drawer. The slug is validated against
 * the slug grammar and then looked up in the registry allowlist; no request
 * input ever reaches the filesystem. `html` is the sanitized output of the
 * registry's rehype-sanitize pipeline.
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string[] }> },
) {
  const { slug: parts } = await params;
  const slug = Array.isArray(parts) ? parts.join("/") : "";
  if (!HELP_SLUG_PATTERN.test(slug)) {
    return NextResponse.json(NOT_FOUND, { status: 404 });
  }
  try {
    const article = getArticleBySlug(slug);
    if (!article) return NextResponse.json(NOT_FOUND, { status: 404 });
    return NextResponse.json({
      slug: article.slug,
      title: article.title,
      html: article.html,
      headings: article.headings,
    });
  } catch (error) {
    console.error("help article route failed", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
