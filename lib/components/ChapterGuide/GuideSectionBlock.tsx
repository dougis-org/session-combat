'use client';

import { useEffect, useRef, useState } from 'react';
import type { ChapterSection, ChapterSectionKind } from '@/lib/types';
import { postSceneMessage } from '@/lib/utils/sceneMessages';
import { HelpTip } from '@/lib/components/help/HelpTip';
import { DM_HELP_TIPS } from '@/lib/components/help/dmTips';
import { SectionEditor, type SectionDraft } from './SectionEditor';

export const DEFAULT_RESEND_COOLDOWN_MS = 2000;

type PushState = 'idle' | 'sending' | 'sent-cooldown' | 'sent-ready' | 'error';

/** Edit/delete/reorder wiring. Handlers resolve to an error message, or null on success. */
export interface GuideSectionControls {
  /** True while any guide save is in flight. */
  disabled: boolean;
  /** Reports whether this section's editor is open, so the page can guard navigation. */
  onEditingChange?: (sectionId: string, editing: boolean) => void;
  onSave: (draft: SectionDraft) => Promise<string | null>;
  onDelete: () => Promise<string | null>;
  /** Omit for sections that are not reorderable (maps). */
  onMove?: (direction: 'up' | 'down') => Promise<string | null>;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
}

interface GuideSectionBlockProps {
  campaignId: string;
  section: ChapterSection;
  /** When provided, the DM sees Edit/Delete (and move) controls. */
  controls?: GuideSectionControls;
  resendCooldownMs?: number;
  /** Render the one-per-guide "Push to players" help tip beside the push button. */
  showPushHelpTip?: boolean;
}

const KIND_STYLES: Record<
  ChapterSectionKind,
  { container: string; badge: string; label: string; pushable: boolean }
> = {
  'read-aloud': {
    container: 'border border-amber-800/50 border-l-4 border-l-amber-500 bg-amber-950/25',
    badge: 'bg-amber-900/60 text-amber-200',
    label: 'Read aloud',
    pushable: true,
  },
  handout: {
    container: 'border border-sky-800/50 border-l-4 border-l-sky-500 bg-sky-950/25',
    badge: 'bg-sky-900/60 text-sky-200',
    label: 'Handout',
    pushable: true,
  },
  'dm-notes': {
    container: 'border border-gray-700 bg-gray-800/70',
    badge: 'bg-gray-700 text-gray-300',
    label: 'DM only',
    pushable: false,
  },
};

const BUTTON_LABELS: Record<PushState, string> = {
  idle: 'Push to players',
  sending: 'Sending…',
  'sent-cooldown': 'Sent ✓',
  'sent-ready': 'Resend',
  error: 'Retry',
};

const DISABLED_STATES: ReadonlySet<PushState> = new Set(['sending', 'sent-cooldown']);

const ATTACHMENT_URL_RE = /\/api\/campaigns\/[^/]+\/attachments\/([^/?#]+)/;

const isAsciiMapSection = (section: ChapterSection): boolean =>
  section.id.endsWith('-map') || /\+---|[┌┐└┘│─]/.test(section.text);

/** True for section kinds that show a "Push to players" button (including map images). */
export function isPushableSection(section: ChapterSection): boolean {
  return KIND_STYLES[section.kind].pushable || Boolean(section.imageUrl);
}

async function resolveMapAttachmentId(
  campaignId: string,
  imageUrl: string,
): Promise<string | null> {
  const existing = ATTACHMENT_URL_RE.exec(imageUrl);
  if (existing) return existing[1];

  const imgRes = await fetch(imageUrl); // nosemgrep
  if (!imgRes.ok) return null;
  const blob = await imgRes.blob();
  const filename = decodeURIComponent(imageUrl.split('/').pop() || 'map.jpg');
  const formData = new FormData();
  formData.append('file', new File([blob], filename, { type: blob.type || 'image/jpeg' }));

  const uploadRes = await fetch(
    `/api/campaigns/${encodeURIComponent(campaignId)}/attachments`, // nosemgrep
    { method: 'POST', body: formData },
  );
  if (!uploadRes.ok) return null;
  const data = (await uploadRes.json()) as { attachmentId?: string };
  return data.attachmentId ?? null;
}

export function GuideSectionBlock({
  campaignId,
  section,
  resendCooldownMs = DEFAULT_RESEND_COOLDOWN_MS,
  showPushHelpTip = false,
  controls,
}: GuideSectionBlockProps) {
  const [pushState, setPushState] = useState<PushState>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [editing, setEditing] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const editButtonRef = useRef<HTMLButtonElement>(null);
  const wasEditingRef = useRef(false);
  const onEditingChange = controls?.onEditingChange;
  const cooldownTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      clearTimeout(cooldownTimerRef.current);
    };
  }, []);

  useEffect(() => {
    onEditingChange?.(section.id, editing);
    if (!editing && wasEditingRef.current) editButtonRef.current?.focus();
    wasEditingRef.current = editing;
  }, [editing, onEditingChange, section.id]);

  useEffect(() => {
    return () => onEditingChange?.(section.id, false);
  }, [onEditingChange, section.id]);

  const style = KIND_STYLES[section.kind];
  const canPush = style.pushable || Boolean(section.imageUrl);
  const renderMonospace = isAsciiMapSection(section);

  async function handlePush() {
    setPushState('sending');
    setErrorMessage(null);
    try {
      let attachmentId: string | null = null;
      if (section.imageUrl) {
        attachmentId = await resolveMapAttachmentId(campaignId, section.imageUrl);
        if (!attachmentId) {
          if (!isMountedRef.current) return;
          setErrorMessage('Failed to attach map image. Please try again.');
          setPushState('error');
          return;
        }
      }
      const caption = section.imageUrl ? (section.title || section.text) : section.text;
      const result = await postSceneMessage(campaignId, attachmentId, caption);
      if (!isMountedRef.current) return;
      if ('error' in result) {
        setErrorMessage(result.error);
        setPushState('error');
        return;
      }
      setPushState('sent-cooldown');
      cooldownTimerRef.current = setTimeout(setPushState, resendCooldownMs, 'sent-ready');
    } catch {
      if (!isMountedRef.current) return;
      setErrorMessage('Failed to post scene. Please try again.');
      setPushState('error');
    }
  }

  async function runAction(action: () => Promise<string | null>): Promise<string | null> {
    setActionError(null);
    const error = await action();
    if (!isMountedRef.current) return error;
    if (error) setActionError(error);
    return error;
  }

  async function handleEditSave(draft: SectionDraft): Promise<string | null> {
    const error = await controls!.onSave(draft);
    if (!error && isMountedRef.current) setEditing(false);
    return error;
  }

  async function handleDeleteConfirm() {
    await runAction(controls!.onDelete);
    if (isMountedRef.current) setConfirmingDelete(false);
  }

  if (controls && editing) {
    return (
      <SectionEditor
        initial={{ kind: section.kind, title: section.title, text: section.text }}
        lockKind={Boolean(section.imageUrl)}
        monospace={renderMonospace}
        disabled={controls.disabled}
        onSave={handleEditSave}
        onCancel={() => setEditing(false)}
      />
    );
  }

  const controlButton =
    'text-xs bg-gray-700 hover:bg-gray-600 disabled:opacity-40 disabled:cursor-not-allowed text-white px-2 py-1 rounded';

  return (
    <section
      data-testid="guide-section"
      data-kind={section.kind}
      className={`rounded-lg p-4 space-y-2 ${style.container}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-xs font-semibold uppercase tracking-wide px-2 py-0.5 rounded ${style.badge}`}>
            {section.imageUrl ? 'Map' : style.label}
          </span>
          {section.title && <h3 className="text-base font-semibold text-white">{section.title}</h3>}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {controls && (confirmingDelete ? (
            <>
              <span className="text-xs text-gray-300">Delete this section?</span>
              <button type="button" onClick={handleDeleteConfirm} disabled={controls.disabled} className={`${controlButton} !bg-red-700 hover:!bg-red-600`}>
                Confirm
              </button>
              <button type="button" onClick={() => setConfirmingDelete(false)} disabled={controls.disabled} className={controlButton}>
                Cancel
              </button>
            </>
          ) : (
            <>
              {controls.onMove && (
                <>
                  <button type="button" onClick={() => runAction(() => controls.onMove!('up'))} disabled={controls.disabled || !controls.canMoveUp} className={controlButton}>
                    Move up
                  </button>
                  <button type="button" onClick={() => runAction(() => controls.onMove!('down'))} disabled={controls.disabled || !controls.canMoveDown} className={controlButton}>
                    Move down
                  </button>
                </>
              )}
              <button ref={editButtonRef} type="button" onClick={() => { setActionError(null); setEditing(true); }} disabled={controls.disabled} className={controlButton}>
                Edit
              </button>
              <button type="button" onClick={() => { setActionError(null); setConfirmingDelete(true); }} disabled={controls.disabled} className={controlButton}>
                Delete
              </button>
            </>
          ))}
        {canPush && (
          <>
            {showPushHelpTip && <HelpTip {...DM_HELP_TIPS.guidePushToPlayers} />}
            <button
              type="button"
              onClick={handlePush}
              disabled={DISABLED_STATES.has(pushState)}
              className="text-xs font-medium bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-3 py-1.5 rounded transition-colors"
            >
              {BUTTON_LABELS[pushState]}
            </button>
          </>
        )}
        </div>
      </div>

      {renderMonospace ? (
        <pre
          data-testid="guide-ascii-map"
          className="font-mono text-xs leading-snug text-emerald-200 bg-gray-950/90 border border-gray-700 rounded p-3 overflow-x-auto whitespace-pre"
        >
          {section.text}
        </pre>
      ) : (
        <p className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">{section.text}</p>
      )}
      {section.imageUrl && (
        <div className="pt-2" data-testid="guide-section-image">
          {imageFailed ? (
            <p className="text-xs text-gray-400 italic">
              Map image unavailable: {section.imageUrl}
            </p>
          ) : (
            <a
              href={section.imageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden rounded border border-gray-700 bg-gray-900/60 hover:border-gray-500 transition-colors"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={section.imageUrl}
                alt={section.title || 'Chapter map'}
                loading="lazy"
                onError={() => setImageFailed(true)}
                className="w-full max-h-[28rem] object-contain"
              />
            </a>
          )}
        </div>
      )}
      {errorMessage && <p className="text-xs text-red-400" role="alert">{errorMessage}</p>}
      {actionError && <p className="text-xs text-red-400" role="alert">{actionError}</p>}
    </section>
  );
}
