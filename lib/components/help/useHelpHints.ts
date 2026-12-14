'use client';

import { useCallback, useEffect, useRef } from 'react';
import {
  HELP_DISMISSED_TIPS_MAX,
  HELP_TIP_ID_PATTERN,
} from '@/lib/preferences/schema';
import { usePreferences } from '@/lib/preferences/usePreferences';

/**
 * Inline-hint preferences plus the dismissal rules shared by HelpTip and /profile.
 * Lists are only ever replaced (spread/slice), never mutated: the default list is frozen.
 */
export function useHelpHints() {
  const { preferences, setPreference, ready } = usePreferences();
  const { showInlineHints, dismissedTips } = preferences.help;

  // `setPreference` takes a whole value, so back-to-back dismissals before a re-render
  // must build on the latest write rather than the (stale) rendered list.
  const latest = useRef<readonly string[]>(dismissedTips);
  useEffect(() => {
    latest.current = dismissedTips;
  }, [dismissedTips]);

  const dismissTip = useCallback(
    (id: string) => {
      if (!HELP_TIP_ID_PATTERN.test(id) || latest.current.includes(id)) return;
      const kept =
        latest.current.length >= HELP_DISMISSED_TIPS_MAX
          ? latest.current.slice(latest.current.length - HELP_DISMISSED_TIPS_MAX + 1)
          : latest.current;
      const next = [...kept, id];
      latest.current = next;
      setPreference('help.dismissedTips', next);
    },
    [setPreference],
  );

  const resetDismissed = useCallback(() => {
    latest.current = [];
    setPreference('help.dismissedTips', []);
  }, [setPreference]);

  const isDismissed = useCallback((id: string) => dismissedTips.includes(id), [dismissedTips]);

  return { ready, showInlineHints, dismissedTips, isDismissed, dismissTip, resetDismissed };
}
