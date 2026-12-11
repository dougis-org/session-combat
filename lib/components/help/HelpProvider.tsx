'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FeedbackModal } from '@/lib/components/FeedbackModal';
import { HelpDrawer } from './HelpDrawer';
import { HelpContext, useHelp, type HelpContextValue } from './helpContext';
import { isEditableTarget, isOtherModalOpen } from './shortcuts';

export { useHelp };

/**
 * Hosts the help drawer and the feedback modal for the whole app. Children are
 * rendered as a sibling of the overlays, so page content never remounts.
 */
export function HelpProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [slug, setSlug] = useState<string | null>(null);
  const [anchor, setAnchor] = useState<string | null>(null);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const feedbackOpenRef = useRef(false);

  const openHelp = useCallback((nextSlug?: string, nextAnchor?: string) => {
    if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
      returnFocusRef.current = document.activeElement;
    }
    setSlug(nextSlug ?? null);
    setAnchor(nextAnchor ?? null);
    setIsOpen(true);
  }, []);

  const closeHelp = useCallback(() => {
    setIsOpen(false);
    setSlug(null);
    setAnchor(null);
  }, []);

  const restoreFocusNow = useCallback(() => {
    const target = returnFocusRef.current;
    returnFocusRef.current = null;
    (target && target.isConnected ? target : document.body).focus();
  }, []);

  const openFeedback = useCallback(() => {
    feedbackOpenRef.current = true;
    closeHelp();
    setFeedbackOpen(true);
  }, [closeHelp]);

  const closeFeedback = useCallback(() => {
    feedbackOpenRef.current = false;
    setFeedbackOpen(false);
    // Return focus to the original trigger only after feedback closes.
    requestAnimationFrame(() => restoreFocusNow());
  }, [restoreFocusNow]);

  // The feedback handoff keeps the saved target; the drawer must not consume it.
  const restoreFocus = useCallback(() => {
    if (feedbackOpenRef.current) return;
    restoreFocusNow();
  }, [restoreFocusNow]);

  useEffect(() => {
    if (isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '?' || event.repeat) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (isEditableTarget(event.target) || isOtherModalOpen()) return;
      event.preventDefault();
      openHelp();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, openHelp]);

  const value = useMemo<HelpContextValue>(
    () => ({ isOpen, slug, anchor, feedbackOpen, openHelp, closeHelp, openFeedback, restoreFocus }),
    [isOpen, slug, anchor, feedbackOpen, openHelp, closeHelp, openFeedback, restoreFocus],
  );

  return (
    <HelpContext.Provider value={value}>
      {children}
      <HelpDrawer />
      <FeedbackModal isOpen={feedbackOpen} onClose={closeFeedback} />
    </HelpContext.Provider>
  );
}
