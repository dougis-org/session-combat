'use client';

import React from 'react';
import type { HelpAnchorId, HelpTopicId } from '@/lib/help/topics';
import { useOptionalHelp } from './helpContext';
import { useHelpHints } from './useHelpHints';

export interface EmptyStateGuideProps<T extends HelpTopicId> {
  title: string;
  body: string;
  /** Primary action; always rendered, regardless of the inline-hints preference. */
  cta: React.ReactNode;
  topicId: T;
  anchor?: HelpAnchorId<T>;
}

/**
 * Empty-state message with a CTA and, when hints are on and a HelpProvider is present,
 * a "How this works" help trigger.
 */
export function EmptyStateGuide<T extends HelpTopicId>({
  title,
  body,
  cta,
  topicId,
  anchor,
}: EmptyStateGuideProps<T>) {
  const help = useOptionalHelp();
  const { ready, showInlineHints } = useHelpHints();
  return (
    <div className="rounded-lg border border-gray-800 p-6 text-center">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-1 text-gray-400">{body}</p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        {cta}
        {help && ready && showInlineHints && (
          <button
            type="button"
            onClick={() => help.openHelp(topicId, anchor)}
            className="text-sm text-blue-400 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            How this works
          </button>
        )}
      </div>
    </div>
  );
}
