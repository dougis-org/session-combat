/**
 * Single adapter between the help drawer and the #897/#898 help modules.
 * Components import only from here so contract drift is a one-file fix.
 */
import { createHelpSearch } from '@/lib/help/search';
import type { HelpSearchEntry } from '@/lib/help/types';

export { resolveContextualHelp } from '@/lib/help/routeContext';
export type { HelpSearchEntry, HelpSearchRole } from '@/lib/help/types';

/** True once the `/help` Help Center route (#899) exists; gates every link to it. */
export const helpCenterAvailable = false;

export interface HelpArticleContent {
  slug: string;
  title: string;
  html: string;
  headings: { id: string; text: string; level: number }[];
}

export interface HelpSearchData {
  index: HelpSearchEntry[];
  search: ReturnType<typeof createHelpSearch>;
}

let searchPromise: Promise<HelpSearchData> | null = null;

/** Loads the client-safe index once per page session and builds Fuse once. */
export function loadHelpSearch(): Promise<HelpSearchData> {
  if (!searchPromise) {
    searchPromise = fetch('/api/help/index')
      .then((res) => {
        if (!res.ok) throw new Error(`help index ${res.status}`);
        return res.json() as Promise<HelpSearchEntry[]>;
      })
      .then((index) => ({ index, search: createHelpSearch(index) }))
      .catch((err) => {
        searchPromise = null;
        throw err;
      });
  }
  return searchPromise;
}

/** Fetches rendered article content; resolves null for any failure or unknown slug. */
export async function fetchHelpArticle(slug: string): Promise<HelpArticleContent | null> {
  try {
    const res = await fetch(`/api/help/articles/${slug.split('/').map(encodeURIComponent).join('/')}`);
    if (!res.ok) return null;
    if (!(res.headers?.get('content-type') ?? 'application/json').includes('application/json')) return null;
    return (await res.json()) as HelpArticleContent;
  } catch {
    return null;
  }
}
