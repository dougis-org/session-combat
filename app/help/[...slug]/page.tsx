import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FeedbackTrigger } from "@/lib/components/help/FeedbackTrigger";
import { HelpToc } from "@/lib/components/help/HelpToc";
import { RelatedGuides } from "@/lib/components/help/RelatedGuides";
import { RoleBadge } from "@/lib/components/help/RoleBadge";
import { WorkflowStepper } from "@/lib/components/help/WorkflowStepper";
import {
  getRelatedArticles,
  getWorkflowNeighbors,
  isPublic,
} from "@/lib/help/navigation";
import { getAllArticles, getArticleBySlug } from "@/lib/help/registry";

export const dynamicParams = false;

type RouteParams = { params: Promise<{ slug: string[] }> };

export function generateStaticParams(): { slug: string[] }[] {
  return getAllArticles()
    .filter(isPublic)
    .map((a) => ({ slug: a.slug.split("/") }));
}

async function resolveArticle({ params }: RouteParams) {
  const { slug } = await params;
  const article = getArticleBySlug(slug.join("/"));
  return article && isPublic(article) ? article : undefined;
}

export async function generateMetadata(props: RouteParams): Promise<Metadata> {
  const article = await resolveArticle(props);
  if (!article) return { title: "Help Center | Session Combat" };
  return {
    title: `${article.title} | Help | Session Combat`,
    description: article.summary,
  };
}

export default async function HelpArticlePage(props: RouteParams) {
  const article = await resolveArticle(props);
  if (!article) notFound();

  const all = getAllArticles();
  const { prev, next } = getWorkflowNeighbors(all, article.slug);
  const related = getRelatedArticles(all, article);

  return (
    <div className="flex gap-8">
      <article className="min-w-0 max-w-3xl flex-1">
        <header className="mb-6 space-y-2">
          <h1 className="text-3xl font-bold text-white">{article.title}</h1>
          <RoleBadge roles={article.roles} />
        </header>
        <details className="mb-6 rounded border border-gray-800 bg-gray-900 p-3 xl:hidden">
          <summary className="cursor-pointer text-sm font-semibold text-gray-200">
            On this page
          </summary>
          <div className="mt-3">
            <HelpToc headings={article.headings} />
          </div>
        </details>
        {/* nosemgrep: react-dangerouslysetinnerhtml, react-dangerouslysetinnerhtml-non-constant -- article.html is rendered by renderHelpMarkdown (rehype-sanitize allowlist, see registry.test "sanitizes malicious markup") from repo-owned content */}
        <div className="help-article space-y-4 text-gray-200" dangerouslySetInnerHTML={{ __html: article.html }} />
        <WorkflowStepper prev={prev} next={next} />
        <RelatedGuides articles={related} />
        <div className="mt-10">
          <FeedbackTrigger />
        </div>
      </article>
      <div className="hidden w-56 shrink-0 xl:block">
        <div className="sticky top-4">
          <HelpToc headings={article.headings} />
        </div>
      </div>
    </div>
  );
}
