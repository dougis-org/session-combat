'use client';

import { useEffect, useRef, useState } from 'react';
import { TextInputField, EditorShell, ValidationError, Chevron } from '@/lib/components/ui';
import { CAMPAIGN_STATUSES, type Campaign, type CampaignChapter, type CampaignStatus } from '@/lib/types';
import { statusBadgeClass, statusLabel } from '@/lib/components/CampaignCardHeader';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  TouchSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { HelpTip } from '@/lib/components/help/HelpTip';
import { DM_HELP_TIPS } from '@/lib/components/help/dmTips';

interface SortableChapterRowProps {
  id: string;
  ch: { id: string; title: string; order: number };
  index: number;
  currentChapterId: string | undefined;
  saving: boolean;
  onTitleChange: (index: number, newTitle: string) => void;
  onTitleBlur: () => void;
  onSelectCurrent: (id: string | undefined) => void;
  onRemove: (index: number) => void;
}

function SortableChapterRow({
  id,
  ch,
  index,
  currentChapterId,
  saving,
  onTitleChange,
  onTitleBlur,
  onSelectCurrent,
  onRemove,
}: SortableChapterRowProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: isDragging ? 'none' : transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-2 bg-gray-800/30 p-2 rounded-lg border border-gray-700/30 hover:border-gray-700/50 transition-all duration-200 ${
        isDragging ? 'relative opacity-50 shadow-lg border-blue-500/50 bg-gray-800/60 z-50' : ''
      }`}
    >
      <span
        {...attributes}
        {...listeners}
        tabIndex={saving ? -1 : 0}
        data-testid={`drag-handle-${index}`}
        title="Drag to reorder"
        aria-label="Drag to reorder"
        className={`inline-flex items-center justify-center w-6 h-6 cursor-grab select-none text-gray-500 hover:text-gray-300 focus:text-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-500 rounded text-lg ${
          saving ? 'pointer-events-none opacity-50' : ''
        }`}
      >
        ⠿
      </span>

      <span className="text-xs font-semibold text-gray-500 w-8 text-right select-none">
        Ch. {index + 1}
      </span>
      <input
        type="text"
        data-testid="chapter-title-input"
        aria-label={`Chapter ${index + 1} title`}
        value={ch.title}
        onChange={(e) => onTitleChange(index, e.target.value)}
        onBlur={onTitleBlur}
        disabled={saving}
        placeholder="e.g. Arrival at the Village"
        className="flex-1 bg-gray-950 border border-gray-700 hover:border-gray-600 focus:border-blue-500 rounded px-3 py-1.5 text-sm text-gray-200 focus:outline-none transition-all duration-200"
      />

      {ch.id === currentChapterId ? (
        <button
          type="button"
          data-testid={`active-chapter-indicator-${ch.id}`}
          title="Clear active chapter"
          aria-label="Clear active chapter"
          onClick={() => onSelectCurrent(undefined)}
          disabled={saving}
          className="bg-green-900/40 text-green-400 border border-green-800/40 hover:bg-red-900/40 hover:text-red-400 hover:border-red-800/40 disabled:opacity-30 disabled:pointer-events-none text-xs rounded px-2 py-0.5 font-semibold transition-all cursor-pointer"
        >
          ACTIVE
        </button>
      ) : (
        <button
          type="button"
          data-testid={`activate-chapter-${ch.id}`}
          title="Mark as current chapter"
          aria-label="Mark as current chapter"
          onClick={() => onSelectCurrent(ch.id)}
          disabled={saving}
          className="px-2 py-1.5 bg-gray-800 hover:bg-gray-700 disabled:opacity-30 disabled:pointer-events-none text-xs rounded text-gray-300 transition-all cursor-pointer"
        >
          <span aria-hidden="true">🚩</span>
        </button>
      )}

      {/* Remove button */}
      <button
        type="button"
        data-testid={`remove-chapter-${index}`}
        aria-label={`Remove ${ch.title || `chapter ${index + 1}`}`}
        onClick={() => onRemove(index)}
        disabled={saving}
        className="px-3 py-1.5 bg-red-950/40 hover:bg-red-900/60 text-red-400 border border-red-900/40 hover:border-red-800/60 text-xs rounded transition-all font-semibold cursor-pointer"
      >
        Remove
      </button>
    </div>
  );
}

const generateId = () => crypto.randomUUID();


const AUTOSAVE_DEBOUNCE_MS = 500;
const NAME_REQUIRED_ERROR = 'Campaign name is required';

interface EditorFields {
  name: string;
  moduleName: string;
  status: CampaignStatus;
  notes: string;
  chapters: CampaignChapter[];
  currentChapterId: string | undefined;
}

function buildCampaignSnapshot(base: Campaign, fields: EditorFields): Campaign | null {
  const trimmedName = fields.name.trim();
  if (!trimmedName) {
    return null;
  }
  const finalCurrentChapterId =
    fields.currentChapterId && fields.chapters.some((ch) => ch.id === fields.currentChapterId)
      ? fields.currentChapterId
      : undefined;

  return {
    ...base,
    name: trimmedName,
    moduleName: fields.moduleName.trim(),
    status: fields.status,
    notes: fields.notes,
    chapters: fields.chapters,
    currentChapterId: finalCurrentChapterId,
  };
}

export function CampaignEditor({
  campaign,
  onSave,
  onCancel,
  isNew,
}: {
  campaign: Campaign;
  onSave: (campaign: Campaign) => Promise<void> | void;
  onCancel: () => void;
  isNew: boolean;
}) {
  const [name, setName] = useState(campaign.name);
  const [moduleName, setModuleName] = useState(campaign.moduleName);
  const [status, setStatus] = useState<CampaignStatus>(campaign.status ?? 'active');
  const [notes, setNotes] = useState(campaign.notes ?? '');
  const [saving, setSaving] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [saveError, setSaveError] = useState<string | null>(null);

  const [chapters, setChapters] = useState<CampaignChapter[]>(() => {
    const initialChapters = campaign.chapters || [];
    return [...initialChapters]
      .sort((a, b) => a.order - b.order)
      .map((ch, i) => ({ ...ch, order: i }));
  });
  const [currentChapterId, setCurrentChapterId] = useState(campaign.currentChapterId);
  const [chaptersExpanded, setChaptersExpanded] = useState(!!campaign.chapters?.length);

  const latestFieldsRef = useRef<EditorFields>({
    name,
    moduleName,
    status,
    notes,
    chapters,
    currentChapterId,
  });
  const editSeqRef = useRef(0);
  const queuedOrInFlightSeqRef = useRef(0);
  const dirtyRef = useRef(false);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingSaveRef = useRef<{ snapshot: Campaign; seq: number } | null>(null);
  const inFlightPromiseRef = useRef<Promise<boolean> | null>(null);
  const mountedRef = useRef(true);
  const onSaveRef = useRef(onSave);
  onSaveRef.current = onSave;
  const campaignRef = useRef(campaign);
  campaignRef.current = campaign;
  const isNewRef = useRef(isNew);
  isNewRef.current = isNew;

  const clearDebounce = () => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
  };

  const enqueueSave = (snapshot: Campaign, seq: number): Promise<boolean> => {
    if (inFlightPromiseRef.current && queuedOrInFlightSeqRef.current >= seq) {
      return inFlightPromiseRef.current;
    }

    queuedOrInFlightSeqRef.current = seq;
    pendingSaveRef.current = { snapshot, seq };

    if (inFlightPromiseRef.current) {
      return inFlightPromiseRef.current;
    }

    const drain = async (): Promise<boolean> => {
      let ok = true;
      while (pendingSaveRef.current) {
        const next = pendingSaveRef.current;
        pendingSaveRef.current = null;
        if (mountedRef.current) {
          setSaveState('saving');
          setSaveError(null);
        }
        try {
          await onSaveRef.current(next.snapshot);
          ok = true;
          if (next.seq === editSeqRef.current) {
            dirtyRef.current = false;
            if (mountedRef.current && !pendingSaveRef.current) {
              setSaveState('saved');
              setSaveError(null);
            }
          }
        } catch (err) {
          ok = false;
          dirtyRef.current = true;
          if (!pendingSaveRef.current) {
            queuedOrInFlightSeqRef.current = 0;
            if (mountedRef.current) {
              setSaveState('error');
              setSaveError(err instanceof Error ? err.message : 'Failed to save');
            }
            break;
          }
        }
      }
      inFlightPromiseRef.current = null;
      return ok;
    };

    const promise = drain();
    inFlightPromiseRef.current = promise;
    return promise;
  };

  const enqueueSaveRef = useRef(enqueueSave);
  enqueueSaveRef.current = enqueueSave;

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      const hadPendingDebounce = debounceTimerRef.current !== null;
      clearDebounce();
      if (!isNewRef.current && (dirtyRef.current || hadPendingDebounce)) {
        const snapshot = buildCampaignSnapshot(campaignRef.current, latestFieldsRef.current);
        if (snapshot) {
          void enqueueSaveRef.current(snapshot, editSeqRef.current);
        }
      }
    };
  }, []);

  const triggerAutoSave = (fields: EditorFields, seq = editSeqRef.current): Promise<boolean> => {
    const snapshot = buildCampaignSnapshot(campaign, fields);
    if (!snapshot) {
      setValidationError(NAME_REQUIRED_ERROR);
      return Promise.resolve(false);
    }
    setValidationError(null);
    return enqueueSave(snapshot, seq);
  };

  const scheduleTextSave = (nextFields: EditorFields) => {
    latestFieldsRef.current = nextFields;
    if (isNew) return;

    editSeqRef.current += 1;
    dirtyRef.current = true;
    clearDebounce();

    if (!nextFields.name.trim()) {
      setValidationError(NAME_REQUIRED_ERROR);
      return;
    }
    setValidationError(null);

    const seq = editSeqRef.current;
    debounceTimerRef.current = setTimeout(() => {
      debounceTimerRef.current = null;
      void triggerAutoSave(latestFieldsRef.current, seq);
    }, AUTOSAVE_DEBOUNCE_MS);
  };

  const saveDiscreteChange = (nextFields: EditorFields) => {
    latestFieldsRef.current = nextFields;
    if (isNew) return;
    editSeqRef.current += 1;
    dirtyRef.current = true;
    clearDebounce();
    void triggerAutoSave(nextFields, editSeqRef.current);
  };

  const flushPendingTextSave = () => {
    if (isNew) return;
    if (!dirtyRef.current && !debounceTimerRef.current) return;
    clearDebounce();
    void triggerAutoSave(latestFieldsRef.current, editSeqRef.current);
  };

  const handleDone = async () => {
    while (true) {
      clearDebounce();
      const fields = latestFieldsRef.current;
      if (!fields.name.trim()) {
        setValidationError(NAME_REQUIRED_ERROR);
        return;
      }
      setValidationError(null);

      if (dirtyRef.current && (!inFlightPromiseRef.current || queuedOrInFlightSeqRef.current < editSeqRef.current)) {
        const ok = await triggerAutoSave(fields, editSeqRef.current);
        if (!ok) return;
      } else if (inFlightPromiseRef.current) {
        const ok = await inFlightPromiseRef.current;
        if (!ok) return;
      } else {
        break;
      }
    }

    onCancel();
  };

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleNameChange = (value: string) => {
    setName(value);
    scheduleTextSave({ ...latestFieldsRef.current, name: value });
  };

  const handleModuleNameChange = (value: string) => {
    setModuleName(value);
    scheduleTextSave({ ...latestFieldsRef.current, moduleName: value });
  };

  const handleNotesChange = (value: string) => {
    setNotes(value);
    scheduleTextSave({ ...latestFieldsRef.current, notes: value });
  };

  const handleStatusChange = (nextStatus: CampaignStatus) => {
    if (nextStatus === latestFieldsRef.current.status) return;
    setStatus(nextStatus);
    saveDiscreteChange({ ...latestFieldsRef.current, status: nextStatus });
  };

  const handleAddChapter = () => {
    const nextChapters = [
      ...latestFieldsRef.current.chapters,
      {
        id: generateId(),
        title: '',
        order: latestFieldsRef.current.chapters.length,
      },
    ];
    setChapters(nextChapters);
    saveDiscreteChange({ ...latestFieldsRef.current, chapters: nextChapters });
  };

  const handleRemoveChapter = (index: number) => {
    const currentChapters = latestFieldsRef.current.chapters;
    const target = currentChapters[index];
    const nextChapters = currentChapters
      .filter((_, i) => i !== index)
      .map((ch, i) => ({ ...ch, order: i }));
    const nextCurrentChapterId =
      target && target.id === latestFieldsRef.current.currentChapterId
        ? undefined
        : latestFieldsRef.current.currentChapterId;

    setChapters(nextChapters);
    if (nextCurrentChapterId !== latestFieldsRef.current.currentChapterId) {
      setCurrentChapterId(nextCurrentChapterId);
    }
    saveDiscreteChange({
      ...latestFieldsRef.current,
      chapters: nextChapters,
      currentChapterId: nextCurrentChapterId,
    });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const prev = latestFieldsRef.current.chapters;
      const oldIndex = prev.findIndex((ch) => ch.id === active.id);
      const newIndex = prev.findIndex((ch) => ch.id === over.id);
      if (oldIndex === -1 || newIndex === -1) {
        return;
      }
      const nextChapters = arrayMove(prev, oldIndex, newIndex).map((ch, i) => ({ ...ch, order: i }));
      setChapters(nextChapters);
      saveDiscreteChange({ ...latestFieldsRef.current, chapters: nextChapters });
    }
  };

  const handleTitleChange = (index: number, newTitle: string) => {
    const nextChapters = latestFieldsRef.current.chapters.map((ch, i) =>
      i === index ? { ...ch, title: newTitle } : ch,
    );
    setChapters(nextChapters);
    scheduleTextSave({ ...latestFieldsRef.current, chapters: nextChapters });
  };

  const handleSelectCurrentChapter = (id: string | undefined) => {
    setCurrentChapterId(id);
    saveDiscreteChange({ ...latestFieldsRef.current, currentChapterId: id });
  };

  const handleSave = async () => {
    const snapshot = buildCampaignSnapshot(campaign, latestFieldsRef.current);
    if (!snapshot) {
      setValidationError(NAME_REQUIRED_ERROR);
      return;
    }
    setValidationError(null);
    setSaving(true);
    try {
      await onSave(snapshot);
    } finally {
      setSaving(false);
    }
  };

  const activeChapterIndex = chapters.findIndex((ch) => ch.id === currentChapterId);
  const activeChapter = activeChapterIndex >= 0 ? chapters[activeChapterIndex] : undefined;

  const fieldsDisabled = isNew && saving;

  const formFields = (
    <>
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <TextInputField label="Campaign Name *" value={name} onChange={handleNameChange}
          onBlur={flushPendingTextSave} disabled={fieldsDisabled} placeholder="e.g., Curse of Strahd" />

        <TextInputField label="Module / Adventure" value={moduleName} onChange={handleModuleNameChange}
          onBlur={flushPendingTextSave} disabled={fieldsDisabled} placeholder="e.g., Curse of Strahd" />
      </div>

      <div className="mb-4">
        <span className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
          Status
        </span>
        <div role="group" aria-label="Campaign status" className="flex flex-wrap gap-2">
          {CAMPAIGN_STATUSES.map((option) => {
            const selected = status === option;
            return (
              <button
                key={option}
                type="button"
                data-testid={`status-option-${option}`}
                aria-pressed={selected}
                disabled={fieldsDisabled}
                onClick={() => handleStatusChange(option)}
                className={`px-3 py-1.5 rounded text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  selected
                    ? `${statusBadgeClass(option)} text-white border border-transparent`
                    : 'bg-gray-900 border border-gray-700 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {statusLabel(option)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Chapters Accordion Section */}
      <div className="mb-6 border border-gray-700/50 rounded-lg overflow-hidden bg-gray-900/30 backdrop-blur-sm transition-all duration-300">
        <button
          type="button"
          aria-expanded={chaptersExpanded}
          onClick={() => setChaptersExpanded(!chaptersExpanded)}
          className="w-full flex items-center justify-between px-4 py-3 bg-gray-800/40 hover:bg-gray-800/60 text-gray-200 font-semibold text-sm transition-all duration-200 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            📖 Chapters ({chapters.length})
          </span>
          <Chevron expanded={chaptersExpanded} className="text-gray-400" />
        </button>

        {chaptersExpanded && (
          <div className="p-4 border-t border-gray-800/50 space-y-4">
            {/* Active Chapter display (if chapters exist) */}
            {chapters.length > 0 ? (
              <div
                data-testid="current-chapter-display"
                className="mb-4 bg-gray-800/20 p-3 rounded-lg border border-gray-800/40"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <p className="block text-xs font-bold uppercase tracking-wider text-gray-400">
                    Current Chapter
                  </p>
                  <HelpTip {...DM_HELP_TIPS.campaignActiveChapter} />
                </div>
                {activeChapter ? (
                  <p className="text-sm text-gray-200">
                    Ch. {activeChapterIndex + 1}: {activeChapter.title || 'Untitled Chapter'}
                  </p>
                ) : (
                  <p className="text-sm text-gray-500 italic">-- No active chapter --</p>
                )}
              </div>
            ) : (
              <p className="text-sm text-gray-400 italic py-2 text-center">
                No chapters defined
              </p>
            )}

            {/* Chapter rows list */}
            {chapters.length > 0 && (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={chapters.map((ch) => ch.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-2">
                    {chapters.map((ch, index) => (
                      <SortableChapterRow
                        key={ch.id}
                        id={ch.id}
                        ch={ch}
                        index={index}
                        currentChapterId={currentChapterId}
                        saving={fieldsDisabled}
                        onTitleChange={handleTitleChange}
                        onTitleBlur={flushPendingTextSave}
                        onSelectCurrent={handleSelectCurrentChapter}
                        onRemove={handleRemoveChapter}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            )}

            {/* Add Chapter Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleAddChapter}
                disabled={fieldsDisabled}
                className="w-full flex items-center justify-center gap-1.5 py-2 px-4 bg-blue-950/40 hover:bg-blue-900/60 text-blue-400 border border-blue-900/40 hover:border-blue-800/60 rounded text-sm font-semibold transition-all duration-200 hover:scale-[1.01] cursor-pointer"
              >
                + Add Chapter
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mb-4">
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
          DM Notes
        </label>
        <textarea
          data-testid="notes-textarea"
          value={notes}
          onChange={(e) => handleNotesChange(e.target.value)}
          onBlur={flushPendingTextSave}
          disabled={fieldsDisabled}
          maxLength={10000}
          rows={6}
          placeholder="Current quests, NPC states, world events..."
          className="w-full text-sm bg-gray-950 border border-gray-700 hover:border-gray-600 focus:border-blue-500 rounded px-3 py-2 text-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all resize-y"
        />
        <p className="text-xs text-gray-500 text-right mt-1">{notes.length}/10000</p>
      </div>
    </>
  );

  if (isNew) {
    return (
      <EditorShell
        title="Create Campaign"
        validationError={validationError}
        onSave={handleSave}
        onCancel={onCancel}
        saving={saving}
        canSave={!!name.trim()}
        saveLabel="Create Campaign"
      >
        {formFields}
      </EditorShell>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6 mb-6 border-2 border-blue-500">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="text-2xl font-bold">Edit Campaign</h2>
        <div className="flex items-center gap-3">
          <div role="status" aria-live="polite" className="flex items-center gap-2 text-sm">
            {saveState === 'saving' && <span className="text-gray-300">Saving…</span>}
            {saveState === 'saved' && <span className="text-green-400">Saved</span>}
            {saveState === 'error' && (
              <>
                <span className="text-red-400">{saveError || 'Failed to save'}</span>
                <button
                  type="button"
                  onClick={() => void triggerAutoSave(latestFieldsRef.current)}
                  className="px-2 py-0.5 bg-red-900/60 hover:bg-red-800 text-red-200 border border-red-700 rounded text-xs font-semibold cursor-pointer"
                >
                  Retry
                </button>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={() => void handleDone()}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-1.5 rounded text-sm font-semibold text-white cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
      <ValidationError message={validationError} />
      {formFields}
    </div>
  );
}
