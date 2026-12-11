import React, { useEffect, useRef, useState } from 'react';
import { fetchHelpArticle, type HelpArticleContent } from './helpData';
import { HelpCenterLink } from './HelpCenterLink';
import { sanitizeHelpNodes } from './sanitizeHelpHtml';

export function HelpReader({
  slug,
  anchor,
  onBack,
  helpCenter,
  onNavigate,
}: {
  slug: string;
  anchor: string | null;
  onBack: () => void;
  helpCenter: boolean;
  onNavigate: () => void;
}) {
  const [state, setState] = useState<{ slug: string; article: HelpArticleContent | null } | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetchHelpArticle(slug).then((article) => {
      if (!cancelled) setState({ slug, article });
    });
    return () => { cancelled = true; };
  }, [slug]);

  const article = state?.slug === slug ? state.article : null;
  const settled = state?.slug === slug;

  // Server HTML is re-sanitized against the shared allowlist and mounted as nodes.
  useEffect(() => {
    if (!article || !bodyRef.current) return;
    bodyRef.current.replaceChildren(...sanitizeHelpNodes(article.html));
    // Links into the Help Center are inert until that route exists.
    if (!helpCenter) bodyRef.current.querySelectorAll('a[href^="/help/"]').forEach((a) => a.removeAttribute('href'));
    titleRef.current?.focus();
  }, [article, helpCenter]);

  useEffect(() => {
    if (!article || !anchor || !bodyRef.current) return;
    const target = Array.from(bodyRef.current.querySelectorAll('[id]')).find((el) => el.id === anchor);
    target?.scrollIntoView({ block: 'start' });
  }, [article, anchor]);

  return (
    <div>
      <button type="button" onClick={onBack} className="mb-3 text-sm text-blue-400 hover:underline">
        Back
      </button>
      {!settled && <p className="text-sm text-gray-400">Loading…</p>}
      {settled && !article && <p className="text-sm text-gray-300">Could not load this guide</p>}
      {article && (
        <article>
          <h3 ref={titleRef} tabIndex={-1} className="mb-2 text-lg font-semibold">{article.title}</h3>
          <div ref={bodyRef} className="prose prose-invert max-w-none text-sm" />
          <div className="mt-4">
            <HelpCenterLink label="Open full guide" href={`/help/${article.slug}`} enabled={helpCenter} onNavigate={onNavigate} />
          </div>
        </article>
      )}
    </div>
  );
}
