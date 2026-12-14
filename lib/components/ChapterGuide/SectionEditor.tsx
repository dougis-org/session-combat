'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { CHAPTER_SECTION_KINDS, type ChapterSectionKind } from '@/lib/types';
import { CHAPTER_SECTION_LIMITS } from '@/lib/utils/campaignGuide';
import { FieldCounter } from './FieldCounter';

export interface SectionDraft {
  kind: ChapterSectionKind;
  title: string | undefined;
  text: string;
}

interface SectionEditorProps {
  initial?: { kind: ChapterSectionKind; title?: string; text: string };
  /** Hide the kind select (sections with an image keep their kind). */
  lockKind?: boolean;
  /** Use a monospace textarea so ASCII-art spacing stays editable. */
  monospace?: boolean;
  /** Disables all controls, e.g. while a save is in flight. */
  disabled?: boolean;
  /** Reports whether the draft differs from its initial values (resets to false on unmount). */
  onDirtyChange?: (dirty: boolean) => void;
  /** Resolves to an error message to show (editor stays open), or null/undefined on success. */
  onSave: (draft: SectionDraft) => Promise<string | null | undefined | void>;
  onCancel: (isDirty: boolean) => void;
}

const KIND_LABELS: Record<ChapterSectionKind, string> = {
  'read-aloud': 'Read aloud',
  handout: 'Handout',
  'dm-notes': 'DM notes',
};

const { titleMaxLength, textMaxLength } = CHAPTER_SECTION_LIMITS;

const FIELD_CLASS =
  'w-full bg-gray-900 border border-gray-600 text-white text-sm rounded px-3 py-1.5 disabled:opacity-50';

export function SectionEditor({
  initial,
  lockKind = false,
  monospace = false,
  disabled = false,
  onDirtyChange,
  onSave,
  onCancel,
}: SectionEditorProps) {
  const initialKind = initial?.kind ?? 'dm-notes';
  const initialTitle = initial?.title ?? '';
  const initialText = initial?.text ?? '';

  const [kind, setKind] = useState<ChapterSectionKind>(initialKind);
  const [title, setTitle] = useState(initialTitle);
  const [text, setText] = useState(initialText);
  const [saveAttempted, setSaveAttempted] = useState(false);
  const [textTouched, setTextTouched] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);
  const textInputRef = useRef<HTMLTextAreaElement>(null);
  const onDirtyChangeRef = useRef(onDirtyChange);
  useEffect(() => {
    onDirtyChangeRef.current = onDirtyChange;
  }, [onDirtyChange]);

  const baseId = useId();
  const titleInputId = `${baseId}-title`;
  const titleCounterId = `${baseId}-title-counter`;
  const titleErrorId = `${baseId}-title-error`;
  const textInputId = `${baseId}-text`;
  const textCounterId = `${baseId}-text-counter`;
  const textErrorId = `${baseId}-text-error`;

  const isDirty = initial
    ? kind !== initialKind || title !== initialTitle || text !== initialText
    : title.length > 0 || text.length > 0;

  const titleError =
    title.length > titleMaxLength
      ? `Title must be at most ${titleMaxLength} characters.`
      : null;

  const textError =
    text.length > textMaxLength
      ? `Text must be at most ${textMaxLength} characters.`
      : (saveAttempted || textTouched) && text.trim().length === 0
        ? 'Text is required.'
        : null;

  // Move focus into the editor when it opens.
  useEffect(() => {
    containerRef.current?.querySelector<HTMLElement>('select, input, textarea')?.focus();
  }, []);

  useEffect(() => {
    onDirtyChangeRef.current?.(isDirty);
  }, [isDirty]);

  useEffect(() => {
    return () => {
      onDirtyChangeRef.current?.(false);
    };
  }, []);

  async function handleSave() {
    setSaveAttempted(true);
    if (titleError) {
      titleInputRef.current?.focus();
      return;
    }
    if (text.length > textMaxLength || text.trim().length === 0) {
      textInputRef.current?.focus();
      return;
    }

    setServerError(null);
    const err = await onSave({ kind, title: title.trim() ? title : undefined, text });
    if (err) setServerError(err);
  }

  const titleDescribedBy = [titleCounterId, titleError ? titleErrorId : null]
    .filter(Boolean)
    .join(' ');
  const textDescribedBy = [textCounterId, textError ? textErrorId : null]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={containerRef}
      data-testid="section-editor"
      className="rounded-lg p-4 space-y-3 border border-blue-700 bg-gray-800/80"
    >
      {!lockKind && (
        <label className="block text-xs text-gray-300 space-y-1">
          <span>Kind</span>
          <select
            value={kind}
            onChange={(e) => setKind(e.target.value as ChapterSectionKind)}
            disabled={disabled}
            className={FIELD_CLASS}
          >
            {CHAPTER_SECTION_KINDS.map((k) => (
              <option key={k} value={k}>{KIND_LABELS[k]}</option>
            ))}
          </select>
        </label>
      )}
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={titleInputId} className="text-xs text-gray-300">
            Title
          </label>
          <FieldCounter id={titleCounterId} count={title.length} max={titleMaxLength} />
        </div>
        <input
          ref={titleInputRef}
          id={titleInputId}
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={disabled}
          aria-invalid={titleError ? 'true' : undefined}
          aria-describedby={titleDescribedBy}
          className={FIELD_CLASS}
        />
        {titleError && (
          <p id={titleErrorId} className="text-xs text-red-400" role="alert">
            {titleError}
          </p>
        )}
      </div>
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={textInputId} className="text-xs text-gray-300">
            Text
          </label>
          <FieldCounter id={textCounterId} count={text.length} max={textMaxLength} />
        </div>
        <textarea
          ref={textInputRef}
          id={textInputId}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={() => setTextTouched(true)}
          disabled={disabled}
          rows={8}
          aria-invalid={textError ? 'true' : undefined}
          aria-describedby={textDescribedBy}
          className={`${FIELD_CLASS}${monospace ? ' font-mono whitespace-pre' : ''}`}
        />
        {textError && (
          <p id={textErrorId} className="text-xs text-red-400" role="alert">
            {textError}
          </p>
        )}
      </div>
      {serverError && <p className="text-xs text-red-400" role="alert">{serverError}</p>}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={handleSave}
          disabled={disabled}
          className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-medium px-3 py-1.5 rounded"
        >
          Save
        </button>
        <button
          type="button"
          onClick={() => onCancel(isDirty)}
          disabled={disabled}
          className="bg-gray-700 hover:bg-gray-600 disabled:opacity-50 text-white text-xs px-3 py-1.5 rounded"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
