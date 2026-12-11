'use client';

import React from 'react';
import type { HelpAnchorId, HelpTopicId } from '@/lib/help/topics';
import { useHelp } from './helpContext';

export interface InlineHelpLinkProps<T extends HelpTopicId> {
  topicId: T;
  anchor?: HelpAnchorId<T>;
  children: React.ReactNode;
}

/** Link-styled button that opens the Help drawer at a typed topic. Always rendered (not a hint). */
export function InlineHelpLink<T extends HelpTopicId>({
  topicId,
  anchor,
  children,
}: InlineHelpLinkProps<T>) {
  const { openHelp } = useHelp();
  return (
    <button
      type="button"
      onClick={() => openHelp(topicId, anchor)}
      className="text-blue-400 underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      {children}
    </button>
  );
}
