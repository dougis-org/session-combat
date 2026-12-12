'use client';

import { createContext, useContext } from 'react';

export interface HelpContextValue {
  isOpen: boolean;
  slug: string | null;
  anchor: string | null;
  feedbackOpen: boolean;
  openHelp: (slug?: string, anchor?: string) => void;
  closeHelp: () => void;
  openFeedback: () => void;
  /** Returns focus to the element that held it when the drawer opened (body if removed). */
  restoreFocus: () => void;
}

export const HelpContext = createContext<HelpContextValue | null>(null);

export function useHelp(): HelpContextValue {
  const ctx = useContext(HelpContext);
  if (!ctx) throw new Error('useHelp must be used within a HelpProvider');
  return ctx;
}

/** Like `useHelp`, but returns null outside a HelpProvider (for isolated component trees). */
export function useOptionalHelp(): HelpContextValue | null {
  return useContext(HelpContext);
}
