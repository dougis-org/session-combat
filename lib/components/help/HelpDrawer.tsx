'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Dialog } from 'radix-ui';
import { X } from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';
import { useIsDM } from '@/lib/hooks/useIsDM';
import { useHelp } from './helpContext';
import {
  fetchHelpArticle,
  helpCenterAvailable,
  loadHelpSearch,
  resolveContextualHelp,
  type HelpArticleContent,
  type HelpSearchData,
  type HelpSearchEntry,
  type HelpSearchRole,
} from './helpData';
import { sanitizeHelpHtml } from './sanitizeHelpHtml';
import { SHORTCUT_GROUPS } from './shortcuts';

const PILLS: { value: HelpSearchRole; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'dm', label: 'DM' },
  { value: 'player', label: 'Player' },
];

const CAMPAIGN_PATH = /^\/campaigns\/([^/?#]+)/;

function campaignIdFromPath(pathname: string | null): string | null {
  const match = pathname ? CAMPAIGN_PATH.exec(pathname) : null;
  return match ? decodeURIComponent(match[1]) : null;
}

function matchesRole(entry: HelpSearchEntry, role: HelpSearchRole): boolean {
  return role === 'all' || entry.roles.includes(role) || entry.roles.includes('shared');
}

export function HelpDrawer() {
  const { isOpen, slug, anchor, closeHelp, restoreFocus } = useHelp();
  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => { if (!open) closeHelp(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50" />
        <Dialog.Content
          aria-modal="true"
          aria-describedby={undefined}
          onEscapeKeyDown={(event) => {
            // Prevent the bubbling CampaignChat dock Escape handler from also firing.
            event.preventDefault();
            closeHelp();
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            restoreFocus();
          }}
          className="fixed inset-y-0 right-0 z-50 flex w-full flex-col border-l border-gray-700 bg-gray-900 text-white shadow-xl sm:w-[420px]"
        >
          <div className="flex items-center justify-between border-b border-gray-700 px-4 py-3">
            <Dialog.Title className="text-lg font-semibold">Help</Dialog.Title>
            <Dialog.Close
              aria-label="Close help"
              className="rounded p-1 text-gray-400 hover:text-white"
            >
              <X aria-hidden="true" size={18} />
            </Dialog.Close>
          </div>
          <DrawerBody key={`${slug ?? ''}#${anchor ?? ''}`} initialSlug={slug} initialAnchor={anchor} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

interface BodyProps {
  initialSlug: string | null;
  initialAnchor: string | null;
}

/** Role is resolved only on campaign paths, and only while the drawer is open. */
function DrawerBody(props: BodyProps) {
  const pathname = usePathname() ?? '/';
  const campaignId = campaignIdFromPath(pathname);
  return campaignId ? (
    <CampaignDrawerBody {...props} pathname={pathname} campaignId={campaignId} />
  ) : (
    <DrawerPanels {...props} pathname={pathname} inCampaign={false} isDM={false} roleStatus="ready" />
  );
}

function CampaignDrawerBody(props: BodyProps & { pathname: string; campaignId: string }) {
  const [attempt, setAttempt] = useState(0);
  return (
    <CampaignRoleResolver
      key={attempt}
      {...props}
      onRetry={() => setAttempt((n) => n + 1)}
    />
  );
}

function CampaignRoleResolver(
  props: BodyProps & { pathname: string; campaignId: string; onRetry: () => void },
) {
  const { onRetry, ...rest } = props;
  const { isDM, loading, error } = useIsDM(props.campaignId);
  const roleStatus: RoleStatus = loading ? 'loading' : error ? 'error' : 'ready';
  return <DrawerPanels {...rest} inCampaign isDM={isDM} roleStatus={roleStatus} onRetryRole={onRetry} />;
}

type RoleStatus = 'loading' | 'error' | 'ready';

type Tab = 'guides' | 'shortcuts';

function DrawerPanels({
  initialSlug,
  initialAnchor,
  pathname,
  inCampaign,
  isDM,
  roleStatus,
  onRetryRole,
}: BodyProps & {
  pathname: string;
  inCampaign: boolean;
  isDM: boolean;
  roleStatus: RoleStatus;
  onRetryRole?: () => void;
}) {
  const { user } = useAuth();
  const isAdmin = Boolean(user?.isAdmin);
  const { openFeedback, closeHelp } = useHelp();
  const [tab, setTab] = useState<Tab>('guides');
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<HelpSearchRole | null>(null);
  const [reader, setReader] = useState<{ slug: string; anchor: string | null } | null>(
    initialSlug ? { slug: initialSlug, anchor: initialAnchor } : null,
  );
  const [data, setData] = useState<HelpSearchData | null>(null);
  const [dataFailed, setDataFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadHelpSearch().then(
      (loaded) => { if (!cancelled) setData(loaded); },
      () => { if (!cancelled) setDataFailed(true); },
    );
    return () => { cancelled = true; };
  }, []);

  // Role-based defaults apply only once the role has actually resolved.
  const roleReady = roleStatus === 'ready';
  const role: HelpSearchRole = picked ?? (roleReady ? (isDM ? 'dm' : inCampaign ? 'player' : 'all') : 'all');

  const contextual = useMemo(() => {
    if (!data || !roleReady) return [];
    const articles = data.index.map((entry, order) => ({ ...entry, order }));
    const { primary, secondary } = resolveContextualHelp(pathname, { isDM, isAdmin }, articles);
    return [primary, ...secondary].filter((a): a is NonNullable<typeof a> => a !== null);
  }, [data, roleReady, pathname, isDM, isAdmin]);

  const trimmed = query.trim();
  const listed = useMemo(() => {
    if (!data) return [];
    return trimmed
      ? data.search(trimmed, role)
      : data.index.filter((entry) => matchesRole(entry, role));
  }, [data, trimmed, role]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({ guides: null, shortcuts: null });
  const readerSlug = reader?.slug ?? null;
  const readerAnchor = reader?.anchor ?? null;

  // Start at the top on tab / article changes; an explicit anchor scrolls itself in Reader.
  useEffect(() => {
    if (readerSlug && readerAnchor && tab === 'guides') return;
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [tab, readerSlug, readerAnchor]);

  const onTabKeyDown = (event: React.KeyboardEvent, current: Tab) => {
    const order: Tab[] = ['guides', 'shortcuts'];
    const idx = order.indexOf(current);
    let next: Tab | null = null;
    if (event.key === 'ArrowRight') next = order[(idx + 1) % order.length];
    else if (event.key === 'ArrowLeft') next = order[(idx - 1 + order.length) % order.length];
    else if (event.key === 'Home') next = order[0];
    else if (event.key === 'End') next = order[order.length - 1];
    if (!next) return;
    event.preventDefault();
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  const openArticle = (articleSlug: string) => setReader({ slug: articleSlug, anchor: null });

  return (
    <>
      <div role="tablist" aria-label="Help sections" className="flex gap-2 border-b border-gray-700 px-4 pt-2">
        {(['guides', 'shortcuts'] as const).map((id) => (
          <button
            key={id}
            ref={(el) => { tabRefs.current[id] = el; }}
            id={`help-tab-${id}`}
            type="button"
            role="tab"
            aria-selected={tab === id}
            aria-controls="help-tabpanel"
            tabIndex={tab === id ? 0 : -1}
            onClick={() => setTab(id)}
            onKeyDown={(e) => onTabKeyDown(e, id)}
            className={`px-3 py-2 text-sm ${tab === id ? 'border-b-2 border-blue-400 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            {id === 'guides' ? 'Guides' : 'Shortcuts'}
          </button>
        ))}
      </div>

      <div ref={scrollRef} id="help-tabpanel" aria-labelledby={`help-tab-${tab}`} data-testid="help-scroll-region" role="tabpanel" className="min-h-0 flex-1 overflow-y-auto p-4">
        {tab === 'shortcuts' ? (
          <ShortcutsPanel />
        ) : reader ? (
          <Reader
            slug={reader.slug}
            anchor={reader.anchor}
            onBack={() => setReader(null)}
            helpCenter={helpCenterAvailable}
            onNavigate={closeHelp}
          />
        ) : (
          <div className="space-y-4">
            <input
              type="search"
              role="searchbox"
              aria-label="Search guides"
              placeholder="Search guides"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded border border-gray-600 bg-gray-800 px-3 py-2 text-sm text-white"
            />
            <div className="flex gap-2">
              {PILLS.map((pill) => (
                <button
                  key={pill.value}
                  type="button"
                  aria-pressed={role === pill.value}
                  onClick={() => setPicked(pill.value)}
                  className={`rounded-full px-3 py-1 text-xs ${role === pill.value ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
            {dataFailed && <p className="text-sm text-red-400">Could not load guides.</p>}
            {roleStatus === 'loading' && <p className="text-sm text-gray-400">Checking your role…</p>}
            {roleStatus === 'error' && (
              <p className="text-sm text-red-400">
                Could not determine your role.{' '}
                <button type="button" onClick={onRetryRole} className="underline">
                  Retry
                </button>
              </p>
            )}
            {!trimmed && contextual.length > 0 && (
              <section aria-labelledby="help-for-this-page">
                <h3 id="help-for-this-page" className="mb-2 text-sm font-semibold text-gray-300">
                  For This Page
                </h3>
                <ArticleList entries={contextual} onOpen={openArticle} />
              </section>
            )}
            {trimmed && listed.length === 0 && data ? (
              <p className="text-sm text-gray-400">No guides match “{trimmed}”</p>
            ) : (
              listed.length > 0 && (
                <section aria-label={trimmed ? 'Search results' : 'All guides'}>
                  {!trimmed && <h3 className="mb-2 text-sm font-semibold text-gray-300">All guides</h3>}
                  <ArticleList entries={listed} onOpen={openArticle} />
                </section>
              )
            )}
          </div>
        )}
      </div>

      <div data-testid="help-footer" className="flex items-center justify-between gap-2 border-t border-gray-700 px-4 py-3 text-sm">
        <HelpCenterLink label="Open Help Center" href="/help" enabled={helpCenterAvailable} onNavigate={closeHelp} />
        <button
          type="button"
          onClick={openFeedback}
          className="rounded bg-gray-700 px-3 py-1.5 text-white hover:bg-gray-600"
        >
          Send Feedback / Report Bug
        </button>
      </div>
    </>
  );
}

function ArticleList({
  entries,
  onOpen,
}: {
  entries: HelpSearchEntry[];
  onOpen: (slug: string) => void;
}) {
  return (
    <ul className="space-y-1">
      {entries.map((entry) => (
        <li key={entry.slug}>
          <button
            type="button"
            onClick={() => onOpen(entry.slug)}
            className="w-full rounded px-2 py-2 text-left hover:bg-gray-800"
          >
            <span className="block text-sm font-medium text-white">{entry.title}</span>
            <span className="block text-xs text-gray-400">{entry.summary}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function HelpCenterLink({
  label,
  href,
  enabled,
  onNavigate,
}: {
  label: string;
  href: string;
  enabled: boolean;
  onNavigate: () => void;
}) {
  if (enabled) {
    return (
      <Link href={href} onClick={onNavigate} className="text-blue-400 hover:underline">
        {label}
      </Link>
    );
  }
  return (
    <button
      type="button"
      aria-disabled="true"
      onClick={(e) => e.preventDefault()}
      className="cursor-not-allowed text-gray-500"
    >
      {label}
    </button>
  );
}

function Reader({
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

  useEffect(() => {
    let cancelled = false;
    fetchHelpArticle(slug).then((article) => {
      if (!cancelled) setState({ slug, article });
    });
    return () => { cancelled = true; };
  }, [slug]);

  const article = state?.slug === slug ? state.article : null;
  const settled = state?.slug === slug;
  const safeHtml = useMemo(() => (article ? sanitizeHelpHtml(article.html) : ''), [article]);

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
          <h3 className="mb-2 text-lg font-semibold">{article.title}</h3>
          {/* server-sanitized (rehype-sanitize) and re-sanitized client-side with the same allowlist */}
          <div
            ref={bodyRef}
            className="prose prose-invert max-w-none text-sm"
            dangerouslySetInnerHTML={{ __html: safeHtml }}
          />
          <div className="mt-4">
            <HelpCenterLink label="Open full guide" href={`/help/${article.slug}`} enabled={helpCenter} onNavigate={onNavigate} />
          </div>
        </article>
      )}
    </div>
  );
}

function ShortcutsPanel() {
  return (
    <div className="space-y-4">
      {SHORTCUT_GROUPS.map((group) => (
        <section key={group.title}>
          <h3 className="mb-2 text-sm font-semibold text-gray-300">{group.title}</h3>
          <dl className="space-y-1">
            {group.entries.map((entry) => (
              <div key={entry.keys + entry.action} className="flex items-center justify-between text-sm">
                <dt className="text-gray-300">{entry.action}</dt>
                <dd>
                  <kbd className="rounded bg-gray-800 px-2 py-0.5 font-mono text-xs" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
                    {entry.keys}
                  </kbd>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
