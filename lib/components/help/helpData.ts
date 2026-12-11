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
