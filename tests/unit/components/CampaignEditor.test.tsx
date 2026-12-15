import React from 'react';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent, { UserEvent } from '@testing-library/user-event';
import { CampaignEditor } from '@/app/campaigns/CampaignEditor';
import type { Campaign } from '@/lib/types';

let mockIsDragging = false;

jest.mock('@dnd-kit/core', () => {
  const original = jest.requireActual('@dnd-kit/core');
  return {
    ...original,
    DndContext: ({ children, onDragEnd }: any) => (
      <div
        data-testid="mock-dnd-context"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onDragEnd?.({ active: { id: 'ch-1' }, over: { id: 'ch-3' } });
          }
        }}
      >
        {children}
      </div>
    ),
  };
});

jest.mock('@dnd-kit/sortable', () => {
  const original = jest.requireActual('@dnd-kit/sortable');
  return {
    ...original,
    SortableContext: ({ children }: any) => <>{children}</>,
    useSortable: ({ id }: any) => ({
      attributes: {},
      listeners: {},
      setNodeRef: () => {},
      transform: null,
      transition: null,
      isDragging: mockIsDragging && id === 'ch-1',
    }),
  };
});

const BASE_CAMPAIGN: Campaign = {
  id: 'camp-1',
  userId: 'user-1',
  name: 'Test Campaign',
  moduleName: 'LMoP',
  chapters: [],
  partyIds: [],
  status: 'planning',
  notes: '',
  createdAt: new Date('2026-01-01'),
  updatedAt: new Date('2026-01-01'),
};

function renderEditor(props: Partial<Parameters<typeof CampaignEditor>[0]> = {}) {
  const user = userEvent.setup();
  render(
    <CampaignEditor
      campaign={BASE_CAMPAIGN}
      onSave={jest.fn()}
      onCancel={jest.fn()}
      isNew={false}
      {...props}
    />
  );
  return { user };
}

async function openChapters(user: UserEvent) {
  if (!screen.queryByText('+ Add Chapter')) {
    await user.click(screen.getByRole('button', { name: /chapters/i }));
  }
}

const CHAPTER_PAIR = [
  { id: 'ch-1', title: 'Arrival', order: 0 },
  { id: 'ch-2', title: 'The Inn', order: 1 },
];

const CHAPTER_TRIO = [
  { id: 'ch-1', title: 'Arrival', order: 0 },
  { id: 'ch-2', title: 'The Inn', order: 1 },
  { id: 'ch-3', title: 'The Dungeon', order: 2 },
];

// ---------------------------------------------------------------------------

describe('CampaignEditor', () => {
  describe('rendering', () => {
    it('shows "Create Campaign" title when isNew', () => {
      renderEditor({ isNew: true });
      expect(screen.getByRole('heading', { level: 2, name: 'Create Campaign' })).toBeInTheDocument();
    });

    it('shows "Edit Campaign" title when not isNew', () => {
      renderEditor({ isNew: false });
      expect(screen.getByRole('heading', { level: 2, name: 'Edit Campaign' })).toBeInTheDocument();
    });

    it('populates name input from campaign', () => {
      renderEditor();
      expect(screen.getByLabelText('Campaign Name *')).toHaveValue('Test Campaign');
    });

    it('populates moduleName input from campaign', () => {
      renderEditor();
      expect(screen.getByLabelText('Module / Adventure')).toHaveValue('LMoP');
    });

    it('T1.1: renders status pill group at the top with current value pressed and matching badge class', () => {
      renderEditor({ campaign: { ...BASE_CAMPAIGN, status: 'on-hold' } });
      const group = screen.getByRole('group', { name: 'Campaign status' });
      expect(group).toBeInTheDocument();

      const moduleInput = screen.getByLabelText('Module / Adventure');
      const chaptersButton = screen.getByRole('button', { name: /chapters/i });
      expect(
        moduleInput.compareDocumentPosition(group) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        group.compareDocumentPosition(chaptersButton) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();

      expect(screen.getByTestId('status-option-planning')).toHaveAttribute('aria-pressed', 'false');
      expect(screen.getByTestId('status-option-active')).toHaveAttribute('aria-pressed', 'false');
      const onHoldBtn = screen.getByTestId('status-option-on-hold');
      expect(onHoldBtn).toHaveAttribute('aria-pressed', 'true');
      expect(onHoldBtn).toHaveClass('bg-yellow-600');
      expect(screen.getByTestId('status-option-completed')).toHaveAttribute('aria-pressed', 'false');
      expect(screen.queryByTestId('status-select')).not.toBeInTheDocument();
    });

    it('T2.1: in Edit mode renders Edit Campaign heading and Done button without Save Campaign or Cancel', () => {
      renderEditor({ isNew: false });
      expect(screen.getByRole('heading', { level: 2, name: 'Edit Campaign' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Done' })).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Save Campaign' })).not.toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Create Campaign' })).not.toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Cancel' })).not.toBeInTheDocument();
    });

    it('T2.2: in Create mode renders Create Campaign and Cancel buttons without Done', () => {
      renderEditor({ isNew: true });
      expect(screen.getByRole('button', { name: 'Create Campaign' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Done' })).not.toBeInTheDocument();
    });

    it('renders notes textarea with current value', () => {
      renderEditor({ campaign: { ...BASE_CAMPAIGN, notes: 'Party at level 5' } });
      expect(screen.getByTestId('notes-textarea')).toHaveValue('Party at level 5');
    });

    it('notes textarea has maxLength of 10000', () => {
      renderEditor();
      expect((screen.getByTestId('notes-textarea') as HTMLTextAreaElement).maxLength).toBe(10000);
    });

    it('renders character counter showing length/10000', () => {
      renderEditor({ campaign: { ...BASE_CAMPAIGN, notes: 'Hello' } });
      expect(screen.getByText('5/10000')).toBeInTheDocument();
    });
  });

  describe('validation', () => {
    it('create button is disabled when name is empty in Create mode', () => {
      renderEditor({ isNew: true, campaign: { ...BASE_CAMPAIGN, name: '' } });
      expect(screen.getByRole('button', { name: 'Create Campaign' })).toBeDisabled();
    });

    it('create button is enabled when name has content in Create mode', () => {
      renderEditor({ isNew: true });
      expect(screen.getByRole('button', { name: 'Create Campaign' })).not.toBeDisabled();
    });
  });

  describe('saving (Create mode)', () => {
    it('calls onSave with trimmed name', async () => {
      const onSave = jest.fn();
      const { user } = renderEditor({ isNew: true, onSave });
      await user.click(screen.getByRole('button', { name: 'Create Campaign' }));
      expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ name: 'Test Campaign' }));
    });

    it('calls onSave with trimmed moduleName', async () => {
      const onSave = jest.fn();
      const { user } = renderEditor({
        isNew: true,
        campaign: { ...BASE_CAMPAIGN, moduleName: '  DH  ' },
        onSave,
      });
      await user.click(screen.getByRole('button', { name: 'Create Campaign' }));
      expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ moduleName: 'DH' }));
    });

    it.each(['planning', 'active', 'on-hold', 'completed'] as const)(
      'T1.2: clicking %s pill in Create mode selects it without immediate save and submits on Create Campaign',
      async (status) => {
        const onSave = jest.fn();
        const { user } = renderEditor({
          isNew: true,
          campaign: { ...BASE_CAMPAIGN, status: status === 'active' ? 'planning' : 'active' },
          onSave,
        });
        await user.click(screen.getByTestId(`status-option-${status}`));
        expect(screen.getByTestId(`status-option-${status}`)).toHaveAttribute('aria-pressed', 'true');
        expect(onSave).not.toHaveBeenCalled();

        await user.click(screen.getByRole('button', { name: 'Create Campaign' }));
        expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ status }));
      },
    );

    it('T1.3: status pills are disabled while Create-mode save is in flight', async () => {
      let resolveSave!: () => void;
      const onSave = jest.fn(() => new Promise<void>((resolve) => { resolveSave = resolve; }));
      const { user } = renderEditor({ isNew: true, onSave });

      await user.click(screen.getByRole('button', { name: 'Create Campaign' }));
      for (const option of ['planning', 'active', 'on-hold', 'completed']) {
        expect(screen.getByTestId(`status-option-${option}`)).toBeDisabled();
      }

      resolveSave();
      await screen.findByRole('button', { name: 'Create Campaign' });
    });
  });

  describe('cancel', () => {
    it('calls onCancel when Cancel button clicked in Create mode', async () => {
      const onCancel = jest.fn();
      const { user } = renderEditor({ isNew: true, onCancel });
      await user.click(screen.getByRole('button', { name: 'Cancel' }));
      expect(onCancel).toHaveBeenCalledTimes(1);
    });
  });

  describe('legacy fields removed', () => {
    it('does not render currentChapter input', () => {
      renderEditor();
      expect(screen.queryByText(/Current Chapter/)).not.toBeInTheDocument();
    });

    it('does not render currentChapterOrder input', () => {
      renderEditor();
      expect(screen.queryByText(/Chapter Order/)).not.toBeInTheDocument();
    });
  });

  describe('chapters display', () => {
    it('renders chapter list when chapters present', () => {
      renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_TRIO } });
      expect(screen.getByDisplayValue('Arrival')).toBeInTheDocument();
      expect(screen.getByDisplayValue('The Inn')).toBeInTheDocument();
      expect(screen.getByDisplayValue('The Dungeon')).toBeInTheDocument();
    });

    it('renders drag handles and does not render move up/down buttons', async () => {
      const { user } = renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_TRIO } });
      await openChapters(user);

      // Verify drag handles are present
      expect(screen.getByTestId('drag-handle-0')).toBeInTheDocument();
      expect(screen.getByTestId('drag-handle-1')).toBeInTheDocument();
      expect(screen.getByTestId('drag-handle-2')).toBeInTheDocument();

      // Verify move buttons are absent
      expect(screen.queryByTestId('move-up-0')).not.toBeInTheDocument();
      expect(screen.queryByTestId('move-up-1')).not.toBeInTheDocument();
      expect(screen.queryByTestId('move-up-2')).not.toBeInTheDocument();
      expect(screen.queryByTestId('move-down-0')).not.toBeInTheDocument();
      expect(screen.queryByTestId('move-down-1')).not.toBeInTheDocument();
      expect(screen.queryByTestId('move-down-2')).not.toBeInTheDocument();
    });

    it('save with no chapters calls onSave with chapters: [] in Create mode', async () => {
      const onSave = jest.fn();
      const { user } = renderEditor({ isNew: true, onSave });
      await user.click(screen.getByRole('button', { name: 'Create Campaign' }));
      expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ chapters: [] }));
    });

    it('renders a Chevron (not a unicode glyph) reflecting the chapters section state', async () => {
      const { user } = renderEditor();
      const header = screen.getByRole('button', { name: /chapters/i });
      expect(header).toHaveAttribute('aria-expanded', 'false');
      expect(header.querySelector('svg')).not.toHaveClass('rotate-90');
      expect(header).not.toHaveTextContent('▲');
      expect(header).not.toHaveTextContent('▼');

      await user.click(header);
      expect(header).toHaveAttribute('aria-expanded', 'true');
      expect(header.querySelector('svg')).toHaveClass('rotate-90');

      await user.click(header);
      expect(header).toHaveAttribute('aria-expanded', 'false');
      expect(header.querySelector('svg')).not.toHaveClass('rotate-90');
    });
  });

  describe('chapters editing', () => {
    it('toggles chapters editing section when accordion button is clicked', async () => {
      const { user } = renderEditor();
      expect(screen.queryByText('+ Add Chapter')).not.toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: /chapters/i }));
      expect(screen.getByText('+ Add Chapter')).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: /chapters/i }));
      expect(screen.queryByText('+ Add Chapter')).not.toBeInTheDocument();
    });

    it('adds a new chapter row when "+ Add Chapter" is clicked', async () => {
      const { user } = renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: [] } });

      await openChapters(user);

      expect(screen.getByText('No chapters defined')).toBeInTheDocument();

      await user.click(screen.getByText('+ Add Chapter'));

      const inputs = screen.getAllByTestId('chapter-title-input');
      expect(inputs.length).toBe(1);
      expect(inputs[0]).toHaveValue('');
      expect(screen.queryByText('No chapters defined')).not.toBeInTheDocument();
      expect(screen.getByTestId('current-chapter-display')).toBeInTheDocument();
    });

    it('removes a chapter, shifts subsequent ones, and clears active chapter if deleted', async () => {
      const onSave = jest.fn();
      const { user } = renderEditor({
        campaign: { ...BASE_CAMPAIGN, currentChapterId: 'ch-2', chapters: CHAPTER_TRIO },
        onSave,
      });

      await openChapters(user);

      await user.click(screen.getByTestId('remove-chapter-1'));

      const inputs = screen.getAllByTestId('chapter-title-input');
      expect(inputs.length).toBe(2);
      expect(inputs[0]).toHaveValue('Arrival');
      expect(inputs[1]).toHaveValue('The Dungeon');

      await waitFor(() => {
        expect(onSave).toHaveBeenCalledWith(
          expect.objectContaining({
            chapters: [
              { id: 'ch-1', title: 'Arrival', order: 0 },
              { id: 'ch-3', title: 'The Dungeon', order: 1 },
            ],
            currentChapterId: undefined,
          }),
        );
      });
    });

    it('handles drag end to reorder chapters', async () => {
      mockIsDragging = true;
      try {
        const onSave = jest.fn();
        const { user } = renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_TRIO }, onSave });
        await openChapters(user);

        // Trigger the mock DndContext's onClick which calls onDragEnd
        await user.click(screen.getByTestId('mock-dnd-context'));

        // Order is auto-saved: 'ch-1' (Arrival) is moved after 'ch-3' (The Dungeon)
        // Original order: 'ch-1' (0), 'ch-2' (1), 'ch-3' (2)
        // After moving 'ch-1' over 'ch-3': 'ch-2' (0), 'ch-3' (1), 'ch-1' (2)
        await waitFor(() => {
          expect(onSave).toHaveBeenCalledWith(
            expect.objectContaining({
              chapters: [
                { id: 'ch-2', title: 'The Inn', order: 0 },
                { id: 'ch-3', title: 'The Dungeon', order: 1 },
                { id: 'ch-1', title: 'Arrival', order: 2 },
              ],
            }),
          );
        });
      } finally {
        mockIsDragging = false;
      }
    });

    it('updates chapter title correctly when typing in the input field', async () => {
      const { user } = renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: [{ id: 'ch-1', title: 'Arrival', order: 0 }] } });

      await openChapters(user);

      const input = screen.getByTestId('chapter-title-input');
      expect(input).toHaveValue('Arrival');

      await user.clear(input);
      await user.type(input, 'New Arrival');
      expect(input).toHaveValue('New Arrival');
    });

    it('sets currentChapterId to undefined when active chapter is removed', async () => {
      const onSave = jest.fn();
      const { user } = renderEditor({
        campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_PAIR, currentChapterId: 'ch-2' },
        onSave,
      });

      await openChapters(user);

      const removeBtn = screen.getByTestId('remove-chapter-1');
      expect(removeBtn).toBeInTheDocument();

      await user.click(removeBtn);

      await waitFor(() => {
        expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ currentChapterId: undefined }));
      });
    });
  });

  // ---------------------------------------------------------------------------
  // Chapter active indicator tests (campaign-chapter-active-indicator)
  // ---------------------------------------------------------------------------

  describe('current chapter display block', () => {
    it('shows active chapter name in display block', () => {
      renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_PAIR, currentChapterId: 'ch-1' } });
      const display = screen.getByTestId('current-chapter-display');
      expect(display).toHaveTextContent('Ch. 1:');
      expect(display).toHaveTextContent('Arrival');
    });

    it('shows placeholder when no active chapter is set', () => {
      renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_PAIR, currentChapterId: undefined } });
      expect(screen.getByTestId('current-chapter-display')).toHaveTextContent('-- No active chapter --');
    });

    it('display block is absent when no chapters exist (accordion open)', async () => {
      const { user } = renderEditor();
      // Open accordion first to test the zero-chapters branch, not the collapsed state.
      await user.click(screen.getByRole('button', { name: /chapters/i }));
      expect(screen.queryByTestId('current-chapter-display')).not.toBeInTheDocument();
      expect(screen.getByText('No chapters defined')).toBeInTheDocument();
    });

    it('does not render the old select element', () => {
      renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_PAIR } });
      expect(screen.queryByTestId('current-chapter-select')).not.toBeInTheDocument();
    });
  });

  describe('ACTIVE pill', () => {
    it('shows ACTIVE pill on the active chapter row', () => {
      renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_PAIR, currentChapterId: 'ch-1' } });
      expect(screen.getByTestId('active-chapter-indicator-ch-1')).toBeInTheDocument();
    });

    it('does not show ACTIVE pill on inactive chapter rows', () => {
      renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_PAIR, currentChapterId: 'ch-1' } });
      expect(screen.queryByTestId('active-chapter-indicator-ch-2')).not.toBeInTheDocument();
    });

    it('shows no ACTIVE pill when currentChapterId is unset', () => {
      renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_PAIR, currentChapterId: undefined } });
      expect(screen.queryByTestId('active-chapter-indicator-ch-1')).not.toBeInTheDocument();
      expect(screen.queryByTestId('active-chapter-indicator-ch-2')).not.toBeInTheDocument();
    });
  });

  describe('activate button', () => {
    it('shows activate button on inactive rows', () => {
      renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_PAIR, currentChapterId: 'ch-1' } });
      expect(screen.getByTestId('activate-chapter-ch-2')).toBeInTheDocument();
    });

    it('does not show activate button on the active row', () => {
      renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_PAIR, currentChapterId: 'ch-1' } });
      expect(screen.queryByTestId('activate-chapter-ch-1')).not.toBeInTheDocument();
    });

    it('activate button has correct tooltip and aria-label', () => {
      renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_PAIR, currentChapterId: 'ch-1' } });
      const btn = screen.getByTestId('activate-chapter-ch-2');
      expect(btn).toHaveAttribute('title', 'Mark as current chapter');
      expect(btn).toHaveAttribute('aria-label', 'Mark as current chapter');
    });

    it('clicking activate button transfers active state to that chapter', async () => {
      const { user } = renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_PAIR, currentChapterId: 'ch-1' } });

      await user.click(screen.getByTestId('activate-chapter-ch-2'));

      expect(screen.getByTestId('current-chapter-display')).toHaveTextContent('The Inn');
      expect(screen.getByTestId('active-chapter-indicator-ch-2')).toBeInTheDocument();
      expect(screen.queryByTestId('active-chapter-indicator-ch-1')).not.toBeInTheDocument();
      expect(screen.getByTestId('activate-chapter-ch-1')).toBeInTheDocument();
    });

    it('clicking activate button auto-saves updated currentChapterId', async () => {
      const onSave = jest.fn();
      const { user } = renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_PAIR, currentChapterId: 'ch-1' }, onSave });

      await user.click(screen.getByTestId('activate-chapter-ch-2'));

      await waitFor(() => {
        expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ currentChapterId: 'ch-2' }));
      });
    });

    it('activate button is not disabled in default (non-saving) state', () => {
      renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_PAIR, currentChapterId: 'ch-1' } });
      expect(screen.getByTestId('activate-chapter-ch-2')).not.toBeDisabled();
    });

    it('ACTIVE indicator is a button with clear-active-chapter aria-label', () => {
      renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_PAIR, currentChapterId: 'ch-1' } });
      const btn = screen.getByTestId('active-chapter-indicator-ch-1');
      expect(btn.tagName).toBe('BUTTON');
      expect(btn).toHaveAttribute('aria-label', 'Clear active chapter');
    });

    it('clicking ACTIVE indicator clears the active chapter', async () => {
      const { user } = renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_PAIR, currentChapterId: 'ch-1' } });

      await user.click(screen.getByTestId('active-chapter-indicator-ch-1'));

      expect(screen.getByTestId('current-chapter-display')).toHaveTextContent('-- No active chapter --');
      expect(screen.queryByTestId('active-chapter-indicator-ch-1')).not.toBeInTheDocument();
      expect(screen.getByTestId('activate-chapter-ch-1')).toBeInTheDocument();
    });

    it('clicking ACTIVE indicator auto-saves currentChapterId: undefined', async () => {
      const onSave = jest.fn();
      const { user } = renderEditor({ campaign: { ...BASE_CAMPAIGN, chapters: CHAPTER_PAIR, currentChapterId: 'ch-1' }, onSave });

      await user.click(screen.getByTestId('active-chapter-indicator-ch-1'));

      await waitFor(() => {
        expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ currentChapterId: undefined }));
      });
    });
  });

  // ---------------------------------------------------------------------------
  // Edit-mode auto-save tests (campaign-editor-status-autosave)
  // ---------------------------------------------------------------------------

  describe('Edit-mode auto-save', () => {
    it('T3.1: clicking a status pill in Edit mode saves immediately and shows Saving… then Saved', async () => {
      let resolveSave!: () => void;
      const onSave = jest.fn(() => new Promise<void>((resolve) => { resolveSave = resolve; }));
      const { user } = renderEditor({ isNew: false, onSave });

      await user.click(screen.getByTestId('status-option-active'));

      expect(onSave).toHaveBeenCalledTimes(1);
      expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ status: 'active' }));
      expect(screen.getByRole('status')).toHaveTextContent('Saving…');

      await act(async () => {
        resolveSave();
      });

      await waitFor(() => {
        expect(screen.getByRole('status')).toHaveTextContent('Saved');
      });
    });

    it('T3.2: adding a chapter in Edit mode saves immediately', async () => {
      const onSave = jest.fn();
      const { user } = renderEditor({
        isNew: false,
        campaign: { ...BASE_CAMPAIGN, chapters: [] },
        onSave,
      });

      await openChapters(user);
      await user.click(screen.getByText('+ Add Chapter'));

      await waitFor(() => {
        expect(onSave).toHaveBeenCalledTimes(1);
        expect(onSave).toHaveBeenCalledWith(
          expect.objectContaining({
            chapters: [expect.objectContaining({ title: '', order: 0 })],
          }),
        );
      });
    });

    it('T3.3: text field edits debounce 500ms and flush immediately on blur when dirty', async () => {
      jest.useFakeTimers();
      try {
        const onSave = jest.fn();
        const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
        render(
          <CampaignEditor
            campaign={{ ...BASE_CAMPAIGN, chapters: [{ id: 'ch-1', title: 'Arrival', order: 0 }] }}
            onSave={onSave}
            onCancel={jest.fn()}
            isNew={false}
          />,
        );

        // 1. Campaign Name debounce (500ms)
        const nameInput = screen.getByLabelText('Campaign Name *');
        await user.type(nameInput, ' II');
        expect(onSave).not.toHaveBeenCalled();

        await act(async () => {
          jest.advanceTimersByTime(499);
        });
        expect(onSave).not.toHaveBeenCalled();

        await act(async () => {
          jest.advanceTimersByTime(1);
        });
        await waitFor(() => {
          expect(onSave).toHaveBeenCalledTimes(1);
          expect(onSave).toHaveBeenLastCalledWith(expect.objectContaining({ name: 'Test Campaign II' }));
        });

        // 2. Module / Adventure flush on blur
        const moduleInput = screen.getByLabelText('Module / Adventure');
        await user.type(moduleInput, 'X');
        expect(onSave).toHaveBeenCalledTimes(1);
        await user.tab(); // blurs moduleInput
        await waitFor(() => {
          expect(onSave).toHaveBeenCalledTimes(2);
          expect(onSave).toHaveBeenLastCalledWith(expect.objectContaining({ moduleName: 'LMoPX' }));
        });

        // 3. Chapter title flush on blur
        const chapterInput = screen.getByTestId('chapter-title-input');
        await user.type(chapterInput, '!');
        expect(onSave).toHaveBeenCalledTimes(2);
        await user.tab();
        await waitFor(() => {
          expect(onSave).toHaveBeenCalledTimes(3);
          expect(onSave).toHaveBeenLastCalledWith(
            expect.objectContaining({
              chapters: [{ id: 'ch-1', title: 'Arrival!', order: 0 }],
            }),
          );
        });

        // 4. DM Notes debounce + flush on blur
        const notesArea = screen.getByTestId('notes-textarea');
        await user.type(notesArea, 'Secret');
        expect(onSave).toHaveBeenCalledTimes(3);
        await user.tab();
        await waitFor(() => {
          expect(onSave).toHaveBeenCalledTimes(4);
          expect(onSave).toHaveBeenLastCalledWith(expect.objectContaining({ notes: 'Secret' }));
        });
      } finally {
        jest.useRealTimers();
      }
    });

    it('T3.4: clicking Done flushes pending text edits and calls onCancel only after save resolves', async () => {
      jest.useFakeTimers();
      try {
        let resolveSave!: () => void;
        const onSave = jest.fn(() => new Promise<void>((resolve) => { resolveSave = resolve; }));
        const onCancel = jest.fn();
        const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

        render(
          <CampaignEditor
            campaign={BASE_CAMPAIGN}
            onSave={onSave}
            onCancel={onCancel}
            isNew={false}
          />,
        );

        await user.type(screen.getByTestId('notes-textarea'), 'Pending note');
        expect(onSave).not.toHaveBeenCalled();

        await user.click(screen.getByRole('button', { name: 'Done' }));
        expect(onSave).toHaveBeenCalledTimes(1);
        expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ notes: 'Pending note' }));
        expect(onCancel).not.toHaveBeenCalled();

        await act(async () => {
          resolveSave();
        });

        await waitFor(() => {
          expect(onCancel).toHaveBeenCalledTimes(1);
        });
      } finally {
        jest.useRealTimers();
      }
    });

    it('T3.5: clearing Campaign Name blocks auto-save, shows validation error, and keeps Done open until restored', async () => {
      jest.useFakeTimers();
      try {
        const onSave = jest.fn();
        const onCancel = jest.fn();
        const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

        render(
          <CampaignEditor
            campaign={BASE_CAMPAIGN}
            onSave={onSave}
            onCancel={onCancel}
            isNew={false}
          />,
        );

        const nameInput = screen.getByLabelText('Campaign Name *');
        await user.clear(nameInput);
        await user.type(nameInput, '   ');

        await act(async () => {
          jest.advanceTimersByTime(600);
        });

        expect(onSave).not.toHaveBeenCalled();
        expect(screen.getByText('Campaign name is required')).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Done' }));
        expect(onSave).not.toHaveBeenCalled();
        expect(onCancel).not.toHaveBeenCalled();

        await user.clear(nameInput);
        await user.type(nameInput, 'Restored Name');
        await user.click(screen.getByRole('button', { name: 'Done' }));

        await waitFor(() => {
          expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ name: 'Restored Name' }));
          expect(onCancel).toHaveBeenCalledTimes(1);
        });
      } finally {
        jest.useRealTimers();
      }
    });

    it('T3.6: failed auto-save shows inline error with Retry, keeps editor open, and Retry re-sends latest snapshot', async () => {
      const onSave = jest
        .fn()
        .mockRejectedValueOnce(new Error('Network down'))
        .mockResolvedValueOnce(undefined);
      const onCancel = jest.fn();
      const { user } = renderEditor({ isNew: false, onSave, onCancel });

      await user.click(screen.getByTestId('status-option-active'));

      await waitFor(() => {
        expect(screen.getByRole('status')).toHaveTextContent(/Network down|Failed to save/i);
      });
      expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
      expect(onCancel).not.toHaveBeenCalled();

      await user.click(screen.getByRole('button', { name: 'Retry' }));

      await waitFor(() => {
        expect(onSave).toHaveBeenCalledTimes(2);
        expect(onSave).toHaveBeenLastCalledWith(expect.objectContaining({ status: 'active' }));
        expect(screen.getByRole('status')).toHaveTextContent('Saved');
      });
    });

    it('T3.7: serialized latest-wins queue runs one save at a time and sends latest snapshot after first settles', async () => {
      let resolveFirst!: () => void;
      let resolveSecond!: () => void;
      const onSave = jest
        .fn()
        .mockImplementationOnce(() => new Promise<void>((r) => { resolveFirst = r; }))
        .mockImplementationOnce(() => new Promise<void>((r) => { resolveSecond = r; }));

      const { user } = renderEditor({ isNew: false, onSave });

      await user.click(screen.getByTestId('status-option-active'));
      expect(onSave).toHaveBeenCalledTimes(1);
      expect(onSave).toHaveBeenNthCalledWith(1, expect.objectContaining({ status: 'active' }));

      // Rapid follow-up edits while first save is still in flight
      await user.click(screen.getByTestId('status-option-on-hold'));
      await user.click(screen.getByTestId('status-option-completed'));

      // Still only 1 in-flight request
      expect(onSave).toHaveBeenCalledTimes(1);

      await act(async () => {
        resolveFirst();
      });

      // Second request sends only the latest snapshot ('completed'), skipping superseded 'on-hold'
      await waitFor(() => {
        expect(onSave).toHaveBeenCalledTimes(2);
        expect(onSave).toHaveBeenNthCalledWith(2, expect.objectContaining({ status: 'completed' }));
      });

      await act(async () => {
        resolveSecond();
      });

      await waitFor(() => {
        expect(screen.getByRole('status')).toHaveTextContent('Saved');
      });
    });

    it('flushes pending debounced text edits on unmount instead of discarding them', async () => {
      jest.useFakeTimers();
      try {
        const onSave = jest.fn();
        const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
        const { unmount } = render(
          <CampaignEditor
            campaign={BASE_CAMPAIGN}
            onSave={onSave}
            onCancel={jest.fn()}
            isNew={false}
          />,
        );

        await user.type(screen.getByTestId('notes-textarea'), 'Unsaved note');
        expect(onSave).not.toHaveBeenCalled();

        unmount();

        expect(onSave).toHaveBeenCalledTimes(1);
        expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ notes: 'Unsaved note' }));
      } finally {
        jest.useRealTimers();
      }
    });

    it('Done flushes edits made while an earlier save is still in flight before closing', async () => {
      jest.useFakeTimers();
      try {
        let resolveFirst!: () => void;
        let resolveSecond!: () => void;
        const onSave = jest
          .fn()
          .mockImplementationOnce(() => new Promise<void>((r) => { resolveFirst = r; }))
          .mockImplementationOnce(() => new Promise<void>((r) => { resolveSecond = r; }));
        const onCancel = jest.fn();
        const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

        render(
          <CampaignEditor
            campaign={BASE_CAMPAIGN}
            onSave={onSave}
            onCancel={onCancel}
            isNew={false}
          />,
        );

        const notesArea = screen.getByTestId('notes-textarea');
        await user.type(notesArea, 'First');
        await user.click(screen.getByRole('button', { name: 'Done' }));
        expect(onSave).toHaveBeenCalledTimes(1);
        expect(onCancel).not.toHaveBeenCalled();

        // User makes another edit while Done's first flush is still in flight
        await user.type(notesArea, ' Second');

        await act(async () => {
          resolveFirst();
        });

        await waitFor(() => {
          expect(onSave).toHaveBeenCalledTimes(2);
          expect(onSave).toHaveBeenLastCalledWith(expect.objectContaining({ notes: 'First Second' }));
        });
        expect(onCancel).not.toHaveBeenCalled();

        await act(async () => {
          resolveSecond();
        });

        await waitFor(() => {
          expect(onCancel).toHaveBeenCalledTimes(1);
        });
      } finally {
        jest.useRealTimers();
      }
    });

    it('a queued follow-up save that succeeds after a failed request clears error state and marks Saved', async () => {
      let rejectFirst!: (err: Error) => void;
      let resolveSecond!: () => void;
      const onSave = jest
        .fn()
        .mockImplementationOnce(() => new Promise<void>((_, reject) => { rejectFirst = reject; }))
        .mockImplementationOnce(() => new Promise<void>((resolve) => { resolveSecond = resolve; }));

      const { user } = renderEditor({ isNew: false, onSave });

      await user.click(screen.getByTestId('status-option-active'));
      await user.click(screen.getByTestId('status-option-completed'));

      await act(async () => {
        rejectFirst(new Error('Transient failure'));
      });

      await waitFor(() => {
        expect(onSave).toHaveBeenCalledTimes(2);
        expect(onSave).toHaveBeenNthCalledWith(2, expect.objectContaining({ status: 'completed' }));
      });

      await act(async () => {
        resolveSecond();
      });

      await waitFor(() => {
        expect(screen.getByRole('status')).toHaveTextContent('Saved');
        expect(screen.queryByRole('button', { name: 'Retry' })).not.toBeInTheDocument();
      });
    });
  });
});
