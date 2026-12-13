'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import type { HelpAnchorId, HelpTopicId } from '@/lib/help/topics';
import { useOptionalHelp } from './helpContext';
import { useHelpHints } from './useHelpHints';

export interface OnboardingChecklistStep {
  id: string;
  label: string;
  completed: boolean;
  /** Navigates here. When `actionLabel` is omitted the label itself is the link. */
  href?: string;
  /** Runs instead of navigating (for steps completed on the current page). */
  onAction?: () => void;
  actionLabel?: string;
}

export interface OnboardingChecklistProps<T extends HelpTopicId> {
  /** Persisted in `help.dismissedTips`, so it must be an `onboarding:*` tip id. */
  checklistId: string;
  title: string;
  subtitle?: string;
  steps: readonly OnboardingChecklistStep[];
  guideTopicId?: T;
  guideAnchor?: HelpAnchorId<T>;
}

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** The nearest tabbable control after `section` in document order, else the one before it. */
function neighbourControl(section: HTMLElement | null): HTMLElement | null {
  if (!section) return null;
  const all = Array.from(document.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (node) => !section.contains(node),
  );
  const after = all.find(
    (node) => section.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING,
  );
  return after ?? all[all.length - 1] ?? null;
}

const actionClass =
  'text-blue-400 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500';

function StepAction({ step }: { step: OnboardingChecklistStep }) {
  const text = step.actionLabel ?? step.label;
  if (step.href !== undefined) {
    return (
      <Link href={step.href} className={actionClass}>
        {text}
      </Link>
    );
  }
  if (step.onAction) {
    return (
      <button type="button" onClick={step.onAction} className={actionClass}>
        {text}
      </button>
    );
  }
  return <span>{text}</span>;
}

/**
 * Compact, inline, dismissible getting-started card. Purely presentational: callers
 * compute step status from data they already hold. Dismissal persists via the shared
 * `help.dismissedTips` preference, so "Reset dismissed tips" on /profile restores it.
 */
export function OnboardingChecklist<T extends HelpTopicId>({
  checklistId,
  title,
  subtitle,
  steps,
  guideTopicId,
  guideAnchor,
}: OnboardingChecklistProps<T>) {
  const { ready, isDismissed, dismissTip } = useHelpHints();
  const help = useOptionalHelp();
  const sectionRef = useRef<HTMLElement>(null);
  if (!ready || isDismissed(checklistId)) return null;

  const headingId = `${checklistId.replace(/[^A-Za-z0-9_-]/g, '-')}-title`;

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="mb-8 rounded-lg border border-gray-700 bg-gray-800 p-4"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id={headingId} className="text-lg font-semibold text-white">
            {title}
          </h2>
          {subtitle && <p className="text-sm text-gray-400">{subtitle}</p>}
        </div>
        <button
          type="button"
          onClick={() => {
            // The card unmounts once dismissed; hand focus to a surviving control first.
            neighbourControl(sectionRef.current)?.focus();
            dismissTip(checklistId);
          }}
          className="rounded px-2 py-1 text-xs text-gray-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          aria-label="Dismiss checklist"
        >
          Dismiss
        </button>
      </div>
      <ol className="mt-3 space-y-2">
        {steps.map((step) => (
          <li key={step.id} className="flex items-center gap-3 text-sm text-gray-200">
            <span
              className={
                step.completed
                  ? 'rounded bg-green-900 px-2 py-0.5 text-xs text-green-200'
                  : 'rounded bg-gray-700 px-2 py-0.5 text-xs text-gray-300'
              }
            >
              {step.completed ? 'Complete' : 'To do'}
            </span>
            {step.actionLabel !== undefined && <span>{step.label}</span>}
            <StepAction step={step} />
          </li>
        ))}
      </ol>
      {help && guideTopicId !== undefined && (
        <button
          type="button"
          onClick={() => help.openHelp(guideTopicId, guideAnchor)}
          className={`mt-3 text-sm ${actionClass}`}
        >
          Open the guide
        </button>
      )}
    </section>
  );
}
